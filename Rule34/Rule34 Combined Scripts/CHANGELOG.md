# CHANGELOG – Rule34 Combined Scripts

> Userscript für https://rule34.xxx – kombiniert mehrere Helfer: Tag Hider++ (SmartSkip+),
> R34-Kontrollpanel, Favoriten-/Performance-/Visual-Tweaks, API-Key-Support,
> integrierter Rule34 Favorites Enhancer inkl. Google-Drive-Export/Import.

## ⚠️ WICHTIG FÜR KI-AGENTEN (bitte zuerst lesen)

1. **Versionsquelle:** Die Versionsnummern in diesem Changelog beziehen sich auf die
   **DATEINAMEN** (`[vX.Y]Rule34 Combined Scripts.js`). Die `@version`-Metadaten im
   Header weichen teils davon ab (z.B. trägt `[v4.51]` intern `@version 5.1`).
   → **Der Dateiname ist die Quelle der Wahrheit.**
2. **Skript-Architektur (Kontext für jede Version):**
   - `TAG` = IIFE-Modul des Tag Hider++/SmartSkip+ (Regeln, Cache, Verstecken, Toggle).
   - `setupControlPanel()` = Einstellungsfenster im Steamy34-Stil (Button `.r34-panel-btn`,
     Overlay `.r34-panel-overlay`, Dialog `.r34-panel`; Sektionen Core/Performance/Visual/
     Viewed & downloaded/Favorites/Infinite scroll/API key & Drive/SmartSkip+/Saved
     searches/Help; Schalter, Suche, Entwurf + Save/Cancel; Tests: `npm run test:panel`).
     Rechtsklick blendet nur den Button aus (Alt+P holt ihn zurück).
   - Favorites-Enhancer-Module (`fav-core`, `fav-storage`, `fav-api`, `fav-drive`,
     `fav-highlight`, `fav-ui`, `fav-scan`): `setupFavoritesEnhancer()` /
     `refreshFavoritesRoute()` (`fav-scan.js`), `setupFavoriteHighlight()` /
     `refreshFavoriteHighlights()` (`fav-highlight.js`), `scan()`/`retryFailedPages()`/
     `cancelScan()`/`setAutoScanInterval()` (`fav-scan.js`), `openExportDialog()` /
     `openImportDialog()` (`fav-ui.js`), Score-Nachtrag per `getStoredCredentials()`
     (`fav-api.js` ← `api.js`), Drive-Client-ID `loadDriveClientId()` /
     `saveDriveClientId()` / `removeDriveClientId()` (`fav-drive.js`, Storage
     `localStorage: driveClientId`).
   - Sidebar-Module (`refreshBlacklistedSidebar`, `createBlacklistedSidebar`,
     `integrateBlacklistedSidebar`, `setupSidebarIntegration`) = Navbar-/Sidebar-Steuerung.
   - `handleUrlChangeImmediate()` + `scheduleRouteScan()` + `runAll()` = SPA-Navigations-Maschine
     (Rule34 wechselt Seiten per `pushState`/`popstate` OHNE Reload).
   - `removeDuplicateThumbnails` / `hideEmptyThumbSpans` / `hideBlacklisted` = entfernen
     Duplikate/leere Container/Blacklist-Elemente (Achtung: können Inhalte wirklich löschen).
3. **Storage:** Zustand in `GM_setValue/GM_getValue`, UI-Schalter in `localStorage`
   (Keys siehe Tabelle am Ende; Favorites: `driveClientId`, `autoScan`, `borderFavs`,
   `prevFavCount`, `userId`, `fromBack`, `removalQueue`, `additionalQueue`),
   Favorites-Cache in IndexedDB `R34FavDB/favoritesStore` (`allImagesPayload`,
   `scanPartial`), zuletzt geöffnete Panel-Sektion in `sessionStorage`.

---

## ✨ Aktuell (Branch `testing/Full-Fav-Combined`, v5.49) – Roter Favoriten-Rahmen auch in Infinite-Scroll-Seitenblöcken

**Ziel:** Regression beheben: Auf Favoriten-URLs wurden gecachte Favoriten nur in der
zuerst geladenen `div.image-list` rot umrandet. Die per Infinite Scroll nachgeladenen
Seitenblöcke (`div.image-list.r34th-page-block`) blieben ohne Rahmen. Version per
`npm run build` auf **v5.49** erhöht.

**Änderungen:**
- **`fav-highlight.js`:** Der MutationObserver beobachtet nicht mehr nur die erste
  `div.image-list`, sondern den gemeinsamen Parent (`#content`, in dem alle Blöcke
  liegen). Neue Seitenblöcke und einzeln eingefügte `span.thumb` werden sofort über
  `processAddedNode()` markiert; `processImg()` bleibt über das WeakSet geschützt.
- **`init.js`:** Nach dem SPA-Content-Tausch in `scheduleRouteScan()` wird
  `refreshFavoriteHighlights()` erneut aufgerufen – ersetzt rule34 `#content` selbst,
  bindet der Observer danach an den neuen Container und markiert die neue Liste.
- **Tests:** `test/favorites-integration.test.mjs` auf **104 Prüfungen** erweitert
  (Observer-Ziel `#content`, neuer Block mit gecachtem Favoriten, Nicht-Favorit bleibt
  frei, einzeln eingefügter `span.thumb`). `tools/brave-e2e.mjs` auf **72 Prüfungen**
  erweitert (Seite 2 mit gecachtem Favorit 1005 bekommt roten Rahmen; SPA-Content-Tausch
  nach `pushState` mit neuem `#content` samt Fehlerfreiheit).
- **Doku:** README und `docs/architecture.md` auf v5.49 und die neuen Testzahlen aktualisiert.

**Betroffen:** `src/fav-highlight.js`, `src/init.js`, `src/version.js`, `test/favorites-integration.test.mjs`,
`tools/brave-e2e.mjs`, README, `docs/architecture.md`, `CHANGELOG.md`; Build-Artefakt
`Rule34 Combined Scripts.js` (@version 5.49).

---

## v5.48 (Branch `testing/Full-Fav-Combined`) – Infinite Scroll auf Favoriten-Seiten wieder aktiv

**Ziel:** Regression aus v5.47 beheben: Der eingebaute Infinite Scroll lud auf
Favoriten-URLs (`index.php?page=favorites&s=view&id=…`) keine weiteren Seiten mehr,
weil `isScrollable()` die Favoriten-Seite bei aktivem Favorites Enhancer pauschal
ausgeschlossen hatte. Version per `npm run build` auf **v5.48** erhöht.

**Änderungen:**
- **`infinite-scroll.js`:** `isScrollable()` liefert für `favorites/s=view` wieder
  `true` – Favoriten-Seiten laden per `pid` weiter (Page-N-Trenner, Parken, Endkarte
  wie auf Suchlisten). Neuer Flag `galleryOwnsPage`: Übernimmt die Enhancer-Galerie
  die Liste, feuert `fav-ui.js` `r34th:fav-gallery-rendered`; der Infinite Scroll
  bricht die Route-Arbeit ab und pausiert bis zum nächsten Routenwechsel/Reload.
  `preloadNext`, `loadMore` und `checkScrollPosition` respektieren den Flag,
  `resetForRoute` setzt ihn zurück.
- **`fav-ui.js`:** `renderResultsToGalleryChunked()` rendert nur auf Favoriten-Seiten
  (`getRoute().isFavoritesView` – gleiche Routen-Erkennung wie Infinite Scroll/Panel;
  ein Import/Scan auf einer Suchliste ersetzt nicht mehr die rule34-Ergebnisse) und
  feuert vor dem Leeren der Liste `FAV_GALLERY_EVENT` (`r34th:fav-gallery-rendered`,
  zentral in `core.js` definiert, auch von `infinite-scroll.js` genutzt).
  `getPageType()` in `fav-core.js` parst die Query-Parameter jetzt per
  `URLSearchParams` in beliebiger Reihenfolge.
- **Tests:** `tools/brave-e2e.mjs` auf **69 Prüfungen** erweitert (Infinite Scroll
  lädt auf der gemockten Favoriten-Seite Seite 2 per `pid=50` nach; Enhancer-Galerie
  stoppt weitere `pid`-Abrufe; Score-Galerie zeigt die gescannten Favoriten).
  `test/infinite-scroll-setup.test.mjs` um einen Favoriten-Regressionstest erweitert
  (**70 Prüfungen**: `pid=50` auf Favoriten-URL, Trenner Page 1+2, Handoff entfernt
  Blöcke und stoppt weitere Fetches, Routenwechsel auf andere Favoriten-ID lädt wieder);
  `test/favorites-integration.test.mjs` **99 Prüfungen** (Query-Reihenfolge).
  `test:panel` 178, `test:full` 127, `test:infinite` 250, übrige grün.
- **Doku:** README (inkl. `FAV_GALLERY_EVENT` bei den wichtigen Events) und
  `docs/architecture.md` auf v5.48 und die neue Favoriten-Route-Ownership aktualisiert.

**Betroffen:** `src/core.js`, `src/infinite-scroll.js`, `src/fav-ui.js`, `src/fav-core.js`,
`src/version.js`, `tools/brave-e2e.mjs`, `tools/check-imports.mjs`,
`test/infinite-scroll-setup.test.mjs`, `test/favorites-integration.test.mjs`, README,
`docs/architecture.md`, `CHANGELOG.md`; Build-Artefakt `Rule34 Combined Scripts.js`
(@version 5.48).

---

## v5.47 (Branch `testing/Full-Fav-Combined`) – Favorites Enhancer integriert, API-Key & Google Drive im Panel

**Ziel:** Branch `testing/Full-Fav-Combined` auf Basis von `test/New-UI-Panel` (mit der
Panel-/FastView-/Tuning-Arbeit aus `testing/Full-Combined` gemergt): den kompletten
`Rule34 Favorites Enhancer` als Feature-Module + Panel-Sektion integrieren,
`[v5.0.1]R34 FastView++.js` bleibt als schaltbares Feature erhalten, und ein
gemeinsamer Panel-Bereich „API key & Drive“ nimmt rule34-API-Key und Google-Drive-
Client-ID auf. Version per `npm run build` auf **v5.47** erhöht.

**Änderungen:**
- **Favorites-Enhancer portiert (neu, flat in `src/`):**
  - `fav-core.js` (Defaults/State `loadFavState`, `apiFetch`, Rate-Limiter,
    Thumb-Rendering), `fav-storage.js` (IndexedDB `R34FavDB/favoritesStore`:
    `allImagesPayload` + `scanPartial`; LocalStorage-Queues `removalQueue`/`additionalQueue`),
    `fav-api.js` (Favoriten-Seiten laden, Resume, Score-Nachtrag per rule34-API nur mit
    gespeicherten Panel-Credentials via `getStoredCredentials()`, HTML-Fallback),
    `fav-drive.js` (Google Drive: GIS-Token, Scope `drive.file`, Upload/Download von
    `r34-favorites-*.json`, Client-ID in `localStorage: driveClientId`),
    `fav-highlight.js` (roter Rahmen + `addFav`-Hook auf `window`, guarded für
    Sandbox/Testumgebungen, `refreshFavoriteHighlights()` für SPA-Routen),
    `fav-ui.js` (Toolbar `#r34-fav-toolbar`, Fortschritt, Cache-Panel, Export-/Import-
    Dialoge als `.r34-fav-modal-overlay` mit Esc; Toolbar-Zeile 2 + Cache-Panel im
    Fluss-Layout statt `position:absolute`, damit sie nicht mit dem Panel-Button kollidiert),
    `fav-scan.js` (Integration: `setupFavoritesEnhancer()`, `refreshFavoritesRoute()`,
    `scan()`, `retryFailedPages()`, `cancelScan()`, Auto-Scan `off`/`5min`/`15min` in
    `localStorage: autoScan`; kein Auto-Start).
  - Die Favorites-API nutzt keine Build-Env-Variablen mehr, sondern die im Panel
    gespeicherten Zugangsdaten.
- **Flags & Init:** `DEFAULT_CONFIG` +3 Flags → **24** (`favoritesEnhancer`,
  `favHighlight`, `favGallery`). `init.js` startet Favorites abhängig von den Flags,
  aktualisiert Highlights/Route bei URL-Wechseln und überspringt `markFavoritedThumbs()`
  bei aktivem `favoritesEnhancer && favHighlight` (kein Doppelrahmen).
- **Panel (`src/panel.js`, `src/css.js`):** Sektion **Favorites** (Switches, Status aus
  dem IndexedDB-Cache, Scan/Retry/Cancel/Export/Import, Auto-Scan-Auswahl mit
  `setSelectValue`), Sektion **API key** heißt jetzt **API key & Drive** mit zweiter Karte
  `#r34-panel-drive-card` (Client-ID-Feld, Save/Remove, Status, Anleitung); Suche und
  Help erweitert; Esc-Guard beachtet `.r34-fav-modal-overlay`. Neue CSS-Klassen
  `.r34-panel-select`, `.r34-panel-steps`, `.r34-panel-fav-status`, `.r34-panel-plain a`.
- **API (`src/api.js`):** unverändert exportierte Helfer; Drive-Client-ID bleibt getrennt
  in `localStorage` (kompatibel zum eigenständigen Enhancer).
- **Userscript-Header (`build.js`):** `@connect *` durch die tatsächlich genutzten
  Hosts ersetzt: `rule34.xxx`, `api.rule34.xxx`, `api-cdn.rule34.xxx`,
  `api-cdn-mp4.rule34.xxx`, `wimg.rule34.xxx`, `ws-cdn-video.rule34.xxx`,
  `www.googleapis.com`, `accounts.google.com`.
- **Tests:** `test/panel.test.mjs` auf **178 Prüfungen** erweitert; neu
  `test/favorites-integration.test.mjs` (**98 Prüfungen**, `npm run test:favs`)
  für Core, IndexedDB-Cache/Queues, Score-Nachtrag, Drive, Highlight/addFav, Toolbar/Scan;
  `tools/brave-e2e.mjs` auf **67 Prüfungen** erweitert (Favorites-Highlight, Favorites-
  Sektion, Auto-Scan, Drive-ID, gemockte Favoriten-Seite mit Scan/Export/Modal, kein
  Doppel-Infinite-Scroll auf Favoriten, kein Reload beim Tab-Wechsel auf Suchlisten,
  Panel-Scan-Sperre auf Nicht-Favoriten-Seiten);
  `tools/check-imports.mjs` versteht jetzt `import … as …`-Aliase.
- **Audit-Fixes (Favorites-Route-Ownership):**
  - `fav-scan.js`: Visibility-/Delete-Listener werden erst beim Initialisieren der
    Favoriten-Seite gebunden (nicht mehr global in `setupFavoritesEnhancer()`),
    Tab-Wechsel-Check, Auto-Scan und `scan()`/`retryFailedPages()` prüfen die aktive
    Favoriten-Route; beim Verlassen der Route stoppt `deactivateFavoritesPage()` Timer
    und einen laufenden Scan. Vorher lud ein Tab-Wechsel auf jeder rule34-Seite mit
    gespeicherter `userId` die Seite neu.
  - `infinite-scroll.js`: `isScrollable()` nimmt die Favoriten-Seite aus, solange
    `favoritesEnhancer && favGallery` aktiv sind (kein doppeltes Nachladen, kein
    "Page 1"-Trenner/Endkarte neben der Enhancer-Galerie). *(In v5.48 korrigiert:
    Infinite Scroll lädt auf Favoriten wieder; die Enhancer-Galerie stoppt ihn per
    `r34th:fav-gallery-rendered`, sobald sie die Liste übernimmt.)*
  - `fav-highlight.js`: `favHighlight` ist der Eigentümer des roten Rahmens und
    ignoriert das alte `borderFavs=false` des Standalone-Scripts.
  - `panel.js`: `requireFavPage()` prüft zusätzlich die aktuelle Route; die
    Suchindex-Einträge `favCache`/`driveClientId` zeigen auf echte Karten-`data-key`.
  - `fav-api.js`: Kommentar-Tippfehler (`denselben Fehler`) korrigiert.
- **Übernommen aus `testing/Full-Combined` (Merge `b486912`):** Infinite-Scroll-Tuning
  (Preload-/Park-Distanz, Load-Distanz, Dividers/Parken), FastView++ als Feature,
  API-Key-Bereich, Viewed-/Downloaded-Stats (v5.46, Details im folgenden Eintrag).
- **Doku:** README und `docs/architecture.md` auf v5.47 (in v5.48 fortgeschrieben), 27 Module, neue Sektionen,
  Modul-Tabelle und Storage-Keys (Favorites) aktualisiert.

**Betroffen:** neu `src/fav-core.js`, `src/fav-storage.js`, `src/fav-api.js`,
`src/fav-drive.js`, `src/fav-highlight.js`, `src/fav-ui.js`, `src/fav-scan.js`,
`test/favorites-integration.test.mjs`; geändert `src/core.js`, `src/init.js`,
`src/panel.js`, `src/css.js`, `test/panel.test.mjs`, `tools/brave-e2e.mjs`,
`tools/check-imports.mjs`, `build.js`, `package.json`, `package-lock.json`, README,
`docs/architecture.md`, `CHANGELOG.md`; Build-Artefakt `Rule34 Combined Scripts.js`
(@version 5.47).

---

## v5.46 (Branch `testing/Full-Combined`) – Panel-Tuning, API-Key-Seite, FastView++, Viewed/Downloaded-Stats

**Ziel:** Branch `testing/Full-Combined` auf Basis von `test/New-UI-Panel`: Infinite-Scroll-Werte
im Panel einstellbar, Dividers an/aus, `[v5.0.1]R34 FastView++.js` als Feature mit
Panel-Schalter, API-Key-Bereich im Panel, Viewed-/Downloaded-Stats mit
Thumbnail-Markierung wie Steamy34. Version per `npm run build` auf **v5.46** erhöht.

**Änderungen:**
- **Build-Fix (`build.js`):** Die neue Minor-Version wird jetzt vor dem Bundling
  bestimmt und erst nach erfolgreichem Build nach `src/version.js` geschrieben;
  Banner-`@version` und eingebettete `VERSION` im Bundle stimmen dadurch überein
  (v5.46).
- **Neue Module:** `src/tuning.js` (LocalStorage `r34_scroll_tuning`; Defaults
  `loadDistance` 600, `preloadDistance` 2200, `parkDistance` 4000, `parkEnabled` true,
  `pageDividers` true; Grenzen 0–5000 / 0–10000 / 0–20000 px; `normalizeTuning`,
  `loadTuning`, `saveTuning`), `src/stats.js` (GM-Keys `r34_viewed_posts`,
  `r34_downloaded_posts`, `r34_unseen_posts`, `r34_stats_rev`; einmalige Übernahme aus
  `steamy34_viewed`/`steamy34_downloaded`/`steamy34_unseen`; Markierung `.r34-stats-mark`
  mit grünem ✓ / dunklem Auge, Klick aufs Auge = viewed aus, Klick aufs ✓ öffnet Post;
  `setupStatsTracking` mit `pagehide`/`focus`/Download-Link-Hook), `src/fastview.js`
  (FastView++ portiert: Rechtsklick-Overlay, Pfeiltasten/Mausrad, Esc/Rechtsklick,
  Download-Knopf mit Blob-Save; Klassen `r34-fv-*`; kein fest eingebauter API-Key; API
  nur mit gespeichertem Key, sonst HTML-Fallback; bevorzugt `wimg.rule34.xxx`;
  der Download-Knopf ist eine eigene Erweiterung gegenüber dem Original).
- **Panel (`src/panel.js`):** 4 neue Feature-Flags (`fastView`, `trackViewed`,
  `trackDownloaded`, `thumbMarks` → 21 gesamt); **Visual** 10 Flags inkl. FastView++;
  neue Gruppe **Viewed & downloaded**; neue Sektion **Infinite scroll** (Zahlenfelder +
  Schalter, Save schreibt Flags + Tuning); neue Sektion **API key** (Hero, Anleitung,
  Eingabefeld, Save/Test/Remove, Status; speichert sofort); Suche und Help erweitert.
- **API (`src/api.js`):** Credential-Helfer `parseApiKeyInput`,
  `getStoredCredentials[Sync]`, `saveApiCredentials`, `removeApiCredentials`,
  `validateCredentials`; `GM_getValue/GM_setValue` primär, `GM.getValue/GM.setValue` als
  Fallback; Prompt verweist auf Panel „API key“ + FastView++; keine festen Keys.
- **Infinite Scroll (`src/infinite-scroll.js`):** nutzt `loadTuning()` für Lade-/Vorlade-/
  Park-Abstand, Parken an/aus und „Page N“-Trenner an/aus.
- **Init (`src/init.js`):** `setupFastView()` bei `CONFIG.fastView`;
  `setupStatsTracking()` bei einem der Stats-Flags; `markThumbs(ctx)` pro Batch,
  Post-View über `trackCurrentPost()`.
- **CSS (`src/css.js`):** `FASTVIEW_CSS`, `STATS_CSS` sowie Panel-Styles für
  Zahlenfelder und die API-Key-Seite.
- **Tests:** `test/panel.test.mjs` auf **143 Prüfungen** erweitert; neu
  `test/full-combined.test.mjs` (**127 Prüfungen**, `npm run test:full`);
  `test/infinite-scroll-setup.test.mjs` um 2 Tuning-Tests erweitert (**64**); neu
  `tools/brave-e2e.mjs` (`npm run test:brave`, **39 Prüfungen**, Brave Nightly bzw.
  Playwright-Chromium-Fallback, wenn Remote-Debugging per System-Policy blockiert ist);
  `tools/check-imports.mjs` um neue Module/Exports erweitert.
- **Doku:** README und `docs/architecture.md` auf v5.46, 20 Module und neue
  Storage-Keys aktualisiert.

**Betroffen:** neu `src/tuning.js`, `src/stats.js`, `src/fastview.js`,
`test/full-combined.test.mjs`, `tools/brave-e2e.mjs`; geändert `src/api.js`,
`src/css.js`, `src/core.js`, `src/infinite-scroll.js`, `src/init.js`, `src/panel.js`,
`src/version.js`, `test/panel.test.mjs`, `test/infinite-scroll-setup.test.mjs`,
`tools/check-imports.mjs`, `package.json`, `package-lock.json`, README,
`docs/architecture.md`; Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.46).

---

## v5.45 (Branch `test/New-UI-Panel`) – Neues Control-Panel im Steamy34-Stil + `test:panel`

**Ziel:** Das alte Panel durch ein Einstellungsfenster im Steamy34-Stil ersetzen und das
neue Verhalten mit einem eigenen Panel-Test absichern. Die Version bleibt v5.45 (Build
mit `node build.js --no-bump`).

**Änderungen:**
- **Neues Fenster (`src/panel.js`, `src/css.js`):** Zentriertes Overlay
  `.r34-panel-overlay#r34-panel-overlay` mit Dialog `.r34-panel` (`role="dialog"`,
  `aria-modal="true"`) statt des alten Blocks unter dem Button. Der schwebende Button
  `.r34-panel-btn` („⚙ R34 Panel“) bleibt dragbar (`r34_button_pos`) und öffnet/schließt
  das Fenster. `PANEL_CSS`/`TAG_CSS` nutzen die Steamy34-Palette (dunkle Flächen,
  Gradient `#ff5f8f` → `#8b3dff`, Karten, Switches, abgerundete Modale).
- **Navigation & Sektionen:** Linke Leiste mit **Core** (7 Flags), **Performance** (1),
  **Visual** (9), **SmartSkip+**, **Saved searches**, **Help**; rechts ist genau eine
  Sektion eingehängt. Fehlende `DEFAULT_CONFIG`-Keys landen automatisch in Core.
  Feature-Zeilen nutzen Switches (`.r34-sw`) statt nackter Checkboxen.
- **Suche:** Das Suchfeld durchsucht Feature-Namen, Beschreibungen und Panel-Aktionen
  (`.r34-panel-hit`), springt zur passenden Sektion und hebt die Zeile hervor.
- **Entwurf, Speichern, Schließen:** Öffnen synchronisiert den Entwurf aus `CONFIG`;
  Änderungen setzen den Hinweis `.r34-panel-dirty`. **Cancel**/X schließen ohne
  Speichern, **Save & reload** schreibt alle Flags nach `r34_feature_flags` und lädt neu.
  **Esc** schließt bei ungespeicherten Änderungen erst nach einer zweiten Bestätigung
  (4 s). Solange ein Regel-, Cookie- oder Cloudflare-Dialog (`.r34-modal-overlay`,
  `#r34th-cf-overlay`) offen ist, schließt **Esc** das Panel nicht (die Dialoge selbst
  haben keinen Esc-Handler). Ein Klick auf den Hintergrund schließt über denselben Weg. Solange das Fenster offen ist, ist der
  Seiten-Scroll gesperrt (`document.body.style.overflow = 'hidden'`); Schließen stellt den
  alten Wert wieder her. Der Fokus liegt beim Öffnen auf dem Dialog und danach wieder
  auf dem Button; die letzte Sektion merkt sich `sessionStorage` unter `r34_panel_tab`.
- **SmartSkip+ & Saved searches:** Toggle `#toggleSkip`, Regeln (`#editTags`),
  Cookie-Import (`#importCookie`) und Sperr-Hinweis (`#skipLockedHint`) liegen in der
  SmartSkip+-Sektion. `showSection()` ruft nach dem Einhängen der Seite
  `TAG.updatePanelState()` auf, damit der Toggle auch nach externem `TAG.toggle()`,
  Routenwechsel oder erneutem Öffnen stimmt. Regel-/Cookie-Dialoge (`.r34-modal-overlay`)
  öffnen über dem Panel. Saved searches kommen aus `saved-searches.js`
  (`r34_saved_searches`, neueste zuerst) und aktualisieren sich über das Event
  `r34th:saved-searches`; die Marke zeigt `VERSION` aus `src/version.js`.
- **Shortcuts & Sichtbarkeit:** **Alt+P** zeigt/versteckt Button und Overlay
  (`r34_button_visible`). **Rechtsklick nur auf den Button `.r34-panel-btn`** blendet
  Button + Overlay komplett aus (Alt+P holt sie zurück); ein Rechtsklick auf das Fenster
  `.r34-panel` hat keine Funktion mehr (das war nur beim alten Panel so).
- **Test `test:panel`:** Neu `test/panel.test.mjs` mit **94 Prüfungen** (linkedom +
  gemockte GM-/Storage-APIs), Script `npm run test:panel` in `package.json`. Geprüft
  werden u. a. Button/Overlay/Dialog, Sektionen und Schalterzahlen, Suche, SmartSkip+-
  Sync inkl. Sperr-Routen, Saved searches, Entwurf/Cancel/Save/Esc, Scroll-Lock,
  Drag-Position, Alt+P sowie Rechtsklick auf den Button (blendet Button + Overlay aus).
- **Imports/Prüfwerkzeuge:** `panel.js` importiert jetzt `saved-searches.js` und
  `version.js`; `tools/check-imports.mjs` mappt `version.js` auf `VERSION`.

**Betroffen:** `src/panel.js` (neu geschrieben), `src/css.js` (`PANEL_CSS`, `TAG_CSS`),
neu `test/panel.test.mjs`, `package.json` (`test:panel`), `tools/check-imports.mjs`;
Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.45, mit `--no-bump` gebaut).

---

> **Hinweis zur Historie:** Die folgenden Versions-Einträge (bis v5.44) beschreiben den
> jeweiligen historischen Stand – einschließlich des **alten** Panels. Für das aktuelle
> Panel gilt der Aktuell-Abschnitt oben (v5.46, Branch `testing/Full-Combined`); dort
> steht auch, dass Rechtsklick heute nur noch auf den Button `.r34-panel-btn` reagiert.

## v4.51 – Ausgangsbasis (erster beigefügter Stand)

**Ziel:** Stabiler Basiszustand des kombinierten Skripts.

**Enthaltene Funktionalität (Bestand, nicht neu):**
- **Tag Hider++ (SmartSkip+):** Regeln mit Parser (`&`=UND, `|`=ODER, `!`=NICHT,
  `*`=Wildcard, `//`=Kommentar), Migration v1/v2/v3 + `tag_blacklist`-Cookie,
  Live-Verstecken ohne Reload, Cache `window.__r34thFavCache`, Attribute
  `data-r34th-hider-hidden` / `-processed` / `-parsed` / `-signature`.
- **Control-Panel (altes Panel, historisch):** `r34-panel-btn` (dragbar, Position in `r34_button_pos`),
  Sektion "SmartSkip+" (`#toggleSkip`, `#editTags`, `#importCookie`),
  Feature-Flag-Formular (Speichert in `r34_feature_flags`, lädt neu),
  Alt+P = Panel ein/aus (`r34_button_visible`). Seit dem neuen Steamy34-Panel
  (Abschnitt oben) gelten Aufbau und Bedienung des neuen Einstellungsfensters.
- **Tweaks:** `favoriteOnMouse`, `removeDuplicates`, `removeAnnoyances`,
  `collapsibleHeader`, `fixPaginatorLinks`, `removePidParameter`,
  `nativeLazyLoading`, `restoreDeletedPost`, `hideEmptyThumbSpans`,
  `faviconChanger`, `pageIndicator`, `removeThumbTitles`, `cleanupFavoritesArtifacts`.
- **SPA-Navigation:** `pushState`/`replaceState`-Wrapper + `popstate` + Head-Observer.

---

## v4.55 – `#blacklisted-sidebar` wird SmartSkip+-Steuerung

**Problem:** Die alte Seite/Skript erzeugt `<div id="blacklisted-sidebar">` mit einem
"Hidden"-Link (`onclick="showHideBlacklistedPosts()"`). Der soll SmartSkip+ bedienen.

**Änderungen:**
- Neues Modul **"Blacklisted-Sidebar → SmartSkip+"** (vor `setupControlPanel`):
  - `refreshBlacklistedSidebar()` – aktualisiert Label des Links per `TAG.getEnabled()`
    und `#blacklist-count` (Anzahl `[data-r34th-hider-hidden="1"]`).
  - `integrateBlacklistedSidebar(sidebar)` – ersetzt alten `a[href="#"]` durch
    `#blacklistedSidebarLink`; Linksklick → `TAG.toggle()`, Rechtsklick → `TAG.openRules()`;
    setzt `sidebar.style.display = ''`; `dataset.r34thSmartSkip='1'` als Guard.
  - `setupSidebarIntegration()` – sucht `#blacklisted-sidebar` (getElementById) +
    MutationObserver als Sicherheitsnetz; Aufruf in `init()` nach `setupControlPanel()`.
- **Refresh-Verdrahtung:** `reapply()`, `processListPage()`, `processFavoritesPage()`
  rufen am Ende `refreshBlacklistedSidebar()` auf.
- **`toggle()`:** synchronisiert zusätzlich den Panel-Button `#toggleSkip`.
- **Rechtsklick-Ausblenden des Panels (altes Panel, historisch):** In `setupControlPanel` →
  `hidePanelCompletely()` (entfernt Button+Panel, `safeStorageSet('r34_button_visible','false')`)
  reagierte damals auf `contextmenu` von `.r34-panel-btn` UND `.r34-panel`. Mit dem neuen
  Panel reagiert **nur noch der Button `.r34-panel-btn`**; ein Rechtsklick auf das Fenster
  `.r34-panel` tut nichts. Alt+P holt Button + Overlay zurück.
- **Labels in dieser Version:** `Blacklisted OFF (Disable 🔴)` (bei aktiv) /
  `Blacklisted ON (Enable 🔴→🟢)` (bei inaktiv) – aktionsorientiert.

**Betroffen:** TAG-Modul (`reapply`, `toggle`), neue Sidebar-Funktionen, `setupControlPanel`, `init`.

---

## v4.6 – Auto-Erzeugung der Sidebar in der Navbar + Farbwechsel

**Problem:** Auf Seiten ohne vorhandene Sidebar (z.B. Favoriten-Ansicht
`page=favorites&s=view&id=*`) gibt es keinen Schalter.

**Änderungen:**
- `createBlacklistedSidebar()` – erzeugt `#blacklisted-sidebar` in
  `ul#navbar.flat-list` an **4. Stelle** (`navbar.children[3]`), mit Inline-Styles
  (absolute Position, top -31px, left 380px, Padding, Border, 22px Höhe, flex).
  Guard: nur wenn noch keine existiert.
- `setupSidebarIntegration` → `tryIntegrate()`: erst `createBlacklistedSidebar()`,
  dann `integrateBlacklistedSidebar()`.
- **Klickfläche vergrößert:** Events (`click`=toggle, `contextmenu`=Edit Rules)
  jetzt auf Link UND gesamte Sidebar (mit `e.stopPropagation()`, damit kein Doppel-Toggle).
- **Neue Labels (endgültige Form):** `Blacklist ON🟢` (bei aktiv) /
  `Blacklist OFF🔴` (bei inaktiv) – zustandsorientiert.
- **Farbwechsel:** `refreshBlacklistedSidebar()` setzt `sidebar.style.backgroundColor`
  = grün `rgb(72 239 67 / 43%)` bei ON, rot `rgb(239 67 67 / 43%)` bei OFF.

**Betroffen:** Sidebar-Module, `createBlacklistedSidebar` neu.

---

## v5 – Getrennte Profile: Favoriten vs. Rest + Reload bei SPA-Navigation

**Problem (Bug):** Rule34 wechselt per SPA (`pushState`). `enabled` und `rules` wurden
nur EINMAL beim Laden eingelesen und in immer dieselben Keys geschrieben → nach
Wechsel Favoriten ↔ Tags galt der falsche Zustand / die falschen Regeln.

**Änderungen (im TAG-Modul):**
- Neue Helfer: `isFavProfile()` (`page=favorites`), `profileSuffix()` (`_fav`),
  `rulesKey()` = `r34th_rules_v3` + Suffix, `enabledKey()` = `r34th_enabled` + Suffix,
  `defaultEnabled()` (Favoriten starten **AUS**, Rest **AN**).
- `loadRules(key)` bekommt Key-Parameter; **Legacy-Migration (v1/v2/Cookie) nur für das
  Haupt-Profil** (`key === K.rules`), damit Favoriten keine alten Global-Regeln erben.
- `saveRules` schreibt in `rulesKey()`; `toggle` schreibt in `enabledKey()`.
- `reloadForRoute()`: vergleicht Profil-Cache (`lastProfile`), lädt bei Wechsel
  `enabled`+`rules` neu, ruft `reapply()` + `refreshBlacklistedSidebar()` und
  synchronisiert `#toggleSkip`.
- Export: `reloadForRoute`; Aufruf in `handleUrlChangeImmediate()` direkt nach
  `lastHref = newUrl.href;`.
- Edit-Rules-Titel zeigt Profil: `"Edit blacklist rules — Favorites"` / `" — Tags/Posts"`.

**Neue Storage-Keys:** `r34th_rules_v3_fav`, `r34th_enabled_fav`.

**Betroffen:** TAG-Modul (K, loadRules, saveRules, toggle, reloadForRoute, openTagsEditor), `handleUrlChangeImmediate`.

---

## v5.1 – AN/AUS-Matrix nach URL-Typ + Hard-Locks

**Ziel (Wunsch):** Feste Matrix:
`favorites&s=view&id=*` → AN · `favorites&s=view&id=5598646` → AUS ·
`post&s=view&id=*` → AUS · `post&s=list&tags=*` → AN.

**Änderungen (im TAG-Modul, ersetzt die v5-Profil-Logik für den Zustand):**
- `FAVORITES_EXEMPT_IDS = ['5598646']` (editierbare Ausnahmeliste) + `isExemptFavorite()`.
- `routeType()`: `'postview'` (`post&s=view`) | `'fav'` (alle Favoriten) | `'main'`.
- `isRouteLockedOff()` = `isExemptFavorite() || routeType()==='postview'` → **hart gesperrt**.
- `rulesSuffix()` (Regeln: 2 Profile) und `enabledSuffix()` (Zustand: 3 Typen –
  `_postview`, `_fav2`, `''`). **`_fav2` statt `_fav`:** der alte Key `r34th_enabled_fav`
  hatte Standard AUS und würde den neuen Standard AN sonst überschreiben.
- `defaultEnabled()`: postview → false, sonst true.
- `toggle()`: early return `false` bei `isRouteLockedOff()` (nicht einschaltbar).
- `reloadForRoute()`: Profil-String inkl. `':exempt'`.
- `lastProfile` initial = aktueller Routen-Typ (+ `:exempt`).

**Storage:** Favoriten-Zustand jetzt `r34th_enabled_fav2`; alter `r34th_enabled_fav` obsolet.

**Betroffen:** TAG-Modul (Profil-Helfer, toggle, reloadForRoute).

---

## v5.2 – Speichern-Fix (falsches Profil) + Sidebar auf gesperrten Routen entfernen

**Problem 1 (Bug):** Edit Rules / Import Cookie blieben bei SPA-Navigation offen;
`saveRules()` schrieb in den Key der AKTUELLEN Route → Änderungen landeten im falschen
Profil und wirkten erst nach Reload.

**Fix 1:**
- `saveRules(newRules, key)` – optionaler Ziel-Key; Modul-State nur übernehmen, wenn
  `rulesKey() === target`.
- `openTagsEditor()` / `openCookieDialog()` frieren `rulesKey()` beim Öffnen ein.
- `reloadForRoute()` schließt bei JEDEM URL-Wechsel ein offenes
  `.r34-modal-overlay` (vor dem Profil-Guard).

**Problem 2:** Auf gesperrten Routen (`post&s=view`, Ausnahme-Favorit) soll die
`#blacklisted-sidebar` nicht existieren.

**Fix 2:**
- `isRouteLockedOff` in TAG-Export aufgenommen.
- `setupSidebarIntegration()` → `tryIntegrate()`: wenn `TAG.isRouteLockedOff()`
  → vorhandene `#blacklisted-sidebar` entfernen und return; sonst create+integrate.

**Betroffen:** TAG-Modul (saveRules, openTagsEditor, openCookieDialog, reloadForRoute, Return), `setupSidebarIntegration`.

---

## v5.21 (bzw. Folgeversion nach v5.2) – Pagetual-Massen-Entfernung gefixt

> ⚠️ Versionsnummer aus der Konversation nicht eindeutig – bitte bestätigen.

**Problem (Bug):** Mit aktivem Infinite-Scroll (Pagetual) und mehreren geladenen
Seiten führte der Blacklist-Toggle dazu, dass ALLE nachgeladenen Inhalte verschwanden
und die Seite nach oben sprang; ein Reload war nötig.

**Diagnose:** `TAG.toggle()` → `reapply()` verändert massiv das Layout (viele
`display:none`). Pagetual rendert daraufhin die geladenen Seiten neu. Der Observer
verarbeitet die neu eingefügten Nodes über `processAddedNodes()` → `runAll()` →
`removeDuplicateThumbnails()`. Deren globaler `seenIds`-Cache wird nur bei
URL-Wechsel geleert (nicht beim Toggle) → jeder neu eingefügte Post gilt als
"Duplikat" und wird per `removePostContainer()` gelöscht → Inhalt weg, Höhe
kollabiert, Scroll springt nach oben.

**Fix:**
1. `removeDuplicateThumbnails` – **selbstheilender Duplikat-Check**:
   Nur entfernen, wenn das Original wirklich noch im DOM existiert:
   `const liveNode = document.getElementById(el.id); if (liveNode && liveNode !== el) toRemove.push(el);`
   → überlebt Re-Rendering, echte Duplikate werden weiter entfernt.
2. `hideEmptyThumbSpans` – Guard: Spans mit `data-r34th-hider-hidden === '1'`
   (vom Tag-Hider versteckt) nie entfernen.

**Nebeneffekt:** `reapply()` verarbeitet bereits alle `.thumb`-Elemente im Dokument
(`clearProcessedState()` + `processListPage()`), d.h. nach dem Fix werden alle
nachgeladenen Seiten SOFORT mitgefiltert; weitere Pagetual-Batches werden weiterhin
vom Observer verarbeitet.

**Betroffen:** `removeDuplicateThumbnails`, `hideEmptyThumbSpans`.

---

## v5.22 – v5.25 – ⚠️ UNBEKANNT (Platzhalter)

> Diese Versionen lagen dem Changelog-Autor NICHT vor. Bitte die Dateien
> (`[v5.22]` … `[v5.25]`) anhängen oder die Änderungen kurz nennen –
> dann werden die Einträge ergänzt.

- **v5.22:** _offen_
- **v5.23:** _offen_
- **v5.24:** _offen_
- **v5.25:** _offen_ (vom Nutzer als aktuellste Version genannt)

---

## v5.26 – Performance-Optimierung: weniger DOM-Arbeit, gleiches Verhalten

**Ziel:** Redundante Voll-Dokument-Scans und doppelte Observer-Verarbeitung entfernen,
ohne das sichtbare Verhalten zu ändern.

**Änderungen:**
- **Doppelte Observer-Initialisierung entfernt:** `TAG.initObservers()` +
  `TAG.processAll()` liefen in `init()` zweimal; der zweite Aufruf registrierte einen
  zweiten MutationObserver auf `document.documentElement`, sodass jede Mutation doppelt
  verarbeitet wurde. `initObservers()` ist jetzt idempotent (Guard `observersInitialized`);
  `runAll()` direkt darunter übernimmt die Verarbeitung.
- **`processAll()` aus dem Context-Loop:** `runAll()` rief den Voll-Dokument-Scan pro
  Context auf (bei Pagetual-Batches mit vielen Nodes = mehrfache identische Arbeit);
  jetzt läuft er einmal pro Batch. Das `dedupeContexts`-Ergebnis wird für den Haupt-Loop
  und die deferred `hideEmptyThumbSpans`-Prüfung wiederverwendet.
- **Inkrementeller Versteckt-Zähler:** Das TAG-Modul pflegt ein `Set` aller aktuell
  versteckten Elemente (`hideElement`/`restoreHiddenElements`) und exportiert
  `getHiddenCount()` (räumt verwaiste Einträge z.B. nach SPA-Navigation auf).
  `refreshBlacklistedSidebar()` zählt damit O(versteckt) statt eines Voll-Dokument-Scans.
- **Sidebar-Integration debounced:** Der `tryIntegrate`-MutationObserver in
  `setupSidebarIntegration()` läuft jetzt debounced (150 ms) + Early-Exit für bereits
  integrierte Sidebars – vorher: URL-Parse + ggf. DOM-Umbau bei JEDER Mutation.
- **Icon-Dedup:** `updateFavicon()` nutzt 4 eindeutige Konstanten
  (`ICON_POST`/`ICON_USER`/`ICON_PROFILE`/`ICON_FAVORITES`); `profile-name`/`profile-id`
  teilen denselben Daten-URI (vorher 5× je ~470 Zeichen dupliziert).

**Hinweis:** Datei minimal gewachsen (Guard + Zähler + Kommentare), Laufzeit-Arbeit
spürbar reduziert.

**Betroffen:** TAG-Modul (initObservers, hideElement, restoreHiddenElements, Export),
`runAll`, `refreshBlacklistedSidebar`, `setupSidebarIntegration`, `updateFavicon`.

---

## v5.27 – Aufräumen: toter Code entfernt + Werbe-Selektoren vereinheitlicht

**Ziel:** Toten Code aus der Standalone-Tag-Hider-Ära entfernen und die doppelt
gepflegten Werbe-Selektorlisten auf eine Quelle reduzieren.

**Änderungen:**
- **Tote CSS-Regeln entfernt:** `#r34_tag_hider_ui`, `#r34_tag_hider_ui_header` und
  `.r34-tag-action` (Styling der alten Standalone-Tag-Hider-UI, existiert nicht mehr)
  aus `GM_addStyle` gelöscht.
- **Ungenutzte Storage-Konstanten entfernt:** `K.uiVisible`, `K.uiPos`,
  `K.uiVisibleLegacy`, `K.uiPosLegacy` – nirgends mehr referenziert (Panel-Zustand
  läuft über `r34_button_visible`/`r34_button_pos` im Control-Panel).
- **Werbe-Selektoren vereinheitlicht:** `AD_SELECTORS` (direkt entfernte Stör-Container)
  und `AD_MARKERS` (Marker für die inline-flex-Prüfung) stehen jetzt zentral VOR den
  Styles; die CSS-Regel (`display:none`) und `removeAnnoyances()` erzeugen beide ihre
  Selektoren aus `AD_SELECTORS.join(', ')` statt sie doppelt zu pflegen. Ausgabe ist
  byte-identisch zur vorherigen hartkodierten CSS-Regel.

**Betroffen:** TAG-Modul (K, GM_addStyle), Styles-Block, neue Konstanten
`AD_SELECTORS`/`AD_MARKERS`, `removeAnnoyances`.

---

## Modul-Split (Entwicklungs-Infrastruktur – keine Versionsänderung)

**Ziel:** Die Einzeldatei in getrennte Module zerlegen, ohne das Laufzeit-Verhalten zu
ändern. Die gebaute Datei bleibt wie bisher Teil des Repos und wird direkt installiert.

**Änderungen:**
- `src/` mit 9 Modulen: `core.js` (Konstanten/Utils/Storage), `parser.js` (Regel-Logik),
  `tag-hider.js` (SmartSkip+), `features.js` (Thumbnails/Tweaks), `api.js` (API-Key/Restore),
  `sidebar.js`, `panel.js`, `init.js` (SPA-Maschine), `version.js` (Versionsnummer).
- `build.js` (esbuild) baut die Module zu `Rule34 Combined Scripts.js` und ÜBERSCHREIBT
  die Datei damit direkt im Projekt – die installierbare Datei wird weiterhin versioniert.
- **Automatische Versionserhöhung:** `npm run build` erhöht nach jedem erfolgreichen
  Build die Minor-Version in `src/version.js` (v5.27 → v5.28 → v5.29 …). Die
  Dateinamen-Konvention `[vX.Y]Rule34 Combined Scripts.js` entfällt damit als
  Versionsquelle – maßgeblich sind `src/version.js` + `@version` im Build.
- Tests: `test/parser.test.mjs` (26 Unit-Tests für den Regel-Parser),
  `tools/smoke-test.js` (Mock-Browser: gebautes Bundle vs. Git-Stand, inkl. `init()`),
  `tools/check-imports.mjs` (prüft Vollständigkeit aller Module-Imports).
- Der Regel-Parser ist jetzt isoliert testbar (pure Logik, kein DOM/GM nötig).
- Bekannte zirkuläre Kopplung `tag-hider.js` ↔ `sidebar.js` bleibt bewusst bestehen
  (nur Laufzeit-Zugriff, funktioniert mit dem Bundler).

**Betroffen:** Entwicklungs-Infrastruktur; `@version` wird automatisch erhöht.

---

## v5.28 – Erster Build mit neuem Workflow (keine Verhaltensänderung)

**Inhalt:** Inhaltlich identisch zu v5.27 – lediglich neu aus den `src/`-Modulen gebaut
(erster Build nach dem Modul-Split). Keine Funktions- oder Verhaltensänderungen.

**Hintergrund:**
- `npm run build` baut die Datei jetzt direkt aus `src/` und erhöht die Minor-Version
  automatisch (v5.28 → v5.29 → …).
- `npm run build -- --no-bump` (bzw. direkt `node build.js --no-bump`) baut, ohne
  die Version zu erhöhen – für lokales Testen.
- Verifiziert per Smoke-Test: gebautes Bundle verhält sich identisch zum vorherigen
  Stand (`init()` läuft, Observer/Toggle funktionieren gleich).

**Betroffen:** nur das Build-Artefakt `Rule34 Combined Scripts.js`; `@version` 5.28.

---

## v5.29 – CSS-Zentralisierung (src/css.js) + esbuild-Bundle-Stand

**Ziel:** Alle Styles an einer Stelle pflegen („auf einen Blick“) und das committete
Bundle dauerhaft auf den echten Build-Stand bringen, damit künftige Builds kleine,
lesbare Diffs erzeugen.

**Änderungen:**
- **Neu: `src/css.js` – zentrale CSS-Sammlung.** Alle Styles des Scripts als benannte
  Konstanten (`TAG_CSS`, `HEADER_CSS`, `PAGE_INDICATOR_CSS`, `BLACKLIST_CSS`,
  `PANEL_CSS`, `API_MODAL_CSS`). Jedes Feature importiert NUR seine Konstanten und
  injiziert sie per `GM_addStyle` genau dort, wo es aktiv wird (feature-gated:
  Header-Styles nur wenn der Header existiert, Panel-Styles nur im Control-Panel usw.).
- **`tag-hider.js`:** bisheriger `GM_addStyle`-Block durch `TAG_CSS`-Import ersetzt
  (Ausgabe byte-identisch verifiziert).
- **esbuild-Bundle-Stand:** Die installierbare Datei ist jetzt das echte Build-Artefakt
  (esbuild-Format). Der frühere, von Hand reformatierte Stand wurde einmalig durch den
  Build ersetzt und dieser Format-Diff committet – ab jetzt erzeugt jeder Build kleine
  Diffs, und die gebaute Datei wird nicht mehr von Hand editiert.
- **PANEL_CSS – `left`/`top`-`!important` (altes Panel, historisch):** Die Werte wurden in der ersten Version der
  Zentralisierung entfernt, weil sie das Drag-Handling des Panel-Buttons überschreiben
  (`r34_button_pos` und die Panel-Positionierung unter dem Button laufen über
  Inline-Styles, die gegen `!important` verlieren). Auf Wunsch des Users
  **wiederhergestellt** (feste Ausgangsposition 100px/1px) – das Drag-Handling setzt
  seine Inline-Styles jetzt aber ebenfalls mit `!important` (`setProperty`), damit der
  Button weiterhin verschiebbar bleibt und die gespeicherte Position wieder greift.
  Mit dem neuen Panel ist diese feste `left`/`top`-Vorgabe entfallen; der Button wird
  weiterhin per Inline-`!important` positioniert.

**Betroffen:** neu `src/css.js`; `tag-hider.js`, `features.js`, `panel.js`, `api.js`
(CSS-Importe); Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.29).

## v5.30 – Drei neue Features (aus der Favorites-Search-Gallery-Analyse übernommen)

**Ziel:** Drei Features aus der Analyse des "Rule34 Favorites Search Gallery"-Scripts nachbauen,
die OHNE dessen Backend-Server auskommen (reines rule34-HTML + Cookie + IndexedDB).

**Änderungen:**

1. **Blacklist auf fremden Profil-Favoriten-Seiten (TAG-Modul):**
   - Neu: `getOwnUserId()` (liest die `user_id`-Cookie), `isForeignFavoritesPage()`
     (erkennt `page=favorites&s=view&id=<andererUser>`), `getCookieBlacklistCompiled()`.
   - `processFavoritesPage()` wendet die eigene `tag_blacklist`-Cookie als zusaetzliche
     Wort-Regeln an – aber NUR auf fremden Favoriten-Seiten (rule34 markiert dort nichts als
     geblacklistet; auf der eigenen Seite uebernimmt rule34 das nativ).
   - Passende Posts werden wie Tag-Hider-Regeln versteckt (`hideElement` + Zaehler).
     Kein neuer Storage, keine neue Konfiguration.

2. **Favoriten-Marker auf Suchergebnis-Seiten (features.js):**
   - Neu: `loadFavoriteIds()` (liest den Favoriten-Cache des Rule34 Favorites Enhancers
     aus IndexedDB `R34FavDB`/`favoritesStore`/`allImagesPayload`), `getThumbPostId()`,
     `markFavoritedThumbs(ctx)`.
   - Bereits favorisierte Posts bekommen auf `page=post&s=list` einen roten Rahmen
     (box-shadow) – die IDs werden einmalig geladen und fuer alle Batches (inkl. Pagetual)
     gecacht (`data-r34-fav-marked`-Guard).
   - Neues Config-Flag `favoriteMarker` (Standard AN, Panel "Visual").

3. **Hover-Overlay mit Tag-Kategorien (neues Modul src/overlay.js):**
   - `setupThumbOverlay()`: Hover ueber einen Thumbnail laedt die Post-Seite einmalig
     (same-origin `fetch`, per Post-ID gecacht) und zeigt die Tags gruppiert nach
     Kategorie mit Farben (artist/copyright/character/metadata/deprecated/lore/general;
     general gekappt auf 12 + "+N").
   - Klick-Aktionen: Linksklick = Tag zur Suche hinzufuegen, Rechtsklick = als `-Tag`
     ausschliessen, Mittelklick = direkt suchen (Formular absenden).
   - Kategorien kommen per Post-Seiten-Scrape (`li.tag.tag-type-*`) – kein Backend noetig.
   - Neues Config-Flag `thumbOverlay` (Standard AN, Panel "Visual"); Styles zentral in
     `OVERLAY_CSS` (src/css.js).

**Betroffen:** TAG-Modul (processFavoritesPage + Helfer), features.js (markFavoritedThumbs),
neu src/overlay.js, css.js (OVERLAY_CSS), core.js (Config), panel.js (Visual), init.js;
Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.30).

## v5.31 – Eigener Infinite-Scroll (ersetzt Pagetual)

**Ziel:** Die Pagetual-Erweiterung durch einen eingebauten Infinite-Scroll ersetzen –
nachgeladene `&pid=`-Seiten per same-origin `fetch` + DOMParser, eingebettet in die
bestehende `runAll()`-Batch-Verarbeitung, mit RateLimiter und Pagetual-Hinweis.

**Änderungen:**
- **Neu: `src/infinite-scroll.js`** – `setupInfiniteScroll()`:
  - Scroll-Trigger (200 ms Throttle, 600 px vor Seitenende) laedt die naechste
    `&pid=`-Seite ((`currentPage + 1`) * 42) per same-origin `fetch` + DOMParser.
  - Die geparsten `span.thumb`-Elemente werden in `div.image-list` eingehängt –
    der bestehende MutationObserver/`runAll()` in init.js verarbeitet sie danach
    automatisch (Tag-Hider, Blacklist, Duplikat-Check, Favoriten-Marker,
    Lazy-Loading) – kein zweiter Scan noetig.
  - **RateLimiter** (1 Request gleichzeitig, 500 ms Mindestabstand) – angelehnt an
    die Favorites-Search-Gallery, damit rule34 nicht mit Requests ueberhaeuft wird.
  - **Ende-Erkennung:** leere Seite ODER nur bereits geladene Posts (rule34
    wiederholt auf `pid` > letzte Seite die letzte Seite) → "End of results".
  - **SPA-sicher:** Basis-URL wird bei jedem Scroll-Check aus `location.href`
    abgeleitet; bei Seitenwechsel (pushstate/popstate) wird der Zustand zurueckgesetzt.
  - **Pagetual-Deaktivierungs-Hinweis:** Wird Pagetual erkannt (`unsafeWindow.pagetual*`
    oder DOM-Marker `#pagetual-sideController`/`#pagetual_pageBar`/`#pagetual-preload`/
    `#pagetual-nextSwitch`/`#pagetual-picker`/`.pagetual_pageNum`), erscheint einmal
    ein Toast mit dem Hinweis, die Erweiterung zu deaktivieren (sonst laden beide parallel).
- **Config:** neues Flag `infiniteScroll` (Standard AN, Panel "Core").
- **CSS:** `INFINITE_SCROLL_CSS` in src/css.js (Statuszeile + Pagetual-Hinweis).

- **Bugfix (Hover-Overlay aus v5.30):** Der Post-Seiten-Scrape wurde robust gemacht:
  `GM.xmlHttpRequest` (gmRequest) statt `fetch` (zuverlaessiger im Userscript-Sandbox),
  Parser akzeptiert jetzt jede `#tag-sidebar`-Struktur (alle `li`, Name aus Anker,
  Kategorie aus `li`- oder Anker-Klasse, Fallback-Selektoren), Overlay zeigt sofort
  einen Lade-/Fehlerzustand statt stumm zu verschwinden, und ein Fetch-Dedup
  (inFlight-Map + `activePostId`) verhindert, dass Maus-Mikrobewegungen den Request
  abbrechen oder neu starten.
- **Bugfix (Overlay-Tags bei aktiver removeThumbTitles-Option):** Das Overlay
  liest die Tags jetzt direkt aus dem `alt`-Attribut der Thumbnails – rule34
  schreibt die Tags dorthin, waehrend das `title`-Attribut von der
  removeThumbTitles-Option entfernt wird (dort waren die Tags daher leer). Die
  Tags erscheinen sofort beim Hover (ohne Netzwerk), der Post-Seiten-Fetch
  ergaenzt sie danach nur noch um die Kategorien-Farben. Zusaetzlich wurde der
  Post-Seiten-Parser auf das echte rule34-Markup korrigiert: Die Sidebar
  enthaelt Kategorie-Header als `<li><h6>Kategorie</h6></li>` (werden jetzt
  ignoriert) und jedes Tag-LI hat zwei Anker – der erste ist der
  `?`-Wiki-Link, der zweite der Tag-Name (href mit `page=post`). Vorher
  landeten die Kategorie-Namen als Pseudo-Tags im Overlay und die echten
  Tags wurden durch den `?`-Filter verworfen.



**Betroffen:** neu `src/infinite-scroll.js`, css.js (INFINITE_SCROLL_CSS), core.js
(Config), panel.js (Core), init.js; Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.31).

---

## v5.32 – Blacklist-Storage aufgeräumt + geleerte Regeln bleiben leer (Bugfix)

**Ziel:** Den verwirrenden Storage (3 Enable- + 2 Rules- + 3 Legacy-Keys mit
kryptischen Namen) auf EINEN verständlichen Key konsolidieren und den Bug fixen,
dass geleerte Blacklist-Regeln nach einem Reload wieder auftauchten.

**Änderungen:**

1. **Bugfix – geleerte Regeln kamen zurück (TAG-Modul):**
   - Ursache: `loadRules()` fiel bei einem LEEREN Regel-Array in die
     Legacy-Migration + Cookie-Import zurück – `r34th_rules_v2`/`forbiddenTags`
     und der `tag_blacklist`-Cookie wurden bei jedem Start erneut importiert.
     Wer die Regeln leerte, hatte sie nach dem nächsten Laden wieder da.
   - Fix: Migration + Cookie-Import laufen nur noch, wenn der Rules-Key
     GAR NICHT existiert. Existiert er (auch leer), ist das eine bewusste
     Leerung des Nutzers und bleibt erhalten.

2. **Storage konsolidiert – EIN Key `r34th_config`:**
   - Vorher: `r34th_enabled`, `r34th_enabled_fav`, `r34th_enabled_fav2`
     (3 Enable-Keys), `r34th_rules_v3`, `r34th_rules_v3_fav` (2 Rules-Keys)
     plus Legacy `r34th_rules_v2`/`forbiddenTags`/`enabled`.
   - Jetzt: `r34th_config = { enabled: { main, fav }, rules: { main, fav } }` –
     ein Objekt, klar benannt (main = Suche/Listen, fav = Favoriten).
   - Einmalige Migration beim ersten Start übernimmt alle alten Werte
     (inkl. v1/v2-Legacy und Cookie-Seed) und löscht danach die alten Keys.

3. **Post-Ansicht & eigene Favoriten hart aus – jetzt auch sichtbar:**
   - `page=post&s=view&id=*` und `page=favorites&s=view&id=5598646` bleiben
     vollständig von SmartSkip+/Tag-Hider ausgenommen (Regeln greifen nicht,
     Toggle gesperrt) – alle anderen Features laufen dort normal weiter.
   - Panel zeigt auf diesen Routen den Toggle als „Locked 🔒“ (deaktiviert)
     plus Hinweistext; der Editor heißt jetzt „Tags“ statt „Tags/Posts“
     (Post-Ansicht hat keine Regeln), Favoriten-Editor bleibt „Favorites“.
   - Auf gesperrten Routen wird kein View-Observer mehr aufgebaut.

**Betroffen:** TAG-Modul (Storage, loadRules/saveRules, toggle, reloadForRoute,
openTagsEditor, openCookieDialog, initObservers), panel.js (Sperr-Hinweis),
build.js (@grant GM_deleteValue); Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.32).

---

## v5.33 – ESLint eingeführt + Lint-Fixes

**Ziel:** Statische Code-Analyse (eslint:recommended + `eqeqeq`) einführen und
alle 23 gemeldeten Funde beheben – keine Verhaltensänderung, nur striktere
Vergleiche und sauberere Catch-Blöcke.

**Änderungen (Entwicklungs-Infrastruktur):**
- **Neu: `eslint.config.mjs`** (Flat Config, ESLint 10) – `eslint:recommended`
  + `eqeqeq: ['error', 'always']`. Getrennte Globals: Browser + Userscript
  (`GM*`, `unsafeWindow`) für `src/`, Node für `build.js`/`tools`/`test`. Das
  gebaute Bundle ist vom Lint ausgenommen.
- **Neu: `npm run lint`**; devDependencies `eslint`, `@eslint/js`, `globals`.

**Lint-Fixes:**
- **`eqeqeq` (parser.js):** die beiden `== null`-Prüfungen bewusst NICHT zu
  `=== null` umgeschrieben (das hätte `undefined` nicht mehr abgefangen),
  sondern semantisch äquivalent auf `?? ''`.
- **`no-unused-vars` / `no-empty`:** alle unbenutzten `catch (e)` → optionale
  Catch-Bindings (`catch { … }`); der leere `catch (e) {}` in `features.js`
  (`updateFavicon`) → `catch { /* ignore */ }`. Betroffen: `tag-hider.js`,
  `features.js`, `api.js`, `overlay.js`, `infinite-scroll.js`,
  `tools/smoke-test.js`.
- Verifiziert: `npm run lint` Exit 0, alle Tests grün (Parser 26, Smoke,
  Imports).

**Betroffen:** Entwicklungs-Infrastruktur (ESLint) + Lint-Fixes in `src/`;
Build-Artefakt `Rule34 Combined Scripts.js` neu gebaut (@version 5.33).

---

## v5.34 – Overlay-Umbau, Tag-Hider-Fallback, Parser-Extraktion, Infinite-Scroll-Preloading + Favoriten

**Ziel:** Das Hover-Overlay bedienbarer machen (Overlay bleibt offen, Uploader sichtbar), den Tag-Hider unabhängig von `removeThumbTitles` machen, den Post-Seiten-Parser isoliert testbar machen und den Infinite-Scroll um Preloading + Favoriten-Seiten erweitern.

**Änderungen:**

1. **Overlay-Umbau (overlay.js + css.js):**
   - Linksklick fügt den Tag hinzu, schließt das Overlay aber NICHT mehr.
   - Rechtsklick (`contextmenu`) hängt den Tag als `-Tag` an (Ausschluss) und unterdrückt das Browser-Kontextmenü (`preventDefault`) – Overlay bleibt offen.
   - Mittelklick (`auxclick`) setzt den Tag ins Suchfeld und sendet das Formular direkt ab; ein `mousedown`-Guard unterdrückt das Mittelklick-Autoscroll.
   - Der Overlay-Kopf zeigt neben der Post-ID jetzt den Uploader als roten Klick-Link (`by <user>` → Profil in neuem Tab), geparst aus `#stats` („Posted … by“-Link mit `page=account&s=profile&uname=…`).

2. **Tag-Hider-Fallback (tag-hider.js):** `getThumbTags` liest die Tags jetzt aus `media.title || media.alt` – funktioniert damit auch bei aktivem `removeThumbTitles` (das `title` entfernt).

3. **Post-Seiten-Parser extrahiert (neu src/overlay-parser.js):** `extractSidebarTags(doc)` + `extractUploader(doc)` als pure Funktionen (+ `CATEGORY_COLORS`/`CATEGORY_ORDER`), ohne DOM-Globals am Modul-Load; `overlay.js` nutzt sie. Neuer Unit-Test `test/overlay-parser.test.mjs` (12 Fälle, echte rule34-Sidebar-Fixture via linkedom) – npm-Script `test:overlay`, neue Dev-Dependency `linkedom`.

4. **Infinite-Scroll (infinite-scroll.js):**
   - **Preloading:** die nächste Seite wird ab 2200px vor Seitenende im Hintergrund vorgeladen (`state.prefetched`); `loadMore` nutzt den Cache und lädt danach die übernächste Seite vor – flüssigeres Scrollen.
   - **Favoriten-Seiten:** `page=favorites&s=view` ist jetzt scrollbar (50/Seite); `parseFavoritesScripts()` parst die `posts[id]`-Scripts aus der Antwort in `window.__r34thFavCache`, damit der Tag-Hider die nachgeladenen Thumbs filtern kann.

**Betroffen:** overlay.js, css.js (OVERLAY_CSS), tag-hider.js, neu src/overlay-parser.js + test/overlay-parser.test.mjs, infinite-scroll.js, package.json (test:overlay, linkedom); Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.34).

---

## v5.36 – Seiten-Indikator zählt mit dem Infinite-Scroll mit + Pause-Toggle

**Ziel:** Beim Scrollen immer wissen, auf welcher Seite man ist (wie bei Pagetual): Der Seiten-Indikator (unten rechts) zeigt „Page X / Y“, zählt bei jedem nachgeladenen Block hoch und kann den Infinite-Scroll per Klick pausieren.

**Änderungen:**

1. **Indikator × Infinite-Scroll gekoppelt (features.js + infinite-scroll.js):** Der Indikator las seine Seitenzahl bisher aus dem `pid`-URL-Parameter bzw. `#paginator` – beides ändert sich beim Nachladen nicht. `infinite-scroll.js` meldet nach jedem erfolgreichen `loadMore` per Custom-Event `r34th:inf-state` die neue 1-basierte Seitenzahl; `updatePageIndicator` übernimmt sie und zeigt z. B. „Page 2 / 1552“, „Page 3 / 1552“, … Bei echter Navigation (neue `pid` im URL) hat die URL wieder Vorrang.

2. **Indikator wieder auf der Haupt-Galerie sichtbar (features.js):** Bisher wurde `#page-indicator` auf `page=post&s=list&tags=all` (die Haupt-Galerie) ausgeblendet – genau dort, wo der Infinite-Scroll am meisten genutzt wird. Die Ausblendung gilt jetzt nur noch auf Post-Ansichtsseiten.

3. **Pause-Toggle (features.js + infinite-scroll.js + css.js):** Linksklick auf den Pill pausiert den Infinite-Scroll – es werden keine neuen Seiten mehr geladen, und die Anzeige wechselt von „Page 1 / 1552“ auf „Page 1 = 1552“. Erneuter Klick entpausiert („/“ zurück) und prüft sofort die Scroll-Position, damit direkt weiter geladen wird. Bei Seitenwechsel wird die Pause automatisch aufgehoben; ein bereits laufender Request wird noch fertig geladen.

**Betroffen:** features.js (updatePageIndicator), infinite-scroll.js, css.js (PAGE_INDICATOR_CSS), tools/smoke-test.js (Mock: `window.dispatchEvent`); Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.36).

---

## v5.37 – Bugfix: Falsches „— End of results —“ bei Bot-Schutz-/Challenge-Seiten

**Problem (Bug):** Der Infinite-Scroll meldete nach einiger Zeit „— End of results —“, obwohl noch weitere Seiten existierten (z. B. „Page 53 / 2396“ mit ungeladenen Seiten).

**Diagnose:** rule34 blockt Request-Bursts gelegentlich mit Bot-Schutz/Challenge-Seiten, die mit **HTTP 200** ausgeliefert werden (Cloudflare-Challenge). Solche Antworten enthalten kein Listen-Markup (kein `div.image-list`/`#paginator`/`span.thumb`), sahen für die bisherige Ende-Erkennung aber genauso aus wie eine leere letzte Seite → falsches „Ende“, das bis zum Seitenwechsel hängen blieb.

**Fix (infinite-scroll.js):**
- `parseThumbs()` liefert jetzt zusätzlich `isList` – true nur, wenn die Antwort echtes Listen-Markup enthält (`div.image-list, #paginator, span.thumb`; gilt für Such- UND Favoriten-Seiten).
- `loadMore()` behandelt eine Antwort ohne Listen-Markup NICHT mehr als Ende, sondern wirft einen Fehler → normale Retry-Pfad-Statuszeile („⚠️ Load failed – scroll to retry“), der nächste Scroll versucht es erneut.
- Echte End-Erkennung (leere Seite oder nur bereits geladene Posts) bleibt unverändert.

**Betroffen:** src/infinite-scroll.js; Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.37).

---

## v5.38 – Automatischer Retry mit Backoff + Unit-Tests für die Ende-/Retry-Erkennung

**Ziel:** Nach einer Challenge-/Fehlerseite soll der Infinite-Scroll von selbst weitermachen (statt auf den nächsten Scroll zu warten) und die Ende-/Retry-Erkennung dauerhaft per Unit-Test abgesichert sein.

**Änderungen:**

1. **Automatischer Retry mit Backoff (infinite-scroll.js):** Schlägt eine geladene Seite fehl (Challenge, Bot-Schutz, Netzwerkfehler), versucht `loadMore()` jetzt bis zu **3 Mal** mit wachsendem Abstand (1000 / 2000 / 4000 ms, exponentiell: `backoffDelay(attempt)`), statt auf den nächsten Scroll-Event zu warten. Die Statuszeile zeigt „⚠️ Challenge – Retry in Xs…“. Nach dem letzten Versuch greift der weiche Fallback „⚠️ Load failed – scroll to retry“ – kein Endlos-Loop, der den Bot-Schutz weiter füttert.
   - Der Retry-Zähler wird bei jedem Erfolg und bei echtem Ende zurückgesetzt; Pause-Toggle und Seitenwechsel räumen einen laufenden Retry-Timer auf.
   - Scroll-Check und Preloading sind während eines laufenden Retrys gesperrt (kein Doppel-Fetch derselben Seite).

2. **Testbare Kernlogik extrahiert (infinite-scroll.js):** `parseThumbs()` und die neue pure Funktion `classifyLoadResult({ thumbs, isList, existingIds, newIds })` (→ `'retry'` / `'end'` / `'append'`) sind jetzt exportiert und unit-testbar; `loadMore()` nutzt sie.

3. **Neu: `test/infinite-scroll.test.mjs` (18 Tests, linkedom)** – Fixtures für echte Liste, leere letzte Seite, Duplikat-Seite (rule34 wiederholt die letzte Seite) und Challenge-Seite ohne Listen-Markup; sichert genau den v5.37-Bug ab („Challenge mit 0 Thumbs → retry, NICHT end“). Neues npm-Script `test:infinite`.

**Betroffen:** src/infinite-scroll.js, neu test/infinite-scroll.test.mjs, package.json (test:infinite); Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.38).

---

## v5.39 – webm/mp4/gif-Thumb-Hider in die Blacklist integriert

**Ziel:** Das Standalone-Script „[v0.2] rule34 - webm-Thumbs hider“ (Anim-Thumbs
wegblenden) läuft nicht mehr separat, sondern arbeitet jetzt wie die Tag-Regeln:
`Blacklist ON🟢` blendet webm/mp4/gif-Thumbs mit aus, `Blacklist OFF🔴` zeigt sie
wieder normal an. Für Ausnahmen gibt es eine Checkbox im „Edit blacklist rules“-Overlay.

**Änderungen:**

1. **Webm-Thumbs als Teil der Blacklist (tag-hider.js):**
   - `hideWebmThumb()` versteckt jedes `span.thumb` mit `img.webm-thumb` – über
     `hideElement()` (display:none + `data-r34th-hider-hidden="1"`), **nicht** per
     `.remove()`: nur so sind Toggle und Ausnahme-Checkbox verlustfrei umkehrbar
     (das alte Script hat die Elemente endgültig aus dem DOM entfernt).
   - Eingehängt in `processListPage()` und `processFavoritesPage()` – bewusst **vor**
     der Tag-Prüfung, weil Anim-Thumbs nicht immer verwertbare Tags in `alt`/`title`
     haben und sonst per `continue` übersprungen würden. Damit greift die Regel auch
     für nachgeladene Seiten (Infinite-Scroll / Pagetual).
   - Auf Favoriten-Seiten wird – wie bei den Tag-Regeln – der äußere
     Wrapper-`<span>` ausgeblendet, damit keine Lücke im Grid bleibt.
   - Die Thumbs zählen damit auch in `#blacklist-count` der Sidebar mit.

2. **Frühes CSS gegen den Lazy-Load-Flash (css.js + tag-hider.js):**
   - Neuer Export `WEBM_HIDE_CSS` (`span.thumb:has(img.webm-thumb)` +
     `img.webm-thumb` mit `display:none!important`) in einem eigenen
     `<style id="r34th-webm-hide">`. Ganz wie im alten Script verhindert das den
     Flash, bevor das Lazy-Image geladen ist.
   - Der Style wird nur befüllt, solange `shouldHideWebm()` true ist – beim
     Abschalten wird `textContent` geleert (ein dauerhaft injiziertes
     `!important` wäre sonst nicht rückgängig zu machen).
   - `reapply()` synchronisiert das CSS **vor** `restoreHiddenElements()`, damit
     wiederhergestellte Thumbs nicht im `!important` hängen bleiben.

3. **Ausnahme-Checkbox im Regeln-Overlay:**
   - `openTagsEditor()` bekommt `#r34th-show-webm` („Show webm/mp4/gif thumbnails
     even while the blacklist is active“). Haken = Thumbs bleiben sichtbar.
   - Gespeichert wird beim Save-Button im **eingefrorenen** Profil
     (`setShowWebmFor(prof, …)`), damit die Ausnahme bei SPA-Navigation nicht im
     falschen Profil landet.

4. **Storage:** `r34th_config` um `showWebm: { main, fav }` erweitert (pro Profil,
   wie `enabled`/`rules`). Bestandsconfigs ohne den Zweig bekommen beim Laden
   automatisch `{ main: false, fav: false }` – d.h. nach dem Update werden
   webm-Thumbs mitversteckt (Haken aus), was dem bisherigen Stand des
   Standalone-Scripts entspricht.

5. **Tests:** neu `test/tag-hider-webm.test.mjs` (40 Tests, linkedom) – prüft
   Standard-Verstecken, Toggle AUS/EIN, Ausnahme aus dem Storage, Checkbox im
   Overlay (Speichern + Wieder-Entfernen), Favoriten-Wrapper, Profil-Trennung und
   die Migration von Bestandsconfigs. Neues npm-Script `test:webm`.

**Betroffen:** src/tag-hider.js (Storage, hideWebmThumb, reapply, openTagsEditor),
src/css.js (WEBM_HIDE_CSS, Checkbox-Styles), neu test/tag-hider-webm.test.mjs,
package.json (test:webm); Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.39).

---

## v5.40 – Nachgeladene Posts behalten "Remove"-Link und posts[id]-Scripts

**Ziel:** Vom Infinite-Scroll nachgeladene Inhalte sollen im DOM genau so aussehen
wie serverseitig gerendert. Bisher wurden nur die nackten `span.thumb`-Elemente
übernommen – bei Favoriten-Seiten fehlten dadurch der **Remove-Button** und die
`<script>posts[id] = {tags, …}</script>`-Blöcke (Tags/Score) der nachgeladenen Posts.

**Änderungen:**

1. **Komplette Post-Container statt nur Thumbs (infinite-scroll.js):**
   `parseThumbs()` liefert jetzt zusätzlich `nodes` – die einzuhängenden Knoten in
   Original-Reihenfolge: der vollständige Post-Container (auf Favoriten-Seiten der
   äußere Wrapper-`<span>` mit `span.thumb`, `<br>` und "Remove"-Link; auf der
   normalen Liste der thumb selbst) plus das direkt folgende `posts[id]`-Script.
   Die Container-Erkennung ist identisch zu `removePostContainer()` in `features.js`,
   damit Löschen (Blacklist/Duplikate/leere Thumbs) und Nachladen dasselbe Ziel
   verwenden.
2. **Scripts laufen wieder (infinite-scroll.js):** Die aus dem `DOMParser`-Dokument
   übernommenen `<script>`-Elemente sind inert. `appendPostNodes()` legt sie deshalb
   im Live-Dokument neu an (`type` + `textContent`), damit `window.posts[<id>]` wie im
   Original-Markup befüllt wird (Overlay/Sidebar/Seiten-Skripte sehen Tags und Score).
   Existiert `posts` auf der Seite nicht, wird das Script nur als DOM-Parität
   eingehängt – kein `ReferenceError` im Seitenkonsole-Log.
   Wichtig für den Tag-Hider: Da die Scripts jetzt im DOM stehen, greift zusätzlich
   `parseFavScripts()` – der bestehende `window.__r34thFavCache`-Weg aus der Antwort
   bleibt unverändert erhalten.
3. **Nebeneffekt / Bezug zum Favorites Enhancer:** Der "Remove"-Button ist kein
   Enhancer-Element, sondern rule34-eigener Markup, der im Wrapper saß. Mit dem
   wiederhergestellten Wrapper erscheint er automatisch – und der dortige
   Delegated-Click-Hook (`favorites&s=delete`) erfasst die nachgeladenen Posts jetzt
   ebenfalls, sodass Removal-Queue/Cache stimmen. Am Favorites Enhancer war keine
   Änderung nötig.
4. **Tests:** `test/infinite-scroll.test.mjs` um Favoriten-Fixture erweitert
   (Wrapper + Remove-Link + `posts[id]`-Script) – prüft Knotenreihenfolge
   (Wrapper/Script je Post), Anzahl, Container-Inhalt und Script-Zuordnung.
   Jetzt 26 statt 18 Tests.

**Betroffen:** src/infinite-scroll.js, test/infinite-scroll.test.mjs;
Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.40).

---

## v5.41 – Bugfixes: Löschschutz für Thumbs mit Bild, Observer-Neuaufbau bei SPA-Navigation, Seiten-Indikator

**Ziel:** Drei Review-Funde beheben, die sich im Alltag als Datenverlust bzw. als
"Feature greift nach dem Seitenwechsel nicht mehr" bemerkbar machen – ohne
Verhaltensänderung an den übrigen Features.

**Änderungen:**

1. **`hideEmptyThumbSpans` löscht keine Thumbs mit Bild/Video mehr (features.js):**
   `isSpanEmpty()` prüfte nur "hat sichtbare Anker". Ein `span.thumb` mit Bild, aber
   ohne (oder nur mit verstecktem) Anker – z. B. ein Lazy-Platzhalter oder ein
   fehlgeschlagenes Laden – galt damit als leer und wurde über
   `removePostContainer()` **endgültig** entfernt (inklusive `posts[id]`-Script).
   Neu: Enthält der Span ein `img` oder `video`, gilt er nie als leer; die
   bisherige Prüfung greift nur noch für wirklich leere Container.

2. **Tag-Hider-Observer werden bei SPA-Navigation neu aufgebaut (tag-hider.js):**
   `initObservers()` registrierte den Observer einmalig für die **Start**-Route
   (`observersInitialized`). Startete man auf einer Post-Ansicht (dort gesperrt,
   also ganz ohne Observer), blieb die restliche Session über kein Tag-Hider-
   Observer aktiv; nach einem Wechsel Liste ↔ Favoriten lief der falsche Callback.
   Neu: `routeObserver` + `detachRouteObserver()`; `initObservers({ force: true })`
   hängt den alten Observer ab (inkl. Entfernen aus der zentralen
   `observers`-Liste) und baut den passenden für die aktuelle Route auf.
   `reloadForRoute()` ruft das nach `reapply()` auf.

3. **Seiten-Indikator: `totalPages` wird bei jeder Navigation neu gelesen (features.js):**
   Der Reset hing an `if (!getRoute().url.hash)` – eine Bedingung ohne Bezug zur
   Seitenzahl. Bei URLs mit Hash blieb die Gesamtseitenzahl der vorherigen Route
   stehen. Jetzt wird `totalPages` bei jeder echten Navigation unbedingt
   zurückgesetzt und aus dem aktuellen Paginator neu bestimmt.

**Betroffen:** src/features.js (`isSpanEmpty`, `updatePageIndicator`),
src/tag-hider.js (`initObservers`, `detachRouteObserver`, `reloadForRoute`);
Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.41).

---

## v5.44 – Geblockte Posts (rule34-Blacklist) lassen keinen leeren Thumb-Kasten mehr stehen

**Problem:** Seit v5.41 blieb bei deaktiviertem "Hide blacklisted" für Posts, die
rule34 über seine eigene ("overall") Blacklist ausblendet, ein leerer Kasten im
Grid stehen. Ursache: Der v5.41-Löschschutz in `isSpanEmpty()` behandelte **jedes**
`img` im Thumb als Inhalt. rule34 lässt bei einem geblockten Post den Thumb stehen
und versteckt Bild und/oder Anker per `.hide()` (`display:none`) bzw. setzt ein
Platzhalter-Bild (`img.blacklist-img` / `.../blacklisted.png`) ein – für
`hideEmptyThumbSpans()` war der Container damit "nicht leer". Mit aktivem
`hideBlacklisted` fiel das nicht auf, weil dieses Feature die Inhalte selbst
entfernt (bzw. per `BLACKLIST_CSS` ausblendet).

**Echtes Markup (am 2026-11-21 auf der Favoriten-Seite geprüft):**

```html
<span style="align-self: flex-start; display: grid; grid-template-rows: auto 10px;">
  <span class="thumb"><a id="p<id>" style="display: none;"><img src="…/thumbnail_….jpg?<id>"></a></span>
</span>
<script>posts[<id>] = { tags: "…" };</script>
```

Die Post-ID sitzt auf dem Anker (`a#p<id>`), nicht auf `span.thumb`; geblockt wird
per jQuery-`.hide()` auf genau diesem Anker. Das `img` bleibt dabei im DOM und
behält `display: inline` – nur inline gesetzte Styles (`hidden`-Attribut bzw.
`display:none` am Bild oder einem Vorfahren) zeigen den Block.

**Änderungen (features.js):**
- Neu: `isHiddenMedia()` prüft für ein `img`/`video`, ob es selbst oder ein Vorfahr
  (bis zum Thumb) per `hidden`-Attribut oder inline `display:none` unsichtbar ist
  – ohne `getComputedStyle`, weil der gemessene Mechanismus inline ist und der
  Pfad so keinen Layout-Flush auslöst.
- `isSpanEmpty()` wertet nur noch **sichtbare** Bilder/Videos als Inhalt. Sind alle
  Medien unsichtbar oder ausschließlich r34-Blacklist-Platzhalter
  (`SITE_BLACKLIST_IMG = 'img.blacklist-img, img[src*="blacklisted.png"]'`), greift
  wieder die normale Leer-Prüfung: `removePostContainer()` entfernt den Wrapper
  (`span[style*=grid]`) samt `posts[id]`-Script wie vor v5.41.
- Echte, sichtbare Bilder/Videos (Lazy-Platzhalter, fehlgeschlagene Ladevorgänge)
  schützen den Thumb unverändert – der Datenverlust-Schutz aus v5.41 bleibt.

**Verifikation am echten Markup:** Mit der Produktionslogik gegen die Live-Seite
geprüft – normales Thumb → `isSpanEmpty() === false` (kein Fehlalarm), mit
`display:none` auf `a#p<id>` → `true` (Wrapper + Script werden entfernt), nach dem
Zurücksetzen wieder `false`. `removePostContainer()` erkennt den Wrapper korrekt,
sein `nextElementSibling` ist das `posts[id]`-Script.

**Tests:** `test/features.test.mjs` um fünf Fälle erweitert, einer davon 1:1 das
echte Favoriten-Markup (Wrapper > `span.thumb` > `a#p<id>[display:none]`), jeweils
inkl. `posts[id]`-Script, dazu Platzhalterbild ohne Anker und echtes Bild mit
zusätzlichem verstecktem Link (16 statt 10 Checks).

**Betroffen:** src/features.js, test/features.test.mjs;
Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.44).

---

## v5.43 – Infinite-Scroll prüft die Scroll-Position nach SPA-Navigation (auch nach dem Content-Tausch)

**Problem:** Bei einer SPA-Navigation (`pushState`) blieb eine Liste, die bereits am
Seitenende stand, ohne Nachladen stehen. `onRouteChange()` setzte den Zustand zwar
zurück, prüfte aber nie die Scroll-Position – der nächste Batch startete erst beim
nächsten Scroll-Event. Zusätzlich ersetzt rule34 `#content` oft erst **nach**
`pushState`, sodass ein sofortiger Check noch die alte Seite messen würde.

**Änderungen (infinite-scroll.js):**
- **Sofortiger Check nach dem Reset:** `onRouteChange()` ruft nach
  `resetForRoute()` einmal `onScroll()` auf. `state.scrollCheckAt` wird vorher
  zurückgesetzt, damit der 200-ms-Scroll-Throttle den Check nicht verschluckt.
  Steht die neue Seite am (oder nahe am) Ende, läuft der normale Pfad
  (600-px-Schwelle → 250-ms-Debounce → `loadMore`).
- **Zweiter Check nach dem eigentlichen Content-Tausch:** Während der
  Route-Transition beobachtet ein `MutationObserver` `document.body`
  (childList/subtree) auf Content-Mutationen (`#content`, `div.image-list`,
  `span.thumb`), wartet eine Ruhephase von 150 ms ab und misst danach erneut.
  Reine Entfernungen (Abbau des alten Contents) werden ignoriert, eigene
  Nachlade-Knoten sind mit `data-r34th-inf-appended="1"` markiert und lösen
  keinen Re-Check aus. Nach dem Re-Check – oder nach
  `ROUTE_TRANSITION_MAX_WAIT_MS` als Fallback – wird der Observer abgehängt:
  kein dauerhafter Beobachter, kein Kreislauf.

**Betroffen:** src/infinite-scroll.js; Build-Artefakt `Rule34 Combined Scripts.js` (@version 5.43).

---

## Häufige Befehle (Entwicklung)

Kurzreferenz für den täglichen Workflow – alle Befehle im Projektordner `Rule34 Combined Scripts/`:

| Befehl | Wirkung |
|---|---|
| `npm install` | einmalig – holt esbuild + ESLint + linkedom + playwright-core (Dev-Dependencies) |
| `npm run build` | baut `Rule34 Combined Scripts.js` aus `src/` und erhöht die Minor-Version (v5.46 → v5.47); die neue Version landet direkt in Banner und Bundle |
| `npm run build -- --no-bump` | baut, ohne die Version zu erhöhen (lokales Testen) |
| `node build.js --watch` | baut einmal, dann bei jeder Änderung unter `src/` automatisch neu (Bump nur beim ersten Build) |
| `node build.js --help` | zeigt Hilfe zu allen Optionen |
| `npm run test:parser` | 26 Unit-Tests für den Regel-Parser (ohne DOM/GM) |
| `npm run test:overlay` | 12 Unit-Tests für den Post-Seiten-Parser (linkedom) |
| `npm run test:infinite` | 244 Unit-Tests für Infinite-Scroll, Page-Queue, Saved Searches und Performance-Watch (5 Dateien, linkedom) |
| `npm run test:webm` | 40 Unit-Tests für die webm-Thumb-Integration in die Blacklist (linkedom) |
| `npm run test:panel` | 143 Unit-Tests für das Control-Panel im Steamy34-Stil (Aufbau, 21 Schalter, Suche, Tuning, API-Key, Stats, SmartSkip+-Sync, Entwurf/Save/Esc, Alt+P/Rechtsklick) |
| `npm run test:full` | 127 Unit-Tests für Tuning, API-Key-Parsing/-Validierung und Viewed/Downloaded-Stats (linkedom) |
| `npm run test:features` | 16 Unit-Tests für DOM-Tweaks/Features (linkedom) |
| `npm run test:smoke` | Mock-Browser-Test: gebautes Bundle vs. Git-Stand |
| `npm run test:imports` | prüft, ob alle Module-Imports vollständig sind |
| `npm run test:brave` | Browser-E2E mit Brave Nightly (bzw. Playwright-Chromium-Fallback): 39 Prüfungen für Panel, Tuning, API-Key, FastView++ und Stats |
| `npm run lint` | ESLint – eslint:recommended + eqeqeq |

**Beispiele:**

```bash
npm run build                            # Release: bauen + Version 5.46 → 5.47
npm run build -- --no-bump               # nur bauen, Version bleibt unverändert
node build.js --watch                    # während der Entwicklung offen lassen
npm run test:parser && npm run test:overlay && npm run test:infinite && npm run test:webm && npm run test:panel && npm run test:full && npm run test:features && npm run test:smoke && npm run test:imports && npm run test:brave   # alles testen
```

**Hinweis:** Bei `npm run` müssen Argumente hinter `--` stehen (`npm run build -- --no-bump`),
sonst interpretiert npm sie als eigene Optionen. Direkt mit `node build.js --no-bump` entfällt das.

---

## Anhang A – Storage-Keys Übersicht

| Key | Typ | Bedeutung | Seit |
|---|---|---|---|
| `r34th_config` | GM | **EIN Key für alles:** `{ enabled: { main, fav }, rules: { main, fav }, showWebm: { main, fav } }` | v5.32 / v5.39 |
| `r34th_rules_v3`, `r34th_rules_v3_fav`, `r34th_enabled`, `r34th_enabled_fav`, `r34th_enabled_fav2`, `r34th_enabled_postview` | GM | **alte Keys** – bei der v5.32-Migration nach `r34th_config` überführt und gelöscht | Basis–v5.1 |
| `forbiddenTags`, `r34th_rules_v2`, `enabled` | GM | Legacy – nur Migration (Haupt-Profil), wird gelöscht | Basis |
| `r34_button_visible` | LS | Button + Overlay sichtbar? (Alt+P; Rechtsklick auf den Button setzt auf `false`) | Basis / neues Panel |
| `r34_button_pos` | LS | Position des Panel-Buttons (`left`/`top`) | Basis / neues Panel |
| `r34_header_fixed` | LS | Header angepinnt? | Basis |
| `r34_feature_flags` | LS | Feature-Flags (CONFIG) | Basis |
| `r34_saved_searches` | LS | Gespeicherte Suchen (JSON-Liste, älteste → neueste gespeichert; Panel zeigt neueste zuerst) | v5.45 |
| `r34_panel_tab` | SS | Zuletzt geöffnete Sektion im Panel | v5.45 (`test/New-UI-Panel`) |
| `r34_api_key`, `r34_user_id` | LS | API-Zugang | Basis |

(GM = GM_setValue/GM_getValue · LS = localStorage · SS = sessionStorage)

## Anhang B – Wichtige Konstanten & Attribute

- `FAVORITES_EXEMPT_IDS = ['5598646']` – Favoriten-IDs, auf denen SmartSkip hart aus ist (v5.1).
- `HIDDEN_ATTR = 'r34thHiderHidden'` → `data-r34th-hider-hidden="1"` (vom Tag-Hider versteckt).
- `PROCESSED_ATTR`, `PARSED_SCRIPT_ATTR`, `PARSED_SIGNATURE_ATTR` – Verarbeitungs-Guards.
- `WEBM_IMG_SELECTOR = 'img.webm-thumb'` + `<style id="r34th-webm-hide">` – webm/mp4/gif-Thumbs, an die Blacklist gekoppelt (v5.39).
- `r34thSmartSkip` – Guard auf `#blacklisted-sidebar` (1x integrieren).
- `r34th:saved-searches` – Window-Event nach Änderungen an `r34_saved_searches` (Panel aktualisiert die Liste).
- Panel-DOM (neues Panel): Button `.r34-panel-btn`, Overlay `.r34-panel-overlay#r34-panel-overlay`, Dialog `.r34-panel` (`role="dialog"`, `aria-modal="true"`); SmartSkip-IDs `#toggleSkip`, `#editTags`, `#importCookie`, `#skipLockedHint`.
- Sidebar-Farben: ON `rgb(72 239 67 / 43%)`, OFF `rgb(239 67 67 / 43%)`.