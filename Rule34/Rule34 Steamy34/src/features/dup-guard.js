// features/dup-guard.js – Doppel-Schutz vor dem Speichern
//
// Vor dem Schreiben wird der Blob gehasht (SHA-256). Ist derselbe Inhalt schon
// als andere Post-Nummer gespeichert, fragt steamy34 einmal nach. Die Hashes
// liegen lokal (steamy34_filehashes) und werden auch vom Bibliothek-Check
// benutzt, damit der Ordner nicht zweimal gelesen werden muss.
import { CONFIG } from '../core/settings.js';
import { findStoredDuplicate } from './extras-pure.js';

// (no import from ui/windows.js: that would close a cycle download → dup-guard → windows → download)
const postPageUrl = id => 'index.php?page=post&s=view&id=' + encodeURIComponent(id);

const HASH_KEY = 'steamy34_filehashes';
const HASH_LIMIT = 3000;                       // older entries drop out
export const HASH_MAX_FILE = 64 * 1024 * 1024; // bigger files are not hashed

let asking = null; // only one dialog at a time


export function dupGuardOn() {
    return CONFIG.extras !== false && CONFIG.dupGuard !== false;
}


export function getHashes() {
    let v = {};
    try { v = GM_getValue(HASH_KEY, {}); } catch (e) {}
    if (!v || typeof v !== 'object' || Array.isArray(v)) return {};
    const out = {};
    Object.entries(v).forEach(([id, h]) => {
        if (h && typeof h.hash === 'string' && h.hash) out[String(id)] = { hash: h.hash, size: +h.size || 0, at: +h.at || 0 };
    });
    return out;
}


function saveHashes(map) {
    const list = Object.entries(map).sort((a, b) => (b[1].at || 0) - (a[1].at || 0)).slice(0, HASH_LIMIT);
    try { GM_setValue(HASH_KEY, Object.fromEntries(list)); } catch (e) {}
}


export function rememberHashes(entries) {
    const ids = Object.keys(entries || {});
    if (!ids.length) return;
    const map = getHashes();
    ids.forEach(id => {
        const e = entries[id];
        if (id && e && e.hash) map[String(id)] = { hash: e.hash, size: +e.size || 0, at: Date.now() };
    });
    saveHashes(map);
}


export async function hashBlob(blob) {
    const subtle = typeof window !== 'undefined' && window.crypto && window.crypto.subtle;
    if (!subtle || !blob || !blob.size) return '';
    const buf = await blob.arrayBuffer();
    const digest = await window.crypto.subtle.digest('SHA-256', buf);
    return [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
}


export function rememberHash(id, hash, size) {
    if (!id || !hash) return;
    const map = getHashes();
    map[String(id)] = { hash, size: +size || 0, at: Date.now() };
    saveHashes(map);
}


// Sucht einen anderen Post mit demselben Inhalt. Gibt { hash, other } zurück.
export async function checkDuplicate(id, blob) {
    if (!dupGuardOn() || !id || !blob || blob.size > HASH_MAX_FILE) return { hash: '', other: '' };
    let hash = '';
    try { hash = await hashBlob(blob); } catch (e) { return { hash: '', other: '' }; }
    if (!hash) return { hash: '', other: '' };
    return { hash, other: findStoredDuplicate(getHashes(), id, hash, blob.size) };
}


// true = save anyway, false = cancel
export function confirmDuplicate(otherId) {
    if (asking) asking(false);
    return new Promise(resolve => {
        const overlay = document.createElement('div');
        overlay.className = 's34-dup-overlay';
        overlay.style.cssText = 'position:fixed;inset:0;z-index:2147483600;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.6);padding:20px;';
        const box = document.createElement('div');
        box.style.cssText = 'max-width:420px;width:100%;padding:18px 20px;border-radius:12px;background:#1c1c20;color:#e8e8ee;border:1px solid rgba(255,255,255,.14);font:13px/1.5 system-ui,sans-serif;box-shadow:0 20px 60px rgba(0,0,0,.5);';
        box.innerHTML = '<div style="font-size:15px;font-weight:700;margin-bottom:6px;">You already have this file</div>'
            + '<div style="margin-bottom:4px;">The same picture is saved as another post.</div>'
            + '<div style="color:#9a9aa6;margin-bottom:14px;">Same content (SHA-256), so it is not a different version.</div>';
        const link = document.createElement('a');
        link.href = postPageUrl(otherId);
        link.target = '_blank';
        link.rel = 'noopener';
        link.textContent = 'Open post #' + otherId;
        link.style.cssText = 'display:inline-block;margin-bottom:16px;color:#c03cff;font-weight:600;text-decoration:none;';
        const bar = document.createElement('div');
        bar.style.cssText = 'display:flex;gap:8px;justify-content:flex-end;';
        const cancel = document.createElement('button');
        cancel.type = 'button';
        cancel.className = 's34-dup-cancel';
        cancel.textContent = 'Cancel';
        cancel.style.cssText = 'padding:7px 13px;border-radius:8px;cursor:pointer;background:transparent;color:#e8e8ee;border:1px solid rgba(255,255,255,.18);font:600 12.5px system-ui,sans-serif;';
        const go = document.createElement('button');
        go.type = 'button';
        go.className = 's34-dup-go';
        go.textContent = 'Download anyway';
        go.style.cssText = 'padding:7px 13px;border-radius:8px;cursor:pointer;background:#c03cff;color:#fff;border:1px solid transparent;font:600 12.5px system-ui,sans-serif;';
        bar.append(cancel, go);
        box.append(link, bar);
        overlay.appendChild(box);
        document.body.appendChild(overlay);

        const done = answer => {
            if (asking !== done) return;
            asking = null;
            overlay.remove();
            document.removeEventListener('keydown', onKey, true);
            resolve(answer);
        };
        const onKey = e => {
            if (e.key === 'Escape') { e.stopPropagation(); done(false); }
            if (e.key === 'Enter') { e.preventDefault(); done(true); }
        };
        cancel.addEventListener('click', () => done(false));
        go.addEventListener('click', () => done(true));
        overlay.addEventListener('click', e => { if (e.target === overlay) done(false); });
        document.addEventListener('keydown', onKey, true);
        asking = done;
        go.focus();
    });
}
