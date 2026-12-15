// core/helpers.js – Gemeinsame Helfer: Tags, Long-Strip-Zoom, Original-URL
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 6762–6880.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG } from './settings.js';
import { popupState } from '../ui/popup.js';
import { unescapeHtml } from '../features/blocklist.js';
import { resetZoom } from '../features/popup-zoom.js';

// =====================================================================
//  SHARED HELPERS
// =====================================================================

// Real tag name for one sidebar <li>
export function getTagFromRow(row) {
    let tag = '';

    // 1. Wiki link ("?") contains the real tag name
    const wikiLink = row.querySelector('a[href*="page=wiki"][href*="search="]');
    if (wikiLink) {
        try { tag = new URL(wikiLink.href).searchParams.get('search') || ''; } catch (e) {}
    }

    // 2. Post-search link
    if (!tag) {
        const tagLink = row.querySelector('a[href*="tags="]');
        if (tagLink) {
            try {
                tag = (new URL(tagLink.href).searchParams.get('tags') || '')
                    .trim().split(/\s+/)[0];
            } catch (e) {}
        }
    }

    // 3. Visible text, excluding the ? + - controls
    if (!tag) {
        const link = Array.from(row.querySelectorAll('a')).find(a => {
            const t = a.textContent.trim();
            return t && !['?', '+', '-'].includes(t);
        });
        if (link) tag = link.textContent.trim().replace(/\s+/g, '_');
    }

    return unescapeHtml(tag.trim()); // (Beta 3.8: rule34 writes ' as &#039;)
}


export function getTags(type) {
    const result = [];
    document.querySelectorAll(`#tag-sidebar li.tag-type-${type}`).forEach(row => {
        const tag = getTagFromRow(row);
        if (tag && !result.includes(tag)) result.push(tag);
    });
    return result;
}


// (Beta 3.7.3) Pictures this many times taller than wide are long strips
// (comics): they're fitted to the width and read from the top instead of
// being shrunk until the whole strip fits - far too small to read.
const LONG_STRIP_RATIO = 2.5;

export const isLongStrip = (w, h) => !!w && h / w >= LONG_STRIP_RATIO;


// (3.19, #7) ...but not the whole width of a big screen - that zoomed in far
// too much. They get a reading column: 0.8 x the height there is, times your
// own zoom (Ctrl + scroll on a strip, remembered).
const STRIP_READ = 0.8;

const STRIP_ZOOM_KEY = 'steamy34_stripzoom';

let stripZoomCache = null;

export function stripZoom() {
    if (stripZoomCache === null) {
        let v = 1;
        try { v = parseFloat(GM_getValue(STRIP_ZOOM_KEY, 1)) || 1; } catch (e) {}
        stripZoomCache = Math.min(3, Math.max(0.35, v));
    }
    return stripZoomCache;
}

let stripZoomTimer = 0;

export function setStripZoom(v) {
    stripZoomCache = Math.min(3, Math.max(0.35, v));
    clearTimeout(stripZoomTimer);
    stripZoomTimer = setTimeout(() => { try { GM_setValue(STRIP_ZOOM_KEY, Math.round(stripZoomCache * 100) / 100); } catch (e) {} }, 400);
    return stripZoomCache;
}

export function stripWidth(availW, availH, naturalW) {
    let W = Math.min(availW, Math.round(availH * STRIP_READ * stripZoom()));
    if (!CONFIG.allowUpscale) W = Math.min(W, naturalW);
    return Math.max(120, Math.floor(W));
}

// Ctrl + scroll: one step wider / narrower, and a short note how wide
function showZoomBadge(text) {
    let el = document.querySelector('.s34-strip-zoom');
    if (!el) { el = document.createElement('div'); el.className = 's34-strip-zoom'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = text;
    el.classList.add('s34-show');
    clearTimeout(el._s34T);
    el._s34T = setTimeout(() => el.classList.remove('s34-show'), 1400);
}

export function showStripZoom(z) { showZoomBadge('Strip width ' + Math.round(z * 100) + ' %' + (z === 1 ? '' : ' · Ctrl + 0 resets')); }

// (3.19) Ctrl + scroll on any picture: how much one wheel step (or a touchpad pinch) zooms
export function wheelZoomFactor(deltaY) { return Math.min(1.4, Math.max(0.7, Math.exp(-deltaY * 0.0015))); }

export function showPictureZoom(z) { showZoomBadge('Zoom ' + Math.round(z * 100) + ' %' + (z === 1 ? '' : ' · Ctrl + 0 resets')); }

export function stepStripZoom(deltaY) {
    const z = setStripZoom(stripZoom() * (deltaY < 0 ? 1.1 : 1 / 1.1));
    showStripZoom(z);
    return z;
}

// Ctrl + 0 on a strip: back to the normal width; on a zoomed picture: back to
// fitted (when nothing is zoomed, the browser's own Ctrl + 0 does its thing).
// The post page sets postStripReset: it gives the reset to do, or null.
export let s34EditFromLink = false; // (3.19) post opened by the tag menu's "Edit the post's tags": no jump to the picture (14b)

let postStripReset = null;

// Setter für Module, die diesen Zustand ändern (importierte Bindings sind nur lesbar).
export function setS34EditFromLink(value) { s34EditFromLink = value; }
export function setPostStripReset(value) { postStripReset = value; }


export function getOriginalUrl() {
    const link = Array.from(document.querySelectorAll('a'))
        .find(a => /original\s*image/i.test(a.textContent));
    if (link && link.href) return link.href;

    const video = document.querySelector('#gelcomVideoPlayer source, video source');
    if (video && video.src) return video.src;

    return null;
}

// Startcode: läuft beim Import von src/init.js (im Original an dieser Stelle
// im IIFE-Rumpf, in derselben Reihenfolge).
export function mount() {
    document.addEventListener('keydown', e => {
        if (!(e.ctrlKey || e.metaKey) || e.altKey || !/^(Digit0|Numpad0)$/.test(e.code)) return;
        const st = (typeof popupState !== 'undefined' && popupState) ? popupState.overlay.querySelector('.s34-pv-stage') : null;
        let fn = null;
        if (st && st.classList.contains('s34-pv-strip')) fn = stripZoom() !== 1 && st._s34StripReset;
        else if (st && st.classList.contains('s34-pv-zoomed')) fn = () => { resetZoom(st); showPictureZoom(1); };
        else if (!st && postStripReset) fn = postStripReset();
        if (!fn) return;
        e.preventDefault();
        e.stopPropagation();
        fn();
    }, true);
}
