// ==UserScript==
// @name         SimpCity Media Assistant & Downloader
// @namespace    https://tampermonkey.net/
// @version      19.2.66
// @author       John Smittyy
// @description  Enhances SimpCity threads with media preloading, a fullscreen gallery, zoom, video controls, and batch downloads
// @match        https://simpcity.cr/*
// @match        https://turbo.cr/*
// @match        https://*.turbo.cr/*
// @match        https://turbo.co/*
// @match        https://*.turbo.co/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_listValues
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @grant        GM_download
// @connect      goonbox.cr
// @connect      simp6.cuckcapital.cr
// @connect      simp1.cuckcapital.cr
// @connect      api.redgifs.com
// @connect      redgifs.com
// @connect      www.redgifs.com
// @connect      turbo.cr
// @connect      turbo.co
// @connect      *.turbo.co
// @connect      cdn.turbo.cr
// @connect      bunkr.cr
// @connect      bunkr.ph
// @connect      bunkr.ac
// @connect      *.bunkr.ac
// @connect      bunkr.black
// @connect      *.bunkr.black
// @connect      *.bunkr.cr
// @connect      glb-apisign.cdn.cr
// @connect      *.cdn.cr
// @connect      *.turbocdn.st
// @connect      api.cyberdrop.cr
// @connect      cdn10.bunkr.ru
// @connect      bunkr.pk
// @connect      bunkr.ws
// @connect      cyberdrop.cr
// @connect      dl100.turbocdn.st
// @connect      simp4.cuckcapital.cr
// @connect      simp2.cuckcapital.cr
// @connect      simp3.cuckcapital.cr
// @connect      simp5.cuckcapital.cr
// @connect      media3.giphy.com
// @connect      i-cheese.bunkr.ru
// @connect      images2.imgbox.com
// @connect      greasyfork.org
// @connect      pixhost.cc
// @connect      *.pixhost.cc
// @connect      pixhost.to
// @connect      *.pixhost.to
// @connect      pixho.st
// @connect      *.pixho.st
// @connect      static.scdn.st
// @connect      *
// @run-at       document-start
// @license      MIT
// ==/UserScript==

(() => {
  // src/core/constants.js
  var A = "SimpCity Media Assistant";
  var SCRIPT_VERSION = "19.2.66";
  var DS = 5;
  var SI = 16;
  var PW = 360;
  var PT = 120;
  var PL = 14;
  var IW = 285;
  var IT = 14;
  var IL = 14;
  var TW = 12e3;
  var PRELOAD_WORKERS = 12;

  // src/core/util.js
  var $ = (s, root = document) => root.querySelector(s);
  var $$ = (s, root = document) => [...root.querySelectorAll(s)];
  var clamp = (v, min, max) => Math.min(Math.max(v, min), max);
  var num = (v) => {
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : 0;
  };
  var isThreadPage = () => /^\/threads\//i.test(location.pathname) && !/^\/watched\/threads(?:\/|$)/i.test(location.pathname);
  var viewportWidth = () => Math.max(230, innerWidth - 28);
  var viewportHeight = () => Math.max(150, innerHeight - 28);

  // src/core/prefs.js
  var PANEL_STORAGE_KEY = "panel_sc-controls";
  var PANEL_LOCAL_STORAGE_KEY = "scma_panel_sc-controls_v1";
  var readSavedPanel = () => {
    let gmState = null;
    let localState = null;
    try {
      const value = GM_getValue(PANEL_STORAGE_KEY, null);
      if (value && typeof value === "object" && !Array.isArray(value)) gmState = value;
    } catch {
    }
    try {
      const raw = localStorage.getItem(PANEL_LOCAL_STORAGE_KEY);
      if (raw) {
        const value = JSON.parse(raw);
        if (value && typeof value === "object" && !Array.isArray(value)) localState = value;
      }
    } catch {
    }
    if (gmState && localState) {
      return Number(localState.savedAt || 0) > Number(gmState.savedAt || 0) ? localState : gmState;
    }
    return gmState || localState || {};
  };
  var PANEL_DEFAULTS_KEY = "scma_panel_defaults_v1";
  var PANEL_DEFAULTS_LOCAL_KEY = "scma_panel_defaults_v1";
  var DEFAULT_PANEL_SETTINGS = { left: "14px", top: "120px", width: "360px", height: "430px", mobileMode: false, moreControlsOpen: false };
  var normalizePanelDefaults = (value) => {
    const source = value && typeof value === "object" && !Array.isArray(value) ? value : {};
    const px = (candidate, fallback, min = 0) => {
      const parsed = num(candidate);
      return Number.isFinite(parsed) && parsed >= min ? Math.round(parsed) + "px" : fallback;
    };
    return {
      left: px(source.left, DEFAULT_PANEL_SETTINGS.left),
      top: px(source.top, DEFAULT_PANEL_SETTINGS.top),
      width: px(source.width, DEFAULT_PANEL_SETTINGS.width, 230),
      height: px(source.height, DEFAULT_PANEL_SETTINGS.height, 150),
      mobileMode: false,
      moreControlsOpen: !!source.moreControlsOpen,
      savedAt: Number(source.savedAt) || 0
    };
  };
  var getCurrentPanelDefaults = (panelElement) => {
    if (!(panelElement instanceof Element)) throw new Error("The control panel is not available.");
    const rect = panelElement.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) throw new Error("The control panel must be visible before saving its default settings.");
    return normalizePanelDefaults({
      left: Math.round(rect.left) + "px",
      top: Math.round(rect.top) + "px",
      width: Math.round(rect.width) + "px",
      height: Math.round(rect.height) + "px",
      mobileMode: false,
      moreControlsOpen: !!state.moreControlsOpen
    });
  };
  var readPanelDefaults = () => {
    let gmState = null, localState = null;
    try {
      const value = GM_getValue(PANEL_DEFAULTS_KEY, null);
      if (value && typeof value === "object" && !Array.isArray(value)) gmState = value;
    } catch {
    }
    try {
      const raw = localStorage.getItem(PANEL_DEFAULTS_LOCAL_KEY);
      if (raw) {
        const value = JSON.parse(raw);
        if (value && typeof value === "object" && !Array.isArray(value)) localState = value;
      }
    } catch {
    }
    const selected = gmState && localState ? Number(localState.savedAt || 0) > Number(gmState.savedAt || 0) ? localState : gmState : gmState || localState;
    return selected ? normalizePanelDefaults(selected) : { ...DEFAULT_PANEL_SETTINGS, savedAt: 0 };
  };
  var writePanelDefaults = (value) => {
    const snapshot = { ...normalizePanelDefaults(value), mobileMode: false, savedAt: Date.now() };
    try {
      GM_setValue(PANEL_DEFAULTS_KEY, snapshot);
    } catch (error) {
      console.warn("[SimpCity Media Assistant] Could not save default panel settings to userscript storage:", error);
    }
    try {
      localStorage.setItem(PANEL_DEFAULTS_LOCAL_KEY, JSON.stringify(snapshot));
    } catch (error) {
      console.warn("[SimpCity Media Assistant] Could not save default panel settings to local storage:", error);
    }
    return snapshot;
  };

  // src/core/state.js
  var getDownloadFailureScope = () => {
    const match = location.pathname.match(/\/threads\/[^/]*\.(\d+)(?:\/|$)/i);
    return match ? "thread:" + match[1] : "page:" + location.pathname;
  };
  var state = {
    /* ---------------------------- auto scroll ---------------------------- */
    autoScrollEnabled: !!GM_getValue("autoScrollEnabled", false),
    autoScrollSpeed: Number(GM_getValue("autoScrollSpeed", DS)),
    autoScrollDirection: Number(GM_getValue("autoScrollDirection", 1)) === -1 ? -1 : 1,
    autoScrollTimer: null,
    /* ------------------------------ panel ------------------------------- */
    mobileMode: !!GM_getValue("mobileMode", false),
    panelHidden: !!GM_getValue("panelHidden", false),
    moreControlsOpen: !!GM_getValue("moreControlsOpen", false),
    scriptInfoFontScale: clamp(Number(GM_getValue("scriptInfoFontScale", GM_getValue("panelFontScale", 100))) || 100, 50, 200),
    galleryInfoHidden: !!GM_getValue("galleryInfoHidden", false),
    slideshowInterval: Number(GM_getValue("gallerySlideshowInterval", 1)),
    infoScale: Number(GM_getValue("galleryInfoScale", 1)),
    savedPanel: readSavedPanel(),
    restoringPanelDefaults: false,
    resettingAllSettings: false,
    /* --------------------------- shared video --------------------------- */
    sharedVideoVolume: 1,
    sharedVideoMuted: true,
    applyingSharedVideoSettings: false,
    /* ---------------------------- preloading ---------------------------- */
    loading: true,
    preloadFinished: false,
    preloadDiscoveryComplete: false,
    totalImages: 0,
    loadedImages: 0,
    failedImages: 0,
    resolvedImages: 0,
    preparedImages: 0,
    backgroundStatusVisible: false,
    /* -------------------------- image controls -------------------------- */
    allImagesHidden: false,
    allImagesExpanded: false,
    expandAllButton: void 0,
    /* ------------------------------ gallery ----------------------------- */
    galleryOpen: false,
    galleryItems: [],
    galleryAllItems: [],
    galleryIndex: 0,
    galleryHideImages: false,
    galleryHideGifs: false,
    galleryHideVideos: false,
    galleryScale: 1,
    galleryPanX: 0,
    galleryPanY: 0,
    galleryRenderFrame: null,
    galleryPanning: false,
    galleryStartX: 0,
    galleryStartY: 0,
    galleryPausedAutoScroll: false,
    slideshowTimer: null,
    currentInfoImage: null,
    activeGalleryMedia: null,
    galleryUiHidden: false,
    galleryFileViewOpen: GM_getValue("galleryFileViewOpen", true) !== false,
    /* ----------------------------- media api ---------------------------- */
    rgToken: "",
    rgTokenAt: 0,
    persistedOriginalCache: {},
    /* ---------------------------- downloads ----------------------------- */
    downloadItems: [],
    downloadSelected: /* @__PURE__ */ new Set(),
    downloadRunning: false,
    downloadCancel: false,
    activeDownloadFailureScope: getDownloadFailureScope(),
    downloadThumbnailSize: clamp(Number(GM_getValue("downloadThumbnailSize", 180)) || 180, 100, 420),
    downloadFullscreenActive: false,
    /* --------------------------- script info ---------------------------- */
    changelogOverlay: null,
    scriptCodeOverlay: null
  };

  // src/core/reset.js
  GM_registerMenuCommand("Reset SimpCity Media Assistant", async () => {
    if (!confirm("Reset all SimpCity Media Assistant settings to a brand-new-install state and reload the page?")) return;
    state.resettingAllSettings = true;
    const livePanel = document.getElementById("sc-controls");
    if (livePanel) {
      livePanel.style.pointerEvents = "none";
      livePanel.style.display = "none";
    }
    const keys = /* @__PURE__ */ new Set(["panel_sc-controls", "scma_panel_defaults_v1"]);
    try {
      const storedKeys = await Promise.resolve(GM_listValues());
      if (Array.isArray(storedKeys)) storedKeys.forEach((key) => keys.add(key));
    } catch (error) {
      console.warn("[SimpCity Media Assistant] Could not list all stored settings:", error);
    }
    for (const key of keys) {
      try {
        await Promise.resolve(GM_deleteValue(key));
      } catch (error) {
        console.warn("[SimpCity Media Assistant] Could not delete setting " + key + ":", error);
      }
    }
    const clearScriptStorage = (storage) => {
      try {
        const remove = [];
        for (let i = 0; i < storage.length; i++) {
          const key = storage.key(i);
          if (key && /^(?:scma_|panel[_-]sc-controls$)/i.test(key)) remove.push(key);
        }
        remove.forEach((key) => storage.removeItem(key));
      } catch (error) {
        console.warn("[SimpCity Media Assistant] Could not clear mirrored script settings:", error);
      }
    };
    clearScriptStorage(localStorage);
    clearScriptStorage(sessionStorage);
    location.reload();
  });

  // src/core/video-sync.js
  var SHARED_VIDEO_VOLUME_KEY = "scmaSharedVideoVolume";
  var SHARED_VIDEO_MUTED_KEY = "scmaSharedVideoMuted";
  var sharedVideoVolume = 1;
  try {
    const savedVolume = Number(GM_getValue(SHARED_VIDEO_VOLUME_KEY, 1));
    if (Number.isFinite(savedVolume)) sharedVideoVolume = Math.min(1, Math.max(0, savedVolume));
    state.sharedVideoMuted = GM_getValue(SHARED_VIDEO_MUTED_KEY, true) !== false;
  } catch {
  }
  var applySharedVideoSettings = (video, { force = false } = {}) => {
    if (!(video instanceof HTMLVideoElement)) return;
    state.applyingSharedVideoSettings = true;
    try {
      if (force || Math.abs(video.volume - sharedVideoVolume) > 1e-3) video.volume = sharedVideoVolume;
      if (force || video.muted !== state.sharedVideoMuted) video.muted = state.sharedVideoMuted;
    } catch {
    } finally {
      state.applyingSharedVideoSettings = false;
    }
  };
  var syncSharedVideoSettingsInDocument = () => {
    state.applyingSharedVideoSettings = true;
    try {
      document.querySelectorAll("video").forEach((video) => {
        try {
          if (Math.abs(video.volume - sharedVideoVolume) > 1e-3) video.volume = sharedVideoVolume;
          if (video.muted !== state.sharedVideoMuted) video.muted = state.sharedVideoMuted;
        } catch {
        }
      });
    } finally {
      state.applyingSharedVideoSettings = false;
    }
  };
  try {
    if (typeof GM_addValueChangeListener === "function") {
      GM_addValueChangeListener(SHARED_VIDEO_VOLUME_KEY, (_key, _oldValue, newValue, remote) => {
        if (!remote) return;
        const value = Number(newValue);
        if (Number.isFinite(value)) sharedVideoVolume = Math.min(1, Math.max(0, value));
        syncSharedVideoSettingsInDocument();
      });
      GM_addValueChangeListener(SHARED_VIDEO_MUTED_KEY, (_key, _oldValue, newValue, remote) => {
        if (!remote) return;
        state.sharedVideoMuted = newValue !== false;
        syncSharedVideoSettingsInDocument();
      });
    }
  } catch {
  }
  document.addEventListener("volumechange", (event) => {
    const source = event.target;
    if (state.applyingSharedVideoSettings || !(source instanceof HTMLVideoElement)) return;
    sharedVideoVolume = Math.min(1, Math.max(0, Number(source.volume) || 0));
    state.sharedVideoMuted = !!source.muted;
    try {
      GM_setValue(SHARED_VIDEO_VOLUME_KEY, sharedVideoVolume);
      GM_setValue(SHARED_VIDEO_MUTED_KEY, state.sharedVideoMuted);
    } catch {
    }
    state.applyingSharedVideoSettings = true;
    try {
      document.querySelectorAll("video").forEach((video) => {
        if (video === source) return;
        try {
          if (Math.abs(video.volume - sharedVideoVolume) > 1e-3) video.volume = sharedVideoVolume;
          if (video.muted !== state.sharedVideoMuted) video.muted = state.sharedVideoMuted;
        } catch {
        }
      });
    } finally {
      state.applyingSharedVideoSettings = false;
    }
  }, true);
  var sharedVideoObserver = new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        if (!(node instanceof Element)) continue;
        if (node instanceof HTMLVideoElement) applySharedVideoSettings(node, { force: true });
        node.querySelectorAll?.("video").forEach((video) => applySharedVideoSettings(video, { force: true }));
      }
    }
  });
  try {
    sharedVideoObserver.observe(document.documentElement, { childList: true, subtree: true });
  } catch {
  }

  // src/turbo-frame.js
  function runTurboFrameController() {
    if (/(?:^|\.)(?:turbo\.cr|turbo\.co)$/i.test(location.hostname)) {
      const activeTurboVideoStarts = /* @__PURE__ */ new WeakSet();
      const galleryPlaybackVideos2 = /* @__PURE__ */ new WeakSet();
      let galleryPlaybackActive = false;
      const startThenPauseTurboVideo = (video) => {
        if (!(video instanceof HTMLVideoElement) || !video.isConnected || activeTurboVideoStarts.has(video)) return;
        const hasSource = !!(video.currentSrc || video.getAttribute("src") || video.getAttribute("data-src") || video.querySelector("source[src],source[data-src]"));
        if (!hasSource) return;
        activeTurboVideoStarts.add(video);
        let pausedAfterStart = false;
        const pauseAfterStart = () => {
          if (galleryPlaybackVideos2.has(video)) return;
          if (pausedAfterStart) return;
          pausedAfterStart = true;
          try {
            video.pause();
          } catch {
          }
          video.removeEventListener("playing", pauseAfterStart);
          activeTurboVideoStarts.delete(video);
        };
        try {
          video.muted = true;
          video.defaultMuted = true;
          video.setAttribute("muted", "");
          video.playsInline = true;
          video.setAttribute("playsinline", "");
          video.preload = "auto";
          video.setAttribute("preload", "auto");
          if (video.networkState === HTMLMediaElement.NETWORK_EMPTY) video.load();
        } catch {
        }
        video.addEventListener("playing", pauseAfterStart, { once: true });
        try {
          const attempt = video.play();
          if (attempt && typeof attempt.then === "function") attempt.then(pauseAfterStart).catch((error) => {
            video.removeEventListener("playing", pauseAfterStart);
            activeTurboVideoStarts.delete(video);
            console.debug("[SimpCity Media Assistant] Turbo autoplay was blocked:", error?.message || error);
          });
        } catch (error) {
          video.removeEventListener("playing", pauseAfterStart);
          activeTurboVideoStarts.delete(video);
          console.debug("[SimpCity Media Assistant] Turbo autoplay was blocked:", error?.message || error);
        }
      };
      const playTurboVideoInGallery = (video) => {
        if (!(video instanceof HTMLVideoElement) || !video.isConnected) return;
        const hasSource = !!(video.currentSrc || video.getAttribute("src") || video.getAttribute("data-src") || video.querySelector("source[src],source[data-src]"));
        if (!hasSource) return;
        galleryPlaybackVideos2.add(video);
        try {
          video.muted = true;
          video.defaultMuted = true;
          video.setAttribute("muted", "");
          video.playsInline = true;
          video.setAttribute("playsinline", "");
          video.preload = "auto";
          video.setAttribute("preload", "auto");
          if (video.networkState === HTMLMediaElement.NETWORK_EMPTY) video.load();
        } catch {
        }
        try {
          const attempt = video.play();
          if (attempt && typeof attempt.catch === "function") attempt.catch((error) => {
            console.debug("[SimpCity Media Assistant] Turbo gallery playback was blocked:", error?.message || error);
          });
        } catch (error) {
          console.debug("[SimpCity Media Assistant] Turbo gallery playback was blocked:", error?.message || error);
        }
      };
      const handleTurboVideoNode = (node) => {
        if (node instanceof HTMLVideoElement) (galleryPlaybackActive ? playTurboVideoInGallery : startThenPauseTurboVideo)(node);
        if (node instanceof Element || node instanceof DocumentFragment) {
          node.querySelectorAll?.("video").forEach((video) => (galleryPlaybackActive ? playTurboVideoInGallery : startThenPauseTurboVideo)(video));
          if (node instanceof HTMLSourceElement) {
            const video = node.closest("video");
            if (video) (galleryPlaybackActive ? playTurboVideoInGallery : startThenPauseTurboVideo)(video);
          }
        }
      };
      const turboVideoObserver = new MutationObserver((records) => {
        for (const record of records) {
          if (record.type === "attributes") {
            const target = record.target;
            if (target instanceof HTMLVideoElement) (galleryPlaybackActive ? playTurboVideoInGallery : startThenPauseTurboVideo)(target);
            else if (target instanceof HTMLSourceElement) {
              const video = target.closest("video");
              if (video) (galleryPlaybackActive ? playTurboVideoInGallery : startThenPauseTurboVideo)(video);
            }
          }
          for (const node of record.addedNodes) handleTurboVideoNode(node);
        }
      });
      turboVideoObserver.observe(document, { childList: true, subtree: true, attributes: true, attributeFilter: ["src", "data-src"] });
      document.querySelectorAll("video").forEach(startThenPauseTurboVideo);
      addEventListener("message", (event) => {
        if (event.source !== parent || event.data?.source !== "SimpCityMediaAssistant") return;
        if (event.data?.action === "gallery-activate-video") {
          galleryPlaybackActive = true;
          document.querySelectorAll("video").forEach(playTurboVideoInGallery);
        } else if (event.data?.action === "gallery-pause-video") {
          galleryPlaybackActive = false;
          document.querySelectorAll("video").forEach((video) => {
            galleryPlaybackVideos2.delete(video);
            activeTurboVideoStarts.delete(video);
            try {
              video.pause();
            } catch {
            }
          });
        }
      });
      return true;
    }
    return false;
  }

  // src/downloads/view.js
  var downloadHeading;
  var downloadHeadingTitle;
  var downloadHeadingCount;
  var downloadToolbar;
  var downloadSizeControl;
  var downloadSizeLabel;
  var downloadSizeSlider;
  var downloadSizeValue;
  var downloadView;
  var downloadBackButton;
  var fullscreenPanelButton;
  var refreshDownloadButton;
  var selectAllButton;
  var clearSelectionButton;
  var downloadFilter;
  var downloadSearch;
  var downloadSelectedButton;
  var stopDownloadsButton;
  var attachDownloadToPanelButton;
  var downloadProgress;
  var downloadFailureList;
  var downloadGrid;
  var downloadFullscreen;
  var applyDownloadThumbnailSize = () => {
    state.downloadThumbnailSize = clamp(Number(downloadSizeSlider.value) || 180, 100, 420);
    downloadSizeSlider.value = String(state.downloadThumbnailSize);
    downloadSizeValue.textContent = state.downloadThumbnailSize + "px";
    downloadGrid.style.setProperty("--sc-dl-card-width", state.downloadThumbnailSize + "px");
    downloadGrid.style.setProperty("--sc-dl-thumb-height", clamp(Math.round(state.downloadThumbnailSize * 0.68), 80, 286) + "px");
    try {
      GM_setValue("downloadThumbnailSize", state.downloadThumbnailSize);
    } catch {
    }
  };
  var updateDownloadSelection = () => {
    downloadHeadingCount.textContent = `${state.downloadItems.length} Media · ${state.downloadSelected.size} Selected`;
    downloadSelectedButton.disabled = !state.downloadSelected.size || state.downloadRunning;
    downloadGrid.querySelectorAll(".sc-dl-card").forEach((card) => {
      card.classList.toggle(
        "selected",
        !!card.querySelector("input")?.checked
      );
    });
  };
  function initDownloadView() {
    downloadView = document.createElement("div");
    downloadView.className = "sc-download-view";
    downloadHeading = document.createElement("div");
    downloadHeading.className = "sc-dl-heading";
    downloadHeadingTitle = document.createElement("span");
    downloadHeadingTitle.textContent = "Download Menu";
    downloadHeadingCount = document.createElement("span");
    downloadHeadingCount.textContent = "0 Media";
    downloadHeading.append(downloadHeadingTitle, downloadHeadingCount);
    downloadToolbar = document.createElement("div");
    downloadToolbar.className = "sc-dl-toolbar";
    downloadBackButton = document.createElement("button");
    downloadBackButton.textContent = "Back To controls";
    fullscreenPanelButton = document.createElement("button");
    fullscreenPanelButton.className = "sc-dl-fullscreen-panel";
    fullscreenPanelButton.type = "button";
    fullscreenPanelButton.textContent = "Fullscreen Panel";
    refreshDownloadButton = document.createElement("button");
    refreshDownloadButton.textContent = "Refresh Images";
    selectAllButton = document.createElement("button");
    selectAllButton.textContent = "Select All";
    clearSelectionButton = document.createElement("button");
    clearSelectionButton.textContent = "Clear Selection";
    downloadFilter = document.createElement("select");
    downloadFilter.className = "sc-dl-filter";
    [["all", "All Media"], ["image", "Images"], ["video", "Videos"], ["gif", "GIFs"]].forEach(([value, label]) => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = label;
      downloadFilter.appendChild(option);
    });
    downloadSearch = document.createElement("input");
    downloadSearch.className = "sc-dl-search";
    downloadSearch.type = "search";
    downloadSearch.placeholder = "Search files...";
    downloadSearch.setAttribute("aria-label", "Search files in fullscreen download menu");
    downloadSearch.autocomplete = "off";
    downloadSelectedButton = document.createElement("button");
    downloadSelectedButton.textContent = "Download Selected";
    stopDownloadsButton = document.createElement("button");
    stopDownloadsButton.textContent = "Stop Downloads";
    stopDownloadsButton.disabled = true;
    downloadSizeControl = document.createElement("label");
    downloadSizeControl.className = "sc-dl-size-control";
    downloadSizeLabel = document.createElement("span");
    downloadSizeLabel.textContent = "Thumbnail Size";
    downloadSizeSlider = document.createElement("input");
    downloadSizeSlider.type = "range";
    downloadSizeSlider.min = "100";
    downloadSizeSlider.max = "420";
    downloadSizeSlider.step = "20";
    downloadSizeSlider.value = String(state.downloadThumbnailSize);
    downloadSizeSlider.setAttribute("aria-label", "Thumbnail Size");
    downloadSizeValue = document.createElement("output");
    downloadSizeValue.className = "sc-dl-size-value";
    downloadSizeControl.append(downloadSizeLabel, downloadSizeSlider, downloadSizeValue);
    attachDownloadToPanelButton = document.createElement("button");
    attachDownloadToPanelButton.className = "sc-dl-attach-panel";
    attachDownloadToPanelButton.type = "button";
    attachDownloadToPanelButton.textContent = "Attach To Panel";
    attachDownloadToPanelButton.setAttribute("aria-label", "Attach the download menu to the floating panel");
    attachDownloadToPanelButton.title = "Move the download menu into the floating panel";
    downloadToolbar.append(
      downloadBackButton,
      fullscreenPanelButton,
      refreshDownloadButton,
      downloadFilter,
      downloadSearch,
      selectAllButton,
      clearSelectionButton,
      downloadSelectedButton,
      stopDownloadsButton,
      downloadSizeControl,
      attachDownloadToPanelButton
    );
    downloadProgress = document.createElement("div");
    downloadProgress.className = "sc-dl-progress";
    downloadProgress.textContent = "Select images to download.";
    downloadFailureList = document.createElement("div");
    downloadFailureList.className = "sc-dl-failures";
    downloadFailureList.setAttribute("aria-live", "polite");
    downloadGrid = document.createElement("div");
    downloadGrid.className = "sc-dl-grid";
    downloadView.append(
      downloadHeading,
      downloadToolbar,
      downloadProgress,
      downloadFailureList,
      downloadGrid
    );
    downloadFullscreen = document.createElement("div");
    downloadFullscreen.id = "sc-download-fullscreen";
    downloadFullscreen.setAttribute("role", "dialog");
    downloadFullscreen.setAttribute("aria-label", "Fullscreen download gallery");
    downloadFullscreen.setAttribute("aria-modal", "true");
    document.documentElement.appendChild(downloadFullscreen);
    applyDownloadThumbnailSize();
    downloadSizeSlider.addEventListener("input", applyDownloadThumbnailSize);
    downloadSizeSlider.addEventListener("change", applyDownloadThumbnailSize);
  }

  // src/ui/panel.js
  var header;
  var preloadStatusHead;
  var panelDragging;
  var panelDragX;
  var panelDragY;
  var panelDragPointerId;
  var panel;
  var title;
  var preloadStatus;
  var preloadStatusTitle;
  var preloadStatusPercent;
  var preloadStatusTrack;
  var preloadStatusFill;
  var preloadStatusDetail;
  var content;
  var defaultPanelButton;
  var mobileButton;
  var hideButton;
  var showMediaPanelButton;
  var mobileShowButton;
  var updatePanelScale = () => {
    if (!state.mobileMode && !state.panelHidden) {
      panel.style.setProperty("--sc-scale", clamp(panel.getBoundingClientRect().width / PW, 0.75, 2).toFixed(3));
    }
  };
  var restoreSavedPanel = () => {
    if (state.mobileMode) return;
    state.savedPanel = readSavedPanel();
    const w = clamp(num(state.savedPanel.width) || PW, 230, viewportWidth());
    const rawHeight = num(state.savedPanel.height);
    const h = rawHeight >= 150 ? clamp(rawHeight, 150, viewportHeight()) : 0;
    const rawLeft = state.savedPanel.left !== void 0 ? num(state.savedPanel.left) : PL;
    const rawTop = state.savedPanel.top !== void 0 ? num(state.savedPanel.top) : PT;
    const left = clamp(rawLeft, 0, Math.max(0, innerWidth - w));
    const top = clamp(rawTop, 0, Math.max(0, innerHeight - (h || 150)));
    panel.style.width = w + "px";
    panel.style.height = h ? h + "px" : "auto";
    panel.style.left = left + "px";
    panel.style.top = top + "px";
  };
  var savePanel = () => {
    if (state.resettingAllSettings || state.restoringPanelDefaults || state.mobileMode || state.panelHidden || !panel.isConnected) return;
    const rect = panel.getBoundingClientRect();
    if (rect.width < 1 || rect.height < 1) return;
    const snapshot = {
      top: Math.round(rect.top) + "px",
      left: Math.round(rect.left) + "px",
      width: Math.round(rect.width) + "px",
      height: Math.round(rect.height) + "px",
      savedAt: Date.now()
    };
    state.savedPanel = snapshot;
    try {
      GM_setValue(PANEL_STORAGE_KEY, snapshot);
    } catch (error) {
      console.warn("[SimpCity Media Assistant] Could not save panel settings to userscript storage:", error);
    }
    try {
      localStorage.setItem(PANEL_LOCAL_STORAGE_KEY, JSON.stringify(snapshot));
    } catch (error) {
      console.warn("[SimpCity Media Assistant] Could not save panel settings to local storage:", error);
    }
  };
  var fitDesktopPanel = () => {
    if (state.mobileMode || state.panelHidden) return;
    requestAnimationFrame(() => {
      panel.style.height = "auto";
      panel.style.height = clamp(panel.scrollHeight, 150, viewportHeight()) + "px";
      panel.style.overflow = "hidden";
      updatePanelScale();
      savePanel();
    });
  };
  var isDownloadAttachedToPanel = () => downloadView.style.display === "flex" && downloadView.classList.contains("sc-dl-panel-view") && panel.contains(downloadView);
  var canDragPanel = () => !state.panelHidden && !state.galleryOpen && !state.downloadFullscreenActive && (!state.mobileMode || isDownloadAttachedToPanel());
  var finishPanelDrag = (e) => {
    if (!panelDragging) return;
    if (e && panelDragPointerId !== null && e.pointerId !== void 0 && e.pointerId !== panelDragPointerId) return;
    panelDragging = false;
    panelDragPointerId = null;
    document.body.style.userSelect = "";
    savePanel();
  };
  function initPanelShell() {
    panel = document.createElement("div");
    panel.className = "sc-panel";
    panel.id = "sc-controls";
    panel.style.display = "none";
    header = document.createElement("div");
    header.className = "sc-header";
    title = document.createElement("span");
    title.className = "sc-title";
    title.textContent = A;
    header.appendChild(title);
    preloadStatus = document.createElement("div");
    preloadStatus.className = "sc-preload-status";
    preloadStatus.setAttribute("aria-live", "polite");
    preloadStatusHead = document.createElement("div");
    preloadStatusHead.className = "sc-preload-status-head";
    preloadStatusTitle = document.createElement("span");
    preloadStatusPercent = document.createElement("span");
    preloadStatusHead.append(preloadStatusTitle, preloadStatusPercent);
    preloadStatusTrack = document.createElement("div");
    preloadStatusTrack.className = "sc-preload-status-track";
    preloadStatusFill = document.createElement("div");
    preloadStatusFill.className = "sc-preload-status-fill";
    preloadStatusTrack.appendChild(preloadStatusFill);
    preloadStatusDetail = document.createElement("div");
    preloadStatusDetail.className = "sc-preload-status-detail";
    preloadStatus.append(preloadStatusHead, preloadStatusTrack, preloadStatusDetail);
    content = document.createElement("div");
    content.className = "sc-content";
    panel.append(header, preloadStatus, content);
    document.documentElement.appendChild(panel);
    defaultPanelButton = document.createElement("button");
    defaultPanelButton.type = "button";
    defaultPanelButton.className = "sc-header-btn sc-panel-default-button";
    defaultPanelButton.textContent = "Default";
    defaultPanelButton.title = "Restore the saved default panel settings";
    header.appendChild(defaultPanelButton);
    mobileButton = document.createElement("div");
    mobileButton.className = "sc-header-btn";
    mobileButton.textContent = state.mobileMode ? "M" : "Mobile";
    header.appendChild(mobileButton);
    hideButton = document.createElement("div");
    hideButton.className = "sc-header-btn";
    hideButton.textContent = state.mobileMode ? "H" : "Hide";
    header.appendChild(hideButton);
    showMediaPanelButton = document.createElement("div");
    showMediaPanelButton.className = "sc-show-media";
    showMediaPanelButton.textContent = "Show Media Assistant Panel";
    document.documentElement.appendChild(showMediaPanelButton);
    mobileShowButton = document.createElement("div");
    mobileShowButton.className = "sc-mobile-show";
    mobileShowButton.textContent = "S";
    document.documentElement.appendChild(mobileShowButton);
    panelDragging = false;
    panelDragX = 0;
    panelDragY = 0;
    panelDragPointerId = null;
    title.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || !canDragPanel()) return;
      panelDragging = true;
      panelDragPointerId = e.pointerId;
      const rect = panel.getBoundingClientRect();
      panelDragX = e.clientX - rect.left;
      panelDragY = e.clientY - rect.top;
      document.body.style.userSelect = "none";
      try {
        title.setPointerCapture(e.pointerId);
      } catch {
      }
      e.preventDefault();
    });
    document.addEventListener("pointermove", (e) => {
      if (!panelDragging || e.pointerId !== panelDragPointerId) return;
      const maxLeft = Math.max(0, innerWidth - panel.offsetWidth);
      const maxTop = Math.max(0, innerHeight - panel.offsetHeight);
      panel.style.left = clamp(e.clientX - panelDragX, 0, maxLeft) + "px";
      panel.style.top = clamp(e.clientY - panelDragY, 0, maxTop) + "px";
    });
    document.addEventListener("pointerup", finishPanelDrag);
    document.addEventListener("pointercancel", finishPanelDrag);
  }

  // src/features/autoscroll.js
  var autoMain;
  var autoLabel;
  var defaultSpeedButton;
  var directionGroup;
  var upButton;
  var downButton;
  var speedGroup;
  var decreaseSpeedButton;
  var increaseSpeedButton;
  var autoBox;
  var stopAutoScroll = () => {
    clearInterval(state.autoScrollTimer);
    state.autoScrollTimer = null;
    state.autoScrollEnabled = false;
    GM_setValue("autoScrollEnabled", false);
    if (typeof autoMain !== "undefined") {
      autoMain.classList.remove("active");
    }
  };
  var startAutoScroll = () => {
    clearInterval(state.autoScrollTimer);
    state.autoScrollTimer = setInterval(() => {
      scrollBy(0, state.autoScrollSpeed * state.autoScrollDirection);
    }, SI);
  };
  var updateAutoLabel = () => {
    autoLabel.textContent = `Auto Scroll ${state.autoScrollSpeed.toFixed(1)}`;
  };
  function initAutoScroll() {
    autoBox = document.createElement("div");
    autoBox.className = "sc-box";
    autoMain = document.createElement("div");
    autoMain.className = "sc-btn sc-auto-main";
    autoLabel = document.createElement("span");
    autoLabel.className = "sc-auto-label";
    updateAutoLabel();
    autoMain.appendChild(autoLabel);
    defaultSpeedButton = document.createElement("div");
    defaultSpeedButton.className = "sc-default-btn";
    defaultSpeedButton.textContent = "Default";
    defaultSpeedButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.autoScrollSpeed = DS;
      GM_setValue("autoScrollSpeed", state.autoScrollSpeed);
      updateAutoLabel();
      if (state.autoScrollEnabled) startAutoScroll();
    });
    autoMain.appendChild(defaultSpeedButton);
    autoMain.classList.toggle("active", state.autoScrollEnabled);
    autoMain.addEventListener("click", () => {
      state.autoScrollEnabled = !state.autoScrollEnabled;
      GM_setValue("autoScrollEnabled", state.autoScrollEnabled);
      autoMain.classList.toggle("active", state.autoScrollEnabled);
      clearInterval(state.autoScrollTimer);
      if (state.autoScrollEnabled) startAutoScroll();
    });
    directionGroup = document.createElement("div");
    directionGroup.className = "sc-btn-group";
    upButton = makeButton("Up", () => {
      state.autoScrollDirection = -1;
      GM_setValue("autoScrollDirection", -1);
      upButton.classList.add("active");
      downButton.classList.remove("active");
      if (state.autoScrollEnabled) startAutoScroll();
    }, "sc-btn small");
    downButton = makeButton("Down", () => {
      state.autoScrollDirection = 1;
      GM_setValue("autoScrollDirection", 1);
      downButton.classList.add("active");
      upButton.classList.remove("active");
      if (state.autoScrollEnabled) startAutoScroll();
    }, "sc-btn small");
    (state.autoScrollDirection === -1 ? upButton : downButton).classList.add("active");
    directionGroup.append(upButton, downButton);
    speedGroup = document.createElement("div");
    speedGroup.className = "sc-btn-group";
    decreaseSpeedButton = makeButton("- Speed", () => {
      state.autoScrollSpeed = Math.max(0.5, state.autoScrollSpeed - 0.5);
      GM_setValue("autoScrollSpeed", state.autoScrollSpeed);
      updateAutoLabel();
      if (state.autoScrollEnabled) startAutoScroll();
    }, "sc-btn small");
    increaseSpeedButton = makeButton("+ Speed", () => {
      state.autoScrollSpeed += 1;
      GM_setValue("autoScrollSpeed", state.autoScrollSpeed);
      updateAutoLabel();
      if (state.autoScrollEnabled) startAutoScroll();
    }, "sc-btn small");
    speedGroup.append(decreaseSpeedButton, increaseSpeedButton);
    autoBox.append(autoMain, directionGroup, speedGroup);
  }

  // src/features/navigation.js
  var normalizedText = (e) => String(
    e?.textContent || e?.value || e?.getAttribute("aria-label") || e?.title || ""
  ).replace(/\s+/g, " ").trim().toLowerCase();
  var findSiteButton = ({ exact = [], contains = [], selectors = [], hrefPattern = null }) => {
    const ex = exact.map((x) => x.toLowerCase());
    const co = contains.map((x) => x.toLowerCase());
    for (const sel of selectors) {
      try {
        for (const el of document.querySelectorAll(sel)) {
          const t = normalizedText(el);
          if (ex.includes(t) || co.some((x) => t.includes(x))) return el;
          if (hrefPattern && el.matches("a[href]") && hrefPattern.test(el.getAttribute("href") || "")) {
            return el;
          }
        }
      } catch {
      }
    }
    const candidates = $$('a[href],button,[role="button"],input[type="button"],input[type="submit"]');
    for (const el of candidates) {
      if (ex.includes(normalizedText(el))) return el;
    }
    for (const el of candidates) {
      if (co.some((x) => normalizedText(el).includes(x))) return el;
    }
    if (hrefPattern) {
      return candidates.find((el) => el.matches("a[href]") && hrefPattern.test(el.getAttribute("href") || "")) || null;
    }
    return null;
  };
  var activateSiteButton = (b) => {
    if (!b) return false;
    if (b.matches?.("a[href]")) {
      const href = b.href || b.getAttribute("href") || "";
      if (href && href !== "#" && !href.startsWith("javascript:")) {
        location.assign(href);
        return true;
      }
    }
    b.click();
    return true;
  };
  var clickNextPage = () => {
    const b = findSiteButton({
      exact: ["next", "next page", "next thread", "next ›", "next »", "› next", "» next"],
      contains: ["next page", "next thread"],
      selectors: [
        'a[rel="next"]',
        ".pageNav-jump--next",
        ".pageNav-jump--next a",
        ".pageNav-page--next",
        'a[aria-label*="next" i]',
        'a[title*="next" i]'
      ],
      hrefPattern: /(?:[?&]page=|\/page-|\/page\/|next)/i
    });
    return b ? activateSiteButton(b) : false;
  };
  var clickPreviousPage = () => {
    const b = findSiteButton({
      exact: ["previous", "previous page", "previous thread", "previous ‹", "previous «", "‹ previous", "« previous", "prev"],
      contains: ["previous page", "previous thread"],
      selectors: [
        'a[rel="prev"]',
        ".pageNav-jump--prev",
        ".pageNav-jump--prev a",
        ".pageNav-page--prev",
        'a[aria-label*="previous" i]',
        'a[title*="previous" i]'
      ],
      hrefPattern: /(?:[?&]page=|\/page-|\/page\/|prev)/i
    });
    return b ? activateSiteButton(b) : false;
  };
  var clickReactionSort = () => {
    const b = findSiteButton({
      exact: ["sort by reaction"],
      contains: ["sort by reaction"],
      selectors: ['[aria-label*="sort by reaction" i]', '[title*="sort by reaction" i]']
    });
    return b ? activateSiteButton(b) : false;
  };
  var clickDateSort = () => {
    const b = findSiteButton({
      exact: ["sort by date"],
      contains: ["sort by date"],
      selectors: ['[aria-label*="sort by date" i]', '[title*="sort by date" i]']
    });
    if (!b) return false;
    b.click();
    return true;
  };

  // src/features/most-recent-post.js
  var MOST_RECENT_ACTION_KEY = "scMostRecentPostAction";
  var pageNumberFromElement = (el) => {
    if (!el) return 0;
    const text = String(el.textContent || "").trim();
    if (/^\d+$/.test(text)) return Number(text);
    const href = el.getAttribute?.("href") || "";
    const match = href.match(/\/page-(\d+)(?:\/|$)|[?&]page=(\d+)/i);
    return match ? Number(match[1] || match[2]) : 0;
  };
  var getLastThreadPage = () => {
    const nav = document.querySelector(".pageNav-main") || document.querySelector(".pageNav-page")?.closest(".pageNav") || document.querySelector(".pageNav");
    if (!nav) return null;
    const currentLink = nav.querySelector(".pageNav-page--current a");
    const currentPage = pageNumberFromElement(currentLink) || Number((location.pathname.match(/\/page-(\d+)(?:\/|$)/i) || [])[1] || 1);
    const jumpInput = nav.querySelector(".js-pageJumpPage") || document.querySelector(".js-pageJumpPage");
    const maxFromInput = Number(jumpInput?.max) || 0;
    const links = [...nav.querySelectorAll("li.pageNav-page a[href]")];
    const numbered = links.map((a) => ({ page: pageNumberFromElement(a), url: a.href })).filter((x) => x.page > 0 && x.url);
    const maxFromLinks = numbered.reduce((m, x) => Math.max(m, x.page), 0);
    const lastPage = Math.max(maxFromInput, maxFromLinks, currentPage);
    if (!lastPage) return null;
    let url = numbered.find((x) => x.page === lastPage)?.url || "";
    if (!url) {
      const template = nav.querySelector(".menu-row[data-page-url]")?.getAttribute("data-page-url") || document.querySelector(".menu-row[data-page-url]")?.getAttribute("data-page-url") || "";
      if (template && template.includes("%page%")) {
        url = new URL(template.replace(/%page%/g, String(lastPage)), location.href).href;
      } else {
        const u = new URL(location.href);
        if (/\/page-\d+\/?$/i.test(u.pathname)) u.pathname = u.pathname.replace(/\/page-\d+\/?$/i, "/page-" + lastPage);
        else if (/\/page\/\d+\/?$/i.test(u.pathname)) u.pathname = u.pathname.replace(/\/page\/\d+\/?$/i, "/page/" + lastPage);
        else u.pathname = u.pathname.replace(/\/?$/, "/") + "page-" + lastPage;
        url = u.href;
      }
    }
    return { currentPage, lastPage, url };
  };
  var scrollThreadToBottom = () => {
    const scroll = () => {
      const scroller = document.scrollingElement || document.documentElement || document.body;
      const height = Math.max(scroller?.scrollHeight || 0, document.body?.scrollHeight || 0, document.documentElement?.scrollHeight || 0);
      window.scrollTo({ top: height, behavior: "smooth" });
    };
    scroll();
    setTimeout(scroll, 700);
    setTimeout(scroll, 1600);
  };
  var continueMostRecentPost = async () => {
    let action = GM_getValue(MOST_RECENT_ACTION_KEY, null);
    if (!action || typeof action !== "object") return;
    if (!action.createdAt || Date.now() - action.createdAt > 12e4) {
      GM_setValue(MOST_RECENT_ACTION_KEY, null);
      return;
    }
    if (action.stage === "scroll") {
      GM_setValue(MOST_RECENT_ACTION_KEY, null);
      setTimeout(scrollThreadToBottom, 350);
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 1100));
    action = GM_getValue(MOST_RECENT_ACTION_KEY, null);
    if (!action || action.stage !== "sort") return;
    const target = getLastThreadPage();
    if (target && target.lastPage > target.currentPage && target.url) {
      GM_setValue(MOST_RECENT_ACTION_KEY, { stage: "scroll", createdAt: action.createdAt });
      location.assign(target.url);
      return;
    }
    GM_setValue(MOST_RECENT_ACTION_KEY, null);
    scrollThreadToBottom();
  };
  var runMostRecentPost = () => {
    stopAutoScroll();
    const action = { stage: "sort", createdAt: Date.now() };
    GM_setValue(MOST_RECENT_ACTION_KEY, action);
    if (!clickDateSort()) {
      GM_setValue(MOST_RECENT_ACTION_KEY, null);
      alert("Could not find the Sort By Date control on this page.");
      return;
    }
    setTimeout(continueMostRecentPost, 1100);
  };

  // src/features/image-controls.js
  var hideAllButton;
  var applyExpandedImage = (image) => {
    if (!image) return;
    image.classList.add("sc-expanded-image");
    [
      ["display", "block"],
      ["width", "100%"],
      ["max-width", "100%"],
      ["height", "auto"],
      ["max-height", "none"],
      ["object-fit", "contain"]
    ].forEach(([p, v]) => image.style.setProperty(p, v, "important"));
  };
  var removeExpandedImage = (image) => {
    if (!image) return;
    image.classList.remove("sc-expanded-image");
    ["display", "width", "max-width", "height", "max-height", "object-fit"].forEach((p) => image.style.removeProperty(p));
  };
  var updateExpandButton = () => {
    if (!state.expandAllButton) return;
    if (state.allImagesHidden) {
      state.expandAllButton.classList.add("sc-expand-hidden");
      state.expandAllButton.style.display = "none";
      return;
    }
    state.expandAllButton.classList.remove("sc-expand-hidden");
    state.expandAllButton.style.display = "flex";
    state.expandAllButton.textContent = state.mobileMode ? "E" : state.allImagesExpanded ? "Shrink All Images" : "Expanded All Images";
  };
  var setAllImagesExpanded = (next) => {
    state.allImagesExpanded = next;
    $$("img.bbImage").forEach((img) => {
      if (state.allImagesExpanded && !state.allImagesHidden) applyExpandedImage(img);
      else removeExpandedImage(img);
    });
    updateExpandButton();
    state.mobileMode ? fitMobilePanel() : fitDesktopPanel();
  };
  function initImageControls() {
    state.expandAllButton = makeButton("Expanded All Images", () => {
      stopAutoScroll();
      setAllImagesExpanded(!state.allImagesExpanded);
    });
    hideAllButton = makeButton("Hide All Images", () => {
      stopAutoScroll();
      state.allImagesHidden = !state.allImagesHidden;
      $$("img.bbImage").forEach((img) => {
        removeExpandedImage(img);
        if (state.allImagesHidden) {
          img.style.setProperty("display", "none", "important");
        } else {
          img.style.removeProperty("display");
        }
      });
      state.allImagesExpanded = false;
      hideAllButton.textContent = state.mobileMode ? "H" : state.allImagesHidden ? "Show All Images" : "Hide All Images";
      updateExpandButton();
      state.mobileMode ? fitMobilePanel() : fitDesktopPanel();
    });
  }

  // src/media/sources.js
  var getMediaSource = (element) => {
    if (!element) return "";
    if (element.tagName === "VIDEO") {
      return element.dataset?.scmaSrc || element.currentSrc || element.getAttribute("src") || element.querySelector("source[src]")?.src || element.getAttribute("data-src") || "";
    }
    if (element.tagName === "IFRAME") {
      const current = element.dataset?.scmaSrc || element.getAttribute("src") || "";
      if (current && current !== "about:blank") return current;
      return element.getAttribute("data-src") || element.getAttribute("data-url") || current || "";
    }
    if (element.tagName === "A") return element.href || element.getAttribute("href") || "";
    const frame = element.querySelector?.("iframe");
    if (frame) return getMediaSource(frame);
    return element.getAttribute?.("href") || element.getAttribute?.("src") || "";
  };
  var getBunkrFileId = (value) => {
    try {
      const u = new URL(value, location.href);
      if (!/(^|\.)bunkrr?\.[a-z0-9.-]+$/i.test(u.hostname)) return "";
      const match = u.pathname.match(/^\/(?:f|v|d|i|e)\/([^/]+)/i);
      return match ? decodeURIComponent(match[1]) : "";
    } catch {
      return "";
    }
  };

  // src/media/cyberdrop.js
  var cyberdropInfoCache = /* @__PURE__ */ new Map();
  var cyberdropDetailsCache = /* @__PURE__ */ new Map();
  var getCyberdropFileId = (value) => {
    try {
      const u = new URL(value, location.href);
      if (!/(^|\.)cyberdrop\.(?:cr|me|to|cc|ch|nl|cloud)$/i.test(u.hostname)) return "";
      const match = u.pathname.match(/^\/(?:[ef]\/|api\/file\/d\/)([^/]+)/i);
      return match ? decodeURIComponent(match[1]) : "";
    } catch {
      return "";
    }
  };
  var getCyberdropPageUrl = (id, kind = "f") => "https://cyberdrop.cr/" + kind + "/" + encodeURIComponent(id);
  var cyberdropRequestText = (url, referer = "https://cyberdrop.cr/") => new Promise((resolve, reject) => {
    try {
      GM_xmlhttpRequest({
        method: "GET",
        url,
        headers: { Accept: "application/json, text/plain, text/html, */*", Referer: referer },
        responseType: "text",
        timeout: 2e4,
        anonymous: false,
        onload: (r) => {
          const body = String(r.responseText || r.response || "");
          if (r.status >= 200 && r.status < 300) resolve({ status: r.status, text: body, headers: r.responseHeaders || "" });
          else reject(new Error("Cyberdrop returned HTTP " + r.status));
        },
        onerror: () => reject(new Error("Could not contact Cyberdrop.")),
        ontimeout: () => reject(new Error("Cyberdrop request timed out."))
      });
    } catch (error) {
      reject(error);
    }
  });
  var cyberdropDataObjects = (data) => {
    const list = [];
    const add = (o) => {
      if (o && typeof o === "object" && !Array.isArray(o) && !list.includes(o)) list.push(o);
    };
    add(data);
    add(data?.data);
    add(data?.file);
    add(data?.data?.file);
    add(data?.result);
    add(data?.result?.file);
    return list;
  };
  var getCyberdropInfo = (id) => {
    if (!id) return Promise.resolve(null);
    if (cyberdropInfoCache.has(id)) return cyberdropInfoCache.get(id);
    const promise = (async () => {
      try {
        const response = await cyberdropRequestText("https://api.cyberdrop.cr/api/file/info/" + encodeURIComponent(id), getCyberdropPageUrl(id));
        const data = JSON.parse(response.text || "{}");
        if (data?.error || data?.success === false) throw new Error(data.message || "Cyberdrop file information unavailable.");
        return data;
      } catch (error) {
        console.warn("[SimpCity Media Assistant] Cyberdrop file info:", error);
        return null;
      }
    })();
    cyberdropInfoCache.set(id, promise);
    return promise;
  };
  var getCyberdropMediaDetails = async (value) => {
    const id = getCyberdropFileId(value);
    if (!id) return null;
    if (cyberdropDetailsCache.has(id)) return cyberdropDetailsCache.get(id);
    const promise = (async () => {
      const pageUrl = getCyberdropPageUrl(id, "f");
      const info = await getCyberdropInfo(id);
      const objects = cyberdropDataObjects(info);
      let name = "";
      let directUrl = "";
      let authUrl = "";
      let mimeType = "";
      let previewUrl = "";
      for (const obj of objects) {
        name = name || obj.name || obj.filename || obj.fileName || obj.original_filename || obj.originalFilename || "";
        directUrl = directUrl || obj.url || obj.downloadUrl || obj.download_url || obj.direct_url || "";
        authUrl = authUrl || obj.auth_url || obj.authUrl || "";
        mimeType = mimeType || obj.mime_type || obj.mimeType || obj.content_type || "";
        previewUrl = previewUrl || obj.thumbnail_url || obj.thumbnailUrl || obj.thumbnail || obj.thumb_url || obj.thumbUrl || obj.preview_url || obj.previewUrl || obj.preview || obj.poster || obj.cover_url || obj.coverUrl || "";
      }
      previewUrl = normalizeProviderPreviewUrl(previewUrl, "https://cyberdrop.cr/");
      const apiBase = "https://api.cyberdrop.cr";
      if (authUrl && !/^https?:\/\//i.test(authUrl)) {
        try {
          authUrl = new URL(authUrl, apiBase).href;
        } catch {
        }
      }
      const authCandidates = [];
      if (authUrl) authCandidates.push(authUrl);
      authCandidates.push(apiBase + "/api/file/auth/" + encodeURIComponent(id));
      for (const candidate of authCandidates) {
        if (directUrl) break;
        try {
          const authResponse = await cyberdropRequestText(candidate, pageUrl);
          const authData = JSON.parse(authResponse.text || "{}");
          const authObjects = cyberdropDataObjects(authData);
          for (const obj of authObjects) {
            directUrl = directUrl || obj.url || obj.file || obj.downloadUrl || obj.download_url || "";
            name = name || obj.name || obj.filename || obj.fileName || obj.original_filename || "";
          }
          if (directUrl) break;
        } catch {
        }
      }
      if (directUrl && directUrl.startsWith("//")) directUrl = "https:" + directUrl;
      if (directUrl && directUrl.startsWith("/")) directUrl = new URL(directUrl, apiBase).href;
      if (!/^https?:\/\//i.test(directUrl)) directUrl = "";
      return {
        id,
        url: directUrl,
        pageUrl,
        filename: String(name || ""),
        mimeType: String(mimeType || ""),
        previewUrl
      };
    })();
    cyberdropDetailsCache.set(id, promise);
    return promise;
  };

  // src/media/turbo.js
  var getTurboVideoId = (value) => {
    try {
      const u = new URL(value, location.href);
      if (!/(^|\.)turbo\.(?:cr|co)$/i.test(u.hostname)) return "";
      const match = u.pathname.match(/^\/(?:d|embed|v)\/([^/]+)/i);
      return match ? decodeURIComponent(match[1]) : "";
    } catch {
      return "";
    }
  };
  var getTurboThumbnailUrl = (value) => {
    const id = getTurboVideoId(value);
    return id ? "https://cdn.turbo.cr/thumbs/" + encodeURIComponent(id) + ".jpg" : "";
  };
  var turboPageDetailsCache = /* @__PURE__ */ new Map();
  var getTurboPageDetails = async (value) => {
    const id = getTurboVideoId(value);
    if (!id) return null;
    if (turboPageDetailsCache.has(id)) return turboPageDetailsCache.get(id);
    const promise = (async () => {
      const pages = [
        "https://turbo.cr/v/" + encodeURIComponent(id),
        "https://turbo.cr/embed/" + encodeURIComponent(id)
      ];
      for (const pageUrl of pages) {
        try {
          const response = await cyberdropRequestText(pageUrl, pageUrl);
          const html = String(response.text || "");
          const doc = new DOMParser().parseFromString(html, "text/html");
          const candidates = [];
          const addFile = (raw) => {
            if (!raw) return;
            let value2 = String(raw).trim().replace(/\\\//g, "/").replace(/&amp;/g, "&");
            if (!value2 || /^(?:data:|blob:|javascript:)/i.test(value2)) return;
            try {
              const url = new URL(value2, pageUrl);
              if (!/^https?:$/.test(url.protocol) || !/(^|\.)turbo\.cr$/i.test(url.hostname)) return;
              if (!/\.(?:mp4|m4v|mov|webm)(?:$|[?#])/i.test(url.pathname + url.search)) return;
              if (!candidates.includes(url.href)) candidates.push(url.href);
            } catch {
            }
          };
          doc.querySelectorAll("a[href],video[src],source[src],meta[content],input[value],[data-src],[data-url],[data-href]").forEach((el) => {
            ["href", "src", "content", "value", "data-src", "data-url", "data-href"].forEach((attr) => addFile(el.getAttribute(attr) || ""));
          });
          const patterns = [
            /(?:href|src|value|data-src|data-url|data-href)\s*=\s*["']([^"']+\.(?:mp4|m4v|mov|webm)(?:\?[^"']*)?)["']/ig,
            /["']([^"']+\.(?:mp4|m4v|mov|webm)(?:\?[^"']*)?)["']/ig
          ];
          for (const re of patterns) {
            let match;
            while (match = re.exec(html)) addFile(match[1]);
          }
          const bodyText = doc.body?.textContent || "";
          const directText = bodyText.match(/direct\s+file\s+link\s*[:：]?\s*((?:https?:\/\/[^\s]+)?\/[^\s]+\.(?:mp4|m4v|mov|webm)(?:\?[^\s]*)?)/i);
          if (directText) addFile(directText[1]);
          const previewUrl = extractProviderPreviewFromDocument(doc, pageUrl);
          if (candidates.length) {
            const heading = doc.querySelector("h1")?.textContent?.trim() || doc.title || "";
            return { id, url: candidates[0], pageUrl, originalPageUrl: new URL(value, location.href).href, filename: heading.replace(/^#\s*/, ""), previewUrl };
          }
          if (previewUrl) return { id, pageUrl, originalPageUrl: new URL(value, location.href).href, previewUrl };
        } catch (error) {
          console.debug("[SimpCity Media Assistant] Turbo watch-page lookup:", error?.message || error);
        }
      }
      return null;
    })();
    turboPageDetailsCache.set(id, promise);
    return promise;
  };
  var getTurboSignedMediaDetails = async (value) => {
    const id = getTurboVideoId(value);
    if (!id) return null;
    const pageUrl = "https://turbo.cr/embed/" + encodeURIComponent(id);
    const originalPageUrl = "https://turbo.cr/v/" + encodeURIComponent(id);
    const downloadPageUrl = "https://turbo.cr/d/" + encodeURIComponent(id);
    return await new Promise((resolve, reject) => {
      try {
        GM_xmlhttpRequest({
          method: "GET",
          url: "https://turbo.cr/api/sign?v=" + encodeURIComponent(id),
          headers: { Accept: "*/*", Referer: pageUrl, "Cache-Control": "no-cache", "Pragma": "no-cache" },
          timeout: 3e4,
          onload: (r) => {
            try {
              if (r.status < 200 || r.status >= 300) throw new Error("Turbo.cr signing endpoint returned HTTP " + r.status);
              const data = JSON.parse(r.responseText || "{}");
              const rawUrl = data?.url || data?.data?.url || data?.video?.url || "";
              const previewUrl = getTurboPreviewFromData(data);
              if ((typeof rawUrl !== "string" || !rawUrl.trim()) && !previewUrl) throw new Error("Turbo.cr did not provide a signed video URL or preview.");
              const mediaUrl = rawUrl ? new URL(rawUrl, pageUrl).href : "";
              if (mediaUrl && !/^https?:\/\//i.test(mediaUrl)) throw new Error("Turbo.cr returned an invalid signed video URL.");
              resolve({
                id,
                url: mediaUrl,
                pageUrl,
                originalPageUrl,
                downloadPageUrl,
                filename: data?.original_filename || data?.filename || data?.name || data?.data?.filename || data?.video?.filename || "",
                previewUrl
              });
            } catch (error) {
              reject(error);
            }
          },
          onerror: () => reject(new Error("Could not contact Turbo.cr to resolve the video.")),
          ontimeout: () => reject(new Error("Turbo.cr video resolution timed out."))
        });
      } catch (error) {
        reject(error);
      }
    });
  };
  var getTurboMediaDetails = async (value) => {
    const id = getTurboVideoId(value);
    if (!id) return null;
    try {
      const signed = await getTurboSignedMediaDetails(value);
      if (signed?.url) return signed;
    } catch (error) {
      console.debug("[SimpCity Media Assistant] Turbo signing endpoint unavailable; trying watch-page direct link:", error?.message || error);
    }
    try {
      const pageDetails = await getTurboPageDetails(value);
      if (pageDetails?.url) return {
        ...pageDetails,
        downloadPageUrl: "https://turbo.cr/d/" + encodeURIComponent(id)
      };
    } catch (error) {
      console.debug("[SimpCity Media Assistant] Turbo watch-page fallback failed:", error?.message || error);
    }
    return null;
  };

  // src/media/provider-image.js
  var providerImageObjectUrlCache = /* @__PURE__ */ new Map();
  var providerImageRequestCache = /* @__PURE__ */ new Map();
  var fetchProviderImageAsObjectUrl = (value, referer = "") => {
    const url = normalizeProviderPreviewUrl(value, referer || location.href);
    if (!url || /^(?:data:|blob:)/i.test(url)) return Promise.resolve(url || "");
    if (providerImageObjectUrlCache.has(url)) return Promise.resolve(providerImageObjectUrlCache.get(url));
    if (providerImageRequestCache.has(url)) return providerImageRequestCache.get(url);
    const promise = new Promise((resolve) => {
      const finish = (payload, headerType = "") => {
        const verify = async () => {
          let bytes = null;
          let type = String(headerType || "").split(";")[0].trim().toLowerCase();
          try {
            if (payload && typeof payload.size === "number" && typeof payload.slice === "function") {
              type = type || String(payload.type || "").toLowerCase();
              bytes = new Uint8Array(await payload.slice(0, 32).arrayBuffer());
            } else if (payload instanceof ArrayBuffer) {
              bytes = new Uint8Array(payload.slice(0, 32));
            } else if (ArrayBuffer.isView(payload)) {
              bytes = new Uint8Array(payload.buffer, payload.byteOffset, Math.min(payload.byteLength, 32));
            } else if (typeof payload === "string" && payload.length) {
              const limit = Math.min(payload.length, 32);
              bytes = new Uint8Array(limit);
              for (let i = 0; i < limit; i++) bytes[i] = payload.charCodeAt(i) & 255;
            }
          } catch {
          }
          if (!bytes || !bytes.length) {
            resolve("");
            return;
          }
          if (!(type && type.startsWith("image/"))) {
            if (bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255) type = "image/jpeg";
            else if (bytes[0] === 137 && bytes[1] === 80 && bytes[2] === 78 && bytes[3] === 71) type = "image/png";
            else if (bytes[0] === 71 && bytes[1] === 73 && bytes[2] === 70) type = "image/gif";
            else if (bytes[0] === 82 && bytes[1] === 73 && bytes[2] === 70 && bytes[8] === 87 && bytes[9] === 69 && bytes[10] === 66 && bytes[11] === 80) type = "image/webp";
            else if (bytes.length >= 12 && String.fromCharCode(...bytes.slice(4, 8)) === "ftyp" && /avif|avis/.test(String.fromCharCode(...bytes.slice(8, 16)))) type = "image/avif";
            else if (bytes[0] === 66 && bytes[1] === 77) type = "image/bmp";
            else if (String.fromCharCode(...bytes.slice(0, 5)).toLowerCase() === "<svg " || String.fromCharCode(...bytes.slice(0, 4)).toLowerCase() === "<svg") type = "image/svg+xml";
          }
          if (!type || !type.startsWith("image/")) {
            resolve("");
            return;
          }
          try {
            let imageBlob;
            if (payload && typeof payload.size === "number" && typeof payload.slice === "function") {
              imageBlob = payload.type && String(payload.type).startsWith("image/") ? payload : new Blob([payload], { type });
            } else {
              imageBlob = new Blob([payload], { type });
            }
            if (!imageBlob.size) {
              resolve("");
              return;
            }
            const objectUrl = URL.createObjectURL(imageBlob);
            providerImageObjectUrlCache.set(url, objectUrl);
            resolve(objectUrl);
          } catch {
            resolve("");
          }
        };
        verify();
      };
      try {
        GM_xmlhttpRequest({
          method: "GET",
          url,
          headers: { Accept: "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8", ...referer ? { Referer: referer, Origin: "https://turbo.cr" } : {} },
          responseType: "arraybuffer",
          timeout: 2e4,
          anonymous: false,
          onload: (r) => {
            if (r.status < 200 || r.status >= 300) {
              resolve("");
              return;
            }
            const headerType = String(r.responseHeaders || "").match(/(?:^|\r?\n)content-type\s*:\s*([^;\r\n]+)/i)?.[1] || "";
            const response = r.response ?? r.responseBlob ?? r.responseText ?? null;
            finish(response, headerType);
          },
          onerror: () => resolve(""),
          ontimeout: () => resolve("")
        });
      } catch {
        resolve("");
      }
    });
    providerImageRequestCache.set(url, promise);
    promise.then((result) => {
      if (!result) providerImageRequestCache.delete(url);
    });
    return promise;
  };
  var fetchTurboThumbnailAsObjectUrl = (id) => {
    if (!id) return Promise.resolve("");
    const url = getTurboThumbnailUrl("https://turbo.cr/embed/" + encodeURIComponent(id));
    return fetchProviderImageAsObjectUrl(url, "https://turbo.cr/embed/" + encodeURIComponent(id));
  };

  // src/media/cache.js
  var rgCache = /* @__PURE__ */ new Map();
  var originalCache = /* @__PURE__ */ new Map();
  try {
    const c = GM_getValue("goonboxOriginalUrlCache", {});
    if (c && typeof c === "object" && !Array.isArray(c)) state.persistedOriginalCache = c;
  } catch {
  }

  // src/media/redgifs.js
  var redgifsRequest = (url, headers = {}) => new Promise((resolve, reject) => {
    try {
      GM_xmlhttpRequest({
        method: "GET",
        url,
        headers: { Accept: "application/json", ...headers },
        timeout: 15e3,
        onload: (r) => {
          if (r.status >= 200 && r.status < 300) resolve(r.responseText);
          else reject(new Error("RedGIFs HTTP " + r.status));
        },
        onerror: () => reject(new Error("RedGIFs connection failed")),
        ontimeout: () => reject(new Error("RedGIFs request timed out"))
      });
    } catch (error) {
      reject(error);
    }
  });
  var getRedgifsMeta = (id) => {
    if (rgCache.has(id)) return rgCache.get(id);
    const promise = (async () => {
      for (let attempt = 0; attempt < 2; attempt++) {
        try {
          if (!state.rgToken || Date.now() - state.rgTokenAt > 6 * 60 * 60 * 1e3) {
            const auth = JSON.parse(await redgifsRequest("https://api.redgifs.com/v2/auth/temporary"));
            state.rgToken = auth?.token || "";
            state.rgTokenAt = Date.now();
            if (!state.rgToken) throw new Error("RedGIFs token unavailable");
          }
          const data = JSON.parse(await redgifsRequest(
            "https://api.redgifs.com/v2/gifs/" + encodeURIComponent(id),
            { Authorization: "Bearer " + state.rgToken }
          ));
          const gif = data?.gif;
          const urls = gif?.urls || {};
          const mp4 = urls.hd || urls.sd || "";
          if (!mp4) throw new Error("RedGIFs video URL unavailable");
          const previewUrl = normalizeProviderPreviewUrl(urls.poster || urls.thumbnail || urls.vthumbnail || gif.poster || gif.thumbnail || gif.poster_url || gif.thumbnail_url, "https://www.redgifs.com/");
          return {
            id,
            mp4,
            quality: urls.hd ? "HD" : "SD",
            previewUrl,
            width: gif.width || 0,
            height: gif.height || 0,
            duration: gif.duration || 0,
            page: "https://www.redgifs.com/watch/" + id
          };
        } catch (error) {
          state.rgToken = "";
          if (attempt === 1) console.warn("[SimpCity Media Assistant] RedGIFs:", error);
        }
      }
      return null;
    })();
    rgCache.set(id, promise);
    return promise;
  };

  // src/media/preview.js
  var normalizeProviderPreviewUrl = (value, baseUrl) => {
    if (!value) return "";
    const raw = String(value).trim().replace(/^url\([\"']?|[\"']?\)$/g, "").replace(/&amp;/g, "&");
    if (!raw || /^(?:data:|blob:|javascript:)/i.test(raw)) return "";
    try {
      const url = new URL(raw, baseUrl || location.href);
      return ["http:", "https:"].includes(url.protocol) ? url.href : "";
    } catch {
      return "";
    }
  };
  var extractProviderPreviewFromDocument = (doc, baseUrl) => {
    if (!doc) return "";
    const selectors = [
      'meta[property="og:image"]',
      'meta[property="og:image:secure_url"]',
      'meta[name="twitter:image"]',
      'meta[name="twitter:image:src"]',
      'meta[property="og:video:thumbnail"]',
      'meta[itemprop="thumbnailUrl"]',
      "video[poster]",
      "video[data-poster]",
      "img[data-preview]",
      "img[data-thumbnail]",
      "img[data-thumb]",
      'img[class*="preview" i]',
      'img[class*="thumb" i]',
      'img[class*="poster" i]'
    ];
    for (const selector of selectors) {
      let node = null;
      try {
        node = doc.querySelector(selector);
      } catch {
      }
      if (!node) continue;
      const raw = node.tagName === "VIDEO" ? node.getAttribute("poster") || node.getAttribute("data-poster") : node.tagName === "IMG" ? node.currentSrc || node.getAttribute("src") || node.getAttribute("data-src") || node.getAttribute("data-original") || node.getAttribute("data-thumbnail") || node.getAttribute("data-thumb") : node.getAttribute("content") || node.getAttribute("href");
      const url = normalizeProviderPreviewUrl(raw, baseUrl);
      if (url) return url;
    }
    const html = doc.documentElement?.innerHTML || "";
    const patterns = [
      /[\"'](?:poster|thumbnail|thumbnail_url|thumb_url|preview|preview_url|cover_url)[\"']\s*:\s*[\"']([^\"']+)[\"']/i,
      /(?:poster|thumbnail|preview)(?:Url|URL)?\s*[:=]\s*[\"']([^\"']+)[\"']/i
    ];
    for (const pattern of patterns) {
      const match = html.match(pattern);
      if (match) {
        const url = normalizeProviderPreviewUrl(match[1], baseUrl);
        if (url) return url;
      }
    }
    return "";
  };
  var providerPreviewPageCache = /* @__PURE__ */ new Map();
  var fetchProviderPagePreview = (value) => {
    const pageUrl = normalizeProviderPreviewUrl(value, location.href);
    if (!pageUrl || /\.(?:mp4|m4v|mov|webm|m3u8|gif|jpe?g|png|webp)(?:$|[?#])/i.test(pageUrl)) return Promise.resolve("");
    if (providerPreviewPageCache.has(pageUrl)) return providerPreviewPageCache.get(pageUrl);
    const promise = new Promise((resolve) => {
      try {
        GM_xmlhttpRequest({
          method: "GET",
          url: pageUrl,
          headers: { Accept: "text/html,application/xhtml+xml;q=0.9,*/*;q=0.8" },
          responseType: "text",
          timeout: 18e3,
          anonymous: false,
          onload: (response) => {
            if (response.status < 200 || response.status >= 400) {
              resolve("");
              return;
            }
            try {
              const doc = new DOMParser().parseFromString(String(response.responseText || ""), "text/html");
              resolve(extractProviderPreviewFromDocument(doc, pageUrl));
            } catch {
              resolve("");
            }
          },
          onerror: () => resolve(""),
          ontimeout: () => resolve("")
        });
      } catch {
        resolve("");
      }
    });
    providerPreviewPageCache.set(pageUrl, promise);
    return promise;
  };
  var getTurboPreviewFromData = (data) => {
    const queue = [{ value: data, depth: 0 }];
    const visited = /* @__PURE__ */ new Set();
    const keys = ["poster", "poster_url", "posterUrl", "thumbnail", "thumbnail_url", "thumbnailUrl", "thumb", "thumb_url", "thumbUrl", "preview", "preview_url", "previewUrl", "vthumbnail", "cover", "cover_url", "coverUrl", "image", "image_url", "imageUrl"];
    while (queue.length) {
      const entry = queue.shift();
      const value = entry?.value;
      if (!value || typeof value !== "object" || visited.has(value) || entry.depth > 5) continue;
      visited.add(value);
      for (const key of keys) {
        const raw = value[key];
        if (typeof raw === "string") {
          const normalized = normalizeProviderPreviewUrl(raw, "https://turbo.cr/");
          if (normalized) return normalized;
        }
      }
      if (Array.isArray(value)) {
        for (const child of value) if (child && typeof child === "object") queue.push({ value: child, depth: entry.depth + 1 });
      } else {
        for (const child of Object.values(value)) if (child && typeof child === "object") queue.push({ value: child, depth: entry.depth + 1 });
      }
    }
    return "";
  };
  var resolveExistingProviderPreview = async (item) => {
    if (!item) return "";
    const immediate = downloadItemPreview(item);
    const initialCandidates = [];
    try {
      initialCandidates.push(...getMediaSourceCandidates(item));
    } catch {
    }
    const baseSource = getMediaSource(item?._generatedVideo || item?.el);
    if (baseSource && !initialCandidates.includes(baseSource)) initialCandidates.unshift(baseSource);
    const turboCandidate = initialCandidates.find((candidate) => getTurboVideoId(candidate));
    if (immediate && !turboCandidate) return immediate;
    if (item.kind === "redgifs" && item.id) {
      try {
        const meta = item._rgMeta || await getRedgifsMeta(item.id);
        if (meta) {
          item._rgMeta = meta;
          if (meta.previewUrl) {
            const preview = await fetchProviderImageAsObjectUrl(meta.previewUrl, meta.page || "https://www.redgifs.com/");
            const result = preview || meta.previewUrl;
            item._existingPreviewSource = result;
            if (item.el instanceof Element) existingMediaPreviewCache.set(item.el, result);
            return result;
          }
        }
      } catch {
      }
    }
    for (const candidate of initialCandidates) {
      const turboId = getTurboVideoId(candidate);
      if (turboId) {
        const embedUrl = "https://turbo.cr/embed/" + encodeURIComponent(turboId);
        const pageUrl = "https://turbo.cr/v/" + encodeURIComponent(turboId);
        try {
          const sourcePagePreview = await fetchProviderPagePreview(candidate);
          if (sourcePagePreview) {
            const result = sourcePagePreview;
            item._turboDetails = { ...item._turboDetails || {}, id: turboId, pageUrl: candidate, previewUrl: result };
            item._existingPreviewSource = result;
            if (item.el instanceof Element) existingMediaPreviewCache.set(item.el, result);
            return result;
          }
        } catch {
        }
        let details = null;
        try {
          details = await getTurboPageDetails(candidate);
        } catch {
        }
        item._turboDetails = details || item._turboDetails || { id: turboId, pageUrl: embedUrl };
        let previewUrl = details?.previewUrl || "";
        if (previewUrl) {
          const fetched = await fetchProviderImageAsObjectUrl(previewUrl, details?.pageUrl || embedUrl);
          const result = fetched || previewUrl;
          item._existingPreviewSource = result;
          if (item.el instanceof Element) existingMediaPreviewCache.set(item.el, result);
          return result;
        }
        try {
          const signed = await getTurboSignedMediaDetails(candidate);
          if (signed?.previewUrl) {
            const fetched = await fetchProviderImageAsObjectUrl(signed.previewUrl, embedUrl);
            const result = fetched || signed.previewUrl;
            item._turboDetails = { ...item._turboDetails || {}, ...signed };
            item._existingPreviewSource = result;
            if (item.el instanceof Element) existingMediaPreviewCache.set(item.el, result);
            return result;
          }
        } catch {
        }
        try {
          const metadataPreview = await fetchProviderPagePreview(embedUrl) || await fetchProviderPagePreview(pageUrl);
          if (metadataPreview) {
            const fetched = await fetchProviderImageAsObjectUrl(metadataPreview, embedUrl);
            const result = fetched || metadataPreview;
            item._turboDetails = { ...item._turboDetails || {}, id: turboId, pageUrl: embedUrl, previewUrl: result };
            item._existingPreviewSource = result;
            if (item.el instanceof Element) existingMediaPreviewCache.set(item.el, result);
            return result;
          }
        } catch {
        }
        const thumbnail = await fetchTurboThumbnailAsObjectUrl(turboId);
        if (thumbnail) {
          item._turboDetails = { ...item._turboDetails || {}, id: turboId, previewUrl: thumbnail };
          item._existingPreviewSource = thumbnail;
          if (item.el instanceof Element) existingMediaPreviewCache.set(item.el, thumbnail);
          return thumbnail;
        }
        const directThumbnail = getTurboThumbnailUrl(embedUrl);
        if (directThumbnail) {
          item._turboDetails = { ...item._turboDetails || {}, id: turboId, previewUrl: directThumbnail };
          item._existingPreviewSource = directThumbnail;
          if (item.el instanceof Element) existingMediaPreviewCache.set(item.el, directThumbnail);
          return directThumbnail;
        }
        continue;
      }
      if (getCyberdropFileId(candidate)) {
        try {
          const details = await getCyberdropMediaDetails(candidate);
          if (details?.previewUrl) {
            const fetched = await fetchProviderImageAsObjectUrl(details.previewUrl, details.pageUrl || "https://cyberdrop.cr/");
            const result = fetched || details.previewUrl;
            item._cyberdropDetails = details;
            item._existingPreviewSource = result;
            if (item.el instanceof Element) existingMediaPreviewCache.set(item.el, result);
            return result;
          }
          const preview = await fetchProviderPagePreview(details?.pageUrl || getCyberdropPageUrl(getCyberdropFileId(candidate)));
          if (preview) {
            const fetched = await fetchProviderImageAsObjectUrl(preview, details?.pageUrl || "https://cyberdrop.cr/");
            const result = fetched || preview;
            item._cyberdropDetails = details || {};
            item._existingPreviewSource = result;
            if (item.el instanceof Element) existingMediaPreviewCache.set(item.el, result);
            return result;
          }
        } catch {
        }
      }
      if (getBunkrFileId(candidate)) {
        const preview = await fetchProviderPagePreview(candidate);
        if (preview) {
          const fetched = await fetchProviderImageAsObjectUrl(preview, candidate);
          const result = fetched || preview;
          item._existingPreviewSource = result;
          if (item.el instanceof Element) existingMediaPreviewCache.set(item.el, result);
          return result;
        }
      }
      const url = normalizeProviderPreviewUrl(candidate, location.href);
      if (url && !/\.(?:mp4|m4v|mov|webm|m3u8|gif|jpe?g|png|webp)(?:$|[?#])/i.test(url)) {
        const preview = await fetchProviderPagePreview(url);
        if (preview) {
          const fetched = await fetchProviderImageAsObjectUrl(preview, url);
          const result = fetched || preview;
          item._existingPreviewSource = result;
          if (item.el instanceof Element) existingMediaPreviewCache.set(item.el, result);
          return result;
        }
      }
    }
    return immediate || "";
  };

  // src/features/image-urls.js
  var waitForThreadImages = () => new Promise((resolve) => {
    const start = Date.now();
    const check = () => {
      if (!isThreadPage()) return resolve([]);
      const imgs = $$("img.bbImage");
      const media = $$(
        'iframe.saint-iframe,iframe[src*="redgifs.com"],iframe[data-src*="redgifs.com"],.generic2wide-iframe-div[onclick*="redgifs.com/ifr"],a[href*="redgifs.com/watch"],.bbWrapper iframe[src*="turbo.cr"],iframe[src*="turbo.co"],.bbWrapper iframe[data-src*="turbo.cr"],iframe[data-src*="turbo.co"],.message-body iframe[src*="/embed/"],.message-body iframe[data-src*="/embed/"],.bbMediaWrapper iframe,.message-body video,.message-attachments video,article.message--post video,.message-body a[href*=".mp4"],.message-attachments a[href*=".mp4"],.message-body a[href*=".webm"],.message-attachments a[href*=".webm"]'
      );
      if (imgs.length || media.length) return resolve(imgs);
      if (Date.now() - start >= TW) return resolve([]);
      setTimeout(check, 100);
    };
    check();
  });
  var decodeThreadRedirect = (value) => {
    try {
      const u = new URL(value, location.href);
      const encoded = u.searchParams.get("to");
      if (!encoded || u.searchParams.get("m") !== "b64") return value;
      let b = encoded.replace(/ /g, "+").replace(/-/g, "+").replace(/_/g, "/");
      b += "=".repeat((4 - b.length % 4) % 4);
      const bytes = Uint8Array.from(
        atob(b),
        (c) => c.charCodeAt(0)
      );
      return new TextDecoder().decode(bytes);
    } catch {
      return value;
    }
  };
  var getGoonboxImageId = (image) => {
    const anchor = image?.closest("a[href]");
    const candidates = [
      anchor?.getAttribute("href"),
      image?.getAttribute("data-url"),
      image?.getAttribute("data-src"),
      image?.getAttribute("src"),
      image?.currentSrc,
      image?.src
    ].filter(Boolean);
    for (const candidate of candidates) {
      try {
        const u = new URL(decodeThreadRedirect(candidate), location.href);
        if (!/(^|\.)goonbox\.cr$/i.test(u.hostname)) continue;
        const match = u.pathname.match(/\/img\/([^/]+)/i);
        if (match) return decodeURIComponent(match[1]);
      } catch {
      }
    }
    return "";
  };
  var getGoonboxPageUrl = (image, id) => {
    if (id) return "https://goonbox.cr/img/" + encodeURIComponent(id);
    const anchor = image?.closest("a[href]");
    if (anchor) {
      try {
        const u = new URL(decodeThreadRedirect(anchor.href), location.href);
        if (/(^|\.)goonbox\.cr$/i.test(u.hostname) && /^\/img\//i.test(u.pathname)) {
          return u.href;
        }
      } catch {
      }
    }
    return "";
  };
  var cacheSaveTimer = null;
  var saveOriginalCache = () => {
    clearTimeout(cacheSaveTimer);
    cacheSaveTimer = setTimeout(() => {
      try {
        GM_setValue("goonboxOriginalUrlCache", state.persistedOriginalCache);
      } catch {
      }
    }, 1e3);
  };
  var requestGoonboxOriginal = (id, pageUrl, { refresh = false } = {}) => {
    if (refresh) {
      delete state.persistedOriginalCache[id];
      originalCache.delete(id);
    }
    if (!refresh && state.persistedOriginalCache[id]) {
      return Promise.resolve(state.persistedOriginalCache[id]);
    }
    if (!refresh && originalCache.has(id)) {
      return originalCache.get(id);
    }
    const promise = (async () => {
      const once = () => new Promise((resolve) => {
        try {
          GM_xmlhttpRequest({
            method: "GET",
            url: "https://goonbox.cr/api/images/" + encodeURIComponent(id),
            headers: {
              Accept: "application/json",
              Referer: pageUrl || "https://goonbox.cr/"
            },
            timeout: 15e3,
            onload: (r) => {
              try {
                if (r.status < 200 || r.status >= 300) return resolve("");
                const d = JSON.parse(r.responseText || "{}");
                const raw = d?.image?.original_url || d?.original_url || d?.image?.url || "";
                if (typeof raw !== "string" || !raw.trim()) return resolve("");
                const u = new URL(raw, "https://goonbox.cr/");
                resolve(/^https?:$/.test(u.protocol) ? u.href : "");
              } catch {
                resolve("");
              }
            },
            onerror: () => resolve(""),
            ontimeout: () => resolve("")
          });
        } catch {
          resolve("");
        }
      });
      for (let i = 0; i < 2; i++) {
        const url = await once();
        if (url) {
          state.persistedOriginalCache[id] = url;
          const keys = Object.keys(state.persistedOriginalCache);
          if (keys.length > 1500) {
            keys.slice(0, keys.length - 1500).forEach((k) => {
              delete state.persistedOriginalCache[k];
            });
          }
          saveOriginalCache();
          return url;
        }
        if (i === 0) await delay(400);
      }
      return "";
    })();
    originalCache.set(id, promise);
    return promise;
  };
  var goonboxPageResolutionCache = /* @__PURE__ */ new Map();
  var normalizeGoonboxDownloadUrl = (raw, baseUrl = "https://goonbox.cr/") => {
    if (!raw) return "";
    try {
      let value = String(raw).trim().replace(/&amp;/gi, "&").replace(/\\u0026/gi, "&").replace(/\\\//g, "/").replace(/^['\"]|['\"]$/g, "");
      const absolute = value.startsWith("//") ? "https:" + value : value;
      const url = new URL(absolute, baseUrl);
      if (!/^https?:$/.test(url.protocol)) return "";
      if (!/^simp\d+\.cuckcapital\.cr$/i.test(url.hostname)) return "";
      if (!/^\/(?:images\d*|panda)\//i.test(url.pathname)) return "";
      return url.href;
    } catch {
      return "";
    }
  };
  var extractGoonboxDownloadUrl = (html) => {
    if (typeof html !== "string" || !html) return "";
    const decoded = html.replace(/&amp;/gi, "&").replace(/\\u0026/gi, "&").replace(/\\\//g, "/").replace(/\u003a/gi, ":").replace(/\u002f/gi, "/");
    const candidates = [];
    const add = (value) => {
      const normalized = normalizeGoonboxDownloadUrl(value);
      if (normalized && !candidates.includes(normalized)) candidates.push(normalized);
    };
    try {
      const doc = new DOMParser().parseFromString(decoded, "text/html");
      doc.querySelectorAll("a[href],img[src],source[src],video[src],a[data-href],a[data-url],[data-download-url],[data-url]").forEach((node) => {
        ["href", "src", "data-href", "data-url", "data-download-url", "content"].forEach((attr) => add(node.getAttribute(attr)));
      });
    } catch {
    }
    const directUrlPattern = /https?:\/\/simp\d+\.cuckcapital\.cr\/(?:images\d*|panda)\/[^\s"'<>\\]+/gi;
    for (const match of decoded.matchAll(directUrlPattern)) add(match[0]);
    return candidates[0] || "";
  };
  var requestGoonboxPageOriginal = (id, pageUrl, { refresh = false } = {}) => {
    const page = pageUrl || (id ? "https://goonbox.cr/img/" + encodeURIComponent(id) : "");
    if (!page) return Promise.resolve("");
    const cacheKey = id || page;
    if (refresh) goonboxPageResolutionCache.delete(cacheKey);
    if (!refresh && goonboxPageResolutionCache.has(cacheKey)) return goonboxPageResolutionCache.get(cacheKey);
    const promise = new Promise((resolve) => {
      try {
        GM_xmlhttpRequest({
          method: "GET",
          url: page,
          responseType: "text",
          headers: { Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", Referer: location.href },
          timeout: 2e4,
          onload: (r) => {
            const finalUrl = normalizeGoonboxDownloadUrl(r.finalUrl || "");
            if (finalUrl) {
              resolve(finalUrl);
              return;
            }
            if (r.status < 200 || r.status >= 400) {
              resolve("");
              return;
            }
            resolve(extractGoonboxDownloadUrl(String(r.responseText || "")));
          },
          onerror: () => resolve(""),
          ontimeout: () => resolve("")
        });
      } catch {
        resolve("");
      }
    });
    const cachedPromise = promise.then((result) => {
      if (!result) goonboxPageResolutionCache.delete(cacheKey);
      return result;
    });
    goonboxPageResolutionCache.set(cacheKey, cachedPromise);
    return cachedPromise;
  };

  // src/media/pixhost.js
  var pixhostResolutionCache = /* @__PURE__ */ new Map();
  var PIXHOST_DOMAIN_RE = /(?:^|\.)pixhost\.(?:cc|to|st)$/i;
  var PIXHOST_ORIGINAL_HOST_RE = /^img\d+\.pixhost\.(?:cc|to|st)$/i;
  var normalizePixhostOriginalUrl = (raw, baseUrl = location.href) => {
    if (!raw) return "";
    try {
      const value = String(raw).trim().replace(/&amp;/gi, "&").replace(/\\\//g, "/").replace(/^['\"]|['\"]$/g, "");
      const url = new URL(value, baseUrl);
      if (!/^https?:$/.test(url.protocol)) return "";
      if (!PIXHOST_ORIGINAL_HOST_RE.test(url.hostname)) return "";
      if (!/^\/images\//i.test(url.pathname)) return "";
      return url.href;
    } catch {
      return "";
    }
  };
  var getPixhostImagePageUrl = (image) => {
    const candidates = [
      image?.closest("a[href]")?.getAttribute("href"),
      image?.getAttribute("data-page-url"),
      image?.getAttribute("data-original-url"),
      image?.getAttribute("data-url"),
      image?.getAttribute("data-src"),
      image?.currentSrc,
      image?.getAttribute("src")
    ].filter(Boolean);
    for (const raw of candidates) {
      try {
        const url = new URL(decodeThreadRedirect(raw), location.href);
        if (!PIXHOST_DOMAIN_RE.test(url.hostname)) continue;
        if (/^\/show\/\d+\//i.test(url.pathname)) return url.href;
      } catch {
      }
    }
    return "";
  };
  var pixhostOriginalFromThumbnail = (raw) => {
    if (!raw) return "";
    try {
      const url = new URL(raw, location.href);
      const match = url.hostname.match(/^t(\d+)\.pixhost\.(cc|to|st)$/i);
      if (!match || !/^\/thumbs\//i.test(url.pathname)) return "";
      url.hostname = "img" + match[1] + ".pixhost." + match[2].toLowerCase();
      url.pathname = url.pathname.replace(/^\/thumbs\//i, "/images/");
      return normalizePixhostOriginalUrl(url.href, url.href);
    } catch {
      return "";
    }
  };
  var extractPixhostOriginalUrl = (html) => {
    if (typeof html !== "string" || !html) return "";
    const decoded = html.replace(/&amp;/gi, "&").replace(/\\\//g, "/").replace(/\\u002f/gi, "/");
    const candidates = [];
    const add = (value) => {
      const url = normalizePixhostOriginalUrl(value, "https://pixhost.cc/");
      if (url && !candidates.includes(url)) candidates.push(url);
    };
    try {
      const doc = new DOMParser().parseFromString(decoded, "text/html");
      const nodes = doc.querySelectorAll(
        '.image-img, #image, #show_image, img.image-center, img[src*="/images/"], a[href*="/images/"], meta[property="og:image"], meta[name="twitter:image"]'
      );
      nodes.forEach((node) => {
        ["src", "data-src", "data-original", "href", "content"].forEach((attr) => add(node.getAttribute(attr)));
      });
    } catch {
    }
    const pattern = /(?:https?:)?\\?\/\\?\/img\d+\.pixhost\.(?:cc|to|st)\/images\/[^\s"'<>\\]+/ig;
    for (const match of decoded.matchAll(pattern)) add(match[0].replace(/\\\//g, "/"));
    return candidates[0] || "";
  };
  var requestPixhostOriginal = (pageUrl, { refresh = false } = {}) => {
    if (!pageUrl) return Promise.resolve("");
    if (!refresh && pixhostResolutionCache.has(pageUrl)) return pixhostResolutionCache.get(pageUrl);
    const promise = new Promise((resolve) => {
      try {
        GM_xmlhttpRequest({
          method: "GET",
          url: pageUrl,
          responseType: "text",
          headers: { Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8", Referer: location.href },
          timeout: 18e3,
          onload: (r) => {
            if (r.status < 200 || r.status >= 400) {
              resolve("");
              return;
            }
            const result = normalizePixhostOriginalUrl(r.finalUrl || "") || extractPixhostOriginalUrl(String(r.responseText || ""));
            resolve(result);
          },
          onerror: () => resolve(""),
          ontimeout: () => resolve("")
        });
      } catch {
        resolve("");
      }
    });
    const cached = promise.then((result) => {
      if (!result) pixhostResolutionCache.delete(pageUrl);
      return result;
    });
    pixhostResolutionCache.set(pageUrl, cached);
    return cached;
  };
  var getPixhostImageDetails = async (image, { resolvePage = true, refresh = false } = {}) => {
    const pageUrl = getPixhostImagePageUrl(image);
    const sources = [
      image?.currentSrc,
      image?.getAttribute("src"),
      image?.src,
      image?.getAttribute("data-original"),
      image?.getAttribute("data-url"),
      image?.getAttribute("data-src")
    ].filter(Boolean);
    for (const raw of sources) {
      const direct = normalizePixhostOriginalUrl(raw, location.href);
      if (direct) return { url: direct, referer: pageUrl || location.href, pageUrl, pixhost: true };
    }
    for (const raw of sources) {
      const direct = pixhostOriginalFromThumbnail(raw);
      if (direct) return { url: direct, referer: pageUrl || location.href, pageUrl, pixhost: true, fromThumbnail: true };
    }
    if (pageUrl && resolvePage) {
      const direct = await requestPixhostOriginal(pageUrl, { refresh });
      if (direct) return { url: direct, referer: pageUrl, pageUrl, pixhost: true };
    }
    return null;
  };
  var getImageDownloadDetails = async (image, { resolvePage = true, refresh = false } = {}) => {
    const pixhost = await getPixhostImageDetails(image, { resolvePage: true, refresh });
    if (pixhost) return pixhost;
    const id = getGoonboxImageId(image);
    const page = getGoonboxPageUrl(image, id);
    if (id) {
      const apiUrl = await requestGoonboxOriginal(id, page, { refresh });
      if (apiUrl) {
        const normalized = normalizeGoonboxDownloadUrl(apiUrl, page) || apiUrl;
        return { url: normalized, referer: page || "https://goonbox.cr/", pageUrl: page, goonbox: true, id };
      }
      if (resolvePage) {
        const pageUrl = await requestGoonboxPageOriginal(id, page, { refresh });
        if (pageUrl) return { url: pageUrl, referer: page || "https://goonbox.cr/", pageUrl: page, goonbox: true, id };
      }
    }
    const list = [
      image?.currentSrc,
      image?.getAttribute("src"),
      image?.src,
      image?.getAttribute("data-url"),
      image?.getAttribute("data-src")
    ].filter(Boolean);
    const src = list.find((value) => {
      try {
        const url2 = new URL(value, location.href);
        return !(/(^|\.)goonbox\.cr$/i.test(url2.hostname) && /^\/img\//i.test(url2.pathname));
      } catch {
        return true;
      }
    }) || "";
    const url = legacyFullSizeUrl(src);
    let isGoonbox = false;
    try {
      isGoonbox = /^simp\d+\.cuckcapital\.cr$/i.test(new URL(url).hostname) && /^\/(?:images\d*|panda)\//i.test(new URL(url).pathname);
    } catch {
    }
    return { url, referer: isGoonbox ? page || "https://goonbox.cr/" : location.href, pageUrl: page, goonbox: isGoonbox, id };
  };
  var legacyFullSizeUrl = (url) => String(url || "").replace(/\.(?:md|th)\./i, ".");
  var getImageTarget = async (image, options = {}) => {
    const details = await getImageDownloadDetails(image, { resolvePage: false, ...options });
    return details?.url || "";
  };

  // src/downloads/engine.js
  var delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var filenameFromUrl = (url) => {
    try {
      let name = decodeURIComponent(
        new URL(url).pathname.split("/").pop() || "image"
      );
      return name.replace(
        /[<>:"/\\|?*\x00-\x1F]/g,
        "_"
      ) || "SimpCity-Image";
    } catch {
      return "SimpCity-Image";
    }
  };
  var extensionFromMime = (mime) => ({
    "image/jpeg": "jpg",
    "image/jpg": "jpg",
    "image/png": "png",
    "image/gif": "gif",
    "image/webp": "webp",
    "image/avif": "avif",
    "image/bmp": "bmp",
    "image/tiff": "tiff",
    "image/svg+xml": "svg",
    "video/mp4": "mp4",
    "video/webm": "webm",
    "video/quicktime": "mov",
    "video/x-m4v": "m4v",
    "video/mpeg": "mpg"
  })[String(mime || "").split(";")[0].trim().toLowerCase()] || "jpg";
  var responseHeader = (headers, name) => {
    const escaped = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const match = String(headers || "").match(
      new RegExp("^" + escaped + ":\\s*(.+)$", "im")
    );
    return match ? match[1].trim() : "";
  };
  var fetchMediaBlob = (url, referer, extraHeaders = {}) => new Promise((resolve, reject) => {
    try {
      GM_xmlhttpRequest({
        method: "GET",
        url,
        responseType: "blob",
        headers: {
          Accept: "image/avif,image/webp,image/apng,image/*,video/*,*/*;q=0.8",
          Referer: referer || location.href,
          ...extraHeaders
        },
        timeout: 6e4,
        onload: (r) => {
          try {
            if (r.status < 200 || r.status >= 300) {
              reject(new Error("Media server returned HTTP " + r.status));
              return;
            }
            let blob = r.response;
            if (!(blob instanceof Blob)) {
              blob = new Blob(
                [blob || r.responseText],
                {
                  type: responseHeader(r.responseHeaders, "content-type") || "application/octet-stream"
                }
              );
            }
            if (!blob.size) {
              reject(new Error("The media server returned an empty file."));
              return;
            }
            if (blob.type === "text/html") {
              reject(new Error("The server returned a webpage instead of a media file."));
              return;
            }
            resolve({
              blob,
              contentType: blob.type || responseHeader(r.responseHeaders, "content-type"),
              contentDisposition: responseHeader(r.responseHeaders, "content-disposition")
            });
          } catch (error) {
            reject(error);
          }
        },
        onerror: () => reject(new Error("Could not contact the media server.")),
        ontimeout: () => reject(new Error("The download request timed out."))
      });
    } catch (error) {
      reject(error);
    }
  });
  var saveMediaBlob = (blob, name) => new Promise((resolve, reject) => {
    let finished = false;
    let objectUrl = "";
    const cleanup = () => {
      if (objectUrl) {
        setTimeout(() => {
          URL.revokeObjectURL(objectUrl);
        }, 6e4);
        objectUrl = "";
      }
    };
    const done = () => {
      if (finished) return;
      finished = true;
      cleanup();
      resolve();
    };
    const fallback = () => {
      if (finished) return;
      try {
        if (!objectUrl) {
          objectUrl = URL.createObjectURL(blob);
        }
        const link = document.createElement("a");
        link.href = objectUrl;
        link.download = name;
        link.style.display = "none";
        document.documentElement.appendChild(link);
        link.click();
        link.remove();
        done();
      } catch (error) {
        if (!finished) {
          finished = true;
          cleanup();
          reject(error);
        }
      }
    };
    try {
      objectUrl = URL.createObjectURL(blob);
      GM_download({
        url: objectUrl,
        name,
        saveAs: false,
        onload: done,
        onerror: fallback,
        ontimeout: fallback,
        onabort: () => {
          if (!finished) {
            finished = true;
            cleanup();
            reject(new Error("Download cancelled."));
          }
        }
      });
    } catch {
      fallback();
    }
  });
  var fetchResolvedImageBlob = async (details) => {
    if (!details?.url) throw new Error("Could not resolve the original image URL.");
    try {
      return await fetchMediaBlob(details.url, details.referer || details.pageUrl || location.href, details.goonbox ? { Origin: "https://goonbox.cr" } : {});
    } catch (firstError) {
      if (details.pixhost && details.pageUrl) {
        const refreshed = await requestPixhostOriginal(details.pageUrl, { refresh: true });
        if (refreshed && refreshed !== details.url) {
          try {
            const result = await fetchMediaBlob(refreshed, details.pageUrl);
            details.url = refreshed;
            return result;
          } catch (secondError) {
            throw new Error("Pixhost original image download failed: " + (secondError?.message || firstError?.message || "unknown error"));
          }
        }
        throw new Error("Pixhost original image could not be retrieved: " + (firstError?.message || "unknown error"));
      }
      throw firstError;
    }
  };
  var getGalleryMediaDetails = async (item) => {
    if (!item) return null;
    if (item.kind === "image") {
      const image = item.el;
      const imageDetails = await getImageDownloadDetails(image, { resolvePage: true });
      const originalUrl = imageDetails?.url || "";
      if (!originalUrl) throw new Error("Could not resolve the original image URL.");
      return {
        kind: "image",
        originalUrl,
        pageUrl: imageDetails.pageUrl || location.href,
        referer: imageDetails.referer || imageDetails.pageUrl || location.href,
        pixhost: !!imageDetails.pixhost,
        goonbox: !!imageDetails.goonbox,
        id: imageDetails.id || "",
        filename: filenameFromUrl(originalUrl)
      };
    }
    if (item.kind === "redgifs") {
      const meta = item._rgMeta || await getRedgifsMeta(item.id);
      if (!meta?.mp4) throw new Error("Could not resolve the RedGIFs video URL.");
      item._rgMeta = meta;
      return { kind: "redgifs", originalUrl: meta.mp4, pageUrl: meta.page || "https://www.redgifs.com/watch/" + item.id, filename: item.id + ".mp4" };
    }
    if (item.kind === "video") {
      const media = item._generatedVideo || item.el;
      const source = getMediaSource(media);
      const youtube = getYouTubeVideoInfo(item);
      if (youtube) {
        return {
          kind: "video",
          originalUrl: youtube.url,
          pageUrl: youtube.url,
          originalPageUrl: youtube.url,
          youtubeId: youtube.id,
          isYouTube: true,
          filename: "YouTube Video (" + youtube.id + ")"
        };
      }
      if (!source) throw new Error("Could not locate the video URL.");
      const cyberdrop = await getCyberdropMediaDetails(source);
      if (cyberdrop) {
        if (!cyberdrop.url) throw new Error("Cyberdrop could not provide a download URL. The file may be unavailable or Cyberdrop may be blocking the API request.");
        return { kind: "video", originalUrl: cyberdrop.url, pageUrl: cyberdrop.pageUrl, filename: cyberdrop.filename || filenameFromUrl(cyberdrop.url), mimeType: cyberdrop.mimeType };
      }
      const turboSource = getTurboVideoId(source) ? source : getMediaSourceCandidates(item).find((candidate) => getTurboVideoId(candidate)) || "";
      const turboId = getTurboVideoId(turboSource);
      const turbo = turboId ? await getTurboMediaDetails(turboSource) : null;
      if (turbo) {
        item._turboDetails = turbo;
        item._turboDownloadPageUrl = turbo.downloadPageUrl;
        return {
          kind: "video",
          originalUrl: turbo.url,
          pageUrl: turbo.pageUrl,
          originalPageUrl: turbo.originalPageUrl,
          downloadPageUrl: turbo.downloadPageUrl,
          turboId: turbo.id,
          filename: turbo.filename || filenameFromUrl(turbo.url)
        };
      }
      if (media.tagName === "IFRAME" && !/\.(?:mp4|webm|mov|m4v)(?:$|[?#])/i.test(source)) {
        throw new Error("This embedded player does not expose a direct video file URL.");
      }
      return { kind: "video", originalUrl: source, pageUrl: location.href, filename: filenameFromUrl(source) };
    }
    throw new Error("This media type cannot be downloaded.");
  };
  var downloadResolvedMedia = async (details) => {
    if (details?.isYouTube) {
      const error = new Error("YouTube video failed to download. Direct YouTube video downloads are not supported by this script. Use Open Original Media to watch the video on YouTube.");
      error.mediaPlatform = "YouTube";
      error.youtubeVideoId = details.youtubeId || "";
      throw error;
    }
    if (!details?.originalUrl) throw new Error("Could not resolve the original media file.");
    let result;
    if (details.pixhost) {
      result = await fetchResolvedImageBlob({
        url: details.originalUrl,
        pageUrl: details.pageUrl,
        referer: details.referer,
        pixhost: true
      });
    } else try {
      result = await fetchMediaBlob(details.originalUrl, details.pageUrl || location.href, details.turboId ? { Accept: "*/*" } : {});
    } catch (firstError) {
      if (!details.turboId) throw firstError;
      try {
        const refreshed = await getTurboSignedMediaDetails("https://turbo.cr/v/" + encodeURIComponent(details.turboId));
        if (!refreshed?.url) throw firstError;
        result = await fetchMediaBlob(refreshed.url, refreshed.pageUrl || "https://turbo.cr/embed/" + encodeURIComponent(details.turboId), { Accept: "*/*" });
        details.originalUrl = refreshed.url;
        if (refreshed.filename) details.filename = refreshed.filename;
      } catch (retryError) {
        const pageUrl = details.downloadPageUrl || "https://turbo.cr/d/" + encodeURIComponent(details.turboId);
        const error = new Error("Turbo.cr rejected the direct media download (" + (retryError?.message || firstError?.message || "unknown error") + "). Open the Turbo download page to complete its download or verification step.");
        error.turboDownloadPageUrl = pageUrl;
        error.cause = retryError || firstError;
        throw error;
      }
    }
    let name = details.filename || filenameFromUrl(details.originalUrl);
    const match = (result.contentDisposition || "").match(/filename\*=(?:UTF-8'')?([^;]+)|filename="?([^";]+)"?/i);
    if (match) {
      try {
        name = decodeURIComponent((match[1] || match[2]).replace(/^"|"$/g, ""));
      } catch {
        name = match[1] || match[2] || name;
      }
    }
    if (!/\.[a-z0-9]{2,8}$/i.test(name)) {
      const ext = extensionFromMime(result.contentType);
      name += "." + ext;
    }
    await saveMediaBlob(result.blob, name);
    return name;
  };
  var downloadOneMedia = async (item) => downloadResolvedMedia(await getGalleryMediaDetails(item));

  // src/media/gif-loaders.js
  var isGifImageItem = (item) => {
    if (item?.kind !== "image") return false;
    const src = item.el?.currentSrc || item.el?.getAttribute?.("src") || item.el?.src || "";
    return /\.gif(?:$|[?#])/i.test(src);
  };
  var clickedGifLoaders = /* @__PURE__ */ new WeakSet();
  var gifLoaderText = /(?:click\s+(?:here\s+)?to\s+(?:load|view|show|see)\s+(?:(?:the|all)\s+)?(?:(?:red)?gifs?|videos?|media)(?:\s+media)?|load\s+(?:(?:all\s+)?(?:red)?gifs?)(?:\s+media)?)/i;
  var triggerRedgifsLoader = (wrapper) => {
    if (!(wrapper instanceof Element) || !wrapper.isConnected) return false;
    if (!isRedgifsPlaceholder(wrapper)) return false;
    try {
      if (typeof wrapper.onclick !== "function") return false;
      wrapper.click();
      return true;
    } catch (error) {
      console.warn("[SimpCity Media Assistant] Could not trigger SimpCity RedGIFs loader:", error);
      return false;
    }
  };
  var redgifsViewportObserved = /* @__PURE__ */ new WeakSet();
  var redgifsLoadAttempts = /* @__PURE__ */ new WeakMap();
  var redgifsViewportObserver = null;
  var redgifsScrollFallbackFrame = 0;
  var isRedgifsPlaceholder = (wrapper) => wrapper instanceof Element && wrapper.isConnected && wrapper.matches(".generic2wide-iframe-div") && !!wrapper.querySelector(".iframe-wrapper-redgifs-info") && /loadMedia|redgifs\.com\/ifr/i.test(wrapper.getAttribute("onclick") || "");
  var autoLoadRedgifsPlaceholder = (wrapper) => {
    if (!isRedgifsPlaceholder(wrapper) || clickedGifLoaders.has(wrapper)) return;
    const attempts = (redgifsLoadAttempts.get(wrapper) || 0) + 1;
    redgifsLoadAttempts.set(wrapper, attempts);
    if (triggerRedgifsLoader(wrapper)) {
      clickedGifLoaders.add(wrapper);
      return;
    }
    if (attempts < 4) {
      setTimeout(() => {
        if (!isRedgifsPlaceholder(wrapper) || clickedGifLoaders.has(wrapper)) return;
        if (redgifsViewportObserver) {
          redgifsViewportObserver.observe(wrapper);
        } else {
          autoLoadRedgifsPlaceholder(wrapper);
        }
      }, 900);
    }
  };
  var scanRedgifsNearViewport = () => {
    if (!isThreadPage() || state.galleryOpen) return;
    const loadDistance = 650;
    for (const wrapper of $$('.generic2wide-iframe-div[onclick*="loadMedia"], .generic2wide-iframe-div[onclick*="redgifs.com/ifr"]')) {
      if (!isRedgifsPlaceholder(wrapper) || clickedGifLoaders.has(wrapper)) continue;
      const rect = wrapper.getBoundingClientRect();
      if (rect.top < innerHeight + loadDistance && rect.bottom > -loadDistance) {
        autoLoadRedgifsPlaceholder(wrapper);
      }
    }
  };
  var scheduleRedgifsScrollScan = () => {
    if (redgifsScrollFallbackFrame) return;
    redgifsScrollFallbackFrame = requestAnimationFrame(() => {
      redgifsScrollFallbackFrame = 0;
      scanRedgifsNearViewport();
    });
  };
  var observeRedgifsPlaceholders = () => {
    if (!isThreadPage() || state.galleryOpen) return;
    if ("IntersectionObserver" in window) {
      if (!redgifsViewportObserver) {
        redgifsViewportObserver = new IntersectionObserver((entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const wrapper = entry.target;
            redgifsViewportObserver.unobserve(wrapper);
            autoLoadRedgifsPlaceholder(wrapper);
          }
        }, { root: null, rootMargin: "650px 0px 650px 0px", threshold: 0 });
      }
      for (const wrapper of $$('.generic2wide-iframe-div[onclick*="loadMedia"], .generic2wide-iframe-div[onclick*="redgifs.com/ifr"]')) {
        if (!isRedgifsPlaceholder(wrapper) || clickedGifLoaders.has(wrapper) || redgifsViewportObserved.has(wrapper)) continue;
        redgifsViewportObserved.add(wrapper);
        redgifsViewportObserver.observe(wrapper);
      }
    } else {
      scanRedgifsNearViewport();
    }
  };
  addEventListener("scroll", () => {
    if (!("IntersectionObserver" in window)) scheduleRedgifsScrollScan();
  }, { passive: true });
  var loadThreadGifs = async () => {
    let clicked = 0;
    const wrappers = $$('.generic2wide-iframe-div[onclick*="loadMedia"], .generic2wide-iframe-div[onclick*="redgifs.com/ifr"]');
    for (const wrapper of wrappers) {
      if (!(wrapper instanceof Element) || !wrapper.isConnected || clickedGifLoaders.has(wrapper)) continue;
      if (!wrapper.querySelector(".iframe-wrapper-redgifs-info") && !/redgifs\.com\/ifr/i.test(wrapper.getAttribute("onclick") || "")) continue;
      if (triggerRedgifsLoader(wrapper)) {
        clickedGifLoaders.add(wrapper);
        clicked++;
      }
    }
    const candidates = $$('a,button,[role="button"],[onclick],.bbCodeBlock-expandLink,.js-expandLink');
    for (const el of candidates) {
      if (!(el instanceof Element) || !el.isConnected || clickedGifLoaders.has(el)) continue;
      if (el.matches(".generic2wide-iframe-div")) continue;
      const label = String(el.innerText || el.textContent || el.getAttribute("aria-label") || el.title || "").replace(/\s+/g, " ").trim();
      if (!gifLoaderText.test(label)) continue;
      clickedGifLoaders.add(el);
      try {
        el.click();
        clicked++;
      } catch (error) {
        console.warn("[SimpCity Media Assistant] Could not expand GIF placeholder:", error);
      }
    }
    if (clicked) {
      await delay(1200);
      await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
    }
    return clicked;
  };

  // src/downloads/items.js
  var getYouTubeVideoId = (value) => {
    if (!value) return "";
    try {
      const url = new URL(String(value).trim(), location.href);
      const host = url.hostname.toLowerCase().replace(/^www\./, "");
      let id = "";
      if (host === "youtu.be") id = url.pathname.split("/").filter(Boolean)[0] || "";
      else if (host === "youtube.com" || host.endsWith(".youtube.com") || host === "youtube-nocookie.com" || host.endsWith(".youtube-nocookie.com")) {
        id = url.searchParams.get("v") || ((url.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/i) || [])[1] || "");
      } else if (host === "i.ytimg.com" || host.endsWith(".ytimg.com")) {
        id = (url.pathname.match(/\/vi(?:_webp|_webm)?\/([A-Za-z0-9_-]{6,})\//i) || [])[1] || "";
      }
      return /^[A-Za-z0-9_-]{6,20}$/.test(id) ? id : "";
    } catch {
      return "";
    }
  };
  var getYouTubeVideoInfo = (item) => {
    if (!item) return null;
    const media = item._generatedVideo || item.el;
    const candidates = [];
    const add = (value) => {
      if (value && !candidates.includes(String(value))) candidates.push(String(value));
    };
    try {
      add(getMediaSource(media));
    } catch {
    }
    try {
      getMediaSourceCandidates(item).forEach(add);
    } catch {
    }
    if (media instanceof Element) {
      add(media.getAttribute("title"));
      const link = media.matches("a[href]") ? media : media.closest("a[href]");
      if (link) add(link.href || link.getAttribute("href"));
    }
    for (const candidate of candidates) {
      const id = getYouTubeVideoId(candidate);
      if (id) return { id, url: "https://www.youtube.com/watch?v=" + encodeURIComponent(id) };
    }
    return null;
  };
  var isYouTubeMediaItem = (item) => !!getYouTubeVideoInfo(item);
  var downloadItemType = (item) => item.kind === "image" ? isGifImageItem(item) ? "GIF" : "Image" : item.kind === "redgifs" ? "GIF" : isYouTubeMediaItem(item) ? "YouTube Video" : "Video";
  var downloadItemCategory = (item) => item.kind === "image" ? isGifImageItem(item) ? "gif" : "image" : item.kind === "redgifs" ? "gif" : /(?:\.gifv?)(?:$|[?#])/i.test(getMediaSource(item?._generatedVideo || item?.el) || "") ? "gif" : "video";
  var applyDownloadFilter = () => {
    const filter = downloadFilter.value || "all";
    const query = String(downloadSearch.value || "").trim().toLocaleLowerCase();
    downloadGrid.querySelectorAll(".sc-dl-card").forEach((card) => {
      const typeMatches = filter === "all" || card.dataset.mediaType === filter;
      const searchMatches = !query || (card.dataset.searchText || "").includes(query);
      card.hidden = !(typeMatches && searchMatches);
    });
    updateDownloadSelection();
  };
  var existingMediaPreviewCache = /* @__PURE__ */ new WeakMap();
  var normalizeExistingPreviewUrl = (value) => {
    if (!value) return "";
    const raw = String(value).trim().replace(/^url\([\"']?|[\"']?\)$/g, "");
    if (!raw) return "";
    try {
      const url = new URL(raw, location.href);
      if (!["http:", "https:", "blob:", "data:"].includes(url.protocol)) return "";
      if (/^https?:$/.test(url.protocol) && /\.(?:mp4|webm|mov|m4v|m3u8)(?:$|[?#])/i.test(url.href)) return "";
      return url.href;
    } catch {
      return "";
    }
  };
  var getImageElementPreview = (image) => {
    if (!(image instanceof Element) || image.tagName !== "IMG") return "";
    const values = [image.currentSrc, image.getAttribute("src"), image.getAttribute("data-src"), image.getAttribute("data-original"), image.getAttribute("data-lazy-src"), image.getAttribute("data-url"), image.getAttribute("data-image"), image.getAttribute("data-thumb"), image.getAttribute("data-thumbnail")];
    const srcset = image.getAttribute("srcset") || image.getAttribute("data-srcset") || "";
    if (srcset) {
      const first = srcset.split(",")[0]?.trim().split(/\s+/)[0];
      if (first) values.unshift(first);
    }
    for (const value of values) {
      const normalized = normalizeExistingPreviewUrl(value);
      if (normalized) return normalized;
    }
    return "";
  };
  var getNodePreviewAttribute = (node) => {
    if (!(node instanceof Element)) return "";
    if (node.tagName === "IMG") return getImageElementPreview(node);
    const attributes = ["poster", "data-poster", "data-poster-src", "data-preview", "data-preview-src", "data-preview-url", "data-thumbnail", "data-thumbnail-src", "data-thumbnail-url", "data-thumb", "data-thumb-src", "data-thumb-url", "data-poster-url", "data-cover", "data-cover-url", "data-image-preview", "data-preview-image", "data-image", "data-src", "data-original", "data-lazy-src"];
    for (const attribute of attributes) {
      const normalized = normalizeExistingPreviewUrl(node.getAttribute(attribute));
      if (normalized && !/\.(?:mp4|m4v|mov|webm|m3u8)(?:$|[?#])/i.test(normalized)) return normalized;
    }
    if (node.tagName === "VIDEO") {
      const normalized = normalizeExistingPreviewUrl(node.poster || node.getAttribute("poster"));
      if (normalized) return normalized;
    }
    try {
      const background = getComputedStyle(node).backgroundImage || "";
      const match = background.match(/url\([\"']?(.*?)[\"']?\)/i);
      const normalized = normalizeExistingPreviewUrl(match?.[1] || "");
      if (normalized) return normalized;
    } catch {
    }
    return "";
  };
  var getPreviewFromContainer = (container, allowAnyImage = false) => {
    if (!(container instanceof Element)) return "";
    const direct = getNodePreviewAttribute(container);
    if (direct) return direct;
    const nestedVideos = container.querySelectorAll?.("video[poster],video[data-poster],video[data-preview]") || [];
    for (const video of nestedVideos) {
      const value = getNodePreviewAttribute(video);
      if (value) return value;
    }
    const markedImages = container.querySelectorAll?.('img[data-preview],img[data-thumbnail],img[data-thumb],img[class*="preview" i],img[class*="thumb" i],img[class*="poster" i]') || [];
    for (const image of markedImages) {
      const value = getImageElementPreview(image);
      if (value) return value;
    }
    if (allowAnyImage) {
      const images = container.querySelectorAll?.("img[src],img[data-src],img[data-original],img[data-lazy-src]") || [];
      for (const image of images) {
        const value = getImageElementPreview(image);
        if (value) return value;
      }
    }
    return "";
  };
  var downloadItemPreview = (item) => {
    if (!item) return "";
    const original = item.el instanceof Element ? item.el : null;
    const cached = item._existingPreviewSource || item._rgMeta?.previewUrl || item._cyberdropDetails?.previewUrl || (original ? existingMediaPreviewCache.get(original) : "");
    if (cached) return cached;
    if (item.kind === "image") return getImageElementPreview(original) || "";
    if (item.kind === "redgifs") {
      const image = original?.matches?.("img") ? original : original?.querySelector?.("img");
      return getImageElementPreview(image) || getNodePreviewAttribute(original) || getNodePreviewAttribute(item._rgVid) || item._rgMeta?.previewUrl || "";
    }
    const directNodes = [original, item._generatedVideo, item._rgVid].filter((node) => node instanceof Element);
    for (const node of directNodes) {
      const value = getNodePreviewAttribute(node);
      if (value) return value;
    }
    const media = original;
    if (!media) return "";
    const wrapperSelector = ".bbMediaWrapper,.message-attachmentView,.message-attachment,.generic2wide-iframe-div";
    const wrapper = media.closest?.(wrapperSelector);
    if (wrapper) {
      const value = getPreviewFromContainer(wrapper, true);
      if (value) return value;
    }
    if (media.tagName === "IFRAME") {
      try {
        const frameDoc = media.contentDocument;
        if (frameDoc) {
          const frameVideo = frameDoc.querySelector("video[poster],video[data-poster],video[data-preview]");
          const videoPreview = getNodePreviewAttribute(frameVideo);
          if (videoPreview) return videoPreview;
          const metaImage = frameDoc.querySelector('meta[property="og:image"],meta[name="twitter:image"]');
          const metaPreview = normalizeExistingPreviewUrl(metaImage?.content || metaImage?.getAttribute("content"));
          if (metaPreview) return metaPreview;
          const frameImage = frameDoc.querySelector('img[data-preview],img[data-thumbnail],img[data-thumb],img[class*="preview" i],img[class*="thumb" i]');
          const imagePreview = getImageElementPreview(frameImage);
          if (imagePreview) return imagePreview;
        }
      } catch {
      }
    }
    const siblings = [media.previousElementSibling, media.nextElementSibling, media.parentElement?.previousElementSibling, media.parentElement?.nextElementSibling];
    for (const sibling of siblings) {
      if (!(sibling instanceof Element)) continue;
      const value = getPreviewFromContainer(sibling, sibling.matches("img") || /preview|thumb|poster|attachment|media/i.test(String(sibling.className || "")));
      if (value) return value;
    }
    let ancestor = media.parentElement;
    let depth = 0;
    while (ancestor && depth < 5) {
      const marked = ancestor.querySelectorAll?.('img[data-preview],img[data-thumbnail],img[data-thumb],img[class*="preview" i],img[class*="thumb" i],img[class*="poster" i],video[poster],video[data-poster]') || [];
      for (const candidate of marked) {
        const value = candidate.tagName === "IMG" ? getImageElementPreview(candidate) : getNodePreviewAttribute(candidate);
        if (value) return value;
      }
      const directPreview = getNodePreviewAttribute(ancestor);
      if (directPreview) return directPreview;
      const images = [...ancestor.querySelectorAll?.("img[src],img[data-src],img[data-original],img[data-lazy-src]") || []];
      if (images.length === 1) {
        const value = getImageElementPreview(images[0]);
        if (value) return value;
      }
      ancestor = ancestor.parentElement;
      depth++;
    }
    for (const node of [media, wrapper].filter(Boolean)) {
      const source = node.getAttribute?.("src") || node.getAttribute?.("href") || "";
      try {
        const url = new URL(source, location.href);
        for (const key of ["poster", "preview", "thumbnail", "thumb", "image", "cover"]) {
          const candidate = normalizeExistingPreviewUrl(url.searchParams.get(key));
          if (candidate) return candidate;
        }
      } catch {
      }
    }
    return "";
  };
  var getMediaSourceCandidates = (item) => {
    const values = [];
    const add = (value) => {
      if (!value) return;
      const raw = String(value).trim();
      if (!raw || raw === "about:blank" || raw === "javascript:") return;
      try {
        const url = new URL(raw, location.href);
        if (/^https?:$/.test(url.protocol) && !values.includes(url.href)) values.push(url.href);
      } catch {
      }
    };
    const addNode = (node) => {
      if (!(node instanceof Element)) return;
      add(getMediaSource(node));
      ["src", "href", "data-src", "data-url", "data-original", "data-lazy-src", "onclick"].forEach((attr) => add(node.getAttribute(attr)));
    };
    const media = item?._generatedVideo || item?.el;
    if (!(media instanceof Element)) return values;
    addNode(media);
    addNode(media.closest?.("a[href]"));
    addNode(media.closest?.("[onclick]"));
    if (media.tagName === "VIDEO") media.querySelectorAll("source[src]").forEach(addNode);
    const localWrapper = media.closest?.(".bbMediaWrapper,.message-attachmentView,.message-attachment,.generic2wide-iframe-div");
    if (localWrapper) {
      addNode(localWrapper);
      localWrapper.querySelectorAll?.("iframe[src],iframe[data-src],video[src],video source[src],a[href]").forEach(addNode);
      const siblingNodes = [localWrapper.previousElementSibling, localWrapper.nextElementSibling, media.previousElementSibling, media.nextElementSibling];
      for (const sibling of siblingNodes) {
        if (sibling?.matches?.('a[href*="bunkr."],a[href*="turbo.cr/"],a[href*="turbo.co/"],a[href*="cyberdrop."]')) addNode(sibling);
        else if (sibling?.querySelector) {
          const links = sibling.querySelectorAll('a[href*="bunkr."],a[href*="turbo.cr/"],a[href*="turbo.co/"],a[href*="cyberdrop."]');
          if (links.length === 1) addNode(links[0]);
        }
      }
    } else {
      for (const sibling of [media.previousElementSibling, media.nextElementSibling]) {
        if (sibling?.matches?.('a[href*="bunkr."],a[href*="turbo.cr/"],a[href*="turbo.co/"],a[href*="cyberdrop."]')) addNode(sibling);
      }
    }
    return values;
  };
  var fillDownloadPreview = (item, preview) => {
    if (!preview?.isConnected) return;
    let currentUrl = "";
    const show = (url) => {
      if (!url || !preview.isConnected || url === currentUrl) return;
      currentUrl = url;
      const image = document.createElement("img");
      image.loading = "eager";
      image.decoding = "async";
      image.alt = "";
      if (/cdn\.turbo\.cr\/thumbs\//i.test(url)) image.referrerPolicy = "no-referrer";
      image.onload = () => {
        if (image.naturalWidth > 0 && preview.isConnected && currentUrl === url) preview.replaceChildren(image);
      };
      image.onerror = () => {
        if (currentUrl === url) currentUrl = "";
      };
      image.src = url;
      if (image.complete && image.naturalWidth > 0) preview.replaceChildren(image);
    };
    show(downloadItemPreview(item));
    resolveExistingProviderPreview(item).then(show).catch((error) => console.debug("[SimpCity Media Assistant] Provider preview lookup:", error?.message || error));
  };

  // src/downloads/failure-store.js
  var getDownloadFailureScope2 = () => {
    const match = location.pathname.match(/\/threads\/[^/]*\.(\d+)(?:\/|$)/i);
    return match ? "thread:" + match[1] : "page:" + location.pathname;
  };
  var DOWNLOAD_FAILURES_TAB_ID_SESSION_KEY = "scma_download_failures_tab_id_v2";
  var DOWNLOAD_FAILURES_SCOPE_SESSION_KEY = "scma_download_failures_scope_v2";
  var downloadFailuresTabId = "";
  try {
    downloadFailuresTabId = sessionStorage.getItem(DOWNLOAD_FAILURES_TAB_ID_SESSION_KEY) || "";
    if (!downloadFailuresTabId) {
      downloadFailuresTabId = "tab_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 10);
      sessionStorage.setItem(DOWNLOAD_FAILURES_TAB_ID_SESSION_KEY, downloadFailuresTabId);
    }
  } catch {
    downloadFailuresTabId = "session-unavailable";
  }
  var DOWNLOAD_FAILURES_STORAGE_KEY = "scma_download_failures_v2_" + downloadFailuresTabId;
  var downloadFailures = /* @__PURE__ */ new Map();
  try {
    let storedFailures = [];
    let previousScope = null;
    try {
      previousScope = sessionStorage.getItem(DOWNLOAD_FAILURES_SCOPE_SESSION_KEY);
    } catch {
    }
    if (previousScope === state.activeDownloadFailureScope) {
      storedFailures = GM_getValue(DOWNLOAD_FAILURES_STORAGE_KEY, []);
    } else {
      const threadMatch = location.pathname.match(/\/threads\/[^.]+\.(\d+)/i);
      if (previousScope === null && threadMatch) {
        const legacyKey = "scma_download_failures_v1_" + threadMatch[1];
        const legacyRecords = GM_getValue(legacyKey, []);
        if (Array.isArray(legacyRecords)) storedFailures = legacyRecords;
        try {
          GM_deleteValue(legacyKey);
        } catch {
        }
      }
      GM_setValue(DOWNLOAD_FAILURES_STORAGE_KEY, Array.isArray(storedFailures) ? storedFailures : []);
      try {
        sessionStorage.setItem(DOWNLOAD_FAILURES_SCOPE_SESSION_KEY, state.activeDownloadFailureScope);
      } catch {
      }
    }
    if (Array.isArray(storedFailures)) {
      storedFailures.forEach((record) => {
        if (record && typeof record.key === "string" && record.key) {
          downloadFailures.set(record.key, { ...record, item: null });
        }
      });
    }
  } catch {
  }
  if (!Number.isFinite(state.autoScrollSpeed) || state.autoScrollSpeed < 0.5) state.autoScrollSpeed = DS;
  if (!Number.isFinite(state.slideshowInterval)) state.slideshowInterval = 1;
  state.slideshowInterval = clamp(state.slideshowInterval, 0.5, 3);
  if (!Number.isFinite(state.infoScale)) state.infoScale = 1;
  state.infoScale = clamp(Math.round(state.infoScale), 1, 5);

  // src/media/selectors.js
  var REDGIFS_RE = /redgifs\.com\/(?:watch|ifr)\/([a-z0-9-]+)/i;
  var IMG_SEL = "img.bbImage";
  var VIDEO_SEL = [
    "iframe.saint-iframe",
    'iframe[src*="redgifs.com"]',
    'iframe[data-src*="redgifs.com"]',
    '.message-body iframe[src*="redgifs.com/ifr"]',
    '.message-body iframe[data-src*="redgifs.com/ifr"]',
    '.message-body .generic2wide-iframe-div[onclick*="redgifs.com/ifr"]',
    'a[href*="redgifs.com/watch"]',
    'a[href*="redgifs.com/ifr"]',
    '.message-body iframe[src*="youtube.com"],.message-body iframe[data-src*="youtube.com"]',
    '.message-body iframe[src*="youtube-nocookie.com"],.message-body iframe[data-src*="youtube-nocookie.com"]',
    '.message-attachments iframe[src*="youtube.com"],.message-attachments iframe[data-src*="youtube.com"]',
    '.message-body a[href*="youtube.com/"],.message-body a[href*="youtube-nocookie.com/"],.message-body a[href*="youtu.be/"]',
    '.message-attachments a[href*="youtube.com/"],.message-attachments a[href*="youtube-nocookie.com/"],.message-attachments a[href*="youtu.be/"]',
    '.bbWrapper iframe[src*="turbo.cr"],iframe[src*="turbo.co"]',
    '.bbWrapper iframe[data-src*="turbo.cr"],iframe[data-src*="turbo.co"]',
    '.message-body iframe[src*="/embed/"]',
    '.message-body iframe[data-src*="/embed/"]',
    ".bbMediaWrapper iframe",
    ".message-body video",
    ".message-attachments video",
    "article.message--post video",
    '.message-body a[href*=".mp4"]',
    '.message-attachments a[href*=".mp4"]',
    '.message-body a[href*=".webm"]',
    '.message-attachments a[href*=".webm"]',
    '.message-body a[href$=".mp4" i]',
    '.message-body a[href*=".mp4?"]',
    '.message-attachments a[href$=".mp4" i]',
    '.message-body a[href$=".webm" i]',
    '.message-attachments a[href$=".webm" i]',
    '.message-body a[href$=".mov" i]',
    '.message-attachments a[href$=".mov" i]',
    '.message-body a[href$=".m4v" i]',
    '.message-attachments a[href$=".m4v" i]',
    '.message-body a[href*="turbo.cr/d/"],.message-body a[href*="turbo.co/d/"]',
    '.message-body a[href*="turbo.cr/v/"],.message-body a[href*="turbo.co/v/"]',
    '.message-body a[href*="turbo.cr/embed/"],.message-body a[href*="turbo.co/embed/"]',
    '.message-attachments a[href*="turbo.cr/d/"],.message-attachments a[href*="turbo.co/d/"]',
    '.message-attachments a[href*="turbo.cr/v/"],.message-attachments a[href*="turbo.co/v/"]',
    '.message-attachments a[href*="turbo.cr/embed/"],iframe[src*="bunkr."],iframe[data-src*="bunkr."],.message-body a[href*="bunkr."][href*="/f/"],.message-body a[href*="bunkr."][href*="/v/"],.message-body a[href*="bunkr."][href*="/d/"],.message-attachments a[href*="bunkr."][href*="/f/"],.message-attachments a[href*="bunkr."][href*="/v/"],iframe[src*="turbo.cr/"],iframe[data-src*="turbo.cr/"],iframe[src*="cyberdrop."],iframe[data-src*="cyberdrop."],iframe[src*="cyberdrop.cr/e/"],iframe[data-src*="cyberdrop.cr/e/"],.message-body iframe[src*="cyberdrop."],.message-body iframe[data-src*="cyberdrop."],.message-body a[href*="cyberdrop."],.message-attachments a[href*="cyberdrop."]'
  ].join(",");
  var MEDIA_SEL = IMG_SEL + "," + VIDEO_SEL;
  var getRedgifsId = (element) => {
    if (!(element instanceof Element)) return "";
    const candidates = [];
    const add = (e) => {
      if (!e) return;
      ["src", "href", "data-src", "data-url", "onclick"].forEach((a) => {
        const v = e.getAttribute?.(a);
        if (v) candidates.push(v);
      });
    };
    add(element);
    add(element.closest?.("[onclick]"));
    add(element.closest?.("a[href]"));
    element.querySelectorAll?.('iframe[src*="redgifs.com"],iframe[data-src*="redgifs.com"]').forEach(add);
    for (const value of candidates) {
      const m = REDGIFS_RE.exec(value);
      if (m) return m[1].toLowerCase().replace(/-mobile$/, "");
    }
    return "";
  };

  // src/gallery/info.js
  var infoHeader;
  var infoActions;
  var infoSizeButton;
  var infoHideButton;
  var videoInfoMetadataCache;
  var infoPanel;
  var infoTitle;
  var infoBody;
  var infoShowButton;
  var updateInfoScale = () => {
    infoPanel.style.setProperty("--info-scale", String(state.infoScale));
    infoSizeButton.textContent = state.infoScale + "x";
  };
  var fitInfoPanel = () => {
    if (!state.galleryOpen || state.galleryInfoHidden) return;
    infoPanel.style.width = Math.min(IW * state.infoScale, viewportWidth()) + "px";
    infoPanel.style.height = "auto";
    requestAnimationFrame(() => {
      if (!state.galleryOpen) return;
      const natural = infoPanel.scrollHeight;
      const max = viewportHeight();
      infoPanel.style.height = Math.min(natural, max) + "px";
      infoPanel.style.overflowX = "hidden";
      infoPanel.style.overflowY = natural > max ? "auto" : "hidden";
      updateInfoScale();
    });
  };
  var applyInfoSize = () => {
    updateInfoScale();
    infoPanel.style.width = Math.min(IW * state.infoScale, viewportWidth()) + "px";
    infoPanel.style.height = "auto";
    infoPanel.style.minHeight = "0";
    infoPanel.style.resize = "none";
    fitInfoPanel();
    GM_setValue("galleryInfoScale", state.infoScale);
  };
  var updateInfoVisibility = () => {
    if (!state.galleryOpen) {
      infoPanel.style.display = "none";
      infoShowButton.style.display = "none";
      return;
    }
    if (state.galleryInfoHidden) {
      infoPanel.style.display = "none";
      infoShowButton.style.display = "flex";
    } else {
      infoPanel.style.display = "block";
      infoShowButton.style.display = "none";
      applyInfoSize();
    }
  };
  var renderImageInformation = (image) => {
    if (!image) return;
    state.currentInfoImage = image;
    infoTitle.textContent = "Media Information";
    const w = image.naturalWidth || 0;
    const h = image.naturalHeight || 0;
    const aspect = w && h ? (w / h).toFixed(3) : "—";
    const mp = w && h ? (w * h / 1e6).toFixed(1) : "—";
    const src = image.currentSrc || image.src || "";
    const file = (src.split("/").pop() || "").split("?")[0] || "—";
    const ext = (file.match(/\.([a-z0-9]{2,8})$/i) || [])[1] || "—";
    infoBody.innerHTML = `<div class="sc-info-row">Resolution: ${w && h ? `${w} × ${h}` : "Loading…"}</div><div class="sc-info-row">Aspect Ratio: ${aspect}</div><div class="sc-info-row">Megapixels: ${mp}</div><div class="sc-info-row">Format: ${ext.toUpperCase()}</div><div class="sc-info-row">File: ${file}</div>`;
    updateInfoScale();
  };
  var renderRedgifsInformation = (id, meta) => {
    infoTitle.textContent = "Media Information";
    infoBody.innerHTML = `<div class="sc-info-row">Platform: RedGIFs</div><div class="sc-info-row">ID: ${id}</div><div class="sc-info-row">Quality: ${meta?.quality || "Resolving..."}</div><div class="sc-info-row">Resolution: ${meta?.width && meta?.height ? `${meta.width} × ${meta.height}` : "—"}</div><div class="sc-info-row">Duration: ${meta?.duration ? meta.duration.toFixed(1) + " seconds" : "—"}</div>`;
    updateInfoScale();
  };
  var probeVideoMetadata = (url) => {
    if (!url || !/^https?:\/\//i.test(url) && !/^blob:/i.test(url)) return Promise.resolve(null);
    if (videoInfoMetadataCache.has(url)) return videoInfoMetadataCache.get(url);
    const promise = new Promise((resolve) => {
      let settled = false, timer = null, probe = null;
      const finish = (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        try {
          if (probe) {
            probe.pause();
            probe.removeAttribute("src");
            probe.load();
            probe.remove();
          }
        } catch {
        }
        resolve(value || null);
      };
      try {
        probe = document.createElement("video");
        probe.className = "sc-video-info-probe";
        probe.preload = "metadata";
        probe.muted = true;
        probe.playsInline = true;
        probe.setAttribute("playsinline", "");
        Object.assign(probe.style, { position: "fixed", left: "-10000px", top: "-10000px", width: "2px", height: "2px", opacity: "0", pointerEvents: "none" });
        (document.body || document.documentElement).appendChild(probe);
        probe.addEventListener("loadedmetadata", () => finish({
          width: probe.videoWidth || 0,
          height: probe.videoHeight || 0,
          duration: Number.isFinite(probe.duration) ? probe.duration : 0
        }), { once: true });
        probe.addEventListener("error", () => finish(null), { once: true });
        timer = setTimeout(() => finish(null), 12e3);
        probe.src = url;
        probe.load();
      } catch {
        finish(null);
      }
    });
    videoInfoMetadataCache.set(url, promise);
    return promise;
  };
  var resolveVideoInformationSource = async (media, item) => {
    const candidates = [];
    const add = (value) => {
      if (value && !candidates.includes(value)) candidates.push(value);
    };
    add(getMediaSource(media));
    if (item && item.el !== media) add(getMediaSource(item.el));
    if (item) {
      try {
        getMediaSourceCandidates(item).forEach(add);
      } catch {
      }
    }
    const turboSource = candidates.find((value) => getTurboVideoId(value));
    if (turboSource) {
      try {
        const details = await getTurboMediaDetails(turboSource);
        if (details?.url) return details.url;
      } catch {
      }
    }
    const cyberdropSource = candidates.find((value) => getCyberdropFileId(value));
    if (cyberdropSource) {
      try {
        const details = await getCyberdropMediaDetails(cyberdropSource);
        if (details?.url) return details.url;
      } catch {
      }
    }
    const redgifsId = getRedgifsId(item?.el || media);
    if (redgifsId) {
      try {
        const meta = item?._rgMeta || await getRedgifsMeta(redgifsId);
        if (meta?.mp4) return meta.mp4;
      } catch {
      }
    }
    const direct = candidates.find((value) => /\.(?:mp4|webm|mov|m4v|ogv)(?:$|[?#])/i.test(value));
    return direct || candidates[0] || "";
  };
  var renderVideoInformation = (media) => {
    if (!media) return;
    const item = currentItem();
    infoTitle.textContent = "Media Information";
    const isVideo = media.tagName === "VIDEO";
    const src = getMediaSource(media) || getMediaSource(item?.el) || "";
    let host = "Embedded media";
    let file = "—";
    let extension = "—";
    try {
      const u = new URL(src, location.href);
      host = u.hostname.replace(/^www\./, "");
      file = decodeURIComponent(u.pathname.split("/").pop() || "—");
      extension = (file.match(/\.([a-z0-9]{2,8})$/i) || [])[1]?.toUpperCase() || "—";
    } catch {
    }
    const immediate = {
      width: isVideo ? media.videoWidth || 0 : 0,
      height: isVideo ? media.videoHeight || 0 : 0,
      duration: isVideo && Number.isFinite(media.duration) ? media.duration : 0
    };
    const makeRow = (label, value) => {
      const row = document.createElement("div");
      row.className = "sc-info-row";
      row.dataset.infoField = label.toLowerCase().replace(/[^a-z]+/g, "-");
      row.textContent = label + ": " + value;
      infoBody.appendChild(row);
      return row;
    };
    infoBody.replaceChildren();
    const platformRow = makeRow("Platform", host);
    makeRow("Type", isVideo ? "HTML5 Video" : media.tagName === "IFRAME" ? "Embedded Player" : "Linked Video");
    const resolutionRow = makeRow("Resolution", immediate.width && immediate.height ? `${immediate.width} × ${immediate.height}` : "Checking media…");
    const aspectRow = makeRow("Aspect Ratio", immediate.width && immediate.height ? (immediate.width / immediate.height).toFixed(3) : "—");
    const durationRow = makeRow("Duration", immediate.duration ? `${immediate.duration.toFixed(1)} seconds` : "Checking media…");
    const formatRow = makeRow("Format", extension);
    const fileRow = makeRow("File", file);
    updateInfoScale();
    const updateMetadata = (meta) => {
      if (!meta || !state.galleryOpen) return;
      const active = currentItem();
      if (active !== item && active?.el !== media && active?._generatedVideo !== media && active?._rgVid !== media) return;
      if (meta.width && meta.height) {
        resolutionRow.textContent = `Resolution: ${meta.width} × ${meta.height}`;
        aspectRow.textContent = "Aspect Ratio: " + (meta.width / meta.height).toFixed(3);
      } else if (resolutionRow.textContent.endsWith("Checking media…")) {
        resolutionRow.textContent = "Resolution: Unavailable from source";
      }
      durationRow.textContent = meta.duration ? `Duration: ${meta.duration.toFixed(1)} seconds` : "Duration: Unavailable from source";
    };
    if (immediate.width && immediate.height || immediate.duration) {
      updateMetadata(immediate);
    }
    if (!immediate.width || !immediate.height || !immediate.duration) {
      resolveVideoInformationSource(media, item).then((url) => {
        if (!url) return null;
        try {
          const resolved = new URL(url, location.href);
          const resolvedFile = decodeURIComponent(resolved.pathname.split("/").pop() || "");
          const resolvedExt = (resolvedFile.match(/\.([a-z0-9]{2,8})$/i) || [])[1]?.toUpperCase() || "";
          if (resolvedExt) formatRow.textContent = "Format: " + resolvedExt;
          if (resolvedFile && resolvedFile !== "/") fileRow.textContent = "File: " + resolvedFile;
          if (host === "Embedded media") platformRow.textContent = "Platform: " + resolved.hostname.replace(/^www\./, "");
        } catch {
        }
        return probeVideoMetadata(url);
      }).then(updateMetadata).catch(() => {
      });
    }
  };
  function initGalleryInfo() {
    infoPanel = document.createElement("div");
    infoPanel.id = "sc-zoom-info";
    infoPanel.style.resize = "none";
    infoPanel.style.top = IT + "px";
    infoPanel.style.left = IL + "px";
    infoPanel.style.right = "auto";
    infoPanel.style.height = "auto";
    infoPanel.style.minHeight = "0";
    infoHeader = document.createElement("div");
    infoHeader.id = "sc-zoom-info-header";
    infoTitle = document.createElement("span");
    infoTitle.id = "sc-zoom-info-title";
    infoTitle.textContent = "Media Information";
    infoActions = document.createElement("div");
    infoActions.className = "sc-info-actions";
    infoSizeButton = document.createElement("button");
    infoSizeButton.type = "button";
    infoSizeButton.className = "sc-info-action";
    infoHideButton = document.createElement("button");
    infoHideButton.type = "button";
    infoHideButton.className = "sc-info-action";
    infoHideButton.textContent = "Hide";
    infoActions.append(infoSizeButton, infoHideButton);
    infoHeader.append(infoTitle, infoActions);
    infoBody = document.createElement("div");
    infoBody.id = "sc-zoom-info-body";
    infoPanel.append(infoHeader, infoBody);
    document.documentElement.appendChild(infoPanel);
    infoShowButton = document.createElement("button");
    infoShowButton.id = "sc-zoom-info-show";
    infoShowButton.type = "button";
    infoShowButton.textContent = "Show Panel";
    document.documentElement.appendChild(infoShowButton);
    infoSizeButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.infoScale = state.infoScale >= 5 ? 1 : state.infoScale + 1;
      applyInfoSize();
    });
    infoHideButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.galleryInfoHidden = true;
      GM_setValue("galleryInfoHidden", true);
      updateInfoVisibility();
    });
    infoShowButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.galleryInfoHidden = false;
      GM_setValue("galleryInfoHidden", false);
      updateInfoVisibility();
      fitInfoPanel();
    });
    videoInfoMetadataCache = /* @__PURE__ */ new Map();
  }

  // src/gallery/transforms.js
  var galleryPlaybackVideos = /* @__PURE__ */ new WeakSet();
  var activateGalleryVideo = (video) => {
    if (!(video instanceof HTMLVideoElement) || !video.isConnected) return;
    galleryPlaybackVideos.add(video);
    const desiredMuted = state.sharedVideoMuted;
    try {
      applySharedVideoSettings(video, { force: true });
      state.applyingSharedVideoSettings = true;
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute("muted", "");
      state.applyingSharedVideoSettings = false;
      video.playsInline = true;
      video.setAttribute("playsinline", "");
      video.preload = "auto";
      video.setAttribute("preload", "auto");
      if (video.networkState === HTMLMediaElement.NETWORK_EMPTY) video.load();
    } catch {
      state.applyingSharedVideoSettings = false;
    }
    const restoreMutePreference = () => {
      if (!video.isConnected || !galleryPlaybackVideos.has(video)) return;
      state.applyingSharedVideoSettings = true;
      try {
        video.muted = desiredMuted;
        if (desiredMuted) video.setAttribute("muted", "");
        else video.removeAttribute("muted");
      } catch {
      } finally {
        state.applyingSharedVideoSettings = false;
      }
    };
    try {
      const attempt = video.play();
      if (attempt && typeof attempt.then === "function") attempt.then(restoreMutePreference).catch((error) => {
        console.debug("[SimpCity Media Assistant] Gallery autoplay was blocked:", error?.message || error);
      });
      else if (!video.paused) restoreMutePreference();
    } catch (error) {
      console.debug("[SimpCity Media Assistant] Gallery autoplay was blocked:", error?.message || error);
    }
  };
  var galleryTurboFrameLoadHooks = /* @__PURE__ */ new WeakSet();
  var sendGalleryIframeAction = (frame, action) => {
    try {
      const frameUrl = new URL(frame.getAttribute("src") || frame.src, location.href);
      if (!/(^|\.)turbo\.(?:cr|co)$/i.test(frameUrl.hostname)) return;
      frame.contentWindow?.postMessage({ source: "SimpCityMediaAssistant", action }, frameUrl.origin);
    } catch {
    }
  };
  var activateGalleryIframe = (frame) => {
    if (!(frame instanceof HTMLIFrameElement)) return;
    const notifyFrame = () => sendGalleryIframeAction(frame, "gallery-activate-video");
    notifyFrame();
    if (!galleryTurboFrameLoadHooks.has(frame)) {
      galleryTurboFrameLoadHooks.add(frame);
      frame.addEventListener("load", notifyFrame);
    }
  };
  var parkActiveGalleryMedia = () => {
    const entry = state.activeGalleryMedia;
    if (!entry) return;
    entry.wrapper.style.display = "none";
    if (entry.node.tagName === "VIDEO") {
      galleryPlaybackVideos.delete(entry.node);
      try {
        entry.node.pause();
      } catch {
      }
    } else if (entry.node.tagName === "IFRAME") {
      sendGalleryIframeAction(entry.node, "gallery-pause-video");
    }
    state.activeGalleryMedia = null;
  };
  var moveVideoIn = (node) => {
    if (!node) return false;
    const cached = galleryMediaCache.get(node);
    if (cached) {
      parkActiveGalleryMedia();
      cached.wrapper.style.display = "flex";
      state.activeGalleryMedia = cached;
      if (cached.wrapper.parentNode !== zoomNative) zoomNative.appendChild(cached.wrapper);
      zoomNative.style.display = "flex";
      if (cached.node.tagName === "IFRAME") activateGalleryIframe(cached.node);
      adjustGalleryPlayerForFileView();
      return true;
    }
    if (!node.parentNode) return false;
    parkActiveGalleryMedia();
    const marker = document.createElement("span");
    marker.style.display = "none";
    marker.setAttribute("data-sc-gallery-placeholder", "1");
    const parent2 = node.parentNode;
    parent2.insertBefore(marker, node);
    const saved = {
      controls: node.getAttribute("controls"),
      playsinline: node.getAttribute("playsinline"),
      autoplay: node.getAttribute("autoplay"),
      muted: node.getAttribute("muted"),
      loop: node.getAttribute("loop"),
      allow: node.tagName === "IFRAME" ? node.getAttribute("allow") : null,
      playbackRate: node.tagName === "VIDEO" ? node.playbackRate || 1 : 1,
      wasPlaying: node.tagName === "VIDEO" ? !node.paused : false,
      style: node.getAttribute("style"),
      classHad: node.classList.contains("sc-gallery-active-media"),
      parent: parent2
    };
    if (saved.wasPlaying && node.tagName === "VIDEO") galleryPausedPageVideos.add(node);
    if (node.tagName === "IFRAME") {
      const lazy = node.dataset.scmaSrc || node.getAttribute("data-src") || node.getAttribute("data-url");
      const current = node.getAttribute("src") || "";
      if (lazy && (!current || current === "about:blank")) node.setAttribute("src", lazy);
    }
    if (node.tagName === "VIDEO" && !node.getAttribute("src") && !node.querySelector("source[src]")) {
      const lazy = node.dataset.scmaSrc || node.getAttribute("data-src");
      if (lazy) node.setAttribute("src", lazy);
    }
    if (node.tagName === "VIDEO") {
      applySharedVideoSettings(node, { force: true });
      node.setAttribute("controls", "");
      node.setAttribute("playsinline", "");
      node.style.setProperty("display", "block", "important");
      node.style.setProperty("max-width", "100%", "important");
      node.style.setProperty("max-height", "100%", "important");
      node.style.setProperty("width", "auto", "important");
      node.style.setProperty("height", "auto", "important");
      node.style.setProperty("cursor", "default", "important");
      node.style.setProperty("touch-action", "auto", "important");
      try {
        node.pause();
      } catch {
      }
    } else if (node.tagName === "IFRAME") {
      const currentAllow = node.getAttribute("allow") || "";
      if (!/(^|[;\s])autoplay([;\s]|$)/i.test(currentAllow)) node.setAttribute("allow", (currentAllow ? currentAllow + "; " : "") + "autoplay");
      node.style.setProperty("display", "block", "important");
      node.style.setProperty("width", "100%", "important");
      node.style.setProperty("height", "100%", "important");
      node.style.setProperty("max-width", "100%", "important");
      node.style.setProperty("max-height", "100%", "important");
    }
    const wrapper = document.createElement("div");
    wrapper.className = "sc-gallery-cached-media";
    Object.assign(wrapper.style, {
      position: "absolute",
      inset: "0",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      width: "100%",
      height: "100%",
      overflow: "hidden"
    });
    node.classList.add("sc-gallery-active-media");
    wrapper.appendChild(node);
    zoomNative.appendChild(wrapper);
    const entry = { node, marker, saved, parent: parent2, wrapper };
    galleryMediaCache.set(node, entry);
    state.activeGalleryMedia = entry;
    zoomNative.style.display = "flex";
    if (node.tagName === "IFRAME") activateGalleryIframe(node);
    adjustGalleryPlayerForFileView();
    if (node.tagName === "VIDEO") {
      const refreshVideoInfo = () => {
        if (state.galleryOpen && (currentItem()?.el === node || currentItem()?._generatedVideo === node || currentItem()?._rgVid === node)) renderVideoInformation(node);
        adjustGalleryPlayerForFileView();
      };
      node.addEventListener("loadedmetadata", refreshVideoInfo, { once: true });
      node.addEventListener("durationchange", refreshVideoInfo, { once: true });
    } else if (node.tagName === "IFRAME") {
      node.addEventListener("load", () => {
        if (state.galleryOpen && currentItem()?.el === node) fitInfoPanel();
        adjustGalleryPlayerForFileView();
      }, { once: true });
    }
    return true;
  };
  var restoreMovedVideo = () => {
    const entries = [...galleryMediaCache.values()];
    state.activeGalleryMedia = null;
    entries.forEach((entry) => {
      const { node, marker, saved, wrapper } = entry;
      try {
        if (node.tagName === "VIDEO") {
          galleryPlaybackVideos.delete(node);
          try {
            node.pause();
          } catch {
          }
          try {
            node.playbackRate = saved.playbackRate || 1;
          } catch {
          }
          if (saved.controls === null) node.removeAttribute("controls");
          else node.setAttribute("controls", saved.controls);
          if (saved.playsinline === null) node.removeAttribute("playsinline");
          else node.setAttribute("playsinline", saved.playsinline);
          if (saved.autoplay === null) node.removeAttribute("autoplay");
          else node.setAttribute("autoplay", saved.autoplay);
          if (saved.muted === null) node.removeAttribute("muted");
          else node.setAttribute("muted", saved.muted);
          if (saved.loop === null) node.removeAttribute("loop");
          else node.setAttribute("loop", saved.loop);
        } else if (node.tagName === "IFRAME") {
          sendGalleryIframeAction(node, "gallery-pause-video");
          if (saved.allow === null) node.removeAttribute("allow");
          else node.setAttribute("allow", saved.allow);
        }
        if (saved.style === null) node.removeAttribute("style");
        else node.setAttribute("style", saved.style);
        if (!saved.classHad) node.classList.remove("sc-gallery-active-media");
        if (marker.isConnected && marker.parentNode) marker.parentNode.replaceChild(node, marker);
        else if (saved.parent?.isConnected) saved.parent.appendChild(node);
        else if (node.parentNode === wrapper) (document.body || document.documentElement).appendChild(node);
        wrapper.remove();
      } catch (error) {
        console.warn("[SimpCity Media Assistant] Could not restore moved media:", error);
      }
    });
    galleryMediaCache.clear();
  };
  var stopGalleryMedia = ({ restore = false } = {}) => {
    if (restore) restoreMovedVideo();
    else parkActiveGalleryMedia();
    zoomImage.style.display = "none";
    zoomNative.style.display = "none";
  };
  var currentItem = () => state.galleryItems[state.galleryIndex] || null;
  var updateGalleryCounter = () => {
    counter.textContent = state.galleryItems.length ? `${state.galleryIndex + 1} / ${state.galleryItems.length}` : "";
  };
  var findRedgifsIframe = (item) => {
    const el = item?.el;
    if (!el) return null;
    if (el.tagName === "IFRAME") return el;
    return el.querySelector?.('iframe[src*="redgifs.com"],iframe[data-src*="redgifs.com"]') || el.closest?.(".generic2wide-iframe-div")?.querySelector("iframe") || null;
  };
  var createRedgifsFallback = (item) => {
    const live = findRedgifsIframe(item);
    if (live?.isConnected) {
      moveVideoIn(live);
      return live;
    }
    if (!item._rgFrame) {
      const frame = document.createElement("iframe");
      frame.src = "https://www.redgifs.com/ifr/" + encodeURIComponent(item.id);
      frame.allow = "autoplay; fullscreen; picture-in-picture";
      frame.allowFullscreen = true;
      frame.setAttribute("frameborder", "0");
      frame.setAttribute("scrolling", "no");
      frame.dataset.rgId = item.id;
      mediaHold.appendChild(frame);
      item._rgFrame = frame;
    }
    moveVideoIn(item._rgFrame);
    return item._rgFrame;
  };
  var primeRedgifs = (item) => {
    if (item._rgTried || item._rgDead || item._rgVid) return;
    item._rgTried = true;
    getRedgifsMeta(item.id).then((meta) => {
      item._rgMeta = meta;
      if (!meta?.mp4) {
        item._rgDead = true;
        if (state.galleryOpen && currentItem() === item) renderRedgifsInformation(item.id, null);
        return;
      }
      const video = document.createElement("video");
      video.src = meta.mp4;
      video.preload = "metadata";
      video.controls = true;
      video.playsInline = true;
      video.autoplay = true;
      video.muted = true;
      video.loop = false;
      video.dataset.rgId = item.id;
      video.addEventListener("error", () => {
        item._rgDead = true;
        if (state.galleryOpen && currentItem() === item) {
          createRedgifsFallback(item);
          renderRedgifsInformation(item.id, item._rgMeta || null);
        }
      }, { once: true });
      mediaHold.appendChild(video);
      item._rgVid = video;
      if (state.galleryOpen && currentItem() === item) {
        moveVideoIn(video);
        renderRedgifsInformation(item.id, meta);
        activateGalleryVideo(video);
        fitInfoPanel();
      }
    }).catch((error) => {
      item._rgDead = true;
      console.warn("[SimpCity Media Assistant] RedGIFs metadata:", error);
    });
  };
  var showGalleryItem = async () => {
    const item = currentItem();
    if (!item) {
      resetGalleryTransform();
      stopGalleryMedia();
      zoomImage.removeAttribute("src");
      zoomImage.style.display = "none";
      zoomNative.style.display = "none";
      galleryEmptyMessage.style.display = "flex";
      updateGalleryCounter();
      counter.textContent = "0 / 0";
      infoTitle.textContent = "Gallery Filters";
      infoBody.textContent = "No media is currently visible. Use the filter buttons to show images or GIFs/videos again.";
      if (state.galleryOpen && !state.galleryInfoHidden) fitInfoPanel();
      return;
    }
    resetGalleryTransform();
    stopGalleryMedia();
    galleryEmptyMessage.style.display = "none";
    updateGalleryCounter();
    updateGalleryFileViewActive(state.galleryFileViewOpen && !state.galleryUiHidden);
    if (item.kind === "image") {
      zoomImage.style.display = "block";
      zoomImage.src = item.el.currentSrc || item.el.src;
      renderImageInformation(item.el);
      zoomImage.onload = () => {
        if (currentItem() === item) renderImageInformation(item.el);
      };
      if (state.galleryOpen && !state.galleryInfoHidden) fitInfoPanel();
      return;
    }
    if (item.kind === "redgifs") {
      renderRedgifsInformation(item.id, item._rgMeta || null);
      zoomNative.style.display = "flex";
      if (item._rgVid && !item._rgDead) {
        moveVideoIn(item._rgVid);
        activateGalleryVideo(item._rgVid);
      } else {
        createRedgifsFallback(item);
        primeRedgifs(item);
      }
      if (state.galleryOpen && !state.galleryInfoHidden) fitInfoPanel();
      return;
    }
    if (item.kind === "video") {
      const el = item.el;
      zoomNative.style.display = "flex";
      renderVideoInformation(el);
      if (el.tagName === "A") {
        let video = item._generatedVideo;
        if (!video) {
          let href = getMediaSource(el);
          const turboId = getTurboVideoId(href);
          if (turboId) {
            try {
              const turbo = await getTurboMediaDetails(href);
              if (turbo?.url) {
                href = turbo.url;
                item._turboDetails = turbo;
              }
            } catch (error) {
              console.debug("[SimpCity Media Assistant] Turbo gallery stream lookup:", error?.message || error);
            }
          }
          if (!state.galleryOpen || currentItem() !== item) return;
          video = document.createElement("video");
          video.controls = true;
          video.playsInline = true;
          video.preload = "metadata";
          video.muted = true;
          video.src = href;
          mediaHold.appendChild(video);
          item._generatedVideo = video;
        }
        moveVideoIn(video);
        renderVideoInformation(video);
        activateGalleryVideo(video);
      } else {
        moveVideoIn(el);
        renderVideoInformation(el);
        if (el.tagName === "VIDEO") activateGalleryVideo(el);
        else if (el.tagName === "IFRAME") activateGalleryIframe(el);
      }
      if (state.galleryOpen && !state.galleryInfoHidden) fitInfoPanel();
    }
  };
  var previousGalleryImage = () => {
    if (!state.galleryItems.length) return;
    state.galleryIndex = (state.galleryIndex - 1 + state.galleryItems.length) % state.galleryItems.length;
    showGalleryItem();
  };
  var nextGalleryImage = () => {
    if (!state.galleryItems.length) return;
    state.galleryIndex = (state.galleryIndex + 1) % state.galleryItems.length;
    showGalleryItem();
  };

  // src/gallery/dom.js
  var galleryEmptyMessageText;
  var zoomStage;
  var slideshowRow;
  var galleryFilterRow;
  var galleryFileViewButton;
  var GALLERY_FILE_VIEW_STORAGE_KEY;
  var galleryFileViewHeading;
  var galleryFileViewTitle;
  var galleryFileViewHint;
  var galleryFileViewLayoutFrame;
  var zoomOverlay;
  var zoomImage;
  var zoomNative;
  var mediaHold;
  var galleryMediaCache;
  var galleryPausedPageVideos;
  var galleryEmptyMessage;
  var closeGalleryButton;
  var leftArrow;
  var rightArrow;
  var counter;
  var galleryTools;
  var slideshowButton;
  var slideshowSpeed;
  var hideGalleryImagesButton;
  var hideGalleryGifsButton;
  var hideGalleryVideosButton;
  var openOriginalButton;
  var gotoPostButton;
  var downloadImageButton;
  var hideGalleryUiButton;
  var galleryFileView;
  var galleryFileItems;
  var activeViewer = () => zoomNative.style.display === "flex" ? zoomNative : zoomImage;
  var scheduleGalleryTransform = () => {
    if (state.galleryRenderFrame !== null) return;
    state.galleryRenderFrame = requestAnimationFrame(() => {
      state.galleryRenderFrame = null;
      const transform = `translate3d(${state.galleryPanX}px,${state.galleryPanY}px,0) scale(${state.galleryScale})`;
      zoomImage.style.transform = transform;
      zoomNative.style.transform = transform;
    });
  };
  var resetGalleryTransform = () => {
    state.galleryScale = 1;
    state.galleryPanX = 0;
    state.galleryPanY = 0;
    scheduleGalleryTransform();
  };
  var zoomGalleryAt = (x, y, factor) => {
    if (!state.galleryOpen) return;
    const old = state.galleryScale;
    const next = clamp(old * factor, 0.5, 100);
    if (Math.abs(next - old) < 1e-4) return;
    const r = activeViewer().getBoundingClientRect();
    const ox = x - (r.left + r.width / 2);
    const oy = y - (r.top + r.height / 2);
    const ratio = next / old;
    state.galleryPanX -= ox * (ratio - 1);
    state.galleryPanY -= oy * (ratio - 1);
    state.galleryScale = next;
    scheduleGalleryTransform();
  };
  var setGalleryUiHidden = (hidden) => {
    state.galleryUiHidden = !!hidden;
    document.documentElement.classList.toggle("sc-gallery-ui-hidden", state.galleryUiHidden);
    hideGalleryUiButton.textContent = state.galleryUiHidden ? "Show UI" : "Hide UI";
    hideGalleryUiButton.setAttribute("aria-pressed", String(state.galleryUiHidden));
    updateGalleryFileViewVisibility();
  };
  var adjustGalleryPlayerForFileView = () => {
    const visible = state.galleryOpen && state.galleryFileViewOpen && !state.galleryUiHidden;
    if (galleryFileViewLayoutFrame !== null) {
      cancelAnimationFrame(galleryFileViewLayoutFrame);
      galleryFileViewLayoutFrame = null;
    }
    const activePlayer = state.activeGalleryMedia?.node || null;
    const clearPlayerLayout = () => {
      zoomStage.style.removeProperty("bottom");
      if (activePlayer?.isConnected) {
        activePlayer.style.setProperty("max-width", "100%", "important");
        activePlayer.style.setProperty("max-height", "100%", "important");
        if (activePlayer.tagName === "VIDEO") {
          activePlayer.style.setProperty("width", "auto", "important");
          activePlayer.style.setProperty("height", "auto", "important");
        } else {
          activePlayer.style.setProperty("width", "100%", "important");
          activePlayer.style.setProperty("height", "100%", "important");
        }
      }
    };
    if (!visible) {
      clearPlayerLayout();
      return;
    }
    galleryFileViewLayoutFrame = requestAnimationFrame(() => {
      galleryFileViewLayoutFrame = null;
      if (!state.galleryOpen || !state.galleryFileViewOpen || state.galleryUiHidden) return;
      const stripRect = galleryFileView.getBoundingClientRect();
      const reservedBottom = Math.max(window.innerWidth <= 700 ? 58 : 62, Math.ceil(window.innerHeight - stripRect.top + 24));
      zoomStage.style.setProperty("bottom", reservedBottom + "px", "important");
      const player = state.activeGalleryMedia?.node || null;
      if (player?.isConnected) {
        player.style.setProperty("max-width", "100%", "important");
        player.style.setProperty("max-height", "100%", "important");
        if (player.tagName === "VIDEO") {
          player.style.setProperty("width", "auto", "important");
          player.style.setProperty("height", "auto", "important");
        } else {
          player.style.setProperty("width", "100%", "important");
          player.style.setProperty("height", "100%", "important");
        }
      }
    });
  };
  var updateGalleryFileViewVisibility = () => {
    const visible = state.galleryOpen && state.galleryFileViewOpen && !state.galleryUiHidden;
    galleryFileView.style.display = visible ? "flex" : "none";
    zoomOverlay.classList.toggle("sc-gallery-file-view-open", visible);
    adjustGalleryPlayerForFileView();
    galleryFileViewButton.textContent = state.galleryFileViewOpen ? "Hide File View" : "Show File View";
    galleryFileViewButton.setAttribute("aria-pressed", String(state.galleryFileViewOpen));
  };
  var setGalleryFileViewOpen = (open) => {
    state.galleryFileViewOpen = !!open;
    try {
      GM_setValue(GALLERY_FILE_VIEW_STORAGE_KEY, state.galleryFileViewOpen);
    } catch (error) {
      console.warn("[SimpCity Media Assistant] Could not save gallery file-view setting:", error);
    }
    updateGalleryFileViewVisibility();
    if (state.galleryFileViewOpen) {
      updateGalleryFileViewActive(true);
    }
  };
  var getGalleryFilePreviewSource = (item) => downloadItemPreview(item);
  var updateGalleryFileViewActive = (scrollToActive) => {
    const cards = [...galleryFileItems.querySelectorAll(".sc-gallery-file-card")];
    cards.forEach((card, index) => {
      const active = index === state.galleryIndex;
      card.classList.toggle("active", active);
      card.setAttribute("aria-current", active ? "true" : "false");
    });
    if (scrollToActive) {
      const active = cards[state.galleryIndex];
      if (active) {
        requestAnimationFrame(() => {
          if (!active.isConnected) return;
          const viewport = galleryFileItems.getBoundingClientRect();
          const selected = active.getBoundingClientRect();
          const inset = 7;
          let delta = 0;
          if (selected.left < viewport.left + inset) delta = selected.left - (viewport.left + inset);
          else if (selected.right > viewport.right - inset) delta = selected.right - (viewport.right - inset);
          if (Math.abs(delta) > 1) galleryFileItems.scrollBy({ left: delta, behavior: "smooth" });
        });
      }
    }
  };
  var renderGalleryFileView = () => {
    galleryFileItems.replaceChildren();
    galleryFileViewTitle.textContent = `Gallery Files (${state.galleryItems.length})`;
    state.galleryItems.forEach((item, index) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "sc-gallery-file-card";
      card.setAttribute("role", "listitem");
      const type = item.kind === "image" ? isGifImageItem(item) ? "GIF" : "IMAGE" : item.kind === "redgifs" ? "GIF" : "VIDEO";
      const name = downloadItemName(item, index);
      card.title = name;
      card.setAttribute("aria-label", `Open ${type.toLowerCase()} ${index + 1}: ${name}`);
      const number = document.createElement("span");
      number.className = "sc-gallery-file-number";
      number.textContent = String(index + 1);
      const preview = document.createElement("span");
      preview.className = "sc-gallery-file-preview";
      preview.dataset.type = type;
      const overlay = document.createElement("span");
      overlay.className = "sc-gallery-file-overlay";
      const label = document.createElement("span");
      label.className = "sc-gallery-file-name";
      const compactName = String(name || type).replace(/\s+/g, " ").trim();
      label.textContent = compactName.length > 5 ? compactName.slice(0, 5) + "..." : compactName;
      label.title = name;
      const typeLabel = document.createElement("span");
      typeLabel.className = "sc-gallery-file-type";
      typeLabel.textContent = type === "IMAGE" ? "Image" : type === "GIF" ? "Gif" : "Video";
      overlay.append(label, typeLabel);
      preview.appendChild(overlay);
      let appliedPreviewUrl = "";
      const applyPreview = (url) => {
        if (!url || url === appliedPreviewUrl) return;
        appliedPreviewUrl = url;
        const image = document.createElement("img");
        image.loading = "lazy";
        image.decoding = "async";
        image.alt = "";
        if (/cdn\.turbo\.cr\/thumbs\//i.test(url)) image.referrerPolicy = "no-referrer";
        image.onload = () => {
          if (image.naturalWidth > 0 && preview.isConnected && appliedPreviewUrl === url) {
            preview.dataset.noPreview = "false";
            const old = preview.querySelector(":scope > img");
            if (old && old !== image) old.remove();
            if (!image.isConnected) preview.insertBefore(image, overlay);
          }
        };
        image.onerror = () => {
          if (preview.isConnected && appliedPreviewUrl === url) {
            appliedPreviewUrl = "";
            preview.dataset.noPreview = "true";
            image.remove();
          }
        };
        image.src = url;
        if (image.complete && image.naturalWidth > 0) {
          preview.dataset.noPreview = "false";
          const old = preview.querySelector(":scope > img");
          if (old && old !== image) old.remove();
          preview.insertBefore(image, overlay);
        }
      };
      const previewUrl = getGalleryFilePreviewSource(item);
      if (previewUrl) applyPreview(previewUrl);
      else preview.dataset.noPreview = "true";
      card.append(number, preview);
      if (item.kind === "video" || !previewUrl) {
        resolveExistingProviderPreview(item).then(applyPreview).catch((error) => console.debug("[SimpCity Media Assistant] Gallery preview lookup:", error?.message || error));
      }
      card.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!state.galleryOpen || index >= state.galleryItems.length) return;
        state.galleryIndex = index;
        showGalleryItem();
      });
      galleryFileItems.appendChild(card);
    });
    updateGalleryFileViewActive(false);
    updateGalleryFileViewVisibility();
  };
  function initGalleryDom() {
    zoomOverlay = document.createElement("div");
    zoomOverlay.id = "sc-zoom-overlay";
    zoomImage = document.createElement("img");
    zoomImage.draggable = false;
    zoomImage.style.transform = "translate3d(0,0,0) scale(1)";
    zoomNative = document.createElement("div");
    zoomNative.className = "sc-gallery-native";
    zoomNative.style.display = "none";
    mediaHold = document.createElement("div");
    mediaHold.id = "sc-gallery-media-hold";
    mediaHold.style.display = "none";
    document.documentElement.appendChild(mediaHold);
    galleryMediaCache = /* @__PURE__ */ new Map();
    galleryPausedPageVideos = /* @__PURE__ */ new Set();
    galleryEmptyMessage = document.createElement("div");
    galleryEmptyMessage.id = "sc-gallery-empty-message";
    galleryEmptyMessageText = document.createElement("span");
    galleryEmptyMessageText.textContent = "No media is currently visible. Use the filter buttons to show images or GIFs/videos again.";
    galleryEmptyMessage.appendChild(galleryEmptyMessageText);
    galleryEmptyMessage.style.display = "none";
    zoomStage = document.createElement("div");
    zoomStage.id = "sc-gallery-stage";
    zoomStage.append(zoomImage, zoomNative);
    zoomOverlay.append(zoomStage, galleryEmptyMessage);
    document.documentElement.appendChild(zoomOverlay);
    closeGalleryButton = document.createElement("div");
    closeGalleryButton.id = "sc-close-zoom-btn";
    closeGalleryButton.textContent = "Close Gallery";
    document.documentElement.appendChild(closeGalleryButton);
    leftArrow = document.createElement("div");
    leftArrow.id = "sc-zoom-arrow-left";
    leftArrow.textContent = "‹";
    leftArrow.setAttribute("role", "button");
    leftArrow.setAttribute("aria-label", "Previous media");
    leftArrow.tabIndex = 0;
    document.documentElement.appendChild(leftArrow);
    rightArrow = document.createElement("div");
    rightArrow.id = "sc-zoom-arrow-right";
    rightArrow.textContent = "›";
    rightArrow.setAttribute("role", "button");
    rightArrow.setAttribute("aria-label", "Next media");
    rightArrow.tabIndex = 0;
    document.documentElement.appendChild(rightArrow);
    counter = document.createElement("div");
    counter.id = "sc-counter";
    document.documentElement.appendChild(counter);
    galleryTools = document.createElement("div");
    galleryTools.id = "sc-zoom-tools";
    slideshowRow = document.createElement("div");
    slideshowRow.className = "sc-slideshow-row";
    slideshowButton = document.createElement("button");
    slideshowButton.type = "button";
    slideshowButton.textContent = "Start Slideshow";
    slideshowSpeed = document.createElement("select");
    [0.5, 0.75, 1, 1.25, 1.5, 2, 2.5, 3].forEach((seconds) => {
      const option = document.createElement("option");
      option.value = String(seconds);
      option.textContent = seconds + "s";
      if (seconds === state.slideshowInterval) option.selected = true;
      slideshowSpeed.appendChild(option);
    });
    slideshowRow.append(slideshowButton, slideshowSpeed);
    galleryFilterRow = document.createElement("div");
    galleryFilterRow.className = "sc-gallery-filter-row sc-gallery-ui-hide-target";
    hideGalleryImagesButton = document.createElement("button");
    hideGalleryImagesButton.type = "button";
    hideGalleryImagesButton.textContent = "Hide Images";
    hideGalleryGifsButton = document.createElement("button");
    hideGalleryGifsButton.type = "button";
    hideGalleryGifsButton.textContent = "Hide GIFs";
    hideGalleryVideosButton = document.createElement("button");
    hideGalleryVideosButton.type = "button";
    hideGalleryVideosButton.textContent = "Hide Videos";
    galleryFilterRow.append(hideGalleryImagesButton, hideGalleryGifsButton, hideGalleryVideosButton);
    openOriginalButton = document.createElement("button");
    openOriginalButton.type = "button";
    openOriginalButton.className = "sc-gallery-ui-hide-target";
    openOriginalButton.textContent = "Open Original Media";
    gotoPostButton = document.createElement("button");
    gotoPostButton.type = "button";
    gotoPostButton.className = "sc-gallery-ui-hide-target";
    gotoPostButton.textContent = "Go To Post";
    galleryFileViewButton = document.createElement("button");
    galleryFileViewButton.type = "button";
    galleryFileViewButton.className = "sc-gallery-ui-hide-target sc-gallery-file-view-button";
    galleryFileViewButton.textContent = "Show File View";
    galleryFileViewButton.setAttribute("aria-pressed", "false");
    galleryFileViewButton.title = "Show or hide the gallery file preview strip";
    downloadImageButton = document.createElement("button");
    downloadImageButton.type = "button";
    downloadImageButton.className = "sc-gallery-ui-hide-target";
    downloadImageButton.textContent = "Download";
    galleryTools.append(
      slideshowRow,
      galleryFilterRow,
      openOriginalButton,
      gotoPostButton,
      galleryFileViewButton,
      downloadImageButton
    );
    document.documentElement.appendChild(galleryTools);
    hideGalleryUiButton = document.createElement("button");
    hideGalleryUiButton.id = "sc-gallery-hide-ui";
    hideGalleryUiButton.type = "button";
    hideGalleryUiButton.textContent = "Hide UI";
    hideGalleryUiButton.setAttribute("aria-pressed", "false");
    hideGalleryUiButton.title = "Hide or restore the gallery filters and media action buttons";
    hideGalleryUiButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      setGalleryUiHidden(!state.galleryUiHidden);
    });
    document.documentElement.appendChild(hideGalleryUiButton);
    GALLERY_FILE_VIEW_STORAGE_KEY = "galleryFileViewOpen";
    galleryFileView = document.createElement("section");
    galleryFileView.id = "sc-gallery-file-view";
    galleryFileView.setAttribute("aria-label", "Gallery file previews");
    galleryFileViewHeading = document.createElement("div");
    galleryFileViewHeading.className = "sc-gallery-file-view-heading";
    galleryFileViewTitle = document.createElement("span");
    galleryFileViewTitle.textContent = "Gallery Files";
    galleryFileViewHint = document.createElement("span");
    galleryFileViewHint.className = "sc-gallery-file-view-hint";
    galleryFileViewHint.textContent = "Select a file to view it";
    galleryFileViewHeading.append(galleryFileViewTitle, galleryFileViewHint);
    galleryFileItems = document.createElement("div");
    galleryFileItems.className = "sc-gallery-file-items";
    galleryFileItems.setAttribute("role", "list");
    galleryFileView.append(galleryFileViewHeading, galleryFileItems);
    document.documentElement.appendChild(galleryFileView);
    galleryFileViewLayoutFrame = null;
    addEventListener("resize", adjustGalleryPlayerForFileView, { passive: true });
    galleryFileViewButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      setGalleryFileViewOpen(!state.galleryFileViewOpen);
    });
  }

  // src/features/media-actions.js
  var mediaDetailsForItem = async (item) => {
    if (!item) return null;
    const details = await getGalleryMediaDetails(item);
    if (item.kind === "image") {
      details.image = item.el;
      details.id = getGoonboxImageId(item.el);
      details.pageUrl = getGoonboxPageUrl(item.el, details.id) || details.pageUrl;
    }
    return details;
  };
  var openOriginalMediaForItem = async (item, triggerButton = null) => {
    const label = triggerButton?.textContent || "Open Original Media";
    if (triggerButton) {
      triggerButton.disabled = true;
      triggerButton.textContent = "Opening...";
    }
    try {
      const d = await mediaDetailsForItem(item);
      if (!d) throw new Error("No media selected.");
      const url = d.kind === "image" ? d.pageUrl || d.originalUrl : d.kind === "redgifs" ? d.pageUrl : d.originalPageUrl || d.pageUrl || d.originalUrl;
      if (!url) throw new Error("Could not locate the original media URL.");
      if (typeof GM_openInTab === "function") GM_openInTab(url, { active: true, insert: true });
      else window.open(url, "_blank", "noopener");
      if (triggerButton) triggerButton.textContent = "Opened";
      return true;
    } catch (error) {
      console.error("[SimpCity Media Assistant] Open original media:", error);
      if (triggerButton) triggerButton.textContent = "Open Failed";
      alert(error.message || "Could not open original media.");
      return false;
    } finally {
      if (triggerButton) setTimeout(() => {
        triggerButton.disabled = false;
        triggerButton.textContent = label;
      }, 1500);
    }
  };
  var openOriginalImage = () => openOriginalMediaForItem(currentItem(), openOriginalButton);
  var findImagePost = (el) => {
    if (!(el instanceof Element)) return null;
    const direct = el.closest(
      'article.message--post, .message--post, article[data-content^="post-"], [data-content^="post-"], article.message, .message'
    );
    if (direct) return direct;
    const content2 = el.closest('[data-lb-id^="post-"], .message-userContent[data-lb-id]');
    if (content2) {
      const lbId = content2.getAttribute("data-lb-id") || "";
      if (/^post-\d+$/.test(lbId)) {
        const byContent = document.querySelector('[data-content="' + lbId + '"]');
        if (byContent) return byContent;
        const byId = document.getElementById("js-" + lbId) || document.getElementById(lbId);
        if (byId) return byId;
      }
      const root = content2.closest("article.message, .message, article");
      if (root) return root;
      const inner2 = content2.closest(".message-inner");
      if (inner2) return inner2.closest("article, .message") || inner2;
      return content2;
    }
    const inner = el.closest(".message-inner");
    if (inner) return inner.closest("article, .message") || inner;
    return null;
  };
  function initMediaActions() {
    openOriginalButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openOriginalImage();
    });
  }

  // src/gallery/slideshow.js
  var stopGallerySlideshow = () => {
    clearInterval(state.slideshowTimer);
    state.slideshowTimer = null;
    slideshowButton.textContent = "Start Slideshow";
    slideshowButton.classList.remove("active");
  };
  var startGallerySlideshow = () => {
    if (!state.galleryOpen || !state.galleryItems.length) return;
    clearInterval(state.slideshowTimer);
    state.slideshowTimer = setInterval(() => {
      if (!state.galleryOpen || !state.galleryItems.length) {
        stopGallerySlideshow();
        return;
      }
      nextGalleryImage();
    }, state.slideshowInterval * 1e3);
    slideshowButton.textContent = "Stop Slideshow";
    slideshowButton.classList.add("active");
  };
  function initGallerySlideshow() {
    slideshowButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.slideshowTimer ? stopGallerySlideshow() : startGallerySlideshow();
    });
    slideshowSpeed.addEventListener("change", () => {
      state.slideshowInterval = clamp(Number(slideshowSpeed.value), 0.5, 3);
      GM_setValue("gallerySlideshowInterval", state.slideshowInterval);
      if (state.slideshowTimer) startGallerySlideshow();
    });
  }

  // src/media/items.js
  var collectGalleryItems = () => {
    const items = [];
    const seenElements = /* @__PURE__ */ new Set();
    const seenRedgifs = /* @__PURE__ */ new Set();
    for (const candidate of $$(MEDIA_SEL)) {
      if (!(candidate instanceof Element) || !candidate.isConnected) continue;
      let el = candidate;
      if (el.tagName === "A" && getBunkrFileId(el.href || el.getAttribute("href") || "")) continue;
      if (el.classList?.contains("generic2wide-iframe-div")) {
        const inner = el.querySelector("iframe");
        if (inner) el = inner;
      }
      if (seenElements.has(el)) continue;
      seenElements.add(el);
      if (el.matches(IMG_SEL)) {
        const anchor = el.closest("a[href]");
        const rgId = getRedgifsId(anchor || el);
        if (rgId) {
          if (!seenRedgifs.has(rgId)) {
            seenRedgifs.add(rgId);
            items.push({ kind: "redgifs", id: rgId, el: anchor || el });
          }
          continue;
        }
        items.push({ kind: "image", el });
        continue;
      }
      const id = getRedgifsId(el);
      if (id) {
        if (seenRedgifs.has(id)) continue;
        seenRedgifs.add(id);
        items.push({ kind: "redgifs", id, el });
        continue;
      }
      if (el.tagName === "A" && !/\.(?:mp4|webm|mov|m4v)(?:$|[?#])/i.test(el.href || "") && !getTurboVideoId(el.href || "") && !getCyberdropFileId(el.href || "") && !getBunkrFileId(el.href || "") && !getYouTubeVideoId(el.href || "")) continue;
      if (el.tagName !== "VIDEO" && el.tagName !== "IFRAME" && el.tagName !== "A") continue;
      items.push({ kind: "video", el });
    }
    items.sort((a, b) => {
      if (a.el === b.el) return 0;
      const pos = a.el.compareDocumentPosition(b.el);
      return pos & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : pos & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
    });
    items.forEach((item) => {
      let preview = "";
      try {
        preview = downloadItemPreview(item);
      } catch {
      }
      if (preview) {
        item._existingPreviewSource = preview;
        if (item.el instanceof Element) existingMediaPreviewCache.set(item.el, preview);
      }
    });
    return items;
  };

  // src/ui/panel-buttons.js
  var refreshImagesMobileCount;
  var galleryButton;
  var scriptInfoButton;
  var refreshImagesButton;
  var panelFooter;
  var refreshImagesMobileButton;
  var refreshImagesMobileLabel;
  var updateRefreshImagesMobileCount = () => {
    const progress = state.preloadDiscoveryComplete ? `${state.loadedImages}/${state.totalImages}` : "…/…";
    refreshImagesMobileCount.textContent = progress;
    refreshImagesMobileButton.setAttribute("aria-label", `Refresh Images · ${state.preloadDiscoveryComplete ? `${state.loadedImages} of ${state.totalImages} images loaded` : "checking available images"}`);
  };
  var setRefreshImagesBusy = (busy) => {
    refreshImagesButton.disabled = !!busy;
    refreshImagesMobileButton.disabled = !!busy;
    refreshImagesButton.textContent = busy ? "Refreshing..." : "Refresh Images";
    refreshImagesMobileLabel.textContent = "RI";
    updateRefreshImagesMobileCount();
  };
  var runManualImageRefresh = async () => {
    if (refreshImagesButton.disabled || refreshImagesMobileButton.disabled) return;
    setRefreshImagesBusy(true);
    try {
      await preloadImages({ forceReload: true });
    } catch (error) {
      console.error("[SimpCity Media Assistant] Manual image refresh:", error);
    } finally {
      setRefreshImagesBusy(false);
    }
  };
  function initPanelButtons() {
    galleryButton = makeButton("Gallery View", async () => {
      stopAutoScroll();
      await loadThreadGifs();
      const items = collectGalleryItems();
      if (!items.length) {
        alert("No gallery images, videos, or RedGIFs embeds were found on this page.");
        return;
      }
      await openGallery(items[0].el);
    });
    scriptInfoButton = document.createElement("button");
    scriptInfoButton.className = "sc-script-info-button";
    scriptInfoButton.type = "button";
    scriptInfoButton.textContent = "Script Info";
    scriptInfoButton.setAttribute("aria-label", "Open Script Information");
    refreshImagesButton = document.createElement("button");
    refreshImagesButton.className = "sc-refresh-images-button";
    refreshImagesButton.type = "button";
    refreshImagesButton.textContent = state.mobileMode ? "RI" : "Refresh Images";
    refreshImagesButton.setAttribute("aria-label", "Refresh and reload thread images");
    refreshImagesButton.title = "Recheck available thread images and reload their original media";
    panelFooter = document.createElement("div");
    panelFooter.className = "sc-panel-footer";
    panelFooter.append(refreshImagesButton);
    refreshImagesMobileButton = document.createElement("button");
    refreshImagesMobileButton.className = "sc-refresh-images-mobile-button";
    refreshImagesMobileLabel = document.createElement("span");
    refreshImagesMobileLabel.className = "sc-refresh-images-mobile-label";
    refreshImagesMobileLabel.textContent = "RI";
    refreshImagesMobileCount = document.createElement("span");
    refreshImagesMobileCount.className = "sc-refresh-images-mobile-count";
    refreshImagesMobileCount.textContent = "…/…";
    refreshImagesMobileButton.append(refreshImagesMobileCount, refreshImagesMobileLabel);
    refreshImagesMobileButton.setAttribute("aria-label", "Refresh Images");
    refreshImagesMobileButton.title = "Recheck available thread images and reload their original media";
    refreshImagesButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      runManualImageRefresh();
    });
    refreshImagesMobileButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      runManualImageRefresh();
    });
  }

  // src/features/preload.js
  var updateBackgroundStatus = () => {
    updateRefreshImagesMobileCount();
    if (state.mobileMode || !state.backgroundStatusVisible) {
      preloadStatus.style.display = "none";
      return;
    }
    preloadStatus.style.display = "flex";
    const completed = state.loadedImages + state.failedImages;
    const percent = state.totalImages ? Math.min(100, Math.round(completed / state.totalImages * 100)) : 0;
    if (!state.totalImages) {
      preloadStatusTitle.textContent = state.preloadFinished ? "Background Loading Complete" : "Loading Original Media";
      preloadStatusPercent.textContent = state.preloadFinished ? "" : "...";
      preloadStatusTrack.style.display = "none";
      preloadStatusDetail.style.display = "block";
      preloadStatusDetail.textContent = state.preloadFinished ? "No images needed preloading." : "Finding images in this thread";
      return;
    }
    if (state.preloadFinished) {
      preloadStatusTitle.textContent = "Original Images Loaded";
      preloadStatusPercent.textContent = `${state.loadedImages}/${state.totalImages} · ${state.failedImages} Failed`;
      preloadStatusTrack.style.display = "none";
      preloadStatusDetail.style.display = "none";
    } else {
      preloadStatusTitle.textContent = "Loading Original Media";
      preloadStatusPercent.textContent = percent + "%";
      preloadStatusTrack.style.display = "block";
      preloadStatusDetail.style.display = "block";
      preloadStatusFill.style.width = percent + "%";
      preloadStatusDetail.textContent = `${state.loadedImages}/${state.totalImages} loaded · ${state.failedImages} Failed · URLs resolved: ${state.resolvedImages}/${state.totalImages}`;
    }
  };
  var finishPreload = () => {
    state.preloadFinished = true;
    state.loading = false;
    updateBackgroundStatus();
    if (state.autoScrollEnabled && !state.galleryOpen) startAutoScroll();
  };
  var preloadRunId = 0;
  var preloadImages = ({ forceReload = false } = {}) => {
    const runId = ++preloadRunId;
    state.preloadFinished = false;
    state.preloadDiscoveryComplete = false;
    state.backgroundStatusVisible = true;
    state.loading = false;
    state.totalImages = 0;
    state.loadedImages = 0;
    state.failedImages = 0;
    state.resolvedImages = 0;
    state.preparedImages = 0;
    preloadStatus.style.display = "none";
    preloadStatusFill.style.width = "0%";
    preloadStatusTrack.style.display = "block";
    preloadStatusDetail.style.display = "block";
    updateBackgroundStatus();
    if (!isThreadPage()) {
      state.preloadDiscoveryComplete = true;
      finishPreload();
      return Promise.resolve();
    }
    return (async () => {
      const imgs = await waitForThreadImages();
      if (runId !== preloadRunId || !isThreadPage()) return;
      state.preloadDiscoveryComplete = true;
      state.totalImages = imgs.length;
      updateBackgroundStatus();
      if (!state.totalImages) {
        finishPreload();
        return;
      }
      let next = 0;
      const settled = /* @__PURE__ */ new WeakSet();
      const markSettled = (img, ok) => {
        if (runId !== preloadRunId || settled.has(img)) return;
        settled.add(img);
        if (ok) state.loadedImages++;
        else state.failedImages++;
        updateBackgroundStatus();
        if (state.loadedImages + state.failedImages >= state.totalImages && state.preparedImages >= state.totalImages) finishPreload();
      };
      const markPrepared = () => {
        if (runId !== preloadRunId) return;
        state.preparedImages++;
        updateBackgroundStatus();
        if (state.preparedImages >= state.totalImages && state.loadedImages + state.failedImages >= state.totalImages) finishPreload();
      };
      const prepare = async (img) => {
        if (runId !== preloadRunId) return;
        let target = "";
        try {
          target = await getImageTarget(img, { refresh: forceReload });
        } catch {
        }
        if (runId !== preloadRunId) return;
        try {
          img.loading = "eager";
          img.decoding = "async";
          img.removeAttribute("srcset");
          img.removeAttribute("sizes");
          img.removeAttribute("data-srcset");
          img.removeAttribute("data-src");
          state.resolvedImages++;
          try {
            img.fetchPriority = img.getBoundingClientRect().top < innerHeight * 1.5 ? "high" : "low";
          } catch {
          }
          const current = img.getAttribute("src") || "";
          const final = target || current || img.currentSrc || img.src || "";
          img.addEventListener("load", () => markSettled(img, true), { once: true });
          img.addEventListener("error", () => markSettled(img, false), { once: true });
          if (final) {
            let normalized = "";
            try {
              normalized = new URL(current, location.href).href;
            } catch {
            }
            if (forceReload) {
              img.removeAttribute("src");
              img.setAttribute("src", final);
            } else if (final !== normalized) {
              img.setAttribute("src", final);
            }
          } else {
            markSettled(img, false);
          }
          markPrepared();
          if (img.complete) {
            setTimeout(() => {
              if (runId === preloadRunId && !settled.has(img) && img.complete) markSettled(img, img.naturalWidth > 0);
            }, 0);
          }
        } catch {
          state.resolvedImages++;
          markPrepared();
          markSettled(img, false);
        }
      };
      const worker = async () => {
        while (runId === preloadRunId && next < imgs.length) {
          const img = imgs[next++];
          await prepare(img);
        }
      };
      await Promise.all(Array.from({ length: Math.min(PRELOAD_WORKERS, imgs.length) }, worker));
      if (runId !== preloadRunId) return;
      if (state.preparedImages >= state.totalImages && state.loadedImages + state.failedImages >= state.totalImages) finishPreload();
      try {
        GM_setValue("goonboxOriginalUrlCache", state.persistedOriginalCache);
      } catch {
      }
    })().catch((error) => {
      if (runId === preloadRunId) {
        console.error("[SimpCity Media Assistant] Background preload:", error);
        finishPreload();
      }
    });
  };

  // src/gallery/index.js
  var updateGalleryFilterButtons = () => {
    hideGalleryImagesButton.textContent = state.galleryHideImages ? "Show Images" : "Hide Images";
    hideGalleryGifsButton.textContent = state.galleryHideGifs ? "Show GIFs" : "Hide GIFs";
    hideGalleryVideosButton.textContent = state.galleryHideVideos ? "Show Videos" : "Hide Videos";
    hideGalleryImagesButton.classList.toggle("active", state.galleryHideImages);
    hideGalleryGifsButton.classList.toggle("active", state.galleryHideGifs);
    hideGalleryVideosButton.classList.toggle("active", state.galleryHideVideos);
  };
  var applyGalleryFilters = (preferredItem) => {
    const oldIndex = state.galleryIndex;
    const current = preferredItem || currentItem();
    const filtered = state.galleryAllItems.filter((item) => {
      if (state.galleryHideImages && item.kind === "image" && !isGifImageItem(item)) return false;
      if (state.galleryHideGifs && (item.kind === "redgifs" || isGifImageItem(item) || downloadItemCategory(item) === "gif")) return false;
      if (state.galleryHideVideos && item.kind === "video") return false;
      return true;
    });
    state.galleryItems = filtered;
    const index = current ? state.galleryItems.indexOf(current) : -1;
    state.galleryIndex = state.galleryItems.length ? index >= 0 ? index : Math.min(oldIndex, state.galleryItems.length - 1) : 0;
    updateGalleryFilterButtons();
    renderGalleryFileView();
    showGalleryItem();
  };
  var openGallery = async (target, postScope = null) => {
    if (!target && !postScope) return;
    await loadThreadGifs();
    stopGallerySlideshow();
    state.galleryPausedAutoScroll = state.autoScrollEnabled;
    clearInterval(state.autoScrollTimer);
    state.autoScrollTimer = null;
    const pageItems = collectGalleryItems();
    pageItems.forEach((item) => {
      item.postElement = findImagePost(item.el) || postScope || null;
    });
    state.galleryAllItems = postScope ? pageItems.filter((item) => postScope.contains(item.el)) : pageItems;
    state.galleryHideImages = false;
    state.galleryHideGifs = false;
    state.galleryHideVideos = false;
    setGalleryUiHidden(false);
    state.galleryItems = state.galleryAllItems.slice();
    if (!state.galleryItems.length) {
      alert(postScope ? "No supported gallery media was found in this post." : "No gallery images, videos, or RedGIFs embeds were found on this page.");
      return;
    }
    let index = target ? state.galleryItems.findIndex((item) => item.el === target || item.el.contains?.(target) || target.contains?.(item.el)) : -1;
    if (index < 0 && target instanceof Element) {
      const id = getRedgifsId(target);
      if (id) index = state.galleryItems.findIndex((item) => item.kind === "redgifs" && item.id === id);
    }
    if (index < 0) index = 0;
    state.galleryIndex = index;
    updateGalleryFilterButtons();
    state.galleryOpen = true;
    renderGalleryFileView();
    updateGalleryFileViewVisibility();
    resetGalleryTransform();
    panel.style.display = "none";
    showMediaPanelButton.style.display = "none";
    mobileShowButton.style.display = "none";
    zoomOverlay.style.display = "flex";
    closeGalleryButton.style.display = "block";
    leftArrow.style.display = "flex";
    rightArrow.style.display = "flex";
    galleryTools.style.display = "flex";
    hideGalleryUiButton.style.display = "flex";
    showGalleryItem();
    updateInfoVisibility();
  };
  var closeGallery = () => {
    stopGallerySlideshow();
    stopGalleryMedia({ restore: true });
    state.galleryOpen = false;
    galleryPausedPageVideos.forEach((video) => {
      if (!video.isConnected) return;
      try {
        const play = video.play();
        if (play?.catch) play.catch(() => {
        });
      } catch {
      }
    });
    galleryPausedPageVideos.clear();
    zoomOverlay.style.display = "none";
    galleryEmptyMessage.style.display = "none";
    closeGalleryButton.style.display = "none";
    leftArrow.style.display = "none";
    rightArrow.style.display = "none";
    galleryTools.style.display = "none";
    hideGalleryUiButton.style.display = "none";
    updateGalleryFileViewVisibility();
    galleryFileView.style.display = "none";
    galleryFileItems.replaceChildren();
    zoomOverlay.classList.remove("sc-gallery-file-view-open");
    setGalleryUiHidden(false);
    counter.textContent = "";
    infoPanel.style.display = "none";
    infoShowButton.style.display = "none";
    if (state.panelHidden) {
      panel.style.display = "none";
      if (state.mobileMode) mobileShowButton.style.display = "flex";
      else showMediaPanelButton.style.display = "block";
    } else {
      panel.style.display = "block";
      if (state.mobileMode) {
        applyMobileMode();
      } else {
        updateBackgroundStatus();
        fitDesktopPanel();
      }
    }
    if (state.galleryPausedAutoScroll && state.autoScrollEnabled) {
      startAutoScroll();
    }
    state.galleryPausedAutoScroll = false;
    state.galleryItems = [];
    state.galleryAllItems = [];
  };
  function initGalleryActions() {
    hideGalleryImagesButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.galleryHideImages = !state.galleryHideImages;
      applyGalleryFilters();
    });
    hideGalleryGifsButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.galleryHideGifs = !state.galleryHideGifs;
      applyGalleryFilters();
    });
    hideGalleryVideosButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      state.galleryHideVideos = !state.galleryHideVideos;
      applyGalleryFilters();
    });
    closeGalleryButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      closeGallery();
    });
  }

  // src/features/post-actions.js
  var goToPostForItem = (item) => {
    if (!item) return;
    const post = (item.postElement?.isConnected ? item.postElement : null) || findImagePost(item.el) || findImagePost(item._generatedVideo) || findImagePost(item._rgVid);
    if (!post) {
      alert("Could not find the forum post containing this media.");
      return;
    }
    if (state.galleryOpen) {
      stopGallerySlideshow();
      closeGallery();
    } else if (downloadView.style.display === "flex") {
      closeDownloadMenu();
    }
    requestAnimationFrame(() => {
      post.scrollIntoView({ behavior: "smooth", block: "center" });
      post.classList.add("sc-gallery-post-target");
      setTimeout(() => post.classList.remove("sc-gallery-post-target"), 2200);
    });
  };
  var goToCurrentImagePost = () => goToPostForItem(currentItem());
  var downloadCurrentGalleryItem = async () => {
    const label = downloadImageButton.textContent;
    downloadImageButton.disabled = true;
    downloadImageButton.textContent = "Preparing...";
    try {
      downloadImageButton.textContent = "Downloading...";
      const filename = await downloadOneMedia(currentItem());
      downloadImageButton.textContent = "Downloaded";
      console.info("[SimpCity Media Assistant] Downloaded:", filename);
    } catch (error) {
      console.error("[SimpCity Media Assistant] Gallery download:", error);
      downloadImageButton.textContent = "Download Failed";
      alert("Media download failed:\n\n" + (error.message || "Unknown error"));
    } finally {
      setTimeout(() => {
        downloadImageButton.disabled = false;
        downloadImageButton.textContent = label;
      }, 1800);
    }
  };
  function initGalleryMediaButtons() {
    gotoPostButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      goToCurrentImagePost();
    });
    downloadImageButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      downloadCurrentGalleryItem();
    });
    leftArrow.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      previousGalleryImage();
    });
    rightArrow.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      nextGalleryImage();
    });
    [leftArrow, rightArrow].forEach((arrow, index) => arrow.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        index === 0 ? previousGalleryImage() : nextGalleryImage();
      }
    }));
  }

  // src/downloads/failures.js
  var downloadItemName = (item, index) => {
    if (item.kind === "redgifs") return item.id + ".mp4";
    const youtube = getYouTubeVideoInfo(item);
    if (youtube) return "YouTube Video (" + youtube.id + ")";
    const src = item.kind === "image" ? downloadItemPreview(item) : getMediaSource(item.el);
    if (src) {
      const name = filenameFromUrl(src);
      if (name !== "SimpCity-Image") return name;
    }
    return downloadItemType(item) + " " + (index + 1);
  };
  var getDownloadFailureKey = (item) => {
    if (!item) return "";
    const youtube = getYouTubeVideoInfo(item);
    if (youtube) return "youtube:" + youtube.id;
    if (item.kind === "redgifs" && item.id) return "redgifs:" + String(item.id).toLowerCase();
    if (item.kind === "image") {
      const goonboxId = getGoonboxImageId(item.el);
      if (goonboxId) return "goonbox:" + goonboxId;
    }
    const candidates = [];
    const add = (value) => {
      if (!value) return;
      const raw = String(value).trim();
      if (raw && !candidates.includes(raw)) candidates.push(raw);
    };
    try {
      getMediaSourceCandidates(item).forEach(add);
    } catch {
    }
    try {
      add(getMediaSource(item._generatedVideo || item.el));
    } catch {
    }
    if (item.kind === "image") {
      try {
        add(downloadItemPreview(item));
      } catch {
      }
    }
    const source = candidates.find((value) => value && value !== "about:blank") || "";
    if (source) {
      try {
        const url = new URL(source, location.href);
        return String(item.kind || "media") + ":" + url.origin + url.pathname;
      } catch {
        return String(item.kind || "media") + ":" + source;
      }
    }
    return String(item.kind || "media") + ":" + downloadItemName(item, 0);
  };
  var persistDownloadFailures = () => {
    try {
      const records = [...downloadFailures.entries()].map(([key, failure]) => ({
        key,
        name: String(failure.name || "Media file"),
        reason: String(failure.reason || "Download failed"),
        pageUrl: String(failure.pageUrl || ""),
        platform: String(failure.platform || ""),
        updatedAt: Number(failure.updatedAt) || Date.now()
      })).slice(-250);
      GM_setValue(DOWNLOAD_FAILURES_STORAGE_KEY, records);
    } catch (error) {
      console.warn("[SimpCity Media Assistant] Could not persist download failures:", error);
    }
  };
  var findItemForDownloadFailure = (key, failure) => {
    const current = state.downloadItems.find((item) => getDownloadFailureKey(item) === key);
    if (current) {
      failure.item = current;
      return current;
    }
    if (failure?.item?.el?.isConnected || failure?.item?.postElement?.isConnected) return failure.item;
    return null;
  };
  var updateDownloadFailureDisplay = () => {
    const failures = [...downloadFailures.entries()];
    downloadFailureList.replaceChildren();
    downloadFailureList.style.display = failures.length ? "block" : "none";
    if (failures.length) {
      const heading = document.createElement("div");
      heading.className = "sc-dl-failures-title";
      heading.textContent = `Failed Downloads (${failures.length})`;
      downloadFailureList.appendChild(heading);
      failures.forEach(([failureKey, failure]) => {
        const row = document.createElement("div");
        row.className = "sc-dl-failure-item";
        const message = document.createElement("span");
        message.textContent = failure.name + " — " + failure.reason;
        row.appendChild(message);
        if (failure.pageUrl) {
          const link = document.createElement("a");
          link.href = failure.pageUrl;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
          link.textContent = "Open Turbo Download Page";
          row.appendChild(link);
        }
        const actions = document.createElement("div");
        actions.className = "sc-dl-failure-actions";
        const failedItem = findItemForDownloadFailure(failureKey, failure);
        const retryButton = document.createElement("button");
        retryButton.type = "button";
        retryButton.textContent = "Retry";
        retryButton.disabled = !failedItem;
        retryButton.title = failedItem ? "Retry this download" : "Refresh the Download Menu to restore this item before retrying";
        retryButton.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          retryFailedDownload(failureKey, retryButton);
        });
        const goButton = document.createElement("button");
        goButton.type = "button";
        goButton.textContent = "Go To Post";
        goButton.disabled = !failedItem;
        goButton.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (failedItem) goToPostForItem(failedItem);
        });
        const originalButton = document.createElement("button");
        originalButton.type = "button";
        originalButton.textContent = "Open Original Media";
        originalButton.disabled = !failedItem;
        originalButton.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (failedItem) openOriginalMediaForItem(failedItem, originalButton);
        });
        actions.append(retryButton, goButton, originalButton);
        row.appendChild(actions);
        downloadFailureList.appendChild(row);
      });
    }
    downloadGrid.querySelectorAll(".sc-dl-card").forEach((card) => {
      const index = Number(card.dataset.downloadIndex);
      const item = state.downloadItems[index];
      const status = card.querySelector(".sc-dl-card-status");
      const button = card.querySelector(".sc-dl-card-download");
      const failure = item ? downloadFailures.get(getDownloadFailureKey(item)) : null;
      if (status) {
        status.hidden = !failure;
        status.textContent = failure ? "FAILED: " + failure.reason : "";
      }
      if (button && !button.disabled) button.textContent = failure ? "Retry" : "Download";
    });
  };
  var recordDownloadFailure = (item, index, error) => {
    const reason = String(error?.message || error || "Download failed");
    const mediaSource = getMediaSource(item?._generatedVideo || item?.el) || "";
    const turboSource = getTurboVideoId(mediaSource) ? mediaSource : getMediaSourceCandidates(item).find((candidate) => getTurboVideoId(candidate)) || "";
    const turboId = getTurboVideoId(turboSource);
    const youtube = getYouTubeVideoInfo(item);
    const goonboxId = item?.kind === "image" ? getGoonboxImageId(item.el) : "";
    const pageUrl = error?.turboDownloadPageUrl || item?._turboDownloadPageUrl || (turboId ? "https://turbo.cr/d/" + encodeURIComponent(turboId) : "");
    const key = getDownloadFailureKey(item);
    if (!key) return;
    downloadFailures.set(key, {
      key,
      item,
      name: downloadItemName(item, index),
      reason,
      pageUrl,
      platform: youtube ? "YouTube" : goonboxId ? "Goonbox" : error?.mediaPlatform || "",
      updatedAt: Date.now()
    });
    persistDownloadFailures();
    updateDownloadFailureDisplay();
  };
  var clearDownloadFailure = (item) => {
    const key = getDownloadFailureKey(item);
    if (key && downloadFailures.delete(key)) {
      persistDownloadFailures();
      updateDownloadFailureDisplay();
    }
  };
  var retryFailedDownload = async (key, button) => {
    const failure = downloadFailures.get(key);
    const item = failure ? findItemForDownloadFailure(key, failure) : null;
    if (!item) {
      alert("This media item is no longer available on the current page. Refresh the Download Menu and try again.");
      return;
    }
    const label = button.textContent;
    button.disabled = true;
    button.textContent = "Retrying...";
    try {
      const filename = await downloadOneMedia(item);
      clearDownloadFailure(item);
      downloadProgress.textContent = "Downloaded: " + filename;
    } catch (error) {
      recordDownloadFailure(item, Math.max(0, state.downloadItems.indexOf(item)), error);
      downloadProgress.textContent = "Retry failed for " + downloadItemName(item, Math.max(0, state.downloadItems.indexOf(item))) + ". See Failed Downloads.";
      console.error("[SimpCity Media Assistant] Retry download:", error);
    } finally {
      if (button.isConnected) {
        button.disabled = false;
        button.textContent = label;
      }
    }
  };
  var syncDownloadFailurePageScope = () => {
    const nextScope = getDownloadFailureScope2();
    if (nextScope === state.activeDownloadFailureScope) return;
    state.activeDownloadFailureScope = nextScope;
    downloadFailures.clear();
    try {
      GM_setValue(DOWNLOAD_FAILURES_STORAGE_KEY, []);
    } catch {
    }
    try {
      sessionStorage.setItem(DOWNLOAD_FAILURES_SCOPE_SESSION_KEY, nextScope);
    } catch {
    }
    updateDownloadFailureDisplay();
  };
  var wrapDownloadFailureHistoryMethod = (method) => {
    const original = history[method];
    if (typeof original !== "function" || original.__scmaFailureScopeWrapped) return;
    const wrapped = function(...args) {
      const result = original.apply(this, args);
      queueMicrotask(syncDownloadFailurePageScope);
      return result;
    };
    wrapped.__scmaFailureScopeWrapped = true;
    history[method] = wrapped;
  };
  wrapDownloadFailureHistoryMethod("pushState");
  wrapDownloadFailureHistoryMethod("replaceState");
  addEventListener("popstate", syncDownloadFailurePageScope);
  addEventListener("hashchange", syncDownloadFailurePageScope);
  addEventListener("pageshow", syncDownloadFailurePageScope);

  // src/downloads/render.js
  var renderDownloadItems = () => {
    downloadGrid.innerHTML = "";
    state.downloadSelected.clear();
    state.downloadItems = collectGalleryItems();
    state.downloadItems.forEach((item) => {
      item.postElement = item.postElement?.isConnected ? item.postElement : findImagePost(item.el) || findImagePost(item._generatedVideo) || findImagePost(item._rgVid) || null;
    });
    if (!state.downloadItems.length) {
      const empty = document.createElement("div");
      empty.className = "sc-dl-empty";
      empty.textContent = "No images or videos were found on this page.";
      downloadGrid.appendChild(empty);
      downloadProgress.textContent = "No media available.";
      updateDownloadSelection();
      return;
    }
    const fragment = document.createDocumentFragment();
    state.downloadItems.forEach((item, index) => {
      const card = document.createElement("div");
      card.className = "sc-dl-card";
      card.dataset.mediaType = downloadItemCategory(item);
      card.dataset.downloadIndex = String(index);
      card.dataset.searchText = [downloadItemName(item, index), downloadItemType(item), downloadItemCategory(item)].join(" ").toLocaleLowerCase();
      const preview = document.createElement("div");
      preview.className = "sc-dl-preview";
      const placeholder = document.createElement("div");
      placeholder.className = "sc-dl-placeholder";
      placeholder.textContent = downloadItemType(item);
      preview.appendChild(placeholder);
      const typeBadge = document.createElement("div");
      typeBadge.className = "sc-dl-type sc-dl-type-" + downloadItemCategory(item);
      typeBadge.textContent = downloadItemType(item).toUpperCase();
      const checkboxLabel = document.createElement("label");
      checkboxLabel.className = "sc-dl-select";
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.addEventListener("change", () => {
        if (checkbox.checked) state.downloadSelected.add(item);
        else state.downloadSelected.delete(item);
        updateDownloadSelection();
      });
      const label = document.createElement("span");
      label.textContent = "Select";
      checkboxLabel.append(checkbox, label);
      const name = document.createElement("div");
      name.className = "sc-dl-name";
      name.textContent = downloadItemName(item, index);
      const status = document.createElement("div");
      status.className = "sc-dl-card-status";
      status.hidden = true;
      const controlsButton = document.createElement("button");
      controlsButton.type = "button";
      controlsButton.className = "sc-dl-card-controls";
      controlsButton.textContent = "Controls";
      controlsButton.setAttribute("aria-expanded", "false");
      controlsButton.title = "Show actions for this media item";
      const actions = document.createElement("div");
      actions.className = "sc-dl-card-actions";
      actions.hidden = true;
      controlsButton.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        actions.hidden = !actions.hidden;
        controlsButton.setAttribute("aria-expanded", String(!actions.hidden));
      });
      const goToPostCardButton = document.createElement("button");
      goToPostCardButton.type = "button";
      goToPostCardButton.textContent = "Go To Post";
      goToPostCardButton.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        goToPostForItem(item);
      });
      const openOriginalCardButton = document.createElement("button");
      openOriginalCardButton.type = "button";
      openOriginalCardButton.textContent = "Open Original Media";
      openOriginalCardButton.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        openOriginalMediaForItem(item, openOriginalCardButton);
      });
      const single = document.createElement("button");
      single.type = "button";
      single.className = "sc-dl-card-download";
      single.textContent = "Download";
      single.addEventListener("click", async (e) => {
        e.preventDefault();
        e.stopPropagation();
        clearDownloadFailure(item);
        single.disabled = true;
        single.textContent = "Downloading...";
        try {
          const filename = await downloadOneMedia(item);
          single.textContent = "Done";
          downloadProgress.textContent = "Downloaded: " + filename;
        } catch (error) {
          recordDownloadFailure(item, index, error);
          single.textContent = "Retry";
          downloadProgress.textContent = "Download failed for " + downloadItemName(item, index) + ". See the Failed Downloads list.";
          console.error("[SimpCity Media Assistant] Download menu:", error);
        } finally {
          single.disabled = false;
          if (!downloadFailures.has(getDownloadFailureKey(item))) setTimeout(() => {
            if (!single.disabled) single.textContent = "Download";
          }, 1500);
        }
      });
      actions.append(goToPostCardButton, openOriginalCardButton, single);
      card.addEventListener("click", (e) => {
        if (e.target.closest?.("button,label,input")) return;
        checkbox.checked = !checkbox.checked;
        checkbox.dispatchEvent(new Event("change"));
      });
      card.append(preview, typeBadge, checkboxLabel, name, status, controlsButton, actions);
      fragment.appendChild(card);
    });
    downloadGrid.appendChild(fragment);
    applyDownloadFilter();
    updateDownloadFailureDisplay();
    state.downloadItems.forEach((item, index) => {
      const card = downloadGrid.children[index];
      const preview = card?.querySelector(".sc-dl-preview");
      if (preview) fillDownloadPreview(item, preview, index);
    });
    downloadProgress.textContent = `${state.downloadItems.length} media items found. Choose items individually or select all.`;
    updateDownloadFailureDisplay();
    updateDownloadSelection();
  };

  // src/downloads/menu.js
  var downloadMenuLabel;
  var downloadMenuAttachButton;
  var downloadMenuButton;
  var moveDownloadViewToPanel = () => {
    if (state.downloadFullscreenActive) {
      state.downloadFullscreenActive = false;
      downloadFullscreen.style.display = "none";
      panel.appendChild(downloadView);
      downloadView.classList.remove("sc-dl-fullscreen-view", "sc-dl-panel-view");
    }
  };
  var openDownloadFullscreenView = () => {
    state.downloadFullscreenActive = true;
    downloadView.classList.remove("sc-dl-panel-view");
    downloadView.classList.add("sc-dl-fullscreen-view");
    downloadFullscreen.appendChild(downloadView);
    downloadFullscreen.style.display = "flex";
    panel.style.display = "none";
    showMediaPanelButton.style.display = "none";
    mobileShowButton.style.display = "none";
    applyDownloadThumbnailSize();
  };
  var attachDownloadToPanel = () => {
    moveDownloadViewToPanel();
    if (downloadSearch.value) {
      downloadSearch.value = "";
      applyDownloadFilter();
    }
    downloadView.classList.remove("sc-dl-fullscreen-view");
    downloadView.classList.add("sc-dl-panel-view");
    state.panelHidden = false;
    try {
      GM_setValue("panelHidden", false);
    } catch {
    }
    panel.style.display = "block";
    showMediaPanelButton.style.display = "none";
    mobileShowButton.style.display = "none";
    content.style.display = "none";
    downloadView.style.display = "flex";
    panel.classList.toggle("sc-download-open", state.mobileMode);
    if (state.mobileMode) {
      applyMobileMode();
      panel.classList.add("sc-download-open");
      fitMobilePanel();
    } else {
      fitDesktopPanel();
    }
  };
  var openDownloadMenu = async (attachDirectly = false) => {
    content.style.display = "none";
    downloadView.style.display = "flex";
    panel.classList.toggle("sc-download-open", state.mobileMode);
    downloadProgress.textContent = "Loading expandable GIFs and media...";
    if (attachDirectly) {
      state.downloadFullscreenActive = false;
      downloadFullscreen.style.display = "none";
      downloadView.classList.remove("sc-dl-fullscreen-view");
      downloadView.classList.add("sc-dl-panel-view");
    } else {
      openDownloadFullscreenView();
    }
    await loadThreadGifs();
    if (downloadView.style.display !== "flex") return;
    renderDownloadItems();
    if (attachDirectly) {
      attachDownloadToPanel();
    } else if (!state.downloadFullscreenActive) {
      if (state.mobileMode) fitMobilePanel();
      else fitDesktopPanel();
    }
  };
  var closeDownloadMenu = () => {
    moveDownloadViewToPanel();
    downloadView.classList.remove("sc-dl-panel-view", "sc-dl-fullscreen-view");
    downloadView.style.display = "none";
    content.style.display = "flex";
    panel.classList.remove("sc-download-open");
    if (state.panelHidden) {
      panel.style.display = "none";
      if (state.mobileMode) mobileShowButton.style.display = "flex";
      else showMediaPanelButton.style.display = "block";
    } else {
      panel.style.display = "block";
      showMediaPanelButton.style.display = "none";
      mobileShowButton.style.display = "none";
    }
    if (state.mobileMode) applyMobileMode();
    else fitDesktopPanel();
  };
  function initDownloadMenu() {
    downloadBackButton.addEventListener("click", closeDownloadMenu);
    fullscreenPanelButton.addEventListener("click", openDownloadFullscreenView);
    attachDownloadToPanelButton.addEventListener("click", attachDownloadToPanel);
    downloadFilter.addEventListener("change", applyDownloadFilter);
    downloadSearch.addEventListener("input", applyDownloadFilter);
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && state.downloadFullscreenActive && !state.galleryOpen) {
        e.preventDefault();
        closeDownloadMenu();
      }
    });
    refreshDownloadButton.addEventListener("click", () => {
      if (!state.downloadRunning) renderDownloadItems();
    });
    selectAllButton.addEventListener("click", () => {
      if (state.downloadRunning) return;
      downloadGrid.querySelectorAll(".sc-dl-card").forEach((card) => {
        if (card.hidden) return;
        const index = Array.prototype.indexOf.call(downloadGrid.children, card);
        const item = state.downloadItems[index];
        if (item) state.downloadSelected.add(item);
        const box = card.querySelector('input[type="checkbox"]');
        if (box) box.checked = true;
      });
      updateDownloadSelection();
    });
    clearSelectionButton.addEventListener("click", () => {
      if (state.downloadRunning) return;
      state.downloadSelected.clear();
      downloadGrid.querySelectorAll('input[type="checkbox"]').forEach((box) => {
        box.checked = false;
      });
      updateDownloadSelection();
    });
    stopDownloadsButton.addEventListener("click", () => {
      state.downloadCancel = true;
      downloadProgress.textContent = "Stopping after the current download...";
    });
    downloadSelectedButton.addEventListener("click", async () => {
      if (state.downloadRunning) return;
      const selected = state.downloadItems.filter((item) => state.downloadSelected.has(item));
      if (!selected.length) return;
      state.downloadRunning = true;
      state.downloadCancel = false;
      stopDownloadsButton.disabled = false;
      downloadSelectedButton.disabled = true;
      let completed = 0, failed = 0;
      for (const img of selected) {
        if (state.downloadCancel) break;
        try {
          downloadProgress.textContent = `Downloading ${completed + failed + 1}/${selected.length}...`;
          await downloadOneMedia(img);
          completed++;
          clearDownloadFailure(img);
        } catch (error) {
          failed++;
          recordDownloadFailure(img, state.downloadItems.indexOf(img), error);
          console.error("[SimpCity Media Assistant] Bulk download:", error);
        }
        downloadProgress.textContent = `Downloading: ${completed + failed}/${selected.length} · ${completed} Successful · ${failed} Failed`;
        await delay(500);
      }
      state.downloadRunning = false;
      stopDownloadsButton.disabled = true;
      downloadProgress.textContent = state.downloadCancel ? `Stopped · ${completed} Downloaded · ${failed} Failed${failed ? " · See Failed Downloads below" : ""}` : `Finished · ${completed} Downloaded · ${failed} Failed${failed ? " · See Failed Downloads below" : ""}`;
      updateDownloadFailureDisplay();
      updateDownloadSelection();
    });
    downloadMenuButton = makeButton("Download Menu", () => openDownloadMenu(false), "sc-btn sc-download-menu-main");
    downloadMenuLabel = document.createElement("span");
    downloadMenuLabel.className = "sc-download-menu-label";
    downloadMenuLabel.textContent = "Download Menu";
    downloadMenuButton.textContent = "";
    downloadMenuButton.appendChild(downloadMenuLabel);
    downloadMenuAttachButton = document.createElement("button");
    downloadMenuAttachButton.className = "sc-default-btn sc-download-menu-attach";
    downloadMenuAttachButton.type = "button";
    downloadMenuAttachButton.textContent = "Attach";
    downloadMenuAttachButton.setAttribute("aria-label", "Attach the Download Menu to the floating panel");
    downloadMenuAttachButton.title = "Open the Download Menu attached to the floating panel";
    downloadMenuAttachButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!state.loading) openDownloadMenu(true);
    });
    downloadMenuButton.appendChild(downloadMenuAttachButton);
  }

  // src/ui/mobile.js
  function fitMobilePanel() {
    if (!state.mobileMode) return;
    requestAnimationFrame(() => {
      panel.style.height = "auto";
      const h = clamp(
        panel.scrollHeight,
        0,
        Math.max(0, innerHeight - 28)
      );
      panel.style.height = h + "px";
      panel.style.overflow = "hidden";
      panel.style.top = clamp(
        num(panel.style.top) || 120,
        0,
        Math.max(0, innerHeight - h)
      ) + "px";
    });
  }
  var applyMobileMode = () => {
    document.documentElement.classList.toggle("scma-mobile-mode", state.mobileMode);
    if (state.mobileMode) {
      panel.classList.add("sc-mobile");
      panel.style.display = "block";
      panel.style.resize = "none";
      panel.style.width = "86px";
      panel.style.minWidth = "86px";
      panel.style.maxWidth = "86px";
      panel.style.height = "auto";
      panel.style.minHeight = "0";
      panel.style.maxHeight = "calc(100vh - 28px)";
      panel.style.padding = "5px";
      title.style.display = "none";
      refreshImagesButton.textContent = "RI";
      refreshImagesMobileLabel.textContent = "RI";
      defaultPanelButton.textContent = "Default";
      mobileButton.textContent = "M";
      hideButton.textContent = "H";
      preloadStatus.style.display = "none";
      extraControls.style.display = state.moreControlsOpen ? "flex" : "none";
      moreButton.textContent = state.moreControlsOpen ? "-" : "+";
      applyMobileLabels();
      downloadMenuButton.classList.add("sc-download-menu-hidden");
      downloadMenuButton.style.display = "none";
      hideAllButton.textContent = "H";
      updateExpandButton();
      if (downloadView.style.display === "flex") {
        panel.classList.add("sc-download-open");
      }
      fitMobilePanel();
    } else {
      panel.classList.remove("sc-mobile", "sc-download-open");
      panel.style.resize = "both";
      panel.style.minWidth = "230px";
      panel.style.minHeight = "150px";
      panel.style.maxWidth = "calc(100vw - 28px)";
      panel.style.maxHeight = "calc(100vh - 28px)";
      panel.style.padding = "12px";
      title.style.display = "";
      refreshImagesButton.textContent = "Refresh Images";
      refreshImagesMobileLabel.textContent = "RI";
      defaultPanelButton.textContent = "Default";
      mobileButton.textContent = "Mobile";
      hideButton.textContent = "Hide";
      restoreLabels();
      downloadMenuButton.classList.remove("sc-download-menu-hidden");
      downloadMenuButton.style.display = "flex";
      hideAllButton.textContent = state.allImagesHidden ? "Show All Images" : "Hide All Images";
      updateExpandButton();
      extraControls.style.display = state.moreControlsOpen ? "flex" : "none";
      moreButton.textContent = state.moreControlsOpen ? "Hide More Controls" : "More Controls";
      updatePanelScale();
      updateBackgroundStatus();
    }
  };
  var hideMainPanel = () => {
    state.panelHidden = true;
    GM_setValue("panelHidden", true);
    panel.style.display = "none";
    if (state.mobileMode) {
      mobileShowButton.style.display = "flex";
      showMediaPanelButton.style.display = "none";
    } else {
      showMediaPanelButton.style.display = "block";
      mobileShowButton.style.display = "none";
    }
  };
  var showMainPanel = () => {
    state.panelHidden = false;
    GM_setValue("panelHidden", false);
    panel.style.display = "block";
    if (state.mobileMode) {
      applyMobileMode();
      mobileShowButton.style.display = "none";
    } else {
      showMediaPanelButton.style.display = "none";
      updateBackgroundStatus();
      fitDesktopPanel();
    }
  };
  function initMobile() {
    hideButton.addEventListener("click", hideMainPanel);
    showMediaPanelButton.addEventListener("click", showMainPanel);
    mobileShowButton.addEventListener("click", showMainPanel);
    mobileButton.addEventListener("click", () => {
      state.mobileMode = !state.mobileMode;
      GM_setValue("mobileMode", state.mobileMode);
      GM_setValue("panelHidden", false);
      GM_setValue("moreControlsOpen", false);
      location.reload();
    });
  }

  // src/ui/panel-controls.js
  var previousPageButton;
  var nextPageButton;
  var reactionSortButton;
  var dateSortButton;
  var extraControls;
  var moreButton;
  var scrollTopButton;
  var scrollBottomButton;
  var mostRecentPostButton;
  function initPanelControls() {
    extraControls = document.createElement("div");
    extraControls.className = "sc-extra";
    extraControls.style.display = state.moreControlsOpen ? "flex" : "none";
    previousPageButton = makeButton("Previous Page", () => {
      stopAutoScroll();
      if (!clickPreviousPage()) alert("Could not find the Previous Page control on this page.");
    });
    nextPageButton = makeButton("Next Page", () => {
      stopAutoScroll();
      if (!clickNextPage()) alert("Could not find the Next Page control on this page.");
    });
    reactionSortButton = makeButton("Sort By Reaction", () => {
      stopAutoScroll();
      if (!clickReactionSort()) alert("Could not find the Sort By Reaction control on this page.");
    });
    dateSortButton = makeButton("Sort By Date", () => {
      stopAutoScroll();
      if (!clickDateSort()) alert("Could not find the Sort By Date control on this page.");
    });
  }
  function initPanelFooter() {
    extraControls.append(
      autoBox,
      previousPageButton,
      nextPageButton,
      reactionSortButton,
      dateSortButton
    );
    moreButton = makeButton(
      state.moreControlsOpen ? "Hide More Controls" : "More Controls",
      () => {
        state.moreControlsOpen = !state.moreControlsOpen;
        GM_setValue("moreControlsOpen", state.moreControlsOpen);
        extraControls.style.display = state.moreControlsOpen ? "flex" : "none";
        moreButton.textContent = state.mobileMode ? state.moreControlsOpen ? "-" : "+" : state.moreControlsOpen ? "Hide More Controls" : "More Controls";
        state.mobileMode ? fitMobilePanel() : fitDesktopPanel();
      }
    );
    scrollTopButton = makeButton("Scroll To Top", () => {
      stopAutoScroll();
      scrollTo({ top: 0, behavior: "smooth" });
    });
    scrollBottomButton = makeButton("Scroll To Bottom", () => {
      stopAutoScroll();
      scrollTo({ top: document.body.scrollHeight, behavior: "smooth" });
    });
    mostRecentPostButton = makeButton("Most Recent Post", runMostRecentPost);
  }

  // src/ui/buttons.js
  var makeButton = (label, action, cls = "sc-btn") => {
    const b = document.createElement("div");
    b.className = cls;
    b.textContent = label;
    b.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!state.loading) action();
    });
    return b;
  };
  var originalLabels = /* @__PURE__ */ new WeakMap();
  var mobileLabel = (t) => {
    if (t.includes("Scroll To Top")) return "T";
    if (t.includes("Scroll To Bottom")) return "B";
    if (t.includes("Most Recent Post")) return "MR";
    if (t.includes("Gallery")) return "G";
    if (t.includes("Download Menu")) return "D";
    if (t.includes("Hide All Images") || t.includes("Show All Images")) return "H";
    if (t.includes("Expanded All Images") || t.includes("Shrink All Images")) return "E";
    if (t === "More Controls") return "+";
    if (t === "Hide More Controls") return "-";
    if (t.includes("Auto Scroll")) return "A";
    if (t.includes("Previous Page")) return "P";
    if (t.includes("Next Page")) return "N";
    if (t.includes("Sort By Reaction")) return "R";
    if (t.includes("Sort By Date")) return "D";
    if (t.includes("Up")) return "U";
    if (t.includes("Down")) return "D";
    if (t.includes("+ Speed")) return "+";
    if (t.includes("- Speed")) return "-";
    return t[0] || "?";
  };
  var getMainButtonLabelNode = (b) => b.querySelector(":scope > .sc-download-menu-label, :scope > .sc-auto-label") || b;
  var applyMobileLabels = () => {
    content.querySelectorAll(".sc-btn").forEach((b) => {
      const labelNode = getMainButtonLabelNode(b);
      if (!originalLabels.has(b)) originalLabels.set(b, labelNode.textContent);
      const label = originalLabels.get(b);
      labelNode.textContent = mobileLabel(label);
      b.title = label;
    });
    if (typeof moreButton !== "undefined") {
      moreButton.textContent = state.moreControlsOpen ? "-" : "+";
    }
  };
  var restoreLabels = () => {
    content.querySelectorAll(".sc-btn").forEach((b) => {
      const labelNode = getMainButtonLabelNode(b);
      if (originalLabels.has(b)) labelNode.textContent = originalLabels.get(b);
      b.title = "";
    });
    if (typeof moreButton !== "undefined") {
      moreButton.textContent = state.moreControlsOpen ? "Hide More Controls" : "More Controls";
    }
  };

  // src/features/thread-videos.js
  var autoPausedThreadVideos = /* @__PURE__ */ new WeakSet();
  var autoStartThenPauseThreadVideo = (video) => {
    if (!(video instanceof HTMLVideoElement) || !video.isConnected || autoPausedThreadVideos.has(video)) return;
    if (!findImagePost(video)) return;
    if (video.closest("#sc-controls,#sc-gallery-media-hold,#sc-zoom-overlay,#sc-download-fullscreen,#sc-script-info-overlay")) return;
    const hasSource = !!(video.currentSrc || video.getAttribute("src") || video.getAttribute("data-src") || video.querySelector("source[src],source[data-src]"));
    if (!hasSource) return;
    autoPausedThreadVideos.add(video);
    let pausedAfterStart = false;
    const pauseAfterStart = () => {
      if (galleryPlaybackVideos.has(video)) return;
      if (pausedAfterStart) return;
      pausedAfterStart = true;
      try {
        video.pause();
      } catch {
      }
      video.removeEventListener("playing", pauseAfterStart);
    };
    try {
      video.muted = true;
      video.defaultMuted = true;
      video.setAttribute("muted", "");
      video.playsInline = true;
      video.setAttribute("playsinline", "");
    } catch {
    }
    video.addEventListener("playing", pauseAfterStart, { once: true });
    try {
      const attempt = video.play();
      if (attempt && typeof attempt.then === "function") attempt.then(pauseAfterStart).catch((error) => {
        console.debug("[SimpCity Media Assistant] Video autoplay was blocked:", error?.message || error);
      });
    } catch (error) {
      console.debug("[SimpCity Media Assistant] Video autoplay was blocked:", error?.message || error);
    }
  };
  var inspectThreadVideoNode = (node) => {
    if (node instanceof HTMLVideoElement) autoStartThenPauseThreadVideo(node);
    if (node instanceof Element || node instanceof DocumentFragment) {
      node.querySelectorAll?.("video").forEach(autoStartThenPauseThreadVideo);
      if (node instanceof HTMLSourceElement) autoStartThenPauseThreadVideo(node.closest("video"));
    }
  };
  var autoStartThenPauseThreadVideos = () => {
    document.querySelectorAll("video").forEach(autoStartThenPauseThreadVideo);
  };

  // src/features/post-gallery.js
  var attachedMedia = /* @__PURE__ */ new WeakSet();
  var postGalleryButtonsAttached = /* @__PURE__ */ new WeakSet();
  var attachPostGalleryButtons = () => {
    const postSelector = 'article.message--post, .message--post, article[data-content^="post-"], [data-content^="post-"]';
    const posts = [...new Set($$(postSelector))].filter((post) => post instanceof HTMLElement && post.isConnected);
    posts.forEach((post) => {
      if (post.hasAttribute("data-sc-post-number")) post.removeAttribute("data-sc-post-number");
      const existingRow = post.querySelector(":scope > .sc-post-gallery-actions");
      if (postGalleryButtonsAttached.has(post) && existingRow?.querySelector(".sc-post-gallery-button")) {
        existingRow.querySelector(".sc-post-number")?.remove();
        return;
      }
      let row = existingRow;
      if (!row) {
        row = document.createElement("div");
        row.className = "sc-post-gallery-actions";
        const postTop = post.querySelector(":scope > .message-inner") || post.firstElementChild;
        if (postTop) post.insertBefore(row, postTop);
        else post.insertBefore(row, post.firstChild);
      }
      row.querySelectorAll(".sc-post-number").forEach((number) => number.remove());
      let button = row.querySelector(".sc-post-gallery-button");
      if (!button) {
        button = document.createElement("button");
        button.type = "button";
        button.className = "sc-post-gallery-button";
        button.textContent = "Gallery View";
        button.setAttribute("aria-label", "Open this post in Gallery View");
        button.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          stopAutoScroll();
          const firstPostMedia = collectGalleryItems().find((item) => post.contains(item.el));
          if (firstPostMedia) openGallery(firstPostMedia.el);
          else alert("No supported gallery media was found in this post.");
        });
        row.appendChild(button);
      }
      postGalleryButtonsAttached.add(post);
    });
  };
  var attachGallery = () => {
    $$("img.bbImage").forEach((img) => {
      if (!attachedMedia.has(img)) {
        attachedMedia.add(img);
        img.addEventListener("click", (e) => {
          if (state.galleryOpen) return;
          const id = getRedgifsId(img.closest("a[href]") || img);
          e.preventDefault();
          e.stopPropagation();
          openGallery(
            id ? img.closest("a[href]") || img : img
          );
        }, true);
      }
      if (state.allImagesHidden) {
        img.style.setProperty("display", "none", "important");
      } else if (state.allImagesExpanded) {
        applyExpandedImage(img);
      }
    });
    $$(
      'a[href*="redgifs.com/watch"],a[href*="redgifs.com/ifr"]'
    ).forEach((a) => {
      if (attachedMedia.has(a)) return;
      attachedMedia.add(a);
      a.addEventListener("click", (e) => {
        if (state.galleryOpen) return;
        const id = getRedgifsId(a);
        if (!id) return;
        e.preventDefault();
        e.stopPropagation();
        openGallery(a);
      }, true);
    });
    attachPostGalleryButtons();
    observeRedgifsPlaceholders();
  };

  // src/ui/styles.js
  var style;
  function injectStyles() {
    style = document.createElement("style");
    style.textContent = `
.sc-panel{position:fixed;left:14px;top:120px;z-index:2147483647;width:360px;height:430px;min-width:230px;min-height:150px;max-width:calc(100vw - 28px);max-height:calc(100vh - 28px);display:none;padding:12px;box-sizing:border-box;background:rgba(18,18,18,.96);color:#e6e6e6;border:1px solid #2b2b2b;border-radius:16px;font-family:system-ui,sans-serif;font-size:calc(13px * var(--sc-scale,1));font-weight:bold;line-height:1.2;box-shadow:0 8px 24px rgba(0,0,0,.6);resize:both;overflow:hidden;--sc-scale:1}
.sc-panel *{box-sizing:border-box}
.sc-header{width:100%;min-height:calc(28px * var(--sc-scale,1));margin-bottom:calc(8px * var(--sc-scale,1));display:flex;align-items:center;gap:calc(6px * var(--sc-scale,1));color:#3aff9d;user-select:none}
.sc-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:move;touch-action:none;font-size:calc(14px * var(--sc-scale,1))}
.sc-header-btn{flex:0 0 auto;display:flex;align-items:center;justify-content:center;padding:calc(5px * var(--sc-scale,1)) calc(8px * var(--sc-scale,1));background:#1c1c1c;border:1px solid #333;border-radius:calc(8px * var(--sc-scale,1));color:#3aff9d;font-size:calc(11px * var(--sc-scale,1));font-weight:bold;line-height:1;cursor:pointer;white-space:nowrap}
.sc-header-btn:hover{background:#114d2b;border-color:#3aff9d}
.sc-content{width:100%;display:flex;flex-direction:column;align-items:stretch;gap:calc(8px * var(--sc-scale,1))}
.sc-btn{width:100%;min-width:0;min-height:calc(38px * var(--sc-scale,1));padding:calc(10px * var(--sc-scale,1));display:flex;align-items:center;justify-content:center;background:#1c1c1c;border:1px solid #333;border-radius:calc(10px * var(--sc-scale,1));color:#e6e6e6;font-size:calc(13px * var(--sc-scale,1));font-weight:bold;line-height:1.2;text-align:center;cursor:pointer;user-select:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:background .18s,border-color .18s,color .18s}
.sc-btn:hover,.sc-btn.active{background:#114d2b;border-color:#3aff9d;color:#3aff9d}
.sc-btn-group{width:100%;display:flex;gap:calc(6px * var(--sc-scale,1))}
.sc-btn.small{width:auto;flex:1;min-width:0;min-height:calc(34px * var(--sc-scale,1));padding:calc(7px * var(--sc-scale,1));font-size:calc(12px * var(--sc-scale,1))}
.sc-box{width:100%;display:flex;flex-direction:column;gap:calc(6px * var(--sc-scale,1));padding:calc(8px * var(--sc-scale,1));background:rgba(28,28,28,.92);border:1px solid #333;border-radius:calc(12px * var(--sc-scale,1))}
.sc-auto-main{position:relative;width:100%;min-height:calc(42px * var(--sc-scale,1));padding:calc(8px * var(--sc-scale,1));display:flex;align-items:center;justify-content:center}
.sc-auto-label{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
.sc-default-btn{position:absolute;top:50%;right:calc(8px * var(--sc-scale,1));transform:translateY(-50%);padding:calc(4px * var(--sc-scale,1)) calc(7px * var(--sc-scale,1));background:#0f0f0f;border:1px solid #333;border-radius:calc(6px * var(--sc-scale,1));color:#3aff9d;font-size:calc(10px * var(--sc-scale,1));cursor:pointer}
.sc-default-btn{transition:background .18s,border-color .18s,color .18s,box-shadow .18s}
.sc-default-btn:hover,.sc-default-btn:focus-visible{background:#114d2b;border-color:#3aff9d;color:#3aff9d;box-shadow:0 0 8px rgba(58,255,157,.42);outline:none}
.sc-download-menu-main{position:relative;padding-right:calc(54px * var(--sc-scale,1))!important}
.sc-download-menu-label{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:0!important;text-align:center;pointer-events:none}
.sc-download-menu-attach{z-index:2;min-width:42px;font-weight:700;line-height:1.1;white-space:nowrap}
.sc-download-menu-attach:hover{background:#114d2b;border-color:#3aff9d}
.sc-extra{width:100%!important;display:none;flex-direction:column!important;gap:calc(8px * var(--sc-scale,1))!important}
.sc-extra>*{width:100%!important;flex:0 0 auto!important}
.sc-show-media{position:fixed;left:14px;bottom:14px;z-index:2147483647;display:none;width:max-content;max-width:calc(100vw - 28px);padding:9px 12px;background:#1c1c1c;border:1px solid #333;border-radius:10px;color:#3aff9d;font: bold 12px system-ui;cursor:pointer}
.sc-mobile-show{position:fixed;left:14px;bottom:14px;z-index:2147483647;display:none;align-items:center;justify-content:center;width:34px;height:34px;background:#1c1c1c;border:1px solid #333;border-radius:10px;color:#3aff9d;font:bold 12px system-ui;cursor:pointer}
img.sc-expanded-image{display:block!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;object-fit:contain!important}
.sc-panel.sc-mobile{width:86px!important;min-width:86px!important;max-width:86px!important;height:auto!important;min-height:0!important;max-height:calc(100vh - 28px)!important;padding:5px!important;resize:none!important;overflow:hidden!important;border-radius:12px!important;--sc-scale:1!important}
.sc-panel.sc-mobile .sc-header{height:25px!important;min-height:25px!important;margin:0 0 5px!important;padding:0!important;gap:4px!important}
.sc-panel.sc-mobile .sc-title{display:none!important}
.sc-panel.sc-mobile .sc-header-btn{width:34px!important;height:25px!important;min-height:25px!important;flex:0 0 34px!important;padding:0!important;font-size:10px!important}
.sc-panel.sc-mobile .sc-content{gap:4px!important}
.sc-panel.sc-mobile .sc-btn{width:100%!important;height:36px!important;min-height:36px!important;max-height:36px!important;padding:0!important;display:flex!important;align-items:center!important;justify-content:center!important;border-radius:8px!important;font-size:11px!important;flex:0 0 auto!important}
.sc-panel.sc-mobile .sc-btn.sc-expand-hidden{display:none!important}
.sc-panel.sc-mobile .sc-btn.sc-download-menu-hidden{display:none!important}
.sc-panel.sc-mobile .sc-extra{gap:4px!important}
.sc-panel.sc-mobile .sc-extra>*{width:100%!important;flex:none!important}
.sc-panel.sc-mobile .sc-box{padding:5px!important;gap:4px!important}
.sc-panel.sc-mobile .sc-auto-main{height:38px!important;min-height:38px!important;max-height:38px!important;padding:0!important}
.sc-panel.sc-mobile .sc-auto-label{font-size:9px!important}
.sc-panel.sc-mobile .sc-default-btn{display:none!important}
.sc-panel.sc-mobile .sc-btn-group{gap:4px!important}
.sc-panel.sc-mobile .sc-btn.small{height:32px!important;min-height:32px!important;max-height:32px!important;flex:1!important;padding:0!important;font-size:10px!important}
.sc-panel.sc-mobile.sc-download-open{width:min(92vw,520px)!important;min-width:min(92vw,520px)!important;max-width:calc(100vw - 20px)!important;max-height:calc(100vh - 28px)!important}
.sc-panel.sc-mobile.sc-download-open .sc-title{display:block!important}
.sc-panel.sc-mobile.sc-download-open .sc-header{height:28px!important;min-height:28px!important}
.sc-script-info-button{align-self:flex-start;width:auto;min-width:0;min-height:28px;padding:6px 11px;margin-top:2px;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d;font:700 11px/1.1 system-ui,sans-serif;cursor:pointer;transition:background .16s,border-color .16s}
.sc-script-info-button:hover{background:#114d2b;border-color:#3aff9d}
.sc-panel.sc-mobile .sc-script-info-button{min-height:25px;height:25px;padding:0 7px;font-size:9px;border-radius:7px}
#sc-script-info-overlay{position:fixed;inset:0;z-index:2147483700;display:none;flex-direction:column;width:100vw;height:100vh;height:100dvh;padding:clamp(12px,2.5vw,32px);overflow:hidden;box-sizing:border-box;background:rgba(7,7,7,.99);color:#e6e6e6;font:400 14px/1.55 system-ui,sans-serif}
#sc-script-info-overlay *{box-sizing:border-box}
.sc-script-info-topbar{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;max-width:1100px;margin:0 auto 16px;padding-bottom:12px;border-bottom:1px solid #333;flex:0 0 auto}
.sc-script-info-title{margin:0;color:#3aff9d;font-size:clamp(20px,3vw,28px);font-weight:800;line-height:1.2}
.sc-script-info-close{flex:0 0 auto;padding:9px 14px;background:#1c1c1c;border:1px solid #444;border-radius:9px;color:#3aff9d;font:700 12px system-ui,sans-serif;cursor:pointer}
.sc-script-info-close:hover{background:#114d2b;border-color:#3aff9d}
.sc-script-info-actions{display:flex;align-items:center;justify-content:flex-end;gap:7px;flex:0 0 auto;min-width:0}
.sc-script-info-page-button{flex:0 0 auto;min-height:34px;padding:8px 12px;background:#171717;border:1px solid #3b3b3b;border-radius:8px;color:#3aff9d;font:700 12px/1.1 system-ui,sans-serif;white-space:nowrap;cursor:pointer;transition:background .16s,border-color .16s}
.sc-script-info-page-button:hover,.sc-script-info-page-button:focus-visible{background:#114d2b;border-color:#3aff9d;outline:none}
.sc-script-extra-overlay{position:fixed;inset:0;z-index:2147483702;display:none;flex-direction:column;width:100vw;height:100vh;height:100dvh;padding:clamp(10px,2vw,26px);overflow:hidden;box-sizing:border-box;background:rgba(7,7,7,.99);color:#e6e6e6;font:400 14px/1.5 system-ui,sans-serif}
.sc-script-extra-overlay *{box-sizing:border-box}
.sc-script-extra-topbar{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;max-width:1200px;margin:0 auto 14px;padding-bottom:11px;border-bottom:1px solid #333;flex:0 0 auto}
.sc-script-extra-title{margin:0;color:#3aff9d;font-size:clamp(20px,3vw,27px);font-weight:800;line-height:1.2}
.sc-script-extra-actions{display:flex;align-items:center;gap:7px;flex:0 0 auto}
.sc-script-extra-button{min-height:32px;padding:7px 11px;background:#1c1c1c;border:1px solid #444;border-radius:8px;color:#3aff9d;font:700 11px system-ui,sans-serif;white-space:nowrap;cursor:pointer}
.sc-script-extra-button:hover{background:#114d2b;border-color:#3aff9d}
.sc-script-extra-scroll{width:100%;max-width:1200px;min-height:0;margin:0 auto;flex:1 1 auto;overflow:auto;padding:2px 3px 24px;scrollbar-width:thin;overscroll-behavior:contain}
.sc-changelog-current{margin:0 0 18px;padding:14px 16px;background:#111b15;border:1px solid #28583c;border-radius:10px;color:#dcefe3}
.sc-changelog-current h2{margin:0 0 8px;color:#3aff9d;font-size:17px}
.sc-changelog-current ul{margin:8px 0 0;padding-left:22px}
.sc-changelog-heading{margin:18px 0 10px;color:#3aff9d;font-size:17px}
.sc-changelog-entry{margin:7px 0;padding:10px 12px;background:#131313;border:1px solid #333;border-radius:9px}
.sc-changelog-entry summary{display:flex;align-items:center;justify-content:space-between;gap:10px;color:#eee;font-weight:800;cursor:pointer;list-style-position:inside}
.sc-changelog-entry summary:hover{color:#3aff9d}
.sc-changelog-date{flex:0 0 auto;color:#999;font-size:11px;font-weight:500}
.sc-changelog-content{margin:10px 0 0;padding:10px 12px;background:#0c0c0c;border-radius:7px;color:#d6d6d6;font:400 12px/1.55 system-ui,sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}
.sc-changelog-version-link{display:inline-block;margin-top:8px;color:#3aff9d;font-size:11px;text-decoration:underline}
.sc-script-code-scroll{width:100%;max-width:1500px;min-height:0;margin:0 auto;flex:1 1 auto;overflow:auto;padding:0 2px 20px;scrollbar-width:thin;overscroll-behavior:contain}
.sc-script-code-note{margin:0 0 10px;color:#aaa;font-size:11px}
.sc-script-code-pre{margin:0;padding:14px;background:#090909;border:1px solid #333;border-radius:10px;color:#d8e4dc;font:11px/1.5 Consolas,Monaco,'Courier New',monospace;white-space:pre;tab-size:2;overflow:auto;overflow-wrap:normal;user-select:text}
/* The shared Script Info font-size control scales the Changelog and Script Code pages too. */
.sc-script-extra-overlay{--sc-info-font-scale:1;font-size:calc(14px * var(--sc-info-font-scale,1))}
.sc-script-extra-title{font-size:calc(clamp(20px,3vw,27px) * var(--sc-info-font-scale,1))}
.sc-script-extra-button{font-size:calc(11px * var(--sc-info-font-scale,1))}
.sc-changelog-current p,.sc-changelog-current li{font-size:calc(13px * var(--sc-info-font-scale,1))}
.sc-changelog-current h2,.sc-changelog-heading{font-size:calc(17px * var(--sc-info-font-scale,1))}
.sc-changelog-entry summary{font-size:calc(13px * var(--sc-info-font-scale,1))}
.sc-changelog-date,.sc-changelog-version-link{font-size:calc(11px * var(--sc-info-font-scale,1))}
.sc-changelog-content{font-size:calc(12px * var(--sc-info-font-scale,1))}
.sc-script-code-note{font-size:calc(11px * var(--sc-info-font-scale,1))}
.sc-script-code-pre{font-size:calc(11px * var(--sc-info-font-scale,1));line-height:1.5}
.sc-script-extra-actions .sc-script-info-font-button{font-size:calc(12px * var(--sc-info-font-scale,1))}

@media(max-width:700px){.sc-script-info-topbar{flex-wrap:wrap;align-items:flex-start;gap:8px}.sc-script-info-title{flex:1 1 100%}.sc-script-info-actions{width:100%;justify-content:flex-start;flex-wrap:wrap;gap:5px}.sc-script-info-page-button,.sc-script-info-font-button,.sc-script-info-close{min-height:30px;padding:6px 8px;font-size:10px}.sc-script-extra-overlay{padding:8px}.sc-script-extra-topbar{flex-wrap:wrap;gap:8px;margin-bottom:9px}.sc-script-extra-title{flex:1 1 100%}.sc-script-extra-actions{width:100%;flex-wrap:wrap}.sc-script-extra-button{min-height:30px;padding:6px 8px;font-size:10px}}
.sc-script-info-scroll{width:100%;max-width:1100px;min-height:0;margin:0 auto;overflow:auto;padding:2px 3px 28px;scrollbar-width:thin;overscroll-behavior:contain}
.sc-script-info-meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:9px;margin:0 0 24px}
.sc-script-info-meta-item{min-width:0;padding:11px 13px;background:#141414;border:1px solid #303030;border-radius:10px}
.sc-script-info-meta-label{display:block;margin-bottom:4px;color:#969696;font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.sc-script-info-meta-value{display:block;color:#e9e9e9;font-size:13px;font-weight:700;overflow-wrap:anywhere}
.sc-script-info-meta-value strong{color:#3aff9d}
.sc-script-info-link{color:#3aff9d;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}
.sc-script-info-note{margin:0 0 22px;padding:11px 13px;background:#111;border-left:3px solid #3aff9d;border-radius:5px;color:#bdbdbd;font-size:12px}
.sc-script-info-description{padding:clamp(14px,2vw,24px);background:#111;border:1px solid #2d2d2d;border-radius:12px;color:#d8d8d8}
.sc-script-info-description h2{margin:0 0 8px;color:#3aff9d;font-size:20px}
.sc-script-info-description h3{margin:22px 0 10px;color:#3aff9d;font-size:16px}
.sc-script-info-description h4{margin:16px 0 5px;color:#e8e8e8;font-size:13px}
.sc-script-info-description p{margin:7px 0 12px}
.sc-script-info-description ul{margin:5px 0 13px;padding-left:22px}
.sc-script-info-description li{margin:3px 0}
.sc-script-info-warning{padding:10px 12px;background:#1b1711;border:1px solid #594323;border-radius:8px;color:#f0d4a2}
@media(max-width:600px){
 #sc-script-info-overlay{padding:10px}
 .sc-script-info-topbar{margin-bottom:10px}
 .sc-script-info-close{padding:8px 10px}
 .sc-script-info-meta{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:15px}
 .sc-script-info-meta-item{padding:8px}
 .sc-script-info-meta-value{font-size:11px}
 .sc-script-info-description{padding:12px;font-size:13px}
}
#sc-zoom-overlay{position:fixed;inset:0;z-index:2147483650;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.9);cursor:grab;touch-action:none;overflow:hidden}
#sc-zoom-overlay img,#sc-zoom-overlay video{max-width:95vw;max-height:95vh;cursor:grab;user-select:none;-webkit-user-drag:none;touch-action:none;transform-origin:center;transition:none!important;will-change:transform;backface-visibility:hidden}
#sc-zoom-overlay .sc-gallery-native{position:relative;display:none;align-items:center;justify-content:center;width:90vw;height:90vh;max-width:95vw;max-height:90vh;transform-origin:center;will-change:transform;overflow:hidden;touch-action:auto;cursor:default}
#sc-zoom-overlay .sc-gallery-native video{display:block;max-width:95vw;max-height:90vh;width:auto;height:auto;object-fit:contain;background:#000;cursor:default;touch-action:auto}
#sc-zoom-overlay .sc-gallery-native iframe{display:block;width:90vw;height:90vh;max-width:95vw;max-height:90vh;border:0;background:#000;touch-action:auto}
#sc-close-zoom-btn{position:fixed;top:14px;right:14px;z-index:2147483660;display:none;padding:7px 12px;background:#1c1c1c;border:1px solid #333;border-radius:12px;color:#3aff9d;font-size:13px;font-weight:bold;cursor:pointer}
#sc-zoom-arrow-left,#sc-zoom-arrow-right{position:fixed;top:50%;z-index:2147483660;display:none;align-items:center;justify-content:center;transform:translateY(-50%);width:44px;height:32px;padding:0 0 2px;background:rgba(28,28,28,.92);border:1px solid #444;border-radius:9px;color:#3aff9d;font-family:Arial,sans-serif;font-size:30px;font-weight:700;line-height:1;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-tap-highlight-color:transparent}
#sc-zoom-arrow-left{left:14px}
#sc-zoom-arrow-right{right:14px}
.sc-gallery-filter-row{display:flex;gap:5px;width:100%}
.sc-gallery-filter-row button{flex:1;min-width:0;white-space:normal!important;line-height:1.15}
#sc-counter{position:fixed;top:20px;left:50%;z-index:2147483665;transform:translateX(-50%);color:#3aff9d;font-size:16px;font-weight:bold;pointer-events:none}
#sc-zoom-info{position:fixed;top:14px;left:14px;z-index:2147483658;width:285px;min-width:205px;max-width:calc(100vw - 28px);max-height:calc(100vh - 28px);display:none;resize:none;overflow:hidden;box-sizing:border-box;background:rgba(18,18,18,.97);color:#e6e6e6;border:1px solid #333;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.58);--info-scale:1}
#sc-zoom-info-header{display:flex;align-items:center;width:100%;gap:calc(6px * var(--info-scale));padding:calc(7px * var(--info-scale)) calc(9px * var(--info-scale));background:rgba(18,18,18,.99);border-bottom:1px solid #333;color:#3aff9d;font-size:calc(13px * var(--info-scale));font-weight:bold}
#sc-zoom-info-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sc-info-actions{display:flex;align-items:center;gap:calc(5px * var(--info-scale))}
.sc-info-action{display:flex;align-items:center;justify-content:center;min-width:36px;padding:calc(5px * var(--info-scale)) calc(8px * var(--info-scale));background:#1c1c1c;border:1px solid #333;border-radius:calc(7px * var(--info-scale));color:#3aff9d;font-size:calc(11px * var(--info-scale));font-weight:bold;cursor:pointer}
#sc-zoom-info-body{padding:calc(9px * var(--info-scale));font-size:calc(12px * var(--info-scale));line-height:1.45;overflow-wrap:anywhere}
.sc-info-row{margin-bottom:calc(4px * var(--info-scale))}
#sc-zoom-info-show{position:fixed;top:14px;left:14px;z-index:2147483659;display:none;align-items:center;justify-content:center;width:92px;height:32px;background:#1c1c1c;border:1px solid #333;border-radius:10px;color:#3aff9d;font: bold 11px system-ui;cursor:pointer}
.sc-preload-status{display:none;width:100%;flex:0 0 auto;flex-direction:column;gap:5px;margin:0 0 7px;padding:8px 10px;background:rgba(28,28,28,.96);border:1px solid #315c45;border-radius:10px;color:#e6e6e6;font-size:11px}
.sc-preload-status-head{display:flex;align-items:center;justify-content:space-between;color:#3aff9d;font-size:12px;font-weight:700}
.sc-preload-status-track{width:100%;height:6px;overflow:hidden;background:#090909;border:1px solid #333;border-radius:6px}
.sc-preload-status-fill{width:0;height:100%;background:#3aff9d;border-radius:6px;transition:width .2s ease}
.sc-preload-status-detail{color:#bdbdbd;font-size:10px}
.sc-panel.sc-mobile .sc-preload-status{display:none!important}
#sc-zoom-tools{position:fixed;top:54px;right:14px;z-index:2147483662;width:190px;display:none;flex-direction:column;gap:6px}
#sc-zoom-tools button,#sc-zoom-tools select{height:32px;min-width:0;padding:0 9px;background:rgba(25,25,25,.96);border:1px solid #444;border-radius:9px;color:#3aff9d;font: bold 11px system-ui;cursor:pointer}
#sc-zoom-tools button{width:100%;white-space:nowrap}
#sc-zoom-tools button:hover,#sc-zoom-tools button.active{background:#114d2b;border-color:#3aff9d;color:#fff}
#sc-zoom-tools button:disabled{opacity:.55;cursor:wait}
#sc-zoom-tools .sc-slideshow-row{display:flex;gap:5px;width:100%}
#sc-zoom-tools .sc-slideshow-row button{flex:1}
#sc-zoom-tools .sc-slideshow-row select{width:68px;flex:0 0 68px}
#sc-gallery-hide-ui{position:fixed;left:14px;bottom:14px;z-index:2147483670;display:none;align-items:center;justify-content:center;min-height:34px;padding:8px 13px;background:rgba(25,25,25,.97);border:1px solid #444;border-radius:9px;color:#3aff9d;font:700 11px system-ui;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.4)}
#sc-gallery-hide-ui:hover{background:#114d2b;border-color:#3aff9d;color:#fff}
#sc-gallery-empty-message{position:absolute;inset:0;z-index:2147483656;display:none;align-items:center;justify-content:center;padding:24px;pointer-events:none;text-align:center}
#sc-gallery-empty-message span{display:block;max-width:min(620px,88vw);padding:15px 19px;background:rgba(10,10,10,.88);border:1px solid #555;border-radius:12px;color:#f0f0f0;font:700 14px/1.5 system-ui,sans-serif;box-shadow:0 5px 22px rgba(0,0,0,.55);text-shadow:0 1px 2px #000}
@media(max-width:700px){#sc-gallery-empty-message{padding:15px}#sc-gallery-empty-message span{font-size:12px;padding:12px 14px}}

.sc-gallery-ui-hidden #sc-zoom-tools .sc-gallery-ui-hide-target{display:none!important}
.sc-gallery-ui-hidden #sc-gallery-file-view{display:none!important}
.sc-download-view{display:none;flex-direction:column;gap:8px;width:100%;min-height:0;overflow:hidden;max-height:calc(100vh - 160px)}
.sc-dl-heading{display:flex;justify-content:space-between;align-items:center;color:#3aff9d;font-size:14px;padding-bottom:6px;border-bottom:1px solid #333}
.sc-dl-toolbar{display:flex;flex-wrap:wrap;gap:5px;width:100%}
.sc-dl-toolbar button,.sc-dl-toolbar select,.sc-dl-card button{background:#202020;color:#3aff9d;border:1px solid #444;border-radius:7px;padding:7px 9px;font: bold 11px system-ui;cursor:pointer}
.sc-dl-toolbar button:hover,.sc-dl-toolbar select:hover,.sc-dl-card button:hover{background:#114d2b;border-color:#3aff9d}
.sc-dl-toolbar button:disabled,.sc-dl-card button:disabled{opacity:.4;cursor:default}
.sc-dl-progress{width:100%;padding:7px 8px;background:#111;border:1px solid #333;border-radius:8px;color:#ccc;font-size:11px;line-height:1.4}
.sc-dl-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;width:100%;overflow-y:auto;overflow-x:hidden;max-height:55vh;min-height:100px;padding:2px;scrollbar-width:thin;overscroll-behavior:contain}
.sc-dl-card{position:relative;min-width:0;display:flex;flex-direction:column;gap:5px;padding:5px;background:#171717;border:1px solid #333;border-radius:8px}
.sc-dl-card.selected{border-color:#3aff9d}
.sc-dl-card[hidden]{display:none!important}
.sc-dl-filter{min-width:100px;max-width:145px;background:#202020;color:#3aff9d;border:1px solid #444;border-radius:7px;padding:6px 8px;font:bold 11px system-ui}
.sc-dl-search{display:none;min-width:150px;max-width:260px;flex:1 1 190px;background:#171717;color:#eee;border:1px solid #444;border-radius:7px;padding:7px 10px;font:600 12px system-ui;outline:none}
.sc-dl-search:focus{border-color:#3aff9d;box-shadow:0 0 0 2px rgba(58,255,157,.12)}
.sc-dl-fullscreen-view .sc-dl-search{display:block!important}
.sc-dl-panel-view .sc-dl-search{display:none!important}
.sc-dl-type{align-self:flex-start;padding:3px 7px;border:1px solid #444;border-radius:5px;background:#252525;color:#ddd;font-size:9px;font-weight:800;letter-spacing:.5px}
.sc-dl-type-image{color:#80c7ff;border-color:#315d78}
.sc-dl-type-video{color:#ffca75;border-color:#765a2b}
.sc-dl-type-gif{color:#d7a2ff;border-color:#65417d}
.sc-dl-card img,.sc-dl-card video{display:block;width:100%;height:85px;object-fit:contain;background:#080808;border-radius:5px}
.sc-dl-preview{display:flex;align-items:center;justify-content:center;width:100%;height:85px;overflow:hidden;background:#080808;border-radius:5px;color:#3aff9d;font-size:11px;font-weight:700;text-align:center}
.sc-dl-preview img{width:100%;height:100%;object-fit:contain}
.sc-dl-placeholder{padding:5px;line-height:1.3}
.sc-dl-name{color:#bbb;font-size:9px;line-height:1.25;overflow:hidden;overflow-wrap:anywhere;max-height:25px}
.sc-dl-select{display:flex;align-items:center;gap:4px;color:#ddd;font-size:10px}
.sc-dl-select input{accent-color:#3aff9d}
.sc-dl-card button{width:100%;padding:6px 3px;font-size:10px}
.sc-dl-card-controls{width:100%;min-height:28px;padding:5px 6px!important;font-size:10px!important}
.sc-dl-card-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;width:100%}
.sc-dl-card-actions[hidden]{display:none!important}
.sc-dl-card-actions button{min-width:0;min-height:30px;padding:5px 3px!important;font-size:9px!important;line-height:1.15;white-space:normal;overflow-wrap:anywhere}
.sc-dl-card-actions .sc-dl-card-download{grid-column:1/-1}
.sc-dl-empty{color:#999;font-size:12px;text-align:center;padding:25px 8px;border:1px dashed #444;border-radius:8px}
.sc-dl-failure-actions{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}
.sc-dl-failure-actions button{background:#202020;color:#3aff9d;border:1px solid #654040;border-radius:6px;padding:5px 7px;font:700 10px system-ui;cursor:pointer}
.sc-dl-failure-actions button:hover{background:#114d2b;border-color:#3aff9d}
.sc-panel.sc-mobile .sc-download-view{max-height:65vh}
.sc-panel.sc-mobile .sc-dl-grid{grid-template-columns:repeat(3,minmax(0,1fr));max-height:45vh}
#sc-download-fullscreen{position:fixed;inset:0;z-index:2147483648;display:none;width:100vw;height:100vh;height:100dvh;padding:clamp(8px,1.5vw,22px);box-sizing:border-box;overflow:hidden;background:rgba(7,7,7,.985);color:#e6e6e6;font: bold 13px/1.3 system-ui,sans-serif}
#sc-download-fullscreen *{box-sizing:border-box}
#sc-download-fullscreen .sc-download-view{display:flex;width:100%;height:100%;max-height:none;min-height:0;flex:1 1 auto;gap:12px;overflow:hidden}
#sc-download-fullscreen .sc-dl-heading{flex:0 0 auto;font-size:18px;padding:3px 2px 10px}
#sc-download-fullscreen .sc-dl-toolbar{flex:0 0 auto;align-items:center;gap:8px}
#sc-download-fullscreen .sc-dl-toolbar button,#sc-download-fullscreen .sc-dl-toolbar select{min-height:34px;padding:8px 11px;font-size:12px}
#sc-download-fullscreen .sc-dl-progress{flex:0 0 auto}
#sc-download-fullscreen .sc-dl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--sc-dl-card-width,180px),1fr));gap:10px;flex:1 1 auto;min-height:0;max-height:none;overflow:auto;padding:4px;align-content:start}
#sc-download-fullscreen .sc-dl-card{padding:8px;gap:7px;border-radius:10px}
#sc-download-fullscreen .sc-dl-card img,#sc-download-fullscreen .sc-dl-card video{height:var(--sc-dl-thumb-height,122px)}
#sc-download-fullscreen .sc-dl-preview{height:var(--sc-dl-thumb-height,122px);flex:0 0 auto}
#sc-download-fullscreen .sc-dl-name{font-size:11px;max-height:3.9em}
#sc-download-fullscreen .sc-dl-select{font-size:12px}
#sc-download-fullscreen .sc-dl-card button{padding:8px 5px;font-size:11px}
.sc-dl-size-control{display:none;align-items:center;gap:8px;min-width:210px;padding:5px 9px;background:#171717;border:1px solid #444;border-radius:8px;color:#ddd;font-size:11px;font-weight:700}
.sc-dl-size-control input{width:clamp(85px,13vw,190px);accent-color:#3aff9d;cursor:pointer}
.sc-dl-size-value{min-width:36px;color:#3aff9d;text-align:right;font-variant-numeric:tabular-nums}
.sc-dl-attach-panel{display:none!important}
.sc-dl-fullscreen-panel{display:none!important}
.sc-dl-panel-view .sc-dl-fullscreen-panel{display:block!important}
.sc-dl-fullscreen-view .sc-dl-size-control{display:flex!important}
.sc-dl-fullscreen-view .sc-dl-attach-panel{display:block!important}
@media(max-width:700px){
 #sc-download-fullscreen{padding:7px;}
 #sc-download-fullscreen .sc-dl-search{min-width:100%;max-width:none;flex:1 1 100%;order:8;}
 #sc-download-fullscreen .sc-download-view{gap:8px}
 #sc-download-fullscreen .sc-dl-heading{font-size:15px;padding-bottom:7px}
 #sc-download-fullscreen .sc-dl-toolbar{gap:5px}
 #sc-download-fullscreen .sc-dl-toolbar button,#sc-download-fullscreen .sc-dl-toolbar select{min-height:32px;padding:6px 7px;font-size:10px}
 #sc-download-fullscreen .sc-dl-grid{gap:6px}
 .sc-dl-size-control{width:100%;min-width:0;flex:1 1 100%;justify-content:space-between;order:9}
 .sc-dl-size-control input{width:auto;flex:1 1 auto;min-width:80px}
}
@media(max-width:700px){
 #sc-zoom-arrow-left,#sc-zoom-arrow-right{width:36px;height:29px;padding-bottom:2px;font-size:27px;border-radius:8px}
 #sc-zoom-arrow-left{left:5px}
 #sc-zoom-arrow-right{right:5px}
 #sc-zoom-tools{top:52px;right:7px;width:min(43vw,175px);gap:5px}
 #sc-zoom-tools button,#sc-zoom-tools select{min-height:30px;height:auto;padding:6px 5px;font-size:10px;line-height:1.15;white-space:normal}
 #sc-zoom-tools .sc-slideshow-row select{width:58px;flex:0 0 58px}
 #sc-counter{top:15px;font-size:13px}
}
.sc-gallery-post-target{outline:3px solid #3aff9d!important;outline-offset:4px!important}

 .sc-script-info-font-button{flex:0 0 auto;min-height:34px;padding:8px 12px;background:#171717;border:1px solid #3b3b3b;border-radius:8px;color:#3aff9d;font:700 12px/1.1 system-ui,sans-serif;white-space:nowrap;cursor:pointer;transition:background .16s,border-color .16s}
.sc-script-info-font-button:hover{background:#114d2b;border-color:#3aff9d}
.sc-post-gallery-actions{display:flex;align-items:center;justify-content:space-between;gap:7px;clear:both;width:100%;margin:0 0 8px;padding:0}
.sc-post-gallery-button{display:inline-flex;align-items:center;justify-content:center;min-height:30px;padding:6px 11px;background:#1c1c1c;border:1px solid #3b3b3b;border-radius:7px;color:#3aff9d;font:700 11px/1.1 system-ui,sans-serif;cursor:pointer;transition:background .16s,border-color .16s}
.sc-post-gallery-button:hover{background:#114d2b;border-color:#3aff9d}
@media(max-width:600px){.sc-post-gallery-actions{justify-content:flex-start}.sc-post-gallery-button{min-height:34px;padding:7px 12px}}
@media(max-width:700px){#sc-zoom-arrow-left,#sc-zoom-arrow-right{font-size:27px}}
#sc-script-info-overlay{--sc-info-font-scale:1}
#sc-script-info-overlay{font-size:calc(14px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-title{font-size:calc(26px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-close{font-size:calc(12px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-meta-label{font-size:calc(10px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-meta-value{font-size:calc(13px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description{font-size:calc(14px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description h2{font-size:calc(20px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description h3{font-size:calc(16px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description h4{font-size:calc(13px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-font-button{font-size:calc(12px * var(--sc-info-font-scale,1))}
.sc-extra .sc-script-info-button{width:auto!important;align-self:flex-start}

.sc-gallery-file-overlay .sc-gallery-file-name{position:relative!important;inset:auto!important;display:block!important;align-items:initial!important;justify-content:initial!important;text-align:center!important;padding:3px 6px!important;font-size:14px!important;font-weight:900!important;line-height:1.1!important;letter-spacing:.35px!important;color:#fff!important;text-shadow:0 2px 5px #000,0 0 3px #000!important;background:rgba(0,0,0,.78)!important;pointer-events:none!important}
.sc-gallery-file-preview{position:relative!important;overflow:hidden!important}
.sc-gallery-file-preview img{width:100%;height:100%;object-fit:cover}
.sc-gallery-file-number{display:block;text-align:center;font-size:11px;font-weight:800;color:#3aff9d;padding:2px 0 4px}
.sc-panel-default-button{min-width:48px}
.sc-panel-footer{display:flex;align-items:stretch;justify-content:space-between;gap:6px;width:100%;min-width:0;flex-wrap:nowrap}
#sc-controls .sc-panel-footer>*{box-sizing:border-box;width:0!important;min-width:0!important;max-width:none!important;min-height:30px!important;height:30px!important;max-height:30px!important;padding:4px 3px!important;margin:0!important;align-self:stretch;flex:1 1 0!important;display:flex;align-items:center;justify-content:center;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d!important;font:700 10px/1.1 system-ui,sans-serif!important;text-align:center;white-space:normal!important;overflow-wrap:anywhere;cursor:pointer;transition:background .16s,border-color .16s}
.sc-panel-footer>*:hover,.sc-panel-footer>*:focus-visible{background:#114d2b;border-color:#3aff9d;outline:none}
.sc-panel-footer>*:disabled{opacity:.6;cursor:wait}
.sc-panel-footer .sc-refresh-images-button{width:0!important;min-width:0!important;min-height:30px;height:30px;padding:4px 3px;flex:1 1 0!important;white-space:normal;overflow-wrap:anywhere}
.sc-panel.sc-mobile .sc-panel-default-button,.sc-panel.sc-mobile .sc-panel-footer{display:none!important}
.sc-refresh-images-button{min-height:28px;padding:6px 11px;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d;font:700 11px/1.1 system-ui,sans-serif;white-space:nowrap;cursor:pointer;transition:background .16s,border-color .16s}
.sc-refresh-images-button:hover,.sc-refresh-images-button:focus-visible{background:#114d2b;border-color:#3aff9d;outline:none}
.sc-refresh-images-button:disabled{opacity:.6;cursor:wait}
.sc-refresh-images-mobile-button{display:none}
.sc-panel.sc-mobile .sc-script-info-button{display:none!important}

/* Script Info controls reflow instead of overflowing as the Font Size label grows. */
.sc-script-info-topbar{flex-wrap:wrap;align-items:flex-start}
.sc-script-info-title{flex:1 1 100%;min-width:0}
.sc-script-info-actions{display:flex;width:100%;max-width:100%;flex:1 1 100%;flex-wrap:wrap;align-items:stretch;justify-content:flex-start;gap:7px;min-width:0}
.sc-script-info-actions>button{flex:1 1 128px;min-width:0;max-width:100%;min-height:34px;white-space:normal;overflow-wrap:anywhere;line-height:1.2;text-align:center}
.sc-script-info-actions .sc-script-info-font-button{flex:1 1 155px;min-width:0;white-space:normal;overflow-wrap:anywhere}
.sc-script-info-actions .sc-script-info-close{flex:0 1 auto;min-width:70px}
@media(max-width:700px){.sc-script-info-actions{width:100%;flex:1 1 100%;gap:5px}.sc-script-info-actions>button{flex:1 1 105px;min-width:0;padding:6px 7px;font-size:10px}.sc-script-info-actions .sc-script-info-font-button{flex:1 1 135px}}

.sc-panel.sc-mobile .sc-panel-footer{justify-content:flex-start}
.sc-panel.sc-mobile .sc-panel-footer .sc-refresh-images-button{display:none!important}
.sc-panel.sc-mobile .sc-refresh-images-button{min-height:25px;height:25px;padding:0 8px;font-size:9px}
.sc-panel.sc-mobile .sc-refresh-images-mobile-button{display:flex!important;flex-direction:column!important;width:100%;height:36px;min-height:36px;max-height:36px;align-items:center;justify-content:center!important;gap:2px;padding:2px 0!important;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d;font:700 11px system-ui,sans-serif;cursor:pointer}
.sc-panel.sc-mobile .sc-refresh-images-mobile-button:disabled{opacity:.6;cursor:wait}
.sc-refresh-images-mobile-label{order:2;flex:0 0 auto;font-size:10px;line-height:1}
.sc-refresh-images-mobile-count{order:1;flex:0 0 auto;color:#a8ffc9;font:700 8px/1 system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.1px}
.sc-panel.sc-mobile .sc-refresh-images-mobile-button{flex-direction:column!important;justify-content:center!important;align-items:center!important;gap:2px!important;padding:2px 0!important}
.sc-dl-failures{display:none;flex:0 0 auto;width:100%;max-height:140px;overflow:auto;padding:8px 10px;background:#211313;border:1px solid #713b3b;border-radius:8px;color:#ffb0b0;font-size:11px;line-height:1.4;scrollbar-width:thin}
.sc-dl-failures-title{margin-bottom:4px;color:#ff8888;font-weight:800}
.sc-dl-failure-item{margin:2px 0;overflow-wrap:anywhere}
.sc-dl-failure-actions{display:flex;flex-wrap:wrap;gap:6px;margin:5px 0 8px}
.sc-dl-failure-actions button{padding:5px 8px;background:#171717;border:1px solid #713b3b;border-radius:6px;color:#ffb0b0;font:700 10px system-ui,sans-serif;cursor:pointer}
.sc-dl-failure-actions button:hover{background:#351919;border-color:#ff8888;color:#fff}
.sc-dl-failure-actions button:disabled{opacity:.5;cursor:wait}
.sc-dl-failure-item a{display:inline-block;margin-left:5px;color:#8dffc4;text-decoration:underline;font-weight:800}
.sc-dl-failure-item a:hover{color:#fff}
.sc-dl-card-status{padding:4px 5px;border-radius:5px;background:#321818;color:#ff9999;font-size:10px;font-weight:800;line-height:1.3;overflow-wrap:anywhere}
.sc-dl-card-status[hidden]{display:none!important}
#sc-zoom-overlay.sc-gallery-file-view-open{padding-bottom:216px}
#sc-zoom-overlay.sc-gallery-file-view-open>img{max-height:calc(100vh - 236px)}
#sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native{height:calc(100vh - 236px);max-height:calc(100vh - 236px)}
#sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native video,
#sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native iframe{max-height:calc(100vh - 242px)}
#sc-gallery-file-view{position:fixed;left:14px;right:14px;bottom:58px;z-index:2147483668;display:none;flex-direction:column;gap:6px;max-height:140px;padding:7px 9px;background:rgba(15,15,15,.96);border:1px solid #3b3b3b;border-radius:10px;box-shadow:0 5px 18px rgba(0,0,0,.55);color:#e6e6e6}
#sc-gallery-file-view[hidden]{display:none!important}
.sc-gallery-file-view-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:14px;color:#3aff9d;font:700 10px/1.2 system-ui,sans-serif}
.sc-gallery-file-view-hint{color:#999;font-weight:500}
.sc-gallery-file-items{display:flex;align-items:stretch;gap:7px;width:100%;min-height:0;overflow-x:auto;overflow-y:hidden;padding:1px 1px 5px;scrollbar-width:thin;overscroll-behavior-x:contain}
.sc-gallery-file-card{position:relative;flex:0 0 112px;min-width:0;display:flex;flex-direction:column;gap:3px;padding:4px;background:#1b1b1b;border:1px solid #3b3b3b;border-radius:7px;color:#ddd;text-align:left;cursor:pointer;overflow:hidden}
.sc-gallery-file-card:hover{background:#202820;border-color:#3aff9d}
.sc-gallery-file-card.active{border-color:#3aff9d;box-shadow:0 0 0 1px rgba(58,255,157,.28)}
.sc-gallery-file-number{display:block;width:100%;padding:0 2px;color:#aaa;font:800 9px/1.2 system-ui,sans-serif;text-align:left;font-variant-numeric:tabular-nums}
.sc-gallery-file-card.active .sc-gallery-file-number{color:#3aff9d}
.sc-gallery-file-preview{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:66px;flex:0 0 66px;overflow:hidden;background:#080808;border-radius:4px;color:#3aff9d;font:800 10px/1.2 system-ui,sans-serif}
.sc-gallery-file-preview img{display:block;width:100%;height:100%;object-fit:contain;background:#080808}
.sc-gallery-file-preview[data-no-preview="true"]::before{content:attr(data-type);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#3aff9d;font:800 10px/1.2 system-ui,sans-serif}
.sc-gallery-file-overlay{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:5px;background:linear-gradient(transparent,rgba(0,0,0,.28));pointer-events:none}
.sc-gallery-file-name{position:relative;display:block;max-width:100%;padding:3px 6px;background:rgba(0,0,0,.78);border:1px solid rgba(58,255,157,.35);border-radius:4px;color:#fff;font:900 14px/1.1 system-ui,sans-serif;text-align:center;text-shadow:0 2px 5px #000;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sc-gallery-file-type{display:block;max-width:100%;padding:2px 7px;background:rgba(0,0,0,.8);border:1px solid rgba(58,255,157,.45);border-radius:4px;color:#3aff9d;font:800 10px/1.1 system-ui,sans-serif;text-align:center;letter-spacing:.3px}
.sc-gallery-file-card.active .sc-gallery-file-name{color:#3aff9d;border-color:#3aff9d}
.sc-gallery-file-view-button{order:0}
@media(max-width:700px){
 #sc-zoom-overlay.sc-gallery-file-view-open{padding-bottom:184px}
 #sc-zoom-overlay.sc-gallery-file-view-open>img{max-height:calc(100vh - 204px)}
 #sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native{height:calc(100vh - 204px);max-height:calc(100vh - 204px)}
 #sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native video,
 #sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native iframe{max-height:calc(100vh - 210px)}
 #sc-gallery-file-view{left:7px;right:7px;bottom:52px;max-height:120px;padding:6px;gap:5px}
 .sc-gallery-file-card{flex-basis:88px;padding:3px;gap:2px}
 .sc-gallery-file-number{font-size:8px}
 .sc-gallery-file-preview{height:52px;flex-basis:52px}
 .sc-gallery-file-name{font-size:7px}
}
`;
    style.textContent += "\n#sc-zoom-overlay.sc-gallery-file-view-open{padding-bottom:0!important}\n";
    style.textContent += "\n#sc-gallery-stage{position:absolute!important;top:66px!important;right:230px!important;bottom:62px!important;left:62px!important;display:flex;align-items:center;justify-content:center;box-sizing:border-box!important;overflow:hidden!important;contain:layout paint;z-index:1}\n#sc-gallery-stage>img{display:block;max-width:100%!important;max-height:100%!important;width:auto;height:auto;object-fit:contain;flex:0 1 auto}\n#sc-gallery-stage>.sc-gallery-native{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;box-sizing:border-box!important}\n#sc-gallery-stage .sc-gallery-native video{max-width:100%!important;max-height:100%!important;object-fit:contain}\n#sc-gallery-stage .sc-gallery-native iframe{width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important}\n@media(max-width:700px){#sc-gallery-stage{top:58px!important;right:calc(min(43vw,175px) + 23px)!important;bottom:58px!important;left:54px!important}}\n";
    style.textContent += "\n#sc-gallery-stage{overflow:hidden!important;clip-path:inset(0)!important}\n#sc-zoom-overlay.sc-gallery-file-view-open #sc-gallery-stage{bottom:216px!important}\n@media(max-width:700px){#sc-zoom-overlay.sc-gallery-file-view-open #sc-gallery-stage{bottom:184px!important}}\n";
    document.documentElement.appendChild(style);
  }

  // src/script-info/overlay.js
  var scriptInfoTopbar;
  var scriptInfoCloseButton;
  var scriptInfoActions;
  var scriptInfoPreviousOverflow;
  var scriptInfoOverlay;
  var changelogButton;
  var scriptCodeButton;
  var closeScriptInfo = () => {
    scriptInfoOverlay.style.display = "none";
    if (state.changelogOverlay) state.changelogOverlay.overlay.style.display = "none";
    if (state.scriptCodeOverlay) state.scriptCodeOverlay.overlay.style.display = "none";
    if (document.body) document.body.style.overflow = scriptInfoPreviousOverflow;
    panel.style.display = "block";
    showMediaPanelButton.style.display = "none";
    mobileShowButton.style.display = "none";
    if (state.mobileMode) fitMobilePanel();
    else fitDesktopPanel();
  };
  var createScriptExtraPage = (id, title2) => {
    const overlay = document.createElement("section");
    overlay.id = id;
    overlay.className = "sc-script-extra-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", title2);
    overlay.style.setProperty("--sc-info-font-scale", (state.scriptInfoFontScale / 100).toFixed(2));
    const topbar = document.createElement("div");
    topbar.className = "sc-script-extra-topbar";
    const heading = document.createElement("h1");
    heading.className = "sc-script-extra-title";
    heading.textContent = title2;
    const actions = document.createElement("div");
    actions.className = "sc-script-extra-actions";
    const pageFontSizeButton = createScriptInfoFontButton();
    const backButton = document.createElement("button");
    backButton.type = "button";
    backButton.className = "sc-script-extra-button";
    backButton.textContent = "Back To Script Info";
    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "sc-script-extra-button";
    closeButton.textContent = "Close";
    actions.append(pageFontSizeButton, backButton, closeButton);
    topbar.append(heading, actions);
    const body = document.createElement("div");
    body.className = "sc-script-extra-scroll";
    overlay.append(topbar, body);
    document.documentElement.appendChild(overlay);
    const open = () => {
      scriptInfoOverlay.style.display = "none";
      overlay.style.display = "flex";
      backButton.focus();
    };
    const back = () => {
      overlay.style.display = "none";
      scriptInfoOverlay.style.display = "flex";
    };
    backButton.addEventListener("click", back);
    closeButton.addEventListener("click", closeScriptInfo);
    return { overlay, body, open, back };
  };
  function initScriptInfo() {
    scriptInfoOverlay = document.createElement("section");
    scriptInfoOverlay.id = "sc-script-info-overlay";
    scriptInfoOverlay.setAttribute("role", "dialog");
    scriptInfoOverlay.setAttribute("aria-modal", "true");
    scriptInfoOverlay.setAttribute("aria-label", "SimpCity Media Assistant Script Information");
    scriptInfoOverlay.innerHTML = `
 <div class="sc-script-info-topbar">
  <h1 class="sc-script-info-title">SimpCity Media Assistant &amp; Downloader</h1>
  <button type="button" class="sc-script-info-close">Close</button>
 </div>
 <div class="sc-script-info-scroll">
  <div class="sc-script-info-meta">
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Installed Script Version</span><span class="sc-script-info-meta-value"><strong>${SCRIPT_VERSION}</strong></span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Creator</span><span class="sc-script-info-meta-value">John Smittyy</span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Original Script Posted</span><span class="sc-script-info-meta-value">January 31, 2026</span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">License</span><span class="sc-script-info-meta-value">MIT</span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Applies To</span><span class="sc-script-info-meta-value">simpcity.cr (main interface); turbo.cr and turbo.co (video handling)</span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Official Greasy Fork Page</span><span class="sc-script-info-meta-value"><a class="sc-script-info-link" href="https://greasyfork.org/en/scripts/564652-simpcity-media-assistant" target="_blank" rel="noopener noreferrer">View on Greasy Fork</a></span></div>
  </div>
  <article class="sc-script-info-description">
   <p>Please Do Whatever You Want With This Script</p>
   <p>(LMK If You Experience Any Bugs or Want Any Features Added)</p>
   <p class="sc-script-info-warning"><strong>Warning:</strong> Media preloading and media discovery can generate a high number of requests in a short period of time. Users on limited connections or low-memory systems should use caution when enabling this script on large threads.</p>
   <p>SimpCity Media Assistant &amp; Downloader is a feature-rich Tampermonkey userscript that enhances media-heavy SimpCity threads with a customizable floating control panel, automatic media preloading, a fullscreen media gallery, image and video controls, batch downloads, and advanced browsing tools. It supports common images, GIFs, and videos, along with supported embedded and linked media from services such as RedGIFs, Cyberdrop, Bunkr, and Turbo.</p>
   <h3>Features</h3>
   <h4>• Media Preloading &amp; Dynamic Media Detection</h4>
   <ul>
    <li>Preloads thread media and provides a progress display while media is loading.</li>
    <li>Includes a Refresh Images control to recheck and reload available thread images on demand.</li>
    <li>Detects newly added media as thread content changes and attaches supported items to the gallery and download tools.</li>
    <li>Uses thread-page detection to avoid activating the main media controls on unrelated SimpCity pages.</li>
   </ul>
   <h4>• Fullscreen Gallery</h4>
   <ul>
    <li>Browse supported images, GIFs, videos, and supported provider embeds in one gallery.</li>
    <li>Move between items using on-screen arrows or the keyboard arrow keys.</li>
    <li>Shows the current item position and provides controls to close the gallery, open the original media, jump to the source post, or download the current item.</li>
    <li>Includes filters to hide images, GIFs, or videos independently.</li>
    <li>Includes a configurable slideshow with adjustable playback intervals.</li>
    <li>Includes an optional file-view strip below the main gallery that lets you preview and jump directly to other files; its on/off preference is remembered.</li>
    <li>Keeps previously opened gallery video and embedded-player instances available when switching files, so revisiting an item can reuse its existing player.</li>
    <li>Keeps gallery media inside the available viewing area so images and videos are not covered by gallery buttons or the file-view strip.</li>
   </ul>
   <h4>• Image &amp; Video Zoom and Pan</h4>
   <ul>
    <li>Zoom with the mouse wheel on desktop and pinch gestures on supported touch devices.</li>
    <li>Pan by dragging with a mouse or touch.</li>
    <li>Supports high zoom levels.</li>
   </ul>
   <h4>• Video Controls</h4>
   <ul>
    <li>Synchronizes volume and mute settings across supported native video players.</li>
    <li>Includes automatic muted video activation for supported native players and Turbo.cr/Turbo.co embeds.</li>
   </ul>
   <h4>• Media Information Panel</h4>
   <p>Displays details for the selected image, including resolution, aspect ratio, megapixels, file format, and file name. The information panel can be resized and hidden.</p>
   <h4>• Download Manager</h4>
   <ul>
    <li>Collects supported media from the current thread into a dedicated download library.</li>
    <li>Opens in a fullscreen media view with a thumbnail-size slider, or can be attached inside the floating panel.</li>
    <li>Filters the library by all media, images, GIFs, or videos, and includes a search field in fullscreen mode.</li>
    <li>Supports individual downloads, selecting multiple items, Select All, Clear Selection, and Download Selected.</li>
    <li>Displays download progress and includes a Stop Downloads control.</li>
    <li>Provides retry controls for failed downloads.</li>
   </ul>
   <h4>• Thread Image Controls</h4>
   <ul>
    <li>Expand all thread images to use the available post width.</li>
    <li>Hide all thread images and restore them when needed.</li>
   </ul>
   <h4>• Auto Scroll</h4>
   <ul>
    <li>Automatically scrolls up or down through a thread.</li>
    <li>Adjusts scroll speed with increase, decrease, and default-speed controls.</li>
    <li>Pauses while Gallery View is open and resumes after the gallery closes.</li>
   </ul>
   <h4>• Quick Navigation</h4>
   <ul>
    <li>Scroll to the top or bottom of the page.</li>
    <li>Jump to the most recent post.</li>
    <li>Navigate to the previous or next page.</li>
    <li>Sort threads by reaction or date.</li>
   </ul>
   <h4>• Customizable Floating Control Panel</h4>
   <ul>
    <li>Drag and resize the SimpCity Media Assistant panel.</li>
    <li>Automatically scales the interface to suit the panel width.</li>
    <li>Hide and restore the panel when you need more page space.</li>
    <li>Expand More Controls to access additional navigation and sorting.</li>
   </ul>
   <h4>• Mobile Mode</h4>
   <p>Provides a compact mobile-friendly panel with abbreviated controls, touch-friendly gallery navigation, and mobile pinch-to-zoom and pan support. Gallery spacing is adjusted for smaller screens, and the Refresh Images button displays a compact loaded/total image counter while media is being checked.</p>
   <h4>• Script Information &amp; Release Notes</h4>
   <ul>
    <li>View the current installed build's changelog and a built-in copy of the supplied Greasy Fork release history, including direct version links.</li>
    <li>View a built-in source snapshot for the currently installed build; no remote latest-version source is fetched.</li>
    <li>Adjust the Script Info page text size independently of the rest of the interface.</li>
   </ul>
   <h4>• Persistent Settings</h4>
   <p>The script saves user preferences through Tampermonkey storage, including panel position and size, mobile mode, panel visibility, additional-control visibility, Script Info font size, auto-scroll settings, download thumbnail size, slideshow interval, gallery file-view visibility, and gallery information-panel layout.</p>
   <h4>• Reset Option</h4>
   <p>A Tampermonkey menu command is available to reset SimpCity Media Assistant settings, clear saved panel and layout preferences, and restore the default brand-new-install configuration.</p>
   <p>SimpCity Media Assistant is designed to make large, media-heavy SimpCity threads easier to browse, organize, view, and download on both desktop and mobile devices.</p>
  </article>
 </div>
`;
    scriptInfoOverlay.style.setProperty("--sc-info-font-scale", (state.scriptInfoFontScale / 100).toFixed(2));
    scriptInfoTopbar = scriptInfoOverlay.querySelector(".sc-script-info-topbar");
    scriptInfoCloseButton = scriptInfoTopbar?.querySelector(".sc-script-info-close");
    changelogButton = document.createElement("button");
    changelogButton.type = "button";
    changelogButton.className = "sc-script-info-page-button";
    changelogButton.textContent = "Changelog";
    changelogButton.setAttribute("aria-label", "Open script changelog and Greasy Fork version history");
    scriptCodeButton = document.createElement("button");
    scriptCodeButton.type = "button";
    scriptCodeButton.className = "sc-script-info-page-button";
    scriptCodeButton.textContent = "Script Code";
    scriptCodeButton.setAttribute("aria-label", "View the currently installed script source code");
    scriptInfoActions = document.createElement("div");
    scriptInfoActions.className = "sc-script-info-actions";
    if (scriptInfoTopbar && scriptInfoCloseButton) {
      scriptInfoActions.append(fontSizeCycleButton, changelogButton, scriptCodeButton, scriptInfoCloseButton);
      scriptInfoTopbar.appendChild(scriptInfoActions);
    }
    document.documentElement.appendChild(scriptInfoOverlay);
    scriptInfoPreviousOverflow = "";
    state.changelogOverlay = createScriptExtraPage("sc-script-changelog-overlay", "SimpCity Media Assistant Changelog");
    state.scriptCodeOverlay = createScriptExtraPage("sc-script-code-overlay", "SimpCity Media Assistant — Script Code");
    scriptInfoButton.addEventListener("click", () => {
      scriptInfoPreviousOverflow = document.body?.style.overflow || "";
      if (document.body) document.body.style.overflow = "hidden";
      panel.style.display = "none";
      showMediaPanelButton.style.display = "none";
      mobileShowButton.style.display = "none";
      scriptInfoOverlay.style.display = "flex";
      scriptInfoOverlay.querySelector(".sc-script-info-close")?.focus();
    });
    scriptInfoCloseButton?.addEventListener("click", closeScriptInfo);
    scriptInfoOverlay.addEventListener("click", (e) => {
      if (e.target === scriptInfoOverlay) closeScriptInfo();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key !== "Escape") return;
      if (state.scriptCodeOverlay?.overlay.style.display === "flex") {
        e.preventDefault();
        state.scriptCodeOverlay.back();
      } else if (state.changelogOverlay?.overlay.style.display === "flex") {
        e.preventDefault();
        state.changelogOverlay.back();
      } else if (scriptInfoOverlay.style.display === "flex") {
        e.preventDefault();
        closeScriptInfo();
      }
    });
  }

  // src/ui/script-info-font.js
  var fontSizeCycleValues;
  var scriptInfoFontButtons;
  var fontSizeCycleButton;
  var applyScriptInfoFontScale = (value) => {
    state.scriptInfoFontScale = clamp(Number(value) || 100, 50, 200);
    const cssScale = (state.scriptInfoFontScale / 100).toFixed(2);
    [scriptInfoOverlay, state.changelogOverlay?.overlay, state.scriptCodeOverlay?.overlay].forEach((page) => {
      if (page) page.style.setProperty("--sc-info-font-scale", cssScale);
    });
    scriptInfoFontButtons.forEach((button) => {
      button.textContent = "Font Size: " + state.scriptInfoFontScale + "%";
      button.setAttribute("aria-label", "Change Script Info font size; current size " + state.scriptInfoFontScale + "%");
    });
    try {
      GM_setValue("scriptInfoFontScale", state.scriptInfoFontScale);
    } catch (error) {
      console.warn("[SimpCity Media Assistant] Could not save Script Info font size:", error);
    }
  };
  var createScriptInfoFontButton = () => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "sc-script-info-font-button";
    button.setAttribute("aria-label", "Change Script Info font size from 50% to 200%");
    button.title = "Click to cycle through 50%, 75%, 100%, 125%, 150%, 175%, and 200%";
    button.textContent = "Font Size: " + state.scriptInfoFontScale + "%";
    button.addEventListener("click", () => {
      const next = fontSizeCycleValues.find((value) => value > state.scriptInfoFontScale) ?? fontSizeCycleValues[0];
      applyScriptInfoFontScale(next);
    });
    scriptInfoFontButtons.push(button);
    return button;
  };
  function initScriptInfoFont() {
    fontSizeCycleValues = [50, 75, 100, 125, 150, 175, 200];
    scriptInfoFontButtons = [];
    fontSizeCycleButton = createScriptInfoFontButton();
  }

  // src/script-info/changelog.js
  var localChangelogCard;
  var legacyChangelogText;
  var legacy19110Text;
  var changelogEntries;
  var changelogHeading;
  function initChangelog() {
    localChangelogCard = document.createElement("article");
    localChangelogCard.className = "sc-changelog-current";
    localChangelogCard.innerHTML = `
 <h2>Current Installed Build — v${SCRIPT_VERSION}</h2>
 <ul>
  <li>Added buttons to save your panel defaults.</li>
  <li>Added a preview strip to Gallery View.</li>
  <li>Added more information to the Script Info section.</li>
  <li>Added the Refresh Images button.</li>
  <li>Improved thumbnail support.</li>
  <li>Fixed an issue with the old thumbnail-generation method.</li>
 </ul>`;
    state.changelogOverlay.body.appendChild(localChangelogCard);
    legacyChangelogText = `SimpCity Media Assistant

Changelog — v19.1.10 to v19.2.36

A major update focused on improving the media gallery, download manager, mobile experience, media compatibility, customization, and overall usability.

Gallery & Media Viewing
• Added a fullscreen media gallery for browsing images, GIFs, videos, and supported embedded media.
• Added individual Gallery View buttons to forum posts, positioned at the top of each post.
• Improved on-screen gallery navigation buttons, including sizing, positioning, and alignment.
• Improved mouse and touch dragging for panning zoomed images.
• Improved gallery handling for embedded videos and supported media providers.
• Added separate filters to hide images, GIFs, and videos.
• Added slideshow functionality with adjustable playback intervals.
• Added controls to open original media, jump to the source post, and download the current item.

Media Information Panel
• Improved video and GIF metadata detection to retrieve available information from supported media sources.
• Improved information panel resizing and reset behavior.

Download Manager
• Added download menu button with a dedicated fullscreen media library.
• Added an option to attach the Download Menu directly inside the floating control panel.
• Added the ability to switch between fullscreen and attached download views.
• Added a thumbnail-size slider for adjusting the media library layout.
• Added filtering for all media, images, GIFs, and videos.
• Added a search function available in fullscreen mode.
• Added individual file downloads.
• Added multiple-file selection, Select All, Clear Selection, and Download Selected.
• Added download progress indicators.
• Added a Stop Downloads control.
• Added a Failed Downloads section that identifies files that fail to download.
• Added individual failed-file status indicators and error information.

Image Preloading & Media Detection
• Fixed preloading not showing original file and using a thumbnail instead.
• Improved automatic image preloading.
• Added progress information while original media is loading.
• Improved thumbnail previews for supported media sources.

Navigation & Sorting
• Added button for navigation to the most recent post.

Script Info
• Added a fullscreen Script Info page accessible from the More Controls section.

Settings & Persistence
• Improved panel location persistence and preference saving through Tampermonkey storage.

Compatibility, Permissions & Bug Fixes
• Added additional Tampermonkey @connect permissions for supported image and media domains.
• Improved cross-origin media access handling.`;
    legacy19110Text = `Change Log

New Features
• Added Sort by Reaction button.
• Added Sort by Date button.
• Added a More Controls button to keep the main interface cleaner and less cluttered.
• Added Previous Page navigation.
• Added Next Page navigation.
• Added an Image Information Panel in Gallery View, displaying useful details about the currently viewed image.
• Added a Skip Image Preloading button, allowing users to bypass preloading if a thread takes too long or gets stuck.
• Improved overall keyboard support and keybind handling in Gallery Mode.

Improvements
• Greatly improved mobile support and cleaned up the mobile interface for a better experience on smaller screens.
• Improved the overall layout and organization of the control panel.

Fixes & Changes
• Fixed an issue with Expand All Images.
• Removed individual post support for expanding images, as it was unnecessary and simplified the feature.

Known Issues
• There is currently a minor issue with resetting the Image Information Panel. This will be addressed in a future update.`;
    changelogEntries = [
      { version: "19.2.66", date: "November 2, 2026", links: [], notes: `Added buttons to save your panel defaults.
Added a preview strip to Gallery View.
Added more information to the Script Info section.
Added the Refresh Images button.
Improved thumbnail support.
Fixed an issue with the old thumbnail-generation method.` },
      { version: "19.2.43", date: "October 31, 2026", links: [1982324], notes: `Added buttons to the Download Menu for better individual file navigation.
Added a Hide UI button to the gallery, mainly for better mobile visibility.
Added better file download destination support so the script stops prompting for common destination sites regarding downloads.
Added a Download Menu retry button to failed-download notifications.
Added improved persistence for failed-download notifications.
Fixed some files not resolving original images.` },
      { version: "19.2.38", date: "October 31, 2026", links: [1981541], notes: "No separate release notes were included in the supplied changelog." },
      { version: "19.2.37", date: "October 31, 2026", links: [1981506, 1981505, 1981503, 1981491, 1981489, 1981484, 1981482, 1981480, 1981479, 1981478], notes: legacyChangelogText },
      { version: "19.1.10", date: "Late October 2026", links: [1976073, 1976072], notes: "These two revision entries were labeled “last week” in the supplied history. The exact publication day was not included in that source." },
      { version: "19.1.10", date: "September 7, 2026", links: [1924174], notes: legacy19110Text },
      { version: "18.0.1", date: "April 2, 2026", links: [1788708], notes: "Added a reset panel button attached to Tampermonkey (use this if it disappears).\nAdded a mobile button and better mobile functionality.\nAdded a hide panel button.\nChanged some button labels to support mobile.\nUpdated the script description.\nCleaned up some comments and added an image." },
      { version: "18.0.0", date: "April 2, 2026", links: [1788692], notes: "Added a reset panel button attached to Tampermonkey.\nAdded a mobile button and better mobile functionality.\nAdded a hide panel button.\nChanged some button labels to support mobile.\nUpdated the script description." },
      { version: "17.00.0", date: "March 16, 2026", links: [1776291], notes: "No separate release notes were included in the supplied changelog." },
      { version: "16.80.0", date: "February 9, 2026", links: [1752137], notes: "Revision date converted from the date supplied in the changelog." },
      { version: "16.80.0", date: "January 31, 2026", links: [1745660, 1745654], notes: "Greasy Fork version history lists these revisions as January 31, 2026." }
    ];
    changelogHeading = document.createElement("h2");
    changelogHeading.className = "sc-changelog-heading";
    changelogHeading.textContent = "Greasy Fork Release History";
    state.changelogOverlay.body.appendChild(changelogHeading);
    changelogEntries.forEach((entry, index) => {
      const details = document.createElement("details");
      details.className = "sc-changelog-entry";
      if (index === 0) details.open = true;
      const summary = document.createElement("summary");
      const version = document.createElement("span");
      version.textContent = "v" + entry.version;
      const date = document.createElement("span");
      date.className = "sc-changelog-date";
      date.textContent = entry.date;
      summary.append(version, date);
      details.appendChild(summary);
      const content2 = document.createElement("div");
      content2.className = "sc-changelog-content";
      content2.textContent = entry.notes;
      details.appendChild(content2);
      const links = document.createElement("div");
      links.className = "sc-changelog-version-links";
      entry.links.forEach((id, linkIndex) => {
        const link = document.createElement("a");
        link.className = "sc-changelog-version-link";
        link.href = `https://greasyfork.org/en/scripts/564652-simpcity-media-assistant-downloader?version=${encodeURIComponent(id)}`;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = entry.links.length > 1 ? `View revision ${linkIndex + 1} (${id}) on Greasy Fork` : "View this version on Greasy Fork";
        links.appendChild(link);
        if (linkIndex < entry.links.length - 1) links.appendChild(document.createTextNode(" · "));
      });
      details.appendChild(links);
      state.changelogOverlay.body.appendChild(details);
    });
    changelogButton.addEventListener("click", () => {
      state.changelogOverlay.open();
    });
  }

  // src/script-info/source-view.js
  var scriptCodeNote;
  var scriptCodePre;
  var SCRIPT_CODE_GZIP_B64;
  var embeddedScriptSourceCache;
  var setDefaultPanelButton;
  var getEmbeddedScriptSource = async () => {
    if (embeddedScriptSourceCache) return embeddedScriptSourceCache;
    if (typeof DecompressionStream === "undefined") throw new Error("This browser does not support local gzip decompression.");
    const binary = atob(SCRIPT_CODE_GZIP_B64);
    const bytes = Uint8Array.from(binary, (ch) => ch.charCodeAt(0));
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip"));
    embeddedScriptSourceCache = await new Response(stream).text();
    return embeddedScriptSourceCache;
  };
  function initScriptViewer() {
    scriptCodeNote = document.createElement("p");
    scriptCodeNote.className = "sc-script-code-note";
    scriptCodeNote.textContent = "This page displays a built-in source snapshot for the currently installed build. It does not fetch a remote or latest Greasy Fork version.";
    scriptCodePre = document.createElement("pre");
    scriptCodePre.className = "sc-script-code-pre";
    scriptCodePre.textContent = "Open this page to display the currently installed script source…";
    state.scriptCodeOverlay.body.className = "sc-script-extra-scroll sc-script-code-scroll";
    state.scriptCodeOverlay.body.append(scriptCodeNote, scriptCodePre);
    SCRIPT_CODE_GZIP_B64 = "H4sIAAAAAAAC/+y963rbRrYg+l9PAafTBhmDFEldLFNNaxRZTrzbt89Skp2R1W6QhCS0SYIDkJLVkr5vP8R5i3mA882Zf/tR5knOulQVqgoFEJKdPtfO3omIuq1atWrdatWq9XVvMPgli9KjURrPF4PB2vq6919m4TTy5P+O4un8IF5ce2+icRx6+1kWZ4twtvAeey+Sq9kkCcdRqppl83BEbS8Wi3nWX19fhNN5lE6T2efouj2LFutU9TJKsziZ8QjdZ+1ee3ubCsLl4iJJxdD/llzMvKNpvFhcX1PpOMoITmp6OLsIZ6MoyyFcXKRROM68q3hx4U0J3HkaIYTx7DzwQu9sOZlAD1E0887DySRKrwPvn0kyDbzLeBwl3iiZLdJkkkHd2dgbhovRhTcWk8wIgil9E/+Tc8wAgBEA0B6l6z+UV1ss02Gyos4P7Tq1RJ2kVk+y1nmKqyb+99ObT1m0+DWcLCNn4XlVYTgeU+EBLMB59BroIZoJGrCrptE5FqdvotnyIJlOAa/OehOoRX1mzuJxNIkWUTlEX6YTnPeH6L9BDwtnlWQezV7NjsOhewCxylQIZDCLRqL4PElmw+QLrEixDBd+uz1ajj6Pwnm8CCeltbora0FRO43G5/FZBms2LVaoLLy6uqpuLcmqtCQpluQkVCwbjWft8j6Hy9nntKJkflFWEo5ccJSXcclwEo4+lzdcUeyC83wybMGSZPH5rI1zddX5oaKEcIPFghwLaz26HkbpOE3mzg6gZbcjwEuXpWj8XFZylTn6rBxxPOl2OtVgIyFv1iL3Xq1aG7Vqba2sRax+o30ezy+u3dQft0YXUZRFFRiNp+F5lPXa8fSctrurm3OQL9n1WZJ+bifpebF8Hn+5SLJFe+Qk4qpSWbZIqlq6SqnMuVyinbuMPqXLWSuUbHCcjJbTaLZogXhPuckkHkWzTOgCb14dsxAWrPKXD6+VsFnOx+Eiapv4WWdhna1vbW9ub/XWpZz+c69DugT8V2kT8Df8X65QtJeglLT/wVTMvf+x402jRSjGGwzWDZVordFoDp7frK35AJSXLdJ4tPB317DqseCApC+IH4kXTYcRqCFhGnmjNMmyVpLG5/HMO0uTqdJW2t6H5QxUljjzFvGM9BuhfoBe4sWzDDQSKI48ku6gwIAuk6CakkI/qKBliRcvMg+m4P18/Ob1ltRhwhn2NYw8mtmYQJsuF/AXIAqUmtHn8zRZwkfQjS7j6Aq0nauLeBJJlcgLR4v4MiQl63MUzQknauz5JLzGPjygnRlA1faOAUYQ88tJmOaq2C+vPJjYLFnATOJFHE7ifwIAMJ00aq/FZ431xl7/b7cf2034L/Gcj4DFW/lX0vx+PW4vQJQ3JsmIQGnjBkANs9m8WUNMZQsGNCK0/4pzP0LCzQaz6Mr7LQo/H0WLRnNXVhazey/gpwbFuqBm2DX3aZTBWTjJItUb7RGY+ex9CESRgzCgRUBqAY5y1njU4EWB5Vygspqc0VpR1cNJhNuteXv7iCq14+yAt2g0vr11z619EWbcZbOZRoCuGUAkQIKio2SZjqLBIzEsMM40hSGO0tHtLX8BvW5/ARQ8BIJo+Fk68pvuIthfYcsoB9UqvT4CRWy0SFJoS2OdQJXTQPwt25z6TcQlIUBBpcFbMjdQK8XcsBKuxByRO94/AwWS6qhFEFOmcq2Y9ynwKqDYfRc9Z0swRqBLsBpwa+WboSU2A3cJ9EyKZBv7glk4ace9FljdBlsvLkxpkS5pRt4ivb5hTFMdIMe7EW79mzss5ZI0miaX0eElLKpUuxs+bknYiX5goYPQWIZs1qg1fN/hvyRL8zPa6LDfocdMWlGD72bJLPqu7R2BhQUWR7zwFokHJltCTCb6MgeBES8m19wT7RHiUWyLpRHTCfAm4ETAGwGrxNdgpEaz7f0VmA32ycwKjLlkeX6RLGkVEDk5GqhGjjn+OI7OwuVk8cZVlhm0Tc39wPebWhWEIns1A4ii6tZUMaaKhT4EnnzEiV/eA1eD1lSvKemG64KRfAUSDdZpEQ0GA+QXJL4Ev2i/PTz+7d2Hv346fPP++Pcmt8HuGryMOc1wEeyqmvQS3CTAovo4+TvqSyJdcNvFIpqCQMzR1VCQi7LHjxfXc2Ry4ncbNtkM5uCfLWcj3IB+Uy9p2ATbJuAbUZomqdjJDyf82pTPE0wmERQNl+cN/6TM53HKu4NIHgf3rsLMG4KI+hyN+35AcO+BKpFloEve3tJvHuJOWxyeX/PmX7Kt//i5AandKbmILXOgXs1+Ys75jcTi/4NlnluEmCLv/2dy92dyX8+jqC83k3Kwo/tuJ6mEKL35q1nGvwwCY2NfgISfaPzmbTKOBjP8l9zU+KNyRzecivVeCcvol+rYTRpK7jZ7WDHa7a1d8ELYty/T8JzgIWxiLXOb708me+2GTyTkN9ugqhyGsAKCg91zEuVzEJqjpE4X9piJSPTl9LfgDUfob48mSYaGkgSYJZrcaM1vDC9Tpk0cC1Xv3RAs58soJcMKuBSp3fJjI41GSTrOmGQAsQ1uzp89mLWowHOFOfDvNu5Y3KGhZC+Zb6ADgAZOPpC16ZfCA//8lpRZjiQeS6xBBLZKOQCuxTVWl5uVrO8fu8C0wvyvfJWIQtUaoeiKxsgFsqaLN+R7FCkF/ygSSTvhPxrS9RTcjC7iyRh1IFJDg2w5XKQR66RBvvrW75fxBJSj/gnJ9iAX46c0ruy8sMuLe7wUOdBNUY8WLBNYKH5XfJB+tVk9eDQYzMOU2BF/Rtj28kJfMm/i3Yp1+5rioHrkpiGJKNwMYt1bwryNWmI2REpuH4YS+ffASQkh8dJKEq+GkBTYGuAp6/4+8GmaZZmW5dD469sG1Wb5nUHictXu1tZ4z+znK2yLZ9CcuM7RwYdX748//Xr44ejVu7cDXxyHqvIXR4OtwDt6NehuB9773wYb2x347/Gg28P/vh50NwPv1W+D3g7UenXMP/nr8W9YqdORPb3/cPj63f6LT6hZwWhQuCsB/X7QyII0SRYDifrm4Dn+tlTgrCk7+97Z5KTdbheb4cJlzVPZdDQJp/NB4zKYxrNgGn6Bdm/CxUUbfjb4j/ALlzapWLabLaeDS1hq8Qu3Vha9BLVw0bhs7jLyvbfL6RBYS5y9RM8j8KHm3qzfAVm1hh4l1EWPRuhkPZyFwwko0Y8eacedDb9QwQ+ILAEIs/3RPILWPFqjpAuq4wcvjpqF5i9i4KO0Uaq7UPX8oNtswq5qdfda3X7X7u84nqLUXU4mYqbTZBhPojeooVlTzEvMuc3DWTT5OQa+PrObaEVmm2mSRgfi1PzdvNjQLjdbs8P+1ewseQl1jkbhJBoQcTRcSHHU9oMimFpht9NpNsGYg/8GW50A9oIYWPAJ7Ms94UIFC/AJcITsIrl6NQPJcxlOnKsoOjmyK9NSckcxDMDzrujglawkGordvP/28PWno+N3H/Z/Ovz018PfBzz/T9moJQMZfLPy63cH+1aTbDQNPxXafbrs+oo3YFDFUXgZjd9jNelkJTRO2YBjsqNP6K+fGF+FhSZUG5zYQJ9kYRoBtpPaPdVXJhu3BsmSDP8Bu8J//PjRfpqG17Db6b9cvdmUcNFP6Cnn2AYwaXg1EPAmYBRE6A54BZZfowRbEiho19SMTobq347evW0TR6JyZe4+aAIaFuUcSMioeaBTmif5+HFemaAy+GAjL2xnuIb7oIp0ms9FqehDL9rLW/RFMWJQCje55re3eb3b2xvgr5LFZjmpmJTTEDSfgjqbpPHsnL6+YI9GJqW/qBEtFlADBMcR/6XKdXp+cfhy/5fXx0cFUhZuEkHHzia8unUaiiafBKUeHh+/evvT0eBmEp0t+n53c/7FDxbJHP7sdfDvq3i8uOj7IKfx10UUn19Avc0N+pkz3z5NKLA5JH++UzIvSad0emYiiwnpuToKY41y8CBq26P/9G80L96XQWMESn2Mp6zI+CaoTaFAHnTEEYs8gMHTFNjp07w+kX6JMOb6zceP+Y/nA+hyj0Q+ncLI8ic+oKovx91lU1N0eUNnQ4D5+ZcGz7qNPwP3KlFZM0BHEaxQ3gR+lbWAImrAy5g3od9ljbiwt9GhpmLN87b8oayxKO1ucesCidA3i0oePRJd2yVYW2znvtjloqb4CvKwQxhVNAZs74C9piaR0ZYQFiqtOrlu9a8Ox0uziSc3Vx46AA7Rl9Tw8YRYSBZWMuTZcHgZxhPUstp+flCL+o4xNLLlH5E8gA0cTGL48gGqkGOPXQQLRv9fure39Ivx+ZduHUimSxhyGIHNncUAiDybAlzh0RQeXgmW4AmWlDGsghrd27OhiFSjbQKNyJHIm1iGXYy0x6WKAO0q9FVUEnRmV+HPeUerec6jR/YntmgUiSAnN4mjRA0I3ApAtfTX+bgQ/99I9puSv5bYL0oIgoaEfpXA/3bC/i6HWnB3sqOA0Tpk/l7jG0r6Zr/hkO8avUtI9koIX5Y3+zdgCbr5XSDZU0dnQlcpCIgVQm4WzkGPXgyw7xIAGKdFMSvHfIFImCVXjeadIE0tFNZFjnJQafdLV7x0w1+F6azSC3+QLCdjYncIg2InzH4kU8GDdAx5YhvHy5gypXsexmZYDbLNVpBtQBSK8Uqz8/jsuqFm8sdPheB0zkLSkYCF1cb1H7xW5f+8o5/3Pxy+8H599eLwnffru9e/vDlc1eSHdQrRoqiCy2SynEYqFAqPFhYkCTLy5mEoEQZqebMQ3UIikoojIDIvwTAtijvmAHPqJp55whPm/RpHVxwGJWKdRAQDD0LhWyLehFfXp4gqrqNOW4fRBYicJN0lMvBGFFqdwedRMuU4sOwiTGWvbek7IrR8IrR8YrTkKu0RNSD31q80/9zlpDd788sx/O1qRaeMvrB47c4G3UKBfipJ3on5fIJH2FqXtjbP9pjY3rhFRecOa7hkrmwSoyZgK5taf81mEX7lcuoGyunUCYxG0G9heqUgKTwGiIHmo4Gco+LmAvuEFhdO2O8Y3IAGMhLe0LvBzV0z171WH5vnnuMq7AtHsLCGoWsa8vaWEBEORVxTm7dNq4C75vN2p9Nt6pUGhUq7Rs/amTZgxsZqUz/ytgsNA/4snsG2u75ZTVt3xFoEaV3PRo6ar2byUFCqM/WR9kAXtTyvRtR8a2xr5+sPRbRxtk4+7bv7YhxjyLRLP37GilCLWZo3Eecn3ihM01gyRgxo5amtaww6nnHEcxaBngUfJtcy7FRF3q6rqNuYw2JRvY++LLK24C14AMf6WOnNFfPwH5entGopF2p8grkGn5IJtwrA6OA/MLYHVCix/LiLxRctKFBXKwXnk+2VI8nmbkJ5rMvXRHXqbeVuEFEW9O+aqMi531dhosBuZeucnd5zAnca/wVSOgjnMJgkNkGTIGUp7JPCrUnpoQMt2OMRG6rD5RCtVAwqXYbpGFSDJQlxwios3xToM85gFSmoGppmBCOYn7P4nxx6SsHfYJ4t0wxUDKBk0MvOzyNUztpripkUTxl1QPWjRsPvw+dv6uAbo13Kd+vt7SPhEqgpSerSmOluYMDR2+AWpLkHQ/AewRp1fbxstxV55G5Vy5w4C/zQEC5/OPeX/Bk4Dk++6WnE//9y2cB6EUuIt9EVbAEgvyhFNViq2vHsAnbEgjbiJAT6RmW4JY1KtxovdWEN4vpRKKuCUOqEPyh2VhaL1GyiUIpn4vC9TqxUmY5ILYWGqEXq3juMqbR/XQUVA6gj7jUcDInUgepCLEdb/iGmVBnbcaedqq/xMRJd2qVdF8j4c5R82QUQJ5v08vOLOBslAML1AfBhPL/XjxIWySKcvKK7XYNOIO7E5L/Pwnii/8YY9cml/gUGwRAO9YW7zW8OoIdkmf3K7kM5Mps/EzGwOGIUUKvPh1/AcB7L6YhG4siPzlJFA3kKCLZ+Njg5VR9ghQvfXkGHXySQ4hsMHwnozR6x4Kf4zPVZXI/RECkPM+mwsqsqvw9n/45oyn/+rv38EAE86UtUzIQ3UL9gE5IqZ41OkRh6l/Thd2tO7/kahTr+lp2og1n9PBzbibBgPEolXOhH5en5cfIZ8O37gfx7fzFQYRPp+QHsnIiZSThvqBNYvtYVTgrFfJyOd9xBio/fGdXwmAU3kadk+GhgHvryhWPZ6peUG/rBzZ0wdEfKxTiqci+Oms0yIEZglXq04Ty54+S1vpyk5Jcj6X3EGdJFqbzsw9JYQ/n5APnaRBE2MPyXtNHy2/QSMnH3jO7BDdPkCp0fi3AIG3EaAoMUzhc2ENj9EmB38Ww0WSKH8DA+Dv67nkZ4wxu/YH15s8/Di+ckMNLoDDb3BVcIF6Kz9hpdFYIRW9k8GsVn8Ui6rTxQY73wMokBWGQToDVmrMUleI9NSzsAYtqbxl/owGDWzg9VJBAvufXRCCCUhiZXIufQQN1xm4PQxztubfreWP+4LlIafFw/+dv66Q8f242P4yd4Z+7j+u33zfVY88xSkz2fG/T9J/T7pHva9+fkg3tSGEVzvr5499tbCg16uf/q9S8fDo8+He//+OnVi09Hh0cYlaSdk8oV/CRx8gnm/ykef7rs+eXdHR28e39Yq7cMscSd6WQpcJgdh8NXY9ip0nXkLs+iDPNL2A7+OtMEhRV7J4Hu7LzJ+p8TLESF/yT3MbeBP5H/tbGx3XziQxmf1QBBJlOruJ3hddtGL+h2SOJac8juMYfADbhuDZVhzhfDtpYzdTrnY0Rb6coWokmKa3rZg5k7xxOOQorGc26Xkm2UM2G7W50PM4mQlxKwGOV1Tk5FuApd+0uWGQ+mHViZBbXpqUDnerggXg00uh0MymdOZGaBrcuJypUITk5ptTE+84Zv472bRa0FCEXgVOcpm6QgQPj+MfEM32ZzlxSJuNlrcwcvEjKFuTmo59F5OLr2MObTC/FyEvFdZN0XIbBDUMjGdDtwxtwSmdC65Lkqbpt+v7kHE2yfPhFMkJmfC6e4iiAh8771YB0G+6/RdTmxdoFYtdbAQ3ft9h+ECaEviOpZIJ9gMyWy0bjZtFbXKFUGoZn9JB/FiEO9s6zfauIwgTKhaO6Zv/tiMqT21+VIhV0QVNC5Ng/eI5XgObaFsm3YNMtNbf6tlCVhuYFYR62Jz8VAa8o/iyh8m6PgRBt5rQBPH/lnEMP8+0hvd9rNCMvrpEux44vldDiDfo/if1aFOjrr+0F3p0PhjDsdDG0MNnsynlGBrBIcmSHVeOX+ke1BtOJUoWPry1867a1mIeT1xdGus7tCTCSon8U4ye7uWvEjI6LwPYDxg41mCfgqdBLGycMoof/8B/erhUfkbYJusNVU5wNxdnzBIQ7nrKGt/01jO4VcBJJFNUHnxppXdMY3Vk1yBa2soZReeOd8nqSL3zCqg0ZW/rTeRieIZ7MopbJWb6fQ6GeK8zBbdbdEKy7kZmvuTEwN/wMG2pWm+PKDEL2YjfwACsY/i9OpbAi2WHl+MP08OATdHgZsgWxukdtjMhEuflbNSVVH+YFiYs/XfI/OUEDhixMcGeicww2V6wE2kvA6/Hj9aoyRw3lErLChVKvmjfqznS2uJ1F7nsRIgOSHzQY+3nn3d+1K4zhDp5UsBiOKZCRxavQeg4HHzmHYmSAJh9csarUzfpz5VRgvKC1HKN3FIMeoJ/0IRVkkwC5ZdGcyTkmlN2t7h+r6vbCOyJ9NnfEBPfSEHjaw+zLAOxgMM+gzFfZDBvBgO+FCIeMHj2raEs3YWlmAJ45Q46AsjpIEiBF4y/z7r9hjSCh4D/pGnEVt4X5pGBnBGupmrUsyYC9SlOLfShogn3+OUNMtW2TvubP3KyIfEC6P6Teh83hBlEaUQ+42RDyC7EE4SLwgHkrnrAt6BhgFytdCzL1KQD3/CXT9xDfgFeT7ge6hg809EeQqAxZA68O66IKlJdkFPQgjQOTwPuehyYAvs0YIOwhEviKeEVQXCXWE9jAQNM3S2rzFy9fhWUlnFyyFyg86u/FfRLP2JJqdLy524ydPjJuAuOiyCvzdiPP7kPDz8ePG+t+AOROh3hKlnnxqnWpUnPNswn+TQWnPlxkRVC7lBZAmtcmRuYyUI0l3X094hMN8IWSkkIv8KJK3gPKGHj3UdFcxVTzKiCNlF7MaNKtQw1mTB6beMEkWDVgEaTK73b+st0UL9Msly0UDWwUdLVZ4l6kQ+vi+4f/J4NhKGtQJFDr+/fXhUZ3YIMmKgJvnkgN0J5BKAmYQHFiKImONuT6eLGOUJB7C/X2tDVASEd3MEyB9QEb/LP4SjXcp9BMDw3cxyJPCwnf/CYJvHH3p97qbTzd3NrY3n+5ygCfFie+KUE6KEt+dxrMWF/bUb1EB5Dt+CL+ICrCiowYog5dXXsvr7cy/NKlQ1FalF6pUCK4+yq3dObBGoB4AETodJl9aWfxP/D0E5TZKW/BlN/d099PzYdjo7gT8f+1n283dUTJJ0v6fom38Z5eb9bvzLx5Qdzz2/tQb4j+ioJWCqFpm/e42jHYGaGydhdN4ct3PrkEzmbaWcZCFs6wFMjI+4woATyRmsQG9/gD8J220WoD4DNU4Cv6hilc84WEyAfTHYOtKfLV7PLGLEJTkfscDJHg9WBqPZtMJ8J/2Nl4fo7GGYK7u4mnC2QSqX5DnfjcfsN+9y5fd++HGiTOuchFhYrEbXiZYgz/ry0hTwgVxT2kapudQGYBZJFOuXFpXLujZJPqyG07i81kLzZKsP4pQjdk9D+fcw3ZZD2IRN8Kzs2fjXe3IjYiEZ7MAxSK6wTH6XY0+OwVc4RZpqY/RZBLPgZntXl0AUC1KDwu9XqXhfBePwmFcZJWwT5ajixZfHWXStJd/swR6Hdmt4WLGMHa8DhkuK7Hzj2W2iM+uidvAF/lZbgwae6tkaK96YbSd86fuCP9xbJCNjQ1rd1R3aq6VjaTuw/aIXAqh+ToWy8Zy/wKX+MaYYndznG91A05uLVCs7whjdfBfrbG879gf4WHvzFgzsNkjEKI5Se9UEgVSg7X9JNXaW3GjFOEGJXQ7D92FJXT2NTRSDozJlb8dI6W9TZOT8FuEY/MO17avyTAWYDAKoarlLGx3d7JAJzH+kv+pVp4pNBC/2uyAqkuwuw7yhV5a2HReSsArOa3qqJ1NwYQQHRGfcnDWAo1u1qLRp5XLq9FBrxrK5Ms9d+pqQWPAWYdvkozu7QT8f+1nveY9tkf1/BDrLTxjzJU30HAp/nu3QmZv9r5ucg/jExrIk3CoK5zhELCwXES7GEuzAKp5ICPSpvzwPSvYQItD4DTtQbgDiCMXQUcleQsGTnM0l+KP2AIYXdM+/QULFv3eaEFrawE2K2X20zoyu3OG/9QnuO2HyexyLm7w1iIiH8ghg1wd1jim1rHGOfWvZ2AjZS1xT+5hjNTUxFkXpy2+Bft7ayvobj0N2puwycFCRNmjU5DwcLfAMFuW7VtBAS2NkLbKCOERmNxJika2a4A/aJdJEu3kozuEavk2MmAMF4twdHGjDEtNeCCXMsT5007HkubdUi3PNcpD9D2YVxpqMkSbs2GEOqWJVnmltmcvJQ38/Af30IZ5YLfE04cWRQCXm/TCKKO/HUa9MTWGAA1yQQjVlrskj2cwUTbJH6YeIk9xcJ2+h1od9ewpk9vJZvj6HKHj2yDivoIIdR3pE6G/vzEm6iAinp4zNXGYXosyxN/IaVEGPY2unMSWr7ZVIKZm0qDuuUGsaSUc49U6iwFPAD+wP5t053w4IddOEP8OCCV9AMUh7AIFqFVQAmiuFXXc8Bc9T1o9SedbxlDCA2PP3FQ9tBJrpXtGZ7rLZgWqPM1bI6DvbRXQVlJCjhriJ2aBi9MjI9vUa5WDw+4WfQvVn4Rm925suhaz9uwUr7T6cU0uV2twz9WBVvoD7oEW06Ivzmxju2xmG0V6d5e45qZLe+1zkalphW72Vkq+Oybic2R23Svikl4lGMuZWIv30L3pSnRiKgYP7Iu1gnus+WppXnsaYNK6Wc89wMntRkk/O6U0t1NKczuraG4FAKyf5mTyrB7wuvnwACIQ/o/7bVjh65Az75Viq1eKrV5xD3S/JTsyiBvDiAWx4Q2nZ73Lq2ALj3CaTkFaUadE1XNUqyE06wHuEB6WonKPfiyZWErnZonQpOlYsYUBN63hEhTF2Q2zyyyanBEj5XdmdjUfWInzC7tXa4xGNvJEeUSCvoOv0JR33OohmEs0yjrYSZ7zdMpyfJbZ4tsFW3w7K0PQQ2ws155zoN4S8boikO8e76k0GiVLsZAF5Xdrf7JGQJiBzGwzQRrKlmGAduhq4y9Xpi+vJKy0LbQfY/ilPD4U54UaYNBrb8FeRI7RLHit6h1wPg3wn/azZy4/en8TKWOTKGNry0kapSiqPi7UGwBRD8P05r5OBjLlW8NocRVF7I6lk1bdm5nbI/Bb7aI+6xMeVZdOFGne9XI6kJ/MHWXoJI7JEDeSA5U7w2gNkTkGG7CCbBDrLoydggujVxyMsiVbR4CGVV3bltzc3LTI/1kFrzAsyXI+UQLwQ3a+3gmfm2b3JhjafNFsTLRCu99AnMaPi2NipJ5kL8Vmuuku8b/j9Go8xX9cvHqI/9yDXfeq2HX58fO34eAaNjT3aVmNh7lSi05R0T9pyPdmxL0/jhHjJkaVqLf9r2DDJVy4DEG12DC3+HZ8eLOUD/dcfHjTwYe7D+fDYjYPY8RP78uIebS6PMnJehz9FTUZFPKK8p5KvfCBzH2FIvhArlI6j6/g+NxNRhH5N5U0pTnpTAITJpTX5V9qgxriEkXahgiW2uXhYDOIIRYX8YzacUFLpq+S3kkR8UFZKybJeUtcv73R/GVdXa2n8B5SP0yUdIfdLVdY2c7Wzsaowtc7HkVn0UYJFN5FTwfEvfTCeCSd193LciJ7QckGPaktSz7yXq/YFC0qqCDbdblhiZO6HAIYPb2WnSDld3JEdpxSdgP/qWURPSsZzsuWUxjx+ltwQ22+URQVmIslmTHiukXxly0l2/h9zEpAxRZzBSKpBpiv1tJeRP1nz55ZXjgDzK1Op0AWwp0p17ZjEkXJynRG+E/R0FKEvI3/aEKvV2V7GBxpnkYt4/SefvXD2fUVvsNpwy/eZG8Ba/+sFpmfgGqRD0E3uSv3DCKLTjXHeEuKoof7S0wEgH0ZvGyUjKNqVrb1LVhZx0NmRmG4D2NkOrizZBEZfEyj5jAMLUQU28Oy5EJY538mXTzDf+59xjXeiTbHIyYX4cDY8g4o2DzMgjfJLBwlgX+QLNM4SjELC2akniVEMDbx7NKteJxIz8KrSVCcidOI/cLVv8No7eM8cSEHmnuYgcFTOFLZeOmohpOBHUiSpCsyotkBZkxBHRrvEyVtjOAu1YDp7IeUbh6HT4FWRZRaDfJIIYcSZXXlUpnu37U0pqpjOkv7KgqoeeD+PolvVsQE3mOQi17glnH2EE/vPYQpd74eZMpmXsH0vgHmhQxYEWq3ih5yPvNQkGyGc/9+LBV/q1zFLzgdqaMSaq6DibX/QiEYjVwMPEUp0Lwp8ZOR6UqsiMSdrpNojmbUPEBs3bn9U0qMoAC6K3OwaDLK6UvhkSx4cOAtx8CaRyCoQGHg9nHphlDHcpDvGI5clA935e6C3DtzV2YAOya0k7vghTX6zNlBNXJNU1HDrjniXR1rsAYSin6bSt2ju0r3WGE47XytvkEg4sv0Sh87T+PxLv6rhS9UYvRjiz01WT+N5lG4oFvdGCeCrzXQheBnKJa6ZylsaVy4Z7q3oUPWnXtM2kE3+pmMUlaQeyD/NW2MTfzHpbF08B+H0lIyLp9tGsdXFqlt5grPs238x1roorsiWmBAHao2OIF2Zyeasoqax5Mu5/MoxbuxJWDRzUcLLGnEPMN/dCA2HPF3VWq4ezQvA90IROkK9y8JL1MbL1W/uUT9bCVnZ+gfRHjrwmcrwD3dD1NCG92uXH+yjTc06pCRoTp1bOULPBzjPzpuey7KGUf8CyZ7Y3kjN6U3chM9WW6wDOfCGP9xhBflSjb+UwnDPVwMvc6K+XgXG7IvRPVKh8H2yv42lZG6Tf1p6I528B+LlKu7mxueCG/l+miOky1usaG5Oy3fSVkfoMOKPpCWHOcTeLMW1dAVjpFh96mTCLaebW70Kk6LzzrjzbB3V1RVtllVWfNKD0o1gO7WvBKdxmR4JXVZEzDOV9wVSYZUio2elBcdTVZsF4R8d6u0f5YXujpRUo8ZqW0me3V2dLdnCnWiTT5w/WeSTO95BrK91XlolKp9WiHukT5TUfvnaTh03Gq0zkKKoHvx9DwofKSsnDc5kT3burzSA0fg94UxcuEiFgii4ecYOD8WjNPwnD8XIVQCscXpDeWMtfMxK0LzKgY9hm2gvmpNGDpDzx8dc8WTeHFdPmlce/laKL/B4Iju/6qA4mfaCdYzPMCqQCYWl6HBPdnC/RgdrexW5MURAVi1UCBW3VaEKsHWomm0yF1H+LDpbMqdrgLA4gzqgcxJ2C2YH7YCgid3CpCWgEbMkAE0rhkxC6CL+Kg38t0QZ9D6dsd9O/7p14bj96rEta0q0s1L+xhJ4T5MU9DQ6MUz6xtNzDVtvFq1aqr1t1PFBSxx90QP3e8ZAUbkh733/b66kRgym8B+GocTdyaBjc6qezGFsACd2KbhLJ4vJ6RSl7PYRThvXUBvE0rAxHASrvgpaOdi3qhrFYViXtecbFnVkfvujN6+bkHFm8Jd1C3j0LmsnacHcZg3UM3zTfTyamzfuk60JXYhrCt07KJD8r/TPJ0UueUirX8XpFWl7BZ3j/MClUIrahel7CG/3lJQFnYEMns7W2aOjs7WN0zJod2CeGDkhJah4+nqDB0OdrUpk4FU5szY2mnutqQXRaTGMHAs40dXHRhqzhfnFeJ8iKqrznotvuT5rKyPCoQ9a1bHWFRf5dwoG9GmUBtT3z67Bu/2e0WHKeRvlUyj0OfNA69B5jPc0CIOqwcvJtsoW9N7J1IoI6N7JNuoXO1yac4xusk4twqrKbfKm25UNJnz5lalc4daogRxpJ3ZLKUFcxKuq4J1mOqzr1Tre5ay8cfcmOyuvDEp3iLAE4DFMrtx3AJVfu081qA8j8KW6aV9aodRdqr1qG1nnoTu1mhzq2LihXwh+QG2OT3i7F8ZCFIq0R1Xl50wgI4w+qx77gUZbGuuTCU4H3ayvl0yfVCe5JlBR4uE/LMxjtOxicBpljT14bV7mRcpx7M11jgCc21yU+oNVd5D11WACqrUL2yorbxIkknmtCFWmU49SeV43FAnslT4l+zBhTYaWF9Zz9YvEe26TiY63jPXxtgK+P9KNkbtUO9a3MA5n5vK/BoljUQksbPsgQltzs7OygaDNcNk7+ObBE9JFtf99taWnBwmrCy0I4edzNlbzwJZ1YNpi9SoL+hCuF539DjS7R1JXdLmAWYQwYo97Eb70wdbzJXx8BvV9Pq0+dVXE6qo1VTzN4Sfw1DzN5tOJN4vgLVAfrK3aDpfXLemUZbh3fryfBsFvWH7oauhTmlpKYqGYjEfRwXEHuziWamHDq8GblNU0M7O5VVuu6AT3eu6OFUXE3vj/7V3dlwrv7W1VeFbonw1HW3pqwLkzaVHiHr20m9tNRkbqhqCgrXQD3dXGqZRscAaBu5WYNVSCfQjAJrZ3d2a4dFYxuJKsufgGmalqMVP5VXegXX3q/lP0LUdXVX2oe5UFmpWSMUd666AHn9gKzZljoUuJhUVBtt4omKyDAZdrZ85dlSpyua4rrC94raCAg3XqHDJwh1BU3Bm5c09LVZG+8riQX4d4dONQsLojKvXwX8KqYpWs92n1gWEZ0J1rW82FGagJ1+y52GWabN5yG2C4shSAXANUFQONgtHGqLZPE3OU9jIusqjI2mnNDag9lXd0WhkxxtbBq+CBg897xE9s+E6Bn1qbkhlSl9b0bBfHLtyC0/m9Py9HT1OqffgCCGxPo5jMl0vrpm1T78GvFX7gp5rhQzg2vLhxptKMsSqJ4y502puOhFuay0qSV5jVUFbm/YEvsnu1gPK+o7NrQDMojAdXZisXoPWyt7co9zPeXjcs44b+9pliYfwJRUThdEJdtojR641OQ2+qOhcPTuVG4fYF5K5dXu5EDpTj5OQOPTcGHOmK0C2guZtVcMSisHHX0pSD0gUod77VMmratQWqGsL/1GRQeOxdYN+VSTalrZnEFSRZUr0t9MZPT07s7l4d2v8dMdsxUfFSssehU+3rFZPt7fC3tBsdR6fyTbjp2GvMNL21mb3qblRKT5B/+06pC46ZejIZNUp9A7+U8S3JlkiQ496eIpLA6oqX1EJSNV3X+wDRodFYc4IkerwZLG0KSAtbz0Bhe0CmBGet2ns25SFuaqFL88oR9JwaFGqdaVzq4AYtwtZF3Y9fbWEaV7n1EGL5zR3UO7dUh168Wy+XNyEI2xfIVEcjhedmW8Uo4P11ur1gZL87UZOEjSetsvyNzmyz8gx7IOZ1eqJM0qrRDPWh6grXvU2nhZj7cjKYsRbbzFGnRgwUhMVTo0dZ8yVZxU2kPo3aW1xpBujrt9db3VVUzIzb9xX/Hry1pqZi1NqaltSdc2FxDjE14hLbhPnYo+fEXMfw5UYOtpNu63yrr7ClgHO3tnsOJzT+orKfDDsTOjUMWbcEH6rzDamOa0xnm3QsiuaCTPgfpq/1v0mdf8nHYJcmakbbLi5s+s+FbpPaoUdjOWnFDc9SnHjjgioEGlGboWdLWdyBWG9bpD3aKMiyY0DG+XZFcoalPtJaIeUiEUrVabpJTHvhNKV415R0q8AKfeaWId2OcvQhcCGcI2xKFnRs3R6mD2XSMed+h3qpyc1agsRXemg7pqCslcDGOUBsHI6rGh2T1NdXHSZTOTGVZfKpDwg0sFHE2GnaPKya9hcdsqaToG03Ld8EFG8YMp/hkbFylmy1Z5jWHkYXPdjavSlAoZX1WNFXUxMx9UCH5kUMw66xFdqLDGr4vW6270fIZCeaunUejrA9rNourITQdv3JF1dc9S3wZa5C7q6WgpfpLp4s+pQQl2dy6PHurYi9ayuB6Yyi4mlSHfLTtWtGQj1WkSysczZQqGDF5vJP9HcdeneZQoB9c0R/1bUj+PCEmtedMzMwAJdxaA1tmbLKUidUX8RDpeTMMXfmRqCM5SLl7hW+Y9yH0St+kWvQ2kPZY6LMreHi2zMBLOrunBOvABG2SkN31BxKjS56whfk1u50cgNY7jk9GuU6rRD3QDdZUreWdm5oRUoUejVFds59W8VDyie1ulKyml5hbdug6+Xwz3L+fjUYa96dQSqirNwEl7J80jmclUfFPFiPnMPYLATR74OLSF5h+/yVJNrrRh4jclIc/1ZkQDMq0S9ogjOic0ZrL3lKtaDta0KHFtDJl1PBdPkRwt4WLxJTPbpFjJZk+TqBsjYBrp+CUQnp60COdWxzIvArIjI2DIiMrZyjMowcQoR3HJe6tLPYMHEWsgzW+mvLtwh1ZPGcx15u9VKVrxWnbHg//PJDDVsPMhyx8WSK/fQ1JTFrFGUFAlfLOU3Gg1ZY1y0VcFgDnDEGlvpjR4QvlyWdaB+DjonTTz9vywfsQNN9138sruwpURRnkPjrmzlyvajvKN1Vx2WUkt+mFLhrjznsTvRUHn9h2QgKksmXJLGxByht/0NRxC5dR+Q0KXuCFr6hxWvZH39MPYt5PpJheoOo19g/iNX3ko7YJNA548aaqMwq+0/aqjNP3ShvjZfkXqloiz9eq7+Fl4Psc6krZg2ijJzXbelAvKTFAJAtCHYFW2NW/aAkS7/4hn0adz2s1l1sUbh7MTxQsNG1UnZZrHgSt4H7pQfIekl1uH6hvnKRx6EaoOtAhl6rBtTgGNAL9+IH/rDLe67/093jCeOipGlZQGGtJbSoVa1nKVPIZX3V/tk+VL6bEwKW06H2g0+Pt0vHpJV+Jkon6eh0OhpkjrepnF9IX+gxD573NwxK54lyaLqbqF8Kni1XrldDLfUzWCZ4zCP05dHw54NzfOSsw/Rfcf5fkjH+WKIlWLB0jgdDx91Sh9P6TifmtksnNhKLdrNoiQ+lfle9j7SH//4ccFusriGOq4s1ZYrX1+svPRcEgPx9dq3QUZaoKdV8K0yx1vdFsM7t82rH3Ybov00OkvB8OeQpcwUdjWI3e2qMCyqTRmp4aK6e0YOOO9HOZhOUF3ZYjwuxu7Gy8oXbf7VT9j8EW4E59Q1cnaXfyuqdvdei7itpuIBTMtdYO2f1e/ulFEJpsbV8+EqkQJgAPl6oLgtonDsJWeeJGkgFS/kBLkvobZ3hNlzyVbyAFlXmZ0S994JMstebjF9wZVvgjidPe7ciuoyrOq5AsgyYW5l93xq3goshe+5ccsMx+/tWBcKLUhtr0Nt1mNH1ZXFAjqgXO2kJNC3tizQ78kW64xsvKpT8Nw/Jc993ZytJck+czooS5daunidrZLboCXnJl+Hb7Qp5NWjlVKiwsFVq4MKMXvf5/tWC6Xyh8F27IfBag/j5qPWO5qrHoAu2i90tmO97mm/6VlfEbUeguyZFzS8EtvvG8ro+k9H3RflXyP82BHHs+vtlgZBFc6Oqvqkcx/RZ3fX+fJCuHN2NnqWI2gHdRg3hlbGCNgegVa7+2DiXUWlK2mr8rlYQXgOS80iQTvUMiteK8xRasleuUKbHT0azjgcdGWX+FOvW/J8yNNu9bnW2dmwM+ysuKvlvAFVmKbxfJEjEfDZ2Q78z/Y9FAJTOamxyKZKL6esiDa+b/hunjNTZDfdWR3Aq0f/7NQ9U3TiftuJe0cA7ypGc59Y3o2t7rPuM0tJF+uhX/yu7teRf6DIqayV9MLKl0rkOb2EYmcMrGWzIjlyHerxQvNlGX1qFHYokm3oNuxWIbjAvke00evudDV0PbOi051Zrc17HrXi5hm4lfcB7FyPbdfVZ34q1w6r6JpZPVZ28BxdlKUJ0lCSN+/TnSuXaHnPu3/owBxzGXxlJyKnZimkm3nEZvF2emmuCy2Zi1g5CtYoJHbZuUcyl6KQsW9HFxIe4D1B/L+ynEWuQ3KWT3b6AnpMy05fYES3l+Co1uWY4nI579Q/KLJhx1Rmu5sV2iK7NXsVbx46IAW+Xrj0Yj9kZTSjCax2rjsuRzuzFbS+WDelZSrgPKsDLqBglHUvREOvxo04YwYll6OVetTt2jmEat6V3jDdk3Y2cfjnAbEeGKyreQZwl9q+uMLlBeeUHdK51+nt9DoV8TqFTlRuoVr3fruue7+9nWbd4yTHBT3OE2u9qYUiD3lIKfkXMFgzhLhs/l4Z/KtwWHqWt/vNbq5ubxupjrYfco+1hM3sPIDN6KeNq64Cl9xqdcBbPtDJOFyErVkifw++W6TL6LvTfn8YnSUp3nJlBIaLRdqgynjhublbnmHogUvzjRBYSFxfngGpDqOqD7+8fluS/gFVTNgs50gy0KCh5TEOdFkL+73pTrtbM2phtyyJksEYRPxAxRF8kfkWeNPGVrN8J4A2z6v4LE+g1F3JbmRu7NJYgq9N5GpgkFIa1MJXT2Y2cOOrFro2q9BVQve1MVaI2HDkt17FlLVb7WbOxVV8mpQjYYKLZPO14s/vbRN1dzbNSO6vNIo6m6Txe3+AVURd7/6xI0uzyPtj7aJuJ4e1aBiRJfTUCMSXdlDPsmR6VpCvFpvv1juJKQ9D2ND9HeuOqHT0udoK9SK3+nfc9azLdwSvNuRWWffmtbqnHGb/9921NXpct42784Clg/dk4PkfZw+neN1h+XHm766tr9NboLS5vDjzhNSPxl488+JF5iVXM28EXHAOn7JFeB61+fFQ/NPHg1FgIZdQFo3Powy7S6MpdOBRSDgelOLJKC7qOi2oRwG9WeAtkrnwMMEPKmrh08H4iugEex99DrA3fGqUYc8PY1GOecCRJ5GHyf4zD3HhJak3D2c0HM2mXYk+iS6aR1G865EoyZzUOu0Tk2bPCuGRGdZMdzHRs/XtoXE5riCmOnFou2JV+zBoslwAnkAhUJpL986BkudFldGUZe6oJquk/rMnxiGmE6Cqt2gcyyb0M+dxVTFOyzEjd8CXeQfZWP3KxXFNqfxtmQeg2pGPpuaQgl8/CD11wQNY6mSl5N1Id7F2HDuO5Ih1Ict74vWAfzeLG9Hqgp3O5pUj5oHIZ/4aRXNPgCG54YwZEjCU5SwZZmDKYNI0D5krRX2kUcjMEHkuvgkYz7GrZDRazmPxaDJsxygl5ih5ITbH8QNQ7GCMUYoppqlE8lSGH7siIhasLl4gfxbBOLsq/oSZM8EzyRLJv5knRuN1YInIzO/NESt4CYzXmoewgARdo9MsUHlN3aE4qu6rrk08XzsaaYFFohgno+UUUNSWfxxOIvodgiycjQ9gUcYNQmhzlwKHWpX/897vvz18varSD+tra7CEGfLoWTQZKCCQTBaRAKHhj+NLH4blw9LRJMyyt7CHB748QPVlWTymj1J2qu9MCYLBD3xkZjhpHpsfCFk1ONeyRuePeVd0OljaEyaUxa6oltUTffNlmUazg301tr4UVK+pBhYp1o/oXGUlHvXKNj6NXO2+XRm2wP4Ctj7oMlHDR6dWawJc1Q/8Odhti8gvAelnmMG9wMIGlaAR7n33aMe1lsHR8H2UovaxsmkRVF6bRhGMwDVACZaO8TGBe6GJWlTjiV4oKEHUy3gyudd42KB6OMyF4juh1Mm30GkJRl7QuwP3ApGbVAPJzxkgUkzydq0iLm9QnE7gGDSfhNBlVwEuqlnAiq8EHrEvARazAXPgQFSGzmqxcOowh1MEHb/Hrz+SfVIKMpsvCHWxURudQQNZxVnDxTjxiTyvJADa3YvOGP0XXF5Sk3iA/yHKFkkqNI4QTTdRl0WOBwxtAeoEcjoHly32m6OO43JWIE2ss163FBO+VU+fKxe8ScbRnv/G7/tv6LcbaL2THFxMOF4P2LxmFaharTJAfwZAf4ZqbjDzDnIg8f7+G9R96hCkANfVxgKc0gKQTuWX1Dfo6ghqeFTF28+yOEM9yXsvFI16ipJjDJtycJT7UE9e35qdCBDDMX1HZXNqdWdgdyO0Plbrjl7910NNeVvOxwA1TfUI7yMOGs3B85s1MLUaj3J6ePz4EW25n0nFRlempytnsBHfp6C6povrhk+3HOluox9w+h+ueh4tfkT/MezYgwkeBXwAK7DRbJOWvP7+t6D9dCvoNduL5CUGGjQ2mgC3d7d2p3CfMj84QlZAEGvA5rA202ixTGfQygO75AMH5HlnaTL1AEIkCbQmsCe0MqNLNKMW8TTyriI5AtpKYMFMQ3QtZ2DVRDPqDBnREJ1CYCgNU2Q9XggfUwy0Rwc5j0K14Nf6WZJeYTaoUTi6iNprzMMYcGySz6OBK+TxJK8GjLTZctrIGzCWmre3gKfeRieQptlv+LlBmBI4Cq9+JrN2YHXAxm5e8WKgqj4fdLc6ezys+hjANzUMf4Jx+h19pNdgqA60MdBwfTQYYDTUGXrm9iwYsLzZf/9a7+M4metdgEVd1QMUQwfHqgPscaAgR3iCTvAGTL42J2KMwaZMCUmtKw1L0E3eCiBwNOIptxoXt7eAiWaTlkgnelqRwdUTf/4FNqZRxLgeXOxdUGnfR1eRXYlAx3+5ekAA4f9FUb4FEBU26aNjkwTh/mRyJETi7S2TMvxN1YW4he/5Rrm91fb07e0jYYZlwHBmlHRd20lyA44Wg8rdvCsgGi0YP3/pIiTwi1Hyl26hT9TqogFyFHSm0CrQMRN3gutNSAigAvlF7BpEU6oKm9x2Hd48qpLw+9i1xA5R1Yjs9hf9FwBge5ZcNZrAjhBwbR8T9DDpRXp989ObT7AQv2JWgAbx2k9Hx+8+7P90+Omvh78HVLO5ezcKF6OLRpSmSUp8FLGQIDmF6azhnxyBdX8QL65tGXbqHSTLydibJUwElgoEyGMPM18JEtyt7wc8EDFSAnKSAGc+4mLk268W0VRA+/rdwb4J878dvXvbRm/R7Dw+u27wFP7QORB4bvDzTXAWL15E2WegjXIpYBC3Ijqg4P+2hI2xP4unFLn5Eh2KDdGBaw+rresq1MUbhxZV8U65z42epPdq4LP7iirYQpn2Vb736eddk/mCEuwvYNlIsE8ioSC/ACSeA2YHZ+EkA2NWfvv3QSf/8bv+4z2fv78ag/SYTBTC4+yFyBG2TwnjovFxkqN+zZMZxH6FKVv+msHAR4e5//ixVY30oNdAGG3pCGz4dsY8v4nNhOtI1tJ70Yy2cEYT0KDSVRbs55Hwqb2bi9+yp5cq79k+nRBjoa793N6WIoBErzyaIrNFnCop/6fwiaJSIMfzJvEwDUHtAB0jFP2xj5Xmgd3hbOPZEg+ZvHC0kPf22GOWeWOYqncRzsbobZ2hG/YCbCPaEnQOJW4kTAH4rC38UuF4fIhhFa9JA4rShi+iLRAs2GlyD0VtNuJADHdAKuiIhdmqnWRSGAbP6B9zQorac/n37r3kiEau6HDDsn9vKZavV/hdVfi9JaXGLpKb0JXxeVRBlsgjjyi/mPIkEltkFKEey8AehHOYZ9TQoJd87wY4KXxOKUZFyFUEGDdkrp+XYnuaoMtNYfuRgcfbW21AWIAiPvMFEPZI+IW0MLfOwzjmHGb0pak3RNWrRO3RG/6sNMeC+sIMMF+efM1AoxKgNcv0G7Px73nj37nxsZT9AreS+c/i7OK9rDsowWSOJyTpx4+LmAT0IpN7/NhEuVI97YKqtXCwW/duYLa6kjQRXQa7v6tFW8u5H1j40X1Lpe1gj4+Arzja1jgt+PGX4+N3b72fD1+/P/xwVP/YYBp+lk6NBl0UC/g6BxiNGdnG6KtgwcwNhqtsbW+oWdfQC33RTWgahr4WUQFUOPosN6Zzg+PXDJUOMHXDc1If+DMSH/J1JDueg5LQHpOIN9SVeFDLgU7CyWsEJxvMoivvtyj8/CacN2xHA1UZLCSNL9rxbDRZAldv+EekcHjHCfzf3Jec2T/2dyuq/kgHSXntHx213yQwPLBhNJPfw9957TcfHNV/Yqma1/rJUUmKT1AJZ8u86gtHVfQ6eWDKeK/oDp0PRq8xF3Tw6MWyr58dfR1+gT04jsaV/YF6+9nZ46HsEbWYN+iJPJCHU7LKE70KQe6u13IAtw+apcdLk4+576j4HqN1kmXmvcdTV1X1vaPqW6B2q9pbF0GAXur9eA2rzPSa1/5QURsNoeq1+0UjxF9KyKC6hyfe0TyKxnmlJ45KLbsSoVdstcVJ5/T21t8z7GZQM96AVsb8hjbVW9CNBsPB82EbLIL0mjlvAoygn42SeeQ9NxMIA6NZ8n3WwDNqUBJ5KkDKGqoRw/l8cv0m38SZNFPkuYExLJBfw29Lptc+S9JDUAsbQ+ZGwtehwHbPpjFU3MjkMO2LMIPCpvUVj8SHgepV55TUkTbqwGp6jk2pkrP5QGNezNup7lA49iUbJqlOa3s9j5IzYHmpkAggbn0liH2yMfNCa6Q0krsNFfs9oIU+E43DdfgvXwn3QriRVopjiTdSC/4YpDlYV99ieQqjq1WC/V+O33lHBx/evb5HGAGKVmSJzBHVGmFw3itUUi7DCb3YwOXH8TQix4D1SWpY+efDGV0KVVqZ7qbxC9VACcJ6FpKxGq6zA8WySDNowQIEJR86J2vSt90XlL3hG8wUvTeyuvRgsBfix2tQ5/PqxCx/yH+/kMH+BFlw9Kqps0qs92PyZZWyJapZ5xnD5Itv9ISoqdNVjsK8Lz5gJAaLJrXZMWtGqw77VU2rb41r75pHIfuqb4HTvAt9C/1dk97e9zcWstUhRrd593dGrtV7Q5+3fnijhisc9FLP9U6dii2s+avz2oV2WKtXLzmsdVVdoUs7VWm3Jm1hcfDiqHy/sgZgUzn24sA0buXCVm9aG1EZ8c51KU68QLm0+RfJ+fkk3/xBcVhjhDLcacRnsrFHhU81eJoLCO+BwK9mVPdCtiBxyZJ+SpPlfCV5G7WLbKOFN1Xm+s4W2ya3OUlXLWJZscZBq1uOV1XLD1pdJjl9lxEqYWUNCYCaZKGSQ1LURl6geOQ0RAsix6UayZgv6d5VM6434W7pZOwZO5DyjefbcE1jAEu3J8fu55A2y0G16EmE7Mg+Aq2PXIgjH6hFrHnN1YQ6jjjIVmf1+hpKw6e4jMwwlTevvWVzxlZ7q/kv56alNCqjicsm+qR6ok+qiPVfNxdtaQXNOBYwcMxV059EQ8mMA5MWg3yIet64o1fHh97b/V9f/bR//Ord2/rqNyd6i/8ZjY9B9KNb9YgO/hogrPd0deD2Fn5T7nP669wRVSqtYWyIlguY4/5aE3Y/vTfbWP+YPVk/D3wP7CtoOW1g0MdrDD8/ADQ1DF/v+CheKDfhTfQFNu3g5DSQp0H4dyYsN/pxkUZn7yluY0amwJ3uQYy+DKgH2CLzxpfB8y/muLlzfJQM5Ajlddc8MA4bgh1EE4yaV6CQaYAHC/AfrRrXUgyjYHhC+yY1lZbmYmCuS0OY0mRcRl9yn8gC0D1K2lkyjRBazVvypSndJB5a3bKxhqjHj0G5neLZBjpXwhMsOsWzN60OUECGo1vrjTVwpX1fwu1pY+HPuzXxr/z05E4d/o/C2TjGPZkNvv9eDR2INKonsPeiwXf867vTgF4COqFwRffHbDmcxovvTn1rdRjt+WAEqoXAIp4NtBHQq3vUlqDYYemaUOfmmlCHoko+TBt3BHQ1eP5NVuz2VljLOL4YjL9o5iBKSRhb24dDdeQylLMQxjV9HUrI9toabM3cfYJfBsM2/uf2dlgKn3Ch4AeeGFrff/IfP36EP9rEo7Pf4sVFw/9HeBly6ENfEiJGEiAbbYPIjc9n1A1vHekn5CNLTxAknh2A5t3QnPZcI0cFVUAPKzpYNScSnU2YvKpBhwjIa/on/gya+AH9x5ujb1b8zZFj8tf/+o//Q/75n/8T/oLfnmj5n/+T/zoNGIfEmETHrh6pnuJF/ROcNaxECoTzHdaDHRLQtzY2fhtetv6xnM5bLR6urMQL7TL8r9EqPMkFwA9iLC8+VaUkDfQC+E7AanTbX2/s9U/2Hp9i74Pbj+s0ivjvx/VbbNtcj6UnTB6w7BUJtTFs9gVhWosoPer3XMi5aIZXJqRPXqBf/VaLqr78r//4H/rP//zvtLj/w9N6+8//7ll9F9Z61YBVa451y9acBistKVtzrZW15hIu57obhQ9Ye2z/tWsvzzzwVOMea5/hIcjwGsYURyb2ArkraCvim4iy6zPCfIUrZ/npV00dD3AeOG0UP6VTzgtXTxfrlk1VlZ1qfu6CkKlm1atV5Dfvjo69D4cHh2+Pvff4d20dGVt+4paf9g9Qv8YwOTTm8MyUj0zxxHSfCSC/FoN7h67mv0yTqTAQByjGhRwF5UBMJI+vRZV7IHRw0/lIwltozmzBrP/t4/jJ9+ss8rGmUi94WP6Wx/6iALY0AxTWhuyVp/QgygckcOlPUN55UzZgxCbsVtiV3zdv1Z6lz+uxtjTUbE/AQT9Ouqe3t/xX75RCio2DutdhtjgmplZkz7PwcuBWnxs5iyJnMUwD6HFlXeKmzb02JagG5KmSmh1IH8YjgKxpqFBKx12mKXn4Zp8HUKkSklZL1Aa+q1kj/I2w4SSlhjYGgy3Q3VBaEF6DxfQNVasIy3Z7e3LapPXp5uOjOHiFarYT/n9kBPq/QSU+eL69LUVaoa4ejoQT4mEE9GrcPfRpQL/55pjATMHea7fbBZDoAG8SG3j1lBp6qrrgXBnReEB9kZkXDp43brB+343msBks00k/JNX1rtkEdXwCYovNQ2zyvPP48Zc21ClM7DUBLMcEU3i8BEu4MQ2+AHkrtw38pH6aQSfvYQL7gdY+r6YhK9AHCDRSkYQpm9vUiWGiAGkOE9kWaiqDwUC13MMpCbaAXeIEc3VePq/upA46N08TkW+LaA5an+KWM/V+o1xsvvLd9/BulV0hwX78WP6lRRj8GZv8WdoShKboyvvlw2vVLPdmcN3180Awa4W2ZqC2H1kf9G8yOSIQZNSz8E+r3s0GZK4gexe7FTbrx/W979djZvRLtaubzfzvQf6n5nGxOgh8/uA/UdDSYAiYNuLH9a8dUutBjLnuHHNlZ9ADdOBjRKAJ+K5coWWOXwp3Z3q/0bZEINvgNr4z7lXwCQZJneOEo6RMyZMZh7XGR/0COn8BMhA8Q2OG1pUtrQSjAPOICxFcrna7HGTPiDEHbhgYHVQUWyMXatI6XMH2T65E0XHSoOQWDEsgE2b2/WyaJIsLn2Lb7jBKUTlI+bYV2P2jz154hk8PcBJ0CkiOgMeMM+8Co/4vwrEXetMEQcH45oiCtER88zk+SYKpX/C+VLTAMyX4IXAQPO0QrMWC7jaV3BmXeDGA2lTMBmF2PRuJNUQGyKr14Kc3n86lJ9mt5AXINiVL5Va3tzI6gH6id4JTm/hG8KmoLU4HxvuA8PxGScsufN7tdeB/xHd0//YKqDw1onAliX4pfQTGpmUizuy+/RZQbe6RYGOrUxwfKOEnzNfy79HsZZImfL0OVprjSylZE6r6LdL7QWrEfAa8Dvt0HCEPhcUPMWW3h3zxPUi3OIvwnlMyuYwGzzWYxLeg2wWc0aHmVy2ojjVcTwTQL1xZ4mekBwVVVWrjXA5yhf7blkznufitMSRVR0rUGktzQ9D15YoGinT6Ni3dcYSW5QjTRiws3D0ow0UNDWMLpsuZtfvExjMjfRq5piMWT80Qsa/NL982d8xu8AYlEFWKRmw0CpcyOw0ms8g8oi75ivw0vJaUFq3zJXzFcdq1Jh6qkBmkGMOebjTvva9CYOhgbeQXolD7Ioj0aEsFfoLpwmJ2/rR9e+E8cQGFL8lz+qRsmV7CHsQbqmcwKLNWMXFC1Rgt7hJ0mczXzUt5z9U1ul+92f/p0Dt49/b4w7vXtaLEkT2zaACNnj0TZnClDO6lsN0BCRtlUNMvbePSb/sAmB5d5T74wQ4+N0DX2YkvLjD5gU85xdi9ceLTVUL4iEmj5DeV68f6zsITPtIdMq2yKqArKKIgT4sFBcLJgo6QUxWD2DiZB5ensId4NsW711Ac+Co9kN80tyOdvX8N0uTpfRneNJxJdOioUbM2UKBNGyar5jo3Z8lD5xM1p8bnujw1eVaYX2O3iEifIMjJyYTDvrWr7VaDUrJpiSt7fDfAauROW2Tx2/KRCrjWB1sxFl2423V07072AEDt+Yfoju0rbEgy2XPEx/edYfWGNg0mmN0TX5Xlw3x3GUKMp4Dx9Lw9HL5iwlIEAV9Z89YXTXbw+PEjeyGLLAK74KVCg8OxHWQFdj0WiYoklZYkA2iWA7zFNZ2+dTFVikNrGYxABxcqg3I56cJs41EBH2ZwFWbrcI9u37UoH1lbNUbwwMZ4zeUrx7u1ttqGxKzgrlQTOb+h7WXwPtPOzjuwOInqoykNR3OyikTVCaeBzaot9bO5pXg+e4ULLP3CKnxD6mvW9Ih/uJ9sluEUizSU8eGrwqCMylYkFJX5dh2TqxVj1onN9a2EcHPtZM9B8OZVmoqNpnQ8/agQ9Lxyvc3oulxx0/blTBwlO+DM7/HUgVGeSVfCp7qsBVuqnZI54CtcIKoDpn7yVgmq3XstiMdCGa+Ali4w1YFUU+y/VlHXr65CHXx09eB6NInITMgGJ1ud4OlWAGpj0O1tUeKALubB6XROd3PfVDxf4Cuv+GwrzwljnXZ1ZfjIqMSpfChIi+fqKOXrt8LVTlWbt7cIB4DQ62j+51GWidRAjm7W0QhQ4e49bHWSV3vHuS6D0UU4Owfb41x82GuLLJgB1z0AhmYX5XrvXCqpuEDkHp+79V/OPZQ/vSmzEIkJqEuZTozmV32YgGjAoSMaXj2e2/f8Jw6UPPH/TJqeaJuVBcgF/gGhxXjHF+H2MLv2rjz2oV/lI6lJ2SlIfEcDP3B8/IYJPZwzKUvjwXLiyLEW1vl03dx2arXMhHbys5VXzP1Oq1b/gQvHSaC2On9Gj1cPzUEdNL7IdYBMBstHyAowhCNZnl9go8B7ugX/QjMS/t2jv+lzl76jo5T61Lp8AG0OV9zcML3cKKcGDubFJ0aCy9B/nrvIa2/P0fYE+ZtXyrsaM3FgXbFf58tMblb9prXwFNzturiuoK9y0iNd19RDRITumrwZBeZ6UcuAj6Y4D9YcMhQ+mmJqTb/wnTo0gTXvQZf1YCC5hnb7wSP7y67lu/LtCn5gf2F1/av0tYrbiZoa7e01yq54NrG433gQfpoCgHtp08C9mvaJUeK6WmJeza8y54zDlo77nOXOHpSdrZXjinv+tYe2ElLouYxWwTQ1vIIOqAr5BIKCZ7iemfLi3W9vX7/bf+G9OXz7S30zRU8YtPJmUSFFUX5lTl4Fp8xEu3bvP/NjfnUHENXtMSbyUcDSAerlR3Y1su70GRkZykY7wNeW7zsaNTJH67DqwNnKTQzImxMOiANXx80CrMdJgo/91UW9qF5E/YILisj4MRx9rp9ht9DIRAV+xy2qJTqXkkrlobpfTl9nu+L08moq87q7paU/lVQy1A5VReVaVXYk5d+U1FZ7Ts525qAytWfuNVF3MaLRInd4rR7MamGlXaVC9M/4WjRlFIpkPSDfa4/jamYOdkBv0agqRVJ8SRFH5TuSWupkyA0c1EDfYYCTEx/vMwU+eqB4l54GJz479gNfYBc/0Ysf8OlX/C9/Oo/P4MNPr17CT/2ggrRBzi1xquvyyZxO+MrA52JSmPlPvmjEluyu/FZM6WOhx7i4y40sX4GofgTYHl2UgkN3S3Rkcv0iMjP67hcq8k4qK6XYlotkgi8Y+PyNHujI2u12sXaFOaK3xXxw+Y7Nc85NKfFOoVfUaUfJdD6JFgBpcnbmO5A0oXSg9+aAZsMS8SMrafsXFBJZnNXfw8VW1j7G5Hiqhu9uIZ8QFwntbEygGcFsuxQicflNw0LeyEE4UCifvPB3HcPVS3NQaGFO/fhiOR3OwnhCpqFznKNJXPWQRnEnqDaCyFO0iH1nhWk8G+DBaElp+GXgb/ZKSsEwnQ/8slLmDiLuTsl3OVus6Aa5Yi9ZuGq6kEVmUjkTWy4cyKI2JQRA0/DdJGOpR2qFg+K0gsJ4OcfjPJMvlAp0Pw2jonVxSlxZ6RhVbS1No7KqTtCchRO1qPc1RqlYbdGRkZ0TOSX6ZvDjGXzB5LQi8+YKVAjvzpvkMnJ0Gc/cnWo6sVRNlcuhqEyCZe9UyMjf4NCZgjVLOGofWAYEa7bKFKw5NRyjpc7agzUX09ar5wQNXytQuFaU0e/T5BymldVV72X9ImHORYnvqOxS+UT8IqyarN52KGTAKpZphC60uhBqTRx6GRfqQOr17/GIj2z+UxqP64KGdYswncNXnUzJOi7QqDDStGUX5Kx9kfjWqTKfnfYVAXEQQ25o1Ea2aiFfmFKGfL6PfGd9E9d4GRnQDPrxJDkvGaGC07x06GTnMnVi3c6myTjEzlA78es+G1PsumkGUr1wCU7pg3dKVfPwqEww43nSTofOtkC+y7whDxHhRelrbFhnM5l21iDtsjMjIHJ8d1XGKpV32LxHjwtsrSKdGGVa0nnnID902ts7zQDQ1tvZbqohC4c7zsYlgGuZi+9AgJUueaOp7XFtiYrHBKwOBuVdudUux3kDHaSs6MmI8nphSKA4Pyxa6YRa87y/f38jq2Hi+6w9iWbni4s7cbD1n/+7l1eQIq6NKtqdslPwtdsSMZhbD4+cnWDEP3/+sJzNAEa9KyImdyZCQZxaNA3+FCc0+LB1IYETXbvNpGVFt3AfPaKq1kUaodfvtSluPxpDTT25vLqT93uyPF4OI7L8X421k2U8MufNLlJxyoza6vRIvzwjtjk3EDcYg+KdFxG2hCHD0LqNf9B1ECMDR3455G9XV1cf2+uBz0E8GDiKrF4lEMB+BgMfbxUs20NgnFCK/aprJtkcRGcDb5fIG10/guSKwlmTc4n6KmrM7m4IKn0y9W9v8WsbWK5ISNDWS5tcrDVqzcDoTj7HK1qb1cRlJAE8OxXeh2k45VyRPl1ZbDSMmYnbfn/7iBer6RLGbXaRpIvsFrWG28smFJz8bX3vT6dPzOt/vhZBpc86bl8vMJiqBG5VlgPrBOjj+mUMEH26iobzW/z3tLmHoOy3/mvY+men9exT6/RmO7gD+CywRJiWPO5b/5vdpte5kzdh43FzLx73OW8ms0BFpSKXJd5ZkUk2klmMr08IWueIaX5tjt8Ayh/7wTeQKXu/qoyXCOlJ1ZTvutBzq1nePkwjfvZURl7jUZX3TqT8ZP6Tu7HQOIgzflcVeRfsDlAV8C44xrdBB2HmLWfZci5+XgH6ARh+yVqA1Mrm0Sg+i0d4DpnB9irZzbOzZIDzycOA4Yd5WVBeZUQgqW770znyb4zLp05ub+lrlNfVMruc5HcuQQAo3gFD0Z+PHz/SEpyoK3gGq2g2tSp07msW794JroMBupiTFSE9SpYpsAeCuqln78eKZqUD1XuDZq8YLfSnt8QnRuSLuwtMmp6ceULl4mSgMDw/YGveQuQXQpt6Wl28DsxVi3lc9qigz8XqZrIqFnwNu2jiiPiHyKZCf7oSqognYPIMNgqhjkQ2IkfXeFDg/A1VU0IRyzT4N/GYbsf6F4vFPOuvrwNX1tng+hVdBL8c+E+i2SgZR798eHWQTOfJDNV26OZuV7u2V8hDE2cCElo2lN6Cah89clA0L2PBfMBmx+hz4KZEtJ/j2Zg4Gzm89xpx9lN8Rl5vehuHOtpDF7ff90VUa99omEbj8/gs80WlIqCyD8krCErojf+764DxABB8nqTX94cTHfJ9UacUTqqEEuFjG/683MMb4N/fnoAUaMqLntYmwo723Lt+D7Y95xOSo18a8zJUO3F8YcT3nMkjDcOFLzKM0dmE4h+kvdjGgvBkywZmUjEMJjFSi321wsVXwICI3vC+HQj4AcMI6+0t6Vl47xi09TbtYSK5gaiY8wAW4bKbRwQLSHCjPdfBDFI8NcUfqTYzFKx/IYKyGxpkjx8bI6hwmhJF2ry9FX0BfRLQzE8hYrxLdHWAT9XY7xVY6eMORTvR5BfQ/lZoi+opuIFLPdTUPOAuHxsnH7/zT/du+T8fm99jIjmVhAE6qaWHQj2H2ok9nBD76uN1FWJjfP9niP/FJen7p/kSkGKTJniAMmnq43JKDuoANpZQRozajx+vf2zDrpvON29R+7mdJpe30034/43ljmM7khqMcBrDCFYpC8u0HCX3iVsIeSXWx7oC1KCfLvEGm53u4yzCc3QN4e3IV29+8osLeSkCW8XtIQ5iPEpHAX8whVOWjvyms4Qu7q8olhnTq+pMwn9er+qHUgOUFwtuWl6BDP2VFdCi1RNQAFCwwwclaIEiXyHdjRpRRaZl4C/NG8lVU9DY+Zs0cAIfDZo9ubP4K2VjxO+70Ae1avIStkHDvIjPFuLjrqE+UBVUHbiuHDVPejeo4Ahih+OAeQOlcqovu0ob8P1dg5Axd77oTuEFBhxrhIy/XHSsEyyNP1Y0PTBpumTHUBPtzqocH0jen4M9FKWCV7Rcv4gU5Rfu0PrpqEEEGtikZH/QG+Yf7abGj0ITvboAWPsywtBs44deSqRaNikZTqBtqCDf44G1nwNr7+KmyWlPoRzpL8e/prrWJENafGNvqd6aUiLkXYGhkjNt4tXAs5l5u5m2RtsO4iZl10GBv756cfjOf+BkeM1ub4szk7TpmFgZcHjDOplG0uhdXMA2yNCA9Q6OjuiJ23PyZMqDEtxtWBFW5S/x9Py5JxY/a1uiOG+KFgYaAQDh+Ag9qby72nkN2oHS8NdzUuVVpFNB0w8a7R/2mlJH4HRU98MmZ61q676QGjhThqKbbYn+MV3PAV/wRV14JP8MQH9MrvZn13w5lx+iyDmaqreKrekp1Qcl3DLvTehOXF1Oi3/luZKAnIXSnw1Uy4L2jDnESPk/YWI7DfiXxk7MTwzUqU8eHmOPUy2kJH1oKWVYoSybGTUl4aKrmtwIRYokovSzuH+4akpAyya8gfqi+Kz9jX+TY/aHwcfvRMuPmN3OLKHaju+MLipwoIfVNHz+RZtGAT0u6cWXvMuxw1cwczLUHQJ1kQUsW8OH+UvyeO2TZPP5RF0zjb/dHN0bVDfAlXZc4hjT9pmc0EC4wBy7c08U9Q13Gj0LPhb+tMhkQWx2C7fapxSssEW4154r/iRLRtfDKB2nyfwF+xnNOur5ob1Sa45cx7Jas69MKQauqTIQ4y8ucTgjVihMqvtcV3U6JmxSUy8i7ekZhYFs/OaeLOrndQxqVDU1O6mSWm5vy/iJBn5ZFblMwKaaVYvGnmjO17FMhxgOIqONwCxlLzFepkIk4IlZNEaijcfecraAOuFMbIc0yuZQJUInMXYWjhZL4SAeRfGlcD97lO3oIk1meC1VpMpJvWEE29ujA58MRHSC/DL1pgAs7kbqj3Oq4GWjZDahLCEzVLSi6XzBD9F+nsFm8Q5evNVmEM3G9J5km7rYn1yF16QTzDGWghKNEFFzQr6I14BHYmiVc0meiwshIOaI17bHeRCNuCVIQF6EGaANs5uQRQ9Wy1wG8MjFy+FsmwIS1xNUd1kvcLm3A219T+UREZsbZWaGwa2pEiZ+z0esJ8rY1FglycgtLycgPCHs9S4wq6sUIwNSuUsGfns4JJ7wGxcEbVDxMtTjOUgH54LRHq7vQZuwFI96V4CkVnyGb2m3MPzCHm5geLJha1pgCJ4jvmpsQGHHpTnJ+gFGQ0gNzYEoqWgzELqt9/LD/ptDZjuUTQjAZzTKfGWYNSj6AqKY4rni1AsnqApft1BOADXiTSfYOyyrgda4oywZxUBxYuOrndX2DtIky+QQ4WgEKMVTJEowk+fjGabJVRaJvpC8s/Asgl0Yn4OyCdUugC/sIr3nWw86yXdPknpnEbLLcVt7hEB4BXCNXiQjuSJ8NP5CRI/IfIOylvEUAX2k7TCQ5fZp8sN0v11tEKoghW/Zrsghyd9C0Buq5de+6YPggggVu2QiWONkLgI6QBlLzvvEeD9+dxpQGSUqBOXtKsa81arQnAzWlHOptDUkPHtyQW5vtW+mGSdqCDvOY8JW48ipa5927TWsnvq/SNk1MUX405bdJaZz2POZ6+3k1PVvu67HJ5RdK9PT5SxNWawkifH9dlipDFk35Qrj3Q67DLYgfAln1Bdw8xHIvnC2oJqY3Y4PCQV/anvvUIjqkjCeUo1FpI1Nfc0wWGiYpBdJMg5IFcDqeAIM8OAu8hpXF/HoAvCGF6+FKg7qAck+5EgXyQIMJSXk5BwGJ7zj5c1VgdwjLg64EG+wOgvmYaqnj6zsxKpb7NO0ZASA9HqKgFU+pvGoIQtdBq/MSrZbU1qIvgLx3/zYldTE29t1sfa3RKS3wpOSr88tTU/6dsRRhexMhUzywxqrpBGlnoT54KOkAwfadrnKOJovLgaY9RgWfRI1ZJPHj6nkL1uaqGRDcCCr/DGGrNza9s7mjV34yjikz6tEg8v0M46oeX5NTZbxcqtKthd3r4SP5CfY/VLfiHHIXbqQxFl0XXKV4JKLI8nDaGW6XjQGZhjfmPK6sXKRv84ApzMKxV5lkBzgtVvf+sYL/hWaa079ai72BmDqf/JEWUz7oNZcSc1sFKYpq0tSJcNomEmMLFDoXWBRYZxMyKfG3hxDpSI8Wnap5sweA8GyT+04MG2jsRUzKHhYEfd0zuTwvhaS61tqmX42yf07jic1qD9H1wR0fuCQu931AwLp8ZcOd3bgnxp6nSL2Sh3FGXIGYGhqSL5r7HeL3GLYcMFgrNNPLFhhOSdCgpJRjCZom26Og66fK72BXGjOimG6pLE7ZVGbMVTRFzq+BbWaLMRrBBMF7TDyppjW5DPYuoBpAQHfx9NeEXcFDeVuIvMI1B34JISbvjHybV52DC7Pp6H89hYrYbjBMFku+sNJOPvsq4/GU0h57+X05j4Lr3OE/UicExoH4nxKLUooVEt93TUpQEcOPaatDvBqneDtingrK1KFTGYa6sTnoyXaeMXDJu3kqvTcKfCTGadEyS+34hHR4DmO7D4+Yul/54iaqwigEVZ7eXSZwUEzTHTMSBPhbfYHzdbWnuCqqnUiZirquexlcTLF34uRM8y4TliO6BF0b40DU6S1yW8ljoE/xh8hJqSPLMP1CBlGgcyZLD+4hSx1LuQs/52LWtZu8j89DTOBWg0XhlDMvTKMDSGQyMUVgoY8O5+gX49cDKTvS/8dMiqKKgzohC5eCP8B5l/HicbMAPMGF8AWKXAUmIiXIRNETVuzJBKRRj0il55pTwivmYGnEqvAqFNuYdzPLrE0xaIRIZxsgpOJj3vFl+l+wKcEZ5/T9ndyaVCbRd9se5SuOz4mxkflf2+j8d+UBCXGM99UUEAYBGXIYn7WRBoVxS32B8CsxDc/g6Lpemp3YAGpc0qMr+WpNZ2L8DBj8/T/FuulKyeK3QoNBd3URuIU8hBmmNEz1Nxxi4tQ93hzJLnQUz2pp2J/DeXRl/5wUDxmIb5LLJzfrOA12UPOch1df5Nkdh5JP18WYF9StGQBdiLc41kOlXJOAPxt9cDqZPJCXc1j44UOMwKhW+XHz+LDXjvOwKae0c2SXBKjtSpCvTDiT/M4I3LwwkIu2OktGdmf3t3tLdYbDPKOdPUo7x1qWXZR+b11eQTEcVQitn7gR/Ar9fOCcTRKuITOTLSScLLIr5Ksj8azj22irI8w1Md1wm6GlxSUhtRsckMguAhATt8nIFYpA3RLftK6Twj3HBArLa42UMAyBaaJl9HwSSEHrh4/1hAyQJQ0ZS0RMEmX/6CGPA290welhHxq1EJX5lJqLUGESfQraGX6iMePXdCvAks8IwJU0nAcwHJYM6d3o+Or3DRhMWbUa+NBVQP7ara1lIaD5zKf4TgaLs8rExrKfpUVOUmSz8u5zGG4J/WO21vOaWjEzOoTIKWJ91I8G0df1E5yH31K5yUWxuMnfns638w3kQijH1REumPXoprszAw49xr+ExmOjyM0fT0SceCKMS9dkL4jPLwdyec0oDs9fAkRgdoJ/oEuOTQnsYqMqRHRpHJNWq+MM2UsNi4G2LH8DNET3/OfNAjTT7r27bUX5lXjv0bXdQ72H4R0ecOrryO74swbNg0vuWwvCqC9MANluf1GdtlZfI758ySZDZMvryjK6ifxgy4MjPUVw45UVQmG+ABgqCJehbrXe77GyoXikltBGOBduAuEHwUfefjVnpLbQ5W3nZrW3aCy5ZB9VzA4wzNiOJrs15/1fJuPH9N/HlnOAD0omDoxniO/j8tJ7DmdFHF+0D8pcfgcF5AIWvhsQz/RL/tp9n69fhgOI0JnVROb5TLHNd+CAsMD+bvFBTJ5C8UITUxBEUjH7Ge1MhRkbRCJaQyE1Dyl5wIbJ5+j60AkbMA0V/RyKjrn6MYtoqAvwBeV2jM+InijfEt+M2A84xU9uzZ/hfpK58SSaCwaoVoJzNRuJT7TSQTXA4MOqH5aqCi+5zX5Zgi+tSOu9suqqqCpv16F69tstjNQcKJGqyeegtLvqcuUjZ9e7r96/cuHw6NPR8fvPuz/dEiv4QhkN1Xo5NelIBbrnOdXkLk0yjIQ435CwnmZpBZxDBra0uqXlYRmNDCvkdPGZJHiFDe8y4EroMdUBFhxRzRXiWXqQRRocUv5F2YzovpeW3qP9kwt2ipHE0IdxxW1d2P03dL7d+alITG1FyLZq3mfS+6vFXto15kDpKAnNkvqmelm5aDCgN0Tr/aodLMa3mQd/UX6esk7PVmxPG1Li6966nX1HAR/f0kbOM9D5jW+v7Hgumv+nY4/HHPW03qI7gks1UOege9MEZ/OoTQBkCZXq+eLtUon20KKoakqVyfpxivTlUEDUdVAjs4kQZ/7X//xv4FOZ/JCBZOOCdGX8ltbjLDgYSmFL5TuEHWjdmD1pRWLV+D8TyxztRJ8cx3oLpmj1oAR4rrZJ1vr+YboLjgHBCpOT48/cAN7vnTxVzljjLfTshpLKmqWL6uooK8syx26dVvONBtFmmtqfQBjSa9rpxxj5UM2KOR0t0rNvKBQUKyTJ+fIJ1PsiDJ45RX2uDd+00HuSOAqMvfoouAQWmAcIh5oRtyIUgUMozP8QCNxcl9r3NJM7EKV9ryIvGkYrBWdhcvJAvgiPoGQzDHvTMgPKDYE+VLPzGkkcPraaAMLMtKX6Ty5zxrJ2o4Fyov01fkpobRtmAfarFW6PqrGt0WSYBQ8UPM8OU4QKKBquk6tFRVRJM+L7oMos40DXXaFAoMwk0U4G5Xi0Kr3R2IS2Z4ElSAtojQwwTEwLLmTSC+m0WogCcHZ3GaSoh8uXCVLoTH7fkWahG9yR5ycEfItc+NSt1IeyTGk+TKRvxqa5Ql1cqrdGV+Ei2U2cOXy0aBqcTVf61u8orGqoeJxWlPBOvgMs6DQYSBAhdLblJceyBolsFgg89/q4roYZFcrcugGez4aEocv+gXNoJ+nhoGBeLaPHz8amhuj6Xg0Q3XNgqOvrC2/kAmJDZaCrZB7+YSdoWnDDJ30djidiC4Dzzw+ZmfE4AFJGVQ/5LTO+yFtQyb10MYQuUf4R3+VKwXNnjx+5Lndbx4R4oCF3VJGfQ3G5r3ccLa/i1FgeTPLnWB9DTah6A3EShFI6ohEWtYC8+7ChpjensqEos6nxuvO5Ceigbx+o2J8BhX7SkQMoEGpvGuFvZlxkE6AG064JYhW14R3wu09YX91sCbdEviXQAv9Kd0JYmVUYhO/r1Zgzxeo9vuK5PHmkeZxwK5yf4PuVCAuXOK0aRQTWJi2qJnFgjIi2fvVitaphWio9PhxAb/jCA8+OA4KcVwF9EqoDdeEQ4UTj5fjOopXb4pG98DJnoXXQRMykudVKPO6A0TycOUsv8mfMD5GLVfErYi0WPkBZXgJPSDn5YfRIvWoFb3g5ZWr0fQiPCjeoGrEM8eLx8Kao+zYRZ6eP3FkJfR2Ppr0QajlnHbd9AfKg4sBv0cu0ftuxul9FIk4KS0vrc43K5tFY5JrYkiXV8wpgHjXUmbJafil0QlM5xRt53dnQhznnrAVQLHhw/KIAuLKnK01B24+8dveURR5tgukra52o7+PwKt0+DFgcijDt3cWU4zfja4EGC6vG5ss+FlPB1XwwwJ3cleur3v8NgPF5vA2j5SHEWx6NMHxEW2g8zBj028RDj1og49w47m7IH3sStyobwBWRQWVWo7et2vzZSTt0zosO+wnzpeZAc+K5tCpPMdHxmARBYqjoxEo46ZzDqMu+HOR5dF3ebSUVxwMUJe+jFy1c9lTXmegunKJKNo3DVeO02rf8cmpfXqTAQnja1ug09JRdbQgs8PRzcG794efjg6PjtSz7BJCvc8aUia/5WZV+zlGF8D1m2hxkYwHU/6P9gyGvDN8wfVOuMYpox5tw+RMVcLTnbPljB8Eub2Vn9ufPmWjaahjmqOstLAM/RYe0LropAGMLkzP9YQZsBJg5KlLhG1K2tVAKg6oJu5QsBqW0Zt4lCZgxXxuVNGcfuuWuxbncwKUctgln7YQMxANCeur8N3w8VjwCN+URsGxurpwOasWRfN4nszpjWo/WDHtYtOLMLuQaW7v3Ri3PsYzrGyq1AbguUoMERuW+980amPgiOnPx29ei+CWQsJatS+1Qu5vlEywzk98SZe+NWTw4ntY7Si9jLwI0+rnWoGfqViohN7kS40E+S1KkC9Nf3vE/BFpqbixGqufbAzsD8ZRx55d2ifFh26KJZgoVBgCt7eO75aBVVJJXv6W1u6detH6kSvlsH6RBa9VX9dw3FK9otuWPvtaDUOMv01kehbAOcWUZd5VBCLrjFK3mO/VGs4SohPdS0K987RW6A4wKK+90v9E3xWp5zxNwQOhu6bdWTyfRsVXyOSl1Zei3EWr+XmIHYiT335IxzVQn6dZ1jFPDqC8vJjzz5XTMVcKvXKnkPQXxMpD5JWkBRycVBpx7miZoByw0/Y/knjW8D2/JIFijjsRIlUDfTIGzPEkQySe08t71V5FqtFzXtvRe17oF2q7EsibWDJA1zeC1o2BEBTcP4bjihOwHHBV1/EOHRR5+Z8tU/F20FHe1+pJwaL+gqHYxeWkjBBgslc/OaTeN8J2egvXq1j0GJlrjNUPDWndC2e5/OmbheVJ5aXg49tJsr7IdN4sSDyM0MlxymHbhUrC4tfqVbO0OwPFk1qvOeEZYfERpyOJzQLihatcfuRn14xxyYJdTZOUobuwjPjVz8vLSMxmPfr4wmu9GgLh+XVyWunU3i16j8VrXTmZibcV73NAY7ZxHNBYFdwwaq86Ovo0nvqrqul4+yP6AuQxxnT+PhmtJWDzE0RHFJLO+pTQtgwvjbEpv8HRMc3dODeWVV0rpAP8bY+irFEfmb9VyoHaqBZi2Oqn6drb8gTxAFBxvxNUu53zLLVYqfpUtVD/2yLaPi+NjZNS7ahUOw28L2bcbV1HpyUV6x2huht/W3SVHooSw3SD4EInXwCrhz6u60CXKHBv4rF2+JX34fJWGjVK0UVOa68KaeJ7Ceaq/apqfNvPuwL23Nvr5YGx9/b5lg4yk6E7D3X8el7R9+tVun/148cK2LTgmLrA1fEBs8iXHl407QuBbugilRi/h7f3hf6Gnu7sRRRp/l4HKbBvl8t0O1z5Hi/CrPLougmy4TieRsly0ZB3ZR5ZozSrt8hd0N3qdCS8+oa2Ah2KHLuELQQ8oGQLaBWu5lUAeCQi1vTbtswVWGEMhOqtBetrWrbQmgeP7C9WPYzHRLoleBoYYM5/SaXcFp0EPmNAXudX1kxgqLkBbo2A9b7AlOGBEewhHQaGyYYDNTW/TKmTQ7amyo63C2qe5T3QD6G/wicCYLUQEMvuxjZ7JcEc0rBWQZHyQp/jyp9x4y/IXQ53q0+JSh/UylXNjD1Nbe/gIknoZjJ+g1Hiy3jMWQuBsbCt6MHP9t/rIbj6FQMRPJHkRxJ4bVy8NSldopiCpfA43j4dZDR1j6ldmHMW17N9Rlzy/0ndu243kS0Jg//9FAlNOyWckmyKoqpshMeAAfcBzBhT1efDLpCttJ2FpFQrJYOPpbX6OWbN/Jkf8wqzZtb8mkfpF5hXmB23fcncmUoDdc7pvhRW7nvs2LEjYsdF2x9Tsk9vYj6YmQPqX7WuhC2iYR2NYhp3jvjBOw79t/Sm24/JQEieFmb6K3p7usnTCivl67TWzHIzKGkDYnbJUhxTbwPRKpgt34CzQYwqA4J/ye6Ajp1io9p5Y/11h+mJutpAwqquV51ob1Gdmlc2pgSD8QhAHDPK/I2pqCxoUtTONB1scU4oeH+kkDacyQrHBG9tuKsHycmkB1auFDOTIOUcDzvHSvPa9xXeEfzkcrHydYhdD4dySIc/X5D0J6e0kDzRqhRGFGbbevfzIgq5E/xJmCJRFkqKHSBUYnchEaCT7xTIQBjRpF5xxAmI82E+XMud90p/I2Kb715vgNM3+SIkU2ptENUEC0gU3599Ak7fFJYQKjADYZMXPiEYGGtwZQdG/wdCrpp5fslZ3EiVgBYwz/eeZWjXQvEPSPyAcNvO6r7/xfPVh+/mp09vdPmNw3sekGxFpBGsHJ4nZ5nYHpRvG76Fw8YZLtXz5Cn9eCCraCamQ6IwjCN6eMylE2fWPOidTWN6pyRuBo08Eoik3OtfwSull3IbjHeFDh+D4Z4+z8khLfSyY4McvXNuatweN73So7pk+mZEruwY2vMoEBngZw0NJ9O7qus9B+hldFnmRNCvQ/H19aBPQPUtcqNrpPY9ssjTcx8tL8OohZX816SbL5ctC0in+vBmpi/vopxKgDFEeZb4Cm2Tr5GdXpuSy9VMREy17VzGxPDUS4hstWZtXbHdp/gK+hZJHcV0sEdVZG43O+2N49CyOs1RkNXVWxwoHXSbeAj82rXCTgkBAVF4QiaYUrwMwEZyupVLZtwsIcQ4Col3O4NB/f6L3RPB/2bvDAxVqFPmFWITkNvGzmTSu6Jgd6CPEFvG9qmCeMMrp0daxVDDmYODBSx5hGTPjfRLtzR383tU794WTcltkx5U/WramhuW5Ej/USU8ozURSA368/fcNJ+B0ZINLVuo3luAEG6tvV5hleotGLTPWldZc70y7ScQq2+QF5X9fOFbNc4YGEPDXIhJtDQkznDhJGN384xXK9vr7IYkoKRuC97sKLmRtVVh30BpKlF5iBBIN2LaVNx0nkAeRAw43iklW3k2oaDNXZZ7XV4aMSQVhybqd9cj0mJDNGU3kQ5FjePOhCtzZ9g8USzfJ9QbyltB5S6jSvSj9dYQ3LnWU1mjiaxtLDp3rnOgW6i9/8jq4ZK3h+G5vPtKf2v02/tOwrWLbwk8iTW2u/I+KwzPywy6Vbe2Ir6+Nv/xbPDJa7pNFl9LoWoDddMDVR9Mg//3/7RrLoK3M0y9oJgVKuKm/GRB8Gfwx6BuZAX+woPQgpSVmCsYWbk6F+PUDLY/Iq2I+4X5m1cj3/zl93YIpT6De8oAE26G4eKjGmjz47NklGQXf/JIRSrs0eouvZecOFvAy/CD8rD3KaY/G6HjSULUOq9YaJAOAWWak+kosKUMEAlbw16CokZxwJe1bHgKLfLPrc5oZFTla+V/kcOFudV9b97+Kj51qh7QD2QSkGu/3Zc1zcOAmFT/BhAnH1Z0lnvYLq9ng2RnabceexDanogb+53+4eOZ+gLB6Uj4q4QE2+mgVYLH+wmrqpPk77ii3yVPgV4Bwf/2Djc7U9pm4fhwyp1F80YYZs/UIBoLMZ6DzCbmwa+of7CZGyS4O7Np+vZ0kg5YV1KqUrI48grzdXFuc0202cvtdaqzUpE5dcTG1Bht8yDuo3aPg9OX2lcXzZxl1gBhnhJyVxBwleKzWXSP4n+C52vto5hvkjuCVNxKVHlLn6RCm9xJK5Y7HC4FKYViX92K44WHwWo+GSI2hrZ7AwqrlO6wNgw8rXJg4BqUmDYzkPC1zAHDW8WCh9HGbIcHe1boEGpR0kMFlKQ9aJInMdIM9hOj2ZetmCnOQYwCkuWZ6bR2u4WUVzqD2pBtpiSqGpCiZ2k6XW6nbVXNAZ70i2dYFLoVdQCIwlJK8IH0XF+HFXbbatyg/TQoUjqRenxCWcNakxC2obQT1/Rnr2q6TxS5mn7NdLFhremeQs2wohNnuv/1n/9HR/1/WLVTPhyxOozKAFO5/TXO3p7/pDndfO/zRqzxQdnOOV6eY5YwumPqWrHYmPrj6gnz9tsf71wTY089gdw0Tae9Af/8uGnBP6i1YTKmv/5S2H50YUvyRu3pgwzvrkDgS9XUenAbUPOid4IJ5uKj8x6v5njgEp3sqnsC/wEA+0irCbtzC+pVQmBJXc8NAtW2BfXYcNFzjQQ3oAJLkMm1T5jMRq96oxlDltt0c6qmKrDM58vBYdSwPvALvynqF+KZGDuoWuNaMQynanqoWYD6i8q4kst1FbRonXEVp1Tmbe6dNFsW8FudD0KV3HpN+2Lv9oDZRSV1+rNHLnCs+xSQvvyGIUnf5Vm5UTvpF7hVDnAf+qq7VEYJCJD7SO3uID339+8hS8O0jwlhAJNqN5J7ogypSrhbz4K1e+7HleChYqMCvGC7t3NQUHty0pvcfqRQ8OHFRlkluIluPyqd1GpvON4yup7Jw87FBvZITE5Amnf6cbtkDHxjuv3oCfzzsEN1VR8PO2rujyqXkKEER0sorwUJLbHOskoYlPL2o4fAsVRVw626/WgPUu0MQGnFW/MrxHZIRw870MHybtD2CYabTtLR+aM712+fHOy9Ofzw6+4BRBdYqH6oRDpkgHzvdTyB05RObjjtf0svlMQ1TKbTq6s/eYLa9YLhjPm8+jedL5AbJYL/sBEF99bvPfiT5/wyOY1HgM83muSrvcM/eV47mEEkCw7TG04tUyTgNAEn8knQABUn5kabnPUg4FYgYaoo+A6nTwkotW5woT5ijpQ/G0/OzhJMn/wcgk9dBc/SyScMhnrTE9krqQTRU28HGNz1tgToOsexFE3+1E4n55141KEWWefHB/cf/HivJYBrIVPe6gntvB1wGNjbFAb2NvDy3due4K+3H4EWC/RB1sIednoFwmD+6E2myaliU/3rgLSz8EsRKyaM40dvBqprUCYGv12oyxWyvf81nQW/AZX/LZleBBisiU7gw85YmjVevvoL5J2CurtfxvEkiUencbAzugoez84xcgB2AR+exZDeQyHfTl/x1U3TS8k0IX63QhtDIn+jD5uaMvJ9xNwccuhiJBf0hfOHjAM6xU3QCy6S84tghLEVgfefxP8xi7Mp2JVDmqyLdILhwJO0j8l7k2HcDt5lirTDBgwSRfFizJ47itlHEiLxpJ/V9g5TNVh2laGVuuoIgotDQq3T3gyNwtB8Nh71KNcR6vY4LQ/0DMjAAl7WtiBc++5lU14CcmsCqX4PVZV4MkxHkPVxBoug8TDLUDy6wAyaBK/WRdy7vAr0aDwTTPOluj2dKSZumPwNhR+tU2ZfClLoRIFaZwqsySlvgdmXyDEy5mLWikbMJ8PWEcEQF40oOEGDO1EEZ5Svsde/hIn3Kd05wjJVtdvB3hRTJKkdzOCRU61ba1xBxxqZIeBviDNGy+NGqkfUwsKbFdSE4x4LOp1N0mEAAUoSAFk2U9PqZaK9jYInkh0qUng/+jShsTBEodnMix8eyRlQjNIP/PH+o//6z/+dd/eNwWTe3qtRb6gASsVPlQCLWKea36fmswH+GzwcJI+4dSZ6Ag6kMdK53gBBRNgO2AaMEgSL1wVJvSAqPuyoHnXXe5xGQ3WQk7YFBzB6MSssjGKiTHehtqYfD1XF3Di0wiwYxZ8HV5AVRG9ATy+LzQF1RCvECXr2yKy9JG8RfgYRDTzU1UH+CW3cCaijLgO1MPlWX2AOXfUu06RPAavoBKCJJ9yGNEnBXFifyYenDxXG5DEDPuzw7gkSGDutgDX6/o1+DIgf22t10FyjuFqsqaPT9/FTg5p0OtKQyYHhlSKdwUk8/QxzIUjO8KiloxbPsDeBWQQcj0dRmJO0N+nTZ/iZhywYIWaO2QoG/RunWUI2szaeakAqoKOAYO9ihG8e+MVVeUXBH7PhWPbcChuETy1m33NzKMN1smbBOVwk/TgHZRMUB4wbQJuo+htclR8ctaaz5Hw2weOQDWCd4GtPFLb/h6KwWAKHEtLREoOleJKstEu1g2NOzggeoGhVG6i7MRnT87lBT8F/pPyDWJ2wK3VjS6YqAD1Crs8Gz7DkFFPqYhbbLcr+NuqkZ2fQSPEleM2jRfMQ8GkS50/yX+J4nAWSxw9ctYCv6euZEKmHkYXotjhxpeQwzSzqgXdnpkBFric4qwjy8EL/gEB49xNGwX0/iSmVZRbEnPaL02J6Zylz0jlUYbcxQ7SeAMAJB1GUAca1dLCMBZAvGHKJINcBt9OV7peEWn1WcntVQRCQxvJVQKm4/keq7iEY9U2v5BbAGohUuPspAEKBLx4Q0UXTXTpsyUjdYmoVxJWpUkMspinccP0Yr7sczNTIsLj+pHd+nsgd2uORYInQNn/45V5G7utvMMWBYjIHVdSQFizBLvyLfXul1qB4weRvagWX6WA2JEZiOFO8XhZPYefV1pxO0sy+G9xEiYgY5afMcDUzaMuIy3dASimfC11zpxYbcDrpHIpkRCS4Yu1031vKHvIvMEAYP2LjlwxuKEzSKKHRxIqJcFSxV7gS2CnMhIfMqLocsjG4TU6g90hh/nlvnHyJgenCfLA0MN0h+AEjuGAuycSaFXJ+eOJOQNOZqX0g5olMZC3eh9ZljBV6I0ik6N/VJ/TQbu+YxYXZ5Fu4ihFczgoS/eQUr1xN69lBLbe58F7MHH+BLcWDyTitU2C2YGVEtCdI+nnJ2tzCIhquyUVu5Gdyp1jOc+owKUIhV1jJLUNbkZjrhAJ5qc2JB/DdWQikly45gMZ91uarCWdg0sPZYJqMB+xtGwVkSRXsDBSDT3FMtW0VTUlvqbbzzLF0Gk+lomZBcysCqzXLAox5gDz1ERYB4xwbRgGwn8MN6HVVHDCy82ACW01jdtERC7fIZWIVzs2y/EWBUQo/QwbL3MRfAH4UOyFmWdJ+qOsLr7pRHPdtSBbmDxYsAZmw+Ge9I2QL/aRJVaqYuLFwQjCNdHZ+oePH5qa7gxxJxi0DRS0UZPFYqB0DPYSiLP1Y/kK+mo2yqKpsTOHymAGHTUKHbaUDzASydQwQRckzy9RZrlIKQVABmP95lije6XXvMqHXhpJ7g1bFnCLgnQLLSaqu6SGK/ReUejc3+X+zuMthSlH9MSS1+jtXlScQa89YZoQwTW/8Zerr/i3oHkTwVkRB/UGSB2wZRDkvX/UTWz5/JgSI8Tp/d9iAeKpucQE5kDiYa6nKwUfQ8njWG8QZu8ixfhBAkM2SqfEQrjgf7mmQ6nAkgGGFY6EgP+HEyNlYdZ/rhk/rK6j0xJIiemi5a+czH2kcIUlJQd8RfIuXMj6DBWCRY1/Eb4xwDQawas/Y7ap1Buqw/uBKrxoulZMTQIXe1DojEfFMpr5gu5kiHTHqlzi31jRt/U24QdBs8mXZ1scKwANoAIohPM0ciiUbYoWAbgu+WQDaOdGeH3H6QsDN+uhpvIOv5qy+QRMNdBJ31AknMSqKyLOiwA4UH7WY2T2ISR/5Op3GJWQZiYYjyukHmZNZMuiHGWsIBilheA+/g3JRTXZ8Jedcsmo7auMJj8/BhG0mimSk4JJeeyjxeg4HcWrWcCyJZqPeWIl8Jogtz1xteG7uWxAIH/wYFQEBHUI2bcl43JcCLaXw9tNtOscGunRe4Dk/wGPuiKwCCTh48rc+vRXn4Q0HM4fXSWa17XNh5R3PMFI5aCAt8THTV5Cjp8woCrcNcjo+jqYAVhHJeQB+J+JaIA6qj4p8RdZhl+h6TrENnzNVzp0Cw9+Sa4/XFdnaA0nWTtWNJC8Ce6TPr5H0nGmNjBhsMdNk0qb2G7JjFI7KQazmEuyP3Ttt/GjHhR56JYPyE3krW4Sm9GKqj1LybhZLoR9g1/oMVlSI4szsHYwKBJuZgEBxtqN+axR/bjFqG/UHJoqto+GGxGnqVjofkTkz2PeSnjyq1lmrk5sA25CShjgGLvq8N8LdwkA1rhpQYZS6+S8c2ZgRywjAY3pg4YcV8z4NzgmeB370slXwBLOHeDK9aoQthVL0rgGo1sKLMowapu0z9fktfO1srK9DsNVnSh7rN+41fTYRh/h63y2O7InpU3z1N+4JpgN8f2cTyPw428u6Ra7M9Krpbm2TylyLvKlsvrjcFBnoXKu0nRtGUwo9FZfZGjNdcy8Y+wIRcs0XSB7iTxTFuqEltmnit6q2yuuCp9ixxxwbin11K0CUv5qdC06uBLrHIKORDx136kUWLTSoWLsJMgr5xHIovrrqPQpg+FUcg41H4SBDUJ4nV6diHRXlECnKgy3yD7O1Ujjcji9EYQ5gZ7di/MPlD4ZPSVsmEkBQwMfRFLxh6QQqnA3Sz+gAhG6QshwxwqIg9aY1rMwtswJLvNUDiJFpGaksBCTAuMvu2M38h3a6tI/CJJuFLzV60WA+SftXTecXt0oFcOUw3fpHxAdaGiakKqYD7yQePNrK3S/TSQ9MKrqNpB+hdZhtPJzWt9STumCgl/St397zG8O4luGerr3EXq+kntdMr6ouEzZasF31O9/zEg2ebvdlUZWpWhXE+LrXHS/LVn2xgR37c1W7PUuyal+uaizUg9YNEt2rouA0qhUn2uTce8ZkmO9TG18F3uwWZiB8osOU1ImIa2oXYuJaRRXz9tZ3LluImwJhhFwfqMAipvWna1UvzNcuqzVhpzOHfUKez9o3CcZZ2JLILDo6dS+9qX3VSWJyOyinBLLoL09zguS4Yk0k0tnUg4elSURI3DFMQI1LNdVXqRWuWifMqX3NBSWXj44jZOHLmZoOORwuHDzWoy65yJbPSkZduIhaavENdfIIVx31xxzLJvodgOX+Nc8bNwAj+2DHC76E8hyI9z5qWLutW+gLo8Ks2ggBDqNdfzBVuc44kJLeZqibjtxYM2xIBcPmMCXbOa6EU6jejJMJ6QnvHxIAszam3lgAZkl125ymhSNGWEz59k1wuTiRJf7UVlzlbrcoyDdzQ+g4BjcPCXXLhIQyvjI+3ni7hBXWkfPKA0UVuWo4wm5Au/xJ/obhCpJAcbRlKFRnlOIWSOyrzt2gVfk/weN3ey8PW3uvAzLrD5682Hn9fPfl/vNlDe92MGck2tuy9gA0YQleu6jMHJCSFF+dUcw2pp3tANQTYpmmiRt0SNZsaZyhlQoq03rBKJ5+Jn03WsHiSxMqhnPmxqzHN0m5WDgYQJYnPcyTqpRYrDoDyldslbu3DQlnDULobeT6ulzce/SEnwKMb8ZjUKcj9b30eFioJivyqkDK8z6q4MlcB96tepcxvDxNWA3K6k2j8DetetqciiywVGv7fdPTAh+ybGsKfiu09dIsMnlalz7YOHX3hmBTFztqa34nsquhDIIWVFk2i435UDqwWrbYihqmStkVpQ98Gvi4tVI8l3Cx2HxTcReNenMQn/dOr3Qh5ij7WHajrqzoirS9G7+0N9ob6wBE+Pte+4cHKys7CtH/UEhNXosBEv0YkTtBwGgbTtciWeuGh2Smol8aYm3jHmmTz+FYgUR0+9pQ2jzaAZUDBfgs61Gt9sqKYMYqL+tXMi9bwad9Rqcyg2l8PtK2z3VMP7VZM8WPtUaxrEGcx3jrCKjRZmimOVX9yhsMTHBq3s7PKGsjvoOvkOEao52xFy2+acoo9lNPlvwN7cVlIDIeR/OL5HyEdMUdgMzO8AWTbNbELA2gpA4tEkN4J9VmsrkOZF7ipoINNcTEuM+Bp5i3k0FtZgM0i8c9dDSoNh41doNOY/2UJAlXe4AvdUxErV5s21m0qKhtJOtaR+etZFdWSqzSXHgaw061VKATPUg96NpRg+1Ooi5c26Pa6pWM7XPgppnmd69ojIaGDOILQi9eJ/GFQrp0opaQN0Cz4Na384XI4zcbghnLssKpFAsz++yKYS4aHpSF/tHGtj7bMce1wu4brY2IjuAFhTax2lTbmp1lFm+tDS4oB1tKjNzwFBDKuTRSjNb4mdLqiTBeTlCpRZsf9Y09G2O+gxoF4zY/CUNDRWP9ZVUSq7YWVsmMBdtXmLf5UEabtMFsTsGfMre6Ets2p04hBlomJwasthN4rE/OEjJMx9dz9RVM3gAPdAjIEshg17x6TIRizZSssME53T5O6rCQdZztlJJ3RMHRiHmwvLCAwQQyhg4DQnxwbBiJHAksvMPHoVjmro+2MbwlCxMzgL1IC/KGEpARikv3bOcWdyAzEebgspxNb44ArRjrMgWRt2Q3ZE2JSQf0YV12ZXZjKysWv1fGABRMOcicKUF3LDGKdW2ehHNU/Ysd9Kox2TiNXRiw7YHizoiUmnrsmKGN/hVLTBSh3HZDjfnEZYvUuMMEk6zDLB7PzhFpMnu5xjDL6fJ/Yl87mJLuwt0e4z/Grn8p+Dzkbwq0AW8RTohPEdmEyc2PATRtVnTjl42NdWJDidkMXipZauW1YpDEkctaAZrvnVwpppzN9pgd91R5ChxCsbiX20Lxok+DT3E8Nt4cxrQODDXAWxTNM2Atio+aTtEdw+pXtEXoDWvhpF3nNdgGVZSrO43IQeH6B/psM4+RWIwBmijmDKJlio167wQsSNynYThxsos5ovlJyVEFIsSpp+CGIRKD4i+ae1yNlRRpU6LkTNu3BlMl8kK1NEDXP4VC5+AIk01np5/yXCuz7NqriZEN4QwfEzBxF4bRWv8rvJxWuCNgVwlDQJTGq96wrShP2P3SXvbBRpcIBdYwe423Ktz0YGZnBBF03HAt+gr0LdYrYhselEvIKIZ2ks2+cmzHCp5SdWIJ/TOL3LuyIltdqmuUZVGawgGG4nduIrSPlmUjq41NbVGmp4j5NPis/pnB0Vdo3WPXPXCmHsAdSItiZ1c1z7+MwKR5DyZEkzy8gEh6iuQbPOsFw2QEd5yZNrKHmsEpwe826WI+J2pxYPLf78N9Q9oXINIwBRYwLQqiReHdEfC6Wff9SnDNViGbIQqoDx6EEbTaDF8DsoBD8j2KThBGaFa4+f44GoEF5ObH+pqJlXrqiJWb6yBWlikeViq0DStfq2L4uIgKkLv/g0Bu/3SaAuAkroOG3MYvP9/74d79cgAWGXKUq+l45ZlKmyYKfNFg+d2eRaUdH0Wg1IMru1M+0cYUUPricod9BXM0hZkECjkvGQttbEKjeEqgduqqnQrbzX7PTmMlvYG7xLkiZGjAahhkWYoLB/KsMMti5lHPTEFUnUHiFHQnmrLZrINxyihtTWiRKfmc2VpgHtFR6dJhH1l292HDDz/XwYaNH+9vCDZAUE4tqYutLxZRBE52StEKVm0jrE91O/RN5Kd6E1l/ENG/P/K/P+C/93/ZoH9//oX/vc//3uN/1+nfn7j8p59lQR7VWWF+oB2T+b2EhcskcxP86cH6TzAh+PeehpgiqODr8llcLlOIZYCUjUCGJhIxqFr/10EPXGDi+NN//ef/VoAgq7TJlSz+Atbk49nJgBEi6INHeo+wwN2FntiMeUBvL+1tPJ4SMf2pAPt79zd+uu/CTPN4uU5/bq+3N6TPnfFEkbI8cd746eeff1rXexDKaSKlA5FlPkV2WF6HvW2QBxEo+M/g1oOoZuOxkkOzZvtoJD0y5ZDORv0cSXHURVY71DzZE1FlhCR85LhH3Dy6VpjSUMeq+ju82Po23bHih0B/hm3BLoECAd/DsRqYdyTuLvQAeX05kB/8cu9bgPzfApB50PzUXrdg8wp1IxsPCsD56cG9X/5Msvag/bM1jWfxyQTDKP1SmMiP9zZ++ElP5EBoBKrdFUekekTtmciq+F2Pz/OpO418MCdrGvd/fPBAUUn490d90sMKy1zMzYUeS1msSVsGPGh+FDWpleMif/dimU3VPcfA+YXXtso8eLENTOhp4uZtt5Yk3jIv2Ni4zkNMvvembWvBPKtJPguk/srOPsuR3kmsKzfNoXLK9EV/ly4ch2AzBcqk0+2uN6UVmtdwEhC2FZ4Nh2p7yo0NqTw0Jjq880tD1UpFF+CX4RpOsc2lulvAyeV9onhQtnYoDKWSPSqNCJ/B2IFWJGZLPA88EzaAHdtfamJgcKqTRlQbU0nOtdJ3WSq307MV542nr2Rm3MrMDI/w0nmRu1XZrBgkGKkLrQRpHtTIZFLuI73Ys3IpmymUv19TDHaoU2v8UNfGiGEfvzlimGah48m2oPKda8Vnp/343cEeaNzSEUw16TcXH/XobGMSUpgxMysINxZ6wo2ZGsUNJUBSkPtHG9sf8a1Q84N3rjVY1zYWQePOddJfNHOWBB83xT1A8TxCi90qegYuxsAXCbevB3pYnFhro1lsnNtVYPheQ147TEBCucUXZYcIe0NEXUpVubkOvp9zK1lm4FW0cFdda9Of5UYnbGvydv/dwZPd4Ne93d92D+rYm+RdU8DtsvQgjF1TOajrN7tE2zigAWGhvkNZDyXNge1q+vXOkxgITBu6oJck8ovoTQnR2tCh0uet0w6LXjpvJhWQmMQuLFTlClBA9XxtBxCc00OgAc86HKSrljMNxdz2mGLVMowNcrPV5rIlHfIt5G5s5KwOkbaDkp68JOMOgV7OhFqD3T7/WzJugSkFq9Zym96GbvaISWSQmErgzBsR2CCg1bh3xZE/RqgAtB2uT+JTiD8AvdH4ovqTgULVx+dRYM0EH68/YzC/SaxWkSWXsdqC/myMMivEyRBjKDYverL/dPfD8/+x9+bD4wf3u+H78mVR5/YEE95/1IlPjtkLR2BFSrm32MkTEHXQT4dzocTTXU+1fLTt0q7YNLB8LOLMwJ48PQuexrIqdWzeTtWxGIJF3UyR5DMF937YhPehzxDHLdileNl4yskhc2KOp4hJaBeEaABRJUzfbYt/O0lGwPD1pulJwwdrq+aVOuLdd8lo+jOlYwS5o0Hto9OL7qPTi7aitRPA051pY93yvchoMTDxxwM10Hvs67jZpoJGsz1OxvEhvX41oJoHFo0QVkLXSvnmUSxy6OIgztTdncUNGqSJZKFhTKSrdmWhLYkt57xaef48rlB83QQV5Prj4zLKjIH3czZ28JGNFXGLkXoRjiMp+OgMVqCIkgwbzqimGLlxOdUAB3jnXWTkRwiXHI285ep3WOmda1ZRESfSnqYvYdGxwgq1ikZzATf8pHeKlkGqvkOrLDrw0Z1ZHiw0iC9GfdU1+wSJGBw6OGFscFJ2zbbD6il8PDTGQxosNlmXXeYb6mQGsodM4CTmOfQhFR9Ovz2Ed57zeD7Hn8jAirFtJ4A4bfabRJR7gSBbjbeKVrIFr7o81bZfoCqfrgUTrEDRoLaTMEbdp/Fk+jhWrEXcyFvlR/48MjrjAw9oWb87maisOWk2j1H18ySZkiseV8gaas5sw+p+x9k2CWF9Q+Y8d8FxP+TKh8kwTmfTBo4NhtHe9kn2hN7Z436zzgjWqrYW0cY9TnRYljMBYvlWpkwwyIkPWxJGgFRuEpjASftYY5bqDAR/f1jopI+LyCQqUv2YrHXaVauYtYjFdt+oaP1fnMvN87b5s7aJRocwrgtP5i4O0nUExFzthVOUU8wAxHemXTByaI/Sz1bvHCmi370exGfTTf1mCb8iNSfzRf2IMEqQ+YQ/o4s4Ob+wmtLviAdd8EXw/NUHBcNfIaB3483O692XH94e7h/sPN/98Jfdv0YyjeaWi7Bfga0S+8JFVCA6VrxlNosx6LugWeKN+JZtZlRbSCnH0325/2THnfS/vd1/DUyI6j85u2roNfypiyC2rGz+NpRD42ccRpy/xCnHzl+QT5G3AjxFi+kLSEJhdOuW3uZ84XdfNZgVegiNWqkYRbXJrETE8W9P37YimjMWpVY42NphOuarR748xshk+iPYkB2gCRnkQtCfnXSI0Yon2an6CC8ZOpu6+k3mF/YXALVVrCREAXy0YuduiyqSFa0AsSIjEl9KR9AA1dNovNp/vPdyV/3zdLeOIkNbj+Zd3a8547TlDW+STbP3y84oISOIZxMlJzfErdL2fiNq0w3BNjHEdL/sWN1V8vVw3ICQNlwfN+4FUSf4vI7/fdVTbOGw96WxHpH3ClZo3fu5qUoxL7ZvvIu1cEz+oHahx1UvV0NRUWtio9mwkSttzufq7l4+vwucnsxiQdEn2L17PB5cvdJg7eoU5yVetKiIgMtKjX9+PkBvymFPMr0NkX5Yu8Spwq0v12aVpi91C6JbJtUjVW11uAWnmKLfaQfEXCnePN3w5weeTRgmo9+qintf3OJqhCr0/YLL1309S6Gi0aeNjfX1y4ugFdz7efylWRxo3ENtRzf8UaaBXvqlzsLLyBunA7tJ7jBI072El9J8lKo7dHLi2bVeYTlQMl/pC148keu3aO1cskxw/bMJXK5a/tLZJpfBTQMlQytztD/fsKVardGI1oFBSHESWU823CJ6u5mO+diXNS9ds3MHFIEXsDUbGfWZ2Alugnu0IqvwqSw9onoNoG0ITQr3YnQSduf0HvgJmhbaZz7ydl5y0CHiV/GQmMN874d1/2GXM6fYfN95NuddH8rP1qH8Pkd4417lGa55fgtpAP8xZ5k2r/JAJ31GXGbZah8bC0m+5eSwt3nlyVG8F8GNWFw4ANsheLpbRrEhfN3E9dhfsefSI/ctBKo+haL54swcG3SesvvNmjDuPoazoe2grxDN5HwCaayJ/DZ0LkNmGgCOr3rJCJszy8DMJcFPRMpyEYITO1ZHJyjyDsHSIAQ69sZNIhswoarXyPAgdQMi2LDDESphh9JVJfAkweSSmFQ+8OX4Pdr22uu4CZj0LVuBVL7YVQwti5yU6kgcPISnPN+0Sls7O6FaF6BQu+XKsFaKTeatzY50LYEGtqtUInc46hqIESwRzQ0ClYjHNWS7vVc7z3eDdwcvgxe7L9/sHryt/1QNev1n6YSiuBMZxZMAjylvJukwyeIGGRHHdDzkcac3cRVT2i4GIhTrw4SiYpJR9xjypSnvY9xr4/1x05L/kuF51r1zpxGqP9onJzgjul2oHE05oAKQ0zA5AwGznSkEmLboRxSuWUXvs8np3e7tSdw/T86y9mk6vH2cqwFPh62Kam20pE9O7ynhJeZBWv3k8n06QmRy23VUBdO29x5MVnI1PoO6xer/5OS3Ccj2k8CZs6QCVDV939OqHqw1FbspFtp98etBC56m3Ql18Emis6Su1XuxwckJ0gR3tv7u0LO1UESWqWQW69TgoBi6YgvdY/ydYP96a9rD8X3PmuyRltXNdfg5PhnW7pEqh1ppAUZ76gzww9d8TpEG6Ff+6EBF3cocxhaezkfdw9/KzpqlwcfzGm2wqh3PMXzR1Ee02fDIRMf4ICaH6y6meaRzjg8x+pDO8NVX0aMGVok0ZYNFW4eZTK763VmbfJbf9BQ+ZOrATRuhkuL10m5xxfncV3MYNiEyz8mD+xKWJ8BhsTW8+p90ub2irOpCPI0bnaBzrvYnbJovrcKXD/ClQ8TnZK0bdkMoi3vTRuN+64S35F/vN//1vk3A/C/mgAn43H7SRO3QaffRqftwrhGAlwAQBOOqpwj5SaPZpj1o4AAk06Hi9tq04WU7TI4C0fM0HZ2kX5CW7vW7aEFuE/Pe6PQindD37TYlhgA7PcTR49Am7uBgBiwEemFxw23YBivQI7QKcZnco1uMBGI2GSyromhIRZV8KZvFvJ2cWh9VpZXguE3+9I3HaQoW9rics3TSyC0JPPfM+kg5JmhdwGvfeWjo1s0CxkMfgMidxu/zo3bznHbkSNHlO52kDWZUjVn7QpEsyA7UbII+OxkxCsvNB5utjsq4N73AHEL4odE56igycNRpvP+9c7zW7CRmNKwgR4Jm7Jg3Yvn7DaYJjE2gQVisiL0EiMA+XIKr/N1EMc2UGinp830P1EsSyYfaUJPaQOImNdUOmP/6TC23boSQaiSqhrz0zTaKGtLelG1VvZ1aXe38zhtgSmWHmqS+kdM5wxGAmpCaRgPcA28MGQxmKfDqCqR6wkGBV8zToKRzJhsY4bgw4rwm7k4XBGG31/xbrsBSTdJhXBkOMqbaexw2jMQcoO9Mh5RRZoFwwaw70XD5qeC52y+Gwx0TckXXrEYhMWzRvV4YLOMihHA/VuAyhgnuTN4n/WOMD2l/bFMTwjoEPxxO7nN1tbynpkVtmT1uy+Va0co3iDuhi14Gs7H7dyvAVWemy0FbaQbdhmWMpC8ixZ7G1ay8dWxgs78MB3BiD2hjGlzA3qOb4fPdwzDib4p8b/qOd2+cdMi/sPSUSxfgnqEAtklHJAh2Tk/j8XQzBKmYfdg6f2SpkpC4wgEGTphsMnbM574JhFR5IaNMCbc3wZZgXT6mqKXanAgUHEDQ6Z+0KbjHw3vr6/O5/HrU/UFhcY6nCplPwf9hbqmLb8zj3gRADgiCRmlwnatpXy+KLSa9z135EvS320z6BAU+zGDBdoXyEm7qfg/DLXt5bHyoRgXOid7Cw/n8lvrQVj+GRSnNs0pDZFWzyLsbVhvpqPM7VtzevNPR9HKSTtPTdNDcJhK5aQ9mmBynm5D4MqyR23OFavDkvAm4b1WPpFRwIldOrRc8sj1sfkyi3lQRGAkg1kl3fSt5eG8rWVtrOjeRuiTJeA7OY8PcL6qAK1YQrq6qxZCg7iAdbHf/5A91i0FEyqxRSn5XeKsxgaw4GoBFDYMSv2fqqMWN9ciq1MJK2sfjE90JiFuVZPbTMe/HgjdmQVMo3FQCA30twhJ1fWAg0F+JgKbG7F017pN0QlXMRQnvp9SbSyozJJURU8fmlr5dhWA6PI1haA50Vke6UgG9X/XGDSMGjcC7f5D8LeZrS9y9kRWCU3DSy5Av8p8GsR2Gc9Y065AbF/CIZCo2c4RqfB4BNkY0wdxOnfMkClfDXNHR0Wx9/d6DskLFp5BU4xb8/j48un08x//egRq2zqV3gnCJSeBro3SZQS77RthRPW3zYsM1LN8UKcQ6AUIopCeBk3ih3CpShcnA0AUbVlwdfHuO+muKL5udfjpV9860N3CZNNWBYaiLHSiOeXuT7qqj/t05vBb0mhYXB+NrPs5ubtBW+DmmFbqSLX7ho8Pp1IMvF9PhQBCC6TF8cgkyfLFHt6XxPnaxUoUXVWhRhhXWd9Xkhx422fQU3TvDoo5lWG7Lh8cmbn2/b3QFghb6KPW7FaeKFAiCJqbN6uotM1ZbUl9aFZQMZcrHs+zCLuPI3I6hcz89RTR9uv/qDdzbIHHjBf5M0Qw+jwz3KIQHoA5AXx6+Tt1wyTuDgRZXIiUdgAbtOCIrX/obNVP0Z490ZlSZfyjsOo7oT/3eZn2DP0NDpEegwCY6/Z7E7wgF5CjUPcvfIHjzn3bH6ps4Ih7rbntK3O4+gtdmGMAVwKGsSXa0C2OwCrw++6mMITQXBzEjwFNcAgz2E2cBRJsFr8JkmnDyTuCZWjHGV4YIjr3sAqLfyPag5KYw4k0P3MxH3Q4TjCMlAJcRg5Iz/v73o+x2+PDR0dHxmkLhLVsdgDIxqAJ4r0nKhv3Mz6DZBMiQDL1+bLkYGMRT3ylieJnYA7fOTUQfK1lDV/PBqt32TWVtYrGQFEI/zRKRJnTOtroT/xJfdZP+fA6NthxBrPweFWFLOpCBtSRU0RTEIt1OZllRH6QkexxXTiqRhByRtyAFFWUgkYAACJFwiMThKzq+idSBq2kpR8QbTTkiW9D5Al/WvuS/Dgdb/9Fdb/8S3e3cxb9+DiMRgxy1xYJGE85WCS3rZIXmyDoW737GQnwl7Z20pRpgsfDbauvkc/NaEEV/2WJjwMXKMlEKmLprG9HcllJSeoE2hEnKy1ch0yUUCZYKBOXygOZl9f1u5rpgL1fraPQZs7qMbe3pRTwCNJsNpgR9Qnr4fcPTEhhhTDUWD9uKPjLrGETO7Bw6ZX0nGrX8qfHN3r+/2H97GOwf7D3fe73zkt8eD3bf7r98d7i3/7r+0+M4+XKB9relXDfV4yE/qJt5Z+/1h4PdLpB11M5xF0dt9eH0dD5N59m0qVjAfFOZ7Qf8BT38Djo7uDLKu8jz/G+opqUCc3l+V5G4hNfnQArfzu1/DUNvs+T0QvON/HgZnOuy4nxHf3fuW10HvGv4+CFaa/0C4n/WKNU7f81LByYKrPHcISJsnbpf8XrifR/xPKl430ss/kghaeGhxNyfRfTy6t8B0z2Pgg4q6dPuwyHzPsLKeoVDYAmimEF1pivRyEYdRwXvffEYu2ceZIFDCbHXBaVdnVNuwwMIRtlzKL/wWCuVN57fpw21sKZNrWxapY8tVldiI8ADQwHWOlP2iF0wvAjX5GloLZQh2/Lx3jF6Y36OJ08U0WBjNavvrv3DIkj2jBTBEjWxfb9VkNqGbFskfzTrSd4eqv33lrxLpOtvl6FnNgPngRnRdi0byE6enjLYSQ1ZIkuDgrIgRM/ojviu0rNcs2rQrleSJjMKRJiWws4o+Bd6dQz+Bc78B/4BBkNUB/x5INUEC95gicLYdvs4MqYX9keIrv9+zLkHu7fTcxIbdREi9u3p5wREPyljo42A5u6Xxi0x3PpTiL36zcL5d5S+GRHCjOM5UwgERV2uAiVMpuColGbktEwVwHAsUcLfhbre335OxhhUrNc20iZL3IpDYq6guX10tK2ILfynkpEyV7sjdCfnNYXusU/W9p6tGwrgudPSbSyTvEVUBi6pUlp2XxK9PC6KtdKZ9FZSFSRaqfr3EGgBBv+MMu3Gz+Uy7ddLmdqbFoS0KlKak4Xn89LrpUou3XJlWxYG/xHCai0ptQQlWUK1sNIvoJY0zwxGs2xaEEq3ynn4pxwpj568ifbLajGhLpizR0vVZ8AH+KUD6tOKY0LZChzJoCYz7Zoi1eP/vxfvX2L4BOF/KEI5ZT8YAGN+haHnINQ/ZGhBHh1zJlAeE4YRXBMROGNjoJ6iSMBwalpMAZkJVh4rLzsMzlHYlmnjNRAn+hJN8mYATnOtQGXc2wRsWLDRhLkbrbDa8DMLhglm7cAw2k6gZCynzA3g0AlRrrCj+Iti+AaK7Zj+oDnkacosbqfdbqtLbYzxS9X96FRhrkNVuREUqyQRFKj+BMBFZ/YoeVgyHrmghMuXA5MMwci3DzmpsjFgFCIdRiiWPCTwnzMGaAJWsTN1K00SRbqTyzgwHF/QsZkTLSlr7qWNty6vYHXVogZFONK7sp8LKDABi5tCtRL/RMpBQy6HwBFlY93mN1E4wHGI6Du5NAcX4TzRVDjAzG0nFAst/pJQYiL28kQ0jyjvC/amk0MMIYrrQFzbrCwRGFKN4gXLSHjtGQaS5mGCCHnouWedm/Y6F8xacV85pkkT66TfLRi85gk6vp4UTBmNJeOWmDEa3OmNk3fakMNvuSavN0XcocZNS0FS8+2TGmKviuGgX8grWGhounJQscQ6StCTni64hOCc9BdkYkHsVO4I5W5OHyDst6wSYFin1D5Kcma+1wIWJhKqwro/+d7+pvtYWIzJaRfmCjxmv2GJ+eV6tTLDesaNW5X2q7YuzWfB6miKHKYSDx16FCJTyfmQzfQoFPwzReEgazkgsVobhpsFG6mMUUX71cH6zNcaVh2yfNBD5NdQac/hNNSL2zKCs8FHjYd6ZtuNCpRsbnovUhdDdVeEpotcfiQLYKA+6z5iGWLG4oYl8YJ4PezPpxfNozYo0jCuX+4mOaRItfYFQmn0shwnLGGnNWX2XUQ+0owbGCkWhvtdWCw8d8omiCJ9L39a2n+9GzzeefKX5wf7714/Dd4e7hy+exs8e/f6yc3elfxOjhJOg0oPig7aT1TdaaMYJmM+v3WS6+vXBBOGIWWsEx1BTiXzAZVNtIu0hJkGNnOqbgoMWMwuemuUC4R+mIstnoDqqztN1bGhMjX0NkUiSUbgFR/hD1xKQ3fdsRrcBU8gECc31xkSt6zS4ooP0W/edojm4mfJKMkUT7Admp0IJArhEx463NSBCeXqoEBD5OFvD/SGFlc9lOpP4WSx8aES1T+Vbo5TlZC+ItiJp3LlnF6nnHIlGMVx38nv11bzfZbYOZt0tD9KtVXEHbhB3RHq7Emooct5hl4iMtWD8sc71zbuLTp3ri2U4HCNNkIuOAHjx++/DwX352UL/yb0om9r4b/WxKhqLKlX+VkycKPlVM3Cg3/LdosKyzcNStRFmYmSCgNLyt/+Pj9ql7Ma9gMHuy/3d54GT/ZfvXm5ezPCfoYYzwnshJ7nToOEO+ATpjmNCs93YNFnSrjEOFO7I8iUCvaFHAQMY6ShyeuOrtRo1r3TyDqCF733ulbOemCVeFUHs9Fev7su5gz8Vdy0r5XsfKquMgSHV9M1wfZra3Z3W0WYCZD4+9MkO4WQWFdCpnWFkovQD3SQHi3abyUTHM5ACIrVEAGeAo4cJ/mW2+BQavAL1h/YOI0fbNzFDy6O4ic15Lg3sT+t1Luvq09kuP6vhUrV9OAm5KAcU1d83vQWESzuG++Le3IatsY2/4bRNPodeIUCDAouMI8gBfSm5LnTq3awk9cIZDNwDVBXHKkExpwrE/tS3UQBx8/EbGQDSI1MChz8mFFGm9N0MpmNdSJB4Np1XlpECbAI5anbXk9O+ADiZj2RDRoikuO5uNXt2udC8XneQAV2DKxyCNv4avlvVwfdYG17nsHybZfhAsgLAojECBKqrpsnVAi6OACdgoLab3Hv09uY+VltXzCBb1gHfMej9BMDrxwm3Cf5pw3PDVCCQMbDeFRQJiK+6tZhVtewAG5s59Ty96qYJJihoozvfWQzuqur7mF3CpsegC5ygHnDzeVeKYWJDQF3zJoLqpjo6mq91S5bEA9BEiAcivpLAsSSTCfIcKCQzl9cOZHETMQk0fNsWlfSwhavl4+t/RHxRW943pbbJIwhvzzNBQvwlRhLcH1WCYWpctU5CkvFdtVfRcndWWUNUeIs68koe7ZsvzELO1bE1xDaY0KNN5MENN5XQDRAd/QYMEat7ckgUVTxAKylmhBf8qEVRPLuRvvH7fBC/ankh0H6OdyyfLe1toiVXdJxXsfFqhvXIrhL+zyfc+P5HFobtRn9zuCP0AJ7McwO7B1F2bGIDmIKRpuKrsEbjpTjzap+8C3U3xEFzsn1tGJbKIurG9JKo3KVmeNG2KpYVhHxcnPKNbIZsxGaBjL4LsPBfQe5/CaYnX3UN7GeQdEXYAt4aKNbk5WoeAsGny9iys2h5mE6SyB/L2W06aNqHu7lmFJGstiIWR3lxoVkqcTLT9OActmz52fJETG+lLi9BWSJCJzi4IeUXICsjrPlWXN9k35WdG/czL/FjjuhTaobgjoYMqUt+gyZhMe1PbDoUNelQ4rjz991q6tOt/nZQeEI8ib3Bhip8NG6Xlm0rmft9yV1bwzvqiqAsciR+8/p5FM8cTKUBPSEU7JU4BweWmwKg0zzUMjCvIdaa2vs10mkny8Wc92bqVAF4SeV8NSw4p9c0zibWhfFItGH3/YP/rJ78DayJ7OIaEHNKnbNurP+vDu1EJv7xmEQLAvTpqLkVqhtbW3h2yLz6AKxuGNK/FIRjLsoZzkh/n0cJVuF1JNjD3afPt97doO4YtwAbe05+NURHCVU02MErHlyNmlC3JJe62/rrV9aGLxEq7L3Xj3/8Hb3ZdeJAyZy8K97T3f3sfj9ijcIGFgqVUQAs4vLwn9hnYpoWIWYX+UN/EOUtvqagGPYTVW0sfIKSyZP84Zc97OTmCOjLVulU7tm161Repqmn5IbjpFr5g5mR9yqsxxP/RusSkPXqtgprCRfy1nAsurtk7hTtcilU6iqXD6T8lb2hL46jl1J85sHsVuGajogXa2zmqvtjV3n6Qg9e8u3yBRXhKyrwi6KQVcDB3wVvZHq6vTlq2l1doeHC5LjZXPfXj5gnd7uyKQKlfz9+evml5Be1u3PWzXf3f363d2/XAY8OQSdfgWZkMPQKUHzYm+XdXq7rNubDvm4rEf/UfQiX8nCq+r61l/d9+UN+r68Yd8mDmawlmdMTmajT5N2vswiQ7kKJXCVWtq54axz4yaXN2/S9zTxwqLW/Oq1vCyBpAZ3BTBL61Dx6dVJPOlP0nHVhpRXypfD1ndq9eTWrLjCPIMvu8eWNtGgrqrp3Ru7Qbhy3P4jVaJdGIXad/fV7tO9HeTUmaFfU6Vrmn+3LVcOiCdVolBMCU6020WDP1C61tEpOGxxEhTbkW25A1VsLNxjS34ULx07ToblrEPhMZj5th10WNBmV96u66Oz3W70tMr3suBIdWk578DUQYfOy4Rv1k/xQ1UdhiICHJMvQUkt7a+KWTO5PO9VBRUrYiQvk45M8BE1iVxITbRN83iJsrK9a2TDdvwlPnVjvAzFtHP4fiPnaWgFayXznDsd9mtelMarRJ6NM7jm8UrgbXn5QWJXBti0d45ZfrvdEPE1tGPzSSWATxYrqEPqHVSQ6v2wlKbyzauG9W6QKjXBYsDxOCvvx6idWSu7KFvH3rODnVe7obUZoiRevp4KFbIajPtZXeU/wJeydwKOKpQsXTaVi7eKkCxfU0UNNL60tNXVy9/R05BCOCdlA5Bzt2PhiGei690wc5zECQx/6JAlDiZymZWV1jMD6FHmUFZubQPrcZ789fHuwdOD/TfBWnD47uDxfvvJAVFhO0aD0dNoCg55OksCMOg6bBBYFh0Ncm5K1WfqeO7ZLquuR/RSO1YrWK4enlwLJ/NhDN6Fp6fz04v5aDBXlG/Wb3rj6NpeztVRdMl+9L0im0cdMLU+6pypFRx1+kedph1aV+Mtttuuiqq7SdhYHZ5AA8xE1O1Hn5JRvxueQcA4bXLq8ArhGlRZC6ti6eb2jv3/wBet27CsXLslI+QCh4pFuGoGwQed9KslToaOj+GM3QoLzoP5eJ9RgO6EitAn8je6FiqcvWs8BXny5DPn81R0Q+H0RunoapjOMjZcXfF4EXL4bsUQdUs8+MxvKx6O5Xv4qKtGW13VrogULJTsKq7p26YURjDNTRgtEpCY7l/QFxhFnsfwzYVg37BygWv0YbSM+8GLw8M3QbgmA7HT4YLXbDsXFjrTGR3RHex0Guju24qZ4B5cD8SqCdHDFtTvB6oF9OE6LEvOSe5GZ4pcePD3qaL3FPgy6wLtt6ycyMzfZfVSykubrq6yh38KN0CKHYSrq7fobSLJ8N9G2lSf0AJfu7+nzSZ+QG4tVbNifgvGbm7JX9vt/G8gG/ny4lfx/Mx/kZr6ZoA5bJWQDCDZXXB5EYZGh94umPWAzxHfS0WKr4MPyyVdrGGiD5dHHs67Kwg2s9WAjxI1NPFRJLftECAIJQyw6CRqEuXRhD0kFJeyZeaB2GIH5BX/pKkdj5eOMu0FIuJ8Tj+ymaJUWabQh17gpheT9HNgUB595XXObesAwOwDmP2EkmEGs1HvUt2fYGDYDm2rHpyi8bOw0j7fIO9zcVz3CcjxPuPnH8ooXNzuQgTVqgCq1g7grBz/tcBwALaHVo5PMCKAi8Y8WRtrbR6kFHGdSvVwt+Aa7EGrCO5kw0sAjI1JjHMseUAJxc10y0fMGtAL1kUzBQzBEspPHXPQ+gZOku6XoaKwcPdZn9AUIP5s6hnpTE0GZDOeE2EZDgv/mc/V97b5C3DJ/fVa/9IhqN1K8vmZ/soGF2Yx+i9qMZM/+sb5zf3wwVTBph+0awm8TDNA+F+qBz9MK13ETTTE5A+qBr8+TJ2fppAjdHA5d2TB2fxJ9bVfrJmG/lSsZP3M1dd1eQBTnB+Rf/MPxQTHE5n6ZTwx7fCnBY7FirMQ4689SeE1YvJGlzVMtaiMb9yyvSYfK2myW0rkRXrk7VF3sI47BmE9haPnYk6nAJeMbLmOK0y/Ix6xaKyzMJNSVZ/kNETWHJpuOV3/UgZVveU0rOLH9a0F1UpvraZ7Ip0UJG7/TTHb00emeTKJe5+2HGs5s7KDGneuHi6yIzjYvTzN3Zh2z4Vb02q3X0XnpGNuVSBIVgdiwbOcYgCsa9EObfT1vUiddLgQKcC3QzkMtGutruo/CxG1mxbdl9ja+tNW3Y6cfnQ8NvmSOyv5uH/2+TMra+YvJPaaRCTtR8Yv3naFF5htslgl8GtGQmClxBBcKDW0hmyMCvyKc8vfkGU5hIeAX+Gt9TtpKfBlQTQUp+n30Uf05/h0NL9sugl+vo8WwgXGoXU5df1cmw00w7LxVOwoxKf9UVs/tXBMjDJiuBa2/xifh5uu6rbiEurmYlZq8YdmVIjZBmH6GMGoBgfZtGLTKcQ9arw/uh0eb8/pn6MmR80shHjDCG9bOurffN75HXZKUbbN+ckgPdmc/6HY/Ox0koynm03BAojQUTtAIK8sF6LD3vf3COrNUG7h8NgJ3Gan1OBweUvxQAIaufCGOCNPOfF8t9FPT4tgVx+LQM9YL0pxc0I3vtqRDrB2BA+pYUn0tc0sPp1NYiDg9N7K/SAJP3KjsVkd+Yo3s8npkdOJOxm0utjU3JjVWzKNh1AXerROiO6MArkTtwWN6DeF/tQfIRIdfSKoOt90t8WvPAZ8xFzMd9UsuIsjMhdwy7CRt4TmQkUrwbETfk32CuPPyL41JSMFhrNDQYzspdWvQpS+hjRzTP4BOaC+E67TnEkMa1d4Zdn2hLsLafag6vYUWrBWV94myjO5rvdePZeO7XcZT2esUS8bZkmxCeJUXkdv99JKshofRCReoL8PejfIR/yt4OstqmNFhmw6KVoouuDbdAi+XdRDRgF9IBzMRZxMAtoFUK1egSdzMhokI1V70LtSX9VMzpLz2YQomhAKDMYJCNVnKsMvu9tt8ng4fPXSeYPhiIBEVzpIrBX5ZWnHiFOu9GXkKpGRbGFKi0dN7O4ou7up/p+6fv87/LNGJZ0EjmPHNx7311RlQLkVJW9uQyeb3eOyvvLHkFcGp1AW2by2uQQAFfMHEhdxS6f5u6630cIXmN0ubvUi/5yq9SZ2b6AWKXkwYs8Wrg6h1ahJga0QdUvVjEt4Lyseo7qCKSzG+P58eP9yPkwv52DuNR/+MPt5fp6czf8Yx9vn8/HoHL6PYZPuzN9v/8uxvp7zwRhLQzuWAcEf0rGs8t8hqKMdWOemERsLERoX5SEh3fiMvocW/dIisqkdtlGkSid6o/txaRBHLQffJBqtvPHIWIVgjYU4tZ6sBBXMEvJKGiHEMcQbnHF58Mdvi/tYioZ2JMYbCU72ekFXkHuQUUipjvn7a8oHBYVRX+Hdxeb6wrzSXCZZMmW3K/ZUtZOcvZdLP+I/PpAdDv14h3+bq9T6m+vZzJr8lH/tKlTM5Nv8JaNpOgSsnT0eXhry7wdJoXMpU0OuU/7lYvwbigEI5J6DkLKdcCQxssLpLhVmF8kZQcdJGoBVtts62ZYWgOZzfvHCX7fMq9d8ziBHWkWi0HyO/bRxex796HBqUhveqIyJjrmv1DbBXQW7ZccIA9YOq79XJcfysGIyDnZNmG3H7cgXFK2EU9FyppYxrddYyxstH1a8b1yWCGLuKyAtkl2wjXZObVQ/EHg24S0CvuiHRfxlPS42adtQMcgnAKvwEbDgvbbBR1e7wHlG5WR/2JHs2p8yCcuKKsgFweddQCccmo84PhXvfqcy30912ASsv5Pp7kXK12YKoR3YYlaLaeC2HjkaTgvqBfPCe9MKglbKDcxMRhyLJfCAB09aVU9VbYFJmPHlkR/GBmxhkPKa0mV9nsOOvAJBsq/gKmeGgt+cmq4dZDxJzq5yvoiUhh0zo8v7I3uaQxd8FZtOKeZZpjiTaSPcCpsQ85t1NoXUA/b1j+EFcYb6YPDvNnh5w/kYKQqu6HaxHDJhQoWz2egUUCXUvqw4R3r14ZlKo6meq2dagSwYFDs6HXyD/SjtYRvr0Q/3mu0elD+enZ0Bv1JwtuUWtg3sjmmgJ+sd0zNaoX+rM0UQf1XnSJo163V+gm0j/VPV3T87UyxGpJ0+7bKXeOd5p+JujXVfrK5KD47baqDtQIbJtFsYbaBHqtwYbK2ruHldsQxzu2LT98lxV3o/vehNnigJfGfaSJqr93780fVutv3FgehgewgpB//qZZTytiJwP3n6Ooj74Omtzug0SCeBOqqD3kk8CDjwUwsOTjv4FY8fhI0bpiPyDpeOsuQc3ZVVJ0oGv4gh3HFvxEZF6KsOV1zS12x+ADJin6R5yNxHUkRbrwU3ik6S8/KAo8LzQ9OcS4Lb+jHkdv1ydra6Sh826EP/Z/lwT2o08dhxX0p+O5cHHMESp8eff8n1+ON6rsf7sXz4gT/85AyhhMPKEe7/lBvh/i/5ER44HSq5s7LDH+8t71A+/MxN9Bx+4Ro/6j5kmqZXDQlnWiAAe+clSYK7G6oLInTou/2EEbzRbrepIpGR+9HPzSZSTNW9Opqd3qWStNV/Mk4ZVaOPn6ONBwpNnAlCN9U7UQBc3+ngZFhYYI2prEc/NnN0HBb3MLs8D0Kh/Et6uF/WQ+hMUH0AKTv/gHiLrpNb5eepnE6YOxCJFjR4rNiZrT/zXtSjdO37UHDHuSSb3vVsc5VNoMTQUeM9fzmOrqHZwrkarPAaB3ELmUeKPc0BGoKTZNSbXAX6pqT45MPeCOLHGAPJXpBdpJOp6Q3kfDGACFh+UCSvoGbhLii8FcTHd27gdgEsy5elt+eWboU7sjxlRar5ZIh/fjqJe1PhHw9eNnRvMlIVn5kRUxjpLvNpKvIFZVoMjL/MDKCOSXRztVVJlhFDHSJDyfjPnqLekXO4+NddO82IOq8NFgm2r3OWxBHFbdgsiJbhYvN60fQqwJBhI7anjsHxjfKW/FAnb4nFhhdMli0b4qY8KlPaxMn20ajJ7wctwEdWeDfe/751NDka0SPzdluRV8tuImfTaQba3jZ/A8rZv0GZtr1tWH4WJLTWzRIk6mVB+T6KsKJgJGfA0oL5E6TY2VFKe+MEKShpLao1akjG3Pd3WwiuZdxrZ+mdkfFi4UW/UdSZkFdqlY0Sj1cppyPYvqJzAwJs88akAijRFmjdYz4JTHATY4Uy+1LvJPL2pf5KN7UvpaeroAizy3IzZ3+DaiCrNseuxo51vfTCpKMN5szI6pht57JdOIZg+KCX165PRatu16yjpsdHiqIm3u/paYzR+n0wP9UZGuWWNVkatwy3VJaE1ZtmrNQcRIZgHWwtoxDW5jkzKjxmFKP+u1Cvk7AVUkI6Zkpl2QDcuVDP3rc1zxuanTZgDX5kcW9yeuHrsyTfIKnnfEkHrQQHOaGamI7AmzhQPGEjMsoAX8rI8quM0MCDb8LjKBmNZ9P3COLjSHu+yp9qEvIne9dqD9h4oJHsvTgRk/+wvNJHIXZb6lysu/Xl/wNMVmN4MgDaScWEqVT87KFiTzHsD+VjQTVB5uY2evXmfsBRXW8/5YRP4DYwSEafbrelo5dp+gnIRzBJ02lrEg8oMQ/EtOudYDqZmOKVYNYYDl4eYyojyi6VBZ/jATN0qIEYncZBBgqNS4iXpfBbkZtRP6bMSzA4BD5PZ+cXwSkGQGxlqnsMhTYbt60D7lgBBPQmj86c4CdLR1AgPRc4zzWUm0dgE5PdfU+v8vAoX4rkR9tY4W5zu/ken+3PIx7y61pj4+O8Dewkdp/90awftnCL3ono3b47icljGpOTYlJERA5t7MfsoXFlQ3c/OBvwY9sOFJ6P/0h2m1hfGgrbSEVH2Rq6RGZrsE9o2/D//T//yzFYOTRMZkiwG4VUj4qJ3Ja/KqGjKgB02KzRMm2FGegVmk+4TBsTjF3gDR9l9XgWvXH1iobLhmijRaun8GIDfLMtqG7z3TGfQ+0pxKO3eGi2lhVTWSdPpTaXlTPKbiebVTaolHFEG9jyTC3Dxn9Ru4NO8pY1rZBMrXgwRU1rhl8/n8JQRbcm7dfUj09m55WOTcjHET1rET1TVGk2FuembeN7ZTk7yRufy+exAbGfjfsaA+K3yfko7tf2eroBS+rax9yU9dMd5DavexOm0yQ9Zkv68k4qZ8ILI3ZyqU/xV6YuLc4JXDFA5b192a1kq4uaBsfTWI5BiFjSekIx6sPNcJS2Tin2Y/hm0jsf9uxvueSlP6yXJy+1GL4l+oC852F4yGtF1T5o8NVdOk6T0bTcG3jLNZTJu0bmzWCMl4f1vI8OGegbiQ+htp+r9QEZAysJkN2JRbRLTErYz9YAxrIgUM3cXN30jUkvuPJaFK0caIr2orMzy/GgF8TjzCwNZEVWrA931c7DYQiHHhZAg29b9tu2ZGTZXstKpGWZu5OUNyvmbpSZYGVJzzb52beLZkuCaHIDyVBlxD7KHf1I2usrh/ba4x9j/J7t3/bf/hqMNrajjR7V8Qixmd4l/uSliqXlHvAa4tNUoIi8Kk5Te8UvdYvX3dDuWMkY8+7xjhardEGLpu86+jMuIpAnoHaYBXjniDUvYBsJFfA2CYdFOHdNeduQilJRUYl1vSKvkKoX1WDTvtSJwWuhEELCxCm+TeJUkIjdX79POSJ4zHbOiYI6Nv64JRe0G22IGiGVknXTp0KMgpWb8ywFqmw5gG/B5KGwAAMUg6q4m0Vu4WNbIeas3uJx3GVbTey1I3lot9tWMaJ3jgps3oQBEN+tbwWmBaez3mAAmWg4yvkSWBWyrnbuBo/fvf7LQfBs7+VusPd09/Xh3rO9JzsSGUefqccQee47BrLBSHaT7aM2hzxut47Xvoub2Nn8ct6fJ/P4T3ETA4BJ/OedN3tW8CAOCcb8GYWVYW6KEhH9QyLI4EMP1yKqr22UfxQ2LM+F1Yzi4vJH1aFZDuK+Aln2DfFYpAcF7FGMj6+M8XWDsUgHhVAsXxOJxYToe6VIg/UyMTn3Ksvlcz31uNjbgAZkOIa0NvzXw3vy19paTl+NGt3zw/RTPJrPFdMYt0fp50azxd92po8e3H2wDv+3sQ7PabZQD97GjoszZ7S1EdqNTmLHzL68Rw7eMK900ptcaTVcwINjNILt9pQmZzQAMrWuma+lPObiIuMnO4n92fdIaCcaKOHqvWujQatWCH9Xv0gEwfUOpez+Gx6/zfBx3FNCE6A7rYSm1XQ0NqpfFh/UX3aBOuFZV33DKymbz68XdulwfB9yo2bti/58jn9kfSsNiYKeqlEOOcPUe6BXkEqqbEtxbAmvgD+sKA74+9L6oNajK8Pf3iLyUXeKPzjvap8/f3a2x6SY0fc2MvUKBNF/zNTMp1ebDKzt8MVTJZq+fRpaihnePsxntgnj4l/z+bqi35BiBr/Rn/CR3fHZdwsL5Ycphrt5s3TGeH8rdEr6ltreoxiS82NtrNCEbnejWTseDu+7GwOnUi0kBOsmiiC+GHY5i3oOWyT/kpq+ecZVP4russkQRbEp+FYSr7Wn6nE3DWxj6o6SaQIJJtzHL0wrlC+iBxR1H7oBCE0F6tt222TlcS+LOWxmLnYhNNhuf8AkBaqHPooR8zl9jiXKlGmvxNzitPSrj6nXbBarzUbk/WDV0mBA3lPX7RYbYzJtrWPtPsrLPboIyZMSTZ4pcX+UjlrEcOKGREp2AbxusZKgLy6OSRb0BpAr7grlkRO4XjVZCeiRqW2kJw7LKyRGNZ7EOheMaj1QRCtLQVCixD3nikaD7aXIVmquIJWi4VLrNJmczhRFJ0Vom9LVCwIpcLuQkftY1+D89mq/2hhosNsN+aCGq6v4OaH8I244ryHe+lD8YXIOLMB8rqUNizFoSA/i+QHt+GzbrbvwXR9x+GHFs3Hv6rGcJhyu2hoh11FEv93s3WXE1DyAg62HjqaT61Kua1xLrA8+FvOJoR7MvY5144EvfrF0gCeMe7HIEDWMJFyc/YwQ2KMsNHUz+WZWykLMFI6K5XmEuLNXVBKYw8JCDVe0PX9QP3BjdbV0ZEVsG99UW+30IWcOjLfUQTudQpJK1lqg/Bh/GUOsZDy4PeJfpvSyqf2XuZ+iM39bXSy9Pufbgs5OYgVlkklBnEe5dJoavZGSmLgzUQNkW0qgRiUTnnJ16PWlj2ddKzmIZdl72vZYaRCFsX1rPafDKs5tICk/8n24x47PQaGWcwAQ8qJ9uAYLu+J34OSaUdLf5G0SbeOmFYlIH69NGnbxT3zMLPMDDNLGq9dmbrBV/aUKGWtDnDSJRbD2BYxe0HrgKgdxoTM6WqxtX/Q+dvgw5rbcx0Ab3xCvtHqtmgZb5NcMJq7aMjeH82ZU40Hm8zy1rYsF3x0Jijiw4NP8Ov6sKAVd7qIUyIJh74rJC+XAdeMhaM1ogNKZ71jXVGL6TjOrMstu0ZvsIPVl36O5bSvZt0K7r6QVqoy6+m9CBhQ+7JG1uaWmROHbPDMBOwrcJI0awfTGoO6FVqxZZ2cd1RupgiGRo+JJIQV58HzSG18E6mqjsDbqL7nSCMeAS8FQpB6skrKaV4Xea+HwSmsWTClyI309BuY6qol/uVbf76aS4f/bXlRgzdVjgXUy3TQqQYV9EnlFoSDRM5cfUQh3oRAXi4SVQXzlJ3L98AN9zRTKk5mjHkJxQBGUjdg1gNN+k+uMYfr0oDZ+lFpGuywf8KNSyZE1vm7TzR7rXhfLLyJd9/vdRWZRznXkjuTs78kk/ay2oDViUz1SnWyqJkpixXuIHB5GkINWHvayGajQ4z53ZLYfnuO21KIViqjq+C6KnibwMH7aG4MzIT7ugWjrsq3WxrLtlt5er3m6e76NEdifsqu5vmvsba7F99vh/DKdffaNumDA6jANHMrAE1TZUnD4DL0LLKo3jLOP1fCwkF9P6bmzdpFrNExjVazZ0sug2LFDqvNhJIUx3vonpOTLFSH2rVxkun3hrKsRxmz2+FuvcuF4itP6qm0de+72sr3EN4R/7pvZHF/rublwdG+0/7kTW9jDr9/CPC2osUP/ZKLbonZIPKOc8D7qz8iA61sDj810XOsbbfHMuim/1+bO6gnl/6zbakw9tKbbyYz0au/fd58Ge692nu8q4QmDTQZP9l++3H2ST4mUDsC++3lP/TO5gneYrNuwg88k+MlKOJLF8YiXlHniWUExa8jt0lL97J07DZ03j5ADoy2YOh5IzufGqaadZE/IZCDuWxGdOJ5nPOjqmvhRcXxIeoLOWQcYfnqcIHcQqDg6Z7vrZPQpi8hkUome+NCBgG5TJ3+J4zEwgEPrIWSasoRBj1otNdeZvHtMouBkBhbBl2Ai1gelakw9qbVdKA4zmWbx4Ay8SHrBOe0G60QRM0ATO+CHlQ59Ry4S7B2GvWREfcWD5DyBqYAkDXPhntoE1njgZggLVldzpj9QRfKElaYIa7pwpo4x+OrLBJLyoTmh2rZGWJLcO3SoAIa+7Koucv4GVoYxOlpQr6l2FP8gbpAN2yyURMuMeNB0ons5FSiRYNOaOxoGxVmD0zY6s6Pt6eIKMemglXLQ0uJPzukdQSd2bFBDAKReAVRqGnMO66jgrLFYWA+7EGaMhRYfwK+d1/CqtanftEAGgJpRPNg0E1jk7SY0YAKthnX744huuqnLg5ukILk1xzqgKr+qye7YywSzGWcO+aXq97SqZVbMTR0EdvN69eZ+57f45FXn1f6vcqRB/ksnIP+LT7OUgKvXX9PZ4ewkFvWU6goLkUqIOetpOulnbV01yfDb+QiCruHJOx3EvQm+bs7w5RPGU5RFzntfeyoQrRn1LpNzvHS36JmGXnFouGyqhNAhDAK0SGhL3C850s41TdezuqfVfe25jvVZV0datcu/ghWL8yx0sYaXlOhShphvAAcjnHXd0tGSV1fdr5zhMf95J8zRpwIacdpxxiDAGaoD2qJGoxedNHXu1J66kxVkT+Cxn2/cdWOpOE6VRNkG2pAOxwpFxPXqTZolsJ+NEzYS0FYVabb6GkIYP91/8u7V7uvDD2/23+7Bnfzhmbqe93/be/18u7WBkZAr6r452H2iLk1Vd2NzfYsd/hVuKa4iiyeXhL4t0XSw1jTj4PTyisd3fgDhrwKFJbHYDSkMxd74GZ/zMWZgSwc3NkU/1t6VJldu8JnSxYOiiwAq7p3aKMR+n2GrFxDU5Uu5PYgbadvhAqu4M5uN+x7cmQysk0pZKQFgxba5TJI9T86QAYXldG3DGLIfAWQEhCViK+iFMTQMOzU57fLg2044b/2xJE2mLsdkqghqHkDRB0VEi+RAVWxqBnL339/svH4aHL442N15Gjzfexa8ebnzZPfF/sunuwdvbQYSUvTGfbXUlykZwwLX91vc+8Scn7aDo3J0ugQ7Xmx4lK2BO2U8AVfL5vY0pQ+AA3M0SMguUvWfOG5Sgfo/hX5zhblNbECf1LXQ3IaLYXuOGKz+RV4N3S6zNfp7ew696m5UF9KDae42UJAxcRsUup/HE76maCldxneTu5k/lPCsXOpwrLlNR6OpjEd5A36NF+lADSU9N3MN8Jy+jEm1PQEWEcEaKDYTHaMUAgdiNhZmEqP8Qp1wdfQ3sTVnWe7eBvAg9jdAfxoFYadjG44oatBpt9th8zaZ+tC5FyLSV6znCdpIDa5Igfp6/1CNp+gOGC7TtEApCzPNYptUqL7eZWBO0MZKjSYQCCRjZLUQfxkjrHhR097kHGxn1TX6ESb6kdw+jIeECaonAOcl3nIiO+UgryvzJCyiPZ3gtVRq1b88XZ32tGE00nsilnsBXuoTx4AvN0E2TwdH9R46pghuZCA08P4DN6OWMUmBcmUkoKBTdZCdTlKy2oCq0wuo3F5hB3oWEzpCf4EFQYd1RRIHA3jnwAkeYit11DO1SUraUTsD2wAyzZXaitF527WVh5sFeJ/9E9zOvp80TMyZ2iENvqEhHBQFbg1/nxO2RLBqvMWVPmO/iWeYxnjdosrF02UO8kpQfoRXV3WpfYTtzyJIhO1SyQeq39KkICfytLkmF7d4RS1Im0dNO/qUzrnwCE7nER5PJuTSuSu/SU73JocmWdG24SmAvgoq1zUI03xeuAmQ288RLpO5vid73fAgABrSm67Xm2sbeIEVK2amYiRdomwHZMBDtM2E8AgX5gwCiFQxp5DZRIlQSccnc6wfDEyEwYLPEFU6lOMd8GNhkmFXaFEJkr0iXPCypHAenBYyPrFoxg6yvWL9QZ6g5ybCfrKDlPU+vI+LUaA4JBeJhg5G+/32TWLYe0+h2DP7S9sp/eEA1o5zV46EuSbAdkW/rK83NUFkNum0JyLkawUrmYCosggKRL5AswgxC5jmgb2BWSPHVlVTeZrQ+e8++HHdyVwhBIJ0V6Un/T2ft7vWxXr7OApq1M/durePQ6MY+7a99OSmUZSnaxGMx+kMtWBPMCLJAfjHiEgPVdvTdPyQcpWgvfyaDarVVaxykk6n6fBRyy4i/Ki5zYv83l7E/dkgPrDJ+1u14dbulpN+s7cV1wO/3u+MEspei1/1Iaq+V4Iy5EPAub6rfA6K689uiqlYM9wD/iojdyk5bCEYX31WokX6WWNN5aktvVgVPfIN0ICA6kmciTuZORoYaR0OBtewQuLeoijsSWZ6HJ27aiBBSbl2qAWxe/qJyU9fZiMvhalPWPilKrqG4D+bwFJE8NcrNTjESVQ0YPwlgP/Xf4URXAIZdLa5LlHlnQBk/zhC8e2UYj4vYeHK6UkZ01e4UW90SwAtkHui8pzhKVND7YKQAHpogJ6ShvHQhpF1vJYfm2YpyYGxFJaMe4q5v4w3QTKwvAZdHtkJCw/8KYMciYaDIln374cgLDO+QBGQ5Svw/dcSCcWfCs6SSTZto3QAuTFOOM12kI0hCgOb1/SwL4y5tYXxtUAJNrJQ/zO7zedlS0gZJWJou+R2FeCYR6Ebi9dfcSHiYiRA3lex6YXIU3ZwvWwNougFocTdE6/prxQIbnW+SQrIa12XM8w1OGapsramL/MV/WTG2ndUk6cYlx04ZONxpIRhed4C4RLCpqGCXx3ATKdRs0IhwsHpRWpt03QUvVe14u5t+qWOiJyE46h9cgJRrB8P0tNPLRJbXyajT1H7j8z6iS861nWGwSNPXc8RRES/ClHhYDyog3755yn3FapCeFyGrzA8MGcU0AbU4jYmFp70epOk18IOAB+gusTwqoOyjkqPcA77ys3Siy+sFRcjLXxd02qXHAIV3Ca/Qu/CmgrQY1qCmqNuMYgK+jTdKcOhIOOhoaj1WsNPs2SnTOIZLwMnTbYJ/VgVNzbukQDjiRKl05GUc6T+Em5ItkzGOoCnoNW6rcr/CZ7u//b65f7O0+DF7ss3oOddUt+ogXFl3WHmhkHQy7FEU4mMMMToABIZmCPgQEQk8NsAexV1bbJOT5JzAsftieuASTA5MgXYdZjAEZxVBUKZjtMx8NKsbFdN6AFYnGOhtqA8Woa+f/ho83bn6Gi+fffoy/p66+jLxrPjDsVDDD9gB6o3QZMW6vlD6JJfKnTfxTqAZ0YmUIcnRjoHa3+lgNSFzNDdRw1Yt50SYjOE1MGR9bH4DRI7bIbwX/MNcjNshvBf8w0TI2yG+I/5itkINkP8x3yFFAObIfzXfJsmZ1AT/zFfJdb/ZghpAOA7kvLOcHxffYP/mm/wNkkzGFpf/2Om8BWUIFA/vbRKvrSG9y/h6/1Lp2cEzFABQcG0+d7KrV03rw7E/QYg2m7OVlDxLqfqySIMV0JYyTunGNIxaDVt5Om8b99d2/79zvVCodv7o+OjI8Ca8OjozioxX3aMEycZkBO+fIVQ+iA+3/0yboS/h2s82lq4eQRRKNtrzTuYZg3CgWPHTvgTiXXCS8aIJ/lI3EgvMXg/BjOR4PAYWfLFTSKbmGPqi22y4otjJwFO3CDzED1YlTuRT1A8u2Fc/LsUBNeNiI8d5SLh57JlUZ12u23DgCOY2LFVHlCIu3xwFZOdol7Iex2wLB/LhG4yEkzKw9tZEc+smMOLFRPtGeBpRa/fMvO61YAym4vBDApNmTo11UkdJCjZe/gM67BDwxzrmGU65Brmkdp0T1IxXr+OGYyR+YEH0e0DJ9JNqripaYtMIUKpw9kBmJBbK8fUQya7RCmUQbYZeiGtRBxQrF7hvdQOl0AaIgDAcJj2pNu1A3hXD14YNgB0BpMQ2BdwvVX70uM51pqKiX1nbWO0YoL5AbTxrAkU9cwN8G+6bfn+nyaqOhlAbN68z75prUjbig59txL4Y2gEbhifFQOOhZzQm0XBm+bQol03AtGhZfxXDEOEIe9WZC2FheRXATyC4Y+y3mVskWvcVb6PlhNnoASUi0JdVvKcCB9NXhW8HkS6GsS90WzMGkli9k1WFMIs31MDhmGcxJfpJys5Sy6dyiJC0snbmR8f921hZtJXW+dMQ1ZhqUHNyviZVubfEAaPTgTC1HQtYdWWdq/JOVAVGwyBswBfYpoTnZOG8FESt40+dcULjduwBKkkspBBA7XwSurqMbb0d0Ey5DzM52x6BTHm1PkBXjwcKegRWLXTWz7veBuk9lH/CWTLbEAf9ui2RIYfJjFYCTFccXP47xwyC7Q0OFlPnN8oZ6v8J3nhYIXsRS2wEzcioGKKCHFAdWs81ABC/AOO2I5OYWNd7bBQJ4CZ4E6OKJjP9L13As6HGr+8MPEBJQ8Vz+XxVKjMKVzeg0HcNzcD0748qcG4YzzDRpHAIEN4wDFa9nRWJ4rpI85TokHt29EUC0GoDEW1Y4hqezFyiNQhW1kF4MRNdrlT7TQ1s7ylNP9WcJ9yGTopPk/T0Un6Zfs6n/qIC3TyI2PogRrQXU2gjStYe5x8gfiFq6u5wZ3MwDGGAdVuCXwfvKGm+wyNRq6H6JrbadWyPLtyb/DGxn/e6nYtyDBCmQDLjl+DF666p7wPmiCe1X1XV67w9iG4ZUpCH/V37Su6gCMMhjxW6NuTg10qbtfuzgp6aTbH+hjORp9GqosAz6l1IuQ/dedxqlH4BMxq4DHrkqdTf2AYkQY0bXLP1rLe/VGMZ05iaOHflqRZ8F7E2kIFxHkRm7nZkeyTSlaAOh0wRT36tsO7YO5CY0HxkDBzk8fCAqmRdtgtRpnUlKEcg70U4U8kALdyvTU9+2vOP0wn677PH3HPyJ3Q9bs6hpDQU8Unc6TVZNSPv0SYgk1dJ/htdbVH+byhaP+MQ94q8QM/IALSzigw4tS67iyhMJspsTrLNE/o5Oggd3cIQs4r0U+LkqXa0B/+4r4HalK0bAdF8VC5NXyWZcrmujxR1/8nT4A9a+X4ZctyQLzF3RgKnvRLqDlbyA3i897pFYaEtWI1g5z4ZZxMgMOfgCgFylY8HpC1cULBk2KTmRYfy9C+gnPGgPUcJfLA5zM28A062CJ73YFuO6C67nUMcaQn8bYbQuoQP7qXzXOCH9gRFC6cpITqc8Bk6g5yEMvf6rrxXTNVm2saR4V7rsZeO/eP6YsLi5hQY/8DDxIUORiGG0uBuUuJfP/VTYCcHQBCdMisgrZmjSEymzrY8ZYbcpiHCbcWEJRxLcT7xUz7a247IcioKs8p1YsTy6sjOfNfuyjH51STHen66G63sb357vBZ62dVYRuyKh6vNedS3L0Nn27Dt9vbnYQVlRA6BXoiUUFQqUq7H+jYzfM5/XXv2Hqi+v32/PYd0LJSakQ7M6LuudjBfC7iEwoYfDN2dMTq4+t70c8LHbOaolVDh5jzqxu2w7WC7j4HQcn1CJ3TCXEEealtxHlLj0uTc+Les7G1J/J9WdRNjvpZDILIPgcmFh7xHOw1sOV+flqf/YgkFyUQHYuJdTO0YLbHYS4uuwTmQkHbVPxWAcMOG+s4t6GUZsbB3xICx55cmWhB6mtSJzv1NSdStxdmlTZv3XJb0GeswuQxX4U/Y5Wk704j6et8EjqDRZ4k2HCW4PUr5SEzLXz5mgiZGLc4hmDI3ujF/n0txDTmbfXG1+S9znkLWqvcxACXEDlYtrpO0Ewdz5cWY5JQ8Ye1ELoMy8BH/mYO8NQJZuj5Yss6RzDzRqYlHxVT6yqdTWcnWM1xsxudpTqkLkyM64npn4mo7LjGkXbLAhs3a+uUxQK+QkE+hVahAn/Y6+siBVFSkGQ8dSQc0YqTfCUUf0tcV9AI10zztbAZ6qTM+nqnGLoVaIYn0UpxorFLQ1XH2lgWOCbTAXvx5V/qGHM8E/XDrzSRYkv2NLl6NAuCrCXwo+ixDgH4FECsGN/AL5quuBz5UvH8AA6W2UPJmeMcGkYAe++dqZt4lvqr8HR6q0yRyWyTpzwuPCJ4scV3CfNdPi1yTscY48iEa3Z8VnkbtunfzepA0DcJmiyXU3XgWGtqzVztLrfZdsMdOkhkN9+UCJsSftZ2dnRiQuGPrXxhLo0ZBZXN5TbZuhkNoD4KFIA+j+2kSXkaQFXy+ZY4l6mbbsU7UU4wRhDkKkI0NNbR53KM09NvWqRixWSpsh2ptWtxfW9qRj2OPlVIZgUhyTBiQ9+kFdKBxtiPpCdZcYga4Rk3F95iZWX5WaVZ6EPq8hqlbADPXe4v/+xJGoInP4nQfRLbDumhY+ouBaLoQUT365O1kkrTf+uqROGma81FrgGGEclk01QP2Bbnf7eiFJMrP8YX14EATq4oZBy557SDd2ovMA7lvk4hS2vnzDzWjZGOZBzeJZxvG2H1ZtCbnqWTYVfmHJoKfHcx4dCKFH03Cr2hrYi17tDVv38Lm+y8Km99Pz3etbyzSAdlPHZeJWDz0znFksMlA2+gE7rU1RT6JlPz6UAIt5Mysb6qUGI3+lSF4E9GKcIoFiVEwKd4E6RWQjUSxtBNIZlwcqZzkNGbEBlXY59IKApx7POvEBVRdmvHH88vTOuNbunR7Jchd8X1HiTarBbkX8UYanVirefnGbkbSNP24EXXmUbhBUbfME1pq7UdxTqWAatR7DghsPh+lr5yF59vyTWXawWnKdBQK7XiH+RbjYGLiG7mtF6Nb1JKKc68TbQURiAs112jDlQRVYieochPjDpQXapYWYyhykZAQTaNx8KyEhH1cjpji7ehaqe9WQabI2uwp75lbmshshxfy7I4dbe5yFl4kMg8w9xEtfaVejVOQyJKNSICZfq02qo0SiZJarRqFdpC30w1tGfa6rVbV3vmKtzoGqypTStTplkPbzZjQmo0L+vS0ATUo4WTxDJ1bKyf77x8uXvw1+Dp/qv65tV/S9PhvjoNYNhRZjuCHgJbK1ZVxSN3w+y0BZ9aKX0zdq7wlV4dy3pMhufSI1Zs9ye983OQM+XJyBSR8cl00htlxPPgn4oDin/oN9Yj9b9NcOAaxI2NpjuH1xi9t86yqCaFGkNOHRbH3pEcBDh0apZYxFhKmBfpoL9saF1R4ClDYkELHAJCu5Z/1Fo2OLqTJsV6QJ8ZjOIBTlhAqCU2HIsQw3SGsawl4NsgUXeqOkocqMcEgFOdHcTkngWqAHDiovA+irJiAIcgQ68jdLgBgpkxNabJUkpYOBVbwSc1KQhnBSGCIHwbVgSaf5Eo6WakfbhMGA90DeNUqlNQucDDF6cUapH4INH1WNltnTGMwoO3lxUNAgJUXMb2UeRAEE77N7AQvBmQ0XYiEjoVd8Ha8xVdYsvQwdMkjxhoPNriSzGsGAuj4ZSNB652JQOyy4127umGrzmJE/jm8TPi4Epc90ikIV4R3pUDcpGCFHuQZukz6cwzuHJB10oeWEpSOu8lo3boX7KNtiUzLAGW/3wYgvB2WmMXdMU87LMpwdxUoJk2NK2KDIXI0UurJjaNPNOHk1nrLFsdGzsrDCLIaPsYN2HZQostZMVYQsT9ZDoKvVUdHHkC5RL3qy5JKnZqObzGZ9MdxTZ9XrYIXdG5knrwpQVloV3FmfN//ef/5RRmjgcbOPyFUUjo7A6Ulbm6QQr7+DJJZ6zScJtNeyd7YEEBXrr1zCalqQHLBEIj1IKLqekBDBaGTqUcaP5vt3QJbEprOsB5rYYwgLHHvilkTFsL//G+mixFeqqmMZ1+1kZZqs782NtX+/uHLzTfdXiw8/rts/2DVxZ7RbcJOJSDw0+z+6iUh4AQUoP4S7htamxqwlIIWcHH5lBzRWINCkGwqexAzTqeoBPfrS7eYZb1cbFOZagKxSp7WsgTsGij9WRA9Plos2l3rvW9Ofr3xfhLZH/4K3zQTJwueQs/F82POEI5O6j/2uJqDnS99Sh4hpt/UnPfRZDa8+lCtCBrLehyby0F40GV7lLDHRZmy1V2pt3Gl+gqOuuBe7bZy1v+EB386K04THtyWjIcweWvmNnhuKHq3KVOo/aP0QZbyKueX/WmF+3eSdaAyi1gDB+219fXNwqjTLo2Ejea5cFc9Ly+dL+0GpM2ELC1CSVF7dwzgmt61b2C8mk6VsWUHxXL9ZCAgF2YWEdNzMJXAHmrm36528AqrY2mC35VdmWX5TZvhFJejf1Rh1tO9Q4GtrYDE3KXh2kKIfJrsXRY1yHEU/hiRIZsoBgjYJgOlpN2u25OZNFFLUUbPb0vYQwMRc+1IA8kKfcU27eHYnAm0+CtVPFM4+04jsuFIxIX8LX0vcLZ9k8Kb6ON9j31j/p5L7qn/vvDsQ4BSma8mW3Vmo6BgJUOQMX0HEt/tykxPXtNco+AW1xsr49L18JMjF5lBt2uXiEGAlGdNrkDWpO2xl/JwcK5ZKgJoiL8x9lu5iNz8I/c3qxs44R+z5A3r4Fa+folEjHx+oBjgfV1lrQuIK4AWRGabYePEgYepYHaWFjSMo+NpdVsrHwBD95U7J0aBFb5momZdhXTsisVJgWCkXdKJFp+zaTslhXTcqsVJkbFMLUCXjAelkA+8i49KhnZoGuqOpWXsdrLLjbKr9hTw4/XBQz29W2DyfOWZ3byPJ2mb9JsWnslboP8KnKlNVeQ79Oe/fM0OEwDKA09FAMv/Ppz97UrLMFbqc5KApf6xC2IV9ha0rF7K4E2AipgWOrSNh75BbRNWdxXEgzqJvHeKBkQopzwUOkEj7KtK6N3d470DPHXk3FYUBzTe2ddsHta5YHuq1ITeby920CVJxKLRhCrw/RhxWFsopXChRSteA491HPQ1mloAVx990xxpbYixZ4yNAL9H397l7xAnaPoowvE+V3yNYRZWuV1Swj3WRL6K5dTcFOlQL3f7ZVUrYfi3kEIv7H7FN74sqmEI7VQfIqRg0eseOWIv6IY1Po4I3FpUJOWF4038rtw6xYVbq2Uu5zqRCFKsDg/V6JkEbdVD2GU6xvYvGUQzTXZpiOuILxpwTq4KbCZ3czPByY0G4N12HMX6X8FnWsySKZXDbKI8Q1YjFRHcbki9PsKYkzkBg+F8VlvNgC5DWTldPxmko57lCwCvTiL+6OFUQtyi2ZNzYlnqvwSsY/sbg/TJA6RKMoTA5DLTLT5klCIrGrsFAPtYG+KUeNWMPQtvjAwkTVJGckUJ2abV3ogbmiDblRQc7JHVFFDV5zcoOmmbhSr2khSN0bQFu0N0EZGp33M5MmBJckPz/Ze7n74dW/3tw9vD/cPdp7vfvjL7l+7YY6yAUsRbtmkyC7pPn/1QdHmX0FcaVR2HIGk0bzVdQlYrssKGexUZKRckzzl0rdx8UqtUgY+91yJWdgsmSfEclBHpb74YrcqF2KYjbigemHJ4IdI9Wq+pTiNcuwWLxmqZGWDvUhG05uOBW2WL1JVCv1NXT4JJdWADLjgGQeZlcTXlsHLd70PAJFnON8eU3qw+ruL9auWjDkzQk8bryZ7oGilD9X9K+N1R/m+65LCXHc5xkM+v+yByZ6taGWNcv+PWSak+Q0+fT5LJ/pAOynW+JGuaykRV1c9VAWS6LikfcvWJHumJBrla4oTkFMal7drbi1b5kKHcUetI62wW3yV3W6P0n48n7M1s4kwMqEm1LHAwzz/sWKYQk7ApRdP1H0aUmzpUOzs7cG3nbwaFG/aKuYOFWKZ3oa9Ly1Ueyrk2lhf/1eMpwU2ob3RlA2N6nRBqtHyPnITte2MKbERO1UuG0umCkGNPcMsba/nWdKBHZC95lRKVlx/KiUdSJpDTonCJ0ThcR5zFBPEmvDFStXZrI7wvfRQB3kt/3x+y3NCdaxuzXuZKE3MTwPnBJr4bp6KVQRfN88fEFD5MZ6B/7+9r19uI0fy/N9PUertU7HaJUrybM9OUE0r1LbcrRjL8knyuD22u5sSyxLXFIvHoixrLEXsQ1zEvcG9yL3JPskhv4AEClWkbPde3Mb+Y4sFIPGVABKJzF/28WXAsF+HQIsJ+PMlzMsP/X/Z2Nj+/i+9Pz/IMddpMRp72Qi8fc02BnX8D/6ZTDmNTLVfsrWwEUrNlih3BHxaTwYnkurdkbvJ0QiMVGEJg4XJOW6mFREcTSq6ZYN1AtNEanlSTMZwkZU6wLuaoiRWU4g9AmZLJBKSzDmTKGoglHxUBjGMEtuN7CIe6/EWkvvDeT8FSO+QD9lGc8nNDX2nm/ai6ZfsQtMv3X+m7TvP9LP3nOnX2G2mn73PTL94h/GcFhbc577isV2Twb1XZia9TW/NPTGR0WaA7fdoJ1CC3ibNZQM1NNolk0621aDFid20dTe36Y7tdHe9ujIvubs2z7996woznrr6VdqUHf3DSIztXW2EcXd3au9OByOptR5e4soKJDOekbn9Vcvd/mLd2vJxDD4D7RjMYj1t5hpt08UcbP8c6vHtUhqMiIiJ7YS1Gy2+gxtlB2+2FvAmPvNfXw2im9hZiY6vxr068wr6wQN9a+B6TMLWXYMGoU/xB45L/ul2j9PBbFj1X3e73drlx8OA3xmPO2k3XNpQOs0wKDPQsa+sHfhJcDEs2mgpnbBhzO7PtNCcB885UyqyoVAps45O2VaOc0bWK5scSt7tFGbfbAFWUUn+OvAM641IVmsjdui1buFbT9q3sCwopGAYgqtz9i+Q91tsZnKFC+LESjHd5HHJ/lCnBbz8mvsy00IKYMzqFFm8ZW6R0ALee9W0OB2Zdl0n58V4+u5yDLazqIcC3cSHa6YlwaGuIKwhzU9SvjPsbUSiD4UfuU3hfGqNFPrJtAmsJI/SgETiCerI5hIyql/jsxaJ04qr8iDOVS1RxHSpmPf/hT7BjXlYjOcDipTD8YCJJhqe/GAjWqEZChbOqISXb60Ty0g00QdME0bDs4e2AP5ci5KmpE40q22wtcHBwtnDzayur0Cm/vG68wla18OM+UlhJnxUznppdVGWRo5hn6PbWJSjGVpsBZuICBy1+thfAzUVpmTs1K6rtn73VFuJs+EimuNicjY/R1OuxEuwmwtse5HNBVh8ifcV3jyCVxK9+cSVRLjXNew9SjMEjdNSO9YTwTzZ7viBWWkz305/2nti9qu9fXM0p1kvCn8hmUh2dlWRq406J6AjerRc51FJKZ5hTZspa19/x3frbz9BT3zM8lvzFSnf37ztmb+B4O3vqvMTs5e0WFmKhjLhjG3DTzlSlVnzFItn3Bh9abIhfRc1gXO2tYGzpDq7OXPNWMyJn+AfBTOzwFPG1V1qYTpet/Ob8UNuLCaO+VqHFuLbO7oYRPp0jnl5XMnfDHq3KCIHVaanRpHjtf3w+239sTKiVtHZyL/P7qcQ2bWnEhVJn2Xt2nq65CjYvG0jgUDSfm7dFUHWptW5nVIkhZ58hlVp1iYGL0CTlVTPLauHsTe5pe+xnmfXZU326fga0MsUi34CVmyFFpN6zWkStYJPZ4HZMi2s0dDndL0CcTvVyEwLfLSgTjS8hS0I3mDS8eAfxLScgK6AmIK+bjppMJ5zp6Dh66fDyRvyrXxjanvDYcPfrIsvH/j2ZlQS/bNnxex5aXgJfTnW5JOugJB06TQDcBz8OBmYOgZjVFk93FhdlcnwYqvWB4dh6MJtYFLKLLDMueWsbyVvEFypV52aS1vyMKExBJjrsanS/LPSJ3iqDNy5LOwxYmth07XEZZtthIbZ/EcM/clYWJaVbm+9wSB/XBmNu/U7yo4tg4Fy+JbMFvfEaw+EGFeOzvRRXHJXV2OT9f9k+JcaaAax8g8hGKWWi56Hj+SKZHpt6++I4gAy58JhlzOetyA6P70g8nGoqJubFVUfQzWhM+quDXOP2EAz70baNXegSUc3O+sqXUL/oegShsXJ5VmrMkFERVHxjsvy/eVUVAfK4ZtUCRbwlrrbfqtPlr/XR/TuKGo87EdEV72p6vsjXXvxM5g4/eRKUh0kj9dkbM+jxHTLXmLblB7I/MubhizhL4xnXrL3DFxWdsDIPXm+82z36fK+wxAr7vlg0nJY88utzeiZwGOoOdNSlypPc6Bks+57YbKZzP7eMarV64lwServPW1IxUtYn/TG9VRS7DYmX4wmP3OODWe2B7k4ns8Sg0A5a6OwRjFpfKrLmR3YnHWiKF+lOov30E8rE2DcZqQI8KvfoUDty/SKswZiGLaBw737pI/M9C5tPOcXCC95QWpjC4IJMxvcnRrgCsQaoFLbGhASCi32ZC3IcPLe7ncx96lkXIYZSxUh+wtFL/OG4MdyeL3M3EK+OmudmK/+0lU1U1tyKb2sWYSl5Tf06C5uK36BervZHyXIFuOpJt8WeHjAVqbLGpn65ELlLqw/ck6yHnzBvuM9Pq1xP6CEfcIYCY2MnLuCFaPab3PeTz8GcbtG8z27nXfiDmj2EXqPeHDoh40O2o0vbPyYPJp09l5+Z2vPRS2GUl8ny3i/ThZsyfeSBU6KzR5zVqGC0mZfVYQKNtrZnXx3MfjYl0ZSGkckaWih7SZXkBsC0qtIKRAr343Lq1/6KVulbrXketVnqg8N1W0ajJ4raF9LLC9RWwMnR5Te9pg37BRHS/4HTGWy4HhNFkgF9zyOpWbr17FUseoRrRa3THhcgoXSLlxG34zgY0S65DWIy9r+9bD//fZmz63ATcjnTUrH+nyFO0TtpbjuHPopxmchFEISbKnNkX2sxHvrORWrlf9VKsRnaGRWerRvI4loo3fqRH10JUJmcBZ/zamvjZT1+Wviz5/ZMJ3fNe9FJ94xR9D7P7btbD28uPFyP2lufX3FKl6nVwrSnTuRtK8CllglifZQpsdBKEGAQyP2lk/uIvRKzPR+XSNxc+Niqp/76bRbYQZrsggPefP+1erq+Xbnav0cAoI+AVuizp+yXvrv//Y/UwfeNZVs352vbxZ/dlk3bVbJC3oUVp5Qf49mp4wBDjoWCb/iAt72O+ZzLEati1u6jXFLzSe/KnAc7yB0I+OGvel2PNyt7Nv1kaH0+m2GeF22uJMV0QzseP8poAD8/oMRJRMUivvfiEA8K6++eYgQWJcYyS/59hMOxe/m/9vk//wv8/v89vde+pQUjv/+b/87vf1h3RB6+Pv9Vpo7OPzJIUwsUKXpWK7sfnE2mJrxH1dQ8mK6XKknyEZQAmFzyhcAT8QvKcsRMEMNxWHIpcRWw7EcPukxGLpeLp3RMAfYcSVKLr0I7jqDAkLaEyD1pTq89xi6OxouNzz//XIAuwdOCcK7/w/6YBiPMNTA/rzbXZI/fJ4jgijarK7SD5JRgBERux3TmCPxA6UDbwLbL1fp40uEI1BVDvnLNtKUX2r9308TdilP/ZoWc8YHgWYH8HrQHtYwrkR/WTJGrGS0bwz2hWFl/VeEiNzuvVn3dfSAXvwroOH1PM09Q+JxzMiuBEhEQ3Ey0Yg3D0PXawoN2c4KqshuolOqqR+NDP5JYhEVc7MCOD5lDhBmM7S9zXEMrBmu7J4QNa9PcAD2xYVJaDWgULVBYtCAWEJXYi2ZDVaE2t8S0Ifxv+4U0MNQ8Qy/SA+tnmrN5p1KIoYY9HOimp3QE2+VApcCNZHNKGkftxRqK3W26QbNcQS2bM5AkUG2KMjUmJyqnFNCb+unFzxZOvHicq4HiUsYMc1sW+PRpAiT/DdrzDjCjCkAR2JGisfYBQu7s0mHi4EEmH+ywWFTtOBNc7SZSNc2ITQomOEamUf/xAXeSx/A37S2+YcRi05h3zFXkXxajsCkB2Wsii0m2d6iY8cTFCI3N036gMxTCBArqE7XJThCrrMDmoPQT6xJKMgJtZyK4+SItELQ5dwZlW6lFQZHl13pGb28j6onhrwZcyoiydm2/7u3QWYm+SeADdahBJt6QmitugPIn3UCtDCD8K9ekc0HFODVMYt6X/JWi4vSowlssVVu0/ZS0faS866iQD75y5YPGQSLzobC4JOUDfzwIZQwF3N8QPHs8yRYQP/1W7uVmZGzu86Ig66ZbdZlNsfy6fhyWFQckC1TSdNL00f6vHWLlrjDTjSqB2/D0KTVVY4HstLvU2KkFGfR5SwM7KIQCGzbY6iK4ekngnOtB1tQXcHICTwQYRAE7ji1RYc0kCY1xDRsj4ewpYHiL+0Luo4RFmu/DSexsA82bAa+AAXdCMgs6ko8RkhI5DO7xNZIFH5CpMshzue24YKbGxsaBmGrOT1osg3fs70gfo8jsIWBEiR6D7dVwunEGkp40k1DHg+scFOexYIruMmQMULaNzeOON2T0q2aAB4uflpHVoii0bIyA6u0wfRXrq3yUHgHOV3IVFh5vxZfwlqQuatjdCe4uYksdZhlCUgCohOg4vfTXQkuccH4Jhz3G6AA+E4LHyzosv3Ksgcrs/oSxs60yQ9KiRs21nVpI9op4Oirq6s33XU5/7HeCPr0pZGq5udYNHLxhRbR87pt5fLX3G3/ZmdvvYljTTGowSGaF33oN53RPFPbHArEO6yzHh7HfFrHctpjm7Pag5gzr66GBzgVdge4/xsO8FuFIP6+AFQoNmHiSJ/KAHMJoMkEMsXevQiBjJLFjgESnoyK8bDPJmDa9tBN+etfzVy8RVu0NVeHXhtYnAIbYqtFK4gXWA8qsrxSsdqAzhZ7/0numMWrdc/CGy4MEQ9VJ5Vrr5EYIXiFyWyTAFY8zWUaU7hCf08gSmmvKRDMtlte5EdirnxPRxOI9vk3K5QrkQOvr16D3K3W1C0MKPda98HdbYNMfMENc8It99F5QfGdMAkUMa41pFzxWqL1L8u0pRNkWQ9z1PVnrn7haK8FctnWtdvrttf1yLX7Vm7dC3pO27FXL+mB0tzuLiq32WX8vCN4jIDPzprDu84nWvtvr+d4rj78pILdOU9R760r9HoIzhrn7wDGUCgIsmeFkgXdtyCKXCTD7MykWCHStYIPda1hkWl1dkfCzr45eV1R06yLIUtHYUb/APUVgul91aB13R7FZnh3ELv/xiZ2zf5SvRzNzzsxTlnUv1T374WKsYYBYAmhJBW7J8XnHhFPebT9e6hmWsTgLn9LA9hLeuFKBmV0uLCUF5fwsCOUuZBDAXHD1HXqKw3kWy9h+vpF9ms1K1o/lqmOPuxd8oZWdIHrYV10CbM/aRBRJL1VUkmjJHdBL6/pf6bgklrfE0U5szuaz6ai3U7vq8w1AtCa1VX9y2wG0CXe+QKaqPB2FOG3JYkyYL8mcWbqIPapOR20o7hYhEx87Zlc8QOFqKgak1thH4+ZxQAS32NvnTvi8nE6LF700TImd+vrznTSCAong9P3pu0Xg9Gk4q0+Gbwj1zNwgJ/NK4jniJHCLRgSBCir5qPxGOGNMIRBAu/xsGxOwf8sB5guDllmRPp5MR5jJKjRLAGRisKLm2LJubkdjcHPbH4+mN9D37RCAjGcD6rkpChIbVKC09xoMi8J0amcFWcz8PNy8SP8uArcNRVV4WUxeO9FVsDeOhNIugihtGyvXqRoRic4wCcp3yUgjGFOUcmZXQUzxZ3cos0B9RZRVmJIUUGU9n3Uc1bnZoTpoMQP7g6EL9FHLvmIPGYrIpd/MgPjqcPMiP5YnI3MNRjomC05OTGia2VGF+YLBjqZgmX8CLCuitnFaO7F74A25zDiE6KlkdrM9M1SM7/YGKQPDALR0ABkAcOBAYlOhhOJrGQWlfTBNDrSDavGpSH1tb70bUivz/uRJF/pi4WturetUn6bFjIxtXKsgphWmSmIKluMVOLlKZcAEIhQRVknxfyqnL0/gmAkZisDtsNbtliGPds9fnlw+NffdvefH7/KqIzVWvK+tLjPSmWDEwuj+txOogW9IYSTgMmd2BhwN7zCEHcrKW6ZSZdTU0++Xhdibq2/ZYunnkzhKV/tjYSyalXvLSoHJrCNLTeCt6GKYjCfQ3yVvmMnJzFT0uoq2Aqa7YR/48GA0P2XEwZM0ymd6PQEpvM2Ztvd7OftPnAF2y2YxhTDRit6Z4wuoi3zBR0CWbSdiiUFMuDef0RLtfOqIHSCvhZt/cAo4OeyfN9wNlTmlBIzfIxCRMav/Q7+yMkWl1aHN/WYDN4cIunhB3hxDN/lbm4oKa7FwlBlnV9v3nQz9nPqbPdOZzenZWYjlkldVlDR642Ic5yyl4iss90FJEIOEtP5xBGIUxl4HHc77Cn38Ta31VDwuEzrq5RVoH+Y0qD16V97mlI8p+A03cP5kOM01HNOyvno3TUhHcF21DAxPC9iULQmzVlzL5IQytIUdsq18TUGpRpMwkBPGLIxpxBQEGCIBaJBYm44IzJzQnKnJPkwIiQHwwbBqSrG7zgKNvZY5CuJhXV1DpAjeBKD4cE93UsBtFhpZlncYZEyXRFbcoKkQTkdU8SfCdNcNSJcPtPB7P1OPaCVhzZjKM6uIxhE3B1MdrOLP7sciKvJ6M+Uo3yAYtSADRQ/g4YF+Iap0pkcMIqgPJ+rlwHZ1uLVsq4N621iRFfScSNWpFgRwgM2hQdzgw4nFV9J+0DPriPsD983RHbB6GmXHEOrAqYbjz5YUZrxJwAmwpwqKJAJigRK2By7rZvsEWeb+TaS/OV4MMsZ6wqefE7P12cFObep8GxyW6g4zKvIj0iz614rIVZGvxY2DY0xZILgHQvz4QjHmY4BxzBbE/+wNWgSG2UqyXtsQIaizz0zrTFXTxWDS4WD8X2udOksGjim3iZXbRN7RfdSXYgk2sUwSXIpZQHr1rGP6mrISc3D7tT9s/fL+O5TvqbFLane0Qg34jXle62wSAApS2lPqQP9oDPUfmiU54RJdeU8dvZRawA6GT68AZqt6iE5/7SWtDSDhxMl9Mcy6zsB5hehJZZZ0ignSqKxbCyiQp5xWU5jWeA71zcel1e9Bs7ajjUCCqRZD02ZuIOwkR6aKe3F993tDo26ynlzs5n1NqG8Ec6AGQHGqaH0itt8hz2ypoL9FLgk1jdMoM7h69DPAx4lBwcEUwQHrIcwRmt/jVU/OW0ohjOsOhKnv+vau7racMw0xGrEw9WylCHYdlwIMMM/roll5SWrOr0YoBlupOe0GEhYbEq+nI01pghr6fuxcSRCqWxC0JbV1c4KF7m5kbKm5YOT8nLeOxkPJu/TLENiVY1YDhScBjY+eKurK01tkaTA65rk0tcmy9s0+wpjp7q7RE9aupK1KmDwxK/pXyIV2v1E7qeRPDHVAmWru3LxxgqB9NCxoYYk2FRwMaxjW8kF8IVNRdvhGptKLYBqbCpmOLoCq7GUlUbLl5yXl6fn4nLZVC0GsV4gSC7eE3jZ7cA+3G/eoNXKxZvh66031dtMjpAO/rz51tqjaKrRFUxkcy/jtv5xP91K0l4KEdLdQfWHMOLnMeFnMuAfyfW3zgeEZMKFRg8iecaRZ0jkW7P2Mr7Jqif85igxW7vVwQm+DKK3mukEGqDy/PRIFM0HY0MEgQR6KaHNpTlIlOYOyO8i7ru1QuF+i5Er/RL/QutLyPaRwSkNx2XzAa0GQ8vYIu42iOBK9ta3UFyWOUt9eM7ndPjnXODW6ebVXaTiu0hOl9Wt6DUN0/wWNTmjtaz/uIwvvV0s2y86p0St+25WVOf2YdNqdJUrHiHAdrz3fXjDNwQJPDhICV7yG7Phez6nglonZulmO7zcdebWLs/Fps5h12uWwg105GH49HwwOSsW01lqp29pM9k0R+ekaUqy0AFu2eGrtf2ef0P0zJJRkWuWNk9zTdczKjx0ULWM0JKq6iD6Z6OeQ2hYA19aucpoLLKIZfXaRWjfDNpXwwI1kePCtjPdS1V3nz5dJILrkF/QXjdE+utz4AOkVnuVcHfOLWSvVjHSJ+xQIV2zWJRsr9O7ujZW60mmtRrCykVwaK9ZiRdN1dosuU84rJAejVprkxefpqr48UjRCyuB23Z7HXQfb6wCk3NHTOGNL9pJmhWP7SpHb1ZQ1GyfEhI6m+eDpEdFz4GWu4rwXGyviG/3jRVReq7oOdQlZnxWCmSBuMFOTq0SB1mXkSLKQzfjb0pLVvviGXx21F6lHh3dKsRiPuq+TonKPI5IoOUyQyqCz+e5DrkaROayLmH2IfQL4L3FTABIsvGNh+l9m0XFL3R963h49+Bd7j85fGLi9P562/90m4linFOy2uFFruoIiNasUw5Dg9cUls0CH+e4lddDdXDjuamhwHzgaAnNEAPqfsSR6AWpQULOR2DuNciYmUAwUdXV3N+8TdaTOJru7yZ/Lw1BXCZD8dugJzxCGnfn/7gvdv7yvBMawcEjyji2i3E2LGn/9pVA291OSq8LoAb6rv8N+3gA6N83b3NOEhVPmA53ZXyhNgxVVoYXgFwXpdbR6YMriJBIFNbwFrYdKqAoEZVuwYsMXeJ4ZJ6YwYTzPhwbeHfp10bQQviBKgoNXsMAHOq5B3NoBT78VqaO4E1l5Gt6qgsen5txOLlb7iEQnDpSdM3tra9fXV111TCum+zr6f1iUrM+xNpHQ/2giOeJPaO3kndm3CpTfTHZSqajU4hutzaarPGfaVDyic1tLUG4fd5JgN9Oyhk9BWx4HfGPDETigUBsuVmZOp8oDmdne8M+9wNScYf6GbAc9Sbp3k29AadHbZoNPWf+rDjm9r5rbprORhfCTI6JBG/RlDg28vHw5kZ+Pi4G6pep1r2meiVkFAM/KZk3sihRZuBcFjKhNfCWsg0nVyqSsFUznLtt652lT5bhWRPOgLQpt77GDi+GwBqdM/oyPsdsC2TY2np91W2yPPdiSrNCuW/u1WwIZuXaxfZqKCwGFmZNfMjE25xfv3Qq2Cw5tpE5lNEkWThjmmuUrzhFrandteMLzJpAJoqpyWqKeXDJ/uhl6Igu7gRCXLgoaoEtqCZVv3GjGFO3wIpOzdIiFCNgJMKjTmoKAwEFOKHsKazv6HEPQT4+xOzdYs4ezwaTCkaIehfKXR37ur2ngHprWANeniYkp4VylL2t715MwS4JDZYa39NjMpNEJasLTOmGkYQ2LPpTe3hNCNuaei5hXs5nJYcEg5hhNNBjG5ajm7xgawwKZSyBiyEUJkweYRtjwFiY8nVktooMjrppjP9X6thZdbZUeFst8xud3iUGXSaocczbkGeXijwlqs1IXITsUxt7OVQvlQUAj8j13Ic84m8mncYshhllndZ9mhopnHfdljOvlejt15jl+mhJMAhe45+3kS9nyKL2bdNyvffVN2YtuDTvuWEuF4Rt0ZmlxSn3+fYPGWKWOZzozRciug8tM3gN+nDmjNrlaYe1P+AgTeIQDZSvi7eaETq5PtkIN2BXGvpvc1WJxlEgl30PLEF5JwlaAvvqaz8nj0obYoIi5wgSuMAnbCV+QGQB6iH+5tKUuEUq1QY1xWJ7YmyUNVOr5oavLhbBh3OdVpnrw5l6G8CK3QBcoKOlJdhGibRNJm0XcePCqRaWYdzp2yI5TeSb4AnIimw0QK3iWI3lVY4FUpjbC3QNxbiVvCTXlhQ/D0TrlELWHHS8/BuebO6fufHcOjUS+luVl5XQR2TCCG5nFGL+no8wb1rT0R/WNu/HSv+3yEegFYGlV8LoxEhFf0Qj72/euUGL3eaOnpqJP/r54OXyAPVKXDoaGwaByp1aDrSWeyABfRiMO5WkHzN0l2mq94mfv9TnKD40uEsltrI0VqCu6uZweP7koOdVY+sbowY3zNdde2skUJu7CV65oVJc6bGh79RVBfDGGjAh47TmtkHSju82Cf9p4RSU06VnAG0bguEPc39NgFV/lEHlGx8oUO5GGcDhplpSR9OiiIbG4Jdwmb7agPbNOFxMO4Qg0gnoERhI3v0+/1MjuPJRSDGtz5pcDAKWW9C5xdvBoxeHh7vPjpP93cd7O8nOIwhgcbT81sBHv5Zx7nwX9xXnDYhN+romwpTSKTfdlwSqiQBwlYxqE1Dk+6ksJyflR7quDL1bimQ0DFhInBrK/Zy+SO7ckcxuboJinrUBp3nODqpfT8qZ02kkWjP6X+OFLH3wfPdZcnC499Pes52nihkhwu8BemkNxthxbyQp3t/cpJ8VMw6FgPc9/XiBMdO8PNt6W7y5STHmn9RC0jX76njFsk/eT7gCATQES6B+mrfvAn2GYwWp23OvG/L8RrjFi5G0Mszm57PyKgE3vF2Q4DtOW2Nja6Y2mjxcJKyfISgnejiWnl/Xeil9nmJYeHjoHJjmDSYVxBlNwCavGCJOC3j+dR1ilWGCYcBrcH5td4Yy22b6u0IeAipBcm9Yu9GjBL5tS+HPXscVfe6oNRCW8YH7Vm2E3AMuOiSS9sr2mgYPemZtqtmJ1WzpMFp7k+PBie/EqlMQ9OITnZGoGs7JRUOpiVHcvkJnxS6UwyLpb2SHDo858LGYufo9hlvAU8UwjbjENLmlFjQkLddIXAf+6Gh17Z3blzwx3MyNHBhGnFOr3E1UzU9Zr5tnJXDmuRVP5liDApDMpgVLtJpbj3vG1m2++T3BamrHQb0juatB0z7la9Jync1FPal//Ywg3Q2CVb29HYnGbbbdnw6S44Pk+cHRsdpz4aUXcz4H0JHCYR+bi6B2dQ0cXBO5Bpjt55diYgagBPPdeWXm11xdIYYzePPJ7K+tQSLBaghLphWvSfbyRVpmrkqIcQamdQm+kI9P1syZ9Q2UX3v2Dbj4If5nclLOz0H7cYmPshVgQ4xHk/dVjnTYuY/8Byv0hZ2gRov0BmapYncqgCGFCNYXoDAYJoTPATAfprpugLPoXuQ7hh1T9DEEBBq/i+FvzkbP/dzVX7k/37zNk8aEgL6jbPZRlgKoYZkH2ej8w5imbnf62o2prss2GlAxeGGorG9TcW+kJO3WcrI37PPnmA8LlvfM/9d/xWrfDO9/u07G/kCD0aKI6ImYcDudU2Dk4I1a/5v0PtC4n37z1tlFWSIyPvbDlq5pT4VWNu1nPv/RfO+k/1qtEeVMWSYFmTDZ1bk3dNXtDf2H4FlZzu1Y2SlpnGfLAvbAAAKZhfArVaAeBKuv07bziumWDv4SQvij1hzFbhnEBDR51P58agfS+QxQEzSzRWr/ksq9nYdFyZ0XxwdrR8c7h8d5sv/ieDdPdp49Tp7vvDjaTY5/PtzdeZygouxIwIOeqV0AwsPzrkWQQIjxwlgz8ARM2DECEVRO+D1sViHWz+9Tcrz7PcHduVsHJhpVEJx9dILKRrMlFh9x70IgGyAFcESAQnMPsWnOwGEZC68TupBoUfGP0eSygP0JYFXYaVlgbHDbN31gnahAGlzOS/L5I/yjViwhkxd1Nsemv1hIlfk6oEI3N/EGRfFWoB7vZIrlYFWz8M4/VadrMmL5PymzSTxl1sALFz9jGDQOaIofJLD4mrP7we/mz9F0TiieEqS6BvBgWs/Ixysr0iL1VEdfop6MsSTtMknpzd6FOf8tZcDdkIfONsq1tmHwPSgneGohXt8B/kKGsLYf4rZsklWqgti5A5oOBAII6lGptSZogB2F1+Jbt2uAnECa4nWa5kHrM8b2gysU4D+doLe1wD6ZtcZyF65vs7xOjFTyzozkEB7IabtAycLkREswpMQAVQQJJqBUtKVYBBh4Q8fStAnAcvLwx7r23vjVgaS+GCPKDXmTuU/TcIdmNX8w6FA42V8EN/Q3O0l3Bxv6Auygz6tW32DMNg3gn2rRowW2BuSAv1u389bTQaNfhJSYAHk464THLEw9mQ3OLkSgrHtT74zHYPzKD4wOS7+tPcI1sV7Rprh8t9zhwk0IR7eVRCW7Y1yINZ27e9cUJFR5XMLJKDqyJj0j7W9/LYopYavgEKDUkzi4O9755FEZ+k4yEZnAW+BCEljsxQio9EkfCH/ywHq2wdthKiI1kImzf8KLErIpKXi1bc5nrS9gJKBm8nxHnYRSQkBRQWO8vKARYSQGAHhEuJm6asKaMftBB9teepCJOKnj+dyJ5AEqu8DUos/GFkjbTOAjIJIUI9NgEvycsAI2WGbnQ2fbREjiVImciX0z3RHbLmnUY868X0wuO9ajrjm0aEL3YrJQ3jNMgc55n06K88GHUTnrpdWFuZWcpzluUtb/lrRjWLTZnRYvhYbzjUBE4x2od4LiEfcYj0L+4AGrc2qr5hFraazWA30c/OXkq3JAgXJWzjHDV9fZxJqk1TaPD14+e3pgLjLy1CPAqXvHu/tKkyMzz7TarStJUS5FsN66amzrXhLL4avC43l8eNpZMR3MRCluD/6F5YQ9XUkFJg6IcaxOF0IHk4LMAcPJu0NdrMGUIxqE/9YT2pXrEZr5RPDHPl81K/dIabSnl126J3WFLEfSsFvEO8zQezN5M0nv19S1LybvJyZnQtbbdPQpdWyofW3lFLpELGq61cT+RWtiY6W+5lt087rx3mFl1e0cHh68JHUChNXamUFMhq+3G8SMZuxuMAPYgq9dY8zwAGt7bfuXu4rfWlGlM8CkEVi6GAYYNDTrfXENIywNA2ukrvmG+NZ4OhjBVT4kdNxFG59gRSbXxnZ8jHqxjgAPZdmd8Kif7D093j08StbpndIcvU8PjnaXf1IPbYjn8upg5cFzIx7ohlaRtcCHGgTnpTzbFHSdfqS9FFLk15ZH86fRuwUUIQfTA+NtoYZ/+7RIkG2nRnmYHv0Qivxrq7nP7kSfl2dnY2cFlNdGIGvs5lJEIH/W0ruliFAJT6RASCVvuqs+IUnPiuGe71xXjodkKqbNxKxyRRCsvNKBeaYOqGGqcpiE5jpB5keU0LH3ASWsurHksGf+qy7YQFdmmMgswD5Khwh7AUEY19XVuA33zU2MICjTeU83Px+Z1XJWGtGYIsSZ0qZouqhWmoigG3ybCksGb6bKWQBHrC9D6cJK4RzxuG97xl2YdGCN5rPe2uZWYAYYMQbb7mC5h2bzwj96Noi8cEQeKbW2mWW9jYhbgttSOuSpB6ajgdcCOUrUzQyBcZsW490PlQaRNmS3/krt09a92Mqxh098of8BDQTqXvPgw/KN87aQP6B5rElYqX1a0ET3fs0Z+BJA96Mc7kpHpyZZmdDAdZmSzUZgMygVMgrbsGxJJwEDFbrj+FdfD3lwB1QbeHPsD+yfuxMUELdCy0yXQ0wzk+BT37OfmvIGU/VPTYbiVItx1EhRggyU2mNeJoURZcQNyuRNK2eXoPQCrB+hJ2SkhVvNOj8z29fkiMpEdCqsWkDtiW2tFabUbh3oS/pNWhI7Q+Lo7e1schz0bbZtVas+ImwGh0Np4132bJnoqpYdNlxOke/Mx5LiPLvEc6qDSbW9OTzdKrOgaiDTNbtbuu+4roP1VHU5BbCzwsbc4GkHpeo7jMUxYpBhVDUYEeaZc7Mgb7ec3w1zULmIsyPCbVfJleEpplMKHXC4qiuP4JmFThhabf4Bg9MNqTw9PBfmeKPczv1Lpmu7y6vaMAX9oZPcXOJJhQ+whvoPG6urlDlm5eH08qMgCibXJA/Jw2xUP/OiXQhFAz66EWOL1HW3unVMdyM8XEcsMS04EpV2TtQUzadk1Ovvb6ArG0GUdbomNnojwnKegDde1NeQzmC8eKOTBJ8UTaDCpamyOHJG101E4RHzgN4kG+HbtN4xTs46HbqbbIPDl7p5NlUnMO5lOa6ayKiD88Uo3iZLLyK7qDBxwfQokAvVa+sm0HhC1TxJBZ/FPlP5vMT7V3C0KVBd2dDdm3k8/Ih67xQvNBtt8br2CoYvpubXNj1iQSSo61rgJfU0d1s7fVUTLU5NKxsJSy7vVrsMxwnVRoaTDM0MZ2trYzghswTDRZ2C47tAEvgALxgzDHSMO2IsuKYe+1a9NmgV10CdvwbiHJ4nLcdnHGgnJUBHcdVqjFgAARgX7z74fm/IsBMYOsW0b4IIVIWb2z6iUS3Y56yfKb6ULLODylZ2T9zsmprkMgZtwjWIIvW+/dgJHPeIR34cnL6n8F0Q3+iy6liQhcdF9R7keY2zYF1wG6Th1dWaOMwPSoPZ3GXrCEJrk1AdCF0kPmFo9VAkhI+0Y9bX69fUrIYPX8v6tPz94GA/WU+e7zxbRuum11G99VfnRTG2rQ88t5RjWLRfoXP8NkoxK87lwpUHoW5YjOeDPrzrm/9f8ULhn/uEe7aZ4a/v+pt/FkyvWp4HkgcN3yj0sWzWPJo7aIIK79Ngu/9Lrn68gh+oXig+Tjtr5NuEBPO17zc2crBy/q67sbH5lwztSO/d5p+mAMn7oSA0e3V9RBY0zNwvGrztii7BQpgh2ahBqDaOVWysFV9P4P2VpTb7GR/Ff+nbLq+57L9s+ble2VyvVC6cD9Lo/Q1fsTsZbw0Es91Pz2aDkxMwXOHV4UAT6mx1UcLqQ722DFKGbxX80t9QAvb2GDNyp+uOpdC9eqdpMPQRP4l0mgYDRSl4Gr4cF1Hx9XaZhl9OnQPdku3GWbTy0sKRT9X+sH/w497T3eT53rNHP9NuQFadz/jZZZ4gwDmuFzlj7Neng8owykZuf7yCW4SX/HhENx6da380/CX4jQV5KeB3W64zyE/MaOAyO7+elrAcT+wsDdS6PLGzIl9f3ct8qqamaTkyhzRT7Zjd/2OvY6nct5Sz9QeG5LVLe2XTXpk0Gr/2/RBrRJZt2hSXX8e4cyHBQm7fD83uhWdvfI2LsVfflnu98da9656o75tvVYELc030xgqHCjMoTpiOJqfnqfvqTbU3gVxc5cPpN9V0P4afX+HnayQbomqE3ccd/lPYrMEkaNQvXv9ldr2KX8Wy4GK+bdiyl5j3pu3n/7dpt/50bZPLLkMyD9AVYpCbm5Uae1DrG5gpwk1S85aX7DNRIxeFrt9qr79Pxdc8kltenleU59rLg5xRlxASpJbLX9f4l7R9vdYtk5o1LB/d4TsumtbTZ7k1tbrqZqZPK2oJfpsH/BYO9dzu2G5l1sZ6bjdwtzbD1TxvWMJzvW4XjMMXLOtiMvxjV/V/7dpfvGvHhI964+piTUO5z2WVU6AwdrLc51RoNWNGUvvr7qsfD3YOHyePDp4dHx48JcOYFmnSNwdpu5GZlNfp3rPnL47TPD3afbr7CP443v3leOdwdyd92x2RJ2AF80mKdEG5yUK+FoOT6nQwLVq2joSvsnsSZLN2p61falXURakH9VZPi3fzL6uqyRaoscpDjO7yRXU2wJAgA5jBA19LjwEWXNB3jo93jAxP6BRLm9CINSsHXPA9lu4522NPdVHtcKkGFydMfV4r5UeGwCcjNtDu/8EunumWrpWiUUDTodnfftvRTcmyt/JohzbXD8mi17du58eb1VV8v9K6ZrArgyqsdpqIsGnxIV5Lkwnin4DpMyhnISwsxi1MyA0qMftKZdik2qIXUcpNL56TMhmXkzOTFy7FXXbwgUacD6pIdETsPxFIswwz1gA5o3ndmVN8NDuKaetheYUvnKGfVK+Cd7/kYdIVGhpE35CwvpDNfIS+S2g/vrqq6qsBbteqIJ0IR3/TTW0sKR3c9oDsAzRhuMKaRd5XBAUPwXymyiB9UdAmzBWEbIoOkfKThfTjcrpgrAN/T3qj7qLDJLcCNeD2RYOIEgd4AS/BsFBSHZJZcz6qA4lb9DI0mi8Gk+Rymgwm14q/X+wxGuPQcfnJpSlbAe/OwnlCR43aVNm1RB/6D+l/O4HYDpgy4ob+rGX6Q8aRaT1hKBIYASbTNLm6KOftgr9UX1J0QsvcR3JH4WVBk+PlCgJszEaDNbTnNWf2wbRQL+vwzO5R8dq8wIQmaTrYkgbrVsbgCvToibMkN3zzHOOKY3TdmPEIvmcrY4mInYQFmPTpZcr+JkjqWvxKZG020P4MMwXGrXYLW0MfngjsBC2Jlr0O3DFwr3MuE/rcDB9UzflkrhBn3ZOTPbpIOEuWizMFk+ad5LihmvSMb9t+IrQAEumKDMQXvUXUQMOV2Jc0GTAAYedv/hrAIzHkgqv6bhyGKXqeCd1zNNxurapn/sGcTOI2B6mKftzy6BmCZGhj39l4YFqjF6IcX4sKaCVGS3T3o7niDPmxiR6+5BNJfjQi/ISFLTOzjsgX2BU/bsX6Fbw9G2knTe435hm9mxmx516i/N0cr9RZZaDl+Ai3DGi4BkswSgufxNlkIHwI3nRDr0ADezRyh2YOJqtmm0bWHFY/AS4BmqMpwzOISw5OGHrDpCCBCd6ou+C5jLUdnJhz8QOA6Rla4EVc+UuXoLkplLogttBZWiUX6PaMEuK9RkG5Iw1FMzqcbjhMOQJPxcTMvjUeIF74ta0GfKTR4QR7Z9gzGUAkdwJ8mU5nJcxrZR0MgW+T4SUe1eVsOJoMTOvnaHKY2OAY3eTYZGcbLAr67mJtw7AV43fg8kbh30fwIH5aTKF57wCyXA3nlkWkgZGGhplBKGk0mR+eO9LVHaA6D3eP9v6+m6wnL/eePV4OsBPk/8OiGv2jkPnsqGcX91ptRCv3AH9zE+dtRh3p0zu4Ye8f4fwwg/cI9RKH5qSzsRhnXYyQ+XBjdXXWpfiYDzfqL/uYqY/vHvgALuWy++mUXux1bqLjZ6dvkp/UHrqMROPsSzROyETv7visfmR4m+RjCEBlX9rv3WZdnjSyTYBv9X1hhmPrvWV5JgB8bFGDGiJ0W7wIMsfgw6w+Sulf/sxj4iVejCYvW9MHH/10ORHejeZkmeA67ZeEexuDWQJRI5B2wmRz+mz+M2qBN/BfskMffOxs5Ci0Y81rVKp8984cMfgFEN3clHmVmj2vpU6TClU+2Gipk164vUrpk1+rPcFWFOs7UGJ2xI3yq2tfrWfYogd/opbJ7oMpnZZOM2PH6VLjkeDm9z5hSmqj/J97DuMLOVjJgb0MTiyKJ2D3d2SWr7IlWU+eg16imjM0D9htnxXlRQEnpFhtIyJZMhl8GNHBjAcSB0YtKjxJgBKgBo6PzM3MCD9m75xeExpZdTn7YI5mMudlwES8H8NZOissCg/pSQjMZ0okJnB1Si4G0BSJKmcOoFl5gaUYKiStEgBMWTeNvRrMhgmGTe5GNi+gCgZttH2pQaur5uqFaTAuJy5oaysB6MVLkBXoOEGPeHOSU+OGchwTlCThtmOX4OxHc3xD1k4EwhsN2HN9ACTH13i4E6CSOVfNAb12YS7OAGgPYQWxWUk1GUyr83LeNBYIbJyjKGYdGAiKaUpMAahDK6OK3BWeozbz5kbt91a/4irtQ9Yj+9NamrschiQHsn5fXFcdl5CFcNMy5RFyvvncAlO1pZYNejrSvLHctc78lZjL4hyGVq0AgL0jYGScArLOMNdHgMG5Gs3PzR/JAGgZsX0KQWZFDQhdGsyM3HlYrOGiJFQJ6KFbeARPJdVSPVV0FsupITe3BzKJ28tMWOB9zKPRPIcNc7HwPEkWzk3D5IAVbr6JjsxL6sr3nu0d7+083fv7DoA4LyMtgnpJjPtQateeMewBxGIkhc6wmm11d2enhpwxE/MkdnVDQEL5fnp9UsyG5qLT9T6fXE7ez/xPFA3jdLZuvoYfy3VUgfvNfP4fq3/nu191aKr8YO7KO4YHhjWAnJUmYJuak6LEOl0MSgaWtndFH7sTqhl+wFpAzYhTTMTMfeukyJv14k19uoAbX1H9p+iTQAnqfkVXSkbYRbVMmk8B7m6lDl7USLA1s0dYqeEgPK5cCfGBK7z3d2bFqbktVw3bqNs68RmB+d0aDRvZoCOh04FMYpicCWbsw0A/SancN2tTlL0cqUlsLvAlti+Z8Zfo++v+RneEmlLOR9Z2Nk70LkhP4jMVwXpCrakbG9wG7MiA2ol2i4pVc1GsLRWtGNyb6nsNZcjsnAgg262NmCpJ9qKvdvsVjk+t0Z5+RG4d5tZJ3JzeRmy1eHYDfK9jIc6In2gMsk5guazHMZyFpDi+EMqss2KKrybm0Den6SmZeOL5b4iOjCgsjxOivRlNjKRsRG/YC7r3YkdV5BxvPNB4/Dyu9lRcJAYB8o/vBcvNMDcHDwknskigfkaccUEv2zwbAvsNvUqtOqIppnWOXnagpweBiDDFQY65PDFjXtjfbqHVP5HjW+81YkrmDj7yrdIrHqLfG06TBRTFt4gt6+q6hgwAk1qOL0k+ZMTRil4bCryhkM+DmchwiOqz0A6MZrVOgftFzPvCOl+EOhnlKUNkUi3nPYW3p6pV9DN3s9ngEQ9JML+gEZUkkAS3ySWl5+YdckRwMeoFEQhjHy6i8t2Q8X87EZ808ETXCqhwIXfSrWjQHvY3v9+oS6gR/VmjjBrcIJSjS4Mvi1zNw+sL3Er3B6OJuo3409YoPUd8cJZ0gkyo2p3xOIaC9LPud31UEw42Rg48jTW4AbmLF+fX6ULw+sP4KiZvgAGjvrR2mWePO04lOm6TqMzWZA6GfXh1OCwAuS0BWSQhGcrMU1KVsznp5Em/oa6TRLMgHQAdKw4ksECdc/+n/d/OJHLO/sHR8W+Hu492nx3/RjFrfvvr7isbRxk4jEpZ0E+hYiSPEm/f6eoqf+On8OHOfHX1sfmjOwHnzrVa6g+bDzYgdFKAXiVbHfScOg79ziUagMgZTA5L6yBAC7pCGFbuBCLdFQy5oWfOi3JuUt81nhFQHWRCXAdmxhbruscH+8w+TwnLLIfCAfAqGHNlQPD/ArnlTi3siwQA";
    embeddedScriptSourceCache = "";
    scriptCodeButton.addEventListener("click", async () => {
      state.scriptCodeOverlay.open();
      scriptCodeNote.textContent = `Built-in source snapshot · ${SCRIPT_VERSION} · stored locally in this build`;
      scriptCodePre.textContent = "Loading the embedded source snapshot…";
      try {
        const source = await getEmbeddedScriptSource();
        scriptCodeNote.textContent = `Built-in source snapshot · ${SCRIPT_VERSION} · ${source.length.toLocaleString()} characters · payload line abbreviated`;
        scriptCodePre.textContent = source;
      } catch (error) {
        scriptCodeNote.textContent = "Could not decode the built-in source snapshot.";
        scriptCodePre.textContent = `The source snapshot is embedded in this script but could not be decoded: ${error.message || error}`;
      }
    });
    panelFooter.insertBefore(scriptInfoButton, refreshImagesButton);
    setDefaultPanelButton = makeButton("Set Default", () => {
      try {
        writePanelDefaults(getCurrentPanelDefaults(panel));
        setDefaultPanelButton.textContent = "Saved";
        setTimeout(() => {
          if (setDefaultPanelButton.isConnected) setDefaultPanelButton.textContent = "Set Default";
        }, 1200);
      } catch (error) {
        console.warn("[SimpCity Media Assistant] Could not save default panel settings:", error);
        setDefaultPanelButton.textContent = "Not Saved";
        setTimeout(() => {
          if (setDefaultPanelButton.isConnected) setDefaultPanelButton.textContent = "Set Default";
        }, 1500);
      }
    }, "sc-panel-set-default-button");
    panelFooter.appendChild(setDefaultPanelButton);
    defaultPanelButton.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      const defaults = readPanelDefaults();
      state.restoringPanelDefaults = true;
      const savedAt = Date.now();
      const restored = { left: defaults.left, top: defaults.top, width: defaults.width, height: defaults.height, savedAt };
      try {
        GM_setValue(PANEL_STORAGE_KEY, restored);
      } catch (error) {
        console.warn("[SimpCity Media Assistant] Could not restore panel settings in userscript storage:", error);
      }
      try {
        localStorage.setItem(PANEL_LOCAL_STORAGE_KEY, JSON.stringify(restored));
      } catch (error) {
        console.warn("[SimpCity Media Assistant] Could not restore panel settings in local storage:", error);
      }
      try {
        GM_setValue("mobileMode", false);
        GM_setValue("panelHidden", false);
        GM_setValue("moreControlsOpen", !!defaults.moreControlsOpen);
      } catch (error) {
        console.warn("[SimpCity Media Assistant] Could not restore panel mode settings:", error);
      }
      location.reload();
    });
    refreshImagesButton.textContent = state.mobileMode ? "RI" : "Refresh Images";
    content.append(
      scrollTopButton,
      scrollBottomButton,
      mostRecentPostButton,
      galleryButton,
      downloadMenuButton,
      hideAllButton,
      state.expandAllButton,
      moreButton,
      extraControls,
      panelFooter,
      refreshImagesMobileButton
    );
    panel.appendChild(downloadView);
  }

  // src/gallery/zoom.js
  var touchMode;
  var touchLastX;
  var touchLastY;
  var touchLastDistance;
  var touchLastMidX;
  var touchLastMidY;
  var startPan = (e) => {
    if (!state.galleryOpen || e.button !== 0 || currentItem()?.kind !== "image") return;
    e.preventDefault();
    state.galleryPanning = true;
    state.galleryStartX = e.clientX - state.galleryPanX;
    state.galleryStartY = e.clientY - state.galleryPanY;
    activeViewer().style.cursor = "grabbing";
  };
  var touchDistance = (a, b) => Math.hypot(
    b.clientX - a.clientX,
    b.clientY - a.clientY
  );
  var touchMidpoint = (a, b) => ({
    x: (a.clientX + b.clientX) / 2,
    y: (a.clientY + b.clientY) / 2
  });
  function initGalleryZoom() {
    zoomOverlay.addEventListener("wheel", (e) => {
      if (!state.galleryOpen) return;
      e.preventDefault();
      if (currentItem()?.kind !== "image") return;
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 16;
      else if (e.deltaMode === 2) delta *= innerHeight;
      zoomGalleryAt(
        e.clientX,
        e.clientY,
        Math.exp(-clamp(delta, -500, 500) * 18e-4)
      );
    }, { passive: false });
    zoomImage.addEventListener("mousedown", startPan);
    document.addEventListener("mousemove", (e) => {
      if (!state.galleryPanning) return;
      state.galleryPanX = e.clientX - state.galleryStartX;
      state.galleryPanY = e.clientY - state.galleryStartY;
      scheduleGalleryTransform();
    });
    document.addEventListener("mouseup", () => {
      if (!state.galleryPanning) return;
      state.galleryPanning = false;
      activeViewer().style.cursor = "grab";
    });
    touchMode = "none";
    touchLastX = 0;
    touchLastY = 0;
    touchLastDistance = 0;
    touchLastMidX = 0;
    touchLastMidY = 0;
    zoomOverlay.addEventListener("touchstart", (e) => {
      if (!state.galleryOpen || currentItem()?.kind !== "image") return;
      if (e.touches.length >= 2) {
        e.preventDefault();
        const a = e.touches[0];
        const b = e.touches[1];
        const mid = touchMidpoint(a, b);
        touchMode = "pinch";
        touchLastDistance = touchDistance(a, b);
        touchLastMidX = mid.x;
        touchLastMidY = mid.y;
        return;
      }
      if (e.touches.length === 1) {
        touchMode = "pan";
        touchLastX = e.touches[0].clientX;
        touchLastY = e.touches[0].clientY;
      }
    }, { passive: false });
    zoomOverlay.addEventListener("touchmove", (e) => {
      if (!state.galleryOpen || currentItem()?.kind !== "image") return;
      if (e.touches.length >= 2) {
        e.preventDefault();
        const a = e.touches[0];
        const b = e.touches[1];
        const mid = touchMidpoint(a, b);
        const distance = touchDistance(a, b);
        if (touchMode !== "pinch" || !touchLastDistance) {
          touchMode = "pinch";
          touchLastDistance = distance;
          touchLastMidX = mid.x;
          touchLastMidY = mid.y;
          return;
        }
        state.galleryPanX += mid.x - touchLastMidX;
        state.galleryPanY += mid.y - touchLastMidY;
        zoomGalleryAt(
          mid.x,
          mid.y,
          distance / touchLastDistance
        );
        touchLastDistance = distance;
        touchLastMidX = mid.x;
        touchLastMidY = mid.y;
        scheduleGalleryTransform();
        return;
      }
      if (e.touches.length === 1 && touchMode === "pan") {
        e.preventDefault();
        const t = e.touches[0];
        state.galleryPanX += t.clientX - touchLastX;
        state.galleryPanY += t.clientY - touchLastY;
        touchLastX = t.clientX;
        touchLastY = t.clientY;
        scheduleGalleryTransform();
      }
    }, { passive: false });
    zoomOverlay.addEventListener("touchend", (e) => {
      if (!state.galleryOpen || currentItem()?.kind !== "image") return;
      if (e.touches.length >= 2) {
        const a = e.touches[0];
        const b = e.touches[1];
        const mid = touchMidpoint(a, b);
        touchMode = "pinch";
        touchLastDistance = touchDistance(a, b);
        touchLastMidX = mid.x;
        touchLastMidY = mid.y;
        return;
      }
      if (e.touches.length === 1) {
        touchMode = "pan";
        touchLastX = e.touches[0].clientX;
        touchLastY = e.touches[0].clientY;
        touchLastDistance = 0;
        return;
      }
      touchMode = "none";
      touchLastDistance = 0;
    }, { passive: false });
    zoomOverlay.addEventListener("touchcancel", () => {
      touchMode = "none";
      touchLastDistance = 0;
    }, { passive: true });
    document.addEventListener("keydown", (e) => {
      if (!state.galleryOpen) return;
      if (["INPUT", "SELECT", "TEXTAREA"].includes(e.target?.tagName)) return;
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeGallery();
      } else if (e.key === "ArrowLeft") {
        e.preventDefault();
        e.stopImmediatePropagation();
        previousGalleryImage();
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        e.stopImmediatePropagation();
        nextGalleryImage();
      }
    }, { capture: true });
  }

  // src/ui/window.js
  function initWindowObserver() {
    new ResizeObserver(() => {
      if (state.mobileMode || state.panelHidden || state.galleryOpen) return;
      const r = panel.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) {
        panel.style.width = Math.round(r.width) + "px";
        panel.style.height = Math.round(r.height) + "px";
      }
      panel.style.overflow = "hidden";
      updatePanelScale();
      savePanel();
    }).observe(panel);
    addEventListener("resize", () => {
      if (state.mobileMode) {
        if (!panel.classList.contains("sc-download-open")) {
          panel.style.width = "86px";
          panel.style.minWidth = "86px";
          panel.style.maxWidth = "86px";
        }
        fitMobilePanel();
        panel.style.left = clamp(
          num(panel.style.left) || 14,
          0,
          Math.max(0, innerWidth - panel.offsetWidth)
        ) + "px";
        panel.style.top = clamp(
          num(panel.style.top) || 120,
          0,
          Math.max(0, innerHeight - panel.offsetHeight)
        ) + "px";
      } else if (!state.panelHidden && !state.galleryOpen) {
        panel.style.width = clamp(
          panel.offsetWidth,
          230,
          viewportWidth()
        ) + "px";
        panel.style.height = clamp(
          panel.offsetHeight,
          150,
          viewportHeight()
        ) + "px";
        panel.style.left = clamp(
          num(panel.style.left) || 14,
          0,
          Math.max(0, innerWidth - panel.offsetWidth)
        ) + "px";
        panel.style.top = clamp(
          num(panel.style.top) || 120,
          0,
          Math.max(0, innerHeight - panel.offsetHeight)
        ) + "px";
        updatePanelScale();
        savePanel();
      }
      if (state.galleryOpen) applyInfoSize();
    });
    addEventListener("pagehide", () => savePanel(), { capture: true });
    addEventListener("beforeunload", () => savePanel(), { capture: true });
    addEventListener("pageshow", (event) => {
      if (!event.persisted || !isThreadPage() || state.mobileMode) return;
      state.savedPanel = readSavedPanel();
      if (!state.savedPanel || !Object.keys(state.savedPanel).length) return;
      restoreSavedPanel();
      if (!state.panelHidden) {
        panel.style.display = "block";
        updatePanelScale();
        savePanel();
      }
    });
    addEventListener("popstate", () => {
      if (!isThreadPage() || state.mobileMode) return;
      setTimeout(() => {
        state.savedPanel = readSavedPanel();
        restoreSavedPanel();
        if (!state.panelHidden && !state.galleryOpen) {
          panel.style.display = "block";
          updatePanelScale();
        }
      }, 100);
    });
  }

  // src/boot.js
  function boot() {
    if (!document.documentElement) {
      setTimeout(boot, 0);
      return;
    }
    if ($("#sc-controls")) return;
    injectStyles();
    initPanelShell();
    initAutoScroll();
    initImageControls();
    initPanelControls();
    initScriptInfoFont();
    initPanelFooter();
    initDownloadView();
    initDownloadMenu();
    initPanelButtons();
    initScriptInfo();
    initChangelog();
    initScriptViewer();
    initMobile();
    initGalleryDom();
    initGalleryInfo();
    initGallerySlideshow();
    initMediaActions();
    initGalleryMediaButtons();
    initGalleryActions();
    initGalleryZoom();
    initWindowObserver();
    let galleryAttachTimer = null;
    const observerMediaSelector = 'img.bbImage, video, iframe, a[href*="redgifs.com"], a[href*="cyberdrop."], a[href*="bunkr."], a[href*="turbo.cr/"],a[href*="turbo.co/"]';
    const observerPostSelector = 'article.message--post, .message--post, article[data-content^="post-"], [data-content^="post-"]';
    const isRelevantAddedNode = (node) => {
      if (!(node instanceof Element)) return false;
      if (node.closest("#sc-controls,#sc-gallery-info,#sc-download-fullscreen,#sc-script-info-overlay,#sc-gallery-media-hold,#sc-zoom-overlay,#sc-zoom-info,.sc-video-info-probe,.sc-post-gallery-actions")) return false;
      if (node.matches("#sc-controls,#sc-gallery-info,#sc-download-fullscreen,#sc-script-info-overlay,#sc-gallery-media-hold,#sc-zoom-overlay,#sc-zoom-info,.sc-video-info-probe,.sc-post-gallery-actions")) return false;
      return node.matches(observerMediaSelector) || node.matches(observerPostSelector) || !!node.querySelector(observerMediaSelector) || !!node.querySelector(observerPostSelector);
    };
    const bodyObserver = new MutationObserver((records) => {
      if (!isThreadPage()) return;
      let relevant = false;
      for (const record of records) {
        if (record.type === "attributes") {
          const target = record.target;
          if (target instanceof HTMLVideoElement) autoStartThenPauseThreadVideo(target);
          else if (target instanceof HTMLSourceElement) autoStartThenPauseThreadVideo(target.closest("video"));
        }
        for (const node of record.addedNodes) {
          inspectThreadVideoNode(node);
          if (isRelevantAddedNode(node)) relevant = true;
        }
      }
      if (!relevant || galleryAttachTimer !== null) return;
      galleryAttachTimer = setTimeout(() => {
        galleryAttachTimer = null;
        if (isThreadPage()) attachGallery();
      }, 220);
    });
    const initialize = async () => {
      if (!isThreadPage()) {
        state.loading = false;
        panel.style.display = "none";
        return;
      }
      bodyObserver.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ["src", "data-src"]
      });
      state.loading = false;
      attachGallery();
      autoStartThenPauseThreadVideos();
      if (state.mobileMode) {
        applyMobileMode();
      } else {
        panel.classList.remove("sc-mobile");
        restoreLabels();
        restoreSavedPanel();
        extraControls.style.display = state.moreControlsOpen ? "flex" : "none";
        moreButton.textContent = state.moreControlsOpen ? "Hide More Controls" : "More Controls";
        updateExpandButton();
        if (num(state.savedPanel.height) >= 150) {
          panel.style.overflow = "hidden";
          updatePanelScale();
          savePanel();
        } else {
          fitDesktopPanel();
        }
      }
      if (state.panelHidden) {
        hideMainPanel();
      } else {
        panel.style.display = "block";
        if (state.mobileMode) {
          mobileShowButton.style.display = "none";
          hideAllButton.textContent = "H";
          updateExpandButton();
          preloadStatus.style.display = "none";
        } else {
          showMediaPanelButton.style.display = "none";
          mobileShowButton.style.display = "none";
          hideAllButton.textContent = state.allImagesHidden ? "Show All Images" : "Hide All Images";
          updateExpandButton();
        }
      }
      preloadImages();
      const pending = GM_getValue(MOST_RECENT_ACTION_KEY, null);
      if (pending && typeof pending === "object" && pending.createdAt && Date.now() - pending.createdAt < 12e4) {
        setTimeout(continueMostRecentPost, 500);
      } else if (pending) {
        GM_setValue(MOST_RECENT_ACTION_KEY, null);
      }
    };
    initialize();
  }

  // src/main.js
  if (!runTurboFrameController()) {
    if (document.documentElement) {
      boot();
    } else {
      document.addEventListener("DOMContentLoaded", boot, { once: true });
    }
  }
})();
