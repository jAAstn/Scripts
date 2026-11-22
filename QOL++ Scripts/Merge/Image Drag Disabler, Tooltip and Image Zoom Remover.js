// ==UserScript==
// @name         Image Drag Disabler, Tooltip and Image Zoom Remover
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2.2.0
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

	let menuTooltip = null;
	let menuZoom = null;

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
			if (target.tagName !== 'IMG' && !target.hasAttribute('title') && typeof target.closest !== 'function') return;

			const titleEl = target.hasAttribute && target.hasAttribute('title')
				? target
				: target.closest('[title]');
			if (titleEl && titleEl.hasAttribute('title')) {
				const current = titleEl.getAttribute('title');
				if (current && !originalTitles.has(titleEl)) {
					originalTitles.set(titleEl, current);
				}
				if (current) { titleEl.setAttribute('title', ''); clearedTitles.add(titleEl); }
			}
		};

		const onMouseOut = (e) => {
			const target = e.target;
			if (!target || target.nodeType !== 1) return;

			const titleEl = originalTitles.has(target)
				? target
				: target.closest('[title]');
			if (titleEl && originalTitles.has(titleEl)) {
				titleEl.setAttribute('title', originalTitles.get(titleEl));
				originalTitles.delete(titleEl);
				clearedTitles.delete(titleEl);
			}
		};

		document.addEventListener('mouseover', onMouseOver, { capture: true, passive: true });
		document.addEventListener('mouseout', onMouseOut, { capture: true, passive: true });

		const restoreAllTitles = () => {
			for (const el of clearedTitles) {
				if (originalTitles.has(el)) {
					try { el.setAttribute('title', originalTitles.get(el)); } catch (e) {}
					originalTitles.delete(el);
				}
			}
			clearedTitles.clear();
		};
		window.addEventListener('pagehide', restoreAllTitles);
		window.addEventListener('beforeunload', restoreAllTitles);
	}

	// --- IMAGE ZOOM SCHUTZ ---
	if (!zoomExcluded) {
		const imgOf = (el) => (el && typeof el.closest === 'function')
			? (el.closest('img') || el.closest('picture'))
			: null;

		const isInLink = (el) => !!(el && el.closest && el.closest('a[href]'));

		const stopAll = (e) => { e.preventDefault(); e.stopImmediatePropagation(); };
		const stopProp = (e) => { e.stopImmediatePropagation(); };

		const onWheel = (e) => {
			if ((e.ctrlKey || e.metaKey) && imgOf(e.target)) stopAll(e);
		};
		window.addEventListener('wheel', onWheel, { capture: true, passive: false });

		const onDblClick = (e) => {
			if (imgOf(e.target)) stopAll(e);
		};
		window.addEventListener('dblclick', onDblClick, { capture: true });

		const onClick = (e) => {
			const img = imgOf(e.target);
			if (!img) return;
			if (isInLink(img)) stopProp(e);
			else stopAll(e);
		};
		window.addEventListener('click', onClick, { capture: true });

		const onPointer = (e) => {
			if (imgOf(e.target)) stopProp(e);
		};
		for (const type of ['mousedown', 'pointerdown', 'mouseup', 'pointerup']) {
			window.addEventListener(type, onPointer, { capture: true, passive: true });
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
		style.textContent = 'img,picture{touch-action:pan-x pan-y!important}img[style*="zoom"],img[class*="zoom" i]{cursor:default!important}';
		const attachStyle = () => (document.head || document.documentElement).appendChild(style);
		const scheduleStyle = () => {
			if (typeof requestIdleCallback === 'function') requestIdleCallback(attachStyle);
			else setTimeout(attachStyle, 0);
		};
		if (document.head) scheduleStyle();
		else document.addEventListener('DOMContentLoaded', scheduleStyle, { once: true });
	}

	// --- DRAG-SUPPRESSION: Klick nach echtem Ziehen unterdrücken ---
	(function setupDragSuppress() {
		const THRESHOLD = 6;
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
