# Changelog

Alle relevanten Änderungen dieses Forks. Neueste Version oben.

## v4.6 (2026-08-27)

### Neu
- **Horizontale Scrollbar dauerhaft entfernt:** Die horizontale Leiste (`#ms_h_container`, `#ms_hbar`, `#ms_hbar_bg`) wird nicht mehr ins DOM gebaut. Das Shadow-DOM enthält nur noch die vertikale Leiste. Die Funktion ist fest eingebaut und gilt auf jeder Seite (kein Umschalter).
- **Native horizontale Scrollbars überall versteckt:** `html, body { overflow-x: hidden !important; }` deaktiviert zusätzlich das horizontale Seiten-Scrollen; `body *::-webkit-scrollbar { height: 0 !important; }` versteckt horizontale Scrollbars innerer Elemente.
- **Overscroll-Button `↻` komplett entfernt:** `.action_button` samt CSS und Handlern war hinter `&& false` tot und wird nicht mehr eingebaut — das ungestylte `↻`-Div unten links kann nie wieder erscheinen.

### Behoben
- **Scrollbar erschien erst nach Tab-Wechsel oder Reload** (v. a. auf `file://`-Seiten und bei im Hintergrund geladenen Tabs): Die Bootstrap-Logik pollt jetzt, bis `document.body` und `document.scrollingElement` existieren, und wiederholt `add_ms()` bei Fehlern (max. 50 Versuche) statt still aufzugeben. Vorher brach `add_ms()` bei `scrollingElement === null` still ab; nur `visibilitychange` (Tab-Wechsel) oder Reload reparierten das.
- **`get_colors_from_page()`-Absturz:** Kein `TypeError` mehr, wenn `document.body` beim Initialisieren noch `null` ist.
- **`Uncaught IndexSizeError: … removeRule …` auf jeder Seite:** Das alte `removeRule(cssRules.length-2)` + `addRule(":host", …)`-Verfahren entfernte bei jeder Größenänderung eine Regel vom Ende des Stylesheets, bis nur noch eine übrig war → `removeRule(-1)` warf. Die `:host { --vbar-height: … }`-Regel wird jetzt in-place per CSSOM aktualisiert; die Regelanzahl bleibt konstant.
- **`TypeError: Cannot read properties of undefined (reading 'cssRules')`:** Abgefangen, wenn das Style-Element im Shadow-DOM fehlt oder von außen entfernt wurde.
- **„Extension context invalidated“:** Nach dem Neuladen der Extension (Entwicklermodus) gibt die Initialisierung jetzt sofort auf, statt endlos „initialization failed, retrying…“ zu loggen.
- **Manifest-V3-Fehler `'background.scripts' requires manifest version of 2 or lower`:** Die MV2-Überreste im `background`-Block (`scripts`, `preferred_environment`) wurden entfernt; es bleibt nur `service_worker: background.js`.
- **`background.js`:** Unbehandelte Promise-Rejections (`Could not establish connection. Receiving end does not exist.`) bei `tabs.sendMessage` (Zoom-Callback und Kontextmenü-Klick) werden jetzt abgefangen.

### Entfernt
- Option **„Horizontale Leiste oben anzeigen“** (`hbar_at_top`) aus Options-Seite, Defaults und Locales (`en`, `de`) — die horizontale Leiste existiert nicht mehr.
- Tote CSS-Regeln und Handler der horizontalen Leiste (Drag, Click, Scroll, Superbar-Kopplung, Zoom-Skalierung) aus dem Shadow-Style und `modern_scroll.js`.
- Tote Regel `:host { --hbar-width: 30px; }` aus dem Shadow-Style.

### Hinweise
- Die **Superbar**-Option ist durch die entfernte horizontale Leiste wirkungslos (die Superbar brauchte die hbar als Anker). Sie bleibt vorerst als tote Option in den Einstellungen stehen — siehe `docs/roadmap.md`.
- Versionen ≤ v4.5 entsprechen dem [Upstream-Changelog](https://github.com/Christoph142/modern-scroll).
