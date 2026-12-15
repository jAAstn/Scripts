// ui/thumb-buttons.js – Thumbnail-Buttons (♥, ⬇, 👁, Sammlung), Long-Press, Hover-Info
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 14444–14733.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG, NO_HOVER, params } from '../core/settings.js';
import { thumbTags } from './theme.js';
import { showToast } from './toast.js';
import { FOLDER_SVG } from './windows.js';
import { isDownloaded, isSeen, markDownloadedOnly, setThumbViewed, showDownloadedState, thumbPostId, unmarkDownloaded } from '../features/download-tracking.js';
import { confirmRedownload, folderAllowed, getFolderHandle } from '../features/download.js';
import { fetchPostDoc } from '../features/hover-preview.js';
import { allThumbs, getFavs, isFav, setBusy, styleFavButton, toggleFavourite } from '../features/favourites.js';
import { downloadThumb } from '../features/api.js';
import { collectionNamesOf, inWatchLater, toggleLaterFor } from '../features/collections-sync.js';
import { updateDownloadsCount } from '../features/downloads-window.js';
import { getCollections, openCollectMenu } from '../features/collections.js';
import { lookAlikeOk } from '../features/look-alikes.js';

// ---- (Beta 3.7.4) Download and viewed buttons next to the ♥ on thumbnails ----
export const TB_DL_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/></svg>';

export const TB_EYE_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';


// On = blue and always there; off = only while hovering
export function styleSeenButton(btn, seen) {
    if (!btn || btn.dataset.seen === String(seen)) return;
    btn.dataset.seen = String(seen);
    btn.classList.toggle('s34-on', seen);
    if (!btn.firstChild) btn.innerHTML = TB_EYE_SVG;
    // (no tooltip: the strip next to it says it - a tooltip covered it)
    btn.setAttribute('aria-label', seen ? 'Viewed – click to mark as not viewed' : 'Mark as viewed');
}


// Collection button: lit (amber) and always there when the post is in a collection
function styleCollThumbButton(btn, id) {
    if (!btn) return;
    const names = typeof collectionNamesOf === 'function' ? collectionNamesOf(id) : [];
    btn.classList.toggle('s34-on', names.length > 0);
    btn.title = names.length ? 'In ' + names.join(', ') + ' – click to change' : 'Save to a collection';
    btn.setAttribute('aria-label', btn.title);
}

export function refreshCollThumbButtons() {
    document.querySelectorAll('.s34-tcoll').forEach(b => { const t = b.closest('span.thumb'); if (t) styleCollThumbButton(b, thumbPostId(t)); });
    markCollectionThumbs();
}


// (Beta 3.13) "Hide posts in collections": thumbnails of posts in a collection
// get a class. Ones you put in this visit stay where they are (they'd vanish
// under your cursor) - like "Hide viewed".
let collAtLoad = null;

export function markCollectionThumbs(thumbs) {
    if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', () => markCollectionThumbs(), { once: true }); return; } // (collections can't be read that early)
    let ids;
    try { ids = new Set([].concat(...getCollections().map(c => c.posts.map(p => String(p.id))))); } catch (e) { return; }
    if (!collAtLoad) collAtLoad = new Set(ids);
    (thumbs || document.querySelectorAll('.image-list span.thumb')).forEach(t => {
        const id = String(t._s34Id || thumbPostId(t));
        const inColl = ids.has(id);
        t.classList.toggle('s34-in-coll', inColl);
        t.classList.toggle('s34-coll-justin', inColl && !collAtLoad.has(id)); // (3.16.2: was s34-coll-new - clashed with the "+ New collection" card)
    });
}


// On = green and always there
export function styleDlThumbButton(btn, done) {
    if (!btn || btn.dataset.done === String(done)) return;
    btn.dataset.done = String(done);
    btn.classList.toggle('s34-on', done);
    btn.title = done ? 'Downloaded – click to download it again' : 'Download';
    btn.setAttribute('aria-label', btn.title);
}


// The buttons need a mouse: phones (and very narrow windows) keep the corner marks
export const THUMB_NO_HOVER = '(hover: none), (max-width: 760px), (pointer: coarse) and (max-width: 1000px)';

export function thumbButtonsHidden() { try { return window.matchMedia(THUMB_NO_HOVER).matches; } catch (e) { return false; } }


async function thumbDownload(thumb, btn) {
    if (btn.classList.contains('s34-busy')) return;
    const id = thumbPostId(thumb);
    if (CONFIG.confirmRedownload && CONFIG.trackDownloads && isDownloaded(id) && !(await confirmRedownload())) return;
    if (!isDownloaded(id)) { const im = thumb.querySelector('img'); if (!(await lookAlikeOk(id, im && (im.currentSrc || im.src)))) return; } // (3.25)
    // Ask for the download folder now, while the click still counts
    const folder = await getFolderHandle().catch(() => null);
    if (folder) await folderAllowed(folder, true);
    setBusy(btn, true);
    let ok = false;
    try { ok = await downloadThumb(thumb, 'popup'); } catch (e) { console.warn('[steamy34] Thumbnail download failed:', e); }
    setBusy(btn, false);
    showDownloadedState([thumb]);
    showToast(ok ? 'Downloaded' : 'The download didn\'t work – try it in the popup.');
}


// (Beta 3.9.4) Phones have no hover: hold a thumbnail for a moment and its
// buttons come up as a sheet (favourite, download, viewed, collection, later)
let longPressDone = 0;

export function setupThumbLongPress() {
    if (!thumbButtonsHidden()) return; // (computers: the hover buttons)
    let timer = null, start = null;
    document.addEventListener('touchstart', e => {
        const t = e.target.closest && e.target.closest('.image-list span.thumb');
        if (!t || e.touches.length !== 1) return;
        start = { x: e.touches[0].clientX, y: e.touches[0].clientY };
        clearTimeout(timer);
        timer = setTimeout(() => { longPressDone = Date.now(); try { navigator.vibrate && navigator.vibrate(12); } catch (err) {} openThumbSheet(t); }, 480);
    }, { passive: true });
    document.addEventListener('touchmove', e => {
        if (!start || !e.touches[0]) return;
        if (Math.abs(e.touches[0].clientX - start.x) + Math.abs(e.touches[0].clientY - start.y) > 12) clearTimeout(timer);
    }, { passive: true });
    document.addEventListener('touchend', () => clearTimeout(timer), { passive: true });
    // the tap that ends a long press doesn't open the post; no browser menu either
    window.addEventListener('click', e => {
        if (Date.now() - longPressDone < 700 && e.target.closest && e.target.closest('.image-list span.thumb')) { e.preventDefault(); e.stopImmediatePropagation(); }
    }, true);
    document.addEventListener('contextmenu', e => { if (e.target.closest && e.target.closest('.image-list span.thumb')) e.preventDefault(); });
}


function openThumbSheet(thumb) {
    if (document.querySelector('.s34-tsheet-overlay')) return;
    const id = thumbPostId(thumb);
    const img = thumb.querySelector('img');
    const overlay = document.createElement('div');
    overlay.className = 's34-overlay s34-tsheet-overlay';
    const sheet = document.createElement('div');
    sheet.className = 's34-tsheet';
    const fav = isFav(id), seen = CONFIG.trackViewed && isSeen(id, CONFIG.trackDownloads && isDownloaded(id));
    const inLater = typeof inWatchLater === 'function' && inWatchLater(id);
    sheet.innerHTML = `<div class="s34-tsheet-head"><b>Post #${id}</b><button type="button" data-a="close">✕</button></div>
            <button type="button" data-a="fav">${fav ? '♥ Remove from favourites' : '♡ Add to favourites'}</button>
            <button type="button" data-a="dl">⬇ Download</button>
            ${CONFIG.trackViewed ? `<button type="button" data-a="seen">${seen ? '👁 Mark as not viewed' : '👁 Mark as viewed'}</button>` : ''}
            <button type="button" data-a="coll">📁 Save to collection</button>
            <button type="button" data-a="later">${inLater ? '🕒 Take off Watch later' : '🕒 Watch later'}</button>`;
    overlay.appendChild(sheet);
    const close = () => overlay.remove();
    overlay.addEventListener('click', e => {
        if (e.target === overlay) { close(); return; }
        const b = e.target.closest('[data-a]');
        if (!b) return;
        const a = b.dataset.a;
        if (a === 'close') close();
        else if (a === 'fav') { close(); toggleFavourite(id, thumb.querySelector('.s34-fav-btn')); }
        else if (a === 'dl') { close(); thumbDownload(thumb, thumb.querySelector('.s34-tdl') || document.createElement('button')); }
        else if (a === 'seen') { close(); setThumbViewed(id, !seen); showDownloadedState([thumb]); }
        else if (a === 'coll') { openCollectMenu(b, [{ id, thumb: img ? img.getAttribute('src') : '', tags: img ? thumbTags(img).trim() : '' }]); close(); }
        else if (a === 'later') { close(); toggleLaterFor(id, img ? img.getAttribute('src') : '', img ? thumbTags(img).trim() : ''); }
    });
    document.body.appendChild(overlay);
}


function addThumbButtons(thumbs) {
    const wantDl = CONFIG.thumbDlButton, wantSeen = CONFIG.thumbSeenButton && CONFIG.trackViewed, wantColl = CONFIG.thumbCollButton;
    if (!wantDl && !wantSeen && !wantColl) return;
    const made = [];
    thumbs.forEach(thumb => {
        if (thumb.querySelector('.s34-tbtns')) return;
        const id = thumbPostId(thumb);
        if (!id) return;
        const box = document.createElement('span');
        box.className = 's34-tbtns';
        const dl = document.createElement('button');
        dl.type = 'button';
        dl.className = 's34-tbtn s34-tdl';
        dl.innerHTML = TB_DL_SVG;
        styleDlThumbButton(dl, !!(CONFIG.trackDownloads && isDownloaded(id)));
        dl.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); thumbDownload(thumb, dl); });
        if (wantDl) box.appendChild(dl);
        if (wantColl) {
            // (Beta 3.9.2) Save to a collection right from the thumbnail
            const cb = document.createElement('button');
            cb.type = 'button';
            cb.className = 's34-tbtn s34-tcoll';
            cb.innerHTML = FOLDER_SVG.replace('width="15" height="15"', 'width="13" height="13"');
            styleCollThumbButton(cb, id);
            const postOf = () => { const img = thumb.querySelector('img'); return [{ id, thumb: img ? img.getAttribute('src') : '', tags: img ? thumbTags(img).trim() : '' }]; };
            cb.addEventListener('click', e => {
                e.preventDefault(); e.stopPropagation();
                openCollectMenu(cb, postOf(), { menu: e.shiftKey });
            });
            cb.addEventListener('contextmenu', e => { e.preventDefault(); e.stopPropagation(); openCollectMenu(cb, postOf(), { menu: true }); });
            box.appendChild(cb);
        }
        if (wantSeen) {
            // (Beta 3.8) The eye opens a small strip to its left while
            // hovering: "Viewed" and "Downloaded" - the second only marks
            // the post (nothing is downloaded). A click on the eye itself
            // switches "viewed" as before.
            const wrap = document.createElement('span');
            wrap.className = 's34-tseen-wrap';
            const fly = document.createElement('span');
            fly.className = 's34-tseen-fly';
            // (Beta 3.17.2, #22) a narrow (tall) thumbnail has no room to the left of the
            // eye: then the strip opens downwards instead of being cut off
            wrap.addEventListener('mouseenter', () => {
                const room = wrap.getBoundingClientRect().left - thumb.getBoundingClientRect().left;
                fly.classList.toggle('s34-fly-down', room < (CONFIG.trackDownloads ? 200 : 95));
            });
            fly.innerHTML = `<button type="button" data-m="viewed">${TB_EYE_SVG}<span>Viewed</span></button>`
                + (CONFIG.trackDownloads ? `<button type="button" data-m="dl" title="Only the mark – nothing is downloaded">${TB_DL_SVG}<span>Downloaded</span></button>` : '');
            fly.addEventListener('click', e => {
                const b = e.target.closest('[data-m]');
                e.preventDefault();
                e.stopPropagation();
                if (!b) return;
                if (b.dataset.m === 'viewed') {
                    setThumbViewed(id, !b.classList.contains('s34-on'));
                } else if (b.classList.contains('s34-on')) {
                    unmarkDownloaded([id]);
                    showToast('No longer marked as downloaded.');
                } else {
                    markDownloadedOnly([id]);
                    showToast('Marked as downloaded – nothing was downloaded.');
                }
                showDownloadedState([thumb]);
                if (typeof updateDownloadsCount === 'function') updateDownloadsCount();
            });
            const seen = document.createElement('button');
            seen.type = 'button';
            seen.className = 's34-tbtn s34-tseen';
            styleSeenButton(seen, !!(CONFIG.trackViewed && isSeen(id, CONFIG.trackDownloads && isDownloaded(id))));
            seen.addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                setThumbViewed(id, seen.dataset.seen !== 'true');
                showDownloadedState([thumb]);
            });
            wrap.append(fly, seen);
            box.prepend(wrap);
        }
        thumb.appendChild(box);
        made.push(thumb);
    });
    // the marks were drawn before the buttons existed - the buttons show it now
    if (made.length) showDownloadedState(made);
}


export function addFavButtons(thumbs) {
    addThumbButtons(thumbs || allThumbs());
    // (your own favourites page keeps the ♥ - it's how posts are removed there)
    if (!CONFIG.favButtons || (!CONFIG.thumbHeart && params.get('page') !== 'favorites')) return;
    const favs = getFavs();
    (thumbs || allThumbs()).forEach(thumb => {
        if (thumb.querySelector('.s34-fav-btn')) return;
        const id = thumbPostId(thumb);
        if (!id) return;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 's34-fav-btn';
        styleFavButton(btn, !!favs[id], false);
        btn.addEventListener('click', e => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavourite(id, btn);
        });
        thumb.appendChild(btn);
    });
}


// ---- Score & resolution while hovering a thumbnail ----
function renderHoverInfo(pill, score, size) {
    pill.textContent = [score !== '' && score != null ? '★ ' + score : '', size].filter(Boolean).join('  ·  ') || '…';
}


function showHoverInfo(thumb) {
    let pill = thumb.querySelector('.s34-info');
    if (!pill) {
        pill = document.createElement('span');
        pill.className = 's34-info';
        thumb.appendChild(pill);
    }
    const img = thumb.querySelector('img');
    const m = img && thumbTags(img).match(/ score:(-?\d+) /);
    const score = thumb.dataset.s34Score || (m ? m[1] : '');
    renderHoverInfo(pill, score, thumb.dataset.s34Size || '');
    if (thumb.dataset.s34Size) return;

    // Resolution is only on the post page: load it if you keep hovering
    // (a full second since Beta 3.5, and in line behind what you asked
    // for - sweeping the mouse over the list loads nothing)
    setTimeout(() => {
        if (!thumb.matches(':hover') || thumb.dataset.s34Size) return;
        const a = thumb.querySelector('a[href]');
        if (!a) return;
        pill.classList.add('s34-info-loading');
        fetchPostDoc(a.href, 'hover', { wanted: () => thumb.matches(':hover') }).then(doc => {
            pill.classList.remove('s34-info-loading');
            if (!doc) return;
            const text = (doc.querySelector('#stats') || doc.body || doc.documentElement).textContent;
            const s = text.match(/Size:\s*(\d+)\s*[x×]\s*(\d+)/i);
            const sc = text.match(/Score:\s*(-?\d+)/i);
            if (s) thumb.dataset.s34Size = s[1] + '×' + s[2];
            if (sc) thumb.dataset.s34Score = sc[1];
            renderHoverInfo(pill, thumb.dataset.s34Score || score, thumb.dataset.s34Size || '');
        });
    }, 1000);
}


export function setupHoverInfo(thumbs) {
    if (!CONFIG.hoverInfo || NO_HOVER) return;
    (thumbs || allThumbs()).forEach(thumb => {
        if (thumb.dataset.s34Info) return;
        thumb.dataset.s34Info = '1';
        let timer = null;
        thumb.addEventListener('mouseenter', () => {
            clearTimeout(timer);
            timer = setTimeout(() => showHoverInfo(thumb), 300);
        });
        thumb.addEventListener('mouseleave', () => clearTimeout(timer));
    });
}
