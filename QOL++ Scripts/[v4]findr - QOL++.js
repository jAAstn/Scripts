// ==UserScript==
// @name         findr - QOL++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      4
// @description  Entfernt Advertisement-, Sponsored-Content- und leere Spacer-Divs auf findr.to, ergänzt an jeder Album- und Datei-Karte einen Button, der direkt zur Original-Quelle führt, und hängt bei Suchen immer den Provider-Filter exclude_provider an (auch an die Suchanfragen der Seite)
// @match        https://findr.to/*
// @run-at       document-start
// @grant        none
// @tag          Eigene Scripts
// @icon         https://findr.to/favicon-32x32.png
// ==/UserScript==

(function () {
	'use strict';

	/* ================================================================== */
	/*  Suche: Provider-Filter immer anhängen                             */
	/* ================================================================== */

	const SEARCH_PATH = '/search';
	const EXCLUDE_VALUE = 'turbo%2Cgoonbox%2Cmega%2Cerome';

	// Hängt exclude_provider immer ganz hinten an und entfernt eine vorhandene Angabe
	function withExcludeParam(url) {
		const params = url.search
		.slice(1)
		.split('&')
		.filter(part => part && !/^exclude_provider=/.test(part));

		params.push('exclude_provider=' + EXCLUDE_VALUE);
		url.search = params.join('&');
		return url;
	}

	// Für die Adresszeile: nur auf der Suchseite
	function getSearchRedirectTarget(href) {
		let url;
		try {
			url = new URL(href, location.href);
		} catch {
			return null;
		}

		if (url.host !== location.host) return null;
		if (url.pathname !== SEARCH_PATH) return null;
		if (!url.searchParams.has('q')) return null;

		const before = url.href;
		const after = withExcludeParam(url).href;
		return after === before ? null : after;
	}

	// Für Netzwerkanfragen der Seite: jede Same-Origin-Anfrage mit "q" bekommt den Filter
	function rewriteRequestUrl(raw) {
		try {
			const url = new URL(raw, location.href);
			if (url.host !== location.host) return raw;
			if (!url.searchParams.has('q')) return raw;

			const before = url.href;
			const after = withExcludeParam(url).href;
			return after === before ? raw : after;
		} catch {
			return raw;
		}
	}

	// URL für pushState/replaceState umschreiben, falls nötig
	function applySearchFilter(url) {
		if (!url) return url;
		try {
			return getSearchRedirectTarget(new URL(url, location.href).href) || url;
		} catch {
			return url;
		}
	}

	/* ------------------------------------------------------------------ */
	/*  fetch und XMLHttpRequest: Suchanfragen der Seite filtern          */
	/* ------------------------------------------------------------------ */

	const nativeFetch = window.fetch;
	window.fetch = function (input, init) {
		try {
			if (input instanceof Request) {
				const rewritten = rewriteRequestUrl(input.url);
				if (rewritten !== input.url) input = new Request(rewritten, input);
			} else {
				const raw = String(input);
				const rewritten = rewriteRequestUrl(raw);
				if (rewritten !== raw) input = rewritten;
			}
		} catch {
			/* bei Fehlern die Anfrage unverändert durchlassen */
		}
		return nativeFetch.call(this, input, init);
	};

	const nativeXhrOpen = XMLHttpRequest.prototype.open;
	XMLHttpRequest.prototype.open = function (method, url, ...rest) {
		try {
			url = rewriteRequestUrl(String(url));
		} catch {
			/* unverändert lassen */
		}
		return nativeXhrOpen.call(this, method, url, ...rest);
	};

	/* ------------------------------------------------------------------ */
	/*  History: Adresszeile stimmt, ohne Neuladen                        */
	/* ------------------------------------------------------------------ */

	const nativeReplaceState = history.replaceState;

	// Die Methoden so absichern, dass unser Filter immer die äußerste Schicht ist,
	// auch wenn die Seite (z. B. ihr Router) pushState/replaceState später selbst
	// überschreibt.
	function guardHistoryMethod(name) {
		const native = history[name];
		let current = native;
		let inside = false;

		function wrapper(state, title, url) {
			// Rekursion verhindern: wenn die Seite unseren Wrapper aufruft, direkt nativ weitergeben
			if (inside) return native.call(this, state, title, url);

			inside = true;
			try {
				return current.call(this, state, title, applySearchFilter(url));
			} finally {
				inside = false;
			}
		}

		Object.defineProperty(history, name, {
			configurable: true,
			enumerable: true,
			get() {
				return wrapper;
			},
			set(fn) {
				if (typeof fn === 'function') current = fn;
			}
		});
	}

	guardHistoryMethod('pushState');
	guardHistoryMethod('replaceState');

	// Erster Seitenaufruf: vollständiges Laden mit korrigierter URL, damit die
	// serverseitig gerenderte Ergebnisliste den Filter bereits enthält
	function enforceSearchFilterOnLoad() {
		const target = getSearchRedirectTarget(location.href);
		if (target) location.replace(target);
	}

	// Zurück/Vor: URL still korrigieren, ohne Neuladen
	function enforceSearchFilterSilently() {
		const target = getSearchRedirectTarget(location.href);
		if (target) nativeReplaceState.call(history, history.state, '', target);
	}

	window.addEventListener('popstate', enforceSearchFilterSilently);

	// Sofort beim Laden prüfen (document-start)
	enforceSearchFilterOnLoad();

	/* ================================================================== */
	/*  Quell-Button: Konfiguration                                       */
	/* ================================================================== */

	// true  = Button auch an Karten ergänzen, die bereits einen Quell-Link der Seite haben
	// false = nur Karten ohne vorhandenen Quell-Link bekommen den eigenen Button
	const ADD_ALWAYS = true;

	// Notnagel, falls die Quelle weder im DOM noch in den React-Props steht
	const RESOLVE_FROM_ALBUM_PAGE = true;
	const MAX_PARALLEL_FETCHES = 2;

	// Hosts, die auf einer Album-Seite verlinkt sind, aber keine Datei-Quelle darstellen
	const NON_SOURCE_HOSTS = [
		't.me',
		'telegram.me',
		'telegram.dog',
		'discord.gg',
		'discord.com',
		'twitter.com',
		'x.com',
		'instagram.com',
		'linktr.ee'
	];

	const SOURCE_BTN_ATTR = 'data-findr-source-btn';
	const SOURCE_BTN_CLASS =
		  'relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border-strong text-muted-foreground transition-colors hover:border-primary/40 hover:bg-surface-hover hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:h-10 sm:w-10';
	const EXTERNAL_ICON =
		  '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="h-4 w-4 shrink-0"><path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path></svg>';

	const SITE_HOST = location.host;
	const sourceCache = new Map();
	const fetchQueue = [];
	let activeFetches = 0;

	/* ================================================================== */
	/*  Quell-Button: Hilfsfunktionen                                     */
	/* ================================================================== */

	function externalUrl(href) {
		if (!href) return null;
		try {
			const url = new URL(href, location.href);
			if (url.protocol !== 'http:' && url.protocol !== 'https:') return null;
			if (url.host === SITE_HOST) return null;
			return url;
		} catch {
			return null;
		}
	}

	function isKnownNonSourceHost(url) {
		return NON_SOURCE_HOSTS.some(
			host => url.hostname === host || url.hostname.endsWith('.' + host)
		);
	}

	// Erster externer Link der Karte (falls die Seite selbst einen Quell-Link rendert)
	function findCardSourceUrl(card) {
		for (const link of card.querySelectorAll('a[href]')) {
			if (link.hasAttribute(SOURCE_BTN_ATTR)) continue;
			const url = externalUrl(link.getAttribute('href'));
			if (url) return url.href;
		}
		return null;
	}

	function findAlbumId(card) {
		const link = card.querySelector('a[href*="/albums/"]');
		if (!link) return null;
		const match = link.getAttribute('href').match(/\/albums\/([^/?#]+)/);
		return match ? match[1] : null;
	}

	function findCardRoot(control) {
		return (
			control.closest('.album-card-grid > div') ||
			control.closest('.album-card-grid > *') ||
			control.closest('.group')
		);
	}

	/* ------------------------------------------------------------------ */
	/*  Quelle direkt aus den React-Props der Karte (sofort verfügbar)    */
	/* ------------------------------------------------------------------ */

	function reactFiber(node) {
		for (const key of Object.keys(node)) {
			if (key.startsWith('__reactFiber$')) return node[key];
		}
		return null;
	}

	// Album-/Datei-Objekt im Fiber-Baum der Karte suchen; die Karten-Komponente
	// erhält { album | file, providerName } mit original_url bzw. source_link
	function itemFromFiber(fiber) {
		let firstItem = null;

		for (let depth = 0; fiber && depth < 40; depth++, fiber = fiber.return) {
			const props = fiber.memoizedProps;
			if (!props || typeof props !== 'object') continue;

			const item = props.album || props.file || props.item;
			if (!item || typeof item !== 'object' || !('id' in item)) continue;

			if (item.original_url || item.source_link) return item;
			if (!firstItem) firstItem = item;
		}

		return firstItem;
	}

	function sourceFromProps(item) {
		if (!item) return null;
		const url = externalUrl(item.original_url || item.source_link);
		return url ? url.href : null;
	}

	/* ------------------------------------------------------------------ */
	/*  Button                                                             */
	/* ------------------------------------------------------------------ */

	function createSourceButton(url) {
		const label = 'Quelle öffnen: ' + new URL(url).host;
		const button = document.createElement('a');

		button.setAttribute(SOURCE_BTN_ATTR, '');
		button.href = url;
		button.target = '_blank';
		button.rel = 'noreferrer noopener';
		button.className = SOURCE_BTN_CLASS;
		button.title = label;
		button.setAttribute('aria-label', label);
		// Akzentfarbe, damit der eigene Button nicht mit den Karten-Buttons verschwimmt
		button.style.color = 'var(--primary, #60a5fa)';
		button.style.borderColor = 'color-mix(in srgb, currentColor 45%, transparent)';
		button.innerHTML = EXTERNAL_ICON;
		button.addEventListener('click', event => event.stopPropagation());

		return button;
	}

	function addSourceButton(card, url) {
		if (!card.isConnected) return;
		if (card.querySelector('[' + SOURCE_BTN_ATTR + ']')) return;

		const row =
			  card.querySelector('.flex.items-center.justify-end') ||
			  card.querySelector('button[aria-label^="More actions for"]')?.parentElement ||
			  card.querySelector('button[aria-label^="Toggle album favorite"]')?.parentElement ||
			  card;

		row.appendChild(createSourceButton(url));
	}

	/* ================================================================== */
	/*  Quell-Button: Notnagel über die Album-Seite                       */
	/* ================================================================== */

	function resolveSourceUrl(albumId) {
		if (sourceCache.has(albumId)) return Promise.resolve(sourceCache.get(albumId));

		return new Promise(resolve => {
			fetchQueue.push({ albumId, resolve });
			pumpQueue();
		});
	}

	function pumpQueue() {
		while (activeFetches < MAX_PARALLEL_FETCHES && fetchQueue.length > 0) {
			const job = fetchQueue.shift();
			activeFetches++;

			fetchSourceFromAlbumPage(job.albumId)
				.then(
				url => {
					sourceCache.set(job.albumId, url);
					job.resolve(url);
				},
				() => {
					sourceCache.set(job.albumId, null);
					job.resolve(null);
				}
			)
				.finally(() => {
				activeFetches--;
				pumpQueue();
			});
		}
	}

	async function fetchSourceFromAlbumPage(albumId) {
		const response = await nativeFetch.call(window, '/albums/' + encodeURIComponent(albumId), {
			credentials: 'same-origin'
		});
		if (!response.ok) return null;

		return extractSourceUrl(await response.text());
	}

	function extractSourceUrl(html) {
		// 1. Strukturierte Daten (Next.js-/JSON-Payload)
		const keyed = html.match(/"(?:original_?url|source_?url|external_?url)"\s*:\s*"((?:[^"\\]|\\.)+)"/i);
		if (keyed) {
			const url = externalUrl(unescapeJsonString(keyed[1]));
			if (url) return url.href;
		}

		// 2. Gerendertes Markup der Album-Seite
		const doc = new DOMParser().parseFromString(html, 'text/html');
		let fallback = null;

		for (const link of doc.querySelectorAll('a[href]')) {
			const url = externalUrl(link.getAttribute('href'));
			if (!url || isKnownNonSourceHost(url)) continue;

			if (/^\s*open on\b/i.test(link.textContent || '')) return url.href;
			if (link.querySelector('svg path[d="M7 7h10v10"]')) return url.href;
			if (!fallback && link.target === '_blank') fallback = url.href;
		}

		return fallback;
	}

	function unescapeJsonString(value) {
		return value
			.replace(/\\u002F/gi, '/')
			.replace(/\\\//g, '/')
			.replace(/\\"/g, '"');
	}

	/* ================================================================== */
	/*  Quell-Button: Album- und Datei-Karten (inkl. Nachladen)           */
	/* ================================================================== */

	function enhanceCards() {
		const controls = document.querySelectorAll(
			'button[aria-label^="More actions for"], button[aria-label^="Toggle album favorite"]'
		);

		for (const control of controls) {
			const card = findCardRoot(control);
			if (!card) continue;
			if (card.querySelector('[' + SOURCE_BTN_ATTR + ']')) continue;

			// 1. Quelle aus den React-Props (Album: original_url, Datei: source_link)
			const fiber = reactFiber(control);
			const item = fiber ? itemFromFiber(fiber) : null;

			// Datei-Karten verlinken nicht auf /albums/, deshalb zählt auch das
			// gefundene Album-/Datei-Objekt als Nachweis für eine Karte
			if (!item && !card.querySelector('a[href*="/albums/"]')) continue;

			const sourceUrl = sourceFromProps(item) || findCardSourceUrl(card);

			if (sourceUrl) {
				if (ADD_ALWAYS || !findCardSourceUrl(card)) addSourceButton(card, sourceUrl);
				continue;
			}

			// Vor der Hydration fehlen die Props noch -> nächster Durchlauf
			if (!fiber || item) continue;
			if (!RESOLVE_FROM_ALBUM_PAGE) continue;
			if (card.dataset.findrSourceState) continue;

			const albumId = findAlbumId(card);
			if (!albumId) continue;

			card.dataset.findrSourceState = 'pending';
			resolveSourceUrl(albumId).then(url => {
				card.dataset.findrSourceState = url ? 'resolved' : 'missing';
				if (url) addSourceButton(card, url);
			});
		}
	}

	/* ================================================================== */
	/*  Ad-Cleanup                                                        */
	/* ================================================================== */

	function isTrulyEmpty(el) {
		// Kein sichtbarer Text und keine Kind-Elemente
		if (el.children.length > 0) return false;
		if (el.textContent.trim().length > 0) return false;
		return true;
	}

	function cleanUp() {
		// 1. Advertisement-Sections komplett entfernen
		document
			.querySelectorAll('section[aria-label="Advertisement"]')
			.forEach(el => el.remove());

		// 2. Sponsored-content-Sections prüfen
		document
			.querySelectorAll('section[aria-label="Sponsored content"]')
			.forEach(section => {
			const wrapper = section.closest('div.col-span-full.my-1');
			if (wrapper) {
				wrapper.remove();
			} else {
				section.remove();
			}
		});

		// 3. Leere Spacer-Divs entfernen
		document
			.querySelectorAll('div.col-span-full.my-2.py-2')
			.forEach(div => {
			if (isTrulyEmpty(div)) {
				div.remove();
			}
		});
	}

	/* ================================================================== */
	/*  Start                                                             */
	/* ================================================================== */

	function run() {
		cleanUp();
		enhanceCards();
	}

	// Sofort ausführen
	run();

	// MutationObserver für SPA / dynamisches Nachladen
	const observer = new MutationObserver(() => {
		if (observer._t) return;
		observer._t = true;
		requestAnimationFrame(() => {
			observer._t = false;
			run();
		});
	});

	function startObserver() {
		if (document.documentElement) {
			observer.observe(document.documentElement, {
				childList: true,
				subtree: true
			});
			run();
		} else {
			requestAnimationFrame(startObserver);
		}
	}
	startObserver();

	// Hydration ändert nicht zwingend das DOM -> in den ersten Sekunden
	// zusätzlich scannen, damit die Buttons sofort nach dem Laden stehen
	let earlyScans = 0;
	const earlyScanTimer = setInterval(() => {
		run();
		if (++earlyScans >= 20) clearInterval(earlyScanTimer); // ~10 s
	}, 500);
	document.addEventListener('DOMContentLoaded', run, { once: true });
	window.addEventListener('load', run, { once: true });
})();