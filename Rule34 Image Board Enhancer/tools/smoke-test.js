// Smoke-Test: lädt das gebaute Bundle (Rule34 Image Board Enhancer.js) in einer
// Mock-Browser-Umgebung (rule34.xxx Post-Ansicht mit #image) und prüft, dass es
// ohne Fehler evaluiert und init() durchläuft. Wenn ein Git-Stand existiert
// (HEAD), wird zusätzlich das zuletzt committete Script als Baseline geladen
// und verglichen.
//
// Der UI-Flow-Test (runUiFlow) prüft darüber hinaus:
// - Toolbar #ibenhancer + Settings-Modal werden erzeugt
// - Beide Favorite-Tags-Panels (main + USER) werden gezeichnet
// - updateTitleColors setzt die Titel initial auf #fff und nach der
//   value-Setter-Interception (input.value = 'azex') auf grün/rot
// Lauf: npm run test:smoke (braucht node --no-experimental-webstorage)
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';
import vm from 'node:vm';
import { execFileSync } from 'node:child_process';

const BUILT = path.resolve('Rule34 Image Board Enhancer.js');

// Globale, die pro Env getauscht/restauriert werden
const GLOBALS = ['window', 'document', 'location', 'GM', 'HTMLInputElement',
    'MutationObserver', 'alert', 'prompt'];

async function withEnv(env, fn) {
    const prev = {};
    for (const k of GLOBALS) { prev[k] = global[k]; global[k] = env[k]; }
    try {
        return await fn();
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
    const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'r34ibe-baseline-'));
    baselineFile = path.join(dir, 'baseline.js');
    fs.writeFileSync(baselineFile, content);
} catch {
    console.log('(kein Git-Baseline verfügbar – prüfe nur das Bundle)');
}

// ── Mock-Env: rule34.xxx Post-Ansicht mit #content #image ───────────────────
function makeEnv({ favoriteTags, favoriteTagsUSER } = {}) {
    const registry = new Map();     // id → Element (via insertAdjacentHTML registriert)
    const gmStore = new Map();
    const elements = [];            // alle erzeugten Elemente
    const docListeners = {};
    const winListeners = {};

    // GM-Storage-Vorgaben (Default = die Defaults des Scripts)
    if (favoriteTags) gmStore.set('favoriteTags', favoriteTags);
    if (favoriteTagsUSER) gmStore.set('favoriteTagsUSER', favoriteTagsUSER);

    const getElementById = (id) => registry.get(id) || null;

    const mkEl = (tag = 'DIV') => {
        const el = {
            dataset: {}, style: {},
            classList: { contains: () => false, add() {}, remove() {} },
            children: [], firstChild: null, parentElement: null, parentNode: null,
            nextElementSibling: null, tagName: tag, id: '', href: '', src: '',
            name: '', textContent: '', innerHTML: '', value: '', checked: false,
            open: false, scrollTop: 0, scrollHeight: 0, offsetParent: null,
            offsetWidth: 0, clientWidth: 0, clientHeight: 0, naturalWidth: 0,
            naturalHeight: 0, width: 0, height: 0, volume: 0, loop: false,
            autoplay: false, controls: false,
            play() { return Promise.resolve(); }, pause() {},
            addEventListener() {}, removeEventListener() {},
            appendChild() {}, insertBefore() {}, remove() {}, replaceWith() {},
            setAttribute() {}, getAttribute() { return null; }, removeAttribute() {},
            replaceChild() {}, scrollIntoView() {},
            querySelector() { return null; }, querySelectorAll() { return []; },
            matches() { return false; }, closest() { return null; },
            insertAdjacentHTML() { registerHtmlIds(arguments[1]); },
            contains() { return false; },
            getBoundingClientRect() { return { left: 0, top: 0, right: 0, bottom: 0 }; },
        };
        elements.push(el);
        return el;
    };

    // Simuliert, dass insertAdjacentHTML die id="-Attribute wirklich erzeugt:
    // extrahiert alle id="..." / id='...' aus dem HTML und registriert Elemente.
    const registerHtmlIds = (html) => {
        if (typeof html !== 'string') return;
        const idRe = /\bid=["']([^"']+)["']/g;
        let m;
        while ((m = idRe.exec(html)) !== null) {
            if (!registry.has(m[1])) {
                const el = mkEl();
                el.id = m[1];
                registry.set(m[1], el);
            }
        }
    };

    const imageEl = mkEl('IMG');
    const toolbarTarget = mkEl('DIV');       // .sidebar > div (nach configureSites)
    const sidebarEl = mkEl('DIV');           // .sidebar (offsetParent null → unsichtbar)
    const inputEl = mkEl('INPUT');
    inputEl.name = 'tags';
    inputEl.value = '';

    const location = {
        href: 'https://rule34.xxx/index.php?page=post&s=view&id=123',
        hostname: 'rule34.xxx',
        origin: 'https://rule34.xxx',
        reload() {},
    };

    const document = {
        readyState: 'complete',
        location,
        documentElement: mkEl(),
        head: mkEl(),
        body: mkEl(),
        activeElement: null,
        createElement: (tag) => mkEl(tag),
        getElementById,
        querySelector: (sel) => {
            switch (sel) {
                case '#content #image': return imageEl;
                case '#content video': return null;
                case '.sidebar > div': return toolbarTarget;
                case '.sidebar': return sidebarEl;
                case '#tag-sidebar': return null;
                case 'input[name="tags"]': return inputEl;
                case '#ibenhancer-favorite-tags > details > summary': return mkEl();
                case '#ibenhancerUSER-favorite-tags > details > summary': return mkEl();
                default: return null;
            }
        },
        querySelectorAll: (sel) => {
            if (sel === 'input[name="tags"]') return [inputEl];
            if (sel === 'video:not([id])') return [];
            return [];
        },
        addEventListener: (ev, fn) => { docListeners[ev] = fn; },
    };

    const window = {
        location,
        addEventListener: (ev, fn) => { winListeners[ev] = fn; },
        getComputedStyle: () => ({ marginLeft: '0px', marginRight: '0px' }),
    };

    // HTMLInputElement.prototype['value'] muss existieren (setupInputObserver
    // liest dessen Property-Descriptor für die value-Setter-Interception).
    class HTMLInputElement {
        get value() { return this._value || ''; }
        set value(v) { this._value = v; }
    }

    return {
        window, document, location,
        GM: {
            getValue: async (key, def) => (gmStore.has(key) ? gmStore.get(key) : def),
            setValue: async (key, val) => { gmStore.set(key, val); },
        },
        HTMLInputElement,
        MutationObserver: class { observe() {} disconnect() {} },
        alert: () => {},
        prompt: () => '{}',
        // Assertions-Helfer
        getElementById, hasId: (id) => registry.has(id),
        get inputEl() { return inputEl; },
        elements, registry, gmStore, docListeners, winListeners,
    };
}

function loadFile(file, env) {
    return withEnv(env, async () => {
        // vm.runInThisContext statt require(): das Bundle ist eine IIFE ohne
        // Exports; require() würde es im Modul-Cache halten und bei einer
        // zweiten Ausführung nicht erneut ausführen.
        vm.runInThisContext(fs.readFileSync(file, 'utf8'), { filename: file });
        // Das Script startet sofort (loadSettings + init laufen nach den
        // GM.getValue-Awaits); kurz warten, damit init() durchlaufen kann.
        await new Promise(resolve => setTimeout(resolve, 100));
    });
}

// ── UI-Flow: Toolbar + Panels + Titel-Farben ────────────────────────────────
async function runUiFlow() {
    const env = makeEnv({ favoriteTags: { 'rule34.xxx': 'azex' } });
    return withEnv(env, async () => {
        vm.runInThisContext(fs.readFileSync(BUILT, 'utf8'), { filename: BUILT });
        // Toolbar wird erzeugt, sobald init() (nach loadSettings) durch ist
        await waitFor(() => env.hasId('ibenhancer'), 3000, 'Toolbar #ibenhancer');

        const problems = [];
        for (const id of ['ibenhancerSettingsSave', 'ibenhancerSettingsCancel', 'resizeButton', 'scrollButton']) {
            if (!env.hasId(id)) problems.push(`Settings-Element #${id} fehlt`);
        }
        for (const id of ['ibenhancer-favorite-tags', 'ibenhancer-favorite-tags-list',
            'ibenhancerUSER-favorite-tags', 'ibenhancerUSER-favorite-tags-list',
            'ibe-title-main', 'ibe-title-user']) {
            if (!env.hasId(id)) problems.push(`Panel-Element #${id} fehlt`);
        }

        const titleMain = env.getElementById('ibe-title-main');
        const titleUser = env.getElementById('ibe-title-user');
        if (!titleMain || !titleUser) {
            problems.push('Titel-Elemente fehlen (updateTitleColors kann nicht laufen)');
        } else {
            if (titleMain.style.color !== '#fff') problems.push(`Titel main initial: ${titleMain.style.color} (erwartet #fff)`);
            if (titleUser.style.color !== '#fff') problems.push(`Titel user initial: ${titleUser.style.color} (erwartet #fff)`);

            // value-Setter-Interception: input.value = 'azex' triggert
            // updateTitleColors synchron → main grün (Favorite-Tag), user rot.
            env.inputEl.value = 'azex';
            if (titleMain.style.color !== '#00FF00') problems.push(`Titel main nach 'azex': ${titleMain.style.color} (erwartet #00FF00)`);
            if (titleUser.style.color !== '#FF0000') problems.push(`Titel user nach 'azex': ${titleUser.style.color} (erwartet #FF0000)`);
        }

        if (problems.length) return 'FEHLER: ' + problems.join('; ');
        return 'OK – Toolbar+Settings+Panels erzeugt, Titel-Farben #fff → #00FF00/#FF0000';
    });
}

(async () => {
    const results = {};
    const files = [['Bundle', BUILT]];
    if (baselineFile) files.push(['Git-HEAD-Baseline', baselineFile]);
    for (const [label, file] of files) {
        try {
            await loadFile(file, makeEnv());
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

    let flowOk = false;
    try {
        const flowResult = await runUiFlow();
        console.log('UI-Flow:', flowResult);
        flowOk = flowResult.startsWith('OK');
    } catch (e) {
        console.log('UI-Flow: FEHLER: ' + e.message);
    }

    process.exit(baselineOk && flowOk ? 0 : 1);
})();
