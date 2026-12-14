// tools/parity-test.mjs – Verhaltensvergleich: das Original aus .Basis/ und das
// gebaute Bundle laufen im gleichen Sandkasten (linkedom + GM-Attrappen). Der
// Test vergleicht, was beide am DOM und im Storage hinterlassen.
//
//   node tools/parity-test.mjs
//
// Der Test führt Userscript-Code aus, aber nur gegen ein Attrappen-Dokument:
// kein Netzwerk, keine echten Downloads, kein Schreiben außerhalb des Speichers.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import vm from 'node:vm';
import { parseHTML } from 'linkedom';

const ROOT = path.join(import.meta.dirname, '..');
const BASIS_DIR = path.join(ROOT, '.Basis');
const source = path.join(BASIS_DIR, fs.readdirSync(BASIS_DIR).find((f) => f.endsWith('.js')));
const bundle = path.join(ROOT, 'Steamy34.js');

if (!fs.existsSync(bundle)) {
    console.error('Steamy34.js fehlt – erst "node build.js" ausführen.');
    process.exit(1);
}

// Ein kleine Posts-Seite, wie rule34 sie ausliefert (Auszug).
const FIXTURE = `<!doctype html><html><head><title>rule34</title></head><body>
<div id="header"><a href="/index.php?page=post&s=list&tags=all">Posts</a></div>
<div id="content">
  <div id="tag-sidebar">
    <ul>
      <li><h6>Artist</h6></li>
      <li><a href="/index.php?page=wiki&s=list&search=someartist">?</a><a href="/index.php?page=post&s=list&tags=someartist">someartist</a></li>
      <li><h6>Character</h6></li>
      <li><a href="/index.php?page=wiki&s=list&search=tracer">?</a><a href="/index.php?page=post&s=list&tags=tracer">tracer</a></li>
    </ul>
  </div>
  <div id="post-list">
    <div class="image-list">
      <span class="thumb" id="s123"><a id="p123" href="/index.php?page=post&s=view&id=123"><img src="https://api-cdn.rule34.xxx/thumbnails/1/2/3.jpg" alt="tracer overwatch someartist" title="tracer overwatch someartist"></a><script>posts[123] = {"id":123,"tags":"tracer overwatch someartist","file_url":"https://api-cdn.rule34.xxx/images/1/2/3.jpg","preview_url":"https://api-cdn.rule34.xxx/thumbnails/1/2/3.jpg","sample_url":"https://api-cdn.rule34.xxx/samples/1/2/3.jpg","width":1920,"height":1080,"score":12,"rating":"s","parent_id":0}</script></span>
      <span class="thumb" id="s124"><a id="p124" href="/index.php?page=post&s=view&id=124"><img src="https://api-cdn.rule34.xxx/thumbnails/1/2/4.jpg" alt="lara_croft tomb_raider" title="lara_croft tomb_raider"></a><script>posts[124] = {"id":124,"tags":"lara_croft tomb_raider","file_url":"https://api-cdn.rule34.xxx/images/1/2/4.jpg","preview_url":"https://api-cdn.rule34.xxx/thumbnails/1/2/4.jpg","sample_url":"https://api-cdn.rule34.xxx/samples/1/2/4.jpg","width":1080,"height":1920,"score":5,"rating":"q","parent_id":0}</script></span>
    </div>
    <div id="paginator"><a href="/index.php?page=post&s=list&tags=all&pid=42" id="next">next</a></div>
  </div>
</div>
<div id="footer"></div>
</body></html>`;

const CALLBACKS = [];

function makeSandbox() {
    const { window, document } = parseHTML(FIXTURE);
    const store = new Map();
    const consoleLines = [];
    let seed = 42;
    const random = () => {
        // deterministisch: gleiche Zahlenfolge für beide Läufe
        seed = (seed * 1103515245 + 12345) % 2147483648;
        return seed / 2147483648;
    };
    const location = {
        href: 'https://rule34.xxx/index.php?page=post&s=list&tags=all',
        search: '?page=post&s=list&tags=all',
        pathname: '/index.php',
        hostname: 'rule34.xxx',
        host: 'rule34.xxx',
        protocol: 'https:',
        hash: '',
        origin: 'https://rule34.xxx',
        reload() {},
        assign() {},
        replace() {},
    };
    const recording = (level) => (...args) => consoleLines.push(level + ': ' + args.map(String).join(' '));
    const gm = {
        GM_getValue: (k, d) => (store.has(k) ? store.get(k) : d),
        GM_setValue: (k, v) => { store.set(k, v); },
        GM_deleteValue: (k) => { store.delete(k); },
        GM_listValues: () => [...store.keys()],
        GM_download: () => {},
        GM_xmlhttpRequest: () => ({ abort() {} }),
        GM_info: { script: { version: '3.27.3-beta' }, scriptHandler: 'Tampermonkey' },
    };
    const target = {
        ...gm,
        window,
        document,
        location,
        navigator: window.navigator,
        console: { log: recording('log'), warn: recording('warn'), error: recording('error'), info: recording('info'), debug: recording('debug') },
        setTimeout: (fn) => { CALLBACKS.push(fn); return 0; },
        clearTimeout: () => {},
        setInterval: (fn) => { CALLBACKS.push(fn); return 0; },
        clearInterval: () => {},
        requestAnimationFrame: (fn) => { CALLBACKS.push(fn); return 0; },
        cancelAnimationFrame: () => {},
        queueMicrotask: () => {},
        matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} }),
        MutationObserver: class { observe() {} disconnect() {} takeRecords() { return []; } },
        IntersectionObserver: class { observe() {} unobserve() {} disconnect() {} },
        ResizeObserver: class { observe() {} unobserve() {} disconnect() {} },
        getComputedStyle: () => ({ getPropertyValue: () => '' }),
        fetch: () => Promise.reject(new Error('offline')),
        URL,
        URLSearchParams,
        Event: window.Event,
        CustomEvent: window.CustomEvent,
        HTMLElement: window.HTMLElement,
        Node: window.Node,
        // Echte Elemente, keine Attrappen-Objekte: der Code hängt sie in den
        // DOM (appendChild) und linkedom braucht dafür ownerDocument.
        Image: function Image() { return document.createElement('img'); },
        Audio: function Audio() {
            const el = document.createElement('audio');
            el.play = () => Promise.resolve();
            el.pause = () => {};
            return el;
        },
        localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
        performance: { now: () => 0 },
        innerHeight: 1080,
        innerWidth: 1920,
        scrollY: 0,
        scrollX: 0,
        scrollTo() {},
        scrollBy() {},
        addEventListener() {},
        removeEventListener() {},
        dispatchEvent: () => true,
        crypto: { getRandomValues: (a) => a },
        Math: Object.create(Math),
    };
    target.Math.random = random;
    // Alles, was das echte Fenster zusätzlich hat (Node, Element, DOMParser,
    // XMLSerializer, ...), unverändert übernehmen – sonst bricht der Lauf an
    // einer Browser-Globalen ab und der Vergleich endet vorzeitig.
    for (const key of Object.getOwnPropertyNames(window)) {
        if (!(key in target)) {
            try { target[key] = window[key]; } catch { /* schreibgeschützt */ }
        }
    }
    target.NodeFilter = window.NodeFilter || {
        FILTER_ACCEPT: 1, FILTER_REJECT: 2, FILTER_SKIP: 3,
        SHOW_ALL: 0xFFFFFFFF, SHOW_ELEMENT: 1, SHOW_ATTRIBUTE: 2, SHOW_TEXT: 4,
        SHOW_CDATA_SECTION: 8, SHOW_DOCUMENT: 0x80, SHOW_DOCUMENT_FRAGMENT: 0x400,
    };
    target.btoa = (s) => Buffer.from(String(s), 'binary').toString('base64');
    target.atob = (s) => Buffer.from(String(s), 'base64').toString('binary');
    target.requestIdleCallback = (fn) => { CALLBACKS.push(fn); return 0; };
    target.cancelIdleCallback = () => {};
    target.getSelection = () => ({ toString: () => '', rangeCount: 0, removeAllRanges() {} });
    target.history = { pushState() {}, replaceState() {}, back() {}, forward() {} };
    target.screen = { width: 1920, height: 1080 };
    target.devicePixelRatio = 1;
    // Cookie-Krümel: linkedom hat keinen Cookie-Speicher, der Userscript-Code
    // liest und schreibt aber welche (Blocklist). Ein kleiner Speicher pro Lauf
    // macht das für Original und Bundle gleich.
    const jar = new Map();
    Object.defineProperty(document, 'cookie', {
        configurable: true,
        get: () => [...jar].map(([k, v]) => `${k}=${v}`).join('; '),
        set: (raw) => {
            const [pair, ...attrs] = String(raw).split(';');
            const at = pair.indexOf('=');
            if (at < 0) return;
            const name = pair.slice(0, at).trim();
            const value = pair.slice(at + 1).trim();
            const rest = attrs.join(';');
            if (/max-age=0|expires=thu, 01 jan 1970/i.test(rest)) jar.delete(name);
            else if (value) jar.set(name, value);
            else jar.delete(name);
        },
    });
    target.confirm = () => false;
    target.alert = () => {};
    target.prompt = () => null;
    target.open = () => null;
    target.clipboard = { writeText: () => Promise.resolve(), readText: () => Promise.resolve('') };
    target.Blob = class Blob { constructor(parts = [], opts = {}) { this.parts = parts; this.type = opts.type || ''; this.size = 0; } };
    target.File = class File extends target.Blob { constructor(parts, name) { super(parts); this.name = name; } };
    target.FileReader = class FileReader {
        readAsDataURL() { this.result = 'data:,'; if (this.onload) this.onload({ target: this }); }
        readAsText() { this.result = ''; if (this.onload) this.onload({ target: this }); }
        readAsArrayBuffer() { this.result = new ArrayBuffer(0); if (this.onload) this.onload({ target: this }); }
    };
    target.Notification = class Notification { static permission = 'denied'; static requestPermission() { return Promise.resolve('denied'); } close() {} };
    if (typeof document.execCommand !== 'function') document.execCommand = () => false;
    // linkedoms MutationObserver braucht interne Symbole am Dokument – hier
    // reicht eine Attrappe, damit beide Läufe dieselbe Umgebung sehen.
    try {
        Object.defineProperty(window, 'MutationObserver', { value: target.MutationObserver, configurable: true });
    } catch { /* egal */ }
    target.globalThis = target;
    target.self = target;
    target.top = target;
    target.parent = target;
    target.unsafeWindow = window;
    return { target, document, store, consoleLines, location };
}

function run(label, file) {
    CALLBACKS.length = 0;
    const { target, document, store, consoleLines } = makeSandbox();
    const errors = [];
    const context = vm.createContext(target);
    try {
        vm.runInContext(fs.readFileSync(file, 'utf8'), context, { filename: label, timeout: 30000 });
    } catch (e) {
        errors.push({
            where: 'load',
            message: String(e && e.message).split('\n')[0].slice(0, 200),
            stack: String((e && e.stack) || '').split('\n').slice(0, 10).map((l) => l.trim().slice(0, 200)),
        });
    }
    // DOMContentLoaded wie im Browser nachreichen
    for (const fn of [...CALLBACKS]) {
        try { fn(); } catch (e) { errors.push({ where: 'timer', message: String(e && e.message).slice(0, 200) }); }
    }
    CALLBACKS.length = 0;
    try {
        document.dispatchEvent(new target.Event('DOMContentLoaded'));
    } catch (e) {
        errors.push({ where: 'domcontentloaded', message: String(e && e.message).slice(0, 200) });
    }
    for (const fn of [...CALLBACKS]) {
        try { fn(); } catch (e) { errors.push({ where: 'timer', message: String(e && e.message).slice(0, 200) }); }
    }

    // Zeilenenden normalisieren: die Module sind LF, das Original teils CRLF.
    // Für CSS/Text ist das ohne Wirkung; verglichen wird der Inhalt.
    const norm = (s) => String(s || '').replace(/\r\n/g, '\n');
    const hash = (s) => {
        let h = 5381;
        for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
        return h;
    };
    const styleTexts = Object.fromEntries([...document.querySelectorAll('style')].map((s) => [s.id || '(ohne id)', String(s.textContent || '')]));
    const styleEls = [...document.querySelectorAll('style')];
    const styleIds = styleEls.map((s) => s.id || '(ohne id)').sort();
    const styleLengths = Object.fromEntries(styleEls.map((s) => [s.id || '(ohne id)', norm(s.textContent).length]));
    const styleHashes = Object.fromEntries(styleEls.map((s) => [s.id || '(ohne id)', hash(norm(s.textContent))]));
    const styleBytes = styleEls.reduce((n, s) => n + norm(s.textContent).length, 0);
    const s34 = new Set([...document.querySelectorAll('*')]
        .flatMap((el) => [...(el.classList || [])].filter((c) => c.startsWith('s34-')))
        .concat([...String(document.documentElement.className || '').split(/\s+/).filter((c) => c.startsWith('s34-'))]));
    return {
        errors,
        console: consoleLines.slice(0, 40),
        htmlClass: String(document.documentElement.className || '').split(/\s+/).filter(Boolean).sort().join(' '),
        styleIds,
        styleTexts,
        styleLengths,
        styleHashes,
        styleBytes,
        s34Classes: [...s34].sort(),
        nodeCount: document.querySelectorAll('*').length,
        storeKeys: [...store.keys()].sort(),
        title: document.title,
    };
}

const a = run('original', source);
const b = run('bundle', bundle);

const keys = Object.keys(a);
let diffs = 0;
for (const key of keys) {
    const sa = JSON.stringify(a[key]);
    const sb = JSON.stringify(b[key]);
    if (sa === sb) {
        console.log(`  gleich   ${key}`);
        continue;
    }
    diffs++;
    console.log(`  ANDERS   ${key}`);
    console.log(`    original: ${sa.slice(0, 600)}`);
    console.log(`    bundle:   ${sb.slice(0, 600)}`);
}

// Ein Lauf, in dem der Userscript-Code eine Ausnahme wirft, ist kein gültiger
// Vergleich: dann ist nicht der Port kaputt, sondern die Attrappen-Umgebung
// zu unvollständig. Das muss auffallen, nicht als "gleich" durchgehen.
const crash = (label, run) => run.errors.filter((e) => e.where !== 'timer');
const crashes = [...crash('original', a).map((e) => ['original', e]), ...crash('bundle', b).map((e) => ['bundle', e])];
if (crashes.length) {
    console.error('\nAbbruch im Sandkasten (kein gültiger Vergleich):');
    for (const [label, e] of crashes) {
        console.error(`  ${label} @${e.where}: ${e.message}`);
        for (const line of e.stack || []) console.error(`    ${line}`);
    }
}
const failed = diffs > 0 || crashes.length > 0;
console.log(!failed
    ? `\nParity OK – Original und Bundle verhalten sich im Sandkasten gleich (${a.styleIds.length} Styles, ${a.nodeCount} Knoten).`
    : `\n${diffs} Unterschied(e)${crashes.length ? ', ' + crashes.length + ' Abbruch/Ausnahme' : ''} – siehe oben.`);
if (failed) {
    const tmp = path.join(os.tmpdir(), 'steamy34-parity.json');
    fs.writeFileSync(tmp, JSON.stringify({ original: a, bundle: b }, null, 2));
    console.log(`Details: ${tmp}`);
}
process.exit(failed ? 1 : 0);
