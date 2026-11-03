/**
 * Build: bundles src/ into a single installable userscript.
 *
 * The userscript header comes from src/meta.js so @version always matches
 * SCRIPT_VERSION. Run `node tools/build.mjs` (or `node tools/build.mjs --watch`).
 */
import fs from 'node:fs';
import path from 'node:path';
import * as esbuild from 'esbuild';
import { buildBanner } from '../src/meta.js';

const ROOT = path.resolve(import.meta.dirname, '..');
const OUT_FILE = path.join(ROOT, 'dist', 'SimpCity Media Assistant & Downloader.user.js');
const watch = process.argv.includes('--watch');

const options = {
	entryPoints: [path.join(ROOT, 'src', 'main.js')],
	outfile: OUT_FILE,
	bundle: true,
	format: 'iife',
	globalName: undefined,
	target: ['chrome100', 'firefox115', 'safari16'],
	platform: 'browser',
	charset: 'utf8',
	legalComments: 'none',
	minify: false,
	sourcemap: false,
	banner: { js: buildBanner() },
	logLevel: 'info',
	metafile: true,
};

fs.mkdirSync(path.dirname(OUT_FILE), { recursive: true });

if (watch) {
	const context = await esbuild.context(options);
	await context.watch();
	console.log('watching src/ ->', path.relative(ROOT, OUT_FILE));
} else {
	const result = await esbuild.build(options);
	const bytes = fs.statSync(OUT_FILE).size;
	console.log(`built ${path.relative(ROOT, OUT_FILE)} (${(bytes / 1024).toFixed(1)} KiB, ${Object.keys(result.metafile.inputs).length} inputs)`);
}
