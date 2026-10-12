// ==UserScript==
// @name         R34 Download Buttons
// @namespace    http://tampermonkey.net/
// @version      1.4
// @description  Direct video download buttons
// @match        https://rule34video.com/*
// @match        *://*.rule34video.com/*
// @run-at       document-idle
// @icon         https://www.google.com/s2/favicons?sz=64&domain=rule34video.com
// @grant        none
// ==/UserScript==

(function() {
	'use strict';

	// Button styles – using vp-btn base class so they match the site buttons
	const style = document.createElement('style');
	style.id = 'r34-video-download-style';
	style.textContent = `
    .vp-btn[data-sheet="download"] {
      display: none;
    }
    .vp-actions .vp-btn.r34-dl-btn {
      display: inline-flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: auto;
      padding-top: 1px;
      padding-bottom: 1px;
      padding-left: 5px;
      padding-right: 5px;
      background-color: #24282e !important;
      border: 1px solid #373d46;
      border-radius: 8px;
      text-decoration: none;
      white-space: nowrap;
      cursor: pointer;
      user-select: none;
      box-sizing: border-box;
      gap: 0px;
      transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
      text-align: center;
    }
    .vp-actions .vp-btn.r34-dl-btn:hover {
      background-color: #313740;
      border-color: #c65d5d;
    }
    .vp-actions .vp-btn.r34-dl-btn:active {
      transform: translateY(1px);
    }
    .vp-actions .vp-btn.r34-dl-btn .r34-dl-quality {
      font-size: 12px;
      font-weight: 700;
      line-height: 17px;
      color: #ffffff;
      display: block;
    }
    .vp-actions .vp-btn.r34-dl-btn .r34-dl-size {
      font-size: 10px;
      font-weight: 500;
      line-height: 14px;
      color: #9aa0a6;
      display: block;
    }
  `;
	(document.head || document.documentElement).appendChild(style);

	// Get download items (filters out 480p and 360p)
	const getDownloadItems = () => {
		const sheetLinks = Array.from(document.querySelectorAll('.vp-sheet[data-sheet="download"] a.tag_item_download, .vp-sheet[data-sheet="download"] a'));
		if (sheetLinks.length > 0) {
			return sheetLinks.map(a => {
				const text = (a.textContent || '').trim().replace(/\s+/g, ' ');
				const rawLabel = text.replace(/MP4\s*/gi, '').trim();
				const match = rawLabel.match(/(\d+p|4k)/i);
				const label = match ? (match[1].toLowerCase() === '4k' ? '4K' : match[1]) : rawLabel;

				// Skip 480p and 360p
				if (/^(2160p|480p|360p)$/i.test(label)) {
					return null;
				}

				const metaEl = a.querySelector('.vp-sheet__meta');
				const size = metaEl ? metaEl.textContent.trim() : '';

				return {
					label: label,
					size: size,
					url: a.href
				};
			}).filter(item => item !== null && Boolean(item.url));
		}

		if (typeof window.flashvars === 'object' && window.flashvars !== null) {
			const fv = window.flashvars;
			const urls = [
				// { url: fv.video_alt_url4, label: fv.video_alt_url4_text || '4K' },
				{ url: fv.video_alt_url3, label: fv.video_alt_url3_text || '1080p' },
				{ url: fv.video_alt_url2, label: fv.video_alt_url2_text || '720p' }
				// 480p and 360p removed
			];
			return urls.filter(u => Boolean(u.url)).map(u => ({
				label: u.label.toUpperCase() === '4K' ? '4K' : u.label,
				size: '',
				url: u.url
			})).filter(item => !/^(2160p|480p|360p)$/i.test(item.label));
		}

		return [];
	};

	// Find insertion point: after the favourites button (.btn-favourites.vp-fav)
	const getInsertTarget = () => {
		const actions = document.querySelector('.vp-actions');
		if (!actions) return null;

		const favBtn = actions.querySelector('.btn-favourites.vp-fav');
		if (!favBtn) return null;

		// Insert after the entire .btn-favourites block
		return favBtn;
	};

	// Render download buttons into .vp-actions after the favourites button
	const renderDownloadBar = () => {
		let items = getDownloadItems();
		if (items.length === 0) return;

		// Reverse order: highest quality first (1080p before 720p)
		items = items.reverse();

		const insertAfterEl = getInsertTarget();
		if (!insertAfterEl) return;

		// Remove any previously injected buttons (avoid duplicates)
		const existingBtns = insertAfterEl.parentElement.querySelectorAll('.vp-btn.r34-dl-btn');
		existingBtns.forEach(btn => btn.remove());

		items.forEach(item => {
			const btn = document.createElement('a');
			btn.className = 'vp-btn r34-dl-btn';
			btn.href = item.url;
			btn.download = '';

			const qualitySpan = document.createElement('span');
			qualitySpan.className = 'r34-dl-quality';
			qualitySpan.textContent = item.label;
			btn.appendChild(qualitySpan);

			if (item.size) {
				const sizeSpan = document.createElement('span');
				sizeSpan.className = 'r34-dl-size';
				sizeSpan.textContent = item.size;
				btn.appendChild(sizeSpan);
			}

			insertAfterEl.parentElement.insertBefore(btn, insertAfterEl.nextSibling);
		});
	};

	// Initialize script
	const init = () => {
		renderDownloadBar();
	};

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}

	// Observe DOM changes
	const observer = new MutationObserver(() => {
		const insertAfterEl = getInsertTarget();
		const existingBtns = insertAfterEl ? insertAfterEl.parentElement.querySelectorAll('.vp-btn.r34-dl-btn') : [];
		if (insertAfterEl && existingBtns.length === 0) {
			renderDownloadBar();
		}
	});

	observer.observe(document.body || document.documentElement, {
		childList: true,
		subtree: true
	});
})();