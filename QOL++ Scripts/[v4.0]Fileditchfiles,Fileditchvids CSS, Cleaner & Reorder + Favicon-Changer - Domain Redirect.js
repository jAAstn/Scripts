// ==UserScript==
// @name         Fileditchfiles/Fileditchvids CSS, Cleaner & Reorder + Favicon-Changer - Domain Redirect
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      4.0
// @description  Leitet fileditchfiles/fileditchvids auf .st um, räumt das UI auf, setzt Preview vor Pathline und ersetzt das Favicon (nur fileditchfiles).
// @include      *://fileditchfiles.*/*
// @include      *://*.fileditchfiles.*/*
// @include      *://fileditchvids.*/*
// @include      *://*.fileditchvids.*/*
// @tag          Eigene Scripts
// @grant        GM_addStyle
// @run-at       document-start
// @icon         https://i.imgur.com/GVApOwt.png
// @noframes
// ==/UserScript==

(function () {
	'use strict';

	// Alle unterstützten Domain-Namen (ohne TLD) und das Ziel-TLD für den Redirect.
	const SITE_NAMES = ['fileditchfiles', 'fileditchvids'];
	const CANONICAL_TLD = 'st';

	// Favicon wird nur auf diesen Domain-Namen ersetzt.
	const FAVICON_SITES = ['fileditchfiles'];

	const FAVICON_URL = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAkFBMVEUNDBcODRh3ZesNCxYODRkMChQlIEl1Y+dwX991ZOlyYuNJP5LU2uROQ5skH0ZwYN3L0NtHPY5PRJ54Z+zS1+FrXNaKjZhCQ04TESIxKmAsJlUeGjgZFy4QDxtoWc2foq1VSKY+NX66ueNcTrUiHUC3teaztNalp7k0LGZAQUy8u+Z5eJt6eZh3dZg9PUgyMj0Ara0JAAABR0lEQVQ4y62R2ZKDIBBFbRAIZteYIVGjZs+s//930zYyEH2cnKrGgntsEKP/A10BhJMwo4GKCLKebg3IsSJQNBDce5zAaQyuiW8P9+kf64JTX6xASDOmmSWRwu7pBGLO1ECg8h3mTB+wO1EK7oKwg065OS+Ic1mhMhRYKmQ+IZaHVEaeQJhod5B8z30IgTA5NU1zSjQ7GW8AoJBlTbVPskNhTGXWWuXnJwE+34/X+nY8Xm91/SN2Si0X4knYzjabGRYOq8dIiKyw6vl2go8BhVn9ZnmUJEiO671iha0o27Y1QkRWEE4AJ3CJX1EKZKe0F4AO+XW5fHC8h/y+R9YkQIdrgffQXZRSCaHUSGDMCkprhei84L0AxDRJ5vSzevK2spHNYyikLMAspKOo+sQJEedRDNwDNnBCjOUBhB60hWcQgRdGvFT4BdrkFnPhbIbxAAAAAElFTkSuQmCC';

	// Wie lange der MutationObserver nach dem Laden noch aktiv sein darf.
	const OBSERVE_MAX_MS = 30000;

	const site = parseFileditchHost(window.location.hostname);
	if (!site) return;

	if (redirectToCanonicalHost(site)) return;

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init, { once: true });
	} else {
		init();
	}

	function parseFileditchHost(hostname) {
		const host = String(hostname || '').toLowerCase().replace(/\.$/, '');
		const labels = host.split('.');
		const nameIndex = labels.findIndex(label => SITE_NAMES.includes(label));

		if (nameIndex === -1) return null;

		// Nur Domainen wie fileditchfiles.tld oder sub.fileditchfiles.tld zulassen
		if (labels.length !== nameIndex + 2) return null;

		const tld = labels[nameIndex + 1];
		if (!/^[a-z0-9-]{2,}$/.test(tld)) return null;

		return {
			host,
			name: labels[nameIndex],
			subdomain: labels.slice(0, nameIndex).join('.')
		};
	}

	function redirectToCanonicalHost(siteInfo) {
		// Domain-Name bleibt erhalten, nur die Endung wird zu .st
		const baseHost = `${siteInfo.name}.${CANONICAL_TLD}`;
		const targetHost = siteInfo.subdomain
			? `${siteInfo.subdomain}.${baseHost}`
			: baseHost;

		if (siteInfo.host === targetHost) return false;

		const target = new URL(window.location.href);
		target.hostname = targetHost;

		if (target.href !== window.location.href) {
			window.location.replace(target.href);
			return true;
		}

		return false;
	}

	function init() {
		injectCss();
		if (FAVICON_SITES.includes(site.name)) {
			replaceFavicon(FAVICON_URL);
		}
		applyFixes();
		observeDomChanges();
		scheduleFinalPass();
	}

	// ─── CSS ──────────────────────────────────────────────────────────────

	function injectCss() {
		const css = `
			:root {
				--fdf-bg: #000;
				--fdf-surface: #17171c;

				/* Platz für Pathline + Controls reservieren.
				   Für komplett fullscreen: 0px setzen. */
				--fdf-ui-reserve: 0px;
			}

			html, body {
				margin: 0 !important;
				padding: 0 !important;
				width: 100% !important;
				max-width: none !important;
				background: var(--fdf-bg) !important;
			}

			body {
				display: block !important;
				overflow-x: hidden !important;
			}

			.wrap {
				display: block !important;
				width: 100% !important;
				max-width: none !important;
				margin: 0 !important;
				padding: 0 !important;
				border: 0 none !important;
				border-radius: 0 !important;
				background: var(--fdf-surface) !important;
			}

			.brand {
				padding: 8px 16px !important;
			}

			details.langs,
			.notif,
			.foot,
			.fdad-on.fdad-top,
			#modern_scroll,
			.sharebox {
				display: none !important;
			}

			.preview {
				width: 100% !important;
				margin: 0 !important;
				padding: 0 !important;
				background: var(--fdf-bg) !important;
			}

			.vshell {
				width: 100% !important;
				height: calc(100vh - var(--fdf-ui-reserve)) !important;
				height: clamp(320px, calc(100dvh - var(--fdf-ui-reserve)), 100dvh) !important;
				max-height: none !important;
				min-height: 320px !important;
				aspect-ratio: auto !important;
				margin: 0 auto !important;
				background: var(--fdf-bg) !important;
			}

			.preview .plyr,
			.preview .plyr__video-wrapper,
			.preview video {
				width: 100% !important;
				height: 100% !important;
				max-height: none !important;
				border-radius: 0 !important;
				overflow: hidden !important;
			}

			.preview video {
				display: block !important;
				min-height: 0 !important;
				object-fit: contain !important;
			}

			.preview img {
				display: block !important;
				margin: 0 auto !important;
				width: auto !important;
				height: auto !important;
				max-width: 100% !important;
				max-height: clamp(320px, calc(100dvh - var(--fdf-ui-reserve)), 100dvh) !important;
				object-fit: contain !important;
				border-radius: 0 !important;
			}

			.pathline,
			.controls {
				width: 100% !important;
				max-width: none !important;
				margin: 0 auto !important;
				box-sizing: border-box !important;
			}

			.pathline {
				padding: 12px 16px !important;
			}

			.controls {
				display: flex !important;
				flex-wrap: wrap !important;
				gap: 10px !important;
				padding: 0 16px 16px !important;
			}

			.btn {
				margin: 0 !important;
				border-radius: 0 !important;
			}

			.plyr__preview-thumb {
				scale: 0.7 !important;
			}
		`;

		// GM_addStyle, falls verfügbar – sonst <style>-Element.
		if (typeof GM_addStyle === 'function') {
			try {
				GM_addStyle(css);
				return;
			} catch (_) {
				/* Fallback unten */
			}
		}

		const styleEl = document.createElement('style');
		styleEl.textContent = css;
		(document.head || document.documentElement).appendChild(styleEl);
	}

	// ─── Favicon ──────────────────────────────────────────────────────────

	function replaceFavicon(url) {
		if (!url || !document.head) return;

		Array.from(document.head.querySelectorAll('link[rel]'))
		.filter(link => /icon/i.test(link.rel))
		.forEach(link => link.remove());

		const favicon = document.createElement('link');
		favicon.rel = 'icon';
		favicon.type = 'image/png';
		favicon.href = url;

		document.head.appendChild(favicon);
	}

	// ─── DOM-Fixes ────────────────────────────────────────────────────────

	function applyFixes() {
		movePreviewBeforePathline();
		removeUnwantedElements();
	}

	function movePreviewBeforePathline() {
		const wrap = document.querySelector('.wrap');
		if (!wrap) return;

		// Bewusst OHNE document.querySelector-Fallback: nur direkte Kinder
		// von .wrap sind ein sinnvoller Kandidat.
		const preview = safeQuery(wrap, ':scope > .preview');
		const pathline = safeQuery(wrap, ':scope > .pathline');

		if (!preview || !pathline || preview === pathline) return;
		if (preview.parentNode !== wrap || pathline.parentNode !== wrap) return;

		const children = Array.from(wrap.children);
		const previewIndex = children.indexOf(preview);
		const pathlineIndex = children.indexOf(pathline);

		if (previewIndex === -1 || pathlineIndex === -1) return;

		// Nur schieben, wenn nötig.
		if (previewIndex > pathlineIndex) {
			wrap.insertBefore(preview, pathline);
		}
	}

	function removeUnwantedElements() {
		const selectors = [
			'.sharebox',
			'#share-button',
			'.share-button',
			'details.langs',
			'.foot',
			'.notif',
			'.fdad-on.fdad-top',
			'#modern_scroll',

			// Exakte Attributwerte statt Substring-Matching (verhindert
			// Fehltreffer wie data-action="unreport" o.ä.).
			'[data-action="share" i]',
			'[data-action="report" i]',
			'[data-action="report-file" i]',
			'[data-target="share" i]',
			'[data-target="report" i]'
		];

		for (const selector of selectors) {
			safeRemove(selector);
		}

		removeReportLinksByHref();
		removeButtonsByText();
	}

	// href-Matching separat und nur auf klare Report-Pfade –
	// NICHT auf "share", weil das in Dateipfaden vorkommen kann.
	function removeReportLinksByHref() {
		const links = document.querySelectorAll('a[href]');

		links.forEach(el => {
			let href;
			try {
				href = new URL(el.href, window.location.href).pathname.toLowerCase();
			} catch (_) {
				href = (el.getAttribute('href') || '').toLowerCase();
			}

			// Nur Endungen, die eindeutig Report sind.
			if (/(^|\/)report(\.php)?$/.test(href) || /(^|\/)report\//.test(href)) {
				el.remove();
			}
		});
	}

	function removeButtonsByText() {
		const candidates = document.querySelectorAll([
			'.controls a',
			'.controls button',
			'.pathline a',
			'.pathline button',
			'.wrap a.btn',
			'.wrap button.btn'
		].join(', '));

		const removePattern = /^\s*(share|report|melden|teilen)\s*$/i;
		const keepPattern = /download|downloaden|speichern|save|copy|kopieren|open|öffnen/i;
		const exactClassPattern = /^(share|report|share-button|report-button)$/;

		candidates.forEach(el => {
			const text = (el.textContent || '').trim();
			const aria = (el.getAttribute('aria-label') || '').trim();
			const cls = (el.getAttribute('class') || '').toLowerCase();

			// Klassen nur exakt vergleichen – kein Substring-Matching.
			const classMatches = cls
			.split(/\s+/)
			.some(c => exactClassPattern.test(c));

			const looksLikeShareOrReport =
				  removePattern.test(text) ||
				  removePattern.test(aria) ||
				  classMatches;

			if (looksLikeShareOrReport && !keepPattern.test(text)) {
				el.remove();
			}
		});
	}

	// ─── Observer ─────────────────────────────────────────────────────────

	function observeDomChanges() {
		const root = document.body || document.documentElement;
		if (!root) return;

		let scheduled = false;
		const started = Date.now();

		// NUR childList/subtree – attributes würde bei einem Video-Player
		// ständig feuern (CPU-Last). Späte Änderungen fängt der Final-Pass ab.
		const observer = new MutationObserver(() => {
			if (Date.now() - started > OBSERVE_MAX_MS) {
				observer.disconnect();
				return;
			}

			if (scheduled) return;
			scheduled = true;

			requestAnimationFrame(() => {
				scheduled = false;
				observer.disconnect();

				try {
					applyFixes();
				} finally {
					if (Date.now() - started <= OBSERVE_MAX_MS) {
						observer.observe(root, { childList: true, subtree: true });
					}
				}
			});
		});

		observer.observe(root, { childList: true, subtree: true });
	}

	// Ein letzter Durchlauf, nachdem die Seite fertig gerendert ist.
	function scheduleFinalPass() {
		window.addEventListener('load', () => {
			setTimeout(() => {
				applyFixes();
				// Und noch einer, falls Nachladen träge war.
				setTimeout(applyFixes, 1500);
			}, 300);
		}, { once: true });
	}

	// ─── Helfer ───────────────────────────────────────────────────────────

	function safeQuery(root, selector) {
		try {
			return root.querySelector(selector);
		} catch (_) {
			return null;
		}
	}

	function safeRemove(selector) {
		try {
			document.querySelectorAll(selector).forEach(el => el.remove());
		} catch (_) {}
	}
})();