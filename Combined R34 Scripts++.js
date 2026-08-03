// ==UserScript==
// @name         Combined R34 Scripts++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      4.33
// @description  Combines multiple scripts for rule34 with performance improvements, UI Panel, and API key support.
// @match        https://rule34.xxx/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAAAGVQALYondf////+67aQPAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC
// @grant        GM_addStyle
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.xmlHttpRequest
// @grant        unsafeWindow
// @connect      *
// @run-at       document-idle
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(function() {
    'use strict';

    // Cleanup-Liste für Observer beim Page Unload
    let observers = [];

    // --- KONSTANTEN & CONFIG ---
    const API_KEY_NAME = 'r34_api_key';
    const USER_ID_NAME = 'r34_user_id';
    const REMINDER_KEY = 'r34_api_reminder';

    const CONSTANTS = {
        PER_PAGE_FAVORITES: 50,
        PER_PAGE_DEFAULT: 42,
        HEADER_COLLAPSED_HEIGHT: '40px',
        DEBOUNCE_MUTATION_MS: 150,
        DEBOUNCE_URL_MS: 150,
        API_RETRY_ATTEMPTS: 3,
        BANNER_DISPLAY_MS: 3000,
        HEADER_EXPAND_DELAY_MS: 250,
        HEADER_COLLAPSE_DELAY_MS: 100,
        API_TIMEOUT_MS: 10000,
        ROUTE_TRANSITION_MAX_WAIT_MS: 5000,
        PERFORMANCE_MONITORING: false,
    };

    const DEFAULT_CONFIG = {
        favoriteOnMouse: true,
        hideBlacklisted: true,
        removeDuplicates: true,
        removeAnnoyances: true,
        collapsibleHeader: true,
        fixPaginatorLinks: true,
        removePidParameter: true,
        nativeLazyLoading: true,
        restoreDeletedPost: true,
        hideEmptyThumbSpans: true,
        faviconChanger: true,
        pageIndicator: true,
        removeThumbTitles: true,
        cleanupFavoritesArtifacts: true,
    };

    const getRoute = (href = location.href) => {
        const url = new URL(href, location.href);
        const page = url.searchParams.get('page');
        const section = url.searchParams.get('s');
        const tags = url.searchParams.get('tags');
        return {
            url,
            page,
            section,
            id: url.searchParams.get('id'),
            isFavoritesPage: page === 'favorites',
            isFavoritesView: page === 'favorites' && section === 'view',
            isPostView: page === 'post' && section === 'view',
            isAllPostsList: page === 'post' && section === 'list' && tags === 'all',
            isUserSearch: Array.from(url.searchParams.values()).some(value => value.includes('user:')),
            isOptionsPage: page === 'account' && section === 'options',
        };
    };

    const getPerPage = (href = location.href) =>
    getRoute(href).isFavoritesPage ? CONSTANTS.PER_PAGE_FAVORITES : CONSTANTS.PER_PAGE_DEFAULT;

    const safeStorageGet = (key) => {
        try { return localStorage.getItem(key); }
        catch (error) { console.debug(`[Storage] Could not read ${key}:`, error); return null; }
    };

    const safeStorageSet = (key, value) => {
        try { localStorage.setItem(key, value); return true; }
        catch (error) { console.debug(`[Storage] Could not write ${key}:`, error); return false; }
    };

    const readJson = (key, fallback) => {
        const raw = safeStorageGet(key);
        if (!raw) return fallback;
        try {
            const value = JSON.parse(raw);
            return value ?? fallback;
        } catch (error) {
            console.debug(`[Storage] Invalid JSON in ${key}:`, error);
            return fallback;
        }
    };

    // Konfig laden + validieren: nur echte Booleans aus localStorage übernehmen,
    // alles andere (z.B. importierter Müll) fällt auf den Default zurück.
    const loadConfig = () => {
        const storedValue = readJson('r34_feature_flags', {});
        const stored = storedValue && typeof storedValue === 'object' && !Array.isArray(storedValue)
        ? storedValue
        : {};
        const config = { ...DEFAULT_CONFIG };
        Object.keys(DEFAULT_CONFIG).forEach(key => {
            if (typeof stored[key] === 'boolean') config[key] = stored[key];
        });
        return config;
    };

    const CONFIG = loadConfig();

    // --- PERFORMANCE MONITORING ---
    const performanceMonitor = {
        enabled: CONSTANTS.PERFORMANCE_MONITORING,
        timings: new Map(),

        start(label) {
            if (!this.enabled) return;
            this.timings.set(label, performance.now());
        },

        end(label) {
            if (!this.enabled) return;
            const start = this.timings.get(label);
            if (start) {
                const duration = performance.now() - start;
                console.debug(`[Performance] ${label}: ${duration.toFixed(2)}ms`);
                this.timings.delete(label);
                return duration;
            }
        }
    };

    // --- UTILS ---
    const debounce = (fn, ms) => {
        let t;
        return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
    };

    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    // True, wenn der Nutzer gerade in ein Eingabefeld tippt
    const isTyping = () => {
        const el = document.activeElement;
        if (!el) return false;
        const tag = el.tagName;
        return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
    };

    // Einheitlicher GM.xmlHttpRequest-Wrapper.
    // Nutzt onload/onerror/ontimeout statt der Promise-Rückgabe, damit er in
    // Tampermonkey, Violentmonkey UND Greasemonkey 4+ identisch funktioniert.
    const gmRequest = (url, options = {}) => new Promise((resolve, reject) => {
        GM.xmlHttpRequest({
            method: options.method || 'GET',
            url: url,
            headers: options.headers || {},
            responseType: options.responseType || 'json',
            timeout: options.timeout || CONSTANTS.API_TIMEOUT_MS,
            onload: (res) => resolve(res),
            onerror: (err) => reject(err),
            ontimeout: () => reject(new Error(`Request timeout: ${url}`)),
        });
    });

    const buildApiUrl = (params = {}) => {
        const url = new URL('https://api.rule34.xxx/index.php');
        url.search = new URLSearchParams(
            Object.entries(params).map(([key, value]) => [key, String(value)])
        ).toString();
        return url.href;
    };

    // --- STYLES ---
    GM_addStyle(`
        ${CONFIG.collapsibleHeader ? `
        #header { transition: height 0.3s ease; overflow: hidden; }
        .header-fix-btn { position: absolute; top: 5px; right: 10px; z-index: 1000; padding: 2px 6px; font-size: 12px; cursor: pointer; background: #222; color: #fff; border: 1px solid #444; border-radius: 4px; }
        ` : ''}
        .r34-panel-btn { position:absolute; z-index:10000; padding:4px 8px; font-size:12px; background:#222; color:#eee; border:1px solid #444; border-radius:0px; cursor:move; user-select:none; }
        .r34-panel { position:absolute; background:#1a1a1a; color:#eee; padding:15px; border-radius:8px; font-size:12px; z-index:9999; display:none; font-family:sans-serif; border: 1px solid #555; min-width: 280px; }
        .r34-panel form label { display:block; margin-bottom: 5px; cursor:pointer; }
        .r34-panel form input { margin-right: 8px; }
        .r34-panel form strong { color:#0af; margin-top:10px; display:block; border-bottom: 1px solid #444; padding-bottom: 3px; margin-bottom: 8px; }
        .r34-panel button { margin-top:15px; padding:5px 10px; color:#fff; border:none; border-radius:4px; cursor:pointer; margin-right: 4px; }
        .r34-panel .save-btn { background:#0af; }
        .r34-panel .cancel-btn { background:#444; }
        .r34-panel .clear-key-btn { background:#c33; }
        .r34-panel .minimize-btn { position:absolute; right:5px; top:5px; padding:0 5px; margin:0; background:#333; font-size:14px; }
        ${CONFIG.pageIndicator ? `
        #page-indicator { position: fixed; bottom: 10px; right: 10px; background: rgba(30, 30, 30, 0.9); color: #fff; padding: 6px 12px; border-radius: 20px; font-size: 13px; font-family: monospace; z-index: 9999; pointer-events: none; backdrop-filter: blur(5px); border: 1px solid #444; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: none; }
        ` : ''}
        ${CONFIG.hideBlacklisted ? `
        span.thumb:has(img.blacklist-img), .blacklisted-image.thumb, span.blacklisted-image { display: none !important; }
        ` : ''}
        ${CONFIG.removeAnnoyances ? `
        div.a_list#lmid, div.horizontalFlexWithMargins[style*="justify-content: center"], .exo-native-widget-outer-container, span[data-nosnippet] { display: none !important; }
        /* Nur inline-flex-Container ausblenden, die nachweislich Werbung/iframes enthalten */
        div[style*="display: inline-flex"]:has(iframe), div[style*="display: inline-flex"]:has(ins.adsbygoogle), div[style*="display: inline-flex"]:has(.adsbygoogle) { display: none !important; }
        ` : ''}
        #r34-modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.7); display: flex; justify-content: center; align-items: center; z-index: 99999; font-family: sans-serif; }
        #r34-modal-content { background-color: #1e1e1e; color: #eee; padding: 20px 30px; border-radius: 8px; text-align: center; max-width: 400px; border: 1px solid #555; }
        #r34-modal-content p { margin: 0 0 20px 0; line-height: 1.5; }
        #r34-modal-buttons button, #r34-manual-input button { background-color: #333; color: #fff; border: 1px solid #555; padding: 10px 15px; border-radius: 5px; cursor: pointer; margin: 0 10px; }
        #r34-manual-input { margin-top: 20px; }
        #r34-manual-input input { display: block; width: calc(100% - 20px); margin: 10px auto; padding: 8px; background-color: #333; border: 1px solid #555; color: #fff; border-radius: 4px; }
        .tooltip-info { cursor: help; margin-left: 4px; opacity: 0.7; }
        .tooltip-info:hover { opacity: 1; }
    `);

    // --- VALIDIERUNG & CREDENTIALS ---
    const validateCredentials = async (apiKey, userId) => {
        try {
            const testUrl = buildApiUrl({
                page: 'dapi',
                s: 'post',
                q: 'index',
                limit: 1,
                json: 1,
                api_key: apiKey,
                user_id: userId,
            });
            const response = await gmRequest(testUrl);
            if (response.status !== 200) return false;

            // Nicht nur auf Status 200 vertrauen, sondern die Antwort tatsächlich prüfen
            const body = response.response;
            if (!body) return false;
            if (typeof body === 'string') {
                try { JSON.parse(body); } catch { return false; }
            } else if (typeof body === 'object') {
                if (body.error || body.message || body.success === false) return false;
            }
            return true;
        } catch {
            return false;
        }
    };

    async function handleOptionsPage() {
        if (!getRoute().isOptionsPage) return;
        const credTextarea = Array.from(document.querySelectorAll('textarea')).find(ta => ta.value.includes('&api_key=') && ta.value.includes('&user_id='));
        if (credTextarea) {
            try {
                const params = new URLSearchParams(credTextarea.value.replace(/&amp;/g, '&'));
                const apiKey = params.get('api_key');
                const userId = params.get('user_id');

                if (apiKey && userId) {
                    const isValid = await validateCredentials(apiKey, userId);
                    if (isValid) {
                        await GM.setValue(API_KEY_NAME, apiKey);
                        await GM.setValue(USER_ID_NAME, userId);
                        const banner = document.createElement('div');
                        banner.textContent = 'Combined r34 Scripts++: API Key and User ID validated and saved!';
                        Object.assign(banner.style, { backgroundColor: '#4CAF50', color: 'white', padding: '15px', textAlign: 'center', position: 'fixed', top: '0', left: '0', width: '100%', zIndex: '10000', fontSize: '16px' });
                        document.body.prepend(banner);
                        setTimeout(() => banner.remove(), CONSTANTS.BANNER_DISPLAY_MS);
                    } else {
                        alert('Invalid API credentials. Please check and try again.');
                    }
                }
            } catch (e) {
                console.error("[Userscript] Could not parse API credentials.", e);
            }
        }
    }

    function showApiKeyPrompt() {
        const lastReminder = safeStorageGet(REMINDER_KEY);
        if (lastReminder && Date.now() - parseInt(lastReminder, 10) < 24 * 60 * 60 * 1000) return;

        const overlay = document.createElement('div');
        overlay.id = 'r34-modal-overlay';
        overlay.innerHTML = `
            <div id="r34-modal-content">
                <p>For the "Restore Deleted Post" feature, this script now needs an API key. Please generate one or enter it manually.</p>
                <div id="r34-modal-buttons">
                    <button id="r34-manual-btn">Enter Manually</button>
                    <button id="r34-generate-btn">Go to Options Page</button>
                    <button id="r34-later-btn">Remind Later</button>
                </div>
                <div id="r34-manual-input" style="display: none;">
                    <p style="font-size: 0.9em;">Copy the full text from the 'API Access Credentials' box and paste it here.</p>
                    <input type="text" id="r34-credential-input" placeholder="&api_key=...&user_id=...">
                    <button id="r34-save-manual-btn">Save & Reload</button>
                </div>
            </div>`;
        document.body.appendChild(overlay);

        document.getElementById('r34-generate-btn').addEventListener('click', () => window.location.href = 'https://rule34.xxx/index.php?page=account&s=options');
        document.getElementById('r34-manual-btn').addEventListener('click', () => {
            document.getElementById('r34-modal-buttons').style.display = 'none';
            document.getElementById('r34-manual-input').style.display = 'block';
        });
        document.getElementById('r34-later-btn').addEventListener('click', () => {
            safeStorageSet(REMINDER_KEY, Date.now().toString());
            overlay.remove();
        });
        document.getElementById('r34-save-manual-btn').addEventListener('click', async () => {
            const credString = document.getElementById('r34-credential-input').value.trim();
            if (!credString) return;
            try {
                const params = new URLSearchParams(credString.startsWith('?') ? credString : '?' + credString);
                const apiKey = params.get('api_key');
                const userId = params.get('user_id');
                if (apiKey && userId) {
                    const isValid = await validateCredentials(apiKey, userId);
                    if (isValid) {
                        await GM.setValue(API_KEY_NAME, apiKey);
                        await GM.setValue(USER_ID_NAME, userId);
                        alert('API Key and User ID validated and saved! The page will now reload.');
                        location.reload();
                    } else {
                        alert('Invalid credentials. Please check and try again.');
                    }
                } else alert('Invalid format. Please paste the full string.');
            } catch (e) { alert('Could not parse the provided string.'); }
        });
    }

    async function checkApiKey() {
        if (getRoute().isOptionsPage) return true;
        const apiKey = await GM.getValue(API_KEY_NAME);
        const userId = await GM.getValue(USER_ID_NAME);
        if (!apiKey || !userId) {
            console.log("Combined r34 Scripts++: API key or User ID not found. Displaying prompt.");
            showApiKeyPrompt();
            return false;
        }
        return true;
    }

    async function restoreDeletedPost() {
        performanceMonitor.start('restoreDeletedPost');
        try {
            const notice = document.querySelector('.status-notice');
            if (!notice || !notice.innerText.includes("This post was deleted.")) return;

            const postId = getRoute().id;
            if (!postId) return;

            const apiKey = await GM.getValue(API_KEY_NAME, '');
            const userId = await GM.getValue(USER_ID_NAME, '');
            const apiUrl = buildApiUrl({
                page: 'dapi',
                s: 'post',
                q: 'index',
                id: postId,
                json: 1,
                api_key: apiKey,
                user_id: userId,
            });

            let attempts = 0;
            const maxAttempts = CONSTANTS.API_RETRY_ATTEMPTS;
            let response = null;

            // Fail-fast bei 4xx (außer 429), Retry mit Backoff nur bei 429/Netzwerkfehlern
            while (attempts < maxAttempts) {
                let res;
                try {
                    res = await gmRequest(apiUrl);
                } catch (error) {
                    console.debug(`API attempt ${attempts + 1} failed (network/timeout):`, error);
                    attempts++;
                    if (attempts < maxAttempts) await sleep(1000 * attempts);
                    continue;
                }

                if (res.status === 200) { response = res; break; }
                if (res.status === 429) {
                    const waitTime = Math.pow(2, attempts) * 1000;
                    await sleep(waitTime);
                    attempts++;
                    continue;
                }
                if (res.status >= 400 && res.status < 500) {
                    throw new Error(`API responded with ${res.status} (post not found or forbidden)`);
                }
                attempts++;
                if (attempts < maxAttempts) await sleep(1000 * attempts);
            }

            if (!response || response.status !== 200) throw new Error(`Failed after ${maxAttempts} attempts`);

            let data = response.response;
            if (typeof data === 'string') {
                try { data = JSON.parse(data); } catch { throw new Error("Invalid JSON in API response"); }
            }
            if (!data) throw new Error("Empty API response");
            const post = Array.isArray(data) ? data[0] : data;
            if (!post?.file_url) throw new Error(`Post not found: ${postId || 'unknown'}`);

            const isVideo = ['webm', 'mp4'].includes(post.file_url.split('.').pop().toLowerCase());
            const mediaElement = document.createElement(isVideo ? 'video' : 'img');
            mediaElement.src = post.file_url;
            Object.assign(mediaElement.style, { maxWidth: '95vw', maxHeight: '90vh', objectFit: 'contain', display: 'block' });
            if (isVideo) Object.assign(mediaElement, { controls: true, autoplay: true, loop: true, muted: true });

            const container = document.getElementById('fit-to-screen');
            if (container) {
                container.innerHTML = '';
                container.appendChild(mediaElement);
                notice.innerText += `\n[Userscript] Restored deleted media.`;
            }
        } catch (err) {
            const notice = document.querySelector('.status-notice');
            if (notice) {
                const errorMsg = document.createElement('div');
                errorMsg.style.cssText = 'color:#ff6b6b;margin-top:10px;';
                errorMsg.textContent = '⚠️ Media could not be restored.';
                notice.appendChild(errorMsg);
            }
            console.warn("[Userscript] Could not restore deleted post:", err);
        } finally {
            performanceMonitor.end('restoreDeletedPost');
        }
    }

    // --- CORE FEATURES ---

    // Auf den Favorites-Seiten (page=favorites&s=view) ist span.thumb NICHT direktes
    // Kind von div.image-list, sondern steckt in einem äußeren Wrapper-<span>
    // (z.B. <span style="display:grid;..."><span class="thumb">...</span></span>).
    // Direkt danach folgt als Geschwister-Element ein <script> mit posts[id] = {...}.
    // Wird nur der innere span.thumb entfernt, bleiben der leere Wrapper UND das
    // verwaiste <script> als Lücke im Grid zurück. Diese Funktion entfernt daher
    // immer den korrekten äußeren Container plus das zugehörige Script in einem Zug.
    // Auf der normalen page=post&s=list Seite ist der Wrapper === thumb selbst,
    // daher funktioniert dieselbe Funktion unverändert für beide Seitentypen.
    const removePostContainer = (thumbSpan) => {
        // Wrapper ist der Elternknoten, FALLS dieser kein .image-list ist (Favorites-Fall).
        // Sonst (normale Liste) ist der thumbSpan selbst direktes Kind von .image-list.
        const parent = thumbSpan.parentElement;
        const container = (parent && !parent.classList.contains('image-list') && parent.tagName === 'SPAN')
        ? parent
        : thumbSpan;

        const nextScript = container.nextElementSibling;
        const hasAssociatedScript = nextScript?.tagName === 'SCRIPT' &&
              nextScript.textContent.includes('posts[');

        container.remove();
        if (hasAssociatedScript) nextScript.remove();
    };

    const hideBlacklisted = (ctx) => {
        // 1. Fallback für alte Strukturen
        ctx.querySelectorAll?.('.blacklisted').forEach(el => el.remove());

        // 2. Neue Logik: Sucht das Blacklist-Bild und entfernt den Hauptcontainer
        //    (inkl. Favorites-Wrapper + zugehöriges Script, siehe removePostContainer)
        ctx.querySelectorAll?.('img.blacklist-img, img[src*="blacklisted.png"]').forEach(img => {
            const thumbContainer = img.closest('span.thumb');
            if (thumbContainer) {
                removePostContainer(thumbContainer);
            }
        });
    };

    // Marker, anhand derer Werbung/iframes zuverlässig erkannt werden
    const AD_MARKERS = [
        '.exo-native-widget-outer-container',
        '.adsbygoogle',
        'ins.adsbygoogle',
        'iframe[src*="exoclick"]',
        'iframe[src*="exosrv"]',
        '[data-ad-slot]',
        '[data-ad-client]'
    ];

    const removeAnnoyances = (ctx) => {
        // Bekannte Ad-/Stör-Container direkt entfernen
        ctx.querySelectorAll?.('div.a_list#lmid, div.horizontalFlexWithMargins[style*="justify-content: center"], .exo-native-widget-outer-container, span[data-nosnippet]').forEach(el => el.remove());

        // div[style*="display: inline-flex"] nur entfernen, wenn sie nachweislich
        // Werbung/iframes enthalten – der alte pauschale Selektor hätte auch
        // legitime Layouts (z.B. Formularzeilen) zerstört.
        ctx.querySelectorAll?.('div[style*="display: inline-flex"]').forEach(el => {
            const hasAdContent = AD_MARKERS.some(sel => el.querySelector(sel));
            if (hasAdContent) el.remove();
        });
    };

    // Räumt Artefakte auf, die spezifisch auf den Favorites-Seiten
    // (page=favorites&s=view) am Seitenende bzw. nach entfernten Posts zurückbleiben:
    // 1. Das "Show/Hide"-Steuerelement (id="pi") - erzeugt mit margin-top:200px eine
    //    sichtbare Lücke am Ende der Liste, wird hier komplett entfernt.
    // 2. Verwaiste <br>-Elemente direkt in .image-list - kein gültiger Post ist je ein
    //    <br>, daher sind diese immer Überbleibsel und können bedenkenlos weg.
    // 3. Verwaiste <script>posts[id]={...}</script>-Tags, deren zugehöriger Wrapper-Span
    //    bereits entfernt wurde (z.B. durch rule34.xxx's eigenes serverseitiges Markup
    //    oder durch eine Entfernung, die nicht über removePostContainer lief).
    //
    // WICHTIG: ctx wird hier bewusst NICHT als Suchbereich für .image-list verwendet.
    // Der letzte pagetual-Batch am Seitenende besteht oft NUR aus <br> + dem
    // Show/Hide-Div, ohne jegliches .thumb-Element. Würde man wie sonst üblich
    // ctx.querySelector('div.image-list') aufrufen, schlägt das fehl, sobald ctx
    // selbst INNERHALB von .image-list liegt (z.B. ctx = eines der <br> selbst) -
    // querySelector findet ja nur Nachkommen, nicht Vorfahren. Daher wird .image-list
    // hier immer direkt über das Dokument gesucht; das ist ohnehin günstig (einmaliger
    // Klassen-Lookup) und unabhängig vom jeweils übergebenen ctx zuverlässig.
    const cleanupFavoritesArtifacts = () => {
        if (!getRoute().isFavoritesView) return;

        document.querySelectorAll('a#pi').forEach(link => link.closest('div')?.remove());

        const imageList = document.querySelector('div.image-list');
        if (!imageList) return;

        Array.from(imageList.children).forEach(child => {
            if (child.tagName === 'BR') {
                child.remove();
            } else if (child.tagName === 'SCRIPT' && child.textContent.includes('posts[')) {
                const prev = child.previousElementSibling;
                const hasValidWrapper = prev?.tagName === 'SPAN' && prev.querySelector('span.thumb');
                if (!hasValidWrapper) child.remove();
            }
        });
    };

    const fixPaginatorLinks = (ctx) => ctx.querySelectorAll?.('#paginator a[onclick]').forEach(link => {
        const match = (link.getAttribute('onclick') || '').match(/document\.location='([^']+)'/);
        if (match && link.getAttribute('href') === '#') link.setAttribute('href', match[1]);
    });

    const removePidParameter = (ctx) => ctx.querySelectorAll?.('a[onclick*="return_pid="]').forEach(link => {
        link.setAttribute('onclick', (link.getAttribute('onclick') || '').replace(/[?&]return_pid=\d+/, ''));
    });

    const setNativeLazyLoading = (ctx) => {
        performanceMonitor.start('setNativeLazyLoading');
        let images;
        if (ctx.nodeType === 1 && ctx.matches?.('img:not([loading])')) {
            images = [ctx];
        } else {
            images = ctx.querySelectorAll?.('img:not([loading])');
        }
        if (images?.length) {
            // Diese Attribute müssen synchron gesetzt werden: Bei einem verzögerten
            // Idle-Callback könnte der Browser das Bild bereits angefordert haben,
            // bevor loading/referrerPolicy wirksam werden.
            images.forEach(img => {
                img.loading = 'lazy';
                img.decoding = 'async';
                // Vorhandene Seiten-/CDN-Vorgaben nicht überschreiben. no-referrer
                // verhindert, dass die Rule34-URL an externe Bild-Hosts geleakt wird.
                if (!img.hasAttribute('referrerpolicy')) img.referrerPolicy = 'no-referrer';
            });
        }
        performanceMonitor.end('setNativeLazyLoading');
    };

    // Prüft NUR den übergebenen ctx (bei pagetual-Batches: der/die neu eingefügten
    // Nodes, nicht die komplette, potenziell riesige Liste). Beim initialen Page-Load
    // ist ctx = document, was weiterhin alles erfasst - das Verhalten bleibt identisch,
    // nur der Scope bei inkrementellen Batches ist jetzt eng statt künstlich auf
    // die gesamte #content > div.image-list erweitert.
    // Relativer Selektor (kein "#content >"-Anker) macht das unabhängig davon, ob
    // pagetual Spans direkt einfügt oder in einem Wrapper-Container verpackt.
    const isSpanEmpty = (span) => {
        if (span.children.length === 0) return true;
        const links = span.querySelectorAll('a');
        for (let i = 0; i < links.length; i++) {
            const link = links[i];
            // Inline-Style zuerst (günstig), dann getComputedStyle für CSS-Klassen
            if (link.style.display === 'none') continue;
            const computed = getComputedStyle(link);
            if (computed.display !== 'none' && computed.visibility !== 'hidden') return false;
        }
        return true;
    };

    const hideEmptyThumbSpans = (ctx) => {
        const isDirectSpan = ctx.nodeType === 1 && ctx.matches?.('span.thumb');
        const spans = isDirectSpan ? [ctx] : (ctx.querySelectorAll?.('span.thumb') || []);
        spans.forEach(span => {
            if (isSpanEmpty(span)) removePostContainer(span);
        });
    };

    const removeThumbTitle = (ctx) => ctx.querySelectorAll?.('.thumb img[title]').forEach(img => img.removeAttribute('title'));

    // Globaler Cache aller bereits gesehenen Post-IDs über alle pagetual-Batches hinweg.
    // Vermeidet, dass jedes Element per getElementById gegen das GESAMTE Dokument
    // geprüft werden muss - ein Set-Lookup ist günstiger und wächst linear mit,
    // statt bei jedem Batch erneut DOM-weit zu suchen.
    const removeDuplicateThumbnails = (() => {
        let seenIds = new Set();

        const fn = (ctx) => {
            const thumbs = ctx.matches?.('span.thumb')
            ? [ctx]
            : Array.from(ctx.querySelectorAll?.('span.thumb') || []);

            if (thumbs.length === 0) return ctx;

            const toRemove = [];

            thumbs.forEach(el => {
                const id = el.id?.slice(1);
                if (!id) return;

                if (seenIds.has(id)) {
                    toRemove.push(el);
                } else {
                    seenIds.add(id);
                }
            });

            toRemove.forEach(el => removePostContainer(el));
            return ctx;
        };

        // Beim Seitenwechsel (neue Post-Liste) muss der Cache geleert werden,
        // sonst hält removeDuplicateThumbnails fälschlich Posts der vorherigen
        // Seite für Duplikate.
        fn.reset = () => { seenIds = new Set(); };
        return fn;
    })();

    const updateFavicon = () => {
        try {
            const ICON_MAP = [
                { match: 'post', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAAAGVQALYondf////+67aQPAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC' },
                { match: 'user', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAABVAHmNAMrNnf////9vNKohAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC' },
                { match: 'profile-name', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAATExMgICBISEj///+FO3OXAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC' },
                { match: 'profile-id', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAATExMgICBISEj///+FO3OXAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC' },
                { match: 'favorites', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAABOAACBEBD/UVH///9FPR7/AAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC' },
            ];
            const route = getRoute();
            const iconEntry = route.isPostView
            ? ICON_MAP.find(entry => entry.match === 'post')
            : route.isUserSearch
            ? ICON_MAP.find(entry => entry.match === 'user')
            : route.isOptionsPage
            ? undefined
            : route.page === 'account' && route.section === 'profile'
            ? ICON_MAP.find(entry => entry.match === (route.url.searchParams.has('uname') ? 'profile-name' : 'profile-id'))
            : route.isFavoritesView
            ? ICON_MAP.find(entry => entry.match === 'favorites')
            : undefined;
            const newIcon = iconEntry?.icon;
            if (newIcon) {
                let link = document.querySelector('link[rel="shortcut icon"]') || document.querySelector('link[rel="icon"]');
                if (!link) { link = document.createElement('link'); link.setAttribute('rel', 'shortcut icon'); document.head.appendChild(link); }
                link.setAttribute('href', newIcon);
            }
        } catch (e) {}
    };

    const updatePageIndicator = (() => {
        let indicator = null;
        let totalPages = null;
        const getCurrentPage = () => {
            const { url } = getRoute();
            const pid = parseInt(url.searchParams.get('pid'), 10);
            if (!isNaN(pid)) return Math.floor(pid / getPerPage()) + 1;
            const paginator = document.querySelector('#paginator');
            if (paginator) {
                const currentPageElem = paginator.querySelector('b');
                if (currentPageElem) return parseInt(currentPageElem.textContent, 10) || 1;
            }
            return 1;
        };

        const getTotalPagesFromPaginator = () => {
            const paginator = document.querySelector('#paginator');
            if (!paginator) return null;
            const perPage = getPerPage();
            const lastLink = paginator.querySelector('a[href*="pid"]:last-of-type');
            if (lastLink) {
                const url = new URL(lastLink.href, location.href);
                const maxPid = parseInt(url.searchParams.get('pid'), 10) || 0;
                return Math.floor(maxPid / perPage) + 1;
            }
            const pageLinks = paginator.querySelectorAll('a[href*="pid"]');
            if (pageLinks.length > 0) {
                const pages = new Set();
                pageLinks.forEach(link => {
                    const url = new URL(link.href, location.href);
                    const pid = parseInt(url.searchParams.get('pid'), 10);
                    if (!isNaN(pid)) pages.add(Math.floor(pid / perPage) + 1);
                });
                return Math.max(...pages, 1);
            }
            return null;
        };

        const updateDisplay = () => {
            if (!indicator) return;
            try {
                const currentPage = getCurrentPage();
                if (totalPages === null) totalPages = getTotalPagesFromPaginator();
                let text = `Page ${currentPage}`;
                if (totalPages !== null && totalPages > 0) text += ` / ${totalPages}`;
                indicator.textContent = text;
                indicator.style.display = 'block';
            } catch (e) {
                console.debug('[PageIndicator] Fehler:', e);
            }
        };

        const fn = () => {
            try {
                const route = getRoute();
                if (route.isPostView || route.isAllPostsList) {
                    if (indicator) indicator.style.display = 'none';
                    return;
                }
                if (!indicator) {
                    indicator = document.createElement('div');
                    indicator.id = 'page-indicator';
                    document.body.appendChild(indicator);
                }
                if (!getRoute().url.hash) totalPages = null;
                updateDisplay();
            } catch (e) {
                console.debug('[PageIndicator] Fehler:', e);
            }
        };

        return fn;
    })();

    // --- USER INTERFACE (MOUSE & UI PANELS) ---
    const setupFavoriteOnHover = () => {
        let hoveredElement = null;
        document.addEventListener('mouseenter', e => { hoveredElement = e.target; }, { passive: true, capture: true });
        document.addEventListener('mouseleave', e => { if (e.target === hoveredElement) hoveredElement = null; }, { capture: true });
        // Seitentasten dürfen nicht die Browser-Navigation (Zurück/Vorwärts)
        // auslösen. X1 (button 3) bleibt zusätzlich der Favorisieren-Auslöser.
        window.addEventListener('pointerdown', e => {
            if (e.button !== 3) return;

            const active = document.activeElement;
            if (active?.tagName === 'INPUT' || active?.tagName === 'TEXTAREA') return;
            const link = hoveredElement?.closest('a[href*="id="], a[id^="p"]');
            const postId = link ? (new URL(link.href, location.href).searchParams.get('id') || link.id.slice(1)) : getRoute().id;
            if (postId && typeof unsafeWindow.addFav === 'function') {
                unsafeWindow.addFav(postId);
            }
        }, true);
    };

    const setupCollapsibleHeader = () => {
        const header = document.querySelector('#header');
        if (!header || getRoute().isFavoritesView) return;
        let expandTimeout, collapseTimeout;
        let isFixed = safeStorageGet('r34_header_fixed') === 'true';
        let fixButton = header.querySelector('.header-fix-btn');
        if (!fixButton) {
            fixButton = document.createElement('button');
            fixButton.className = 'header-fix-btn';
            header.appendChild(fixButton);
        }
        const updateState = () => {
            header.style.height = isFixed ? 'auto' : CONSTANTS.HEADER_COLLAPSED_HEIGHT;
            fixButton.textContent = isFixed ? '❌ Unpin' : '📌 Pin';
        };
        const toggleFixed = () => { isFixed = !isFixed; safeStorageSet('r34_header_fixed', String(isFixed)); updateState(); };
        fixButton.addEventListener('click', toggleFixed);
        header.addEventListener('mouseenter', () => { if (!isFixed) { clearTimeout(collapseTimeout); expandTimeout = setTimeout(() => header.style.height = 'auto', CONSTANTS.HEADER_EXPAND_DELAY_MS); } });
        header.addEventListener('mouseleave', () => { if (!isFixed) { clearTimeout(expandTimeout); collapseTimeout = setTimeout(() => header.style.height = CONSTANTS.HEADER_COLLAPSED_HEIGHT, CONSTANTS.HEADER_COLLAPSE_DELAY_MS); } });
        document.addEventListener('keydown', e => { if (e.altKey && e.key.toLowerCase() === 'h' && !isTyping()) toggleFixed(); });
        updateState();
    };

    const dedupeContexts = (contexts) => {
        const unique = [];
        for (const ctx of contexts) {
            if (!ctx || typeof ctx.querySelectorAll !== 'function') continue;
            if (unique.some(existing => existing === ctx || existing.contains?.(ctx))) continue;
            for (let i = unique.length - 1; i >= 0; i--) {
                if (ctx.contains?.(unique[i])) unique.splice(i, 1);
            }
            unique.push(ctx);
        }
        return unique;
    };

    const setupControlPanel = () => {
        const storedPos = readJson('r34_button_pos', {});
        const savedPos = {
            top: Number.isFinite(Number(storedPos?.top)) ? Number(storedPos.top) : 10,
            left: Number.isFinite(Number(storedPos?.left)) ? Number(storedPos.left) : 162,
        };
        let isVisible = safeStorageGet('r34_button_visible') !== 'false';
        const toggleBtn = document.createElement('button');
        toggleBtn.textContent = '⚙️ r34 Panel';
        toggleBtn.className = 'r34-panel-btn';
        Object.assign(toggleBtn.style, { top: `${savedPos.top}px`, left: `${savedPos.left}px` });
        const panel = document.createElement('div');
        panel.className = 'r34-panel';

        const form = document.createElement('form');
        const groupedFeatures = {
            'Core': ['favoriteOnMouse', 'removeDuplicates', 'removeAnnoyances', 'fixPaginatorLinks', 'removePidParameter', 'restoreDeletedPost'],
            'Performance': ['nativeLazyLoading'],
            'Visual': ['collapsibleHeader', 'hideBlacklisted', 'hideEmptyThumbSpans', 'faviconChanger', 'pageIndicator', 'removeThumbTitles', 'cleanupFavoritesArtifacts']
        };
        const descriptions = {
            favoriteOnMouse: 'Favorisieren mit Seitentaste (X1)',
            removeDuplicates: 'Entfernt doppelte Thumbnails auf der Seite',
            removeAnnoyances: 'Entfernt Werbung und störende Elemente',
            fixPaginatorLinks: 'Repariert defekte Paginierungs-Links',
            removePidParameter: 'Entfernt unnötige PID-Parameter aus URLs',
            restoreDeletedPost: 'Stellt gelöschte Posts über die API wieder her',
            nativeLazyLoading: 'Aktiviert natives Lazy Loading für Bilder',
            collapsibleHeader: 'Header klappt automatisch ein/aus',
            hideBlacklisted: 'Versteckt geblacklistete Inhalte',
            hideEmptyThumbSpans: 'Entfernt leere Thumbnail-Container',
            faviconChanger: 'Ändert das Favicon je nach Seite',
            pageIndicator: 'Zeigt aktuelle Seitennummer an',
            removeThumbTitles: 'Entfernt Tooltips von Thumbnails',
            cleanupFavoritesArtifacts: 'Räumt Lücken/Reste auf Favoriten-Seiten auf'
        };

        Object.entries(groupedFeatures).forEach(([group, keys]) => {
            let sectionHtml = `<strong>${group}</strong>`;
            keys.forEach(key => {
                sectionHtml += `<label><input type="checkbox" name="${key}" ${CONFIG[key] ? 'checked' : ''}> ${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}`;
                if (descriptions[key]) sectionHtml += `<span class="tooltip-info" title="${descriptions[key]}"> ℹ️</span>`;
                sectionHtml += `</label>`;
            });
            form.insertAdjacentHTML('beforeend', sectionHtml);
        });

        form.insertAdjacentHTML('beforeend', `<div><button type="submit" class="save-btn">💾 Save & Reload</button><button type="button" class="cancel-btn">❌ Cancel</button><button type="button" class="reset-btn">🔁 Reset Defaults</button><button type="button" class="export-btn">📤 Export</button><button type="button" class="import-btn">📥 Import</button></div><div><button type="button" class="clear-key-btn">🔑 API-Key löschen</button></div>`);
        panel.appendChild(form);

        let isMinimized = false;
        const minimizeBtn = document.createElement('button');
        minimizeBtn.textContent = '−';
        minimizeBtn.className = 'minimize-btn';
        minimizeBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            isMinimized = !isMinimized;
            form.style.display = isMinimized ? 'none' : 'block';
            minimizeBtn.textContent = isMinimized ? '+' : '−';
            panel.style.height = isMinimized ? 'auto' : '';
        });
        panel.insertBefore(minimizeBtn, form);

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const newConfig = {};
            Object.keys(DEFAULT_CONFIG).forEach(key => newConfig[key] = formData.has(key));
            safeStorageSet('r34_feature_flags', JSON.stringify(newConfig));
            location.reload();
        });
        form.querySelector('.cancel-btn').addEventListener('click', () => panel.style.display = 'none');
        form.querySelector('.reset-btn').addEventListener('click', () => { safeStorageSet('r34_feature_flags', JSON.stringify(DEFAULT_CONFIG)); location.reload(); });
        form.querySelector('.export-btn').addEventListener('click', async () => {
            try {
                await navigator.clipboard.writeText(safeStorageGet('r34_feature_flags') || JSON.stringify(DEFAULT_CONFIG));
                alert('Config copied to clipboard.');
            } catch (e) { alert('Unable to copy config.'); }
        });
        form.querySelector('.import-btn').addEventListener('click', () => {
            try {
                const text = prompt('Paste config JSON here:');
                if (!text) return;
                JSON.parse(text);
                safeStorageSet('r34_feature_flags', text);
                alert('Imported. Reloading.');
                location.reload();
            } catch (e) { alert('Invalid JSON.'); }
        });
        form.querySelector('.clear-key-btn').addEventListener('click', async () => {
            if (!confirm('API-Key und User-ID wirklich löschen? Das "Restore Deleted Post"-Feature braucht danach neue Zugangsdaten.')) return;
            await GM.setValue(API_KEY_NAME, '');
            await GM.setValue(USER_ID_NAME, '');
            alert('API-Key gelöscht. Die Seite wird neu geladen.');
            location.reload();
        });

        let suppressNextPanelClick = false;
        toggleBtn.addEventListener('click', () => {
            if (suppressNextPanelClick) {
                suppressNextPanelClick = false;
                return;
            }
            const rect = toggleBtn.getBoundingClientRect();
            panel.style.left = `${rect.left}px`;
            panel.style.top = `${rect.bottom + window.scrollY + 5}px`;
            panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        });
        toggleBtn.addEventListener('mousedown', e => {
            if (e.button !== 0) return;
            e.preventDefault();
            const rect = toggleBtn.getBoundingClientRect();
            const shiftX = e.clientX - rect.left;
            const shiftY = e.clientY - rect.top;
            const startX = e.pageX;
            const startY = e.pageY;
            let hasMoved = false;
            const dragThreshold = 5;
            const moveAt = (pageX, pageY) => {
                toggleBtn.style.left = `${pageX - shiftX}px`;
                toggleBtn.style.top = `${pageY - shiftY}px`;
            };
            const onMouseMove = moveEvent => {
                if (!hasMoved && Math.hypot(moveEvent.pageX - startX, moveEvent.pageY - startY) < dragThreshold) return;
                hasMoved = true;
                suppressNextPanelClick = true;
                moveAt(moveEvent.pageX, moveEvent.pageY);
            };
            const onMouseUp = () => {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
                if (!hasMoved) {
                    suppressNextPanelClick = false;
                    return;
                }
                safeStorageSet('r34_button_pos', JSON.stringify({
                    top: parseInt(toggleBtn.style.top, 10) || 0,
                    left: parseInt(toggleBtn.style.left, 10) || 0,
                }));
                // Falls der Browser nach einem Drag keinen click feuert,
                // darf der Zustand keinen späteren echten Klick verschlucken.
                setTimeout(() => { suppressNextPanelClick = false; }, 250);
            };
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
        toggleBtn.ondragstart = () => false;

        document.addEventListener('keydown', e => {
            if (e.altKey && e.key.toLowerCase() === 'p' && !isTyping()) {
                e.preventDefault();
                const isNowVisible = document.body.contains(toggleBtn);
                if (isNowVisible) {
                    toggleBtn.remove();
                    panel.remove();
                    safeStorageSet('r34_button_visible', 'false');
                } else {
                    document.body.appendChild(toggleBtn);
                    document.body.appendChild(panel);
                    safeStorageSet('r34_button_visible', 'true');
                }
            }
        });

        if (isVisible) {
            document.body.appendChild(toggleBtn);
            document.body.appendChild(panel);
        }
    };

    // --- CLEANUP FUNKTION ---
    const cleanup = () => {
        observers.forEach(obs => {
            try { obs.disconnect(); } catch (e) { console.debug('Observer disconnect failed:', e); }
        });
        observers = [];
    };

    // --- MAIN INITIALIZATION & OBSERVER ---
    const init = async () => {
        performanceMonitor.start('totalInit');

        await handleOptionsPage();
        let canRestore = false;
        if (CONFIG.restoreDeletedPost) canRestore = await checkApiKey();
        if (CONFIG.favoriteOnMouse) setupFavoriteOnHover();
        if (CONFIG.collapsibleHeader) setupCollapsibleHeader();
        setupControlPanel();
        if (CONFIG.restoreDeletedPost && canRestore && getRoute().isPostView) setTimeout(restoreDeletedPost, 500);

        const runAll = (contexts = [document]) => {
            performanceMonitor.start('runAll');
            dedupeContexts(contexts).forEach(ctx => {
                if (CONFIG.hideBlacklisted) hideBlacklisted(ctx);
                if (CONFIG.removeDuplicates) removeDuplicateThumbnails(ctx);
                if (CONFIG.removeAnnoyances) removeAnnoyances(ctx);
                if (CONFIG.fixPaginatorLinks) fixPaginatorLinks(ctx);
                if (CONFIG.removePidParameter) removePidParameter(ctx);
                if (CONFIG.nativeLazyLoading) setNativeLazyLoading(ctx);
                if (CONFIG.hideEmptyThumbSpans) hideEmptyThumbSpans(ctx);
                if (CONFIG.removeThumbTitles) removeThumbTitle(ctx);
            });
            if (CONFIG.cleanupFavoritesArtifacts) cleanupFavoritesArtifacts();
            performanceMonitor.end('runAll');
        };

        runAll();
        if (CONFIG.pageIndicator) updatePageIndicator();
        if (CONFIG.faviconChanger) updateFavicon();

        const addedNodesBuffer = new Set();
        let routeTransitionPending = false;
        let routeTransitionHref = null;
        let routeTransitionStartedAt = 0;
        let lastRelevantMutationAt = 0;
        let routeTransitionBaseline = '';
        let routeTransitionBaselineNodes = null;
        let routeChangeTimer = null;

        const processAddedNodes = debounce(() => {
            // Bei einer SPA-Navigation wartet der vollständige Route-Scan auf
            // eine ruhige DOM-Phase. So werden alte und neue Thumbnails nicht
            // versehentlich gemeinsam in den Duplicate-Cache aufgenommen.
            if (routeTransitionPending || addedNodesBuffer.size === 0) return;
            performanceMonitor.start('processAddedNodes');
            runAll(Array.from(addedNodesBuffer));
            addedNodesBuffer.clear();
            performanceMonitor.end('processAddedNodes');
        }, CONSTANTS.DEBOUNCE_MUTATION_MS);

        const getRouteContentNodes = (href) => {
            const route = getRoute(href);
            if (route.isPostView) {
                return {
                    primary: document.querySelector('.status-notice'),
                    secondary: document.querySelector('#fit-to-screen'),
                    media: document.querySelector('#fit-to-screen')?.firstElementChild,
                };
            }
            if (route.isFavoritesView || (route.page === 'post' && route.section === 'list')) {
                const content = document.querySelector('#content');
                return {
                    primary: content,
                    secondary: content?.querySelector('div.image-list') || document.querySelector('div.image-list'),
                    media: null,
                };
            }
            return { primary: null, secondary: null, media: null };
        };

        const getRouteContentSignature = (href) => {
            const route = getRoute(href);
            if (route.isPostView) {
                const notice = document.querySelector('.status-notice');
                const fitToScreen = document.querySelector('#fit-to-screen');
                const media = fitToScreen?.firstElementChild;
                return [
                    'post',
                    notice?.textContent?.slice(0, 200) || '',
                    fitToScreen?.childElementCount || 0,
                    media?.tagName || '',
                    media?.getAttribute?.('src') || '',
                ].join('|');
            }

            if (route.isFavoritesView || (route.page === 'post' && route.section === 'list')) {
                const content = document.querySelector('#content');
                const imageList = content?.querySelector('div.image-list') || document.querySelector('div.image-list');
                const thumbs = imageList ? Array.from(imageList.querySelectorAll('span.thumb')) : [];
                const thumbIds = thumbs.map(thumb => thumb.id).join(',');
                return [
                    'list',
                    content?.childElementCount || 0,
                    imageList?.childElementCount || 0,
                    thumbIds,
                ].join('|');
            }

            return `${route.page || ''}|${route.section || ''}|${route.url.search}`;
        };

        const isRouteContentReady = (href) => {
            const route = getRoute(href);
            if (!(route.isPostView || route.isFavoritesView || (route.page === 'post' && route.section === 'list'))) {
                return true;
            }

            if (getRouteContentSignature(href) !== routeTransitionBaseline) return true;

            const currentNodes = getRouteContentNodes(href);
            const baselineNodes = routeTransitionBaselineNodes;
            return Boolean(
                baselineNodes &&
                (currentNodes.primary !== baselineNodes.primary ||
                 currentNodes.secondary !== baselineNodes.secondary ||
                 currentNodes.media !== baselineNodes.media)
            );
        };

        const mutationTouchesRouteContent = (mutation) => {
            const contentSelector = '#content, div.image-list, .status-notice, #fit-to-screen';
            const target = mutation.target?.nodeType === 1 ? mutation.target : mutation.target?.parentElement;
            if (target?.closest?.(contentSelector)) return true;

            const changedNodes = [...mutation.addedNodes, ...mutation.removedNodes];
            return changedNodes.some(node =>
                                     node.nodeType === 1 &&
                                     (node.matches?.(contentSelector) || node.querySelector?.(contentSelector))
                                    );
        };

        const scheduleRouteScan = () => {
            clearTimeout(routeChangeTimer);
            routeChangeTimer = setTimeout(() => {
                if (!routeTransitionPending) return;

                const now = performance.now();
                const elapsed = now - routeTransitionStartedAt;
                const quietFor = now - lastRelevantMutationAt;
                const maxWait = CONSTANTS.ROUTE_TRANSITION_MAX_WAIT_MS;
                const contentReady = isRouteContentReady(routeTransitionHref);

                if ((elapsed < maxWait && quietFor < CONSTANTS.DEBOUNCE_URL_MS) ||
                    (elapsed < maxWait && !contentReady)) {
                    scheduleRouteScan();
                    return;
                }

                if (location.href !== routeTransitionHref) {
                    routeTransitionPending = false;
                    routeTransitionBaselineNodes = null;
                    addedNodesBuffer.clear();
                    return;
                }

                // Nach dem maximalen Wartefenster wird immer einmal der
                // aktuelle DOM verarbeitet. Die Fingerprint-Prüfung verzögert
                // den Scan nur während eines laufenden Content-Austauschs;
                // sie darf eine Route nicht dauerhaft unverarbeitet lassen.
                routeTransitionPending = false;
                addedNodesBuffer.clear();
                if (CONFIG.removeDuplicates && typeof removeDuplicateThumbnails.reset === 'function') {
                    removeDuplicateThumbnails.reset();
                }
                runAll();
                routeTransitionBaselineNodes = null;
                if (CONFIG.pageIndicator) updatePageIndicator();
                if (CONFIG.restoreDeletedPost && canRestore && getRoute(routeTransitionHref).isPostView) {
                    restoreDeletedPost();
                }
            }, CONSTANTS.DEBOUNCE_URL_MS);
        };

        const observer = new MutationObserver((mutations) => {
            let needsUpdate = false;
            for (const m of mutations) {
                if (routeTransitionPending && mutationTouchesRouteContent(m)) {
                    lastRelevantMutationAt = performance.now();
                    scheduleRouteScan();
                }

                for (const n of m.addedNodes) {
                    if (n.nodeType === 1) {
                        if (n.id === 'content') {
                            addedNodesBuffer.clear();
                            addedNodesBuffer.add(n);
                            needsUpdate = true;
                            break;
                        }
                        const hasThumb = n.matches?.('.thumb') ||
                              n.classList?.contains('image-list') ||
                              (n.querySelector && n.querySelector('.thumb'));
                        // Auf Favoriten-Seiten kann der letzte pagetual-Batch NUR aus
                        // <br>-Elementen und/oder dem Show/Hide-Div bestehen, ohne
                        // jegliches .thumb-Element. Ohne diesen Zusatz-Check würde
                        // hasThumb hier false bleiben und runAll() (also auch
                        // cleanupFavoritesArtifacts) nie für diesen Batch laufen -
                        // die <br> blieben dauerhaft als Lücke im DOM zurück.
                        const isFavoritesArtifact = CONFIG.cleanupFavoritesArtifacts &&
                              getRoute().isFavoritesView &&
                              (n.tagName === 'BR' || n.querySelector?.('a#pi') || n.matches?.('a#pi'));
                        if (hasThumb || isFavoritesArtifact) {
                            addedNodesBuffer.add(n);
                            needsUpdate = true;
                        }
                    }
                }
            }
            if (needsUpdate && !routeTransitionPending) processAddedNodes();
        });
        observers.push(observer);
        // Die globale Überwachung bleibt bewusst auf Strukturänderungen
        // beschränkt. Während einer Route-Transition prüft scheduleRouteScan()
        // den DOM-Fingerprint ohnehin wiederholt; dadurch werden auch In-place-
        // Änderungen erkannt, ohne dauerhaft jedes style/class/src-Attribut und
        // jede Textänderung im gesamten Body zu beobachten.
        observer.observe(document.body, { childList: true, subtree: true });

        let lastHref = location.href;
        const handleUrlChangeImmediate = () => {
            const newUrl = new URL(location.href);
            const oldUrl = new URL(lastHref);
            if (newUrl.href === oldUrl.href) return;

            // Query-Änderungen sind bei Rule34 häufig echte Seitenwechsel,
            // obwohl pathname (/index.php) gleich bleibt.
            const isPageChange =
                  newUrl.pathname !== oldUrl.pathname ||
                  newUrl.search !== oldUrl.search;

            lastHref = newUrl.href;
            performanceMonitor.start('urlChange');

            if (CONFIG.removeDuplicates && typeof removeDuplicateThumbnails.reset === 'function') {
                removeDuplicateThumbnails.reset();
            }
            if (isPageChange) {
                if (CONFIG.faviconChanger) updateFavicon();
                if (CONFIG.pageIndicator) updatePageIndicator();

                // Rule34 aktualisiert den DOM bei SPA-Navigation oft erst nach
                // pushState/popstate. Der vollständige Scan wartet deshalb auf
                // eine kurze ruhige DOM-Phase, maximal jedoch wenige Debounce-
                // Intervalle. Relevante Mutationen verlängern diese Ruhephase.
                routeTransitionPending = true;
                routeTransitionHref = newUrl.href;
                routeTransitionStartedAt = performance.now();
                lastRelevantMutationAt = routeTransitionStartedAt;
                routeTransitionBaseline = getRouteContentSignature(routeTransitionHref);
                routeTransitionBaselineNodes = getRouteContentNodes(routeTransitionHref);
                addedNodesBuffer.clear();
                scheduleRouteScan();
            }

            performanceMonitor.end('urlChange');
        };

        const debouncedHeadObserver = debounce(handleUrlChangeImmediate, CONSTANTS.DEBOUNCE_URL_MS);
        const headObserver = new MutationObserver(debouncedHeadObserver);
        observers.push(headObserver);
        headObserver.observe(document.head || document.documentElement, { childList: true, subtree: true });

        window.addEventListener('popstate', handleUrlChangeImmediate);
        window.addEventListener('pushstate', handleUrlChangeImmediate);
        window.addEventListener('replacestate', handleUrlChangeImmediate);
        window.addEventListener('beforeunload', cleanup);

        const wrapHistoryMethod = (type) => {
            const orig = history[type];
            return function() {
                const rv = orig.apply(this, arguments);
                window.dispatchEvent(new Event(type.toLowerCase()));
                return rv;
            };
        };
        history.pushState = wrapHistoryMethod('pushState');
        history.replaceState = wrapHistoryMethod('replaceState');

        performanceMonitor.end('totalInit');
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
