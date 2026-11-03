/**
 * Smoke test: loads the built userscript into jsdom with stubbed `GM_*`
 * helpers and checks that the panel, its controls, and the Turbo frame guard
 * behave like the original single-file build.
 *
 * Run after `node tools/build.mjs`.
 */
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';

const ROOT = path.resolve(import.meta.dirname, '..');
const BUNDLE = path.join(ROOT, 'dist', 'SimpCity Media Assistant & Downloader.user.js');
const code = fs.readFileSync(BUNDLE, 'utf8');

const threadMarkup = `<!doctype html>
<html><head><title>Thread</title></head><body>
<article class="message--post" data-content="post-1">
  <div class="message-body">
    <img class="bbImage" src="https://simp1.cuckcapital.cr/images/one.jpg" width="800" height="600">
    <img class="bbImage" src="https://simp1.cuckcapital.cr/images/two.jpg" width="640" height="480">
    <video src="https://simp1.cuckcapital.cr/media/clip.mp4" poster="https://simp1.cuckcapital.cr/images/two.jpg"></video>
  </div>
</article>
<div class="pageNav pageNav-main"><ul>
  <li class="pageNav-page pageNav-page--current"><a href="/threads/test-thread.12345/page-1">1</a></li>
  <li class="pageNav-page"><a href="/threads/test-thread.12345/page-2">2</a></li>
</ul></div>
</body></html>`;

function createEnvironment(url) {
	const dom = new JSDOM(threadMarkup, { url, pretendToBeVisual: true, runScripts: 'outside-only' });
	const { window } = dom;
	const storage = new Map();
	const menuCommands = [];
	window.GM_getValue = (key, fallback) => (storage.has(key) ? storage.get(key) : fallback);
	window.GM_setValue = (key, value) => { storage.set(key, value); };
	window.GM_deleteValue = key => { storage.delete(key); };
	window.GM_listValues = () => [...storage.keys()];
	window.GM_addValueChangeListener = () => 1;
	window.GM_registerMenuCommand = (label, handler) => { menuCommands.push({ label, handler }); return menuCommands.length; };
	window.GM_xmlhttpRequest = () => { throw new Error('network access is not expected in the smoke test'); };
	window.GM_download = () => {};
	window.GM_openInTab = () => {};
	window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
	// jsdom ships media stubs that print "not implemented" noise; replace them.
	window.HTMLMediaElement.prototype.play = function play() { return Promise.resolve(); };
	window.HTMLMediaElement.prototype.pause = function pause() {};
	window.HTMLMediaElement.prototype.load = function load() {};
	return { dom, window, storage, menuCommands };
}

function run(window, label) {
	const errors = [];
	window.addEventListener('error', event => errors.push(event.error ?? event.message));
	try {
		window.eval(code);
	} catch (error) {
		errors.push(error);
	}
	if (errors.length) {
		console.error(`[${label}] uncaught error while evaluating the bundle:`);
		for (const error of errors) console.error(error);
		process.exitCode = 1;
	}
	return errors;
}

/* ------------------------------------------------------------ thread page */

{
	const { window, menuCommands } = createEnvironment('https://simpcity.cr/threads/test-thread.12345/');
	const errors = run(window, 'thread');
	const { document } = window;

	const panel = document.getElementById('sc-controls');
	assert.ok(panel, 'the control panel should be mounted on a thread page');
	assert.equal(panel.style.display, 'block', 'the panel should be visible on a thread page');

	const labels = [...panel.querySelectorAll('.sc-btn')].map(button => button.textContent.trim());
	for (const expected of ['Gallery View', 'Download Menu', 'Expanded All Images', 'Hide All Images', 'More Controls', 'Scroll To Top', 'Scroll To Bottom', 'Most Recent Post']) {
		assert.ok(labels.some(label => label.includes(expected)), `panel button "${expected}" should exist, saw: ${labels.join(', ')}`);
	}

	assert.ok(document.querySelector('#sc-script-info-overlay'), 'the Script Info overlay should exist');
	assert.ok(document.querySelector('#sc-script-changelog-overlay'), 'the changelog page should exist');
	assert.ok(document.querySelector('#sc-script-code-overlay'), 'the source viewer should exist');
	assert.ok(document.querySelector('#sc-zoom-overlay'), 'the gallery overlay should exist');
	assert.ok(document.querySelector('#sc-download-fullscreen'), 'the download library should exist');
	assert.equal(menuCommands.length, 1, 'the reset menu command should be registered exactly once');

	// Nested Script Info entry points add one Gallery View button per post.
	assert.ok(document.querySelectorAll('.sc-post-gallery-actions button, .sc-post-gallery-actions .sc-btn').length >= 1, 'each post should get a Gallery View entry point');

	assert.deepEqual(errors, [], 'no uncaught errors expected');
	console.log('thread page: panel, overlays, menu command and post buttons OK');
}

/* ------------------------------------------------------------- turbo frame */

{
	const { window } = createEnvironment('https://turbo.cr/v/abc123');
	run(window, 'turbo');
	assert.equal(window.document.getElementById('sc-controls'), null, 'the SimpCity panel must not mount inside a Turbo frame');
	assert.ok(window.document.querySelector('style') === null, 'SimpCity styles must not be injected into a Turbo frame');
	console.log('turbo frame: SimpCity UI correctly skipped');
}

/* ------------------------------------------------------------ non-thread page */

{
	const { window } = createEnvironment('https://simpcity.cr/');
	run(window, 'home');
	const panel = window.document.getElementById('sc-controls');
	assert.ok(panel, 'the panel element exists');
	assert.equal(panel.style.display, 'none', 'the panel stays hidden outside thread pages');
	console.log('home page: panel hidden OK');
}

if (process.exitCode) {
	console.error('smoke test failed');
} else {
	console.log('\nsmoke test passed');
}
