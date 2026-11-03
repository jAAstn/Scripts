// ==UserScript==
// @name         SimpCity Gallery View Toggle
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2.3.1
// @description  Adds a toggle button to switch SimpCity thread listings between row view and image gallery/grid view, with an in-page settings editor, 1:1 lightbox pop-up, sticky thread collapse, thread hiding, and dynamic page width.
// @match        https://simpcity.cr/*
// @exclude      https://simpcity.cr/threads/*
// @icon         https://simpcity.cr/data/assets/logo/favicon.png
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @run-at       document-body
// @tag          Eigene Scripts
// ==/UserScript==
// @downloadURL https://update.greasyfork.org/scripts/603412/SimpCity%20Gallery%20View%20Toggle.user.js
// @updateURL https://update.greasyfork.org/scripts/603412/SimpCity%20Gallery%20View%20Toggle.meta.js

(function () {
	'use strict';

	const STORAGE_MODE_KEY = 'sc-gallery-mode';
	const STORAGE_SETTINGS_KEY = 'sc-gallery-settings';
	const STORAGE_STICKY_COLLAPSED_KEY = 'sc-sticky-collapsed';
	const STORAGE_HIDDEN_THREADS_KEY = 'sc-hidden-threads'; // { id: { id, title } }

	const DEFAULT_SETTINGS = {
		GALLERY_COLUMNS: 5,
		ASSUMED_CONTAINER_WIDTH: 1920,
		GRID_GAP_PX: 5,
		DEFAULT_MODE: 'row',
		FORCE_LATEST_URL: true,
	};

	const PLACEHOLDER_IMG =
		  'data:image/svg+xml;utf8,' +
		  encodeURIComponent(
			  '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="300">' +
			  '<rect width="100%" height="100%" fill="#000"/>' +
			  '<text x="50%" y="50%" fill="#444" font-size="14" font-family="sans-serif" ' +
			  'text-anchor="middle" dominant-baseline="middle">No Thumbnail</text></svg>'
		  );

	// ---------------------------------------------------------------------
	// Storage Helpers
	// ---------------------------------------------------------------------
	function gmGet(key, fallback) {
		try {
			if (typeof GM_getValue === 'function') {
				const val = GM_getValue(key, fallback);
				return val === undefined ? fallback : val;
			}
		} catch (e) {}
		return fallback;
	}

	function gmSet(key, value) {
		try {
			if (typeof GM_setValue === 'function') {
				GM_setValue(key, value);
			}
		} catch (e) {}
	}

	function loadSettings() {
		let stored = {};
		try {
			const raw = gmGet(STORAGE_SETTINGS_KEY, null);
			if (raw) stored = JSON.parse(raw);
		} catch (e) {
			stored = {};
		}
		return Object.assign({}, DEFAULT_SETTINGS, stored);
	}

	function saveSettings(settings) {
		gmSet(STORAGE_SETTINGS_KEY, JSON.stringify(settings));
	}

	let CONFIG = loadSettings();

	// Hidden Threads Management
	function getHiddenThreadsMap() {
		try {
			const raw = gmGet(STORAGE_HIDDEN_THREADS_KEY, '{}');
			return JSON.parse(raw) || {};
		} catch (e) {
			return {};
		}
	}

	function saveHiddenThreadsMap(map) {
		gmSet(STORAGE_HIDDEN_THREADS_KEY, JSON.stringify(map));
	}

	let hiddenThreadsMap = getHiddenThreadsMap();

	function applyCssVars(cfg) {
		const root = document.documentElement.style;
		root.setProperty('--sc-gallery-columns', cfg.GALLERY_COLUMNS);
		root.setProperty('--sc-gallery-gap', cfg.GRID_GAP_PX + 'px');
		root.setProperty('--sc-container-width', cfg.ASSUMED_CONTAINER_WIDTH + 'px');
	}

	// ---------------------------------------------------------------------
	// CSS Styles
	// ---------------------------------------------------------------------
	const style = document.createElement('style');
	style.textContent = `
    /* Container and page expansion */
    html.sc-gallery-active .p-body-inner,
    html.sc-gallery-active .p-body-main,
    html.sc-gallery-active .p-body-content,
    html.sc-gallery-active .pageContent {
      max-width: var(--sc-container-width, 1500px) !important;
      width: 100% !important;
      box-sizing: border-box !important;
    }

    .sc-btn-row {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-left: 8px;
      vertical-align: middle;
    }
    .sc-gallery-toggle-btn,
    .sc-gallery-settings-btn {
      background: #2b6cb0;
      color: #fff;
      border: 1px solid rgba(255,255,255,0.15);
      border-radius: 4px;
      padding: 5px 11px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.15s ease;
      white-space: nowrap;
      line-height: 1.4;
      display: inline-flex;
      align-items: center;
    }
    .sc-gallery-toggle-btn:hover,
    .sc-gallery-settings-btn:hover {
      background: #1f5083;
    }
    .sc-btn-row--floating {
      position: fixed;
      bottom: 24px;
      right: 24px;
      z-index: 9999;
    }
    .sc-btn-row--floating .sc-gallery-toggle-btn,
    .sc-btn-row--floating .sc-gallery-settings-btn {
      border-radius: 999px;
      padding: 10px 16px;
      box-shadow: 0 4px 14px rgba(0,0,0,0.5);
    }

    /* Buttons inline inside the pagination bar (Watched Threads etc.) */
    .sc-btn-row--pagenav {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      margin-left: 0px;
      vertical-align: middle;
      float: none;
    }
.sc-btn-row--pagenav .sc-gallery-toggle-btn,
.sc-btn-row--pagenav .sc-gallery-settings-btn {
    background: #262626;
    color: #e6e6e6;
    border: 0px solid rgba(255,255,255,0.2);
    border-radius: 0px;
    padding: 6px 12px;
    font-size: 14px;
    font-weight: 500;
    height: 29px;
    box-sizing: border-box;
    top: -1px;
    position: relative;
    right: 0px;
}
    .sc-btn-row--pagenav .sc-gallery-toggle-btn:hover,
    .sc-btn-row--pagenav .sc-gallery-settings-btn:hover {
      background: #3a3a40;
    }
    .sc-btn-row--pagenav .sc-gallery-settings-btn {
      padding: 6px 10px;
	  right: 2px;
    }

    /* Fixed Column Grid */
    .sc-gallery-grid {
      display: grid !important;
      grid-template-columns: repeat(var(--sc-gallery-columns, 6), minmax(0, 1fr)) !important;
      gap: var(--sc-gallery-gap, 14px) !important;
      padding: 5px !important;
    }
    .sc-gallery-grid .structItem {
      display: flex !important;
      flex-direction: column !important;
      border: 1px solid rgba(255,255,255,0.08) !important;
      border-radius: 8px !important;
      overflow: hidden !important;
      background: rgba(255,255,255,0.02) !important;
      transition: transform 0.15s ease, box-shadow 0.15s ease !important;
      margin: 0 !important;
      min-width: 0 !important;
      width: 100% !important;
      box-sizing: border-box !important;
    }
    .sc-gallery-grid .structItem.sc-thread-hidden {
      display: none !important;
    }
    // .sc-gallery-grid .structItem:hover {
    //   transform: translateY(-3px);
    //   box-shadow: 0 6px 18px rgba(0,0,0,0.4);
    // }
    .sc-gallery-grid .structItem-cell--icon,
    .sc-gallery-grid .structItem-cell--iconEnd,
    .sc-gallery-grid .structItem-cell--latest {
      display: none !important;
    }
    .sc-gallery-grid .structItem-cell--main {
      display: flex !important;
      flex-direction: column !important;
      width: 100% !important;
      padding: 0 !important;
      flex: 1 1 auto !important;
      min-width: 0 !important;
    }

    /* 1:1 Aspect Ratio Letterbox Black Background Container */
    .sc-gallery-thumb-wrap {
      width: 100%;
      aspect-ratio: 1 / 1 !important;
      overflow: hidden;
      background: #000000 !important;
      display: flex;
      align-items: center;
      justify-content: center;
      position: relative;
      cursor: pointer;
    }
    .sc-gallery-thumb-wrap img {
      max-width: 100%;
      max-height: 100%;
      width: 100%;
      height: 100%;
      object-fit: contain !important;
      display: block;
      transition: transform 0.2s ease;
      background: transparent;
    }
    .sc-gallery-grid .structItem:hover .sc-gallery-thumb-wrap img {
      // transform: scale(1.02);
    }

    .sc-gallery-grid .structItem-title {
      padding: 8px 10px 4px !important;
      font-size: 13px !important;
      line-height: 1.35 !important;
      display: block !important;
      overflow: hidden;
      text-overflow: ellipsis;
      word-break: break-word;
    }
    .sc-gallery-grid .structItem-minor {
      padding: 0 10px 6px !important;
      font-size: 11px !important;
      opacity: 0.75;
    }
    .sc-gallery-grid .structItem-parts {
      display: flex;
      flex-wrap: wrap;
      gap: 4px 6px;
    }
    .sc-gallery-grid .structItem-pageJump {
      display: none !important;
    }

    /* Replies - Crimson Hide Button - Views Layout */
    .sc-gallery-grid .structItem-cell--meta {
      padding: 6px 10px 10px !important;
      display: flex !important;
      flex-wrap: nowrap !important;
      justify-content: space-between !important;
      align-items: center !important;
      font-size: 11px !important;
      opacity: 0.85;
      border: none !important;
      margin-top: auto !important;
      width: 100% !important;
      box-sizing: border-box !important;
    }
    .sc-gallery-grid .structItem-cell--meta dl.pairs {
      display: inline-flex !important;
      align-items: center !important;
      gap: 4px !important;
      margin: 0 !important;
      white-space: nowrap !important;
      flex-shrink: 0 !important;
    }
    .sc-gallery-grid .structItem-cell--meta dl dt,
    .sc-gallery-grid .structItem-cell--meta dl dd {
      margin: 0 !important;
      padding: 0 !important;
      display: inline !important;
    }

    /* Crimson Red Card Hide Button */
    .sc-card-hide-btn {
      background: #DC143C !important;
      color: #ffffff !important;
      border: 1px solid rgba(0, 0, 0, 0.2) !important;
      border-radius: 4px !important;
      padding: 2px 7px !important;
      font-size: 10px !important;
      font-weight: bold !important;
      cursor: pointer !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      gap: 3px !important;
      line-height: 1 !important;
      white-space: nowrap !important;
      margin: 0 auto !important;
      box-shadow: 0 1px 3px rgba(0,0,0,0.3) !important;
      transition: background 0.15s ease, transform 0.1s ease !important;
      height: 20px !important;
      box-sizing: border-box !important;
    }
    .sc-card-hide-btn:hover {
      background: #B01030 !important;
      transform: scale(1.08) !important;
    }

    /* Sticky Threads Collapse / Expand Button */
    .sc-sticky-toggle-bar {
      margin: 10px 0 6px 0;
      display: flex;
      align-items: center;
    }
    .sc-sticky-toggle-btn {
      background: rgba(255,255,255,0.08);
      color: #cbd5e0;
      border: 1px solid rgba(255,255,255,0.15);
      border-radius: 4px;
      padding: 4px 10px;
      font-size: 11px;
      font-weight: bold;
      cursor: pointer;
      transition: all 0.2s ease;
      display: inline-flex;
      align-items: center;
      gap: 5px;
    }
    .sc-sticky-toggle-btn:hover {
      background: rgba(255,255,255,0.18);
      color: #fff;
    }
    .sc-sticky-collapsed {
      display: none !important;
    }

    /* 1:1 Image Pop-up Lightbox Modal */
    #sc-image-lightbox {
      position: fixed;
      inset: 0;
      background: rgba(0, 0, 0, 0.88);
      backdrop-filter: blur(4px);
      z-index: 999999;
      display: none;
      align-items: center;
      justify-content: center;
      cursor: none;
      user-select: none;
	  pointer-events: none;
    }
    #sc-image-lightbox.active {
      display: flex !important;
    }
    #sc-lightbox-img {
      max-width: 95vw;
      max-height: 95vh;
      width: auto;
      height: auto;
      object-fit: contain;
      box-shadow: 0 10px 40px rgba(0,0,0,0.8);
      border-radius: 4px;
      cursor: default;
      background: transparent !important;
    }

    /* Settings & Hidden Threads Modals */
    .sc-settings-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,0.65);
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Arial, sans-serif;
    }
    .sc-settings-modal {
      background: #1e1e21;
      color: #eee;
      width: 400px;
      max-width: 92vw;
      border-radius: 10px;
      padding: 20px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.6);
      border: 1px solid rgba(255,255,255,0.1);
    }
    .sc-settings-modal h2 { margin: 0 0 14px; font-size: 16px; color: #63b3ed; }
    .sc-settings-field { margin-bottom: 13px; }
    .sc-settings-field label { display: block; font-size: 12px; opacity: 0.85; margin-bottom: 4px; }
    .sc-settings-field input[type="number"] {
      width: 100%; box-sizing: border-box; background: #2b2b30; border: 1px solid rgba(255,255,255,0.15);
      color: #eee; border-radius: 5px; padding: 6px 8px; font-size: 13px;
    }
    .sc-settings-field input:focus { outline: none; border-color: #3182ce; }
    .sc-settings-radio-row, .sc-settings-checkbox-row {
      display: flex; align-items: center; gap: 12px; font-size: 13px; cursor: pointer;
    }
    .sc-settings-hint { font-size: 11px; opacity: 0.55; margin-top: 3px; }
    .sc-settings-actions { display: flex; justify-content: flex-end; align-items: center; margin-top: 16px; gap: 8px; }
    .sc-settings-btn { border: none; border-radius: 5px; padding: 6px 12px; font-size: 12px; font-weight: 600; cursor: pointer; }
    .sc-settings-btn--save { background: #3182ce; color: #fff; }
    .sc-settings-btn--save:hover { background: #2b6cb0; }
    .sc-settings-btn--cancel { background: transparent; color: #ccc; border: 1px solid rgba(255,255,255,0.2); }
    .sc-settings-btn--reset { background: transparent; color: #e53e3e; text-decoration: underline; margin-right: auto; padding: 6px 0; }

    .sc-settings-btn--hidden-list {
      background: #DC143C;
      color: #fff;
      border: 1px solid rgba(0,0,0,0.2);
      border-radius: 5px;
      padding: 6px 10px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 5px;
      margin-top: 6px;
    }
    .sc-settings-btn--hidden-list:hover { background: #B01030; }

    /* Hidden Threads List Modal */
    .sc-hidden-list-modal {
      width: 480px;
      max-width: 94vw;
      max-height: 80vh;
      display: flex;
      flex-direction: column;
    }
    .sc-hidden-list-content {
      overflow-y: auto;
      margin: 12px 0;
      max-height: 55vh;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 6px;
      padding: 6px;
      background: #141416;
    }
    .sc-hidden-list-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 7px 10px;
      border-bottom: 1px solid rgba(255,255,255,0.05);
      font-size: 12px;
      gap: 8px;
    }
    .sc-hidden-list-item:last-child { border-bottom: none; }
    .sc-hidden-item-title {
      flex: 1;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      color: #ddd;
    }
    .sc-unhide-btn {
      background: rgba(220, 20, 60, 0.2);
      color: #ff6b81;
      border: 1px solid rgba(220, 20, 60, 0.4);
      border-radius: 4px;
      width: 24px;
      height: 24px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 12px;
      font-weight: bold;
      transition: all 0.15s ease;
      flex-shrink: 0;
    }
    .sc-unhide-btn:hover {
      background: #DC143C;
      color: #fff;
    }
  `;
	document.head.appendChild(style);

	// ---------------------------------------------------------------------
	// Lightbox Pop-up Initialization (1:1 Ratio)
	// ---------------------------------------------------------------------
	const lightbox = document.createElement('div');
	lightbox.id = 'sc-image-lightbox';
	const lightboxImg = document.createElement('img');
	lightboxImg.id = 'sc-lightbox-img';
	lightbox.appendChild(lightboxImg);
	document.body.appendChild(lightbox);

	function openLightbox(url) {
		if (!url) return;
		lightboxImg.src = url;
		lightbox.classList.add('active');
	}

	function closeLightbox() {
		lightbox.classList.remove('active');
		lightboxImg.src = '';
	}

	lightbox.addEventListener('click', (e) => {
		if (e.target !== lightboxImg) {
			closeLightbox();
		}
	});

	window.addEventListener('keydown', (e) => {
		if (e.key === 'Escape' && lightbox.classList.contains('active')) {
			closeLightbox();
		}
	});

	// ---------------------------------------------------------------------
	// DOM & Image & Hide Operations
	// ---------------------------------------------------------------------
	function getThreadItems() {
		return Array.from(document.querySelectorAll('.structItem--thread')).filter((el) =>
																				   el.querySelector('.structItem-title a[href*="/threads/"]')
																				  );
	}

	// Extract Thread ID
	function getThreadId(item) {
		const titleLink = item.querySelector('.structItem-title a[data-tp-primary="on"], .structItem-title a[href*="/threads/"]:not(.labelLink)');
		if (titleLink) {
			const href = titleLink.getAttribute('href') || '';
			const match = href.match(/\/threads\/[^\/]*\.(\d+)/);
			if (match && match[1]) return match[1];
		}
		const classList = Array.from(item.classList);
		for (const c of classList) {
			const match = c.match(/js-threadListItem-(\d+)/);
			if (match && match[1]) return match[1];
		}
		return null;
	}

	// Extract Thread Title (Prefix Label + Actual Title)
	function getThreadTitle(item) {
		const titleCell = item.querySelector('.structItem-title');
		if (!titleCell) return 'Unknown Title';

		// 1. Prefix Label if exists (e.g., [3D], [Discussion])
		const labelEl = titleCell.querySelector('.labelLink, .label');
		const labelText = labelEl ? labelEl.textContent.trim() : '';

		// 2. Primary Thread Link
		const threadLink =
			  titleCell.querySelector('a[data-tp-primary="on"]') ||
			  titleCell.querySelector('a[href*="/threads/"]:not(.labelLink)') ||
			  titleCell.querySelector('a:last-of-type');

		let threadText = threadLink ? threadLink.textContent.trim() : '';

		// Fallback: Clone node and strip tags
		if (!threadText) {
			const clone = titleCell.cloneNode(true);
			clone.querySelectorAll('.labelLink, .label, .structItem-pageJump').forEach((el) => el.remove());
			threadText = clone.textContent.trim();
		}

		if (labelText && threadText && !threadText.toLowerCase().includes(labelText.toLowerCase())) {
			return `[${labelText}] ${threadText}`;
		}
		return threadText || labelText || 'Unknown Title';
	}

	function extractThumbnailUrl(item) {
		const iconCell = item.querySelector('.structItem-cell--icon:not(.structItem-cell--iconEnd)');
		if (!iconCell) return null;

		const img = iconCell.querySelector('img');
		if (!img) return null;

		const bg = img.style.backgroundImage || window.getComputedStyle(img).backgroundImage;
		if (bg && bg !== 'none') {
			const match = bg.match(/url\(["']?(.*?)["']?\)/);
			if (match && match[1]) return match[1];
		}

		const src = img.getAttribute('src');
		if (src && !src.startsWith('data:image/')) return src;

		return null;
	}

	function extractThreadLink(item) {
		const iconLink = item.querySelector('.structItem-cell--icon:not(.structItem-cell--iconEnd) a[href]');
		if (iconLink) {
			return {
				href: iconLink.getAttribute('href'),
				title: iconLink.getAttribute('title') || '',
			};
		}

		const titleLink =
			  item.querySelector('.structItem-cell--main a[data-tp-primary="on"]') ||
			  item.querySelector('.structItem-cell--main a[href*="/threads/"]:not(.labelLink)');
		if (titleLink) {
			return {
				href: titleLink.getAttribute('href'),
				title: titleLink.getAttribute('title') || '',
			};
		}

		return null;
	}

	function buildThumbWrap(item) {
		const url = extractThumbnailUrl(item);
		const threadLink = extractThreadLink(item);

		// Wrap in an anchor when a thread link exists so the card keeps the
		// original navigation. rewriteThreadLinks() picks up the new href later,
		// so the "/latest" setting still applies.
		const wrap = document.createElement(threadLink && threadLink.href ? 'a' : 'div');
		wrap.className = 'sc-gallery-thumb-wrap';
		if (wrap.tagName === 'A') {
			wrap.href = threadLink.href;
			if (threadLink.title) wrap.title = threadLink.title;
		}

		const img = document.createElement('img');
		img.loading = 'lazy';
		img.src = url || PLACEHOLDER_IMG;
		img.alt = '';
		wrap.appendChild(img);

		const titleCell = item.querySelector('.structItem-cell--main');
		if (titleCell) {
			titleCell.insertAdjacentElement('afterbegin', wrap);
		}
	}

	// Integrate Crimson Hide Button between Replies and Views
	function attachHideButton(item) {
		const metaCell = item.querySelector('.structItem-cell--meta');
		if (!metaCell || metaCell.querySelector('.sc-card-hide-btn')) return;

		const threadId = getThreadId(item);
		const threadTitle = getThreadTitle(item);

		const hideBtn = document.createElement('button');
		hideBtn.type = 'button';
		hideBtn.className = 'sc-card-hide-btn';
		hideBtn.title = 'Hide this thread permanently';
		hideBtn.innerHTML = '🚫 Hide';

		hideBtn.addEventListener('click', (e) => {
			e.preventDefault();
			e.stopPropagation();

			if (threadId) {
				hiddenThreadsMap[threadId] = {
					id: threadId,
					title: threadTitle,
				};
				saveHiddenThreadsMap(hiddenThreadsMap);
				item.classList.add('sc-thread-hidden');
			}
		});

		// Insert button between the two dl.pairs containers
		const dls = metaCell.querySelectorAll('dl.pairs');
		if (dls.length >= 2) {
			dls[0].insertAdjacentElement('afterend', hideBtn);
		} else {
			metaCell.appendChild(hideBtn);
		}
	}

	function applyGalleryMode() {
		document.documentElement.classList.add('sc-gallery-active');
		getThreadItems().forEach((item) => {
			const container = item.closest('.structItemContainer-group') || item.parentElement;
			if (container && !container.classList.contains('sc-gallery-grid')) {
				container.classList.add('sc-gallery-grid');
			}

			// Check if thread is hidden
			const threadId = getThreadId(item);
			if (threadId && hiddenThreadsMap[threadId]) {
				item.classList.add('sc-thread-hidden');
			} else {
				item.classList.remove('sc-thread-hidden');
			}

			if (!item.querySelector('.sc-gallery-thumb-wrap')) {
				buildThumbWrap(item);
			}

			attachHideButton(item);
		});
	}

	function removeGalleryMode() {
		document.documentElement.classList.remove('sc-gallery-active');
		document.querySelectorAll('.sc-gallery-grid').forEach((container) => {
			container.classList.remove('sc-gallery-grid');
		});
		document.querySelectorAll('.sc-gallery-thumb-wrap').forEach((el) => el.remove());
		document.querySelectorAll('.sc-card-hide-btn').forEach((el) => el.remove());
		document.querySelectorAll('.sc-thread-hidden').forEach((el) => el.classList.remove('sc-thread-hidden'));
	}

	function getMode() {
		const stored = gmGet(STORAGE_MODE_KEY, null);
		if (stored === 'gallery' || stored === 'row') return stored;
		return CONFIG.DEFAULT_MODE;
	}

	function setMode(mode) {
		gmSet(STORAGE_MODE_KEY, mode);
		updateButtonLabel();
		if (mode === 'gallery') {
			applyGalleryMode();
		} else {
			removeGalleryMode();
		}
	}

	// ---------------------------------------------------------------------
	// Sticky Threads Collapse / Expand Module
	// ---------------------------------------------------------------------
	function setupStickyToggle() {
		const stickyGroup = document.querySelector('.structItemContainer-group--sticky');
		if (!stickyGroup) return;

		let toggleBar = document.querySelector('.sc-sticky-toggle-bar');
		if (!toggleBar) {
			toggleBar = document.createElement('div');
			toggleBar.className = 'sc-sticky-toggle-bar';

			const toggleBtn = document.createElement('button');
			toggleBtn.type = 'button';
			toggleBtn.className = 'sc-sticky-toggle-btn';

			const isCollapsed = gmGet(STORAGE_STICKY_COLLAPSED_KEY, false);

			function renderStickyState(collapsed) {
				if (collapsed) {
					stickyGroup.classList.add('sc-sticky-collapsed');
					toggleBtn.innerHTML = '<span>[+]</span> Sticky Threads (Expand)';
				} else {
					stickyGroup.classList.remove('sc-sticky-collapsed');
					toggleBtn.innerHTML = '<span>[−]</span> Sticky Threads (Collapse)';
				}
			}

			toggleBtn.addEventListener('click', () => {
				const currentCollapsed = stickyGroup.classList.contains('sc-sticky-collapsed');
				const nextState = !currentCollapsed;
				gmSet(STORAGE_STICKY_COLLAPSED_KEY, nextState);
				renderStickyState(nextState);
			});

			renderStickyState(isCollapsed);
			toggleBar.appendChild(toggleBtn);
			stickyGroup.insertAdjacentElement('beforebegin', toggleBar);
		}
	}

	// ---------------------------------------------------------------------
	// Thread Link Rewriting
	// ---------------------------------------------------------------------
	const THREAD_PATH_RE = /^(\/threads\/[^\/]+\.\d+\/)(unread\/?|latest\/?)?$/;

	function rewriteThreadUrl(href) {
		if (!CONFIG.FORCE_LATEST_URL) return null;
		let u;
		try {
			u = new URL(href, location.href);
		} catch (e) {
			return null;
		}
		if (u.origin !== location.origin) return null;

		const match = u.pathname.match(THREAD_PATH_RE);
		if (!match) return null;

		const newPath = match[1] + 'latest';
		if (newPath === u.pathname) return null;

		u.pathname = newPath;
		return u.toString();
	}

	function rewriteThreadLinks(root) {
		const scope = root || document;
		const links = scope.querySelectorAll('a[href*="/threads/"]:not([data-sc-url-fixed])');
		links.forEach((a) => {
			const rewritten = rewriteThreadUrl(a.getAttribute('href'));
			if (rewritten) {
				a.href = rewritten;
			}
			a.dataset.scUrlFixed = '1';
		});
	}

	function resetLinkRewriteCache() {
		document.querySelectorAll('a[data-sc-url-fixed]').forEach((a) => {
			delete a.dataset.scUrlFixed;
		});
	}

	// ---------------------------------------------------------------------
	// Toggle & Settings Buttons
	// ---------------------------------------------------------------------
	const btnRow = document.createElement('span');
	btnRow.className = 'sc-btn-row';

	const btn = document.createElement('button');
	btn.type = 'button';
	btn.className = 'sc-gallery-toggle-btn';

	const settingsBtn = document.createElement('button');
	settingsBtn.type = 'button';
	settingsBtn.className = 'sc-gallery-settings-btn';
	settingsBtn.textContent = '⚙';
	settingsBtn.title = 'Gallery view settings';

	btnRow.appendChild(btn);
	btnRow.appendChild(settingsBtn);

	function updateButtonLabel() {
		btn.textContent = getMode() === 'gallery' ? '☰ Row View' : '▦ Gallery View';
	}

	btn.addEventListener('click', () => {
		setMode(getMode() === 'gallery' ? 'row' : 'gallery');
	});

	settingsBtn.addEventListener('click', openSettingsModal);

	function insertToggleButton() {
		if (document.contains(btnRow)) return;

		const buttonGroup = document.querySelector('.block-outer-opposite .buttonGroup');
		const pageNav = !buttonGroup ? document.querySelector('.block-outer-main .pageNav') : null;

		if (pageNav) {
			btnRow.classList.add('sc-btn-row--pagenav');
			pageNav.appendChild(btnRow);
			return;
		}

		const targetAnchor =
			  buttonGroup ||
			  document.querySelector('.block-outer-main') ||
			  document.querySelector('.p-title-pageAction');

		if (targetAnchor) {
			targetAnchor.appendChild(btnRow);
		} else {
			btnRow.classList.add('sc-btn-row--floating');
			document.body.appendChild(btnRow);
		}
	}

	// ---------------------------------------------------------------------
	// Hidden Threads List Modal
	// ---------------------------------------------------------------------
	function openHiddenThreadsModal() {
		if (document.querySelector('.sc-hidden-overlay')) return;

		const overlay = document.createElement('div');
		overlay.className = 'sc-settings-overlay sc-hidden-overlay';

		function renderList() {
			const listContent = overlay.querySelector('.sc-hidden-list-content');
			const keys = Object.keys(hiddenThreadsMap);

			if (keys.length === 0) {
				listContent.innerHTML = `<div style="text-align: center; color: #777; padding: 20px; font-size: 13px;">No hidden threads found.</div>`;
				return;
			}

			listContent.innerHTML = keys
			.map((k) => {
				const item = hiddenThreadsMap[k];
				return `
            <div class="sc-hidden-list-item" data-id="${item.id}">
              <span class="sc-hidden-item-title" title="${item.title}">${item.title}</span>
              <button type="button" class="sc-unhide-btn" data-id="${item.id}" title="Unhide">✕</button>
            </div>
          `;
			})
			.join('');

			listContent.querySelectorAll('.sc-unhide-btn').forEach((b) => {
				b.addEventListener('click', () => {
					const id = b.getAttribute('data-id');
					if (id && hiddenThreadsMap[id]) {
						delete hiddenThreadsMap[id];
						saveHiddenThreadsMap(hiddenThreadsMap);

						// Immediately reveal the thread in DOM if present
						const card = document.querySelector(`.js-threadListItem-${id}`) ||
							  Array.from(document.querySelectorAll('.structItem--thread')).find((el) => getThreadId(el) === id);
						if (card) {
							card.classList.remove('sc-thread-hidden');
						}

						renderList();
						updateSettingsHiddenBtnCount();
					}
				});
			});
		}

		overlay.innerHTML = `
      <div class="sc-settings-modal sc-hidden-list-modal" role="dialog" aria-modal="true">
        <h2>🚫 Hidden Threads</h2>
        <div class="sc-hidden-list-content"></div>
        <div class="sc-settings-actions">
          <button type="button" class="sc-settings-btn sc-settings-btn--cancel" id="sc-hidden-close">Close</button>
        </div>
      </div>
    `;

		document.body.appendChild(overlay);
		renderList();

		function closeModal() {
			overlay.remove();
		}

		overlay.addEventListener('click', (e) => {
			if (e.target === overlay) closeModal();
		});
		overlay.querySelector('#sc-hidden-close').addEventListener('click', closeModal);
	}

	function updateSettingsHiddenBtnCount() {
		const btn = document.querySelector('#sc-open-hidden-btn');
		if (btn) {
			btn.textContent = `🚫 Hidden Threads (${Object.keys(hiddenThreadsMap).length})`;
		}
	}

	// ---------------------------------------------------------------------
	// Settings Modal
	// ---------------------------------------------------------------------
	function openSettingsModal() {
		if (document.querySelector('.sc-settings-overlay')) return;

		const cfg = loadSettings();
		const overlay = document.createElement('div');
		overlay.className = 'sc-settings-overlay';

		overlay.innerHTML = `
      <div class="sc-settings-modal" role="dialog" aria-modal="true">
        <h2>▦ Gallery Settings</h2>

        <div class="sc-settings-field">
          <label for="sc-set-columns">Column Count (Exact)</label>
          <input type="number" id="sc-set-columns" min="1" max="12" step="1" value="${cfg.GALLERY_COLUMNS}">
          <div class="sc-settings-hint">Creates exactly this number of columns in grid view (e.g. 6).</div>
        </div>

        <div class="sc-settings-field">
          <label for="sc-set-width">Container / Page Width (px)</label>
          <input type="number" id="sc-set-width" min="800" max="4000" step="20" value="${cfg.ASSUMED_CONTAINER_WIDTH}">
          <div class="sc-settings-hint">.p-body-inner expands to this width so cards are not compressed.</div>
        </div>

        <div class="sc-settings-field">
          <label for="sc-set-gap">Grid Gap (px)</label>
          <input type="number" id="sc-set-gap" min="0" max="64" step="1" value="${cfg.GRID_GAP_PX}">
        </div>

        <div class="sc-settings-field">
          <label>Default View on First Visit</label>
          <div class="sc-settings-radio-row">
            <label><input type="radio" name="sc-set-mode" value="row" ${cfg.DEFAULT_MODE === 'row' ? 'checked' : ''}> Row View</label>
            <label><input type="radio" name="sc-set-mode" value="gallery" ${cfg.DEFAULT_MODE === 'gallery' ? 'checked' : ''}> Gallery View</label>
          </div>
        </div>

        <div class="sc-settings-field">
          <label class="sc-settings-checkbox-row">
            <input type="checkbox" id="sc-set-force-latest" ${cfg.FORCE_LATEST_URL ? 'checked' : ''}>
            Always link threads to latest post (/latest)
          </label>
        </div>

        <div class="sc-settings-field" style="border-top: 1px dashed rgba(255,255,255,0.15); padding-top: 10px;">
          <label>Hidden Threads Management</label>
          <button type="button" class="sc-settings-btn--hidden-list" id="sc-open-hidden-btn">
            🚫 Hidden Threads (${Object.keys(hiddenThreadsMap).length})
          </button>
        </div>

        <div class="sc-settings-actions">
          <button type="button" class="sc-settings-btn sc-settings-btn--reset" id="sc-set-reset">Reset to Defaults</button>
          <button type="button" class="sc-settings-btn sc-settings-btn--cancel" id="sc-set-cancel">Cancel</button>
          <button type="button" class="sc-settings-btn sc-settings-btn--save" id="sc-set-save">Save</button>
        </div>
      </div>
    `;

		document.body.appendChild(overlay);

		overlay.querySelector('#sc-open-hidden-btn').addEventListener('click', () => {
			openHiddenThreadsModal();
		});

		function closeModal() {
			overlay.remove();
		}

		overlay.addEventListener('click', (e) => {
			if (e.target === overlay) closeModal();
		});

		overlay.querySelector('#sc-set-cancel').addEventListener('click', closeModal);

		overlay.querySelector('#sc-set-reset').addEventListener('click', () => {
			saveSettings(DEFAULT_SETTINGS);
			CONFIG = loadSettings();
			applyCssVars(CONFIG);
			if (getMode() === 'gallery') applyGalleryMode();
			resetLinkRewriteCache();
			rewriteThreadLinks();
			closeModal();
		});

		overlay.querySelector('#sc-set-save').addEventListener('click', () => {
			const columns = Math.max(1, Math.min(12, parseInt(overlay.querySelector('#sc-set-columns').value, 10) || DEFAULT_SETTINGS.GALLERY_COLUMNS));
			const width = Math.max(800, parseInt(overlay.querySelector('#sc-set-width').value, 10) || DEFAULT_SETTINGS.ASSUMED_CONTAINER_WIDTH);
			const gap = Math.max(0, parseInt(overlay.querySelector('#sc-set-gap').value, 10) || 0);
			const modeRadio = overlay.querySelector('input[name="sc-set-mode"]:checked');
			const mode = modeRadio ? modeRadio.value : DEFAULT_SETTINGS.DEFAULT_MODE;
			const forceLatest = overlay.querySelector('#sc-set-force-latest').checked;

			const newSettings = {
				GALLERY_COLUMNS: columns,
				ASSUMED_CONTAINER_WIDTH: width,
				GRID_GAP_PX: gap,
				DEFAULT_MODE: mode,
				FORCE_LATEST_URL: forceLatest,
			};

			saveSettings(newSettings);
			CONFIG = newSettings;
			applyCssVars(CONFIG);
			if (getMode() === 'gallery') applyGalleryMode();
			resetLinkRewriteCache();
			rewriteThreadLinks();
			closeModal();
		});
	}

	// ---------------------------------------------------------------------
	// Initialization & Observers
	// ---------------------------------------------------------------------
	applyCssVars(CONFIG);
	insertToggleButton();
	setupStickyToggle();
	updateButtonLabel();
	if (getMode() === 'gallery') applyGalleryMode();
	rewriteThreadLinks();

	const mo = new MutationObserver(() => {
		insertToggleButton();
		setupStickyToggle();
		if (getMode() === 'gallery') {
			applyGalleryMode();
		}
		rewriteThreadLinks();
	});
	mo.observe(document.body, { childList: true, subtree: true });
})();