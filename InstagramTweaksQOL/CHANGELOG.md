# Changelog

## v2.3 – Scroll-Snap beim Zurückscrollen behoben [2026-11-10]

**Bugfix:** Beim Vorbeiscrollen an einem Post-Bild und anschließendem Zurückscrollen zog der Browser das Bild immer wieder in den Viewport; die Scrollposition ließ sich nicht mehr nach oben bewegen.

**Ursache:** `media-fill.js` hat die Medienfläche erst nach dem Laden des Bildes final dimensioniert. Bei Lazy-Loads unterhalb des Folds wuchs der Post erst beim Scrollen; das Scroll-Anchoring des Browsers glich die Höhenänderung aus und zog die Position ins Bild.

**Geändert:**
- **Fläche vor dem Load reservieren:** `fitImage` liest das Seitenverhältnis aus der `padding-bottom`-Ratio-Box und setzt Rahmen/Ratio-Box bereits bei `naturalWidth === 0`. Beim Load wird nur noch die Originalbreite als Obergrenze geprüft; im Normalfall ändert sich die Größe nicht mehr.
- **`overflow-anchor: none`:** Das Modul injiziert einmalig `html { overflow-anchor: none !important; }`, damit späte Korrekturen (kleine Originale, React-Re-Renders) die Scrollposition nicht mehr verschieben.
- **Kommentar-Anhänge ausgeschlossen:** `ul[role="list"]`-Bilder (Kommentar-GIFs) werden nicht mehr angefasst.

## v2.2 – Post-Bilder so groß wie möglich (keine schwarzen Balken mehr) [2026-11-10]

**Feature:** Bilder in Feed-Posts und im Post-Dialog werden jetzt auf die größte Fläche skaliert, die Bild und Viewport zulassen. Bisher blieb das Medien-Carousel bei Instagrams festem Inline-Limit `min(470px, 100vw)`, während das eigene Stylus-Layout die Medien-Spalte auf volle Breite zieht – übrig blieben breite schwarze Balken links und rechts vom Bild.

**Geändert:**
- **Neues Modul `src/media-fill.js`:** Sucht das größte Bild eines `<article>`, hebt die Inline-Breitenlimits auf dem Pfad zum Bild an und setzt den schwarzen Medien-Rahmen auf die berechnete Zielbreite. Die Zielbreite ist `min(verfügbare Spaltenbreite, Originalbreite, verfügbare Viewport-Höhe × Seitenverhältnis)` – kein Upscaling über die Originalauflösung, keine Verzerrung. Die Höhe folgt über Instagrams `padding-bottom`-Seitenverhältnis automatisch; ein Fallback setzt sie explizit, falls der Rahmen sie nicht mitzieht (z. B. fester Crop).
- **Reservierte Höhe:** im Feed 132 px für Kopfzeile/Action-Leiste, im Dialog 86 % der Viewport-Höhe.
- **Reaktiv:** MutationObserver (neue Bilder, `src`/`srcset`), `load`-Listener für nachgeladene Carousel-Bilder, Klick auf die Carousel-Pfeile und `resize`; pro Bild wird die zuletzt gesetzte Größe gecacht, damit Scans nicht ständig neu layouten.
- **Nur `<article>`-Bilder:** Profil-Grid, Avatare, Stories und Scroll-Wall bleiben unberührt. Ausschließlich Style-/Attribut-Änderungen – keine React-Knoten werden entfernt oder verschoben.

## v2.1 – Reels auf der Datenschicht blockieren (lückenloses 5-Spalten-Grid ohne React-Crash) [2026-08-27]

**Feature:** Das Profil-Grid zeigt Reels und Fotos gemischt; Fotos sollen die Plätze der Reels einnehmen (5 Spalten, keine Löcher, kein React-Crash). Die bisherigen DOM-/CSS-Ansätze scheiterten an Reacts DOM-Verwaltung (Verschieben crasht, Ausblenden hinterlässt Löcher). Neu wird deshalb auf der **Datenschicht** eingegriffen: Reels werden aus der Profil-Grid-Antwort entfernt, **bevor React sie überhaupt rendert**. Bekommt React keine Reel-Zeilen, rendert es keine Reel-Zellen → die Fotos füllen die Spalten lückenlos, ganz ohne DOM-Eingriff.

**Geändert:**
- **Neues Modul `src/reel-blocker.js` (Daten-Interception):** Injiziert ein in sich geschlossenes Page-World-IIFE (per `<script>`-Tag) in den Seiten-Hauptkontext und patcht dort `window.fetch`. Es entfernt Reels aus genau den beiden bekannten Profil-Grid-Antwortformen:
  - **GraphQL:** `data.user.edge_owner_to_timeline_media.edges[].node` → Reel via `node.__typename === 'GraphReel'` (Shape ist eindeutig dem Profil-Grid zugeordnet).
  - **REST:** `/api/v1/feed/user/{id}/` `items[]` → Reel via `item.is_reel_media === true` bzw. `item.product_type === 'clips'` (nur bei Profil-Feed-URL – die `items[]`-Form gibt es auch in Home-/Tagged-Feeds, die bleiben unberührt).
  - **Defensiv/non-throwing:** Jede Art von Fehler, Nicht-JSON oder unbekannte Form lässt die Antwort unverändert durchlaufen; `page_info`/`next_max_id`/`more_available` bleiben erhalten, damit die Pagination weiterläuft. Umfang bewusst eng = *nur Profil-Grid*.
- **`memory-saver.js` v7:** `enforceFiveColumns` (inkl. `display:contents`-Experiment und 20 %-Breiten) **komplett entfernt** – das Blocken übernimmt jetzt `reel-blocker.js` auf Datenschicht. `hideVideos` (Videos pausieren) und `cleanupPosts` (alte Artikel ausblenden) bleiben; das CSS zum Ausblenden des Stories-/Reels-Strips am Seitenanfang bleibt (rein visuell, unabhängig vom Grid).
- **`@run-at document-start`** im Header gesetzt: Der Interceptor installiert sich **vor** Reacts ersten Profil-Grid-Fetches (sonst könnte die erste Screenful Reels enthalten). Damit das ganze Script früh läuft, sind `original-res.js` und `overlay-removal.js` document-start-sicher gemacht (Mutations-Observer beobachten jetzt `document.documentElement` statt `document.body`, der beim Laden noch `null` sein kann).
- **`@grant unsafeWindow`** ergänzt (Page-World-Kontext; die eigentliche Interception läuft über die `<script>`-Injektion).
- **`src/init.js`:** `reel-blocker.js` wird als erstes importiert (Datenebene greift vor allen DOM-Modulen).

**Grund der Architektur-Änderung:** „Browser-Extension vs. Userscript“ ist nicht die entscheidende Frage – es ist **DOM-Mutation vs. Daten-Interception**. Die Interception lässt sich in einem Userscript genauso umsetzen wie in einer Extension (Page-World-Injektion). Deshalb bleibt das Projekt ein Tampermonkey-Script ohne Extension-Toolchain. Details: `docs/architecture.md` → „Dateninterception statt DOM-Mutation“.

**Bekannte Grenze:** Auf Chrome MV3 könnte die Page-World-Injektion theoretisch einen der allerersten synchronen Grid-Fetches verpassen – in dem Fall enthält nur die erste Screenful noch Reels, alle nachfolgenden (Pagination per Scroll) sind sauber gefiltert. Der Interceptor wirft nie, selbst bei geändertem Instagram-Payload bricht nichts.

## FIX 1 v2.0 – React-Kompatibilitäts-Fix („Something went wrong“ beim Scrollen) [2026-08-27]

**Bugfix:** Beim Runterscrollen auf einem Profil und anschließendem Zurückscrollen zeigte Instagram „Something went wrong“ und in der Dev-Console erschien wiederholt `Failed to execute 'removeChild' on 'Node': The node to be removed is not a child of this node` (aus `CometPlaceholder.react`).

**Ursache:** Instagrams UI ist React (Comet). `rebalanceGrid()` im Memory Saver hat React-verwaltete Grid-Zellen entfernt (`cell.remove()`), zwischen Reihen verschoben (`appendChild`, um 5 Spalten zu erzwingen) und leere Reihen gelöscht. Dadurch wich die echte DOM-Struktur von Reacts interner Knotenverwaltung ab – beim nächsten Reconciliation (Zurückscrollen) crashte React mit dem `removeChild`-Fehler. `overlay-removal.js` und `cleanupPosts()` entfernten ebenfalls React-verwaltete Knoten (gleiche Fehlerklasse).

**Geändert:**
- **`memory-saver.js` v6 – React-sicher:** Kein `remove()`/`appendChild` mehr. `rebalanceGrid` heißt jetzt `enforceFiveColumns` und macht den 5-Spalten-Zwang + automatisches Auffüllen **rein per CSS**: Zellen auf 20 % Breite gesetzt, Reel-Zellen per `display:none` ausgeblendet. Damit Reihen ohne Reels trotzdem voll werden, werden die **Reihen** (`_ac7v`, wenn der Post-Link kein direktes Kind ist) per `display: contents` layout-transparent und ihr Eltern-Container zum Flex-Wrap gemacht – alle Zellen fließen in einem durchgehenden Container und füllen sich automatisch auf 5 pro Reihe (der v1-Look, aber ohne Zellen-Verschieben). `display: contents` kommt NIE auf Zellen zum Einsatz (hat die Beiträge untereinander statt im Grid angezeigt). `cleanupPosts` blendet alte Feed-Artikel per `display:none` aus statt sie zu entfernen (img.src-Entleerung bleibt für den Speicher). `stripHeaderBlocks` ist komplett entfernt – das CSS am Modulanfang blendet Stories-/Reels-Strips ohnehin schon aus.
- **`overlay-removal.js` – React-sicher:** Leere Overlay-Divs werden per `display:none` ausgeblendet statt entfernt (optisch identisch, gleicher Rechtsklick-Effekt).
- **Versions-Konvention:** Bundle-`@version` 2.0 == `src/version.js` 2.0 (nach `npm run build` + einmal `npm run build -- --no-bump`).

**Hinweis:** Zellen zwischen Reihen verschieben (wie in `rebalanceGrid` v5) ist mit Reacts DOM-Verwaltung grundsätzlich nicht vereinbar und bleibt weg. Erste CSS-only-Variante des 5-Spalten-Zwang (Ausblenden + flex-wrap) funktionierte angelegt, hinterließ aber Löcher (Fotos rückten nicht in die Reel-Plätze nach), und das spätere `display:contents`-Experiment machte das Grid sogar leer. **Seit v2.1 übernimmt `reel-blocker.js` das Blocken auf der Datenschicht** (Reels werden entfernt, bevor React sie rendert) – damit sind sowohl die Löcher als auch der CSS-Weg aus `memory-saver.js` obsolet und entfernt.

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
