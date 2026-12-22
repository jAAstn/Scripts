// Integrationsnahe Regressionstests für setupInfiniteScroll():
//   - verspätete Antworten nach SPA-Routenwechsel werden verworfen
//   - loadMore wartet auf einen laufenden Preload statt doppelt zu fetchen
//   - Trailing-Scroll-Check holt einen Aufruf im Throttle-Fenster nach
//   - automatisches Weiterladen kurzer Seiten (Auto-Continue)
//   - Punkte 10–12: Seitenblöcke + „Page N“-Trenner, Status im Content,
//     End-Karte mit „Save this search“/„Back to the top“, Cloudflare-Hinweis
// Läuft headless mit linkedom + Stubs für fetch/window/Timer-Globals.
// Lauf: node test/infinite-scroll-setup.test.mjs
import { DOMParser, parseHTML } from 'linkedom';
import { setupInfiniteScroll } from '../src/infinite-scroll.js';
import { getPageQueue } from '../src/page-queue.js';
import { FAV_GALLERY_EVENT } from '../src/core.js';

globalThis.DOMParser = DOMParser;

let pass = 0, fail = 0;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const check = (desc, actual, expected) => {
    const ok = eq(actual, expected);
    ok ? pass++ : fail++;
    console.log((ok ? '  ✓ ' : '  ✗ ') + desc + (ok ? '' : ` (erwartet ${JSON.stringify(expected)}, war ${JSON.stringify(actual)})`));
};

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const waitFor = async (desc, predicate, timeoutMs = 2000) => {
    const start = Date.now();
    while (!predicate()) {
        if (Date.now() - start > timeoutMs) throw new Error('Timeout: ' + desc);
        await wait(10);
    }
};

const LIST_URL = 'https://rule34.xxx/index.php?page=post&s=list&tags=all';
const POST_URL = 'https://rule34.xxx/index.php?page=post&s=view&id=1';

const thumbHtml = (id) =>
    `<span class="thumb" id="p${id}"><a href="index.php?page=post&amp;s=view&amp;id=${id}"><img src="//img.rule34.xxx/${id}.jpg" /></a></span>`;
const listHtml = (ids) =>
    `<!DOCTYPE html><html><body><div id="content"><div class="image-list">${ids.map(thumbHtml).join('')}</div><div id="paginator"></div></div></body></html>`;

const CHALLENGE_HTML = `<!DOCTYPE html><html><head><title>Just a moment…</title></head><body>
<div class="cf-browser-verification"><form class="challenge-form" id="challenge-form"></form></div>
</body></html>`;

const FakeCustomEvent = class {
    constructor(type, init = {}) {
        this.type = type;
        this.detail = init.detail;
    }
};
const FakeMutationObserver = class {
    constructor(callback) { this.callback = callback; }
    observe() {}
    disconnect() {}
};

const pageResponse = (ids) => ({
    ok: true,
    status: 200,
    text: async () => listHtml(ids),
});
const challengeResponse = () => ({
    ok: true,
    status: 200,
    text: async () => CHALLENGE_HTML,
});

const createEnv = (ids = ['1001']) => {
    getPageQueue().resetState();
    const { document } = parseHTML(listHtml(ids));
    const listeners = new Map();
    const windowStub = {
        innerHeight: 1000,
        scrollY: 0,
        addEventListener(type, fn) {
            if (!listeners.has(type)) listeners.set(type, []);
            listeners.get(type).push(fn);
        },
        removeEventListener(type, fn) {
            if (listeners.has(type)) listeners.set(type, listeners.get(type).filter(f => f !== fn));
        },
        dispatchEvent(event) {
            (listeners.get(event.type) || []).slice().forEach(fn => fn(event));
            return true;
        },
    };
    const env = {
        document,
        window: windowStub,
        location: { href: LIST_URL },
        scrollHeight: 10000,
        fetchCalls: [],
    };
    const emit = (type, detail) => windowStub.dispatchEvent({ type, detail });
    env.scrollTo = (scrollHeight) => {
        env.scrollHeight = scrollHeight;
        emit('scroll');
    };
    env.emit = emit;
    env.setList = (nextIds) => {
        document.querySelector('div.image-list').innerHTML = nextIds.map(thumbHtml).join('');
    };
    env.cleanup = async () => {
        // Auf eine nicht-scrollbare Route wechseln → alle Timer/Requests stoppen.
        env.location.href = POST_URL;
        emit('pushstate');
        await wait(40);
        getPageQueue().resetState();
        await wait(20);
    };

    globalThis.window = windowStub;
    globalThis.document = document;
    globalThis.location = env.location;
    globalThis.CustomEvent = FakeCustomEvent;
    globalThis.MutationObserver = FakeMutationObserver;
    const lsStore = new Map();
    globalThis.localStorage = {
        getItem: (key) => (lsStore.has(key) ? lsStore.get(key) : null),
        setItem: (key, value) => { lsStore.set(key, String(value)); },
        removeItem: (key) => { lsStore.delete(key); },
    };
    globalThis.GM_addStyle = () => {};
    globalThis.fetch = (url, init = {}) => new Promise((resolve, reject) => {
        if (init.signal) {
            if (init.signal.aborted) { reject(new Error('aborted')); return; }
            init.signal.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
        }
        env.fetchCalls.push({ url: String(url), init, resolve, reject });
    });
    Object.defineProperty(document.documentElement, 'scrollHeight', {
        get: () => env.scrollHeight,
        configurable: true,
    });
    return env;
};

const test = async (name, fn) => {
    try {
        await fn();
    } catch (error) {
        fail++;
        console.log(`  ✗ ${name}: ${error.message}`);
    }
};

console.log('setupInfiniteScroll (Regression):');

await test('Stale-Route-Antwort', async () => {
    const env = createEnv(['1001']);
    try {
        setupInfiniteScroll();
        check('Initial: kein Fetch', env.fetchCalls.length, 0);

        env.scrollTo(1100); // remaining 100 px → fetchTimer (250 ms)
        await waitFor('erster Fetch', () => env.fetchCalls.length === 1);
        const oldFetch = env.fetchCalls[0];
        check('erste Seite wird geladen (pid=42)', oldFetch.url.includes('pid=42'), true);

        env.location.href = LIST_URL + '&tags=other';
        env.setList(['2001']);
        env.emit('pushstate');
        check('Routenwechsel bricht alten Request ab', oldFetch.init.signal.aborted, true);

        oldFetch.resolve(pageResponse(['9999'])); // verspätete Antwort der alten Route
        await wait(30);
        check('alte Antwort wird nicht angehängt', !!env.document.getElementById('p9999'), false);
        check('neue Route bleibt unverändert', !!env.document.getElementById('p2001'), true);
    } finally {
        await env.cleanup();
    }
});

await test('Preload-Warten + Auto-Continue', async () => {
    const env = createEnv(['1001']);
    try {
        setupInfiniteScroll();
        env.scrollTo(2500); // remaining 1500 px → Preload (noch kein Bottom-Fetch)
        await waitFor('Preload-Fetch', () => env.fetchCalls.length === 1);
        check('Preload lädt Seite 2 (pid=42)', env.fetchCalls[0].url.includes('pid=42'), true);

        await wait(220); // Throttle-Fenster (200 ms) abwarten
        env.scrollTo(1100); // remaining 100 px → loadMore nach 250 ms
        await wait(300);
        check('kein doppelter Fetch derselben Seite', env.fetchCalls.filter(c => c.url.includes('pid=42')).length, 1);
        check('loadMore wartet auf den Preload', !!env.document.getElementById('p1002'), false);

        env.fetchCalls[0].resolve(pageResponse(['1002']));
        await waitFor('p1002 angehängt', () => !!env.document.getElementById('p1002'));
        check('Seite 2 nur einmal geladen', env.fetchCalls.filter(c => c.url.includes('pid=42')).length, 1);

        // Nach Erfolg: Preload für Seite 3 (pid=84) + Auto-Continue ohne Scroll.
        await waitFor('Preload Seite 3', () => env.fetchCalls.some(c => c.url.includes('pid=84')), 3000);
        env.fetchCalls.find(c => c.url.includes('pid=84')).resolve(pageResponse(['1003']));
        await waitFor('Auto-Continue lädt Seite 3', () => !!env.document.getElementById('p1003'), 3000);
        check('Auto-Continue hängt Seite 3 ohne Scroll an', !!env.document.getElementById('p1003'), true);
    } finally {
        await env.cleanup();
    }
});

await test('Trailing-Scroll-Check', async () => {
    const env = createEnv(['1001']);
    try {
        setupInfiniteScroll();
        await wait(220); // Throttle-Fenster nach dem Initial-Check abwarten
        env.scrollTo(10000); // remaining 9000 px → führender Check, keine Aktion
        check('führender Check ohne Aktion', env.fetchCalls.length, 0);
        env.scrollTo(1100); // innerhalb des 200-ms-Fensters → Trailing-Timer
        check('Aufruf im Throttle-Fenster nicht sofort', env.fetchCalls.length, 0);
        await waitFor('Trailing-Check löst Fetch aus', () => env.fetchCalls.length === 1, 1000);
        check('Trailing-Check lädt Seite 1 (pid=42)', env.fetchCalls[0].url.includes('pid=42'), true);
    } finally {
        await env.cleanup();
    }
});

await test('Seitenblöcke + Trenner + Status im Content', async () => {
    const env = createEnv(['1001']);
    try {
        setupInfiniteScroll();
        const content = env.document.getElementById('content');
        const status = env.document.getElementById('r34-inf-scroll-status');
        check('Status liegt im #content (nicht direkt am body)', status?.parentElement?.id, 'content');
        check('erster Block hat data-r34th-pid=0', env.document.querySelector('.image-list[data-r34th-pid="0"]') !== null, true);

        env.scrollTo(1100);
        await waitFor('Fetch Seite 2', () => env.fetchCalls.length === 1);
        env.fetchCalls[0].resolve(pageResponse(['1002']));
        await waitFor('p1002 angehängt', () => !!env.document.getElementById('p1002'));

        const block2 = env.document.querySelector('.image-list.r34th-page-block[data-r34th-pid="42"]');
        check('Seite 2 ist eigener Block mit pid=42', !!block2, true);
        check('Block 2 enthält p1002', !!block2?.querySelector('#p1002'), true);
        const dividers = Array.from(env.document.querySelectorAll('.r34th-page-divider'));
        check('2 Trenner (Page 1 + Page 2)', dividers.map(d => d.textContent), ['Page 1', 'Page 2']);
        check('Trenner Page 2 steht vor Block 2', dividers[1]?.nextElementSibling === block2, true);
        const statusNow = env.document.getElementById('r34-inf-scroll-status');
        check('Status bleibt im Content', statusNow?.parentElement?.id, 'content');
        check('Status steht nach Block 2', block2?.nextElementSibling === statusNow, true);
        check('Status ist sichtbar leer nach Erfolg', statusNow?.style.display, 'none');
        check('Content enthält alle Blöcke', content.querySelectorAll('div.image-list').length >= 2, true);
    } finally {
        await env.cleanup();
    }
});

await test('End-Karte + Save this search + Back to top', async () => {
    const env = createEnv(['1001']);
    try {
        setupInfiniteScroll();
        env.scrollTo(1100);
        await waitFor('Fetch Seite 2', () => env.fetchCalls.length === 1);
        env.fetchCalls[0].resolve(pageResponse([])); // leere letzte Seite → Ende
        await waitFor('End-Karte sichtbar', () => !!env.document.querySelector('.r34th-end-card'));

        const card = env.document.querySelector('.r34th-end-card');
        check('Titel „End of results“', card.querySelector('h3')?.textContent, 'End of results');
        check('sichtbare Post-Anzahl genannt', /1 shown/.test(card.querySelector('p')?.textContent || ''), true);
        const buttons = Array.from(card.querySelectorAll('button')).map(b => b.textContent);
        check('Save-Button vorhanden', buttons.some(t => t.includes('Save this search')), true);
        check('Back-to-top-Button vorhanden', buttons.some(t => t.includes('Back to the top')), true);
        const status = env.document.getElementById('r34-inf-scroll-status');
        check('End-Karte liegt im Content', status?.parentElement?.id, 'content');
        check('Status-Klasse r34-inf-end', status?.className, 'r34-inf-end');

        await wait(60);
        env.scrollTo(1100);
        await wait(300);
        check('kein weiterer Fetch nach dem Ende', env.fetchCalls.length, 1);
    } finally {
        await env.cleanup();
    }
});

await test('Parken + Wiederherstellen über IntersectionObserver', async () => {
    const observers = [];
    class FakeIntersectionObserver {
        constructor(cb) { this.cb = cb; this.targets = new Set(); observers.push(this); }
        observe(target) { this.targets.add(target); }
        disconnect() { this.targets.clear(); }
    }
    globalThis.IntersectionObserver = FakeIntersectionObserver;
    const env = createEnv(['1001']);
    try {
        setupInfiniteScroll();
        env.scrollTo(1100);
        await waitFor('Fetch Seite 2', () => env.fetchCalls.length === 1);
        env.fetchCalls[0].resolve(pageResponse(['1002']));
        await waitFor('p1002 angehängt', () => !!env.document.getElementById('p1002'));

        const block2 = env.document.querySelector('.image-list.r34th-page-block[data-r34th-pid="42"]');
        const observer = observers[0];
        check('Block 2 wird vom Observer beobachtet', observer.targets.has(block2), true);
        block2.getBoundingClientRect = () => ({ height: 200 });

        observer.cb([{ target: block2, isIntersecting: true }]);
        check('nah → noch nicht geparkt', block2.dataset.r34thParked, undefined);
        observer.cb([{ target: block2, isIntersecting: false }]);
        check('weit weg → Block geparkt', block2.dataset.r34thParked, '1');
        check('Höhe bleibt stehen (200px)', block2.style.height, '200px');
        check('Kinder/Bilder aus dem DOM entfernt', block2.querySelectorAll('img').length, 0);

        observer.cb([{ target: block2, isIntersecting: true }]);
        check('wieder nah → Block wiederhergestellt', block2.dataset.r34thParked, undefined);
        check('Höhe freigegeben', block2.style.height, '');
        check('Bild wieder da', block2.querySelector('img')?.getAttribute('src'), '//img.rule34.xxx/1002.jpg');
    } finally {
        delete globalThis.IntersectionObserver;
        await env.cleanup();
    }
});

await test('Geparkter erster Block + Routenwechsel', async () => {
    const observers = [];
    class FakeIntersectionObserver {
        constructor(cb) { this.cb = cb; this.targets = new Set(); observers.push(this); }
        observe(target) { this.targets.add(target); }
        disconnect() { this.targets.clear(); }
    }
    globalThis.IntersectionObserver = FakeIntersectionObserver;
    const env = createEnv(['1001']);
    try {
        setupInfiniteScroll();
        const firstBlock = env.document.querySelector('div.image-list');
        const observer = observers[0];
        firstBlock.getBoundingClientRect = () => ({ height: 150 });
        observer.cb([{ target: firstBlock, isIntersecting: true }]);
        observer.cb([{ target: firstBlock, isIntersecting: false }]);
        check('erster Block geparkt', firstBlock.dataset.r34thParked, '1');
        check('erster Block mit fester Höhe', firstBlock.style.height, '150px');

        // In-place-Listenwechsel + neue Route: Block muss wiederhergestellt und
        // von Park-Zustand/Höhe befreit werden (nicht leer stehen bleiben).
        env.location.href = LIST_URL + '&tags=other';
        env.emit('pushstate');
        check('Routenwechsel hebt Parkung auf', firstBlock.dataset.r34thParked, undefined);
        check('feste Höhe entfernt', firstBlock.style.height, '');
        check('Park-Klasse entfernt', firstBlock.classList.contains('r34th-page-parked'), false);
        check('Inhalt des ersten Blocks wiederhergestellt', !!firstBlock.querySelector('#p1001'), true);

        env.setList(['3001']);
        check('neue Liste nach Swap vorhanden', !!env.document.getElementById('p3001'), true);
        check('keine feste Höhe nach Swap', firstBlock.style.height, '');
    } finally {
        delete globalThis.IntersectionObserver;
        await env.cleanup();
    }
});

await test('Tuning: eigene Preload-Distanz, Trenner aus, Parken aus', async () => {
    const observers = [];
    class FakeIntersectionObserver {
        constructor(cb) { this.cb = cb; this.targets = new Set(); observers.push(this); }
        observe(target) { this.targets.add(target); }
        disconnect() { this.targets.clear(); }
    }
    globalThis.IntersectionObserver = FakeIntersectionObserver;
    const env = createEnv(['1001']);
    try {
        localStorage.setItem('r34_scroll_tuning', JSON.stringify({
            loadDistance: 600, preloadDistance: 4000, parkDistance: 5000,
            parkEnabled: false, pageDividers: false,
        }));
        setupInfiniteScroll();
        check('Dividers aus: kein initialer Trenner', env.document.querySelectorAll('.r34th-page-divider').length, 0);
        check('Parken aus: kein IntersectionObserver', observers.length, 0);
        await wait(220); // Throttle-Fenster nach dem Initial-Check abwarten
        env.scrollTo(4000); // remaining 3000 px → Default wäre 2200, hier aber 4000 → Preload
        await waitFor('Preload mit eigener Distanz', () => env.fetchCalls.length === 1);
        check('Preload lädt Seite 2 (pid=42)', env.fetchCalls[0].url.includes('pid=42'), true);
        env.fetchCalls[0].resolve(pageResponse(['1002']));
        await wait(220);
        check('Preload hängt noch nichts an', !!env.document.getElementById('p1002'), false);
        env.scrollTo(1500); // remaining 500 px → loadMore nutzt den Preload
        await waitFor('p1002 angehängt', () => !!env.document.getElementById('p1002'));
        check('kein doppelter Fetch für Seite 2', env.fetchCalls.filter(c => c.url.includes('pid=42')).length, 1);
        check('Dividers aus: auch nach Seite 2 kein Trenner', env.document.querySelectorAll('.r34th-page-divider').length, 0);
        check('Parken aus: weiterhin kein Observer', observers.length, 0);
    } finally {
        delete globalThis.IntersectionObserver;
        await env.cleanup();
    }
});

await test('Tuning: eigene Lade-Distanz (statt 600 px)', async () => {
    const env = createEnv(['1001']);
    try {
        localStorage.setItem('r34_scroll_tuning', JSON.stringify({
            loadDistance: 1500, preloadDistance: 0, parkEnabled: false, pageDividers: true,
        }));
        setupInfiniteScroll();
        await wait(220);
        env.scrollTo(3000); // remaining 2000 px → über 1500, kein Fetch
        await wait(300);
        check('2000 px übrig → noch kein Fetch', env.fetchCalls.length, 0);
        env.scrollTo(2500); // remaining 1500 px → Lade-Schwelle erreicht
        await waitFor('Fetch über eigene Lade-Distanz', () => env.fetchCalls.length === 1);
        check('lädt Seite 2 (pid=42)', env.fetchCalls[0].url.includes('pid=42'), true);
        env.fetchCalls[0].resolve(pageResponse(['1002']));
        await waitFor('p1002 angehängt', () => !!env.document.getElementById('p1002'));
        check('Dividers an: Trenner Page 1 + Page 2', env.document.querySelectorAll('.r34th-page-divider').length, 2);
    } finally {
        await env.cleanup();
    }
});

await test('Challenge beim Vorladen → Inline-Hinweis + Resume', async () => {
    const env = createEnv(['1001']);
    try {
        setupInfiniteScroll();
        env.scrollTo(2500); // remaining 1500 px → Preload Seite 2
        await waitFor('Preload-Fetch', () => env.fetchCalls.length === 1);
        env.fetchCalls[0].resolve(challengeResponse());
        await waitFor('Inline-Hinweis nach Preload-Challenge', () => !!env.document.querySelector('.r34th-cf-inline'));
        check('Queue ist pausiert', getPageQueue().isPaused(), true);
        check('noch kein Scroll-Fetch', env.fetchCalls.length, 1);

        getPageQueue().markCloudflarePassed();
        env.emit('r34th:cf-passed');
        await wait(40);
        check('Inline-Hinweis verschwindet nach Lösung', !!env.document.querySelector('.r34th-cf-inline'), false);
        check('Weiterladen wurde angestoßen', getPageQueue().getState().queued > 0 || env.fetchCalls.length > 1, true);
    } finally {
        await env.cleanup();
    }
});

await test('Cloudflare-Check → Pause + Inline-Hinweis', async () => {
    const env = createEnv(['1001']);
    try {
        setupInfiniteScroll();
        env.scrollTo(1100);
        await waitFor('Fetch Seite 2', () => env.fetchCalls.length === 1);
        env.fetchCalls[0].resolve(challengeResponse());
        await waitFor('Cloudflare-Hinweis sichtbar', () => !!env.document.querySelector('.r34th-cf-inline'));

        const notice = env.document.querySelector('.r34th-cf-inline');
        check('Hinweistext vorhanden', /Cloudflare check/.test(notice.textContent), true);
        check('Solve-Knopf vorhanden', /Solve check/.test(notice.querySelector('button')?.textContent || ''), true);
        check('Warteschlange ist pausiert', getPageQueue().isPaused(), true);
        check('Status liegt im Content', env.document.getElementById('r34-inf-scroll-status')?.parentElement?.id, 'content');
    } finally {
        await env.cleanup();
    }
});

await test('Favoriten-URL: Seiten nachladen, Enhancer-Galerie stoppt, Routenwechsel lädt wieder', async () => {
    const env = createEnv(['1001']);
    try {
        env.location.href = 'https://rule34.xxx/index.php?page=favorites&s=view&id=440104';
        setupInfiniteScroll();
        await wait(220);
        env.scrollTo(1100);
        await waitFor('Fetch auf Favoriten-URL', () => env.fetchCalls.length === 1);
        check('Favoriten-URL lädt Seite 2 mit pid=50', env.fetchCalls[0].url.includes('pid=50'), true);
        env.fetchCalls[0].resolve(pageResponse(['1002']));
        await waitFor('p1002 auf Favoriten angehängt', () => !!env.document.getElementById('p1002'));
        check('Favoriten: Trenner Page 1 + Page 2', env.document.querySelectorAll('.r34th-page-divider').length, 2);

        env.emit(FAV_GALLERY_EVENT);
        await wait(20);
        check('Handoff entfernt Trenner', env.document.querySelectorAll('.r34th-page-divider').length, 0);
        const before = env.fetchCalls.length;
        env.setList(['5001']);
        await wait(220);
        env.scrollTo(1100);
        await wait(350);
        check('Nach Handoff kein weiterer Fetch', env.fetchCalls.length, before);

        env.location.href = 'https://rule34.xxx/index.php?page=favorites&s=view&id=5598646';
        env.setList(['6001']);
        env.emit('pushstate');
        await wait(50);
        env.scrollTo(1100);
        await waitFor('Fetch nach Favoriten-Routenwechsel', () => env.fetchCalls.length > before, 2000);
        const lastUrl = env.fetchCalls[env.fetchCalls.length - 1].url;
        check('Routenwechsel lädt wieder mit pid=50', lastUrl.includes('pid=50'), true);
        check('Routenwechsel nutzt die neue Favoriten-URL', lastUrl.includes('id=5598646'), true);
    } finally {
        await env.cleanup();
    }
});

console.log(`\nErgebnis: ${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
