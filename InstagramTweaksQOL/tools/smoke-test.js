// tools/smoke-test.js – lädt das gebaute Bundle mit einem minimalen DOM-Mock
// und prüft, dass es ohne Fehler startet und alle Kern-Listener registriert.
//
//   npm run test:smoke   (baut das Bundle NICHT – vorher npm run build)
//
// Warum vm.runInThisContext statt require(): wegen "type": "module" ist
// ESM-require() nur einmalig nutzbar (ESM-Cache) – wie bei den Rule34-Projekten.
import fs from 'node:fs';
import vm from 'node:vm';

const bundle = fs.readFileSync(new URL('../InstagramTweaksQOL.js', import.meta.url), 'utf8');

// --- Minimaler DOM-Mock (nur was das Script beim Start anfasst) ---

const listeners = [];

function makeElement(tagName) {
    return {
        tagName: tagName || 'div',
        children: [],
        firstElementChild: null,
        innerHTML: '',
        textContent: '',
        src: '',
        style: {},
        dataset: {},
        appendChild(child) {
            this.children.push(child);
            if (!this.firstElementChild && child?.nodeType === 1) this.firstElementChild = child;
            return child;
        },
        setAttribute() {},
        removeAttribute() {},
        click() {},
    };
}

const document = {
    readyState: 'complete',
    location: { href: 'https://www.instagram.com/', pathname: '/' },
    body: makeElement('body'),
    head: makeElement('head'),
    documentElement: makeElement('html'),
    createElement: (tag) => makeElement(tag),
    createTextNode: (text) => ({ nodeType: 3, textContent: text }),
    querySelector: () => null,
    querySelectorAll: () => [],
    addEventListener(type) { listeners.push(type); },
};

const window = {
    addEventListener(type) { listeners.push(type); },
    innerHeight: 800,
    setTimeout,
    clearTimeout,
    userId: undefined,
    trustedTypes: undefined,
    __igTweaksQOLActive: undefined,
};

class MutationObserver {
    observe() {}
    disconnect() {}
}

Object.assign(globalThis, {
    document,
    window,
    location: document.location,
    MutationObserver,
    requestAnimationFrame: () => 0,
    XMLHttpRequest: function XMLHttpRequest() {},
    URLSearchParams,
    setTimeout,
    clearTimeout,
});

// --- Lauf 1: Bundle ausführen (registriert alle Listener) ---

vm.runInThisContext(bundle);
const countAfterFirstRun = listeners.length;

const expected = ['keydown', 'contextmenu', 'contextmenu', 'click', 'dblclick', 'wheel'];
let failures = 0;

for (const type of expected) {
    const count = listeners.filter(l => l === type).length;
    if (count === 0) {
        console.error(`FAIL: Listener "${type}" nicht registriert`);
        failures++;
    }
}
console.log(`Lauf 1: ${countAfterFirstRun} Listener registriert (erwartet: ${expected.length})`);

// --- Lauf 2: Duplicate-Guard muss alles verhindern ---

vm.runInThisContext(bundle);
if (listeners.length !== countAfterFirstRun) {
    console.error(`FAIL: Duplicate-Guard greift nicht (${countAfterFirstRun} → ${listeners.length} Listener)`);
    failures++;
} else {
    console.log('Duplicate-Guard OK (zweiter Lauf registriert nichts doppelt)');
}

if (failures > 0) {
    console.error(`\n${failures} Fehler – Smoke-Test FEHLGESCHLAGEN`);
    process.exit(1);
}
console.log('\nSmoke-Test OK');
process.exit(0);
