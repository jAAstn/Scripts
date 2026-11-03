// ==UserScript==
// @name         filester Redirect
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1.0
// @description  filester Redirect
// @include      *://filester.*/*
// @run-at       document-start
// @tag          Eigene Scripts
// @grant        none
// @icon         https://i.imgur.com/UHBpiNq.png
// ==/UserScript==

(() => {
	'use strict';
	if (!location.href.includes("filester.")) return;
	/** Change this single line if the canonical domain ever changes. */
	const CANONICAL_HOST = 'filester.me';

	/* 1. quick exit if we are already on the right host */
	if (location.hostname === CANONICAL_HOST) return;

	/* 2. basic pattern:  (optional subDomain.)  (bunkr|bunker)  . anyTLD */
	const pattern = /^(?<sub>.*\.)?filester\.[a-z0-9-]{2,}$/i;

	const current = location.hostname;

	if (!pattern.test(current)) return;          // nothing to do

	/* 3. keep sub-domain (if any) in front of canonical host */
	const { groups: { sub = '' } = {} } = current.match(pattern) ?? {};
	const newHost = `${sub}${CANONICAL_HOST}`.replace(/^\./, ''); // strip leading dot if no sub

	/* 4. build final URL, preserving everything else */
	const target = new URL(location.href);
	target.hostname = newHost;

	/* 5. guard against loops – only redirect once per tab */
	if (target.hostname !== location.hostname) {
		/* replace() avoids an extra history entry */
		location.replace(target.href);
	}
})();

(function () {
	'use strict';

	function tryLoad() {
		if (typeof window.loadVideo === 'function') {
			window.loadVideo();
			return true;
		}
		return false;
	}

	// Sofortversuch
	if (!tryLoad()) {
		// Falls noch nicht bereit: pollen bis loadVideo verfügbar ist
		const interval = setInterval(() => {
			if (tryLoad()) clearInterval(interval);
		}, 100);

		// Sicherheits-Timeout nach 10 Sekunden
		setTimeout(() => clearInterval(interval), 10000);
	}
})();