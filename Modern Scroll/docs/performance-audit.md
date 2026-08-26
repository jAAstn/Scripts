# Performance-Audit (v4.6)

## Aktive Beobachter & Listener

Das Script hängt sich absichtlich früh (`document_start`) an die Seite. Wichtigste Kostenstellen:

| Beobachter/Listener | Auslöser | Kosten | Stand |
|---|---|---|---|
| `DOM_observer` (MutationObserver) | `childList`+`subtree` auf `document.body` | `check_dimensions()` bei **jeder** DOM-Änderung → `set_new_scrollMax_values()` → ggf. `adjust_ui_new_size()` → `resize_vbar()` | unverändert |
| `height_observer` (MutationObserver) | `height`/`style`-Attribute, `subtree` | `check_dimensions()` (z. B. Disqus-Wachstum) | unverändert |
| `theme_observer` (MutationObserver) | `<meta name="theme-color">` | `inject_css()` (kompletter Style-Rewrite) | unverändert |
| `resize_observer` (ResizeObserver) | `document.body`-Größe | `check_dimensions()` | unverändert |
| `scroll`-Listener | `window.scroll` | `reposition_bars()` / `show_or_hide_buttons()` | unverändert |
| `wheel`-Listener | Mausrad (nur wenn nötig) | eigenes Scrollen (`mousescroll_y`) | unverändert |

## Hotspots & Bewertung

1. **`DOM_observer` auf `subtree: true`** ist der größte potenzielle Hotspot: JS-lastige Seiten (SPAs, Chats, Infinite-Scroll) lösen bei jeder Knotenänderung `check_dimensions()` aus. Das ist aber die bestehende Upstream-Architektur; in v4.6 nicht verändert.
   - Entschärfung in v4.6: `check_dimensions()` ist jetzt billiger, weil `resize_vbar()` **keine** Regel mehr entfernt/einfügt (CSSOM-Sheet-Operation → kein Reflow durch Sheet-Mutation) und weil das horizontale Scrollen entfällt (`scrollMaxX` wird konstant 0 auf normalen Seiten → `adjust_ui_new_size()` ändert nichts).
2. **`inject_css()` (kompletter Rewrite):** Nur bei Theme-Wechsel oder Settings-Änderung, kein Dauerproblem. Kostet durch die entfernten hbar-Regeln minimal weniger.
3. **Bootstrap-Retry:** Pollt nur bis `body`/`scrollingElement` existieren (max. ~2,5 s in Extremfällen, sonst 0–2 Iterationen) und retried `add_ms()` max. 50×50 ms nur **bei Fehlern**. Danach ist der Poll beendet — kein Dauer-Timer im Normalbetrieb. (Ein dauerhaft fehlschlagender Retry wurde als Bug gesehen und mit dem „Extension context invalidated“-Check entschärft.)
4. **Shadow-DOM:** Deutlich kleiner als in v4.5 — drei Knoten weniger (`ms_h_container` + 2 Kinder), keine hbar-Drag-/Klick-Handler, keine Overscroll-Animation (`@keyframes scrollright`), eine CSS-Regel weniger. Weniger DOM = weniger Layout-/Paint-Arbeit bei Scrollbars.
5. **`overflow-x: hidden !important` auf `html, body`:** Verhindert horizontale Layout-Überläufe und damit unnötige horizontale Scroll-Kalkulationen. Kein messbarer Nachteil; Seiten, die horizontales Scrollen *brauchen* (z. B. breite Tabellen mit `overflow-x: auto` auf inneren Elementen), sind von der Regel nicht betroffen — es trifft nur das **Seiten**-Scrolling, innere Elemente scrollen weiter (nur ihre Scrollbar ist versteckt).

## Empfehlungen (nicht Teil dieser Version)

- `DOM_observer` auf `childList` ohne `subtree` oder mit Debounce prüfen — größter Hebel für SPA-Performance.
- `check_dimensions()` selbst könnte throttlen (z. B. `requestAnimationFrame`).
- Siehe auch `docs/roadmap.md`.
