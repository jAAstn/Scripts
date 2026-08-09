// ==UserScript==
// @name         Filester – Sort & Filter + Favicon-Changer, Favorite System
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      5.1
// @description  Lädt alle Seiten, cached via IndexedDB, sortierbar + Live Name-Filter. Integriert sich nativ ins Website-Design.
// @include      *://filester.*/f/*
// @include      *://filester.*/manager*
// @include      *://filester.*/*
// @tag          Eigene Scripts
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @icon         https://i.imgur.com/UHBpiNq.png
// @run-at       document-body
// @connect      *
// ==/UserScript==

// [ 1080p ] → zeigt nur 1080p
// [ 1080p | 2160p ] → zeigt alle, die 1080p oder 2160p enthalten

(function() {
    'use strict';

    // ═══════════════════════════════════════════════════════════
    // CONFIG
    // ═══════════════════════════════════════════════════════════
    const BATCH_SIZE = 30;
    const MAX_PARALLEL = 6;
    const CACHE_TTL = 6 * 60 * 60 * 1000; // 6 Stunden
    const DB_NAME = 'FilesterCache';
    const STORE_NAME = 'folders';
    const CACHE_KEY = location.origin + location.pathname;

    let currentSort = 'size';
    let sortDirection = 'desc';
    let currentSearch = '';
    let cachedAllItems = [];


    // ═══════════════════════════════════════════════════════════
    // FAVICON-CHANGER
    // ═══════════════════════════════════════════════════════════
    (function() {
        "use strict";

        let newFaviconUrl = "";
        if (window.location.hostname.includes("filester.me")) {
            newFaviconUrl = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAUVBMVEVHcEz///////////////////////////////////////////////////////////////////////////////////////////////8AAAD///+TMB5CAAAAGnRSTlMAJukCFEjV+/GRCLWfPuV+dlZiDMUyrc80AJSgEZ4AAAAJcEhZcwAADsQAAA7EAZUrDhsAAAExSURBVDjLhdPbjoUgDAVQsCB3Ae/T///QKTrH4FEy+wGDrlRpI/v5J+y2A8G5gCaA4Ldh2HyAdzBFjUd0nN4ARIV/URFegNR4RcsnsCtWWe0D1AXqEuy1QFXiA4K+Ax3uwHrEob8yIHp7A1TAcXGFu6vECcCjyqxKVuihAkuHSjKwFti5SoXdUoGEBeR5Ntaaec4FYKqAOcCeUgbIMe0HMA9AAUq5foORTj6ynKYoZZxSZseNCvCeDs7ysA1S0pIZtaXndR8iYreDjAEgRAl7hxhvjeLUOyfo5ZzTIhz1lVcAFlNGsdJDYwiVwWmzwAcI050T6mNY1xD7c9cZcYJS8BqiUtVYnTjAqLARNR7AYzO+AOvawFkC09wG20RA9G3QCwJgumYMlI+0vBn7/Xe/5Bc7iUy1M2bKugAAAABJRU5ErkJggg==";
        }

        function changeFavicon(url) {
            if (!url) return;
            const link = document.createElement("link");
            link.rel = "icon";
            link.href = url;

            ['link[rel="icon"]', 'link[rel="shortcut icon"]'].forEach((rel) => {
                const existingLink = document.querySelector(rel);
                if (existingLink) {
                    document.head.removeChild(existingLink);
                }
            });

            document.head.appendChild(link);
        }

        changeFavicon(newFaviconUrl);
    })();

    // ═══════════════════════════════════════════════════════════
    // FAVORITES
    // ═══════════════════════════════════════════════════════════
    const FAVORITES_KEY = 'filester:favorites:v1';

    const FavoritesStore = {
        _getRaw() {
            try {
                if (typeof GM_getValue === 'function') {
                    return GM_getValue(FAVORITES_KEY, []);
                }
            } catch (e) {
                console.warn('[Filester Fav] GM_getValue failed', e);
            }
            try {
                const raw = localStorage.getItem(FAVORITES_KEY);
                return raw ? JSON.parse(raw) : [];
            } catch (e) {
                return [];
            }
        },
        _setRaw(list) {
            try {
                if (typeof GM_setValue === 'function') {
                    GM_setValue(FAVORITES_KEY, list);
                    return;
                }
            } catch (e) {
                console.warn('[Filester Fav] GM_setValue failed', e);
            }
            try {
                localStorage.setItem(FAVORITES_KEY, JSON.stringify(list));
            } catch (e) {
                console.warn('[Filester Fav] localStorage failed', e);
            }
        },
        list() {
            const v = this._getRaw();
            return Array.isArray(v) ? v : [];
        },
        isFavorite(url) {
            return this.list().some(i => i.url === url);
        },
        add(folder) {
            const list = this.list();
            if (list.some(i => i.url === folder.url)) return false;
            list.unshift({
                key: folder.url,
                url: folder.url,
                title: folder.title || 'Untitled',
                fileCount: folder.fileCount || 0,
                totalSize: folder.totalSize || 0,
                addedAt: new Date().toISOString()
            });
            this._setRaw(list);
            return true;
        },
        remove(url) {
            this._setRaw(this.list().filter(i => i.url !== url));
        },
        importJson(text) {
            const data = JSON.parse(text);
            if (!Array.isArray(data)) throw new Error('JSON must be an array');
            const valid = data.filter(i => i && typeof i.url === 'string' && i.url.startsWith('https://filester.'));
            if (!valid.length) throw new Error('No valid Filester favorites found');
            this._setRaw(valid);
            return valid.length;
        }
    };

    const FavIcons = {
        heart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>',
        heartFilled: '<svg viewBox="0 0 24 24" fill="#ff0000" stroke="#ff0000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>'
    };

    // ═══════════════════════════════════════════════════════════
    // GLOBAL CSS (NATIVES DESIGN)
    // ═══════════════════════════════════════════════════════════
    GM_addStyle(`
/* 1. Lade-Overlay (bleibt zentriert, aber dezentere Farben) */
#fss-overlay {
    position: fixed;
    inset: 0;
    background: rgba(13, 15, 25, 0.92);
    z-index: 2147483647;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    font-family: inherit;
    color: #fff;
    gap: 18px;
}
#fss-overlay h2 {
    font-size: 20px;
    font-weight: 600;
    margin: 0;
}
#fss-overlay-sub {
    font-size: 14px;
    color: rgba(255, 255, 255, 0.5);
    margin: 0;
    min-height: 20px;
}
#fss-outer-bar {
    width: 340px;
    height: 6px;
    background: rgba(255, 255, 255, 0.1);
    border-radius: 4px;
    overflow: hidden;
}
#fss-inner-bar {
    height: 100%;
    width: 0%;
    background: #fff;
    border-radius: 4px;
    transition: width 0.25s ease;
}
#fss-overlay-count {
    font-size: 13px;
    color: rgba(255, 255, 255, 0.7);
}
#fss-refresh-btn {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.18);
    color: #fff;
    padding: 6px 16px;
    border-radius: 4px;
    cursor: pointer;
    font-family: inherit;
    font-size: 13px;
    margin-top: 6px;
    transition: background 0.15s;
}
#fss-refresh-btn:hover {
    background: rgba(255, 255, 255, 0.18);
}

/* 2. Banner - Nativ in die Filters-Bar integriert */
#fss-banner {
    background: transparent;
    color: #fff;
    padding: 8px 8px 0 8px;
    font-size: 13px;
    font-family: inherit;
    display: flex;
    align-items: center;
    gap: 12px;
    box-sizing: border-box;
    flex-wrap: wrap;
    width: 100%;
}
#fss-banner-label {
    color: rgba(255, 255, 255, 0.5);
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}
#fss-banner-info {
    flex: 1;
    min-width: 200px;
    color: rgba(255, 255, 255, 0.8);
    font-size: 13px;
}
#fss-banner-progress {
    color: rgba(255, 255, 255, 0.5);
    white-space: nowrap;
    font-size: 12px;
}

/* 3. Suchfeld */
#fss-search-wrapper {
    position: relative;
    display: flex;
    align-items: center;
}
#fss-search-input {
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid rgba(255, 255, 255, 0.2);
    color: #fff;
    padding: 5px 28px 5px 10px;
    border-radius: 4px;
    font-size: 13px;
    font-family: inherit;
    width: 160px;
    transition: all 0.2s;
    box-sizing: border-box;
    min-height: 2rem;
}
#fss-search-input:focus {
    outline: none;
    border-color: rgba(255, 255, 255, 0.4);
    width: 200px;
}
#fss-search-input::placeholder {
    color: rgba(255, 255, 255, 0.3);
}
#fss-search-clear {
    position: absolute;
    right: 8px;
    cursor: pointer;
    color: rgba(255, 255, 255, 0.35);
    display: none;
    font-size: 16px;
    line-height: 1;
}
#fss-search-clear:hover {
    color: #fff;
}

/* 4. Buttons */
#fss-sort-buttons {
    display: flex;
    gap: 8px;
    align-items: center;
}
.fss-sort-btn,
#fss-cache-btn {
    background: rgba(255, 255, 255, 0.08);
    border: 1px solid rgba(255, 255, 255, 0.18);
    color: #fff;
    padding: 4px 10px;
    border-radius: 4px;
    cursor: pointer;
    font-family: inherit;
    font-size: 12px;
    line-height: 1.6;
    transition: background 0.15s;
    white-space: nowrap;
}
.fss-sort-btn:hover,
#fss-cache-btn:hover {
    background: rgba(255, 255, 255, 0.18);
}
.fss-sort-btn.active {
    background: rgba(255, 255, 255, 0.08);
    border-color: rgba(255, 255, 255, 0.5);
}

/* 5. Infinite Scroll Loader */
#fss-scroll-loader {
    grid-column: 1 / -1;
    text-align: center;
    padding: 28px;
    color: rgba(255, 255, 255, 0.5);
    font-family: inherit;
    font-size: 13px;
}

#filesGrid .download-btn {
    display: none !important;
}

/* Testing wegen neuen eingebauter suchleiste neben meinem script*/
#filesGrid.files-list.grid-view.full-names > a.file-item {
    height: 310px;
}
#filesGrid.files-list.grid-view > a.file-item {
    height: 273px;
}
.folder-search-wrap,
button#copyUrlsBtn,
button#copyNamesBtn,
button#loadAllPagesBtn {
    display: none;
}
button#gridViewBtn {
    margin-left: 5px;
}
.folder-tool-btn {
    white-space: nowrap !important;
    background: none !important;
    border: 1px solid #2a2a2a !important;
    color: #666 !important;
    padding: 0.5rem 1rem !important;
    border-radius: 6px !important;
    font-size: 0.875rem !important;
    cursor: pointer !important;
    transition: all 0.2s ease !important;
    margin-left: 0px !important;
}
/* FAVORITES */
#fss-fav-group {
    display: inline-flex;
    gap: 6px;
    align-items: center;
    margin-left: 0px;
}
#fss-fav-toggle {
    width: 32px;
    height: 32px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0;
    border: 1px solid rgba(255, 255, 255, 0.18);
    background: rgba(255, 255, 255, 0.08);
    border-radius: 4px;
}
#fss-fav-toggle svg {
    width: 16px;
    height: 16px;
    pointer-events: none;
}
#fss-fav-btn {
    color: black;
    font-weight: 700;
    height: 32px;
    background-color: #fde047;
    width: 72.7031px;
    padding: 4px 10px;
    border-radius: 4px;
    cursor: pointer;
    font-family: inherit;
    font-size: 12px;
    line-height: 1.6;
    transition: background 0.15s, filter 0.15s;
    white-space: nowrap;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}
.fss-fav-btn:hover {
    filter: brightness(1.1);
}
#fss-fav-panel {
    position: fixed;
    inset: 5vh 8vw;
    z-index: 2147483647;
    background: black;
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 8px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
    display: flex;
    flex-direction: column;
    color: #fff;
}
#fss-fav-panel-header {
    padding: 12px 16px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    display: flex;
    gap: 10px;
    align-items: center;
    flex-wrap: wrap;
}
#fss-fav-panel-header h2 {
    margin: 0;
    font-size: 15px;
    flex: 1;
    min-width: 120px;
}
#fss-fav-list {
    flex: 1;
    overflow-y: auto;
    padding: 16px;
    display: grid;
    gap: 8px;
}
.fss-fav-item {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 12px;
    align-items: center;
    background: rgba(255, 255, 255, 0.05);
    padding: 10px 12px;
    border-radius: 6px;
}
.fss-fav-item a {
    color: #fff;
    text-decoration: none;
    font-weight: 600;
    font-size: 13px;
}
.fss-fav-item a:hover {
    color: #d4ff3a;
}
.fss-fav-meta {
    color: rgba(255, 255, 255, 0.45);
    font-size: 11px;
    margin-top: 2px;
}
.fss-fav-empty {
    color: rgba(255, 255, 255, 0.5);
    text-align: center;
    padding: 30px;
}
@media (max-width: 720px) {
    #fss-fav-panel {
        inset: 2vh 3vw;
    }
    .fss-fav-item {
        grid-template-columns: 1fr;
    }
}
/* Favorites im Header h1 */
header h1 #fss-fav-group {
    display: inline-flex;
    align-items: center;
    margin-left: 0px !important;
    vertical-align: middle;
    padding-top: 0.125rem;
    padding-bottom: 0.125rem;
    padding-left: 0;
    padding-right: 0.5rem;
}
header h1 #fss-fav-btn {
    margin: 0;
    vertical-align: middle;
    height: 36px;
}

    `);

    // ═══════════════════════════════════════════════════════════
    // UTILS
    // ═══════════════════════════════════════════════════════════
    function formatSize(bytes) {
        bytes = Number(bytes) || 0;
        if (bytes >= 1e12) return (bytes / 1e12).toFixed(2) + ' TB';
        if (bytes >= 1e9) return (bytes / 1e9).toFixed(2) + ' GB';
        if (bytes >= 1e6) return (bytes / 1e6).toFixed(2) + ' MB';
        if (bytes >= 1e3) return (bytes / 1e3).toFixed(2) + ' KB';
        return bytes + ' B';
    }

    function waitForElement(selector, timeout = 15000) {
        return new Promise((resolve, reject) => {
            const el = document.querySelector(selector);
            if (el) return resolve(el);
            const obs = new MutationObserver(() => {
                const found = document.querySelector(selector);
                if (found) {
                    obs.disconnect();
                    clearTimeout(tid);
                    resolve(found);
                }
            });
            obs.observe(document.body, {
                childList: true,
                subtree: true
            });
            const tid = setTimeout(() => {
                obs.disconnect();
                reject(new Error('Timeout: ' + selector));
            }, timeout);
        });
    }

    function throttle(fn, ms) {
        let last = 0;
        return function(...args) {
            const now = Date.now();
            if (now - last >= ms) {
                last = now;
                fn.apply(this, args);
            }
        };
    }

    // ═══════════════════════════════════════════════════════════
    // CONVERT FILE ITEMS
    // ═══════════════════════════════════════════════════════════
    function getFileHref(node) {
        const existingHref = node.getAttribute('href') || node.getAttribute('data-href');
        if (existingHref) return existingHref;

        // Die neue Manager-Ansicht stellt den öffentlichen Slug über data-file-slug bereit.
        const slug = node.getAttribute('data-file-slug');
        if (slug) return `/d/${encodeURIComponent(slug)}`;

        // Fallback für ältere Filester-Markups, die window.location verwenden.
        const onclick = node.getAttribute('onclick') || '';
        const match = onclick.match(/window\.location\.href=['"]([^'"]+)['"]/);
        return match ? match[1] : '';
    }

    function convertFileItems(root) {
        const scope = root || document;
        scope.querySelectorAll('.file-item, .file-card').forEach(node => {
            node.querySelector('.download-btn')?.remove();

            const href = getFileHref(node);

            if (node.tagName === 'A') {
                node.removeAttribute('onclick');
                if (href && !node.getAttribute('href')) node.setAttribute('href', href);
                return;
            }

            if (!href) return;

            const a = document.createElement('a');
            for (const attr of node.attributes) {
                if (attr.name !== 'onclick') a.setAttribute(attr.name, attr.value);
            }
            a.setAttribute('href', href);

            // Capture-Phase: läuft vor dem onclick der Seite → verhindert Navigation zuverlässig.
            // Nur preventDefault (kein stopPropagation), damit toggleFileDropdown & Co. weiter laufen.
            a.addEventListener('click', event => {
                if (event.target.closest('button, [role="button"], input, select, textarea, .menu-container, .dropdown-menu')) {
                    event.preventDefault();
                }
            }, { capture: true });

            while (node.firstChild) a.appendChild(node.firstChild);
            node.parentNode?.replaceChild(a, node);
        });
    }

    // ═══════════════════════════════════════════════════════════
    // INDEXEDDB CACHE
    // ═══════════════════════════════════════════════════════════
    function openDB() {
        return new Promise((resolve, reject) => {
            const req = indexedDB.open(DB_NAME, 1);
            req.onupgradeneeded = e => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME))
                    db.createObjectStore(STORE_NAME);
            };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async function getCache(key) {
        try {
            const db = await openDB();
            return new Promise((res, rej) => {
                const tx = db.transaction(STORE_NAME, 'readonly');
                const req = tx.objectStore(STORE_NAME).get(key);
                req.onsuccess = () => {
                    db.close();
                    res(req.result);
                };
                req.onerror = () => {
                    db.close();
                    rej(req.error);
                };
            });
        } catch {
            return null;
        }
    }

    async function setCache(key, data) {
        try {
            const db = await openDB();
            return new Promise((res, rej) => {
                const tx = db.transaction(STORE_NAME, 'readwrite');
                const req = tx.objectStore(STORE_NAME).put(data, key);
                req.onsuccess = () => {
                    db.close();
                    res();
                };
                req.onerror = () => {
                    db.close();
                    rej(req.error);
                };
            });
        } catch {}
    }

    async function clearCache(key) {
        try {
            const db = await openDB();
            return new Promise((res, rej) => {
                const tx = db.transaction(STORE_NAME, 'readwrite');
                const req = tx.objectStore(STORE_NAME).delete(key);
                req.onsuccess = () => {
                    db.close();
                    res();
                };
                req.onerror = () => {
                    db.close();
                    rej(req.error);
                };
            });
        } catch {}
    }

    // ═══════════════════════════════════════════════════════════
    // LADE-OVERLAY
    // ═══════════════════════════════════════════════════════════
    function showOverlay(totalPages) {
        document.getElementById('fss-overlay')?.remove();
        const el = document.createElement('div');
        el.id = 'fss-overlay';
        el.innerHTML = `
            <h2>Lade Dateien…</h2>
            <p id="fss-overlay-sub">Bitte warten, Seiten werden indexiert</p>
            <div id="fss-outer-bar"><div id="fss-inner-bar"></div></div>
            <span id="fss-overlay-count">0 / ${totalPages} Seiten</span>
            <button id="fss-refresh-btn" style="display:none">Abbrechen & Neu starten</button>
        `;
        document.body.appendChild(el);
        document.getElementById('fss-refresh-btn').addEventListener('click', async () => {
            await clearCache(CACHE_KEY);
            location.reload();
        });
    }

    function updateOverlay(loaded, total, itemCount) {
        const pct = Math.round((loaded / total) * 100);
        const bar = document.getElementById('fss-inner-bar');
        const cnt = document.getElementById('fss-overlay-count');
        const btn = document.getElementById('fss-refresh-btn');
        if (bar) bar.style.width = pct + '%';
        if (cnt) cnt.textContent = `${loaded} / ${total} Seiten  —  ${itemCount} Dateien`;
        if (btn && loaded >= 2) btn.style.display = 'inline-block';
    }

    function hideOverlay() {
        document.getElementById('fss-overlay')?.remove();
    }

    // ═══════════════════════════════════════════════════════════
    // BANNER PLATZIERUNG (Native Integration)
    // ═══════════════════════════════════════════════════════════
    function showBanner(totalFiles, totalBytes, fromCache) {
        document.getElementById('fss-banner')?.remove();
        const el = document.createElement('div');
        el.id = 'fss-banner';
        el.innerHTML = `
            <span id="fss-banner-label">Filester Cache</span>
            <span id="fss-banner-info">
                ${totalFiles} Dateien (${formatSize(totalBytes)})
                ${fromCache ? '<span style="color:rgba(255,255,255,0.4)"> — aus Cache geladen</span>' : ''}
            </span>
            <div id="fss-sort-buttons">
                <button class="fss-sort-btn active" data-sort="size" data-dir="desc">Größe ↓</button>
                <button class="fss-sort-btn" data-sort="size" data-dir="asc">Größe ↑</button>
                <button class="fss-sort-btn" data-sort="date" data-dir="desc">Datum ↓</button>
                <button class="fss-sort-btn" data-sort="date" data-dir="asc">Datum ↑</button>
                <button class="fss-sort-btn" data-sort="random" data-dir="">Zufällig</button>
            </div>

            <div id="fss-search-wrapper">
                <input type="text" id="fss-search-input" placeholder="Dateiname filtern...">
                <span id="fss-search-clear">&times;</span>
            </div>

<div id=\"fss-fav-group\">
                <button id=\"fss-fav-btn\" class=\"fss-fav-btn\">Favorites</button>
                <button id=\"fss-fav-toggle\" class=\"fss-fav-btn\" title=\"Zu Favoriten hinzufügen\"></button>
            </div>

            <span id=\"fss-banner-progress\"></span>
            <button id=\"fss-cache-btn\" title=\"Löscht den Cache und scannt die Seiten neu\">Neu Scannen</button>
        `;

        const filtersBar = document.querySelector('.filters-bar');
        if (filtersBar) {
            filtersBar.appendChild(el);
        } else {
            const grid = document.getElementById('filesGrid');
            grid?.parentNode?.insertBefore(el, grid);
        }

        // Live-Suche
        const searchInput = document.getElementById('fss-search-input');
        const searchClear = document.getElementById('fss-search-clear');

        searchInput.addEventListener('input', (e) => {
            currentSearch = e.target.value.toLowerCase();
            searchClear.style.display = currentSearch ? 'block' : 'none';
            applySortAndRender();
        });

        searchClear.addEventListener('click', () => {
            searchInput.value = '';
            currentSearch = '';
            searchClear.style.display = 'none';
            applySortAndRender();
        });

        // Sortierungs-Buttons
        document.querySelectorAll('.fss-sort-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const sort = btn.dataset.sort;
                const dir = btn.dataset.dir;

                document.querySelectorAll('.fss-sort-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                currentSort = sort;
                sortDirection = dir;

                applySortAndRender();
            });
        });

        // Cache löschen
        document.getElementById('fss-cache-btn').addEventListener('click', async () => {
            if (confirm(`Möchtest du den Cache löschen und alle ${totalFiles} Dateien neu von der Website laden?`)) {
                await clearCache(CACHE_KEY);
                location.reload();
            }
        });

        // Favoriten-Logik
        const folderUrl = location.origin + location.pathname;
        const folderTitle = document.querySelector('.folder-header-top .folder-title')?.textContent?.trim()
        || document.querySelector('h1.folder-title')?.textContent?.trim()
        || document.querySelector('h1')?.textContent?.trim()
        || document.title;
        const favToggle = document.getElementById('fss-fav-toggle');
        const favBtn = document.getElementById('fss-fav-btn');

        const updateFavToggle = () => {
            const isSaved = FavoritesStore.isFavorite(folderUrl);
            favToggle.innerHTML = isSaved ? FavIcons.heartFilled : FavIcons.heart;
            favToggle.title = isSaved ? 'Aus Favoriten entfernen' : 'Zu Favoriten hinzufügen';
        };
        updateFavToggle();

        favToggle.addEventListener('click', () => {
            if (FavoritesStore.isFavorite(folderUrl)) {
                FavoritesStore.remove(folderUrl);
            } else {
                FavoritesStore.add({
                    url: folderUrl,
                    title: folderTitle,
                    fileCount: totalFiles,
                    totalSize: totalBytes
                });
            }
            updateFavToggle();
        });

        favBtn.addEventListener('click', openFavoritesPanel);
    }

    function setBannerProgress(rendered, total) {
        const el = document.getElementById('fss-banner-progress');
        if (el) el.textContent = `${rendered} / ${total}`;
    }

    // ═══════════════════════════════════════════════════════════
    // FETCH + PARSE
    // ═══════════════════════════════════════════════════════════
    function fetchPage(url, retries = 2) {
        return new Promise((resolve, reject) => {
            const attempt = (left) => {
                GM_xmlhttpRequest({
                    method: 'GET',
                    url,
                    timeout: 20000,
                    headers: {
                        'Accept': 'text/html'
                    },
                    onload: r => r.status === 200 ? resolve(r.responseText) : left > 0 ? setTimeout(() => attempt(left - 1), 1000) : reject(new Error(`HTTP ${r.status}`)),
                    onerror: () => left > 0 ? setTimeout(() => attempt(left - 1), 1500) : reject(new Error('Netzwerkfehler')),
                    ontimeout: () => left > 0 ? setTimeout(() => attempt(left - 1), 1500) : reject(new Error('Timeout')),
                });
            };
            attempt(retries);
        });
    }

    function extractItems(html) {
        const doc = new DOMParser().parseFromString(html, 'text/html');
        const nodes = doc.querySelectorAll('.file-item[data-size]');
        const out = [];
        nodes.forEach(n => {
            n.querySelector('.download-btn')?.remove();
            if (n.tagName !== 'A') {
                const href = getFileHref(n);
                if (href) n.setAttribute('data-href', href);
            }
            out.push({
                outerHTML: n.outerHTML,
                href: n.getAttribute('href') || n.getAttribute('data-href') || '',
                size: Number(n.dataset.size) || 0,
                date: n.dataset.date || '',
                name: n.dataset.name || '',
                dateObj: new Date(n.dataset.date || ''),
            });
        });
        return out;
    }

    // ═══════════════════════════════════════════════════════════
    // SEITENANZAHL ERKENNEN
    // ═══════════════════════════════════════════════════════════
    function detectTotalPages(doc) {
        const walker = document.createTreeWalker(doc.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            const t = node.textContent.trim();
            const m = t.match(/\b\d+\s*\/\s*(\d+)\b/);
            if (m) {
                const n = parseInt(m[1]);
                if (n > 1 && n <= 9999) return n;
            }
        }
        let max = 1;
        doc.querySelectorAll('a[href*="page="]').forEach(a => {
            const m = (a.href || '').match(/[?&]page=(\d+)/);
            if (m) max = Math.max(max, parseInt(m[1]));
        });
        if (max > 1) return max;
        const grid = doc.getElementById('filesGrid');
        if (grid) {
            if (grid.dataset.pages) return parseInt(grid.dataset.pages);
            const total = parseInt(grid.dataset.total || '0');
            const perPage = parseInt(grid.dataset.perPage || grid.dataset.per_page || '24');
            if (total > 0 && perPage > 0) return Math.ceil(total / perPage);
        }
        return 1;
    }

    // ═══════════════════════════════════════════════════════════
    // ALLE SEITEN LADEN
    // ═══════════════════════════════════════════════════════════
    async function loadAllItems() {
        const cached = await getCache(CACHE_KEY);
        if (cached?.timestamp && Array.isArray(cached.data)) {
            if (Date.now() - cached.timestamp < CACHE_TTL)
                return {
                    items: cached.data,
                    fromCache: true
                };
            await clearCache(CACHE_KEY);
        }

        const baseUrl = location.origin + location.pathname;
        const totalPages = detectTotalPages(document);
        let allItems = [];
        let loaded = 0;

        showOverlay(totalPages);

        allItems.push(...extractItems(document.documentElement.outerHTML));
        loaded++;
        updateOverlay(loaded, totalPages, allItems.length);

        const remaining = [];
        for (let p = 2; p <= totalPages; p++) remaining.push(p);

        for (let i = 0; i < remaining.length; i += MAX_PARALLEL) {
            const chunk = remaining.slice(i, i + MAX_PARALLEL);
            await Promise.all(chunk.map(p =>
                                        fetchPage(`${baseUrl}?page=${p}`)
                                        .then(html => {
                allItems.push(...extractItems(html));
                loaded++;
                updateOverlay(loaded, totalPages, allItems.length);
            })
                                        .catch(err => {
                console.warn(`[Filester Sort] Seite ${p}:`, err);
                loaded++;
                updateOverlay(loaded, totalPages, allItems.length);
            })
                                       ));
        }

        hideOverlay();

        const seen = new Set();
        allItems = allItems.filter(item => {
            const key = item.href || item.name;
            if (seen.has(key)) return false;
            seen.add(key);
            return true;
        });

        try {
            await setCache(CACHE_KEY, {
                timestamp: Date.now(),
                data: allItems
            });
        } catch (e) {
            console.warn('[Filester Sort] Cache-Fehler:', e);
        }

        return {
            items: allItems,
            fromCache: false
        };
    }

    // ═══════════════════════════════════════════════════════════
    // FILTERN, SORTIEREN + RENDERN
    // ═══════════════════════════════════════════════════════════
    function applySortAndRender() {
        const grid = document.getElementById('filesGrid');
        if (!grid || cachedAllItems.length === 0) return;

        // 1. FILTERN nach Suchbegriff
        let items = [...cachedAllItems];
        if (currentSearch) {
            const terms = currentSearch
            .split('|')
            .map(t => t.trim().toLowerCase())
            .filter(t => t.length > 0);

            items = items.filter(item => {
                const name = (item.name || '').toLowerCase();
                return terms.some(term => name.includes(term));
            });
        }

        // 2. SORTIEREN
        items.sort((a, b) => {
            if (currentSort === 'size') {
                const diff = a.size - b.size;
                return sortDirection === 'desc' ? -diff : diff;
            } else if (currentSort === 'date') {
                const diff = a.dateObj.getTime() - b.dateObj.getTime();
                return sortDirection === 'desc' ? -diff : diff;
            } else if (currentSort === 'random') {
                return Math.random() - 0.5;
            }
            return 0;
        });

        grid.innerHTML = '';
        setupInfiniteScroll(grid, items);
    }

    // ═══════════════════════════════════════════════════════════
    // INFINITE SCROLL
    // ═══════════════════════════════════════════════════════════
    function setupInfiniteScroll(grid, sortedItems) {
        let rendered = 0;
        const total = sortedItems.length;

        const loader = document.createElement('div');
        loader.id = 'fss-scroll-loader';

        if (total === 0) {
            loader.textContent = 'Keine Dateien gefunden.';
            grid.appendChild(loader);
            setBannerProgress(0, 0);
            return;
        }

        loader.textContent = 'Lade weitere Dateien…';
        grid.appendChild(loader);

        function renderBatch(amount) {
            const end = Math.min(rendered + amount, total);
            const fragment = document.createDocumentFragment();
            const tmp = document.createElement('div');

            for (let i = rendered; i < end; i++) {
                tmp.innerHTML = sortedItems[i].outerHTML;
                const node = tmp.firstElementChild;
                if (node) fragment.appendChild(node);
            }

            grid.insertBefore(fragment, loader);
            convertFileItems(grid);

            rendered = end;
            setBannerProgress(rendered, total);

            if (rendered >= total) {
                loader.textContent = `Alle Dateien geladen`;
            }
        }

        window.onscroll = throttle(() => {
            if (rendered < total &&
                window.innerHeight + window.scrollY >= document.body.offsetHeight - 1200) {
                renderBatch(BATCH_SIZE);
            }
        }, 150);

        renderBatch(BATCH_SIZE);
    }

    // ═══════════════════════════════════════════════════════════
    // UI ANPASSUNGEN (Native Buttons verschieben)
    // ═══════════════════════════════════════════════════════════
    function moveFullNamesButton() {
        const fullNamesBtn = document.getElementById('fullNamesBtn');
        const filterGroup = document.querySelector('.filter-group');

        if (fullNamesBtn && filterGroup) {
            // Button als letztes Element in die Filter-Gruppe einfügen
            filterGroup.appendChild(fullNamesBtn);

            // Optional: Wenn du möchtest, dass der Button exakt so aussieht
            // wie die restlichen Filter-Buttons (All, Images, etc.):
            // fullNamesBtn.classList.remove('folder-tool-btn');
            // fullNamesBtn.classList.add('filter-btn');

            // Ein bisschen Abstand nach links, falls er zu sehr an "Other" klebt
            fullNamesBtn.style.marginLeft = '8px';
        }
    }

    // ═══════════════════════════════════════════════════════════
    // FAVORITES PANEL
    // ═══════════════════════════════════════════════════════════
    function openFavoritesPanel() {
        document.getElementById('fss-fav-panel')?.remove();
        const panel = document.createElement('div');
        panel.id = 'fss-fav-panel';
        panel.dataset.bgv = '1';

        const renderList = (query = '') => {
            const q = query.trim().toLowerCase();
            const items = FavoritesStore.list()
            .filter(i => !q || i.title.toLowerCase().includes(q))
            .sort((a, b) => String(b.addedAt).localeCompare(String(a.addedAt)));

            const listEl = panel.querySelector('#fss-fav-list');
            if (!items.length) {
                listEl.innerHTML = '<div class="fss-fav-empty">Keine Favoriten vorhanden.</div>';
                return;
            }
            listEl.innerHTML = items.map(item => `
                <div class="fss-fav-item">
                    <div>
                        <a href="${item.url}" target="_blank" rel="noopener">${escapeHtml(item.title)}</a>
                        <div class="fss-fav-meta">
                            ${new Date(item.addedAt).toLocaleString()} ·
                            ${item.fileCount ? item.fileCount + ' Dateien' : ''}
                            ${item.totalSize ? ' · ' + formatSize(item.totalSize) : ''}
                        </div>
                    </div>
                    <button class="fss-sort-btn fss-fav-remove" data-url="${escapeHtml(item.url)}" style="background:rgba(255,0,0,0.15); color:#ff8a8a;">Löschen</button>
                </div>
            `).join('');

            listEl.querySelectorAll('.fss-fav-remove').forEach(btn => {
                btn.addEventListener('click', () => {
                    FavoritesStore.remove(btn.dataset.url);
                    renderList(panel.querySelector('#fss-fav-search').value);
                });
            });
        };

        panel.innerHTML = `
            <div id="fss-fav-panel-header">
                <h2>Favorites</h2>
                <input type="text" id="fss-fav-search" class="fss-sort-btn" placeholder="Suchen..." style="background:rgba(255,255,255,0.08); width: 160px;">
                <button id="fss-fav-export" class="fss-sort-btn">Export JSON</button>
                <button id="fss-fav-import" class="fss-sort-btn">Import JSON</button>
                <button id="fss-fav-close" class="fss-sort-btn">Schließen</button>
            </div>
            <div id="fss-fav-list"></div>
            <input type="file" id="fss-fav-file" accept=".json,application/json" hidden>
        `;

        document.body.appendChild(panel);
        renderList();

        const searchInput = panel.querySelector('#fss-fav-search');
        searchInput.addEventListener('input', (e) => renderList(e.target.value));

        panel.querySelector('#fss-fav-close').addEventListener('click', () => {
            document.removeEventListener('keydown', esc);
            panel.remove();
        });

        panel.querySelector('#fss-fav-export').addEventListener('click', () => {
            const data = JSON.stringify(FavoritesStore.list(), null, 2);
            const blob = new Blob([data], {
                type: 'application/json'
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = 'filester_favorites.json';
            document.body.appendChild(a);
            a.click();
            a.remove();
            URL.revokeObjectURL(url);
        });

        const fileInput = panel.querySelector('#fss-fav-file');
        panel.querySelector('#fss-fav-import').addEventListener('click', () => fileInput.click());
        fileInput.addEventListener('change', async (e) => {
            const file = e.target.files?.[0];
            if (!file) return;
            try {
                const count = await FavoritesStore.importJson(await file.text());
                alert(`${count} Favoriten importiert.`);
                renderList(searchInput.value);
            } catch (err) {
                alert('Import fehlgeschlagen: ' + err.message);
            }
        });

        // Panel mit Escape schließen
        const esc = (e) => {
            if (e.key === 'Escape') panel.remove();
        };
        document.addEventListener('keydown', esc, {
            once: true
        });
    }

    function escapeHtml(value) {
        return String(value ?? '').replace(/[&<>\"']/g, ch => ({
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;'
        } [ch]));
    }

    // ═══════════════════════════════════════════════════════════
    // FAVORITES BUTTON IM HEADER (Nicht-/f/-Seiten)
    // ═══════════════════════════════════════════════════════════
    function injectHeaderFavorites() {
        // Verhindern, dass der Button mehrfach eingefügt wird
        if (document.getElementById('fss-fav-group')) return;

        const h1 = document.querySelector('header h1');
        if (!h1) return;

        const group = document.createElement('div');
        group.id = 'fss-fav-group';
        group.innerHTML = `<button id="fss-fav-btn" class="fss-fav-btn">Favorites</button>`;

        // Styling-Anpassung für Header-Placement
        group.style.display = "inline-flex";
        group.style.alignItems = "center";
        group.style.marginLeft = "8px";
        group.style.verticalAlign = "middle";

        h1.appendChild(group);

        document.getElementById('fss-fav-btn').addEventListener('click', openFavoritesPanel);
    }

    // ═══════════════════════════════════════════════════════════
    // MAIN
    // ══════════════════════════════════════════════════════════
    async function main() {
        const isFolderPage = /^\/f\//.test(location.pathname);
        const isManagerPage = /^\/manager(?:\/|$)/.test(location.pathname);

        // Die Manager-Ansicht nutzt .files-grid und file-card-Elemente.
        if (isManagerPage) {
            try {
                await waitForElement('.files-grid');
                const convertManagerGrid = () => {
                    const managerGrid = document.querySelector('.files-grid');
                    if (managerGrid) convertFileItems(managerGrid);
                };

                convertManagerGrid();

                // Die Manager-Seite rendert Karten dynamisch und kann das Grid
                // komplett ersetzen. Beobachtet werden nur relevante Änderungen.
                const observer = new MutationObserver(records => {
                    if (records.some(record => Array.from(record.addedNodes).some(node =>
                                                                                  node.nodeType === Node.ELEMENT_NODE &&
                                                                                  (node.matches?.('.files-grid, .file-card') || node.querySelector?.('.files-grid, .file-card'))
                                                                                 ))) {
                        convertManagerGrid();
                    }
                });
                observer.observe(document.body, { childList: true, subtree: true });
            } catch (e) {
                console.error('[Filester Links]', e);
            }
            return;
        }

        // Auf allen nicht-/f/-Seiten: Favorites-Button ins header > h1 einfügen
        if (!isFolderPage) {
            injectHeaderFavorites();
            return;
        }

        let grid;
        try {
            grid = await waitForElement('#filesGrid');
        } catch (e) {
            console.error('[Filester Sort]', e);
            return;
        }

        try {
            const {
                items,
                fromCache
            } = await loadAllItems();
            cachedAllItems = items;

            const totalBytes = items.reduce((s, i) => s + i.size, 0);

            grid.innerHTML = '';

            document.querySelectorAll('select').forEach(sel => {
                if (Array.from(sel.options).some(o => /size/i.test(o.value))) {
                    sel.disabled = true;
                    Array.from(sel.options).forEach(o => o.selected = o.value === 'size_desc');
                }
            });

            showBanner(items.length, totalBytes, fromCache);
            moveFullNamesButton();
            applySortAndRender();

        } catch (err) {
            hideOverlay();
            console.error('[Filester Sort]', err);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', main);
    } else {
        main();
    }

})();