# Kontext: Dieser Fork

## Ausgangslage

Dies ist ein persönlicher Fork der Chrome-Erweiterung **modern scroll** (Upstream: [Christoph142/modern-scroll](https://github.com/Christoph142/modern-scroll)). Basis ist **v4.5**; dieser Fork steht auf **v4.6** und bleibt auf 4.6, bis bewusst erhöht wird.

## Warum der Fork existiert

1. **Bug: Scrollbar erscheint nicht.** Beim Laden mancher Seiten (v. a. `file://`/lokale Dateien, aber auch normal geladene Tabs) wurde die Scrollbar nicht angezeigt. Erst ein Tab-Wechsel (→ `visibilitychange` → kompletter Neuaufbau) oder ein Reload reparierte das. Gleichzeitig tauchte unten links ein ungestyltes `↻`-Div (`.action_button`) auf.

2. **Feature: horizontale Scrollbar dauerhaft entfernen.** Die horizontale Leiste (`#ms_h_container` & Co.) sollte komplett verschwinden — inklusive der nativen horizontalen Scrollbars und des horizontalen Seiten-Scrollens.

## Entscheidungen

- **Die horizontale Leiste wird nicht mehr ins DOM gebaut**, statt sie nur per CSS auszublenden. Das verhindert, dass sie (wie das `↻`-Symptom zeigte) bei nicht aktivem Shadow-CSS als ungestyltes Div sichtbar wird.
- **Die Funktion ist fest eingebaut** („dauerhaft und auf jeder Seite“), bewusst **ohne** Checkbox. Ein Options-Umschalter ist als Idee in `docs/roadmap.md` notiert.
- **Das tote Overscroll-Feature (`↻`) wurde entfernt**, nicht repariert — es war im Upstream bereits hinter `&& false` deaktiviert und nur noch Last.

## Abgrenzung

- Nicht angefasst: das eigentliche Scroll-Verhalten (Mausrad, Tastatur, Mittelklick), die Options-Seite außer der entfernten `hbar_at_top`-Option, Locales außer `en`/`de`, die vertikale Scrollbar-Funktionalität.
- Bewusst **nicht** entfernt (vorerst): die Superbar-Option und die restlichen null-sicheren `hbar`-Referenzen (Superbar/Minipage-Code). Die Superbar ist durch die fehlende hbar wirkungslos; siehe `docs/roadmap.md`.

## Versionspolitik

- Manifest-Version: `4.6`.
- Changelog: `CHANGELOG.md` (neueste Version oben).
- Versionen ≤ v4.5 → Upstream-Changelog.
