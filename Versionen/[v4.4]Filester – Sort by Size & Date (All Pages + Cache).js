// ==UserScript==
// @name         Filester – Sort & Filter (All Pages + Cache)
// @namespace    https://filester.me/
// @version      4.4
// @description  Lädt alle Seiten, cached via IndexedDB, sortierbar nach Größe oder Datum + Live Name-Filter (integriert in Filters-Bar).
// @author       You
// @match        https://filester.me/f/*
// @match        https://filester.sh/f/*
// @match        https://filester.si/f/*
// @match        https://filester.gg/f/*
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @run-at       document-idle
// @icon         https://i.imgur.com/UHBpiNq.png
// ==/UserScript==

(function () {
    'use strict';

    // ═══════════════════════════════════════════════════════════
    // CONFIG
    // ═══════════════════════════════════════════════════════════
    const BATCH_SIZE   = 30;
    const MAX_PARALLEL = 6;
    const CACHE_TTL    = 6 * 60 * 60 * 1000; // 6 Stunden
    const DB_NAME      = 'FilesterCache';
    const STORE_NAME   = 'folders';
    const CACHE_KEY    = location.origin + location.pathname;

    let currentSort     = 'size';
    let sortDirection   = 'desc'; // desc = größte zuerst / neuste zuerst; asc = kleinste zuerst / älteste zuerst
    let currentSearch   = '';     // Speichert den aktuellen Suchbegriff
    let cachedAllItems  = [];

    // ═══════════════════════════════════════════════════════════
    // GLOBAL CSS
    // ═══════════════════════════════════════════════════════════
    GM_addStyle(`
        #fss-overlay {
            position: fixed;
            inset: 0;
            background: rgba(0,0,0,0.88);
            z-index: 2147483647;
            display: flex;
            flex-direction: column;
            align-items: center;
            justify-content: center;
            font-family: monospace;
            color: #c9d1ff;
            gap: 18px;
        }
        #fss-overlay h2 {
            font-size: 18px;
            color: #fff;
            margin: 0;
            letter-spacing: 1px;
        }
        #fss-overlay-sub {
            font-size: 13px;
            color: #888;
            margin: 0;
            min-height: 18px;
        }
        #fss-outer-bar {
            width: 340px;
            height: 8px;
            background: #1e1e3f;
            border-radius: 4px;
            overflow: hidden;
        }
        #fss-inner-bar {
            height: 100%;
            width: 0%;
            background: linear-gradient(90deg, #5865f2, #a78bfa);
            border-radius: 4px;
            transition: width 0.25s ease;
        }
        #fss-overlay-count {
            font-size: 12px;
            color: #5865f2;
        }
        #fss-refresh-btn {
            background: #ef4444;
            color: #fff;
            border: none;
            padding: 6px 16px;
            border-radius: 5px;
            cursor: pointer;
            font-family: monospace;
            font-size: 12px;
            margin-top: 6px;
        }
        #fss-refresh-btn:hover { background: #dc2626; }

        /* Banner - Jetzt direkt im Container integriert */
        #fss-banner {
            background: #0d0d1f;
            color: #c9d1ff;
            padding: 8px 12px;
            font-size: 12px;
            font-family: monospace;
            border: 1px solid #5865f2;
            border-radius: 4px;
            display: flex;
            align-items: center;
            gap: 12px;
            box-sizing: border-box;
            flex-wrap: wrap;
            width: 100%;
            margin-top: 10px;
            margin-bottom: 10px;
        }
        #fss-banner-label  { color: #5865f2; font-weight: bold; }
        #fss-banner-info   { flex: 1; min-width: 200px; }
        #fss-banner-progress { opacity: .7; white-space: nowrap; }

        /* Filter / Search Bar Styles */
        #fss-search-wrapper {
            position: relative;
            display: flex;
            align-items: center;
        }
        #fss-search-input {
            background: rgba(255, 255, 255, 0.05);
            border: 1px solid #444;
            color: #fff;
            padding: 4px 22px 4px 8px;
            border-radius: 4px;
            font-size: 11px;
            font-family: monospace;
            width: 160px;
            transition: all 0.2s;
        }
        #fss-search-input:focus {
            outline: none;
            border-color: #5865f2;
            background: rgba(255, 255, 255, 0.1);
            width: 200px;
        }
        #fss-search-input::placeholder { color: #888; }
        #fss-search-clear {
            position: absolute;
            right: 6px;
            cursor: pointer;
            color: rgba(255,255,255,0.4);
            display: none;
            font-size: 14px;
            line-height: 1;
        }
        #fss-search-clear:hover { color: #fff; }

        #fss-sort-buttons {
            display: flex;
            gap: 6px;
            align-items: center;
        }
        .fss-sort-btn {
            background: #2a2a4a;
            color: #c9d1ff;
            border: 1px solid #444;
            padding: 4px 10px;
            border-radius: 4px;
            cursor: pointer;
            font-family: monospace;
            font-size: 11px;
            transition: all .2s;
        }
        .fss-sort-btn:hover {
            background: #3a3a5a;
            border-color: #5865f2;
        }
        .fss-sort-btn.active {
            background: #5865f2;
            color: #fff;
            border-color: #5865f2;
        }
        #fss-cache-btn {
            background: #ef4444;
            color: #fff;
            border: none;
            padding: 3px 10px;
            border-radius: 4px;
            cursor: pointer;
            font-family: monospace;
            font-size: 11px;
        }
        #fss-cache-btn:hover { background: #dc2626; }

        #fss-scroll-loader {
            grid-column: 1 / -1;
            text-align: center;
            padding: 28px;
            color: #555;
            font-family: monospace;
            font-size: 13px;
        }

        #filesGrid .download-btn { display: none !important; }
    `);

    // ═══════════════════════════════════════════════════════════
    // UTILS
    // ═══════════════════════════════════════════════════════════
    function formatSize(bytes) {
        bytes = Number(bytes) || 0;
        if (bytes >= 1e12) return (bytes / 1e12).toFixed(2) + ' TB';
        if (bytes >= 1e9)  return (bytes / 1e9).toFixed(2)  + ' GB';
        if (bytes >= 1e6)  return (bytes / 1e6).toFixed(2)  + ' MB';
        if (bytes >= 1e3)  return (bytes / 1e3).toFixed(2)  + ' KB';
        return bytes + ' B';
    }

    function waitForElement(selector, timeout = 15000) {
        return new Promise((resolve, reject) => {
            const el = document.querySelector(selector);
            if (el) return resolve(el);
            const obs = new MutationObserver(() => {
                const found = document.querySelector(selector);
                if (found) { obs.disconnect(); clearTimeout(tid); resolve(found); }
            });
            obs.observe(document.body, { childList: true, subtree: true });
            const tid = setTimeout(() => {
                obs.disconnect();
                reject(new Error('Timeout: ' + selector));
            }, timeout);
        });
    }

    function throttle(fn, ms) {
        let last = 0;
        return function (...args) {
            const now = Date.now();
            if (now - last >= ms) { last = now; fn.apply(this, args); }
        };
    }

    // ═══════════════════════════════════════════════════════════
    // CONVERT FILE ITEMS
    // ═══════════════════════════════════════════════════════════
    function convertFileItems(root) {
        const scope = root || document;
        scope.querySelectorAll('.file-item').forEach(node => {
            node.querySelector('.download-btn')?.remove();

            if (node.tagName === 'A') {
                node.removeAttribute('onclick');
                return;
            }

            const onclick = node.getAttribute('onclick') || '';
            const match   = onclick.match(/window\.location\.href=['"]([^'"]+)['"]/);
            if (!match) return;

            const a = document.createElement('a');
            for (const attr of node.attributes) a.setAttribute(attr.name, attr.value);
            a.setAttribute('href', match[1]);
            a.removeAttribute('onclick');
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
            req.onerror   = () => reject(req.error);
        });
    }

    async function getCache(key) {
        try {
            const db = await openDB();
            return new Promise((res, rej) => {
                const tx  = db.transaction(STORE_NAME, 'readonly');
                const req = tx.objectStore(STORE_NAME).get(key);
                req.onsuccess = () => { db.close(); res(req.result); };
                req.onerror   = () => { db.close(); rej(req.error); };
            });
        } catch { return null; }
    }

    async function setCache(key, data) {
        try {
            const db = await openDB();
            return new Promise((res, rej) => {
                const tx  = db.transaction(STORE_NAME, 'readwrite');
                const req = tx.objectStore(STORE_NAME).put(data, key);
                req.onsuccess = () => { db.close(); res(); };
                req.onerror   = () => { db.close(); rej(req.error); };
            });
        } catch {}
    }

    async function clearCache(key) {
        try {
            const db = await openDB();
            return new Promise((res, rej) => {
                const tx  = db.transaction(STORE_NAME, 'readwrite');
                const req = tx.objectStore(STORE_NAME).delete(key);
                req.onsuccess = () => { db.close(); res(); };
                req.onerror   = () => { db.close(); rej(req.error); };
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
            <h2>⬇ Filester Size-Sort</h2>
            <p id="fss-overlay-sub">Lade alle Seiten…</p>
            <div id="fss-outer-bar"><div id="fss-inner-bar"></div></div>
            <span id="fss-overlay-count">0 / ${totalPages} Seiten</span>
            <button id="fss-refresh-btn" style="display:none">↻ Abbrechen & Cache löschen</button>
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
        const sub = document.getElementById('fss-overlay-sub');
        const btn = document.getElementById('fss-refresh-btn');
        if (bar) bar.style.width  = pct + '%';
        if (cnt) cnt.textContent  = `${loaded} / ${total} Seiten  —  ${itemCount} Dateien`;
        if (sub) sub.textContent  = `Seite ${loaded} abgeschlossen…`;
        if (btn && loaded >= 2)   btn.style.display = 'inline-block';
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
            <span id="fss-banner-label">⬇ Filester Sort</span>
            <span id="fss-banner-info">
                ✅ ${totalFiles} Dateien | ${formatSize(totalBytes)}
                ${fromCache ? '<span style="color:#888"> [Cache]</span>' : ''}
            </span>
            <div id="fss-sort-buttons">
                <button class="fss-sort-btn active" data-sort="size" data-dir="desc" title="Größe: Größte → Kleinste">📊 Größe ↓</button>
                <button class="fss-sort-btn" data-sort="size" data-dir="asc" title="Größe: Kleinste → Größte">📊 Größe ↑</button>
                <button class="fss-sort-btn" data-sort="date" data-dir="desc" title="Datum: Neuste → Älteste">📅 Datum ↓</button>
                <button class="fss-sort-btn" data-sort="date" data-dir="asc" title="Datum: Älteste → Neuste">📅 Datum ↑</button>
            </div>
            
            <div id="fss-search-wrapper">
                <input type="text" id="fss-search-input" placeholder="Dateiname filtern...">
                <span id="fss-search-clear" title="Filter löschen">&times;</span>
            </div>

            <span id="fss-banner-progress"></span>
            <button id="fss-cache-btn" title="Cache löschen & neu scannen">↻ Neu</button>
        `;

        // Versuche das Banner direkt in die .filters-bar der Webseite zu hängen
        const filtersBar = document.querySelector('.filters-bar');
        if (filtersBar) {
            filtersBar.appendChild(el);
        } else {
            // Fallback: Direkt vor dem Files-Grid platzieren, falls .filters-bar fehlt
            const grid = document.getElementById('filesGrid');
            grid?.parentNode?.insertBefore(el, grid);
        }

        // Event-Listener: Live-Suche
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

        // Event-Listener: Sortierungs-Buttons
        document.querySelectorAll('.fss-sort-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const sort = btn.dataset.sort;
                const dir  = btn.dataset.dir;

                document.querySelectorAll('.fss-sort-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                currentSort    = sort;
                sortDirection  = dir;

                applySortAndRender();
            });
        });

        // Event-Listener: Cache löschen
        document.getElementById('fss-cache-btn').addEventListener('click', async () => {
            if (confirm(`Cache löschen und ${totalFiles} Dateien neu laden?`)) {
                await clearCache(CACHE_KEY);
                location.reload();
            }
        });
    }

    function setBannerProgress(rendered, total) {
        const el = document.getElementById('fss-banner-progress');
        if (el) el.textContent = `${rendered} / ${total} angezeigt`;
    }

    // ═══════════════════════════════════════════════════════════
    // FETCH + PARSE
    // ═══════════════════════════════════════════════════════════
    function fetchPage(url, retries = 2) {
        return new Promise((resolve, reject) => {
            const attempt = (left) => {
                GM_xmlhttpRequest({
                    method: 'GET', url,
                    timeout: 20000,
                    headers: { 'Accept': 'text/html' },
                    onload:    r => r.status === 200 ? resolve(r.responseText)
                                  : left > 0 ? setTimeout(() => attempt(left - 1), 1000)
                                  : reject(new Error(`HTTP ${r.status}`)),
                    onerror:   () => left > 0 ? setTimeout(() => attempt(left - 1), 1500) : reject(new Error('Netzwerkfehler')),
                    ontimeout: () => left > 0 ? setTimeout(() => attempt(left - 1), 1500) : reject(new Error('Timeout')),
                });
            };
            attempt(retries);
        });
    }

    function extractItems(html) {
        const doc   = new DOMParser().parseFromString(html, 'text/html');
        const nodes = doc.querySelectorAll('.file-item[data-size]');
        const out   = [];
        nodes.forEach(n => {
            n.querySelector('.download-btn')?.remove();
            if (n.tagName !== 'A') {
                const m = (n.getAttribute('onclick') || '').match(/window\.location\.href=['"]([^'"]+)['"]/);
                if (m) n.setAttribute('data-href', m[1]);
            }
            out.push({
                outerHTML: n.outerHTML,
                href:      n.getAttribute('href') || n.getAttribute('data-href') || '',
                size:      Number(n.dataset.size) || 0,
                date:      n.dataset.date || '',  
                name:      n.dataset.name || '',
                dateObj:   new Date(n.dataset.date || ''),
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
            const total   = parseInt(grid.dataset.total || '0');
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
                return { items: cached.data, fromCache: true };
            await clearCache(CACHE_KEY);
        }

        const baseUrl    = location.origin + location.pathname;
        const totalPages = detectTotalPages(document);
        let allItems     = [];
        let loaded       = 0;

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

        try { await setCache(CACHE_KEY, { timestamp: Date.now(), data: allItems }); }
        catch (e) { console.warn('[Filester Sort] Cache-Fehler:', e); }

        return { items: allItems, fromCache: false };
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
            items = items.filter(item => {
                const name = (item.name || '').toLowerCase();
                return name.includes(currentSearch);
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
        const total  = sortedItems.length;

        const loader = document.createElement('div');
        loader.id = 'fss-scroll-loader';
        
        if (total === 0) {
            loader.textContent = '❌ Keine Dateien gefunden…';
            grid.appendChild(loader);
            setBannerProgress(0, 0);
            return;
        }

        loader.textContent = '⏳ Scroll für mehr…';
        grid.appendChild(loader);

        function renderBatch(amount) {
            const end      = Math.min(rendered + amount, total);
            const fragment = document.createDocumentFragment();
            const tmp      = document.createElement('div');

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
                loader.textContent = `✅ Alle ${total} Dateien angezeigt`;
                loader.style.color = '#5865f2';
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
    // MAIN
    // ═══════════════════════════════════════════════════════════
    async function main() {
        if (!location.pathname.match(/^\/f\//)) return;

        let grid;
        try {
            grid = await waitForElement('#filesGrid');
        } catch (e) {
            console.error('[Filester Sort]', e);
            return;
        }

        try {
            const { items, fromCache } = await loadAllItems();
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