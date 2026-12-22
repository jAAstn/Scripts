// src/infinite-scroll.js – Eigener Infinite-Scroll für Such- und Favoriten-Seiten (v5.31+)
// Lädt die nächste &pid=-Seite über die gemeinsame Seiten-Warteschlange
// (page-queue.js) und hängt jeden Seitenblock als eigenes div.image-list mit
// data-r34th-pid ein. Die bestehende runAll()-Batch-Verarbeitung (init.js)
// übernimmt danach Tag-Hider, Blacklist, Duplikat-Check, Favoriten-Marker,
// Lazy-Loading usw.
// Funktionen:
//   - Preloading: die nächste Seite wird im Hintergrund vorgeladen.
//   - Seitenblöcke + „Page N“-Trenner; halb volle Reihen werden nicht gestreckt.
//   - Speicher-Verwaltung: weit entfernte Blöcke werden geparkt (Höhe bleibt,
//     img-src/srcset werden freigegeben, Kinder wandern in ein DocumentFragment)
//     und beim Näherkommen wiederhergestellt (nach Steamy34-Vorbild).
//   - End-Karte mit Anzahl geladener Posts, „Save this search“ + „Back to the top“.
//   - Cloudflare-Checks: Erkennung über Header/Marker in page-queue.js, Pause
//     aller Hintergrund-Abrufe, „Solve“-Hinweis + automatisches Weiterladen.
//   - Fehler: 3 Wiederholungen mit 2,5/5/7,5 s Abstand, danach klickbarer Retry.
import { getRoute, getPerPage, CONSTANTS, FAV_GALLERY_EVENT } from './core.js';
import { normalizeTag } from './parser.js';
import { INFINITE_SCROLL_CSS } from './css.js';
import { loadPage, fetchPageWithTimeout, getPageQueue } from './page-queue.js';
import { cloudflareInline } from './cloudflare.js';
import { isSearchSaved, saveCurrentSearch, currentSearchUrl } from './saved-searches.js';
import { loadTuning } from './tuning.js';

export { fetchPageWithTimeout };

const THROTTLE_MS = 200;        // Scroll-Throttle
const FETCH_DELAY_MS = 250;     // Debounce vor dem Fetch (nahe Seitenende)
const FETCH_TIMEOUT_MS = 30000; // Scroll-Seiten dürfen etwas länger laden
const PRELOAD_TIMEOUT_MS = 12000;
const AUTO_CONTINUE_DELAY_MS = 400; // Re-Check nach dem Anhängen (kurze Seiten)
const MAX_RETRIES = 3;          // Wiederholungen bei Fehlern
const RETRY_BASE_MS = 2500;     // 2,5 s, 5 s, 7,5 s (linear)
const ROUTE_RECHECK_DEBOUNCE_MS = 150; // Ruhephase nach dem Content-Tausch (SPA)

// Linear wachsender Backoff für Retry-Versuche (pure, unit-testbar):
// Versuch 0 → 2,5 s, Versuch 1 → 5 s, Versuch 2 → 7,5 s.
export const backoffDelay = (attempt) => RETRY_BASE_MS * (attempt + 1);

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

// --- Speicher-Verwaltung: weit entfernte Seitenblöcke parken ----------------
// Die Blockhöhe bleibt als Inline-Style stehen (kein Scroll-Sprung), die Bilder
// werden aus dem DOM genommen (src/srcset gespeichert und entfernt – der
// Browser kann die dekodierten Bilder freigeben), und alle Kinder wandern in
// ein DocumentFragment. Beim Näherkommen wird alles wiederhergestellt.
export const parkBlock = (block, parked) => {
    if (!block || !parked || parked.has(block)) return false;
    const rect = typeof block.getBoundingClientRect === 'function' ? block.getBoundingClientRect() : null;
    const height = rect ? rect.height : 0;
    const doc = block.ownerDocument || (typeof document !== 'undefined' ? document : null);
    if (!height || !doc || typeof doc.createDocumentFragment !== 'function') return false;

    block.style.height = height + 'px';
    block.querySelectorAll?.('img[src]').forEach(img => {
        const src = img.getAttribute('src');
        if (!src) return;
        img.dataset.r34thParkedSrc = src;
        img.removeAttribute('src');
    });
    block.querySelectorAll?.('img[srcset], source[srcset]').forEach(el => {
        const srcset = el.getAttribute('srcset');
        if (!srcset) return;
        el.dataset.r34thParkedSrcset = srcset;
        el.removeAttribute('srcset');
    });
    const fragment = doc.createDocumentFragment();
    while (block.firstChild) fragment.appendChild(block.firstChild);
    parked.set(block, fragment);
    if (block.dataset) block.dataset.r34thParked = '1';
    block.classList?.add('r34th-page-parked');
    return true;
};

export const unparkBlock = (block, parked) => {
    const fragment = parked && parked.get(block);
    if (!block || !fragment) return false;
    parked.delete(block);
    fragment.querySelectorAll?.('img[data-r34th-parked-src]').forEach(img => {
        const src = img.dataset.r34thParkedSrc;
        if (src) img.setAttribute('src', src);
        delete img.dataset.r34thParkedSrc;
    });
    fragment.querySelectorAll?.('[data-r34th-parked-srcset]').forEach(el => {
        const srcset = el.dataset.r34thParkedSrcset;
        if (srcset) el.setAttribute('srcset', srcset);
        delete el.dataset.r34thParkedSrcset;
    });
    block.appendChild(fragment);
    block.style.height = '';
    if (block.dataset) delete block.dataset.r34thParked;
    block.classList?.remove('r34th-page-parked');
    return true;
};

const setupInfiniteScroll = () => {
    GM_addStyle(INFINITE_SCROLL_CSS);
    // Justierbare Werte aus dem Panel (src/tuning.js): Lade-/Vorlade-Abstand,
    // Parken + Park-Abstand, „Page N“-Trenner. Defaults wie bisher.
    const tuning = loadTuning();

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
        retryTimer: null,
        cfRetryTimer: null,
        routeToken: 0,          // steigt bei jedem Routenwechsel
        routeAbort: null,       // AbortController der aktuellen Route
        cfPassedHandler: null,  // wartet auf r34th:cf-passed
        layout: null,           // { firstBlock, blocks, dividers, parked, observer, statusEl }
        pagetualHinted: false,
        paused: false,          // via Klick auf den Seiten-Indikator pausiert
        retryCount: 0,          // verbrauchte Retry-Versuche (Backoff-Zähler)
        retryBlocked: false,    // nach 3 Fehlern: warten auf Klick auf „Retry“
        challengePending: false, // Cloudflare-Hinweis steht, warten aufs Lösen
    };
    let scrollThrottle = null; // wird nach checkScrollPosition() erstellt
    // True, sobald die Enhancer-Galerie (Sortieren/Suchen/Import) die Liste auf
    // dieser Favoriten-Seite übernommen hat. Dann stoppt das Nachladen bis zum
    // nächsten Routenwechsel/Reload – so gibt es keine doppelten Seitenblöcke.
    let galleryOwnsPage = false;

    // Scrollbar auf Such-Listen (post/s=list) UND Favoriten-Seiten (favorites/s=view).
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

    const getImageList = () => {
        const existing = state.layout && state.layout.firstBlock;
        if (existing && existing.isConnected) return existing;
        return document.querySelector('#content > div.image-list') || document.querySelector('div.image-list');
    };

    const clearElement = (el) => {
        if (!el) return;
        if (typeof el.replaceChildren === 'function') { el.replaceChildren(); return; }
        el.textContent = '';
    };

    const createStatusEl = () => {
        const el = document.createElement('div');
        el.id = 'r34-inf-scroll-status';
        if (el.dataset) el.dataset.r34thInfAppended = '1';
        el.style.display = 'none';
        return el;
    };

    const getStatusEl = () => {
        if (state.layout && state.layout.statusEl && state.layout.statusEl.isConnected) return state.layout.statusEl;
        let el = document.getElementById('r34-inf-scroll-status');
        if (!el) {
            el = createStatusEl();
            const list = getImageList();
            if (list && list.parentNode) list.parentNode.insertBefore(el, list.nextSibling);
            else document.body.appendChild(el);
        }
        if (el.dataset) el.dataset.r34thInfAppended = '1';
        if (state.layout) state.layout.statusEl = el;
        return el;
    };

    const setStatus = (text, cls) => {
        const el = getStatusEl();
        clearElement(el);
        el.className = cls || '';
        el.style.display = 'block';
        if (text) el.textContent = text;
    };

    const clearStatus = () => {
        const el = (state.layout && state.layout.statusEl) || document.getElementById('r34-inf-scroll-status');
        if (!el) return;
        clearElement(el);
        el.className = '';
        el.style.display = 'none';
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
        if (state.cfRetryTimer) { clearTimeout(state.cfRetryTimer); state.cfRetryTimer = null; }
    };
    const clearChallengeWait = () => {
        if (state.cfPassedHandler) {
            window.removeEventListener('r34th:cf-passed', state.cfPassedHandler);
            state.cfPassedHandler = null;
        }
        if (state.cfRetryTimer) { clearTimeout(state.cfRetryTimer); state.cfRetryTimer = null; }
        state.challengePending = false;
    };

    // --- Seitenblöcke, Trenner + Parken ------------------------------------
    const makeDivider = (pageNumber, first = false) => {
        const div = document.createElement('div');
        div.className = 'r34th-page-divider' + (first ? ' r34th-first' : '');
        if (div.dataset) div.dataset.r34thInfAppended = '1';
        const label = document.createElement('span');
        label.textContent = 'Page ' + pageNumber;
        div.appendChild(label);
        return div;
    };

    const teardownPageLayout = () => {
        const layout = state.layout;
        if (!layout) return;
        if (layout.observer) { try { layout.observer.disconnect(); } catch { /* ignore */ } }
        // Geparkte Blöcke zuerst wiederherstellen: der erste Block bleibt im DOM
        // (evtl. sogar wiederverwendet) und darf nicht leer mit fester Höhe oder
        // Park-Flag zurückbleiben.
        layout.parked.forEach((fragment, block) => { unparkBlock(block, layout.parked); });
        const detach = (node) => {
            if (node && node.isConnected && typeof node.remove === 'function') node.remove();
        };
        layout.blocks.forEach(block => { if (block !== layout.firstBlock) detach(block); });
        layout.dividers.forEach(detach);
        detach(layout.statusEl);
        const first = layout.firstBlock;
        if (first) {
            if (first.classList) first.classList.remove('r34th-page-parked');
            if (first.style && first.style.height) first.style.height = '';
            if (first.dataset) {
                delete first.dataset.r34thParked;
                delete first.dataset.r34thNear;
                delete first.dataset.r34thPid;
                delete first.dataset.r34thBlock;
            }
        }
        state.layout = null;
    };

    const ensurePageLayout = () => {
        const list = getImageList();
        if (!list) return null;
        if (state.layout && state.layout.firstBlock === list && list.isConnected) {
            if (!state.layout.statusEl || !state.layout.statusEl.isConnected) {
                const status = createStatusEl();
                const lastBlock = Array.from(state.layout.blocks).pop();
                const parent = (lastBlock && lastBlock.parentNode) || list.parentNode;
                if (parent) {
                    if (lastBlock && lastBlock.parentNode === parent) parent.insertBefore(status, lastBlock.nextSibling);
                    else parent.appendChild(status);
                } else {
                    document.body.appendChild(status);
                }
                state.layout.statusEl = status;
            }
            return state.layout;
        }

        teardownPageLayout();
        const info = getRouteInfo();
        const startPid = info.page * getPerPage();
        const layout = {
            firstBlock: list,
            blocks: new Set([list]),
            dividers: new Set(),
            parked: new Map(),
            observer: null,
            statusEl: null,
        };
        if (list.dataset) {
            list.dataset.r34thPid = String(startPid);
            list.dataset.r34thBlock = '1';
        }
        const parent = list.parentNode;
        if (parent) {
            if (tuning.pageDividers) {
                const firstDivider = makeDivider(info.page + 1, true);
                parent.insertBefore(firstDivider, list);
                layout.dividers.add(firstDivider);
            }
            const status = createStatusEl();
            parent.insertBefore(status, list.nextSibling);
            layout.statusEl = status;
        }
        if (tuning.parkEnabled && typeof IntersectionObserver !== 'undefined') {
            layout.observer = new IntersectionObserver(entries => {
                entries.forEach(entry => {
                    const block = entry.target;
                    if (entry.isIntersecting) {
                        if (block.dataset) block.dataset.r34thNear = '1';
                        unparkBlock(block, layout.parked);
                    } else if (block.dataset && block.dataset.r34thNear === '1') {
                        parkBlock(block, layout.parked);
                    }
                });
            }, { rootMargin: `${tuning.parkDistance}px 0px ${tuning.parkDistance}px 0px` });
            layout.blocks.forEach(block => layout.observer.observe(block));
        }
        state.layout = layout;
        return layout;
    };

    // IDs ALLER geladenen Posts (auch geparkter Blöcke) für den Duplikat-Check.
    const collectLoadedIds = () => {
        const ids = new Set();
        const addThumb = (thumb) => { const id = getThumbId(thumb); if (id) ids.add(id); };
        document.querySelectorAll('span.thumb').forEach(addThumb);
        if (state.layout) {
            state.layout.parked.forEach(fragment => fragment.querySelectorAll?.('span.thumb').forEach(addThumb));
        }
        return ids;
    };

    const countLoadedPosts = () => {
        let count = 0;
        const addVisible = (thumb) => {
            if (thumb.closest?.('[data-r34th-hider-hidden="1"]')) return;
            count++;
        };
        document.querySelectorAll('span.thumb').forEach(addVisible);
        if (state.layout) {
            state.layout.parked.forEach(fragment => fragment.querySelectorAll?.('span.thumb').forEach(addVisible));
        }
        return count;
    };

    // Bricht alles ab, was zur alten Route gehört: laufende/gewartete Requests,
    // Timer, Cloudflare-Warter, Preload-Cache, Seitenblöcke/Parkfragmente.
    // Erhöht routeToken, damit verspätete Antworten (nach await) nicht mehr in
    // die neue Seite geschrieben werden.
    const abortRouteWork = () => {
        state.routeToken++;
        if (state.routeAbort) { state.routeAbort.abort(); state.routeAbort = null; }
        state.isLoading = false;
        state.preloading = false;
        state.preloadPromise = null;
        state.prefetched = null;
        state.retryBlocked = false;
        clearTimers();
        clearChallengeWait();
        if (scrollThrottle) scrollThrottle.cancel();
        teardownPageLayout();
    };

    const resetForRoute = (info) => {
        abortRouteWork();
        galleryOwnsPage = false;
        state.routeAbort = new AbortController();
        state.baseUrl = info.baseUrl;
        state.currentPage = info.page;
        state.hasMore = true;
        state.paused = false; // neue Route → automatisch weiterlaufen
        state.retryCount = 0;
        state.retryBlocked = false;
        state.challengePending = false;
        broadcast();
    };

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

    // --- Status: End-Karte, Retry, Cloudflare-Hinweis ----------------------
    const showEndCard = () => {
        const el = getStatusEl();
        clearElement(el);
        el.className = 'r34-inf-end';
        el.style.display = 'block';
        const card = document.createElement('div');
        card.className = 'r34th-end-card';
        const title = document.createElement('h3');
        title.textContent = 'End of results';
        const count = countLoadedPosts();
        const text = document.createElement('p');
        text.textContent = count
            ? `That's every post for this search – ${count} shown.`
            : "That's every post for this search.";
        const acts = document.createElement('div');
        acts.className = 'r34th-end-acts';

        const route = getRoute();
        const searchUrl = (route.page === 'post' && route.section === 'list') ? currentSearchUrl() : '';
        if (searchUrl && !isSearchSaved(searchUrl)) {
            const save = document.createElement('button');
            save.type = 'button';
            save.textContent = '💾 Save this search';
            save.title = 'Save this search for later (shown in the control panel)';
            save.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                if (saveCurrentSearch()) save.remove();
            });
            acts.appendChild(save);
        }

        const top = document.createElement('button');
        top.type = 'button';
        top.textContent = '↑ Back to the top';
        top.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            try { window.scrollTo({ top: 0, behavior: 'smooth' }); }
            catch { try { window.scrollTo(0, 0); } catch { /* ignore */ } }
        });
        acts.appendChild(top);
        card.appendChild(title);
        card.appendChild(text);
        card.appendChild(acts);
        el.appendChild(card);
    };

    const markEndOfResults = () => {
        state.hasMore = false;
        state.prefetched = null;
        state.retryCount = 0;
        state.retryBlocked = false;
        state.challengePending = false;
        showEndCard();
    };

    const showRetryStatus = (reason) => {
        const el = getStatusEl();
        clearElement(el);
        el.className = 'r34-inf-error';
        el.style.display = 'block';
        const text = document.createElement('span');
        text.textContent = 'Could not load more' + (reason ? ' (' + reason + ')' : '') + ' – ';
        const retry = document.createElement('button');
        retry.type = 'button';
        retry.className = 'r34-inf-retry-btn';
        retry.textContent = 'Retry';
        retry.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            state.retryBlocked = false;
            state.retryCount = 0;
            clearStatus();
            loadMore();
        });
        el.appendChild(text);
        el.appendChild(retry);
    };

    const handleChallenge = (token) => {
        clearChallengeWait();
        state.retryCount = 0;
        state.challengePending = true;
        const el = getStatusEl();
        clearElement(el);
        el.className = 'r34-inf-error r34-inf-cf';
        el.style.display = 'block';
        el.appendChild(cloudflareInline('Loading more waits for a quick Cloudflare check.'));

        const resume = () => {
            if (!isCurrent(token) || !state.challengePending) return;
            clearChallengeWait();
            clearStatus();
            loadMore();
        };
        state.cfPassedHandler = resume;
        window.addEventListener('r34th:cf-passed', resume, { once: true });
        const queue = getPageQueue();
        const wait = Math.max(1000, queue.pauseRemaining() + 1000);
        state.cfRetryTimer = setTimeout(() => { state.cfRetryTimer = null; resume(); }, wait);
    };

    // --- Laden --------------------------------------------------------------
    const requestPageHtml = async (page, kind, token, timeoutMs) => {
        const result = await loadPage(pageUrl(page), kind, {
            signal: state.routeAbort?.signal,
            timeoutMs,
            wanted: () => isCurrent(token),
        });
        if (!isCurrent(token)) return null;
        if (!result || !result.ok) throw new Error('HTTP ' + (result ? result.status : '?'));
        return result.html;
    };

    // Nächste Seite im Hintergrund vorladen (Cache in state.prefetched).
    const preloadNext = () => {
        if (galleryOwnsPage) return Promise.resolve();
        if (state.isLoading || state.preloading || !state.hasMore || state.paused ||
            state.retryTimer || state.retryBlocked || state.challengePending ||
            getPageQueue().isPaused()) return Promise.resolve();
        const info = getRouteInfo();
        if (!info.scrollable) return Promise.resolve();
        if (info.baseUrl !== state.baseUrl) resetForRoute(info);
        const page = state.currentPage + 1;
        if (state.prefetched && state.prefetched.page === page) return Promise.resolve();

        const token = state.routeToken;
        state.preloading = true;
        const preloadPromise = (async () => {
            try {
                const html = await requestPageHtml(page, 'preload', token, PRELOAD_TIMEOUT_MS);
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
                if (!isCurrent(token)) return;
                if (e && e.cloudflare) {
                    // Challenge beim Vorladen: Hinweis + „Solve“ inline zeigen
                    // und auf r34th:cf-passed warten – sonst bliebe ein späterer
                    // Scroll-Abruf stumm in der pausierten Warteschlange hängen.
                    handleChallenge(token);
                } else if (!e.cancelled && !e.paused) {
                    console.debug('[InfiniteScroll] Preload fehlgeschlagen:', e);
                }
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
        if (galleryOwnsPage) return;
        if (state.isLoading || !state.hasMore || state.paused || state.retryBlocked || state.challengePending) return;
        const info = getRouteInfo();
        if (!info.scrollable) return;
        if (info.baseUrl !== state.baseUrl) resetForRoute(info);
        const layout = ensurePageLayout();
        if (!layout) return;

        const token = state.routeToken;
        state.isLoading = true;
        // Wolke/Challenge hat die Warteschlange schon pausiert (z.B. beim
        // Vorladen/Hover erkannt): Hinweis mit „Solve“ inline zeigen, statt
        // stumm auf das Pausenende zu warten.
        if (getPageQueue().isPaused()) {
            state.isLoading = false;
            handleChallenge(token);
            return;
        }
        setStatus('Loading…', 'r34-inf-loading');
        let loaded = false;
        try {
            // Laufenden Preload für die nächste Seite abwarten, statt dieselbe
            // Seite doppelt zu fetchen.
            if (state.preloading && state.preloadPromise) {
                await state.preloadPromise;
                if (!isCurrent(token)) return;
                if (state.paused || !state.hasMore) { clearStatus(); return; }
                if (state.challengePending || getPageQueue().isPaused()) {
                    if (!state.challengePending) handleChallenge(token);
                    return;
                }
            }

            const page = state.currentPage + 1;
            let parsed;
            if (state.prefetched && state.prefetched.page === page) {
                parsed = state.prefetched;
                state.prefetched = null;
            } else {
                const html = await requestPageHtml(page, 'scroll', token, FETCH_TIMEOUT_MS);
                // Routenwechsel während des Requests: alte Antwort verwerfen.
                if (!isCurrent(token)) return;
                if (html === null) return;
                parseFavoritesScripts(html);
                parsed = parseThumbs(html, location.href);
            }
            if (!isCurrent(token)) return;

            // Ende/Retry-Entscheidung: classifyLoadResult (pure, unit-testbar).
            // 'retry' → keine echte Listen-Seite (Challenge/Bot-Schutz/Fehler):
            //           NICHT als Ende werten.
            // 'end'   → leere Seite ODER nur bereits geladene Posts.
            // 'append'→ neue Posts vorhanden → einhängen.
            const existingIds = collectLoadedIds();
            const newIds = parsed.thumbs.map(t => getThumbId(t)).filter(Boolean);
            const result = classifyLoadResult({ thumbs: parsed.thumbs, isList: parsed.isList, existingIds, newIds });

            if (result === 'retry') throw new Error('Keine Listen-Seite (Challenge/Fehler) – Retry');
            if (result === 'end') {
                markEndOfResults();
                return;
            }

            const imageList = getImageList();
            if (!imageList) { state.hasMore = false; clearStatus(); return; }

            // Teils duplizierte Seiten: nur die neuen Post-Container + Scripts
            // einhängen, statt die ganze Seite inkl. Duplikaten anzuhängen.
            const fresh = filterNewEntries(parsed.entries, existingIds);
            if (fresh.nodes.length === 0) {
                markEndOfResults();
                return;
            }

            // Jede Seite wird ein eigener Block (div.image-list mit data-r34th-pid)
            // mit „Page N“-Trenner davor; halb volle Reihen werden so nicht gestreckt.
            // Basisklassen vom ersten Block übernehmen, aber Park-/Block-Zustand
            // NICHT mitkopieren (ein geparkter erster Block hätte sonst
            // overflow:hidden/Park-Optik am neuen, sichtbaren Block).
            const baseClass = String(layout.firstBlock.className || '')
                .split(/\s+/)
                .filter(c => c && c !== 'r34th-page-block' && c !== 'r34th-page-parked')
                .join(' ');
            const block = document.createElement('div');
            block.className = baseClass || 'image-list';
            if (!/\bimage-list\b/.test(block.className)) block.className += ' image-list';
            block.classList?.add('r34th-page-block');
            if (block.dataset) {
                block.dataset.r34thPid = String(page * getPerPage());
                block.dataset.r34thInfAppended = '1';
            }
            appendPostNodes(block, fresh.nodes);

            const status = layout.statusEl;
            const parent = (status && status.parentNode) || layout.firstBlock.parentNode;
            if (parent) {
                const divider = tuning.pageDividers ? makeDivider(page + 1) : null;
                if (status && status.parentNode === parent) {
                    if (divider) parent.insertBefore(divider, status);
                    parent.insertBefore(block, status);
                } else {
                    if (divider) parent.appendChild(divider);
                    parent.appendChild(block);
                }
                if (divider) layout.dividers.add(divider);
                layout.blocks.add(block);
                if (layout.observer) layout.observer.observe(block);
            } else {
                // Fallback ohne DOM-Baum (z.B. Mock-Umgebung): direkt in die Liste.
                appendPostNodes(layout.firstBlock, fresh.nodes);
            }

            state.currentPage = page;
            state.retryCount = 0;
            state.retryBlocked = false;
            state.challengePending = false;
            broadcast(); // Seiten-Indikator (features.js) über die neue Seite informieren
            clearStatus();
            loaded = true;
        } catch (e) {
            // Routenwechsel während des Requests → kein Retry/Status für alte Route.
            if (!isCurrent(token)) return;
            if (e && e.cloudflare) {
                handleChallenge(token);
                return;
            }
            console.debug('[InfiniteScroll] Fehler beim Laden:', e);
            const reason = String((e && e.message) || e).slice(0, 60);
            if (state.retryCount < MAX_RETRIES) {
                const delay = backoffDelay(state.retryCount);
                state.retryCount++;
                setStatus(`Site is busy (${reason}) – retry in ${Math.round(delay / 1000)}s…`, 'r34-inf-error');
                state.retryTimer = setTimeout(() => { state.retryTimer = null; loadMore(); }, delay);
            } else {
                state.retryCount = 0;
                state.retryBlocked = true;
                showRetryStatus(reason);
            }
        } finally {
            if (isCurrent(token)) state.isLoading = false;
        }
        if (loaded && isCurrent(token)) {
            preloadNext(); // nächste Seite bereits im Hintergrund nachladen
            scheduleAutoContinue();
        }
    };

    const checkScrollPosition = () => {
        if (galleryOwnsPage) return;
        const info = getRouteInfo();
        if (!info.scrollable) return;
        if (info.baseUrl !== state.baseUrl) resetForRoute(info);
        ensurePageLayout();
        if (!state.hasMore || state.isLoading || state.paused || state.retryTimer ||
            state.retryBlocked || state.challengePending) return;

        const docEl = document.documentElement;
        const remaining = docEl.scrollHeight - (window.innerHeight + window.scrollY);
        if (remaining <= tuning.loadDistance) {
            if (state.fetchTimer) clearTimeout(state.fetchTimer);
            state.fetchTimer = setTimeout(() => {
                state.fetchTimer = null;
                loadMore();
            }, FETCH_DELAY_MS);
        } else if (remaining <= tuning.preloadDistance) {
            preloadNext();
        }
    };

    // Scroll-Events werden gedrosselt, gehen aber nicht verloren: der
    // Trailing-Aufruf prüft die Endposition nach dem Throttle-Fenster.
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
            state.retryBlocked = false;
            if (scrollThrottle) scrollThrottle.cancel();
        }
        broadcast();
        if (!state.paused) measureNow();
    });

    // Die Enhancer-Galerie (Sortieren/Suchen/Import) ersetzt die Favoriten-Liste
    // durch ihre eigene Darstellung aller Favoriten. Dann stoppt der Infinite
    // Scroll für diese Seite; beim nächsten Routenwechsel oder Reload läuft er
    // wieder normal (resetForRoute setzt galleryOwnsPage zurück).
    window.addEventListener(FAV_GALLERY_EVENT, () => {
        if (!getRoute().isFavoritesView) return;
        galleryOwnsPage = true;
        abortRouteWork();
    });
};

export { setupInfiniteScroll };
