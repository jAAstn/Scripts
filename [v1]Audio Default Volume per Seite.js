// ==UserScript==
// @name         Audio Default Volume per Seite
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1
// @description  Force Audio auf 20% standard, Kann angepasst werden per Seite
// @match        *://*/*
// @tag          Eigene Scripts
// @grant        unsafeWindow
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @icon         https://i.imgur.com/Qe0iRfa.png
// ==/UserScript==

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
            // FIX: Prüfe ZUERST, ob wir das Video schon kennen.
            // Wenn ja, mach nichts. Wenn nein, setze das Volumen.
            if (!media.dataset.volumeControlled) {
                enforceVolume(media); // Erst hier das Volumen erzwingen

                media.dataset.volumeControlled = 'true';
                ['loadedmetadata', 'play', 'playing'].forEach(event => {
                    media.addEventListener(event, () => enforceVolume(media), { once: true });
                });
            }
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