# Scripts – Übersicht

Alle Skripte dieses Repos mit ihrer **aktuellen Version**, sortiert nach Extension/Domain.
Jedes Skript steht **genau einmal** – bei mehreren Domains in der Kategorie der Hauptseite,
die Nebendomains stehen in der Beschreibung.

Stand: 3. November 2026

---

## Extension (Chromium, Manifest V3)

| Version | Skript | Zweck |
| --- | --- | --- |
| v3.7 | [Disable Middle & Extra Mouse Buttons/](<Disable Middle & Extra Mouse Buttons/>) | Blockiert Mittelklick (Autoscroll) und Maustasten 3/4 (Zurück/Vor), auch in iframes; enthält zusätzlich `disable-contextmenu-r34.js` (Content-Script für rule34.xxx) |
| v4 | [Intelligenter Download Manager/](<Intelligenter Download Manager/Intelligenter Download Manager - Chromium v142 + v155+ Kombiniert/>) | Sortiert Downloads ausgewählter Domains automatisch nach Dateityp in Ordner |
| v4.6 | [Modern Scroll/](<Modern Scroll/>) | Modernes Scroll-Verhalten inkl. gespeicherter Konfigurationen |
| v1.6.1 | [SuperchargeBrowser/](<EXT/Tabs einfrieren, Werbeblocker – Arbeitsspeicher sparen – SuperchargeBrowser/>) | Friert inaktive Tabs ein, blockiert Werbung/Tracker, lehnt Cookie-Banner ab. Liegt in `EXT/` (gitignored); ältere Stände: `SuperchargeBrowser-v2` v1.5.0, Basis v1.4.9 |

## Windhawk (Windows / IDMan.exe)

| Version | Skript | Zweck |
| --- | --- | --- |
| v1.6 | [idm-popup-detector.cpp](<Windhawk/idm-popup-detector.cpp>) | Erkennt das IDM-„Download File Info“-Popup, entfernt doppelte Dateiendungen, bricht Duplikate still ab und räumt `_2`-Einträge aus der IDM-Liste |

## rule34.xxx

| Version | Skript | Zweck |
| --- | --- | --- |
| v5.40 | [Rule34 Combined Scripts/](<Rule34 Combined Scripts/>) | Tag Hider++ (SmartSkip+), R34-Kontrollpanel, Favoriten-/Performance-/Visual-Tweaks, Infinite-Scroll, API-Key-Support |
| v4.32 | [Rule34 Favorites Enhancer/](<Rule34 Favorites Enhancer/>) | Hebt Favoriten hervor, lädt alle Favoriten eines Nutzers und sortiert sie in der Galerie (Score/Random/Original) |
| v2.0.10 | [Rule34 Image Board Enhancer/](<Rule34 Image Board Enhancer/>) | Passt Bilder/Videos an die Fenstergröße an, Favorite-Tags-Panels, Titel-Farbcodierung nach Suchübereinstimmung |
| v4.9.5 | [R34 FastView++](<[v4.9.5]R34 FastView++.js>) | FastView über die API (Source-Bilder, Preloading, progressives Rendering, wimg-First-Host) |
| v2.8.2 | [Image Tools (Hover Info + 1-Click Download)](<[v2.8.2]Image Tools (Hover Info + 1-Click Download).js>) | Bild-Info beim Hovern + 1-Click-Download mit eigenem Einstellungs-UI · zusätzlich: simpcity.cr, wallhaven.cc |
| v1 | [Rule34 – Favorites Profile Button & Filter Fix, Tag +/- Buttons](<[v1]Rule34 - Favorites Profile Button, Filter Fix - Tag + - Buttons auf View Page.js>) | Verhindert den Absturz von `filterPosts` und ergänzt „View Profile“ sowie Tag-Buttons auf der View-Page |
| v1 | [Rule34 Quick Buttons](<[v1]Rule34 Quick Buttons.js>) | Schnellzugriff-Buttons (Liste + View-Page) |

## rule34video.com

| Version | Skript | Zweck |
| --- | --- | --- |
| v4.5 | [Rule34Video – Ultimate Optimizer](<Rule34Video/[v4.5]Rule34Video - Ultimate Optimizer.js>) | All-in-One-Optimizer (siehe Bausteine darunter) |
| v5.0 | [R34 Auto Max Quality Autoplay (in new tab)](<Rule34Video/Nützlich/R34 Auto Max Quality Autoplay (in new tab).js>) | Maximale Qualität automatisch wählen, Autoplay, Preview-Fix |
| v5.1 | [R34 Video Watch Archive Downloader](<Rule34Video/Nützlich/R34 Video Watch Archive Downloader.js>) | Bulk-Download, Archivierung gesehener Videos, Export für Browser/YT-DLP · zusätzlich: rule34gen.com |
| v3.3 | [R34 Scroll/Arrow rewind + Space pause + 2TapRewind Disable + MMB Fullscreen](<Rule34Video/Nützlich/R34 Scroll-Arrow rewind + Space pause + 2TapRewind Disable + MMB Fullscreen.js>) | Scroll-/Pfeiltasten-Spulen, Space-Pause, MMB-Fullscreen |
| v3.3 | [R34 Thumb LMB Control + Remove Tooltip](<Rule34Video/Nützlich/R34 Thumb LMB Control + Remove Tooltip.js>) | LMB öffnet Video im Hintergrund-Tab, Tooltips entfernt |
| v3.3 | [R34 Thumbnail always active](<Rule34Video/Nützlich/R34 Thumbnail always active.js>) | Vorschaubilder bleiben auf allen Seiten aktiv |
| v2.3 | [Rule34Video 2160p y 1080p Filter (Optimized)](<Rule34Video/Nützlich/Rule34Video 2160p y 1080p Filter (Optimized).js>) | Blendet Videos unter der gewählten Qualität aus |
| v1.4 | [R34 Viewed Thumbs Border](<Rule34Video/Nützlich/R34 Viewed Thumbs Border.js>) | Markiert bereits gesehene Thumbnails |
| v1.0.2 | [Rule34 JumpTo](<Rule34Video/Nützlich/Rule34 JumpTo.js>) | Fixt den „Jump to“-Button |
| v1 | [Rule34Video 1080p+ Auto-Filter](<Rule34Video/Nützlich/Rule34Video 1080p+ Auto-Filter.js>) | Filtert automatisch alles unter 1080p/2160p |
| v2.0 | [rule34video – IDM Fancybox Downloads](<Rule34Video/Ultimate Optimizer Skripts/rule34video – IDM Fancybox Downloads.js>) | Baustein: Übergibt Downloads an IDM, ohne die Videoseite zu verlassen |
| v1.5.0 | [Better Rule34Video](<Rule34Video/Ultimate Optimizer Skripts/Better Rule34Video.js>) | Baustein/Alternative: Filterleiste, Client-Suche, Ad-Cleaner, Infinite Scroll |
| v1.5 | [R34 Download Buttons + Volume Number](<Rule34Video/Ultimate Optimizer Skripts/R34 Download Buttons + Volume Number.js>) | Baustein: Download-Buttons und Lautstärke in Prozent |

## simpcity.cr

| Version | Skript | Zweck |
| --- | --- | --- |
| v19.2.66 | [SimpCity Media Assistant & Downloader/](<Simpcity/SimpCity Media Assistant & Downloader/>) | Media-Preloading, Fullscreen-Galerie, Zoom, Video-Controls, Batch-Downloads (Install: `dist/…user.js`) · zusätzlich: turbo.cr, turbo.co |
| v9.8 | [Simpcity – QOL++](<Simpcity/[v9.8]Simpcity - QOL++.js>) | FastView mit Carousel, Downloads, Link-Umbruch, Header-Collapse, Goonbox-API on-demand |
| v2.3.1 | [SimpCity Gallery View Toggle](<Simpcity/[v2.3.1]SimpCity Gallery View Toggle.js>) | Umschalten zwischen Zeilen- und Galerie-Ansicht, 1:1-Lightbox, Thread-Hiding |
| v2.6 | [simpcity TBThumbnailResize](<Simpcity/[v2.6]simpcity TBThumbnailResize.js>) | Größere, besser sichtbare Thumbnails |
| v1 | [Simpcity – Reverse Thread Posts](<Simpcity/[v1]Simpcity - Reverse Thread Posts.js>) | Dreht die Post-Reihenfolge pro Beitragsblock um |

## balbums.st / bunkr.*

| Version | Skript | Zweck |
| --- | --- | --- |
| v5.72 | [Eporner & Bunkr QOL++](<[v5.72]Eporner & Bunkr QOL++.js>) | Auto-Unmute, UI-Fixes, Related-Auto-Show, Favicon, Fullscreen-Scroll, Filter für Low-Res/VR · zusätzlich: eporner.com |
| v1 | [Bunkr Ultimate (Sort + FastView + Gallery)](<Balbums & Bunkr/[v1]Bunkr Ultimate (Sort + FastView + Gallery).js>) | Sort/Filter, IndexedDB-Cache, FastView, Gallery-Carousel, Redirects (interner Stand 4.6.2) |
| v1 | [Bunkr + Balbums Favorites](<Balbums & Bunkr/[v1]Bunkr + Balbums Favorites.js>) | Gemeinsame Favoriten für bunkr.cr und balbums.st, Buttons direkt im Seitenlayout |
| v1 | [Balbums – Random Pages](<Balbums & Bunkr/[v1]Balbums - Random Pages.js>) | Nachladen nächster Seiten – im Random-Modus zufällig, sonst der Reihe nach |
| v1 | [Balbums & Bunkr Redirector](<Balbums & Bunkr/[v1]Balbums & Bunkr Redirector.js>) | `per=20/40/60` → `per=100`; bunkr.* → bunkr.cr (inkl. Subdomains) |

## QOL / Supported Seiten

| Version | Skript | Zweck |
| --- | --- | --- |
| v12 | [+++ Scroll & Volume Control mit UI + Video Fullscreen M4 (Universal Edition)](<QOL++ Scripts/[v12]+++ Scroll & Volume Control mit UI + Video Fullscreen M4 (Universal Edition - v12 +++.js>) | Universell (`*://*/*`): Scroll im Fullscreen = Seek/Lautstärke, Auto-Scroll zum Video, HUD, M4-Support |
| v5.5 | [Filester – Sort & Filter + Favicon-Changer, Favorite System](<QOL++ Scripts/[v5.5]Filester – Sort & Filter + Favicon-Changer, Favorite System.js>) | Lädt alle Seiten, IndexedDB-Cache, Sortierung, Live-Filter, Favoriten |
| v4.0 | [Fileditchfiles/Fileditchvids – CSS, Cleaner & Reorder + Favicon-Changer](<QOL++ Scripts/[v4.0]Fileditchfiles,Fileditchvids CSS, Cleaner & Reorder + Favicon-Changer - Domain Redirect.js>) | Redirect auf `.st`, UI aufräumen, Preview vor Pathline, Favicon |
| v2.1 | [Reddit – QOL++](<QOL++ Scripts/[v2.1]Reddit - QOL++.js>) | Filtert Posts nach Endung/Domain, `redesign_optout`, `?tl=de` entfernen, RES-Bilder auto-öffnen |
| v1.1 | [HQPorner Ultimate (Referer Fix + Lazy Hover Preview)](<QOL++ Scripts/[v1]HQPorner Ultimate (Referer Fix + Lazy Hover Preview).js>) | Behebt 404 per internem Referer, lädt Hover-Preview nur für das berührte Bild |
| v1.0 | [filester Redirect](<QOL++ Scripts/[v1]filester Redirect.js>) | Leitet beliebige filester-TLDs auf `filester.me` um |
| v1 | [Audio Default Volume per Seite](<QOL++ Scripts/[v1]Audio Default Volume per Seite.js>) | Universell: Standard-Lautstärke (20 %), pro Seite anpassbar |
| v1 | [Tooltip & Image/Link Drag Disabler](<QOL++ Scripts/[v1]Tooltip & Image, Link Drag Disabler.js>) | Universell: entfernt Tooltips, verhindert Bild-/Link-Drag |
| v1 | [Gofile Doublelist](<QOL++ Scripts/[v1]Gofile Doublelist.js>) | Zweispaltige Dateiliste auf gofile.io/d/* |
| v1 | [ripnsfw → balbums](<QOL++ Scripts/[v1]ripnsfw → balbums.js>) | Nur Karten mit GB-Badge führen zur balbums-Video-ID, Rest leitet normal weiter |

## instagram.com

| Version | Skript | Zweck |
| --- | --- | --- |
| v2.2 | [InstagramTweaksQOL/](<InstagramTweaksQOL/>) | Doppeltipp-Like, Like & Next, Reel-Blocker/-Skip, Original-Resolution, Right-Click-Save, Memory-Saver |

---

## Woher die Versionsnummern kommen

| Quelle | Projekte |
| --- | --- |
| `manifest.json` → `version` | Disable Middle & Extra Mouse Buttons, Intelligenter Download Manager, Modern Scroll, SuperchargeBrowser |
| `// @version` im Userscript-Header | alle Einzeldateien (rule34video.com, Simpcity, Balbums & Bunkr, QOL++, Instagram, Root-Userscripts) |
| `src/version.js` (baut die `@version` ins Bundle) | Rule34 Combined Scripts, Rule34 Favorites Enhancer, Rule34 Image Board Enhancer, InstagramTweaksQOL, SimpCity Media Assistant & Downloader |

Build-Projekte mit `npm` (esbuild → installierbare Einzeldatei): `Rule34 Combined Scripts/`,
`Rule34 Favorites Enhancer/`, `Rule34 Image Board Enhancer/`, `InstagramTweaksQOL/`,
`Simpcity/SimpCity Media Assistant & Downloader/`. Details jeweils in der README des Projekts
und in [AGENTS.md](AGENTS.md).
