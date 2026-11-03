// ==UserScript==
// @name         HQPorner Ultimate (Referer Fix + Lazy Hover Preview)
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1.1
// @description  HQPorner: Behebt den 404-Fehler per internem Referer und lädt beim Hover nur das aktuell berührte Vorschaubild (Startseite + Video-Unterseiten).
// @match        https://hqporner.com/*
// @run-at       document-start
// @grant        none
// @icon         https://fastporndelivery.hqporner.com/favicon.ico
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(function () {
	'use strict';

	// ================================================================
	// 1. REFERER FIX (darf so früh wie möglich laufen)
	// ================================================================
	const REFERER_FIX_PARAM = 'referer_fix_url';
	const urlParams = new URLSearchParams(window.location.search);
	let isRedirecting = false;
	// A: Sind wir auf der Bounce-Seite? -> Sofort zurück zur Ziel-URL.
	if (urlParams.has(REFERER_FIX_PARAM)) {
		const targetUrl = urlParams.get(REFERER_FIX_PARAM); // .get() dekodiert automatisch!
		if (targetUrl && targetUrl.startsWith(window.location.origin)) {
			window.location.replace(targetUrl);
		}
		isRedirecting = true;
	}
	// B: Sind wir auf einer Video-Seite? -> Bounce, wenn kein interner Referer.
	if (!isRedirecting && window.location.pathname.startsWith('/hdporn/')) {
		const triggerBounce = () => {
			const fixUrl = new URL(window.location.origin);
			fixUrl.searchParams.set(REFERER_FIX_PARAM, window.location.href);
			window.location.replace(fixUrl.toString());
		};

		const hasValidReferrer = document.referrer && document.referrer.startsWith(window.location.origin);

		if (!hasValidReferrer) {
			triggerBounce();
			isRedirecting = true;
		} else {
			// C: F5 / Strg+R (und Shift+F5 / Strg+Shift+R) abfangen.
			window.addEventListener('keydown', function (e) {
				if (e.key === 'F5' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'r')) {
					e.preventDefault();
					triggerBounce();
				}
			});
		}
	}
	// Auf Bounce-/Redirect-Seiten wird der Rest nicht initialisiert.
	if (isRedirecting) return;

	// ================================================================
	// 2. LAZY HOVER PREVIEW (startet, sobald das DOM bereit ist)
	// ================================================================
	function startLazyHoverPreview() {
		// Home pages wrap the hover strip in .w403px, video sub pages bind the same
		// handlers directly on the strip element. Match both so the fix also applies
		// to the "related videos" section below the player.
		const CARD_SELECTOR = '.w403px, [onmouseleave*="defaultImage"]';
		const SEGMENT_SELECTOR = '.hide_noscript';
		const BOUND_ATTRIBUTE = 'data-hqporner-lazy-hover-bound';

		function toAbsoluteUrl(value) {
			if (!value) return null;
			try {
				return new URL(value.trim(), location.href).href;
			} catch (error) {
				return null;
			}
		}
		function readCallArgument(value) {
			if (!value) return null;
			const match = String(value).match(/^["']([\s\S]*?)["']$/);
			return match ? match[1] : String(value);
		}
		function parseChangeImageHandler(handler) {
			if (!handler) return null;
			const match = String(handler).match(
				/changeImage\(\s*(["'])([\s\S]*?)\1\s*,\s*(["'])([\s\S]*?)\3\s*\)/i
			);
			if (!match) return null;
			return {
				url: toAbsoluteUrl(readCallArgument(match[2])),
				targetId: readCallArgument(match[4]),
			};
		}
		function parseDefaultImageHandler(handler) {
			if (!handler) return null;
			const match = String(handler).match(
				/defaultImage\(\s*(["'])([\s\S]*?)\1\s*,\s*(["'])([\s\S]*?)\3\s*\)/i
			);
			if (!match) return null;
			return {
				url: toAbsoluteUrl(readCallArgument(match[2])),
				targetId: readCallArgument(match[4]),
			};
		}
		function parseCircleHandler(handler, functionName) {
			if (!handler) return null;
			const pattern = new RegExp(functionName + "\\s*\\(\\s*(['\"'])(.*?)\\1\\s*\\)", "i");
			const match = String(handler).match(pattern);
			return match ? readCallArgument(match[2]) : null;
		}
		function callPageFunction(functionName, argument) {
			try {
				const fn = window[functionName];
				if (typeof fn === 'function') fn(argument);
			} catch (error) {
				// The page's indicator helpers are optional; preview behavior must work without them.
			}
		}
		function getMainImage(card, defaultImage) {
			if (defaultImage?.targetId) {
				const target = document.getElementById(defaultImage.targetId);
				if (target && target.tagName === 'IMG') return target;
			}
			return card.querySelector('img[id^="cover_"]') || card.querySelector('img');
		}
		function stopInlineHoverPreloading(card) {
			// The original page calls preloadThumbs(preload_<id>) from this handler.
			// Removing it is the important CPU/network fix: no ten-image burst on card hover.
			card.removeAttribute('onmouseover');
			card.removeAttribute('onmouseleave');
			// Keep segment onmouseout handlers: HQPorner uses them for the circle
			// indicators (removeCircle). Only the eager image-changing handlers are replaced.
			card.querySelectorAll(SEGMENT_SELECTOR).forEach(segment => {
				segment.removeAttribute('onmouseover');
				segment.removeAttribute('onmouseenter');
				segment.removeAttribute('onmouseleave');
			});
		}
		function loadFrame(state, frame) {
			if (!frame?.url) return;
			const image = state.image;
			if (!image.isConnected) return;

			// Re-hovering the frame that is already displayed must not create a request.
			if (image.src === frame.url) return;

			// Assign the frame URL directly to the visible <img>: exactly one network
			// request per frame. An <img> element only ever has one load in flight, so
			// changing src automatically cancels the previous request (no stale
			// load/error events). The hidden-Image preload from v1.0 caused the
			// duplicate fetch and is gone.
			const requestId = ++state.requestId;
			const previousSrc = image.src;

			image.onload = function () {
				if (state.requestId !== requestId) return;
				image.onload = null;
				image.onerror = null;
			};
			image.onerror = function () {
				if (state.requestId !== requestId) return;
				image.onload = null;
				image.onerror = null;
				// Restore the last successfully displayed frame instead of showing a
				// broken-image icon. (Only runs on real load errors.)
				image.src = previousSrc;
			};

			image.src = frame.url;
		}
		function bindCard(card) {
			if (!(card instanceof Element) || card.matches(`[${BOUND_ATTRIBUTE}]`)) return;

			const segments = Array.from(card.querySelectorAll(SEGMENT_SELECTOR));
			if (!segments.length) return;

			const defaultImage = parseDefaultImageHandler(card.getAttribute('onmouseleave'));
			if (!defaultImage) {
				// The strip on sub pages carries the defaultImage handler on the same
				// element that matches the card selector; without it this is not a
				// usable hover strip and should not be modified.
				return;
			}
			const image = getMainImage(card, defaultImage);
			if (!image) return;

			const state = {
				card,
				image,
				requestId: 0,
			};
			card.setAttribute(BOUND_ATTRIBUTE, '1');

			const segmentData = segments.map((segment, index) => ({
				segment,
				index,
				frame: parseChangeImageHandler(segment.getAttribute('onmouseover')),
				circleId: parseCircleHandler(segment.getAttribute('onmouseover'), 'addCircle'),
			}));
			stopInlineHoverPreloading(card);

			segmentData.forEach(({ segment, index, frame, circleId }) => {
				if (!frame?.url) return;

				segment.addEventListener('mouseenter', function () {
					if (circleId) callPageFunction('addCircle', circleId);
					loadFrame(state, { index, url: frame.url });
				}, { passive: true });
			});

			// Deliberately no mouseleave handling: the last successfully loaded frame
			// stays visible and is used as the starting image on the next hover. There
			// is nothing to abort anymore - a src change cancels the old request.
		}
		function scan(root) {
			if (!root) return;
			if (root.matches?.(CARD_SELECTOR)) bindCard(root);
			root.querySelectorAll?.(CARD_SELECTOR).forEach(bindCard);
			// MutationObserver paths may receive only the strip itself; also find
			// matching strips anywhere below the added node.
			root.querySelectorAll?.(SEGMENT_SELECTOR).forEach(segment => {
				const card = segment.closest?.(CARD_SELECTOR);
				if (card) bindCard(card);
			});
		}
		function start() {
			scan(document);

			// HQPorner can append cards during pagination/infinite loading. Scan only
			// added nodes (not the whole document on every mutation) to keep observer
			// overhead negligible on pages with many hover cards.
			const observer = new MutationObserver(mutations => {
				for (const mutation of mutations) {
					mutation.addedNodes.forEach(node => {
						if (node.nodeType !== Node.ELEMENT_NODE) return;
						scan(node);
						const parentCard = node.closest?.(CARD_SELECTOR);
						if (parentCard) bindCard(parentCard);
						// Segments injected without their parent strip get rescued here.
						if (node.matches?.(SEGMENT_SELECTOR)) bindCard(node.closest?.(CARD_SELECTOR));
					});
				}
			});
			observer.observe(document.body || document.documentElement, {
				childList: true,
				subtree: true,
			});
		}
		if (document.readyState === 'loading') {
			document.addEventListener('DOMContentLoaded', start, { once: true });
		} else {
			start();
		}
	}

	startLazyHoverPreview();
})();