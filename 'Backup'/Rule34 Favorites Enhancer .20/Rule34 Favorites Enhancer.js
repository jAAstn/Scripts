// ==UserScript==
// @name         Rule34 Favorites Enhancer
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      4.20
// @description  Favoriten hervorheben, alle laden & sortieren (Score/Random) – direkt in der rule34.xxx-Galerie
// @match        https://rule34.xxx/index.php?page=post&s=list*
// @match        https://rule34.xxx/index.php?page=post&s=view&id=*
// @match        https://rule34.xxx/index.php?page=favorites&s=view&id=*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAABOAACBEBD/UVH///9FPR7/AAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC
// @tag          Eigene Scripts
// @grant        unsafeWindow
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function () {
    'use strict';

(() => {
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

  // src/core.js
  var DB_NAME = "R34FavDB";
  var STORE_NAME = "favoritesStore";
  var CACHE_VERSION = 3;
  var PageType = {
    FAVORITE_VIEW: "FAVORITE_VIEW",
    POST_LIST: "POST_LIST",
    POST_VIEW: "POST_VIEW",
    UNKNOWN: "UNKNOWN"
  };
  function getPageType() {
    const url = window.location.href;
    if (url.includes("page=favorites&s=view&id=")) return PageType.FAVORITE_VIEW;
    if (url.includes("page=post&s=list")) return PageType.POST_LIST;
    if (url.includes("page=post&s=view")) return PageType.POST_VIEW;
    return PageType.UNKNOWN;
  }
  var pageType = getPageType();
  var state = {
    allImages: [],
    loadedImages: [],
    images: void 0,
    results: [],
    allImageIds: /* @__PURE__ */ new Set(),
    resultIds: /* @__PURE__ */ new Set(),
    fromBack: false,
    needScan: false,
    fullScan: false,
    actualFavCount: void 0,
    prevFavCount: void 0,
    appendLoadedSave: false,
    prevUserId: void 0,
    lastImageId: void 0,
    userId: void 0,
    borderFavs: true,
    queueSaveTimeout: null,
    removalQueueCache: /* @__PURE__ */ new Set(),
    additionalQueueCache: /* @__PURE__ */ new Set(),
    scanInProgress: false,
    scanIncomplete: false,
    failedScanPages: /* @__PURE__ */ new Set(),
    searchButton: null,
    retryButton: null,
    undoButton: null,
    lastRemoved: null,
    favCountOnLastUpdate: void 0,
    indexedDbImagesPromise: null
  };
  function getIdFromUrl() {
    const url = window.location.href;
    const idx = url.indexOf("id=");
    if (idx === -1) return null;
    const start = idx + 3;
    const end = url.indexOf("&", start);
    return url.substring(start, end === -1 ? url.length : end);
  }
  function getPostIdFromLink(link) {
    if (!link) return null;
    try {
      return new URL(link, document.baseURI).searchParams.get("id");
    } catch {
      return link.match(/[?&]id=([^&]+)/)?.[1] || null;
    }
  }
  function getImageId(image) {
    if (!image) return null;
    const link = typeof image.link === "string" ? image.link : image.closest?.("a[href]")?.href;
    const linkedId = getPostIdFromLink(link);
    if (linkedId) return String(linkedId);
    if (!image.closest && image.id !== void 0 && image.id !== null) {
      const cachedId = String(image.id);
      if (/^\d+$/.test(cachedId)) return cachedId;
    }
    return getThumbImgId(image);
  }
  function getThumbImgId(img) {
    const link = img?.closest?.("a[href]");
    const postId = getPostIdFromLink(link?.href);
    if (postId) return String(postId);
    const legacyId = img?.src?.split("?")[1];
    return /^\d+$/.test(legacyId || "") ? legacyId : null;
  }
  function parseStoredJson(value, fallback) {
    if (!value || value === "undefined") return fallback;
    try {
      return JSON.parse(value);
    } catch {
      return fallback;
    }
  }
  function parseFavoriteCount(value) {
    const digits = String(value ?? "").replace(/[^0-9]/g, "");
    if (!digits) return null;
    const count = Number(digits);
    return Number.isSafeInteger(count) && count >= 0 ? count : null;
  }
  function normalizeCacheImages(payload) {
    if (Array.isArray(payload)) return payload.filter((image) => image && image.id);
    if (!payload || typeof payload !== "object" || !Array.isArray(payload.images)) return [];
    const version = Number(payload.version);
    if (Number.isFinite(version) && version > CACHE_VERSION) return [];
    return payload.images.filter((image) => image && image.id);
  }

  // src/storage.js
  var dbPromise = null;
  function openDB() {
    if (dbPromise) return dbPromise;
    const current = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => db.close();
        db.onclose = () => {
          if (dbPromise === current) dbPromise = null;
        };
        resolve(db);
      };
      request.onerror = () => {
        if (dbPromise === current) dbPromise = null;
        reject(request.error);
      };
    });
    dbPromise = current;
    return current;
  }
  async function idbSet(key, val) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      store.put(val, key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error("IndexedDB transaction failed"));
      tx.onabort = () => reject(tx.error || new Error("IndexedDB transaction aborted"));
    });
  }
  async function idbGet(key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readonly");
      const store = tx.objectStore(STORE_NAME);
      const request = store.get(key);
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  }
  async function loadAllImagesFromIndexedDB(callback) {
    try {
      if (!state.indexedDbImagesPromise) {
        state.indexedDbImagesPromise = (async () => {
          let payload = await idbGet("allImagesPayload");
          if (!payload && state.userId) {
            payload = await idbGet(`allImagesPayload:${state.userId}`);
            if (payload) await idbSet("allImagesPayload", payload);
          }
          if (!payload) return [];
          const normalizedImages = normalizeCacheImages(payload);
          if (!normalizedImages.length && payload.images?.length) return [];
          if (!Array.isArray(payload) && Number(payload.version) !== CACHE_VERSION) {
            await idbSet("allImagesPayload", {
              ...payload,
              version: CACHE_VERSION,
              images: normalizedImages
            });
          }
          return normalizedImages;
        })();
      }
      callback(await state.indexedDbImagesPromise);
    } catch (e) {
      console.error("Fehler beim Laden (IDB):", e);
      callback([]);
    }
  }
  async function saveAllImagesToIndexedDB() {
    const data = state.allImages.map((img) => {
      const id = getImageId(img);
      if (!id) return null;
      return {
        src: img.getAttribute("src"),
        link: `index.php?page=post&s=view&id=${id}`,
        id,
        score: img.score
      };
    }).filter(Boolean);
    if (state.appendLoadedSave) {
      data.push(...state.loadedImages.filter((img) => img?.id).map((img) => ({
        src: img.src,
        link: img.link,
        id: img.id,
        score: img.score
      })));
    }
    const payload = {
      version: CACHE_VERSION,
      userId: state.userId,
      updatedAt: Date.now(),
      images: data
    };
    try {
      await idbSet("allImagesPayload", payload);
    } catch (e) {
      console.error("Speichern in IndexedDB fehlgeschlagen:", e);
      throw e;
    }
  }
  function loadSavedData() {
    const savedborderFavs = localStorage.getItem("borderFavs");
    state.borderFavs = parseStoredJson(savedborderFavs, true);
    const scopedFromBackKey = state.userId ? `fromBack:${state.userId}` : null;
    const savedFromBack = localStorage.getItem("fromBack") ?? (scopedFromBackKey ? localStorage.getItem(scopedFromBackKey) : null);
    state.fromBack = parseStoredJson(savedFromBack, false);
    localStorage.removeItem("fromBack");
    if (scopedFromBackKey) localStorage.removeItem(scopedFromBackKey);
    const savedPrevFavCount = localStorage.getItem("prevFavCount") ?? (state.userId ? localStorage.getItem(`prevFavCount:${state.userId}`) : null);
    state.prevFavCount = parseStoredJson(savedPrevFavCount, 0);
    state.prevUserId = loadSavedUserId();
  }
  function loadSavedUserId() {
    const saved = localStorage.getItem("userId") ?? (state.userId ? localStorage.getItem(`userId:${state.userId}`) : null);
    return parseStoredJson(saved, null);
  }
  function getStoredQueue(key) {
    const raw = localStorage.getItem(key) ?? (state.userId ? localStorage.getItem(`${key}:${state.userId}`) : null);
    const value = parseStoredJson(raw, []);
    return Array.isArray(value) ? value : [];
  }
  function getRemovalQueue() {
    const stored = getStoredQueue("removalQueue");
    state.removalQueueCache.forEach((id) => stored.push(id));
    return [...new Set(stored.map(String))];
  }
  function clearRemovalQueue() {
    state.removalQueueCache.clear();
    localStorage.removeItem("removalQueue");
  }
  function addToRemovalQueue(id) {
    state.removalQueueCache.add(String(id));
    saveQueuesDebounced();
  }
  function removeFromRemovalQueue(id) {
    const strId = String(id);
    state.removalQueueCache.delete(strId);
    let stored = getStoredQueue("removalQueue");
    stored = stored.filter((x) => String(x) !== strId);
    localStorage.setItem("removalQueue", JSON.stringify(stored));
  }
  function getAdditionalQueue() {
    const stored = getStoredQueue("additionalQueue");
    state.additionalQueueCache.forEach((id) => stored.push(id));
    return [...new Set(stored.map(String))];
  }
  function clearAdditionalQueue() {
    state.additionalQueueCache.clear();
    localStorage.removeItem("additionalQueue");
  }
  function addToAdditionalQueue(id) {
    state.additionalQueueCache.add(String(id));
    saveQueuesDebounced();
  }
  function removeFromAdditionalQueue(id) {
    const strId = String(id);
    state.additionalQueueCache.delete(strId);
    let stored = getStoredQueue("additionalQueue");
    stored = stored.filter((x) => String(x) !== strId);
    localStorage.setItem("additionalQueue", JSON.stringify(stored));
  }
  function saveQueuesDebounced() {
    if (state.queueSaveTimeout) clearTimeout(state.queueSaveTimeout);
    state.queueSaveTimeout = setTimeout(() => {
      if (state.removalQueueCache.size > 0) {
        const stored = new Set(getStoredQueue("removalQueue").map(String));
        state.removalQueueCache.forEach((id) => stored.add(String(id)));
        localStorage.setItem("removalQueue", JSON.stringify([...stored]));
        state.removalQueueCache.clear();
      }
      if (state.additionalQueueCache.size > 0) {
        const stored = new Set(getStoredQueue("additionalQueue").map(String));
        state.additionalQueueCache.forEach((id) => stored.add(String(id)));
        localStorage.setItem("additionalQueue", JSON.stringify([...stored]));
        state.additionalQueueCache.clear();
      }
    }, 500);
  }

  // src/api.js
  var MAX_RETRIES = 5;
  var BACKOFF_BASE_MS = 2e3;
  var MAX_BACKOFF_MS = 3e4;
  var _RateLimiter_instances, tick_fn;
  var RateLimiter = class {
    constructor({ concurrency, ratePerSecond }) {
      __privateAdd(this, _RateLimiter_instances);
      this.concurrency = concurrency;
      this.delayMs = Math.round(1e3 / ratePerSecond);
      this.active = 0;
      this.queue = [];
    }
    async run(fn) {
      if (this.active >= this.concurrency) {
        await new Promise((resolve) => this.queue.push(resolve));
      }
      this.active += 1;
      try {
        await __privateMethod(this, _RateLimiter_instances, tick_fn).call(this);
        return await fn();
      } finally {
        this.active -= 1;
        const next = this.queue.shift();
        if (next) next();
      }
    }
  };
  _RateLimiter_instances = new WeakSet();
  tick_fn = async function() {
    const last = this.lastRunAt || 0;
    const wait = Math.max(0, this.delayMs - (Date.now() - last));
    if (wait > 0) await new Promise((r) => setTimeout(r, wait));
    this.lastRunAt = Date.now();
  };
  var pageRequestLimiter = new RateLimiter({ concurrency: 5, ratePerSecond: 1 });
  var FAV_COUNT_TTL_MS = 5e3;
  var favCountCache = { uid: null, value: null, at: 0 };
  var favCountInFlight = null;
  function getFavoritesCount(uid) {
    const now = Date.now();
    if (favCountCache.uid === uid && now - favCountCache.at < FAV_COUNT_TTL_MS) {
      return Promise.resolve(favCountCache.value);
    }
    if (favCountInFlight) return favCountInFlight;
    favCountInFlight = (async () => {
      try {
        const resp = await fetch(`https://rule34.xxx/index.php?page=account&s=profile&id=${uid}`);
        if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
        const doc = new DOMParser().parseFromString(await resp.text(), "text/html");
        const favLink = Array.from(doc.querySelectorAll("a")).find((a) => a.href.includes("page=favorites&s=view"));
        if (!favLink || favLink.textContent === null) throw new Error("Favorites link not found");
        const count = parseFavoriteCount(favLink.textContent);
        favCountCache = { uid, value: count, at: Date.now() };
        return count;
      } catch (e) {
        console.error("Error fetching favorites count:", e);
        return null;
      } finally {
        favCountInFlight = null;
      }
    })();
    return favCountInFlight;
  }
  async function addFavorite(id) {
    try {
      const resp = await fetch(`https://rule34.xxx/public/addfav.php?id=${id}`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
      const status = parseInt(await resp.text(), 10);
      return status === 3;
    } catch (e) {
      console.error("Add favorite failed:", e);
      return false;
    }
  }
  function getRetryDelay(retryCount) {
    const exponential = BACKOFF_BASE_MS * Math.pow(2, retryCount);
    const jitter = Math.floor(Math.random() * 750);
    return Math.min(exponential + jitter, MAX_BACKOFF_MS);
  }
  async function fetchFavoritesPage(page, retryCount = 0) {
    const url = `https://rule34.xxx/index.php?page=favorites&s=view&id=${state.userId}&pid=${page * 50}`;
    try {
      const response = await pageRequestLimiter.run(() => fetch(url));
      if (response.status === 429 || response.status === 503) {
        if (retryCount >= MAX_RETRIES) {
          console.error(`Page ${page}: max retries`);
          return null;
        }
        await new Promise((r) => setTimeout(r, getRetryDelay(retryCount)));
        return fetchFavoritesPage(page, retryCount + 1);
      }
      if (!response.ok) throw new Error(`HTTP ${response.status}`);
      const doc = new DOMParser().parseFromString(await response.text(), "text/html");
      if (!doc.querySelector(".thumb img[src]")) {
        throw new Error("Favorites page contains no thumbnails");
      }
      return doc;
    } catch (err) {
      if (retryCount < MAX_RETRIES) {
        await new Promise((r) => setTimeout(r, getRetryDelay(retryCount)));
        return fetchFavoritesPage(page, retryCount + 1);
      }
      console.error(`Page ${page}: failed after ${MAX_RETRIES} retries.`, err);
      return null;
    }
  }

  // src/ui.js
  function displayScanStatus(text) {
    const el = document.getElementById("progress");
    if (el) el.textContent = text;
  }
  function createActionButton({ label, color = "#808080", hoverColor = null, marginRight = "10px", marginLeft = null, display = "inline-block" }) {
    const btn = document.createElement("button");
    btn.textContent = label;
    btn.style.color = "white";
    btn.style.backgroundColor = color;
    if (marginRight !== null) btn.style.marginRight = marginRight;
    if (marginLeft !== null) btn.style.marginLeft = marginLeft;
    btn.style.padding = "5px 10px";
    btn.style.border = "1px solid #ccc";
    btn.style.borderRadius = "3px";
    btn.style.cursor = "pointer";
    btn.style.fontSize = "30px";
    btn.style.display = display;
    if (hoverColor) {
      btn.onmouseover = () => {
        btn.style.backgroundColor = hoverColor;
      };
      btn.onmouseout = () => {
        btn.style.backgroundColor = color;
      };
    }
    return btn;
  }
  function shuffleInPlace(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  var galleryObserver = null;
  function renderResultsToGalleryChunked(items = state.results, batchSize = 50) {
    const imageList = document.querySelector("#content > div.image-list");
    if (!imageList) return;
    if (galleryObserver) galleryObserver.disconnect();
    imageList.innerHTML = "";
    let index = 0;
    let isRendering = false;
    const sentinel = document.createElement("div");
    sentinel.id = "lazy-sentinel";
    sentinel.style.height = "1px";
    sentinel.style.margin = "30px auto";
    imageList.appendChild(sentinel);
    function renderChunk() {
      if (isRendering) return;
      isRendering = true;
      const fragment = document.createDocumentFragment();
      for (let i = 0; i < batchSize && index < items.length; i++, index++) {
        const post = items[index];
        const outerSpan = document.createElement("span");
        outerSpan.style.alignSelf = "flex-start";
        outerSpan.style.display = "grid";
        outerSpan.style.gridTemplateRows = "auto 10px";
        outerSpan.style.contentVisibility = "auto";
        outerSpan.style.containIntrinsicSize = "auto 240px";
        const thumb = document.createElement("span");
        thumb.className = "thumb";
        const a = document.createElement("a");
        a.href = post.link;
        a.id = `p${post.id}`;
        a.onclick = function() {
          document.location = post.link;
          return false;
        };
        const img = document.createElement("img");
        img.src = post.src;
        img.alt = "image_thumb";
        img.title = `Score: ${post.score || 0}`;
        img.border = "0";
        img.loading = "lazy";
        img.decoding = "async";
        img.referrerPolicy = "no-referrer";
        a.appendChild(img);
        thumb.appendChild(a);
        const remove = document.createElement("a");
        remove.href = "#";
        remove.onclick = async function() {
          try {
            const resp = await fetch(`index.php?page=favorites&s=delete&id=${post.id}&return`);
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            removeFromAdditionalQueue(post.id);
            addToRemovalQueue(post.id);
            const idx = state.results.indexOf(post);
            if (idx !== -1) state.results.splice(idx, 1);
            state.resultIds.delete(post.id);
            outerSpan.remove();
            state.lastRemoved = post;
            if (state.undoButton) state.undoButton.style.display = "inline-block";
          } catch (e) {
            console.error("Remove failed:", e);
          }
          return false;
        };
        const removeText = document.createElement("b");
        removeText.textContent = "Remove";
        remove.appendChild(removeText);
        outerSpan.appendChild(thumb);
        outerSpan.appendChild(document.createElement("br"));
        outerSpan.appendChild(remove);
        fragment.appendChild(outerSpan);
      }
      imageList.insertBefore(fragment, sentinel);
      isRendering = false;
      if (index >= items.length) {
        galleryObserver.disconnect();
        sentinel.remove();
      }
    }
    galleryObserver = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !isRendering) renderChunk();
    });
    galleryObserver.observe(sentinel);
    renderChunk();
  }
  function createHeaderUI() {
    const header = document.getElementById("header");
    const navbar = document.getElementById("navbar");
    if (!header || !navbar) return;
    const inputContainer = document.createElement("div");
    inputContainer.style.marginTop = "-50px";
    inputContainer.style.marginLeft = "0px";
    inputContainer.style.marginBottom = "-5px";
    const sortContainer = document.createElement("div");
    sortContainer.style.display = "inline-block";
    sortContainer.style.marginRight = "10px";
    sortContainer.style.marginLeft = "37%";
    sortContainer.style.position = "sticky";
    [{ label: "Score", value: "score" }, { label: "Random", value: "random" }].forEach((sort) => {
      const btn = createActionButton({ label: sort.label, marginRight: null, marginLeft: "5px" });
      btn.addEventListener("click", async () => {
        if (!state.results || state.results.length === 0) {
          const payload = await idbGet("allImagesPayload");
          if (payload && payload.images) {
            const removed = new Set(getRemovalQueue());
            state.results = payload.images.filter((img) => img?.id && !removed.has(String(img.id)));
            state.resultIds = new Set(state.results.map((result) => String(result.id)));
          }
          if (!state.results || state.results.length === 0) {
            alert("Keine Ergebnisse. Bitte zuerst \xFCber Search-Button laden.");
            return;
          }
        }
        if (sort.value === "score") {
          state.results.sort((a, b) => (parseInt(b.score, 10) || 0) - (parseInt(a.score, 10) || 0));
        } else {
          shuffleInPlace(state.results);
        }
        renderResultsToGalleryChunked(state.results);
      });
      sortContainer.appendChild(btn);
    });
    const searchBtn = createActionButton({ label: "Search", color: "#e26c5e", hoverColor: "#c45a4b", marginLeft: "-5px" });
    state.searchButton = searchBtn;
    searchBtn.onclick = () => {
      scan();
    };
    const retryBtn = createActionButton({ label: "Retry", color: "#d08a2c", hoverColor: "#b5741f", display: "none" });
    state.retryButton = retryBtn;
    retryBtn.onclick = () => {
      retryFailedPages();
    };
    const undoBtn = createActionButton({ label: "Undo", color: "#2e7d32", hoverColor: "#1b5e20", display: "none" });
    state.undoButton = undoBtn;
    undoBtn.onclick = () => {
      undoLastRemoved();
    };
    const progress = document.createElement("span");
    progress.id = "progress";
    progress.style.marginLeft = "0px";
    progress.style.fontSize = "25px";
    inputContainer.appendChild(sortContainer);
    inputContainer.appendChild(searchBtn);
    inputContainer.appendChild(retryBtn);
    inputContainer.appendChild(undoBtn);
    inputContainer.appendChild(progress);
    header.insertBefore(inputContainer, navbar.nextSibling);
  }
  async function undoLastRemoved() {
    const post = state.lastRemoved;
    if (!post) return;
    const ok = await addFavorite(post.id);
    if (!ok) {
      console.error("Undo failed: Server-Add fehlgeschlagen");
      return;
    }
    removeFromRemovalQueue(post.id);
    state.lastRemoved = null;
    if (state.undoButton) state.undoButton.style.display = "none";
    if (!state.resultIds.has(post.id)) {
      state.resultIds.add(post.id);
      state.results.unshift(post);
    }
    renderResultsToGalleryChunked(state.results);
  }

  // src/highlight.js
  var BORDER_COLOR = "#ff0000";
  var BORDER_WIDTH = "2.5px";
  var STYLE_BOXSHADOW = `0 0 0 ${BORDER_WIDTH} ${BORDER_COLOR}`;
  var idSet = null;
  var additionalSet = null;
  var removalSet = null;
  var cachesReady = false;
  var processedImgs = /* @__PURE__ */ new WeakSet();
  function markImage(img) {
    img.style.boxShadow = STYLE_BOXSHADOW;
    img.style.opacity = "0.3";
    processedImgs.add(img);
  }
  function unmarkImage(img) {
    img.style.boxShadow = "";
    img.style.opacity = "";
    processedImgs.delete(img);
  }
  function shouldHighlight(imgId) {
    return additionalSet.has(imgId) || idSet.has(imgId) && !removalSet.has(imgId);
  }
  function processImg(img) {
    if (processedImgs.has(img)) return;
    const imgId = String(getThumbImgId(img));
    if (shouldHighlight(imgId)) markImage(img);
    else processedImgs.add(img);
  }
  function processThumbBatch(root = document) {
    if (!cachesReady) return;
    root.querySelectorAll("div.image-list span.thumb img").forEach(processImg);
  }
  function addImageBorderById(id) {
    const el = document.getElementById(`s${id}`) || document.getElementById(`p${id}`);
    const img = el?.querySelector("img");
    if (img) markImage(img);
  }
  function removeImageHighlightById(id) {
    const el = document.getElementById(`s${id}`) || document.getElementById(`p${id}`);
    const img = el?.querySelector("img");
    if (img) unmarkImage(img);
  }
  function syncAdditionalSet() {
    additionalSet = new Set(getAdditionalQueue());
  }
  function handleUserReturn() {
    if (!cachesReady) return;
    const prevRemovalSet = removalSet;
    syncAdditionalSet();
    removalSet = new Set(getRemovalQueue());
    additionalSet.forEach((id) => addImageBorderById(id));
    if (prevRemovalSet) {
      removalSet.forEach((id) => {
        if (!prevRemovalSet.has(id)) removeImageHighlightById(id);
      });
    }
  }
  function observeNewThumbs() {
    const container = document.querySelector("#content > div.image-list") || document.body;
    const mo = new MutationObserver((mutations) => {
      if (!cachesReady) return;
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType !== 1) return;
          if (node.matches?.("span.thumb img")) {
            processImg(node);
          } else {
            node.querySelectorAll?.("span.thumb img").forEach(processImg);
          }
        });
      }
    });
    mo.observe(container, { childList: true, subtree: true });
    return mo;
  }
  var ADD_FAV_HOOK_MAX_RETRIES = 20;
  var ADD_FAV_HOOK_RETRY_MS = 500;
  function hookAddFav(attempt = 0) {
    if (typeof unsafeWindow.addFav !== "function") {
      if (attempt < ADD_FAV_HOOK_MAX_RETRIES) {
        setTimeout(() => hookAddFav(attempt + 1), ADD_FAV_HOOK_RETRY_MS);
      }
      return;
    }
    const orig = unsafeWindow.addFav;
    unsafeWindow.addFav = function(postId) {
      const cleanId = String(postId).replace(/[^0-9]/g, "");
      if (cleanId) {
        addToAdditionalQueue(cleanId);
        additionalSet?.add(cleanId);
      }
      orig.apply(this, arguments);
      if (state.borderFavs && cleanId) addImageBorderById(cleanId);
    };
  }
  function highlightFavs() {
    hookAddFav();
    const saved = localStorage.getItem("borderFavs");
    state.borderFavs = parseStoredJson(saved, true) === true;
    if (!state.borderFavs) return;
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") handleUserReturn();
    });
    loadAllImagesFromIndexedDB((loadedImgs) => {
      idSet = new Set(loadedImgs.map((img) => String(img.id)));
      additionalSet = new Set(getAdditionalQueue());
      removalSet = new Set(getRemovalQueue());
      cachesReady = true;
      observeNewThumbs();
      processThumbBatch();
    });
  }

  // src/scan.js
  function extractImagesAndTags(doc, loadedImgs, pageNumber = null) {
    const postScores = /* @__PURE__ */ new Map();
    if (loadedImgs) {
      state.images = loadedImgs;
    } else {
      doc.querySelectorAll("script").forEach((script) => {
        if (!script.textContent.includes("score:")) return;
        const re = /posts\[(\d+)\]\s*=\s*{[\s\S]*?score:\s*['"](-?\d+)['"]/g;
        let m;
        while ((m = re.exec(script.textContent)) !== null) postScores.set(m[1], m[2]);
      });
      state.images = doc.querySelectorAll(".thumb img[src]");
    }
    state.images.forEach((image) => {
      const imageId = getImageId(image);
      if (!imageId) return;
      if (!loadedImgs) {
        if (pageNumber !== null) image.__r34Page = pageNumber;
        image.score = postScores.get(imageId) || null;
        if (!state.allImageIds.has(imageId)) {
          state.allImageIds.add(imageId);
          state.allImages.push(image);
        }
      }
      const post = {
        link: loadedImgs && image.link || `index.php?page=post&s=view&id=${imageId}`,
        src: image.src,
        id: imageId,
        score: image.score,
        page: pageNumber
      };
      if (!state.resultIds.has(post.id)) {
        state.resultIds.add(post.id);
        state.results.push(post);
      }
    });
    if (!loadedImgs && state.images.length) {
      state.lastImageId = getImageId(state.images[state.images.length - 1]);
    }
  }
  function sortScanResultsByPage() {
    const pageOf = (value) => Number.isFinite(value?.__r34Page) ? value.__r34Page : Number.MAX_SAFE_INTEGER;
    const resultPageOf = (value) => Number.isFinite(value?.page) ? value.page : Number.MAX_SAFE_INTEGER;
    state.allImages.sort((a, b) => pageOf(a) - pageOf(b));
    state.results.sort((a, b) => resultPageOf(a) - resultPageOf(b));
    if (state.allImages.length) state.lastImageId = getImageId(state.allImages[state.allImages.length - 1]);
  }
  function setScanInProgress(value) {
    state.scanInProgress = value;
    if (state.searchButton) {
      state.searchButton.disabled = value;
      state.searchButton.style.opacity = value ? "0.6" : "1";
      state.searchButton.style.cursor = value ? "wait" : "pointer";
    }
  }
  function resetScanStatus() {
    state.scanIncomplete = false;
    state.failedScanPages = /* @__PURE__ */ new Set();
    updateRetryButtonVisibility();
  }
  function markScanIncomplete(page, error) {
    state.scanIncomplete = true;
    state.failedScanPages.add(page);
    console.error(`Scan page ${page} incomplete:`, error || "page could not be loaded");
  }
  function updateRetryButtonVisibility() {
    if (state.retryButton) {
      state.retryButton.style.display = state.scanIncomplete && state.failedScanPages.size > 0 ? "inline-block" : "none";
    }
  }
  async function retryFailedPages() {
    if (state.scanInProgress) return;
    const failedPages = [...state.failedScanPages];
    if (failedPages.length === 0) return;
    setScanInProgress(true);
    try {
      let done = 0;
      for (const page of failedPages) {
        try {
          const doc = await fetchFavoritesPage(page);
          if (!doc) {
            markScanIncomplete(page);
          } else {
            extractImagesAndTags(doc, void 0, page);
            state.failedScanPages.delete(page);
          }
        } catch (err) {
          markScanIncomplete(page, err);
        }
        done++;
        displayScanStatus(`retrying: ${done} / ${failedPages.length}`);
      }
      state.scanIncomplete = state.failedScanPages.size > 0;
      sortScanResultsByPage();
      await finishScanAndDisplay();
    } finally {
      setScanInProgress(false);
    }
  }
  async function scan() {
    if (state.scanInProgress) return;
    if (state.needScan && !Number.isFinite(state.actualFavCount)) {
      displayScanStatus("favorites count unavailable");
      return;
    }
    setScanInProgress(true);
    resetScanStatus();
    state.results = [];
    state.resultIds = /* @__PURE__ */ new Set();
    try {
      if (state.needScan) {
        if (state.fullScan) {
          state.allImages = [];
          state.allImageIds = /* @__PURE__ */ new Set();
          state.appendLoadedSave = false;
        }
        if (state.fullScan) await searchAllPages();
        else await searchNewPages();
      } else {
        await loadAllPages();
      }
    } catch (e) {
      state.scanIncomplete = true;
      displayScanStatus("scan failed");
      console.error("Scan failed:", e);
    } finally {
      updateRetryButtonVisibility();
      setScanInProgress(false);
    }
  }
  async function loadAllPages() {
    state.results = [];
    state.resultIds = /* @__PURE__ */ new Set();
    extractImagesAndTags(false, state.loadedImages);
    await finishScanAndDisplay();
  }
  async function pagedFetch({ startPage = 0, maxPages = Infinity, statusSuffix = "" } = {}) {
    const totalPages = Math.min(maxPages, Math.ceil((Number(state.actualFavCount) || 0) / 50));
    let loadedCount = Math.max(0, startPage);
    const pages = [];
    for (let page = Math.max(0, startPage); page < totalPages; page++) pages.push(page);
    await Promise.all(pages.map(async (page) => {
      try {
        const doc = await fetchFavoritesPage(page);
        if (!doc) {
          markScanIncomplete(page);
          return;
        }
        extractImagesAndTags(doc, void 0, page);
        if (state.images && state.images.length > 0) loadedCount++;
        displayScanStatus(`scanning: ${loadedCount} / ${totalPages}${statusSuffix}`);
      } catch (err) {
        markScanIncomplete(page, err);
      }
    }));
    return totalPages;
  }
  async function searchAllPages(startPage = 0) {
    if (startPage === 0) {
      state.allImages = [];
      state.allImageIds = /* @__PURE__ */ new Set();
      state.results = [];
      state.resultIds = /* @__PURE__ */ new Set();
      state.appendLoadedSave = false;
    }
    await pagedFetch({ startPage, statusSuffix: "  (full)" });
    sortScanResultsByPage();
    await finishScanAndDisplay();
  }
  async function searchNewPages() {
    state.allImages = [];
    state.results = [];
    state.allImageIds = /* @__PURE__ */ new Set();
    state.resultIds = /* @__PURE__ */ new Set();
    const totalPages = await pagedFetch({ maxPages: 10 });
    sortScanResultsByPage();
    const lastResultId = state.lastImageId;
    const indexToDelete = state.loadedImages.findIndex((item) => getPostIdFromLink(item.link) === lastResultId);
    if (indexToDelete !== -1) {
      state.loadedImages.splice(0, indexToDelete + 1);
      extractImagesAndTags(false, state.loadedImages);
      state.appendLoadedSave = true;
      await finishScanAndDisplay();
    } else if (totalPages <= 10) {
      resetScanStatus();
      await searchAllPages(0);
    } else {
      await searchAllPages(10);
    }
  }
  async function finishScanAndDisplay() {
    if (state.needScan && !state.scanIncomplete) {
      try {
        await saveAllImagesToIndexedDB();
        localStorage.setItem("prevFavCount", JSON.stringify(state.actualFavCount));
        localStorage.setItem("userId", JSON.stringify(state.userId));
        clearRemovalQueue();
        clearAdditionalQueue();
      } catch {
        displayScanStatus("scan saved failed");
      }
    } else if (state.scanIncomplete) {
      displayScanStatus(`scan incomplete (${state.failedScanPages.size} page(s) failed)`);
    }
    updateRetryButtonVisibility();
    renderResultsToGalleryChunked(state.results);
  }
  async function fastCheckForScanIsNeeded() {
    const savedUserId = loadSavedUserId();
    if (!savedUserId) return false;
    if (String(getIdFromUrl()) !== String(savedUserId)) {
      return document.getElementById("progress")?.textContent !== "new user";
    }
    const favCount = await getFavoritesCount(state.userId);
    if (!Number.isFinite(favCount)) return false;
    const haveNew = favCount !== state.favCountOnLastUpdate;
    if (haveNew && Number.isFinite(state.favCountOnLastUpdate)) {
      state.favCountOnLastUpdate = favCount;
      return true;
    }
    return false;
  }
  var VISIBILITY_CHECK_MIN_INTERVAL_MS = 12e3;
  var lastVisibilityCheckAt = 0;
  var visibilityCheckInFlight = null;
  function switchedToFavPage() {
    const now = Date.now();
    if (visibilityCheckInFlight) return;
    if (now - lastVisibilityCheckAt < VISIBILITY_CHECK_MIN_INTERVAL_MS) return;
    lastVisibilityCheckAt = now;
    visibilityCheckInFlight = fastCheckForScanIsNeeded().then((result) => {
      if (result) location.reload();
    }).catch((err) => console.error("Visibility-Check fehlgeschlagen:", err)).finally(() => {
      visibilityCheckInFlight = null;
    });
  }
  function visibilityChangeHandler() {
    if (document.visibilityState === "visible") switchedToFavPage();
  }
  async function init() {
    createHeaderUI();
    document.addEventListener("click", function(e) {
      const target = e.target.closest("a");
      if (target?.getAttribute("onclick")?.includes("favorites&s=delete")) {
        const m = target.getAttribute("onclick").match(/id=(\d+)/);
        if (m) {
          removeFromAdditionalQueue(m[1]);
          addToRemovalQueue(m[1]);
        }
      }
    }, true);
    document.addEventListener("visibilitychange", visibilityChangeHandler);
    try {
      const favoritesCount = await getFavoritesCount(state.userId);
      if (!Number.isFinite(favoritesCount) || favoritesCount < 0) {
        state.actualFavCount = null;
        state.needScan = true;
        state.fullScan = true;
        displayScanStatus("favorites count unavailable");
        return;
      }
      state.actualFavCount = favoritesCount;
      state.favCountOnLastUpdate = favoritesCount;
      const loadedImgs = await new Promise((resolve) => loadAllImagesFromIndexedDB(resolve));
      const removalSet2 = new Set(getRemovalQueue());
      state.loadedImages = loadedImgs.filter((img) => !removalSet2.has(img.id));
      state.needScan = true;
      state.fullScan = true;
      if (state.prevUserId) {
        if (state.userId === state.prevUserId) {
          if (state.prevFavCount > 0 && state.loadedImages.length > 0) {
            state.fullScan = false;
            const loadedFirstId = state.loadedImages[0].id;
            async function getFirstIdCheck() {
              const pid = new URLSearchParams(window.location.search).get("pid");
              return pid === "0" || pid === null ? document : await fetchFavoritesPage(0);
            }
            const pageDoc = await getFirstIdCheck();
            const firstThumb = pageDoc?.querySelector(".thumb img");
            const actualFirstId = getPostIdFromLink(firstThumb?.parentElement?.href);
            if (!actualFirstId) {
              displayScanStatus("need scan");
              return;
            }
            if (loadedFirstId !== actualFirstId && !state.fromBack || favoritesCount !== state.prevFavCount) {
              displayScanStatus("scanned (new)");
            } else {
              state.needScan = false;
              state.allImages = state.loadedImages;
              state.allImageIds = new Set(state.loadedImages.map((img) => img.id));
              displayScanStatus("scanned");
            }
          } else {
            displayScanStatus("need scan");
          }
        } else {
          displayScanStatus("new user");
        }
      } else {
        displayScanStatus("need scan");
      }
    } catch (e) {
      console.error("Fehler w\xE4hrend der Initialisierung:", e);
    }
  }
  if (pageType === PageType.FAVORITE_VIEW) {
    state.userId = getIdFromUrl();
    loadSavedData();
    highlightFavs();
    init();
  } else if (pageType === PageType.POST_LIST) {
    highlightFavs();
  } else if (pageType === PageType.POST_VIEW) {
    highlightFavs();
  }
})();

})();
