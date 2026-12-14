// features/download.js – Download-Ordner und Speichern
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 7371–7794.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG, isPhoneLayout, isPostView, params, saveSettingsNow } from '../core/settings.js';
import { getOriginalUrl, getTags } from '../core/helpers.js';
import { showToast } from '../ui/toast.js';
import { popupThumbSrc } from '../ui/windows.js';
import { popupDownload, popupState } from '../ui/popup.js';
import { buildFilename, readPostSize, saveBlob } from './download-filename.js';
import { dlBusy, isDownloaded, rememberDownload, showDlBusy } from './download-tracking.js';
import { lookAlikeOk } from './look-alikes.js';
import { checkDuplicate, confirmDuplicate, rememberHash } from './dup-guard.js';

// Save a file under the given name. Resolves true/false.
// First the proven way: load the file, then save it under the tag name
// (works everywhere, incl. private windows and phones). Only if that
// fails, Tampermonkey's own downloader gets a try - it can't always
// keep our file name, so it's just the backup. Both give up after a
// while instead of hanging forever.
const DL_TIMEOUT_MS = 2 * 60000;       // pictures

const DL_BIG_TIMEOUT_MS = 10 * 60000;  // videos (big files take a while)


// ---- Own download folder (Settings → Downloads → "Choose folder…") ----
// The browser's folder picker (File System Access) lets steamy34 write
// straight into any folder you pick. Works in
// Chrome / Edge / Brave on computers (Brave: brave://flags/#file-system-access-api).
// The folder itself is kept in this site's IndexedDB (the browser can't
// store it anywhere else); its name in Tampermonkey (FOLDER_NAME_KEY).
// The browser asks once per session whether steamy34 may write there.
const FOLDER_NAME_KEY = 'steamy34_dlfolder';

let folderHandle;   // undefined = not loaded yet, null = none


function folderPickerAvailable() {
    return typeof window.showDirectoryPicker === 'function' && !isPhoneLayout();
}


function folderDb() {
    return new Promise((resolve, reject) => {
        const req = indexedDB.open('steamy34', 1);
        req.onupgradeneeded = () => req.result.createObjectStore('handles');
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}


async function folderDbDo(mode, fn) {
    const db = await folderDb();
    return new Promise((resolve, reject) => {
        const req = fn(db.transaction('handles', mode).objectStore('handles'));
        req.onsuccess = () => resolve(req.result);
        req.onerror = () => reject(req.error);
    });
}


export async function getFolderHandle() {
    if (!folderPickerAvailable() || !GM_getValue(FOLDER_NAME_KEY, '')) return null;
    if (folderHandle === undefined) {
        try { folderHandle = (await folderDbDo('readonly', s => s.get('dlFolder'))) || null; } catch (e) { folderHandle = null; }
    }
    return folderHandle;
}


// Opens the browser's folder picker. Resolves the folder name (throws if cancelled).
async function chooseDownloadFolder() {
    const h = await window.showDirectoryPicker({ id: 'steamy34-downloads', mode: 'readwrite' });
    await folderDbDo('readwrite', s => s.put(h, 'dlFolder'));
    folderHandle = h;
    GM_setValue(FOLDER_NAME_KEY, h.name);
    return h.name;
}


function clearDownloadFolder() {
    folderHandle = null;
    try { GM_deleteValue(FOLDER_NAME_KEY); } catch (e) {}
    folderDbDo('readwrite', s => s.delete('dlFolder')).catch(() => {});
}


// (Beta 3.16.4) Right at the click / key press: the browser only shows its
// "allow editing?" question within a few seconds of it - the popup used to
// load the post page first, the question was refused silently and the file
// went to Downloads. saveUrlAs waits for this answer.
let folderAsk = null;

export function primeDownloadFolder() {
    const go = h => (h ? folderAllowed(h, true) : false);
    folderAsk = (folderHandle !== undefined ? Promise.resolve(go(folderHandle)) : getFolderHandle().then(go)).catch(() => false);
    return folderAsk;
}


// ask: show the browser's "allow editing?" question if needed (only works
// right after a key press / click – which a download always starts with)
export async function folderAllowed(h, ask) {
    const opts = { mode: 'readwrite' };
    let state = 'denied';
    try { state = await h.queryPermission(opts); } catch (e) {}
    if (state === 'prompt' && ask) {
        try { state = await h.requestPermission(opts); } catch (e) {}
    }
    return state === 'granted';
}


// Writes the file; an existing name gets " (1)", " (2)" … Resolves the name used.
async function writeToFolder(h, filename, blob) {
    const dot = filename.lastIndexOf('.');
    const base = dot > 0 ? filename.slice(0, dot) : filename;
    const ext = dot > 0 ? filename.slice(dot) : '';
    let name = filename;
    for (let i = 1; i < 500; i++) {
        try {
            await h.getFileHandle(name);              // exists -> try the next number
        } catch (e) {
            if (e && e.name === 'NotFoundError') break;
            if (!e || e.name !== 'TypeMismatchError') throw e;   // a folder with that name: next number
        }
        name = base + ' (' + i + ')' + ext;
    }
    const file = await h.getFileHandle(name, { create: true });
    const out = await file.createWritable();
    await out.write(blob);
    await out.close();
    return name;
}


// The "Download folder" row in Settings → Downloads
export function buildFolderControl(ctl, id) {
    ctl.textContent = '';
    if (!folderPickerAvailable()) {
        const note = document.createElement('small');
        note.className = 's34-folder-note';
        note.textContent = isPhoneLayout() ? 'Not on phones – downloads go to Downloads.'
            : navigator.brave ? 'Brave: turn on brave://flags/#file-system-access-api, restart Brave and reload this page.'
            : 'Not available in this browser (works in Chrome, Edge and Brave) – downloads go to Downloads.';
        ctl.appendChild(note);
        return;
    }
    const name = GM_getValue(FOLDER_NAME_KEY, '');
    const label = document.createElement('span');
    label.className = 's34-folder-name';
    label.textContent = name ? '📁 ' + name : 'Downloads (normal)';
    label.title = name ? 'Downloads are written into this folder' : 'No own folder – files go to your browser\'s download folder';
    const pick = document.createElement('button');
    pick.type = 'button';
    pick.id = id;
    pick.className = 's34-set-btn';
    pick.textContent = name ? 'Change…' : 'Choose folder…';
    pick.addEventListener('click', () => {
        chooseDownloadFolder()
            .then(n => { showToast('Downloads now go into "' + n + '".'); buildFolderControl(ctl, id); })
            .catch(e => { if (!e || e.name !== 'AbortError') showToast('Couldn\'t use that folder: ' + (e && e.message || e)); });
    });
    ctl.append(label, pick);
    if (name) {
        const clear = document.createElement('button');
        clear.type = 'button';
        clear.className = 's34-set-btn';
        clear.textContent = 'Remove';
        clear.title = 'Back to the normal Downloads folder';
        clear.addEventListener('click', () => { clearDownloadFolder(); showToast('Downloads go to Downloads again.'); buildFolderControl(ctl, id); });
        ctl.appendChild(clear);
    }
}


let folderAskShown = false;


// (Beta 3.9.2) opts.artist: with "A subfolder per artist", files go into folder / artist /
export async function saveUrlAs(url, filename, referer, opts = {}) {
    dupSkipped = false;
    const video = /\.(mp4|webm|mkv|mov)(\?|$)/i.test(url);
    const timeout = video ? DL_BIG_TIMEOUT_MS : DL_TIMEOUT_MS;
    if (folderAsk) await folderAsk;   // (the question asked at the click)
    const folder = await getFolderHandle().catch(() => null);
    if (folder) {
        // Ask now, while the key press still counts
        if (await folderAllowed(folder, true)) {
            const blob = await fetchBlob(url, referer, timeout, opts.onProgress);
            if (!blob) return false;
            const dup = await duplicateOk(opts.postId, blob);
            if (!dup) return false;
            try {
                let dir = folder;
                if (CONFIG.dlArtistFolders) {
                    const sub = String(opts.artist || 'unknown artist').replace(/_/g, ' ').replace(/[\\/:*?"<>|]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 80) || 'unknown artist';
                    dir = await folder.getDirectoryHandle(sub, { create: true });
                }
                const name = await writeToFolder(dir, filename, blob);
                if (dup.hash) rememberHash(opts.postId, dup.hash, blob.size);
                console.log('[steamy34] Saved into folder "' + folder.name + '":', name);
                return true;
            } catch (e) {
                console.error('[steamy34] Writing into the folder failed:', e);
                showToast('Couldn\'t write into the folder "' + folder.name + '" (' + (e && e.message || e) + ') – saved to Downloads instead.');
                try { saveBlob(blob, filename); return true; } catch (e2) { return false; }
            }
        }
        if (!folderAskShown || Date.now() - folderAskShown > 60000) {   // (3.16.4: not just once per page)
            folderAskShown = Date.now();
            showToast('steamy34 may not write into "' + folder.name + '" yet – this one went to Downloads.', 'Allow folder', () => {
                folderAllowed(folder, true).then(ok => showToast(ok ? 'Folder allowed – the next downloads go into "' + folder.name + '".' : 'Not allowed – downloads keep going to Downloads.'));
            }, 15000);
        }
    }
    return saveViaBlob(url, filename, referer, timeout, opts.onProgress, opts.postId).then(ok => {
        // 'skip' = im Doppel-Dialog abgebrochen: kein zweiter Weg darf speichern.
        if (ok === 'skip') return false;
        if (ok || typeof GM_download !== 'function') return ok;
        console.log('[steamy34] Trying Tampermonkey\'s downloader instead…');
        if (opts.onProgress) opts.onProgress(-1);
        return saveViaDownloader(url, filename, referer);
    });
}


// Tampermonkey's downloader (the backup)
function saveViaDownloader(url, filename, referer) {
    return new Promise(resolve => {
        let done = false;
        let task = null;
        const finish = (ok, why) => {
            if (done) return;
            done = true;
            clearTimeout(timer);
            if (!ok) console.error('[steamy34] Tampermonkey\'s downloader failed (' + why + '):', filename, url);
            resolve(ok);
        };
        const timer = setTimeout(() => {
            try { if (task && task.abort) task.abort(); } catch (e) {}
            finish(false, 'took too long');
        }, DL_BIG_TIMEOUT_MS);
        try {
            const opts = {
                url,
                name: filename,
                saveAs: false,
                onload: () => finish(true),
                onerror: e => {
                    const err = e && e.error ? String(e.error) : '';
                    const det = e && e.details ? (typeof e.details === 'string' ? e.details : JSON.stringify(e.details)) : '';
                    finish(false, [err, det].filter(Boolean).join(': ') || 'error');
                    if (/not_whitelisted/i.test(err + det)) explainBlockedDownload('ext');
                    else if (/not_permitted|not permitted|refused|blacklist/i.test(err + det)) explainBlockedDownload('connect');
                },
                ontimeout: () => finish(false, 'timeout'),
                headers: { Referer: referer || location.href }
            };
            task = GM_download(opts);
        } catch (e) {
            finish(false, 'not available: ' + e.message);
        }
    });
}


// (Beta 3.13) Tampermonkey said no – tell exactly what to change (once per page).
// Before, only "Download failed" showed and it took people long to find out.
let blockedExplained = false;

function explainBlockedDownload(kind) {
    if (blockedExplained) return;
    blockedExplained = true;
    showToast(kind === 'ext' ? 'Tampermonkey blocked this file type – it needs one setting.' : 'Tampermonkey blocked the download – steamy34 needs your OK for rule34\'s picture server.', 'How to fix', () => {
        const steps = kind === 'ext'
            ? ['Open the Tampermonkey menu → Dashboard → the Settings tab.', 'Set "Config mode" (at the top) to Advanced.', 'Find "Downloads BETA" → "Whitelisted File Extensions" and add the type (e.g. .jpg .jpeg .png .gif .webp .mp4 .webm), one per line.', 'Save, reload rule34 – done.']
            : ['Next time Tampermonkey asks "A userscript wants to access a cross-origin resource", choose "Always allow domain" (or "Always allow all domains").', 'Said no before? Tampermonkey menu → Dashboard → steamy34 → its Settings tab → "XHR Security": take rule34.xxx out of the blacklist, or add *.rule34.xxx to "User domain whitelist".', 'Save, reload rule34 – downloads work again.'];
        const overlay = document.createElement('div');
        overlay.className = 's34-overlay s34-confirm-overlay';
        overlay.innerHTML = `<div class="s34-confirm" role="dialog" aria-modal="true"><div class="s34-confirm-icon">⬇</div>
                <div class="s34-confirm-title">Let Tampermonkey download</div>
                <ol class="s34-confirm-text" style="text-align:left;margin:0;padding-left:20px">${steps.map(s => '<li></li>').join('')}</ol>
                <div class="s34-confirm-foot"><button type="button" class="s34-btn s34-primary" data-act="ok">Got it</button></div></div>`;
        overlay.querySelectorAll('li').forEach((li, i) => { li.textContent = steps[i]; });
        const close = () => overlay.remove();
        overlay.addEventListener('click', e => { if (e.target === overlay || e.target.closest('[data-act="ok"]')) close(); });
        document.body.appendChild(overlay);
    }, 20000);
}


// Load the whole file (resolves the Blob, or null)
function fetchBlob(url, referer, timeout, onProgress) {
    return new Promise(resolve => {
        GM_xmlhttpRequest({
            method: 'GET',
            url,
            responseType: 'blob',
            headers: { Referer: referer || location.href },
            timeout: timeout || DL_TIMEOUT_MS,
            onprogress: onProgress ? e => { try { onProgress(e && e.total > 0 ? Math.min(99, Math.floor(e.loaded / e.total * 100)) : -1); } catch (x) {} } : undefined,
            onload: res => {
                if (res.status < 200 || res.status >= 300 || !res.response) {
                    console.error('[steamy34] Download failed: HTTP ' + res.status, url);
                    resolve(null);
                    return;
                }
                resolve(res.response);
            },
            onerror: res => {
                const why = String((res && (res.error || res.statusText || res.responseText)) || '');
                console.error('[steamy34] Download failed: no answer', url, why);
                if (/refused|blacklist|not a part of the @connect|not permitted|forbidden|not allowed/i.test(why)) explainBlockedDownload('connect');
                resolve(null);
            },
            ontimeout: () => { console.error('[steamy34] Download failed: took too long', url); resolve(null); }
        });
    });
}


// Doppel-Schutz: gleicher Inhalt schon unter einer anderen Nummer?
// Gibt {hash, other} zurück – null, wenn der Nutzer abbricht.
let dupSkipped = false;
export function dupWasSkipped() { return dupSkipped; }

async function duplicateOk(postId, blob) {
    dupSkipped = false;
    const dup = await checkDuplicate(postId, blob);
    if (dup.other && !(await confirmDuplicate(dup.other))) {
        dupSkipped = true;
        showToast('Not saved – you already have this file as post #' + dup.other + '.');
        return null;
    }
    return dup;
}


// Load the whole file, then save it under our name (into Downloads)
function saveViaBlob(url, filename, referer, timeout, onProgress, postId) {
    return fetchBlob(url, referer, timeout, onProgress).then(async blob => {
        if (!blob) return false;
        const dup = await duplicateOk(postId, blob);
        if (!dup) return 'skip';
        try {
            saveBlob(blob, filename);
            if (dup.hash) rememberHash(postId, dup.hash, blob.size);
            return true;
        } catch (e) {
            console.error('[steamy34] Saving the file failed:', e);
            return false;
        }
    });
}


// Without arguments: downloads the post shown on this page.
// With (url, tagsByType, postId): downloads that file (used by the popup viewer).
// "You already downloaded this" - asks before downloading a post again.
// Resolves true (download) or false (cancel).
export function confirmRedownload() {
    return new Promise(resolve => {
        const overlay = document.createElement('div');
        overlay.className = 's34-overlay s34-confirm-overlay';
        overlay.innerHTML = `
                <div class="s34-confirm" role="dialog" aria-modal="true">
                    <div class="s34-confirm-icon">⬇</div>
                    <div class="s34-confirm-title">Already downloaded</div>
                    <div class="s34-confirm-text">You already downloaded this post. Are you sure you want to download it again?</div>
                    <label class="s34-confirm-check"><input type="checkbox"> Don't show this again</label>
                    <div class="s34-confirm-foot">
                        <button type="button" class="s34-btn" data-act="no">Cancel</button>
                        <button type="button" class="s34-btn s34-primary" data-act="yes">Download again</button>
                    </div>
                </div>`;
        const check = overlay.querySelector('input[type="checkbox"]');

        let done = false;
        function finish(ok) {
            if (done) return;
            done = true;
            document.removeEventListener('keydown', onKey, true);
            overlay.remove();
            if (check.checked) {
                saveSettingsNow({ confirmRedownload: false });
                showToast('Won\'t ask again – turn it back on in Settings → Download.');
            }
            resolve(ok);
        }
        function onKey(e) {
            if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false); }
            else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); finish(true); }
            else if (e.code === CONFIG.downloadKey) { e.preventDefault(); e.stopPropagation(); } // no double trigger
        }
        overlay.addEventListener('click', e => {
            const act = e.target.closest('[data-act]');
            if (act) finish(act.dataset.act === 'yes');
            else if (e.target === overlay) finish(false);
        });
        document.addEventListener('keydown', onKey, true);
        document.body.appendChild(overlay);
        overlay.querySelector('[data-act="yes"]').focus();
    });
}


// size: the post's resolution ("1920x1080") when called from the popup
// thumbSrc: its thumbnail for the Downloads window (taken when the key was
// pressed - the popup may be on another post by the time the file arrives)
export async function downloadOriginal(givenUrl, tagsByType, postId, confirmed, size, thumbSrc) {
    if (typeof givenUrl !== 'string') givenUrl = null; // called as a click handler
    primeDownloadFolder();
    const url = givenUrl || getOriginalUrl();
    if (!url) {
        showToast('Couldn\'t find the original file on this page – try again once it has loaded.', null, null, 8000);
        return;
    }

    const id = givenUrl ? postId : params.get('id');
    if (!confirmed && CONFIG.confirmRedownload && CONFIG.trackDownloads && isDownloaded(id)) {
        if (document.querySelector('.s34-confirm-overlay')) return; // already asking
        if (!(await confirmRedownload())) return;
    }
    // (3.25) the same picture under another number, already downloaded?
    if (!confirmed && !isDownloaded(id) && !(await lookAlikeOk(id, thumbSrc != null ? thumbSrc : givenUrl ? popupThumbSrc(popupState) : ((document.querySelector('#image') || {}).src || '')))) return;
    if (!givenUrl) size = readPostSize(document); // post page: from its own info list
    const filename = buildFilename(url, givenUrl ? tagsByType : undefined, size, id);
    // Tags of the download (for Stats)
    const historyInfo = {
        tags: givenUrl ? (tagsByType || {}) : {
            artist: getTags('artist'), character: getTags('character'), copyright: getTags('copyright')
        },
        thumb: thumbSrc != null ? thumbSrc : givenUrl ? popupThumbSrc(popupState) : ((document.querySelector('#image') || {}).src || '')
    };
    const busyKey = String(id || url);
    if (dlBusy.has(busyKey)) { showToast('Already downloading this one – it saves by itself when it\'s done.'); return; }
    showToast('Downloading ' + filename.slice(0, 80) + (filename.length > 80 ? '…' : ''));
    console.log('[steamy34] Downloading:', url, '→', filename);

    // Same saving as batch downloads: time limit, big files via the downloader
    // ((3.19) the Download button shows how far it is)
    dlBusy.set(busyKey, -1);
    showDlBusy(busyKey);
    let lastPaint = 0;
    const onProgress = p => {
        if (!dlBusy.has(busyKey) || (p >= 0 && p === dlBusy.get(busyKey)) || (Date.now() - lastPaint < 150 && p > 0 && p < 99)) return;
        lastPaint = Date.now();
        dlBusy.set(busyKey, p);
        showDlBusy(busyKey);
    };
    let ok = false;
    try { ok = await saveUrlAs(url, filename, location.href, { artist: ((historyInfo.tags || {}).artist || [])[0], onProgress, postId: id }); }
    finally { dlBusy.delete(busyKey); showDlBusy(busyKey); }
    if (ok) {
        rememberDownload(id, historyInfo);
        if (!CONFIG.trackDownloads) showToast('Downloaded ✓');
        console.log('[steamy34] Download complete:', filename);
    } else if (dupWasSkipped()) {
        // duplicateOk already said why – no second, wrong error
    } else {
        showToast('Download failed – the server didn\'t answer in time or refused it. Try again in a moment.',
                  'Retry', () => downloadOriginal(url, historyInfo.tags, id, true, size, historyInfo.thumb), 12000);
    }
}


// "KeyB" -> "B", "Digit5" -> "5", "F2" -> "F2"
export function keyLabel(code) {
    const KEY_NAMES = { ArrowRight: '→', ArrowLeft: '←', ArrowUp: '↑', ArrowDown: '↓', Space: 'Space', Escape: 'Esc', Backquote: '`', Minus: '-', Equal: '=',
        BracketLeft: '[', BracketRight: ']', Backslash: '\\', Semicolon: ';', Quote: "'", Comma: ',', Period: '.', Slash: '/', PageUp: 'Page ↑', PageDown: 'Page ↓' };
    const c = String(code || '');
    // (3.23.1) a key like ArrowRight showed as "ArrowRight" - now →
    if (KEY_NAMES[c]) return KEY_NAMES[c];
    return c.replace(/^Key/, '').replace(/^Digit/, '').replace(/^Numpad/, 'Num ');
}

// Startcode: läuft beim Import von src/init.js (im Original an dieser Stelle
// im IIFE-Rumpf, in derselben Reihenfolge).
export function mount() {
    setTimeout(() => { getFolderHandle().catch(() => {}); }, 0);   // (loaded early, so the question can come at once)


    // Download hotkey: on a post page, or while the popup viewer is open
    document.addEventListener('keydown', function (event) {
        if (event.code !== CONFIG.downloadKey || event.ctrlKey || event.altKey ||
            event.metaKey || event.shiftKey || event.repeat) return;

        const t = event.target;
        if (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return;
        if (document.querySelector('.s34-overlay:not(.s34-pv-overlay):not(.s34-under-popup)')) return; // settings etc. open

        if (popupState) {
            event.preventDefault();
            popupDownload();
        } else if (isPostView) {
            event.preventDefault();
            downloadOriginal();
        }
    }, true);
}
