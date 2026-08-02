// ==UserScript==
// @name          +++ Scroll & Volume Control mit UI + Video Fullscreen M4 (Universal Edition - v11.74) +++
// @name:de       Ultimate Video UX
// @version       11.74
// @description   Scroll im Fullscreen springt im Video vor/zurück oder ändert Lautstärke. Universeller Auto-Scroll scrollt Videos beim Laden in den sichtbaren Bereich.
// @description:de   Intelligente Fullscreen-Steuerung mit Maus-4 Support, interaktivem Lautstärke/Seek-HUD und automatischem Video-Fokus. Die ultimative Lösung für eine reibungslose Video-Wiedergabe auf jeder Webseite.
// @author        Ich / Gemini Pro 3.1 / Claude / DeepSeek
// @match         *://*/*
// @icon          https://i.imgur.com/Jf2wKMr.png
// @grant         unsafeWindow
// ==/UserScript==
/* @inject-into  page */
/* @unwrap */
/* @all-frames   true */

// CHANGELOG 11.74:
// OPT: Globales 'wheel'-Event dynamisch an den Fullscreen-Status gekoppelt. Das Event
//      (mit passive: false) wird jetzt nur noch registriert, wenn der Vollbildmodus aktiv ist,
//      was Performance-Warnungen und Ruckler beim normalen Scrollen der Seite verhindert.
// OPT: MutationObserver für den Auto-Scroll auf Micro-Performance getrimmt. Ein neuer
//      Quick-Check prüft vorab, ob die neu eingefügten Nodes überhaupt Video-Elemente
//      enthalten könnten, bevor der 250ms-Debounce-Timer gestartet wird.
// REFACTOR: HUD-Styling von Inline-Styles (style.cssText) komplett in das globale
//           Stylesheet ausgelagert. Verbessert die Lesbarkeit und senkt den Rendering-Overhead.
// CHANGELOG 11.73:
// FIX: Blockiertes Mouse-4 Fullscreen-Toggle bei aktiven nativen HTML5 Video-Controls behoben.
//      Klicks auf die Timeline/Steuerungsleiste im User-Agent #shadow-root verschluckten
//      zuvor 'pointerdown'-Events und machten einen zusätzlichen Linksklick im Video nötig.
// OPT: Multi-Event-Handling (pointerdown, mousedown, mouseup) mit intelligentem
//      300ms Debounce-Schutz integriert, um Mouse-4-Eingaben trotz Shadow-DOM-Fokus abzufangen.
// FIX: Fokus-Bereinigung (.blur()) auf document.activeElement beim Verlassen des
//      Fullscreens erzwungen, damit die Media-Leiste nicht länger fälschlicherweise markiert bleibt.
// CHANGELOG 11.72b:
// OPT: requestAnimationFrame (Throttling) direkt in showHUD-Funktion integriert.
// CHANGELOG 11.72:
// FIX: HUD-Anzeige auf direkten Video-Tabs (z.B. pixeldrain.eu.cc) repariert.
// FIX: HUD-Anzeige auf direkten Video-Tabs repariert. Wo das Video ohne Wrapper geladen wird
//      Native <video>-Fullscreen-Aufrufe werden nun durch den Host-Wrapper
//      ersetzt, damit das Overlay sichtbar bleibt, inkl. angepasster Blacklist-Regel.
// CHANGELOG 11.71:
// FIX: Auto-Scroll bei Hintergrund-Tabs (Background Tabs) repariert (z.B. fileditchfiles.me).
//      Scroll-Vorgang pausiert via Page Visibility API (visibilitychange), bis der
//      Nutzer den Tab aktiv fokussiert. Verhindert ins Leere laufende Retries.
// OPT: Layout-Shift Korrektur hinzugefügt. Das Script lauscht nun auf 'loadedmetadata',
//      um nach plötzlichen Größenänderungen des Videos sauber nachzuscrollen.
// OPT: Retry-Schleife für dynamische Seiten von 10 auf 15 Versuche erhöht.
// CHANGELOG 11.70:
// REFACTOR: Globaler HTMLVideoElement.requestFullscreen Prototype-Patch entfernt.
//           Mouse-4 nutzt jetzt gezielte Fullscreen-Targets: Iframe, Player-Container,
//           Player-API oder temporären Fullscreen-Host.
// NEW: Temporärer .video-control-fullscreen-host ersetzt den alten permanenten Wrapper-Fallback.
//      Host wird beim Fullscreen-Exit automatisch zurückgebaut.
// FIX: HUD hängt jetzt strikt am aktiven document.fullscreenElement.
// FIX: Wheel-Steuerung nutzt das aktive Fullscreen-Video statt global document.querySelector('video').
// OPT: Auto-Scroll MutationObserver ist wieder aktiv, aber debounced.
// OPT: findBestVideo() cached den besten Treffer und filtert Preview-/Thumbnail-Videos früher.
// OPT: Context-Menu-Observer läuft nur noch während Fullscreen aktiv ist und ist enger scoped.
// CLEANUP: Site-Regeln für Mouse-4, Auto-Scroll und manuelle Scroll-Overrides zentralisiert.
// CHANGELOG 11.60:
// FIX: Pornone.com Videoseiten (/XYZ/XYZ2/XYZ3/?:#related[1-5])) – Mouse‑4 ignoriert jetzt Klicks
//      auf Vorschaubilder im .js‑related Container. Kein ungewollter Fullscreen mehr.
// CHANGELOG 11.55:
// FIX: .jw player CONTEXT MENU
// CHANGELOG 11.5:
// FIX: Cyberfile.me (Plyr) – Spezieller Handler verhindert Wrapper‑Kollision.
//      Fullscreen, HUD, Scroll & Volume funktionieren jetzt zuverlässig.
// CHANGELOG 11.4:
// FIX: Gofile.io Album‑Wechsel – Fullscreen funktioniert jetzt zuverlässig für jedes Video.
//      Der Maus‑4‑Handler nutzt gezielte Fullscreen‑Targets und überspringt die Button‑Suche.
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
        mouse4Exclude: [/*"pixeldrain.com", "pixeldrain.eu.cc", */"youtube.com", "youtu.be", "supjav.com", "javdoe.to", "fullporner.com", "hentaimama.io", "xvideos.com", "watchhentai", "oppai.stream", "streamtapeadblockuser"],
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
            { site: 'filester.', selector: '.w-full.max-w-4xl.mx-auto.px-4.py-10', offset: -235 },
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
    // Original Theme //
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

    // Test Theme //
    // function createHUD() {
    //     const hudDiv = document.createElement('div');
    //     hudDiv.id = 'video-control-hud';
    //     hudDiv.style.cssText = `
    //         position: absolute !important;
    //         top: 40px !important;
    //         left: 50% !important;
    //         transform: translateX(-50%) !important;
    //         background: rgba(28, 28, 30, 0.85) !important;
    //         color: rgb(102, 154, 234) !important;
    //         padding: 8px 16px !important;
    //         border-radius: 8px !important;
    //         border: 2px solid rgb(102, 154, 234) !important;
    //         font-size: 20px !important;
    //         font-weight: bold !important;
    //         z-index: 2147483647 !important;
    //         pointer-events: none !important;
    //         opacity: 0 !important;
    //         transition: opacity 0.12s -in-out !important;
    //         text-align: center !important;
    //         white-space: nowrap !important;
    //         font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif !important;
    //         box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3) !important;
    //     `;
    //     return hudDiv;
    // }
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

            const targetParent = document.fullscreenElement;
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
        if (plyr?.fullscreen?.exit) {
            plyr.fullscreen.exit();
            return;
        }

        const jw = getJwPlayer();
        if (jw?.setFullscreen) {
            jw.setFullscreen(false);
            return;
        }

        const videoJsPlayer = getVideoJsPlayer(video);
        if (videoJsPlayer?.exitFullscreen) {
            videoJsPlayer.exitFullscreen();
            return;
        }

        document.exitFullscreen().catch(err => console.error(err));
    }

    // =================================================================================
    // FULLSCREEN & CONTEXT MENU OBSERVER     // Context Menu entferner - aber NICHT auf pornone.com
    // =================================================================================
    const PLAYER_CONTEXT_MENU_SELECTOR = '.fluid_context_menu, #flvv_fluid_context_menu, .context_menu, .vjs-menu, .fluid_context_menu_container, .jwplayer .jw-rightclick';

    function removePlayerContextMenus(root) {
        const fullscreenRoot = document.fullscreenElement;
        if (!fullscreenRoot || !root || root.nodeType !== 1) return;

        const candidates = [];
        if (root.matches?.(PLAYER_CONTEXT_MENU_SELECTOR)) candidates.push(root);
        root.querySelectorAll?.(PLAYER_CONTEXT_MENU_SELECTOR).forEach(el => candidates.push(el));

        candidates.forEach(el => {
            if (fullscreenRoot.contains(el) || el.closest?.(`${STRONG_PLAYER_CONTAINER_SELECTOR}, ${GENERIC_PLAYER_CONTAINER_SELECTOR}`)) el.remove();
        });
    }

    let contextMenuObserver = null;
    let contextMenuObserverActive = false;

    if (!matchesSite('pornone.com')) {
        contextMenuObserver = new MutationObserver(mutations => {
            mutations.forEach(m => m.addedNodes.forEach(n => {
                removePlayerContextMenus(n);
            }));
        });
    }

    function startContextMenuObserver() {
        if (!contextMenuObserver || contextMenuObserverActive) return;
        const root = document.body || document.documentElement;
        if (!root) return;
        contextMenuObserver.observe(root, { childList: true, subtree: true });
        contextMenuObserverActive = true;
    }

    function stopContextMenuObserver() {
        if (!contextMenuObserver || !contextMenuObserverActive) return;
        contextMenuObserver.disconnect();
        contextMenuObserverActive = false;
    }

    function handleFullscreenChange() {
        if (document.fullscreenElement) {
            startContextMenuObserver();
            const fsEl = document.fullscreenElement;
            lastActiveFullscreenVideo = fsEl.tagName === 'VIDEO' ? fsEl : fsEl.querySelector('video');

            // NEU: Wheel-Event nur aktivieren, wenn Fullscreen an ist
            window.addEventListener('wheel', handleWheel, { passive: false, capture: true });
        } else {
            stopContextMenuObserver();

            // NEU: Wheel-Event wieder entfernen, wenn Fullscreen beendet wird
            window.removeEventListener('wheel', handleWheel, { capture: true });

            setTimeout(() => {
                restoreFullscreenHost();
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
    function handleWheel(e) {
        if (!document.fullscreenElement) return;

        const fsEl = document.fullscreenElement;
        const video = fsEl.tagName === 'VIDEO' ? fsEl : fsEl.querySelector('video') || lastActiveFullscreenVideo;
        if (!video) return;

        e.preventDefault();
        e.stopPropagation();

        const deltaY = -e.deltaY;
        const delta = Math.sign(deltaY) * 5;
        const currentTime = Date.now();

        // Wieder zurückgeändert auf deine alten Variablen:
        if (currentTime - lastScrollTime > SCROLL_RESET_MS) currentDelta = 0;
        currentDelta += delta;
        lastScrollTime = currentTime;

        const targetContainer = document.fullscreenElement;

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

            if (targetElement?.tagName === 'IFRAME') {
                e.preventDefault();
                e.stopPropagation();
                lastMouse4Time = now;
                enterFullscreenTarget(getFullscreenTarget(null, targetElement), null);
                return;
            }

            let video = targetElement?.closest('video') || targetElement?.parentElement?.querySelector('video') || targetElement?.closest('div, figure, .player, .video-wrapper')?.querySelector('video');

            if (!video) {
                video = findBestVideo();
            }

            if (!video || (video.offsetWidth > 0 && video.offsetWidth < MIN_VIDEO_WIDTH)) return;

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