# Steamy34 – modulare Fassung (3.27.3-beta)

Das Userscript **Steamy34** von steamycorner, aufgeteilt aus der Einzeldatei
`.Basis/Steamy34 - 3.27.3-beta.js` (26.984 Zeilen) in **76 ES-Module** unter
`src/`, dazu `src/version.js` und `src/init.js`. `build.js` (esbuild) fügt sie
wieder zu einer installierbaren Datei `Steamy34.js` zusammen, `eslint` prüft
die Module.

Der Userscript-Code selbst stammt von **steamycorner** und steht unter
**CC BY-NC-SA 4.0** (siehe Kopf der Originaldatei). Diese Fassung ist eine
Umstrukturierung, keine eigene Entwicklung; Weitergabe nur mit Namensnennung,
nicht kommerziell und unter derselben Lizenz.

## Befehle

```bash
npm install            # einmalig (esbuild, eslint, linkedom, acorn)
npm run build          # src/ → Steamy34.js, Version aus src/version.js
node build.js --bump   # baut und erhöht die Minor-Version
node build.js --watch  # baut bei jeder Änderung unter src/ neu
npm run lint           # eslint über src/ + build.js
npm test               # Bundle-Vollständigkeit + Verhaltensvergleich (siehe unten)
```

## Aufbau

```
src/
  version.js            eine Quelle für @version im Bundle
  init.js               Einstiegspunkt: Startcode aller Module, dann die
                        Haupt-Initialisierung (Original: der onReady-Block am Ende)
  core/                 settings.js (DEFAULTS, CONFIG, params, onReady)
                        helpers.js (Tags, Long-Strip-Zoom, Original-URL)
  styles/               die CSS-Konstanten, nach Bereich getrennt
                        (theme-dark, layout, core, extras, windows, popup,
                        phone, tour, pages, forms)
  ui/                   theme (Farbmodi, injectStyles), tag-menu, toast,
                        settings-menu, thumb-buttons, quick-panel, windows,
                        topnav, popup, phone-menu, logo
  features/             je eine Funktion: download (Dateinamen, Tracking,
                        Ordner/Speichern), notes, media, blocklist,
                        search-actions, hover-preview, page-queue,
                        search-syntax, search-box, posts-page, thumb-tags,
                        infinite-scroll, following, censored, support,
                        favourites, resume, saved-searches, api, backup,
                        sync-code, popup-info, auto-next, collections-sync,
                        collections, downloads-window, popup-zoom,
                        folder-import, look-alikes, look-alike-marks, shuffle,
                        favourites-index, quick-tips, changelog, mobile-guide,
                        welcome, blacklist-manager, following-window, home,
                        site-menu, account-home, versions, tag-counts, tag-sort
  pages/                options, account, comments, tags, pools, forum, docs
```

`tools/module-map.mjs` ist die maßgebliche Zuordnung: pro Modul stehen dort die
Datei, ein Kurztitel und die **erste Deklaration** des Bereichs im Original.
Grenzen sind Namen, keine Zeilennummern – ein Versionssprung im Original
verschiebt die Bereiche dadurch nicht.

## Wie die Aufteilung funktioniert

`tools/analyze-source.mjs` liest das Original mit acorn, bildet die 1.193
Top-Level-Aussagen und ermittelt per Scope-Analyse (shadowing-fest), welche
Aussage welche Top-Level-Namen liest und schreibt. `tools/generate-modules.mjs`
schneidet daraus die Module und erzeugt:

- **Importe/Exporte**: exportiert wird nur, was ein anderes Modul liest. Das
  ergibt eine kleine, sichtbare Modul-API statt 1.100 offener Namen.
- **`mount()`** für Code, der im Original fest im IIFE-Rumpf stand
  (Event-Listener, `onReady(...)`, `injectStyles()`, Style-Injektionen).
  `src/init.js` ruft diese `mount()`-Funktionen in der Reihenfolge des
  Originals auf, direkt nach dem Laden, vor der Haupt-Initialisierung.
- **Setter** für die wenigen Zustände, die ein anderes Modul schreibt
  (`pageStep`, `fwState`, `batchRunning`, `favMix`, …). ESM-Importe sind nur
  lesbar; das besitzende Modul exportiert deshalb z. B. `setPageStep()`.

Drei Stellen greifen beim **Modul-Laden** auf ein anderes Modul zu (nicht erst
im Funktionsrumpf): `FW_FILTERS` (liest `SEARCH_FILTERS`) und `TC_CSS` (liest
`THUMB_NO_HOVER`). Bei Import-Zyklen kann das zu früh passieren; deshalb ist
`FW_FILTERS` dort ein Getter und `TC_CSS` eine Funktion `tcCss()`. Diese beiden
und die Setter sind die einzigen inhaltlichen Änderungen am Code.

Zeilenenden sind im Original gemischt (CRLF und LF), die Module sind
einheitlich LF. Das betrifft nur Whitespace in CSS-/HTML-Zeichenketten.

Die angezeigte Version ist wie im Original `CURRENT_VERSION = CHANGELOG[0].v`
(also `Beta 3.27.3`): `compareVersions()` liest daraus die Stufe alpha/beta/
release, ein `3.27.3-beta` wäre für sie eine *ältere* Alpha und der
„Was ist neu“-Hinweis nach einem Update würde ausbleiben. `src/version.js`
enthält nur den Text für `@version` im Kopf.

`src/` ist erzeugt: `tools/module-map.mjs` sagt, welche Originalstelle in
welchem Modul liegt. Handänderungen in `src/` bleiben gültig, solange
`node tools/generate-modules.mjs` nicht erneut läuft – sonst gilt wieder die
Zuordnung.

## Prüfung

```bash
npm run lint      # 0 Fehler; 4 Warnungen sind ungenutzte Variablen aus dem Original
npm run build     # erzeugt Steamy34.js (v3.27.3-beta)
npm test          # check-bundle + Parity-Test
```

`tools/check-bundle.mjs` prüft, dass alle 1.134 Top-Level-Deklarationen des
Originals im Bundle stehen und der Userscript-Kopf (20 `@`-Zeilen) unverändert
ist.

```bash
node tools/parity-test.mjs
```

`tools/parity-test.mjs` startet **Original und Bundle** im gleichen Sandkasten
(linkedom mit einer rule34-Posts-Seite, GM_*-Attrappen, deterministischer
Zufall, Timer als Attrappe, Cookie-Speicher) und führt beide bis zum Ende der
Initialisierung aus: Startcode plus `onReady`-Block, aus 46 Fixture-Knoten
werden dabei 400. Verglichen werden Ausnahmen, Konsolenausgaben, `s34-*`-Klassen
am `<html>`, alle eingefügten `<style>`-Elemente (IDs, Länge, Inhalts-Hash),
DOM-Knotenzahl, Storage-Schlüssel und Seitentitel – alles identisch, inklusive
der 336 KB eingefügten CSS.

Wirft einer der beiden Läufe eine Ausnahme, schlägt der Test fehl, statt die
gleiche Ausnahme als „gleich“ zu werten. Damit ist das Verhalten für **diesen**
Seitenaufbau belegt, nicht für jede rule34-Seite: Netzwerk, Downloads, Video
und die API hat der Sandkasten nicht.

## Werkzeuge (nur für den Umbau)

| Datei | Zweck |
| --- | --- |
| `tools/analyze-source.mjs` | Original → `tools/analysis.json` (Aussagen, Reads/Writes) |
| `tools/module-map.mjs` | Modulliste, Startnamen, Setter, Patches |
| `tools/generate-modules.mjs` | schreibt `src/` neu (Importe, Exporte, `mount()`, `init.js`) |
| `tools/template-lines.mjs` | erkennt offene Template-Literale, damit Einrücken CSS/HTML nicht verändert |
| `tools/eval-time-deps.mjs` | findet Deklarationen, die beim Laden auf andere Top-Level-Namen zugreifen |
| `tools/check-bundle.mjs` | Vollständigkeit (Deklarationen, Userscript-Kopf) |
| `tools/parity-test.mjs` | Verhaltensvergleich Original ↔ Bundle |

`tools/analysis.json` ist abgeleitet und wird nicht versioniert; vor dem
Neu-Erzeugen der Module einmal `node tools/analyze-source.mjs` laufen lassen.
