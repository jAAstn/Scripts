// ==UserScript==
// @name         R34 FastView++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      5.0.1
// @icon         https://i.imgur.com/m2kIFiy.png
// @description  FastView mit direkter API-Nutzung für Source-Bilder (Instant-Overlay, Pfeiltasten-/Mausrad-Navigation, Preloading, progressives Bild-Rendering, wimg-First-Bildhost)
// @match        https://rule34.xxx/index.php?*
// @connect      *
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(async function() {
	'use strict';

	// ====================== v5.0.1 – Änderungen gegenüber 5.0 ======================
	// Pfeilnavigation überspringt Posts, die Tag Hider++ (display:none am Thumb oder
	// Favoriten-Wrapper), die Site-Blacklist oder das WebM-CSS ausblenden. Der
	// aktuell offene Post bleibt auch ausgeblendet Anker und ist damit weiter
	// navigierbar.
	// =============================================================================

	// ====================== v5.0 – Änderungen gegenüber 4.9.5 ======================
	// 1. Thumb-Selektor: span.thumb statt nacktem img; resolvePageUrl findet den
	//    Post-Link jetzt auch als Kind (span.thumb liegt nicht in einem <a>).
	// 2. API-Key/User-ID liegen im Userscript-Storage (r34_api_key/r34_user_id),
	//    sind über das Tampermonkey-Menü änderbar; der alte Key ist nur Rückfall.
	// 3. Latest-Wins: ein neuer Klick verwirft nur die ältere Anfrage, nicht den
	//    neuen Post; der 150-ms-Cooldown (zweiter Drop-Pfad) ist entfernt.
	// 4. Overlay öffnet sofort (Spinner), der alte Post wird versteckt; bei einem
	//    Fehler erscheint eine Meldung und die Ansicht schließt sich.
	// 5. Navigation per Pfeiltasten ←/→/↑/↓ und Mausrad (PageUp/PageDown bleiben frei).
	// =============================================================================

	// ====================== Debug-Logging ======================
	const DEBUG = false;
	const log = (...args) => { if (DEBUG) console.log('[FastView]', ...args); };
	const warn = (...args) => { if (DEBUG) console.warn('[FastView]', ...args); };
	const debugError = (...args) => { if (DEBUG) console.error('[FastView]', ...args); };
	const scrub = (url) => String(url).replace(/([?&](?:api_key|user_id)=)[^&]*/g, '$1***');

	// warm up connections to all hosts involved in serving images
	for (const host of [
		'https://api.rule34.xxx',
		'https://api-cdn.rule34.xxx',
		'https://wimg.rule34.xxx',
		'https://ws-cdn-video.rule34.xxx',
	]) {
		const link = document.createElement('link');
		link.rel = 'preconnect';
		link.href = host;
		document.head.appendChild(link);
	}

	const config = {
		hosts: {
			"rule34.xxx": {
				accentColor: "rgb(147, 195, 147)",
				selectors: {
					content: "#content, #static-index, #page, #container, #favorites-search-gallery",
					thumb: "span.thumb, .post-preview img, .thumbnail-preview img, .preview",
					firstPosts: ":where(.thumb, article.post-preview, .thumbnail-preview):not(:where(:nth-child(3) ~ *))",
					tags: "[class*='tag-type'] a:not([href*='://']), .search-tag",
					paginator: "#paginator, .paginator",
					pages: "#paginator a, .paginator .numbered-page a, .arrow a",
					postList: "#post-list, #c-posts, .thumbnail-container, .image-list, #favorites-search-gallery-content, #content",
				},
			},
		},
	};

	// ====================== API-Key / User-ID ======================
	// Storage-Namen wie im Rule34-Combined-Projekt, damit die Konvention im Repo
	// einheitlich bleibt. Änderbar über das Tampermonkey-Menü; ein leerer Wert
	// schaltet die API bewusst ab (dann läuft nur der HTML-Fallback).
	// Der bisher fest eingebaute Key dient nur als Rückfall für bestehende
	// Installationen – bitte über das Menü ersetzen/rotieren.
	// BEWUSSTER KOMPROMISS: Der Key steht bereits in v4.9.5 und in der
	// Git-Historie; v5 soll ohne Setup weiterlaufen. Wer ihn nicht im Code
	// will: Menü -> "Key/User-ID entfernen" (dann nur HTML-Fallback) oder
	// FALLBACK_API_KEY leeren. Eine Rotation des alten Keys ist sinnvoll.
	const FALLBACK_API_KEY = 'df635ee14f0702f7ec17ca9cc26c866cdcb1b7cec6a83797abb9b36a75324b1085aea48d4f6dafec920719e053dd856e9e0ad1bb667872146e06d97c36c53e0f';
	const FALLBACK_USER_ID = '5598646';

	const readSetting = (primary, legacy) => {
		const value = GM_getValue(primary, undefined);
		if (value !== undefined) return String(value).trim();
		const oldValue = GM_getValue(legacy, undefined);
		if (oldValue !== undefined) return String(oldValue).trim();
		return undefined;
	};

	let API_KEY = readSetting('r34_api_key', 'apiKey');
	let USER_ID = readSetting('r34_user_id', 'userId');
	if (API_KEY === undefined) API_KEY = FALLBACK_API_KEY;
	if (USER_ID === undefined) USER_ID = FALLBACK_USER_ID;

	const apiReady = () => Boolean(API_KEY && USER_ID);

	const registerMenuCommands = () => {
		if (typeof GM_registerMenuCommand !== 'function') return;

		GM_registerMenuCommand('FastView: API-Key setzen', () => {
			const value = prompt('rule34-API-Key (leer = nur HTML-Fallback):', API_KEY);
			if (value === null) return;
			API_KEY = String(value).trim();
			GM_setValue('r34_api_key', API_KEY);
			alert(API_KEY ? 'API-Key gespeichert.' : 'API-Key entfernt – HTML-Fallback ist aktiv.');
		});

		GM_registerMenuCommand('FastView: User-ID setzen', () => {
			const value = prompt('rule34-User-ID (leer = nur HTML-Fallback):', USER_ID);
			if (value === null) return;
			USER_ID = String(value).trim();
			GM_setValue('r34_user_id', USER_ID);
			alert(USER_ID ? 'User-ID gespeichert.' : 'User-ID entfernt – HTML-Fallback ist aktiv.');
		});

		GM_registerMenuCommand('FastView: Key/User-ID entfernen (HTML-Fallback)', () => {
			API_KEY = '';
			USER_ID = '';
			GM_setValue('r34_api_key', '');
			GM_setValue('r34_user_id', '');
			alert('API deaktiviert. Die Seite lädt neu für den HTML-Fallback.');
			location.reload();
		});

		GM_registerMenuCommand('FastView: Status anzeigen', () => {
			alert(`API: ${apiReady() ? 'aktiv' : 'aus (HTML-Fallback)'}\nUser-ID: ${USER_ID || '–'}`);
		});
	};
	registerMenuCommands();

	// ====================== Prefetch-Einstellungen ======================
	// GETUNT (Performance-Modus):
	// - neighbors: 0 -> keine Bandbreiten-Konkurrenz mit dem aktuell geöffneten Medium
	// - rightMouseDown bleibt an -> größter echter Geschwindigkeits-Hebel
	const prefetchConfig = {
		rightMouseDown: true,  // API-Call schon beim Drücken der rechten Maustaste starten
		hover: false,          // Hover-Prefetch (optional, mehr API-Traffic)
		hoverDelay: 300,       // ms, bevor ein Hover-Prefetch feuert
		neighbors: 0,          // GETUNT: war 2 -> bremst das aktuelle Bild; 1 wenn du fast immer weiterblätterst
		videoBytes: false,     // Videodateien NICHT vorladen (nur Metadaten)
	};

	const currentHost = config.hosts[location.host] || {};
	const selectors = currentHost.selectors || {};

	// ====================== LRU-Cache ======================
	class LRUCache {
		constructor(limit = 200) {
			this.limit = limit;
			this.map = new Map();
		}
		get(key) {
			if (!this.map.has(key)) return undefined;
			const value = this.map.get(key);
			this.map.delete(key);
			this.map.set(key, value);
			return value;
		}
		has(key) {
			return this.map.has(key);
		}
		set(key, value) {
			if (this.limit <= 0) return;
			if (this.map.has(key)) {
				this.map.delete(key);
			} else if (this.map.size >= this.limit) {
				this.map.delete(this.map.keys().next().value);
			}
			this.map.set(key, value);
		}
	}

	const mediaCache = new LRUCache(200);

	const getAccentColor = () => currentHost.accentColor || "rgb(200, 200, 200)";

	const getStylesheet = () => `
    :root {
      --accent: ${getAccentColor()};
    }
    .loading::before {
      content: '';
      width: 50px;
      height: 50px;
      display: block;
      border-radius: 50%;
      border: 10px solid rgb(255, 255, 255);
      border-top: var(--accent) 10px solid;
      position: fixed;
      animation: 1s infinite loading-ani;
      left: calc(50% - 25px);
      top: calc(50% - 25px);
      z-index: 2147483646;
    }
    .loading {
      opacity: 0.65;
    }
    .image-view {
      position: fixed;
      left: 0;
      top: 0;
      transition: opacity;
      width: 100vw;
      height: 100vh;
      background-color: rgba(0, 0, 0, 0.7);
      z-index: 2147483000;
    }
    .image-view img,
    .image-view video {
      max-height: 100%;
      max-width: 100%;
      margin: auto;
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-color: rgba(0, 0, 0, 0.1);
      -webkit-user-drag: none;
    }
    /* Nur noch für Videos: neues Video lädt -> ausblenden, bis 'canplay' feuert.
       Bilder rendern stattdessen progressiv und bleiben sichtbar. */
    .image-view .fastview-media-loading {
      visibility: hidden;
    }
    .image-view .close-button {
      position: fixed;
      top: 10px;
      right: 10px;
      width: 30px;
      height: 30px;
      cursor: pointer;
      z-index: 101;
      background: none;
      border: none;
      padding: 0;
    }
    .image-view .close-button::before, .image-view .close-button::after {
      content: '';
      position: absolute;
      width: 100%;
      height: 3px;
      background-color: white;
      top: 50%;
      left: 0;
      transform: rotate(45deg);
    }
    .image-view .close-button::after {
      transform: rotate(-45deg);
    }
    .image-view .fastview-error {
      position: absolute;
      inset: 0;
      z-index: 100;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px;
      box-sizing: border-box;
      color: #fff;
      background: rgba(0, 0, 0, 0.55);
      font: 16px/1.4 system-ui, -apple-system, "Segoe UI", sans-serif;
      text-align: center;
      pointer-events: none;
    }
    .image-view .fastview-error[hidden] {
      display: none;
    }
    @keyframes loading-ani {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

	const setVisibility = (el, isVisible) => {
		el.style.opacity = isVisible ? "1" : "0";
		el.style.pointerEvents = isVisible ? "auto" : "none";
	};

	// ====================== Fetch-Wrapper (GM_xmlhttpRequest + Retry) ======================
	// GETUNT: MAX_RETRIES = 1 -> schnellerer HTML-Fallback im Fehlerfall, bleibt robust
	const MAX_RETRIES = 1;
	const RETRY_DELAY_MS = 300;

	const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

	const gmRequest = (url, timeout) => {
		return new Promise((resolve, reject) => {
			GM_xmlhttpRequest({
				method: "GET",
				url: url,
				timeout: timeout,
				ontimeout: () => reject(new Error('timeout')),
				onload: (response) => {
					if (response.status >= 200 && response.status < 300) {
						resolve(response.responseText);
					} else {
						const err = new Error(`HTTP ${response.status}`);
						err.status = response.status;
						reject(err);
					}
				},
				onerror: () => reject(new Error('network error')),
			});
		});
	};

	const isRetryable = (err) =>
	err.message === 'timeout' ||
		  err.message === 'network error' ||
		  (typeof err.status === 'number' && err.status >= 500);

	const smartFetch = async (url, isJson = false, timeout = 10000) => {
		let lastErr = null;
		for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
			try {
				const text = await gmRequest(url, timeout);
				if (isJson) return JSON.parse(text);
				return new DOMParser().parseFromString(text, "text/html");
			} catch (err) {
				lastErr = err;
				if (!isRetryable(err) || attempt === MAX_RETRIES) break;
				log(`Fetch fehlgeschlagen (${err.message}), Retry ${attempt + 1}/${MAX_RETRIES}:`, scrub(url));
				await sleep(RETRY_DELAY_MS);
			}
		}
		debugError('Fetch endgültig fehlgeschlagen:', scrub(url), lastErr);
		throw lastErr;
	};

	// ====================== Media-Quelle ermitteln ======================
	// Bilder werden PROAKTIV über wimg.rule34.xxx geladen.
	// api-cdn.rule34.xxx leitet Bild-Requests teils auf /public/hotlink.php um
	// (-> HTML statt Bilddaten). Videos werden von api-cdn-mp4.rule34.xxx auf
	// ws-cdn-video.rule34.xxx umgeschrieben.
	const preferWimgForImages = (src, isVideo) =>
	isVideo
		? String(src).replace("api-cdn-mp4.rule34.xxx", "ws-cdn-video.rule34.xxx")
		: String(src).replace("api-cdn.rule34.xxx", "wimg.rule34.xxx");

	// In-Flight-Deduplizierung: Rechts-Mousedown, Mouseup, Hover und Nachbar-Prefetch
	// teilen sich EINE Anfrage pro Post-ID (keine API-Spam-Doppelanfragen).
	const inFlightMedia = new Map();

	const fetchMediaSource = async (pageUrl) => {
		try {
			const urlObj = new URL(pageUrl, window.location.origin);
			const postId = urlObj.searchParams.get("id");

			if (postId && apiReady()) {
				try {
					const apiUrl = `https://api.rule34.xxx/index.php?page=dapi&s=post&q=index&id=${encodeURIComponent(postId)}&json=1&api_key=${encodeURIComponent(API_KEY)}&user_id=${encodeURIComponent(USER_ID)}`;
					const jsonResponse = await smartFetch(apiUrl, true);

					// Die API liefert je nach Trefferzahl ein Array oder ein einzelnes Objekt.
					const item = Array.isArray(jsonResponse) ? jsonResponse[0] : jsonResponse;
					const fileUrl = item?.file_url;

					if (fileUrl) {
						const isVideo = /\.(mp4|webm|mov)$/i.test(fileUrl);
						const mediaInfo = { src: preferWimgForImages(fileUrl, isVideo), type: isVideo ? "video" : "image" };
						mediaCache.set(postId, mediaInfo);
						return mediaInfo;
					}
				} catch (apiErr) {
					// 401/403 = Key ungültig: NICHT abbrechen, die Post-Seite liefert
					// die Quelle weiterhin per HTML (Seite lädt normal weiter).
					warn("API Request fehlgeschlagen, versuche HTML-Fallback…", apiErr);
				}
			}

			// Fallback: Post-Seite abrufen
			const doc = await smartFetch(pageUrl, false);

			const highResElement = doc.querySelector('#image') || doc.querySelector('#gelbooru-video source');
			if (highResElement) {
				const rawSrc = highResElement.src;
				const isVideo = highResElement.tagName === 'SOURCE' || (rawSrc || '').endsWith('.mp4');
				const mediaInfo = { src: preferWimgForImages(rawSrc, isVideo), type: isVideo ? "video" : "image" };
				if (postId) mediaCache.set(postId, mediaInfo);
				return mediaInfo;
			}

			const metaImg = doc.querySelector('meta[property="og:image"]');
			if (metaImg) {
				const mediaInfo = { src: preferWimgForImages(metaImg.content, false), type: "image" };
				if (postId) mediaCache.set(postId, mediaInfo);
				return mediaInfo;
			}

			return null;
		} catch (err) {
			debugError("FastView Fetch Error:", err);
			return null;
		}
	};

	const getMediaSource = (pageUrl) => {
		const urlObj = new URL(pageUrl, window.location.origin);
		const postId = urlObj.searchParams.get("id");
		if (!postId) return fetchMediaSource(pageUrl);

		const cached = mediaCache.get(postId);
		if (cached) return Promise.resolve(cached);

		const inFlight = inFlightMedia.get(postId);
		if (inFlight) return inFlight;

		const requestPromise = fetchMediaSource(pageUrl).finally(() => {
			if (inFlightMedia.get(postId) === requestPromise) {
				inFlightMedia.delete(postId);
			}
		});
		inFlightMedia.set(postId, requestPromise);
		return requestPromise;
	};

	// ====================== Prefetch-Helfer ======================
	// Bilddaten vorladen (Browser-Cache); Videos standardmäßig ausgelassen
	const prefetchedImages = new Set();
	const prefetchBytes = (mediaInfo) => {
		if (!mediaInfo) return;
		if (mediaInfo.type === 'video' && !prefetchConfig.videoBytes) return;
		if (mediaInfo.type !== 'image') return;
		if (prefetchedImages.has(mediaInfo.src)) return;
		prefetchedImages.add(mediaInfo.src);

		const img = new Image();
		img.decoding = 'async';
		img.src = mediaInfo.src; // landet im HTTP-Cache -> Viewer öffnet sofort
	};

	const prefetchMedia = (pageUrl) => {
		getMediaSource(pageUrl)
		.then((info) => prefetchBytes(info))
		.catch((err) => debugError('Prefetch fehlgeschlagen:', scrub(pageUrl), err));
	};

	// Post-ID zuverlässig aus dem Thumbnail ableiten.
	// v5.0: span.thumb liegt NICHT in einem <a> -> Link zuerst als Kind suchen,
	// danach Eltern-Link, danach die ID am Container (p123 / post_123 / article).
	const getPostIdFromThumb = (thumb) => {
		if (!thumb) return null;
		const container = thumb.closest("span.thumb, .thumb, article, .post") || thumb;
		const idMatch = String(container.id || "").match(/\d+/);
		return idMatch ? idMatch[0] : null;
	};

	const resolvePageUrl = (thumb) => {
		if (!thumb) return null;

		const link =
			thumb.querySelector('a[href*="page=post"][href*="id="]') ||
			thumb.closest('a[href*="page=post"][href*="id="]') ||
			thumb.querySelector('a[href*="id="]') ||
			thumb.closest('a[href*="id="]');

		if (link?.href) {
			try {
				const url = new URL(link.href, location.origin);
				if (url.searchParams.has("id")) return url.href;
			} catch (err) {
				warn("Ungültiger Thumb-Link:", link.href, err);
			}
		}

		const id = getPostIdFromThumb(thumb);
		return id
			? `${location.origin}/index.php?page=post&s=view&id=${id}`
			: null;
	};

	// v5.0.1: Tag Hider++ setzt display:none am Thumb bzw. Favoriten-Wrapper,
	// die Site-Blacklist und das WebM-CSS blenden per CSS aus. checkVisibility
	// deckt beides ab; offsetParent ist der Fallback für ältere Browser.
	const isThumbHidden = (thumb) => {
		if (!thumb || !thumb.isConnected) return true;
		if (thumb.closest('[data-r34th-hider-hidden="1"], [hidden]')) return true;
		if (thumb.closest('[style*="display: none"], [style*="display:none"], [style*="visibility: hidden"], [style*="visibility:hidden"]')) {
			return true;
		}

		// Site-Blacklist: rule34 versteckt den Anker a#p<id> INNERHALB des
		// Thumbs per jQuery-.hide(); das <img> bleibt im DOM. Deshalb die
		// Medien-Nachfahren bis zum Thumb prüfen (wie features.js#isHiddenMedia).
		const media = thumb.matches('img, video')
			? [thumb]
			: Array.from(thumb.querySelectorAll('img, video'));
		for (const node of media) {
			if (node.tagName === 'IMG' && node.matches('img.blacklist-img, img[src*="blacklisted.png"]')) return true;
			for (let el = node; el && el !== thumb.parentElement; el = el.parentElement) {
				if (el.hasAttribute && el.hasAttribute('hidden')) return true;
				if (el.dataset && el.dataset.r34thHiderHidden === '1') return true;
				const style = (el.getAttribute && el.getAttribute('style')) || '';
				if (/display\s*:\s*none/i.test(style) || /visibility\s*:\s*hidden/i.test(style)) return true;
				if (el === thumb) break;
			}
		}

		if (typeof thumb.checkVisibility === 'function') {
			try {
				return !thumb.checkVisibility({ checkVisibilityCSS: true });
			} catch (err) {
				// Ältere Implementierungen kennen die Option nicht.
			}
		}
		return thumb.offsetParent === null;
	};

	const initFastImageView = (postList, content) => {
		const fastViewEl = document.createElement("div");
		fastViewEl.className = "image-view";
		fastViewEl.setAttribute("role", "dialog");
		fastViewEl.setAttribute("aria-modal", "true");

		const closeButton = document.createElement("button");
		closeButton.type = "button";
		closeButton.className = "close-button";
		closeButton.setAttribute("aria-label", "Viewer schließen");

		const errorText = document.createElement("div");
		errorText.className = "fastview-error";
		errorText.hidden = true;
		errorText.setAttribute("role", "status");

		let currentMedia = null;
		let currentType = null;
		let currentSrc = '';
		let currentPageUrl = '';
		let currentPostId = null;
		let currentThumb = null;
		let openRequestId = 0;

		let isViewerOpen = false;
		let fastViewStartX = 0;
		let fastViewStartY = 0;
		let isFastViewRightClickHeld = false;
		const dragTolerance = 15;

		let errorTimer = null;

		// Navigation: Throttle und Mausrad-Geste (Reset bei Session-Ende/Pause).
		let lastNavigateAt = 0;
		const NAVIGATE_THROTTLE_MS = 160;
		let wheelAccumulator = 0;
		let wheelIdleTimer = null;
		const resetWheelAccumulator = () => {
			wheelAccumulator = 0;
			clearTimeout(wheelIdleTimer);
			wheelIdleTimer = null;
		};

		// Hover-Prefetch Zustand
		let hoverTimer = null;
		let lastHoverThumb = null;

		fastViewEl.appendChild(closeButton);
		fastViewEl.appendChild(errorText);
		content.appendChild(fastViewEl);
		setVisibility(fastViewEl, false);

		// ---------- Fehleranzeige ----------
		const hideLoadError = () => {
			clearTimeout(errorTimer);
			errorTimer = null;
			errorText.hidden = true;
		};

		const showLoadError = () => {
			fastViewEl.classList.remove("loading");
			if (currentMedia) currentMedia.classList.add("fastview-media-loading");
			errorText.textContent = "Medium konnte nicht geladen werden – Ansicht wird geschlossen…";
			errorText.hidden = false;
			clearTimeout(errorTimer);
			errorTimer = setTimeout(() => {
				errorText.hidden = true;
				closeViewer();
			}, 1800);
		};

		// ---------- Galerie-Reihenfolge (Navigation & Nachbar-Prefetch) ----------
		// v5.0.1: Versteckte Posts bleiben als Anker in der Liste, werden bei der
		// Navigation aber übersprungen. So bleibt der offene Post navigierbar,
		// auch wenn Tag Hider++ ihn nachträglich ausblendet.
		const getNavItems = () => {
			const items = [];
			const byKey = new Map();

			document.querySelectorAll(selectors.thumb).forEach((el) => {
				const url = resolvePageUrl(el);
				if (!url) return;

				let postId = null;
				try {
					postId = new URL(url, location.origin).searchParams.get("id");
				} catch (err) {
					return;
				}

				const key = postId || url;
				const item = { el, url, postId, hidden: isThumbHidden(el) };
				const existing = byKey.get(key);

				if (!existing) {
					byKey.set(key, item);
					items.push(item);
					return;
				}

				// Ein sichtbares Duplikat gewinnt gegen ein früheres verstecktes
				// und wird an seiner eigenen DOM-Position einsortiert.
				if (existing.hidden && !item.hidden) {
					const existingIndex = items.indexOf(existing);
					if (existingIndex !== -1) items.splice(existingIndex, 1);
					byKey.set(key, item);
					items.push(item);
				}
			});

			return items;
		};

		const findNavIndex = (items) => {
			if (currentPostId) {
				const byId = items.findIndex((item) => item.postId === currentPostId);
				if (byId !== -1) return byId;
			}
			if (currentPageUrl) {
				const byUrl = items.findIndex((item) => item.url === currentPageUrl);
				if (byUrl !== -1) return byUrl;
			}
			if (currentThumb) {
				const byEl = items.findIndex((item) => item.el === currentThumb || item.el.contains(currentThumb));
				if (byEl !== -1) return byEl;
			}
			return -1;
		};

		// Nächster sichtbarer Post in Richtung; -1 am Anfang/Ende.
		const findNextVisibleIndex = (items, startIndex, direction) => {
			for (let i = startIndex + direction; i >= 0 && i < items.length; i += direction) {
				if (!items[i].hidden) return i;
			}
			return -1;
		};

		// ---------- Media-Element verwalten ----------
		// Bilder bekommen IMMER ein frisches <img> -> progressives Rendern
		// ab den ersten Bytes, erster Pixel deutlich schneller.
		// Videos bleiben wiederverwendet -> Abspielposition bleibt beim Wiederöffnen.
		const ensureMediaElement = (type, src) => {
			if (currentMedia && (currentType !== type || type === "image")) {
				if (currentMedia.tagName === "VIDEO") {
					currentMedia.pause();
					currentMedia.removeAttribute("src");
					currentMedia.load();
				} else {
					// v5.0: src leeren, damit ein laufender Download nicht weiterläuft
					currentMedia.removeAttribute("src");
				}
				currentMedia.remove();
				currentMedia = null;
				currentType = null;
				currentSrc = '';
			}

			if (!currentMedia) {
				const el = type === "video" ? document.createElement("video") : document.createElement("img");
				currentMedia = el;
				currentType = type;

				if (type === "image") {
					el.fetchPriority = 'high';
					el.decoding = 'async';
				} else {
					el.controls = true;
					el.autoplay = true;
					el.loop = true;
					el.volume = 0.15;
				}

				// Rück-Fallback wimg -> api-cdn (Primärhost ist wimg).
				// Nur EIN Swap pro Element (Bilder bekommen ohnehin frische <img>,
				// damit kann es keine Endlos-Loop geben).
				el.addEventListener("error", (e) => {
					const media = e.currentTarget;

					// Nur der aktuell angeforderte Post darf den Fehlerpfad auslösen –
					// ein noch ladendes, überholtes Medium (Navigation) wird ignoriert.
					if (!isViewerOpen || media !== currentMedia || media.dataset.fastviewRequest !== String(openRequestId)) return;

					// wimg -> api-cdn: genau ein Rettungsversuch pro Element.
					if (media.dataset.wimgFallback !== "1") {
						const fallbackUrl = String(media.src).replace("wimg.rule34.xxx", "api-cdn.rule34.xxx");
						if (fallbackUrl !== media.src) {
							media.dataset.wimgFallback = "1";
							log("wimg fehlgeschlagen, wechsle zu api-cdn Fallback…");
							media.src = fallbackUrl;
							return;
						}
					}

					// Kein Swap mehr möglich oder zweiter Fehler -> sichtbarer Fehlerpfad.
					showLoadError();
				});

				const showWhenReady = (e) => e.currentTarget.classList.remove("fastview-media-loading");
				el.addEventListener("load", showWhenReady);
				el.addEventListener("canplay", showWhenReady);

				fastViewEl.insertBefore(el, closeButton);
			}

			// Fehler nur für die aktuelle Anfrage werten (siehe error-Handler oben).
			currentMedia.dataset.fastviewRequest = String(openRequestId);

			if (currentSrc !== src) {
				if (type === "video") {
					// Video: ausblenden bis 'canplay' (Videos können nicht progressiv malen)
					currentMedia.classList.add("fastview-media-loading");
					currentSrc = src;
					currentMedia.src = src;
					currentMedia.load();
					currentMedia.play().catch((err) => debugError("Video play() abgefangen:", err));
				} else {
					// Bild: SOFORT sichtbar lassen -> Browser malt progressiv ab den ersten Bytes
					currentSrc = src;
					currentMedia.src = src;
				}
			} else {
				currentMedia.classList.remove("fastview-media-loading");
				if (type === "video") currentMedia.play().catch(() => {});
			}
		};

		// ---------- Nachbar-Prefetch ----------
		const prefetchNeighbors = (pageUrl) => {
			if (prefetchConfig.neighbors <= 0) return;

			const items = getNavItems();
			const index = items.findIndex((item) => item.url === pageUrl);
			if (index === -1) return;

			let cursor = index;
			for (let prefetched = 0; prefetched < prefetchConfig.neighbors; prefetched++) {
				cursor = findNextVisibleIndex(items, cursor, 1);
				if (cursor === -1) break;
				prefetchMedia(items[cursor].url);
			}
		};

		// ---------- Öffnen (Instant-Overlay, Latest-Wins) ----------
		const openMedia = async (pageUrl, thumbEl = null) => {
			const requestId = ++openRequestId;
			resetWheelAccumulator();
			currentPageUrl = pageUrl;
			currentThumb = thumbEl || null;
			try {
				currentPostId = new URL(pageUrl, location.origin).searchParams.get("id");
			} catch (err) {
				currentPostId = null;
			}

			// Overlay sofort zeigen: kein Warten auf API/HTML, kein alter Post sichtbar
			hideLoadError();
			setVisibility(fastViewEl, true);
			isViewerOpen = true;
			fastViewEl.classList.add("loading");
			document.body.style.overflow = "hidden";
			document.documentElement.style.overflow = "hidden";

			if (currentMedia) {
				if (currentMedia.tagName === "VIDEO") currentMedia.pause();
				currentMedia.classList.add("fastview-media-loading");
			}

			try {
				const mediaInfo = await getMediaSource(pageUrl);

				// Ein neuerer Klick/Close hat diese Anfrage überholt -> verwerfen
				if (requestId !== openRequestId) return;
				if (!mediaInfo) throw new Error("Keine Media-Quelle gefunden");

				ensureMediaElement(mediaInfo.type, mediaInfo.src);
				fastViewEl.classList.remove("loading");
				prefetchNeighbors(pageUrl);
			} catch (err) {
				if (requestId !== openRequestId) return;
				debugError("Error in openMedia:", err);
				showLoadError();
			}
		};

		// ---------- Schließen ----------
		const closeViewer = () => {
			openRequestId++;
			resetWheelAccumulator();
			lastNavigateAt = 0;
			hideLoadError();
			fastViewEl.classList.remove("loading");
			setVisibility(fastViewEl, false);
			isViewerOpen = false;
			document.body.style.overflow = "";
			document.documentElement.style.overflow = "";
			if (currentMedia) {
				if (currentMedia.tagName === "VIDEO") currentMedia.pause();
				currentMedia.classList.remove("fastview-media-loading");
			}
			currentThumb = null;
		};

		// ---------- Navigation (Pfeiltasten + Mausrad) ----------
		const navigate = (direction) => {
			if (!isViewerOpen) return;

			const items = getNavItems();
			if (!items.length) return;

			const index = findNavIndex(items);
			if (index === -1) return;

			// Der offene Post bleibt Bezugspunkt, auch wenn Tag Hider++ ihn
			// nachträglich ausblendet: von dort zum nächsten sichtbaren Post.
			// Das gilt für ausgeblendete Thumbs; wird der Thumb aus dem DOM
			// entfernt, gibt es keine Position mehr.
			const targetIndex = findNextVisibleIndex(items, index, direction);
			if (targetIndex === -1) return; // am Anfang/Ende nicht umbrechen
			openMedia(items[targetIndex].url, items[targetIndex].el);
		};

		const requestNavigation = (direction) => {
			const now = Date.now();
			if (now - lastNavigateAt < NAVIGATE_THROTTLE_MS) return;
			lastNavigateAt = now;
			navigate(direction);
		};

		// ---------- Hover-Prefetch (optional) ----------
		const onThumbMouseOver = (e) => {
			if (!prefetchConfig.hover) return;
			const thumb = e.target.closest(selectors.thumb);
			if (!thumb || !postList.contains(thumb)) return;
			if (thumb === lastHoverThumb) return; // Wechsel zwischen Kind-Elementen desselben Thumbs

			clearTimeout(hoverTimer);
			lastHoverThumb = thumb;

			hoverTimer = setTimeout(() => {
				const pageUrl = resolvePageUrl(thumb);
				if (pageUrl) prefetchMedia(pageUrl);
			}, prefetchConfig.hoverDelay);
		};

		const onThumbMouseOut = (e) => {
			const thumb = e.target.closest(selectors.thumb);
			if (!thumb || thumb !== lastHoverThumb) return;
			// Nicht abbrechen, wenn nur zwischen Kindern desselben Thumbnails gewechselt wird
			if (e.relatedTarget && thumb.contains(e.relatedTarget)) return;

			clearTimeout(hoverTimer);
			hoverTimer = null;
			lastHoverThumb = null;
		};

		postList.addEventListener("mouseover", onThumbMouseOver);
		postList.addEventListener("mouseout", onThumbMouseOut);

		// ---------- ScrollAnywhere-Logik ----------
		const onPostListMouseDown = (e) => {
			if (e.button === 2) {
				const thumb = e.target.closest(selectors.thumb);
				if (thumb && postList.contains(thumb)) {
					isFastViewRightClickHeld = true;
					fastViewStartX = e.clientX;
					fastViewStartY = e.clientY;

					// API-Call BEIM DRÜCKEN starten -> Antwort ist beim Loslassen meist schon da
					if (prefetchConfig.rightMouseDown) {
						const pageUrl = resolvePageUrl(thumb);
						if (pageUrl) prefetchMedia(pageUrl);
					}
				}
			}
		};

		const onPostListMouseUp = (e) => {
			if (e.button === 2 && isFastViewRightClickHeld) {
				isFastViewRightClickHeld = false;

				const thumb = e.target.closest(selectors.thumb);
				if (!thumb) return;

				const diffX = Math.abs(e.clientX - fastViewStartX);
				const diffY = Math.abs(e.clientY - fastViewStartY);

				if (diffX < dragTolerance && diffY < dragTolerance) {
					e.stopPropagation();
					// v5.0: kein Cooldown-Drop mehr – der zuletzt geklickte Post gewinnt.
					const pageUrl = resolvePageUrl(thumb);
					if (pageUrl) openMedia(pageUrl, thumb);
				}
			}
		};

		const onPostListContextMenu = (e) => {
			const thumb = e.target.closest(selectors.thumb);
			if (!thumb) return;
			const diffX = Math.abs(e.clientX - fastViewStartX);
			const diffY = Math.abs(e.clientY - fastViewStartY);
			if (diffX < dragTolerance && diffY < dragTolerance) {
				e.preventDefault();
			}
		};

		postList.addEventListener("mousedown", onPostListMouseDown);
		postList.addEventListener("mouseup", onPostListMouseUp);
		postList.addEventListener("contextmenu", onPostListContextMenu);

		// ---------- Overlay-Events ----------
		closeButton.addEventListener("click", closeViewer);

		const onDocumentKeyDown = (e) => {
			if (e.key === "Escape") {
				if (isViewerOpen) closeViewer();
				return;
			}

			if (!isViewerOpen) return;
			if (e.altKey || e.ctrlKey || e.metaKey) return;

			const target = e.target;
			if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable)) return;

			// ←/→/↑/↓ = vorheriger/nächster Post; PageUp/PageDown bleiben absichtlich frei.
			if (e.key === "ArrowRight" || e.key === "ArrowDown") {
				e.preventDefault();
				e.stopPropagation();
				requestNavigation(1);
			} else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
				e.preventDefault();
				e.stopPropagation();
				requestNavigation(-1);
			}
		};
		document.addEventListener("keydown", onDocumentKeyDown);

		const onWindowMouseMove = (e) => {
			if (isViewerOpen && isFastViewRightClickHeld) {
				e.stopImmediatePropagation();
			}
		};
		window.addEventListener("mousemove", onWindowMouseMove, { capture: true, passive: false });

		const onOverlayMouseDown = (e) => {
			if (e.button === 2) {
				isFastViewRightClickHeld = true;
				fastViewStartX = e.clientX;
				fastViewStartY = e.clientY;
				e.stopPropagation();
			}
		};

		const onOverlayMouseUp = (e) => {
			if (e.button === 2 && isFastViewRightClickHeld) {
				isFastViewRightClickHeld = false;
				const diffX = Math.abs(e.clientX - fastViewStartX);
				const diffY = Math.abs(e.clientY - fastViewStartY);
				if (diffX < dragTolerance && diffY < dragTolerance) {
					setTimeout(closeViewer, 0);
				}
			}
		};

		const onOverlayContextMenu = (e) => {
			e.preventDefault();
			e.stopPropagation();
		};

		// Mausrad: runter = nächster Post, hoch = vorheriger.
		// deltaMode wird auf Pixel normalisiert; kleine Trackpad-Deltas sammeln sich.
		const onOverlayWheel = (e) => {
			e.preventDefault();
			e.stopPropagation();
			if (!isViewerOpen) return;

			const factor = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1;
			const raw = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * factor;
			if (!raw) return;

			if (wheelAccumulator && Math.sign(wheelAccumulator) !== Math.sign(raw)) {
				wheelAccumulator = 0;
			}
			wheelAccumulator += raw;

			// Nur eine zusammenhängende Geste akkumuliert (Pause = neue Geste).
			clearTimeout(wheelIdleTimer);
			wheelIdleTimer = setTimeout(resetWheelAccumulator, 220);

			if (Math.abs(wheelAccumulator) < 40) return;

			const direction = wheelAccumulator > 0 ? 1 : -1;
			wheelAccumulator = 0;
			requestNavigation(direction);
		};

		const onOverlayClick = (e) => {
			if (
				e.target === fastViewEl ||
				(currentMedia && currentMedia.tagName === "IMG" && currentMedia.contains(e.target))
			) {
				// Kein Close, wenn in der Wartezeit bereits weitergeblättert wurde.
				const requestAtClick = openRequestId;
				setTimeout(() => {
					if (isViewerOpen && openRequestId === requestAtClick) closeViewer();
				}, 100);
			}
		};

		fastViewEl.addEventListener("mousedown", onOverlayMouseDown);
		fastViewEl.addEventListener("mouseup", onOverlayMouseUp);
		fastViewEl.addEventListener("contextmenu", onOverlayContextMenu);
		fastViewEl.addEventListener("wheel", onOverlayWheel, { passive: false });
		fastViewEl.addEventListener("click", onOverlayClick, { passive: true });
	};

	const init = async () => {
		GM_addStyle(getStylesheet());
		initFastImageView(document.body, document.body);
	};

	init();
})();
