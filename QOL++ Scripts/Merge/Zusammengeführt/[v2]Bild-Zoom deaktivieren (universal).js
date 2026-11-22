// ==UserScript==
// @name         Bild-Zoom deaktivieren (universal)
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2
// @description  Deaktiviert Zoom auf Bildern: Strg+Scroll, Doppelklick, Pinch-Zoom, sowie Klick-Lightboxen (auch bei verlinkten Bildern)
// @match        *://*/*
// @icon         https://raw.githubusercontent.com/tophf/mpiv/master/icon.png
// @run-at       document-start
// @grant        none
// @tag          Eigene Scripts
// ==/UserScript==

(function () {
	'use strict';

	// Nächstgelegenes Bild (inkl. <picture>) zum Ziel finden
	const imgOf = (el) => {
		if (!el || typeof el.closest !== 'function') return null;
		return el.closest('img') || el.closest('picture');
	};

	// Verlinkte Bilder: Navigation bleibt, Seiten-Handler werden blockiert
	const isInLink = (el) => !!(el && el.closest && el.closest('a[href]'));

	// Vollständig blockieren: Default-Aktion und Propagation
	const stopAll = (e) => {
		e.preventDefault();
		e.stopImmediatePropagation();
	};

	// Nur Propagation stoppen: Link-Navigation bleibt erhalten
	const stopPropOnly = (e) => {
		e.stopImmediatePropagation();
	};

	// 1) Strg/Cmd + Mausrad über Bildern
	window.addEventListener('wheel', (e) => {
		if ((e.ctrlKey || e.metaKey) && imgOf(e.target)) stopAll(e);
	}, { capture: true, passive: false });

	// 2) Doppelklick auf Bildern
	window.addEventListener('dblclick', (e) => {
		if (imgOf(e.target)) stopAll(e);
	}, { capture: true });

	// 3) Klicks auf Bilder: Lightbox-Auslöser blockieren
	//    Bilder ohne Link: komplett blockieren
	//    Bilder mit Link: nur Seiten-Handler blockieren, Navigation bleibt
	const onImgClick = (e) => {
		const img = imgOf(e.target);
		if (!img) return;
		if (isInLink(img)) stopPropOnly(e);
		else stopAll(e);
	};
	window.addEventListener('click', onImgClick, { capture: true });

	// 4) Lightboxen, die schon auf mousedown/pointerdown reagieren
	['mousedown', 'pointerdown', 'mouseup', 'pointerup'].forEach((type) => {
		window.addEventListener(type, (e) => {
			if (imgOf(e.target)) stopPropOnly(e);
		}, { capture: true });
	});

	// 5) Pinch-Zoom per Multitouch auf Bildern
	const onMultiTouch = (e) => {
		if (e.touches && e.touches.length > 1 && imgOf(e.target)) stopAll(e);
	};
	window.addEventListener('touchstart', onMultiTouch, { capture: true, passive: false });
	window.addEventListener('touchmove', onMultiTouch, { capture: true, passive: false });

	// 6) Safari-Gesten (Trackpad / iOS)
	['gesturestart', 'gesturechange', 'gestureend'].forEach((type) => {
		window.addEventListener(type, (e) => {
			if (imgOf(e.target)) stopAll(e);
		}, { capture: true, passive: false });
	});

	// 7) CSS: Pinch-Zoom per touch-action unterbinden, Scrollen bleibt erhalten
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
})();