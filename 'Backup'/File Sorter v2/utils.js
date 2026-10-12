// =============================================================================
// Intelligenter Download Manager – Pure Utility Functions
// =============================================================================
// Diese Datei enthält ausschließlich reine Funktionen ohne Chrome-API-
// Abhängigkeiten. Dadurch kann die Logik in Vitest isoliert getestet werden,
// ohne den Service Worker mocken zu müssen.
// =============================================================================

/**
 * Wandelt eine User-Eingabe (Glob) in eine echte Regex um.
 * Verhalten:
 *  - `reddit.com` (1 Dot = Apex) matcht `reddit.com`, `www.reddit.com`,
 *    `old.reddit.com` – ein optionaler Subdomain-Präfix wird akzeptiert.
 *  - `*.reddit.com` (explizit Subdomain-Pattern) bleibt exakt: matcht Hosts
 *    die mit einer beliebigen Subdomain auf `.reddit.com` enden.
 *  - `i.redd.it` (2+ Dots = tieferer Host) wird exakt gematcht, da eine
 *    Subdomain-Erweiterung hier zu Fehltreffern führen würde
 *    (z. B. dürfte `www.i.redd.it` nicht matchen).
 *  - `*` ersetzt beliebig viele Zeichen, `[` `]` werden sauber escaped.
 * @param {string} pattern
 * @returns {RegExp}
 */
export function globToRegex(pattern) {
  // 1. Regex-Sonderzeichen escapen. `*` wird bewusst nicht escaped, da es
  //    im nächsten Schritt zur Wildcard wird. `[` und `]` werden mit-escaped,
  //    damit z. B. der Input `[` die RegExp-Engine nicht aus dem Tritt bringt.
  const escapedCore = pattern
    .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
    .replace(/\*/g, ".*");

  // 2. Subdomain-Heuristik: Nur Apex-Patterns (genau 1 Punkt, kein "*-Prefix")
  //    bekommen einen optionalen Subdomain-Präflex. So passt "reddit.com"
  //    sowohl auf die Apex als auch auf Subdomains, "i.redd.it" aber nur
  //    auf sich selbst.
  const dotCount = (pattern.match(/\./g) || []).length;
  const isApex = dotCount === 1 && !pattern.startsWith("*.");
  const anchored = isApex
    ? `^([^.]+\\.)?${escapedCore}$`
    : `^${escapedCore}$`;

  return new RegExp(anchored, "i");
}

/**
 * Invertiert die Gruppen-Struktur aus mapping.json zu einer flachen
 * Lookup-Map: ".jpg" → "Bilder". Robust gegen kaputte Eingaben.
 * @param {Object<string,string[]>} folderToExts
 * @returns {Object<string,string>}
 * @remarks
 * Entries ohne führenden `.` (z. B. `"jpg"` statt `".jpg"`) werden ignoriert,
 * da `determineFolder` beim Lookup immer einen Punkt voranstellt. Nicht-Array-
 * Werte, `null`/`undefined` und Nicht-String-Einträge werden ebenfalls
 * gefiltert. Bei doppelten Extensions gewinnt das zuletzt gesehene Mapping.
 */
export function flattenFolderMapping(folderToExts) {
  const lookup = {};
  if (!folderToExts || typeof folderToExts !== "object") return lookup;

  for (const [folder, extensions] of Object.entries(folderToExts)) {
    if (!Array.isArray(extensions)) continue;
    for (const ext of extensions) {
      if (typeof ext !== "string" || !ext.startsWith(".")) continue;
      lookup[ext.toLowerCase()] = folder;
    }
  }
  return lookup;
}

/**
 * Entfernt Pfadkomponenten und Edge-Cases aus einem Chrome-Dateinamen.
 * Chrome gibt manchmal den vollen Systems-Pfad zurück, daher normalisieren wir.
 * @param {string} raw
 * @returns {string} bereinigter Base-Name oder leerer String
 */
export function sanitizeFilename(raw) {
  if (typeof raw !== "string") return "";
  const base = raw.replace(/\\/g, "/").split("/").pop();
  if (!base || base === "." || base === "..") return "";
  return base;
}

/**
 * Prüft ob eine Dateiendung eine Grafik-Datei ist (basiert auf
 * gängigen Browser-unterstützten Formaten).
 * @param {string} filename
 * @returns {boolean}
 */
export function isImageFile(filename) {
  if (!filename || typeof filename !== "string") return false;
  const ext = "." + filename.split(".").pop().toLowerCase();
  return [".jpg", ".jpeg", ".png", ".webp", ".gif", ".bmp", ".svg"].includes(ext);
}

/**
 * Ermittelt die Höhe eines Bildes von einer URL.
 * Nutzt `mode: "no-cors"` um CORS-Restriktionen aus dem Service Worker
 * zu umgehen. Die Response ist dann "opaque" (kein Body lesbar), aber wir
 * erstellen trotzdem einen Blob-URL, den das Image-Element laden kann, um
 * die nativen Dimensionen auszulesen.
 * @param {string} url - Die URL des Bildes
 * @returns {Promise<number|null>} Höhe in Pixeln oder null bei Fehler
 */
export async function getImageHeight(url) {
  try {
    // no-cors: verhindert CORS-Blockade aus dem Service Worker.
    const response = await fetch(url, { mode: "no-cors" });
    const blob = await response.blob();

    // createImageBitmap funktioniert im Service Worker (kein DOM/URL nötig)
    const bitmap = await createImageBitmap(blob);
    const height = bitmap.height;
    bitmap.close();
    return height || null;
  } catch {
    return null;
  }
}
