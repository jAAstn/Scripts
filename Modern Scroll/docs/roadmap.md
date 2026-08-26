# Roadmap (v4.6)

Priorisierte Ideen — nichts davon ist Teil von v4.6, außer es ist explizit markiert.

## Kurzfristig

- **Superbar-Option sauber entfernen oder ersetzen.** Durch die entfernte horizontale Leiste ist die Superbar wirkungslos (`resize_superbar` returned wegen `!hbar` früh). Optionen:
  - Checkbox „Superbar“ samt Locales/Defaults entfernen (konsequent, wie bei `hbar_at_top`).
  - Oder die Superbar an die **vertikale** Leiste koppeln (Anker rechts unten statt an der hbar).
  - Dazu: toten Minipage-/`drag_super`-Code ausräumen oder dokumentieren.

## Mittelfristig

- **Horizontale Scrollbar-Entfernung als Option.** Aktuell fest eingebaut („dauerhaft und auf jeder Seite“). Falls gewünscht:
  - Checkbox **„Hide/Deactivate Horizontal scrollbar“** in `options.html` („Scrollbars within the page“-Sektion) + neues Setting `hide_horizontal_scrollbar` in `load_prefs()`.
  - Bedingt einbauen: `#ms_h_container`-HTML, hbar-CSS-Regeln, `--hbar-width`, `resize_superbar`-Kopplung und die `overflow-x: hidden`-Regel.
  - Locales `en`/`de` ergänzen.
- **Aufräumen der null-sicheren `hbar`-Referenzen** (`scaleUI`, `show_minipage`, `drag_super_end`, `reposition_bars`), falls die Superbar endgültig wegfällt — reduziert toten Code und Verwirrung.

## Längerfristig / Beobachtung

- **Upstream-Sync:** Regelmäßig mit [Christoph142/modern-scroll](https://github.com/Christoph142/modern-scroll) vergleichen; Bugfixes übernehmen (z. B. falls Upstream den `resize_vbar`-CSSOM-Bug ebenfalls behebt — unser In-place-Update bleibt dann trotzdem die sauberere Lösung).
- **Performance:** `DOM_observer`-Subtree-Beobachtung entschärfen (Debounce/`requestAnimationFrame`), siehe `docs/performance-audit.md`.
- **`background.js` MV3-Modernisierung:** Callback-APIs (`tabs.getZoom`, `contextMenus.removeAll`) auf Promises umstellen, sobald `minimum_chrome_version` ≥ 148 ist (Kommentar steht bereits in der Datei).

## Bewusst nicht geplant

- Wieder-Einführung der horizontalen Leiste oder des `↻`-Overscroll-Buttons (entfernt, weil tot und unerwünscht).
- Versionssprünge: **v4.6 bleibt v4.6**, bis explizit etwas anderes besprochen wird.
