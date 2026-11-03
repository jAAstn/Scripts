// ==UserScript==
// @name         R34 FastView++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      4.9.5
// @icon         https://i.imgur.com/m2kIFiy.png
// @description  FastView mit direkter API-Nutzung für Source-Bilder (gepatcht + Preloading + progressives Bild-Rendering + wimg-First-Bildhost)
// @match        https://rule34.xxx/index.php?*
// @connect      *
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(async function() {
	'use strict';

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
					thumb: ".post-preview:not([data-tags*='video']) img, .thumbnail-preview img, .preview, .image-list, img",
					firstPosts: ":where(.thumb, article.post-preview, .thumbnail-preview):not(:where(:nth-child(3) ~ *))",
					tags: "[class*='tag-type'] a:not([href*='://']), .search-tag",
					paginator: "#paginator, .paginator",
					pages: "#paginator a, .paginator .numbered-page a, .arrow a",
					postList: "#post-list, #c-posts, .thumbnail-container, .image-list, #favorites-search-gallery-content, #content",
				},
			},
		},
	};

	const API_KEY = GM_getValue('apiKey', 'df635ee14f0702f7ec17ca9cc26c866cdcb1b7cec6a83797abb9b36a75324b1085aea48d4f6dafec920719e053dd856e9e0ad1bb667872146e06d97c36c53e0f');
	const USER_ID = GM_getValue('userId', '5598646');

	// ====================== Prefetch-Einstellungen ======================
	// GETUNT (Performance-Modus):
	// - neighbors: 0 -> keine Bandbreiten-Konkurrenz mit dem aktuell geöffneten Medium
	// - rightMouseDown bleibt an -> größter echter Geschwindigkeits-Hebel
	const prefetchConfig = {
		rightMouseDown: true,  // API-Call schon beim Drücken der rechten Maustaste starten
		hover: false,          // Hover-Prefetch (optional, mehr API-Traffic)
		hoverDelay: 300,       // ms, bevor ein Hover-Prefetch feuert
		neighbors: 0,          // GETUNT: war 2 -> bremst das aktuelle Bild; 1 wenn du fast immer weiterblätterst
		maxScan: 6,            // max. DOM-Elemente nach rechts durchsuchen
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
	// v4.9.5: Bilder werden PROAKTIV über wimg.rule34.xxx geladen.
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

			if (postId) {
				try {
					const apiUrl = `https://api.rule34.xxx/index.php?page=dapi&s=post&q=index&id=${postId}&json=1&api_key=${API_KEY}&user_id=${USER_ID}`;
					const jsonResponse = await smartFetch(apiUrl, true);

					if (Array.isArray(jsonResponse) && jsonResponse.length > 0) {
						let fileUrl = jsonResponse[0].file_url;
						const isVideo = /\.(mp4|webm|mov)$/i.test(fileUrl);
						fileUrl = preferWimgForImages(fileUrl, isVideo);
						const mediaInfo = { src: fileUrl, type: isVideo ? "video" : "image" };
						mediaCache.set(postId, mediaInfo);
						return mediaInfo;
					}
				} catch (apiErr) {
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

	// Post-ID zuverlässig aus Thumbnail ableiten (Gallery v1.22 Fix)
	const resolvePageUrl = (thumb) => {
		const link = thumb.closest("a");
		const href = link?.href;
		if (href) {
			const url = new URL(href, location.origin);
			if (url.searchParams.has("id")) return url.href;
		}
		const container = thumb.closest(".post, .thumb, article");
		const idMatch = container ? String(container.id).match(/\d+/) : null;
		return idMatch
			? `${location.origin}/index.php?page=post&s=view&id=${idMatch[0]}`
			: null;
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

		let currentMedia = null;
		let currentType = null;
		let currentSrc = '';
		let isLoading = false;
		let lastClick = 0;
		const cooldown = 150;

		let openRequestId = 0;

		let isViewerOpen = false;
		let fastViewStartX = 0;
		let fastViewStartY = 0;
		let isFastViewRightClickHeld = false;
		const dragTolerance = 15;

		// Hover-Prefetch Zustand
		let hoverTimer = null;
		let lastHoverThumb = null;

		fastViewEl.appendChild(closeButton);
		content.appendChild(fastViewEl);
		setVisibility(fastViewEl, false);

		// ---------- Media-Element verwalten ----------
		// v4.9.3 FIX: Bilder bekommen IMMER ein frisches <img> -> progressives Rendern
		// ab den ersten Bytes (wie in v4.7.2), erster Pixel deutlich schneller.
		// Videos bleiben wiederverwendet -> Abspielposition bleibt beim Wiederöffnen.
		const ensureMediaElement = (type, src) => {
			if (currentMedia && (currentType !== type || type === "image")) {
				if (currentMedia.tagName === "VIDEO") {
					currentMedia.pause();
					currentMedia.removeAttribute("src");
					currentMedia.load();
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

				// v4.9.4: Rück-Fallback wimg -> api-cdn (Primärhost ist jetzt wimg).
				// Nur EIN Swap pro Element (Bilder bekommen ohnehin frische <img>,
				// damit kann es keine Endlos-Loop geben).
				el.addEventListener("error", (e) => {
					const media = e.currentTarget;
					if (media.dataset.wimgFallback === "1") return;
					const fallbackUrl = String(media.src).replace("wimg.rule34.xxx", "api-cdn.rule34.xxx");
					if (fallbackUrl !== media.src) {
						media.dataset.wimgFallback = "1";
						log("wimg fehlgeschlagen, wechsle zu api-cdn Fallback…");
						media.src = fallbackUrl;
					}
				});

				const showWhenReady = (e) => e.currentTarget.classList.remove("fastview-media-loading");
				el.addEventListener("load", showWhenReady);
				el.addEventListener("canplay", showWhenReady);

				fastViewEl.insertBefore(el, closeButton);
			}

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

		// ---------- Öffnen (lädt Nachbarn vor) ----------
		const openMedia = async (pageUrl) => {
			if (isLoading) return;
			isLoading = true;
			const requestId = ++openRequestId;

			try {
				const mediaInfo = await getMediaSource(pageUrl);

				if (requestId !== openRequestId) return;
				if (!mediaInfo) throw new Error("No media found");

				ensureMediaElement(mediaInfo.type, mediaInfo.src);

				setVisibility(fastViewEl, true);
				isViewerOpen = true;

				document.body.style.overflow = "hidden";
				document.documentElement.style.overflow = "hidden";

				// Nach rechts benachbarte Thumbnails vorbereiten
				if (prefetchConfig.neighbors > 0) {
					prefetchNeighbors(pageUrl);
				}
			} catch (err) {
				debugError("Error in openMedia:", err);
			} finally {
				isLoading = false;
			}
		};

		// ---------- Nachbar-Prefetch ----------
		const prefetchNeighbors = (pageUrl) => {
			const postId = new URL(pageUrl, location.origin).searchParams.get("id");
			if (!postId) return;

			// Grid-Element des aktuell offenen Posts finden
			const currentEl = document.querySelector(`.post[id$='${postId}'], .thumb[id$='${postId}'], article[id$='${postId}']`);
			if (!currentEl) return;

			let sibling = currentEl.nextElementSibling;
			let scanned = 0;
			let done = 0;

			while (sibling && scanned < prefetchConfig.maxScan && done < prefetchConfig.neighbors) {
				scanned++;
				const nextThumb = sibling.matches(selectors.thumb)
					? sibling
					: sibling.querySelector(selectors.thumb);
				if (nextThumb) {
					const url = resolvePageUrl(nextThumb);
					if (url) {
						prefetchMedia(url);
						done++;
					}
				}
				sibling = sibling.nextElementSibling;
			}
		};

		// ---------- Schließen ----------
		const closeViewer = () => {
			openRequestId++;
			setVisibility(fastViewEl, false);
			isViewerOpen = false;
			document.body.style.overflow = "";
			document.documentElement.style.overflow = "";
			if (currentMedia && currentMedia.tagName === "VIDEO") {
				currentMedia.pause();
			}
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
					const now = Date.now();
					if (now - lastClick >= cooldown) {
						lastClick = now;

						const pageUrl = resolvePageUrl(thumb);
						if (pageUrl) openMedia(pageUrl);
					}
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
			if (e.key === "Escape" && isViewerOpen) closeViewer();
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

		const onOverlayWheel = (e) => {
			e.preventDefault();
			e.stopPropagation();
		};

		const onOverlayClick = (e) => {
			if (
				e.target === fastViewEl ||
				(currentMedia && currentMedia.tagName === "IMG" && currentMedia.contains(e.target))
			) {
				setTimeout(closeViewer, 100);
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