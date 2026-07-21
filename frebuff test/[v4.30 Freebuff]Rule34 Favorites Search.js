// ==UserScript==
// @name         [v4.30 Freebuff]Rule34 Favorites Search
// @version      4.0
// @description  Adds a search/filter UI to the Favorites page, with dark-mode
// @author       Librake
// @match        https://rule34.xxx/index.php?page=post&s=list*
// @match        https://rule34.xxx/index.php?page=post&s=view&id=*
// @match        https://rule34.xxx/index.php?page=favorites&s=view&id=*
// @icon         https://i.imgur.com/CgJD0Mx.png
// @grant        unsafeWindow
// @license      MIT
// ==/UserScript==

(function () {
    'use strict';

    /* ─────────────────────────────────────────────────────────────────────────
       CONFIG & CONSTANTS
       ───────────────────────────────────────────────────────────────────────── */
    const CONFIG = Object.freeze({
        DB_NAME:           'R34FavDB',
        STORE_NAME:        'favoritesStore',
        CACHE_VERSION:     4,
        PAGE_SIZE:         50,
        THUMB_BATCH:       50,
        PID_OFFSET:        50,
        MAX_IN_FLIGHT:     5,
        FETCH_DELAY_MS:    1000,
        POLL_DELAY_MS:     200,
        MAX_RETRIES:       5,
        BACKOFF_BASE_MS:   2000,
        MAX_BACKOFF_MS:    30000,
        QUEUE_DEBOUNCE_MS: 500,
        NEW_SCAN_PAGES:    10,
        LAYOUT_BREAKPOINT_WIDE:  1250,
        LAYOUT_BREAKPOINT_NARROW:600,
    });

    const C = Object.freeze({
        BT_BG:     '#DBA19D',
        BT_BG_HOV: '#9E7471',
        BT_ACT:    '#e26c5e',
        BT_ACT_HOV:'#c45a4b',
        BORDER:    '#ff0000',
        BORDER_W:  '2.5px',
    });

    const PageType = Object.freeze({
        FAVORITE_VIEW: 'FAVORITE_VIEW',
        POST_LIST:     'POST_LIST',
        POST_VIEW:     'POST_VIEW',
        UNKNOWN:       'UNKNOWN',
    });

    /* ─────────────────────────────────────────────────────────────────────────
       UTILITIES
       ───────────────────────────────────────────────────────────────────────── */
    const Util = {
        pageType() {
            const u = location.href;
            if (u.includes('page=favorites&s=view&id=')) return PageType.FAVORITE_VIEW;
            if (u.includes('page=post&s=view&id='))     return PageType.POST_VIEW;
            if (u.includes('page=post&s=list'))          return PageType.POST_LIST;
            return PageType.UNKNOWN;
        },

        idFromUrl() {
            const m = location.href.match(/[?&]id=(\d+)/);
            return m ? m[1] : null;
        },

        /** Always returns a numeric string post-id (or null). */
        thumbImgId(img) {
            if (!img) return null;

            // 1) img.id = "i12345" oder "12345"
            if (img.id && /^i?\d+$/.test(img.id)) return img.id.replace(/^i/, '');

            // 2) img.src mit ?id= oder &id=
            const m = String(img.src || '').match(/[?&]id=(\d+)/);
            if (m) return m[1];

            // 3) wrapping <a id="p12345">  ← DAS fehlt bei rule34 thumbs!
            const a = img.closest?.('a[id^="p"]');
            if (a?.id && /^p\d+$/.test(a.id)) return a.id.slice(1);

            return null;
        },

        /** Strict numeric sanitizer – strips anything non-digit, returns "" if invalid. */
        sanitizeId(v) { return String(v == null ? '' : v).replace(/\D+/g, ''); },

        cookie(name) {
            const m = document.cookie.match(new RegExp('(?:^|; )' + name + '=([^;]*)'));
            return m ? decodeURIComponent(m[1]) : null;
        },

        bgColor() {
            return window.getComputedStyle(document.body).backgroundColor;
        },

        isDarkMode() {
            return [...document.querySelectorAll('link[rel="stylesheet"]')]
                .some(l => /dark\.css/i.test(l.getAttribute('href') || ''));
        },

        jsonGet(key, fallback = null) {
            let raw;
            try { raw = localStorage.getItem(key); } catch { return fallback; }
            if (raw == null || raw === 'undefined') return fallback;
            try { return JSON.parse(raw); } catch { return fallback; }
        },

        jsonSet(key, value) {
            try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
        },

        sleep(ms) { return new Promise(r => setTimeout(r, ms)); },

        debounce(fn, wait) {
            let h;
            return function (...a) {
                clearTimeout(h);
                h = setTimeout(() => fn.apply(this, a), wait);
            };
        },

        retryDelay(retry) {
            const exp = CONFIG.BACKOFF_BASE_MS * 2 ** retry;
            const jit = Math.floor(Math.random() * 750);
            return Math.min(exp + jit, CONFIG.MAX_BACKOFF_MS);
        },

        chunk(arr, page, perPage) {
            if (!Array.isArray(arr)) return [];
            const start = (page - 1) * perPage;
            return arr.slice(start, start + perPage);
        },

        el(tag, props = {}, children = []) {
            const e = document.createElement(tag);
            for (const [k, v] of Object.entries(props)) {
                if (k === 'style' && typeof v === 'object') Object.assign(e.style, v);
                else if (k === 'class') e.className = v;
                else if (k === 'dataset') Object.assign(e.dataset, v);
                else if (k.startsWith('on') && typeof v === 'function') {
                    e.addEventListener(k.slice(2).toLowerCase(), v);
                } else if (v !== false && v != null) e.setAttribute(k, v);
            }
            for (const c of [].concat(children)) {
                if (c == null) continue;
                e.appendChild(typeof c === 'string' ? document.createTextNode(c) : c);
            }
            return e;
        },
    };

    /* ─────────────────────────────────────────────────────────────────────────
       INDEXEDDB WRAPPER (reuses one connection)
       ───────────────────────────────────────────────────────────────────────── */
    const IDB = (() => {
        let openPromise = null;

        function getDB() {
            if (openPromise) return openPromise;
            openPromise = new Promise((resolve, reject) => {
                const req = indexedDB.open(CONFIG.DB_NAME, 1);
                req.onupgradeneeded = (e) => {
                    const db = e.target.result;
                    if (!db.objectStoreNames.contains(CONFIG.STORE_NAME)) {
                        db.createObjectStore(CONFIG.STORE_NAME);
                    }
                };
                req.onsuccess = () => resolve(req.result);
                req.onerror   = () => reject(req.error);
            });
            return openPromise;
        }

        return {
            get(key) {
                return getDB().then(db => new Promise((resolve, reject) => {
                    const tx  = db.transaction(CONFIG.STORE_NAME, 'readonly');
                    const req = tx.objectStore(CONFIG.STORE_NAME).get(key);
                    req.onsuccess = () => resolve(req.result);
                    req.onerror   = () => reject(req.error);
                })).catch(e => { console.error('IDB.get failed:', e); return null; });
            },
            set(key, value) {
                return getDB().then(db => new Promise((resolve, reject) => {
                    const tx  = db.transaction(CONFIG.STORE_NAME, 'readwrite');
                    const req = tx.objectStore(CONFIG.STORE_NAME).put(value, key);
                    req.onsuccess = () => resolve();
                    req.onerror   = () => reject(req.error);
                })).catch(e => { console.error('IDB.set failed:', e); });
            },

            async has(key) {
                const v = await IDB.get(key);
                return v != null;
            },
        };
    })();

    /* ─────────────────────────────────────────────────────────────────────────
       QUEUES  (cross-tab safe, debounced persistence)
       ───────────────────────────────────────────────────────────────────────── */
    function createQueue(name, storageKey) {
        const cache = new Set();
        const persist = Util.debounce(() => {
            if (cache.size === 0) return;
            let stored;
            try { stored = new Set(JSON.parse(localStorage.getItem(storageKey) || '[]')); }
            catch { stored = new Set(); }
            cache.forEach(id => stored.add(id));
            try { localStorage.setItem(storageKey, JSON.stringify([...stored])); } catch {}
            cache.clear();
        }, CONFIG.QUEUE_DEBOUNCE_MS);

        return {
            storageKey,
            add(id)        { const s = Util.sanitizeId(id); if (!s) return; cache.add(s); persist(); },
            remove(id)     { const s = Util.sanitizeId(id); cache.delete(s);
                            let s2; try { s2 = JSON.parse(localStorage.getItem(storageKey) || '[]'); } catch { s2 = []; }
                            localStorage.setItem(storageKey, JSON.stringify(s2.filter(x => String(x) !== s))); },
            get()          { const stored = Util.jsonGet(storageKey, []);
                            return [...new Set([...stored, ...cache].map(Util.sanitizeId).filter(Boolean))]; },
            clear()        { cache.clear(); try { localStorage.removeItem(storageKey); } catch {} },
            /** synchronously flush the cache into storage (for unload). */
            flushSync()    { persist.flush ? persist.flush() : null; },
        };
    }
    const Queues = {
        removal:    createQueue('removal',    'removalQueue'),
        additional: createQueue('additional', 'additionalQueue'),
    };

    // Safety-net: if the user closes the tab while changes are in the debounce
    // window, the cache is still lost. Best-effort sync via localStorage
    // (debounce not flushable, but cache ↦ storage can be done eagerly for the
    // current call as well). We approximate with a periodic flush.
    function flushAllCaches() {
        for (const q of Object.values(Queues)) q.flushSync();
    }
    window.addEventListener('pagehide', flushAllCaches);

    /* ─────────────────────────────────────────────────────────────────────────
       STATE
       ───────────────────────────────────────────────────────────────────────── */
    const State = {
        pageType: Util.pageType(),
        userId: null,
        prevUserId: null,
        prevFavCount: 0,
        actualFavCount: 0,

        allImages: [],            // scanned image objects (post-cache)
        allImageIds: new Set(),
        results: [],              // after-filter result objects
        resultIds: new Set(),
        cachedImages: [],         // last-known scan result loaded from IDB

        currentResults: [],
        currentPage: 1,
        imagesPerPage: CONFIG.PAGE_SIZE,

        flags: {
            needScan: false,
            fullScan: false,
            darkMode: false,
            borderFavs: true,
            useBlacklist: true,    // permanently on, as in v3
        },

        textColor: 'black',

        // counters
        hiddenVideoCount: 0,
    };

    /* ─────────────────────────────────────────────────────────────────────────
       NETWORK
       ───────────────────────────────────────────────────────────────────────── */
    async function getFavoritesCount(uid) {
        try {
            const r = await fetch(`https://rule34.xxx/index.php?page=account&s=profile&id=${uid}`);
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
            const row = [...doc.querySelectorAll('tr')]
            .find(tr => tr.querySelector('td strong')?.textContent.trim() === 'Favorites');
            const txt = row?.querySelector('td a')?.textContent.trim();
            return txt ? parseInt(txt, 10) : null;
        } catch (e) {
            console.error('getFavoritesCount failed:', e);
            return null;
        }
    }

    async function fetchFavoritesPage(page, retry = 0) {
        if (!State.userId) throw new Error('userId not set');
        const url = `https://rule34.xxx/index.php?page=favorites&s=view&id=${State.userId}&pid=${page * CONFIG.PID_OFFSET}`;
        try {
            const r = await fetch(url);
            if (r.status === 429 || r.status === 503) {
                if (retry >= CONFIG.MAX_RETRIES) return null;
                await Util.sleep(Util.retryDelay(retry));
                return fetchFavoritesPage(page, retry + 1);
            }
            if (!r.ok) throw new Error(`HTTP ${r.status}`);
            return new DOMParser().parseFromString(await r.text(), 'text/html');
        } catch (e) {
            if (retry < CONFIG.MAX_RETRIES) {
                await Util.sleep(Util.retryDelay(retry));
                return fetchFavoritesPage(page, retry + 1);
            }
            console.error(`Page ${page}: failed after retries.`, e);
            return null;
        }
    }

    /* ─────────────────────────────────────────────────────────────────────────
       EXTRACTION
       ───────────────────────────────────────────────────────────────────────── */
    /** Parse the embedded `posts[N] = { ..., score: '…' }` map from R34 HTML. */
    function extractScoreMap(doc) {
        const map = new Map();
        const re  = /posts\[(\d+)]\s*=\s*\{[\s\S]*?score:\s*['"](\d+)['"]/g;
        for (const s of doc.querySelectorAll('script')) {
            if (!s.textContent.includes('score:')) continue;
            let m;
            while ((m = re.exec(s.textContent)) !== null) map.set(m[1], m[2]);
        }
        return map;
    }

    /** Build blacklist set from the `tag_blacklist` cookie. */
    function buildBlacklist() {
        if (!State.flags.useBlacklist) return new Set();
        const bl = Util.cookie('tag_blacklist');
        return new Set(bl ? decodeURIComponent(bl).split(/\s+/).filter(Boolean) : []);
    }

    /** Single source for converting a DOM thumb to our result object. */
    function thumbToResult(imgEl, id, src, score) {
        const tags = (imgEl.title || '').trim().split(/\s+/);
        return {
            id:    String(id),
            src,
            link:  `index.php?page=post&s=view&id=${id}`,
            score: score == null ? null : String(score),
            video: tags.includes('video'),
        };
    }

    function passesBlacklist(tagsSet, blacklist) {
        for (const t of blacklist) if (tagsSet.has(t)) return false;
        return true;
    }

    async function extractFromDoc(doc) {
        const scores    = extractScoreMap(doc);
        const blacklist = buildBlacklist();
        const thumbs    = doc.querySelectorAll('.thumb img[src]');

        const added = [];
        thumbs.forEach(img => {
            const id = Util.thumbImgId(img);
            if (!id) return;
            const tags = (img.title || '').trim().split(/\s+/).filter(Boolean);
            if (!passesBlacklist(new Set(tags), blacklist)) return;

            const score = scores.get(id) || null;
            const r     = thumbToResult(img, id, img.getAttribute('src'), score);

            if (!State.allImageIds.has(id)) {
                State.allImageIds.add(id);
                State.allImages.push(img);    // keep raw for later IDB save (compat w/ v3)
            }
            if (!State.resultIds.has(id)) {
                State.resultIds.add(id);
                State.results.push(r);
                added.push(r);
            }
        });

        if (thumbs.length) State.lastThumbId = Util.thumbImgId(thumbs[thumbs.length - 1]);
        return added.length;
    }

    async function extractFromCached(cached) {
        const blacklist = buildBlacklist();
        cached.forEach(img => {
            const id = Util.sanitizeId(img.id ?? img.link?.split('id=')[1]);
            if (!id) return;
            const tags = (img.title || '').trim().split(/\s+/).filter(Boolean);
            if (!passesBlacklist(new Set(tags), blacklist)) return;
            const r = {
                id:    id,
                src:   img.src,
                link:  img.link || `index.php?page=post&s=view&id=${id}`,
                score: img.score == null ? null : String(img.score),
                video: (img.title || '').split(/\s+/).includes('video'),
            };
            if (!State.resultIds.has(id)) {
                State.resultIds.add(id);
                State.results.push(r);
                State.allImageIds.add(id);
            }
        });
    }

    /* ─────────────────────────────────────────────────────────────────────────
       IDB PAYLOAD  (load / save all favourites)
       ───────────────────────────────────────────────────────────────────────── */
    async function loadCachedImages() {
        const payload = await IDB.get('allImagesPayload');
        if (!payload) return [];
        if (Array.isArray(payload)) return payload;            // legacy compat
        if (!payload.images || payload.version !== CONFIG.CACHE_VERSION) return []; // stale ⇒ ignore
        return payload.images;
    }

    async function saveAllImagesCache({ appendLoaded = false } = {}) {
        const data = [...State.allImages];
        if (appendLoaded && Array.isArray(State.cachedImages)) {
            data.push(...State.cachedImages);
        }
        const payload = {
            version:  CONFIG.CACHE_VERSION,
            userId:    State.userId,
            updatedAt: Date.now(),
            images:    data.map(img => ({
                src:   img.getAttribute ? img.getAttribute('src') : img.src,
                title: img.getAttribute ? img.getAttribute('title') : img.title,
                link:  `index.php?page=post&s=view&id=${Util.thumbImgId(img) || img.id}`,
                id:    Util.thumbImgId(img) || img.id,
                score: img.score,
            })),
        };
        await IDB.set('allImagesPayload', payload);
    }

    /* ─────────────────────────────────────────────────────────────────────────
       SCAN  (full / incremental)
       ───────────────────────────────────────────────────────────────────────── */
    async function runPagePool({ limit, onProgress, startPage = 0 }) {
        const inFlight = new Set();
        const failed   = [];
        let   loaded   = 0;
        let   nextPage = startPage;
        let   finished = false;

        async function fetchOne(page) {
            try {
                const doc = await fetchFavoritesPage(page);
                if (!doc) { failed.push(page); return; }

                const thumbCount = doc.querySelectorAll('.thumb img[src]').length;
                const added      = await extractFromDoc(doc);

                if (thumbCount > 0) loaded++;          // ← wie v3: gezählt wird "Page hatte thumbs"
                onProgress?.(loaded, limit);

                if (thumbCount > 0) {
                    console.debug(`[R34] page ${page}: ${thumbCount} thumbs, +${added} new (${loaded}/${limit})`);
                }
            } catch (e) {
                console.error(`Page ${page} failed:`, e);
                failed.push(page);
            } finally {
                inFlight.delete(page);
            }
        }

        while (!finished || inFlight.size || failed.length) {
            while (inFlight.size < CONFIG.MAX_IN_FLIGHT) {
                let p = null;
                if (failed.length)      p = failed.shift();
                else if (nextPage < limit) {
                    p = nextPage++;
                    if (nextPage >= limit) finished = true;
                }
                if (p === null) break;
                inFlight.add(p);
                fetchOne(p);
                await Util.sleep(CONFIG.FETCH_DELAY_MS);
            }
            await Util.sleep(CONFIG.POLL_DELAY_MS);
        }
        return loaded;
    }

    async function scanAllPages() {
        State.allImages = [];
        State.allImageIds.clear();
        State.results = [];
        State.resultIds.clear();

        const total = Math.max(1, Math.ceil(State.actualFavCount / CONFIG.PAGE_SIZE));
        await runPagePool({
            limit: total,
            onProgress: (l, t) => setStatus(`scanning: ${l} / ${t}  (full)`),
        });
        await saveAllImagesCache({ appendLoaded: false });
        Queues.removal.clear();
        Queues.additional.clear();
        return total;
    }

    async function scanNewPages() {
        State.allImages = [];
        State.allImageIds.clear();
        State.results = [];
        State.resultIds.clear();

        const limit = Math.min(CONFIG.NEW_SCAN_PAGES, Math.ceil(State.actualFavCount / CONFIG.PAGE_SIZE));
        await runPagePool({
            limit,
            onProgress: (l, t) => setStatus(`scanning: ${l} / ${t}`),
        });

        const lastId = State.lastThumbId;
        if (!lastId) { await scanAllPages(); return; }

        const cut = State.cachedImages.findIndex(img => String(img.id) === String(lastId));
        if (cut === -1) {
            await scanAllPages();
        } else {
            State.cachedImages.splice(0, cut + 1);
            await extractFromCached(State.cachedImages);
            await saveAllImagesCache({ appendLoaded: true });
        }
    }

    function setStatus(text) {
        const el = document.getElementById('progress');
        if (el) el.textContent = text;
    }

    /* ─────────────────────────────────────────────────────────────────────────
       HEADER UI (Score / Random buttons + Search)
       ───────────────────────────────────────────────────────────────────────── */
    function injectGlobalStyles() {
        const css = `
        .r34fav-btn{cursor:pointer;border:1px solid #ccc;border-radius:3px;color:#fff;
            padding:5px 10px;font:30px sans-serif;background:#808080;}
        .r34fav-btn:hover{background:#555;}
        .r34fav-btn-search{background:${C.BT_ACT};margin-left:-5px;}
        .r34fav-btn-search:hover{background:${C.BT_ACT_HOV};}
        .r34fav-sort{margin-left:5px;}
        .r34fav-resultbox{position:fixed;inset:0;z-index:10000;overflow:auto;
            display:flex;flex-direction:column;padding:20px;box-sizing:border-box;}
        .r34fav-imgwrap{text-align:center;width:250px;margin:0 10px 10px 0;
            align-self:flex-start;position:relative;transition:height 0.15s;}
        .r34fav-imgwrap.tall{height:275px;}
        .r34fav-imgwrap>img{max-width:100%;max-height:100%;margin-bottom:5px;
            border:0;}
        .r34fav-imgwrap>img.video{border:3px solid rgb(0,0,255);}
        .r34fav-remove{font-weight:bold;font-family:Verdana,sans-serif;font-size:14px;
            text-decoration:none;}
        .r34fav-remove{display:none;}
        .r34fav-imgwrap.labels>.r34fav-remove{display:inline;}
        .r34fav-ctrlbtn{background:${C.BT_BG};color:#fff;border:none;border-radius:3px;
            padding:5px 10px 3px;cursor:pointer;font:18px Verdana,sans-serif;}
        .r34fav-ctrlbtn:hover{background:${C.BT_BG_HOV};}
        .r34fav-ctrlbtn.act{background:${C.BT_ACT};}
        .r34fav-ctrlbtn.act:hover{background:${C.BT_ACT_HOV};}
        `;
        const s = document.createElement('style');
        s.textContent = css;
        (document.head || document.documentElement).appendChild(s);
    }

    function buildHeaderUI() {
        const header = document.getElementById('header');
        const navbar = document.getElementById('navbar');
        if (!header || !navbar) return;

        const box = Util.el('div', { style: { marginTop:'-50px', marginLeft:'0px', marginBottom:'-5px' } });

        const sortBox = Util.el('div', {
            style: { display:'inline-block', marginLeft:'37%', marginRight:'10px', position:'sticky' },
        });
        [['Score','score'], ['Random','random']].forEach(([label, kind]) => {
            const b = Util.el('button', { class: 'r34fav-btn r34fav-sort', style: { marginLeft:'5px' } }, [label]);
            b.addEventListener('click', async () => {
                if (!State.results || State.results.length === 0) {
                    const cached = await loadCachedImages();
                    if (!cached.length) return alert('No results – click Search first.');
                    State.results = cached.map(c => ({
                        id: c.id, src: c.src, link: c.link, score: c.score, video: false,
                    }));
                    State.resultIds = new Set(State.results.map(r => r.id));
                }
                State.results.sort(kind === 'score'
                                   ? (a,b) => (parseInt(b.score,10)||0) - (parseInt(a.score,10)||0)
                                   : () => 0.5 - Math.random()
                                  );
                renderResultsToGallery();
            });
            sortBox.appendChild(b);
        });

        const searchBtn = Util.el('button', { class: 'r34fav-btn r34fav-btn-search', style: { marginRight:'10px' } }, ['Search']);
        searchBtn.addEventListener('click', () => startScan());

        const progress = Util.el('span', { id: 'progress', style: { fontSize:'25px' } }, ['']);

        box.append(sortBox, searchBtn, progress);
        header.insertBefore(box, navbar.nextSibling);
    }

    /* ─────────────────────────────────────────────────────────────────────────
       RESULTS MODAL
       ───────────────────────────────────────────────────────────────────────── */
    let activeResizeHandler = null;
    let modalKeyBound        = false;
    let _selectedButton      = null;

    function closeResultsModal() {
        const rc = document.getElementById('resultContainer');
        if (!rc) return;
        rc.remove();
        if (activeResizeHandler) {
            window.removeEventListener('resize', activeResizeHandler);
            activeResizeHandler = null;
        }
        if (modalKeyBound) {
            document.removeEventListener('keydown', onModalKey);
            modalKeyBound = false;
        }
    }

    function onModalKey(e) {
        if (e.key === 'Escape' && document.getElementById('resultContainer')) {
            closeResultsModal();
        }
    }

    function showResultsModal() {
        // Remove any existing instance.
        closeResultsModal();

        const stored = Util.jsonGet('imagesPerPage', 50);
        State.imagesPerPage = stored === 5 ? State.actualFavCount : parseInt(stored, 10) || 50;

        Util.jsonSet('prevFavCount', State.actualFavCount);
        Util.jsonSet('userId',       State.userId);

        const root = Util.el('div', {
            id: 'resultContainer',
            class: 'r34fav-resultbox',
            style: { background: Util.bgColor(), color: State.textColor },
        });

        const counter = Util.el('div', { style: {
            fontFamily:'Verdana,sans-serif', fontSize:'20px', fontWeight:'bold',
            color: State.textColor, textAlign:'left', marginBottom:'10px',
        }});
        const updateCounter = () => {
            counter.textContent = `Images: ${State.results.length - State.hiddenVideoCount}`;
        };

        const controls = Util.el('div', { style: {
            width:'100%', display:'flex', alignItems:'center', flexWrap:'wrap', gap:'20px'
        }});

        const removeToggleInput = Util.el('input', { type: 'checkbox', id: 'r34fav-toggleRemoveLabel' });
        const removeToggleLbl   = Util.el('label', { for: 'r34fav-toggleRemoveLabel', style: { color: State.textColor, font:'bold 16px Verdana,sans-serif' } }, ['Removing']);
        const removeToggleBox   = Util.el('div', { style: { display:'flex', alignItems:'center' } }, [removeToggleInput, removeToggleLbl]);
        removeToggleInput.addEventListener('change', () => {
            const on = removeToggleInput.checked;
            root.classList.toggle('labels', on);
        });

        function makeBtn(label) {
            const b = Util.el('button', { class:'r34fav-ctrlbtn' }, [label]);
            return b;
        }
        const randomBtn = makeBtn('Randomize');
        const scoreBtn  = makeBtn('Score');
        const newBtn    = makeBtn('New');
        const oldBtn    = makeBtn('Old');
        const videosBtn = makeBtn('Score no video');
        let mode = 'new'; // 'new' | 'old' | 'score' | 'scoreNoVid' | 'random'

        function setMode(m) {
            mode = m;
            for (const b of [randomBtn, scoreBtn, newBtn, oldBtn, videosBtn]) b.classList.remove('act');
            const map = { random: randomBtn, score: scoreBtn, scoreNoVid: videosBtn, new: newBtn, old: oldBtn };
            (map[m] || newBtn).classList.add('act');
            if (m === 'scoreNoVid') {
                const sorted = State.results.filter(r => !r.video)
                .sort((a,b) => (parseInt(b.score,10)||0) - (parseInt(a.score,10)||0));
                State.hiddenVideoCount = State.results.length - sorted.length;
                applyView(sorted);
            } else {
                State.hiddenVideoCount = 0;
                if (m === 'score')      applyView(State.results.slice().sort((a,b) => (parseInt(b.score,10)||0) - (parseInt(a.score,10)||0)));
                else if (m === 'random')applyView(State.results.slice().sort(() => 0.5 - Math.random()));
                else if (m === 'new')   applyView(State.results.slice());
                else if (m === 'old')   applyView(State.results.slice().reverse());
            }
            updateCounter();
        }
        newBtn.addEventListener('click', () => setMode('new'));
        oldBtn.addEventListener('click', () => setMode('old'));
        scoreBtn.addEventListener('click', () => setMode(mode === 'score' ? 'scoreNoVid' : 'score'));
        randomBtn.addEventListener('click', () => setMode('random'));

        controls.append(removeToggleBox, randomBtn, newBtn, oldBtn, scoreBtn, videosBtn);

        const imageList = Util.el('div', { style: {
            width:'100%', marginTop:'10px', display:'flex', flexWrap:'wrap',
            justifyContent:'flex-start', alignContent:'flex-start', alignItems:'flex-start',
        }});

        root.append(counter, controls, imageList);
        document.body.appendChild(root);

        // ESC closes (instead of full reload).
        document.addEventListener('keydown', onModalKey);
        modalKeyBound = true;

        // Build items.
        const PAGE = State.imagesPerPage;
        const updateView = (arr) => {
            State.currentResults = arr;
            State.currentPage    = 1;
            imageList.replaceChildren(...Util.chunk(arr, 1, PAGE).map(buildResultItem));
        };
        const applyView = updateView;

        function buildResultItem(r) {
            const wrap = Util.el('div', { class: 'r34fav-imgwrap', id: `favorite-${Util.sanitizeId(r.id)}` });
            const link = Util.el('a', {
                href: `index.php?page=post&s=view&id=${Util.sanitizeId(r.id)}`,
                id:   `p${Util.sanitizeId(r.id)}`,
                target: '_blank', rel: 'noopener noreferrer',
            });
            const img = Util.el('img', {
                src: r.src, alt: 'thumb', loading: 'lazy', decoding: 'async',
                referrerpolicy: 'no-referrer', title: '',
                class: r.video ? 'video' : '',
            });
            link.append(img);
            const remove = Util.el('a', {
                href:'#', class:'r34fav-remove',
                style: { color: State.flags.darkMode ? State.textColor : '#009' },
            }, ['Remove']);
            remove.addEventListener('click', async (e) => {
                e.preventDefault();
                Queues.removal.add(r.id);
                try {
                    const resp = await fetch(`index.php?page=favorites&s=delete&id=${Util.sanitizeId(r.id)}`);
                    if (resp.ok) {
                        wrap.remove();
                        ['results','currentResults'].forEach(k => {
                            const arr = State[k]; const i = arr.indexOf(r);
                            if (i > -1) arr.splice(i, 1);
                        });
                        State.resultIds.delete(r.id);
                        updateCounter();
                    }
                } catch (err) { console.error('Remove failed:', err); }
            });
            wrap.append(link, Util.el('br'), remove);
            return wrap;
        }

        setMode('new');
    }

    /* ─────────────────────────────────────────────────────────────────────────
       RESULTS INTO NATIVE GALLERY  (Score / Random buttons)
       ───────────────────────────────────────────────────────────────────────── */
    function renderResultsToGallery() {
        const imageList = document.querySelector('#content > div.image-list');
        if (!imageList) return;

        imageList.replaceChildren();
        const sentinel = Util.el('div', { id: 'r34fav-sentinel', style: { height:'1px', margin:'30px auto' }});
        imageList.appendChild(sentinel);

        let index = 0;
        const makeItem = (post) => {
            const span = Util.el('span', { style: { alignSelf:'flex-start', display:'grid', gridTemplateRows:'auto 10px' }});
            const thumb = Util.el('span', { class: 'thumb' });
            const a = Util.el('a', {
                href: post.link,
                id: `p${Util.sanitizeId(post.id)}`,
                rel: 'noopener noreferrer',
            });
            const img = Util.el('img', {
                src: post.src, alt: 'image_thumb',
                title: `Score: ${post.score || 0}`,
                border: '0',
                loading: 'lazy', decoding: 'async',
                referrerpolicy: 'no-referrer',
                class: post.video ? 'video' : '',
            });
            a.append(img);
            thumb.append(a);
            const rm = Util.el('a', { href: '#', class: 'r34fav-remove' });
            rm.append(Util.el('b', {}, ['Remove']));
            rm.addEventListener('click', (e) => {
                e.preventDefault();
                location.href = `index.php?page=favorites&s=delete&id=${Util.sanitizeId(post.id)}&return`;
            });
            span.append(thumb, Util.el('br'), rm);
            return span;
        };

        function renderBatch() {
            const frag = document.createDocumentFragment();
            const stop = Math.min(index + CONFIG.THUMB_BATCH, State.results.length);
            for (; index < stop; index++) frag.appendChild(makeItem(State.results[index]));
            imageList.insertBefore(frag, sentinel);
            if (index >= State.results.length) { observer.disconnect(); sentinel.remove(); }
        }
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) renderBatch();
        });
        observer.observe(sentinel);
        renderBatch();
    }

    /* ─────────────────────────────────────────────────────────────────────────
       SCAN DRIVER
       ───────────────────────────────────────────────────────────────────────── */
    async function startScan() {
        if (State.flags.fullScan) await scanAllPages();
        else                       await scanNewPages();
        showResultsModal();
    }

    /* ─────────────────────────────────────────────────────────────────────────
       EXPLORE MODULE  (border highlighting on regular pages)
       ───────────────────────────────────────────────────────────────────────── */
    const Explore = (() => {
        let idSet, additionalSet, removalSet, cachesReady = false;
        const processedImgs = new WeakSet();
        const SHADOW = `0 0 0 ${C.BORDER_W} ${C.BORDER}`;

        const markImage = (img) => { img.style.boxShadow = SHADOW; img.style.opacity = '0.3'; processedImgs.add(img); };
        const should = (id) => additionalSet.has(id) || (idSet.has(id) && !removalSet.has(id));
        const processImg = (img) => {
            if (processedImgs.has(img) || !img.src) return;
            const id = Util.sanitizeId(Util.thumbImgId(img) || img.id);
            if (!id) return;
            if (should(id)) markImage(img); else processedImgs.add(img);
        };
        const processBatch = (root = document) => {
            if (!cachesReady) return;
            root.querySelectorAll('div.image-list span.thumb img').forEach(processImg);
        };
        const addImageBorderById = (id) => {
            const s = document.getElementById(`s${Util.sanitizeId(id)}`);
            const img = s?.querySelector('img');
            if (img) markImage(img);
        };

        function wrapAddFav() {
            if (typeof unsafeWindow.addFav !== 'function') return;
            const orig = unsafeWindow.addFav;
            unsafeWindow.addFav = function (postId) {
                const clean = Util.sanitizeId(postId);
                if (clean) {
                    Queues.additional.add(clean);
                    additionalSet?.add(clean);
                    if (State.flags.borderFavs) addImageBorderById(clean);
                }
                return orig.apply(this, arguments);
            };
        }

        function observer() {
            const container = document.querySelector('#content > div.image-list') || document.body;
            const mo = new MutationObserver((muts) => {
                if (!cachesReady) return;
                for (const m of muts) {
                    for (const n of m.addedNodes) {
                        if (n.nodeType !== 1) continue;
                        if (n.matches?.('span.thumb img')) processImg(n);
                        else n.querySelectorAll?.('span.thumb img').forEach(processImg);
                    }
                }
            });
            mo.observe(container, { childList: true, subtree: true });
            return mo;
        }

        async function start() {
            wrapAddFav();
            document.addEventListener('visibilitychange', () => {
                if (document.visibilityState === 'visible' && cachesReady) {
                    additionalSet = new Set(Queues.additional.get());
                    additionalSet.forEach(addImageBorderById);
                }
            });
            const cached = await loadCachedImages();
            idSet         = new Set((cached || []).map(i => Util.sanitizeId(i.id)).filter(Boolean));
            additionalSet = new Set(Queues.additional.get());
            removalSet    = new Set(Queues.removal.get());
            cachesReady   = true;
            observer();
            processBatch();
        }

        return { start };
    })();

    /* ─────────────────────────────────────────────────────────────────────────
       FAVOURITE PAGE INIT
       ───────────────────────────────────────────────────────────────────────── */
    async function onFavoriteView() {
        State.userId    = Util.idFromUrl();
        State.prevUserId = Util.jsonGet('userId', null);
        State.prevFavCount = Util.jsonGet('prevFavCount', 0) || 0;

        State.flags.darkMode = Util.isDarkMode();
        State.textColor = State.flags.darkMode ? 'white' : 'black';
        State.flags.borderFavs = Util.jsonGet('borderFavs', true);

        injectGlobalStyles();
        buildHeaderUI();
        Explore.start();

        // Intercept native "Remove" handler.
        document.addEventListener('click', (e) => {
            const a = e.target.closest?.('a[onclick]');
            const oc = a?.getAttribute('onclick');
            if (oc && oc.includes('favorites&s=delete')) {
                const m = oc.match(/id=(\d+)/);
                if (m) {
                    Queues.additional.remove(m[1]);
                    Queues.removal.add(m[1]);
                }
            }
        }, true);

        try {
            const favCount = await getFavoritesCount(State.userId);
            if (favCount == null) {
                setStatus('need scan');
                State.flags = { ...State.flags, needScan: true, fullScan: true };
                return;
            }
            State.actualFavCount = favCount;

            State.cachedImages = await loadCachedImages();
            // Apply prior removal queue.
            const removed = new Set(Queues.removal.get());
            State.cachedImages = State.cachedImages.filter(c => !removed.has(String(c.id)));

            State.flags.needScan = true;
            State.flags.fullScan = true;

            if (State.prevUserId && String(State.prevUserId) === String(State.userId)) {
                if (State.prevFavCount > 0 && State.cachedImages.length > 0) {
                    State.flags.fullScan = false;
                    const firstId = String(State.cachedImages[0].id);

                    // Already on pid 0/1? Use the live DOM. Otherwise fetch page 0.
                    const pid = new URLSearchParams(location.search).get('pid');
                    let firstThumb;
                    if (pid === null || pid === '0' || pid === '1') {
                        firstThumb = document.querySelector('.thumb img');
                    } else {
                        const doc0 = await fetchFavoritesPage(0);
                        firstThumb = doc0?.querySelector('.thumb img');
                    }
                    const actualFirstId = firstThumb ? Util.sanitizeId(firstThumb.parentElement?.href?.split('id=')[1]) : null;
                    if (!actualFirstId) {
                        setStatus('need scan');
                    } else if (firstId !== actualFirstId || favCount !== State.prevFavCount) {
                        setStatus('scanned (new)');
                    } else {
                        State.flags.needScan = false;
                        State.allImages       = State.cachedImages.slice();
                        State.allImageIds     = new Set(State.allImages.map(i => i.id));
                        setStatus('scanned');
                    }
                } else {
                    setStatus('need scan');
                }
            } else {
                setStatus('new user');
            }
        } catch (e) {
            console.error('Init failed:', e);
        }
    }

    /* ─────────────────────────────────────────────────────────────────────────
       BOOTSTRAP
       ───────────────────────────────────────────────────────────────────────── */
    switch (State.pageType) {
        case PageType.FAVORITE_VIEW:
            onFavoriteView();
            break;
        case PageType.POST_LIST:
        case PageType.POST_VIEW:
            // Highlight favourites on regular pages.
            State.flags.darkMode = Util.isDarkMode();
            State.textColor      = State.flags.darkMode ? 'white' : 'black';
            State.flags.borderFavs = Util.jsonGet('borderFavs', true);
            Explore.start();
            break;
        default: /* no-op */ break;
    }
})();