// ui/windows.js – Theater, Fenster-Helfer, Download-Historie, Statistik-Fenster
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 17950–18179.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { popupState, readPostTags } from './popup.js';
import { buildFilename, readPostSize } from '../features/download-filename.js';
import { loadDownloaded, loadViewed, rememberDownload } from '../features/download-tracking.js';
import { saveUrlAs } from '../features/download.js';
import { readBlocklist } from '../features/blocklist.js';
import { fetchPostDoc, getPostMedia } from '../features/hover-preview.js';
import { prettyTag } from '../features/thumb-tags.js';
import { getFollowing } from '../features/following.js';
import { getFavs } from '../features/favourites.js';
import { getCollections, updateHubCounts } from '../features/collections.js';
// =================================================================
//  THEATER MODE, COLLECTIONS, DOWNLOAD TAGS, STATS
// =================================================================

export const THEATER_KEY = 'steamy34_theater';

export const THEATER_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>';

export const THEATER_EXIT_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4"/><path d="M15 4v5h5"/><path d="M9 20v-5H4"/><path d="M15 20v-5h5"/></svg>';

export const FOLDER_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/></svg>';

export const STATS_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M5 20V12"/><path d="M12 20V5"/><path d="M19 20v-9"/></svg>';


// ---- Theater mode: the popup without its sidebar ----
export function setTheater(on, overlay) {
    overlay = overlay || (popupState && popupState.overlay);
    if (!overlay) return;
    overlay.classList.toggle('s34-pv-theater', on);
    GM_setValue(THEATER_KEY, on);
}


export function popupThumbSrc(state) {
    const img = state && state.thumb && state.thumb.querySelector('img');
    return img ? (img.getAttribute('src') || img.dataset.s34Src || '') : '';
}


// ---- A window in the same style as the blacklist window ----
export function openWindow({ cls, icon, title, width }) {
    const overlay = document.createElement('div');
    overlay.className = 's34-overlay s34-win-overlay ' + (cls || '');
    overlay.innerHTML = `
            <div class="s34-win" role="dialog" aria-modal="true">
                <div class="s34-win-head">
                    <div class="s34-win-icon">${icon}</div>
                    <div class="s34-win-heading">
                        <div class="s34-win-title"></div>
                        <div class="s34-win-sub"></div>
                    </div>
                    <button type="button" class="s34-win-close" title="Close (Esc)">✕</button>
                </div>
                <div class="s34-win-body"></div>
            </div>`;
    const win = overlay.querySelector('.s34-win');
    if (width) win.style.width = `min(${width}px, calc(100vw - 32px))`;
    overlay.querySelector('.s34-win-title').textContent = title;
    const api = {
        overlay,
        body: overlay.querySelector('.s34-win-body'),
        setTitle: t => { overlay.querySelector('.s34-win-title').textContent = t; },
        setSub: t => { overlay.querySelector('.s34-win-sub').textContent = t; },
        onClose: null,
        close() {
            document.removeEventListener('keydown', onKey, true);
            overlay.remove();
            if (api.onClose) api.onClose();
        }
    };
    function onKey(e) {
        if (e.key !== 'Escape' || document.querySelector('.s34-tips-overlay, .s34-cmenu')) return;
        if (overlay.classList.contains('s34-under-popup') || e.defaultPrevented) return; // the popup on top closes first
        e.preventDefault();
        e.stopPropagation();
        api.close();
    }
    overlay.querySelector('.s34-win-close').addEventListener('click', () => api.close());
    overlay.addEventListener('mousedown', e => { if (e.target === overlay) api.close(); });
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(overlay);
    return api;
}


export function postPageUrl(id) {
    return location.origin + '/index.php?page=post&s=view&id=' + encodeURIComponent(id);
}


// src: one picture or a list to try in order; onFail: called when none loads
export function thumbOrPlaceholder(src, id, fallback, onFail) {
    const box = document.createElement('div');
    box.className = 's34-tile-img';
    const tries = [].concat(src || [], fallback || []).filter(Boolean);
    if (tries.length) {
        const img = new Image();
        img.loading = 'lazy';
        img.alt = '';
        let n = 0;
        img.src = tries[n];
        img.addEventListener('error', () => {
            if (++n < tries.length) { img.src = tries[n]; return; }
            img.remove();
            box.textContent = '#' + id;
            if (onFail) onFail();
        });
        box.appendChild(img);
    } else {
        box.textContent = '#' + id;
    }
    return box;
}


// ---- Download any post by its id (collections) ----
export async function downloadPostById(id, thumb) {
    const url = postPageUrl(id);
    const doc = await fetchPostDoc(url, 'batch');
    if (!doc) return false;
    const media = await getPostMedia(url, 'batch');
    const file = media && (media.video || media.image);
    if (!file) return false;
    const g = readPostTags(doc);
    const names = k => (g[k] || []).map(x => x.tag);
    const tags = { copyright: names('copyright'), character: names('character'), artist: names('artist') };
    const ok = await saveUrlAs(file, buildFilename(file, tags, readPostSize(doc), id), url, { artist: (tags.artist || [])[0], postId: id });
    if (ok) rememberDownload(id, { thumb, tags });
    return ok;
}


// ---- Download tags (newest first; post, tags, time) - for Stats ----
export const DLHIST_KEY = 'steamy34_dlhistory';

export const DLHIST_LIMIT = 3000;


export function getDlHistory() {
    try {
        const v = GM_getValue(DLHIST_KEY, []);
        return Array.isArray(v) ? v : [];
    } catch (e) { return []; }
}


// Only the tags of each download are kept - Stats builds its
// "top artists / characters / series" from them
export function addDlHistory(id, info) {
    if (!id) return;
    const list = getDlHistory().filter(h => h.id !== id);
    const tags = (info && info.tags) || {};
    list.unshift({
        id,
        time: Date.now(),
        artist: (tags.artist || []).slice(0, 5),
        character: (tags.character || []).slice(0, 5),
        copyright: (tags.copyright || []).slice(0, 5)
    });
    GM_setValue(DLHIST_KEY, list.slice(0, DLHIST_LIMIT));
    updateHubCounts();
}


// Older versions also stored preview pictures here (for the removed
// download history window) - drop them, keep only what Stats needs
export function trimDlHistory() {
    const list = getDlHistory();
    if (!list.some(h => h.thumb || h.fallback || h.checked)) return;
    GM_setValue(DLHIST_KEY, list.map(h => ({
        id: h.id, time: h.time, artist: h.artist || [], character: h.character || [], copyright: h.copyright || []
    })));
}


// ---- Your stats ----
function countTop(lists, n) {
    const c = new Map();
    lists.forEach(list => (list || []).forEach(t => c.set(t, (c.get(t) || 0) + 1)));
    return Array.from(c.entries()).sort((a, b) => b[1] - a[1]).slice(0, n);
}


export function openStatsWindow() {
    if (document.querySelector('.s34-stats-overlay')) return;
    const w = openWindow({ cls: 's34-stats-overlay', icon: STATS_SVG, title: 'Your stats', width: 700 });
    const hist = getDlHistory();
    const downloadedMap = loadDownloaded();
    const viewedMap = loadViewed();
    const favs = getFavs();
    const colls = getCollections();
    const times = [].concat(Object.values(downloadedMap), Object.values(viewedMap)).filter(Boolean);
    const since = times.length ? Math.min(...times) : 0;

    const tiles = [
        ['Downloaded', Object.keys(downloadedMap).length],
        ['Viewed', Object.keys(viewedMap).length],
        ['Favourites', Object.keys(favs).length],
        ['In collections', colls.reduce((s, c) => s + c.posts.length, 0)],
        ['Blacklisted tags', readBlocklist().length],
        ['Following', getFollowing().artists.length]
    ];
    w.setSub(since ? 'Since ' + new Date(since).toLocaleDateString() + ' · only on this computer' : 'Only on this computer');

    // Last 14 days: views and downloads per day
    const days = [];
    const dayStart = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x.getTime(); };
    const today = dayStart(Date.now());
    for (let i = 13; i >= 0; i--) days.push({ t: today - i * 86400000, v: 0, d: 0 });
    const bump = (map, key) => Object.values(map).forEach(t => {
        const day = days.find(x => x.t === dayStart(t));
        if (day) day[key]++;
    });
    bump(viewedMap, 'v');
    bump(downloadedMap, 'd');
    const maxDay = Math.max(1, ...days.map(x => Math.max(x.v, x.d)));

    const top = (title, key) => {
        const list = countTop(hist.map(h => h[key]), 8);
        const max = list.length ? list[0][1] : 1;
        return `<div class="s34-stat-top">
                <div class="s34-stat-label">${title}</div>
                ${list.length ? list.map(([t, n]) => `
                    <div class="s34-stat-bar s34-blm-${key}">
                        <span class="s34-stat-name"></span>
                        <span class="s34-stat-track"><i style="width:${Math.round(n / max * 100)}%"></i></span>
                        <b>${n}</b>
                    </div>`).join('') : '<div class="s34-win-empty">Nothing yet</div>'}
            </div>`;
    };

    w.body.innerHTML = `
            <div class="s34-stat-tiles">
                ${tiles.map(([label, n]) => `<div class="s34-stat-tile"><b>${n.toLocaleString()}</b><span>${label}</span></div>`).join('')}
            </div>
            <div class="s34-stat-label">Last 14 days</div>
            <div class="s34-stat-chart">
                ${days.map(x => `
                    <div class="s34-stat-day" title="${new Date(x.t).toLocaleDateString()}: ${x.v} viewed, ${x.d} downloaded">
                        <div class="s34-stat-cols">
                            <i class="s34-stat-v" style="height:${Math.round(x.v / maxDay * 100)}%"></i>
                            <i class="s34-stat-d" style="height:${Math.round(x.d / maxDay * 100)}%"></i>
                        </div>
                        <span>${new Date(x.t).getDate()}</span>
                    </div>`).join('')}
            </div>
            <div class="s34-stat-legend"><span class="s34-stat-v"></span> viewed <span class="s34-stat-d"></span> downloaded</div>
            <div class="s34-stat-tops">
                ${top('Top artists', 'artist')}
                ${top('Top characters', 'character')}
                ${top('Top series', 'copyright')}
            </div>
            <div class="s34-win-note">Top lists count your downloads${hist.length ? '' : ' (they fill up as you download)'}.</div>`;
    // Tag names as text (never as HTML)
    ['artist', 'character', 'copyright'].forEach((key, i) => {
        const list = countTop(hist.map(h => h[key]), 8);
        w.body.querySelectorAll('.s34-stat-top')[i].querySelectorAll('.s34-stat-name')
            .forEach((el, j) => { el.textContent = prettyTag(list[j][0]); });
    });
}
