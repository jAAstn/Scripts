/**
 * Equivalence check: runs the legacy single-file build and the bundled build in
 * the same jsdom page, drives the same interactions, and diffs the DOM after
 * every step.
 *
 * Usage: node tools/equivalence-check.mjs [--verbose]
 */
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

const ROOT = path.resolve(import.meta.dirname, '..');
const verbose = process.argv.includes('--verbose');

const threadMarkup = `<!doctype html>
<html><head><title>Thread</title></head><body>
<article class="message--post" data-content="post-1">
  <div class="message-body">
    <img class="bbImage" src="https://simp1.cuckcapital.cr/images/one.jpg" width="800" height="600">
    <img class="bbImage" src="https://simp1.cuckcapital.cr/images/two.jpg" width="640" height="480">
    <img class="bbImage" src="https://t3.pixhost.to/thumbs/12/345678_one.jpg" width="800" height="600">
    <a href="https://goonbox.cr/img/abc123"><img class="bbImage" src="https://simp1.cuckcapital.cr/images/three.jpg"></a>
    <video src="https://simp1.cuckcapital.cr/media/clip.mp4" poster="https://simp1.cuckcapital.cr/images/two.jpg"></video>
    <iframe class="saint-iframe" src="https://www.redgifs.com/ifr/somegif123"></iframe>
    <div class="bbMediaWrapper"><a href="https://turbo.cr/v/turbovideo1">turbo link</a></div>
  </div>
</article>
<div class="pageNav pageNav-main"><ul>
  <li class="pageNav-page pageNav-page--current"><a href="/threads/test-thread.12345/page-1">1</a></li>
  <li class="pageNav-page"><a href="/threads/test-thread.12345/page-2">2</a></li>
  <li class="pageNav-page"><a href="/threads/test-thread.12345/page-3">3</a></li>
</ul></div>
</body></html>`;

function createEnvironment(file) {
	const dom = new JSDOM(threadMarkup, { url: 'https://simpcity.cr/threads/test-thread.12345/', pretendToBeVisual: true, runScripts: 'outside-only' });
	const { window } = dom;
	const storage = new Map();
	const menus = [];
	window.GM_getValue = (key, fallback) => (storage.has(key) ? storage.get(key) : fallback);
	window.GM_setValue = (key, value) => { storage.set(key, value); };
	window.GM_deleteValue = key => { storage.delete(key); };
	window.GM_listValues = () => [...storage.keys()];
	window.GM_addValueChangeListener = () => 1;
	window.GM_registerMenuCommand = label => { menus.push(label); return menus.length; };
	window.GM_xmlhttpRequest = () => {};
	window.GM_download = () => {};
	window.GM_openInTab = () => {};
	window.alert = () => {};
	window.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
	window.HTMLMediaElement.prototype.play = () => Promise.resolve();
	window.HTMLMediaElement.prototype.pause = () => {};
	window.HTMLMediaElement.prototype.load = () => {};
	// jsdom's selector engine rejects selectors longer than 2048 characters;
	// browsers do not. Treat such lookups as empty for both builds.
	const guard = proto => {
		const original = proto.querySelectorAll;
		proto.querySelectorAll = function patched(selector, ...rest) {
			try {
				return original.call(this, selector, ...rest);
			} catch (error) {
				if (/maximum allowed length/i.test(String(error && error.message))) return [];
				throw error;
			}
		};
	};
	guard(window.Document.prototype);
	guard(window.Element.prototype);
	const errors = [];
	window.addEventListener('error', event => errors.push(String(event.error ?? event.message)));
	try {
		window.eval(fs.readFileSync(path.join(ROOT, file), 'utf8'));
	} catch (error) {
		errors.push(String(error));
	}
	return { window, errors, menus };
}

const settle = window => new Promise(resolve => window.setTimeout(resolve, 30));

const findButton = (document, label) => [...document.querySelectorAll('.sc-btn')].find(el => el.textContent.trim().includes(label));
const click = (window, element) => element?.dispatchEvent(new window.MouseEvent('click', { bubbles: true, cancelable: true }));

const steps = [
	{
		name: 'boot',
		async run() {},
	},
	{
		name: 'open More Controls',
		async run(window) {
			click(window, findButton(window.document, 'More Controls'));
			await settle(window);
		},
	},
	{
		name: 'expand all images',
		async run(window) {
			click(window, findButton(window.document, 'Expanded All Images'));
			await settle(window);
		},
	},
	{
		name: 'hide all images',
		async run(window) {
			click(window, findButton(window.document, 'Hide All Images'));
			await settle(window);
		},
	},
	{
		name: 'open Script Info',
		async run(window) {
			window.document.querySelector('.sc-script-info-button')?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
			await settle(window);
		},
	},
	{
		name: 'open changelog page',
		async run(window) {
			[...window.document.querySelectorAll('.sc-script-info-page-button')].find(b => b.textContent.includes('Changelog'))?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
			await settle(window);
		},
	},
	{
		name: 'close Script Info',
		async run(window) {
			window.document.querySelector('.sc-script-info-close')?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
			await settle(window);
		},
	},
	{
		name: 'open Gallery View',
		async run(window) {
			click(window, findButton(window.document, 'Gallery View'));
			await new Promise(resolve => window.setTimeout(resolve, 80));
		},
	},
	{
		name: 'next gallery item',
		async run(window) {
			window.document.querySelector('#sc-zoom-overlay .sc-gallery-next, .sc-gallery-next')?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
			await settle(window);
		},
	},
	{
		name: 'close gallery',
		async run(window) {
			[...window.document.querySelectorAll('button, .sc-gallery-close, [role="button"]')].find(el => /close/i.test(el.textContent || '') && el.closest('#sc-zoom-overlay'))?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
			await settle(window);
		},
	},
	{
		name: 'open Download Menu',
		async run(window) {
			click(window, findButton(window.document, 'Download Menu'));
			await new Promise(resolve => window.setTimeout(resolve, 120));
		},
	},
	{
		name: 'attach download menu to panel',
		async run(window) {
			window.document.querySelector('.sc-dl-attach-panel')?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
			await settle(window);
		},
	},
	{
		name: 'back to controls',
		async run(window) {
			const back = [...window.document.querySelectorAll('.sc-dl-toolbar button')].find(b => b.textContent.includes('Back'));
			back?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
			await settle(window);
		},
	},
	{
		name: 'toggle Mobile mode',
		async run(window) {
			window.document.querySelector('.sc-header .sc-header-btn:nth-of-type(2)')?.dispatchEvent(new window.MouseEvent('click', { bubbles: true }));
			await settle(window);
		},
	},
];

const snapshot = document => {
	const elements = [...document.querySelectorAll('*')].map(el => {
		const classNames = typeof el.className === 'string' ? el.className.split(/\s+/).filter(Boolean).join('.') : '';
		return `${el.tagName.toLowerCase()}${el.id ? '#' + el.id : ''}${classNames ? '.' + classNames : ''}`;
	});
	return {
		elements,
		ids: [...document.querySelectorAll('[id]')].map(el => el.id).sort(),
		labels: [...document.querySelectorAll('.sc-btn')].map(el => el.textContent.trim()),
		text: [...document.querySelectorAll('#sc-zoom-overlay, #sc-download-fullscreen, #sc-script-info-overlay, #sc-script-changelog-overlay')].map(el => el.textContent.replace(/\s+/g, ' ').trim().slice(0, 400)),
	};
};

const legacy = createEnvironment('legacy/SimpCity Media Assistant & Downloader.v19.2.66.js');
const modular = createEnvironment('dist/SimpCity Media Assistant & Downloader.user.js');

for (const result of [legacy, modular]) {
	if (result.errors.length) {
		console.log(`${result.errors.length} error(s) while booting:`);
		for (const error of result.errors) console.log('   ', error);
	}
}

let failures = 0;
for (const step of steps) {
	await step.run(legacy.window);
	await step.run(modular.window);
	const a = snapshot(legacy.window.document);
	const b = snapshot(modular.window.document);
	const keys = Object.keys(a);
	const differing = keys.filter(key => JSON.stringify(a[key]) !== JSON.stringify(b[key]));
	if (differing.length) {
		failures++;
		console.log(`DIFFERENT after "${step.name}": ${differing.join(', ')}`);
		for (const key of differing) {
			const left = a[key];
			const right = b[key];
			if (left.length === right.length) {
				for (let i = 0; i < left.length; i++) {
					if (JSON.stringify(left[i]) !== JSON.stringify(right[i])) {
						console.log(`   ${key}[${i}]:`);
						console.log(`     legacy : ${String(left[i]).slice(0, 300)}`);
						console.log(`     modular: ${String(right[i]).slice(0, 300)}`);
						break;
					}
				}
			} else {
				console.log(`   ${key}: ${left.length} vs ${right.length} entries`);
				const missing = left.filter(item => !right.some(other => JSON.stringify(other) === JSON.stringify(item)));
				const added = right.filter(item => !left.some(other => JSON.stringify(other) === JSON.stringify(item)));
				if (missing.length) console.log('     only in legacy :', missing.slice(0, 5).map(item => String(item).slice(0, 200)));
				if (added.length) console.log('     only in modular:', added.slice(0, 5).map(item => String(item).slice(0, 200)));
			}
		}
	} else if (verbose) {
		console.log(`same after "${step.name}" (${a.elements.length} elements)`);
	}
}

const styleA = (legacy.window.document.querySelector('style')?.textContent ?? '');
const styleB = (modular.window.document.querySelector('style')?.textContent ?? '');
const styleSame = styleA === styleB;
console.log(`injected CSS: ${styleSame ? 'identical' : 'DIFFERENT'} (${styleA.length} vs ${styleB.length} chars)`);
console.log(`reset menu command: legacy=${legacy.menus.length} modular=${modular.menus.length}`);

if (failures || !styleSame || legacy.menus.length !== modular.menus.length) {
	console.error(`\nequivalence check failed (${failures} differing step(s))`);
	process.exitCode = 1;
} else {
	console.log(`\nequivalence check passed (${steps.length} steps, identical DOM after each)`);
}
