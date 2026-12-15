// ==UserScript==
// @name         Eporner – Watch Later Full Shuffle
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      4.2
// @description  Lädt ALLE Watch-Later-/Playlist-Seiten und zeigt sie endlos an – optional gemischt, optional erst beim Scrollen. Filter/Sortierung ohne Reload im Batch-Modus.
// @match        https://www.eporner.com/profile/*/watch-later/*
// @match        https://www.eporner.com/profile/*/favourite-videos/*
// @match        https://www.eporner.com/profile/*/uploaded-videos/*
// @match        https://www.eporner.com/profile/*/watched-videos/*
// @match        https://www.eporner.com/profile/*/playlist/*/*
// @match        https://www.eporner.com/profile/*/playlist/*
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @connect eporner.com
// @connect      self
// @connect      *
// @icon         https://i.imgur.com/PasUU5B.png
// @tag          Eigene Scripts
// ==/UserScript==

(function () {
	'use strict';

	// ── Konfiguration ────────────────────────────────────────────────────────
	const BTN_ID          = 'wl-shuffle-btn';
	const ORIGINAL_BTN_ID = 'wl-original-btn';
	const MODE_BTN_ID     = 'wl-mode-btn';
	const RESET_BTN_ID    = 'wl-reset-btn';
	const INFO_ID         = 'wl-shuffle-info';
	const SKIP_KEY        = 'wl-skip-autostart';
	const AUTO_KEY        = 'wl-autostart';
	const AUTO_START_DEFAULT = false;  // Voreinstellung; überschreibbar per ⚡-Button
	const BATCH_SIZE      = 44;
	const LAZY_PAGES_PER_TRIGGER = 3; // wie viele Seiten der Lazy-Modus max. pro Trigger holt
	// ─────────────────────────────────────────────────────────────────────────

	let originalCards = null;  // Master-Kopie in Originalreihenfolge
	let allCards      = null;  // aktuell angezeigte Reihenfolge (Batch-Modus)
	let isLoading     = false;
	let autoStarted   = false;
	let currentIndex  = 0;
	let listBase      = null;  // Basis-URL der Liste (Pfad+Query) bei Filter/Sortierung ohne Reload

	// Batch-Modus: Playlist liegt komplett vor
	let batchObserver = null;
	let batchSentinel  = null;

	// Lazy-Modus: Seiten werden erst beim Scrollen nachgeladen
	let lazyObserver   = null;
	let lazySentinel   = null;
	let lazyPage       = 0;
	let lazyBusy       = false;
	let lazyEnded      = false;
	let lazyGeneration = 0;
	let lazySeenIds    = new Set();

	function sleep(ms) { return new Promise(r => setTimeout(r, ms)); }

	function shuffle(arr) {
		for (let i = arr.length - 1; i > 0; i--) {
			const j = Math.floor(Math.random() * (i + 1));
			[arr[i], arr[j]] = [arr[j], arr[i]];
		}
		return arr;
	}

	function getUsername() {
		const m = location.pathname.match(/\/profile\/([^\/]+)\//);
		return m ? m[1] : null;
	}

	// Liefert den Pfad-Bestandteil nach dem Usernamen, z.B.:
	//   "watch-later"
	//   "playlist/MauUiQkZY4Y/XYZ"
	// Eine eventuell angehängte Seitennummer wird abgeschnitten.
	function getSectionPath() {
		const path = location.pathname.replace(/\/+$/, '');

		const pl = path.match(/\/profile\/[^\/]+\/(playlist\/[^\/]+\/[^\/]+)(?:\/\d+)?$/);
		if (pl) return pl[1];

		const m = path.match(/\/profile\/[^\/]+\/([a-z-]+)(?:\/\d+)?$/);
		return m ? m[1] : 'watch-later';
	}

	// Einmal beim Laden bestimmen (Seite wechselt nicht innerhalb einer Session)
	const SECTION = getSectionPath();

	// Aktuelle Seitenzahl aus der URL (ohne Zahl = Seite 1)
	function getCurrentPage() {
		const m = location.pathname.replace(/\/+$/, '').match(/\/(\d+)$/);
		return m ? Math.max(1, parseInt(m[1], 10)) : 1;
	}

	// Basis-URL der Liste aus location (Pfad ohne Seitenzahl + Query mit Filtern)
	function locationBase() {
		const path = location.pathname.replace(/\/+$/, '').replace(/\/\d+$/, '') + '/';
		return location.origin + path + location.search;
	}

	// Baut die URL einer Listenseite aus einer Basis-URL. Filter/Sortierung/Suche
	// liegen im Query (EP.videoFilters.build_url in ajax3.js) und müssen auf jeder
	// Folgeseite mitkommen, sonst liefert der Server ungefilterte Seiten.
	function pageUrlFrom(base, page) {
		const u = new URL(base, location.origin);
		let path = u.pathname.replace(/\/+$/, '').replace(/\/\d+$/, '');
		path += page <= 1 ? '/' : `/${page}/`;
		return u.origin + path + u.search;
	}

	function pageUrl(page) {
		return pageUrlFrom(listBase || locationBase(), page);
	}

	function extractCards(doc) {
		return [...doc.querySelectorAll('.streameventsday .mb.hdy')];
	}

	// del_favorite-Hook für Watch-Later
	function prepareCard(card) {
		const delBox = card.querySelector('.boxmessageclosedel');
		if (delBox && SECTION === 'watch-later') {
			const id = card.getAttribute('data-id');
			delBox.setAttribute('onclick', `return del_favorite(${id}, this);`);
		}
		return card;
	}

	function fetchPage(url) {
		return new Promise((resolve, reject) => {
			GM_xmlhttpRequest({
				method:  'GET',
				url:     url,
				timeout: 15000,
				onload: res => {
					if (res.status !== 200) return reject(new Error(`HTTP ${res.status}`));
					const parser = new DOMParser();
					resolve(parser.parseFromString(res.responseText, 'text/html'));
				},
				onerror:   () => reject(new Error(`Netzwerkfehler`)),
				ontimeout: () => reject(new Error(`Timeout`)),
			});
		});
	}

	async function fetchPageWithRetry(url, retries = 2) {
		for (let attempt = 1; attempt <= retries; attempt++) {
			try { return await fetchPage(url); }
			catch (err) {
				if (/HTTP 404/.test(err.message)) throw err; // 404 = Ende, kein Retry
				if (attempt === retries) throw err;
				await sleep(500 * attempt);
			}
		}
	}

	async function loadAllCards(username, onProgress, baseOverride) {
		const cardsArray = [];
		const seenIds = new Set();
		const CONCURRENCY = 5;
		const BATCH_DELAY = 150;
		const MAX_PAGES = 1000;

		const push = card => {
			const id = card.getAttribute('data-id');
			if (!seenIds.has(id)) {
				seenIds.add(id);
				cardsArray.push(card.cloneNode(true));
			}
		};

		// Seite 1 = aktuelle DOM-Seite. Wurde auf einer Folgeseite gestartet
		// oder eine andere Basis-URL gesetzt (baseOverride – das DOM ist dann
		// ungefiltert), wird Seite 1 frisch geholt.
		if (!baseOverride && getCurrentPage() === 1) {
			extractCards(document).forEach(push);
		} else {
			const firstDoc = await fetchPageWithRetry(baseOverride ? pageUrlFrom(baseOverride, 1) : pageUrl(1));
			extractCards(firstDoc).forEach(push);
		}
		onProgress(1, cardsArray.length);

		let page = 2;
		let endReached = false;
		let transientErrors = 0;

		while (page <= MAX_PAGES && !endReached) {
			const batch = [];
			for (let i = 0; i < CONCURRENCY; i++) {
				const p = page + i;
				batch.push(
					fetchPageWithRetry(baseOverride ? pageUrlFrom(baseOverride, p) : pageUrl(p))
					.then(doc => ({ page: p, doc, notFound: false }))
					.then(r => r, err => ({ page: p, doc: null, notFound: /HTTP 404/.test(err.message) }))
				);
			}

			const results = await Promise.all(batch);
			results.sort((a, b) => a.page - b.page); // Reihenfolge sichern

			for (const { page: p, doc, notFound } of results) {
				if (endReached) break;

				if (notFound) { endReached = true; break; }          // 404 → Ende der Liste
				if (!doc) { transientErrors++; continue; }           // transienter Fehler → Seite überspringen
				transientErrors = 0;

				let newCardsAdded = 0;
				for (const card of extractCards(doc)) {
					const before = seenIds.size;
					push(card);
					if (seenIds.size > before) newCardsAdded++;
				}

				if (newCardsAdded === 0) { endReached = true; break; } // leere 200-Seite → Ende
			}

			if (transientErrors >= 5) break; // zu viele Netzwerkfehler → abbrechen statt raten

			page += CONCURRENCY;
			onProgress(page - 1, cardsArray.length);

			if (!endReached) await sleep(BATCH_DELAY);
		}

		return cardsArray;
	}

	// ── Batch-Modus (Playlist komplett gefetcht) ─────────────────────────────
	function initInfiniteScroll(container) {
		[...container.querySelectorAll('.mb.hdy')].forEach(el => el.remove());

		const numlist = container.querySelector('.numlist2');
		if (numlist) numlist.style.setProperty('display', 'none', 'important');

		currentIndex = 0;

		if (batchObserver) batchObserver.disconnect();
		if (batchSentinel) batchSentinel.remove();

		// Sentinel robuster machen (Clear Both erzwingt Position UNTER gefloateten Elementen)
		batchSentinel = document.createElement('div');
		Object.assign(batchSentinel.style, {
			height: '20px',
			width: '100%',
			clear: 'both',
			display: 'block'
		});

		container.appendChild(batchSentinel);

		batchObserver = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) {
					renderNextBatch(container);
				}
			});
		}, { rootMargin: '0px 0px 800px 0px' });

		batchObserver.observe(batchSentinel);
		renderNextBatch(container);
	}

	function renderNextBatch(container) {
		if (!allCards || currentIndex >= allCards.length) {
			if (batchObserver) batchObserver.disconnect();
			if (batchSentinel) batchSentinel.remove();
			return;
		}

		const endIndex = Math.min(currentIndex + BATCH_SIZE, allCards.length);
		const batch = allCards.slice(currentIndex, endIndex);

		batch.forEach(card => {
			container.insertBefore(prepareCard(card), batchSentinel);
		});

		currentIndex = endIndex;

		const info = document.getElementById(INFO_ID);
		if (info) {
			setInfo(info, `${currentIndex} von ${allCards.length} Videos geladen ✓`);
		}
	}

	// ── Lazy-Modus (Seiten kommen erst beim Scrollen) ─────────────────────────
	function stopLazyScroll() {
		lazyGeneration++;
		if (lazyObserver) { lazyObserver.disconnect(); lazyObserver = null; }
		if (lazySentinel) { lazySentinel.remove(); lazySentinel = null; }
		lazyBusy = false;
		lazyEnded = false;
	}

	function isLazySentinelVisible() {
		if (!lazySentinel) return false;
		const r = lazySentinel.getBoundingClientRect();
		return r.top < window.innerHeight + 800;
	}

	// Hängt einen Sentinel ans Ende, OHNE die vorhandenen Karten anzutasten
	function initLazyInfiniteScroll(container) {
		stopLazyScroll();
		const gen = lazyGeneration;

		lazyPage    = getCurrentPage();
		lazyBusy    = false;
		lazyEnded   = false;
		lazySeenIds = new Set();

		container.querySelectorAll('.mb.hdy').forEach(el => {
			const id = el.getAttribute('data-id');
			if (id) lazySeenIds.add(id);
		});

		const numlist = container.querySelector('.numlist2');
		if (numlist) numlist.style.setProperty('display', 'none', 'important');

		lazySentinel = document.createElement('div');
		Object.assign(lazySentinel.style, {
			height: '20px', width: '100%', clear: 'both', display: 'block',
			textAlign: 'center', color: '#888', fontSize: '12px', padding: '12px 0'
		});
		lazySentinel.textContent = '⟳ Scrolle für mehr …';
		container.appendChild(lazySentinel);

		lazyObserver = new IntersectionObserver((entries) => {
			entries.forEach(entry => {
				if (entry.isIntersecting) loadLazyPages(container, gen, LAZY_PAGES_PER_TRIGGER);
			});
		}, { rootMargin: '0px 0px 800px 0px' });

		lazyObserver.observe(lazySentinel);

		setInfo(document.getElementById(INFO_ID), 'Endlos-Scroll aktiv.' + (location.search ? ' · Filter/Sortierung wird übernommen.' : ''));
		const reset = document.getElementById(RESET_BTN_ID);
		if (reset) reset.style.display = 'inline-block';
	}

	function finishLazy(gen, text) {
		if (gen !== lazyGeneration) return;
		lazyEnded = true;
		if (lazyObserver) lazyObserver.disconnect();
		if (lazySentinel) lazySentinel.textContent = text;
		setInfo(document.getElementById(INFO_ID), text);
	}

	// Holt bis zu maxPages Folgeseiten – stoppt aber vorzeitig,
	// sobald der Sentinel aus dem Sichtbereich geschoben wurde.
	async function loadLazyPages(container, gen, maxPages) {
		if (lazyBusy || lazyEnded || gen !== lazyGeneration) return;
		lazyBusy = true;

		let pagesLoaded = 0;
		try {
			while (pagesLoaded < maxPages) {
				if (gen !== lazyGeneration) return;
				const p = lazyPage + 1;
				if (lazySentinel) lazySentinel.textContent = `⏳ Lade Seite ${p} …`;

				let doc;
				try {
					doc = await fetchPageWithRetry(pageUrl(p));
				} catch (err) {
					if (/HTTP 404/.test(err.message)) return finishLazy(gen, '✓ Alle Videos geladen.');
					throw err;
				}
				if (gen !== lazyGeneration) return; // Moduswechsel während des Ladens

				let added = 0;
				for (const card of extractCards(doc)) {
					const id = card.getAttribute('data-id');
					if (id && lazySeenIds.has(id)) continue;
					if (id) lazySeenIds.add(id);
					container.insertBefore(prepareCard(card.cloneNode(true)), lazySentinel);
					added++;
				}
				if (added === 0) return finishLazy(gen, '✓ Alle Videos geladen.');

				lazyPage = p;
				pagesLoaded++;
				setInfo(document.getElementById(INFO_ID), `Seite ${lazyPage} nachgeladen · ${lazySeenIds.size} Videos sichtbar`);

				// Nur weiterladen, wenn der Sentinel (Viewport + 800px) noch sichtbar ist
				if (!isLazySentinelVisible()) break;
				if (pagesLoaded < maxPages) await sleep(150);
			}

			if (lazySentinel && !lazyEnded) lazySentinel.textContent = '⟳ Scrolle für mehr …';

			// Sentinel durch das Anhängen evtl. weiter im Viewport →
			// IntersectionObserver feuert nicht erneut, also selbst nachladen.
			if (!lazyEnded && isLazySentinelVisible()) {
				setTimeout(() => loadLazyPages(container, gen, LAZY_PAGES_PER_TRIGGER), 150);
			}
		} catch (err) {
			if (gen !== lazyGeneration) return;
			// Kein Auto-Retry: sonst entsteht eine sofortige Fehlerschleife
			lazyEnded = true;
			if (lazyObserver) lazyObserver.disconnect();
			if (lazySentinel) lazySentinel.textContent = '⚠️ Ladefehler – Seite neu laden oder Button klicken.';
			setInfo(document.getElementById(INFO_ID), `⚠️ Seite ${lazyPage + 1} fehlgeschlagen: ${err.message}`);
		} finally {
			if (gen === lazyGeneration) lazyBusy = false;
		}
	}

	// ── Filter/Sortierung ohne Reload (Batch-Modus) ──────────────────────────
	// Im Batch-Modus liegt die Liste im Speicher. Statt die Seite neu zu laden,
	// wird die gefilterte/sortierte Liste per GM_xmlhttpRequest geholt und direkt
	// neu gerendert. Gefiltert wird weiterhin der Server (dieselben URL-Parameter
	// wie EP.videoFilters.build_url in ajax3.js) – nur ohne Seiten-Reload.
	function canIntercept(url) {
		if (originalCards === null || isLoading) return false;
		try {
			const u = new URL(url, location.href);
			if (u.origin !== location.origin) return false;
			const user = getUsername();
			return !!user && u.pathname.startsWith(`/profile/${user}/`);
		} catch (e) { return false; }
	}

	async function applyFilteredLoad(url) {
		if (isLoading) return;
		const info        = document.getElementById(INFO_ID);
		const shuffleBtn  = document.getElementById(BTN_ID);
		const originalBtn = document.getElementById(ORIGINAL_BTN_ID);
		const container   = document.querySelector('.streameventsday');
		if (!container) { setInfo(info, '❌ Videoliste nicht gefunden.'); return; }

		// Filter-Panel der Seite schließen (falls offen)
		try {
			const w = (typeof unsafeWindow !== 'undefined') ? unsafeWindow : window;
			if (w.EP && w.EP.playlistFilters && typeof w.EP.playlistFilters.close === 'function') {
				w.EP.playlistFilters.close(false);
			}
		} catch (e) { /* optional */ }

		isLoading = true;
		if (shuffleBtn)  shuffleBtn.disabled  = true;
		if (originalBtn) originalBtn.disabled = true;
		stopLazyScroll();

		try {
			listBase = pageUrlFrom(url, 1); // Seitenzahl abschneiden, Filter-Query behalten
			setInfo(info, 'Wende Filter/Sortierung an (lade Liste neu)…');
			originalCards = await loadAllCards(getUsername(), (loaded, count) => {
				setInfo(info, `${count} Videos gefunden (Seite ${loaded})…`);
			}, listBase);

			// Originalreihenfolge des gefilterten Sets anzeigen
			allCards = originalCards.map(card => card.cloneNode(true));
			initInfiniteScroll(container);

			// Zähler in der Leiste + aktiven Sort-Chip aktualisieren
			const countEl = document.querySelector('.pf-bar .pf-count');
			if (countEl) countEl.textContent = String(originalCards.length);
			const activeSort = new URL(listBase, location.origin).searchParams.get('sort') || '';
			document.querySelectorAll('.pf-sort a[href]').forEach(a => {
				const sort = new URL(a.getAttribute('href'), location.origin).searchParams.get('sort') || '';
				const on = sort === activeSort;
				a.classList.toggle('is-on', on);
				if (on) a.setAttribute('aria-current', 'true');
				else a.removeAttribute('aria-current');
				// Chip-Link auf die neue Filter-Basis umschreiben – die server-
				// gerenderten hrefs sind nach einem No-Reload-Filter veraltet.
				const u = new URL(listBase, location.origin);
				u.searchParams.delete('sort');
				if (sort) u.searchParams.set('sort', sort);
				a.setAttribute('href', u.origin + u.pathname + u.search);
			});

			const reset = document.getElementById(RESET_BTN_ID);
			if (reset) reset.style.display = 'inline-block';
		} catch (err) {
			console.error('[WL-Shuffle] Filter/Sortierung fehlgeschlagen:', err);
			// Master verwerfen – sie passt nicht zur neuen Basis-URL
			originalCards = null;
			allCards = null;
			listBase = locationBase();
			setInfo(info, `⚠️ Filter fehlgeschlagen: ${err.message} – bitte erneut versuchen.`);
		} finally {
			isLoading = false;
			if (shuffleBtn) {
				shuffleBtn.disabled = false;
				shuffleBtn.textContent = originalCards === null ? '🔀 Shuffle (alle Seiten)' : '🔀 Neu mischen';
			}
			if (originalBtn) {
				originalBtn.disabled = false;
				originalBtn.textContent = '↕ Original (ohne Shuffle)';
			}
		}
	}

	// Fängt die Navigationsaufrufe der Seiten-Filterlogik ab und leitet sie im
	// Batch-Modus auf applyFilteredLoad um. Ohne Batch-Modus: Standardverhalten.
	function installNoReloadHooks() {
		let w;
		try { w = (typeof unsafeWindow !== 'undefined') ? unsafeWindow : window; }
		catch (e) { return; }
		if (!w || !w.EP || !w.EP.page) return;

		// 1) EP.videoFilters.navigate → EP.page.topBelNav umleiten (deckt
		//    Apply-Button, Qualitäts-/Dauer- und Kategorie-Buttons ab)
		if (typeof w.EP.page.topBelNav === 'function' && !w.EP.page.__wlShuffleHooked) {
			const origTopBelNav = w.EP.page.topBelNav;
			w.EP.page.__wlShuffleHooked = true;
			w.EP.page.topBelNav = function (url) {
				if (canIntercept(url)) { applyFilteredLoad(String(url)); return false; }
				return origTopBelNav.call(this, url);
			};
		}

		// 2) Fallback: Filter-Formular direkt abfangen (falls topBelNav fehlt)
		document.addEventListener('submit', (event) => {
			const form = event.target;
			if (!form || !form.matches || !form.matches('[data-video-filters]')) return;
			if (!canIntercept(form.action)) return;
			let url;
			try {
				url = (w.EP && w.EP.videoFilters && typeof w.EP.videoFilters.build_url === 'function')
					? w.EP.videoFilters.build_url(form)
				: form.action;
			} catch (e) { return; } // im Zweifel normal navigieren lassen
			event.preventDefault();
			event.stopImmediatePropagation();
			applyFilteredLoad(String(url));
		}, true);

		// 3) Sortier-Chips (Newest/Oldest/Most viewed) ohne Reload. Der Chip
		//    liefert nur die Sortierung; die aktiven Filter kommen aus der
		//    aktuellen Basis (DOM-Chips können veraltet sein).
		document.addEventListener('click', (event) => {
			if (event.type !== 'click' || event.button !== 0) return;
			if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
			const link = event.target && event.target.closest ? event.target.closest('.pf-sort a[href]') : null;
			if (!link || !canIntercept(link.href)) return;
			let url;
			try {
				const chipSort = new URL(link.href, location.origin).searchParams.get('sort') || '';
				const merged = new URL(listBase || locationBase(), location.origin);
				merged.searchParams.delete('sort');
				if (chipSort) merged.searchParams.set('sort', chipSort);
				url = merged.href;
			} catch (e) { return; } // im Zweifel normal navigieren lassen
			event.preventDefault();
			event.stopImmediatePropagation();
			applyFilteredLoad(url);
		}, true);
	}

	// mode: 'shuffle' | 'original'
	async function startInfinite(mode, containerIn) {
		const shuffleBtn  = document.getElementById(BTN_ID);
		const originalBtn = document.getElementById(ORIGINAL_BTN_ID);
		const reset       = document.getElementById(RESET_BTN_ID);
		const info        = document.getElementById(INFO_ID);
		const container   = containerIn || document.querySelector('.streameventsday');

		if (!container) { setInfo(info, '❌ Videoliste nicht gefunden.'); return; }
		if (!getUsername()) { alert('❌ Username nicht gefunden.'); return; }
		if (isLoading) return;

		isLoading = true;
		if (shuffleBtn)  shuffleBtn.disabled  = true;
		if (originalBtn) originalBtn.disabled = true;
		stopLazyScroll(); // Lazy-Modus sauber ablösen

		try {
			if (originalCards === null) {
				setInfo(info, 'Lade alle Seiten...');
				originalCards = await loadAllCards(getUsername(), (loaded, count) => {
					setInfo(info, `${count} Videos gefunden (Seite ${loaded})...`);
				});
			}

			// Immer frische Karten, damit die Master-Kopie nie verbraucht wird
			allCards = originalCards.map(card => card.cloneNode(true));
			if (mode === 'shuffle') shuffle(allCards);

			initInfiniteScroll(container);
			if (reset) reset.style.display = 'inline-block';
		} catch (err) {
			console.error('[WL-Shuffle]', err);
			alert(`❌ Fehler: ${err.message}`);
			setInfo(info, '');
		} finally {
			isLoading = false;
			if (shuffleBtn) {
				shuffleBtn.disabled = false;
				shuffleBtn.textContent = originalCards === null
					? '🔀 Shuffle (alle Seiten)'
				: '🔀 Neu mischen';
			}
			if (originalBtn) {
				originalBtn.disabled = false;
				originalBtn.textContent = '↕ Original (ohne Shuffle)';
			}
		}
	}

	// Wartet darauf, dass Container + Karten wirklich im DOM stehen
	function waitForList(timeout = 12000) {
		return new Promise(resolve => {
			const t0 = Date.now();
			const tick = () => {
				const container = document.querySelector('.streameventsday');
				const cards = container ? container.querySelectorAll('.mb.hdy').length : 0;
				if (cards > 0 || Date.now() - t0 > timeout) return resolve({ container, cards });
				setTimeout(tick, 200);
			};
			tick();
		});
	}

	function readAutoPref() {
		try {
			const v = localStorage.getItem(AUTO_KEY);
			return v === null ? AUTO_START_DEFAULT : v === '1';
		} catch (e) { return AUTO_START_DEFAULT; }
	}

	function writeAutoPref(v) {
		try { localStorage.setItem(AUTO_KEY, v ? '1' : '0'); } catch (e) {}
	}

	async function autoStart() {
		if (autoStarted) return;
		autoStarted = true;

		let skip = false;
		try {
			skip = sessionStorage.getItem(SKIP_KEY) === '1';
			sessionStorage.removeItem(SKIP_KEY);
		} catch (e) { /* Private Mode o.ä. */ }

		if (skip) return; // nach "Zurücksetzen" einmalig nichts starten

		const { container } = await waitForList();
		if (!container) {
			setInfo(document.getElementById(INFO_ID), '⚠️ Start fehlgeschlagen – bitte einen Button klicken.');
			return;
		}

		if (readAutoPref()) {
			// Alle Seiten sofort laden + schneller Batch-Infinite-Scroll
			await startInfinite('original', container);
		} else {
			// Lazy: Seite 1 bleibt stehen, weitere Seiten erst beim Scrollen
			initLazyInfiniteScroll(container);
		}
	}

	function setInfo(el, text) { if (el) el.textContent = text; }

	function doReset() {
		try { sessionStorage.setItem(SKIP_KEY, '1'); } catch (e) {}
		location.reload();
	}

	function styleBtn(el, bg) {
		Object.assign(el.style, {
			display: 'inline-block', background: bg, color: '#fff', border: 'none',
			borderRadius: '0px', padding: '5px 10px;', fontSize: '13px',
			fontWeight: 'bold', cursor: 'pointer', margin: '0px 0px 0px 0px',
			lineHeight: '1.4', transition: 'opacity 0.2s', height: '28px'
		});
		el.addEventListener('mouseenter', () => { if (!el.disabled) el.style.opacity = '0.82'; });
		el.addEventListener('mouseleave', () => { el.style.opacity = '1'; });
	}

	function injectUI() {
		if (document.getElementById(BTN_ID)) return;

		const wrap = document.createElement('div');
		Object.assign(wrap.style, {
			marginLeft: '6px',
			display: 'inline-flex',
			alignItems: 'center',
			gap: '0px',
			flexWrap: 'wrap',
			verticalAlign: 'middle'
		});

		const shuffleBtn = document.createElement('button');
		shuffleBtn.id    = BTN_ID;
		shuffleBtn.textContent = '🔀 Shuffle (alle Seiten)';
		styleBtn(shuffleBtn, '#e8a020');
		shuffleBtn.style.marginRight = '6px';
		shuffleBtn.addEventListener('click', () => startInfinite('shuffle'));

		const originalBtn = document.createElement('button');
		originalBtn.id    = ORIGINAL_BTN_ID;
		originalBtn.textContent = '↕ Original (ohne Shuffle)';
		styleBtn(originalBtn, '#2f7fd1');
		originalBtn.style.marginRight = '6px';
		originalBtn.addEventListener('click', () => startInfinite('original'));

		const modeBtn = document.createElement('button');
		modeBtn.id = MODE_BTN_ID;
		const autoOn = readAutoPref();
		modeBtn.textContent = autoOn ? '⚡ Auto: AN' : '⚡ Auto: AUS';
		styleBtn(modeBtn, autoOn ? '#3a8f3a' : '#6f6f6f');
		modeBtn.style.marginRight = '6px';
		modeBtn.title = autoOn
			? 'Aktiv: Alle Seiten werden sofort geladen.'
		: 'Aktiv: Seiten kommen erst beim Scrollen.';
		modeBtn.addEventListener('click', () => {
			const next = !readAutoPref();
			writeAutoPref(next);
			setInfo(info, next ? 'Alle Seiten werden geladen.' : 'Lazy-Modus.');
			setTimeout(() => location.reload(), 400);
		});

		const resetBtn = document.createElement('button');
		resetBtn.id    = RESET_BTN_ID;
		resetBtn.textContent = '↩ Zurücksetzen';
		styleBtn(resetBtn, '#555');
		resetBtn.style.display = 'none';
		resetBtn.style.marginRight = '6px';
		resetBtn.addEventListener('click', doReset);

		const info = document.createElement('span');
		info.id    = INFO_ID;
		Object.assign(info.style, {
			color: '#aaa',
			fontSize: '12px',
			paddingLeft: '10px',
			marginRight: '10px',
			whiteSpace: 'nowrap'
		});

		wrap.appendChild(modeBtn);
		wrap.appendChild(shuffleBtn);
		wrap.appendChild(originalBtn);
		wrap.appendChild(resetBtn);
		wrap.appendChild(info);

		// ── Einfüge-Ziel bestimmen ────────────────────────────────────────────
		// NEU: Die Tools-Leiste ".pf-bar.pf-bar-list" → Buttons als erstes Kind
		//      (also vor <h2 class="pf-bar-title">Videos …</h2>)
		const newBar = document.querySelector('.pf-bar.pf-bar-list')
		|| document.querySelector('.pf-bar');

		if (newBar) {
			newBar.insertBefore(wrap, newBar.firstChild);
		} else {
			// ALT: bisherige Anker als Fallback
			const anchor = document.querySelector('.pbelin.light.plister h2')
			|| document.querySelector('.pbelin h2')
			|| document.querySelector('h2');

			if (anchor) {
				anchor.parentNode.insertBefore(wrap, anchor);
			} else {
				const container = document.querySelector('.streameventsday');
				if (!container) return;
				container.parentNode.insertBefore(wrap, container);
			}
		}

		installNoReloadHooks();

		autoStart();
	}

	if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', injectUI); }
	else { injectUI(); }
})();