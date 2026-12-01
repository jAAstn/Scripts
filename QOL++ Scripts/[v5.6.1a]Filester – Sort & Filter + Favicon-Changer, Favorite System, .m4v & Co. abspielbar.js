// ==UserScript==
// @name         Filester – Sort & Filter + Favicon-Changer, Favorite System
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      5.6.1a
// @description  Lädt alle Seiten, cached via IndexedDB, sortierbar + Live Name-Filter. Integriert sich nativ ins Website-Design. Spielt .m4v & Co. über einen Video-Fallback ab.
// @include      *://filester.*/f/*
// @include      *://filester.*/manager*
// @include      *://filester.*/*
// @run-at       document-idle
// @tag          Eigene Scripts
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        unsafeWindow
// @icon         https://i.imgur.com/UHBpiNq.png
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
	// Cache-Version erhöhen, wenn sich das Seiten-Markup ändert (alte Einträge enthalten altes HTML!)
	const CACHE_VERSION = 'v2';
	const CACHE_KEY = CACHE_VERSION + ':' + location.origin + location.pathname;

	// Mehrere Selektor-Kandidaten, damit kleine Redesigns nicht alles brechen
	const GRID_SELECTORS = ['#filesGrid', '.files-list', '.files-grid', '[data-files-grid]', '[class*="files-grid"]', '[class*="file-list"]'];
	const ITEM_SELECTORS = ['.file-item', '.file-card', '[data-file-slug]', '[data-size][data-name]'];
	const ITEM_SELECTOR = ITEM_SELECTORS.join(', ');
	const BAR_SELECTORS = ['.filters-bar', '.folder-toolbar', '.folder-controls', '.filter-group', '.toolbar'];
	let scrollObserver = null;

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
    color: color-mix(in srgb, currentColor 50%, transparent);
    margin: 0;
    min-height: 20px;
}
#fss-outer-bar {
    width: 340px;
    height: 6px;
    background: color-mix(in srgb, currentColor 10%, transparent);
    border-radius: 4px;
    overflow: hidden;
}
#fss-inner-bar {
    height: 100%;
    width: 0%;
    background: currentColor;
    border-radius: 4px;
    transition: width 0.25s ease;
}
#fss-overlay-count {
    font-size: 13px;
    color: color-mix(in srgb, currentColor 70%, transparent);
}
#fss-refresh-btn {
    background: color-mix(in srgb, currentColor 8%, transparent);
    border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
    color: inherit;
    padding: 6px 16px;
    border-radius: 4px;
    cursor: pointer;
    font-family: inherit;
    font-size: 13px;
    margin-top: 6px;
    transition: background 0.15s;
}
#fss-refresh-btn:hover {
    background: color-mix(in srgb, currentColor 18%, transparent);
}

/* 2. Banner - Nativ in die Filters-Bar integriert */
#fss-banner {
    grid-column: 1 / -1;
    flex-basis: 100%;
    position: relative;
    z-index: 1;
    background: transparent;
    color: inherit;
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
    color: color-mix(in srgb, currentColor 50%, transparent);
    font-size: 12px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
}
#fss-banner-info {
    flex: 1;
    min-width: 200px;
    color: color-mix(in srgb, currentColor 80%, transparent);
    font-size: 13px;
}
#fss-banner-progress {
    color: color-mix(in srgb, currentColor 50%, transparent);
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
    background: color-mix(in srgb, currentColor 5%, transparent);
    border: 1px solid color-mix(in srgb, currentColor 20%, transparent);
    color: inherit;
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
    border-color: color-mix(in srgb, currentColor 40%, transparent);
    width: 200px;
}
#fss-search-input::placeholder {
    color: color-mix(in srgb, currentColor 30%, transparent);
}
#fss-search-clear {
    position: absolute;
    right: 8px;
    cursor: pointer;
    color: color-mix(in srgb, currentColor 35%, transparent);
    display: none;
    font-size: 16px;
    line-height: 1;
}
#fss-search-clear:hover {
    color: inherit;
}

/* 4. Buttons */
#fss-sort-buttons {
    display: flex;
    gap: 8px;
    align-items: center;
}
.fss-sort-btn,
#fss-cache-btn {
    background: color-mix(in srgb, currentColor 8%, transparent);
    border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
    color: inherit;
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
    background: color-mix(in srgb, currentColor 18%, transparent);
}
.fss-sort-btn.active {
    background: color-mix(in srgb, currentColor 8%, transparent);
    border-color: color-mix(in srgb, currentColor 50%, transparent);
}
button.fss-sort-btn.fss-fav-remove {
    z-index: 2147483647 !important;
}

/* 5. Infinite Scroll Loader */
#fss-scroll-loader {
    grid-column: 1 / -1;
    flex-basis: 100%;
    width: 100%;
    text-align: center;
    padding: 28px;
    color: color-mix(in srgb, currentColor 50%, transparent);
    font-family: inherit;
    font-size: 13px;
}

#filesGrid .download-btn,
.files-list .download-btn,
.files-grid .download-btn {
    display: none !important;
}

/* Testing wegen neuen eingebauter suchleiste neben meinem script*/
/* Feste Kartenhöhen entfernt: das neue Design bestimmt die Höhe selbst */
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
    border: 1px solid color-mix(in srgb, currentColor 18%, transparent);
    background: color-mix(in srgb, currentColor 8%, transparent);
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
    border: 1px solid color-mix(in srgb, currentColor 12%, transparent);
    border-radius: 8px;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.6);
    display: flex;
    flex-direction: column;
    color: #fff;
}
#fss-fav-panel-header {
    padding: 12px 16px;
    border-bottom: 1px solid color-mix(in srgb, currentColor 10%, transparent);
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
/* ▶▶▶ GEÄNDERT: größerer Klickbereich für jede Favoriten-Zeile ◀◀◀ */
.fss-fav-item {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 12px;
    align-items: center;
    background: color-mix(in srgb, currentColor 5%, transparent);
    padding: 3px 5px 3px 5px;
    min-height: auto;
    border-radius: 8px;
    cursor: pointer;
    border: 1px solid transparent;              /* kein Layout-Sprung beim Hover */
    transition: background 0.15s, border-color 0.15s;
    position: relative;
    z-index: 2147483647;
}
.fss-fav-item:hover {
    background: color-mix(in srgb, currentColor 15%, transparent);      /* die GANZE Zeile leuchtet auf */
    border-color: color-mix(in srgb, currentColor 30%, transparent);
}
.fss-fav-item a {
    color: #fff;
    text-decoration: none;
    font-weight: 600;
    font-size: 14px;
    display: block;
    pointer-events: auto;                        /* Titel ist kein eigenes Klickziel mehr */
}
.fss-fav-item .fss-fav-remove {
    min-width: 100px;
    padding: 10px 16px;
    font-size: 13px;
    cursor: pointer;
}
.fss-fav-meta {
    color: color-mix(in srgb, currentColor 45%, transparent);
    font-size: 11px;
    margin-top: 2px;
}
.fss-fav-empty {
    color: color-mix(in srgb, currentColor 50%, transparent);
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
/* Favorites im Header (neues Tailwind-Header-Layout: rechter Button-Container) */
header #fss-fav-group {
    display: inline-flex;
    align-items: center;
    flex-shrink: 0;
    margin: 0 4px 0 0 !important;
    padding: 0;
}
header #fss-fav-btn {
    margin: 0;
    height: 32px;
    border: 0;
    font-family: inherit;
    font-weight: 700;
    font-size: 12px;
    line-height: 1;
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

	function findGrid(root) {
		const scope = root || document;
		for (const sel of GRID_SELECTORS) {
			const el = scope.querySelector(sel);
			if (el && (el.querySelector(ITEM_SELECTOR) || sel === '#filesGrid')) return el;
		}
		// Fallback: gemeinsamer Elternknoten der ersten Datei-Elemente
		const first = scope.querySelector(ITEM_SELECTOR);
		return first ? first.parentElement : null;
	}

	function findBar() {
		for (const sel of BAR_SELECTORS) {
			const el = document.querySelector(sel);
			if (el) return el.matches('.filter-group') ? el.parentElement : el;
		}
		return null;
	}

	function waitForItems(timeout = 8000) {
		return new Promise(resolve => {
			const has = () => document.querySelector(ITEM_SELECTOR);
			if (has()) return resolve(true);
			const obs = new MutationObserver(() => {
				if (has()) { obs.disconnect(); clearTimeout(tid); resolve(true); }
			});
			obs.observe(document.body, { childList: true, subtree: true });
			const tid = setTimeout(() => { obs.disconnect(); resolve(false); }, timeout);
		});
	}

	function readItemMeta(n) {
		const d = n.dataset;
		const text = sel => n.querySelector(sel)?.textContent?.trim() || '';
		const name = d.name || d.fileName || d.filename || d.title || text('.file-name, .name, [class*="file-name"], [class*="title"]');
		const sizeRaw = d.size ?? d.fileSize ?? d.bytes ?? '';
		const date = d.date || d.fileDate || d.created || d.createdAt || n.querySelector('time')?.getAttribute('datetime') || '';
		return { name, size: Number(sizeRaw) || 0, date };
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
		scope.querySelectorAll(ITEM_SELECTOR).forEach(node => {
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

		const filtersBar = findBar();
		const gridEl = findGrid();
		if (filtersBar) {
			filtersBar.appendChild(el);
		} else if (gridEl?.parentNode) {
			gridEl.parentNode.insertBefore(el, gridEl);
		} else {
			// Letzter Ausweg: oben auf der Seite einblenden, damit die UI nie komplett fehlt
			document.body.insertBefore(el, document.body.firstChild);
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
		|| document.querySelector('.folder-title, [class*="folder-name"], [class*="folder-title"]')?.textContent?.trim()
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
		const gridEl = findGrid(doc);
		const scope = gridEl || doc;
		const nodes = scope.querySelectorAll(ITEM_SELECTOR);
		const out = [];
		nodes.forEach(n => {
			// Verschachtelte Treffer (z. B. Kind-Element mit data-file-slug) überspringen
			if (n.parentElement?.closest(ITEM_SELECTOR)) return;
			const meta = readItemMeta(n);
			if (!meta.name && !meta.size && !getFileHref(n)) return;
			n.querySelector('.download-btn')?.remove();
			if (n.tagName !== 'A') {
				const href = getFileHref(n);
				if (href) n.setAttribute('data-href', href);
			}
			out.push({
				outerHTML: n.outerHTML,
				href: n.getAttribute('href') || n.getAttribute('data-href') || '',
				size: meta.size,
				date: meta.date,
				name: meta.name,
				dateObj: new Date(meta.date || ''),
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
		const grid = findGrid(doc) || doc.getElementById('filesGrid');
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
		const grid = findGrid() || document.getElementById('filesGrid');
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

		// IntersectionObserver funktioniert auch, wenn das neue Design in einem
		// eigenen Scroll-Container scrollt (window.onscroll würde dann nie feuern)
		if (scrollObserver) scrollObserver.disconnect();
		window.onscroll = null;
		scrollObserver = new IntersectionObserver(entries => {
			if (entries.some(e => e.isIntersecting) && rendered < total) {
				renderBatch(BATCH_SIZE);
				// Loader steht nach dem Batch evtl. noch im Sichtfeld -> erneut prüfen
				scrollObserver.unobserve(loader);
				if (rendered < total) scrollObserver.observe(loader);
			}
		}, { rootMargin: '1200px 0px' });

		renderBatch(BATCH_SIZE);
		scrollObserver.observe(loader);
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
                <div class="fss-fav-item" data-url="${escapeHtml(item.url)}">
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

			// ▶▶▶ GEÄNDERT: ganze Zeile klickbar – öffnet den Favoriten ◀◀◀
			// Ganze Zeile als Klickbereich – öffnet den Favoriten
			listEl.querySelectorAll('.fss-fav-item').forEach(row => {
				row.addEventListener('click', (e) => {
					// Klicks auf Löschen-Button nicht abfangen
					if (e.target.closest('.fss-fav-remove')) return;
					window.open(row.dataset.url, '_blank', 'noopener');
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
	function findHeaderRightContainer(header) {
		// 1) Container, der Glocke bzw. Account-Menü enthält (eingeloggt)
		const anchor = header.querySelector('#notifBell') || header.querySelector('details');
		if (anchor?.parentElement && anchor.parentElement !== header) return anchor.parentElement;

		// 2) Container mit den Tailwind-Klassen "flex items-center gap-1"
		const byClass = header.querySelector('div.flex.items-center.gap-1');
		if (byClass) return byClass;

		// 3) Letztes Kind der inneren Header-Zeile (z. B. ausgeloggt: Login-Links)
		const row = header.firstElementChild;
		const last = row?.lastElementChild;
		if (last && last.tagName === 'DIV') return last;

		return null;
	}

	function injectHeaderFavorites() {
		if (document.getElementById('fss-fav-group')) return true;

		const header = document.querySelector('header');
		if (!header) return false;

		const group = document.createElement('div');
		group.id = 'fss-fav-group';
		group.innerHTML = `<button id="fss-fav-btn" class="fss-fav-btn" type="button">Favorites</button>`;

		const right = findHeaderRightContainer(header);
		if (right) {
			// ganz links im rechten Button-Container, direkt vor der Glocke
			right.insertBefore(group, right.firstChild);
		} else {
			// Altes Layout: Button in den h1 hängen; sonst ans Ende der Header-Zeile
			const h1 = header.querySelector('h1');
			(h1 || header.firstElementChild || header).appendChild(group);
		}

		group.querySelector('#fss-fav-btn').addEventListener('click', openFavoritesPanel);
		return true;
	}

	// Header zuverlässig bestücken, auch wenn er erst später gerendert/ersetzt wird
	function ensureHeaderFavorites() {
		injectHeaderFavorites();
		let pending = false;
		const obs = new MutationObserver(() => {
			if (pending || document.getElementById('fss-fav-group')) return;
			pending = true;
			requestAnimationFrame(() => {
				pending = false;
				injectHeaderFavorites();
			});
		});
		obs.observe(document.body, { childList: true, subtree: true });
	}

	// ═══════════════════════════════════════════════════════════
	// MEDIA-FALLBACK (.m4v & Co.) – /d/-Seiten
	// ═══════════════════════════════════════════════════════════
	// Die Seite legt window.loadVideo nur für mp4|webm|mov|avi|mkv an.
	// Bei anderen Video-Endungen (z. B. .m4v) fehlt die Funktion und der
	// Player wirft "window.loadVideo is not a function". Hier wird sie
	// bei Bedarf nachgeliefert – inkl. Token-Fetch, CDN-Wahl und Plyr-Init.
	const MEDIA_FALLBACK_CDNS = [
		'https://cn1.filester.me',
		'https://p1.filester.me',
		'https://rs2.filester.me'
	];

	// Zusätzliche Endungen, die die Seite selbst nicht erkennt
	// (Seite erkennt nur: mp4|webm|mov|avi|mkv)
	const MEDIA_EXTRA_EXT = /\.(m4v|ogv|ogm|3gp|3g2|ts|mts|m2ts|mpg|mpeg|flv|wmv|f4v)$/i;

	const mediaLog = (...a) => console.log('[Filester m4v-Fix]', ...a);

	// Das Hauptskript läuft wegen der GM_*-Grants in einer Sandbox: `window`
	// ist dort nicht das echte Seiten-window. loadVideo & Co. müssen auf
	// unsafeWindow gesetzt werden, sonst sieht die Seite sie nicht.
	const pageWindow = (typeof unsafeWindow !== 'undefined') ? unsafeWindow : window;

	function mediaSlug() {
		const parts = location.pathname.split('/').filter(Boolean);
		return parts[parts.length - 1];
	}

	function mediaCdn() {
		try {
			const o = sessionStorage.getItem('adminCdnOverride');
			if (o) return o;
		} catch (_) {}
		return MEDIA_FALLBACK_CDNS[Math.floor(Math.random() * MEDIA_FALLBACK_CDNS.length)];
	}

	async function mediaFetchViewToken() {
		const res = await fetch(`${location.origin}/v2/api/public/view`, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify({ file_slug: mediaSlug() })
		});
		if (!res.ok) throw new Error((await res.text()) || `HTTP ${res.status}`);
		return res.json();
	}

	function mediaBuildUrl(t) {
		const base = t && t.server ? t.server : mediaCdn();
		return `${base}/v2/${t.file}?token=${encodeURIComponent(t.token)}`;
	}

	function mediaShowError(container, msg) {
		container.innerHTML = `
            <div class="media-error" style="display:flex;flex-direction:column;align-items:center;justify-content:center;padding:3rem;color:#999;min-height:100px">
                <div style="font-size:3rem;margin-bottom:1rem;opacity:.5">⚠️</div>
                <div style="text-align:center">${msg}</div>
            </div>`;
	}

	function mediaEnsureVideoElement(overlay) {
		let video = document.getElementById('videoPlayer');
		if (video) return video;

		// Falls die Seite kein <video> mitgeliefert hat: selbst eins anlegen
		const parent = overlay ? overlay.parentElement : document.querySelector('.media-container');
		if (!parent) return null;
		video = document.createElement('video');
		video.id = 'videoPlayer';
		video.setAttribute('playsinline', '');
		video.controls = true;
		video.style.cssText = 'width:100%;height:auto;min-height:400px;background:#000';
		parent.appendChild(video);
		return video;
	}

	async function mediaLoadVideoFallback() {
		const overlay = document.getElementById('videoPlayOverlay');
		if (overlay) overlay.style.display = 'none';

		const video = mediaEnsureVideoElement(overlay);
		if (!video) {
			console.error('[Filester m4v-Fix] Kein <video>-Element / Container gefunden');
			return;
		}
		const container = video.closest('.media-container') || video.parentElement;

		try {
			const tokenData = await mediaFetchViewToken();
			const url = mediaBuildUrl(tokenData);
			mediaLog('Stream-URL:', url);

			video.querySelectorAll('source').forEach(s => s.remove());
			video.src = url;
			video.load();

			video.addEventListener('error', () => {
				const e = video.error;
				console.error('[Filester m4v-Fix] Video-Fehler:', e && e.code, e && e.message);
				if (e && e.code === 4) {
					mediaShowError(container, 'Der Browser kann dieses Format/diesen Codec nicht abspielen.<br>Bitte herunterladen.');
				}
			}, { once: true });

			let player = null;
			try {
				if (typeof pageWindow.Plyr !== 'undefined') {
					const opts = {
						controls: ['play-large', 'play', 'progress', 'current-time', 'duration',
								   'mute', 'volume', 'settings', 'pip', 'fullscreen'],
						settings: ['captions', 'quality', 'speed', 'loop'],
						speed: { selected: 1, options: [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2] },
						keyboard: { focused: true, global: true },
						tooltips: { controls: true, seek: true },
						fullscreen: { enabled: true, fallback: true, iosNative: true },
						storage: { enabled: true, key: 'plyr' },
						playsinline: true,
						clickToPlay: true,
						hideControls: true,
						resetOnEnd: false
					};
					if (pageWindow.filePreviewVtt) {
						opts.previewThumbnails = { enabled: true, src: pageWindow.filePreviewVtt };
					}
					player = new pageWindow.Plyr(video, opts);
					pageWindow.videoPlayer = player;
					player.on('error', e => console.error('[Filester m4v-Fix] Plyr-Fehler:', e));
					player.play().catch(() => {});
				}
			} catch (e) {
				// Plyr aus der Seiten-Welt ist nicht immer konstruierbar -> native Controls
				console.warn('[Filester m4v-Fix] Plyr nicht nutzbar, nutze native Controls:', e);
				player = null;
			}
			if (!player) {
				video.controls = true;
				video.play().catch(() => {});
			}
		} catch (err) {
			console.error('[Filester m4v-Fix] Setup fehlgeschlagen:', err);
			mediaShowError(container, 'Unable to load video');
		}
	}

	// Manche Manager kapseln das Seiten-window so stark, dass eine Zuweisung
	// an unsafeWindow die Seite nicht erreicht. Diese Mini-Brücke läuft im
	// Seitenkontext und stößt den Fallback per DOM-Event an (Events teilen
	// sich beide Welten). Wird das Inline-Script blockiert, greift weiterhin
	// window.loadVideo aus der unsafeWindow-Zuweisung.
	function installMediaBridge() {
		if (document.getElementById('fss-media-bridge')) return;
		document.addEventListener('fss-media-fallback', () => mediaLoadVideoFallback());

		const script = document.createElement('script');
		script.id = 'fss-media-bridge';
		script.textContent = `(function () {
			window.loadVideo = function () {
				document.dispatchEvent(new CustomEvent('fss-media-fallback'));
			};
		})();`;
		(document.head || document.documentElement).appendChild(script);
		script.remove();
	}

	// ═══════════════════════════════════════════════════════════
	// DOWNLOAD-BUTTON: Dateigröße aus .text-sm.text-muted.mt-1 anzeigen
	// ═══════════════════════════════════════════════════════════
	function getDetailFileSize() {
		const el = document.querySelector('.text-sm.text-muted.mt-1');
		const text = el ? el.textContent.trim() : '';
		return text || null;
	}

	function enhanceDownloadButton() {
		const btn = document.getElementById('downloadButton');
		if (!btn) return false;
		const size = getDetailFileSize();
		if (!size) return false;

		let sizeEl = btn.querySelector('.fss-dl-size');
		if (!sizeEl) {
			sizeEl = document.createElement('span');
			sizeEl.className = 'fss-dl-size';
			sizeEl.style.cssText = 'opacity:.8;font-weight:500';
			btn.appendChild(sizeEl);
		}
		if (sizeEl.textContent !== size) sizeEl.textContent = size;
		return true;
	}

	function initDownloadSize() {
		enhanceDownloadButton();

		// Seite kann den Button später neu rendern -> dranbleiben
		let pending = false;
		const obs = new MutationObserver(() => {
			if (pending) return;
			pending = true;
			requestAnimationFrame(() => {
				pending = false;
				enhanceDownloadButton();
			});
		});
		obs.observe(document.body, { childList: true, subtree: true });
	}

	function initMediaFallback() {
		// Nur Datei-Detailseiten (/d/...) haben den Video-Player
		if (!/^\/d\//.test(location.pathname)) return;

		initDownloadSize();

		if (pageWindow.fileName && MEDIA_EXTRA_EXT.test(pageWindow.fileName)) {
			mediaLog('Erweiterte Dateiendung erkannt:', pageWindow.fileName);
		}

		const tryInstall = () => {
			// Seite hat es selbst definiert (mp4, webm, ...) -> nichts anfassen
			if (typeof pageWindow.loadVideo === 'function') {
				mediaLog('window.loadVideo existiert bereits – nichts zu tun');
				return true;
			}

			// Kein Video-Overlay auf dieser Datei-Seite (Bild, Audio, ...)
			if (!document.getElementById('videoPlayOverlay')) return false;

			pageWindow.loadVideo = mediaLoadVideoFallback;
			installMediaBridge();
			mediaLog('window.loadVideo ergänzt (Dateiname:', pageWindow.fileName || '?', ', Typ:', pageWindow.fileType || '?', ')');
			return true;
		};

		if (tryInstall()) return;

		// Overlay/Player wird ggf. erst später gerendert -> kurz beobachten
		let pending = false;
		const obs = new MutationObserver(() => {
			if (pending) return;
			pending = true;
			requestAnimationFrame(() => {
				pending = false;
				if (tryInstall()) obs.disconnect();
			});
		});
		obs.observe(document.body, { childList: true, subtree: true });
		setTimeout(() => obs.disconnect(), 15000);
	}

	// ═══════════════════════════════════════════════════════════
	// MAIN
	// ══════════════════════════════════════════════════════════
	async function main() {
		const isFolderPage = /^\/f\//.test(location.pathname);
		const isManagerPage = /^\/manager(?:\/|$)/.test(location.pathname);

		// Die Manager-Ansicht nutzt .files-grid und file-card-Elemente.
		if (isManagerPage) {
			ensureHeaderFavorites();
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
			ensureHeaderFavorites();
			return;
		}

		let grid;
		try {
			await waitForElement(GRID_SELECTORS.join(', ') + ', ' + ITEM_SELECTOR);
			await waitForItems();   // Seite rendert Karten evtl. erst per JS nach
			grid = findGrid();
			if (!grid) throw new Error('Kein Datei-Grid gefunden – Selektoren prüfen');
			console.info('[Filester Sort] Grid:', grid, '| Items:', grid.querySelectorAll(ITEM_SELECTOR).length);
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

			if (!items.length) {
				console.warn('[Filester Sort] 0 Dateien erkannt – Markup passt nicht zu ITEM_SELECTORS/readItemMeta. Grid-HTML:', grid.outerHTML.slice(0, 1500));
				await clearCache(CACHE_KEY);
				return;   // Seite unangetastet lassen statt das Grid zu leeren
			}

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

	// Video-Fallback unabhängig vom Grid-Init starten
	if (document.body) {
		initMediaFallback();
	} else {
		document.addEventListener('DOMContentLoaded', initMediaFallback, { once: true });
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', main);
	} else {
		main();
	}

})();