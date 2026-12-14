// tools/eval-time-deps.mjs – findet Top-Level-Deklarationen, deren Initialisierer
// beim Modul-Laden (nicht erst im Funktionsrumpf) auf andere Top-Level-Namen
// zugreift. Genau diese Stellen können bei Modul-Zyklen zu früh laufen.
import fs from 'node:fs';
import path from 'node:path';
import * as acorn from 'acorn';

const ROOT = path.join(import.meta.dirname, '..');
const BASIS = path.join(ROOT, '.Basis');
const SRC = path.join(BASIS, fs.readdirSync(BASIS).find((f) => f.endsWith('.js')));
const ast = acorn.parse(fs.readFileSync(SRC, 'utf8'), { ecmaVersion: 'latest', sourceType: 'script', locations: true });
const iife = ast.body.find((n) => n.type === 'ExpressionStatement' && n.expression.type === 'CallExpression'
    && n.expression.callee.type === 'FunctionExpression');
const body = iife.expression.callee.body.body;

const top = new Set();
body.forEach((s) => {
    if (s.type === 'VariableDeclaration') for (const d of s.declarations) if (d.id.type === 'Identifier') top.add(d.id.name);
    else if ((s.type === 'FunctionDeclaration' || s.type === 'ClassDeclaration') && s.id) top.add(s.id.name);
});

const hits = [];
body.forEach((stmt, i) => {
    if (stmt.type !== 'VariableDeclaration') return;
    for (const d of stmt.declarations) {
        if (!d.init) continue;
        const found = new Set();
        const walk = (n) => {
            if (!n || typeof n.type !== 'string') return;
            if (n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression') {
                // Defaultwerte der Parameter laufen beim Anlegen der Funktion nicht
                return;
            }
            if (n.type === 'Identifier' && top.has(n.name)) found.add(n.name);
            for (const k of Object.keys(n)) {
                if (k === 'loc') continue;
                const v = n[k];
                if (Array.isArray(v)) v.forEach(walk);
                else if (v && typeof v === 'object') walk(v);
            }
        };
        walk(d.init);
        // Der eigene Name der Deklaration zählt nicht
        found.delete(d.id.type === 'Identifier' ? d.id.name : '');
        if (found.size) hits.push({ i, line: stmt.loc.start.line, name: d.id.type === 'Identifier' ? d.id.name : '(Muster)', found: [...found] });
    }
});

for (const h of hits) console.log(`${h.line}\t#${h.i}\t${h.name} -> ${h.found.join(', ')}`);
console.log(`\n${hits.length} Deklaration(en) mit Zugriff auf andere Top-Level-Namen beim Laden.`);
