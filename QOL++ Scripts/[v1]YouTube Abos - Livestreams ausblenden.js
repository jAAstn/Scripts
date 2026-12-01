// ==UserScript==
// @name         YouTube Abos: Livestreams ausblenden (SPA, 2025 Grid Fix)
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1
// @description  Blendet Livestreams (inkl. 24/7 Stations) und anstehende Videos im YouTube-Abonnement-Feed lückenlos aus.
// @match        https://www.youtube.com/*
// @run-at       document-start
// @icon         https://www.google.com/s2/favicons?sz=64&domain=youtube.com
// @tag          Eigene Scripts
// @grant        none
// ==/UserScript==

(() => {
	'use strict';

	const TARGET_PATH = '/feed/subscriptions';
	const HIDDEN_CLASS = 'freebuff-hide-livestream';
	const PAGE_CLASS = 'fb-sub-page';

	// Mögliche Karten-Typen
	const cardSelectors = [
		'ytd-rich-item-renderer',
		'ytd-video-renderer',
		'ytd-grid-video-renderer',
		'ytd-compact-video-renderer',
		'yt-lockup-view-model'
	].join(',');

	// Marker für Live, Station & Upcoming (Alt & 2025)
	const markerSelectors = [
		'.yt-badge-shape--thumbnail-live',
		'.yt-spec-avatar-shape--live-ring',
		'ytd-thumbnail-overlay-time-status-renderer[overlay-style="LIVE"]',
		'ytd-thumbnail-overlay-time-status-renderer[overlay-style="UPCOMING"]',
		'.badge-style-type-live-now',
		'.badge-shape-wiz--thumbnail-live',
		'.badge-shape-wiz--thumbnail-upcoming'
	].join(',');

	// CSS: Flackerschutz + Fallback-Klasse
	const style = document.createElement('style');
	style.textContent = `
    html.${PAGE_CLASS} ytd-rich-item-renderer:has(${markerSelectors}),
    html.${PAGE_CLASS} yt-lockup-view-model:has(${markerSelectors}),
    html.${PAGE_CLASS} ytd-video-renderer:has(${markerSelectors}),
    html.${PAGE_CLASS} ytd-grid-video-renderer:has(${markerSelectors}),
    html.${PAGE_CLASS} ytd-compact-video-renderer:has(${markerSelectors}) {
        display: none !important;
    }

    html.${PAGE_CLASS} .${HIDDEN_CLASS} {
        display: none !important;
    }
  `;
	(document.head || document.documentElement).appendChild(style);

	function isTargetPage() {
		return window.location.pathname === TARGET_PATH;
	}

	function updatePageState() {
		if (isTargetPage()) {
			document.documentElement.classList.add(PAGE_CLASS);
			scheduleScan();
		} else {
			document.documentElement.classList.remove(PAGE_CLASS);
		}
	}

	// FIX LÜCKEN: Immer den ÄUSSERSTEN Wrapper verstecken (das echte Grid-Kind),
	// nicht den inneren yt-lockup-view-model
	function hideOuterCard(element) {
		let card = element.closest(cardSelectors);
		if (!card) return;

		const outerWrapper = card.closest(
			'ytd-rich-item-renderer, ytd-video-renderer, ytd-grid-video-renderer, ytd-compact-video-renderer'
		);
		if (outerWrapper) {
			card = outerWrapper;
		}

		if (!card.classList.contains(HIDDEN_CLASS)) {
			card.classList.add(HIDDEN_CLASS);
		}
	}

	function scan() {
		if (!isTargetPage()) return;

		// 1. CSS-Klassen & Attribute (Alt & Neu 2025)
		const markers = document.querySelectorAll(markerSelectors);
		for (const marker of markers) {
			hideOuterCard(marker);
		}

		// 2. Text-Fallback A: Badge-Texte "LIVE", "STATION", "UPCOMING", "PREMIERE"
		const badgeShapes = document.querySelectorAll('badge-shape, yt-badge-shape, .yt-badge-shape__text');
		for (const badge of badgeShapes) {
			const text = badge.textContent.trim().toUpperCase();
			if (text === 'LIVE' || text === 'STATION' || text === 'UPCOMING' || text === 'PREMIERE') {
				hideOuterCard(badge);
			}
		}

		// 3. Text-Fallback B: Metadaten (Zuschauer, geplante/beendete Streams)
		const metadataNodes = document.querySelectorAll(
			'#metadata-line, yt-content-metadata-view-model, .yt-lockup-metadata-view-model__metadata, .inline-metadata-item'
		);
		for (const meta of metadataNodes) {
			const text = meta.textContent.toLowerCase();
			if (
				text.includes('watching') || text.includes('sehen zu') || text.includes('sehen jetzt') || // läuft gerade
				text.includes('scheduled') || text.includes('geplant') ||                                // geplant
				text.includes('streamed') || text.includes('gestreamt')                                  // beendet (VOD)
			) {
				hideOuterCard(meta);
			}
		}
	}

	let scanScheduled = false;

	function scheduleScan() {
		if (scanScheduled || !isTargetPage()) return;
		scanScheduled = true;
		requestAnimationFrame(() => {
			scanScheduled = false;
			scan();
		});
	}

	const observer = new MutationObserver(scheduleScan);
	observer.observe(document.documentElement, {
		childList: true,
		subtree: true
	});

	window.addEventListener('DOMContentLoaded', updatePageState);
	updatePageState();
	window.addEventListener('yt-navigate-finish', updatePageState);
	window.addEventListener('popstate', updatePageState);
})();