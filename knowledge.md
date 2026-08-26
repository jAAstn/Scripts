# knowledge.md – Rule34 Userscripts

Monorepo mit **drei getrennten npm-Projekten** (jeweils eigenes `package.json`, `"type": "module"`):
Userscripts für https://rule34.xxx, entwickelt in `src/`-Modulen, gebaut per esbuild zu einer installierbaren Einzeldatei im Projektordner.

## Projekte

| Ordner | Bundle-Artefakt | Inhalt |
|---|---|---|
| `Rule34 Combined Scripts/` | `Rule34 Combined Scripts.js` | Kombiscript: Tag Hider++/SmartSkip+, R34-Controlpanel, Tweaks, Hover-Overlay, Infinite-Scroll, API-Key-Support (13 Module in `src/`) |
| `Rule34 Favorites Enhancer/` | `Rule34 Favorites Enhancer.js` | Favoriten-Highlighting, -Scan (IndexedDB-Cache), Sortierung, Quick-Fav |
| `Rule34 Image Board Enhancer/` | `Rule34 Image Board Enhancer.js` | Media-Fit an Fenstergröße, Favorite-Tags-Panels, Titel-Farbvalidierung, Toolbar/Settings |

Weitere Ordner: `MarvellousMerge/` (Upstream-Vergleich/Merge-Notizen, `_build_upstream/` ist gitignored), `EXT/` (gitignored).

## Befehle

Alle Befehle **im jeweiligen Projektordner** ausführen (`cd "Rule34 Combined Scripts"` etc.):

```bash
npm install                # einmalig: esbuild, ESLint 10 (+ linkedom im Combined-Projekt)
npm run build              # baut Bundle aus src/, erhöht DANACH Version in src/version.js
npm run build -- --no-bump # bauen ohne Versions-Bump (lokales Testen)
npm run lint               # ESLint 10 Flat Config: eslint:recommended + eqeqeq
npm run test:parser        # Unit-Tests Parser/pure Helfer (Projekt-spezifisch)
npm run test:smoke         # Mock-Browser-Test des Bundles
npm run test:imports       # prüft Vollständigkeit der Module-Imports
```

Combined zusätzlich: `test:overlay`, `test:infinite`. Favorites zusätzlich: `test:core`, `test:unit`.
Alles testen: `npm run test:parser && npm run test:overlay && npm run test:infinite && npm run test:smoke && npm run test:imports` (je nach Projekt).
Kein zentrales Root-package.json – nie npm-Befehle im Repo-Root laufen lassen.

## Wichtige Konventionen & Gotchas

1. **Versions-Bump:** `npm run build` liest die Version VOR dem Bump → das `@version` im Bundle hinkt `src/version.js` um eine Version hinterher. Konvention beim Committen: Bundle-@version == version.js → nach jedem Release-Build einmal `npm run build -- --no-bump` nachbauen.
2. **Quelle der Wahrheit:** `src/` – die gebauten Einzeldateien werden zwar committet/installiert, aber NIE von Hand editiert (sonst gibt es große Diffs bei jedem Build).
3. **Smoke-Tests:** brauchen `node --no-experimental-webstorage` (steckt schon in den npm-Scripts; Node-26-Webstorage würde die Mocks kollidieren lassen). Sie laden das Bundle per `vm.runInThisContext`; wegen `"type": "module"` ist ESM-`require()` nur einmalig nutzbar.
4. **ESLint:** `eqeqeq: always`; die `== null`-Stellen im parser.js wurden bewusst auf `?? ''` umgestellt (nicht `=== null`, das würde `undefined` nicht abfangen). Gebaute Bundles sind vom Lint ausgenommen; Globals: `src/` → Browser + GM* / unsafeWindow, `build.js`/`tools`/`test` → Node.
5. **SPA-Navigation:** rule34 wechselt Seiten per pushState/popstate OHNE Reload – alle Scripts haben eine SPA-Maschine (`handleUrlChangeImmediate`/`scheduleRouteScan`/Observer). Bei DOM-Änderungen daran denken.
6. **Storage:** Combined: Blacklist-Zustand zentral in einem GM-Key `r34th_config` (`{ enabled: { main, fav }, rules: { main, fav } }`, seit v5.32); UI-Schalter in `localStorage`. Image Board: alles in `GM.setValue` (Keys = `DEFAULT_SETTINGS` in settings.js). Favorites: GM + IndexedDB `R34FavDB`.
7. **Zirkuläre Kopplung:** `tag-hider.js` ↔ `sidebar.js` (Combined) rufen sich zur Laufzeit gegenseitig auf – bewusst so belassen, funktioniert mit esbuild.
8. **Rate-Limits:** Netzwerk-Fetches laufen durch RateLimiter (rule34 hat Bot-Schutz; Challenge-Seiten kommen mit HTTP 200 und ohne Listen-Markup → nicht als „Ende“ interpretieren, siehe v5.37/v5.38 Retry-Logik).

## Doku

- Pro Projekt eine `README.md` (= Changelog mit Architektur-Hinweisen) + `CHANGELOG.md`.
- Combined-Changelog wird aus der Git-Historie generiert (`npm run changelog` → `changelog.json`, Seed: `changelog-seed.json`); Details in `docs/architecture.md`, `docs/performance-audit.md`, `docs/entwicklungs-historik.md`.
- Neueste Version immer OBEN im Changelog eintragen; Änderungen mit betroffenen Modulen und neuer @version dokumentieren.
- `AGENTS.md` im Root enthält zusätzliche Agenten-Hinweise (Build/Versions-, Test-, Lint-Konventionen).
