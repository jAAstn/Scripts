// Tests für die Integration des Rule34 Favorites Enhancers in die Combined
// Scripts (Branch testing/Full-Fav-Combined):
//   - fav-core.js: PageType, pure Helfer (IDs, Seitenzahl, Cache-Normalisierung)
//   - fav-storage.js: Queues, Snapshot, IndexedDB-Cache/Teilfortschritt
//   - fav-api.js: URL-Bau, Credentials aus dem Panel (GM-Storage), Score-Nachtrag
//   - fav-drive.js: Client-ID (localStorage driveClientId), URLs, Chunks, Multipart
//   - fav-highlight.js: roter Rahmen aus dem Cache + addFav-Hook
//   - fav-scan.js / fav-ui.js: Toolbar auf der Favoriten-Seite, Auto-Scan-Wert
// Läuft headless mit linkedom + Stubs für window/GM/localStorage/IndexedDB/fetch.
// Lauf: node test/favorites-integration.test.mjs
import { parseHTML, DOMParser } from 'linkedom';

let pass = 0, fail = 0;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const check = (desc, actual, expected) => {
    const ok = eq(actual, expected);
    ok ? pass++ : fail++;
    console.log((ok ? '  ✓ ' : '  ✗ ') + desc + (ok ? '' : ` (erwartet ${JSON.stringify(expected)}, war ${JSON.stringify(actual)})`));
};
const test = async (name, fn) => {
    try {
        await fn();
    } catch (error) {
        fail++;
        console.log(`  ✗ ${name}: ${error.message}`);
    }
};
const wait = (ms = 30) => new Promise(resolve => setTimeout(resolve, ms));

const LIST_URL = 'https://rule34.xxx/index.php?page=post&s=list&tags=all';
const FAV_URL = 'https://rule34.xxx/index.php?page=favorites&s=view&id=12345';
const { document: doc0 } = parseHTML('<!DOCTYPE html><html><head></head><body></body></html>');

const store = new Map();
const gmStore = {};
const idbData = new Map();
const fetchCalls = [];
let fetchPayload = [];
let fetchText = '';

globalThis.document = doc0;
globalThis.window = { location: { href: LIST_URL }, addEventListener() {}, removeEventListener() {} };
globalThis.location = { href: LIST_URL, origin: 'https://rule34.xxx', reload() {} };
globalThis.localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => { store.set(key, String(value)); },
    removeItem: (key) => { store.delete(key); },
};
globalThis.sessionStorage = { getItem: () => null, setItem: () => {} };
globalThis.GM_getValue = (key, fallback) => (key in gmStore ? gmStore[key] : fallback);
globalThis.GM_setValue = (key, value) => { gmStore[key] = value; };
globalThis.GM_deleteValue = (key) => { delete gmStore[key]; };
globalThis.GM = { xmlHttpRequest() {}, getValue: async (key, fallback) => (key in gmStore ? gmStore[key] : fallback), setValue: async (key, value) => { gmStore[key] = value; }, deleteValue: async (key) => { delete gmStore[key]; } };
globalThis.GM_addStyle = () => {};
globalThis.MutationObserver = class { observe() {} disconnect() {} };
globalThis.IntersectionObserver = class { observe() {} disconnect() {} };
globalThis.unsafeWindow = { addFav(id) { globalThis.__addedFav = id; } };
globalThis.fetch = async (url, options = {}) => {
    fetchCalls.push({ url: String(url), method: options.method || 'GET' });
    return {
        ok: true,
        status: 200,
        headers: { get: () => null },
        text: async () => fetchText,
        json: async () => fetchPayload,
    };
};
globalThis.indexedDB = {
    open() {
        const req = {};
        setTimeout(() => {
            const db = {
                objectStoreNames: { contains: () => true },
                createObjectStore() {},
                close() {},
                transaction() {
                    const tx = { oncomplete: null, onerror: null, onabort: null };
                    tx.objectStore = () => ({
                        get(key) {
                            const r = {};
                            setTimeout(() => { r.result = idbData.get(key); if (r.onsuccess) r.onsuccess(); }, 0);
                            return r;
                        },
                        put(val, key) { idbData.set(key, val); setTimeout(() => { if (tx.oncomplete) tx.oncomplete(); }, 0); },
                        delete(key) { idbData.delete(key); setTimeout(() => { if (tx.oncomplete) tx.oncomplete(); }, 0); },
                    });
                    return tx;
                },
            };
            req.result = db;
            if (req.onsuccess) req.onsuccess();
        }, 0);
        return req;
    },
};

const favCore = await import('../src/fav-core.js');
const favStorage = await import('../src/fav-storage.js');
const favApi = await import('../src/fav-api.js');
const favDrive = await import('../src/fav-drive.js');
const favHighlight = await import('../src/fav-highlight.js');
const favScan = await import('../src/fav-scan.js');
const favUi = await import('../src/fav-ui.js');
const { state } = favCore;

const KEY = 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6';

console.log('Favorites-Core (fav-core.js):');
await test('PageType + pure Helfer', async () => {
    check('PageType Favoriten', favCore.getPageType(FAV_URL), 'FAVORITE_VIEW');
    check('PageType Post-Liste', favCore.getPageType(LIST_URL), 'POST_LIST');
    check('PageType Post-View', favCore.getPageType('https://rule34.xxx/index.php?page=post&s=view&id=1'), 'POST_VIEW');
    check('PageType unbekannt', favCore.getPageType('https://rule34.xxx/index.php?page=account&s=options'), 'UNKNOWN');
    check('PageType Favoriten mit umgestellter Query', favCore.getPageType('https://rule34.xxx/index.php?s=view&page=favorites&id=440104'), 'FAVORITE_VIEW');
    check('getPostIdFromLink', favCore.getPostIdFromLink('index.php?page=post&s=view&id=42'), '42');
    check('favoritePageCountFromPid(0)', favCore.favoritePageCountFromPid(0, 50), 1);
    check('favoritePageCountFromPid(50)', favCore.favoritePageCountFromPid(50, 50), 2);
    check('favoritePageCountFromPid(100)', favCore.favoritePageCountFromPid(100, 50), 3);
    check('favoritePageCountFromPid ungültig', favCore.favoritePageCountFromPid('abc'), null);
    check('indexOfCachedId', favCore.indexOfCachedId([{ id: '1' }, { id: '2' }], '2'), 1);
    check('normalizeCacheImages Array', favCore.normalizeCacheImages([{ id: '1' }, { id: '' }, null]).length, 1);
    check('normalizeCacheImages Payload', favCore.normalizeCacheImages({ version: 4, images: [{ id: '9' }] }).length, 1);
    check('normalizeCacheImages zu neue Version', favCore.normalizeCacheImages({ version: 99, images: [{ id: '9' }] }).length, 0);
    check('parseFavoriteCount', favCore.parseFavoriteCount('1,234'), 1234);
});

console.log('\nFavorites-Storage (fav-storage.js):');
await test('Queues + Snapshot', async () => {
    store.clear();
    state.userId = '12345';
    favStorage.addToAdditionalQueue('111');
    check('addToAdditionalQueue → getAdditionalQueue', favStorage.getAdditionalQueue(), ['111']);
    favStorage.removeFromAdditionalQueue('111');
    check('removeFromAdditionalQueue entfernt', favStorage.getAdditionalQueue(), []);
    favStorage.addToRemovalQueue('222');
    check('addToRemovalQueue → getRemovalQueue', favStorage.getRemovalQueue(), ['222']);
    favStorage.removeFromRemovalQueue('222');
    check('removeFromRemovalQueue entfernt', favStorage.getRemovalQueue(), []);
    store.set('borderFavs', 'false');
    store.set('prevFavCount', '50');
    store.set('userId', '"12345"');
    const snap = favStorage.collectStorageSnapshot();
    check('Snapshot enthält borderFavs', snap.borderFavs, 'false');
    check('Snapshot enthält prevFavCount', snap.prevFavCount, '50');
    check('Snapshot enthält userId', snap.userId, '"12345"');
    store.clear();
    favStorage.restoreStorageSnapshot({ borderFavs: 'true', prevFavCount: '80', fremd: 'x' });
    check('restore setzt borderFavs', store.get('borderFavs'), 'true');
    check('restore setzt prevFavCount', store.get('prevFavCount'), '80');
    check('restore ignoriert fremde Keys', store.has('fremd'), false);
    favStorage.loadSavedData();
    check('loadSavedData liest borderFavs', state.borderFavs, true);
    check('loadSavedData liest prevFavCount', state.prevFavCount, 80);
    store.clear();
});

await test('IndexedDB: speichern, lesen, Teilfortschritt, löschen', async () => {
    state.userId = '12345';
    state.allImages = [
        { id: '100', src: '//img.rule34.xxx/100.jpg', score: 3, __r34Page: 0 },
        { id: '101', src: '//img.rule34.xxx/101.jpg', score: null, __r34Page: 0 },
    ];
    state.loadedImages = [];
    state.appendLoadedSave = false;
    const count = await favStorage.saveAllImagesToIndexedDB();
    check('saveAllImagesToIndexedDB schreibt 2', count, 2);
    const payload = await favStorage.idbGet('allImagesPayload');
    check('Payload version 4', payload.version, 4);
    check('Payload enthält Link', payload.images[0].link, 'index.php?page=post&s=view&id=100');
    check('Payload enthält Seite', payload.images[0].page, 0);
    check('Payload enthält User-ID', payload.userId, '12345');
    state.indexedDbImagesPromise = null;
    const loaded = await new Promise(resolve => favStorage.loadAllImagesFromIndexedDB(resolve));
    check('loadAllImagesFromIndexedDB liest 2', loaded.length, 2);
    check('geladene ID', loaded[0].id, '100');
    await favStorage.savePartialScan({ totalPages: 4, loadedPages: new Set([0, 1]) });
    const partial = await favStorage.loadPartialScan();
    check('Teilfortschritt gespeichert', partial.loadedPages, [0, 1]);
    check('Teilfortschritt totalPages', partial.totalPages, 4);
    await favStorage.clearPartialScan();
    check('Teilfortschritt gelöscht', await favStorage.loadPartialScan(), undefined);
});

console.log('\nFavorites-API (fav-api.js):');
await test('URL-Bau + Credentials aus dem Panel', async () => {
    check('buildOfficialPostUrl ohne Credentials → null', favApi.buildOfficialPostUrl('5'), null);
    const url = favApi.buildOfficialPostUrl('5', { userId: '123', apiKey: KEY });
    check('URL nutzt api.rule34.xxx', url.startsWith('https://api.rule34.xxx/index.php?'), true);
    check('URL enthält dapi/post/index', url.includes('page=dapi') && url.includes('s=post') && url.includes('q=index'), true);
    check('URL enthält id, user_id, api_key, json', url.includes('id=5') && url.includes('user_id=123') && url.includes('api_key=' + KEY) && url.includes('json=1'), true);
    check('pickPostMetadata Array', favApi.pickPostMetadata([{ id: 5, score: '7' }], '5'), { id: '5', score: 7 });
    check('pickPostMetadata falsche ID → null', favApi.pickPostMetadata([{ id: 6, score: 7 }], '5'), null);
    const candidates = favApi.selectEnrichmentCandidates([{ id: '1', score: null }, { id: '2', score: 4 }, { id: '1', score: null }], 5);
    check('selectEnrichmentCandidates nur fehlende, dedupliziert', candidates.length, 1);
    check('parseRetryAfter Sekunden', favApi.parseRetryAfter('3'), 3000);
    check('getRetryDelayMs Mindestwert', favApi.getRetryDelayMs(1, { random: () => 0 }), 1000);
    check('getRetryDelayMs respektiert Retry-After', favApi.getRetryDelayMs(1, { retryAfterMs: 5000, random: () => 0 }), 5000);
});

await test('Score-Nachtrag nutzt gespeicherten API-Key', async () => {
    Object.keys(gmStore).forEach(k => delete gmStore[k]);
    fetchCalls.length = 0;
    const posts = [{ id: '77', score: null }];
    await favApi.enrichPostMetadata(posts);
    check('ohne Key: kein Request', fetchCalls.length, 0);
    check('ohne Key: Score bleibt null', posts[0].score, null);

    gmStore.r34_api_key = KEY;
    gmStore.r34_user_id = '12345';
    fetchPayload = [{ id: '77', score: 42 }];
    await favApi.enrichPostMetadata(posts);
    check('mit Key: ein Request', fetchCalls.length, 1);
    check('Request nutzt gespeicherten Key + User-ID', fetchCalls[0].url.includes('api_key=' + KEY) && fetchCalls[0].url.includes('user_id=12345'), true);
    check('Score nachgetragen', posts[0].score, 42);

    fetchCalls.length = 0;
    await favApi.enrichPostMetadata([{ id: '78', score: 9 }]);
    check('vorhandener Score: kein Request', fetchCalls.length, 0);
});

console.log('\nGoogle Drive (fav-drive.js):');
await test('Client-ID + pure Helfer', async () => {
    store.clear();
    check('normalizeClientId gültig', favDrive.normalizeClientId(' 123-abc.apps.googleusercontent.com '), '123-abc.apps.googleusercontent.com');
    check('normalizeClientId mit Anführungszeichen', favDrive.normalizeClientId('"123-abc.apps.googleusercontent.com"'), '123-abc.apps.googleusercontent.com');
    check('normalizeClientId ungültig', favDrive.normalizeClientId('drive.google.com'), '');
    check('loadDriveClientId ohne Eintrag', favDrive.loadDriveClientId(), '');
    check('saveDriveClientId speichert', favDrive.saveDriveClientId('123-abc.apps.googleusercontent.com'), '123-abc.apps.googleusercontent.com');
    check('localStorage driveClientId', store.get(favDrive.DRIVE_CLIENT_ID_KEY), '123-abc.apps.googleusercontent.com');
    check('loadDriveClientId liest', favDrive.loadDriveClientId(), '123-abc.apps.googleusercontent.com');
    check('ungültige Eingabe überschreibt nicht', favDrive.saveDriveClientId('kaputt'), '123-abc.apps.googleusercontent.com');
    check('leerer Wert entfernt Client-ID', favDrive.saveDriveClientId(''), '');
    check('nach Remove leer', store.has('driveClientId'), false);
    const listUrl = favDrive.buildDriveListUrl({ nameContains: 'r34-favorites-' });
    check('buildDriveListUrl Scope-Query', listUrl.includes('trashed') && listUrl.includes('r34-favorites-') && listUrl.includes('pageSize=1000'), true);
    check('buildDriveDownloadUrl', favDrive.buildDriveDownloadUrl('abc'), 'https://www.googleapis.com/drive/v3/files/abc?alt=media');
    check('buildDriveUploadUrl multipart', favDrive.buildDriveUploadUrl({ uploadType: 'multipart' }).includes('uploadType=multipart'), true);
    check('buildExportFileName', favDrive.buildExportFileName('12345', new Date('2026-12-22T10:00:00Z')), 'r34-favorites-12345-2026-12-22.json');
    check('normalizeExportName ergänzt .json', favDrive.normalizeExportName('test/export'), 'test-export.json');
    check('normalizeExportName leer', favDrive.normalizeExportName('  '), '');
    check('chunkRanges', favDrive.chunkRanges(10, 4), [{ start: 0, end: 4 }, { start: 4, end: 8 }, { start: 8, end: 10 }]);
    check('resumeOffsetFromRange', favDrive.resumeOffsetFromRange('bytes=0-1023', 0), 1024);
    check('resumeOffsetFromRange ohne Header', favDrive.resumeOffsetFromRange(null, 5), 5);
    const mp = favDrive.buildMultipartBody({ metadata: { name: 'x.json' }, json: '{}', boundary: 'bnd' });
    check('Multipart Content-Type', mp.contentType, 'multipart/related; boundary=bnd');
    check('Multipart enthält Metadaten + JSON', mp.body.includes('x.json') && mp.body.includes('--bnd--'), true);
});

console.log('\nFavorites-Highlight (fav-highlight.js):');
await test('roter Rahmen aus dem Cache + addFav-Hook', async () => {
    doc0.documentElement.innerHTML = '<head></head><body><div id="content"><div class="image-list">'
        + '<span class="thumb" id="s111"><a href="index.php?page=post&s=view&id=111"><img src="//img.rule34.xxx/111.jpg" alt=""></a></span>'
        + '<span class="thumb" id="s222"><a href="index.php?page=post&s=view&id=222"><img src="//img.rule34.xxx/222.jpg" alt=""></a></span>'
        + '</div></div></body>';
    idbData.set('allImagesPayload', { version: 4, userId: '12345', updatedAt: Date.now(), images: [{ id: '111', src: '//img.rule34.xxx/111.jpg', link: 'index.php?page=post&s=view&id=111' }] });
    state.indexedDbImagesPromise = null;
    store.set('borderFavs', 'false');
    favHighlight.highlightFavs();
    await wait(60);
    check('favHighlight gilt auch bei altem borderFavs=false (Panel-Schalter ist Eigentümer)',
        String(doc0.getElementById('s111').querySelector('img').style.boxShadow).includes('#ff0000'), true);
    const img111 = doc0.getElementById('s111').querySelector('img');
    const img222 = doc0.getElementById('s222').querySelector('img');
    check('Favorit 111 bekommt roten Rahmen', String(img111.style.boxShadow).includes('#ff0000'), true);
    check('Favorit 111 wird abgedunkelt', img111.style.opacity, '0.3');
    check('kein Favorit 222 bleibt unmarkiert', img222.style.boxShadow, '');
    globalThis.unsafeWindow.addFav('333');
    check('addFav-Hook reicht an Original durch', globalThis.__addedFav, '333');
    check('addFav-Hook merkt ID in der Additional-Queue', favStorage.getAdditionalQueue().includes('333'), true);
    favHighlight.refreshFavoriteHighlights();
});

await test('Infinite-Scroll-Seitenblöcke (div.image-list.r34th-page-block) bekommen rote Rahmen', async () => {
    // Fake-MutationObserver: löst nur für Knoten aus, die im beobachteten
    // Ziel liegen – so fällt auf, wenn der Observer nur die erste Liste sieht.
    const observers = [];
    const inside = (node, root) => {
        for (let cur = node; cur; cur = cur.parentNode) if (cur === root) return true;
        return false;
    };
    class FakeMutationObserver {
        constructor(cb) { this.cb = cb; this.target = null; observers.push(this); }
        observe(target) { this.target = target; }
        disconnect() { this.target = null; const i = observers.indexOf(this); if (i >= 0) observers.splice(i, 1); }
    }
    const fireAdded = (node) => {
        [...observers].forEach(obs => {
            if (obs.target && inside(node, obs.target)) obs.cb([{ addedNodes: [node] }]);
        });
    };
    const original = globalThis.MutationObserver;
    globalThis.MutationObserver = FakeMutationObserver;
    try {
        favHighlight.refreshFavoriteHighlights();
        check('Observer beobachtet den Container mit allen Seitenblöcken', observers[0]?.target?.id, 'content');
        const content = doc0.getElementById('content');
        const block = doc0.createElement('div');
        block.className = 'image-list r34th-page-block';
        block.innerHTML = '<span class="thumb" id="s444"><a href="index.php?page=post&s=view&id=111"><img src="//img.rule34.xxx/111.jpg" alt=""></a></span>'
            + '<span class="thumb" id="s555"><a href="index.php?page=post&s=view&id=999"><img src="//img.rule34.xxx/999.jpg" alt=""></a></span>';
        content.appendChild(block);
        fireAdded(block);
        const favImg = block.querySelector('#s444 img');
        const otherImg = block.querySelector('#s555 img');
        check('nachgeladener Block: gecachter Favorit bekommt roten Rahmen', String(favImg.style.boxShadow).includes('#ff0000'), true);
        check('nachgeladener Block: Favorit wird abgedunkelt', favImg.style.opacity, '0.3');
        check('nachgeladener Block: Nicht-Favorit bleibt unmarkiert', otherImg.style.boxShadow, '');
        const single = doc0.createElement('span');
        single.className = 'thumb';
        single.innerHTML = '<a href="index.php?page=post&s=view&id=111"><img src="//img.rule34.xxx/111.jpg" alt=""></a>';
        block.appendChild(single);
        fireAdded(single);
        check('einzeln eingefügter span.thumb mit Favorit bekommt roten Rahmen', String(single.querySelector('img').style.boxShadow).includes('#ff0000'), true);
    } finally {
        globalThis.MutationObserver = original;
        favHighlight.refreshFavoriteHighlights();
    }
});

console.log('\nFavorites-Toolbar (fav-scan.js / fav-ui.js):');
await test('Favoriten-Seite richtet Toolbar ein + Auto-Scan', async () => {
    store.clear();
    Object.keys(gmStore).forEach(k => delete gmStore[k]);
    globalThis.location.href = FAV_URL;
    globalThis.window.location.href = FAV_URL;
    doc0.documentElement.innerHTML = '<head></head><body><div id="header"><div id="navbar"></div></div>'
        + '<div id="content"><div class="image-list">'
        + '<span class="thumb"><a href="index.php?page=post&s=view&id=111"><img src="//img.rule34.xxx/111.jpg" alt=""></a></span>'
        + '</div></div></body>';
    favScan.setupFavoritesEnhancer({ highlight: false, gallery: true });
    await wait(60);
    const toolbar = doc0.getElementById('r34-fav-toolbar');
    check('Toolbar auf der Favoriten-Seite eingehängt', !!toolbar, true);
    check('state.userId aus der URL', state.userId, '12345');
    const labels = toolbar ? Array.from(toolbar.querySelectorAll('button')).map(b => b.textContent.trim()) : [];
    check('Toolbar enthält Search', labels.includes('Search'), true);
    check('Toolbar enthält Export', labels.includes('Export'), true);
    check('Toolbar enthält Import', labels.includes('Import'), true);
    const toolbarText = toolbar ? toolbar.textContent : '';
    check('Toolbar enthält Cache-Knopf', toolbarText.includes('Cache'), true);
    check('zweiter Aufruf hängt keine zweite Toolbar ein', (favUi.createHeaderUI(), doc0.querySelectorAll('#r34-fav-toolbar').length), 1);

    check('Auto-Scan setzen speichert 5min', favScan.setAutoScanInterval('5min'), '5min');
    check('localStorage autoScan', store.get('autoScan'), '5min');
    check('getAutoScanInterval liest 5min', favScan.getAutoScanInterval(), '5min');
    check('state.autoScanInterval', state.autoScanInterval, '5min');
    check('Auto-Scan ungültig → off', favScan.setAutoScanInterval('kaputt'), 'off');
    check('state.autoScanInterval aus', state.autoScanInterval, 'off');
});

await test('extractImagesAndTags liest Thumbs + Scores', async () => {
    const html = '<html><body><div class="thumb"><a href="index.php?page=post&s=view&id=501"><img src="//img.rule34.xxx/501.jpg" alt=""></a></div>'
        + '<div class="thumb"><a href="index.php?page=post&s=view&id=502"><img src="//img.rule34.xxx/502.jpg" alt=""></a></div>'
        + '<script>posts[501] = {score: "12"}; posts[502] = {score: "-3"};</script></body></html>';
    const parsed = new DOMParser().parseFromString(html, 'text/html');
    state.allImages = [];
    state.results = [];
    state.allImageIds = new Set();
    state.resultIds = new Set();
    favScan.extractImagesAndTags(parsed, undefined, 0);
    check('2 Bilder extrahiert', state.allImages.length, 2);
    check('Score 501 = 12', state.allImages[0].score, '12');
    check('Score 502 = -3', state.allImages[1].score, '-3');
    check('Ergebnisse 2', state.results.length, 2);
    check('Link aufgebaut', state.results[0].link, 'index.php?page=post&s=view&id=501');
    check('Seite gesetzt', state.results[0].page, 0);
});

console.log(`\nErgebnis: ${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
