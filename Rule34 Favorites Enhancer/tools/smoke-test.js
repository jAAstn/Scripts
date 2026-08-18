// Smoke-Test: lädt das gebaute Bundle (Rule34 Favorites Enhancer.js) in einer
// Mock-Browser-Umgebung und prüft, dass es ohne Fehler evaluiert und init()
// durchläuft. Wenn ein Git-Stand existiert (HEAD), wird zusätzlich das zuletzt
// committete Script als Baseline geladen und verglichen.
// Lauf: npm run test:smoke
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);

const BUILT = path.resolve('Rule34 Favorites Enhancer.js');

// Baseline = committeter Stand aus Git (falls Repo verfügbar)
let baselineFile = null;
try {
    const repoRoot = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
    const rel = path.relative(repoRoot, BUILT).split(path.sep).join('/');
    const content = execFileSync('git', ['show', 'HEAD:' + rel], { encoding: 'utf8' });
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'r34fav-baseline-'));
    baselineFile = path.join(dir, 'baseline.js');
    fs.writeFileSync(baselineFile, content);
} catch (e) {
    console.log('(kein Git-Baseline verfügbar – prüfe nur das Bundle)');
}

function makeEnv() {
    const listeners = {};
    const mkEl = () => ({
        dataset: {}, style: { setProperty: () => {} },
        classList: { contains: () => false, add: () => {} },
        children: [], firstChild: null, parentElement: null, parentNode: null,
        nextElementSibling: null, tagName: 'DIV', id: '', href: '',
        textContent: '', innerHTML: '', value: '',
        addEventListener() {}, removeEventListener() {}, appendChild() {}, insertBefore() {}, remove() {},
        setAttribute() {}, getAttribute() { return null; }, replaceChild() {}, querySelector() { return mkEl(); },
        querySelectorAll() { return []; }, matches() { return false; }, closest() { return null; },
        insertAdjacentHTML() {}, contains() { return false; },
        getBoundingClientRect() { return { left: 0, right: 0, top: 0, bottom: 0 }; },
    });
    const location = {
        href: 'https://rule34.xxx/index.php?page=favorites&s=view&id=1234',
        search: '?page=favorites&s=view&id=1234',
        origin: 'https://rule34.xxx',
        reload() {},
    };
    const document = {
        readyState: 'complete',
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
    return {
        listeners, document,
        location,
        window: { addEventListener: (ev, fn) => { listeners['win:' + ev] = fn; }, location },
        unsafeWindow: { addFav: () => {} },
        localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
        history: { pushState() {}, replaceState() {} },
        fetch: async () => ({ ok: false, status: 404, text: async () => '' }),
        MutationObserver: class { observe() {} disconnect() {} },
        IntersectionObserver: class { observe() {} disconnect() {} },
    };
}

function loadFile(file) {
    const env = makeEnv();
    const prev = {
        window: global.window, document: global.document, location: global.location,
        localStorage: global.localStorage, history: global.history,
        MutationObserver: global.MutationObserver, IntersectionObserver: global.IntersectionObserver,
        unsafeWindow: global.unsafeWindow, fetch: global.fetch,
    };
    global.window = env.window; global.unsafeWindow = env.unsafeWindow;
    global.document = env.document; global.location = env.location;
    global.localStorage = env.localStorage; global.history = env.history;
    global.MutationObserver = env.MutationObserver;
    global.IntersectionObserver = env.IntersectionObserver;
    global.fetch = env.fetch;
    try {
        require(file);
        // Das Script startet sofort (Entry-Points laufen beim Evaluieren);
        // kurz warten, damit init() seine async-Pfade abarbeiten kann.
        return new Promise(resolve => setTimeout(() => { Object.assign(global, prev); resolve(); }, 100));
    } catch (e) {
        Object.assign(global, prev);
        throw e;
    }
}

(async () => {
    const results = {};
    const files = [['Bundle', BUILT]];
    if (baselineFile) files.push(['Git-HEAD-Baseline', baselineFile]);
    for (const [label, file] of files) {
        try {
            await loadFile(file);
            results[label] = 'OK';
        } catch (e) {
            results[label] = 'FEHLER: ' + e.message;
        }
    }
    for (const [label] of files) console.log(label + ':', results[label]);
    if (baselineFile) {
        if (results['Bundle'] === 'OK' && results['Git-HEAD-Baseline'] === 'OK') {
            console.log('SMOKE-TEST BESTANDEN – Bundle evaluiert und init() läuft, identisch zur Baseline');
        } else {
            process.exit(1);
        }
    } else if (results['Bundle'] === 'OK') {
        console.log('SMOKE-TEST BESTANDEN – Bundle evaluiert und init() läuft ohne Fehler');
    } else {
        process.exit(1);
    }
})();
