// ==UserScript==
// @name         RIPNSFW – Verhindert ExoClick/Pemsrv-Popunder
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1
// @description  Verhindert, dass ein Klick auf ripnsfw.com plötzlich auf eine Werbeseite umleitet (ExoClick/Pemsrv-Popunder).
// @match        *://ripnsfw.com/*
// @match        *://*.ripnsfw.com/*
// @icon         https://ripnsfw.com/favicon.ico
// @run-at       document-start
// @grant        none
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(function () {
	'use strict';

	// Werbe-Zonen des Popunders (Desktop, Mobil, Download). Neue Zonen hier ergänzen.
	const ZONES = [6064550, 6064672, 6064836, 6064840];

	// ---------------------------------------------------------------------------
	// 1) Der Seite selbst sagen, dass der Popunder aus ist.
	//    index-*.js liest dieses Flag, bevor es den Popunder initialisiert.
	// ---------------------------------------------------------------------------
	try {
		window.__RIPNSFW_EXOCLICK_POPUNDER_ENABLED__ = false;
	} catch (err) {
		/* wenn das Flag nicht gesetzt werden kann, greifen die anderen Sperren */
	}

	// ---------------------------------------------------------------------------
	// 2) Capping-Cookie vorbelegen: "Werbung wurde schon gezeigt".
	//    Der Popunder prüft vor jedem Klick zone-cap-<zone>. Steht dort ein Wert
	//    >= frequency_count (hier 1), bricht er ab, ohne den Klick zu kapern.
	// ---------------------------------------------------------------------------
	let lastCap = 0;

	function blockCapping(force) {
		const now = Date.now();
		if (!force && now - lastCap < 2000) return;
		lastCap = now;

		const expires = new Date(now + 365 * 24 * 60 * 60 * 1000).toUTCString();
		const value = encodeURIComponent('999;' + Math.floor(now / 1000));

		for (const zone of ZONES) {
			try {
				document.cookie =
					'zone-cap-' + zone + '=' + value +
					'; expires=' + expires + '; path=/; SameSite=Lax';
			} catch (err) {
				/* Cookies gesperrt: dann greifen Flag, Skript-Entfernung und window.open-Sperre */
			}
		}
	}

	blockCapping(true);

	// ---------------------------------------------------------------------------
	// 3) Popunder-Skripte gar nicht erst ausführen: beim Einfügen wieder entfernen.
	// ---------------------------------------------------------------------------
	const POPUNDER_SELECTOR =
		  'script[src*="popunder1000.js"], #popmagicldr, #popmagicldr-download';

	function sweep(root) {
		const scope = root && root.querySelectorAll ? root : document;

		if (scope.matches && scope.matches(POPUNDER_SELECTOR)) {
			scope.remove();
			return;
		}

		scope.querySelectorAll(POPUNDER_SELECTOR).forEach(function (el) {
			el.remove();
		});
	}

	try {
		new MutationObserver(function (mutations) {
			for (const mutation of mutations) {
				for (const node of mutation.addedNodes) {
					if (node.nodeType === 1) sweep(node);
				}
			}
		}).observe(document, { childList: true, subtree: true });
	} catch (err) {
		/* ohne Observer läuft die Sperre weiterhin über die Intervalle unten */
	}

	// ---------------------------------------------------------------------------
	// 4) window.open auf bekannte Werbe-Hosts sperren (auch "_self"-Umleitungen).
	//    Normale Links, Videos und Share-Funktionen bleiben unberührt.
	// ---------------------------------------------------------------------------
	const AD_HOST =
		  /(^|\.)(pemsrv\.com|exdynsrv\.com|exosrv\.com|exoclick\.com|exacdn\.com|opoxv\.com)$/i;
	const POPUP_WINDOW_NAME = /^ok_\d+$/;

	const nativeOpen = window.open;

	window.open = function (url, target, features) {
		try {
			if (url) {
				const destination = new URL(String(url), location.href);
				if (AD_HOST.test(destination.hostname)) return null;
			}
			if (typeof target === 'string' && POPUP_WINDOW_NAME.test(target)) return null;
		} catch (err) {
			/* bei unklaren Argumenten normal durchreichen */
		}

		if (arguments.length <= 1) return nativeOpen.call(this, url);
		if (arguments.length === 2) return nativeOpen.call(this, url, target);
		return nativeOpen.call(this, url, target, features);
	};

	// ---------------------------------------------------------------------------
	// 5) Cookie und Skript-Entfernung aktuell halten (SPA-Navigation, spätes Laden).
	// ---------------------------------------------------------------------------
	window.addEventListener('click', function () { blockCapping(false); }, true);
	window.addEventListener('popstate', function () { blockCapping(true); });

	document.addEventListener('DOMContentLoaded', function () {
		blockCapping(true);
		sweep(document);
	});

	window.addEventListener('load', function () {
		blockCapping(true);
		sweep(document);
	});

	setInterval(function () {
		blockCapping(false);
		sweep(document);
	}, 5000);
})();
