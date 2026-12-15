// build.js – baut aus den src/-Modulen die installierbare Einzeldatei.
//   npm install                 (einmalig: esbuild, eslint, …)
//   npm run build               → schreibt Steamy34.js (Version bleibt)
//   node build.js --bump        → baut und erhöht danach die Minor-Version
//   node build.js --watch       → baut einmal und dann bei jeder Änderung neu
//   node build.js --help        → zeigt die Hilfe
//
// Die Version kommt aus src/version.js und wird in @version gestempelt.
// Den umschließenden Funktionsrahmen ((() => { … })();) setzt esbuild selbst.
//
// Die Optionen sind exportiert, damit tools/check-bundle.mjs denselben Build
// im Speicher ausführen und das Ergebnis mit Steamy34.js vergleichen kann.
import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const HELP = `build.js – baut die installierbare Einzeldatei aus den src/-Modulen

Verwendung:
  node build.js [optionen]

Optionen:
  --bump      Minor-Version in src/version.js erhöhen
  --watch     Einmal bauen, dann bei jeder Änderung unter src/ neu bauen
  --help      Diese Hilfe anzeigen

Beispiele:
  node build.js                 Build mit der Version aus src/version.js
  node build.js --bump          Build und Version erhöhen
  node build.js --watch         Auto-Rebuild bei src/-Änderungen
`;

const ROOT = import.meta.dirname;
const OUT_FILE = path.join(ROOT, 'Steamy34.js');
const VERSION_FILE = path.join(ROOT, 'src', 'version.js');

export const readVersion = () => fs.readFileSync(VERSION_FILE, 'utf8')
    .match(/VERSION\s*=\s*'([^']+)'/)[1];

// Userscript-Kopf wie im Original (Reihenfolge und Wortlaut unverändert).
const banner = (version) => `// ==UserScript==
// @name         Steamy34
// @namespace    https://linktr.ee/steamycorner
// @version      ${version}
// @license      CC-BY-NC-SA-4.0
// @author       steamycorner
// @homepageURL  https://sleazyfork.org/en/scripts/606445-steamy34
// @supportURL   https://sleazyfork.org/en/scripts/606445-steamy34/feedback
// @icon         data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCA2NCA2NCIgd2lkdGg9IjY0IiBoZWlnaHQ9IjY0Ij48cmVjdCB3aWR0aD0iNjQiIGhlaWdodD0iNjQiIGZpbGw9IiMwNTA0MDciLz48ZyB0cmFuc2Zvcm09InRyYW5zbGF0ZSgtMC45IDApIj48ZyBmaWxsPSJub25lIiBzdHJva2U9IiMzOWYzZmYiIHN0cm9rZS13aWR0aD0iMi4wIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xNiAzMGgyOHY4YTEyIDEyIDAgMCAxLTEyIDEyaC00YTEyIDEyIDAgMCAxLTEyLTEyeiIvPjxwYXRoIGQ9Ik00NCAzM2gzYTUgNSAwIDAgMSAwIDEwaC0zIi8+PHBhdGggZD0iTTI2IDI0Yy0yLjYtMi42IDIuNi00LjYgMC03LjJzMi42LTQuNCAwLTYuOCIvPjxwYXRoIGQ9Ik0zNSAyNGMtMi42LTIuNiAyLjYtNC42IDAtNy4yczIuNi00LjQgMC02LjgiLz48L2c+PC9nPjxnIHRyYW5zZm9ybT0idHJhbnNsYXRlKDAuOSAwLjI3KSI+PGcgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmYzZGYyIiBzdHJva2Utd2lkdGg9IjIuMCIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIj48cGF0aCBkPSJNMTYgMzBoMjh2OGExMiAxMiAwIDAgMS0xMiAxMmgtNGExMiAxMiAwIDAgMS0xMi0xMnoiLz48cGF0aCBkPSJNNDQgMzNoM2E1IDUgMCAwIDEgMCAxMGgtMyIvPjxwYXRoIGQ9Ik0yNiAyNGMtMi42LTIuNiAyLjYtNC42IDAtNy4yczIuNi00LjQgMC02LjgiLz48cGF0aCBkPSJNMzUgMjRjLTIuNi0yLjYgMi42LTQuNiAwLTcuMnMyLjYtNC40IDAtNi44Ii8+PC9nPjwvZz48ZyBmaWxsPSJub25lIiBzdHJva2U9IiNmZmZmZmYiIHN0cm9rZS13aWR0aD0iMi4wIiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiPjxwYXRoIGQ9Ik0xNiAzMGgyOHY4YTEyIDEyIDAgMCAxLTEyIDEyaC00YTEyIDEyIDAgMCAxLTEyLTEyeiIvPjxwYXRoIGQ9Ik00NCAzM2gzYTUgNSAwIDAgMSAwIDEwaC0zIi8+PHBhdGggZD0iTTI2IDI0Yy0yLjYtMi42IDIuNi00LjYgMC03LjJzMi42LTQuNCAwLTYuOCIvPjxwYXRoIGQ9Ik0zNSAyNGMtMi42LTIuNiAyLjYtNC42IDAtNy4yczIuNi00LjQgMC02LjgiLz48L2c+PC9zdmc+
// @description  All-in-one rule34.xxx upgrade: colour modes, popup viewer, easy tag search with filters, follow artists and save searches with new-post counts, downloads named after the tags (press B), batch downloads, collections on all your devices (with a look-alike finder), download and viewed buttons on thumbnails, blacklists of any length, infinite scroll and a phone layout. Designed by steamycorner, written with AI. A free fan-made hobby project, never monetized.
// @match        https://rule34.xxx/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_deleteValue
// @grant        GM_listValues
// @grant        GM_download
// @connect      rule34.xxx
// @connect      *.rule34.xxx
// @run-at       document-start
// @noframes
// ==/UserScript==

'use strict';
`;

export function makeOptions(version = readVersion()) {
    return {
        entryPoints: [path.join(ROOT, 'src', 'init.js')],
        bundle: true,
        format: 'iife',
        platform: 'browser',
        target: ['es2020'],
        charset: 'utf8',
        banner: { js: banner(version) },
        outfile: OUT_FILE,
        legalComments: 'none',
    };
}

// Minor erhöhen – bewusst als String-Parsing, nicht als Float-Arithmetik.
const bumpVersion = (version) => {
    const [major, minor] = version.split('.');
    const next = major + '.' + (Number(minor) + 1) + (version.includes('-') ? '-' + version.split('-').slice(1).join('-') : '');
    fs.writeFileSync(VERSION_FILE,
        '// version.js – die eine Quelle für @version im Userscript-Kopf.\n' +
        '// Der Wert ist die Version des Originals, das portiert wurde: build.js stempelt\n' +
        '// ihn in @version. Der Code selbst liest diese Konstante nicht; seine\n' +
        "// Versionsanzeige kommt wie im Original aus CHANGELOG[0].v ('Beta 3.27.3',\n" +
        '// siehe features/changelog.js).\n' +
        `export const VERSION = '${next}';\n`);
    return next;
};

// Nur die Kommandozeile baut; beim Import (check-bundle) passiert nichts.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    if (process.argv.includes('--help') || process.argv.includes('-h')) {
        process.stdout.write(HELP);
        process.exit(0);
    }

    const VERSION = readVersion();
    const WATCH = process.argv.includes('--watch');
    const BUMP = process.argv.includes('--bump');

    const logBuild = () => {
        console.log(`Build OK → Steamy34.js (v${VERSION})`);
        if (BUMP) console.log(`Version in src/version.js erhöht → v${bumpVersion(VERSION)}`);
    };

    if (WATCH) {
        esbuild.context({ ...makeOptions(VERSION), logLevel: 'info' }).then(async (ctx) => {
            await ctx.rebuild();
            logBuild();
            console.log('Watch aktiv – warte auf Änderungen unter src/ (Strg+C zum Beenden)…');
            await ctx.watch();
        }).catch(() => process.exit(1));
    } else {
        esbuild.build({ ...makeOptions(VERSION), logLevel: 'info' }).then(logBuild).catch(() => process.exit(1));
    }
}
