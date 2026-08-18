// build.js – baut aus den src/-Modulen die installierbare Einzeldatei.
//   npm install     (einmalig, holt esbuild als Dev-Dependency)
//   npm run build   → erzeugt dist/Combined R34 Scripts++.js
//
// Die Versionsnummer kommt aus src/version.js – eine Quelle für @version
// und die Dateinamen-Konvention ([vX.Y]Combined R34 Scripts++.js).
import esbuild from 'esbuild';
import fs from 'node:fs';
import path from 'node:path';

const VERSION = fs.readFileSync(path.join(import.meta.dirname, 'src', 'version.js'), 'utf8')
    .match(/VERSION\s*=\s*'([^']+)'/)[1];

// Banner = Userscript-Metadaten + äußerer IIFE-Rahmen mit Duplicate-Guard
// (identisch zur bisherigen Einzeldatei).
const banner = `// ==UserScript==
// @name         Combined R34 Scripts++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      ${VERSION}
// @description  Combines multiple scripts for rule34 with performance improvements, UI Panel, API key support + integrated Tag Hider++ (live toggle, no reload).
// @match        https://rule34.xxx/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAAAGVQALYondf////+67aQPAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.xmlHttpRequest
// @grant        unsafeWindow
// @connect      *
// @run-at       document-end
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(function() {
    'use strict';

    // Duplicate-Guard (verhindert Doppel-Ausführung, falls alte Skripte noch aktiv sind)
    if (window.__r34CombinedV50Active) return;
    window.__r34CombinedV50Active = true;
`;

const footer = `
})();`;

esbuild.build({
    entryPoints: ['src/init.js'],
    bundle: true,
    format: 'iife',
    platform: 'browser',
    target: ['es2020'],
    banner: { js: banner },
    footer: { js: footer },
    outfile: path.join(import.meta.dirname, 'dist', 'Combined R34 Scripts++.js'),
    logLevel: 'info',
}).then(() => console.log('Build OK → dist/Combined R34 Scripts++.js (v' + VERSION + ')'))
  .catch(() => process.exit(1));
