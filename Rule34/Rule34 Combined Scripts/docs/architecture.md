# Architektur & Abhängigkeiten – Rule34 Combined Scripts

> Stand: v5.49 (Branch `testing/Full-Fav-Combined`) · Quelle der Wahrheit ist `src/`
> (27 Module, per esbuild zu einer Einzeldatei gebaut). Der Abschnitt zum Control-Panel
> beschreibt das Steamy34-artige Einstellungsfenster inklusive Tuning, API-Key- und
> Google-Drive-Seite, FastView++, Viewed-/Downloaded-Stats, der integrierten
> Favorites-Enhancer-Module und `test:panel`; die übrigen Abschnitte dienen als Basis,
> um die Modul-Grenzen weiterzuentwickeln.

## Modulübersicht

| Modul | Importiert | Exportiert (Auswahl) | Rolle |
|---|---|---|---|
| `core.js` | — (Blatt) | `CONSTANTS`, `DEFAULT_CONFIG`, `CONFIG`, `getRoute`, `getPerPage`, `safeStorageGet/Set`, `readJson`, `observers`, `debounce`, `sleep`, `isTyping`, `gmRequest`, `buildApiUrl`, `AD_SELECTORS`, `AD_MARKERS`, … | Konstanten, Storage, Route-Parsing, Utils, zentrale Observer-Liste |
| `css.js` | — (Blatt) | `TAG_CSS`, `HEADER_CSS`, `PAGE_INDICATOR_CSS`, `BLACKLIST_CSS`, `PANEL_CSS`, `WEBM_HIDE_CSS`, `INFINITE_SCROLL_CSS`, `CLOUDFLARE_CSS`, `PERF_WATCH_CSS`, `OVERLAY_CSS`, `API_MODAL_CSS`, `FASTVIEW_CSS`, `STATS_CSS` | Reine CSS-Strings (Steamy34-Palette für Panel/Modale, FastView++, Stats-Marken) |
| `parser.js` | — (Blatt) | `normalizeTag`, `v2ToAst`, `astToText`, `walkTokens`, `parseRulesInput`, `compileRules`, `anyRuleMatches` | Regel-Parser (pur, getestet) |
| `version.js` | — (Blatt) | `VERSION` | Versionsnummer (zentral, auch für die Panel-Marke) |
| `page-queue.js` | — (Blatt) | `PageQueue`, `getPageQueue`, `loadPage`, `fetchPageWithTimeout`, `loadViaFrame`, `isCloudflareCheck`, `markCloudflarePassed`, `PAGE_KINDS`, `REQUEST_TIMEOUT_MS`, `BG_PER_MINUTE`, `CF_*` | Gemeinsame Fetch-Warteschlange (Background-Limit, Timeout, Frame-Fallback, Cloudflare-Pause) |
| `overlay-parser.js` | — (Blatt) | `extractSidebarTags`, `extractUploader`, `CATEGORY_COLORS`, `CATEGORY_ORDER` | Post-Seiten-/Uploader-Parser (pur, linkedom-getestet) |
| `tag-hider.js` | `core`, `parser`, **`sidebar`**, `css` | `TAG` (IIFE-Objekt) | SmartSkip+/Tag-Hider: Regeln, Cache, Verstecken, Toggle |
| `sidebar.js` | **`tag-hider`**, `core` | `setupSidebarIntegration`, `refreshBlacklistedSidebar` | Blacklisted-Sidebar (Anzeige + Auto-Create) |
| `panel.js` | `tag-hider`, `core`, `css`, `saved-searches`, `version`, `api`, `tuning`, `fav-scan`, `fav-storage`, `fav-ui`, `fav-drive` | `setupControlPanel` | Einstellungsfenster im Steamy34-Stil (Button, Overlay, Dialog, Sektionen, Suche, Tuning, API-Key & Drive, Favorites) |
| `features.js` | `core`, `css` | `hideBlacklisted`, `removeDuplicateThumbnails`, `removeAnnoyances`, `fixPaginatorLinks`, `removePidParameter`, `setNativeLazyLoading`, `removeThumbTitle`, `hideEmptyThumbSpans`, `cleanupFavoritesArtifacts`, `updateFavicon`, `updatePageIndicator`, `setupFavoriteOnHover`, `setupCollapsibleHeader`, `dedupeContexts`, `markFavoritedThumbs` | DOM-Tweaks/Features |
| `api.js` | `core`, `css` | `handleOptionsPage`, `checkApiKey`, `restoreDeletedPost`, `parseApiKeyInput`, `getStoredCredentials[Sync]`, `saveApiCredentials`, `removeApiCredentials`, `validateCredentials` | API-Key-Verwaltung/Restore |
| `overlay.js` | `css`, `page-queue`, `overlay-parser` | `setupThumbOverlay` | Hover-Overlay |
| `saved-searches.js` | `core` | `getSavedSearches`, `saveSearch`, `removeSavedSearch`, `saveCurrentSearch`, `isSearchSaved`, `labelForSavedSearch`, `currentSearchUrl`, `notifySavedSearchesChanged` | Gespeicherte Suchen in `r34_saved_searches` + Event `r34th:saved-searches` |
| `tuning.js` | `core` | `TUNING_KEY`, `TUNING_DEFAULTS`, `TUNING_LIMITS`, `normalizeTuning`, `loadTuning`, `saveTuning` | Infinite-Scroll-Tuning in `r34_scroll_tuning` (LocalStorage) |
| `infinite-scroll.js` | `core`, `parser`, `css`, `page-queue`, `cloudflare`, `saved-searches`, `tuning` | `setupInfiniteScroll`, `fetchPageWithTimeout` (+ Test-Helfer) | Eigener Infinite-Scroll (Nachladen, Parken, Retry/Backoff, Scroll-Rechecks, Tuning) |
| `stats.js` | `core`, `css` | `VIEWED_KEY`, `DOWNLOADED_KEY`, `UNSEEN_KEY`, `STATS_REV_KEY`, `STATS_LIMIT`, `loadViewed`, `loadDownloaded`, `getUnseen`, `isViewed`, `isDownloaded`, `isSeen`, `saveViewed`, `flushStats`, `rememberView`, `rememberDownload`, `setViewed`, `thumbPostId`, `markThumbs`, `trackCurrentPost`, `setupStatsTracking`, `resetStatsCache`, `touchedNow` | Viewed/Downloaded-Listen (GM), Legacy-Übernahme, Thumbnail-Marken, Download-Hooks |
| `fastview.js` | `core`, `css`, `api`, `stats` | `setupFastView`, `preferWimgForImages` | FastView++ (Rechtsklick-Overlay, Navigation, Download) |
| `cloudflare.js` | `page-queue`, `css` | `setupCloudflareUi`, `cloudflareInline`, `cloudflarePassed`, `showCloudflarePill`, `hideCloudflarePill`, `openCloudflarePanel` | Cloudflare-Challenge-Erkennung, Pause-Pill und Hinweis-UI |
| `support.js` | `css` | `setupPerformanceWatch`, `evaluateHealth`, `HEALTH_LIMITS` | Performance-/Health-Watch |
| `fav-core.js` | `core`, `api` | `FAV_DEFAULTS`, `loadFavState`, `apiFetch`, `makeRateLimiter`, `renderPostNodes`, … | Favorites-Enhancer-Kern (portiert, flat in `src/`) |
| `fav-storage.js` | `fav-core` | `openDb`, `saveFavoritesCache`, `loadFavoritesCache`, `saveScanProgress`, `loadScanProgress`, `clearScanProgress`, `enqueueAdditional`, … | IndexedDB `R34FavDB/favoritesStore` (`allImagesPayload`, `scanPartial`) + LocalStorage-Queues |
| `fav-api.js` | `fav-core`, `fav-storage`, `core`, `api` | `fetchAllFavorites`, `fetchFavoritePage`, `enrichMissingScores`, `mergeFavoriteData` | Favoriten-Seiten laden, Score-Nachtrag per rule34-API (nur mit Panel-Credentials via `getStoredCredentials`) |
| `fav-drive.js` | — (Blatt) | `DRIVE_CLIENT_ID_KEY`, `normalizeClientId`, `loadDriveClientId`, `saveDriveClientId`, `removeDriveClientId`, `isDriveConfigured`, `uploadBackup`, `downloadBackup`, … | Google Drive (GIS-Token, Scope `drive.file`, `r34-favorites-*.json`); Client-ID in `localStorage: driveClientId` |
| `fav-highlight.js` | `fav-core`, `core` | `highlightFavs`, `refreshFavoriteHighlights`, `setupFavoriteHighlight` | Roter Rahmen + `opacity` auf Favoriten-Thumbs (MutationObserver auf `#content` erfasst auch Infinite-Scroll-Blöcke `div.image-list.r34th-page-block`), `addFav`-Hook (guarded `unsafeWindow`), Live-Update |
| `fav-ui.js` | `fav-core`, `fav-storage`, `fav-scan`, `fav-drive`, `css` | `setupFavToolbar`, `openExportDialog`, `openImportDialog`, `updateCachePanel`, … | Toolbar `#r34-fav-toolbar`, Fortschritt, Cache-Panel, Export-/Import-Dialoge (`.r34-fav-modal-overlay`, Esc) |
| `fav-scan.js` | `fav-core`, `fav-storage`, `fav-api`, `fav-ui`, `core` | `setupFavoritesEnhancer`, `refreshFavoritesRoute`, `scan`, `retryFailedPages`, `cancelScan`, `setAutoScanInterval`, `getAutoScanInterval` | Integration/Orchestrierung: Scan, Resume, Retry, Auto-Scan (`localStorage: autoScan`) |
| `init.js` | `core`, `tag-hider`, `features`, `api`, `panel`, `sidebar`, `overlay`, `infinite-scroll`, `cloudflare`, `support`, `fastview`, `stats`, `fav-highlight`, `fav-scan` | — (Entry) | SPA-Maschine, Mutation-Observer, Orchestrierung, Favorites-Route-Hooks |

## Abhängigkeitsgraph

```mermaid
graph TD
    init["init.js (Entry)"]
    core["core.js"]
    css["css.js"]
    parser["parser.js"]
    version["version.js"]
    pagequeue["page-queue.js"]
    overlayparser["overlay-parser.js"]
    tag["tag-hider.js"]
    sidebar["sidebar.js"]
    panel["panel.js"]
    features["features.js"]
    api["api.js"]
    overlay["overlay.js"]
    inf["infinite-scroll.js"]
    saved["saved-searches.js"]
    cf["cloudflare.js"]
    support["support.js"]
    tuning["tuning.js"]
    stats["stats.js"]
    fastview["fastview.js"]
    favscan["fav-scan.js"]
    favui["fav-ui.js"]
    favdrive["fav-drive.js"]

    init --> core
    init --> tag
    init --> features
    init --> api
    init --> panel
    init --> sidebar
    init --> overlay
    init --> inf
    init --> cf
    init --> support
    init --> fastview
    init --> stats
    init --> favscan
    init --> favhighlight["fav-highlight.js"]

    favscan --> favcore["fav-core.js"]
    favscan --> favstorage["fav-storage.js"]
    favscan --> favapi["fav-api.js"]
    favscan --> favui
    favui --> favcore
    favui --> favstorage
    favui --> favdrive
    favui -->|openExportDialog/openImportDialog| favscan
    favapi --> favcore
    favapi --> favstorage
    favapi -->|getStoredCredentials| api
    favstorage --> favcore
    favdrive --> favcore

    tag --> core
    tag --> parser
    tag -->|refreshBlacklistedSidebar| sidebar
    tag --> css

    sidebar --> core
    sidebar -->|TAG| tag

    panel --> core
    panel --> css
    panel -->|TAG| tag
    panel --> saved
    panel --> version
    panel --> api
    panel --> tuning
    panel --> favscan
    panel --> favstorage
    panel --> favui
    panel --> favdrive

    features --> core
    features --> css

    api --> core
    api --> css

    overlay --> css
    overlay --> pagequeue
    overlay --> overlayparser

    inf --> core
    inf --> parser
    inf --> css
    inf --> pagequeue
    inf --> cf
    inf --> saved
    inf --> tuning

    tuning --> core
    stats --> core
    stats --> css
    fastview --> core
    fastview --> css
    fastview --> api
    fastview --> stats

    cf --> pagequeue
    cf --> css

    saved --> core
    support --> css

    linkStyle 12 stroke:#d00,stroke-width:2px
    linkStyle 15 stroke:#d00,stroke-width:2px
```

ASCII-Fallback (direkte Importe, ohne Blatt-Knoten links):

```
init.js (Entry)
 ├─▶ core.js
 ├─▶ tag-hider.js ──▶ core, parser, css
 │                    └─▶ sidebar.js (ZYKLUS) ──▶ core
 │                                          └─▶ tag-hider.js (ZYKLUS)
 ├─▶ features.js ──▶ core, css
 ├─▶ api.js ──▶ core, css
 ├─▶ panel.js ──▶ tag-hider, core, css, saved-searches, version, api, tuning
 ├─▶ sidebar.js ──▶ tag-hider, core
 ├─▶ overlay.js ──▶ css, page-queue, overlay-parser
 ├─▶ infinite-scroll.js ──▶ core, parser, css, page-queue, cloudflare, saved-searches, tuning
 ├─▶ cloudflare.js ──▶ page-queue, css
 ├─▶ support.js ──▶ css
 ├─▶ fastview.js ──▶ core, css, api, stats
 └─▶ stats.js ──▶ core, css

saved-searches.js ──▶ core.js
tuning.js ──▶ core.js

Favorites-Enhancer (zusätzlich zu init):
fav-core.js ──▶ core, api
fav-storage.js ──▶ fav-core
fav-api.js ──▶ fav-core, fav-storage, api (getStoredCredentials)
fav-drive.js ──▶ (Blatt; fetch/GIS, localStorage driveClientId)
fav-highlight.js ──▶ fav-core, core
fav-ui.js ──▶ fav-core, fav-storage, fav-drive, css, fav-scan (openExportDialog/openImportDialog – Laufzeit-Zyklus)
fav-scan.js ──▶ fav-core, fav-storage, fav-api, fav-ui, core
panel.js ──▶ fav-scan, fav-storage, fav-ui, fav-drive
init.js ──▶ fav-scan, fav-highlight
```

## Zirkuläre Kopplung: `tag-hider.js` ↔ `sidebar.js`

Dies ist einer von zwei ESM-Import-Zyklen im Projekt (im README bewusst dokumentiert).
Der zweite ist `fav-ui.js` ↔ `fav-scan.js`: `fav-ui` holt `openExportDialog`/
`openImportDialog` aus `fav-scan` (Re-Export), `fav-scan` holt UI-Helfer wie
`createHeaderUI`/`displayScanStatus` aus `fav-ui`. Auch dieser Zyklus greift nur
zur Laufzeit und ist mit dem Bundler geprüft.

```
tag-hider.js ──import refreshBlacklistedSidebar──▶ sidebar.js
sidebar.js   ──import TAG────────────────────────▶ tag-hider.js
```

**Wer ruft wen auf (alles nur zur Laufzeit):**

- `tag-hider.js` → `refreshBlacklistedSidebar()` in
  - `reapply()` (nach Toggle/Regel-Save)
  - `initObservers()` (einmal nach Initial-Scan, Liste & Favoriten)
- `sidebar.js` → `TAG.*` in
  - `refreshBlacklistedSidebar()`: `TAG.getEnabled()`, `TAG.getHiddenCount()`
  - `createBlacklistedSidebar()`: `TAG.toggle()`, `TAG.openRules()`
  - `setupSidebarIntegration()`: `TAG.isRouteLockedOff()`

**Warum das funktioniert (und nicht zusammenbricht):**

1. Beide Module greifen erst **zur Laufzeit** auf die Exports des anderen zu —
   niemals auf Top-Level-Ebene während der Modul-Evaluierung.
2. `TAG` ist ein `const`, der in `tag-hider.js` per IIFE initialisiert wird; die
   IIFE ruft beim Evaluieren nur `GM_addStyle(TAG_CSS)` auf, **nicht** die
   Sidebar-Funktion.
3. ESM liefert **Live-Bindings**: Evaluiert die Engine `tag-hider.js`, wertet sie
   zuerst `sidebar.js` aus (Depth-first). `sidebar.js` referenziert `TAG` nur
   innerhalb von Funktionskörpern und läuft deshalb vollständig durch, obwohl
   `TAG` noch nicht initialisiert ist. Erst danach wird `TAG` gesetzt; spätere
   Aufrufe sehen den fertigen Wert.

## Control-Panel (`panel.js`) – neues Steamy34-Fenster

`setupControlPanel()` baut kein schwebendes Panel mehr auf, sondern einen schwebenden
Auslöser plus zentriertes Einstellungsfenster:

- **Button `.r34-panel-btn`** („⚙ R34 Panel“): frei verschiebbar über `mousedown` +
  `setProperty(..., 'important')`; Position in `r34_button_pos`. Klick öffnet/schließt
  das Fenster; `aria-controls="r34-panel-overlay"` und `aria-expanded` spiegeln den
  Zustand.
- **Overlay `.r34-panel-overlay#r34-panel-overlay`** (fix positioniert, startet mit
  `display:none`) und **Dialog `.r34-panel`** (`role="dialog"`, `aria-modal="true"`,
  `tabindex="-1"`). Auf schmalen Viewports klappt die linke Navigation nach oben um.
- **Sektionen:** **Core** (`favoriteOnMouse`, `removeDuplicates`, `removeAnnoyances`,
  `fixPaginatorLinks`, `removePidParameter`, `restoreDeletedPost`, `infiniteScroll`),
  **Performance** (`nativeLazyLoading`), **Visual** (`collapsibleHeader`,
  `hideBlacklisted`, `hideEmptyThumbSpans`, `faviconChanger`, `pageIndicator`,
  `removeThumbTitles`, `cleanupFavoritesArtifacts`, `favoriteMarker`, `thumbOverlay`,
  `fastView`), **Viewed & downloaded** (`trackViewed`, `trackDownloaded`, `thumbMarks`),
  **Favorites** (`favoritesEnhancer`, `favHighlight`, `favGallery` + Aktionen/Status/
  Auto-Scan), **Infinite scroll** (Tuning-Felder + `parkEnabled`/`pageDividers`),
  **API key & Drive** (rule34-Key und Google-Drive-Client-ID, speichern sofort),
  **SmartSkip+**, **Saved searches**, **Help**.
  Fehlende `DEFAULT_CONFIG`-Keys ergänzt die Gruppierung automatisch in Core.
  Insgesamt 24 Feature-Flags.
  Feature-Zeilen (`.r34-panel-row[data-key]`) nutzen Switches (`.r34-sw`).
- **Infinite scroll (Tuning):** Zahlenfelder `loadDistance` (600), `preloadDistance`
  (2200), `parkDistance` (4000) + Schalter `parkEnabled`/`pageDividers`; Save schreibt
  sie über `saveTuning()` in `r34_scroll_tuning` (LocalStorage, Grenzen 0–5000 /
  0–10000 / 0–20000 px). `infinite-scroll.js` liest sie beim Start per `loadTuning()`.
- **API key & Drive:** Die rule34-Karte akzeptiert die komplette Zeile
  (`&api_key=…&user_id=…`) oder den reinen Key plus gespeicherte User-ID
  (`parseApiKeyInput`); Save testet nicht, sondern speichert (`saveApiCredentials` in
  GM); „Test the key“ prüft gegen `api.rule34.xxx` (`validateCredentials`); „Remove key“
  löscht beide GM-Keys. Die Drive-Karte (`#r34-panel-drive-card`) nimmt die eigene
  OAuth-Client-ID (`normalizeClientId` validiert `…apps.googleusercontent.com`),
  speichert in `localStorage: driveClientId` (`saveDriveClientId`/`removeDriveClientId`
  aus `fav-drive.js`) und zeigt den Status. Beide Karten sind nicht Teil des Entwurfs
  und speichern sofort.
- **Favorites-Enhancer:** `init.js` startet `setupFavoritesEnhancer()` /
  `setupFavoriteHighlight()` abhängig von `favoritesEnhancer`/`favGallery`/`favHighlight`;
  `refreshFavoritesRoute()` und `refreshFavoriteHighlights()` laufen bei URL-Wechseln.
  Die Sektion zeigt Cache-Status (`loadFavoritesCache()`), steuert `scan()`,
  `retryFailedPages()`, `cancelScan()`, `setAutoScanInterval()` sowie Export/Import.
  `markFavoritedThumbs()` in `features.js` wird übersprungen, wenn
  `favoritesEnhancer && favHighlight` aktiv ist (kein Doppelrahmen). `favHighlight`
  besitzt den roten Rahmen und ignoriert das alte `borderFavs` des Standalone-Scripts.
  **Route-Ownership:** Die Favoriten-Seite (`favorites/s=view`) gehört dem Infinite
  Scroll (solange `infiniteScroll` an ist) und dem Enhancer gemeinsam: `isScrollable()`
  in `infinite-scroll.js` liefert für Favoriten weiterhin `true`, sodass weitere
  `pid`-Seiten nachgeladen werden. Übernimmt die Enhancer-Galerie die Liste
  (Sortieren/Suchen/Import), feuert `renderResultsToGalleryChunked()` in `fav-ui.js`
  das Event `FAV_GALLERY_EVENT` (`r34th:fav-gallery-rendered`, definiert in `core.js`);
  `infinite-scroll.js` setzt daraufhin
  `galleryOwnsPage`, bricht die Route-Arbeit ab und pausiert bis zum nächsten
  Routenwechsel/Reload (`resetForRoute` setzt den Flag zurück).
  `renderResultsToGalleryChunked()` rendert nur bei `getRoute().isFavoritesView` (gleiche
  Routen-Erkennung wie Infinite Scroll/Panel; `getPageType()` in `fav-core.js` parst
  die Query-Parameter ebenfalls in beliebiger Reihenfolge), damit ein Import/Scan auf
  einer Suchliste die rule34-Ergebnisse nicht ersetzt.
  Visibility-/Delete-Listener, Auto-Scan und Scan-Rendering hängen an
  `favPageActive`; `refreshFavoritesRoute()` stoppt Timer und Scan, sobald die Route
  keine Favoriten-Seite mehr ist, und `requireFavPage()` im Panel prüft die aktuelle
  Route zusätzlich zum gespeicherten `state.userId`.
- **FastView++ & Stats:** `init.js` startet `setupFastView()` bei `CONFIG.fastView` und
  `setupStatsTracking()` bei `trackViewed`/`trackDownloaded`/`thumbMarks`; pro Batch
  markiert `markThumbs(ctx)` die Thumbnails, die Post-Ansicht zählt über
  `trackCurrentPost()` als viewed. FastView++ öffnet per Rechtsklick `.r34-fv-view`,
  nutzt die API nur mit gespeichertem Key und meldet Öffnen/Download an `stats.js`.
- **Suche:** Index aus Feature-Labels/Beschreibungen und Panel-Aktionen; Treffer
  (`.r34-panel-hit`) springen zur Sektion, scrollen die Zeile ins Sichtfeld und
  markieren sie kurz (`.r34-panel-flash`).
- **Entwurf & Speichern:** Beim Öffnen werden die Schalter aus `CONFIG` befüllt
  (`syncDraft()`); Änderungen setzen den Hinweis `.r34-panel-dirty`. **Cancel**/X
  schließen ohne Schreiben, **Save & reload** speichert alle `DEFAULT_CONFIG`-Flags
  nach `r34_feature_flags` und ruft `location.reload()`. Bei ungespeicherten Änderungen
  verlangt **Esc** (und Klick auf den Hintergrund) eine zweite Bestätigung innerhalb
  von 4 s. Solange ein Regel-/Cookie-/Cloudflare-Dialog (`.r34-modal-overlay`,
  `#r34th-cf-overlay`) offen ist, ignoriert das Panel Esc (die Dialoge selbst haben
  keinen Esc-Handler). Ein offenes Suchfeld leert Esc ebenfalls zuerst.
- **Scroll-Lock & Fokus:** Solange das Fenster offen ist, bleibt
  `document.body.style.overflow` auf `hidden`; Schließen stellt den vorherigen Wert
  wieder her. Fokus geht auf den Dialog und beim Schließen zurück auf den Button. Die
  aktive Sektion wird in `sessionStorage` unter `r34_panel_tab` gemerkt.
- **SmartSkip+-Brücke:** Die SmartSkip+-Seite enthält `#toggleSkip`, `#editTags`,
  `#importCookie` und `#skipLockedHint`. Sie wird erst beim Aktivieren der Sektion in
  den Dialog gehängt; `showSection()` ruft danach `TAG.updatePanelState()` auf (ebenso
  `openPanel()` und der Abschluss von `setupControlPanel()`). `TAG.updatePanelState()`
  liest die IDs aus dem Dokument und ist ohne sie ein No-op.
- **Saved searches:** Die Sektion liest `getSavedSearches()`/`labelForSavedSearch()` aus
  `saved-searches.js`, entfernt Einträge über `removeSavedSearch()` und hört auf das
  Event `r34th:saved-searches`. Die Marke zeigt `VERSION` aus `version.js`.
- **Sichtbarkeit:** **Alt+P** blendet Button + Overlay ein/aus und schreibt
  `r34_button_visible`. **Rechtsklick nur auf `.r34-panel-btn`** entfernt Button und
  Overlay und setzt `r34_button_visible = 'false'`; `.r34-panel` selbst hat keinen
  `contextmenu`-Handler. Alt+P holt beides zurück.
- **Panel-Test:** `test/panel.test.mjs` (`npm run test:panel`, **178 Prüfungen**,
  linkedom + gemockte GM-/Storage-APIs) pinnt diese DOM-/Verhaltensverträge:
  Button/Overlay/Dialog, Sektionen und 24 Schalter, Suche, Tuning, API-Key- und
  Drive-Client-ID-Ablauf, Favorites-Sektion, SmartSkip+-Sync inkl. Sperr-Routen, Saved
  searches, Entwurf/Cancel/Save/Esc, Scroll-Lock, Drag-Position, Alt+P sowie Rechtsklick
  auf den Button. Dass ein Rechtsklick auf `.r34-panel` nichts tut, folgt aus dem Code
  (kein Handler), nicht aus einem eigenen Testfall. `tools/check-imports.mjs` mappt die
  neuen Module/Exports (inkl. `as`-Aliasen). Dazu kommen
  `test/full-combined.test.mjs` (`npm run test:full`, 127 Prüfungen),
  `test/favorites-integration.test.mjs` (`npm run test:favs`, 104 Prüfungen inkl. Infinite-Scroll-Seitenblock/Highlight),
  `test/infinite-scroll-setup.test.mjs` (70 Prüfungen inkl. Favoriten-Handoff/Routenwechsel)
  und die Browser-E2E-Prüfung `tools/brave-e2e.mjs` (`npm run test:brave`,
  72 Prüfungen inkl. rotem Rahmen im nachgeladenen Favoriten-Block und nach SPA-Content-Tausch).

## Versteckte Kopplung über das DOM (kein Import)

Zusätzlich zum Import-Zyklus gibt es eine **stille** Kopplung, die ein
Dependency-Graph allein aus `import`-Zeilen nicht zeigt:

- `tag-hider.js` schreibt direkt in das Panel-DOM, das `panel.js` aufgebaut hat:
  `updatePanelState()` liest `document.getElementById('toggleSkip')` und
  `document.getElementById('skipLockedHint')` und setzt Text/Zustand/Hinweis — **ohne**
  `panel.js` zu importieren.
- `panel.js` importiert umgekehrt `TAG` und ruft `TAG.toggle()`,
  `TAG.openRules()`, `TAG.openCookie()`, `TAG.updatePanelState()` auf.
- **Neu seit dem Steamy34-Panel:** `panel.js` baut alle Sektionsseiten getrennt auf und
  hängt nur die aktive Seite in `.r34-panel-body` ein (`body.appendChild(pages[id])`).
  Während einer anderen Sektion ist `#toggleSkip` deshalb nicht im Dokument; ein
  `TAG.updatePanelState()`-Aufruf von außen läuft dann ins Leere. `showSection()` ruft
  `TAG.updatePanelState()` direkt nach dem Einhängen der Seite erneut auf, sodass der
  Toggle beim Wechsel zur SmartSkip+-Sektion (und beim Öffnen) wieder synchron ist.

```
panel.js ──import TAG──▶ tag-hider.js                  (Import-Kante, eine Richtung)
tag-hider.js ──schreibt #toggleSkip/#skipLockedHint──▶ panel-DOM  (DOM-Kante, unsichtbar)
panel.js ──showSection(): TAG.updatePanelState()──▶ tag-hider.js  (Resync nach Mount)
```

Diese DOM-Kopplung ist fragiler als ein Import, weil sie von den konkreten IDs
`#toggleSkip` und `#skipLockedHint` abhängt — bricht eine ID oder baut `panel.js` das
Markup um, schlägt `updatePanelState()` still fehl. `test/panel.test.mjs` (`test:panel`)
deckt die IDs und den Sync nach Sektionswechsel ab, ersetzt aber keine saubere
Schnittstelle.

## Empfohlene Modul-Grenzen beim Splitten

1. **Zyklus auflösen (tag-hider ↔ sidebar):** `setupSidebarIntegration` und
   `refreshBlacklistedSidebar` sollten `TAG` **nicht** selbst importieren,
   sondern eine schmale Schnittstelle als Argument erhalten
   (`setupSidebarIntegration({ getEnabled, getHiddenCount, toggle, openRules, isRouteLockedOff })`),
   die `init.js` aus `TAG` zusammenbaut. Damit zeigt die Kante nur noch
   `init → sidebar` und `init → tag-hider` — azyklisch.
   Alternativ: ein kleines `events.js`/`controller.js`, das beide importieren
   (Mediator), und `TAG`/Sidebar melden Zustandsänderungen über diesen Bus.
2. **Panel-DOM-Kopplung auflösen:** den `#toggleSkip`-/`#skipLockedHint`-Zustand über
   einen Rückruf/Event statt über direkte DOM-Lese-Zugriffe synchronisieren. `TAG`
   sollte den Panel-Zustand nur *melden*, nicht selbst schreiben; `panel.js` müsste
   dann auch bei getrennten Seiten nicht bei jedem `showSection()` nachsynchronisieren.
3. **Blatt-Module unangetastet lassen:** `core`, `css`, `parser`, `version`,
   `page-queue` und `overlay-parser` haben keine internen Abhängigkeiten und sind
   bereits saubere Grenzen — `parser`/`overlay-parser` sind zudem pur und getestet,
   `page-queue` bündelt die gemeinsame Fetch-/Cloudflare-Pause-Logik.
4. **`features.js` ist ein Sammelmodul:** 15 Exports mit unterschiedlicher
   Zuständigkeit (DOM-Cleanup, Paginator, Favicon, Marker, Hover). Beim
   Splitten lohnt sich die Trennung in „Batch-Transformationen“ (laufen pro
   `runAll`-Batch) vs. „einmalige Setups“ (Observer/Listener).
5. **`panel.js` bündelt UI, Entwurf und TAG-Brücke:** Feature-Gruppen/Suchindex,
   DOM-Rendering und `TAG`-Anbindung ließen sich bei weiterem Wachstum trennen;
   `test/panel.test.mjs` (`npm run test:panel`) sichert das aktuelle Verhalten dabei ab.
