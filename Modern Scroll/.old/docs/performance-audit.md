# Performance-Audit

## Beobachter (Observer)

Die Leisten reagieren auf Content-/Größen-Änderungen über mehrere Observer, die in `add_dimension_checkers()` verdrahtet werden (erst nach `document.readyState === "complete"`, damit das Laden der Seite nicht ausgebremst wird):

| Observer | Beobachtet | Auslöser |
|---|---|---|
| `ResizeObserver` (`resize_observer`) | `document.body` | Größenänderungen der Seite |
| `MutationObserver` (`DOM_observer`) | `document.body`, `childList` + `subtree` | DOM-Ein-/Ausbau (z. B. nachladende Inhalte) |
| `MutationObserver` (`height_observer`) | `document.body`, `attributes: ["height", "style"]` | Höhen-/Style-Änderungen (u. a. Disqus) |
| `MutationObserver` (`theme_observer`) | `<meta name="theme-color">` | Auto-Coloring bei Theme-Wechsel |

Alle feuern `check_dimensions()`, das **nur bei tatsächlicher Änderung** von `scrollMaxX`/`scrollMaxY` weiterarbeitet (`adjust_ui_new_size()` → `resize_bars()`). Entprellt wird `check_dimensions_after_click` mit 200 ms-Timeout nach Klicks.

## Hotspots & Gegenmaßnahmen

1. **`check_dimensions()` bei jeder DOM-Mutation** — inhärent, aber abgefedert durch den `scrollMaxX/Y`-Vergleich: Solange sich die scrollbaren Maße nicht ändern, passiert nichts.
2. **`resize_vbar()` schrieb per CSSOM um** (v4.5) — der `removeRule`/`addRule`-Dance bei **jedem** Resize hat nicht nur das Stylesheet zerstört, sondern war auch teuer (Regel-Insertion triggert Style-Recompute im Shadow-DOM). **v4.6:** ein `setProperty` auf der bestehenden Regel — kein Einfügen/Entfernen, keine Regelzahl-Änderung → Style-Recompute minimal.
3. **`update_bookmarks()`** — baut alle Lesezeichen-Indikatoren neu; läuft nur bei `show_bookmarks ≠ 1` und nur bei Größenänderung.
4. **Retry-Loop** — pollt `initialize()` nur, solange `add_ms()` fehlschlägt (max. 200 × 100 ms, danach Stopp; `load`-Event als letzter Versuch). Bei Erfolg läuft keine Schleife. „Extension context invalidated" bricht sofort ab → kein Hintergrund-Spam nach Extension-Reload.
5. **Scroll-Events** — `reposition_bars`/`show_or_hide_buttons` hängen an `window.scroll`; in Chromium ≥ 121 übernimmt die CSS-`animation-timeline` die Daumen-Positionierung (kein JS pro Scroll-Frame).
6. **Startup-Style** — die sofortige `#ms_style`-Injektion ist ein einmaliger, synchroner DOM-Vorgang vor dem ersten Paint; `inject_css()` ersetzt den Inhalt später durch die präferenzabhängige Fassung (kein doppelter Style im DOM, da dieselbe `id` wiederverwendet wird).

## Empfehlungen

- Nicht zurück zu `removeRule`/`addRule` gehen; in-place `setProperty` verwenden.
- Falls `style_element_bars` auf langsamen Seiten ruckelt: `autohide_element_bars` ist bereits als „fehleranfällig" dokumentiert; die Webkit-Scrollbar-Styles (`body *::-webkit-scrollbar …`) sind der größte Re-Style-Kandidat.
- Die horizontale Leiste entfällt komplett → weniger Elemente im Shadow-DOM, keine `--hbar-width`-Berechnungen, keine horizontalen Repositionierungen.
