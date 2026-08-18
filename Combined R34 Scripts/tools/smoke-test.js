// Smoke-Test: lädt Original-Einzeldatei UND gebautes Bundle in einer Mock-Umgebung
// und vergleicht, ob beide ohne Fehler evaluieren und init() durchlaufen.
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

function makeEnv() {
    const listeners = {};
    const mkEl = () => {
        const el = {
            dataset: {}, style: {}, classList: { contains: () => false, add: () => {} },
            children: [], firstChild: null, parentElement: null, parentNode: null,
            nextElementSibling: null, tagName: 'DIV', id: '', href: 'https://rule34.xxx/index.php?page=post&s=list&tags=all',
            textContent: '', innerHTML: '', value: '',
            addEventListener() {}, removeEventListener() {}, appendChild() {}, insertBefore() {}, remove() {},
            setAttribute() {}, getAttribute() { return null; }, replaceChild() {}, querySelector() { return mkEl(); },
            querySelectorAll() { return []; }, matches() { return false; }, closest() { return null; },
            insertAdjacentHTML() {}, contains() { return false; }, getBoundingClientRect() { return { left: 0, right: 0, top: 0, bottom: 0 }; },
        };
        return el;
    };
    const document = {
        readyState: 'loading',
        cookie: '',
        documentElement: mkEl(),
        head: mkEl(),
        body: mkEl(),
        createElement: () => mkEl(),
        getElementById: () => mkEl(),
        querySelector: () => mkEl(),
        querySelectorAll: () => [],
        addEventListener: (ev, fn) => { listeners[ev] = fn; },
    };
    const location = { href: 'https://rule34.xxx/index.php?page=post&s=list&tags=all', origin: 'https://rule34.xxx' };
    const storage = () => ({ getItem: () => null, setItem: () => {}, removeItem: () => {} });
    return {
        listeners, document, location,
        window: { addEventListener: (ev, fn) => { listeners['win:' + ev] = fn; } },
        unsafeWindow: {},
        localStorage: storage(), sessionStorage: storage(),
        history: { pushState() {}, replaceState() {} },
        MutationObserver: class { observe() {} disconnect() {} },
        GM_getValue: () => null, GM_setValue: () => {},
        GM: { getValue: async () => null, setValue: async () => {}, xmlHttpRequest: () => {} },
        GM_addStyle: () => {}, GM_registerMenuCommand: () => {},
        requestIdleCallback: undefined,
    };
}

function loadFile(file) {
    const env = makeEnv();
    const prev = {
        window: global.window, document: global.document, location: global.location,
        localStorage: global.localStorage, history: global.history,
        MutationObserver: global.MutationObserver, URL: global.URL,
        unsafeWindow: global.unsafeWindow,
    };
    global.window = env.window; global.unsafeWindow = env.unsafeWindow;
    global.document = env.document; global.location = env.location;
    global.localStorage = env.localStorage; global.history = env.history;
    global.MutationObserver = env.MutationObserver;
    global.GM_getValue = env.GM_getValue; global.GM_setValue = env.GM_setValue;
    global.GM = env.GM; global.GM_addStyle = env.GM_addStyle;
    global.GM_registerMenuCommand = env.GM_registerMenuCommand;
    global.requestIdleCallback = undefined;
    try {
        require(path.resolve(file));
        // init() auslösen (readyState war 'loading') – Globals bleiben installiert,
        // bis init() durchgelaufen ist (sonst wäre location/document undefined).
        return new Promise(resolve => {
            env.listeners['DOMContentLoaded']();
            setTimeout(() => { Object.assign(global, prev); resolve(); }, 50);
        });
    } catch (e) {
        Object.assign(global, prev);
        throw e;
    }
}

(async () => {
    const results = {};
    for (const [label, file] of [['Original', 'Combined R34 Scripts++.js'], ['Bundle', 'dist/Combined R34 Scripts++.js']]) {
        try {
            await loadFile(file);
            results[label] = 'OK';
        } catch (e) {
            results[label] = 'FEHLER: ' + e.message + ' @ ' + (e.stack || '').split('\n')[1];
        }
    }
    console.log('Original:', results['Original']);
    console.log('Bundle  :', results['Bundle']);
    if (results['Original'] !== 'OK' || results['Bundle'] !== 'OK') process.exit(1);
    console.log('SMOKE-TEST BESTANDEN – beide Dateien evaluieren und init() laufen ohne Fehler');
})();
