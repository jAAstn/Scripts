// =============================================================================
// SimpCity Toolkit – reine Logik (keine Chrome-APIs)
// =============================================================================
// Diese Datei läuft unverändert im Service Worker, im Content-Script und in
// Node (Tests). Deshalb: keine chrome.*-Aufrufe, kein DOM.
// =============================================================================

export const SETTINGS_VERSION = 2;

/** Header, die Chromium bei `downloads.download({headers})` ablehnt. */
export const API_FORBIDDEN_HEADERS = [
  "accept-charset",
  "accept-encoding",
  "access-control-request-headers",
  "access-control-request-method",
  "connection",
  "content-length",
  "cookie",
  "cookie2",
  "date",
  "dnt",
  "expect",
  "host",
  "keep-alive",
  "origin",
  "referer",
  "set-cookie",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "user-agent",
  "via",
];

/** `append` ist laut Chrome-Doku nur für diese Request-Header erlaubt. */
export const APPEND_ALLOWED_HEADERS = [
  "accept",
  "accept-encoding",
  "accept-language",
  "access-control-request-headers",
  "cache-control",
  "connection",
  "content-language",
  "cookie",
  "forwarded",
  "if-match",
  "if-none-match",
  "keep-alive",
  "range",
  "te",
  "trailer",
  "transfer-encoding",
  "upgrade",
  "user-agent",
  "via",
  "want-digest",
  "x-forwarded-for",
];

/** Für DNR-Session-Regeln reservierter ID-Bereich. */
export const SESSION_RULE_BASE = 900000;
/** Für DNR-Dauerregeln reservierter ID-Bereich. */
export const DYNAMIC_RULE_BASE = 100000;

export const DEFAULT_FILE_EXTENSIONS = [
  "jpg", "jpeg", "png", "gif", "webp", "avif", "bmp", "svg", "jfif",
  "mp4", "webm", "mkv", "mov", "m4v", "wmv",
  "zip", "rar", "7z", "tar", "gz",
  "pdf", "txt", "nfo",
];

export const RESOURCE_TYPES = [
  "main_frame",
  "sub_frame",
  "stylesheet",
  "script",
  "image",
  "font",
  "object",
  "xmlhttprequest",
  "ping",
  "csp_report",
  "media",
  "websocket",
  "other",
];

export const SIMPCITY_SITE = {
  id: "simpcity",
  pattern: "simpcity.cr",
  match: "glob",
  hover: true,
  download: true,
  ignoreThumbs: true,
  minWidth: 200,
  minHeight: 200,
  minDownloadHeight: 1000,
  selectors: [],
  excludeSelectors: ["span.thumb", ".preview"],
  fileLinks: true,
};

export const SIMPCITY_FOLDER = {
  id: "simpcity-media",
  enabled: true,
  pattern: "simp6.cuckcapital.cr",
  folder: "SimpCity",
  byType: true,
  typeMap: {
    ".jpg": "Bilder",
    ".jpeg": "Bilder",
    ".png": "Bilder",
    ".webp": "Bilder",
    ".gif": "Bilder",
    ".mp4": "Videos",
    ".webm": "Videos",
  },
  conflict: "overwrite",
  skipIfExists: false,
};

export const SIMPCITY_HEADER = {
  id: "simpcity-referer",
  enabled: true,
  pattern: "simp6.cuckcapital.cr",
  referer: { mode: "page", value: "" },
  set: [],
  resourceTypes: ["image", "media", "sub_frame", "xmlhttprequest", "other"],
};

export const DEFAULT_SITE = {
  id: "default",
  pattern: "*",
  match: "glob",
  hover: true,
  // Standardmäßig kein Klick-Download: sonst würde jeder Bild-Klick auf
  // jeder Website den Lightbox-/Original-Handler der Seite ersetzen.
  download: false,
  ignoreThumbs: true,
  minWidth: 200,
  minHeight: 200,
  minDownloadHeight: 1000,
  selectors: [],
  excludeSelectors: ["span.thumb", ".preview"],
  fileLinks: true,
};

export const DEFAULT_SETTINGS = {
  version: SETTINGS_VERSION,
  enabled: true,
  info: {
    maxWidth: 520,
    maxHeight: 240,
    font: 12,
    opacity: 0.85,
    showSize: true,
    showType: true,
    anchor: "element",
  },
  download: {
    mode: "auto", // auto | api | page | blob
    conflict: "overwrite",
    skipExisting: false,
    maxBlobMB: 32,
    // Immer die größte erreichbare Fassung versuchen (Thumbnail -> Original).
    bestQuality: true,
    // Die goonbox-API nach dem Original fragen.
    resolveSource: true,
    fileExtensions: DEFAULT_FILE_EXTENSIONS.slice(),
  },
  sites: [{ ...SIMPCITY_SITE }, { ...DEFAULT_SITE }],
  folders: [{ ...SIMPCITY_FOLDER, typeMap: { ...SIMPCITY_FOLDER.typeMap } }],
  headers: [
    { ...SIMPCITY_HEADER, referer: { ...SIMPCITY_HEADER.referer }, resourceTypes: SIMPCITY_HEADER.resourceTypes.slice() },
  ],
};

// --- kleine Helfer -----------------------------------------------------------

export function clampInt(value, fallback, min = 0, max = 100000) {
  const n = Number.parseInt(value, 10);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(Math.max(n, min), max);
}

export function clampNumber(value, fallback, min, max) {
  const n = Number(value);
  if (!Number.isFinite(n)) return fallback;
  return Math.min(Math.max(n, min), max);
}

function bool(value, fallback) {
  return typeof value === "boolean" ? value : fallback;
}

function stringList(value, fallback = []) {
  if (!Array.isArray(value)) return fallback.slice();
  return value
    .filter((entry) => typeof entry === "string" && entry.trim())
    .map((entry) => entry.trim());
}

export function escapeRegex(text) {
  return String(text).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function hostOf(url) {
  try {
    return new URL(url).hostname.toLowerCase();
  } catch (error) {
    return "";
  }
}

// --- Muster ----------------------------------------------------------------

/**
 * Glob → RegExp gegen einen Hostnamen.
 * `example.com` matcht Apex + eine Subdomain-Ebene, `*.example.com` jede
 * Subdomain, `*` alles.
 */
export function globToRegex(pattern) {
  const escapedCore = String(pattern)
    .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*");
  const dotCount = (String(pattern).match(/\./g) || []).length;
  const isApex = dotCount === 1 && !String(pattern).startsWith("*.");
  const anchored = isApex ? `^([^.]+\\.)?${escapedCore}$` : `^${escapedCore}$`;
  return new RegExp(anchored, "i");
}

/**
 * Glob → RegExp gegen eine vollständige URL (für Muster mit Pfad).
 */
export function urlGlobToRegex(pattern) {
  const text = String(pattern);
  const escaped = text
    .replace(/[.+^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*")
    .replace(/\?/g, "\\?");
  // Muster ohne Schema sollen auch die vollständige URL treffen.
  const prefix = /^[a-z]+:\/\//i.test(text) ? "" : "(?:https?:\\/\\/)?";
  return new RegExp(`^${prefix}${escaped}$`, "i");
}

export function isRegexPattern(entry) {
  return entry && (entry.match === "regex" || String(entry.pattern || "").startsWith("regex:"));
}

export function regexSource(entry) {
  const pattern = String(entry.pattern || "");
  return pattern.startsWith("regex:") ? pattern.slice(6) : pattern;
}

/**
 * Prüft, ob eine Regel (Site/Ordner/Header) auf URL bzw. Host passt.
 */
export function entryMatches(entry, { url = "", host = hostOf(url) } = {}) {
  if (!entry || !entry.pattern) return false;
  const pattern = String(entry.pattern).trim();
  if (!pattern) return false;

  if (isRegexPattern(entry)) {
    try {
      return new RegExp(regexSource(entry), "i").test(url || host);
    } catch (error) {
      return false;
    }
  }

  // Muster mit Pfadanteil → gegen die ganze URL testen.
  if (pattern.includes("/")) {
    try {
      return urlGlobToRegex(pattern).test(url || "");
    } catch (error) {
      return false;
    }
  }

  return globToRegex(pattern).test(host || "");
}

function sortBySpecificity(entries) {
  return entries.slice().sort((a, b) => {
    const aUrl = String(a.pattern || "").includes("/") ? 1 : 0;
    const bUrl = String(b.pattern || "").includes("/") ? 1 : 0;
    if (aUrl !== bUrl) return bUrl - aUrl;
    return String(b.pattern || "").length - String(a.pattern || "").length;
  });
}

/**
 * Erste passende Site-Regel; `default` ist der Fallback.
 */
export function findSiteRule(sites, target) {
  const list = Array.isArray(sites) ? sites : [];
  const candidates = sortBySpecificity(
    list.filter((entry) => entry && entry.id !== "default" && entry.pattern !== "*"),
  );
  for (const entry of candidates) {
    if (entryMatches(entry, target)) return entry;
  }
  return list.find((entry) => entry.id === "default") || list.find((entry) => entry.pattern === "*") || null;
}

export function findFolderRule(folders, target) {
  const list = Array.isArray(folders) ? folders : [];
  for (const entry of sortBySpecificity(list)) {
    if (entry.enabled === false) continue;
    if (entryMatches(entry, target)) return entry;
  }
  return null;
}

export function findHeaderRule(headers, target) {
  const list = Array.isArray(headers) ? headers : [];
  for (const entry of sortBySpecificity(list)) {
    if (entry.enabled === false) continue;
    if (entryMatches(entry, target)) return entry;
  }
  return null;
}

// --- Dateien & Pfade ---------------------------------------------------------

export function extensionOf(filename) {
  const name = String(filename || "").split(/[?#]/)[0];
  const leaf = name.replace(/\\/g, "/").split("/").pop() || "";
  const dot = leaf.lastIndexOf(".");
  if (dot <= 0 || dot === leaf.length - 1) return "";
  return leaf.slice(dot).toLowerCase();
}

export function sanitizeFilename(raw) {
  if (typeof raw !== "string") return "";
  let base = raw.replace(/\\/g, "/").split("/").pop();
  if (!base || base === "." || base === "..") return "";
  // Windows-sicher: verbotene Zeichen ersetzen, Steuerzeichen entfernen.
  base = base
    .replace(/[<>:"|?*\u0000-\u001f]/g, "_")
    .replace(/^\.+/, "")
    .replace(/[. ]+$/, "")
    .trim();
  if (!base) return "";
  return base.slice(0, 180);
}

export function sanitizeFolderPath(raw) {
  const text = String(raw || "").replace(/\\/g, "/");
  const segments = text
    .split("/")
    .map((segment) => segment.trim())
    .filter((segment) => segment && segment !== "." && segment !== "..")
    .map((segment) => segment.replace(/[<>:"|?*\u0000-\u001f]/g, "_").replace(/[. ]+$/, ""));
  return segments.filter(Boolean).join("/").slice(0, 160);
}

/**
 * Baut den Zielpfad relativ zum Download-Ordner.
 * `<folder>/<typeMap[endung]>/<dateiname>`; leere Teile entfallen.
 */
export function buildFolderPath({ folder = "", byType = false, typeMap = {}, filename = "" } = {}) {
  const name = sanitizeFilename(filename);
  if (!name) return "";
  const parts = [];
  const base = sanitizeFolderPath(folder);
  if (base) parts.push(base);
  if (byType) {
    const sub = sanitizeFolderPath((typeMap || {})[extensionOf(name)] || "");
    if (sub) parts.push(sub);
  }
  parts.push(name);
  return parts.join("/").replace(/\/+/g, "/");
}

/** Liest den Host-Marker alter Userscript-Downloads: `@@host@@name.jpg`. */
export function parseHostMarker(raw) {
  if (typeof raw !== "string") return null;
  const match = raw.match(/^@@([a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)@@(.+)$/i);
  if (!match) return null;
  return { host: match[1].toLowerCase(), filename: match[2] };
}

/**
 * Ermittelt Quell-Host und Dateinamen eines Downloads. Blob-/Data-URLs haben
 * keinen Host; dort zählt der Marker (Altbestand) oder der Referrer.
 */
export function resolveDownloadSource({ url = "", filename = "", referrer = "" } = {}) {
  const hostless = typeof url === "string" && (url.startsWith("blob:") || url.startsWith("data:"));
  if (!hostless) return { hostUrl: url, filename, fromMarker: false };
  const marker = parseHostMarker(filename);
  if (marker) {
    return { hostUrl: `https://${marker.host}/`, filename: marker.filename, fromMarker: true };
  }
  return { hostUrl: referrer || url, filename, fromMarker: false };
}

/** Erneuter Download derselben Datei ersetzt sie statt „(1)“ anzulegen. */
export function resolveConflictAction(fromMarker) {
  return fromMarker ? "overwrite" : "uniquify";
}

export function fileNameFromUrl(url, fallback = "") {
  try {
    const parsed = new URL(url);
    const leaf = decodeURIComponent(parsed.pathname.split("/").pop() || "");
    if (leaf) return sanitizeFilename(leaf);
  } catch (error) {
    /* keine gültige URL */
  }
  return fallback;
}

export function isFileUrl(url, extensions) {
  const ext = extensionOf(url);
  if (!ext) return false;
  const list = Array.isArray(extensions) && extensions.length ? extensions : DEFAULT_FILE_EXTENSIONS;
  return list.includes(ext.slice(1).toLowerCase());
}

export function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return "";
  if (bytes >= 1024 * 1024 * 1024) return `${(bytes / (1024 ** 3)).toFixed(2)} GB`;
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 ** 2)).toFixed(1)} MB`;
  if (bytes >= 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${Math.round(bytes)} B`;
}

// --- Header ------------------------------------------------------------------

export function isForbiddenForApi(name) {
  const header = String(name || "").trim().toLowerCase();
  if (!header) return true;
  if (header.startsWith("proxy-") || header.startsWith("sec-")) return true;
  return API_FORBIDDEN_HEADERS.includes(header);
}

export function isAppendAllowed(name) {
  return APPEND_ALLOWED_HEADERS.includes(String(name || "").trim().toLowerCase());
}

export function isValidHeaderName(name) {
  return /^[!#$%&'*+.^_`|~0-9A-Za-z-]+$/.test(String(name || "").trim());
}

export function isValidHeaderValue(value) {
  return !/[\u0000\r\n]/.test(String(value ?? ""));
}

/**
 * Fasst die Header-Regel zu konkreten Set/Remove-Aktionen zusammen.
 * `pageUrl` wird nur für `referer.mode === "page"` gebraucht.
 */
export function resolveHeaderPlan(rule, { pageUrl = "" } = {}) {
  const set = new Map();
  const remove = new Set();
  if (!rule) return { set: [], remove: [] };

  // Pro Header genau eine Aktion: die letzte gewinnt (manuell > Referer-Modus).
  const apply = (name, value, op) => {
    const key = String(name).toLowerCase();
    if (op === "remove") {
      set.delete(key);
      remove.add(key);
    } else {
      remove.delete(key);
      set.set(key, {
        name,
        value: String(value ?? ""),
        // `append` nur, wo Chrome es erlaubt; sonst bleibt es ein `set`.
        op: op === "append" && isAppendAllowed(name) ? "append" : "set",
      });
    }
  };

  const referer = rule.referer || { mode: "off" };
  if (referer.mode === "fixed" && referer.value) {
    apply("Referer", referer.value, "set");
  } else if (referer.mode === "page" && pageUrl) {
    apply("Referer", pageUrl, "set");
  } else if (referer.mode === "none") {
    apply("Referer", "", "remove");
  }

  for (const header of Array.isArray(rule.set) ? rule.set : []) {
    if (!header || !isValidHeaderName(header.name)) continue;
    if (!isValidHeaderValue(header.value)) continue;
    apply(header.name, header.value, header.op === "remove" ? "remove" : header.op === "append" ? "append" : "set");
  }

  return { set: [...set.values()], remove: [...remove] };
}

/** `true`, wenn die Aktionen nur über DNR (Seite) möglich sind. */
export function needsPageMode(plan) {
  if (!plan) return false;
  return plan.set.some((header) => isForbiddenForApi(header.name)) ||
    plan.remove.some((header) => isForbiddenForApi(header));
}

/**
 * Wählt den Download-Weg.
 * `auto` → Seite, wenn ein Header den API-Weg blockiert; sonst API.
 */
export function chooseMode({ mode = "auto", plan, hasContentScript = true } = {}) {
  const pageNeeded = needsPageMode(plan);
  if (mode === "blob") return { mode: "blob", reason: "Blob-Modus erzwungen" };
  if (mode === "api") {
    return pageNeeded
      ? { mode: "api", reason: "Header werden im API-Modus nicht gesetzt (Chrome-Verbotsliste)." }
      : { mode: "api", reason: "" };
  }
  if (mode === "page") {
    return hasContentScript
      ? { mode: "page", reason: "" }
      : { mode: "api", reason: "Seite nicht verfügbar – API-Modus ohne diese Header." };
  }
  if (pageNeeded) {
    return hasContentScript
      ? { mode: "page", reason: "Header (z. B. Referer) sind nur über die Seite möglich." }
      : {
          mode: "api",
          reason: "Seite nicht verfügbar – Header (z. B. Referer) konnten nicht gesetzt werden.",
        };
  }
  return { mode: "api", reason: "" };
}

/** Nur die Header, die `downloads.download` akzeptiert. */
export function headersForApi(plan) {
  if (!plan) return [];
  return plan.set
    .filter((header) => !isForbiddenForApi(header.name) && isValidHeaderName(header.name))
    .map((header) => ({ name: header.name, value: String(header.value ?? "") }));
}

export function parseHeaderLines(text) {
  const result = [];
  for (const rawLine of String(text || "").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    if (line.startsWith("-")) {
      const name = line.slice(1).trim();
      if (name) result.push({ name, value: "", op: "remove" });
      continue;
    }
    const colon = line.indexOf(":");
    if (colon <= 0) continue;
    const name = line.slice(0, colon).trim();
    const value = line.slice(colon + 1).trim();
    if (!name) continue;
    const op = value.startsWith("+=") ? "append" : "set";
    result.push({ name, value: op === "append" ? value.slice(2).trim() : value, op });
  }
  return result;
}

export function serializeHeaderLines(headers) {
  return (Array.isArray(headers) ? headers : [])
    .map((header) => {
      if (!header || !header.name) return "";
      if (header.op === "remove") return `-${header.name}`;
      if (header.op === "append") return `${header.name}: +=${header.value || ""}`;
      return `${header.name}: ${header.value || ""}`;
    })
    .filter(Boolean)
    .join("\n");
}

// --- DNR-Regeln --------------------------------------------------------------

function normalizeResourceTypes(types) {
  const list = Array.isArray(types) ? types.filter((type) => RESOURCE_TYPES.includes(type)) : [];
  return list.length ? list : ["image", "media", "xmlhttprequest", "other"];
}

/** Host-Muster → `requestDomains`-Liste, wenn eindeutig möglich. */
export function domainsFromPattern(pattern) {
  const text = String(pattern || "").trim();
  if (!text || text === "*" || text.includes("/") || text.startsWith("regex:")) return null;
  if (text.startsWith("*.")) {
    const base = text.slice(2);
    return /^[a-z0-9.-]+$/i.test(base) ? [base] : null;
  }
  if (/^[a-z0-9.-]+$/i.test(text)) return [text];
  return null;
}

/** Host-Glob → URL-Regex für DNR, wenn `requestDomains` nicht reicht. */
export function hostGlobToUrlRegex(pattern) {
  let core = String(pattern || "").trim();
  let allowSub = false;
  if (core.startsWith("*.")) {
    core = core.slice(2);
    allowSub = true;
  }
  const escaped = escapeRegex(core).replace(/\\\*/g, "[^/]*");
  return `^https?://${allowSub ? "([^/]+\\.)?" : ""}${escaped}(:\\d+)?([/?#]|$)`;
}

function conditionFor(rule) {
  const condition = { resourceTypes: normalizeResourceTypes(rule.resourceTypes) };
  const domains = domainsFromPattern(rule.pattern);
  if (domains) {
    condition.requestDomains = domains;
  } else if (!String(rule.pattern || "").startsWith("regex:")) {
    // Muster mit Pfad/Schema brauchen die URL-Form. `hostGlobToUrlRegex` würde
    // `https?://` ein zweites Mal davorsetzen und nie treffen.
    condition.regexFilter = urlGlobToRegex(rule.pattern).source;
  } else {
    try {
      // Validiert die Regex; DNR bekommt sie unverändert.
      new RegExp(regexSource(rule), "i");
      condition.regexFilter = regexSource(rule);
    } catch (error) {
      return null;
    }
  }
  return condition;
}

function headerActions(plan) {
  const requestHeaders = [];
  for (const header of plan.set) {
    if (!isValidHeaderName(header.name)) continue;
    requestHeaders.push({
      header: header.name,
      operation: header.op === "append" ? "append" : "set",
      value: String(header.value ?? ""),
    });
  }
  for (const name of plan.remove) {
    if (!isValidHeaderName(name)) continue;
    requestHeaders.push({ header: name, operation: "remove" });
  }
  return requestHeaders;
}

/**
 * Baut die dauerhaften DNR-Regeln (fixed/none + manuelle Header).
 * `page`-Referer wird bewusst übersprungen – der braucht eine Session-Regel.
 */
export function buildDynamicRules(headers, { baseId = DYNAMIC_RULE_BASE } = {}) {
  const rules = [];
  let id = baseId;
  for (const rule of Array.isArray(headers) ? headers : []) {
    if (!rule || rule.enabled === false) continue;
    // `page` liefert ohne pageUrl keinen Referer – die Dauerregel bleibt neutral.
    const plan = resolveHeaderPlan(rule, { pageUrl: "" });
    const requestHeaders = headerActions(plan);
    if (!requestHeaders.length) continue;
    const condition = conditionFor(rule);
    if (!condition) continue;
    rules.push({
      id: id++,
      priority: 1,
      action: { type: "modifyHeaders", requestHeaders },
      condition,
    });
  }
  return rules;
}

function contentDisposition(filename) {
  const name = sanitizeFilename(filename) || "download";
  const ascii = name.replace(/[^\x20-\x7e]/g, "_").replace(/["\\]/g, "_");
  const utf8 = encodeURIComponent(name).replace(/['()*]/g, (char) =>
    `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  );
  return `attachment; filename="${ascii}"; filename*=UTF-8''${utf8}`;
}

/**
 * Session-Regel für einen Seiten-Download: exakte URL, optionale Tab-Bindung,
 * Request-Header + `Content-Disposition` auf die Antwort.
 */
export function buildSessionRule({
  id,
  url,
  plan,
  filename,
  tabId,
  attachment = true,
  resourceTypes,
} = {}) {
  const requestHeaders = headerActions(plan);
  // Fragmente sind nie Teil des Request-URLs – ein `#…` im Regex würde nie treffen.
  const target = String(url || "").split("#")[0];
  const condition = {
    regexFilter: `^${escapeRegex(target)}$`,
    resourceTypes: resourceTypes || ["main_frame", "sub_frame"],
  };
  if (Number.isInteger(tabId)) condition.tabIds = [tabId];
  return {
    id,
    priority: 2,
    action: {
      type: "modifyHeaders",
      ...(requestHeaders.length ? { requestHeaders } : {}),
      ...(attachment
        ? {
            responseHeaders: [
              { header: "content-disposition", operation: "set", value: contentDisposition(filename) },
            ],
          }
        : {}),
    },
    condition,
  };
}

// --- Validierung -------------------------------------------------------------

export function validateSettings(settings) {
  const errors = [];
  const warnings = [];
  if (!settings || typeof settings !== "object") {
    errors.push("Einstellungen fehlen.");
    return { errors, warnings };
  }

  const ids = new Set();
  for (const [index, site] of (settings.sites || []).entries()) {
    if (!site.pattern) errors.push(`Website ${index + 1}: Muster fehlt.`);
    if (isRegexPattern(site)) {
      try {
        new RegExp(regexSource(site), "i");
      } catch (error) {
        errors.push(`Website ${index + 1}: ungültiger Regex.`);
      }
    }
    if (site.id) {
      if (ids.has(site.id)) warnings.push(`Doppelte ID „${site.id}“ – bitte neu vergeben.`);
      ids.add(site.id);
    }
  }

  for (const [index, folder] of (settings.folders || []).entries()) {
    if (!folder.pattern) errors.push(`Ordner-Regel ${index + 1}: Muster fehlt.`);
    if (!sanitizeFolderPath(folder.folder)) errors.push(`Ordner-Regel ${index + 1}: Zielordner fehlt.`);
    for (const [ext, sub] of Object.entries(folder.typeMap || {})) {
      if (!ext.startsWith(".")) warnings.push(`Ordner-Regel ${index + 1}: „${ext}“ sollte mit Punkt beginnen.`);
      if (!sanitizeFolderPath(sub)) warnings.push(`Ordner-Regel ${index + 1}: leerer Unterordner für ${ext}.`);
    }
  }

  for (const [index, rule] of (settings.headers || []).entries()) {
    if (!rule.pattern) errors.push(`Header-Regel ${index + 1}: Muster fehlt.`);
    for (const header of rule.set || []) {
      if (!isValidHeaderName(header.name)) errors.push(`Header-Regel ${index + 1}: ungültiger Name „${header.name}“.`);
      if (header.op === "append" && !isAppendAllowed(header.name)) {
        warnings.push(`Header-Regel ${index + 1}: „append“ ist für ${header.name} nicht erlaubt – wird als „set“ gespeichert.`);
      }
      if (["host", "content-length", "connection"].includes(String(header.name).toLowerCase())) {
        warnings.push(`Header-Regel ${index + 1}: „${header.name}“ lässt Chrome nicht zuverlässig setzen.`);
      }
    }
    if (rule.referer?.mode === "fixed" && !rule.referer.value) {
      errors.push(`Header-Regel ${index + 1}: fester Referer ohne Wert.`);
    }
  }

  return { errors, warnings };
}

// --- Normalisierung ----------------------------------------------------------

function normalizeSite(raw, index) {
  const base = DEFAULT_SITE;
  return {
    id: String(raw?.id || (raw?.id === "default" ? "default" : `site-${index + 1}`)),
    pattern: String(raw?.pattern ?? base.pattern ?? "").trim(),
    match: raw?.match === "regex" ? "regex" : "glob",
    hover: bool(raw?.hover, base.hover),
    download: bool(raw?.download, base.download),
    ignoreThumbs: bool(raw?.ignoreThumbs, base.ignoreThumbs),
    minWidth: clampInt(raw?.minWidth, base.minWidth, 0, 20000),
    minHeight: clampInt(raw?.minHeight, base.minHeight, 0, 20000),
    minDownloadHeight: clampInt(raw?.minDownloadHeight, base.minDownloadHeight, 0, 20000),
    selectors: stringList(raw?.selectors, []),
    excludeSelectors: stringList(raw?.excludeSelectors, base.excludeSelectors),
    fileLinks: bool(raw?.fileLinks, base.fileLinks),
  };
}

function normalizeFolder(raw, index) {
  const typeMap = {};
  if (raw?.typeMap && typeof raw.typeMap === "object") {
    for (const [ext, folder] of Object.entries(raw.typeMap)) {
      const key = String(ext).startsWith(".") ? String(ext).toLowerCase() : `.${String(ext).toLowerCase()}`;
      if (sanitizeFolderPath(folder)) typeMap[key] = String(folder);
    }
  }
  return {
    id: String(raw?.id || `folder-${index + 1}`),
    enabled: bool(raw?.enabled, true),
    pattern: String(raw?.pattern || "").trim(),
    folder: String(raw?.folder || ""),
    byType: bool(raw?.byType, false),
    typeMap,
    conflict: raw?.conflict === "uniquify" ? "uniquify" : "overwrite",
    skipIfExists: bool(raw?.skipIfExists, false),
  };
}

function cleanHeaderValue(value) {
  return String(value ?? "")
    .replace(/[\u0000\r\n]+/g, " ")
    .trim();
}

function normalizeHeaderRule(raw, index) {
  const refererMode = ["off", "page", "fixed", "none"].includes(raw?.referer?.mode)
    ? raw.referer.mode
    : "off";
  const set = (Array.isArray(raw?.set) ? raw.set : [])
    .filter((header) => header && isValidHeaderName(header.name))
    .map((header) => ({
      name: String(header.name).trim(),
      value: cleanHeaderValue(header.value),
      op: ["set", "remove", "append"].includes(header.op) ? header.op : "set",
    }));
  return {
    id: String(raw?.id || `header-${index + 1}`),
    enabled: bool(raw?.enabled, true),
    pattern: String(raw?.pattern || "").trim(),
    referer: { mode: refererMode, value: cleanHeaderValue(raw?.referer?.value) },
    set,
    resourceTypes: normalizeResourceTypes(raw?.resourceTypes),
  };
}

/**
 * Merge mit Defaults + robuste Normalisierung. Ungültige Einträge werden
 * verworfen, Zahlen geklemmt, unbekannte Modi ersetzt.
 */
export function normalizeSettings(raw) {
  const source = raw && typeof raw === "object" ? raw : {};
  const info = source.info && typeof source.info === "object" ? source.info : {};
  const download = source.download && typeof source.download === "object" ? source.download : {};

  const sites = (Array.isArray(source.sites) && source.sites.length ? source.sites : DEFAULT_SETTINGS.sites)
    .map(normalizeSite)
    .filter((site) => site.pattern);
  // `default` muss existieren – sonst gibt es keine Fallback-Regel.
  if (!sites.some((site) => site.id === "default")) {
    sites.push({ ...DEFAULT_SITE });
  }

  const folders = (Array.isArray(source.folders) ? source.folders : [])
    .map(normalizeFolder)
    .filter((folder) => folder.pattern && sanitizeFolderPath(folder.folder));

  const headers = (Array.isArray(source.headers) ? source.headers : [])
    .map(normalizeHeaderRule)
    .filter((rule) => rule.pattern);

  return {
    version: SETTINGS_VERSION,
    enabled: bool(source.enabled, true),
    info: {
      maxWidth: clampInt(info.maxWidth, DEFAULT_SETTINGS.info.maxWidth, 160, 2000),
      maxHeight: clampInt(info.maxHeight, DEFAULT_SETTINGS.info.maxHeight, 60, 1200),
      font: clampInt(info.font, DEFAULT_SETTINGS.info.font, 9, 24),
      opacity: clampNumber(info.opacity, DEFAULT_SETTINGS.info.opacity, 0.3, 1),
      showSize: bool(info.showSize, true),
      showType: bool(info.showType, true),
      anchor: info.anchor === "cursor" ? "cursor" : "element",
    },
    download: {
      mode: ["auto", "api", "page", "blob"].includes(download.mode) ? download.mode : "auto",
      conflict: download.conflict === "uniquify" ? "uniquify" : "overwrite",
      skipExisting: bool(download.skipExisting, false),
      // 32 MB Base64 ≈ 43 MB – unter Chromes 64-MiB-Limit für Nachrichten.
      maxBlobMB: clampInt(download.maxBlobMB, DEFAULT_SETTINGS.download.maxBlobMB, 4, 32),
      bestQuality: bool(download.bestQuality, true),
      resolveSource: bool(download.resolveSource, true),
      fileExtensions: stringList(download.fileExtensions, DEFAULT_FILE_EXTENSIONS)
        .map((ext) => ext.replace(/^\./, "").toLowerCase())
        .filter(Boolean),
    },
    sites,
    folders,
    headers,
  };
}

// --- Import / Migration ------------------------------------------------------

/** Host-Kürzel der alten Image-Tools-Config → neues Muster. */
export function legacyPattern(key) {
  if (!key || key === "default") return "*";
  if (key.startsWith("regex:") || /[/*?]/.test(key)) return key;
  return key.includes(".") ? key : `*${key}*`;
}

/**
 * Alte Image-Tools-Config (`{ simpcity: { hover, download, width, height,
 * minDownloadHeight, ignoreThumbnails }, … }`) in das neue Datenmodell
 * überführen. Liefert `null`, wenn das JSON nicht danach aussieht.
 *
 * Bewusst hier in der reinen Logik: Der Import ist damit ohne Options-UI
 * testbar; die UI benutzt exakt dieselbe Funktion.
 */
export function settingsFromLegacyConfig(raw) {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const entries = Object.entries(raw).filter(([, value]) => value && typeof value === "object" && !Array.isArray(value));
  const legacy = entries.filter(([, value]) =>
    ["hover", "download", "width", "height", "minDownloadHeight", "ignoreThumbnails"].some((key) => key in value),
  );
  // Auch eine reine File-Sorter-Mapping-Datei (`{ "nn": [".jpg", …] }`) ist
  // ein gültiger Import – dann bleiben die Presets und die nn-Regel kommt dazu.
  if (!legacy.length && !Array.isArray(raw.nn)) return null;

  const next = structuredClone(DEFAULT_SETTINGS);
  const known = new Map(next.sites.map((site) => [site.id, site]));
  for (const [key, value] of legacy) {
    const patch = {
      hover: value.hover !== false,
      download: value.download !== false,
      ignoreThumbs: value.ignoreThumbnails !== false,
      minWidth: Number(value.width) || 200,
      minHeight: Number(value.height) || 200,
      minDownloadHeight: Number(value.minDownloadHeight) || 1000,
    };
    if (key === "default") {
      Object.assign(known.get("default"), patch);
    } else if (key === "simpcity") {
      Object.assign(known.get("simpcity"), patch);
    } else {
      next.sites.push({
        id: `legacy-${key.replace(/[^a-z0-9]+/gi, "-").toLowerCase()}`,
        pattern: legacyPattern(key),
        match: key.startsWith("regex:") ? "regex" : "glob",
        selectors: [],
        excludeSelectors: [],
        fileLinks: true,
        ...patch,
      });
    }
  }

  if (Array.isArray(raw.nn) && raw.nn.length) {
    // File-Sorter-Mapping: nur diese Endungen gehen in den Unterordner `nn`.
    const extensions = raw.nn
      .map((ext) => String(ext).trim().toLowerCase())
      .filter((ext) => /^\.[a-z0-9]+$/.test(ext));
    if (extensions.length) {
      let folder = next.folders.find((rule) => rule.pattern === "simp6.cuckcapital.cr");
      if (!folder) {
        folder = {
          id: "simpcity",
          enabled: true,
          pattern: "simp6.cuckcapital.cr",
          folder: "SimpCity",
          byType: true,
          typeMap: {},
          conflict: "overwrite",
          skipIfExists: false,
        };
        next.folders.push(folder);
      }
      folder.byType = true;
      folder.typeMap = { ...folder.typeMap };
      for (const ext of extensions) folder.typeMap[ext] = "nn";
    }
  }

  return normalizeSettings(next);
}
