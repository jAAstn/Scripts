// build.js – baut aus den src/-Modulen die installierbare Einzeldatei.
//   npm install                     (einmalig, holt esbuild als Dev-Dependency)
//   npm run build                   → überschreibt InstagramTweaksQOL.js mit dem
//                                     aktuellen Stand und erhöht danach automatisch
//                                     die Minor-Version (2.0 → 2.1 → …)
//   npm run build -- --no-bump      → baut, OHNE die Version zu erhöhen (lokales Testen)
//   node build.js --watch           → baut einmal und dann bei jeder Änderung unter src/
//                                     neu (Entwicklung; Bump nur beim allerersten Build)
//   node build.js --help            → zeigt diese Hilfe an
//
// Die Versionsnummer kommt aus src/version.js – eine Quelle für @version im Build.
import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const HELP = `build.js – baut die installierbare Einzeldatei aus den src/-Modulen

Verwendung:
  node build.js [optionen]

Optionen:
  --no-bump   Version NICHT automatisch erhöhen (lokales Testen)
  --watch     Einmal bauen, dann bei jeder Änderung unter src/ automatisch neu bauen.
              Die Versionserhöhung passiert nur beim allerersten Build.
  --help      Diese Hilfe anzeigen

Beispiele:
  node build.js                     Build + Minor-Version erhöhen (2.0 → 2.1)
  node build.js --no-bump           Build ohne Versionserhöhung
  node build.js --watch             Auto-Rebuild bei src/-Änderungen (Entwicklung)

Hinweis: npm run build ist nur ein Wrapper für "node build.js";
Argumente müssen bei npm hinter "--" stehen: npm run build -- --no-bump
`;

if (process.argv.includes('--help') || process.argv.includes('-h')) {
    process.stdout.write(HELP);
    process.exit(0);
}

const OUT_FILE = path.join(import.meta.dirname, 'InstagramTweaksQOL.js');
const VERSION_FILE = path.join(import.meta.dirname, 'src', 'version.js');

const readVersion = () => fs.readFileSync(VERSION_FILE, 'utf8')
    .match(/VERSION\s*=\s*'([^']+)'/)[1];
const VERSION = readVersion();

// Nach erfolgreichem Build die Minor-Version erhöhen (bewusst als String-Parsing,
// NICHT als Float-Arithmetik – 2.9 + 0.01 ergäbe 2.9900000000000002).
const bumpVersion = () => {
    const [major, minor] = VERSION.split('.').map(Number);
    const next = major + '.' + (minor + 1);
    fs.writeFileSync(VERSION_FILE,
        "// Eine Quelle für die Versionsnummer (@version im Build)\nexport const VERSION = '" + next + "';\n");
    return next;
};

// Banner = Userscript-Metadaten + äußerer IIFE-Rahmen mit Duplicate-Guard.
const banner = `// ==UserScript==
// @name         Instagram Tweaks QOL+ mit Like
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      ${VERSION}
// @description  ←/→ + A/D + Mausrad für Bilder und Posts. Shift springt direkt zwischen Posts. ESC schließt Posts. Entfernt Werbung. Rechtsklick erlaubt. 1-Linksklick auf IMG: Like + Weiter – KEINE VIDEOS/REELS (Memory Saver).
// @match        https://www.instagram.com/*
// @run-at       document-start
// @icon         https://www.instagram.com/favicon.ico
// @grant        GM_addStyle
// @grant        unsafeWindow
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(function() {
    'use strict';

    // Duplicate-Guard (verhindert Doppel-Ausführung, falls alte Skripte noch aktiv sind)
    if (window.__igTweaksQOLActive) return;
    window.__igTweaksQOLActive = true;
`;

const footer = `
})();`;

const options = {
    entryPoints: ['src/init.js'],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: ['es2020'],
    banner: { js: banner },
    footer: { js: footer },
    outfile: OUT_FILE,
    logLevel: 'info',
};

const WATCH = process.argv.includes('--watch');
const NO_BUMP = process.argv.includes('--no-bump');

const logBuild = () => {
    if (NO_BUMP) {
        console.log(`Build OK → InstagramTweaksQOL.js (v${VERSION}) – Version NICHT erhöht (--no-bump)`);
    } else {
        const next = bumpVersion();
        console.log(`Build OK → InstagramTweaksQOL.js (v${VERSION}) – Version erhöht: v${next}`);
    }
};

if (WATCH) {
    // Watch-Modus: erster Build erhöht die Version (außer --no-bump), alle
    // weiteren Rebuilds bauen nur noch mit demselben Stand – ohne erneuten Bump.
    esbuild.context(options).then(async (ctx) => {
        await ctx.rebuild();
        logBuild();
        console.log('Watch aktiv – warte auf Änderungen unter src/ (Strg+C zum Beenden)…');
        await ctx.watch();
    }).catch(() => process.exit(1));
} else {
    esbuild.build(options).then(logBuild).catch(() => process.exit(1));
}
