// ==UserScript==
// @name         Rule34 Combined Scripts
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      5.49
// @description  Combines multiple scripts for rule34 with performance improvements, UI Panel, API key support + integrated Tag Hider++ (live toggle, no reload).
// @match        https://rule34.xxx/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAAAGVQALYondf////+67aQPAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.xmlHttpRequest
// @grant        unsafeWindow
// @connect      rule34.xxx
// @connect      api.rule34.xxx
// @connect      api-cdn.rule34.xxx
// @connect      api-cdn-mp4.rule34.xxx
// @connect      wimg.rule34.xxx
// @connect      ws-cdn-video.rule34.xxx
// @connect      www.googleapis.com
// @connect      accounts.google.com
// @run-at       document-end
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(function() {
    'use strict';

    // Duplicate-Guard (verhindert Doppel-Ausführung, falls alte Skripte noch aktiv sind)
    if (window.__r34CombinedV50Active) return;
    window.__r34CombinedV50Active = true;

(() => {
  var __typeError = (msg) => {
    throw TypeError(msg);
  };
  var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
  var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
  var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);

  // src/core.js
  var observers = [];
  var API_KEY_NAME = "r34_api_key";
  var USER_ID_NAME = "r34_user_id";
  var REMINDER_KEY = "r34_api_reminder";
  var FAV_GALLERY_EVENT = "r34th:fav-gallery-rendered";
  var CONSTANTS = {
    PER_PAGE_FAVORITES: 50,
    PER_PAGE_DEFAULT: 42,
    HEADER_COLLAPSED_HEIGHT: "40px",
    DEBOUNCE_MUTATION_MS: 150,
    DEBOUNCE_URL_MS: 150,
    API_RETRY_ATTEMPTS: 3,
    BANNER_DISPLAY_MS: 3e3,
    HEADER_EXPAND_DELAY_MS: 250,
    HEADER_COLLAPSE_DELAY_MS: 100,
    API_TIMEOUT_MS: 1e4,
    ROUTE_TRANSITION_MAX_WAIT_MS: 5e3
  };
  var DEFAULT_CONFIG = {
    favoriteOnMouse: true,
    hideBlacklisted: true,
    removeDuplicates: true,
    removeAnnoyances: true,
    collapsibleHeader: true,
    fixPaginatorLinks: true,
    removePidParameter: true,
    nativeLazyLoading: true,
    restoreDeletedPost: true,
    hideEmptyThumbSpans: true,
    faviconChanger: true,
    pageIndicator: true,
    removeThumbTitles: true,
    cleanupFavoritesArtifacts: true,
    favoriteMarker: true,
    thumbOverlay: true,
    infiniteScroll: true,
    fastView: true,
    trackViewed: true,
    trackDownloaded: true,
    thumbMarks: true,
    favoritesEnhancer: true,
    favHighlight: true,
    favGallery: true
  };
  var getRoute = (href = location.href) => {
    const url = new URL(href, location.href);
    const page = url.searchParams.get("page");
    const section = url.searchParams.get("s");
    const tags = url.searchParams.get("tags");
    return {
      url,
      page,
      section,
      id: url.searchParams.get("id"),
      isFavoritesPage: page === "favorites",
      isFavoritesView: page === "favorites" && section === "view",
      isPostView: page === "post" && section === "view",
      isAllPostsList: page === "post" && section === "list" && tags === "all",
      isUserSearch: Array.from(url.searchParams.values()).some((value) => value.includes("user:")),
      isOptionsPage: page === "account" && section === "options"
    };
  };
  var getPerPage = (href = location.href) => getRoute(href).isFavoritesPage ? CONSTANTS.PER_PAGE_FAVORITES : CONSTANTS.PER_PAGE_DEFAULT;
  var safeStorageGet = (key) => {
    try {
      return localStorage.getItem(key);
    } catch (error) {
      console.debug(`[Storage] Could not read ${key}:`, error);
      return null;
    }
  };
  var safeStorageSet = (key, value) => {
    try {
      localStorage.setItem(key, value);
      return true;
    } catch (error) {
      console.debug(`[Storage] Could not write ${key}:`, error);
      return false;
    }
  };
  var readJson = (key, fallback) => {
    const raw = safeStorageGet(key);
    if (!raw) return fallback;
    try {
      const value = JSON.parse(raw);
      return value ?? fallback;
    } catch (error) {
      console.debug(`[Storage] Invalid JSON in ${key}:`, error);
      return fallback;
    }
  };
  var loadConfig = () => {
    const storedValue = readJson("r34_feature_flags", {});
    const stored = storedValue && typeof storedValue === "object" && !Array.isArray(storedValue) ? storedValue : {};
    const config = { ...DEFAULT_CONFIG };
    Object.keys(DEFAULT_CONFIG).forEach((key) => {
      if (typeof stored[key] === "boolean") config[key] = stored[key];
    });
    return config;
  };
  var CONFIG = loadConfig();
  var debounce = (fn, ms) => {
    let t;
    return (...args) => {
      clearTimeout(t);
      t = setTimeout(() => fn(...args), ms);
    };
  };
  var sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var isTyping = () => {
    const el = document.activeElement;
    if (!el) return false;
    const tag = el.tagName;
    return tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || el.isContentEditable;
  };
  var gmRequest = (url, options = {}) => new Promise((resolve, reject) => {
    GM.xmlHttpRequest({
      method: options.method || "GET",
      url,
      headers: options.headers || {},
      responseType: options.responseType || "json",
      timeout: options.timeout || CONSTANTS.API_TIMEOUT_MS,
      onload: (res) => resolve(res),
      onerror: (err) => reject(err),
      ontimeout: () => reject(new Error(`Request timeout: ${url}`))
    });
  });
  var buildApiUrl = (params = {}) => {
    const url = new URL("https://api.rule34.xxx/index.php");
    url.search = new URLSearchParams(
      Object.entries(params).map(([key, value]) => [key, String(value)])
    ).toString();
    return url.href;
  };
  var AD_SELECTORS = [
    "div.a_list#lmid",
    'div.horizontalFlexWithMargins[style*="justify-content: center"]',
    ".exo-native-widget-outer-container",
    "span[data-nosnippet]"
  ];
  var AD_MARKERS = [
    ".exo-native-widget-outer-container",
    ".adsbygoogle",
    "ins.adsbygoogle",
    'iframe[src*="exoclick"]',
    'iframe[src*="exosrv"]',
    "[data-ad-slot]",
    "[data-ad-client]"
  ];

  // src/parser.js
  var normalizeTag = (t) => String(t ?? "").trim().toLowerCase().replace(/\s+/g, "_");
  var wildcardToRegex = (pattern) => {
    const ph = [];
    let tmp = String(pattern).replace(/\*/g, () => {
      const p = "__W" + ph.length + "__";
      ph.push(p);
      return p;
    });
    tmp = tmp.replace(/[.+?^${}()|[\]\\]/g, "\\$&");
    ph.forEach((p) => {
      tmp = tmp.split(p).join(".*");
    });
    return new RegExp("^" + tmp + "$", "i");
  };
  var tokenizeRule = (line) => {
    const raw = String(line).split("//")[0];
    const out = [];
    for (let i = 0; i < raw.length; ) {
      const c = raw[i];
      if (c === " " || c === "	" || c === "\r" || c === "\n") {
        i++;
        continue;
      }
      if (c === "(" || c === ")" || c === "|" || c === "&" || c === "!") {
        out.push({ type: c });
        i++;
        continue;
      }
      let j = i;
      while (j < raw.length && " 	\r\n&|()!".indexOf(raw[j]) === -1) j++;
      const w = normalizeTag(raw.slice(i, j));
      if (w) out.push({ type: "word", value: w });
      i = j;
    }
    return out;
  };
  var parseRuleLine = (line) => {
    const tokens = tokenizeRule(line);
    if (!tokens.length) return null;
    let pos = 0;
    const peek = () => tokens[pos];
    const parseOr = () => {
      let left = parseAnd();
      while (peek() && peek().type === "|") {
        pos++;
        left = { kind: "or", a: left, b: parseAnd() };
      }
      return left;
    };
    const parseAnd = () => {
      let left = parseNot();
      while (peek() && (peek().type === "&" || peek().type === "word" || peek().type === "!" || peek().type === "(")) {
        if (peek().type === "&") pos++;
        left = { kind: "and", a: left, b: parseNot() };
      }
      return left;
    };
    const parseNot = () => peek() && peek().type === "!" ? (pos++, { kind: "not", child: parsePrimary() }) : parsePrimary();
    const parsePrimary = () => {
      const t = peek();
      if (!t) return null;
      if (t.type === "(") {
        pos++;
        const inner = parseOr();
        if (peek() && peek().type === ")") pos++;
        return inner;
      }
      if (t.type === "word") {
        pos++;
        return { kind: "word", value: t.value };
      }
      pos++;
      return null;
    };
    return parseOr() || null;
  };
  var AST_PREC = { or: 1, and: 2, not: 3, word: 4 };
  var renderPrec = (node, parentPrec) => {
    if (!node) return "";
    if (node.kind === "word") return node.value;
    const myPrec = AST_PREC[node.kind];
    let str;
    if (node.kind === "or") str = renderPrec(node.a, myPrec) + " | " + renderPrec(node.b, myPrec);
    else if (node.kind === "and") str = renderPrec(node.a, myPrec) + " " + renderPrec(node.b, myPrec);
    else if (node.kind === "not") str = "!" + renderPrec(node.child, myPrec);
    return myPrec < parentPrec ? "(" + str + ")" : str;
  };
  var astToText = (ast) => renderPrec(ast, 0);
  var walkTokens = (ast, out) => {
    if (!ast) return;
    if (ast.kind === "word") {
      out.push(ast.value);
      return;
    }
    if (ast.kind === "and" || ast.kind === "or") {
      walkTokens(ast.a, out);
      walkTokens(ast.b, out);
      return;
    }
    if (ast.kind === "not") walkTokens(ast.child, out);
  };
  var compileAst = (ast) => {
    if (!ast) return () => true;
    if (ast.kind === "word") {
      const word = ast.value;
      if (word.indexOf("*") === -1) return (set) => set.has(word);
      const re = wildcardToRegex(word);
      return (set, tags) => {
        for (let i = 0; i < tags.length; i++) if (re.test(tags[i])) return true;
        return false;
      };
    }
    if (ast.kind === "and") {
      const a = compileAst(ast.a), b = compileAst(ast.b);
      return (set, tags) => a(set, tags) && b(set, tags);
    }
    if (ast.kind === "or") {
      const a = compileAst(ast.a), b = compileAst(ast.b);
      return (set, tags) => a(set, tags) || b(set, tags);
    }
    if (ast.kind === "not") {
      const c = compileAst(ast.child);
      return (set, tags) => !c(set, tags);
    }
    return () => true;
  };
  var v2ToAst = (rule) => {
    if (!rule || !Array.isArray(rule.orGroups) || !rule.orGroups.length) return null;
    const branches = [];
    rule.orGroups.forEach((g) => {
      if (!Array.isArray(g) || !g.length) return;
      let acc = null;
      g.forEach((raw) => {
        const s = String(raw || "");
        const neg = s.charAt(0) === "-";
        const w = normalizeTag(neg ? s.slice(1) : s);
        if (!w) return;
        const node = neg ? { kind: "not", child: { kind: "word", value: w } } : { kind: "word", value: w };
        acc = acc ? { kind: "and", a: acc, b: node } : node;
      });
      if (acc) branches.push(acc);
    });
    if (!branches.length) return null;
    let res = branches[0];
    for (let k = 1; k < branches.length; k++) res = { kind: "or", a: res, b: branches[k] };
    return res;
  };
  var parseRulesInput = (input) => {
    if (Array.isArray(input)) return input.map((l) => parseRuleLine(String(l))).filter(Boolean);
    return String(input ?? "").split(/[\n,;]/).map((l) => parseRuleLine(l)).filter(Boolean);
  };
  var compileRules = (asts) => asts.map(compileAst);
  var anyRuleMatches = (compiled, postTags) => {
    if (!postTags || !postTags.length) return false;
    const set = new Set(postTags);
    for (let i = 0; i < compiled.length; i++) if (compiled[i](set, postTags)) return true;
    return false;
  };

  // src/sidebar.js
  var BLACKLISTED_LINK_ON = "Blacklist ON\u{1F7E2}";
  var BLACKLISTED_LINK_OFF = "Blacklist OFF\u{1F534}";
  var COLOR_ON = "rgb(72 239 67 / 43%)";
  var COLOR_OFF = "rgb(239 67 67 / 43%)";
  var refreshBlacklistedSidebar = () => {
    const sidebar = document.getElementById("blacklisted-sidebar");
    if (!sidebar) return;
    const enabled = TAG.getEnabled();
    const link = sidebar.querySelector("#blacklistedSidebarLink");
    if (link) link.textContent = enabled ? BLACKLISTED_LINK_ON : BLACKLISTED_LINK_OFF;
    sidebar.style.backgroundColor = enabled ? COLOR_ON : COLOR_OFF;
    const count = sidebar.querySelector("#blacklist-count");
    if (count) {
      const n = TAG.getHiddenCount();
      count.textContent = n > 0 ? String(n) : "";
    }
  };
  var createBlacklistedSidebar = () => {
    if (document.getElementById("blacklisted-sidebar")) return;
    const navbar = document.querySelector("ul#navbar.flat-list") || document.getElementById("navbar");
    if (!navbar) return;
    const sidebar = document.createElement("div");
    sidebar.id = "blacklisted-sidebar";
    sidebar.style.cssText = "top: -31px; position: absolute; left: 380px; padding: 5px 10px; color: rgb(255, 255, 255); border: 1px solid rgb(204, 204, 204); border-radius: 3px; cursor: pointer; font-size: 14px; height: 22px; display: flex; align-items: center; margin: 0;";
    const h5 = document.createElement("h5");
    h5.style.margin = "0";
    sidebar.appendChild(h5);
    const ref = navbar.children[3] || null;
    navbar.insertBefore(sidebar, ref);
  };
  var integrateBlacklistedSidebar = (sidebar) => {
    if (!sidebar || sidebar.dataset.r34thSmartSkip === "1") return;
    sidebar.dataset.r34thSmartSkip = "1";
    sidebar.style.display = "";
    let h5 = sidebar.querySelector("h5");
    if (!h5) {
      h5 = document.createElement("h5");
      sidebar.appendChild(h5);
    }
    const oldLink = sidebar.querySelector('a[href="#"]');
    const link = document.createElement("a");
    link.href = "#";
    link.id = "blacklistedSidebarLink";
    link.style.color = "white";
    const toggleAction = (e) => {
      e.preventDefault();
      e.stopPropagation();
      TAG.toggle();
    };
    const editAction = (e) => {
      e.preventDefault();
      e.stopPropagation();
      TAG.openRules();
    };
    link.addEventListener("click", toggleAction);
    link.addEventListener("contextmenu", editAction);
    sidebar.addEventListener("click", toggleAction);
    sidebar.addEventListener("contextmenu", editAction);
    if (oldLink && oldLink.parentNode) oldLink.parentNode.replaceChild(link, oldLink);
    else h5.insertBefore(link, h5.firstChild);
    let count = sidebar.querySelector("#blacklist-count");
    if (!count) {
      count = document.createElement("span");
      count.id = "blacklist-count";
      count.className = "post-count";
      count.style.marginLeft = "5px";
      h5.appendChild(count);
    }
    refreshBlacklistedSidebar();
  };
  var setupSidebarIntegration = () => {
    const tryIntegrate = () => {
      const sidebar = document.getElementById("blacklisted-sidebar");
      if (sidebar && sidebar.dataset.r34thSmartSkip === "1") {
        if (TAG.isRouteLockedOff()) sidebar.remove();
        return;
      }
      if (TAG.isRouteLockedOff()) {
        if (sidebar) sidebar.remove();
        return;
      }
      createBlacklistedSidebar();
      const sb = document.getElementById("blacklisted-sidebar");
      if (sb) integrateBlacklistedSidebar(sb);
    };
    tryIntegrate();
    const obs = new MutationObserver(debounce(tryIntegrate, CONSTANTS.DEBOUNCE_MUTATION_MS));
    obs.observe(document.documentElement, { childList: true, subtree: true });
    observers.push(obs);
  };

  // src/css.js
  var TAG_CSS = [
    ".r34-btn:focus-visible{outline:2px solid #8b3dff!important;outline-offset:2px!important}",
    '.r34-btn{margin-top:4px;width:100%;cursor:pointer;font:600 12.5px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif!important;background:rgba(255,255,255,.06)!important;color:#e8e8ee!important;border:1px solid rgba(255,255,255,.12)!important;padding:9px 12px;border-radius:10px;transition:border-color .15s,background-color .15s,filter .15s;box-sizing:border-box;text-align:center;white-space:nowrap}',
    ".r34-btn:hover{border-color:#ff5f8f!important;background:rgba(255,255,255,.09)!important}",
    ".r34-btn:active{filter:brightness(1.12)}",
    '.r34-modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}',
    '.r34-modal-box{background:#17161c!important;color:#e8e8ee!important;border:1px solid rgba(255,255,255,.08)!important;border-radius:16px;padding:18px 20px;min-width:340px;max-width:min(800px,calc(100vw - 32px));max-height:calc(100vh - 48px);overflow-y:auto;box-shadow:0 30px 80px rgba(0,0,0,.7);width:800px;font:13px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}',
    ".r34-modal-box h3{margin:0 0 10px!important;font-size:17px!important;font-weight:800;color:#fff!important}",
    ".r34-modal-box textarea{width:100%;height:min(58vh,520px);min-height:9em;background:#121116!important;color:#e8e8ee!important;border:1px solid rgba(255,255,255,.12)!important;border-radius:10px;padding:10px;font-family:ui-monospace,Menlo,Consolas,monospace!important;font-size:12px!important;resize:vertical;box-sizing:border-box;margin-top:8px}",
    ".r34-modal-box textarea:focus{outline:none;border-color:#8b3dff!important}",
    ".r34-modal-box .r34-pill{display:inline-block;background:rgba(255,255,255,.06);padding:3px 8px;border-radius:999px;font-size:11px;margin:2px;color:#dcdce0}",
    ".r34-modal-box .actions{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}",
    ".r34-modal-box .hint{font-size:11.5px;color:#9a9aa3;margin-top:8px;line-height:1.45}",
    ".r34-modal-box .r34-check{display:flex;align-items:flex-start;gap:8px;font-size:12px;margin:8px 0 0;cursor:pointer;line-height:1.45;color:#c9c9d1}",
    ".r34-modal-box .r34-check input{margin:2px 0 0;flex:none;accent-color:#8b3dff}",
    ".r34-modal-box code{background:#121116;padding:1px 5px;border-radius:4px;color:#9fe3b8}",
    ".r34-tag-list{background:#121116;padding:8px 10px;border-radius:10px;max-height:14em;overflow-y:auto;font-size:11px;margin:6px 0;line-height:1.5}",
    // Letzter Knopf (Save / Merge) ist die Hauptaktion im Modal.
    ".r34-modal-box .actions .r34-btn:last-child{margin-top:0;background:linear-gradient(135deg,#ff5f8f,#8b3dff)!important;border-color:transparent!important;color:#fff!important}",
    ".r34-modal-box .actions .r34-btn:last-child:hover{filter:brightness(1.1)}"
  ].join("\n");
  var HEADER_CSS = [
    "#header{transition:height .3s ease;overflow:hidden}",
    ".header-fix-btn{position:absolute;top:5px;right:10px;z-index:1000;padding:2px 6px;font-size:12px;cursor:pointer;background:#222;color:#fff;border:1px solid #444;border-radius:4px}"
  ].join("\n");
  var PAGE_INDICATOR_CSS = "#page-indicator{position:fixed;bottom:10px;right:10px;background:rgba(30,30,30,.9);color:#fff;padding:6px 12px;border-radius:20px;font-size:13px;font-family:monospace;z-index:9999;pointer-events:auto;cursor:pointer;backdrop-filter:blur(5px);border:1px solid #444;box-shadow:0 2px 8px rgba(0,0,0,.3);display:none}";
  var BLACKLIST_CSS = "span.thumb:has(img.blacklist-img),.blacklisted-image.thumb,span.blacklisted-image{display:none!important}";
  var PANEL_CSS = [
    // Schwebender Auslöser
    '.r34-panel-btn{position:absolute;z-index:10000;display:inline-flex;align-items:center;gap:8px;padding:7px 14px 7px 8px;font:600 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif!important;background:#17161c!important;color:#e8e8ee!important;border:1px solid rgba(255,255,255,.12)!important;border-radius:999px;cursor:move;user-select:none;box-shadow:0 6px 18px rgba(0,0,0,.45);transition:border-color .15s,background-color .15s}',
    ".r34-panel-btn:hover{border-color:#ff5f8f!important;background:#1d1b25!important}",
    ".r34-panel-btn:focus-visible{outline:2px solid #8b3dff;outline-offset:2px}",
    ".r34-panel-btn-gear{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,#ff5f8f,#8b3dff);color:#fff;font-size:13px;line-height:1}",
    // Overlay + Fenster
    ".r34-panel-overlay{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}",
    '.r34-panel{box-sizing:border-box;width:min(860px,calc(100vw - 32px));height:min(640px,calc(100vh - 48px));display:grid;grid-template-columns:220px minmax(0,1fr);border-radius:18px;overflow:hidden;background:#17161c!important;border:1px solid rgba(255,255,255,.08)!important;box-shadow:0 30px 80px rgba(0,0,0,.7);color:#e8e8ee!important;font:13px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:left}',
    ".r34-panel *{box-sizing:border-box}",
    // Navigation links
    ".r34-panel-nav{display:flex;flex-direction:column;gap:4px;padding:18px 12px;background:#121116!important;border-right:1px solid rgba(255,255,255,.06)!important;min-height:0;overflow-y:auto}",
    ".r34-panel-brand{display:flex;align-items:center;gap:10px;padding:0 6px 14px}",
    ".r34-panel-logo{flex:none;width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#ff5f8f,#8b3dff)!important;color:#fff!important;font:800 12px/1 system-ui,sans-serif;letter-spacing:.3px}",
    ".r34-panel-brand b{display:block;font-size:14px;line-height:1.2;color:#fff!important}",
    ".r34-panel-brand span{font-size:11px;color:#9a9aa3!important}",
    ".r34-panel-nav nav{display:flex;flex-direction:column;gap:2px}",
    '.r34-panel-nav nav button{display:flex;align-items:center;gap:10px;width:100%;height:36px;padding:0 10px!important;border:none!important;border-radius:9px;background:transparent!important;color:#b8b8c2!important;font:600 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif!important;text-align:left;cursor:pointer}',
    ".r34-panel-nav nav button svg{flex:none;display:block;opacity:.8}",
    ".r34-panel-nav nav button:hover{background:rgba(255,255,255,.05)!important;color:#fff!important}",
    ".r34-panel-nav nav button.r34-on{background:rgba(255,95,143,.14)!important;color:#ff8fb0!important}",
    ".r34-panel-nav nav button.r34-on svg{opacity:1}",
    ".r34-panel-safe{margin-top:auto;display:flex;gap:8px;align-items:flex-start;padding:10px;border-radius:10px;font-size:11px;line-height:1.4;color:#9fd9b4!important;background:rgba(46,160,90,.08)!important}",
    ".r34-panel-safe svg{flex:none;width:15px;height:15px;margin-top:1px}",
    // Hauptbereich
    ".r34-panel-main{display:flex;flex-direction:column;min-width:0;min-height:0}",
    ".r34-panel-head{display:flex;align-items:center;gap:10px;padding:18px 22px 10px}",
    '.r34-panel-head h2{margin:0!important;flex:1;font:800 19px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif!important;color:#fff!important}',
    ".r34-panel-search{width:210px;max-width:45%;height:30px;padding:0 10px;border-radius:8px;font:400 12.5px system-ui,sans-serif;background:#1a1a1f!important;border:1px solid #34343c!important;color:#e6e6ea!important}",
    ".r34-panel-search:focus{outline:none;border-color:#8b3dff!important}",
    ".r34-panel-x{flex:none;width:32px;height:32px;padding:0!important;border-radius:10px;border:none!important;background:rgba(255,255,255,.06)!important;color:#e8e8ee!important;font-size:14px;cursor:pointer}",
    ".r34-panel-x:hover{background:rgba(255,255,255,.12)!important}",
    ".r34-panel-body{flex:1;min-height:0;overflow-y:auto;padding:4px 22px 18px}",
    ".r34-panel-page{display:flex;flex-direction:column;gap:12px}",
    ".r34-panel-card{border-radius:14px;background:rgba(255,255,255,.03)!important;border:1px solid rgba(255,255,255,.07)!important}",
    ".r34-panel-row{display:flex;align-items:center;gap:14px;min-height:52px;padding:8px 14px;border-top:1px solid rgba(255,255,255,.06)!important}",
    ".r34-panel-row:first-child{border-top:none!important}",
    ".r34-panel-label{flex:1;min-width:0;display:flex;flex-direction:column;cursor:pointer;color:#e8e8ee!important}",
    ".r34-panel-label.r34-panel-plain-label{cursor:default}",
    ".r34-panel-label span{font-weight:600;font-size:13px;white-space:normal!important;color:#e8e8ee!important}",
    ".r34-panel-label small{font-size:11.5px;line-height:1.4;margin-top:1px;color:#9a9aa3!important;white-space:normal!important}",
    ".r34-panel-ctl{flex:none;display:flex;align-items:center;gap:6px}",
    // Zahlenfelder (Infinite-Scroll-Tuning) + Einheit
    ".r34-panel-num{width:96px;height:30px;padding:0 8px;border-radius:8px;font:600 12.5px ui-monospace,Consolas,monospace;background:#1a1a1f!important;border:1px solid #34343c!important;color:#e6e6ea!important;text-align:right}",
    ".r34-panel-num:focus{outline:none;border-color:#8b3dff!important}",
    ".r34-panel-unit{min-width:24px;font-size:11.5px;color:#9a9aa3!important}",
    // Auswahlfeld (Favorites: Auto-Scan)
    '.r34-panel-select{height:32px;min-width:160px;padding:0 10px;border-radius:8px;font:600 12.5px system-ui,-apple-system,"Segoe UI",sans-serif;background:#1a1a1f!important;border:1px solid #34343c!important;color:#e6e6ea!important;cursor:pointer}',
    ".r34-panel-select:focus{outline:none;border-color:#8b3dff!important}",
    // API-Key-Seite (Steamy34-Vorbild)
    ".r34-panel-apihero{display:flex;align-items:center;gap:12px;padding:12px 14px;margin:6px 0;border-radius:12px;border:1px solid rgba(95,208,138,.35)!important;background:rgba(95,208,138,.08)!important;color:#cfeedd!important;font-size:12.5px;line-height:1.45}",
    ".r34-panel-apihero b{color:#9fe3b8!important}",
    ".r34-panel-apiicon{flex:none;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:linear-gradient(135deg,#ff5f8f,#8b3dff)!important;color:#fff!important}",
    ".r34-panel-api code{padding:1px 5px;border-radius:4px;background:#24242a!important;font-size:12px}",
    ".r34-panel-apikey-row{display:flex;gap:8px;margin:6px 0 8px}",
    ".r34-panel-apikey-input{flex:1;min-width:0;height:34px;padding:0 10px;border-radius:8px;border:1px solid #3a3a44!important;background:#0d0d10!important;color:#e8e8ee!important;font:13px ui-monospace,Consolas,monospace}",
    ".r34-panel-apikey-input:focus{outline:none;border-color:#8b3dff!important}",
    ".r34-panel-apikey-status{min-height:18px;margin:2px 0 8px;font-size:12.5px;color:#a9a9b3!important}",
    ".r34-panel-apikey-status.r34-panel-apikey-ok{color:#5fd08a!important}",
    ".r34-panel-apikey-status.r34-panel-apikey-bad{color:#ff8a8a!important}",
    ".r34-panel-apikey-actions{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}",
    ".r34-panel-api-terms{font-size:11.5px;color:#8e8e9a!important}",
    ".r34-panel-steps{margin:4px 0 10px;padding-left:20px;font-size:12.5px;line-height:1.55;color:#c9c9d1!important}",
    ".r34-panel-steps li{margin:2px 0}",
    ".r34-panel-plain a{color:#8ab4f8!important}",
    ".r34-panel-fav-status{padding:0 14px;margin:10px 0 2px}",
    // Schalter (wie steamy34: graue Spur, Pink-Lila-Verlauf wenn an)
    ".r34-sw{position:relative;display:inline-block;width:40px;height:22px;cursor:pointer}",
    ".r34-sw input{position:absolute;opacity:0;width:0;height:0}",
    ".r34-sw-track{position:absolute;inset:0;border-radius:999px;background:#3a3a44!important;transition:background-color .15s}",
    '.r34-sw-track::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.4);transition:transform .15s}',
    ".r34-sw input:checked + .r34-sw-track{background:linear-gradient(135deg,#ff5f8f,#8b3dff)!important}",
    ".r34-sw input:checked + .r34-sw-track::after{transform:translateX(18px)}",
    ".r34-sw input:focus-visible + .r34-sw-track{outline:2px solid #8b3dff;outline-offset:2px}",
    // Buttons
    '.r34-panel-action{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;padding:0 14px;border-radius:10px;border:1px solid rgba(255,255,255,.12)!important;background:rgba(255,255,255,.06)!important;color:#e8e8ee!important;font:600 12.5px/1 system-ui,-apple-system,"Segoe UI",sans-serif!important;white-space:nowrap;cursor:pointer}',
    ".r34-panel-action:hover{border-color:#ff5f8f!important}",
    ".r34-panel-action.r34-primary{border:none!important;background:linear-gradient(135deg,#ff5f8f,#8b3dff)!important;color:#fff!important;padding:0 20px}",
    ".r34-panel-pillbtn{display:inline-flex;align-items:center;justify-content:center;min-width:112px;height:32px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.14)!important;background:rgba(255,255,255,.06)!important;color:#e8e8ee!important;font:600 12px/1 system-ui,sans-serif!important;cursor:pointer}",
    ".r34-panel-pillbtn:hover{border-color:#ff5f8f!important}",
    ".r34-panel-pillbtn:disabled{opacity:.55;cursor:not-allowed}",
    ".r34-panel-hint{display:flex;align-items:flex-start;gap:8px;padding:10px 14px;font-size:11.5px;line-height:1.45;color:#ffcf8a!important;border-top:1px solid rgba(255,255,255,.06)!important}",
    ".r34-panel-empty{padding:18px 16px;font-size:12.5px;line-height:1.5;color:#9a9aa3!important}",
    ".r34-panel-empty b{color:#e8e8ee!important}",
    // Info-Seite (Help)
    ".r34-panel-plain{padding:4px 16px 14px}",
    ".r34-panel-cardhead{margin:14px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#ff8fa3!important}",
    ".r34-panel-plain p{margin:0 0 10px!important;font-size:12.5px;line-height:1.5;color:#c9c9d1!important}",
    ".r34-panel-plain kbd{display:inline-block;padding:1px 5px;border:1px solid rgba(255,255,255,.2);border-bottom-width:2px;border-radius:4px;background:rgba(255,255,255,.04);font:700 11px/1.4 ui-monospace,Consolas,monospace;color:#e8e8ee}",
    ".r34-panel-plain .r34-panel-ver{font-size:11.5px;color:#9a9aa3!important;opacity:.7}",
    ".r34-panel-keys{white-space:nowrap}",
    // Fußzeile
    ".r34-panel-foot{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:12px 22px;border-top:1px solid rgba(255,255,255,.07)!important}",
    ".r34-panel-dirty{margin-right:auto;font-size:12px;color:#ffcf8a!important}",
    // Gespeicherte Suchen
    ".r34-saved-list{display:flex;flex-direction:column;gap:2px;padding:4px}",
    ".r34-saved-row{display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:9px}",
    ".r34-saved-row:hover{background:rgba(255,255,255,.04)}",
    ".r34-saved-row a{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#8ab4f8!important;font-size:12.5px;text-decoration:none!important}",
    ".r34-saved-row a:hover{text-decoration:underline!important}",
    ".r34-saved-remove{flex:none;width:24px;height:24px;padding:0!important;border-radius:50%;border:1px solid rgba(255,255,255,.14)!important;background:transparent!important;color:#b8b8c2!important;font-size:10px;line-height:1;cursor:pointer}",
    ".r34-saved-remove:hover{color:#fff!important;border-color:#ff4d6d!important}",
    // Suche + Trefferliste
    ".r34-panel-results{padding:4px!important}",
    ".r34-panel-hit{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1px 12px;width:100%;padding:9px 12px!important;border:none!important;border-radius:8px;background:none!important;color:inherit!important;font:inherit!important;text-align:left;cursor:pointer}",
    ".r34-panel-hit:hover,.r34-panel-hit:focus-visible{background:rgba(255,255,255,.05)!important}",
    ".r34-panel-hit b{font-weight:600;font-size:13px;color:#fff!important}",
    ".r34-panel-hit small{grid-column:1;font-size:11.5px;color:#9a9aa3!important}",
    ".r34-panel-hit em{grid-column:2;grid-row:1/span 2;align-self:center;font-style:normal;font-size:11px;color:#9a9aa3!important;white-space:nowrap}",
    ".r34-panel-nohit{margin:0!important;padding:14px;color:#9a9aa3!important}",
    "@keyframes r34-panel-flash{0%,40%{background-color:rgba(255,95,143,.18)}100%{background-color:transparent}}",
    ".r34-panel-row.r34-panel-flash{animation:r34-panel-flash 1.8s ease-out}",
    // Fokus-Ring (Tastatur)
    ".r34-panel button:focus-visible,.r34-panel a:focus-visible{outline:2px solid #8b3dff!important;outline-offset:2px!important}",
    // Schmale Bildschirme: Navigation wird eine waagerechte Leiste
    "@media (max-width:640px){.r34-panel-overlay{padding:12px}.r34-panel{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);height:min(640px,calc(100vh - 24px))}.r34-panel-nav{flex-direction:row;min-width:0;max-width:100%;overflow-x:auto;padding:10px;border-right:none!important;border-bottom:1px solid rgba(255,255,255,.06)!important}.r34-panel-brand,.r34-panel-safe{display:none}.r34-panel-nav nav{flex-direction:row;flex:none;min-width:0}.r34-panel-nav nav button{width:auto;flex:none;padding:0 12px!important;white-space:nowrap}.r34-panel-head{padding:12px 16px 8px}.r34-panel-head h2{font-size:17px!important}.r34-panel-search{width:130px}.r34-panel-body{padding:4px 16px 14px}.r34-panel-row{gap:10px;padding:8px 12px}.r34-panel-foot{padding:10px 16px}}",
    "@media (prefers-reduced-motion:reduce){.r34-panel-row.r34-panel-flash{animation:none}}"
  ].join("\n");
  var WEBM_HIDE_CSS = [
    "span.thumb:has(img.webm-thumb){display:none!important}",
    "img.webm-thumb{display:none!important}"
  ].join("\n");
  var INFINITE_SCROLL_CSS = [
    "#r34-inf-scroll-status{text-align:center;padding:10px 0;color:#888;font-size:12px;font-family:ui-sans-serif,system-ui,sans-serif;user-select:none}",
    "#r34-inf-scroll-status.r34-inf-loading{color:#6cf}",
    "#r34-inf-scroll-status.r34-inf-error{color:#f66}",
    "#r34-inf-scroll-status.r34-inf-end{padding:0}",
    "#r34-inf-pagetual-hint{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:100000;background:#3a2a00;color:#ffd27a;border:1px solid #7a5a00;border-radius:6px;padding:8px 14px;font-size:13px;font-family:ui-sans-serif,system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.5)}",
    ".r34th-page-divider{display:flex;align-items:center;gap:8px;margin:14px 0 8px;color:#888;font-size:12px;font-family:ui-sans-serif,system-ui,sans-serif;user-select:none}",
    '.r34th-page-divider::before,.r34th-page-divider::after{content:"";flex:1;border-top:1px solid #333}',
    ".r34th-page-divider span{padding:2px 10px;border:1px solid #333;border-radius:10px;background:rgba(30,30,30,.6)}",
    ".r34th-page-divider.r34th-first{margin-top:4px}",
    ".r34th-page-block.r34th-page-parked{overflow:hidden}",
    ".r34th-end-card{max-width:520px;margin:18px auto;padding:16px 18px;border:1px solid #3a3a3a;border-radius:8px;background:rgba(28,28,28,.7);color:#ddd;text-align:center;font-family:ui-sans-serif,system-ui,sans-serif}",
    ".r34th-end-card h3{margin:0 0 6px;font-size:15px;color:#fff}",
    ".r34th-end-card p{margin:0 0 12px;font-size:12px;color:#aaa}",
    ".r34th-end-acts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}",
    ".r34th-end-acts button,.r34-inf-retry-btn{background:#333;color:#eee;border:1px solid #555;border-radius:5px;padding:6px 12px;font-size:12px;cursor:pointer}",
    ".r34th-end-acts button:hover,.r34-inf-retry-btn:hover{background:#444}"
  ].join("\n");
  var CLOUDFLARE_CSS = [
    "#r34th-cf-pill{position:fixed;left:12px;bottom:12px;z-index:100001;display:flex;align-items:center;gap:10px;max-width:min(440px,calc(100vw - 24px));padding:10px 12px;border-radius:10px;background:rgba(24,24,24,.97);color:#eee;border:1px solid #7a5a00;box-shadow:0 6px 20px rgba(0,0,0,.55);font-family:ui-sans-serif,system-ui,sans-serif;font-size:12px}",
    "#r34th-cf-pill .r34th-cf-icon{font-size:18px;flex:none}",
    "#r34th-cf-pill .r34th-cf-text{display:flex;flex-direction:column;gap:2px;line-height:1.35}",
    "#r34th-cf-pill small{color:#bbb}",
    "#r34th-cf-pill button{background:#333;color:#eee;border:1px solid #666;border-radius:5px;padding:5px 9px;font-size:12px;cursor:pointer;flex:none}",
    "#r34th-cf-pill button:hover{background:#444}",
    "#r34th-cf-pill .r34th-cf-close{background:transparent;border-color:#555;color:#aaa;padding:3px 7px}",
    "#r34th-cf-overlay{position:fixed;inset:0;z-index:100002;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center}",
    "#r34th-cf-panel{width:min(720px,92vw);height:min(560px,88vh);display:flex;flex-direction:column;background:#1c1c1c;color:#eee;border:1px solid #555;border-radius:8px;font-family:ui-sans-serif,system-ui,sans-serif;overflow:hidden}",
    "#r34th-cf-panel .r34th-cf-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #333}",
    "#r34th-cf-panel h2{margin:0;font-size:15px}",
    "#r34th-cf-panel .r34th-cf-panel-close{background:transparent;border:1px solid #555;color:#bbb;border-radius:4px;cursor:pointer;padding:2px 7px}",
    "#r34th-cf-panel .r34th-cf-note{padding:8px 14px;font-size:12px;color:#bbb;line-height:1.4}",
    "#r34th-cf-panel .r34th-cf-frame{flex:1;width:100%;border:0;background:#fff}",
    "#r34th-cf-panel .r34th-cf-foot{display:flex;gap:8px;justify-content:flex-end;padding:10px 14px;border-top:1px solid #333}",
    "#r34th-cf-panel .r34th-cf-foot button,.r34th-cf-inline button{background:#333;color:#eee;border:1px solid #666;border-radius:5px;padding:6px 11px;font-size:12px;cursor:pointer}",
    "#r34th-cf-panel .r34th-cf-foot button:hover,.r34th-cf-inline button:hover{background:#444}",
    ".r34th-cf-inline{display:inline-flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;font-size:12px}",
    ".r34th-cf-inline .r34th-cf-icon{font-size:16px}"
  ].join("\n");
  var PERF_WATCH_CSS = [
    ".r34th-health-toast{position:fixed;left:12px;bottom:64px;z-index:99999;display:flex;align-items:center;gap:10px;max-width:min(480px,calc(100vw - 24px));padding:10px 12px;border-radius:8px;background:#1e1e1e;color:#eee;border:1px solid #555;box-shadow:0 6px 20px rgba(0,0,0,.5);font-family:ui-sans-serif,system-ui,sans-serif;font-size:12px}",
    ".r34th-health-toast button{background:#333;color:#eee;border:1px solid #666;border-radius:5px;padding:5px 10px;font-size:12px;cursor:pointer;flex:none}",
    ".r34th-health-toast button:hover{background:#444}",
    ".r34th-health-toast .r34th-health-close{background:transparent;border-color:#555;color:#aaa;padding:3px 7px}"
  ].join("\n");
  var OVERLAY_CSS = [
    "#r34-thumb-overlay{position:fixed;z-index:99999;background:rgba(24,24,24,.97);color:#eee;border:1px solid #555;border-radius:6px;padding:8px 10px;font-size:12px;max-width:380px;box-shadow:0 6px 20px rgba(0,0,0,.55);font-family:ui-sans-serif,system-ui,sans-serif;display:none}",
    "#r34-thumb-overlay .r34-ov-header{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:700;color:#888;border-bottom:1px solid #444;padding-bottom:4px;margin-bottom:6px}",
    "#r34-thumb-overlay .r34-ov-user{color:#ff6b6b;text-decoration:none;font-weight:600;white-space:nowrap}",
    "#r34-thumb-overlay .r34-ov-user:hover{text-decoration:underline}",
    "#r34-thumb-overlay .r34-ov-group{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin-bottom:5px}",
    "#r34-thumb-overlay .r34-ov-label{font-size:10px;text-transform:uppercase;letter-spacing:.5px;opacity:.85;margin-right:2px;min-width:52px}",
    "#r34-thumb-overlay .r34-ov-tag{cursor:pointer;padding:2px 6px;border:1px solid;border-radius:10px;font-size:11px;background:rgba(255,255,255,.04);user-select:none}",
    "#r34-thumb-overlay .r34-ov-tag:hover{background:rgba(255,255,255,.12)}",
    "#r34-thumb-overlay .r34-ov-more{font-size:10px;color:#777;align-self:center}",
    "#r34-thumb-overlay .r34-ov-hint{font-size:10px;color:#777;margin-top:6px}"
  ].join("\n");
  var API_MODAL_CSS = [
    "#r34-modal-overlay{position:fixed;top:0;left:0;width:100%;height:100%;background-color:rgba(0,0,0,.7);display:flex;justify-content:center;align-items:center;z-index:99999;font-family:sans-serif}",
    "#r34-modal-content{background-color:#1e1e1e;color:#eee;padding:20px 30px;border-radius:8px;text-align:center;max-width:400px;border:1px solid #555}",
    "#r34-modal-content p{margin:0 0 20px;line-height:1.5}",
    "#r34-modal-buttons button,#r34-manual-input button{background-color:#333;color:#fff;border:1px solid #555;padding:10px 15px;border-radius:5px;cursor:pointer;margin:0 10px}",
    "#r34-manual-input{margin-top:20px}",
    "#r34-manual-input input{display:block;width:calc(100% - 20px);margin:10px auto;padding:8px;background-color:#333;border:1px solid #555;color:#fff;border-radius:4px}"
  ].join("\n");
  var STATS_CSS = [
    ".image-list span.thumb{position:relative}",
    ".r34-stats-mark{position:absolute;top:6px;right:6px;z-index:3;width:24px;height:24px;box-sizing:border-box;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(31,122,62,.92)!important;color:#fff!important;box-shadow:0 1px 4px rgba(0,0,0,.45);cursor:pointer}",
    ".r34-stats-mark.r34-stats-seen{background:rgba(20,20,24,.82)!important}",
    ".r34-stats-touched .r34-stats-mark{box-shadow:0 0 0 2px rgba(255,255,255,.35),0 1px 4px rgba(0,0,0,.45)}",
    ".r34-stats-mark svg{display:block;width:14px;height:14px;pointer-events:none}"
  ].join("\n");
  var FASTVIEW_CSS = [
    ".r34-fv-view{position:fixed;inset:0;width:100vw;height:100vh;background:rgba(0,0,0,.7);z-index:2147483000;transition:opacity .12s}",
    ".r34-fv-view.r34-fv-loading{opacity:.65}",
    '.r34-fv-view.r34-fv-loading::before{content:"";width:50px;height:50px;display:block;border-radius:50%;border:10px solid #fff;border-top:10px solid #93c393;position:fixed;left:calc(50% - 25px);top:calc(50% - 25px);z-index:2147483646;animation:r34-fv-spin 1s infinite linear}',
    "@keyframes r34-fv-spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}",
    ".r34-fv-view img,.r34-fv-view video{max-height:100%;max-width:100%;margin:auto;position:absolute;top:0;left:0;right:0;bottom:0;background-color:rgba(0,0,0,.1);-webkit-user-drag:none}",
    ".r34-fv-view .r34-fv-media-loading{visibility:hidden}",
    ".r34-fv-view .r34-fv-close{position:fixed;top:10px;right:10px;width:30px;height:30px;cursor:pointer;z-index:101;background:none;border:none;padding:0}",
    '.r34-fv-view .r34-fv-close::before,.r34-fv-view .r34-fv-close::after{content:"";position:absolute;width:100%;height:3px;background-color:#fff;top:50%;left:0;transform:rotate(45deg)}',
    ".r34-fv-view .r34-fv-close::after{transform:rotate(-45deg)}",
    '.r34-fv-view .r34-fv-download{position:fixed;top:10px;right:50px;z-index:101;height:32px;padding:0 12px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(20,20,24,.82);color:#fff;font:600 12px/1 system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer}',
    ".r34-fv-view .r34-fv-download:hover{border-color:#ff5f8f}",
    ".r34-fv-view .r34-fv-download:disabled{opacity:.6;cursor:wait}",
    '.r34-fv-view .r34-fv-error{position:absolute;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;color:#fff;background:rgba(0,0,0,.55);font:16px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:center;pointer-events:none}',
    ".r34-fv-view .r34-fv-error[hidden]{display:none}"
  ].join("\n");

  // src/tag-hider.js
  var TAG = (() => {
    const K = {
      config: "r34th_config",
      // Alte Keys – nur noch für die einmalige Migration
      rulesV3: "r34th_rules_v3",
      rulesV3Fav: "r34th_rules_v3_fav",
      rulesLegacyV2: "r34th_rules_v2",
      rulesLegacy: "forbiddenTags",
      enabled: "r34th_enabled",
      enabledFav: "r34th_enabled_fav",
      enabledFav2: "r34th_enabled_fav2",
      enabledPostview: "r34th_enabled_postview",
      enabledLegacy: "enabled"
    };
    const safeGet = (key, fb) => {
      try {
        const v = GM_getValue(key, fb);
        return v === void 0 || v === null ? fb : v;
      } catch {
        return fb;
      }
    };
    const safeSet = (key, val) => {
      try {
        GM_setValue(key, val);
      } catch {
      }
    };
    const safeDelete = (key) => {
      try {
        GM_deleteValue(key);
        return;
      } catch {
      }
      try {
        if (typeof GM !== "undefined" && GM.deleteValue) GM.deleteValue(key);
      } catch {
      }
    };
    const loadBool = (pk, lk, fb) => {
      const v = safeGet(pk, void 0);
      const r = v === void 0 ? safeGet(lk, fb) : v;
      return r !== false && r !== "false";
    };
    const isFavProfile = () => getRoute().isFavoritesPage;
    const FAVORITES_EXEMPT_IDS = ["5598646"];
    const isExemptFavorite = () => {
      const r = getRoute();
      return r.isFavoritesPage && r.section === "view" && FAVORITES_EXEMPT_IDS.indexOf(String(r.id)) !== -1;
    };
    const routeType = () => {
      const r = getRoute();
      if (r.page === "post" && r.section === "view") return "postview";
      if (r.isFavoritesPage) return "fav";
      return "main";
    };
    const isRouteLockedOff = () => isExemptFavorite() || routeType() === "postview";
    const profile = () => isFavProfile() ? "fav" : "main";
    let config = null;
    const migrateRules = (v3Key, v2Key, v1Key, withCookie) => {
      const v3 = safeGet(v3Key, null);
      if (Array.isArray(v3)) {
        if (v3.length > 0) {
          if (v3.every((r) => r && typeof r.kind === "string")) return v3;
          const conv = v3.map((r) => r && typeof r.kind === "string" ? r : r && Array.isArray(r.orGroups) ? v2ToAst(r) : null).filter(Boolean);
          if (conv.length) return conv;
        }
        return [];
      }
      if (v2Key) {
        const v2 = safeGet(v2Key, null);
        if (Array.isArray(v2) && v2.length > 0) {
          const mig = v2.map(v2ToAst).filter(Boolean);
          if (mig.length) return mig;
        }
      }
      if (v1Key) {
        const v1 = safeGet(v1Key, []);
        if (Array.isArray(v1) && v1.length) {
          const seed = v1.map((t) => {
            const w = normalizeTag(t);
            return w ? { kind: "word", value: w } : null;
          }).filter(Boolean);
          if (seed.length) return seed;
        }
      }
      if (withCookie) {
        const cookie = getTagsFromCookie();
        if (cookie.length) return cookie.map((t) => ({ kind: "word", value: t }));
      }
      return [];
    };
    const loadConfig2 = () => {
      const existing = safeGet(K.config, null);
      if (existing && typeof existing === "object" && existing.rules && typeof existing.rules === "object") {
        if (!existing.enabled || typeof existing.enabled !== "object") existing.enabled = { main: true, fav: true };
        if (!Array.isArray(existing.rules.main)) existing.rules.main = [];
        if (!Array.isArray(existing.rules.fav)) existing.rules.fav = [];
        if (!existing.showWebm || typeof existing.showWebm !== "object") existing.showWebm = { main: false, fav: false };
        existing.showWebm.main = existing.showWebm.main === true;
        existing.showWebm.fav = existing.showWebm.fav === true;
        return existing;
      }
      const migrated = {
        enabled: {
          main: loadBool(K.enabled, K.enabledLegacy, true),
          fav: loadBool(K.enabledFav2, K.enabledFav, true)
        },
        rules: {
          main: migrateRules(K.rulesV3, K.rulesLegacyV2, K.rulesLegacy, true),
          fav: migrateRules(K.rulesV3Fav, null, null, false)
        },
        showWebm: { main: false, fav: false }
      };
      safeSet(K.config, migrated);
      [K.rulesV3, K.rulesV3Fav, K.rulesLegacyV2, K.rulesLegacy, K.enabled, K.enabledFav, K.enabledFav2, K.enabledPostview, K.enabledLegacy].forEach(safeDelete);
      return migrated;
    };
    const saveConfig = () => safeSet(K.config, config);
    const rulesFor = (prof) => {
      const p = prof || profile();
      if (!Array.isArray(config.rules[p])) config.rules[p] = [];
      return config.rules[p];
    };
    const enabledFor = (prof) => config.enabled[prof] !== false;
    const setEnabledFor = (prof, val) => {
      config.enabled[prof] = val;
      saveConfig();
    };
    const showWebmFor = (prof) => {
      const p = prof || profile();
      const s = config.showWebm;
      return !!(s && typeof s === "object" && s[p] === true);
    };
    const setShowWebmFor = (prof, val) => {
      const p = prof || profile();
      if (!config.showWebm || typeof config.showWebm !== "object") config.showWebm = {};
      config.showWebm[p] = val === true;
      saveConfig();
    };
    const shouldHideWebm = () => enabled && !showWebmFor();
    const getTagsFromCookie = () => {
      try {
        const m = document.cookie.match(new RegExp("(^| )tag_blacklist=([^;]+)"));
        if (m) {
          let raw = decodeURIComponent(m[2]);
          if (raw.indexOf("%") !== -1) raw = decodeURIComponent(raw);
          return raw.split(/[\s+]+/).map(normalizeTag).filter((t) => t.length > 0);
        }
      } catch {
      }
      return [];
    };
    const getOwnUserId = () => {
      try {
        const m = document.cookie.match(new RegExp("(^| )user_id=([^;]+)"));
        return m ? m[2] : null;
      } catch {
        return null;
      }
    };
    const isForeignFavoritesPage = () => {
      const r = getRoute();
      if (!(r.isFavoritesPage && r.section === "view")) return false;
      if (!r.id) return false;
      const own = getOwnUserId();
      return !own || r.id !== own;
    };
    const getCookieBlacklistCompiled = () => {
      const tags = getTagsFromCookie();
      if (!tags.length) return null;
      return compileRules(tags.map((t) => ({ kind: "word", value: t })));
    };
    config = loadConfig2();
    let enabled = isRouteLockedOff() ? false : enabledFor(profile());
    let rules = rulesFor(profile());
    let compiled = compileRules(rules);
    const saveRules = (newRules, prof) => {
      const p = prof || profile();
      config.rules[p] = newRules;
      saveConfig();
      if (profile() === p) {
        rules = newRules;
        compiled = compileRules(rules);
      }
    };
    let lastProfile = routeType() + (isExemptFavorite() ? ":exempt" : "");
    const updatePanelState = () => {
      const panelBtn = document.getElementById("toggleSkip");
      if (panelBtn) {
        const locked = isRouteLockedOff();
        panelBtn.disabled = locked;
        panelBtn.textContent = locked ? "Locked \u{1F512}" : enabled ? "Disable \u{1F534}" : "Enable \u{1F7E2}";
      }
      const hint = document.getElementById("skipLockedHint");
      if (hint) hint.style.display = isRouteLockedOff() ? "block" : "none";
    };
    const reloadForRoute = () => {
      const openModal = document.querySelector(".r34-modal-overlay");
      if (openModal) openModal.remove();
      const prof = routeType() + (isExemptFavorite() ? ":exempt" : "");
      if (prof === lastProfile) return;
      lastProfile = prof;
      enabled = isRouteLockedOff() ? false : enabledFor(profile());
      rules = rulesFor(profile());
      compiled = compileRules(rules);
      reapply();
      initObservers({ force: true });
      refreshBlacklistedSidebar();
      updatePanelState();
    };
    const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
    const buildModal = (title, bodyHtml, actions) => {
      const overlay = document.createElement("div");
      overlay.className = "r34-modal-overlay";
      const box = document.createElement("div");
      box.className = "r34-modal-box";
      box.innerHTML = "<h3>" + escapeHtml(title) + "</h3>" + (bodyHtml || "");
      if (actions && actions.length) {
        const actWrap = document.createElement("div");
        actWrap.className = "actions";
        actions.forEach((a) => {
          const btn = document.createElement("button");
          btn.className = "r34-btn";
          btn.style.marginTop = "0";
          btn.style.flex = "1";
          btn.textContent = a.label;
          btn.addEventListener("click", () => {
            let result;
            try {
              if (a.onClick) result = a.onClick(box);
            } catch (e) {
              console.error(e);
            }
            if (a.closeOnClick !== false) overlay.remove();
            if (typeof a.afterClose === "function") a.afterClose(result, overlay);
          });
          actWrap.append(btn);
        });
        box.append(actWrap);
      }
      overlay.append(box);
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) overlay.remove();
      });
      (document.body || document.documentElement).appendChild(overlay);
      return overlay;
    };
    const openTagsEditor = () => {
      const prof = profile();
      const overlay = buildModal("Edit blacklist rules" + (prof === "fav" ? " \u2014 Favorites" : " \u2014 Tags"), [
        '<div class="hint">One rule per line (comma also accepted).<br>Whitespace / <code>&amp;</code> = AND, <code>|</code> = OR. Wildcards: <code>furry*</code> \xB7 Comments after <code>//</code>.</div>',
        // Ausnahme der Blacklist: Häkchen = webm/mp4/gif-Thumbs werden
        // trotz "Blacklist ON" ganz normal angezeigt.
        '<label class="r34-check"><input type="checkbox" id="r34th-show-webm"> Show <b>webm</b>/mp4/gif thumbnails even while the blacklist is <b>active</b> (unticked = they are hidden together with the tag rules)</label>',
        '<textarea id="r34th-rules-text"></textarea>'
      ].join(""), [
        { label: "Cancel" },
        { label: "Save", afterClose: (_, ov) => {
          const ta2 = ov.querySelector("#r34th-rules-text");
          const cb2 = ov.querySelector("#r34th-show-webm");
          setShowWebmFor(prof, !!(cb2 && cb2.checked));
          saveRules(parseRulesInput(ta2 ? ta2.value : ""), prof);
          reapply();
        } }
      ]);
      const ta = overlay.querySelector("#r34th-rules-text");
      ta.value = rulesFor(prof).map(astToText).filter(Boolean).join("\n");
      const cb = overlay.querySelector("#r34th-show-webm");
      if (cb) cb.checked = showWebmFor(prof);
    };
    const openCookieDialog = () => {
      const prof = profile();
      const cookie = getTagsFromCookie();
      if (!cookie.length) {
        alert("Kein 'tag_blacklist' Cookie gefunden oder Liste ist leer.");
        return;
      }
      const currentSet = /* @__PURE__ */ new Set();
      rulesFor(prof).forEach((ast) => {
        const toks = [];
        walkTokens(ast, toks);
        toks.forEach((t) => currentSet.add(t));
      });
      const cookieSet = new Set(cookie);
      const inBoth = [], onlyCookie = [], onlyLocal = [];
      cookie.forEach((t) => currentSet.has(t) ? inBoth.push(t) : onlyCookie.push(t));
      currentSet.forEach((t) => {
        if (!cookieSet.has(t)) onlyLocal.push(t);
      });
      const pills = (arr) => arr.length ? arr.slice(0, 60).map((t) => '<span class="r34-pill">' + escapeHtml(t) + "</span>").join("") + (arr.length > 60 ? ' <span class="r34-pill">+' + (arr.length - 60) + "</span>" : "") : '<span style="color:#888">\u2014</span>';
      buildModal("Import from cookie", [
        '<div class="hint">Cookie tags: <b>' + cookie.length + "</b> \xB7 Local rules: <b>" + currentSet.size + "</b><br>",
        '<span style="color:#7c7">' + inBoth.length + ' in both</span> \xB7 <span style="color:#6cf">' + onlyCookie.length + ' only in cookie</span> \xB7 <span style="color:#fc6">' + onlyLocal.length + " only local</span></div>",
        '<div class="hint">Tags only in cookie (would be added):</div><div class="r34-tag-list">' + pills(onlyCookie) + "</div>",
        '<div class="hint">Replace = cookie wins \xB7 Merge = union \xB7 Cancel = keep as is.</div>'
      ].join(""), [
        { label: "Cancel" },
        { label: "Replace", afterClose: () => {
          saveRules(parseRulesInput(cookie.join("\n")), prof);
          reapply();
        } },
        { label: "Merge (union)", afterClose: () => {
          const m = /* @__PURE__ */ new Set();
          currentSet.forEach((t) => m.add(t));
          cookie.forEach((t) => m.add(t));
          saveRules(parseRulesInput(Array.from(m).join("\n")), prof);
          reapply();
        } }
      ]);
    };
    const HIDDEN_ATTR = "r34thHiderHidden";
    const PROCESSED_ATTR = "r34thHiderProcessed";
    const ORIGINAL_DISPLAY_ATTR = "r34thHiderOriginalDisplay";
    const PARSED_SCRIPT_ATTR = "r34thHiderParsed";
    const PARSED_SIGNATURE_ATTR = "r34thHiderSignature";
    let viewCheck = null;
    const getThumbCache = () => window.__r34thFavCache || (window.__r34thFavCache = {});
    const getTagsFromTitle = (title) => String(title || "").split(/\s+/).map(normalizeTag).filter(Boolean);
    const parseFavScripts = (cache) => {
      document.querySelectorAll("script").forEach((script) => {
        const scriptText = script.textContent || "";
        if (script.dataset[PARSED_SCRIPT_ATTR] === "1" && script.dataset[PARSED_SIGNATURE_ATTR] === scriptText) return;
        let parsedAny = false;
        try {
          const matches = scriptText.matchAll(/posts\[(\d+)\]\s*=\s*\{[^}]*['"]?tags['"]?\s*:\s*["']([^"']+)["']/g);
          for (const m of matches) {
            cache[m[1]] = getTagsFromTitle(m[2]);
            parsedAny = true;
          }
        } catch {
        }
        if (parsedAny) script.dataset[PARSED_SCRIPT_ATTR] = "1";
        if (parsedAny) script.dataset[PARSED_SIGNATURE_ATTR] = scriptText;
      });
    };
    const getThumbId2 = (thumb) => {
      let id = null;
      if (thumb.id && thumb.id.indexOf("p") === 0) id = thumb.id.slice(1);
      if (!id) {
        const a = thumb.querySelector('a[href*="page=post"][href*="id="]');
        if (a) {
          try {
            id = new URL(a.href, location.origin).searchParams.get("id");
          } catch {
            id = null;
          }
        }
      }
      return id;
    };
    const getThumbTags = (thumb, cache) => {
      const id = getThumbId2(thumb);
      if (id && cache[id]) return cache[id];
      const media = thumb.querySelector("img, video");
      if (media) {
        const t = (media.title || media.alt || "").trim();
        if (t) {
          const parsed = getTagsFromTitle(t);
          if (parsed.length) {
            if (id) cache[id] = parsed;
            return parsed;
          }
        }
      }
      return null;
    };
    let hiddenElements = /* @__PURE__ */ new Set();
    const hideElement = (el) => {
      if (!el || el.dataset[HIDDEN_ATTR] === "1") return;
      el.dataset[ORIGINAL_DISPLAY_ATTR] = el.style.display || "";
      el.dataset[HIDDEN_ATTR] = "1";
      el.style.display = "none";
      hiddenElements.add(el);
    };
    const restoreHiddenElements = () => {
      hiddenElements.forEach((el) => {
        if (!el.isConnected) return;
        el.style.display = el.dataset[ORIGINAL_DISPLAY_ATTR] || "";
        delete el.dataset[HIDDEN_ATTR];
        delete el.dataset[ORIGINAL_DISPLAY_ATTR];
      });
      hiddenElements.clear();
    };
    const getHiddenCount = () => {
      let n = 0;
      hiddenElements.forEach((el) => {
        if (el.isConnected) n++;
        else hiddenElements.delete(el);
      });
      return n;
    };
    const WEBM_IMG_SELECTOR = "img.webm-thumb";
    let webmStyleEl = null;
    const getWebmHideTarget = (thumb) => {
      const parent = thumb.parentElement;
      return parent && !parent.classList.contains("image-list") && parent.tagName === "SPAN" ? parent : thumb;
    };
    const syncWebmCss = () => {
      if (!webmStyleEl) return;
      const css = shouldHideWebm() ? WEBM_HIDE_CSS : "";
      if (webmStyleEl.textContent !== css) webmStyleEl.textContent = css;
    };
    const ensureWebmStyle = () => {
      if (!webmStyleEl || !webmStyleEl.isConnected) {
        const root = document.head || document.documentElement;
        if (!root) return;
        webmStyleEl = document.createElement("style");
        webmStyleEl.id = "r34th-webm-hide";
        root.appendChild(webmStyleEl);
      }
      syncWebmCss();
    };
    const hideWebmThumb = (thumb) => {
      if (!thumb || !shouldHideWebm()) return false;
      if (!thumb.querySelector(WEBM_IMG_SELECTOR)) return false;
      hideElement(getWebmHideTarget(thumb));
      return true;
    };
    const clearProcessedState = () => {
      document.querySelectorAll('[data-r34th-hider-processed="1"]').forEach((el) => delete el.dataset[PROCESSED_ATTR]);
      document.querySelectorAll("script[data-r34th-hider-parsed]").forEach((script) => {
        delete script.dataset[PARSED_SCRIPT_ATTR];
        delete script.dataset[PARSED_SIGNATURE_ATTR];
      });
    };
    const processListPage = (candidateThumbs) => {
      if (!enabled) return;
      const cache = getThumbCache();
      parseFavScripts(cache);
      const thumbs = candidateThumbs || document.querySelectorAll(".thumb:not([data-r34th-hider-processed='1'])");
      for (let i = 0; i < thumbs.length; i++) {
        const thumb = thumbs[i];
        if (!thumb || !thumb.isConnected || thumb.dataset[PROCESSED_ATTR] === "1") continue;
        if (hideWebmThumb(thumb)) {
          thumb.dataset[PROCESSED_ATTR] = "1";
          continue;
        }
        const postTags = getThumbTags(thumb, cache);
        if (!postTags) continue;
        thumb.dataset[PROCESSED_ATTR] = "1";
        if (anyRuleMatches(compiled, postTags)) hideElement(thumb);
      }
    };
    const processFavoritesPage = () => {
      if (!enabled) return;
      const cache = getThumbCache();
      parseFavScripts(cache);
      const cookieRules = isForeignFavoritesPage() ? getCookieBlacklistCompiled() : null;
      const slots = document.querySelectorAll('a[href*="page=post"][href*="id="]');
      for (let i = 0; i < slots.length; i++) {
        const a = slots[i];
        const slot = a.closest(".thumb");
        if (!slot || slot.dataset[PROCESSED_ATTR] === "1") continue;
        const id = getThumbId2(slot);
        if (!id) continue;
        if (hideWebmThumb(slot)) {
          slot.dataset[PROCESSED_ATTR] = "1";
          continue;
        }
        const postTags = getThumbTags(slot, cache);
        if (!postTags) continue;
        slot.dataset[PROCESSED_ATTR] = "1";
        if (anyRuleMatches(compiled, postTags) || cookieRules && anyRuleMatches(cookieRules, postTags)) {
          const parentSpan = slot.parentElement;
          hideElement(parentSpan && parentSpan.tagName === "SPAN" ? parentSpan : slot);
        }
      }
    };
    const processViewPage = () => {
      let dir = "next";
      const nextLink = document.getElementById("next_search_link");
      const prevLink = document.getElementById("prev_search_link");
      if (nextLink) nextLink.addEventListener("mousedown", () => {
        dir = "next";
      });
      if (prevLink) prevLink.addEventListener("mousedown", () => {
        dir = "prev";
      });
      viewCheck = () => {
        if (!enabled) return;
        const tagList = document.getElementById("tag-sidebar");
        const img = document.getElementById("image");
        if (!tagList || !img) return;
        const anchors = tagList.querySelectorAll("li a");
        if (!anchors.length) return;
        const tags = [];
        anchors.forEach((a) => tags.push(normalizeTag(a.textContent)));
        let postId = "";
        try {
          postId = new URL(location.href).searchParams.get("id") || "";
        } catch {
        }
        const media = img.currentSrc || img.src || img.getAttribute("src") || "";
        const signature = postId + "" + media + "" + tags.join("");
        if (img.dataset.r34thHiderSignature === signature) return;
        img.dataset.r34thHiderSignature = signature;
        img.style.visibility = "";
        if (anyRuleMatches(compiled, tags)) {
          img.style.visibility = "hidden";
          const target = dir === "next" ? nextLink : prevLink;
          if (target && target.href && !target.href.endsWith("#")) {
            try {
              target.click();
            } catch {
            }
          }
        }
      };
      const root = document.getElementById("post-view") || document.body;
      const obs = new MutationObserver(makeCoalesced(viewCheck));
      obs.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["title", "alt", "src"] });
      observers.push(obs);
      viewCheck();
    };
    const reapply = () => {
      syncWebmCss();
      restoreHiddenElements();
      clearProcessedState();
      const r = getRoute();
      if (r.isPostView) {
        const img = document.getElementById("image");
        if (img) {
          img.style.visibility = "";
          delete img.dataset.r34thHiderSignature;
        }
      }
      if (!enabled) {
        refreshBlacklistedSidebar();
        return;
      }
      if (r.isFavoritesPage) processFavoritesPage();
      else if (r.section === "list" || !r.page) processListPage();
      else if (r.isPostView && viewCheck) viewCheck();
      refreshBlacklistedSidebar();
    };
    const processAll = () => {
      if (!enabled) return;
      const r = getRoute();
      if (r.isFavoritesPage) processFavoritesPage();
      else if (r.section === "list" || !r.page) processListPage();
      else if (r.isPostView) {
        if (!viewCheck) processViewPage();
        else viewCheck();
      }
    };
    const toggle = () => {
      if (isRouteLockedOff()) return false;
      enabled = !enabled;
      setEnabledFor(profile(), enabled);
      reapply();
      updatePanelState();
      return enabled;
    };
    const observerOptions = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["title", "alt", "src"] };
    const makeCoalesced = (fn) => {
      let q = false;
      return () => {
        if (q) return;
        q = true;
        Promise.resolve().then(() => {
          q = false;
          fn();
        });
      };
    };
    const makeMutationCoalesced = (fn) => {
      let q = false;
      let pending = [];
      return (mutations) => {
        if (mutations && mutations.length) pending.push.apply(pending, mutations);
        if (q) return;
        q = true;
        Promise.resolve().then(() => {
          const batch = pending;
          pending = [];
          q = false;
          fn(batch);
        });
      };
    };
    const collectMutationThumbs = (mutations) => {
      const found = /* @__PURE__ */ new Set();
      (mutations || []).forEach((mutation) => {
        const candidates = mutation.type === "attributes" ? [mutation.target] : mutation.type === "characterData" ? [mutation.target && mutation.target.parentElement] : Array.from(mutation.addedNodes || []);
        candidates.forEach((node) => {
          if (!node || node.nodeType !== 1) return;
          const thumb = node.matches && node.matches(".thumb") ? node : node.closest ? node.closest(".thumb") : null;
          if (thumb) found.add(thumb);
          if (node.querySelectorAll) node.querySelectorAll(".thumb").forEach((n) => found.add(n));
        });
        if (mutation.type === "childList" && mutation.target && mutation.target.closest) {
          const parentThumb = mutation.target.closest(".thumb");
          if (parentThumb) found.add(parentThumb);
        }
      });
      return Array.from(found);
    };
    let observersInitialized = false;
    let routeObserver = null;
    const detachRouteObserver = () => {
      if (!routeObserver) return;
      try {
        routeObserver.disconnect();
      } catch {
      }
      const idx = observers.indexOf(routeObserver);
      if (idx !== -1) observers.splice(idx, 1);
      routeObserver = null;
    };
    const initObservers = (options = {}) => {
      if (observersInitialized && !options.force) return;
      if (options.force) detachRouteObserver();
      observersInitialized = true;
      const r = getRoute();
      if (r.section === "list" || !r.page) {
        routeObserver = new MutationObserver(makeMutationCoalesced((ms) => {
          const cands = collectMutationThumbs(ms);
          if (cands.length) processListPage(cands);
        }));
        routeObserver.observe(document.documentElement, observerOptions);
        observers.push(routeObserver);
        processListPage();
        refreshBlacklistedSidebar();
      } else if (r.isFavoritesPage) {
        routeObserver = new MutationObserver(makeMutationCoalesced((ms) => {
          const relevant = (ms || []).some((m) => m.type === "attributes" ? !!(m.target.closest && m.target.closest(".thumb")) : m.type === "characterData" ? !!(m.target.parentElement && m.target.parentElement.closest("script, .thumb")) : Array.from(m.addedNodes || []).some((n) => n.nodeType === 1 && (n.matches && (n.matches('.thumb, script, a[href*="page=post"]') || n.querySelector('.thumb, script, a[href*="page=post"]')))));
          if (relevant) processFavoritesPage();
        }));
        routeObserver.observe(document.documentElement, observerOptions);
        observers.push(routeObserver);
        processFavoritesPage();
        refreshBlacklistedSidebar();
      } else if (r.isPostView && !isRouteLockedOff()) {
        processViewPage();
      }
    };
    GM_addStyle(TAG_CSS);
    ensureWebmStyle();
    return { getEnabled: () => enabled, toggle, reapply, processAll, openRules: openTagsEditor, openCookie: openCookieDialog, initObservers, reloadForRoute, isRouteLockedOff, getHiddenCount, updatePanelState };
  })();

  // src/features.js
  var removePostContainer = (thumbSpan) => {
    const parent = thumbSpan.parentElement;
    const container = parent && !parent.classList.contains("image-list") && parent.tagName === "SPAN" ? parent : thumbSpan;
    const nextScript = container.nextElementSibling;
    const hasAssociatedScript = nextScript?.tagName === "SCRIPT" && nextScript.textContent.includes("posts[");
    container.remove();
    if (hasAssociatedScript) nextScript.remove();
  };
  var blacklistCssInjected = false;
  var hideBlacklisted = (ctx) => {
    if (!blacklistCssInjected) {
      GM_addStyle(BLACKLIST_CSS);
      blacklistCssInjected = true;
    }
    ctx.querySelectorAll?.(".blacklisted").forEach((el) => el.remove());
    ctx.querySelectorAll?.('img.blacklist-img, img[src*="blacklisted.png"]').forEach((img) => {
      const thumbContainer = img.closest("span.thumb");
      if (thumbContainer) {
        removePostContainer(thumbContainer);
      }
    });
  };
  var removeAnnoyances = (ctx) => {
    ctx.querySelectorAll?.(AD_SELECTORS.join(", ")).forEach((el) => el.remove());
    ctx.querySelectorAll?.('div[style*="display: inline-flex"]').forEach((el) => {
      const hasAdContent = AD_MARKERS.some((sel) => el.querySelector(sel));
      if (hasAdContent) el.remove();
    });
  };
  var cleanupFavoritesArtifacts = () => {
    if (!getRoute().isFavoritesView) return;
    document.querySelectorAll("a#pi").forEach((link) => link.closest("div")?.remove());
    const imageList = document.querySelector("div.image-list");
    if (!imageList) return;
    Array.from(imageList.children).forEach((child) => {
      if (child.tagName === "BR") {
        child.remove();
      } else if (child.tagName === "SCRIPT" && child.textContent.includes("posts[")) {
        const prev = child.previousElementSibling;
        const hasValidWrapper = prev?.tagName === "SPAN" && prev.querySelector("span.thumb");
        if (!hasValidWrapper) child.remove();
      }
    });
  };
  var fixPaginatorLinks = (ctx) => ctx.querySelectorAll?.("#paginator a[onclick]").forEach((link) => {
    const match = (link.getAttribute("onclick") || "").match(/document\.location='([^']+)'/);
    if (match && link.getAttribute("href") === "#") link.setAttribute("href", match[1]);
  });
  var removePidParameter = (ctx) => ctx.querySelectorAll?.('a[onclick*="return_pid="]').forEach((link) => {
    link.setAttribute("onclick", (link.getAttribute("onclick") || "").replace(/[?&]return_pid=\d+/, ""));
  });
  var setNativeLazyLoading = (ctx) => {
    let images;
    if (ctx.nodeType === 1 && ctx.matches?.("img:not([loading])")) {
      images = [ctx];
    } else {
      images = ctx.querySelectorAll?.("img:not([loading])");
    }
    if (images?.length) {
      let i = 0;
      images.forEach((img) => {
        if (i < 15) {
          img.loading = "eager";
          img.fetchPriority = "high";
        } else {
          img.loading = "lazy";
        }
        img.decoding = "async";
        if (!img.hasAttribute("referrerpolicy")) img.referrerPolicy = "no-referrer";
        i++;
      });
    }
  };
  var SITE_BLACKLIST_IMG = 'img.blacklist-img, img[src*="blacklisted.png"]';
  var isHiddenMedia = (el, stopAt) => {
    for (let node = el; node && node !== stopAt; node = node.parentElement) {
      if (node.hasAttribute?.("hidden")) return true;
      if (/display\s*:\s*none/i.test(node.getAttribute?.("style") || "")) return true;
    }
    return false;
  };
  var isSpanEmpty = (span) => {
    const media = span.querySelectorAll("img, video");
    for (let i = 0; i < media.length; i++) {
      const node = media[i];
      if (node.tagName === "IMG" && node.matches(SITE_BLACKLIST_IMG)) continue;
      if (isHiddenMedia(node, span)) continue;
      return false;
    }
    if (span.children.length === 0) return true;
    const links = span.querySelectorAll("a");
    for (let i = 0; i < links.length; i++) {
      const link = links[i];
      if (/display\s*:\s*none/i.test(link.getAttribute("style") || "")) continue;
      return false;
    }
    return true;
  };
  var hideEmptyThumbSpans = (ctx) => {
    const isDirectSpan = ctx.nodeType === 1 && ctx.matches?.("span.thumb");
    const spans = isDirectSpan ? [ctx] : ctx.querySelectorAll?.("span.thumb") || [];
    spans.forEach((span) => {
      if (span.dataset.r34thHiderHidden === "1") return;
      if (isSpanEmpty(span)) removePostContainer(span);
    });
  };
  var removeThumbTitle = (ctx) => ctx.querySelectorAll?.(".thumb img[title]").forEach((img) => img.removeAttribute("title"));
  var removeDuplicateThumbnails = (() => {
    let seenIds = /* @__PURE__ */ new Set();
    const fn = (ctx) => {
      const thumbs = ctx.matches?.("span.thumb") ? [ctx] : Array.from(ctx.querySelectorAll?.("span.thumb") || []);
      if (thumbs.length === 0) return ctx;
      const toRemove = [];
      thumbs.forEach((el) => {
        const id = el.id?.slice(1);
        if (!id) return;
        if (seenIds.has(id)) {
          const liveNode = document.getElementById(el.id);
          if (liveNode && liveNode !== el) toRemove.push(el);
        } else {
          seenIds.add(id);
        }
      });
      toRemove.forEach((el) => removePostContainer(el));
      return ctx;
    };
    fn.reset = () => {
      seenIds = /* @__PURE__ */ new Set();
    };
    return fn;
  })();
  var loadFavoriteIds = () => new Promise((resolve) => {
    try {
      if (!("indexedDB" in window)) {
        resolve(/* @__PURE__ */ new Set());
        return;
      }
      const req = indexedDB.open("R34FavDB", 1);
      req.onsuccess = () => {
        const db = req.result;
        try {
          const tx = db.transaction("favoritesStore", "readonly");
          const store = tx.objectStore("favoritesStore");
          const getReq = store.get("allImagesPayload");
          getReq.onsuccess = () => {
            const payload = getReq.result;
            const imgs = payload && Array.isArray(payload.images) ? payload.images : Array.isArray(payload) ? payload : [];
            resolve(new Set(imgs.map((i) => String(i && i.id)).filter(Boolean)));
          };
          getReq.onerror = () => resolve(/* @__PURE__ */ new Set());
        } catch {
          resolve(/* @__PURE__ */ new Set());
        }
      };
      req.onerror = () => resolve(/* @__PURE__ */ new Set());
      req.onblocked = () => resolve(/* @__PURE__ */ new Set());
    } catch {
      resolve(/* @__PURE__ */ new Set());
    }
  });
  var getThumbPostId = (thumb) => {
    if (thumb.id && thumb.id[0] === "p" && /^\d+$/.test(thumb.id.slice(1))) return thumb.id.slice(1);
    const a = thumb.querySelector('a[href*="page=post"][href*="id="]');
    if (a) {
      try {
        return new URL(a.href, location.href).searchParams.get("id");
      } catch {
        return null;
      }
    }
    return null;
  };
  var markFavoritedThumbs = /* @__PURE__ */ (() => {
    let favIdsPromise = null;
    const getFavIds = () => {
      if (!favIdsPromise) favIdsPromise = loadFavoriteIds();
      return favIdsPromise;
    };
    const fn = (ctx) => {
      const r = getRoute();
      if (!(r.page === "post" && r.section === "list")) return;
      getFavIds().then((favIds) => {
        if (!favIds || favIds.size === 0) return;
        const thumbs = ctx && ctx.matches && ctx.matches("span.thumb") ? [ctx] : Array.from((ctx && ctx.querySelectorAll ? ctx.querySelectorAll("span.thumb") : []) || []);
        thumbs.forEach((thumb) => {
          if (thumb.dataset && thumb.dataset.r34FavMarked === "1") return;
          const id = getThumbPostId(thumb);
          if (id && favIds.has(id)) {
            if (thumb.dataset) thumb.dataset.r34FavMarked = "1";
            thumb.style.boxShadow = "0 0 0 2.5px #ff0000";
            thumb.style.opacity = "0.3";
          }
        });
      });
    };
    return fn;
  })();
  var updateFavicon = () => {
    try {
      const ICON_POST = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAAAGVQALYondf////+67aQPAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC";
      const ICON_USER = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAABVAHmNAMrNnf////9vNKohAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC";
      const ICON_PROFILE = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAATExMgICBISEj///+FO3OXAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC";
      const ICON_FAVORITES = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAABOAACBEBD/UVH///9FPR7/AAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC";
      const ICON_MAP = [
        { match: "post", icon: ICON_POST },
        { match: "user", icon: ICON_USER },
        { match: "profile-name", icon: ICON_PROFILE },
        { match: "profile-id", icon: ICON_PROFILE },
        { match: "favorites", icon: ICON_FAVORITES }
      ];
      const route = getRoute();
      const iconEntry = route.isPostView ? ICON_MAP.find((entry) => entry.match === "post") : route.isUserSearch ? ICON_MAP.find((entry) => entry.match === "user") : route.isOptionsPage ? void 0 : route.page === "account" && route.section === "profile" ? ICON_MAP.find((entry) => entry.match === (route.url.searchParams.has("uname") ? "profile-name" : "profile-id")) : route.isFavoritesView ? ICON_MAP.find((entry) => entry.match === "favorites") : void 0;
      const newIcon = iconEntry?.icon;
      if (newIcon) {
        let link = document.querySelector('link[rel="shortcut icon"]') || document.querySelector('link[rel="icon"]');
        if (!link) {
          link = document.createElement("link");
          link.setAttribute("rel", "shortcut icon");
          document.head.appendChild(link);
        }
        link.setAttribute("href", newIcon);
      }
    } catch {
    }
  };
  var updatePageIndicator = (() => {
    let indicator = null;
    let totalPages = null;
    let cssInjected = false;
    let currentPageOverride = null;
    let isPaused = false;
    const getCurrentPage = () => {
      if (currentPageOverride !== null) return currentPageOverride;
      const { url } = getRoute();
      const pid = parseInt(url.searchParams.get("pid"), 10);
      if (!isNaN(pid)) return Math.floor(pid / getPerPage()) + 1;
      const paginator = document.querySelector("#paginator");
      if (paginator) {
        const currentPageElem = paginator.querySelector("b");
        if (currentPageElem) return parseInt(currentPageElem.textContent, 10) || 1;
      }
      return 1;
    };
    const getTotalPagesFromPaginator = () => {
      const paginator = document.querySelector("#paginator");
      if (!paginator) return null;
      const perPage = getPerPage();
      const lastLink = paginator.querySelector('a[href*="pid"]:last-of-type');
      if (lastLink) {
        const url = new URL(lastLink.href, location.href);
        const maxPid = parseInt(url.searchParams.get("pid"), 10) || 0;
        return Math.floor(maxPid / perPage) + 1;
      }
      const pageLinks = paginator.querySelectorAll('a[href*="pid"]');
      if (pageLinks.length > 0) {
        const pages = /* @__PURE__ */ new Set();
        pageLinks.forEach((link) => {
          const url = new URL(link.href, location.href);
          const pid = parseInt(url.searchParams.get("pid"), 10);
          if (!isNaN(pid)) pages.add(Math.floor(pid / perPage) + 1);
        });
        return Math.max(...pages, 1);
      }
      return null;
    };
    const updateDisplay = () => {
      if (!indicator) return;
      try {
        const currentPage = getCurrentPage();
        if (totalPages === null) totalPages = getTotalPagesFromPaginator();
        let text = `Page ${currentPage}`;
        if (totalPages !== null && totalPages > 0) text += (isPaused ? " = " : " / ") + totalPages;
        indicator.textContent = text;
        indicator.style.display = "block";
      } catch (e) {
        console.debug("[PageIndicator] Fehler:", e);
      }
    };
    const fn = () => {
      try {
        const route = getRoute();
        if (route.isPostView) {
          if (indicator) indicator.style.display = "none";
          return;
        }
        if (!cssInjected) {
          GM_addStyle(PAGE_INDICATOR_CSS);
          cssInjected = true;
        }
        if (!indicator) {
          indicator = document.createElement("div");
          indicator.id = "page-indicator";
          indicator.title = "Infinite Scroll: Linksklick = Pause/Weiter";
          indicator.addEventListener("click", () => {
            window.dispatchEvent(new CustomEvent("r34th:inf-toggle"));
          });
          document.body.appendChild(indicator);
        }
        currentPageOverride = null;
        totalPages = null;
        updateDisplay();
      } catch (e) {
        console.debug("[PageIndicator] Fehler:", e);
      }
    };
    window.addEventListener("r34th:inf-state", (e) => {
      if (!indicator) return;
      const d = e.detail || {};
      const page = parseInt(d.page, 10);
      if (!isNaN(page) && page > 0) currentPageOverride = page;
      isPaused = !!d.paused;
      updateDisplay();
    });
    return fn;
  })();
  var setupFavoriteOnHover = () => {
    let hoveredElement = null;
    document.addEventListener("mouseenter", (e) => {
      hoveredElement = e.target;
    }, { passive: true, capture: true });
    document.addEventListener("mouseleave", (e) => {
      if (e.target === hoveredElement) hoveredElement = null;
    }, { capture: true });
    window.addEventListener("pointerdown", (e) => {
      if (e.button !== 3) return;
      const active = document.activeElement;
      if (active?.tagName === "INPUT" || active?.tagName === "TEXTAREA") return;
      const link = hoveredElement?.closest('a[href*="id="], a[id^="p"]');
      const postId = link ? new URL(link.href, location.href).searchParams.get("id") || link.id.slice(1) : getRoute().id;
      if (postId && typeof unsafeWindow.addFav === "function") {
        unsafeWindow.addFav(postId);
      }
    }, true);
  };
  var setupCollapsibleHeader = () => {
    const header = document.querySelector("#header");
    if (!header || getRoute().isFavoritesView) return;
    GM_addStyle(HEADER_CSS);
    let expandTimeout, collapseTimeout;
    let isFixed = safeStorageGet("r34_header_fixed") === "true";
    let fixButton = header.querySelector(".header-fix-btn");
    if (!fixButton) {
      fixButton = document.createElement("button");
      fixButton.className = "header-fix-btn";
      header.appendChild(fixButton);
    }
    const updateState = () => {
      header.style.height = isFixed ? "auto" : CONSTANTS.HEADER_COLLAPSED_HEIGHT;
      fixButton.textContent = isFixed ? "\u274C Unpin" : "\u{1F4CC} Pin";
    };
    const toggleFixed = () => {
      isFixed = !isFixed;
      safeStorageSet("r34_header_fixed", String(isFixed));
      updateState();
    };
    fixButton.addEventListener("click", toggleFixed);
    header.addEventListener("mouseenter", () => {
      if (!isFixed) {
        clearTimeout(collapseTimeout);
        expandTimeout = setTimeout(() => header.style.height = "auto", CONSTANTS.HEADER_EXPAND_DELAY_MS);
      }
    });
    header.addEventListener("mouseleave", () => {
      if (!isFixed) {
        clearTimeout(expandTimeout);
        collapseTimeout = setTimeout(() => header.style.height = CONSTANTS.HEADER_COLLAPSED_HEIGHT, CONSTANTS.HEADER_COLLAPSE_DELAY_MS);
      }
    });
    document.addEventListener("keydown", (e) => {
      if (e.altKey && e.key.toLowerCase() === "h" && !isTyping()) toggleFixed();
    });
    updateState();
  };
  var dedupeContexts = (contexts) => {
    const unique = [];
    for (const ctx of contexts) {
      if (!ctx || typeof ctx.querySelectorAll !== "function") continue;
      if (unique.some((existing) => existing === ctx || existing.contains?.(ctx))) continue;
      for (let i = unique.length - 1; i >= 0; i--) {
        if (ctx.contains?.(unique[i])) unique.splice(i, 1);
      }
      unique.push(ctx);
    }
    return unique;
  };

  // src/api.js
  var credCache = { apiKey: "", userId: "" };
  var decodePart = (value) => {
    try {
      return decodeURIComponent(value);
    } catch {
      return value;
    }
  };
  var parseApiKeyInput = (input, existingUserId = "") => {
    const raw = String(input === void 0 || input === null ? "" : input).trim().replace(/&amp;/g, "&").replace(/^[?&]+/, "");
    if (!raw) return { ok: false, error: "empty" };
    const keyMatch = raw.match(/(?:^|[&?])api_key=([^&\s]+)/i) || raw.match(/api_key=([^&\s]+)/i);
    const userMatch = raw.match(/(?:^|[&?])user_id=([^&\s]+)/i) || raw.match(/user_id=([^&\s]+)/i);
    let apiKey = keyMatch ? decodePart(keyMatch[1]).trim() : "";
    let userId = userMatch ? decodePart(userMatch[1]).trim() : "";
    if (!apiKey && /^[A-Za-z0-9]{16,200}$/.test(raw)) apiKey = raw;
    if (!userId && apiKey && existingUserId) userId = String(existingUserId).trim();
    if (!/^[A-Za-z0-9]{16,200}$/.test(apiKey)) return { ok: false, error: "key" };
    if (!/^\d{1,12}$/.test(userId)) return { ok: false, error: "user" };
    return { ok: true, apiKey, userId };
  };
  var readSync = (key, fallback = "") => {
    try {
      if (typeof GM_getValue === "function") {
        const value = GM_getValue(key, fallback);
        if (value !== void 0 && value !== null) return value;
      }
    } catch {
    }
    if (key === API_KEY_NAME) return credCache.apiKey || fallback;
    if (key === USER_ID_NAME) return credCache.userId || fallback;
    return fallback;
  };
  var readAsync = async (key, fallback = "") => {
    try {
      if (typeof GM !== "undefined" && GM && typeof GM.getValue === "function") {
        const value = await GM.getValue(key, fallback);
        if (value !== void 0 && value !== null) {
          if (key === API_KEY_NAME) credCache.apiKey = String(value);
          if (key === USER_ID_NAME) credCache.userId = String(value);
          return value;
        }
      }
    } catch {
    }
    return readSync(key, fallback);
  };
  var getStoredCredentialsSync = () => ({
    apiKey: String(readSync(API_KEY_NAME, "") || ""),
    userId: String(readSync(USER_ID_NAME, "") || "")
  });
  var getStoredCredentials = async () => ({
    apiKey: String(await readAsync(API_KEY_NAME, "") || ""),
    userId: String(await readAsync(USER_ID_NAME, "") || "")
  });
  var saveApiCredentials = async (apiKey, userId) => {
    const key = String(apiKey || "").trim();
    const id = String(userId || "").trim();
    if (!key || !id) return false;
    try {
      if (typeof GM_setValue === "function") {
        GM_setValue(API_KEY_NAME, key);
        GM_setValue(USER_ID_NAME, id);
      } else if (typeof GM !== "undefined" && GM && typeof GM.setValue === "function") {
        await GM.setValue(API_KEY_NAME, key);
        await GM.setValue(USER_ID_NAME, id);
      } else {
        return false;
      }
      credCache.apiKey = key;
      credCache.userId = id;
      return true;
    } catch {
      return false;
    }
  };
  var removeApiCredentials = async () => {
    const removeOne = async (key) => {
      try {
        if (typeof GM_deleteValue === "function") {
          GM_deleteValue(key);
          return;
        }
        if (typeof GM !== "undefined" && GM && typeof GM.deleteValue === "function") {
          await GM.deleteValue(key);
          return;
        }
        if (typeof GM_setValue === "function") {
          GM_setValue(key, "");
          return;
        }
        if (typeof GM !== "undefined" && GM && typeof GM.setValue === "function") await GM.setValue(key, "");
      } catch {
      }
    };
    await removeOne(API_KEY_NAME);
    await removeOne(USER_ID_NAME);
    credCache.apiKey = "";
    credCache.userId = "";
  };
  var validateCredentials = async (apiKey, userId) => {
    if (!apiKey || !userId) return false;
    try {
      const testUrl = buildApiUrl({
        page: "dapi",
        s: "post",
        q: "index",
        limit: 1,
        json: 1,
        api_key: apiKey,
        user_id: userId
      });
      const response = await gmRequest(testUrl, { responseType: "text", timeout: CONSTANTS.API_TIMEOUT_MS });
      if (!response || response.status !== 200) return false;
      let body = response.responseText;
      if (body === void 0 || body === null) body = response.response;
      const isValid = (payload) => {
        if (!Array.isArray(payload)) return false;
        return !payload.some((item) => item && typeof item === "object" && (item.error || item.message || item.success === false));
      };
      if (typeof body === "string") {
        const text = body.trim();
        if (!text) return false;
        try {
          return isValid(JSON.parse(text));
        } catch {
          return false;
        }
      }
      if (body && typeof body === "object") return isValid(body);
      return false;
    } catch {
      return false;
    }
  };
  var handleOptionsPage = async () => {
    if (!getRoute().isOptionsPage) return;
    const credTextarea = Array.from(document.querySelectorAll("textarea")).find((ta) => ta.value.includes("&api_key=") && ta.value.includes("&user_id="));
    if (!credTextarea) return;
    try {
      const parsed = parseApiKeyInput(credTextarea.value);
      if (!parsed.ok) return;
      const isValid = await validateCredentials(parsed.apiKey, parsed.userId);
      if (isValid) {
        await saveApiCredentials(parsed.apiKey, parsed.userId);
        const banner = document.createElement("div");
        banner.textContent = "Rule34 Combined Scripts: API Key and User ID validated and saved!";
        Object.assign(banner.style, { backgroundColor: "#4CAF50", color: "white", padding: "15px", textAlign: "center", position: "fixed", top: "0", left: "0", width: "100%", zIndex: "10000", fontSize: "16px" });
        document.body.prepend(banner);
        setTimeout(() => banner.remove(), CONSTANTS.BANNER_DISPLAY_MS);
      } else {
        alert("Invalid API credentials. Please check and try again.");
      }
    } catch (e) {
      console.error("[Userscript] Could not parse API credentials.", e);
    }
  };
  var showApiKeyPrompt = () => {
    const lastReminder = safeStorageGet(REMINDER_KEY);
    if (lastReminder && Date.now() - parseInt(lastReminder, 10) < 24 * 60 * 60 * 1e3) return;
    GM_addStyle(API_MODAL_CSS);
    const overlay = document.createElement("div");
    overlay.id = "r34-modal-overlay";
    overlay.innerHTML = `
        <div id="r34-modal-content">
            <p>For "Restore Deleted Post" and faster FastView++ lookups, this script can use a rule34 API key. You can also enter or change it later in the panel under "API key".</p>
            <div id="r34-modal-buttons">
                <button id="r34-manual-btn">Enter Manually</button>
                <button id="r34-generate-btn">Go to Options Page</button>
                <button id="r34-later-btn">Remind Later</button>
            </div>
            <div id="r34-manual-input" style="display: none;">
                <p style="font-size: 0.9em;">Copy the full text from the 'API Access Credentials' box and paste it here.</p>
                <input type="text" id="r34-credential-input" placeholder="&api_key=...&user_id=...">
                <button id="r34-save-manual-btn">Save & Reload</button>
            </div>
        </div>`;
    document.body.appendChild(overlay);
    document.getElementById("r34-generate-btn").addEventListener("click", () => {
      window.location.href = "https://rule34.xxx/index.php?page=account&s=options";
    });
    document.getElementById("r34-manual-btn").addEventListener("click", () => {
      document.getElementById("r34-modal-buttons").style.display = "none";
      document.getElementById("r34-manual-input").style.display = "block";
    });
    document.getElementById("r34-later-btn").addEventListener("click", () => {
      safeStorageSet(REMINDER_KEY, Date.now().toString());
      overlay.remove();
    });
    document.getElementById("r34-save-manual-btn").addEventListener("click", async () => {
      const credString = document.getElementById("r34-credential-input").value.trim();
      if (!credString) return;
      const existing = await getStoredCredentials();
      const parsed = parseApiKeyInput(credString, existing.userId);
      if (!parsed.ok) {
        alert("Invalid format. Please paste the full string.");
        return;
      }
      const isValid = await validateCredentials(parsed.apiKey, parsed.userId);
      if (isValid) {
        await saveApiCredentials(parsed.apiKey, parsed.userId);
        alert("API Key and User ID validated and saved! The page will now reload.");
        location.reload();
      } else {
        alert("Invalid credentials. Please check and try again.");
      }
    });
  };
  var checkApiKey = async () => {
    if (getRoute().isOptionsPage) return true;
    const { apiKey, userId } = await getStoredCredentials();
    if (!apiKey || !userId) {
      console.log("Rule34 Combined Scripts: API key or User ID not found. Displaying prompt.");
      showApiKeyPrompt();
      return false;
    }
    return true;
  };
  var restoreDeletedPost = async () => {
    try {
      const notice = document.querySelector(".status-notice");
      if (!notice || !notice.innerText.includes("This post was deleted.")) return;
      const postId = getRoute().id;
      const existingContainer = document.getElementById("fit-to-screen");
      if (existingContainer && existingContainer.dataset.r34thRestored === postId) return;
      if (!postId) return;
      const { apiKey, userId } = await getStoredCredentials();
      const apiUrl = buildApiUrl({
        page: "dapi",
        s: "post",
        q: "index",
        id: postId,
        json: 1,
        api_key: apiKey,
        user_id: userId
      });
      let attempts = 0;
      const maxAttempts = CONSTANTS.API_RETRY_ATTEMPTS;
      let response = null;
      while (attempts < maxAttempts) {
        let res;
        try {
          res = await gmRequest(apiUrl);
        } catch (error) {
          console.debug(`API attempt ${attempts + 1} failed (network/timeout):`, error);
          attempts++;
          if (attempts < maxAttempts) await sleep(1e3 * attempts);
          continue;
        }
        if (res.status === 200) {
          response = res;
          break;
        }
        if (res.status === 429) {
          const waitTime = Math.pow(2, attempts) * 1e3;
          await sleep(waitTime);
          attempts++;
          continue;
        }
        if (res.status >= 400 && res.status < 500) {
          throw new Error(`API responded with ${res.status} (post not found or forbidden)`);
        }
        attempts++;
        if (attempts < maxAttempts) await sleep(1e3 * attempts);
      }
      if (!response || response.status !== 200) throw new Error(`Failed after ${maxAttempts} attempts`);
      let data = response.response;
      if (typeof data === "string") {
        try {
          data = JSON.parse(data);
        } catch {
          throw new Error("Invalid JSON in API response");
        }
      }
      if (!data) throw new Error("Empty API response");
      const post = Array.isArray(data) ? data[0] : data;
      if (!post?.file_url) throw new Error(`Post not found: ${postId || "unknown"}`);
      const isVideo = ["webm", "mp4"].includes(post.file_url.split(".").pop().toLowerCase());
      const mediaElement = document.createElement(isVideo ? "video" : "img");
      mediaElement.src = post.file_url;
      Object.assign(mediaElement.style, { maxWidth: "95vw", maxHeight: "90vh", objectFit: "contain", display: "block" });
      if (isVideo) Object.assign(mediaElement, { controls: true, autoplay: true, loop: true, muted: true });
      const container = document.getElementById("fit-to-screen");
      if (container) {
        container.innerHTML = "";
        container.appendChild(mediaElement);
        container.dataset.r34thRestored = postId;
        notice.innerText += "\n[Userscript] Restored deleted media.";
      }
    } catch (err) {
      const notice = document.querySelector(".status-notice");
      if (notice) {
        const errorMsg = document.createElement("div");
        errorMsg.style.cssText = "color:#ff6b6b;margin-top:10px;";
        errorMsg.textContent = "\u26A0\uFE0F Media could not be restored.";
        notice.appendChild(errorMsg);
      }
      console.warn("[Userscript] Could not restore deleted post:", err);
    }
  };

  // src/saved-searches.js
  var STORAGE_KEY = "r34_saved_searches";
  var MAX_SAVED = 50;
  var normalizeSearchUrl = (href) => {
    try {
      const url = new URL(href, typeof location !== "undefined" ? location.href : void 0);
      url.searchParams.delete("pid");
      url.hash = "";
      return url.href;
    } catch {
      return "";
    }
  };
  var parseSavedSearches = (raw) => {
    let value = raw;
    if (typeof raw === "string") {
      try {
        value = JSON.parse(raw);
      } catch {
        return [];
      }
    }
    if (!Array.isArray(value)) return [];
    return value.filter((item) => item && typeof item.url === "string").map((item) => ({
      url: normalizeSearchUrl(item.url),
      tags: typeof item.tags === "string" ? item.tags : "",
      at: Number(item.at) || 0
    })).filter((item) => item.url).slice(-MAX_SAVED);
  };
  var labelForSavedSearch = (entry) => {
    if (!entry || typeof entry.url !== "string") return "";
    try {
      const url = new URL(entry.url);
      const tags = (url.searchParams.get("tags") || "").trim();
      if (tags) return tags;
      if (url.searchParams.get("page") === "favorites") return "Favorites";
      return "All posts";
    } catch {
      return entry.tags || entry.url;
    }
  };
  var currentSearchUrl = () => {
    const route = getRoute();
    if (!(route.page === "post" && route.section === "list")) return "";
    return normalizeSearchUrl(location.href);
  };
  var getSavedSearches = () => parseSavedSearches(safeStorageGet(STORAGE_KEY));
  var notifySavedSearchesChanged = () => {
    try {
      window.dispatchEvent(new CustomEvent("r34th:saved-searches"));
    } catch {
    }
  };
  var isSearchSaved = (url) => {
    const normalized = normalizeSearchUrl(url);
    if (!normalized) return false;
    return getSavedSearches().some((entry) => entry.url === normalized);
  };
  var saveSearch = (url, tags = "") => {
    const normalized = normalizeSearchUrl(url);
    if (!normalized) return false;
    const list = getSavedSearches().filter((entry) => entry.url !== normalized);
    let labelTags = tags;
    if (!labelTags) {
      try {
        labelTags = new URL(normalized).searchParams.get("tags") || "";
      } catch {
      }
    }
    list.push({ url: normalized, tags: labelTags, at: Date.now() });
    while (list.length > MAX_SAVED) list.shift();
    safeStorageSet(STORAGE_KEY, JSON.stringify(list));
    notifySavedSearchesChanged();
    return true;
  };
  var removeSavedSearch = (url) => {
    const normalized = normalizeSearchUrl(url);
    const before = getSavedSearches();
    const after = before.filter((entry) => entry.url !== normalized);
    if (after.length === before.length) return false;
    safeStorageSet(STORAGE_KEY, JSON.stringify(after));
    notifySavedSearchesChanged();
    return true;
  };
  var saveCurrentSearch = () => {
    const url = currentSearchUrl();
    if (!url) return false;
    return saveSearch(url);
  };

  // src/tuning.js
  var TUNING_KEY = "r34_scroll_tuning";
  var TUNING_DEFAULTS = {
    loadDistance: 600,
    // px vor dem Seitenende: nächste Seite laden
    preloadDistance: 2200,
    // px vor dem Seitenende: nächste Seite vorladen
    parkDistance: 4e3,
    // px außerhalb des Fensters: Seite parken (entladen)
    parkEnabled: true,
    // weit entfernte Seiten parken
    pageDividers: true
    // „Page N“-Trenner zwischen den Seiten
  };
  var TUNING_LIMITS = {
    loadDistance: { min: 0, max: 5e3, step: 50 },
    preloadDistance: { min: 0, max: 1e4, step: 50 },
    parkDistance: { min: 0, max: 2e4, step: 50 }
  };
  var clampInt = (value, fallback, { min, max }) => {
    if (value === void 0 || value === null || value === "") return fallback;
    const n = Number(value);
    if (!Number.isFinite(n)) return fallback;
    return Math.min(max, Math.max(min, Math.round(n)));
  };
  var normalizeTuning = (input) => {
    const src = input && typeof input === "object" && !Array.isArray(input) ? input : {};
    const out = { ...TUNING_DEFAULTS };
    Object.keys(TUNING_LIMITS).forEach((key) => {
      out[key] = clampInt(src[key], TUNING_DEFAULTS[key], TUNING_LIMITS[key]);
    });
    ["parkEnabled", "pageDividers"].forEach((key) => {
      if (typeof src[key] === "boolean") out[key] = src[key];
    });
    return out;
  };
  var loadTuning = () => normalizeTuning(readJson(TUNING_KEY, {}));
  var saveTuning = (input) => {
    const next = normalizeTuning(input);
    safeStorageSet(TUNING_KEY, JSON.stringify(next));
    return next;
  };

  // src/version.js
  var VERSION = "5.49";

  // src/fav-core.js
  var DB_NAME = "R34FavDB";
  var STORE_NAME = "favoritesStore";
  var CACHE_VERSION = 4;
  var PageType = {
    FAVORITE_VIEW: "FAVORITE_VIEW",
    POST_LIST: "POST_LIST",
    POST_VIEW: "POST_VIEW",
    UNKNOWN: "UNKNOWN"
  };
  function getPageType(href) {
    const url = typeof href === "string" ? href : (typeof location !== "undefined" && location ? location.href : "") || (typeof window !== "undefined" && window && window.location ? window.location.href : "");
    try {
      const params = new URL(url, "https://rule34.xxx").searchParams;
      const page = params.get("page");
      const section = params.get("s");
      if (page === "favorites" && section === "view") return PageType.FAVORITE_VIEW;
      if (page === "post" && section === "list") return PageType.POST_LIST;
      if (page === "post" && section === "view") return PageType.POST_VIEW;
      return PageType.UNKNOWN;
    } catch {
      if (url.includes("page=favorites") && url.includes("s=view")) return PageType.FAVORITE_VIEW;
      if (url.includes("page=post") && url.includes("s=list")) return PageType.POST_LIST;
      if (url.includes("page=post") && url.includes("s=view")) return PageType.POST_VIEW;
      return PageType.UNKNOWN;
    }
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
    // true, wenn actualFavCount nur aus der Seitenzahl der Favoriten-Seite
    // abgeleitet ist (Profil-Count nicht abrufbar) – dann nie als Baseline speichern.
    favCountEstimated: false,
    scanProgress: null,
    // { loaded, total, startedAt } während eines pagedFetch
    partialScanInfo: null,
    // { loaded, total } eines unterbrochenen Scans (IndexedDB)
    lastScanError: null,
    // letzter Netzwerk-/Seitenfehler für das Cache-Panel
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
    scanAbortController: null,
    failedScanPages: /* @__PURE__ */ new Set(),
    searchButton: null,
    retryButton: null,
    cancelButton: null,
    undoButton: null,
    lastRemoved: null,
    favCountOnLastUpdate: void 0,
    indexedDbImagesPromise: null,
    // ── Feature-State ─────────────────────────────────────────────────────────
    // newSinceLastScan wird von fav-scan.js bei jedem abgeschlossenen Scan aus dem
    // Cache-Vergleich befüllt (Diff-Modus in fav-ui.js).
    showOnlyNew: false,
    newSinceLastScan: /* @__PURE__ */ new Set(),
    // IDs, die beim letzten Scan neu hinzukamen
    baseResults: null,
    // unsortierte Basisliste für "Original"-Sortierung
    autoScanInterval: "off",
    // 'off' | '5min' | '15min' (localStorage: autoScan)
    autoScanTimer: null,
    // setInterval-Handle des Auto-Scans
    newButton: null
    // Diff-Modus-Toggle
  };
  function getIdFromUrl() {
    const url = (typeof window !== "undefined" && window && window.location ? window.location.href : "") || (typeof location !== "undefined" && location ? location.href : "");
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
  function favoritePageCountFromPid(maxPid, perPage = 50) {
    const pid = Number(maxPid);
    if (!Number.isFinite(pid) || pid < 0 || !Number.isFinite(perPage) || perPage < 1) return null;
    const pages = Math.floor(pid / perPage) + 1;
    return Number.isSafeInteger(pages) && pages > 0 ? pages : null;
  }
  function indexOfCachedId(images, id) {
    if (!Array.isArray(images) || id === null || id === void 0) return -1;
    const target = String(id);
    return images.findIndex((img) => String(img?.id ?? getPostIdFromLink(img?.link)) === target);
  }
  function normalizeCacheImages(payload) {
    if (Array.isArray(payload)) return payload.filter((image) => image && image.id);
    if (!payload || typeof payload !== "object" || !Array.isArray(payload.images)) return [];
    const version = Number(payload.version);
    if (Number.isFinite(version) && version > CACHE_VERSION) return [];
    return payload.images.filter((image) => image && image.id);
  }

  // src/fav-storage.js
  var dbPromise = null;
  function openDB() {
    if (dbPromise) return dbPromise;
    const current = new Promise((resolve, reject) => {
      const request2 = indexedDB.open(DB_NAME, 1);
      request2.onupgradeneeded = (e) => {
        const db = e.target.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME);
        }
      };
      request2.onsuccess = () => {
        const db = request2.result;
        db.onversionchange = () => db.close();
        db.onclose = () => {
          if (dbPromise === current) dbPromise = null;
        };
        resolve(db);
      };
      request2.onerror = () => {
        if (dbPromise === current) dbPromise = null;
        reject(request2.error);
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
      const request2 = store.get(key);
      request2.onsuccess = () => resolve(request2.result);
      request2.onerror = () => reject(request2.error);
    });
  }
  async function idbDelete(key) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, "readwrite");
      const store = tx.objectStore(STORE_NAME);
      store.delete(key);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error || new Error("IndexedDB transaction failed"));
      tx.onabort = () => reject(tx.error || new Error("IndexedDB transaction aborted"));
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
  function mapImageForCache(img) {
    if (!img) return null;
    const id = getImageId(img);
    if (!id) return null;
    const src = typeof img.getAttribute === "function" ? img.getAttribute("src") : img.src;
    const page = Number.isFinite(img.__r34Page) ? img.__r34Page : Number.isFinite(img.page) ? img.page : null;
    return { src, link: `index.php?page=post&s=view&id=${id}`, id, score: img.score, page };
  }
  async function saveAllImagesToIndexedDB() {
    const data = state.allImages.map(mapImageForCache).filter(Boolean);
    if (state.appendLoadedSave) {
      data.push(...state.loadedImages.map(mapImageForCache).filter(Boolean));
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
    return data.length;
  }
  var PARTIAL_SCAN_KEY = "scanPartial";
  async function savePartialScan({ totalPages, loadedPages }) {
    const images = state.allImages.map(mapImageForCache).filter(Boolean);
    await idbSet(PARTIAL_SCAN_KEY, {
      userId: state.userId,
      totalPages,
      loadedPages: [...loadedPages],
      updatedAt: Date.now(),
      images
    });
    return images.length;
  }
  async function loadPartialScan() {
    try {
      return await idbGet(PARTIAL_SCAN_KEY);
    } catch (e) {
      console.warn("Teilfortschritt konnte nicht gelesen werden:", e?.message || e);
      return null;
    }
  }
  async function clearPartialScan() {
    try {
      await idbDelete(PARTIAL_SCAN_KEY);
      return true;
    } catch (e) {
      console.warn("Teilfortschritt konnte nicht gel\xF6scht werden:", e?.message || e);
      return false;
    }
  }
  var SNAPSHOT_LS_KEYS = ["removalQueue", "additionalQueue", "fromBack", "prevFavCount", "userId", "borderFavs"];
  var SNAPSHOT_COOKIE_NAMES = ["user_id"];
  function collectStorageSnapshot() {
    const snapshot = {};
    for (const key of SNAPSHOT_LS_KEYS) {
      const value = localStorage.getItem(key);
      if (value !== null) snapshot[key] = value;
    }
    const cookies = document.cookie ? Object.fromEntries(
      document.cookie.split(";").map((c) => c.trim()).filter(Boolean).map((c) => {
        const i = c.indexOf("=");
        return [c.slice(0, i), c.slice(i + 1)];
      })
    ) : {};
    for (const name of SNAPSHOT_COOKIE_NAMES) {
      if (cookies[name] !== void 0) snapshot[name] = cookies[name];
    }
    return snapshot;
  }
  function restoreStorageSnapshot(snapshot) {
    if (!snapshot || typeof snapshot !== "object") return;
    for (const [key, value] of Object.entries(snapshot)) {
      if (key === "user_id") {
        document.cookie = `user_id=${value}; path=/; domain=.rule34.xxx; max-age=31536000; SameSite=Lax`;
      } else if (SNAPSHOT_LS_KEYS.includes(key)) {
        localStorage.setItem(key, String(value));
      }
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

  // src/fav-api.js
  var API_CONFIG = Object.freeze({
    origin: "https://api.rule34.xxx",
    timeoutMs: 15e3,
    maxAttempts: 4,
    maxBackoffMs: 3e4,
    retryBaseMs: 1e3,
    retryJitterMs: 500,
    page: Object.freeze({
      concurrency: 2,
      minIntervalMs: 450,
      timeoutMs: 2e4
    }),
    metadata: Object.freeze({
      concurrency: 1,
      minIntervalMs: 1e3,
      timeoutMs: 1e4,
      maxItemsPerScan: 5
    })
  });
  var RequestError = class extends Error {
    constructor(message, { kind = "network", status = 0, retryAfterMs = 0, cause } = {}) {
      super(message);
      this.name = "RequestError";
      this.kind = kind;
      this.status = status;
      this.retryAfterMs = retryAfterMs;
      if (cause !== void 0) this.cause = cause;
    }
  };
  var AbortError = class extends Error {
    constructor(message = "Request aborted") {
      super(message);
      this.name = "AbortError";
      this.kind = "aborted";
    }
  };
  var RETRYABLE_STATUSES = /* @__PURE__ */ new Set([408, 425, 429, 500, 502, 503, 504]);
  var NO_RETRY_STATUSES = /* @__PURE__ */ new Set([400, 401, 403, 404, 422]);
  var CAPTCHA_MARKER = /Rule34\.xxx CAPTCHA|captcha-box/i;
  var CAPTCHA_COOLDOWN_MS = 3e4;
  var _RateLimiter_instances, acquire_fn, releaseNext_fn, waitForTurn_fn;
  var RateLimiter = class {
    constructor({ concurrency, minIntervalMs }) {
      __privateAdd(this, _RateLimiter_instances);
      if (!Number.isInteger(concurrency) || concurrency < 1) {
        throw new Error("concurrency must be >= 1");
      }
      if (!Number.isFinite(minIntervalMs) || minIntervalMs < 0) {
        throw new Error("minIntervalMs must be >= 0");
      }
      this.concurrency = concurrency;
      this.minIntervalMs = minIntervalMs;
      this.active = 0;
      this.nextStartAt = 0;
      this.queue = [];
    }
    async run(fn, signal) {
      throwIfAborted(signal);
      await __privateMethod(this, _RateLimiter_instances, acquire_fn).call(this, signal);
      try {
        throwIfAborted(signal);
        await __privateMethod(this, _RateLimiter_instances, waitForTurn_fn).call(this, signal);
        return await fn();
      } finally {
        this.active -= 1;
        __privateMethod(this, _RateLimiter_instances, releaseNext_fn).call(this);
      }
    }
    // Sperrt wartende und neue Requests für `ms` – z. B. nach einer
    // Cloudflare-CAPTCHA-Seite, damit nicht alle parallelen Seiten weiterlaufen.
    pauseFor(ms) {
      if (!Number.isFinite(ms) || ms <= 0) return;
      this.nextStartAt = Math.max(this.nextStartAt, Date.now() + ms);
    }
  };
  _RateLimiter_instances = new WeakSet();
  acquire_fn = async function(signal) {
    if (this.active < this.concurrency) {
      this.active += 1;
      return;
    }
    await new Promise((resolve, reject) => {
      const entry = { resolve, reject, signal, onAbort: null };
      if (signal) {
        entry.onAbort = () => {
          const index = this.queue.indexOf(entry);
          if (index !== -1) this.queue.splice(index, 1);
          reject(new AbortError());
        };
        signal.addEventListener("abort", entry.onAbort, { once: true });
      }
      this.queue.push(entry);
    });
  };
  releaseNext_fn = function() {
    while (this.queue.length > 0) {
      const entry = this.queue.shift();
      if (entry.onAbort) entry.signal?.removeEventListener("abort", entry.onAbort);
      if (entry.signal?.aborted) {
        entry.reject(new AbortError());
        continue;
      }
      this.active += 1;
      entry.resolve();
      return;
    }
  };
  waitForTurn_fn = async function(signal) {
    const now = Date.now();
    const startAt = Math.max(now, this.nextStartAt);
    this.nextStartAt = startAt + this.minIntervalMs;
    const waitMs = startAt - now;
    if (waitMs > 0) await sleep2(waitMs, signal);
    throwIfAborted(signal);
  };
  var pageRequestLimiter = new RateLimiter(API_CONFIG.page);
  var metadataRequestLimiter = new RateLimiter(API_CONFIG.metadata);
  function isRetryableStatus(status) {
    return RETRYABLE_STATUSES.has(status);
  }
  function isRetryableError(error) {
    if (isAbortError(error)) return false;
    if (error instanceof TypeError) return true;
    return error instanceof RequestError && (error.kind === "network" || error.kind === "timeout");
  }
  function isAbortError(error) {
    return error instanceof AbortError || error?.name === "AbortError";
  }
  function parseRetryAfter(value, now = Date.now()) {
    if (value === null || value === void 0) return 0;
    const seconds = Number(value);
    if (Number.isFinite(seconds) && seconds >= 0) return Math.round(seconds * 1e3);
    const date = Date.parse(String(value));
    if (Number.isFinite(date)) return Math.max(0, date - now);
    return 0;
  }
  function getRetryDelayMs(attempt, { retryAfterMs = 0, random = Math.random } = {}) {
    const exponential = API_CONFIG.retryBaseMs * 2 ** Math.max(0, attempt - 1);
    const jitter = Math.floor(random() * API_CONFIG.retryJitterMs);
    return Math.max(retryAfterMs, Math.min(API_CONFIG.maxBackoffMs, exponential + jitter));
  }
  function sleep2(ms, signal) {
    if (ms <= 0) {
      throwIfAborted(signal);
      return Promise.resolve();
    }
    return new Promise((resolve, reject) => {
      let timer;
      const onAbort = () => {
        clearTimeout(timer);
        signal?.removeEventListener("abort", onAbort);
        reject(new AbortError());
      };
      timer = setTimeout(() => {
        signal?.removeEventListener("abort", onAbort);
        resolve();
      }, ms);
      if (signal) {
        if (signal.aborted) onAbort();
        else signal.addEventListener("abort", onAbort, { once: true });
      }
    });
  }
  function throwIfAborted(signal) {
    if (signal?.aborted) throw new AbortError();
  }
  function withTimeout(signal, timeoutMs) {
    const controller = new AbortController();
    let timedOut = false;
    let rejectAbort;
    const abortPromise = new Promise((_, reject) => {
      rejectAbort = reject;
    });
    const onAbort = () => {
      controller.abort();
      rejectAbort(new Error("request aborted"));
    };
    const timer = setTimeout(() => {
      timedOut = true;
      onAbort();
    }, timeoutMs);
    if (signal) {
      if (signal.aborted) onAbort();
      else signal.addEventListener("abort", onAbort, { once: true });
    }
    return {
      signal: controller.signal,
      abortPromise,
      get timedOut() {
        return timedOut;
      },
      cleanup() {
        clearTimeout(timer);
        signal?.removeEventListener("abort", onAbort);
      }
    };
  }
  function safeUrlForLog(url) {
    try {
      const parsed = new URL(url);
      for (const key of [...parsed.searchParams.keys()]) {
        if (/key|token|secret|auth/i.test(key)) parsed.searchParams.set(key, "[redacted]");
      }
      return parsed.toString();
    } catch {
      return "[invalid-url]";
    }
  }
  function responseError(response, url) {
    return new RequestError(`HTTP ${response.status} for ${safeUrlForLog(url)}`, {
      kind: response.status >= 400 && response.status < 500 ? "http" : "server",
      status: response.status,
      retryAfterMs: parseRetryAfter(response.headers?.get?.("Retry-After"))
    });
  }
  async function request(url, {
    method = "GET",
    headers = {},
    body,
    signal,
    timeoutMs = API_CONFIG.timeoutMs,
    limiter,
    maxAttempts = API_CONFIG.maxAttempts,
    responseType = "text",
    retryDelay = getRetryDelayMs
  } = {}) {
    const options = { method, headers, body, signal, timeoutMs, maxAttempts, responseType, retryDelay };
    if (limiter) return limiter.run(() => requestWithoutLimiter(url, options), signal);
    return requestWithoutLimiter(url, options);
  }
  async function requestWithoutLimiter(url, options) {
    const {
      method,
      headers,
      body,
      signal,
      timeoutMs,
      maxAttempts,
      responseType,
      retryDelay
    } = options;
    let lastError;
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      throwIfAborted(signal);
      lastError = null;
      const timeout = withTimeout(signal, timeoutMs);
      try {
        let response;
        try {
          const fetchPromise = fetch(url, {
            method,
            headers,
            body,
            signal: timeout.signal
          });
          response = await Promise.race([fetchPromise, timeout.abortPromise]);
        } catch (error) {
          if (signal?.aborted) throw new AbortError();
          if (isAbortError(error) && !timeout.timedOut) throw new AbortError();
          lastError = timeout.timedOut ? new RequestError(`Request timeout for ${safeUrlForLog(url)}`, { kind: "timeout", cause: error }) : new RequestError(`Network error for ${safeUrlForLog(url)}`, { kind: "network", cause: error });
        }
        if (lastError) {
          if (attempt >= maxAttempts || !isRetryableError(lastError)) throw lastError;
          await sleep2(retryDelay(attempt, { retryAfterMs: lastError.retryAfterMs }), signal);
          continue;
        }
        if (!response.ok) {
          const error = responseError(response, url);
          if (NO_RETRY_STATUSES.has(response.status) || !isRetryableStatus(response.status) || attempt >= maxAttempts) {
            throw error;
          }
          lastError = error;
          await sleep2(retryDelay(attempt, { retryAfterMs: error.retryAfterMs }), signal);
          continue;
        }
        try {
          const bodyPromise = responseType === "json" ? response.json() : responseType === "blob" ? response.blob() : response.text();
          return await Promise.race([bodyPromise, timeout.abortPromise]);
        } catch (error) {
          if (signal?.aborted) throw new AbortError();
          if (isAbortError(error) && !timeout.timedOut) throw new AbortError();
          if (timeout.timedOut) {
            throw new RequestError(`Request timeout for ${safeUrlForLog(url)}`, {
              kind: "timeout",
              cause: error
            });
          }
          throw new RequestError(`Invalid response body for ${safeUrlForLog(url)}`, {
            kind: "parse",
            cause: error
          });
        }
      } catch (error) {
        if (error instanceof AbortError || error?.name === "AbortError") throw error;
        if (error instanceof RequestError && (error.kind === "http" || error.kind === "parse")) throw error;
        lastError = error;
        if (attempt >= maxAttempts || !isRetryableError(error)) throw error;
        await sleep2(retryDelay(attempt), signal);
      } finally {
        timeout.cleanup();
      }
    }
    throw lastError ?? new RequestError(`Request failed for ${safeUrlForLog(url)}`);
  }
  var FAV_COUNT_TTL_MS = 5e3;
  var favCountCache = { uid: null, value: null, at: 0 };
  var favCountInFlight = /* @__PURE__ */ new Map();
  function getFavoritesCount(uid, options = {}) {
    const { force = false, ...requestOptions } = options;
    const key = String(uid);
    const now = Date.now();
    if (!force && favCountCache.uid === key && now - favCountCache.at < FAV_COUNT_TTL_MS) {
      return Promise.resolve(favCountCache.value);
    }
    if (!favCountInFlight.has(key)) {
      const requestPromise = request(
        `https://rule34.xxx/index.php?page=account&s=profile&id=${encodeURIComponent(key)}`,
        { ...requestOptions, limiter: requestOptions.limiter ?? pageRequestLimiter, responseType: "text" }
      ).then((html) => {
        const doc = new DOMParser().parseFromString(html, "text/html");
        const favLink = Array.from(doc.querySelectorAll("a")).find((a) => a.href.includes("page=favorites&s=view"));
        if (!favLink || favLink.textContent === null) {
          throw new RequestError("Favorites link not found", { kind: "parse" });
        }
        const count = parseFavoriteCount(favLink.textContent);
        favCountCache = { uid: key, value: count, at: Date.now() };
        return count;
      }).catch((error) => {
        if (isAbortError(error)) throw error;
        favCountCache = { uid: key, value: null, at: Date.now() };
        console.error("Error fetching favorites count:", error.message);
        return null;
      }).finally(() => favCountInFlight.delete(key));
      favCountInFlight.set(key, requestPromise);
    }
    return favCountInFlight.get(key);
  }
  async function addFavorite(id, options = {}) {
    try {
      const text = await request(
        `https://rule34.xxx/public/addfav.php?id=${encodeURIComponent(id)}`,
        { ...options, limiter: options.limiter ?? pageRequestLimiter, responseType: "text" }
      );
      return Number.parseInt(text, 10) === 3;
    } catch (error) {
      if (!isAbortError(error)) console.error("Add favorite failed:", error.message);
      return false;
    }
  }
  async function removeFavorite(id, options = {}) {
    try {
      await request(
        `https://rule34.xxx/index.php?page=favorites&s=delete&id=${encodeURIComponent(id)}&return`,
        { ...options, limiter: options.limiter ?? pageRequestLimiter, responseType: "text" }
      );
      return true;
    } catch (error) {
      if (!isAbortError(error)) console.error("Remove favorite failed:", error.message);
      throw error;
    }
  }
  async function fetchFavoritesPage(page, options = {}) {
    const url = `https://rule34.xxx/index.php?page=favorites&s=view&id=${encodeURIComponent(state.userId)}&pid=${page * 50}`;
    try {
      const html = await request(url, {
        ...options,
        limiter: options.limiter ?? pageRequestLimiter,
        responseType: "text",
        timeoutMs: options.timeoutMs ?? API_CONFIG.page.timeoutMs
      });
      if (CAPTCHA_MARKER.test(html)) {
        pageRequestLimiter.pauseFor(CAPTCHA_COOLDOWN_MS);
        throw new RequestError(`CAPTCHA on page ${page}`, { kind: "challenge", status: 200 });
      }
      const doc = new DOMParser().parseFromString(html, "text/html");
      if (!doc.querySelector(".thumb img[src]")) {
        throw new RequestError("Favorites page contains no thumbnails", { kind: "parse" });
      }
      return doc;
    } catch (error) {
      if (isAbortError(error)) throw error;
      state.lastScanError = `page ${page}: ${error.message}`;
      console.error(`Page ${page}: failed after retries.`, error.message);
      return null;
    }
  }
  function buildOfficialPostUrl(id, {
    origin = API_CONFIG.origin,
    userId = "",
    apiKey = ""
  } = {}) {
    if (!userId || !apiKey) return null;
    const params = new URLSearchParams({
      page: "dapi",
      s: "post",
      q: "index",
      json: "1",
      id: String(id),
      user_id: userId,
      api_key: apiKey
    });
    return `${origin}/index.php?${params.toString()}`;
  }
  function pickPostMetadata(payload, id) {
    const post = Array.isArray(payload) ? payload[0] : Array.isArray(payload?.post) ? payload.post[0] : payload?.post ?? (Array.isArray(payload?.posts) ? payload.posts[0] : payload?.posts);
    if (!post || String(post.id) !== String(id)) return null;
    const score = Number(post.score);
    return { id: String(post.id), score: Number.isFinite(score) ? score : null };
  }
  function selectEnrichmentCandidates(posts, maxItems) {
    if (!Array.isArray(posts)) return [];
    const limit = Number.isFinite(maxItems) && maxItems > 0 ? maxItems : 0;
    return posts.filter((post) => post && (post.score === null || post.score === void 0)).filter((post, index, list) => list.findIndex((other) => String(other.id) === String(post.id)) === index).slice(0, limit);
  }
  async function fetchPostMetadata(id, options = {}) {
    const credentials = options.credentials || await getStoredCredentials();
    const url = buildOfficialPostUrl(id, {
      origin: API_CONFIG.origin,
      userId: credentials.userId,
      apiKey: credentials.apiKey
    });
    if (!url) return null;
    const payload = await request(url, {
      ...options,
      limiter: options.limiter ?? metadataRequestLimiter,
      responseType: "json",
      timeoutMs: options.timeoutMs ?? API_CONFIG.metadata.timeoutMs
    });
    return pickPostMetadata(payload, id);
  }
  async function enrichPostMetadata(posts, options = {}) {
    if (!Array.isArray(posts) || posts.length === 0) return posts;
    const credentials = options.credentials || await getStoredCredentials();
    if (!credentials.apiKey || !credentials.userId) return posts;
    const candidates = selectEnrichmentCandidates(
      posts,
      options.maxItems ?? API_CONFIG.metadata.maxItemsPerScan
    );
    for (const post of candidates) {
      try {
        const metadata = await fetchPostMetadata(post.id, { ...options, credentials });
        if (metadata?.score !== null && metadata?.score !== void 0) {
          post.score = metadata.score;
        }
      } catch (error) {
        if (isAbortError(error)) throw error;
        console.warn(`Metadata enrichment failed for post ${post.id}: ${error.message}`);
        if (error.status !== 404) break;
      }
    }
    return posts;
  }

  // src/fav-drive.js
  var DRIVE_SCOPE = "https://www.googleapis.com/auth/drive.file";
  var DRIVE_CLIENT_ID_KEY = "driveClientId";
  var UPLOAD_CHUNK_BYTES = 4 * 1024 * 1024;
  var MULTIPART_UPLOAD_LIMIT_BYTES = 4.5 * 1024 * 1024;
  var DRIVE_API_BASE = "https://www.googleapis.com/drive/v3/files";
  var DRIVE_UPLOAD_BASE = "https://www.googleapis.com/upload/drive/v3/files";
  var GIS_SRC = "https://accounts.google.com/gsi/client";
  var EXPORT_NAME_PREFIX = "r34-favorites-";
  var LIST_PAGE_SIZE = 1e3;
  var MAX_LIST_PAGES = 5;
  var TOKEN_SAFETY_MS = 6e4;
  var GIS_LOAD_TIMEOUT_MS = 15e3;
  var TOKEN_WATCHDOG_MS = 9e4;
  var REQUEST_TIMEOUT_MS = 6e4;
  var UPLOAD_TIMEOUT_MS = 12e4;
  var MAX_UPLOAD_RETRIES = 3;
  var DriveError = class extends Error {
    constructor(message, kind = "drive", status = 0) {
      super(message);
      this.name = "DriveError";
      this.kind = kind;
      this.status = status;
    }
  };
  var driveToken = "";
  var driveTokenExpiresAt = 0;
  var pendingTokenRequest = null;
  var gisLoadPromise = null;
  function isDriveTokenValid() {
    return Boolean(driveToken) && Date.now() < driveTokenExpiresAt;
  }
  function resetDriveToken() {
    driveToken = "";
    driveTokenExpiresAt = 0;
  }
  function normalizeClientId(value) {
    const trimmed = String(value ?? "").trim().replace(/^['"]|['"]$/g, "").trim();
    return /^[A-Za-z0-9._-]+\.apps\.googleusercontent\.com$/.test(trimmed) ? trimmed : "";
  }
  function loadDriveClientId() {
    try {
      return normalizeClientId(localStorage.getItem(DRIVE_CLIENT_ID_KEY));
    } catch {
      return "";
    }
  }
  function saveDriveClientId(value) {
    const normalized = normalizeClientId(value);
    try {
      if (normalized) {
        localStorage.setItem(DRIVE_CLIENT_ID_KEY, normalized);
        return normalized;
      }
      if (!String(value ?? "").trim()) {
        localStorage.removeItem(DRIVE_CLIENT_ID_KEY);
        return "";
      }
      return loadDriveClientId();
    } catch {
      return "";
    }
  }
  function escapeDriveQueryValue(value) {
    return String(value ?? "").replace(/\\/g, "\\\\").replace(/'/g, "\\'");
  }
  function clampPageSize(value) {
    const size = Math.floor(Number(value));
    if (!Number.isSafeInteger(size) || size < 1) return LIST_PAGE_SIZE;
    return Math.min(size, 1e3);
  }
  function buildDriveListUrl({ name = "", nameContains = "", pageSize = LIST_PAGE_SIZE, pageToken = "" } = {}) {
    const conditions = ["trashed = false"];
    if (name) {
      conditions.push(`name = '${escapeDriveQueryValue(name)}'`);
    } else if (nameContains) {
      conditions.push(`name contains '${escapeDriveQueryValue(nameContains)}'`);
    }
    const params = new URLSearchParams();
    params.set("q", conditions.join(" and "));
    params.set("fields", "files(id,name,modifiedTime,size),nextPageToken");
    params.set("orderBy", "modifiedTime desc");
    params.set("pageSize", String(clampPageSize(pageSize)));
    if (pageToken) params.set("pageToken", String(pageToken));
    return `${DRIVE_API_BASE}?${params.toString()}`;
  }
  function buildDriveDownloadUrl(fileId) {
    if (!fileId) throw new DriveError("Download ohne Datei-ID.", "config");
    return `${DRIVE_API_BASE}/${encodeURIComponent(String(fileId))}?alt=media`;
  }
  function buildDriveUploadUrl({ fileId = "", uploadType = "multipart" } = {}) {
    if (!["multipart", "resumable", "media"].includes(uploadType)) {
      throw new DriveError(`Unbekannter Upload-Typ: ${uploadType}`, "config");
    }
    const base = fileId ? `${DRIVE_UPLOAD_BASE}/${encodeURIComponent(String(fileId))}` : DRIVE_UPLOAD_BASE;
    const params = new URLSearchParams({
      uploadType,
      fields: "id,name,size,modifiedTime"
    });
    return `${base}?${params.toString()}`;
  }
  function buildMultipartBody({ metadata, json, boundary } = {}) {
    const safeBoundary = String(boundary ?? "").trim();
    if (!safeBoundary) throw new DriveError("Multipart-Upload ohne Boundary.", "config");
    const meta = typeof metadata === "string" ? metadata : JSON.stringify(metadata ?? {});
    const payload = typeof json === "string" ? json : JSON.stringify(json ?? {});
    const delimiter = `--${safeBoundary}`;
    const body = [
      delimiter,
      "Content-Type: application/json; charset=UTF-8",
      "",
      meta,
      delimiter,
      "Content-Type: application/json; charset=UTF-8",
      "",
      payload,
      `${delimiter}--`,
      ""
    ].join("\r\n");
    return { body, contentType: `multipart/related; boundary=${safeBoundary}` };
  }
  function buildExportFileName(userId, date = /* @__PURE__ */ new Date()) {
    const safeUser = String(userId ?? "").replace(/[^A-Za-z0-9_-]/g, "") || "export";
    let day;
    if (date instanceof Date && !Number.isNaN(date.getTime())) {
      day = date.toISOString().slice(0, 10);
    } else {
      const raw = String(date ?? "");
      day = /^\d{4}-\d{2}-\d{2}$/.test(raw) ? raw : (/* @__PURE__ */ new Date()).toISOString().slice(0, 10);
    }
    return `${EXPORT_NAME_PREFIX}${safeUser}-${day}.json`;
  }
  function normalizeExportName(name) {
    const base = String(name ?? "").trim().replace(/[\\/:*?"<>|]/g, "-").replace(/\s+/g, " ");
    if (!base) return "";
    const withSuffix = /\.json$/i.test(base) ? base : `${base}.json`;
    return withSuffix.slice(0, 240);
  }
  function chunkRanges(total, size = UPLOAD_CHUNK_BYTES) {
    const count = Math.floor(Number(total));
    const step = Math.floor(Number(size));
    if (!Number.isSafeInteger(count) || !Number.isSafeInteger(step) || count <= 0 || step <= 0) return [];
    const ranges = [];
    for (let start = 0; start < count; start += step) {
      ranges.push({ start, end: Math.min(start + step, count) });
    }
    return ranges;
  }
  function resumeOffsetFromRange(rangeHeader, fallback = 0) {
    const match = String(rangeHeader ?? "").match(/bytes=(\d+)-(\d+)/);
    if (!match) return fallback;
    const end = Number(match[2]);
    return Number.isSafeInteger(end) && end >= 0 ? end + 1 : fallback;
  }
  function getGoogleOAuth2() {
    const pageWindow = typeof unsafeWindow !== "undefined" ? unsafeWindow : null;
    const fromPage = pageWindow?.google?.accounts?.oauth2;
    if (fromPage) return fromPage;
    const localWindow = typeof window !== "undefined" ? window : null;
    return localWindow?.google?.accounts?.oauth2 || null;
  }
  function tokenErrorMessage(type) {
    switch (String(type || "")) {
      case "popup_closed":
        return "Das Google-Fenster wurde geschlossen, bevor die Anmeldung fertig war.";
      case "popup_failed_to_open":
        return "Das Google-Anmeldefenster konnte nicht ge\xF6ffnet werden \u2013 blockiert eine Popup-Sperre oder eine COOP-Regel der Seite?";
      case "access_denied":
        return "Der Zugriff auf Google Drive wurde nicht erlaubt.";
      case "interaction_required":
      case "immediate_failed":
        return "Google verlangt eine erneute Best\xE4tigung \u2013 bitte den Dialog noch einmal \xF6ffnen und den Zugriff erlauben.";
      case "invalid_client":
        return "Die gespeicherte Google-Client-ID wird nicht akzeptiert.";
      case "origin_mismatch":
        return "Die Client-ID passt nicht zu dieser Seite: Trage https://rule34.xxx als autorisierte JavaScript-Quelle ein.";
      default:
        return `Google-Anmeldung fehlgeschlagen (${type || "unbekannter Fehler"}).`;
    }
  }
  function loadGoogleIdentity() {
    const existing = getGoogleOAuth2();
    if (existing) return Promise.resolve(existing);
    if (gisLoadPromise) return gisLoadPromise;
    gisLoadPromise = new Promise((resolve, reject) => {
      const fail = (message) => {
        gisLoadPromise = null;
        reject(new DriveError(message, "csp"));
      };
      const timer = setTimeout(
        () => fail("Das Google-Script wurde nicht innerhalb von 15 s geladen \u2013 blockiert eine CSP-Regel accounts.google.com?"),
        GIS_LOAD_TIMEOUT_MS
      );
      const script = document.createElement("script");
      script.src = GIS_SRC;
      script.async = true;
      script.defer = true;
      script.onload = () => {
        clearTimeout(timer);
        const oauth2 = getGoogleOAuth2();
        if (oauth2) {
          resolve(oauth2);
          return;
        }
        fail("Das Google-Script wurde geladen, stellt aber keine Anmeldung bereit \u2013 blockiert eine CSP-/Erweiterungs-Regel die Ausf\xFChrung?");
      };
      script.onerror = () => {
        clearTimeout(timer);
        script.remove?.();
        fail("Das Google-Script konnte nicht geladen werden \u2013 blockiert eine CSP-, Adblock- oder Netzwerk-Regel accounts.google.com?");
      };
      (document.head || document.documentElement).appendChild(script);
    });
    return gisLoadPromise;
  }
  function preloadGoogleIdentity() {
    if (!loadDriveClientId()) return;
    loadGoogleIdentity().catch(() => {
    });
  }
  function requestDriveToken({ force = false } = {}) {
    if (!force && isDriveTokenValid()) return Promise.resolve(driveToken);
    if (pendingTokenRequest) return pendingTokenRequest;
    const clientId = loadDriveClientId();
    if (!clientId) {
      return Promise.reject(new DriveError(
        "Keine Google-Client-ID gespeichert \u2013 bitte im Dialog unter \u201EGoogle Drive einrichten\u201C eintragen.",
        "config"
      ));
    }
    pendingTokenRequest = new Promise((resolve, reject) => {
      let settled = false;
      const watchdog = setTimeout(() => {
        finish(() => {
          resetDriveToken();
          reject(new DriveError(
            "Google hat nicht geantwortet (90 s). Blockiert eine COOP-/CSP-Regel der Seite das Anmeldefenster?",
            "popup"
          ));
        });
      }, TOKEN_WATCHDOG_MS);
      function finish(callback) {
        if (settled) return;
        settled = true;
        clearTimeout(watchdog);
        callback();
      }
      const failWithType = (type) => finish(() => {
        resetDriveToken();
        reject(new DriveError(tokenErrorMessage(type), "auth"));
      });
      let consentRetried = false;
      loadGoogleIdentity().then((oauth2) => {
        if (settled) return;
        try {
          const client = oauth2.initTokenClient({
            client_id: clientId,
            scope: DRIVE_SCOPE,
            // Erlaubt das stille Mitnehmen bereits erteilter Scopes (Default).
            include_granted_scopes: true,
            // GIS würde sonst bei JEDEM Token `select_account` zeigen. Der leere
            // Prompt fragt nur beim ersten Mal und danach still nach einem Token.
            prompt: "",
            callback: (response) => finish(() => {
              const token = String(response?.access_token || "");
              if (!token) {
                reject(new DriveError("Google hat kein Zugriffstoken geliefert.", "auth"));
                return;
              }
              const granted = String(response?.scope || "").split(/\s+/).filter(Boolean);
              if (!granted.includes(DRIVE_SCOPE)) {
                resetDriveToken();
                reject(new DriveError(
                  "Google hat den Drive-Zugriff (Scope drive.file) nicht erteilt. Bitte den Zugriff im Dialog erlauben.",
                  "scope"
                ));
                return;
              }
              const expiresIn = Number(response?.expires_in);
              driveToken = token;
              driveTokenExpiresAt = Date.now() + Math.max(0, (Number.isFinite(expiresIn) ? expiresIn : 3600) * 1e3 - TOKEN_SAFETY_MS);
              resolve(token);
            }),
            error_callback: (error) => {
              const type = error?.type || error?.message || "unknown";
              if (!consentRetried && (type === "interaction_required" || type === "immediate_failed")) {
                consentRetried = true;
                try {
                  client.requestAccessToken({ prompt: "consent" });
                  return;
                } catch {
                }
              }
              failWithType(type);
            }
          });
          client.requestAccessToken();
        } catch (error) {
          finish(() => reject(new DriveError(
            `Google-Anmeldung konnte nicht gestartet werden: ${error?.message || error}`,
            "auth"
          )));
        }
      }).catch((error) => finish(() => reject(error)));
    }).finally(() => {
      pendingTokenRequest = null;
    });
    return pendingTokenRequest;
  }
  function sleep3(ms) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }
  function readHeader(response, name) {
    const headers = response?.headers;
    if (!headers || typeof headers.get !== "function") return null;
    return headers.get(name) ?? headers.get(String(name).toLowerCase()) ?? null;
  }
  function isDriveNetworkError(error) {
    return error instanceof DriveError && (error.kind === "network" || error.kind === "timeout");
  }
  function isRetryableDriveStatus(status) {
    return status === 429 || status >= 500;
  }
  async function driveErrorFromResponse(response, context = "Google-Drive-Anfrage") {
    const status = Number(response?.status) || 0;
    let detail = "";
    try {
      const raw = await response?.text?.();
      if (raw) {
        try {
          const parsed = JSON.parse(raw);
          detail = String(parsed?.error?.message || parsed?.error_description || "").slice(0, 200);
        } catch {
        }
      }
    } catch {
    }
    const hints = {
      400: "Die Anfrage wurde von Google abgelehnt.",
      401: "Die Google-Anmeldung ist abgelaufen oder ung\xFCltig.",
      403: "Zugriff verweigert. Ist die Drive API im Google-Cloud-Projekt aktiviert und der Scope drive.file erlaubt?",
      404: "Die Datei wurde nicht gefunden (evtl. gel\xF6scht).",
      429: "Google Drive drosselt die Anfragen (Rate-Limit)."
    };
    const hint = hints[status] || (status >= 500 ? "Google Drive ist gerade nicht erreichbar." : "Unerwartete Antwort von Google Drive.");
    const suffix = detail ? ` \u2013 ${detail}` : "";
    return new DriveError(`${context} fehlgeschlagen (HTTP ${status}): ${hint}${suffix}`, "http", status);
  }
  async function driveFetchRaw(url, {
    method = "GET",
    headers = {},
    body,
    timeoutMs = REQUEST_TIMEOUT_MS,
    signal
  } = {}) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const forwardAbort = () => controller.abort();
    if (signal) {
      if (signal.aborted) controller.abort();
      else signal.addEventListener("abort", forwardAbort, { once: true });
    }
    try {
      return await fetch(url, {
        method,
        headers,
        body,
        // Keine rule34- oder Google-Cookies mitsenden – nur das Bearer-Token.
        mode: "cors",
        credentials: "omit",
        cache: "no-store",
        signal: controller.signal
      });
    } catch (error) {
      if (controller.signal.aborted) {
        throw new DriveError(
          `Google Drive hat nicht innerhalb von ${Math.round(timeoutMs / 1e3)} s geantwortet.`,
          "timeout"
        );
      }
      throw new DriveError(
        `Google Drive ist nicht erreichbar (Netzwerk, CORS oder Offline): ${error?.message || error}`,
        "network"
      );
    } finally {
      clearTimeout(timer);
      if (signal) signal.removeEventListener("abort", forwardAbort);
    }
  }
  async function ensureDriveToken() {
    return isDriveTokenValid() ? driveToken : requestDriveToken();
  }
  async function driveRequest(url, {
    method = "GET",
    headers = {},
    body,
    retryable = false,
    retries = 2,
    context = "Google-Drive-Anfrage",
    timeoutMs = REQUEST_TIMEOUT_MS
  } = {}) {
    let authRetried = false;
    let attempt = 0;
    while (attempt <= retries) {
      const token = await ensureDriveToken();
      let response;
      try {
        response = await driveFetchRaw(url, {
          method,
          headers: { ...headers, Authorization: `Bearer ${token}` },
          body,
          timeoutMs
        });
      } catch (error) {
        if (!isDriveNetworkError(error) || !retryable || attempt >= retries) throw error;
        attempt += 1;
        await sleep3(500 * attempt);
        continue;
      }
      if (response.status === 401 && !authRetried) {
        authRetried = true;
        resetDriveToken();
        continue;
      }
      if (response.status === 308 || response.ok) return response;
      if (retryable && isRetryableDriveStatus(response.status) && attempt < retries) {
        attempt += 1;
        await sleep3(500 * attempt);
        continue;
      }
      throw await driveErrorFromResponse(response, context);
    }
    throw new DriveError(`${context} fehlgeschlagen: keine Antwort von Google Drive.`, "network");
  }
  async function findDriveExportByName(name) {
    const response = await driveRequest(buildDriveListUrl({ name, pageSize: 10 }), {
      retryable: true,
      context: "Vorhandenen Export suchen"
    });
    const data = await response.json().catch(() => null);
    const files = Array.isArray(data?.files) ? data.files : [];
    return files.length ? files[0] : null;
  }
  async function listDriveExports() {
    const files = [];
    const seenIds = /* @__PURE__ */ new Set();
    const seenTokens = /* @__PURE__ */ new Set();
    let pageToken = "";
    for (let page = 0; page < MAX_LIST_PAGES; page += 1) {
      const response = await driveRequest(buildDriveListUrl({
        nameContains: EXPORT_NAME_PREFIX,
        pageSize: LIST_PAGE_SIZE,
        pageToken
      }), {
        retryable: true,
        context: "Exporte auflisten"
      });
      const data = await response.json().catch(() => null);
      if (!data || !Array.isArray(data.files)) {
        throw new DriveError("Google Drive hat eine unerwartete Dateiliste geliefert.", "format");
      }
      for (const file of data.files) {
        if (!file?.id || seenIds.has(String(file.id))) continue;
        seenIds.add(String(file.id));
        const size = Number(file.size);
        files.push({
          id: String(file.id),
          name: String(file.name || ""),
          modifiedTime: file.modifiedTime || null,
          size: Number.isFinite(size) ? size : null
        });
      }
      const next = data.nextPageToken ? String(data.nextPageToken) : "";
      if (!next || seenTokens.has(next)) break;
      seenTokens.add(next);
      pageToken = next;
    }
    return files;
  }
  async function downloadDriveExport(fileId) {
    const response = await driveRequest(buildDriveDownloadUrl(fileId), {
      retryable: true,
      context: "Export herunterladen"
    });
    let raw;
    try {
      raw = await response.text();
    } catch (error) {
      throw new DriveError(`Der Download brach ab: ${error?.message || error}`, "network");
    }
    try {
      return JSON.parse(raw);
    } catch {
      throw new DriveError("Die Datei in Google Drive ist kein g\xFCltiges JSON. Wurde sie au\xDFerhalb des Scripts ver\xE4ndert?", "format");
    }
  }
  async function readUploadedFile(response, expectedName = "") {
    let data = null;
    try {
      data = await response.json();
    } catch {
    }
    if (!data || !data.id) {
      throw new DriveError(
        "Google Drive hat den Upload nicht best\xE4tigt (keine Datei-ID in der Antwort) \u2013 die Datei ist m\xF6glicherweise unvollst\xE4ndig.",
        "upload"
      );
    }
    const size = Number(data.size);
    return {
      id: String(data.id),
      name: String(data.name || expectedName || ""),
      size: Number.isFinite(size) ? size : null
    };
  }
  async function createDriveFile(name, text) {
    const boundary = `r34fav_${Date.now().toString(36)}_${Math.random().toString(36).slice(2)}`;
    const { body, contentType } = buildMultipartBody({
      metadata: { name, mimeType: "application/json" },
      json: text,
      boundary
    });
    const response = await driveRequest(buildDriveUploadUrl({ uploadType: "multipart" }), {
      method: "POST",
      headers: { "Content-Type": contentType },
      body,
      context: "Export hochladen"
    });
    return readUploadedFile(response, name);
  }
  async function replaceDriveFileContent(fileId, text) {
    const response = await driveRequest(buildDriveUploadUrl({ fileId, uploadType: "media" }), {
      method: "PATCH",
      headers: { "Content-Type": "application/json; charset=UTF-8" },
      body: text,
      context: "Export aktualisieren"
    });
    return readUploadedFile(response, "");
  }
  async function putUploadChunk(sessionUrl, contentRange, body) {
    let authRetried = false;
    for (; ; ) {
      const token = await ensureDriveToken();
      const response = await driveFetchRaw(sessionUrl, {
        method: "PUT",
        headers: {
          "Content-Range": contentRange,
          Authorization: `Bearer ${token}`
        },
        body,
        timeoutMs: UPLOAD_TIMEOUT_MS
      });
      if (response.status === 401 && !authRetried) {
        authRetried = true;
        resetDriveToken();
        continue;
      }
      return response;
    }
  }
  async function queryUploadOffset(sessionUrl, total) {
    const response = await putUploadChunk(sessionUrl, `bytes */${total}`, void 0);
    if (response.status === 308) {
      const offset = resumeOffsetFromRange(readHeader(response, "Range"), 0);
      return { complete: false, offset: Number.isFinite(offset) ? offset : 0 };
    }
    if (response.ok) return { complete: true, response };
    if (response.status === 404) {
      throw new DriveError("Die Upload-Session ist abgelaufen \u2013 bitte den Export erneut starten.", "upload");
    }
    throw await driveErrorFromResponse(response, "Upload-Status pr\xFCfen");
  }
  async function uploadDriveExportResumable(text, { name, fileId = "", onProgress } = {}) {
    const bytes = new TextEncoder().encode(text);
    const total = bytes.length;
    const response = await driveRequest(buildDriveUploadUrl({ fileId, uploadType: "resumable" }), {
      method: fileId ? "PATCH" : "POST",
      headers: {
        "Content-Type": "application/json; charset=UTF-8",
        "X-Upload-Content-Type": "application/json",
        "X-Upload-Content-Length": String(total)
      },
      body: JSON.stringify({ name, mimeType: "application/json" }),
      // Die Session allein legt noch keine Datei an; ein erneutes Init ist
      // gefahrlos, ein erneuter Multipart-Upload wäre es nicht.
      retryable: true,
      context: "Upload-Session starten"
    });
    const sessionUrl = readHeader(response, "Location");
    if (!sessionUrl) {
      throw new DriveError(
        "Google Drive hat keine Upload-URL geliefert (Location-Header fehlt \u2013 evtl. von CORS verdeckt). Bitte den Export erneut starten.",
        "upload"
      );
    }
    const chunks = chunkRanges(total, UPLOAD_CHUNK_BYTES);
    let offset = 0;
    let cursor = 0;
    let failures = 0;
    onProgress?.({ loaded: 0, total });
    while (offset < total) {
      while (cursor < chunks.length && chunks[cursor].end <= offset) cursor += 1;
      if (cursor >= chunks.length) break;
      const chunk = chunks[cursor];
      const start = Math.max(offset, chunk.start);
      const end = chunk.end;
      const contentRange = `bytes ${start}-${end - 1}/${total}`;
      let chunkResponse;
      try {
        chunkResponse = await putUploadChunk(sessionUrl, contentRange, bytes.subarray(start, end));
      } catch (error) {
        if (!isDriveNetworkError(error) || failures >= MAX_UPLOAD_RETRIES) throw error;
        failures += 1;
        let status;
        try {
          status = await queryUploadOffset(sessionUrl, total);
        } catch (statusError) {
          if (!isDriveNetworkError(statusError) || failures >= MAX_UPLOAD_RETRIES) throw statusError;
          failures += 1;
          await sleep3(500 * failures);
          continue;
        }
        if (status.complete) return readUploadedFile(status.response, name);
        if (status.offset < offset) cursor = 0;
        offset = status.offset;
        continue;
      }
      if (chunkResponse.ok) {
        onProgress?.({ loaded: total, total });
        return readUploadedFile(chunkResponse, name);
      }
      if (chunkResponse.status === 308) {
        const rangeHeader = readHeader(chunkResponse, "Range");
        let next;
        if (rangeHeader) {
          next = resumeOffsetFromRange(rangeHeader, end);
        } else {
          const status = await queryUploadOffset(sessionUrl, total);
          if (status.complete) {
            onProgress?.({ loaded: total, total });
            return readUploadedFile(status.response, name);
          }
          next = status.offset;
          if (next < offset) cursor = 0;
        }
        if (!Number.isFinite(next) || next <= start) {
          throw new DriveError("Google Drive hat beim Upload keinen Fortschritt best\xE4tigt \u2013 bitte erneut exportieren.", "upload");
        }
        offset = next;
        failures = 0;
        onProgress?.({ loaded: Math.min(offset, total), total });
        continue;
      }
      if ((chunkResponse.status === 429 || chunkResponse.status >= 500) && failures < MAX_UPLOAD_RETRIES) {
        failures += 1;
        await sleep3(500 * failures);
        let status;
        try {
          status = await queryUploadOffset(sessionUrl, total);
        } catch (statusError) {
          if (!isDriveNetworkError(statusError) || failures >= MAX_UPLOAD_RETRIES) throw statusError;
          failures += 1;
          continue;
        }
        if (status.complete) return readUploadedFile(status.response, name);
        if (status.offset < offset) cursor = 0;
        offset = status.offset;
        continue;
      }
      if (chunkResponse.status === 404) {
        throw new DriveError("Die Upload-Session ist abgelaufen \u2013 bitte den Export erneut starten.", "upload");
      }
      throw await driveErrorFromResponse(chunkResponse, "Export hochladen");
    }
    throw new DriveError(
      "Der Upload wurde von Google Drive nicht als abgeschlossen best\xE4tigt \u2013 die Datei ist m\xF6glicherweise unvollst\xE4ndig. Bitte erneut exportieren.",
      "upload"
    );
  }
  async function uploadDriveExport(json, { name, onProgress } = {}) {
    const text = typeof json === "string" ? json : JSON.stringify(json);
    if (!text) throw new DriveError("Leerer Export \u2013 nichts hochzuladen.", "config");
    const fileName = normalizeExportName(name) || buildExportFileName("export");
    const total = new TextEncoder().encode(text).length;
    let existing = null;
    try {
      existing = await findDriveExportByName(fileName);
    } catch (error) {
      console.warn("Drive: vorhandene Datei konnte nicht gepr\xFCft werden:", error?.message || error);
    }
    if (total <= MULTIPART_UPLOAD_LIMIT_BYTES) {
      return existing ? replaceDriveFileContent(String(existing.id), text) : createDriveFile(fileName, text);
    }
    return uploadDriveExportResumable(text, {
      name: fileName,
      fileId: existing?.id ? String(existing.id) : "",
      onProgress
    });
  }

  // src/fav-ui.js
  function displayScanStatus(text) {
    const el = document.getElementById("progress");
    if (el) el.textContent = text;
  }
  function getFilteredResults() {
    let items = state.results || [];
    if (state.showOnlyNew && state.newSinceLastScan.size > 0) {
      items = items.filter((post) => state.newSinceLastScan.has(String(post.id)));
    }
    return items;
  }
  function applyCurrentFiltersAndRender() {
    renderResultsToGalleryChunked(getFilteredResults());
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
    if (!getRoute().isFavoritesView) return;
    const imageList = document.querySelector("#content > div.image-list");
    if (!imageList) return;
    if (galleryObserver) galleryObserver.disconnect();
    try {
      window.dispatchEvent(new CustomEvent(FAV_GALLERY_EVENT));
    } catch {
    }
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
            await removeFavorite(post.id);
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
    if (document.getElementById("r34-fav-toolbar")) return;
    const header = document.getElementById("header");
    const navbar = document.getElementById("navbar");
    if (!header || !navbar) return;
    const inputContainer = document.createElement("div");
    inputContainer.id = "r34-fav-toolbar";
    inputContainer.style.marginTop = "-50px";
    inputContainer.style.marginLeft = "0px";
    inputContainer.style.marginBottom = "-5px";
    const sortContainer = document.createElement("div");
    sortContainer.style.display = "inline-block";
    sortContainer.style.marginRight = "10px";
    sortContainer.style.marginLeft = "37%";
    sortContainer.style.position = "sticky";
    [{ label: "Original", value: "original" }, { label: "Score", value: "score" }, { label: "Random", value: "random" }].forEach((sort) => {
      const btn = createActionButton({ label: sort.label, marginRight: null, marginLeft: "5px" });
      btn.addEventListener("click", async () => {
        if (!state.results || state.results.length === 0) {
          const payload = await idbGet("allImagesPayload");
          if (payload && payload.images) {
            const removed = new Set(getRemovalQueue());
            state.results = payload.images.filter((img) => img?.id && !removed.has(String(img.id)));
            state.resultIds = new Set(state.results.map((result) => String(result.id)));
            state.baseResults = [...state.results];
          }
          if (!state.results || state.results.length === 0) {
            alert("Keine Ergebnisse. Bitte zuerst \xFCber Search-Button laden.");
            return;
          }
        }
        if (sort.value === "score") {
          state.results.sort((a, b) => (parseInt(b.score, 10) || 0) - (parseInt(a.score, 10) || 0));
        } else if (sort.value === "random") {
          shuffleInPlace(state.results);
        } else if (state.baseResults) {
          state.results = [...state.baseResults];
        }
        applyCurrentFiltersAndRender();
      });
      sortContainer.appendChild(btn);
    });
    const searchBtn = createActionButton({ label: "Search", color: "#e26c5e", hoverColor: "#c45a4b", marginLeft: "-5px" });
    state.searchButton = searchBtn;
    searchBtn.style.position = "sticky";
    searchBtn.onclick = () => {
      scan();
    };
    const retryBtn = createActionButton({ label: "Retry", color: "#d08a2c", hoverColor: "#b5741f", display: "none" });
    state.retryButton = retryBtn;
    retryBtn.style.position = "sticky";
    retryBtn.onclick = () => {
      retryFailedPages();
    };
    const undoBtn = createActionButton({ label: "Undo", color: "#2e7d32", hoverColor: "#1b5e20", display: "none" });
    state.undoButton = undoBtn;
    undoBtn.onclick = () => {
      undoLastRemoved();
    };
    const cancelBtn = createActionButton({ label: "Cancel", color: "#8a3a3a", hoverColor: "#6e2e2e", display: "none" });
    state.cancelButton = cancelBtn;
    cancelBtn.title = "Laufenden Scan abbrechen (bereits geladene Seiten bleiben im Cache unangetastet)";
    cancelBtn.style.fontSize = "14px";
    cancelBtn.style.padding = "2px 6px";
    cancelBtn.style.verticalAlign = "middle";
    cancelBtn.onclick = () => {
      cancelScan();
    };
    const progress = document.createElement("span");
    progress.id = "progress";
    progress.style.marginLeft = "0px";
    progress.style.fontSize = "25px";
    const newBtn = createActionButton({ label: "New", color: "#6b5a8a", hoverColor: "#584873", marginRight: null, marginLeft: "8px", display: "none" });
    state.newButton = newBtn;
    newBtn.title = "Nur Favoriten anzeigen, die beim letzten Scan neu hinzukamen (Ein/Aus)";
    newBtn.style.fontSize = "14px";
    newBtn.style.padding = "2px 6px";
    newBtn.style.verticalAlign = "middle";
    newBtn.onclick = () => {
      state.showOnlyNew = !state.showOnlyNew;
      updateNewButtonState();
      applyCurrentFiltersAndRender();
    };
    inputContainer.appendChild(sortContainer);
    inputContainer.appendChild(searchBtn);
    inputContainer.appendChild(retryBtn);
    inputContainer.appendChild(cancelBtn);
    inputContainer.appendChild(undoBtn);
    inputContainer.appendChild(progress);
    inputContainer.appendChild(newBtn);
    const secondRow = document.createElement("div");
    secondRow.id = "r34-fav-toolbar-actions";
    secondRow.style.marginLeft = "37%";
    secondRow.style.marginTop = "4px";
    const exportBtn = createActionButton({ label: "Export", color: "#3f8a54", hoverColor: "#336e44", marginRight: null, marginLeft: "0", display: "inline-block" });
    exportBtn.title = "Favoriten-Cache als JSON exportieren \u2013 lokal herunterladen oder in Google Drive speichern";
    exportBtn.style.fontSize = "14px";
    exportBtn.style.padding = "2px 6px";
    exportBtn.onclick = () => {
      openExportDialog().catch((error) => alert("Export fehlgeschlagen: " + (error?.message || error)));
    };
    const importBtn = createActionButton({ label: "Import", color: "#3f8a54", hoverColor: "#336e44", marginRight: null, marginLeft: "6px", display: "inline-block" });
    importBtn.title = "Favoriten-Cache importieren \u2013 aus einer lokalen Datei oder aus Google Drive (ersetzt den Cache)";
    importBtn.style.fontSize = "14px";
    importBtn.style.padding = "2px 6px";
    importBtn.onclick = () => {
      openImportDialog();
    };
    const cacheInfoBtn = createActionButton({ label: "\u24D8 Cache", color: "#666", hoverColor: "#555", marginRight: null, marginLeft: "6px", display: "inline-block" });
    cacheInfoBtn.title = "Cache-Status anzeigen";
    cacheInfoBtn.style.fontSize = "14px";
    cacheInfoBtn.style.padding = "2px 6px";
    cacheInfoBtn.onclick = () => {
      toggleCachePanel();
    };
    secondRow.appendChild(exportBtn);
    secondRow.appendChild(importBtn);
    secondRow.appendChild(cacheInfoBtn);
    inputContainer.appendChild(secondRow);
    const cachePanel = document.createElement("div");
    cachePanel.id = "r34-cache-panel";
    cachePanel.style.cssText = "display:none;padding:6px 10px;border:1px solid #888;border-radius:4px;font-size:14px;background:rgb(0 0 0);max-width:640px;margin-left:37%;margin-top:6px";
    inputContainer.appendChild(cachePanel);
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
      if (state.baseResults) state.baseResults.unshift(post);
    }
    applyCurrentFiltersAndRender();
  }
  function toggleCachePanel() {
    const panel = document.getElementById("r34-cache-panel");
    if (!panel) return;
    const visible = panel.style.display !== "none";
    panel.style.display = visible ? "none" : "block";
    if (!visible) buildCachePanelContent(panel);
  }
  async function buildCachePanelContent(panel) {
    panel.textContent = "Lade Cache-Info\u2026";
    let payload = null;
    try {
      payload = await idbGet("allImagesPayload");
    } catch {
    }
    panel.textContent = "";
    const lines = document.createElement("div");
    const count = payload?.images?.length ?? 0;
    const updated = payload?.updatedAt ? new Date(payload.updatedAt).toLocaleString() : "nie";
    const line1 = document.createElement("div");
    line1.textContent = `Cache: ${count} Bilder \xB7 letzter Scan: ${updated}`;
    lines.appendChild(line1);
    const countLine = document.createElement("div");
    if (state.favCountEstimated && Number.isFinite(state.actualFavCount) && state.actualFavCount > 0) {
      countLine.textContent = `Favoriten: ${Math.round(state.actualFavCount / 50)} Seiten (Count gesch\xE4tzt aus Pagination)`;
    } else {
      countLine.textContent = `Favoriten: ${Number.isFinite(state.actualFavCount) ? state.actualFavCount : "\u2013"} (exakt)`;
    }
    lines.appendChild(countLine);
    const progressLine = document.createElement("div");
    if (state.scanProgress) {
      progressLine.textContent = `Scan l\xE4uft: ${state.scanProgress.loaded} / ${state.scanProgress.total} Seiten`;
    } else if (state.partialScanInfo) {
      progressLine.textContent = `Unterbrochen: ${state.partialScanInfo.loaded} / ${state.partialScanInfo.total} Seiten (Search setzt fort)`;
    } else {
      progressLine.textContent = "Scan: bereit";
    }
    lines.appendChild(progressLine);
    if (state.lastScanError) {
      const errorLine = document.createElement("div");
      errorLine.textContent = `Letzter Fehler: ${state.lastScanError}`;
      lines.appendChild(errorLine);
    }
    const line2 = document.createElement("div");
    line2.style.marginTop = "4px";
    const label = document.createElement("span");
    label.textContent = "Auto-Scan: ";
    line2.appendChild(label);
    const sel = document.createElement("select");
    sel.style.cssText = "font-size:14px;vertical-align:middle";
    [["off", "Aus"], ["5min", "Alle 5 Minuten"], ["15min", "Alle 15 Minuten"]].forEach(([v, text]) => {
      const opt = document.createElement("option");
      opt.value = v;
      opt.textContent = text;
      sel.appendChild(opt);
    });
    sel.value = state.autoScanInterval || "off";
    sel.onchange = () => {
      state.autoScanInterval = sel.value;
      localStorage.setItem("autoScan", sel.value);
      applyAutoScanSetting();
    };
    line2.appendChild(sel);
    lines.appendChild(line2);
    const line3 = document.createElement("div");
    line3.style.marginTop = "6px";
    const mkSmall = (labelText, title, onClick) => {
      const b = document.createElement("button");
      b.textContent = labelText;
      b.title = title;
      b.style.cssText = "font-size:13px;padding:2px 8px;margin-right:6px;cursor:pointer";
      b.onclick = onClick;
      return b;
    };
    line3.appendChild(mkSmall("Cache neu scannen", "Erzwingt einen Voll-Scan (Search)", () => {
      state.needScan = true;
      state.fullScan = true;
      scan();
    }));
    line3.appendChild(mkSmall("Cache l\xF6schen", "Leert den Favoriten-Cache und l\xE4dt die Seite neu", async () => {
      if (!confirm("Cache wirklich l\xF6schen? Alle gespeicherten Favoriten-Daten gehen verloren.")) return;
      try {
        await idbDelete("allImagesPayload");
        await clearPartialScan();
      } catch (e) {
        console.error("Cache l\xF6schen fehlgeschlagen:", e);
      }
      ["prevFavCount", "userId", "fromBack", "removalQueue", "additionalQueue"].forEach((k) => localStorage.removeItem(k));
      state.indexedDbImagesPromise = null;
      location.reload();
    }));
    lines.appendChild(line3);
    panel.appendChild(lines);
  }
  function refreshCacheInfo() {
    const panel = document.getElementById("r34-cache-panel");
    if (panel && panel.style.display !== "none") buildCachePanelContent(panel);
  }
  function updateNewButtonState() {
    const btn = state.newButton;
    if (!btn) return;
    const count = state.newSinceLastScan.size;
    if (count === 0 && !state.showOnlyNew) {
      btn.style.display = "none";
      return;
    }
    btn.style.display = "inline-block";
    btn.textContent = state.showOnlyNew ? `New (${count}) \u2715` : `New (${count})`;
    btn.style.backgroundColor = state.showOnlyNew ? "#4a3d63" : "#6b5a8a";
  }
  function createModal({ title }) {
    const overlay = document.createElement("div");
    overlay.className = "r34-fav-modal-overlay";
    overlay.style.cssText = "position:fixed;inset:0;background:rgba(0,0,0,.7);z-index:2147483000;display:flex;align-items:center;justify-content:center;padding:16px;";
    const box = document.createElement("div");
    box.style.cssText = "background:#1b1b1b;color:#eee;border:1px solid #666;border-radius:6px;padding:16px 18px;width:100%;max-width:560px;max-height:85vh;overflow:auto;font-size:15px;box-sizing:border-box;";
    const heading = document.createElement("h3");
    heading.textContent = title;
    heading.style.cssText = "margin:0 0 12px;font-size:18px;";
    box.appendChild(heading);
    overlay.appendChild(box);
    let closed = false;
    const close = () => {
      if (closed) return;
      closed = true;
      if (typeof window !== "undefined" && typeof window.removeEventListener === "function") {
        window.removeEventListener("keydown", onKeyDown);
      }
      overlay.remove();
    };
    function onKeyDown(event) {
      if (event.key !== "Escape") return;
      if (typeof event.stopPropagation === "function") event.stopPropagation();
      close();
    }
    overlay.onclick = (event) => {
      if (event.target === overlay) close();
    };
    if (typeof window !== "undefined" && typeof window.addEventListener === "function") {
      window.addEventListener("keydown", onKeyDown);
    }
    document.body.appendChild(overlay);
    return { overlay, box, close };
  }
  function modalButton(label, { color = "#3f8a54", hoverColor = null, title = "", onClick = null } = {}) {
    const button = document.createElement("button");
    button.textContent = label;
    button.style.cssText = `color:#fff;background:${color};border:1px solid #bbb;border-radius:3px;padding:7px 12px;font-size:14px;cursor:pointer;`;
    if (title) button.title = title;
    if (hoverColor) {
      button.onmouseover = () => {
        button.style.background = hoverColor;
      };
      button.onmouseout = () => {
        button.style.background = color;
      };
    }
    if (onClick) button.onclick = onClick;
    return button;
  }
  function downloadJsonFile(text, fileName) {
    const blob = new Blob([text], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    link.click();
    setTimeout(() => {
      try {
        URL.revokeObjectURL(url);
      } catch {
      }
    }, 5e3);
  }
  function formatFileSize(bytes) {
    const value = Number(bytes);
    if (!Number.isFinite(value) || value < 0) return "?";
    if (value < 1024) return `${value} B`;
    const units = ["KB", "MB", "GB"];
    let size = value / 1024;
    let unit = 0;
    while (size >= 1024 && unit < units.length - 1) {
      size /= 1024;
      unit += 1;
    }
    return `${size.toFixed(size >= 100 ? 0 : 1).replace(".", ",")} ${units[unit]}`;
  }
  function createStatusLine() {
    const element = document.createElement("div");
    element.style.cssText = "font-size:13px;min-height:18px;margin-top:10px;color:#cfcfcf;";
    const setStatus = (message, isError = false) => {
      element.textContent = message;
      element.style.color = isError ? "#ff9a9a" : "#cfcfcf";
    };
    return { element, setStatus };
  }
  function formatDriveDate(value) {
    if (!value) return "";
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? "" : date.toLocaleString();
  }
  function appendDriveSetup(container, { onSaved } = {}) {
    const details = document.createElement("details");
    details.style.cssText = "margin-top:14px;border-top:1px solid #444;padding-top:10px;";
    const summary = document.createElement("summary");
    summary.textContent = "Google Drive einrichten (einmalig)";
    summary.style.cssText = "cursor:pointer;font-weight:bold;font-size:14px;";
    details.appendChild(summary);
    const steps = document.createElement("div");
    steps.style.cssText = "font-size:13px;line-height:1.5;opacity:.85;margin:8px 0;";
    steps.innerHTML = [
      '<ol style="margin:0;padding-left:18px">',
      "<li>In der Google Cloud Console ein Projekt ausw\xE4hlen oder anlegen.</li>",
      "<li>\u201EAPIs &amp; Dienste\u201C \u2192 \u201EBibliothek\u201C \u2192 <b>Google Drive API</b> aktivieren.</li>",
      "<li>\u201EOAuth consent screen\u201C einrichten (External) und den Scope <code>\u2026/auth/drive.file</code> eintragen. Eigenes Konto als Testnutzer hinzuf\xFCgen.</li>",
      "<li>\u201ECredentials\u201C \u2192 <b>OAuth-Client-ID</b> (Typ \u201EWebanwendung\u201C) anlegen und <code>https://rule34.xxx</code> als autorisierte JavaScript-Quelle eintragen.</li>",
      "<li>Die angezeigte Client-ID hier einf\xFCgen und speichern.</li>",
      "</ol>"
    ].join("");
    details.appendChild(steps);
    const note = document.createElement("div");
    note.textContent = "Die Client-ID ist \xF6ffentlich. Ein Client-Secret wird nicht gebraucht und darf hier nicht eingetragen werden. Das Script sieht nur Dateien, die es selbst angelegt hat (Scope drive.file).";
    note.style.cssText = "font-size:12px;opacity:.7;margin:6px 0 8px;";
    details.appendChild(note);
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "1234567890-abc.apps.googleusercontent.com";
    input.value = loadDriveClientId();
    input.style.cssText = "width:100%;box-sizing:border-box;margin:2px 0 8px;padding:6px;font-size:13px;background:#111;color:#eee;border:1px solid #555;border-radius:3px;";
    details.appendChild(input);
    const error = document.createElement("div");
    error.style.cssText = "font-size:12px;color:#ff9a9a;min-height:16px;margin-bottom:6px;";
    details.appendChild(error);
    const save = modalButton("Client-ID speichern", { color: "#555", hoverColor: "#444" });
    save.style.fontSize = "12px";
    save.style.padding = "3px 8px";
    save.onclick = () => {
      const normalized = normalizeClientId(input.value);
      if (!normalized) {
        error.textContent = "Ung\xFCltige Client-ID \u2013 sie muss auf \u201E.apps.googleusercontent.com\u201C enden.";
        return;
      }
      saveDriveClientId(normalized);
      input.value = normalized;
      error.textContent = "";
      if (onSaved) onSaved(normalized);
    };
    details.appendChild(save);
    container.appendChild(details);
    return details;
  }
  async function openExportDialog() {
    let payload;
    try {
      payload = await idbGet("allImagesPayload");
    } catch (error) {
      alert("Cache konnte nicht gelesen werden: " + (error?.message || error));
      return;
    }
    if (!payload || !Array.isArray(payload.images) || payload.images.length === 0) {
      alert("Cache ist leer \u2013 nichts zu exportieren.");
      return;
    }
    preloadGoogleIdentity();
    const data = { ...payload, storage: collectStorageSnapshot() };
    const text = JSON.stringify(data, null, 2);
    const fileName = buildExportFileName(payload.userId || state.userId, /* @__PURE__ */ new Date());
    const modal = createModal({ title: "Favoriten exportieren" });
    const intro = document.createElement("p");
    intro.textContent = `${payload.images.length} Favoriten \xB7 ${fileName}`;
    intro.style.cssText = "margin:0 0 12px;opacity:.8;font-size:13px;word-break:break-all;";
    modal.box.appendChild(intro);
    const { element: status, setStatus } = createStatusLine();
    let setup = null;
    const actions = document.createElement("div");
    actions.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;";
    const localButton = modalButton("Lokal herunterladen", {
      color: "#3f8a54",
      hoverColor: "#336e44",
      title: "JSON-Datei wie bisher im Browser herunterladen",
      onClick: () => {
        downloadJsonFile(text, fileName);
        setStatus(`Heruntergeladen: ${fileName}`);
      }
    });
    const driveButton = modalButton("In Google Drive speichern", {
      color: "#2a6fb0",
      hoverColor: "#23598f",
      title: "Export in Google Drive ablegen (aktualisiert den Export desselben Tages)",
      onClick: async () => {
        if (!loadDriveClientId()) {
          setup.open = true;
          setStatus("Bitte zuerst die Google-Client-ID eintragen und speichern (siehe unten).", true);
          return;
        }
        driveButton.disabled = true;
        localButton.disabled = true;
        setStatus("Verbinde mit Google \u2026");
        try {
          const result = await uploadDriveExport(text, {
            name: fileName,
            onProgress: ({ loaded, total }) => setStatus(`Lade hoch: ${formatFileSize(loaded)} / ${formatFileSize(total)}`)
          });
          setStatus(`In Google Drive gespeichert: ${result.name} (${formatFileSize(result.size)})`);
        } catch (error) {
          setStatus(`Drive-Export fehlgeschlagen: ${error?.message || error}`, true);
        } finally {
          driveButton.disabled = false;
          localButton.disabled = false;
        }
      }
    });
    actions.appendChild(localButton);
    actions.appendChild(driveButton);
    modal.box.appendChild(actions);
    modal.box.appendChild(status);
    setup = appendDriveSetup(modal.box, {
      onSaved: () => setStatus("Client-ID gespeichert \u2013 \u201EIn Google Drive speichern\u201C ist jetzt verf\xFCgbar.")
    });
    const footer = document.createElement("div");
    footer.style.cssText = "margin-top:14px;text-align:right;";
    footer.appendChild(modalButton("Schlie\xDFen", { color: "#555", hoverColor: "#444", onClick: modal.close }));
    modal.box.appendChild(footer);
  }
  function openImportDialog() {
    preloadGoogleIdentity();
    const modal = createModal({ title: "Favoriten importieren" });
    const intro = document.createElement("p");
    intro.textContent = "Der Import ersetzt den bestehenden Cache. Lokale Datei und Google Drive verhalten sich identisch.";
    intro.style.cssText = "margin:0 0 6px;opacity:.8;font-size:13px;";
    modal.box.appendChild(intro);
    const scopeHint = document.createElement("p");
    scopeHint.textContent = "Aus Google Drive erscheinen nur Exporte, die dieses Script selbst angelegt hat (Scope drive.file).";
    scopeHint.style.cssText = "margin:0 0 12px;opacity:.6;font-size:12px;";
    modal.box.appendChild(scopeHint);
    const { element: status, setStatus } = createStatusLine();
    const driveBox = document.createElement("div");
    driveBox.style.display = "none";
    driveBox.style.marginTop = "12px";
    const actions = document.createElement("div");
    actions.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;";
    const localButton = modalButton("Lokale Datei", {
      color: "#3f8a54",
      hoverColor: "#336e44",
      title: "Export-Datei vom Computer ausw\xE4hlen"
    });
    localButton.onclick = () => pickLocalImportFile(async (content, name) => {
      setStatus(`Lese \u201E${name}\u201C \u2026`);
      let data;
      try {
        data = JSON.parse(content);
      } catch {
        setStatus(`\u201E${name}\u201C ist keine g\xFCltige JSON-Datei.`, true);
        return;
      }
      try {
        const imported = await importFavoritesData(data);
        if (imported === null) setStatus("Import abgebrochen.");
        else setStatus(`Importiert: ${imported} Favoriten aus \u201E${name}\u201C.`);
      } catch (error) {
        setStatus(`Import fehlgeschlagen: ${error?.message || error}`, true);
      }
    });
    const driveButton = modalButton("Aus Google Drive", {
      color: "#2a6fb0",
      hoverColor: "#23598f",
      title: "Exporte aus Google Drive auflisten und importieren",
      onClick: () => {
        driveBox.style.display = "block";
        renderDriveFileList(driveBox, { setStatus });
      }
    });
    actions.appendChild(localButton);
    actions.appendChild(driveButton);
    modal.box.appendChild(actions);
    modal.box.appendChild(status);
    modal.box.appendChild(driveBox);
    appendDriveSetup(modal.box, {
      onSaved: () => setStatus("Client-ID gespeichert \u2013 \u201EAus Google Drive\u201C ist jetzt verf\xFCgbar.")
    });
    const footer = document.createElement("div");
    footer.style.cssText = "margin-top:14px;text-align:right;";
    footer.appendChild(modalButton("Schlie\xDFen", { color: "#555", hoverColor: "#444", onClick: modal.close }));
    modal.box.appendChild(footer);
  }
  function pickLocalImportFile(onFile) {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = "application/json,.json";
    input.style.display = "none";
    input.onchange = async () => {
      try {
        const file = input.files && input.files[0];
        if (!file) return;
        let content;
        try {
          content = await file.text();
        } catch (error) {
          alert("Datei konnte nicht gelesen werden: " + (error?.message || error));
          return;
        }
        await onFile(content, file.name || "Export");
      } finally {
        input.remove();
      }
    };
    document.body.appendChild(input);
    input.click();
  }
  async function renderDriveFileList(container, { setStatus } = {}) {
    container.textContent = "";
    if (!loadDriveClientId()) {
      const note = document.createElement("div");
      note.textContent = "Google Drive ist noch nicht eingerichtet: Client-ID unten eintragen, speichern und \u201EAus Google Drive\u201C erneut \xF6ffnen.";
      note.style.cssText = "font-size:13px;color:#ffcf7a;";
      container.appendChild(note);
      return;
    }
    const loading = document.createElement("div");
    loading.textContent = "Lade Exporte aus Google Drive \u2026";
    loading.style.cssText = "font-size:13px;opacity:.8;";
    container.appendChild(loading);
    const refresh = () => {
      const button = modalButton("Aktualisieren", {
        color: "#555",
        hoverColor: "#444",
        onClick: () => renderDriveFileList(container, { setStatus })
      });
      button.style.fontSize = "12px";
      button.style.padding = "3px 8px";
      return button;
    };
    let files;
    try {
      files = await listDriveExports();
    } catch (error) {
      container.textContent = "";
      const failure = document.createElement("div");
      failure.textContent = `Drive-Liste fehlgeschlagen: ${error?.message || error}`;
      failure.style.cssText = "font-size:13px;color:#ff9a9a;margin-bottom:8px;";
      container.appendChild(failure);
      container.appendChild(refresh());
      return;
    }
    container.textContent = "";
    const toolbar = document.createElement("div");
    toolbar.style.cssText = "display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;";
    const caption = document.createElement("span");
    caption.textContent = files.length ? `${files.length} Export${files.length === 1 ? "" : "e"} in Google Drive` : "Keine Exporte in Google Drive gefunden";
    caption.style.cssText = "font-size:13px;opacity:.8;";
    toolbar.appendChild(caption);
    toolbar.appendChild(refresh());
    container.appendChild(toolbar);
    for (const file of files) {
      const row = document.createElement("div");
      row.style.cssText = "display:flex;align-items:center;gap:10px;padding:6px 0;border-top:1px solid #333;";
      const info = document.createElement("div");
      info.style.cssText = "flex:1;min-width:0;";
      const title = document.createElement("div");
      title.textContent = file.name;
      title.style.cssText = "font-size:13px;word-break:break-all;";
      const meta = document.createElement("div");
      meta.textContent = [formatDriveDate(file.modifiedTime), formatFileSize(file.size)].filter(Boolean).join(" \xB7 ");
      meta.style.cssText = "font-size:12px;opacity:.65;";
      info.appendChild(title);
      info.appendChild(meta);
      const importButton = modalButton("Importieren", { color: "#3f8a54", hoverColor: "#336e44" });
      importButton.style.fontSize = "12px";
      importButton.style.padding = "3px 8px";
      importButton.onclick = async () => {
        const original = importButton.textContent;
        importButton.disabled = true;
        importButton.textContent = "Lade \u2026";
        try {
          const data = await downloadDriveExport(file.id);
          const imported = await importFavoritesData(data);
          if (imported === null) {
            importButton.textContent = original;
            if (setStatus) setStatus("Import abgebrochen.");
          } else {
            importButton.textContent = "Importiert \u2713";
            if (setStatus) setStatus(`Importiert: ${imported} Favoriten aus \u201E${file.name}\u201C.`);
          }
        } catch (error) {
          importButton.textContent = original;
          if (setStatus) setStatus(`Drive-Import fehlgeschlagen: ${error?.message || error}`, true);
        } finally {
          importButton.disabled = false;
        }
      };
      row.appendChild(info);
      row.appendChild(importButton);
      container.appendChild(row);
    }
  }
  async function importFavoritesData(data) {
    const images = Array.isArray(data) ? data : data?.images;
    if (!Array.isArray(images) || images.length === 0 || !images.every((img) => img && img.id)) {
      throw new Error("Ung\xFCltige Datei: erwartet wird ein Export mit einem nicht-leeren images-Array.");
    }
    if (!confirm(`${images.length} Favoriten importieren? Der bestehende Cache wird ersetzt.`)) return null;
    if (state.scanInProgress) {
      displayScanStatus("stopping scan \u2026");
      cancelScan();
      const deadline = Date.now() + 5e3;
      while (state.scanInProgress && Date.now() < deadline) {
        await new Promise((resolve) => setTimeout(resolve, 50));
      }
      if (state.scanInProgress) {
        throw new Error("Ein Scan l\xE4uft noch und lie\xDF sich nicht beenden. Bitte \xFCber \u201ECancel\u201C abbrechen und den Import erneut starten.");
      }
    }
    state.scanIncomplete = false;
    state.failedScanPages = /* @__PURE__ */ new Set();
    state.partialScanInfo = null;
    state.lastScanError = null;
    state.scanProgress = null;
    if (state.retryButton) state.retryButton.style.display = "none";
    await clearPartialScan();
    const normalized = images.filter((img) => img && img.id).map((img) => ({ ...img, id: String(img.id) }));
    const payload = {
      version: CACHE_VERSION,
      userId: (Array.isArray(data) ? null : data?.userId) || state.userId,
      updatedAt: Date.now(),
      images: normalized
    };
    await idbSet("allImagesPayload", payload);
    state.indexedDbImagesPromise = null;
    restoreStorageSnapshot(Array.isArray(data) ? null : data?.storage);
    state.loadedImages = normalized;
    state.allImages = normalized;
    state.allImageIds = new Set(normalized.map((img) => img.id));
    state.results = normalized.map((img) => ({ ...img }));
    state.resultIds = new Set(state.results.map((p) => p.id));
    state.baseResults = [...state.results];
    state.showOnlyNew = false;
    state.newSinceLastScan = /* @__PURE__ */ new Set();
    const removalSet2 = new Set(getRemovalQueue());
    const stored = parseStoredJson(localStorage.getItem("prevFavCount"), null);
    state.actualFavCount = Number.isFinite(stored) ? stored : normalized.length;
    state.needScan = false;
    state.fullScan = false;
    localStorage.setItem("prevFavCount", JSON.stringify(state.actualFavCount));
    if (state.userId) localStorage.setItem("userId", JSON.stringify(state.userId));
    state.results = state.results.filter((p) => !removalSet2.has(p.id));
    state.baseResults = state.baseResults.filter((p) => !removalSet2.has(p.id));
    state.resultIds = new Set(state.results.map((p) => p.id));
    displayScanStatus(`imported ${normalized.length} favorites`);
    updateNewButtonState();
    refreshCacheInfo();
    applyCurrentFiltersAndRender();
    return normalized.length;
  }

  // src/fav-highlight.js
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
  function getObserveContainer() {
    const list = document.querySelector("#content > div.image-list") || document.querySelector("div.image-list");
    return list && list.parentElement || document.querySelector("#content") || document.body || document.documentElement;
  }
  function processAddedNode(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.matches?.("span.thumb img")) {
      processImg(node);
      return;
    }
    if (node.matches?.("span.thumb")) {
      node.querySelectorAll?.("img").forEach(processImg);
      return;
    }
    node.querySelectorAll?.("span.thumb img").forEach(processImg);
  }
  var thumbObserver = null;
  function observeNewThumbs() {
    if (thumbObserver) {
      try {
        thumbObserver.disconnect();
      } catch {
      }
    }
    const mo = new MutationObserver((mutations) => {
      if (!cachesReady) return;
      for (const mutation of mutations) {
        mutation.addedNodes.forEach(processAddedNode);
      }
    });
    mo.observe(getObserveContainer(), { childList: true, subtree: true });
    thumbObserver = mo;
    return mo;
  }
  function refreshFavoriteHighlights() {
    if (!cachesReady) return;
    observeNewThumbs();
    processThumbBatch();
  }
  var ADD_FAV_HOOK_MAX_RETRIES = 20;
  var ADD_FAV_HOOK_RETRY_MS = 500;
  function getPageWindow() {
    if (typeof unsafeWindow !== "undefined" && unsafeWindow) return unsafeWindow;
    if (typeof window !== "undefined" && window) return window;
    return null;
  }
  function hookAddFav(attempt = 0) {
    const pageWindow = getPageWindow();
    if (!pageWindow) return;
    if (typeof pageWindow.addFav !== "function") {
      if (attempt < ADD_FAV_HOOK_MAX_RETRIES) {
        setTimeout(() => hookAddFav(attempt + 1), ADD_FAV_HOOK_RETRY_MS);
      }
      return;
    }
    const orig = pageWindow.addFav;
    pageWindow.addFav = function(postId) {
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
    state.borderFavs = true;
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

  // src/fav-scan.js
  var FAVORITES_PER_PAGE = 50;
  var PARTIAL_SAVE_EVERY = 25;
  var favPageActive = false;
  var favPageListenersBound = false;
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
        image.score = postScores.get(imageId) ?? null;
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
  function syncScoresToScanImages() {
    const scoresById = new Map(state.results.map((post) => [String(post.id), post.score]));
    const apply = (image) => {
      if (image?.score !== null && image?.score !== void 0) return;
      const score = scoresById.get(String(getImageId(image)));
      if (score !== null && score !== void 0) image.score = score;
    };
    state.allImages.forEach(apply);
    state.loadedImages.forEach(apply);
  }
  async function enrichScannedResults(signal) {
    if (state.results.length === 0) return;
    try {
      await enrichPostMetadata(state.results, { signal });
      syncScoresToScanImages();
    } catch (error) {
      if (isAbortError(error)) throw error;
      console.warn("Post-Metadaten konnten nicht vollst\xE4ndig geladen werden:", error.message);
    }
  }
  function setScanInProgress(value) {
    state.scanInProgress = value;
    if (state.searchButton) {
      state.searchButton.disabled = value;
      state.searchButton.style.opacity = value ? "0.6" : "1";
      state.searchButton.style.cursor = value ? "wait" : "pointer";
    }
    if (state.cancelButton) state.cancelButton.style.display = value ? "inline-block" : "none";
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
    if (!favPageActive || getPageType() !== PageType.FAVORITE_VIEW) return;
    const failedPages = [...state.failedScanPages];
    if (failedPages.length === 0) return;
    const controller = new AbortController();
    state.scanAbortController = controller;
    setScanInProgress(true);
    try {
      let done = 0;
      for (const page of failedPages) {
        try {
          const doc = await fetchFavoritesPage(page, { signal: controller.signal });
          if (!doc) {
            markScanIncomplete(page);
          } else {
            extractImagesAndTags(doc, void 0, page);
            state.failedScanPages.delete(page);
          }
        } catch (err) {
          if (isAbortError(err)) throw err;
          markScanIncomplete(page, err);
        }
        done++;
        displayScanStatus(`retrying: ${done} / ${failedPages.length}`);
      }
      state.scanIncomplete = state.failedScanPages.size > 0;
      sortScanResultsByPage();
      await finishScanAndDisplay(controller.signal);
    } catch (error) {
      if (isAbortError(error)) {
        displayScanStatus("scan cancelled");
      } else {
        state.scanIncomplete = true;
        displayScanStatus("scan failed");
        console.error("Retry scan failed:", error);
      }
    } finally {
      if (state.scanAbortController === controller) state.scanAbortController = null;
      setScanInProgress(false);
    }
  }
  function favoritePageCountFromDocument() {
    let maxPid = 0;
    document.querySelectorAll('a[onclick], a[href*="pid="]').forEach((anchor) => {
      const raw = `${anchor.getAttribute("onclick") || ""} ${anchor.getAttribute("href") || ""}`;
      for (const match of raw.matchAll(/pid=(\d+)/g)) {
        maxPid = Math.max(maxPid, Number(match[1]));
      }
    });
    const pages = maxPid > 0 ? favoritePageCountFromPid(maxPid, FAVORITES_PER_PAGE) : null;
    if (pages) return pages;
    return document.querySelectorAll(".thumb img[src]").length > 0 ? 1 : null;
  }
  function formatDuration(ms) {
    const total = Math.max(0, Math.round(ms / 1e3));
    return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
  }
  function scanEtaSuffix(loaded, total, startedAt) {
    if (!Number.isFinite(total) || total <= 0 || loaded <= 0 || !startedAt) return "";
    const elapsed = Date.now() - startedAt;
    if (elapsed < 3e3) return "";
    return ` \xB7 ETA ${formatDuration(elapsed / loaded * (total - loaded))}`;
  }
  async function scan() {
    if (state.scanInProgress) return;
    if (!favPageActive || getPageType() !== PageType.FAVORITE_VIEW) return;
    const controller = new AbortController();
    state.scanAbortController = controller;
    setScanInProgress(true);
    resetScanStatus();
    try {
      state.lastScanError = null;
      if (state.needScan) {
        const pageCount = favoritePageCountFromDocument();
        if (pageCount && (state.fullScan || !Number.isFinite(state.actualFavCount))) {
          state.actualFavCount = pageCount * FAVORITES_PER_PAGE;
          state.favCountEstimated = true;
        } else if (!Number.isFinite(state.actualFavCount)) {
          const count = await getFavoritesCount(state.userId, { force: true });
          if (!Number.isFinite(count)) {
            displayScanStatus("favorites count unavailable");
            return;
          }
          state.actualFavCount = count;
          state.favCountOnLastUpdate = count;
          state.favCountEstimated = false;
        }
      }
      state.results = [];
      state.resultIds = /* @__PURE__ */ new Set();
      if (state.needScan) {
        if (state.fullScan) {
          state.allImages = [];
          state.allImageIds = /* @__PURE__ */ new Set();
          state.appendLoadedSave = false;
        }
        if (state.fullScan) await searchAllPages(0, controller.signal);
        else await searchNewPages(controller.signal);
      } else {
        await loadAllPages(controller.signal);
      }
    } catch (error) {
      if (isAbortError(error) || controller.signal.aborted) {
        displayScanStatus("scan cancelled");
      } else {
        state.scanIncomplete = true;
        displayScanStatus("scan failed");
        console.error("Scan failed:", error);
      }
    } finally {
      if (state.scanAbortController === controller) state.scanAbortController = null;
      updateRetryButtonVisibility();
      setScanInProgress(false);
    }
  }
  function cancelScan() {
    const controller = state.scanAbortController;
    if (!controller || controller.signal.aborted) return false;
    controller.abort();
    displayScanStatus("scan cancelled");
    return true;
  }
  async function loadAllPages(signal) {
    state.results = [];
    state.resultIds = /* @__PURE__ */ new Set();
    extractImagesAndTags(false, state.loadedImages);
    await finishScanAndDisplay(signal);
  }
  async function pagedFetch({ startPage = 0, maxPages = Infinity, statusSuffix = "", signal, skipPages = null, trackProgress = false } = {}) {
    const totalPages = Math.min(maxPages, Math.ceil((Number(state.actualFavCount) || 0) / FAVORITES_PER_PAGE));
    const skipped = new Set([...skipPages || []].filter((p) => Number.isInteger(p) && p >= 0 && p < totalPages));
    const loadedPages = new Set(skipped);
    const startedAt = Date.now();
    state.scanProgress = { loaded: loadedPages.size, total: totalPages, startedAt };
    const pages = [];
    for (let page = Math.max(0, startPage); page < totalPages; page++) {
      if (!skipped.has(page)) pages.push(page);
    }
    let partialInFlight = false;
    const savePartialIfDue = () => {
      if (!trackProgress || partialInFlight || loadedPages.size === 0) return;
      if (loadedPages.size % PARTIAL_SAVE_EVERY !== 0) return;
      partialInFlight = true;
      savePartialScan({ totalPages, loadedPages }).catch((err) => console.warn("Teilfortschritt nicht gespeichert:", err?.message || err)).finally(() => {
        partialInFlight = false;
      });
    };
    await Promise.all(pages.map(async (page) => {
      try {
        const doc = await fetchFavoritesPage(page, { signal });
        if (!doc) {
          markScanIncomplete(page);
          return;
        }
        extractImagesAndTags(doc, void 0, page);
        loadedPages.add(page);
        state.scanProgress = { loaded: loadedPages.size, total: totalPages, startedAt };
        displayScanStatus(`scanning: ${loadedPages.size} / ${totalPages}${statusSuffix}${scanEtaSuffix(loadedPages.size, totalPages, startedAt)}`);
        savePartialIfDue();
      } catch (err) {
        if (isAbortError(err)) throw err;
        markScanIncomplete(page, err);
      }
    }));
    state.scanProgress = null;
    return totalPages;
  }
  async function prepareResume() {
    const partial = await loadPartialScan();
    if (!partial || String(partial.userId) !== String(state.userId)) return null;
    const totalPages = Math.ceil((Number(state.actualFavCount) || 0) / FAVORITES_PER_PAGE);
    const loadedPages = new Set(
      (Array.isArray(partial.loadedPages) ? partial.loadedPages : []).filter((page) => Number.isInteger(page) && page >= 0 && page < totalPages)
    );
    if (loadedPages.size === 0) return null;
    const images = Array.isArray(partial.images) ? partial.images : [];
    for (const img of images) {
      if (!Number.isFinite(img?.page) || img.page >= totalPages) continue;
      const id = getImageId(img);
      if (!id || state.allImageIds.has(id)) continue;
      state.allImageIds.add(id);
      state.allImages.push({ ...img, __r34Page: img.page });
      if (!state.resultIds.has(String(id))) {
        state.resultIds.add(String(id));
        state.results.push({ link: img.link, src: img.src, id: String(id), score: img.score, page: img.page });
      }
    }
    state.partialScanInfo = { loaded: loadedPages.size, total: partial.totalPages };
    displayScanStatus(`resuming: ${loadedPages.size} / ${totalPages} pages cached`);
    return loadedPages;
  }
  async function searchAllPages(startPage = 0, signal) {
    let resumePages = null;
    if (startPage === 0) {
      state.allImages = [];
      state.allImageIds = /* @__PURE__ */ new Set();
      state.results = [];
      state.resultIds = /* @__PURE__ */ new Set();
      state.appendLoadedSave = false;
      resumePages = await prepareResume();
    }
    await pagedFetch({ startPage, statusSuffix: "  (full)", signal, skipPages: resumePages, trackProgress: true });
    sortScanResultsByPage();
    await finishScanAndDisplay(signal);
  }
  async function searchNewPages(signal) {
    state.allImages = [];
    state.results = [];
    state.allImageIds = /* @__PURE__ */ new Set();
    state.resultIds = /* @__PURE__ */ new Set();
    const totalPages = Math.ceil((Number(state.actualFavCount) || 0) / FAVORITES_PER_PAGE);
    const cachedIds = new Set(
      (state.loadedImages || []).map((img) => String(img?.id ?? getPostIdFromLink(img?.link))).filter(Boolean)
    );
    let boundaryId = null;
    for (let page = 0; page < totalPages; page++) {
      const doc = await fetchFavoritesPage(page, { signal });
      if (!doc) {
        markScanIncomplete(page);
        break;
      }
      const pageIds = Array.from(doc.querySelectorAll(".thumb img[src]")).map((img) => getImageId(img)).filter(Boolean);
      extractImagesAndTags(doc, void 0, page);
      displayScanStatus(`scanning: page ${page + 1} / ${totalPages} (new)`);
      const hit = pageIds.find((id) => cachedIds.has(String(id)));
      if (hit) {
        boundaryId = hit;
        break;
      }
      if (pageIds.length === 0) break;
    }
    sortScanResultsByPage();
    if (boundaryId) {
      const boundaryIndex = indexOfCachedId(state.loadedImages, boundaryId);
      if (boundaryIndex !== -1) {
        state.loadedImages.splice(0, boundaryIndex + 1);
        extractImagesAndTags(false, state.loadedImages);
        state.appendLoadedSave = true;
        await finishScanAndDisplay(signal);
        return;
      }
    }
    if (state.failedScanPages.size === 0) {
      state.loadedImages = [];
      state.appendLoadedSave = false;
    } else {
      state.scanIncomplete = true;
    }
    await finishScanAndDisplay(signal);
  }
  async function finishScanAndDisplay(signal) {
    const willSave = state.needScan && !state.scanIncomplete;
    if (willSave) {
      if (state.appendLoadedSave) {
        state.newSinceLastScan = new Set(state.allImages.map((img) => String(getImageId(img))).filter(Boolean));
      } else {
        const oldIds = new Set((state.loadedImages || []).map((img) => String(img.id)));
        state.newSinceLastScan = new Set(state.results.map((p) => String(p.id)).filter((id) => !oldIds.has(id)));
      }
    }
    state.fullScan = false;
    state.baseResults = [...state.results];
    updateNewButtonState();
    applyCurrentFiltersAndRender();
    if (willSave) {
      try {
        await enrichScannedResults(signal);
        const savedCount = await saveAllImagesToIndexedDB();
        const baselineCount = state.favCountEstimated ? savedCount : state.actualFavCount;
        localStorage.setItem("prevFavCount", JSON.stringify(baselineCount));
        localStorage.setItem("userId", JSON.stringify(state.userId));
        clearRemovalQueue();
        clearAdditionalQueue();
        await clearPartialScan();
        state.partialScanInfo = null;
        displayScanStatus(state.newSinceLastScan.size ? `scanned (new ${state.newSinceLastScan.size})` : "scanned");
      } catch {
        displayScanStatus("scan saved failed");
      }
    } else if (state.scanIncomplete) {
      displayScanStatus(`scan incomplete (${state.failedScanPages.size} page(s) failed)`);
    }
    updateRetryButtonVisibility();
    refreshCacheInfo();
  }
  async function fastCheckForScanIsNeeded() {
    const savedUserId = loadSavedUserId();
    if (!savedUserId) return false;
    if (String(getIdFromUrl()) !== String(savedUserId)) {
      return document.getElementById("progress")?.textContent !== "new user";
    }
    const favCount = await getFavoritesCount(state.userId);
    if (!Number.isFinite(favCount)) return false;
    state.actualFavCount = favCount;
    state.favCountEstimated = false;
    if (!Number.isFinite(state.favCountOnLastUpdate)) {
      state.favCountOnLastUpdate = favCount;
      return false;
    }
    if (favCount === state.favCountOnLastUpdate) return false;
    state.favCountOnLastUpdate = favCount;
    return true;
  }
  var VISIBILITY_CHECK_MIN_INTERVAL_MS = 12e3;
  var lastVisibilityCheckAt = 0;
  var visibilityCheckInFlight = null;
  function switchedToFavPage() {
    if (!favPageActive || getPageType() !== PageType.FAVORITE_VIEW) return;
    const now = Date.now();
    if (visibilityCheckInFlight) return;
    if (state.scanInProgress) return;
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
  var AUTO_SCAN_INTERVALS = { "5min": 5 * 60 * 1e3, "15min": 15 * 60 * 1e3 };
  async function autoScanCheck() {
    if (!favPageActive || getPageType() !== PageType.FAVORITE_VIEW) return;
    if (document.visibilityState !== "visible") return;
    if (state.scanInProgress) return;
    try {
      const hasNew = await fastCheckForScanIsNeeded();
      if (hasNew && !state.scanInProgress) {
        state.needScan = true;
        state.fullScan = false;
        await scan();
      }
    } catch (err) {
      console.error("Auto-Scan fehlgeschlagen:", err);
    }
  }
  function applyAutoScanSetting() {
    if (state.autoScanTimer) {
      clearInterval(state.autoScanTimer);
      state.autoScanTimer = null;
    }
    const ms = AUTO_SCAN_INTERVALS[state.autoScanInterval];
    if (ms && favPageActive && getPageType() === PageType.FAVORITE_VIEW) {
      state.autoScanTimer = setInterval(autoScanCheck, ms);
    }
  }
  function initAutoScan() {
    const saved = localStorage.getItem("autoScan");
    state.autoScanInterval = saved && AUTO_SCAN_INTERVALS[saved.replace(/"/g, "")] ? saved.replace(/"/g, "") : "off";
    applyAutoScanSetting();
  }
  async function init() {
    createHeaderUI();
    initAutoScan();
    if (!favPageListenersBound) {
      favPageListenersBound = true;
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
    }
    try {
      const pageCount = favoritePageCountFromDocument();
      let favoritesCount = null;
      state.favCountEstimated = false;
      if (pageCount) {
        favoritesCount = pageCount * FAVORITES_PER_PAGE;
        state.favCountEstimated = true;
      } else {
        favoritesCount = await getFavoritesCount(state.userId);
        if (!Number.isFinite(favoritesCount) || favoritesCount < 0) {
          state.actualFavCount = null;
          state.needScan = true;
          state.fullScan = true;
          displayScanStatus("favorites count unavailable \u2013 click Search");
          return;
        }
      }
      state.actualFavCount = favoritesCount;
      if (!state.favCountEstimated) state.favCountOnLastUpdate = favoritesCount;
      const loadedImgs = await new Promise((resolve) => loadAllImagesFromIndexedDB(resolve));
      const removalSet2 = new Set(getRemovalQueue());
      state.loadedImages = loadedImgs.filter((img) => !removalSet2.has(img.id));
      const partial = await loadPartialScan();
      const partialPages = Array.isArray(partial?.loadedPages) ? partial.loadedPages.length : 0;
      if (partial && String(partial.userId) === String(state.userId) && partialPages > 0) {
        state.partialScanInfo = { loaded: partialPages, total: partial.totalPages };
        state.needScan = true;
        state.fullScan = true;
        displayScanStatus(`scan incomplete (${partialPages}/${partial.totalPages}) \u2013 click Search to resume`);
        refreshCacheInfo();
        return;
      }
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
            const countDiffers = !state.favCountEstimated && favoritesCount !== state.prevFavCount;
            if (loadedFirstId !== actualFirstId && !state.fromBack || countDiffers) {
              displayScanStatus("scanned (new)");
              refreshCacheInfo();
            } else {
              state.needScan = false;
              state.allImages = state.loadedImages;
              state.allImageIds = new Set(state.loadedImages.map((img) => img.id));
              displayScanStatus("scanned");
              refreshCacheInfo();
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
  var initializedFavUserId = null;
  async function initFavoritesPage() {
    if (getPageType() !== PageType.FAVORITE_VIEW) return;
    const uid = getIdFromUrl();
    if (!uid) return;
    favPageActive = true;
    if (!document.getElementById("r34-fav-toolbar")) createHeaderUI();
    if (initializedFavUserId === String(uid) && state.userId === String(uid)) {
      initAutoScan();
      return;
    }
    initializedFavUserId = String(uid);
    state.userId = uid;
    loadSavedData();
    initAutoScan();
    await init();
  }
  function deactivateFavoritesPage() {
    if (!favPageActive) return;
    favPageActive = false;
    if (state.autoScanTimer) {
      clearInterval(state.autoScanTimer);
      state.autoScanTimer = null;
    }
    if (state.scanInProgress) cancelScan();
  }
  function refreshFavoritesRoute() {
    if (getPageType() !== PageType.FAVORITE_VIEW) {
      deactivateFavoritesPage();
      return;
    }
    initFavoritesPage().catch((error) => console.error("Favorites-Init fehlgeschlagen:", error));
  }
  function setAutoScanInterval(value) {
    const normalized = AUTO_SCAN_INTERVALS[value] ? value : "off";
    state.autoScanInterval = normalized;
    localStorage.setItem("autoScan", normalized);
    applyAutoScanSetting();
    return normalized;
  }
  function getAutoScanInterval() {
    const saved = localStorage.getItem("autoScan");
    const clean = saved ? saved.replace(/"/g, "") : "";
    return AUTO_SCAN_INTERVALS[clean] ? clean : "off";
  }
  function setupFavoritesEnhancer({ highlight = true, gallery = true } = {}) {
    const type = getPageType();
    if (highlight && type !== PageType.UNKNOWN) {
      try {
        highlightFavs();
      } catch (error) {
        console.error("Favorites-Highlight fehlgeschlagen:", error);
      }
    }
    if (!gallery) return;
    refreshFavoritesRoute();
  }

  // src/panel.js
  var PANEL_TAB_KEY = "r34_panel_tab";
  var ICONS = {
    core: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    performance: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
    visual: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 16l5-5 4 4 3-3 6 6" stroke-linecap="round"/></svg>',
    smartskip: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4" fill="currentColor"/></svg>',
    saved: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
    scroll: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v14"/><path d="M6 12l6 6 6-6"/></svg>',
    eye: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
    favorites: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/></svg>',
    drive: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8.5 5h7L21 15l-3.5 6h-11L3 15z"/><path d="M8.5 5l6.5 11M15.5 5L9 16M3 15h13.5"/></svg>',
    key: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2.5 2.5M14 9l2 2"/></svg>',
    help: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.4"/><circle cx="12" cy="17" r=".8" fill="currentColor"/></svg>',
    lock: '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'
  };
  var FEATURE_GROUPS = [
    {
      id: "core",
      title: "Core",
      icon: ICONS.core,
      keys: ["favoriteOnMouse", "removeDuplicates", "removeAnnoyances", "fixPaginatorLinks", "removePidParameter", "restoreDeletedPost", "infiniteScroll"]
    },
    {
      id: "performance",
      title: "Performance",
      icon: ICONS.performance,
      keys: ["nativeLazyLoading"]
    },
    {
      id: "visual",
      title: "Visual",
      icon: ICONS.visual,
      keys: ["collapsibleHeader", "hideBlacklisted", "hideEmptyThumbSpans", "faviconChanger", "pageIndicator", "removeThumbTitles", "cleanupFavoritesArtifacts", "favoriteMarker", "thumbOverlay", "fastView"]
    },
    {
      id: "tracking",
      title: "Viewed & downloaded",
      icon: ICONS.eye,
      keys: ["trackViewed", "trackDownloaded", "thumbMarks"]
    },
    {
      id: "favorites",
      title: "Favorites",
      icon: ICONS.favorites,
      custom: true,
      keys: ["favoritesEnhancer", "favHighlight", "favGallery"]
    }
  ];
  var DESCRIPTIONS = {
    favoriteOnMouse: "Favorisieren mit Seitentaste (X1)",
    removeDuplicates: "Entfernt doppelte Thumbnails auf der Seite",
    removeAnnoyances: "Entfernt Werbung und st\xF6rende Elemente",
    fixPaginatorLinks: "Repariert defekte Paginierungs-Links",
    removePidParameter: "Entfernt unn\xF6tige PID-Parameter aus URLs",
    restoreDeletedPost: "Stellt gel\xF6schte Posts \xFCber die API wieder her",
    nativeLazyLoading: "Aktiviert natives Lazy Loading f\xFCr Bilder",
    collapsibleHeader: "Header klappt automatisch ein/aus",
    hideBlacklisted: "Versteckt geblacklistete Inhalte",
    hideEmptyThumbSpans: "Entfernt leere Thumbnail-Container",
    faviconChanger: "\xC4ndert das Favicon je nach Seite",
    pageIndicator: "Zeigt aktuelle Seitennummer an",
    removeThumbTitles: "Entfernt Tooltips von Thumbnails",
    cleanupFavoritesArtifacts: "R\xE4umt L\xFCcken/Reste auf Favoriten-Seiten auf",
    favoriteMarker: "Markiert favorisierte Posts auf Suchergebnis-Seiten",
    thumbOverlay: "Zeigt Tags beim Hovern \xFCber Thumbnails",
    infiniteScroll: "L\xE4dt Suchergebnis-Seiten automatisch nach (ersetzt Pagetual)",
    fastView: "\xD6ffnet Posts per Rechtsklick sofort im Overlay (Pfeiltasten, Mausrad)",
    trackViewed: "Merkt sich ge\xF6ffnete Posts lokal und markiert sie mit einem Auge",
    trackDownloaded: "Merkt sich heruntergeladene Posts lokal und markiert sie mit \u2713",
    thumbMarks: "Zeigt die Viewed-/Downloaded-Markierung auf Thumbnails",
    favoritesEnhancer: "Rule34 Favorites Enhancer: highlights favorites, loads all favorites and sorts them in the gallery",
    favHighlight: "Red frame around favorited posts; updates live when you add a favorite",
    favGallery: "Favorites toolbar on your favorites page: sort (Original/Score/Random), scan, search, retry, diff, export/import, cache info"
  };
  var LABELS = {
    fastView: "FastView++ (instant viewer)",
    trackViewed: "Remember viewed posts",
    trackDownloaded: "Remember downloaded posts",
    thumbMarks: "Viewed / downloaded marks on thumbnails",
    favoritesEnhancer: "Favorites Enhancer",
    favHighlight: "Highlight favorites (red frame)",
    favGallery: "Favorites toolbar & gallery scan"
  };
  var featureLabel = (key) => LABELS[key] || key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());
  var setClass = (el, cls, on) => {
    if (!el || !el.classList) return;
    if (on) {
      if (typeof el.classList.toggle === "function") el.classList.toggle(cls, true);
      else if (typeof el.classList.add === "function") el.classList.add(cls);
    } else if (typeof el.classList.remove === "function") {
      el.classList.remove(cls);
    }
  };
  var setupControlPanel = () => {
    GM_addStyle(PANEL_CSS);
    const storedPos = readJson("r34_button_pos", {});
    const savedPos = {
      top: Number.isFinite(Number(storedPos?.top)) ? Number(storedPos.top) : 10,
      left: Number.isFinite(Number(storedPos?.left)) ? Number(storedPos.left) : 162
    };
    const isVisible = safeStorageGet("r34_button_visible") !== "false";
    const toggleBtn = document.createElement("button");
    toggleBtn.type = "button";
    toggleBtn.className = "r34-panel-btn";
    toggleBtn.title = "Open settings (Alt+P hides or shows this button)";
    toggleBtn.setAttribute("aria-label", "Open settings");
    toggleBtn.setAttribute("aria-controls", "r34-panel-overlay");
    toggleBtn.setAttribute("aria-expanded", "false");
    toggleBtn.innerHTML = '<span class="r34-panel-btn-gear">\u2699</span><span class="r34-panel-btn-label">R34 Panel</span>';
    const setPos = (el, left, top) => {
      el.style.setProperty("left", `${left}px`, "important");
      el.style.setProperty("top", `${top}px`, "important");
    };
    setPos(toggleBtn, savedPos.left, savedPos.top);
    const overlay = document.createElement("div");
    overlay.id = "r34-panel-overlay";
    overlay.className = "r34-panel-overlay";
    overlay.style.display = "none";
    const panel = document.createElement("div");
    panel.className = "r34-panel";
    panel.setAttribute("role", "dialog");
    panel.setAttribute("aria-modal", "true");
    panel.setAttribute("aria-label", "Rule34 Combined Scripts settings");
    panel.setAttribute("tabindex", "-1");
    panel.innerHTML = [
      '<aside class="r34-panel-nav">',
      '<div class="r34-panel-brand">',
      '<div class="r34-panel-logo">R34</div>',
      `<div><b>Rule34 Combined</b><span>Settings \xB7 v${VERSION}</span></div>`,
      "</div>",
      "<nav></nav>",
      `<div class="r34-panel-safe">${ICONS.lock}<span>Everything stays in this browser.</span></div>`,
      "</aside>",
      '<section class="r34-panel-main">',
      '<div class="r34-panel-head">',
      "<h2></h2>",
      '<input type="search" class="r34-panel-search" placeholder="Search settings\u2026" aria-label="Search settings" autocomplete="off">',
      '<button type="button" class="r34-panel-x" title="Close (Esc)" aria-label="Close">\u2715</button>',
      "</div>",
      '<div class="r34-panel-body"></div>',
      '<div class="r34-panel-foot">',
      '<span class="r34-panel-dirty" style="display:none">Unsaved changes</span>',
      '<button type="button" class="r34-panel-action r34-cancel">Cancel</button>',
      '<button type="button" class="r34-panel-action r34-primary r34-save">Save &amp; reload</button>',
      "</div>",
      "</section>"
    ].join("");
    overlay.appendChild(panel);
    const nav = panel.querySelector("nav");
    const body = panel.querySelector(".r34-panel-body");
    const heading = panel.querySelector(".r34-panel-head h2");
    const searchBox = panel.querySelector(".r34-panel-search");
    const dirtyNote = panel.querySelector(".r34-panel-dirty");
    const closeBtn = panel.querySelector(".r34-panel-x");
    const cancelBtn = panel.querySelector(".r34-cancel");
    const saveBtn = panel.querySelector(".r34-save");
    const fields = {};
    const tuningFields = {};
    const pages = {};
    const navButtons = {};
    let savedHost = null;
    let apiInput = null;
    let apiStatusEl = null;
    let apiTestBtn = null;
    let apiRemoveBtn = null;
    let driveInput = null;
    let driveStatusEl = null;
    let driveRemoveBtn = null;
    let favStatusEl = null;
    let favAutoScanSel = null;
    let dirty = false;
    let discardArmed = 0;
    let dirtyTimer = null;
    let currentSection = "core";
    let previousBodyOverflow = "";
    try {
      if (typeof sessionStorage !== "undefined") {
        currentSection = sessionStorage.getItem(PANEL_TAB_KEY) || "core";
      }
    } catch {
    }
    const groups = FEATURE_GROUPS.map((group) => ({ ...group, keys: group.keys.slice() }));
    const groupedKeys = new Set(groups.flatMap((group) => group.keys));
    const ungroupedKeys = Object.keys(DEFAULT_CONFIG).filter((key) => !groupedKeys.has(key));
    if (ungroupedKeys.length) groups[0].keys.push(...ungroupedKeys);
    const clearDirtyTimer = () => {
      if (dirtyTimer !== null) {
        clearTimeout(dirtyTimer);
        dirtyTimer = null;
      }
    };
    const markDirty = () => {
      dirty = true;
      clearDirtyTimer();
      discardArmed = 0;
      dirtyNote.textContent = "Unsaved changes";
      dirtyNote.style.display = "";
    };
    const createSwitch = (id, checked, onChange) => {
      const sw = document.createElement("label");
      sw.className = "r34-sw";
      sw.htmlFor = id;
      const input = document.createElement("input");
      input.type = "checkbox";
      input.id = id;
      input.checked = !!checked;
      input.addEventListener("change", onChange);
      const track = document.createElement("span");
      track.className = "r34-sw-track";
      sw.appendChild(input);
      sw.appendChild(track);
      return { sw, input };
    };
    const makeFeatureRow = (key) => {
      const row = document.createElement("div");
      row.className = "r34-panel-row";
      row.dataset.key = key;
      const id = "r34-panel-set-" + key;
      const label = document.createElement("label");
      label.className = "r34-panel-label";
      label.htmlFor = id;
      const title = document.createElement("span");
      title.textContent = featureLabel(key);
      label.appendChild(title);
      if (DESCRIPTIONS[key]) {
        const hint = document.createElement("small");
        hint.textContent = DESCRIPTIONS[key];
        label.appendChild(hint);
      }
      const ctl = document.createElement("div");
      ctl.className = "r34-panel-ctl";
      const { sw, input } = createSwitch(id, CONFIG[key], markDirty);
      input.name = key;
      ctl.appendChild(sw);
      row.appendChild(label);
      row.appendChild(ctl);
      fields[key] = input;
      return row;
    };
    const makeFeaturePage = (group) => {
      const page = document.createElement("div");
      page.className = "r34-panel-page";
      const card = document.createElement("div");
      card.className = "r34-panel-card";
      group.keys.forEach((key) => card.appendChild(makeFeatureRow(key)));
      page.appendChild(card);
      return page;
    };
    const makeActionRow = (key, labelText, hintText, btnId, btnText, onClick) => {
      const row = document.createElement("div");
      row.className = "r34-panel-row";
      row.dataset.key = key;
      const label = document.createElement("div");
      label.className = "r34-panel-label r34-panel-plain-label";
      const title = document.createElement("span");
      title.textContent = labelText;
      label.appendChild(title);
      if (hintText) {
        const hint = document.createElement("small");
        hint.textContent = hintText;
        label.appendChild(hint);
      }
      const ctl = document.createElement("div");
      ctl.className = "r34-panel-ctl";
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = btnId;
      btn.className = "r34-panel-pillbtn";
      btn.textContent = btnText;
      btn.addEventListener("click", onClick);
      ctl.appendChild(btn);
      row.appendChild(label);
      row.appendChild(ctl);
      return row;
    };
    const makeNumberRow = (key, labelText, hintText, limit) => {
      const row = document.createElement("div");
      row.className = "r34-panel-row";
      row.dataset.key = key;
      const inputId = "r34-panel-num-" + key;
      const label = document.createElement("label");
      label.className = "r34-panel-label";
      label.htmlFor = inputId;
      const title = document.createElement("span");
      title.textContent = labelText;
      label.appendChild(title);
      if (hintText) {
        const hint = document.createElement("small");
        hint.textContent = hintText;
        label.appendChild(hint);
      }
      const ctl = document.createElement("div");
      ctl.className = "r34-panel-ctl";
      const input = document.createElement("input");
      input.type = "number";
      input.className = "r34-panel-num";
      input.id = inputId;
      input.name = key;
      input.min = String(limit.min);
      input.max = String(limit.max);
      input.step = String(limit.step);
      input.inputMode = "numeric";
      input.addEventListener("input", markDirty);
      input.addEventListener("change", markDirty);
      const unit = document.createElement("span");
      unit.className = "r34-panel-unit";
      unit.textContent = "px";
      ctl.appendChild(input);
      ctl.appendChild(unit);
      row.appendChild(label);
      row.appendChild(ctl);
      tuningFields[key] = input;
      return row;
    };
    const makeTuningSwitchRow = (key, labelText, hintText) => {
      const row = document.createElement("div");
      row.className = "r34-panel-row";
      row.dataset.key = key;
      const id = "r34-panel-tune-" + key;
      const label = document.createElement("label");
      label.className = "r34-panel-label";
      label.htmlFor = id;
      const title = document.createElement("span");
      title.textContent = labelText;
      label.appendChild(title);
      if (hintText) {
        const hint = document.createElement("small");
        hint.textContent = hintText;
        label.appendChild(hint);
      }
      const ctl = document.createElement("div");
      ctl.className = "r34-panel-ctl";
      const { sw, input } = createSwitch(id, loadTuning()[key], markDirty);
      input.name = key;
      ctl.appendChild(sw);
      row.appendChild(label);
      row.appendChild(ctl);
      tuningFields[key] = input;
      return row;
    };
    const makeScrollPage = () => {
      const page = document.createElement("div");
      page.className = "r34-panel-page";
      const card = document.createElement("div");
      card.className = "r34-panel-card";
      card.appendChild(makeNumberRow(
        "loadDistance",
        "Start loading the next page",
        "Distance before the end of the page at which the next page starts loading.",
        TUNING_LIMITS.loadDistance
      ));
      card.appendChild(makeNumberRow(
        "preloadDistance",
        "Preload distance",
        "Distance before the end of the page at which the next page is preloaded in the background. Set it higher than the load distance.",
        TUNING_LIMITS.preloadDistance
      ));
      card.appendChild(makeTuningSwitchRow(
        "parkEnabled",
        "Unload far-away pages",
        "Park pages far outside the window to save memory. Their height stays, so the scroll position does not jump."
      ));
      card.appendChild(makeNumberRow(
        "parkDistance",
        "Unload distance",
        "Distance outside the window before a page is unloaded.",
        TUNING_LIMITS.parkDistance
      ));
      card.appendChild(makeTuningSwitchRow(
        "pageDividers",
        '"Page N" dividers',
        'Show a small "Page N" line between the loaded pages.'
      ));
      page.appendChild(card);
      return page;
    };
    const setApiStatus = (text, kind) => {
      if (!apiStatusEl) return;
      apiStatusEl.textContent = text;
      apiStatusEl.className = "r34-panel-apikey-status" + (kind ? " r34-panel-apikey-" + kind : "");
    };
    const renderApiState = () => {
      if (!apiStatusEl) return;
      const creds = getStoredCredentialsSync();
      const on = !!(creds.apiKey && creds.userId);
      if (apiTestBtn) apiTestBtn.disabled = !on;
      if (apiRemoveBtn) apiRemoveBtn.disabled = !on;
      if (on) setApiStatus("\u2713 A key is saved in this browser (user ID " + creds.userId + ").", "ok");
      else setApiStatus("No key \u2013 the script uses the normal pages, as always.", "");
    };
    const setDriveStatus = (text, kind) => {
      if (!driveStatusEl) return;
      driveStatusEl.textContent = text;
      driveStatusEl.className = "r34-panel-apikey-status r34-panel-drive-status" + (kind ? " r34-panel-apikey-" + kind : "");
    };
    const renderDriveState = () => {
      if (!driveInput) return;
      const id = loadDriveClientId();
      driveInput.value = id;
      if (driveRemoveBtn) driveRemoveBtn.disabled = !id;
      if (id) setDriveStatus("\u2713 A client ID is saved in this browser (" + id + ").", "ok");
      else setDriveStatus("No client ID \u2013 export and import work locally without it.", "");
    };
    const makeApiPage = () => {
      const page = document.createElement("div");
      page.className = "r34-panel-page";
      const card = document.createElement("div");
      card.className = "r34-panel-card r34-panel-plain r34-panel-api";
      card.innerHTML = [
        '<div class="r34-panel-apihero">',
        `<div class="r34-panel-apiicon">${ICONS.key}</div>`,
        "<div><b>Optional.</b> The script works without a key \u2013 nothing is missing if you leave this empty.</div>",
        "</div>",
        `<div class="r34-panel-cardhead">What it's for</div>`,
        "<p>rule34 offers an API: the same posts as plain data instead of whole web pages. With your key, the script uses it for FastView++ (finding the file) and for restoring deleted posts.</p>",
        "<p>That is far less for rule34 to send \u2013 fewer Cloudflare checks and quicker background work. Anything that does not work through the API uses the normal pages.</p>",
        '<div class="r34-panel-cardhead">Your key</div>',
        "<p>On rule34: <b>My Account \u2192 Options \u2192 API access</b>. Copy the whole line \u2013 it starts with <code>&amp;api_key=</code> \u2013 and paste it here.</p>",
        '<div class="r34-panel-apikey-row">',
        '<input type="password" class="r34-panel-apikey-input" placeholder="&amp;api_key=\u2026&amp;user_id=\u2026" autocomplete="off" spellcheck="false" aria-label="Your rule34 API key line">',
        '<button type="button" class="r34-panel-action r34-primary r34-panel-apikey-save">Save key</button>',
        "</div>",
        '<div class="r34-panel-apikey-status" role="status"></div>',
        '<div class="r34-panel-apikey-actions">',
        '<button type="button" class="r34-panel-pillbtn r34-panel-apikey-test">Test the key</button>',
        '<button type="button" class="r34-panel-pillbtn r34-panel-apikey-remove">Remove key</button>',
        "</div>",
        "<p>Your key is only sent to rule34's own API (api.rule34.xxx) \u2013 nowhere else. It stays in this browser; \u201CRemove key\u201D deletes it right away. rule34's API rules: one key per person, no ads or paywalls.</p>",
        '<p class="r34-panel-api-terms">FastView++ also works without a key (HTML fallback).</p>'
      ].join("");
      apiInput = card.querySelector(".r34-panel-apikey-input");
      apiStatusEl = card.querySelector(".r34-panel-apikey-status");
      apiTestBtn = card.querySelector(".r34-panel-apikey-test");
      apiRemoveBtn = card.querySelector(".r34-panel-apikey-remove");
      const saveKeyBtn = card.querySelector(".r34-panel-apikey-save");
      saveKeyBtn.addEventListener("click", async () => {
        const existing = await getStoredCredentials();
        const parsed = parseApiKeyInput(apiInput.value, existing.userId);
        if (!parsed.ok) {
          const message = parsed.error === "empty" ? "Paste your rule34 API line first." : parsed.error === "user" ? "The line needs a user_id \u2013 copy the whole line from Options." : "That does not look like an API line \u2013 it must contain api_key= and user_id=.";
          setApiStatus(message, "bad");
          return;
        }
        const saved = await saveApiCredentials(parsed.apiKey, parsed.userId);
        if (!saved) {
          setApiStatus("Could not save the key in this browser.", "bad");
          return;
        }
        apiInput.value = "";
        const prompt = document.getElementById("r34-modal-overlay");
        if (prompt && prompt.querySelector && prompt.querySelector("#r34-credential-input")) prompt.remove();
        renderApiState();
        setApiStatus("Saved in this browser. \u201CTest the key\u201D checks it with rule34.", "ok");
      });
      apiInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          saveKeyBtn.click();
        }
      });
      apiTestBtn.addEventListener("click", async () => {
        const creds = await getStoredCredentials();
        if (!creds.apiKey || !creds.userId) {
          renderApiState();
          return;
        }
        apiTestBtn.disabled = true;
        setApiStatus("Asking rule34\u2026", "");
        const ok = await validateCredentials(creds.apiKey, creds.userId);
        setApiStatus(ok ? "\u2713 It works \u2013 rule34 answered." : "rule34 did not accept it. Paste the line from Options again \u2013 or remove the key.", ok ? "ok" : "bad");
        apiTestBtn.disabled = false;
      });
      apiRemoveBtn.addEventListener("click", async () => {
        await removeApiCredentials();
        renderApiState();
        setApiStatus("Key removed. The script uses the normal pages again.", "");
      });
      page.appendChild(card);
      const driveCard = document.createElement("div");
      driveCard.className = "r34-panel-card r34-panel-plain r34-panel-api";
      driveCard.id = "r34-panel-drive-card";
      driveCard.dataset.key = "driveClientId";
      driveCard.innerHTML = [
        '<div class="r34-panel-apihero">',
        `<div class="r34-panel-apiicon">${ICONS.drive}</div>`,
        "<div><b>Optional.</b> Export and import of your favorites cache work locally without Google Drive. A client ID adds Google Drive as a second place to keep the export.</div>",
        "</div>",
        `<div class="r34-panel-cardhead">What it's for</div>`,
        "<p>The Favorites Enhancer can save the favorites cache (JSON export) to your Google Drive and load it back on another computer. No server is involved; the script uses Google Identity Services with your own public OAuth client ID. A client secret is not used and must never be entered here.</p>",
        '<div class="r34-panel-cardhead">Setup (one-time)</div>',
        '<ol class="r34-panel-steps">',
        '<li>Open the <a href="https://console.cloud.google.com/" target="_blank" rel="noopener noreferrer">Google Cloud Console</a> and select or create a project.</li>',
        "<li>Enable <b>Google Drive API</b> under APIs &amp; Services \u2192 Library.</li>",
        "<li>Configure the OAuth consent screen (External), add the scope <code>\u2026/auth/drive.file</code> and add your account as a test user.</li>",
        "<li>Create an <b>OAuth client ID</b> (type \u201CWeb application\u201D) and add <code>https://rule34.xxx</code> as an authorized JavaScript origin.</li>",
        "<li>Paste the client ID (ends with <code>.apps.googleusercontent.com</code>) below and save it.</li>",
        "</ol>",
        '<div class="r34-panel-cardhead">Your Google Drive client ID</div>',
        '<div class="r34-panel-apikey-row">',
        '<input type="text" class="r34-panel-apikey-input r34-panel-drive-input" placeholder="1234567890-abc.apps.googleusercontent.com" autocomplete="off" spellcheck="false" aria-label="Google Drive OAuth client ID">',
        '<button type="button" class="r34-panel-action r34-primary r34-panel-drive-save">Save client ID</button>',
        "</div>",
        '<div class="r34-panel-apikey-status r34-panel-drive-status" role="status"></div>',
        '<div class="r34-panel-apikey-actions">',
        '<button type="button" class="r34-panel-pillbtn r34-panel-drive-remove">Remove client ID</button>',
        "</div>",
        "<p>The client ID is public and stays in this browser (localStorage <code>driveClientId</code>). The access token lives in memory only. Scope <code>drive.file</code> lets the script see only exports it created itself (<code>r34-favorites-*.json</code>).</p>"
      ].join("");
      driveInput = driveCard.querySelector(".r34-panel-drive-input");
      driveStatusEl = driveCard.querySelector(".r34-panel-drive-status");
      driveRemoveBtn = driveCard.querySelector(".r34-panel-drive-remove");
      const saveDriveBtn = driveCard.querySelector(".r34-panel-drive-save");
      saveDriveBtn.addEventListener("click", () => {
        const normalized = normalizeClientId(driveInput.value);
        if (!normalized) {
          setDriveStatus("That does not look like a Google OAuth client ID \u2013 it must end with .apps.googleusercontent.com.", "bad");
          return;
        }
        saveDriveClientId(normalized);
        driveInput.value = normalized;
        renderDriveState();
        setDriveStatus("\u2713 Saved in this browser. \u201CExport favorites\u201D and \u201CImport favorites\u201D can now use Google Drive.", "ok");
      });
      driveInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          e.preventDefault();
          saveDriveBtn.click();
        }
      });
      driveRemoveBtn.addEventListener("click", () => {
        saveDriveClientId("");
        driveInput.value = "";
        renderDriveState();
        setDriveStatus("Client ID removed. Google Drive is off; local export and import still work.", "");
      });
      page.appendChild(driveCard);
      return page;
    };
    const setFavStatus = (text, kind) => {
      if (!favStatusEl) return;
      favStatusEl.textContent = text;
      favStatusEl.className = "r34-panel-apikey-status r34-panel-fav-status" + (kind ? " r34-panel-apikey-" + kind : "");
    };
    const setSelectValue = (sel, value) => {
      if (!sel) return;
      Array.from(sel.querySelectorAll("option")).forEach((opt) => {
        if (opt.value === value) opt.setAttribute("selected", "");
        else opt.removeAttribute("selected");
      });
    };
    const renderFavoritesState = async () => {
      if (!favStatusEl) return;
      if (favAutoScanSel) setSelectValue(favAutoScanSel, getAutoScanInterval());
      try {
        const payload = await idbGet("allImagesPayload");
        const count = Array.isArray(payload?.images) ? payload.images.length : 0;
        const when = payload?.updatedAt ? new Date(payload.updatedAt).toLocaleString() : "never";
        if (state.scanInProgress && state.scanProgress) {
          setFavStatus(`Scanning: ${state.scanProgress.loaded} / ${state.scanProgress.total} pages`, "");
        } else if (state.partialScanInfo) {
          setFavStatus(`Cache: ${count} favorites \xB7 last scan: ${when} \xB7 interrupted scan (${state.partialScanInfo.loaded}/${state.partialScanInfo.total}) \u2013 Scan resumes it`, "");
        } else if (count > 0) {
          setFavStatus(`Cache: ${count} favorites \xB7 last scan: ${when}`, "ok");
        } else {
          setFavStatus("No favorites in the cache yet. Open your favorites page and click \u201CScan all favorites\u201D.", "");
        }
      } catch {
        setFavStatus("Cache: IndexedDB is not available in this browser.", "bad");
      }
    };
    const requireFavPage = () => {
      if (state.userId && getRoute().isFavoritesView) return true;
      setFavStatus("Open your favorites page first (page=favorites&s=view&id=\u2026), then scan.", "bad");
      return false;
    };
    const makeFavoritesPage = (group) => {
      const page = document.createElement("div");
      page.className = "r34-panel-page";
      const card = document.createElement("div");
      card.className = "r34-panel-card";
      group.keys.forEach((key) => card.appendChild(makeFeatureRow(key)));
      page.appendChild(card);
      const actionCard = document.createElement("div");
      actionCard.className = "r34-panel-card";
      actionCard.dataset.key = "favCache";
      favStatusEl = document.createElement("div");
      favStatusEl.className = "r34-panel-apikey-status r34-panel-fav-status";
      favStatusEl.setAttribute("role", "status");
      actionCard.appendChild(favStatusEl);
      actionCard.appendChild(makeActionRow(
        "favScan",
        "Scan all favorites",
        "Loads every favorites page of the user into the local cache (Search button). Needs an open favorites page.",
        "r34-panel-fav-scan",
        "Scan",
        () => {
          if (!requireFavPage()) return;
          setFavStatus("Scan started \u2026", "");
          Promise.resolve(scan()).then(renderFavoritesState).catch(() => setFavStatus("Scan failed.", "bad"));
        }
      ));
      actionCard.appendChild(makeActionRow(
        "favRetry",
        "Retry failed pages",
        "Loads only the pages that failed during the last scan.",
        "r34-panel-fav-retry",
        "Retry",
        () => {
          if (!requireFavPage()) return;
          Promise.resolve(retryFailedPages()).then(renderFavoritesState).catch(() => setFavStatus("Retry failed.", "bad"));
        }
      ));
      actionCard.appendChild(makeActionRow(
        "favCancel",
        "Cancel scan",
        "Stops a running scan. Pages already loaded stay in the cache.",
        "r34-panel-fav-cancel",
        "Cancel",
        () => {
          cancelScan();
          setFavStatus("Scan cancelled.", "");
        }
      ));
      actionCard.appendChild(makeActionRow(
        "favExport",
        "Export favorites",
        "Save the favorites cache as JSON \u2013 locally or to Google Drive.",
        "r34-panel-fav-export",
        "Export",
        () => {
          openExportDialog().catch((error) => setFavStatus("Export failed: " + (error?.message || error), "bad"));
        }
      ));
      actionCard.appendChild(makeActionRow(
        "favImport",
        "Import favorites",
        "Restore the favorites cache from a local file or from Google Drive.",
        "r34-panel-fav-import",
        "Import",
        () => {
          openImportDialog();
        }
      ));
      const autoRow = document.createElement("div");
      autoRow.className = "r34-panel-row";
      autoRow.dataset.key = "favAutoScan";
      const autoLabel = document.createElement("label");
      autoLabel.className = "r34-panel-label";
      autoLabel.htmlFor = "r34-panel-fav-autoscan";
      const autoTitle = document.createElement("span");
      autoTitle.textContent = "Auto-scan";
      autoLabel.appendChild(autoTitle);
      const autoHint = document.createElement("small");
      autoHint.textContent = "Checks in the background for new favorites while a favorites page is open.";
      autoLabel.appendChild(autoHint);
      const autoCtl = document.createElement("div");
      autoCtl.className = "r34-panel-ctl";
      const sel = document.createElement("select");
      sel.id = "r34-panel-fav-autoscan";
      sel.className = "r34-panel-select";
      sel.setAttribute("aria-label", "Auto-scan interval");
      [["off", "Off"], ["5min", "Every 5 minutes"], ["15min", "Every 15 minutes"]].forEach(([value, text]) => {
        const opt = document.createElement("option");
        opt.value = value;
        opt.textContent = text;
        sel.appendChild(opt);
      });
      const autoLabels = { off: "off", "5min": "every 5 minutes", "15min": "every 15 minutes" };
      sel.addEventListener("change", () => {
        const picked = typeof sel.value === "string" && sel.value ? sel.value : Array.from(sel.querySelectorAll("option")).find((opt) => opt.hasAttribute("selected"))?.value || "off";
        const value = setAutoScanInterval(picked);
        setFavStatus(value === "off" ? "Auto-scan off." : `Auto-scan saved: ${autoLabels[value]}.`, "ok");
      });
      autoCtl.appendChild(sel);
      autoRow.appendChild(autoLabel);
      autoRow.appendChild(autoCtl);
      actionCard.appendChild(autoRow);
      favAutoScanSel = sel;
      page.appendChild(actionCard);
      return page;
    };
    const makeSmartSkipPage = () => {
      const page = document.createElement("div");
      page.className = "r34-panel-page";
      const card = document.createElement("div");
      card.className = "r34-panel-card";
      const toggleRow = document.createElement("div");
      toggleRow.className = "r34-panel-row";
      toggleRow.dataset.key = "toggleSkip";
      const toggleLabel = document.createElement("div");
      toggleLabel.className = "r34-panel-label r34-panel-plain-label";
      const toggleTitle = document.createElement("span");
      toggleTitle.textContent = "SmartSkip+ (tag blacklist)";
      const toggleHint = document.createElement("small");
      toggleHint.textContent = "Hide posts that match your blacklist rules. Applies live, no reload.";
      toggleLabel.appendChild(toggleTitle);
      toggleLabel.appendChild(toggleHint);
      const toggleCtl = document.createElement("div");
      toggleCtl.className = "r34-panel-ctl";
      const skipToggleBtn = document.createElement("button");
      skipToggleBtn.type = "button";
      skipToggleBtn.id = "toggleSkip";
      skipToggleBtn.className = "r34-panel-pillbtn";
      skipToggleBtn.textContent = TAG.getEnabled() ? "Disable \u{1F534}" : "Enable \u{1F7E2}";
      skipToggleBtn.addEventListener("click", () => {
        TAG.toggle();
      });
      toggleCtl.appendChild(skipToggleBtn);
      toggleRow.appendChild(toggleLabel);
      toggleRow.appendChild(toggleCtl);
      card.appendChild(toggleRow);
      const lockedHint = document.createElement("div");
      lockedHint.id = "skipLockedHint";
      lockedHint.className = "r34-panel-hint";
      lockedHint.style.display = "none";
      lockedHint.textContent = "\u{1F512} Tag-Hider is disabled on this page (post view / your own favorites). Rules stay active on other pages.";
      card.appendChild(lockedHint);
      card.appendChild(makeActionRow("editTags", "Blacklist rules", "One rule per line \u2013 AND, OR, NOT and wildcards.", "editTags", "Edit Rules", (e) => {
        if (e && typeof e.preventDefault === "function") e.preventDefault();
        TAG.openRules();
      }));
      card.appendChild(makeActionRow("importCookie", "Import from cookie", "Take tags from the site cookie tag_blacklist.", "importCookie", "Import Cookie", (e) => {
        if (e && typeof e.preventDefault === "function") e.preventDefault();
        TAG.openCookie();
      }));
      page.appendChild(card);
      return page;
    };
    const makeSavedPage = () => {
      const page = document.createElement("div");
      page.className = "r34-panel-page";
      const card = document.createElement("div");
      card.className = "r34-panel-card";
      savedHost = document.createElement("div");
      card.appendChild(savedHost);
      page.appendChild(card);
      return page;
    };
    const renderSavedSearches = () => {
      if (!savedHost) return;
      savedHost.innerHTML = "";
      const saved = getSavedSearches();
      if (!saved.length) {
        const empty = document.createElement("div");
        empty.className = "r34-panel-empty";
        empty.innerHTML = "<b>No saved searches yet.</b><br>Use \u201CSave this search\u201D on the end card at the bottom of the infinite scroll to keep a search here.";
        savedHost.appendChild(empty);
        return;
      }
      const list = document.createElement("div");
      list.className = "r34-saved-list";
      saved.slice().reverse().forEach((entry) => {
        const row = document.createElement("div");
        row.className = "r34-saved-row";
        const link = document.createElement("a");
        link.href = entry.url;
        link.textContent = labelForSavedSearch(entry);
        link.title = entry.url;
        row.appendChild(link);
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "r34-saved-remove";
        remove.textContent = "\u2715";
        remove.title = "Remove saved search";
        remove.setAttribute("aria-label", "Remove saved search");
        remove.addEventListener("click", (e) => {
          if (e && typeof e.preventDefault === "function") e.preventDefault();
          removeSavedSearch(entry.url);
        });
        row.appendChild(remove);
        list.appendChild(row);
      });
      savedHost.appendChild(list);
    };
    const makeHelpPage = () => {
      const page = document.createElement("div");
      page.className = "r34-panel-page";
      const card = document.createElement("div");
      card.className = "r34-panel-card r34-panel-plain";
      card.innerHTML = [
        '<div class="r34-panel-cardhead">About</div>',
        `<p><b>Rule34 Combined Scripts</b> v${VERSION} \u2013 SmartSkip+, infinite scroll, hover tags and page tweaks for rule34.xxx.</p>`,
        '<div class="r34-panel-cardhead">Shortcuts</div>',
        '<p><span class="r34-panel-keys"><kbd>Alt</kbd> + <kbd>P</kbd></span> shows or hides the panel button. A right-click on the button hides it completely \u2013 <span class="r34-panel-keys"><kbd>Alt</kbd> + <kbd>P</kbd></span> brings it back.</p>',
        '<div class="r34-panel-cardhead">SmartSkip+</div>',
        "<p>Turn the blacklist on or off and edit your rules in the SmartSkip+ section. Changes apply live, no reload needed.</p>",
        '<div class="r34-panel-cardhead">FastView++</div>',
        "<p>Right-click a thumbnail to open the post in the overlay. Use the arrow keys or the mouse wheel to move on; right-click or Esc closes it. The Download button marks the post as downloaded.</p>",
        '<div class="r34-panel-cardhead">Viewed &amp; downloaded</div>',
        "<p>Opened posts get an eye mark, downloaded posts a green check on the thumbnail. Both lists stay in this browser.</p>",
        '<div class="r34-panel-cardhead">Favorites</div>',
        "<p>The integrated Rule34 Favorites Enhancer highlights favorited posts with a red frame and adds a toolbar on your favorites page: sort by Original, Score or Random, scan all favorites pages into the local cache, show only new favorites, export or import the cache (local file or Google Drive) and open the cache info with auto-scan.</p>",
        '<div class="r34-panel-cardhead">API key &amp; Google Drive</div>',
        "<p>In \u201CAPI key &amp; Drive\u201D you can paste your rule34 API access line (optional; used for FastView++, restoring deleted posts and filling in missing scores) and your own Google OAuth client ID for Drive export/import. Both stay in this browser. The rule34 key is only sent to api.rule34.xxx.</p>",
        '<p class="r34-panel-ver">All settings stay in this browser.</p>'
      ].join("");
      page.appendChild(card);
      return page;
    };
    const SECTIONS = groups.map((group) => ({
      id: group.id,
      title: group.title,
      icon: group.icon,
      build: () => group.custom ? makeFavoritesPage(group) : makeFeaturePage(group)
    })).concat([
      { id: "scroll", title: "Infinite scroll", icon: ICONS.scroll, build: makeScrollPage },
      { id: "api", title: "API key & Drive", icon: ICONS.key, build: makeApiPage },
      { id: "smartskip", title: "SmartSkip+", icon: ICONS.smartskip, build: makeSmartSkipPage },
      { id: "saved", title: "Saved searches", icon: ICONS.saved, build: makeSavedPage },
      { id: "help", title: "Help", icon: ICONS.help, build: makeHelpPage }
    ]);
    SECTIONS.forEach((sec) => {
      pages[sec.id] = sec.build();
      const btn = document.createElement("button");
      btn.type = "button";
      btn.innerHTML = sec.icon + "<span></span>";
      const span = btn.querySelector("span");
      if (span) span.textContent = sec.title;
      btn.addEventListener("click", () => {
        searchBox.value = "";
        showSection(sec.id);
      });
      navButtons[sec.id] = btn;
      nav.appendChild(btn);
    });
    function showSection(id) {
      if (!pages[id]) id = "core";
      currentSection = id;
      Object.keys(navButtons).forEach((key) => setClass(navButtons[key], "r34-on", key === id));
      body.innerHTML = "";
      body.appendChild(pages[id]);
      body.scrollTop = 0;
      const sec = SECTIONS.find((s) => s.id === id);
      heading.textContent = sec ? sec.title : "";
      try {
        if (typeof sessionStorage !== "undefined") sessionStorage.setItem(PANEL_TAB_KEY, id);
      } catch {
      }
      if (id === "saved") renderSavedSearches();
      if (id === "favorites") renderFavoritesState();
      if (id === "api") {
        renderApiState();
        renderDriveState();
      }
      TAG.updatePanelState();
    }
    const searchIndex = [];
    groups.forEach((group) => {
      group.keys.forEach((key) => {
        const label = featureLabel(key);
        const hint = DESCRIPTIONS[key] || "";
        searchIndex.push({
          sec: group.id,
          key,
          label,
          hint,
          text: [label, hint, group.title, key].join(" ").toLowerCase()
        });
      });
    });
    [
      { sec: "smartskip", key: "toggleSkip", label: "SmartSkip+ toggle", hint: "Turn the tag blacklist on or off" },
      { sec: "smartskip", key: "editTags", label: "Edit blacklist rules", hint: "Rules with AND / OR / NOT and wildcards" },
      { sec: "smartskip", key: "importCookie", label: "Import cookie", hint: "Import tags from your tag_blacklist cookie" },
      { sec: "scroll", key: "loadDistance", label: "Start loading the next page", hint: "Distance before the page end at which the next page starts loading (px)" },
      { sec: "scroll", key: "preloadDistance", label: "Preload distance", hint: "Distance before the page end at which the next page is preloaded (px)" },
      { sec: "scroll", key: "parkEnabled", label: "Unload far-away pages", hint: "Park pages far outside the window to save memory" },
      { sec: "scroll", key: "parkDistance", label: "Unload distance", hint: "Distance outside the window before a page is unloaded (px)" },
      { sec: "scroll", key: "pageDividers", label: "Page N dividers", hint: "Show a small Page N line between the loaded pages" },
      { sec: "favorites", key: "favScan", label: "Scan all favorites", hint: "Load all favorites pages into the cache (favorites page)" },
      { sec: "favorites", key: "favRetry", label: "Retry failed pages", hint: "Load only the favorites pages that failed" },
      { sec: "favorites", key: "favCancel", label: "Cancel scan", hint: "Stop a running favorites scan" },
      { sec: "favorites", key: "favExport", label: "Export favorites", hint: "Save the favorites cache locally or to Google Drive" },
      { sec: "favorites", key: "favImport", label: "Import favorites", hint: "Restore the favorites cache from a file or Google Drive" },
      { sec: "favorites", key: "favAutoScan", label: "Auto-scan favorites", hint: "Check for new favorites every 5 or 15 minutes" },
      { sec: "favorites", key: "favCache", label: "Favorites cache", hint: "Cache size and last scan status" },
      { sec: "api", key: null, label: "API key (optional)", hint: "Save, test or remove your rule34 API key \u2013 only sent to rule34" },
      { sec: "api", key: "driveClientId", label: "Google Drive client ID", hint: "OAuth client ID for Drive export and import (optional)" },
      { sec: "saved", key: null, label: "Saved searches", hint: "Open or remove saved searches" },
      { sec: "help", key: null, label: "Help", hint: "Shortcuts and about this panel" }
    ].forEach((item) => {
      searchIndex.push({ ...item, text: [item.label, item.hint, item.sec].join(" ").toLowerCase() });
    });
    function showSearch(query) {
      const words = String(query || "").toLowerCase().split(/\s+/).filter(Boolean);
      if (!words.length) {
        showSection(currentSection);
        return;
      }
      const hits = searchIndex.filter((it) => words.every((w) => it.text.includes(w)));
      const list = document.createElement("div");
      list.className = "r34-panel-card r34-panel-results";
      if (!hits.length) {
        const none = document.createElement("p");
        none.className = "r34-panel-nohit";
        none.textContent = "Nothing found \u2013 try another word.";
        list.appendChild(none);
      }
      hits.forEach((it) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "r34-panel-hit";
        const title = document.createElement("b");
        title.textContent = it.label;
        const hint = document.createElement("small");
        hint.textContent = it.hint || "";
        const where = document.createElement("em");
        const secInfo = SECTIONS.find((s) => s.id === it.sec);
        where.textContent = secInfo ? secInfo.title : it.sec;
        btn.appendChild(title);
        btn.appendChild(hint);
        btn.appendChild(where);
        btn.addEventListener("click", () => {
          searchBox.value = "";
          showSection(it.sec);
          if (!it.key) return;
          const row = body.querySelector('[data-key="' + it.key + '"]');
          if (!row) return;
          if (typeof row.scrollIntoView === "function") {
            try {
              row.scrollIntoView({ block: "center" });
            } catch {
            }
          }
          setClass(row, "r34-panel-flash", false);
          setClass(row, "r34-panel-flash", true);
          const ctl = row.querySelector("input, button");
          if (ctl && typeof ctl.focus === "function") {
            try {
              ctl.focus({ preventScroll: true });
            } catch {
            }
          }
        });
        list.appendChild(btn);
      });
      heading.textContent = hits.length + (hits.length === 1 ? " result" : " results");
      Object.keys(navButtons).forEach((key) => setClass(navButtons[key], "r34-on", false));
      body.innerHTML = "";
      body.appendChild(list);
      body.scrollTop = 0;
    }
    const isOpen = () => overlay.style.display !== "none";
    const resetDirtyState = () => {
      clearDirtyTimer();
      dirty = false;
      discardArmed = 0;
      dirtyNote.style.display = "none";
      dirtyNote.textContent = "Unsaved changes";
    };
    const syncDraft = () => {
      Object.keys(fields).forEach((key) => {
        fields[key].checked = !!CONFIG[key];
      });
      const tuning = loadTuning();
      Object.keys(tuningFields).forEach((key) => {
        const input = tuningFields[key];
        if (!input) return;
        if (input.type === "checkbox") input.checked = !!tuning[key];
        else input.value = String(tuning[key]);
      });
      if (apiInput) apiInput.value = "";
      if (driveInput) driveInput.value = loadDriveClientId();
      resetDirtyState();
      searchBox.value = "";
    };
    const closePanel = () => {
      const wasOpen = isOpen();
      overlay.style.display = "none";
      toggleBtn.setAttribute("aria-expanded", "false");
      if (wasOpen) document.body.style.overflow = previousBodyOverflow;
      resetDirtyState();
      if (wasOpen && document.body.contains(toggleBtn) && typeof toggleBtn.focus === "function") {
        try {
          toggleBtn.focus({ preventScroll: true });
        } catch {
        }
      }
    };
    const closeAsked = () => {
      if (dirty && Date.now() - discardArmed > 4e3) {
        discardArmed = Date.now();
        dirtyNote.style.display = "";
        dirtyNote.textContent = "Unsaved changes \u2013 Save, or press Esc again to throw them away";
        clearDirtyTimer();
        const armedAt = discardArmed;
        dirtyTimer = setTimeout(() => {
          dirtyTimer = null;
          if (dirty && discardArmed === armedAt) dirtyNote.textContent = "Unsaved changes";
        }, 4e3);
        return;
      }
      closePanel();
    };
    const openPanel = () => {
      if (isOpen()) return;
      syncDraft();
      renderSavedSearches();
      previousBodyOverflow = document.body.style.overflow || "";
      document.body.style.overflow = "hidden";
      overlay.style.display = "flex";
      toggleBtn.setAttribute("aria-expanded", "true");
      showSection(currentSection);
      TAG.updatePanelState();
      if (typeof panel.focus === "function") {
        try {
          panel.focus({ preventScroll: true });
        } catch {
        }
      }
    };
    closeBtn.addEventListener("click", closePanel);
    cancelBtn.addEventListener("click", closePanel);
    saveBtn.addEventListener("click", () => {
      const newConfig = {};
      Object.keys(DEFAULT_CONFIG).forEach((key) => {
        newConfig[key] = fields[key] ? !!fields[key].checked : !!CONFIG[key];
      });
      safeStorageSet("r34_feature_flags", JSON.stringify(newConfig));
      const nextTuning = {};
      Object.keys(tuningFields).forEach((key) => {
        const input = tuningFields[key];
        if (!input) return;
        nextTuning[key] = input.type === "checkbox" ? !!input.checked : Number(input.value);
      });
      saveTuning(nextTuning);
      try {
        if (typeof location !== "undefined" && typeof location.reload === "function") location.reload();
      } catch {
      }
    });
    searchBox.addEventListener("input", () => showSearch(searchBox.value));
    searchBox.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        e.preventDefault();
        const first = body.querySelector(".r34-panel-hit");
        if (first && typeof first.click === "function") first.click();
      }
    });
    overlay.addEventListener("mousedown", (e) => {
      if (e.target === overlay) closeAsked();
    });
    window.addEventListener("r34th:saved-searches", renderSavedSearches);
    let suppressNextPanelClick = false;
    toggleBtn.addEventListener("click", () => {
      if (suppressNextPanelClick) {
        suppressNextPanelClick = false;
        return;
      }
      if (isOpen()) closePanel();
      else openPanel();
    });
    toggleBtn.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      const rect = toggleBtn.getBoundingClientRect();
      const shiftX = e.clientX - rect.left;
      const shiftY = e.clientY - rect.top;
      const startX = e.pageX;
      const startY = e.pageY;
      let hasMoved = false;
      const dragThreshold = 5;
      const moveAt = (pageX, pageY) => {
        setPos(toggleBtn, pageX - shiftX, pageY - shiftY);
      };
      const onMouseMove = (moveEvent) => {
        if (!hasMoved && Math.hypot(moveEvent.pageX - startX, moveEvent.pageY - startY) < dragThreshold) return;
        hasMoved = true;
        suppressNextPanelClick = true;
        moveAt(moveEvent.pageX, moveEvent.pageY);
      };
      const onMouseUp = () => {
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("mouseup", onMouseUp);
        if (!hasMoved) {
          suppressNextPanelClick = false;
          return;
        }
        safeStorageSet("r34_button_pos", JSON.stringify({
          top: parseInt(toggleBtn.style.top, 10) || 0,
          left: parseInt(toggleBtn.style.left, 10) || 0
        }));
        setTimeout(() => {
          suppressNextPanelClick = false;
        }, 250);
      };
      document.addEventListener("mousemove", onMouseMove);
      document.addEventListener("mouseup", onMouseUp);
    });
    toggleBtn.ondragstart = () => false;
    const hidePanelCompletely = () => {
      closePanel();
      toggleBtn.remove();
      overlay.remove();
      safeStorageSet("r34_button_visible", "false");
    };
    toggleBtn.addEventListener("contextmenu", (e) => {
      e.preventDefault();
      hidePanelCompletely();
    });
    document.addEventListener("keydown", (e) => {
      const key = typeof e.key === "string" ? e.key : "";
      if (e.altKey && key.toLowerCase() === "p" && !isTyping()) {
        e.preventDefault();
        const isNowVisible = document.body.contains(toggleBtn);
        if (isNowVisible) {
          closePanel();
          toggleBtn.remove();
          overlay.remove();
          safeStorageSet("r34_button_visible", "false");
        } else {
          document.body.appendChild(toggleBtn);
          document.body.appendChild(overlay);
          safeStorageSet("r34_button_visible", "true");
        }
        return;
      }
      if (key === "Escape" && isOpen()) {
        if (document.querySelector(".r34-modal-overlay") || document.querySelector("#r34th-cf-overlay") || document.querySelector(".r34-fav-modal-overlay")) return;
        if (typeof e.stopPropagation === "function") e.stopPropagation();
        const active = document.activeElement;
        if (active && active.classList && active.classList.contains("r34-panel-search") && active.value) {
          e.preventDefault();
          active.value = "";
          showSearch("");
          return;
        }
        closeAsked();
      }
    });
    if (isVisible) {
      document.body.appendChild(toggleBtn);
      document.body.appendChild(overlay);
    }
    TAG.updatePanelState();
  };

  // src/page-queue.js
  var REQUEST_TIMEOUT_MS2 = 12e3;
  var BG_PER_MINUTE = 20;
  var CF_PAUSE_MS = 3 * 60 * 1e3;
  var CF_SLOW_MS = 10 * 60 * 1e3;
  var CF_FRAME_MS = 15 * 60 * 1e3;
  var PAGE_KINDS = {
    action: { prio: 0, gap: 0, label: "action" },
    popup: { prio: 0, gap: 250, label: "popup" },
    scroll: { prio: 1, gap: 400, label: "scrolling" },
    preload: { prio: 3, gap: 900, label: "preload" },
    hover: { prio: 3, gap: 1e3, label: "hover" }
  };
  var CF_CHECK_MARKS = /_cf_chl_opt|id="challenge-form"|id="challenge-stage"|cf-browser-verification|Enable JavaScript and cookies to continue/i;
  var RULE34_PAGE_PARTS = /id="tag-sidebar"|class="image-list|id="image"|id="post-list"|id="paginator"/i;
  var isCloudflareCheck = (status, html, mitigated = false) => {
    const text = html || "";
    if (RULE34_PAGE_PARTS.test(text)) return false;
    if (mitigated) return true;
    if (/<title>[^<]*\bCAPTCHA\b/i.test(text)) return true;
    if (/<title>\s*(Just a moment|Attention Required|Einen Moment|Nur einen Moment|Un instant|Un momento|Um momento|Even geduld)/i.test(text)) return true;
    if (CF_CHECK_MARKS.test(text)) return true;
    const errorStatus = status === 403 || status === 429 || status === 503;
    return errorStatus && /cf-chl-|cf_chl_|challenge-form|cf-browser-verification/i.test(text);
  };
  var requestHtml = async (url, {
    signal,
    timeoutMs = REQUEST_TIMEOUT_MS2,
    fetchImpl = (...args) => fetch(...args)
  } = {}) => {
    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, timeoutMs);
    const onAbort = () => controller.abort();
    if (signal) {
      if (signal.aborted) controller.abort();
      else signal.addEventListener("abort", onAbort, { once: true });
    }
    try {
      const res = await fetchImpl(url, { credentials: "include", signal: controller.signal });
      const html = await res.text();
      let mitigated = false;
      try {
        mitigated = /challenge/i.test(res.headers?.get?.("cf-mitigated") || "");
      } catch {
      }
      return { status: res.status, ok: !!res.ok, html, url: res.url || url, mitigated };
    } catch (error) {
      if (timedOut) throw new Error("Request timeout after " + timeoutMs + " ms", { cause: error });
      throw error;
    } finally {
      clearTimeout(timer);
      if (signal) signal.removeEventListener("abort", onAbort);
    }
  };
  var loadViaFrame = (url, timeoutMs = 15e3) => new Promise((resolve, reject) => {
    if (typeof document === "undefined" || !document.body || typeof window === "undefined" || typeof window.requestAnimationFrame !== "function") {
      reject(new Error("frame fallback unavailable"));
      return;
    }
    const frame = document.createElement("iframe");
    frame.setAttribute("sandbox", "allow-same-origin allow-scripts");
    frame.setAttribute("aria-hidden", "true");
    frame.tabIndex = -1;
    frame.style.cssText = "position:fixed;left:-10000px;top:0;width:1024px;height:768px;border:0;visibility:hidden;pointer-events:none;";
    let done = false;
    let timer = 0;
    let to = 0;
    const finish = (ok, value) => {
      if (done) return;
      done = true;
      clearInterval(timer);
      clearTimeout(to);
      try {
        frame.src = "about:blank";
      } catch {
      }
      try {
        frame.remove();
      } catch {
      }
      if (ok) resolve(value);
      else reject(value);
    };
    const grab = () => {
      try {
        const doc = frame.contentDocument;
        if (!doc || doc.URL === "about:blank" || doc.readyState === "loading" || !doc.body) return;
        const html = doc.documentElement.outerHTML;
        if (html.length > 500 || doc.readyState === "complete") finish(true, html);
      } catch (error) {
        finish(false, error);
      }
    };
    timer = setInterval(grab, 60);
    to = setTimeout(() => finish(false, new Error("frame load timed out")), timeoutMs);
    frame.addEventListener("load", grab);
    frame.src = url;
    document.body.appendChild(frame);
  });
  var queueError = (message, flags = {}) => Object.assign(new Error(message), flags);
  var resolveUrl = (url) => {
    try {
      return new URL(url, typeof location !== "undefined" ? location.href : void 0).href;
    } catch {
      return String(url);
    }
  };
  var PageQueue = class {
    constructor({
      request: request2 = requestHtml,
      frameLoader = loadViaFrame,
      fetchImpl,
      kinds = PAGE_KINDS,
      bgPerMinute = BG_PER_MINUTE,
      cfPauseMs = CF_PAUSE_MS,
      cfSlowMs = CF_SLOW_MS,
      cfFrameMs = CF_FRAME_MS,
      now = Date.now,
      setTimeout: schedule = setTimeout,
      clearTimeout: cancel = clearTimeout,
      onCloudflare = null
    } = {}) {
      this.request = fetchImpl ? (url, opts) => request2(url, { ...opts, fetchImpl }) : request2;
      this.frameLoader = frameLoader;
      this.kinds = kinds;
      this.bgPerMinute = bgPerMinute;
      this.cfPauseMs = cfPauseMs;
      this.cfSlowMs = cfSlowMs;
      this.cfFrameMs = cfFrameMs;
      this.now = now;
      this.schedule = schedule;
      this.cancel = cancel;
      this.onCloudflare = onCloudflare;
      this._queue = [];
      this._activeJob = null;
      this._timer = null;
      this._jobSeq = 0;
      this._lastStartAt = -Infinity;
      this._lastDoneAt = -Infinity;
      this._log = [];
      this._pausedUntil = 0;
      this._slowUntil = 0;
      this._frameUntil = 0;
    }
    _kind(kind) {
      return this.kinds[kind] || this.kinds.scroll || { prio: 2, gap: 500, label: kind || "page" };
    }
    isPaused() {
      return this.now() < this._pausedUntil;
    }
    isSlow() {
      return this.now() < this._slowUntil;
    }
    isFrameMode() {
      return this.now() < this._frameUntil;
    }
    pauseRemaining() {
      return Math.max(0, this._pausedUntil - this.now());
    }
    isIdle() {
      return !this._activeJob && this._queue.length === 0 && !this._timer;
    }
    getState() {
      return {
        queued: this._queue.length,
        active: !!this._activeJob,
        paused: this.isPaused(),
        slow: this.isSlow(),
        frameMode: this.isFrameMode(),
        pausedUntil: this._pausedUntil,
        slowUntil: this._slowUntil,
        frameUntil: this._frameUntil
      };
    }
    // Für Tests/Aufräumen: Warteschlange/Timer/Log/Pausen zurücksetzen,
    // ohne einen eventuell laufenden Job anzufassen.
    resetState() {
      if (this._timer) {
        this.cancel(this._timer);
        this._timer = null;
      }
      for (const job of this._queue.splice(0)) job.reject(queueError("reset", { cancelled: true }));
      this._pausedUntil = 0;
      this._slowUntil = 0;
      this._frameUntil = 0;
      this._lastStartAt = -Infinity;
      this._lastDoneAt = -Infinity;
      this._log = [];
    }
    markCloudflarePassed() {
      const now = this.now();
      const wasPaused = now < this._pausedUntil;
      const wasSlow = now < this._slowUntil;
      this._pausedUntil = 0;
      if (wasPaused || wasSlow) this._slowUntil = now + this.cfSlowMs;
      this._kick();
    }
    loadPage(url, kind = "popup", opts = {}) {
      const abs = resolveUrl(url);
      const def = this._kind(kind);
      this._prune();
      const active = this._activeJob;
      const existing = this._queue.find((job2) => job2.url === abs && this._stillWanted(job2)) || (active && active.url === abs && this._stillWanted(active) ? active : null);
      if (existing) {
        if (def.prio < existing.prio) {
          existing.prio = def.prio;
          existing.kind = kind;
        }
        if (!opts.wanted) existing.wanted = null;
        const ms = opts.timeoutMs || opts.ms || REQUEST_TIMEOUT_MS2;
        if (ms > existing.ms) existing.ms = ms;
        if (!existing.signal && opts.signal) existing.signal = opts.signal;
        this._kick();
        return existing.promise;
      }
      let job;
      const promise = new Promise((resolve, reject) => {
        job = {
          url: abs,
          kind,
          prio: def.prio,
          n: ++this._jobSeq,
          wanted: opts.wanted || null,
          signal: opts.signal || null,
          ms: opts.timeoutMs || opts.ms || REQUEST_TIMEOUT_MS2,
          resolve,
          reject
        };
      });
      job.promise = promise;
      this._queue.push(job);
      this._kick();
      return promise;
    }
    _stillWanted(job) {
      if (job.signal && job.signal.aborted) return false;
      if (!job.wanted) return true;
      try {
        return !!job.wanted();
      } catch {
        return false;
      }
    }
    _prune() {
      const now = this.now();
      for (let i = this._queue.length - 1; i >= 0; i--) {
        const job = this._queue[i];
        let reason = null;
        if (!this._stillWanted(job)) reason = queueError("no longer needed", { cancelled: true });
        else if (this.isPaused() && this._kind(job.kind).prio >= 2) {
          reason = queueError("waiting for the Cloudflare check", { paused: true });
        }
        if (reason) {
          this._queue.splice(i, 1);
          job.reject(reason);
        }
      }
      this._log = this._log.filter((p) => now - p.at < 6e5);
    }
    _extrasWait(now) {
      const cap = this.isSlow() ? this.bgPerMinute / 2 : this.bgPerMinute;
      const recent = this._log.filter((p) => p.prio >= 3 && now - p.at < 6e4);
      if (!recent.length || recent.length < cap) return 0;
      return Math.max(0, recent[recent.length - cap].at + 6e4 - now);
    }
    _waitFor(job, now) {
      const def = this._kind(job.kind);
      const baseGap = def.gap;
      const gap = this.isSlow() ? baseGap * 2.5 + 500 : baseGap;
      const from = def.prio <= 1 ? this._lastStartAt : Math.max(this._lastStartAt, this._lastDoneAt);
      const gapWait = Math.max(0, from + gap - now);
      const extraWait = def.prio >= 3 ? this._extrasWait(now) : 0;
      return Math.max(gapWait, extraWait);
    }
    _kick() {
      if (this._activeJob) return;
      if (this._timer) {
        this.cancel(this._timer);
        this._timer = null;
      }
      if (!this._queue.length) return;
      this._pump();
    }
    _pump() {
      if (this._activeJob || this._timer) return;
      this._prune();
      if (!this._queue.length) return;
      this._queue.sort((a, b) => a.prio - b.prio || a.n - b.n);
      const job = this._queue[0];
      const now = this.now();
      const pauseWait = this.isPaused() ? this._pausedUntil - now : 0;
      const wait = Math.max(this._waitFor(job, now), pauseWait);
      if (wait > 0) {
        this._timer = this.schedule(() => {
          this._timer = null;
          this._pump();
        }, wait);
        return;
      }
      this._queue.shift();
      this._activeJob = job;
      this._run(job);
    }
    async _fetchJob(job) {
      if (this.isFrameMode()) {
        let html;
        try {
          html = await this.frameLoader(job.url, job.ms);
        } catch (error) {
          this._pauseForCloudflare(job);
          throw queueError("Cloudflare check (frame failed)", { cloudflare: true, cause: error });
        }
        if (isCloudflareCheck(200, html)) {
          this._pauseForCloudflare(job);
          throw queueError("Cloudflare check (HTTP 200)", { cloudflare: true });
        }
        return { status: 200, ok: true, html, url: job.url };
      }
      const page = await this.request(job.url, { timeoutMs: job.ms, signal: job.signal || void 0 });
      if (isCloudflareCheck(page.status, page.html, page.mitigated)) {
        let viaFrame = null;
        try {
          viaFrame = await this.frameLoader(job.url, job.ms);
        } catch {
        }
        if (viaFrame && !isCloudflareCheck(200, viaFrame)) {
          this._frameUntil = this.now() + this.cfFrameMs;
          return { status: 200, ok: true, html: viaFrame, url: job.url };
        }
        this._pauseForCloudflare(job);
        throw queueError("Cloudflare check (HTTP " + page.status + ")", { cloudflare: true });
      }
      return { status: page.status, ok: page.ok, html: page.html, url: page.url || job.url };
    }
    _pauseForCloudflare(job) {
      const now = this.now();
      this._frameUntil = 0;
      this._pausedUntil = now + this.cfPauseMs;
      this._slowUntil = this._pausedUntil + this.cfSlowMs;
      if (typeof this.onCloudflare === "function") {
        try {
          this.onCloudflare({ url: job.url, kind: job.kind, queue: this });
        } catch (error) {
          console.debug("[PageQueue] onCloudflare:", error);
        }
      }
    }
    async _run(job) {
      this._lastStartAt = this.now();
      const def = this._kind(job.kind);
      this._log.push({ at: this._lastStartAt, prio: def.prio, kind: job.kind });
      try {
        const result = await this._fetchJob(job);
        job.resolve(result);
      } catch (error) {
        job.reject(error);
      } finally {
        this._lastDoneAt = this.now();
        if (this._activeJob === job) this._activeJob = null;
        this._kick();
      }
    }
  };
  var defaultQueue = null;
  var getPageQueue = () => {
    if (!defaultQueue) defaultQueue = new PageQueue();
    return defaultQueue;
  };
  var loadPage = (url, kind = "popup", opts = {}) => getPageQueue().loadPage(url, kind, opts);
  var markCloudflarePassed = () => getPageQueue().markCloudflarePassed();

  // src/overlay-parser.js
  var CATEGORY_COLORS = {
    artist: "#ffa500",
    copyright: "#b06fdb",
    character: "#6fdb6f",
    metadata: "#ffd700",
    deprecated: "#ff6b6b",
    lore: "#6cf",
    general: "#ddd"
  };
  var CATEGORY_ORDER = ["artist", "copyright", "character", "metadata", "deprecated", "lore", "general"];
  var categoryFromEl = (el) => {
    if (!el) return null;
    let cls = "";
    try {
      cls = (typeof el.className === "string" ? el.className : el.getAttribute ? el.getAttribute("class") : "") || "";
    } catch {
    }
    const m = cls.match(/tag-type-([a-z]+)/);
    return m && CATEGORY_COLORS[m[1]] ? m[1] : null;
  };
  function extractSidebarTags(doc) {
    if (!doc || typeof doc.querySelectorAll !== "function") return [];
    const lis = doc.querySelectorAll('#tag-sidebar li.tag, #tag-sidebar li[class*="tag-type"]');
    const tags = [];
    Array.from(lis).forEach((li) => {
      const anchors = li.querySelectorAll("a");
      let a = null;
      for (const cand of Array.from(anchors)) {
        const href = (cand.getAttribute("href") || "").toLowerCase();
        if (href.includes("page=post")) {
          a = cand;
          break;
        }
      }
      if (!a) a = anchors[0] || null;
      const raw = (a ? a.textContent : li.textContent) || "";
      const name = raw.replace(/\s+/g, " ").trim().replace(/ /g, "_");
      if (!name || name === "?") return;
      const category = categoryFromEl(li) || categoryFromEl(a) || "general";
      tags.push({ name, category });
    });
    return tags;
  }
  function pickProfileLink(a) {
    if (!a) return null;
    const href = (a.getAttribute("href") || "").toLowerCase();
    if (!href.includes("page=account") || !href.includes("s=profile")) return null;
    const name = String(a.textContent || "").replace(/\s+/g, " ").trim();
    if (!name) return null;
    return { name, url: a.getAttribute("href") };
  }
  function extractUploader(doc) {
    if (!doc || typeof doc.querySelectorAll !== "function") return null;
    const stats = doc.querySelector("#stats");
    if (stats) {
      for (const a of Array.from(stats.querySelectorAll('a[href*="page=account"]'))) {
        const hit = pickProfileLink(a);
        if (hit) return hit;
      }
    }
    for (const a of Array.from(doc.querySelectorAll('a[href*="page=account"]'))) {
      if (a.closest && a.closest("#tag-sidebar")) continue;
      const hit = pickProfileLink(a);
      if (hit) return hit;
    }
    return null;
  }

  // src/overlay.js
  var CACHE_LIMIT = 200;
  var SHOW_DELAY_MS = 250;
  var HIDE_DELAY_MS = 150;
  var setupThumbOverlay = () => {
    GM_addStyle(OVERLAY_CSS);
    const postCache = /* @__PURE__ */ new Map();
    const inFlight = /* @__PURE__ */ new Map();
    let overlay = null;
    let showTimer = null;
    let hideTimer = null;
    let activePostId = null;
    let currentThumb = null;
    const getOverlay = () => {
      if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = "r34-thumb-overlay";
        document.body.appendChild(overlay);
      }
      return overlay;
    };
    const hideOverlay = () => {
      activePostId = null;
      if (overlay) overlay.style.display = "none";
    };
    const getThumbId2 = (thumb) => {
      if (thumb.id && thumb.id[0] === "p" && /^\d+$/.test(thumb.id.slice(1))) return thumb.id.slice(1);
      const a = thumb.querySelector('a[href*="page=post"][href*="id="]');
      if (a) {
        try {
          return new URL(a.href, location.href).searchParams.get("id");
        } catch {
          return null;
        }
      }
      return null;
    };
    const resolveProfileUrl = (href) => {
      try {
        return new URL(href, location.origin).href;
      } catch {
        return href;
      }
    };
    const makeHeader = (postId, uploader) => {
      const header = document.createElement("div");
      header.className = "r34-ov-header";
      const idSpan = document.createElement("span");
      idSpan.className = "r34-ov-id";
      idSpan.textContent = "#" + postId;
      header.appendChild(idSpan);
      if (uploader && uploader.name) {
        const by = document.createElement("a");
        by.className = "r34-ov-user";
        by.textContent = "by " + uploader.name;
        by.href = resolveProfileUrl(uploader.url);
        by.target = "_blank";
        by.rel = "noopener";
        header.appendChild(by);
      }
      return header;
    };
    const fetchPostTags = async (postId) => {
      const url = "https://rule34.xxx/index.php?page=post&s=view&id=" + postId;
      const res = await loadPage(url, "hover", { timeoutMs: 12e3 });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const html = res.html;
      if (typeof html !== "string" || !html.length) throw new Error("Leere Antwort");
      const doc = new DOMParser().parseFromString(html, "text/html");
      return {
        tags: extractSidebarTags(doc),
        uploader: extractUploader(doc)
      };
    };
    const getTagsFromThumb = (thumb) => {
      const img = thumb && thumb.querySelector ? thumb.querySelector("img, video") : null;
      const raw = img && (img.alt || img.title) || "";
      if (!raw) return [];
      return String(raw).split(/\s+/).map((t) => t.trim()).filter(Boolean).map((name) => ({ name, category: "general" }));
    };
    const renderLoading = (el, postId) => {
      el.innerHTML = "";
      el.appendChild(makeHeader(postId, null));
      const hint = document.createElement("div");
      hint.className = "r34-ov-hint";
      hint.textContent = "Loading tags\u2026";
      el.appendChild(hint);
    };
    const renderError = (el, postId) => {
      el.innerHTML = "";
      el.appendChild(makeHeader(postId, null));
      const hint = document.createElement("div");
      hint.className = "r34-ov-hint";
      hint.textContent = "\u26A0\uFE0F Tags could not be loaded";
      el.appendChild(hint);
    };
    const renderTags = (el, postId, tags, uploader) => {
      el.innerHTML = "";
      el.appendChild(makeHeader(postId, uploader));
      const groups = /* @__PURE__ */ new Map();
      tags.forEach((t) => {
        if (!groups.has(t.category)) groups.set(t.category, []);
        groups.get(t.category).push(t.name);
      });
      CATEGORY_ORDER.forEach((cat) => {
        const names = groups.get(cat);
        if (!names || !names.length) return;
        const row = document.createElement("div");
        row.className = "r34-ov-group";
        const label = document.createElement("span");
        label.className = "r34-ov-label";
        label.style.color = CATEGORY_COLORS[cat];
        label.textContent = cat;
        row.appendChild(label);
        const shown = cat === "general" ? names.slice(0, 12) : names;
        shown.forEach((name) => {
          const tag = document.createElement("span");
          tag.className = "r34-ov-tag";
          tag.dataset.tag = name;
          tag.dataset.category = cat;
          tag.style.borderColor = CATEGORY_COLORS[cat];
          tag.style.color = CATEGORY_COLORS[cat];
          tag.textContent = name.replace(/_/g, " ");
          row.appendChild(tag);
        });
        if (cat === "general" && names.length > 12) {
          const more = document.createElement("span");
          more.className = "r34-ov-more";
          more.textContent = "+" + (names.length - 12) + " general";
          row.appendChild(more);
        }
        el.appendChild(row);
      });
      const hint = document.createElement("div");
      hint.className = "r34-ov-hint";
      hint.textContent = "L-click: add \xB7 R-click: exclude \xB7 M-click: search";
      el.appendChild(hint);
    };
    const positionOverlay = (el, thumb) => {
      if (!thumb || typeof thumb.getBoundingClientRect !== "function") return;
      const rect = thumb.getBoundingClientRect();
      const width = 380;
      let left = rect.right + 12;
      if (left + width > window.innerWidth) left = Math.max(8, rect.left - width - 12);
      let top = rect.top;
      if (top + el.offsetHeight > window.innerHeight) top = Math.max(8, window.innerHeight - el.offsetHeight - 8);
      el.style.left = left + "px";
      el.style.top = top + "px";
    };
    const showOverlay = (thumb) => {
      const postId = getThumbId2(thumb);
      if (!postId) return;
      currentThumb = thumb;
      activePostId = postId;
      const el = getOverlay();
      el.style.display = "block";
      const cached = postCache.get(postId);
      if (cached && cached.tags && cached.tags.length) {
        renderTags(el, postId, cached.tags, cached.uploader);
        positionOverlay(el, thumb);
        return;
      }
      const running = inFlight.get(postId);
      if (!running) {
        const instant = getTagsFromThumb(thumb);
        if (instant.length) {
          renderTags(el, postId, instant, null);
        } else {
          renderLoading(el, postId);
        }
      }
      positionOverlay(el, thumb);
      let promise = running;
      if (!promise) {
        promise = fetchPostTags(postId).then((result) => {
          inFlight.delete(postId);
          if (result && result.tags && result.tags.length) {
            if (postCache.size >= CACHE_LIMIT) postCache.delete(postCache.keys().next().value);
            postCache.set(postId, result);
          }
          return result;
        }).catch((err) => {
          inFlight.delete(postId);
          console.debug("[Overlay] Tags-Fetch fehlgeschlagen:", err);
          return null;
        });
        inFlight.set(postId, promise);
      }
      promise.then((result) => {
        if (activePostId !== postId) return;
        if (result && result.tags && result.tags.length) {
          renderTags(el, postId, result.tags, result.uploader);
        } else if (!getTagsFromThumb(currentThumb).length) {
          renderError(el, postId);
        }
        positionOverlay(el, currentThumb);
      });
    };
    document.addEventListener("mouseover", (e) => {
      const target = e.target;
      if (!target || typeof target.closest !== "function") return;
      if (overlay && overlay.contains(target)) {
        clearTimeout(showTimer);
        clearTimeout(hideTimer);
        return;
      }
      const thumb = target.closest("span.thumb");
      clearTimeout(hideTimer);
      if (!thumb) {
        clearTimeout(showTimer);
        hideTimer = setTimeout(hideOverlay, HIDE_DELAY_MS);
        return;
      }
      if (currentThumb && currentThumb !== thumb) activePostId = null;
      clearTimeout(showTimer);
      showTimer = setTimeout(() => showOverlay(thumb), SHOW_DELAY_MS);
    });
    const appendTagToInput = (tagName, prefix = "") => {
      const input = document.querySelector('input[name="tags"]');
      if (!input) return null;
      const term = prefix + tagName;
      const current = String(input.value || "").trim();
      input.value = current ? current + " " + term : term;
      input.focus();
      return input;
    };
    document.addEventListener("click", (e) => {
      if (!overlay || overlay.style.display === "none") return;
      const tagEl = e.target && typeof e.target.closest === "function" ? e.target.closest(".r34-ov-tag") : null;
      if (!tagEl || !tagEl.dataset.tag) return;
      e.preventDefault();
      e.stopPropagation();
      appendTagToInput(tagEl.dataset.tag);
    }, true);
    document.addEventListener("auxclick", (e) => {
      if (e.button !== 1) return;
      if (!overlay || overlay.style.display === "none") return;
      const tagEl = e.target && typeof e.target.closest === "function" ? e.target.closest(".r34-ov-tag") : null;
      if (!tagEl || !tagEl.dataset.tag) return;
      e.preventDefault();
      e.stopPropagation();
      const input = appendTagToInput(tagEl.dataset.tag);
      if (input) {
        const form = input.closest("form");
        if (form) form.submit();
      }
    }, true);
    document.addEventListener("contextmenu", (e) => {
      if (!overlay || overlay.style.display === "none") return;
      const tagEl = e.target && typeof e.target.closest === "function" ? e.target.closest(".r34-ov-tag") : null;
      if (!tagEl || !tagEl.dataset.tag) return;
      e.preventDefault();
      e.stopPropagation();
      appendTagToInput(tagEl.dataset.tag, "-");
    }, true);
    document.addEventListener("mousedown", (e) => {
      if (e.button !== 1) return;
      if (!overlay || overlay.style.display === "none") return;
      const tagEl = e.target && typeof e.target.closest === "function" ? e.target.closest(".r34-ov-tag") : null;
      if (tagEl) e.preventDefault();
    }, true);
    window.addEventListener("scroll", hideOverlay, { passive: true });
    window.addEventListener("popstate", hideOverlay);
    window.addEventListener("pushstate", hideOverlay);
    window.addEventListener("replacestate", hideOverlay);
  };

  // src/cloudflare.js
  var styleInjected = false;
  var lastCheckUrl = "";
  var pillDismissed = false;
  var pillTimer = null;
  var panelPoll = null;
  var ensureStyle = () => {
    if (styleInjected) return;
    styleInjected = true;
    try {
      GM_addStyle(CLOUDFLARE_CSS);
    } catch {
    }
  };
  var getPill = () => {
    let pill = document.getElementById("r34th-cf-pill");
    if (pill) return pill;
    pill = document.createElement("div");
    pill.id = "r34th-cf-pill";
    pill.setAttribute("role", "status");
    const icon = document.createElement("span");
    icon.className = "r34th-cf-icon";
    icon.textContent = "\u{1F6E1}\uFE0F";
    const text = document.createElement("span");
    text.className = "r34th-cf-text";
    const title = document.createElement("b");
    title.textContent = "Quick check needed";
    const sub = document.createElement("small");
    sub.textContent = "Nothing new loads until it's solved.";
    text.appendChild(title);
    text.appendChild(sub);
    const solve = document.createElement("button");
    solve.type = "button";
    solve.className = "r34th-cf-solve";
    solve.textContent = "Solve";
    solve.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openCloudflarePanel();
    });
    const close = document.createElement("button");
    close.type = "button";
    close.className = "r34th-cf-close";
    close.textContent = "\u2715";
    close.title = "Hide \u2013 loading stays paused until the check is solved";
    close.setAttribute("aria-label", "Hide");
    close.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      pillDismissed = true;
      hideCloudflarePill();
    });
    pill.appendChild(icon);
    pill.appendChild(text);
    pill.appendChild(solve);
    pill.appendChild(close);
    document.body.appendChild(pill);
    return pill;
  };
  var hideCloudflarePill = () => {
    if (pillTimer) {
      clearTimeout(pillTimer);
      pillTimer = null;
    }
    const pill = document.getElementById("r34th-cf-pill");
    if (pill) pill.remove();
  };
  var watchPauseEnd = () => {
    if (pillTimer) {
      clearTimeout(pillTimer);
      pillTimer = null;
    }
    if (typeof window === "undefined" || typeof window.setTimeout !== "function") return;
    const queue = getPageQueue();
    const wait = Math.max(500, queue.pauseRemaining() + 200);
    pillTimer = window.setTimeout(() => {
      pillTimer = null;
      if (!queue.isPaused()) hideCloudflarePill();
      else watchPauseEnd();
    }, wait);
  };
  var showCloudflarePill = (loud = true) => {
    ensureStyle();
    if (!document.body) return;
    if (loud) pillDismissed = false;
    watchPauseEnd();
    if (pillDismissed) return;
    const pill = getPill();
    pill.classList.add("r34th-cf-show");
  };
  var cloudflareInline = (text) => {
    ensureStyle();
    const box = document.createElement("div");
    box.className = "r34th-cf-inline";
    const icon = document.createElement("span");
    icon.className = "r34th-cf-icon";
    icon.textContent = "\u{1F6E1}\uFE0F";
    const label = document.createElement("span");
    label.className = "r34th-cf-inline-text";
    label.textContent = text;
    const solve = document.createElement("button");
    solve.type = "button";
    solve.textContent = "Solve check";
    solve.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      openCloudflarePanel();
    });
    box.appendChild(icon);
    box.appendChild(label);
    box.appendChild(solve);
    return box;
  };
  var cloudflarePassed = () => {
    markCloudflarePassed();
    hideCloudflarePill();
    window.dispatchEvent(new CustomEvent("r34th:cf-passed"));
  };
  var openCloudflarePanel = () => {
    ensureStyle();
    if (!document.body || document.getElementById("r34th-cf-overlay")) return;
    const overlay = document.createElement("div");
    overlay.id = "r34th-cf-overlay";
    const panel = document.createElement("div");
    panel.id = "r34th-cf-panel";
    const head = document.createElement("div");
    head.className = "r34th-cf-head";
    const heading = document.createElement("h2");
    heading.textContent = "Cloudflare check";
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "r34th-cf-panel-close";
    closeBtn.textContent = "\u2715";
    closeBtn.title = "Close";
    closeBtn.setAttribute("aria-label", "Close");
    head.appendChild(heading);
    head.appendChild(closeBtn);
    const note = document.createElement("div");
    note.className = "r34th-cf-note";
    note.textContent = "Confirm below that you're not a robot. This window closes by itself once the check is passed, and loading continues where it stopped.";
    const frame = document.createElement("iframe");
    frame.className = "r34th-cf-frame";
    frame.setAttribute("referrerpolicy", "same-origin");
    const foot = document.createElement("div");
    foot.className = "r34th-cf-foot";
    const tabBtn = document.createElement("button");
    tabBtn.type = "button";
    tabBtn.textContent = "Open in new tab instead";
    const doneBtn = document.createElement("button");
    doneBtn.type = "button";
    doneBtn.textContent = "I'm done";
    foot.appendChild(tabBtn);
    foot.appendChild(doneBtn);
    panel.appendChild(head);
    panel.appendChild(note);
    panel.appendChild(frame);
    panel.appendChild(foot);
    overlay.appendChild(panel);
    const close = () => {
      if (panelPoll) {
        clearInterval(panelPoll);
        panelPoll = null;
      }
      overlay.remove();
    };
    panelPoll = setInterval(() => {
      try {
        const doc = frame.contentDocument;
        if (!doc || doc.URL === "about:blank" || !doc.documentElement) return;
        const html = doc.documentElement.outerHTML;
        if (html.length <= 500) return;
        if (!isCloudflareCheck(200, html)) {
          close();
          cloudflarePassed();
        }
      } catch {
      }
    }, 1e3);
    closeBtn.addEventListener("click", close);
    tabBtn.addEventListener("click", () => {
      try {
        window.open(lastCheckUrl || location.href, "_blank", "noopener");
      } catch {
      }
    });
    doneBtn.addEventListener("click", () => {
      close();
      cloudflarePassed();
    });
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) close();
    });
    document.body.appendChild(overlay);
    frame.src = lastCheckUrl || location.href;
  };
  var setupCloudflareUi = () => {
    ensureStyle();
    const queue = getPageQueue();
    queue.onCloudflare = (job) => {
      lastCheckUrl = job && job.url ? job.url : location.href;
      showCloudflarePill(true);
    };
  };

  // src/infinite-scroll.js
  var THROTTLE_MS = 200;
  var FETCH_DELAY_MS = 250;
  var FETCH_TIMEOUT_MS = 3e4;
  var PRELOAD_TIMEOUT_MS = 12e3;
  var AUTO_CONTINUE_DELAY_MS = 400;
  var MAX_RETRIES = 3;
  var RETRY_BASE_MS = 2500;
  var ROUTE_RECHECK_DEBOUNCE_MS = 150;
  var backoffDelay = (attempt) => RETRY_BASE_MS * (attempt + 1);
  var createTrailingThrottle = (fn, intervalMs, {
    now = Date.now,
    setTimeout: schedule = setTimeout,
    clearTimeout: cancel = clearTimeout
  } = {}) => {
    let lastRun = -Infinity;
    let trailingTimer = null;
    const invoke = () => {
      lastRun = now();
      fn();
    };
    const trigger = () => {
      const elapsed = now() - lastRun;
      if (elapsed >= intervalMs) {
        if (trailingTimer !== null) {
          cancel(trailingTimer);
          trailingTimer = null;
        }
        invoke();
        return;
      }
      if (trailingTimer === null) {
        trailingTimer = schedule(() => {
          trailingTimer = null;
          invoke();
        }, intervalMs - elapsed);
      }
    };
    trigger.cancel = () => {
      if (trailingTimer !== null) {
        cancel(trailingTimer);
        trailingTimer = null;
      }
    };
    trigger.reset = () => {
      trigger.cancel();
      lastRun = -Infinity;
    };
    return trigger;
  };
  var getThumbId = (thumb, baseHref = typeof location !== "undefined" ? location.href : void 0) => {
    if (!thumb) return null;
    if (thumb.id && thumb.id[0] === "p" && /^\d+$/.test(thumb.id.slice(1))) return thumb.id.slice(1);
    const a = thumb.querySelector?.('a[href*="page=post"][href*="id="]');
    if (a) {
      try {
        return new URL(a.href, baseHref).searchParams.get("id");
      } catch {
        return null;
      }
    }
    return null;
  };
  var getPostContainer = (thumb) => {
    const parent = thumb.parentElement;
    return parent && parent.tagName === "SPAN" && !parent.classList.contains("image-list") ? parent : thumb;
  };
  var isPostScript = (node) => !!node && node.tagName === "SCRIPT" && (node.textContent || "").indexOf("posts[") !== -1;
  var parseThumbs = (html, baseHref) => {
    const dom = new DOMParser().parseFromString(html, "text/html");
    const imageList = dom.querySelector("div.image-list");
    const thumbs = Array.from((imageList || dom).querySelectorAll("span.thumb"));
    const entries = [];
    const entryByContainer = /* @__PURE__ */ new Map();
    thumbs.forEach((thumb) => {
      const container = getPostContainer(thumb);
      let entry = entryByContainer.get(container);
      if (!entry) {
        const nodes = [container];
        const next = container.nextElementSibling;
        if (isPostScript(next)) nodes.push(next);
        entry = { ids: [], thumbs: [], nodes };
        entryByContainer.set(container, entry);
        entries.push(entry);
      }
      entry.thumbs.push(thumb);
      entry.ids.push(getThumbId(thumb, baseHref));
    });
    return {
      thumbs,
      nodes: entries.flatMap((entry) => entry.nodes),
      entries,
      isList: !!dom.querySelector("div.image-list, #paginator, span.thumb")
    };
  };
  var classifyLoadResult = ({ thumbs, isList, existingIds, newIds }) => {
    if (!isList) return "retry";
    if (thumbs.length === 0) return "end";
    if (newIds.length > 0 && newIds.every((id) => existingIds.has(id))) return "end";
    return "append";
  };
  var filterNewEntries = (entries, existingIds) => {
    const kept = (entries || []).filter((entry) => {
      const ids = (entry.ids || []).filter(Boolean);
      return ids.length === 0 || ids.some((id) => !existingIds.has(id));
    });
    return {
      entries: kept,
      thumbs: kept.flatMap((entry) => entry.thumbs || []),
      nodes: kept.flatMap((entry) => entry.nodes || [])
    };
  };
  var parkBlock = (block, parked) => {
    if (!block || !parked || parked.has(block)) return false;
    const rect = typeof block.getBoundingClientRect === "function" ? block.getBoundingClientRect() : null;
    const height = rect ? rect.height : 0;
    const doc = block.ownerDocument || (typeof document !== "undefined" ? document : null);
    if (!height || !doc || typeof doc.createDocumentFragment !== "function") return false;
    block.style.height = height + "px";
    block.querySelectorAll?.("img[src]").forEach((img) => {
      const src = img.getAttribute("src");
      if (!src) return;
      img.dataset.r34thParkedSrc = src;
      img.removeAttribute("src");
    });
    block.querySelectorAll?.("img[srcset], source[srcset]").forEach((el) => {
      const srcset = el.getAttribute("srcset");
      if (!srcset) return;
      el.dataset.r34thParkedSrcset = srcset;
      el.removeAttribute("srcset");
    });
    const fragment = doc.createDocumentFragment();
    while (block.firstChild) fragment.appendChild(block.firstChild);
    parked.set(block, fragment);
    if (block.dataset) block.dataset.r34thParked = "1";
    block.classList?.add("r34th-page-parked");
    return true;
  };
  var unparkBlock = (block, parked) => {
    const fragment = parked && parked.get(block);
    if (!block || !fragment) return false;
    parked.delete(block);
    fragment.querySelectorAll?.("img[data-r34th-parked-src]").forEach((img) => {
      const src = img.dataset.r34thParkedSrc;
      if (src) img.setAttribute("src", src);
      delete img.dataset.r34thParkedSrc;
    });
    fragment.querySelectorAll?.("[data-r34th-parked-srcset]").forEach((el) => {
      const srcset = el.dataset.r34thParkedSrcset;
      if (srcset) el.setAttribute("srcset", srcset);
      delete el.dataset.r34thParkedSrcset;
    });
    block.appendChild(fragment);
    block.style.height = "";
    if (block.dataset) delete block.dataset.r34thParked;
    block.classList?.remove("r34th-page-parked");
    return true;
  };
  var setupInfiniteScroll = () => {
    GM_addStyle(INFINITE_SCROLL_CSS);
    const tuning = loadTuning();
    const state2 = {
      baseUrl: null,
      currentPage: 0,
      hasMore: true,
      isLoading: false,
      preloading: false,
      preloadPromise: null,
      // laufender Preload (loadMore wartet darauf)
      prefetched: null,
      // { page, thumbs, nodes, entries, isList }
      fetchTimer: null,
      autoContinueTimer: null,
      retryTimer: null,
      cfRetryTimer: null,
      routeToken: 0,
      // steigt bei jedem Routenwechsel
      routeAbort: null,
      // AbortController der aktuellen Route
      cfPassedHandler: null,
      // wartet auf r34th:cf-passed
      layout: null,
      // { firstBlock, blocks, dividers, parked, observer, statusEl }
      pagetualHinted: false,
      paused: false,
      // via Klick auf den Seiten-Indikator pausiert
      retryCount: 0,
      // verbrauchte Retry-Versuche (Backoff-Zähler)
      retryBlocked: false,
      // nach 3 Fehlern: warten auf Klick auf „Retry“
      challengePending: false
      // Cloudflare-Hinweis steht, warten aufs Lösen
    };
    let scrollThrottle = null;
    let galleryOwnsPage = false;
    const isScrollable = () => {
      const r = getRoute();
      return r.page === "post" && r.section === "list" || r.isFavoritesView;
    };
    const getRouteInfo = () => {
      const route = getRoute();
      const pid = route.url.searchParams.get("pid");
      const page = pid === null || pid === "" ? 0 : Math.max(0, Math.floor(parseInt(pid, 10) / getPerPage()));
      return {
        scrollable: isScrollable(),
        baseUrl: location.href.replace(/[?&]pid=\d+/, ""),
        page
      };
    };
    const getImageList = () => {
      const existing = state2.layout && state2.layout.firstBlock;
      if (existing && existing.isConnected) return existing;
      return document.querySelector("#content > div.image-list") || document.querySelector("div.image-list");
    };
    const clearElement = (el) => {
      if (!el) return;
      if (typeof el.replaceChildren === "function") {
        el.replaceChildren();
        return;
      }
      el.textContent = "";
    };
    const createStatusEl = () => {
      const el = document.createElement("div");
      el.id = "r34-inf-scroll-status";
      if (el.dataset) el.dataset.r34thInfAppended = "1";
      el.style.display = "none";
      return el;
    };
    const getStatusEl = () => {
      if (state2.layout && state2.layout.statusEl && state2.layout.statusEl.isConnected) return state2.layout.statusEl;
      let el = document.getElementById("r34-inf-scroll-status");
      if (!el) {
        el = createStatusEl();
        const list = getImageList();
        if (list && list.parentNode) list.parentNode.insertBefore(el, list.nextSibling);
        else document.body.appendChild(el);
      }
      if (el.dataset) el.dataset.r34thInfAppended = "1";
      if (state2.layout) state2.layout.statusEl = el;
      return el;
    };
    const setStatus = (text, cls) => {
      const el = getStatusEl();
      clearElement(el);
      el.className = cls || "";
      el.style.display = "block";
      if (text) el.textContent = text;
    };
    const clearStatus = () => {
      const el = state2.layout && state2.layout.statusEl || document.getElementById("r34-inf-scroll-status");
      if (!el) return;
      clearElement(el);
      el.className = "";
      el.style.display = "none";
    };
    const broadcast = () => {
      window.dispatchEvent(new CustomEvent("r34th:inf-state", {
        detail: { page: state2.currentPage + 1, paused: state2.paused }
      }));
    };
    const isCurrent = (token) => token === state2.routeToken;
    const clearTimers = () => {
      if (state2.fetchTimer) {
        clearTimeout(state2.fetchTimer);
        state2.fetchTimer = null;
      }
      if (state2.autoContinueTimer) {
        clearTimeout(state2.autoContinueTimer);
        state2.autoContinueTimer = null;
      }
      if (state2.retryTimer) {
        clearTimeout(state2.retryTimer);
        state2.retryTimer = null;
      }
      if (state2.cfRetryTimer) {
        clearTimeout(state2.cfRetryTimer);
        state2.cfRetryTimer = null;
      }
    };
    const clearChallengeWait = () => {
      if (state2.cfPassedHandler) {
        window.removeEventListener("r34th:cf-passed", state2.cfPassedHandler);
        state2.cfPassedHandler = null;
      }
      if (state2.cfRetryTimer) {
        clearTimeout(state2.cfRetryTimer);
        state2.cfRetryTimer = null;
      }
      state2.challengePending = false;
    };
    const makeDivider = (pageNumber, first = false) => {
      const div = document.createElement("div");
      div.className = "r34th-page-divider" + (first ? " r34th-first" : "");
      if (div.dataset) div.dataset.r34thInfAppended = "1";
      const label = document.createElement("span");
      label.textContent = "Page " + pageNumber;
      div.appendChild(label);
      return div;
    };
    const teardownPageLayout = () => {
      const layout = state2.layout;
      if (!layout) return;
      if (layout.observer) {
        try {
          layout.observer.disconnect();
        } catch {
        }
      }
      layout.parked.forEach((fragment, block) => {
        unparkBlock(block, layout.parked);
      });
      const detach = (node) => {
        if (node && node.isConnected && typeof node.remove === "function") node.remove();
      };
      layout.blocks.forEach((block) => {
        if (block !== layout.firstBlock) detach(block);
      });
      layout.dividers.forEach(detach);
      detach(layout.statusEl);
      const first = layout.firstBlock;
      if (first) {
        if (first.classList) first.classList.remove("r34th-page-parked");
        if (first.style && first.style.height) first.style.height = "";
        if (first.dataset) {
          delete first.dataset.r34thParked;
          delete first.dataset.r34thNear;
          delete first.dataset.r34thPid;
          delete first.dataset.r34thBlock;
        }
      }
      state2.layout = null;
    };
    const ensurePageLayout = () => {
      const list = getImageList();
      if (!list) return null;
      if (state2.layout && state2.layout.firstBlock === list && list.isConnected) {
        if (!state2.layout.statusEl || !state2.layout.statusEl.isConnected) {
          const status = createStatusEl();
          const lastBlock = Array.from(state2.layout.blocks).pop();
          const parent2 = lastBlock && lastBlock.parentNode || list.parentNode;
          if (parent2) {
            if (lastBlock && lastBlock.parentNode === parent2) parent2.insertBefore(status, lastBlock.nextSibling);
            else parent2.appendChild(status);
          } else {
            document.body.appendChild(status);
          }
          state2.layout.statusEl = status;
        }
        return state2.layout;
      }
      teardownPageLayout();
      const info2 = getRouteInfo();
      const startPid = info2.page * getPerPage();
      const layout = {
        firstBlock: list,
        blocks: /* @__PURE__ */ new Set([list]),
        dividers: /* @__PURE__ */ new Set(),
        parked: /* @__PURE__ */ new Map(),
        observer: null,
        statusEl: null
      };
      if (list.dataset) {
        list.dataset.r34thPid = String(startPid);
        list.dataset.r34thBlock = "1";
      }
      const parent = list.parentNode;
      if (parent) {
        if (tuning.pageDividers) {
          const firstDivider = makeDivider(info2.page + 1, true);
          parent.insertBefore(firstDivider, list);
          layout.dividers.add(firstDivider);
        }
        const status = createStatusEl();
        parent.insertBefore(status, list.nextSibling);
        layout.statusEl = status;
      }
      if (tuning.parkEnabled && typeof IntersectionObserver !== "undefined") {
        layout.observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            const block = entry.target;
            if (entry.isIntersecting) {
              if (block.dataset) block.dataset.r34thNear = "1";
              unparkBlock(block, layout.parked);
            } else if (block.dataset && block.dataset.r34thNear === "1") {
              parkBlock(block, layout.parked);
            }
          });
        }, { rootMargin: `${tuning.parkDistance}px 0px ${tuning.parkDistance}px 0px` });
        layout.blocks.forEach((block) => layout.observer.observe(block));
      }
      state2.layout = layout;
      return layout;
    };
    const collectLoadedIds = () => {
      const ids = /* @__PURE__ */ new Set();
      const addThumb = (thumb) => {
        const id = getThumbId(thumb);
        if (id) ids.add(id);
      };
      document.querySelectorAll("span.thumb").forEach(addThumb);
      if (state2.layout) {
        state2.layout.parked.forEach((fragment) => fragment.querySelectorAll?.("span.thumb").forEach(addThumb));
      }
      return ids;
    };
    const countLoadedPosts = () => {
      let count = 0;
      const addVisible = (thumb) => {
        if (thumb.closest?.('[data-r34th-hider-hidden="1"]')) return;
        count++;
      };
      document.querySelectorAll("span.thumb").forEach(addVisible);
      if (state2.layout) {
        state2.layout.parked.forEach((fragment) => fragment.querySelectorAll?.("span.thumb").forEach(addVisible));
      }
      return count;
    };
    const abortRouteWork = () => {
      state2.routeToken++;
      if (state2.routeAbort) {
        state2.routeAbort.abort();
        state2.routeAbort = null;
      }
      state2.isLoading = false;
      state2.preloading = false;
      state2.preloadPromise = null;
      state2.prefetched = null;
      state2.retryBlocked = false;
      clearTimers();
      clearChallengeWait();
      if (scrollThrottle) scrollThrottle.cancel();
      teardownPageLayout();
    };
    const resetForRoute = (info2) => {
      abortRouteWork();
      galleryOwnsPage = false;
      state2.routeAbort = new AbortController();
      state2.baseUrl = info2.baseUrl;
      state2.currentPage = info2.page;
      state2.hasMore = true;
      state2.paused = false;
      state2.retryCount = 0;
      state2.retryBlocked = false;
      state2.challengePending = false;
      broadcast();
    };
    const canRunPostScripts = () => {
      try {
        const pageWindow = typeof unsafeWindow !== "undefined" ? unsafeWindow : window;
        return !!pageWindow && typeof pageWindow.posts !== "undefined";
      } catch {
        return false;
      }
    };
    const appendPostNodes = (imageList, nodes) => {
      const runScripts = canRunPostScripts();
      nodes.forEach((node) => {
        if (node.dataset) node.dataset.r34thInfAppended = "1";
        if (node.tagName !== "SCRIPT" || !runScripts) {
          imageList.appendChild(node);
          return;
        }
        const script = document.createElement("script");
        if (node.type) script.type = node.type;
        script.textContent = node.textContent;
        script.dataset.r34thInfAppended = "1";
        imageList.appendChild(script);
      });
    };
    const parseFavoritesScripts = (html) => {
      if (!getRoute().isFavoritesView) return;
      const cache = window.__r34thFavCache || (window.__r34thFavCache = {});
      const re = /posts\[(\d+)\]\s*=\s*\{[^}]*['"]?tags['"]?\s*:\s*["']([^"']+)["']/g;
      const dom = new DOMParser().parseFromString(html, "text/html");
      Array.from(dom.querySelectorAll("script")).forEach((script) => {
        const text = script.textContent || "";
        if (text.indexOf("posts[") === -1) return;
        let m;
        while ((m = re.exec(text)) !== null) {
          cache[m[1]] = String(m[2]).split(/\s+/).map(normalizeTag).filter(Boolean);
        }
      });
    };
    const pageUrl = (page) => {
      const pid = page * getPerPage();
      return state2.baseUrl + (state2.baseUrl.includes("?") ? "&" : "?") + "pid=" + pid;
    };
    const showEndCard = () => {
      const el = getStatusEl();
      clearElement(el);
      el.className = "r34-inf-end";
      el.style.display = "block";
      const card = document.createElement("div");
      card.className = "r34th-end-card";
      const title = document.createElement("h3");
      title.textContent = "End of results";
      const count = countLoadedPosts();
      const text = document.createElement("p");
      text.textContent = count ? `That's every post for this search \u2013 ${count} shown.` : "That's every post for this search.";
      const acts = document.createElement("div");
      acts.className = "r34th-end-acts";
      const route = getRoute();
      const searchUrl = route.page === "post" && route.section === "list" ? currentSearchUrl() : "";
      if (searchUrl && !isSearchSaved(searchUrl)) {
        const save = document.createElement("button");
        save.type = "button";
        save.textContent = "\u{1F4BE} Save this search";
        save.title = "Save this search for later (shown in the control panel)";
        save.addEventListener("click", (e) => {
          e.preventDefault();
          e.stopPropagation();
          if (saveCurrentSearch()) save.remove();
        });
        acts.appendChild(save);
      }
      const top = document.createElement("button");
      top.type = "button";
      top.textContent = "\u2191 Back to the top";
      top.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } catch {
          try {
            window.scrollTo(0, 0);
          } catch {
          }
        }
      });
      acts.appendChild(top);
      card.appendChild(title);
      card.appendChild(text);
      card.appendChild(acts);
      el.appendChild(card);
    };
    const markEndOfResults = () => {
      state2.hasMore = false;
      state2.prefetched = null;
      state2.retryCount = 0;
      state2.retryBlocked = false;
      state2.challengePending = false;
      showEndCard();
    };
    const showRetryStatus = (reason) => {
      const el = getStatusEl();
      clearElement(el);
      el.className = "r34-inf-error";
      el.style.display = "block";
      const text = document.createElement("span");
      text.textContent = "Could not load more" + (reason ? " (" + reason + ")" : "") + " \u2013 ";
      const retry = document.createElement("button");
      retry.type = "button";
      retry.className = "r34-inf-retry-btn";
      retry.textContent = "Retry";
      retry.addEventListener("click", (e) => {
        e.preventDefault();
        e.stopPropagation();
        state2.retryBlocked = false;
        state2.retryCount = 0;
        clearStatus();
        loadMore();
      });
      el.appendChild(text);
      el.appendChild(retry);
    };
    const handleChallenge = (token) => {
      clearChallengeWait();
      state2.retryCount = 0;
      state2.challengePending = true;
      const el = getStatusEl();
      clearElement(el);
      el.className = "r34-inf-error r34-inf-cf";
      el.style.display = "block";
      el.appendChild(cloudflareInline("Loading more waits for a quick Cloudflare check."));
      const resume = () => {
        if (!isCurrent(token) || !state2.challengePending) return;
        clearChallengeWait();
        clearStatus();
        loadMore();
      };
      state2.cfPassedHandler = resume;
      window.addEventListener("r34th:cf-passed", resume, { once: true });
      const queue = getPageQueue();
      const wait = Math.max(1e3, queue.pauseRemaining() + 1e3);
      state2.cfRetryTimer = setTimeout(() => {
        state2.cfRetryTimer = null;
        resume();
      }, wait);
    };
    const requestPageHtml = async (page, kind, token, timeoutMs) => {
      const result = await loadPage(pageUrl(page), kind, {
        signal: state2.routeAbort?.signal,
        timeoutMs,
        wanted: () => isCurrent(token)
      });
      if (!isCurrent(token)) return null;
      if (!result || !result.ok) throw new Error("HTTP " + (result ? result.status : "?"));
      return result.html;
    };
    const preloadNext = () => {
      if (galleryOwnsPage) return Promise.resolve();
      if (state2.isLoading || state2.preloading || !state2.hasMore || state2.paused || state2.retryTimer || state2.retryBlocked || state2.challengePending || getPageQueue().isPaused()) return Promise.resolve();
      const info2 = getRouteInfo();
      if (!info2.scrollable) return Promise.resolve();
      if (info2.baseUrl !== state2.baseUrl) resetForRoute(info2);
      const page = state2.currentPage + 1;
      if (state2.prefetched && state2.prefetched.page === page) return Promise.resolve();
      const token = state2.routeToken;
      state2.preloading = true;
      const preloadPromise = (async () => {
        try {
          const html = await requestPageHtml(page, "preload", token, PRELOAD_TIMEOUT_MS);
          if (html === null || !isCurrent(token)) return;
          parseFavoritesScripts(html);
          const parsed = parseThumbs(html, location.href);
          if (!isCurrent(token)) return;
          state2.prefetched = {
            page,
            thumbs: parsed.thumbs,
            nodes: parsed.nodes,
            entries: parsed.entries,
            isList: parsed.isList
          };
        } catch (e) {
          if (!isCurrent(token)) return;
          if (e && e.cloudflare) {
            handleChallenge(token);
          } else if (!e.cancelled && !e.paused) {
            console.debug("[InfiniteScroll] Preload fehlgeschlagen:", e);
          }
        } finally {
          if (state2.preloadPromise === preloadPromise) {
            state2.preloadPromise = null;
            if (isCurrent(token)) state2.preloading = false;
          }
        }
      })();
      state2.preloadPromise = preloadPromise;
      return preloadPromise;
    };
    const loadMore = async () => {
      if (galleryOwnsPage) return;
      if (state2.isLoading || !state2.hasMore || state2.paused || state2.retryBlocked || state2.challengePending) return;
      const info2 = getRouteInfo();
      if (!info2.scrollable) return;
      if (info2.baseUrl !== state2.baseUrl) resetForRoute(info2);
      const layout = ensurePageLayout();
      if (!layout) return;
      const token = state2.routeToken;
      state2.isLoading = true;
      if (getPageQueue().isPaused()) {
        state2.isLoading = false;
        handleChallenge(token);
        return;
      }
      setStatus("Loading\u2026", "r34-inf-loading");
      let loaded = false;
      try {
        if (state2.preloading && state2.preloadPromise) {
          await state2.preloadPromise;
          if (!isCurrent(token)) return;
          if (state2.paused || !state2.hasMore) {
            clearStatus();
            return;
          }
          if (state2.challengePending || getPageQueue().isPaused()) {
            if (!state2.challengePending) handleChallenge(token);
            return;
          }
        }
        const page = state2.currentPage + 1;
        let parsed;
        if (state2.prefetched && state2.prefetched.page === page) {
          parsed = state2.prefetched;
          state2.prefetched = null;
        } else {
          const html = await requestPageHtml(page, "scroll", token, FETCH_TIMEOUT_MS);
          if (!isCurrent(token)) return;
          if (html === null) return;
          parseFavoritesScripts(html);
          parsed = parseThumbs(html, location.href);
        }
        if (!isCurrent(token)) return;
        const existingIds = collectLoadedIds();
        const newIds = parsed.thumbs.map((t) => getThumbId(t)).filter(Boolean);
        const result = classifyLoadResult({ thumbs: parsed.thumbs, isList: parsed.isList, existingIds, newIds });
        if (result === "retry") throw new Error("Keine Listen-Seite (Challenge/Fehler) \u2013 Retry");
        if (result === "end") {
          markEndOfResults();
          return;
        }
        const imageList = getImageList();
        if (!imageList) {
          state2.hasMore = false;
          clearStatus();
          return;
        }
        const fresh = filterNewEntries(parsed.entries, existingIds);
        if (fresh.nodes.length === 0) {
          markEndOfResults();
          return;
        }
        const baseClass = String(layout.firstBlock.className || "").split(/\s+/).filter((c) => c && c !== "r34th-page-block" && c !== "r34th-page-parked").join(" ");
        const block = document.createElement("div");
        block.className = baseClass || "image-list";
        if (!/\bimage-list\b/.test(block.className)) block.className += " image-list";
        block.classList?.add("r34th-page-block");
        if (block.dataset) {
          block.dataset.r34thPid = String(page * getPerPage());
          block.dataset.r34thInfAppended = "1";
        }
        appendPostNodes(block, fresh.nodes);
        const status = layout.statusEl;
        const parent = status && status.parentNode || layout.firstBlock.parentNode;
        if (parent) {
          const divider = tuning.pageDividers ? makeDivider(page + 1) : null;
          if (status && status.parentNode === parent) {
            if (divider) parent.insertBefore(divider, status);
            parent.insertBefore(block, status);
          } else {
            if (divider) parent.appendChild(divider);
            parent.appendChild(block);
          }
          if (divider) layout.dividers.add(divider);
          layout.blocks.add(block);
          if (layout.observer) layout.observer.observe(block);
        } else {
          appendPostNodes(layout.firstBlock, fresh.nodes);
        }
        state2.currentPage = page;
        state2.retryCount = 0;
        state2.retryBlocked = false;
        state2.challengePending = false;
        broadcast();
        clearStatus();
        loaded = true;
      } catch (e) {
        if (!isCurrent(token)) return;
        if (e && e.cloudflare) {
          handleChallenge(token);
          return;
        }
        console.debug("[InfiniteScroll] Fehler beim Laden:", e);
        const reason = String(e && e.message || e).slice(0, 60);
        if (state2.retryCount < MAX_RETRIES) {
          const delay = backoffDelay(state2.retryCount);
          state2.retryCount++;
          setStatus(`Site is busy (${reason}) \u2013 retry in ${Math.round(delay / 1e3)}s\u2026`, "r34-inf-error");
          state2.retryTimer = setTimeout(() => {
            state2.retryTimer = null;
            loadMore();
          }, delay);
        } else {
          state2.retryCount = 0;
          state2.retryBlocked = true;
          showRetryStatus(reason);
        }
      } finally {
        if (isCurrent(token)) state2.isLoading = false;
      }
      if (loaded && isCurrent(token)) {
        preloadNext();
        scheduleAutoContinue();
      }
    };
    const checkScrollPosition = () => {
      if (galleryOwnsPage) return;
      const info2 = getRouteInfo();
      if (!info2.scrollable) return;
      if (info2.baseUrl !== state2.baseUrl) resetForRoute(info2);
      ensurePageLayout();
      if (!state2.hasMore || state2.isLoading || state2.paused || state2.retryTimer || state2.retryBlocked || state2.challengePending) return;
      const docEl = document.documentElement;
      const remaining = docEl.scrollHeight - (window.innerHeight + window.scrollY);
      if (remaining <= tuning.loadDistance) {
        if (state2.fetchTimer) clearTimeout(state2.fetchTimer);
        state2.fetchTimer = setTimeout(() => {
          state2.fetchTimer = null;
          loadMore();
        }, FETCH_DELAY_MS);
      } else if (remaining <= tuning.preloadDistance) {
        preloadNext();
      }
    };
    scrollThrottle = createTrailingThrottle(checkScrollPosition, THROTTLE_MS);
    const onScroll = () => {
      scrollThrottle();
    };
    const measureNow = () => {
      scrollThrottle.reset();
      scrollThrottle();
    };
    const scheduleAutoContinue = () => {
      if (state2.autoContinueTimer) clearTimeout(state2.autoContinueTimer);
      state2.autoContinueTimer = setTimeout(() => {
        state2.autoContinueTimer = null;
        measureNow();
      }, AUTO_CONTINUE_DELAY_MS);
    };
    const CONTENT_SELECTOR = "#content, div.image-list, span.thumb";
    let routeCheckObserver = null;
    let routeRecheckTimer = null;
    let routeRecheckMaxTimer = null;
    const stopRouteCheck = () => {
      if (routeCheckObserver) {
        try {
          routeCheckObserver.disconnect();
        } catch {
        }
        routeCheckObserver = null;
      }
      if (routeRecheckTimer) {
        clearTimeout(routeRecheckTimer);
        routeRecheckTimer = null;
      }
      if (routeRecheckMaxTimer) {
        clearTimeout(routeRecheckMaxTimer);
        routeRecheckMaxTimer = null;
      }
    };
    const isOwnAppend = (node) => !!(node && node.dataset && node.dataset.r34thInfAppended === "1");
    const contentChangedBy = (mutations) => (mutations || []).some((m) => {
      if (m.type !== "childList") return false;
      const added = Array.from(m.addedNodes || []).filter((n) => n.nodeType === 1 && !isOwnAppend(n));
      if (!added.length) return false;
      const target = m.target?.nodeType === 1 ? m.target : m.target?.parentElement;
      if (target?.closest?.(CONTENT_SELECTOR)) return true;
      return added.some((n) => n.matches?.(CONTENT_SELECTOR) || n.querySelector?.(CONTENT_SELECTOR));
    });
    const watchContentSwap = () => {
      stopRouteCheck();
      const expectedHref = location.href;
      routeCheckObserver = new MutationObserver((mutations) => {
        if (location.href !== expectedHref) {
          stopRouteCheck();
          return;
        }
        if (!contentChangedBy(mutations)) return;
        if (routeRecheckTimer) clearTimeout(routeRecheckTimer);
        routeRecheckTimer = setTimeout(() => {
          stopRouteCheck();
          measureNow();
        }, ROUTE_RECHECK_DEBOUNCE_MS);
      });
      routeCheckObserver.observe(document.body, { childList: true, subtree: true });
      routeRecheckMaxTimer = setTimeout(() => {
        stopRouteCheck();
        measureNow();
      }, CONSTANTS.ROUTE_TRANSITION_MAX_WAIT_MS);
    };
    const detectPagetual = () => {
      try {
        if (window.pagetual || typeof unsafeWindow !== "undefined" && (unsafeWindow.pagetual || unsafeWindow.pagetualRule || unsafeWindow.pagetualRules)) {
          return true;
        }
        const el = document.querySelector("#pagetual-sideController, #pagetual_pageBar, #pagetual-preload, #pagetual-nextSwitch, #pagetual-picker, .pagetual_pageNum");
        return !!el && (!!el.id || el.className && String(el.className).includes("pagetual"));
      } catch {
        return false;
      }
    };
    const showPagetualHint = () => {
      if (state2.pagetualHinted) return;
      state2.pagetualHinted = true;
      const toast = document.createElement("div");
      toast.id = "r34-inf-pagetual-hint";
      toast.textContent = "\u26A0\uFE0F Built-in Infinite Scroll is active \u2013 please disable the Pagetual extension to avoid double-loading.";
      document.body.appendChild(toast);
      setTimeout(() => toast.remove(), 8e3);
    };
    const onRouteChange = () => {
      const info2 = getRouteInfo();
      if (info2.scrollable) {
        resetForRoute(info2);
        measureNow();
        watchContentSwap();
      } else {
        abortRouteWork();
        state2.retryCount = 0;
        stopRouteCheck();
      }
    };
    const info = getRouteInfo();
    if (info.scrollable) {
      resetForRoute(info);
      if (detectPagetual()) showPagetualHint();
      measureNow();
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("popstate", onRouteChange);
    window.addEventListener("pushstate", onRouteChange);
    window.addEventListener("replacestate", onRouteChange);
    if (typeof ResizeObserver !== "undefined" && document.body) {
      const layoutObserver = new ResizeObserver(() => onScroll());
      layoutObserver.observe(document.body);
    }
    window.addEventListener("r34th:inf-toggle", () => {
      state2.paused = !state2.paused;
      if (state2.paused) {
        clearTimers();
        state2.retryCount = 0;
        state2.retryBlocked = false;
        if (scrollThrottle) scrollThrottle.cancel();
      }
      broadcast();
      if (!state2.paused) measureNow();
    });
    window.addEventListener(FAV_GALLERY_EVENT, () => {
      if (!getRoute().isFavoritesView) return;
      galleryOwnsPage = true;
      abortRouteWork();
    });
  };

  // src/support.js
  var HEALTH_LIMITS = {
    heapBytes: 12e8,
    nodes: 15e4,
    stalls: 30
  };
  var evaluateHealth = (snapshot = {}, limits = HEALTH_LIMITS) => {
    if ((snapshot.heap || 0) > limits.heapBytes) return "memory";
    if ((snapshot.nodes || 0) > limits.nodes) return "elements";
    if ((snapshot.stalls || 0) >= limits.stalls) return "stalls";
    return "";
  };
  var setupPerformanceWatch = ({
    intervalMs = 6e4,
    limits = HEALTH_LIMITS,
    win = typeof window !== "undefined" ? window : null,
    doc = typeof document !== "undefined" ? document : null,
    perf = typeof performance !== "undefined" ? performance : null
  } = {}) => {
    if (!win || !doc) return { check: () => "" };
    const state2 = { stalls: [], warned: false, longTasks: 0, longest: 0 };
    try {
      if (typeof PerformanceObserver === "function" && (PerformanceObserver.supportedEntryTypes || []).includes("longtask")) {
        new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            state2.longTasks++;
            state2.longest = Math.max(state2.longest, Math.round(entry.duration));
            state2.stalls.push(Date.now());
            if (state2.stalls.length > 200) state2.stalls.shift();
          });
        }).observe({ type: "longtask", buffered: true });
      }
    } catch {
    }
    const perfCheck = () => {
      if (state2.warned) return "";
      const now = Date.now();
      state2.stalls = state2.stalls.filter((t) => now - t < 12e4);
      let heap = 0;
      try {
        heap = perf && perf.memory && perf.memory.usedJSHeapSize || 0;
      } catch {
      }
      let nodes = 0;
      try {
        if (typeof doc.getElementsByTagName === "function") nodes = doc.getElementsByTagName("*").length;
        else if (typeof doc.querySelectorAll === "function") nodes = doc.querySelectorAll("*").length;
      } catch {
      }
      const why = evaluateHealth({ heap, nodes, stalls: state2.stalls.length }, limits);
      if (!why) return "";
      state2.warned = true;
      const what = why === "stalls" ? "keeps freezing for a moment" : "is getting heavy";
      const toast = doc.createElement("div");
      toast.className = "r34th-health-toast";
      const text = doc.createElement("span");
      text.textContent = `This page ${what}. Reloading makes it quick again.`;
      const reload = doc.createElement("button");
      reload.type = "button";
      reload.textContent = "Reload";
      reload.addEventListener("click", () => {
        try {
          (win.location || location).reload();
        } catch {
        }
      });
      const close = doc.createElement("button");
      close.type = "button";
      close.className = "r34th-health-close";
      close.textContent = "\u2715";
      close.setAttribute("aria-label", "Close");
      close.addEventListener("click", () => {
        try {
          toast.remove();
        } catch {
        }
      });
      toast.appendChild(text);
      toast.appendChild(reload);
      toast.appendChild(close);
      try {
        doc.body.appendChild(toast);
      } catch {
      }
      try {
        const later = typeof win.setTimeout === "function" ? win.setTimeout.bind(win) : setTimeout;
        later(() => toast.remove(), 2e4);
      } catch {
      }
      return why;
    };
    if (typeof win.setInterval === "function") {
      try {
        GM_addStyle(PERF_WATCH_CSS);
      } catch {
      }
      win.setInterval(perfCheck, intervalMs);
    }
    if (typeof win.addEventListener === "function") win.addEventListener("r34th:perf-check", perfCheck);
    return { check: perfCheck };
  };

  // src/stats.js
  var VIEWED_KEY = "r34_viewed_posts";
  var DOWNLOADED_KEY = "r34_downloaded_posts";
  var UNSEEN_KEY = "r34_unseen_posts";
  var STATS_REV_KEY = "r34_stats_rev";
  var STATS_LIMIT = 5e4;
  var LEGACY_KEYS = {
    viewed: "steamy34_viewed",
    downloaded: "steamy34_downloaded",
    unseen: "steamy34_unseen"
  };
  var lastReadFailed = false;
  var gmRead = (key) => {
    lastReadFailed = false;
    try {
      if (typeof GM_getValue === "function") {
        const value = GM_getValue(key, null);
        if (value === void 0) lastReadFailed = true;
        return value === null ? void 0 : value;
      }
    } catch {
      lastReadFailed = true;
    }
    return void 0;
  };
  var gmWrite = (key, value) => {
    try {
      if (typeof GM_setValue === "function") {
        GM_setValue(key, value);
        return true;
      }
    } catch {
    }
    return false;
  };
  var asMap = (value) => value && typeof value === "object" && !Array.isArray(value) ? { ...value } : null;
  var readMap = (ownKey, legacyKey) => {
    const own = asMap(gmRead(ownKey));
    if (own) return own;
    if (lastReadFailed) return {};
    const legacy = asMap(gmRead(legacyKey));
    if (legacy) {
      gmWrite(ownKey, legacy);
      return legacy;
    }
    return {};
  };
  var viewed = null;
  var downloaded = null;
  var unseen = null;
  var viewedPending = {};
  var viewedSaveTimer = null;
  var revSeen = null;
  var touchedNow = /* @__PURE__ */ new Set();
  var ensureLoaded = () => {
    if (!viewed) viewed = readMap(VIEWED_KEY, LEGACY_KEYS.viewed);
    if (!downloaded) downloaded = readMap(DOWNLOADED_KEY, LEGACY_KEYS.downloaded);
    if (!unseen) unseen = readMap(UNSEEN_KEY, LEGACY_KEYS.unseen);
  };
  var trimMap = (map) => {
    const ids = Object.keys(map);
    if (ids.length <= STATS_LIMIT) return;
    ids.sort((a, b) => map[a] - map[b]).slice(0, ids.length - STATS_LIMIT).forEach((id) => {
      delete map[id];
    });
  };
  var bumpRev = () => {
    const now = Date.now();
    revSeen = now;
    gmWrite(STATS_REV_KEY, now);
  };
  var setUnseen = (id, on) => {
    ensureLoaded();
    if (!!unseen[id] === on) return;
    if (on) unseen[id] = Date.now();
    else delete unseen[id];
    trimMap(unseen);
    gmWrite(UNSEEN_KEY, unseen);
  };
  var getUnseen = () => {
    ensureLoaded();
    return unseen;
  };
  var isViewed = (id) => {
    if (!id) return false;
    ensureLoaded();
    return !!viewed[String(id)];
  };
  var isDownloaded = (id) => {
    if (!id) return false;
    ensureLoaded();
    return !!downloaded[String(id)];
  };
  var isSeen = (id, done) => isViewed(id) || !!done && !getUnseen()[String(id)];
  var saveViewed = () => {
    if (viewedSaveTimer) {
      clearTimeout(viewedSaveTimer);
      viewedSaveTimer = null;
    }
    const pendingIds = Object.keys(viewedPending);
    if (!pendingIds.length) return;
    ensureLoaded();
    const fresh = asMap(gmRead(VIEWED_KEY));
    if (lastReadFailed) return;
    const merged = { ...fresh || {}, ...viewed, ...viewedPending };
    pendingIds.forEach((id) => {
      delete viewedPending[id];
    });
    trimMap(merged);
    viewed = merged;
    gmWrite(VIEWED_KEY, viewed);
    bumpRev();
  };
  var flushStats = () => {
    if (Object.keys(viewedPending).length) saveViewed();
  };
  var scheduleViewedSave = () => {
    if (viewedSaveTimer) clearTimeout(viewedSaveTimer);
    viewedSaveTimer = setTimeout(() => {
      viewedSaveTimer = null;
      saveViewed();
    }, 1200);
  };
  var rememberView = (id) => {
    if (!id) return;
    const key = String(id);
    touchedNow.add(key);
    if (!CONFIG.trackViewed) return;
    ensureLoaded();
    if (unseen[key]) setUnseen(key, false);
    viewed[key] = Date.now();
    viewedPending[key] = viewed[key];
    scheduleViewedSave();
  };
  var rememberDownload = (id) => {
    if (!id) return;
    const key = String(id);
    touchedNow.add(key);
    if (!CONFIG.trackDownloaded) return;
    ensureLoaded();
    const fresh = asMap(gmRead(DOWNLOADED_KEY));
    if (lastReadFailed) return;
    downloaded = { ...fresh || {}, ...downloaded, [key]: Date.now() };
    trimMap(downloaded);
    gmWrite(DOWNLOADED_KEY, downloaded);
    bumpRev();
  };
  var setViewed = (id, on) => {
    if (!id) return;
    const key = String(id);
    ensureLoaded();
    if (on) {
      touchedNow.add(key);
      setUnseen(key, false);
      if (!CONFIG.trackViewed) return;
      viewed[key] = viewedPending[key] = Date.now();
      scheduleViewedSave();
      return;
    }
    delete viewedPending[key];
    delete viewed[key];
    touchedNow.delete(key);
    const fresh = asMap(gmRead(VIEWED_KEY));
    if (!lastReadFailed && fresh) {
      delete fresh[key];
      viewed = { ...fresh, ...viewed };
    }
    delete viewed[key];
    if (isDownloaded(key)) setUnseen(key, true);
    gmWrite(VIEWED_KEY, viewed);
    bumpRev();
  };
  var thumbPostId = (thumb) => {
    if (!thumb) return null;
    if (thumb.id && /^p\d+$/.test(thumb.id)) return thumb.id.slice(1);
    const a = thumb.querySelector?.('a[href*="page=post"][href*="id="], a[href*="id="], a[id^="p"]');
    if (a) {
      if (a.id && /^p\d+$/.test(a.id)) return a.id.slice(1);
      try {
        const id = new URL(a.href || a.getAttribute?.("href") || "", location.href).searchParams.get("id");
        if (id) return id;
      } catch {
      }
    }
    return null;
  };
  var setClass2 = (el, cls, on) => {
    if (!el || !el.classList) return;
    try {
      if (on) el.classList.add(cls);
      else el.classList.remove(cls);
    } catch {
    }
  };
  var MARK_SVG = {
    dl: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/></svg>',
    seen: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>'
  };
  var markThumbs = (root) => {
    if (!root) return;
    if (!CONFIG.trackViewed && !CONFIG.trackDownloaded) return;
    ensureLoaded();
    const thumbs = root.matches && root.matches("span.thumb") ? [root] : Array.from(root.querySelectorAll ? root.querySelectorAll("span.thumb") : []);
    thumbs.forEach((thumb) => {
      if (!thumb) return;
      if (!thumb.dataset.r34StatsId) thumb.dataset.r34StatsId = thumbPostId(thumb) || "";
      const id = thumb.dataset.r34StatsId;
      const done = !!(CONFIG.trackDownloaded && id && isDownloaded(id));
      const seen = !!(CONFIG.trackViewed && id && isSeen(id, done));
      setClass2(thumb, "r34-was-downloaded", done);
      setClass2(thumb, "r34-was-viewed", seen);
      setClass2(thumb, "r34-stats-touched", !!id && touchedNow.has(id));
      const want = done ? "dl" : seen ? "seen" : "";
      let mark = thumb.querySelector(".r34-stats-mark");
      if (!want || !CONFIG.thumbMarks) {
        if (mark) mark.remove();
        return;
      }
      if (!mark) {
        mark = document.createElement("span");
        mark.className = "r34-stats-mark";
        mark.setAttribute("role", "button");
        mark.addEventListener("click", (e) => {
          const kind = mark.dataset.kind;
          if (kind === "seen") {
            e.preventDefault();
            e.stopPropagation();
            const pid = thumb.dataset.r34StatsId || thumbPostId(thumb);
            setViewed(pid, false);
            markThumbs(thumb);
            return;
          }
          const link = thumb.querySelector("a[href]");
          if (link && typeof link.click === "function") link.click();
          else if (e && typeof e.stopPropagation === "function") e.stopPropagation();
        });
        thumb.appendChild(mark);
      }
      if (mark.dataset.kind !== want) {
        mark.dataset.kind = want;
        mark.className = "r34-stats-mark" + (want === "seen" ? " r34-stats-seen" : "");
        mark.innerHTML = want === "dl" ? MARK_SVG.dl : MARK_SVG.seen;
        mark.title = want === "dl" ? "Downloaded \u2013 click to open" : "Viewed \u2013 click to mark as not viewed";
        mark.setAttribute("aria-label", want === "dl" ? "Downloaded" : "Viewed");
      }
    });
  };
  var trackCurrentPost = () => {
    const route = getRoute();
    if (route.isPostView && route.id) rememberView(String(route.id));
  };
  var setupStatsTracking = () => {
    GM_addStyle(STATS_CSS);
    window.addEventListener("pagehide", flushStats);
    window.addEventListener("focus", () => {
      if (!CONFIG.trackViewed && !CONFIG.trackDownloaded) return;
      const rev = Number(gmRead(STATS_REV_KEY)) || 0;
      if (revSeen === null) revSeen = rev;
      if (rev === revSeen) return;
      revSeen = rev;
      viewed = readMap(VIEWED_KEY, LEGACY_KEYS.viewed);
      downloaded = readMap(DOWNLOADED_KEY, LEGACY_KEYS.downloaded);
      unseen = readMap(UNSEEN_KEY, LEGACY_KEYS.unseen);
      markThumbs(document);
    });
    document.addEventListener("click", (e) => {
      if (!CONFIG.trackDownloaded) return;
      const anchor = e.target && e.target.closest ? e.target.closest("a[href]") : null;
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      const isMediaLink = anchor.hasAttribute("download") || /\.(?:jpe?g|png|gif|webp|bmp|webm|mp4|mov)(?:[?#]|$)/i.test(href);
      if (!isMediaLink) return;
      const thumb = anchor.closest("span.thumb");
      const route = getRoute();
      const id = thumb && thumbPostId(thumb) || (route.isPostView ? route.id : null);
      if (!id) return;
      setTimeout(() => {
        rememberDownload(id);
        markThumbs(thumb || document);
      }, 0);
    }, true);
  };

  // src/fastview.js
  var DEBUG = false;
  var log = (...args) => {
    if (DEBUG) console.log("[FastView]", ...args);
  };
  var scrub = (url) => String(url).replace(/([?&](?:api_key|user_id)=)[^&]*/g, "$1***");
  var PREFETCH = {
    rightMouseDown: true,
    hover: false,
    hoverDelay: 300,
    neighbors: 0,
    videoBytes: false
  };
  var MAX_RETRIES2 = 1;
  var RETRY_DELAY_MS = 300;
  var NAVIGATE_THROTTLE_MS = 160;
  var DRAG_TOLERANCE = 15;
  var SELECTORS = {
    thumb: "span.thumb, .post-preview img, .thumbnail-preview img, .preview"
  };
  var sleep4 = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  var LRUCache = class {
    constructor(limit = 200) {
      this.limit = limit;
      this.map = /* @__PURE__ */ new Map();
    }
    get(key) {
      if (!this.map.has(key)) return void 0;
      const value = this.map.get(key);
      this.map.delete(key);
      this.map.set(key, value);
      return value;
    }
    has(key) {
      return this.map.has(key);
    }
    set(key, value) {
      if (this.limit <= 0) return;
      if (this.map.has(key)) {
        this.map.delete(key);
      } else if (this.map.size >= this.limit) {
        this.map.delete(this.map.keys().next().value);
      }
      this.map.set(key, value);
    }
  };
  var mediaCache = new LRUCache(200);
  var inFlightMedia = /* @__PURE__ */ new Map();
  var preferWimgForImages = (src, isVideo) => isVideo ? String(src).replace("api-cdn-mp4.rule34.xxx", "ws-cdn-video.rule34.xxx") : String(src).replace("api-cdn.rule34.xxx", "wimg.rule34.xxx");
  var fetchText = async (url, timeout) => {
    const response = await gmRequest(url, { responseType: "text", timeout });
    const status = Number(response && response.status);
    if (status >= 200 && status < 300) {
      if (response.responseText !== void 0 && response.responseText !== null) return response.responseText;
      return response.response === void 0 || response.response === null ? "" : String(response.response);
    }
    const err = new Error("HTTP " + status);
    err.status = status;
    throw err;
  };
  var isRetryable = (err) => !!err && (/timeout/i.test(String(err.message || "")) || err.message === "network error" || typeof err.status === "number" && err.status >= 500);
  var smartFetch = async (url, isJson = false, timeout = 1e4) => {
    let lastErr = null;
    for (let attempt = 0; attempt <= MAX_RETRIES2; attempt++) {
      try {
        const text = await fetchText(url, timeout);
        if (isJson) return JSON.parse(text);
        return new DOMParser().parseFromString(text, "text/html");
      } catch (err) {
        lastErr = err;
        if (!isRetryable(err) || attempt === MAX_RETRIES2) break;
        log(`Fetch failed (${err.message}), retry ${attempt + 1}/${MAX_RETRIES2}:`, scrub(url));
        await sleep4(RETRY_DELAY_MS);
      }
    }
    throw lastErr;
  };
  var fetchMediaSource = async (pageUrl) => {
    try {
      const urlObj = new URL(pageUrl, window.location.origin);
      const postId = urlObj.searchParams.get("id");
      if (postId) {
        const { apiKey, userId } = getStoredCredentialsSync();
        if (apiKey && userId) {
          try {
            const apiUrl = buildApiUrl({
              page: "dapi",
              s: "post",
              q: "index",
              id: postId,
              json: 1,
              api_key: apiKey,
              user_id: userId
            });
            const jsonResponse = await smartFetch(apiUrl, true);
            const item = Array.isArray(jsonResponse) ? jsonResponse[0] : jsonResponse;
            const fileUrl = item && item.file_url;
            if (fileUrl) {
              const isVideo = /\.(mp4|webm|mov)$/i.test(fileUrl);
              const mediaInfo = { src: preferWimgForImages(fileUrl, isVideo), type: isVideo ? "video" : "image" };
              mediaCache.set(postId, mediaInfo);
              return mediaInfo;
            }
          } catch (apiErr) {
            log("API request failed, using HTML fallback\u2026", apiErr);
          }
        }
      }
      const doc = await smartFetch(pageUrl, false);
      const highResElement = doc.querySelector("#image") || doc.querySelector("#gelbooru-video source");
      if (highResElement) {
        const rawSrc = highResElement.getAttribute("src") || highResElement.src;
        const isVideo = highResElement.tagName === "SOURCE" || (rawSrc || "").endsWith(".mp4");
        const mediaInfo = { src: preferWimgForImages(rawSrc, isVideo), type: isVideo ? "video" : "image" };
        if (postId) mediaCache.set(postId, mediaInfo);
        return mediaInfo;
      }
      const metaImg = doc.querySelector('meta[property="og:image"]');
      const metaContent = metaImg && (metaImg.getAttribute("content") || metaImg.content);
      if (metaContent) {
        const mediaInfo = { src: preferWimgForImages(metaContent, false), type: "image" };
        if (postId) mediaCache.set(postId, mediaInfo);
        return mediaInfo;
      }
      return null;
    } catch (err) {
      log("Fetch error:", err);
      return null;
    }
  };
  var getMediaSource = (pageUrl) => {
    const urlObj = new URL(pageUrl, window.location.origin);
    const postId = urlObj.searchParams.get("id");
    if (!postId) return fetchMediaSource(pageUrl);
    const cached = mediaCache.get(postId);
    if (cached) return Promise.resolve(cached);
    const inFlight = inFlightMedia.get(postId);
    if (inFlight) return inFlight;
    const requestPromise = fetchMediaSource(pageUrl).finally(() => {
      if (inFlightMedia.get(postId) === requestPromise) inFlightMedia.delete(postId);
    });
    inFlightMedia.set(postId, requestPromise);
    return requestPromise;
  };
  var prefetchedImages = /* @__PURE__ */ new Set();
  var prefetchBytes = (mediaInfo) => {
    if (!mediaInfo) return;
    if (mediaInfo.type === "video" && !PREFETCH.videoBytes) return;
    if (mediaInfo.type !== "image") return;
    if (prefetchedImages.has(mediaInfo.src)) return;
    prefetchedImages.add(mediaInfo.src);
    const img = new Image();
    img.decoding = "async";
    img.src = mediaInfo.src;
  };
  var prefetchMedia = (pageUrl) => {
    getMediaSource(pageUrl).then((info) => prefetchBytes(info)).catch((err) => log("Prefetch failed:", scrub(pageUrl), err));
  };
  var getPostIdFromThumb = (thumb) => {
    if (!thumb) return null;
    const container = thumb.closest("span.thumb, .thumb, article, .post") || thumb;
    const idMatch = String(container.id || "").match(/\d+/);
    return idMatch ? idMatch[0] : null;
  };
  var resolvePageUrl = (thumb) => {
    if (!thumb) return null;
    const link = thumb.querySelector('a[href*="page=post"][href*="id="]') || thumb.closest('a[href*="page=post"][href*="id="]') || thumb.querySelector('a[href*="id="]') || thumb.closest('a[href*="id="]');
    if (link) {
      const href = link.getAttribute ? link.getAttribute("href") : link.href;
      if (href) {
        try {
          const url = new URL(href, location.origin);
          if (url.searchParams.has("id")) return url.href;
        } catch {
        }
      }
    }
    const id = getPostIdFromThumb(thumb);
    return id ? `${location.origin}/index.php?page=post&s=view&id=${id}` : null;
  };
  var isThumbHidden = (thumb) => {
    if (!thumb || !thumb.isConnected) return true;
    if (thumb.closest('[data-r34th-hider-hidden="1"], [hidden]')) return true;
    if (thumb.closest('[style*="display: none"], [style*="display:none"], [style*="visibility: hidden"], [style*="visibility:hidden"]')) {
      return true;
    }
    const media = thumb.matches("img, video") ? [thumb] : Array.from(thumb.querySelectorAll("img, video"));
    for (const node of media) {
      if (node.tagName === "IMG" && node.matches('img.blacklist-img, img[src*="blacklisted.png"]')) return true;
      for (let el = node; el && el !== thumb.parentElement; el = el.parentElement) {
        if (el.hasAttribute && el.hasAttribute("hidden")) return true;
        if (el.dataset && el.dataset.r34thHiderHidden === "1") return true;
        const style = el.getAttribute && el.getAttribute("style") || "";
        if (/display\s*:\s*none/i.test(style) || /visibility\s*:\s*hidden/i.test(style)) return true;
        if (el === thumb) break;
      }
    }
    if (typeof thumb.checkVisibility === "function") {
      try {
        if (!thumb.checkVisibility({ checkVisibilityCSS: true })) return true;
      } catch {
      }
    }
    return thumb.offsetParent === null;
  };
  var markForThumb = (thumb) => {
    if (thumb && typeof thumb.closest === "function") {
      const span = thumb.closest("span.thumb");
      if (span) {
        markThumbs(span);
        return;
      }
      if (typeof thumb.matches === "function" && thumb.matches("span.thumb")) {
        markThumbs(thumb);
        return;
      }
    }
    markThumbs(document);
  };
  var extensionFor = (src, type) => {
    const clean = String(src || "").split(/[?#]/)[0];
    const match = clean.match(/\.([a-z0-9]{2,5})$/i);
    if (match) return match[1].toLowerCase();
    return type === "video" ? "mp4" : "jpg";
  };
  var saveBlob = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.style.display = "none";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => {
      try {
        URL.revokeObjectURL(url);
      } catch {
      }
    }, 1e4);
  };
  var setVisibility = (el, isVisible) => {
    el.style.opacity = isVisible ? "1" : "0";
    el.style.pointerEvents = isVisible ? "auto" : "none";
  };
  var initFastImageView = (postList, content) => {
    const fastViewEl = document.createElement("div");
    fastViewEl.className = "r34-fv-view";
    fastViewEl.setAttribute("role", "dialog");
    fastViewEl.setAttribute("aria-modal", "true");
    fastViewEl.setAttribute("aria-label", "FastView");
    const closeButton = document.createElement("button");
    closeButton.type = "button";
    closeButton.className = "r34-fv-close";
    closeButton.setAttribute("aria-label", "Close viewer");
    const downloadButton = document.createElement("button");
    downloadButton.type = "button";
    downloadButton.className = "r34-fv-download";
    downloadButton.textContent = "\u2B07 Download";
    downloadButton.title = "Download this file (marks the post as downloaded)";
    downloadButton.setAttribute("aria-label", "Download");
    const errorText = document.createElement("div");
    errorText.className = "r34-fv-error";
    errorText.hidden = true;
    errorText.setAttribute("role", "status");
    let currentMedia = null;
    let currentType = null;
    let currentSrc = "";
    let currentPageUrl = "";
    let currentPostId = null;
    let currentThumb = null;
    let openRequestId = 0;
    let isViewerOpen = false;
    let savedOverflow = null;
    let fastViewStartX = 0;
    let fastViewStartY = 0;
    let isFastViewRightClickHeld = false;
    let errorTimer = null;
    let lastNavigateAt = 0;
    let wheelAccumulator = 0;
    let wheelIdleTimer = null;
    const resetWheelAccumulator = () => {
      wheelAccumulator = 0;
      clearTimeout(wheelIdleTimer);
      wheelIdleTimer = null;
    };
    let hoverTimer = null;
    let lastHoverThumb = null;
    fastViewEl.appendChild(closeButton);
    fastViewEl.appendChild(downloadButton);
    fastViewEl.appendChild(errorText);
    content.appendChild(fastViewEl);
    setVisibility(fastViewEl, false);
    const hideLoadError = () => {
      clearTimeout(errorTimer);
      errorTimer = null;
      errorText.hidden = true;
    };
    const closeViewer = () => {
      openRequestId++;
      resetWheelAccumulator();
      lastNavigateAt = 0;
      hideLoadError();
      fastViewEl.classList.remove("r34-fv-loading");
      setVisibility(fastViewEl, false);
      isViewerOpen = false;
      document.body.style.overflow = savedOverflow ? savedOverflow.body : "";
      document.documentElement.style.overflow = savedOverflow ? savedOverflow.html : "";
      savedOverflow = null;
      if (currentMedia) {
        if (currentMedia.tagName === "VIDEO") currentMedia.pause();
        currentMedia.classList.remove("r34-fv-media-loading");
      }
      currentThumb = null;
    };
    const showLoadError = () => {
      fastViewEl.classList.remove("r34-fv-loading");
      if (currentMedia) currentMedia.classList.add("r34-fv-media-loading");
      errorText.textContent = "Media could not be loaded \u2013 closing the viewer\u2026";
      errorText.hidden = false;
      clearTimeout(errorTimer);
      errorTimer = setTimeout(() => {
        errorText.hidden = true;
        closeViewer();
      }, 1800);
    };
    const getNavItems = () => {
      const items = [];
      const byKey = /* @__PURE__ */ new Map();
      document.querySelectorAll(SELECTORS.thumb).forEach((el) => {
        const url = resolvePageUrl(el);
        if (!url) return;
        let postId;
        try {
          postId = new URL(url, location.origin).searchParams.get("id");
        } catch {
          return;
        }
        const key = postId || url;
        const item = { el, url, postId, hidden: isThumbHidden(el) };
        const existing = byKey.get(key);
        if (!existing) {
          byKey.set(key, item);
          items.push(item);
          return;
        }
        if (existing.hidden && !item.hidden) {
          const existingIndex = items.indexOf(existing);
          if (existingIndex !== -1) items.splice(existingIndex, 1);
          byKey.set(key, item);
          items.push(item);
        }
      });
      return items;
    };
    const findNavIndex = (items) => {
      if (currentPostId) {
        const byId = items.findIndex((item) => item.postId === currentPostId);
        if (byId !== -1) return byId;
      }
      if (currentPageUrl) {
        const byUrl = items.findIndex((item) => item.url === currentPageUrl);
        if (byUrl !== -1) return byUrl;
      }
      if (currentThumb) {
        const byEl = items.findIndex((item) => item.el === currentThumb || item.el.contains(currentThumb));
        if (byEl !== -1) return byEl;
      }
      return -1;
    };
    const findNextVisibleIndex = (items, startIndex, direction) => {
      for (let i = startIndex + direction; i >= 0 && i < items.length; i += direction) {
        if (!items[i].hidden) return i;
      }
      return -1;
    };
    const ensureMediaElement = (type, src) => {
      if (currentMedia && (currentType !== type || type === "image")) {
        if (currentMedia.tagName === "VIDEO") {
          currentMedia.pause();
          currentMedia.removeAttribute("src");
          currentMedia.load();
        } else {
          currentMedia.removeAttribute("src");
        }
        currentMedia.remove();
        currentMedia = null;
        currentType = null;
        currentSrc = "";
      }
      if (!currentMedia) {
        const el = type === "video" ? document.createElement("video") : document.createElement("img");
        currentMedia = el;
        currentType = type;
        if (type === "image") {
          el.fetchPriority = "high";
          el.decoding = "async";
        } else {
          el.controls = true;
          el.autoplay = true;
          el.loop = true;
          el.volume = 0.15;
        }
        el.addEventListener("error", (e) => {
          const media = e.currentTarget;
          if (!isViewerOpen || media !== currentMedia || media.dataset.r34FvRequest !== String(openRequestId)) return;
          if (media.dataset.r34FvWimgFallback !== "1") {
            const fallbackUrl = String(media.src).replace("wimg.rule34.xxx", "api-cdn.rule34.xxx");
            if (fallbackUrl !== media.src) {
              media.dataset.r34FvWimgFallback = "1";
              log("wimg failed, switching to api-cdn fallback\u2026");
              media.src = fallbackUrl;
              return;
            }
          }
          showLoadError();
        });
        const showWhenReady = (e) => e.currentTarget.classList.remove("r34-fv-media-loading");
        el.addEventListener("load", showWhenReady);
        el.addEventListener("canplay", showWhenReady);
        fastViewEl.insertBefore(el, closeButton);
      }
      currentMedia.dataset.r34FvRequest = String(openRequestId);
      delete currentMedia.dataset.r34FvWimgFallback;
      if (currentSrc !== src) {
        if (type === "video") {
          currentMedia.classList.add("r34-fv-media-loading");
          currentSrc = src;
          currentMedia.src = src;
          currentMedia.load();
          try {
            const playResult = currentMedia.play();
            if (playResult && typeof playResult.catch === "function") playResult.catch(() => {
            });
          } catch {
          }
        } else {
          currentSrc = src;
          currentMedia.src = src;
        }
      } else {
        currentMedia.classList.remove("r34-fv-media-loading");
        if (type === "video") {
          try {
            const playResult = currentMedia.play();
            if (playResult && typeof playResult.catch === "function") playResult.catch(() => {
            });
          } catch {
          }
        }
      }
    };
    const prefetchNeighbors = (pageUrl) => {
      if (PREFETCH.neighbors <= 0) return;
      const items = getNavItems();
      const index = items.findIndex((item) => item.url === pageUrl);
      if (index === -1) return;
      let cursor = index;
      for (let prefetched = 0; prefetched < PREFETCH.neighbors; prefetched++) {
        cursor = findNextVisibleIndex(items, cursor, 1);
        if (cursor === -1) break;
        prefetchMedia(items[cursor].url);
      }
    };
    const downloadCurrent = async () => {
      if (!currentSrc) return;
      const originalText = downloadButton.textContent;
      downloadButton.disabled = true;
      downloadButton.textContent = "\u23F3 Saving\u2026";
      try {
        const res = await gmRequest(currentSrc, { responseType: "blob", timeout: 6e4 });
        if (!res || res.status < 200 || res.status >= 300) throw new Error("HTTP " + (res ? res.status : "?"));
        let blob = res.response;
        if (!(blob instanceof Blob)) blob = new Blob([blob]);
        saveBlob(blob, `r34_${currentPostId || "media"}.${extensionFor(currentSrc, currentType)}`);
        if (currentPostId) {
          rememberDownload(currentPostId);
          markForThumb(currentThumb);
        }
        downloadButton.textContent = "\u2713 Saved";
        setTimeout(() => {
          downloadButton.textContent = originalText;
        }, 1500);
      } catch (err) {
        log("Download failed:", err);
        downloadButton.textContent = "Download failed";
        setTimeout(() => {
          downloadButton.textContent = originalText;
        }, 1800);
      } finally {
        downloadButton.disabled = false;
      }
    };
    const openMedia = async (pageUrl, thumbEl = null) => {
      const requestId = ++openRequestId;
      resetWheelAccumulator();
      currentPageUrl = pageUrl;
      currentThumb = thumbEl || null;
      try {
        currentPostId = new URL(pageUrl, location.origin).searchParams.get("id");
      } catch {
        currentPostId = null;
      }
      if (currentPostId) {
        rememberView(currentPostId);
        markForThumb(currentThumb);
      }
      hideLoadError();
      if (!isViewerOpen) {
        savedOverflow = {
          body: document.body.style.overflow,
          html: document.documentElement.style.overflow
        };
      }
      setVisibility(fastViewEl, true);
      isViewerOpen = true;
      fastViewEl.classList.add("r34-fv-loading");
      document.body.style.overflow = "hidden";
      document.documentElement.style.overflow = "hidden";
      if (currentMedia) {
        if (currentMedia.tagName === "VIDEO") currentMedia.pause();
        currentMedia.classList.add("r34-fv-media-loading");
      }
      try {
        const mediaInfo = await getMediaSource(pageUrl);
        if (requestId !== openRequestId) return;
        if (!mediaInfo) throw new Error("No media source found");
        ensureMediaElement(mediaInfo.type, mediaInfo.src);
        fastViewEl.classList.remove("r34-fv-loading");
        prefetchNeighbors(pageUrl);
      } catch (err) {
        if (requestId !== openRequestId) return;
        log("Error in openMedia:", err);
        showLoadError();
      }
    };
    const navigate = (direction) => {
      if (!isViewerOpen) return;
      const items = getNavItems();
      if (!items.length) return;
      const index = findNavIndex(items);
      if (index === -1) return;
      const targetIndex = findNextVisibleIndex(items, index, direction);
      if (targetIndex === -1) return;
      openMedia(items[targetIndex].url, items[targetIndex].el);
    };
    const requestNavigation = (direction) => {
      const now = Date.now();
      if (now - lastNavigateAt < NAVIGATE_THROTTLE_MS) return;
      lastNavigateAt = now;
      navigate(direction);
    };
    const onThumbMouseOver = (e) => {
      if (!PREFETCH.hover) return;
      const thumb = e.target.closest(SELECTORS.thumb);
      if (!thumb || !postList.contains(thumb)) return;
      if (thumb === lastHoverThumb) return;
      clearTimeout(hoverTimer);
      lastHoverThumb = thumb;
      hoverTimer = setTimeout(() => {
        const pageUrl = resolvePageUrl(thumb);
        if (pageUrl) prefetchMedia(pageUrl);
      }, PREFETCH.hoverDelay);
    };
    const onThumbMouseOut = (e) => {
      const thumb = e.target.closest(SELECTORS.thumb);
      if (!thumb || thumb !== lastHoverThumb) return;
      if (e.relatedTarget && thumb.contains(e.relatedTarget)) return;
      clearTimeout(hoverTimer);
      hoverTimer = null;
      lastHoverThumb = null;
    };
    postList.addEventListener("mouseover", onThumbMouseOver);
    postList.addEventListener("mouseout", onThumbMouseOut);
    const onPostListMouseDown = (e) => {
      if (e.button === 2) {
        const thumb = e.target.closest(SELECTORS.thumb);
        if (thumb && postList.contains(thumb)) {
          isFastViewRightClickHeld = true;
          fastViewStartX = e.clientX;
          fastViewStartY = e.clientY;
          if (PREFETCH.rightMouseDown) {
            const pageUrl = resolvePageUrl(thumb);
            if (pageUrl) prefetchMedia(pageUrl);
          }
        }
      }
    };
    const onPostListMouseUp = (e) => {
      if (e.button === 2 && isFastViewRightClickHeld) {
        isFastViewRightClickHeld = false;
        const thumb = e.target.closest(SELECTORS.thumb);
        if (!thumb) return;
        const diffX = Math.abs(e.clientX - fastViewStartX);
        const diffY = Math.abs(e.clientY - fastViewStartY);
        if (diffX < DRAG_TOLERANCE && diffY < DRAG_TOLERANCE) {
          e.stopPropagation();
          const pageUrl = resolvePageUrl(thumb);
          if (pageUrl) openMedia(pageUrl, thumb);
        }
      }
    };
    const onPostListContextMenu = (e) => {
      const thumb = e.target.closest(SELECTORS.thumb);
      if (!thumb) return;
      const diffX = Math.abs(e.clientX - fastViewStartX);
      const diffY = Math.abs(e.clientY - fastViewStartY);
      if (diffX < DRAG_TOLERANCE && diffY < DRAG_TOLERANCE) e.preventDefault();
    };
    postList.addEventListener("mousedown", onPostListMouseDown);
    postList.addEventListener("mouseup", onPostListMouseUp);
    postList.addEventListener("contextmenu", onPostListContextMenu);
    closeButton.addEventListener("click", closeViewer);
    downloadButton.addEventListener("click", () => {
      downloadCurrent();
    });
    const onDocumentKeyDown = (e) => {
      if (e.key === "Escape") {
        if (isViewerOpen) closeViewer();
        return;
      }
      if (!isViewerOpen) return;
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        e.preventDefault();
        e.stopPropagation();
        requestNavigation(1);
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        e.preventDefault();
        e.stopPropagation();
        requestNavigation(-1);
      }
    };
    document.addEventListener("keydown", onDocumentKeyDown);
    const onWindowMouseMove = (e) => {
      if (isViewerOpen && isFastViewRightClickHeld) e.stopImmediatePropagation();
    };
    window.addEventListener("mousemove", onWindowMouseMove, { capture: true, passive: false });
    const onOverlayMouseDown = (e) => {
      if (e.button === 2) {
        isFastViewRightClickHeld = true;
        fastViewStartX = e.clientX;
        fastViewStartY = e.clientY;
        e.stopPropagation();
      }
    };
    const onOverlayMouseUp = (e) => {
      if (e.button === 2 && isFastViewRightClickHeld) {
        isFastViewRightClickHeld = false;
        const diffX = Math.abs(e.clientX - fastViewStartX);
        const diffY = Math.abs(e.clientY - fastViewStartY);
        if (diffX < DRAG_TOLERANCE && diffY < DRAG_TOLERANCE) setTimeout(closeViewer, 0);
      }
    };
    const onOverlayContextMenu = (e) => {
      e.preventDefault();
      e.stopPropagation();
    };
    const onOverlayWheel = (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!isViewerOpen) return;
      const factor = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1;
      const raw = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * factor;
      if (!raw) return;
      if (wheelAccumulator && Math.sign(wheelAccumulator) !== Math.sign(raw)) wheelAccumulator = 0;
      wheelAccumulator += raw;
      clearTimeout(wheelIdleTimer);
      wheelIdleTimer = setTimeout(resetWheelAccumulator, 220);
      if (Math.abs(wheelAccumulator) < 40) return;
      const direction = wheelAccumulator > 0 ? 1 : -1;
      wheelAccumulator = 0;
      requestNavigation(direction);
    };
    const onOverlayClick = (e) => {
      if (e.target === fastViewEl || currentMedia && currentMedia.tagName === "IMG" && currentMedia.contains(e.target)) {
        const requestAtClick = openRequestId;
        setTimeout(() => {
          if (isViewerOpen && openRequestId === requestAtClick) closeViewer();
        }, 100);
      }
    };
    fastViewEl.addEventListener("mousedown", onOverlayMouseDown);
    fastViewEl.addEventListener("mouseup", onOverlayMouseUp);
    fastViewEl.addEventListener("contextmenu", onOverlayContextMenu);
    fastViewEl.addEventListener("wheel", onOverlayWheel, { passive: false });
    fastViewEl.addEventListener("click", onOverlayClick, { passive: true });
  };
  var setupFastView = () => {
    GM_addStyle(FASTVIEW_CSS);
    try {
      ["https://api.rule34.xxx", "https://api-cdn.rule34.xxx", "https://wimg.rule34.xxx", "https://ws-cdn-video.rule34.xxx"].forEach((host) => {
        const link = document.createElement("link");
        link.rel = "preconnect";
        link.href = host;
        document.head.appendChild(link);
      });
    } catch {
    }
    initFastImageView(document.body, document.body);
  };

  // src/init.js
  var cleanup = () => {
    observers.forEach((obs) => {
      try {
        obs.disconnect();
      } catch (e) {
        console.debug("Observer disconnect failed:", e);
      }
    });
    observers.length = 0;
  };
  var init2 = async () => {
    TAG.initObservers();
    TAG.processAll();
    await handleOptionsPage();
    let canRestore = false;
    if (CONFIG.restoreDeletedPost) canRestore = await checkApiKey();
    if (CONFIG.favoriteOnMouse) setupFavoriteOnHover();
    if (CONFIG.collapsibleHeader) setupCollapsibleHeader();
    setupCloudflareUi();
    setupPerformanceWatch();
    setupControlPanel();
    setupSidebarIntegration();
    if (CONFIG.trackViewed || CONFIG.trackDownloaded || CONFIG.thumbMarks) setupStatsTracking();
    if (CONFIG.fastView) setupFastView();
    if (CONFIG.thumbOverlay) setupThumbOverlay();
    if (CONFIG.infiniteScroll) setupInfiniteScroll();
    const favHighlightOn = CONFIG.favoritesEnhancer && CONFIG.favHighlight;
    if (CONFIG.favoritesEnhancer && (CONFIG.favHighlight || CONFIG.favGallery)) {
      setupFavoritesEnhancer({ highlight: CONFIG.favHighlight, gallery: CONFIG.favGallery });
    }
    if (CONFIG.restoreDeletedPost && canRestore && getRoute().isPostView) setTimeout(restoreDeletedPost, 500);
    const runAll = (contexts = [document]) => {
      const unique = dedupeContexts(contexts);
      TAG.processAll();
      unique.forEach((ctx) => {
        if (CONFIG.hideBlacklisted) hideBlacklisted(ctx);
        if (CONFIG.removeDuplicates) removeDuplicateThumbnails(ctx);
        if (CONFIG.removeAnnoyances) removeAnnoyances(ctx);
        if (CONFIG.fixPaginatorLinks) fixPaginatorLinks(ctx);
        if (CONFIG.removePidParameter) removePidParameter(ctx);
        if (CONFIG.nativeLazyLoading) setNativeLazyLoading(ctx);
        if (CONFIG.removeThumbTitles) removeThumbTitle(ctx);
        if (CONFIG.favoriteMarker && !favHighlightOn) markFavoritedThumbs(ctx);
        if (CONFIG.trackViewed || CONFIG.trackDownloaded) markThumbs(ctx);
      });
      trackCurrentPost();
      if (CONFIG.hideEmptyThumbSpans) {
        const defer = window.requestIdleCallback || ((cb) => setTimeout(cb, 200));
        defer(() => unique.forEach((ctx) => hideEmptyThumbSpans(ctx)));
      }
      if (CONFIG.cleanupFavoritesArtifacts) cleanupFavoritesArtifacts();
    };
    runAll();
    if (CONFIG.pageIndicator) updatePageIndicator();
    if (CONFIG.faviconChanger) updateFavicon();
    const addedNodesBuffer = /* @__PURE__ */ new Set();
    let routeTransitionPending = false;
    let routeTransitionHref = null;
    let routeTransitionStartedAt = 0;
    let lastRelevantMutationAt = 0;
    let routeTransitionBaseline = "";
    let routeTransitionBaselineNodes = null;
    let routeChangeTimer = null;
    const processAddedNodes = debounce(() => {
      if (routeTransitionPending || addedNodesBuffer.size === 0) return;
      runAll(Array.from(addedNodesBuffer));
      addedNodesBuffer.clear();
    }, CONSTANTS.DEBOUNCE_MUTATION_MS);
    const getRouteContentNodes = (href) => {
      const route = getRoute(href);
      if (route.isPostView) {
        return {
          primary: document.querySelector(".status-notice"),
          secondary: document.querySelector("#fit-to-screen"),
          media: document.querySelector("#fit-to-screen")?.firstElementChild
        };
      }
      if (route.isFavoritesView || route.page === "post" && route.section === "list") {
        const content = document.querySelector("#content");
        return {
          primary: content,
          secondary: content?.querySelector("div.image-list") || document.querySelector("div.image-list"),
          media: null
        };
      }
      return { primary: null, secondary: null, media: null };
    };
    const getRouteContentSignature = (href) => {
      const route = getRoute(href);
      if (route.isPostView) {
        const notice = document.querySelector(".status-notice");
        const fitToScreen = document.querySelector("#fit-to-screen");
        const media = fitToScreen?.firstElementChild;
        return [
          "post",
          notice?.textContent?.slice(0, 200) || "",
          fitToScreen?.childElementCount || 0,
          media?.tagName || "",
          media?.getAttribute?.("src") || ""
        ].join("|");
      }
      if (route.isFavoritesView || route.page === "post" && route.section === "list") {
        const content = document.querySelector("#content");
        const imageList = content?.querySelector("div.image-list") || document.querySelector("div.image-list");
        const thumbs = imageList ? Array.from(imageList.querySelectorAll("span.thumb")) : [];
        const thumbIds = thumbs.map((thumb) => thumb.id).join(",");
        return [
          "list",
          content?.childElementCount || 0,
          imageList?.childElementCount || 0,
          thumbIds
        ].join("|");
      }
      return `${route.page || ""}|${route.section || ""}|${route.url.search}`;
    };
    const isRouteContentReady = (href) => {
      const route = getRoute(href);
      if (!(route.isPostView || route.isFavoritesView || route.page === "post" && route.section === "list")) {
        return true;
      }
      if (getRouteContentSignature(href) !== routeTransitionBaseline) return true;
      const currentNodes = getRouteContentNodes(href);
      const baselineNodes = routeTransitionBaselineNodes;
      return Boolean(
        baselineNodes && (currentNodes.primary !== baselineNodes.primary || currentNodes.secondary !== baselineNodes.secondary || currentNodes.media !== baselineNodes.media)
      );
    };
    const mutationTouchesRouteContent = (mutation) => {
      const contentSelector = "#content, div.image-list, .status-notice, #fit-to-screen";
      const target = mutation.target?.nodeType === 1 ? mutation.target : mutation.target?.parentElement;
      if (target?.closest?.(contentSelector)) return true;
      const changedNodes = [...mutation.addedNodes, ...mutation.removedNodes];
      return changedNodes.some(
        (node) => node.nodeType === 1 && (node.matches?.(contentSelector) || node.querySelector?.(contentSelector))
      );
    };
    const scheduleRouteScan = () => {
      clearTimeout(routeChangeTimer);
      routeChangeTimer = setTimeout(() => {
        if (!routeTransitionPending) return;
        const now = performance.now();
        const elapsed = now - routeTransitionStartedAt;
        const quietFor = now - lastRelevantMutationAt;
        const maxWait = CONSTANTS.ROUTE_TRANSITION_MAX_WAIT_MS;
        const contentReady = isRouteContentReady(routeTransitionHref);
        if (elapsed < maxWait && quietFor < CONSTANTS.DEBOUNCE_URL_MS || elapsed < maxWait && !contentReady) {
          scheduleRouteScan();
          return;
        }
        if (location.href !== routeTransitionHref) {
          routeTransitionPending = false;
          routeTransitionBaselineNodes = null;
          addedNodesBuffer.clear();
          return;
        }
        routeTransitionPending = false;
        addedNodesBuffer.clear();
        if (CONFIG.removeDuplicates && typeof removeDuplicateThumbnails.reset === "function") {
          removeDuplicateThumbnails.reset();
        }
        runAll();
        if (CONFIG.favoritesEnhancer && CONFIG.favHighlight) refreshFavoriteHighlights();
        routeTransitionBaselineNodes = null;
        if (CONFIG.pageIndicator) updatePageIndicator();
        if (CONFIG.restoreDeletedPost && canRestore && getRoute(routeTransitionHref).isPostView) {
          restoreDeletedPost();
        }
      }, CONSTANTS.DEBOUNCE_URL_MS);
    };
    const observer = new MutationObserver((mutations) => {
      let needsUpdate = false;
      for (const m of mutations) {
        if (routeTransitionPending && mutationTouchesRouteContent(m)) {
          lastRelevantMutationAt = performance.now();
          scheduleRouteScan();
        }
        for (const n of m.addedNodes) {
          if (n.nodeType === 1) {
            if (n.id === "content") {
              addedNodesBuffer.clear();
              addedNodesBuffer.add(n);
              needsUpdate = true;
              break;
            }
            const hasThumb = n.matches?.(".thumb") || n.classList?.contains("image-list") || n.querySelector && n.querySelector(".thumb");
            const isFavoritesArtifact = CONFIG.cleanupFavoritesArtifacts && getRoute().isFavoritesView && (n.tagName === "BR" || n.querySelector?.("a#pi") || n.matches?.("a#pi"));
            if (hasThumb || isFavoritesArtifact) {
              addedNodesBuffer.add(n);
              needsUpdate = true;
            }
          }
        }
      }
      if (needsUpdate && !routeTransitionPending) processAddedNodes();
    });
    observers.push(observer);
    observer.observe(document.body, { childList: true, subtree: true });
    let lastHref = location.href;
    const handleUrlChangeImmediate = () => {
      const newUrl = new URL(location.href);
      const oldUrl = new URL(lastHref);
      if (newUrl.href === oldUrl.href) return;
      const isPageChange = newUrl.pathname !== oldUrl.pathname || newUrl.search !== oldUrl.search;
      lastHref = newUrl.href;
      TAG.reloadForRoute();
      if (CONFIG.favoritesEnhancer && CONFIG.favHighlight) refreshFavoriteHighlights();
      if (CONFIG.favoritesEnhancer && CONFIG.favGallery) refreshFavoritesRoute();
      if (CONFIG.removeDuplicates && typeof removeDuplicateThumbnails.reset === "function") {
        removeDuplicateThumbnails.reset();
      }
      if (isPageChange) {
        if (CONFIG.faviconChanger) updateFavicon();
        if (CONFIG.pageIndicator) updatePageIndicator();
        routeTransitionPending = true;
        routeTransitionHref = newUrl.href;
        routeTransitionStartedAt = performance.now();
        lastRelevantMutationAt = routeTransitionStartedAt;
        routeTransitionBaseline = getRouteContentSignature(routeTransitionHref);
        routeTransitionBaselineNodes = getRouteContentNodes(routeTransitionHref);
        addedNodesBuffer.clear();
        scheduleRouteScan();
      }
    };
    const debouncedHeadObserver = debounce(handleUrlChangeImmediate, CONSTANTS.DEBOUNCE_URL_MS);
    const headObserver = new MutationObserver(debouncedHeadObserver);
    observers.push(headObserver);
    headObserver.observe(document.head || document.documentElement, { childList: true, subtree: true });
    window.addEventListener("popstate", handleUrlChangeImmediate);
    window.addEventListener("pushstate", handleUrlChangeImmediate);
    window.addEventListener("replacestate", handleUrlChangeImmediate);
    window.addEventListener("beforeunload", cleanup);
    const wrapHistoryMethod = (type) => {
      const orig = history[type];
      return function() {
        const rv = orig.apply(this, arguments);
        window.dispatchEvent(new Event(type.toLowerCase()));
        return rv;
      };
    };
    history.pushState = wrapHistoryMethod("pushState");
    history.replaceState = wrapHistoryMethod("replaceState");
  };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init2);
  else init2();
})();

})();
