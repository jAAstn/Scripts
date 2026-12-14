// tools/extras-test.mjs – prüft die reinen Helfer der Extras ohne Browser.
// Der Parity-Test läuft mit extras:false; diese Logik wäre sonst ungetestet.
import { duplicateClusters, findStoredDuplicate, formatBytes, libraryReport, sameSizeGroups } from '../src/features/extras-pure.js';

let failed = 0;

function check(name, fn) {
    try {
        fn();
        console.log('  ok      ' + name);
    } catch (e) {
        failed++;
        console.error('  FEHLER  ' + name + ': ' + (e && e.message));
    }
}

function eq(actual, expected, what) {
    const a = JSON.stringify(actual);
    const b = JSON.stringify(expected);
    if (a !== b) throw new Error((what ? what + ': ' : '') + a + ' ≠ ' + b);
}

const files = [
    { name: 'a.jpg', size: 10, id: '1' },
    { name: 'b.jpg', size: 10, id: '1' },
    { name: 'c.jpg', size: 5, id: '2' },
    { name: 'notes.txt', size: 7, id: '' }
];

check('Bibliothek: fehlende, unbekannte und namenlose Dateien', () => {
    const r = libraryReport(files, ['1', '3']);
    eq(r.total, 4, 'Dateien');
    eq(r.bytes, 32, 'Bytes');
    eq(r.missing, ['3'], 'fehlend');
    eq(r.unknown.map(f => f.name), ['c.jpg'], 'unbekannt');
    eq(r.noId.map(f => f.name), ['notes.txt'], 'ohne Post-Nummer');
    eq(r.found.get('1').length, 2, 'zwei Dateien für Post 1');
});

check('Bibliothek: Datei ohne Post-Nummer zählt nicht als Treffer', () => {
    const r = libraryReport([{ name: 'x.jpg', size: 1, id: '' }], ['9']);
    eq(r.missing, ['9']);
    eq(r.found.size, 0);
});

check('Gleiche Größe: nur Gruppen ab zwei Dateien', () => {
    const groups = sameSizeGroups(files);
    eq(groups.length, 1, 'Gruppen');
    eq(groups[0].size, 10);
    eq(groups[0].files.map(f => f.name), ['a.jpg', 'b.jpg']);
});

check('Exakte Doppel: gleiche Größe und gleicher Hash', () => {
    const clusters = duplicateClusters([
        { name: 'a.jpg', size: 10, hash: 'aa' },
        { name: 'b.jpg', size: 10, hash: 'aa' },
        { name: 'c.jpg', size: 10, hash: 'bb' },
        { name: 'd.jpg', size: 11, hash: 'aa' }
    ]);
    eq(clusters.length, 1, 'Gruppen');
    eq(clusters[0].map(f => f.name), ['a.jpg', 'b.jpg']);
});

check('Doppel-Schutz: andere Nummer mit gleichem Hash wird gefunden', () => {
    const map = { 1: { hash: 'aa', size: 10 }, 2: { hash: 'bb', size: 10 } };
    eq(findStoredDuplicate(map, '3', 'aa', 10), '1');
    eq(findStoredDuplicate(map, '1', 'aa', 10), '', 'gleiche Nummer zählt nicht');
    eq(findStoredDuplicate(map, '3', 'aa', 11), '', 'andere Größe zählt nicht');
    eq(findStoredDuplicate(map, '3', '', 10), '', 'ohne Hash kein Treffer');
    eq(findStoredDuplicate(map, '3', 'bb', 10), '2');
});

check('Größen lesbar', () => {
    eq(formatBytes(512), '512 B');
    eq(formatBytes(2048), '2.0 KB');
    eq(formatBytes(1536 * 1024), '1.5 MB');
    eq(formatBytes(0), '0 B');
});

console.log(failed
    ? `\n${failed} Extras-Test(s) fehlgeschlagen.`
    : '\nExtras OK – Bibliotheks-Bericht, Größen-Gruppen, Doppel-Erkennung und Doppel-Schutz stimmen.');
if (failed) process.exit(1);
