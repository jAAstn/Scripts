// =============================================================================
// Pending-Zustand – rein, ohne chrome.*, damit ohne Browser testbar.
// =============================================================================
// Ein Eintrag beschreibt genau einen geplanten Download, dessen Zielpfad die
// Namensgebung (onDeterminingFilename) nach einem Service-Worker-Neustart noch
// kennen muss: URL, Seiten-URL, Zielpfad/Ordner, Download-ID, Session-Regel-ID.
// =============================================================================

export const PENDING_STORAGE_KEY = "pendingDownloads";
export const PENDING_RULES_KEY = "pendingRules";
export const MAX_PENDING_PER_URL = 4;

const MODES = ["api", "page", "blob"];
const REASON_LABELS = {
  timeout: "Zeitüberschreitung",
  unknown: "kein Download erkannt",
  rule: "DNR-Regel abgelehnt",
  error: "Fehler",
};

function cleanEntry(raw) {
  if (!raw || typeof raw !== "object") return null;
  const path = typeof raw.path === "string" ? raw.path : "";
  if (!path) return null;
  return {
    url: typeof raw.url === "string" ? raw.url : "",
    path,
    folder: typeof raw.folder === "string" ? raw.folder : "",
    pageUrl: typeof raw.pageUrl === "string" ? raw.pageUrl : "",
    mode: MODES.includes(raw.mode) ? raw.mode : "api",
    conflict: raw.conflict === "uniquify" ? "uniquify" : "overwrite",
    downloadId: Number.isInteger(raw.downloadId) ? raw.downloadId : null,
    ruleId: Number.isInteger(raw.ruleId) ? raw.ruleId : null,
    blobUrl: typeof raw.blobUrl === "string" ? raw.blobUrl : "",
    expires: Number.isFinite(raw.expires) ? raw.expires : 0,
  };
}

/** Map<url, entry[]> → JSON-fähiges Objekt (nur die Felder, die wir brauchen). */
export function serializePending(state) {
  const source = state instanceof Map ? state : new Map(Object.entries(state || {}));
  const out = {};
  for (const [url, list] of source) {
    if (!url || !Array.isArray(list)) continue;
    const entries = list
      .map(cleanEntry)
      .filter(Boolean)
      .map((entry) => ({ ...entry, url: entry.url || url }));
    if (entries.length) out[url] = entries;
  }
  return out;
}

/** JSON → Map; abgelaufene, kaputte und überzählige Einträge fallen weg. */
export function restorePendingState(stored, now = Date.now()) {
  const state = new Map();
  if (!stored || typeof stored !== "object") return state;
  for (const [url, list] of Object.entries(stored)) {
    if (!url || !Array.isArray(list)) continue;
    const alive = list
      .map(cleanEntry)
      .filter((entry) => entry && entry.expires > now)
      .map((entry) => ({ ...entry, url: entry.url || url }))
      .slice(-MAX_PENDING_PER_URL);
    if (alive.length) state.set(url, alive);
  }
  return state;
}

/**
 * Konkrete Handlungsanweisung, wenn der Seiten-Weg scheitert. Wird vom Service
 * Worker mitgeliefert und vom Content-Script in den bestehenden Toast gelegt.
 */
export function pageFailureHint(reason = "") {
  const label = reason ? REASON_LABELS[reason] || reason : "";
  const detail = label ? ` (${label})` : "";
  return (
    `Seiten-Weg fehlgeschlagen${detail}: Aktiviere den Blob-Notfall ` +
    `(Download-Weg → „Blob-Notfall“; Chrome fragt dann nach der offscreen-Berechtigung). ` +
    `Der Blob-Weg umgeht den Referer; „Nur API“ funktioniert nur bei Dateien ohne Referer-Schutz.`
  );
}

/** Ein await-page-Ergebnis um die passende Handlungsanweisung ergänzen. */
export function withPageHint(result) {
  if (!result || result.ok) return result;
  return { ...result, hint: pageFailureHint(result.reason) };
}

/** downloadId → Session-Regel-ID, separat von der Benennungs-Warteschlange. */
export function serializeDownloadRules(state) {
  const out = {};
  if (!(state instanceof Map)) return out;
  for (const [downloadId, ruleId] of state) {
    if (Number.isInteger(downloadId) && Number.isInteger(ruleId)) out[String(downloadId)] = ruleId;
  }
  return out;
}

export function restoreDownloadRules(stored) {
  const state = new Map();
  if (!stored || typeof stored !== "object") return state;
  for (const [key, ruleId] of Object.entries(stored)) {
    const downloadId = Number(key);
    if (Number.isInteger(downloadId) && Number.isInteger(ruleId)) state.set(downloadId, ruleId);
  }
  return state;
}

/** Entfernt Zuordnungen, deren Session-Regel nicht mehr existiert. */
export function pruneDownloadRules(ruleIds, stored) {
  const stale = new Set(Array.isArray(ruleIds) ? ruleIds : []);
  const source = stored && typeof stored === "object" ? stored : {};
  const out = {};
  for (const [downloadId, ruleId] of Object.entries(source)) {
    if (!stale.has(ruleId)) out[downloadId] = ruleId;
  }
  return out;
}
