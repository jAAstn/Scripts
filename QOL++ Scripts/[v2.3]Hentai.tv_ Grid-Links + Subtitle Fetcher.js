// ==UserScript==
// @name         Hentai.tv: Grid-Links + Subtitle Fetcher
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2.3.0
// @description  Ersetzt Video-Buttons auf Hentai.tv durch echte Links zu /hentai/<slug>, findet .srt/.vtt/.ass-URLs (auch in Iframes, Base64-Parametern und octet-stream-Responses) zum Herunterladen und blendet Werbung sowie unnötige Bereiche per eigenem CSS aus.
// @match        https://hentai.tv/*
// @match        https://www.hentai.tv/*
// @match        https://nhplayer.com/*
// @run-at       document-start
// @grant        unsafeWindow
// @grant        GM_xmlhttpRequest
// @connect      cdn.htstreaming.com
// @connect      *
// @icon         https://i.imgur.com/NfSOc91.png
// @tag          Eigene Scripts
// ==/UserScript==

(() => {
	'use strict';

	// Direkt im Seitenkontext arbeiten, damit React-Fiber-Interna sichtbar sind
	// und die Netzwerk-Hooks tatsächlich die Aufrufe der Seite abfangen.
	const pageWindow =
		  typeof unsafeWindow !== 'undefined' && unsafeWindow.document
	? unsafeWindow
	: window;
	const { document } = pageWindow;
	const isTopFrame = pageWindow.top === pageWindow.self;

	function onReady(fn) {
		if (document.readyState === 'loading') {
			document.addEventListener('DOMContentLoaded', fn, { once: true });
		} else {
			fn();
		}
	}

	/* ======================================================================
	 * Werbe-Controller blockieren
	 *
	 * Der Werbe-Controller (goCtrl) entführt Klicks auf Karten und Links und
	 * navigiert die Seite dabei manchmal auf eine Werbe-URL. Wenn diese URL
	 * nicht lädt, bleibt nur die Fehlerseite "This page couldn't load" übrig.
	 * Ein nicht beschreibbares window.goCtrl verhindert den Start des Controllers.
	 * ==================================================================== */

	function blockAdController() {
		if (!/(^|\.)hentai\.tv$/i.test(pageWindow.location.hostname)) return;
		try {
			Object.defineProperty(pageWindow, 'goCtrl', {
				configurable: false,
				get: () => undefined,
				set: () => {},
			});
		} catch {
			// Eigenschaft existiert bereits: nichts ändern.
		}
	}

	/* ======================================================================
	 * Teil 1: Untertitel-URL-Finder & Fetcher
	 * ==================================================================== */

	const SUB_URL_REGEX = /https?:\/\/[^\s"'<>\\&]+\.(?:srt|vtt|ass)(?:\?[^\s"'<>\\&]*)?/gi;
	const BASE64_PARAM_REGEX = /[?&]s=([A-Za-z0-9%+/=_-]+)/g;
	const MSG_TYPE = 'TM_SUB_URL_FOUND';
	const foundUrls = new Set();

	function tryDecodeBase64Url(encoded) {
		if (!encoded) return null;
		try {
			const normalized = decodeURIComponent(encoded).replace(/-/g, '+').replace(/_/g, '/');
			const padded = normalized + '='.repeat((4 - (normalized.length % 4)) % 4);
			const decoded = atob(padded);
			if (/^https?:\/\//i.test(decoded)) {
				return decoded;
			}
		} catch {
			// Kein gültiges Base64-URL-Payload
		}
		return null;
	}

	function registerUrl(rawUrl) {
		if (typeof rawUrl !== 'string' || !rawUrl.trim()) return;
		try {
			const resolved = new URL(rawUrl.trim(), pageWindow.location.href).href;
			if (foundUrls.has(resolved)) return;
			foundUrls.add(resolved);
			console.info('[SubFetcher] Gefundene Untertitel-URL:', resolved);

			if (!isTopFrame) {
				pageWindow.top.postMessage({ type: MSG_TYPE, url: resolved }, '*');
			}
		} catch {
			// Ungültige URL ignorieren
		}
	}

	function scanString(text) {
		if (typeof text !== 'string' || !text) return;
		// HTML-escaped Parameter (z. B. data-id="...&amp;s=...") wieder lesbar machen
		text = text.replace(/&amp;/g, '&').replace(/&#0*38;/g, '&');

		const directMatches = text.match(SUB_URL_REGEX);
		if (directMatches) {
			directMatches.forEach(registerUrl);
		}

		let match;
		BASE64_PARAM_REGEX.lastIndex = 0;
		while ((match = BASE64_PARAM_REGEX.exec(text)) !== null) {
			const decodedUrl = tryDecodeBase64Url(match[1]);
			if (decodedUrl) {
				registerUrl(decodedUrl);
			}
		}
	}

	function scanCurrentLocationAndDom() {
		scanString(pageWindow.location.href);

		document.querySelectorAll('iframe[src], track[src], source[src]').forEach((el) => {
			const src = el.getAttribute('src');
			if (src) scanString(src);
		});

		const html = document.documentElement?.innerHTML || '';
		if (html) {
			scanString(html);
		}
	}

	function hookNetwork() {
		const win = pageWindow;
		const originalFetch = win.fetch;
		if (typeof originalFetch === 'function') {
			win.fetch = async (...args) => {
				const reqUrl = typeof args[0] === 'string' ? args[0] : args[0]?.url || '';
				if (reqUrl) scanString(reqUrl);

				const response = await originalFetch.apply(win, args);
				try {
					const finalUrl = response.url || reqUrl;
					if (finalUrl) scanString(finalUrl);

					const ct = response.headers.get('content-type') || '';
					if (/\.(srt|vtt|ass)(\?|$)/i.test(finalUrl) || /octet-stream|text|json|javascript|mpegurl/i.test(ct)) {
						response.clone().text().then(scanString).catch(() => {});
					}
				} catch {
					// Klonen ignorieren
				}
				return response;
			};
		}

		const XHR = win.XMLHttpRequest;
		const originalOpen = XHR.prototype.open;
		const originalSend = XHR.prototype.send;

		XHR.prototype.open = function (method, url, ...rest) {
			this._tmUrl = typeof url === 'string' ? url : String(url);
			if (this._tmUrl) scanString(this._tmUrl);
			return originalOpen.call(this, method, url, ...rest);
		};

		XHR.prototype.send = function (...args) {
			this.addEventListener('load', () => {
				try {
					if (this.responseURL) scanString(this.responseURL);
					if (this.responseType === '' || this.responseType === 'text') {
						scanString(this.responseText);
					}
				} catch {
					// Response nicht als Text lesbar
				}
			});
			return originalSend.apply(this, args);
		};
	}

	function fetchTextViaGM(url) {
		return new Promise((resolve, reject) => {
			GM_xmlhttpRequest({
				method: 'GET',
				url,
				headers: {
					Referer: pageWindow.location.href,
				},
				timeout: 10000,
				onload(res) {
					if (res.status >= 200 && res.status < 300 && typeof res.responseText === 'string') {
						resolve(res.responseText);
					} else {
						reject(new Error(`HTTP ${res.status} für ${url}`));
					}
				},
				onerror() {
					reject(new Error(`Netzwerkfehler bei ${url}`));
				},
				ontimeout() {
					reject(new Error(`Timeout bei ${url}`));
				},
			});
		});
	}

	function triggerDownload(content, filename) {
		const blob = new Blob([content], { type: 'application/x-subrip;charset=utf-8' });
		const blobUrl = URL.createObjectURL(blob);
		const a = document.createElement('a');
		a.href = blobUrl;
		a.download = filename;
		(document.body || document.documentElement).append(a);
		a.click();
		a.remove();
		setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
	}

	async function downloadAllFound() {
		scanCurrentLocationAndDom();
		const urls = [...foundUrls];

		for (let i = 0; i < urls.length; i += 1) {
			const targetUrl = urls[i];
			try {
				const text = await fetchTextViaGM(targetUrl);
				const parsed = new URL(targetUrl);
				const rawFile = decodeURIComponent(parsed.pathname.split('/').pop() || `subtitle_${i + 1}.srt`);
				const safeFile = rawFile.replace(/[\\/:*?"<>|]+/g, '_');
				triggerDownload(text, safeFile);
			} catch (err) {
				console.error('[SubFetcher] Fehler beim Laden:', targetUrl, err);
			}
		}
	}

	/* ======================================================================
	 * Teil 2: Grid-Karten als echte Links (nur im Hauptfenster)
	 * ==================================================================== */

	const INSTANCE_KEY = '__htvGridLinksRestored__';
	const LINKABLE_BUTTON_SELECTOR = [
		'button.card',
		'button.cw-card',
		'button.side-row',
		'button.upnext',
		'button.board-row',
		'button.notif-row',
		'button.cmd-row',
	].join(', ');

	function initGridLinks() {
		if (pageWindow[INSTANCE_KEY]) {
			pageWindow[INSTANCE_KEY].scan();
			return;
		}

		// Die Funktion wird bewusst im Seitenkontext erzeugt: Nur dort sind die von
		// React gesetzten __reactFiber$-Properties am DOM-Element sichtbar.
		//
		// Wichtig: Die Karte bleibt im DOM. React braucht den Button, um die Liste
		// später neu zu rendern (z. B. beim Wechsel Grid -> Liste). Würde man den
		// Button ersetzen, stürzt React beim nächsten Rendern ab. Deshalb bekommt
		// die Karte nur einen unsichtbaren Link, der genau darüber liegt.
		const decorateCardWithLink = pageWindow.Function('card', `
    if (
      !card.isConnected ||
      card.localName !== 'button' ||
      card.querySelector('[data-htv-grid-link]')
    ) return false;

    const fiberKey = Object.keys(card).find(key => key.startsWith('__reactFiber$'));
    const fiber = fiberKey ? card[fiberKey] : null;
    let video = null;
    const seen = new WeakSet();

    const isVideo = value => (
      value &&
      typeof value === 'object' &&
      typeof value.slug === 'string' &&
      value.slug.trim()
    );

    // Card, Continue Watching, Up Next, Sidebar und Notifications reichen das
    // Videoobjekt als "v" an ihre Poster-Komponente weiter. Deshalb suchen wir
    // zuerst innerhalb des gerenderten React-Elementbaums nach genau diesem
    // Video und verwechseln z. B. die Sidebar nicht mit dem aktuellen Video.
    const findVideo = (value, depth = 0) => {
      if (depth > 12 || !value || typeof value !== 'object' || seen.has(value)) {
        return null;
      }
      seen.add(value);
      if (isVideo(value)) return value;

      if (Array.isArray(value)) {
        for (const child of value) {
          const match = findVideo(child, depth + 1);
          if (match) return match;
        }
        return null;
      }

      const props =
        value.props && typeof value.props === 'object' ? value.props : value;
      if (!props || typeof props !== 'object') return null;
      if (isVideo(props.v)) return props.v;
      if (isVideo(props.video)) return props.video;
      if (isVideo(props.item)) return props.item;
      return findVideo(props.children, depth + 1);
    };

    video = findVideo(fiber && fiber.memoizedProps);

    // Die Karten-Komponente übergibt das Video als "v" an den Button.
    if (!video && fiber && fiber.return && fiber.return.memoizedProps) {
      const parentProps = fiber.return.memoizedProps;
      if (isVideo(parentProps.v)) video = parentProps.v;
      else if (isVideo(parentProps.video)) video = parentProps.video;
      else if (isVideo(parentProps.item)) video = parentProps.item;
    }

    if (!video) return false;

    const slug = video.slug.trim();
    const link = document.createElement('a');

    link.className = 'htv-card-link';
    link.setAttribute('href', '/hentai/' + encodeURIComponent(slug));
    link.setAttribute('data-htv-grid-link', '');
    link.setAttribute('data-htv-slug', slug);
    link.setAttribute(
      'aria-label',
      String(video.title || slug) + (video.ep ? ', Episode ' + video.ep : ''),
    );
    // Der Klick gehört dem Link, nicht der React-Karte darunter.
    link.addEventListener('click', event => event.stopPropagation());

    if (getComputedStyle(card).position === 'static') {
      card.style.position = 'relative';
    }
    card.appendChild(link);
    return true;
  `);

		function getLinkableButtons(root) {
			if (
				root.nodeType !== pageWindow.Node.ELEMENT_NODE &&
				root.nodeType !== pageWindow.Node.DOCUMENT_NODE &&
				root.nodeType !== pageWindow.Node.DOCUMENT_FRAGMENT_NODE
			) {
				return [];
			}

			const buttons = [];
			if (
				root.nodeType === pageWindow.Node.ELEMENT_NODE &&
				root.matches(LINKABLE_BUTTON_SELECTOR)
			) {
				buttons.push(root);
			}
			buttons.push(...root.querySelectorAll(LINKABLE_BUTTON_SELECTOR));
			return buttons;
		}

		const pendingRoots = new Set();
		let scanScheduled = false;

		function scan(root = document) {
			pendingRoots.add(root);
			if (scanScheduled) return;
			scanScheduled = true;

			pageWindow.requestAnimationFrame(() => {
				scanScheduled = false;
				const roots = [...pendingRoots];
				pendingRoots.clear();
				const buttons = new Set();

				for (const pendingRoot of roots) {
					for (const button of getLinkableButtons(pendingRoot)) buttons.add(button);
				}
				for (const button of buttons) decorateCardWithLink(button);
			});
		}

		const observer = new pageWindow.MutationObserver((mutations) => {
			for (const mutation of mutations) {
				for (const node of mutation.addedNodes) scan(node);
				// Wurde der Link von React entfernt, Karte erneut prüfen.
				if (mutation.removedNodes.length) scan(mutation.target);
			}
		});

		observer.observe(document.documentElement, {
			childList: true,
			subtree: true,
		});

		pageWindow[INSTANCE_KEY] = { scan, observer, version: '2.3.0' };
		scan();

		// Die React-Fasern hängen erst nach der Hydration an den Karten. Darum
		// in den ersten Sekunden ein paar Mal erneut prüfen.
		let retries = 0;
		const retryTimer = pageWindow.setInterval(() => {
			scan();
			retries += 1;
			if (retries >= 10) pageWindow.clearInterval(retryTimer);
		}, 500);
	}

	/* ======================================================================
	 * Seite gestalten (ehemals Stylus) inkl. Player füllt den Bereich aus
	 * ==================================================================== */

	const STYLE_ID = 'htv-custom-style';
	const PAGE_CSS = `
.ad-bar,
.side-ad-body,
.aigen,
section.comments-wrap,
.footer,
.promo--isad,
section.seo.seo--genre,
section.seo,
.genre-hero {
	display: none !important;
}
.side-list,
.side-list--scroll {
	scrollbar-width: thin;
	scrollbar-color: var(--line) transparent;
	max-height: none !important;
	height: auto !important;
	padding-right: 5px;
	overflow-y: auto;
	gap: 0px !important;
}
.watch-side {
	flex-direction: column;
	gap: 0px !important;
	display: flex;
}
.sidebar--mini {
	align-items: center;
	max-width: 74px;
}
.sidebar {
    top: calc(64px + var(--promo-h,0px));
    height: 100% !important;
    border-right: 1px solid var(--line);
    scrollbar-width: thin;
    flex-direction: column;
    flex-shrink: 0;
    gap: 4px !important;
    width: 130px;
	max-width: 130px !important;
    padding: 5px 5px !important;
    display: flex;
    position: sticky;
    overflow: unset !important;
}
.nav-item {
    width: 100%;
    color: var(--txt-2);
    border-radius: 11px;
    align-items: center;
    gap: 13px;
    padding: 10px 12px;
    font-size: 14.5px;
    font-weight: 500;
    transition: color .14s;
    display: flex;
    position: relative;
}
.feed-ad.feed-ad--leaderboard {
	display: none !important;
}
.page--watch {
    gap: 5px !important;
}
.nav-sect,
.nav-item--sm {
    display: none !important;
}
.nav-group {
    flex-direction: column;
    gap: 0px;
    display: flex;
    margin-right: -3px;
}
/* */
.watch-actions > button:nth-child(4),
button.act-btn.act-btn--muted {
	display: none !important;
}
.watch-actions > [data-htv-sub-download] {
	display: inline-flex !important;
	align-items: center;
	gap: 6px;
}
.watch-head {
	margin-top: 5px !important;
	gap: 6px !important;
}
/* Kein Abstand links: Video beginnt direkt an der Sidebar */
.content {
	padding: 3px 36px 5px 3px !important;
}

/* Unsichtbarer Link über der Karte: echte Links, ohne React zu stören */
.card,
.cw-card,
.side-row,
.upnext,
.board-row,
.notif-row,
.cmd-row {
	position: relative;
}
a[data-htv-grid-link] {
	position: absolute;
	inset: 0;
	z-index: 5;
	border-radius: inherit;
}

/* Werbung im Player-Bereich auf allen Größen ausblenden */
.watch-main > .feed-ad {
	display: none !important;
}

/* Player / iframe füllt den ganzen Bereich aus (Seite: .watch-main > .player > iframe) */
.player {
	width: 100% !important;
	max-width: 100% !important;
	aspect-ratio: 16 / 9;
	height: auto !important;
	min-height: 0 !important;
	max-height: none !important;
	border: 0 !important;
	border-radius: 0px !important;
	padding: 0 !important;
	margin: 0 !important;
	position: relative;
	overflow: hidden;
}
.player > iframe,
.player iframe,
.player > video,
.player video {
	position: absolute !important;
	top: 0 !important;
	left: 0 !important;
	right: 0 !important;
	bottom: 0 !important;
	inset: 0 !important;
	width: 100% !important;
	height: 100% !important;
	max-width: none !important;
	max-height: none !important;
	margin: 0 !important;
	border: 0 !important;
	display: block !important;
	z-index: 3;
}

@media (max-width: 760px) {
	.content {
		padding: 20px 16px 60px !important;
	}
}
`;

	/* nhplayer.com: Player, Vorschau und Video sollen die ganze Fläche ausfüllen */
	const NH_STYLE_ID = 'htv-nhplayer-style';
	const NH_CSS = `
html, body, .frame {
	width: 100% !important;
	height: 100% !important;
	margin: 0 !important;
	padding: 0 !important;
	overflow: hidden !important;
}
#player, .jwplayer, .jw-media, .jw-media video {
	width: 100% !important;
	height: 100% !important;
	max-width: none !important;
	max-height: none !important;
}
.jwplayer .jw-media video {
	object-fit: cover !important;
}
.frame iframe {
	width: 100% !important;
	height: 100% !important;
	left: 0 !important;
	top: 0 !important;
	border: 0 !important;
}
.frame .backdrop {
	width: 100% !important;
	height: 100% !important;
	left: 0 !important;
	top: 0 !important;
}
`;

	function injectStyles() {
		const isNhplayer = /(^|\.)nhplayer\.com$/i.test(pageWindow.location.hostname);
		if (!isTopFrame && !isNhplayer) return;
		const id = isNhplayer && !isTopFrame ? NH_STYLE_ID : STYLE_ID;
		if (document.getElementById(id)) return;
		const host = document.head || document.documentElement;
		if (!host) return;
		const style = document.createElement('style');
		style.id = id;
		style.textContent = isNhplayer ? NH_CSS : PAGE_CSS;
		host.append(style);
	}

	injectStyles();

	/* ======================================================================
	 * Teil 3: Download-Button unter dem Video
	 * ==================================================================== */

	const SUB_BTN_ATTR = 'data-htv-sub-download';
	const SUB_BTN_ICON =
		  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2.5" y="5" width="19" height="14" rx="2.5"></rect><path d="M7 13.5h3.5m3 0H17m-10 3h10"></path></svg>';

	function createSubDownloadButton() {
		const btn = document.createElement('button');
		btn.className = 'act-btn';
		btn.type = 'button';
		btn.setAttribute(SUB_BTN_ATTR, '');
		btn.setAttribute('aria-label', 'Untertitel suchen & herunterladen');
		btn.title = 'Untertitel suchen & herunterladen';
		btn.innerHTML = SUB_BTN_ICON + ' Download Subs';

		btn.addEventListener('click', async () => {
			if (btn.disabled) return;
			const label = btn.innerHTML;
			btn.disabled = true;
			btn.setAttribute('aria-pressed', 'true');
			btn.innerHTML = SUB_BTN_ICON + ' Suche...';
			try {
				await downloadAllFound();
			} finally {
				btn.disabled = false;
				btn.setAttribute('aria-pressed', 'false');
				btn.innerHTML = label;
			}
		});

		return btn;
	}

	function ensureSubDownloadButton() {
		const actions = document.querySelector('.watch-actions');
		if (!actions) return;
		if (actions.querySelector('[' + SUB_BTN_ATTR + ']')) return;

		const btn = createSubDownloadButton();
		// Direkt hinter den vorhandenen "Subtitle"-Button setzen, sonst ans Ende.
		const subtitleBtn = [...actions.querySelectorAll('button.act-btn')].find((b) =>
																				 /\bSubtitle\b/i.test(b.textContent || ''),
																				);
		if (subtitleBtn && subtitleBtn.parentNode === actions) {
			subtitleBtn.after(btn);
		} else {
			actions.append(btn);
		}
	}

	/* ======================================================================
	 * Start
	 * ==================================================================== */

	pageWindow.addEventListener('message', (event) => {
		const data = event.data;
		if (data && data.type === MSG_TYPE && typeof data.url === 'string') {
			registerUrl(data.url);
		}
	});

	blockAdController();
	hookNetwork();

	onReady(() => {
		injectStyles();
		scanCurrentLocationAndDom();
		const observer = new MutationObserver(() => scanCurrentLocationAndDom());
		observer.observe(document.documentElement, { childList: true, subtree: true });
		setTimeout(() => observer.disconnect(), 30000);
	});

	if (isTopFrame && /(^|\.)hentai\.tv$/i.test(pageWindow.location.hostname)) {
		onReady(() => {
			injectStyles();
			initGridLinks();
			ensureSubDownloadButton();

			const btnObserver = new MutationObserver(() => ensureSubDownloadButton());
			btnObserver.observe(document.documentElement, { childList: true, subtree: true });
			window.addEventListener('popstate', ensureSubDownloadButton);
		});
	}
})();
