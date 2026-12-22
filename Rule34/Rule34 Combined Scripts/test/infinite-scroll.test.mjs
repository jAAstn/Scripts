// Unit-Tests für die Ende-/Retry-Erkennung des Infinite-Scrolls
// (src/infinite-scroll.js): parseThumbs (isList-Erkennung), classifyLoadResult
// (Ende/Retry/Append-Entscheidung), backoffDelay sowie die Helfer der Punkte
// 1–6 (filterNewEntries, createTrailingThrottle, RateLimiter,
// fetchPageWithTimeout, getThumbId) – mit Fixtures für echte Liste, leere
// letzte Seite, Duplikat-Seite und Challenge-Seite OHNE Listen-Markup (der
// v5.37-Bug: solche 200er-Seiten wurden fälschlich als "Ende der Ergebnisse"
// gewertet).
// Lauf: node test/infinite-scroll.test.mjs
import { DOMParser, parseHTML } from 'linkedom';
import {
    parseThumbs,
    classifyLoadResult,
    backoffDelay,
    filterNewEntries,
    getThumbId,
    createTrailingThrottle,
    parkBlock,
    unparkBlock,
    fetchPageWithTimeout,
} from '../src/infinite-scroll.js';

// parseThumbs nutzt den globalen DOMParser (wie im Browser) – linkedom reicht.
globalThis.DOMParser = DOMParser;

let pass = 0, fail = 0;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const check = (desc, actual, expected) => {
    const ok = eq(actual, expected);
    ok ? pass++ : fail++;
    console.log((ok ? '  ✓ ' : '  ✗ ') + desc + (ok ? '' : ` (erwartet ${JSON.stringify(expected)}, war ${JSON.stringify(actual)})`));
};

// --- Fixtures ---------------------------------------------------------------

// Echte Listen-Seite: div.image-list mit 3 span.thumb (id="p<id>"-Struktur wie
// rule34) + #paginator.
const LIST_FIXTURE = `<!DOCTYPE html><html><body>
<div id="content"><div class="image-list">
  <span class="thumb" id="p1001"><a href="index.php?page=post&amp;s=view&amp;id=1001"><img src="//img.rule34.xxx/thumb1.jpg" alt="foo bar" /></a></span>
  <span class="thumb" id="p1002"><a href="index.php?page=post&amp;s=view&amp;id=1002"><img src="//img.rule34.xxx/thumb2.jpg" alt="foo baz" /></a></span>
  <span class="thumb" id="p1003"><a href="index.php?page=post&amp;s=view&amp;id=1003"><img src="//img.rule34.xxx/thumb3.jpg" alt="foo qux" /></a></span>
</div>
<div id="paginator"><a href="index.php?page=post&amp;s=list&amp;tags=all&amp;pid=126">&gt;</a></div>
</div></body></html>`;

// Leere letzte Seite: Listen-Markup vorhanden, aber 0 Thumbs.
const EMPTY_FIXTURE = `<!DOCTYPE html><html><body>
<div id="content"><div class="image-list"></div></div>
<div id="paginator"><a href="index.php?page=post&amp;s=list&amp;tags=all&amp;pid=126">&gt;</a></div>
</body></html>`;

// Duplikat-Seite: rule34 wiederholt auf pid > letzte Seite die letzte Seite
// (gleiche Thumbs wie im Live-DOM, hier repräsentiert durch dieselben IDs).
const DUP_FIXTURE = `<!DOCTYPE html><html><body>
<div id="content"><div class="image-list">
  <span class="thumb" id="p1001"><a href="index.php?page=post&amp;s=view&amp;id=1001"><img src="//img.rule34.xxx/thumb1.jpg" alt="foo bar" /></a></span>
  <span class="thumb" id="p1002"><a href="index.php?page=post&amp;s=view&amp;id=1002"><img src="//img.rule34.xxx/thumb2.jpg" alt="foo baz" /></a></span>
</div>
</div></body></html>`;

// Favoriten-Seite (page=favorites&s=view): span.thumb steckt in einem äußeren
// Wrapper-Span mit <br> + "Remove"-Link; danach folgt das posts[id]-Script.
const FAV_FIXTURE = `<!DOCTYPE html><html><body>
<div id="content"><div class="image-list">
  <span style="align-self: flex-start; display: grid;">
    <span class="thumb" id="s1001"><a href="index.php?page=post&amp;s=view&amp;id=1001"><img src="//img.rule34.xxx/thumb1.jpg" alt="foo bar" /></a></span>
    <br>
    <a href="#" onclick="document.location='index.php?page=favorites&amp;s=delete&amp;id=1001'; return false;"><b>Remove</b></a>
  </span>
  <script type="text/javascript">
    posts[1001] = { tags: "foo bar".split(/ /g), rating: 'Explicit', score: '10' }
  </script>
  <span style="align-self: flex-start; display: grid;">
    <span class="thumb" id="s1002"><a href="index.php?page=post&amp;s=view&amp;id=1002"><img src="//img.rule34.xxx/thumb2.jpg" alt="foo baz" /></a></span>
    <br>
    <a href="#" onclick="document.location='index.php?page=favorites&amp;s=delete&amp;id=1002'; return false;"><b>Remove</b></a>
  </span>
  <script type="text/javascript">
    posts[1002] = { tags: "foo baz".split(/ /g), rating: 'Explicit', score: '20' }
  </script>
</div></div></body></html>`;

// Challenge-/Bot-Schutz-Seite: 200er-Antwort OHNE Listen-Markup (Cloudflare).
const CHALLENGE_FIXTURE = `<!DOCTYPE html><html><head><title>Just a moment…</title></head>
<body>
<div class="cf-browser-verification cf-im-under-attack">
  <form class="challenge-form" action="/cdn-cgi/challenge-platform/h/g/orchestrate/jsch/v1" method="POST">
    <input type="hidden" name="md" value="abc" />
  </form>
</div>
</body></html>`;

const BASE_HREF = 'https://rule34.xxx/index.php?page=favorites&s=view';

// Kleine Fake-Uhr für deterministische Timer-Tests (createTrailingThrottle).
const createFakeClock = () => {
    let now = 0;
    let nextId = 0;
    let timers = [];
    return {
        now: () => now,
        setTimeout: (fn, ms) => {
            const id = ++nextId;
            timers.push({ id, at: now + ms, fn });
            return id;
        },
        clearTimeout: (id) => { timers = timers.filter(t => t.id !== id); },
        advance: (ms) => {
            now += ms;
            const due = timers.filter(t => t.at <= now).sort((a, b) => a.at - b.at);
            due.forEach(timer => {
                timers = timers.filter(t => t.id !== timer.id);
                timer.fn();
            });
        },
        pending: () => timers.length,
    };
};

// --- parseThumbs: isList-Erkennung ------------------------------------------

console.log('parseThumbs:');
{
    const list = parseThumbs(LIST_FIXTURE);
    check('echte Liste → isList true', list.isList, true);
    check('echte Liste → 3 Thumbs', list.thumbs.length, 3);

    const empty = parseThumbs(EMPTY_FIXTURE);
    check('leere Seite → isList true (Listen-Markup vorhanden)', empty.isList, true);
    check('leere Seite → 0 Thumbs', empty.thumbs.length, 0);

    const dup = parseThumbs(DUP_FIXTURE);
    check('Duplikat-Seite → isList true', dup.isList, true);
    check('Duplikat-Seite → 2 Thumbs', dup.thumbs.length, 2);

    const challenge = parseThumbs(CHALLENGE_FIXTURE);
    check('Challenge-Seite → isList false', challenge.isList, false);
    check('Challenge-Seite → 0 Thumbs', challenge.thumbs.length, 0);
}

// --- parseThumbs: nodes (Container + posts[id]-Scripts) ----------------------

console.log('parseThumbs nodes:');
{
    // Normale Liste: kein Wrapper → der thumb selbst ist der Container.
    const list = parseThumbs(LIST_FIXTURE);
    check('Liste → 3 Container, keine Scripts', list.nodes.map(n => n.tagName), ['SPAN', 'SPAN', 'SPAN']);

    // Favoriten: Container = äußerer Wrapper (mit "Remove"-Link) + Script.
    const fav = parseThumbs(FAV_FIXTURE);
    check('Favoriten → 2 Thumbs erkannt', fav.thumbs.length, 2);
    check('Favoriten → 4 Knoten (Wrapper+Script je Post)', fav.nodes.length, 4);
    check('Favoriten → Reihenfolge Wrapper/Script', fav.nodes.map(n => n.tagName), ['SPAN', 'SCRIPT', 'SPAN', 'SCRIPT']);
    check('Favoriten → Container enthält "Remove"-Link', fav.nodes[0].querySelector('a[onclick*="favorites&s=delete"]')?.textContent.trim(), 'Remove');
    check('Favoriten → Container enthält Thumb', fav.nodes[0].querySelector('span.thumb')?.id, 's1001');
    check('Favoriten → Script gehört zum Post 1001', fav.nodes[1].textContent.includes('posts[1001]'), true);
    check('Favoriten → zweiter Container ist der Wrapper', fav.nodes[2].querySelector('span.thumb')?.id, 's1002');
}

// --- parseThumbs: entries (ids + Container/Script-Gruppen) -------------------

console.log('parseThumbs entries:');
{
    const list = parseThumbs(LIST_FIXTURE);
    check('Liste → 3 Einträge mit IDs', list.entries.map(e => e.ids), [['1001'], ['1002'], ['1003']]);
    check('Liste → Eintrag enthält Container', list.entries[0].nodes.length, 1);

    const fav = parseThumbs(FAV_FIXTURE, BASE_HREF);
    check('Favoriten → IDs je Eintrag', fav.entries.map(e => e.ids), [['1001'], ['1002']]);
    check('Favoriten → Eintrag = Wrapper + Script', fav.entries[0].nodes.length, 2);
}

// --- getThumbId -------------------------------------------------------------

console.log('getThumbId:');
{
    check('Liste: ID aus p1001', getThumbId(parseThumbs(LIST_FIXTURE).thumbs[0]), '1001');

    const fav = parseThumbs(FAV_FIXTURE, BASE_HREF);
    check('Favoriten: ID aus Link (s1001)', getThumbId(fav.thumbs[0], BASE_HREF), '1001');
    check('ohne ID → null', getThumbId({ querySelector: () => null }), null);
    check('ohne Thumb → null', getThumbId(null), null);
}

// --- classifyLoadResult: Ende/Retry/Append ----------------------------------

console.log('classifyLoadResult:');
{
    const list = parseThumbs(LIST_FIXTURE);
    check('neue Posts → append', classifyLoadResult({ thumbs: list.thumbs, isList: true, existingIds: new Set(), newIds: ['1001', '1002', '1003'] }), 'append');

    check('leere Seite → end', classifyLoadResult({ thumbs: [], isList: true, existingIds: new Set(), newIds: [] }), 'end');

    check('nur Duplikate → end', classifyLoadResult({ thumbs: [{}, {}], isList: true, existingIds: new Set(['1001', '1002']), newIds: ['1001', '1002'] }), 'end');
    check('teils Duplikate → append', classifyLoadResult({ thumbs: [{}, {}], isList: true, existingIds: new Set(['1001']), newIds: ['1001', '1002'] }), 'append');
    check('keine IDs extrahierbar → append (nicht end)', classifyLoadResult({ thumbs: [{}, {}], isList: true, existingIds: new Set(), newIds: [] }), 'append');

    check('Challenge → retry', classifyLoadResult({ thumbs: [], isList: false, existingIds: new Set(), newIds: [] }), 'retry');
    // Entscheidend (v5.37-Bug): Challenge-Seite mit 0 Thumbs darf NICHT 'end' sein.
    check('Challenge mit 0 Thumbs → retry, NICHT end', classifyLoadResult({ thumbs: [], isList: false, existingIds: new Set(), newIds: [] }), 'retry');
}

// --- filterNewEntries: teils duplizierte Seiten ------------------------------

console.log('filterNewEntries:');
{
    const list = parseThumbs(LIST_FIXTURE);
    const partial = filterNewEntries(list.entries, new Set(['1001']));
    check('teils Duplikat → nur neue Thumbs', partial.thumbs.map(t => t.id), ['p1002', 'p1003']);
    check('teils Duplikat → nur neue Container', partial.nodes.map(n => n.id), ['p1002', 'p1003']);
    check('teils Duplikat → 2 Einträge', partial.entries.length, 2);

    const allDup = filterNewEntries(list.entries, new Set(['1001', '1002', '1003']));
    check('alle Duplikate → keine Knoten', allDup.nodes.length, 0);
    check('alle Duplikate → keine Thumbs', allDup.thumbs.length, 0);

    const fav = parseThumbs(FAV_FIXTURE, BASE_HREF);
    const favPartial = filterNewEntries(fav.entries, new Set(['1001']));
    check('Favoriten teils Duplikat → 1 Eintrag', favPartial.entries.length, 1);
    check('Favoriten teils Duplikat → Wrapper + Script', favPartial.nodes.map(n => n.tagName), ['SPAN', 'SCRIPT']);
    check('Favoriten: Duplikat-Container 1001 entfernt', favPartial.nodes[0].querySelector('span.thumb')?.id, 's1002');
    check('Favoriten: Script gehört zu 1002', favPartial.nodes[1].textContent.includes('posts[1002]'), true);
    check('Favoriten: Script 1001 entfernt', favPartial.nodes.some(n => n.textContent?.includes('posts[1001]')), false);

    const noIds = filterNewEntries([{ ids: [null], thumbs: [{}], nodes: ['x'] }], new Set(['1001']));
    check('Eintrag ohne ID bleibt erhalten', noIds.nodes, ['x']);
    check('leere Eingabe → leer', filterNewEntries(null, new Set()).nodes.length, 0);

    check('allDuplikate mit unbekannter ID → Eintrag bleibt', filterNewEntries([{ ids: ['9999'], thumbs: [], nodes: ['y'] }], new Set(['1001'])).nodes, ['y']);
}

// --- backoffDelay -----------------------------------------------------------

console.log('backoffDelay:');
check('attempt 0 → 2500 ms', backoffDelay(0), 2500);
check('attempt 1 → 5000 ms', backoffDelay(1), 5000);
check('attempt 2 → 7500 ms', backoffDelay(2), 7500);

// --- createTrailingThrottle -------------------------------------------------

console.log('createTrailingThrottle:');
{
    const clock = createFakeClock();
    let calls = 0;
    const throttled = createTrailingThrottle(() => { calls++; }, 200, {
        now: clock.now,
        setTimeout: clock.setTimeout,
        clearTimeout: clock.clearTimeout,
    });

    throttled();
    check('erster Aufruf läuft sofort', calls, 1);
    throttled(); throttled(); throttled();
    check('Aufrufe im Fenster werden nicht sofort ausgeführt', calls, 1);
    check('mehrere Aufrufe im Fenster → genau ein Trailing-Timer', clock.pending(), 1);
    clock.advance(199);
    check('vor Fensterende noch kein Trailing-Aufruf', calls, 1);
    clock.advance(1);
    check('Trailing-Aufruf holt letzten Aufruf nach', calls, 2);
    check('Timer danach aufgeräumt', clock.pending(), 0);

    clock.advance(200);
    throttled();
    check('nach Fensterende wieder sofort', calls, 3);
    throttled();
    check('innerhalb des Fensters → Trailing-Timer', clock.pending(), 1);
    throttled.cancel();
    check('cancel verwirft Trailing-Timer', clock.pending(), 0);
    clock.advance(500);
    check('nach cancel kein nachgeholter Aufruf', calls, 3);

    throttled();
    check('nach cancel wieder normal', calls, 4);
    throttled();
    throttled.reset();
    check('reset verwirft Timer', clock.pending(), 0);
    throttled();
    check('reset erlaubt sofortigen Aufruf', calls, 5);
}

// --- parkBlock / unparkBlock: Speicher-Verwaltung ----------------------------

console.log('parkBlock/unparkBlock:');
{
    const { document } = parseHTML(`<div class="r34th-page-block image-list">
        <span class="thumb" id="p1"><a href="#"><img src="a.jpg" srcset="a.jpg 1x, a2.jpg 2x"></a></span>
        <span class="thumb" id="p2"><a href="#"><img src="b.jpg"></a></span>
    </div>`);
    const block = document.querySelector('.r34th-page-block');
    block.getBoundingClientRect = () => ({ height: 321 });
    const parked = new Map();

    check('parkBlock parkt Block', parkBlock(block, parked), true);
    check('Höhe bleibt als Inline-Style', block.style.height, '321px');
    check('Kinder aus dem DOM entfernt', block.children.length, 0);
    check('keine Bilder mehr im Block', block.querySelectorAll('img').length, 0);
    check('Park-Flag gesetzt', block.dataset.r34thParked, '1');
    const fragment = parked.get(block);
    check('Fragment hält Parkinhalt', !!fragment, true);
    check('Fragment enthält 2 Thumbs', fragment.querySelectorAll('span.thumb').length, 2);
    check('img src im Fragment freigegeben', fragment.querySelector('img').hasAttribute('src'), false);
    check('img src im Fragment gespeichert', fragment.querySelector('img').getAttribute('data-r34th-parked-src'), 'a.jpg');
    check('srcset gespeichert', fragment.querySelector('img').getAttribute('data-r34th-parked-srcset'), 'a.jpg 1x, a2.jpg 2x');
    check('bereits geparkt → false', parkBlock(block, parked), false);

    check('unparkBlock stellt her', unparkBlock(block, parked), true);
    check('Höhe freigegeben', block.style.height, '');
    check('Kinder wieder im Block', block.querySelectorAll('span.thumb').length, 2);
    check('img src wiederhergestellt', block.querySelector('img').getAttribute('src'), 'a.jpg');
    check('srcset wiederhergestellt', block.querySelector('img').getAttribute('srcset'), 'a.jpg 1x, a2.jpg 2x');
    check('Park-Attribute bereinigt', block.querySelector('img').hasAttribute('data-r34th-parked-src'), false);
    check('Park-Flag entfernt', block.dataset.r34thParked, undefined);
    check('nicht geparkt → false', unparkBlock(block, parked), false);

    const { document: doc2 } = parseHTML('<div class="r34th-page-block"><span class="thumb">x</span></div>');
    const flat = doc2.querySelector('.r34th-page-block');
    flat.getBoundingClientRect = () => ({ height: 0 });
    check('Höhe 0 → nicht parken', parkBlock(flat, new Map()), false);
    check('null → nicht parken', parkBlock(null, new Map()), false);
}

// --- fetchPageWithTimeout ---------------------------------------------------

console.log('fetchPageWithTimeout:');
{
    let seenInit = null;
    const html = await fetchPageWithTimeout('https://rule34.xxx/index.php?page=post&s=list', {
        fetchImpl: async (url, init) => {
            seenInit = init;
            return { ok: true, status: 200, text: async () => '<html>ok</html>' };
        },
    });
    check('liefert Antworttext', html, '<html>ok</html>');
    check('nutzt credentials include', seenInit?.credentials, 'include');
    check('übergibt Abort-Signal', !!seenInit?.signal, true);

    let httpError = '';
    try {
        await fetchPageWithTimeout('https://rule34.xxx/', {
            fetchImpl: async () => ({ ok: false, status: 503, text: async () => '' }),
        });
    } catch (e) { httpError = e.message; }
    check('HTTP-Fehler → Error mit Status', httpError, 'HTTP 503');

    let timeoutError = '';
    try {
        await fetchPageWithTimeout('https://rule34.xxx/', {
            timeoutMs: 15,
            fetchImpl: (url, init) => new Promise((resolve, reject) => {
                init.signal.addEventListener('abort', () => reject(new Error('aborted')), { once: true });
            }),
        });
    } catch (e) { timeoutError = e.message; }
    check('Timeout bricht hängenden Request ab', timeoutError, 'Request timeout after 15 ms');

    const routeController = new AbortController();
    let externalError = '';
    const pending = fetchPageWithTimeout('https://rule34.xxx/', {
        signal: routeController.signal,
        timeoutMs: 1000,
        fetchImpl: (url, init) => new Promise((resolve, reject) => {
            init.signal.addEventListener('abort', () => reject(new Error('aborted by route')), { once: true });
        }),
    });
    routeController.abort();
    try { await pending; } catch (e) { externalError = e.message; }
    check('externes Signal bricht Request ab', externalError, 'aborted by route');

    // Bereits abgebrochenes Signal: Request darf gar nicht erst erfolgreich laufen.
    let preAbortedError = '';
    try {
        await fetchPageWithTimeout('https://rule34.xxx/', {
            signal: routeController.signal,
            fetchImpl: (url, init) => new Promise((resolve, reject) => {
                if (init.signal.aborted) { reject(new Error('already aborted')); return; }
                resolve({ ok: true, text: async () => 'late' });
            }),
        });
    } catch (e) { preAbortedError = e.message; }
    check('bereits abgebrochenes Signal wird durchgereicht', preAbortedError, 'already aborted');
}

console.log(`\nErgebnis: ${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
