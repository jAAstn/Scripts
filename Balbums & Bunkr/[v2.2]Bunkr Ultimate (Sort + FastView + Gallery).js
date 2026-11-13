// ==UserScript==
// @name         Bunkr Ultimate (Sort + FastView + Gallery)
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2.2
// @description  2.2: MOV-Player-Fix — Bunkrs <source type="video/quicktime"> wird als video/mp4 angemeldet, damit .mov-Videos im Player laufen. 2.1: Album-Daten kommen aus der Advanced-Ansicht (?advanced=1) — alle Dateien in einem einzigen Request statt sieben Seiten plus Proben; die v1-Pagination bleibt als Fallback. 1.2.1: FastView-Race und Thumbnail-Quelle gefixt, Cache-Treffer werden gegen die angefragte Datei geprüft. 1.2: Sign-Cache über den Datei-Slug (greift jetzt über Album-Besuche hinweg). 1.1: Guard auf /a/, DB-Handle gecacht, SI-Einheiten, Gallery-Polling begrenzt, doppelte Download-Probe entfernt. All-in-One: High-Performance Sort, Filter, IndexedDB Cache, FastView, Gallery Carousel (Warm-up Toggle, Retry, HD-Status, Bildgröße), Link-Redirects & Cleanup. 4.6.2: Dedupe-Fix — keine vervielfachten Grid-Einträge und keine IndexedDB-Flut mehr, wenn Bunkr ?page=N außerhalb des Bereichs identisch ausliefert; Seiten-Probe stoppt bei der ersten Seite ohne neue Items.
// @include      https://bunkr.*/*
// @icon         https://i.imgur.com/CaXIHsn.png
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_download
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        unsafeWindow
// @connect      bunkr.cr
// @connect      bunkr.si
// @connect      bunkr.la
// @connect      bunkr.audio
// @connect      cdn.bunkr.si
// @connect      media-files.bunkr.la
// @connect      balbums.st
// @connect      dl.bunkr.cr
// @connect      s.bunkr.ru
// @connect      glb-apisign.cdn.cr
// @connect      cdn.cr
// @connect      *.cdn.cr
// @connect      scdn.st
// @connect      *.scdn.st
// @run-at       document-end
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(function () {
	'use strict';

	// ==========================================
	// 1. SHARED STATE & GLOBAL VARIABLES
	// ==========================================
	let isLoadingPages = false;
	let pendingPrepare = false;
	let cachedAllItemsData = [];
	let activeSortedItems = [];
	let currentlyRenderedCount = 0;
	let isRendering = false;

	let sortDirections = { date: "asc", size: "desc", name: "asc" };
	let currentSort = "size";
	let currentFilter = "all";
	let sizeFilterMin = 0;
	let sizeFilterMax = Infinity;

	// ==========================================
	// 2. ZENTRALES CSS INJIZIEREN
	// ==========================================
	GM_addStyle(`
        /* Ladeindikator */
        #bunkr-loader { position: fixed; top: 50%; left: 50%; transform: translate(-50%, -50%); background: rgba(0,0,0,0.9); padding: 20px 40px; border-radius: 10px; color: white; z-index: 99999; font-size: 16px; text-align: center; }

        /* Teil-Album-Hinweis (4.6) */
        #bunkr-partial-banner { position: fixed; left: 50%; transform: translateX(-50%); bottom: 18px; z-index: 99998; display: flex; gap: 12px; align-items: center; background: rgba(127, 29, 29, 0.92); border: 1px solid rgba(239, 68, 68, 0.55); color: #fecaca; padding: 8px 14px; border-radius: 8px; font-family: 'Courier New', monospace; font-size: 12px; box-shadow: 0 8px 24px rgba(0,0,0,0.5); }
        #bunkr-partial-banner button { background: rgba(239, 68, 68, 0.9); border: none; color: white; padding: 4px 10px; border-radius: 4px; cursor: pointer; font-weight: bold; font-size: 11px; }
        #bunkr-partial-banner button:hover { background: rgba(239, 68, 68, 1); }

        /* Menüpunkte SOFORT unsichtbar machen */
        a[href="/upload"], li:has(a[href="/faq"]), li:has(a[href="https://status.bunkr.ru/"]) { display: none !important; }

        /* Carousel Styles */
        #carousel-wrapper { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: linear-gradient(135deg, #0a0a0a 0%, #16213e 100%); display: flex; flex-direction: column; justify-content: center; align-items: center; z-index: 9999; opacity: 0; pointer-events: none; transition: opacity 0.3s ease; overflow: hidden; }
        #carousel-wrapper.active { opacity: 1; pointer-events: auto; }
        /* padding-bottom reserviert Platz für die Steuerleiste — vorher lag das Panel
           bei 105vh-Container/left:15% quer über dem Bild. */
        .carousel-container { position: relative; width: 100vw; max-width: none; height: 100vh; padding-bottom: 0px; box-sizing: border-box; display: flex; align-items: center; justify-content: center; }
        .carousel-image-wrapper { position: relative; width: 100%; height: 100%; display: flex; justify-content: center; align-items: center; overflow: hidden; }
        .carousel-image { max-width: 96%; max-height: 100%; object-fit: contain; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8); animation: fadeInImage 0.25s cubic-bezier(0.4, 0, 0.2, 1); cursor: auto; }
        /* Vorschau (Thumbnail): bleibt stehen, bis das Original dekodiert ist */
        .carousel-image.is-preview { animation: none; opacity: 0.92; }
        @keyframes fadeInImage { from { opacity: 0; transform: scale(0.995); } to { opacity: 1; transform: scale(1); } }
        .carousel-nav-button { position: absolute; top: 50%; transform: translateY(-50%); background: linear-gradient(135deg, rgba(167, 139, 250, 0.9), rgba(139, 92, 246, 0.9)); border: 1px solid rgba(167, 139, 250, 0.5); color: white; width: 55px; height: 55px; border-radius: 50%; cursor: pointer; font-size: 26px; display: flex; align-items: center; justify-content: center; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); z-index: 10; box-shadow: 0 8px 25px rgba(167, 139, 250, 0.3); }
        .carousel-nav-button:hover { background: linear-gradient(135deg, rgba(167, 139, 250, 1), rgba(139, 92, 246, 1)); transform: translateY(-50%) scale(1.15); box-shadow: 0 12px 35px rgba(167, 139, 250, 0.5); }
        .carousel-nav-button:active { transform: translateY(-50%) scale(0.92); }
        .carousel-nav-button.prev { left: 25px; }
        .carousel-nav-button.next { right: 25px; }
        /* z-index 20 + linke Kante geankert: das Panel kann bei schmalen
           Fenstern nicht mehr vom linken Rand abgeschnitten werden. */
        .carousel-controls { position: absolute; bottom: 16px; left: 0px; transform: none; transform-origin: bottom left; z-index: 20; display: flex; flex-direction: column; align-items: center; gap: 8px; background: linear-gradient(135deg, rgba(20, 25, 50, 0.96), rgba(30, 40, 70, 0.96)); padding: 10px 16px; border-radius: 0px; backdrop-filter: blur(15px); border: 1px solid rgba(167, 139, 250, 0.4); box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5); max-width: 96vw; scale: 0.8; }
        .carousel-info { text-align: center; color: #a78bfa; font-family: 'Courier New', monospace; max-width: 560px; }
        .carousel-filename { color: #e0e7ff; font-weight: 600; font-size: 15px; margin-bottom: 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 100%; }
        .carousel-filesize { font-size: 13px; opacity: 0.85; color: #c4b5fd; }
        .carousel-counter { font-size: 17px; font-weight: bold; color: #a78bfa; margin-top: 6px; letter-spacing: 1px; }
        /* Bildmaße des Originals (4.6) */
        .carousel-dims { font-size: 12px; opacity: 0.85; color: #c4b5fd; margin-top: 4px; letter-spacing: 0.5px; }
        .carousel-actions { display: flex; gap: 10px; align-items: center; flex-wrap: wrap; justify-content: center; }
        .carousel-jump { display: flex; gap: 8px; align-items: center; background: rgba(100, 50, 200, 0.2); padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(167, 139, 250, 0.3); }
        .carousel-jump input { width: 50px; padding: 6px 8px; background: rgba(167, 139, 250, 0.15); border: 1px solid rgba(167, 139, 250, 0.4); color: white; border-radius: 4px; text-align: center; font-weight: bold; font-size: 13px; transition: all 0.2s; }
        .carousel-jump input:focus { outline: none; border-color: rgba(167, 139, 250, 0.8); box-shadow: 0 0 10px rgba(167, 139, 250, 0.3); }
        .carousel-jump button, .carousel-download-btn { padding: 6px 12px; background: linear-gradient(135deg, rgba(167, 139, 250, 0.8), rgba(139, 92, 246, 0.8)); border: none; color: white; border-radius: 4px; cursor: pointer; font-weight: bold; font-size: 12px; transition: all 0.2s; white-space: nowrap; }
        .carousel-jump button:hover, .carousel-download-btn:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(167, 139, 250, 0.3); }
        .carousel-download-btn { background: linear-gradient(135deg, rgba(34, 197, 94, 0.8), rgba(16, 185, 129, 0.8)); padding: 8px 14px; display: none; }
        .carousel-close-btn { position: absolute; top: 30px; right: 30px; background: linear-gradient(135deg, rgba(239, 68, 68, 0.9), rgba(220, 38, 38, 0.9)); border: 1px solid rgba(239, 68, 68, 0.5); color: white; width: 50px; height: 50px; border-radius: 50%; cursor: pointer; font-size: 26px; display: flex; align-items: center; justify-content: center; z-index: 11; transition: all 0.3s; }
        .carousel-close-btn:hover { transform: scale(1.1); }
        .carousel-loading { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 60px; height: 60px; border: 4px solid rgba(167, 139, 250, 0.2); border-top-color: rgba(167, 139, 250, 1); border-radius: 50%; animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: translate(-50%, -50%) rotate(360deg); } }
        .carousel-progress-bar { position: absolute; bottom: 0; left: 0; height: 3px; background: linear-gradient(90deg, #a78bfa, #8b5cf6); transition: width 0.3s ease; }
        /* Zustandsanzeige statt endlosem Spinner */
        .carousel-hd-state { display: inline-block; margin-top: 6px; padding: 2px 10px; border-radius: 999px; font-size: 11px; border: 1px solid rgba(167, 139, 250, 0.35); color: #c4b5fd; font-family: 'Courier New', monospace; background: rgba(100, 50, 200, 0.18); }
        .carousel-hd-state.is-loading { animation: hdPulse 1.1s infinite ease-in-out; }
        .carousel-hd-state.is-hd { color: #86efac; border-color: rgba(34, 197, 94, 0.45); background: rgba(22, 101, 52, 0.28); }
        .carousel-hd-state.is-fail { color: #fca5a5; border-color: rgba(239, 68, 68, 0.45); background: rgba(127, 29, 29, 0.3); }
        @keyframes hdPulse { 0%, 100% { opacity: 0.45; } 50% { opacity: 1; } }
        .carousel-retry-btn { display: none; padding: 6px 12px; background: linear-gradient(135deg, rgba(239, 68, 68, 0.85), rgba(220, 38, 38, 0.85)); border: none; color: white; border-radius: 4px; cursor: pointer; font-weight: bold; font-size: 12px; transition: all 0.2s; }
        .carousel-retry-btn.is-visible { display: inline-block; }
        .carousel-retry-btn:hover { transform: translateY(-2px); }
        .carousel-preload-setting { display: flex; gap: 6px; align-items: center; background: rgba(100, 50, 200, 0.15); padding: 5px 10px; border-radius: 6px; font-family: 'Courier New', monospace; font-size: 12px; color: #c4b5fd; }
        .carousel-preload-setting input { width: 42px; padding: 4px 6px; background: rgba(167, 139, 250, 0.15); border: 1px solid rgba(167, 139, 250, 0.4); color: white; text-align: center; border-radius: 4px; }
        /* Ein Look für beide Umschalter (Warm-up + Format) */
        .carousel-toggle { background: rgba(167, 139, 250, 0.12); border: 1px solid rgba(167, 139, 250, 0.35); color: #c4b5fd; border-radius: 999px; padding: 4px 12px; min-width: 54px; cursor: pointer; font-family: 'Courier New', monospace; font-size: 11px; font-weight: 700; letter-spacing: 0.5px; text-transform: uppercase; transition: all 0.2s ease; }
        .carousel-toggle:hover { background: rgba(167, 139, 250, 0.25); border-color: rgba(167, 139, 250, 0.7); transform: translateY(-1px); }
        .carousel-toggle.is-on { background: rgba(34, 197, 94, 0.22); border-color: rgba(34, 197, 94, 0.6); color: #86efac; box-shadow: 0 0 10px rgba(34, 197, 94, 0.25); }
        .preload-indicator { font-size: 11px; margin-left: 2px; color: #a78bfa; display: none; }
        .preload-indicator.active { display: inline; animation: pulse-dot 1.5s infinite ease-in-out; }
        @keyframes pulse-dot { 0%, 100% { opacity: 0.4; } 50% { opacity: 1; } }

        /* PATCH perf: skip render of off-screen gallery cards.
           content-visibility:auto makes the browser defer layout/paint for cards
           outside the viewport. contain-intrinsic-size: auto 280px reserves 280px
           of scroll height so CLS stays at 0 (width = natural / 0 fallback). */
        .theItem { content-visibility: auto; contain-intrinsic-size: auto 280px; contain: layout style; }
    `);

	// ==========================================
	// 2b. PRECONNECT WARMUP (script-start, parallel)
	// ==========================================
	// DNS + TCP + TLS for every known bunkr CDN origin starts immediately,
	// because the script's own @run-at is document-start. Shaves ~150-400ms
	// off the first image click / gallery open. ensurePreconnectForUrl dedupes
	// by origin, so callers elsewhere (FastView, carousel) stay safe.
	(function warmUpPreconnects() {
		try {
			[
				'https://media-files.bunkr.la/',
				'https://cdn.bunkr.si/',
				'https://bunkr.audio/',
				'https://bunkr.si/',
				'https://bunkr.la/',
				'https://bunkr.cr/',
				'https://balbums.st/',
				'https://dl.bunkr.cr/',
				'https://s.bunkr.ru/',
				'https://glb-apisign.cdn.cr/',
				'https://cdn.cr/',
				'https://*.cdn.cr/',
				'https://scdn.st/',
				'https://*.scdn.st/'
			].forEach(ensurePreconnectForUrl);
		} catch (e) { /* silent */ }
	})();

	// ==========================================
	// 3. UTILITIES & API HELPERS
	// ==========================================
	function throttle(func, limit) {
		let inThrottle;
		return function() {
			const args = arguments;
			const context = this;
			if (!inThrottle) {
				func.apply(context, args);
				inThrottle = true;
				setTimeout(() => inThrottle = false, limit);
			}
		};
	}

	function fixCDNUrl(url) {
		if (!url) return url;
		if (url.includes('vi1.scdn.st') && !url.includes('ivi1.scdn.st')) return url.replace('vi1.scdn.st', 'ivi1.scdn.st');
		if (url.includes('no1.scdn.st') && !url.includes('ino1.scdn.st')) return url.replace('no1.scdn.st', 'ino1.scdn.st');
		return url;
	}

	// FIX Dedupe: HTML-Entity-Decoder aus Sektion 7b hochgezogen — Single Source of Truth für
	// extractHiResUrl (URL-Href-Decode, Parität zur DOM-`.href`-API) und Thumbnail-Fix (Background-URL-Decode).
	const decodeEntities = (s) => s
	.replace(/&quot;/g, '"').replace(/&#34;/g, '"')
	.replace(/&amp;/g, '&').replace(/&#38;/g, '&');

	// Nur echte HTTP(S)-URLs sind als Original oder Vorschau brauchbar.
	// '#ZgotmplZ', leere Strings, data:/blob:-Platzhalter fliegen damit raus.
	const isValidHttpUrl = (u) => typeof u === 'string' && /^https?:\/\//i.test(u);
	const getPreviewUrl = (item) => { const t = item?.thumbUrl; return isValidHttpUrl(t) ? t : null; };

	// FIX 2.0.1: Größenanzeige einheitlich IEC (Basis 1024), aber mit den geläufigen
	// Dezimal-Labels KB/MB/GB statt KiB/MiB/GiB und immer zwei Nachkommastellen
	// (2.75 MB statt 2.7 MiB). Der frühere SI-Umschalter ist entfallen: er zeigte
	// dieselben Labels mit Basis 1000 und hätte die Zahlen still verfälscht.
	function formatBytes(bytes) {
		if (!bytes || bytes === 0) return '0 B';
		const base = 1024;
		const units = ['B', 'KB', 'MB', 'GB', 'TB'];
		let value = bytes;
		let i = 0;
		while (value >= base && i < units.length - 1) { value /= base; i++; }
		return (i === 0 ? value.toFixed(0) : value.toFixed(2)) + ' ' + units[i];
	}

	// 	function formatBytes(bytes) {
	// 	if (!bytes || bytes <= 0) return '';
	// 		if (bytes >= 1024 * 1024 * 1024) return ` ${(bytes / (1024 * 1024 * 1024)).toFixed(2)} GB`;
	// 		if (bytes >= 1024 * 1024) return ` ${(bytes / (1024 * 1024)).toFixed(2)} MB`;
	// 		if (bytes >= 1024)        return ` ${(bytes / 1024).toFixed(2)} KB`;
	// 		return ` ${bytes} B`;
	// }

	const signTokenCache = new Map();
	const MAX_SIGN_CACHE_SIZE = 200; // FIX #2: LRU-Limit gegen unbegrenztes Wachstum

	function extractUuidFromUrl(url) {
		if (!url) return null;
		const match = url.match(/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.[a-z]+$/i);
		return match ? match[1] : null;
	}

	// FIX 1.2: Bunkr-Dateinamen sind `<Name>-<Random>.<ext>` — ohne UUID. Der alte
	// Sign-Cache keyte auf eine UUID, fand nie eine und lief deshalb komplett leer.
	// Neuer Schlüssel: Dateiname (letztes Pfadsegment), damit sich `/f/<datei>` und
	// der `jsCDN`-Pfad `/storage/media/<datei>` auf denselben Eintrag abbilden.
	// UUIDs (falls doch vorhanden) bleiben als Schlüssel erhalten → alte Einträge gültig.
	function extractFileKey(value) {
		// Nur echte HTTP(S)-URLs: '#ZgotmplZ', data:/blob:-Platzhalter usw. ergeben null.
		if (!isValidHttpUrl(value)) return null;
		const uuid = extractUuidFromUrl(value);
		if (uuid) return uuid;
		try {
			const u = new URL(value);
			const last = decodeURIComponent(u.pathname.split('/').filter(Boolean).pop() || '');
			if (last && last.includes('.')) return 'f:' + last;
		} catch (e) {}
		return null;
	}

	// FIX 1.2.1: Ein Cache-Treffer darf nur benutzt werden, wenn die URL wirklich zur
	// angefragten Datei gehört (letztes Pfadsegment = Dateiname). Verhindert, dass ein
	// falscher oder veralteter Eintrag das Bild einer anderen Datei anzeigt.
	function signedUrlMatchesKey(url, key) {
		if (!key || !key.startsWith('f:')) return true; // UUID-Schlüssel: keine Prüfung möglich
		try {
			const last = decodeURIComponent(new URL(url).pathname.split('/').filter(Boolean).pop() || '');
			return last.toLowerCase() === key.slice(2).toLowerCase();
		} catch (e) {
			return false;
		}
	}

	// PATCH #3: Browser-Hints — DNS-Warmup + Connection zum CDN vorab öffnen
	function ensurePreconnectForUrl(url) {
		if (!url) return;
		try {
			const host = new URL(url).origin;
			if (document.querySelector(`link[rel="preconnect"][href="${host}"]`)) return;
			const link = document.createElement('link');
			link.rel = 'preconnect';
			link.href = host;
			link.crossOrigin = 'anonymous';
			document.head.appendChild(link);
		} catch (e) {}
	}

	async function extractSignedUrlFromHtml(html, signal) {
		const jsCDNMatch = html.match(/var\s+jsCDN\s*=\s*["']([^"']+)["']/);
		const signUrlMatch = html.match(/var\s+signUrl\s*=\s*["']([^"']+)["']/);
		if (!jsCDNMatch || !signUrlMatch) return null;

		const jsCDN = jsCDNMatch[1].split('\\/').join('/');
		const signUrl = signUrlMatch[1].split('\\/').join('/');
		const cacheKey = extractFileKey(jsCDN);

		if (cacheKey) {
			const entry = signTokenCache.get(cacheKey);
			// FIX perf: Refresh-Marge 60s → 5s vor Token-Ablauf. Bunkr-Sign-Tokens laufen
			// in Stunden ab — 5s Puffer reicht, um die URL noch sicher zu nutzen, ohne bei
			// längeren Karussell-Sessions (User durchblättert viel, kehrt zurück) ständig
			// /api/sign neu zu feuern. Spart bei großen Alben Dutzende Re-Sign-Calls.
			if (entry && !entry.pending && Date.now() < entry.exMs - 5_000) {
				if (entry.signedUrl && signedUrlMatchesKey(entry.signedUrl, cacheKey)) return entry.signedUrl;
			}
		}
		if (signal?.aborted) return null;

		try {
			const orig = new URL(jsCDN);
			const path = decodeURIComponent(orig.pathname);
			const apiUrl = signUrl + '?path=' + encodeURIComponent(path);

			const tokenData = await new Promise((resolve, reject) => {
				const req = GM_xmlhttpRequest({
					method: 'GET', url: apiUrl, anonymous: true, responseType: 'json',
					onload: (resp) => {
						try { resolve(typeof resp.response === 'object' ? resp.response : JSON.parse(resp.responseText)); }
						catch (e) { reject(e); }
					},
					onerror: (err) => reject(err)
				});
				// FIX #1 (perf): GM_xmlhttpRequest hat einen nativen .abort()-Handle — bricht den
				// Sign-Request tatsächlich ab, statt ihn im Hintergrund weiterlaufen zu lassen.
				// Spam-Skip im Karussell konnte vorher Dutzende Zombie-API-Calls aufstauen.
				if (signal) signal.addEventListener('abort', () => { try { req.abort(); } catch (e) {} reject(new Error('aborted')); }, { once: true });
			});

			orig.searchParams.set('token', tokenData.token);
			orig.searchParams.set('ex', tokenData.ex);
			const signed = orig.toString();

			if (cacheKey) {
				// FIX #2: LRU - ältesten Eintrag entfernen wenn Limit überschritten
				const exMs = (Number(tokenData.ex) || (Date.now()/1000 + 3600)) * 1000;
				signTokenCache.set(cacheKey, { signedUrl: signed, exMs });
				// PATCH #1: persistent in IndexedDB cachen — spart beim Revisit den fetch(itemUrl)+sign komplett
				persistSignedUrl(cacheKey, signed, exMs);
				if (signTokenCache.size > MAX_SIGN_CACHE_SIZE) {
					const firstKey = signTokenCache.keys().next().value;
					signTokenCache.delete(firstKey);
				}
			}
			return signed;
		} catch (err) {
			return null;
		}
	}
	async function extractHiResUrl(html, doc, pageUrl, signal) {
		// FIX #3 (perf): Regex-Schnellpfad spart teures DOMParser-Parsing im Hot-Path.
		// Reihenfolge bleibt identisch: 1) #img-enlarge, 2) Signed URL via sign-API, 3) DOM-Fallback (nur wenn doc übergeben).
		if (doc) {
			const enlargeLink = doc.querySelector('#img-enlarge');
			if (enlargeLink?.href) return fixCDNUrl(enlargeLink.href);
		} else {
			const m = html.match(/<a[^>]+id=["']img-enlarge["'][^>]*href=["']([^"']+)["']/i)
			|| html.match(/<img[^>]+id=["']img-enlarge["'][^>]*src=["']([^"']+)["']/i);
			// FIX #3 (perf) + Reviewer-Major: m[1] Truthy-Guard — bei leerem href (oder Attribut-Edge-Case)
			// würde sonst "" returned und die Signed-URL-Fallback-Kette sterben. DOM-Pfad hatte denselben
			// Schutz via `enlargeLink?.href` (truthy).
			if (m && m[1]) return fixCDNUrl(m[1]);
		}

		if (signal?.aborted) return null;
		const signedUrl = await extractSignedUrlFromHtml(html, signal);
		if (signedUrl) return signedUrl;

		// FIX Defense-in-Depth (V2): Regex-Backup für die DOM-Fallbacks unten (figure img.z-20 +
		// a.btn-seco-outline/a.btn-Button mit .jpg/.png-Href). Reihenfolge-Toleranz via Alternation
		// (DOM-Attribute-Selektoren sind order-unabhängig — voriger Build fiel bei <a href=… class=…>
		// still aus). &amp;/&quot;-Decoding analog DOM-`.href`-Auto-Decoding.
		if (!doc) {
			// FIX V3: `?.[1] ?? ?.[1]` Pattern statt `match ?? match` — der vorige Build übersprang
			// Pattern B, wenn Pattern A zwar matchte, aber [1] leer capturte (z. B. <img class="z-20" src="">).
			// FIX Dedupe: decodeEntities() ist die zentrale Helper-Funktion aus Sektion 3 (Single Source of Truth).
			// figure img.z-20 — V1: class vor src, V2: src vor class.
			const figureUrl = html.match(/<img\b[^>]*?\bclass=["'][^"']*\bz-20\b[^"']*["'][^>]*?\bsrc=["']([^"']+)["'][^>]*>/i)?.[1]
			?? html.match(/<img\b[^>]*?\bsrc=["']([^"']+)["'][^>]*?\bclass=["'][^"']*\bz-20\b[^"']*["'][^>]*>/i)?.[1];
			if (figureUrl) return fixCDNUrl(decodeEntities(figureUrl));
			// a.btn-/btn-seco-outline mit .jpg/.png-Href — gleiche Order-Toleranz.
			const btnUrl = html.match(/<a\b[^>]*?\bclass=["'][^"']*\bbtn(?:-seco-outline)?\b[^"']*["'][^>]*?\bhref=["']([^"']+\.(?:jpg|png))["'][^>]*>/i)?.[1]
			?? html.match(/<a\b[^>]*?\bhref=["']([^"']+\.(?:jpg|png))["'][^>]*?\bclass=["'][^"']*\bbtn(?:-seco-outline)?\b[^"']*["'][^>]*>/i)?.[1];
			if (btnUrl) return fixCDNUrl(decodeEntities(btnUrl));
			return null;
		}
		let src = doc.querySelector('figure img.z-20')?.src ||
			doc.querySelector('a.btn-seco-outline[href*=".jpg"], a.btn-seco-outline[href*=".png"], a.btn[href*=".jpg"], a.btn[href*=".png"]')?.href;
		return src ? fixCDNUrl(src) : null;
	}

	// ==========================================
	// 4. INDEXED-DB CACHE SYSTEM
	// ==========================================
	const DB_NAME = 'BunkrCacheDB';
	const STORE_NAME = 'galleries';
	const CACHE_KEY = window.location.pathname;
	const CACHE_TTL = 24 * 60 * 60 * 1000;

	// 4.6: Seiten-Cache. Ein Eintrag pro Album-Seite. Nach Teilausfall lädt ein Reload
	// nur die fehlenden Seiten nach, nicht das ganze Album.
	const PAGE_CACHE_PREFIX = 'page:';
	const PAGE_RETRIES = 2;
	const PAGE_RETRY_DELAYS = [500, 1500];
	const PAGE_HARD_CAP = 60;
	const sleep = (ms) => new Promise(r => setTimeout(r, ms));
	const pageCacheKey = (path, pageNo) => `${PAGE_CACHE_PREFIX}${path}:${pageNo}`;

	// v2: Advanced-Ansicht als Datenquelle — ein Cache-Eintrag pro Album statt 7 Seiten.
	const ADVANCED_CACHE_PREFIX = 'adv:';
	const ADVANCED_TIMEOUT_MS = 20000;

	// FIX 1.1: DB-Handle einmal öffnen und offen lassen. Vorher öffnete und schloss
	// jede einzelne Operation die Datenbank (7 Seiten + Sign-Lookups = Dutzende Zyklen).
	let dbPromise = null;
	function openDB() {
		if (dbPromise) return dbPromise;
		dbPromise = new Promise((resolve, reject) => {
			const req = indexedDB.open(DB_NAME, 1);
			req.onupgradeneeded = e => { if (!e.target.result.objectStoreNames.contains(STORE_NAME)) e.target.result.createObjectStore(STORE_NAME); };
			req.onsuccess = () => {
				const db = req.result;
				// Extern geschlossen/aktualisiert → beim nächsten Aufruf neu öffnen.
				db.onclose = () => { dbPromise = null; };
				db.onversionchange = () => { try { db.close(); } catch (e) {} dbPromise = null; };
				resolve(db);
			};
			req.onerror = () => { dbPromise = null; reject(req.error); };
		});
		return dbPromise;
	}

	async function dbOperation(mode, callback) {
		const db = await openDB();
		return new Promise((resolve, reject) => {
			let tx;
			try { tx = db.transaction(STORE_NAME, mode); }
			catch (e) { dbPromise = null; return reject(e); }
			const request = callback(tx.objectStore(STORE_NAME));
			request.onsuccess = () => resolve(request.result);
			request.onerror = () => reject(request.error);
		});
	}

	const getCache = (key) => dbOperation('readonly', store => store.get(key));
	const setCache = (key, data) => dbOperation('readwrite', store => store.put(data, key));
	const clearCache = (key) => dbOperation('readwrite', store => store.delete(key));
	const getAllKeys = () => dbOperation('readonly', store => store.getAllKeys());

	async function getCachedPage(path, pageNo) {
		try {
			const entry = await getCache(pageCacheKey(path, pageNo));
			if (entry && Array.isArray(entry.items) && entry.timestamp && Date.now() - entry.timestamp < CACHE_TTL) {
				return entry.items;
			}
		} catch (e) {}
		return null;
	}
	async function setCachedPage(path, pageNo, items) {
		try { await setCache(pageCacheKey(path, pageNo), { timestamp: Date.now(), items }); } catch (e) {}
	}
	async function clearPageCache(path) {
		try {
			const keys = await getAllKeys();
			const prefix = `${PAGE_CACHE_PREFIX}${path}:`;
			for (const k of keys) {
				if (typeof k === 'string' && k.startsWith(prefix)) await clearCache(k);
			}
		} catch (e) {}
	}

	// PATCH #1: Persistent signed URL cache (Datei-Schlüssel → signed URL + exMs)
	// Spart beim Revisit den kompletten fetch(itemUrl)+sign-Roundtrip (~300-900ms)
	const SIGN_CACHE_PREFIX = 'sign:';
	async function getCachedSignedUrl(key) {
		if (!key) return null;
		try {
			const entry = await getCache(SIGN_CACHE_PREFIX + key);
			// FIX perf: identische Refresh-Marge (siehe extractSignedUrlFromHtml)
			if (entry?.signedUrl && entry.exMs && Date.now() < entry.exMs - 5_000) {
				return entry.signedUrl;
			}
		} catch (e) {}
		return null;
	}
	async function persistSignedUrl(key, signedUrl, exMs) {
		if (!key) return;
		try { await setCache(SIGN_CACHE_PREFIX + key, { signedUrl, exMs }); } catch (e) {}
	}

	// PATCH #1: Schneller Lookup der signed URL — prüft erst Memory, dann IndexedDB
	// Wenn beide nichts liefern → null zurück, dann fällt der Caller auf fetch+sign zurück
	async function getQuickSignedUrl(item) {
		// FIX 1.2: Slug statt UUID — sonst gab es hier für jede aktuelle Datei `null`.
		const cacheKey = extractFileKey(item?.pageUrl) || extractFileKey(item?.thumbUrl);
		if (!cacheKey) return null;
		// 1. In-Memory Cache
		const mem = signTokenCache.get(cacheKey);
		// FIX perf: identische Refresh-Marge (siehe extractSignedUrlFromHtml)
		if (mem?.signedUrl && Date.now() < mem.exMs - 5_000 && signedUrlMatchesKey(mem.signedUrl, cacheKey)) return mem.signedUrl;
		// 2. IndexedDB Persistent Cache
		const persisted = await getCachedSignedUrl(cacheKey);
		if (persisted && signedUrlMatchesKey(persisted, cacheKey)) {
			const exParam = Number(new URL(persisted).searchParams.get('ex')) || (Date.now()/1000 + 3600);
			signTokenCache.set(cacheKey, { signedUrl: persisted, exMs: exParam * 1000 });
			return persisted;
		}
		return null;
	}

	// ==========================================
	// 5. CORE SORT & FILTER LOGIC
	// ==========================================
	// FIX #1: Intl.Collator für 5-10x schnelleren Name-Sort bei großen Galerien
	const nameCollator = new Intl.Collator(undefined, { sensitivity: 'base', numeric: true });

	function parseSize(sizeText) {
		if (!sizeText) return 0;
		// FIX 1.1: Die alten replace(' GB|,/g', '')-Aufrufe waren Strings, keine Regex —
		// sie liefen nie. Jetzt echte Normalisierung (Komma-Dezimalen, Einheit weg).
		const text = String(sizeText).replace(',', '.').trim();
		const num = parseFloat(text);
		if (isNaN(num)) return 0;
		// FIX 2.0.1: auch IEC-Schreibweisen (KiB/MiB/GiB) erkennen — vorher landete
		// "2.7 MiB" als 2.7 Bytes im Item und verfälschte Sortierung und Filter.
		if (/G(i)?B/i.test(text)) return num * 1024 * 1024 * 1024;
		if (/M(i)?B/i.test(text)) return num * 1024 * 1024;
		if (/K(i)?B/i.test(text)) return num * 1024;
		return num;
	}
	function parseDate(dateText) {
		const match = dateText.match(/(\d{2}:\d{2}:\d{2}) (\d{2})\/(\d{2})\/(\d{4})/);
		if (!match) return new Date(0);
		return new Date(`${match[4]}-${match[3]}-${match[2]}T${match[1]}`);
	}
	const parseSizeFilter = (inputValue) => {
		const trimmed = inputValue.trim();
		if (!trimmed) return { min: 0, max: Infinity };
		const rangeMatch = trimmed.match(/^(\d+(?:\.\d+)?)\s*-\s*(\d+(?:\.\d+)?)$/);
		if (rangeMatch) return { min: Math.min(+rangeMatch[1], +rangeMatch[2]), max: Math.max(+rangeMatch[1], +rangeMatch[2]) };
		if (trimmed.startsWith('-')) return { min: 0, max: parseFloat(trimmed.slice(1)) || Infinity };
		return { min: 0, max: parseFloat(trimmed) || Infinity };
	};

	function extractItemsFromDoc(doc) {
		const items = doc.querySelectorAll(".theItem");
		const result = [];
		for (let i = 0; i < items.length; i++) {
			const item = items[i];
			const sizeEl = item.querySelector(".theSize");
			const dateEl = item.querySelector(".theDate");
			const nameEl = item.querySelector(".theName");
			const linkEl = item.querySelector('a[href^="/f/"]');
			// FIX 1.2.1: Das erste <img> im Item ist das Typ-Badge (/images/image.svg),
			// nicht das Thumbnail. Vorher landete das Icon in thumbUrl/Preview.
			const imgEl = item.querySelector('img.grid-images_box-img')
				|| item.querySelector('.grid-images_box-txt img')
				|| [...item.querySelectorAll('img')].find(i => !/\/images\//.test(i.getAttribute('src') || ''))
				|| null;

			// PATCH perf: native lazy + async decode + low fetchpriority for
			// off-screen gallery thumbnails. Cuts initial image bytes on big
			// albums, avoids main-thread jank while scrolling, and lets the
			// browser deprioritize these in favour of the carousel hero (LCP).
			if (imgEl) {
				if (!imgEl.hasAttribute('loading'))       imgEl.setAttribute('loading', 'lazy');
				if (!imgEl.hasAttribute('decoding'))      imgEl.setAttribute('decoding', 'async');
				if (!imgEl.hasAttribute('fetchpriority')) imgEl.setAttribute('fetchpriority', 'low');
			}

			// FIX 2.0.1: Die Grid-Größe kommt immer aus formatBytes — Bunkrs eigener Text
			// (unbekannte Schreibweise/Genauigkeit) wird also nicht einfach durchgereicht.
			const size = sizeEl ? parseSize(sizeEl.textContent) : 0;
			if (sizeEl && size > 0) sizeEl.textContent = formatBytes(size);

			result.push({
				html: item.outerHTML,
				size,
				date: dateEl ? parseDate(dateEl.textContent) : new Date(0),
				name: nameEl ? nameEl.textContent.trim() : '',
				sortName: nameEl ? nameEl.textContent.toLowerCase() : '',
				isImage: !!item.querySelector(".type-Image"),
				isVideo: !!item.querySelector(".type-Video"),
				pageUrl: linkEl ? linkEl.href : null,
				thumbUrl: imgEl ? imgEl.src : null,
				downloadUrl: null
			});
		}
		return result;
	}

	// D (4.6): Seitenzahl robust bestimmen. Basis: Pagination-Anchors. Fallback:
	// beliebige page=-Links. Fehlte der Letzte-Seite-Link, war die Zahl zu klein und
	// Seiten fielen still weg.
	// 4.6.1: zusätzlich data-page-Attribute, /page/N-Pfade, Label-Text ("12") und die
	// page= der aktuellen URL. Math.max(1, ...nums) statt reduce — kein NaN-Risiko.
	function detectTotalPages() {
		const nums = [];
		const add = (value) => {
			if (value == null) return;
			const n = Number(value);
			if (Number.isInteger(n) && n > 0) nums.push(n);
		};
		const readLinks = (root, readLabels) => {
			root.querySelectorAll('a[href], [data-page]').forEach(el => {
				const href = el.getAttribute('href');
				if (href) {
					try { add(new URL(href, location.href).searchParams.get('page')); } catch (e) {}
					const m = href.match(/\/page\/(\d+)(?:\/|$)/i);
					if (m) add(m[1]);
				}
				add(el.getAttribute('data-page'));
				if (readLabels) add((el.textContent || '').trim());
			});
		};

		const roots = document.querySelectorAll(
			'.pagination, [aria-label*="pagination" i], nav[aria-label*="page" i]'
		);
		roots.forEach(root => readLinks(root, true));
		if (!nums.length) readLinks(document, false);

		try { add(new URL(location.href).searchParams.get('page')); } catch (e) {}
		return Math.max(1, ...nums);
	}

	// A (4.6): eine Seite, ein Versuch. null = Fehler, [] = existierende leere Seite.
	// 4.6.1: notFoundIsEmpty — beim Probing hinter dem Album-Ende ist 404 das
	// erwartete "hier ist Schluss" und kein Fehler.
	function fetchPageOnce(url, notFoundIsEmpty = false) {
		return new Promise((resolve) => {
			GM_xmlhttpRequest({
				method: "GET", url: url, timeout: 15000,
				onload: (r) => {
					if (r.status === 404 && notFoundIsEmpty) return resolve([]);
					if (r.status >= 200 && r.status < 300) {
						return resolve(extractItemsFromDoc(new DOMParser().parseFromString(r.responseText, "text/html")));
					}
					resolve(null);
				},
				onerror: () => resolve(null),
				ontimeout: () => resolve(null)
			});
		});
	}

	// A (4.6): Seite mit Retry. 2 Wiederholungen, 500 ms / 1.5 s Backoff.
	async function fetchPageWithRetry(url) {
		for (let attempt = 0; attempt <= PAGE_RETRIES; attempt++) {
			const items = await fetchPageOnce(url);
			if (items !== null) return items;
			if (attempt < PAGE_RETRIES) await sleep(PAGE_RETRY_DELAYS[attempt] ?? 1500);
		}
		return null;
	}

	// ==========================================
	// 5b. ITEM-DEDUPE (4.6.2)
	// ==========================================
	// Grund: Bunkr liefert ?page=N außerhalb des gültigen Bereichs teils mit HTTP 200
	// und demselben Seiteninhalt zurück. Ohne Dedupe wurde dieselbe Seite bis zu
	// PAGE_HARD_CAP-mal eingesammelt → Grid vervielfacht, IndexedDB vollgeschrieben.
	// Schlüssel: eindeutiger Item-Pfad; Fallback Name+Größe; letzter Fallback HTML.
	function getItemDedupeKey(item) {
		if (item?.pageUrl) {
			try {
				return `url:${new URL(item.pageUrl, location.href).pathname.toLowerCase()}`;
			} catch (e) {}
		}

		const name = String(item?.name || '').trim().toLowerCase();
		const size = Number(item?.size) || 0;
		if (name || size) return `name-size:${name}|${size}`;

		return `html:${item?.html || ''}`;
	}

	function takeNewItems(items, seen) {
		const added = [];
		for (const item of items || []) {
			const key = getItemDedupeKey(item);
			if (seen.has(key)) continue;
			seen.add(key);
			added.push(item);
		}
		return added;
	}

	function dedupeItems(items) {
		return takeNewItems(items, new Set());
	}

	// ==========================================
	// 5c. ALBUM-DATEN AUS DER ADVANCED-ANSICHT (v2)
	// ==========================================
	// v1 holte jede Album-Seite einzeln (100 Karten pro `?page=N`) und probte danach
	// hinter dem Album-Ende. Die Advanced-Ansicht liefert dagegen das komplette Album
	// in EINEM Response: `window.albumFiles` enthält alle Dateien als Objekte
	// ({ id, name, original, slug, type, extension, size, timestamp, thumbnail, … }).
	// Daraus werden dieselben .theItem-Karten gebaut, die Bunkr selbst ausliefert —
	// Sortierung, Filter, FastView, Galerie und Favoriten laufen unverändert weiter.

	// Findet das schließende `]` eines Arrays ab `start` — string-bewusst, damit ein
	// `]` in einem Dateinamen nicht als Array-Ende zählt.
	function findArrayEnd(text, start) {
		let depth = 0, inStr = false, quote = '', esc = false;
		for (let i = start; i < text.length; i++) {
			const ch = text[i];
			if (inStr) {
				if (esc) esc = false;
				else if (ch === '\\') esc = true;
				else if (ch === quote) inStr = false;
				continue;
			}
			if (ch === '"' || ch === "'") { inStr = true; quote = ch; continue; }
			if (ch === '[') depth++;
			else if (ch === ']' && --depth === 0) return i;
		}
		return -1;
	}

	// `window.albumFiles = [ { id: 1, name: "…" }, … ]` ist JavaScript, kein JSON
	// (die Keys stehen ohne Anführungszeichen). Keys zu quoten genügt — die Werte
	// sind ausschließlich Strings und Zahlen. Bewusst kein `new Function`: das wäre
	// Code-Ausführung aus fremdem HTML, JSON.parse bleibt harmlos.
	function parseAlbumFilesFromHtml(html) {
		if (!html) return null;
		const marker = html.search(/albumFiles\s*=\s*\[/);
		if (marker < 0) return null;
		const start = html.indexOf('[', marker);
		const end = findArrayEnd(html, start);
		if (end < 0) return null;
		const json = html.slice(start, end + 1)
			.replace(/([{,]\s*)([A-Za-z_$][\w$]*)\s*:/g, '$1"$2":');
		try {
			const arr = JSON.parse(json);
			return Array.isArray(arr) ? arr : null;
		} catch (e) {
			return null;
		}
	}

	const escapeHtml = (value) => String(value ?? '')
		.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;').replace(/'/g, '&#39;');

	// Karte im selben Aufbau wie Bunkrs Grid: Typ-Badge, Thumbnail, Name, Größe,
	// Datum und der /f/-Link. An diesen Klassen hängen Sortierung, FastView,
	// Galerie und der Thumbnail-Fix — sie müssen exakt erhalten bleiben.
	function buildItemHtml(item, dateText, filePath) {
		const safeName = escapeHtml(item.name);
		const safeThumb = item.thumbUrl ? escapeHtml(item.thumbUrl) : '';
		// Relativer Pfad wie im Original-Grid: FastView & Co. selektieren mit
		// `a[href^="/f/"]` — eine absolute URL würde dort nicht matchen.
		const safePage = escapeHtml(filePath);
		const typeClass = item.isImage ? 'type-Image' : 'type-Video';
		const icon = item.isImage ? 'image.svg' : 'video.svg';
		const altText = item.isImage ? 'Image' : 'Video';
		return `<div class="relative group/item theItem" style="direction:ltr;border-color:#a78bfa59;padding:.625rem;border-width:1px;" title="${safeName}">
			<span class="absolute flex items-center bg-black bg-opacity-80 text-white text-xs font-semibold px-2 py-1 rounded ${typeClass}" style="top:0;right:0;color:white;background:#a78bfa;border:1px solid #a78bfa59;">
				<img class="inline-block w-4 h-4" src="/images/${icon}" alt="${altText} icon" style="width:16px;height:16px">
			</span>
			<div class="grid-images_box-txt">
				<p style="display:none;">${safeName}</p>
				${safeThumb ? `<img class="grid-images_box-img" src="${safeThumb}" alt="${altText.toLowerCase()}" loading="lazy" decoding="async" fetchpriority="low">` : ''}
			</div>
			<div class="mt-2 bg-black bg-opacity-80 p-2 text-center text-sm rounded" style="background-color:rgba(167,139,250,.04)">
				<div class="text-subs font-semibold group-hover/item:text-main mb-1">
					<p class="truncate theName text-center">${safeName}</p>
				</div>
				<p class="text-xs theSize mb-1" style="margin:5px 0">${escapeHtml(formatBytes(item.size))}</p>
				<p><span class="ic-clock ic-before text-xs before:text-sm before:opacity-60 inline-flex items-center gap-1 py-1 px-2 rounded-full border border-soft theDate">${escapeHtml(dateText)}</span></p>
				<a class="after:absolute after:z-10 after:inset-0" href="${safePage}" aria-label="download" target="_blank"></a>
			</div>
		</div>`;
	}

	function buildItemFromFile(file) {
		const slug = String(file.slug);
		const mime = String(file.type || '');
		const ext = String(file.extension || '');
		const name = String(file.original || file.name || slug);
		const dateText = String(file.timestamp || '');
		const filePath = '/f/' + slug;
		const item = {
			html: '',
			size: Number(file.size) || 0,
			date: parseDate(dateText),
			name,
			sortName: name.toLowerCase(),
			isImage: /^image\//i.test(mime) || /^image$/i.test(ext),
			isVideo: /^video\//i.test(mime) || /^video$/i.test(ext),
			pageUrl: new URL(filePath, location.origin).href,
			thumbUrl: isValidHttpUrl(file.thumbnail) ? file.thumbnail : null,
			downloadUrl: null
		};
		item.html = buildItemHtml(item, dateText, filePath);
		return item;
	}

	function itemsFromAlbumFiles(files) {
		const items = [];
		for (const file of files) {
			if (!file || !file.slug) continue;
			items.push(buildItemFromFile(file));
		}
		return items;
	}

	// Kontrolle gegen die Meta-Description ("Explore this album with 606 files."):
	// eine unvollständige Advanced-Antwort soll nicht 24 h im Cache landen.
	function readAlbumFileCount() {
		const meta = document.querySelector('meta[name="description"]')?.content || '';
		const match = meta.match(/([\d.,]+)\s*files?\b/i);
		return match ? Number(match[1].replace(/[.,]/g, '')) : 0;
	}

	function fetchAdvancedHtml(url) {
		return new Promise((resolve) => {
			GM_xmlhttpRequest({
				method: 'GET', url: url, timeout: ADVANCED_TIMEOUT_MS,
				onload: (r) => resolve(r.status >= 200 && r.status < 300 ? r.responseText : null),
				onerror: () => resolve(null),
				ontimeout: () => resolve(null)
			});
		});
	}

	async function loadAlbumItems() {
		const albumCacheKey = ADVANCED_CACHE_PREFIX + CACHE_KEY;

		// 1) Frischer Cache → Revisit ohne einen einzigen Request.
		try {
			const cached = await getCache(albumCacheKey);
			if (cached?.timestamp && Array.isArray(cached.data) && cached.data.length) {
				if (Date.now() - cached.timestamp < CACHE_TTL) return cached.data;
				await clearCache(albumCacheKey);
			}
		} catch (e) {
			await clearCache(albumCacheKey);
		}

		// 2) Ein Request für das komplette Album.
		showLoadingIndicator(1, 'Lade Album-Daten...');
		const html = await fetchAdvancedHtml(`${location.origin}${CACHE_KEY}?advanced=1`);
		const files = html ? parseAlbumFilesFromHtml(html) : null;

		if (files?.length) {
			const items = dedupeItems(itemsFromAlbumFiles(files));
			document.getElementById('bunkr-loader')?.remove();

			const expected = readAlbumFileCount();
			if (!expected || items.length >= expected) {
				try { await setCache(albumCacheKey, { timestamp: Date.now(), data: items }); } catch (e) {}
				// v1-Seitencaches sind jetzt Ballast — und würden einen späteren Fallback
				// mit veralteten Teilseiten füttern.
				void clearPageCache(CACHE_KEY);
				void clearCache(CACHE_KEY);
			} else {
				console.warn(`[Bunkr Ultimate v2] Advanced-Ansicht unvollständig: ${items.length} von ${expected} Dateien.`);
			}
			return items;
		}

		// 3) Fallback: Pagination aus v1 (Advanced-Seite nicht lesbar oder leer).
		document.getElementById('bunkr-loader')?.remove();
		console.warn('[Bunkr Ultimate v2] Advanced-Ansicht nicht lesbar — Fallback auf Seiten-Pagination.');
		return loadAllPages();
	}

	async function loadAllPages() {
		try {
			const cachedWrapper = await getCache(CACHE_KEY);
			if (cachedWrapper?.timestamp && Array.isArray(cachedWrapper.data)) {
				if (Date.now() - cachedWrapper.timestamp < CACHE_TTL) {
					// 4.6.2: Alte, von der Probe aufgeblähte Album-Caches einmalig
					// deduplizieren und neu ablegen.
					const cleanData = dedupeItems(cachedWrapper.data);
					if (cleanData.length !== cachedWrapper.data.length) {
						await setCache(CACHE_KEY, { timestamp: Date.now(), data: cleanData });
					}
					return cleanData;
				}
				await clearCache(CACHE_KEY);
			}
		} catch (e) {
			await clearCache(CACHE_KEY);
		}

		const currentUrl = window.location.href.split("?")[0];
		const totalPages = detectTotalPages();

		showLoadingIndicator(totalPages);

		const pageItems = new Map();       // pageNo -> items
		const cachedPages = new Set();     // kam aus IndexedDB
		const fetchedPages = new Set();    // frisch geladen
		const failedPages = [];
		const MAX_PARALLEL = 8;
		let completed = 0;

		for (let start = 1; start <= totalPages; start += MAX_PARALLEL) {
			const batch = [];
			for (let p = start; p < Math.min(start + MAX_PARALLEL, totalPages + 1); p++) {
				batch.push((async () => {
					const cached = await getCachedPage(CACHE_KEY, p);
					if (cached !== null) {
						pageItems.set(p, cached);
						cachedPages.add(p);
					} else {
						const items = await fetchPageWithRetry(`${currentUrl}?page=${p}`);
						if (items === null) {
							failedPages.push(p);
						} else {
							pageItems.set(p, items);
							fetchedPages.add(p);
						}
					}
					completed++; updateLoadingIndicator(completed, totalPages);
				})());
			}
			await Promise.all(batch);
		}

		const seen = new Set();
		const allItemsData = [];
		const pagesToCache = [];
		const cachedPagesToDelete = [];

		// 4.6.2: Zusammenführen mit globaler Dedupe. Jede Seite trägt nur ihre NEUEN
		// Items bei — sonst vervielfacht ein Album, das Bunkr auf mehreren ?page=N
		// identisch ausliefert, das Grid.
		for (const p of [...pageItems.keys()].sort((a, b) => a - b)) {
			const items = pageItems.get(p);
			const fresh = takeNewItems(items, seen);

			if (fresh.length) {
				allItemsData.push(...fresh);
				if (fetchedPages.has(p)) pagesToCache.push([p, items]);
			} else if (cachedPages.has(p)) {
				// Redundanter Alt-Eintrag aus früheren 4.6-Versionen → weg.
				cachedPagesToDelete.push(p);
			}
		}

		await Promise.all([
			...pagesToCache.map(([p, items]) => setCachedPage(CACHE_KEY, p, items)),
			...cachedPagesToDelete.map(p => clearCache(pageCacheKey(CACHE_KEY, p)))
		]);

		// 4.6.2: Erste Probe einzeln (normales Album-Ende = 1 Request). Nur wenn dort
		// NEUE Items kommen, weiterprüfen — in 8er-Blöcken, parallel.
		let probe = totalPages + 1;
		let firstProbe = true;
		let probeChecked = 0;

		while (probe <= PAGE_HARD_CAP) {
			const start = probe;
			const end = firstProbe ? start : Math.min(start + MAX_PARALLEL - 1, PAGE_HARD_CAP);
			firstProbe = false;
			updateProbeIndicator(start, end, probeChecked);

			const results = await Promise.all(
				Array.from({ length: end - start + 1 }, async (_, offset) => {
					const pageNo = start + offset;
					const cached = await getCachedPage(CACHE_KEY, pageNo);

					if (cached !== null) return { pageNo, items: cached, fromCache: true };
					return {
						pageNo,
						items: await fetchPageOnce(`${currentUrl}?page=${pageNo}`, true),
						fromCache: false
					};
				})
			);

			const probePagesToCache = [];
			let stopProbe = false;

			// Promise.all erhält die Array-Reihenfolge → die erste Seite ohne neue
			// Items entscheidet zuverlässig, wo das Album endet.
			for (const { pageNo, items, fromCache } of results) {
				probeChecked++;
				updateProbeIndicator(start, end, probeChecked);

				if (items === null) {
					if (!failedPages.includes(pageNo)) failedPages.push(pageNo);
					stopProbe = true;
					break;
				}

				const fresh = takeNewItems(items, seen);
				if (!fresh.length) {
					if (fromCache) await clearCache(pageCacheKey(CACHE_KEY, pageNo));
					stopProbe = true;
					break;
				}

				allItemsData.push(...fresh);
				if (!fromCache) probePagesToCache.push([pageNo, items]);
			}

			await Promise.all(
				probePagesToCache.map(([p, items]) => setCachedPage(CACHE_KEY, p, items))
			);

			if (stopProbe) break;
			probe = end + 1;
		}

		document.getElementById('bunkr-loader')?.remove();

		if (failedPages.length === 0) {
			try { await setCache(CACHE_KEY, { timestamp: Date.now(), data: allItemsData }); } catch (e) {}
		} else {
			showPartialBanner(failedPages.length);
		}
		return allItemsData;
	}

	function showPartialBanner(failedCount) {
		document.getElementById('bunkr-partial-banner')?.remove();
		const bar = document.createElement('div');
		bar.id = 'bunkr-partial-banner';
		const text = document.createElement('span');
		text.textContent = `Album unvollständig — ${failedCount} Seite(n) fehlen.`;
		const btn = document.createElement('button');
		btn.textContent = 'Erneut laden';
		btn.addEventListener('click', () => location.reload());
		bar.append(text, btn);
		document.body.appendChild(bar);
	}

	function showLoadingIndicator(total, label = 'Lade Seiten...') {
		document.getElementById('bunkr-loader')?.remove();
		const loader = document.createElement('div');
		loader.id = 'bunkr-loader';
		loader.innerHTML = `<div style="margin-bottom: 10px;">${label}</div><div id="loader-progress">0 / ${total}</div>`;
		document.body.appendChild(loader);
	}
	function updateLoadingIndicator(current, total) { const p = document.getElementById('loader-progress'); if (p) p.textContent = `${current} / ${total}`; }
	// 4.6.1: Die Zusatz-Probe lief vorher ohne jede Rückmeldung — der Loader stand still
	// auf "1 / 1" und es sah wie ein Hänger aus.
	function updateProbeIndicator(start, end, checked) {
		const loader = document.getElementById('bunkr-loader');
		if (!loader) return;
		if (loader.firstElementChild) {
			loader.firstElementChild.textContent = `Prüfe Seiten ${start}–${end}...`;
		}
		const progress = loader.querySelector('#loader-progress');
		if (progress) progress.textContent = `${checked} Zusatzseiten geprüft`;
	}

	async function prepareItems() {
		if (isLoadingPages) { pendingPrepare = true; return; }
		if (cachedAllItemsData.length === 0) {
			isLoadingPages = true;
			try { cachedAllItemsData = await loadAlbumItems(); } finally { isLoadingPages = false; }
			if (pendingPrepare) { pendingPrepare = false; return prepareItems(); }
		}

		activeSortedItems = cachedAllItemsData.filter(item => {
			const typeMatch = (currentFilter === "all") || (currentFilter === "images" && item.isImage) || (currentFilter === "videos" && item.isVideo);
			const sizeInMB = item.size / (1024 * 1024); // Rechnet die internen Bytes für den Filter in MB um
			return typeMatch && (sizeInMB >= sizeFilterMin && sizeInMB <= sizeFilterMax);
		});

		if (currentSort === "random") {
			// Fisher-Yates Shuffle
			for (let i = activeSortedItems.length - 1; i > 0; i--) {
				const j = Math.floor(Math.random() * (i + 1));
				[activeSortedItems[i], activeSortedItems[j]] = [activeSortedItems[j], activeSortedItems[i]];
			}
		} else {
			activeSortedItems.sort((a, b) => {
				const dir = sortDirections[currentSort] === "desc" ? -1 : 1;
				if (currentSort === "size") return (a.size - b.size) * dir;
				if (currentSort === "date") return (a.date - b.date) * dir;
				if (currentSort === "name") return nameCollator.compare(a.sortName, b.sortName) * dir; // FIX #1
				return 0;
			});
		}
		currentlyRenderedCount = 0;
		const table = document.querySelector(".grid-images");
		if (table) table.innerHTML = '';
		renderNextBatch(60);

		// FIX #3: Saubere Button-Beschriftung mit Pfeil — robust gegen beliebigen button.textContent
		['size', 'date', 'name'].forEach(key => {
			const btn = document.querySelector(`.btn${key.charAt(0).toUpperCase() + key.slice(1)}`);
			if (!btn) return;
			const label = key.charAt(0).toUpperCase() + key.slice(1);
			btn.innerHTML = label + (currentSort === key ? ' ' + getArrowSVG(sortDirections[key]) : '');
			btn.classList.toggle("current", currentSort === key);
		});
		const rBtn = document.querySelector(".btnRandom");
		if (rBtn) rBtn.classList.toggle("current", currentSort === "random");
		document.querySelectorAll(".filterBtn").forEach(btn => btn.classList.toggle("current", btn.dataset.filter === currentFilter));
	}
	function getArrowSVG(direction) {
		return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 330 330" fill="#fff" height="10px" width="10px" style="transform: rotate(${direction === "asc" ? "180deg" : "0deg"}); margin-left:4px;"><path d="M325.606,229.393l-150.004-150C172.79,76.58,168.974,75,164.996,75c-3.979,0-7.794,1.581-10.607,4.394l-149.996,150c-5.858,5.858-5.858,15.355,0,21.213c5.857,5.857,15.355,5.858,21.213,0l139.39-139.393l139.397,139.393C307.322,253.536,311.161,255,315,255c3.839,0,7.678-1.464,10.607-4.394C331.464,244.748,331.464,235.251,325.606,229.393z"/></svg>`;
	}
	function renderNextBatch(amount) {
		if (isRendering) return;
		const table = document.querySelector(".grid-images");
		if (!table || currentlyRenderedCount >= activeSortedItems.length) return;

		isRendering = true;
		const endIndex = Math.min(currentlyRenderedCount + amount, activeSortedItems.length);
		const fragment = document.createDocumentFragment();
		const tempDiv = document.createElement('div');

		for (let i = currentlyRenderedCount; i < endIndex; i++) {
			tempDiv.innerHTML = activeSortedItems[i].html;
			fragment.appendChild(tempDiv.firstElementChild);
		}
		table.appendChild(fragment);
		currentlyRenderedCount = endIndex;
		isRendering = false;
	}

	// ==========================================
	// 6. GALLERY CAROUSEL SYSTEM
	// ==========================================
	// Max. fertig geladene Bilder im RAM. Fenster (2*preloadCount+1) wird immer gehalten,
	// der Rest wird nach Entfernung zum aktuellen Bild verdrängt.
	const MAX_IMAGE_CACHE = 12;
	let carouselState = {
		isOpen: false,
		currentIndex: 0,
		items: [],
		isLoading: false,
		preloadCount: parseInt(localStorage.getItem('bunkr_preload_count') ?? '3', 10),
		// NEU: Render-Token. Jeder async Callback prüft ihn — eine spät eintreffende
		// Antwort einer alten Seite überschreibt nie das neue Bild.
		renderToken: 0,
		// Map<index, {promise} | {img, url, isPreview}> – fertig geladene + decodierte <img>
		imageCache: new Map(),
		// EIN AbortController pro Öffnung. Nur beim Schließen abgebrochen — Indexwechsel
		// brechen nichts mehr ab (das erzeugte vergiftete null-Einträge → Dauer-Spinner).
		resolveAbortController: null,
		warmupAbortController: null
	};

	// --- CAROUSEL HELPER FUNCTIONS ---
	function nextImage() {
		loadImageAtIndex((carouselState.currentIndex + 1) % carouselState.items.length);
	}
	function previousImage() {
		loadImageAtIndex((carouselState.currentIndex - 1 + carouselState.items.length) % carouselState.items.length);
	}
	function jumpToImage() {
		const input = document.getElementById('carousel-jump-input');
		const num = parseInt(input.value);
		if (num > 0 && num <= carouselState.items.length) loadImageAtIndex(num - 1);
	}
	function closeCarousel() {
		carouselState.isOpen = false;
		carouselState.renderToken++;                       // alle ausstehenden Callbacks entwerten
		document.getElementById('carousel-wrapper')?.classList.remove('active');
		stopWarmup();
		carouselState.resolveAbortController?.abort();
		carouselState.resolveAbortController = null;
		carouselState.isLoading = false;
		// FIX 4.5.2: zuletzt gezeigtes <img> aus dem (nur ausgeblendeten) Carousel-DOM
		// lösen — sonst bleibt dessen decodierte Bitmap im RAM hängen.
		document.querySelector('#carousel-wrapper .carousel-image-wrapper')?.replaceChildren();
		// Decodierte Bilder freigeben — imageCache ist der eigentliche RAM-Fresser.
		carouselState.imageCache.clear();
	}

	// Standard-Mindesthöhe (px)
	const DEFAULT_MIN_HEIGHT = 1000;

	// Liest den gespeicherten Wert – fällt auf den Standard zurück
	function getMinDownloadHeight() {
		return GM_getValue("minDownloadHeight", DEFAULT_MIN_HEIGHT);
	}

	// Menüpunkt: Wert ändern + speichern
	GM_registerMenuCommand("Mindesthöhe für Downloads ändern", () => {
		const input = prompt(
			"Neue Mindesthöhe in px (aktuell: " + getMinDownloadHeight() + "):",
			getMinDownloadHeight()
		);
		const parsed = parseInt(input, 10);
		if (!isNaN(parsed) && parsed > 0) {
			GM_setValue("minDownloadHeight", parsed);
			alert("Gespeichert: " + parsed + " px");
		} else {
			alert("Ungültige Eingabe – Wert nicht geändert.");
		}
	});

	// Download nur, wenn Originalbild mindestens die gespeicherte Höhe hat.
	// FIX 1.1: knownHeight (aus dem bereits geladenen Karussell-/FastView-Bild) vermeidet
	// den zweiten Download derselben Datei — vorher lud die Probe das Original komplett.
	function downloadIfTallEnough(url, name, knownHeight) {
		const min = getMinDownloadHeight();
		if (Number.isFinite(knownHeight) && knownHeight > 0) {
			if (knownHeight >= min) GM_download({ url: url, name: name, saveAs: false });
			return;
		}
		const probe = new Image();
		probe.onload = () => {
			if (probe.naturalHeight >= min) {
				GM_download({ url: url, name: name, saveAs: false });
			}
			// sonst: still überspringen
		};
		probe.onerror = () => {
			// Höhe nicht ermittelbar → fail-open
			GM_download({ url: url, name: name, saveAs: false });
		};
		probe.src = url;
	}

	function downloadImage() {
		const item = carouselState.items[carouselState.currentIndex];
		if (!item) return;
		// Nur ein bestätigtes Original darf als Download dienen. Das Thumbnail wäre
		// sonst ein pixeliges "Original" mit falschem Dateinamen.
		if (!isValidHttpUrl(item.downloadUrl)) {
			retryCurrentImage();
			alert('Original wird noch aufgelöst — bitte kurz warten und erneut klicken.');
			return;
		}
		let url = fixCDNUrl(item.downloadUrl);
		let name = item.name;
		if (!name || name.startsWith('bunkr-image')) name = url.split('/').pop().split('?')[0];
		// FIX 1.1: Höhe des bereits decodierten Karussell-Bildes nutzen — kein zweiter Download.
		const knownHeight = carouselState.imageCache.get(carouselState.currentIndex)?.img?.naturalHeight;
		downloadIfTallEnough(url, name, knownHeight);
	}

	// --- CAROUSEL NAVIGATION SETUPS ---
	function setupSmartClickNavigation() {
		document.addEventListener('click', (e) => {
			if (!carouselState.isOpen) return;

			const imageWrapper = document.querySelector('.carousel-image-wrapper');
			const clickedImage = e.target.closest('.carousel-image');
			const clickedControls = e.target.closest('.carousel-controls');
			if (clickedControls || e.target.closest('button')) return;

			if (clickedImage) {
				downloadImage();
				setTimeout(() => nextImage(), 300);
			} else if (imageWrapper && e.target.closest('.carousel-image-wrapper')) {
				nextImage();
			}
		}, true);
	}
	function setupCompleteNavigation() {
		document.addEventListener('keydown', (e) => {
			if (document.activeElement && ['input', 'textarea'].includes(document.activeElement.tagName.toLowerCase())) return;
			if (!carouselState.isOpen) return;

			const key = e.key.toLowerCase();
			if (e.key === 'ArrowLeft' || key === 'a') { e.preventDefault(); previousImage(); }
			if (e.key === 'ArrowRight' || key === 'd') { e.preventDefault(); nextImage(); }
			if (e.key === 'Escape') { e.preventDefault(); closeCarousel(); }
			if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); downloadImage(); }
		}, true);

		document.addEventListener('wheel', throttle((e) => {
			// Kein isLoading-Gate mehr: das vorherige Bild bleibt stehen, das nächste darf
			// im Hintergrund fertig werden, ohne das Blättern zu blockieren.
			if (!carouselState.isOpen) return;
			if (e.deltaY < 0) nextImage(); else if (e.deltaY > 0) previousImage();
		}, 300), { passive: true });

		document.addEventListener('contextmenu', (e) => {
			if (!carouselState.isOpen) return;
			const wrapper = document.getElementById('carousel-wrapper');
			if (wrapper?.classList.contains('active')) {
				e.preventDefault();
				setTimeout(() => closeCarousel(), 150);
			}
		}, true);
	}

	// ==========================================
	// 6b. GETEILTER URL-RESOLVER (Karussell + FastView + Warm-up)
	// ==========================================
	// Alte Architektur: AbortController pro Aufruf + index-basierter Cache → jeder
	// Indexwechsel brach das Promise ab, das gerade konsumiert wurde → null im Cache →
	// Spinner für immer. Neu: EIN Cache pro UUID, unabhängig vom Karussell-Lebenszyklus.
	// Abbruch setzt den Eintrag auf 'error' (retrybar, verbraucht keinen Fehlversuch).
	// Dazu harte Timeouts und ein Semaphor mit 3 parallelen Requests statt 12 — die 12
	// parallelen /f/-Abfragen waren die Ursache für "lädt ewig / gar nicht".
	const RESOLVE_TIMEOUT_MS = 9000;
	const RESOLVE_CONCURRENCY = 3;
	const RESOLVE_MAX_TRIES = 3;
	const urlState = new Map();   // Datei-Schlüssel -> { status: 'pending'|'ready'|'error', url, promise, tries }
	let pendingResolves = 0;

	function createLimiter(max) {
		let active = 0;
		const queue = [];
		const pump = () => { while (active < max && queue.length) { active++; queue.shift()(); } };
		return (fn) => new Promise((resolve, reject) => {
			queue.push(() => {
				Promise.resolve().then(fn).then(resolve, reject).finally(() => { active--; pump(); });
			});
			pump();
		});
	}
	const resolveLimiter = createLimiter(RESOLVE_CONCURRENCY);

	// GM_xmlhttpRequest statt fetch(): echter Timeout, kein connect-src/CSP-Problem,
	// echter onabort. Ein fetch() ohne Timeout blieb bei Netzwerkproblemen endlos hängen.
	function gmText(url, signal) {
		return new Promise((resolve, reject) => {
			let settled = false;
			const done = (fn, arg) => { if (settled) return; settled = true; fn(arg); };
			const req = GM_xmlhttpRequest({
				method: 'GET', url: url, timeout: RESOLVE_TIMEOUT_MS,
				onload: (r) => (r.status >= 200 && r.status < 300) ? done(resolve, r.responseText) : done(reject, new Error('HTTP ' + r.status)),
				onerror: () => done(reject, new Error('Netzwerkfehler')),
				ontimeout: () => done(reject, new Error('Timeout')),
				onabort: () => done(reject, new Error('aborted'))
			});
			if (!signal) return;
			if (signal.aborted) { try { req.abort(); } catch (e) {} return; }
			signal.addEventListener('abort', () => { try { req.abort(); } catch (e) {} }, { once: true });
		});
	}

	// Fallback, falls GM_xmlhttpRequest nicht durchkommt (fehlendes @connect für die
	// genutzte Bunkr-Domain, Script-Manager-Blockade o.ä.). Eigener Timeout — ohne den
	// hing der alte Code bei Timeouts endlos.
	function nativeText(url, signal) {
		return new Promise((resolve, reject) => {
			const ctrl = new AbortController();
			const timer = setTimeout(() => { try { ctrl.abort(); } catch (e) {} reject(new Error('Timeout')); }, RESOLVE_TIMEOUT_MS);
			const onAbort = () => { try { ctrl.abort(); } catch (e) {} reject(new Error('aborted')); };
			if (signal) {
				if (signal.aborted) { clearTimeout(timer); reject(new Error('aborted')); return; }
				signal.addEventListener('abort', onAbort, { once: true });
			}
			fetch(url, { signal: ctrl.signal, credentials: 'include' })
			.then(r => (r.ok ? r.text() : Promise.reject(new Error('HTTP ' + r.status))))
			.then(t => { clearTimeout(timer); resolve(t); },
				  e => { clearTimeout(timer); reject(e); });
		});
	}

	async function fetchText(url, signal) {
		try {
			return await gmText(url, signal);
		} catch (err) {
			if (signal?.aborted || err?.message === 'aborted') throw err;
			return nativeText(url, signal);
		}
	}

	function finishResolve() {
		pendingResolves = Math.max(0, pendingResolves - 1);
		if (!pendingResolves) togglePreloadDot(false);
	}

	// Der eigentliche Auflösungsweg: Sign-Token aus Cache → sonst /f/-Seite → Bild-URL.
	async function doResolve(item, signal) {
		const quick = await getQuickSignedUrl(item);
		if (quick) return quick;
		if (signal?.aborted) throw new Error('aborted');
		const html = await resolveLimiter(() => fetchText(item.pageUrl, signal));
		const url = await extractHiResUrl(html, null, item.pageUrl, signal);
		if (!url) throw new Error('keine Bild-URL in der Seite');
		return url;
	}

	// Liefert IMMER ein Ergebnis: { url, isPreview }.
	// isPreview=true bedeutet: nur die Vorschau (Album-Thumbnail) ist verfügbar.
	function resolveImageUrl(item, signal) {
		if (!item) return Promise.reject(new Error('kein Item'));
		if (isValidHttpUrl(item.downloadUrl)) return Promise.resolve({ url: item.downloadUrl, isPreview: false });

		const fileKey = extractFileKey(item.pageUrl) || extractFileKey(item.thumbUrl);
		if (!item.pageUrl) {
			const prev = getPreviewUrl(item);
			return prev ? Promise.resolve({ url: prev, isPreview: true }) : Promise.reject(new Error('keine Seiten-URL'));
		}

		// Kein Cache-Key ableitbar → direkt auflösen, ohne Dedup (kein Blocker).
		if (!fileKey) {
			return doResolve(item, signal).then(
				(url) => ({ url, isPreview: false }),
				(err) => {
					const prev = getPreviewUrl(item);
					if (prev && !(signal?.aborted || err?.message === 'aborted')) return { url: prev, isPreview: true };
					throw err;
				}
			);
		}

		const hit = urlState.get(fileKey);
		if (hit?.status === 'ready') {
			// FIX 1.2.1: Nur nutzen, wenn die gecachte URL zur Datei passt — sonst neu auflösen.
			if (signedUrlMatchesKey(hit.url, fileKey)) return Promise.resolve({ url: hit.url, isPreview: false });
			urlState.delete(fileKey);
		}
		if (hit?.status === 'pending') return hit.promise;
		if (hit?.status === 'error' && hit.tries >= RESOLVE_MAX_TRIES) {
			const prev = getPreviewUrl(item);
			return prev ? Promise.resolve({ url: prev, isPreview: true }) : Promise.reject(new Error('aufgegeben'));
		}

		const prevTries = hit?.tries || 0;
		const entry = { status: 'pending', url: null, promise: null, tries: prevTries + 1 };
		urlState.set(fileKey, entry);
		pendingResolves++;
		togglePreloadDot(true);

		entry.promise = doResolve(item, signal).then(
			(url) => {
				entry.status = 'ready'; entry.url = url; entry.promise = null;
				finishResolve();
				return { url, isPreview: false };
			},
			(err) => {
				const aborted = signal?.aborted || err?.message === 'aborted';
				entry.status = 'error'; entry.url = null; entry.promise = null;
				// Ein Abbruch zählt nicht als Fehlversuch. Sonst verbraucht schnelles
				// Blättern alle 3 Versuche und das Bild bleibt dauerhaft kaputt.
				if (aborted) entry.tries = prevTries;
				finishResolve();
				const prev = getPreviewUrl(item);
				if (prev && !aborted) return { url: prev, isPreview: true };
				throw err;
			}
		);
		return entry.promise;
	}

	// Retry-Button: Fehlerzähler zurücksetzen, Bild-Cache verwerfen, neu laden.
	function retryCurrentImage() {
		const idx = carouselState.currentIndex;
		const item = carouselState.items[idx];
		if (!item) return;
		const fileKey = extractFileKey(item.pageUrl) || extractFileKey(item.thumbUrl);
		const entry = fileKey ? urlState.get(fileKey) : null;
		if (entry) { entry.status = 'error'; entry.tries = 0; entry.promise = null; entry.url = null; }
		carouselState.imageCache.delete(idx);
		item.downloadUrl = null;
		loadImageAtIndex(idx);
	}

	// --- CAROUSEL CORE LOGIC ---
	function togglePreloadDot(show) {
		document.getElementById('carousel-preload-dot')?.classList.toggle('active', !!show);
	}

	// Löst URL auf, lädt UND decodiert das Bild → Einsatz ohne Flash/Platzhalter.
	// Liefert ein bereits fertiges <img>-Objekt aus dem Cache, wenn vorhanden.
	async function getFullImage(index) {
		const item = carouselState.items[index];
		if (!item) throw new Error('no item');

		const cached = carouselState.imageCache.get(index);
		if (cached?.img) return cached;                 // auch Vorschau ist ein gültiges Ergebnis
		if (cached?.promise) return cached.promise;

		const entry = {};
		entry.promise = (async () => {
			const res = await resolveImageUrl(item, carouselState.resolveAbortController?.signal);
			const url = res?.url;
			if (!isValidHttpUrl(url)) throw new Error('resolve failed');
			// Nur ein Original darf item.downloadUrl werden — sonst würde die Vorschau
			// als "Original" gecacht (pixeliges Bild + Download in Thumbnail-Auflösung).
			if (!res.isPreview) item.downloadUrl = url;

			ensurePreconnectForUrl(url);
			const img = new Image();
			img.className = 'carousel-image' + (res.isPreview ? ' is-preview' : '');
			img.loading = 'eager';
			img.decoding = 'async';
			img.alt = item.name || '';
			img.fetchPriority = index === carouselState.currentIndex ? 'high' : 'low';
			img.src = url;

			// Bytes laden UND decodieren – erst dann ist der Einsatz flackerfrei
			try {
				await img.decode();
			} catch (e) {
				await new Promise((res2, rej) => {
					if (img.complete) return img.naturalWidth ? res2() : rej(new Error('decode failed'));
					img.addEventListener('load', res2, { once: true });
					img.addEventListener('error', () => rej(new Error('load failed')), { once: true });
				});
			}

			const ready = { img, url, isPreview: !!res.isPreview };
			if (carouselState.imageCache.get(index) === entry) {
				carouselState.imageCache.set(index, ready);
				trimImageCache();
			}
			return ready;
		})();

		carouselState.imageCache.set(index, entry);
		try { return await entry.promise; }
		catch (e) {
			if (carouselState.imageCache.get(index) === entry) carouselState.imageCache.delete(index);
			throw e;
		}
	}

	function trimImageCache() {
		const { imageCache, items, currentIndex, preloadCount } = carouselState;
		const n = items.length;
		if (!n) return;

		const radius = Math.min(preloadCount, Math.floor((n - 1) / 2));
		// Karussell läuft im Kreis → Abstand über beide Enden messen
		const distance = (i) => {
			const d = Math.abs(i - currentIndex);
			return Math.min(d, n - d);
		};
		// Das Fenster darf nie unterschritten werden
		const limit = Math.max(MAX_IMAGE_CACHE, Math.min(n, 2 * radius + 1));

		const candidates = [...imageCache.entries()]
		.filter(([i, entry]) =>
				!entry?.promise &&          // laufende Resolves NIE verdrängen (sonst Doppel-Fetch)
				entry?.img &&
				!entry.img.isConnected &&   // gerade sichtbar/angehängt → behalten
				distance(i) > radius        // außerhalb des Fensters
			   )
		.sort((a, b) => distance(b[0]) - distance(a[0])); // am weitesten zuerst

		for (const [i, entry] of candidates) {
			if (imageCache.size <= limit) break;
			if (imageCache.get(i) !== entry) continue;        // Eintrag wurde ersetzt
			imageCache.delete(i);
			entry.img.removeAttribute('src');                 // Decode-Buffer freigeben
		}
	}

	// Bidirektionales Fenster: löst die Nachbar-URLs auf (billig, kein Byte-Download)
	// und lädt die DIREKTEN Nachbarn zusätzlich komplett + decodiert → instant beim Blättern.
	function preloadImagesAround(centerIndex) {
		const { items, preloadCount } = carouselState;
		if (!items.length) return;
		const signal = carouselState.resolveAbortController?.signal;

		for (let d = -preloadCount; d <= preloadCount; d++) {
			if (d === 0) continue;
			const idx = centerIndex + d;
			if (idx < 0 || idx >= items.length) continue;
			const it = items[idx];
			if (!it || it.downloadUrl) continue;
			resolveImageUrl(it, signal).then(r => {
				if (r?.url && !r.isPreview) it.downloadUrl = r.url;
			}).catch(() => {});
		}

		for (const idx of [centerIndex + 1, centerIndex - 1]) {
			if (idx >= 0 && idx < items.length) getFullImage(idx).catch(() => {});
		}
	}

	function updateCarouselMeta(index) {
		const wrapper = document.getElementById('carousel-wrapper');
		const item = carouselState.items[index];
		if (!wrapper || !item) return;
		let dName = item.name;
		if (!dName && item.downloadUrl) dName = item.downloadUrl.split('/').pop().split('?')[0];
		wrapper.querySelector('.carousel-filename').textContent = dName || '-';
		wrapper.querySelector('.carousel-filesize').textContent = 'Größe: ' + formatBytes(item.size);
		wrapper.querySelector('.carousel-counter').textContent = `Bild ${index + 1} / ${carouselState.items.length}`;
		wrapper.querySelector('.carousel-progress-bar').style.width = ((index + 1) / carouselState.items.length) * 100 + '%';
	}
	function setHdState(state, text) {
		const el = document.getElementById('carousel-hd-state');
		if (!el) return;
		el.className = 'carousel-hd-state' + (state ? ' is-' + state : '');
		el.textContent = text;
	}
	function setRetryVisible(visible) {
		document.getElementById('carousel-retry-btn')?.classList.toggle('is-visible', !!visible);
	}
	// 4.6: Bildmaße des Originals im Panel.
	function setDims(text) {
		const el = document.getElementById('carousel-dims');
		if (el) el.textContent = text;
	}

	function loadImageAtIndex(index) {
		if (index < 0 || index >= carouselState.items.length) return;
		const wrapper = document.getElementById('carousel-wrapper');
		if (!wrapper) return;
		const imageWrapper = wrapper.querySelector('.carousel-image-wrapper');
		const token = ++carouselState.renderToken;   // entwertet alle älteren Callbacks

		carouselState.currentIndex = index;
		updateCarouselMeta(index);
		setRetryVisible(false);
		setDims('…');

		// Nur beim allerersten Bild einen Spinner. Danach bleibt das alte Bild stehen,
		// bis das neue fertig decodiert ist → kein Platzhalter-Flackern ("SVG").
		if (!imageWrapper.querySelector('.carousel-image')) {
			imageWrapper.innerHTML = '<div class="carousel-loading"></div>';
		}

		preloadImagesAround(index);

		carouselState.isLoading = true;
		setHdState('loading', '● Original wird geladen …');

		getFullImage(index).then(({ img, isPreview }) => {
			if (token !== carouselState.renderToken || !carouselState.isOpen) return;
			imageWrapper.replaceChildren(img);   // bereits decodiert → sofort
			carouselState.isLoading = false;
			setHdState(isPreview ? 'fail' : 'hd', isPreview ? '⚠ nur Vorschau verfügbar' : '✔ Original');
			setRetryVisible(!!isPreview);
			const dims = (img.naturalWidth && img.naturalHeight)
				? `${img.naturalWidth} × ${img.naturalHeight} px`
				: '–';
			setDims(dims + (isPreview ? ' · Vorschau' : ''));
			trimImageCache();                    // altes Bild darf jetzt raus
			preloadImagesAround(index);
		}).catch(() => {
			if (token !== carouselState.renderToken) return;
			carouselState.isLoading = false;
			if (!imageWrapper.querySelector('.carousel-image')) {
				imageWrapper.innerHTML = '<div style="color:#f87171;text-align:center;font-family:\'Courier New\',monospace;font-size:14px;">Bild konnte nicht geladen werden</div>';
			}
			setHdState('fail', '⚠ Laden fehlgeschlagen');
			setRetryVisible(true);
			setDims('–');
		});
	}

	// ==========================================
	// 6c. WARM-UP (optional, standardmäßig AUS)
	// ==========================================
	// Löst NUR URLs im Voraus auf — keine Bild-Bytes. Das ist der entscheidende
	// Unterschied zu "alles vorladen": die Bandbreite bleibt für das sichtbare Bild frei.
	// 2er-Gruppen, 350 ms Pause, max. 40 Bilder, pausiert sofort beim Blättern.
	const WARMUP_MAX = 40;
	const WARMUP_BATCH = 2;
	const WARMUP_PAUSE_MS = 350;

	function isWarmupOn() {
		return document.getElementById('carousel-warmup-toggle')?.dataset.on === '1';
	}
	function stopWarmup() {
		carouselState.warmupAbortController?.abort();
		carouselState.warmupAbortController = null;
	}
	async function startWarmup() {
		if (!isWarmupOn()) return;
		stopWarmup();
		const ctrl = new AbortController();
		carouselState.warmupAbortController = ctrl;
		const signal = ctrl.signal;
		// FIX 4.5.2: Shared Resolves hängen am Karussell-Signal, nicht am Warm-up-Signal.
		// Sonst killt "Warm-up aus" einen laufenden Resolve, auf den evtl. gerade das
		// sichtbare Bild wartet. Warm-up-Signal steuert nur noch die Schleife (neue Arbeit).
		const resolveSignal = carouselState.resolveAbortController?.signal;
		const total = carouselState.items.length;
		let done = 0, busyWaits = 0;

		for (let i = 0; i < total && done < WARMUP_MAX; i += WARMUP_BATCH) {
			if (signal.aborted || !carouselState.isOpen || !isWarmupOn()) break;
			if (carouselState.isLoading) {
				// User navigiert gerade → Bandbreite nicht klauen
				if (++busyWaits > 20) break;
				await new Promise(r => setTimeout(r, WARMUP_PAUSE_MS));
				i -= WARMUP_BATCH;
				continue;
			}
			busyWaits = 0;
			const batch = carouselState.items.slice(i, i + WARMUP_BATCH).filter(it => it && !it.downloadUrl);
			if (!batch.length) continue;
			await Promise.all(batch.map(it => resolveImageUrl(it, resolveSignal).then(r => {
				if (r?.url && !r.isPreview) it.downloadUrl = r.url;
			}).catch(() => {})));
			done += batch.length;
			await new Promise(r => setTimeout(r, WARMUP_PAUSE_MS));
		}
	}

	function createCarouselDOM() {
		let wrapper = document.getElementById('carousel-wrapper');
		if (wrapper) return wrapper;

		const warmupSaved = localStorage.getItem('bunkr_warmup_on') === '1';

		wrapper = document.createElement('div');
		wrapper.id = 'carousel-wrapper';
		wrapper.innerHTML = `
            <div class="carousel-container">
                <button class="carousel-nav-button prev">‹</button>
                <button class="carousel-nav-button next">›</button>
                <div class="carousel-image-wrapper"><div class="carousel-loading"></div></div>
                <div class="carousel-controls">
                    <div class="carousel-info">
                        <div class="carousel-filename">-</div>
                        <div class="carousel-filesize">-</div>
                        <div class="carousel-counter">- / -</div>
                        <div class="carousel-dims" id="carousel-dims">–</div>
                        <div class="carousel-hd-state" id="carousel-hd-state">–</div>
                    </div>
                    <div class="carousel-actions">
                        <button class="carousel-retry-btn" id="carousel-retry-btn">↻ Retry</button>
                        <div class="carousel-preload-setting">
                            <label for="carousel-warmup-toggle" title="Löst nur URLs im Voraus auf (keine Bild-Bytes). Aus = sparsam (empfohlen)">Warm-up:</label>
                            <button id="carousel-warmup-toggle" class="carousel-toggle ${warmupSaved ? 'is-on' : ''}" data-on="${warmupSaved ? '1' : '0'}">${warmupSaved ? 'an' : 'aus'}</button>
                        </div>
                        <div class="carousel-jump">
                            <input type="number" id="carousel-jump-input" placeholder="Nr." min="1">
                            <button id="carousel-jump-btn">Go</button>
                        </div>
                        <div class="carousel-preload-setting">
                            <label for="preload-count-input">⚡ Preload:</label>
                            <input type="number" id="preload-count-input" min="0" max="10" value="${carouselState.preloadCount}">
                            <span id="carousel-preload-dot" class="preload-indicator">●</span>
                        </div>
                    </div>
                </div>
                <div class="carousel-progress-bar"></div>
                <button class="carousel-close-btn">✕</button>
            </div>
        `;

		document.body.appendChild(wrapper);

		wrapper.querySelector('.prev').addEventListener('click', () => previousImage());
		wrapper.querySelector('.next').addEventListener('click', () => nextImage());
		wrapper.querySelector('.carousel-close-btn').addEventListener('click', () => closeCarousel());
		document.getElementById('carousel-jump-btn').addEventListener('click', () => jumpToImage());
		document.getElementById('carousel-jump-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') jumpToImage(); });
		// document.getElementById('carousel-dl-btn').addEventListener('click', () => downloadImage());
		document.getElementById('carousel-retry-btn').addEventListener('click', () => retryCurrentImage());

		document.getElementById('carousel-warmup-toggle').addEventListener('click', (e) => {
			const wasOn = e.target.dataset.on === '1';
			e.target.dataset.on = wasOn ? '0' : '1';
			e.target.textContent = wasOn ? 'aus' : 'an';
			e.target.classList.toggle('is-on', !wasOn);
			localStorage.setItem('bunkr_warmup_on', wasOn ? '0' : '1');
			if (wasOn) stopWarmup();
			else startWarmup();
		});

		document.getElementById('preload-count-input').addEventListener('change', (e) => {
			const val = Math.min(10, Math.max(0, parseInt(e.target.value) || 0));
			e.target.value = val;
			carouselState.preloadCount = val;
			localStorage.setItem('bunkr_preload_count', val);
			if (carouselState.isOpen) preloadImagesAround(carouselState.currentIndex);
		});
		setupCompleteNavigation();
		setupSmartClickNavigation();
		return wrapper;
	}

	// ==========================================
	// 6d. MOV-PLAYER-FIX (Bunkrs eigener Player, /f/-Seiten)
	// ==========================================
	// Bunkr setzt bei .mov-Dateien <source type="video/quicktime">. Chrome lehnt den
	// Typ ab, obwohl der Inhalt normales H.264/AAC ist → das Video bleibt schwarz.
	// Wir melden die Quelle als video/mp4 an und laden neu, wenn der Player sie
	// vorher schon verworfen hat. Der Player entsteht erst nach einem Signatur-Request,
	// deshalb bleibt ein Observer auf neuen Quellen.
	const MOV_EXT_RE = /\.(mov|qt)([?#]|$)/i;

	function isMovSource(source) {
		const type = (source.getAttribute('type') || '').toLowerCase();
		return type === 'video/quicktime' || MOV_EXT_RE.test(source.getAttribute('src') || '');
	}

	function fixMovVideo(video) {
		if (!video || video.dataset.movFixDone === '1') return;

		const sources = Array.from(video.querySelectorAll('source')).filter(isMovSource);
		if (sources.length === 0) return;

		video.dataset.movFixDone = '1';
		for (const source of sources) source.type = 'video/mp4';

		// Wurde die Quelle vorher schon verworfen (z. B. Klick direkt nach dem Laden),
		// muss der Player neu laden, damit die korrigierte Quelle greift.
		if (video.error || video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
			video.load();
			const p = video.play();
			if (p && typeof p.catch === 'function') p.catch(() => {});
		}

		console.info('[Bunkr MOV Fix] .mov-Quelle als video/mp4 angemeldet.');
	}

	function scanMovVideos(root) {
		if (!root || root.nodeType !== 1) return;
		if (root.tagName === 'VIDEO') fixMovVideo(root);
		if (root.querySelectorAll) root.querySelectorAll('video').forEach(fixMovVideo);
	}

	function installMovPlayerFix() {
		if (!/^\/f\//.test(location.pathname)) return;
		scanMovVideos(document.body);

		new MutationObserver((mutations) => {
			for (const mutation of mutations) {
				for (const node of mutation.addedNodes) {
					if (node.nodeType === 1) scanMovVideos(node);
				}
				// Seite (oder ein anderes Script) setzt die Quelle nachträglich.
				if (mutation.type === 'attributes' && mutation.target.tagName === 'SOURCE') {
					const video = mutation.target.closest('video');
					if (video && video.dataset.movFixDone !== '1') fixMovVideo(video);
				}
			}
		}).observe(document.documentElement, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ['type', 'src'],
		});
	}

	// ==========================================
	// 7. INITIALISIERUNG ALLER MODULE
	// ==========================================
	window.addEventListener("load", () => {
		// PATCH #3: Preconnect zu bekannten Bunkr-CDNs beim ersten Page-Load
		ensurePreconnectForUrl('https://media-files.bunkr.la/');

		// --- UI CLEANUP & REDIRECTS ---
		document.querySelector('a[href="/upload"]')?.remove();
		document.querySelector('a[href="/faq"]')?.closest('li')?.remove();
		document.querySelector('a[href="https://status.bunkr.ru/"]')?.closest('li')?.remove();
		const albumsLink = document.querySelector('a[href="https://bunkr-albums.io"]'); if (albumsLink) albumsLink.href = "https://balbums.st";
		const logoLink = document.querySelector('figure > a[href="/"]'); if (logoLink) logoLink.href = "https://balbums.st";

		// --- SCROLLBAR FIX ---
		const hideScrollbar = () => { const el = document.querySelector("#modern_scroll")?.shadowRoot?.querySelector("#ms_h_container"); if (el) el.style.display = "none"; };
		hideScrollbar(); new MutationObserver(hideScrollbar).observe(document, { childList: true, subtree: true });

		// --- FASTVIEW RECHTSKLICK ---
		let zoomOverlay = null, currentZoomed = null, isFetchingFastView = false, startX=0, startY=0, fastViewToken = 0;

		const closeFastView = () => {
			fastViewToken++; // 1.2.1: späte Antworten eines offenen Bildes entwerten
			if (zoomOverlay) {
				zoomOverlay.style.display = 'none';
				zoomOverlay.innerHTML = ''; // Leert den Spinner oder das alte Bild
			}
			if (currentZoomed) {
				currentZoomed.remove();
				currentZoomed = null;
			}
			isFetchingFastView = false;
		};

		document.addEventListener('mousedown', (e) => {
			if (e.button === 2) {
				// 1. Check: Ist das Overlay bereits offen? -> Dann schließen und abbrechen!
				if (zoomOverlay && zoomOverlay.style.display === 'flex') {
					setTimeout(closeFastView, 50);
					return;
				}

				// 2. Check: Overlay ist zu -> Klick auf ein Thumbnail? -> Öffnen!
				const item = e.target.closest('.theItem');
				if (item && item.querySelector('.type-Image')) {
					startX = e.clientX;
					startY = e.clientY;

					const handleMouseUp = function(e2) {
						if (Math.abs(e2.clientX - startX) < 15 && Math.abs(e2.clientY - startY) < 15) {
							if (isFetchingFastView) return;
							isFetchingFastView = true;
							// FIX 1.2.1: Antwort eines älteren Öffnens darf das neue Bild nicht überschreiben.
							const token = ++fastViewToken;

							const itemUrl = item.querySelector('a[href^="/f/"]').href;
							// Erstes <img> ist das Typ-Badge (/images/…svg) — die Vorschau muss das Thumbnail sein.
							const itemObj = { pageUrl: itemUrl, thumbUrl: (item.querySelector('img.grid-images_box-img') || item.querySelector('img'))?.src };

							if (!zoomOverlay) {
								zoomOverlay = document.createElement('div');
								zoomOverlay.style = 'position:fixed;top:0;left:0;width:100vw;height:100vh;display:flex;justify-content:center;align-items:center;z-index:999998;background:rgba(0,0,0,0.85);';
								document.body.appendChild(zoomOverlay);

								// Linksklick auf den dunklen Hintergrund = Schließen
								zoomOverlay.addEventListener('click', (ev) => {
									if (ev.target === zoomOverlay) closeFastView();
								});

								// Scrollen im Hintergrund blockieren
								zoomOverlay.addEventListener("wheel", (ev) => { ev.preventDefault(); }, { passive: false });
							}

							zoomOverlay.style.display = 'flex';
							zoomOverlay.innerHTML = '<div class="carousel-loading"></div>'; // Nutzt das CSS vom Karussell

							// Gemeinsamer Resolver (Timeout, Ratenbegrenzung, Dedup, Retry-Cache)
							// statt nacktem fetch(). Bei Fehler bleibt die Vorschau stehen — vorher
							// schloss sich das Overlay kommentarlos, das sah wie ein Bug aus.
							const showFastViewImage = (src, isOriginal) => {
								if (zoomOverlay.style.display !== 'flex') return;
								zoomOverlay.innerHTML = '';
								currentZoomed = document.createElement('img');
								currentZoomed.src = src;
								currentZoomed.style = 'max-width:95vw;max-height:100vh;object-fit:contain;cursor:pointer;box-shadow: 0 0 20px rgba(0,0,0,0.5);';
								ensurePreconnectForUrl(src);
								// Linksklick exakt auf das Bild = Download + Schließen.
								// Nur ein echtes Original darf heruntergeladen werden.
								currentZoomed.onclick = (e3) => {
									e3.stopPropagation();
									if (isOriginal) {
										// FIX 1.1: bekannte Bildhöhe aus dem FastView-<img> statt Extra-Probe.
										downloadIfTallEnough(fixCDNUrl(src), src.split('/').pop().split('?')[0] || 'bunkr_image.jpg', currentZoomed?.naturalHeight);
									}
									setTimeout(() => closeFastView(), 200);
								};
								zoomOverlay.appendChild(currentZoomed);
								if (!isOriginal) {
									const msg = document.createElement('div');
									msg.style = 'position:absolute;bottom:28px;left:50%;transform:translateX(-50%);background:rgba(20,25,50,0.95);border:1px solid rgba(239,68,68,0.5);color:#fca5a5;padding:8px 14px;border-radius:6px;font:13px monospace;';
									msg.textContent = 'nur Vorschau — Original nicht ladbar';
									zoomOverlay.appendChild(msg);
								}
								isFetchingFastView = false;
							};

							(async () => {
								const res = await resolveImageUrl(itemObj, null).catch(() => null);
								if (!res?.url) {
									if (zoomOverlay.style.display !== 'flex') return;
									zoomOverlay.innerHTML = '';
									const msg = document.createElement('div');
									msg.style = 'position:absolute;bottom:28px;left:50%;transform:translateX(-50%);background:rgba(20,25,50,0.95);border:1px solid rgba(239,68,68,0.5);color:#fca5a5;padding:8px 14px;border-radius:6px;font:13px monospace;';
									msg.textContent = 'Original nicht ladbar (Timeout/Netzwerk)';
									zoomOverlay.appendChild(msg);
									isFetchingFastView = false;
									return;
								}
								if (token === fastViewToken) showFastViewImage(res.url, !res.isPreview);
							})();
						}
						document.removeEventListener('mouseup', handleMouseUp);
					};
					document.addEventListener('mouseup', handleMouseUp);
				}
			}
		}, true);

		// Standard-Kontextmenü robust blockieren
		document.addEventListener('contextmenu', (e) => {
			// 1. Blockieren, wenn das Overlay bereits offen ist (egal wo man klickt)
			if (zoomOverlay && zoomOverlay.style.display === 'flex') {
				e.preventDefault();
				return;
			}

			// 2. Blockieren, wenn der Rechtsklick auf einem Bild-Thumbnail landet
			// (Hier lassen wir die fehleranfällige Pixel-Rechnung absichtlich weg!)
			const item = e.target.closest('.theItem');
			if (item && item.querySelector('.type-Image')) {
				e.preventDefault();
			}
		}, true);

		// ==========================================
		// 7b. THUMBNAIL-FIX FÜR /f/* SEITEN  (v5 — pro-Href Fetch, regex extraction)
		// ==========================================
		if (/bunkr\.[a-z.]+\/f\//.test(location.href)) {
			const THUMB_SEL = '.grid-images_box-txt img.grid-images_box-img';
			const STRIP_RE  = /\.mp4_grid(?=\.[a-z0-9]+(?:$|\?))/i;
			const ID_RE     = /(?:\/f\/|\/v\/)([A-Za-z0-9_-]{8,})/;

			const isBroken = (img) => {
				const s = img.getAttribute('src') || '';
				return s === '#ZgotmplZ' || (s.length > 0 && s.startsWith('#'));
			};
			const stripGrid = (u) => u ? u.replace(STRIP_RE, '') : null;

			// HTML-Entity-Decoder ist als decodeEntities() in Sektion 3 definiert (Dedupe)

			// URL aus url(...) trotz doppelter/Einfachquote oder Entity-Quoten
			const urlFromStyleAttr = (styleAttr) => {
				if (!styleAttr) return null;
				const decoded = decodeEntities(styleAttr);
				const m = decoded.match(/url\(\s*(['"]?)([^'")\s]+)\1\s*\)/);
				if (!m || !m[2] || !/^https?:\/\//i.test(m[2])) return null;
				return m[2];
			};

			// Sucht im RAW-HTML-String nach background-image (kein DOMParser nötig!)
			const extractBgFromHtml = (html) => {
				if (!html) return null;

				// 1) .plyr__poster mit style="background-image: url(...)"
				let m = html.match(
					/<[^>]+class=["'][^"']*plyr__poster[^"']*["'][^>]*style=["']([^"']+)["'][^>]*>/i
				);
				if (m) {
					const url = urlFromStyleAttr(m[1]);
					if (url) return stripGrid(url);
				}

				// 2) <video poster="...">
				m = html.match(/<video[^>]*\bposter=["']([^"']+)["']/i);
				if (m) return stripGrid(m[1]);

				// 3) data-* Attribute (häufig bei Video-Pages)
				for (const attr of [
					'data-poster', 'data-src', 'data-thumb',
					'data-bg', 'data-thumbnail', 'data-image', 'data-original'
				]) {
					const re = new RegExp(`<[^>]+${attr}=["']([^"']+)["']`, 'i');
					const x = html.match(re);
					if (x && /^https?:\/\//i.test(x[1])) return stripGrid(x[1]);
				}

				// 4) <meta property="og:image" content="...">
				m = html.match(
					/<meta[^>]+property=["']og:image["'][^>]*content=["']([^"']+)["']/i
				);
				if (m && /^https?:\/\//i.test(m[1])) return stripGrid(m[1]);

				// 5) Fallback: erstes Element mit style="background-image: url(...)"
				m = html.match(
					/style=["'][^"']*background-image\s*:\s*url\(\s*(['"]?)([^'")\s]+)\1\s*\)/i
				);
				if (m) return stripGrid(m[2]);

				return null;
			};

			// Concurrency-begrenztes Fetching mit Cache & In-Flight-Dedup
			const cache    = new Map();   // uuid → string (nur Erfolge!)
			const inflight = new Map();   // uuid → Promise
			const MAX_PARALLEL = 4;
			let activeCount = 0;
			const waitQueue = [];

			const scheduleNext = () => {
				while (activeCount < MAX_PARALLEL && waitQueue.length) {
					waitQueue.shift()();
				}
			};

			const fetchPageHtml = (url) => new Promise((resolve) => {
				waitQueue.push(() => {
					activeCount++;
					GM_xmlhttpRequest({
						method: 'GET',
						url,
						timeout: 15000,
						onload: (r) => {
							activeCount--;
							scheduleNext();
							resolve(r.status >= 200 && r.status < 300 ? r.responseText : null);
						},
						onerror:  () => { activeCount--; scheduleNext(); resolve(null); },
						ontimeout:() => { activeCount--; scheduleNext(); resolve(null); },
					});
				});
				scheduleNext();
			});

			const fetchBgForUuid = (uuid) => {
				if (cache.has(uuid))    return Promise.resolve(cache.get(uuid));
				if (inflight.has(uuid)) return inflight.get(uuid);
				const url = new URL('/f/' + uuid, location.origin).href;
				const p = (async () => {
					try {
						const html = await fetchPageHtml(url);
						const bg = extractBgFromHtml(html);
						// FIX 4.5.2: Fehlschläge NICHT als null cachen — sonst bleibt das
						// Thumb bis zum Reload kaputt und ein späterer Retry ist nutzlos.
						if (bg) cache.set(uuid, bg);
						return bg;
					} finally {
						inflight.delete(uuid);
					}
				})();
				inflight.set(uuid, p);
				return p;
			};

			const fixOne = async (img) => {
				if (!isBroken(img)) return false;
				const item = img.closest('.theItem');
				const link = item?.querySelector('a[href]');
				if (!link) return false;

				const href = link.getAttribute('href') || link.href || '';
				const m = href.match(ID_RE);
				if (!m) return false;

				const bg = await fetchBgForUuid(m[1]);
				if (!bg || bg === img.getAttribute('src')) return false;

				img.src = bg;
				img.removeAttribute('loading');
				return true;
			};

			const fixScope = (root) => {
				const scope = (root && root.querySelectorAll) ? root : document;
				scope.querySelectorAll(THUMB_SEL).forEach(img => { void fixOne(img); });
			};

			// Mehrere verzögerte Pässe (Items können später gerendert werden)
			const runDelayedFixes = () => {
				[0, 100, 300, 800, 1500, 3000].forEach(d =>
													   setTimeout(() => fixScope(document), d));
			};
			if (document.readyState === 'complete') runDelayedFixes();
			else window.addEventListener('load', runDelayedFixes);

			// MutationObserver: childList + src-Attribute-Mutationen
			// rAF-coalesced + dedup'd — verhindert hunderte paralleler fixOne-
			// Fetches bei schnellen DOM-Repaints und halbiert CPU-Spitzen auf
			// dynamischen Albumseiten. Jeder Node wird max. 1× pro Frame gefixt.
			// (permanenter Observer: läuft nur auf /f/-Seiten, Cleanup obsolet)
			const observerQueue = new Set();
			let observerRafScheduled = false;
			const flushObserverQueue = () => {
				observerRafScheduled = false;
				const targets = Array.from(observerQueue);
				observerQueue.clear();
				for (const t of targets) { void fixOne(t); }
			};
			new MutationObserver((muts) => {
				for (const m of muts) {
					if (m.type === 'attributes' && m.target.matches?.(THUMB_SEL) && isBroken(m.target)) {
						observerQueue.add(m.target);
					} else if (m.type === 'childList') {
						for (const n of m.addedNodes) {
							if (n.nodeType !== 1) continue;
							if (n.matches?.(THUMB_SEL)) {
								if (isBroken(n)) observerQueue.add(n);
							} else if (n.querySelector?.(THUMB_SEL)) {
								n.querySelectorAll(THUMB_SEL).forEach(img => {
									if (isBroken(img)) observerQueue.add(img);
								});
							}
						}
					}
				}
				if (observerQueue.size && !observerRafScheduled) {
					observerRafScheduled = true;
					requestAnimationFrame(flushObserverQueue);
				}
			}).observe(document.body, {
				childList: true,
				subtree: true,
				attributes: true,
				attributeFilter: ['src'],
			});

			// Diagnose nach 6 s
			setTimeout(() => {
				const left = Array.from(document.querySelectorAll(THUMB_SEL)).filter(isBroken);
				if (left.length) {
					console.warn('[Bunkr ThumbFix] ' + left.length +
								 ' Thumbs noch kaputt. UUID-Fetches: ' + cache.size);
				} else {
					console.info('[Bunkr ThumbFix] ✅ Alle Thumbs ok (' + cache.size + ' unique Fetches)');
				}
			}, 6000);
		}

		// --- SORT & FILTER UI ---
		// FIX 1.1: nur auf Album-Seiten (/a/<id>). Vorher lief loadAllPages() auch auf
		// Startseite/Settings: Loader-Blitz plus zwei Requests (?page=1 und die Probe).
		if (/^\/a\//.test(location.pathname) && !/advanced=1/.test(location.href)) {
			['Size', 'Date', 'Name'].forEach(type => {
				const btn = document.querySelector(`.btn${type}`);
				if (btn) btn.addEventListener("click", () => { currentSort = type.toLowerCase(); sortDirections[currentSort] = sortDirections[currentSort] === "desc" ? "asc" : "desc"; prepareItems(); });
			});

			// --- RANDOM BUTTON (in die vorhandene Sort-Leiste einfügen) ---
			const sortWrapper = document.querySelector('.flex.bg-soft.p-1.rounded-lg.items-center');
			if (sortWrapper && !sortWrapper.querySelector('.btnRandom')) {
				const rBtn = document.createElement("button");
				rBtn.type = "button";
				rBtn.className = "btn btn-sm rounded-md font-semibold [&.current]:bg-body [&.current]:text-subs btnRandom";
				/* rBtn.textContent = "🎲 Random";*/
				rBtn.textContent = "Random";
				sortWrapper.appendChild(rBtn);
				rBtn.addEventListener("click", () => {
					const dirToggle = sortDirections[currentSort] === "desc" ? "asc" : "desc";
					// bei Random ignorieren wir dir; bei anderen Sort-Wechseln normal toggeln
					if (currentSort !== "random") sortDirections[currentSort] = dirToggle;
					currentSort = "random";
					prepareItems();
				});
			}

			const grid = document.querySelector(".grid-images");
			if (grid) {
				const wrapper = document.createElement("div"); wrapper.className = "flex bg-soft p-1 rounded-lg items-center"; wrapper.style = "margin:-20px 0 10px 0; gap:10px; flex-wrap:wrap;";
				const btnC = document.createElement("div"); btnC.className = "flex items-center"; btnC.style = "gap:6px;";
				[ { l: "Alle", f: "all" }, { l: "Bilder", f: "images" }, { l: "Videos", f: "videos" } ].forEach(({ l, f }) => {
					const b = document.createElement("button"); b.textContent = l; b.dataset.filter = f; b.className = `btn btn-sm rounded-md font-semibold [&.current]:bg-body [&.current]:text-subs filterBtn ${f === currentFilter ? 'current' : ''}`;
					b.addEventListener("click", () => { currentFilter = f; prepareItems(); }); btnC.appendChild(b);
				});
				const sInput = document.createElement("input"); sInput.placeholder = "MB ( min - max )"; sInput.style = "background:#222; color:white; border:1px solid #444; border-radius:4px; padding:0 3px; width:120px; height:32px;";
				// FIX #1: Size-Filter debounced (250ms) - verhindert Re-Sort bei jedem Tastendruck
				let sizeFilterDebounce;
				sInput.addEventListener("input", (e) => {
					clearTimeout(sizeFilterDebounce);
					sizeFilterDebounce = setTimeout(() => {
						const r = parseSizeFilter(e.target.value);
						sizeFilterMin = r.min;
						sizeFilterMax = r.max;
						prepareItems();
					}, 250);
				});
				const rBtn = document.createElement("button"); rBtn.innerHTML = "↻ Scan Neu"; rBtn.style = "background:#ef4444; color:white; border:none; padding:5px 10px; border-radius:4px; cursor:pointer; font-weight:bold; margin-left:auto;";
				// 4.6: Seiten-Cache mitlöschen, sonst kommen alte Teilseiten zurück.
				rBtn.addEventListener("click", async () => { if(confirm("Cache löschen?")) { await clearCache(ADVANCED_CACHE_PREFIX + CACHE_KEY); await clearPageCache(CACHE_KEY); await clearCache(CACHE_KEY); location.reload(); } });

				wrapper.append(btnC, sInput, rBtn); grid.parentElement.insertBefore(wrapper, grid);
			}

			window.addEventListener('scroll', throttle(() => { if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 1500) renderNextBatch(40); }, 150), { passive: true });
			prepareItems();

			// --- GALLERY BUTTON INJECTION ---
			// FIX 1.1: Polling war unbegrenzt — auf Seiten ohne Toolbar lief der Timer ewig.
			let galleryTries = 0;
			const checkGallery = () => {
				const galBtn = document.querySelector('#lunchGallery');
				if (!galBtn) {
					if (++galleryTries < 20) setTimeout(checkGallery, 500);
					return;
				}
				const newBtn = galBtn.cloneNode(true); galBtn.parentNode.replaceChild(newBtn, galBtn);
				newBtn.addEventListener('click', (e) => {
					e.preventDefault(); e.stopPropagation();
					const imgs = activeSortedItems.filter(i => i.isImage);
					if (imgs.length === 0) return alert('Keine Bilder in der aktuellen Filter-Ansicht gefunden!');
					createCarouselDOM();
					carouselState.items = imgs;
					carouselState.isOpen = true;
					carouselState.currentIndex = 0;
					carouselState.imageCache.clear();
					// FIX 4.5.2 (defensiv): altes Bild aus dem DOM lösen, damit beim Öffnen
					// kein Frame des vorherigen Albums aufblitzt und kein Decode-Buffer hängt.
					document.querySelector('#carousel-wrapper .carousel-image-wrapper')?.replaceChildren();
					// Ein Controller pro Öffnung. Abbruch nur beim Schließen — Indexwechsel
					// brechen nichts mehr ab (das erzeugte die vergifteten null-Einträge).
					carouselState.resolveAbortController = new AbortController();
					document.getElementById('carousel-wrapper').classList.add('active');
					loadImageAtIndex(0);
					setDims('–');
					startWarmup();
				});
			};
			checkGallery();
		}
	});

	// 6d: läuft direkt (document-end), nicht erst nach window.load — der Player
	// kann früher aufgebaut werden.
	installMovPlayerFix();

})();