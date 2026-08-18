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
