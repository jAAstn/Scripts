// tools/check-bundle.mjs – prüft, ob Steamy34.js zum Quellstand passt:
//   1. alle Top-Level-Deklarationen des Originals stehen im Bundle,
//   2. der Userscript-Kopf ist unverändert (@version gegen src/version.js),
//   3. das Bundle ist frisch: src/ im Speicher bauen und byteweise vergleichen.
// Liest das Original selbst (acorn), damit der Test ohne tools/analysis.json
// läuft – der Generator braucht die Analyse, der Test nicht.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'acorn';
import esbuild from 'esbuild';
import { makeOptions, readVersion } from '../build.js';
import { basisFile } from './basis.mjs';

const ROOT = path.join(import.meta.dirname, '..');
const BUNDLE_FILE = path.join(ROOT, 'Steamy34.js');

if (!fs.existsSync(BUNDLE_FILE)) {
    console.error('Steamy34.js fehlt – erst "node build.js" ausführen.');
    process.exit(1);
}

const original = fs.readFileSync(basisFile(), 'utf8');
const bundle = fs.readFileSync(BUNDLE_FILE, 'utf8');

// Bewusste Umbenennungen (siehe README): TC_CSS wurde eine Funktion.
const RENAMED = { TC_CSS: 'tcCss' };

const patternNames = (node) => {
    if (!node) return [];
    switch (node.type) {
    case 'Identifier': return [node.name];
    case 'ObjectPattern': return node.properties.flatMap((p) => patternNames(p.value || p.argument));
    case 'ArrayPattern': return node.elements.flatMap(patternNames);
    case 'AssignmentPattern': return patternNames(node.left);
    case 'RestElement': return patternNames(node.argument);
    default: return [];
    }
};

const ast = parse(original, { ecmaVersion: 'latest', sourceType: 'script' });
const first = ast.body.find((s) => s.type === 'ExpressionStatement').expression;
const body = (first.callee || first).body.body;
const names = new Set();
for (const st of body) {
    if ((st.type === 'FunctionDeclaration' || st.type === 'ClassDeclaration') && st.id) names.add(st.id.name);
    else if (st.type === 'VariableDeclaration') st.declarations.forEach((d) => patternNames(d.id).forEach((n) => names.add(n)));
    else if (st.type === 'ExpressionStatement' && st.expression.type === 'AssignmentExpression') patternNames(st.expression.left).forEach((n) => names.add(n));
}

const missing = [...names]
    .map((n) => [n, RENAMED[n] || n])
    .filter(([, n]) => !new RegExp(`(?:function|const|let|var|class)\\s+${n}\\b`).test(bundle))
    .map(([n]) => n);

// Kopfzeilen: @version wird gegen src/version.js geprüft, alle anderen Zeilen
// gegen das Original (der Bump ändert nur @version).
const VERSION_LINE = /^\/\/ @version\s+/;
const headerLines = (text) => text.slice(0, text.indexOf('==/UserScript=='))
    .split(/\r?\n/).map((l) => l.trim()).filter((l) => l.startsWith('// @'));
const h1 = headerLines(original);
const h2 = headerLines(bundle);
const headerDiff = [
    ...h1.filter((l) => !h2.includes(l)),
    ...h2.filter((l) => !h1.includes(l) && !VERSION_LINE.test(l)),
];
const versionOf = (lines) => ((lines.find((l) => VERSION_LINE.test(l)) || '').replace(VERSION_LINE, '')).trim();
const version = readVersion();
const originalVersion = versionOf(h1);
const bundleVersion = versionOf(h2);
const cmpVersion = (a, b) => {
    const x = (a.match(/\d+/g) || []).map(Number);
    const y = (b.match(/\d+/g) || []).map(Number);
    for (let i = 0; i < 3; i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) < (y[i] || 0) ? -1 : 1;
    return 0;
};
// Das Bundle muss aus src/version.js gebaut sein, und der Port darf nicht
// älter als das Original sein – beim Einspielen einer neuen Fassung ist das
// der typische Fehler (version.js nicht angepasst, weil der Kopf ja schon passt).
const olderThanOriginal = cmpVersion(version, originalVersion) < 0;
const versionNotes = [];
if (bundleVersion !== version) versionNotes.push('Bundle passt nicht zu src/version.js');
if (olderThanOriginal) versionNotes.push('älter als das Original');
const versionOk = versionNotes.length === 0;

// Frische: derselbe Build wie build.js, nur im Speicher.
const built = (await esbuild.build({ ...makeOptions(version), write: false, logLevel: 'silent' })).outputFiles[0].text;
const fresh = built === bundle;
const at = fresh ? -1 : [...bundle].findIndex((c, i) => c !== built[i]);

console.log(`Deklarationen: ${names.size} · fehlen im Bundle: ${missing.length}${missing.length ? ' (' + missing.slice(0, 8).join(', ') + ')' : ''}`);
console.log(`Userscript-Kopf: ${h1.length - 1} Zeilen wie im Original · @version ${version} (Original ${originalVersion || '?'})${versionOk ? ' passt' : ' – ' + versionNotes.join(', ')}${headerDiff.length ? ' · Abweichung: ' + headerDiff.join(' | ') : ''}`);
console.log(`Bundle: ${bundle.split('\n').length} Zeilen, ${(bundle.length / 1024).toFixed(0)} KB · ${fresh ? 'frisch aus src/' : `VERALTET ab Zeichen ${at} – "node build.js" ausführen`}`);

if (missing.length || headerDiff.length || !versionOk || !fresh) process.exit(1);
