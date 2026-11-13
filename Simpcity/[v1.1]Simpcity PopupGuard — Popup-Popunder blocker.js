// ==UserScript==
// @name         Simpcity PopupGuard — Popup/Popunder blocker
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1.1
// @description  Locks window.open to an allowlist and removes ClickAdu popunder loaders, promo bars, ad slots and ad nav links site-wide.
// @match        *://simpcity.cr/*
// @match        *://*.simpcity.cr/*
// @match        *://simpcity.su/*
// @match        *://*.simpcity.su/*
// @icon         https://i.imgur.com/dwQoMTK.png
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
	'use strict';

	const DEBUG = false;

	// window.open is only allowed for same-origin URLs and these hosts
	// (the site's own "Upload videos" popup uses turbo.cr).
	const OPEN_ALLOW = [
		// /(^|\.)turbo\.cr$/,
		// /(^|\.)saint\d*\.cr$/,
	];

	// Scripts, iframes and links from these hosts are removed.
	const BLOCK_HOSTS = [
		/(^|\.)clickadu\.(net|com)$/,   // popunder (on.js) + banners (bn.js)
		/(^|\.)culinar9sync\.com$/,     // redirector behind promo bar + nav ads
		/(^|\.)theporndude\.com$/,      // nav ad link
		/(^|\.)camsoda\.com$/,
		/(^|\.)northstar\.cr$/,         // tracking script
		/(^|\.)turbostats\.xyz$/,       // tracking (currently commented out on page)
		/(^|\.)turbo\.cr$/,
		/(^|\.)saint\d*\.cr$/,
	];

	// Script-only blocks (links to these hosts are left alone).
	// goonbox.cr is also the image host, so only its plugin.js is optional here.
	const SCRIPT_ONLY_BLOCK = [
		// /(^|\.)goonbox\.cr$/,
	];

	// Fingerprints for inline ad scripts.
	const INLINE_SIGS = [
		'AGFzbQEAAAAB',   // base64 WASM header used by the ClickAdu loader
		'clickadu',
		'culinar9sync',   // promo bar click handler
	];

	// ---------- helpers ----------
	const log = (...a) => DEBUG && console.info('%c[PopupGuard]', 'color:#e67e22;font-weight:bold', ...a);
	const stats = (window.__popupGuard = { blocked: [] });
	const note = (kind, what) => {
		stats.blocked.push({ kind, what: String(what).slice(0, 200), t: Date.now() });
		log('blocked', kind, what);
	};
	const hostOf = (u) => {
		try { return new URL(String(u), location.href).hostname.toLowerCase(); } catch { return ''; }
	};
	const isBlocked = (u) => !!u && BLOCK_HOSTS.some((r) => r.test(hostOf(u)));
	const isBlockedScript = (u) => isBlocked(u) || (!!u && SCRIPT_ONLY_BLOCK.some((r) => r.test(hostOf(u))));
	const isAllowedOpen = (h) => h === location.hostname || OPEN_ALLOW.some((r) => r.test(h));

	// ---------- empty embed containers ----------
	// Every embed sits in a .generic2wide-iframe-div wrapper. When the inner
	// iframe is blocked, the wrapper stays behind as an empty box. Remove it
	// once it has nothing left to show (short delay: a legit embed may still
	// be filled in right after the wrapper is inserted).
	const WRAP_SELECTOR = '.generic2wide-iframe-div';
	const wrapperHasContent = (w) =>
	w.querySelector('iframe[src], img, video, audio, object, embed') !== null ||
		  (w.textContent || '').trim() !== '';

	let sweepTimer;
	function sweepEmptyWrappers() {
		sweepTimer = undefined;
		for (const w of document.querySelectorAll(WRAP_SELECTOR)) {
			if (!wrapperHasContent(w)) { note('empty embed wrapper', w.className || 'generic2wide-iframe-div'); w.remove(); }
		}
	}
	const queueSweep = () => { if (!sweepTimer) sweepTimer = setTimeout(sweepEmptyWrappers, 150); };

	// ---------- 1. window.open allowlist ----------
	const nativeOpen = window.open;
	const fakeWin = () => {
		const w = {
			closed: true, opener: null,
			focus() {}, blur() {}, close() {}, postMessage() {},
			resizeBy() {}, resizeTo() {}, moveBy() {}, moveTo() {},
			location: { href: 'about:blank', assign() {}, replace() {} },
			document: document.implementation.createHTMLDocument(''),
		};
		w.window = w; w.self = w;
		return w;
	};
	function guardedOpen(url, ...rest) {
		// Empty / about:blank opens are a classic popunder trick: always blocked.
		if (url && isAllowedOpen(hostOf(url))) return nativeOpen.call(window, url, ...rest);
		note('window.open', url || '(empty)');
		return fakeWin();
	}
	const lockOpen = (win) => {
		try { Object.defineProperty(win, 'open', { value: guardedOpen, writable: false, configurable: false }); } catch {}
	};
	lockOpen(window);

	// Stop scripts from grabbing a clean window.open from a fresh iframe.
	const cwDesc = Object.getOwnPropertyDescriptor(HTMLIFrameElement.prototype, 'contentWindow');
	Object.defineProperty(HTMLIFrameElement.prototype, 'contentWindow', {
		configurable: true,
		enumerable: cwDesc.enumerable,
		get() {
			const w = cwDesc.get.call(this);
			if (w) { try { if (w.open !== guardedOpen) lockOpen(w); } catch {} } // cross-origin: ignored
			return w;
		},
	});

	// ---------- 2. dynamic script / iframe injection ----------
	const srcDesc = Object.getOwnPropertyDescriptor(HTMLScriptElement.prototype, 'src');
	Object.defineProperty(HTMLScriptElement.prototype, 'src', {
		configurable: true,
		enumerable: srcDesc.enumerable,
		get() { return srcDesc.get.call(this); },
		set(v) {
			if (isBlockedScript(v)) { this.type = 'javascript/blocked'; note('script.src', v); return; }
			srcDesc.set.call(this, v);
		},
	});

	const nativeSetAttr = Element.prototype.setAttribute;
	Element.prototype.setAttribute = function (name, value) {
		if (/^src$/i.test(name)) {
			if (this instanceof HTMLScriptElement && isBlockedScript(value)) {
				this.type = 'javascript/blocked'; note('script[src]', value); return;
			}
			if (this instanceof HTMLIFrameElement && isBlocked(value)) { note('iframe[src]', value); queueSweep(); return; }
		}
		return nativeSetAttr.call(this, name, value);
	};

	const badNode = (n) =>
	n && n.nodeType === 1 &&
		  ((n.tagName === 'SCRIPT' && (n.type === 'javascript/blocked' || isBlockedScript(n.getAttribute('src')))) ||
		   (n.tagName === 'IFRAME' && isBlocked(n.getAttribute('src'))));

	for (const m of ['appendChild', 'insertBefore', 'replaceChild']) {
		const orig = Node.prototype[m];
		Node.prototype[m] = function (node, ...rest) {
			if (badNode(node)) { note('insert:' + m, node.getAttribute('src') || node.tagName); queueSweep(); return node; }
			return orig.call(this, node, ...rest);
		};
	}

	// ---------- 3. synthetic clicks (popunder fallback) ----------
	const suspiciousAnchor = (a) => {
		if (!(a instanceof HTMLAnchorElement) || !a.href) return false;
		if (isBlocked(a.href)) return true;
		const h = hostOf(a.href);
		return !isAllowedOpen(h) && a.target === '_blank' && !a.isConnected;
	};

	const nativeClick = HTMLElement.prototype.click;
	HTMLElement.prototype.click = function () {
		if (suspiciousAnchor(this)) { note('a.click()', this.href); return; }
		return nativeClick.call(this);
	};

	const nativeDispatch = EventTarget.prototype.dispatchEvent;
	EventTarget.prototype.dispatchEvent = function (ev) {
		if (ev && ev.type === 'click' && suspiciousAnchor(this)) { note('dispatch click', this.href); return false; }
		return nativeDispatch.call(this, ev);
	};

	// Real clicks on ad links that slipped through.
	window.addEventListener('click', (e) => {
		const a = e.target instanceof Element && e.target.closest('a[href]');
		if (a && isBlocked(a.href)) {
			e.preventDefault(); e.stopImmediatePropagation(); note('click', a.href);
		}
	}, true);

	// ---------- 4. DOM scrubbing (parser-inserted scripts + ad elements) ----------
	const AD_SELECTOR = '.prm-wrapper, [data-cl-spot]';
	const SCAN_SELECTOR = 'script, iframe, a[href], ' + AD_SELECTOR;

	function scrub(n) {
		if (n.nodeType !== 1 || !n.isConnected) return;

		if (n.tagName === 'SCRIPT') {
			const src = n.getAttribute('src');
			const inlineHit = !src && INLINE_SIGS.some((s) => (n.textContent || '').includes(s));
			if (isBlockedScript(src) || inlineHit) {
				n.type = 'javascript/blocked';
				n.remove();
				note('script', src || 'inline ad loader');
			}
			return;
		}
		if (n.tagName === 'IFRAME' && isBlocked(n.getAttribute('src'))) {
			note('iframe', n.getAttribute('src')); n.remove(); queueSweep(); return;
		}
		if (n.matches(AD_SELECTOR)) {
			note('ad element', n.className || 'data-cl-spot'); n.remove(); return;
		}
		if (n.tagName === 'A' && isBlocked(n.getAttribute('href'))) {
			const href = n.getAttribute('href');
			const navItem = n.closest('.p-nav-list > li, .p-sectionLinks-list > li');
			if (navItem) navItem.remove();
			else { n.removeAttribute('href'); n.removeAttribute('target'); }
			note('ad link', href);
		}
	}

	function scrubTree(n) {
		if (n.nodeType !== 1) return;
		scrub(n);
		if (n.isConnected && n.querySelectorAll) n.querySelectorAll(SCAN_SELECTOR).forEach(scrub);
		if (n.matches?.(WRAP_SELECTOR) || n.querySelector?.(WRAP_SELECTOR)) queueSweep();
	}

	new MutationObserver((muts) => {
		for (const m of muts) for (const n of m.addedNodes) scrubTree(n);
	}).observe(document.documentElement || document, { childList: true, subtree: true });

	// ---------- 5. CSS backstop ----------
	const style = document.createElement('style');
	style.textContent = `
	.generic2wide-iframe-div,
    .prm-wrapper, [data-cl-spot],
    .p-nav-list li:has(.nav-bonga, .nav-dfake, .nav-faze, .nav-tpd),
    a[href*="culinar9sync"], a[href*="theporndude"], a[href*="clickadu"]
    { display: none !important; }
  `;
	(document.head || document.documentElement).appendChild(style);

	document.addEventListener('DOMContentLoaded', () => {
		document.querySelectorAll(SCAN_SELECTOR).forEach(scrub);
		sweepEmptyWrappers();
		log(`ready — ${stats.blocked.length} item(s) blocked so far. Inspect window.__popupGuard for details.`);
	});
})();