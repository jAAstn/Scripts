# Instagram Tweaks QOL+ mit Like

Userscript für **https://www.instagram.com/*** – privat genutzt, wird gelegentlich um neue Features erweitert oder angepasst. Entwickelt in `src/`-Modulen, gebaut per esbuild zu einer installierbaren Einzeldatei (`InstagramTweaksQOL.js`).

## Features

| Modul | Funktion |
|---|---|
| `navigation.js` | ←/→ + A/D + Mausrad blättern Bilder & Posts. Shift + ←/→ springt direkt zwischen Posts. ESC schließt Posts. Rechtsklick auf Bild im Post schließt den Post (kein Kontextmenü). |
| `reel-skip.js` | Reels werden in der Post-Sequenz automatisch übersprungen (max. 15 Skips, Timer-Überwachung gegen Endlosschleifen). |
| `like-next.js` | 1-Linksklick auf ein Bild in einem Post: Like + automatisch weiterblättern. Videos/Reels werden NICHT angetastet. |
| `original-res.js` | Entfernt `srcset`/`sizes` von Instagram-CDN-Bildern → immer Original-Auflösung. |
| `media-fill.js` | Post-Bilder so groß wie möglich: nutzt die volle Breite des Layouts und die verfügbare Viewport-Höhe (Seitenverhältnis + Originalauflösung als Grenze) → keine schwarzen Balken neben dem Bild. |
| `reel-blocker.js` | Entfernt Reels aus der Profil-Grid-Antwort auf der **Datenschicht**, bevor React sie rendert (Page-World-`fetch`-Patch): Reels verschwinden komplett und die Fotos füllen lückenlos 5 Spalten – ohne einen einzigen DOM-Eingriff und damit ohne React-`removeChild`-Crash. Nur Profil-Grid; Home-/Tagged-/Explore-Feeds bleiben unberührt. |
| `memory-saver.js` | Pausiert Videos, blendet Stories-/Reels-Strips aus und blendet alte Feed-Artikel aus (ab 70 → max. 50) – alles React-sicher (ausblenden statt entfernen). (Ehemaliger DOM-5-Spalten-Zwang ist seit v2.1 weg – das übernimmt `reel-blocker.js`.) |
| `rightclick-save.js` | Blendet Werbe-/Overlay-Klassen aus (CSS) und verhindert das Standard-Kontextmenü → Rechtsklick-Speichern funktioniert. |
| `overlay-removal.js` | Blendet leere Overlay-Divs über Bildern aus (Klick/Drag aufs Bild möglich). |
| `double-tap.js` | Deaktiviert „Double Tap to Like“. |
| `scroll-wall.js` | „Load Images“-Button: lädt Profil-/Tagged-/Home-Feeds als Vollbild-Scroll-Wand über Instagrams interne REST-Endpunkte (inkl. Endlos-Scroll). |

## Build & Versions

```bash
npm install                # einmalig: esbuild + ESLint
npm run build              # baut Bundle aus src/, erhöht DANACH Version in src/version.js (+0.1)
npm run build -- --no-bump # bauen ohne Versions-Bump (lokales Testen)
npm run lint               # ESLint 10 Flat Config (eslint:recommended + eqeqeq)
npm run test:smoke         # Bundle-Lade-Test mit gemocktem DOM
node build.js --watch      # Auto-Rebuild bei src/-Änderungen (Entwicklung)
```

**Versions-Konvention (wie bei den Rule34-Projekten):** `npm run build` liest die Version VOR dem Bump → das `@version` im Bundle hinkt `src/version.js` um eine Version hinterher. Beim Committen gilt: Bundle-`@version` == version.js → nach jedem Release-Build einmal `npm run build -- --no-bump` nachbauen.

**Quelle der Wahrheit:** `src/` – die gebaute `InstagramTweaksQOL.js` wird committet/installiert, aber NIE von Hand editiert.

## Installation (Tampermonkey)

1. `npm run build` ausführen.
2. In Tampermonkey: „Neues Skript“ → Inhalt von `InstagramTweaksQOL.js` einfügen → Speichern.
3. Beim nächsten Feature-Umbau: nach jedem `npm run build` die Datei neu einfügen (oder die Tampermonkey-Datei per Dashboard → Skript bearbeiten aktualisieren).

## Storage

Keine persistente Konfiguration – das Script nutzt weder `GM_*`-Storage noch `localStorage`. Alle Zustände (Reel-Skip-Timer, Scroll-Wall-Cursor, Memory-Saver-Flags) sind In-Memory pro Seitenladung.

## Technische Hinweise

- **`@run-at document-start`:** Das Script läuft früh im Seitenaufbau, damit `reel-blocker.js` seinen `fetch`-Patch installiert, *bevor* React die ersten Profil-Grid-Fetches auslöst. Alle Module sind document-start-sicher.
- **`@grant unsafeWindow` + Page-World-Injektion:** `reel-blocker.js` injiziert ein `<script>`-Element in den Seiten-Hauptkontext (der `fetch`-Patch lebt dort, wo React ihn wirklich sieht).
- Die Daten-Interception fasst nur das Profil-Grid an; ein evtl. kleines Timing-Fenster auf Chrome MV3 könnte bei der allerersten Screenful noch Reels zeigen – alle späteren (Scroll-Pagination) sind sauber gefiltert. Der Interceptor wirft nie.
- **`tools/smoke-test.js`** prüft nur, dass das Bundle fehlerfrei startet und die Kern-Listener registriert sind – kein Live-Instagram-Test.


## Doku

- `docs/architecture.md` – Modul-Graph, Abhängigkeiten, Besonderheiten (Scroll-Wall, Duplicate-Guard)
- `docs/context.md` – Warum/Historie (Umbau v1 → v2, toter Download-Code)
- `docs/roadmap.md` – Ideen & offene Punkte
- `docs/performance-audit.md` – Observer-Analyse, DOM-Hot-Spots
- `CHANGELOG.md` – Änderungshistorie (neueste Version oben)
