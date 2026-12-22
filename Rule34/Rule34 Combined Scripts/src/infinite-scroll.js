// src/infinite-scroll.js – Eigener Infinite-Scroll für Such- und Favoriten-Seiten (v5.31+)
// Lädt die nächste &pid=-Seite per same-origin fetch + DOMParser und hängt die
// kompletten Post-Container (auf Favoriten-Seiten inkl. "Remove"-Link) samt
// posts[id]-Scripts in div.image-list ein. Die bestehende runAll()-Batch-
// Verarbeitung (init.js) übernimmt danach automatisch Tag-Hider, Blacklist,
// Duplikat-Check, Favoriten-Marker, Lazy-Loading usw. – kein zweiter Scan nötig.
// Seit der Erweiterung:
//   - Preloading: die übernächste Seite wird im Hintergrund vorgeladen, sobald
//     der Nutzer sich dem Seitenende nähert (flüssigeres Scrollen).
//   - Favoriten-Seiten (page=favorites&s=view) werden mitgeladen; die
//     posts[id]-Scripts aus der Antwort werden für den Tag-Hider geparst
//     (window.__r34thFavCache), damit SmartSkip+ die neuen Thumbs filtern kann.
// Wird die Pagetual-Erweiterung erkannt, erscheint einmal ein Hinweis, sie zu
// deaktivieren (sonst laden beide parallel und es gibt doppelte Posts).
import { getRoute, getPerPage, CONSTANTS } from './core.js';
import { normalizeTag } from './parser.js';
import { INFINITE_SCROLL_CSS } from './css.js';

const THROTTLE_MS = 200;        // Scroll-Throttle
const FETCH_DELAY_MS = 250;     // Debounce vor dem Fetch (nahe Seitenende)
const BOTTOM_THRESHOLD = 600;   // px vor dem Seitenende auslösen
const PRELOAD_THRESHOLD = 2200; // px vor dem Seitenende: nächste Seite vorladen
const RATE_INTERVAL_MS = 500;   // Mindestabstand zwischen Requests
const FETCH_TIMEOUT_MS = 12000; // Hängende Requests nach 12 s abbrechen
const AUTO_CONTINUE_DELAY_MS = 400; // Re-Check nach dem Anhängen (kurze Seiten)
const MAX_RETRIES = 3;          // Retry-Versuche bei Challenge-/Fehlerseiten
const RETRY_BASE_MS = 1000;     // Backoff-Basis: 1000, 2000, 4000 ms
const ROUTE_RECHECK_DEBOUNCE_MS = 150; // Ruhephase nach dem Content-Tausch (SPA)

// Exponentieller Backoff für Retry-Versuche (pure, unit-testbar).
export const backoffDelay = (attempt) => RETRY_BASE_MS * Math.pow(2, attempt);

// Führt `fn` höchstens einmal pro `intervalMs` aus. Aufrufe innerhalb des
// Fensters werden NICHT verworfen: ein Trailing-Timer holt den letzten Aufruf
// am Fensterende nach (führender + nachlaufender Throttle, unit-testbar).
export const createTrailingThrottle = (fn, intervalMs, {
    now = Date.now,
    setTimeout: schedule = setTimeout,
    clearTimeout: cancel = clearTimeout,
} = {}) => {
    let lastRun = -Infinity;
    let trailingTimer = null;

    const invoke = () => {
        lastRun = now();
        fn();
    };

    const trigger = () => {
        const elapsed = now() - lastRun;
        if (elapsed >= intervalMs) {
            if (trailingTimer !== null) { cancel(trailingTimer); trailingTimer = null; }
            invoke();
            return;
        }
        if (trailingTimer === null) {
            trailingTimer = schedule(() => {
                trailingTimer = null;
                invoke();
            }, intervalMs - elapsed);
        }
    };

    trigger.cancel = () => {
        if (trailingTimer !== null) { cancel(trailingTimer); trailingTimer = null; }
    };
    trigger.reset = () => {
        trigger.cancel();
        lastRun = -Infinity;
    };
    return trigger;
};

// Same-origin Fetch mit Timeout + externem Abbruchsignal (unit-testbar über
// injizierbares fetchImpl). Verhindert, dass ein hängender Request isLoading
// dauerhaft auf true lässt; ein Routenwechsel bricht über `signal` sofort ab.
export const fetchPageWithTimeout = async (url, {
    signal,
    timeoutMs = FETCH_TIMEOUT_MS,
    fetchImpl = (...args) => fetch(...args),
} = {}) => {
    const controller = new AbortController();
    let timedOut = false;
    const timer = setTimeout(() => { timedOut = true; controller.abort(); }, timeoutMs);
    const onAbort = () => controller.abort();
    if (signal) {
        if (signal.aborted) controller.abort();
        else signal.addEventListener('abort', onAbort, { once: true });
    }
    try {
        const res = await fetchImpl(url, { credentials: 'include', signal: controller.signal });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return await res.text();
    } catch (error) {
        if (timedOut) throw new Error('Request timeout after ' + timeoutMs + ' ms', { cause: error });
        throw error;
    } finally {
        clearTimeout(timer);
        if (signal) signal.removeEventListener('abort', onAbort);
    }
};

// Post-ID aus einem span.thumb: id="p<id>" oder Link auf page=post&s=view&id=…
export const getThumbId = (thumb, baseHref = (typeof location !== 'undefined' ? location.href : undefined)) => {
    if (!thumb) return null;
    if (thumb.id && thumb.id[0] === 'p' && /^\d+$/.test(thumb.id.slice(1))) return thumb.id.slice(1);
    const a = thumb.querySelector?.('a[href*="page=post"][href*="id="]');
    if (a) {
        try { return new URL(a.href, baseHref).searchParams.get('id'); } catch { return null; }
    }
    return null;
};

// Container eines Posts: auf den Favoriten-Seiten steckt span.thumb in einem
// äußeren Wrapper-<span> (thumb + <br> + "Remove"-Link), auf der normalen Liste
// ist der thumb selbst der Container. Gleiche Logik wie removePostContainer()
// in features.js, damit Wrapper-Löschung und Nachladen zusammenpassen.
const getPostContainer = (thumb) => {
    const parent = thumb.parentElement;
    return (parent && parent.tagName === 'SPAN' && !parent.classList.contains('image-list'))
        ? parent
        : thumb;
};

const isPostScript = (node) => !!node && node.tagName === 'SCRIPT' &&
    (node.textContent || '').indexOf('posts[') !== -1;

// Parst eine geladene Listen-/Favoriten-Seite (pure, unit-testbar): liefert die
// span.thumb-Elemente plus isList – true nur, wenn die Antwort echtes
// Listen-Markup enthält (div.image-list/#paginator/span.thumb; gilt für Such-
// UND Favoriten-Seiten). rule34 liefert bei Bot-Schutz/Challenge/Rate-Limit
// gelegentlich 200er-Seiten OHNE Listen-Markup; eine solche Antwort darf
// NICHT als "Ende der Ergebnisse" gewertet werden.
// `entries` gruppiert je Post-Container: thumbs + zugehörige ids + nodes
// (Container und direkt folgendes <script>posts[id] = {...}</script>).
// `nodes` bleibt die flache Liste in Original-Reihenfolge.
export const parseThumbs = (html, baseHref) => {
    const dom = new DOMParser().parseFromString(html, 'text/html');
    const imageList = dom.querySelector('div.image-list');
    const thumbs = Array.from((imageList || dom).querySelectorAll('span.thumb'));
    const entries = [];
    const entryByContainer = new Map();
    thumbs.forEach(thumb => {
        const container = getPostContainer(thumb);
        let entry = entryByContainer.get(container);
        if (!entry) {
            const nodes = [container];
            const next = container.nextElementSibling;
            if (isPostScript(next)) nodes.push(next);
            entry = { ids: [], thumbs: [], nodes };
            entryByContainer.set(container, entry);
            entries.push(entry);
        }
        entry.thumbs.push(thumb);
        entry.ids.push(getThumbId(thumb, baseHref));
    });
    return {
        thumbs,
        nodes: entries.flatMap(entry => entry.nodes),
        entries,
        isList: !!dom.querySelector('div.image-list, #paginator, span.thumb'),
    };
};

// Pure Entscheidungslogik der Ende-/Retry-Erkennung (unit-testbar):
//   'retry'  → keine echte Listen-Seite (Challenge/Bot-Schutz/Login/Fehler)
//   'end'    → leere Seite ODER nur bereits geladene Posts (letzte Seite)
//   'append' → neue Posts vorhanden → einhängen
export const classifyLoadResult = ({ thumbs, isList, existingIds, newIds }) => {
    if (!isList) return 'retry';
    if (thumbs.length === 0) return 'end';
    if (newIds.length > 0 && newIds.every(id => existingIds.has(id))) return 'end';
    return 'append';
};

// Filtert bereits geladene Posts aus geparsten Einträgen: bei teils
// duplizierten Seiten werden nur die neuen Container (+ posts[id]-Scripts)
// eingehängt (pure, unit-testbar). Einträge ohne erkennbare ID bleiben
// erhalten – wie bei classifyLoadResult.
export const filterNewEntries = (entries, existingIds) => {
    const kept = (entries || []).filter(entry => {
        const ids = (entry.ids || []).filter(Boolean);
        return ids.length === 0 || ids.some(id => !existingIds.has(id));
    });
    return {
        entries: kept,
        thumbs: kept.flatMap(entry => entry.thumbs || []),
        nodes: kept.flatMap(entry => entry.nodes || []),
    };
};

// Minimaler RateLimiter (1 Request gleichzeitig, Mindestabstand) – angelehnt an
// die Favorites-Search-Gallery, damit rule34 nicht mit Requests überschüttet wird.
// `_active` wird VOR dem Warten auf den Mindestabstand gesetzt, damit parallele
// run()-Aufrufe nicht zwei Tasks gleichzeitig starten (unit-testbar).
export class RateLimiter {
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
        if (this._active || this._queue.length === 0) return;
        this._active = 1;
        const { task, resolve, reject } = this._queue.shift();
        try {
            const wait = Math.max(0, this._lastRun + this.minIntervalMs - Date.now());
            if (wait > 0) await new Promise(r => setTimeout(r, wait));
            this._lastRun = Date.now();
            resolve(await task());
        } catch (error) {
            reject(error);
        } finally {
            this._active = 0;
            this._pump();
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
        preloading: false,
        preloadPromise: null,   // laufender Preload (loadMore wartet darauf)
        prefetched: null,       // { page, thumbs, nodes, entries, isList }
        fetchTimer: null,
        autoContinueTimer: null,
        routeToken: 0,          // steigt bei jedem Routenwechsel
        routeAbort: null,       // AbortController der aktuellen Route
        pagetualHinted: false,
        paused: false,          // via Klick auf den Seiten-Indikator pausiert
        retryCount: 0,          // verbrauchte Retry-Versuche (Backoff-Zähler)
        retryTimer: null,       // laufender Retry-Timer (Challenge-/Fehlerseiten)
    };
    let scrollThrottle = null; // wird nach checkScrollPosition() erstellt

    // Scrollbar auf Such-Listen (post/s=list) UND Favoriten-Seiten (favorites/s=view)
    const isScrollable = () => {
        const r = getRoute();
        return (r.page === 'post' && r.section === 'list') || r.isFavoritesView;
    };

    const getRouteInfo = () => {
        const route = getRoute();
        const pid = route.url.searchParams.get('pid');
        const page = (pid === null || pid === '') ? 0 : Math.max(0, Math.floor(parseInt(pid, 10) / getPerPage()));
        return {
            scrollable: isScrollable(),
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

    // Zustand an den Seiten-Indikator melden (updatePageIndicator in features.js):
    // aktuelle 1-basierte Seite + Pause-Status, damit der Pill korrekt zählt
    // und "/" bzw. "=" anzeigt.
    const broadcast = () => {
        window.dispatchEvent(new CustomEvent('r34th:inf-state', {
            detail: { page: state.currentPage + 1, paused: state.paused },
        }));
    };

    const isCurrent = (token) => token === state.routeToken;
    const clearTimers = () => {
        if (state.fetchTimer) { clearTimeout(state.fetchTimer); state.fetchTimer = null; }
        if (state.autoContinueTimer) { clearTimeout(state.autoContinueTimer); state.autoContinueTimer = null; }
        if (state.retryTimer) { clearTimeout(state.retryTimer); state.retryTimer = null; }
    };
    const markEndOfResults = () => {
        state.hasMore = false;
        state.prefetched = null;
        state.retryCount = 0;
        setStatus('— End of results —');
    };

    // Bricht alles ab, was zur alten Route gehört: laufende/gewartete Requests,
    // Timer und Preload-Cache. Erhöht routeToken, damit verspätete Antworten
    // (nach await) nicht mehr in die neue Seite geschrieben werden.
    const abortRouteWork = () => {
        state.routeToken++;
        if (state.routeAbort) { state.routeAbort.abort(); state.routeAbort = null; }
        state.isLoading = false;
        state.preloading = false;
        state.preloadPromise = null;
        state.prefetched = null;
        clearTimers();
        if (scrollThrottle) scrollThrottle.cancel();
    };

    const resetForRoute = (info) => {
        abortRouteWork();
        state.routeAbort = new AbortController();
        state.baseUrl = info.baseUrl;
        state.currentPage = info.page;
        state.hasMore = true;
        state.paused = false; // neue Route → automatisch weiterlaufen
        state.retryCount = 0;
        clearStatus();
        broadcast();
    };

    const fetchPage = (url) => fetchPageWithTimeout(url, {
        signal: state.routeAbort?.signal,
        timeoutMs: FETCH_TIMEOUT_MS,
    });

    // posts[id]-Scripts müssen im Live-Dokument NEU angelegt werden: die aus dem
    // DOMParser-Dokument übernommenen sind dort inert und laufen beim Einhängen
    // nicht. Erst dadurch kennt die Seite (window.posts) Tags/Score der
    // nachgeladenen Posts – wie beim normalen Seitenaufbau. Existiert `posts`
    // nicht, wird das Script nur als DOM-Parität eingehängt (kein ReferenceError).
    const canRunPostScripts = () => {
        try {
            const pageWindow = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
            return !!pageWindow && typeof pageWindow.posts !== 'undefined';
        } catch { return false; }
    };
    const appendPostNodes = (imageList, nodes) => {
        const runScripts = canRunPostScripts();
        nodes.forEach(node => {
            // Eigene Nachlade-Knoten markieren: der Route-Recheck nach dem
            // Content-Tausch darf sie nicht als Seitenwechsel-Mutation werten.
            if (node.dataset) node.dataset.r34thInfAppended = '1';
            if (node.tagName !== 'SCRIPT' || !runScripts) {
                imageList.appendChild(node);
                return;
            }
            const script = document.createElement('script');
            if (node.type) script.type = node.type;
            script.textContent = node.textContent;
            script.dataset.r34thInfAppended = '1';
            imageList.appendChild(script);
        });
    };

    // posts[id]-Scripts aus der Antwort für den Tag-Hider parsen (Favoriten-Seiten).
    // Schreibt in denselben Cache, den tag-hider.js über getThumbCache() liest
    // (window.__r34thFavCache), damit SmartSkip+ die nachgeladenen Thumbs kennt.
    const parseFavoritesScripts = (html) => {
        if (!getRoute().isFavoritesView) return;
        const cache = window.__r34thFavCache || (window.__r34thFavCache = {});
        const re = /posts\[(\d+)\]\s*=\s*\{[^}]*['"]?tags['"]?\s*:\s*["']([^"']+)["']/g;
        const dom = new DOMParser().parseFromString(html, 'text/html');
        Array.from(dom.querySelectorAll('script')).forEach(script => {
            const text = script.textContent || '';
            if (text.indexOf('posts[') === -1) return;
            let m;
            while ((m = re.exec(text)) !== null) {
                cache[m[1]] = String(m[2]).split(/\s+/).map(normalizeTag).filter(Boolean);
            }
        });
    };

    const pageUrl = (page) => {
        const pid = page * getPerPage();
        return state.baseUrl + (state.baseUrl.includes('?') ? '&' : '?') + 'pid=' + pid;
    };

    // Nächste Seite im Hintergrund vorladen (Cache in state.prefetched).
    const preloadNext = () => {
        if (state.isLoading || state.preloading || !state.hasMore || state.paused || state.retryTimer) return Promise.resolve();
        const info = getRouteInfo();
        if (!info.scrollable) return Promise.resolve();
        if (info.baseUrl !== state.baseUrl) resetForRoute(info);
        const page = state.currentPage + 1;
        if (state.prefetched && state.prefetched.page === page) return Promise.resolve();

        const token = state.routeToken;
        state.preloading = true;
        const preloadPromise = (async () => {
            try {
                const html = await limiter.run(() => {
                    if (!isCurrent(token)) return null;
                    return fetchPage(pageUrl(page));
                });
                if (html === null || !isCurrent(token)) return;
                parseFavoritesScripts(html);
                const parsed = parseThumbs(html, location.href);
                if (!isCurrent(token)) return;
                state.prefetched = {
                    page,
                    thumbs: parsed.thumbs,
                    nodes: parsed.nodes,
                    entries: parsed.entries,
                    isList: parsed.isList,
                };
            } catch (e) {
                if (isCurrent(token)) console.debug('[InfiniteScroll] Preload fehlgeschlagen:', e);
            } finally {
                if (state.preloadPromise === preloadPromise) {
                    state.preloadPromise = null;
                    if (isCurrent(token)) state.preloading = false;
                }
            }
        })();
        state.preloadPromise = preloadPromise;
        return preloadPromise;
    };

    const loadMore = async () => {
        if (state.isLoading || !state.hasMore || state.paused) return;
        const info = getRouteInfo();
        if (!info.scrollable) return;
        if (info.baseUrl !== state.baseUrl) resetForRoute(info);

        const token = state.routeToken;
        state.isLoading = true;
        setStatus('Loading…', 'r34-inf-loading');
        let loaded = false;
        try {
            // Laufenden Preload für die nächste Seite abwarten, statt dieselbe
            // Seite doppelt zu fetchen (Punkt 3).
            if (state.preloading && state.preloadPromise) {
                await state.preloadPromise;
                if (!isCurrent(token)) return;
                if (state.paused || !state.hasMore) { clearStatus(); return; }
            }

            const page = state.currentPage + 1;
            let parsed;
            if (state.prefetched && state.prefetched.page === page) {
                parsed = state.prefetched;
                state.prefetched = null;
            } else {
                const html = await limiter.run(() => {
                    if (!isCurrent(token)) return null;
                    return fetchPage(pageUrl(page));
                });
                // Routenwechsel während des Requests: alte Antwort verwerfen.
                if (!isCurrent(token)) return;
                if (html === null) return;
                parseFavoritesScripts(html);
                parsed = parseThumbs(html, location.href);
            }
            if (!isCurrent(token)) return;

            // Ende/Retry-Entscheidung: classifyLoadResult (pure, unit-testbar).
            // 'retry' → keine echte Listen-Seite (Challenge/Bot-Schutz/Fehler):
            //           NICHT als Ende werten, sondern wie einen Netzwerkfehler
            //           behandeln – der automatische Retry versucht es erneut.
            // 'end'   → leere Seite ODER nur bereits geladene Posts (rule34
            //           wiederholt auf pid > letzter Seite die letzte Seite).
            // 'append'→ neue Posts vorhanden → einhängen.
            const existingIds = new Set();
            document.querySelectorAll('span.thumb').forEach(t => { const id = getThumbId(t); if (id) existingIds.add(id); });
            const newIds = parsed.thumbs.map(t => getThumbId(t)).filter(Boolean);
            const result = classifyLoadResult({ thumbs: parsed.thumbs, isList: parsed.isList, existingIds, newIds });

            if (result === 'retry') throw new Error('Keine Listen-Seite (Challenge/Fehler) – Retry');
            if (result === 'end') {
                markEndOfResults();
                return;
            }

            const imageList = document.querySelector('#content > div.image-list') || document.querySelector('div.image-list');
            if (!imageList) { state.hasMore = false; clearStatus(); return; }

            // Teils duplizierte Seiten: nur die neuen Post-Container + Scripts
            // einhängen (Punkt 6), statt die ganze Seite inkl. Duplikaten anzuhängen.
            const fresh = filterNewEntries(parsed.entries, existingIds);
            if (fresh.nodes.length === 0) {
                markEndOfResults();
                return;
            }

            // Einfügen in den Live-DOM (komplette Post-Container + posts[id]-Scripts)
            // → die bestehende runAll()-Batch-Verarbeitung (MutationObserver in
            // init.js) übernimmt Tag-Hider, Marker, Dedup usw.
            appendPostNodes(imageList, fresh.nodes);

            state.currentPage = page;
            state.retryCount = 0; // Erfolg → Backoff-Zähler zurücksetzen
            broadcast(); // Seiten-Indikator (features.js) über die neue Seite informieren
            clearStatus();
            loaded = true;
        } catch (e) {
            // Routenwechsel während des Requests → kein Retry/Status für alte Route.
            if (!isCurrent(token)) return;
            console.debug('[InfiniteScroll] Fehler beim Laden:', e);
            // Automatischer Retry mit Backoff bei Challenge-/Fehlerseiten:
            // bis zu MAX_RETRIES Versuche mit wachsendem Abstand (1000/2000/
            // 4000 ms), danach weicher Fallback auf "scroll to retry" – kein
            // Endlos-Loop, der den Bot-Schutz weiter füttert.
            if (state.retryCount < MAX_RETRIES) {
                const delay = backoffDelay(state.retryCount);
                state.retryCount++;
                setStatus(`⚠️ Challenge – Retry in ${delay / 1000}s…`, 'r34-inf-error');
                state.retryTimer = setTimeout(() => { state.retryTimer = null; loadMore(); }, delay);
            } else {
                state.retryCount = 0;
                setStatus('⚠️ Load failed – scroll to retry', 'r34-inf-error');
            }
        } finally {
            if (isCurrent(token)) state.isLoading = false;
        }
        if (loaded && isCurrent(token)) {
            preloadNext(); // übernächste Seite bereits im Hintergrund nachladen
            scheduleAutoContinue();
        }
    };

    const checkScrollPosition = () => {
        const info = getRouteInfo();
        if (!info.scrollable) return;
        if (info.baseUrl !== state.baseUrl) resetForRoute(info);
        if (!state.hasMore || state.isLoading || state.paused || state.retryTimer) return;

        const docEl = document.documentElement;
        const remaining = docEl.scrollHeight - (window.innerHeight + window.scrollY);
        if (remaining <= BOTTOM_THRESHOLD) {
            if (state.fetchTimer) clearTimeout(state.fetchTimer);
            state.fetchTimer = setTimeout(() => {
                state.fetchTimer = null;
                loadMore();
            }, FETCH_DELAY_MS);
        } else if (remaining <= PRELOAD_THRESHOLD) {
            preloadNext();
        }
    };

    // Scroll-Events werden gedrosselt, gehen aber nicht verloren: der
    // Trailing-Aufruf prüft die Endposition nach dem Throttle-Fenster (Punkt 5).
    scrollThrottle = createTrailingThrottle(checkScrollPosition, THROTTLE_MS);
    const onScroll = () => { scrollThrottle(); };
    const measureNow = () => { scrollThrottle.reset(); scrollThrottle(); };

    // Nach jedem erfolgreichen Anhängen erneut prüfen: ist die neue Seite
    // kürzer als der Viewport (oder bleibt das Seitenende im Viewport), wird
    // automatisch weiter geladen – nicht erst beim nächsten Scroll-Event.
    const scheduleAutoContinue = () => {
        if (state.autoContinueTimer) clearTimeout(state.autoContinueTimer);
        state.autoContinueTimer = setTimeout(() => {
            state.autoContinueTimer = null;
            measureNow();
        }, AUTO_CONTINUE_DELAY_MS);
    };

    // --- Route-Recheck nach dem Content-Tausch -----------------------------
    // rule34 ersetzt #content oft erst NACH pushState. Der sofortige Check in
    // onRouteChange() würde dann noch die alte Seite messen. Deshalb wird während
    // der Route-Transition auf den eigentlichen Content-Tausch gehorcht und die
    // Positionsprüfung danach genau einmal wiederholt.
    const CONTENT_SELECTOR = '#content, div.image-list, span.thumb';
    let routeCheckObserver = null;
    let routeRecheckTimer = null;
    let routeRecheckMaxTimer = null;
    const stopRouteCheck = () => {
        if (routeCheckObserver) { try { routeCheckObserver.disconnect(); } catch { /* ignore */ } routeCheckObserver = null; }
        if (routeRecheckTimer) { clearTimeout(routeRecheckTimer); routeRecheckTimer = null; }
        if (routeRecheckMaxTimer) { clearTimeout(routeRecheckMaxTimer); routeRecheckMaxTimer = null; }
    };
    const isOwnAppend = node => !!(node && node.dataset && node.dataset.r34thInfAppended === '1');
    const contentChangedBy = mutations => (mutations || []).some(m => {
        if (m.type !== 'childList') return false;
        const added = Array.from(m.addedNodes || []).filter(n => n.nodeType === 1 && !isOwnAppend(n));
        // Reine Entfernung (alter Content wird abgebaut) → auf den Aufbau warten.
        if (!added.length) return false;
        const target = m.target?.nodeType === 1 ? m.target : m.target?.parentElement;
        if (target?.closest?.(CONTENT_SELECTOR)) return true;
        return added.some(n => n.matches?.(CONTENT_SELECTOR) || n.querySelector?.(CONTENT_SELECTOR));
    });
    const watchContentSwap = () => {
        stopRouteCheck();
        const expectedHref = location.href;
        routeCheckObserver = new MutationObserver(mutations => {
            if (location.href !== expectedHref) { stopRouteCheck(); return; } // neue Navigation übernimmt
            if (!contentChangedBy(mutations)) return;
            // Der Tausch kann aus mehreren Schritten bestehen → erst nach einer
            // kurzen Ruhephase messen (wie die Route-Transition in init.js).
            if (routeRecheckTimer) clearTimeout(routeRecheckTimer);
            routeRecheckTimer = setTimeout(() => { stopRouteCheck(); measureNow(); }, ROUTE_RECHECK_DEBOUNCE_MS);
        });
        routeCheckObserver.observe(document.body, { childList: true, subtree: true });
        // Fallback, falls kein Content-Signal kommt (z.B. In-place-Update):
        // nach dem maximalen Wartezeitfenster trotzdem einmal nachmessen.
        routeRecheckMaxTimer = setTimeout(() => { stopRouteCheck(); measureNow(); }, CONSTANTS.ROUTE_TRANSITION_MAX_WAIT_MS);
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
        } catch { return false; }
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
        if (info.scrollable) {
            resetForRoute(info);
            // Sofort messen (falls der Content bereits getauscht ist): Steht die
            // neue Liste am (oder nahe am) Ende, lädt der Infinite-Scroll direkt
            // nach, statt auf den nächsten Scroll zu warten.
            measureNow();
            // Und nach dem eigentlichen Content-Tausch noch einmal: rule34
            // ersetzt #content oft erst NACH pushState.
            watchContentSwap();
        } else {
            abortRouteWork();
            state.retryCount = 0;
            stopRouteCheck();
            clearStatus();
        }
    };

    // Initial: Route einrichten + einmaliger synchroner Check, damit auch kurze
    // Seiten (weniger als ein Viewport) direkt nachgeladen werden. Kein Timer:
    // der Scroll-Listener übernimmt danach.
    const info = getRouteInfo();
    if (info.scrollable) {
        resetForRoute(info);
        if (detectPagetual()) showPagetualHint();
        measureNow();
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    window.addEventListener('popstate', onRouteChange);
    window.addEventListener('pushstate', onRouteChange);
    window.addEventListener('replacestate', onRouteChange);

    // Layout-Änderungen ohne Scroll-Event (z.B. ausgeblendete Posts oder
    // Bildfehler) können das Seitenende wieder in den Viewport schieben.
    if (typeof ResizeObserver !== 'undefined' && document.body) {
        const layoutObserver = new ResizeObserver(() => onScroll());
        layoutObserver.observe(document.body);
    }

    // Pause-Toggle vom Seiten-Indikator (Linksklick auf #page-indicator).
    // Pausiert stoppt das Nachladen; Entpausieren prüft sofort die Scroll-Position.
    window.addEventListener('r34th:inf-toggle', () => {
        state.paused = !state.paused;
        if (state.paused) {
            clearTimers();
            state.retryCount = 0;
            if (scrollThrottle) scrollThrottle.cancel();
        }
        broadcast();
        if (!state.paused) measureNow();
    });
};

export { setupInfiniteScroll };
