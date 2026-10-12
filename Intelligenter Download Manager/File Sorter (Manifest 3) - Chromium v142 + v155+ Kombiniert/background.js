// =============================================================================
// Intelligenter Download Manager – Service Worker (MV3, ES Module)
// =============================================================================

import { globToRegex, flattenFolderMapping, sanitizeFilename, parseHostMarker } from "./utils.js";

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
  ch142: "ch142",
};

// === State ================================================================

const State = {
  /** @type {Object<string,string> | null} Map: ".jpg" → "Bilder" */
  folderLookup: null,
  /** @type {boolean} */
  enabled: true,
  /**
   * Kompatibilitätsmodus:
   *  true  = Chrome 142 / Userscript mit ch142: true (Verhalten wie v2.5, keine Blob-Marker).
   *  false = Chrome 155+ / Userscript mit ch142: false (Blob-Downloads mit "@@host@@"-Marker).
   * @type {boolean}
   */
  ch142: true,
  /** @type {RegExp[]} */
  domainPatterns: [],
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
      [STORAGE_KEYS.enabled, STORAGE_KEYS.specialDomains, STORAGE_KEYS.ch142],
      (data) => {
        State.enabled = data[STORAGE_KEYS.enabled] !== false;
        State.ch142 = data[STORAGE_KEYS.ch142] !== false;
        const domains = data[STORAGE_KEYS.specialDomains] || [];
        State.domainPatterns = buildDomainPatterns(domains);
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
  if (changes[STORAGE_KEYS.ch142]) {
    State.ch142 = changes[STORAGE_KEYS.ch142].newValue !== false;
  }
  if (changes[STORAGE_KEYS.specialDomains]) {
    const newDomains = changes[STORAGE_KEYS.specialDomains].newValue || [];
    State.domainPatterns = buildDomainPatterns(newDomains);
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

  const url = downloadItem.finalUrl || downloadItem.url || "";
  let baseFilename = sanitizeFilename(downloadItem.filename || "");

  // Blob-Downloads (Userscript-Fallback): die URL enthält keinen Host mehr.
  // Das Userscript schreibt ihn deshalb als Marker "@@host@@" in den Dateinamen.
  // Im Chrome-142-Modus wird der Marker nicht ausgewertet (Verhalten wie v2.5).
  const marker =
    !State.ch142 && url.startsWith("blob:") ? parseHostMarker(baseFilename) : null;
  let hostUrl = url;
  if (marker) {
    hostUrl = `https://${marker.host}/`;
    baseFilename = marker.filename;
    log(`Blob-Download mit Host-Marker '${marker.host}' erkannt.`);
  }

  // Standardverhalten – bei Marker wird dieser immer aus dem Namen entfernt.
  const fallback = () => {
    if (marker) {
      suggest({ filename: marker.filename, conflictAction: CONFLICT_ACTION });
    } else {
      suggest();
    }
  };

  if (!State.enabled) {
    log("Extension ist deaktiviert -> Standard Download.");
    fallback();
    return;
  }

  log(`Prüfe Download: ${hostUrl}`);

  if (!isSpecialDomain(hostUrl)) {
    log("Domain nicht in der Liste -> Standard Download.");
    fallback();
    return;
  }

  if (!baseFilename) {
    fallback();
    return;
  }

  const folder = determineFolder(baseFilename);
  if (!folder) {
    log(`Kein Ordner für Datei '${baseFilename}' gefunden -> Standard Download.`);
    fallback();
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
  if (msg.action === "toggleCh142") {
    chrome.storage.sync.set(
      { [STORAGE_KEYS.ch142]: msg.value },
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
  return false;
});

// === Helpers ===============================================================

function log(...args) {
  if (DEBUG) {
    // eslint-disable-next-line no-console
    console.log("[FileSorter]", ...args);
  }
}