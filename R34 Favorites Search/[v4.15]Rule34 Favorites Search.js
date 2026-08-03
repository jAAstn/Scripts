// ==UserScript==
// @name         Rule34 Favorites Search++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      4.15
// @description  Highlight Fav. Bilder & Mouse4 für Quick Favorisieren
// @match        https://rule34.xxx/index.php?page=post&s=list*
// @match        https://rule34.xxx/index.php?page=post&s=view&id=*
// @match        https://rule34.xxx/index.php?page=favorites&s=view&id=*
// @icon         https://i.imgur.com/CgJD0Mx.png
// @tag          Eigene Scripts
// @grant        unsafeWindow
// @noframes
// ==/UserScript==

(function () {
    'use strict';

    // ── State ─────────────────────────────────────────────────────────────────
    let allImages        = [];
    let loadedImages     = [];
    let images;
    let results          = [];
    let allImageIds      = new Set();
    let resultIds        = new Set();
    let fromBack         = false;
    let needScan         = false;
    let fullScan         = false;
    let actualFavCount;
    let prevFavCount;
    let appendLoadedSave = false;
    let prevUserId;
    let lastImageId;
    let textColor;
    let darkMode         = false;
    let userId;
    let useBlacklist     = false;   // dauerhaft aktiv
    let borderFavs       = true;

    let searchTerm       = '';
    let searchInput      = null;
    let queueSaveTimeout = null;
    let removalQueueCache = new Set();
    let additionalQueueCache = new Set();
    let scanInProgress = false;
    let scanIncomplete = false;
    let failedScanPages = new Set();
    let searchButton = null;
    const DB_NAME = 'R34FavDB';
    const STORE_NAME = 'favoritesStore';
    const CACHE_VERSION = 3;
    let indexedDbImagesPromise = null;

    // ── PageType ──────────────────────────────────────────────────────────────
    const PageType = {
        FAVORITE_VIEW: 'FAVORITE_VIEW',
        POST_LIST:     'POST_LIST',
        POST_VIEW:     'POST_VIEW',
        UNKNOWN:       'UNKNOWN',
    };
    function getPageType() {
        const url = window.location.href;
        if (url.includes('page=favorites&s=view&id=')) return PageType.FAVORITE_VIEW;
        if (url.includes('page=post&s=list'))          return PageType.POST_LIST;
        if (url.includes('page=post&s=view'))          return PageType.POST_VIEW;
        return PageType.UNKNOWN;
    }
    const pageType = getPageType();

    // ── Helpers ───────────────────────────────────────────────────────────────
    function getBgColor() {
        return window.getComputedStyle(document.querySelector('body')).backgroundColor;
    }

    function isDarkMode() {
        const links = document.querySelectorAll('link[rel="stylesheet"][type="text/css"][media="screen"]');
        for (let i = 0; i < links.length; i++) {
            if (links[i].getAttribute('href')?.includes('dark.css')) return true;
        }
        return false;
    }

    function getIdFromUrl() {
        const url   = window.location.href;
        const idx   = url.indexOf('id=');
        if (idx === -1) return null;
        const start = idx + 3;
        const end   = url.indexOf('&', start);
        return url.substring(start, end === -1 ? url.length : end);
    }

    function getPostIdFromLink(link) {
        if (!link) return null;
        try {
            return new URL(link, document.baseURI).searchParams.get('id');
        } catch (e) {
            return link.match(/[?&]id=([^&]+)/)?.[1] || null;
        }
    }

    function getImageId(image) {
        if (!image) return null;

        const link = typeof image.link === 'string'
        ? image.link
        : image.closest?.('a[href]')?.href;
        const linkedId = getPostIdFromLink(link);
        if (linkedId) return String(linkedId);

        // Cached entries already have their post ID as a plain data property.
        if (!image.closest && image.id !== undefined && image.id !== null) {
            const cachedId = String(image.id);
            if (/^\d+$/.test(cachedId)) return cachedId;
        }

        return getThumbImgId(image);
    }

    function getThumbImgId(img) {
        const link = img?.closest?.('a[href]');
        const postId = getPostIdFromLink(link?.href);
        if (postId) return String(postId);

        // Fallback für alte/ungewöhnliche Markup-Strukturen ohne Post-Link.
        // Nur eine rein numerische ID akzeptieren; Query-Strings wie `v=...`
        // dürfen nicht als Post-ID in den Cache gelangen.
        const legacyId = img?.src?.split('?')[1];
        return /^\d+$/.test(legacyId || '') ? legacyId : null;
    }

    function getStoredQueue(key) {
        const raw = localStorage.getItem(key)
        ?? (userId ? localStorage.getItem(`${key}:${userId}`) : null);
        const value = parseStoredJson(raw, []);
        return Array.isArray(value) ? value : [];
    }

    function parseStoredJson(value, fallback) {
        if (!value || value === 'undefined') return fallback;
        try {
            return JSON.parse(value);
        } catch (e) {
            return fallback;
        }
    }

    function parseFavoriteCount(value) {
        const digits = String(value ?? '').replace(/[^0-9]/g, '');
        if (!digits) return null;
        const count = Number(digits);
        return Number.isSafeInteger(count) && count >= 0 ? count : null;
    }

    function normalizeCacheImages(payload) {
        if (Array.isArray(payload)) return payload.filter(image => image && image.id);
        if (!payload || typeof payload !== 'object' || !Array.isArray(payload.images)) return [];
        const version = Number(payload.version);
        if (Number.isFinite(version) && version > CACHE_VERSION) return [];
        return payload.images.filter(image => image && image.id);
    }

    function getCookieValue(name) {
        const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
        return match ? match[2] : null;
    }


    // ── IndexedDB ──────────────────────────────────────────────────────────
    function loadSavedData() {
        const savedborderFavs = localStorage.getItem('borderFavs');
        borderFavs = parseStoredJson(savedborderFavs, true);

        const scopedFromBackKey = userId ? `fromBack:${userId}` : null;
        const savedFromBack = localStorage.getItem('fromBack')
        ?? (scopedFromBackKey ? localStorage.getItem(scopedFromBackKey) : null);
        fromBack = parseStoredJson(savedFromBack, false);
        localStorage.removeItem('fromBack');
        if (scopedFromBackKey) localStorage.removeItem(scopedFromBackKey);

        const savedPrevFavCount = localStorage.getItem('prevFavCount')
        ?? (userId ? localStorage.getItem(`prevFavCount:${userId}`) : null);
        prevFavCount = parseStoredJson(savedPrevFavCount, 0);

        prevUserId = loadSavedUserId();
    }
    function loadSavedUserId() {
        const saved = localStorage.getItem('userId')
        ?? (userId ? localStorage.getItem(`userId:${userId}`) : null);
        return parseStoredJson(saved, null);
    }

    // ── IndexedDB Wrapper ─────────────────────────────────────────────────────
    function openDB() {
        return new Promise((resolve, reject) => {
            const request = indexedDB.open(DB_NAME, 1);
            request.onupgradeneeded = (e) => {
                const db = e.target.result;
                if (!db.objectStoreNames.contains(STORE_NAME)) {
                    db.createObjectStore(STORE_NAME);
                }
            };
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }
    async function idbSet(key, val) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readwrite');
            const store = tx.objectStore(STORE_NAME);
            store.put(val, key);
            tx.oncomplete = () => resolve();
            tx.onerror = () => reject(tx.error || new Error('IndexedDB transaction failed'));
            tx.onabort = () => reject(tx.error || new Error('IndexedDB transaction aborted'));
        });
    }
    async function idbGet(key) {
        const db = await openDB();
        return new Promise((resolve, reject) => {
            const tx = db.transaction(STORE_NAME, 'readonly');
            const store = tx.objectStore(STORE_NAME);
            const request = store.get(key);
            request.onsuccess = () => resolve(request.result);
            request.onerror = () => reject(request.error);
        });
    }

    async function loadAllImagesFromIndexedDB(callback) {
        try {
            // Ein globaler Cache-Key wie in v3.0/v3.6. Der Cache wird nicht
            // nach userId aufgeteilt und bleibt dadurch mit den alten Versionen
            // kompatibel.
            if (!indexedDbImagesPromise) {
                indexedDbImagesPromise = (async () => {
                    let payload = await idbGet('allImagesPayload');
                    if (!payload && userId) {
                        // Einmalige Rückmigration des v3.6-Keys in den globalen
                        // Cache, damit der bestehende Scan weiterverwendet wird.
                        payload = await idbGet(`allImagesPayload:${userId}`);
                        if (payload) await idbSet('allImagesPayload', payload);
                    }
                    if (!payload) return [];

                    const normalizedImages = normalizeCacheImages(payload);
                    if (!normalizedImages.length && payload.images?.length) return [];

                    if (!Array.isArray(payload) && Number(payload.version) !== CACHE_VERSION) {
                        await idbSet('allImagesPayload', {
                            ...payload,
                            version: CACHE_VERSION,
                            images: normalizedImages
                        });
                    }
                    return normalizedImages;
                })();
            }

            callback(await indexedDbImagesPromise);
        } catch (e) {
            console.error("Fehler beim Laden (IDB):", e);
            callback([]);
        }
    }
    async function saveAllImagesToIndexedDB() {
        const data = allImages.map(img => {
            const id = getImageId(img);
            if (!id) return null;
            return {
                src:   img.getAttribute('src'),
                // title: img.getAttribute('title'),
                link:  `index.php?page=post&s=view&id=${id}`,
                id,
                score: img.score
            };
        }).filter(Boolean);

        if (appendLoadedSave) {
            data.push(...loadedImages.filter(img => img?.id).map(img => ({
                src:   img.src,
                // title: img.title,
                link:  img.link,
                id:    img.id,
                score: img.score
            })));
        }

        const payload = {
            version: CACHE_VERSION,
            userId: userId,
            updatedAt: Date.now(),
            images: data
        };

        try {
            await idbSet('allImagesPayload', payload);
        } catch (e) {
            console.error('Speichern in IndexedDB fehlgeschlagen:', e);
            throw e;
        }
    }

    // ── Queues (Optimized Cross-Tab Sync & Type-Safe) ────────────────────────
    function getRemovalQueue() {
        const stored = getStoredQueue('removalQueue');
        removalQueueCache.forEach(id => stored.push(id));
        return [...new Set(stored.map(String))]; // WICHTIG: Alles in Strings umwandeln
    }
    function clearRemovalQueue() {
        removalQueueCache.clear();
        localStorage.removeItem('removalQueue');
    }
    function addToRemovalQueue(id) {
        removalQueueCache.add(String(id)); // WICHTIG: Als String speichern
        saveQueuesDebounced();
    }

    function getAdditionalQueue() {
        const stored = getStoredQueue('additionalQueue');
        additionalQueueCache.forEach(id => stored.push(id));
        return [...new Set(stored.map(String))]; // WICHTIG: Alles in Strings umwandeln
    }
    function clearAdditionalQueue() {
        additionalQueueCache.clear();
        localStorage.removeItem('additionalQueue');
    }
    function addToAdditionalQueue(id) {
        additionalQueueCache.add(String(id)); // WICHTIG: Als String speichern
        saveQueuesDebounced();
    }
    function removeFromAdditionalQueue(id) {
        const strId = String(id);
        additionalQueueCache.delete(strId);
        let stored = getStoredQueue('additionalQueue');
        stored = stored.filter(x => String(x) !== strId);
        localStorage.setItem('additionalQueue', JSON.stringify(stored));
    }

    function saveQueuesDebounced() {
        if (queueSaveTimeout) clearTimeout(queueSaveTimeout);
        queueSaveTimeout = setTimeout(() => {
            if (removalQueueCache.size > 0) {
                const stored = new Set(getStoredQueue('removalQueue').map(String));
                removalQueueCache.forEach(id => stored.add(String(id)));
                localStorage.setItem('removalQueue', JSON.stringify([...stored]));
                removalQueueCache.clear();
            }
            if (additionalQueueCache.size > 0) {
                const stored = new Set(getStoredQueue('additionalQueue').map(String));
                additionalQueueCache.forEach(id => stored.add(String(id)));
                localStorage.setItem('additionalQueue', JSON.stringify([...stored]));
                additionalQueueCache.clear();
            }
        }, 500);
    }

    // ── Network ───────────────────────────────────────────────────────────────
    async function getFavoritesCount(uid) {
        try {
            const resp = await fetch(`https://rule34.xxx/index.php?page=account&s=profile&id=${uid}`);
            if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
            const doc = new DOMParser().parseFromString(await resp.text(), 'text/html');
            const row = Array.from(doc.querySelectorAll('tr'))
            .find(r => r.querySelector('td strong')?.textContent.trim() === 'Favorites');
            if (!row) throw new Error('Favorites row not found');
            const countCell = row.querySelector('td:nth-child(2), td a');
            return parseFavoriteCount(countCell?.textContent);
        } catch (e) {
            console.error('Error fetching favorites count:', e);
            return null;
        }
    }

    const MAX_RETRIES       = 5;
    const BACKOFF_BASE_MS   = 2000;
    const MAX_BACKOFF_MS    = 30000;

    function getRetryDelay(retryCount) {
        const exponential = BACKOFF_BASE_MS * Math.pow(2, retryCount);
        const jitter = Math.floor(Math.random() * 750);
        return Math.min(exponential + jitter, MAX_BACKOFF_MS);
    }

    async function fetchFavoritesPage(page, retryCount = 0) {
        const url = `https://rule34.xxx/index.php?page=favorites&s=view&id=${userId}&pid=${page * 50}`;
        try {
            const response = await fetch(url);
            if (response.status === 429 || response.status === 503) {
                if (retryCount >= MAX_RETRIES) { console.error(`Page ${page}: max retries`); return null; }
                await new Promise(r => setTimeout(r, getRetryDelay(retryCount)));
                return fetchFavoritesPage(page, retryCount + 1);
            }
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
            if (!doc.querySelector('.thumb img[src]')) {
                throw new Error('Favorites page contains no thumbnails');
            }
            return doc;
        } catch (err) {
            if (retryCount < MAX_RETRIES) {
                await new Promise(r => setTimeout(r, getRetryDelay(retryCount)));
                return fetchFavoritesPage(page, retryCount + 1);
            }
            console.error(`Page ${page}: failed after ${MAX_RETRIES} retries.`, err);
            return null;
        }
    }

    // ── Extraction ────────────────────────────────────────────────────────────
    function extractImagesAndTags(doc, loadedImgs, pageNumber = null) {
        const postScores = new Map();

        if (loadedImgs) {
            images = loadedImgs;
        } else {
            doc.querySelectorAll('script').forEach(script => {
                if (!script.textContent.includes('score:')) return;
                const re = /posts\[(\d+)]\s*=\s*{[\s\S]*?score:\s*['"](\d+)['"]/g;
                let m;
                while ((m = re.exec(script.textContent)) !== null) postScores.set(m[1], m[2]);
            });
            images = doc.querySelectorAll('.thumb img[src]');
        }

        // Blacklist (dauerhaft aktiv)
        // const negativeTags = new Set();
        // if (useBlacklist) {
        //     const bl = getCookieValue('tag_blacklist');
        //     if (bl) {
        //         decodeURIComponent(bl)
        //             .split(/\s+/)
        //             .filter(Boolean)
        //             .forEach(t => negativeTags.add(t));
        //     }
        // }

        images.forEach(image => {
            if (!loadedImgs) {
                if (pageNumber !== null) image.__r34Page = pageNumber;
                const imgId = getImageId(image);
                if (!imgId) return;
                image.score  = postScores.get(imgId) || null;
                if (!allImageIds.has(imgId)) {
                    allImageIds.add(imgId);
                    allImages.push(image);
                }
            }

            const tags = image.title || '';

            // Blacklist-Filter
            // const tagSet = new Set(tags.trim().split(/\s+/).filter(Boolean));
            // for (const ntag of negativeTags) {
            //     if (tagSet.has(ntag)) return;
            // }

            const imageId = getImageId(image);
            if (!imageId) return;

            if (loadedImgs) {
                const post = {
                    link:  image.link || `index.php?page=post&s=view&id=${imageId}`,
                    src:   image.src,
                    id:    imageId,
                    score: image.score,
                    page:  pageNumber,
                    // title: image.title || '',
                    // tags: image.title || '',
                    video: (image.title || '').trim().split(/\s+/).includes('video')
                };
                if (!resultIds.has(post.id)) {
                    resultIds.add(post.id);
                    results.push(post);
                }
            } else {
                const post = {
                    link:  `index.php?page=post&s=view&id=${imageId}`,
                    src:   image.src,
                    id:    imageId,
                    score: image.score,
                    page:  pageNumber,
                    // title: tags,
                    // tags,
                    video: tags.trim().split(/\s+/).includes('video')
                };
                if (!resultIds.has(post.id)) {
                    resultIds.add(post.id);
                    results.push(post);
                }
            }
        });

        if (!loadedImgs && images.length) {
            lastImageId = getImageId(images[images.length - 1]);
        }
    }

    function sortScanResultsByPage() {
        const pageOf = value => Number.isFinite(value?.__r34Page) ? value.__r34Page : Number.MAX_SAFE_INTEGER;
        const resultPageOf = value => Number.isFinite(value?.page) ? value.page : Number.MAX_SAFE_INTEGER;
        allImages.sort((a, b) => pageOf(a) - pageOf(b));
        results.sort((a, b) => resultPageOf(a) - resultPageOf(b));
        if (allImages.length) lastImageId = getImageId(allImages[allImages.length - 1]);
    }

    // ── Scan Entry Points ─────────────────────────────────────────────────────
    function setScanInProgress(value) {
        scanInProgress = value;
        if (searchButton) {
            searchButton.disabled = value;
            searchButton.style.opacity = value ? '0.6' : '1';
            searchButton.style.cursor = value ? 'wait' : 'pointer';
        }
    }

    function resetScanStatus() {
        scanIncomplete = false;
        failedScanPages = new Set();
    }

    function markScanIncomplete(page, error) {
        scanIncomplete = true;
        failedScanPages.add(page);
        console.error(`Scan page ${page} incomplete:`, error || 'page could not be loaded');
    }

    async function scan() {
        if (scanInProgress) return;

        if (needScan && !Number.isFinite(actualFavCount)) {
            displayScanStatus('favorites count unavailable');
            return;
        }

        setScanInProgress(true);
        resetScanStatus();
        results = [];
        resultIds = new Set();

        try {
            if (needScan) {
                if (fullScan) {
                    allImages = [];
                    allImageIds = new Set();
                    appendLoadedSave = false;
                }
                if (fullScan) await searchAllPages();
                else await searchNewPages();
            } else {
                await loadAllPages();
            }
        } catch (e) {
            scanIncomplete = true;
            displayScanStatus('scan failed');
            console.error('Scan failed:', e);
        } finally {
            setScanInProgress(false);
        }
    }

    async function loadAllPages() {
        results = [];
        resultIds = new Set();
        extractImagesAndTags(false, loadedImages);
        await finishScanAndDisplay();
    }

    async function searchAllPages(startPage = 0) {
        if (startPage === 0) {
            allImages = [];
            allImageIds = new Set();
            results = [];
            resultIds = new Set();
            appendLoadedSave = false;
        }
        const totalPages    = Math.ceil((Number(actualFavCount) || 0) / 50);
        const FETCH_DELAY   = 1000;
        const POLL_DELAY    = 200;
        const MAX_IN_FLIGHT = 5;

        const inFlight  = new Set();
        let nextPage    = Math.max(0, startPage);
        let allFetched  = nextPage >= totalPages;
        let loadedCount = nextPage;
        const sleep = ms => new Promise(r => setTimeout(r, ms));

        async function fetchPage(page) {
            try {
                const doc = await fetchFavoritesPage(page);
                if (!doc) {
                    markScanIncomplete(page);
                    return;
                }
                extractImagesAndTags(doc, undefined, page);
                if (images && images.length > 0) loadedCount++;
                displayScanStatus(`scanning: ${loadedCount} / ${totalPages}  (full)`);
            } catch (err) {
                markScanIncomplete(page, err);
            } finally {
                inFlight.delete(page);
            }
        }

        while (!allFetched || inFlight.size > 0) {
            if (inFlight.size < MAX_IN_FLIGHT && nextPage < totalPages) {
                const pageToFetch = nextPage++;
                if (nextPage >= totalPages) allFetched = true;
                inFlight.add(pageToFetch);
                fetchPage(pageToFetch);
                await sleep(FETCH_DELAY);
                continue;
            }
            await sleep(POLL_DELAY);
        }

        sortScanResultsByPage();
        await finishScanAndDisplay();
    }

    async function searchNewPages() {
        allImages = [];
        results = [];
        allImageIds = new Set();
        resultIds = new Set();
        const totalPages    = Math.min(10, Math.ceil((Number(actualFavCount) || 0) / 50));
        const FETCH_DELAY   = 1000;
        const POLL_DELAY    = 200;
        const MAX_IN_FLIGHT = 5;

        const inFlight  = new Set();
        let nextPage    = 0;
        let allFetched  = totalPages === 0;
        let loadedCount = 0;
        const sleep = ms => new Promise(r => setTimeout(r, ms));

        async function fetchPage(page) {
            try {
                const doc = await fetchFavoritesPage(page);
                if (!doc) {
                    markScanIncomplete(page);
                    return;
                }
                extractImagesAndTags(doc, undefined, page);
                if (images && images.length > 0) loadedCount++;
                displayScanStatus(`scanning: ${loadedCount} / ${totalPages}`);
            } catch (err) {
                markScanIncomplete(page, err);
            } finally {
                inFlight.delete(page);
            }
        }

        while (!allFetched || inFlight.size > 0) {
            if (inFlight.size < MAX_IN_FLIGHT && nextPage < totalPages) {
                const pageToFetch = nextPage++;
                if (nextPage >= totalPages) allFetched = true;
                inFlight.add(pageToFetch);
                fetchPage(pageToFetch);
                await sleep(FETCH_DELAY);
                continue;
            }
            await sleep(POLL_DELAY);
        }

        sortScanResultsByPage();
        const lastResultId = lastImageId;
        const indexToDelete = loadedImages.findIndex(item => getPostIdFromLink(item.link) === lastResultId);
        if (indexToDelete !== -1) {
            loadedImages.splice(0, indexToDelete + 1);
            extractImagesAndTags(false, loadedImages);
            appendLoadedSave = true;
            await finishScanAndDisplay();
        } else if (totalPages <= 10) {
            // The first pass covered every page, but the cached tail was not
            // found. Rebuild from page 0 instead of displaying a partial list.
            resetScanStatus();
            await searchAllPages(0);
        } else {
            await searchAllPages(10);
        }
    }

    // ── Status ────────────────────────────────────────────────────────────────
    function displayScanStatus(text) {
        const el = document.getElementById('progress');
        if (el) el.textContent = text;
    }

    // ── Header-UI ─────────────────────────────────────────────────────────────
    // Identisch zum Original: Score+Random Buttons, Search-Button und #progress
    // werden per header.insertBefore(inputContainer, navbar.nextSibling) eingebaut.
    function createHeaderUI() {
        const header = document.getElementById('header');
        const navbar = document.getElementById('navbar');
        if (!header || !navbar) return;

        const inputContainer = document.createElement('div');
        inputContainer.style.marginTop    = '-50px';
        inputContainer.style.marginLeft   = '0px';
        inputContainer.style.marginBottom = '-5px';

        // Score + Random (createSortButtonsInline)
        const sortContainer = document.createElement('div');
        sortContainer.style.display     = 'inline-block';
        sortContainer.style.marginRight = '10px';
        sortContainer.style.marginLeft  = '37%';
        sortContainer.style.position    = 'sticky';

        [{ label: 'Score', value: 'score' }, { label: 'Random', value: 'random' }].forEach(sort => {
            const btn = document.createElement('button');
            btn.textContent           = sort.label;
            btn.style.marginLeft      = '5px';
            btn.style.padding         = '5px 10px';
            btn.style.backgroundColor = '#808080';
            btn.style.color           = '#fff';
            btn.style.border          = '1px solid rgb(204, 204, 204)';
            btn.style.borderRadius    = '3px';
            btn.style.cursor          = 'pointer';
            btn.style.fontSize        = '30px';

            btn.addEventListener('click', async () => {
                if (!results || results.length === 0) {
                    // Direkter Zugriff auf IndexedDB statt LZString/LocalStorage
                    const payload = await idbGet('allImagesPayload');

                    if (payload && payload.images) {
                        results = payload.images;
                        resultIds = new Set(results.map(result => result.id));
                    }

                    if (!results || results.length === 0) {
                        alert('Keine Ergebnisse. Bitte zuerst über Search-Button laden.');
                        return;
                    }
                }
                if (sort.value === 'score') {
                    results.sort((a, b) => (parseInt(b.score, 10) || 0) - (parseInt(a.score, 10) || 0));
                } else {
                    results.sort(() => 0.5 - Math.random());
                }
                renderResultsToGalleryChunked(getVisibleResults());
            });
            sortContainer.appendChild(btn);
        });

        // Actual search field for filtering the loaded favorites.
        // searchInput = document.createElement('input');
        // searchInput.type = 'search';
        // searchInput.placeholder = 'Search favorites...';
        // searchInput.setAttribute('aria-label', 'Search favorites');
        // searchInput.style.marginRight = '210px';
        // searchInput.style.padding = '5px 8px';
        // searchInput.style.fontSize = '20px';
        // searchInput.addEventListener('input', () => {
        //     searchTerm = searchInput.value.trim().toLowerCase();
        //     renderResultsToGalleryChunked(getVisibleResults());
        // });
        // inputContainer.appendChild(searchInput);

        // Search Button (createSearchButton)
        const searchBtn = document.createElement('button');
        searchBtn.textContent           = 'Search';
        searchBtn.style.color           = 'white';
        searchBtn.style.backgroundColor = '#e26c5e';
        searchBtn.style.marginRight     = '10px';
        searchBtn.style.padding         = '5px 10px';
        searchBtn.style.border          = '1px solid #ccc';
        searchBtn.style.borderRadius    = '3px';
        searchBtn.style.cursor          = 'pointer';
        searchBtn.style.fontSize        = '30px';
        searchBtn.style.marginLeft      = '-5px';
        searchBtn.style.position        = 'sticky';
        searchBtn.onmouseover = () => { searchBtn.style.backgroundColor = '#c45a4b'; };
        searchBtn.onmouseout  = () => { searchBtn.style.backgroundColor = '#e26c5e'; };
        searchButton          = searchBtn;
        searchBtn.onclick      = () => { scan(); };

        // #progress span
        const progress = document.createElement('span');
        progress.id               = 'progress';
        progress.style.marginLeft = '0px';
        progress.style.fontSize   = '25px';

        inputContainer.appendChild(sortContainer);
        inputContainer.appendChild(searchBtn);
        inputContainer.appendChild(progress);

        // In Header einfügen – identisch zum Original
        header.insertBefore(inputContainer, navbar.nextSibling);
    }

    // ── finishScanAndDisplay ──────────────────────────────────────────────────
    async function finishScanAndDisplay() {
        if (needScan && !scanIncomplete) {
            try {
                await saveAllImagesToIndexedDB();
                localStorage.setItem('prevFavCount', JSON.stringify(actualFavCount));
                localStorage.setItem('userId', JSON.stringify(userId));
                clearRemovalQueue();
                clearAdditionalQueue();
            } catch (e) {
                displayScanStatus('scan saved failed');
            }
        } else if (scanIncomplete) {
            displayScanStatus(`scan incomplete (${failedScanPages.size} page(s) failed)`);
        }
        renderResultsToGalleryChunked(results);
    }

    /* Legacy modal/pagination renderer retained only as inert historical code.
    if (false) {
        // Date/New
        const dateButton = document.createElement('button');
        dateButton.textContent           = 'New';
        dateButton.style.backgroundColor = defaultButtonColor;
        dateButton.style.color           = 'white';
        dateButton.style.border          = 'none';
        dateButton.style.padding         = '5px 10px 3px 10px';
        dateButton.style.cursor          = 'pointer';
        dateButton.style.borderRadius    = '3px';
        dateButton.style.fontSize        = '18px';
        dateButton.style.marginLeft      = '20px';
        dateButton.style.width           = '56px';
        dateButton.onmouseover = () => {
            dateButton.style.backgroundColor = isButtonSelected(dateButton) ? activeButtonColorHovered : defaultButtonColorHovered;
        };
        dateButton.onmouseout = () => {
            dateButton.style.backgroundColor = isButtonSelected(dateButton) ? activeButtonColor : defaultButtonColor;
        };
        let isNewOrder = true;
        dateButton.onclick = () => {
            if (isButtonSelected(scoreButton)) { hiddenVideoNumber = 0; updateImageCounter(); }
            if (isButtonSelected(dateButton)) {
                isNewOrder = !isNewOrder;
                dateButton.textContent = isNewOrder ? 'New' : 'Old';
            } else {
                selectButton(dateButton);
            }
            updateCurrentResults(isNewOrder ? results.slice() : results.slice().reverse());
        };

        selectButton(dateButton); // Standard: New

        // Layout aufbauen
        controlsContainer.appendChild(toggleRemoveLabelContainer);
        controlsContainer.appendChild(randomizeButton);
        controlsContainer.appendChild(dateButton);
        controlsContainer.appendChild(scoreButton);

        const paginationContainer = document.createElement('div');
        paginationContainer.style.display = 'flex';
        paginationContainer.style.alignItems = 'center';
        paginationContainer.style.flexWrap = 'wrap';
        paginationContainer.style.gap = '8px';
        paginationContainer.style.marginTop = '12px';

        const previousPageButton = document.createElement('button');
        previousPageButton.type = 'button';
        previousPageButton.textContent = '‹ Previous';
        const nextPageButton = document.createElement('button');
        nextPageButton.type = 'button';
        nextPageButton.textContent = 'Next ›';
        const pageLabel = document.createElement('span');
        pageLabel.style.fontFamily = 'Verdana, sans-serif';
        pageLabel.style.fontWeight = 'bold';
        pageLabel.style.color = textColor;

        [previousPageButton, nextPageButton].forEach(button => {
            button.style.backgroundColor = defaultButtonColor;
            button.style.color = 'white';
            button.style.border = 'none';
            button.style.borderRadius = '3px';
            button.style.padding = '6px 12px';
            button.style.cursor = 'pointer';
        });

        function updatePaginationControls() {
            const totalPages = Math.max(1, Math.ceil(currentResults.length / imagesPerPage));
            currentPage = Math.min(Math.max(currentPage, 1), totalPages);
            pageLabel.textContent = `Page ${currentPage} / ${totalPages}`;
            previousPageButton.disabled = currentPage <= 1;
            nextPageButton.disabled = currentPage >= totalPages;
            previousPageButton.style.opacity = previousPageButton.disabled ? '0.5' : '1';
            nextPageButton.style.opacity = nextPageButton.disabled ? '0.5' : '1';
        }

        previousPageButton.onclick = () => {
            if (currentPage <= 1) return;
            currentPage -= 1;
            showResults(currentResults);
        };
        nextPageButton.onclick = () => {
            const totalPages = Math.max(1, Math.ceil(currentResults.length / imagesPerPage));
            if (currentPage >= totalPages) return;
            currentPage += 1;
            showResults(currentResults);
        };
        paginationContainer.appendChild(previousPageButton);
        paginationContainer.appendChild(pageLabel);
        paginationContainer.appendChild(nextPageButton);

        function updateLayout() {
            const w = window.innerWidth || document.documentElement.clientWidth;
            randomizeButton.style.marginLeft = '0px';
            imageCount.style.position = 'relative';
            imageCount.style.marginLeft = '0px';
            imageCount.style.marginBottom = '0px';
            controlsContainer.style.flexDirection = 'row';
            controlsContainer.style.justifyContent = 'flex-start';
            controlsContainer.style.marginTop = '0px';

            if (w >= 900) {
                headerContainer.style.flexDirection = 'row';
                headerContainer.style.alignItems = 'center';
                controlsContainer.style.width = 'auto';
                imageCount.style.marginLeft = 'auto';
                imageCount.style.flex = '0 0 auto';
                headerContainer.appendChild(controlsContainer);
                headerContainer.appendChild(imageCount);
            } else {
                headerContainer.style.flexDirection = 'column';
                headerContainer.style.alignItems = 'flex-start';
                controlsContainer.style.marginTop = '10px';
                controlsContainer.style.width = '100%';
                headerContainer.appendChild(imageCount);
                headerContainer.appendChild(controlsContainer);
            }
        }
        updateLayout();
        if (activeModalResizeHandler) {
            window.removeEventListener('resize', activeModalResizeHandler);
        }
        activeModalResizeHandler = updateLayout;
        window.addEventListener('resize', updateLayout);

        resultContainer.appendChild(headerContainer);
        headerContainer.appendChild(paginationContainer);

        const spacer = document.createElement('div');
        spacer.style.width  = '100%';
        spacer.style.height = '20px';
        resultContainer.appendChild(spacer);
        resultContainer.appendChild(imagesContainer);

        document.body.appendChild(resultContainer);

        // ESC → zurück zur Fav-Seite (Original-Verhalten)
        if (!modalEscListenerBound) {
            document.addEventListener('keydown', handleModalEscape);
            modalEscListenerBound = true;
        }

        // ── appendResult ──────────────────────────────────────────────────────
        function appendResult(result) {
            if (!result) return;
            const resultItem = document.createElement('div');
            resultItem.className       = 'resultItem';
            resultItem.id              = `favorite-${result.id}`;
            resultItem.style.textAlign  = 'center';
            resultItem.style.width      = `${columnWidth}px`;
            resultItem.style.marginRight  = '10px';
            resultItem.style.marginBottom = '10px';
            resultItem.style.alignSelf  = 'flex-start';
            resultItem.style.position   = 'relative';
            resultItem.style.transition = 'height 0.15s';

            const removeLabel = document.createElement('a');
            removeLabel.href              = '#';
            removeLabel.className         = 'removeLabel';
            removeLabel.style.color       = darkMode ? textColor : '#009';
            removeLabel.style.fontWeight  = 'bold';
            removeLabel.style.textDecoration = 'none';
            removeLabel.style.fontFamily  = 'Verdana, sans-serif';
            removeLabel.style.fontSize    = '100%';
            removeLabel.style.display     = removeLabelsShown ? 'inline' : 'none';
            removeLabel.textContent       = 'Remove';

            resultItem.style.height = removeLabelsShown ? '275px' : '250px';

            removeLabel.onclick = event => {
                addToRemovalQueue(result.id);
                event.preventDefault();
                fetch(`index.php?page=favorites&s=delete&id=${result.id}`)
                    .then(resp => {
                    if (resp.ok) {
                        const el = document.getElementById(`favorite-${result.id}`);
                        if (el) {
                            const i1 = results.indexOf(result);
                            const i2 = currentResults.indexOf(result);
                            if (i1 > -1) results.splice(i1, 1);
                            if (i2 > -1) currentResults.splice(i2, 1);
                            resultIds.delete(result.id);
                            el.remove();
                            updateImageCounter();
                            showResults(currentResults);
                        }
                    }
                })
                    .catch(e => console.error('Error:', e));
            };

            const link = document.createElement('a');
            link.href = `index.php?page=post&s=view&id=${result.id}`;
            link.id = `p${result.id}`;
            link.target = '_blank';

            const img = document.createElement('img');
            img.src = result.src;
            img.title = '';
            img.border = '0';
            img.alt = '';
            img.style.maxWidth = '100%';
            img.style.maxHeight = '100%';
            img.style.marginBottom = '5px';
            if (result.video) img.style.border = '3px solid rgb(0, 0, 255)';

            link.appendChild(img);
            resultItem.appendChild(link);
            resultItem.appendChild(document.createElement('br'));
            resultItem.appendChild(removeLabel);
            imagesContainer.appendChild(resultItem);
        }

        // ── showResults / updateCurrentResults ────────────────────────────────
        function showResults(arr) {
            const totalPages = Math.max(1, Math.ceil(arr.length / imagesPerPage));
            currentPage = Math.min(Math.max(currentPage, 1), totalPages);
            imagesContainer.querySelectorAll('.resultItem').forEach(el => el.remove());
            cropCurrentPage(arr, currentPage, imagesPerPage).forEach(r => appendResult(r));
            updatePaginationControls();
            resultContainer.scrollTop = 0;
        }

        function updateCurrentResults(arr) {
            currentPage    = 1;
            currentResults = arr;
            showResults(arr);
        }

        // Initiales Rendering
        currentResults = results.slice();
        showResults(currentResults);
    }
    */

    function getVisibleResults() {
        if (!searchTerm) return results;
        return results.filter(result => {
            const haystack = [result.id, result.link, result.src/*, result.title, result.tags*/]
            .filter(Boolean).join(' ').toLowerCase();
            return haystack.includes(searchTerm);
        });
    }

    // ── renderResultsToGalleryChunked ─────────────────────────────────────────
    // Rendert Favoriten in die existierende rule34-Gallery (#content > div.image-list)
    function renderResultsToGalleryChunked(items = results, batchSize = 50) {
        const imageList = document.querySelector('#content > div.image-list');
        if (!imageList) return;

        imageList.innerHTML = '';
        let index       = 0;
        let isRendering = false;

        const sentinel = document.createElement('div');
        sentinel.id           = 'lazy-sentinel';
        sentinel.style.height = '1px';
        sentinel.style.margin = '30px auto';
        imageList.appendChild(sentinel);

        function renderChunk() {
            if (isRendering) return;
            isRendering = true;

            const fragment = document.createDocumentFragment();
            for (let i = 0; i < batchSize && index < items.length; i++, index++) {
                const post = items[index];

                const outerSpan = document.createElement('span');
                outerSpan.style.alignSelf        = 'flex-start';
                outerSpan.style.display          = 'grid';
                outerSpan.style.gridTemplateRows = 'auto 10px';

                const thumb = document.createElement('span');
                thumb.className = 'thumb';

                const a = document.createElement('a');
                a.href    = post.link;
                a.id      = `p${post.id}`;
                a.onclick = function () { document.location = post.link; return false; };

                const img = document.createElement('img');
                img.src            = post.src;
                img.alt            = 'image_thumb';
                img.title          = `Score: ${post.score || 0}`;
                img.border         = '0';
                img.loading        = 'lazy';
                img.decoding       = 'async';
                img.referrerPolicy = 'no-referrer';

                a.appendChild(img);
                thumb.appendChild(a);

                const remove = document.createElement('a');
                remove.href    = '#';
                remove.onclick = function () {
                    document.location = `index.php?page=favorites&s=delete&id=${post.id}&return`;
                    return false;
                };
                const removeText = document.createElement('b');
                removeText.textContent = 'Remove';
                remove.appendChild(removeText);

                outerSpan.appendChild(thumb);
                outerSpan.appendChild(document.createElement('br'));
                outerSpan.appendChild(remove);
                fragment.appendChild(outerSpan);
            }

            imageList.insertBefore(fragment, sentinel);
            isRendering = false;

            if (index >= items.length) { observer.disconnect(); sentinel.remove(); }
        }

        const observer = new IntersectionObserver(entries => {
            if (entries[0].isIntersecting && !isRendering) renderChunk();
        });
        observer.observe(sentinel);
        renderChunk();
    }

    // ── Visibility / Tab-Wechsel ──────────────────────────────────────────────
    let favCountOnLastUpdate;

    async function fastCheckForScanIsNeeded() {
        const savedUserId = loadSavedUserId();
        if (!savedUserId) return false;        if (getIdFromUrl() != savedUserId) {
            return document.getElementById('progress')?.textContent !== 'new user';
        }
        return getFavoritesCount(userId).then(favCount => {
            if (!Number.isFinite(favCount)) return false;
            const haveNew = favCount !== favCountOnLastUpdate;
            if (haveNew && Number.isFinite(favCountOnLastUpdate)) {
                favCountOnLastUpdate = favCount;
                return true;
            }
            return false;
        });
    }

    function switchedToFavPage() {
        fastCheckForScanIsNeeded().then(result => { if (result) location.reload(); });
    }

    function visibilityChangeHandler() {
        if (document.visibilityState === 'visible') switchedToFavPage();
    }

    // ── init ──────────────────────────────────────────────────────────────────
    async function init() { // <-- async hinzugefügt
        createHeaderUI();

        document.addEventListener('click', function (e) {
            const target = e.target.closest('a');
            if (target?.getAttribute('onclick')?.includes('favorites&s=delete')) {
                const m = target.getAttribute('onclick').match(/id=(\d+)/);
                if (m) { removeFromAdditionalQueue(m[1]); addToRemovalQueue(m[1]); }
            }
        }, true);

        document.addEventListener('visibilitychange', visibilityChangeHandler);

        try {
            const favoritesCount = await getFavoritesCount(userId);
            if (!Number.isFinite(favoritesCount) || favoritesCount < 0) {
                actualFavCount = null;
                needScan = true;
                fullScan = true;
                displayScanStatus('favorites count unavailable');
                return;
            }
            actualFavCount       = favoritesCount;
            favCountOnLastUpdate = favoritesCount;

            // Wir warten sauber mit einem Promise, bis loadAllImages fertig geladen und migriert hat
            const loadedImgs = await new Promise(resolve => loadAllImagesFromIndexedDB(resolve));

            const removalSet = new Set(getRemovalQueue());
            loadedImages = loadedImgs.filter(img => !removalSet.has(img.id));

            needScan = true;
            fullScan = true;

            if (prevUserId) {
                if (userId == prevUserId) {
                    if (prevFavCount > 0 && loadedImages.length > 0) {
                        fullScan = false;
                        const loadedFirstId = loadedImages[0].id;

                        async function getFirstIdCheck() {
                            const pid = new URLSearchParams(window.location.search).get('pid');
                            return (pid === '0' || pid === null)
                                ? document
                            : await fetchFavoritesPage(0);
                        }

                        const pageDoc = await getFirstIdCheck();
                        const firstThumb = pageDoc?.querySelector('.thumb img');
                        const actualFirstId = getPostIdFromLink(firstThumb?.parentElement?.href);
                        if (!actualFirstId) {
                            displayScanStatus('need scan');
                            return;
                        }
                        if ((loadedFirstId != actualFirstId && !fromBack) || (favoritesCount != prevFavCount)) {
                            displayScanStatus('scanned (new)');
                        } else {
                            needScan = false;
                            allImages = loadedImages;
                            allImageIds = new Set(loadedImages.map(img => img.id));
                            displayScanStatus('scanned');
                        }
                    } else {
                        displayScanStatus('need scan');
                    }
                } else {
                    displayScanStatus('new user');
                }
            } else {
                displayScanStatus('need scan');
            }
        } catch (e) {
            console.error("Fehler während der Initialisierung:", e);
        }
    }

    // ── exploreModule (Highlighting & Sandbox-Fix) ────────────────────────────
    // Performance-Optimiert für pagetual / Infinite-Scroll:
    // - Cached Sets statt wiederholtem localStorage/IndexedDB-Parsing
    // - MutationObserver markiert NUR neu von pagetual eingefügte Bilder
    // - Markierte Elemente werden per WeakSet getrackt, damit nichts doppelt verarbeitet wird
    const exploreModule = (() => {
        const BORDER_COLOR = '#ff0000';
        const BORDER_WIDTH = '2.5px';
        const STYLE_BOXSHADOW = `0 0 0 ${BORDER_WIDTH} ${BORDER_COLOR}`;

        // In-Memory-Caches – werden einmal befüllt und danach inkrementell gepflegt,
        // statt bei jedem Aufruf neu aus localStorage/IndexedDB zu lesen.
        let idSet         = null; // IDs aus IndexedDB (gespeicherte Favoriten)
        let additionalSet = null; // frisch hinzugefügte Favoriten (Queue)
        let removalSet    = null; // entfernte Favoriten (Queue)
        let cachesReady   = false;

        // Bereits verarbeitete <img>-Elemente, damit der MutationObserver und
        // handleUserReturn() niemals dasselbe Element zweimal anfassen.
        const processedImgs = new WeakSet();

        // markImage setzt IMMER den roten Rahmen, unabhängig vom processedImgs-Status.
        // Die Sperre in processImg() dient nur dazu, denselben <img>-Knoten nicht
        // wiederholt per MutationObserver/Vollscan neu zu BEWERTEN (teuer bei vielen
        // Bildern) - sie darf die gezielte Live-Markierung per addImageBorderById()
        // niemals blockieren, sonst bleibt ein nachträglich favorisierter Post in
        // einem anderen Tab dauerhaft unmarkiert.
        function markImage(img) {
            img.style.boxShadow = STYLE_BOXSHADOW;
            img.style.opacity   = '0.3';
            processedImgs.add(img);
        }

        function shouldHighlight(imgId) {
            return additionalSet.has(imgId) || (idSet.has(imgId) && !removalSet.has(imgId));
        }

        function processImg(img) {
            if (processedImgs.has(img)) return;
            const imgId = String(getThumbImgId(img));
            if (shouldHighlight(imgId)) markImage(img);
            else processedImgs.add(img); // auch "kein Treffer" merken, um Re-Checks zu vermeiden
        }

        // Verarbeitet einen ganzen Batch von Thumbnails (initial oder von pagetual nachgeladen)
        function processThumbBatch(root = document) {
            if (!cachesReady) return;
            root.querySelectorAll('div.image-list span.thumb img').forEach(processImg);
        }

        function onPostPage() {
            if (typeof unsafeWindow.addFav !== 'function') return;
            const orig = unsafeWindow.addFav;
            unsafeWindow.addFav = function (postId) {
                // Säubert die ID, sodass garantiert nur Zahlen (die Post-ID) in die Queue wandern
                const cleanId = String(postId).replace(/[^0-9]/g, '');
                if (cleanId) {
                    addToAdditionalQueue(cleanId);
                }
                orig.apply(this, arguments);
            };
        }

        function addImageBorderById(id) {
            const span = document.getElementById(`s${id}`);
            if (span) {
                const img = span.querySelector('img');
                if (img) markImage(img);
            }
        }

        // Live-Update bei Tab-Wechsel: additionalQueue ist normalerweise winzig
        // (wenige IDs), daher ist ein Re-Read aus localStorage hier vernachlässigbar
        // billig - im Gegensatz zum vollen Bilder-Rescan, den wir damit vermeiden.
        // Das holt auch Favoriten ab, die in einem ANDEREN Tab hinzugefügt wurden.
        function syncAdditionalSet() {
            additionalSet = new Set(getAdditionalQueue());
        }

        // Statt die GESAMTE (potenziell riesige) Liste erneut zu durchsuchen,
        // greifen wir gezielt per ID auf die betroffenen Posts zu (genau wie
        // addImageBorderById es beim Klick selbst tut).
        // Das bleibt O(Anzahl neuer Favoriten) statt O(Anzahl aller geladenen Bilder).
        function handleUserReturn() {
            if (!cachesReady) return;
            syncAdditionalSet();
            additionalSet.forEach(id => addImageBorderById(id));
        }

        // Beobachtet den Image-List-Container und markiert neu eingefügte Bilder
        // (von pagetual / Infinite-Scroll) sofort, statt auf den nächsten Vollscan zu warten.
        function observeNewThumbs() {
            const container = document.querySelector('#content > div.image-list') || document.body;
            const mo = new MutationObserver(mutations => {
                if (!cachesReady) return;
                for (const mutation of mutations) {
                    mutation.addedNodes.forEach(node => {
                        if (node.nodeType !== 1) return; // nur Elemente
                        if (node.matches?.('span.thumb img')) {
                            processImg(node);
                        } else {
                            node.querySelectorAll?.('span.thumb img').forEach(processImg);
                        }
                    });
                }
            });
            mo.observe(container, { childList: true, subtree: true });
            return mo;
        }

        function highlightFavs() {
            if (typeof unsafeWindow.addFav !== 'function') return;

            const orig = unsafeWindow.addFav;
            unsafeWindow.addFav = function (postId) {
                const cleanId = String(postId).replace(/[^0-9]/g, '');
                if (cleanId) {
                    addToAdditionalQueue(cleanId);
                    additionalSet?.add(cleanId); // Cache sofort mitpflegen, kein Re-Read nötig
                }
                orig.apply(this, arguments);
                if (borderFavs && cleanId) addImageBorderById(cleanId);
            };

            const saved = localStorage.getItem('borderFavs');
            borderFavs = parseStoredJson(saved, true) === true;

            if (!borderFavs) return;

            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'visible') handleUserReturn();
            });

            // Caches einmalig befüllen, danach läuft alles inkrementell über den Observer
            loadAllImagesFromIndexedDB(loadedImgs => {
                idSet         = new Set(loadedImgs.map(img => String(img.id)));
                additionalSet = new Set(getAdditionalQueue());
                removalSet    = new Set(getRemovalQueue());
                cachesReady   = true;

                // Beobachter zuerst starten, damit ab jetzt eingefügte pagetual-Batches
                // sofort erfasst werden, dann den bereits vorhandenen Bestand abarbeiten.
                observeNewThumbs();
                processThumbBatch();
            });
        }

        return { highlightFavs, onPostPage };
    })();

    // ── Entry Points ──────────────────────────────────────────────────────────
    if (pageType === PageType.FAVORITE_VIEW) {
        darkMode  = isDarkMode();
        textColor = darkMode ? 'white' : 'black';
        userId    = getIdFromUrl();
        loadSavedData();
        exploreModule.highlightFavs();
        init();
    } else if (pageType === PageType.POST_LIST) {
        exploreModule.highlightFavs();
    } else if (pageType === PageType.POST_VIEW) {
        exploreModule.highlightFavs();
    }

})();