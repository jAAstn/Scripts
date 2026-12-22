// Unit-Tests für src/saved-searches.js: URL-Normalisierung, Parsen,
// Labels und Speichern/Löschen über safeStorageGet/Set (localStorage-Stub).
// Lauf: node test/saved-searches.test.mjs
import {
    normalizeSearchUrl,
    parseSavedSearches,
    labelForSavedSearch,
    currentSearchUrl,
    getSavedSearches,
    isSearchSaved,
    saveSearch,
    removeSavedSearch,
    saveCurrentSearch,
} from '../src/saved-searches.js';

let pass = 0, fail = 0;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const check = (desc, actual, expected) => {
    const ok = eq(actual, expected);
    ok ? pass++ : fail++;
    console.log((ok ? '  ✓ ' : '  ✗ ') + desc + (ok ? '' : ` (erwartet ${JSON.stringify(expected)}, war ${JSON.stringify(actual)})`));
};

const store = new Map();
globalThis.localStorage = {
    getItem: (key) => (store.has(key) ? store.get(key) : null),
    setItem: (key, value) => { store.set(key, String(value)); },
    removeItem: (key) => { store.delete(key); },
};

console.log('normalizeSearchUrl:');
check('entfernt pid und Hash', normalizeSearchUrl('https://rule34.xxx/index.php?page=post&s=list&tags=foo&pid=84#top'), 'https://rule34.xxx/index.php?page=post&s=list&tags=foo');
check('ohne pid unverändert', normalizeSearchUrl('https://rule34.xxx/index.php?page=post&s=list&tags=bar'), 'https://rule34.xxx/index.php?page=post&s=list&tags=bar');
check('ungültige URL → leer', normalizeSearchUrl('http://[invalid'), '');

console.log('parseSavedSearches:');
check('JSON-String', parseSavedSearches(JSON.stringify([{ url: 'https://rule34.xxx/index.php?page=post&s=list&tags=foo&pid=42', tags: 'foo', at: 5 }])).map(e => e.url), ['https://rule34.xxx/index.php?page=post&s=list&tags=foo']);
check('ungültiges JSON → []', parseSavedSearches('{nope'), []);
check('kein Array → []', parseSavedSearches(JSON.stringify({ url: 'x' })), []);
check('ungültige Einträge gefiltert', parseSavedSearches([null, { url: 5 }, { url: 'https://rule34.xxx/index.php?page=post&s=list&tags=a' }]).length, 1);
check('Array direkt akzeptiert', parseSavedSearches([{ url: 'https://rule34.xxx/?page=favorites&s=view' }]).length, 1);

console.log('labelForSavedSearch:');
check('Tags als Label', labelForSavedSearch({ url: 'https://rule34.xxx/index.php?page=post&s=list&tags=foo+bar' }), 'foo bar');
check('Favoriten-Label', labelForSavedSearch({ url: 'https://rule34.xxx/index.php?page=favorites&s=view' }), 'Favorites');
check('ohne Tags → All posts', labelForSavedSearch({ url: 'https://rule34.xxx/index.php?page=post&s=list' }), 'All posts');
check('ungültig → leer', labelForSavedSearch(null), '');

console.log('Speichern / Löschen:');
{
    const base = 'https://rule34.xxx/index.php?page=post&s=list&tags=test';
    check('saveSearch speichert normalisiert', saveSearch(base + '&pid=42', 'test'), true);
    check('ist gespeichert', isSearchSaved(base), true);
    check('getSavedSearches liefert 1 Eintrag', getSavedSearches().length, 1);
    check('Label-Tags übernommen', getSavedSearches()[0].tags, 'test');
    check('erneutes Speichern dedupliziert', (saveSearch(base), getSavedSearches().length), 1);

    const second = 'https://rule34.xxx/index.php?page=post&s=list&tags=other';
    saveSearch(second);
    check('zweite Suche gespeichert', getSavedSearches().length, 2);
    check('removeSavedSearch entfernt', removeSavedSearch(base + '&pid=99'), true);
    check('nur noch 1 Eintrag', getSavedSearches().map(e => e.url), [second]);
    check('unbekannte URL → false', removeSavedSearch(base), false);
    check('nicht gespeicherte URL', isSearchSaved(base), false);
}

console.log('currentSearchUrl / saveCurrentSearch:');
{
    globalThis.location = { href: 'https://rule34.xxx/index.php?page=post&s=list&tags=abc&pid=84' };
    check('Listen-URL ohne pid', currentSearchUrl(), 'https://rule34.xxx/index.php?page=post&s=list&tags=abc');
    check('saveCurrentSearch speichert aktuelle Suche', saveCurrentSearch(), true);
    check('aktuelle Suche ist gespeichert', isSearchSaved('https://rule34.xxx/index.php?page=post&s=list&tags=abc'), true);

    globalThis.location = { href: 'https://rule34.xxx/index.php?page=post&s=view&id=1' };
    check('Post-Ansicht → leer', currentSearchUrl(), '');
    check('saveCurrentSearch auf Post-Ansicht → false', saveCurrentSearch(), false);
}

console.log(`\nErgebnis: ${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
