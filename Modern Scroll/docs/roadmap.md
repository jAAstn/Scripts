# Roadmap & offene Punkte

## Ideen / mögliche nächste Schritte

- **Option „horizontale Scrollbar deaktivieren"** — aktuell ist die Entfernung der horizontalen Leiste fest eingebaut. Falls gewünscht, lässt sich daraus eine Checkbox machen (`hide_horizontal_bar`), die nur das CSS (z. B. `overflow-x: hidden`) umschaltet — das Shadow-DOM würde unverändert ohne hbar auskommen.
- **`overscroll_actions`** — die zugehörige Checkbox ist in `options.html` auskommentiert (siehe `<!--tr id="overscroll_action_setting"-->`); der Overscroll-Button (↻) ist komplett entfernt. Entweder Feature fertigstellen oder die Reste (Default `overscroll_actions: "0"` in `modern_scroll.js`/`prefs.js`, Locale `overscroll_actions`) entfernen.
- **Upstream-Sync** — Änderungen von Christoph142/modern-scroll nachziehen (die Fork-Änderungen betreffen v. a. `modern_scroll.js` Bootstrap, `inject_css` und `resize_vbar`; bei einem Merge können dort Konflikte entstehen).
- **Optionsseite-Live-Vorschau** — die Optionsseite lädt `modern_scroll.js` direkt mit (korrigierter Pfad `../modern_scroll.js`); die Vorschau funktioniert, solange `document.hidden` nicht zuschlägt. In einem Popup-/Tab-Kontext ist das gegeben.
- **`includes/`-Struktur** — `modern_scroll.js` liegt im Root (seit `55fd14f`); die alte `includes/`-Ablage existiert nur noch in älteren Kopien. Beim Laden der Erweiterung sicherstellen, dass der Ordner `Modern Scroll/` (Root mit `manifest.json`) geladen wird.

## Bewusst belassen

- **`hbar`-Variable** bleibt als `null`-Guard erhalten (Referenzen in `squeeze_bars`, `arrowkeyscroll`, `reposition_bars` etc. sind null-sicher). Eine vollständige Entfernung ist Kosmetik, kein Funktionsgewinn.
- **`show_bar("h")`/`hide_bar("h")`** — No-ops, da `#ms_hbar` nicht existiert; dienen als Kurzschluss für alle Aufrufer.
- **Bookmarks** (`update_bookmarks`) sind teilweise TODO (Custom-Bookmarks-Kommentarblock).
- **`buymeacoffee`**-Locale existiert, wird aber nicht mehr in der Optionsseite verwendet.
