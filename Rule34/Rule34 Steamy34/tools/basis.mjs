// tools/basis.mjs – die eine Originaldatei in .Basis/.
// Während eines Updates liegt dort kurzzeitig die neue Fassung. Mehr als eine
// .js wäre nicht eindeutig, deshalb bricht jeder Aufruf mit einer Meldung ab
// (siehe docs/update-upstream.md).
import fs from 'node:fs';
import path from 'node:path';

const BASIS = path.join(import.meta.dirname, '..', '.Basis');

export function basisFile() {
    const files = fs.existsSync(BASIS) ? fs.readdirSync(BASIS).filter((f) => f.endsWith('.js')) : [];
    if (files.length !== 1) {
        console.error(`Genau eine .js-Datei in .Basis erwartet, gefunden: ${files.join(', ') || 'keine'}`);
        process.exit(1);
    }
    return path.join(BASIS, files[0]);
}
