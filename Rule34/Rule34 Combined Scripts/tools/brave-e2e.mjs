// tools/brave-e2e.mjs – End-to-End-Prüfung des gebauten Userscripts in Brave Nightly.
// Startet Brave headless über playwright-core, mockt die rule34-Seiten per
// page.route und prüft Panel (Infinite-Scroll-Tuning, API-Key-Seite),
// FastView++ (Overlay + Download) sowie Viewed/Downloaded-Markierungen.
// Lauf: npm run test:brave   (Brave-Pfad per BRAVE_PATH überschreibbar)
// Blockiert eine System-Policy Brave-remote-debugging, fällt das Skript auf
// das Playwright-Chromium zurück (gleiche Engine, gleiche Prüfungen).
/* global window, document, indexedDB, history */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Fallback-Chromium liegt lokal im Projekt (node_modules/playwright-core/.local-browsers).
process.env.PLAYWRIGHT_BROWSERS_PATH = process.env.PLAYWRIGHT_BROWSERS_PATH || '0';
const { chromium } = await import('playwright-core');

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const BUNDLE = path.join(ROOT, 'Rule34 Combined Scripts.js');
const BRAVE_PATH = process.env.BRAVE_PATH
    || 'C:/Program Files/BraveSoftware/Brave-Browser-Nightly/Application/brave.exe';
const LIST_URL = 'https://rule34.xxx/index.php?page=post&s=list&tags=all';
const API_KEY = 'A1b2C3d4E5f6G7h8I9j0K1l2M3n4O5p6';
const USER_ID = '12345';
const PNG = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64');

let pass = 0, fail = 0;
const check = (desc, ok, extra) => {
    ok ? pass++ : fail++;
    console.log((ok ? '  ✓ ' : '  ✗ ') + desc + (ok || extra === undefined ? '' : ` (war ${JSON.stringify(extra)})`));
};

if (!fs.existsSync(BUNDLE)) {
    console.error('Bundle fehlt – erst "npm run build" ausführen.');
    process.exit(1);
}
const SRC_VERSION = fs.readFileSync(path.join(ROOT, 'src', 'version.js'), 'utf8')
    .match(/VERSION\s*=\s*'([^']+)'/)[1];

const thumb = (id) =>
    `<span class="thumb" id="p${id}"><a href="index.php?page=post&amp;s=view&amp;id=${id}"><img src="//img.rule34.xxx/${id}.jpg" alt=""></a></span>`;
const listPage = (ids) => `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Rule 34</title>
<style>html,body{min-height:6000px}body{margin:0;font-family:sans-serif}.thumb{display:inline-block}.thumb img{width:120px;height:120px;display:block}</style>
</head><body><div id="content"><div class="image-list">${ids.map(thumb).join('')}</div></div></body></html>`;

let browser = null;
let engine = 'Brave Nightly';
if (fs.existsSync(BRAVE_PATH)) {
    try {
        browser = await chromium.launch({ executablePath: BRAVE_PATH, headless: true, timeout: 8000 });
    } catch (error) {
        const msg = String(error && error.message || error);
        if (!/remote debugging is disallowed|Timeout/i.test(msg)) throw error;
        console.log('Hinweis: Brave Nightly blockiert Remote-Debugging (System-Policy) – nutze Playwright-Chromium.');
    }
}
if (!browser) {
    engine = 'Playwright Chromium';
    browser = await chromium.launch({ headless: true, timeout: 30000 });
}
const context = await browser.newContext({ viewport: { width: 1280, height: 800 }, acceptDownloads: true });

// GM-Stubs + Startdaten (Stats, API-Key) im Browser; Storage liegt in localStorage,
// damit es den Reload nach „Save“ übersteht. Nur beim ersten Start seeden.
await context.addInitScript(({ apiKey, userId, pngBase64 }) => {
    const PREFIX = '__gm__';
    const read = (key, fallback) => {
        try {
            const raw = localStorage.getItem(PREFIX + key);
            return raw === null ? fallback : JSON.parse(raw);
        } catch { return fallback; }
    };
    window.GM_getValue = (key, fallback) => read(key, fallback);
    window.GM_setValue = (key, value) => localStorage.setItem(PREFIX + key, JSON.stringify(value));
    window.GM_deleteValue = (key) => localStorage.removeItem(PREFIX + key);
    const blob = () => new Blob([Uint8Array.from(atob(pngBase64), (c) => c.charCodeAt(0))], { type: 'image/png' });
    window.__e2eGmRequests = [];
    window.GM = {
        xmlHttpRequest(opts) {
            const url = String(opts.url || '');
            window.__e2eGmRequests.push(url);
            const respond = (res) => setTimeout(() => {
                if (typeof opts.onload === 'function') opts.onload(res);
            }, 5);
            if (opts.responseType === 'blob' && /(?:wimg|api-cdn)\.rule34\.xxx/.test(url)) {
                respond({ status: 200, response: blob() });
                return;
            }
            if (url.startsWith('https://api.rule34.xxx/') && url.includes('page=dapi')) {
                respond({
                    status: 200,
                    responseText: JSON.stringify([{ id: 123, file_url: 'https://api-cdn.rule34.xxx/mock/123.jpg' }]),
                });
                return;
            }
            respond({ status: 404, responseText: '' });
        },
    };
    window.GM_addStyle = (css) => {
        const style = document.createElement('style');
        style.textContent = css;
        (document.head || document.documentElement).appendChild(style);
    };
    window.unsafeWindow = window;
    if (localStorage.getItem('__e2e_seeded') !== '1') {
        localStorage.setItem(PREFIX + 'r34_api_key', JSON.stringify(apiKey));
        localStorage.setItem(PREFIX + 'r34_user_id', JSON.stringify(userId));
        localStorage.setItem(PREFIX + 'r34_viewed_posts', JSON.stringify({ '1001': Date.now() }));
        localStorage.setItem(PREFIX + 'r34_downloaded_posts', JSON.stringify({ '1004': Date.now() }));
        localStorage.setItem(PREFIX + 'r34_stats_rev', JSON.stringify(Date.now()));
        localStorage.setItem('__e2e_seeded', '1');
    }
}, { apiKey: API_KEY, userId: USER_ID, pngBase64: PNG.toString('base64') });

const page = await context.newPage();
const pageErrors = [];
page.on('pageerror', (err) => pageErrors.push(String(err)));

await page.route('**/*', async (route) => {
    const url = new URL(route.request().url());
    if (url.hostname === 'rule34.xxx' && url.pathname === '/index.php'
        && url.searchParams.get('page') === 'post' && url.searchParams.get('s') === 'list') {
        const pid = parseInt(url.searchParams.get('pid') || '0', 10);
        if (pid >= 84) await new Promise((resolve) => setTimeout(resolve, 1200));
        const ids = pid === 0 ? [1001, 1003, 1004] : pid === 42 ? [1002] : [];
        return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: listPage(ids) });
    }
    if (['img.rule34.xxx', 'wimg.rule34.xxx', 'api-cdn.rule34.xxx'].includes(url.hostname)) {
        return route.fulfill({ status: 200, contentType: 'image/png', body: PNG });
    }
    return route.abort();
});

const inject = async () => {
    await page.addScriptTag({ path: BUNDLE });
    await page.waitForSelector('.r34-panel-btn', { timeout: 10000 });
};
const seedFavoritesCache = async (targetPage, images) => {
    await targetPage.evaluate((imgs) => new Promise((resolve, reject) => {
        const req = indexedDB.open('R34FavDB', 1);
        req.onupgradeneeded = () => {
            const db = req.result;
            if (!db.objectStoreNames.contains('favoritesStore')) db.createObjectStore('favoritesStore');
        };
        req.onsuccess = () => {
            const db = req.result;
            const tx = db.transaction('favoritesStore', 'readwrite');
            tx.objectStore('favoritesStore').put({ version: 4, userId: '12345', updatedAt: Date.now(), images: imgs }, 'allImagesPayload');
            tx.oncomplete = () => { db.close(); resolve(); };
            tx.onerror = () => reject(tx.error);
        };
        req.onerror = () => reject(req.error);
    }), images);
};
const FAV_URL = 'https://rule34.xxx/index.php?page=favorites&s=view&id=12345';
const favoritesPage = (ids) => `<!DOCTYPE html><html><head><meta charset="utf-8"><title>Rule 34</title>
<style>html,body{min-height:1200px}body{margin:0;font-family:sans-serif}#header{height:140px;padding-top:60px;box-sizing:border-box;background:#111;color:#fff}#navbar{height:20px}.thumb{display:inline-block}.thumb img{width:120px;height:120px;display:block}</style>
</head><body><div id="header"><div id="navbar"></div></div><div id="content"><div class="image-list">${ids.map(thumb).join('')}</div></div>
<script>var posts = {}; ${ids.map((id, i) => `posts[${id}] = {score: '${i + 3}'};`).join(' ')}</script></body></html>`;
const API_STATUS_SELECTOR = '.r34-panel-apikey-status:not(.r34-panel-drive-status)';
const statusText = () => page.locator(API_STATUS_SELECTOR).textContent();
const waitStatus = (part) => page.waitForFunction((text) => {
    const el = document.querySelector('.r34-panel-apikey-status:not(.r34-panel-drive-status)');
    return !!el && el.textContent.includes(text);
}, part, { timeout: 5000 });
const navTitles = () => page.locator('.r34-panel-nav nav button').allTextContents();

console.log('Browser-E2E mit ' + engine + ' (Bundle ' + path.basename(BUNDLE) + '):');
try {
    const bundleText = fs.readFileSync(BUNDLE, 'utf8');
    check('Bundle @version entspricht src/version.js (v' + SRC_VERSION + ')', bundleText.includes('// @version      ' + SRC_VERSION));
    await page.goto(LIST_URL, { waitUntil: 'load' });
    await seedFavoritesCache(page, [{ id: '1003', src: '//img.rule34.xxx/1003.jpg', link: 'index.php?page=post&s=view&id=1003', score: 1 }]);
    await inject();
    // 0. Favorites Enhancer: Highlight aus dem IndexedDB-Cache
    await page.waitForFunction(() => {
        const img = document.querySelector('#p1003 img');
        return !!img && img.style.boxShadow.includes('255, 0, 0');
    }, null, { timeout: 5000 });
    check('Favorites-Highlight markiert p1003 (roter Rahmen)', true);
    const spanShadow = await page.locator('#p1003').evaluate((el) => el.style.boxShadow);
    check('favoriteMarker überspringt bei aktivem Fav-Highlight (kein Doppelrahmen)', spanShadow === '', spanShadow);
    const brand = await page.locator('.r34-panel-brand span').textContent();
    check('Panel zeigt Version v' + SRC_VERSION, brand.includes('Settings · v' + SRC_VERSION), brand);

    // 1. Stats-Markierungen aus den gespeicherten Listen
    await page.waitForSelector('#p1001 .r34-stats-mark[data-kind="seen"]', { timeout: 5000 });
    check('Viewed-Markierung auf p1001', true);
    check('p1001 hat Klasse r34-was-viewed', await page.locator('#p1001').evaluate((el) => el.classList.contains('r34-was-viewed')));
    await page.waitForSelector('#p1004 .r34-stats-mark[data-kind="dl"]', { timeout: 5000 });
    check('Downloaded-Markierung auf p1004', true);
    check('p1004 hat Klasse r34-was-downloaded', await page.locator('#p1004').evaluate((el) => el.classList.contains('r34-was-downloaded')));
    check('p1003 noch ohne Markierung', await page.locator('#p1003 .r34-stats-mark').count() === 0);
    check('Kein API-Prompt trotz gespeichertem Key', await page.locator('#r34-modal-overlay').count() === 0);

    // 2. FastView++: Rechtsklick öffnet Overlay, lädt über wimg, markiert viewed
    await page.click('#p1003 a', { button: 'right' });
    await page.waitForSelector('.r34-fv-view img', { timeout: 5000 });
    await page.waitForFunction(() => {
        const img = document.querySelector('.r34-fv-view img');
        return !!img && img.complete && img.naturalWidth > 0;
    }, null, { timeout: 5000 });
    const fvSrc = await page.locator('.r34-fv-view img').getAttribute('src');
    check('FastView++ öffnet Overlay sichtbar', await page.locator('.r34-fv-view').evaluate((el) => el.style.opacity === '1' && el.style.pointerEvents === 'auto'));
    check('FastView++ nutzt wimg.rule34.xxx (API → wimg)', fvSrc === 'https://wimg.rule34.xxx/mock/123.jpg', fvSrc);
    check('FastView++ Bild geladen (naturalWidth > 0)', true);
    await page.waitForSelector('#p1003 .r34-stats-mark[data-kind="seen"]', { timeout: 3000 });
    check('FastView++ Öffnen markiert p1003 als viewed', true);

    // 3. FastView++ Download: Blob-Download + downloaded-Markierung
    const downloadPromise = page.waitForEvent('download', { timeout: 5000 }).catch(() => null);
    await page.click('.r34-fv-view .r34-fv-download');
    const download = await downloadPromise;
    check('FastView++ Download startet Datei-Download', !!download);
    if (download) check('Download-Dateiname r34_1003.jpg', download.suggestedFilename() === 'r34_1003.jpg', download.suggestedFilename());
    await page.waitForSelector('#p1003 .r34-stats-mark[data-kind="dl"]', { timeout: 3000 });
    check('FastView++ Download markiert p1003 als downloaded', true);
    const downloadedStore = await page.evaluate(() => JSON.parse(localStorage.getItem('__gm__r34_downloaded_posts') || '{}'));
    check('Downloaded-Liste enthält 1003', !!downloadedStore['1003'], downloadedStore);
    await page.keyboard.press('Escape');
    await page.waitForFunction(() => document.querySelector('.r34-fv-view')?.style.pointerEvents === 'none', null, { timeout: 3000 });
    check('Esc schließt FastView++', true);

    // 4. Default-Tuning: „Page N“-Trenner beim Nachladen
    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForSelector('#p1002', { timeout: 9000 });
    const defaultDividers = await page.locator('.r34th-page-divider').allTextContents();
    check('Default: Page-N-Trenner vorhanden', defaultDividers.length >= 2, defaultDividers);
    check('Default: erster Trenner heißt Page 1', defaultDividers[0]?.trim() === 'Page 1', defaultDividers[0]);

    // 5. Panel: neue Sektionen + Tuning speichern (Reload)
    await page.click('.r34-panel-btn');
    await page.waitForSelector('.r34-panel-overlay');
    const titles = (await navTitles()).map((t) => t.trim());
    check('Panel-Navigation enthält neue Sektionen',
        ['Viewed & downloaded', 'Favorites', 'Infinite scroll', 'API key & Drive'].every((t) => titles.includes(t)), titles);

    // Favorites-Sektion: Schalter, Aktionen, Auto-Scan
    await page.locator('.r34-panel-nav nav button', { hasText: 'Favorites' }).click();
    check('Favorites: 3 Schalter', await page.locator('.r34-panel-body input[type="checkbox"]').count() === 3);
    check('Favorites Enhancer-Schalter an', await page.isChecked('#r34-panel-set-favoritesEnhancer')
        && await page.isChecked('#r34-panel-set-favHighlight') && await page.isChecked('#r34-panel-set-favGallery'));
    check('Favorites-Aktionen vorhanden',
        await page.locator('#r34-panel-fav-scan, #r34-panel-fav-retry, #r34-panel-fav-cancel, #r34-panel-fav-export, #r34-panel-fav-import').count() === 5);
    await page.waitForFunction(() => (document.querySelector('.r34-panel-fav-status')?.textContent || '').includes('1 favorites'), null, { timeout: 5000 });
    check('Favorites-Status zeigt Cache (1 favorites)', true);
    await page.selectOption('#r34-panel-fav-autoscan', '15min');
    await page.waitForFunction(() => localStorage.getItem('autoScan') === '15min', null, { timeout: 3000 });
    check('Auto-Scan speichert 15min', true);
    await page.selectOption('#r34-panel-fav-autoscan', 'off');
    await page.waitForFunction(() => localStorage.getItem('autoScan') === 'off', null, { timeout: 3000 });
    check('Auto-Scan aus speichert off', true);

    await page.locator('.r34-panel-nav nav button', { hasText: 'Infinite scroll' }).click();
    check('Tuning-Defaults im Panel',
        await page.inputValue('#r34-panel-num-loadDistance') === '600'
        && await page.inputValue('#r34-panel-num-preloadDistance') === '2200'
        && await page.inputValue('#r34-panel-num-parkDistance') === '4000');
    check('Toggles Default an',
        await page.isChecked('#r34-panel-tune-parkEnabled') && await page.isChecked('#r34-panel-tune-pageDividers'));

    await page.fill('#r34-panel-num-loadDistance', '900');
    await page.fill('#r34-panel-num-preloadDistance', '3200');
    await page.fill('#r34-panel-num-parkDistance', '6000');
    await page.locator('.r34-sw[for="r34-panel-tune-parkEnabled"]').click();
    await page.locator('.r34-sw[for="r34-panel-tune-pageDividers"]').click();
    check('Toggles ausgeschaltet',
        !(await page.isChecked('#r34-panel-tune-parkEnabled')) && !(await page.isChecked('#r34-panel-tune-pageDividers')));

    await Promise.all([
        page.waitForNavigation({ waitUntil: 'load', timeout: 8000 }),
        page.click('.r34-save'),
    ]);
    const tuning = await page.evaluate(() => JSON.parse(localStorage.getItem('r34_scroll_tuning') || '{}'));
    check('Save speichert r34_scroll_tuning', tuning.loadDistance === 900 && tuning.preloadDistance === 3200 && tuning.parkDistance === 6000, tuning);
    check('Save speichert Schalter aus', tuning.parkEnabled === false && tuning.pageDividers === false, tuning);
    const savedFlags = await page.evaluate(() => JSON.parse(localStorage.getItem('r34_feature_flags') || '{}'));
    check('Save speichert 24 Flags inkl. Favorites',
        Object.keys(savedFlags).length === 24 && savedFlags.favoritesEnhancer === true && savedFlags.favHighlight === true && savedFlags.favGallery === true, savedFlags);

    // 6. Nach Reload: Werte bleiben, Stats bleiben, Dividers aus, Custom-Distanz lädt Seite 2
    await inject();
    await page.waitForSelector('#p1004 .r34-stats-mark[data-kind="dl"]', { timeout: 5000 });
    check('Stats-Markierung übersteht Reload', true);
    check('p1003 bleibt downloaded (gespeichert)', await page.locator('#p1003 .r34-stats-mark[data-kind="dl"]').count() === 1);
    await page.click('.r34-panel-btn');
    await page.locator('.r34-panel-nav nav button', { hasText: 'Infinite scroll' }).click();
    check('Tuning nach Reload im Panel erhalten',
        await page.inputValue('#r34-panel-num-loadDistance') === '900'
        && await page.inputValue('#r34-panel-num-preloadDistance') === '3200'
        && await page.inputValue('#r34-panel-num-parkDistance') === '6000');
    check('Toggles nach Reload aus',
        !(await page.isChecked('#r34-panel-tune-parkEnabled')) && !(await page.isChecked('#r34-panel-tune-pageDividers')));
    await page.click('.r34-cancel');

    await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
    await page.waitForSelector('#p1002', { timeout: 9000 });
    const dividersOff = await page.locator('.r34th-page-divider').count();
    check('Dividers aus: keine Page-N-Trenner nach Seite 2', dividersOff === 0, dividersOff);

    // 7. API-Key-Seite: Remove, ungültige Eingabe, Save, Test
    await page.click('.r34-panel-btn');
    await page.locator('.r34-panel-nav nav button', { hasText: 'API key' }).click();
    await waitStatus('user ID ' + USER_ID);
    check('API-Key-Seite zeigt gespeicherten Key', (await statusText()).includes('user ID ' + USER_ID));

    await page.click('.r34-panel-apikey-remove');
    await waitStatus('Key removed');
    check('Remove löscht Key aus dem Storage', await page.evaluate(() => localStorage.getItem('__gm__r34_api_key') === null));
    check('Remove löscht User-ID', await page.evaluate(() => localStorage.getItem('__gm__r34_user_id') === null));

    await page.fill('.r34-panel-apikey-input', 'nicht-gueltig');
    await page.click('.r34-panel-apikey-save');
    await waitStatus('does not look like');
    check('Ungültige Eingabe → Fehlermeldung, nichts gespeichert', await page.evaluate(() => localStorage.getItem('__gm__r34_api_key') === null));

    await page.fill('.r34-panel-apikey-input', `&api_key=${API_KEY}&user_id=${USER_ID}`);
    await page.click('.r34-panel-apikey-save');
    await waitStatus('Saved in this browser');
    const storedKey = await page.evaluate(() => localStorage.getItem('__gm__r34_api_key'));
    check('Save speichert API-Key', storedKey === JSON.stringify(API_KEY), storedKey);
    check('Eingabefeld nach Save geleert', await page.inputValue('.r34-panel-apikey-input') === '');

    await page.click('.r34-panel-apikey-test');
    await page.waitForFunction(() => /It works|did not accept/.test(document.querySelector('.r34-panel-apikey-status:not(.r34-panel-drive-status)')?.textContent || ''), null, { timeout: 5000 });
    check('„Test the key“ meldet Erfolg', (await statusText()).includes('It works'), await statusText());
    const gmRequests = await page.evaluate(() => window.__e2eGmRequests || []);
    check('Test fragt api.rule34.xxx mit Key', gmRequests.some((u) => u.startsWith('https://api.rule34.xxx/') && u.includes('api_key=' + API_KEY)));

    // 8. Google Drive Client-ID im selben Bereich („API key & Drive“)
    check('Google-Drive-Karte im API-Bereich', await page.locator('#r34-panel-drive-card').count() === 1);
    await page.fill('.r34-panel-drive-input', 'kaputt');
    await page.click('.r34-panel-drive-save');
    await page.waitForFunction(() => (document.querySelector('.r34-panel-drive-status')?.textContent || '').includes('does not look like'), null, { timeout: 3000 });
    check('Ungültige Drive-Client-ID → Fehlermeldung', true);
    check('Ungültige Drive-Client-ID wird nicht gespeichert', await page.evaluate(() => localStorage.getItem('driveClientId') === null));
    const CLIENT_ID = '1234567890-abc.apps.googleusercontent.com';
    await page.fill('.r34-panel-drive-input', CLIENT_ID);
    await page.click('.r34-panel-drive-save');
    await page.waitForFunction(() => (document.querySelector('.r34-panel-drive-status')?.textContent || '').includes('Saved in this browser'), null, { timeout: 3000 });
    const storedClientId = await page.evaluate(() => localStorage.getItem('driveClientId'));
    check('Drive-Client-ID gespeichert', storedClientId === CLIENT_ID, storedClientId);
    await page.click('.r34-panel-drive-remove');
    await page.waitForFunction(() => (document.querySelector('.r34-panel-drive-status')?.textContent || '').includes('Client ID removed'), null, { timeout: 3000 });
    check('Drive-Client-ID entfernt', await page.evaluate(() => localStorage.getItem('driveClientId') === null));
    await page.click('.r34-cancel');

    // 8b. Regression: Tab-Wechsel auf einer Suchliste mit gespeicherter Favorites-userId
    //     darf nicht neu laden; Panel-Scan ist auf Nicht-Favoriten-Seiten gesperrt.
    await page.evaluate(() => localStorage.setItem('userId', JSON.stringify('12345')));
    let listReloads = 0;
    const onListRequest = (req) => { if (req.url() === LIST_URL) listReloads++; };
    page.on('request', onListRequest);
    await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
    await page.waitForTimeout(700);
    page.off('request', onListRequest);
    check('Tab-Wechsel auf Suchliste mit gespeicherter userId lädt nicht neu', listReloads === 0, listReloads);
    await page.click('.r34-panel-btn');
    await page.waitForSelector('.r34-panel-overlay');
    await page.locator('.r34-panel-nav nav button', { hasText: 'Favorites' }).click();
    await page.click('#r34-panel-fav-scan');
    const scanHint = await page.locator('.r34-panel-fav-status').textContent();
    const thumbsAfterScan = await page.locator('#content > div.image-list span.thumb').count();
    check('Panel-Scan auf Suchliste → Hinweis, Galerie unverändert',
        scanHint.includes('favorites page first') && thumbsAfterScan > 0, { scanHint, thumbsAfterScan });
    await page.click('.r34-cancel');

    check('Keine ungefangenen JS-Fehler im Browser', pageErrors.length === 0, pageErrors.slice(0, 3));

    // 9. Favoriten-Seite: Toolbar, Scan mit gemockten Seiten, Export-Dialog
    const favPage = await context.newPage();
    const favErrors = [];
    const favRequests = [];
    favPage.on('pageerror', (err) => favErrors.push(String(err)));
    favPage.on('request', (req) => favRequests.push(req.url()));
    await favPage.route('**/*', async (route) => {
        const url = new URL(route.request().url());
        if (url.hostname === 'rule34.xxx' && url.pathname === '/index.php'
            && url.searchParams.get('page') === 'favorites' && url.searchParams.get('s') === 'view') {
            const pid = Number(url.searchParams.get('pid') || '0');
            const ids = pid === 0 ? [1001, 1002, 1003] : (pid === 50 ? [1004, 1005, 1006] : []);
            return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: favoritesPage(ids) });
        }
        if (['img.rule34.xxx', 'wimg.rule34.xxx', 'api-cdn.rule34.xxx'].includes(url.hostname)) {
            return route.fulfill({ status: 200, contentType: 'image/png', body: PNG });
        }
        return route.abort();
    });
    await favPage.goto(FAV_URL, { waitUntil: 'load' });
    await seedFavoritesCache(favPage, [
        { id: '1003', src: '//img.rule34.xxx/1003.jpg', link: 'index.php?page=post&s=view&id=1003', score: 1 },
        { id: '1005', src: '//img.rule34.xxx/1005.jpg', link: 'index.php?page=post&s=view&id=1005', score: 2 },
    ]);
    await favPage.addScriptTag({ path: BUNDLE });
    await favPage.waitForSelector('#r34-fav-toolbar', { timeout: 10000 });
    check('Favoriten-Toolbar auf der Favoriten-Seite eingehängt', await favPage.locator('#r34-fav-toolbar').count() === 1);
    await favPage.waitForSelector('#p1004', { timeout: 8000 });
    check('Infinite Scroll lädt auf der Favoriten-Seite Seite 2 nach', await favPage.locator('#p1004').count() === 1);
    await favPage.waitForFunction(() => {
        const img = document.querySelector('.r34th-page-block #p1005 img');
        return !!img && img.style.boxShadow.includes('255, 0, 0');
    }, null, { timeout: 5000 });
    check('Infinite Scroll: gecachter Favorit im nachgeladenen Block bekommt roten Rahmen', true);
    const favPidRequests = favRequests.filter((u) => /[?&]pid=/.test(u));
    check('Favoriten-Seite: Infinite Scroll fragt pid ab', favPidRequests.some((u) => /[?&]pid=50(?:&|$)/.test(u)), favPidRequests);
    const toolbarLabels = (await favPage.locator('#r34-fav-toolbar button').allTextContents()).map((t) => t.trim());
    check('Toolbar hat Search, Export, Import',
        ['Search', 'Export', 'Import'].every((label) => toolbarLabels.includes(label)), toolbarLabels);

    await favPage.locator('#r34-fav-toolbar button', { hasText: 'Search' }).click();
    await favPage.waitForFunction(() => (document.getElementById('progress')?.textContent || '').includes('scanned'), null, { timeout: 15000 });
    check('Scan meldet scanned', true);
    const cachedCount = await favPage.evaluate(() => new Promise((resolve, reject) => {
        const req = indexedDB.open('R34FavDB', 1);
        req.onsuccess = () => {
            const db = req.result;
            const get = db.transaction('favoritesStore', 'readonly').objectStore('favoritesStore').get('allImagesPayload');
            get.onsuccess = () => { db.close(); resolve(get.result?.images?.length || 0); };
            get.onerror = () => reject(get.error);
        };
        req.onerror = () => reject(req.error);
    }));
    check('Scan speichert 3 Favoriten in IndexedDB', cachedCount === 3, cachedCount);
    check('Scan rendert 3 Thumbs in die Galerie', await favPage.locator('#content > div.image-list span.thumb').count() === 3);

    await favPage.click('.r34-panel-btn');
    await favPage.waitForSelector('.r34-panel-overlay');
    await favPage.locator('.r34-panel-nav nav button', { hasText: 'Favorites' }).click();
    await favPage.waitForFunction(() => (document.querySelector('.r34-panel-fav-status')?.textContent || '').includes('3 favorites'), null, { timeout: 5000 });
    check('Panel Favorites zeigt Cache-Status (3 favorites)', true);
    await favPage.click('#r34-panel-fav-export');
    await favPage.waitForSelector('.r34-fav-modal-overlay', { timeout: 5000 });
    check('Export-Dialog öffnet über dem Panel',
        (await favPage.locator('.r34-fav-modal-overlay h3').textContent()) === 'Favoriten exportieren');
    await favPage.keyboard.press('Escape');
    await favPage.waitForFunction(() => !document.querySelector('.r34-fav-modal-overlay'), null, { timeout: 3000 });
    check('Esc schließt den Export-Dialog, Panel bleibt offen',
        await favPage.locator('.r34-panel-overlay').evaluate((el) => el.style.display === 'flex'));
    check('Keine ungefangenen JS-Fehler auf der Favoriten-Seite', favErrors.length === 0, favErrors.slice(0, 3));
    await favPage.close();
    // Regression: Die Enhancer-Galerie (hier: Klick auf Score) übernimmt die Liste und
    // stoppt den Infinite Scroll – danach darf kein weiterer pid-Abruf dazukommen.
    const galPage = await context.newPage();
    const galErrors = [];
    const galRequests = [];
    galPage.on('pageerror', (err) => galErrors.push(String(err)));
    galPage.on('request', (req) => galRequests.push(req.url()));
    await galPage.route('**/*', async (route) => {
        const url = new URL(route.request().url());
        if (url.hostname === 'rule34.xxx' && url.pathname === '/index.php'
            && url.searchParams.get('page') === 'favorites' && url.searchParams.get('s') === 'view') {
            const pid = Number(url.searchParams.get('pid') || '0');
            const ids = pid === 0 ? [1001, 1002, 1003] : (pid === 50 ? [1004, 1005, 1006] : []);
            return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: favoritesPage(ids) });
        }
        if (['img.rule34.xxx', 'wimg.rule34.xxx', 'api-cdn.rule34.xxx'].includes(url.hostname)) {
            return route.fulfill({ status: 200, contentType: 'image/png', body: PNG });
        }
        return route.abort();
    });
    await galPage.goto(FAV_URL, { waitUntil: 'load' });
    await seedFavoritesCache(galPage, [
        { id: '1001', src: '//img.rule34.xxx/1001.jpg', link: 'index.php?page=post&s=view&id=1001', score: 1 },
        { id: '1002', src: '//img.rule34.xxx/1002.jpg', link: 'index.php?page=post&s=view&id=1002', score: 2 },
        { id: '1003', src: '//img.rule34.xxx/1003.jpg', link: 'index.php?page=post&s=view&id=1003', score: 3 },
    ]);
    await galPage.addScriptTag({ path: BUNDLE });
    await galPage.waitForSelector('#r34-fav-toolbar', { timeout: 10000 });
    await galPage.waitForSelector('#p1004', { timeout: 8000 });
    await galPage.locator('#r34-fav-toolbar button', { hasText: 'Search' }).click();
    await galPage.waitForSelector('#content > div.image-list a#p1002', { timeout: 15000 });
    const pidsBeforeScore = galRequests.filter((u) => /[?&]pid=/.test(u)).length;
    await galPage.locator('#r34-fav-toolbar button', { hasText: 'Score' }).click();
    await galPage.waitForTimeout(700);
    const pidsAfterScore = galRequests.filter((u) => /[?&]pid=/.test(u)).length;
    check('Enhancer-Galerie stoppt Infinite Scroll auf der Favoriten-Seite (Search/Score)',
        pidsAfterScore === pidsBeforeScore, { pidsBeforeScore, pidsAfterScore });
    const galThumbs = await galPage.locator('#content > div.image-list span.thumb').count();
    check('Score-Galerie zeigt die gescannten Favoriten', galThumbs === 3, galThumbs);
    check('Keine ungefangenen JS-Fehler in der Enhancer-Galerie', galErrors.length === 0, galErrors.slice(0, 3));
    await galPage.close();
    // Regression: SPA-Wechsel auf eine andere Favoriten-Seite, bei dem rule34
    // #content erst NACH pushState austauscht – Highlight muss danach neu binden.
    const spaPage = await context.newPage();
    const spaErrors = [];
    spaPage.on('pageerror', (err) => spaErrors.push(String(err)));
    await spaPage.route('**/*', async (route) => {
        const url = new URL(route.request().url());
        if (url.hostname === 'rule34.xxx' && url.pathname === '/index.php'
            && url.searchParams.get('page') === 'favorites' && url.searchParams.get('s') === 'view') {
            const pid = Number(url.searchParams.get('pid') || '0');
            const ids = pid === 0 ? [1001, 1002, 1003] : [];
            return route.fulfill({ status: 200, contentType: 'text/html; charset=utf-8', body: favoritesPage(ids) });
        }
        if (['img.rule34.xxx', 'wimg.rule34.xxx', 'api-cdn.rule34.xxx'].includes(url.hostname)) {
            return route.fulfill({ status: 200, contentType: 'image/png', body: PNG });
        }
        return route.abort();
    });
    await spaPage.goto(FAV_URL, { waitUntil: 'load' });
    await seedFavoritesCache(spaPage, [{ id: '1001', src: '//img.rule34.xxx/1001.jpg', link: 'index.php?page=post&s=view&id=1001', score: 1 }]);
    await spaPage.addScriptTag({ path: BUNDLE });
    await spaPage.waitForSelector('#r34-fav-toolbar', { timeout: 10000 });
    await spaPage.waitForFunction(() => {
        const img = document.querySelector('#p1001 img');
        return !!img && img.style.boxShadow.includes('255, 0, 0');
    }, null, { timeout: 5000 });
    // Erst URL-Wechsel (alte Liste noch da), dann Content-Tausch wie bei rule34.
    await spaPage.evaluate(() => history.pushState({}, '', 'index.php?page=favorites&s=view&id=54321'));
    await spaPage.waitForTimeout(50);
    await spaPage.evaluate(() => {
        const oldContent = document.getElementById('content');
        const next = document.createElement('div');
        next.id = 'content';
        next.innerHTML = '<div class="image-list"><span class="thumb" id="p7777"><a href="index.php?page=post&s=view&id=1001"><img src="//img.rule34.xxx/1001.jpg" alt=""></a></span></div>';
        oldContent.replaceWith(next);
    });
    await spaPage.waitForFunction(() => {
        const img = document.querySelector('#content > div.image-list #p7777 img');
        return !!img && img.style.boxShadow.includes('255, 0, 0');
    }, null, { timeout: 5000 });
    check('SPA-Content-Tausch nach pushState: neue Favoriten-Liste bekommt roten Rahmen', true);
    check('Keine ungefangenen JS-Fehler nach SPA-Content-Tausch', spaErrors.length === 0, spaErrors.slice(0, 3));
    await spaPage.close();
} catch (error) {
    fail++;
    console.log('  ✗ E2E abgebrochen: ' + (error && error.message ? error.message : error));
    if (pageErrors.length) console.log('  Page-Errors:', pageErrors.slice(0, 5));
} finally {
    await browser.close();
}

console.log(`\nErgebnis: ${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
