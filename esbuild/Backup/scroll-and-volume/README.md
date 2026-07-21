# Scroll & Volume Control

Multi-File Userscript (ES Modules + esbuild IIFE-Bundle).

## Entwicklung
    npm install
    npm run watch              # rebuild bei jeder Änderung in src/

## Production-Build
    npm run build              # schreibt dist/scroll-and-volume.user.js

## Install
    Tampermonkey → „Neues Script" → Inhalt von dist/*.user.js importieren.

## Source-Layout
Siehe oben. Logische Schicht:
- `core/`      → Singleton-State, Konstanten, Util, CSS, Site-Regeln.
- `features/`  → HUD, Auto-Scroll, Fullscreen, Wheel, Mouse-4.
- `players/`   → Adapter für Plyr / VideoJS / JWPlayer.
- `site-fixes/` → Hardcodierte Workarounds (pornone classList-Quench).