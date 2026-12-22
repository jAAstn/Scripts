// Unit-Tests für src/support.js: evaluateHealth-Grenzwerte + einmaliger
// Gesundheits-Toast (setupPerformanceWatch) mit Stub-Fenstern.
// Lauf: node test/support.test.mjs
import { parseHTML } from 'linkedom';
import { HEALTH_LIMITS, evaluateHealth, setupPerformanceWatch } from '../src/support.js';

let pass = 0, fail = 0;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const check = (desc, actual, expected) => {
    const ok = eq(actual, expected);
    ok ? pass++ : fail++;
    console.log((ok ? '  ✓ ' : '  ✗ ') + desc + (ok ? '' : ` (erwartet ${JSON.stringify(expected)}, war ${JSON.stringify(actual)})`));
};

console.log('evaluateHealth:');
check('normal → leer', evaluateHealth({ heap: 100, nodes: 100, stalls: 0 }), '');
check('Heap über Grenze → memory', evaluateHealth({ heap: 1.2e9 + 1 }), 'memory');
check('Heap genau an Grenze → leer', evaluateHealth({ heap: 1.2e9 }), '');
check('zu viele Knoten → elements', evaluateHealth({ nodes: 150001 }), 'elements');
check('Knoten genau an Grenze → leer', evaluateHealth({ nodes: 150000 }), '');
check('30 Stalls → stalls', evaluateHealth({ stalls: 30 }), 'stalls');
check('29 Stalls → leer', evaluateHealth({ stalls: 29 }), '');
check('Heap hat Vorrang', evaluateHealth({ heap: 2e9, nodes: 999999, stalls: 99 }), 'memory');
check('leerer Snapshot → leer', evaluateHealth(), '');
check('eigene Limits', evaluateHealth({ heap: 50 }, { heapBytes: 10, nodes: 100, stalls: 5 }), 'memory');

console.log('setupPerformanceWatch:');
{
    const { document, window: domWindow } = parseHTML('<html><body></body></html>');
    let tick = null;
    let reloaded = false;
    const win = {
        setInterval: (fn) => { tick = fn; return 1; },
        setTimeout: () => 1,
        addEventListener: () => {},
        location: { reload: () => { reloaded = true; } },
    };
    globalThis.GM_addStyle = () => {};
    const watch = setupPerformanceWatch({
        win,
        doc: document,
        perf: { memory: { usedJSHeapSize: HEALTH_LIMITS.heapBytes + 1 } },
    });
    check('Intervall eingerichtet', typeof tick, 'function');
    check('erster Check meldet memory', watch.check(), 'memory');
    const toast = document.querySelector('.r34th-health-toast');
    check('Toast wird angezeigt', !!toast, true);
    check('Toast nennt Reload-Hinweis', /getting heavy/.test(toast.textContent), true);
    const buttons = Array.from(toast.querySelectorAll('button'));
    check('Reload + Schließen vorhanden', buttons.map(b => b.textContent), ['Reload', '✕']);
    check('zweiter Check warnt nicht erneut', watch.check(), '');
    check('weiterhin nur ein Toast', document.querySelectorAll('.r34th-health-toast').length, 1);
    buttons[0].dispatchEvent(new domWindow.Event('click'));
    check('Reload-Knopf lädt neu', reloaded, true);
}

console.log(`\nErgebnis: ${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
