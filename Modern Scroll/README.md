# modern scroll

Ein persönlicher Fork von [modern scroll](https://github.com/Christoph142/modern-scroll) (v4.5 → **v4.6**).

Modern scroll ersetzt die nativen Scrollbars des Browsers durch eigene, frei konfigurierbare Scrollbars und erweitert das Scrollen um Mausrad-, Tastatur- und Mittelklick-Scrolling.

## Besonderheiten dieses Forks (v4.6)

Gegenüber der Basis v4.5 enthält dieser Fork folgende Änderungen:

### 🐛 Fehlerbehebungen
- **Scrollbar erschien erst nach Tab-Wechsel / Reload:** Die Initialisierung bricht nicht mehr still ab, wenn `document.scrollingElement` beim Laden noch `null` ist (typisch für `file://`-Seiten im Quirks-Mode bzw. Seiten, die im Hintergrund-Tab laden). Die Bootstrap-Logik pollt jetzt, bis die Seite wirklich bereit ist, und wiederholt die Initialisierung bei Fehlern (max. 50 Versuche).
- **`IndexSizeError` in `resize_vbar`:** Das alte `removeRule`/`addRule`-Verfahren fraß bei jedem Resize eine CSS-Regel vom Ende des Stylesheets, bis nur noch eine übrig war → `removeRule(-1)` warf `IndexSizeError` auf jeder Seite. Die `--vbar-height`-Regel wird jetzt direkt per CSSOM in-place aktualisiert.
- **`TypeError: Cannot read properties of undefined (reading 'cssRules')`:** Abgefangen, wenn das Style-Element im Shadow-DOM fehlt oder extern entfernt wurde.
- **„Extension context invalidated“:** Nach dem Neuladen der Extension gibt der Retry-Loop auf statt endlos weiterzulaufen.
- **Manifest-V3-Kompatibilität:** Das ungültige `background.scripts` (nur MV2) wurde entfernt — es läuft jetzt sauber als `service_worker`.
- **`background.js`:** Unbehandelte Promise-Rejections (`Could not establish connection. Receiving end does not exist.`) werden abgefangen.

### ✨ Neue Funktion: Horizontale Scrollbar dauerhaft entfernt
- Die horizontale Leiste (`#ms_h_container`, `#ms_hbar`, `#ms_hbar_bg`) wird **nicht mehr ins DOM gebaut** — das Shadow-DOM enthält nur noch die vertikale Leiste.
- **Native** horizontale Scrollbars sind auf jeder Seite versteckt (`overflow-x: hidden` + `::-webkit-scrollbar`-Regeln), horizontales Seiten-Scrollen ist deaktiviert.
- Der tote Overscroll-Button `↻` (`.action_button`) wurde komplett entfernt — er kann nie wieder erscheinen.
- Die jetzt sinnlose Option „Horizontale Leiste oben anzeigen“ (`hbar_at_top`) wurde aus den Optionen entfernt.

## Funktionen (aus der Basis v4.5)

- Eigene vertikale Scrollbar mit automatischem Ausblenden (konfigurierbar)
- Scrollen per Mausrad, Tastatur und Mittelklick (auch in iframes)
- Superbar, Lesezeichen-Indikatoren im Text, Seiten-Schnellzugriff
- Auto-Färbung anhand der Seitenfarben (`theme-color` / `scrollbar-color`)
- Kontextmenü-Integration, benutzerdefinierte Sets pro Domain, Zoom-Unterstützung

## Installation (manuell, „Load unpacked“)

1. Repository klonen oder herunterladen.
2. In Chrome/Edge/Brave `chrome://extensions` (bzw. `edge://extensions`) öffnen.
3. **Entwicklermodus** aktivieren.
4. **Entpackte Erweiterung laden** → den Ordner `Modern Scroll/` auswählen.
5. Nach Updates: auf der Extensions-Seite bei „modern scroll“ den **Neu laden**-Button klicken.

## Optionen

Die Optionen sind über das Extension-Icon (Popup) bzw. über `chrome-extension://…/options/options.html` erreichbar. Gespeichert wird in `browser.storage.sync` (Standardwerte siehe `modern_scroll.js`, `load_prefs()`).

## Entwicklung

- `modern_scroll.js` — Content-Script (Bootstrap, UI, Scrolling, CSS-Injektion)
- `background.js` — Service Worker (Kontextmenüs, Zoom, Storage-Handling)
- `options/` — Options-Seite (`options.html`, `prefs.js`, `options.css`)
- `_locales/` — Übersetzungen (`en`, `de`)
- `docs/` — Architektur, Kontext, Performance-Audit, Roadmap

Änderungen bitte in `docs/architecture.md` nachziehen. Nach Änderungen `node --check` über die geänderten JS-Dateien laufen lassen.

## Lizenz

Basis: [modern scroll](https://github.com/Christoph142/modern-scroll) von Christoph142 (MIT).
