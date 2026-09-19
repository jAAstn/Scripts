# Rule34 Favorites Enhancer

> Userscript für https://rule34.xxx – hebt gespeicherte Favoriten hervor, lädt alle
> Favoriten eines Nutzers und sortiert sie direkt in der rule34-Galerie (Score/Random).

## ✨ Features

- **Favoriten-Highlighting** – gespeicherte Favoriten bekommen auf Post-Listen und
  Favoriten-Seiten einen roten Rahmen (lebt mit, wenn Pagetual/Infinite-Scroll
  nachlädt).
- **Quick-Favorisieren** – über den `unsafeWindow.addFav`-Hook werden neu
  favorisierte Posts sofort in einer Warteschlange gespeichert (Cross-Tab-Sync via
  localStorage) und live markiert.
- **Favoriten-Scan** – der „Search“-Button lädt alle Favoriten-Seiten eines Nutzers
  (parallel, mit Retry/Backoff bei Rate-Limits) und speichert sie in einem
  IndexedDB-Cache. Schlägt eine Seite fehl, erscheint ein **„Retry“-Button**, der
  nur genau diese Seiten nachlädt (kein kompletter Neu-Scan).
- **Sortierung** – Original / Score (absteigend) / Random direkt über Header-Buttons.
- **Diff-Modus** – „New (n)“-Button zeigt nur Favoriten, die beim letzten Scan neu
  hinzukamen (Ein/Aus schaltbar).
- **Export / Import** – Favoriten-Cache als JSON-Datei sichern und wiederherstellen.
  Import lädt die Daten **direkt** (kein erneuter Scan nötig).
- **Auto-Scan** – optionales Hintergrund-Polling (Aus / 5 Min / 15 Min) über das
  Cache-Panel; bei neuen Favoriten startet ein Incremental-Scan.
- **Cache-Info-Panel** – zeigt Bildanzahl + letztes Scan-Datum, mit Buttons
  „Cache neu scannen“ (Voll-Scan) und „Cache löschen“ (Reset + Reload).
- **Galerie-Renderer** – Ergebnisse werden chunked/lazy in die bestehende
  rule34-Gallery gerendert; „Remove“-Link entfernt Posts per `fetch` ohne
  Seiten-Reload (inkl. Cache-Bereinigung), danach erscheint ein **„Undo“**-Button,
  der den Post per Server-Add (`addfav.php`) wirklich wiederherstellt.
- **Netzwerk-Freundlichkeit** – alle Seiten-Fetches laufen durch einen zentralen
  `RateLimiter` (5 parallel, 1 Request/Sekunde) statt fixer Delays.
- **Tab-Wechsel-Erkennung** – bei Rückkehr wird geprüft, ob neue Favoriten existieren.

## 🔨 Build / Entwicklung

Das Script wird nicht mehr direkt in einer Datei entwickelt, sondern in `src/`
(7 Module) und per esbuild zu einer installierbaren Einzeldatei gebaut:

```bash
npm install          # einmalig – holt esbuild + ESLint (Dev-Dependencies)
npm run build              # überschreibt Rule34 Favorites Enhancer.js und erhöht danach
                           # automatisch die Minor-Version (v4.16 → v4.17 → …)
npm run build -- --no-bump # baut, ohne die Version zu erhöhen (lokales Testen)
npm run test:parser   # 39 Unit-Tests für die pure Helfer (core.js)
npm run test:core     # 26 Unit-Tests für ID-Extraktion + Queues (core.js/storage.js)
npm run test:smoke    # Mock-Browser-Test: Bundle vs. Git-Stand
npm run test:imports  # prüft, ob alle Module-Imports vollständig sind
npm run lint          # ESLint – eslint:recommended + eqeqeq
```

- **Quelle der Wahrheit:** `src/` – `Rule34 Favorites Enhancer.js` ist die gebaute,
  installierbare Datei und bleibt wie bisher Teil des Repos.
- **Versionsnummer:** zentral in `src/version.js` – `npm run build` erhöht die
  Minor-Version nach jedem erfolgreichen Build automatisch.
- **Hinweis zu `npm run`:** Argumente müssen hinter `--` stehen
  (`npm run build -- --no-bump`), sonst interpretiert npm sie als eigene Optionen.
  Direkt mit `node build.js --no-bump` entfällt das.

## 🧩 Module

| Modul | Inhalt |
|---|---|
| `core.js` | PageType, gemeinsames `state`-Objekt, pure Helfer (ID-Extraktion) |
| `storage.js` | IndexedDB-Cache + Removal/Additional-Queues (localStorage) |
| `api.js` | Netzwerk: Favoriten-Zähler, Seiten-Fetch mit Retry/Backoff |
| `scan.js` | Extraktion, Scan-Orchestrierung, `init()`, Entry-Points (**Build-Einstieg**) |
| `ui.js` | Header-UI (Score/Random/Search), Status, Chunked-Gallery-Renderer |
| `highlight.js` | exploreModule: Favoriten-Rahmen, `addFav`-Hook, MutationObserver |
| `version.js` | Versionsnummer (eine Quelle für `@version`) |

## 💾 Storage

| Key | Ort | Bedeutung |
|---|---|---|
| `R34FavDB` / `favoritesStore` / `allImagesPayload` | IndexedDB | Favoriten-Cache (global, Version 3) |
| `allImagesPayload:{userId}` | IndexedDB | alter user-scoped Key – wird einmalig migriert |
| `removalQueue` | localStorage | entfernte Favoriten (Warteschlange) |
| `additionalQueue` | localStorage | frisch favorisierte Posts (Cross-Tab-Sync) |
| `fromBack`, `prevFavCount`, `userId` | localStorage | Scan-Status pro Nutzer |
| `borderFavs` | localStorage | roter Rahmen an/aus |

## ⚠️ Wichtige Hinweise

- **Gleiche Installation:** `@name`, `@namespace` und die Versionshistorie bleiben
  beim Modul-Split erhalten – der Userscript-Manager behandelt das Script als
  dieselbe Installation, die Daten (IndexedDB/localStorage) bleiben unangetastet.
- **Kein Duplicate-Guard:** Anders als beim Combined Script hat dieses Script keinen
  Doppel-Ausführungs-Guard im Header. Falls eine alte Version separat installiert
  ist, alte Installation entfernen.
- **`@icon`:** PNG-Daten-URI (`data:image/png;base64,iVBORw0KGgo…`), konsistent mit
  dem Banner in `build.js`.
