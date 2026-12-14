// features/favourites-index.js – Favoriten-Index und Favoriten-Mix
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 20356–20708.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG, params } from '../core/settings.js';
import { isVideoThumb, thumbTags } from '../ui/theme.js';
import { showToast } from '../ui/toast.js';
import { markCollectionThumbs } from '../ui/thumb-buttons.js';
import { popupState } from '../ui/popup.js';
import { showDownloadedState, thumbPostId } from './download-tracking.js';
import { loadPage } from './page-queue.js';
import { enhanceThumbs, hideBlocklisted } from './posts-page.js';
import { favMix, setFavMix } from './infinite-scroll.js';
import { FAVS_KEY, allThumbs, getFavs, styleFavButton } from './favourites.js';
import { batchRunning, selectMode, setSelectMode } from './api.js';
import { myUserId, showCollectionChips } from './collections-sync.js';
import { postSearch } from './shuffle.js';

// ---- Your favourites, remembered with their tags ----
const FAVINDEX_KEY = 'steamy34_favindex';

const FAVINDEX_MAX_PAGES = 200; // (in one go - the next time it goes on)

// { uid, at, full, posts: [[id, tags, thumb, video 0/1], …] } in the list's own order
function getFavIndex(uid) {
    let v = null;
    try { v = GM_getValue(FAVINDEX_KEY, null); } catch (e) {}
    return v && Array.isArray(v.posts) && (!uid || String(v.uid) === String(uid)) ? v : null;
}

// Un-favourited here: out of the remembered list too
export function favIndexDrop(id) {
    const v = getFavIndex();
    if (!v) return;
    const posts = v.posts.filter(a => String(a[0]) !== String(id));
    if (posts.length !== v.posts.length) GM_setValue(FAVINDEX_KEY, Object.assign({}, v, { posts }));
}

// Tags of your favourites, for collection posts saved without any
export function favIndexTags() {
    const map = {};
    const v = getFavIndex();
    if (v) v.posts.forEach(a => { map[a[0]] = a[1]; });
    return map;
}

function readFavPage(html) {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    return Array.from(doc.querySelectorAll('span.thumb')).map(t => {
        const id = thumbPostId(t), img = t.querySelector('img');
        if (!id || !img) return null;
        return [String(id), thumbTags(img).trim(), img.getAttribute('src') || '', isVideoThumb(img) ? 1 : 0];
    }).filter(Boolean);
}

// (♥ shows filled on posts favourited on another device)
function markFavs(ids) {
    const favs = getFavs();
    const miss = ids.filter(id => !favs[id]);
    if (!miss.length) return;
    miss.forEach(id => { favs[id] = Date.now(); });
    GM_setValue(FAVS_KEY, favs);
}


// Reads the list: the first time all of it, later from the top down to the
// posts it knows (or goes on where it was stopped). whole: all of it again.
// onPosts(list so far) after every page. Resolves { posts, full }.
async function readFavourites(uid, { whole, onPosts, stopped }) {
    const old = getFavIndex(uid);
    let keep = whole || !old ? [] : old.posts.slice();
    const known = new Set(keep.map(a => a[0]));
    const seen = new Set();
    const at = Date.now();
    const head = [], tail = [];
    let jumped = false, full = false, pid = 0, pageSize = 0, all = whole || !old;
    const list = () => head.concat(keep.filter(a => !seen.has(a[0])), tail);
    // (a half-read list never replaces a better one)
    const save = () => { if (full || jumped || !old) GM_setValue(FAVINDEX_KEY, { uid: String(uid), at, full, posts: list() }); };
    for (let n = 0; n < FAVINDEX_MAX_PAGES && !stopped(); n++) {
        let r;
        try { r = await loadPage(`index.php?page=favorites&s=view&id=${uid}&pid=${pid}`, 'batch', { wanted: () => !stopped() }); }
        catch (e) { if (e.cancelled) break; save(); throw e; }
        if (!r.ok) { save(); throw new Error('HTTP ' + r.status); }
        if (/[?&]s=login\b/.test(r.url || '')) throw new Error('not logged in');
        const page = readFavPage(r.html);
        if (!n) pageSize = page.length;
        const fresh = page.filter(a => !seen.has(a[0]));
        fresh.forEach(a => { seen.add(a[0]); (jumped ? tail : head).push(a); });
        markFavs(fresh.map(a => a[0]));
        if (!page.length || !fresh.length || page.length < pageSize) {
            // (an empty first page is never trusted over a list you had)
            if (!page.length && !n && known.size) break;
            full = true;
            if (!jumped) keep = []; // read from top to end: what wasn't there is gone
            break;
        }
        // (new ones are on top: the page ends with one we know = the rest is known)
        if (!all && !jumped && known.has(page[page.length - 1][0])) {
            // a ♥ from here that should be in the list but isn't: don't trust it, read on
            const favs = getFavs();
            if (Object.keys(favs).some(id => favs[id] > old.at && !known.has(id) && !seen.has(id))) all = true;
            else if (old.full) {
                // up to the last post just read nothing can be missing - unless it's gone
                const last = keep.findIndex(a => a[0] === page[page.length - 1][0]);
                keep = keep.filter((a, i) => i > last || seen.has(a[0]));
                full = true;
                break;
            } else {
                jumped = true;
                pid = Math.max(pid + pageSize, (Math.floor(list().length / pageSize) - 1) * pageSize);
                continue;
            }
        }
        pid += pageSize;
        onPosts(list());
        if (n % 5 === 4) save();
    }
    save();
    const posts = list();
    onPosts(posts);
    return { posts, full };
}


const favReadError = e => (e.cloudflare || e.paused ? 'rule34 wants a quick check first (see the note in the corner) – then try again.'
    : 'Couldn\'t read the whole list (' + (e.message || e) + ').');


// ---- Shuffle + search right on your favourites page (3.27.1 / 3.27.2) ----
// The posts come from all your favourites, a part at a time: in the list's
// order, by post number - or dealt like cards, each part drawn from the ones
// not shown yet. The page's own posts are put aside and come back with
// "Back to the list". Nothing changes on rule34.
const FAVMIX_PART = 50;

function favMixThumb([id, tags, thumb, video]) {
    const t = document.createElement('span');
    t.className = 'thumb s34-on-favpage';
    t.id = 's' + id;
    const a = document.createElement('a');
    a.id = 'p' + id;
    a.href = 'index.php?page=post&s=view&id=' + id;
    const img = document.createElement('img');
    img.className = video ? 'preview webm-thumb' : 'preview';
    if (thumb) img.src = thumb;
    img.alt = img.title = tags;
    a.appendChild(img);
    t.appendChild(a);
    return t;
}

function startFavMix(ui, query, order) {
    const first = document.querySelector('.image-list');
    const uid = params.get('id') || myUserId();
    if (!first || !uid) return;

    // what's known already: the remembered list - or, the very first time, this page
    const index = getFavIndex(uid);
    const firstRead = !(index && index.posts.length);
    let full = !firstRead && !!index.full;
    let known = !firstRead ? index.posts : allThumbs().map(t => {
        const img = t.querySelector('img'), id = thumbPostId(t);
        return id && img ? [String(id), thumbTags(img).trim(), img.getAttribute('src') || img.dataset.s34Src || '', isVideoThumb(img) ? 1 : 0] : null;
    }).filter(Boolean);
    if (!known.length) { showToast('No favourites here yet.'); return; }

    // the page's own posts (and what infinite scrolling added) step aside
    const scrollWas = window.scrollY;
    const marker = document.createComment('steamy34');
    const stash = document.createElement('div');
    const end = first.parentNode.querySelector(':scope > .s34-scroll-status');
    const aside = [];
    for (let n = first; n; n = n.nextSibling) { aside.push(n); if (!end || n === end) break; }
    first.before(marker);
    stash.append(...aside);
    const grid = document.createElement('div');
    grid.className = first.className;
    if (first.getAttribute('style')) grid.setAttribute('style', first.getAttribute('style'));
    grid.style.height = ''; // (a tidied-away page has a fixed one)
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 's34-win-more s34-favmix-more';
    marker.after(grid, more);

    let shown = new Set(), dealt = []; // (what's on the page, and in which order)
    let match = [], run = null, note = '';
    const left = () => match.filter(a => !shown.has(a[0]));
    const mix = {
        state: () => (left().length ? 'more' : run ? 'loading' : 'done'),
        more: add, stop: () => { if (run) run.stop = true; }, read, leave,
        get order() { return order; },
        show: (q, o) => {
            query = q; order = o;
            // (♥ taken away meanwhile: not shown again)
            const now = !run && getFavIndex(uid);
            if (now && now.posts.length) { known = now.posts; full = !!now.full; }
            deal();
            if (!run && !full) read(); else status();
        }
    };
    setFavMix(mix);

    // The posts your search finds, in the order you picked
    function find() {
        const test = postSearch(query);
        match = test ? known.filter(a => test(a[1], a[0])) : known.slice();
        if (order === 'idhi') match.sort((a, b) => b[0] - a[0]);
        else if (order === 'idlo') match.sort((a, b) => a[0] - b[0]);
    }
    function add() {
        const pool = left();
        let part = [];
        if (order !== 'shuffle') part = pool.splice(0, FAVMIX_PART);
        else while (pool.length && part.length < FAVMIX_PART) {
            const i = Math.floor(Math.random() * pool.length);
            part.push(pool[i]);
            pool[i] = pool[pool.length - 1];
            pool.pop();
        }
        part.forEach(a => { shown.add(a[0]); dealt.push(a[0]); });
        const thumbs = part.map(favMixThumb);
        hideBlocklisted(thumbs); // before they're shown
        grid.append(...thumbs);
        if (thumbs.length) enhanceThumbs(thumbs);
        moreButton(pool.length);
    }
    function moreButton(n) { more.hidden = !n; more.textContent = `Show more (${n} left)`; }
    // Near the end of what's shown: the next part (also when hidden posts leave it short)
    function fill() {
        if (favMix !== mix) return;
        const n = left().length;
        moreButton(n);
        if (!n || !CONFIG.infiniteScroll || more.getBoundingClientRect().top > window.innerHeight + CONFIG.infiniteScrollMargin) { status(); return; }
        add();
        requestAnimationFrame(fill);
    }
    function deal() {
        shown = new Set();
        dealt = [];
        grid.replaceChildren();
        find();
        add();
        fill();
    }
    // The list grew or changed: what's on the page stays put, unless posts
    // belong in between - and you aren't in the middle of looking at them
    const free = () => window.scrollY < 200 && !popupState && !selectMode;
    function grown() {
        find();
        if (order !== 'shuffle' && free() && dealt.some((id, i) => !match[i] || match[i][0] !== id)) deal();
        else fill();
    }
    function status() {
        const searching = !!postSearch(query), n = match.length;
        let text = searching ? (n ? `${n} of ${known.length} favourites match.` : `Nothing matches "${query.trim()}"${run && !full ? ' so far' : ''}.`)
            : `${known.length} favourites${order === 'shuffle' ? ' in random order' : ''}.`;
        // (found, but not to be seen: say why)
        if (n && !left().length && !allThumbs().some(t => t.offsetParent !== null)) text += ' They\'re all hidden – by your blacklist or a Hide switch.';
        if (run && !full) text += ` Reading your favourites… ${known.length} so far.`;
        ui.status.querySelector('span').textContent = text + (note ? ' ' + note : '');
        const b = ui.status.querySelector('button');
        b.textContent = run ? 'Stop' : '↻ Read the list again';
        b.title = run ? 'The rest follows next time' : 'All pages once more – e.g. after removing favourites on another device';
        ui.status.querySelector('select').value = order;
    }
    async function read(whole) {
        if (run) return;
        const job = run = { stop: false };
        const had = known.length;
        note = '';
        if (whole) full = false;
        status();
        let through = false;
        try {
            const res = await readFavourites(uid, {
                whole, stopped: () => job.stop || favMix !== mix,
                // (reading everything again: the list you had stays until the new one is through)
                onPosts: l => { if (favMix === mix && l.length && !(whole && l.length < had)) { known = l; grown(); } }
            });
            through = full = res.full;
            if (full && res.posts.length) known = res.posts;
            if (!full) note = 'Not all pages are read yet – the rest follows next time.';
        } catch (e) { note = favReadError(e); }
        run = null;
        if (favMix !== mix) return;
        // the very first read is through: mix all of them - unless you're in the middle of it
        if (firstRead && !whole && through && order === 'shuffle' && known.length > FAVMIX_PART && free()) {
            deal();
            showToast(`All ${known.length} favourites are read – mixed anew.`);
        } else grown();
        status();
    }
    function leave() {
        setFavMix(null);
        if (run) run.stop = true;
        seen.disconnect();
        window.removeEventListener('s34-layout-changed', onLayout);
        grid.remove();
        more.remove();
        marker.replaceWith(...stash.childNodes);
        document.documentElement.classList.remove('s34-favmix-on');
        ui.mixed(false);
        // what you did in the mix shows on the page's own posts too
        const favs = getFavs();
        allThumbs().forEach(t => {
            if (!t.classList.contains('s34-on-favpage')) return;
            const on = !!favs[thumbPostId(t)];
            styleFavButton(t.querySelector('.s34-fav-btn'), on, false);
            t.classList.toggle('s34-unfaved', !on);
        });
        showDownloadedState();
        showCollectionChips();
        markCollectionThumbs();
        window.scrollTo(0, scrollWas);
    }
    const onLayout = () => requestAnimationFrame(fill);
    const seen = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) fill(); }, { rootMargin: `0px 0px ${CONFIG.infiniteScrollMargin}px 0px` });
    more.addEventListener('click', () => { add(); status(); });
    window.addEventListener('s34-layout-changed', onLayout);
    document.documentElement.classList.add('s34-favmix-on');
    ui.mixed(true);
    deal();
    seen.observe(more);
    read();
}


// The search field and Shuffle on your favourites page
export function buildFavFind() {
    const box = document.createElement('div');
    box.innerHTML = `<form class="s34-favcoll-find"><input type="search" class="s34-dlw-filter" placeholder="Search your favourites: tags or a post number" aria-label="Search your favourites" autocomplete="off" spellcheck="false">
            <button type="submit">Search</button><button type="button" data-find="shuffle"></button><button type="button" data-find="back" title="Your favourites page as it was" hidden>↩ Back to the list</button></form>
            <div class="s34-favmix-status" hidden><span role="status"></span><button type="button"></button><select class="s34-coll-sort" title="Order of the posts" aria-label="Order of the posts">
                <option value="list">As in your favourites</option>
                <option value="shuffle">Shuffled</option>
                <option value="idhi">Post number, high → low</option>
                <option value="idlo">Post number, low → high</option></select></div>`;
    const form = box.querySelector('form');
    const input = form.querySelector('input');
    const shuffle = form.querySelector('[data-find="shuffle"]');
    const ui = {
        status: box.querySelector('.s34-favmix-status'),
        mixed: on => { form.querySelector('[data-find="back"]').hidden = ui.status.hidden = !on; if (!on) input.value = ''; label(); }
    };
    function label() {
        const on = !!favMix && favMix.order === 'shuffle';
        shuffle.textContent = on ? '🔀 Shuffle again' : '🔀 Shuffle';
        shuffle.title = on ? 'A new mix' : 'All your favourites – or the ones your search finds – in random order, right here on the page';
    }
    label();
    // (ticked posts: the selection belongs to what's on the page)
    const free = () => {
        if (batchRunning) { showToast('One moment – the selected posts aren\'t done yet.'); return false; }
        if (selectMode) setSelectMode(false);
        return true;
    };
    let timer = null, last = '';
    function show(order) {
        clearTimeout(timer);
        if (!free()) return;
        last = input.value;
        if (favMix) favMix.show(input.value, order); else startFavMix(ui, input.value, order);
        label();
    }
    // An emptied field in the normal order = the page as it was
    function search() {
        const order = favMix ? favMix.order : 'list';
        if (input.value.trim() || (favMix && order !== 'list')) show(order);
        else if (favMix && free()) { last = ''; favMix.leave(); }
    }
    input.addEventListener('keydown', e => e.stopPropagation());
    form.addEventListener('submit', e => { e.preventDefault(); if (input.value.trim() || favMix) search(); else input.focus(); });
    // (once the results are on the page, they follow your typing)
    input.addEventListener('input', e => {
        clearTimeout(timer);
        if (!favMix || e.isComposing) return;
        timer = setTimeout(() => { if (favMix && input.value !== last) search(); }, 300);
    });
    shuffle.addEventListener('click', () => show('shuffle'));
    ui.status.querySelector('select').addEventListener('change', e => show(e.target.value));
    ui.status.querySelector('button').addEventListener('click', e => { if (favMix) { if (e.target.textContent === 'Stop') favMix.stop(); else favMix.read(true); } });
    form.querySelector('[data-find="back"]').addEventListener('click', () => { clearTimeout(timer); if (favMix && free()) favMix.leave(); });
    return box;
}
