// ==UserScript==
// @name         Steam Workshop Subscribe Button Injector & Steam Wallpaper Deblur
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1
// @description  Enhances Steam Workshop browsing by adding subscribe buttons to items lacking them.
// @match        *://steamcommunity.com/*
// @match        *://steamcommunity.com/id/*/myworkshopfiles/*
// @match        *://steamcommunity.com/profiles/*/myworkshopfiles/*
// @match        *://steamcommunity.com/*/home*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=steamcommunity.com
// @tag          Eigene Scripts
// @grant        none
// @run-at       document-end
// @noframes
// ==/UserScript==

(function () {
	'use strict';

	// Debounce-Timer für MutationObserver
	let debounceTimer = null;
	let isProcessing = false;

	// Funktion zum Prüfen, ob ein Item bereits verarbeitet wurde
	function isItemProcessed(item) {
		return item.hasAttribute('data-subscribe-processed');
	}

	// Funktion zum Markieren eines Items als verarbeitet
	function markItemProcessed(item) {
		item.setAttribute('data-subscribe-processed', 'true');
	}

	// Optimierte Funktion zum Injizieren der Subscribe-Buttons
	function injectSubscribeButtons() {
		// Nur unverarbeitete Items auswählen - spart DOM-Durchläufe
		const items = document.querySelectorAll('.ugc:not([data-subscribe-processed])');

		items.forEach(item => {
			const itemID = item.dataset.publishedfileid;
			const appID = item.dataset.appid;

			if (itemID && appID) {
				// Prüfen ob Button bereits existiert (zusätzliche Sicherheit)
				if (!item.querySelector(`#SubscribeItemBtn${itemID}`)) {
					const controlsHTML = `
                        <div class="workshopItemSubscriptionControls aspectratio_square" style="position: relative; top: -35px;">
                            <span class="action_wait" id="action_wait_${itemID}" style="display: none;">
                                <img src="data:image/gif;base64,R0lGODlhEAAQAPIAAP///wAAAMLCwkJCQgAAAGZmZgAAAGZmZv///yH5BAAAAAAALAAAAAAQABAAAAM4SLrc/jA+KBBCDB6gsN2jVGBhVGiKJQcAR3IxQZGmDqSqGgRBgFVLgQJRsA0Ri2oQDAUhAgA7">
                            </span>
                            <span onclick="SubscribeInlineItem('${itemID}', '${appID}'); return false;" id="SubscribeItemBtn${itemID}" class="general_btn subscribe">
                                <div class="subscribeIcon"></div>
                            </span>
                        </div>
                    `;
					item.insertAdjacentHTML('beforeend', controlsHTML);
				}
				markItemProcessed(item);
			}
		});
	}

	// Optimierte Funktion zum Entfernen des Blur-Effekts
	function removeBlurEffect() {
		// Kombinierter Selektor für alle relevanten Elemente
		const blurredElements = document.querySelectorAll('.ugc.has_adult_content img:not([data-deblurred]), .ugc.has_adult_content div.imgWallItem:not([data-deblurred])');

		blurredElements.forEach(element => {
			element.style.filter = 'none';
			element.setAttribute('data-deblurred', 'true');
		});
	}

	// Hauptverarbeitungsfunktion - vermeidet parallele Ausführung
	function processWorkshopItems() {
		// Verhindere parallele Ausführung
		if (isProcessing) return;

		isProcessing = true;

		try {
			injectSubscribeButtons();
			removeBlurEffect();
		} finally {
			isProcessing = false;
		}
	}

	// Debounced-Version für MutationObserver (reduziert CPU-Last)
	function debouncedProcess() {
		if (debounceTimer) {
			clearTimeout(debounceTimer);
		}
		debounceTimer = setTimeout(() => {
			processWorkshopItems();
			debounceTimer = null;
		}, 150); // 150ms warten auf weitere Änderungen
	}

	// Initiale Verarbeitung
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', processWorkshopItems);
	} else {
		processWorkshopItems();
	}

	// Optimierter MutationObserver
	const observer = new MutationObserver((mutations) => {
		// Prüfe ob relevante Änderungen vorliegen
		let hasRelevantChanges = false;

		for (const mutation of mutations) {
			if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
				// Prüfe ob hinzugefügte Nodes relevant sein könnten
				for (const node of mutation.addedNodes) {
					if (node.nodeType === Node.ELEMENT_NODE) {
						if (node.matches?.('.ugc') || node.querySelector?.('.ugc')) {
							hasRelevantChanges = true;
							break;
						}
					}
				}
			}
			if (hasRelevantChanges) break;
		}

		if (hasRelevantChanges) {
			debouncedProcess();
		}
	});

	// Konfiguration optimiert: nur childList reicht meistens
	observer.observe(document.body, {
		childList: true,
		subtree: true,
		attributes: false,  // Attribute interessieren uns nicht
		characterData: false // Zeichendaten interessieren uns nicht
	});

	// Cleanup bei Seitenwechsel (SPA)
	window.addEventListener('beforeunload', () => {
		if (observer) {
			observer.disconnect();
		}
		if (debounceTimer) {
			clearTimeout(debounceTimer);
		}
	});
})();