// ==UserScript==
// @name		            R34 Auto Max Quality Autoplay (in new tab)
// @namespace	            r34-auto-max-quality
// @version		            5.0
// @description	            Автоматический выбор указанного максимального качества, автовоспроизведение, фикс отображения превью и подсветка фактического качества.
// @description:en	            Automatic selection of the specified maximum quality, auto‑play, fixed preview and highlighting actual quality.
// @match		            https://rule34video.com/video/*
// @icon		                    https://www.google.com/s2/favicons?sz=64&domain=rule34video.com
// @grant		            none
// @run-at		            document-start
// @downloadURL https://update.greasyfork.org/scripts/564585/R34%20Auto%20Max%20Quality%20Autoplay%20%28in%20new%20tab%29.user.js
// @updateURL https://update.greasyfork.org/scripts/564585/R34%20Auto%20Max%20Quality%20Autoplay%20%28in%20new%20tab%29.meta.js
// ==/UserScript==

(function () {
	'use strict';

	// Установите желаемое значение макс качества/Set the desired maximum quality value;  5 = 4K | 4 = 1080p | 3 = 720p | 2 = 480p | 1 = 360p
	const MAX_ALLOWED_QUALITY = 5;

	// Подсветка фактического качества
	// Highlight of the actual quality
	const COLOR_GREEN = '#2ecc71';

	const STORAGE_KEY = 'r34_preview_activated_' + location.pathname;

	const QUALITY_BY_FORMAT = {
		5: 2160,
		4: 1080,
		3: 720,
		2: 480,
		1: 360
	};

	const FORMAT_BY_QUALITY = {
		2160: 5,
		1080: 4,
		720: 3,
		480: 2,
		360: 1
	};

	const RESOLUTION_LIMIT = QUALITY_BY_FORMAT[MAX_ALLOWED_QUALITY] || (MAX_ALLOWED_QUALITY > 5 ? MAX_ALLOWED_QUALITY : 2160);
	const LOG_PREFIX = '[R34-Auto]';

	let mainTimer = 0;
	let boundVideo = null;
	let manualPause = false;
	let autoplayDone = false;
	let lastTrustedActionTime = 0;
	let ignorePauseUntil = 0;

	function log(message) {
		console.log(`${LOG_PREFIX} ${message}`);
	}

	function parseQuality(value) {
		const str = String(value || '');

		if (/4k/i.test(str)) {
			return 2160;
		}

		const match = str.match(/(?:_|[^0-9a-zA-Z]|^)(2160|1080|720|480|360)(?:p|p\.mp4|\.mp4|[^0-9a-zA-Z]|$)/i);
		if (match) {
			return parseInt(match[1], 10);
		}

		const simpleMatch = str.match(/^(\d{3,4})p?$/i);
		if (simpleMatch) {
			return parseInt(simpleMatch[1], 10);
		}

		return 0;
	}

	function preSyncStorage(fv) {
		if (!fv || typeof fv !== 'object' || fv.__r34_synced) return;
		fv.__r34_synced = true;

		const candidates = [];
		Object.keys(fv).forEach((key) => {
			if (!/^video(?:_alt)?_url\d*$/.test(key)) return;

			const url = fv[key];
			if (!url) return;
			const text = fv[`${key}_text`] || '';
			const quality = parseQuality(text) || parseQuality(url);

			if (quality > 0 && quality <= RESOLUTION_LIMIT) {
				candidates.push({
					quality,
					text: text || (quality === 2160 ? '4K' : `${quality}p`)
				});
			}
		});

		if (!candidates.length) return;
		candidates.sort((a, b) => b.quality - a.quality);

		const target = candidates[0];

		try {
			localStorage.setItem('kvsplayer_selected_format', target.text);
			const fmt = FORMAT_BY_QUALITY[target.quality];
			if (fmt) localStorage.setItem('flowplayer_quality', String(fmt));
			log(`[Память плеера] Установлен максимум для текущего видео: ${target.text}`);
		} catch (e) {}
	}

	let origKtPlayer = window.kt_player;
	Object.defineProperty(window, 'kt_player', {
		configurable: true,
		enumerable: true,
		get() {
			return origKtPlayer;
		},
		set(fn) {
			origKtPlayer = function (id, swf, w, h, flashvars) {
				preSyncStorage(flashvars);
				return fn.apply(this, arguments);
			};
		}
	});

	let origFlashvars = window.flashvars;
	Object.defineProperty(window, 'flashvars', {
		configurable: true,
		enumerable: true,
		get() {
			return origFlashvars;
		},
		set(val) {
			preSyncStorage(val);
			origFlashvars = val;
		}
	});

	if (window.flashvars) {
		preSyncStorage(window.flashvars);
	}

	function injectStyle() {
		if (document.getElementById('r34-auto-style')) return;

		const style = document.createElement('style');
		style.id = 'r34-auto-style';
		style.textContent = `
.flowplayer.is-playing:not(.is-paused) .fp-ui[data-r34-playing="1"]:before,
.flowplayer.is-playing:not(.is-paused).r34-autoplay-playing .fp-ui:before,
.flowplayer.is-loading .fp-ui:before,
.flowplayer.fp-waiting .fp-ui:before,
.flowplayer.is-loading .fp-play,
.flowplayer.fp-waiting .fp-play {
	content: none !important;
	display: none !important;
	opacity: 0 !important;
	visibility: hidden !important;
}
`;
		document.head.appendChild(style);
	}

	function getFlowplayerApi() {
		return typeof window.flowplayer === 'function' ? window.flowplayer(0) : null;
	}

	function getVideo() {
		return document.querySelector('video.fp-engine') || document.querySelector('video');
	}

	function isPlayerBuffering(video) {
		const root = video ? video.closest('.flowplayer, .kt-player') : document.querySelector('.flowplayer, .kt-player');
		if (root && (root.classList.contains('is-loading') || root.classList.contains('fp-waiting'))) {
			return true;
		}
		if (video && video.readyState < 2) {
			return true;
		}
		return false;
	}

	function getActualQuality(video) {
		const targetVideo = video || getVideo();
		if (!targetVideo) return 0;

		const src = targetVideo.currentSrc || targetVideo.getAttribute('src') || targetVideo.src || '';
		if (!src) return 0;

		const cleanPath = src.split('?')[0];

		if (/_4k\.mp4/i.test(cleanPath) || /_2160p?\.mp4/i.test(cleanPath)) {
			return 2160;
		}

		const match = cleanPath.match(/_(\d{3,4})p?\.mp4/i);
		return match ? parseInt(match[1], 10) : 0;
	}

	function parseQualityFromItem(element) {
		if (!element) return 0;

		const text = String(element.textContent || '').trim().toLowerCase();
		const parent = element.closest('.fp-settings-list-item');
		const parentClass = parent ? String(parent.className || '').toLowerCase() : '';

		if (text === '4k' || parentClass.includes('is-4k')) {
			return 2160;
		}

		const match = text.match(/(1080|720|480|360|240)/);
		return match ? parseInt(match[1], 10) : 0;
	}

	function updateQualityHighlight() {
		const actualQuality = getActualQuality();
		if (!actualQuality) return;

		const links = document.querySelectorAll('.fp-settings-list a');
		if (!links.length) return;

		links.forEach((link) => {
			const itemQuality = parseQualityFromItem(link);
			if (!itemQuality) return;

			const parentItem = link.closest('.fp-settings-list-item');

			if (itemQuality === actualQuality) {
				link.style.setProperty('color', COLOR_GREEN, 'important');
				if (parentItem) {
					parentItem.style.setProperty('color', COLOR_GREEN, 'important');
				}
			} else {
				link.style.removeProperty('color');
				if (parentItem) {
					parentItem.style.removeProperty('color');
				}
			}
		});
	}

	function syncMenuSelection(targetText) {
		document.querySelectorAll('.fp-settings-list-item').forEach((el) => {
			el.classList.remove('is-selected');
		});

		const items = Array.from(document.querySelectorAll('.fp-settings-list-item'));
		const activeItem = items.find((el) => {
			const text = el.textContent.trim().toLowerCase();
			if (targetText.toLowerCase() === '4k' && (text === '4k' || el.classList.contains('is-4k'))) return true;
			return text.includes(targetText.toLowerCase());
		});

		if (activeItem) {
			activeItem.classList.add('is-selected');
		}
	}

	function getTargetQuality() {
		const fv = window.flashvars;
		if (!fv || typeof fv !== 'object') return null;

		const candidates = [];

		Object.keys(fv).forEach((key) => {
			if (!/^video(?:_alt)?_url\d*$/.test(key)) return;

			const url = fv[key];
			const text = fv[`${key}_text`] || '';
			const quality = parseQuality(text) || parseQuality(url);

			if (quality > 0 && quality <= RESOLUTION_LIMIT) {
				candidates.push({
					quality,
					url,
					text: text || (quality === 2160 ? '4K' : `${quality}p`)
				});
			}
		});

		if (!candidates.length) return null;

		candidates.sort((a, b) => b.quality - a.quality);
		return candidates[0];
	}

	function markPlayerPlaying(video) {
		if (!video || video.paused || video.ended) return;

		const root = video.closest('.flowplayer, .kt-player');
		const ui = root ? root.querySelector('.fp-ui') : document.querySelector('.fp-ui');

		if (root) {
			root.classList.remove('is-paused', 'is-splash');
			root.classList.add('is-playing', 'r34-autoplay-playing');
		}

		if (ui) {
			ui.setAttribute('data-r34-playing', '1');
		}
	}

	function markPlayerPaused(video) {
		const root = video ? video.closest('.flowplayer, .kt-player') : document.querySelector('.flowplayer, .kt-player');
		const ui = root ? root.querySelector('.fp-ui') : document.querySelector('.fp-ui');

		if (ui) {
			ui.removeAttribute('data-r34-playing');
		}

		if (root) {
			root.classList.remove('r34-autoplay-playing', 'is-playing');

			if (!isPlayerBuffering(video)) {
				root.classList.add('is-paused');
			} else {
				root.classList.remove('is-paused');
			}
		}
	}

	function performPreviewActivation() {
		if (sessionStorage.getItem(STORAGE_KEY) === 'true') return;

		const video = getVideo();
		if (video && !video.paused && video.currentTime > 0.1) {
			sessionStorage.setItem(STORAGE_KEY, 'true');
			return;
		}

		const container = document.querySelector('.flowplayer') ||
		                  document.querySelector('.player-wrap') ||
		                  document.querySelector('#kt_player') ||
		                  video;

		if (!container) return;

		const rect = container.getBoundingClientRect();
		if (rect.width === 0 || rect.height === 0) return;

		const x = rect.left + rect.width / 2;
		const y = rect.top + rect.height / 2;

		const targetEl = document.elementFromPoint(x, y) ||
		                 document.querySelector('.fp-ui') ||
		                 document.querySelector('.fp-play') ||
		                 container;

		const fireEvent = (type) => {
			const EventConstructor = (window.PointerEvent && type.startsWith('pointer')) ? PointerEvent : MouseEvent;
			targetEl.dispatchEvent(new EventConstructor(type, {
				bubbles: true,
				cancelable: true,
				view: window,
				clientX: x,
				clientY: y,
				detail: 1
			}));
		};

		['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach(t => fireEvent(t));
		sessionStorage.setItem(STORAGE_KEY, 'true');
		log('[Превью] Одиночный клик активации выполнен.');
	}

	function tryActivatePreview(attempts = 0) {
		if (sessionStorage.getItem(STORAGE_KEY) === 'true') return;
		if (attempts > 20) return;

		const playerReady = document.querySelector('video') || document.querySelector('#kt_player > *');
		if (!playerReady) {
			setTimeout(() => tryActivatePreview(attempts + 1), 200);
			return;
		}

		setTimeout(performPreviewActivation, 250);
	}

	function bindVideo(video) {
		if (!video || video === boundVideo) return;
		boundVideo = video;

		video.addEventListener('play', () => {
			sessionStorage.setItem(STORAGE_KEY, 'true');
			markPlayerPlaying(video);
			updateQualityHighlight();
		});

		video.addEventListener('playing', () => {
			sessionStorage.setItem(STORAGE_KEY, 'true');
			markPlayerPlaying(video);
			updateQualityHighlight();
		});

		video.addEventListener('pause', () => {
			markPlayerPaused(video);
			const isManual = Date.now() - lastTrustedActionTime < 1500;
			if (autoplayDone && isManual && Date.now() > ignorePauseUntil) {
				manualPause = true;
				log('Ручная пауза пользователя. Автозапуск отключен.');
			}
		});

		video.addEventListener('ended', () => {
			markPlayerPaused(video);
		});
	}

	function bindUserActions() {
		const register = (e) => {
			if (e.isTrusted) lastTrustedActionTime = Date.now();
		};
		document.addEventListener('pointerdown', register, true);
		document.addEventListener('keydown', register, true);
	}

	function executeStateCycle() {
		updateQualityHighlight();

		// Блокировка работы в фоне
		if (document.hidden || document.visibilityState !== 'visible') {
			return;
		}

		const video = getVideo();
		if (video && (video.paused || video.ended)) {
			markPlayerPaused(video);
		}

		if (manualPause || autoplayDone) {
			return;
		}

		const api = getFlowplayerApi();
		if (!api || !api.ready || !video) {
			return;
		}

		bindVideo(video);

		const target = getTargetQuality();
		if (!target) {
			return;
		}

		const actualQuality = getActualQuality(video);

		// СЦЕНАРИЙ 1: Поток УЖЕ максимальный
		if (actualQuality === target.quality) {
			if (!video.paused && !video.ended) {
				autoplayDone = true;
				markPlayerPlaying(video);
				return;
			}

			if (isPlayerBuffering(video)) {
				return;
			}

			log(`Фактическое качество уже ${target.quality}p. Запуск воспроизведения...`);
			ignorePauseUntil = Date.now() + 3000;
			api.resume();
			autoplayDone = true;
			markPlayerPlaying(video);
			return;
		}

		// СЦЕНАРИЙ 2: Поток занижен (360p) — штатное переключение через API
		log(`Фактический поток ${actualQuality}p < целевого ${target.quality}p. Переключение через api.load()...`);
		ignorePauseUntil = Date.now() + 5000;

		const savedTime = api.video.time || video.currentTime || 0;

		api.load(target.url, () => {
			log(`Поток переключен на ${target.quality}p.`);
			if (savedTime > 0) {
				api.seek(savedTime);
			}

			api.resume();
			syncMenuSelection(target.text);
			updateQualityHighlight();
			markPlayerPlaying(video);
			autoplayDone = true;
		});
	}

	document.addEventListener('visibilitychange', () => {
		if (!document.hidden && document.visibilityState === 'visible') {
			executeStateCycle();
		}
	});

	window.addEventListener('focus', () => {
		if (!document.hidden && document.visibilityState === 'visible') {
			executeStateCycle();
		}
	});

	document.addEventListener('click', (event) => {
		if (event.target.closest('.fp-settings, .fp-settings-list, .flowplayer')) {
			setTimeout(updateQualityHighlight, 50);
			setTimeout(updateQualityHighlight, 200);
		}
	}, true);

	const initUiAndEvents = () => {
		injectStyle();
		bindUserActions();
		tryActivatePreview();

		clearInterval(mainTimer);
		mainTimer = setInterval(executeStateCycle, 300);
	};

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', initUiAndEvents);
	} else {
		initUiAndEvents();
	}

	log(`Скрипт v5.3 инициализирован. Лимит: ${RESOLUTION_LIMIT}p.`);
})();