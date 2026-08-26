# AGENTS.md – Rule34 Userscripts

Repo mit zwei getrennten npm-Projekten: `Rule34 Favorites Enhancer/` und `Rule34 Combined Scripts/`.
Beide `"type": "module"`, Build per esbuild aus `src/` in eine installierbare Einzeldatei.

## Build & Versions
- `npm run build` baut das Bundle mit der VOR dem Bump gelesenen Version und erhöht danach `src/version.js` um +1 → Bundle-@version hinkt version.js eine Version hinterher.
- Committete Konvention: Bundle-@version == version.js → nach `npm run build` einmal `npm run build -- --no-bump` nachbauen.

## Tests
- Beide Smoke-Tests laden das Bundle per `vm.runInThisContext(fs.readFileSync(...))`: weil `"type": "module"` ist, re-executed `delete require.cache` die gebaute IIFE NICHT (ESM-Cache) – `require()` ist nur einmalig nutzbar.
- Smoke-Tests brauchen `node --no-experimental-webstorage` (Node-26-webstorage würde die Mocks kollidieren lassen).
- Enhancer-Smoke-Test spielt den Scan-Flow mit gemocktem fetch/IndexedDB/DOMParser: Such-Button erst klicken, wenn `init()` Status `'need scan'` zeigt, sonst läuft `scan()` in den leeren `loadAllPages()`-Pfad; RateLimiter (1 req/s) verzögert den ersten Fetch ~1 s → pollen statt fixer Delays.

## Linting (ESLint 10 Flat Config, beide Projekte)
- `eslint.config.mjs`: eslint:recommended + `eqeqeq: always`; gebaute Bundles sind ignoriert; `src/` → Browser + GM-Globals (`GM`, `GM_addStyle`, `GM_getValue`, `GM_setValue`, `GM_deleteValue`, `unsafeWindow`), `build.js`/`tools`/`test` → Node-Globals.
- `== null` in parser.js bleibt nullish (`?? ''`) – `=== null` würde `undefined` nicht mehr abfangen.

## Doku-Konventionen
- Enhancer-CHANGELOG: neueste Version OBEN. Combined: der Changelog wird aus der Git-Historie generiert (`npm run changelog` → committetes `changelog.json`, Anzeige im „📜 Changelog“-Modal des R34-Panels); Versionen ≤ v5.27 (vor der Git-Historie) als Seed in `changelog-seed.json`; ausführliche Versions-Prosa ist in `docs/entwicklungs-historik.md` archiviert; Combined `README.md` = Features/Build/Storage (keine Changelog-Kopie mehr).
- Architektur & Performance des Combined Scripts: `docs/architecture.md` (Modul-Graph, tag-hider↔sidebar-Zyklus, versteckte TAG→Panel-DOM-Kopplung `#toggleSkip`) + `docs/performance-audit.md` (Observer, DOM-Scan-Hotspots).
