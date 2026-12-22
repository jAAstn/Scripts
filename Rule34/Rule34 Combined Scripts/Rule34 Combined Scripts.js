// ==UserScript==
// @name         Rule34 Combined Scripts
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      5.45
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
// @connect      *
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
  // src/core.js
  var observers = [];
  var API_KEY_NAME = "r34_api_key";
  var USER_ID_NAME = "r34_user_id";
  var REMINDER_KEY = "r34_api_reminder";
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
    infiniteScroll: true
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
  var validateCredentials = async (apiKey, userId) => {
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
      const response = await gmRequest(testUrl);
      if (response.status !== 200) return false;
      const body = response.response;
      if (!body) return false;
      if (typeof body === "string") {
        try {
          JSON.parse(body);
        } catch {
          return false;
        }
      } else if (typeof body === "object") {
        if (body.error || body.message || body.success === false) return false;
      }
      return true;
    } catch {
      return false;
    }
  };
  async function handleOptionsPage() {
    if (!getRoute().isOptionsPage) return;
    const credTextarea = Array.from(document.querySelectorAll("textarea")).find((ta) => ta.value.includes("&api_key=") && ta.value.includes("&user_id="));
    if (credTextarea) {
      try {
        const params = new URLSearchParams(credTextarea.value.replace(/&amp;/g, "&"));
        const apiKey = params.get("api_key");
        const userId = params.get("user_id");
        if (apiKey && userId) {
          const isValid = await validateCredentials(apiKey, userId);
          if (isValid) {
            await GM.setValue(API_KEY_NAME, apiKey);
            await GM.setValue(USER_ID_NAME, userId);
            const banner = document.createElement("div");
            banner.textContent = "Rule34 Combined Scripts: API Key and User ID validated and saved!";
            Object.assign(banner.style, { backgroundColor: "#4CAF50", color: "white", padding: "15px", textAlign: "center", position: "fixed", top: "0", left: "0", width: "100%", zIndex: "10000", fontSize: "16px" });
            document.body.prepend(banner);
            setTimeout(() => banner.remove(), CONSTANTS.BANNER_DISPLAY_MS);
          } else {
            alert("Invalid API credentials. Please check and try again.");
          }
        }
      } catch (e) {
        console.error("[Userscript] Could not parse API credentials.", e);
      }
    }
  }
  function showApiKeyPrompt() {
    const lastReminder = safeStorageGet(REMINDER_KEY);
    if (lastReminder && Date.now() - parseInt(lastReminder, 10) < 24 * 60 * 60 * 1e3) return;
    GM_addStyle(API_MODAL_CSS);
    const overlay = document.createElement("div");
    overlay.id = "r34-modal-overlay";
    overlay.innerHTML = `
            <div id="r34-modal-content">
                <p>For the "Restore Deleted Post" feature, this script now needs an API key. Please generate one or enter it manually.</p>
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
    document.getElementById("r34-generate-btn").addEventListener("click", () => window.location.href = "https://rule34.xxx/index.php?page=account&s=options");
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
      try {
        const params = new URLSearchParams(credString.startsWith("?") ? credString : "?" + credString);
        const apiKey = params.get("api_key");
        const userId = params.get("user_id");
        if (apiKey && userId) {
          const isValid = await validateCredentials(apiKey, userId);
          if (isValid) {
            await GM.setValue(API_KEY_NAME, apiKey);
            await GM.setValue(USER_ID_NAME, userId);
            alert("API Key and User ID validated and saved! The page will now reload.");
            location.reload();
          } else {
            alert("Invalid credentials. Please check and try again.");
          }
        } else alert("Invalid format. Please paste the full string.");
      } catch {
        alert("Could not parse the provided string.");
      }
    });
  }
  async function checkApiKey() {
    if (getRoute().isOptionsPage) return true;
    const apiKey = await GM.getValue(API_KEY_NAME);
    const userId = await GM.getValue(USER_ID_NAME);
    if (!apiKey || !userId) {
      console.log("Rule34 Combined Scripts: API key or User ID not found. Displaying prompt.");
      showApiKeyPrompt();
      return false;
    }
    return true;
  }
  async function restoreDeletedPost() {
    try {
      const notice = document.querySelector(".status-notice");
      if (!notice || !notice.innerText.includes("This post was deleted.")) return;
      const postId = getRoute().id;
      const existingContainer = document.getElementById("fit-to-screen");
      if (existingContainer && existingContainer.dataset.r34thRestored === postId) return;
      if (!postId) return;
      const apiKey = await GM.getValue(API_KEY_NAME, "");
      const userId = await GM.getValue(USER_ID_NAME, "");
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
        notice.innerText += `
[Userscript] Restored deleted media.`;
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
  }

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

  // src/version.js
  var VERSION = "5.45";

  // src/panel.js
  var PANEL_TAB_KEY = "r34_panel_tab";
  var ICONS = {
    core: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
    performance: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z"/></svg>',
    visual: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M3 16l5-5 4 4 3-3 6 6" stroke-linecap="round"/></svg>',
    smartskip: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1.4" fill="currentColor"/></svg>',
    saved: '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 3h12v18l-6-4-6 4z"/></svg>',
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
      keys: ["collapsibleHeader", "hideBlacklisted", "hideEmptyThumbSpans", "faviconChanger", "pageIndicator", "removeThumbTitles", "cleanupFavoritesArtifacts", "favoriteMarker", "thumbOverlay"]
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
    infiniteScroll: "L\xE4dt Suchergebnis-Seiten automatisch nach (ersetzt Pagetual)"
  };
  var featureLabel = (key) => key.replace(/([A-Z])/g, " $1").replace(/^./, (str) => str.toUpperCase());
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
    const pages = {};
    const navButtons = {};
    let savedHost = null;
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
      const sw = document.createElement("label");
      sw.className = "r34-sw";
      sw.htmlFor = id;
      const input = document.createElement("input");
      input.type = "checkbox";
      input.id = id;
      input.name = key;
      input.checked = !!CONFIG[key];
      input.addEventListener("change", markDirty);
      const track = document.createElement("span");
      track.className = "r34-sw-track";
      sw.appendChild(input);
      sw.appendChild(track);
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
        '<p class="r34-panel-ver">All settings stay in this browser.</p>'
      ].join("");
      page.appendChild(card);
      return page;
    };
    const SECTIONS = groups.map((group) => ({
      id: group.id,
      title: group.title,
      icon: group.icon,
      build: () => makeFeaturePage(group)
    })).concat([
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
          const row = body.querySelector('.r34-panel-row[data-key="' + it.key + '"]');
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
        if (document.querySelector(".r34-modal-overlay") || document.querySelector("#r34th-cf-overlay")) return;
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
  var REQUEST_TIMEOUT_MS = 12e3;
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
    timeoutMs = REQUEST_TIMEOUT_MS,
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
      request = requestHtml,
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
      this.request = fetchImpl ? (url, opts) => request(url, { ...opts, fetchImpl }) : request;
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
        const ms = opts.timeoutMs || opts.ms || REQUEST_TIMEOUT_MS;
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
          ms: opts.timeoutMs || opts.ms || REQUEST_TIMEOUT_MS,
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
  var BOTTOM_THRESHOLD = 600;
  var PRELOAD_THRESHOLD = 2200;
  var FETCH_TIMEOUT_MS = 3e4;
  var PRELOAD_TIMEOUT_MS = 12e3;
  var AUTO_CONTINUE_DELAY_MS = 400;
  var PARK_DISTANCE_PX = 4e3;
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
    const state = {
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
      const existing = state.layout && state.layout.firstBlock;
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
      if (state.layout && state.layout.statusEl && state.layout.statusEl.isConnected) return state.layout.statusEl;
      let el = document.getElementById("r34-inf-scroll-status");
      if (!el) {
        el = createStatusEl();
        const list = getImageList();
        if (list && list.parentNode) list.parentNode.insertBefore(el, list.nextSibling);
        else document.body.appendChild(el);
      }
      if (el.dataset) el.dataset.r34thInfAppended = "1";
      if (state.layout) state.layout.statusEl = el;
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
      const el = state.layout && state.layout.statusEl || document.getElementById("r34-inf-scroll-status");
      if (!el) return;
      clearElement(el);
      el.className = "";
      el.style.display = "none";
    };
    const broadcast = () => {
      window.dispatchEvent(new CustomEvent("r34th:inf-state", {
        detail: { page: state.currentPage + 1, paused: state.paused }
      }));
    };
    const isCurrent = (token) => token === state.routeToken;
    const clearTimers = () => {
      if (state.fetchTimer) {
        clearTimeout(state.fetchTimer);
        state.fetchTimer = null;
      }
      if (state.autoContinueTimer) {
        clearTimeout(state.autoContinueTimer);
        state.autoContinueTimer = null;
      }
      if (state.retryTimer) {
        clearTimeout(state.retryTimer);
        state.retryTimer = null;
      }
      if (state.cfRetryTimer) {
        clearTimeout(state.cfRetryTimer);
        state.cfRetryTimer = null;
      }
    };
    const clearChallengeWait = () => {
      if (state.cfPassedHandler) {
        window.removeEventListener("r34th:cf-passed", state.cfPassedHandler);
        state.cfPassedHandler = null;
      }
      if (state.cfRetryTimer) {
        clearTimeout(state.cfRetryTimer);
        state.cfRetryTimer = null;
      }
      state.challengePending = false;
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
      const layout = state.layout;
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
      state.layout = null;
    };
    const ensurePageLayout = () => {
      const list = getImageList();
      if (!list) return null;
      if (state.layout && state.layout.firstBlock === list && list.isConnected) {
        if (!state.layout.statusEl || !state.layout.statusEl.isConnected) {
          const status = createStatusEl();
          const lastBlock = Array.from(state.layout.blocks).pop();
          const parent2 = lastBlock && lastBlock.parentNode || list.parentNode;
          if (parent2) {
            if (lastBlock && lastBlock.parentNode === parent2) parent2.insertBefore(status, lastBlock.nextSibling);
            else parent2.appendChild(status);
          } else {
            document.body.appendChild(status);
          }
          state.layout.statusEl = status;
        }
        return state.layout;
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
        const firstDivider = makeDivider(info2.page + 1, true);
        parent.insertBefore(firstDivider, list);
        layout.dividers.add(firstDivider);
        const status = createStatusEl();
        parent.insertBefore(status, list.nextSibling);
        layout.statusEl = status;
      }
      if (typeof IntersectionObserver !== "undefined") {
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
        }, { rootMargin: `${PARK_DISTANCE_PX}px 0px ${PARK_DISTANCE_PX}px 0px` });
        layout.blocks.forEach((block) => layout.observer.observe(block));
      }
      state.layout = layout;
      return layout;
    };
    const collectLoadedIds = () => {
      const ids = /* @__PURE__ */ new Set();
      const addThumb = (thumb) => {
        const id = getThumbId(thumb);
        if (id) ids.add(id);
      };
      document.querySelectorAll("span.thumb").forEach(addThumb);
      if (state.layout) {
        state.layout.parked.forEach((fragment) => fragment.querySelectorAll?.("span.thumb").forEach(addThumb));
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
      if (state.layout) {
        state.layout.parked.forEach((fragment) => fragment.querySelectorAll?.("span.thumb").forEach(addVisible));
      }
      return count;
    };
    const abortRouteWork = () => {
      state.routeToken++;
      if (state.routeAbort) {
        state.routeAbort.abort();
        state.routeAbort = null;
      }
      state.isLoading = false;
      state.preloading = false;
      state.preloadPromise = null;
      state.prefetched = null;
      state.retryBlocked = false;
      clearTimers();
      clearChallengeWait();
      if (scrollThrottle) scrollThrottle.cancel();
      teardownPageLayout();
    };
    const resetForRoute = (info2) => {
      abortRouteWork();
      state.routeAbort = new AbortController();
      state.baseUrl = info2.baseUrl;
      state.currentPage = info2.page;
      state.hasMore = true;
      state.paused = false;
      state.retryCount = 0;
      state.retryBlocked = false;
      state.challengePending = false;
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
      return state.baseUrl + (state.baseUrl.includes("?") ? "&" : "?") + "pid=" + pid;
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
      state.hasMore = false;
      state.prefetched = null;
      state.retryCount = 0;
      state.retryBlocked = false;
      state.challengePending = false;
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
        state.retryBlocked = false;
        state.retryCount = 0;
        clearStatus();
        loadMore();
      });
      el.appendChild(text);
      el.appendChild(retry);
    };
    const handleChallenge = (token) => {
      clearChallengeWait();
      state.retryCount = 0;
      state.challengePending = true;
      const el = getStatusEl();
      clearElement(el);
      el.className = "r34-inf-error r34-inf-cf";
      el.style.display = "block";
      el.appendChild(cloudflareInline("Loading more waits for a quick Cloudflare check."));
      const resume = () => {
        if (!isCurrent(token) || !state.challengePending) return;
        clearChallengeWait();
        clearStatus();
        loadMore();
      };
      state.cfPassedHandler = resume;
      window.addEventListener("r34th:cf-passed", resume, { once: true });
      const queue = getPageQueue();
      const wait = Math.max(1e3, queue.pauseRemaining() + 1e3);
      state.cfRetryTimer = setTimeout(() => {
        state.cfRetryTimer = null;
        resume();
      }, wait);
    };
    const requestPageHtml = async (page, kind, token, timeoutMs) => {
      const result = await loadPage(pageUrl(page), kind, {
        signal: state.routeAbort?.signal,
        timeoutMs,
        wanted: () => isCurrent(token)
      });
      if (!isCurrent(token)) return null;
      if (!result || !result.ok) throw new Error("HTTP " + (result ? result.status : "?"));
      return result.html;
    };
    const preloadNext = () => {
      if (state.isLoading || state.preloading || !state.hasMore || state.paused || state.retryTimer || state.retryBlocked || state.challengePending || getPageQueue().isPaused()) return Promise.resolve();
      const info2 = getRouteInfo();
      if (!info2.scrollable) return Promise.resolve();
      if (info2.baseUrl !== state.baseUrl) resetForRoute(info2);
      const page = state.currentPage + 1;
      if (state.prefetched && state.prefetched.page === page) return Promise.resolve();
      const token = state.routeToken;
      state.preloading = true;
      const preloadPromise = (async () => {
        try {
          const html = await requestPageHtml(page, "preload", token, PRELOAD_TIMEOUT_MS);
          if (html === null || !isCurrent(token)) return;
          parseFavoritesScripts(html);
          const parsed = parseThumbs(html, location.href);
          if (!isCurrent(token)) return;
          state.prefetched = {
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
          if (state.preloadPromise === preloadPromise) {
            state.preloadPromise = null;
            if (isCurrent(token)) state.preloading = false;
          }
        }
      })();
      state.preloadPromise = preloadPromise;
      return preloadPromise;
    };
    const loadMore = async () => {
      if (state.isLoading || !state.hasMore || state.paused || state.retryBlocked || state.challengePending) return;
      const info2 = getRouteInfo();
      if (!info2.scrollable) return;
      if (info2.baseUrl !== state.baseUrl) resetForRoute(info2);
      const layout = ensurePageLayout();
      if (!layout) return;
      const token = state.routeToken;
      state.isLoading = true;
      if (getPageQueue().isPaused()) {
        state.isLoading = false;
        handleChallenge(token);
        return;
      }
      setStatus("Loading\u2026", "r34-inf-loading");
      let loaded = false;
      try {
        if (state.preloading && state.preloadPromise) {
          await state.preloadPromise;
          if (!isCurrent(token)) return;
          if (state.paused || !state.hasMore) {
            clearStatus();
            return;
          }
          if (state.challengePending || getPageQueue().isPaused()) {
            if (!state.challengePending) handleChallenge(token);
            return;
          }
        }
        const page = state.currentPage + 1;
        let parsed;
        if (state.prefetched && state.prefetched.page === page) {
          parsed = state.prefetched;
          state.prefetched = null;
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
          state.hasMore = false;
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
          const divider = makeDivider(page + 1);
          if (status && status.parentNode === parent) {
            parent.insertBefore(divider, status);
            parent.insertBefore(block, status);
          } else {
            parent.appendChild(divider);
            parent.appendChild(block);
          }
          layout.dividers.add(divider);
          layout.blocks.add(block);
          if (layout.observer) layout.observer.observe(block);
        } else {
          appendPostNodes(layout.firstBlock, fresh.nodes);
        }
        state.currentPage = page;
        state.retryCount = 0;
        state.retryBlocked = false;
        state.challengePending = false;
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
        if (state.retryCount < MAX_RETRIES) {
          const delay = backoffDelay(state.retryCount);
          state.retryCount++;
          setStatus(`Site is busy (${reason}) \u2013 retry in ${Math.round(delay / 1e3)}s\u2026`, "r34-inf-error");
          state.retryTimer = setTimeout(() => {
            state.retryTimer = null;
            loadMore();
          }, delay);
        } else {
          state.retryCount = 0;
          state.retryBlocked = true;
          showRetryStatus(reason);
        }
      } finally {
        if (isCurrent(token)) state.isLoading = false;
      }
      if (loaded && isCurrent(token)) {
        preloadNext();
        scheduleAutoContinue();
      }
    };
    const checkScrollPosition = () => {
      const info2 = getRouteInfo();
      if (!info2.scrollable) return;
      if (info2.baseUrl !== state.baseUrl) resetForRoute(info2);
      ensurePageLayout();
      if (!state.hasMore || state.isLoading || state.paused || state.retryTimer || state.retryBlocked || state.challengePending) return;
      const docEl = document.documentElement;
      const remaining = docEl.scrollHeight - (window.innerHeight + window.scrollY);
      if (remaining <= BOTTOM_THRESHOLD) {
        if (state.fetchTimer) clearTimeout(state.fetchTimer);
        state.fetchTimer = setTimeout(() => {
          state.fetchTimer = null;
          loadMore();
        }, FETCH_DELAY_MS);
      } else if (remaining <= PRELOAD_THRESHOLD) {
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
      if (state.autoContinueTimer) clearTimeout(state.autoContinueTimer);
      state.autoContinueTimer = setTimeout(() => {
        state.autoContinueTimer = null;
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
      if (state.pagetualHinted) return;
      state.pagetualHinted = true;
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
        state.retryCount = 0;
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
      state.paused = !state.paused;
      if (state.paused) {
        clearTimers();
        state.retryCount = 0;
        state.retryBlocked = false;
        if (scrollThrottle) scrollThrottle.cancel();
      }
      broadcast();
      if (!state.paused) measureNow();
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
    const state = { stalls: [], warned: false, longTasks: 0, longest: 0 };
    try {
      if (typeof PerformanceObserver === "function" && (PerformanceObserver.supportedEntryTypes || []).includes("longtask")) {
        new PerformanceObserver((list) => {
          list.getEntries().forEach((entry) => {
            state.longTasks++;
            state.longest = Math.max(state.longest, Math.round(entry.duration));
            state.stalls.push(Date.now());
            if (state.stalls.length > 200) state.stalls.shift();
          });
        }).observe({ type: "longtask", buffered: true });
      }
    } catch {
    }
    const perfCheck = () => {
      if (state.warned) return "";
      const now = Date.now();
      state.stalls = state.stalls.filter((t) => now - t < 12e4);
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
      const why = evaluateHealth({ heap, nodes, stalls: state.stalls.length }, limits);
      if (!why) return "";
      state.warned = true;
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
  var init = async () => {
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
    if (CONFIG.thumbOverlay) setupThumbOverlay();
    if (CONFIG.infiniteScroll) setupInfiniteScroll();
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
        if (CONFIG.favoriteMarker) markFavoritedThumbs(ctx);
      });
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
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();

})();
