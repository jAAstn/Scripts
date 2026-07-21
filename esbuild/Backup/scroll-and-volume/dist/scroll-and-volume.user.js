// ==UserScript==
// @name          Scroll & Volume Control mit UI + Video Fullscreen M4 (v12 refactor)
// @name:de       Ultimate Video UX
// @version       12.0.0
// @description   Scroll im Fullscreen springt im Video vor/zurück oder ändert Lautstärke. Universeller Auto-Scroll scrollt Videos beim Laden in den sichtbaren Bereich.
// @description:de   Intelligente Fullscreen-Steuerung mit Maus-4 Support, interaktivem Lautstärke/Seek-HUD und automatischem Video-Fokus.
// @author        Ich / Gemini Pro 3.1 / Claude / DeepSeek
// @match         *://*/*
// @icon          https://i.imgur.com/Jf2wKMr.png
// @grant         unsafeWindow
// @run-at        document-start
// ==/UserScript==

(() => {

  var clamp = (n, min, max) => Math.max(min, Math.min(max, n));
  var isTopFrame = () => window === window.top;
  function matchesSite(site) {
    return location.hostname.includes(site) || location.href.includes(site);
  }
  var qa = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  function getPageGlobal(name) {
    try {
      const w = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
      return w[name];
    } catch {
      return void 0;
    }
  }
  function elHasPlayerHints(el) {
    const cls = (el?.className || "").toString().toLowerCase();
    const id = (el?.id || "").toString().toLowerCase();
    return /(player|video[-_]?(wrap|container|box|holder|frame)|media[-_]?(wrap|container)|stream)/i.test(cls) || /(player|video)/i.test(id);
  }

  var GLOBAL_CSS = `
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
.video-control-fullscreen-root:fullscreen video,
.video-control-fullscreen-root:-webkit-full-screen video,
.video-control-fullscreen-host:fullscreen video,
.video-control-fullscreen-host:-webkit-full-screen video,
video:fullscreen,
video:-webkit-full-screen {
    width: 100vw !important; height: 100vh !important;
    max-width: 100vw !important; max-height: 100vh !important;
    object-fit: contain !important;
    margin: 0 !important; padding: 0 !important;
    top: 0 !important; left: 0 !important;
    transform: none !important; display: block !important;
}
#video-control-hud {
    position: absolute !important;
    left: 50% !important; top: 40px !important;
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
  function injectGlobalStyles() {
    if (document.getElementById("video-control-global-style"))
      return;
    const s = document.createElement("style");
    s.id = "video-control-global-style";
    s.textContent = GLOBAL_CSS;
    (document.head || document.documentElement).appendChild(s);
  }

  var State = {

    autoScrollDone: false,
    hasScrolledWhileVisible: false,
    autoScrollObserverTimer: null,
    autoScrollObserver: null,

    siteSpecificScrollAction: null,


    cachedBestVideo: null,

    lastActiveFullscreenVideo: null,

    fullscreenHostState: null,


    hud: null,
    hudTimeout: null,

    currentDelta: 0,
    lastScrollTime: Date.now(),

    lastMouse4Time: 0,

    contextMenuObserver: null,
    contextMenuObserverActive: false
  };

  function setSiteSpecificScrollAction(selector, offset) {
    const performScroll = () => {
      const el = document.querySelector(selector);
      if (!el)
        return;
      const top = el.getBoundingClientRect().top + window.scrollY;
      const target = top - offset;
      window.scrollTo({ top: target, behavior: "smooth" });
    };
    State.siteSpecificScrollAction = performScroll;
    if (document.readyState === "complete")
      setTimeout(performScroll, 500);
    else
      window.addEventListener("load", () => setTimeout(performScroll, 500));
  }

  var SITE_RULES = {
    mouse4Exclude: [
      "youtube.com",
      "youtu.be",
      "supjav.com",
      "javdoe.to",
      "fullporner.com",
      "hentaimama.io",
      "xvideos.com",
      "watchhentai",
      "oppai.stream",
      "streamtapeadblockuser",
      "cyberfile.me"
    ],
    autoScrollBlacklist: [
      "youtube.com",
      "youtu.be",
      "reddit.com",
      "twitter.com",
      "x.com",
      "instagram.com",
      "tiktok.com",
      "facebook.com",
      "steamcommunity.com",
      "store.steampowered.com",
      "gofile.io"
    ],
    manualScroll: [
      { site: "eporner.", selector: "video", offset: 40 },
      { site: "bunkr.", selector: "video, img.relative.z-20", offset: 66.5 },
      { site: "hqporner.com", selector: "video", offset: -500 },
      { site: "porntrex.com", selector: "img", offset: -50 },
      { site: "filester.", selector: ".w-full.max-w-4xl.mx-auto.px-4.py-10", offset: -235 }
    ]
  };
  var allowMouse4 = !SITE_RULES.mouse4Exclude.some(matchesSite);
  var isAutoScrollBlacklisted = SITE_RULES.autoScrollBlacklist.some(matchesSite);
  function applyManualScrollRules() {
    SITE_RULES.manualScroll.forEach((rule) => {
      if (matchesSite(rule.site)) {
        setSiteSpecificScrollAction(rule.selector, rule.offset);
      }
    });
  }

  function initPornoneFix() {
    if (!matchesSite("pornone.com"))
      return;
    window.addEventListener("error", (e) => {
      if (e.filename?.includes("video-") && e.message?.includes("classList")) {
        e.preventDefault();
        e.stopPropagation();
        console.warn("[Scroll.js] Unterdrückter pornone classList-Fehler:", e.message);
      }
    }, true);
  }

  var SCROLL_RESET_MS = 1e3;
  var MIN_VIDEO_WIDTH = 450;

  var videoSelectors = [
    ".video-js video",
    ".vjs-player video",
    ".plyr video",
    ".jwplayer video",
    ".fp-player video",
    ".kt-player video",
    ".html5-video-player video",
    ".fluid-player video",
    ".fluid_video_wrapper video",
    ".bitmovin-player video",
    ".shaka-player video",
    ".flowplayer video",
    ".vgplayer video",
    ".mejs-container video",
    "[data-player] video",
    "[data-video-player] video",
    ".video-container video",
    ".video-wrapper video",
    ".player-container video",
    ".player-wrapper video",
    ".media-player video",
    ".media-container video",
    "main > video",
    'video:not(.preview-video):not([class*="preview"])',
    "video"
  ];
  function isPreviewVideo(video) {
    return !!video?.matches && (video.matches('.preview-video, [class*="preview"], [class*="thumbnail"]') || video.parentElement?.matches?.(".preview-container, .thumbnail-container"));
  }
  function findBestVideo() {
    const cached = State.cachedBestVideo;
    if (cached?.isConnected && cached.offsetWidth >= MIN_VIDEO_WIDTH && !isPreviewVideo(cached) && cached.offsetParent !== null) {
      return cached;
    }
    const all = qa("video");
    if (all.length === 0)
      return null;
    for (const sel of videoSelectors) {
      const el = document.querySelector(sel);
      if (el?.tagName === "VIDEO" && el.offsetWidth >= MIN_VIDEO_WIDTH && !isPreviewVideo(el)) {
        State.cachedBestVideo = el;
        return el;
      }
    }
    const candidates = all.filter((v) => v.offsetWidth >= MIN_VIDEO_WIDTH && !isPreviewVideo(v));
    if (candidates.length === 0)
      return null;
    State.cachedBestVideo = candidates.reduce(
      (best, v) => v.offsetWidth * v.offsetHeight > best.offsetWidth * best.offsetHeight ? v : best
    );
    return State.cachedBestVideo;
  }
  function invalidateVideoCache() {
    State.cachedBestVideo = null;
  }

  function initAutoScroll() {
    if (isAutoScrollBlacklisted)
      return;
    startUniversalAutoScroll();
  }
  function startUniversalAutoScroll() {
    const tick = () => {
      if (document.readyState === "complete") {
        setTimeout(universalAutoScroll, 500);
      } else {
        window.addEventListener("load", () => setTimeout(universalAutoScroll, 500));
      }
    };
    tick();
    setTimeout(() => waitForVideoAndScroll(0), 500);
    setupObserver();
  }
  function universalAutoScroll() {
    if (isAutoScrollBlacklisted || State.siteSpecificScrollAction || State.autoScrollDone)
      return;
    const video = findBestVideo();
    if (!video)
      return;
    if (document.visibilityState !== "visible")
      return;
    video.scrollIntoView({ behavior: "smooth", block: "center" });
    State.autoScrollDone = true;
    State.hasScrolledWhileVisible = true;
    State.autoScrollObserver?.disconnect();
    video.addEventListener("loadedmetadata", () => {
      if (!State.siteSpecificScrollAction) {
        video.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }, { once: true });
    State.siteSpecificScrollAction = () => {
      const v = findBestVideo();
      if (v)
        v.scrollIntoView({ behavior: "auto", block: "center" });
    };
  }
  function waitForVideoAndScroll(retries = 0) {
    if (isAutoScrollBlacklisted || State.siteSpecificScrollAction || State.autoScrollDone)
      return;
    universalAutoScroll();
    if (!State.autoScrollDone && retries < 15) {
      setTimeout(() => waitForVideoAndScroll(retries + 1), 500);
    }
  }
  function setupObserver() {
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && !State.hasScrolledWhileVisible) {
        State.autoScrollDone = false;
        waitForVideoAndScroll(0);
      }
    });
    State.autoScrollObserver = new MutationObserver((mutations) => {
      if (State.autoScrollDone || isAutoScrollBlacklisted || State.siteSpecificScrollAction) {
        State.autoScrollObserver?.disconnect();
        return;
      }
      const hasPotentialVideo = mutations.some(
        (m) => Array.from(m.addedNodes).some(
          (n) => n.nodeName === "VIDEO" || n.nodeType === 1 && n.querySelector("video")
        )
      );
      if (!hasPotentialVideo)
        return;
      invalidateVideoCache();
      clearTimeout(State.autoScrollObserverTimer);
      State.autoScrollObserverTimer = setTimeout(universalAutoScroll, 250);
    });
    const start = () => {
      const root = document.body || document.documentElement;
      if (root)
        State.autoScrollObserver.observe(root, { childList: true, subtree: true });
      else
        document.addEventListener("DOMContentLoaded", start, { once: true });
    };
    start();
  }

  function createFullscreenHost(video) {
    if (!video?.parentNode)
      return video;
    if (State.fullscreenHostState?.host?.contains(video))
      return State.fullscreenHostState.host;
    restoreFullscreenHost();
    const placeholder = document.createComment("video-control-fullscreen-placeholder");
    const originalParent = video.parentNode;
    const originalNextSibling = video.nextSibling;
    const host = document.createElement("div");
    host.className = "video-control-fullscreen-host";
    const w = video.offsetWidth > 0 ? video.offsetWidth + "px" : "100%";
    const h = video.offsetHeight > 0 ? video.offsetHeight + "px" : "100%";
    host.style.cssText = `
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: ${w}; height: ${h};
        max-width: 100%;
        background: #000;
        overflow: hidden;
    `;
    originalParent.insertBefore(placeholder, originalNextSibling);
    originalParent.insertBefore(host, placeholder);
    host.appendChild(video);
    State.fullscreenHostState = { video, host, placeholder, originalParent, originalNextSibling };
    return host;
  }
  function restoreFullscreenHost() {
    const s = State.fullscreenHostState;
    if (!s)
      return;
    const { video, host, placeholder, originalParent, originalNextSibling } = s;
    if (video && originalParent) {
      if (originalNextSibling && originalNextSibling.parentNode === originalParent) {
        originalParent.insertBefore(video, originalNextSibling);
      } else if (placeholder?.parentNode === originalParent) {
        originalParent.insertBefore(video, placeholder);
      } else {
        originalParent.appendChild(video);
      }
    }
    placeholder?.parentNode?.removeChild(placeholder);
    host?.parentNode?.removeChild(host);
    State.fullscreenHostState = null;
  }

  var STRONG_PLAYER_CONTAINER_SELECTOR = ".plyr, .video-js, .vjs-player, .jwplayer, .fp-player, .kt-player, .html5-video-player, .fluid_video_wrapper, .fluid-player, .bitmovin-player, .shaka-player, .flowplayer, .vgplayer, .mejs-container, [data-player], [data-video-player]";
  var GENERIC_PLAYER_CONTAINER_SELECTOR = ".video-wrapper, .video-container, .player-container, .player-wrapper, .media-player, .media-container";
  var PLAYER_CONTROL_SELECTOR = 'button, input[type="range"], [class*="control"], [class*="play"], [class*="progress"], [class*="volume"], [class*="seek"], [aria-label*="play"], [data-plyr], [class*="timeline"], [class*="toolbar"]';
  var PLAYER_CONTEXT_MENU_SELECTOR = ".fluid_context_menu, #flvv_fluid_context_menu, .context_menu, .vjs-menu, .fluid_context_menu_container, .jwplayer .jw-rightclick";

  function initFullscreenHandlers({ onEnterFullscreen, onExitFullscreen }) {
    document.addEventListener("fullscreenchange", () => {
      const fsEl = document.fullscreenElement;
      if (fsEl && fsEl.tagName === "VIDEO" && (!fsEl.parentElement || !fsEl.parentElement.classList.contains("video-control-fullscreen-host"))) {
        document.exitFullscreen().then(() => {
          const host = createFullscreenHost(fsEl);
          host?.requestFullscreen();
        }).catch((err) => console.warn("[Scroll.js] Native Fullscreen Override Fehler:", err));
      }
    });
    const onFsChange = () => {
      if (document.fullscreenElement) {
        startContextMenuObserver();
        const fsEl = document.fullscreenElement;
        State.lastActiveFullscreenVideo = fsEl.tagName === "VIDEO" ? fsEl : fsEl.querySelector("video");
        onEnterFullscreen?.();
      } else {
        stopContextMenuObserver();
        onExitFullscreen?.();
        setTimeout(() => {
          restoreFullscreenHost();
          State.siteSpecificScrollAction?.();
          State.lastActiveFullscreenVideo?.scrollIntoView({
            behavior: "auto",
            block: "center"
          });
        }, 100);
      }
    };
    document.addEventListener("fullscreenchange", onFsChange);
    document.addEventListener("webkitfullscreenchange", onFsChange);
    ["mousedown", "pointerdown", "contextmenu"].forEach((type) => {
      document.addEventListener(type, (e) => {
        if (e.button !== 2 || !document.fullscreenElement)
          return;
        if (e.target instanceof HTMLVideoElement || e.target.closest?.("video")) {
          e.preventDefault();
          e.stopImmediatePropagation();
        }
      }, true);
    });
  }
  function removePlayerContextMenus(root) {
    const fsRoot = document.fullscreenElement;
    if (!fsRoot || !root || root.nodeType !== 1)
      return;
    const candidates = [];
    if (root.matches?.(PLAYER_CONTEXT_MENU_SELECTOR))
      candidates.push(root);
    root.querySelectorAll?.(PLAYER_CONTEXT_MENU_SELECTOR).forEach((el) => candidates.push(el));
    candidates.forEach((el) => {
      if (fsRoot.contains(el) || el.closest?.(`${STRONG_PLAYER_CONTAINER_SELECTOR}, ${GENERIC_PLAYER_CONTAINER_SELECTOR}`)) {
        el.remove();
      }
    });
  }
  function startContextMenuObserver() {
    if (!State.contextMenuObserver) {
      if (matchesSite("pornone.com"))
        return;
      State.contextMenuObserver = new MutationObserver((mutations) => {
        mutations.forEach(
          (m) => m.addedNodes.forEach((n) => removePlayerContextMenus(n))
        );
      });
    }
    if (State.contextMenuObserverActive)
      return;
    const root = document.body || document.documentElement;
    if (!root)
      return;
    State.contextMenuObserver.observe(root, { childList: true, subtree: true });
    State.contextMenuObserverActive = true;
  }
  function stopContextMenuObserver() {
    if (!State.contextMenuObserver || !State.contextMenuObserverActive)
      return;
    State.contextMenuObserver.disconnect();
    State.contextMenuObserverActive = false;
  }

  function markFullscreenRoot(el) {
    if (el?.classList)
      el.classList.add("video-control-fullscreen-root");
    return el;
  }
  function findPlayerContainer(video) {
    if (!video)
      return null;
    let p = video.closest(STRONG_PLAYER_CONTAINER_SELECTOR);
    if (p)
      return markFullscreenRoot(p);
    p = video.closest(GENERIC_PLAYER_CONTAINER_SELECTOR);
    if (p?.querySelector(PLAYER_CONTROL_SELECTOR))
      return markFullscreenRoot(p);
    let current = video.parentElement;
    let depth = 0;
    while (current && current !== document.body && depth < 5) {
      if (elHasPlayerHints(current) && current.querySelector(PLAYER_CONTROL_SELECTOR)) {
        return markFullscreenRoot(current);
      }
      current = current.parentElement;
      depth++;
    }
    return null;
  }

  function getPlyrInstance(video) {
    const c = video?.closest(".plyr");
    return c?.plyr || c?.__plyr || null;
  }

  function getJwPlayer() {
    const jw = getPageGlobal("jwplayer");
    if (typeof jw !== "function")
      return null;
    try {
      return jw();
    } catch {
      return null;
    }
  }

  function getVideoJsPlayer(video) {
    return video?.player || video?.closest(".video-js, .vjs-player")?.player || null;
  }

  function getFullscreenTarget(video, targetElement) {
    if (targetElement?.tagName === "IFRAME") {
      return { type: "iframe", element: targetElement };
    }
    const c = findPlayerContainer(video);
    if (c)
      return { type: "container", element: c };
    const plyr = getPlyrInstance(video);
    if (plyr?.fullscreen?.enter || plyr?.fullscreen?.toggle) {
      return { type: "plyr", player: plyr };
    }
    const jw = getJwPlayer();
    if (jw?.setFullscreen)
      return { type: "jw", player: jw };
    const vjs = getVideoJsPlayer(video);
    if (vjs?.requestFullscreen)
      return { type: "videojs", player: vjs };
    return { type: "host", element: createFullscreenHost(video) };
  }
  function enterFullscreenTarget(target, video) {
    if (!target)
      return;
    switch (target.type) {
      case "plyr":
        target.player.fullscreen.enter?.() ?? target.player.fullscreen.toggle?.();
        return;
      case "jw":
        target.player.setFullscreen(true);
        return;
      case "videojs":
        target.player.requestFullscreen();
        return;
    }
    (target.element || video)?.requestFullscreen?.().catch((err) => {
      console.warn("[Scroll.js] Fullscreen target failed, fallback to video", err);
      video?.requestFullscreen?.().catch((e) => console.error(e));
    });
  }
  function exitActiveFullscreen(video) {
    const plyr = getPlyrInstance(video);
    plyr?.fullscreen?.exit?.();
    if (plyr?.fullscreen?.exit)
      return;
    const jw = getJwPlayer();
    jw?.setFullscreen?.(false);
    if (jw?.setFullscreen)
      return;
    const vjs = getVideoJsPlayer(video);
    vjs?.exitFullscreen?.();
    if (vjs?.exitFullscreen)
      return;
    document.exitFullscreen().catch((err) => console.error(err));
  }

  var PORNONE_VIDEO_RE = /^https?:\/\/pornone\.com\/[^/]+\/[^/]+\/[^/]+\/?(?:#related[1-5])?$/;
  function initMouse4() {
    if (!allowMouse4)
      return;
    const handler = (e) => onMouse4(e);
    window.addEventListener("pointerdown", handler, { capture: true, passive: false });
    window.addEventListener("mousedown", handler, { capture: true, passive: false });
  }
  function onMouse4(e) {
    if (e.button !== 3)
      return;
    const now = Date.now();
    if (now - State.lastMouse4Time < 150) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }
    const target = document.elementFromPoint(e.clientX, e.clientY);
    if (PORNONE_VIDEO_RE.test(location.href) && target?.closest(".js-related"))
      return;
    if (target?.closest(".mbcontent, .h-thumb-video, .video-preview"))
      return;
    if (document.fullscreenElement) {
      e.preventDefault();
      e.stopPropagation();
      State.lastMouse4Time = now;
      const active = document.fullscreenElement.tagName === "VIDEO" ? document.fullscreenElement : document.fullscreenElement.querySelector("video") || State.lastActiveFullscreenVideo;
      if (document.activeElement && document.activeElement.tagName !== "BODY") {
        document.activeElement.blur?.();
      }
      exitActiveFullscreen(active);
      return;
    }
    if (target?.tagName === "IFRAME") {
      e.preventDefault();
      e.stopPropagation();
      State.lastMouse4Time = now;
      enterFullscreenTarget(getFullscreenTarget(null, target), null);
      return;
    }
    let video = target?.closest("video") || target?.parentElement?.querySelector("video") || target?.closest("div, figure, .player, .video-wrapper")?.querySelector("video");
    if (!video)
      video = findBestVideo();
    if (!video || video.offsetWidth > 0 && video.offsetWidth < MIN_VIDEO_WIDTH)
      return;
    e.preventDefault();
    e.stopPropagation();
    State.lastMouse4Time = now;
    State.lastActiveFullscreenVideo = video;
    enterFullscreenTarget(getFullscreenTarget(video, target), video);
  }

  var hudState = { pending: false, message: "", container: null };
  function createHUD() {
    const d = document.createElement("div");
    d.id = "video-control-hud";
    return d;
  }
  function showHUD(message, container) {
    if (!container)
      return;
    hudState.message = message;
    hudState.container = container;
    if (hudState.pending)
      return;
    hudState.pending = true;
    requestAnimationFrame(() => {
      hudState.pending = false;
      if (!State.hud)
        State.hud = createHUD();
      const target = document.fullscreenElement;
      if (!target || hudState.container !== target)
        return;
      if (State.hud.parentElement !== target)
        target.appendChild(State.hud);
      State.hud.textContent = hudState.message;
      State.hud.style.display = "block";
      void State.hud.offsetWidth;
      State.hud.style.opacity = "1";
      clearTimeout(State.hudTimeout);
      State.hudTimeout = setTimeout(() => {
        State.hud.style.opacity = "0";
        setTimeout(() => {
          if (State.hud)
            State.hud.style.display = "none";
        }, 300);
        State.currentDelta = 0;
      }, SCROLL_RESET_MS);
    });
  }

  function attachWheelListener() {
    window.addEventListener("wheel", handleWheel, { passive: false, capture: true });
  }
  function detachWheelListener() {
    window.removeEventListener("wheel", handleWheel, { capture: true });
  }
  function handleWheel(e) {
    if (!document.fullscreenElement)
      return;
    const fsEl = document.fullscreenElement;
    const video = fsEl.tagName === "VIDEO" ? fsEl : fsEl.querySelector("video") || State.lastActiveFullscreenVideo;
    if (!video)
      return;
    e.preventDefault();
    e.stopPropagation();
    const deltaY = -e.deltaY;
    const sign = Math.sign(deltaY);
    const now = Date.now();
    if (now - State.lastScrollTime > SCROLL_RESET_MS)
      State.currentDelta = 0;
    State.currentDelta += sign * 5;
    State.lastScrollTime = now;
    const targetContainer = document.fullscreenElement;
    if ((e.buttons & 2) !== 0) {
      video.volume = clamp(video.volume + sign * 0.05, 0, 1);
      showHUD(`🔊 ${Math.round(video.volume * 100)}%`, targetContainer);
    } else {
      const max = Number.isFinite(video.duration) ? video.duration : Number.MAX_SAFE_INTEGER;
      video.currentTime = clamp(video.currentTime + sign * 5, 0, max);
      showHUD(
        `${State.currentDelta < 0 ? "⏪ -" : "⏩ +"}${Math.abs(State.currentDelta)}s`,
        targetContainer
      );
    }
  }

  if (isTopFrame()) {
    injectGlobalStyles();
    initPornoneFix();
    applyManualScrollRules();
    initAutoScroll();
    initFullscreenHandlers({
      onEnterFullscreen: attachWheelListener,
      onExitFullscreen: detachWheelListener
    });
    initMouse4();
  }
})();
