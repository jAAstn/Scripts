# CHANGELOG – Rule34 Favorites Enhancer

> Userscript für https://rule34.xxx – hebt gespeicherte Favoriten hervor, lädt alle
> Favoriten eines Nutzers und sortiert sie direkt in der rule34-Galerie (Score/Random).

## ⚠️ WICHTIG FÜR KI-AGENTEN (bitte zuerst lesen)

1. **Versionsquelle:** Die Versionsnummer steht zentral in `src/version.js` und wird
   vom Build in `@version` übernommen. `npm run build` erhöht die Minor-Version nach
   jedem erfolgreichen Build automatisch (v4.16 → v4.17 → …); `--no-bump` baut, ohne
   zu erhöhen.
2. **Skript-Architektur (Kontext für jede Version):**
   - `scan.js` = Extraktion + Scan-Orchestrierung (`searchAllPages`/`searchNewPages`)
     + `init()` + Entry-Points. **Entry-Modul des Builds.**
   - `storage.js` = Daten-Schicht: IndexedDB-Cache (`R34FavDB`/`favoritesStore`,
     globaler Key `allImagesPayload`) + Removal/Additional-Queues (localStorage,
     debounced, Cross-Tab-Sync).
   - `highlight.js` = exploreModule: roter Rahmen auf Favoriten-Thumbnails,
     `unsafeWindow.addFav`-Hook, MutationObserver für pagetual.
   - `ui.js` = Header-UI (Score/Random/Search/Progress) + Chunked-Gallery-Renderer.
   - `api.js` = Netzwerk (Favoriten-Zähler, Seiten-Fetch mit Retry/Backoff).
   - `core.js` = PageType, gemeinsames `state`-Objekt (alle modul-übergreifenden
     Variablen), pure Helfer (ID-Extraktion – testbar).
3. **Storage:** IndexedDB für den Favoriten-Cache (ein globaler Key, kein User-Scope,
   Migration vom alten `allImagesPayload:{userId}`-Key), localStorage für Queues und
   Einstellungen (`removalQueue`, `additionalQueue`, `fromBack`, `prevFavCount`,
   `userId`, `borderFavs`).

---

## v4.19 – ESLint eingeführt + Lint-Fixes

**Ziel:** Statische Code-Analyse (eslint:recommended + `eqeqeq`) einführen und
alle 9 gemeldeten Funde beheben – keine Verhaltensänderung.

**Änderungen (Entwicklungs-Infrastruktur):**
- **Neu: `eslint.config.mjs`** (Flat Config, ESLint 10) – `eslint:recommended`
  + `eqeqeq: ['error', 'always']`. Getrennte Globals: Browser + Userscript
  (`unsafeWindow`) für `src/`, Node für `build.js`/`tools`/`test`. Das
  gebaute Bundle ist vom Lint ausgenommen.
- **Neu: `npm run lint`**; devDependencies `eslint`, `@eslint/js`, `globals`.

**Lint-Fixes:**
- **`eqeqeq` (scan.js):** die drei losen Vergleiche (`!=`/`==` bei
  `savedUserId`, `prevUserId`, `loadedFirstId`/`actualFirstId`,
  `favoritesCount`/`prevFavCount`) → strikt (`!==`/`===`).
- **`no-unused-vars`:** unbenutzte `catch (e)` → optionale Catch-Bindings
  (`catch { … }`) in `core.js` und `tools/smoke-test.js`; unbenutzter Import
  `getStoredQueue` in `test/core.test.mjs` entfernt.
- Verifiziert: `npm run lint` Exit 0, alle Tests grün (Parser 39, Core 26,
  Smoke inkl. Scan-Flow, Imports).

**Betroffen:** Entwicklungs-Infrastruktur (ESLint) + Lint-Fixes in `src/`;
Build-Artefakt `Rule34 Favorites Enhancer.js` neu gebaut (@version 4.19).

---

## v4.18 – Undo für Remove + RateLimiter + robuster Count-Parser

**Ziel:** Erkenntnisse aus der Analyse des Favorites-Search-Gallery-Scripts
(bruh3396) übernehmen – die drei sinnvollen, schlanken Verbesserungen ohne dessen
Monolith-Umfang (Server-Backend, Galerie, Themes).

**Undo-Button (echter Server-Undo):**
- Nach einem fetch-Remove erscheint im Header ein grüner „Undo“-Button.
- `addFavorite(id)` (neu in `api.js`) ruft den verifizierten Server-Endpoint
  `https://rule34.xxx/public/addfav.php?id=X` auf – Antwort ist ein Status-Code
  (0=error, 1=alreadyAdded, 2=loggedOut, 3=success); true nur bei success.
- Bei Erfolg wird der Post aus der `removalQueue` genommen
  (`removeFromRemovalQueue` neu in `storage.js`) und wieder in die Galerie
  zurückgeholt (`renderResultsToGalleryChunked`) – der Server-Favorit ist damit
  wirklich wiederhergestellt, nicht nur die Anzeige.

**RateLimiter statt fixe Delays:**
- Neu in `api.js`: zentrale `RateLimiter`-Klasse (Concurrency + Requests/Sekunde)
  nach dem Vorbild des Favorites-Search-Gallery-Scripts.
- `fetchFavoritesPage` läuft jetzt durch `pageRequestLimiter`
  ({ concurrency: 5, ratePerSecond: 1 }) – alle Seiten-Fetches werden an einer
  Stelle limitiert.
- `pagedFetch()` (scan.js) verliert die eigene In-Flight-/Delay-Schleife
  (FETCH_DELAY/POLL_DELAY/MAX_IN_FLIGHT) und nutzt nur noch Promise.all;
  `retryFailedPages()` ebenso (kein eigenes sleep mehr).

**Robuster Count-Parser:**
- `getFavoritesCount` liest die Favoriten-Anzahl jetzt aus dem Text des
  „Favorites“-Links im Profil statt aus der tr/td-Tabellenstruktur
  (übernommen aus `extractFavoritesCount` des Favorites-Search-Gallery-Scripts) –
  unabhängiger von Layout-Änderungen der Profilseite.

**Betroffen:** Header-UI (Undo-Button), Netzwerk (RateLimiter), Count-Erkennung;
Scan-Verhalten identisch (gleiche Rate wie vorher, nur zentral gesteuert).

---

## v4.17 – Retry für fehlgeschlagene Seiten + Parser-Tests

**Ziel:** Scan-Fehlertoleranz verbessern (nur fehlgeschlagene Seiten nachladen statt
komplett neu zu scannen) und die pure Logik mit Unit-Tests absichern.

**Retry-Button:**
- Neuer „Retry“-Button im Header (orange) – erscheint nur, wenn beim Scan Seiten
  fehlgeschlagen sind (`scan incomplete (X page(s) failed)`).
- `retryFailedPages()` lädt ausschließlich `state.failedScanPages` erneut nach
  (mit 1s Delay) und merged die Ergebnisse in die bestehende Galerie – kein
  kompletter Neu-Scan. Nur wenn alle Seiten erfolgreich sind, gilt der Scan als
  vollständig (Cache wird gespeichert).
- Sichtbarkeit steuert `updateRetryButtonVisibility()` (scan.js); der Button wird
  beim nächsten regulären Scan automatisch ausgeblendet.

**Parser-Tests (Entwicklungs-Infrastruktur):**
- Neu: `test/parser.test.mjs` – 39 Unit-Tests für alle pure Helfer aus `core.js`
  (PageType-Erkennung, `getIdFromUrl`, `getPostIdFromLink`, `getImageId`,
  `getThumbImgId`, `parseStoredJson`, `parseFavoriteCount`, `normalizeCacheImages`).
- Neues npm-Script `test:parser` (analog zum Combined Script).

**Weitere Fixes dieser Runde:**
- **Highlight-Bug:** `addImageBorderById` findet jetzt beide ID-Formate
  (`<span id="s{id}">` der Original-Galerie und `<a id="p{id}">` der eigenen
  Chunked-Galerie) – neu favorisierte Posts werden auch nach einem Scan markiert.
- **Scan-Dedup:** `searchAllPages`/`searchNewPages` nutzen jetzt die gemeinsame
  `pagedFetch()`-Helfer (identische In-Flight-/Delay-/Status-Logik, ~40 Zeilen
  weniger Duplikat).
- **Remove ohne Reload:** der „Remove“-Link entfernt Posts per `fetch` direkt aus
  der Galerie (kein Seiten-Reload) und pflegt Removal/Additional-Queues, damit
  der Post auch aus dem IndexedDB-Cache verschwindet.
- **Video-Code entfernt:** das ungenutzte `video`-Flag aus `extractImagesAndTags`
  gelöscht (inkl. der dafür nötigen `tags`-Variable) – Cache bleibt bei
  `src/link/id/score`.
- **`@run-at document-idle`** explizit im Header (war bereits der Manager-Default,
  jetzt dokumentiert).

**Betroffen:** Scan, Highlighting, Galerie, Header-UI; Verhalten bis auf die
Fix-Benefits unverändert.

---

## v4.16 – Toten Code entfernt + Modul-Split

**Ziel:** ~23 % toten Code entfernen (ohne Verhaltensänderung) und die Einzeldatei
in Module zerlegen (Entwicklungs-Infrastruktur, keine Laufzeit-Änderung).

**Toten-Code-Entfernung:**
- Legacy-Modal-Renderer (auskommentierter `if (false)`-Block, ~245 Zeilen) entfernt.
- `getVisibleResults()` + Such-Feature-Reste entfernt (das Suchfeld war komplett
  auskommentiert – `getVisibleResults()` lieferte dadurch immer alles; Sortier-Button
  nutzt jetzt direkt `results`).
- `getBgColor()`, `isDarkMode()`, `darkMode`/`textColor` entfernt (nur im toten Block
  benutzt).
- `onPostPage()` entfernt (nie aufgerufen, nur exportiert).
- `getCookieValue()` + `useBlacklist`-Reste entfernt (nur in auskommentiertem Code).
- `@description` korrigiert: „Mouse4 für Quick Favorisieren“ existiert nicht mehr im
  Code → neue Beschreibung nennt die tatsächlichen Features.
- Ergebnis: 1.357 → 1.047 Zeilen, 56 KB → 42 KB.

**Modul-Split (Entwicklungs-Infrastruktur – keine Versionsänderung):**
- `src/` mit 7 Modulen: `core.js` · `storage.js` · `api.js` · `scan.js` · `ui.js` ·
  `highlight.js` · `version.js`.
- `build.js` (esbuild) baut die Module zu `Rule34 Favorites Enhancer.js` und
  überschreibt die Datei direkt im Projekt – die installierbare Datei bleibt wie
  bisher Teil des Repos.
- Gemeinsamer Zustand zentral im `state`-Objekt (`core.js`) – gleiches Verhalten wie
  in der Einzeldatei.
- `@name`/`@namespace`/`@version` bleiben identisch → der Userscript-Manager
  behandelt das Script als dieselbe Installation (kein neues Script, keine
  Daten-Migration nötig).
- Tests: `tools/smoke-test.js` (Mock-Browser: Bundle + Git-Baseline),
  `tools/check-imports.mjs` (prüft Vollständigkeit aller Modul-Imports).

**Betroffen:** gesamtes Script (nur Struktur); Verhalten unverändert.

---

## v4.15 – Ausgangsbasis (Stand vor der Bereinigung)

**Ziel:** Dokumentierter Basiszustand vor v4.16 – die Funktionalität, die das Script
seit der Übernahme bietet.

**Funktionalität (Bestand, nicht neu):**
- **Highlighting:** gespeicherte Favoriten werden auf Post-Listen und Favoriten-Seiten
  mit rotem Rahmen markiert (`exploreModule` – Cached Sets, WeakSet-Guard,
  MutationObserver für pagetual-Batches).
- **Quick-Favorisieren:** `unsafeWindow.addFav`-Hook → zusätzlich favorisierte Posts
  landen sofort in der `additionalQueue` (Cross-Tab-Sync via localStorage) und werden
  live markiert.
- **Favoriten-Scan:** „Search“-Button lädt alle Favoriten-Seiten (parallel mit
  Limit, Retry/Backoff bei 429/503), inkl. Voll-Scan und Inkremental-Scan
  (nur neue Seiten).
- **Sortierung:** Score (absteigend) und Random über Header-Buttons, Rendering
  direkt in die bestehende rule34-Gallery.
- **Galerie-Renderer:** chunked/lazy (`IntersectionObserver`), inkl. „Remove“-Link
  pro Post.
- **IndexedDB-Cache:** `R34FavDB`/`favoritesStore` mit globalem Key
  `allImagesPayload` (Version 3) + einmaliger Migration vom alten user-scoped Key.
- **Tab-Wechsel-Erkennung:** bei Rückkehr wird geprüft, ob sich die Favoriten-Zahl
  geändert hat → Reload mit aktualisiertem Scan.

**Betroffen:** Basisversion, vor der Bereinigung.
