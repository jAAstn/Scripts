// ==UserScript==
// @name         Eporner & Bunkr QOL++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      5.6
// @description  Enhances Eporner and Bunkr with auto-unmute, UI fixes, auto-show related, favicon changing, fullscreen exit scrolling, filtering of low-res/VR content, and improved watch later buttons.
// @include        *://*.eporner.com/*
// @include      *://bunkr.*/*
// @include      *://balbums.*/*
// @run-at       document-start
// @tag          Eigene Scripts
// @grant        unsafeWindow
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @icon         https://cdn-icons-png.flaticon.com/512/3998/3998861.png
// ==/UserScript==

(function() {
	'use strict';

	// =============================================================================
	// ICONS (einmal definiert, mehrfach verwendet)
	// =============================================================================
	const ICONS = {
		EPORNER: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAclBMVEUAAQUAAgwAAxAABRsAByMACCYACzkAD0wAF2wAG4MAHYsAIqQAJK40Ub88PDxgYGBgYmp1dXV1idOoqKioqrGotOO/v7+/x+W/yOvP1vDQ0NDQ0dXQ1vDY2NjY2d7Y3fPf39/g4ODv7+/39/f6+vr///9PNI2MAAAAdElEQVQ4y2PgIQAYBpsCCVUwEOfGpUAeokCWhZACZjwKlISFhQXxKZBiZGdn58CngBmfL6iiQFlaRpKXh4A3BTgJKODH5wsVRUUFPrzeZGBlZeUa2HCgXIGSiKioEKGQlGMnO0VBE60YTgU8bExgwDbIsh4A9Z454jwX9RoAAAAASUVORK5CYII=',
		BUNKR: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAPFBMVEUAAADX/0DV/zrT/zzW/z3V/zrT/zzU/zvU/zvU/zvT/zrU/zrU/zvU/zrU/zvU/zrT/zvT/zoKCgvU/zpB9TALAAAAEnRSTlMAIDBAUGBvcJ+gr7C/z9Df7/DOMGIbAAAAp0lEQVRYw+2Xyw6DMAwEx20gBAoN9f//aw99CHEq2Uurek657EiJYskLD6wfr/4x89gbW2zwwwwbRVe9gZreeW+kE/PuCeDUnvdqwEUQeIGzSxhFE2SqJpjQ8j6rAg9BCL5acHuyP4fgvwQxC/EPQhCzEIIfFSxafmFSl+2srvumFg6tcRTA1vb8agBJrH168YTUdIs1bcp3w0uWXX/P04E/uUz5Fb8DgpslUI6PJuYAAAAASUVORK5CYII='
	};

	// =============================================================================
	// KONFIGURATION
	// =============================================================================
	const CONFIG = {
		DEBOUNCE_DELAY: 150,
		OBSERVER_DELAY: 200,
		// Abhaengige Beobachter brauchen etwas Luft, sonst feuern sie pro Thumb.
		FILTER_DEBOUNCE_DELAY: 120,

		// Auto-Unmute (Eporner)
		UNMUTE_MAX_ATTEMPTS: 20,
		UNMUTE_RETRY_MS: 300,
		UNMUTE_VOLUME: 0.5,        // ersetzt die kaputte currentVolume-Variable

		// Abstand beim Scrollen zurueck zum Player (Header-/Ad-Hoehe)
		EPORNER_SCROLL_OFFSET: 40,
		BUNKR_SCROLL_OFFSET: 77,

		// Blocked_EXTENSIONS: ['.rar', '.zip', '.7z', '.00', '.part', '.f4v', '.gif'],
		BLOCKED_EXTENSIONS: ['.00', '.part', '.f4v', '.gif'],

		// Profil, dessen Upload-Eintraege komplett verschwinden sollen
		HIDE_PROFILE_ENTRIES: { 'TrunkSSJ': '.streameventsday' },

		// Watch-Later-/Playlist-Knoepfe. id = Checkbox-ID der Seite,
		// on/off = Button-Text im Zustand "drin" bzw. "nicht drin".
		// Reihenfolge = Reihenfolge der Buttons auf der Seite.
		WATCH_LATER_LISTS: [
			{ id: 'stl-fav',               on: '💛 In Favorites',    off: '🔝 Add to Favorites' },
			{ id: 'stl-wl',                on: '💾 In Watch-Later',  off: '➕ Add to Watch-Later' },
			{ id: 'stl-pl-1848755499',     on: '📥 In Downloaded',   off: '✅ Add to Downloaded' },
			{ id: 'stl-pl-1850259227',     on: '💯 In pf',           off: '⚠️ Add to pf' },
			{ id: 'stl-pl-1851218539',     on: '👀 In Web',          off: '🔥 Add to Web' },
			{ id: 'stl-pl-1850564436',     on: '🈯 In JAV',          off: '🟦 Add to JAV' }
		],

		FAVICON_MAP: [
			{ match: 'https://www.eporner.com/', icon: ICONS.EPORNER },
			{ include: 'www.eporner.com/profile/', icon: ICONS.EPORNER },
			{ include: 'www.eporner.com/pornstar/', icon: ICONS.EPORNER },
			{ include: 'bunkr', icon: ICONS.BUNKR },
			{ include: 'balbums', icon: ICONS.BUNKR }
		]
	};

	// =============================================================================
	// PERSISTENTE SETTINGS (die GM_*-Grants wurden deklariert, aber nie benutzt)
	// =============================================================================
	const STATE_KEY = 'epbunkr-state-v1';
	const store = {
		read(key, fallback) {
			try {
				const v = GM_getValue(key, undefined);
				return v === undefined ? fallback : v;
			} catch {
				return fallback;
			}
		},
		write(key, value) {
			try { GM_setValue(key, value); } catch { /* Tampermonkey blockiert Schreiben */ }
		}
	};

	const STATE = Object.assign({}, store.read(STATE_KEY, {}));
	const isOn = (key) => STATE[key] !== false;   // Default: an
	const setOn = (key, value) => { STATE[key] = value; store.write(STATE_KEY, STATE); };

	const registerToggle = (key, label) => {
		if (typeof GM_registerMenuCommand !== 'function') return;
		GM_registerMenuCommand(`${isOn(key) ? '✔' : '✖'} ${label}`, () => {
			const next = !isOn(key);
			setOn(key, next);
			alert(`${label}: ${next ? 'AN' : 'AUS'}\nSeite neu laden, damit es wirkt.`);
		});
	};

	// =============================================================================
	// FRUEH-FILTER (document-start): Low-Quality/VR/Channel-Thumbs vor dem Paint
	// =============================================================================
	// Problem: Das JS-Filtern lief erst nach DOMContentLoaded bzw. debounced und
	// entfernte Thumbs zu spaet -> sie blitzten kurz auf.
	// Loesung: Jeder div.mb ist unsichtbar, bis ein Frueh-Observer ihn in einer
	// Mikrotask (also vor dem naechsten Paint) klassifiziert. Geprueft wird mit
	// denselben Regeln wie im Hauptfilter, geschuetzte Bereiche bleiben sichtbar.
	if (isOn('lowQualityFilter') && /(^|\.)eporner\.com$/.test(location.hostname)) {
		const href = location.href;
		const isVideoPage = href.includes('/video-');
		const isProfilePlaylists = /\/profile\/.*\/playlists\//.test(href);

		const isProtected = (el) =>
		(isVideoPage && !!el.closest('#inplaylistsdiv')) ||
					(isProfilePlaylists && !!el.closest('.ep-cols-container .streamevents'));

		const isLowQuality = (mb) =>
		!mb.classList.contains('hdy') ||
					!!mb.querySelector('div.mbimg span.vrico') ||
					!!mb.querySelector('span.mb-uploader.ischannel');

		// Sichtbarkeits-Sperre bis zur Klassifizierung. Nach 3s wieder aufheben,
		// falls der Observer aus irgendeinem Grund nichts markiert hat.
		const pendingStyle = document.createElement('style');
		pendingStyle.id = 'gm-early-pending';
		pendingStyle.textContent = 'div.mb:not(.gm-ok):not(.gm-low) { visibility: hidden !important; }';
		(document.head || document.documentElement).appendChild(pendingStyle);
		setTimeout(() => pendingStyle.remove(), 3000);

		// Zusaetzliche CSS-Regeln als Sicherheitsnetz (z. B. VR-Span oder Channel-Tag
		// kommen erst nach dem Thumb ins DOM; :has() greift dann trotzdem).
		const protect = [
			isVideoPage ? ':not(#inplaylistsdiv *)' : '',
			isProfilePlaylists ? ':not(.ep-cols-container .streamevents *)' : ''
		].join('');

		const style = document.createElement('style');
		style.id = 'gm-early-filter';
		style.textContent = `
			div.mb.gm-low${protect},
			div.mb:not(.hdy)${protect},
			div.mb:has(div.mbimg span.vrico)${protect},
			div.mb:has(span.mb-uploader.ischannel)${protect} { display: none !important; }
			#toptopbelin a[href="/cat/vr-porn/"] { display: none !important; }
		`;
		(document.head || document.documentElement).appendChild(style);

		const classify = (mb) => {
			if (mb.classList.contains('gm-ok') || mb.classList.contains('gm-low')) return;
			if (isProtected(mb) || !isLowQuality(mb)) {
				mb.classList.add('gm-ok');
			} else {
				mb.classList.add('gm-low');
			}
		};

		const scan = (node) => {
			if (node.nodeType !== 1) return;
			// Kind-Knoten (z. B. nachtraeglich eingefuegter VR-Span) -> zum Thumb hochgehen.
			const mb = node.closest('div.mb');
			if (mb) classify(mb);
			node.querySelectorAll?.('div.mb').forEach(classify);
		};

		// Laeuft bei document-start: sieht auch den Parser-Aufbau und jeden neu
		// eingefuegten Thumb, bevor der Browser zeichnet.
		new MutationObserver((mutations) => {
			for (const m of mutations) {
				if (m.type === 'attributes') scan(m.target);
				else m.addedNodes.forEach(scan);
			}
		}).observe(document.documentElement, {
			childList: true,
			subtree: true
		});
	}

	const main = () => {

		// =============================================================================
		// UTILITY FUNKTIONEN
		// =============================================================================
		const debounce = (fn, delay = CONFIG.DEBOUNCE_DELAY) => {
			let timer;
			const wrapped = (...args) => {
				clearTimeout(timer);
				timer = setTimeout(() => fn(...args), delay);
			};
			wrapped.cancel = () => clearTimeout(timer);
			return wrapped;
		};

		/**
	 * Fuegt ein Style-Element mit fester ID ein. Existiert die ID schon, passiert
	 * nichts. Funktioniert in allen Managern (ohne GM_addStyle-Grant).
	 */
		const addStyle = (id, css) => {
			if (document.getElementById(id)) return;
			const style = document.createElement('style');
			style.id = id;
			style.textContent = css;
			(document.head || document.documentElement).appendChild(style);
		};

		/** Pollt, bis predicate(el) true liefert. Gibt eine cancel()-Funktion zurueck. */
		const waitFor = (predicate, { timeout = 5000, interval = 100 } = {}) => {
			let tries = Math.ceil(timeout / interval);
			const id = setInterval(() => {
				const el = predicate();
				if (el || --tries <= 0) clearInterval(id);
			}, interval);
			return () => clearInterval(id);
		};

		/** nodeType-Kurzcheck fuer Element / Document / DocumentFragment. */
		const isQueryable = (node) => !!node && (node.nodeType === 1 || node.nodeType === 9 || node.nodeType === 11);

		/** Sammelt die Knoten aus addedNodes, die selbst durch querySelectorAll passen. */
		const collectRoots = (addedNodes) =>
		Array.from(addedNodes || []).filter(isQueryable);

		const HREF = location.href;

		// =============================================================================
		// EPORNER: AUTO-PLAY & VIDEOJS
		// =============================================================================
		const isEpornerVideoPage = (HREF.includes('eporner.com/video') && !HREF.includes('eporner.com/profile/'))
		|| HREF.includes('eporner.com/hd-porn');

		if (isOn('autoUnmute') && isEpornerVideoPage) {
			const getPlayer = () => {
				const vjs = unsafeWindow.videojs;
				if (typeof vjs !== 'function') return null;
				try {
					return vjs('EPvideo') || null;
				} catch {
					return null;
				}
			};

			// EIN Zustand pro Player, damit startPlayback() exakt einmal laeuft.
			// Ohne diese Sperre rief der MutationObserver bei praktisch jeder
			// Seitenmutation (Werbung, Kommentare, verwandte Videos) startPlayback()
			// erneut auf: muted(true) + play() wurden dauernd wiederholt. Symptome:
			// "Video bleibt stumm" (unmutePlayer war danach ein No-op) und "Klick auf
			// Pause startet es wieder und mutet wieder".
			// Achtung: ein videojs-Player ist KEIN DOM-Element -> kein dataset.
			const handled = new WeakSet();
			const unmuted = new WeakSet();

			let interactionBound = false;
			const clearInteractionListeners = () => {
				window.removeEventListener('click', onUserInteraction);
				window.removeEventListener('keydown', onUserInteraction);
				interactionBound = false;
			};
			const bindInteractionListeners = () => {
				if (interactionBound) return;
				interactionBound = true;
				window.addEventListener('click', onUserInteraction, { once: true });
				window.addEventListener('keydown', onUserInteraction, { once: true });
			};

			// Setzt Lautstaerke + unmute, idempotent (playing kann mehrfach feuern).
			// Raeumt die Interaktions-Listener in JEDEM Zweig auf: bei einem zweiten
			// 'playing' kehrt die Funktion sofort zurueck - bliebe clearInteraction
			// danach aus, wuerde der naechste Klick weiterhin als Startsignal
			// missverstanden und das Video mit muted(true)+play() zurueckholen.
			const unmutePlayer = (player) => {
				if (!player) return;
				clearInteractionListeners();
				if (unmuted.has(player)) return;
				unmuted.add(player);
				player.volume(CONFIG.UNMUTE_VOLUME);
				player.muted(false);
			};

			const startPlayback = (player) => {
				if (!player) return false;
				// Laeuft dieser Player bereits? Dann NICHTS mehr anfassen - insbesondere
				// kein muted(true) und kein play(), sonst hebt jeder spaetere Observer-
				// oder Interaktions-Trigger den Zustand des Nutzers wieder auf.
				if (handled.has(player)) return true;
				handled.add(player);

				// Autoplay ist nur mit Ton erlaubt -> erst stummschalten, dann laufen lassen.
				player.muted(true);
				player.one('playing', () => unmutePlayer(player));

				const playPromise = player.play();
				if (playPromise && typeof playPromise.then === 'function') {
					playPromise
					.then(() => unmutePlayer(player))
					.catch(() => {
						// Autoplay geblockt: erster Klick/Tastendruck startet es mit Ton.
						bindInteractionListeners();
					});
				}
				return true;
			};

			// Reagiert auf eine echte Nutzeraktion. Kein muted(true) hier: bei einer
			// Nutzergeste ist play() auch mit Ton erlaubt, und ein erneutes Stumm-
			// schalten war genau das, was einen Pause-Klick unmoeglich gemacht hat.
			function onUserInteraction() {
				clearInteractionListeners();
				const player = getPlayer();
				// Laufen die Player schon mit Ton? Dann gehoert der Klick dem Nutzer.
				if (!player || unmuted.has(player)) return;
				const playPromise = player.play();
				if (playPromise && typeof playPromise.then === 'function') {
					playPromise
					.then(() => unmutePlayer(player))
					.catch(err => console.warn('[Eporner] Playback error:', err));
				} else {
					unmutePlayer(player);
				}
			}

			let attempts = 0;
			const retry = setInterval(() => {
				if (startPlayback(getPlayer()) || ++attempts >= CONFIG.UNMUTE_MAX_ATTEMPTS) {
					clearInterval(retry);
				}
			}, CONFIG.UNMUTE_RETRY_MS);

			// Auf SPA-Navigation achten: neuer Player, gleiche Seite.
			new MutationObserver(debounce(() => {
				if (!document.getElementById('EPvideo')) return;
				startPlayback(getPlayer());
			}, CONFIG.OBSERVER_DELAY)).observe(document.body, { childList: true, subtree: true });
		}

		// =============================================================================
		// EPORNER: RELATED VIDEOS ANZEIGEN
		// =============================================================================
		if (isOn('showAllRelated') && HREF.includes('eporner.com/video')) {
			const showAllRelated = () => {
				const relatedDiv = document.getElementById('relateddiv');
				if (relatedDiv) relatedDiv.classList.add('relatedshowall');
				const moreRelated = document.getElementById('morerelated');
				if (moreRelated) moreRelated.style.display = 'none';
			};
			showAllRelated();
			// Nach dem ersten Rendern kann #relateddiv spaeter erst erscheinen.
			waitFor(() => {
				showAllRelated();
				return document.getElementById('relateddiv');
			}, { timeout: 3000, interval: 200 });
		}

		// =============================================================================
		// FULLSCREEN-SCROLL
		// =============================================================================
		const createFullscreenScrollHandler = (selector, offset) => {
			let userScrolled = false;
			const markScrolled = () => { userScrolled = true; };
			// Sobald der Nutzer selbst scrollt, darf der Auto-Scroll nicht mehr dazwischenfunken.
			window.addEventListener('wheel', markScrolled, { passive: true, once: true });
			window.addEventListener('touchmove', markScrolled, { passive: true, once: true });
			window.addEventListener('keydown', markScrolled, { once: true });

			const scrollToTarget = (force = false) => {
				if (userScrolled && !force) return;
				const element = document.querySelector(selector);
				if (!element) return;

				const scrollElement = element.parentElement?.classList.contains('video-control-wrapper')
					? element.parentElement
					: element;

				const scrollY = window.scrollY + scrollElement.getBoundingClientRect().top - offset;
				window.scrollTo({ top: scrollY, behavior: 'smooth' });
			};

			// NUR noch beim Verlassen von Fullscreen zurueckscrollen - das war das
			// gewuenschte Verhalten. Der frueher hier haengende MutationObserver feuerte
			// bei JEDER DOM-Aenderung (Thumbnails/Werbung beim Scrollen) und riss die
			// Seite staendig zum Player zurueck.
			document.addEventListener('fullscreenchange', () => {
				if (!document.fullscreenElement) {
					setTimeout(() => scrollToTarget(true), 50);
				}
			});

			// Erster Layout-Aufbau: nur solange der Nutzer noch nicht selbst gescrollt hat.
			setTimeout(() => scrollToTarget(), 100);
			setTimeout(() => scrollToTarget(), 800);

			// KEIN MutationObserver mehr.
		};

		if (HREF.includes('eporner.com/video')) createFullscreenScrollHandler('video', CONFIG.EPORNER_SCROLL_OFFSET);
		if (HREF.includes('bunkr.')) createFullscreenScrollHandler('video, img.relative.z-20', CONFIG.BUNKR_SCROLL_OFFSET);

		// =============================================================================
		// FAVICON
		// =============================================================================
		const bunkerRegex = /^https?:\/\/[^/]*bunkr\.[a-z]+/i;
		const balbumsRegex = /^https?:\/\/([^/]+\.)?balbums\.st(\/|$)/i;

		/**
	 * Setzt das Favicon, indem es das href des vorhandenen <link> ueberschreibt.
	 * Vorher: alle Icon-Links entfernen und neu anlegen -> Flackern, erneuter
	 * Request und apple-touch-icon (iOS) wurde mitgeloescht.
	 */
		const setFavicon = (iconDataUri) => {
			const links = Array.from(document.querySelectorAll('link[rel~="icon"]'));
			const target = links.find(l => (l.getAttribute('type') || '').startsWith('image/')) || links[0];

			if (target) {
				if (target.getAttribute('href') !== iconDataUri) target.setAttribute('href', iconDataUri);
				target.setAttribute('data-gm-favicon', '1');
				return;
			}

			const link = document.createElement('link');
			link.rel = 'icon';
			link.type = 'image/png';
			link.href = iconDataUri;
			link.setAttribute('data-gm-favicon', '1');
			(document.head || document.documentElement).appendChild(link);
		};

		if (HREF.includes('eporner.com') || bunkerRegex.test(HREF) || balbumsRegex.test(HREF)) {
			const matchedIcon = CONFIG.FAVICON_MAP.find(entry =>
																									(entry.match && HREF === entry.match) ||
																									(entry.include && HREF.includes(entry.include))
																								 );

			if (matchedIcon) {
				let applying = false;
				const apply = () => {
					if (applying) return;          // nicht in die eigene Mutation laufen
					applying = true;
					setFavicon(matchedIcon.icon);
					applying = false;
				};
				apply();

				// balbums/setzt das Favicon spaeter selbst -> beobachten und erneut setzen.
				if (balbumsRegex.test(HREF)) {
					new MutationObserver(() => {
						const current = document.querySelector('link[data-gm-favicon]');
						if (!current || current.getAttribute('href') !== matchedIcon.icon) apply();
					}).observe(document.head || document.documentElement, {
						childList: true,
						subtree: true,
						attributes: true,
						attributeFilter: ['href']
					});
				}
			}
		}

		// =============================================================================
		// FILTER: LOW-QUALITY & VR (Eporner) & VR -> HD BTN (Hauptseite)
		// =============================================================================
		if (isOn('lowQualityFilter') && HREF.includes('eporner.com')) {
			// 1. CSS EINMALIG global -> verhindert das Flackern des VR-Links vor dem JS.
			addStyle('custom-eporner-style', `
      #toptopbelin a[href="/cat/vr-porn/"] { display: none !important; }
    `);

			const isVideoPage = HREF.includes('/video-');
			// Regex prueft auf /profile/IRGENDWAS/playlists/
			const isProfilePlaylistsPage = /\/profile\/.*\/playlists\//.test(HREF);

			const isProtected = (el) => {
				// 1. Schutz fuer Playlisten auf einer Video-Seite
				if (isVideoPage && el.closest('#inplaylistsdiv')) return true;
				// 2. Schutz fuer Playlisten auf der Profil-Seite
				if (isProfilePlaylistsPage && el.closest('.ep-cols-container .streamevents')) return true;
				return false;
			};

			/**
     * Baut neben dem (versteckten) VR-Link einen echten HD-Link ein, statt den
     * href umzuschreiben. Vorher: Link bekam 'hd-ready' + sichtbar - wenn Eporner
     * die Navigation neu rendert, war der Zustand wieder weg.
     */
			const fixVrNavLink = () => {
				const vrLink = document.querySelector('#toptopbelin a[href="/cat/vr-porn/"]');
				if (!vrLink || vrLink.dataset.gmHd === '1') return;

				const hdLink = vrLink.cloneNode(true);
				hdLink.removeAttribute('href');
				hdLink.href = '/cat/hd-1080p/';
				hdLink.textContent = 'HD';
				hdLink.dataset.gmHd = '1';
				vrLink.dataset.gmHd = '1';
				vrLink.after(hdLink);
			};

			const isLowQuality = (mb) => {
				if (!mb.classList.contains('hdy')) return true;                       // kein HD-Badge
				if (mb.querySelector('div.mbimg span.vrico')) return true;            // VR
				if (mb.querySelector('span.mb-uploader.ischannel')) return true;       // Channel-Upload
				return false;
			};

			const processRoot = (root) => {
				fixVrNavLink();

				const candidates = [];
				if (root.nodeType === 1 && root.matches('div.mb')) candidates.push(root);
				root.querySelectorAll('div.mb').forEach(el => candidates.push(el));

				candidates.forEach(el => {
					if (el.dataset.gmChecked === '1') return;
					el.dataset.gmChecked = '1';
					if (isProtected(el)) return;
					if (isLowQuality(el)) el.remove();
				});

				// Leere Tages-Container entfernen.
				root.querySelectorAll('div.streameventsday.showAll').forEach(container => {
					if (container.dataset.gmChecked === '1') return;
					container.dataset.gmChecked = '1';
					// Auf der Profil-Playlist-Seite nicht loeschen: geschuetzte Playlisten
					// haben kein '.hdy' und der Container waere sonst faelschlich "leer".
					if (isProfilePlaylistsPage && container.closest('.ep-cols-container')) return;
					if (!container.querySelector('div.mb.hdy')) container.remove();
				});
			};

			// Kompletter Durchlauf beim Laden.
			processRoot(document);

			// Danach inkrementell nur die tatsaechlich neu eingefuegten Knoten, gebuendelt
			// ueber einen Debounce (Scrollen laedt Dutzende Thumbnails nach).
			let pendingRoots = [];

			const flush = debounce(() => {
				const roots = pendingRoots;
				pendingRoots = [];
				roots.forEach(processRoot);
			}, CONFIG.FILTER_DEBOUNCE_DELAY);

			new MutationObserver((mutations) => {
				for (const m of mutations) pendingRoots.push(...collectRoots(m.addedNodes));
				if (pendingRoots.length === 0) return;
				flush();
			}).observe(document.body, { childList: true, subtree: true });
		}

		// =============================================================================
		// WATCH LATER BUTTONS (Eporner Video-Seite)
		// =============================================================================
		if (isOn('watchLaterButtons') && (HREF.includes('eporner.com/video-') || HREF.includes('eporner.com/hd-porn'))) {
			const LISTS = CONFIG.WATCH_LATER_LISTS;
			const listById = (id) => LISTS.find(l => l.id === id);

			const BTN_IDS = LISTS.map(l => `#gm-${l.id.replace(/^stl-/, '')}-btn`).join(', ');
			const OFF_COLOR = '#ae0000';
			const ON_COLOR = 'green';

			addStyle('gm-watchlater-buttons-css', `
      #simplemodal-overlay, .simplemodal-container { display: none !important; }
      ${BTN_IDS} {
          background: ${OFF_COLOR} !important;
          color: white;
          padding-left: 12px !important;
          cursor: pointer;
      }
      ${BTN_IDS}.added { background: ${ON_COLOR} !important; }
    `);

			const saveSpan = document.querySelector('span.uvmspn5');

			if (saveSpan) {
				// ------------------------------------------------------------------------
				// Modal-Handling
				//
				// Eporner hat das "Save to..."-Modal ausgetauscht: Die alten Klassen
				// (#simplemodal-overlay / .simplemodal-container) gibt es nicht mehr,
				// deshalb griff das display:none aus dem CSS nicht mehr und das Modal,
				// das wir zum Befuellen einmal anklicken, blieb einfach offen.
				//
				// Neue Strategie:
				//   1. Modal nur anklicken, wenn die Checkboxen nicht schon im DOM liegen
				//      (das neue Modal ist evtl. dauerhaft gerendert -> gar kein Klick).
				//   2. Nach dem Bauen der Buttons das Modal ueber den eigenen X-Button
				//      bzw. Escape schliessen lassen.
				//   3. Klappt das nicht: Modal generisch finden und per Inline-Style
				//      verstecken. Klick auf den Original-Button gibt es wieder frei.
				// ------------------------------------------------------------------------
				let hiddenModalEls = [];

				const isShown = (el) => {
					if (!el) return false;
					const s = getComputedStyle(el);
					if (s.display === 'none' || s.visibility === 'hidden') return false;
					const r = el.getBoundingClientRect();
					return r.width > 0 && r.height > 0;
				};

				/** Findet Panel + Overlay des Save-Modals rueckwaerts von den Checkboxen. */
				const findSaveModal = () => {
					const anchor = document.querySelector('#stl-wl, #stl-fav, input[id^="stl-pl-"]');
					if (!anchor) return null;

					// Panel: naechster Vorfahre mit modal/popup/dialog im Namen,
					// sonst naechster positionierter Vorfahre.
					let panel = anchor.closest('[class*="modal" i], [class*="popup" i], [class*="dialog" i]');
					if (!panel) {
						let el = anchor.parentElement;
						while (el && el !== document.body) {
							const pos = getComputedStyle(el).position;
							if (pos === 'fixed' || pos === 'absolute') { panel = el; break; }
							el = el.parentElement;
						}
					}
					if (!panel) return null;

					// Overlay: aeusserster fixierter Vollbild-Vorfahre (Backdrop). Aufsteigen
					// stoppen, wenn der Kandidat echten Seitencode enthaelt (dann ist es
					// kein Modal-Overlay mehr, sondern ein Seiten-Wrapper).
					let overlay = panel;
					let p = panel.parentElement;
					while (p && p !== document.body) {
						if (getComputedStyle(p).position !== 'fixed') break;
						if (p.querySelector('header, main, #EPvideo')) break;
						const r = p.getBoundingClientRect();
						if (r.width < window.innerWidth * 0.9 || r.height < window.innerHeight * 0.9) break;
						overlay = p;
						p = p.parentElement;
					}

					// Manche Modals legen die Abdunklung als eigenes Element NEBEN das Panel.
					const extras = [];
					for (const sib of overlay.parentElement?.children || []) {
						if (sib === overlay || overlay.contains(sib) || sib.contains(overlay)) continue;
						const s = getComputedStyle(sib);
						if (s.position !== 'fixed' || s.display === 'none') continue;
						const r = sib.getBoundingClientRect();
						if (r.width >= window.innerWidth * 0.9 && r.height >= window.innerHeight * 0.9) extras.push(sib);
					}
					return { panel, overlay, extras };
				};

				/** Schliesst das Modal ueber den eigenen X-Button (falls auffindbar). */
				const tryCloseButton = (panel) => {
					const candidates = panel.querySelectorAll(
						'[class*="close" i], [aria-label*="close" i], [data-dismiss], .simplemodal-close'
					);
					for (const btn of candidates) {
						const r = btn.getBoundingClientRect();
						if (r.width > 64 || r.height > 64) continue; // nur kleine X-Elemente
						btn.click();
						return true;
					}
					// X als Text-Zeichen (✕, ×, ...) als Rueckfallebene
					for (const el of panel.querySelectorAll('button, span, i, div')) {
						if (el.childElementCount) continue;
						const t = (el.textContent || '').trim();
						if (['✕', '×', 'x', 'X', '⨯', '✖'].includes(t)) { el.click(); return true; }
					}
					return false;
				};

				const pressEscape = () => {
					for (const type of ['keydown', 'keyup']) {
						document.dispatchEvent(new KeyboardEvent(type, {
							key: 'Escape', code: 'Escape', keyCode: 27, which: 27,
							bubbles: true, cancelable: true
						}));
					}
				};

				const legacyHideSaveModal = () => {
					// Fallback fuer das alte simplemodal (falls Eporner zurueckwechselt).
					const oldContainer = document.querySelector('.simplemodal-container');
					if (oldContainer) {
						oldContainer.style.setProperty('display', 'none', 'important');
						document.getElementById('simplemodal-overlay')
							?.style.setProperty('display', 'none', 'important');
						return;
					}

					const modal = findSaveModal();
					if (!modal) { pressEscape(); return; }        // gar nicht (mehr) da
					if (!isShown(modal.panel) && !isShown(modal.overlay) && !modal.extras.some(isShown)) {
						return;                                     // schon geschlossen
					}

					// 1. Versuch: seiteneigener X-Button ...
					if (tryCloseButton(modal.panel)) return;

					// 2. Versuch: Escape (viele Eigenbau-Modals hoeren darauf) ...
					pressEscape();

					// 3. Falls beides nichts bringt: hart verstecken.
					setTimeout(() => {
						const again = findSaveModal();
						if (!again) return;
						const targets = [...new Set([again.overlay, ...again.extras])].filter(isShown);
						if (!targets.length) return;
						hiddenModalEls = targets;
						targets.forEach(el => el.style.setProperty('display', 'none', 'important'));
						console.log('[Eporner] Save-Modal per Fallback versteckt:', targets);
					}, 350);
				};

				const restoreSaveModal = () => {
					hiddenModalEls.forEach(el => el.style.removeProperty('display'));
					hiddenModalEls = [];
				};

				// ------------------------------------------------------------------------
				// Lautloses Befuellen: Solange wir das Modal selbst zum Auslesen der
				// Checkboxen oeffnen, ist #EPmodal-overlay per CSS unsichtbar
				// (visibility/opacity, NICHT display:none - die Seite soll normal damit
				// arbeiten koennen). Danach wird es ueber die seiteneigene Close-Funktion
				// regulaer geschlossen und die Sperre wieder entfernt.
				// ------------------------------------------------------------------------
				const silentStyle = document.createElement('style');
				silentStyle.id = 'gm-silent-save-modal';
				silentStyle.textContent = `
					#EPmodal-overlay {
						visibility: hidden !important;
						opacity: 0 !important;
						pointer-events: none !important;
						transition: none !important;
						animation: none !important;
					}`;
				const releaseSilent = () => silentStyle.remove();

				/** Schliesst das Modal ueber die seiteneigene Funktion / den X-Button. */
				const closeSaveModalNative = () => {
					const btn = document.querySelector('#EPmodal-overlay #modal-save-to .ep-modal-close');
					if (btn) { btn.click(); return true; }
					const uw = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
					if (document.getElementById('EPmodal-overlay') && typeof uw.EP_modal_playlist_close === 'function') {
						try { uw.EP_modal_playlist_close(); return true; } catch (e) { /* weiter zum Fallback */ }
					}
					return false;
				};

				const hideSaveModal = () => {
					// Modal wurde nicht von uns geoeffnet -> alte Logik genuegt.
					if (!silentStyle.isConnected) { legacyHideSaveModal(); return; }

					let tries = 0;
					const attempt = () => {
						if (!silentStyle.isConnected) return;       // User hat selbst geklickt
						if (closeSaveModalNative()) {
							setTimeout(releaseSilent, 60);
							return;
						}
						// Overlay evtl. noch nicht gerendert -> kurz weiter versuchen (~1s).
						if (++tries < 40) { setTimeout(attempt, 25); return; }
						releaseSilent();
						legacyHideSaveModal();
					};
					attempt();
				};

				// Modal nur oeffnen, wenn die Checkboxen nicht schon im DOM liegen.
				if (!document.querySelector('#stl-wl, #stl-fav, input[id^="stl-pl-"]')) {
					(document.head || document.documentElement).appendChild(silentStyle);
					saveSpan.click();
				}

				// Klickt der User selbst auf den Button, sofort freigeben.
				saveSpan.addEventListener('click', (e) => { if (e.isTrusted) releaseSilent(); }, true);

				// Die Farbe wird INLINE gesetzt, nicht per Klasse. Grund: '.added' ist
				// bei Eporner ein Klassenname der Seite selbst. Sobald die Seite ihre
				// eigenen Playlist-Knoepfe neu rendert, landet '.added' auch auf unseren
				// Spans und die Seiten-CSS faerbt sie gruen - unabhaengig vom Zustand.
				const setColor = (button, isChecked) => {
					const color = isChecked ? ON_COLOR : OFF_COLOR;
					button.style.setProperty('background', color, 'important');
					button.style.setProperty('background-color', color, 'important');
				};

				const syncButton = (checkbox, button, labels) => {
					const isChecked = !!checkbox.checked;
					button.textContent = isChecked ? labels.on : labels.off;
					button.classList.toggle('added', isChecked);
					setColor(button, isChecked);
					return isChecked;
				};

				const createButton = (checkbox, id, labels, insertAfter) => {
					if (!checkbox) return insertAfter;

					const button = document.createElement('span');
					button.id = id;
					syncButton(checkbox, button, labels);
					insertAfter.parentNode.insertBefore(button, insertAfter.nextSibling);

					// Checkbox bei jedem Zugriff neu suchen - Eporner rendert das Modal
					// nach einem Klick evtl. neu, eine alte Referenz zeigt dann ins Leere.
					const liveCheckbox = () => document.getElementById(checkbox.id) || checkbox;

					let syncTimer;
					const update = () => { clearTimeout(syncTimer); syncButton(liveCheckbox(), button, labels); };
					checkbox.addEventListener('change', update);
					button.addEventListener('click', () => {
						liveCheckbox().click();
						syncTimer = setTimeout(update, 250);
					});

					return button;
				};

				/** Fallback-Labels aus dem sichtbaren Text des Labels holen. */
				const inferLabels = (checkbox) => {
					const label = checkbox.closest('label')
					|| document.querySelector(`label[for="${checkbox.id}"]`);
					const text = (label?.textContent || checkbox.getAttribute('data-name') || 'Playlist').trim();
					return { on: `✅ In ${text}`, off: `➕ Add to ${text}` };
				};

				let built = false;

				// Sofort reagieren, sobald die Checkboxen im DOM auftauchen (statt auf den
				// naechsten 100ms-Poll zu warten) - so ist das Modal gar nicht erst sichtbar.
				const checkboxObserver = new MutationObserver(() => {
					if (!built && document.querySelector('#stl-wl, #stl-fav, input[id^="stl-pl-"]')) {
						checkboxObserver.disconnect();
						buildButtons();
					}
				});

				const cancelWait = waitFor(() => {
					const found = document.querySelector('#stl-wl, #stl-fav, input[id^="stl-pl-"]');
					if (found) buildButtons();
					return found;
				}, { timeout: 5000, interval: 100 });

				if (!built) {
					checkboxObserver.observe(document.documentElement, { childList: true, subtree: true });
					setTimeout(() => checkboxObserver.disconnect(), 6000);
				}

				// Sicherheitsnetz: scheitert das Befuellen, Modal nach 6s trotzdem zu.
				setTimeout(() => { if (!built) { hideSaveModal(); releaseSilent(); } }, 6000);

				function buildButtons() {
					if (built) return true;
					built = true;
					cancelWait();
					checkboxObserver.disconnect();

					// Bekannte Listen in der Reihenfolge aus CONFIG.
					const known = LISTS
					.map(l => ({ cb: document.getElementById(l.id), labels: { on: l.on, off: l.off } }))
					.filter(entry => entry.cb);

					// Unbekannte Playlists (nicht in CONFIG) bekommen Labels aus dem Text.
					const unknown = Array.from(document.querySelectorAll('input[id^="stl-pl-"]'))
					.filter(cb => !listById(cb.id))
					.map(cb => ({ cb, labels: inferLabels(cb) }));

					let lastBtn = saveSpan;
					[...known, ...unknown].forEach(({ cb, labels }) => {
						const btnId = `gm-${cb.id.replace(/^stl-/, '')}-btn`;
						lastBtn = createButton(cb, btnId, labels, lastBtn) || lastBtn;
					});

					// Modal wieder schliessen - das machte frueher das display:none-CSS.
					hideSaveModal();

					// Klick auf den Original-Button: eigenes Verstecken aufheben, die
					// Seite oeffnet das Modal dann selbst wieder normal.
					saveSpan.addEventListener('click', () => {
						releaseSilent();
						restoreSaveModal();
						// alter simplemodal-Fallback: per Inline-Style sichtbar machen
						document.querySelector('#simplemodal-overlay')?.style.setProperty('display', 'block', 'important');
						document.querySelector('.simplemodal-container')?.style.setProperty('display', 'block', 'important');
					});
					return true;
				}
			}
		}

		// =============================================================================
		// WATCH LATER HOVER (Eporner Thumbnails)
		// =============================================================================
		if (isOn('watchLaterHover') && HREF.includes('eporner.com')) {
			const { jQuery: $, EPwatchLaterList, EPt, EPchangeWatchLater, EPcheckVideos } = unsafeWindow;

			if ($ && EPwatchLaterList && EPchangeWatchLater) {
				// CSS-Regel fuer den Hover-Effekt einmalig in den Head laden.
				addStyle('ep-custom-hover-css', `
        .mb .watchlater {
            opacity: 0;
            transition: opacity 0.15s ease-in-out;
            /* Wichtig, damit unsichtbare Boxen keine Klicks abfangen: */
            pointer-events: none;
        }
        .mb:hover .watchlater {
            opacity: 1;
            pointer-events: auto;
        }
      `);

				const isInWatchLater = (videoId) => typeof EPwatchLaterList[`v${videoId}`] !== 'undefined';

				const createWatchLaterBox = (element) => {
					// id und dataset.id sind Pflicht - vorher griff's auf 'vundefined'.
					const videoId = element.dataset.id;
					if (!element.id || !videoId || element.querySelector('.watchlater')) return;

					let isAdded = isInWatchLater(videoId);

					const box = $(`
                <div class="watchlater ${isAdded ? 'added' : ''}">
                    <span>${isAdded ? EPt('Added') : EPt('Watch later')}</span><i></i>
                </div>
            `);

					box.on('click', (e) => {
						e.preventDefault(); // verhindert unerwartetes Scrollen/Navigieren
						e.stopPropagation();

						EPchangeWatchLater(videoId, isAdded ? 0 : 1);
						isAdded = !isAdded;
						if (isAdded) EPwatchLaterList[`v${videoId}`] = true;
						else delete EPwatchLaterList[`v${videoId}`];

						box.toggleClass('added', isAdded);
						box.find('span').text(isAdded ? EPt('Added') : EPt('Watch later'));
					});

					$(element).find('.mbimg').append(box);
					element.dataset.gmWlBox = '1';
				};

				const handleNewRoots = (mutations) => {
					const roots = new Set();
					mutations.forEach(m => collectRoots(m.addedNodes).forEach(n => roots.add(n)));
					if (roots.size === 0) return;

					let sawNewThumb = false;
					roots.forEach(root => {
						const thumbs = [];
						if (root.nodeType === 1 && root.matches('.mb')) thumbs.push(root);
						root.querySelectorAll('.mb').forEach(el => thumbs.push(el));
						thumbs.forEach(el => {
							if (el.dataset.gmWlBox === '1') return;
							sawNewThumb = true;
							createWatchLaterBox(el);
						});
					});

					// EPcheckVideos ist teuer -> nur aufrufen, wenn wirklich neue Thumbs kamen.
					if (sawNewThumb && typeof EPcheckVideos === 'function') EPcheckVideos();
				};

				const sweep = (mutations) => handleNewRoots(
					mutations && mutations.length ? mutations : [{ addedNodes: [document.body] }]
				);

				sweep();
				new MutationObserver(sweep).observe(document.body, { childList: true, subtree: true });
			}
		}

		// =============================================================================
		// UPLOAD DATE ANZEIGEN (Eporner)
		// =============================================================================
		if (isOn('uploadDate') && HREF.includes('eporner.com/video-')) {
			const CLOCK_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" style="margin-right: 4px; fill: #999;">
            <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V9h14v10zm0-12H5V5h14v2zM7 11h10v2H7zm0 4h10v2H7zm0 4h10v2H7z"/>
        </svg>`;

			/**
     * Vorher wurde der JSON-Text mit .replace(/\\+/g, '\\\\') "bereinigt" - das
     * verdoppelt jeden Backslash und zerstoert damit gueltige Escapes.
     * Also: erst roh parsen, dann @graph, dann Regex als letzte Rettung.
     */
			const readUploadDate = (raw) => {
				if (!raw) return null;
				try {
					const parsed = JSON.parse(raw.trim());
					if (parsed.uploadDate) return parsed.uploadDate;
					if (Array.isArray(parsed)) {
						const hit = parsed.find(n => n && n.uploadDate);
						if (hit) return hit.uploadDate;
					}
					if (parsed['@graph']) {
						const hit = parsed['@graph'].find(n => n && n.uploadDate);
						if (hit) return hit.uploadDate;
					}
				} catch { /* faellt unten in den Regex */ }
				const match = raw.match(/"uploadDate"\s*:\s*"([^"]+)"/);
				return match ? match[1] : null;
			};

			// Alle JSON-LD-Bloecke durchgehen: die Seite hat oft mehrere, der erste
			// muss nicht der mit uploadDate sein.
			let uploadDate = null;
			for (const node of document.querySelectorAll('script[type="application/ld+json"]')) {
				uploadDate = readUploadDate(node.textContent);
				if (uploadDate) break;
			}

			if (uploadDate) {
				const date = new Date(uploadDate);
				if (!Number.isNaN(date.getTime())) {
					const formatted = date.toLocaleString('de-DE', {
						day: '2-digit',
						month: '2-digit',
						year: 'numeric',
						hour: '2-digit',
						minute: '2-digit',
						hour12: false
					}) + ' Uhr';

					const qualityElements = document.querySelectorAll('span.vid-quality');
					if (qualityElements.length > 0) {
						const lastQuality = qualityElements[qualityElements.length - 1];

						if (!document.querySelector('.upload-date-span')) {
							const dateSpan = document.createElement('span');
							dateSpan.className = 'upload-date-span';
							dateSpan.style.cssText = 'margin-left: 10px; color: #999; font-size: 12px; display: inline-flex; align-items: center; vertical-align: middle;';
							// textContent statt innerHTML - keine Template-Zeichen aus der Seite.
							dateSpan.insertAdjacentHTML('afterbegin', CLOCK_ICON);
							dateSpan.appendChild(document.createTextNode(` ${formatted}`));
							lastQuality.parentNode.insertBefore(dateSpan, lastQuality.nextSibling);

							const heading = document.querySelector('#video-info h1');
							if (heading) {
								heading.style.display = 'flex';
								heading.style.alignItems = 'center';
								heading.querySelectorAll('span').forEach(span => {
									span.style.display = 'inline-flex';
									span.style.alignItems = 'center';
								});
							}
						}
					}
				} else {
					console.warn('[Eporner] Ungueltiges uploadDate:', uploadDate);
				}
			}
		}

		// =============================================================================
		// BUNKR: DATEIEN FILTERN
		// =============================================================================
		if (isOn('bunkrFilter') && HREF.includes('bunkr.') && (HREF.includes('/a/') || HREF.includes('/f/'))) {
			/** Nur die echte Endung des Dateinamens pruefen, nicht irgendein Substring. */
			const filenameFrom = (value) => {
				if (!value) return '';
				return String(value).split(/[?#]/)[0].split('/').pop() || '';
			};
			const isBlocked = (item) => {
				const candidates = [
					item.getAttribute('title') || item.getAttribute('data-name') || '',
					item.querySelector('a')?.getAttribute('href') || '',
					item.querySelector('img')?.getAttribute('src') || ''
				];
				return candidates.some(raw => {
					const name = filenameFrom(raw).toLowerCase();
					return CONFIG.BLOCKED_EXTENSIONS.some(ext => name.endsWith(ext));
				});
			};

			const filterRoot = (root) => {
				const selector = HREF.includes('/a/')
					? 'main > div.grid.grid-images > div'
					: '#related-files-grid > div';

				const items = [];
				if (root.nodeType === 1 && root.matches?.(selector)) items.push(root);
				root.querySelectorAll(selector).forEach(el => items.push(el));

				items.forEach(item => {
					if (item.dataset.gmChecked === '1') return;
					item.dataset.gmChecked = '1';
					if (isBlocked(item)) item.remove();
				});
			};

			// debounce() behaelt nur die Argumente des LETZTEN Aufrufs -> frueher gingen
			// Roots aus frueheren Mutationen verloren (pending wurde schon geleert).
			// Jetzt sammelt pending bis zum Debounce-Ende, der Callback leert es erst dann.
			const pending = new Set();
			const sweep = debounce(() => {
				const roots = Array.from(pending);
				pending.clear();
				roots.forEach(filterRoot);
			}, CONFIG.FILTER_DEBOUNCE_DELAY);

			filterRoot(document);

			new MutationObserver((mutations) => {
				let changed = false;
				mutations.forEach(m => collectRoots(m.addedNodes).forEach(n => { pending.add(n); changed = true; }));
				if (changed) sweep();
			}).observe(document.body, { childList: true, subtree: true });
		}

		// =============================================================================
		// EPORNER: PROFIL-FILTER (z. B. TrunkSSJ)
		// =============================================================================
		for (const [profile, selector] of Object.entries(CONFIG.HIDE_PROFILE_ENTRIES)) {
			if (!HREF.includes(`eporner.com/profile/${profile}`)) continue;

			const removeEntries = () => {
				document.querySelectorAll(selector).forEach(item => {
					if (item.textContent.includes(profile)) item.remove();
				});
			};

			removeEntries();

			// Nur triggern, wenn wirklich neue Elemente hinzugefuegt wurden - sonst
			// feuert der Observer auch bei jedem eigenen remove().
			// debounce() reicht nur die Argumente des letzten Aufrufs durch. War das ein
			// reiner remove()-Batch, wurde ein davor liegender add-Batch nie verarbeitet.
			// Daher: Flag im Observer setzen, der Debounce wertet nur das Flag aus.
			let dirty = false;
			const runRemoval = debounce(() => {
				if (!dirty) return;
				dirty = false;
				removeEntries();
			}, 250);

			new MutationObserver((mutations) => {
				if (mutations.some(m => m.addedNodes.length > 0)) {
					dirty = true;
					runRemoval();
				}
			}).observe(document.body, { childList: true, subtree: true });
		}

		// =============================================================================
		// MENU (GM_registerMenuCommand)
		// =============================================================================
		registerToggle('autoUnmute', 'Auto-Unmute & Autoplay (Eporner)');
		registerToggle('lowQualityFilter', 'Low-Quality/VR/Channel-Filter (Eporner)');
		registerToggle('watchLaterHover', 'Watch-Later Hover-Box (Eporner)');
		registerToggle('watchLaterButtons', 'Watch-Later/Playlist-Knoepfe (Eporner Video)');
		registerToggle('showAllRelated', 'Alle verwandten Videos anzeigen');
		registerToggle('uploadDate', 'Upload-Datum anzeigen');
		registerToggle('bunkrFilter', 'Dateifilter (Bunkr/Balbums)');

	};

	// Rest erst ausfuehren, wenn <body> existiert (Script startet bei document-start).
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', main, { once: true });
	} else {
		main();
	}
})();

/*
  5.5 -> 5.6
  - Aufraeumen: addStyles() und addStyleOnce() zu einer Funktion addStyle(id, css)
    zusammengelegt. GM_addStyle-Grant entfernt (fehlt in manchen Managern).
  - Favicon-Daten: Base64 nur noch einmal in ICONS definiert, FAVICON_MAP
    verweist darauf (vorher je Eintrag ausgeschrieben).
  - Favicon-Block (FAVICON_MAP.find) korrekt eingerueckt.
  - Playlist-IDs und Labels nach CONFIG.WATCH_LATER_LISTS verschoben
    (Reihenfolge = Reihenfolge der Buttons). Fehler behoben: Playlist
    stl-pl-1850259227 heisst jetzt "pf" statt "Elite".
  - Upload-Datum: alle ld+json-Bloecke werden geprueft, nicht nur der erste.
  - Versionsheader auf 5.6 angehoben.
  - Unveraendert: Fruehfilter (gm-early-filter / gm-early-pending). Der Blitzer
    ist vorerst zurueckgestellt.

  5.4 -> 5.5
  - BUG: Low-Quality/VR/Channel-Thumbs blitzten nach dem Laden kurz auf (~1ms),
    bevor sie ausgeblendet wurden. Ursache: Die Frueh-CSS-Regeln griffen nicht
    fuer alle Thumbs (z. B. Klassen oder Kind-Elemente kamen erst spaeter ins DOM),
    und das JS-Entfernen lief erst nach DOMContentLoaded.
    Fix: Frueh-Observer (document-start) klassifiziert jeden div.mb in einer
    Mikrotask, also vor dem Paint. Unklassifizierte Thumbs sind bis dahin
    unsichtbar (visibility). Geschuetzte Bereiche (Playlisten) bleiben sichtbar.
    Sicherheitsnetz: Die Sperre faellt nach 3s automatisch weg.
  - Versionsheader auf 5.5 angehoben.

  5.3 -> 5.4
  - BUG: Bunkr-Filter verlor Knoten. debounce() reicht nur die Argumente des
    LETZTEN Aufrufs durch, pending wurde aber schon vor dem Debounce geleert ->
    Roots frueherer Mutationen gingen verloren. Jetzt sammelt pending bis zum
    Debounce-Ende, der Callback leert es erst dort.
  - BUG: Profil-Filter (TrunkSSJ) hatte dasselbe Problem. War der letzte Batch
    ein reiner remove()-Batch (durch den eigenen Filter), wurde ein davor
    liegender add-Batch nie verarbeitet. Fix: dirty-Flag im Observer, der
    Debounce wertet nur das Flag aus.
  - Menue-Schalter aktiviert: registerToggle() war auskommentiert, obwohl der
    5.0-Changelog Persistenz und Menue versprach. Alle 7 Module sind jetzt ueber
    das Tampermonkey-Menue schaltbar (Reload noetig).
  - Low-Quality/VR/Channel-Thumbs werden per Frueh-CSS ab document-start
    versteckt, bevor das JS sie entfernt (kein kurzes Aufblitzen mehr).
    Geschuetzte Playlist-Bereiche sind per :not() ausgenommen (wie isProtected).
    Dafuer: @run-at document-start; der Rest des Scripts laeuft in main() und
    startet bei DOMContentLoaded.
  - @include *://*eporner.com* ersetzt durch @match *://*.eporner.com/*
    (matchte vorher jede URL, die 'eporner.com' irgendwo enthielt).
    Bunkr/Balbums bleiben @include (kein Wildcard-TLD in @match), nur mit /*.
  - Versionsheader auf 5.4 angehoben.

  5.21 -> 5.3
  - Umstellung auf @run-at document-start für flackerfreien Start.
  - Früh-CSS injiziert Low-Quality/VR/Channel-Thumbs sofort beim Laden aus.
  - Bunkr-Filter Debounce-Fix (gesammelte Roots gehen nicht mehr verloren).
  - Profil-Filter MutationObserver mit State-Flag abgesichert.
  - Vollständige Kapselung der Hauptlogik in main() via DOMContentLoaded.

  5.1 -> 5.21
  - BUG: Save-to-Modal blitzte nach dem Laden kurz auf. Das Script oeffnet das
    Modal, um die Checkboxen auszulesen, und schliesst es danach wieder. Dieser
    Klick war fuer den Nutzer sichtbar (ca. 1ms).
    Fix: #EPmodal-overlay wird waehrend dieses Vorgangs per CSS unsichtbar
    gemacht (visibility/opacity/pointer-events, bewusst NICHT display:none, damit
    EP.modal normal weiterarbeitet). Die Sperre wird aufgehoben, sobald das Modal
    wieder geschlossen ist, oder sofort bei einem echten Klick des Nutzers.
  - Schnelleres Erkennen: zusaetzlich zum 100ms-Polling beobachtet ein
    MutationObserver das DOM und baut die Buttons, sobald die Checkboxen da sind.
  - Schliessen ueber die Seite selbst: .ep-modal-close bzw. EP_modal_playlist_close()
    statt Raten ueber Klassennamen. Dadurch wird auch EP.modal.close() korrekt
    ausgefuehrt und der Scroll-Lock wieder freigegeben.
  - Die alte Suche (findSaveModal / tryCloseButton / Escape / display:none) bleibt
    nur noch als Fallback erhalten, falls Eporner zurueckwechselt. Sie traf im
    neuen Markup die falschen Elemente (ul.modal-save-to-list statt des Panels).
  - Manueller Klick auf den Original-Save-Button hebt die Sperre sofort auf.
  - Sicherheitsnetz: nach 6s wird das Modal in jedem Fall geschlossen und die
    Sperre entfernt, falls das Befuellen scheitert.
  - Versionsheader auf 5.21 angehoben.

  5.0 -> 5.1
  - BUG: Video blieb stumm und liess sich nicht pausieren. startPlayback() war
    nicht idempotent: der MutationObserver auf document.body rief es bei JEDER
    Seitenmutation erneut auf (Werbung, Kommentare, verwandte Videos) und
    setzte jedes Mal muted(true) + play(). Da unmutePlayer per WeakSet nur EIN
    Mal entmutet, blieb der Ton danach endgueltig weg - und ein Klick auf Pause
    wurde vom selben Pfad wieder in play()+muted(true) umgedeutet.
    Fix: handled-WeakSet, startPlayback() fasst einen Player nur noch einmal an.
  - HARTENING: clearInteractionListeners() laeuft jetzt in JEDEM Zweig von
    unmutePlayer, nicht nur nach dem Setzen. Sonst bliebe ein Click-Handler
    stehen, wenn 'playing' ein zweites Mal feuert.
  - onUserInteraction() setzt kein muted(true) mehr: bei einer Nutzergeste ist
    play() auch mit Ton erlaubt, und das erneute Stummschalten war die Ursache
    dafuer, dass Pause nicht funktionierte.
  - BUG: Playlist-Buttons waren gruen, egal ob der Eintrag wirklich drin war.
    Die Farbe kam aus der Klasse '.added' - ein Klassenname, den Eporner selbst
    fuer seine eigenen Playlist-Knoepfe benutzt und selbst gruen faerbt. Beim
    Neu-Rendern der Seite landete die Klasse auch auf unseren Spans.
    Fix: Farbe inline per style.setProperty(..., 'important') setzen; das
    schlaegt jedes Stylesheet und haengt nur noch am Checkbox-Zustand.
  - Checkboxen werden bei jedem Zugriff neu per ID gesucht: Eporner rendert
    das Modal nach einem Klick neu, eine festgehaltene Referenz veraltete.
  - Harness: 2 neue Suiten (PLAYER-RE-HIJACK, BLOCKED-AUTOPLAY, BUTTON-FARBE).

  4.5 -> 5.0
  - BUG: Auto-Unmute lief nie. `player.volume(currentVolume)` war ein ReferenceError
    (undokumentierte Variable) unter 'use strict' -> Handler brach vor muted(false) ab.
  - BUG: Bunkr-Filter hat mit `text.includes('.00')` auch normale Dateien wie
    "bild.001.jpg" entfernt. Jetzt wird nur noch die echte Endung geprueft.
  - BUG: favicon.replace entfernte/re-erteuerte das <link>-Element -> Flackern +
    Reload der Icon-URL. Jetzt wird nur noch das href gesetzt; apple-touch-icon
    bleibt unangetastet.
  - BUG: Fullscreen-Handler band bei jedem neuen Element einen weiteren
    'fullscreenchange'-Listener an document (Observer auf class-Attribute).
  - Der Low-Quality-Filter laeuft jetzt inkrementell ueber addedNodes statt
    querySelectorAll ueber das ganze document.
  - Watch-Later-Knoepfe werden generisch aus allen #stl-* Checkboxen gebaut
    (feste Playlist-IDs als Label-Map + Fallback aus dem Label-Text).
  - Upload-Datum: JSON.parse ohne Quoting-Zerstoerung, @graph-Fallback, Invalid-Date-Guard.
  - GM_getValue/GM_setValue/GM_registerMenuCommand waren deklariert aber ungenutzt ->
    Settings werden jetzt persistiert, Menue-Schalter toggeln die Module.
*/