// =============================================================================
// Original-/Bestauflösung – reine Logik (keine Chrome-APIs)
// =============================================================================
// SimpCity & Co. zeigen oft nur ein Thumbnail (`/panda/th/…`). Die eigentliche
// Datei steckt hinter einem goonbox-Link oder einer größeren Variante derselben
// URL. Diese Datei liest die goonbox-API, entpackt Redirects, erkennt Bild-URLs
// und liest Bildmaße aus den ersten Bytes. Das Verifizieren (HTTP) macht
// `background/bestimage.js`.
// =============================================================================

const IMAGE_EXTENSIONS = [
  "jpg", "jpeg", "png", "gif", "webp", "avif", "bmp", "svg", "jfif", "heic", "heif",
];

const GOONBOX_HOST = "goonbox.cr";
const GOONBOX_API = "https://goonbox.cr/api/images/";

function parseUrl(value, base) {
  try {
    return new URL(String(value || "").trim(), base || undefined);
  } catch (error) {
    return null;
  }
}

function extensionFromPath(pathname) {
  const leaf = String(pathname || "").split("/").pop() || "";
  const dot = leaf.lastIndexOf(".");
  if (dot <= 0 || dot === leaf.length - 1) return "";
  return leaf.slice(dot + 1).toLowerCase();
}

function isPrivateIpv4(host) {
  if (/^127\./.test(host) || /^10\./.test(host) || /^192\.168\./.test(host) || /^169\.254\./.test(host)) {
    return true;
  }
  if (host === "0.0.0.0") return true;
  const match = /^172\.(\d{1,3})\./.exec(host);
  return Boolean(match && Number(match[1]) >= 16 && Number(match[1]) <= 31);
}

/** `true`, wenn die URL öffentlich per http(s) erreichbar sein darf. */
export function isSafeRemoteUrl(value) {
  const parsed = parseUrl(value);
  if (!parsed || !/^https?:$/.test(parsed.protocol)) return false;
  if (parsed.username || parsed.password) return false;
  const rawHost = parsed.hostname.toLowerCase();
  const isIpv6 = rawHost.includes(":");
  const host = rawHost.replace(/^\[|\]$/g, "").replace(/\.+$/, "");
  if (!host) return false;
  if (host === "localhost" || host.endsWith(".localhost")) return false;
  if (isIpv6) {
    if (host === "::1" || host === "::" || host.startsWith("fe80:") || host.startsWith("fc") || host.startsWith("fd")) {
      return false;
    }
    if (host.startsWith("::ffff:")) return !isPrivateIpv4(host.slice(7));
    return true;
  }
  if (isPrivateIpv4(host)) return false;
  if (host.endsWith(".local") || host.endsWith(".internal")) return false;
  return true;
}

/** Erkennt Bild-URLs an Endung oder `?format=`. */
export function isImageUrl(value) {
  const parsed = parseUrl(value);
  if (!parsed || !/^https?:$/.test(parsed.protocol)) return false;
  const format = (parsed.searchParams.get("format") || "").toLowerCase();
  if (IMAGE_EXTENSIONS.includes(format)) return true;
  let leaf = parsed.pathname;
  try {
    leaf = decodeURIComponent(leaf);
  } catch (error) {
    /* kaputtes Encoding */
  }
  return IMAGE_EXTENSIONS.includes(extensionFromPath(leaf));
}

// --- SimpCity-Redirects ------------------------------------------------------

function decodeBase64Url(value) {
  const text = String(value || "").replace(/-/g, "+").replace(/_/g, "/");
  const padded = text + "=".repeat((4 - (text.length % 4)) % 4);
  try {
    if (typeof atob === "function") {
      const binary = atob(padded);
      if (typeof TextDecoder === "function") {
        const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
        return new TextDecoder().decode(bytes);
      }
      return binary;
    }
    if (typeof Buffer !== "undefined") {
      return Buffer.from(padded, "base64").toString("utf8");
    }
  } catch (error) {
    /* kein gültiges Base64 */
  }
  return "";
}

/**
 * SimpCity verpackt externe Links in `/redirect/?to=<base64>`. Gibt die
 * Ziel-URL zurück; ohne Redirect bleibt die URL unverändert.
 */
export function unwrapRedirectUrl(value) {
  const parsed = parseUrl(value);
  if (!parsed || !/^https?:$/.test(parsed.protocol)) return "";
  const path = parsed.pathname.replace(/\/+$/, "");
  if (!/\/redirect$/i.test(path)) return parsed.href;
  const to = parsed.searchParams.get("to");
  if (!to) return parsed.href;
  const decoded = decodeBase64Url(to);
  if (!/^https?:\/\//i.test(decoded)) return parsed.href;
  return decoded;
}

// --- goonbox ----------------------------------------------------------------

/** `encoded_id` einer goonbox-Bildseite (`/img/<id>`), sonst "". */
export function goonboxImageId(value) {
  const parsed = parseUrl(value);
  if (!parsed) return "";
  const host = parsed.hostname.toLowerCase().replace(/\.+$/, "");
  if (host !== GOONBOX_HOST && !host.endsWith(`.${GOONBOX_HOST}`)) return "";
  const parts = parsed.pathname.split("/").filter(Boolean);
  if (parts[0] !== "img" || !parts[1]) return "";
  try {
    return decodeURIComponent(parts[1]);
  } catch (error) {
    return parts[1];
  }
}

export function isGoonboxImagePage(value) {
  return Boolean(goonboxImageId(value));
}

/**
 * API-URLs für goonbox. Alte Links können `<id>.<slug>` enthalten; die API
 * leitet weiter, deshalb werden beide Varianten probiert.
 */
export function goonboxImageCandidates(value) {
  const id = goonboxImageId(value);
  if (!id) return [];
  const ids = [id];
  const first = id.split(".")[0];
  if (first && first !== id) ids.push(first);
  return [...new Set(ids)].map((entry) => `${GOONBOX_API}${encodeURIComponent(entry)}`);
}

/**
 * Liest die goonbox-API-Antwort (`{ image: { original_url, width, … } }`).
 * Gibt `null` zurück, wenn keine brauchbare Original-URL enthalten ist.
 */
export function parseGoonboxImage(payload) {
  const image = payload?.image && typeof payload.image === "object" ? payload.image : payload;
  if (!image || typeof image !== "object") return null;
  const url = String(image.original_url || image.originalUrl || image.original || "").trim();
  if (!url || !isSafeRemoteUrl(url)) return null;
  return {
    url,
    width: Math.max(0, Number(image.width) || 0),
    height: Math.max(0, Number(image.height) || 0),
    size: Math.max(0, Number(image.size_bytes ?? image.sizeBytes ?? image.size) || 0),
    mime: String(image.mime || image.content_type || "").trim(),
    filename: String(image.original_filename || image.originalFilename || "").trim(),
  };
}

// --- Maße aus den ersten Bild-Bytes -----------------------------------------
// Reicht für JPEG (SOF), PNG (IHDR), GIF und WebP; spart einen vollständigen
// Bilddownload, nur um die Auflösung zu vergleichen.

const JPEG_SOF = new Set([
  0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf,
]);

function u16be(bytes, offset) {
  return (bytes[offset] << 8) | bytes[offset + 1];
}

function u16le(bytes, offset) {
  return bytes[offset] | (bytes[offset + 1] << 8);
}

function u24le(bytes, offset) {
  return bytes[offset] | (bytes[offset + 1] << 8) | (bytes[offset + 2] << 16);
}

function u32be(bytes, offset) {
  return ((bytes[offset] << 24) | (bytes[offset + 1] << 16) | (bytes[offset + 2] << 8) | bytes[offset + 3]) >>> 0;
}

function u32le(bytes, offset) {
  return (bytes[offset] | (bytes[offset + 1] << 8) | (bytes[offset + 2] << 16) | (bytes[offset + 3] << 24)) >>> 0;
}

function jpegDimensions(bytes) {
  let offset = 2;
  while (offset + 9 < bytes.length) {
    if (bytes[offset] !== 0xff) {
      offset += 1;
      continue;
    }
    let marker = bytes[offset + 1];
    while (marker === 0xff) {
      offset += 1;
      marker = bytes[offset + 1];
    }
    if (marker === 0xd8 || marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) {
      offset += 2;
      continue;
    }
    if (marker === 0xd9 || marker === 0xda) return null;
    const length = u16be(bytes, offset + 2);
    if (length < 2) return null;
    if (JPEG_SOF.has(marker)) {
      return { height: u16be(bytes, offset + 5), width: u16be(bytes, offset + 7) };
    }
    offset += 2 + length;
  }
  return null;
}

function webpDimensions(bytes) {
  let offset = 12;
  while (offset + 8 <= bytes.length) {
    const fourcc = String.fromCharCode(bytes[offset], bytes[offset + 1], bytes[offset + 2], bytes[offset + 3]);
    const size = u32le(bytes, offset + 4);
    const data = offset + 8;
    if (fourcc === "VP8X" && data + 10 <= bytes.length) {
      return { width: 1 + u24le(bytes, data + 4), height: 1 + u24le(bytes, data + 7) };
    }
    if (
      fourcc === "VP8 " &&
      data + 10 <= bytes.length &&
      bytes[data + 3] === 0x9d &&
      bytes[data + 4] === 0x01 &&
      bytes[data + 5] === 0x2a
    ) {
      return {
        width: u16le(bytes, data + 6) & 0x3fff,
        height: u16le(bytes, data + 8) & 0x3fff,
      };
    }
    if (fourcc === "VP8L" && data + 5 <= bytes.length && bytes[data] === 0x2f) {
      const b0 = bytes[data + 1];
      const b1 = bytes[data + 2];
      const b2 = bytes[data + 3];
      const b3 = bytes[data + 4];
      return {
        width: 1 + (b0 | ((b1 & 0x3f) << 8)),
        height: 1 + ((b1 >> 6) | (b2 << 2) | ((b3 & 0x0f) << 10)),
      };
    }
    offset = data + size + (size % 2);
  }
  return null;
}

/** Breite/Höhe aus PNG/JPEG/GIF/WebP-Kopfbytes; `null` bei unbekanntem Format. */
export function imageDimensionsFromBytes(input) {
  const bytes = input instanceof Uint8Array ? input : new Uint8Array(input || []);
  if (bytes.length < 10) return null;
  let dims = null;
  if (bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47 && bytes.length >= 24) {
    dims = { width: u32be(bytes, 16), height: u32be(bytes, 20) };
  } else if (bytes[0] === 0x47 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes.length >= 10) {
    dims = { width: u16le(bytes, 6), height: u16le(bytes, 8) };
  } else if (bytes[0] === 0xff && bytes[1] === 0xd8) {
    dims = jpegDimensions(bytes);
  } else if (
    bytes[0] === 0x52 && bytes[1] === 0x49 && bytes[2] === 0x46 && bytes[3] === 0x46 &&
    bytes[8] === 0x57 && bytes[9] === 0x45 && bytes[10] === 0x42 && bytes[11] === 0x50
  ) {
    dims = webpDimensions(bytes);
  }
  return dims && dims.width > 0 && dims.height > 0 ? dims : null;
}
