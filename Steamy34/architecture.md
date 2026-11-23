# Steamy34 – Architektur

Steamy34 ist ein Userscript für `rule34.xxx` (Tampermonkey / Violentmonkey). Es
verbessert die Seite an vielen Stellen gleichzeitig: Dark/White/OLED-Design,
Popup-Viewer, moderne Suche, Downloads mit Tag-Dateinamen, Blacklist,
Favoriten, gefolgte Artists, Collections, Statistik, Infinite Scroll und ein
Handy-Layout.

Ursprünglich lag alles in **einer** Datei (`Steamy34.js`, 18.025 Zeilen, ~857 KB).
Dieses Projekt teilt den Code in **72 Module** und bündelt sie mit **esbuild**
wieder zu einer einzigen Userscript-Datei.

> **Wichtig:** Bearbeitet wird immer `src/`. `dist/Steamy34.user.js` ist
> generiert und wird bei jedem Build überschrieben.

---

## 1. Build & Entwicklung

```bash
npm install          # einmalig: esbuild installieren
npm run build        # src/ -> dist/Steamy34.user.js
npm run watch        # bei jeder Änderung neu bauen
```

Der Build ist bewusst **nicht minifiziert**. Das Ergebnis ist lesbar und fast
so groß wie das Original (783 KB statt 857 KB). Der Userscript-Header
(`// ==UserScript== … ==/UserScript==`) wird aus `src/meta.js` erzeugt – die
Version steht also nur an einer Stelle im Build.

**Version ändern:** `VERSION` in `src/meta.js` und `CHANGELOG[0].v` in
`src/features/help/changelog.js` müssen denselben Wert haben. Der Header nimmt
`VERSION`, die Laufzeit zeigt `CHANGELOG[0].v` an.

Build-Details (`build.mjs`):

| Einstellung | Wert | Grund |
|---|---|---|
| `format` | `iife` | Userscripts laufen ohne Modul-Loader |
| `bundle` | `true` | alle Importe werden aufgelöst |
| `target` | `es2020` | moderne Browser, keine unnötigen Transforms |
| `minify` | `false` | Lesbarkeit / Lernen |
| `charset` | `utf8` | Emojis und Pfeile bleiben lesbar |
| `banner` | Userscript-Header | aus `src/meta.js` |

---

## 2. Verzeichnisstruktur

```
src/
├── main.js                  Boot-Sequenz (die einzige Datei mit Reihenfolge)
├── meta.js                  Userscript-Header + VERSION
├── state.js                 geteilter, veränderlicher Zustand (S)
├── config/                  Einstellungen & Seitenkontext
├── lib/                     kleine, fachunabhängige Helfer
├── styles/                  CSS (eine Datei pro Themenbereich) + Farb-Engine
└── features/                die eigentlichen Funktionen
    ├── downloads/           Dateinamen, Ordner, Tracking, Batch, Fenster
    ├── net/                 getakteter Lader, Cloudflare, HTTP
    ├── popup/               Viewer, Info/Kommentare, Auto-Next, Zoom
    ├── search/              Suchbox, Query-Modell, gespeicherte Suchen
    └── help/                Tips, Changelog, Tour
```

| Bereich | Zeilen |
|---|---:|
| `src/` gesamt | 19.014 |
| davon `src/styles/` | 5.343 |
| davon `src/features/` | 12.810 |
| `dist/Steamy34.user.js` | 17.436 |

---

## 3. Schichtenmodell

Die Module sind in vier Schichten organisiert. Die Pfeile zeigen die erlaubte
Abhängigkeitsrichtung:

```
            main.js
               │  (kennt alles, ruft nur auf)
               ▼
   features/  ──────────────►  lib/
       │  ▲                     │
       │  └─────────────────────┘
       ▼
   config/  ◄──  state.js        styles/  ──►  config/
```

**Regeln**

1. `config/` und `lib/` kennen **keine** Features. Sie sind die unterste Ebene.
2. `styles/` kennt nur `config/` (für bedingte CSS-Blöcke wie Grid/Gap).
3. `features/` dürfen sich gegenseitig benutzen. Das erzeugt bewusst viele
   Querverbindungen – die Funktionen greifen nun einmal ineinander.
4. `main.js` ist der einzige Ort, an dem **Reihenfolge** eine Rolle spielt.
5. Geteilter, veränderlicher Zustand liegt ausschließlich in `state.js` (`S`).

### Zentrale Knoten (Hubs)

| Modul | importiert | importiert von | Rolle |
|---|---:|---:|---|
| `main.js` | 44 | 0 | Boot-Orchestrierung |
| `features/popup/viewer.js` | 23 | 12 | fast alles öffnet Posts im Popup |
| `features/backup.js` | 20 | 3 | Export/Import kennt alle Speicherbereiche |
| `features/following.js` | 18 | 12 | Artist-Daten werden überall gebraucht |
| `features/home.js` | 18 | 1 | Startseite bündelt viele Features |
| `features/health.js` | 17 | 2 | Debug-Info sammelt aus allen Modulen |
| `features/settings-window.js` | 17 | 5 | Einstellungen greifen in alle Features |
| `lib/dom.js` | 0 | 34 | fast jedes Modul nutzt Toasts/Escaping |
| `config/settings.js` | 1 | 35 | `CONFIG` ist global |
| `state.js` | 0 | 24 | geteilter Zustand |

`lib/dom.js` und `config/settings.js` haben **keine** eigenen Abhängigkeiten –
das macht sie zu idealen unteren Schichten.

---

## 4. Boot-Sequenz

Im Original lief alles in einer IIFE von oben nach unten. Top-Level-Code, der
etwas *tut* (Event-Listener, Intervalle, erste DOM-Klassen), wurde beim Split
in `install…()`-Funktionen verschoben. `main.js` ruft sie in der Original-
Reihenfolge auf.

### Phase 1 – `document-start`

| Aufruf | Modul | Zweck |
|---|---|---|
| `installBase()` | `config/page.js` | Theme-/Layout-Klassen an `<html>`, CSS-Variablen für Thumbnail-Größen, Phone-Defaults |
| `installStyles()` | `styles/index.js` | alle CSS-Blöcke in fester Reihenfolge zu einem `<style>` zusammensetzen |
| `installCensor()` | `features/censor.js` | Censored Mode aus dem Speicher sofort anwenden (kein Aufblitzen) |
| `installAdblock()` | `features/adblock.js` | Adblocker-Flag aus dem letzten Besuch sofort anwenden |

### Phase 2 – Zuhörer & Hintergrund-Vorbereitung

| Aufruf | Modul | Zweck |
|---|---|---|
| `installTrackedWrites()` | `downloads/track.js` | gesehen/heruntergeladen beim Verlassen der Seite sichern |
| `installFolder()` | `downloads/folder.js` | Ordner-Berechtigung bei Fenster-Fokus prüfen |
| `installDownloadKey()` | `downloads/files.js` | Hotkey **B** |
| `installMedia()` | `features/media.js` | Postseite: Fit, Autoplay, Blocked-Cover |
| `installLoader()` | `net/loader.js` | erkennt Nutzer-Eingaben für die Taktung |
| `installSearchPins()` | `search/query.js` | angepinnte Filter beim Ankommen anwenden |
| `installBlacklistEarly()` | `features/blacklist.js` | beschädigtes Blacklist-Cookie reparieren |
| `installInfiniteEarly()` | `features/infinite.js` | blockierte Thumbnails sofort verstecken |
| `installTagBars()` | `tag-bars.js` | Timer zum Sichern der Tag-Typen |
| `installHealth()` | `features/health.js` | Fehler-Listener für den Bug-Report |
| `installQuickPanel()` | `quick-panel.js` | Klassen für „gesehen/heruntergeladen ausblenden“ |
| `installBatch()` | `downloads/batch.js` | Strg/⌘-Klick-Auswahl |
| `installFollowWindow()` | `follow-window.js` | Adresse, Zurück-Taste, Tasten |
| `installSiteSettings()` | `site-settings.js` | Theme/Video-Server in rule34-Cookies spiegeln |
| `installPopup()` | `popup/viewer.js` | Klick- und Tasten-Handler des Popups |

### Phase 3 – die Seite ist da

`onReady(...)` ruft die eigentlichen `setup…()`-Funktionen auf: Thumbnails,
Suche, Sidebar, Blacklist-Buttons, Following, Startseite, Account/Options,
Infinite Scroll, Popup-Vorbereitung usw. Die Reihenfolge entspricht dem
Original; sie ist in `src/main.js` kommentiert.

### Phase 4 – Banner

`console.log('[Steamy34] … loaded')`.

**Warum diese Trennung wichtig ist:** Module werden beim Import ausgewertet,
also **vor** dem ersten `install…()`. Deshalb darf kein Modul beim Laden auf
DOM oder auf ein anderes Feature zugreifen. Ausnahmen sind reine Konstanten
(CSS-Strings, Icons, Schlüsselnamen) – sie sind unabhängig von der Seite.

---

## 5. Modulübersicht

### Einstieg

| Modul | Aufgabe | Zeilen |
|---|---|---:|
| `main.js` | Boot-Sequenz: ruft alle `install…()` und `setup…()` in Original-Reihenfolge | 156 |
| `meta.js` | Userscript-Metadaten + `VERSION` für den Build | 24 |
| `state.js` | die 15 veränderlichen Werte, die mehrere Module teilen | 26 |

### `config/` – Einstellungen und Seitenkontext

| Modul | Aufgabe | Zeilen | rein | raus |
|---|---|---:|---:|---:|
| `config/defaults.js` | jede Einstellung mit Standardwert | 117 | 0 | 3 |
| `config/settings.js` | gespeicherte Einstellungen lesen, `CONFIG` bereitstellen, speichern | 38 | 1 | 35 |
| `config/schema.js` | Aufbau des Einstellungsfensters (Sektionen, Zeilen, Hinweise) | 106 | 0 | 3 |
| `config/page.js` | URL-Flags (`params`, `isPostView`), Phone/Hover-Erkennung, Basis-Klassen, Thumbnail-Größen | 56 | 1 | 27 |
| `config/links.js` | Projekt-Links (SleazyFork, Discord) und Discord-Logo | 15 | 0 | 4 |

### `lib/` – fachunabhängige Helfer

| Modul | Aufgabe | Zeilen | rein | raus |
|---|---|---:|---:|---:|
| `lib/dom.js` | `onReady`, Toasts, HTML-Escaping, klickbare Hotkey-Labels | 102 | 0 | 34 |
| `lib/format.js` | Dateinamen bereinigen, Größen, „vor 3 Tagen“, Tasten-Labels | 27 | 0 | 14 |
| `lib/icons.js` | SVGs, die mehrere Module brauchen (Ordner, Statistik, Schlüssel, Logo) | 20 | 0 | 10 |
| `lib/site.js` | rule34-Seiten lesen: Tag-Zeilen, Tag-Listen, Original-URL, Site-Cookies | 94 | 1 | 15 |
| `lib/storage.js` | generische JSON-Listen aus `GM_getValue` | 14 | 0 | 4 |
| `lib/window.js` | die gemeinsame Fenster-Hülle (`openWindow`) und Bild-Kacheln | 80 | 0 | 7 |

### `styles/` – CSS

Alle CSS-Blöcke sind Template-Strings. `styles/index.js` fügt sie in genau
dieser Reihenfolge zusammen; **die Reihenfolge ist Teil der Funktion**, weil
spätere Regeln frühere überschreiben.

| Modul | Aufgabe | Zeilen |
|---|---|---:|
| `styles/index.js` | fügt alle Blöcke zusammen und injiziert ein `<style>` | 45 |
| `styles/site.js` | Grunddesign, Justified-Grid, Tag-Liste, Sidebar-Liste | 293 |
| `styles/core.js` | immer aktiv: Hover-Vorschau, Tag-Leisten, Marken, Download-Panel | 528 |
| `styles/tags.js` | Tag-Buttons, Post-Tag-Chips, Audio-Kommentare | 160 |
| `styles/extras.js` | Thumbnail-Extras, Quick-Panel, Kleinkram | 580 |
| `styles/windows.js` | Fenster, Controls, Einstellungen, Download-Button | 1.359 |
| `styles/popup.js` | Popup-Sidebar, Info, Kommentare | 389 |
| `styles/collections.js` | Collections, Statistik, Following | 892 |
| `styles/account.js` | My Account & Options | 182 |
| `styles/search.js` | moderne Suchbox | 413 |
| `styles/phone.js` | Handy-Layout | 179 |
| `styles/tour.js` | Willkommens-Tour, Quick Tips | 152 |
| `styles/theme.js` | Farb-Engine: rechnet Dark-CSS nach White/OLED um | 184 |

### `features/` – Funktionen

#### Posts-Seite & Suche

| Modul | Aufgabe | Zeilen | rein | raus |
|---|---|---:|---:|---:|
| `features/thumbs.js` | Seitenverhältnisse, VID/GIF-Labels, Tooltips entfernen, Blocklist ausblenden | 98 | 1 | 10 |
| `features/tag-bars.js` | Artist/Character-Leisten, Tag-Typen lernen, Hintergrund-Lookup | 422 | 12 | 13 |
| `features/infinite.js` | Infinite Scroll, „Page N“-Trenner, Pagination lesen | 332 | 13 | 4 |
| `features/hover.js` | Hover-Vorschau (Video/Bild), Score/Auflösung | 189 | 5 | 4 |
| `features/quick-panel.js` | Sidebar-Panel: ausblenden, Größe, Auswahlmodus, AI-Filter | 126 | 5 | 1 |
| `features/adblock.js` | Adblocker erkennen, leere Werbespalten entfernen | 135 | 1 | 1 |
| `features/search/query.js` | Query lesen/bauen/anwenden, Pins, Filter, Verlauf | 327 | 7 | 8 |
| `features/search/box.js` | moderne Suchbox mit Chips, Filtern, Vorschlägen | 902 | 7 | 3 |
| `features/search/saved.js` | gespeicherte Suchen + Zähler neuer Posts | 216 | 9 | 6 |
| `features/resume.js` | „Weiter bei Seite N“ | 117 | 8 | 2 |

#### Netzwerk

| Modul | Aufgabe | Zeilen | rein | raus |
|---|---|---:|---:|---:|
| `features/net/loader.js` | getakteter Seitenlader mit Prioritäten und Pausen | 163 | 3 | 11 |
| `features/net/cloudflare.js` | Cloudflare-Check erkennen, pausieren, Hinweis-Pill, Hilfe-Panel | 232 | 6 | 14 |
| `features/net/fetch.js` | Postseiten/Media holen, funktionierenden CDN-Host merken | 139 | 5 | 8 |

#### Downloads

| Modul | Aufgabe | Zeilen | rein | raus |
|---|---|---:|---:|---:|
| `features/downloads/files.js` | Dateinamen aus Tags bauen, Original speichern, Hotkey | 410 | 11 | 6 |
| `features/downloads/track.js` | gesehen/heruntergeladen merken, ✓/👁 auf Thumbnails | 272 | 7 | 19 |
| `features/downloads/folder.js` | echter Zielordner (File System Access API) | 159 | 5 | 4 |
| `features/downloads/batch.js` | Auswahlmodus, Batch-Download, Fortschritts-Panel | 238 | 12 | 5 |
| `features/downloads/window.js` | Downloads-Fenster mit allen Dateien | 192 | 10 | 4 |

#### Popup-Viewer

| Modul | Aufgabe | Zeilen | rein | raus |
|---|---|---:|---:|---:|
| `features/popup/viewer.js` | öffnen/schließen/blättern, Tasten, Favorit/Collection/Download | 648 | 23 | 12 |
| `features/popup/info.js` | Info-Box, Abstimmung, Kommentare | 433 | 7 | 2 |
| `features/popup/auto-next.js` | Auto-Weiter (Diashow) | 129 | 5 | 2 |
| `features/popup/zoom.js` | Nachbarn vorladen, Zoom, lange Bildstreifen | 132 | 6 | 1 |
| `features/popup/theater.js` | Theater-Modus + Thumbnail-Helfer | 27 | 1 | 5 |

#### Community & Daten

| Modul | Aufgabe | Zeilen | rein | raus |
|---|---|---:|---:|---:|
| `features/favourites.js` | ♥-Status, API-Aufrufe, Favoritenseite | 304 | 12 | 15 |
| `features/following.js` | gefolgte Artists, „N neu“, Glocke, Following-Box | 641 | 18 | 12 |
| `features/follow-window.js` | Following-Fenster mit Kreisen und neuen Posts | 528 | 14 | 4 |
| `features/collections.js` | Collections: lokale Ordner, Menü, Fenster | 370 | 14 | 9 |
| `features/collections-sync.js` | Collections über rule34-Favoriten auf allen Geräten | 384 | 12 | 5 |
| `features/stats.js` | Download-Historie + Statistikfenster | 158 | 11 | 5 |
| `features/blacklist.js` | Tag-Blacklist (Cookie-geteilt), Buttons | 240 | 4 | 10 |
| `features/blacklist-panel.js` | Blacklist-Manager + Options-Editor | 514 | 8 | 3 |
| `features/api.js` | optionaler rule34-API-Key und seine Requests | 219 | 3 | 7 |
| `features/backup.js` | Backup/Restore, Datenschutz-Übersicht, Daten löschen | 334 | 20 | 3 |

#### Fenster, Seiten, Plattform

| Modul | Aufgabe | Zeilen | rein | raus |
|---|---|---:|---:|---:|
| `features/settings-window.js` | Einstellungsfenster + Zahnrad | 486 | 17 | 5 |
| `features/sidebar.js` | Steamy34-Block in der Sidebar (Hub, Zahnrad, Anordnung) | 130 | 8 | 5 |
| `features/home.js` | Steamy34-Startseite | 333 | 18 | 1 |
| `features/account.js` | My Account & Options im Steamy34-Look | 443 | 6 | 2 |
| `features/media.js` | Postseite: Fit, Autoplay, Blocked-Cover, Videooptionen | 277 | 6 | 4 |
| `features/censor.js` | Censored Mode (X) | 91 | 2 | 3 |
| `features/phone-menu.js` | ein ☰-Menü auf Handys | 120 | 1 | 2 |
| `features/site-settings.js` | Einstellungen in rule34-Cookies spiegeln | 73 | 2 | 2 |
| `features/health.js` | Selbstchecks, Debug-Info, Site-Warnung, Bewertung | 203 | 17 | 2 |
| `features/help/tips.js` | Quick-Tips-Fenster | 217 | 11 | 5 |
| `features/help/changelog.js` | Changelog + Versionsvergleich | 340 | 3 | 6 |
| `features/help/tour.js` | Willkommens-Tour + Handy-Guide | 412 | 14 | 5 |

---

## 6. Kopplung

### 6.1 Wer hängt an wem?

Vollständige Liste (Modul → direkt importierte Module). Sie ist lang, weil das
Userscript bewusst viele Querverbindungen hat; sie ist aber die ehrliche
Antwort auf „welche Module sind gekoppelt“.

<details>
<summary><b>Vollständige Import-Liste (aufklappen)</b></summary>

- `config/defaults.js` → —
- `config/links.js` → —
- `config/page.js` → `config/settings.js`
- `config/schema.js` → —
- `config/settings.js` → `config/defaults.js`
- `features/account.js` → `config/settings.js`, `features/blacklist-panel.js`, `features/settings-window.js`, `features/site-settings.js`, `lib/dom.js`, `lib/site.js`
- `features/adblock.js` → `config/page.js`
- `features/api.js` → `config/links.js`, `config/page.js`, `lib/dom.js`, `lib/icons.js`
- `features/backup.js` → `config/settings.js`, `features/blacklist.js`, `features/collections.js`, `features/downloads/files.js`, `features/downloads/track.js`, `features/favourites.js`, `features/following.js`, `features/media.js`, `features/popup/auto-next.js`, `features/popup/info.js`, `features/popup/theater.js`, `features/search/query.js`, `features/search/saved.js`, `features/settings-window.js`, `features/stats.js`, `features/tag-bars.js`, `lib/dom.js`, `lib/format.js`, `lib/storage.js`, `state.js`
- `features/blacklist-panel.js` → `config/settings.js`, `features/account.js`, `features/blacklist.js`, `features/search/box.js`, `features/tag-bars.js`, `lib/dom.js`, `lib/format.js`, `lib/site.js`
- `features/blacklist.js` → `config/settings.js`, `lib/dom.js`, `lib/site.js`, `state.js`
- `features/censor.js` → `config/settings.js`, `lib/dom.js`
- `features/collections-sync.js` → `config/page.js`, `config/settings.js`, `features/api.js`, `features/collections.js`, `features/downloads/batch.js`, `features/downloads/track.js`, `features/favourites.js`, `features/net/loader.js`, `lib/dom.js`, `lib/icons.js`, `lib/site.js`, `state.js`
- `features/collections.js` → `config/page.js`, `config/settings.js`, `features/collections-sync.js`, `features/downloads/batch.js`, `features/downloads/window.js`, `features/favourites.js`, `features/net/cloudflare.js`, `features/popup/viewer.js`, `features/sidebar.js`, `features/stats.js`, `lib/dom.js`, `lib/format.js`, `lib/icons.js`, `lib/window.js`
- `features/downloads/batch.js` → `config/settings.js`, `features/collections-sync.js`, `features/collections.js`, `features/downloads/files.js`, `features/downloads/track.js`, `features/favourites.js`, `features/net/cloudflare.js`, `features/net/fetch.js`, `features/popup/viewer.js`, `lib/dom.js`, `lib/icons.js`, `state.js`
- `features/downloads/files.js` → `config/page.js`, `config/settings.js`, `features/downloads/folder.js`, `features/downloads/track.js`, `features/popup/theater.js`, `features/popup/viewer.js`, `features/sidebar.js`, `lib/dom.js`, `lib/format.js`, `lib/site.js`, `state.js`
- `features/downloads/folder.js` → `config/page.js`, `config/settings.js`, `features/downloads/track.js`, `lib/dom.js`, `state.js`
- `features/downloads/track.js` → `config/page.js`, `config/settings.js`, `features/downloads/window.js`, `features/favourites.js`, `features/stats.js`, `lib/dom.js`, `state.js`
- `features/downloads/window.js` → `config/settings.js`, `features/api.js`, `features/collections.js`, `features/downloads/track.js`, `features/favourites.js`, `features/popup/viewer.js`, `lib/dom.js`, `lib/format.js`, `lib/window.js`, `state.js`
- `features/favourites.js` → `config/page.js`, `config/settings.js`, `features/collections-sync.js`, `features/downloads/batch.js`, `features/downloads/files.js`, `features/downloads/folder.js`, `features/downloads/track.js`, `features/downloads/window.js`, `features/net/cloudflare.js`, `features/net/loader.js`, `lib/dom.js`, `state.js`
- `features/follow-window.js` → `config/page.js`, `config/settings.js`, `features/downloads/track.js`, `features/following.js`, `features/hover.js`, `features/infinite.js`, `features/net/cloudflare.js`, `features/net/loader.js`, `features/popup/viewer.js`, `features/tag-bars.js`, `features/thumbs.js`, `lib/dom.js`, `lib/format.js`, `state.js`
- `features/following.js` → `config/page.js`, `config/settings.js`, `features/api.js`, `features/blacklist.js`, `features/downloads/track.js`, `features/favourites.js`, `features/follow-window.js`, `features/net/cloudflare.js`, `features/net/loader.js`, `features/search/query.js`, `features/search/saved.js`, `features/tag-bars.js`, `features/thumbs.js`, `lib/dom.js`, `lib/format.js`, `lib/site.js`, `lib/window.js`, `state.js`
- `features/health.js` → `config/defaults.js`, `config/links.js`, `config/page.js`, `config/settings.js`, `features/api.js`, `features/blacklist.js`, `features/censor.js`, `features/collections.js`, `features/downloads/track.js`, `features/following.js`, `features/help/changelog.js`, `features/net/cloudflare.js`, `features/net/loader.js`, `features/search/saved.js`, `lib/dom.js`, `lib/window.js`, `state.js`
- `features/help/changelog.js` → `features/help/tips.js`, `features/help/tour.js`, `lib/window.js`
- `features/help/tips.js` → `config/page.js`, `config/schema.js`, `config/settings.js`, `features/following.js`, `features/help/changelog.js`, `features/help/tour.js`, `features/phone-menu.js`, `features/popup/theater.js`, `features/search/saved.js`, `lib/format.js`, `lib/icons.js`
- `features/help/tour.js` → `config/links.js`, `config/page.js`, `config/schema.js`, `config/settings.js`, `features/backup.js`, `features/blacklist-panel.js`, `features/following.js`, `features/help/changelog.js`, `features/help/tips.js`, `features/popup/theater.js`, `lib/dom.js`, `lib/format.js`, `lib/icons.js`, `lib/window.js`
- `features/home.js` → `config/settings.js`, `features/downloads/track.js`, `features/follow-window.js`, `features/following.js`, `features/help/tour.js`, `features/hover.js`, `features/infinite.js`, `features/net/cloudflare.js`, `features/net/loader.js`, `features/popup/viewer.js`, `features/resume.js`, `features/search/query.js`, `features/tag-bars.js`, `features/thumbs.js`, `lib/dom.js`, `lib/format.js`, `lib/storage.js`, `state.js`
- `features/hover.js` → `config/page.js`, `config/settings.js`, `features/favourites.js`, `features/net/fetch.js`, `features/thumbs.js`
- `features/infinite.js` → `config/page.js`, `config/settings.js`, `features/blacklist.js`, `features/collections-sync.js`, `features/downloads/track.js`, `features/favourites.js`, `features/following.js`, `features/hover.js`, `features/net/cloudflare.js`, `features/net/loader.js`, `features/tag-bars.js`, `features/thumbs.js`, `state.js`
- `features/media.js` → `config/page.js`, `config/settings.js`, `features/blacklist.js`, `features/sidebar.js`, `lib/dom.js`, `lib/site.js`
- `features/net/cloudflare.js` → `features/api.js`, `features/net/loader.js`, `features/settings-window.js`, `features/tag-bars.js`, `lib/dom.js`, `state.js`
- `features/net/fetch.js` → `features/api.js`, `features/net/cloudflare.js`, `features/net/loader.js`, `features/tag-bars.js`, `features/thumbs.js`
- `features/net/loader.js` → `features/net/cloudflare.js`, `features/net/fetch.js`, `state.js`
- `features/phone-menu.js` → `config/page.js`
- `features/popup/auto-next.js` → `features/favourites.js`, `features/media.js`, `features/popup/viewer.js`, `lib/dom.js`, `state.js`
- `features/popup/info.js` → `features/downloads/track.js`, `features/favourites.js`, `features/net/cloudflare.js`, `features/net/loader.js`, `lib/dom.js`, `lib/format.js`, `state.js`
- `features/popup/theater.js` → `state.js`
- `features/popup/viewer.js` → `config/page.js`, `config/settings.js`, `features/blacklist.js`, `features/collections.js`, `features/downloads/files.js`, `features/downloads/track.js`, `features/favourites.js`, `features/following.js`, `features/help/tips.js`, `features/media.js`, `features/net/cloudflare.js`, `features/net/fetch.js`, `features/popup/auto-next.js`, `features/popup/info.js`, `features/popup/theater.js`, `features/popup/zoom.js`, `features/tag-bars.js`, `features/thumbs.js`, `lib/dom.js`, `lib/format.js`, `lib/icons.js`, `lib/site.js`, `state.js`
- `features/popup/zoom.js` → `config/settings.js`, `features/net/fetch.js`, `features/popup/viewer.js`, `features/thumbs.js`, `lib/site.js`, `state.js`
- `features/quick-panel.js` → `config/page.js`, `config/settings.js`, `features/censor.js`, `features/downloads/batch.js`, `state.js`
- `features/resume.js` → `config/page.js`, `config/settings.js`, `features/downloads/track.js`, `features/infinite.js`, `features/search/query.js`, `lib/dom.js`, `lib/site.js`, `state.js`
- `features/search/box.js` → `config/page.js`, `config/settings.js`, `features/search/query.js`, `features/search/saved.js`, `features/tag-bars.js`, `lib/dom.js`, `lib/storage.js`
- `features/search/query.js` → `config/page.js`, `features/downloads/track.js`, `features/following.js`, `features/tag-bars.js`, `lib/dom.js`, `lib/site.js`, `lib/storage.js`
- `features/search/saved.js` → `config/page.js`, `features/downloads/track.js`, `features/favourites.js`, `features/follow-window.js`, `features/following.js`, `features/net/cloudflare.js`, `features/search/query.js`, `lib/dom.js`, `lib/site.js`
- `features/settings-window.js` → `config/defaults.js`, `config/links.js`, `config/page.js`, `config/schema.js`, `config/settings.js`, `features/api.js`, `features/backup.js`, `features/downloads/folder.js`, `features/health.js`, `features/help/changelog.js`, `features/help/tips.js`, `features/help/tour.js`, `features/popup/viewer.js`, `features/search/query.js`, `features/sidebar.js`, `lib/dom.js`, `lib/format.js`, `lib/icons.js`
- `features/sidebar.js` → `config/page.js`, `features/collections.js`, `features/downloads/window.js`, `features/help/changelog.js`, `features/settings-window.js`, `features/stats.js`, `lib/dom.js`, `lib/icons.js`
- `features/site-settings.js` → `config/settings.js`, `lib/site.js`
- `features/stats.js` → `features/blacklist.js`, `features/collections.js`, `features/downloads/files.js`, `features/downloads/track.js`, `features/favourites.js`, `features/following.js`, `features/net/fetch.js`, `features/popup/viewer.js`, `features/tag-bars.js`, `lib/icons.js`, `lib/window.js`
- `features/tag-bars.js` → `config/page.js`, `config/settings.js`, `features/blacklist.js`, `features/net/cloudflare.js`, `features/net/fetch.js`, `features/popup/viewer.js`, `features/search/box.js`, `features/search/query.js`, `features/thumbs.js`, `lib/dom.js`, `lib/site.js`, `state.js`
- `features/thumbs.js` → `lib/dom.js`
- `lib/dom.js` → —
- `lib/format.js` → —
- `lib/icons.js` → —
- `lib/site.js` → `lib/dom.js`
- `lib/storage.js` → —
- `lib/window.js` → —
- `main.js` → `config/page.js`, `config/settings.js`, `features/account.js`, `features/adblock.js`, `features/backup.js`, `features/blacklist-panel.js`, `features/blacklist.js`, `features/censor.js`, `features/collections-sync.js`, `features/collections.js`, `features/downloads/batch.js`, `features/downloads/files.js`, `features/downloads/folder.js`, `features/downloads/track.js`, `features/favourites.js`, `features/follow-window.js`, `features/following.js`, `features/health.js`, `features/help/changelog.js`, `features/help/tips.js`, `features/help/tour.js`, `features/home.js`, `features/hover.js`, `features/infinite.js`, `features/media.js`, `features/net/fetch.js`, `features/net/loader.js`, `features/phone-menu.js`, `features/popup/viewer.js`, `features/quick-panel.js`, `features/resume.js`, `features/search/box.js`, `features/search/query.js`, `features/search/saved.js`, `features/settings-window.js`, `features/sidebar.js`, `features/site-settings.js`, `features/stats.js`, `features/tag-bars.js`, `features/thumbs.js`, `lib/dom.js`, `lib/format.js`, `lib/site.js`, `styles/index.js`
- `meta.js` → —
- `state.js` → —
- `styles/account.js` → —
- `styles/collections.js` → —
- `styles/core.js` → —
- `styles/extras.js` → `config/settings.js`
- `styles/index.js` → `config/page.js`, `config/settings.js`, `styles/account.js`, `styles/collections.js`, `styles/core.js`, `styles/extras.js`, `styles/phone.js`, `styles/popup.js`, `styles/search.js`, `styles/site.js`, `styles/tags.js`, `styles/theme.js`, `styles/tour.js`, `styles/windows.js`
- `styles/phone.js` → —
- `styles/popup.js` → —
- `styles/search.js` → —
- `styles/site.js` → `config/settings.js`
- `styles/tags.js` → —
- `styles/theme.js` → —
- `styles/tour.js` → —
- `styles/windows.js` → —

</details>

### 6.2 Abhängigkeitszyklen

Der Importgraph enthält **74 Zyklen** (z. B. `collections ⇄ collections-sync`,
`following ⇄ follow-window`, `popup/viewer ⇄ popup/auto-next`). Das klingt
schlimmer, als es ist:

* ES-Module dürfen sich gegenseitig importieren. Aufrufe passieren erst zur
  Laufzeit, dann sind alle Funktionen definiert.
* Gefährlich wäre nur ein Zyklus, bei dem ein **Modul-Level-Ausdruck** (ein
  `const`/`let`, das sofort berechnet wird) auf ein Modul zeigt, das seinerseits
  auf dieses zugreift. Solche Ausdrücke gibt es hier nur für unabhängige
  Konstanten (CSS-Strings, Icons, Schlüsselnamen).
* esbuild macht aus Modul-`const` im IIFE-Bundle ein `var`. Ein echter
  Reihenfolgefehler würde deshalb nicht als „Cannot access before
  initialization“ auffallen, sondern als `undefined`. Genau deshalb gibt es den
  Boot-Test (Abschnitt 11): Er lädt das Bundle und prüft, dass Styles, Badges,
  Tag-Leisten, Popup und Einstellungen wirklich funktionieren.

**Ziel für später:** Wer die Kopplung senken will, ersetzt die Rückrufe
zwischen Fenstern (z. B. Following-Fenster → Popup) durch ein kleines
Event-/Callback-Objekt. Das ist ein eigenes Refactoring und war nicht Teil
dieses Splits.

---

## 7. Geteilter Zustand (`src/state.js`)

Im Monolithen waren diese Werte einfach `let`-Variablen in der einen großen
Closure. Da sie von mehreren Modulen gelesen **und geschrieben** werden,
liegen sie jetzt in einem kleinen Objekt `S`. Alle Zugriffe sind bewusst
explizit: `S.popupState` statt `popupState`.

| Feld | Startwert | wird benutzt von | wofür |
|---|---|---|---|
| `downloaded` | `null` | `downloads/track`, `downloads/window`, `backup` | Cache der heruntergeladenen Post-IDs |
| `viewed` | `null` | `downloads/track`, `backup` | Cache der gesehenen Post-IDs |
| `marksRevSeen` | `0` (später aus Storage) | `downloads/track`, `downloads/folder` | Zähler, damit andere Tabs Marken neu zeichnen |
| `folderAskShown` | `false` | `downloads/files` | Ordner-Nachfrage nur einmal pro Sitzung |
| `blCookieRepaired` | `''` | `blacklist`, `health` | merkt, ob das Cookie schon repariert wurde |
| `cfSlowUntil` | `0` | `net/cloudflare`, `net/loader` | „langsam laden“ nach einem Cloudflare-Check |
| `pageStep` | `42` | `infinite`, `resume`, `home` | Posts pro Seite (aus der Pagination gelernt) |
| `lookupRunning` | `false` | `tag-bars`, `net/cloudflare` | Tag-Lookup läuft gerade |
| `infiniteState` | `null` | `infinite`, `popup/viewer` | Zustand des Nachlade-Mechanismus |
| `fwState` | `null` | `follow-window`, `following`, `health` | offenes Following-Fenster |
| `selectMode` | `false` | `downloads/batch`, `quick-panel`, `collections-sync` | Auswahlmodus aktiv |
| `batchRunning` | `false` | `downloads/batch`, `collections-sync` | Batch läuft |
| `batchStop` | `false` | `downloads/batch`, `collections-sync` | Abbruch angefordert |
| `batchStatus` | `''` | `downloads/batch`, `collections-sync` | Text im Fortschritts-Panel |
| `popupState` | `null` | `popup/*`, `downloads/*`, `favourites`, `tag-bars`, `follow-window` | der gerade offene Post im Popup |

**Regel:** Neue geteilte Variablen kommen nach `state.js` – aber nur, wenn sie
wirklich von mehr als einem Modul geschrieben werden. Alles andere bleibt
lokal (`let` im Modul).

---

## 8. Datenflüsse (typische Wege durch den Code)

### 8.1 Posts-Seite wird aufgebaut

```
main.onReady
  → thumbs.setThumbRatios()        Seitenverhältnisse für das Grid
  → thumbs.addThumbBadges()        VID / GIF
  → tag-bars.setupTagBars()        Artist/Character-Leisten
      → blacklist.readBlocklist()  blockierte Tags
      → tag-bars.lookupTypesViaSuggestions()  unbekannte Tag-Typen
  → infinite.setupInfiniteScroll() nächste Seite bei Annäherung
      → infinite.enhanceThumbs()   neue Thumbnails dekorieren
      → hover.setupHoverPreview()  Hover für die neuen Thumbnails
```

### 8.2 Hover-Vorschau

```
hover.setupHoverPreview()
  → net/fetch.getPostMedia(url)    Postseite holen, Medien-URL finden
      → net/loader.loadPage(url)   getaktet, mit Priorität „popup“
          → net/cloudflare.*       Check erkannt? pausieren, Pill zeigen
  → Video/Bild über das Thumbnail legen
```

### 8.3 Popup öffnen

```
viewer.openPopup(thumb)
  → state.S.popupState setzen
  → net/fetch.fetchPostDoc(url)          Tags, Größe, Kommentare
  → popup/info.renderPopupInfo()         Info-Box
  → popup/info.renderComments()          Kommentare
  → downloads/track.rememberView(id)     als gesehen markieren
  → favourites.isFav(id) / styleFavButton()
  → popup/zoom.preloadNeighbours()       nächsten Post vorladen
```

### 8.4 Download (Taste B)

```
downloads/files.downloadOriginal()
  → downloads/files.confirmRedownload()  schon einmal geladen?
  → downloads/files.saveUrlAs()          speichert die Datei
      → downloads/folder.getFolderHandle()   Ordner gewählt?
          ja   → downloads/folder.writeToFolder()
          nein → saveViaBlob() / saveViaDownloader()
  → downloads/track.rememberDownload()   ✓-Marke + Historie
  → features/stats.addDlHistory()        Statistik
```

### 8.5 „N neue Posts“ bei gefolgten Artists

```
following.checkFollowing()        höchstens alle 20 Minuten
  → api.apiPosts()                mit API-Key: ein Request
      sonst net/loader.loadPage() mehrere Seiten, getaktet
  → following.updateTabBadge()    „(12) rule34“ im Tab
  → following.renderFollowBox()   Zahlen in der Sidebar
```

### 8.6 Blacklist

Die Blacklist liegt **im rule34-Cookie** `tag_blacklist`, damit sie auch auf
der Website selbst gilt. `features/blacklist.js` liest und schreibt dieses
Cookie, `features/blacklist-panel.js` ist nur die Oberfläche. Die
`Steamy34`-eigene Langfassung (`steamy34_bl_full`) erlaubt beliebig lange
Listen, die das Cookie-Limit sprengen würden.

---

## 9. Speicher (Tampermonkey)

Alles liegt lokal in `GM_getValue`. Die wichtigsten Schlüssel:

| Schlüssel | Inhalt | Modul |
|---|---|---|
| `steamy34_settings` | alle Einstellungen (nur Abweichungen von `DEFAULTS`) | `config/settings` |
| `steamy34_downloaded` | Post-ID → Zeitpunkt | `downloads/track` |
| `steamy34_viewed` | Post-ID → Zeitpunkt | `downloads/track` |
| `steamy34_unseen` | „schon gesehen“-Marker | `downloads/track` |
| `steamy34_dlhistory` | Download-Historie für die Statistik | `features/stats` |
| `steamy34_dlthumbs` | Thumbnail-URLs fürs Downloads-Fenster | `downloads/window` |
| `steamy34_dlfolder` | gewählter Ordner (Handle) | `downloads/folder` |
| `steamy34_following` | gefolgte Artists + gesehen-Zeitpunkte | `features/following` |
| `steamy34_favs` | lokal bekannte Favoriten | `features/favourites` |
| `steamy34_collections` | Collections und ihre Posts | `features/collections` |
| `steamy34_saved_searches` | gespeicherte Suchen | `search/saved` |
| `steamy34_history` | letzte Suchen | `search/query` |
| `steamy34_favtags` | Lieblings-Tags | `search/query` |
| `steamy34_pinned` | angepinnte Filter | `search/query` |
| `steamy34_tagtypes` | gelernte Tag-Typen | `features/tag-bars` |
| `steamy34_bl_full` | lange Blacklist | `features/blacklist` |
| `steamy34_bltimes` | wann ein Tag blockiert wurde | `features/blacklist` |
| `steamy34_api` | optionaler API-Key | `features/api` |
| `steamy34_theater` | Theater-Modus | `popup/theater` |
| `steamy34_video` | Video-Lautstärke/Tempo | `features/media` |
| `steamy34_sfw` | Censored Mode | `features/censor` |
| `steamy34_resume` / `s34_resume_post` | „Weiter bei Seite N“ | `features/resume` |
| `steamy34_marks_rev` | Revisionszähler für Marken | `downloads/track` |
| `steamy34_changelog_seen` | zuletzt gelesene Version | `help/changelog` |
| `steamy34_welcome_seen` / `steamy34_tips_seen` | Tour / Tips gesehen | `help/tour`, `help/tips` |

Die Schlüssel stehen in den Modulen als `const …_KEY`. `features/backup.js`
kennt die Liste aller Bereiche für Export/Import und die Datenschutz-Übersicht.

---

## 10. Wie erweitere ich was?

### Neue Einstellung

1. `src/config/defaults.js` – Standardwert hinzufügen.
2. `src/config/schema.js` – Zeile in der passenden Sektion eintragen
   (`['key', 'Label', { hint, min, max, options … }]`).
3. Im Feature `CONFIG.key` lesen.
4. Fertig – das Einstellungsfenster baut sich aus dem Schema.

### Neue Aktion auf Thumbnails

1. `src/features/thumbs.js` – Element erzeugen und an `span.thumb` hängen.
2. `src/styles/extras.js` oder `core.js` – Aussehen.
3. Wenn die Aktion einen Post braucht: `features/downloads/track.js`
   (`thumbPostId`) oder `lib/site.js`.
4. In `main.js` beim `onReady`-Block aufrufen (oder in `enhanceThumbs`
   einhängen, damit sie auch bei Infinite Scroll greift).

### Neue Netzwerk-Anfrage

**Nie** direkt `fetch`/`GM_xmlhttpRequest` benutzen, wenn es um rule34-Seiten
geht. Immer `features/net/loader.js#loadPage(url, kind)`:

* respektiert die Taktung (Menschen-freundlich),
* erkennt Cloudflare-Checks und pausiert,
* nutzt den Cache (`postDocCache`),
* hat Prioritäten (`popup`, `lookup`, `feed`, …).

### Neues Fenster

`lib/window.js#openWindow({ cls, icon, title, width })` liefert
`{ overlay, body, setTitle, setSub, close, onClose }`. Styles in
`styles/windows.js`. Für ein eigenes Aussehen eine Klasse mitgeben.

### Neuer geteilter Zustand

Nur wenn mehrere Module **schreiben**: Feld in `src/state.js` ergänzen,
im Besitzer-Modul initialisieren (siehe `marksRevSeen` in
`downloads/track.js#installTrackedWrites`) und `S.feld` benutzen.

---

## 11. Verifikation des Splits

Der Split wurde nicht „auf Sicht“ gemacht, sondern geprüft:

1. **Build:** `npm run build` läuft fehlerfrei (esbuild löst alle Importe auf;
   ein fehlender Export wäre ein harter Fehler).
2. **Syntax:** `node --check dist/Steamy34.user.js`.
3. **Vollständigkeit:** Ein AST-Vergleich der Top-Level-Bindings zeigt:
   alle 724 Namen des Originals sind vorhanden – bis auf die 15, die bewusst
   nach `S` gewandert sind. Es gibt keine Doppelten und keine Umbenennungen.
4. **Laufzeit (jsdom):** Original und Bundle wurden mit identischem
   rule34-ähnlichem HTML geladen und verglichen:
   * Posts-Liste: CSS 234.230 Zeichen, 2 VID/GIF-Badges, 3 Tag-Leisten,
     3 Seitenverhältnisse, Zahnrad, Quick-Panel, Hub, Popup öffnet/schließt,
     Einstellungen öffnen.
   * Einzelpost: CSS 236.190 Zeichen, Download-Button vorhanden.
   * White-Theme: CSS 236.943 Zeichen, `s34-theme-white`, identische Werte.
   In allen drei Szenarien waren die Ergebnisse **exakt gleich** (inklusive
   CSS-Länge), und es gab keine Fehler.
5. **Nicht geprüft:** echtes Tampermonkey in einem echten Browser, Handy-Layout,
   echte Cloudflare-Checks, `GM_download`, die File-System-Access-API,
   rule34-API-Aufrufe und das Verhalten über mehrere Seiten/Tabs. Diese Dinge
   brauchen einen echten Browser und ein echtes Konto.

**Ehrliche Einordnung:** Der Split ist verhaltensgleich für alles, was der
Boot-Test abdeckt. Er ist eine mechanische Verschiebung von Code – die Logik
wurde nicht umgeschrieben. Genau deshalb ist die Wahrscheinlichkeit hoch, dass
auch die nicht getesteten Pfade unverändert funktionieren; bewiesen ist es
nicht.

---

## 12. Lernnotizen – was an diesem Skript besonders ist

Diese Muster lohnen sich anzusehen, wenn man daraus lernen will:

1. **Ein einziges `CONFIG`-Objekt + Schema-getriebene Oberfläche.**
   `config/defaults.js` + `config/schema.js` erzeugen das komplette
   Einstellungsfenster; es gibt keine handgeschriebene Formular-Duplizierung.

2. **Farb-Engine statt drei Stylesheets.**
   `styles/theme.js#recolorCss()` liest jedes CSS, erkennt pro Deklaration die
   Rolle (Fläche, Linie, Text) und rechnet die Farbe für White/OLED um. Ein
   `KEEP_DARK_RE` schützt Dinge, die auf Bildern liegen und dunkel bleiben
   müssen.

3. **Getakteter Lader mit Prioritäten.**
   `net/loader.js` ist der Grund, warum das Skript bei vielen Hintergrund-
   Anfragen nicht wie ein Bot wirkt: Mindestabstand, Tagesbudget, Pausen nach
   Nutzer-Eingaben, Cloudflare-Erkennung.

4. **Idempotente `setup…()`-Funktionen.**
   Fast jede Funktion beginnt mit einem Guard (`if (document.querySelector(…))
   return;`). Deshalb kann sie nach jedem Infinite-Scroll-Durchlauf erneut
   aufgerufen werden, ohne doppelte Elemente zu erzeugen.

5. **Cache-Schichten.**
   `postDocCache` (Seiten), `mediaCache` (URLs), `tagTypes` (Tag-Typen),
   `downloaded`/`viewed` (IDs), `inverted` Marken. Jede Schicht verhindert
   unnötige Netzwerk-Anfragen.

6. **Blacklist im Site-Cookie.**
   Die Liste wird mit rule34 geteilt (`tag_blacklist`), die lange Fassung
   liegt lokal. Das ist ein schönes Beispiel für „Daten dort lassen, wo sie
   gebraucht werden“.

7. **Schutz vor Datenverlust.**
   `downloadedUnreadable` / `viewedUnreadable`: Schlägt das Lesen fehl, wird
   nie über die Liste geschrieben – sonst wäre die Historie weg.

8. **Ein `<style>`-Tag, `!important` bewusst eingesetzt.**
   Die Seite bringt eigene, teils sehr spezifische Regeln mit; Steamy34
   überschreibt sie zentral. Die Reihenfolge in `styles/index.js` ist Teil
   des Designs.

---

## 13. Was bewusst *nicht* geändert wurde

* Keine Feature-Änderungen, keine Umbenennungen von Funktionen, keine
  „Verbesserungen“ an der Logik.
* Der Original-Code wurde wörtlich verschoben (nur eingerückt und um
  Importe/Exporte ergänzt).
* `Steamy34.js` bleibt als Referenz liegen.
* Die 15 geteilten Variablen sind die **einzige** inhaltliche Anpassung:
  aus `let x` wurde `S.x`, damit mehrere Module denselben Wert schreiben
  können.
