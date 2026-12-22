// Unit-Tests für src/page-queue.js: Cloudflare-Erkennung, gemeinsame
// Warteschlange (eine Linie, Prioritäten, Mindestabstände, Dedup, Extras-Bremse),
// Cloudflare-Pause + Slow-Mode, Extra-Verwerfen und iframe-Fallback.
// Lauf: node test/page-queue.test.mjs
import {
    PageQueue,
    isCloudflareCheck,
    requestHtml,
    PAGE_KINDS,
    CF_PAUSE_MS,
    CF_SLOW_MS,
} from '../src/page-queue.js';

let pass = 0, fail = 0;
const eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const check = (desc, actual, expected) => {
    const ok = eq(actual, expected);
    ok ? pass++ : fail++;
    console.log((ok ? '  ✓ ' : '  ✗ ') + desc + (ok ? '' : ` (erwartet ${JSON.stringify(expected)}, war ${JSON.stringify(actual)})`));
};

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
            const due = timers.filter(t => t.at <= now).sort((a, b) => a.at - b.at || a.id - b.id);
            due.forEach(timer => {
                if (!timers.some(t => t.id === timer.id)) return;
                timers = timers.filter(t => t.id !== timer.id);
                timer.fn();
            });
        },
        pending: () => timers.length,
    };
};

const flush = () => new Promise(resolve => setTimeout(resolve, 0));
const OK_HTML = '<div class="image-list"></div>';

const makeDeferredRequest = () => {
    const calls = [];
    const request = (url, opts) => new Promise((resolve, reject) => {
        calls.push({ url, opts, resolve, reject });
    });
    return { calls, request };
};
const noFrame = async () => { throw new Error('frame fallback unavailable'); };

// --- isCloudflareCheck -------------------------------------------------------

console.log('isCloudflareCheck:');
{
    check('Challenge-Titel (Just a moment)', isCloudflareCheck(200, '<html><head><title>Just a moment…</title></head><body><div>wait</div></body></html>'), true);
    check('CAPTCHA-Titel', isCloudflareCheck(200, '<html><head><title>CAPTCHA</title></head></html>'), true);
    check('_cf_chl_opt-Marker', isCloudflareCheck(403, '<script>window._cf_chl_opt = {};</script>'), true);
    check('challenge-form', isCloudflareCheck(200, '<form id="challenge-form"></form>'), true);
    check('cf-mitigated-Header', isCloudflareCheck(200, '<html><body>blocked</body></html>', true), true);
    check('echte rule34-Liste nie Challenge (trotz 403)', isCloudflareCheck(403, '<div class="image-list"><span class="thumb"></span></div>'), false);
    check('rule34-Seite mit Cloudflare-Hilfsskript nie Challenge', isCloudflareCheck(200, '<div id="tag-sidebar"></div><script src="/cdn-cgi/challenge-platform/scripts/jsd/main.js"></script>'), false);
    check('normale Seite ohne Marker', isCloudflareCheck(200, '<html><body>hello</body></html>'), false);
    check('HTTP 403 ohne Challenge-Marker', isCloudflareCheck(403, '<html><body>Forbidden</body></html>'), false);
}

console.log('requestHtml:');
{
    const page = await requestHtml('https://rule34.xxx/x', {
        fetchImpl: async () => ({
            ok: true,
            status: 200,
            url: 'https://rule34.xxx/x',
            text: async () => '<html><body>blocked</body></html>',
            headers: { get: (name) => (name.toLowerCase() === 'cf-mitigated' ? 'challenge' : null) },
        }),
    });
    check('liest cf-mitigated-Header', page.mitigated, true);
    check('erkennt Challenge über Header', isCloudflareCheck(page.status, page.html, page.mitigated), true);
}

// --- Warteschlange: eine Linie, Prioritäten, Abstände ------------------------

console.log('PageQueue (Seriell, Priorität, Abstand):');
{
    const clock = createFakeClock();
    const req = makeDeferredRequest();
    const q = new PageQueue({
        request: req.request,
        frameLoader: noFrame,
        now: clock.now,
        setTimeout: clock.setTimeout,
        clearTimeout: clock.clearTimeout,
    });

    const a = q.loadPage('https://rule34.xxx/a', 'scroll');
    const b = q.loadPage('https://rule34.xxx/b', 'hover');
    const c = q.loadPage('https://rule34.xxx/c', 'scroll');
    check('nur eine Anfrage gleichzeitig', req.calls.length, 1);
    check('erste Anfrage ist a', req.calls[0].url.endsWith('/a'), true);

    req.calls[0].resolve({ status: 200, ok: true, html: OK_HTML, url: 'https://rule34.xxx/a' });
    await a;
    await flush();
    check('Mindestabstand: noch kein Start von c', req.calls.length, 1);
    clock.advance(399);
    check('vor 400 ms kein Start', req.calls.length, 1);
    clock.advance(1);
    check('nach 400 ms startet c', req.calls.length, 2);
    check('Priorität: Scroll (c) vor Hover (b)', req.calls[1].url.endsWith('/c'), true);

    req.calls[1].resolve({ status: 200, ok: true, html: OK_HTML, url: 'https://rule34.xxx/c' });
    await c;
    await flush();
    clock.advance(999);
    check('Hover wartet 1000 ms nach letztem Abschluss', req.calls.length, 2);
    clock.advance(1);
    check('Hover startet nach 1000 ms', req.calls.length, 3);
    check('zuletzt b (Hover)', req.calls[2].url.endsWith('/b'), true);

    req.calls[2].resolve({ status: 200, ok: true, html: OK_HTML, url: 'https://rule34.xxx/b' });
    await b;
    await flush();
    check('Queue danach idle', q.isIdle(), true);
    q.resetState();
}

console.log('PageQueue (Dedup, Prune):');
{
    const clock = createFakeClock();
    const req = makeDeferredRequest();
    const q = new PageQueue({
        request: req.request,
        frameLoader: noFrame,
        now: clock.now,
        setTimeout: clock.setTimeout,
        clearTimeout: clock.clearTimeout,
    });
    const p1 = q.loadPage('https://rule34.xxx/same', 'preload');
    const p2 = q.loadPage('https://rule34.xxx/same', 'preload');
    check('gleiche URL → gleiches Promise', p1 === p2, true);
    check('gleiche URL → nur ein Request', req.calls.length, 1);
    req.calls[0].resolve({ status: 200, ok: true, html: OK_HTML, url: 'https://rule34.xxx/same' });
    await p1;
    await flush();

    let cancelledErr = null;
    try {
        await q.loadPage('https://rule34.xxx/old', 'preload', { wanted: () => false });
    } catch (e) { cancelledErr = e; }
    check('nicht mehr gewünschter Job → cancelled', !!cancelledErr?.cancelled, true);
    check('kein Request für verworfenen Job', req.calls.length, 1);
    q.resetState();
}

// --- Cloudflare: Pause, Extras verwerfen, Slow-Mode --------------------------

console.log('PageQueue (Cloudflare-Pause + Slow-Mode):');
{
    const clock = createFakeClock();
    const req = makeDeferredRequest();
    let cfEvents = 0;
    const q = new PageQueue({
        request: req.request,
        frameLoader: noFrame,
        now: clock.now,
        setTimeout: clock.setTimeout,
        clearTimeout: clock.clearTimeout,
        onCloudflare: () => { cfEvents++; },
    });

    const challenge = q.loadPage('https://rule34.xxx/a', 'scroll');
    req.calls[0].resolve({ status: 200, ok: true, html: '<title>Just a moment…</title>', url: 'https://rule34.xxx/a' });
    let cfErr = null;
    try { await challenge; } catch (e) { cfErr = e; }
    await flush();
    check('Challenge wirft cloudflare-Fehler', !!cfErr?.cloudflare, true);
    check('onCloudflare wurde gerufen', cfEvents, 1);
    check('Queue ist pausiert', q.isPaused(), true);
    check('Pause dauert 3 Minuten', q.pauseRemaining(), CF_PAUSE_MS);

    let pausedErr = null;
    try { await q.loadPage('https://rule34.xxx/b', 'preload'); } catch (e) { pausedErr = e; }
    check('Extra (preload) wird mit paused abgelehnt', !!pausedErr?.paused, true);

    const sc = q.loadPage('https://rule34.xxx/c', 'scroll');
    await flush();
    check('Scroll-Abruf wartet während der Pause', req.calls.length, 1);
    clock.advance(179999);
    check('kurz vor Pausenende noch kein Request', req.calls.length, 1);
    clock.advance(1);
    check('nach 3 Minuten startet der Scroll-Abruf', req.calls.length, 2);
    check('Slow-Mode ist danach aktiv', q.isSlow(), true);

    req.calls[1].resolve({ status: 200, ok: true, html: OK_HTML, url: 'https://rule34.xxx/c' });
    await sc;
    await flush();
    const d = q.loadPage('https://rule34.xxx/d', 'scroll');
    await flush();
    clock.advance(1499);
    check('langsamer Abstand im Slow-Mode (1500 ms)', req.calls.length, 2);
    clock.advance(1);
    check('nach 1500 ms startet d', req.calls.length, 3);
    req.calls[2].resolve({ status: 200, ok: true, html: OK_HTML, url: 'https://rule34.xxx/d' });
    await d;
    await flush();
    q.resetState();
}

console.log('PageQueue (Slow-Mode zählt ab Lösung):');
{
    const clock = createFakeClock();
    const req = makeDeferredRequest();
    const q = new PageQueue({
        request: req.request,
        frameLoader: noFrame,
        now: clock.now,
        setTimeout: clock.setTimeout,
        clearTimeout: clock.clearTimeout,
    });
    const challenge = q.loadPage('https://rule34.xxx/a', 'scroll');
    req.calls[0].resolve({ status: 200, ok: true, html: '<title>Just a moment…</title>', url: 'https://rule34.xxx/a' });
    try { await challenge; } catch { /* cloudflare */ }
    await flush();
    clock.advance(20000); // nach 20 s lösen
    q.markCloudflarePassed();
    check('Lösen hebt die Pause auf', q.isPaused(), false);
    check('Slow-Mode beginnt ab Lösung (10 Minuten)', q.getState().slowUntil, 20000 + CF_SLOW_MS);
    q.resetState();
}

// --- Extras-Bremse (max. Extras pro Minute) ----------------------------------

console.log('PageQueue (Extras-Bremse):');
{
    const clock = createFakeClock();
    const req = makeDeferredRequest();
    const q = new PageQueue({
        request: req.request,
        frameLoader: noFrame,
        bgPerMinute: 1,
        now: clock.now,
        setTimeout: clock.setTimeout,
        clearTimeout: clock.clearTimeout,
    });
    const e1 = q.loadPage('https://rule34.xxx/e1', 'preload');
    req.calls[0].resolve({ status: 200, ok: true, html: OK_HTML, url: 'https://rule34.xxx/e1' });
    await e1;
    await flush();

    const e2 = q.loadPage('https://rule34.xxx/e2', 'hover');
    await flush();
    clock.advance(20000);
    check('Extra-Bremse: kein zweites Extra nach 20 s', req.calls.length, 1);
    clock.advance(40000);
    check('nach 60 s startet das zweite Extra', req.calls.length, 2);
    req.calls[1].resolve({ status: 200, ok: true, html: OK_HTML, url: 'https://rule34.xxx/e2' });
    await e2;
    await flush();
    q.resetState();
}

// --- iframe-Fallback ---------------------------------------------------------

console.log('PageQueue (iframe-Fallback):');
{
    const clock = createFakeClock();
    const req = makeDeferredRequest();
    const frameCalls = [];
    const q = new PageQueue({
        request: req.request,
        frameLoader: async (url) => {
            frameCalls.push(url);
            return '<div class="image-list"><span class="thumb" id="p1"></span></div>';
        },
        now: clock.now,
        setTimeout: clock.setTimeout,
        clearTimeout: clock.clearTimeout,
    });
    const p = q.loadPage('https://rule34.xxx/a', 'scroll');
    req.calls[0].resolve({ status: 403, ok: false, html: '<title>Just a moment…</title>', url: 'https://rule34.xxx/a' });
    const result = await p;
    await flush();
    check('Frame-Fallback wurde versucht', frameCalls.length, 1);
    check('Frame-Fallback liefert ok + HTML', result.ok && result.html.includes('image-list'), true);
    check('Frame-Modus ist aktiv', q.isFrameMode(), true);
    check('keine Pause bei erfolgreichem Frame', q.isPaused(), false);
    check('PAGE_KINDS: Scroll vor Hover', PAGE_KINDS.scroll.prio < PAGE_KINDS.hover.prio, true);

    // Frame-Modus aktiv, aber der nächste Frame-Load schlägt fehl → muss als
    // Cloudflare-Fall pausieren (nicht als generischer Fehler durchfallen).
    q.frameLoader = async () => { throw new Error('frame failed'); };
    const p2 = q.loadPage('https://rule34.xxx/b', 'scroll');
    await flush();
    clock.advance(400);
    let frameErr = null;
    try { await p2; } catch (e) { frameErr = e; }
    await flush();
    check('Frame-Fehler wirft cloudflare-Fehler', !!frameErr?.cloudflare, true);
    check('Frame-Fehler pausiert die Queue', q.isPaused(), true);
    q.resetState();
}

console.log(`\nErgebnis: ${pass} bestanden, ${fail} fehlgeschlagen`);
process.exit(fail === 0 ? 0 : 1);
