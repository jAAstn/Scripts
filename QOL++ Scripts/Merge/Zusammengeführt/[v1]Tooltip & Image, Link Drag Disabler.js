// ==UserScript==
// @name         Tooltip & Image/Link Drag Disabler
// @match        *://*/*
// @description  Entfernt Tooltips und verhindert das Ziehen von Bildern sowie deren umschließenden Links
// @version      1
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @run-at       document-start
// @icon         https://i.imgur.com/5ryZzIX.png
// @noframes
// ==/UserScript==

(function() {
	'use strict';

	const host = location.hostname;
	let menuCommandId = null;

	// --- 1. MENÜ-LOGIK & SPEICHER-FUNKTION ---
	function toggleExclusion() {
		let userExcluded = GM_getValue("excluded_sites", []) || [];
		const isExcluded = userExcluded.includes(host);

		if (isExcluded) {
			// Wenn auf der Liste -> Entfernen
			userExcluded = userExcluded.filter(site => site !== host);
		} else {
			// Wenn NICHT auf der Liste -> Hinzufügen
			userExcluded.push(host);
		}

		// 1. Neuen Stand speichern
		GM_setValue("excluded_sites", userExcluded);

		// 2. Menü intern sofort aktualisieren
		updateMenu();

		// 3. Ausreichende Verzögerung (500ms), um den Speicher-Bug (Race Condition) zu verhindern
		setTimeout(() => {
			location.reload();
		}, 500);
	}
	function updateMenu() {
		if (menuCommandId !== null) {
			GM_unregisterMenuCommand(menuCommandId);
		}

		const userExcluded = GM_getValue("excluded_sites", []) || [];
		const isExcluded = userExcluded.includes(host);

		if (isExcluded) {
			menuCommandId = GM_registerMenuCommand("✅ Remove site from exclusions", toggleExclusion);
		} else {
			menuCommandId = GM_registerMenuCommand("🚫 Exclude this site", toggleExclusion);
		}
	}
	updateMenu();

	// --- 2. HAUPTSCRIPT ABBRUCHBEDINGUNG ---
	const currentUserExcluded = GM_getValue("excluded_sites", []) || [];
	if (currentUserExcluded.includes(host)) {
		return;
	}

	// --- 3. TOOLTIP & DRAG SCHUTZ --- Version 1
	/*{

	//     document.addEventListener('mouseover', function(e) {
	//         const target = e.target;

	//         const titleElement = target.closest?.('[title]');
	//         if (titleElement && titleElement.title !== '') {
	//             titleElement._originalTitle = titleElement.title;
	//             titleElement.title = '';
	//         }

	//         if (target.tagName === 'IMG') {
	//             target.style.webkitUserDrag = 'none';
	//             const parentLink = target.closest('a');
	//             if (parentLink) {
	//                 parentLink.style.webkitUserDrag = 'none';
	//             }
	//         }
	//     }, true);
	//     document.addEventListener('mouseout', function(e) {
	//         const target = e.target;

	//         const titleElement = target.closest?.('[title]');
	//         if (titleElement && titleElement._originalTitle !== undefined) {
	//             titleElement.title = titleElement._originalTitle;
	//         }

	//         if (target.tagName === 'IMG') {
	//             target.style.webkitUserDrag = '';
	//             const parentLink = target.closest('a');
	//             if (parentLink) {
	//                 parentLink.style.webkitUserDrag = '';
	//             }
	//         }
	//     }, true);
	}*/

	// --- 3.5. TOOLTIP & DRAG SCHUTZ --- Version 2
	document.addEventListener('mouseover', function(e) {
		const target = e.target;

		const titleElement = e.target.closest('[title]');
		if (titleElement) {
			titleElement.dataset.originalTitle = titleElement.getAttribute('title');
			titleElement.setAttribute('title', '');
		}

		if (target.tagName === 'IMG') {
			target.style.webkitUserDrag = 'none';
			const parentLink = target.closest('a');
			if (parentLink) {
				parentLink.style.webkitUserDrag = 'none';
			}
		}
	}, true);
	document.addEventListener('mouseout', function(e) {
		const target = e.target;

		const titleElement = e.target.closest('[title]');
		if (titleElement && titleElement.dataset.originalTitle) {
			titleElement.setAttribute('title', titleElement.dataset.originalTitle);
		}

		if (target.tagName === 'IMG') {
			target.style.webkitUserDrag = '';
			const parentLink = target.closest('a');
			if (parentLink) {
				parentLink.style.webkitUserDrag = '';
			}
		}
	}, true);
})();