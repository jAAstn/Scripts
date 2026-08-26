# modern scroll (Fork v4.6)

Eigenständiger Fork der Browser-Erweiterung **modern scroll** (Upstream: [Christoph142/modern-scroll](https://github.com/Christoph142/modern-scroll)).
Version: **4.6** — Chromium-basiert (MV3), funktioniert auch in Firefox.

## Was dieser Fork anders macht

**Fehlerbehebungen gegenüber v4.5:**

- **Scrollbar erscheint zuverlässig** — die Initialisierung versucht es wiederholt, bis `document.body` und `document.scrollingElement` existieren, statt nach dem ersten Fehlschlag still aufzugeben. Das behebt die fehlende Scrollbar auf `file://`-Seiten, in Hintergrund-Tabs und auf langsamen Seiten (z. B. simpcity.cr), die vorher nur durch Tab-Wechsel oder Reload repariert werden konnte.
- **Kein `IndexSizeError` mehr** — die `--vbar-height`-Regel wird per CSSOM in-place aktualisiert, statt per `removeRule`/`addRule` neu aufgebaut zu werden. Der alte Code hat pro Resize eine Regel vom Ende des Stylesheets entfernt (irgendwann auch `--max-top` → der Daumen sprang nach jeder Bewegung wieder nach oben, Farben brachen weg) und crashte mit `IndexSizeError: removeRule … (4294967295)`, sobald nur noch eine Regel übrig war.
- **MV3-Manifest korrekt** — `background.scripts`/`preferred_environment` (MV2-Überbleibsel) entfernt, nur noch `service_worker`.
- **Kein „Could not establish connection"** mehr aus `background.js` (unbehandelte `tabs.sendMessage`-Promises abgefangen).
- **Keine Retry-Endlosschleife** nach Extension-Reload („Extension context invalidated" wird erkannt und abgebrochen).
- **Kein Scrollbar-Flackern beim Seitenladen** — native Scrollbars werden sofort beim Script-Start (vor dem ersten Paint) ausgeblendet.

**Entfernte Funktionen:**

- **Horizontale Scrollbar komplett entfernt** — die Elemente `#ms_h_container` / `#ms_hbar` / `#ms_hbar_bg` werden nicht mehr ins Shadow-DOM gebaut; native horizontale Scrollbars sind überall ausgeblendet (`overflow-x: hidden` + `height: 0`). Horizontales Seiten-Scrollen ist deaktiviert.
- **Superbar-Option entfernt** — Checkbox, Defaults, Locales und sämtlicher Code (CSS, Drag-Handler, Minipage, `toggle_superbar`-API). Die Superbar hing an der horizontalen Leiste und war durch deren Entfernung tot.
- **Toter Overscroll-Button (↻)** — war bereits deaktiviert, das ungestylte `<div class="action_button">` kann nicht mehr auftauchen.

## Installation (Chromium/Edge/Brave)

1. `chrome://extensions` (bzw. `edge://extensions`, `brave://extensions`) öffnen.
2. „Entwicklermodus" aktivieren.
3. „Entpackte Erweiterung laden" → den Ordner **`Modern Scroll/`** auswählen.
4. Nach Änderungen am Code: auf der Extensions-Seite den **Neu laden**-Button (↻) klicken und betroffene Tabs neu laden.
5. Alte Fehlereinträge unter „Fehler" mit „Alle löschen" leeren.

## Struktur

```
Modern Scroll/
├── manifest.json            MV3-Manifest (service_worker)
├── modern_scroll.js         Content-Script (komplette Logik, eine Datei)
├── background.js            Service Worker (Kontextmenü, Zoom, Dialogs)
├── options/                 Optionsseite (options.html, prefs.js, options.css)
├── _locales/                Übersetzungen (en, de)
├── img/                     Icons
├── docs/                    Fork-Dokumentation (Architektur, Performance, Roadmap)
├── README.md
└── CHANGELOG.md
```

## Nützliche Hinweise

- **Einstellungen:** Optionen werden in `chrome.storage.sync` gespeichert und über die Optionsseite (`Modern Scroll/options/options.html`) verwaltet.
- **Domain-Deaktivierung:** Über das Kontextmenü (Rechtsklick → „Auf dieser Seite deaktivieren") lässt sich modern scroll pro Domain abschalten.
- **Autocoloring:** Die Farbe der Leisten orientiert sich standardmäßig an der Seite (`auto_coloring`), kann aber in den Optionen deaktiviert werden.
