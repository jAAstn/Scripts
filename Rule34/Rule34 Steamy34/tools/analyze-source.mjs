// tools/analyze-source.mjs – liest die Original-Einzeldatei aus .Basis/ und
// schreibt die Top-Level-Struktur (Aussagen, Bindings, Referenzen) nach
// tools/analysis.json. Analyse-Werkzeug für den Umbau, kein Teil des Builds.
//
// Die Scope-Analyse ist shadowing-fest: nur echte Referenzen auf Top-Level-
// Namen landen in reads/writes. Das entscheidet über Importe/Exporte, deshalb
// ist Genauigkeit hier wichtiger als Tempo.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import * as acorn from 'acorn';
import { basisFile } from './basis.mjs';

const SRC = basisFile();
const code = fs.readFileSync(SRC, 'utf8');
const lines = code.split('\n');

const ast = acorn.parse(code, { ecmaVersion: 'latest', sourceType: 'script', locations: true });

// Das Skript ist (function () { ... })() – der Rumpf ist Programm-Ebene.
const iife = ast.body.find((n) => n.type === 'ExpressionStatement'
    && n.expression.type === 'CallExpression'
    && n.expression.callee.type === 'FunctionExpression');
if (!iife) throw new Error('IIFE-Rahmen nicht gefunden');
const body = iife.expression.callee.body.body;

const isNode = (v) => v && typeof v === 'object' && typeof v.type === 'string';
const childrenOf = (node) => {
    const out = [];
    for (const key of Object.keys(node)) {
        if (key === 'loc' || key === 'start' || key === 'end' || key === 'range') continue;
        const v = node[key];
        if (Array.isArray(v)) v.forEach((c) => { if (isNode(c)) out.push([key, c]); });
        else if (isNode(v)) out.push([key, v]);
    }
    return out;
};

const collectPattern = (p, out) => {
    if (!p) return;
    switch (p.type) {
        case 'Identifier': out.push(p.name); break;
        case 'ObjectPattern': p.properties.forEach((pr) => collectPattern(pr.value ?? pr.argument, out)); break;
        case 'ArrayPattern': p.elements.forEach((e) => collectPattern(e, out)); break;
        case 'RestElement': collectPattern(p.argument, out); break;
        case 'AssignmentPattern': collectPattern(p.left, out); break;
        default: break;
    }
};

// ---------------------------------------------------------------- Top-Level
const topLevel = new Map(); // name -> {kind, declaredInStmt}
body.forEach((stmt, i) => {
    if (stmt.type === 'VariableDeclaration') {
        for (const d of stmt.declarations) {
            const ids = [];
            collectPattern(d.id, ids);
            ids.forEach((name) => topLevel.set(name, { kind: stmt.kind, stmt: i }));
        }
    } else if ((stmt.type === 'FunctionDeclaration' || stmt.type === 'ClassDeclaration') && stmt.id) {
        topLevel.set(stmt.id.name, { kind: stmt.type === 'FunctionDeclaration' ? 'function' : 'class', stmt: i });
    }
});

// ---------------------------------------------------------------- Scope walk
const usages = new Map(); // statementIndex -> {reads:Set, writes:Set}

function walkStatement(stmt, stmtIdx) {
    const rec = { reads: new Set(), writes: new Set() };
    usages.set(stmtIdx, rec);

    // Scope-Stack: {names, fn} – fn = Funktions-Scope (für var/function-Hoisting).
    const stack = [];
    const shadowed = (name) => {
        for (let i = stack.length - 1; i >= 0; i--) if (stack[i].names.has(name)) return true;
        return false;
    };
    const read = (name) => { if (topLevel.has(name) && !shadowed(name)) rec.reads.add(name); };
    // `alsoRead` für zusammengesetzte Zuweisungen (x += 1, x++) – die lesen den
    // alten Wert. Ein reines `x = …` ist nur ein Schreibzugriff.
    const write = (name, alsoRead) => {
        if (!topLevel.has(name) || shadowed(name)) return;
        rec.writes.add(name);
        if (alsoRead) rec.reads.add(name);
    };
    const declare = (name, kind) => {
        if (kind === 'var' || kind === 'function') {
            for (let i = stack.length - 1; i >= 0; i--) if (stack[i].fn) { stack[i].names.add(name); return; }
            return; // Top-Level – steht schon in topLevel
        }
        if (stack.length) stack[stack.length - 1].names.add(name);
    };

    const withScope = (frame, fn) => {
        stack.push(frame);
        try { fn(); } finally { stack.pop(); }
    };

    const declareVarsIn = (node, frame) => {
        // var- und Funktions-Deklarationen heben in den Funktions-Scope,
        // ohne in verschachtelte Funktionen hineinzusehen.
        const walk = (n) => {
            for (const [, child] of childrenOf(n)) {
                if (child.type === 'FunctionDeclaration') {
                    if (child.id) frame.names.add(child.id.name);
                    continue; // Rumpf ist ein eigener Scope
                }
                if (child.type === 'FunctionExpression' || child.type === 'ArrowFunctionExpression') continue;
                if (child.type === 'VariableDeclaration') {
                    if (child.kind === 'var') {
                        for (const d of child.declarations) {
                            const names = [];
                            collectPattern(d.id, names);
                            names.forEach((x) => frame.names.add(x));
                        }
                    }
                    continue;
                }
                walk(child);
            }
        };
        walk(node);
    };

    const preDeclareBlock = (stmts, frame) => {
        for (const s of stmts) {
            if (s.type === 'VariableDeclaration' && s.kind !== 'var') {
                for (const d of s.declarations) { const o = []; collectPattern(d.id, o); o.forEach((n) => frame.names.add(n)); }
            } else if ((s.type === 'FunctionDeclaration' || s.type === 'ClassDeclaration') && s.id) {
                frame.names.add(s.id.name);
            }
        }
    };

    function visitFunction(node) {
        const frame = { names: new Set(), fn: true };
        for (const p of node.params) {
            const names = [];
            collectPattern(p, names);
            names.forEach((n) => frame.names.add(n));
        }
        if (node.type === 'FunctionExpression' && node.id) frame.names.add(node.id.name);
        if (node.body.type === 'BlockStatement') declareVarsIn(node.body, frame);
        withScope(frame, () => {
            node.params.forEach((p) => visitPattern(p));
            if (node.body.type === 'BlockStatement') visitBlock(node.body);
            else visit(node.body, node, 'body');
        });
    }

    function visitBlock(node) {
        const frame = { names: new Set(), fn: false };
        preDeclareBlock(node.body, frame);
        withScope(frame, () => {
            for (const s of node.body) visit(s, node, 'body');
        });
    }

    function visitPattern(p) {
        // Parameter-Muster: Defaultwerte enthalten echte Ausdrücke.
        if (!p) return;
        switch (p.type) {
            case 'ObjectPattern': p.properties.forEach((pr) => visitPattern(pr.value ?? pr.argument)); break;
            case 'ArrayPattern': p.elements.forEach(visitPattern); break;
            case 'RestElement': visitPattern(p.argument); break;
            case 'AssignmentPattern': visitPattern(p.left); visit(p.right, p, 'right'); break;
            default: break;
        }
    }

    function visitVariableDeclaration(node) {
        for (const d of node.declarations) {
            const names = [];
            collectPattern(d.id, names);
            names.forEach((n) => declare(n, node.kind));
            if (d.id.type !== 'Identifier') visitPattern(d.id);
            if (d.init) visit(d.init, d, 'init');
        }
    }

    function visit(node, parent, key) {
        switch (node.type) {
            case 'FunctionDeclaration':
                if (node.id) declare(node.id.name, 'function');
                visitFunction(node);
                return;
            case 'FunctionExpression':
            case 'ArrowFunctionExpression':
                visitFunction(node);
                return;
            case 'BlockStatement':
            case 'StaticBlock':
                visitBlock(node);
                return;
            case 'ForStatement': {
                const frame = { names: new Set(), fn: false };
                if (node.init && node.init.type === 'VariableDeclaration' && node.init.kind !== 'var') {
                    for (const d of node.init.declarations) { const o = []; collectPattern(d.id, o); o.forEach((n) => frame.names.add(n)); }
                }
                withScope(frame, () => {
                    for (const [k, child] of childrenOf(node)) visit(child, node, k);
                });
                return;
            }
            case 'ForInStatement':
            case 'ForOfStatement': {
                const frame = { names: new Set(), fn: false };
                if (node.left.type === 'VariableDeclaration' && node.left.kind !== 'var') {
                    for (const d of node.left.declarations) { const o = []; collectPattern(d.id, o); o.forEach((n) => frame.names.add(n)); }
                }
                withScope(frame, () => {
                    for (const [k, child] of childrenOf(node)) visit(child, node, k);
                });
                return;
            }
            case 'SwitchStatement': {
                const frame = { names: new Set(), fn: false };
                node.cases.forEach((c) => preDeclareBlock(c.consequent, frame));
                withScope(frame, () => {
                    visit(node.discriminant, node, 'discriminant');
                    node.cases.forEach((c) => visit(c, node, 'cases'));
                });
                return;
            }
            case 'CatchClause': {
                const frame = { names: new Set(), fn: false };
                if (node.param) { const o = []; collectPattern(node.param, o); o.forEach((n) => frame.names.add(n)); }
                withScope(frame, () => {
                    if (node.param) visitPattern(node.param);
                    visit(node.body, node, 'body');
                });
                return;
            }
            case 'VariableDeclaration':
                visitVariableDeclaration(node);
                return;
            case 'ClassDeclaration':
                if (node.id) declare(node.id.name, 'class');
                if (node.superClass) visit(node.superClass, node, 'superClass');
                visit(node.body, node, 'body');
                return;
            case 'CatchClausePlaceholder':
                return;
            case 'Identifier': {
                if (parent) {
                    if ((parent.type === 'Property' || parent.type === 'MethodDefinition' || parent.type === 'PropertyDefinition')
                        && key === 'key' && !parent.computed) return;
                    if (parent.type === 'MemberExpression' && key === 'property' && !parent.computed) return;
                    if (parent.type === 'LabeledStatement' || parent.type === 'BreakStatement' || parent.type === 'ContinueStatement') return;
                    if (parent.type === 'AssignmentExpression' && key === 'left') {
                        write(node.name, parent.operator !== '=');
                        return;
                    }
                    if (parent.type === 'UpdateExpression') { write(node.name, true); return; }
                    if ((parent.type === 'ForInStatement' || parent.type === 'ForOfStatement') && key === 'left') {
                        write(node.name, false);
                        return;
                    }
                }
                read(node.name);
                return;
            }
            default: {
                for (const [k, child] of childrenOf(node)) visit(child, node, k);
            }
        }
    }

    visit(stmt, null, null);
}

body.forEach((stmt, i) => walkStatement(stmt, i));

// ---------------------------------------------------------------- Output
const out = {
    source: path.basename(SRC),
    // Prüfsumme des Inhalts: der Generator bricht ab, wenn sie nicht mehr zur
    // Datei in .Basis passt (alte Analyse, neue Datei).
    hash: createHash('sha256').update(code).digest('hex'),
    bytes: code.length,
    total: body.length,
    statements: body.map((stmt, i) => ({
        i,
        line: stmt.loc.start.line,
        endLine: stmt.loc.end.line,
        type: stmt.type,
        declares: [...topLevel.entries()].filter(([, v]) => v.stmt === i).map(([n, v]) => `${n}:${v.kind}`),
        reads: [...usages.get(i).reads].sort(),
        writes: [...usages.get(i).writes].sort(),
        text: lines[stmt.loc.start.line - 1].trim().slice(0, 140),
    })),
};

fs.writeFileSync(path.join(import.meta.dirname, 'analysis.json'), JSON.stringify(out, null, 2));
console.log(`Statements: ${out.total} · Bindings: ${topLevel.size} · Quelle: ${path.basename(SRC)}`);
