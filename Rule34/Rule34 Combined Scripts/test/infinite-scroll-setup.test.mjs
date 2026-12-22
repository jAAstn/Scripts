// Integrationsnahe Regressionstests für setupInfiniteScroll() (Punkte 1, 3, 5
// der Analyse): verspätete Antworten nach SPA-Routenwechsel werden verworfen,
// loadMore wartet auf einen laufenden Preload statt doppelt zu fetchen, und der
// Trailing-Scroll-Check holt einen Aufruf im Throttle-Fenster nach. Dazu kommt
// das automatische Weiterladen kurzer Seiten (Auto-Continue).
// Läuft headless mit linkedom + Stubs für fetch/window/Timer-Globals.
// Lauf: node test/infinite-scroll-setup.test.mjs
import { DOMParser, parseHTML } from 'linkedom';
import { setupInfiniteScroll } from '../src/infinite-scroll.js';

globalThis.DOMParser = DOMParser;

let pass = 0, fail = 0;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const check = (desc, actual, expected) => {
    const ok = eq(actual, expected);
    ok ? pass++ : fail++;
    console.log((ok ? '  ✓ ' : '  ✗ ') + desc + (ok ? '' : ` (erwartet ${JSON.stringify(expected)}, war ${JSON.stringify(actual)})`));
};

const wait = (ms) => new Promise(resolve => setTimeout(resolve, ms));
const waitFor = async (desc, predicate, timeoutMs = 1500) => {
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

const createEnv = (ids = ['1001']) => {
    const { document } = parseHTML(listHtml(ids));
    const listeners = new Map();
    const windowStub = {
        innerHeight: 1000,
        scrollY: 0,
        addEventListener(type, fn) {
            if (!listeners.has(type)) listeners.set(type, []);
            listeners.get(type).push(fn);
        },
        dispatchEvent(event) {
            (listeners.get(event.type) || []).forEach(fn => fn(event));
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
    env.cleanup = () => {
        // Auf eine nicht-scrollbare Route wechseln → alle Timer/Requests stoppen.
        env.location.href = POST_URL;
        emit('pushstate');
    };

    globalThis.window = windowStub;
    globalThis.document = document;
    globalThis.location = env.location;
    globalThis.CustomEvent = FakeCustomEvent;
    globalThis.MutationObserver = FakeMutationObserver;
    globalThis.GM_addStyle = () => {};
    globalThis.fetch = (url, init = {}) => new Promise((resolve, reject) => {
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
        env.cleanup();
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
        await waitFor('Preload Seite 3', () => env.fetchCalls.some(c => c.url.includes('pid=84')));
        env.fetchCalls.find(c => c.url.includes('pid=84')).resolve(pageResponse(['1003']));
        await waitFor('Auto-Continue lädt Seite 3', () => !!env.document.getElementById('p1003'), 1500);
        check('Auto-Continue hängt Seite 3 ohne Scroll an', !!env.document.getElementById('p1003'), true);
    } finally {
        env.cleanup();
    }
});

await test('Trailing-Scroll-Check', async () => {
    const env = createEnv(['1001']);
    try {
        setupInfiniteScroll();
        env.scrollTo(10000); // remaining 9000 px → führender Check, keine Aktion
        check('führender Check ohne Aktion', env.fetchCalls.length, 0);
        env.scrollTo(1100); // innerhalb des 200-ms-Fensters → Trailing-Timer
        check('Aufruf im Throttle-Fenster nicht sofort', env.fetchCalls.length, 0);
        await waitFor('Trailing-Check löst Fetch aus', () => env.fetchCalls.length === 1, 1000);
        check('Trailing-Check lädt Seite 1 (pid=42)', env.fetchCalls[0].url.includes('pid=42'), true);
    } finally {
        env.cleanup();
    }
});

console.log(`\nErgebnis: ${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
