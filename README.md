# Scripts – Übersicht

Alle Skripte dieses Repos mit ihrer **aktuellen Version**, sortiert nach Extension/Domain –
dazu die weiteren Projektinhalte am Ende. Jedes Skript steht **genau einmal** – bei mehreren Domains in der Kategorie der Hauptseite,
die Nebendomains stehen in der Beschreibung. Zusammengeführte Fassungen ersetzen ihre
Einzelstände; die Quellen stehen als Hinweis unter der jeweiligen Tabelle.

Stand: 1. Dezember 2026

---

## Extension (Chromium, Manifest V3)

| Version | Skript | Zweck |
| --- | --- | --- |
| v3.7 | [Disable Middle & Extra Mouse Buttons/](<Disable Middle & Extra Mouse Buttons/>) | Blockiert Mittelklick (Autoscroll) und Maustasten 3/4 (Zurück/Vor), auch in iframes; enthält zusätzlich `disable-contextmenu-r34.js` (Content-Script für oppai.stream) |
| v4 | [Intelligenter Download Manager/](<Intelligenter Download Manager/Intelligenter Download Manager - Chromium v142 + v155+ Kombiniert/>) | Sortiert Downloads ausgewählter Domains automatisch nach Dateityp in Ordner (MV3, Service Worker als Modul, Vitest-Tests) |
| v4.6 | [Modern Scroll/](<Modern Scroll/>) | Modernes Scroll-Verhalten inkl. gespeicherter Konfigurationen |

## Windhawk (Windows)

| Version | Skript | Zweck |
| --- | --- | --- |
| v1.6 | [idm-popup-detector.cpp](<Windhawk/idm-popup-detector.cpp>) | Erkennt das IDM-„Download File Info“-Popup, entfernt doppelte Dateiendungen, bricht Duplikate still ab (auch im Queue-Modus) und räumt `_2`-Einträge aus der IDM-Liste |
| v1.0.0 | [local@chrome-ui-tweaks-fork.wh.cpp](<Windhawk/local@chrome-ui-tweaks-fork.wh.cpp>) | Chrome UI Tweaks (Fork von Vasher, `chrome.exe`): Simplified Bookmark Flow aus, Menü-Abstände/-Ecken konfigurierbar |
| v1.1.0 | [local@chrome-ui-tweaks-fork2.wh.cpp](<Windhawk/local@chrome-ui-tweaks-fork2.wh.cpp>) | Brave UI Tweaks – Fork für Brave 1.84.141 / Chromium 142 (`brave.exe`), gleiche Tweaks |
| — | [Engine-Mods.reg](<Windhawk/Engine-Mods.reg>) | Registry-Export der Windhawk-Mod-Settings (`HKLM\SOFTWARE\Windhawk\Engine\Mods`) für Backup/Restore |
| — | [Windhawk Backup Tool/](<Windhawk/Windhawk Backup Tool/>) | PowerShell-Skripte: `1.…Backup into zip.ps1` sichert `%ProgramData%\Windhawk` (Mods, ModsSource, Registry) in `windhawk-config-archive.zip`, `2.…Restore from zip.ps1` spielt es zurück |

## rule34.xxx

| Version | Skript | Zweck |
| --- | --- | --- |
| v5.44 | [Rule34 Combined Scripts/](<Rule34 Combined Scripts/>) | Tag Hider++ (SmartSkip+), R34-Kontrollpanel, Favoriten-/Performance-/Visual-Tweaks, Hover-Overlay mit Tag-Kategorien, eigener Infinite-Scroll, API-Key-Support |
| v4.35 | [Rule34 Favorites Enhancer/](<Rule34 Favorites Enhancer/>) | Hebt Favoriten hervor, scannt alle Favoriten-Seiten (Resume/Cancel/Retry), sortiert die Galerie (Score/Random/Original), Diff-Modus, Export/Import, optionaler Auto-Scan |
| v2.0.10 | [Rule34 Image Board Enhancer/](<Rule34 Image Board Enhancer/>) | Passt Bilder/Videos an die Fenstergröße an, Favorite-Tags-Panels, Titel-Farbcodierung nach Suchübereinstimmung |
| v5.0.1 | [R34 FastView++](<[v5]R34 FastView++.js>) | FastView über die API (Source-Bilder, Preloading, progressives Rendering, wimg-First-Host) · v5: `span.thumb`-Selektor + Link-Fix, API-Key im Userscript-Storage (Menü), Latest-Wins ohne Cooldown-Drop, Instant-Overlay mit Fehlerpfad, Pfeiltasten-/Mausrad-Navigation · v5.0.1: Pfeilnavigation überspringt Tag-Hider++-/Blacklist-Posts, der offene Post bleibt auch ausgeblendet Anker |
| v2.8.2 | [Image Tools (Hover Info + 1-Click Download)](<[v2.8.2]Image Tools (Hover Info + 1-Click Download).js>) | Bild-Info beim Hovern + 1-Click-Download mit eigenem Einstellungs-UI · zusätzlich: simpcity.cr, wallhaven.cc, Reddit, pawchive.pw, bunkr, jpg-Hosts |
| v1 | [Rule34 – Favorites Profile Button & Filter Fix, Tag +/- Buttons](<[v1]Rule34 - Favorites Profile Button, Filter Fix - Tag + - Buttons auf View Page.js>) | Verhindert den Absturz von `filterPosts` und ergänzt „View Profile“ sowie Tag-Buttons auf der View-Page |
| v1 | [Rule34 Quick Buttons](<[v1]Rule34 Quick Buttons.js>) | Schnellzugriff-Buttons (Liste + View-Page) |

## rule34video.com

### Ultimate Optimizer & Bausteine

| Version | Skript | Zweck |
| --- | --- | --- |
| v4.5 | [Rule34Video – Ultimate Optimizer](<Rule34Video/[v4.5]Rule34Video - Ultimate Optimizer.js>) | All-in-One: Auto-Login, Ads-Remover, HD-Filter, Autopager, IDM-Downloads, Download-Buttons/Volume, Popup-Guard; v4.5: Favoriten-Toggle im Fancybox-Popup wieder funktionsfähig · Bausteine/Alternativen darunter |
| v2.0 | [rule34video – IDM Fancybox Downloads](<Rule34Video/Ultimate Optimizer Skripts/rule34video – IDM Fancybox Downloads.js>) | Baustein: Übergibt Downloads an IDM, ohne die Videoseite zu verlassen |
| v1.5.0 | [Better Rule34Video](<Rule34Video/Ultimate Optimizer Skripts/Better Rule34Video.js>) | Baustein/Alternative: Filterleiste, Client-Suche, Ad-Cleaner, Infinite Scroll |
| v1.5 | [R34 Download Buttons + Volume Number](<Rule34Video/Ultimate Optimizer Skripts/R34 Download Buttons + Volume Number.js>) | Baustein: Download-Buttons und Lautstärke in Prozent |

### Einzelne Skripte

| Version | Skript | Zweck |
| --- | --- | --- |
| v5.0 | [R34 Auto Max Quality Autoplay (in new tab)](<Rule34Video/Nützlich/R34 Auto Max Quality Autoplay (in new tab).js>) | Maximale Qualität automatisch wählen, Autoplay, Preview-Fix |
| v5.1 | [R34 Video Watch Archive Downloader](<Rule34Video/Nützlich/R34 Video Watch Archive Downloader.js>) | Bulk-Download, Archivierung gesehener Videos, Export für Browser/YT-DLP · zusätzlich: rule34gen.com |
| v3.3 | [R34 Scroll/Arrow rewind + Space pause + 2TapRewind Disable + MMB Fullscreen](<Rule34Video/Nützlich/R34 Scroll-Arrow rewind + Space pause + 2TapRewind Disable + MMB Fullscreen.js>) | Scroll-/Pfeiltasten-Spulen, Space-Pause, MMB-Fullscreen |
| v3.3 | [R34 Thumb LMB Control + Remove Tooltip](<Rule34Video/Nützlich/R34 Thumb LMB Control + Remove Tooltip.js>) | LMB öffnet Video im Hintergrund-Tab, Tooltips entfernt |
| v3.3 | [R34 Thumbnail always active](<Rule34Video/Nützlich/R34 Thumbnail always active.js>) | Vorschaubilder bleiben auf allen Seiten aktiv |
| v2.3 | [Rule34Video 2160p y 1080p Filter (Optimized)](<Rule34Video/Nützlich/Rule34Video 2160p y 1080p Filter (Optimized).js>) | Blendet Videos unter der gewählten Qualität aus |
| v1.4 | [R34 Viewed Thumbs Border](<Rule34Video/Nützlich/R34 Viewed Thumbs Border.js>) | Markiert bereits gesehene Thumbnails |
| v1.0.2 | [Rule34 JumpTo](<Rule34Video/Nützlich/Rule34 JumpTo.js>) | Fixt den „Jump to“-Button |
| v1 | [Rule34Video 1080p+ Auto-Filter](<Rule34Video/Nützlich/Rule34Video 1080p+ Auto-Filter.js>) | Filtert automatisch alles unter 1080p/2160p |

Referenzkopien der rule34video-Site-JS (für Entwicklung/Debugging) liegen getrackt unter
`.Alle '.js' von rule34video.com/`; die Historie steht in [Rule34Video/CHANGELOG.md](<Rule34Video/CHANGELOG.md>).

## simpcity.cr

| Version | Skript | Zweck |
| --- | --- | --- |
| v19.2.84.4 | [SimpCity Media Assistant & Downloader/](<Simpcity/SimpCity Media Assistant & Downloader/>) | Media-Preloading, Fullscreen-Galerie, Zoom, Video-Controls, Batch-Downloads · Fork: Auto-Scroll, Mobile-Mode und tote Panels entfernt (Script-Info meldet `19.2.84.9`) |
| v9.9 | [Simpcity – QOL++](<Simpcity/[v9.9]Simpcity - QOL++.js>) | FastView mit Carousel, Downloads, Link-Umbruch, Header-Collapse, leere Posts (ohne Bild/Link) ausblenden, Goonbox-API on-demand |
| v2.3.1 | [SimpCity Gallery View Toggle](<Simpcity/[v2.3.1]SimpCity Gallery View Toggle.js>) | Umschalten zwischen Zeilen- und Galerie-Ansicht, 1:1-Lightbox, Sticky-Collapse, Thread-Hiding, dynamische Seitenbreite |
| v2.6 | [simpcity TBThumbnailResize](<Simpcity/[v2.6]simpcity TBThumbnailResize.js>) | Größere, besser sichtbare Thumbnails |
| v2 | [Simpcity – Reverse Thread Posts](<Simpcity/[v2]Simpcity - Reverse Thread Posts.js>) | Dreht die Post-Reihenfolge pro Beitragsblock um, mit Umschalt-Button in jedem `.block-outer` |
| v1.1 | [Simpcity PopupGuard – Popup/Popunder-Blocker](<Simpcity/[v1.1]Simpcity PopupGuard — Popup-Popunder blocker.js>) | Erlaubt `window.open` nur same-origin (Cross-Origin-Allowlist derzeit leer) und entfernt ClickAdu-Popunder, Promo-Bars, Ad-Slots und Ad-Links · zusätzlich: simpcity.su |
| v1.2.1 | [SimpCity Re-re-direct](<Simpcity/[v.1.2.1.]SimpCity Re-re-direct.js>) | Umgeht die externe Link-Warnung (`/redirect/`, base64-`to=`-Parameter) |

## balbums.st / bunkr.*

| Version | Skript | Zweck |
| --- | --- | --- |
| v5.72 | [Eporner & Bunkr QOL++](<[v5.72]Eporner & Bunkr QOL++.js>) | Auto-Unmute, UI-Fixes, Related-Auto-Show, Favicon, Fullscreen-Scroll, Filter für Low-Res/VR · zusätzlich: eporner.com |
| v2.2 | [Bunkr Ultimate (Sort + FastView + Gallery)](<Balbums & Bunkr/[v2.2]Bunkr Ultimate (Sort + FastView + Gallery).js>) | Sort/Filter, IndexedDB-Cache, FastView, Gallery-Carousel, Redirects; v2.1: Album-Daten aus `?advanced=1` (ein Request statt sieben Seiten), v2.2: MOV-Player-Fix |
| v2 | [Bunkr + Balbums Favorites](<Balbums & Bunkr/[v2]Bunkr + Balbums Favorites.js>) | Gemeinsame Favoriten für bunkr.cr und balbums.st, Buttons direkt im Seitenlayout |
| v2 | [Balbums – Random Pages](<Balbums & Bunkr/[v2]Balbums - Random Pages.js>) | Lädt beim Scrollen die nächste Seite nach – im Random-Modus zufällig, sonst der Reihe nach; 🎲-Schalter unten rechts |
| v2 | [Balbums – Random Sort Filter (Fixed Grid)](<Balbums & Bunkr/[v2]Balbums - Random Sort Filter (Fixed Grid).js>) | `[RANDOM]`-Button neben dem SORT-Select: mischt die Album-Karten neu, auch nachgeladene |
| v1 | [Balbums & Bunkr Redirector](<Balbums & Bunkr/[v1]Balbums & Bunkr Redirector.js>) | `per=20/40/60` → `per=100`; bunkr.* → bunkr.cr (inkl. Subdomains) |

## ripnsfw.com

| Version | Skript | Zweck |
| --- | --- | --- |
| v1 | [RIPNSFW – QOL++](<QOL++ Scripts/RIPNSFW/[v1]RIPNSFW – QOL++.js>) | Verhindert ExoClick/Pemsrv-Popunder und verlinkt Karten mit GB-Badge direkt auf balbums.st (Video-ID) |

**Quellen/Einzelstände:** [RIPNSFW – Verhindert ExoClick/Pemsrv-Popunder](<QOL++ Scripts/RIPNSFW/Merged/[v1]RIPNSFW – Verhindert ExoClick_Pemsrv-Popunder.js>) und [RIPNSFW → Balbums](<QOL++ Scripts/RIPNSFW/Merged/[v1]RIPNSFW→ Balbums.js>); der Balbums-Teil liegt zusätzlich als [Ripnsfw → Balbums](<Balbums & Bunkr/[v1]Ripnsfw → Balbums.js>) (identisch bis auf Namen/Zeilenenden).

## QOL++ / unterstützte Seiten

| Version | Skript | Zweck |
| --- | --- | --- |
| v12 | [+++ Scroll & Volume Control mit UI + Video Fullscreen M4 (Universal Edition)](<QOL++ Scripts/[v12]+++ Scroll & Volume Control mit UI + Video Fullscreen M4 (Universal Edition - v12 +++.js>) | Universell (`*://*/*`): Scroll im Fullscreen = Seek/Lautstärke, Auto-Scroll zum Video, HUD, M4-Support |
| v5.6 | [Filester – Sort & Filter + Favicon-Changer, Favorite System](<QOL++ Scripts/[v5.6]Filester – Sort & Filter + Favicon-Changer, Favorite System, .m4v & Co. abspielbar.js>) | Lädt alle Seiten, IndexedDB-Cache, Sortierung, Live-Filter, Favoriten; spielt `.m4v` & Co. über einen Video-Fallback ab |
| v4.0 | [Fileditchfiles/Fileditchvids – CSS, Cleaner & Reorder + Favicon-Changer](<QOL++ Scripts/[v4.0]Fileditchfiles,Fileditchvids CSS, Cleaner & Reorder + Favicon-Changer - Domain Redirect.js>) | Redirect auf `.st`, UI aufräumen, Preview vor Pathline, Favicon |
| v2.1 | [Reddit – QOL++](<QOL++ Scripts/[v2.1]Reddit - QOL++.js>) | Filtert Posts nach Endung/Domain, `redesign_optout`, `?tl=de` entfernen, RES-Bilder auto-öffnen |
| v1.1 | [HQPorner Ultimate (Referer Fix + Lazy Hover Preview)](<QOL++ Scripts/[v1]HQPorner Ultimate (Referer Fix + Lazy Hover Preview).js>) | Behebt 404 per internem Referer, lädt Hover-Preview nur für das berührte Bild |
| v1.0 | [filester Redirect](<QOL++ Scripts/[v1]filester Redirect.js>) | Leitet beliebige filester-TLDs auf `filester.me` um |
| v1 | [Audio Default Volume per Seite](<QOL++ Scripts/[v1]Audio Default Volume per Seite.js>) | Universell: Standard-Lautstärke (20 %), pro Seite anpassbar |
| v3.0.5 | [Image Drag Disabler, Tooltip and Image Zoom Remover](<QOL++ Scripts/Merge/Image Drag Disabler, Tooltip and Image Zoom Remover.js>) | Entfernt Tooltips, verhindert Bild-/Link-Drag und deaktiviert Bild-Zoom (unabhängig schaltbar, eigene Exclude-Listen) |
| v1 | [Gofile Doublelist](<QOL++ Scripts/[v1]Gofile Doublelist.js>) | Zweispaltige Dateiliste auf gofile.io/d/* |
| v2 | [findr – QOL++](<QOL++ Scripts/[v2]findr - QOL++.js>) | Entfernt Ad-/Sponsored-/Spacer-Container auf findr.to und ergänzt an Album-/Datei-Karten einen Button zur Original-Quelle |
| v1 | [PixelDrain Bypass (DL-L-D-Folder combined)](<QOL++ Scripts/[v1]PixelDrain Bypass (DL-L-D-Folder combined).js>) | Kombinierter pixeldrain-Bypass für `/u/` (Download-Button), `/l/` (Galerie) und `/d/` (Ordner) über einen Proxy |
| v1 | [Pixeldrain Improver](<QOL++ Scripts/[v1]Pixeldrain Improver.js>) | Sortieren nach Größe, Markierung bereits gesehener Dateien, Wiedergabe im Modal (pixeldrain.com/l/*) |
| v1 | [Pixeldrain Key Remapper](<QOL++ Scripts/[v1]Pixeldrain Key Remapper.js>) | Tastatur-Shortcuts anpassen, deaktivieren sowie importieren/exportieren (UI) |

**Zum Merge-Skript v3.0.5 (Image Drag Disabler, Tooltip and Image Zoom Remover):** Quellen: [Tooltip & Image, Link Drag Disabler](<QOL++ Scripts/Merge/Zusammengeführt/[v1]Tooltip & Image, Link Drag Disabler.js>) + [Bild-Zoom deaktivieren (universal)](<QOL++ Scripts/Merge/Zusammengeführt/[v2]Bild-Zoom deaktivieren (universal).js>). Details: [Merge/CHANGELOG.md](<QOL++ Scripts/Merge/CHANGELOG.md>).

## steampowered.com / steamcommunity.com

| Version | Skript | Zweck |
| --- | --- | --- |
| v1 | [Steam – QOL++](<QOL++ Scripts/Steam QOL++/[v1]Steam - QOL++.js>) | Altersabfragen aus, Abo-Checkboxen automatisch, Workshop-/Aktivitäts-Subscribe-Buttons, Aktivitätsfilter, Adult-Bild-Deblur; Module im `CFG`-Block schaltbar |

**Quellen** (alle unter `QOL++ Scripts/Steam QOL++/Einzelne Skripts/`): [Steam Activity Filter](<QOL++ Scripts/Steam QOL++/Einzelne Skripts/Steam Activity Filter.js>) (1.4.1), [Steam Activity Workshop Subscribe Button](<QOL++ Scripts/Steam QOL++/Einzelne Skripts/Steam Activity Workshop Subscribe Button.js>) (3.0.0), [Steam Automatically check Subscriber Agreement checkboxes](<QOL++ Scripts/Steam QOL++/Einzelne Skripts/Steam Automatically check Subscriber Agreement checkboxes.js>) (1.6.1), [Steam Bypass age confirmation prompts](<QOL++ Scripts/Steam QOL++/Einzelne Skripts/Steam Bypass age confirmation prompts.js>) (2.1), [Steam Workshop Subscribe Button Injector & Steam Wallpaper Deblur](<QOL++ Scripts/Steam QOL++/Einzelne Skripts/Steam Workshop Subscribe Button Injector & Steam Wallpaper Deblur.js>) (1).

## instagram.com

| Version | Skript | Zweck |
| --- | --- | --- |
| v2.3 | [InstagramTweaksQOL/](<InstagramTweaksQOL/>) | Doppeltipp-Like, Like & Next, Reel-Blocker/-Skip, Original-Resolution, Media-Fill, Right-Click-Save, Memory-Saver, Scroll-Wall |

---

## Weitere Repo-Inhalte

| Projekt | Inhalt |
| --- | --- |
| `IDM Panel REA/` | Reverse-Engineering des IDM-NetMon-Fullscreen-Panels: REA-Berichte (`REA-IDM-NetMon-6.42-vs-6.43.md`, `…-H2-Riegel.md`, `…-Fullscreen-Panel-Teil2.md`), `PATCHEN.md` mit Anleitung, Python-Patch-/Verify-Tools (`tools/patch_idm.py`, `idm_patch.py`, `verify_patch.py`, …), Original- und gepatchte DLLs, Ghidra-Setup |
| [Simpcity/.Chromium v150+ How-To](<Simpcity/.Chromium v150+ Compatible How-To v8.7 - v9.8/>) | Claude-Chat-Export zur File-Sorter-/Chromium-Frage (HTML/JSON/MD/TXT; `manifest.json` = Export-Metadaten), Titel `[v3]File Sorter - Chromium v150+ …`; gedacht für Chromium 150+ / QOL++ v8.7–v9.8 |

Hinweis: `IDM Panel REA/` ist in Git enthalten, im lokalen Checkout aber per `skip-worktree` ausgeblendet – daher ohne relativen Link.

**Lokal & gitignoriert:** `EXT/` enthält Thread-Mitschnitte und Steam-QOL-Einzelstände (nicht Teil des Repos); die früher dort liegende Erweiterung `SuperchargeBrowser` (v1.6.1) ist nicht mehr vorhanden.

---

## Woher die Versionsnummern kommen

| Quelle | Projekte |
| --- | --- |
| `manifest.json` → `version` | Disable Middle & Extra Mouse Buttons, Intelligenter Download Manager, Modern Scroll |
| `// @version` im Userscript-Header | alle Einzeldateien (rule34.xxx, rule34video.com, Simpcity, Balbums & Bunkr, RIPNSFW, QOL++, Steam, Root-Userscripts) |
| `src/version.js` (baut die `@version` ins Bundle) | Rule34 Combined Scripts, Rule34 Favorites Enhancer, Rule34 Image Board Enhancer, InstagramTweaksQOL |

**Hinweis zum Build-Stand:** `npm run build` schreibt das Bundle und erhöht **danach** die
Version in `src/version.js`. Ein committetes Bundle kann deshalb eine Version hinter
`src/version.js` liegen (aktuell bei Rule34 Combined Scripts: Build 5.44, Quelle 5.45).

## Build- & Test-Projekte (npm)

| Projekt | Build | Tests / Checks (npm-Scripts) |
| --- | --- | --- |
| [Rule34 Combined Scripts/](<Rule34 Combined Scripts/>) | `npm run build` (bumpt), `npm run build -- --no-bump`, `node build.js --watch` | `test:parser`, `test:overlay`, `test:infinite`, `test:webm`, `test:features`, `test:smoke`, `test:imports`, `lint` |
| [Rule34 Favorites Enhancer/](<Rule34 Favorites Enhancer/>) | `npm run build` (bumpt) | `npm test` (Unit-, Import-, Secret-, Smoke-Tests + Lint) |
| [Rule34 Image Board Enhancer/](<Rule34 Image Board Enhancer/>) | `npm run build` (bumpt) | `test:parser`, `test:smoke`, `test:imports`, `lint` |
| [InstagramTweaksQOL/](<InstagramTweaksQOL/>) | `npm run build` (bumpt), `node build.js --watch` | `test:smoke`, `lint` |
| [Intelligenter Download Manager/](<Intelligenter Download Manager/Intelligenter Download Manager - Chromium v142 + v155+ Kombiniert/>) | keine Build-Stufe (MV3-Extension) | `npm test` (Vitest) |

Die gebauten Einzeldateien sind committet und werden installiert; entwickelt wird in `src/`
(Quelle der Wahrheit). SimpCity Media Assistant & Downloader ist dagegen eine einzelne
Installationsdatei ohne Build-Stufe (zusätzlicher Stand: `base/19.3.1.js`) – Version im Header
(`@version`) und als `SCRIPT_VERSION` im Script.
Details, Versionsverlauf und bekannte Grenzen stehen in der README/CHANGELOG des jeweiligen Projekts.
