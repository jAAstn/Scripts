// ==UserScript==
// @name         Eporner & Bunkr QOL++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      5.74
// @description  Enhances Eporner and Bunkr with auto-unmute, UI fixes, auto-show related, favicon changing, fullscreen exit scrolling, filtering of low-res/VR content, improved watch later buttons, and profile scroll protection.
// @include      *://*.eporner.com/*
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

		// Wie lange auf ajax3.js (jQuery, EPwatchLaterList, ...) gewartet wird
		PAGE_LIBS_TIMEOUT_MS: 15000,

		// Abstand beim Scrollen zurueck zum Player (Header-/Ad-Hoehe)
		EPORNER_SCROLL_OFFSET: 40,
		BUNKR_SCROLL_OFFSET: 66.5,

		BLOCKED_EXTENSIONS: ['.00', '.part', '.f4v', '.gif'],
		BLOCKED_PATTERNS: [
			/\.part\d+\.(rar|zip|7z|tar|gz|rev)$/i,  // *.part1.rar, *.part02.zip, ...
			/\-seg\d+\.mp4$/i,                       // *--seg1.mp4, *-seg02.mp4, ...
			/\.\d{3}$/i,                             // *.001, *.002, *.003 ... (HJSplit/7-Zip)
			/\.r\d{2,3}$/i,                          // altes RAR-Volume: *.r00, *.r01 …
			/\.z\d{2,3}$/i                           // Split-ZIP: *.z01, *.z02 …
		],

		// Profil, dessen Upload-Eintraege komplett verschwinden sollen
		HIDE_PROFILE_ENTRIES: { 'TrunkSSJ': '.streamevents' },

		// Watch-Later-/Playlist-Knoepfe. id = Checkbox-ID der Seite,
		// on/off = Button-Text im Zustand "drin" bzw. "nicht drin".
		// Reihenfolge = Reihenfolge der Buttons auf der Seite.
		WATCH_LATER_LISTS: [
			{ id: 'stl-fav',           on: '💛 In Favorites',   off: '🔝 Add to Favorites' },
			{ id: 'stl-wl',            on: '💾 In Watch-Later', off: '➕ Add to Watch-Later' },
			{ id: 'stl-pl-1848755499', on: '📥 In Downloaded',  off: '✅ Add to Downloaded' },
			{ id: 'stl-pl-1850259227', on: '💯 In pf',          off: '⚠️ Add to pf' },
			{ id: 'stl-pl-1851218539', on: '👀 In Web',         off: '🔥 Add to Web' },
			{ id: 'stl-pl-1850564436', on: '🈯 In JAV',         off: '🟦 Add to JAV' }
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
	// PERSISTENTE SETTINGS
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
	// (Blitzer ist vorerst zurueckgestellt.)
	if (isOn('lowQualityFilter') && /(^|\.)eporner\.com$/.test(location.hostname)) {
		const href = location.href;
		const isVideoPage = href.includes('/video-');
		const isProfilePlaylists = /\/profile\/.*\/playlists\//.test(href);

		const isProtected = (el) =>
		el.classList.contains('mbplaylist') ||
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

		// Zusaetzliche CSS-Regeln als Sicherheitsnetz.
		const protect = [
			isVideoPage ? ':not(#inplaylistsdiv *)' : '',
			isProfilePlaylists ? ':not(.ep-cols-container .streamevents *)' : ''
		].join('');

		const style = document.createElement('style');
		style.id = 'gm-early-filter';
		style.textContent = `
      div.mb.gm-low:not(.mbplaylist)${protect},
      div.mb:not(.hdy):not(.mbplaylist)${protect},
      div.mb:has(div.mbimg span.vrico):not(.mbplaylist)${protect},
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
			const mb = node.closest('div.mb');
			if (mb) classify(mb);
			node.querySelectorAll?.('div.mb').forEach(classify);
		};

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

	// =============================================================================
	// COMMUNITY SHOW MORE (Eporner): "Show all (N)"-Buttons automatisch ausführen
	// =============================================================================
	// ajax3.js: showMoreEvent() / EP.profile.initPage() – der Klick auf
	//   .communityshowmore macht nur: .streameventsday → class 'showAll'
	//   + Button verstecken. Kein Ajax: Die Karten sind bereits im DOM,
	//   nur per CSS versteckt.
	// Damit es so früh wie möglich passiert (bevor der Button sichtbar wird),
	// setzt ein eigener Observer (document-start, auf <html>) jeden neuen
	// Button sofort um – ohne die Click-Handler der Seite zu brauchen
	// (Bindungsreihenfolge egal).
	// Nebeneffekt: 'showAll' verhindert die CSS-Truncation, die beim
	// Neu-Rendern (z. B. Batch-Modus) sonst Karten verstecken würde.
	if (isOn('communityShowMore') && /(^|\.)eporner\.com$/.test(location.hostname)) {
		const showMoreProcessed = new WeakSet();

		const expandShowMore = (btn) => {
			if (showMoreProcessed.has(btn)) return;
			showMoreProcessed.add(btn);
			const day = btn.closest('.streameventsday') || btn.parentElement;
			if (day) day.classList.add('showAll');
			btn.style.display = 'none'; // wie $(this).hide() in ajax3.js
		};

		const expandShowMoreIn = (root) => {
			if (!root || root.nodeType !== 1) return;
			if (root.matches && root.matches('.communityshowmore')) expandShowMore(root);
			if (typeof root.querySelectorAll === 'function') {
				root.querySelectorAll('.communityshowmore').forEach(expandShowMore);
			}
		};

		const startShowMoreAutoExpand = () => {
			if (startShowMoreAutoExpand.done) return;
			startShowMoreAutoExpand.done = true;
			expandShowMoreIn(document.documentElement);
			new MutationObserver((muts) => {
				for (const m of muts) {
					for (const node of m.addedNodes) {
						if (node && node.nodeType === 1) expandShowMoreIn(node);
					}
				}
			}).observe(document.documentElement, { childList: true, subtree: true });
		};

		// document-start: <html> kann noch fehlen → kurz nachstarten, bis er da ist
		(function bootShowMore() {
			if (document.documentElement) { startShowMoreAutoExpand(); return; }
			const iv = setInterval(() => {
				if (document.documentElement) { clearInterval(iv); startShowMoreAutoExpand(); }
			}, 5);
		})();
	}

	const main = () => {

		// =============================================================================
		// UTILITY FUNKTIONEN
		// =============================================================================
		const debounce = (fn, delay = CONFIG.DEBOUNCE_DELAY) => {
			let timer;
			return (...args) => {
				clearTimeout(timer);
				timer = setTimeout(() => fn(...args), delay);
			};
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

		/** Pollt, bis predicate() truthy liefert oder der Timeout greift. */
		const waitFor = (predicate, { timeout = 5000, interval = 100 } = {}) => {
			let tries = Math.ceil(timeout / interval);
			const id = setInterval(() => {
				const ok = predicate();
				if (ok || --tries <= 0) clearInterval(id);
			}, interval);
			return () => clearInterval(id);
		};

		/** nodeType-Kurzcheck fuer Element / Document / DocumentFragment. */
		const isQueryable = (node) => !!node && (node.nodeType === 1 || node.nodeType === 9 || node.nodeType === 11);

		/** Sammelt die Knoten aus addedNodes, die selbst durch querySelectorAll passen. */
		const collectRoots = (addedNodes) =>
		Array.from(addedNodes || []).filter(isQueryable);

		// =============================================================================
		// GEMEINSAMER MUTATION-OBSERVER (Dispatcher)
		// =============================================================================
		// Statt pro Feature einen eigenen Observer auf <body> zu haengen, gibt es genau
		// einen. Handler melden sich mit onMutations() an und bekommen dieselben
		// Mutationen. Die Funktion liefert eine Abmeldefunktion zurueck.
		const mutationHandlers = new Set();
		const onMutations = (fn) => {
			mutationHandlers.add(fn);
			return () => mutationHandlers.delete(fn);
		};
		new MutationObserver((mutations) => {
			// Kopie, weil Handler sich waehrend des Durchlaufs abmelden koennen.
			for (const fn of [...mutationHandlers]) {
				try { fn(mutations); } catch (err) { console.error('[EP/Bunkr QOL] Handler-Fehler:', err); }
			}
		}).observe(document.body, { childList: true, subtree: true });

		// =============================================================================
		// SEITENERKENNUNG (ueber URL-Objekt, nicht includes() auf der Roh-URL)
		// =============================================================================
		// Hinweis: Wird einmal pro Seitenaufruf berechnet. Eporner laedt Videos
		// komplett neu, daher reicht das.
		const pageUrl = new URL(location.href);
		const PAGE = {
			host: pageUrl.hostname,
			path: pageUrl.pathname,
			isEporner: /(^|\.)eporner\.com$/.test(pageUrl.hostname),
			isBunkr: pageUrl.hostname.includes('bunkr.')
		};
		PAGE.isVideo = PAGE.isEporner && PAGE.path.startsWith('/video-');
		PAGE.isHdPorn = PAGE.isEporner && PAGE.path.startsWith('/hd-porn');
		PAGE.isProfilePlaylists = PAGE.isEporner && /^\/profile\/[^/]+\/playlists\//.test(PAGE.path);
		PAGE.isProfile = PAGE.isEporner && PAGE.path.startsWith('/profile/');
		PAGE.isBunkrFilePage = PAGE.isBunkr && (PAGE.path.startsWith('/a/') || PAGE.path.startsWith('/f/'));

		// =============================================================================
		// EPORNER: AUTO-PLAY & VIDEOJS
		// =============================================================================
		if (isOn('autoUnmute') && (PAGE.isVideo || PAGE.isHdPorn)) {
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
			// Ein videojs-Player ist KEIN DOM-Element -> kein dataset, daher WeakSet.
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
				// Laeuft dieser Player bereits? Dann NICHTS mehr anfassen.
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

			// Reagiert auf eine echte Nutzeraktion. Kein muted(true) hier.
			function onUserInteraction() {
				clearInteractionListeners();
				const player = getPlayer();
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

			// Beobachtung nur, bis der Player gestartet ist. Danach meldet sich der
			// Handler ab und laeuft nicht mehr bei jeder Seitenmutation.
			let unsubscribeUnmute = null;
			const checkPlayer = debounce(() => {
				if (!document.getElementById('EPvideo')) return;
				if (startPlayback(getPlayer()) && unsubscribeUnmute) {
					unsubscribeUnmute();
					unsubscribeUnmute = null;
				}
			}, CONFIG.OBSERVER_DELAY);
			unsubscribeUnmute = onMutations(() => checkPlayer());
		}

		// =============================================================================
		// EPORNER: RELATED VIDEOS ANZEIGEN
		// =============================================================================
		if (isOn('showAllRelated') && PAGE.isVideo) {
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

			// NUR beim Verlassen von Fullscreen zurueckscrollen.
			document.addEventListener('fullscreenchange', () => {
				if (!document.fullscreenElement) {
					setTimeout(() => scrollToTarget(true), 50);
				}
			});

			// Erster Layout-Aufbau: nur solange der Nutzer noch nicht selbst gescrollt hat.
			setTimeout(() => scrollToTarget(), 100);
			setTimeout(() => scrollToTarget(), 800);
		};

		if (PAGE.isVideo) createFullscreenScrollHandler('video', CONFIG.EPORNER_SCROLL_OFFSET);
		if (PAGE.isBunkr) createFullscreenScrollHandler('video, img.relative.z-20', CONFIG.BUNKR_SCROLL_OFFSET);

		// =============================================================================
		// FAVICON
		// =============================================================================
		const bunkerRegex = /^https?:\/\/[^/]*bunkr\.[a-z]+/i;
		const balbumsRegex = /^https?:\/\/([^/]+\.)?balbums\.st(\/|$)/i;

		/**
	 * Setzt das Favicon, indem es das href des vorhandenen <link> ueberschreibt.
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

		const pageUrlForFavicon = location.href;
		if (PAGE.isEporner || bunkerRegex.test(pageUrlForFavicon) || balbumsRegex.test(pageUrlForFavicon)) {
			const matchedIcon = CONFIG.FAVICON_MAP.find(entry =>
														(entry.match && pageUrlForFavicon === entry.match) ||
														(entry.include && pageUrlForFavicon.includes(entry.include))
													   );

			if (matchedIcon) {
				let applying = false;
				const apply = () => {
					if (applying) return;
					applying = true;
					setFavicon(matchedIcon.icon);
					applying = false;
				};
				apply();

				// balbums setzt das Favicon spaeter selbst -> beobachten und erneut setzen.
				if (balbumsRegex.test(pageUrlForFavicon)) {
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
		if (isOn('lowQualityFilter') && PAGE.isEporner) {
			addStyle('custom-eporner-style', `
      #toptopbelin a[href="/cat/vr-porn/"] { display: none !important; }
    `);

			const isProtected = (el) => {
				if (el.classList.contains('mbplaylist')) return true;
				if (PAGE.isVideo && el.closest('#inplaylistsdiv')) return true;
				if (PAGE.isProfilePlaylists && el.closest('.ep-cols-container .streamevents')) return true;
				return false;
			};

			/**
     * Baut neben dem (versteckten) VR-Link einen echten HD-Link ein.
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
				if (!mb.classList.contains('hdy')) return true;
				if (mb.querySelector('div.mbimg span.vrico')) return true;
				if (mb.querySelector('span.mb-uploader.ischannel')) return true;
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
					if (PAGE.isProfilePlaylists && container.closest('.ep-cols-container')) return;
					if (!container.querySelector('div.mb.hdy')) container.remove();
				});
			};

			// Kompletter Durchlauf beim Laden.
			processRoot(document);

			// Danach inkrementell nur die neu eingefuegten Knoten, gebuendelt ueber Debounce.
			let pendingRoots = [];
			const flush = debounce(() => {
				const roots = pendingRoots;
				pendingRoots = [];
				roots.forEach(processRoot);
			}, CONFIG.FILTER_DEBOUNCE_DELAY);

			onMutations((mutations) => {
				for (const m of mutations) pendingRoots.push(...collectRoots(m.addedNodes));
				if (pendingRoots.length === 0) return;
				flush();
			});
		}

		// =============================================================================
		// WATCH LATER BUTTONS (Eporner Video-Seite)
		// =============================================================================
		if (isOn('watchLaterButtons') && (PAGE.isVideo || PAGE.isHdPorn)) {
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
				// Eporner hat das "Save to..."-Modal ausgetauscht. Strategie:
				//   1. Modal nur anklicken, wenn die Checkboxen nicht schon im DOM liegen.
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
						if (r.width > 64 || r.height > 64) continue;
						btn.click();
						return true;
					}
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
					const oldContainer = document.querySelector('.simplemodal-container');
					if (oldContainer) {
						oldContainer.style.setProperty('display', 'none', 'important');
						document.getElementById('simplemodal-overlay')
							?.style.setProperty('display', 'none', 'important');
						return;
					}

					const modal = findSaveModal();
					if (!modal) { pressEscape(); return; }
					if (!isShown(modal.panel) && !isShown(modal.overlay) && !modal.extras.some(isShown)) {
						return;
					}

					if (tryCloseButton(modal.panel)) return;
					pressEscape();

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
				// Lautloses Befuellen: Solange wir das Modal zum Auslesen der Checkboxen
				// oeffnen, ist #EPmodal-overlay per CSS unsichtbar (visibility/opacity,
				// NICHT display:none).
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
					if (!silentStyle.isConnected) { legacyHideSaveModal(); return; }

					let tries = 0;
					const attempt = () => {
						if (!silentStyle.isConnected) return;       // User hat selbst geklickt
						if (closeSaveModalNative()) {
							setTimeout(releaseSilent, 60);
							return;
						}
						if (++tries < 40) { setTimeout(attempt, 25); return; }
						releaseSilent();
						legacyHideSaveModal();
					};
					attempt();
				};

				// Die Farbe wird INLINE gesetzt, nicht per Klasse ('.added' ist ein
				// Klassenname der Seite selbst).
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

					// Checkbox bei jedem Zugriff neu suchen - Eporner rendert das Modal evtl. neu.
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

				const checkboxesPresent = () => !!document.querySelector('#stl-wl, #stl-fav, input[id^="stl-pl-"]');

				let built = false;
				let unsubscribeBuild = null;

				function buildButtons() {
					const known = LISTS
					.map(l => ({ cb: document.getElementById(l.id), labels: { on: l.on, off: l.off } }))
					.filter(entry => entry.cb);

					const unknown = Array.from(document.querySelectorAll('input[id^="stl-pl-"]'))
					.filter(cb => !listById(cb.id))
					.map(cb => ({ cb, labels: inferLabels(cb) }));

					let lastBtn = saveSpan;
					[...known, ...unknown].forEach(({ cb, labels }) => {
						const btnId = `gm-${cb.id.replace(/^stl-/, '')}-btn`;
						lastBtn = createButton(cb, btnId, labels, lastBtn) || lastBtn;
					});

					hideSaveModal();

					saveSpan.addEventListener('click', () => {
						releaseSilent();
						restoreSaveModal();
						document.querySelector('#simplemodal-overlay')?.style.setProperty('display', 'block', 'important');
						document.querySelector('.simplemodal-container')?.style.setProperty('display', 'block', 'important');
					});
				}

				/** Baut die Buttons genau einmal, sobald die Checkboxen da sind. */
				const tryBuild = () => {
					if (built) return true;
					if (!checkboxesPresent()) return false;
					built = true;
					unsubscribeBuild?.();
					buildButtons();
					return true;
				};

				// Modal nur oeffnen, wenn die Checkboxen nicht schon im DOM liegen.
				if (!checkboxesPresent()) {
					(document.head || document.documentElement).appendChild(silentStyle);
					saveSpan.click();
				}

				// Klickt der User selbst auf den Button, sofort freigeben.
				saveSpan.addEventListener('click', (e) => { if (e.isTrusted) releaseSilent(); }, true);

				// Sofort reagieren, sobald die Checkboxen im DOM auftauchen.
				unsubscribeBuild = onMutations(() => tryBuild());
				tryBuild();
				waitFor(tryBuild, { timeout: 5000, interval: 100 });

				// Sicherheitsnetz: scheitert das Befuellen, Modal nach 6s trotzdem zu
				// und der Beobachter wird abgemeldet.
				setTimeout(() => {
					unsubscribeBuild?.();
					if (!built) { hideSaveModal(); releaseSilent(); }
				}, 6000);
			}
		}

		// =============================================================================
		// WATCH LATER HOVER (Eporner Thumbnails)
		// =============================================================================
		// Wartet, bis ajax3.js (jQuery, EPwatchLaterList, EPchangeWatchLater) geladen
		// ist, statt die Globals einmal beim Start zu lesen.
		if (isOn('watchLaterHover') && PAGE.isEporner) {
			const initWatchLaterHover = (uw) => {
				const $ = uw.jQuery;
				const list = uw.EPwatchLaterList;
				const changeWatchLater = uw.EPchangeWatchLater;
				const checkVideos = uw.EPcheckVideos;
				const t = (s) => (typeof uw.EPt === 'function' ? uw.EPt(s) : s);

				addStyle('ep-custom-hover-css', `
        .mb .watchlater {
            opacity: 0;
            transition: opacity 0.15s ease-in-out;
            pointer-events: none;
        }
        .mb:hover .watchlater {
            opacity: 1;
            pointer-events: auto;
        }
        .mb .watchlater.pending { opacity: 0.5 !important; }
        .mb .watchlater.failed  { outline: 2px solid #ae0000; }
      `);

				const createWatchLaterBox = (element) => {
					const videoId = element.dataset.id;
					if (!element.id || !videoId || element.querySelector('.watchlater')) return;

					const key = `v${videoId}`;
					let added = typeof list[key] !== 'undefined';
					let busy = false;

					const box = $(`
                <div class="watchlater">
                    <span></span><i></i>
                </div>
            `);

					// Anzeige nur aus dem tatsaechlichen Zustand ableiten.
					const render = () => {
						box.toggleClass('added', added);
						box.find('span').text(t(added ? 'Added' : 'Watch later'));
					};
					render();

					box.on('click', (e) => {
						e.preventDefault();
						e.stopPropagation();
						if (busy) return;

						const next = !added;
						busy = true;
						box.addClass('pending');

						const finish = (ok) => {
							busy = false;
							box.removeClass('pending');
							if (ok) {
								added = next;
								if (added) list[key] = true;
								else delete list[key];
								render();
							} else {
								box.addClass('failed');
								setTimeout(() => box.removeClass('failed'), 2000);
							}
						};

						const req = changeWatchLater(videoId, next ? 1 : 0);
						if (req && typeof req.done === 'function' && typeof req.fail === 'function') {
							// jQuery-Request: Zustand erst nach Erfolg uebernehmen.
							req.done(() => finish(true)).fail(() => finish(false));
						} else {
							// Kein Request-Objekt -> Ergebnis nicht pruefbar.
							console.warn('[Eporner] EPchangeWatchLater liefert kein Promise, Ergebnis nicht geprueft');
							finish(true);
						}
					});

					$(element).find('.mbimg').append(box);
					element.dataset.gmWlBox = '1';
				};

				const addBoxes = (roots) => {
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
					if (sawNewThumb && typeof checkVideos === 'function') checkVideos();
				};

				// Debounce wie beim Filter. Eigene .watchlater-Boxen werden ignoriert,
				// sonst wuerde das Einfuegen der Box selbst einen neuen Durchlauf ausloesen.
				const pendingRoots = new Set();
				const flushRoots = debounce(() => {
					const roots = [...pendingRoots];
					pendingRoots.clear();
					addBoxes(roots);
				}, CONFIG.FILTER_DEBOUNCE_DELAY);

				onMutations((mutations) => {
					let changed = false;
					for (const m of mutations) {
						for (const n of collectRoots(m.addedNodes)) {
							if (n.classList?.contains('watchlater')) continue;
							pendingRoots.add(n);
							changed = true;
						}
					}
					if (changed) flushRoots();
				});

				addBoxes([document.body]);
			};

			let ready = false;
			waitFor(() => {
				const uw = unsafeWindow;
				if (!uw.jQuery || !uw.EPwatchLaterList || !uw.EPchangeWatchLater) return false;
				ready = true;
				initWatchLaterHover(uw);
				return true;
			}, { timeout: CONFIG.PAGE_LIBS_TIMEOUT_MS, interval: 200 });

			setTimeout(() => {
				if (!ready) console.warn('[Eporner] Watch-Later-Hover: ajax3.js nicht geladen, Feature inaktiv');
			}, CONFIG.PAGE_LIBS_TIMEOUT_MS);
		}

		// =============================================================================
		// UPLOAD DATE ANZEIGEN (Eporner)
		// =============================================================================
		if (isOn('uploadDate') && PAGE.isVideo) {
			const CLOCK_ICON = `<svg width="16" height="16" viewBox="0 0 24 24" style="margin-right: 4px; fill: #999;">
            <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V9h14v10zm0-12H5V5h14v2zM7 11h10v2H7zm0 4h10v2H7zm0 4h10v2H7z"/>
        </svg>`;

			/**
     * Erst roh parsen, dann @graph, dann Regex als letzte Rettung.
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

			// Alle JSON-LD-Bloecke durchgehen: der erste muss nicht der mit uploadDate sein.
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
		if (isOn('bunkrFilter') && PAGE.isBunkrFilePage) {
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
					if (CONFIG.BLOCKED_EXTENSIONS.some(ext => name.endsWith(ext))) return true;
					return (CONFIG.BLOCKED_PATTERNS || []).some(re => re.test(name));
				});
			};

			const selector = PAGE.path.startsWith('/a/')
			? 'main > div.grid.grid-images > div'
			: '#related-files-grid > div';

			const filterRoot = (root) => {
				const items = [];
				if (root.nodeType === 1 && root.matches?.(selector)) items.push(root);
				root.querySelectorAll(selector).forEach(el => items.push(el));

				items.forEach(item => {
					if (item.dataset.gmChecked === '1') return;
					item.dataset.gmChecked = '1';
					if (isBlocked(item)) item.remove();
				});
			};

			// Roots sammeln, bis der Debounce ablaeuft. Der Callback leert die Menge erst dort.
			const pending = new Set();
			const sweep = debounce(() => {
				const roots = Array.from(pending);
				pending.clear();
				roots.forEach(filterRoot);
			}, CONFIG.FILTER_DEBOUNCE_DELAY);

			filterRoot(document);

			onMutations((mutations) => {
				let changed = false;
				mutations.forEach(m => collectRoots(m.addedNodes).forEach(n => { pending.add(n); changed = true; }));
				if (changed) sweep();
			});
		}

		// =============================================================================
		// EPORNER: PROFIL-FILTER (z. B. TrunkSSJ)
		// =============================================================================
		for (const [profile, selector] of Object.entries(CONFIG.HIDE_PROFILE_ENTRIES)) {
			// Exakt auf /profile/NAME bzw. /profile/NAME/... pruefen, nicht per includes().
			const profileRoot = `/profile/${profile}`;
			const onThisProfile = PAGE.path === profileRoot || PAGE.path.startsWith(`${profileRoot}/`);
			if (!PAGE.isEporner || !onThisProfile) continue;

			const removeEntries = () => {
				document.querySelectorAll(selector).forEach(item => {
					if (item.textContent.includes(profile)) item.remove();
				});
			};

			const runRemoval = debounce(removeEntries, 250);

			// Initial
			removeEntries();

			onMutations(() => runRemoval());
		}

		// =============================================================================
		// EPORNER: PROFIL-SCROLL-SCHUTZ (/profile/*)
		// =============================================================================
		// Problem (ajax3.js): EP.profileActivityStream / EP.activityStream laden per
		// Infinite-Scroll nach (POST auf die eigene URL mit curPos/cursor). Meldet der
		// Server {reload:true} – oder im Cursor-Modus eine Antwort ohne Cursor-Feld –,
		// ruft die Seite window.location.reload() auf. Wer weit unten in einer
		// Playlist (Watch-Later, Favoriten, Playlists, ...) steht, landet danach
		// wieder ganz oben und muss alles neu nachladen/scrollen.
		// Loesung: Der Reload wird NICHT unterdrueckt (das waere gegen die
		// Server-Logik und wuerde den Loader wegen der geschlossenen
		// fetching-Flags einfrieren), sondern verlustfrei gemacht: Die
		// Scrollposition wird laufend pro URL in sessionStorage gesichert und nach
		// einem Reload automatisch wiederhergestellt – inkl. schrittweisem
		// Nachladen per Hochscrollen, bis die alte Dokumenthoehe wieder da ist.
		// location.reload() wird dafuer nur zum sicheren Speichern umhuellt,
		// danach laeuft der originale Reload unveraendert weiter.
		if (isOn('profileScrollProtect') && PAGE.isProfile) {
			const KEEP_KEY = `epbunkr-pkeep:${PAGE.path}${pageUrl.search}`;
			const COUNT_KEY = `epbunkr-preload:${PAGE.path}${pageUrl.search}`;
			const SAVE_MIN_Y = 600;              // erst ab dieser Tiefe wiederherstellen
			const RESTORE_MAX_AGE = 30 * 60 * 1000;
			const RELOAD_WINDOW = 5 * 60 * 1000;  // Reload-Zaehler-Fenster (Loop-Schutz)
			const RELOAD_MAX = 4;

			try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch { /* ignore */ }

			const ss = {
				get(k) { try { const v = sessionStorage.getItem(k); return v ? JSON.parse(v) : null; } catch { return null; } },
				set(k, v) { try { sessionStorage.setItem(k, JSON.stringify(v)); } catch { /* Quota/privat */ } }
			};

			const maxScroll = () => {
				const el = document.scrollingElement || document.documentElement;
				return Math.max(0, (el ? el.scrollHeight : 0) - window.innerHeight);
			};
			const saveNow = () => {
				try {
					const y = window.scrollY || (document.documentElement && document.documentElement.scrollTop) || 0;
					const el = document.scrollingElement || document.documentElement;
					ss.set(KEEP_KEY, { y, h: el ? el.scrollHeight : 0, t: Date.now(), url: location.href });
				} catch { /* ignore */ }
			};

			// reload() nur zum Speichern umhuellen, danach normal weiterlaufen lassen.
			try {
				const uw = (typeof unsafeWindow !== 'undefined') ? unsafeWindow : window;
				const proto = uw.Location && uw.Location.prototype;
				if (proto && !proto.__gmKeepWrapped) {
					const origReload = proto.reload;
					Object.defineProperty(proto, '__gmKeepWrapped', { value: true, configurable: true });
					proto.reload = function (...args) {
						try { saveNow(); } catch { /* ignore */ }
						return origReload.apply(this, args);
					};
				}
			} catch { /* nicht ueberschreibbar -> pagehide-Sicherung greift */ }

			// Laufend sichern (rAF-gedrosselt) + Intervall + pagehide/visibilitychange.
			let saveQueued = false;
			const queueSave = () => {
				if (saveQueued) return;
				saveQueued = true;
				(window.requestAnimationFrame || setTimeout)(() => { saveQueued = false; saveNow(); });
			};
			window.addEventListener('scroll', queueSave, { passive: true });
			const keepTimer = setInterval(saveNow, 1500);
			window.addEventListener('pagehide', () => { saveNow(); clearInterval(keepTimer); });
			document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') saveNow(); });

			addStyle('gm-profile-keeper-css', `
				#gm-profile-keeper {
					position: fixed; right: 14px; bottom: 14px; z-index: 999999;
					background: #1a1a1a; color: #eee; border: 1px solid #444; border-radius: 8px;
					padding: 8px 10px; font-size: 12px; line-height: 1.4; max-width: 320px;
					box-shadow: 0 4px 16px rgba(0,0,0,.5); display: none;
				}
				#gm-profile-keeper button {
					background: #ae0000; color: #fff; border: 0; border-radius: 5px;
					padding: 4px 8px; margin: 6px 6px 0 0; cursor: pointer; font-size: 12px;
				}
				#gm-profile-keeper button.gm-keeper-close { background: #444; }
			`);

			const keeperEl = () => document.getElementById('gm-profile-keeper');
			const showKeeper = (html, { sticky = false } = {}) => {
				let box = keeperEl();
				if (!box) {
					box = document.createElement('div');
					box.id = 'gm-profile-keeper';
					document.body.appendChild(box);
				}
				box.innerHTML = html;
				box.style.display = 'block';
				box.querySelectorAll('[data-gm-keeper-close]').forEach(b =>
																	   b.addEventListener('click', () => { box.style.display = 'none'; }));
				if (!sticky) setTimeout(() => { if (keeperEl() === box && !box.querySelector('[data-gm-keeper-back]')) box.style.display = 'none'; }, 6000);
				return box;
			};

			const sleep = (ms) => new Promise(r => setTimeout(r, ms));
			const waitForFeed = (ms = 12000) => new Promise(resolve => {
				const t0 = Date.now();
				const iv = setInterval(() => {
					const hit = document.querySelector('[data-pf-more-activity], #EP_UP_streamLoader, .pf-act, .streamevents, .filler');
					if (hit || Date.now() - t0 > ms) { clearInterval(iv); resolve(!!hit); }
				}, 150);
			});

			let restoreCancelled = false;
			const cancelRestore = () => { restoreCancelled = true; };

			// Generisch: per Scrollen ans Ende den seiten-eigenen Loader
			// (IntersectionObserver oder Scroll-Handler) triggern, bis die alte
			// Hoehe wieder erreicht ist – unabhaengig vom Feed-Typ.
			const restoreTo = async (targetY) => {
				restoreCancelled = false;
				window.addEventListener('wheel', cancelRestore, { passive: true, once: true });
				window.addEventListener('touchmove', cancelRestore, { passive: true, once: true });
				window.addEventListener('keydown', cancelRestore, { once: true });
				const found = await waitForFeed();
				if (!found) {
					showKeeper('Gespeicherte Position: Feed nicht gefunden – nichts wiederhergestellt. <button data-gm-keeper-close class="gm-keeper-close">OK</button>');
					return false;
				}
				// QOL-Filter + erste Batches brauchen einen Moment.
				await sleep(800);
				let lastH = 0, stable = 0;
				for (let i = 0; i < 40 && !restoreCancelled; i++) {
					if (maxScroll() >= targetY - 80) break;
					const box = showKeeper(`Stelle Position wieder her … (${i + 1}/40)<br><button data-gm-keeper-close class="gm-keeper-close">Abbrechen</button>`, { sticky: true });
					box.querySelector('[data-gm-keeper-close]').addEventListener('click', cancelRestore, { once: true });
					window.scrollTo(0, (document.scrollingElement || document.documentElement).scrollHeight);
					await sleep(900);
					const h = (document.scrollingElement || document.documentElement).scrollHeight;
					if (h <= lastH + 2) { if (++stable >= 3) break; } else stable = 0;
					lastH = h;
				}
				if (restoreCancelled) { const b = keeperEl(); if (b) b.style.display = 'none'; return false; }
				window.scrollTo(0, Math.min(targetY, maxScroll()));
				saveNow();
				showKeeper('Position wiederhergestellt. <button data-gm-keeper-close class="gm-keeper-close">OK</button>');
				return true;
			};

			const isReloadNav = () => {
				try {
					const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
					if (nav && nav.type) return nav.type === 'reload';
				} catch { /* ignore */ }
				try { return performance.navigation && performance.navigation.type === 1; } catch { return false; }
			};

			const saved = ss.get(KEEP_KEY);
			const fresh = saved && (Date.now() - saved.t) < RESTORE_MAX_AGE && saved.y > SAVE_MIN_Y;

			if (fresh) {
				if (isReloadNav()) {
					// Loop-Schutz: Dauer-Reloads nicht endlos hinterher scrollen.
					const c = ss.get(COUNT_KEY) || { n: 0, first: Date.now() };
					const count = (Date.now() - c.first > RELOAD_WINDOW) ? { n: 1, first: Date.now() } : { n: c.n + 1, first: c.first };
					ss.set(COUNT_KEY, count);
					if (count.n > RELOAD_MAX) {
						const box = showKeeper(`Seite wurde ${count.n}x neu geladen – automatisches Zurückscrollen pausiert (Endlosschutz).<br><button data-gm-keeper-back>Trotzdem zurückspringen</button><button data-gm-keeper-close class="gm-keeper-close">Schließen</button>`, { sticky: true });
						box.querySelector('[data-gm-keeper-back]').addEventListener('click', () => restoreTo(saved.y));
					} else {
						setTimeout(() => restoreTo(saved.y), 1200);
					}
				} else {
					const when = new Date(saved.t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
					const box = showKeeper(`Gespeicherte Position (${when}, ${Math.round(saved.y)}px).<br><button data-gm-keeper-back>Zurückspringen</button><button data-gm-keeper-close class="gm-keeper-close">Verwerfen</button>`, { sticky: true });
					box.querySelector('[data-gm-keeper-back]').addEventListener('click', () => restoreTo(saved.y));
				}
			}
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
		registerToggle('communityShowMore', 'Show-all-Buttons automatisch ausführen (Eporner)');
		registerToggle('profileScrollProtect', 'Profil-Scroll-Schutz (Reload/Position)');

	};

	// Rest erst ausfuehren, wenn <body> existiert (Script startet bei document-start).
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', main, { once: true });
	} else {
		main();
	}
})();

/*
  5.73 -> 5.74
  - Feature: Profil-Scroll-Schutz für /profile/* (Menü-Schalter
    profileScrollProtect, Default an).
    Ursache (ajax3.js): EP.profileActivityStream / EP.activityStream laden per
    Infinite-Scroll nach (POST mit curPos/cursor). Antwortet der Server mit
    {reload:true} – oder im Cursor-Modus ohne Cursor-Feld –, ruft die Seite
    window.location.reload() auf (Zeilen 933-971). Wer weit unten in einer
    Playlist steht, landet danach wieder ganz oben.
    Umsetzung (verlustfrei statt Reload-Block): Scrollposition wird laufend
    pro URL in sessionStorage gesichert (rAF-gedrosselter Scroll-Listener +
    1,5s-Intervall + pagehide/visibilitychange) und nach einem Reload
    automatisch wiederhergestellt – inkl. schrittweisem Nachladen per
    Hochscrollen, bis die alte Dokumenthöhe wieder erreicht ist (generisch,
    triggert sowohl IntersectionObserver- als auch Scroll-Handler-Loader).
    location.reload() wird nur zum sicheren Speichern umhüllt (danach läuft
    der originale Reload unverändert weiter); KEIN Unterdrücken des Reloads,
    damit der Loader nicht mit gesetztem fetching-Flag einfriert.
    Details: history.scrollRestoration='manual'; Auto-Restore nur nach
    Reload-Navigation (PerformanceNavigationTiming) und Position >600px und
    <30min alt; Abbruch bei Nutzer-Input (wheel/touch/keydown);
    Endlosschutz (max. 4 Auto-Restores pro 5min pro URL, danach nur noch
    manueller Button); schwebende Keeper-Pille unten rechts mit
    Abbrechen-/Zurückspringen-Buttons.
  - Neu: PAGE.isProfile (jedes /profile/...) als Schalter-Basis.
  - Versionsheader auf 5.74 angehoben.

  5.72 -> 5.73
  - Feature: .communityshowmore-Buttons ("Show all (N)") werden auf Eporner
    automatisch ausgeführt, sobald sie im DOM auftauchen – so früh wie möglich.
    Eigener MutationObserver auf <html> ab document-start (mit 5ms-Nachstart-
    Schleife, falls <html> noch nicht existiert), damit der Button nie sichtbar
    wird. Verhalten identisch zum Seiten-Klick (ajax3.js showMoreEvent() /
    EP.profile.initPage()): .streameventsday bekommt 'showAll', der Button
    wird per display:none versteckt. Kein Ajax – die Karten sind bereits im
    DOM, nur per CSS versteckt. Kein Klick nötig, Bindungsreihenfolge egal.
  - Nebeneffekt (gewollt): 'showAll' verhindert die CSS-Truncation, die beim
    Neu-Rendern (z. B. Watch-Later-Batch-Modus) sonst Karten verstecken würde;
    der Low-Quality-Filter kann leere Tages-Container dadurch sauber entfernen.
  - Menü-Schalter: communityShowMore ("Show-all-Buttons automatisch
    ausführen (Eporner)"), Default an, Reload nötig.
  - Versionsheader auf 5.73 angehoben.

  5.71 -> 5.72
  - Feature: Blockierte Endungen um Split-/Volume-Archive erweitert. Bisher
    matchte endsWith('.part') nur Dateinamen, die exakt auf ".part" enden -
    *.part1.rar, *.part2.zip etc. liefen durch, weil deren letzte Endung
    ".rar"/".zip" ist.
  - Aenderung (1/2): Neue Config-Option BLOCKED_PATTERNS als Liste von
    RegExp-Patterns. Vorbefuellt mit:
    /\.part\d+\.(rar|zip|7z|tar|gz|rev)$/i   (*.part1.rar, *.part02.zip, ...)
    /\.\d{3}$/i                              (HJSplit/7-Zip: *.001, *.002, ...)
    /\.r\d{2,3}$/i                           (altes RAR-Volume: *.r00, *.r01 ...)
    /\.z\d{2,3}$/i                           (Split-ZIP: *.z01, *.z02 ...)
  - Aenderung (2/2): isBlocked() prueft jetzt zweistufig - erst wie bisher
    ueber BLOCKED_EXTENSIONS (endsWith), danach zusaetzlich ueber
    BLOCKED_PATTERNS (regex.test). Fallback "|| []", falls die Option in
    einer aelteren Config noch fehlt.
  - Unveraendert: filenameFrom(), Kandidaten-Reihenfolge (title/data-name,
    href, img-src), debounce/MutationObserver-Logik und die Selektoren fuer
    /a/ (grid-images) bzw. related-files-grid.
  - Hinweis: Reine Endungspruefung kann das letzte Volume eines RAR-Splits
    (nur ".rar", ohne ".partN") nicht erkennen; das wird weiterhin nur
    ueber die .partN-Geschwister erfasst.
  - Versionsheader auf 5.72 angehoben.

  5.7 -> 5.71
  - BUG: Auf /best-playlists/ (und allen anderen Seiten mit Playlist-Kacheln)
    verschwanden die Playlists. Ursache: Playlist-Kacheln haben die Klasse
    "mb mbplaylist", aber kein "hdy". Der Low-Quality/VR/Channel-Filter stufte
    sie deshalb als Low-Quality ein und entfernte sie.
  - Fix (Punkt 1): Fruehfilter isProtected() nimmt mbplaylist jetzt aus -
    Playlist-Kacheln werden vor dem Paint als gm-ok markiert.
  - Fix (Punkt 2): Die vier Frueh-CSS-Regeln (div.mb.gm-low, div.mb:not(.hdy),
    :has(span.vrico), :has(span.mb-uploader.ischannel)) bekommen zusaetzlich
    :not(.mbplaylist). Ohne das haette div.mb:not(.hdy) weiterhin zugeschlagen,
    auch wenn isProtected() die Kachel schuetzt.
  - Fix (Punkt 3): Hauptfilter isProtected() (Eporner-Block) schuetzt
    mbplaylist ebenfalls, damit Playlists auch beim spaeteren DOM-Durchlauf
    nicht entfernt werden.
  - Unveraendert: Alle anderen Filterregeln (fehlendes hdy, VR-Icon,
    Channel-Uploader) greifen weiterhin wie bisher.
  - Versionsheader auf 5.8 angehoben.

  5.6 -> 5.7
  - Punkt 1: Hover-Box wartet per waitFor auf jQuery, EPwatchLaterList und
    EPchangeWatchLater, statt die Globals einmal beim Start zu lesen. Nach
    15s ohne ajax3.js gibt es eine Konsolenwarnung.
  - Punkt 6: Ein gemeinsamer MutationObserver auf document.body (onMutations-
    Dispatcher). Alle Features (Filter, Profil, Hover, Auto-Unmute, Watch-Later-
    Buttons, Bunkr) haengen sich dort an, statt eigene Observer anzulegen.
    Handler laufen einzeln abgesichert und koennen sich abmelden.
  - Punkt 7: Auto-Unmute beobachtet nur, bis der Player gestartet ist, und
    meldet sich danach ab. Bei SPA-Wechsel des Players ohne Reload greift das
    nicht erneut (Eporner laedt Videos normalerweise komplett neu).
  - Punkt 8: Hover-Box laeuft ueber Debounce (wie der Filter). Eigene
    .watchlater-Boxen werden ignoriert, damit das Einfuegen keinen Durchlauf
    ausloest.
  - Punkt 10: Seitenerkennung ueber URL-Objekt (hostname/pathname) statt
    includes() auf der Roh-URL. /video- und /hd-porn werden exakt geprueft.
    Profil-Filter matcht nur exakt auf /profile/NAME (nicht mehr auf z. B.
    /profile/NAME2). Hinweis: Die Seitenerkennung ist pro Seitenaufruf statisch.
  - Punkt 11: Hover-Box zeigt den Zustand erst nach Erfolg des Requests an
    (jQuery-Promise done/fail). Waehrend des Requests gedimmt, bei Fehler kurz rot
    umrandet. Einschraenkung: Ohne Promise-Rueckgabe wird ohne Pruefung
    uebernommen (Warnung in der Konsole). HTTP 200 mit Fehlertext gilt als Erfolg.
  - Aufraeumen: debounce.cancel entfernt (nirgends genutzt), auskommentierte
    BLOCKED_EXTENSIONS-Zeile entfernt, Changelog wieder am Dateiende.
  - Versionsheader auf 5.7 angehoben.
  - Unveraendert: Fruehfilter (gm-early-filter / gm-early-pending), Blitzer
    vorerst zurueckgestellt.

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