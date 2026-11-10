// ==UserScript==
// @name         Instagram Tweaks QOL+ mit Like
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2.3
// @description  ←/→ + A/D + Mausrad für Bilder und Posts. Shift springt direkt zwischen Posts. ESC schließt Posts. Entfernt Werbung. Rechtsklick erlaubt. 1-Linksklick auf IMG: Like + Weiter – KEINE VIDEOS/REELS (Memory Saver).
// @match        https://www.instagram.com/*
// @run-at       document-start
// @icon         https://www.instagram.com/favicon.ico
// @grant        GM_addStyle
// @grant        unsafeWindow
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(function() {
    'use strict';

    // Duplicate-Guard (verhindert Doppel-Ausführung, falls alte Skripte noch aktiv sind)
    if (window.__igTweaksQOLActive) return;
    window.__igTweaksQOLActive = true;

(() => {
  // src/selectors.js
  var nextImg = () => document.querySelector('article button[aria-label="Next"], div[role="dialog"] button[aria-label="Next"]');
  var prevImg = () => document.querySelector('article button[aria-label="Go back"], div[role="dialog"] button[aria-label="Go back"]');
  var nextPgImg = () => document.querySelector('div[role="button"] button[aria-label="Next"]');
  var prevPgImg = () => document.querySelector('div[role="button"] button[aria-label="Go back"]');
  var nextPost = () => document.querySelector('svg[aria-label="Next"], div[role="dialog"] svg[aria-label="Next"]');
  var prevPost = () => document.querySelector('svg[aria-label="Go back"], div[role="dialog"] svg[aria-label="Go back"]');
  var closePost = () => document.querySelector('svg[aria-label="Close"], div[aria-label="Schlie\xDFen"], button[aria-label="Close"]');
  var openFirst = () => document.querySelector('[role="tablist"]');
  var isDialogOpen = () => !!document.querySelector('div[role="dialog"]');
  var currentPostIsReel = () => {
    const dialog = document.querySelector('div[role="dialog"]');
    if (!dialog) return false;
    const article = dialog.querySelector("article");
    if (!article) return false;
    return !!article.querySelector('video, a[href*="/reel/"]');
  };

  // src/reel-skip.js
  var MAX_SKIPS = 15;
  var navTimer = null;
  function navPost(dir) {
    clearInterval(navTimer);
    const getBtn = () => dir === 1 ? nextPost() : prevPost();
    const click = () => getBtn()?.parentElement?.click();
    click();
    let skips = 0;
    let checks = 0;
    navTimer = setInterval(() => {
      if (!isDialogOpen() || skips >= MAX_SKIPS || checks >= 8) {
        clearInterval(navTimer);
        return;
      }
      checks++;
      if (currentPostIsReel()) {
        skips++;
        checks = 0;
        click();
      }
    }, 140);
  }

  // src/navigation.js
  var IGNORED_ROUTES = /^\/$|^\/reels\/|^\/direct\/|^\/accounts\/|^\/your_activity\/|^\/.*\/saved\//g;
  document.addEventListener("keydown", (event) => {
    if (!location.pathname.match(IGNORED_ROUTES)) {
      event.stopPropagation();
      const key = event.key.toLowerCase();
      switch (true) {
        case (event.shiftKey && (event.key === "ArrowRight" || key === "d")):
          navPost(1);
          break;
        case (event.key === "ArrowRight" || key === "d"):
          if (nextImg()) {
            nextImg().click();
          } else if (nextPost()) {
            navPost(1);
          } else if (openFirst()) {
            openFirst().nextSibling?.querySelector("a")?.click();
          } else {
            nextPgImg()?.click();
          }
          break;
        case (event.shiftKey && (event.key === "ArrowLeft" || key === "a")):
          navPost(-1);
          break;
        case (event.key === "ArrowLeft" || key === "a"):
          if (prevImg()) {
            prevImg().click();
          } else if (prevPost()) {
            navPost(-1);
          } else {
            prevPgImg()?.click();
          }
          break;
        case event.key === "Escape":
          closePost()?.click();
          break;
      }
    }
  });
  window.addEventListener("wheel", function(event) {
    if (location.pathname.match(/p/)) {
      if (event.deltaY > 0) {
        if (nextImg()) {
          nextImg().click();
        } else if (nextPost()) {
          navPost(1);
        } else if (openFirst()) {
          openFirst().nextSibling?.querySelector("a")?.click();
        } else {
          nextPgImg()?.click();
        }
      } else {
        if (prevImg()) {
          prevImg().click();
        } else if (prevPost()) {
          navPost(-1);
        } else {
          prevPgImg()?.click();
        }
      }
    }
  });
  document.addEventListener("contextmenu", (event) => {
    const target = event.target;
    const isImage = target.tagName === "IMG";
    const closeBtn = document.querySelector(
      'svg[aria-label="Close"], div[aria-label="Schlie\xDFen"], button[aria-label="Close"], div[role="dialog"] button[aria-label="Close"], div[role="dialog"] svg[aria-label="Close"]'
    );
    if (closeBtn && isImage) {
      event.preventDefault();
      event.stopPropagation();
      const actualButton = closeBtn.closest('button, div[role="button"]') || closeBtn;
      setTimeout(() => {
        actualButton.click();
      }, 10);
      return false;
    }
  });

  // src/rightclick-save.js
  (function() {
    "use strict";
    const css = `
        /* 1) Nicht-interaktive Klick-F\xE4nger-Overlays neben dem Bild-Container deaktivieren */
        ._aagu + div,
        ._aagv + div {
            pointer-events: none !important;
        }

        /* 2) Carousel-Navigation garantiert klickbar */
        ._aagu + div button,
        ._aagv + div button,
        [aria-label="Next"],
        [aria-label="Previous"] {
            pointer-events: auto !important;
        }

        /* 3) Bilder selbst empfangen Klicks/Rechtsklicks */
        ._aagv img,
        ._aagu img,
        article img {
            pointer-events: auto !important;
            user-select: auto !important;
        }
    `;
    if (typeof GM_addStyle !== "undefined") {
      GM_addStyle(css);
    } else {
      const style = document.createElement("style");
      style.type = "text/css";
      style.appendChild(document.createTextNode(css));
      (document.head || document.documentElement).appendChild(style);
    }
    document.addEventListener("contextmenu", (e) => {
      if (e.target.closest("img")) e.preventDefault();
    }, true);
  })();

  // src/reel-blocker.js
  (function() {
    "use strict";
    const INTERCEPTOR = `(function () {
    'use strict';
    if (window.__igReelBlockerInstalled) return;
    window.__igReelBlockerInstalled = true;
    // DIAGNOSTIK: Wenn diese Zeile NICHT im Page-Kontext (top) der Konsole
    // erscheint, wurde das injizierte <script> von Instagrams CSP blockiert
    // \u2192 der fetch-Patch l\xE4uft dann gar nicht (Reels bleiben sichtbar).
    try { console.log('[reel-blocker] installed in page world', location.href); } catch (e) {}
    var __loggedUrls = (window.__igReelBlockerUrls = window.__igReelBlockerUrls || {});

    // ----- Erkennung: Ist ein Item ein Reel? -----
    function isReel(node) {
        if (!node || typeof node !== 'object') return false;
        if (node.__typename === 'GraphReel') return true;   // alte GraphQL-Node
        if (node.is_reel_media === true) return true;       // REST /feed/user/
        if (node.product_type === 'clips') return true;     // REST + XDTMediaDict
        // XDTFeedItem-Union: das eigentliche Media-Objekt liegt in node.media
        // (media_dict kam in neueren Builds auch vor \u2013 beide abdecken).
        var wrapped = node.media || node.media_dict;
        if (wrapped) {
            if (Array.isArray(wrapped)) wrapped = wrapped[0];
            if (wrapped && typeof wrapped === 'object') return isReel(wrapped);
        }
        return false;
    }

    // ----- Reels aus einem geparsten JSON-Body entfernen (defensiv) -----
    // \xC4ndert NUR die Edge-/Item-Arrays in-place; page_info / next_max_id /
    // more_available bleiben erhalten, damit die Pagination weiterl\xE4uft.
    // viaProfileFeedUrl entscheidet, ob eine reine items[]-Antwort ein
    // PROFIL-Feed ist (die items[]-Form gibt es auch in Home-/Tagged-Feeds \u2013
    // die werden nicht angefasst). Liefert null, wenn nichts entfernt wurde
    // (sein Aufrufer gibt dann die ORIGINAL-Antwort unver\xE4ndert weiter,
    // um den Rebuild-Vorgang bei unver\xE4nderten Antworten ganz zu vermeiden).
    //
    // Findet die Profil-Grid-Connection in den bekannten Shapes.
    //   a) XDT: data.xdt_api__v1__feed__user_timeline_graphql_connection
    //      (edges[].node.__typename = XDTMediaDict; Reels nur noch \xFCber
    //      product_type === 'clips' / media_dict erkennbar)
    //   b) neuere XDT-Variante: data.xdt_api__v1__feed__timeline__connection
    //      (edges[].node.__typename = XDTFeedItem) \u2013 NUR auf Profilseiten
    //      (viaProfilePage bzw. data.data.user-Kontext), denn dieselbe
    //      Connection liefert auch den Home-Feed, der NICHT angefasst wird
    //   c) alte Form: data.user.edge_owner_to_timeline_media
    function findProfileGrid(data, viaProfilePage) {
        if (!data || typeof data !== 'object') return null;
        var d = data.data;
        if (!d || typeof d !== 'object') d = null;
        if (d) {
            var conn = d.xdt_api__v1__feed__user_timeline_graphql_connection;
            if (conn && Array.isArray(conn.edges)) return conn;
            var old = d.user && d.user.edge_owner_to_timeline_media;
            if (old && Array.isArray(old.edges)) return old;
            var tl = d.xdt_api__v1__feed__timeline__connection;
            var profileCtx = viaProfilePage === true || (d.user && typeof d.user === 'object');
            if (profileCtx && tl && Array.isArray(tl.edges)) return tl;
        }
        // Eingebettete Server-Daten (__additionalDataLoaded):
        // entry_data.ProfilePage[0].graphql.user bzw. .user
        var ep = data.entry_data && data.entry_data.ProfilePage;
        if (Array.isArray(ep) && ep[0] && typeof ep[0] === 'object') {
            var u = (ep[0].graphql && ep[0].graphql.user) || ep[0].user;
            if (u && typeof u === 'object') {
                var c2 = u.xdt_api__v1__feed__user_timeline_graphql_connection;
                if (c2 && Array.isArray(c2.edges)) return c2;
                var tl2 = u.xdt_api__v1__feed__timeline__connection;
                if (tl2 && Array.isArray(tl2.edges)) return tl2;
                var o2 = u.edge_owner_to_timeline_media;
                if (o2 && Array.isArray(o2.edges)) return o2;
            }
        }
        return null;
    }

    // Reels aus einem geparsten JSON-Body entfernen (defensiv). \xC4ndert NUR die
    // Edge-/Item-Arrays in-place; page_info / next_max_id / more_available
    // bleiben erhalten. Liefert null, wenn nichts entfernt wurde (Aufrufer
    // reicht dann die ORIGINAL-Antwort unver\xE4ndert weiter).
    function stripProfileGridReels(data, viaProfileFeedUrl, viaProfilePage) {
        if (!data || typeof data !== 'object') return null;
        var removed = false;

        var grid = findProfileGrid(data, viaProfilePage);
        if (grid && Array.isArray(grid.edges)) {
            var kept = grid.edges.filter(function (e) { return !isReel(e && e.node); });
            if (kept.length !== grid.edges.length) {
                grid.edges = kept;
                if (grid.page_info) {
                    grid.page_info.has_next_page = kept.length > 0
                        ? grid.page_info.has_next_page
                        : false;
                }
                removed = true;
            }
        } else if (viaProfileFeedUrl && Array.isArray(data.items)) {
            var keptItems = data.items.filter(function (it) { return !isReel(it); });
            if (keptItems.length !== data.items.length) {
                data.items = keptItems;
                removed = true;
            }
        }
        return removed ? data : null;
    }

    // ----- XMLHttpRequest patchen (Profil-Grid l\xE4dt nachweislich \xFCber XHR,
    // NICHT fetch \u2013 kein einziger fetch-Treffer in den Diagnostics) -----
    var origOpen = XMLHttpRequest.prototype.open;
    var origSend = XMLHttpRequest.prototype.send;
    if (typeof origOpen === 'function' && typeof origSend === 'function') {
        XMLHttpRequest.prototype.open = function (method, url) {
            var xhr = this;
            try { xhr.__rbUrl = typeof url === 'string' ? url : ''; } catch (e) {}
            // Listener HIER registrieren (VOR Instagrams eigenem Listener, der
            // zwischen open() und send() registriert wird). In send() w\xE4re es
            // zu sp\xE4t: Instagrams readystatechange-Handler l\xE4uft dann vor
            // unserem Override und liest die Original-Antwort.
            if (!xhr.__rbHooked) {
                xhr.__rbHooked = true;
                try {
                    xhr.addEventListener('readystatechange', function rbOnReady() {
                        try {
                            if (xhr.readyState !== 4) return;
                            var ct = '';
                            var url2 = xhr.__rbUrl || '';
                            try { ct = (xhr.getResponseHeader && xhr.getResponseHeader('content-type')) || ''; } catch (e) {}
                            var isJsonLike = ct.indexOf('json') !== -1 || ct.indexOf('javascript') !== -1;
                            if (!isJsonLike) return;
                            var body = '';
                            try { body = xhr.responseText; } catch (e) { return; }
                            if (!body) return;
                            var obj;
                            try { obj = JSON.parse(body); } catch (e) { return; }
                            var viaUrl = url2.indexOf('/api/v1/feed/user/') !== -1 ||
                                         url2.indexOf('/api/v1/usertags/') !== -1;
                            var path1 = (location.pathname || '').split('/')[1] || '';
                            var isReserved = /^(reels|direct|accounts|explore|p|stories|s|tags|search|your_activity|session|api|about|legal|privacy|help|m)$/i.test(path1);
                            var viaProfilePage = path1.length > 0 && !isReserved;
                            var hasGrid = !!findProfileGrid(obj, viaProfilePage);
                            if (!hasGrid && !viaUrl) return;
                            var g0 = findProfileGrid(obj, viaProfilePage);
                            var n0 = g0 ? g0.edges.length : (Array.isArray(obj.items) ? obj.items.length : -1);
                            // DIAGNOSTIK: product_type-Verteilung ALLER Grid-Knoten,
                            // damit wir sehen, wie Reels im echten Payload markiert
                            // sind (nur erste 20 Knoten, um L\xE4rm klein zu halten).
                            if (g0 && g0.edges) {
                                var pts = [];
                                var maxPts = Math.min(g0.edges.length, 20);
                                for (var pi = 0; pi < maxPts; pi++) {
                                    var pn = g0.edges[pi] && g0.edges[pi].node;
                                    var pm = pn && (pn.media || pn.media_dict || pn);
                                    if (Array.isArray(pm)) pm = pm[0];
                                    pts.push((pm && pm.product_type) || (pm && pm.media_type) || '?');
                                }
                                try { console.log('[reel-blocker] GRID product_types (' + g0.edges.length + '):', pts.join(',')); } catch (e) {}
                            }
                            var stripped = stripProfileGridReels(obj, viaUrl, viaProfilePage);
                            if (stripped === null) return;
                            var g1 = findProfileGrid(stripped, viaProfilePage);
                            var n1 = g1 ? g1.edges.length : (Array.isArray(stripped.items) ? stripped.items.length : -1);
                            var cleaned = JSON.stringify(stripped);
                            try { console.log('[reel-blocker] XHR REELS entfernt (' + (hasGrid ? 'graphql' : 'rest') + ') ' + url2.substring(0, 120) + ' | edges ' + n0 + ' -> ' + n1); } catch (e) {}
                            var jsonType = false;
                            try { jsonType = xhr.responseType === 'json'; } catch (e) {}
                            try { Object.defineProperty(xhr, 'responseText', { configurable: true, get: function () { return cleaned; } }); } catch (e) {}
                            try { Object.defineProperty(xhr, 'response', { configurable: true, get: function () { return jsonType ? JSON.parse(cleaned) : cleaned; } }); } catch (e) {}
                            // DIAGNOSTIK: Selbsttest \u2013 liefert responseText jetzt die
                            // bereinigte Antwort? (OK = Override aktiv; bleiben Reels
                            // trotzdem sichtbar, liest React einen anderen Kanal.)
                            try {
                                var chk = xhr.responseText;
                                try { console.log('[reel-blocker] override-check:', chk === cleaned ? 'OK' : 'FAIL (' + String(chk).length + ' vs ' + cleaned.length + ')'); } catch (e) {}
                            } catch (e4) { try { console.log('[reel-blocker] override-check: THROW'); } catch (e5) {} }
                        } catch (e2) {}
                    });
                } catch (e3) {}
            }
            return origOpen.apply(this, arguments);
        };
        XMLHttpRequest.prototype.send = function () {
            return origSend.apply(this, arguments);
        };
    }

    // ----- fetch zus\xE4tzlich patchen (Failsafe \u2013 auf einigen Pfaden evtl. doch fetch) -----
    if (typeof window.fetch === 'function') {
        var origFetch = window.fetch;
        window.fetch = function (input, init) {
            var url = typeof input === 'string' ? input
                    : input && input.url ? input.url
                    : '';
            var isProfileFeedUrl = url.indexOf('/api/v1/feed/user/') !== -1 ||
                                   url.indexOf('/api/v1/usertags/') !== -1;
            var path1 = (location.pathname || '').split('/')[1] || '';
            var isReserved = /^(reels|direct|accounts|explore|p|stories|s|tags|search|your_activity|session|api|about|legal|privacy|help|m)$/i.test(path1);
            var viaProfilePage = path1.length > 0 && !isReserved;
            var p;
            try { p = origFetch.apply(this, arguments); } catch (e) { return origFetch.call(this, input, init); }
            return p.then(function (res) {
                try {
                    if (!res || typeof res.clone !== 'function') return res;
                    return res.clone().text().then(function (text) {
                        var obj;
                        try { obj = JSON.parse(text); } catch (e) { return res; }
                        var hasGrid = !!findProfileGrid(obj, viaProfilePage);
                        if (!hasGrid && !isProfileFeedUrl) return res;
                        var stripped = stripProfileGridReels(obj, isProfileFeedUrl, viaProfilePage);
                        if (stripped === null) return res;
                        try { console.log('[reel-blocker] fetch REELS entfernt (' + (hasGrid ? 'graphql' : 'rest') + ')'); } catch (e) {}
                        var headers = res.headers || undefined;
                        return new Response(JSON.stringify(stripped), {
                            status: res.status,
                            statusText: res.statusText,
                            headers: headers
                        });
                    }).catch(function () { return res; });
                } catch (e2) { return res; }
            });
        };
    }

    // ----- Server-gerenderte Initialdaten abfangen (erste Screenful) -----
    // Instagram ruft window.__additionalDataLoaded('extra', payload) bzw.
    // weist window._sharedData zu. Beide werden von Inline-Scripts gesetzt,
    // die NACH unserem document-start-Script laufen \u2013 Property-Traps fangen
    // die Zuweisung ab und bereinigen den Payload, bevor React ihn verarbeitet.
    function isProfilePath() {
        var path1 = (location.pathname || '').split('/')[1] || '';
        var isReserved = /^(reels|direct|accounts|explore|p|stories|s|tags|search|your_activity|session|api|about|legal|privacy|help|m)$/i.test(path1);
        return path1.length > 0 && !isReserved;
    }
    (function () {
        var storage = null;
        try { storage = window.__additionalDataLoaded; } catch (e) {}
        var wrapped = function (key, data) {
            try {
                if (data && typeof data === 'object') {
                    var s = stripProfileGridReels(data, false, isProfilePath());
                    if (s !== null) {
                        data = s;
                        try { console.log('[reel-blocker] __additionalDataLoaded bereinigt (key=' + key + ')'); } catch (e) {}
                    }
                }
            } catch (e) {}
            if (typeof storage === 'function') return storage(key, data);
        };
        try {
            Object.defineProperty(window, '__additionalDataLoaded', {
                configurable: true,
                get: function () { return wrapped; },
                set: function (fn) { storage = fn; }
            });
        } catch (e) {}
    })();
    (function () {
        var value;
        try { value = window._sharedData; } catch (e) {}
        var wrapper = {
            get: function () { return value; },
            set: function (v) {
                try {
                    if (v && typeof v === 'object') {
                        var s = stripProfileGridReels(v, false, isProfilePath());
                        if (s !== null) {
                            v = s;
                            try { console.log('[reel-blocker] _sharedData bereinigt'); } catch (e) {}
                        }
                    }
                } catch (e) {}
                value = v;
            }
        };
        try { Object.defineProperty(window, '_sharedData', { configurable: true, get: wrapper.get, set: wrapper.set }); } catch (e) {}
    })();
})();`;
    function inject() {
      const root = document.documentElement || document.body || document.head;
      if (!root) return;
      const el = document.createElement("script");
      el.textContent = INTERCEPTOR;
      el.setAttribute("data-ig-reel-blocker", "1");
      root.appendChild(el);
      if (el.parentNode) el.parentNode.removeChild(el);
    }
    if (document.documentElement) {
      inject();
    } else {
      document.addEventListener("DOMContentLoaded", inject, { once: true });
    }
  })();

  // src/original-res.js
  (function() {
    "use strict";
    function enforceOriginalRes() {
      document.querySelectorAll("img[srcset]").forEach((img) => {
        if (img.src.includes("cdninstagram.com")) {
          img.removeAttribute("srcset");
          img.removeAttribute("sizes");
        }
      });
    }
    enforceOriginalRes();
    const observer = new MutationObserver(enforceOriginalRes);
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["srcset"]
      // nur srcset beobachten = kaum Performance-Kosten
    });
  })();

  // src/media-fill.js
  (function() {
    "use strict";
    const MIN_VISIBLE = 150;
    const FEED_RESERVED = 132;
    const DIALOG_MARGIN = 24;
    const MIN_AVAILABLE_HEIGHT = 240;
    const POST_PATH = /^\/p\/[^/]+\/?$/;
    const CAROUSEL_CONTROL = [
      '[aria-label="Next"]',
      '[aria-label="Weiter"]',
      '[aria-label="Go back"]',
      '[aria-label="Zur\xFCck"]',
      '[aria-label="Previous"]',
      '[aria-label="Vorherige"]',
      '[aria-label^="Go to slide"]'
    ].join(", ");
    const applied = /* @__PURE__ */ new WeakMap();
    let viewportVersion = 0;
    function setImportant(element, property, value) {
      element.style.setProperty(property, value, "important");
    }
    function isNearBlack(value) {
      const parts = (value.match(/[\d.]+/g) || []).map(Number);
      if (parts.length < 3) return false;
      const alpha = parts.length > 3 ? parts[3] : 1;
      return alpha > 0.5 && parts[0] < 60 && parts[1] < 60 && parts[2] < 60;
    }
    function findFrame(img, stop) {
      let frame = null;
      let node = img.parentElement;
      while (node && node !== stop) {
        if (isNearBlack(getComputedStyle(node).backgroundColor)) frame = node;
        node = node.parentElement;
      }
      return frame || img.parentElement;
    }
    function frameExtra(frame) {
      const style = getComputedStyle(frame);
      const sum = (properties) => properties.reduce((total, property) => total + (parseFloat(style[property]) || 0), 0);
      return {
        width: sum(["borderLeftWidth", "borderRightWidth", "paddingLeft", "paddingRight"]),
        height: sum(["borderTopWidth", "borderBottomWidth", "paddingTop", "paddingBottom"])
      };
    }
    function columnWidth(frame, fallback) {
      const parent = frame.parentElement;
      let width = parent ? parent.getBoundingClientRect().width : fallback.getBoundingClientRect().width;
      let node = parent;
      while (node && node !== fallback) {
        if (getComputedStyle(node).overflowX !== "visible") {
          width = Math.min(width, node.getBoundingClientRect().width);
        }
        node = node.parentElement;
      }
      return width;
    }
    function targetSize(frame, fallback, standalone, dialog, ratio, naturalWidth) {
      const extra = frameExtra(frame);
      const availableWidth = columnWidth(frame, fallback) - extra.width;
      let availableHeight;
      if (dialog) {
        availableHeight = dialog.getBoundingClientRect().bottom - frame.getBoundingClientRect().top;
      } else {
        availableHeight = window.innerHeight - (standalone ? DIALOG_MARGIN * 2 : FEED_RESERVED);
      }
      availableHeight = Math.max(MIN_AVAILABLE_HEIGHT, availableHeight - extra.height);
      if (!(ratio > 0)) {
        return { width: Math.floor(availableWidth), height: Math.floor(availableHeight), fixed: true };
      }
      const width = Math.floor(Math.min(availableWidth, naturalWidth, availableHeight * ratio));
      return { width, height: Math.floor(width / ratio), fixed: false };
    }
    function collectCandidates() {
      const candidates = [...document.querySelectorAll("article img")];
      if (!POST_PATH.test(location.pathname)) return candidates;
      if (document.querySelector('div[role="dialog"] article, [role="dialog"] article')) {
        return candidates;
      }
      for (const img of document.querySelectorAll("main img")) {
        if (img.closest("article")) continue;
        if (img.closest("a")) continue;
        if (img.closest('ul[role="list"]')) continue;
        candidates.push(img);
      }
      return candidates;
    }
    function fitImage(img) {
      if (img.tagName !== "IMG") return;
      const article = img.closest("article");
      const standalone = !article && POST_PATH.test(location.pathname);
      if (!article && !standalone) return;
      if (img.closest('ul[role="list"]')) return;
      const box = img.parentElement;
      if (!box) return;
      const boxRect = box.getBoundingClientRect();
      if (boxRect.width < MIN_VISIBLE) return;
      if (boxRect.right <= 0 || boxRect.left >= window.innerWidth) return;
      const hasNatural = img.naturalWidth > 0 && img.naturalHeight > 0;
      let ratio = 0;
      if (hasNatural) {
        ratio = img.naturalWidth / img.naturalHeight;
      } else if (boxRect.height >= MIN_VISIBLE) {
        ratio = boxRect.width / boxRect.height;
      } else {
        const attrWidth = parseFloat(img.getAttribute("width"));
        const attrHeight = parseFloat(img.getAttribute("height"));
        if (attrWidth > 0 && attrHeight > 0) ratio = attrWidth / attrHeight;
      }
      const naturalWidth = hasNatural ? img.naturalWidth : Infinity;
      const rect = img.getBoundingClientRect();
      const state = applied.get(img);
      if (state && !state.fixed && state.version === viewportVersion && state.naturalWidth === img.naturalWidth && state.naturalHeight === img.naturalHeight && Math.abs(rect.width - state.width) <= 2 && Math.abs(rect.height - state.height) <= 2) {
        return;
      }
      if (state && state.fixed && state.frame && state.version === viewportVersion) {
        const frameRect2 = state.frame.getBoundingClientRect();
        if (Math.abs(frameRect2.width - state.frameWidth) <= 2 && Math.abs(frameRect2.height - state.frameHeight) <= 2) {
          return;
        }
      }
      const container = article || document.querySelector("main") || document.body;
      const dialog = article ? article.closest('div[role="dialog"], [role="dialog"]') : null;
      const frame = findFrame(img, container);
      const target = targetSize(frame, container, standalone, dialog, ratio, naturalWidth);
      if (target.width <= 0 || target.height <= 0) return;
      let node = img.parentElement;
      while (node && node !== frame) {
        const inlineStyle = node.getAttribute("style") || "";
        if (/(^|;)\s*width\s*:/.test(inlineStyle)) {
          setImportant(node, "width", target.width + "px");
        }
        node = node.parentElement;
      }
      setImportant(frame, "box-sizing", "content-box");
      setImportant(frame, "width", target.width + "px");
      setImportant(frame, "height", target.fixed ? target.height + "px" : "auto");
      setImportant(frame, "margin-left", "auto");
      setImportant(frame, "margin-right", "auto");
      if (target.fixed) frame.setAttribute("data-media-fill-fixed", "");
      const ratioBox = img.parentElement;
      const current = img.getBoundingClientRect();
      if (target.fixed) {
        setImportant(ratioBox, "width", target.width + "px");
        setImportant(ratioBox, "height", target.height + "px");
        setImportant(ratioBox, "padding", "0");
        setImportant(ratioBox, "max-width", "none");
        setImportant(ratioBox, "max-height", "none");
        setImportant(img, "width", "auto");
        setImportant(img, "height", "auto");
        setImportant(img, "max-width", "100%");
        setImportant(img, "max-height", "100%");
        setImportant(img, "object-fit", "contain");
        setImportant(img, "display", "block");
        setImportant(img, "margin", "auto");
      } else if (Math.abs(current.width - target.width) > 2 || Math.abs(current.height - target.height) > 2) {
        setImportant(ratioBox, "width", target.width + "px");
        setImportant(ratioBox, "height", target.height + "px");
        setImportant(ratioBox, "padding", "0");
        setImportant(ratioBox, "max-width", "none");
        setImportant(ratioBox, "max-height", "none");
        setImportant(img, "width", "100%");
        setImportant(img, "height", "100%");
        setImportant(img, "max-width", "none");
        setImportant(img, "max-height", "none");
        setImportant(img, "object-fit", "contain");
      }
      const frameRect = frame.getBoundingClientRect();
      applied.set(img, {
        version: viewportVersion,
        naturalWidth: img.naturalWidth,
        naturalHeight: img.naturalHeight,
        width: target.width,
        height: target.height,
        fixed: target.fixed,
        frame: target.fixed ? frame : null,
        frameWidth: target.fixed ? frameRect.width : 0,
        frameHeight: target.fixed ? frameRect.height : 0
      });
    }
    function scan() {
      collectCandidates().forEach(fitImage);
    }
    let scheduled = false;
    function schedule() {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        scan();
      });
    }
    new MutationObserver(schedule).observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["src", "srcset"]
    });
    document.addEventListener("load", (event) => {
      if (event.target && event.target.tagName === "IMG") schedule();
    }, true);
    document.addEventListener("click", (event) => {
      const target = event.target;
      if (target && target.closest && target.closest(CAROUSEL_CONTROL)) {
        schedule();
        setTimeout(schedule, 350);
      }
    }, true);
    window.addEventListener("resize", () => {
      viewportVersion++;
      schedule();
    });
    function installScrollStability() {
      if (document.querySelector("#ig-media-fill-scroll")) return;
      const style = document.createElement("style");
      style.id = "ig-media-fill-scroll";
      style.textContent = "html { overflow-anchor: none !important; }";
      (document.head || document.documentElement).appendChild(style);
    }
    installScrollStability();
    schedule();
  })();

  // src/overlay-removal.js
  (function() {
    "use strict";
    const TARGET_CLASSES = ["x1ey2m1c", "xtijo5x", "x1o0tod", "x10l6tqk", "x13vifvy"];
    function hideOverlayDivs() {
      const selector = TARGET_CLASSES.map((c) => `.${c}`).join("");
      const divs = document.querySelectorAll(`div${selector}`);
      divs.forEach((div) => {
        if (!div.children.length && !div.textContent.trim()) {
          div.style.display = "none";
        }
      });
    }
    hideOverlayDivs();
    const observer = new MutationObserver(() => hideOverlayDivs());
    observer.observe(document.documentElement, { childList: true, subtree: true });
  })();

  // src/like-next.js
  (function() {
    "use strict";
    document.addEventListener("click", async (event) => {
      const target = event.target;
      const url = location.href;
      if (url.includes("instagram.com/explore/")) {
        return;
      }
      if (url.includes("instagram.com/p/") || url === "https://www.instagram.com/" || url === "https://instagram.com/") {
        if (target.tagName === "IMG") {
          const article = target.closest("article");
          if (article) {
            let nextButton = article.querySelector('button[aria-label="Next"]');
            if (!nextButton) {
              const likeSvg = article.querySelector('svg[aria-label="Like"]');
              if (likeSvg) {
                const likeBtn = likeSvg.closest('[role="button"]') || likeSvg.closest("button");
                if (likeBtn) {
                  likeBtn.click();
                  await new Promise((r) => setTimeout(r, 200));
                }
              }
              const allNextIcons = document.querySelectorAll('svg[aria-label="Next"]');
              for (const icon of allNextIcons) {
                const btn = icon.closest("button");
                if (btn) {
                  nextButton = btn;
                  break;
                }
              }
            }
            if (nextButton) {
              setTimeout(() => {
                nextButton.click();
              }, 100);
            }
          }
        }
      }
    });
  })();

  // src/memory-saver.js
  (function() {
    "use strict";
    const MAX_POSTS = 50;
    const CLEANUP_THRESHOLD = 70;
    const stripCss = `
        div[role="presentation"] > div[aria-label="Stories"],
        div[role="presentation"] > div[aria-label="Reels"] {
            display: none !important;
        }
    `;
    if (typeof GM_addStyle !== "undefined") {
      GM_addStyle(stripCss);
    } else {
      const styleNode = document.createElement("style");
      styleNode.appendChild(document.createTextNode(stripCss));
      (document.querySelector("head") || document.documentElement).appendChild(styleNode);
    }
    function hideProfileReelCells() {
      const path1 = (location.pathname || "").split("/")[1] || "";
      const isReserved = /^(reels|direct|accounts|explore|p|stories|s|tags|search|your_activity|session|api|about|legal|privacy|help|m)$/i.test(path1);
      if (!path1 || isReserved) return;
      document.querySelectorAll('a[href*="/reel/"]').forEach((link) => {
        const cell = link.closest("div");
        if (cell && cell.style.display !== "none") {
          cell.style.setProperty("display", "none", "important");
        }
      });
    }
    let gridDiagnosed = true;
    function hideProfileReelTiles() {
      const path1 = (location.pathname || "").split("/")[1] || "";
      const isReserved = /^(reels|direct|accounts|explore|p|stories|s|tags|search|your_activity|session|api|about|legal|privacy|help|m)$/i.test(path1);
      if (!path1 || isReserved) return;
      const reels = document.querySelectorAll('a[href*="/reel/"]');
      reels.forEach((a) => {
        if (!a.dataset.scriptReelHidden) {
          a.dataset.scriptReelHidden = "1";
          a.style.display = "none";
        }
      });
      if (!gridDiagnosed && reels.length > 0) {
        gridDiagnosed = true;
        try {
          const tile = document.querySelector('main a[href*="/p/"], main a[href*="/reel/"]');
          const box = tile?.parentElement;
          const cs = box ? getComputedStyle(box) : null;
          console.log(
            "[reel-blocker] DOM: reels=" + reels.length,
            "| posts=" + document.querySelectorAll('main a[href*="/p/"]').length,
            "| container.display=" + (cs?.display || "-"),
            "| autoFlow=" + (cs?.gridAutoFlow || "-"),
            "| flexWrap=" + (cs?.flexWrap || "-"),
            "| gridCols=" + (cs?.gridTemplateColumns || "-")
          );
        } catch {
        }
      }
    }
    function hideVideos(root) {
      if (!root || !root.querySelectorAll) return;
      for (const video of root.querySelectorAll("video")) {
        video.pause();
        const article = video.closest("article");
        if (!article || article.dataset.scriptHidden) continue;
        article.dataset.scriptHidden = "1";
        article.style.visibility = "hidden";
      }
    }
    function cleanupPosts() {
      const articles = document.querySelectorAll("article:not([data-script-cleaned])");
      if (articles.length < CLEANUP_THRESHOLD) return;
      const excess = articles.length - MAX_POSTS;
      for (let i = 0; i < excess; i++) {
        const post = articles[i];
        const rect = post.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) continue;
        post.dataset.scriptCleaned = "1";
        post.querySelectorAll("img").forEach((img) => {
          img.src = "";
          img.removeAttribute("src");
        });
        post.style.display = "none";
      }
    }
    let scheduled = false;
    function scheduleScrub() {
      if (scheduled) return;
      scheduled = true;
      requestAnimationFrame(() => {
        scheduled = false;
        hideProfileReelTiles();
        hideVideos(document);
        cleanupPosts();
      });
    }
    function init() {
      if (document.body) {
        scheduleScrub();
        new MutationObserver(scheduleScrub).observe(document.body, { childList: true, subtree: true });
      } else {
        new MutationObserver((_, obs) => {
          if (document.body) {
            obs.disconnect();
            init();
          }
        }).observe(document.documentElement, { childList: true });
      }
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
      init();
    }
  })();

  // src/double-tap.js
  (function() {
    "use strict";
    function preventDoubleTapToLike(event) {
      const target = event.target;
      if (target.tagName?.toLowerCase() === "img" || target.closest("article") || target.closest('[role="presentation"]')) {
        event.stopPropagation();
        event.preventDefault();
        return false;
      }
    }
    document.addEventListener("dblclick", preventDoubleTapToLike, true);
  })();

  // src/scroll-wall.js
  (function() {
    "use strict";
    const win = window;
    let mode = "profile";
    let userId = win.userId || null;
    let canFetch = true;
    const holder = document.createElement("div");
    function determineMode() {
      if (document.location.href.match(/https:\/\/(www\.)?instagram.com\/?(\?|$|#)/)) {
        mode = "home";
        startFeed();
      } else if (document.location.href.match(/\/tagged\//)) {
        mode = "tagged";
        resolveUserId();
      } else if (document.location.href.match(/\/explore\//)) {
        mode = "explore";
      } else if (document.location.href.match(/https:\/\/(www\.)?instagram.com\/p\//)) {
        mode = "post";
      } else {
        mode = "profile";
        resolveUserId();
      }
    }
    function resolveUserId() {
      userId = userId || document.body.innerHTML.match(/profilePage_(\d+)/)?.[1] || document.body.innerHTML.match(/<a author_id="(\d+)" class="heKAw"/)?.[1];
      if (userId) {
        startFeed();
        return;
      }
      const openReq = indexedDB.open("redux");
      openReq.onsuccess = function() {
        const db = openReq.result;
        const store = db.transaction("paths")?.objectStore("paths");
        const getReq = store?.get("users.usernameToId");
        getReq.onsuccess = function() {
          const map = getReq?.result;
          const username = document.location.href.match(/https:\/\/(?:www\.)?instagram.com\/([^/]{3,})/)?.[1];
          userId = map?.[username];
          if (userId) {
            startFeed();
          } else {
            let url = document.location.href;
            if (!url.match(/https:\/\/(?:www\.)?instagram.com\/([^/]{3,})\/?$/)) return;
            url += "?__a=1";
            fetch(url).then((res) => res.json()).then((data) => {
              userId = data?.graphql?.user?.id;
              if (userId) startFeed();
            });
          }
        };
      };
    }
    function startFeed() {
      const scripts = Array.from(document.getElementsByTagName("script"));
      const profileContainer = scripts.find((s) => s.src && s.src.match(/ProfilePageContainer.js/));
      const consumerLibCommons = scripts.find((s) => s.src && s.src.match(/ConsumerLibCommons.js/));
      const consumer = scripts.find((s) => s.src && s.src.match(/Consumer.js/));
      const tryStart = (scriptEl, regex) => {
        if (!scriptEl) return;
        fetch(scriptEl.src).then((res) => res.text()).then((text) => {
          const queryId = text.match(regex)?.[1];
          const fbAppId = text.match(/instagramWebDesktopFBAppId='(\d+)'/)?.[1];
          const asbdId = text.match(/ASBD_ID='(\d+)'/)?.[1];
          if (queryId && canFetch) fetchFeed(fbAppId, asbdId);
        });
      };
      tryStart(consumerLibCommons, /profilePosts\.byUserId\.get.*?queryId:"([a-f0-9]+)"/);
      tryStart(profileContainer, /profilePosts\.byUserId\.get.*?queryId:"([a-f0-9]+)"/);
      tryStart(consumer, /profilePosts\.byUserId\.get[^;]+queryId:\s*"([a-f0-9]+)"/);
      if (canFetch) fetchFeed();
    }
    function fetchFeed(appId = 936619743392459, asbdId = 129477, cursor = null) {
      let url;
      canFetch = false;
      appId = appId || 936619743392459;
      asbdId = asbdId || 129477;
      const fetchOpts = {
        responseType: "json",
        credentials: "include",
        referrerPolicy: "no-referrer"
      };
      if (mode === "profile") {
        if (!userId) return;
        url = `https://i.instagram.com/api/v1/feed/user/${userId}/?count=12`;
        if (cursor) url += `&max_id=${cursor}`;
        fetchOpts.headers = {
          "X-IG-App-ID": appId,
          "X-ASBD-ID": asbdId,
          "X-CSRFToken": win._sharedData?.config?.csrf_token
        };
      }
      if (mode === "tagged") {
        if (!userId) return;
        url = `https://i.instagram.com/api/v1/usertags/${userId}/feed/?count=12`;
        if (cursor) url += `&max_id=${cursor}`;
        fetchOpts.headers = {
          "X-IG-App-ID": appId,
          "X-ASBD-ID": asbdId,
          "X-CSRFToken": win._sharedData?.config.csrf_token
        };
      }
      if (mode === "home") {
        url = "https://i.instagram.com/api/v1/feed/timeline/";
        const params = new URLSearchParams();
        params.set("is_async_ads_rti", 0);
        params.set("is_async_ads_double_request", 0);
        params.set("rti_delivery_backend", 0);
        params.set("is_async_ads_in_headload_enabled", 0);
        params.set("devide_id", win._sharedData?.device_id);
        if (cursor) params.set("max_id", cursor);
        fetchOpts.body = params;
        fetchOpts.method = "POST";
        fetchOpts.headers = {
          "X-IG-App-ID": appId,
          "X-ASBD-ID": asbdId,
          "X-CSRFToken": win._sharedData?.config.csrf_token
        };
      }
      fetch(url, fetchOpts).then((res) => res.json()).then((data) => {
        let pageInfo, endCursor, items;
        pageInfo = data.data?.user.edge_owner_to_timeline_media;
        endCursor = pageInfo?.page_info.end_cursor || data.next_max_id;
        items = pageInfo?.edges.map((e) => e.node) || data.items || data.feed_items?.map((e) => e.media_or_ad).filter((e) => e);
        let container = document.querySelector("#igBigContainer");
        if (!container) {
          holder.innerHTML = '<div id="igBigContainer" style="background-color: #000;width: 100%;height: 100%;z-index: 999;position: fixed;top: 0;left: 0;overflow: scroll;overflow-x: hidden;">\n                    <div id="igAllImages" style="display:block; text-align:center;"></div></div>';
          container = holder.firstElementChild;
          const body = document.createElement("body");
          document.body = body;
          document.body.appendChild(container);
          XMLHttpRequest.prototype.send = () => {
          };
          const styleEl = document.createElement("style");
          styleEl.type = "text/css";
          applyWallCss(styleEl);
          document.body.appendChild(styleEl);
          window.addEventListener("resize", () => applyWallCss(styleEl));
          appendFooterStyle();
        }
        const imageWall = container.firstElementChild;
        for (const item of items) renderMediaNode(item, imageWall);
        if (endCursor) {
          const probe = document.querySelector("#igAllImages a:nth-last-of-type(3)") || document.querySelector("#igAllImages a:last-of-type");
          container.onscroll = () => {
            const viewport = document.documentElement.clientHeight || window.innerHeight || 0;
            if (probe.getBoundingClientRect().top - 800 < viewport) {
              container.onscroll = null;
              fetchFeed(appId, asbdId, endCursor);
            }
          };
        }
      });
    }
    function pickBestImage(item) {
      let best = null;
      let maxDimension = 0;
      const candidates = item?.display_resources || item?.image_versions2?.candidates;
      for (const candidate of candidates) {
        const width = candidate?.width || candidate?.config_width || 0;
        const height = candidate?.height || candidate?.config_height || 0;
        const dimension = Math.max(width, height);
        if (dimension > maxDimension) {
          maxDimension = dimension;
          best = candidate?.url || candidate?.src;
        }
      }
      return best;
    }
    function renderMediaNode(item, container) {
      const shortcode = item?.shortcode || item?.code;
      const media = item?.edge_sidecar_to_children?.edges?.map((e) => e.node) || item?.carousel_media || [item];
      for (let i = 0; i < media.length; i++) {
        const node = media[i];
        const link = document.createElement("a");
        link.href = `https://www.instagram.com/p/${shortcode}/`;
        link.title = "";
        if (node?.is_video || node?.is_unified_video || node?.video_duration) continue;
        if (node?.ad_id || "Sponsored" === node?.label) return;
        link.innerHTML += `<img src="${pickBestImage(node)}">`;
        container.appendChild(link);
      }
    }
    function applyWallCss(styleEl) {
      const width = document.documentElement.clientWidth || window.innerWidth || 0;
      styleEl.innerHTML = `
#igAllImages img {
  max-height: 470px;
  max-width: ${0.49 * width}px;
  padding: 3px;
}
`;
    }
    function appendFooterStyle() {
      const el = document.createElement("style");
      el.type = "text/css";
      el.innerHTML = `

/*#loadallbutton {
  padding-top: 40px;
}*/
`;
      document.body.appendChild(el);
    }
    if (win.trustedTypes && win.trustedTypes.createPolicy) {
      win.trustedTypes.createPolicy("default", { createHTML: (html) => html });
    }
    const TAB_MARKUP = `<a aria-selected="false" class="_9VEo1 oajrlxb2 g5ia77u1 qu0x051f esr5mh6w e9989ue4 r7d6kgcz rq0escxv nhd2j8a9 nc684nl6 p7hjln8o kvgmc6g5 cxmmr5t8 oygrvhab hcukyx3x jb3vyjys rz4wbd8a qt6c0cv9 a8nywdso i1ao9s8h esuyzwwr f1sip0of lzcic4wl _aa-z _a6hd" role="tab" tabindex="0" id="loadallbutton"><span class="qzihg"><span class="_08DtY">Load Images</span></span></a>`;
    const POST_MARKUP = `<article class="_ab6k _ab6l _ab6m _aatb _aatc _aate _aatf _aath _aati _8Rm4L bLWKA M9sTE _1gNme L_LMM SgTZ1 Tgarh ePUX4" role="presentation" tabindex="-1" style="cursor: pointer;" id="loadallbutton">
    <div class="_ab8w  _ab94 _ab99 _ab9h _ab9m _ab9p qF0y9 Igw0E IwRSH YBx95 _4EzTm" style="max-height: inherit; max-width: inherit;">
        <div class="_aasi _aasj UE9AK">
            <div class="_ab8w  _ab94 _ab97 _ab9i _ab9k _ab9p qF0y9 Igw0E rBNOH CcYR1 ybXk5 _4EzTm">
                <header class="_aaqw _aaqx Ppjfr">
                    <div class="_aap6 _aap7 _aapa Jv7Aj mArmR pZp3x">
                        <div class="_aarf _aarg _aaqq RR-M- mrq0Z" aria-disabled="true" role="button" tabindex="-1">
                            <svg aria-label="" class="_8-yf5" color="#262626" fill="#262626" role="img" width="22" height="22" viewBox="0 0 24 20">
                                <rect fill="none" height="18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" width="18" x="3" y="3"></rect>
                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="9.015" x2="9.015" y1="3" y2="21"></line>
                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="14.985" x2="14.985" y1="3" y2="21"></line>
                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="9.015" y2="9.015"></line>
                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="14.985" y2="14.985"></line>
                            </svg>
                        </div>
                    </div>
                    <div class="_aaqy _aaq- o-MQd z8cbW">
                        <div class=" _aar1 RqtMr">
                            <div class="_aaqt e1e1d">
                                <div class="_aacl _aaco _aacw _aacx _aad6 _aade">
                                    <span class="_aap6 _aap7 _aap8 Jv7Aj mArmR MqpiF"><a class="oajrlxb2 g5ia77u1 qu0x051f esr5mh6w e9989ue4 r7d6kgcz rq0escxv nhd2j8a9 nc684nl6 p7hjln8o kvgmc6g5 cxmmr5t8 oygrvhab hcukyx3x jb3vyjys rz4wbd8a qt6c0cv9 a8nywdso i1ao9s8h esuyzwwr f1sip0of lzcic4wl _acan _acao _acat _acaw _a6hd sqdOP yWX7d _8A5w5 ZIAjV" tabindex="0">Load Images</a></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>
            </div>
        </div>
    </div>
</article>
`;
    (function injectLoadAllButton() {
      let button = document.querySelector("#loadallbutton");
      let target = null;
      if (!button && !document.location.href.includes("instagram.com/p/")) {
        target = document.querySelector("div.fx7hk, div[role*=tablist]");
        if (target) {
          appendFooterStyle();
          holder.innerHTML = TAB_MARKUP;
          button = holder.firstElementChild;
          button.onclick = determineMode;
          target.appendChild(button);
        } else {
          target = document.querySelector("._aak6") || document.querySelector("main > div.MxEZm");
          if (target) {
            appendFooterStyle();
            holder.innerHTML = POST_MARKUP;
            button = holder.firstElementChild;
            button.onclick = determineMode;
            target.prepend(button);
          }
        }
      }
      if (!target) window.setTimeout(injectLoadAllButton, 50);
    })();
  })();
})();

})();
