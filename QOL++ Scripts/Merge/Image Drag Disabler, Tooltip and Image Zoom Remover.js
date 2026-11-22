// ==UserScript==
// @name         Image Drag Disabler, Tooltip and Image Zoom Remover
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      3.0.3
// @description  Entfernt Tooltips, verhindert das Ziehen von Bildern/Links und deaktiviert Bild-Zoom (unabhängig ein-/ausschaltbar)
// @match        *://*/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @run-at       document-start
// @icon         https://i.imgur.com/5ryZzIX.png
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==
/* Zusammengeführt aus:
 *  - Tooltip & Image/Link Drag Disabler (v1)
 *  - Bild-Zoom deaktivieren (universal) (v2)
 */

(function () {
	'use strict';

	const host = (location.hostname || '').toLowerCase().trim();
	const KEY_TOOLTIP = 'excluded_sites';
	const KEY_ZOOM = 'excluded_zoom_sites';
	const KEY_THRESHOLD = 'drag_threshold';

	let menuTooltip = null;
	let menuZoom = null;
	let menuThreshold = null;

	const safeGet = (key, fallback) => { try { return GM_getValue(key, fallback); } catch (e) { return fallback; } };
	const safeSet = (key, value) => { try { GM_setValue(key, value); } catch (e) {} };
	const getList = (key) => safeGet(key, []) || [];
	const isExcluded = (key) => getList(key).includes(host);

	function toggleExclusion(key) {
		const list = getList(key);
		const idx = list.indexOf(host);
		if (idx >= 0) list.splice(idx, 1);
		else list.push(host);

		safeSet(key, list);
		updateMenus();

		setTimeout(() => location.reload(), 500);
	}

	function updateMenus() {
		if (menuTooltip !== null) { try { GM_unregisterMenuCommand(menuTooltip); } catch (e) {} }
		const ttExcluded = isExcluded(KEY_TOOLTIP);
		try {
			menuTooltip = GM_registerMenuCommand(
				ttExcluded ? '✅ Remove site from exclusions (Tooltip/Link Drag)' : '🚫 Exclude this site (Tooltip/Link Drag)',
				() => toggleExclusion(KEY_TOOLTIP)
			);
		} catch (e) { menuTooltip = null; }

		if (menuZoom !== null) { try { GM_unregisterMenuCommand(menuZoom); } catch (e) {} }
		const zoomExcluded = isExcluded(KEY_ZOOM);
		try {
			menuZoom = GM_registerMenuCommand(
				zoomExcluded ? '✅ Remove site from exclusions (Image Zoom)' : '🚫 Exclude this site (Image Zoom)',
				() => toggleExclusion(KEY_ZOOM)
			);
		} catch (e) { menuZoom = null; }

		if (isExcluded(KEY_TOOLTIP)) {
			if (menuThreshold !== null) { try { GM_unregisterMenuCommand(menuThreshold); } catch (e) {} menuThreshold = null; }
		} else {
			if (menuThreshold !== null) { try { GM_unregisterMenuCommand(menuThreshold); } catch (e) {} }
			try {
				menuThreshold = GM_registerMenuCommand('⚙️ Set drag threshold', () => {
				const current = safeGet(KEY_THRESHOLD, 6);
				const input = prompt('Drag threshold in px (current: ' + current + ')', String(current));
				if (input === null) return;
				const val = Number(input);
				if (!Number.isFinite(val) || val < 0) return;
				safeSet(KEY_THRESHOLD, val);
				updateMenus();
					setTimeout(() => location.reload(), 300);
				});
			} catch (e) { menuThreshold = null; }
		}
	}
	updateMenus();

	const ttExcluded = isExcluded(KEY_TOOLTIP);
	const zoomExcluded = isExcluded(KEY_ZOOM);

	// --- TOOLTIP & DRAG SCHUTZ ---
	if (!ttExcluded) {
		const originalTitles = new WeakMap();
		const clearedTitles = new Set();

		// Drag-Verhinderung via CSS statt per-Element Inline-Styles (weniger DOM-Writes)
		const dragStyle = document.createElement('style');
		dragStyle.textContent = 'img,picture,a:has(img),a:has(picture){-webkit-user-drag:none!important}';
		const attachDragStyle = () => (document.head || document.documentElement).appendChild(dragStyle);
		const scheduleDragStyle = () => {
			if (typeof requestIdleCallback === 'function') requestIdleCallback(attachDragStyle);
			else setTimeout(attachDragStyle, 0);
		};
		if (document.head) scheduleDragStyle();
		else document.addEventListener('DOMContentLoaded', scheduleDragStyle, { once: true });

		const onMouseOver = (e) => {
			const target = e.target;
			if (!target || target.nodeType !== 1) return;

			const titleEl = (target.hasAttribute && target.hasAttribute('title'))
				? target
				: (typeof target.closest === 'function' ? target.closest('[title]') : null);
			if (!titleEl || !titleEl.hasAttribute('title')) return;

			const current = titleEl.getAttribute('title');
			if (current) {
				if (!originalTitles.has(titleEl)) originalTitles.set(titleEl, current);
				titleEl.setAttribute('title', '');
				clearedTitles.add(titleEl);
			}
		};

		const onMouseOut = (e) => {
			const target = e.target;
			if (!target || target.nodeType !== 1) return;

			const titleEl = originalTitles.has(target)
				? target
				: (typeof target.closest === 'function' ? target.closest('[title]') : null);
			if (titleEl && originalTitles.has(titleEl)) {
				try { titleEl.setAttribute('title', originalTitles.get(titleEl)); } catch (err) {}
				originalTitles.delete(titleEl);
				clearedTitles.delete(titleEl);
			}
		};

		document.addEventListener('mouseover', onMouseOver, { capture: true, passive: true });
		document.addEventListener('mouseout', onMouseOut, { capture: true, passive: true });
		document.addEventListener('focusin', onMouseOver, { capture: true, passive: true });
		document.addEventListener('focusout', onMouseOut, { capture: true, passive: true });

		const processTitleNode = (node) => {
			if (!node || node.nodeType !== 1) return;
			if (node.hasAttribute && node.hasAttribute('title')) {
				const current = node.getAttribute('title');
				if (current) {
					if (!originalTitles.has(node)) originalTitles.set(node, current);
					node.setAttribute('title', '');
					clearedTitles.add(node);
				}
			}
			if (typeof node.querySelectorAll === 'function') {
				node.querySelectorAll('[title]').forEach(processTitleNode);
			}
		};

		const cleanupTitleNode = (node) => {
			if (!node || node.nodeType !== 1) return;
			clearedTitles.delete(node);
			originalTitles.delete(node);
			if (typeof node.querySelectorAll === 'function') {
				node.querySelectorAll('*').forEach((el) => {
					clearedTitles.delete(el);
					originalTitles.delete(el);
				});
			}
		};

		let titleObserver = null;
		if (typeof MutationObserver === 'function' && document.documentElement) {
			titleObserver = new MutationObserver((mutations) => {
				for (const m of mutations) {
					for (const node of m.addedNodes) processTitleNode(node);
					for (const node of m.removedNodes) cleanupTitleNode(node);
				}
			});
			titleObserver.observe(document.documentElement, { childList: true, subtree: true });
		}

		const restoreAllTitles = () => {
			for (const el of clearedTitles) {
				if (originalTitles.has(el)) {
					try { el.setAttribute('title', originalTitles.get(el)); } catch (e) {}
					originalTitles.delete(el);
				}
			}
			clearedTitles.clear();
			if (titleObserver) { try { titleObserver.disconnect(); } catch (e) {} }
		};
		window.addEventListener('pagehide', restoreAllTitles);
		window.addEventListener('beforeunload', restoreAllTitles);
	}

	// --- IMAGE ZOOM SCHUTZ ---
	if (!zoomExcluded) {
		const imgOf = (el) => {
			if (!el || typeof el.closest !== 'function') return null;
			// Videos (und deren Unterelemente) nie als Bild behandeln
			if (el.closest('video')) return null;
			return el.closest('img') || el.closest('picture');
		};

		const isInLink = (el) => !!(el && el.closest && el.closest('a[href]'));

		const stopAll = (e) => { e.preventDefault(); e.stopImmediatePropagation(); };
		const stopPropOnly = (e) => { e.stopImmediatePropagation(); };

		const onWheel = (e) => {
			if ((e.ctrlKey || e.metaKey) && imgOf(e.target)) stopAll(e);
		};
		window.addEventListener('wheel', onWheel, { capture: true, passive: false });

		const onDblClick = (e) => {
			if (imgOf(e.target)) stopAll(e);
		};
		window.addEventListener('dblclick', onDblClick, { capture: true });

		// Klicks auf Bilder: Lightbox-/Zoom-Auslöser blockieren
		//  - Bilder ohne Link: komplett blockieren (auch Browser-Zoom auf Standalone-Bildern)
		//  - Bilder mit Link: nur Seiten-Handler blockieren, Navigation bleibt erhalten
		const onImgClick = (e) => {
			const img = imgOf(e.target);
			if (!img) return;
			if (isInLink(img)) stopPropOnly(e);
			else stopAll(e);
		};
		window.addEventListener('click', onImgClick, { capture: true });

		// Lightboxen, die schon auf mousedown/pointerdown reagieren
		for (const type of ['mousedown', 'pointerdown', 'mouseup', 'pointerup']) {
			window.addEventListener(type, (e) => {
				if (imgOf(e.target)) stopPropOnly(e);
			}, { capture: true, passive: true });
		}

		const onTouch = (e) => {
			if (e.touches && e.touches.length > 1 && imgOf(e.target)) stopAll(e);
		};
		window.addEventListener('touchstart', onTouch, { capture: true, passive: false });
		window.addEventListener('touchmove', onTouch, { capture: true, passive: false });

		const onGesture = (e) => {
			if (imgOf(e.target)) stopAll(e);
		};
		for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
			window.addEventListener(type, onGesture, { capture: true, passive: false });
		}

		const style = document.createElement('style');
		style.textContent = 'img,picture{touch-action:pan-x pan-y!important;cursor:default!important}';
		const attachStyle = () => (document.head || document.documentElement).appendChild(style);
		const scheduleStyle = () => {
			if (typeof requestIdleCallback === 'function') requestIdleCallback(attachStyle);
			else setTimeout(attachStyle, 0);
		};
		if (document.head) scheduleStyle();
		else document.addEventListener('DOMContentLoaded', scheduleStyle, { once: true });
	}

	// --- DRAG-SUPPRESSION: Klick nach echtem Ziehen unterdrücken ---
	if (!ttExcluded) (function setupDragSuppress() {
		const THRESHOLD = Number(safeGet(KEY_THRESHOLD, 6)) || 6;
		let start = null;
		let dragged = false;

		const onDown = (e) => {
			start = { x: e.clientX, y: e.clientY };
			dragged = false;
		};
		const onMove = (e) => {
			if (!start || dragged) return;
			const dx = e.clientX - start.x;
			const dy = e.clientY - start.y;
			if (Math.hypot(dx, dy) > THRESHOLD) dragged = true;
		};
		const onUp = () => {
			// dragged bleibt bis zum folgenden click gesetzt
		};
		const onClick = (e) => {
			if (!dragged) return;
			e.preventDefault();
			e.stopImmediatePropagation();
			dragged = false;
			start = null;
		};

		window.addEventListener('mousedown', onDown, { capture: true, passive: true });
		window.addEventListener('mousemove', onMove, { capture: true, passive: true });
		window.addEventListener('mouseup', onUp, { capture: true, passive: true });
		window.addEventListener('click', onClick, true);
	})();
})();
