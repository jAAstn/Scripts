# SimpCity Toolkit (Chrome MV3)

Eine Erweiterung statt Image-Tools-Userscript + separatem File Sorter:

- **Hover-Infos** zu Bildern **und Datei-Links** (Maße, Typ, Größe)
- **1-Klick-Download** über die **echte Datei-URL** – kein `blob:` im Normalfall
- **Höchste Auflösung**: erkennt Thumbnails und lädt das Original (goonbox-API,
  direkte Bild-Links, `srcset`/`data-*`, URL-Varianten)
- **Website- und Element-Regeln** (Muster, CSS-Selektoren, Mindestmaße)
- **Ordner-Regeln**: Downloads bestimmter Domains landen in eigenen Ordnern
- **Header-Regeln**: Referer (Seite/fest/entfernt) und eigene Request-Header per DNR

Die Forum-Skripte (Gallery, Thumbnails, PopupGuard, Re-Redirect, QOL++) bleiben
Userscripte. Diese Erweiterung deckt nur die fünf genannten Bereiche ab.

## Installieren

1. `chrome://extensions` öffnen, Entwicklermodus einschalten.
2. „Entpackte Erweiterung laden“ → Ordner `SimpCity Toolkit` wählen.
3. Optional: alten **File Sorter deaktivieren** und das **Image-Tools-Userscript
   ausschalten** – zwei `onDeterminingFilename`-Listener konkurrieren, der
   zuletzt installierte gewinnt.
4. Einstellungen öffnen (Popup → „Einstellungen öffnen“). Die SimpCity-Regeln
   sind vorkonfiguriert; „SimpCity-Regeln ergänzen“ stellt sie wieder her.

## Höchste Auflösung (Original statt Thumbnail)

Auf SimpCity zeigen die Beiträge oft nur `https://simp6…/panda/th/<uuid>.jpg`.
Die Datei dahinter hat einen anderen Namen und ein Token; aus der Thumbnail-URL
allein ist sie nicht ableitbar. Deshalb geht die Erweiterung beim Hover/Klick so vor:

1. **goonbox-API** (wenn das Bild in einem `goonbox.cr/img/…`-Link steckt):
   `GET https://goonbox.cr/api/images/<id>` liefert `original_url`, `width`,
   `height`, `size_bytes` und `mime`. Das ist die echte Datei, nicht das Thumbnail.
   SimpCity-Redirect-Links (`/redirect/?to=<base64>`) werden vorher entpackt.
2. **Direkter Bild-Link** am `<a>`-Element: per 64-KB-Range-Request geprüft,
   inklusive Maßen aus den Kopfbytes (JPEG/PNG/GIF/WebP).
3. **Lokale Kandidaten**: `srcset`, `data-full`/`data-original`/… und bekannte
   Thumbnail-Muster (`/th/`, `.md.`, `-300x300`, `?name=small`, …).

Fremde Artikel-/Post-Seiten werden bewusst **nicht** ausgewertet: Ihr
`og:image` ist oft nur ein Logo und würde das angeklickte Bild verdrängen.

Ohne Treffer bleibt der Download bei der angezeigten URL. Der Tooltip zeigt bei
Treffer die Originalmaße/Größe und den Zusatz **Original**. Die Suche ist auf
öffentliche http(s)-Hosts beschränkt (kein localhost/privates Netz).

## Download-Wege

Chrome lehnt `Referer` in `downloads.download({headers})` ab
(`referer` steht in `kForbiddenHeaderFields`, geprüft über `IsSafeHeader`).
Deshalb gibt es drei Wege; die Auswahl passiert automatisch:

| Weg | Wann | Was passiert |
|---|---|---|
| **API** (Standard) | kein gesperrter Header nötig | `downloads.download({url})` mit der echten URL; Ordner/Name über den eigenen Listener |
| **Seite** | Referer o. ä. nötig | Verstecktes iframe lädt die echte URL; eine DNR-Session-Regel setzt Request-Header **und** `Content-Disposition: attachment`. Kein `blob:` |
| **Blob** | nur wenn ausdrücklich gewählt | SW-`fetch` → Base64 → Offscreen → Blob-URL. Braucht die optionale `offscreen`-Berechtigung |

Der Seiten-Weg bestätigt den **Endzustand**: Der Service Worker wartet nach
`downloads.onCreated` auf `complete` (max. 15 s). `complete` zeigt den Erfolg,
`interrupted` einen Fehler mit Anchor-Fallback; läuft der Download nach 15 s
noch, meldet die Seite „Download gestartet“ und löst keinen zweiten Klick aus.
Das versteckte iframe bleibt in diesem Fall bis zum `pagehide` stehen, damit
ein großer Download nicht durch frühes Entfernen abgebrochen wird.

## Einstellungen

- **Allgemein** – Master-Schalter, Download-Weg (`auto`/`api`/`page`/`blob`),
  **Höchste Auflösung versuchen**, **goonbox-API nach Original fragen**,
  Konfliktverhalten, Blob-Limit, Datei-Endungen (für die Datei-Link-Erkennung),
  Tooltip-Breite/-Höhe, Schrift, Deckkraft, Position, Größe/Typ anzeigen.
- **Websites** – Muster (`simpcity.cr`, `*.reddit.com`, URL-Globs, `regex:…`),
  Hover/1-Klick, Thumbnails ignorieren, Mindestbreite/-höhe für Hover,
  Mindesthöhe für den Klick, CSS-Allow-/Blocklist, Datei-Links.
  Die Regel `default` (`*`) gilt überall sonst; dort ist der Klick-Download
  absichtlich aus, damit nicht jeder Bild-Klick eine Lightbox ersetzt.
- **Ordner** – Muster + Zielordner, optional Unterordner je Endung
  (`.jpg = Bilder`), Konflikt und „überspringen“.
- **Header** – Muster, Referer-Modus (unverändert / Seite / fest / entfernen),
  eigene Header (`Name: Wert`, `-Name`, `Name: +=Wert`), Ressourcentypen.
  Chromes Verbotsliste wird in der UI genannt; DNR-Fehler erscheinen beim
  Speichern.

## Import

- **Export dieser Erweiterung** (JSON mit `version` und `sites`) wird vollständig
  übernommen.
- Der mitgelieferte **`image-tools-domains.json`** ist aus der alten
  Image-Tools-Domain-Konfiguration portiert (Vulc34, Bunkr, Instagram, Filestar,
  SimpCity, Reddit, Mallhaven, Panchive, Twimg, Cum.st, Thirstythics,
  Steam-Usercontent, Standard). Er enthält zusätzlich die SimpCity-Ordner- und
  Referer-Regel sowie `bestQuality`/`resolveSource` aktiv.
- **Alte Image-Tools-Config** (`{ "simpcity": { hover, download, width, height,
  minDownloadHeight, ignoreThumbnails }, … }`) wird erkannt und gemappt:
  `width/height` → `minWidth/minHeight`, `ignoreThumbnails` → `ignoreThumbs`,
  Host-Kürzel wie `simpcity` → `*simpcity*`, `default` → Standard-Regel.
  Ein `nn`-Array (File-Sorter-Mapping) ergänzt die Typ-Zuordnung der
  SimpCity-Ordner-Regel: genau diese Endungen landen in `SimpCity/nn`.
- Jedes andere JSON wird **abgelehnt**, statt still die Defaults zu schreiben.

## Manuelle Checkliste (SimpCity / simp6)

Nach dem Laden in `chrome://extensions` und einem SimpCity-Thread:

1. Hover auf ein großes Bild → Maße, Typ, Größe (Größe darf auf dem CDN leer
   bleiben, wenn der Referer nicht greift).
2. Hover auf ein SimpCity-Bild mit `goonbox.cr/img/…`-Link → **Original**-Maße
   (z. B. `3840×5120 · JPG · 2.3 MB · Original`) statt Thumbnail-Maßen.
3. Klick auf ein Bild → Download-Detailseite zeigt die **echte URL**
   (`https://simp6…`, niemals `blob:`), Datei liegt unter
   `SimpCity/Bilder/…`, kein `.json`. Bei goonbox muss die URL den Token `?s=…`
   enthalten und deutlich größer als das Thumbnail sein.
4. Header-Regel deaktivieren → Datei landet im Standardordner.
5. Zwei Klicks auf dasselbe Bild → zwei Downloads, keiner verliert den Referer.
6. Popup: Master aus → Hover/Klick auf der offenen Seite sofort aus; wieder an
   → sofort wieder da (ohne Reload).
7. Browser neu starten → keine Session-Regeln mehr, Dauerregeln bleiben.
8. `CDN Referer Test` → Test 8 muss grün sein; sonst ist der Seiten-Weg für
   diesen Host nicht bestätigt.

## Wie es funktioniert

- `background/downloads.js` ist der **einzige** Namensgeber
  (`onDeterminingFilename`): erst wartende Blob-/Seiten-Downloads, sonst
  normale Downloads nach Host/Endung.
- `background/headers.js` baut die DNR-Dauerregeln bei jeder Änderung neu und
  verwaltet Session-Regeln (ID-Bereich 900000+) für einzelne Downloads.
- `background/bestimage.js` löst Thumbnails auf: goonbox-API und direkte
  Bild-Links, jeweils mit HTTP-Prüfung, Bildmaßen und Cache.
- `shared/original.js` enthält die reine Logik dafür (Redirects, goonbox-Antwort,
  Bildmaße, SSRF-Schutz) und läuft in Node-Tests.
- `background/media.js` probt Größen per `HEAD`, fällt auf
  `Range: bytes=0-1` zurück und holt Bytes nur für den Blob-Notfall.
- Das Content-Script entscheidet nichts über Sites – es fragt den Service
  Worker (`site-config`), damit Matching und Einstellungen nur einmal existieren.

## Echter Browser-Test (E2E)

`scripts/e2e-download.mjs` beweist den kompletten Klickpfad mit einem echten
Chromium, nicht mit einem Mock:

1. startet Chromium mit der entpackten Erweiterung (`--load-extension`),
2. importiert `image-tools-domains.json` und setzt den Download-Weg hart auf
   `page`,
3. liefert eine Thread-Seite unter der echten Origin
   `https://simpcity.cr/threads/e2e-test.1/` aus (lokaler HTTPS-Server auf
   127.0.0.1:443 plus `--host-resolver-rules`),
4. klickt das echte SimpCity-Thumbnail per CDP-Maus, dessen Anchor auf den
   echten `goonbox.cr/img/...`-Link zeigt,
5. prüft das `chrome.downloads`-Item und die gespeicherte Datei.

Goonbox-API und CDN-Original sind echt. Die Thread-Seite ist ein Fixture, weil
echte SimpCity-Threads ohne Login 403 liefern; der Test beweist den
Extension-Klick-/Downloadpfad, nicht die Forum-Session.

Voraussetzungen (Windows): Chromium/Chrome-for-Testing, `openssl` im PATH und
freier lokaler Port 443. Chrome Stable 156 ignoriert `--load-extension`; der
Test braucht ein Chromium/Chrome-for-Testing (hier Chromium 161).

```bash
cd "SimpCity Toolkit"
npx --yes @puppeteer/browsers install chromium@latest --path "$TEMP/sct-browsers"
# Pfad aus der Ausgabe einsetzen:
SCT_CHROMIUM="$TEMP/sct-browsers/chromium/<build>/chrome-win/chrome.exe" npm run e2e
```

Der Lauf schreibt `scripts/e2e-download.log` und
`scripts/e2e-download.result.json`. `SCT_KEEP=1` behält Profil, TLS-Zertifikat
und Downloadordner zur Fehlersuche. Der Downloadpfad wird im Test per CDP auf
einen temporären Ordner gesetzt; der Lauf legt die Datei dort unter
`SimpCity/Bilder/` ab und prüft den **API-Dateinamen** sowie die Bytes.

Belegter Lauf vom 2026-12-03 (Chromium 161.0.8200.0, Erweiterungs-ID
`gkhbhmikcgodlfcgfhgegnkjpndcpdmm`):

```text
PASS goonbox API 3840x5120, 2457619 bytes, e05f6a09-128e-4bbc-89b8-d765d2439382.jpg
ORIGINAL without referer 403, with SimpCity referer 200 (2457619 bytes)
PASS click point 64,151.671875 on #sct-e2e-img
DOWNLOAD complete https://simp6.cuckcapital.cr/panda/e05f6a09-128e-4bbc-89b8-d765d2439382.jpg?s=sda1L0oWPe-zogI8k_EPGUDkwFiA9vwQ8joT0vHSbQg
DOWNLOAD referrer=https://simpcity.cr/threads/e2e-test.1/ filename=...\SimpCity\Bilder\e05f6a09-128e-4bbc-89b8-d765d2439382.jpg bytes=2457619
PASS page stayed open at https://simpcity.cr/threads/e2e-test.1/
FILE e05f6a09-128e-4bbc-89b8-d765d2439382.jpg 2457619 bytes 3840x5120
PASS E2E: echter Original-Download, richtiger Referer, API-Name, API-Größe, Thread offen.
```

Der `referrer` des Download-Items ist die SimpCity-Seite
(`https://simpcity.cr/threads/e2e-test.1/`); die Seite blieb auf dem Thread.
Der Fixture setzt dafür bewusst `<meta name="referrer" content="unsafe-url">`.
Echte SimpCity-Seiten können je nach Referrer-Policy im Download-Item nur die
Origin (`https://simpcity.cr/`) melden; auch das ist die SimpCity-Seite. Ohne
Referer liefert das Original 403, mit Referer 200 und exakt 2.457.619 Bytes –
die gespeicherte Datei ist also nicht das 18-KB-Thumbnail.

## Grenzen

- Der Seiten-Weg kann an Chromes iframe-Download-Heuristik scheitern; dann
  greift der Anchor-Fallback. Der Spike dafür ist `CDN Referer Test` → Test 8.
  Der echte Chromium-Lauf oben bestätigt den Seiten-Weg für den getesteten Host.
- `downloads.download` sendet keine Referer; deshalb ist der Seiten-Weg für
  Referer-Hosts Pflicht (gemessen am 2026-12-03).
- Große Dateien sind im Seiten-Weg unkritisch (Chrome streamt), im Blob-Weg
  durch `maxBlobMB` begrenzt.
- Die goonbox-API ist der zuverlässigste Weg; andere Hosts liefern nur, was
  `srcset`/`data-*` oder ein direkter Bild-Link hergeben. Fremde Quellseiten
  werden nicht ausgewertet – dann bleibt es beim Thumbnail.
- Der Original-Dateiname kann vom Thumbnail-Namen abweichen (bei goonbox ist er
  sogar eine andere UUID); das ist beabsichtigt.
- `Host`, `Content-Length`, `Connection` lassen sich nicht zuverlässig setzen.
- `<all_urls>` erzeugt eine breite Install-Warnung – für ein privates
  Unpacked-Tool bewusst.

## Entwicklung

```bash
cd "SimpCity Toolkit"
npm test          # node --test, reine Logik in shared/rules.js + shared/original.js
```

Kein Build, kein Bundler: Die Dateien werden so geladen, wie sie im Ordner
liegen. `node --check` prüft alle Skripte.
