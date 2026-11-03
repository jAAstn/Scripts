// ==UserScript==
// @name         Audio Default Volume per Seite
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1
// @description  Force Audio auf 20% standard, Kann angepasst werden per Seite
// @match        *://*/*
// @connect      self
// @tag          Eigene Scripts
// @grant        unsafeWindow
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @icon         https://i.imgur.com/Qe0iRfa.png
// ==/UserScript==

// ============================================================
// Changelog
// ============================================================
// [1.1] – TBA
//   TBA
//
// [1.0] – Erstveröffentlichung
//   Fix: Lautstärke wurde auf Seiten mit eigenem Player
//   (z. B. rule34video.com) nicht mehr dauerhaft durchgesetzt.
//   Ursache war eine Race Condition – der Site-Player lud seine
//   gespeicherte Lautstärke nach dem ersten play/playing-Event
//   und überschrieb die 20 %.
//   Geändert: Volumen wird jetzt sofort beim Finden des
//   Media-Elements gesetzt plus Intervall-Fallback (250 ms,
//   ~4 Sekunden), bis der Player fertig initialisiert ist.

(function() {
	'use strict';


	const CONFIG = {
		DEFAULT_VOLUME: 0.2,
		STORAGE_KEY: window.location.hostname,
	};

	let currentVolume = GM_getValue(CONFIG.STORAGE_KEY, CONFIG.DEFAULT_VOLUME);
	console.log(`[Volume] ${CONFIG.STORAGE_KEY}: ${(currentVolume * 100).toFixed(0)}%`);

	const enforceVolume = (media) => {
		if (media.volume !== currentVolume) media.volume = currentVolume;
	};

	const initVolumeControl = (element) => {
		const mediaElements = element.nodeName === 'VIDEO' || element.nodeName === 'AUDIO'
			? [element]
			: element.querySelectorAll?.('video, audio') || [];

		mediaElements.forEach(media => {
			if (media.dataset.volumeControlled) return;

			media.dataset.volumeControlled = 'true';
			enforceVolume(media); // Sofort beim Finden erzwingen

			['loadedmetadata', 'play', 'playing'].forEach(event => {
				media.addEventListener(event, () => enforceVolume(media), { once: true });
			});

			// NEU: Intervall-Fallback für die ersten ~4 Sekunden.
			// Der Site-Player überschreibt sonst das Volumen nach dem Initialisieren.
			let checks = 0;
			const interval = setInterval(() => {
				enforceVolume(media);
				if (++checks > 16) clearInterval(interval); // 16 × 250ms = 4 Sekunden
			}, 10);
		});
	};


	if (document.body) {
		initVolumeControl(document.body);
		const observer = new MutationObserver(mutations => {
			mutations.forEach(mutation => {
				mutation.addedNodes.forEach(node => {
					if (node.nodeType === 1) initVolumeControl(node);
				});
			});
		});
		observer.observe(document.body, { childList: true, subtree: true });
	}

	const changeVolume = () => {
		const input = prompt(`Volume (0.0 - 1.0) for ${CONFIG.STORAGE_KEY}:`, currentVolume);
		if (input === null) return;

		const newVolume = parseFloat(input);
		if (isNaN(newVolume)) return;

		const clampedVolume = Math.max(0, Math.min(1, newVolume));
		if (currentVolume !== clampedVolume) {
			GM_setValue(CONFIG.STORAGE_KEY, clampedVolume);
			currentVolume = clampedVolume;
			initVolumeControl(document.body);

			if (location.href.includes('eporner.com/video')) {
				const videojs = unsafeWindow.videojs;
				videojs?.('EPvideo')?.volume(clampedVolume);
			}
		}
	};
	GM_registerMenuCommand('🔊 Change volume for this site', changeVolume);
})();