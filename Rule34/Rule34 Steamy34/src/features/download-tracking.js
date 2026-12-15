// features/download-tracking.js – Gesehen / heruntergeladen merken
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 7066–7363.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG, isPostView, params } from '../core/settings.js';
import { showToast } from '../ui/toast.js';
import { styleDlThumbButton, styleSeenButton, thumbButtonsHidden } from '../ui/thumb-buttons.js';
import { addDlHistory } from '../ui/windows.js';
import { popupState } from '../ui/popup.js';
import { stylePopupExtras } from './collections-sync.js';
import { rememberDlThumb } from './downloads-window.js';
import { dropDownloadedFromCollections } from './collections.js';
import { rememberLookAlike } from './look-alikes.js';

// ---- Downloaded posts are remembered (post id -> time) ----
export const DOWNLOADED_KEY = 'steamy34_downloaded';

export const DOWNLOADED_LIMIT = 50000;

export let downloaded = null;

// If reading the stored list ever fails, nothing is saved over it
// (saving would replace your whole history with an almost empty list)
export let downloadedUnreadable = false;


export function loadDownloaded() {
    try {
        const v = GM_getValue(DOWNLOADED_KEY, {});
        downloadedUnreadable = false;
        downloaded = v && typeof v === 'object' ? v : {};
    } catch (e) { downloaded = {}; downloadedUnreadable = true; }
    return downloaded;
}


export function isDownloaded(id) {
    if (!id) return false;
    return !!(downloaded || loadDownloaded())[id];
}


export function postIdFrom(url) {
    try { return new URL(url, location.href).searchParams.get('id') || ''; } catch (e) { return ''; }
}


export function thumbPostId(thumb) {
    const a = thumb.querySelector('a[href*="id="]');
    return (a && postIdFrom(a.getAttribute('href'))) || (thumb.id || '').replace(/^s/, '');
}


// info (optional): { thumb, tags: { artist, character, copyright } } for the history
export function rememberDownload(id, info) {
    if (id) touchedNow.add(id);
    if (!id || !CONFIG.trackDownloads) return;
    addDlHistory(id, info);
    if (info && info.thumb) rememberDlThumb(id, info.thumb); // (the Downloads window shows it)
    if (info && info.thumb) rememberLookAlike(id, info.thumb); // (3.25) its fingerprint, for the look-alike question
    loadDownloaded(); // fresh copy (another tab may have added some)
    downloaded[id] = Date.now();
    const ids = Object.keys(downloaded);
    if (ids.length > DOWNLOADED_LIMIT) {
        ids.sort((a, b) => downloaded[a] - downloaded[b])
           .slice(0, ids.length - DOWNLOADED_LIMIT)
           .forEach(k => delete downloaded[k]);
    }
    if (!downloadedUnreadable) GM_setValue(DOWNLOADED_KEY, downloaded);
    bumpMarksRev();
    showDownloadedState();
    dropDownloadedFromCollections([id]);
    // (Beta 3.16) the popup's Download / Downloaded buttons follow at once
    if (popupState && String(postIdFrom(popupState.postUrl)) === String(id)) {
        styleDownloadButton(popupState.overlay.querySelector('.s34-dl-btn'), true);
        try { stylePopupExtras(); } catch (e) {}
    }
}


// Change counter for the downloaded / viewed lists (see the focus handler)
const MARKS_REV_KEY = 'steamy34_marks_rev';

let marksRevSeen = (() => { try { return GM_getValue(MARKS_REV_KEY, 0); } catch (e) { return 0; } })();

export function bumpMarksRev() {
    marksRevSeen = Date.now();
    GM_setValue(MARKS_REV_KEY, marksRevSeen);
}


// Download buttons: "⬇ Download" or "✓ Downloaded"
// Download button: "⬇ Download [B]" with "Original · maximum resolution"
// underneath (or "✓ Downloaded" once you have it)
export function downloadButtonHtml() {
    return '<span class="s34-dl-main">⬇ Download</span><kbd></kbd>' +
           '<span class="s34-dl-sub">Original file · maximum resolution</span>';
}


export function styleDownloadButton(btn, done) {
    if (!btn) return;
    // (3.19) a download of this post still loading: the button says so
    const id = String((btn.closest('.s34-pv-overlay') ? popupState && postIdFrom(popupState.postUrl) : params.get('id')) || '');
    if (id && dlBusy.has(id)) { paintDlBusy(btn, dlBusy.get(id)); return; }
    btn.classList.remove('s34-dl-busy', 's34-dl-unknown');
    btn.classList.toggle('s34-dl-done', done);
    const main = btn.querySelector('.s34-dl-main');
    const sub = btn.querySelector('.s34-dl-sub');
    if (main) main.textContent = done ? '✓ Downloaded' : '⬇ Download';
    if (sub) sub.textContent = done ? 'Click to download the original again' : 'Original file · maximum resolution';
    btn.title = done ? 'Already downloaded – click to download it again'
                     : 'Download the original file in maximum resolution, with tags in the filename';
}


// (3.19) A Discord wish: show that something is downloading. Post id -> how far
// (0-100 %, or -1 while the size isn't known); the Download buttons of that post
// show "Downloading… 42 %" with a bar filling up.
export const dlBusy = new Map();

function paintDlBusy(btn, p) {
    btn.classList.add('s34-dl-busy');
    btn.classList.remove('s34-dl-done');
    btn.classList.toggle('s34-dl-unknown', !(p >= 0));
    btn.style.setProperty('--s34-dl-p', (p >= 0 ? p : 0) + '%');
    const main = btn.querySelector('.s34-dl-main');
    const sub = btn.querySelector('.s34-dl-sub');
    if (main) main.textContent = '⬇ Downloading…' + (p >= 0 ? ' ' + p + ' %' : '');
    if (sub) sub.textContent = 'Loading the original – it saves by itself when done';
    btn.title = 'Downloading – it saves by itself when it\'s done';
}

export function showDlBusy(id) {
    id = String(id || '');
    const btns = [];
    if (isPostView && String(params.get('id')) === id) btns.push(document.querySelector('.s34-dl-btn:not([data-act])'));
    if (popupState && String(postIdFrom(popupState.postUrl)) === id) btns.push(popupState.overlay.querySelector('.s34-dl-btn'));
    btns.forEach(b => b && styleDownloadButton(b, CONFIG.trackDownloads && isDownloaded(id)));
}


// ---- Viewed posts are remembered too (opened as page or popup) ----
export const VIEWED_KEY = 'steamy34_viewed';

const VIEWED_LIMIT = 30000;

let viewed = null;

let viewedUnreadable = false; // same protection as for downloads

export function resetDownloaded() { downloaded = null; }
export function resetViewed() { viewed = null; }


export function loadViewed() {
    try {
        const v = GM_getValue(VIEWED_KEY, {});
        viewedUnreadable = false;
        viewed = v && typeof v === 'object' ? v : {};
    } catch (e) { viewed = {}; viewedUnreadable = true; }
    return viewed;
}


export function isViewed(id) {
    if (!id) return false;
    return !!(viewed || loadViewed())[id];
}


// Posts opened/downloaded since this page loaded: never hidden by the
// "Hide viewed / downloaded" switches (they'd vanish under your cursor)
export const touchedNow = new Set();


// Viewed posts are noted in memory right away and saved a moment later
// in one go (saving the whole list on every click was slow)
const viewedPending = {};

let viewedSaveTimer = null;


// (Beta 3.8) "Mark all as downloaded" on the favourites page: only the
// mark, no file and no Stats entry. Resolves the ids that were new.
export function markDownloadedOnly(ids) {
    if (!CONFIG.trackDownloads) return [];
    loadDownloaded();
    const fresh = ids.filter(id => id && !downloaded[id]);
    fresh.forEach(id => { downloaded[id] = Date.now(); touchedNow.add(id); });
    if (fresh.length && !downloadedUnreadable) { GM_setValue(DOWNLOADED_KEY, downloaded); bumpMarksRev(); }
    if (fresh.length) dropDownloadedFromCollections(fresh);
    return fresh;
}

export function unmarkDownloaded(ids) {
    loadDownloaded();
    ids.forEach(id => delete downloaded[id]);
    if (!downloadedUnreadable) { GM_setValue(DOWNLOADED_KEY, downloaded); bumpMarksRev(); }
}


// Downloaded posts count as viewed - unless you switch their eye off
// (Beta 3.8): those few are kept here
export const UNSEEN_KEY = 'steamy34_unseen';

export function getUnseen() { try { const v = GM_getValue(UNSEEN_KEY, {}); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }

function setUnseen(id, on) {
    const u = getUnseen();
    if (!!u[id] === on) return;
    if (on) u[id] = Date.now(); else delete u[id];
    GM_setValue(UNSEEN_KEY, u);
}

export function isSeen(id, done) { return isViewed(id) || (done && !getUnseen()[id]); }


// The eye on thumbnails: viewed on / off (also for downloaded posts)
export function setThumbViewed(id, on) {
    if (!id) return;
    if (on) { setUnseen(id, false); rememberView(id); saveViewed(); }
    else { forgetView(id); if (isDownloaded(id)) setUnseen(id, true); }
}


export function rememberView(id) {
    if (id) touchedNow.add(id);
    if (!id || !CONFIG.trackViewed) return;
    if (getUnseen()[id]) setUnseen(id, false);
    if (!viewed) loadViewed();
    viewed[id] = viewedPending[id] = Date.now();
    clearTimeout(viewedSaveTimer);
    viewedSaveTimer = setTimeout(saveViewed, 1500);
}


export function saveViewed() {
    viewedSaveTimer = null;
    if (!Object.keys(viewedPending).length) return;
    loadViewed(); // fresh copy: another tab may have added some
    Object.assign(viewed, viewedPending);
    Object.keys(viewedPending).forEach(k => delete viewedPending[k]);
    const ids = Object.keys(viewed);
    if (ids.length > VIEWED_LIMIT) {
        ids.sort((a, b) => viewed[a] - viewed[b])
           .slice(0, ids.length - VIEWED_LIMIT)
           .forEach(k => delete viewed[k]);
    }
    if (!viewedUnreadable) GM_setValue(VIEWED_KEY, viewed);
    bumpMarksRev();
}

// (Beta 3.7.4) The eye button on thumbnails: "not viewed after all"
function forgetView(id) {
    if (!id) return;
    delete viewedPending[id];
    loadViewed();
    Object.assign(viewed, viewedPending);
    delete viewed[id];
    if (!viewedUnreadable) GM_setValue(VIEWED_KEY, viewed);
    bumpMarksRev();
}


// Marks every place that shows a post: thumbnails, popup, post page.
// Thumbnails: green ✓ = downloaded, eye = viewed (and slightly faded).
// thumbs: only these (e.g. the one just opened); default: all on the page
export function showDownloadedState(thumbs) {
    if (!CONFIG.trackDownloads && !CONFIG.trackViewed) return;
    (thumbs || document.querySelectorAll('.image-list span.thumb')).forEach(thumb => {
        if (!thumb) return;
        const id = thumb._s34Id || (thumb._s34Id = thumbPostId(thumb));
        const done = CONFIG.trackDownloads && isDownloaded(id);
        const seen = CONFIG.trackViewed && isSeen(id, done);
        thumb.classList.toggle('s34-was-downloaded', done);
        thumb.classList.toggle('s34-was-viewed', seen);
        thumb.classList.toggle('s34-touched-now', touchedNow.has(id));
        // (Beta 3.8) The ⬇ and 👁 buttons show the state themselves (green /
        // blue, and they stay while not hovering) - the corner mark is only
        // drawn for what has no button (switched off, or phones: no hover)
        const dlBtn = thumb.querySelector('.s34-tdl'), eyeBtn = thumb.querySelector('.s34-tseen');
        styleSeenButton(eyeBtn, seen);
        styleDlThumbButton(dlBtn, done);
        const fly = thumb.querySelector('.s34-tseen-fly');
        if (fly) {
            fly.querySelector('[data-m="viewed"]').classList.toggle('s34-on', seen);
            const fd = fly.querySelector('[data-m="dl"]');
            if (fd) fd.classList.toggle('s34-on', done);
        }
        const usable = b => !!b && !thumbButtonsHidden();
        let want = done ? 'dl' : seen ? 'seen' : '';
        if (want === 'dl' && usable(dlBtn)) want = '';
        if (want === 'seen' && usable(eyeBtn)) want = '';
        let mark = thumb.querySelector('.s34-dl-mark');
        if (!want || !CONFIG.thumbMarks) { if (mark) mark.remove(); return; }
        if (!mark) {
            mark = document.createElement('span');
            // Clicking the icon opens the post like the thumbnail does -
            // the "viewed" eye undoes "viewed" instead (Beta 3.7.4: people
            // clicked it to un-see a post, which opened it = viewed again)
            mark.addEventListener('click', e => {
                e.preventDefault();
                e.stopPropagation();
                if (mark.dataset.kind === 'seen') {
                    const pid = thumbPostId(thumb);
                    setThumbViewed(pid, false);
                    showDownloadedState([thumb]);
                    showToast('Marked as not viewed', 'Undo', () => { setThumbViewed(pid, true); showDownloadedState([thumb]); });
                    return;
                }
                const a = thumb.querySelector('a[href]');
                if (a) a.click();
            });
            thumb.appendChild(mark);
        }
        if (mark.dataset.kind !== want) {
            mark.dataset.kind = want;
            mark.className = 's34-dl-mark' + (want === 'seen' ? ' s34-seen-mark' : '');
            // Download icon (arrow into a tray) / eye icon
            mark.innerHTML = want === 'dl'
                ? '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/></svg>'
                : '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
            mark.dataset.label = want === 'dl' ? 'Downloaded' : 'Viewed – click to undo';
            mark.title = want === 'dl' ? 'Downloaded – click to open' : 'Viewed – click to mark as not viewed';
        }
    });
    if (!CONFIG.trackDownloads) return;
    if (isPostView) {
        styleDownloadButton(document.querySelector('.s34-dl-btn:not([data-act])'), isDownloaded(params.get('id')));
    }
    if (popupState) {
        styleDownloadButton(popupState.overlay.querySelector('.s34-dl-btn'), isDownloaded(postIdFrom(popupState.postUrl)));
    }
}

// Startcode: läuft beim Import von src/init.js (im Original an dieser Stelle
// im IIFE-Rumpf, in derselben Reihenfolge).
export function mount() {

    // Don't lose the last few when the page is left
    window.addEventListener('pagehide', () => { if (viewedSaveTimer) { clearTimeout(viewedSaveTimer); saveViewed(); } });


    // Downloads in another tab show up here when you come back
    // ...but only if another tab actually changed something: a tiny "change
    // counter" is compared first, the big lists are only read when it moved.
    window.addEventListener('focus', () => {
        if (!CONFIG.trackDownloads && !CONFIG.trackViewed) return;
        let rev = 0;
        try { rev = GM_getValue(MARKS_REV_KEY, 0); } catch (e) {}
        if (rev === marksRevSeen) return;
        marksRevSeen = rev;
        loadDownloaded();
        loadViewed();
        showDownloadedState();
    });
}
