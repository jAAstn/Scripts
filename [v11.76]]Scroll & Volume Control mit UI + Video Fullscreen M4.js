// ==UserScript==
// @name          +++ Scroll & Volume Control mit UI + Video Fullscreen M4 (Universal Edition - v11.76 +++
// @name:de       Ultimate Video UX
// @version       11.76
// @description   Scroll im Fullscreen springt im Video vor/zurück oder ändert Lautstärke. Open-Shadow-DOM- und iframe-fähige Fullscreen-/HUD-Steuerung.
// @description:de Intelligente Fullscreen-Steuerung mit Maus-4 Support, HUD, Open-Shadow-DOM-Erkennung und sicherer Cross-Origin-iframe-Kommunikation.
// @author        Ich / Gemini Pro 3.1 / Claude / DeepSeek
// @match         *://*/*
// @icon          https://i.imgur.com/Jf2wKMr.png
// @grant         unsafeWindow
// @inject-into   auto
// @run-at        document-start
// @all-frames     true
// ==/UserScript==
/* @inject-into page */
/* @unwrap */

(function () {
    'use strict';

    const VERSION = '11.76';
    const BRIDGE_NAME = 'm4-video-control-bridge-v1';
    const SCROLL_RESET_MS = 1000;
    // Mindestbreite für Videos (identisch zu Mouse-4 Logik)
    const MIN_VIDEO_WIDTH = 450;
    const SHADOW_STYLE_ID = 'm4-shadow-style';

    const state = {
        hud: null,
        nativeAttachShadowInstalled: false,
        hudTimeout: 0,
        hudPending: false,
        hudMessage: '',
        hudContainer: null,
        lastScrollTime: Date.now(),
        currentDelta: 0,
        lastActiveVideo: null,
        cachedBestVideo: null,
        fullscreenHost: null,
        activeFullscreenIframe: null,
        parentFullscreenActive: false,
        parentBridgeToken: null,
        iframeBridgeTokens: new WeakMap(),
        contextObserverRoots: new Set(),
        shadowRoots: new Set(),
        shadowHosts: new WeakMap(),
        fullscreenRoots: new Set(),
        shadowScanScheduled: false,
        autoScrollObserverTimer: 0,
        autoScrollDone: false,
        hasScrolledWhileVisible: false,
        siteSpecificScrollAction: null,
    };

    const inFrame = window.self !== window.top;

    // Preserve the narrow pornone.com compatibility guard from v11.75.
    if (location.href.includes('pornone.com')) {
        window.__PORNONE_FIX_ACTIVE = true;
        window.addEventListener('error', event => {
            if (event.filename?.includes('video-') && event.message?.includes('classList')) {
                event.preventDefault();
                event.stopPropagation();
            }
        }, true);
    }

    // Pixeldrain direct-file pages: wrap the <video> in a host container early
    // so the HUD overlay has a parent to attach to after native fullscreen starts.
    // The browser will still put the raw <video> into fullscreen when the user clicks
    // the native fullscreen button (because the browser controls target the video,
    // not the host). That's fine — we keep the exit/request cycle gone to preserve
    // the animation. The host container (now wrapping the video) survives because
    // the browser does NOT unwrap the host; it just fullscreens the <video> inside it.
    // When the host is in the video's ancestor chain, hudTargetFor() can find it.
    if (location.hostname === 'pixeldrain.eu.cc' && location.pathname.startsWith('/api/file/')) {
        const wrapPixeldrainVideo = (video) => {
            if (!video?.parentNode || video.parentElement?.classList.contains('video-control-fullscreen-host')) return;
            if (state.fullscreenHost?.host?.contains(video)) return;
            const host = createFullscreenHost(video);
            if (host) {
                host.style.width = '100vw';
                host.style.height = '100vh';
                host.style.maxWidth = '100vw';
                host.style.maxHeight = '100vh';
                host.style.position = 'fixed';
                host.style.inset = '0';
            }
            pixeldrainObserver?.disconnect();
        };
        const existing = document.querySelector('video');
        if (existing) wrapPixeldrainVideo(existing);
        document.addEventListener('DOMContentLoaded', () => {
            const video = document.querySelector('video');
            if (video && !state.fullscreenHost?.host?.contains(video)) wrapPixeldrainVideo(video);
        }, { once: true });
        const pixeldrainObserver = new MutationObserver((records) => {
            for (const record of records) {
                for (const node of record.addedNodes) {
                    if (node.nodeName === 'VIDEO') { wrapPixeldrainVideo(node); return; }
                    else if (node.nodeType === 1) {
                        const video = node.querySelector('video');
                        if (video) { wrapPixeldrainVideo(video); return; }
                    }
                }
            }
        });
        const root = document.body || document.documentElement;
        if (root) pixeldrainObserver.observe(root, { childList: true, subtree: true });
        else document.addEventListener('DOMContentLoaded', () => {
            pixeldrainObserver.observe(document.body, { childList: true, subtree: true });
        }, { once: true });
    }

    function matchesSite(site) {
        return location.hostname.includes(site) || location.href.includes(site);
    }

    const SITE_RULES = {
        mouse4Exclude: [
            'pixeldrain.com', 'pixeldrain.eu.cc', 'youtube.com', 'youtu.be', 'supjav.com', 'javdoe.to', 'fullporner.com',
            'hentaimama.io', 'xvideos.com', 'watchhentai', 'oppai.stream',
            'streamtapeadblockuser', 'cyberfile.me',
        ],
        autoScrollBlacklist: [
            'youtube.com', 'youtu.be', 'reddit.com', 'twitter.com', 'x.com',
            'instagram.com', 'tiktok.com', 'facebook.com', 'steamcommunity.com',
            'store.steampowered.com', 'gofile.io',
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

    const allowMouse4 = !SITE_RULES.mouse4Exclude.some(matchesSite);
    // =================================================================================
    // AUTO-SCROLL: Blacklist (universeller Scroll feuert NICHT auf diesen Seiten)
    // =================================================================================
    const isAutoScrollBlacklisted = SITE_RULES.autoScrollBlacklist.some(matchesSite);

    function safeCall(fn, fallback = null) {
        try { return fn(); } catch (e) { return fallback; }
    }

    function isTrustedParentMessage(event) {
        if (!inFrame || event.source !== window.parent) return false;
        const expectedOrigin = parentOriginForValidation();
        return expectedOrigin === '*' || event.origin === expectedOrigin;
    }

    function isElement(value) {
        return Boolean(value && value.nodeType === 1);
    }

    function isShadowRoot(value) {
        return Boolean(value && typeof ShadowRoot !== 'undefined' && value instanceof ShadowRoot);
    }

    function rootForNode(node) {
        const root = node?.getRootNode?.();
        return isShadowRoot(root) ? root : document;
    }

    // =================================================================================
    // GLOBAL / SHADOW-DOM CSS
    // =================================================================================

    const FULLSCREEN_CSS = `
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
            inset: 0 !important;
            overflow: hidden !important;
        }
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
            transform: none !important;
            display: block !important;
        }
        #video-control-hud {
            position: absolute !important;
            left: 50% !important;
            top: 40px !important;
            transform: translateX(-50%) !important;
            padding: 8px 16px !important;
            background: rgba(0, 0, 0, .85) !important;
            color: rgb(0, 255, 0) !important;
            border: 2px solid rgb(0, 255, 0) !important;
            border-radius: 8px !important;
            font: 700 20px/1.2 ui-sans-serif, system-ui, sans-serif !important;
            pointer-events: none !important;
            z-index: 2147483647 !important;
            transition: opacity 300ms ease !important;
            display: none;
            opacity: 0;
            white-space: nowrap !important;
        }
    `;

    function installStyle(root) {
        const parent = root === document ? (document.head || document.documentElement) : root;
        if (!parent || parent.querySelector?.(`#${SHADOW_STYLE_ID}`)) return;
        const style = document.createElement('style');
        style.id = SHADOW_STYLE_ID;
        style.textContent = FULLSCREEN_CSS;
        parent.appendChild(style);
    }

    installStyle(document);

    // =================================================================================
    // SHADOW DOM DISCOVERY
    // =================================================================================
    // We deliberately do not rewrite attachShadow() or change closed roots to open.
    // Open roots are discovered and observed without changing Web Component behavior.

    function registerShadowRoot(shadowRoot) {
        if (!isShadowRoot(shadowRoot) || state.shadowRoots.has(shadowRoot)) return;
        state.shadowRoots.add(shadowRoot);
        if (shadowRoot.host) state.shadowHosts.set(shadowRoot.host, shadowRoot);
        installStyle(shadowRoot);
        if (typeof shadowRoot.addEventListener === 'function') {
            shadowRoot.addEventListener('fullscreenchange', () => {
                handleFullscreenChange();
                notifyParentFullscreenState();
            });
            state.fullscreenRoots.add(shadowRoot);
        }
        observeShadowRoot(shadowRoot);
        scanShadowRoot(shadowRoot);
    }

    function installAttachShadowObserver() {
        if (state.nativeAttachShadowInstalled || !Element.prototype.attachShadow) return;
        const marker = '__m4_v1176_attachShadow__';
        if (Element.prototype[marker]) {
            state.nativeAttachShadowInstalled = true;
            return;
        }
        const nativeAttachShadow = Element.prototype.attachShadow;
        const wrappedAttachShadow = function (init) {
            const shadowRoot = nativeAttachShadow.call(this, init);
            registerShadowRoot(shadowRoot);
            return shadowRoot;
        };
        try {
            Object.defineProperty(wrappedAttachShadow, marker, { value: true });
            Object.defineProperty(Element.prototype, 'attachShadow', {
                configurable: true,
                enumerable: false,
                writable: true,
                value: wrappedAttachShadow,
            });
            state.nativeAttachShadowInstalled = true;
        } catch (error) {
            console.debug(`[M4 v${VERSION}] attachShadow observation unavailable`, error);
        }
    }

    function pruneShadowRoots() {
        state.shadowRoots.forEach(root => {
            if (!root?.host?.isConnected) state.shadowRoots.delete(root);
        });
    }

    function scanShadowRoot(root) {
        if (!root?.querySelectorAll) return;
        root.querySelectorAll('*').forEach(el => {
            if (el.shadowRoot) registerShadowRoot(el.shadowRoot);
        });
        state.cachedBestVideo = null;
    }

    function discoverShadowRoots(root = document) {
        if (!root?.querySelectorAll) return;
        if (root !== document && isShadowRoot(root)) registerShadowRoot(root);
        root.querySelectorAll('*').forEach(el => {
            if (el.shadowRoot) registerShadowRoot(el.shadowRoot);
        });
    }

    function discoverShadowRootsInNode(node) {
        if (!isElement(node)) return;
        if (node.shadowRoot) registerShadowRoot(node.shadowRoot);
        node.querySelectorAll?.('*').forEach(el => {
            if (el.shadowRoot) registerShadowRoot(el.shadowRoot);
        });
    }

    // Install before DOMContentLoaded so players creating open roots early are
    // observed without changing closed roots or their requested mode.
    installAttachShadowObserver();

    function observeShadowRoot(root) {
        if (root.__m4Observer) return;
        const observer = new MutationObserver(records => {
            records.forEach(record => record.addedNodes.forEach(discoverShadowRootsInNode));
            state.cachedBestVideo = null;
            pruneShadowRoots();
        });
        observer.observe(root, { childList: true, subtree: true });
        Object.defineProperty(root, '__m4Observer', { value: observer, configurable: true });
    }

    function allVideoElements() {
        pruneShadowRoots();
        const videos = new Set(document.querySelectorAll('video'));
        state.shadowRoots.forEach(root => {
            safeCall(() => root.querySelectorAll('video').forEach(video => videos.add(video)));
        });
        return Array.from(videos);
    }

    function composedParent(node) {
        if (!node) return null;
        if (node.parentElement) return node.parentElement;
        const root = node.getRootNode?.();
        return isShadowRoot(root) ? root.host : null;
    }

    function composedAncestors(node, maxDepth = 12) {
        const result = [];
        let current = node;
        let depth = 0;
        while (current && depth++ < maxDepth) {
            result.push(current);
            current = composedParent(current);
        }
        return result;
    }

    function safeMatches(element, selector) {
        return Boolean(isElement(element) && safeCall(() => element.matches(selector), false));
    }

    function closestComposed(node, selector) {
        return composedAncestors(node).find(el => safeMatches(el, selector)) || null;
    }

    function hasControls(container) {
        return Boolean(container?.querySelector?.(
            'button, input[type="range"], [class*="control"], [class*="play"], [class*="progress"], [class*="volume"], [class*="seek"], [aria-label*="play"], [data-plyr], [class*="timeline"], [class*="toolbar"]',
        ));
    }

    function isPreviewVideo(video) {
        if (!video?.matches) return false;
        if (video.matches('.preview-video, [class*="preview"], [class*="thumbnail"]')) return true;
        return Boolean(closestComposed(video, '.preview-container, .thumbnail-container'));
    }

    function findBestVideo() {
        if (state.cachedBestVideo?.isConnected && state.cachedBestVideo.offsetWidth >= MIN_VIDEO_WIDTH && !isPreviewVideo(state.cachedBestVideo)) {
            return state.cachedBestVideo;
        }

        const candidates = allVideoElements().filter(video =>
                                                     video.offsetWidth >= MIN_VIDEO_WIDTH && !isPreviewVideo(video),
                                                    );
        if (!candidates.length) return null;

        const prioritized = [
            '.video-js video', '.vjs-player video', '.plyr video', '.jwplayer video',
            '.fp-player video', '.kt-player video', '.html5-video-player video',
            '.fluid-player video', '.fluid_video_wrapper video', '[data-player] video',
            '[data-video-player] video', '.video-container video', '.video-wrapper video',
            '.player-container video', '.player-wrapper video', 'main > video', 'video',
        ];
        for (const selector of prioritized) {
            const found = candidates.find(video => closestComposed(video, selector.replace(/\s+video$/, '')) || video.matches(selector));
            if (found) {
                state.cachedBestVideo = found;
                return found;
            }
        }

        state.cachedBestVideo = candidates.reduce((best, video) =>
                                                  video.offsetWidth * video.offsetHeight > best.offsetWidth * best.offsetHeight ? video : best,
                                                 );
        return state.cachedBestVideo;
    }

    function currentFullscreenElement() {
        if (document.fullscreenElement) return document.fullscreenElement;
        for (const root of state.fullscreenRoots) {
            const element = safeCall(() => root.fullscreenElement, null);
            if (element) return element;
        }
        return null;
    }

    function activeVideoInFullscreen(fullscreenElement = currentFullscreenElement()) {
        if (!fullscreenElement) return state.lastActiveVideo;
        if (fullscreenElement.tagName === 'VIDEO') return fullscreenElement;
        const direct = fullscreenElement.querySelector?.('video');
        if (direct) return direct;
        const root = fullscreenElement.getRootNode?.();
        if (isShadowRoot(root)) {
            const local = root.querySelector('video');
            if (local) return local;
        }
        return state.lastActiveVideo;
    }

    function videoFromComposedPath(path) {
        const direct = path.find(node => node?.tagName === 'VIDEO');
        if (direct) return direct;
        for (const node of path) {
            if (isShadowRoot(node)) {
                const local = safeCall(() => Array.from(node.querySelectorAll('video')).find(video => video.offsetWidth > 0), null);
                if (local) return local;
            }
            if (isElement(node) && node.shadowRoot) {
                const local = safeCall(() => Array.from(node.shadowRoot.querySelectorAll('video')).find(video => video.offsetWidth > 0), null);
                if (local) return local;
            }
        }
        return null;
    }

    function videoNearTarget(target) {
        if (!target) return null;
        if (target.tagName === 'VIDEO') return target;
        for (const node of composedAncestors(target, 8)) {
            const local = node.querySelector?.('video');
            if (local) return local;
        }
        return null;
    }

    // =================================================================================
    // HUD
    // =================================================================================

    function createHUD() {
        const hud = document.createElement('div');
        hud.id = 'video-control-hud';
        hud.style.cssText = [
            'position:absolute', 'left:50%', 'top:40px', 'transform:translateX(-50%)',
            'padding:8px 16px', 'background:rgba(0,0,0,.85)', 'color:#00ff00',
            'border:2px solid #00ff00', 'border-radius:8px',
            'font:700 20px/1.2 ui-sans-serif,system-ui,sans-serif',
            'pointer-events:none', 'z-index:2147483647',
            'transition:opacity 300ms ease', 'display:none', 'opacity:0',
            'white-space:nowrap',
        ].join(';');
        return hud;
    }

    function hudTargetFor(fullscreenElement = currentFullscreenElement()) {
        if (state.fullscreenHost?.host?.isConnected) return state.fullscreenHost.host;
        if (fullscreenElement && fullscreenElement.tagName !== 'VIDEO' && fullscreenElement.tagName !== 'IFRAME') return fullscreenElement;
        // When the native <video> itself is fullscreen (e.g. Pixeldrain direct-file
        // pages), no DOM children can be appended to the video element. Fall back to
        // document.body with a fixed position — the HUD will render on top of the
        // fullscreen viewport.
        if (inFrame || fullscreenElement?.tagName === 'VIDEO') return document.body;
        return null;
    }

    function showHUD(message, container = hudTargetFor()) {
        if (!container) return;
        state.hudMessage = message;
        state.hudContainer = container;
        if (state.hudPending) return;
        state.hudPending = true;
        requestAnimationFrame(() => {
            state.hudPending = false;
            const target = state.hudContainer;
            if (!target?.isConnected) return;
            if (!state.hud) state.hud = createHUD();
            installStyle(rootForNode(target));
            if (state.hud.parentNode !== target) target.appendChild(state.hud);
            if (target === document.body) {
                state.hud.style.position = 'fixed';
                state.hud.style.top = '40px';
            } else {
                state.hud.style.position = 'absolute';
            }
            state.hud.textContent = state.hudMessage;
            state.hud.style.display = 'block';
            void state.hud.offsetWidth;
            state.hud.style.opacity = '1';
            clearTimeout(state.hudTimeout);
            state.hudTimeout = setTimeout(() => {
                if (!state.hud) return;
                state.hud.style.opacity = '0';
                setTimeout(() => { if (state.hud) state.hud.style.display = 'none'; }, 300);
                state.currentDelta = 0;
            }, SCROLL_RESET_MS);
        });
    }

    // =================================================================================
    // SCROLL / AUTO-SCROLL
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
            if (!el) return;
            const position = el.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top: position, behavior: 'smooth' });
        };
        state.siteSpecificScrollAction = performScroll;
        if (document.readyState === 'complete') setTimeout(performScroll, 500);
        else window.addEventListener('load', () => setTimeout(performScroll, 500), { once: true });
    }

    function universalAutoScroll() {
        if (isAutoScrollBlacklisted || state.siteSpecificScrollAction || state.autoScrollDone) return;
        const video = findBestVideo();
        if (!video || document.visibilityState !== 'visible') return;
        video.scrollIntoView({ behavior: 'smooth', block: 'center' });
        state.autoScrollDone = true;
        state.hasScrolledWhileVisible = true;
        video.addEventListener('loadedmetadata', () => {
            if (!state.siteSpecificScrollAction) video.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, { once: true });
        state.siteSpecificScrollAction = () => {
            const current = findBestVideo();
            if (current) current.scrollIntoView({ behavior: 'auto', block: 'center' });
        };
    }

    function waitForVideoAndScroll(retries = 0) {
        if (isAutoScrollBlacklisted || state.siteSpecificScrollAction || state.autoScrollDone) return;
        universalAutoScroll();
        if (!state.autoScrollDone && retries < 15) setTimeout(() => waitForVideoAndScroll(retries + 1), 500);
    }

    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && !state.hasScrolledWhileVisible) {
            state.autoScrollDone = false;
            waitForVideoAndScroll();
        }
    });

    const autoScrollObserver = new MutationObserver(mutations => {
        if (state.autoScrollDone || isAutoScrollBlacklisted || state.siteSpecificScrollAction) {
            autoScrollObserver.disconnect();
            return;
        }
        const hasPotentialVideo = mutations.some(m => Array.from(m.addedNodes).some(node =>
                                                                                    node.nodeName === 'VIDEO' || (node.nodeType === 1 && node.querySelector?.('video')),
                                                                                   ));
        if (!hasPotentialVideo) return;
        state.cachedBestVideo = null;
        clearTimeout(state.autoScrollObserverTimer);
        state.autoScrollObserverTimer = setTimeout(universalAutoScroll, 250);
    });

    // =================================================================================
    // FULLSCREEN TARGETS
    // =================================================================================

    const STRONG_PLAYER_CONTAINER_SELECTOR = '.plyr, .video-js, .vjs-player, .jwplayer, .fp-player, .kt-player, .html5-video-player, .fluid_video_wrapper, .fluid-player, .bitmovin-player, .shaka-player, .flowplayer, .vgplayer, .mejs-container, [data-player], [data-video-player]';
    const GENERIC_PLAYER_CONTAINER_SELECTOR = '.video-wrapper, .video-container, .player-container, .player-wrapper, .media-player, .media-container';

    function markFullscreenRoot(element) {
        if (element?.classList) {
            element.classList.add('video-control-fullscreen-root');
            installStyle(rootForNode(element));
        }
        return element;
    }

    function findPlayerContainer(video) {
        if (!video) return null;
        const strong = closestComposed(video, STRONG_PLAYER_CONTAINER_SELECTOR);
        if (strong) return markFullscreenRoot(strong);
        const generic = closestComposed(video, GENERIC_PLAYER_CONTAINER_SELECTOR);
        if (generic && hasControls(generic)) return markFullscreenRoot(generic);

        const ancestors = composedAncestors(video, 8);
        for (const current of ancestors) {
            if (!isElement(current) || current === document.body) continue;
            const cls = String(current.className || '').toLowerCase();
            const id = String(current.id || '').toLowerCase();
            const looksLikePlayer = /(player|video[-_]?(wrap|container|box|holder|frame)|media[-_]?(wrap|container)|stream)/i.test(cls) || /(player|video)/i.test(id);
            if (looksLikePlayer && hasControls(current)) return markFullscreenRoot(current);
        }
        return null;
    }

    function getPlyrInstance(video) {
        const container = closestComposed(video, '.plyr');
        return container?.plyr || container?.__plyr || null;
    }

    function getVideoJsPlayer(video) {
        const container = closestComposed(video, '.video-js, .vjs-player');
        return video?.player || container?.player || null;
    }

    function getJwPlayer() {
        const globalPlayer = typeof unsafeWindow !== 'undefined' ? unsafeWindow.jwplayer : window.jwplayer;
        if (typeof globalPlayer !== 'function') return null;
        return safeCall(() => globalPlayer());
    }

    function createFullscreenHost(video) {
        if (!video?.parentNode) return video;
        if (state.fullscreenHost?.host?.contains(video)) return state.fullscreenHost.host;
        restoreFullscreenHost();

        const originalParent = video.parentNode;
        const originalNextSibling = video.nextSibling;
        const placeholder = document.createComment('m4-fullscreen-placeholder');
        const host = document.createElement('div');
        host.className = 'video-control-fullscreen-host';
        host.style.cssText = [
            'position:relative', 'display:flex', 'align-items:center', 'justify-content:center',
            'width:100%', 'height:100%', 'max-width:100%', 'background:#000',
            'overflow:hidden', 'inset:0',
        ].join(';');
        installStyle(rootForNode(video));

        originalParent.insertBefore(placeholder, video);
        originalParent.insertBefore(host, placeholder);
        host.appendChild(video);
        state.fullscreenHost = { video, host, placeholder, originalParent, originalNextSibling };
        return host;
    }

    function restoreFullscreenHost() {
        const current = state.fullscreenHost;
        if (!current) return;
        const { video, host, placeholder, originalParent, originalNextSibling } = current;
        if (video && originalParent) {
            if (originalNextSibling?.parentNode === originalParent) originalParent.insertBefore(video, originalNextSibling);
            else if (placeholder?.parentNode === originalParent) originalParent.insertBefore(video, placeholder);
            else originalParent.appendChild(video);
        }
        placeholder?.remove();
        host?.remove();
        state.fullscreenHost = null;
    }

    function hasKnownPlayer(video) {
        const container = findPlayerContainer(video);
        return Boolean(
            getPlyrInstance(video) ||
            getVideoJsPlayer(video) ||
            container?.matches?.('.jwplayer, .fp-player, .kt-player, .fluid-player, .fluid_video_wrapper'),
        );
    }

    function getFullscreenTarget(video, targetElement) {
        if (targetElement?.tagName === 'IFRAME') return { type: 'iframe', element: targetElement };

        // Known player APIs come first. They preserve the player's own controls/state.
        const plyr = getPlyrInstance(video);
        if (plyr?.fullscreen?.enter || plyr?.fullscreen?.toggle) {
            installStyle(rootForNode(video));
            return { type: 'plyr', player: plyr };
        }
        const videoJs = getVideoJsPlayer(video);
        if (videoJs?.requestFullscreen) {
            installStyle(rootForNode(video));
            return { type: 'videojs', player: videoJs };
        }
        const jw = getJwPlayer();
        if (jw?.setFullscreen) {
            installStyle(rootForNode(video));
            return { type: 'jw', player: jw };
        }

        const container = findPlayerContainer(video);
        if (container) return { type: 'container', element: container };

        // Host is a targeted fallback, not a global native-video override.
        return { type: 'host', element: createFullscreenHost(video) };
    }

    function enterFullscreenTarget(target, video) {
        if (!target) return;
        try {
            if (target.type === 'plyr') {
                if (target.player.fullscreen.enter) target.player.fullscreen.enter();
                else target.player.fullscreen.toggle();
                return;
            }
            if (target.type === 'jw') { target.player.setFullscreen(true); return; }
            if (target.type === 'videojs') { target.player.requestFullscreen(); return; }
            const element = target.element || video;
            const request = element?.requestFullscreen;
            if (typeof request !== 'function') return;
            Promise.resolve(request.call(element)).catch(error => {
                // console.warn(`[M4 v${VERSION}] Fullscreen target failed`, error);
                if (target.type === 'host') restoreFullscreenHost();
            });
        } catch (error) {
            // console.warn(`[M4 v${VERSION}] Fullscreen request failed`, error);
            if (target.type === 'host') restoreFullscreenHost();
        }
    }

    function exitActiveFullscreen(video) {
        const plyr = getPlyrInstance(video);
        if (plyr?.fullscreen?.exit) { plyr.fullscreen.exit(); return; }
        const jw = getJwPlayer();
        if (jw?.setFullscreen) { jw.setFullscreen(false); return; }
        const videoJs = getVideoJsPlayer(video);
        if (videoJs?.exitFullscreen) { videoJs.exitFullscreen(); return; }
        if (currentFullscreenElement() && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    }

    // =================================================================================
    // CONTEXT MENUS / FULLSCREEN LIFECYCLE
    // =================================================================================

    const PLAYER_CONTEXT_MENU_SELECTOR = '.fluid_context_menu, #flvv_fluid_context_menu, .context_menu, .vjs-menu, .fluid_context_menu_container, .jwplayer .jw-rightclick';

    function removePlayerContextMenus(root) {
        const fullscreenRoot = currentFullscreenElement();
        if (!fullscreenRoot || !root?.querySelectorAll) return;
        const candidates = [];
        if (root.matches?.(PLAYER_CONTEXT_MENU_SELECTOR)) candidates.push(root);
        root.querySelectorAll(PLAYER_CONTEXT_MENU_SELECTOR).forEach(el => candidates.push(el));
        candidates.forEach(el => {
            if (fullscreenRoot.contains(el) || closestComposed(el, STRONG_PLAYER_CONTAINER_SELECTOR)) el.remove();
        });
    }

    const contextMenuObserver = matchesSite('pornone.com') ? null : new MutationObserver(records => {
        records.forEach(record => record.addedNodes.forEach(node => removePlayerContextMenus(node)));
    });

    function startContextMenuObserver() {
        if (!contextMenuObserver) return;
        const roots = [document, ...state.shadowRoots];
        roots.forEach(root => {
            if (state.contextObserverRoots.has(root) || !root?.querySelectorAll) return;
            contextMenuObserver.observe(root, { childList: true, subtree: true });
            state.contextObserverRoots.add(root);
        });
    }

    function stopContextMenuObserver() {
        if (!contextMenuObserver) return;
        contextMenuObserver.disconnect();
        state.contextObserverRoots.clear();
    }

    function handleFullscreenChange() {
        const fullscreenElement = currentFullscreenElement();
        if (fullscreenElement) {
            // Do not exit/re-enter a native video fullscreen here: the second
            // request would often lose transient user activation. Mouse-4
            // enters our host directly, while external/player-initiated native
            // fullscreen stays untouched to avoid breaking the player.
            startContextMenuObserver();
            state.lastActiveVideo = activeVideoInFullscreen(fullscreenElement) || state.lastActiveVideo;
            if (fullscreenElement.tagName === 'IFRAME') {
                state.activeFullscreenIframe = fullscreenElement;
                postToFrame(fullscreenElement, 'M4_PARENT_FULLSCREEN', { active: true });
            }
        } else {
            stopContextMenuObserver();
            // The Pixeldrain-specific handler was removed in v11.77.
            // The video is now wrapped in a host container early, so the
            // native fullscreen targets the host directly — no exit/request cycle.
            if (state.activeFullscreenIframe) {
                postToFrame(state.activeFullscreenIframe, 'M4_PARENT_FULLSCREEN', { active: false });
                state.activeFullscreenIframe = null;
            }
            setTimeout(() => {
                if (currentFullscreenElement()) return;
                restoreFullscreenHost();
                if (state.siteSpecificScrollAction) state.siteSpecificScrollAction();
                else state.lastActiveVideo?.scrollIntoView?.({ behavior: 'auto', block: 'center' });
            }, 100);
        }
    }

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);

    // =================================================================================
    // CROSS-ORIGIN IFRAME BRIDGE
    // =================================================================================
    // The parent never reads a foreign iframe's DOM. The same userscript runs in the
    // child frame via @all-frames, and the child performs local video/HUD operations.

    function bridgePayload(type, payload = {}, token = null) {
        return {
            channel: BRIDGE_NAME,
            type,
            payload: token ? { ...payload, _m4Token: token } : payload,
        };
    }

    function createBridgeToken() {
        return safeCall(() => {
            if (crypto?.randomUUID) return crypto.randomUUID();
            const bytes = new Uint32Array(4);
            crypto.getRandomValues(bytes);
            return Array.from(bytes).join('-');
        }, `${Date.now()}-${Math.random()}`);
    }

    function frameOrigin(frame) {
        return safeCall(() => {
            const origin = new URL(frame.src || '', location.href).origin;
            return origin === 'null' ? '*' : origin;
        }, '*');
    }

    function parentOrigin() {
        return safeCall(() => document.referrer ? new URL(document.referrer).origin : '*', '*');
    }

    function parentOriginForValidation() {
        return safeCall(() => document.referrer ? new URL(document.referrer).origin : '*', '*');
    }

    function knownIframeForSource(source) {
        return Array.from(document.querySelectorAll('iframe')).find(frame => frame.contentWindow === source) || null;
    }

    function postToParent(type, payload = {}) {
        if (!inFrame) return;
        try {
            window.parent.postMessage(bridgePayload(type, payload, state.parentBridgeToken), parentOrigin());
        } catch (e) { /* inaccessible parent */ }
    }

    function postToFrame(frame, type, payload = {}) {
        if (!frame?.contentWindow) return;
        const token = state.iframeBridgeTokens.get(frame) || createBridgeToken();
        state.iframeBridgeTokens.set(frame, token);
        try { frame.contentWindow.postMessage(bridgePayload(type, payload, token), frameOrigin(frame)); }
        catch (e) { /* inaccessible child */ }
    }

    function applyWheelAction(deltaY, buttons, targetContainer) {
        const video = activeVideoInFullscreen() || state.lastActiveVideo || findBestVideo();
        if (!video) return false;
        const direction = Math.sign(-Number(deltaY) || 0);
        if (!direction) return false;
        const delta = direction * 5;
        const now = Date.now();
        if (now - state.lastScrollTime > SCROLL_RESET_MS) state.currentDelta = 0;
        state.currentDelta += delta;
        state.lastScrollTime = now;

        if ((Number(buttons) & 2) !== 0) {
            video.volume = Math.max(0, Math.min(video.volume + direction * 0.05, 1));
            showHUD(`🔊 ${Math.round(video.volume * 100)}%`, targetContainer || hudTargetFor());
        } else {
            const maxTime = Number.isFinite(video.duration) ? video.duration : Number.MAX_SAFE_INTEGER;
            video.currentTime = Math.max(0, Math.min(video.currentTime + delta, maxTime));
            showHUD(`${state.currentDelta < 0 ? '⏪ -' : '⏩ +'}${Math.abs(state.currentDelta)}s`, targetContainer || hudTargetFor());
        }
        return true;
    }

    function handleBridgeMessage(event) {
        const message = event.data;
        if (!message || message.channel !== BRIDGE_NAME || typeof message.type !== 'string') return;

        if (inFrame) {
            if (!isTrustedParentMessage(event)) return;
            const receivedToken = message.payload?._m4Token;
            if (message.type === 'M4_PARENT_HELLO') {
                if (typeof receivedToken !== 'string' || !receivedToken) return;
                state.parentBridgeToken = receivedToken;
                return;
            }
            if (state.parentBridgeToken && receivedToken !== state.parentBridgeToken) return;
            if (!state.parentBridgeToken && typeof receivedToken !== 'string') return;
            if (message.type === 'M4_WHEEL') {
                if (!state.parentFullscreenActive) return;
                applyWheelAction(message.payload?.deltaY, message.payload?.buttons, document.body);
            } else if (message.type === 'M4_PARENT_FULLSCREEN') {
                state.parentBridgeToken = receivedToken;
                state.parentFullscreenActive = message.payload?.active === true;
                if (state.parentFullscreenActive) state.lastActiveVideo = findBestVideo() || state.lastActiveVideo;
            }
            return;
        }

        const frame = knownIframeForSource(event.source);
        if (!frame) return;
        const expectedOrigin = frameOrigin(frame);
        if (expectedOrigin !== '*' && event.origin !== expectedOrigin) return;
        if (message.type === 'M4_CHILD_HELLO') {
            postToFrame(frame, 'M4_PARENT_HELLO');
            return;
        }
        const expectedToken = state.iframeBridgeTokens.get(frame);
        const receivedToken = message.payload?._m4Token;
        if (!expectedToken || receivedToken !== expectedToken) return;
        if (message.type === 'M4_CHILD_FULLSCREEN') {
            state.lastActiveVideo = null;
        } else if (message.type === 'M4_CHILD_EXIT_FULLSCREEN') {
            if (document.fullscreenElement === frame && document.exitFullscreen) document.exitFullscreen().catch(() => {});
        }
    }

    window.addEventListener('message', handleBridgeMessage, false);

    function forwardWheelToFullscreenFrame(frame, event) {
        postToFrame(frame, 'M4_WHEEL', { deltaY: event.deltaY, buttons: event.buttons });
    }

    // =================================================================================
    // MOUSE WHEEL CONTROL
    // =================================================================================

    function handleWheel(event) {
        if (!currentFullscreenElement() && !(inFrame && state.parentFullscreenActive)) return;
        const fullscreenElement = currentFullscreenElement();
        if (fullscreenElement?.tagName === 'IFRAME') {
            event.preventDefault();
            event.stopPropagation();
            forwardWheelToFullscreenFrame(fullscreenElement, event);
            return;
        }
        const video = activeVideoInFullscreen(fullscreenElement);
        if (!video) return;
        event.preventDefault();
        event.stopPropagation();
        applyWheelAction(event.deltaY, event.buttons, hudTargetFor(fullscreenElement));
    }

    // =================================================================================
    // MOUSE 4 FULLSCREEN
    // =================================================================================

    if (allowMouse4) {
        let lastMouse4Time = 0;
        const handleMouse4 = event => {
            if (event.button !== 3) return;
            const now = Date.now();
            if (now - lastMouse4Time < 150) {
                event.preventDefault();
                event.stopPropagation();
                return;
            }

            const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
            const pathVideo = videoFromComposedPath(path);
            const targetElement = pathVideo
            || path.find(isElement)
            || document.elementFromPoint(event.clientX, event.clientY);
            const isPornoneVideoPage = /^https?:\/\/pornone\.com\/[^/]+\/[^/]+\/[^/]+\/?(?:#related[1-5])?$/.test(location.href);
            if (isPornoneVideoPage && targetElement?.closest?.('.js-related')) return;
            if (targetElement?.closest?.('.mbcontent, .h-thumb-video, .video-preview')) return;

            if (inFrame && state.parentFullscreenActive && !currentFullscreenElement()) {
                event.preventDefault();
                event.stopPropagation();
                lastMouse4Time = now;
                postToParent('M4_CHILD_EXIT_FULLSCREEN');
                return;
            }

            if (currentFullscreenElement()) {
                event.preventDefault();
                event.stopPropagation();
                lastMouse4Time = now;
                const active = activeVideoInFullscreen() || state.lastActiveVideo;
                // FIX: Wenn die Control-Leiste den Fokus hat, entfernen wir ihn (blur),
                // damit das Video nicht mehr markiert bleibt und Events wieder fließen.
                // Zuerst prüfen ob überhaupt ein aktives Element existiert, dann blur aufrufen.
                if (document.activeElement && document.activeElement.tagName !== 'BODY') {
                    if (typeof document.activeElement.blur === 'function') {
                        document.activeElement.blur();
                    }
                }
                exitActiveFullscreen(active);
                return;
            }

            if (targetElement?.tagName === 'IFRAME') {
                event.preventDefault();
                event.stopPropagation();
                lastMouse4Time = now;
                // This request stays in the parent event handler, preserving user activation.
                enterFullscreenTarget({ type: 'iframe', element: targetElement }, null);
                return;
            }

            let video = videoFromComposedPath(path) || videoNearTarget(targetElement);
            if (!video) video = findBestVideo();
            if (!video || (video.offsetWidth > 0 && video.offsetWidth < MIN_VIDEO_WIDTH)) return;

            event.preventDefault();
            event.stopPropagation();
            lastMouse4Time = now;
            state.lastActiveVideo = video;
            enterFullscreenTarget(getFullscreenTarget(video, targetElement), video);
        };
        window.addEventListener('pointerdown', handleMouse4, { capture: true, passive: false });
        window.addEventListener('mousedown', handleMouse4, { capture: true, passive: false });
    }

    // One capture-phase listener per document also covers a child iframe whose
    // parent is fullscreen; the bridge flag is checked inside handleWheel.
    window.addEventListener('wheel', handleWheel, { passive: false, capture: true });

    // Suppress only the native context menu over a fullscreen video, preserving normal
    // context menus elsewhere on the page.
    ['mousedown', 'pointerdown', 'contextmenu'].forEach(type => {
        document.addEventListener(type, event => {
            if (event.button !== 2 || !currentFullscreenElement()) return;
            const path = typeof event.composedPath === 'function' ? event.composedPath() : [];
            if (path.some(node => node?.tagName === 'VIDEO') || event.target?.closest?.('video')) {
                event.preventDefault();
                event.stopImmediatePropagation();
            }
        }, true);
    });

    // =================================================================================
    // INITIALIZATION
    // =================================================================================

    function initObservers() {
        installStyle(document);
        installAttachShadowObserver();
        discoverShadowRoots(document);
        const root = document.body || document.documentElement;
        if (root) {
            const observer = new MutationObserver(records => {
                records.forEach(record => record.addedNodes.forEach(discoverShadowRootsInNode));
                state.cachedBestVideo = null;
                pruneShadowRoots();
            });
            observer.observe(root, { childList: true, subtree: true });
        }
        SITE_RULES.manualScroll.forEach(rule => {
            if (matchesSite(rule.site) && !inFrame) createScrollHandler(rule.selector, rule.offset);
        });
        if (!inFrame && !isAutoScrollBlacklisted && !state.siteSpecificScrollAction) {
            if (document.readyState === 'complete') setTimeout(universalAutoScroll, 500);
            else window.addEventListener('load', () => setTimeout(universalAutoScroll, 500), { once: true });
            setTimeout(() => waitForVideoAndScroll(), 500);
            if (root) autoScrollObserver.observe(root, { childList: true, subtree: true });
        }
    }

    function notifyParentFullscreenState() {
        if (!inFrame) return;
        postToParent('M4_CHILD_FULLSCREEN', { active: Boolean(currentFullscreenElement()) });
    }

    function announceChildBridge() {
        if (inFrame) postToParent('M4_CHILD_HELLO');
    }

    document.addEventListener('fullscreenchange', notifyParentFullscreenState);

    announceChildBridge();
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            announceChildBridge();
            initObservers();
        }, { once: true });
    }
    else initObservers();

    console.info(`[M4 v${VERSION}] loaded`, { inFrame, shadowSupport: true, iframeBridge: true });
})();
