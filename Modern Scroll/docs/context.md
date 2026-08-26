# Kontext & Fork-Entscheidungen

Dieser Ordner ist ein **privater Fork** des Chrome-/Firefox-Addons *modern scroll* (Christoph142). Er wird als Teil des Repos `Scripts` gepflegt und als entpackte Erweiterung in Chromium-Browsern geladen.

## Ausgangslage (v4.5)

Der Upstream-Stand hatte mehrere Probleme, die in diesem Fork behoben wurden:

1. **Scrollbar erschien nicht** — die Initialisierung versuchte genau einmal; schlug sie fehl (z. B. `document.scrollingElement === null` auf `file://`-Seiten im Quirks-Mode oder bei Seiten, die im Hintergrund-Tab laden), blieb die Seite ohne Scrollbar, bis ein Tab-Wechsel (`visibilitychange` → kompletter Neuaufbau) oder ein Reload half.
2. **`↻`-Element erschien unten links** — ein toter, nie fertiggestellter Overscroll-Button (`<div class="action_button">`), der mit den Scrollbars im selben Shadow-DOM saß. War dessen CSS nicht aktiv, wurde er als ungestyltes Div sichtbar. (Symptom derselben Initialisierungs-Problematik, kein eigenständiger Bug.)
3. **`removeRule`-Dance in `resize_vbar()`** — die `--vbar-height`-Regel wurde pro Aufruf durch `removeRule(cssRules.length-2)` + `addRule(…, cssRules.length-1)` ersetzt. Da `addRule` in Chromium am Ende anhängt statt einzufügen, wurde **bei jedem Resize eine Regel vom Stylesheet-Ende gefressen**: irgendwann auch `--max-top` (→ Daumen sprang nach jeder Bewegung nach oben) und die Farb-Regeln, bis nur noch eine Regel übrig war → `IndexSizeError: removeRule … (4294967295)` auf **jeder** Seite (die `MutationObserver` feuern `check_dimensions()` → `resize_vbar()` bei jeder DOM-Änderung).
4. **`manifest_version: 3` mit `background.scripts`** — ungültige MV2-Überbleibsel, die Chromium als Fehler meldete.
5. **Unbehandelte `tabs.sendMessage`-Promises** in `background.js` → „Could not establish connection. Receiving end does not exist."

## Gewollte Fork-Änderungen

- **Horizontale Scrollbar komplett entfernen** (dauerhaft, keine Option): Die horizontale Leiste wird vom Nutzer nicht benötigt; sie verschwand im Original nur bei Überlauf und war nie Bestandteil der gewünschten Optik. Entfernt wurde sowohl die Custom-Leiste (Shadow-DOM) als auch die **native** horizontale Scrollbar (CSS) inklusive horizontalem Seiten-Scrollen.
- **Superbar entfernen**: Da die Superbar eine Kombination aus horizontaler und vertikaler Leiste ist, war sie durch die Entfernung der horizontalen Leiste funktionslos. Um keine toten Einstellungen zu hinterlassen, wurde die komplette Option (UI, Defaults, Locales, Code) entfernt.

## Versionierung

- Version bleibt **4.6** (Sprünge nur auf ausdrücklichen Wunsch).
- `CHANGELOG.md` dokumentiert alle Änderungen v4.5 → v4.6.
- Der Fork-Baseline-Commit ist `55fd14f` („Remove horizontal bar, refactor initialization"), auf dem die v4.6-Fixes aufsetzen.

## Verifikations-Stand

- Syntax-Checks (`node --check`) für `modern_scroll.js`, `background.js`, `options/prefs.js`; JSON-Parse für `manifest.json` und `_locales/*/messages.json`.
- Browser-Smoke-Test (Chromium-Preview): Initialisierung, Shadow-DOM ohne `ms_superbar`/`ms_hbar`/`ms_h_container`/`action_button`, `scrollMaxX = 0` bei überbreitem Inhalt, **20 Resize-Zyklen mit stabiler Regelanzahl**, `--max-top` überlebt, `--vbar-height` wird in-place aktualisiert, `--color` bleibt gesetzt.
