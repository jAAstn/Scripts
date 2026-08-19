// src/infinite-scroll.js – Eigener Infinite-Scroll für Suchergebnis-Seiten (v5.31)
// Lädt die nächste &pid=-Seite per same-origin fetch + DOMParser und hängt die
// span.thumb-Elemente in div.image-list ein. Die bestehende runAll()-Batch-
// Verarbeitung (init.js) übernimmt danach automatisch Tag-Hider, Blacklist,
// Duplikat-Check, Favoriten-Marker, Lazy-Loading usw. – kein zweiter Scan nötig.
// Wird die Pagetual-Erweiterung erkannt, erscheint einmal ein Hinweis, sie zu
// deaktivieren (sonst laden beide parallel und es gibt doppelte Posts).
import { getRoute, getPerPage } from './core.js';
import { INFINITE_SCROLL_CSS } from './css.js';

const THROTTLE_MS = 200;       // Scroll-Throttle
const FETCH_DELAY_MS = 250;    // Debounce vor dem Fetch (nahe Seitenende)
const BOTTOM_THRESHOLD = 600;  // px vor dem Seitenende auslösen
const RATE_INTERVAL_MS = 500;  // Mindestabstand zwischen Requests

// Minimaler RateLimiter (1 Request gleichzeitig, Mindestabstand) – angelehnt an
// die Favorites-Search-Gallery, damit rule34 nicht mit Requests überschüttet wird.
class RateLimiter {
    constructor({ minIntervalMs = RATE_INTERVAL_MS } = {}) {
        this.minIntervalMs = minIntervalMs;
        this._queue = [];
        this._active = 0;
        this._lastRun = 0;
    }
    run(task) {
        return new Promise((resolve, reject) => {
            this._queue.push({ task, resolve, reject });
            this._pump();
        });
    }
    async _pump() {
        while (this._active === 0 && this._queue.length) {
            const { task, resolve, reject } = this._queue.shift();
            const wait = Math.max(0, this._lastRun + this.minIntervalMs - Date.now());
            if (wait > 0) await new Promise(r => setTimeout(r, wait));
            this._lastRun = Date.now();
            this._active = 1;
            task().then(resolve, reject).finally(() => { this._active = 0; this._pump(); });
        }
    }
}

const setupInfiniteScroll = () => {
    GM_addStyle(INFINITE_SCROLL_CSS);
    const limiter = new RateLimiter();

    const state = {
        baseUrl: null,
        currentPage: 0,
        hasMore: true,
        isLoading: false,
        fetchTimer: null,
        scrollCheckAt: 0,
        pagetualHinted: false,
    };

    const getThumbId = (thumb) => {
        if (thumb.id && thumb.id[0] === 'p' && /^\d+$/.test(thumb.id.slice(1))) return thumb.id.slice(1);
        const a = thumb.querySelector('a[href*="page=post"][href*="id="]');
        if (a) {
            try { return new URL(a.href, location.href).searchParams.get('id'); } catch (e) { return null; }
        }
        return null;
    };

    const getRouteInfo = () => {
        const route = getRoute();
        const pid = route.url.searchParams.get('pid');
        const page = (pid === null || pid === '') ? 0 : Math.max(0, Math.floor(parseInt(pid, 10) / getPerPage()));
        return {
            isList: route.page === 'post' && route.section === 'list',
            baseUrl: location.href.replace(/[?&]pid=\d+/, ''),
            page,
        };
    };

    const getStatusEl = () => {
        let el = document.getElementById('r34-inf-scroll-status');
        if (!el) {
            el = document.createElement('div');
            el.id = 'r34-inf-scroll-status';
            document.body.appendChild(el);
        }
        return el;
    };
    const setStatus = (text, cls) => {
        const el = getStatusEl();
        el.textContent = text || '';
        el.className = cls || '';
    };
    const clearStatus = () => {
        const el = document.getElementById('r34-inf-scroll-status');
        if (el) el.remove();
    };

    const resetForRoute = (info) => {
        state.baseUrl = info.baseUrl;
        state.currentPage = info.page;
        state.hasMore = true;
        state.isLoading = false;
        if (state.fetchTimer) { clearTimeout(state.fetchTimer); state.fetchTimer = null; }
        clearStatus();
    };

    const fetchPage = async (url) => {
        const res = await fetch(url, { credentials: 'include' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.text();
    };

    const parseThumbs = (html) => {
        const dom = new DOMParser().parseFromString(html, 'text/html');
        const imageList = dom.querySelector('div.image-list');
        return Array.from((imageList || dom).querySelectorAll('span.thumb'));
    };

    const loadMore = async () => {
        if (state.isLoading || !state.hasMore) return;
        const info = getRouteInfo();
        if (!info.isList) return;
        if (info.baseUrl !== state.baseUrl) resetForRoute(info);

        state.isLoading = true;
        setStatus('Loading…', 'r34-inf-loading');
        try {
            const nextPid = (state.currentPage + 1) * getPerPage();
            const nextUrl = state.baseUrl + (state.baseUrl.includes('?') ? '&' : '?') + 'pid=' + nextPid;
            const html = await limiter.run(() => fetchPage(nextUrl));
            const thumbs = parseThumbs(html);

            // Ende erkennen: leere Seite ODER nur bereits geladene Posts
            // (rule34 wiederholt auf pid > letzter Seite die letzte Seite).
            const existingIds = new Set();
            document.querySelectorAll('span.thumb').forEach(t => { const id = getThumbId(t); if (id) existingIds.add(id); });
            const newIds = thumbs.map(getThumbId).filter(Boolean);
            const allDuplicates = newIds.length > 0 && newIds.every(id => existingIds.has(id));

            if (thumbs.length === 0 || allDuplicates) {
                state.hasMore = false;
                setStatus('— End of results —');
                return;
            }

            const imageList = document.querySelector('#content > div.image-list') || document.querySelector('div.image-list');
            if (!imageList) { state.hasMore = false; return; }
            const fragment = document.createDocumentFragment();
            thumbs.forEach(t => fragment.appendChild(t));
            // Einfuegen in den Live-DOM → die bestehende runAll()-Batch-Verarbeitung
            // (MutationObserver in init.js) uebernimmt Tag-Hider, Marker, Dedup usw.
            imageList.appendChild(fragment);

            state.currentPage += 1;
            clearStatus();
        } catch (e) {
            console.debug('[InfiniteScroll] Fehler beim Laden:', e);
            // Kein harter Stop: naechster Scroll versucht es erneut
            setStatus('⚠️ Load failed – scroll to retry', 'r34-inf-error');
        } finally {
            state.isLoading = false;
        }
    };

    const onScroll = () => {
        const now = Date.now();
        if (now - state.scrollCheckAt < THROTTLE_MS) return;
        state.scrollCheckAt = now;

        const info = getRouteInfo();
        if (!info.isList) return;
        if (info.baseUrl !== state.baseUrl) resetForRoute(info);
        if (!state.hasMore || state.isLoading) return;

        const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - BOTTOM_THRESHOLD;
        if (nearBottom) {
            if (state.fetchTimer) clearTimeout(state.fetchTimer);
            state.fetchTimer = setTimeout(loadMore, FETCH_DELAY_MS);
        }
    };

    // Pagetual-Erkennung → einmaliger Hinweis, die Erweiterung zu deaktivieren
    const detectPagetual = () => {
        try {
            if (window.pagetual ||
                (typeof unsafeWindow !== 'undefined' &&
                 (unsafeWindow.pagetual || unsafeWindow.pagetualRule || unsafeWindow.pagetualRules))) {
                return true;
            }
            const el = document.querySelector('#pagetual-sideController, #pagetual_pageBar, #pagetual-preload, #pagetual-nextSwitch, #pagetual-picker, .pagetual_pageNum');
            return !!el && (!!el.id || (el.className && String(el.className).includes('pagetual')));
        } catch (e) { return false; }
    };
    const showPagetualHint = () => {
        if (state.pagetualHinted) return;
        state.pagetualHinted = true;
        const toast = document.createElement('div');
        toast.id = 'r34-inf-pagetual-hint';
        toast.textContent = '⚠️ Built-in Infinite Scroll is active – please disable the Pagetual extension to avoid double-loading.';
        document.body.appendChild(toast);
        setTimeout(() => toast.remove(), 8000);
    };

    const onRouteChange = () => {
        const info = getRouteInfo();
        if (info.isList) resetForRoute(info);
        else clearStatus();
    };

    // Initial: Route einrichten + einmaliger synchroner Check, damit auch kurze
    // Seiten (weniger als ein Viewport) direkt nachgeladen werden. Kein Timer:
    // der Scroll-Listener uebernimmt danach.
    const info = getRouteInfo();
    if (info.isList) {
        resetForRoute(info);
        if (detectPagetual()) showPagetualHint();
        onScroll();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('pushstate', onRouteChange);
    window.addEventListener('replacestate', onRouteChange);
};

export { setupInfiniteScroll };
