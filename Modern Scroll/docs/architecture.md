# Architektur (v4.6)

## Überblick

```
manifest.json (MV3)
 ├── content_scripts → modern_scroll.js  (document_start, all_frames, <all_urls>)
 ├── background.service_worker → background.js
 └── options_page → options/options.html  (+ prefs.js, options.css, _locales)
```

- `modern_scroll.js` ist ein IIFE-Content-Script, das pro Frame läuft.
- Das UI lebt in einem **Shadow-DOM** (`#modern_scroll` → `ms`, `attachShadow({mode:"open"})`), damit Seiten-CSS es nicht beeinflusst.
- Einstellungen liegen in `browser.storage.sync` (Standardwerte in `load_prefs()`).

## Bootstrap-Flow

```
check_if_tab_needs_bars (IIFE)
 └─ check_if_tab_is_ready   ← pollt alle 50 ms, bis document.body UND document.scrollingElement existieren
     └─ initialize()         ← entfernt visibilitychange-Handler, hängt add_or_remove_ms an
         └─ add_ms()         ← async; baut Shadow-DOM auf; retry bis Erfolg (max. 50 Versuche, 50 ms)
```

- **Warum der Retry?** `add_ms()` brach früher still ab, wenn `document.scrollingElement` noch `null` war (Quirks-Mode bei `file://`, Hintergrund-Tabs). Es gab keinen zweiten Versuch → keine Scrollbar bis zum nächsten `visibilitychange`/Reload.
- `initialize()` wiederholt `add_ms()` bei `false`-Rückgabe bis zu 50 Mal. Bei **„Extension context invalidated“** (Extension wurde neu geladen) gibt `add_ms()` sofort `true` zurück → kein sinnloses Weiterretten (der Kontext ist unwiderruflich tot).
- `add_ms()` ist try/catch-geschützt: Bei Fehlern wird aufgeräumt (Listener entfernt, Container entfernt) und `false` geliefert, damit der Retry sauber neu starten kann.
- `add_or_remove_ms()` (Tab-Wechsel): `document.hidden` → `remove_ms()`, sonst `initialize()` — nutzt dieselbe Retry-Logik.

## Shadow-DOM-Aufbau (nach v4.6)

```
#modern_scroll (Shadow-Root „ms“)
 ├── <style>                      ← inject_css(), wird bei Theme-/Settings-Änderungen neu geschrieben
 └── #modern_scroll_bars
      ├── #ms_page_cover
      ├── #ms_middleclick_cursor
      ├── #ms_superbar            ← vorhanden, aber wirkungslos ohne hbar (resize_superbar → early return)
      └── #ms_v_container
           ├── #ms_vbar_bg > #ms_vbar_bg_ui
           ├── #ms_vbar    > #ms_vbar_ui
           └── #ms_bookmarks
```

**Entfernt in v4.6:** `#ms_h_container`, `#ms_hbar_bg`, `#ms_hbar`, `.action_button` (↻), `#ms_page_cover`-Overscroll-Handler. Das Shadow-DOM enthält nur noch die vertikale Leiste.

## CSS-Injektion (`inject_css`)

- Eine große Regel-Liste (`ms_style`) wird in ein `<style>`-Element im Shadow-Root geschrieben (`innerHTML`-Ersetzung bei Änderungen, z. B. `theme_observer`-Mutationen).
- Der **Seiten-weite** Style (nativer Scrollbar-Hide, `overflow-x: hidden`, Element-Scrollbars) wird in ein separates `<style id="ms_style">` im `<head>` der Seite injiziert.
- Wichtige Tail-Regeln des Shadow-Styles (werden von `resize_vbar` genutzt):
  ```css
  :host { --max-top: calc(100vh - var(--vbar-height)); }
  :host { --vbar-height: 30px; }        /* ← wird in-place aktualisiert */
  ```

### `--vbar-height`-Mechanik (wichtig!)

Die Höhe des vertikalen Barläufers wird über eine CSS-Variable auf dem `:host` gesteuert: `#ms_vbar { height: var(--vbar-height); … }`. `resize_vbar()` berechnet die neue Höhe und aktualisiert die `:host { --vbar-height: … }`-Regel.

**Früher (v4.5, fehlerhaft):** `removeRule(cssRules.length-2)` + `addRule(":host", …)` am Ende. Das entfernte bei **jedem** Aufruf die vorletzte Regel — anfangs die `--vbar-height`-Regel, dann der Reihe nach `--hbar-width`, `--max-top`, `@media print` … bis nur noch eine Regel übrig war. Der nächste Aufruf machte `removeRule(-1)` → `Uncaught IndexSizeError` (4294967295 = unsigned −1), reproduzierbar auf jeder Seite.

**Neu (v4.6):** Die Regel wird per CSSOM **in-place** aktualisiert:
```js
const sheet = ms.styleSheets[0];
if (!sheet || !sheet.cssRules.length) return;   // Style extern entfernt → kein Zugriff
const host_rule = [...sheet.cssRules].find(r =>
    r.selectorText === ":host" && r.style.getPropertyValue("--vbar-height") !== "");
if (host_rule) host_rule.style.setProperty("--vbar-height", height + "px");
else sheet.addRule(":host", "--vbar-height: " + height + "px;", sheet.cssRules.length);
```
Die Regelanzahl bleibt konstant, keine Regel wird mehr gefressen. Fallback: `addRule` am Ende, falls die Regel fehlt.

## Wichtige Funktionen / Module

| Funktion | Zweck |
|---|---|
| `check_if_tab_is_ready` / `initialize` / `add_ms` | Bootstrap mit Retry (siehe oben) |
| `load_prefs` | Settings aus `storage.sync` laden, Domain-Sets anwenden |
| `inject_css` | Shadow-Style + Seiten-Style schreiben |
| `add_bars` / `add_buttons` / `add_scrollingfunctions` | UI + Interaktion aufbauen |
| `add_dimension_checkers` | Observer & Listener für Größen-/Inhaltsänderungen |
| `check_dimensions` / `set_new_scrollMax_values` | `scrollMaxX/Y` neu berechnen, `adjust_ui_new_size` auslösen |
| `resize_bars` → `resize_vbar` / `resize_superbar` | Leisten an neue Größe anpassen |
| `reposition_bars` | JS-Positionierung (nur wenn `animation-timeline` nicht unterstützt) |
| `remove_ms` / `update_ms` / `add_or_remove_ms` | Abbau / Neuaufbau / Tab-Wechsel |
| `get_colors_from_page*` | Auto-Färbung aus `scrollbar-color` / `theme-color` (null-safe) |

## Kontextmenü / Background

`background.js` (Service Worker):
- Erstellt Kontextmenü-Einträge (aktivieren/deaktivieren, Sets, Anpassen) aus `storage.sync`.
- Reagiert auf `tabs.onZoomChange` und sendet Zoom-Faktoren an den Tab (mit `.catch` gegen tote Tabs).
- Zeigt Willkommens-/Erinnerungs-Dialoge (Options-Seite mit Hash).

## Bekannte tote Stellen (bewusst belassen)

- `hbar` ist `null` (Element existiert nicht mehr). Alle verbliebenen Referenzen sind null-sicher (`if (hbar) …`, `if (hbar_bg) …`, `?.`).
- Superbar (`resize_superbar`, `drag_super`, `show_minipage`) ist durch `!hbar` wirkungslos — nur noch über `drag_v`-ähnliche Pfade erreichbar? Nein: `resize_superbar` returned früh, die Superbar wird nie angezeigt.
- Option `show_superbar` existiert noch in Options/Locales, tut aber nichts mehr (→ `docs/roadmap.md`).
