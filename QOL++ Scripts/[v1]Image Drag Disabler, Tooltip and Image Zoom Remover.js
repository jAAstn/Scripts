// ==UserScript==
// @name         Image Drag Disabler, Tooltip and Image Zoom Remover
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1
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
/*
 * Zusammengeführt aus:
 *  - Tooltip & Image/Link Drag Disabler (v1)
 *  - Bild-Zoom deaktivieren (universal) (v2)
 */

(function() {
	'use strict';

	const host = location.hostname;
	let menuIdTooltip = null;
	let menuIdZoom = null;

	// --- MENÜ-LOGIK & SPEICHER-FUNKTION ---
	function toggleExclusion(key) {
		let list = GM_getValue(key, []) || [];
		const isExcluded = list.includes(host);

		if (isExcluded) {
			list = list.filter(site => site !== host);
		} else {
			list.push(host);
		}

		GM_setValue(key, list);
		updateMenus();

		setTimeout(() => {
			location.reload();
		}, 500);
	}

	function updateMenus() {
		// Tooltip / Link-Drag
		if (menuIdTooltip !== null) {
			GM_unregisterMenuCommand(menuIdTooltip);
		}
		const ttList = GM_getValue("excluded_sites", []) || [];
		const ttExcluded = ttList.includes(host);
		menuIdTooltip = GM_registerMenuCommand(
			ttExcluded ? "✅ Remove site from exclusions (Tooltip/Link Drag)" : "🚫 Exclude this site (Tooltip/Link Drag)",
			() => toggleExclusion("excluded_sites")
		);

		// Image Zoom
		if (menuIdZoom !== null) {
			GM_unregisterMenuCommand(menuIdZoom);
		}
		const zoomList = GM_getValue("excluded_zoom_sites", []) || [];
		const zoomExcluded = zoomList.includes(host);
		menuIdZoom = GM_registerMenuCommand(
			zoomExcluded ? "✅ Remove site from exclusions (Image Zoom)" : "🚫 Exclude this site (Image Zoom)",
			() => toggleExclusion("excluded_zoom_sites")
		);
	}
	updateMenus();

	// --- HAUPTSCRIPT ABBRUCHBEDINGUNGEN ---
	const ttExcluded = (GM_getValue("excluded_sites", []) || []).includes(host);
	const zoomExcluded = (GM_getValue("excluded_zoom_sites", []) || []).includes(host);

	// --- TOOLTIP & DRAG SCHUTZ ---
	if (!ttExcluded) {
		document.addEventListener('mouseover', function(e) {
			const target = e.target;

			const titleElement = e.target.closest('[title]');
			if (titleElement) {
				titleElement.dataset.originalTitle = titleElement.getAttribute('title');
				titleElement.setAttribute('title', '');
			}

			if (target.tagName === 'IMG') {
				target.style.webkitUserDrag = 'none';
				const parentLink = target.closest('a');
				if (parentLink) {
					parentLink.style.webkitUserDrag = 'none';
				}
			}
		}, true);
		document.addEventListener('mouseout', function(e) {
			const target = e.target;

			const titleElement = e.target.closest('[title]');
			if (titleElement && titleElement.dataset.originalTitle) {
				titleElement.setAttribute('title', titleElement.dataset.originalTitle);
			}

			if (target.tagName === 'IMG') {
				target.style.webkitUserDrag = '';
				const parentLink = target.closest('a');
				if (parentLink) {
					parentLink.style.webkitUserDrag = '';
				}
			}
		}, true);
	}

	// --- IMAGE ZOOM SCHUTZ ---
	if (!zoomExcluded) {
		const imgOf = (el) => {
			if (!el || typeof el.closest !== 'function') return null;
			return el.closest('img') || el.closest('picture');
		};

		const isInLink = (el) => !!(el && el.closest && el.closest('a[href]'));

		const stopAll = (e) => {
			e.preventDefault();
			e.stopImmediatePropagation();
		};

		const stopPropOnly = (e) => {
			e.stopImmediatePropagation();
		};

		window.addEventListener('wheel', (e) => {
			if ((e.ctrlKey || e.metaKey) && imgOf(e.target)) stopAll(e);
		}, { capture: true, passive: false });

		window.addEventListener('dblclick', (e) => {
			if (imgOf(e.target)) stopAll(e);
		}, { capture: true });

		const onImgClick = (e) => {
			const img = imgOf(e.target);
			if (!img) return;
			if (isInLink(img)) stopPropOnly(e);
			else stopAll(e);
		};
		window.addEventListener('click', onImgClick, { capture: true });

		['mousedown', 'pointerdown', 'mouseup', 'pointerup'].forEach((type) => {
			window.addEventListener(type, (e) => {
				if (imgOf(e.target)) stopPropOnly(e);
			}, { capture: true });
		});

		const onMultiTouch = (e) => {
			if (e.touches && e.touches.length > 1 && imgOf(e.target)) stopAll(e);
		};
		window.addEventListener('touchstart', onMultiTouch, { capture: true, passive: false });
		window.addEventListener('touchmove', onMultiTouch, { capture: true, passive: false });

		['gesturestart', 'gesturechange', 'gestureend'].forEach((type) => {
			window.addEventListener(type, (e) => {
				if (imgOf(e.target)) stopAll(e);
			}, { capture: true, passive: false });
		});

		const style = document.createElement('style');
		style.textContent = `
    img, picture {
      touch-action: pan-x pan-y !important;
    }
    img[style*="zoom"], img[class*="zoom" i] {
      cursor: default !important;
    }
		`;
		const attachStyle = () => (document.head || document.documentElement).appendChild(style);
		if (document.head) attachStyle();
		else document.addEventListener('DOMContentLoaded', attachStyle, { once: true });
	}
})();
