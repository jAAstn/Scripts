# SimpCity Toolkit – Abgleich mit dem genehmigten Plan

Stand: 3. Dezember 2026. Nichts committet, gepusht oder veröffentlicht.
Die bestehenden Ordner außerhalb von `SimpCity Toolkit/` (insbesondere
`.Test/CDN Referer Test`) wurden in dieser Arbeit nicht verändert.

## Ergebnis

| Planpunkt | Umsetzung | Beleg |
| --- | --- | --- |
| Download über die echte URL, kein Blob als Standard | `background/downloads.js` wählt API, Seite oder Blob; `download.mode` ist standardmäßig `auto` und wählt ohne Seiten-Header den API-Weg mit echter URL. Blob ist nur bei ausdrücklicher Wahl aktiv. | `tests/download-modes.test.js`; `npm run e2e` (unten) |
| `auto`-Weiche: Referer ⇒ Seite, sonst API | `chooseMode` in `shared/rules.js` prüft `needsPageMode(plan)`; ein `Referer` in `plan.set` (aus `referer.mode = page` oder `fixed`) ist für die API verboten und erzwingt den Seiten-Weg. `handleDownload` ruft dann `startPageDownload` statt `downloads.download`. Explizite Modi bleiben: `api` bleibt API (mit Hinweis), `page` bleibt Seite, `blob` bleibt Blob. | `tests/download-modes.test.js` „auto wählt bei Referer-Regel …“ (page + fixed, danach ohne Regel API); `tests/rules.test.js` „chooseMode …“ |
| API-Weg | `startApiDownload` nutzt `chrome.downloads.download({url})` mit der echten URL und nur DNR-erlaubten Headern. | `tests/download-modes.test.js` „API-Weg …“; `tests/rules.test.js` Verbotsliste/`headersForApi` |
| Seiten-Weg inkl. DNR-Session-Regel | `startPageDownload` → `installSessionRule`; `buildSessionRule` setzt `Referer` als Request-Header und `Content-Disposition: attachment` als Response-Header für genau eine URL. Der Content-Script-Klick/Anchor löst den Download aus. | `tests/rules.test.js` „Session-Regel …“; `tests/pending-restart.test.js`; `npm run e2e` |
| Seite bleibt offen | Der Seiten-Weg nutzt Anchor/iframe statt Navigation; der E2E prüft die Thread-URL nach dem Download. | `npm run e2e`: „PASS page stayed open …“ |
| Blob-Notfall nur explizit | `chooseMode` liefert `blob` nur bei `mode === 'blob'`; `auto` fällt nie dorthin. `startBlobDownload` holt Bytes im Service Worker, erzeugt die Blob-URL offscreen und räumt die Session-Regel wieder ab. | `tests/download-modes.test.js` „auto …“ (auto ohne Blob, `offscreenCalls === 0`) und „Blob-Weg …“ (`offscreenCalls > 0`); `tests/rules.test.js` „chooseMode …“ |
| `offscreen` nur für Blob | `manifest.json` hat `offscreen` ausschließlich in `optional_permissions`, nicht in `permissions`; `options/options.js` fragt es nur im `mode === 'blob'`-Zweig an; `media.ensureOffscreen` prüft `chrome.offscreen`. | `tests/manifest-ui.test.js`; `tests/download-modes.test.js` |
| Hover für Bilder | `content/content.js` erkennt `<img>`, `<picture>`, `background-image`; Maße aus `naturalWidth/Height`, Typ/Größe aus URL bzw. Größen-Probe. | `tests/content-hover.test.js`; `tests/original.test.js` (Bild-Erkennung) |
| Hover für Datei-Links | `fileLinks`/Datei-Endungen; Tooltip zeigt Dateinamen und Typ. | `tests/content-hover.test.js` „Hover erkennt Datei-Links …“ |
| Hover blendet bei zu kleinem/ignoriertem Folgeziel aus | `showFor` ruft `hideOverlay`, wenn `describe()` `null` liefert. | `tests/content-hover.test.js` |
| 1-Klick ohne Blockade der Seite | Capture-Click ruft `preventDefault()`, aber kein `stopPropagation()` mehr; Seiten-Listener erhalten den Klick. | `tests/content-click.test.js` |
| Größen-Probe | `probeSize`: HEAD, Fallback `Range: bytes=0-1`, Host-Cache; Header-Regel wird nur für den Probe-Request als Session-Regel installiert. | `tests/download-modes.test.js` „Größen-Probe …“ |
| Ordner-Zuordnung | `planTarget` nimmt die Quell-URL-Regel, sonst die Seiten-URL als Fallback; `byType`/`typeMap`, sichere Pfade; `skipExisting`/`skipIfExists`. | `tests/download-modes.test.js`; `tests/rules.test.js` „Ordnerpfad …“ |
| Preset | `image-tools-domains.json` mit 17 Regeln; `addPreset` ergänzt SimpCity-Regeln. | `tests/preset.test.js` (17 Regeln, SimpCity-Maße, URL-Vorrang) |
| Migration der alten Image-Tools-Config | `settingsFromLegacyConfig`/`legacyPattern` in `shared/rules.js`; `options/options.js` importiert die Migration. | `tests/legacy.test.js` (inkl. `nn`-Mapping, Host-Kürzel, Regex, URL) |
| Export/Import | Options exportiert das normalisierte JSON und importiert neues Format oder Legacy-Config. | `tests/legacy.test.js` „Export/Import-Roundtrip …“; `tests/manifest-ui.test.js` |
| Options-UI | Allgemein/Websites/Ordner/Header/Daten; alle Datenmodell-Felder, Preset, Reset, Export/Import. | `tests/manifest-ui.test.js` (IDs, Save/Load, Collect-Funktionen) |
| Popup-UI | Master-Schalter, Hover/Download-Flags für die aktive Seite, Options-Link. | `tests/manifest-ui.test.js`; `popup/popup.js` |
| Header/DNR-Dauerregeln | `headers.js` baut dynamische Regeln; `page`-Referer wird nicht als Dauerregel, sondern pro Download als Session-Regel gesetzt. | `tests/rules.test.js` |
| Spike Test 8 in der UI | `.Test/CDN Referer Test/test.html` hat den Button `#spike`; `spike.js` ist als Modul eingebunden, setzt per `chrome.runtime.sendMessage({type:'spike'})` die Session-Regel mit Referer + Content-Disposition, lädt die echte URL im versteckten iframe und liest das Download-Item aus. | UI-Lauf unten; `tests/rules.test.js` prüft dieselbe Regelform |

## Messungen

### Unit-/Integrationstests

```text
cd "SimpCity Toolkit" && npm test
ℹ tests 71
ℹ pass 71
ℹ fail 0
```

### Syntaxprüfung

```text
# SimpCity Toolkit/ und .Test/, jeweils ohne node_modules
find . ../.Test -path '*/node_modules' -prune -o -type f \( -name '*.js' -o -name '*.mjs' \) -print0 \
  | xargs -0 -n1 node --check
TOOLKIT_SYNTAX_FAILURES=0
TEST_DIR_SYNTAX_FAILURES=0
```

### Echter Browser-E2E (Seiten-Weg)

`npm run e2e` mit Chromium 161.0.8200.0:

```text
PASS preset imported: 17 sites, 1 header rules, mode=page
PASS goonbox API 3840x5120, 2457619 bytes, e05f6a09-...jpg
ORIGINAL without referer 403, with SimpCity referer 200 (2457619 bytes)
PASS page https://simpcity.cr/threads/e2e-test.1/
PASS click point ... on #sct-e2e-img
DOWNLOAD complete https://simp6.cuckcapital.cr/panda/e05f6a09-...jpg?s=...
DOWNLOAD referrer=https://simpcity.cr/threads/e2e-test.1/ filename=...\SimpCity\Bilder\e05f6a09-...jpg bytes=2457619
PASS page stayed open at https://simpcity.cr/threads/e2e-test.1/
FILE e05f6a09-...jpg 2457619 bytes 3840x5120 sha256=...
PASS E2E: echter Original-Download, richtiger Referer, API-Name, API-Größe, Thread offen.
```

Damit ist der Seiten-Weg mit echter URL, echtem Referer, korrektem Zielordner,
API-Namen und ohne Blob im echten Browser belegt.

### Spike Test 8

Der Test wurde mit einer temporären Kopie der unveränderten
`.Test/CDN Referer Test`-Erweiterung in Chromium 161 ausgeführt (Chrome lädt
Erweiterungen aus dem versteckten `.Test`-Pfad in dieser Umgebung nicht
zuverlässig). Ergebnis:

```text
✅ ECHTE URL – Seiten-Weg funktioniert
state:    complete
url:      https://simp6.cuckcapital.cr/panda/e05f6a09-...jpg?s=...
finalUrl: https://simp6.cuckcapital.cr/panda/e05f6a09-...jpg?s=...
referrer: –
filename: ...\downloads\spike-download.bin
benannt:  ja (Content-Disposition)
mime:     image/jpeg
bytes:    2457619
blob:     nein

TEST8_UI PASS
```

**Einordnung:** Test 8 wurde in dieser Abnahme erneut über die echte
Diagnose-UI gestartet (Button `#spike`, iframe, Session-Regel), nicht nur als
externes Skript. Er belegt echte URL, `Content-Disposition`-Benennung und
„kein Blob“; der unabhängige UI-Runner prüft zusätzlich `state: complete`,
`benannt: ja (Content-Disposition)`, `blob: nein` und die 2.457.619 Bytes.
Das Feld `referrer` des Download-Items ist leer, weil der Auslöser eine
`chrome-extension://`-Seite ist; der Referer-Header wird dort nicht als
Item-Referrer gemeldet. Die Referer-Anforderung ist stattdessen durch den
echten Seiten-E2E oben belegt (Fixture: ohne Referer 403, mit Referer 200;
Download-Item-Referrer = Thread-URL). `.Test` wurde dafür nicht geändert.

## Bekannte Grenzen

- `skipIfExists` prüft die Chrome-Download-Historie (`downloads.search`), nicht
  beliebige Dateien im Dateisystem. Die `downloads`-API bietet ohne
  Verzeichnisauswahl keinen allgemeinen Dateisystem-Zugriff.
- Test 8 ist ein manueller/extensionseitiger Spike; sein `referrer`-Item-Feld
  ist leer (siehe Einordnung). Der automatisierte Seiten-E2E ist der stärkere
  Referer-Beleg.
- Die Options-UI zeigt für Header-Regeln bewusst nur die im Plan genannten
  Ressourcentypen (`main_frame`, `sub_frame`, `image`, `media`,
  `xmlhttprequest`, `other`); weitere DNR-Typen sind nicht Teil des Plans.

## Nicht getan

Kein Commit, kein Push, kein PR, keine Veröffentlichung. `.Test` und andere
bestehende Ordner außerhalb von `SimpCity Toolkit/` blieben in dieser Arbeit
unverändert.
