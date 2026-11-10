// ==UserScript==
// @name         balbums - Random Pages
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2
// @description  Random AN: zufällige Seiten werden beim Scrollen nachgeladen. Random AUS: die nächste Seite wird der Reihe nach nachgeladen (1→2→3→4…). Klicks auf Seitenzahlen springen im Random-Modus auf Zufallsseiten. Schalter: 🎲-Button unten rechts.
// @match        https://balbums.st/*
// @match        https://www.balbums.st/*
// @grant        none
// @run-at       document-start
// @tag          Eigene Scripts
// @icon         https://i.imgur.com/CaXIHsn.png
// ==/UserScript==

(function () {
	'use strict';

	const KEY = 'balbums_random_sort';
	const AUTOLOAD = true; // false = kein automatisches Nachladen (z. B. wenn Pagetual das übernimmt)
	// v2.1: nur auf der Index-Route nachladen. /live schreibt sein Grid alle 5 s per
	// innerHTML neu, /topalbums & Co. haben weder Album-Grid noch ?page=-Paginierung.
	const INDEX_ONLY = true;
	const isIndexRoute = () => {
		if (!INDEX_ONLY) return true;
		return location.pathname.replace(/\/+$/, '') === '';
	};
	const CARD_SEL = 'a[href*="bunkr.cr/a/"]';
	const REWRITE_TTL = 3000;   // ms: identische Requests bekommen kurz dieselbe Zufallsseite
	const EMPTY_LIMIT = 3;      // nach X leeren Ladungen Backoff
	const log = (...a) => console.log('[balbums]', ...a);

	const isRandom = () => { try { return localStorage.getItem(KEY) === '1'; } catch (e) { return false; } };
	const setRandom = on => {
		try { if (on) localStorage.setItem(KEY, '1'); else localStorage.removeItem(KEY); } catch (e) {}
		log('Modus:', on ? 'AN' : 'AUS');
		updateButtons();
	};

	// ---------- URL-Normalisierung (Query/Hash ignorieren) ----------
	const normHref = a => {
		const raw = (a && a.getAttribute && a.getAttribute('href')) || (a && a.href) || '';
		try { const u = new URL(raw, location.href); u.search = ''; u.hash = ''; return u.href; }
		catch (e) { return String(raw); }
	};

	// ---------- Gesamtseitenzahl ----------
	let totalPages = 0, lastParse = 0;
	function getTotalPages() {
		const now = Date.now();
		if (totalPages > 0 && now - lastParse < 5000) return totalPages;
		lastParse = now;
		if (document.body) {
			// textContent statt innerText (kein Reflow), EN + DE
			const txt = document.body.textContent || '';
			const m = txt.match(/page\s+\d+\s+of\s+(\d+)/i)          // v2.0: "Page 1 of 20499"
				|| txt.match(/page\s+\d+\s*\/\s*(\d+)/i)   // v2.1: "PAGE 1 / 20454"
				|| txt.match(/seite\s+\d+\s+von\s+(\d+)/i);
			if (m) { totalPages = parseInt(m[1], 10); return totalPages; }
		}
		let max = 0;
		document.querySelectorAll('a[href*="page="]').forEach(a => {
			const pm = (a.getAttribute('href') || '').match(/[?&]page=(\d+)/);
			if (pm) max = Math.max(max, parseInt(pm[1], 10));
		});
		totalPages = max;
		return totalPages;
	}

	// ---------- Seitenverfolgung (Sequenz-Modus) ----------
	function currentPageNumber() {
		try {
			const m = location.href.match(/[?&]page=(\d+)/);
			return m ? Math.max(1, parseInt(m[1], 10)) : 1;
		} catch (e) { return 1; }
	}
	let lastUrlPage = 0;      // Seitenzahl, wie sie zuletzt in der URL stand
	let lastLoadedPage = 1;   // letzte per Scrollen nachgeladene Seite (Sequenz-Modus)
	let endReached = false;   // letzte Seite erreicht -> nicht mehr weiterladen
	function syncFromUrl() {
		const p = currentPageNumber();
		if (p !== lastUrlPage) {
			lastUrlPage = p;
			lastLoadedPage = p;   // Sequenz startet immer bei der aktuell aufgerufenen Seite
			endReached = false;
			log('Sequenz-Basis: Seite', p);
		}
	}

	// ---------- Zufallsseiten ohne Wiederholung (Fisher-Yates) ----------
	let queue = [];
	function refillQueue() {
		const n = Math.max(1, getTotalPages());
		queue = Array.from({ length: n }, (_, i) => i + 1);
		for (let i = queue.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[queue[i], queue[j]] = [queue[j], queue[i]];
		}
	}
	const nextRandomPage = () => (queue.length || refillQueue(), queue.length ? queue.pop() : 1);

	// ---------- URL: NUR page=N -> zufällig (mit Kurzzeit-Cache) ----------
	const rewriteCache = new Map();
	function maybeRandomize(urlString) {
		if (!isRandom()) return urlString;
		try {
			const u = new URL(urlString, location.href);
			if (u.origin !== location.origin) return urlString;
			if (!u.searchParams.has('page')) return urlString;
			if (getTotalPages() <= 1) return urlString;

			const key = u.toString();
			const hit = rewriteCache.get(key);
			if (hit && Date.now() - hit.t < REWRITE_TTL) return hit.url;

			const out = new URL(key, location.href);
			out.searchParams.set('page', String(nextRandomPage()));
			rewriteCache.set(key, { url: out.toString(), t: Date.now() });
			if (rewriteCache.size > 200) rewriteCache.clear();
			log('Request umgeschrieben ->', out.toString());
			return out.toString();
		} catch (e) { return urlString; }
	}

	// ---------- fetch / XHR abfangen ----------
	const nativeFetch = window.fetch;
	if (typeof nativeFetch === 'function') {
		window.fetch = function (input, init) {
			try {
				if (typeof input === 'string') {
					input = maybeRandomize(input);
				} else if (input && typeof input === 'object' && typeof input.url === 'string') {
					const n = maybeRandomize(input.url);
					if (n !== input.url) {
						try { input = new Request(n, input); } catch (e) {}
					}
				}
			} catch (e) { log('fetch-Fehler:', e); }
			return nativeFetch.call(this, input, init);
		};
	}

	const nativeOpen = XMLHttpRequest.prototype.open;
	XMLHttpRequest.prototype.open = function (method, url, ...rest) {
		try {
			if (typeof url === 'string' && String(method).toUpperCase() === 'GET') {
				url = maybeRandomize(url);
			}
		} catch (e) {}
		return nativeOpen.call(this, method, url, ...rest);
	};

	// ---------- Klick auf Seitenzahl -> Zufallsseite (nur Random-Modus) ----------
	document.addEventListener('click', e => {
		if (!isRandom()) return;
		try {
			const a = e.target && e.target.closest ? e.target.closest('a[href*="page="]') : null;
			if (!a || !a.href) return;
			const u = maybeRandomize(a.href);
			if (u === a.href) return;
			e.preventDefault();
			log('Pagination-Klick -> Zufallsseite:', u);
			location.href = u;
		} catch (err) { log('Klick-Fehler:', err); }
	}, true);

	// ---------- Grid-Container (gecacht) ----------
	let cachedGrid = null;
	function findGridIn(root) {
		let best = null, bestCount = 0;
		root.querySelectorAll('section, div, main, ul, ol').forEach(el => {
			let n = 0;
			for (const child of el.children) {
				if (child.matches && child.matches(CARD_SEL)) n++;
				else if (child.querySelector && child.querySelector(CARD_SEL)) n++;
			}
			if (n >= bestCount) { bestCount = n; best = el; } // letzter (innerster) gewinnt
		});
		return bestCount >= 3 ? best : null;
	}
	function gridContainer() {
		if (cachedGrid && cachedGrid.isConnected) return cachedGrid;
		cachedGrid = findGridIn(document);
		if (cachedGrid) {
			log('Grid-Container:', cachedGrid.tagName, '|', String(cachedGrid.className || ''));
			return cachedGrid;
		}
		const first = document.querySelector(CARD_SEL);
		cachedGrid = first && first.parentElement ? first.parentElement : null;
		return cachedGrid;
	}

	// ---------- Karten (Wrapper, nicht nur <a>) aus geparstem Dokument holen ----------
	function cardsFrom(doc) {
		const srcGrid = findGridIn(doc);
		if (srcGrid) {
			const kids = Array.from(srcGrid.children).filter(c => c.matches(CARD_SEL) || c.querySelector(CARD_SEL));
			if (kids.length) return kids;
		}
		return Array.from(doc.querySelectorAll(CARD_SEL));
	}

	// ---------- Automatisches Nachladen ----------
	// Random AN: zufällige Seiten. Random AUS: die nächste Seite der Reihe nach (1→2→3→4…)
	const seen = new Set();
	function scanExisting() {
		document.querySelectorAll(CARD_SEL).forEach(a => seen.add(normHref(a)));
		log('bereits angezeigt:', seen.size, 'Alben');
	}

	let loading = false;
	let emptyStreak = 0;
	let retryAt = 0;
	async function loadMorePage() {
		if (!AUTOLOAD || !isIndexRoute() || loading || endReached) return;
		if (Date.now() < retryAt) return;
		syncFromUrl(); // URL-Wechsel (z. B. normale Paginierung) erkennen
		loading = true;
		try {
			let pageNum;
			if (isRandom()) {
				pageNum = nextRandomPage();
			} else {
				pageNum = lastLoadedPage + 1;
				const tp = getTotalPages();
				if (tp > 0 && pageNum > tp) {
					endReached = true;
					log('Letzte Seite (' + tp + ') erreicht – kein weiteres Nachladen');
					return;
				}
			}
			const u = new URL(location.href);
			u.searchParams.set('page', String(pageNum));
			log('Nachladen -> ' + (isRandom() ? 'Zufallsseite' : 'Seite') + ' ' + pageNum);
			// nativeFetch: eigener Interceptor soll nicht nochmal randomisieren
			const res = await nativeFetch(u.toString());
			if (!res.ok) throw new Error('HTTP ' + res.status);
			const doc = new DOMParser().parseFromString(await res.text(), 'text/html');
			const grid = gridContainer();
			if (!grid) { log('Grid-Container nicht gefunden'); return; }

			const fetchedCards = cardsFrom(doc);
			let added = 0;
			fetchedCards.forEach(card => {
				const a = card.matches(CARD_SEL) ? card : card.querySelector(CARD_SEL);
				if (!a) return;
				const key = normHref(a);
				if (seen.has(key)) return;
				seen.add(key);
				grid.appendChild(card.cloneNode(true));
				added++;
			});
			if (sentinel && sentinel.isConnected) grid.appendChild(sentinel); // Sentinel bleibt am Ende

			// Sequenz-Modus: Fortschritt immer merken (auch bei 0 neuen Karten)
			if (!isRandom()) lastLoadedPage = pageNum;

			if (added === 0) {
				emptyStreak++;
				retryAt = Date.now() + Math.min(emptyStreak * 3000, 30000);
				log('Keine neuen Alben – Backoff', Math.min(emptyStreak * 3000, 30000), 'ms (Streak', emptyStreak + ')');
				// Sequenz-Modus: ganz leere Seite = hinter der letzten Seite
				if (!isRandom() && fetchedCards.length === 0) {
					endReached = true;
					log('Seite ' + pageNum + ' enthält keine Karten – Ende erreicht');
				}
			} else {
				emptyStreak = 0;
				retryAt = 0;
				log('Geladen:', added, 'neue Alben (Seite ' + pageNum + ')');
			}
		} catch (e) { log('Nachladen-Fehler:', e); }
		finally { loading = false; }
	}

	// ---------- Autoload via IntersectionObserver (+ Scroll-Fallback) ----------
	let sentinel = null;
	function ensureSentinel() {
		if (!isIndexRoute()) return;
		if (sentinel && sentinel.isConnected) return;
		const grid = gridContainer();
		if (!grid) return;
		sentinel = document.createElement('div');
		sentinel.id = 'balbums-sentinel';
		sentinel.style.cssText = 'height:1px;width:1px;';
		grid.appendChild(sentinel);
		if (io) io.observe(sentinel);
	}
	const nearBottom = () => window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 900;

	// Wichtig: kein isRandom()-Check mehr hier – loadMorePage() entscheidet selbst über den Modus
	const io = typeof IntersectionObserver !== 'undefined'
		? new IntersectionObserver(entries => {
			if (!AUTOLOAD) return;
			if (entries.some(en => en.isIntersecting)) loadMorePage();
		}, { rootMargin: '900px 0px' })
		: null;

	if (!io) {
		let lastScroll = 0;
		window.addEventListener('scroll', () => {
			if (!AUTOLOAD || loading) return;
			const now = Date.now();
			if (now - lastScroll < 400) return;
			lastScroll = now;
			if (nearBottom()) loadMorePage();
		}, { passive: true });
	}

	// ---------- Echte Duplikate entfernen (in beiden Modi) ----------
	function removeCard(a) {
		const grid = gridContainer();
		let el = a;
		while (el && grid && el.parentElement && el.parentElement !== grid) el = el.parentElement;
		(el || a).remove();
	}
	let dedupeScheduled = false;
	new MutationObserver(() => {
		if (dedupeScheduled) return;
		dedupeScheduled = true;
		requestAnimationFrame(() => {
			dedupeScheduled = false;
			const seenHrefs = new Set();
			document.querySelectorAll(CARD_SEL).forEach(a => {
				const key = normHref(a);
				if (seenHrefs.has(key)) removeCard(a);
				else seenHrefs.add(key);
			});
		});
	}).observe(document.documentElement, { childList: true, subtree: true });

	// ---------- Buttons ----------
	const btnStyle = 'border:none;border-radius:8px;padding:8px 12px;font:600 12px/1 ui-monospace,monospace;cursor:pointer;box-shadow:0 2px 8px rgba(0,0,0,.5);';
	function buildUI() {
		if (document.getElementById('balbums-random-ui')) return;
		const wrap = document.createElement('div');
		wrap.id = 'balbums-random-ui';
		wrap.style.cssText = 'position:fixed;bottom:14px;right:14px;z-index:999999;display:flex;flex-direction:column;gap:8px;align-items:flex-end;';

		const toggle = document.createElement('button');
		toggle.id = 'balbums-random-toggle';
		toggle.type = 'button';
		toggle.title = 'Random-Modus an-/ausschalten';
		toggle.setAttribute('aria-label', 'Random-Modus umschalten');
		toggle.style.cssText = btnStyle;
		toggle.addEventListener('click', () => {
			const on = !isRandom();
			setRandom(on);
			// Zustand neu aufsetzen: Sequenz startet bei der aktuell aufgerufenen Seite
			lastUrlPage = 0;
			syncFromUrl();
			emptyStreak = 0; retryAt = 0; endReached = false;
			ensureSentinel();
			if (nearBottom()) loadMorePage();
		});

		const jump = document.createElement('button');
		jump.id = 'balbums-random-jump';
		jump.type = 'button';
		jump.textContent = '🎲 Zufallsseite';
		jump.title = 'Zu einer zufälligen Seite springen';
		jump.setAttribute('aria-label', 'Zu einer zufälligen Seite springen');
		jump.style.cssText = btnStyle + 'background:#333;color:#fff;';
		jump.addEventListener('click', () => {
			const u = new URL(location.href);
			u.searchParams.set('page', String(nextRandomPage()));
			log('Sprung zu Zufallsseite', u.searchParams.get('page'));
			location.href = u.toString();
		});

		wrap.appendChild(toggle);
		wrap.appendChild(jump);
		(document.body || document.documentElement).appendChild(wrap);
		updateButtons();
	}
	function updateButtons() {
		const t = document.getElementById('balbums-random-toggle');
		if (!t) return;
		const on = isRandom();
		t.textContent = on ? '🎲 Random: AN' : '🎲 Random: AUS';
		t.style.background = on ? '#ccff00' : '#333';
		t.style.color = on ? '#000' : '#fff';
	}

	// ---------- Start ----------
	function boot() {
		log('v8 geladen – Modus:', isRandom() ? 'AN' : 'AUS', '| Autoload:', AUTOLOAD);
		log('totalPages:', getTotalPages());
		syncFromUrl(); // Sequenz-Basis aus aktueller URL (z. B. ?page=5 -> startet bei 6)
		buildUI();
		scanExisting();
		if (AUTOLOAD) ensureSentinel(); // Sentinel jetzt in BEIDEN Modi (Random + Sequenz)
	}
	if (document.readyState === 'loading') window.addEventListener('load', () => setTimeout(boot, 300));
	else setTimeout(boot, 300);
})();