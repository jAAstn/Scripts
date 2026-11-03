// ==UserScript==
// @name         Gofile Doublelist
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1
// @description  Zeigt die Dateiliste auf gofile.io/d/* in zwei Spalten (Reihenfolge: links, rechts, links, rechts ...)
// @match        https://gofile.io/d/*
// @run-at       document-idle
// @grant        GM_addStyle
// @tag          Eigene Scripts
// @icon         https://gofile.io/assets/img/favicon32.png
// ==/UserScript==

(function () {
	'use strict';

	const MARK = 'gf-doublelist';
	const MIN_WIDTH = 1000; // darunter bleibt die normale Einzelliste

	GM_addStyle(`
        @media (min-width: ${MIN_WIDTH}px) {
            .${MARK} {
                display: grid !important;
                grid-auto-flow: row !important;
                grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
                column-gap: 0 !important;
            }
            .${MARK} > * {
                min-width: 0 !important;
                box-sizing: border-box !important;
            }
            /* Trennlinie zwischen linker und rechter Spalte */
            .${MARK} > :nth-child(even) {
                border-left: 1px solid rgba(255, 255, 255, 0.12) !important;
            }
        }
    `);

	const isDownloadBtn = (el) => el.textContent.trim() === 'Download';

	const hasDownload = (el) =>
	el.querySelectorAll &&
		  [...el.querySelectorAll('button, a')].some(isDownloadBtn);

	// Findet den Container, dessen Kinder die einzelnen Datei-Zeilen sind
	function findListContainer() {
		const btns = [...document.querySelectorAll('button, a')].filter(isDownloadBtn);
		const candidates = new Map();

		for (const btn of btns) {
			let el = btn;
			while (el.parentElement && el.parentElement !== document.body) {
				const parent = el.parentElement;
				const rows = [...parent.children].filter(hasDownload);
				if (rows.length >= 2) {
					candidates.set(parent, rows.length);
					break;
				}
				el = parent;
			}
		}

		let best = null;
		let bestCount = 0;
		for (const [parent, count] of candidates) {
			if (count > bestCount) {
				best = parent;
				bestCount = count;
			}
		}
		return best;
	}

	let scheduled = false;

	function apply() {
		scheduled = false;

		const container = findListContainer();
		if (!container || container.classList.contains(MARK)) return;

		document.querySelectorAll('.' + MARK).forEach((el) => el.classList.remove(MARK));
		container.classList.add(MARK);
	}

	function schedule() {
		if (scheduled) return;
		scheduled = true;
		requestAnimationFrame(apply);
	}

	// SPA: auf DOM-Änderungen reagieren (Seitenwechsel, Sortierung, Filter, ...)
	new MutationObserver(schedule).observe(document.body, {
		childList: true,
		subtree: true,
	});

	window.addEventListener('hashchange', schedule);
	window.addEventListener('resize', schedule);
	schedule();
})();