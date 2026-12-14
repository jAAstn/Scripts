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

## Dokumente

- `docs/smoke-test.md` – Rauchtest im Browser (Tampermonkey): die Seiten und
  Aktionen, die der Sandkasten nicht prüfen kann.
- `docs/update-upstream.md` – neue Originalversion einspielen: Analyse,
  Erzeugung nach `.tmp/src`, Diff, Übernahme.

## Prüfung

```bash
npm run lint      # 0 Fehler; 4 Warnungen sind ungenutzte Variablen aus dem Original
npm run build     # erzeugt Steamy34.js (v3.27.3-beta)
npm test          # check-bundle + Parity-Test
```

`npm test` läuft in drei Schritten: Bundle-Vollständigkeit und Frische,
Verhaltensvergleich und die reinen Extras-Helfer.

`tools/check-bundle.mjs` prüft dreierlei: alle 1.134 Top-Level-Deklarationen
des Originals stehen im Bundle, der Userscript-Kopf ist unverändert
(`@version` gegen `src/version.js`, die übrigen 19 Zeilen gegen das Original),
und das Bundle ist **frisch** – `src/` wird im Speicher gebaut und byteweise
mit `Steamy34.js` verglichen. Ein vergessener Build fällt damit auf.

```bash
node tools/parity-test.mjs
```

`tools/parity-test.mjs` spielt **fünf Seitenarten** durch – Posts-Liste,
einzelne Post-Ansicht (`page=post&s=view`), Tags-Übersicht, Pool-Übersicht und
eine eigene Favoriten-Seite – und lässt auf jeder **Original und Bundle**
laufen (linkedom, GM_*-Attrappen, deterministischer Zufall, feste Uhr, Timer
als Attrappe, Cookie-Speicher). Beide Läufe gehen bis zum Ende der
Initialisierung (Startcode plus `onReady`-Block); Knoten und Styles je Seite:
430/6, 208/6, 126/7, 79/7, 478/7.

Die eingebauten Auszüge sind aus den Selektoren des Skripts nachgebaut, nicht
von der Live-Seite kopiert. Liegt eine echte Seite als
`tools/fixtures/<name>.html` (z. B. `fixtures/post-view.html`), nutzt der Test
diese Datei statt des Auszugs.

Tags und Pools bauen ihre Tabellen um (`s34-tgp-*`, `s34-plp-*`): Typ-Chips,
Post-Zahlen mit Balken, Aktionen je Zeile und die Filterleiste. Dafür ergänzt
der Sandkasten den Tabellenzeilen `cells` – linkedom liefert sie nicht, der
Browser schon.

Die Post-Ansicht prüft den `isPostView`-Zweig: Bild mit `Original image`-Link,
Stats-Liste, Tag-Sidebar und Tag-Formular. Daran hängen Download-Button,
Notizen-Button am Bild, Sammlungs-Knopf, Look-alike-Knopf, das Merken der
Ansicht und die gemerkten Media-Hosts (`steamy34_mediahosts`) – das sind die
Daten, die das Popup-Fenster später liest. Die Favoriten-Seite hat
echte `Remove`-Links (daran erkennt der Code die eigene Liste) und nimmt den
Account-Zweig mit, weil eigene Favoriten rule34-seitig als Account-Seite
gelten.

Verglichen werden Ausnahmen, Konsolenausgaben, `s34-*`-Klassen im DOM, alle
`<style>`-Elemente (IDs, Inhalts-Hash), DOM-Knotenzahl, ein Hash über das
Body-HTML, der komplette Storage-Inhalt und der Seitentitel – auf beiden
Seiten identisch, inklusive der 336 KB eingefügten CSS. Jede Seite hat
zusätzlich eine Erwartung (Pflicht-Styles, Pflicht-Klassen, Pflicht-Storage):
bleibt eine Seite stumm, schlägt der Test fehl, statt zwei leere Läufe als
„gleich“ zu melden.

Wirft einer der Läufe eine Ausnahme, schlägt der Test fehl, statt die gleiche
Ausnahme als „gleich“ zu werten. Damit ist das Verhalten für **diese fünf**
Seitenarten belegt, nicht für jede rule34-Seite: Netzwerk, Downloads, Video,
das Popup-Fenster im Betrieb und die API hat der Sandkasten nicht. Auch
Comments-, Forum-, Doku-, Account- und Options-Seite sind nicht abgedeckt.

## Werkzeuge (nur für den Umbau)

| Datei | Zweck |
| --- | --- |
| `tools/analyze-source.mjs` | Original → `tools/analysis.json` (Aussagen, Reads/Writes) |
| `tools/module-map.mjs` | Modulliste, Startnamen, Setter, Patches |
| `tools/generate-modules.mjs` | schreibt `src/` neu (Importe, Exporte, `mount()`, `init.js`); `--out <dir>` schreibt woanders hin |
| `tools/template-lines.mjs` | erkennt offene Template-Literale, damit Einrücken CSS/HTML nicht verändert |
| `tools/check-bundle.mjs` | Vollständigkeit, Userscript-Kopf und Bundle-Frische |
| `tools/parity-test.mjs` | Verhaltensvergleich Original ↔ Bundle auf fünf Seitenarten |

`tools/analysis.json` ist abgeleitet und wird nicht versioniert; vor dem
Neu-Erzeugen der Module einmal `node tools/analyze-source.mjs` laufen lassen.

## Extras dieser Fassung (nicht im Original)

Diese Zusätze stehen hinter **Settings → Extras** (Standard an, ein Schalter für
alles):

- **Bibliothek-Check** im Downloads-Fenster: liest den eigenen Download-Ordner
  (File System Access), vergleicht ihn mit den gemerkten Downloads und zeigt
  fehlende Dateien, Dateien ohne Marke (ein Klick markiert sie, mit Undo) und
  exakte Doppel (gleiche Größe, dann SHA-256). Nur Lesen, nichts wird gelöscht;
  das Hashen ist begrenzt (512 MB gesamt, 64 MB je Datei).
- **Notizen-Fenster** (Settings → Privacy & data → „✎ Your notes“): alle
  privaten Notizen mit Suche, Post-Link und Löschen samt Undo.
- **Watch later als Warteschlange**: im Popup „✓ Done“, die Sammlungs-Karte
  zeigt „N open“, der Toast bietet „Next open“.
- **Backup-Wächter**: „Last backup“ in Privacy & data und ein ruhiger Hinweis
  (höchstens einmal pro Woche), wenn das Backup älter als 30 Tage ist.
- **New for you**: eine Zeile „✨ New for you“ in der Following-Leiste und ein
  Fenster mit allen neuen Posts (Following, gespeicherte Suchen, offene
  Watch-later-Queue). Von jeder Zeile geht es zu den Posts oder ins Dossier.
- **Künstler-Dossier**: alles, was lokal zu einem Tag bekannt ist – neue Posts,
  Downloads, Favoriten, Sammlungen, Notizen, Watch later und die neuesten
  Bilder. Einstieg über „New for you“ und über das Rechtsklick-Menü eines Tags.
- **Bibliothek-Suche** im Downloads-Fenster: ein Feld über Downloads,
  Favoriten, Sammlungen (Name und Tags) und Notizen. Passt ein Post an mehreren
  Stellen, steht er einmal da – mit allen Fundstellen.
- **Doppel-Schutz beim Speichern**: vor dem Schreiben wird der Inhalt gehasht
  (SHA-256). Ist dasselbe Bild schon unter einer anderen Post-Nummer da, fragt
  steamy34 einmal nach („Download anyway“). Dateien über 64 MB werden nicht
  gehasht; gespeicherte Hashes nutzt auch der Bibliothek-Check. Sie liegen
  lokal unter `steamy34_filehashes` (höchstens 3.000) und stehen im
  Datenschutz-Bereich zum Löschen.

Die Haken in den portierten Modulen sind Events und kleine Parameter, damit kein
portiertes Modul die Extras importiert (kein Zyklus): `s34-downloads-rendered`,
`s34-open-notes`, `s34-followbox-rendered`, `s34-tag-menu` (mit
`s34-close-menu`) und `postId` an `saveUrlAs`. Dazu die Einstellungen `extras`,
`backupReminder` und `dupGuard`. Alle 33 Haken – auch Import und `mountExtras()`
in `init.js` – stehen als PATCHES in `tools/module-map.mjs`; der Generator setzt
sie beim Erzeugen ein. `node tools/extras-hooks.mjs` prüft 30 Stichproben davon,
`npm test` führt den Check aus.

Die Extras sind **nicht portiert**. Der Parity-Test startet deshalb mit
`extras: false` und prüft weiter den Port; `npm test` prüft zusätzlich die
reinen Helfer in `tools/extras-test.mjs` und die Haken. `node
tools/parity-test.mjs --extras` startet das Bundle mit Extras und öffnet
Bibliothek-Check, Notizen, New for you, Bibliothek-Suche und Dossier. Beim
Erzeugen aus einer neuen Originalversion bleiben die acht Module (`extras.js`,
`extras-pure.js`, `extras-ui.js`, `backup-state.js`, `inbox.js`, `dossier.js`,
`library-search.js`, `dup-guard.js`) beim Kopieren stehen; die Haken setzt der
Generator aus den PATCHES neu. Prüfung und Ablauf: `docs/update-upstream.md`.
