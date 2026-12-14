// features/popup-zoom.js – Popup: Vorladen, Zoom, Long-Strips
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 18990–19176.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG } from '../core/settings.js';
import { isVideoThumb } from '../ui/theme.js';
import { isLongStrip, setStripZoom, showPictureZoom, showStripZoom, stepStripZoom, stripWidth, wheelZoomFactor } from '../core/helpers.js';
import { popupState, visibleThumbs } from '../ui/popup.js';
import { fetchPostDoc, mediaCandidates } from './hover-preview.js';

// ---- Popup: the next post in advance ----
// Since Beta 3.5 only the next one (not next AND previous), and gently:
// its picture comes straight from the image server (guessed from the
// thumbnail like the popup does - no rule34 page needed), its post page
// (tags, info) only once you've stayed on a post for a moment - flipping
// fast loads nothing extra. Fewer page loads = fewer Cloudflare checks.
const preloadedPosts = new Set();

const PRELOAD_DWELL_MS = 1500;


function preloadPicture(img) {
    const urls = mediaCandidates(img, false);
    let i = 0;
    const pre = new Image();
    pre.decoding = 'async';
    pre.onerror = () => { if (++i < urls.length) pre.src = urls[i]; };
    if (urls.length) pre.src = urls[0];
}


function preloadThumb(thumb, stillThere) {
    const a = thumb && thumb.querySelector('a[href]');
    const img = thumb && thumb.querySelector('img');
    if (!a || !img || preloadedPosts.has(a.href)) return;
    preloadedPosts.add(a.href);
    if (!isVideoThumb(img)) preloadPicture(img);
    fetchPostDoc(a.href, 'preload', { wanted: stillThere }); // waits in line behind what you asked for
}


export function preloadNeighbours(thumb) {
    if (!CONFIG.popupPreload) return;
    const list = visibleThumbs();
    const i = list.indexOf(thumb);
    if (i < 0 || !list[i + 1]) return;
    const stillThere = () => !!popupState && popupState.thumb === thumb;
    setTimeout(() => { if (stillThere()) preloadThumb(list[i + 1], () => !!popupState); }, PRELOAD_DWELL_MS);
}


// ---- Popup: click an image to see it at full size, drag to move ----
export function resetZoom(stage) {
    stage.classList.remove('s34-pv-zoomed', 's34-pv-dragging', 's34-pv-strip');
    stage.querySelectorAll('img.s34-pv-media').forEach(i => { i.style.width = ''; i.style.height = ''; i.style.marginTop = ''; });
    delete stage._s34FitW;
}


// (3.19) Ctrl + scroll (or a touchpad pinch) on any picture in the popup: zoom in /
// out step by step, the spot under the mouse stays put. Back at the fitted size it's
// the normal view again; Ctrl + 0 or a click goes back too.
function wheelZoom(img, e) {
    const stage = img.closest('.s34-pv-stage');
    const nw = img.naturalWidth, nh = img.naturalHeight;
    if (!stage || !nw || !nh) return;
    const r = img.getBoundingClientRect();
    let cur, left, top;
    if (!stage.classList.contains('s34-pv-zoomed')) {
        const s = Math.min(r.width / nw, r.height / nh);
        cur = nw * s; left = r.left + (r.width - cur) / 2; top = r.top + (r.height - nh * s) / 2;
        stage._s34FitW = cur;
    } else { cur = r.width; left = r.left; top = r.top; }
    const fitW = stage._s34FitW || cur;
    const fx = (e.clientX - left) / cur, fy = (e.clientY - top) / (cur * nh / nw);
    const W = Math.min(cur * wheelZoomFactor(e.deltaY), Math.max(nw * 4, fitW * 6));
    stage._s34ZoomAt = Date.now();
    if (W <= fitW * 1.02) { resetZoom(stage); showPictureZoom(1); return; }
    const H = W * nh / nw;
    stage.classList.add('s34-pv-zoomed');
    img.style.width = W + 'px';
    img.style.height = H + 'px';
    img.style.marginTop = Math.max(0, (stage.clientHeight - H) / 2) + 'px'; // (still smaller than the window: in the middle)
    const n = img.getBoundingClientRect();
    stage.scrollLeft += n.left + fx * W - e.clientX;
    stage.scrollTop += n.top + fy * H - e.clientY;
    showPictureZoom(W / fitW);
}


function toggleZoom(img, e) {
    const stage = img.closest('.s34-pv-stage');
    if (!stage) return;
    if (stage.classList.contains('s34-pv-zoomed')) { resetZoom(stage); return; }
    const nw = img.naturalWidth, nh = img.naturalHeight;
    if (!nw || !nh) return;
    // Where in the picture was clicked (the picture sits inside the box)
    const r = img.getBoundingClientRect();
    const scale = Math.min(r.width / nw, r.height / nh);
    const dw = nw * scale, dh = nh * scale;
    const ox = r.left + (r.width - dw) / 2, oy = r.top + (r.height - dh) / 2;
    const fx = Math.min(Math.max((e.clientX - ox) / dw, 0), 1);
    const fy = Math.min(Math.max((e.clientY - oy) / dh, 0), 1);
    // Full size, or twice the fitted size for small pictures
    const W = nw > dw * 1.2 ? nw : dw * 2;
    const H = W * nh / nw;
    stage.classList.add('s34-pv-zoomed');
    img.style.width = W + 'px';
    img.style.height = H + 'px';
    stage.scrollLeft = fx * W - stage.clientWidth / 2;
    stage.scrollTop = fy * H - stage.clientHeight / 2;
}


// Long strips (comics) open fitted to the width, scrolled to the top.
// A click shows the whole strip, another one full size - like any picture.
export function fitLongStrip(img) {
    const stage = img.closest('.s34-pv-stage');
    const nw = img.naturalWidth, nh = img.naturalHeight;
    if (!stage || !isLongStrip(nw, nh)) return false;
    const fittedW = Math.min(stage.clientWidth / nw, stage.clientHeight / nh) * nw;
    stage.classList.add('s34-pv-zoomed', 's34-pv-strip');
    const size = () => {
        const W = stripWidth(stage.clientWidth, stage.clientHeight, nw); // (without the scrollbar, once there is one)
        img.style.width = W + 'px';
        img.style.height = (W * nh / nw) + 'px';
        return W;
    };
    img._s34StripSize = size;
    size();
    if (size() < fittedW * 1.3) { resetZoom(stage); return false; } // fitted is wide enough already
    stage.scrollTop = 0;
    stage.scrollLeft = 0;
    return true;
}


// (3.19) The popup's picture / video fills the stage (object-fit: contain), so the
// empty bands beside it are the element too. Is this point on the picture itself?
function onMediaContent(el, x, y) {
    const r = el.getBoundingClientRect();
    const nw = el.naturalWidth || el.videoWidth, nh = el.naturalHeight || el.videoHeight;
    if (!nw || !nh || !r.width || !r.height) return true;
    const s = Math.min(r.width / nw, r.height / nh);
    const w = nw * s, h = nh * s, left = r.left + (r.width - w) / 2, top = r.top + (r.height - h) / 2;
    return x >= left - 2 && x <= left + w + 2 && y >= top - 2 && y <= top + h + 2;
}

// a click there closes the popup (setting) - not while zoomed in or on a long strip
export function besideMedia(e) {
    if (!CONFIG.popupBesideCloses) return false;
    const el = e.target.closest && e.target.closest('.s34-pv-stage .s34-pv-media:not(.s34-pv-placeholder)');
    const stage = el && el.closest('.s34-pv-stage');
    if (!el || stage.classList.contains('s34-pv-zoomed') || stage.classList.contains('s34-pv-strip')) return false;
    if (Date.now() - (stage._s34ZoomAt || 0) < 400) return false; // (this click just zoomed out - it doesn't close too)
    return !onMediaContent(el, e.clientX, e.clientY);
}


export function setupPopupZoom(overlay) {
    const stage = overlay.querySelector('.s34-pv-stage');
    let drag = null;
    // (3.19, #7) Ctrl + scroll (or a pinch on a touchpad) on a long strip:
    // wider / narrower, the spot under the mouse stays where it is
    function stripImg() { return stage.classList.contains('s34-pv-strip') && stage.querySelector('img.s34-pv-media:not(.s34-pv-placeholder)'); }
    function reStrip(img, clientY, change) {
        const r = stage.getBoundingClientRect();
        const my = clientY == null ? stage.clientHeight / 2 : clientY - r.top;
        const fy = (stage.scrollTop + my) / Math.max(1, img.offsetHeight);
        change();
        if (img._s34StripSize) img._s34StripSize();
        stage.scrollTop = fy * img.offsetHeight - my;
    }
    stage.addEventListener('wheel', e => {
        if (!e.ctrlKey) return;
        const img = stripImg();
        if (img) { e.preventDefault(); reStrip(img, e.clientY, () => stepStripZoom(e.deltaY)); return; }
        // (3.19) any other picture: zoom
        const pic = stage.querySelector('img.s34-pv-media:not(.s34-pv-placeholder):not(.s34-pv-loading)');
        if (!pic || !pic.naturalWidth) return;
        e.preventDefault();
        wheelZoom(pic, e);
    }, { passive: false });
    stage._s34StripReset = () => { const img = stripImg(); if (img) reStrip(img, null, () => showStripZoom(setStripZoom(1))); };
    // the cursor says what a click does: zoom in on the picture, close beside it
    stage.addEventListener('mousemove', e => { stage.classList.toggle('s34-pv-beside', besideMedia(e)); });
    stage.addEventListener('mouseleave', () => stage.classList.remove('s34-pv-beside'));
    stage.addEventListener('mousedown', e => {
        if (e.button !== 0) return;
        const img = e.target.closest('img.s34-pv-media:not(.s34-pv-placeholder)');
        if (!img || besideMedia(e)) return;
        e.preventDefault(); // no "drag the picture away" ghost
        drag = { x: e.clientX, y: e.clientY, sl: stage.scrollLeft, st: stage.scrollTop, moved: false, img };
    });
    overlay.addEventListener('mousemove', e => {
        if (!drag) return;
        const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
        if (Math.abs(dx) + Math.abs(dy) > 5) drag.moved = true;
        if (drag.moved && stage.classList.contains('s34-pv-zoomed')) {
            stage.classList.add('s34-pv-dragging');
            stage.scrollLeft = drag.sl - dx;
            stage.scrollTop = drag.st - dy;
        }
    });
    const end = e => {
        if (!drag) return;
        const d = drag;
        drag = null;
        stage.classList.remove('s34-pv-dragging');
        if (!d.moved && e.type === 'mouseup') { stage._s34ZoomAt = Date.now(); toggleZoom(d.img, e); }
    };
    overlay.addEventListener('mouseup', end);
    overlay.addEventListener('mouseleave', end);
}
