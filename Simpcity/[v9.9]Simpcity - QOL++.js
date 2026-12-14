// ==UserScript==
// @name         Simpcity - QOL++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      10.1
// @description  FastView mit Carousel-Navigation, Downloads, Link-Umbruch, Header-Collapse, leere Posts (ohne Bild/Link) ausblenden. Goonbox-API nur on-demand beim Klick (kein Seitenladen-Overhead).
// @match        https://simpcity.cr/*
// @connect      *
// @connect      goonbox.cr
// @icon         https://i.imgur.com/dwQoMTK.png
// @tag          Eigene Scripts
// @grant        GM_download
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// ==/UserScript==

(function() {
	'use strict';

	// ========== KONFIGURATION ==========
	const CONFIG = {
		minImageHeight: 1000,
		blockedDomains: ['cdn.turbo.cr', 'turbovid.cr', 'turbo.cr', 'iwantclips.com', 'redgifs.com', 'youtube.com', 'cyberdrop.cr'],
		// blockedDomains: ['cdn.turbo.cr', 'turbovid.cr', 'turbo.cr', 'redgifs.com', 'youtube.com', 'cyberdrop.cr', 'iwantclips.com'],
		domainPatterns: [
			/:\/\/(?:[^\/]*\.)?bunkr\./i,
			/:\/\/(?:[^\/]*\.)?gofile\.io\//i,
			/:\/\/(?:[^\/]*\.)?porntrex\.com\//i,
			/:\/\/(?:[^\/]*\.)?pixeldrain\.com\//i,
			/:\/\/(?:[^\/]*\.)?bunkrrr\./i,
			/:\/\/(?:[^\/]*\.)?eporner\.com\//i,
			/:\/\/(?:[^\/]*\.)?coomer\.cr\//i
		],
		// goonbox.cr Link-Erkennung (für Klick-Handler, KEINE API-Auflösung mehr -
		// stattdessen wie früher einfach .md aus der bereits im DOM vorhandenen
		// Thumbnail-URL entfernen, und zwar erst bei Bedarf: Download-Klick / Zoom)
		goonboxLinkPattern: /^https?:\/\/(?:[^\/]*\.)?goonbox\.cr\/img\/([A-Za-z0-9]+)/i,
		// Oeffentliche API (ohne Key): liefert die Original-Datei fuer fremde Bilder.
		goonboxLegacyApiBase: 'https://goonbox.cr/api/images/',
		// v1-API: braucht einen Key und liefert nur EIGENE Bilder (fremde Bilder: 404).
		// Optional; nur als zweiter Versuch genutzt. Key im Format gbx_...
		goonboxApiBase: 'https://goonbox.cr/api/v1/images/',
		goonboxApiKey: '',
		// goonboxApiKey: 'gbx_dZia9GDXMebjO1jwbxeF48SbQZWwanEzDATuPJcm',
		goonboxApiTimeout: 8000,
		// true = <br> zwischen aufeinanderfolgenden Bildern entfernen, damit sie nebeneinander stehen.
		// Ein <br> vor normalem Text (oder anderem Inhalt) bleibt erhalten.
		removeBrBetweenImages: true,
		// false = Marker weglassen (nur noetig, wenn die Ordner-Extension den
		// "@@host@@"-Marker noch nicht kennt).
		hostMarker: true,
		// true = Posts ohne Bild, ohne Link (und ohne Video/Embed/Anhang) komplett ausblenden.
		removeEmptyPosts: true
	};

	// ========== GLOBALE STYLES ==========
	GM_addStyle(`
        #header { overflow: hidden; max-height: 0px !important; opacity: 0; padding-top: 0 !important; padding-bottom: 0 !important; transition: max-height 0.2s ease-in-out, opacity 0.2s ease-in-out !important; }
        #header.sc-expanded { max-height: 200px !important; opacity: 1; padding-top: 0px !important; padding-bottom: 0px !important; }
        .zoom-enabled { cursor: pointer; border-radius: 4px; box-shadow: 0 0 20px rgba(0,0,0,0.5); transition: opacity 0.15s; }
        .zoom-enabled:hover { opacity: 1; }
        .zoom-hint { position: fixed; bottom: 20px; right: 20px; background: rgba(0,0,0,0.7); color: #fff; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-family: monospace; z-index: 10000; pointer-events: none; backdrop-filter: blur(4px); }
        .zoom-counter { position: fixed; bottom: 20px; left: 20px; background: rgba(0,0,0,0.7); color: #ffaa00; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-family: monospace; z-index: 10000; pointer-events: none; backdrop-filter: blur(4px); }
        .zoom-nav-arrow { position: fixed; top: 50%; transform: translateY(-50%); width: 48px; height: 48px; background: rgba(0,0,0,0.6); color: white; font-size: 32px; display: flex; align-items: center; justify-content: center; cursor: pointer; border-radius: 50%; z-index: 10001; opacity: 0; transition: opacity 0.2s; pointer-events: none; user-select: none; backdrop-filter: blur(4px); }
        .zoom-nav-arrow:hover { background: rgba(0,0,0,0.9); transform: translateY(-50%) scale(1.05); }
        .zoom-nav-arrow.show { opacity: 0.7; pointer-events: auto; }
        .zoom-nav-arrow.show:hover { opacity: 1; }
        .zoom-nav-prev { left: 20px; }
        .zoom-nav-next { right: 20px; }
    `);

	// ========== ZUSTAND ==========
	let currentZoomed = null;
	let zoomOverlay = null;
	let zoomCounter = null;
	let navPrev = null;
	let navNext = null;
	let carouselUrls = [];
	let currentCarouselIndex = -1;

	// ========== HILFSFUNKTIONEN ==========

	async function downloadImage(srcUrl, heightCheck = true, force = false) {
		const fullUrl = cleanImageUrl(srcUrl).replace(/\.(small|thumb)\.(jpg|jpeg|png|webp)$/i, '.$2');
		const leaf = fullUrl.split('/').pop().split('?')[0];
		const fmt = (fullUrl.match(/[?&]format=([a-z0-9]+)/i) || [])[1];
		const fileName = (leaf && leaf.includes('.'))
			? leaf
			: (fmt ? `${leaf}.${fmt}` : `image_${Date.now()}.jpg`);
		if (heightCheck && !force) {
			try {
				const testImg = new Image();
				testImg.src = fullUrl;
				await new Promise((resolve, reject) => {
					if (testImg.complete && testImg.naturalHeight > 0) return resolve();
					testImg.onload = resolve;
					testImg.onerror = () => reject(new Error('Laden fehlgeschlagen'));
					setTimeout(() => reject(new Error('Timeout')), 5000);
				});
				if (testImg.naturalHeight < CONFIG.minImageHeight && !force) {
					return;
				}
			} catch (e) {
				return;
			}
		}
		// Browser-API mit Fehlerbehandlung und XHR/Blob-Fallback. Die Bild-CDN
		// (simp6.cuckcapital.cr) verlangt einen Referer, den GM_download nicht
		// setzen kann (Chrome verbietet den Header dort); saveFile nimmt dafuer
		// den XHR-Weg und speichert mit stabiler URL-Dateiname.
		await saveFile(fullUrl, fileName);
	}

	// ========== DOWNLOAD (Browser-API mit Fehlerbehandlung + Fallback) ==========
	// GM_download gibt KEIN Promise zurueck -> Fehler (z.B. 403 "Forbidden") kommen nur
	// ueber onerror. Das alte try/catch hat deshalb nie etwas gefangen.
	// Vorhandene Datei mit gleichem Namen ersetzen statt "(1)", "(2)", ... anzulegen:
	// Der Dateiname kommt aus der URL und ist bei erneutem Download identisch.
	// (Tampermonkey wendet conflictAction nur im Browser-API-Modus an; fuer die
	// Blob-Downloads erzwingt zusaetzlich die Ordner-Extension das Ueberschreiben.)
	const DOWNLOAD_CONFLICT_ACTION = 'overwrite';

	function gmDownloadBrowser(url, name, headers) {
		return new Promise((resolve, reject) => {
			try {
				const opts = {
					url, name, saveAs: false, conflictAction: DOWNLOAD_CONFLICT_ACTION,
					onload: () => resolve(),
					onerror: (err) => reject(err || new Error('GM_download error')),
					ontimeout: () => reject(new Error('GM_download timeout')),
					// Abbruch darf nicht in den XHR/Blob-Fallback laufen.
					onabort: () => { const e = new Error('GM_download abgebrochen'); e.cancelled = true; reject(e); }
				};
				if (headers) opts.headers = headers;
				GM_download(opts);
			} catch (e) { reject(e); }
		});
	}

	// Fallback: per GM_xmlhttpRequest holen (Referer + Cookies der Seite moeglich),
	// dann per <a download> speichern. Der Marker "@@host@@" laesst die Extension
	// den Zielordner bestimmen UND eine vorhandene Datei gleichen Namens ersetzen.
	// Wird NUR bei Fehler der Browser-API genutzt.
	function withHostMarker(url, name) {
		if (!CONFIG.hostMarker) return name; // standardmaessig an, siehe CONFIG.hostMarker
		try { const host = new URL(url).hostname.toLowerCase(); return host ? `@@${host}@@${name}` : name; }
		catch { return name; }
	}

	function gmDownloadViaXhr(url, name) {
		return new Promise((resolve, reject) => {
			GM_xmlhttpRequest({
				method: 'GET',
				url,
				responseType: 'blob',
				headers: { 'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8', 'Referer': location.href },
				onload: (res) => {
					if (res.status < 200 || res.status >= 300 || !res.response) {
						return reject(new Error('HTTP ' + res.status));
					}
					// Keine Fehlerseite/JSON-Antwort als Bild speichern.
					const type = String(res.response.type || '').toLowerCase();
					if (/^(?:text\/html|application\/json|text\/xml)/.test(type)) {
						return reject(new Error('Server lieferte ' + type));
					}
					const objUrl = URL.createObjectURL(res.response);
					const a = document.createElement('a');
					a.href = objUrl;
					a.download = withHostMarker(url, name);
					a.dataset.qolDownload = '1'; // Marker: Klick-Handler muss dieses Event ignorieren
					a.style.display = 'none';
					document.body.appendChild(a);
					a.click();
					a.remove();
					setTimeout(() => URL.revokeObjectURL(objUrl), 30000);
					resolve();
				},
				onerror: (e) => reject(e || new Error('XHR error')),
				ontimeout: () => reject(new Error('XHR timeout'))
			});
		});
	}

	// Pro Host gelernte Strategie: 'xhr' | 'browserHeaders'. cuckcapital.cr: das CDN verlangt einen Referer,
	// den GM_download nicht setzen kann (Chrome verbietet den Header dort) -> direkt XHR, der setzt ihn.
	const downloadStrategy = new Map([['cuckcapital.cr', 'xhr']]);
	function strategyFor(url) {
		let host = '';
		try { host = new URL(url).hostname; } catch { return { host, mode: null }; }
		for (const [h, mode] of downloadStrategy) {
			if (host === h || host.endsWith('.' + h)) return { host: h, mode };
		}
		return { host, mode: null };
	}

	// Kurze sichtbare Meldung, damit ein fehlgeschlagener Download nicht wie ein
	// toter Klick aussieht (z. B. wenn der Referer nicht ankommt).
	function notifyDownloadError(message) {
		try {
			const el = document.createElement('div');
			el.textContent = 'Download: ' + message;
			Object.assign(el.style, {
				position: 'fixed', right: '20px', bottom: '60px', zIndex: '10002',
				background: 'rgba(160,0,0,0.92)', color: '#fff', padding: '8px 12px',
				borderRadius: '6px', font: '12px/1.4 monospace', maxWidth: '460px'
			});
			document.body.appendChild(el);
			setTimeout(() => el.remove(), 8000);
		} catch { /* Anzeige ist optional */ }
	}

	async function saveFile(url, name) {
		const { host, mode } = strategyFor(url);
		// Accept ohne image/jxl und signed-exchange (neuere Chrome-Versionen senden beides; Verdacht: Server lehnt das ab)
		const browserAccept = { 'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8' };

		if (mode === 'xhr') {
			try { await gmDownloadViaXhr(url, name); }
			catch (e) {
				console.error('[Download] XHR fehlgeschlagen:', e, url);
				notifyDownloadError(e?.message || 'unbekannter Fehler');
			}
			return;
		}
		if (mode === 'browserHeaders') {
			try { await gmDownloadBrowser(url, name, browserAccept); return; }
			catch (e) {
				if (e?.cancelled) return;
				console.warn('[Download] browserReferer fehlgeschlagen, wechsle auf XHR:', e?.error || e);
			}
			try { await gmDownloadViaXhr(url, name); downloadStrategy.set(host, 'xhr'); }
			catch (e) {
				console.error('[Download] XHR fehlgeschlagen:', e, url);
				notifyDownloadError(e?.message || 'unbekannter Fehler');
			}
			return;
		}

		// Unbekannter Host: 1) Browser-API plain
		try { await gmDownloadBrowser(url, name); return; }
		catch (err) {
			if (err?.cancelled) return;
			console.warn('[Download] Browser-API (plain) fehlgeschlagen:', err?.error || '', err?.details || err, url);
		}

		// 2) Browser-API mit angepasstem Accept-Header (ohne Blob)
		try {
			await gmDownloadBrowser(url, name, browserAccept);
			downloadStrategy.set(host, 'browserHeaders');
			console.log('[Download] Browser-API MIT Accept-Header funktioniert fuer', host);
			return;
		} catch (err) {
			if (err?.cancelled) return;
			console.warn('[Download] Browser-API (Accept-Header) fehlgeschlagen:', err?.error || '', err?.details || err);
		}

		// 3) Fallback: XHR + kurzlebiger Blob
		try {
			await gmDownloadViaXhr(url, name);
			downloadStrategy.set(host, 'xhr');
			console.log('[Download] Fallback via XHR erfolgreich, merke Host:', host);
		} catch (err2) {
			console.error('[Download] Fallback ebenfalls fehlgeschlagen:', err2, url);
			notifyDownloadError(err2?.message || 'unbekannter Fehler');
		}
	}

	// ========== CAROUSEL KERN ==========
	function updateCarouselUI() {
		if (!zoomCounter) return;
		if (carouselUrls.length === 0) {
			zoomCounter.textContent = '📷 0 / 0';
			if (navPrev) navPrev.classList.remove('show');
			if (navNext) navNext.classList.remove('show');
			return;
		}
		zoomCounter.textContent = `📷 ${currentCarouselIndex + 1} / ${carouselUrls.length}`;
		if (navPrev) {
			if (currentCarouselIndex > 0) navPrev.classList.add('show');
			else navPrev.classList.remove('show');
		}
		if (navNext) {
			if (currentCarouselIndex < carouselUrls.length - 1) navNext.classList.add('show');
			else navNext.classList.remove('show');
		}
	}

	async function loadImageByIndex(index) {
		if (!carouselUrls.length || index < 0 || index >= carouselUrls.length) return;
		if (index === currentCarouselIndex) return;
		currentCarouselIndex = index;
		updateCarouselUI();
		const url = carouselUrls[index];
		console.log(`[Carousel] Lade ${index+1}/${carouselUrls.length}: ${url}`);

		const newImg = document.createElement('img');
		newImg.src = url;
		newImg.className = 'zoom-enabled';
		newImg.title = 'Klick = Download | ESC = Schließen | Mausrad/Pfeiltasten = Navigieren';
		Object.assign(newImg.style, {
			maxWidth: '100%', maxHeight: '100%', cursor: 'pointer',
			opacity: '0', transition: 'opacity 0.15s'
		});

		if (currentZoomed && currentZoomed.parentNode) {
			currentZoomed.style.opacity = '0';
			setTimeout(() => {
				if (currentZoomed && currentZoomed.parentNode) currentZoomed.remove();
				currentZoomed = newImg;
				if (zoomOverlay) zoomOverlay.appendChild(newImg);
				setTimeout(() => newImg.style.opacity = '1', 10);
			}, 100);
		} else {
			currentZoomed = newImg;
			if (zoomOverlay) zoomOverlay.appendChild(newImg);
			setTimeout(() => newImg.style.opacity = '1', 10);
		}

		// Prefetch benachbarte Bilder
		if (index + 1 < carouselUrls.length) { const p = new Image(); p.src = carouselUrls[index+1]; }
		if (index - 1 >= 0) { const p = new Image(); p.src = carouselUrls[index-1]; }
	}

	function nextImage() {
		if (currentCarouselIndex < carouselUrls.length - 1) loadImageByIndex(currentCarouselIndex + 1);
	}
	function prevImage() {
		if (currentCarouselIndex > 0) loadImageByIndex(currentCarouselIndex - 1);
	}
	function closeZoom() {
		if (zoomOverlay) {
			zoomOverlay.style.opacity = '0';
			zoomOverlay.style.pointerEvents = 'none';
		}
		if (currentZoomed) {
			const old = currentZoomed;
			currentZoomed = null;
			setTimeout(() => old?.remove(), 200);
		}
		carouselUrls = [];
		currentCarouselIndex = -1;
		if (zoomCounter) zoomCounter.textContent = '📷 0 / 0';
		if (navPrev) navPrev.classList.remove('show');
		if (navNext) navNext.classList.remove('show');
	}

	// Sammelt alle Bilder aus dem Post-Container (mit URL-Korrektur .md -> .jpg)
	// Hilfsfunktion: .md entfernen, ursprüngliche Extension bewahren
	function cleanImageUrl(src) {
		if (!src) return src;
		// Regex erklärt:
		// \.md(\.[a-z]+)$ = .md + beliebige Extension am Ende
		// Ersetze es mit nur der Extension ($1)
		return src.replace(/\.md(\.[a-z]+)$/i, '$1');
	}

	// ========== GOONBOX ON-DEMAND API-LOOKUP ==========
	// Thumbnails haben teils eigene UUID-Dateinamen (ohne ".md"), daraus laesst sich das Original
	// nicht berechnen. Die API liefert den Namen der Originaldatei ("original_filename"), die im
	// selben Ordner wie das Thumbnail liegt. Wird nur on-demand beim Klick/Zoom aufgerufen.
	//
	// Cache: Bild-ID -> { url, expires }. expires = 0 bedeutet "bis zum Seiten-Reload".
	const goonboxCache = new Map();
	const goonboxInflight = new Map();
	const goonboxWaiting = [];
	const GOONBOX_MAX_PARALLEL = 4;
	let goonboxActive = 0;

	function goonboxRun(task) {
		return new Promise(resolve => {
			const start = () => {
				goonboxActive++;
				task().then(resolve, () => resolve(null)).finally(() => {
					goonboxActive--;
					const next = goonboxWaiting.shift();
					if (next) next();
				});
			};
			if (goonboxActive < GOONBOX_MAX_PARALLEL) start();
			else goonboxWaiting.push(start);
		});
	}

	const isHttpUrl = v => typeof v === 'string' && /^https?:\/\//i.test(v);

	// Sucht rekursiv den ersten Wert, dessen Schluessel keyTest und dessen Wert valueTest erfuellt.
	function goonboxFindValue(obj, keyTest, valueTest, depth = 0) {
		if (!obj || typeof obj !== 'object' || depth > 6) return null;
		for (const [k, v] of Object.entries(obj)) {
			if (keyTest.test(k) && valueTest(v)) return v;
		}
		for (const v of Object.values(obj)) {
			const found = goonboxFindValue(v, keyTest, valueTest, depth + 1);
			if (found) return found;
		}
		return null;
	}

	// Ermittelt die Original-URL aus der API-Antwort.
	//   1. fertige URL (original_url o. ae.)
	//   2. "original_filename" -> Dateiname im Ordner der Thumbnail-URL ersetzen (derived: true)
	//   3. Objekt mit "original" im Namen / allgemeine URL-Felder ohne Thumbnail-Hinweis
	function goonboxExtractUrl(data, thumbUrl) {
		const direct = data?.image?.original_url ?? data?.data?.image?.original_url ??
			  data?.data?.original_url ?? data?.original_url;
		if (isHttpUrl(direct)) return { url: direct, derived: false };

		const str = goonboxFindValue(data, /original/i, isHttpUrl);
		if (str) return { url: str, derived: false };

		const fname = goonboxFindValue(data, /^original_filename$/i,
									   v => typeof v === 'string' && /\.[a-z0-9]{2,5}$/i.test(v));
		if (fname && thumbUrl) {
			try {
				const u = new URL(thumbUrl);
				u.pathname = u.pathname.replace(/[^/]+$/, encodeURIComponent(fname));
				u.search = '';
				u.hash = '';
				return { url: u.href, derived: true };
			} catch { /* ungueltige Thumbnail-URL: weiter */ }
		}

		const obj = goonboxFindValue(data, /original/i,
									 v => v && typeof v === 'object' && goonboxFindValue(v, /./, isHttpUrl));
		if (obj) {
			const inner = goonboxFindValue(obj, /^(url|href|src|link)$/i, isHttpUrl) || goonboxFindValue(obj, /./, isHttpUrl);
			if (inner) return { url: inner, derived: false };
		}

		const general = goonboxFindValue(data, /^(file_url|full_url|image_url|direct_url|download_url|url|src)$/i,
										 v => isHttpUrl(v) && !/thumb|small|preview|\.md\./i.test(v));
		return general ? { url: general, derived: false } : null;
	}

	// Ablaufzeit der Links ("urls_expire_at"), falls die API eine liefert.
	function goonboxExtractExpiry(data) {
		const raw = goonboxFindValue(data, /^urls_expire_at$/i, v => v !== null && v !== undefined && v !== '');
		if (!raw) return 0;
		const ms = typeof raw === 'number' ? (raw < 1e12 ? raw * 1000 : raw) : Date.parse(raw);
		return Number.isFinite(ms) ? ms - 30000 : 0; // 30 s Sicherheitsabstand
	}

	// Laedt ein Bild und liefert seine Flaeche in Pixeln (0 = nicht ladbar).
	function goonboxLoadSize(url) {
		return new Promise(resolve => {
			const img = new Image();
			img.onload = () => resolve(img.naturalWidth * img.naturalHeight || 0);
			img.onerror = () => resolve(0);
			setTimeout(() => resolve(0), 8000);
			img.src = url;
		});
	}

	function goonboxGet(url, headers) {
		return new Promise(resolve => {
			GM_xmlhttpRequest({
				method: 'GET',
				url,
				timeout: CONFIG.goonboxApiTimeout,
				headers,
				onload: res => resolve(res),
				onerror: () => { console.warn('[Goonbox] Netzwerkfehler:', url); resolve(null); },
				ontimeout: () => { console.warn('[Goonbox] Timeout:', url); resolve(null); }
			});
		});
	}

	// Wertet die HTTP-Antwort aus und liefert das geparste JSON oder null.
	function goonboxParse(res, label, id, quiet) {
		if (!res) return null;
		if (res.status === 429) {
			const retry = ((res.responseHeaders || '').match(/retry-after:\s*(\S+)/i) || [])[1];
			console.warn('[Goonbox] ' + label + ': Rate-Limit (429), Retry-After:', retry || 'unbekannt');
			return null;
		}
		if (res.status < 200 || res.status >= 300) {
			(quiet ? console.log : console.warn)('[Goonbox] ' + label + ': HTTP ' + res.status + ' fuer ID', id);
			return null;
		}
		try { return JSON.parse(res.responseText); }
		catch {
			console.warn('[Goonbox] ' + label + ': Antwort ist kein JSON fuer ID', id);
			return null;
		}
	}

	async function goonboxResolve(id, thumbUrl) {
		const enc = encodeURIComponent(id);
		const attempts = [
			{ label: 'API', url: CONFIG.goonboxLegacyApiBase + enc, headers: { 'Accept': 'application/json' }, quiet: false }
		];
		if (CONFIG.goonboxApiKey) {
			attempts.push({
				label: 'API v1', url: CONFIG.goonboxApiBase + enc, quiet: true,
				headers: { 'Accept': 'application/json', 'Authorization': 'Bearer ' + CONFIG.goonboxApiKey }
			});
		}
		for (const a of attempts) {
			const data = goonboxParse(await goonboxGet(a.url, a.headers), a.label, id, a.quiet);
			if (!data) continue;
			const hit = goonboxExtractUrl(data, thumbUrl);
			if (!hit) {
				console.warn('[Goonbox] ' + a.label + ': keine Original-URL fuer ID', id, JSON.stringify(data).slice(0, 600));
				continue;
			}
			const url = cleanImageUrl(hit.url);
			if (hit.derived && !(await goonboxLoadSize(url))) {
				console.warn('[Goonbox] Abgeleitete URL nicht ladbar:', url);
				continue;
			}
			goonboxCache.set(id, { url, expires: goonboxExtractExpiry(data) });
			return url;
		}
		return null;
	}

	// Liefert die Full-Res-URL fuer einen goonbox.cr/img/XXXX Link.
	//   1. src hat ein .md -> cleanImageUrl() reicht, kein API-Call
	//   2. sonst API-Lookup (mit Cache, max. 4 parallel); bei jedem Fehler wird src zurueckgegeben
	function getOriginalUrl(imgSrc, goonboxHref) {
		const cleaned = cleanImageUrl(imgSrc);
		if (cleaned !== imgSrc) return Promise.resolve(cleaned);

		const match = goonboxHref && goonboxHref.match(CONFIG.goonboxLinkPattern);
		if (!match) return Promise.resolve(imgSrc); // kein goonbox-Link -> Original zurueckgeben
		const id = match[1];

		const cached = goonboxCache.get(id);
		if (cached && (!cached.expires || cached.expires > Date.now())) return Promise.resolve(cached.url);

		let pending = goonboxInflight.get(id);
		if (!pending) {
			pending = goonboxRun(() => goonboxResolve(id, imgSrc)).finally(() => goonboxInflight.delete(id));
			goonboxInflight.set(id, pending);
		}
		return pending.then(url => url || imgSrc);
	}

	// ========== /ENDE GOONBOX-BLOCK ==========

	// Sammelt alle Bilder aus dem Post-Container (mit URL-Korrektur .md entfernen)
	async function collectUrlsFromPost(imgElement) {
		let container = imgElement.closest('.bbWrapper');
		if (!container) container = imgElement.closest('article.message--post, .message-content');
		if (!container) {
			console.log('[Carousel] Kein Container gefunden');
			return [];
		}
		const allImgs = Array.from(container.querySelectorAll('img.bbImage'));
		const results = await Promise.all(allImgs.map(async img => {
			const src = img.dataset?.url || img.src;
			if (!src || !src.startsWith('http')) return null;
			const parentLink = img.closest('a[href]');
			const href = parentLink?.href || '';
			return await getOriginalUrl(src, href);
		}));
		const urls = [];
		const seen = new Set();
		for (const url of results) {
			if (!url || seen.has(url)) continue;
			seen.add(url);
			urls.push(url);
		}
		console.log(`[Carousel] Gefunden: ${urls.length} Bilder`, urls);
		return urls;
	}

	async function openZoom(imgElement) {
		if (!zoomOverlay) createZoomOverlay();

		const parentLink = imgElement.closest('a[href]');
		const clickedSrc = imgElement.dataset?.url || imgElement.src;
		const clickedFull = await getOriginalUrl(clickedSrc, parentLink?.href || '');

		const urls = await collectUrlsFromPost(imgElement);
		if (urls.length === 0) {
			carouselUrls = [clickedFull];
		} else {
			carouselUrls = urls;
		}

		let idx = carouselUrls.findIndex(u => u === clickedFull);
		if (idx === -1) idx = 0;
		currentCarouselIndex = idx;

		console.log(`[Carousel] Starte mit Index ${idx}, ${carouselUrls.length} Bilder total`);
		updateCarouselUI();

		const firstUrl = carouselUrls[idx];
		const fullImg = document.createElement('img');
		fullImg.src = firstUrl;
		fullImg.className = 'zoom-enabled';
		fullImg.title = 'Klick = Download | ESC = Schließen | Mausrad/Pfeiltasten = Navigieren';
		Object.assign(fullImg.style, { maxWidth: '100%', maxHeight: '100%', cursor: 'pointer' });

		await new Promise(resolve => { fullImg.onload = resolve; fullImg.onerror = resolve; setTimeout(resolve, 5000); });

		if (currentZoomed && currentZoomed.parentNode) currentZoomed.remove();
		currentZoomed = fullImg;
		zoomOverlay.appendChild(fullImg);
		zoomOverlay.style.opacity = '1';
		zoomOverlay.style.pointerEvents = 'auto';

		if (idx + 1 < carouselUrls.length) { const p = new Image(); p.src = carouselUrls[idx+1]; }
		if (idx - 1 >= 0) { const p = new Image(); p.src = carouselUrls[idx-1]; }
	}

	function createZoomOverlay() {
		if (zoomOverlay) return;
		zoomOverlay = document.createElement('div');
		Object.assign(zoomOverlay.style, {
			position: 'fixed', top: '0', left: '0', width: '100vw', height: '100vh',
			display: 'flex', justifyContent: 'center', alignItems: 'center',
			zIndex: '9999', background: 'rgba(0,0,0,0.85)', transition: 'opacity 0.2s',
			cursor: 'default', opacity: '0', pointerEvents: 'none'
		});
		const hint = document.createElement('div');
		hint.className = 'zoom-hint';
		hint.textContent = '🔍 Klick = Download | ESC = Schließen | ⬅️ ➡️ / Mausrad = Navigieren';
		zoomCounter = document.createElement('div');
		zoomCounter.className = 'zoom-counter';
		zoomCounter.textContent = '📷 0 / 0';
		navPrev = document.createElement('div');
		navPrev.className = 'zoom-nav-arrow zoom-nav-prev';
		navPrev.innerHTML = '‹';
		navPrev.title = 'Vorheriges Bild (← / Mausrad hoch)';
		navNext = document.createElement('div');
		navNext.className = 'zoom-nav-arrow zoom-nav-next';
		navNext.innerHTML = '›';
		navNext.title = 'Nächstes Bild (→ / Mausrad runter)';
		navPrev.addEventListener('click', (e) => { e.stopPropagation(); prevImage(); });
		navNext.addEventListener('click', (e) => { e.stopPropagation(); nextImage(); });
		zoomOverlay.appendChild(hint);
		zoomOverlay.appendChild(zoomCounter);
		zoomOverlay.appendChild(navPrev);
		zoomOverlay.appendChild(navNext);
		document.body.appendChild(zoomOverlay);
	}

	// ========== EVENT LISTENER ==========
	document.addEventListener('wheel', (e) => {
		if (currentZoomed && carouselUrls.length > 1) {
			e.preventDefault();
			if (e.deltaY < 0) nextImage();
			else if (e.deltaY > 0) prevImage();
		}
	}, { passive: false });

	document.addEventListener('keydown', (e) => {
		if (currentZoomed) {
			if (e.key === 'ArrowLeft') { e.preventDefault(); prevImage(); }
			else if (e.key === 'ArrowRight') { e.preventDefault(); nextImage(); }
			else if (e.key === 'Escape') { e.preventDefault(); closeZoom(); }
		}
		if (e.altKey && e.key.toLowerCase() === 'w') {
			const img = document.querySelector('img.zoom-enabled, img');
			if (img && img.src) { e.preventDefault(); downloadImage(img.src, false, true); }
		}
	});

	document.body.addEventListener('contextmenu', async (e) => {
		const img = e.target.closest('img');
		if (currentZoomed) { e.preventDefault(); closeZoom(); return; }
		if (!img) return;
		e.preventDefault();
		await openZoom(img);
	});

	document.body.addEventListener('click', async e => {
		// Programmatischer Klick auf den Blob-Download-Anker (siehe gmDownloadViaXhr)
		// darf NICHT behandelt werden: sonst blockiert preventDefault() den Download
		// und das Event loest zusaetzlich eine Carousel-Navigation aus.
		if (e.target?.closest?.('a[data-qol-download]')) return;

		// Wenn Zoom geöffnet ist
		if (currentZoomed) {
			e.preventDefault();
			e.stopPropagation();

			// Download nur bei Klick direkt auf das Bild (Klick daneben lädt nicht herunter)
			if (e.target === currentZoomed) {
				await downloadImage(currentZoomed.src, true, false);
			}

			// Linksklick (auf dem Bild ODER daneben) navigiert immer zum nächsten Bild,
			// bzw. schließt den Zoom, falls es das letzte Bild im Carousel war
			const isLastImage = (currentCarouselIndex === carouselUrls.length - 1);

			if (isLastImage) {
				// Letztes Bild → Zoom schließen
				console.log('[Carousel] Letztes Bild erreicht, schließe Zoom');
				setTimeout(() => {
					closeZoom();
				}, 150)
			} else {
				// Nicht letztes Bild → zum nächsten wechseln
				setTimeout(() => {
					nextImage();
				}, 150);
			}
			return;
		}

		// Fall 1: Direkter Klick auf ein Bild innerhalb eines external Links
		const clickedImg = e.target.closest('img');
		if (clickedImg) {
			const parentLink = clickedImg.closest('a.link--external');
			if (parentLink && CONFIG.goonboxLinkPattern.test(parentLink.href)) {
				e.preventDefault();
				e.stopPropagation();
				const src = clickedImg.dataset?.url || clickedImg.src;
				const fullUrl = await getOriginalUrl(src, parentLink.href);
				await downloadImage(fullUrl, true, false);
				return;
			}
		}

		// Fall 2: Klick auf einen external Link ohne Bild (zur Sicherheit)
		const a = e.target.closest('a.link--external');
		if (a && CONFIG.goonboxLinkPattern.test(a.href)) {
			const linkedImg = a.querySelector('img');
			if (linkedImg) {
				e.preventDefault();
				e.stopPropagation();
				const src = linkedImg.dataset?.url || linkedImg.src;
				const fullUrl = await getOriginalUrl(src, a.href);
				await downloadImage(fullUrl, true, false);
			}
		}

		// --- NEU: Fall 3 einfügen ---
		// Fall 3: Direkter Klick auf ein eingebettetes Forum-Bild im bbImageWrapper
		const bbWrapper = e.target.closest('.bbImageWrapper');
		if (bbWrapper) {
			e.preventDefault();
			e.stopPropagation();

			const imgElement = bbWrapper.querySelector('img');
			const targetUrl = bbWrapper.getAttribute('data-src') ||
				  (imgElement && (imgElement.getAttribute('data-url') || imgElement.src));

			if (targetUrl) {
				await downloadImage(targetUrl, true, false);
			}
			return;
		}
		// --- ENDE NEU ---

	}, true);

	// ========== DOM MANIPULATION ==========
	const cleanJsLbImage = (el) => {
		if (el.classList?.contains("js-lbImage")) el.classList.remove("js-lbImage");
		el.querySelectorAll?.("div.bbImageWrapper.js-lbImage").forEach(w => w.classList.remove("js-lbImage"));
	};

	const checkAndRemoveElement = (element) => {
		let shouldRemove = false;
		if (element.tagName === 'IFRAME') {
			const src = element.getAttribute('src') || '';
			if (CONFIG.blockedDomains.some(d => src.includes(d))) shouldRemove = true;
		} else if (element.tagName === 'SPAN' && element.getAttribute('data-s9e-mediaembed') === 'redgifs') {
			shouldRemove = true;
		}

		if (!shouldRemove) return false;

		const postArticle = element.closest('article.message--post');
		if (postArticle) {
			// 🔍 Zuerst ALLE .generic2wide-iframe-div aus der .bbWrapper entfernen
			const bbWrapper = postArticle.querySelector('.bbWrapper');

			if (bbWrapper) {
				const genericIframes = bbWrapper.querySelectorAll('.generic2wide-iframe-div');
				genericIframes.forEach(iframe => iframe.remove());

				// Jetzt prüfen, ob die .bbWrapper noch echten Inhalt hat
				const hasContent = bbWrapper.innerText.trim() !== '' ||
					  bbWrapper.querySelector('img, a, video, div:not(.generic2wide-iframe-div), span') !== null;

				if (hasContent) {
					// Post hat noch anderen Inhalt → nur das geblockte Element entfernen
					console.log('[Simpcity] Post hat weiteren Inhalt, entferne nur das geblockte Element');
					element.remove();
					return true;
				}
			}

			// bbWrapper ist leer oder existiert nicht → ganzen Post löschen
			console.log('[Simpcity] Post ist leer, lösche gesamten Post');
			postArticle.remove();
			return true;
		} else {
			// Fallback: wenn kein article.message--post gefunden wurde
			const container = element.closest('.message-content, .bbWrapper, .generic2wide-iframe-div');
			if (container) {
				const bbWrapper = container.querySelector('.bbWrapper') || container;
				const genericIframes = bbWrapper.querySelectorAll('.generic2wide-iframe-div');
				genericIframes.forEach(iframe => iframe.remove());

				const hasContent = bbWrapper.innerText.trim() !== '' ||
					  bbWrapper.querySelector('img, a, video, div:not(.generic2wide-iframe-div), span') !== null;

				if (hasContent && container.classList.contains('message-content')) {
					element.remove();
				} else {
					container.style.display = 'none';
					container.innerHTML = '<div style="padding:10px;color:#888;text-align:center;">[Inhalt entfernt - geblockte Domain]</div>';
				}
			} else {
				element.remove();
			}
		}
		return true;
	};

	// (Keine eigenständige .md-Bereinigung mehr beim Laden - das passiert jetzt
	// ausschließlich on-demand in downloadImage()/openZoom()/collectUrlsFromPost(),
	// damit Thumbnails als Thumbnails geladen werden und nicht die ganze Seite
	// beim Öffnen unnötig viele Full-Res-Bilder nachlädt.)

	// Entfernt <br> hinter einem Bild, wenn danach direkt das naechste Bild (oder das Ende des
	// Containers) kommt. Wirkt auch in verschachtelten Containern (z. B. <div style="text-align:center">).
	const removeBrBetweenImages = (wrapper) => {
		wrapper.querySelectorAll('img.bbImage').forEach(img => {
			const anchor = img.closest('a[href], .bbImageWrapper') || img;
			const brs = [];
			let n = anchor.nextSibling;
			while (n && (n.nodeName === 'BR' || (n.nodeType === Node.TEXT_NODE && n.textContent.trim() === ''))) {
				if (n.nodeName === 'BR') brs.push(n);
				n = n.nextSibling;
			}
			const nextIsImage = n && n.nodeType === Node.ELEMENT_NODE &&
				  (n.matches('img.bbImage') || n.querySelector('img.bbImage'));
			if (brs.length && (nextIsImage || !n)) brs.forEach(br => br.remove());
		});
	};

	// Entfernt komplette Posts ohne Mehrwert: kein Bild und kein Link (ebenso kein Video/Embed).
	// Posts mit Inhalt bleiben unveraendert.
	const MEDIA_SELECTOR = 'img, a[href], video, audio, picture, iframe, embed, object';
	const removeEmptyPosts = (root = document) => {
		if (!CONFIG.removeEmptyPosts) return;
		const articles = root.matches?.('article.message--post')
			? [root]
			: Array.from(root.querySelectorAll?.('article.message--post') || []);
		articles.forEach(article => {
			const body = article.querySelector('.message-body') || article.querySelector('.bbWrapper');
			if (!body) return;
			if (body.querySelector(MEDIA_SELECTOR)) return;
			console.log('[Simpcity] Leerer Post (kein Bild/Link) entfernt');
			article.remove();
		});
	};

	const processWrapper = (wrapper) => {
		wrapper.querySelectorAll('a[href]').forEach(link => {
			if (CONFIG.domainPatterns.some(p => p.test(link.href)) && (!link.nextSibling || link.nextSibling.nodeName !== 'BR')) {
				link.after(document.createElement('br'));
			}
		});
		let lastWasBr = false;
		const toRemove = [];
		Array.from(wrapper.childNodes).forEach(node => {
			if (node.nodeName === 'BR') {
				if (lastWasBr) toRemove.push(node);
				else lastWasBr = true;
			} else if (node.nodeType !== Node.TEXT_NODE || node.textContent.trim() !== '') {
				lastWasBr = false;
			}
		});
		toRemove.forEach(node => node.remove());
		if (wrapper.lastChild?.nodeName === 'BR') wrapper.lastChild.remove();
		if (wrapper.nextSibling?.nodeName === 'BR') wrapper.nextSibling.remove();
		if (CONFIG.removeBrBetweenImages) removeBrBetweenImages(wrapper);
	};

	const swapNavLinks = () => {
		const ul = document.querySelector('.p-sectionLinks-list');
		if (ul && ul.children.length >= 4) {
			const second = ul.children[1];
			const fourth = ul.children[3];
			if (second && fourth) ul.insertBefore(fourth, second);
		}
	};

	const initHeaderCollapse = () => {
		const header = document.querySelector('#header');
		if (!header) return;
		let expandTimeout, collapseTimeout;
		let isFixed = false;
		try { isFixed = localStorage.getItem('simpcity_headerFixed') === 'true'; } catch(e) {}
		let isExpanded = isFixed;
		if (isFixed) header.classList.add('sc-expanded');
		const expandHeader = () => { if (isFixed) return; clearTimeout(collapseTimeout); if (!isExpanded) expandTimeout = setTimeout(() => { header.classList.add('sc-expanded'); isExpanded = true; }, 100); };
		const collapseHeader = () => { if (isFixed) return; clearTimeout(expandTimeout); if (isExpanded) collapseTimeout = setTimeout(() => { header.classList.remove('sc-expanded'); isExpanded = false; }, 200); };
		document.addEventListener('mousemove', (e) => {
			const activeZone = isExpanded ? 150 : 40;
			const excludeWidth = 300, excludeHeight = 60;
			const inExcluded = (e.clientX > window.innerWidth - excludeWidth) && (e.clientY <= excludeHeight);
			if (e.clientY <= activeZone && !inExcluded) expandHeader();
			else if (e.clientY > 100) collapseHeader();
		});
		window.addEventListener('scroll', () => { if (!isFixed && isExpanded) collapseHeader(); });
		document.addEventListener('keydown', e => { if (e.altKey && e.key.toLowerCase() === 'h') { isFixed = !isFixed; try { localStorage.setItem('simpcity_headerFixed', isFixed); } catch(err) {} if (isFixed) { header.classList.add('sc-expanded'); isExpanded = true; } else collapseHeader(); const oldBorder = header.style.border; header.style.border = '2px solid #ff6600'; setTimeout(() => header.style.border = oldBorder, 300); } });
	};

	// ========== INITIALISIERUNG (Redirect komplett entfernt) ==========
	const processInitialDOM = () => {
		// Normale Seiten: Wrapper, Bilder, verarbeiten (KEINE Redirect-Links mehr)
		document.querySelectorAll('div.bbWrapper').forEach(processWrapper);
		cleanJsLbImage(document.body);
		document.querySelectorAll('iframe, span[data-s9e-mediaembed="redgifs"]').forEach(checkAndRemoveElement);
		removeEmptyPosts();
		// KEINE processRedirectLink mehr!
	};

	let observerTimeout;
	const debouncedProcess = () => {
		if (observerTimeout) clearTimeout(observerTimeout);
		observerTimeout = setTimeout(() => {
			document.querySelectorAll('div.bbWrapper:not([data-processed])').forEach(w => {
				processWrapper(w);
				w.setAttribute('data-processed', 'true');
			});
			document.querySelectorAll('iframe, span[data-s9e-mediaembed="redgifs"]').forEach(checkAndRemoveElement);
			removeEmptyPosts();
		}, 100);
	};

	const masterObserver = new MutationObserver(mutations => {
		let needsProcess = false;
		for (const m of mutations) {
			if (m.type === 'childList' && m.addedNodes.length) {
				needsProcess = true;
				for (const node of m.addedNodes) if (node.nodeType === 1) {
					if (node.matches?.('div.bbWrapper') && !node.hasAttribute('data-processed')) {
						processWrapper(node);
						node.setAttribute('data-processed', 'true');
					}
					cleanJsLbImage(node);
					if (node.tagName === 'IFRAME' || (node.tagName === 'SPAN' && node.getAttribute('data-s9e-mediaembed') === 'redgifs')) {
						checkAndRemoveElement(node);
					}
				}
			}
		}
		if (needsProcess) debouncedProcess();
	});

	const initAll = () => {
		processInitialDOM();
		swapNavLinks();
		initHeaderCollapse();
		createZoomOverlay();
		masterObserver.observe(document.body, {
			childList: true,
			subtree: true,
			attributes: true,
			attributeFilter: ['data-pending', 'class']
		});
	};

	if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll);
	else initAll();
})();