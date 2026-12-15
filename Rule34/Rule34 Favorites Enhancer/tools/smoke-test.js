// Smoke-Test: lädt das gebaute Bundle (Rule34 Favorites Enhancer.js) in einer
// Mock-Browser-Umgebung und prüft, dass es ohne Fehler evaluiert und init()
// durchläuft. Wenn ein Git-Stand existiert (HEAD), wird zusätzlich das zuletzt
// committete Script als Baseline geladen und verglichen.
//
// Zusätzlich spielt der Scan-Flow-Test (runScanFlow) den kompletten
// Favoriten-Scan durch: getFavoritesCount (gemocktes Profil-HTML) →
// searchAllPages (gemockte Favoriten-Seite) → saveAllImagesToIndexedDB
// (gemockte IndexedDB) → renderResultsToGalleryChunked (gemockter DOM).
// Lauf: npm run test:smoke
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const BUILT = path.resolve('Rule34 Favorites Enhancer.js');

// Globale, die pro Env getauscht/restauriert werden
const GLOBALS = ['window', 'document', 'location', 'localStorage', 'history',
    'MutationObserver', 'IntersectionObserver', 'unsafeWindow', 'fetch',
    'indexedDB', 'DOMParser', 'alert', 'confirm', 'Blob', 'URL'];

// Node-URL mit Blob-Unterstützung für den lokalen Export.
class MockURL extends URL {
    static createObjectURL() { return 'blob:r34-smoke'; }
    static revokeObjectURL() {}
}

async function withEnv(env, fn) {
    const prev = {};
    for (const k of GLOBALS) { prev[k] = global[k]; global[k] = env[k]; }
    try {
        const result = await fn();
        // Fire-and-forget-Async (z. B. Cache-Panel nach Scan/Import) läuft nach
        // dem Rückgabewert weiter und braucht document/localStorage noch.
        await new Promise(resolve => setTimeout(resolve, 50));
        return result;
    } finally {
        for (const k of GLOBALS) global[k] = prev[k];
    }
}

async function waitFor(cond, timeoutMs, label) {
    const start = Date.now();
    while (Date.now() - start < timeoutMs) {
        if (cond()) return;
        await new Promise(resolve => setTimeout(resolve, 25));
    }
    throw new Error(label + ': Timeout nach ' + timeoutMs + 'ms');
}

// Baseline = committeter Stand aus Git (falls Repo verfügbar)
let baselineFile = null;
try {
    const repoRoot = execFileSync('git', ['rev-parse', '--show-toplevel'], { encoding: 'utf8' }).trim();
    const rel = path.relative(repoRoot, BUILT).split(path.sep).join('/');
    const content = execFileSync('git', ['show', 'HEAD:' + rel], { encoding: 'utf8' });
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'r34fav-baseline-'));
    baselineFile = path.join(dir, 'baseline.js');
    fs.writeFileSync(baselineFile, content);
} catch {
    console.log('(kein Git-Baseline verfügbar – prüfe nur das Bundle)');
}

// ── Basis-Env (nur Evaluierung + init(), wie bisher) ────────────────────────
function makeBaseEnv() {
    const listeners = {};
    const mkEl = () => ({
        dataset: {}, style: { setProperty: () => {} },
        classList: { contains: () => false, add: () => {} },
        children: [], firstChild: null, parentElement: null, parentNode: null,
        nextElementSibling: null, tagName: 'DIV', id: '', href: '',
        textContent: '', innerHTML: '', value: '',
        addEventListener() {}, removeEventListener() {}, appendChild() {}, insertBefore() {}, remove() {},
        click() {},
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
    const emptyDb = {
        objectStoreNames: { contains: () => true },
        transaction() {
            return {
                objectStore: () => ({
                    get: () => {
                        const req = { result: undefined, onsuccess: null, onerror: null };
                        queueMicrotask(() => req.onsuccess?.());
                        return req;
                    },
                }),
            };
        },
    };
    const emptyIndexedDB = {
        open() {
            const req = { result: emptyDb, onsuccess: null, onerror: null, onupgradeneeded: null };
            queueMicrotask(() => req.onsuccess?.());
            return req;
        },
    };
    class DOMParser {
        parseFromString() {
            return {
                querySelectorAll: sel => sel === 'a'
                    ? [{ href: 'https://rule34.xxx/index.php?page=favorites&s=view&id=1234', textContent: 'Favorites: 50' }]
                    : [],
            };
        }
    }

    return {
        listeners, document,
        location,
        window: { addEventListener: (ev, fn) => { listeners['win:' + ev] = fn; }, location },
        unsafeWindow: { addFav: () => {} },
        localStorage: { getItem: () => null, setItem: () => {}, removeItem: () => {} },
        history: { pushState() {}, replaceState() {} },
        indexedDB: emptyIndexedDB,
        fetch: async () => ({ ok: true, status: 200, text: async () => '<a href="https://rule34.xxx/index.php?page=favorites&s=view&id=1234">Favorites: 50</a>' }),
        DOMParser,
        MutationObserver: class { observe() {} disconnect() {} },
        IntersectionObserver: class { observe() {} disconnect() {} },
        alert: () => {},
        confirm: () => true,
        Blob: class { constructor(parts) { this.parts = parts; } },
        URL: MockURL,
    };
}

function loadFile(file, env) {
    return withEnv(env, async () => {
        // vm.runInThisContext statt require(): das Bundle ist eine IIFE ohne
        // Exports; require() würde es im Modul-Cache halten und bei einer
        // zweiten Ausführung (Scan-Flow) nicht erneut ausführen.
        vm.runInThisContext(fs.readFileSync(file, 'utf8'), { filename: file });
        // Das Script startet sofort (Entry-Points laufen beim Evaluieren);
        // kurz warten, damit init() seine async-Pfade abarbeiten kann.
        await new Promise(resolve => setTimeout(resolve, 100));
    });
}

// ── Scan-Flow-Env: gemocktes fetch/IndexedDB/DOMParser mit echten Daten ─────
const PROFILE_HTML = '<html><body><a href="https://rule34.xxx/index.php?page=favorites&s=view&id=1234">Favorites: 50</a></body></html>';
const FAV_HTML = '<html><body><div class="image-list">'
    + '<span class="thumb"><a href="index.php?page=post&s=view&id=1"><img src="https://img.rule34.xxx/1/thumb_1.jpg?1"></a></span>'
    + '<span class="thumb"><a href="index.php?page=post&s=view&id=2"><img src="https://img.rule34.xxx/2/thumb_2.jpg?2"></a></span>'
    + '</div></body></html>';

function makeScanEnv(options = {}) {
    const {
        profileFails = false,
        cachedImages = null,
        pagerMaxPid = null,
        firstThumbId = null,
        savedUserId = null,
        prevFavCount = null,
        driveFileList = null,
        driveExport = null,
    } = options;
    const storage = new Map();      // localStorage-Backing
    const idbStore = new Map();     // IndexedDB-Backing
    const elements = [];            // alle per createElement erzeugten Elemente
    let galleryInsertCount = 0;
    let profileFetches = 0;
    let favoritesFetches = 0;
    let driveUploadBody = '';

    if (savedUserId !== null) storage.set('userId', JSON.stringify(String(savedUserId)));
    if (prevFavCount !== null) storage.set('prevFavCount', JSON.stringify(prevFavCount));
    if (cachedImages) {
        idbStore.set('allImagesPayload', {
            version: 4,
            userId: savedUserId === null ? '1234' : String(savedUserId),
            updatedAt: Date.now(),
            images: cachedImages,
        });
    }

    const mkEl = (tag = 'DIV') => {
        const el = {
            dataset: {}, style: {},
            classList: { contains: () => false, add: () => {} },
            children: [], firstChild: null, parentElement: null, parentNode: null,
            nextElementSibling: null, tagName: tag, id: '', href: '', src: '',
            title: '', alt: '', border: '', loading: '', decoding: '', referrerPolicy: '',
            textContent: '', value: '', disabled: false, opacity: '', cursor: '', display: '',
            addEventListener() {}, removeEventListener() {}, appendChild() {}, insertBefore() {}, remove() {},
            click() {},
            setAttribute() {}, getAttribute() { return null; }, replaceChild() {},
            querySelector() { return null; }, querySelectorAll() { return []; },
            matches() { return false; }, closest() { return null; },
            insertAdjacentHTML() {}, contains() { return false; },
            getBoundingClientRect() { return { left: 0, right: 0, top: 0, bottom: 0 }; },
        };
        elements.push(el);
        return el;
    };

    const getElementById = (id) => {
        const found = elements.find(e => e.id === id);
        if (found) return found;
        const el = mkEl();
        el.id = id;
        return el;
    };

    // #content > div.image-list – die Zielgalerie von renderResultsToGalleryChunked
    const gallery = {
        dataset: {}, style: {},
        classList: { contains: () => false, add: () => {} },
        tagName: 'DIV', id: 'gallery',
        textContent: '', innerHTML: '',
        appendChild() {}, remove() {},
        insertBefore() { galleryInsertCount++; },
        querySelector() { return null; }, querySelectorAll() { return []; },
        matches() { return false; }, closest() { return null; },
        getAttribute() { return null; }, setAttribute() {},
        addEventListener() {}, removeEventListener() {},
        contains() { return false; },
    };

    const location = {
        href: 'https://rule34.xxx/index.php?page=favorites&s=view&id=1234',
        search: '?page=favorites&s=view&id=1234',
        origin: 'https://rule34.xxx',
        reload() {},
    };
    const document = {
        readyState: 'complete',
        cookie: '',
        visibilityState: 'visible',
        baseURI: 'https://rule34.xxx/',
        documentElement: mkEl(),
        head: mkEl(),
        body: mkEl(),
        createElement: (tag) => mkEl(tag),
        createDocumentFragment: () => ({ appendChild() {}, insertBefore() {} }),
        getElementById,
        querySelector: (sel) => {
            if (sel === '#content > div.image-list') return gallery;
            // init() liest die erste Thumb-ID direkt aus der aktuellen Seite.
            if (sel === '.thumb img' && firstThumbId !== null) {
                return { parentElement: { href: `index.php?page=post&s=view&id=${firstThumbId}` } };
            }
            return null;
        },
        querySelectorAll: (sel) => {
            // Pagination-Quelle: der Anker mit dem höchsten pid.
            if (typeof sel === 'string' && sel.includes('pid=') && pagerMaxPid !== null) {
                return [{
                    getAttribute: (name) => (name === 'onclick'
                        ? `document.location='?page=favorites&s=view&id=1234&pid=${pagerMaxPid}'; return false;`
                        : null),
                }];
            }
            if (sel === '.thumb img[src]' && firstThumbId !== null) {
                return [{ src: 'https://img.rule34.xxx/1/thumb_1.jpg?1', closest: () => ({ href: `index.php?page=post&s=view&id=${firstThumbId}` }) }];
            }
            return [];
        },
        addEventListener() {},
    };

    // IndexedDB-Mock (in-memory): open → transaction → objectStore (put/get)
    const fakeDb = {
        objectStoreNames: { contains: () => true },
        createObjectStore() {},
        transaction() {
            const tx = {
                objectStore: () => ({
                    put: (val, key) => { idbStore.set(key, val); },
                    delete: (key) => { idbStore.delete(key); },
                    get: (key) => {
                        const req = { onsuccess: null, onerror: null, result: idbStore.get(key) };
                        queueMicrotask(() => req.onsuccess && req.onsuccess());
                        return req;
                    },
                }),
                oncomplete: null, onerror: null, onabort: null,
            };
            queueMicrotask(() => tx.oncomplete && tx.oncomplete());
            return tx;
        },
    };
    const indexedDB = {
        open() {
            const req = { result: fakeDb, error: null, onupgradeneeded: null, onsuccess: null, onerror: null };
            queueMicrotask(() => {
                if (req.onupgradeneeded) req.onupgradeneeded({ target: { result: fakeDb } });
                if (req.onsuccess) req.onsuccess();
            });
            return req;
        },
    };

    // DOMParser-Mock: liefert je nach HTML einen Profil- oder Favoriten-Doc
    class DOMParser {
        parseFromString(html) {
            if (html.includes('page=favorites&s=view&id=') && html.includes('Favorites:')) {
                return {
                    querySelectorAll: (sel) => sel === 'a'
                        ? [{ href: 'https://rule34.xxx/index.php?page=favorites&s=view&id=1234', textContent: 'Favorites: 50' }]
                        : [],
                    querySelector: () => null,
                };
            }
            const imgs = [
                { src: 'https://img.rule34.xxx/1/thumb_1.jpg?1', closest: () => ({ href: 'index.php?page=post&s=view&id=1' }), getAttribute: (a) => (a === 'src' ? 'https://img.rule34.xxx/1/thumb_1.jpg?1' : null) },
                { src: 'https://img.rule34.xxx/2/thumb_2.jpg?2', closest: () => ({ href: 'index.php?page=post&s=view&id=2' }), getAttribute: (a) => (a === 'src' ? 'https://img.rule34.xxx/2/thumb_2.jpg?2' : null) },
            ];
            return {
                querySelectorAll: (sel) => (sel === '.thumb img[src]' ? imgs : []),
                querySelector: (sel) => (sel === '.thumb img[src]' ? imgs[0] : null),
            };
        }
    }

    return {
        window: { addEventListener() {}, location },
        document,
        location,
        unsafeWindow: { addFav: () => {} },
        localStorage: {
            getItem: (k) => (storage.has(k) ? storage.get(k) : null),
            setItem: (k, v) => storage.set(k, String(v)),
            removeItem: (k) => storage.delete(k),
        },
        history: { pushState() {}, replaceState() {} },
        fetch: async (url, options = {}) => {
            if (String(url).includes('googleapis.com/upload/drive')) {
                driveUploadBody = typeof options.body === 'string' ? options.body : '';
                const nameMatch = driveUploadBody.match(/"name":"([^"]+)"/);
                const uploaded = {
                    id: 'upload-1',
                    name: nameMatch ? nameMatch[1] : 'export.json',
                    size: String(driveUploadBody.length),
                };
                return {
                    ok: true, status: 200, headers: { get: () => null },
                    text: async () => JSON.stringify(uploaded),
                    json: async () => uploaded,
                };
            }
            if (String(url).includes('googleapis.com/drive')) {
                const target = String(url);
                if (target.includes('alt=media')) {
                    const payload = driveExport || { images: [] };
                    return {
                        ok: true, status: 200, headers: { get: () => null },
                        text: async () => JSON.stringify(payload),
                        json: async () => payload,
                    };
                }
                const list = { files: driveFileList || [] };
                return {
                    ok: true, status: 200, headers: { get: () => null },
                    text: async () => JSON.stringify(list),
                    json: async () => list,
                };
            }
            if (String(url).includes('page=account')) {
                profileFetches++;
                if (profileFails) throw new TypeError('profile request blocked');
                return { ok: true, status: 200, text: async () => PROFILE_HTML };
            }
            if (String(url).includes('page=favorites')) {
                favoritesFetches++;
                return { ok: true, status: 200, text: async () => FAV_HTML };
            }
            return { ok: false, status: 404, text: async () => '' };
        },
        MutationObserver: class { observe() {} disconnect() {} },
        IntersectionObserver: class { constructor() {} observe() {} disconnect() {} },
        indexedDB,
        DOMParser,
        alert: () => {},
        confirm: () => true,
        Blob: class { constructor(parts) { this.parts = parts; } },
        URL: MockURL,
        // Assertions-Helfer
        elements, storage, idbStore, gallery, getElementById,
        get galleryInsertCount() { return galleryInsertCount; },
        get profileFetches() { return profileFetches; },
        get favoritesFetches() { return favoritesFetches; },
        get driveUploadBody() { return driveUploadBody; },
    };
}

// GIS-Mock: liefert sofort ein Token mit dem Drive-Scope.
function attachGoogleMock(env) {
    env.window.google = {
        accounts: {
            oauth2: {
                initTokenClient(config) {
                    return {
                        requestAccessToken() {
                            queueMicrotask(() => config.callback({
                                access_token: 'smoke-token',
                                expires_in: 3600,
                                scope: 'https://www.googleapis.com/auth/drive.file',
                            }));
                        },
                    };
                },
            },
        },
    };
}

// ── Kompletter Scan-Flow (getFavoritesCount → searchAllPages → Render) ─────
async function runScanFlow() {
    const env = makeScanEnv();
    return withEnv(env, async () => {
        // Bundle frisch evaluieren (IIFE; vm statt require, damit die
        // Entry-Points auch beim zweiten Lauf erneut ausgeführt werden).
        vm.runInThisContext(fs.readFileSync(BUILT, 'utf8'), { filename: BUILT });
        // 1) UI aufgebaut (createHeaderUI ist die erste sync-Zeile von init())
        await waitFor(() => {
            const btn = env.elements.find(el => el.textContent === 'Search');
            return btn && typeof btn.onclick === 'function';
        }, 2000, 'Search-Button');

        // 2) init() abschließen lassen: erst danach sind needScan/fullScan/
        // actualFavCount gesetzt. Sonst läuft scan() in den leeren
        // loadAllPages()-Pfad, bevor getFavoritesCount/IndexedDB fertig sind.
        await waitFor(
            () => env.getElementById('progress').textContent === 'need scan',
            3000, 'init() (Status "need scan")'
        );

        // 3) Scan auslösen: scan() → getFavoritesCount + searchAllPages →
        // saveAllImagesToIndexedDB → renderResultsToGalleryChunked. Der
        // zentrale RateLimiter (1 req/s) verzögert den ersten Fetch um ~1s –
        // daher pollen statt fixem Delay.
        const searchBtn = env.elements.find(el => el.textContent === 'Search');
        searchBtn.onclick();
        // v4.35: erst wird gerendert, dann (Score-Nachtrag +) gespeichert. Auf
        // den gespeicherten prevFavCount warten, nicht auf den Status.
        await waitFor(
            () => env.galleryInsertCount > 0 && env.storage.get('prevFavCount') !== null,
            10000, 'Scan-Flow'
        );

        const problems = [];
        const progress = env.getElementById('progress');
        const status = progress ? progress.textContent : '';

        if (env.storage.get('prevFavCount') !== '50') {
            problems.push(`prevFavCount=${JSON.stringify(env.storage.get('prevFavCount'))}`);
        }
        if (env.galleryInsertCount < 1) {
            problems.push('Galerie wurde nicht gerendert (insertBefore nie aufgerufen)');
        }
        const payload = env.idbStore.get('allImagesPayload');
        if (!payload || !Array.isArray(payload.images) || payload.images.length !== 2) {
            problems.push(`IndexedDB-Cache falsch (${payload ? payload.images?.length : 'kein Payload'} Bilder)`);
        } else {
            // v4.31: Der Cache enthält genau die Felder, die das Script auch
            // verwendet. Die ungenutzten API-Metadaten (rating/fileURL/
            // previewURL/width/height) dürfen nicht mehr mitschreiben.
            const expectedKeys = ['id', 'link', 'page', 'score', 'src'];
            const unexpected = Object.keys(payload.images[0])
                .filter(key => !expectedKeys.includes(key));
            if (unexpected.length) {
                problems.push(`unerwartete Cache-Felder: ${unexpected.join(', ')}`);
            }
            if (!expectedKeys.every(key => Object.hasOwn(payload.images[0], key))) {
                problems.push('Cache-Felder unvollständig');
            }
        }
        if (!/^scanned/.test(status)) {
            problems.push(`Status unerwartet: "${status}"`);
        }

        if (problems.length) return 'FEHLER: ' + problems.join('; ');
        return `OK – Status "${status}", prevFavCount=50, Galerie gerendert, IDB: ${payload.images.length} Bilder`;
    });
}

// ── Count-Fallback: Profil-Request fällt aus, Pagination liefert die Seitenzahl
async function runPaginationFallbackFlow() {
    const env = makeScanEnv({
        profileFails: true,
        pagerMaxPid: 50,        // 2 Seiten → Count 100 (geschätzt)
        firstThumbId: 1,
        savedUserId: '1234',
        prevFavCount: 100,
        cachedImages: [
            { id: '1', link: 'index.php?page=post&s=view&id=1', src: 'a.jpg', score: null, page: 0 },
            { id: '2', link: 'index.php?page=post&s=view&id=2', src: 'b.jpg', score: null, page: 0 },
        ],
    });
    return withEnv(env, async () => {
        vm.runInThisContext(fs.readFileSync(BUILT, 'utf8'), { filename: BUILT });
        await waitFor(
            () => env.getElementById('progress').textContent === 'scanned',
            3000, 'init() mit Pagination-Count'
        );
        const problems = [];
        if (env.profileFetches !== 0) problems.push(`Profil-Request trotz Pagination: ${env.profileFetches}`);
        if (env.favoritesFetches !== 0) problems.push(`Seiten-Requests ohne Scan: ${env.favoritesFetches}`);
        const payload = env.idbStore.get('allImagesPayload');
        if (!payload || payload.images.length !== 2) problems.push('Cache wurde verändert');
        if (problems.length) return 'FEHLER: ' + problems.join('; ');
        return 'OK – Status "scanned", 0 Requests, Cache unverändert';
    });
}

// ── Inkrementell: neuer Favorit oben → genau eine Seite, kein Voll-Scan
async function runIncrementalFlow() {
    const env = makeScanEnv({
        pagerMaxPid: 0,         // 1 Seite
        firstThumbId: 1,        // neu oben (Cache beginnt mit id 2)
        savedUserId: '1234',
        prevFavCount: 50,
        cachedImages: [
            { id: '2', link: 'index.php?page=post&s=view&id=2', src: 'b.jpg', score: null, page: 0 },
        ],
    });
    return withEnv(env, async () => {
        vm.runInThisContext(fs.readFileSync(BUILT, 'utf8'), { filename: BUILT });
        await waitFor(
            () => env.getElementById('progress').textContent === 'scanned (new)',
            3000, 'init() erkennt neuen Favoriten'
        );
        const searchBtn = env.elements.find(el => el.textContent === 'Search');
        searchBtn.onclick();
        await waitFor(
            () => env.storage.get('prevFavCount') !== '50',
            10000, 'inkrementeller Scan'
        );
        const problems = [];
        const status = env.getElementById('progress').textContent;
        if (env.favoritesFetches !== 1) problems.push(`Seiten-Requests: ${env.favoritesFetches} (erwartet 1)`);
        const payload = env.idbStore.get('allImagesPayload');
        if (!payload || payload.images.length !== 2) {
            problems.push(`Cache: ${payload ? payload.images?.length : 'kein Payload'} Bilder (erwartet 2)`);
        }
        if (!/^scanned/.test(status)) problems.push(`Status unerwartet: "${status}"`);
        if (problems.length) return 'FEHLER: ' + problems.join('; ');
        return `OK – 1 Seiten-Request, Cache 2 Bilder, Status "${status}"`;
    });
}

// ── Dialoge: Export und Import bieten lokal + Google Drive an ──────────────
async function runDialogFlow() {
    const env = makeScanEnv({
        savedUserId: '1234',
        prevFavCount: 2,
        cachedImages: [
            { id: '1', link: 'index.php?page=post&s=view&id=1', src: 'a.jpg', score: null, page: 0 },
            { id: '2', link: 'index.php?page=post&s=view&id=2', src: 'b.jpg', score: null, page: 0 },
        ],
    });
    attachGoogleMock(env);
    return withEnv(env, async () => {
        vm.runInThisContext(fs.readFileSync(BUILT, 'utf8'), { filename: BUILT });
        await waitFor(() => env.elements.some(el => el.textContent === 'Search'), 3000, 'UI');

        const exportBtn = env.elements.find(el => el.textContent === 'Export');
        if (!exportBtn) return 'FEHLER: Export-Button fehlt';
        exportBtn.onclick();
        await waitFor(
            () => env.elements.some(el => el.textContent === 'In Google Drive speichern'),
            3000, 'Export-Dialog'
        );

        const problems = [];
        const exportOffered = ['Lokal herunterladen', 'In Google Drive speichern', 'Google Drive einrichten (einmalig)']
            .map(text => env.elements.some(el => el.textContent === text));
        if (!exportOffered.every(Boolean)) {
            problems.push('Export-Angebot unvollständig (' + exportOffered.join(', ') + ')');
        }

        // Einrichten-Form: ungültige ID ablehnen, gültige speichern.
        const idInput = env.elements.filter(el => el.type === 'text').at(-1);
        const saveButton = env.elements.filter(el => el.textContent === 'Client-ID speichern').at(-1);
        if (!idInput || !saveButton) {
            problems.push('Einrichten-Form fehlt');
        } else {
            idInput.value = 'kaputt';
            saveButton.onclick();
            if (!env.elements.some(el => String(el.textContent).startsWith('Ungültige Client-ID'))) {
                problems.push('ungültige Client-ID wird nicht abgelehnt');
            }
            idInput.value = '123-abc.apps.googleusercontent.com';
            saveButton.onclick();
            if (env.storage.get('driveClientId') !== '123-abc.apps.googleusercontent.com') {
                problems.push('gültige Client-ID wird nicht gespeichert');
            }
        }

        // Lokaler Export muss weiterhin eine Blob-Datei auslösen.
        const localDownload = env.elements.find(el => el.textContent === 'Lokal herunterladen');
        if (!localDownload) {
            problems.push('„Lokal herunterladen“ fehlt');
        } else {
            localDownload.onclick();
            const link = env.elements.find(el => String(el.tagName).toLowerCase() === 'a' && el.download);
            if (!link || link.href !== 'blob:r34-smoke' || !/^r34-favorites-1234-.*\.json$/.test(link.download)) {
                problems.push('lokaler Download wurde nicht ausgelöst');
            }
            if (!env.elements.some(el => String(el.textContent).startsWith('Heruntergeladen:'))) {
                problems.push('Download-Status fehlt');
            }
        }

        const closeBtn = env.elements.filter(el => el.textContent === 'Schließen').at(-1);
        if (closeBtn) closeBtn.onclick();

        const importBtn = env.elements.find(el => el.textContent === 'Import');
        if (!importBtn) return 'FEHLER: Import-Button fehlt';
        importBtn.onclick();
        await waitFor(
            () => env.elements.some(el => el.textContent === 'Aus Google Drive'),
            3000, 'Import-Dialog'
        );
        const importOffered = ['Lokale Datei', 'Aus Google Drive', 'Google Drive einrichten (einmalig)']
            .map(text => env.elements.some(el => el.textContent === text));
        if (!importOffered.every(Boolean)) {
            problems.push('Import-Angebot unvollständig (' + importOffered.join(', ') + ')');
        }

        if (problems.length) return 'FEHLER: ' + problems.join('; ');
        return 'OK – Import und Export bieten lokal + Google Drive an';
    });
}

// ── Lokaler Import: Datei → JSON → Cache → Status/Galerie ──────────────────
async function runImportFlow() {
    const env = makeScanEnv({ savedUserId: '1234' });
    return withEnv(env, async () => {
        vm.runInThisContext(fs.readFileSync(BUILT, 'utf8'), { filename: BUILT });
        await waitFor(() => env.elements.some(el => el.textContent === 'Import'), 3000, 'UI');

        const importBtn = env.elements.find(el => el.textContent === 'Import');
        importBtn.onclick();
        const localBtn = env.elements.find(el => el.textContent === 'Lokale Datei');
        if (!localBtn) return 'FEHLER: „Lokale Datei“ fehlt';
        localBtn.onclick();

        const input = env.elements.filter(el => el.type === 'file').at(-1);
        if (!input) return 'FEHLER: kein Datei-Input erzeugt';
        const imported = {
            version: 4,
            userId: '1234',
            updatedAt: Date.now(),
            images: [
                { id: 7, link: 'index.php?page=post&s=view&id=7', src: 'g.jpg', score: 3 },
                { id: 8, link: 'index.php?page=post&s=view&id=8', src: 'h.jpg', score: 5 },
            ],
        };
        input.files = [{ name: 'import.json', text: async () => JSON.stringify(imported) }];
        await input.onchange();

        const problems = [];
        const payload = env.idbStore.get('allImagesPayload');
        if (!payload || !Array.isArray(payload.images) || payload.images.length !== 2) {
            problems.push(`Cache nicht ersetzt (${payload ? payload.images?.length : 'kein Payload'} Bilder)`);
        } else if (payload.images[0].id !== '7' || payload.images[1].id !== '8') {
            problems.push('importierte IDs falsch: ' + payload.images.map(img => img.id).join(', '));
        }
        const status = env.getElementById('progress').textContent;
        if (status !== 'imported 2 favorites') problems.push(`Status unerwartet: "${status}"`);
        if (env.galleryInsertCount < 1) problems.push('Galerie wurde nicht gerendert');

        if (problems.length) return 'FEHLER: ' + problems.join('; ');
        return 'OK – lokaler Import ersetzt den Cache (2 Bilder), Status und Galerie aktualisiert';
    });
}

// ── Drive-Import: Liste rendern, herunterladen, Cache ersetzen ─────────────
async function runDriveImportFlow() {
    const driveExport = {
        version: 4,
        userId: '1234',
        updatedAt: Date.now(),
        images: [
            { id: 21, link: 'index.php?page=post&s=view&id=21', src: 'd21.jpg', score: 1 },
            { id: 22, link: 'index.php?page=post&s=view&id=22', src: 'd22.jpg', score: 2 },
            { id: 23, link: 'index.php?page=post&s=view&id=23', src: 'd23.jpg', score: 3 },
        ],
    };
    const env = makeScanEnv({
        savedUserId: '1234',
        driveFileList: [{
            id: 'drive-1',
            name: 'r34-favorites-1234-2026-12-01.json',
            modifiedTime: '2026-12-01T10:00:00Z',
            size: '4096',
        }],
        driveExport,
    });
    env.localStorage.setItem('driveClientId', 'smoke-client.apps.googleusercontent.com');
    attachGoogleMock(env);

    return withEnv(env, async () => {
        vm.runInThisContext(fs.readFileSync(BUILT, 'utf8'), { filename: BUILT });
        await waitFor(() => env.elements.some(el => el.textContent === 'Import'), 3000, 'UI');

        env.elements.find(el => el.textContent === 'Import').onclick();
        const driveBtn = env.elements.find(el => el.textContent === 'Aus Google Drive');
        if (!driveBtn) return 'FEHLER: „Aus Google Drive“ fehlt';
        driveBtn.onclick();

        await waitFor(() => env.elements.some(el => el.textContent === 'Importieren'), 3000, 'Drive-Liste');
        const problems = [];
        if (!env.elements.some(el => el.textContent === '1 Export in Google Drive')) {
            problems.push('Kopfzeile der Drive-Liste fehlt');
        }
        if (!env.elements.some(el => String(el.textContent).includes('4,0 KB'))) {
            problems.push('Dateigröße wird nicht angezeigt');
        }

        const importRow = env.elements.find(el => el.textContent === 'Importieren');
        await importRow.onclick();

        const payload = env.idbStore.get('allImagesPayload');
        if (!payload || !Array.isArray(payload.images) || payload.images.length !== 3) {
            problems.push(`Drive-Import falsch (${payload ? payload.images?.length : 'kein Payload'} Bilder)`);
        } else if (payload.images[0].id !== '21') {
            problems.push('importierte IDs falsch: ' + payload.images.map(img => img.id).join(', '));
        }
        const status = env.getElementById('progress').textContent;
        if (status !== 'imported 3 favorites') problems.push(`Status unerwartet: "${status}"`);

        if (problems.length) return 'FEHLER: ' + problems.join('; ');
        return 'OK – Drive-Liste (Name/Datum/Größe) und Drive-Import funktionieren';
    });
}

// ── Import während eines laufenden Scans: Import gewinnt, Scan wird beendet ─
async function runImportDuringScanFlow() {
    const env = makeScanEnv();
    return withEnv(env, async () => {
        vm.runInThisContext(fs.readFileSync(BUILT, 'utf8'), { filename: BUILT });
        await waitFor(() => env.elements.some(el => el.textContent === 'Search'), 3000, 'UI');
        await waitFor(() => env.getElementById('progress').textContent === 'need scan', 3000, 'init()');

        // Scan starten und sofort importieren (der Limiter hält die Seite zurück).
        env.elements.find(el => el.textContent === 'Search').onclick();
        env.elements.find(el => el.textContent === 'Import').onclick();
        env.elements.find(el => el.textContent === 'Lokale Datei').onclick();

        const input = env.elements.filter(el => el.type === 'file').at(-1);
        if (!input) return 'FEHLER: kein Datei-Input erzeugt';
        const imported = {
            version: 4,
            userId: '1234',
            updatedAt: Date.now(),
            images: [
                { id: 31, link: 'index.php?page=post&s=view&id=31', src: 'i31.jpg', score: 1 },
                { id: 32, link: 'index.php?page=post&s=view&id=32', src: 'i32.jpg', score: 2 },
            ],
        };
        input.files = [{ name: 'import.json', text: async () => JSON.stringify(imported) }];
        await input.onchange();

        // Dem abgebrochenen Scan Zeit geben, falls er noch nachläuft.
        await new Promise(resolve => setTimeout(resolve, 1200));

        const problems = [];
        const payload = env.idbStore.get('allImagesPayload');
        if (!payload || !Array.isArray(payload.images) || payload.images.length !== 2 || payload.images[0].id !== '31') {
            problems.push(`Cache wurde überschrieben (${payload ? payload.images?.map(img => img.id).join(',') : 'kein Payload'})`);
        }
        const status = env.getElementById('progress').textContent;
        if (status !== 'imported 2 favorites') problems.push(`Status unerwartet: "${status}"`);
        const retry = env.elements.find(el => el.textContent === 'Retry');
        if (retry && retry.style.display === 'inline-block') problems.push('Retry-Button nach Import sichtbar');

        if (problems.length) return 'FEHLER: ' + problems.join('; ');
        return 'OK – Import beendet den Scan, Cache und Status bleiben importiert';
    });
}

// ── Drive-Export: Dialog speichert den Cache in Google Drive ───────────────
async function runDriveExportFlow() {
    const env = makeScanEnv({
        savedUserId: '1234',
        prevFavCount: 2,
        cachedImages: [
            { id: '1', link: 'index.php?page=post&s=view&id=1', src: 'a.jpg', score: null, page: 0 },
            { id: '2', link: 'index.php?page=post&s=view&id=2', src: 'b.jpg', score: null, page: 0 },
        ],
    });
    env.localStorage.setItem('driveClientId', 'smoke-client.apps.googleusercontent.com');
    attachGoogleMock(env);

    return withEnv(env, async () => {
        vm.runInThisContext(fs.readFileSync(BUILT, 'utf8'), { filename: BUILT });
        await waitFor(() => env.elements.some(el => el.textContent === 'Export'), 3000, 'UI');

        env.elements.find(el => el.textContent === 'Export').onclick();
        await waitFor(
            () => env.elements.some(el => el.textContent === 'In Google Drive speichern'),
            3000, 'Export-Dialog'
        );
        const driveBtn = env.elements.find(el => el.textContent === 'In Google Drive speichern');
        await driveBtn.onclick();

        await waitFor(
            () => env.elements.some(el => String(el.textContent).startsWith('In Google Drive gespeichert')),
            3000, 'Drive-Export'
        );

        const problems = [];
        if (!env.driveUploadBody.includes('"images":')) problems.push('Upload-Body enthält den Cache nicht');
        if (!env.driveUploadBody.includes('r34-favorites-1234-')) problems.push('Dateiname fehlt im Upload');
        const success = env.elements.find(el => String(el.textContent).startsWith('In Google Drive gespeichert'));
        if (!success || !success.textContent.includes('r34-favorites-1234-')) {
            problems.push('Erfolgsmeldung nennt die Datei nicht');
        }

        if (problems.length) return 'FEHLER: ' + problems.join('; ');
        return 'OK – Export-Dialog lädt in Google Drive hoch (Cache im Body, Erfolgsmeldung)';
    });
}

(async () => {
    const results = {};
    const files = [['Bundle', BUILT]];
    if (baselineFile) files.push(['Git-HEAD-Baseline', baselineFile]);
    for (const [label, file] of files) {
        try {
            await loadFile(file, makeBaseEnv());
            results[label] = 'OK';
        } catch (e) {
            results[label] = 'FEHLER: ' + e.message;
        }
    }
    for (const [label] of files) console.log(label + ':', results[label]);

    let baselineOk = true;
    if (baselineFile) {
        baselineOk = results['Bundle'] === 'OK' && results['Git-HEAD-Baseline'] === 'OK';
        if (baselineOk) console.log('SMOKE-TEST BESTANDEN – Bundle evaluiert und init() läuft, identisch zur Baseline');
    } else if (results['Bundle'] === 'OK') {
        console.log('SMOKE-TEST BESTANDEN – Bundle evaluiert und init() läuft ohne Fehler');
    }

    let scanOk = false;
    try {
        const scanResult = await runScanFlow();
        console.log('Scan-Flow:', scanResult);
        scanOk = scanResult.startsWith('OK');
    } catch (e) {
        console.log('Scan-Flow: FEHLER: ' + e.message);
    }

    let paginationOk = false;
    try {
        const result = await runPaginationFallbackFlow();
        console.log('Count-Fallback:', result);
        paginationOk = result.startsWith('OK');
    } catch (e) {
        console.log('Count-Fallback: FEHLER: ' + e.message);
    }

    let incrementalOk = false;
    try {
        const result = await runIncrementalFlow();
        console.log('Incremental:', result);
        incrementalOk = result.startsWith('OK');
    } catch (e) {
        console.log('Incremental: FEHLER: ' + e.message);
    }

    let dialogOk = false;
    try {
        const result = await runDialogFlow();
        console.log('Dialoge:', result);
        dialogOk = result.startsWith('OK');
    } catch (e) {
        console.log('Dialoge: FEHLER: ' + e.message);
    }

    let importOk = false;
    try {
        const result = await runImportFlow();
        console.log('Import:', result);
        importOk = result.startsWith('OK');
    } catch (e) {
        console.log('Import: FEHLER: ' + e.message);
    }

    let driveOk = false;
    try {
        const result = await runDriveImportFlow();
        console.log('Drive-Import:', result);
        driveOk = result.startsWith('OK');
    } catch (e) {
        console.log('Drive-Import: FEHLER: ' + e.message);
    }

    let scanImportOk = false;
    try {
        const result = await runImportDuringScanFlow();
        console.log('Import während Scan:', result);
        scanImportOk = result.startsWith('OK');
    } catch (e) {
        console.log('Import während Scan: FEHLER: ' + e.message);
    }

    let driveExportOk = false;
    try {
        const result = await runDriveExportFlow();
        console.log('Drive-Export:', result);
        driveExportOk = result.startsWith('OK');
    } catch (e) {
        console.log('Drive-Export: FEHLER: ' + e.message);
    }

    process.exit(baselineOk && scanOk && paginationOk && incrementalOk && dialogOk && importOk && driveOk && scanImportOk && driveExportOk ? 0 : 1);
})();
