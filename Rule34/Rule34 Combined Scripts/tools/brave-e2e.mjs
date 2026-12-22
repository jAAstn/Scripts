// tools/brave-e2e.mjs – End-to-End-Prüfung des gebauten Userscripts in Brave Nightly.
// Startet Brave headless über playwright-core, mockt die rule34-Seiten per
// page.route und prüft Panel (Infinite-Scroll-Tuning, API-Key-Seite),
// FastView++ (Overlay + Download) sowie Viewed/Downloaded-Markierungen.
// Lauf: npm run test:brave   (Brave-Pfad per BRAVE_PATH überschreibbar)
// Blockiert eine System-Policy Brave-remote-debugging, fällt das Skript auf
// das Playwright-Chromium zurück (gleiche Engine, gleiche Prüfungen).
/* global window, document */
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
const statusText = () => page.locator('.r34-panel-apikey-status').textContent();
const waitStatus = (part) => page.waitForFunction((text) => {
    const el = document.querySelector('.r34-panel-apikey-status');
    return !!el && el.textContent.includes(text);
}, part, { timeout: 5000 });
const navTitles = () => page.locator('.r34-panel-nav nav button').allTextContents();

console.log('Browser-E2E mit ' + engine + ' (Bundle ' + path.basename(BUNDLE) + '):');
try {
    const bundleText = fs.readFileSync(BUNDLE, 'utf8');
    check('Bundle @version entspricht src/version.js (v' + SRC_VERSION + ')', bundleText.includes('// @version      ' + SRC_VERSION));
    await page.goto(LIST_URL, { waitUntil: 'load' });
    await inject();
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
        ['Viewed & downloaded', 'Infinite scroll', 'API key'].every((t) => titles.includes(t)), titles);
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
    await page.waitForFunction(() => /It works|did not accept/.test(document.querySelector('.r34-panel-apikey-status')?.textContent || ''), null, { timeout: 5000 });
    check('„Test the key“ meldet Erfolg', (await statusText()).includes('It works'), await statusText());
    const gmRequests = await page.evaluate(() => window.__e2eGmRequests || []);
    check('Test fragt api.rule34.xxx mit Key', gmRequests.some((u) => u.startsWith('https://api.rule34.xxx/') && u.includes('api_key=' + API_KEY)));

    check('Keine ungefangenen JS-Fehler im Browser', pageErrors.length === 0, pageErrors.slice(0, 3));
} catch (error) {
    fail++;
    console.log('  ✗ E2E abgebrochen: ' + (error && error.message ? error.message : error));
    if (pageErrors.length) console.log('  Page-Errors:', pageErrors.slice(0, 5));
} finally {
    await browser.close();
}

console.log(`\nErgebnis: ${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
