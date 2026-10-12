// build.js – baut aus den src/-Modulen die installierbare Einzeldatei.
//   npm install                     (einmalig, holt esbuild als Dev-Dependency)
//   npm run build                   → überschreibt Rule34 Favorites Enhancer.js mit dem aktuellen
//                                     Stand und erhöht danach automatisch die Minor-Version
//                                     (v4.16 → v4.17 → …)
//   npm run build -- --no-bump      → baut, OHNE die Version zu erhöhen (lokales Testen)
//   node build.js --watch           → baut einmal und dann bei jeder Änderung unter src/ neu
//                                     (Entwicklung; Bump nur beim allerersten Build)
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
  node build.js                     Build + Minor-Version erhöhen (v4.16 → v4.17)
  node build.js --no-bump           Build ohne Versionserhöhung
  node build.js --watch             Auto-Rebuild bei src/-Änderungen (Entwicklung)

Hinweis: npm run build ist nur ein Wrapper für "node build.js";
Argumente müssen bei npm hinter "--" stehen: npm run build -- --no-bump
`;

if (process.argv.includes('--help') || process.argv.includes('-h')) {
    process.stdout.write(HELP);
    process.exit(0);
}

const OUT_FILE = path.join(import.meta.dirname, 'Rule34 Favorites Enhancer.js');
const VERSION_FILE = path.join(import.meta.dirname, 'src', 'version.js');

const readVersion = () => fs.readFileSync(VERSION_FILE, 'utf8')
    .match(/VERSION\s*=\s*'([^']+)'/)[1];
const VERSION = readVersion();

// Nach erfolgreichem Build die Minor-Version erhöhen (bewusst als String-Parsing,
// NICHT als Float-Arithmetik – 4.16 + 0.01 ergäbe 4.1700000000000002).
const bumpVersion = () => {
    const [major, minor] = VERSION.split('.').map(Number);
    const next = major + '.' + (minor + 1);
    fs.writeFileSync(VERSION_FILE,
        "// Eine Quelle für die Versionsnummer (@version im Build)\nexport const VERSION = '" + next + "';\n");
    return next;
};

// Banner = Userscript-Metadaten + äußerer IIFE-Rahmen
// (identisch zur bisherigen Einzeldatei, inkl. @name/@namespace/@version).
const banner = `// ==UserScript==
// @name         Rule34 Favorites Enhancer
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      ${VERSION}
// @description  Favoriten hervorheben, alle laden & sortieren (Score/Random) – direkt in der rule34.xxx-Galerie
// @match        https://rule34.xxx/index.php?page=post&s=list*
// @match        https://rule34.xxx/index.php?page=post&s=view&id=*
// @match        https://rule34.xxx/index.php?page=favorites&s=view&id=*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAABOAACBEBD/UVH///9FPR7/AAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC
// @tag          Eigene Scripts
// @grant        unsafeWindow
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function () {
    'use strict';
`;

const footer = `
})();`;

const options = {
    entryPoints: ['src/scan.js'],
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
        console.log(`Build OK → Rule34 Favorites Enhancer.js (v${VERSION}) – Version NICHT erhöht (--no-bump)`);
    } else {
        const next = bumpVersion();
        console.log(`Build OK → Rule34 Favorites Enhancer.js (v${VERSION}) – Version erhöht: v${next}`);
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
