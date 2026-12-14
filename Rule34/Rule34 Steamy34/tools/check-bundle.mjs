// tools/check-bundle.mjs – prüft, dass das Bundle alle Top-Level-Deklarationen
// des Originals enthält und der Userscript-Kopf unverändert ist.
// Liest das Original selbst (acorn), damit der Test ohne tools/analysis.json
// läuft – der Generator braucht die Analyse, der Test nicht.
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'acorn';

const ROOT = path.join(import.meta.dirname, '..');
const BASIS_DIR = path.join(ROOT, '.Basis');
const source = path.join(BASIS_DIR, fs.readdirSync(BASIS_DIR).find((f) => f.endsWith('.js')));
const original = fs.readFileSync(source, 'utf8');
const bundle = fs.readFileSync(path.join(ROOT, 'Steamy34.js'), 'utf8');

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

const header = (text) => text.slice(0, text.indexOf('==/UserScript=='))
    .split(/\r?\n/).map((l) => l.trim()).filter((l) => l.startsWith('// @'));
const h1 = header(original);
const h2 = header(bundle);
const headerDiff = [...h1.filter((l) => !h2.includes(l)), ...h2.filter((l) => !h1.includes(l))];

console.log(`Deklarationen: ${names.size} · fehlen im Bundle: ${missing.length}${missing.length ? ' (' + missing.slice(0, 8).join(', ') + ')' : ''}`);
console.log(`Userscript-Kopf: ${h1.length} Zeilen, Unterschiede: ${headerDiff.length ? headerDiff.join(' | ') : 'keine'}`);
console.log(`Bundle: ${bundle.split('\n').length} Zeilen, ${(bundle.length / 1024).toFixed(0)} KB`);

if (missing.length || headerDiff.length) process.exit(1);
