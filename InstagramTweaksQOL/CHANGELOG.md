# Changelog

## FIX 1 v2.0 – React-Kompatibilitäts-Fix („Something went wrong“ beim Scrollen) [2026-08-27]

**Bugfix:** Beim Runterscrollen auf einem Profil und anschließendem Zurückscrollen zeigte Instagram „Something went wrong“ und in der Dev-Console erschien wiederholt `Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node` (aus `CometPlaceholder.react`).

**Ursache:** Instagrams UI ist React (Comet). `rebalanceGrid()` im Memory Saver hat React-verwaltete Grid-Zellen entfernt (`cell.remove()`), zwischen Reihen verschoben (`appendChild`, um 5 Spalten zu erzwingen) und leere Reihen gelöscht. Dadurch wich die echte DOM-Struktur von Reacts interner Knotenverwaltung ab – beim nächsten Reconciliation (Zurückscrollen) crashte React mit dem `removeChild`-Fehler. `overlay-removal.js` und `cleanupPosts()` entfernten ebenfalls React-verwaltete Knoten (gleiche Fehlerklasse).

**Geändert:**
- **`memory-saver.js` v6 – React-sicher:** Kein `remove()`/`appendChild` mehr. `rebalanceGrid` heißt jetzt `hideGridReels` und blendet Reel-Zellen nur noch per `display:none` aus (fällt aus dem Flex-Layout, Knoten bleibt React erhalten). Das Erzwingen von 5 Spalten (20 %-Breite + Zellen-Verschieben) ist entfernt. `cleanupPosts` blendet alte Feed-Artikel per `display:none` aus statt sie zu entfernen (img.src-Entleerung bleibt für den Speicher). `stripHeaderBlocks` ist komplett entfernt – das CSS am Modulanfang blendet Stories-/Reels-Strips ohnehin schon aus.
- **`overlay-removal.js` – React-sicher:** Leere Overlay-Divs werden per `display:none` ausgeblendet statt entfernt (optisch identisch, gleicher Rechtsklick-Effekt).
- **Versions-Konvention:** Bundle-`@version` 2.0 == `src/version.js` 2.0 (nach `npm run build` + einmal `npm run build -- --no-bump`).

**Hinweis:** Die alte `rebalanceGrid`-Logik (Reels entfernen + 5 Spalten erzwingen) ist bewusst weg – sie ist mit Reacts DOM-Verwaltung nicht vereinbar. Wer die Reel-Ausblendung im Grid nicht möchte, kann `hideGridReels` in `src/memory-saver.js` auskommentieren.

## v2.0 – Modularer Umbau (src/ + esbuild) [2026-08-27]

**Großer Umbau:** Das Script wurde von einer Einzeldatei (569 Zeilen, 12 IIFE-Sektionen) in ein `src/`-Modulprojekt mit esbuild-Build überführt – identische Struktur wie die Rule34-Projekte.

**Geändert:**
- **Modularisierung:** 11 Module in `src/` (selectors, reel-skip, navigation, rightclick-save, original-res, overlay-removal, like-next, memory-saver, double-tap, scroll-wall, init) + `src/version.js` als Versionsquelle.
- **Build-Pipeline:** `package.json`, `build.js` (esbuild, `--no-bump`/`--watch`/`--help`), `eslint.config.mjs` (ESLint 10 Flat Config, `eqeqeq: always`), `tools/smoke-test.js` (Bundle-Lade-Test mit DOM-Mock + Duplicate-Guard-Check).
- **Scroll-Wall entminifiziert:** Der 9.300-Zeichen-Einzeiler der „FULL-SIZE MEDIA SCROLL WALL“ ist jetzt lesbarer Code. **Logik 1:1 beibehalten** – die beiden Button-Markup-Strings und der `igBigContainer`-HTML-Aufbau wurden wertgleich verifiziert (per Git-Vergleich). Nur nachweislich tote Stellen wurden entfernt (überschriebene Fallback-Selektoren, toter Script-Lookup, ungenutzte Expressions/Parameter) – Details im Modul-Kopf von `src/scroll-wall.js`.
- **Toten Download-Code entfernt:** Der auskommentierte IMG-Download-Block (HttpError, httpRequest, queryFilename, isImageTallEnough, GM.download/GM.xmlHttpRequest) war Leiche und wurde komplett entfernt. Aktives Feature in `like-next.js` ist Like + Weiter. Die toten `@grant GM.download`/`@grant GM.xmlHttpRequest`/`@connect *`-Einträge im Header sind raus; `@grant GM_addStyle` ist neu drin.
- **Description aktualisiert:** „1-Linksklick IMG Download“ → „1-Linksklick auf IMG: Like + Weiter“ (entspricht dem tatsächlichen Verhalten).
- **Duplicate-Guard:** `window.__igTweaksQOLActive` verhindert Doppel-Ausführung, falls das Bundle doppelt installiert ist.
- **@version:** 1 → 2.0 (Neuanfang der Versionszählung im Modulprojekt).

**Unverändert (bewusst 1:1 übernommen):**
- Alle Selektoren, Tastatur-/Mausrad-/Rechtsklick-Logik, Memory-Saver-Verhalten, Double-Tap-Schutz, Scroll-Wall-Verhalten inkl. der Eigenheiten (XHR-Kill, `document.body`-Ersatz, 50-ms-Polling, `devide_id`-Tippfehler im API-Parameter).

**Hinweis:** Die alte Einzeldatei (v1) ist in der Git-Historie gesichert (Commit `d337f0b`). Die Datei `InstagramTweaksQOL.js` ist jetzt das gebaute Artefakt und wird NIE von Hand editiert.
