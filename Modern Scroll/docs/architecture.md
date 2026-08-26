# Architektur

## Überblick

`modern_scroll.js` ist ein einziges Content-Script (IIFE), das in **jedem Frame** (`all_frames: true`) ab `document_start` läuft. Es baut eine eigene Scrollbar-Leiste in ein **Shadow DOM** (`#modern_scroll`) und versteckt/stylt die nativen Scrollbars der Seite über ein globales `<style id="ms_style">`.

```
document_start (alle Frames)
  └─ hide_native_scrollbars_immediately()   → <style id="ms_style"> vor dem ersten Paint
  └─ check_if_tab_needs_bars()
       └─ check_if_tab_is_ready()           → pollt alle 50 ms bis document.body
       │                                      UND document.scrollingElement existieren
       └─ initialize()
            └─ add_ms()  (async, Retry-Loop)
                 ├─ load_prefs()             → browser.storage.sync.get (Defaults)
                 ├─ inject_css()             → Shadow-<style> + globales #ms_style
                 ├─ add_bars()               → Shadow-DOM: nur vertikale Leiste + Cover + Cursor
                 ├─ add_buttons()            → Scroll-Buttons (optional)
                 ├─ add_scrollingfunctions() → Tastatur/Maus-Rad/Mittelklick
                 ├─ add_external_interface() → window.modernscroll.* (optional)
                 └─ add_dimension_checkers() → Resize-/Mutation-/Theme-Observer
```

## Bootstrap & Retry (v4.6)

- `check_if_tab_is_ready()` wartet auf `document.body` **und** `document.scrollingElement` (auf `file://`-Seiten im Quirks-Mode ist `scrollingElement` bis zum `<body>`-Aufbau `null`; Hintergrund-Tabs sind über `document.hidden` abgedeckt).
- `initialize()` ruft `add_ms()` auf und wiederholt es alle 100 ms (max. 200 Versuche), bis es `true` liefert. Damit `add_ms()` sauber wiederholbar ist, räumt der `catch`-Block auf: Listener werden entfernt, `#modern_scroll` wird aus dem DOM genommen.
- **Context-Invalidierung**: Wurde die Extension während geöffneter Tabs neu geladen, ist `browser.runtime.id` weg bzw. die Fehlermeldung enthält „Extension context invalidated" → die Retry-Loop stoppt sofort (kein Endlos-Spam).
- **Fallback bei sehr langsamen Seiten**: Ein einmaliger `window.onload`-Listener setzt den Versuchs-Zähler zurück und stößt `initialize()` erneut an (Hilft u. a. simpcity.cr, wo das Dokument erst nach langer Ladezeit scrollbar wird).
- `visibilitychange` → `add_or_remove_ms()`: versteckte Tabs geben die Leisten frei (Ressourcen), beim Zurückwechseln läuft derselbe Retry-Pfad.

## Shadow-DOM-Aufbau (nach v4.6)

```
#modern_scroll (div, an document.scrollingElement)
└─ shadowRoot (open)
   ├─ <style>                 Shadow-CSS (custom bars)
   ├─ #modern_scroll_bars
   │   ├─ #ms_page_cover      Overlay beim Ziehen / Mittelklick
   │   ├─ #ms_middleclick_cursor
   │   └─ #ms_v_container
   │       ├─ #ms_vbar_bg > #ms_vbar_bg_ui
   │       ├─ #ms_vbar > #ms_vbar_ui      ← der Daumen
   │       └─ #ms_bookmarks
   └─ #modern_scroll_buttons  (optional)
```

**Nicht mehr vorhanden:** `#ms_superbar`, `#ms_h_container`, `#ms_hbar`, `#ms_hbar_bg`, `.action_button` (↻). `hbar` ist im Code als `null` (Guard) erhalten, damit alle verbliebenen Referenzen (z. B. `squeeze_bars`, `arrowkeyscroll`) keine Fehler werfen.

## Die `--vbar-height`-Mechanik (und der entfernte Bug)

Die vertikale Leiste bezieht ihre Höhe aus einer CSS-Variable des Shadow-Stylesheets:

```css
:host { --max-top: calc(100vh - var(--vbar-height)); }
:host { --vbar-height: 30px; }
```

- **Positionierung** erfolgt in Chromium ≥ 121 rein per CSS (`animation-timeline: scroll(root y)` → `@keyframes scrolldown { to { top: var(--max-top) } }`); in Browsern ohne Support übernimmt `reposition_bars()` die Berechnung per JS (`js_repositioning`).
- **Höhe** wird bei Größen-/Content-Änderungen von `resize_vbar()` angepasst. **v4.6-Fix:** Die vorhandene `:host`-Regel wird per `rule.style.setProperty("--vbar-height", …)` in-place aktualisiert. 

  Der alte Code machte `removeRule(cssRules.length-2)` + `addRule(…, cssRules.length-1)`. Da `addRule` in Chromium trotz Index am Ende einfügt, wurde **pro Aufruf eine Regel vom Stylesheet-Ende entfernt**: `--vbar-height` → `--hbar-width` → `--max-top` (Daumen sprang nach oben) → `@media print` → … bis `removeRule(-1)` den `IndexSizeError (4294967295)` warf. Dieser Pfad existiert nicht mehr; die Regelanzahl bleibt konstant (im Browser-Test über 20 Zyklen verifiziert).

## Globale Scrollbar-Versteckung

`<style id="ms_style">` (document.head):

- `html, body { scrollbar-width: none !important; overflow-x: hidden !important; }` → native Leisten versteckt + **horizontales Seiten-Scrollen deaktiviert** (dauerhaft gewollt).
- `body *::-webkit-scrollbar { height: 0 !important; }` → keine horizontalen Scrollbars innerer Elemente.
- Optional (`style_element_bars`): vertikale Scrollbars innerer Elemente werden gestylt (`width`, Track, Thumb, Hover).
- `inject_css()` ersetzt `#ms_style` je nach Einstellungen; `fullscreen_only`-Nutzer bekommen native Leisten außerhalb des Vollbilds zurück.

## Kontextmenü / Optionsseite

- `background.js` (Service Worker) erzeugt die Kontextmenü-Einträge und steuert Sichtbarkeit („Auf dieser Seite aktivieren/deaktivieren"), Zoom-Übertragung und Dialoge. Alle `tabs.sendMessage`-Aufrufe sind mit `.catch()` abgesichert.
- Die Optionsseite (`options/options.html`) lädt `prefs.js` **und** `../modern_scroll.js`, um eine Live-Vorschau zu zeigen (der Pfad zeigt seit v4.6 wieder korrekt in den Root).
