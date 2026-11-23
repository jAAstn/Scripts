// Builds dist/Steamy34.user.js from src/ with esbuild.
//
//   node build.mjs           one bundle
//   node build.mjs --watch   rebuild on every change
//
// The userscript header is generated from src/meta.js, so the version is
// changed in exactly one place.
import * as esbuild from 'esbuild';
import fs from 'node:fs';
import { META } from './src/meta.js';

function header() {
  const lines = ['// ==UserScript=='];
  const add = (tag, value) => lines.push(`// @${tag.padEnd(12)} ${value}`);
  add('name', META.name);
  add('namespace', META.namespace);
  add('version', META.version);
  add('author', META.author);
  add('homepageURL', META.homepageURL);
  add('supportURL', META.supportURL);
  add('icon', META.icon);
  add('description', META.description);
  for (const m of META.match) add('match', m);
  for (const g of META.grant) add('grant', g);
  for (const c of META.connect) add('connect', c);
  add('run-at', META.runAt);
  if (META.noframes) lines.push('// @noframes');
  lines.push('// ==/UserScript==', '');
  return lines.join('\n');
}

const options = {
  entryPoints: ['src/main.js'],
  outfile: 'dist/Steamy34.user.js',
  bundle: true,
  format: 'iife',
  platform: 'browser',
  target: 'es2020',
  charset: 'utf8',
  banner: { js: header() },
  logLevel: 'info',
  // Keep the code readable: this is a project people learn from.
  minify: false,
  sourcemap: false,
};

fs.mkdirSync('dist', { recursive: true });

if (process.argv.includes('--watch')) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
  console.log('watching src/ …');
} else {
  await esbuild.build(options);
  const { size } = fs.statSync(options.outfile);
  console.log(`dist/Steamy34.user.js  ${(size / 1024).toFixed(0)} KB`);
}
