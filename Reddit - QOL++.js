// ==UserScript==
// @name         Reddit - QOL++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2.1
// @description  Entfernt Reddit-Posts mit bestimmten Endungen/Domains + Setzt das 'redesign_optout' Cookie für Reddit, falls es noch nicht existiert, Linksklick block, "?tl=de" aus URL entfernen, Auto RES images öffnen
// @include      *://*.reddit.com*
// @icon         https://www.redditstatic.com/desktop2x/img/favicon/android-icon-144x144.png
// @tag          Eigene Scripts
// @grant        none
// @run-at       document-start
// ==/UserScript==

(function () {
	'use strict';

	/* ---------------- Konfiguration ---------------- */

	const COOKIE_NAME = 'redesign_optout';
	const COOKIE_VALUE = 'true';
	const COOKIE_DOMAIN = '.reddit.com';
	const COOKIE_DAYS = 365;

	const FORBIDDEN_PATTERNS = ['.mp4', '.gif', '.gifv', '.webm', 'redgifs.com'];

	/* ---------------- Helfer ---------------- */

	const getCookie = (name) => {
		const parts = `; ${document.cookie}`.split(`; ${name}=`);
		return parts.length === 2 ? parts.pop().split(';').shift() : null;
	};

	const isForbidden = (url, domain) => {
		const lowerUrl = (url || '').toLowerCase();
		const lowerDomain = (domain || '').toLowerCase();
		return FORBIDDEN_PATTERNS.some((pattern) =>
									   lowerUrl.includes(pattern) || lowerDomain.includes(pattern)
									  );
	};

	const checkAndRemovePost = (post) => {
		const dataUrl = post.getAttribute('data-url');
		const dataDomain = post.getAttribute('data-domain');
		if (!isForbidden(dataUrl, dataDomain)) return;
		console.log('Entferne Post:', dataUrl || dataDomain);
		post.remove();
	};

	/* ---------------- Schritt 1: Linksklick auf Bilder sperren ---------------- */

	document.addEventListener('click', (event) => {
		if (event.target.tagName === 'IMG') event.preventDefault();
	});

	/* ---------------- Schritt 2: Opt-Out-Cookie + "?tl=de" aus URL ---------------- */

	const cookieMissing = getCookie(COOKIE_NAME) !== COOKIE_VALUE;

	if (cookieMissing) {
		const expires = new Date(Date.now() + COOKIE_DAYS * 24 * 60 * 60 * 1000).toUTCString();
		document.cookie = `${COOKIE_NAME}=${COOKIE_VALUE}; expires=${expires}; domain=${COOKIE_DOMAIN}; path=/; secure`;
	}

	const url = new URL(window.location.href);
	let urlChanged = false;

	if (url.searchParams.has('tl')) {
		url.searchParams.delete('tl');
		urlChanged = url.toString() !== window.location.href;
	}

	if (urlChanged) {
		window.location.replace(url.toString());
		return;
	}

	if (cookieMissing) {
		window.location.reload();
		return;
	}

	/* ---------------- Schritt 3: Content-Filter ---------------- */

	const initFilter = () => {
		const siteTable = document.getElementById('siteTable');

		if (!siteTable) {
			setTimeout(initFilter, 500);
			return;
		}

		document.querySelectorAll('#siteTable .thing').forEach(checkAndRemovePost);

		const observer = new MutationObserver((mutations) => {
			for (const mutation of mutations) {
				for (const node of mutation.addedNodes) {
					if (node.nodeType !== Node.ELEMENT_NODE) continue;
					if (node.classList && node.classList.contains('thing')) checkAndRemovePost(node);
					if (node.querySelectorAll) node.querySelectorAll('.thing').forEach(checkAndRemovePost);
				}
			}
		});

		observer.observe(siteTable, { childList: true, subtree: true });
	};

	/* ---------------- Schritt 4: RES-Bilder aufklappen ---------------- */

	let resTries = 0;
	const expandResImages = () => {
		const toggle = document.querySelector('.res-show-images > a');
		if (toggle) {
			toggle.click();
			return;
		}
		if (resTries++ < 20) setTimeout(expandResImages, 500);
	};

	/* ---------------- Start ---------------- */

	const start = () => {
		initFilter();
		expandResImages();
	};

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', start);
	} else {
		start();
	}
})();