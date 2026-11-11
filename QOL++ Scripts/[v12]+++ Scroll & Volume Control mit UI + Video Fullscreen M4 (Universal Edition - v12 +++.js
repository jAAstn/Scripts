// ==UserScript==
// @name          +++ Scroll & Volume Control mit UI + Video Fullscreen M4 (Universal Edition - v12 +++
// @name:de       Ultimate Video UX
// @version       12
// @description   Scroll im Fullscreen springt im Video vor/zurück oder ändert Lautstärke. Universeller Auto-Scroll scrollt Videos beim Laden in den sichtbaren Bereich.
// @description:de   Intelligente Fullscreen-Steuerung mit Maus-4 Support, interaktivem Lautstärke/Seek-HUD und automatischem Video-Fokus. Die ultimative Lösung für eine reibungslose Video-Wiedergabe auf jeder Webseite.
// @author        Ich / Gemini Pro 3.1 / Claude / DeepSeek
// @match         *://*/*
// @icon          https://i.imgur.com/Jf2wKMr.png
// @grant         unsafeWindow
// @inject-into   auto
// ==/UserScript==
/* @inject-into  page */
/* @unwrap */
/* @all-frames   true */

(function () {
	'use strict';
	// DEBUG: Zeigt pro Frame, ob das Skript überhaupt läuft (wichtig für iframes wie luluvdo.com)
	const DEBUG = false; // auf false setzen, wenn alles funktioniert
	const dbg = (...a) => { if (DEBUG) console.log('[Scroll.js]', ...a); };
	dbg('aktiv:', location.hostname, window.self === window.top ? '(Top-Frame)' : '(iframe)');

	// =================================================================================
	// FIX für eporner.com - Rechtsklick-Scroll der Extension "Überall scrollen" über Videos
	// Ursache: Der generische Rechtsklick-Blocker (weiter unten) ruft bei 'pointerdown'
	// preventDefault() auf. Dadurch feuert der Browser KEIN 'mousedown' mehr, und die
	// Extension (die nur auf mousedown hört) kann nie starten. -> Nur über <video> kaputt.
	// Lösung: Unser Listener läuft VOR dem Blocker und stoppt für die rechte Taste nur
	// die Weitergabe von 'pointerdown' - ohne preventDefault. Das Kontextmenü bleibt
	// weiterhin über den 'contextmenu'-Teil des Blockers unterdrückt.
	// =================================================================================
	if (/(^|\.)eporner\.com$/i.test(location.hostname)) {
		window.addEventListener('pointerdown', function (e) {
			if (e.button === 2) e.stopImmediatePropagation();
		}, { capture: true, passive: true });
	}
	// =================================================================================
	// FIX für rule34video.com - Verhindert nach verlassen des fullscreens das scrollIntoView
	// =================================================================================
	if (/(^|\.)rule34video\.com$/i.test(location.hostname)) {
		(() => {
			const proto = Element.prototype;
			let wasFullscreen = !!(document.fullscreenElement || document.webkitFullscreenElement);
			let activePatch = null;

			function restorePatch() {
				if (!activePatch) return;
				const patch = activePatch;
				activePatch = null;
				clearTimeout(patch.timer);
				// nur zurücksetzen, wenn unser Wrapper noch aktiv ist
				if (proto.scrollIntoView === patch.wrapper) proto.scrollIntoView = patch.original;
			}

			// Unterdrückt GENAU EINEN scrollIntoView auf einem <video> nach dem Fullscreen-Exit
			function suppressNextVideoScroll() {
				if (activePatch) return;
				const original = proto.scrollIntoView;
				if (typeof original !== 'function') return;

				const patch = { original, wrapper: null, timer: null };
				patch.wrapper = function (...args) {
					const isVideo = this && this.nodeType === 1 &&
						  String(this.localName || this.tagName).toLowerCase() === 'video';
					if (isVideo) {
						console.log('[Scroll.js] rule34video: scrollIntoView nach Fullscreen-Exit blockiert');
						restorePatch();
						return; // Aufruf geschluckt
					}
					return original.apply(this, args);
				};

				proto.scrollIntoView = patch.wrapper;
				activePatch = patch;
				patch.timer = setTimeout(restorePatch, 500); // Sicherheitsnetz
			}

			function onR34FullscreenChange() {
				const isFs = !!(document.fullscreenElement || document.webkitFullscreenElement);
				// nur beim echten Übergang: Fullscreen -> kein Fullscreen
				if (wasFullscreen && !isFs) suppressNextVideoScroll();
				wasFullscreen = isFs;
			}

			// capture=true, damit unser Fix vor dem später registrierten handleFullscreenChange läuft
			document.addEventListener('fullscreenchange', onR34FullscreenChange, true);
			document.addEventListener('webkitfullscreenchange', onR34FullscreenChange, true);
		})();
	}
	// =================================================================================
	// FIX für pornone.com - Verhindert DOM-Interferenz
	// =================================================================================
	if (location.href.includes('pornone.com')) {
		window.__PORNONE_FIX_ACTIVE = true;

		// Gezielter Error-Handler für spezifische classList-Fehler aus video-*.js
		window.addEventListener('error', function(e) {
			if (e.filename && e.filename.includes('video-') &&
				e.message && e.message.includes('classList')) {
				e.preventDefault();
				e.stopPropagation();
				console.log('[Scroll.js] Unterdrückter pornone classList-Fehler');
				return false;
			}
		}, true);
	}
	// =================================================================================
	// FIX für pixeldrain.eu.cc - HUD auf direkten Video-Tabs sichtbar machen
	// =================================================================================
	if (location.href.includes('pixeldrain.eu.cc/api/file/')) {
		document.addEventListener('fullscreenchange', () => {
			const fsEl = document.fullscreenElement;
			// Wenn das native <video>-Element in den Fullscreen geht...
			if (fsEl && fsEl.tagName === 'VIDEO') {
				// ...beenden wir diesen sofort und schicken stattdessen den Host-Wrapper
				// in den Fullscreen. Nur so kann das HUD-Overlay gerendert werden.
				document.exitFullscreen().then(() => {
					const host = createFullscreenHost(fsEl);
					if (host) host.requestFullscreen();
				}).catch(err => console.warn('[Scroll.js] Pixeldrain Override Fehler:', err));
			}
		});
	}
	// =================================================================================
	// FIX für "Nackte" Video-Tabs & native Player (Generalisiert) - HUD sichtbar machen
	// =================================================================================
	document.addEventListener('fullscreenchange', () => {
		const fsEl = document.fullscreenElement;
		// Wenn direkt das <video>-Element in den Fullscreen geschickt wird...
		// und es noch nicht in unserem Host-Wrapper steckt:
		if (fsEl && fsEl.tagName === 'VIDEO' && (!fsEl.parentElement || !fsEl.parentElement.classList.contains('video-control-fullscreen-host'))) {
			// ...beenden wir den nativen Fullscreen und schicken stattdessen den Host in den Fullscreen.
			document.exitFullscreen().then(() => {
				const host = createFullscreenHost(fsEl);
				if (host) host.requestFullscreen();
			}).catch(err => console.warn('[Scroll.js] Native Fullscreen Override Fehler:', err));
		}
	});
	// =================================================================================
	// CONFIG & STATE
	// =================================================================================
	const SCROLL_RESET_MS = 1000;

	let hudTimeout;
	let hud;
	let lastScrollTime = Date.now();
	let currentDelta = 0;
	let lastActiveFullscreenVideo = null;
	let siteSpecificScrollAction = null;
	let fullscreenHostState = null;
	let cachedBestVideo = null;
	let autoScrollObserverTimer = null;

	function matchesSite(site) {
		return location.hostname.includes(site) || location.href.includes(site);
	}

	const SITE_RULES = {
		mouse4Exclude: [/*"pixeldrain.com", "pixeldrain.eu.cc", "gofile.io", "watchhentai.net" */"youtube.com", "youtu.be", "supjav.com", "javdoe.to", "fullporner.com", "hentaimama.io", "xvideos.com", "oppai.stream", "streamtapeadblockuser", "cyberfile.me", "hanime.moe"],
		autoScrollBlacklist: [
			'youtube.com', 'youtu.be',
			'reddit.com', 'twitter.com', 'x.com', 'instagram.com',
			'tiktok.com', 'facebook.com',
			'steamcommunity.com', 'store.steampowered.com',
			'gofile.io',
		],
		manualScroll: [
			{ site: 'eporner.', selector: 'video', offset: 40 },
			{ site: 'bunkr.', selector: 'video, img.relative.z-20', offset: 66.5 },
			{ site: 'hqporner.com', selector: 'video', offset: -500 },
			{ site: 'porntrex.com', selector: 'img', offset: -50 },
			// { site: 'filester.', selector: '.w-full.max-w-4xl.mx-auto.px-4.py-10', offset: -235 },
			{ site: 'filester.', selector: '.flex-1.w-full.max-w-3xl.mx-auto.px-5.py-8.md:py-12.space-y-6', offset: -235 },
			{ site: 'filester.', selector: '.min-h-full.flex.flex-col', offset: -235 },
			/* { site: 'fileditchfiles.', selector: 'video, img', offset: 18.5 }, */
		],
	};

	// Ausnahmen, wo Maus 4 was anderes machen soll
	const allowMouse4 = !SITE_RULES.mouse4Exclude.some(matchesSite);

	// =================================================================================
	// GLOBAL CSS (Vollbild-Skalierung erzwingen)
	// =================================================================================
	const globalStyle = document.createElement('style');
	globalStyle.textContent = `
        /* Fullscreen-Root/Host für Player-Container und Fallback-Hosts */
        .video-control-fullscreen-root:fullscreen,
        .video-control-fullscreen-root:-webkit-full-screen,
        .video-control-fullscreen-host:fullscreen,
        .video-control-fullscreen-host:-webkit-full-screen {
            background: #000 !important;
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            width: 100vw !important;
            height: 100vh !important;
            margin: 0 !important;
            padding: 0 !important;
            border: none !important;
            position: fixed !important;
            top: 0 !important;
            left: 0 !important;
            overflow: hidden !important;
        }

        /* Das Video im Fullscreen-Root/Host oder nackt im Fullscreen */
        .video-control-fullscreen-root:fullscreen video,
        .video-control-fullscreen-root:-webkit-full-screen video,
        .video-control-fullscreen-host:fullscreen video,
        .video-control-fullscreen-host:-webkit-full-screen video,
        video:fullscreen,
        video:-webkit-full-screen {
            width: 100vw !important;
            height: 100vh !important;
            max-width: 100vw !important;
            max-height: 100vh !important;
            object-fit: contain !important;
            margin: 0 !important;
            padding: 0 !important;
            top: 0 !important;
            left: 0 !important;
            transform: none !important;
            display: block !important;
        }
        #video-control-hud {
            position: absolute !important;
            left: 50% !important;
            top: 40px !important;
            transform: translateX(-50%) !important;
            padding: 8px 16px !important;
            background: rgba(0, 0, 0, 0.85) !important;
            color: rgb(0, 255, 0) !important;
            border: 2px solid rgb(0, 255, 0) !important;
            border-radius: 8px !important;
            font-size: 20px !important;
            font-weight: bold !important;
            pointer-events: none !important;
            z-index: 2147483647 !important;
            transition: opacity 300ms ease !important;
            display: none;
            opacity: 0;
        }
    `;
	document.head.appendChild(globalStyle);

	// =================================================================================
	// HUD LOGIC
	// =================================================================================
	function createHUD() {
		const hudDiv = document.createElement('div');
		hudDiv.id = 'video-control-hud';
		// hudDiv.style.cssText = `
		//     position: absolute !important;
		//     left: 50% !important;
		//     top: 40px !important;
		//     transform: translateX(-50%) !important;
		//     padding: 8px 16px !important;
		//     background: rgba(0, 0, 0, 0.85) !important;
		//     color: rgb(0, 255, 0) !important;
		//     border: 2px solid rgb(0, 255, 0) !important;
		//     border-radius: 8px !important;
		//     font-size: 20px !important;
		//     font-weight: bold !important;
		//     pointer-events: none !important;
		//     z-index: 2147483647 !important;
		//     display: none !important;
		//     opacity: 0 !important;
		//     transition: opacity 300ms ease !important;
		// `;
		return hudDiv;
	}

	// =================================================================================

	// Status-Speicher für das Throttling
	let hudState = { pending: false, message: '', container: null };

	// Deine originale showHUD Funktion (aufgewertet mit requestAnimationFrame)
	function showHUD(message, container) {
		if (!container) return;

		// 1. Neueste Werte speichern
		hudState.message = message;
		hudState.container = container;

		// 2. Abbrechen, falls bereits ein Frame in der Warteschlange ist (verhindert Ruckler)
		if (hudState.pending) return;

		// 3. Nächsten Frame planen
		hudState.pending = true;
		requestAnimationFrame(() => {
			// Blockierung wieder aufheben
			hudState.pending = false;

			// --- Ab hier läuft dein originaler HUD-Code mit den neusten Werten ---
			if (!hud) hud = createHUD();

			const targetParent = getActiveFsEl(); // FIX: funktioniert auch in Child-iframes
			// Sicherstellen, dass das Ziel noch gültig ist
			if (!targetParent || hudState.container !== targetParent) return;
			if (hud.parentElement !== targetParent) targetParent.appendChild(hud);

			hud.textContent = hudState.message;
			hud.style.display = 'block';
			void hud.offsetWidth; // Force Reflow
			hud.style.opacity = '1';

			clearTimeout(hudTimeout);
			hudTimeout = setTimeout(() => {
				hud.style.opacity = '0';
				setTimeout(() => { if (hud) hud.style.display = 'none'; }, 300);
				currentDelta = 0;
			}, SCROLL_RESET_MS);
		});
	}

	// =================================================================================
	// AUTO-SCROLL: Blacklist (universeller Scroll feuert NICHT auf diesen Seiten)
	// =================================================================================
	const isAutoScrollBlacklisted = SITE_RULES.autoScrollBlacklist.some(matchesSite);

	// Mindestbreite für Videos (identisch zu Mouse-4 Logik)
	// FIX: In iframes (DoodStream, LuluStream, ...) reicht 200px – der Player
	// ist dort oft kleiner als 450px, deshalb schlug Mouse-4/Auto-Scroll fehl.
	const MIN_VIDEO_WIDTH = (window.self !== window.top) ? 200 : 450;

	// =================================================================================
	// SCROLL HANDLER
	// createScrollHandler(selector, offset) — Manueller Notfall-Override für spezifische Seiten
	//   selector : CSS-Selector des Zielelements
	//   offset   : Pixel-Abstand vom oberen Seitenrand
	//              0  = bündig ganz oben
	//              40 = 40px vom oberen Rand
	//              77 = 77px vom oberen Rand  usw.
	// =================================================================================
	function createScrollHandler(selector, offset) {
		const performScroll = () => {
			const el = document.querySelector(selector);
			if (el) {
				const elementPosition = el.getBoundingClientRect().top + window.scrollY;
				const offsetPosition = elementPosition - offset;
				window.scrollTo({ top: offsetPosition, behavior: "smooth" });
			}
		};
		siteSpecificScrollAction = performScroll;
		if (document.readyState === 'complete') setTimeout(performScroll, 500);
		else window.addEventListener('load', () => setTimeout(performScroll, 500));
	}

	// =================================================================================
	// UNIVERSELLER AUTO-SCROLL
	// Strategie:
	//   1. Priorisierte Selector-Liste — findet Videos auch ohne offsetWidth (noch nicht gerendert)
	//   2. Größen-Fallback: größtes Video nach Fläche (>= MIN_VIDEO_WIDTH) als Tiebreaker
	//   3. Retry-Schleife: bis zu 10 Versuche × 500ms (5 Sek.) für dynamisch geladene Inhalte
	//   4. MutationObserver: scrollt nach, sobald ein Video nachträglich ins DOM injiziert wird
	// Greift nur, wenn keine manuelle Regel (createScrollHandler) für diese Seite existiert
	// und die Seite nicht auf der Blacklist steht.
	// =================================================================================

	// Priorisierte Selector-Liste (Selector-Match hat Vorrang vor Größen-Heuristik)
	const videoSelectors = [
		'.video-js video', '.vjs-player video',
		'.plyr video', '.jwplayer video',
		'.fp-player video', '.kt-player video',
		'.html5-video-player video',
		'.fluid-player video', '.fluid_video_wrapper video',
		'.bitmovin-player video', '.shaka-player video',
		'.flowplayer video', '.vgplayer video',
		'.mejs-container video',
		'[data-player] video', '[data-video-player] video',
		'.video-container video', '.video-wrapper video',
		'.player-container video', '.player-wrapper video',
		'.media-player video', '.media-container video',
		'main > video',
		'video:not(.preview-video):not([class*="preview"])',
		'video',
	];

	function isPreviewVideo(video) {
		return video?.matches && (
			video.matches('.preview-video, [class*="preview"], [class*="thumbnail"]') ||
			video.parentElement?.matches?.('.preview-container, .thumbnail-container')
		);
	}

	function findBestVideo() {
		if (cachedBestVideo?.isConnected && cachedBestVideo.offsetWidth >= MIN_VIDEO_WIDTH && !isPreviewVideo(cachedBestVideo)) return cachedBestVideo;

		const allVideos = Array.from(document.querySelectorAll('video'));
		if (allVideos.length === 0) return null;

		// Schritt 1: Priorisierte Selector-Liste — nur Videos die bereits eine Mindestgröße haben
		for (const selector of videoSelectors) {
			const el = document.querySelector(selector);
			if (el && el.tagName === 'VIDEO' && el.offsetWidth >= MIN_VIDEO_WIDTH && !isPreviewVideo(el)) {
				cachedBestVideo = el;
				return el;
			}
		}

		// Schritt 2: Größen-Heuristik als Tiebreaker
		const candidates = allVideos.filter(v => v.offsetWidth >= MIN_VIDEO_WIDTH && !isPreviewVideo(v));
		if (candidates.length === 0) return null;
		cachedBestVideo = candidates.reduce((best, v) =>
											(v.offsetWidth * v.offsetHeight > best.offsetWidth * best.offsetHeight) ? v : best
										   );
		return cachedBestVideo;
	}

	// =================================================================================
	// UNIVERSELLER AUTO-SCROLL (Optimiert für Background-Tabs & Metadaten)
	// =================================================================================

	let autoScrollDone = false;
	let hasScrolledWhileVisible = false; // Verhindert mehrfaches Scrollen beim Tab-Wechsel

	function universalAutoScroll() {
		if (isAutoScrollBlacklisted || siteSpecificScrollAction || autoScrollDone) return;

		const video = findBestVideo();
		if (!video) return;

		// WICHTIG: Wenn der Tab noch im Hintergrund ist, markieren wir es NICHT als erledigt.
		// Wir warten, bis der Nutzer den Tab aktiv ansieht.
		if (document.visibilityState !== 'visible') {
			return;
		}

		video.scrollIntoView({ behavior: 'smooth', block: 'center' });
		autoScrollDone = true;
		hasScrolledWhileVisible = true;
		autoScrollObserver.disconnect();

		// Event-Listener: Wenn das Video final geladen ist und sich die Größe ändert,
		// scrollen wir noch einmal weich nach, um den Layout-Shift auszugleichen.
		video.addEventListener('loadedmetadata', () => {
			if (!siteSpecificScrollAction) {
				video.scrollIntoView({ behavior: 'smooth', block: 'center' });
			}
		}, { once: true });

		// siteSpecificScrollAction setzen, damit der Fullscreen-Exit korrekt zurückscrollt
		siteSpecificScrollAction = () => {
			const v = findBestVideo();
			if (v) v.scrollIntoView({ behavior: 'auto', block: 'center' });
		};
	}

	// Retry-Schleife: bis zu 10 Versuche × 500ms für dynamisch geladene Seiten
	function waitForVideoAndScroll(retries = 0) {
		if (isAutoScrollBlacklisted || siteSpecificScrollAction || autoScrollDone) return;
		universalAutoScroll();

		// Weiter versuchen, wenn noch nicht gescrollt wurde (entweder weil kein Video da ist,
		// oder weil der Tab noch im Hintergrund schlummert).
		if (!autoScrollDone && retries < 15) {
			setTimeout(() => waitForVideoAndScroll(retries + 1), 500);
		}
	}

	// Beobachtet, ob der Tab in den Vordergrund geholt wird
	document.addEventListener('visibilitychange', () => {
		if (document.visibilityState === 'visible' && !hasScrolledWhileVisible) {
			// Wenn der Tab aktiv wird und wir noch nicht erfolgreich gescrollt haben,
			// starten wir die Suche erneut.
			autoScrollDone = false;
			waitForVideoAndScroll(0);
		}
	});

	// MutationObserver: greift für Videos die erst nach dem load-Event per JS eingefügt werden
	const autoScrollObserver = new MutationObserver((mutations) => {
		if (autoScrollDone || isAutoScrollBlacklisted || siteSpecificScrollAction) {
			autoScrollObserver.disconnect();
			return;
		}

		// Quick-Check: Wurde überhaupt ein Knoten hinzugefügt, der ein Video sein könnte?
		const hasPotentialVideo = mutations.some(m =>
												 Array.from(m.addedNodes).some(n =>
																			   n.nodeName === 'VIDEO' || (n.nodeType === 1 && n.querySelector('video'))
																			  )
												);

		if (!hasPotentialVideo) return; // Wenn nicht, brich ab!

		cachedBestVideo = null;
		clearTimeout(autoScrollObserverTimer);
		autoScrollObserverTimer = setTimeout(universalAutoScroll, 250);
	});

	// Manuelle Overrides für spezifische Seiten (haben immer Vorrang vor dem universellen Scroll)
	SITE_RULES.manualScroll.forEach(rule => {
		if (matchesSite(rule.site)) createScrollHandler(rule.selector, rule.offset);
	});

	// Starten (nach manuellen Regeln, damit siteSpecificScrollAction bereits gesetzt sein kann)
	if (!isAutoScrollBlacklisted && !siteSpecificScrollAction) {
		if (document.readyState === 'complete') {
			setTimeout(universalAutoScroll, 500);
		} else {
			window.addEventListener('load', () => setTimeout(universalAutoScroll, 500));
		}
		// Erst nach 500ms starten — nicht sofort beim Script-Init feuern
		setTimeout(() => waitForVideoAndScroll(), 500);
		if (document.body) {
			autoScrollObserver.observe(document.body, { childList: true, subtree: true });
		} else {
			document.addEventListener('DOMContentLoaded', () => {
				autoScrollObserver.observe(document.body, { childList: true, subtree: true });
			});
		}
	}

	// =================================================================================
	// FULLSCREEN TARGET LOGIC
	// =================================================================================
	const STRONG_PLAYER_CONTAINER_SELECTOR = '.plyr, .video-js, .vjs-player, .jwplayer, .fp-player, .kt-player, .html5-video-player, .fluid_video_wrapper, .fluid-player, .bitmovin-player, .shaka-player, .flowplayer, .vgplayer, .mejs-container, [data-player], [data-video-player]';
	const GENERIC_PLAYER_CONTAINER_SELECTOR = '.video-wrapper, .video-container, .player-container, .player-wrapper, .media-player, .media-container';
	const PLAYER_CONTROL_SELECTOR = 'button, input[type="range"], [class*="control"], [class*="play"], [class*="progress"], [class*="volume"], [class*="seek"], [aria-label*="play"], [data-plyr], [class*="timeline"], [class*="toolbar"]';

	function markFullscreenRoot(el) {
		if (el && el.classList) el.classList.add('video-control-fullscreen-root');
		return el;
	}

	function findPlayerContainer(video) {
		if (!video) return null;

		let playerContainer = video.closest(STRONG_PLAYER_CONTAINER_SELECTOR);
		if (playerContainer) return markFullscreenRoot(playerContainer);

		playerContainer = video.closest(GENERIC_PLAYER_CONTAINER_SELECTOR);
		if (playerContainer?.querySelector(PLAYER_CONTROL_SELECTOR)) return markFullscreenRoot(playerContainer);

		let current = video.parentElement;
		let depth = 0;
		while (current && current !== document.body && depth < 5) {
			const cls = (current.className || '').toString().toLowerCase();
			const id = (current.id || '').toString().toLowerCase();

			const isPlayerClass = /(player|video[-_]?(wrap|container|box|holder|frame)|media[-_]?(wrap|container)|stream)/i.test(cls);
			const isPlayerId = /(player|video)/i.test(id);

			if (isPlayerClass || isPlayerId) {
				const hasControls = current.querySelector(PLAYER_CONTROL_SELECTOR);
				if (hasControls) return markFullscreenRoot(current);
			}
			current = current.parentElement;
			depth++;
		}

		return null;
	}

	function createFullscreenHost(video) {
		if (!video?.parentNode) return video;
		if (fullscreenHostState?.host?.contains(video)) return fullscreenHostState.host;

		restoreFullscreenHost();

		const placeholder = document.createComment('video-control-fullscreen-placeholder');
		const originalParent = video.parentNode;
		const originalNextSibling = video.nextSibling;
		const host = document.createElement('div');
		host.className = 'video-control-fullscreen-host';
		host.style.cssText = `
            position: relative;
            display: flex;
            align-items: center;
            justify-content: center;
            width: ${video.offsetWidth > 0 ? video.offsetWidth + 'px' : '100%'};
            height: ${video.offsetHeight > 0 ? video.offsetHeight + 'px' : '100%'};
            max-width: 100%;
            background: #000;
            overflow: hidden;
        `;

		originalParent.insertBefore(placeholder, originalNextSibling);
		originalParent.insertBefore(host, placeholder);
		host.appendChild(video);

		fullscreenHostState = { video, host, placeholder, originalParent, originalNextSibling };
		return host;
	}

	function restoreFullscreenHost() {
		if (!fullscreenHostState) return;
		const { video, host, placeholder, originalParent, originalNextSibling } = fullscreenHostState;

		if (video && originalParent) {
			if (originalNextSibling && originalNextSibling.parentNode === originalParent) {
				originalParent.insertBefore(video, originalNextSibling);
			} else if (placeholder?.parentNode === originalParent) {
				originalParent.insertBefore(video, placeholder);
			} else {
				originalParent.appendChild(video);
			}
		}

		if (placeholder?.parentNode) placeholder.parentNode.removeChild(placeholder);
		if (host?.parentNode) host.parentNode.removeChild(host);
		fullscreenHostState = null;
	}

	function getPlyrInstance(video) {
		const plyrContainer = video?.closest('.plyr');
		return plyrContainer?.plyr || plyrContainer?.__plyr || null;
	}

	function getVideoJsPlayer(video) {
		return video?.player || video?.closest('.video-js, .vjs-player')?.player || null;
	}

	function getJwPlayer() {
		const jwGlobal = typeof unsafeWindow !== 'undefined' ? unsafeWindow.jwplayer : window.jwplayer;
		if (typeof jwGlobal !== 'function') return null;
		try { return jwGlobal(); } catch (err) { return null; }
	}

	function getFullscreenTarget(video, targetElement) {
		if (targetElement?.tagName === 'IFRAME') {
			return { type: 'iframe', element: targetElement };
		}

		const playerContainer = findPlayerContainer(video);
		if (playerContainer) {
			return { type: 'container', element: playerContainer };
		}

		const plyr = getPlyrInstance(video);
		if (plyr?.fullscreen?.enter || plyr?.fullscreen?.toggle) {
			return { type: 'plyr', player: plyr };
		}

		const jw = getJwPlayer();
		if (jw?.setFullscreen) {
			return { type: 'jw', player: jw };
		}

		const videoJsPlayer = getVideoJsPlayer(video);
		if (videoJsPlayer?.requestFullscreen) {
			return { type: 'videojs', player: videoJsPlayer };
		}

		return { type: 'host', element: createFullscreenHost(video) };
	}

	function enterFullscreenTarget(target, video) {
		if (!target) return;

		if (target.type === 'plyr') {
			if (target.player.fullscreen.enter) target.player.fullscreen.enter();
			else target.player.fullscreen.toggle();
			return;
		}

		if (target.type === 'jw') {
			target.player.setFullscreen(true);
			return;
		}

		if (target.type === 'videojs') {
			target.player.requestFullscreen();
			return;
		}

		const el = target.element || video;
		el.requestFullscreen().catch(err => {
			console.warn('[Scroll.js] Fullscreen target failed, fallback to video', err);
			video?.requestFullscreen?.().catch(e => {
				restoreFullscreenHost();
				console.error(e);
			});
		});
	}

	function exitActiveFullscreen(video) {
		const plyr = getPlyrInstance(video);
		const plyrActive = !!(plyr?.fullscreen && (plyr.fullscreen.active === true || plyr.fullscreen.isFullscreen === true));
		if (plyr && plyrActive && plyr.fullscreen.exit) {
			plyr.fullscreen.exit();
			return;
		}

		const jw = getJwPlayer();
		if (jw?.setFullscreen && typeof jw.getFullscreen === 'function' && jw.getFullscreen() === true) {
			jw.setFullscreen(false);
			return;
		}

		const videoJsPlayer = getVideoJsPlayer(video);
		if (videoJsPlayer?.exitFullscreen && typeof videoJsPlayer.isFullscreen === 'function' && videoJsPlayer.isFullscreen()) {
			videoJsPlayer.exitFullscreen();
			return;
		}

		document.exitFullscreen().catch(err => console.error(err));
	}

	// =================================================================================
	// FULLSCREEN & CONTEXT MENU OBSERVER     // Context Menu entferner - aber NICHT auf pornone.com
	// =================================================================================
	// FIX: Fullscreen-Element auch in Child-iframes ermitteln (DoodStream/LuluStream),
	// dort kann document.fullscreenElement null sein, obwohl der Frame im Fullscreen ist.
	function getActiveFsEl() {
		return document.fullscreenElement
		|| document.webkitFullscreenElement
		|| (document.documentElement?.matches(':fullscreen, :-webkit-full-screen') ? document.documentElement : null);
	}

	// FIX: Selektor erweitert (JW-Rightclick, video.js-Contextmenu, generische contextmenu-Klassen).
	// Bewusst OHNE ".vjs-menu", damit das normale Settings-Menü von video.js erhalten bleibt.
	const PLAYER_CONTEXT_MENU_SELECTOR = '.fluid_context_menu, #flvv_fluid_context_menu, .context_menu, .vjs-contextmenu-ui-menu, .fluid_context_menu_container, .jwplayer .jw-rightclick, .jw-rightclick, [class*="contextmenu" i], [class*="context-menu" i], [id*="contextmenu" i], [id*="context-menu" i]';

	function sweepPlayerContextMenus(root) {
		if (!root || root.nodeType !== 1) return;
		const fullscreenRoot = getActiveFsEl();
		const candidates = [];
		if (root.matches?.(PLAYER_CONTEXT_MENU_SELECTOR)) candidates.push(root);
		root.querySelectorAll?.(PLAYER_CONTEXT_MENU_SELECTOR).forEach(el => candidates.push(el));

		candidates.forEach(el => {
			if (fullscreenRoot?.contains(el) || el.closest?.(`${STRONG_PLAYER_CONTAINER_SELECTOR}, ${GENERIC_PLAYER_CONTAINER_SELECTOR}`)) el.remove();
		});
	}

	let contextMenuObserver = null;
	let contextMenuObserverActive = false;
	let fsSweepInterval = null;

	if (!matchesSite('pornone.com')) {
		contextMenuObserver = new MutationObserver(mutations => {
			mutations.forEach(m => m.addedNodes.forEach(n => {
				sweepPlayerContextMenus(n);
			}));
		});
	}

	function startContextMenuObserver() {
		if (!contextMenuObserver || contextMenuObserverActive) return;
		const root = document.body || document.documentElement;
		if (!root) return;
		contextMenuObserver.observe(root, { childList: true, subtree: true });
		contextMenuObserverActive = true;
		// FIX: Sicherheitsnetz – alle 400ms fegen, falls ein Menü doch durchrutscht
		if (!fsSweepInterval) {
			fsSweepInterval = setInterval(() => {
				const fsEl = getActiveFsEl();
				if (fsEl) sweepPlayerContextMenus(fsEl);
			}, 400);
		}
	}

	function stopContextMenuObserver() {
		if (!contextMenuObserver || !contextMenuObserverActive) return;
		contextMenuObserver.disconnect();
		contextMenuObserverActive = false;
		if (fsSweepInterval) { clearInterval(fsSweepInterval); fsSweepInterval = null; }
	}

	function handleFullscreenChange() {
		const fsEl = getActiveFsEl();
		if (fsEl) {
			startContextMenuObserver();
			sweepPlayerContextMenus(document.body);
			lastActiveFullscreenVideo = fsEl.tagName === 'VIDEO'
				? fsEl
				: (fsEl.querySelector('video') || (window.self !== window.top ? document.querySelector('video') : null));

			// Wheel-Event nur aktivieren, wenn Fullscreen an ist
			window.addEventListener('wheel', handleWheel, { passive: false, capture: true });
		} else {
			stopContextMenuObserver();

			// Wheel-Event wieder entfernen, wenn Fullscreen beendet wird
			window.removeEventListener('wheel', handleWheel, { capture: true });

			setTimeout(() => {
				restoreFullscreenHost();
				if (location.hostname.endsWith('rule34video.com')) return; // rule34video: kein Re-Scroll
				if (siteSpecificScrollAction) siteSpecificScrollAction();
				else if (lastActiveFullscreenVideo) lastActiveFullscreenVideo.scrollIntoView({ behavior: 'auto', block: 'center' });
			}, 100);
		}
	}

	document.addEventListener('fullscreenchange', handleFullscreenChange);
	document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

	// =================================================================================
	// FIX: Rechtsklick-Blocker für Player-Bereiche – auch OHNE Fullscreen und in iframes
	// - Fullscreen: alles innerhalb des Fullscreen-Elements wird blockiert
	// - Ohne Fullscreen: nur Klicks direkt auf video / echte Player-Container
	// - In Player-iframes (DoodStream, LuluStream): das ganze Dokument ist Player
	// Listener auf window + capture, damit er VOR JW Player/video.js greift.
	// =================================================================================
	['mousedown', 'pointerdown', 'contextmenu'].forEach(type => {
		window.addEventListener(type, function (e) {
			if (e.button !== 2) return;
			const t = e.target;
			if (!(t instanceof Element)) return;

			const fsEl = getActiveFsEl();
			const inFullscreen = !!(fsEl && (fsEl === document.documentElement || fsEl.contains(t)));
			const strongHit = t.closest?.('video, ' + STRONG_PLAYER_CONTAINER_SELECTOR);
			const inPlayerFrame = window.self !== window.top && !!document.querySelector('video');

			if (inFullscreen || strongHit || inPlayerFrame) {
				e.preventDefault();
				e.stopImmediatePropagation();
				// Falls doch schon ein Menü offen ist: sofort wegräumen
				if (!matchesSite('pornone.com')) setTimeout(() => sweepPlayerContextMenus(document.body), 0);
			}
		}, { capture: true, passive: false });
	});

	// =================================================================================
	// MOUSE WHEEL CONTROL (Volume & Seek)
	// =================================================================================
	function handleWheel(e) {
		const fsEl = getActiveFsEl(); // FIX: auch in Child-iframes (luluvdo) funktioniert jetzt Volume/HUD
		if (!fsEl) return;

		const video = fsEl.tagName === 'VIDEO'
			? fsEl
			: fsEl.querySelector('video')
		|| lastActiveFullscreenVideo
		|| (window.self !== window.top ? document.querySelector('video') : null);
		if (!video) return;

		e.preventDefault();
		e.stopPropagation();

		const deltaY = -e.deltaY;
		const delta = Math.sign(deltaY) * 5;
		const currentTime = Date.now();

		if (currentTime - lastScrollTime > SCROLL_RESET_MS) currentDelta = 0;
		currentDelta += delta;
		lastScrollTime = currentTime;

		const targetContainer = fsEl;

		if ((e.buttons & 2) !== 0) {
			video.volume = Math.max(0, Math.min(video.volume + (Math.sign(deltaY) * 0.05), 1));
			showHUD(`🔊 ${Math.round(video.volume * 100)}%`, targetContainer);
		} else {
			const maxTime = Number.isFinite(video.duration) ? video.duration : Number.MAX_SAFE_INTEGER;
			video.currentTime = Math.max(0, Math.min(video.currentTime + delta, maxTime));
			showHUD(`${currentDelta < 0 ? '⏪ -' : '⏩ +'}${Math.abs(currentDelta)}s`, targetContainer);
		}
	}

	// =================================================================================
	// FIX: Iframe-Helfer für Mouse-4 (Geometrie-Fallback bei Click-Catcher-Overlays)
	// =================================================================================
	function isInteractiveElement(el) {
		return !!el?.closest?.('a[href], button, input, select, textarea, [onclick], [role="link"]');
	}

	const VIDEO_IFRAME_HINT = /(dood|playmogo|ds2play|lulu|streamtape|filemoon|vidmoly|embed|player|video|stream|host|cdn|tube)/i;

	function findIframeAtPoint(x, y) {
		let best = null, bestScore = 0;
		document.querySelectorAll('iframe').forEach(f => {
			const r = f.getBoundingClientRect();
			if (r.width < 200 || r.height < 150) return; // Banner-Werbung ignorieren
			if (x < r.left || x > r.right || y < r.top || y > r.bottom) return;
			const area = r.width * r.height;
			const score = (VIDEO_IFRAME_HINT.test(f.src || '') ? 1e9 : 0) + area; // Video-Hoster bevorzugen
			if (score > bestScore) { best = f; bestScore = score; }
		});
		return best;
	}

	// =================================================================================
	// SMART FULLSCREEN (Mouse 4) - HYBRID V11.5+
	// =================================================================================
	if (allowMouse4) {
		let lastMouse4Time = 0;

		const handleMouse4 = (e) => {
			if (e.button !== 3) return;

			// Debounce: Verhindert doppeltes Auslösen, falls der Browser mehrere Events feuert
			const now = Date.now();
			if (now - lastMouse4Time < 150) {
				e.preventDefault();
				e.stopPropagation();
				return;
			}

			const targetElement = document.elementFromPoint(e.clientX, e.clientY);
			const isPornoneVideoPage = /^https?:\/\/pornone\.com\/[^/]+\/[^/]+\/[^/]+\/?(?:#related[1-5])?$/.test(location.href);

			if (isPornoneVideoPage) {
				// Prüfen, ob das Ziel-Element innerhalb von .js-related liegt
				const relatedContainer = targetElement?.closest('.js-related');
				if (relatedContainer) return;
			}

			if (targetElement?.closest('.mbcontent, .h-thumb-video, .video-preview')) return;

			if (document.fullscreenElement) {
				e.preventDefault();
				e.stopPropagation();
				lastMouse4Time = now; // Zeitstempel aktualisieren

				const activeVideo = document.fullscreenElement.tagName === 'VIDEO' ? document.fullscreenElement : document.fullscreenElement.querySelector('video') || lastActiveFullscreenVideo;

				// FIX: Wenn die Control-Leiste den Fokus hat, entfernen wir ihn (blur),
				// damit das Video nicht mehr markiert bleibt und Events wieder fließen.
				if (document.activeElement && document.activeElement.tagName !== 'BODY') {
					if (typeof document.activeElement.blur === 'function') {
						document.activeElement.blur();
					}
				}

				exitActiveFullscreen(activeVideo);
				return;
			}

			// FIX: Liegt ein transparenter Click-Catcher (z.B. ".video-cover" auf ripnsfw.com)
			// über dem Player-Iframe, liefert elementFromPoint den Iframe nicht mehr.
			// Deshalb: Geometrie-Fallback über alle sichtbaren iframes.
			let iframeTarget = targetElement?.tagName === 'IFRAME' ? targetElement : null;
			if (!iframeTarget && !isInteractiveElement(targetElement)) {
				iframeTarget = findIframeAtPoint(e.clientX, e.clientY);
				if (iframeTarget) dbg('M4: Player-Iframe hinter Overlay gefunden:', iframeTarget.src || '(ohne src)');
			}

			if (iframeTarget) {
				e.preventDefault();
				e.stopPropagation();
				lastMouse4Time = now;
				dbg('M4: Fullscreen auf Iframe:', iframeTarget.src || '');
				enterFullscreenTarget(getFullscreenTarget(null, iframeTarget), null);
				return;
			}

			let video = targetElement?.closest('video') || targetElement?.parentElement?.querySelector('video') || targetElement?.closest('div, figure, .player, .video-wrapper')?.querySelector('video');

			if (!video) {
				video = findBestVideo();
			}

			if (!video || (video.offsetWidth > 0 && video.offsetWidth < MIN_VIDEO_WIDTH)) {
				dbg('M4: kein geeignetes Ziel:', targetElement?.tagName, targetElement?.className || '');
				return;
			}

			e.preventDefault();
			e.stopPropagation();
			lastMouse4Time = now;
			lastActiveFullscreenVideo = video;

			const fullscreenTarget = getFullscreenTarget(video, targetElement);
			enterFullscreenTarget(fullscreenTarget, video);
		};

		// FIX für native Shadow-DOM Media Controls:
		// Wir lauschen zusätzlich auf 'mousedown' und 'mouseup'. Das interne Shadow-DOM
		// verschluckt oft 'pointerdown'-Events bei fokussierter Timeline, lässt aber 'mouseup' durch.
		window.addEventListener('pointerdown', handleMouse4, { capture: true, passive: false });
		window.addEventListener('mousedown', handleMouse4, { capture: true, passive: false });
		// window.addEventListener('mouseup', handleMouse4, { capture: true, passive: false });
	}
})();