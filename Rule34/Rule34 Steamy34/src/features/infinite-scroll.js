// features/infinite-scroll.js – Infinite Scrolling
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 12411–12620.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG } from '../core/settings.js';
import { makeDivider, showEndCard } from '../ui/toast.js';
import { thumbPostId } from './download-tracking.js';
import { cloudflareInline, loadPage } from './page-queue.js';
import { enhanceThumbs, getNextPageUrl, hideBlocklisted, pageNumberOf, pageStep, pidOf, readPagination, setPageStep } from './posts-page.js';
import { learnTagTypes } from './thumb-tags.js';

// The popup asks for the next page when you browse to the end of what's
// loaded (Beta 3.5.1): 'more' | 'loading' | 'done', null = no infinite
// scroll on this page. Ask with the 's34-load-more' event.
export let infiniteState = null;

// (3.27.1) Your favourites shuffled on their page (23h-shuffle-search): the
// page's own posts are put aside and load nothing until you go back
export let favMix = null;

// Setter für den Favoriten-Mix (beendet sich selbst).
export function setFavMix(value) { favMix = value; }


export function setupInfiniteScroll() {
    const list = document.querySelector('.image-list');
    const paginator = document.querySelector('#paginator');
    if (!list || !paginator) return;

    // Next pages are built by counting up "pid" ourselves rather than
    // trusting each fetched page's links - that was ending too early.
    const startPid = pidOf(location.href);
    const info = readPagination(document, startPid);
    if (info.step) setPageStep(info.step);
    let maxPid = info.maxPid;               // last page, if the links show it
    if (maxPid === null && !getNextPageUrl(document)) return; // single page of results
    let nextPid = startPid + pageStep;
    let done = false;
    let failures = 0;

    function urlForPid(pid) {
        const u = new URL(location.href);
        u.searchParams.set('pid', String(pid));
        return u.href;
    }

    let loading = false;

    list.dataset.s34Pid = String(startPid); // which page each block is (for "continue where you left off")

    const status = document.createElement('div');
    status.className = 's34-scroll-status';
    list.after(status); // new pages are inserted right before this
    paginator.style.display = 'none';

    // Marker for the page you started on, so every page is labelled
    if (CONFIG.pageDividers) {
        const first = makeDivider(pageNumberOf(location.href));
        first.classList.add('s34-first');
        list.before(first);
    }

    // ---- Cleanup of far-away pages ----
    // A page block that is far outside the window is emptied: its height
    // is kept (so the scroll position doesn't jump), the thumbnails are
    // parked in memory without their images, and everything is put back
    // when you scroll near it again.
    const parked = new Map(); // block -> DocumentFragment

    function park(block) {
        if (parked.has(block)) return;
        const h = block.getBoundingClientRect().height;
        if (!h) return;
        block.style.height = h + 'px';
        block.querySelectorAll('img').forEach(img => {
            const src = img.getAttribute('src');
            if (src) {
                img.dataset.s34Src = src;
                img.removeAttribute('src'); // lets the browser free the decoded image
            }
        });
        const frag = document.createDocumentFragment();
        while (block.firstChild) frag.appendChild(block.firstChild);
        parked.set(block, frag);
    }

    function unpark(block) {
        const frag = parked.get(block);
        if (!frag) return;
        parked.delete(block);
        frag.querySelectorAll('img[data-s34-src]').forEach(img => {
            img.src = img.dataset.s34Src; // comes straight from the browser cache
            delete img.dataset.s34Src;
        });
        block.appendChild(frag);
        block.style.height = '';
    }

    const cleanupObserver = CONFIG.cleanupFarPages
        ? new IntersectionObserver(entries => {
            // Only pages you've been near are unloaded (the ones far behind
            // you). A freshly loaded page further down is never put away
            // before you reach it - the popup steps into it (Beta 3.8 fix).
            entries.forEach(e => {
                if (e.isIntersecting) { e.target.dataset.s34Near = '1'; unpark(e.target); }
                else if (e.target.dataset.s34Near) park(e.target);
            });
        }, { rootMargin: `${CONFIG.cleanupDistance}px 0px ${CONFIG.cleanupDistance}px 0px` })
        : null;

    if (cleanupObserver) cleanupObserver.observe(list);

    function finish(reason) {
        done = true;
        showEndCard(status);
        console.log('[steamy34] Infinite scroll finished:', reason);
    }

    const sleep = ms => new Promise(r => setTimeout(r, ms));

    async function loadNext() {
        if (loading || done || favMix) return;
        if (maxPid !== null && nextPid > maxPid) { finish('passed the last page (pid ' + maxPid + ')'); return; }
        loading = true;
        status.onclick = null;
        status.textContent = 'Loading more…';
        const nextUrl = urlForPid(nextPid);

        let ok = false;
        try {
            // (through the shared line - a check throws err.cloudflare)
            const res = await loadPage(nextUrl, 'scroll', { ms: 30000 });
            if (!res.ok) throw new Error('HTTP ' + res.status);
            const doc = new DOMParser().parseFromString(res.html, 'text/html');

            // No post list at all = rate limit / check page, not the end
            if (!doc.querySelector('.image-list')) throw new Error('page had no post list (rate limit or check page?)');

            learnTagTypes(doc); // its sidebar lists the types of that page's tags
            // (Beta 3.9.2) the same post twice (random sort, or posts moving
            // between pages while you scroll) is only shown once
            // (list.parentNode: a page arriving while your favourites are shuffled joins the posts put aside)
            const onPage = new Set(Array.from((list.parentNode || document).querySelectorAll('.image-list span.thumb')).map(t => thumbPostId(t)));
            const newThumbs = Array.from(doc.querySelectorAll('.image-list span.thumb'))
                .filter(t => !onPage.has(thumbPostId(t)))
                .map(t => document.adoptNode(t));

            // The site may know about more pages now
            const more = readPagination(doc, nextPid);
            if (more.maxPid !== null && (maxPid === null || more.maxPid > maxPid)) maxPid = more.maxPid;

            if (!newThumbs.length) {
                finish('page ' + pageNumberOf(nextUrl) + ' was empty');
            } else {
                if (CONFIG.pageDividers) {
                    status.parentNode.insertBefore(makeDivider(pageNumberOf(nextUrl)), status);
                }

                // Each page gets its own block, so the half-full last row
                // of a page isn't stretched by the justified layout
                const block = document.createElement('div');
                block.className = list.className;
                block.dataset.s34Pid = String(nextPid);
                hideBlocklisted(newThumbs); // before they're shown
                newThumbs.forEach(t => block.appendChild(t));
                status.parentNode.insertBefore(block, status);
                if (cleanupObserver) cleanupObserver.observe(block);
                enhanceThumbs(newThumbs);

                nextPid += pageStep;
                status.textContent = '';
            }
            failures = 0;
            ok = true;
        } catch (err) {
            if (err.cloudflare) {
                // Can't continue until the check is solved: wait for it
                // ("Solve check" right here, where loading stopped)
                status.replaceChildren(cloudflareInline('Loading more waits for a quick Cloudflare check.'));
                window.addEventListener('s34-cf-passed', () => {
                    status.textContent = '';
                    failures = 0;
                    loadNext();
                }, { once: true });
                loading = false;
                return;
            }
            failures++;
            console.warn('[steamy34] Could not load', nextUrl, '-', err.message || err, '(attempt ' + failures + ')');
            const reason = String(err.message || err).slice(0, 60);
            if (failures <= 3) {
                // Wait a bit longer each time, then try again by itself
                status.textContent = `Site is busy (${reason}) – retrying…`;
                await sleep(2500 * failures);
            } else {
                status.textContent = `Could not load more (${reason}) – click to retry`;
                status.onclick = () => { failures = 0; loadNext(); };
                loading = false;
                return;
            }
        }

        loading = false;
        if (done) return;
        // Still near the bottom (e.g. lots of blocked posts, or a retry)? Keep going,
        // with a short pause so the site isn't flooded with requests.
        if (!ok || status.getBoundingClientRect().top < window.innerHeight + CONFIG.infiniteScrollMargin) {
            await sleep(ok ? 400 : 0);
            loadNext();
        }
    }

    new IntersectionObserver(entries => {
        if (entries.some(e => e.isIntersecting)) loadNext();
    }, { rootMargin: `0px 0px ${CONFIG.infiniteScrollMargin}px 0px` }).observe(status);

    // The popup reached the end of the loaded posts
    infiniteState = () => (done ? 'done' : loading ? 'loading' : 'more');
    window.addEventListener('s34-load-more', () => { if (!loading && !done) loadNext(); });

    // Posts were hidden (e.g. "Hide viewed" switched on) while the end of
    // the list was already on screen: the observer doesn't fire again in
    // that case, so check by hand and keep loading.
    window.addEventListener('s34-layout-changed', () => {
        requestAnimationFrame(() => {
            if (!loading && !done && status.getBoundingClientRect().top < window.innerHeight + CONFIG.infiniteScrollMargin) loadNext();
        });
    });
}
