# Changelog

Neueste Version zuerst.

## v4.6 (Fork)

Alle Änderungen gegenüber v4.5 (Upstream-Stand).

### Behobene Fehler

- **Scrollbar erscheint zuverlässig** — Initialisierung pollt jetzt weiter, bis `document.body` **und** `document.scrollingElement` existieren, und wiederholt `add_ms()`, bis es wirklich Erfolg hat (100 ms-Intervall, großzügiges Budget von 200 Versuchen + erneuter Anlauf bei `window.onload`). Vorher brach die Initialisierung still ab und die Scrollbar fehlte dauerhaft, bis man den Tab wechselte oder neu lud — betraf `file://`-Seiten (Quirks-Mode), Hintergrund-Tabs und langsame Seiten wie simpcity.cr.
- **`IndexSizeError: removeRule … (4294967295)`** — behoben. `resize_vbar()` hat die `--vbar-height`-Regel per `removeRule(cssRules.length-2)` + `addRule(…, cssRules.length-1)` ersetzt; dadurch wurde pro Aufruf eine Regel vom Ende des Stylesheets „gefressen" (erst `--vbar-height`, dann `--hbar-width`, dann `--max-top`, dann `@media print` …). Sobald nur noch eine Regel übrig war, crashte `removeRule(-1)`. Jetzt wird die bestehende `:host { --vbar-height: … }`-Regel per `style.setProperty` in-place aktualisiert — die Regelanzahl bleibt konstant.
- **Daumen springt nach jeder Bewegung nach oben** — Nebeneffekt desselben Bugs: Die `--max-top`-Variable (Position des Daumens) wurde vom removeRule-Dance mit aufgefressen. Durch den In-place-Fix bleibt sie erhalten.
- **Farben lassen sich nicht mehr ändern / brechen weg** — ebenfalls Folge des zerstörten Stylesheets. Die `:host`-Regel mit `--color`/`--color_bg` bleibt jetzt unangetastet; Farb-Änderungen in den Optionen greifen wieder.
- **`'background.scripts' requires manifest version of 2 or lower`** — behoben: MV2-Überbleibsel (`scripts`, `preferred_environment`) aus dem `background`-Block entfernt, es bleibt nur `"service_worker": "background.js"`.
- **`Uncaught (in promise) Error: Could not establish connection. Receiving end does not exist.`** (aus `background.js`) — die unbehandelten `tabs.sendMessage`-Promises im Kontextmenü-Handler werden jetzt mit `.catch()` abgefangen.
- **Retry-Endlosschleife nach Extension-Reload** — „Extension context invalidated" wird erkannt (Prüfung auf `browser.runtime.id` / Fehlermeldung) und die Initialisierung bricht ab, statt endlos „initialization failed, retrying…" zu loggen.
- **Native Scrollbar flackert beim Laden (≈1 ms)** — native Scrollbars werden bereits beim Script-Start (vor dem ersten Paint) per sofortig injiziertem `<style id="ms_style">` ausgeblendet, bevor die eigenen Leisten stehen.
- **Optionsseite lud kein Script** — `options.html` referenzierte noch `../includes/modern_scroll.js`; da die Datei in den Ordner-Root gewandert ist, zeigt der Pfad jetzt auf `../modern_scroll.js`.

### Neue Funktion

- **Horizontale Scrollbar dauerhaft entfernt.** `#ms_h_container`, `#ms_hbar`, `#ms_hbar_bg` werden nicht mehr ins Shadow-DOM gebaut. Native horizontale Scrollbars sind überall versteckt (`html, body { overflow-x: hidden !important; }` + `body *::-webkit-scrollbar { height: 0 !important; }`), horizontales Seiten-Scrollen ist damit deaktiviert. Alle ~30 Referenzen auf die horizontale Leiste wurden entfernt bzw. null-sicher gemacht.

### Entfernt (aufgeräumt)

- **Superbar-Option komplett entfernt** — Checkbox, Defaults (`show_superbar`, `show_superbar_minipage`, `superbar_opacity`), Locale-Einträge (en/de) und sämtlicher Code: CSS (`#ms_superbar`-Regeln, `--max-top`-Animation), DOM-Element, `pointerdown`-Handler, `drag_super`/`drag_super_move`/`drag_super_end`, `show_minipage`, `resize_superbar`, `toggle_superbar`-API und der Superbar-Block in `reposition_bars()`. Die Superbar war eine Kombination aus horizontaler + vertikaler Leiste und damit durch die Entfernung der horizontalen Leiste funktionslos.
- **Toter Overscroll-Button (↻)** — `<div class="action_button">` samt CSS und Handlern entfernt (war bereits hinter `&& false` deaktiviert, konnte aber als ungestyltes Div unten links auftauchen).
- **Tote `--hbar-width`-Regel** aus dem Shadow-CSS entfernt.
- **`hbar_at_top`-Option** („Horizontale Leiste oben anzeigen") entfernt — sinnlos ohne horizontale Leiste.

### Hinweise

- Die **„Scrollbar innerhalb der Seite"-Optionen** (`style_element_bars`, `autohide_element_bars`) funktionieren weiterhin für vertikale Scrollbars; horizontale Scrollbars innerer Elemente sind dauerhaft auf Höhe 0.
- **`fullscreen_only`-Nutzer** (`style_element_bars = 0`): Native (vertikale) Scrollbars werden außerhalb des Vollbilds wieder angezeigt, da der Startup-Hide-Style nach dem Laden der Einstellungen durch die präferenzabhängige Fassung ersetzt wird.
- Der Fork basiert auf dem Stand von `55fd14f` („Remove horizontal bar, refactor initialization") — diese Änderungen sind in v4.6 enthalten.
