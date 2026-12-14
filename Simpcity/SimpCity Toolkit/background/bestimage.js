// =============================================================================
// Bestauflösung im Service Worker
// =============================================================================
// Reihenfolge:
//   1. goonbox-Bildseite  -> offizielle JSON-API (original_url, Maße, Größe)
//   2. direkter Bild-Link -> Range-Request, Maße aus den Kopfbytes
// Fremde Quellseiten werden bewusst nicht ausgewertet: Ihr og:image ist oft nur
// ein Logo und würde das angeklickte Bild verdrängen. Ohne Treffer bleibt es bei
// der angezeigten URL (Thumbnail).
// =============================================================================

import {
  goonboxImageCandidates,
  imageDimensionsFromBytes,
  isGoonboxImagePage,
  isImageUrl,
  isSafeRemoteUrl,
  parseGoonboxImage,
  unwrapRedirectUrl,
} from "../shared/original.js";
import { installSessionRule, removeSessionRule } from "./headers.js";
import { getSettings } from "./settings.js";

const CACHE_TTL = 10 * 60 * 1000;
const FAIL_TTL = 60 * 1000;
const MAX_CACHE = 200;
const FETCH_TIMEOUT = 8000;

const cache = new Map(); // source|image -> { value, ts }

function trimCache() {
  while (cache.size > MAX_CACHE) {
    const oldest = cache.keys().next().value;
    cache.delete(oldest);
  }
}

function withTimeout(promise, ms, message) {
  let timer;
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(() => reject(new Error(message)), ms);
    timer?.unref?.();
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

async function fetchWithTimeout(url, options = {}) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), FETCH_TIMEOUT);
  timer?.unref?.();
  try {
    return await fetch(url, { ...options, signal: controller.signal });
  } finally {
    clearTimeout(timer);
  }
}

async function fetchJson(url) {
  if (!isSafeRemoteUrl(url)) return null;
  try {
    const response = await fetchWithTimeout(url, {
      headers: { Accept: "application/json" },
      credentials: "include",
      cache: "no-store",
      redirect: "follow",
    });
    if (!response.ok) return null;
    if (!isSafeRemoteUrl(response.url || url)) return null;
    const type = (response.headers.get("content-type") || "").toLowerCase();
    if (type && !type.includes("json")) return null;
    return await withTimeout(response.json(), 4000, "JSON-Antwort zu langsam");
  } catch (error) {
    return null;
  }
}

async function resolveGoonbox(sourceUrl) {
  for (const apiUrl of goonboxImageCandidates(sourceUrl)) {
    const payload = await fetchJson(apiUrl);
    const parsed = parseGoonboxImage(payload);
    if (parsed) return { ...parsed, via: "goonbox" };
  }
  return null;
}

function imageType(type, url) {
  if (type.startsWith("image/")) return true;
  if (!type) return isImageUrl(url);
  if (type === "application/octet-stream" || type === "binary/octet-stream") {
    return isImageUrl(url);
  }
  return false;
}

async function readPrefix(response, maxBytes) {
  const reader = response.body?.getReader?.();
  if (!reader) {
    try {
      const buffer = await response.arrayBuffer();
      return new Uint8Array(buffer).subarray(0, maxBytes);
    } catch (error) {
      return new Uint8Array();
    }
  }
  const chunks = [];
  let total = 0;
  try {
    while (total < maxBytes) {
      const { done, value } = await reader.read();
      if (done) break;
      if (!value?.byteLength) continue;
      const take = value.subarray(0, Math.min(value.byteLength, maxBytes - total));
      chunks.push(take);
      total += take.byteLength;
      if (take.byteLength < value.byteLength) break;
    }
  } catch (error) {
    /* abgebrochene Verbindung – mit dem gelesenen Teil weiterarbeiten */
  }
  try {
    await reader.cancel();
  } catch (error) {
    /* Body war schon zu */
  }
  const merged = new Uint8Array(total);
  let offset = 0;
  for (const chunk of chunks) {
    merged.set(chunk, offset);
    offset += chunk.byteLength;
  }
  return merged;
}

/**
 * Prüft einen direkten Bild-Link mit einem 64-KB-Range-Request: Typ,
 * Gesamtgröße und (für JPEG/PNG/GIF/WebP) die Auflösung. So kann die Auswahl
 * nach Fläche statt nur nach Dateigröße entscheiden.
 */
async function probeImage(url, referer = "") {
  if (!isSafeRemoteUrl(url)) return null;
  let ruleId = null;
  try {
    if (referer) {
      try {
        ruleId = await installSessionRule({
          url,
          plan: { set: [{ name: "Referer", value: referer, op: "set" }], remove: [] },
          attachment: false,
          resourceTypes: ["xmlhttprequest", "other"],
        });
      } catch (error) {
        ruleId = null;
      }
    }

    const response = await fetchWithTimeout(url, {
      method: "GET",
      headers: { Accept: "image/*,*/*;q=0.8", Range: "bytes=0-65535" },
      credentials: "include",
      cache: "no-store",
    }).catch(() => null);
    if (!response?.ok) return null;
    if (!isSafeRemoteUrl(response.url || url)) return null;
    const type = (response.headers.get("content-type") || "").toLowerCase();
    if (!imageType(type, url)) {
      try {
        await response.body?.cancel();
      } catch (error) {
        /* Body war schon zu */
      }
      return null;
    }

    const range = response.headers.get("content-range") || "";
    const rangeTotal = Number((range.match(/\/(\d+)\s*$/) || [])[1]) || 0;
    let size = rangeTotal || (response.status === 200 ? Number(response.headers.get("content-length")) || 0 : 0);
    const prefix = await withTimeout(readPrefix(response, 65536), 5000, "Bildanfang zu langsam").catch(
      () => new Uint8Array(),
    );
    const dims = imageDimensionsFromBytes(prefix) || { width: 0, height: 0 };
    if (!size) {
      const head = await fetchWithTimeout(url, {
        method: "HEAD",
        headers: { Accept: "image/*,*/*;q=0.8" },
        credentials: "include",
        cache: "no-store",
      }).catch(() => null);
      if (head?.ok) size = Number(head.headers.get("content-length")) || 0;
    }
    return { size, type, width: dims.width || 0, height: dims.height || 0 };
  } catch (error) {
    return null;
  } finally {
    if (ruleId !== null) await removeSessionRule(ruleId);
  }
}

/**
 * Liefert `{ url, width?, height?, size?, mime?, filename?, via?, upgraded }`.
 * `url` ist immer eine http(s)-URL; ohne Treffer die übergebene.
 */
export async function resolveBestImage({ url = "", sourceUrl = "", pageUrl = "", settings } = {}) {
  const imageUrl = String(url || "");
  if (!/^https?:/i.test(imageUrl)) return { url: imageUrl, upgraded: false };
  const source = unwrapRedirectUrl(String(sourceUrl || ""));
  if (!source || source === imageUrl) return { url: imageUrl, upgraded: false };

  const cfg = settings || (await getSettings());
  const download = cfg?.download || {};
  if (!download.bestQuality) return { url: imageUrl, upgraded: false };

  const key = `${source}|${imageUrl}|${download.resolveSource !== false ? 1 : 0}`;
  const hit = cache.get(key);
  if (hit && Date.now() - hit.ts < (hit.value.upgraded ? CACHE_TTL : FAIL_TTL)) {
    return hit.value;
  }

  let found = null;
  try {
    if (isGoonboxImagePage(source)) {
      if (download.resolveSource !== false) found = await resolveGoonbox(source);
    } else if (isImageUrl(source)) {
      // Direkte Bild-Links werden immer geprüft; die Option „goonbox-API“
      // darf sie nicht blockieren.
      const probe = await probeImage(source, pageUrl);
      if (probe) found = { url: source, ...probe, via: "link" };
    }
  } catch (error) {
    console.warn("[Toolkit] Original-Suche fehlgeschlagen:", error?.message || error);
  }

  const value = found?.url
    ? { ...found, upgraded: found.url !== imageUrl }
    : { url: imageUrl, upgraded: false };
  cache.set(key, { value, ts: Date.now() });
  trimCache();
  return value;
}

export function clearBestImageCache() {
  cache.clear();
}
