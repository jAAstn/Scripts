// ==UserScript==
// @name         Image Drag Disabler, Tooltip and Image Zoom Remover
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      3.0.5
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
	const getList = (key) => {
		const value = safeGet(key, []);
		return Array.isArray(value) ? value : [];
	};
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

		// Drag-Verhinderung via CSS statt per-Element Inline-Styles (weniger DOM-Writes)
		const dragStyle = document.createElement('style');
		// Getrennte Regeln: ein nicht unterstützter Selektor (a:has) würde sonst die ganze Regel verwerfen
		dragStyle.textContent = 'img,picture{-webkit-user-drag:none!important}a:has(> img),a:has(> picture){-webkit-user-drag:none!important}';
		const attachDragStyle = () => (document.head || document.documentElement).appendChild(dragStyle);
		const scheduleDragStyle = () => {
			if (typeof requestIdleCallback === 'function') requestIdleCallback(attachDragStyle, { timeout: 1000 });
			else setTimeout(attachDragStyle, 0);
		};
		if (document.head) scheduleDragStyle();
		else document.addEventListener('DOMContentLoaded', scheduleDragStyle, { once: true });

		// Titel erst beim Hover/Fokus verstecken und beim Verlassen wiederherstellen.
		// Kein proaktives Blanken per MutationObserver: das würde Titel-Daten anderer
		// Skripte zerstören und bei großen DOM-Änderungen unnötig Arbeit verursachen.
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
			}
		};

		document.addEventListener('mouseover', onMouseOver, { capture: true, passive: true });
		document.addEventListener('mouseout', onMouseOut, { capture: true, passive: true });
		document.addEventListener('focusin', onMouseOver, { capture: true });
		document.addEventListener('focusout', onMouseOut, { capture: true });

	}

	// --- IMAGE ZOOM SCHUTZ ---
	if (!zoomExcluded) {
		const isImageDocument = (document.contentType || '').startsWith('image/');

		const imgOf = (el) => {
			if (!el || typeof el.closest !== 'function') return null;
			// Videos (und deren Unterelemente) nie als Bild behandeln
			if (el.closest('video')) return null;
			return el.closest('img') || el.closest('picture');
		};

		const preventZoom = (e) => { e.preventDefault(); };

		// Wheel bleibt non-passive: Trackpad-Pinch sendet Ctrl+Wheel ohne Tastendruck,
		// eine dynamische Aktivierung würde diesen Fall verpassen.
		const onWheel = (e) => {
			if ((e.ctrlKey || e.metaKey) && imgOf(e.target)) preventZoom(e);
		};
		window.addEventListener('wheel', onWheel, { capture: true, passive: false });

		const onDblClick = (e) => {
			if (imgOf(e.target)) preventZoom(e);
		};
		window.addEventListener('dblclick', onDblClick, { capture: true });

		// Klicks auf Bilder: nur Browser-Zoom blocken, Navigation nicht anfassen
		//  - Standalone-Bilddokument (direkte Bild-URL): Klick-Zoom blocken
		//  - Verlinkte Bilder: normal navigieren, auch Ctrl/Cmd/Shift-Klick
		//  - Unverlinkte Bilder: Default-Zoom/Lightbox blocken
		const onImgClick = (e) => {
			const img = imgOf(e.target);
			if (!img) return;
			if (isImageDocument) { preventZoom(e); return; }
			if (img.closest('a[href]')) return;
			preventZoom(e);
		};
		window.addEventListener('click', onImgClick, { capture: true });

		// Pinch-Zoom: touchstart blockt den zweiten Finger, touchmove wird nur
		// während einer Multitouch-Geste non-passive nachgerüstet (Scroll-Performance).
		const onTouchMove = (e) => {
			if (e.touches && e.touches.length > 1 && imgOf(e.target)) preventZoom(e);
		};
		let touchBlocking = false;
		const enableTouchBlocking = () => {
			if (touchBlocking) return;
			touchBlocking = true;
			window.addEventListener('touchmove', onTouchMove, { capture: true, passive: false });
		};
		const disableTouchBlocking = () => {
			if (!touchBlocking) return;
			touchBlocking = false;
			window.removeEventListener('touchmove', onTouchMove, { capture: true });
		};
		const onTouchStart = (e) => {
			if (e.touches && e.touches.length > 1 && imgOf(e.target)) {
				preventZoom(e);
				enableTouchBlocking();
			}
		};
		const onTouchEnd = (e) => {
			if (!e.touches || e.touches.length <= 1) disableTouchBlocking();
		};
		window.addEventListener('touchstart', onTouchStart, { capture: true, passive: false });
		window.addEventListener('touchend', onTouchEnd, { capture: true, passive: true });
		window.addEventListener('touchcancel', onTouchEnd, { capture: true, passive: true });

		const onGesture = (e) => {
			if (imgOf(e.target)) preventZoom(e);
		};
		for (const type of ['gesturestart', 'gesturechange', 'gestureend']) {
			window.addEventListener(type, onGesture, { capture: true, passive: false });
		}

		const style = document.createElement('style');
		// Cursor nur dort auf default: Standalone-Bilddokumente und explizite Zoom-Bilder.
		// Auf allen Bildern würde der Pointer-Cursor bei Thumbnails/Buttons verschwinden.
		style.textContent = 'img,picture{touch-action:pan-x pan-y!important}'
			+ (isImageDocument
				? 'img,picture{cursor:default!important}'
				: 'img[class*="zoom" i],img[style*="zoom"]{cursor:default!important}');
		const attachStyle = () => (document.head || document.documentElement).appendChild(style);
		const scheduleStyle = () => {
			if (typeof requestIdleCallback === 'function') requestIdleCallback(attachStyle, { timeout: 1000 });
			else setTimeout(attachStyle, 0);
		};
		if (document.head) scheduleStyle();
		else document.addEventListener('DOMContentLoaded', scheduleStyle, { once: true });
	}

	// --- DRAG-SUPPRESSION: Klick nach echtem Ziehen unterdrücken ---
	if (!ttExcluded) (function setupDragSuppress() {
		const storedThreshold = Number(safeGet(KEY_THRESHOLD, 6));
		const THRESHOLD = Number.isFinite(storedThreshold) && storedThreshold >= 0 ? storedThreshold : 6;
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
			// click feuert synchron nach mouseup; Reset erst danach,
			// damit der Klick noch als "nach Drag" erkannt wird
			setTimeout(() => {
				dragged = false;
				start = null;
			}, 0);
		};
		const onClick = (e) => {
			if (!dragged) return;
			e.preventDefault();
			dragged = false;
			start = null;
		};

		window.addEventListener('mousedown', onDown, { capture: true, passive: true });
		window.addEventListener('mousemove', onMove, { capture: true, passive: true });
		window.addEventListener('mouseup', onUp, { capture: true, passive: true });
		window.addEventListener('click', onClick, true);
	})();
})();
