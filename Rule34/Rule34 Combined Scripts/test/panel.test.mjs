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
    check('Sektionen in der Navigation', navTitles, ['Core', 'Performance', 'Visual', 'SmartSkip+', 'Saved searches', 'Help']);
    check('Marke zeigt Version', document.querySelector('.r34-panel-brand span')?.textContent.includes('Settings · v'), true);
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
    check('Visual hat 9 Schalter', document.querySelectorAll('.r34-panel-body input[type="checkbox"]').length, 9);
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
    check('Save speichert alle 17 Flags', Object.keys(saved).length, 17);
    check('infiniteScroll = false gespeichert', saved.infiniteScroll, false);
    check('nativeLazyLoading = false gespeichert', saved.nativeLazyLoading, false);
    check('übrige Flags bleiben an', saved.thumbOverlay, true);
    check('Save lädt die Seite neu', reloads, 1);
    // Für die folgenden Tests den Entwurf verwerfen (Save hat CONFIG nicht geändert).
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
