// Tests für die Full-Combined-Erweiterungen (Branch testing/Full-Combined):
//   - tuning.js: Normalisierung, Grenzen, Laden/Speichern (r34_scroll_tuning)
//   - api.js: parseApiKeyInput, Credentials speichern/lesen/entfernen, validateCredentials
//   - stats.js: Legacy-Übernahme (Steamy34), viewed/downloaded/unseen, Thumbnail-Markierung,
//     Klick-Handler (Auge aus / Haken öffnet Post), Download-Link-Hook, Post-View
// Läuft headless mit linkedom + Stubs für window/GM/localStorage.
// Lauf: node test/full-combined.test.mjs
import { parseHTML } from 'linkedom';

let pass = 0, fail = 0;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const check = (desc, actual, expected) => {
    const ok = eq(actual, expected);
    ok ? pass++ : fail++;
    console.log((ok ? '  ✓ ' : '  ✗ ') + desc + (ok ? '' : ` (erwartet ${JSON.stringify(expected)}, war ${JSON.stringify(actual)})`));
};
const tick = () => new Promise(resolve => setTimeout(resolve, 0));
const test = async (name, fn) => {
    try {
        await fn();
    } catch (error) {
        fail++;
        console.log(`  ✗ ${name}: ${error.message}`);
    }
};

const LIST_URL = 'https://rule34.xxx/index.php?page=post&s=list&tags=all';
const { window: lw, document } = parseHTML('<!DOCTYPE html><html><head></head><body></body></html>');

const windowListeners = new Map();
const windowStub = {
    innerWidth: 1280,
    innerHeight: 800,
    addEventListener(type, fn) {
        if (!windowListeners.has(type)) windowListeners.set(type, []);
        windowListeners.get(type).push(fn);
    },
    removeEventListener(type, fn) {
        if (windowListeners.has(type)) windowListeners.set(type, windowListeners.get(type).filter(f => f !== fn));
    },
    dispatchEvent(event) {
        (windowListeners.get(event.type) || []).slice().forEach(fn => fn(event));
        return true;
    },
};

const store = new Map();
const gmStore = {};
let lastStyle = '';
let apiResponse = { status: 200, responseText: '[]' };
let apiFail = false;
const apiRequests = [];

globalThis.window = windowStub;
globalThis.document = document;
globalThis.location = { href: LIST_URL, origin: 'https://rule34.xxx', reload() {} };
globalThis.localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => { store.set(key, String(value)); },
    removeItem: (key) => { store.delete(key); },
};
globalThis.sessionStorage = { getItem: () => null, setItem: () => {} };
globalThis.GM_getValue = (key, fallback) => (key in gmStore ? gmStore[key] : fallback);
globalThis.GM_setValue = (key, value) => { gmStore[key] = value === undefined ? undefined : JSON.parse(JSON.stringify(value)); };
globalThis.GM_deleteValue = (key) => { delete gmStore[key]; };
globalThis.GM = {
    xmlHttpRequest: (opts) => {
        apiRequests.push(opts);
        if (apiFail) {
            if (opts.onerror) opts.onerror(new Error('network down'));
            return;
        }
        if (opts.onload) opts.onload(apiResponse);
    },
};
globalThis.GM_addStyle = (css) => { lastStyle = String(css); };
globalThis.MutationObserver = class { observe() {} disconnect() {} };
globalThis.requestIdleCallback = undefined;
globalThis.CustomEvent = class {
    constructor(type, init = {}) {
        this.type = type;
        this.detail = init.detail;
    }
};

const {
    normalizeTuning, loadTuning, saveTuning, TUNING_DEFAULTS, TUNING_KEY, TUNING_LIMITS,
} = await import('../src/tuning.js');
const {
    parseApiKeyInput, saveApiCredentials, getStoredCredentials, getStoredCredentialsSync,
    removeApiCredentials, validateCredentials,
} = await import('../src/api.js');
const {
    resetStatsCache, loadViewed, loadDownloaded, isViewed, isDownloaded, isSeen,
    rememberView, rememberDownload, setViewed, flushStats, thumbPostId, markThumbs,
    trackCurrentPost, setupStatsTracking, touchedNow,
    VIEWED_KEY, DOWNLOADED_KEY, UNSEEN_KEY, STATS_REV_KEY,
} = await import('../src/stats.js');
const { CONFIG } = await import('../src/core.js');

const flushApi = () => { apiFail = false; apiResponse = { status: 200, responseText: '[]' }; };

console.log('Infinite-Scroll-Tuning (tuning.js):');
await test('Tuning: Normalisierung + Speichern', async () => {
    check('Defaults ohne Eingabe', normalizeTuning(null), TUNING_DEFAULTS);
    const custom = normalizeTuning({
        loadDistance: '900', preloadDistance: 99999, parkDistance: -50,
        parkEnabled: false, pageDividers: 'nein', extra: 1,
    });
    check('loadDistance = 900 übernommen', custom.loadDistance, 900);
    check('preloadDistance auf 10000 begrenzt', custom.preloadDistance, 10000);
    check('parkDistance auf 0 begrenzt', custom.parkDistance, 0);
    check('parkEnabled = false übernommen', custom.parkEnabled, false);
    check('pageDividers Nicht-Boolean → Default true', custom.pageDividers, true);
    check('Kommawerte werden gerundet', normalizeTuning({ loadDistance: 333.7 }).loadDistance, 334);
    check('Ungültige Zahl → Default 600', normalizeTuning({ loadDistance: 'abc' }).loadDistance, 600);
    check('Array-Eingabe → Defaults', normalizeTuning([1, 2]).loadDistance, 600);
    check('Grenzen: load max 5000', TUNING_LIMITS.loadDistance.max, 5000);
    check('Grenzen: preload max 10000', TUNING_LIMITS.preloadDistance.max, 10000);
    check('Grenzen: park max 20000', TUNING_LIMITS.parkDistance.max, 20000);

    store.clear();
    check('loadTuning ohne Eintrag → Defaults', loadTuning(), TUNING_DEFAULTS);
    const saved = saveTuning({ loadDistance: 1200, parkEnabled: false });
    check('saveTuning liefert normalisierte Werte', saved.loadDistance, 1200);
    check('saveTuning schreibt r34_scroll_tuning', JSON.parse(store.get(TUNING_KEY)).parkEnabled, false);
    check('loadTuning liest gespeicherten Wert', loadTuning().loadDistance, 1200);
    store.set(TUNING_KEY, '{kaputt');
    check('Kaputtes JSON → Defaults', loadTuning(), TUNING_DEFAULTS);
    store.clear();
});

console.log('\nAPI-Key-Verarbeitung (api.js):');
await test('API: parseApiKeyInput', async () => {
    const key = 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6';
    check('leere Eingabe → empty', parseApiKeyInput('   ').error, 'empty');
    check('null → empty', parseApiKeyInput(null).error, 'empty');
    check('Müll → key', parseApiKeyInput('hello').error, 'key');
    const full = parseApiKeyInput(`&api_key=${key}&user_id=12345`);
    check('volle Zeile ok', full, { ok: true, apiKey: key, userId: '12345' });
    const escaped = parseApiKeyInput(`&amp;api_key=${key}&amp;user_id=777`);
    check('HTML-escaped &amp; ok', escaped.ok && escaped.apiKey === key && escaped.userId === '777', true);
    const prefixed = parseApiKeyInput(`?api_key=${key}&user_id=888`);
    check('Präfix ? ok', prefixed.ok && prefixed.userId === '888', true);
    const bare = parseApiKeyInput(`  api_key=${key}&user_id=999  `);
    check('ohne führendes & ok (mit Leerzeichen)', bare.ok && bare.userId === '999', true);
    check('nur Key ohne User-ID → user', parseApiKeyInput(key).error, 'user');
    const withExisting = parseApiKeyInput(key, '4242');
    check('nur Key + gespeicherte User-ID ok', withExisting.ok && withExisting.userId === '4242', true);
    const encoded = parseApiKeyInput(`&api_key=${key.slice(0, 31)}%41&user_id=123`);
    check('URL-kodierter Key wird dekodiert', encoded.ok && encoded.apiKey === key.slice(0, 31) + 'A', true);
    check('zu kurzer Key → key', parseApiKeyInput('&api_key=short&user_id=1').error, 'key');
    check('User-ID mit Buchstaben → user', parseApiKeyInput(`&api_key=${key}&user_id=abc`).error, 'user');
    check('User-ID leer → user', parseApiKeyInput(`&api_key=${key}&user_id=`).error, 'user');
});

await test('API: Credentials speichern, lesen, entfernen + Test', async () => {
    const key = 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6';
    Object.keys(gmStore).forEach(k => delete gmStore[k]);
    apiRequests.length = 0;
    flushApi();
    check('saveApiCredentials ohne Key → false', await saveApiCredentials('', '123'), false);
    check('saveApiCredentials ok', await saveApiCredentials(key, '12345'), true);
    check('GM-Storage Key (r34_api_key)', gmStore.r34_api_key, key);
    check('GM-Storage User-ID (r34_user_id)', gmStore.r34_user_id, '12345');
    check('getStoredCredentialsSync', getStoredCredentialsSync(), { apiKey: key, userId: '12345' });
    check('getStoredCredentials', await getStoredCredentials(), { apiKey: key, userId: '12345' });

    check('validateCredentials true bei []', await validateCredentials(key, '12345'), true);
    const req = apiRequests[apiRequests.length - 1];
    check('validateCredentials nutzt api.rule34.xxx dapi/post/index', req.url.startsWith('https://api.rule34.xxx/index.php?') && req.url.includes('page=dapi') && req.url.includes('s=post') && req.url.includes('q=index'), true);
    check('validateCredentials sendet api_key, user_id, json, limit', req.url.includes('api_key=' + key) && req.url.includes('user_id=12345') && req.url.includes('json=1') && req.url.includes('limit=1'), true);
    check('validateCredentials responseType text', req.responseType, 'text');
    check('validateCredentials ohne Key → false', await validateCredentials('', '12345'), false);
    check('validateCredentials ohne User-ID → false', await validateCredentials(key, ''), false);

    apiResponse = { status: 401, responseText: '{"error":"Invalid API key"}' };
    check('HTTP 401 → false', await validateCredentials(key, '12345'), false);
    apiResponse = { status: 200, responseText: 'not json' };
    check('kein JSON → false', await validateCredentials(key, '12345'), false);
    apiResponse = { status: 200, responseText: '' };
    check('leere Antwort → false', await validateCredentials(key, '12345'), false);
    apiResponse = { status: 200, responseText: '{"error":"bad key"}' };
    check('Fehler-Objekt → false', await validateCredentials(key, '12345'), false);
    apiResponse = { status: 200, responseText: 'null' };
    check('null → false', await validateCredentials(key, '12345'), false);
    apiResponse = { status: 200, responseText: 'true' };
    check('true → false', await validateCredentials(key, '12345'), false);
    apiResponse = { status: 200, responseText: '{}' };
    check('leeres Objekt → false', await validateCredentials(key, '12345'), false);
    apiResponse = { status: 200, responseText: '{"message":"nope"}' };
    check('message-Objekt → false', await validateCredentials(key, '12345'), false);
    apiResponse = { status: 200, responseText: '[{"error":"bad"}]' };
    check('Fehler im Array → false', await validateCredentials(key, '12345'), false);
    apiResponse = { status: 200, responseText: '[{"id":1,"file_url":"https://wimg.rule34.xxx/1.jpg"}]' };
    check('Post-Array → true', await validateCredentials(key, '12345'), true);
    apiFail = true;
    check('Netzwerkfehler → false', await validateCredentials(key, '12345'), false);
    flushApi();

    await removeApiCredentials();
    check('remove löscht r34_api_key', 'r34_api_key' in gmStore, false);
    check('remove löscht r34_user_id', 'r34_user_id' in gmStore, false);
    check('getStoredCredentials nach remove leer', await getStoredCredentials(), { apiKey: '', userId: '' });
    check('getStoredCredentialsSync nach remove leer', getStoredCredentialsSync(), { apiKey: '', userId: '' });
});

console.log('\nViewed/Downloaded-Stats (stats.js):');
await test('Stats: Legacy-Übernahme aus Steamy34', async () => {
    Object.keys(gmStore).forEach(k => delete gmStore[k]);
    gmStore.steamy34_viewed = { '111': 1000 };
    gmStore.steamy34_downloaded = { '222': 2000 };
    gmStore.steamy34_unseen = { '222': 3000 };
    resetStatsCache();

    const viewed = loadViewed();
    check('steamy34_viewed übernommen', viewed['111'], 1000);
    check('r34_viewed_posts geschrieben', gmStore[VIEWED_KEY]?.['111'], 1000);
    const dl = loadDownloaded();
    check('steamy34_downloaded übernommen', dl['222'], 2000);
    check('r34_downloaded_posts geschrieben', gmStore[DOWNLOADED_KEY]?.['222'], 2000);
    check('isViewed 111', isViewed('111'), true);
    check('isViewed 999 → false', isViewed('999'), false);
    check('isDownloaded 222', isDownloaded('222'), true);
    check('isSeen: viewed → true', isSeen('111', false), true);
    check('isSeen: downloaded + unseen (Legacy) → false', isSeen('222', true), false);
    check('r34_unseen_posts übernommen', gmStore[UNSEEN_KEY]?.['222'], 3000);
    check('isSeen: unbekannt → false', isSeen('333', false), false);
});

await test('Stats: rememberView / rememberDownload / setViewed', async () => {
    Object.keys(gmStore).forEach(k => delete gmStore[k]);
    resetStatsCache();
    CONFIG.trackViewed = true;
    CONFIG.trackDownloaded = true;

    rememberView('500');
    check('touchedNow enthält 500', touchedNow.has('500'), true);
    check('viewed wird verzögert gespeichert', VIEWED_KEY in gmStore, false);
    flushStats();
    check('flushStats speichert viewed', gmStore[VIEWED_KEY]?.['500'] > 0, true);
    check('STATS_REV gesetzt', typeof gmStore[STATS_REV_KEY], 'number');
    check('isViewed 500', isViewed('500'), true);

    rememberDownload('600');
    check('rememberDownload speichert sofort', gmStore[DOWNLOADED_KEY]?.['600'] > 0, true);
    check('isDownloaded 600', isDownloaded('600'), true);
    check('isSeen 600 (Download zählt als viewed)', isSeen('600', true), true);

    setViewed('600', false);
    check('Auge aus → viewed entfernt', isViewed('600'), false);
    check('Auge aus → unseen gesetzt', !!gmStore[UNSEEN_KEY]?.['600'], true);
    check('Auge aus → isSeen false', isSeen('600', true), false);
    check('Download bleibt erhalten', isDownloaded('600'), true);

    setViewed('600', true);
    flushStats();
    check('Auge an → unseen entfernt', !!gmStore[UNSEEN_KEY]?.['600'], false);
    check('Auge an → viewed gesetzt', isViewed('600'), true);

    rememberView('700');
    flushStats();
    check('700 ist viewed', isViewed('700'), true);
    setViewed('700', false);
    check('700 ist nicht mehr viewed', isViewed('700'), false);
    check('nicht heruntergeladen → kein unseen', !!gmStore[UNSEEN_KEY]?.['700'], false);

    CONFIG.trackViewed = false;
    CONFIG.trackDownloaded = false;
    rememberView('800');
    rememberDownload('801');
    flushStats();
    check('trackViewed aus → 800 nicht gespeichert', isViewed('800'), false);
    check('trackDownloaded aus → 801 nicht gespeichert', isDownloaded('801'), false);
    CONFIG.trackViewed = true;
    CONFIG.trackDownloaded = true;
});

await test('Stats: Tab-Merge + Lesefehler-Schutz', async () => {
    Object.keys(gmStore).forEach(k => delete gmStore[k]);
    resetStatsCache();
    CONFIG.trackViewed = true;
    CONFIG.trackDownloaded = true;

    rememberView('1000');
    gmStore[VIEWED_KEY] = { '2000': 123 }; // anderer Tab schreibt parallel
    flushStats();
    check('eigener viewed-Eintrag gespeichert', !!gmStore[VIEWED_KEY]?.['1000'], true);
    check('fremder viewed-Eintrag bleibt erhalten', gmStore[VIEWED_KEY]?.['2000'], 123);

    gmStore[DOWNLOADED_KEY] = { '3000': 456 };
    rememberDownload('3001');
    check('eigener downloaded-Eintrag gespeichert', !!gmStore[DOWNLOADED_KEY]?.['3001'], true);
    check('fremder downloaded-Eintrag bleibt erhalten', gmStore[DOWNLOADED_KEY]?.['3000'], 456);

    gmStore[VIEWED_KEY] = { ...gmStore[VIEWED_KEY], '4000': 1, '5000': 2 };
    setViewed('4000', false);
    check('Auge aus entfernt 4000', '4000' in (gmStore[VIEWED_KEY] || {}), false);
    check('Auge aus erhält frisch gelesene 5000', gmStore[VIEWED_KEY]?.['5000'], 2);

    const before = JSON.stringify(gmStore[VIEWED_KEY]);
    const originalGet = globalThis.GM_getValue;
    globalThis.GM_getValue = () => { throw new Error('storage down'); };
    rememberView('6000');
    flushStats();
    globalThis.GM_getValue = originalGet;
    check('Lesefehler: bestehende viewed-Liste unverändert', JSON.stringify(gmStore[VIEWED_KEY]), before);
    check('Lesefehler: 6000 nicht geschrieben', '6000' in (gmStore[VIEWED_KEY] || {}), false);
});

await test('Stats: Thumbnail-Markierung + Klicks', async () => {
    Object.keys(gmStore).forEach(k => delete gmStore[k]);
    resetStatsCache();
    CONFIG.trackViewed = true;
    CONFIG.trackDownloaded = true;
    CONFIG.thumbMarks = true;
    rememberDownload('200');
    rememberView('300');
    flushStats();
    resetStatsCache();

    document.body.innerHTML = `
        <div id="root">
            <span class="thumb" id="p100"><a href="index.php?page=post&amp;s=view&amp;id=100">x</a></span>
            <span class="thumb" id="p200"><a href="index.php?page=post&amp;s=view&amp;id=200">x</a></span>
            <span class="thumb"><a href="index.php?page=post&amp;s=view&amp;id=300">x</a></span>
            <span class="thumb" id="p400"><a href="index.php?page=post&amp;s=view&amp;id=400">x</a></span>
        </div>`;
    const root = document.getElementById('root');
    const t100 = document.getElementById('p100');
    const t200 = document.getElementById('p200');
    const t300 = root.querySelectorAll('span.thumb')[2];
    const t400 = document.getElementById('p400');
    markThumbs(root);

    check('p100 unmarkiert', t100.querySelector('.r34-stats-mark'), null);
    check('p100 ohne viewed-Klasse', t100.classList.contains('r34-was-viewed'), false);
    check('p200 downloaded-Klasse', t200.classList.contains('r34-was-downloaded'), true);
    check('p200 viewed-Klasse (done && seen)', t200.classList.contains('r34-was-viewed'), true);
    const m200 = t200.querySelector('.r34-stats-mark');
    check('p200 Markierung vorhanden', !!m200, true);
    check('p200 Markierung kind=dl', m200?.dataset.kind, 'dl');
    check('p200 Markierung ohne seen-Klasse', m200?.classList.contains('r34-stats-seen'), false);
    check('p200 Titel Downloaded', m200?.title, 'Downloaded – click to open');
    check('p200 enthält SVG', m200?.innerHTML.includes('<svg'), true);
    const m300 = t300.querySelector('.r34-stats-mark');
    check('p300 über href erkannt: viewed-Klasse', t300.classList.contains('r34-was-viewed'), true);
    check('p300 Markierung kind=seen', m300?.dataset.kind, 'seen');
    check('p300 Auge dunkel (r34-stats-seen)', m300?.classList.contains('r34-stats-seen'), true);
    check('p300 Titel Viewed', m300?.title, 'Viewed – click to mark as not viewed');
    check('thumbPostId über href', thumbPostId(t400), '400');
    check('thumbPostId über id', thumbPostId(t100), '100');

    m300.dispatchEvent(new lw.Event('click', { bubbles: true, cancelable: true }));
    check('Auge-Klick entfernt viewed', isViewed('300'), false);
    check('Auge-Klick entfernt Markierung', t300.querySelector('.r34-stats-mark'), null);
    check('Auge-Klick entfernt viewed-Klasse', t300.classList.contains('r34-was-viewed'), false);

    let opened = false;
    const link200 = t200.querySelector('a');
    link200.click = () => { opened = true; };
    t200.querySelector('.r34-stats-mark').dispatchEvent(new lw.Event('click', { bubbles: true, cancelable: true }));
    check('Haken-Klick öffnet Post-Link', opened, true);

    CONFIG.thumbMarks = false;
    markThumbs(root);
    check('thumbMarks aus: Haken entfernt', t200.querySelector('.r34-stats-mark'), null);
    check('thumbMarks aus: Klasse bleibt', t200.classList.contains('r34-was-downloaded'), true);
    CONFIG.thumbMarks = true;
    markThumbs(root);
    check('thumbMarks an: Haken wieder da', t200.querySelector('.r34-stats-mark')?.dataset.kind, 'dl');

    rememberView('400');
    markThumbs(root);
    check('frisch geöffneter Post hat touched-Klasse', t400.classList.contains('r34-stats-touched'), true);
    setViewed('400', false);
    markThumbs(root);
    check('nach Auge aus: touched-Klasse weg', t400.classList.contains('r34-stats-touched'), false);

    CONFIG.trackViewed = false;
    CONFIG.trackDownloaded = false;
    rememberDownload('600');
    check('trackDownloaded aus → 600 nicht gemerkt', isDownloaded('600'), false);
    CONFIG.trackViewed = true;
    CONFIG.trackDownloaded = true;
});

await test('Stats: Post-View, Download-Link-Klick, pagehide + focus', async () => {
    Object.keys(gmStore).forEach(k => delete gmStore[k]);
    resetStatsCache();
    CONFIG.trackViewed = true;
    CONFIG.trackDownloaded = true;
    CONFIG.thumbMarks = true;

    globalThis.location.href = 'https://rule34.xxx/index.php?page=post&s=view&id=444';
    trackCurrentPost();
    flushStats();
    check('Post-View zählt als viewed', isViewed('444'), true);
    globalThis.location.href = LIST_URL;

    document.body.innerHTML = `
        <span class="thumb" id="p700"><a id="dl700" href="//img.rule34.xxx/700.jpg" download>dl</a></span>
        <span class="thumb" id="p901"><a href="index.php?page=post&amp;s=view&amp;id=901">x</a></span>
        <a id="other" href="https://example.com/page">x</a>`;
    setupStatsTracking();
    check('Stats-CSS injiziert', lastStyle.includes('.r34-stats-mark'), true);

    document.getElementById('dl700').dispatchEvent(new lw.Event('click', { bubbles: true, cancelable: true }));
    await tick();
    check('Download-Link-Klick merkt Post 700', isDownloaded('700'), true);
    check('Download-Link-Klick markiert Thumb', document.getElementById('p700').querySelector('.r34-stats-mark')?.dataset.kind, 'dl');

    document.getElementById('other').dispatchEvent(new lw.Event('click', { bubbles: true, cancelable: true }));
    await tick();
    check('normaler Link zählt nicht als Download', isDownloaded('other'), false);

    rememberView('555');
    windowStub.dispatchEvent({ type: 'pagehide' });
    check('pagehide flusht ausstehende Views', gmStore[VIEWED_KEY]?.['555'] > 0, true);

    const viewedMap = { ...gmStore[VIEWED_KEY], '901': Date.now() };
    gmStore[VIEWED_KEY] = viewedMap;
    gmStore[STATS_REV_KEY] = (Number(gmStore[STATS_REV_KEY]) || 0) + 100;
    windowStub.dispatchEvent({ type: 'focus' });
    check('focus lädt Stats aus anderem Tab neu', document.getElementById('p901').querySelector('.r34-stats-mark')?.dataset.kind, 'seen');
});

console.log(`\nErgebnis: ${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
