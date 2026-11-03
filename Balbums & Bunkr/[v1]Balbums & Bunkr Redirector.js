// ==UserScript==
// @name         Balbums & Bunkr Redirector
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1
// @description  balbums.st: per=20/40/60 → per=100 | bunkr.* → bunkr.cr (inkl. Subdomain)
// @include      /^https?:\/\/([^\/]+\.)?balbums\.st\//
// @include      /^https?:\/\/([^\/]+\.)?bunkr\.[a-z0-9-]{2,}\//
// @exclude      /^https?:\/\/([^\/]+\.)?bunkr\.cr\//
// @run-at       document-start
// @tag          Eigene Scripts
// @grant        none
// @icon         https://i.imgur.com/CaXIHsn.png
// ==/UserScript==

(function () {
	'use strict';

	// Zielhost hier ändern, falls bunkr.cr mal nicht mehr aktuell ist
	const CANONICAL_HOST = 'bunkr.cr';

	const url = new URL(window.location.href);
	const host = url.hostname;

	// ---- bunkr.pk / bunkr.sk / bunkr.pi / cdn.bunkr.pk ... -> bunkr.cr ----
	// Matcht optional Subdomains: "cdn.bunkr.pk" -> "cdn.bunkr.cr", "bunkr.pk" -> "bunkr.cr"
	const bunkrMatch = host.match(/^(?:(.+)\.)?bunkr\.[a-z0-9-]{2,}$/i);
	if (bunkrMatch) {
		const sub = bunkrMatch[1] || '';
		const newHost = sub ? `${sub}.${CANONICAL_HOST}` : CANONICAL_HOST;
		if (newHost !== host) {          // schützt auch vor bunkr.cr-Redirect-Loop
			url.hostname = newHost;      // Pfad, Query & Hash bleiben erhalten
			window.location.replace(url.href);
		}
		return;
	}

	// ---- balbums.st: per=20 / per=40 / per=60 -> per=100 ----
	if (host === 'balbums.st' || host.endsWith('.balbums.st')) {
		const oldSearch = url.search;    // z. B. "?search=&mode=broad&per=20&sort=latest"
		const newSearch = oldSearch.replace(/([?&])per=(20|40|60)(?=&|$)/, '$1per=100');
		if (newSearch !== oldSearch) {   // nur umschreiben, wenn sich wirklich was ändert
			url.search = newSearch;
			window.location.replace(url.href);
		}
	}
})();