// =============================================================================
// SimpCity Toolkit – Content-Script (Hover + 1-Klick)
// =============================================================================
// Klassisches Script (keine ES-Module in MV3-Content-Scripts). Die Matching-
// Logik liegt im Service Worker; hier kommt die fertige Site-Regel an.
// =============================================================================

(() => {
  "use strict";
  if (window.top !== window) return;

  const SIZE_TTL = 5 * 60 * 1000;
  const MAX_CACHE = 400;
  const BEST_TTL = 10 * 60 * 1000;
  const MAX_BEST = 300;
  const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "gif", "webp", "avif", "bmp", "svg", "jfif", "heic", "heif"];
  const PAGE_FAILURE_HINT =
    "Aktiviere den Blob-Notfall (Download-Weg → „Blob-Notfall“); er umgeht den " +
    "Referer. „Nur API“ funktioniert nur bei Dateien ohne Referer-Schutz.";

  const state = {
    enabled: false,
    site: null,
    info: null,
    download: null,
    bound: false,
    overlay: null,
    toast: null,
    target: null,
    hoverToken: 0,
    currentHovered: null,
    lastCursor: { x: 0, y: 0 },
    movePending: false,
    lastEvent: null,
    bestCache: new Map(),
    hoverTimer: 0,
    sizeCache: new Map(),
    sizePending: new Map(),
    dimCache: new Map(),
  };

  const send = (message) => chrome.runtime.sendMessage(message).catch(() => null);
  const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes <= 0) return "";
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
    if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${bytes} B`;
  }

  function typeOf(url) {
    try {
      const parsed = new URL(url, location.href);
      const format = (parsed.searchParams.get("format") || "").toLowerCase();
      if (IMAGE_EXTENSIONS.includes(format)) return format.toUpperCase();
      const leaf = parsed.pathname.split("/").pop() || "";
      const match = leaf.match(/\.([a-z0-9]{2,5})$/i);
      return match ? match[1].toUpperCase() : "Datei";
    } catch (error) {
      return "Datei";
    }
  }

  function basename(path) {
    return String(path || "").split("/").pop() || "";
  }

  function safeDecode(text) {
    try {
      return decodeURIComponent(text);
    } catch (error) {
      return text;
    }
  }

  function isThumbnail(url, element) {
    if (element && element.closest && element.closest("span.thumb, .preview")) return true;
    try {
      const path = new URL(url, location.href).pathname.toLowerCase();
      return (
        path.includes("/thumbnails/") ||
        path.includes("/thumbs/") ||
        /(^|\/)thumbnail[_\-.].*/.test(path) ||
        /(^|\/)thumb[_\-.].*/.test(path)
      );
    } catch (error) {
      return false;
    }
  }

  function matchesAny(element, selectors) {
    for (const selector of selectors || []) {
      try {
        if (element.matches(selector) || element.closest(selector)) return true;
      } catch (error) {
        /* ungültiger Selektor wird ignoriert */
      }
    }
    return false;
  }

  function isExcluded(element) {
    if (!state.site) return false;
    if (matchesAny(element, state.site.excludeSelectors)) return true;
    if (state.site.selectors.length && !matchesAny(element, state.site.selectors)) return true;
    return false;
  }

  function isFileLink(url) {
    const extensions = state.download?.fileExtensions || [];
    try {
      const leaf = new URL(url, location.href).pathname.split("/").pop() || "";
      const match = leaf.match(/\.([a-z0-9]{2,5})$/i);
      return match ? extensions.includes(match[1].toLowerCase()) : false;
    } catch (error) {
      return false;
    }
  }

  function isImageUrl(url) {
    try {
      const parsed = new URL(url, location.href);
      if (!/^https?:$/i.test(parsed.protocol)) return false;
      const format = (parsed.searchParams.get("format") || "").toLowerCase();
      if (IMAGE_EXTENSIONS.includes(format)) return true;
      const match = (parsed.pathname.split("/").pop() || "").match(/\.([a-z0-9]{2,5})$/i);
      return match ? IMAGE_EXTENSIONS.includes(match[1].toLowerCase()) : false;
    } catch (error) {
      return false;
    }
  }

  function srcsetLargest(value) {
    let best = null;
    for (const part of String(value || "").split(",")) {
      const bits = part.trim().split(/\s+/);
      const url = bits[0] || "";
      if (!url || url.startsWith("data:")) continue;
      const descriptor = bits[1] || "";
      const width = /^(\d+)w$/i.exec(descriptor);
      const density = /^([\d.]+)x$/i.exec(descriptor);
      const score = width ? Number(width[1]) : density ? Number(density[1]) : 0;
      if (!best || score > best.score) best = { url, score };
    }
    return best?.url || "";
  }

  /** Explizite große Varianten am Element (srcset, data-*), ohne Raten. */
  function explicitImageCandidates(target) {
    const el = target.el;
    if (!el) return [];
    const urls = [];
    const data = el.dataset || {};
    for (const key of ["full", "original", "orig", "large", "largesrc", "hires", "image", "zoom", "src", "url"]) {
      const value = data[key] || el.getAttribute(`data-${key}`);
      if (value) urls.push(value);
    }
    const largest = srcsetLargest(el.getAttribute("srcset") || "");
    if (largest) urls.push(largest);
    const picture = el.closest("picture");
    if (picture) {
      for (const source of picture.querySelectorAll("source[srcset]")) {
        const candidate = srcsetLargest(source.getAttribute("srcset"));
        if (candidate) urls.push(candidate);
      }
    }
    if (target.sourceUrl && isImageUrl(target.sourceUrl)) urls.push(target.sourceUrl);
    const resolved = urls.map((value) => {
      try {
        return new URL(value, location.href).href.split("#")[0];
      } catch (error) {
        return "";
      }
    });
    return [...new Set(resolved)].filter((value) => /^https?:/i.test(value) && value !== target.url);
  }

  /** Geratene Thumbnail-Varianten; werden erst beim Klick wirklich geladen. */
  function transformCandidates(value) {
    try {
      const parsed = new URL(value, location.href);
      const out = [];
      let path = parsed.pathname;
      const addPath = (nextPath) => {
        if (!nextPath || nextPath === path) return;
        const next = new URL(parsed.href);
        next.pathname = nextPath;
        out.push(next.href);
      };
      for (const [from, to] of [
        ["/panda/th/", "/panda/"],
        ["/th/", "/"],
        ["/thumbs/", "/"],
        ["/thumbnails/", "/"],
        ["/thumb/", "/"],
      ]) {
        if (path.includes(from)) addPath(path.replace(from, to));
      }
      addPath(path.replace(/([_-](?:thumb|thumbnail|small|preview|tiny))(\.[a-z0-9]{2,5})$/i, "$2"));
      addPath(path.replace(/\.(?:md|th)(\.[a-z0-9]{2,5})$/i, "$1"));
      addPath(path.replace(/-\d{2,4}x\d{2,4}(\.[a-z0-9]{2,5})$/i, "$1"));
      for (const key of ["w", "width", "h", "height", "resize", "size"]) {
        if (!parsed.searchParams.has(key)) continue;
        const next = new URL(parsed.href);
        next.searchParams.delete(key);
        out.push(next.href);
      }
      const name = (parsed.searchParams.get("name") || "").toLowerCase();
      if (["small", "thumb", "thumbnail", "medium", "tiny"].includes(name)) {
        for (const target of ["large", "orig", "original"]) {
          const next = new URL(parsed.href);
          next.searchParams.set("name", target);
          out.push(next.href);
        }
      }
      if (parsed.hostname.endsWith("twimg.com") && !parsed.searchParams.has("name")) {
        const next = new URL(parsed.href);
        next.searchParams.set("name", "orig");
        out.push(next.href);
      }
      if (parsed.hostname.includes("instagram") || parsed.hostname.includes("cdninstagram")) {
        const next = new URL(parsed.href);
        next.pathname = next.pathname.replace(/\/s\d+x\d+\//i, "/s1080x1080/");
        if (next.pathname !== parsed.pathname) out.push(next.href);
      }
      return [...new Set(out)].filter((candidate) => candidate !== parsed.href);
    } catch (error) {
      return [];
    }
  }

  function probeDims(url) {
    if (!url || !/^https?:/i.test(url)) return Promise.resolve(null);
    if (state.dimCache.has(url)) return Promise.resolve({ ...state.dimCache.get(url), url });
    return new Promise((resolve) => {
      const image = new Image();
      let settled = false;
      const done = (value) => {
        if (settled) return;
        settled = true;
        resolve(value);
      };
      image.onload = () => {
        const dims = { width: image.naturalWidth, height: image.naturalHeight };
        if (!dims.width || !dims.height) {
          done(null);
          return;
        }
        if (state.dimCache.size >= MAX_CACHE) state.dimCache.clear();
        state.dimCache.set(url, dims);
        done({ ...dims, url });
      };
      image.onerror = () => done(null);
      image.src = url;
      setTimeout(() => done(null), 5000);
    });
  }

  async function localBest(target, deep) {
    const current = await imageDimensions(target);
    const candidates = explicitImageCandidates(target);
    if (deep) candidates.push(...transformCandidates(target.url));
    const unique = [...new Set(candidates)].filter((candidate) => candidate !== target.url).slice(0, 6);
    const probed = await Promise.all(unique.map(probeDims));
    let best = null;
    for (const item of probed) {
      if (!item?.width || !item?.height) continue;
      if (!best || item.width * item.height > best.width * best.height) best = item;
    }
    if (best && best.width * best.height > (current.width || 0) * (current.height || 0)) {
      return { url: best.url, width: best.width, height: best.height, upgraded: true };
    }
    return { url: target.url, width: current.width || 0, height: current.height || 0, upgraded: false };
  }

  function remoteBest(target, { timeoutMs = 3500 } = {}) {
    if (!target.sourceUrl || !state.download?.bestQuality) return Promise.resolve(null);
    const source = target.sourceUrl.toLowerCase();
    // Nur die bewiesenen Quellen: goonbox (auch via SimpCity-Redirect) oder ein
    // direkter Bild-Link. Fremde Artikel-/Post-Seiten werden nicht ausgewertet.
    const fast =
      source.includes("goonbox.") ||
      source.includes("/redirect/") ||
      isImageUrl(target.sourceUrl);
    if (!fast) return Promise.resolve(null);
    return new Promise((resolve) => {
      let settled = false;
      const done = (value) => {
        if (settled) return;
        settled = true;
        clearTimeout(timer);
        resolve(value);
      };
      const timer = setTimeout(() => done(null), timeoutMs);
      send({
        type: "best-image",
        url: target.url,
        sourceUrl: target.sourceUrl,
        pageUrl: location.href,
      })
        .then((result) => done(result?.ok && result.url ? result : null))
        .catch(() => done(null));
    });
  }

  /**
   * Nur eine nachweislich größere Remote-Variante ersetzt das lokale Ergebnis.
   * Ohne Maße zählt die Dateigröße – eine 100-Byte-„Original“-URL darf ein
   * 18-KB-Thumbnail nicht verdrängen. Goonbox-API-Ergebnisse sind maßgeblich.
   */
  function remoteWins(remote, local, currentSize) {
    const localArea = (local.width || 0) * (local.height || 0);
    const remoteArea = (remote.width || 0) * (remote.height || 0);
    if (remote.via === "goonbox") {
      // Die API liefert das echte Original; fehlen dort Maße, bleibt sie
      // trotzdem maßgeblich (anders als eine unbestätigte Fremd-URL).
      if (remoteArea && localArea) return remoteArea > localArea;
      return true;
    }
    if (remoteArea && localArea) return remoteArea > localArea;
    if (remoteArea) return true;
    if (local.upgraded) return false;
    if (remote.size > 0 && currentSize > 0) return remote.size > currentSize;
    return false;
  }

  async function resolveBest(target, { deep = false, timeoutMs = 3500 } = {}) {
    if (!state.download?.bestQuality || target.kind !== "image") return { url: target.url };
    const key = `${target.sourceUrl || ""}|${target.url}|${deep ? "deep" : "quick"}`;
    const cached = state.bestCache.get(key);
    if (cached && Date.now() - cached.ts < BEST_TTL) return cached.value;

    const [local, remote] = await Promise.all([
      localBest(target, deep),
      remoteBest(target, { timeoutMs }),
    ]);
    let best = local;
    if (remote?.url && remote.url !== target.url) {
      const remoteArea = (remote.width || 0) * (remote.height || 0);
      const needsSize = remote.via !== "goonbox" && !remoteArea && !best.upgraded;
      const currentSize = needsSize ? await getSize(target.url) : 0;
      if (remoteWins(remote, best, currentSize)) best = { ...remote, upgraded: true };
    } else if (remote?.url) {
      best = {
        ...best,
        width: remote.width || best.width,
        height: remote.height || best.height,
        size: remote.size || best.size,
        mime: remote.mime || best.mime,
        filename: remote.filename || best.filename,
        via: remote.via || best.via,
      };
    }

    if (state.bestCache.size >= MAX_BEST) state.bestCache.clear();
    state.bestCache.set(key, { value: best, ts: Date.now() });
    return best;
  }

  /** Liefert { kind, el, url, name? } für ein Hover-Ziel. */
  function resolveTarget(node) {
    if (!(node instanceof Element)) return null;

    const img = node.tagName === "IMG" ? node : node.closest("picture")?.querySelector("img");
    if (img) {
      const raw = img.currentSrc && !img.currentSrc.startsWith("data:") ? img.currentSrc : img.src;
      const url = raw || "";
      if (!url) return null;
      if (state.site.ignoreThumbs && isThumbnail(url, img)) return null;
      if (isExcluded(img)) return null;
      const link = img.closest("a[href]");
      const sourceUrl = link && /^https?:/i.test(link.href) && link.href !== url ? link.href : "";
      return { kind: "image", el: img, url, sourceUrl };
    }

    const background = getComputedStyle(node).backgroundImage;
    const backgroundMatch = background && background.match(/url\(["']?([^"')]+)["']?\)/);
    if (backgroundMatch) {
      const url = new URL(backgroundMatch[1], location.href).href;
      if (state.site.ignoreThumbs && isThumbnail(url, node)) return null;
      if (isExcluded(node)) return null;
      const link = node.closest("a[href]");
      const sourceUrl = link && /^https?:/i.test(link.href) && link.href !== url ? link.href : "";
      return { kind: "image", el: node, url, background: true, sourceUrl };
    }

    if (state.site.fileLinks) {
      const link = node.closest("a[href]");
      if (link && isFileLink(link.href)) {
        if (isExcluded(link)) return null;
        return { kind: "file", el: link, url: link.href };
      }
    }
    return null;
  }

  // --- Overlay ---------------------------------------------------------------

  function ensureOverlay() {
    if (state.overlay?.isConnected) return state.overlay;
    const overlay = document.createElement("div");
    overlay.className = "sct-overlay";
    overlay.setAttribute("role", "tooltip");
    (document.body || document.documentElement).appendChild(overlay);
    state.overlay = overlay;
    applyOverlayStyle();
    return overlay;
  }

  function applyOverlayStyle() {
    const info = state.info;
    if (!info || !state.overlay) return;
    Object.assign(state.overlay.style, {
      maxWidth: `${info.maxWidth}px`,
      maxHeight: `${info.maxHeight}px`,
      fontSize: `${info.font}px`,
      opacity: String(info.opacity),
    });
  }

  function positionOverlay(element) {
    const overlay = state.overlay;
    if (!overlay) return;
    const rect = element.getBoundingClientRect();
    const useCursor = state.info?.anchor === "cursor";
    const x = useCursor ? state.lastCursor.x + 16 : rect.left + 8;
    const y = useCursor ? state.lastCursor.y + 20 : rect.top + 8;
    const width = overlay.offsetWidth || 1;
    const height = overlay.offsetHeight || 1;
    overlay.style.left = `${clamp(x, 6, Math.max(6, window.innerWidth - width - 6))}px`;
    overlay.style.top = `${clamp(y, 6, Math.max(6, window.innerHeight - height - 6))}px`;
  }

  function renderOverlay(text, warning, element) {
    const overlay = ensureOverlay();
    overlay.textContent = text;
    overlay.classList.toggle("sct-overlay--warn", Boolean(warning));
    overlay.style.display = "block";
    positionOverlay(element);
  }

  function hideOverlay() {
    state.hoverToken += 1;
    state.target = null;
    clearTimeout(state.hoverTimer);
    state.hoverTimer = 0;
    if (state.overlay) state.overlay.style.display = "none";
  }

  // --- Größe & Maße ----------------------------------------------------------

  function getSize(url) {
    const cached = state.sizeCache.get(url);
    if (cached && Date.now() - cached.ts < SIZE_TTL) return Promise.resolve(cached.size);
    if (state.sizePending.has(url)) return state.sizePending.get(url);
    const promise = send({ type: "probe", url, pageUrl: location.href })
      .then((result) => {
        const size = Number(result?.size) || 0;
        if (size > 0) {
          if (state.sizeCache.size >= MAX_CACHE) state.sizeCache.clear();
          state.sizeCache.set(url, { size, ts: Date.now() });
        }
        return size;
      })
      .catch(() => 0)
      .finally(() => state.sizePending.delete(url));
    state.sizePending.set(url, promise);
    return promise;
  }

  function imageDimensions(target) {
    const { el, url } = target;
    if (!target.background && el.naturalWidth > 0) {
      return Promise.resolve({ width: el.naturalWidth, height: el.naturalHeight });
    }
    if (!target.background) {
      return new Promise((resolve) => {
        let settled = false;
        const done = (value) => {
          if (settled) return;
          settled = true;
          resolve(value);
        };
        el.addEventListener(
          "load",
          () => done({ width: el.naturalWidth, height: el.naturalHeight }),
          { once: true },
        );
        el.addEventListener("error", () => done({ width: 0, height: 0 }), { once: true });
        setTimeout(() => done({ width: 0, height: 0 }), 4000);
      });
    }
    return probeDims(url).then((dims) => dims || { width: 0, height: 0 });
  }

  // --- Hover -----------------------------------------------------------------

  async function describe(target, token) {
    if (target.kind === "image") {
      // Die angezeigte URL ist oft nur ein Thumbnail; wenn die goonbox-API die
      // Originalmaße kennt, zeigen wir diese statt der Thumbnail-Größe.
      const best = await resolveBest(target, { deep: false });
      if (token !== state.hoverToken) return null;
      const dims = best.width > 0 && best.height > 0
        ? { width: best.width, height: best.height }
        : await imageDimensions(target);
      if (token !== state.hoverToken) return null;
      if (dims.width > 0 && dims.height > 0) {
        if (dims.width < state.site.minWidth || dims.height < state.site.minHeight) return null;
      }
      const size = state.info.showSize
        ? best.size > 0 ? best.size : await getSize(best.url)
        : 0;
      if (token !== state.hoverToken) return null;
      const warning =
        dims.height > 0 && state.site.minDownloadHeight > 0 && dims.height < state.site.minDownloadHeight;
      const parts = [];
      if (dims.width > 0) parts.push(`${dims.width}×${dims.height}`);
      if (state.info.showType) parts.push(typeOf(best.url));
      if (size > 0) parts.push(formatBytes(size));
      if (best.upgraded) parts.push("Original");
      return { text: `${warning ? "⚠️ " : ""}${parts.join(" · ")}`, warning };
    }

    const size = state.info.showSize ? await getSize(target.url) : 0;
    if (token !== state.hoverToken) return null;
    const parts = [safeDecode(target.url.split("/").pop() || "")];
    if (state.info.showType) parts.push(typeOf(target.url));
    if (size > 0) parts.push(formatBytes(size));
    return { text: parts.join(" · "), warning: false };
  }

  async function showFor(target) {
    const token = ++state.hoverToken;
    state.target = target;
    const description = await describe(target, token);
    if (!description) {
      // Zu kleines/ignoriertes Ziel: Ein alter Tooltip darf nicht stehen
      // bleiben, sonst zeigt er weiter die Maße des vorherigen Bildes.
      if (token === state.hoverToken) hideOverlay();
      return;
    }
    if (token !== state.hoverToken) return;
    if (!target.el.isConnected) {
      hideOverlay();
      return;
    }
    renderOverlay(description.text, description.warning, target.el);
  }

  function handleMove(event) {
    state.lastCursor = { x: event.clientX, y: event.clientY };
    if (!state.enabled || !state.site?.hover) return;
    const node = event.target;
    if (!(node instanceof Element)) {
      hideOverlay();
      return;
    }
    if (node === state.currentHovered) {
      if (state.overlay?.style.display === "block" && state.target) positionOverlay(state.target.el);
      return;
    }
    state.currentHovered = node;
    const target = resolveTarget(node);
    clearTimeout(state.hoverTimer);
    if (!target) {
      hideOverlay();
      return;
    }
    // Kurz warten: Bei schnellem Überfahren mehrerer Bilder soll nicht für
    // jedes eine API-Anfrage rausgehen.
    state.hoverTimer = setTimeout(() => {
      state.hoverTimer = 0;
      if (state.currentHovered === node) void showFor(target);
    }, 120);
  }

  // --- Download --------------------------------------------------------------

  function toast(message, kind = "info") {
    let element = state.toast;
    if (!element?.isConnected) {
      element = document.createElement("div");
      element.className = "sct-toast";
      (document.body || document.documentElement).appendChild(element);
      state.toast = element;
    }
    element.textContent = message;
    element.dataset.kind = kind;
    element.classList.add("sct-toast--show");
    clearTimeout(element._timer);
    element._timer = setTimeout(() => element.classList.remove("sct-toast--show"), 5000);
  }

  function hiddenFrame(url) {
    // Ein iframe pro Download: Ein gemeinsames Frame würde bei zwei schnellen
    // Klicks den ersten Download durch das neue `src` abbrechen. Es bleibt bis
    // zum bestätigten Abschluss (oder Fehler); läuft der Download nach dem
    // Warte-Fenster noch, bleibt es bis `pagehide` stehen.
    const frame = document.createElement("iframe");
    frame.style.cssText =
      "position:fixed;width:1px;height:1px;left:-9999px;top:-9999px;opacity:0;border:0;pointer-events:none";
    frame.setAttribute("aria-hidden", "true");
    frame.setAttribute("tabindex", "-1");
    (document.body || document.documentElement).appendChild(frame);
    frame.src = url;
    return frame;
  }

  function anchorFallback(url) {
    const anchor = document.createElement("a");
    anchor.href = url;
    // Neuer Tab: Scheitert der Download, darf die aktuelle Thread-Seite nicht
    // zur Mediendatei navigieren.
    anchor.target = "_blank";
    anchor.rel = "noopener noreferrer";
    anchor.style.display = "none";
    (document.body || document.documentElement).appendChild(anchor);
    anchor.click();
    anchor.remove();
  }

  async function startDownload(target) {
    let best = { url: target.url };
    if (target.kind === "image") {
      // Klick löst die gründliche Suche aus (goonbox-API, direkte Bild-Links
      // und geratene Thumbnail-Varianten), nicht nur die Hover-Variante.
      const slow = setTimeout(() => toast("Suche Original …"), 300);
      // Großzügiger als beim Hover: Der Klick darf auf die API warten, statt
      // vorzeitig das Thumbnail zu laden (Service-Worker-Fetch-Limit: 8 s).
      best = await resolveBest(target, { deep: true, timeoutMs: 9000 });
      clearTimeout(slow);
      const minHeight = state.site?.minDownloadHeight || 0;
      if (best.height > 0 && minHeight > 0 && best.height < minHeight) {
        toast(`Original ist nur ${best.width}×${best.height} px – Mindesthöhe ${minHeight} px.`, "warn");
        return;
      }
    }

    const resolved = Boolean(best.upgraded) || best.url !== target.url;
    const result = await send({
      type: "download",
      url: best.url,
      pageUrl: location.href,
      sourceUrl: target.sourceUrl || "",
      filename: target.kind === "file" ? target.name : best.filename || undefined,
      // Schon aufgelöst: Der Service Worker soll die größere lokale Variante
      // nicht durch ein kleineres Remote-Ergebnis ersetzen.
      resolved,
      resolvedWidth: best.width || 0,
      resolvedHeight: best.height || 0,
      resolvedSize: best.size || 0,
      resolvedVia: best.via || "",
    });
    if (!result?.ok) {
      const hint = result?.hint || (result?.mode === "page" ? PAGE_FAILURE_HINT : "Anderer Weg: Einstellungen → Download-Weg.");
      toast(`${result?.error || "Download konnte nicht gestartet werden."} ${hint}`, "error");
      return;
    }

    const resolution = result.original?.width
      ? ` (${result.original.width}×${result.original.height})`
      : "";
    if (result.mode !== "page") {
      toast(`Download: ${basename(result.path)}${resolution}`, "ok");
      return;
    }

    toast("Download läuft …");
    const frame = hiddenFrame(result.url || best.url);
    const confirmed = await send({ type: "await-page", token: result.token });
    if (confirmed?.ok) {
      if (confirmed.completed) {
        // Erst nach dem bestätigten Endzustand entfernen; ein frühes Entfernen
        // kann einen noch laufenden großen Download abbrechen.
        setTimeout(() => frame.remove(), 5000);
      } else {
        // Der Download läuft nach dem Warte-Fenster noch. Das iframe muss
        // bleiben, sonst bricht Chrome die Übertragung beim Entfernen ab.
        window.addEventListener("pagehide", () => frame.remove(), { once: true });
      }
      // Ein noch laufender Download ist kein abgeschlossener Erfolg; bei
      // `completed` hat Chrome den Endzustand bereits bestätigt.
      const prefix = confirmed.completed ? "Download" : "Download gestartet";
      toast(`${prefix}: ${basename(result.path)}${resolution}`, confirmed.completed ? "ok" : "info");
      return;
    }
    // Kein Download erkannt: einmal klassisch als Anchor versuchen (neuer Tab).
    setTimeout(() => frame.remove(), 5000);
    anchorFallback(result.url || best.url);
    toast(`Seiten-Download nicht bestätigt. ${confirmed?.hint || PAGE_FAILURE_HINT}`, "warn");
  }

  function onClick(event) {
    if (!state.enabled || !state.site?.download) return;
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    if (!(event.target instanceof Element)) return;
    const target = resolveTarget(event.target);
    if (!target) return;
    // Nur die Standardaktion (Navigation zur Bild-URL) verhindern. Die
    // Propagation bleibt intakt: Andere Seiten-Skripte hängen ebenfalls an
    // `document` (z. B. das Instagram-QOL-Skript mit „Like + Weiter“ auf
    // IMG-Klick) und würden sonst nie einen Klick sehen.
    event.preventDefault();
    hideOverlay();
    void startDownload(target);
  }

  // --- Bindung ---------------------------------------------------------------

  function bind() {
    if (state.bound) return;
    state.bound = true;

    document.addEventListener(
      "mousemove",
      (event) => {
        state.lastCursor = { x: event.clientX, y: event.clientY };
        state.lastEvent = event;
        if (state.movePending) return;
        state.movePending = true;
        requestAnimationFrame(() => {
          state.movePending = false;
          const pending = state.lastEvent;
          state.lastEvent = null;
          if (pending) handleMove(pending);
        });
      },
      { passive: true },
    );

    document.addEventListener("mouseleave", () => {
      state.currentHovered = null;
      hideOverlay();
    });
    window.addEventListener("blur", hideOverlay);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) hideOverlay();
    });

    const reposition = () => {
      if (!state.target || !state.overlay?.style.display || state.overlay.style.display === "none") return;
      const rect = state.target.el.getBoundingClientRect();
      if (rect.bottom < 0 || rect.top > window.innerHeight || rect.right < 0 || rect.left > window.innerWidth) {
        hideOverlay();
        return;
      }
      positionOverlay(state.target.el);
    };
    window.addEventListener("scroll", reposition, { passive: true });
    window.addEventListener("resize", reposition);

    document.addEventListener("click", onClick, true);

    chrome.storage.onChanged.addListener((changes, area) => {
      if (area === "local" && changes.settings) void loadConfig();
    });
  }

  async function loadConfig() {
    // Einstellungen können Bestauflösung/goonbox-Suche verändert haben.
    state.bestCache.clear();
    const result = await send({ type: "site-config", url: location.href });
    if (!result?.ok) {
      state.enabled = false;
      return;
    }
    state.site = result.site;
    state.info = result.info;
    state.download = result.download;
    state.enabled = Boolean(result.enabled) && Boolean(result.site) && Boolean(result.info);
    // Immer binden: Sonst erreicht ein späteres Aktivieren aus dem Popup die
    // bereits offene Seite nicht. Alle Handler prüfen `state.enabled` selbst.
    bind();
    applyOverlayStyle();
    if (!state.enabled) hideOverlay();
  }

  void loadConfig();
})();
