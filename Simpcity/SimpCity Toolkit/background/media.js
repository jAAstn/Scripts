// =============================================================================
// Medien – Größen-Probe (HEAD/Range) und der Blob-Notfall
// =============================================================================

import { installSessionRule, planHeaders, removeSessionRule } from "./headers.js";

const SIZE_TTL = 5 * 60 * 1000;
const sizeCache = new Map(); // url -> { size, ts }
const pendingProbes = new Map(); // url -> Promise<number>

function withTimeout(promise, ms, message) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error(message)), ms);
    promise.then(
      (value) => {
        clearTimeout(timer);
        resolve(value);
      },
      (error) => {
        clearTimeout(timer);
        reject(error);
      },
    );
  });
}

function rememberSize(url, size) {
  if (size > 0) sizeCache.set(url, { size, ts: Date.now() });
  return size;
}

async function headSize(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 7000);
  try {
    const response = await fetch(url, {
      method: "HEAD",
      credentials: "include",
      cache: "no-store",
      signal: controller.signal,
    });
    if (!response.ok) return 0;
    const length = Number(response.headers.get("content-length"));
    return Number.isFinite(length) && length > 0 ? length : 0;
  } catch (error) {
    return 0;
  } finally {
    clearTimeout(timer);
  }
}

async function rangeSize(url) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const response = await fetch(url, {
      headers: { Range: "bytes=0-1" },
      credentials: "include",
      cache: "no-store",
      signal: controller.signal,
    });
    if (!response.ok) return 0;
    const contentRange = response.headers.get("content-range") || "";
    const total = contentRange.match(/\/(\d+)\s*$/);
    if (total) return Number(total[1]);
    return 0;
  } catch (error) {
    return 0;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Dateigröße in Bytes; 0 = unbekannt.
 * Erst HEAD (billig), dann ein 2-Byte-Range-Request für CDNs ohne
 * Content-Length im HEAD.
 */
export async function probeSize(url, { pageUrl = "" } = {}) {
  if (!url || !/^https?:/i.test(url)) return 0;

  // CDNs, die einen Referer verlangen, liefern ohne die Header-Regel kein
  // Content-Length. Die Regel gilt nur für diesen einen Probe-Request.
  let plan = null;
  try {
    ({ plan } = await planHeaders({ url, pageUrl }));
  } catch (error) {
    plan = null;
  }
  const needsHeaders = Boolean(plan && (plan.set.length || plan.remove.length));
  const key = needsHeaders ? `${url}|${pageUrl}` : url;

  const cached = sizeCache.get(key);
  if (cached && Date.now() - cached.ts < SIZE_TTL) return cached.size;
  if (pendingProbes.has(key)) return pendingProbes.get(key);

  const probe = (async () => {
    let ruleId = null;
    try {
      if (needsHeaders) {
        ruleId = await installSessionRule({
          url,
          plan,
          attachment: false,
          resourceTypes: ["xmlhttprequest", "other"],
        });
      }
      const head = await headSize(url);
      if (head > 0) return rememberSize(key, head);
      const ranged = await rangeSize(url);
      if (ranged > 0) return rememberSize(key, ranged);
      return 0;
    } finally {
      if (ruleId !== null) await removeSessionRule(ruleId);
    }
  })().finally(() => pendingProbes.delete(key));

  pendingProbes.set(key, probe);
  return probe;
}

export function forgetSize(url) {
  sizeCache.delete(url);
}

/**
 * Holt die Bytes im Service Worker (dort greifen die DNR-Header-Regeln) und
 * prüft Typ/Größe, damit keine 403-JSON-Datei als Bild gespeichert wird.
 */
export async function fetchBytes(url, maxBytes) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 120000);
  try {
    const response = await fetch(url, {
      credentials: "include",
      cache: "no-store",
      signal: controller.signal,
    });
    if (!response.ok) {
      throw new Error(`HTTP ${response.status} ${response.statusText || ""}`.trim());
    }
    const type = (response.headers.get("content-type") || "").toLowerCase();
    if (/^(text\/html|application\/json|text\/xml|application\/xml)/.test(type)) {
      throw new Error(`Server lieferte ${type}`);
    }
    const length = Number(response.headers.get("content-length"));
    if (Number.isFinite(length) && length > maxBytes) {
      throw new Error(`Datei ist größer als ${Math.round(maxBytes / (1024 * 1024))} MB`);
    }
    const buffer = await response.arrayBuffer();
    if (buffer.byteLength > maxBytes) {
      throw new Error(`Datei ist größer als ${Math.round(maxBytes / (1024 * 1024))} MB`);
    }
    if (buffer.byteLength < 512) {
      throw new Error(`Nur ${buffer.byteLength} Bytes – vermutlich eine Fehlerseite`);
    }
    return { buffer, type: type || "application/octet-stream", bytes: buffer.byteLength };
  } finally {
    clearTimeout(timer);
  }
}

export function bytesToBase64(buffer) {
  const bytes = new Uint8Array(buffer);
  const chunk = 0x8000;
  let binary = "";
  for (let index = 0; index < bytes.length; index += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(index, index + chunk));
  }
  return btoa(binary);
}

// --- Offscreen ---------------------------------------------------------------

let creating = null;

async function hasOffscreen() {
  if (!chrome.offscreen?.getContexts) return false;
  const contexts = await chrome.offscreen.getContexts({ contextTypes: ["OFFSCREEN_DOCUMENT"] });
  return contexts.length > 0;
}

export async function ensureOffscreen() {
  if (!chrome.offscreen) {
    throw new Error("Blob-Modus ist nicht freigeschaltet (offscreen-Berechtigung fehlt).");
  }
  if (await hasOffscreen()) return;
  if (!creating) {
    creating = chrome.offscreen
      .createDocument({
        url: "offscreen/offscreen.html",
        reasons: ["BLOBS"],
        justification: "Blob-URL für einen Download erzeugen",
      })
      .finally(() => {
        creating = null;
      });
  }
  await creating;
}

export async function closeOffscreen() {
  try {
    if (await hasOffscreen()) await chrome.offscreen.closeDocument();
  } catch (error) {
    /* schon geschlossen */
  }
}

/** Schickt Base64 an das Offscreen-Dokument und bekommt eine Blob-URL. */
export async function makeBlobUrl(base64, mime) {
  await ensureOffscreen();
  let lastError = null;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      const result = await withTimeout(
        chrome.runtime.sendMessage({ type: "make-blob", base64, mime }),
        10000,
        "Offscreen-Dokument antwortet nicht",
      );
      if (result?.ok && result.blobUrl) return result;
      lastError = new Error(result?.error || "Offscreen-Fehler");
      break;
    } catch (error) {
      lastError = error;
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
  }
  throw lastError || new Error("Offscreen-Dokument nicht erreichbar");
}

export async function revokeBlobUrl(blobUrl) {
  if (!blobUrl || !blobUrl.startsWith("blob:")) return;
  try {
    await chrome.runtime.sendMessage({ type: "revoke-blob", url: blobUrl });
  } catch (error) {
    /* Offscreen schon zu */
  }
}
