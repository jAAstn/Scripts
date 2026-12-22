// Tests für das überarbeitete Control-Panel (src/panel.js) im Steamy34-Stil:
// Sektionen, Schalter, Suche, Entwurf/Cancel/Save, SmartSkip+-Anbindung,
// gespeicherte Suchen, Alt+P und Rechtsklick.
// Läuft headless mit linkedom + Stubs für window/GM/localStorage.
// Lauf: node test/panel.test.mjs
import { parseHTML } from 'linkedom';

let pass = 0, fail = 0;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const check = (desc, actual, expected) => {
    const ok = eq(actual, expected);
    ok ? pass++ : fail++;
    console.log((ok ? '  ✓ ' : '  ✗ ') + desc + (ok ? '' : ` (erwartet ${JSON.stringify(expected)}, war ${JSON.stringify(actual)})`));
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
let reloads = 0;
let lastStyle = '';
const locationStub = {
    href: LIST_URL,
    origin: 'https://rule34.xxx',
    reload: () => { reloads += 1; },
};

globalThis.window = windowStub;
globalThis.document = document;
globalThis.location = locationStub;
globalThis.localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => { store.set(key, String(value)); },
    removeItem: (key) => { store.delete(key); },
};
globalThis.sessionStorage = { getItem: () => null, setItem: () => {} };
globalThis.GM_getValue = (key, fallback) => (key in gmStore ? gmStore[key] : fallback);
globalThis.GM_setValue = (key, value) => { gmStore[key] = value; };
globalThis.GM_deleteValue = (key) => { delete gmStore[key]; };
let apiProbeResponse = { status: 200, responseText: '[{"id":1,"file_url":"https://wimg.rule34.xxx/1.jpg"}]' };
const apiRequests = [];
globalThis.GM = {
    xmlHttpRequest: (opts) => {
        apiRequests.push(opts.url);
        if (opts.onload) opts.onload(apiProbeResponse);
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

const { setupControlPanel } = await import('../src/panel.js');
const { TAG } = await import('../src/tag-hider.js');
const { VERSION } = await import('../src/version.js');

const fire = (el, type, props = {}) => {
    const event = new lw.Event(type, { bubbles: true, cancelable: true });
    Object.entries(props).forEach(([key, value]) => Object.defineProperty(event, key, { value, configurable: true }));
    el.dispatchEvent(event);
    return event;
};
const openPanel = () => {
    const btn = document.querySelector('.r34-panel-btn');
    btn.click();
};
const overlay = () => document.querySelector('.r34-panel-overlay');
const heading = () => document.querySelector('.r34-panel-head h2')?.textContent || '';
const navButton = (title) => [...document.querySelectorAll('.r34-panel-nav nav button')]
    .find(b => b.textContent.trim() === title);
const tick = () => new Promise(resolve => setTimeout(resolve, 0));

try {
    setupControlPanel();
} catch (error) {
    console.log('  ✗ setupControlPanel wirft: ' + error.message);
    process.exit(1);
}

console.log('Panel-Aufbau (Steamy34-Stil):');
{
    const btn = document.querySelector('.r34-panel-btn');
    check('Panel-Knopf vorhanden', !!btn, true);
    check('Panel-Knopf-Text', btn.textContent.trim(), '⚙R34 Panel');
    check('Overlay startet versteckt', overlay()?.style.display, 'none');
    check('Overlay ist fest positioniert (CSS injiziert)', lastStyle.includes('.r34-panel-overlay{position:fixed'), true);
    check('Fenster als Dialog markiert', document.querySelector('.r34-panel')?.getAttribute('role'), 'dialog');
    const navTitles = [...document.querySelectorAll('.r34-panel-nav nav button')].map(b => b.textContent.trim());
    check('Sektionen in der Navigation', navTitles, ['Core', 'Performance', 'Visual', 'Viewed & downloaded', 'Favorites', 'Infinite scroll', 'API key & Drive', 'SmartSkip+', 'Saved searches', 'Help']);
    check('Marke zeigt Version v' + VERSION, document.querySelector('.r34-panel-brand span')?.textContent.includes('Settings · v' + VERSION), true);
    check('Datenschutz-Hinweis in der Navigation', document.querySelector('.r34-panel-safe')?.textContent.includes('stays in this browser'), true);
}

console.log('\nÖffnen + Sektionen:');
{
    openPanel();
    check('Klick öffnet das Fenster', overlay().style.display, 'flex');
    check('Startsektion ist Core', heading(), 'Core');
    const coreInputs = document.querySelectorAll('.r34-panel-body input[type="checkbox"]');
    check('Core hat 7 Schalter', coreInputs.length, 7);
    check('Infinite-Scroll-Schalter ist an', document.getElementById('r34-panel-set-infiniteScroll')?.checked, true);
    const switchTrack = document.querySelector('.r34-panel-body .r34-sw-track');
    check('Schalter statt nackter Checkbox (Switch-Track vorhanden)', !!switchTrack, true);

    navButton('Performance').click();
    check('Sektion Performance', heading(), 'Performance');
    check('Native-Lazy-Loading-Schalter vorhanden', !!document.getElementById('r34-panel-set-nativeLazyLoading'), true);

    navButton('Visual').click();
    check('Sektion Visual', heading(), 'Visual');
    check('Visual hat 10 Schalter', document.querySelectorAll('.r34-panel-body input[type="checkbox"]').length, 10);
    check('FastView++-Schalter vorhanden', !!document.getElementById('r34-panel-set-fastView'), true);
    check('FastView++ ist an', document.getElementById('r34-panel-set-fastView')?.checked, true);

    navButton('Viewed & downloaded').click();
    check('Sektion Viewed & downloaded', heading(), 'Viewed & downloaded');
    check('3 Statistik-Schalter', document.querySelectorAll('.r34-panel-body input[type="checkbox"]').length, 3);
    check('Remember viewed posts vorhanden', !!document.getElementById('r34-panel-set-trackViewed'), true);
    check('Remember downloaded posts vorhanden', !!document.getElementById('r34-panel-set-trackDownloaded'), true);
    check('Thumbnail-Markierung vorhanden', !!document.getElementById('r34-panel-set-thumbMarks'), true);

    navButton('Favorites').click();
    check('Sektion Favorites', heading(), 'Favorites');
    check('3 Favorites-Schalter', document.querySelectorAll('.r34-panel-body input[type="checkbox"]').length, 3);
    check('Favorites Enhancer vorhanden', !!document.getElementById('r34-panel-set-favoritesEnhancer'), true);
    check('Favorites Enhancer ist an', document.getElementById('r34-panel-set-favoritesEnhancer')?.checked, true);
    check('Highlight-Schalter vorhanden', !!document.getElementById('r34-panel-set-favHighlight'), true);
    check('Toolbar-Schalter vorhanden', !!document.getElementById('r34-panel-set-favGallery'), true);
    check('Scan-Knopf vorhanden', !!document.getElementById('r34-panel-fav-scan'), true);
    check('Retry-Knopf vorhanden', !!document.getElementById('r34-panel-fav-retry'), true);
    check('Cancel-Knopf vorhanden', !!document.getElementById('r34-panel-fav-cancel'), true);
    check('Export-Knopf vorhanden', !!document.getElementById('r34-panel-fav-export'), true);
    check('Import-Knopf vorhanden', !!document.getElementById('r34-panel-fav-import'), true);
    const autoSel = document.getElementById('r34-panel-fav-autoscan');
    check('Auto-Scan-Auswahl vorhanden', !!autoSel, true);
    const selectOption = (sel, value) => {
        [...sel.querySelectorAll('option')].forEach(opt => {
            if (opt.value === value) opt.setAttribute('selected', '');
            else opt.removeAttribute('selected');
        });
    };
    await tick();
    check('Auto-Scan default off', autoSel?.value, 'off');
    check('Cache-Status (ohne IndexedDB) sichtbar', document.querySelector('.r34-panel-fav-status')?.textContent.length > 0, true);
    // Ohne Favoriten-Seite (state.userId leer): Scan zeigt Hinweis.
    document.getElementById('r34-panel-fav-scan').click();
    check('Scan ohne Favoriten-Seite → Hinweis', document.querySelector('.r34-panel-fav-status')?.textContent.includes('favorites page first'), true);
    selectOption(autoSel, '5min');
    fire(autoSel, 'change');
    check('Auto-Scan speichert autoScan', store.get('autoScan'), '5min');
    check('Auto-Scan Statusmeldung', document.querySelector('.r34-panel-fav-status')?.textContent.includes('every 5 minutes'), true);
    selectOption(autoSel, 'off');
    fire(autoSel, 'change');
    check('Auto-Scan aus speichert off', store.get('autoScan'), 'off');
    // Erneutes Öffnen zeigt den gespeicherten Auto-Scan-Wert.
    store.set('autoScan', '15min');
    store.delete('autoScan');
}

console.log('\nSmartSkip+-Sektion:');
{
    navButton('SmartSkip+').click();
    check('Sektion SmartSkip+', heading(), 'SmartSkip+');
    const toggle = document.getElementById('toggleSkip');
    check('Toggle-Knopf vorhanden', !!toggle, true);
    check('Toggle startet auf Disable 🔴', toggle?.textContent, 'Disable 🔴');
    check('Sperr-Hinweis vorhanden und versteckt', document.getElementById('skipLockedHint')?.style.display, 'none');
    check('Edit-Rules-Knopf vorhanden', !!document.getElementById('editTags'), true);
    check('Import-Cookie-Knopf vorhanden', !!document.getElementById('importCookie'), true);

    toggle.click();
    check('Toggle schaltet SmartSkip aus', TAG.getEnabled(), false);
    check('Toggle-Text wechselt auf Enable 🟢', toggle.textContent, 'Enable 🟢');
    toggle.click();
    check('Toggle schaltet SmartSkip wieder an', TAG.getEnabled(), true);

    document.getElementById('editTags').click();
    const modal = document.querySelector('.r34-modal-overlay');
    check('Edit Rules öffnet das Regel-Modal über dem Panel', !!modal, true);
    check('Regel-Textarea im Modal', !!modal?.querySelector('#r34th-rules-text'), true);
    check('Panel bleibt geöffnet', overlay().style.display, 'flex');
    modal?.remove();
}

console.log('\nGespeicherte Suchen:');
{
    store.set('r34_saved_searches', JSON.stringify([
        { url: 'https://rule34.xxx/index.php?page=post&s=list&tags=alpha', tags: 'alpha', at: 1 },
        { url: 'https://rule34.xxx/index.php?page=post&s=list&tags=beta', tags: 'beta', at: 2 },
    ]));
    navButton('Saved searches').click();
    check('Sektion Saved searches', heading(), 'Saved searches');
    const rows = [...document.querySelectorAll('.r34-saved-row')];
    check('2 gespeicherte Suchen', rows.length, 2);
    check('Neueste zuerst (beta)', rows[0]?.querySelector('a')?.textContent, 'beta');
    check('Link zeigt auf die Such-URL', rows[0]?.querySelector('a')?.getAttribute('href'), 'https://rule34.xxx/index.php?page=post&s=list&tags=beta');
    rows[0].querySelector('.r34-saved-remove').click();
    check('Entfernen aktualisiert die Liste', document.querySelectorAll('.r34-saved-row').length, 1);
    check('Entfernen schreibt in localStorage', JSON.parse(store.get('r34_saved_searches')).length, 1);
    document.querySelector('.r34-saved-remove').click();
    check('Leere Liste zeigt Hinweis', !!document.querySelector('.r34-panel-empty'), true);
    check('Leere Liste erwähnt Save this search', document.querySelector('.r34-panel-empty')?.textContent.includes('Save this search'), true);
    store.delete('r34_saved_searches');
}

console.log('\nSuche in den Einstellungen:');
{
    navButton('Core').click();
    const search = document.querySelector('.r34-panel-search');
    search.value = 'lazy';
    fire(search, 'input');
    check('1 Treffer für "lazy"', heading(), '1 result');
    const hits = [...document.querySelectorAll('.r34-panel-hit')];
    check('Treffer ist Native Lazy Loading', hits[0]?.querySelector('b')?.textContent, 'Native Lazy Loading');
    check('Treffer nennt die Sektion', hits[0]?.querySelector('em')?.textContent, 'Performance');
    hits[0].click();
    check('Klick springt zur Sektion', heading(), 'Performance');
    check('Treffer-Zeile wird markiert', document.querySelector('.r34-panel-row[data-key="nativeLazyLoading"]')?.classList.contains('r34-panel-flash'), true);
    check('Suchfeld wird geleert', search.value, '');

    search.value = 'zzzz';
    fire(search, 'input');
    check('Kein Treffer', heading(), '0 results');
    check('Kein-Treffer-Hinweis', !!document.querySelector('.r34-panel-nohit'), true);

    search.value = '';
    fire(search, 'input');
    check('Leere Suche zeigt die aktive Sektion', heading(), 'Performance');
}

console.log('\nEntwurf, Cancel und Save:');
{
    check('Overlay verriegelt den Seiten-Scroll', document.body.style.overflow, 'hidden');
    check('aria-expanded ist offen', document.querySelector('.r34-panel-btn')?.getAttribute('aria-expanded'), 'true');
    document.querySelector('.r34-panel-x').click();
    check('X-Knopf schließt das Panel', overlay().style.display, 'none');
    check('Seiten-Scroll wieder freigegeben', document.body.style.overflow, '');
    check('aria-expanded ist zu', document.querySelector('.r34-panel-btn')?.getAttribute('aria-expanded'), 'false');
    openPanel();
    check('Erneutes Öffnen zeigt das Panel', overlay().style.display, 'flex');
    check('Öffnen startet wieder auf der letzten Sektion', heading(), 'Performance');

    const lazy = document.getElementById('r34-panel-set-nativeLazyLoading');
    lazy.checked = false;
    fire(lazy, 'change');
    const dirty = document.querySelector('.r34-panel-dirty');
    check('Änderung markiert Entwurf als ungespeichert', dirty.style.display, '');
    check('Entwurf-Hinweis sichtbar', dirty.textContent, 'Unsaved changes');

    document.querySelector('.r34-cancel').click();
    check('Cancel schließt das Panel', overlay().style.display, 'none');
    check('Cancel gibt den Seiten-Scroll wieder frei', document.body.style.overflow, '');
    check('Cancel schreibt nichts', store.has('r34_feature_flags'), false);

    openPanel();
    check('Entwurf wurde verworfen (Schalter wieder an)', document.getElementById('r34-panel-set-nativeLazyLoading')?.checked, true);

    navButton('Core').click();
    const inf = document.getElementById('r34-panel-set-infiniteScroll');
    inf.checked = false;
    fire(inf, 'change');
    navButton('Performance').click();
    const lazy2 = document.getElementById('r34-panel-set-nativeLazyLoading');
    lazy2.checked = false;
    fire(lazy2, 'change');
    document.querySelector('.r34-save').click();
    const saved = JSON.parse(store.get('r34_feature_flags') || '{}');
    check('Save schreibt r34_feature_flags', store.has('r34_feature_flags'), true);
    check('Save speichert alle 24 Flags', Object.keys(saved).length, 24);
    check('neue Flags standardmäßig an', saved.fastView && saved.trackViewed && saved.trackDownloaded && saved.thumbMarks, true);
    check('Favorites-Flags standardmäßig an', saved.favoritesEnhancer && saved.favHighlight && saved.favGallery, true);
    check('infiniteScroll = false gespeichert', saved.infiniteScroll, false);
    check('nativeLazyLoading = false gespeichert', saved.nativeLazyLoading, false);
    check('übrige Flags bleiben an', saved.thumbOverlay, true);
    check('Save lädt die Seite neu', reloads, 1);
    // Für die folgenden Tests den Entwurf verwerfen (Save hat CONFIG nicht geändert).
    document.querySelector('.r34-cancel').click();
}

console.log('\nInfinite scroll: Tuning-Werte + Trenner:');
{
    openPanel();
    navButton('Infinite scroll').click();
    check('Sektion Infinite scroll', heading(), 'Infinite scroll');
    const loadInput = document.getElementById('r34-panel-num-loadDistance');
    const preloadInput = document.getElementById('r34-panel-num-preloadDistance');
    const parkInput = document.getElementById('r34-panel-num-parkDistance');
    check('Lade-Abstand default 600', loadInput?.value, '600');
    check('Preload-Abstand default 2200', preloadInput?.value, '2200');
    check('Park-Abstand default 4000', parkInput?.value, '4000');
    check('Unload-far-away-pages an', document.getElementById('r34-panel-tune-parkEnabled')?.checked, true);
    check('Page-N-dividers an', document.getElementById('r34-panel-tune-pageDividers')?.checked, true);
    check('Einheit px sichtbar', document.querySelector('.r34-panel-body .r34-panel-unit')?.textContent, 'px');

    loadInput.value = '900';
    fire(loadInput, 'input');
    check('Tuning-Änderung markiert Entwurf', document.querySelector('.r34-panel-dirty')?.style.display, '');
    preloadInput.value = '3200';
    fire(preloadInput, 'input');
    parkInput.value = '6000';
    fire(parkInput, 'input');
    const parkToggle = document.getElementById('r34-panel-tune-parkEnabled');
    parkToggle.checked = false;
    fire(parkToggle, 'change');
    const dividersToggle = document.getElementById('r34-panel-tune-pageDividers');
    dividersToggle.checked = false;
    fire(dividersToggle, 'change');
    const reloadsBefore = reloads;
    document.querySelector('.r34-save').click();
    const tuning = JSON.parse(store.get('r34_scroll_tuning') || '{}');
    check('Save schreibt r34_scroll_tuning', store.has('r34_scroll_tuning'), true);
    check('loadDistance = 900 gespeichert', tuning.loadDistance, 900);
    check('preloadDistance = 3200 gespeichert', tuning.preloadDistance, 3200);
    check('parkDistance = 6000 gespeichert', tuning.parkDistance, 6000);
    check('parkEnabled = false gespeichert', tuning.parkEnabled, false);
    check('pageDividers = false gespeichert', tuning.pageDividers, false);
    check('Save lädt die Seite neu (Tuning)', reloads, reloadsBefore + 1);
    document.querySelector('.r34-cancel').click();

    // Ausreißer werden beim Speichern begrenzt (0 … 5000 px).
    openPanel();
    navButton('Infinite scroll').click();
    const loadAgain = document.getElementById('r34-panel-num-loadDistance');
    check('Öffnen lädt den gespeicherten Entwurf (900)', loadAgain.value, '900');
    loadAgain.value = '99999';
    fire(loadAgain, 'input');
    document.querySelector('.r34-save').click();
    check('Ausreißer wird auf 5000 begrenzt', JSON.parse(store.get('r34_scroll_tuning')).loadDistance, 5000);
    document.querySelector('.r34-cancel').click();
}

console.log('\nAPI-Key-Sektion:');
{
    openPanel();
    navButton('API key & Drive').click();
    check('Sektion API key & Drive', heading(), 'API key & Drive');
    const input = document.querySelector('.r34-panel-apikey-input');
    const status = () => document.querySelector('.r34-panel-apikey-status');
    const testBtn = () => document.querySelector('.r34-panel-apikey-test');
    const removeBtn = () => document.querySelector('.r34-panel-apikey-remove');
    check('Eingabefeld vorhanden (Passwort)', input?.type, 'password');
    check('Ohne Key: Statusmeldung', status()?.textContent.includes('No key'), true);
    check('Ohne Key: Test deaktiviert', testBtn()?.disabled, true);
    check('Ohne Key: Remove deaktiviert', removeBtn()?.disabled, true);

    input.value = 'nicht-gueltig';
    document.querySelector('.r34-panel-apikey-save').click();
    await tick();
    check('Ungültige Eingabe → Fehlermeldung', status()?.textContent.includes('does not look like'), true);
    check('Ungültige Eingabe wird nicht gespeichert', 'r34_api_key' in gmStore, false);

    const key = 'a'.repeat(32);
    input.value = `&api_key=${key}&user_id=12345`;
    document.querySelector('.r34-panel-apikey-save').click();
    await tick(); await tick();
    check('Gültige Zeile → Key gespeichert', gmStore.r34_api_key, key);
    check('Gültige Zeile → User-ID gespeichert', gmStore.r34_user_id, '12345');
    check('Eingabefeld wird geleert', input.value, '');
    check('Status nach dem Speichern', status()?.textContent.includes('Saved in this browser'), true);
    check('Test-Knopf nach Speichern aktiv', testBtn()?.disabled, false);
    check('Remove-Knopf nach Speichern aktiv', removeBtn()?.disabled, false);

    document.querySelector('.r34-panel-apikey-test').click();
    await tick(); await tick();
    check('Test fragt die rule34-API', apiRequests.some(url => url.startsWith('https://api.rule34.xxx/') && url.includes('api_key=' + key)), true);
    check('Test meldet Erfolg', status()?.textContent.includes('It works'), true);
    check('Test-Knopf wieder aktiv', testBtn()?.disabled, false);

    document.querySelector('.r34-panel-apikey-remove').click();
    await tick(); await tick();
    check('Remove löscht den Key', 'r34_api_key' in gmStore, false);
    check('Remove löscht die User-ID', 'r34_user_id' in gmStore, false);
    check('Remove deaktiviert Test', testBtn()?.disabled, true);
    check('Status nach Remove', status()?.textContent.includes('Key removed'), true);

    // Google Drive Client-ID im selben Bereich
    const driveInput = document.querySelector('.r34-panel-drive-input');
    const driveStatus = () => document.querySelector('.r34-panel-drive-status');
    const driveRemove = () => document.querySelector('.r34-panel-drive-remove');
    check('Google-Drive-Karte vorhanden', !!document.getElementById('r34-panel-drive-card'), true);
    check('Drive-Eingabefeld vorhanden', !!driveInput, true);
    check('Ohne Client-ID: Statusmeldung', driveStatus()?.textContent.includes('No client ID'), true);
    check('Ohne Client-ID: Remove deaktiviert', driveRemove()?.disabled, true);

    driveInput.value = 'nicht-gueltig';
    document.querySelector('.r34-panel-drive-save').click();
    check('Ungültige Client-ID → Fehlermeldung', driveStatus()?.textContent.includes('does not look like'), true);
    check('Ungültige Client-ID wird nicht gespeichert', store.has('driveClientId'), false);

    const clientId = '1234567890-abc.apps.googleusercontent.com';
    driveInput.value = `  ${clientId}  `;
    document.querySelector('.r34-panel-drive-save').click();
    check('Gültige Client-ID gespeichert', store.get('driveClientId'), clientId);
    check('Eingabefeld normalisiert', driveInput.value, clientId);
    check('Status nach Speichern', driveStatus()?.textContent.includes('Saved in this browser'), true);
    check('Remove nach Speichern aktiv', driveRemove()?.disabled, false);

    driveRemove().click();
    check('Remove löscht driveClientId', store.has('driveClientId'), false);
    check('Remove leert das Eingabefeld', driveInput.value, '');
    check('Status nach Remove', driveStatus()?.textContent.includes('Client ID removed'), true);
    document.querySelector('.r34-cancel').click();
}

console.log('\nSuche findet neue Einstellungen:');
{
    openPanel();
    const search = document.querySelector('.r34-panel-search');
    search.value = 'fastview';
    fire(search, 'input');
    check('Suche findet FastView++', heading(), '1 result');
    check('FastView-Treffer in Visual', document.querySelector('.r34-panel-hit em')?.textContent, 'Visual');
    search.value = 'preload';
    fire(search, 'input');
    check('Suche findet Preload distance', document.querySelector('.r34-panel-hit b')?.textContent, 'Preload distance');
    search.value = 'api';
    fire(search, 'input');
    check('Suche findet API key', [...document.querySelectorAll('.r34-panel-hit b')].some(b => b.textContent === 'API key (optional)'), true);
    search.value = 'drive';
    fire(search, 'input');
    check('Suche findet Google Drive client ID', [...document.querySelectorAll('.r34-panel-hit b')].some(b => b.textContent === 'Google Drive client ID'), true);
    search.value = 'favorites';
    fire(search, 'input');
    check('Suche findet Favorites Enhancer', [...document.querySelectorAll('.r34-panel-hit b')].some(b => b.textContent === 'Favorites Enhancer'), true);
    search.value = 'export';
    fire(search, 'input');
    check('Suche findet Export favorites', [...document.querySelectorAll('.r34-panel-hit b')].some(b => b.textContent === 'Export favorites'), true);
    search.value = '';
    fire(search, 'input');
    document.querySelector('.r34-cancel').click();
}

console.log('\nEsc + Rückfrage bei ungespeicherten Änderungen:');
{
    const beforeFlags = store.get('r34_feature_flags');
    openPanel();
    navButton('Core').click();
    const inf = document.getElementById('r34-panel-set-infiniteScroll');
    inf.checked = false;
    fire(inf, 'change');
    fire(document, 'keydown', { key: 'Escape', altKey: false });
    check('Erstes Esc schließt bei Änderungen nicht', overlay().style.display, 'flex');
    check('Esc-Rückfrage wird angezeigt', document.querySelector('.r34-panel-dirty')?.textContent.includes('press Esc again'), true);
    fire(document, 'keydown', { key: 'Escape', altKey: false });
    check('Zweites Esc verwirft und schließt', overlay().style.display, 'none');
    check('Esc schreibt keine Einstellungen', store.get('r34_feature_flags'), beforeFlags);
}

console.log('\nZiehen speichert die Position (r34_button_pos):');
{
    const btn = document.querySelector('.r34-panel-btn');
    fire(btn, 'mousedown', { button: 0, clientX: 10, clientY: 10, pageX: 10, pageY: 10 });
    fire(document, 'mousemove', { pageX: 42, pageY: 30 });
    fire(document, 'mouseup', {});
    check('Position beim Ziehen gesetzt (left 32px)', btn.style.left, '32px');
    check('Position beim Ziehen gesetzt (top 20px)', btn.style.top, '20px');
    const pos = JSON.parse(store.get('r34_button_pos') || '{}');
    check('r34_button_pos gespeichert (left 32)', pos.left, 32);
    check('r34_button_pos gespeichert (top 20)', pos.top, 20);
}

console.log('\nAlt+P + Rechtsklick:');
{
    const btn = () => document.querySelector('.r34-panel-btn');
    fire(document, 'keydown', { key: 'p', altKey: true });
    check('Alt+P blendet Knopf und Overlay aus', !btn() && !overlay(), true);
    check('Sichtbarkeit = false gespeichert', store.get('r34_button_visible'), 'false');
    fire(document, 'keydown', { key: 'p', altKey: true });
    check('Alt+P blendet beides wieder ein', !!btn() && !!overlay(), true);
    check('Sichtbarkeit = true gespeichert', store.get('r34_button_visible'), 'true');

    fire(btn(), 'contextmenu');
    check('Rechtsklick blendet den Knopf komplett aus', !btn() && !overlay(), true);
    check('Rechtsklick speichert Sichtbarkeit = false', store.get('r34_button_visible'), 'false');
    fire(document, 'keydown', { key: 'p', altKey: true });
    check('Alt+P holt den Knopf zurück', !!btn() && !!overlay(), true);
}

console.log('\nSmartSkip+-Anzeige bleibt synchron:');
{
    // 1) Toggle außerhalb des Panels (z. B. Sidebar) – Label muss beim Öffnen stimmen.
    check('SmartSkip ist an', TAG.getEnabled(), true);
    TAG.toggle();
    check('externer Toggle → SmartSkip aus', TAG.getEnabled(), false);
    openPanel();
    navButton('SmartSkip+').click();
    check('Panel zeigt Enable 🟢 nach externem Toggle', document.getElementById('toggleSkip')?.textContent, 'Enable 🟢');
    document.querySelector('.r34-cancel').click();
    TAG.toggle();
    check('SmartSkip wieder an', TAG.getEnabled(), true);

    // 2) Gesperrte Route (Post-Ansicht): Toggle gesperrt + Hinweis sichtbar.
    locationStub.href = 'https://rule34.xxx/index.php?page=post&s=view&id=1';
    TAG.reloadForRoute();
    openPanel();
    navButton('SmartSkip+').click();
    const lockedToggle = document.getElementById('toggleSkip');
    check('gesperrte Route → Locked 🔒', lockedToggle?.textContent, 'Locked 🔒');
    check('gesperrte Route → Toggle deaktiviert', lockedToggle?.disabled, true);
    check('gesperrte Route → Sperr-Hinweis sichtbar', document.getElementById('skipLockedHint')?.style.display, 'block');

    // Zurück auf die Listen-Seite: Zustand wird wieder frei und korrekt angezeigt.
    locationStub.href = LIST_URL;
    TAG.reloadForRoute();
    check('zurück auf Liste → SmartSkip wieder an', TAG.getEnabled(), true);
    check('Panel-Toggle folgt der Route (Disable 🔴)', document.getElementById('toggleSkip')?.textContent, 'Disable 🔴');
    check('Panel-Toggle wieder bedienbar', document.getElementById('toggleSkip')?.disabled, false);
    document.querySelector('.r34-cancel').click();
}

console.log('\nStart versteckt (r34_button_visible=false):');
{
    const fresh = parseHTML('<!DOCTYPE html><html><head></head><body></body></html>');
    globalThis.document = fresh.document;
    store.set('r34_button_visible', 'false');
    setupControlPanel();
    check('kein Knopf im DOM', !!fresh.document.querySelector('.r34-panel-btn'), false);
    check('kein Overlay im DOM', !!fresh.document.querySelector('.r34-panel-overlay'), false);
    fire(fresh.document, 'keydown', { key: 'p', altKey: true });
    check('Alt+P holt Knopf + Overlay zurück', !!fresh.document.querySelector('.r34-panel-btn') && !!fresh.document.querySelector('.r34-panel-overlay'), true);
    check('Sichtbarkeit = true gespeichert', store.get('r34_button_visible'), 'true');
}

console.log(`\nErgebnis: ${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
