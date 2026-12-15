// =============================================================================
// Downloads – Router (API / Seite / Blob) und unser einziger Namensgeber
// =============================================================================

import {
  buildFolderPath,
  chooseMode,
  fileNameFromUrl,
  findFolderRule,
  findHeaderRule,
  findSiteRule,
  headersForApi,
  resolveConflictAction,
  resolveDownloadSource,
  resolveHeaderPlan,
  sanitizeFilename,
} from "../shared/rules.js";
import { getSettings } from "./settings.js";
import { installSessionRule, removeSessionRule } from "./headers.js";
import {
  MAX_PENDING_PER_URL,
  PENDING_RULES_KEY,
  PENDING_STORAGE_KEY,
  pageFailureHint,
  restoreDownloadRules,
  restorePendingState,
  serializeDownloadRules,
  serializePending,
} from "./pending.js";
import {
  bytesToBase64,
  fetchBytes,
  makeBlobUrl,
  revokeBlobUrl,
} from "./media.js";
import { resolveBestImage } from "./bestimage.js";

// url -> [{ url, path, folder, pageUrl, conflict, mode, downloadId, ruleId, blobUrl, expires }]
const pending = new Map();
const pageWaiters = new Map();
// downloadId -> Session-Regel (der Download selbst besitzt seine Regel).
const downloadRules = new Map();
let pageSeq = 0;
const PAGE_TTL = 45_000;
const BLOB_TTL = 120_000;
let pendingReady = null;

// Pfade überleben einen Service-Worker-Neustart zwischen Plan und Benennung.
function restorePending() {
  if (pendingReady) return pendingReady;
  pendingReady = (async () => {
    try {
      const data = await chrome.storage.session.get([PENDING_STORAGE_KEY, PENDING_RULES_KEY]);
      const restored = restorePendingState(data?.[PENDING_STORAGE_KEY]);
      for (const [url, list] of restored) {
        const merged = [...(pending.get(url) || []), ...list].slice(-MAX_PENDING_PER_URL);
        pending.set(url, merged);
      }
      // Regel-ID wieder an die Download-ID binden, damit ein nach dem Neustart
      // abgeschlossener Download seine Session-Regel noch aufräumen kann.
      for (const [downloadId, ruleId] of restoreDownloadRules(data?.[PENDING_RULES_KEY])) {
        downloadRules.set(downloadId, ruleId);
      }
      for (const list of restored.values()) {
        for (const entry of list) {
          if (Number.isInteger(entry.downloadId) && Number.isInteger(entry.ruleId)) {
            downloadRules.set(entry.downloadId, entry.ruleId);
          }
        }
      }
    } catch (error) {
      /* storage.session fehlt – dann bleibt nur der In-Memory-Zustand */
    }
  })();
  return pendingReady;
}

// Schreibvorgänge serialisieren und erst nach dem Restore ausführen: Zwei
// schnelle Änderungen dürfen nicht in falscher Reihenfolge landen (sonst
// gewinnt ein älterer Snapshot), und ein frischer Download darf den noch nicht
// gemergten Zustand nicht überschreiben.
let writeQueue = Promise.resolve();

function writeSession(key, produce) {
  writeQueue = writeQueue
    .catch(() => {})
    .then(() => pendingReady || restorePending())
    .then(() => {
      try {
        return chrome.storage.session.set({ [key]: produce() });
      } catch (error) {
        return null; // storage.session fehlt – nur In-Memory-Zustand
      }
    })
    .catch(() => {});
  return writeQueue;
}

function persistPending() {
  return writeSession(PENDING_STORAGE_KEY, () => serializePending(pending));
}

function persistRules() {
  return writeSession(PENDING_RULES_KEY, () => serializeDownloadRules(downloadRules));
}

function forgetRuleMapping(ruleId) {
  for (const [downloadId, mapped] of downloadRules) {
    if (mapped === ruleId) {
      downloadRules.delete(downloadId);
      break;
    }
  }
  persistRules();
}

void restorePending();

// Treffer kurz aufbewahren: onCreated kann eintreffen, bevor das Content-Script
// sein await-page abschickt. Ohne das käme "unknown" zurück und der Anchor
// würde ein zweites Mal klicken.
const PAGE_RESULT_TTL = 15_000;
const PAGE_WAIT_MS = 15_000;

function settlePageWaiter(token, waiter, value) {
  waiter.result = value;
  waiter.settle(value);
  const timer = setTimeout(() => pageWaiters.delete(token), PAGE_RESULT_TTL);
  timer?.unref?.();
}

function createPageWaiter(url) {
  const token = `page-${Date.now().toString(36)}-${++pageSeq}`;
  let settle;
  const promise = new Promise((resolve) => {
    settle = resolve;
  });
  const waiter = { url, promise, result: null, settle, downloadId: null };
  waiter.timer = setTimeout(() => {
    // Ist der Download bereits angelegt, aber noch nicht fertig (große Datei),
    // melden wir "gestartet" statt fälschlich Erfolg oder einen zweiten Klick.
    if (Number.isInteger(waiter.downloadId)) {
      settlePageWaiter(token, waiter, {
        ok: true,
        id: waiter.downloadId,
        state: "in_progress",
        started: true,
      });
      return;
    }
    settlePageWaiter(token, waiter, { ok: false, reason: "timeout" });
  }, PAGE_WAIT_MS);
  waiter.timer?.unref?.();
  waiter.resolve = (value) => {
    if (waiter.result) return;
    clearTimeout(waiter.timer);
    settlePageWaiter(token, waiter, value);
  };
  pageWaiters.set(token, waiter);
  return { token, promise, waiter };
}

/**
 * Wartet auf den Abschluss des Seiten-Downloads. Ist er nach 15 s noch aktiv,
 * kommt `{ ok: true, started: true }` zurück; ein bereits abgebrochener
 * Download wird nie als Erfolg gemeldet.
 */
export async function awaitPageDownload(token) {
  const waiter = pageWaiters.get(String(token || ""));
  if (!waiter) return { ok: false, reason: "unknown" };
  return waiter.result || waiter.promise;
}

chrome.downloads.onCreated.addListener((item) => {
  let matched = false;
  for (const waiter of [...pageWaiters.values()]) {
    if (!waiter.result && (item.url === waiter.url || item.finalUrl === waiter.url)) {
      // Regel an die Download-ID binden, nicht an die URL: Bei zwei Downloads
      // derselben URL darf der erste nicht die Regel des zweiten löschen.
      if (Number.isInteger(waiter.ruleId)) downloadRules.set(item.id, waiter.ruleId);
      persistRules();
      if (waiter.entry) {
        waiter.entry.downloadId = item.id;
        persistPending();
      }
      waiter.downloadId = item.id;
      // Erst der Endzustand ist Erfolg. `onChanged` liefert ihn normalerweise
      // kurz danach; bei einem sehr kleinen Download kann er schon jetzt
      // vorliegen.
      if (item.state === "complete") {
        waiter.resolve({ ok: true, id: item.id, state: "complete", completed: true });
      } else if (item.state === "interrupted") {
        waiter.resolve({
          ok: false,
          id: item.id,
          state: "interrupted",
          reason: "interrupted",
          error: item.error || "Download abgebrochen",
        });
      }
      // Genau ein Download-Item pro Waiter – sonst würde ein zweiter Klick
      // fälschlich den ersten Treffer bestätigen.
      matched = true;
      break;
    }
  }

  void linkCreatedItem(item, matched);
});

/**
 * Nach einem Neustart gibt es keinen Waiter mehr, aber einen gespeicherten
 * Eintrag. Der Handler läuft synchron, der Restore ist asynchron – deshalb
 * hier warten, bevor der Eintrag gesucht wird.
 */
async function linkCreatedItem(item, matched) {
  if (matched) return;
  try {
    await restorePending();
    const entry = (pending.get(item.url) || pending.get(item.finalUrl) || []).find(
      (candidate) => candidate.mode === "page" && !Number.isInteger(candidate.downloadId),
    );
    if (!entry) return;
    entry.downloadId = item.id;
    if (Number.isInteger(entry.ruleId)) downloadRules.set(item.id, entry.ruleId);
    await persistRules();
    await persistPending();
  } catch (error) {
    /* Zustand nicht lesbar – die Namensgebung versucht es erneut */
  }
}

async function remember(url, entry) {
  if (!url) return null;
  await restorePending();
  const now = Date.now();
  const list = (pending.get(url) || []).filter((item) => item.expires > now);
  const stored = { ...entry, expires: now + (entry.ttl || PAGE_TTL) };
  list.push(stored);
  while (list.length > MAX_PENDING_PER_URL) list.shift();
  pending.set(url, list);
  await persistPending();
  return stored;
}

async function forget(url, entry) {
  await restorePending();
  const list = pending.get(url);
  if (!list) return;
  const index = list.indexOf(entry);
  if (index >= 0) list.splice(index, 1);
  if (!list.length) pending.delete(url);
  await persistPending();
}

async function takePending(url) {
  if (!url) return null;
  await restorePending();
  const list = pending.get(url);
  if (!list || !list.length) return null;
  const now = Date.now();
  while (list.length) {
    const entry = list.shift();
    if (entry.expires > now) {
      if (!list.length) pending.delete(url);
      await persistPending();
      return entry;
    }
  }
  pending.delete(url);
  await persistPending();
  return null;
}

function baseName(path) {
  return String(path || "").split("/").pop() || "";
}

/** Zielpfad/Konflikt aus den Ordner-Regeln (ohne Chrome-APIs). */
export function planTarget(settings, { url, filename = "", pageUrl = "" }) {
  // Bei externen Originalen (anderer Host als die Seite) greift die Ordner-
  // Regel der Quellseite als Fallback, z. B. simpcity.cr -> SimpCity.
  const folderRule =
    findFolderRule(settings.folders, { url }) ||
    (pageUrl ? findFolderRule(settings.folders, { url: pageUrl }) : null);
  const name =
    sanitizeFilename(filename) ||
    fileNameFromUrl(url, "download");
  const path = folderRule
    ? buildFolderPath({
        folder: folderRule.folder,
        byType: folderRule.byType,
        typeMap: folderRule.typeMap,
        filename: name,
      })
    : sanitizeFilename(name);

  return {
    folderRule,
    name: sanitizeFilename(name),
    path,
    conflict: folderRule?.conflict || settings.download.conflict,
    skipExisting: Boolean(folderRule?.skipIfExists ?? settings.download.skipExisting),
  };
}

function normalizePath(path) {
  return String(path || "").replace(/\\/g, "/").toLowerCase();
}

/** Prüft, ob die Zieldatei bereits im Download-Ordner liegt. */
export async function existsAlready(path) {
  if (!path) return false;
  const name = baseName(path);
  const items = await chrome.downloads.search({ query: [name] });
  const target = normalizePath(path);
  return items.some((item) => item.exists && normalizePath(item.filename).endsWith(target));
}

/** Startet den eigentlichen Download. Gibt immer ein Ergebnisobjekt zurück. */
export async function handleDownload(message, sender) {
  const settings = await getSettings();
  if (!settings.enabled) return { ok: false, error: "Die Erweiterung ist deaktiviert." };

  const requestedUrl = String(message?.url || "");
  if (!/^https?:/i.test(requestedUrl)) return { ok: false, error: "Nur http(s)-URLs werden geladen." };

  // Die Website-Regel gilt für die Seite, nicht für den CDN-Host: Bilder liegen
  // auf simp6.cuckcapital.cr, die Regel aber auf simpcity.cr.
  const pageUrl = String(message.pageUrl || "");
  const site = findSiteRule(settings.sites, { url: pageUrl || requestedUrl });
  if (site && site.download === false) {
    return { ok: false, error: "1-Klick-Download ist für diese Website ausgeschaltet." };
  }

  // Vor dem Download die größte Fassung suchen (goonbox-API, direkte
  // Bild-Links, srcset/URL-Varianten). Hat das Content-Script schon eine größere
  // Variante gefunden, bleibt dessen URL maßgeblich – sonst könnte eine
  // kleinere Remote-Fassung sie überschreiben. Ohne Treffer bleibt die
  // angezeigte URL.
  const best = message.resolved
    ? {
        url: requestedUrl,
        width: Number(message.resolvedWidth) || 0,
        height: Number(message.resolvedHeight) || 0,
        size: Number(message.resolvedSize) || 0,
        via: String(message.resolvedVia || "content"),
        upgraded: true,
      }
    : await resolveBestImage({
        url: requestedUrl,
        sourceUrl: String(message.sourceUrl || ""),
        pageUrl,
        settings,
      });
  const url = /^https?:/i.test(best?.url || "") ? best.url : requestedUrl;
  const filename = sanitizeFilename(message.filename || "") || sanitizeFilename(best?.filename || "");
  const original = best && (best.upgraded || best.width || best.size)
    ? {
        url: best.url,
        width: Number(best.width) || 0,
        height: Number(best.height) || 0,
        size: Number(best.size) || 0,
        mime: String(best.mime || ""),
        via: String(best.via || ""),
      }
    : undefined;

  const headerRule = findHeaderRule(settings.headers, { url });
  const plan = resolveHeaderPlan(headerRule, { pageUrl });
  const hasContentScript = Number.isInteger(sender?.tab?.id);
  const chosen = chooseMode({ mode: settings.download.mode, plan, hasContentScript });

  const target = planTarget(settings, { url, filename, pageUrl });
  if (target.skipExisting && (await existsAlready(target.path))) {
    return { ok: false, error: "Datei existiert bereits – übersprungen." };
  }

  let result;
  if (chosen.mode === "page") {
    result = await startPageDownload({ url, pageUrl, plan, target, settings, tabId: sender.tab.id });
  } else if (chosen.mode === "blob") {
    result = await startBlobDownload({ url, pageUrl, plan, target, settings });
  } else {
    result = await startApiDownload({ url, pageUrl, plan, target, settings, reason: chosen.reason });
  }
  return { ...result, original };
}

async function startApiDownload({ url, pageUrl, plan, target, settings, reason }) {
  const headers = headersForApi(plan);
  const conflict = target.conflict || settings.download.conflict;
  const entry = await remember(url, {
    path: target.path,
    folder: target.folderRule?.folder || "",
    pageUrl,
    conflict,
    mode: "api",
  });
  try {
    const id = await chrome.downloads.download({
      url,
      conflictAction: conflict,
      ...(headers.length ? { headers } : {}),
    });
    if (entry) {
      entry.downloadId = id;
      persistPending();
    }
    return { ok: true, mode: "api", id, path: target.path, reason: reason || "" };
  } catch (error) {
    await forget(url, entry);
    return { ok: false, mode: "api", error: String(error?.message || error) };
  }
}

async function startPageDownload({ url, pageUrl, plan, target, settings, tabId }) {
  const conflict = target.conflict || settings.download.conflict;
  const waiter = createPageWaiter(url);
  let ruleId;
  try {
    ruleId = await installSessionRule({
      url,
      plan,
      filename: baseName(target.path) || "download",
      tabId,
    });
  } catch (error) {
    console.warn("[Toolkit] Seiten-Regel abgelehnt:", error);
    waiter.waiter.resolve({ ok: false, reason: "rule" });
    return {
      ok: false,
      mode: "page",
      reason: "rule",
      error: `DNR-Regel abgelehnt: ${String(error?.message || error)}`,
      hint: pageFailureHint("rule"),
    };
  }

  waiter.waiter.ruleId = ruleId;
  waiter.waiter.entry = await remember(url, {
    path: target.path,
    folder: target.folderRule?.folder || "",
    pageUrl,
    conflict,
    mode: "page",
    ruleId,
    ttl: PAGE_TTL,
  });
  const timer = setTimeout(() => {
    void removeSessionRule(ruleId);
    forgetRuleMapping(ruleId);
  }, PAGE_TTL);
  timer?.unref?.();
  return { ok: true, mode: "page", ruleId, token: waiter.token, path: target.path, url };
}

async function startBlobDownload({ url, pageUrl, plan, target, settings }) {
  const conflict = target.conflict || settings.download.conflict;
  const maxBytes = Math.max(4, settings.download.maxBlobMB) * 1024 * 1024;
  let ruleId = null;
  try {
    if (plan.set.length || plan.remove.length) {
      ruleId = await installSessionRule({
        url,
        plan,
        attachment: false,
        resourceTypes: ["xmlhttprequest", "other"],
      });
    }
    const { buffer, type, bytes } = await fetchBytes(url, maxBytes);
    const blob = await makeBlobUrl(bytesToBase64(buffer), type);
    const entry = await remember(blob.blobUrl, {
      path: target.path,
      folder: target.folderRule?.folder || "",
      pageUrl,
      conflict,
      mode: "blob",
      blobUrl: blob.blobUrl,
      ttl: BLOB_TTL,
    });
    const id = await chrome.downloads.download({ url: blob.blobUrl, conflictAction: conflict });
    if (entry) {
      entry.downloadId = id;
      persistPending();
    }
    const timer = setTimeout(() => {
      void revokeBlobUrl(blob.blobUrl);
    }, BLOB_TTL);
    timer?.unref?.();
    return { ok: true, mode: "blob", id, path: target.path, bytes };
  } catch (error) {
    return { ok: false, mode: "blob", error: String(error?.message || error) };
  } finally {
    if (ruleId !== null) void removeSessionRule(ruleId);
  }
}

// --- Namensgebung ------------------------------------------------------------

chrome.downloads.onDeterminingFilename.addListener((item, suggest) => {
  let done = false;
  const once = (suggestion) => {
    if (done) return;
    done = true;
    try {
      suggest(suggestion);
    } catch (error) {
      /* Download wurde abgebrochen */
    }
  };

  handleFilename(item)
    .then((suggestion) => once(suggestion))
    .catch((error) => {
      console.warn("[Toolkit] Namensgebung fehlgeschlagen:", error);
      once();
    });

  return true;
});

async function handleFilename(item) {
  const url = item.finalUrl || item.url || "";
  const entry = (await takePending(item.url)) || (await takePending(item.finalUrl));
  if (entry?.path) {
    // Auch wenn onCreated den Eintrag nicht mehr erreicht hat: Regel-ID beim
    // Benennen an die Download-ID binden (sonst die ID des Namensgebungs-Items),
    // damit der Abschluss sie aufräumt.
    const downloadId = Number.isInteger(entry.downloadId) ? entry.downloadId : item.id;
    if (Number.isInteger(entry.ruleId) && Number.isInteger(downloadId) && !downloadRules.has(downloadId)) {
      downloadRules.set(downloadId, entry.ruleId);
      persistRules();
    }
    return { filename: entry.path, conflictAction: entry.conflict };
  }

  const settings = await getSettings();
  if (!settings.enabled) return undefined;

  const source = resolveDownloadSource({
    url,
    filename: item.filename || "",
    referrer: item.referrer || "",
  });
  const folderRule =
    findFolderRule(settings.folders, { url: source.hostUrl || url }) ||
    findFolderRule(settings.folders, { url: item.referrer || "" });
  if (!folderRule) return undefined;

  const name =
    sanitizeFilename(source.filename || "") ||
    fileNameFromUrl(source.hostUrl || url, "download");
  const path = buildFolderPath({
    folder: folderRule.folder,
    byType: folderRule.byType,
    typeMap: folderRule.typeMap,
    filename: name,
  });
  if (!path) return undefined;
  return { filename: path, conflictAction: folderRule.conflict || resolveConflictAction(source.fromMarker) };
}

// --- Abschluss & Aufräumen --------------------------------------------------

chrome.downloads.onChanged.addListener((delta) => {
  const state = delta?.state?.current;
  if (state !== "complete" && state !== "interrupted") return;
  for (const waiter of [...pageWaiters.values()]) {
    if (waiter.result || waiter.downloadId !== delta.id) continue;
    if (state === "complete") {
      waiter.resolve({ ok: true, id: delta.id, state: "complete", completed: true });
    } else {
      waiter.resolve({
        ok: false,
        id: delta.id,
        state: "interrupted",
        reason: "interrupted",
        error: delta.error?.current || "Download abgebrochen",
      });
    }
  }
});

chrome.downloads.onChanged.addListener((delta) => {
  if (!delta?.state) return;
  if (delta.state.current !== "complete" && delta.state.current !== "interrupted") return;
  void cleanupDownload(delta.id, delta.state.current);
});

async function cleanupDownload(id, state = "complete") {
  // Ein nach dem Neustart abgeschlossener Download muss seine Regel noch kennen.
  await restorePending();
  const ruleId = downloadRules.get(id);
  // Bei `interrupted` bleibt die Session-Regel bis zum PAGE_TTL-Timer stehen:
  // Der Anchor-Fallback des Content-Scripts braucht denselben Referer/dieselben
  // Header, sonst ist der zweite Versuch von vornherein aussichtslos.
  if (Number.isInteger(ruleId) && state === "complete") {
    downloadRules.delete(id);
    void removeSessionRule(ruleId);
    persistRules();
  }
  try {
    const [item] = await chrome.downloads.search({ id });
    if (!item) return;
    for (const key of [item.url, item.finalUrl]) {
      const entry = pending.get(key)?.find((candidate) => candidate.blobUrl);
      if (entry) {
        void revokeBlobUrl(entry.blobUrl);
        entry.blobUrl = null;
      }
    }
  } catch (error) {
    /* Download ist schon aus der Historie */
  }
}

/** Entfernt Zuordnungen, deren Session-Regel der Sweep gerade gelöscht hat. */
export function pruneDownloadRuleMappings(ruleIds) {
  const stale = new Set(Array.isArray(ruleIds) ? ruleIds : []);
  let changed = false;
  for (const [downloadId, ruleId] of downloadRules) {
    if (stale.has(ruleId)) {
      downloadRules.delete(downloadId);
      changed = true;
    }
  }
  if (changed) persistRules();
  return changed;
}
