// ==UserScript==
// @name          +++ Scroll & Volume Control mit UI + Video Fullscreen M4 (Universal Edition - v11.55) +++
// @namespace     http://tampermonkey.net/
// @version       11.55
// @description   Scroll im Fullscreen springt im Video vor/zurück oder ändert Lautstärke. Universeller Auto-Scroll scrollt Videos beim Laden in den sichtbaren Bereich.
// @author        me (optimized by AI)
// @match         *://*/*
// @icon          https://i.imgur.com/Jf2wKMr.png
// @grant         unsafeWindow
// ==/UserScript==

// CHANGELOG 11.55:
// FIX: .jw player CONTEXT MENU
// CHANGELOG 11.5:
// FIX: Cyberfile.me (Plyr) – Spezieller Handler verhindert Wrapper‑Kollision.
//      Fullscreen, HUD, Scroll & Volume funktionieren jetzt zuverlässig.
// CHANGELOG 11.4:
// FIX: Gofile.io Album‑Wechsel – Fullscreen funktioniert jetzt zuverlässig für jedes Video.
//      Der Maus‑4‑Handler nutzt direkt den videoWrapper und überspringt die Button‑Suche.
// CHANGELOG : Eingefügt : 11.3
// FIX : Kompatibilität mit pornone.com & ähnlichen Seiten hergestellt.
//       - Deaktivierung von Observers auf problematischen Seiten
//       - Elimination von Race Conditions mit seiteninternen JS-Funktionen
//       - Spezifischer Error-Handler für "classList of null" Fehler
// CHANGELOG : Eingefügt : 11.2
// FIX : Auto-Scroll Regression aus v11.1 behoben. findBestVideo() erfordert wieder
//       offsetWidth >= MIN_VIDEO_WIDTH — verhindert Scroll auf versteckte/Mini-Videos.
//       waitForVideoAndScroll() startet jetzt mit 500ms Delay statt sofort.
// CHANGELOG : Eingefügt : 11.1
// NEW : Auto-Scroll komplett überarbeitet. Drei parallele Mechanismen statt einem:
//       1. Priorisierte Selector-Liste findet Videos auch bevor offsetWidth gesetzt ist.
//       2. Retry-Schleife (10x × 500ms) für dynamisch geladene Seiten & SPAs.
//       3. MutationObserver scrollt nach, wenn Videos erst nach dem load-Event per JS eingefügt werden.
//       Preview-Filter übernommen aus altem Script.
// CHANGELOG : Eingefügt : 10.6
// NEW : Universeller Auto-Scroll (initiale Version).
// CHANGELOG : Eingefügt : 10.5
// NEW : Laser-Fokus Heuristik! Allgemeine Klassen wie "wrap" oder "container" werden ignoriert.

(function () {
    'use strict';

    // =================================================================================
    // FIX für pornone.com - Verhindert DOM-Interferenz
    // =================================================================================
    if (location.href.includes('pornone.com')) {
        // Deaktiviere den MutationObserver für diese Seite (der verursacht oft Probleme)
        // Wir setzen eine Flagge, die später im Code geprüft wird
        window.__PORNONE_FIX_ACTIVE = true;

        // Fange alle Fehler dieser spezifischen Funktion ab OHNE die Seite zu zerstören
        (function() {
            // Warte bis das problematische Script geladen ist
            const originalAddEventListener = EventTarget.prototype.addEventListener;

            // Hook in die Event-Listener der Seite
            EventTarget.prototype.addEventListener = function(type, listener, options) {
                // Bei Klick-Events auf pornone: wrapper für mehr Sicherheit
                if (type === 'click' && this === document) {
                    const wrappedListener = function(e) {
                        try {
                            return listener(e);
                        } catch(err) {
                            // Nur spezifische classList Fehler unterdrücken
                            if (err.message && err.message.includes('classList') &&
                                err.stack && err.stack.includes('video-')) {
                                console.log('[Scroll.js] Unterdrückter Fehler');
                                return undefined;
                            }
                            throw err;
                        }
                    };
                    return originalAddEventListener.call(this, type, wrappedListener, options);
                }
                return originalAddEventListener.call(this, type, listener, options);
            };

            // Globalen Error-Handler für uncaught exceptions
            window.addEventListener('error', function(e) {
                if (e.filename && e.filename.includes('video-') &&
                    e.message && e.message.includes('classList')) {
                    e.preventDefault();
                    e.stopPropagation();
                    return false;
                }
            }, true);
        })();
    }

    // =================================================================================
    // CONFIG & STATE
    // =================================================================================
    let hudTimeout;
    let hud;
    let lastScrollTime = Date.now();
    let currentDelta = 0;
    let videoWrapper = null;
    let lastActiveFullscreenVideo = null;
    let siteSpecificScrollAction = null;

    // Nur absolute Härtefälle hier rein (wo gar nichts anderes geht)
    const useWrapperSites = ['gofile.io', 'pixeldrain', 'hentai.tv', 'fileditchfiles.me', 'streamtapeadblockuser.art'];
    const isWrapperSite = useWrapperSites.some(site => location.href.includes(site));

    // Ausnahmen, wo Maus 4 was anderes machen soll
    const excludesMouse4 = ["pixeldrain", "youtube.com", "supjav.com", "javdoe.to", "fullporner.com", "hentaimama.io", "xvideos.com", "watchhentai", "oppai.stream", "streamtapeadblockuser"];
    const allowMouse4 = !excludesMouse4.some(site => location.href.includes(site));

    // =================================================================================
    // GLOBAL CSS (Vollbild-Skalierung erzwingen)
    // =================================================================================
    const globalStyle = document.createElement('style');
    globalStyle.textContent = `
        /* Wenn der Wrapper im Fullscreen ist */
        .video-control-wrapper:fullscreen,
        .video-control-wrapper:-webkit-full-screen {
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
        }

        /* Das Video im Wrapper oder nackt im Fullscreen */
        .video-control-wrapper:fullscreen video,
        .video-control-wrapper:-webkit-full-screen video,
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
        }
    `;
    document.head.appendChild(globalStyle);

    // =================================================================================
    // HUD LOGIC
    // =================================================================================
    function createHUD() {
        const hudDiv = document.createElement('div');
        hudDiv.id = 'video-control-hud';
        hudDiv.style.cssText = `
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
            display: none !important;
            opacity: 0 !important;
            transition: opacity 300ms ease !important;
        `;
        return hudDiv;
    }

    function showHUD(message, container) {
        if (!container) return;
        if (!hud) hud = createHUD();

        const targetParent = document.fullscreenElement || document.body;
        if (hud.parentElement !== targetParent) targetParent.appendChild(hud);

        hud.textContent = message;
        hud.style.display = 'block';
        void hud.offsetWidth;
        hud.style.opacity = '1';

        clearTimeout(hudTimeout);
        hudTimeout = setTimeout(() => {
            hud.style.opacity = '0';
            setTimeout(() => { if (hud) hud.style.display = 'none'; }, 300);
            currentDelta = 0;
        }, 1000);
    }

    // =================================================================================
    // AUTO-SCROLL: Blacklist (universeller Scroll feuert NICHT auf diesen Seiten)
    // =================================================================================
    // const autoScrollBlacklist = [
    //     'youtube.com', 'youtu.be',
    //     'xvideos.com', 'xhamster.com', 'pornhub.com', 'redtube.com', 'youporn.com',
    //     'twitch.tv', 'vimeo.com', 'dailymotion.com',
    //     'supjav.com', 'javdoe.to', 'hentaimama.io', 'noodlemagazine.com',
    //     'watchhentai', 'oppai.stream', 'streamtapeadblockuser',
    //     'pixeldrain', 'reddit.com', 'twitter.com', 'x.com', 'instagram.com',
    //     'tiktok.com', 'facebook.com',
    // ];
    const autoScrollBlacklist = [
        'youtube.com', 'youtu.be',
        'reddit.com', 'twitter.com', 'x.com', 'instagram.com',
        'tiktok.com', 'facebook.com',
        'steamcommunity.com', 'store.steampowered.com',
        'gofile.io',
    ];
    const isAutoScrollBlacklisted = autoScrollBlacklist.some(site => location.href.includes(site));

    // Mindestbreite für Videos (identisch zu Mouse-4 Logik)
    const MIN_VIDEO_WIDTH = 450;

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

    function findBestVideo() {
        const allVideos = Array.from(document.querySelectorAll('video'));
        if (allVideos.length === 0) return null;

        // Schritt 1: Priorisierte Selector-Liste — nur Videos die bereits eine Mindestgröße haben
        for (const selector of videoSelectors) {
            const el = document.querySelector(selector);
            if (el && el.tagName === 'VIDEO' && el.offsetWidth >= MIN_VIDEO_WIDTH) return el;
        }

        // Schritt 2: Größen-Heuristik als Tiebreaker
        const candidates = allVideos.filter(v => v.offsetWidth >= MIN_VIDEO_WIDTH);
        if (candidates.length === 0) return null;
        return candidates.reduce((best, v) =>
                                 (v.offsetWidth * v.offsetHeight > best.offsetWidth * best.offsetHeight) ? v : best
                                );
    }

    let autoScrollDone = false;

    function universalAutoScroll() {
        if (isAutoScrollBlacklisted || siteSpecificScrollAction || autoScrollDone) return;

        const video = findBestVideo();
        if (!video) return;

        // Preview-Check
        const isPreview = video.matches && (
            video.matches('.preview-video, [class*="preview"], [class*="thumbnail"]') ||
            video.parentElement?.matches?.('.preview-container, .thumbnail-container')
        );
        if (isPreview) return;

        video.scrollIntoView({ behavior: 'smooth', block: 'center' });
        autoScrollDone = true;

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
        if (!autoScrollDone && retries < 10) {
            setTimeout(() => waitForVideoAndScroll(retries + 1), 500);
        }
    }

    // MutationObserver: greift für Videos die erst nach dem load-Event per JS eingefügt werden
    const autoScrollObserver = new MutationObserver(() => {
        if (autoScrollDone || isAutoScrollBlacklisted || siteSpecificScrollAction) {
            autoScrollObserver.disconnect();
            return;
        }
        universalAutoScroll();
        if (autoScrollDone) autoScrollObserver.disconnect();
    });

    // Manuelle Overrides für spezifische Seiten (haben immer Vorrang vor dem universellen Scroll)
    if (location.href.includes("eporner.")) createScrollHandler('video', 40);
    if (location.href.includes("bunkr.")) createScrollHandler('video, img.relative.z-20', 66.5);      /* 70 Alter Wert*/
    if (location.href.includes("hqporner.com")) createScrollHandler('video', -500);
    if (location.href.includes("porntrex.com")) createScrollHandler('img', -50);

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
    // WRAPPER LOGIC (Nur für defekte Fullscreen-Seiten)
    // =================================================================================
    function wrapVideoIfNeeded(video) {
        if (video.parentElement?.classList.contains('video-control-wrapper')) return video.parentElement;
        const wrapper = document.createElement('div');
        wrapper.className = 'video-control-wrapper';

        wrapper.style.cssText = `
            position: relative;
            display: inline-block;
            width: ${video.offsetWidth > 0 ? video.offsetWidth + 'px' : '100%'};
            height: ${video.offsetHeight > 0 ? video.offsetHeight + 'px' : '100%'};
            max-width: 100%;
            background: #000;
        `;
        video.parentNode.insertBefore(wrapper, video);
        wrapper.appendChild(video);
        return wrapper;
    }

    if (isWrapperSite) {
        const originalRequestFullscreen = HTMLVideoElement.prototype.requestFullscreen;
        HTMLVideoElement.prototype.requestFullscreen = function(...args) {
            videoWrapper = wrapVideoIfNeeded(this);
            return videoWrapper.requestFullscreen(...args);
        };
    }

    // =================================================================================
    // FULLSCREEN & CONTEXT MENU OBSERVER     // Context Menu entferner - aber NICHT auf pornone.com
    // =================================================================================
    if (!location.href.includes('pornone.com')) {
        const contextMenuObserver = new MutationObserver(mutations => {
            mutations.forEach(m => m.addedNodes.forEach(n => {
                if (n.nodeType === 1 && n.matches && n.matches('.fluid_context_menu, #flvv_fluid_context_menu, .context_menu, .vjs-menu, .fluid_context_menu_container, .jwplayer .jw-rightclick')) {
                    n.remove();
                }
            }));
        });
        contextMenuObserver.observe(document.body || document.documentElement, { childList: true, subtree: true });
    }

    function handleFullscreenChange() {
        if (document.fullscreenElement) {
            const fsEl = document.fullscreenElement;
            lastActiveFullscreenVideo = fsEl.tagName === 'VIDEO' ? fsEl : fsEl.querySelector('video');
        } else {
            setTimeout(() => {
                if (siteSpecificScrollAction) siteSpecificScrollAction();
                else if (lastActiveFullscreenVideo) lastActiveFullscreenVideo.scrollIntoView({ behavior: 'auto', block: 'center' });
            }, 100);
        }
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

    ['mousedown', 'pointerdown', 'contextmenu'].forEach(type => {
        document.addEventListener(type, function(e) {
            if (e.button !== 2 || !document.fullscreenElement) return;
            if (e.target instanceof HTMLVideoElement || e.target.closest?.('video')) {
                e.preventDefault();
                e.stopImmediatePropagation();
            }
        }, true);
    });

    // =================================================================================
    // MOUSE WHEEL CONTROL (Volume & Seek)
    // =================================================================================
    window.addEventListener('wheel', (e) => {
        if (!document.fullscreenElement) return;

        const video = document.querySelector('video');
        if (!video) return;

        e.preventDefault();
        e.stopPropagation();

        const deltaY = -e.deltaY;
        const delta = Math.sign(deltaY) * 5;
        const currentTime = Date.now();

        if (currentTime - lastScrollTime > 500) currentDelta = 0;
        currentDelta += delta;
        lastScrollTime = currentTime;

        const targetContainer = document.fullscreenElement;

        if ((e.buttons & 2) !== 0) {
            video.volume = Math.max(0, Math.min(video.volume + (Math.sign(deltaY) * 0.05), 1));
            showHUD(`🔊 ${Math.round(video.volume * 100)}%`, targetContainer);
        } else {
            video.currentTime = Math.max(0, Math.min(video.currentTime + delta, video.duration));
            showHUD(`${currentDelta < 0 ? '⏪ -' : '⏩ +'}${Math.abs(currentDelta)}s`, targetContainer);
        }
    }, { passive: false, capture: true });

    // =================================================================================
    // SMART FULLSCREEN (Mouse 4) - HYBRID V11.5
    // =================================================================================
    if (allowMouse4) {
        window.addEventListener('pointerdown', e => {
            if (e.button !== 3) return;

            const targetElement = document.elementFromPoint(e.clientX, e.clientY);
            if (targetElement?.closest('.mbcontent, .h-thumb-video, .video-preview')) return;

            // Iframe Klick im Hauptfenster
            if (targetElement && targetElement.tagName === 'IFRAME') {
                e.preventDefault();
                e.stopPropagation();
                if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
                else targetElement.requestFullscreen().catch(err => console.error(err));
                return;
            }

            let video = targetElement?.closest('video') || targetElement?.parentElement?.querySelector('video') || targetElement?.closest('div, figure, .player, .video-wrapper')?.querySelector('video');

            if (!video && document.fullscreenElement) {
                video = document.fullscreenElement.tagName === 'VIDEO' ? document.fullscreenElement : document.fullscreenElement.querySelector('video');
            }

            if (!video) {
                const allVideos = Array.from(document.querySelectorAll('video'));
                if (allVideos.length > 0) video = allVideos.reduce((p, c) => (p.offsetWidth * p.offsetHeight > c.offsetWidth * c.offsetHeight) ? p : c);
            }

            if (!video || (video.offsetWidth > 0 && video.offsetWidth < 450)) return;

            e.stopPropagation();
            lastActiveFullscreenVideo = video;

            // ==========================================
            // 1️⃣ SPEZIELLE BEHANDLUNG FÜR PLYR-SEITEN (cyberfile.me)
            // ==========================================
            const isPlyrSite = location.href.includes('cyberfile.me');
            if (isPlyrSite && video) {
                if (document.fullscreenElement) {
                    const plyrContainer = video.closest('.plyr');
                    if (plyrContainer) {
                        const plyr = plyrContainer.plyr || plyrContainer.__plyr;
                        if (plyr?.fullscreen?.exit) {
                            plyr.fullscreen.exit();
                            return;
                        }
                    }
                    document.exitFullscreen().catch(() => {});
                    return;
                }

                const plyrContainer = video.closest('.plyr');
                if (plyrContainer) {
                    const plyr = plyrContainer.plyr || plyrContainer.__plyr;
                    if (plyr?.fullscreen?.enter) {
                        plyr.fullscreen.enter();
                        return;
                    }
                    if (plyr?.fullscreen?.toggle) {
                        plyr.fullscreen.toggle();
                        return;
                    }
                }
                video.requestFullscreen().catch(e => console.error(e));
                return;
            }

            // ==========================================
            // 2️⃣ SPEZIELLE BEHANDLUNG FÜR WRAPPER‑SEITEN (gofile.io, pixeldrain, ...)
            // ==========================================
            if (isWrapperSite && video) {
                if (document.fullscreenElement) {
                    document.exitFullscreen().catch(() => {});
                    return;
                }

                // Wrapper bevorzugen (wurde durch isWrapperSite beim ersten Fullscreen erzeugt)
                const wrapper = video.closest('.video-control-wrapper');
                const target = wrapper || video;

                target.requestFullscreen().catch(err => {
                    console.warn('Fallback: Video direkt in Fullscreen', err);
                    video.requestFullscreen().catch(e => console.error(e));
                });
                return;
            }

            // ==========================================
            // WENN BEREITS FULLSCREEN: Sauber beenden
            // ==========================================
            if (document.fullscreenElement) {
                const jwGlobal = typeof unsafeWindow !== 'undefined' ? unsafeWindow.jwplayer : window.jwplayer;
                if (typeof jwGlobal === "function") {
                    try { const jw = jwGlobal(); if (jw) { jw.setFullscreen(false); return; } } catch (err) {}
                }

                const videoJsPlayer = video.player || video.closest('.video-js, .vjs-player')?.player;
                if (videoJsPlayer && typeof videoJsPlayer.exitFullscreen === 'function') {
                    videoJsPlayer.exitFullscreen();
                } else {
                    document.exitFullscreen().catch(err => console.error(err));
                }
                return;
            }

            // ==========================================
            // PRIORITÄT 1: Bekannte APIs
            // ==========================================
            const tryKnownPlayerAPIs = (video, targetEl) => {
                const win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
                if (typeof win.jwplayer === 'function') {
                    try {
                        const playerEl = targetEl?.closest?.('.jwplayer');
                        const jw = playerEl ? win.jwplayer(playerEl.id) : win.jwplayer();
                        if (jw?.setFullscreen) { jw.setFullscreen(true); return true; }
                    } catch(e) {}
                }
                const vjsPlayer = video.player || video.closest?.('.video-js, .vjs-player')?.player;
                if (vjsPlayer) {
                    if (vjsPlayer.requestFullscreen) { vjsPlayer.requestFullscreen(); return true; }
                    if (vjsPlayer.enterFullScreen) { vjsPlayer.enterFullScreen(); return true; }
                }
                const plyrContainer = video.closest?.('.plyr');
                if (plyrContainer) {
                    const plyr = plyrContainer.plyr || plyrContainer.__plyr;
                    if (plyr?.fullscreen) { plyr.fullscreen.enter?.() || plyr.fullscreen.toggle?.(); return true; }
                }
                if (typeof win.fluidPlayer === 'function' || typeof win.fluidPlayerObject !== 'undefined') {
                    try { const fp = win.fluidPlayerObject || video.fluidPlayerInstance; if (fp?.fullScreen) { fp.fullScreen(); return true; } } catch(e) {}
                }
                if (video.webkitRequestFullscreen || video.mozRequestFullScreen) {
                    try { (video.requestFullscreen || video.webkitRequestFullscreen || video.mozRequestFullScreen).call(video); return true; } catch(e) {}
                }
            };

            // ==========================================
            // PRIORITÄT 2: Laser-Focused Container Search
            // ==========================================
            let playerContainer = video.closest('.plyr, .video-js, .vjs-player, .jwplayer, .fp-player, .kt-player, .html5-video-player, .fluid_video_wrapper, .fluid-player, .bitmovin-player, .shaka-player, .flowplayer, .vgplayer, .mejs-container, [data-player], [data-video-player], .video-wrapper, .video-container, .player-container, .player-wrapper, .media-player, .media-container');

            if (!playerContainer) {
                let current = video.parentElement;
                let depth = 0;
                while (current && current !== document.body && depth < 5) {
                    const cls = (current.className || '').toString().toLowerCase();
                    const id = (current.id || '').toString().toLowerCase();

                    const isPlayerClass = /(player|video[-_]?(wrap|container|box|holder|frame)|media[-_]?(wrap|container)|stream)/i.test(cls);
                    const isPlayerId = /(player|video)/i.test(id)

                    if (isPlayerClass || isPlayerId) {
                        const hasControls = current.querySelector('button, input[type="range"], [class*="control"], [class*="play"], [class*="progress"], [class*="volume"], [class*="seek"], [aria-label*="play"], [data-plyr], [class*="timeline"], [class*="toolbar"]');
                        if (hasControls) {
                            playerContainer = current;
                            break;
                        }
                    }
                    current = current.parentElement;
                    depth++;
                }
            }

            // ==========================================
            // PRIORITÄT 3: Smart Button Search
            // ==========================================
            let fsButton = null;
            if (playerContainer) {
                const possibleButtons = Array.from(playerContainer.querySelectorAll('button, a, div, span, [role="button"], i, svg'));

                fsButton = possibleButtons.find(el => {
                    const cls = (el.className || '').toString().toLowerCase();
                    const title = (el.title || '').toLowerCase();
                    const aria = (el.getAttribute('aria-label') || '').toLowerCase();
                    const data = (el.getAttribute('data-plyr') || '').toLowerCase();

                    const isMatch = (cls.includes('fullscreen') || cls.includes('full-screen') || cls.includes('fullscr') || cls.includes('expand') || cls.includes('size') ||
                                     title.includes('full') || title.includes('vollbild') || title.includes('expand') || title.includes('size') ||
                                     aria.includes('full') || aria.includes('vollbild') ||
                                     data.includes('fullscreen'));

                    const isExit = cls.includes('exit') || title.includes('exit') || cls.includes('compress') || cls.includes('shrink') || cls.includes('normal');

                    return isMatch && !isExit && (el.offsetWidth > 0 || el.offsetHeight > 0);
                });
            }

            // ==========================================
            // EXECUTION
            // ==========================================
            if (fsButton) {
                console.log("Smart Fullscreen: Klicke echten Fullscreen-Button.");
                fsButton.click();
            } else if (playerContainer) {
                console.log("Smart Fullscreen: Kein Button gefunden, mache UI-Container groß.");
                playerContainer.requestFullscreen().catch(err => {
                    video.requestFullscreen().catch(e => console.error(e));
                });
            } else {
                console.log("Smart Fullscreen: Kein echter Player-Container gefunden. Vergrößere nacktes Video.");
                video.requestFullscreen().catch(err => console.error(err));
            }

        }, { capture: true });
    }
})();