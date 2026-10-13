// ==UserScript==
// @name         Eporner & Bunkr QOL++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      5.3
// @description  Enhances Eporner and Bunkr with auto-unmute, UI fixes, auto-show related, favicon changing, fullscreen exit scrolling, filtering of low-res/VR content, and improved watch later buttons.
// @include      *://*eporner.com*
// @include      *://bunkr.*
// @include      *://balbums.*
// @run-at       document-start
// @tag          Eigene Scripts
// @grant        unsafeWindow
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// @icon         https://cdn-icons-png.flaticon.com/512/3998/3998861.png
// ==/UserScript==
/*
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
(function() {
	'use strict';

	// =============================================================================
	// KONFIGURATION
	// =============================================================================
	const CONFIG = {
		DEBOUNCE_DELAY: 150,
		OBSERVER_DELAY: 200,
		FILTER_DEBOUNCE_DELAY: 120,

		UNMUTE_MAX_ATTEMPTS: 20,
		UNMUTE_RETRY_MS: 300,
		UNMUTE_VOLUME: 0.5,

		EPORNER_SCROLL_OFFSET: 40,
		BUNKR_SCROLL_OFFSET: 77,

		BLOCKED_EXTENSIONS: ['.00', '.part', '.f4v', '.gif'],
		HIDE_PROFILE_ENTRIES: { 'TrunkSSJ': '.streameventsday' },

		FAVICON_MAP: [
			{ match: 'https://www.eporner.com/', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAclBMVEUAAQUAAgwAAxAABRsAByMACCYACzkAD0wAF2wAG4MAHYsAIqQAJK40Ub88PDxgYGBgYmp1dXV1idOoqKioqrGotOO/v7+/x+W/yOvP1vDQ0NDQ0dXQ1vDY2NjY2d7Y3fPf39/g4ODv7+/39/f6+vr///9PNI2MAAAAdElEQVQ4y2PgIQAYBpsCCVUwEOfGpUAeokCWhZACZjwKlISFhQXxKZBiZGdn58CngBmfL6iiQFlaRpKXh4A3BTgJKODH5wsVRUUFPrzeZGBlZeUa2HCgXIGSiKioEKGQlGMnO0VBE60YTgU8bExgwDbIsh4A9Z454jwX9RoAAAAASUVORK5CYII=' },
			{ include: 'www.eporner.com/profile/', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAclBMVEUAAQUAAgwAAxAABRsAByMACCYACzkAD0wAF2wAG4MAHYsAIqQAJK40Ub88PDxgYGBgYmp1dXV1idOoqKioqrGotOO/v7+/x+W/yOvP1vDQ0NDQ0dXQ1vDY2NjY2d7Y3fPf39/g4ODv7+/39/f6+vr///9PNI2MAAAAdElEQVQ4y2PgIQAYBpsCCVUwEOfGpUAeokCWhZACZjwKlISFhQXxKZBiZGdn58CngBmfL6iiQFlaRpKXh4A3BTgJKODH5wsVRUUFPrzeZGBlZeUa2HCgXIGSiKioEKGQlGMnO0VBE60YTgU8bExgwDbIsh4A9Z454jwX9RoAAAAASUVORK5CYII=' },
			{ include: 'www.eporner.com/pornstar/', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAAAAABWESUoAAAAd0lEQVQ4y2OwIgAYBpuCc//B4Iw5LgUPIQpu8BBSwIlHwfsVK1aU4lNwgUVSUlIFnwJOfL6gioLvl27fSrYi4M1kHQIKEvD54teDB/dt8HqTiZeXV39gw4FyBe9X79kzlVBI3pIkO0VBE+1+nAqshFnBQHiQZT0ABPs+0AnS0Y4AAAAASUVORK5CYII=' },
			{ include: 'bunkr', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAPFBMVEUAAADX/0DV/zrT/zzW/z3V/zrT/zzU/zvU/zvU/zvT/zrU/zrU/zvU/zrU/zvU/zrT/zvT/zoKCgvU/zpB9TALAAAAEnRSTlMAIDBAUGBvcJ+gr7C/z9Df7/DOMGIbAAAAp0lEQVRYw+2Xyw6DMAwEx20gBAoN9f//aw99CHEq2Uurek657EiJYskLD6wfr/4x89gbW2zwwwwbRVe9gZreeW+kE/PuCeDUnvdqwEUQeIGzSxhFE2SqJpjQ8j6rAg9BCL5acHuyP4fgvwQxC/EPQhCzEIIfFSxafmFSl+2srvumFg6tcRTA1vb8agBJrH168YTUdIs1bcp3w0uWXX/P04E/uUz5Fb8DgpslUI6PJuYAAAAASUVORK5CYII=' },
			{ include: 'balbums', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAPFBMVEUAAADX/0DV/zrT/zzW/z3V/zrT/zzU/zvU/zvU/zvT/zrU/zrU/zvU/zrU/zvU/zrT/zvT/zoKCgvU/zpB9TALAAAAEnRSTlMAIDBAUGBvcJ+gr7C/z9Df7/DOMGIbAAAAp0lEQVRYw+2Xyw6DMAwEx20gBAoN9f//aw99CHEq2Uurek657EiJYskLD6wfr/4x89gbW2zwwwwbRVe9gZreeW+kE/PuCeDUnvdqwEUQeIGzSxhFE2SqJpjQ8j6rAg9BCL5acHuyP4fgvwQxC/EPQhCzEIIfFSxafmFSl+2srvumFg6tcRTA1vb8agBJrH168YTUdIs1bcp3w0uWXX/P04E/uUz5Fb8DgpslUI6PJuYAAAAASUVORK5CYII=' }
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
			try { GM_setValue(key, value); } catch { /* Tampermonkey blockiert */ }
		}
	};

	const STATE = Object.assign({}, store.read(STATE_KEY, {}));
	const isOn = (key) => STATE[key] !== false;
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
	// FRÜH-CSS (document-start): Low-Quality/VR/Channel-Thumbs sofort verstecken
	// =============================================================================
	if (isOn('lowQualityFilter') && /(^|\.)eporner\.com$/.test(location.hostname)) {
		const earlyIsVideoPage = location.href.includes('/video-');
		const earlyIsProfilePlaylists = /\/profile\/.*\/playlists\//.test(location.href);
		let protect = '';
		if (earlyIsVideoPage) protect += ':not(#inplaylistsdiv *)';
		if (earlyIsProfilePlaylists) protect += ':not(.ep-cols-container .streamevents *)';
		const hideSelectors = [
			`div.mb:not(.hdy)${protect}`,
			`div.mb:has(div.mbimg span.vrico)${protect}`,
			`div.mb:has(span.mb-uploader.ischannel)${protect}`
		].join(',\n');
		const earlyCss = `
			${hideSelectors} { display: none !important; }
			#toptopbelin a[href="/cat/vr-porn/"] { display: none !important; }
		`;
		const earlyStyle = document.createElement('style');
		earlyStyle.id = 'gm-early-filter';
		earlyStyle.textContent = earlyCss;
		(document.head || document.documentElement).appendChild(earlyStyle);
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

		const addStyles = (css) => GM_addStyle(css);

		const addStyleOnce = (id, css) => {
			if (document.getElementById(id)) return;
			const style = document.createElement('style');
			style.id = id;
			style.textContent = css;
			(document.head || document.documentElement).appendChild(style);
		};

		const waitFor = (predicate, { timeout = 5000, interval = 100 } = {}) => {
			let tries = Math.ceil(timeout / interval);
			const id = setInterval(() => {
				const el = predicate();
				if (el || --tries <= 0) clearInterval(id);
			}, interval);
			return () => clearInterval(id);
		};

		const isQueryable = (node) => !!node && (node.nodeType === 1 || node.nodeType === 9 || node.nodeType === 11);
		const collectRoots = (addedNodes) => Array.from(addedNodes || []).filter(isQueryable);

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
				try { return vjs('EPvideo') || null; } catch { return null; }
			};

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
				if (handled.has(player)) return true;
				handled.add(player);

				player.muted(true);
				player.one('playing', () => unmutePlayer(player));

				const playPromise = player.play();
				if (playPromise && typeof playPromise.then === 'function') {
					playPromise
					.then(() => unmutePlayer(player))
					.catch(() => bindInteractionListeners());
				}
				return true;
			};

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

			document.addEventListener('fullscreenchange', () => {
				if (!document.fullscreenElement) {
					setTimeout(() => scrollToTarget(true), 50);
				}
			});

			setTimeout(() => scrollToTarget(), 100);
			setTimeout(() => scrollToTarget(), 800);
		};

		if (HREF.includes('eporner.com/video')) createFullscreenScrollHandler('video', CONFIG.EPORNER_SCROLL_OFFSET);
		if (HREF.includes('bunkr.')) createFullscreenScrollHandler('video, img.relative.z-20', CONFIG.BUNKR_SCROLL_OFFSET);

		// =============================================================================
		// FAVICON
		// =============================================================================
		const bunkerRegex = /^https?:\/\/[^/]*bunkr\.[a-z]+/i;
		const balbumsRegex = /^https?:\/\/([^/]+\.)?balbums\.st(\/|$)/i;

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
					if (applying) return;
					applying = true;
					setFavicon(matchedIcon.icon);
					applying = false;
				};
				apply();

				if (balbumsRegex.test(HREF)) {
					new MutationObserver(() => {
						const current = document.querySelector('link[data-gm-favicon]');
						if (!current || current.getAttribute('href') !== matchedIcon.icon) apply();
					}).observe(document.head || document.documentElement, {
						childList: true, subtree: true, attributes: true, attributeFilter: ['href']
					});
				}
			}
		}

		// =============================================================================
		// FILTER: LOW-QUALITY & VR (Eporner)
		// =============================================================================
		if (isOn('lowQualityFilter') && HREF.includes('eporner.com')) {
			addStyleOnce('custom-eporner-style', `
			#toptopbelin a[href="/cat/vr-porn/"] { display: none !important; }
		`);

			const isVideoPage = HREF.includes('/video-');
			const isProfilePlaylistsPage = /\/profile\/.*\/playlists\//.test(HREF);

			const isProtected = (el) => {
				if (isVideoPage && el.closest('#inplaylistsdiv')) return true;
				if (isProfilePlaylistsPage && el.closest('.ep-cols-container .streamevents')) return true;
				return false;
			};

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

				root.querySelectorAll('div.streameventsday.showAll').forEach(container => {
					if (container.dataset.gmChecked === '1') return;
					container.dataset.gmChecked = '1';
					if (isProfilePlaylistsPage && container.closest('.ep-cols-container')) return;
					if (!container.querySelector('div.mb.hdy')) container.remove();
				});
			};

			processRoot(document);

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
			const LIST_LABELS = {
				'stl-wl': ['💾 In Watch-Later', '➕ Add to Watch-Later'],
				'stl-fav': ['💛 In Favorites', '🔝 Add to Favorites'],
				'stl-pl-1848755499': ['📥 In Downloaded', '✅ Add to Downloaded'],
				'stl-pl-1850259227': ['💯 In Elite', '⚠️ Add to Elite'],
				'stl-pl-1850564436': ['🈯 In JAV', '🟦 Add to JAV'],
				'stl-pl-1851218539': ['👀 In Web', '🔥 Add to Web']
			};
			const BUTTON_ORDER = [
				'stl-fav', 'stl-wl', 'stl-pl-1848755499',
				'stl-pl-1850259227', 'stl-pl-1851218539', 'stl-pl-1850564436'
			];

			const BTN_IDS = BUTTON_ORDER.map(id => `#gm-${id.replace(/^stl-/, '')}-btn`).join(', ');
			const OFF_COLOR = '#ae0000';
			const ON_COLOR = 'green';

			addStyles(`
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
				let hiddenModalEls = [];

				const isShown = (el) => {
					if (!el) return false;
					const s = getComputedStyle(el);
					if (s.display === 'none' || s.visibility === 'hidden') return false;
					const r = el.getBoundingClientRect();
					return r.width > 0 && r.height > 0;
				};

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
						document.getElementById('simplemodal-overlay')?.style.setProperty('display', 'none', 'important');
						return;
					}

					const modal = findSaveModal();
					if (!modal) { pressEscape(); return; }
					if (!isShown(modal.panel) && !isShown(modal.overlay) && !modal.extras.some(isShown)) return;

					if (tryCloseButton(modal.panel)) return;
					pressEscape();

					setTimeout(() => {
						const again = findSaveModal();
						if (!again) return;
						const targets = [...new Set([again.overlay, ...again.extras])].filter(isShown);
						if (!targets.length) return;
						hiddenModalEls = targets;
						targets.forEach(el => el.style.setProperty('display', 'none', 'important'));
					}, 350);
				};

				const restoreSaveModal = () => {
					hiddenModalEls.forEach(el => el.style.removeProperty('display'));
					hiddenModalEls = [];
				};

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

				const closeSaveModalNative = () => {
					const btn = document.querySelector('#EPmodal-overlay #modal-save-to .ep-modal-close');
					if (btn) { btn.click(); return true; }
					const uw = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
					if (document.getElementById('EPmodal-overlay') && typeof uw.EP_modal_playlist_close === 'function') {
						try { uw.EP_modal_playlist_close(); return true; } catch (e) {}
					}
					return false;
				};

				const hideSaveModal = () => {
					if (!silentStyle.isConnected) { legacyHideSaveModal(); return; }

					let tries = 0;
					const attempt = () => {
						if (!silentStyle.isConnected) return;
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

				if (!document.querySelector('#stl-wl, #stl-fav, input[id^="stl-pl-"]')) {
					(document.head || document.documentElement).appendChild(silentStyle);
					saveSpan.click();
				}

				saveSpan.addEventListener('click', (e) => { if (e.isTrusted) releaseSilent(); }, true);

				const setColor = (button, isChecked) => {
					const color = isChecked ? ON_COLOR : OFF_COLOR;
					button.style.setProperty('background', color, 'important');
					button.style.setProperty('background-color', color, 'important');
				};

				const syncButton = (checkbox, button, labelOn, labelOff) => {
					const isChecked = !!checkbox.checked;
					button.textContent = isChecked ? labelOn : labelOff;
					button.classList.toggle('added', isChecked);
					setColor(button, isChecked);
					return isChecked;
				};

				const createButton = (checkbox, id, labelOn, labelOff, insertAfter) => {
					if (!checkbox) return insertAfter;

					const button = document.createElement('span');
					button.id = id;
					syncButton(checkbox, button, labelOn, labelOff);
					insertAfter.parentNode.insertBefore(button, insertAfter.nextSibling);

					const liveCheckbox = () => document.getElementById(checkbox.id) || checkbox;

					let syncTimer;
					const update = () => { clearTimeout(syncTimer); syncButton(liveCheckbox(), button, labelOn, labelOff); };
					checkbox.addEventListener('change', update);
					button.addEventListener('click', () => {
						liveCheckbox().click();
						syncTimer = setTimeout(update, 250);
					});

					return button;
				};

				const inferLabels = (checkbox) => {
					const label = checkbox.closest('label') || document.querySelector(`label[for="${checkbox.id}"]`);
					const text = (label?.textContent || checkbox.getAttribute('data-name') || 'Playlist').trim();
					return [`✅ In ${text}`, `➕ Add to ${text}`];
				};

				let built = false;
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

				setTimeout(() => { if (!built) { hideSaveModal(); releaseSilent(); } }, 6000);

				function buildButtons() {
					if (built) return true;
					built = true;
					cancelWait();
					checkboxObserver.disconnect();

					const known = BUTTON_ORDER
					.map(id => document.getElementById(id))
					.filter(Boolean)
					.map(cb => ({ cb, labels: LIST_LABELS[cb.id] || inferLabels(cb) }));

					const unknown = Array.from(document.querySelectorAll('input[id^="stl-pl-"]'))
					.filter(cb => !BUTTON_ORDER.includes(cb.id))
					.map(cb => ({ cb, labels: inferLabels(cb) }));

					let lastBtn = saveSpan;
					[...known, ...unknown].forEach(({ cb, labels }) => {
						const btnId = `gm-${cb.id.replace(/^stl-/, '')}-btn`;
						lastBtn = createButton(cb, btnId, labels[0], labels[1], lastBtn) || lastBtn;
					});

					hideSaveModal();

					saveSpan.addEventListener('click', () => {
						releaseSilent();
						restoreSaveModal();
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
				addStyleOnce('ep-custom-hover-css', `
				.mb .watchlater {
					opacity: 0;
					transition: opacity 0.15s ease-in-out;
					pointer-events: none;
				}
				.mb:hover .watchlater {
					opacity: 1;
					pointer-events: auto;
				}
			`);

				const isInWatchLater = (videoId) => typeof EPwatchLaterList[`v${videoId}`] !== 'undefined';

				const createWatchLaterBox = (element) => {
					const videoId = element.dataset.id;
					if (!element.id || !videoId || element.querySelector('.watchlater')) return;

					let isAdded = isInWatchLater(videoId);

					const box = $(`
					<div class="watchlater ${isAdded ? 'added' : ''}">
						<span>${isAdded ? EPt('Added') : EPt('Watch later')}</span><i></i>
					</div>
				`);

					box.on('click', (e) => {
						e.preventDefault();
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
				} catch {}
				const match = raw.match(/"uploadDate"\s*:\s*"([^"]+)"/);
				return match ? match[1] : null;
			};

			const jsonLd = document.querySelector('script[type="application/ld+json"]');
			const uploadDate = jsonLd && readUploadDate(jsonLd.textContent);

			if (uploadDate) {
				const date = new Date(uploadDate);
				if (!Number.isNaN(date.getTime())) {
					const formatted = date.toLocaleString('de-DE', {
						day: '2-digit', month: '2-digit', year: 'numeric',
						hour: '2-digit', minute: '2-digit', hour12: false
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
				}
			}
		}

		// =============================================================================
		// BUNKR: DATEIEN FILTERN (Punkt 1 Fix)
		// =============================================================================
		if (isOn('bunkrFilter') && HREF.includes('bunkr.') && (HREF.includes('/a/') || HREF.includes('/f/'))) {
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
		// EPORNER: PROFIL-FILTER (Punkt 2 Fix)
		// =============================================================================
		for (const [profile, selector] of Object.entries(CONFIG.HIDE_PROFILE_ENTRIES)) {
			if (!HREF.includes(`eporner.com/profile/${profile}`)) continue;

			const removeEntries = () => {
				document.querySelectorAll(selector).forEach(item => {
					if (item.textContent.includes(profile)) item.remove();
				});
			};

			removeEntries();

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
		// MENU
		// =============================================================================
		// registerToggle('autoUnmute', 'Auto-Unmute & Autoplay (Eporner)');
		// registerToggle('lowQualityFilter', 'Low-Quality/VR/Channel-Filter (Eporner)');
		// registerToggle('watchLaterHover', 'Watch-Later Hover-Box (Eporner)');
		// registerToggle('watchLaterButtons', 'Watch-Later/Playlist-Knoepfe (Eporner Video)');
		// registerToggle('showAllRelated', 'Alle verwandten Videos anzeigen');
		// registerToggle('uploadDate', 'Upload-Datum anzeigen');
		// registerToggle('bunkrFilter', 'Dateifilter (Bunkr/Balbums)');
	};

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', main, { once: true });
	} else {
		main();
	}
})();