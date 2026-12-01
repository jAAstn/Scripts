// ==UserScript==
// @name         RIPNSFW – QOL++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1
// @description  Verhindert ExoClick/Pemsrv-Popunder-Weiterleitungen und verlinkt Karten mit Dateigrößen-Anzeige direkt auf balbums.st (Video-ID)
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

	/* ================================================================== */
	/*  Modul 1: Popunder-Schutz (ExoClick / Pemsrv)                      */
	/* ================================================================== */

	function initPopunderBlock() {
		// Werbe-Zonen des Popunders (Desktop, Mobil, Download). Neue Zonen hier ergänzen.
		const ZONES = [6064550, 6064672, 6064836, 6064840];

		// 1) Der Seite selbst sagen, dass der Popunder aus ist.
		//    index-*.js liest dieses Flag, bevor es den Popunder initialisiert.
		try {
			window.__RIPNSFW_EXOCLICK_POPUNDER_ENABLED__ = false;
		} catch (err) {
			/* wenn das Flag nicht gesetzt werden kann, greifen die anderen Sperren */
		}

		// 2) Capping-Cookie vorbelegen: "Werbung wurde schon gezeigt".
		//    Der Popunder prüft vor jedem Klick zone-cap-<zone>. Steht dort ein Wert
		//    >= frequency_count (hier 1), bricht er ab, ohne den Klick zu kapern.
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

		// 3) Popunder-Skripte gar nicht erst ausführen: beim Einfügen wieder entfernen.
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

		// 4) window.open auf bekannte Werbe-Hosts sperren (auch "_self"-Umleitungen).
		//    Normale Links, Videos und Share-Funktionen bleiben unberührt.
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

		// 5) Cookie und Skript-Entfernung aktuell halten (SPA-Navigation, spätes Laden).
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
	}

	/* ================================================================== */
	/*  Modul 2: balbums.st-Links für Karten mit Größenanzeige            */
	/* ================================================================== */

	function initBalbumsBlock() {
		const URL_TEMPLATE = 'https://balbums.st/?search={id}&mode=broad&per=100&sort=latest';

		// Der grün markierte Bereich: <div class="relative aspect-video w-full bg-zinc-900 overflow-hidden">
		const THUMB_SELECTOR = 'div.aspect-video.bg-zinc-900.overflow-hidden';

		// Die Dateigrößen-Anzeige unten rechts:
		// <div class="absolute bottom-2 right-2 … pointer-events-none cursor-default z-10">
		//   <svg class="lucide lucide-hard-drive …"></svg><span>1.8 GB</span>
		// </div>
		const SIZE_BADGE_SELECTOR =
			  'div.bottom-2.right-2.pointer-events-none.z-10, svg.lucide-hard-drive';

		// Fallback, falls sich die Klassen ändern: reiner Text wie "1.8 GB"
		const SIZE_TEXT_RE = /^\s*[\d.,]+\s*(?:GB|MB|TB|KB)\s*$/i;

		const buildUrl = (id) => URL_TEMPLATE.replace('{id}', encodeURIComponent(id));

		/** Hat die Karte die Größenanzeige? Nur dann wird auf balbums verlinkt. */
		function hasSizeBadge(card) {
			if (card.querySelector(SIZE_BADGE_SELECTOR)) return true;

			const spans = card.querySelectorAll('span');
			for (const el of spans) {
				if (SIZE_TEXT_RE.test(el.textContent || '')) return true;
			}
			return false;
		}

		/** Video-ID aus der Karte holen: <span class="font-mono ...">#12052305</span> → 12052305 */
		function getVideoId(card) {
			if (!card) return null;
			// Bereits ermittelte ID an der Karte cachen (Span wird ja zum <a> umgebaut)
			if (card.dataset.balbumsId) return card.dataset.balbumsId;

			const span = card.querySelector('span.font-mono');
			let raw = span ? span.textContent : '';

			// Fallback, falls die ID-Span (noch) nicht da ist: Alt-Text / Thumb-URL des Bildes
			if (!raw) {
				const img = card.querySelector('img[alt], img[src]');
				if (img) raw = img.getAttribute('alt') || img.getAttribute('src') || '';
			}

			const match = raw.match(/\d+/);
			if (!match) return null;

			card.dataset.balbumsId = match[0];
			return match[0];
		}

		/* -------------------------------------------------------------- */
		/* 1) Vorschaubild bekommt einen echten <a href="…"> (Overlay)     */
		/* -------------------------------------------------------------- */
		function addThumbLink(card) {
			const thumb = card.querySelector(THUMB_SELECTOR);
			if (!thumb) return;

			// Keine Größenanzeige → balbums-Link wieder entfernen, Seite leitet normal weiter
			if (!hasSizeBadge(card)) {
				removeThumbLink(card);
				return;
			}

			const id = getVideoId(card);
			if (!id) return;

			const url = buildUrl(id);

			// Schon verlinkt? → nur href aktuell halten
			const existing = thumb.querySelector(':scope > a[data-balbums-thumb]');
			if (existing) {
				if (existing.getAttribute('href') !== url) existing.setAttribute('href', url);
				return;
			}

			// Falls das Thumbnail selbst schon in einem <a> steckt: dieses umbiegen (kein verschachteltes <a>)
			const parentLink = thumb.closest('a');
			if (parentLink) {
				if (!parentLink.dataset.balbumsThumb) {
					parentLink.dataset.balbumsOriginalHref = parentLink.getAttribute('href') || '';
				}
				parentLink.href = url;
				parentLink.dataset.balbumsThumb = '1';
				return;
			}

			// Overlay-Link: das Eltern-div ist bereits "relative",
			// liegt damit über dem Bild, aber unter den z-10 Buttons (Herz / Play-Preview).
			const link = document.createElement('a');
			link.href = url;
			link.dataset.balbumsThumb = '1';
			link.setAttribute('aria-label', 'Auf balbums.st suchen: ' + id);
			link.style.cssText =
				'position:absolute;inset:0;z-index:1;display:block;border-radius:inherit;' +
				'cursor:pointer;-webkit-tap-highlight-color:transparent;';

			thumb.appendChild(link);
		}

		function removeThumbLink(card) {
			const thumb = card.querySelector(THUMB_SELECTOR);
			if (!thumb) return;

			const overlay = thumb.querySelector(':scope > a[data-balbums-thumb]');
			if (overlay) overlay.remove();

			const wrapped = thumb.closest('a[data-balbums-thumb]');
			if (wrapped) {
				if (wrapped.dataset.balbumsOriginalHref) {
					wrapped.setAttribute('href', wrapped.dataset.balbumsOriginalHref);
				} else {
					wrapped.removeAttribute('href');
				}
				delete wrapped.dataset.balbumsThumb;
				delete wrapped.dataset.balbumsOriginalHref;
			}
		}

		/* -------------------------------------------------------------- */
		/* 2) Die ID (#12052305) als echten Link auf balbums anzeigen      */
		/* -------------------------------------------------------------- */
		function linkifyId(card) {
			const span = card.querySelector('span.font-mono');
			if (!span) return;

			if (!hasSizeBadge(card)) {
				unlinkifyId(card);
				return;
			}

			const id = getVideoId(card);
			if (!id) return;

			const url = buildUrl(id);

			if (span.tagName === 'A') {
				if (span.getAttribute('href') !== url) span.setAttribute('href', url);
				return;
			}

			const link = document.createElement('a');
			link.href = url;
			link.target = '_blank';
			link.rel = 'noopener noreferrer';
			link.title = url;
			link.dataset.balbumsId = id;
			link.dataset.balbumsClass = span.className;
			link.className =
				span.className +
				' hover:text-pink-300 hover:underline underline-offset-2 transition-colors';
			link.textContent = span.textContent.trim(); // z. B. "#12052305"

			span.replaceWith(link);
		}

		/** Umbau rückgängig machen, wenn die Größenanzeige (nicht mehr) da ist */
		function unlinkifyId(card) {
			const link = card.querySelector('a[data-balbums-id]');
			if (!link) return;

			const span = document.createElement('span');
			span.className =
				link.dataset.balbumsClass ||
				'font-mono text-[11px] text-zinc-400 font-medium cursor-default';
			span.textContent = link.textContent;

			link.replaceWith(span);
		}

		function processCards() {
			document.querySelectorAll('article').forEach((card) => {
				addThumbLink(card);
				linkifyId(card);
			});
		}

		/* -------------------------------------------------------------- */
		/* 3) ripnsfw den Klick nicht zusätzlich abfangen lassen           */
		/*    (kein preventDefault → der echte href wird normal geöffnet)  */
		/* -------------------------------------------------------------- */
		function handleClick(event) {
			const target = event.target;
			if (!(target instanceof Element)) return;
			if (!target.closest('a[data-balbums-thumb]')) return;

			// Nur die Weiterleitung der Seite stoppen, die Standard-Aktion des Links bleibt erhalten:
			// Linksklick = gleicher Tab, Mittelklick / Strg- / Shift-Klick = neuer Tab (Browser-Default).
			event.stopPropagation();
			event.stopImmediatePropagation();
		}

		document.addEventListener('click', handleClick, true);
		document.addEventListener('auxclick', handleClick, true);

		/* -------------------------------------------------------------- */
		/* 4) Auch für nachgeladene / nachgerenderte Karten                */
		/* -------------------------------------------------------------- */
		let scheduled = false;
		function scheduleProcess() {
			if (scheduled) return;
			scheduled = true;
			requestAnimationFrame(() => {
				scheduled = false;
				processCards();
			});
		}

		// Beobachten am documentElement, weil bei document-start noch kein <body> existiert
		new MutationObserver(scheduleProcess).observe(document.documentElement, {
			childList: true,
			subtree: true,
		});

		// Sicherheitsnetz für SPA-Navigationen
		window.addEventListener('popstate', scheduleProcess);

		// Erster Durchlauf: sofort, falls das DOM schon da ist, sonst nach DOMContentLoaded
		if (document.body) {
			processCards();
		} else {
			document.addEventListener('DOMContentLoaded', processCards, { once: true });
		}
	}

	/* ================================================================== */
	/*  Start                                                             */
	/* ================================================================== */

	initPopunderBlock();
	initBalbumsBlock();
})();