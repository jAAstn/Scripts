// ==UserScript==
// @name         Bunkr Ultimate (Sort + FastView + Gallery)
// @version      3.5
// @description  All-in-One: High-Performance Sort, Filter, IndexedDB Cache, FastView, Gallery Carousel, Link-Redirects & Cleanup.
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @include      https://bunkr.*/*
// @2icon        https://i.imgur.com/wY9dGSH.png
// @icon         https://i.imgur.com/CaXIHsn.png
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_download
// @grant        unsafeWindow
// @connect      bunkr.cr
// @connect      balbums.st
// @connect      dl.bunkr.cr
// @connect      s.bunkr.ru
// @connect      glb-apisign.cdn.cr
// @connect      cdn.cr
// @connect      *.cdn.cr
// @connect      scdn.st
// @connect      *.scdn.st
// @run-at       document-start
// @tag          Eigene Scripts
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

        /* Menüpunkte SOFORT unsichtbar machen */
        a[href="/upload"], li:has(a[href="/faq"]), li:has(a[href="https://status.bunkr.ru/"]) { display: none !important; }

        /* Carousel Styles */
        #carousel-wrapper { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: linear-gradient(135deg, #0a0a0a 0%, #16213e 100%); display: flex; flex-direction: column; justify-content: center; align-items: center; z-index: 9999; opacity: 0; pointer-events: none; transition: opacity 0.3s ease; overflow: hidden; }
        #carousel-wrapper.active { opacity: 1; pointer-events: auto; }
        .carousel-container { position: relative; width: 100vw; max-width: none; height: 105vh; display: flex; align-items: center; justify-content: center; }
        .carousel-image-wrapper { position: relative; width: 100%; height: 100%; display: flex; justify-content: center; align-items: center; border-radius: 8px; overflow: hidden; background: rgba(0, 0, 0, 0.5); }
        .carousel-image { max-width: 95%; max-height: 95%; object-fit: contain; border-radius: 0px; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8); animation: fadeInImage 0.4s cubic-bezier(0.4, 0, 0.2, 1); cursor: auto; }
        @keyframes fadeInImage { from { opacity: 0; transform: scale(0.98) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        .carousel-nav-button { position: absolute; top: 50%; transform: translateY(-50%); background: linear-gradient(135deg, rgba(167, 139, 250, 0.9), rgba(139, 92, 246, 0.9)); border: 1px solid rgba(167, 139, 250, 0.5); color: white; width: 55px; height: 55px; border-radius: 50%; cursor: pointer; font-size: 26px; display: flex; align-items: center; justify-content: center; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); z-index: 10; box-shadow: 0 8px 25px rgba(167, 139, 250, 0.3); }
        .carousel-nav-button:hover { background: linear-gradient(135deg, rgba(167, 139, 250, 1), rgba(139, 92, 246, 1)); transform: translateY(-50%) scale(1.15); box-shadow: 0 12px 35px rgba(167, 139, 250, 0.5); }
        .carousel-nav-button:active { transform: translateY(-50%) scale(0.92); }
        .carousel-nav-button.prev { left: 25px; }
        .carousel-nav-button.next { right: 25px; }
        .carousel-controls { position: absolute; bottom: 35px; left: 15%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 10px; background: linear-gradient(135deg, rgba(20, 25, 50, 0.95), rgba(30, 40, 70, 0.95)); padding: 10px 15px; border-radius: 0px; backdrop-filter: blur(15px); border: 1px solid rgba(167, 139, 250, 0.4); box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4); }
        .carousel-info { text-align: center; color: #a78bfa; font-family: 'Courier New', monospace; max-width: 400px; }
        .carousel-filename { color: #e0e7ff; font-weight: 600; font-size: 15px; margin-bottom: 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 100%; }
        .carousel-filesize { font-size: 13px; opacity: 0.85; color: #c4b5fd; }
        .carousel-counter { font-size: 17px; font-weight: bold; color: #a78bfa; margin-top: 6px; letter-spacing: 1px; }
        .carousel-actions { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; justify-content: center; }
        .carousel-jump { display: flex; gap: 8px; align-items: center; background: rgba(100, 50, 200, 0.2); padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(167, 139, 250, 0.3); }
        .carousel-jump input { width: 50px; padding: 6px 8px; background: rgba(167, 139, 250, 0.15); border: 1px solid rgba(167, 139, 250, 0.4); color: white; border-radius: 4px; text-align: center; font-weight: bold; font-size: 13px; transition: all 0.2s; }
        .carousel-jump input:focus { outline: none; border-color: rgba(167, 139, 250, 0.8); box-shadow: 0 0 10px rgba(167, 139, 250, 0.3); }
        .carousel-jump button, .carousel-download-btn { padding: 6px 12px; background: linear-gradient(135deg, rgba(167, 139, 250, 0.8), rgba(139, 92, 246, 0.8)); border: none; color: white; border-radius: 4px; cursor: pointer; font-weight: bold; font-size: 12px; transition: all 0.2s; white-space: nowrap; }
        .carousel-jump button:hover, .carousel-download-btn:hover { transform: translateY(-2px); box-shadow: 0 4px 12px rgba(167, 139, 250, 0.3); }
        .carousel-download-btn { background: linear-gradient(135deg, rgba(34, 197, 94, 0.8), rgba(16, 185, 129, 0.8)); padding: 8px 14px; }
        .carousel-close-btn { position: absolute; top: 30px; right: 30px; background: linear-gradient(135deg, rgba(239, 68, 68, 0.9), rgba(220, 38, 38, 0.9)); border: 1px solid rgba(239, 68, 68, 0.5); color: white; width: 50px; height: 50px; border-radius: 50%; cursor: pointer; font-size: 26px; display: flex; align-items: center; justify-content: center; z-index: 11; transition: all 0.3s; }
        .carousel-close-btn:hover { transform: scale(1.1); }
        .carousel-loading { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 60px; height: 60px; border: 4px solid rgba(167, 139, 250, 0.2); border-top-color: rgba(167, 139, 250, 1); border-radius: 50%; animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: translate(-50%, -50%) rotate(360deg); } }
        .carousel-progress-bar { position: absolute; bottom: 0; left: 0; height: 3px; background: linear-gradient(90deg, #a78bfa, #8b5cf6); transition: width 0.3s ease; }
        .carousel-preload-setting { display: flex; gap: 6px; align-items: center; background: rgba(100, 50, 200, 0.15); padding: 5px 10px; border-radius: 6px; font-family: 'Courier New', monospace; font-size: 12px; color: #c4b5fd; }
        .carousel-preload-setting input { width: 42px; padding: 4px 6px; background: rgba(167, 139, 250, 0.15); border: 1px solid rgba(167, 139, 250, 0.4); color: white; text-align: center; border-radius: 4px; }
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

    // FIX #2: Unit-System einmal cachen statt bei jedem formatBytes()-Call neu aus localStorage lesen
    let currentUnitSystem = localStorage.getItem('bunkr_unit_system') || 'IEC';

    function formatBytes(bytes) {
        if (!bytes || bytes === 0) return '0 B';
        if (currentUnitSystem === 'IEC') {
            if (bytes >= 1024 * 1024 * 1024) return (bytes / (1024 * 1024 * 1024)).toFixed(2) + ' GiB';
            if (bytes >= 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(2) + ' MiB';
            if (bytes >= 1024) return (bytes / 1024).toFixed(2) + ' KiB';
            return bytes.toFixed(0) + ' B';
        } else {
            if (bytes >= 1000 * 1000 * 1000) return (bytes / (1000 * 1000 * 1000)).toFixed(2) + ' GB';
            if (bytes >= 1000 * 1000) return (bytes / (1000 * 1000)).toFixed(2) + ' MB';
            if (bytes >= 1000) return (bytes / 1000).toFixed(2) + ' KB';
            return bytes.toFixed(0) + ' B';
        }
    }    const signTokenCache = new Map();
    const MAX_SIGN_CACHE_SIZE = 200; // FIX #2: LRU-Limit gegen unbegrenztes Wachstum

    function extractUuidFromUrl(url) {
        if (!url) return null;
        const match = url.match(/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.[a-z]+$/i);
        return match ? match[1] : null;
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
        const uuid = extractUuidFromUrl(jsCDN);

        if (uuid) {
            const entry = signTokenCache.get(uuid);
            // FIX perf: Refresh-Marge 60s → 5s vor Token-Ablauf. Bunkr-Sign-Tokens laufen
            // in Stunden ab — 5s Puffer reicht, um die URL noch sicher zu nutzen, ohne bei
            // längeren Karussell-Sessions (User durchblättert viel, kehrt zurück) ständig
            // /api/sign neu zu feuern. Spart bei großen Alben Dutzende Re-Sign-Calls.
            if (entry && !entry.pending && Date.now() < entry.exMs - 5_000) {
                if (entry.signedUrl) return entry.signedUrl;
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

            if (uuid) {
                // FIX #2: LRU - ältesten Eintrag entfernen wenn Limit überschritten
                const exMs = (Number(tokenData.ex) || (Date.now()/1000 + 3600)) * 1000;
                signTokenCache.set(uuid, { signedUrl: signed, exMs });
                // PATCH #1: persistent in IndexedDB cachen — spart beim Revisit den fetch(itemUrl)+sign komplett
                persistSignedUrl(uuid, signed, exMs);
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

    async function openDB() {
        return new Promise((resolve, reject) => {
            const req = indexedDB.open(DB_NAME, 1);
            req.onupgradeneeded = e => { if (!e.target.result.objectStoreNames.contains(STORE_NAME)) e.target.result.createObjectStore(STORE_NAME); };
            req.onsuccess = () => resolve(req.result);
            req.onerror = () => reject(req.error);
        });
    }

    async function dbOperation(mode, callback) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, mode);
            const request = callback(tx.objectStore(STORE_NAME));
            request.onsuccess = () => { resolve(request.result); db.close(); };
            request.onerror = () => { reject(request.error); db.close(); };
        });
    }

    const getCache = (key) => dbOperation('readonly', store => store.get(key));
    const setCache = (key, data) => dbOperation('readwrite', store => store.put(data, key));
    const clearCache = (key) => dbOperation('readwrite', store => store.delete(key));

    // PATCH #1: Persistent signed URL cache (UUID → signed URL + exMs)
    // Spart beim Revisit den kompletten fetch(itemUrl)+sign-Roundtrip (~300-900ms)
    const SIGN_CACHE_PREFIX = 'sign:';
    async function getCachedSignedUrl(uuid) {
        if (!uuid) return null;
        try {
            const entry = await getCache(SIGN_CACHE_PREFIX + uuid);
            // FIX perf: identische Refresh-Marge (siehe extractSignedUrlFromHtml)
            if (entry?.signedUrl && entry.exMs && Date.now() < entry.exMs - 5_000) {
                return entry.signedUrl;
            }
        } catch (e) {}
        return null;
    }
    async function persistSignedUrl(uuid, signedUrl, exMs) {
        if (!uuid) return;
        try { await setCache(SIGN_CACHE_PREFIX + uuid, { signedUrl, exMs }); } catch (e) {}
    }

    // PATCH #1: Schneller Lookup der signed URL — prüft erst Memory, dann IndexedDB
    // Wenn beide nichts liefern → null zurück, dann fällt der Caller auf fetch+sign zurück
    async function getQuickSignedUrl(item) {
        const uuid = extractUuidFromUrl(item?.pageUrl) || extractUuidFromUrl(item?.thumbUrl);
        if (!uuid) return null;
        // 1. In-Memory Cache
        const mem = signTokenCache.get(uuid);
        // FIX perf: identische Refresh-Marge (siehe extractSignedUrlFromHtml)
        if (mem?.signedUrl && Date.now() < mem.exMs - 5_000) return mem.signedUrl;
        // 2. IndexedDB Persistent Cache
        const persisted = await getCachedSignedUrl(uuid);
        if (persisted) {
            const exParam = Number(new URL(persisted).searchParams.get('ex')) || (Date.now()/1000 + 3600);
            signTokenCache.set(uuid, { signedUrl: persisted, exMs: exParam * 1000 });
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
        let value = 0;
        if (sizeText.includes('GB')) value = parseFloat(sizeText.replace(/ GB|,/g, '')) * 1024 * 1024 * 1024;
        else if (sizeText.includes('MB')) value = parseFloat(sizeText.replace(/ MB|,/g, '')) * 1024 * 1024;
        else if (sizeText.includes('KB')) value = parseFloat(sizeText.replace(/ KB|,/g, '')) * 1024;
        else if (sizeText.includes('B')) value = parseFloat(sizeText.replace(/ B|,/g, ''));
        return isNaN(value) ? 0 : value;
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
            const imgEl  = item.querySelector('img');

            // PATCH perf: native lazy + async decode + low fetchpriority for
            // off-screen gallery thumbnails. Cuts initial image bytes on big
            // albums, avoids main-thread jank while scrolling, and lets the
            // browser deprioritize these in favour of the carousel hero (LCP).
            if (imgEl) {
                if (!imgEl.hasAttribute('loading'))       imgEl.setAttribute('loading', 'lazy');
                if (!imgEl.hasAttribute('decoding'))      imgEl.setAttribute('decoding', 'async');
                if (!imgEl.hasAttribute('fetchpriority')) imgEl.setAttribute('fetchpriority', 'low');
            }

            result.push({
                html: item.outerHTML,
                size: sizeEl ? parseSize(sizeEl.textContent) : 0,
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
    async function loadAllPages() {
        try {
            const cachedWrapper = await getCache(CACHE_KEY);
            if (cachedWrapper?.timestamp && cachedWrapper.data && Array.isArray(cachedWrapper.data)) {
                if (Date.now() - cachedWrapper.timestamp < CACHE_TTL) return cachedWrapper.data;
                await clearCache(CACHE_KEY);
            }
        } catch (e) { await clearCache(CACHE_KEY); }

        const currentUrl = window.location.href.split("?")[0];
        const pagination = document.querySelector(".pagination");
        let totalPages = pagination ? Math.max(...Array.from(pagination.querySelectorAll("a")).map(a => parseInt((a.href.match(/page=(\d+)/)||[])[1])).filter(Boolean), 1) : 1;

        showLoadingIndicator(totalPages);
        let allItemsData = [];
        let completed = 0;
        const MAX_PARALLEL = 8;

        for (let i = 1; i <= totalPages; i += MAX_PARALLEL) {
            const batch = [];
            for (let j = i; j < Math.min(i + MAX_PARALLEL, totalPages + 1); j++) {
                batch.push(
                    new Promise((resolve) => {
                        GM_xmlhttpRequest({
                            method: "GET", url: `${currentUrl}?page=${j}`, timeout: 15000,
                            onload: (r) => resolve(extractItemsFromDoc(new DOMParser().parseFromString(r.responseText, "text/html"))),
                            onerror: () => resolve([])
                        });
                    }).then(res => { completed++; updateLoadingIndicator(completed, totalPages); return res; })
                );
            }
            (await Promise.all(batch)).forEach(items => allItemsData.push(...items));
        }

        document.getElementById('bunkr-loader')?.remove();
        try { await setCache(CACHE_KEY, { timestamp: Date.now(), data: allItemsData }); } catch (e) {}
        return allItemsData;
    }

    function showLoadingIndicator(total) {
        document.getElementById('bunkr-loader')?.remove();
        const loader = document.createElement('div');
        loader.id = 'bunkr-loader';
        loader.innerHTML = `<div style="margin-bottom: 10px;">Lade Seiten...</div><div id="loader-progress">0 / ${total}</div>`;
        document.body.appendChild(loader);
    }
    function updateLoadingIndicator(current, total) { const p = document.getElementById('loader-progress'); if (p) p.textContent = `${current} / ${total}`; }

    async function prepareItems() {
        if (isLoadingPages) { pendingPrepare = true; return; }
        if (cachedAllItemsData.length === 0) {
            isLoadingPages = true;
            try { cachedAllItemsData = await loadAllPages(); } finally { isLoadingPages = false; }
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
    let carouselState = {
        isOpen: false,
        currentIndex: 0,
        items: [],
        isLoading: false,
        preloadCount: parseInt(localStorage.getItem('bunkr_preload_count') ?? '3', 10),
        // FIX #2: Map<index, Promise<string|null> | {url, pending:false}>
        // Promises werden von loadImageAtIndex via .then() mitgenutzt,
        // resolved Objekte dienen dem schnellen Revisit.
        preloadCache: new Map(),
        loadAbortController: null,
        preloadAbortController: null,
        // FIX #1 (perf): eigener AbortController für resolveAllInBackground — wird in closeCarousel abgebrochen
        bgAbortController: null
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
        document.getElementById('carousel-wrapper').classList.remove('active');
        // FIX #4: <link rel="preload">-Cleanup ist obsolet (Funktion weg).
        if (carouselState.preloadAbortController) {
            carouselState.preloadAbortController.abort();
            carouselState.preloadAbortController = null;
        }
        // Cold-Path-Resolve aus loadImageAtIndex ggf. auch abbrechen
        if (carouselState.loadAbortController) {
            carouselState.loadAbortController.abort();
        }
        // FIX #1 (perf): Background-Resolve (resolveAllInBackground) ggf. abbrechen
        if (carouselState.bgAbortController) {
            carouselState.bgAbortController.abort();
            carouselState.bgAbortController = null;
        }
        carouselState.preloadCache.clear();
    }
    function downloadImage() {
        let url = carouselState.items[carouselState.currentIndex]?.downloadUrl;
        if (!url) return;
        url = fixCDNUrl(url);
        let name = carouselState.items[carouselState.currentIndex]?.name;
        if (!name || name.startsWith('bunkr-image')) name = url.split('/').pop().split('?')[0];
        GM_download({ url: url, name: name, saveAs: false });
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
            if (!carouselState.isOpen || carouselState.isLoading) return;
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

    // --- NEU: asynchroner URL-Resolver (wird von Preload + Cold-Path geteilt) ---
    async function resolveUrlPromise(idx, controller) {
        const item = carouselState.items[idx];
        if (!item) return null;
        try {
            const quick = await getQuickSignedUrl(item);
            if (controller.signal.aborted) return null;
            if (quick) return quick;
        } catch (e) { /* ignorieren, voller Pfad */ }
        try {
            const r = await fetch(item.pageUrl, { signal: controller.signal });
            if (controller.signal.aborted) return null;
            const html = await r.text();
            if (controller.signal.aborted) return null;
            // FIX #3 (perf): DOMParser entfernt — Regex-Extraktion reicht für jsCDN/enlarge/Sign-Pfad.
            const hiRes = await extractHiResUrl(html, null, item.pageUrl, controller.signal);
            return hiRes || item.thumbUrl || null;
        } catch (e) {
            return null;
        }
    }

    // --- CAROUSEL CORE LOGIC ---
    function togglePreloadDot(show) {
        const dot = document.getElementById('carousel-preload-dot');
        if (dot) {
            if (show) dot.classList.add('active'); else dot.classList.remove('active');
        }
    }

    function preloadImagesAround(centerIndex) {
        // alte Preload-Resolves canceln (Bandbreite sparen, keine Leaks nach closeCarousel)
        if (carouselState.preloadAbortController) carouselState.preloadAbortController.abort();
        const ctrl = new AbortController();
        carouselState.preloadAbortController = ctrl;

        const added = [];
        for (let i = 1; i <= carouselState.preloadCount; i++) {
            const idx = centerIndex + i;
            if (idx < 0 || idx >= carouselState.items.length) continue;
            if (carouselState.preloadCache.has(idx)) continue;

            const p = resolveUrlPromise(idx, ctrl);
            carouselState.preloadCache.set(idx, p);            // FIX #2: Promise direkt im Cache
            added.push({ idx, p, slot: i });
            togglePreloadDot(true);

            // FIX #4 (perf): <link rel="preload"> entfernt — `new Image()` mit fetchpriority=high
            // ist gleich schnell (und räumt sich selbst auf), vermeidet Garbage im <head>.
            p.then(url => {
                if (!url || ctrl.signal.aborted || !carouselState.isOpen) return;
                const probe = new Image();
                probe.fetchPriority = i === 1 ? 'high' : 'low';
                probe.decoding = 'async';
                probe.src = url;
                // resolved URL als finalen Wert im Cache ablegen
                if (carouselState.preloadCache.get(idx) === p) {
                    carouselState.preloadCache.set(idx, { url, pending: false });
                }
            }).catch(() => { /* silent */ });
        }
        if (!added.length) {
            togglePreloadDot(false);
        } else {
            Promise.allSettled(added.map(a => a.p)).then(() => {
                if (!carouselState.isOpen) return;
                for (const v of carouselState.preloadCache.values()) {
                    if (v instanceof Promise) { togglePreloadDot(true); return; }
                }
                togglePreloadDot(false);
            });
        }
    }

    function loadImageAtIndex(index) {
        if (index < 0 || index >= carouselState.items.length) return;
        if (carouselState.loadAbortController) carouselState.loadAbortController.abort();
        carouselState.loadAbortController = new AbortController();
        carouselState.currentIndex = index;
        carouselState.isLoading = true;

        const wrapper = document.getElementById('carousel-wrapper');
        const imageWrapper = wrapper.querySelector('.carousel-image-wrapper');
        imageWrapper.innerHTML = '<div class="carousel-loading"></div>';

        let dName = carouselState.items[index].name;
        if (!dName && carouselState.items[index].downloadUrl) dName = carouselState.items[index].downloadUrl.split('/').pop().split('?')[0];
        wrapper.querySelector('.carousel-filename').textContent = dName || '-';
        wrapper.querySelector('.carousel-filesize').textContent = 'Größe: ' + formatBytes(carouselState.items[index].size);
        wrapper.querySelector('.carousel-counter').textContent = `Bild ${index + 1} / ${carouselState.items.length}`;
        wrapper.querySelector('.carousel-progress-bar').style.width = ((index + 1) / carouselState.items.length) * 100 + '%';

        // 🔧 FIX #1: Preload der Nachbarbilder SOFORT starten – parallel zum aktuellen
        //    Bild-Download. Vorher passierte das erst im img.onload → viel zu spät.
        preloadImagesAround(index);

        const finalizeLoad = (src, thumbFallback) => {
            if (carouselState.currentIndex !== index) return;
            ensurePreconnectForUrl(src);
            const img = document.createElement('img');
            img.className = 'carousel-image';
            img.fetchPriority = 'high';
            img.loading = 'eager';
            img.decoding = 'async';
            img.src = src;
            img.onload = () => {
                if (carouselState.currentIndex !== index) return;
                imageWrapper.innerHTML = '';
                imageWrapper.appendChild(img);
                carouselState.items[index].downloadUrl = src;
                carouselState.isLoading = false;
                // ⚠️ KEIN preloadImagesAround(index) mehr – läuft bereits seit Funktionsbeginn.
                //    Stattdessen einen Schritt nachschieben, damit der Vorrat mitwandert.
                setTimeout(() => preloadImagesAround(index + 1), 0);
            };
            img.onerror = () => {
                if (carouselState.currentIndex !== index) return;
                if (thumbFallback && img.src !== thumbFallback) {
                    img.src = thumbFallback;
                    carouselState.items[index].downloadUrl = thumbFallback;
                } else {
                    imageWrapper.innerHTML = '<div style="color:red;">Error</div>';
                    carouselState.isLoading = false;
                }
            };
        };

        // 🔧 FIX #2: Pending-Preload-Promise wiederverwenden statt neu fetchen.
        const cached = carouselState.preloadCache.get(index);
        if (cached instanceof Promise) {
            cached.then(url => {
                if (carouselState.currentIndex !== index) return;
                if (!url) return;
                finalizeLoad(url, carouselState.items[index].thumbUrl);
                carouselState.preloadCache.set(index, { url, pending: false });
            }).catch(() => { /* silent */ });
            return;
        }
        if (cached?.url && !cached.pending) return finalizeLoad(cached.url);

        // Cold-Start: Resolve-Promise direkt in den Cache legen, damit der 2. Klick
        // auf denselben Index NICHT erneut /f/<uuid> + Sign-Roundtrip macht.
        const resolveP = resolveUrlPromise(index, carouselState.loadAbortController);
        carouselState.preloadCache.set(index, resolveP);

        resolveP.then(url => {
            if (carouselState.currentIndex !== index) return;
            if (!url) return;
            finalizeLoad(url, carouselState.items[index].thumbUrl);
            carouselState.preloadCache.set(index, { url, pending: false });
        });
    }

    // Beim Gallery-Start ALLE Bilder im Hintergrund auflösen.
    // 8 parallel (vorher 4) – gleicher Origin, kleiner HTML-Body, Browser/Server
    // vertragen das locker; halbiert bei großen Alben die Vorbereitungszeit.
    async function resolveAllInBackground(fromIndex) {
        if (!carouselState.isOpen) return;
        // FIX perf: 8 → 12 parallel. Regex-Pfad ist CPU-leicht (kein DOMParser mehr) — Browser/Server
        // vertragen das locker; halbiert bei großen Alben die Vorbereitungszeit weiter.
        const MAX_PARALLEL_RESOLVE = 12;
        // FIX #1 (perf): eigener AbortController für den Background-Resolve, wird in closeCarousel()
        // sauber abgebrochen. Verhindert Zombie-Requests beim schnellen Galerie-Schließen.
        if (carouselState.bgAbortController) carouselState.bgAbortController.abort();
        const ctrl = new AbortController();
        carouselState.bgAbortController = ctrl;
        try {
            for (let i = fromIndex; i < carouselState.items.length; i += MAX_PARALLEL_RESOLVE) {
                if (!carouselState.isOpen || ctrl.signal.aborted) return;
                const batch = [];
                for (let j = i; j < Math.min(i + MAX_PARALLEL_RESOLVE, carouselState.items.length); j++) {
                    const item = carouselState.items[j];
                    if (!item || item.downloadUrl) continue;
                    batch.push(
                        (async () => {
                            const quick = await getQuickSignedUrl(item);
                            if (quick) {
                                item.downloadUrl = quick;
                                return;
                            }
                            try {
                                const r = await fetch(item.pageUrl, { signal: ctrl.signal });
                                if (ctrl.signal.aborted) return;
                                const html = await r.text();
                                if (ctrl.signal.aborted) return;
                                // FIX #3 (perf): DOMParser entfernt — Regex-Pfad reicht.
                                const url = await extractHiResUrl(html, null, item.pageUrl, ctrl.signal);
                                if (url && carouselState.isOpen) item.downloadUrl = url;
                            } catch (e) {}
                        })()
                    );
                }
                await Promise.all(batch);
            }
        } finally {
            if (carouselState.bgAbortController === ctrl) carouselState.bgAbortController = null;
        }
    }

    function createCarouselDOM() {
        let wrapper = document.getElementById('carousel-wrapper');
        if (wrapper) return wrapper;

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
                    </div>
                    <div class="carousel-actions">
                        <div class="carousel-jump">
                            <input type="number" id="carousel-jump-input" placeholder="Nr." min="1">
                            <button id="carousel-jump-btn">Go</button>
                        </div>
                        <div class="carousel-preload-setting">
                            <label for="preload-count-input">⚡ Preload:</label>
                            <input type="number" id="preload-count-input" min="0" max="10" value="${carouselState.preloadCount}">
                            <span id="carousel-preload-dot" class="preload-indicator">●</span>
                        </div>
                        <div class="carousel-preload-setting">
                            <label>Format:</label>
                            <button id="carousel-unit-toggle" style="background: rgba(167, 139, 250, 0.15); border: 1px solid rgba(167, 139, 250, 0.4); color: #c4b5fd; border-radius: 4px; padding: 2px 6px; cursor: pointer; font-family: monospace; font-size: 11px;">${currentUnitSystem}</button>
                        </div>
                        <button class="carousel-download-btn" id="carousel-dl-btn">⬇ Download</button>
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
        document.getElementById('carousel-jump-input').addEventListener('keypress', (e) => { if (e.key === 'Enter') jumpToImage(); });
        document.getElementById('carousel-dl-btn').addEventListener('click', () => downloadImage());

        document.getElementById('preload-count-input').addEventListener('change', (e) => {
            const val = Math.min(10, Math.max(0, parseInt(e.target.value) || 0));
            e.target.value = val;
            carouselState.preloadCount = val;
            localStorage.setItem('bunkr_preload_count', val);
            if (carouselState.isOpen) preloadImagesAround(carouselState.currentIndex);
        });
        document.getElementById('carousel-unit-toggle').addEventListener('click', (e) => {
            currentUnitSystem = currentUnitSystem === 'IEC' ? 'SI' : 'IEC';
            localStorage.setItem('bunkr_unit_system', currentUnitSystem);
            e.target.textContent = currentUnitSystem;
            const wrapper = document.getElementById('carousel-wrapper');
            wrapper.querySelector('.carousel-filesize').textContent = 'Größe: ' + formatBytes(carouselState.items[carouselState.currentIndex].size);
        });

        setupCompleteNavigation();
        setupSmartClickNavigation();
        return wrapper;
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
        let zoomOverlay = null, currentZoomed = null, isFetchingFastView = false, startX=0, startY=0;

        const closeFastView = () => {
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

                            const itemUrl = item.querySelector('a[href^="/f/"]').href;
                            const itemObj = { pageUrl: itemUrl, thumbUrl: item.querySelector('img')?.src };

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

                            // PATCH #1: Quick-Cache vor page-fetch prüfen — spart 200-500ms beim Revisit
                            (async () => {
                                const quickUrl = await getQuickSignedUrl(itemObj);
                                if (quickUrl) {
                                    zoomOverlay.innerHTML = '';
                                    currentZoomed = document.createElement('img');
                                    currentZoomed.src = quickUrl;
                                    currentZoomed.style = 'max-width:95vw;max-height:100vh;object-fit:contain;cursor:pointer;box-shadow: 0 0 20px rgba(0,0,0,0.5);';
                                    ensurePreconnectForUrl(quickUrl); // PATCH #3
                                    currentZoomed.onclick = (e3) => {
                                        e3.stopPropagation();
                                        GM_download({ url: fixCDNUrl(quickUrl), name: quickUrl.split('/').pop().split('?')[0] || 'bunkr_image.jpg', saveAs: false });
                                        setTimeout(() => closeFastView(), 200);
                                    };
                                    zoomOverlay.appendChild(currentZoomed);
                                    return;
                                }
                                // Kein Cache → voller Pfad
                                // FIX perf (Konsistenz): DOMParser entfernt — Regex-Schnellpfad von
                                // extractHiResUrl(html, null, pageUrl) reicht für #img-enlarge + jsCDN/signUrl.
                                // <base>-Shim war nur für die DOM-Fallbacks relevant (figure img.z-20 etc.),
                                // die im Rechtsklick-FastView nie gegriffen haben — die URLs kommen immer aus #img-enlarge oder sign.
                                try {
                                    const r = await fetch(itemUrl);
                                    const html = await r.text();
                                    const hiRes = await extractHiResUrl(html, null, itemUrl);

                                    if(hiRes) {
                                        zoomOverlay.innerHTML = '';
                                        currentZoomed = document.createElement('img');
                                        currentZoomed.src = hiRes;
                                        currentZoomed.style = 'max-width:95vw;max-height:100vh;object-fit:contain;cursor:pointer;box-shadow: 0 0 20px rgba(0,0,0,0.5);';
                                        ensurePreconnectForUrl(hiRes); // PATCH #3
                                        // Linksklick exakt auf das Bild = Download + Schließen
                                        currentZoomed.onclick = (e3) => {
                                            e3.stopPropagation();
                                            GM_download({
                                                url: fixCDNUrl(hiRes),
                                                name: hiRes.split('/').pop().split('?')[0] || 'bunkr_image.jpg',
                                                saveAs: false
                                            });
                                            setTimeout(() => closeFastView(), 200);
                                        };

                                        zoomOverlay.appendChild(currentZoomed);
                                    } else {
                                        closeFastView();
                                    }
                                } catch (e) { closeFastView(); }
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

            // Dekodiert HTML-Entities — Helper nach Sektion 3 hochgezogen (Dedupe)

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
            const cache    = new Map();   // uuid → string|null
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
                        cache.set(uuid, bg);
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
        if (!/bunkr\.[a-z.]+\/f\//.test(location.href) && !/advanced=1/.test(location.href)) {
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
                rBtn.addEventListener("click", async () => { if(confirm("Cache löschen?")) { await clearCache(CACHE_KEY); location.reload(); } });

                wrapper.append(btnC, sInput, rBtn); grid.parentElement.insertBefore(wrapper, grid);
            }

            window.addEventListener('scroll', throttle(() => { if ((window.innerHeight + window.scrollY) >= document.body.offsetHeight - 1500) renderNextBatch(40); }, 150), { passive: true });
            prepareItems();

            // --- GALLERY BUTTON INJECTION ---
            const checkGallery = () => {
                const galBtn = document.querySelector('#lunchGallery');
                if (!galBtn) { setTimeout(checkGallery, 500); return; }
                const newBtn = galBtn.cloneNode(true); galBtn.parentNode.replaceChild(newBtn, galBtn);
                newBtn.addEventListener('click', (e) => {
                    e.preventDefault(); e.stopPropagation();
                    const imgs = activeSortedItems.filter(i => i.isImage);
                    if (imgs.length === 0) return alert('Keine Bilder in der aktuellen Filter-Ansicht gefunden!');
                    createCarouselDOM();
                    carouselState.items = imgs;
                    carouselState.isOpen = true;
                    document.getElementById('carousel-wrapper').classList.add('active');
                    loadImageAtIndex(0);
                    // PATCH #2: restliche Bilder im Hintergrund auflösen — nach kurzer Aufwärmzeit ist alles instant
                    resolveAllInBackground(1);
                });
            };
            checkGallery();
        }
    });

})();