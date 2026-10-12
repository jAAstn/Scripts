// =============================================================================
// Intelligenter Download Manager – Service Worker (MV3, ES Module)
// =============================================================================

import { globToRegex, flattenFolderMapping, sanitizeFilename, isImageFile, getImageHeight } from "./utils.js";

// === Konfiguration & Konstanten =============================================

/**
 * Debug-Flag. In Production auf `false` setzen, um Log-Spam zu vermeiden.
 */
const DEBUG = false;

/**
 * Erlaubte Konfliktaktionen für Chrome-Suggest:
 * 'uniquify' hängt bei Konflikt eine Nummer an (1, 2, 3 …).
 */
const CONFLICT_ACTION = "uniquify";

const STORAGE_KEYS = {
  enabled: "enabled",
  specialDomains: "specialDomains",
  heightThreshold: "heightThreshold",
  heightFolderAbove: "heightFolderAbove",
  heightFolderBelow: "heightFolderBelow",
  heightRules: "heightRules",
};

const DEFAULT_HEIGHT_FOLDER_ABOVE = "large_images";
const DEFAULT_HEIGHT_FOLDER_BELOW = "small_images";

// === State ================================================================

const State = {
  /** @type {Object<string,string> | null} Map: ".jpg" → "Bilder" */
  folderLookup: null,
  /** @type {boolean} */
  enabled: true,
  /** @type {RegExp[]} */
  domainPatterns: [],
  /** @type {number} */
  heightThreshold: 1000,
  /** @type {string} */
  heightFolderAbove: DEFAULT_HEIGHT_FOLDER_ABOVE,
  /** @type {string} */
  heightFolderBelow: DEFAULT_HEIGHT_FOLDER_BELOW,
  /** @type {Array<{pattern: RegExp, mode: string}>} */
  heightRules: [],
};

let initPromise = initialize();

/**
 * Prüft, ob ein Download mit der angegebenen ID noch existiert.
 * Wird verwendet, um "Invalid downloadId"-Fehler zu vermeiden,
 * wenn der Download während der async-Initialisierung abgebrochen wurde.
 * @param {number} id
 * @returns {Promise<boolean>}
 */
function downloadExists(id) {
  return new Promise((resolve) => {
    chrome.downloads.search({ id }, (results) => {
      if (chrome.runtime.lastError) {
        resolve(false);
        return;
      }
      resolve(results && results.length > 0);
    });
  });
}

// === Initialisierung ========================================================

/**
 * Lädt Settings + Mapping und bereitet den Service Worker auf Events vor.
 */
async function initialize() {
  await loadSettings();
  await loadMapping();
  log("Service Worker initialisiert. Bereit für Downloads.");
}

/**
 * Liest die Nutzereinstellungen aus chrome.storage.sync und
 * kompiliert sofort die Domain-Pattern.
 */
function loadSettings() {
  return new Promise((resolve) => {
    chrome.storage.sync.get(
      [
        STORAGE_KEYS.enabled,
        STORAGE_KEYS.specialDomains,
        STORAGE_KEYS.heightThreshold,
        STORAGE_KEYS.heightFolderAbove,
        STORAGE_KEYS.heightFolderBelow,
        STORAGE_KEYS.heightRules,
      ],
      (data) => {
        State.enabled = data[STORAGE_KEYS.enabled] !== false;
        const domains = data[STORAGE_KEYS.specialDomains] || [];
        State.domainPatterns = buildDomainPatterns(domains);
        State.heightThreshold = data[STORAGE_KEYS.heightThreshold] || 1000;
        State.heightFolderAbove = data[STORAGE_KEYS.heightFolderAbove] || DEFAULT_HEIGHT_FOLDER_ABOVE;
        State.heightFolderBelow = data[STORAGE_KEYS.heightFolderBelow] || DEFAULT_HEIGHT_FOLDER_BELOW;
        State.heightRules = buildHeightRules(data[STORAGE_KEYS.heightRules] || []);
        log("Settings geladen:", State);
        resolve();
      },
    );
  });
}

/**
 * Lädt die Mapping-Datei und baut eine flache Lookup-Map (ext → folder).
 */
async function loadMapping() {
  try {
    const res = await fetch(chrome.runtime.getURL("mapping.json"));
    const folderToExtensions = await res.json();
    State.folderLookup = flattenFolderMapping(folderToExtensions);
    log("Mapping geladen:", State.folderLookup);
  } catch (e) {
    console.error("Fehler beim Laden der mapping.json:", e);
    State.folderLookup = {};
  }
}

/**
 * Beobachtet Storage-Änderungen und hält State synchron.
 */
chrome.storage.onChanged.addListener((changes, area) => {
  if (area !== "sync") return;

  if (changes[STORAGE_KEYS.enabled]) {
    State.enabled = changes[STORAGE_KEYS.enabled].newValue;
  }
  if (changes[STORAGE_KEYS.specialDomains]) {
    const newDomains = changes[STORAGE_KEYS.specialDomains].newValue || [];
    State.domainPatterns = buildDomainPatterns(newDomains);
  }
  if (changes[STORAGE_KEYS.heightThreshold]) {
    State.heightThreshold = changes[STORAGE_KEYS.heightThreshold].newValue || 1000;
  }
  if (changes[STORAGE_KEYS.heightFolderAbove]) {
    State.heightFolderAbove = changes[STORAGE_KEYS.heightFolderAbove].newValue || DEFAULT_HEIGHT_FOLDER_ABOVE;
  }
  if (changes[STORAGE_KEYS.heightFolderBelow]) {
    State.heightFolderBelow = changes[STORAGE_KEYS.heightFolderBelow].newValue || DEFAULT_HEIGHT_FOLDER_BELOW;
  }
  if (changes[STORAGE_KEYS.heightRules]) {
    State.heightRules = buildHeightRules(changes[STORAGE_KEYS.heightRules].newValue || []);
  }
  log("Einstellungen aktualisiert:", State);
});

// === Domain-Pattern Helfer =================================================

/**
 * Wandelt eine Liste von Glob-Strings in kompilierte RegExp-Objekte um.
 * Ungültige Patterns werden gefiltert.
 * @param {string[]} domainList
 * @returns {RegExp[]}
 */
function buildDomainPatterns(domainList) {
  return domainList
    .map((pattern) => {
      try {
        return globToRegex(pattern);
      } catch (e) {
        console.error("Ungültiges Pattern:", pattern, e);
        return null;
      }
    })
    .filter(Boolean);
}

/**
 * Prüft, ob die URL auf eine der User-Domains passt.
 * @param {string} url
 * @returns {boolean}
 */
function isSpecialDomain(url) {
  try {
    const hostname = new URL(url).hostname.toLowerCase();
    return State.domainPatterns.some((regex) => regex.test(hostname));
  } catch (e) {
    console.warn("URL Parsing Fehler:", e);
    return false;
  }
}

// === Height-Rule Helfer ====================================================

/**
 * Kompiliert eine Liste von Height-Rule-Objekten {domain, mode} in
 * RegExp-basierte Regeln. Ungültige Patterns werden gefiltert.
 * @param {Array<{domain: string, mode: string}>} rawRules
 * @returns {Array<{pattern: RegExp, mode: string}>}
 */
function buildHeightRules(rawRules) {
  if (!Array.isArray(rawRules)) return [];
  return rawRules
    .map((rule) => {
      try {
        return { pattern: globToRegex(rule.domain), mode: rule.mode };
      } catch (e) {
        console.error("Ungültige Height-Rule:", rule, e);
        return null;
      }
    })
    .filter(Boolean);
}

/**
 * Ermittelt den Height-Sort-Modus für einen Hostnamen.
 * @param {string} hostname
 * @returns {'both'|'above'|'below'|'none'}
 */
function getHeightMode(hostname) {
  for (const rule of State.heightRules) {
    if (rule.pattern.test(hostname.toLowerCase())) {
      return rule.mode;
    }
  }
  return "none";
}

/**
 * Ermittelt den Zielordner basierend auf der Datei-Extension.
 * @param {string} filename
 * @returns {string|null}
 */
function determineFolder(filename) {
  if (!filename || !filename.includes(".") || filename.startsWith(".")) {
    return null;
  }
  const ext = "." + filename.split(".").pop().toLowerCase();
  const folder = State.folderLookup[ext] || null;
  log(`Extrahierte Endung: '${ext}' -> Zielordner: '${folder ?? "kein Mapping"}'`);
  return folder;
}

// === Download Handler ======================================================

/**
 * Listener muss auf Modulebene registriert werden (MV3-Anforderung),
 * damit Chrome die Events zuverlässig zustellen kann.
 */
chrome.downloads.onDeterminingFilename.addListener((downloadItem, suggest) => {
  handleDownload(downloadItem, suggest);
  return true;
});

/**
 * Verarbeitet einen Download: wartet auf Init, prüft Domain und Extension.
 * Prüft vor suggest() ob der Download noch existiert, um
 * "Invalid downloadId"-Fehler zu vermeiden.
 * @param {chrome.downloads.DownloadItem} downloadItem
 * @param {(suggestion?: object) => void} suggest
 */
async function handleDownload(downloadItem, suggest) {
  await initPromise;

  // Download könnte während der async-Initialisierung abgebrochen worden sein
  if (!(await downloadExists(downloadItem.id))) {
    log("Download existiert nicht mehr (abgebrochen) – übersprungen.");
    return;
  }

  if (!State.enabled) {
    log("Extension ist deaktiviert -> Standard Download.");
    suggest();
    return;
  }

  const url = downloadItem.finalUrl || downloadItem.url || "";
  log(`Prüfe Download: ${url}`);

  const originalFilename = downloadItem.filename || "";
  const baseFilename = sanitizeFilename(originalFilename);
  if (!baseFilename) {
    suggest();
    return;
  }

  // === 1) Height-Rules: UNABHÄNGIG von Spezial-Domains =====================
  let hostname = "";
  try { hostname = new URL(url).hostname; } catch { /* ignore */ }
  const heightMode = getHeightMode(hostname);
  log(`Height-Mode fuer '${hostname}': ${heightMode}`);

  if (heightMode !== "none" && isImageFile(baseFilename)) {
    const height = await getImageHeight(url);
    if (height !== null) {
      let targetFolder = null; // null = Standard-Download
      if (heightMode === "both") {
        targetFolder = height >= State.heightThreshold
          ? State.heightFolderAbove
          : State.heightFolderBelow;
      } else if (heightMode === "above" && height >= State.heightThreshold) {
        targetFolder = State.heightFolderAbove;
      } else if (heightMode === "below" && height < State.heightThreshold) {
        targetFolder = State.heightFolderBelow;
      }
      // Sonst: Standard-Download (nicht sortieren)

      if (targetFolder) {
        const newPath = `${targetFolder}/${baseFilename}`;
        log(`Height-Sort: ${height}px -> '${newPath}'`);
        suggest({ filename: newPath, conflictAction: CONFLICT_ACTION });
        return;
      }
      log(`Height-Sort: ${height}px passt nicht zum Modus -> Standard Download.`);
    } else {
      log("Height-Sort: Bildhoehe konnte nicht ermittelt werden -> Standard Download.");
    }
    suggest();
    return;
  }

  // === 2) Spezial-Domains mit Extension-Mapping ============================
  if (!isSpecialDomain(url)) {
    log("Domain nicht in der Liste -> Standard Download.");
    suggest();
    return;
  }

  const folder = determineFolder(baseFilename);
  if (!folder) {
    log(`Kein Ordner für Datei '${baseFilename}' gefunden -> Standard Download.`);
    suggest();
    return;
  }

  const newPath = `${folder}/${baseFilename}`;
  log(`Verschiebe '${baseFilename}' nach '${newPath}'`);
  suggest({ filename: newPath, conflictAction: CONFLICT_ACTION });
}

// === Nachrichten vom Popup =================================================

chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
  if (msg.action === "toggle") {
    chrome.storage.sync.set(
      { [STORAGE_KEYS.enabled]: msg.value },
      () => sendResponse({ status: "ok" }),
    );
    return true;
  }
  if (msg.action === "updateDomains") {
    chrome.storage.sync.set(
      { [STORAGE_KEYS.specialDomains]: msg.value },
      () => sendResponse({ status: "ok" }),
    );
    return true;
  }
  if (msg.action === "updateHeightSettings") {
    chrome.storage.sync.set(
      {
        [STORAGE_KEYS.heightThreshold]: msg.heightThreshold,
        [STORAGE_KEYS.heightFolderAbove]: msg.heightFolderAbove,
        [STORAGE_KEYS.heightFolderBelow]: msg.heightFolderBelow,
        [STORAGE_KEYS.heightRules]: msg.heightRules,
      },
      () => sendResponse({ status: "ok" }),
    );
    return true;
  }
  return false;
});

// === Helpers ===============================================================

function log(...args) {
  if (DEBUG) {
    // eslint-disable-next-line no-console
    console.log("[FileSorter]", ...args);
  }
}
