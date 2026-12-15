// tools/generate-modules.mjs – schneidet die Original-Einzeldatei entlang
// tools/module-map.mjs in ES-Module und erzeugt Importe/Exporte/mount().
// Läuft einmal beim Umbau; bleibt im Repo, damit die Aufteilung wiederholbar ist.
//
//   node tools/generate-modules.mjs                  → schreibt src/
//   node tools/generate-modules.mjs --out .tmp/src   → schreibt woanders hin
//   node tools/generate-modules.mjs --report         → mit Zahlen am Ende
//
// --out ist für neue Originalversionen gedacht: erst in einen leeren Ordner
// erzeugen, dann mit src/ vergleichen (siehe docs/update-upstream.md).
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { MODULES, INIT_BOUNDARY, DROPPED_NAMES, EXTRA_IMPORTS, EXTRA_FILE_IMPORTS, PATCHES } from './module-map.mjs';
import { templateLineMask } from './template-lines.mjs';
import { basisFile } from './basis.mjs';

const ROOT = path.join(import.meta.dirname, '..');
// Zielordner: src/ oder der Ordner aus --out (relativ zur aktuellen Shell).
const OUT = (() => {
    let value = null;
    for (let i = 2; i < process.argv.length; i++) {
        const a = process.argv[i];
        if (a === '--out') value = process.argv[i + 1] || null;
        else if (a.startsWith('--out=')) value = a.slice('--out='.length);
    }
    if (value === null) return path.join(ROOT, 'src');
    if (!value || value.startsWith('--')) {
        console.error('--out braucht einen Ordner, z. B. --out .tmp/src');
        process.exit(1);
    }
    return path.resolve(process.cwd(), value);
})();
const analysis = JSON.parse(fs.readFileSync(path.join(import.meta.dirname, 'analysis.json'), 'utf8'));
const stmts = analysis.statements;
// Die Analyse muss zur Datei in .Basis passen – sonst schneidet der Generator
// neuen Text mit alten Grenzen (beim Update der stille Fehler).
const SOURCE = basisFile();
const raw = fs.readFileSync(SOURCE, 'utf8');
if (path.basename(SOURCE) !== analysis.source) {
    console.error(`analysis.json gehört zu "${analysis.source}", in .Basis liegt "${path.basename(SOURCE)}" – erst "node tools/analyze-source.mjs" ausführen.`);
    process.exit(1);
}
if (analysis.hash !== createHash('sha256').update(raw).digest('hex')) {
    console.error('analysis.json passt nicht zum Inhalt von .Basis – erst "node tools/analyze-source.mjs" ausführen.');
    process.exit(1);
}
// Das Original hat gemischte Zeilenenden (CRLF und LF); die Module bekommen
// einheitlich LF (nur Whitespace in Strings/CSS ändert sich dadurch).
const lines = raw.split('\n').map((l) => l.replace(/\r$/, ''));
const REPORT = process.argv.includes('--report');

// ---------------------------------------------------------------- Grenzen
const byName = new Map();
for (const s of stmts) for (const d of s.declares) byName.set(d.split(':')[0], s.i);

const boundaries = [];
for (const mod of MODULES) {
    for (const name of mod.ranges) {
        if (!byName.has(name)) throw new Error(`Startname fehlt im Original: ${name} (${mod.file})`);
        boundaries.push({ idx: byName.get(name), file: mod.file, label: name });
    }
}
let initFrom = -1;
{
    // Die Haupt-Initialisierung ist das *letzte* onReady-Blöckchen im Skript.
    const hits = stmts.filter((s) => s.text.startsWith(INIT_BOUNDARY));
    if (!hits.length) throw new Error(`INIT_BOUNDARY nicht gefunden: ${INIT_BOUNDARY}`);
    initFrom = hits[hits.length - 1].i;
    boundaries.push({ idx: initFrom, file: null, label: 'init.js' });
}
boundaries.sort((a, b) => a.idx - b.idx);
for (let i = 1; i < boundaries.length; i++) {
    if (boundaries[i].idx === boundaries[i - 1].idx) throw new Error(`Zwei Grenzen bei Statement ${boundaries[i].idx}`);
}

// Bereiche zuweisen
const rangesOf = new Map(); // file -> [[from,to]]
const droppedRanges = [];
for (let i = 0; i < boundaries.length; i++) {
    const from = boundaries[i].idx;
    const to = (i + 1 < boundaries.length ? boundaries[i + 1].idx : stmts.length) - 1;
    if (boundaries[i].file === null) { droppedRanges.push([from, to]); continue; }
    if (!rangesOf.has(boundaries[i].file)) rangesOf.set(boundaries[i].file, []);
    rangesOf.get(boundaries[i].file).push([from, to]);
}

// Jedes Statement muss zugeordnet sein (Statement 0 = 'use strict' bleibt außen vor).
const stmtModule = new Map();
for (const [file, ranges] of rangesOf) {
    const mod = MODULES.find((m) => m.file === file);
    for (const [a, b] of ranges) for (let i = a; i <= b; i++) {
        if (stmtModule.has(i)) throw new Error(`Statement ${i} doppelt: ${file} / ${stmtModule.get(i).file}`);
        stmtModule.set(i, mod);
    }
}
const droppedStmt = new Set();
for (const [a, b] of droppedRanges) for (let i = a; i <= b; i++) droppedStmt.add(i);
for (const s of stmts) {
    if (s.i === 0) continue;
    if (stmtModule.has(s.i) || droppedStmt.has(s.i)) continue;
    throw new Error(`Statement ${s.i} (Zeile ${s.line}) ist keinem Modul zugeordnet: ${s.text.slice(0, 80)}`);
}
const dropByName = new Set();
for (const s of stmts) {
    for (const d of s.declares) {
        const name = d.split(':')[0];
        if (DROPPED_NAMES.has(name)) {
            if (!stmtModule.has(s.i)) throw new Error(`DROPPED ${name} liegt außerhalb der Module`);
            dropByName.add(s.i);
        }
    }
}

// ---------------------------------------------------------------- Abhängigkeiten
const declOwner = new Map();
const kindOf = new Map();
for (const s of stmts) {
    const mod = stmtModule.get(s.i);
    if (!mod || dropByName.has(s.i)) continue;
    for (const d of s.declares) {
        const [name, kind] = d.split(':');
        declOwner.set(name, mod);
        kindOf.set(name, kind);
    }
}

const importsOf = new Map();
const exportsOf = new Map();
const writesCross = [];
for (const mod of MODULES) { importsOf.set(mod, new Map()); exportsOf.set(mod, new Set()); }

// Was die Haupt-Initialisierung (init.js) aufruft, muss exportiert werden.
const initStmts = [...droppedStmt].filter((i) => i >= initFrom).sort((a, b) => a - b);
for (const i of initStmts) {
    for (const name of stmts[i].reads) {
        const owner = declOwner.get(name);
        if (owner) exportsOf.get(owner).add(name);
    }
}

for (const s of stmts) {
    const mod = stmtModule.get(s.i);
    if (!mod || dropByName.has(s.i)) continue;
    for (const name of s.reads) {
        const owner = declOwner.get(name);
        if (!owner || owner === mod) continue;
        if (!importsOf.get(mod).has(owner)) importsOf.get(mod).set(owner, new Set());
        importsOf.get(mod).get(owner).add(name);
        exportsOf.get(owner).add(name);
    }
    for (const name of s.writes) {
        const owner = declOwner.get(name);
        if (owner && owner !== mod) writesCross.push({ name, from: mod.file, to: owner.file, line: s.line });
    }
}
for (const [file, list] of Object.entries(EXTRA_IMPORTS)) {
    const mod = MODULES.find((m) => m.file === file);
    if (!mod) throw new Error(`EXTRA_IMPORTS: unbekannte Datei ${file}`);
    for (const [name, ownerFile] of list) {
        const owner = MODULES.find((m) => m.file === ownerFile);
        if (!owner) throw new Error(`EXTRA_IMPORTS: unbekannter Besitzer ${ownerFile}`);
        if (!importsOf.get(mod).has(owner)) importsOf.get(mod).set(owner, new Set());
        importsOf.get(mod).get(owner).add(name);
    }
}

// Importe aus Dateien, die nicht aus dem Original stammen (Extras-Module).
const fileImportsOf = new Map();
for (const [file, list] of Object.entries(EXTRA_FILE_IMPORTS)) {
    const mod = MODULES.find((m) => m.file === file);
    if (!mod) throw new Error(`EXTRA_FILE_IMPORTS: unbekannte Datei ${file}`);
    const groups = new Map();
    for (const [name, from] of list) {
        if (!groups.has(from)) groups.set(from, new Set());
        groups.get(from).add(name);
    }
    fileImportsOf.set(mod, groups);
}

// ---------------------------------------------------------------- Text
// Einrück-Einheit des Originals ermitteln (3.27.3 nutzt 4 Leerzeichen, ältere
// Fassungen Tabs): die gemeinsame Einrückung aller Top-Level-Statements.
const UNIT = (() => {
    const prefs = stmts
        .map((s) => (lines[s.line - 1].match(/^[ \t]+/) || [''])[0])
        .filter(Boolean);
    const common = prefs.reduce((a, b) => {
        let i = 0;
        while (i < a.length && i < b.length && a[i] === b[i]) i++;
        return a.slice(0, i);
    });
    if (!common) throw new Error('Keine gemeinsame Einrückung gefunden');
    return common;
})();
const deindent = (text) => {
    const mask = templateLineMask(text);
    return text.split('\n').map((l, i) => (l.startsWith(UNIT) && !mask[i] ? l.slice(UNIT.length) : l)).join('\n');
};
const indentBlock = (text) => {
    const mask = templateLineMask(text);
    return text.split('\n').map((l, i) => (l && !mask[i] ? UNIT + l : l)).join('\n');
};
// Patches sind mit Tabs als „eine Einrückebene“ geschrieben.
const expand = (text) => text.replace(/\t/g, UNIT);
function applyPatches(text, file) {
    for (const patch of PATCHES.filter((p) => p.file === file)) {
        const find = expand(patch.find);
        const replace = expand(patch.replace);
        const hits = text.split(find).length - 1;
        if (hits !== 1) throw new Error(`PATCH ${file}: ${hits} Treffer für „${find.slice(0, 60)}…“`);
        text = text.replace(find, () => replace);
    }
    return text;
}
const leadingStart = (i) => (stmts[i - 1] ? stmts[i - 1].endLine + 1 : 1);
function blockText(i) {
    const s = stmts[i];
    return deindent(lines.slice(leadingStart(i) - 1, s.endLine).join('\n'));
}
function relPath(fromFile, toFile) {
    const rel = path.posix.relative(path.posix.dirname(fromFile), toFile);
    return rel.startsWith('.') ? rel : './' + rel;
}

const generated = [];
for (const mod of MODULES) {
    const ranges = rangesOf.get(mod.file);
    if (!ranges) throw new Error(`Kein Bereich erzeugt für ${mod.file}`);
    const idxs = [];
    for (const [a, b] of ranges) for (let i = a; i <= b; i++) if (!dropByName.has(i)) idxs.push(i);
    idxs.sort((a, b) => a - b);

    const sideEffects = idxs.filter((i) => stmts[i].declares.length === 0);
    const decls = idxs.filter((i) => stmts[i].declares.length > 0);
    const mountMode = !mod.topLevel && sideEffects.length > 0;

    const importGroups = [...importsOf.get(mod).entries()]
        .sort((a, b) => MODULES.indexOf(a[0]) - MODULES.indexOf(b[0]))
        .map(([other, names]) => ({ from: relPath(mod.file, other.file), names: [...names].sort() }));

    const bodyParts = [];
    for (const i of idxs) {
        if (mountMode && sideEffects.includes(i)) continue;
        let text = blockText(i);
        const exported = stmts[i].declares.some((d) => exportsOf.get(mod).has(d.split(':')[0]));
        if (exported) {
            const rows = text.split('\n');
            const at = stmts[i].line - leadingStart(i);
            if (!/^(async function |function |const |let |class )/.test(rows[at])) {
                throw new Error(`Kein Export-Prefix möglich: ${mod.file} ${stmts[i].line}: ${rows[at].slice(0, 60)}`);
            }
            rows[at] = 'export ' + rows[at];
            text = rows.join('\n');
        }
        bodyParts.push(text.replace(/\s+$/, ''));
    }
    if (mountMode) {
        const mountText = sideEffects.map((i) => blockText(i).replace(/\s+$/, '')).join('\n\n');
        const mountBody = indentBlock(mountText);
        bodyParts.push(`// Startcode: läuft beim Import von src/init.js (im Original an dieser Stelle\n// im IIFE-Rumpf, in derselben Reihenfolge).\nexport function mount() {\n${mountBody}\n}`);
    }

    const header = [
        `// ${mod.file} – ${mod.title}`,
        `// Portiert aus "${analysis.source}", Original-Zeilen ${ranges.map(([a, b]) => `${stmts[a].line}–${stmts[b].endLine}`).join(', ')}.`,
        '// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,',
        '// mount() für Startcode und die im README genannten Setter/Getter.',
        '// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,',
        '// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.',
        '',
    ].join('\n');

    const body = bodyParts.join('\n\n');
    const importLines = [
        ...importGroups.filter((g) => g.names.length)
            .map((g) => `import { ${g.names.join(', ')} } from '${g.from}';`),
        ...[...(fileImportsOf.get(mod) || new Map())]
            .sort((a, b) => (a[0] < b[0] ? -1 : 1))
            .map(([from, names]) => `import { ${[...names].sort().join(', ')} } from '${from}';`),
    ];

    let text = [header, importLines.join('\n'), body].filter((p) => p && p.trim()).join('\n') + '\n';
    text = applyPatches(text, mod.file);
    fs.mkdirSync(path.dirname(path.join(OUT, mod.file)), { recursive: true });
    fs.writeFileSync(path.join(OUT, mod.file), text);
    generated.push({ mod, sideEffects, decls, mountMode });
}

// ---------------------------------------------------------------- init.js
{
    const withMount = generated.filter((g) => g.mountMode)
        .map((g) => ({ g, line: stmts[g.sideEffects[0]].line, has: true }))
        .sort((a, b) => a.line - b.line);
    const mountImports = withMount.map(({ g }) => ({
        name: 'mount' + g.mod.file.split('/').pop().replace(/\.js$/, '').split('-').map((p) => p[0].toUpperCase() + p.slice(1)).join(''),
        from: relPath('init.js', g.mod.file),
    }));

    // Importe für die Haupt-Initialisierung: alle Namen, die dort gelesen werden.
    const initImports = new Map();
    for (const i of initStmts) {
        for (const name of stmts[i].reads) {
            const owner = declOwner.get(name);
            if (!owner) continue;
            if (!initImports.has(owner)) initImports.set(owner, new Set());
            initImports.get(owner).add(name);
        }
    }
    const initImportLines = [...initImports.entries()]
        .sort((a, b) => MODULES.indexOf(a[0]) - MODULES.indexOf(b[0]))
        .map(([owner, names]) => `import { ${[...names].sort().join(', ')} } from '${relPath('init.js', owner.file)}';`);

    const parts = [
        '// init.js – Einstiegspunkt: Startcode der Module, dann die Haupt-Initialisierung.',
        '//',
        '// Reihenfolge: zuerst läuft der Startcode (mount) aller Module in der',
        '// Reihenfolge des Originals, dann die Haupt-Initialisierung bei',
        '// DOMContentLoaded. Die Startcode-Reihenfolge ist wichtig: Listener und',
        '// Sofort-Aufrufe standen im Original an genau diesen Stellen im IIFE-Rumpf.',
        '',
        ...initImportLines,
        ...mountImports.map((i) => `import { mount as ${i.name} } from '${i.from}';`),
        '',
        '// ---------------------------------------------------------------------------',
        '//  Startcode der Module (Original: fester Code im IIFE-Rumpf)',
        '// ---------------------------------------------------------------------------',
        ...mountImports.map((i) => `${i.name}();`),
        '',
    ];
    for (const i of initStmts) parts.push(blockText(i), '');
    // Auch init.js bekommt Patches: Extras-Import und mount-Aufruf.
    fs.writeFileSync(path.join(OUT, 'init.js'), applyPatches(parts.join('\n'), 'init.js'));
}

// ---------------------------------------------------------------- Bericht
if (REPORT) {
    console.log(`Module: ${MODULES.length} · generierte Dateien: ${generated.length} · Ziel: ${path.relative(ROOT, OUT) || '.'}`);
    let sum = 0;
    for (const g of generated) {
        sum += g.decls.length + g.sideEffects.length;
        const im = [...importsOf.get(g.mod).entries()].map(([m, n]) => `${m.file}(${n.size})`).join(', ');
        console.log(`${g.mod.file.padEnd(38)} stmts ${String(g.decls.length + g.sideEffects.length).padStart(3)}  ` +
            `export ${String(exportsOf.get(g.mod).size).padStart(3)}  mount ${g.sideEffects.length}` + (im ? `  ← ${im}` : ''));
    }
    console.log(`Summe Statements in Modulen: ${sum} (Original ${stmts.length - 1} ohne 'use strict')`);

    console.log(`Nicht portiert: ${[...droppedStmt].sort((a, b) => a - b).join(', ')} + ${[...dropByName].join(', ')}`);
    if (writesCross.length) {
        console.log('\nSchreibzugriffe über Modulgrenzen (durch PATCHES abgedeckt):');
        for (const w of writesCross) console.log(`   ${w.name}: ${w.from} → ${w.to}`);
    } else {
        console.log('\nKeine Schreibzugriffe über Modulgrenzen.');
    }
}
