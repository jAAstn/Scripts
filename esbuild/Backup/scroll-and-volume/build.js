// Node ≥ 18, ESM
import { build, context } from 'esbuild';
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';

const HEADER       = readFileSync('userscript-header.txt', 'utf8');
const ENTRY        = 'src/main.js';
const OUT          = 'dist/scroll-and-volume.user.js';

if (!existsSync('dist')) mkdirSync('dist');

/** @type {import('esbuild').BuildOptions} */
const opts = {
    entryPoints: [ENTRY],
    bundle: true,
    format: 'iife',
    target: ['es2020'],
    charset: 'utf8',
    legalComments: 'none',
    minify: false,                 // true für release
    sourcemap: false,              // 'inline' oder 'linked' für DevTools
    logLevel: 'info',
    write: false,                  // ← DAS war's: kein Disk-Write, Bytes im Result
};

async function run({ watch }) {
    if (watch) {
        const ctx = await context(opts);
        await ctx.watch();
        const body = await ctx.rebuild().then(r => r.outputFiles[0].text);
        writeOut(body);
        console.log('[watch] watching src/ …');
    } else {
        const result = await build(opts);
        writeOut(result.outputFiles[0].text);
        console.log(`Built → ${OUT}`);
    }
}

function writeOut(body) {
    // Header + Leerzeile + IIFE-Body (Banner-Strip, dann Code)
    const stripped = body.replace(/^\s*\/\/[^\n]*$/mg, ''); // IIFE-Kommentarzeilen säubern
    writeFileSync(OUT, HEADER + '\n\n' + stripped);
}

run({ watch: process.argv.includes('--watch') }).catch(err => {
    console.error(err);
    process.exit(1);
});