// tools/parity-test.mjs – Verhaltensvergleich: das Original aus .Basis/ und das
// gebaute Bundle laufen im gleichen Sandkasten (linkedom + GM-Attrappen), auf
// fünf Seitenarten (Posts-Liste, einzelne Post-Ansicht, Tags-Übersicht,
// Pool-Übersicht, eigene Favoriten). Der Test vergleicht, was beide am DOM und
// im Storage hinterlassen.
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
import { basisFile } from './basis.mjs';

const ROOT = path.join(import.meta.dirname, '..');
const bundle = path.join(ROOT, 'Steamy34.js');
const source = basisFile();

if (!fs.existsSync(bundle)) {
    console.error('Steamy34.js fehlt – erst "node build.js" ausführen.');
    process.exit(1);
}

const FIXTURE_DIR = path.join(import.meta.dirname, 'fixtures');

// --extras: nur das Bundle mit CONFIG.extras=true starten und die neuen
// Oberflächen öffnen (Bibliothek, Notizen, New for you, Suche, Dossier).
// Kein Vergleich – die Extras sind Zusätze, der normale Lauf prüft den Port.
const EXTRAS = process.argv.includes('--extras');

// Seitenrahmen wie bei rule34: Kopf und Footer um den jeweiligen Inhalt.
const wrap = (body) => `<!doctype html><html><head><title>rule34</title></head><body>
${body}
<div id="footer"></div>
</body></html>`;

const TAG_SIDEBAR = `<div id="tag-sidebar">
    <ul>
      <li><h6>Artist</h6></li>
      <li><a href="/index.php?page=wiki&s=list&search=someartist">?</a><a href="/index.php?page=post&s=list&tags=someartist">someartist</a></li>
      <li><h6>Character</h6></li>
      <li><a href="/index.php?page=wiki&s=list&search=tracer">?</a><a href="/index.php?page=post&s=list&tags=tracer">tracer</a></li>
    </ul>
  </div>`;

const thumb = (id, tags, w, h) => `<span class="thumb" id="s${id}"><a id="p${id}" href="/index.php?page=post&s=view&id=${id}"><img src="https://api-cdn.rule34.xxx/thumbnails/1/2/${id}.jpg" alt="${tags}" title="${tags}"></a><script>posts[${id}] = {"id":${id},"tags":"${tags}","file_url":"https://api-cdn.rule34.xxx/images/1/2/${id}.jpg","preview_url":"https://api-cdn.rule34.xxx/thumbnails/1/2/${id}.jpg","sample_url":"https://api-cdn.rule34.xxx/samples/1/2/${id}.jpg","width":${w},"height":${h},"score":9,"rating":"s","parent_id":0}</script></span>`;

// Eigene Favoriten: rule34 legt jeden Thumb in eine eigene Box, darunter ein
// <br> und der "Remove"-Link. Der Code erkennt die eigene Liste am
// onclick mit s=delete (favourites.js, collections-sync.js:onOwnFavourites).
const favThumb = (id, tags, w, h) => `<span>${thumb(id, tags, w, h)}<br><a href="/index.php?page=favorites&amp;s=delete&amp;id=${id}" onclick="location.href='/index.php?page=favorites&amp;s=delete&amp;id=${id}';return false">Remove</a></span>`;

const navbar = (current) => `<div id="header"><ul id="navbar" class="flat-list">
    <li${current === 'post' ? ' class="current-page"' : ''}><a href="/index.php?page=post&s=list&tags=all">Posts</a></li>
    <li${current === 'comment' ? ' class="current-page"' : ''}><a href="/index.php?page=comment&s=list">Comments</a></li>
    <li${current === 'tags' ? ' class="current-page"' : ''}><a href="/index.php?page=tags&s=list">Tags</a></li>
    <li${current === 'pool' ? ' class="current-page"' : ''}><a href="/index.php?page=pool&s=list">Pools</a></li>
    <li${current === 'favorites' ? ' class="current-page"' : ''}><a href="/index.php?page=favorites&s=view&id=1">Favorites</a></li>
  </ul></div>`;

// Fünf Seitenarten, wie rule34 sie ausliefert (jeweils ein Auszug).
const PAGES = [
    {
        name: 'posts',
        url: 'https://rule34.xxx/index.php?page=post&s=list&tags=all',
        // Was auf dieser Seite passieren muss, damit der Lauf etwas prüft:
        // sonst wären zwei leere Läufe auch "gleich".
        expect: { styles: ['steamy34-styles', 's34-tag-count'] },
        html: wrap(`
${navbar('post')}
<div id="content">
  ${TAG_SIDEBAR}
  <div id="post-list">
    <div class="image-list">
      ${thumb(123, 'tracer overwatch someartist', 1920, 1080)}
      ${thumb(124, 'lara_croft tomb_raider', 1080, 1920)}
    </div>
    <div id="paginator"><a href="/index.php?page=post&s=list&tags=all&pid=42" id="next">next</a></div>
  </div>
</div>
`),
    },
    {
        // Einzelne Post-Ansicht: Bild, "Original image"-Link, Stats-Liste,
        // Tag-Sidebar und das Tag-Formular (an dem der Download-Button hängt).
        name: 'post view',
        url: 'https://rule34.xxx/index.php?page=post&s=view&id=123',
        // Download-Button, Notizen, Sammlungs-Knopf und die gemerkte Ansicht
        // hängen am isPostView-Zweig; steamy34_mediahosts ist das, was das
        // Popup-Fenster später liest.
        expect: {
            styles: ['steamy34-styles'],
            s34: ['s34-dl-btn', 's34-note-pagebtn', 's34-post-collect', 's34-la-view-post'],
            store: ['steamy34_viewed', 'steamy34_mediahosts'],
        },
        html: wrap(`
  ${navbar('post')}
<div id="content">
  <div id="post-view">
    <div id="left-col">
      <div id="image-container">
        <img id="image" src="https://api-cdn.rule34.xxx/images/1/2/123.jpg" alt="tracer overwatch someartist" title="tracer overwatch someartist">
        <div id="resized_notice">Image was resized. <a href="https://api-cdn.rule34.xxx/images/1/2/123.jpg">Original image</a></div>
      </div>
      <div id="options"><ul><li><a href="https://api-cdn.rule34.xxx/images/1/2/123.jpg">Original image</a></li></ul></div>
    </div>
    <div id="right-col">
      <div class="sidebar">
        <div id="stats">
          <h4>Statistics</h4>
          <ul>
            <li>Posted: 2025-11-21 12:00:00</li>
            <li>Size: 1920x1080</li>
            <li>Rating: Safe</li>
            <li>Score: 12</li>
          </ul>
        </div>
        <div id="tag-sidebar">
          <h6>Artist</h6>
          <ul><li class="tag-type-artist"><a href="/index.php?page=wiki&s=list&search=someartist">?</a><a href="/index.php?page=post&s=list&tags=someartist">someartist</a></li></ul>
          <h6>Character</h6>
          <ul><li class="tag-type-character"><a href="/index.php?page=wiki&s=list&search=tracer">?</a><a href="/index.php?page=post&s=list&tags=tracer">tracer</a></li></ul>
          <h6>Copyright</h6>
          <ul><li class="tag-type-copyright"><a href="/index.php?page=wiki&s=list&search=overwatch">?</a><a href="/index.php?page=post&s=list&tags=overwatch">overwatch</a></li></ul>
          <h6>General</h6>
          <ul><li class="tag-type-general"><a href="/index.php?page=wiki&s=list&search=solo">?</a><a href="/index.php?page=post&s=list&tags=solo">solo</a></li></ul>
        </div>
        <form id="edit_form" action="/index.php?page=post&s=edit" method="post">
          <textarea name="tags" rows="3">tracer overwatch someartist solo</textarea>
          <input type="submit" value="Save">
        </form>
      </div>
    </div>
  </div>
</div>
`),
    },
    {
        // Tags-Übersicht: die Tabelle, die pages/tags.js umbaut (Post-Zahl,
        // Typ-Chip, Aktionen je Zeile).
        name: 'tags',
        url: 'https://rule34.xxx/index.php?page=tags&s=list',
        expect: { styles: ['steamy34-styles', 's34-tags-page'], s34: ['s34-tgp-bar', 's34-tgp-table'] },
        html: wrap(`
${navbar('tags')}
<div id="content">
  <table class="highlightable">
    <thead><tr class="tableheader"><th>Posts</th><th>Name</th><th>Type</th></tr></thead>
    <tbody>
      <tr><td>1284</td><td><span class="tag-type-artist"><a href="/index.php?page=post&s=list&tags=someartist">someartist</a></span></td><td>Artist <a href="/index.php?page=tags&s=edit&amp;id=11">(edit)</a></td></tr>
      <tr><td>932</td><td><span class="tag-type-character"><a href="/index.php?page=post&s=list&tags=tracer">tracer</a></span></td><td>Character <a href="/index.php?page=tags&s=edit&amp;id=12">(edit)</a></td></tr>
      <tr><td>41</td><td><span class="tag-type-copyright"><a href="/index.php?page=post&s=list&tags=overwatch">overwatch</a></span></td><td>Series, ambiguous <a href="/index.php?page=tags&s=edit&amp;id=13">(edit)</a></td></tr>
    </tbody>
  </table>
  <div id="paginator"><a href="/index.php?page=tags&s=list&pid=100">next</a></div>
</div>
`),
    },
    {
        // Pool-Übersicht: Tabelle in #pool-index, je Zeile ein Name mit
        // s=show-Link, Ersteller, Anzahl, öffentlich.
        name: 'pools',
        url: 'https://rule34.xxx/index.php?page=pool&s=list',
        expect: { styles: ['steamy34-styles', 's34-pools-page'], s34: ['s34-plp-bar', 's34-plp-card'] },
        html: wrap(`
${navbar('pool')}
<div id="content">
  <div id="pool-index">
    <table class="highlightable">
      <thead><tr class="tableheader"><th>Name</th><th>Creator</th><th>Posts</th><th>Public</th></tr></thead>
      <tbody>
        <tr><td><a href="/index.php?page=pool&s=show&id=7">Best of 2025</a></td><td>steamycorner</td><td>120</td><td>Yes</td></tr>
        <tr><td><a href="/index.php?page=pool&s=show&id=8">Long strips</a></td><td>someone</td><td>9</td><td>No</td></tr>
      </tbody>
    </table>
  </div>
  <div id="paginator"><a href="/index.php?page=pool&s=list&pid=50">next</a></div>
</div>
`),
    },
    {
        // Eigene Favoriten: eigene Box pro Thumb, "Remove"-Link mit s=delete.
        name: 'favorites',
        url: 'https://rule34.xxx/index.php?page=favorites&s=view&id=1',
        expect: { styles: ['steamy34-styles', 's34-account-one'], s34: ['s34-site-remove'] },
        html: wrap(`
${navbar('favorites')}
<div id="content">
  ${TAG_SIDEBAR}
  <div id="post-list">
    <div class="image-list">
      ${favThumb(201, 'tracer overwatch', 1280, 720)}
      ${favThumb(202, 'lara_croft tomb_raider', 720, 1280)}
    </div>
    <div id="paginator"><a href="/index.php?page=favorites&s=view&id=1&pid=50" id="next">next</a></div>
  </div>
</div>
`),
    },
];

// Die Auszüge unten sind aus den Selektoren des Skripts nachgebaut, nicht von
// der Live-Seite abfotografiert. Liegt eine echte Seite als HTML vor, gewinnt
// sie: tools/fixtures/<name>.html (z. B. fixtures/post-view.html).
// linkedom gibt Tabellenzeilen ohne `cells` zurück (einfache HTMLElemente);
// der Browser hat die Liste, und pages/tags.js und pages/pools.js lesen sie.
function patchTableRows(document) {
    for (const tr of document.querySelectorAll('tr')) {
        Object.defineProperty(tr, 'cells', { configurable: true, get() { return [...this.querySelectorAll('td, th')]; } });
    }
}

const CALLBACKS = [];

function makeSandbox(page) {
    const capture = path.join(FIXTURE_DIR, page.name.replace(/\s+/g, '-') + '.html');
    const { window, document } = parseHTML(fs.existsSync(capture) ? fs.readFileSync(capture, 'utf8') : page.html);
    patchTableRows(document);
    // Ein Desktop-Fenster, kein 0×0-Fenster: der Code wählt danach sein Layout
    // (Mobil-Zweig, Sidebar) – beide Läufe sollen dieselbe Seite sehen.
    for (const [key, value] of Object.entries({ innerWidth: 1920, innerHeight: 1080, scrollX: 0, scrollY: 0, devicePixelRatio: 1 })) {
        Object.defineProperty(window, key, { value, configurable: true, writable: true });
    }
    const store = new Map();
    // Dieser Fork hat Zusätze hinter CONFIG.extras (features/extras.js). Der
    // Parity-Test prüft den Port, deshalb starten beide Läufe mit "extras:
    // false". Das Original kennt den Schlüssel nicht und ignoriert ihn; der
    // Speicher ist in beiden Läufen gleich, also auch der Vergleich.
    store.set('steamy34_settings', { extras: EXTRAS });
    // --extras: eine Notiz, damit das Notizen-Fenster wirklich etwas zeigt
    if (EXTRAS) store.set('steamy34_notes', { 123: [{ x: 0.5, y: 0.5, text: 'Parity note', at: 1 }] });
    const consoleLines = [];
    let seed = 42;
    const random = () => {
        // deterministisch: gleiche Zahlenfolge für beide Läufe
        seed = (seed * 1103515245 + 12345) % 2147483648;
        return seed / 2147483648;
    };
    const location = Object.assign(new URL(page.url), { reload() {}, assign() {}, replace() {} });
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
    // Feste Uhr: das Skript legt Zeitstempel ab (Date.now), sonst unterscheiden
    // sich die beiden Läufe um Millisekunden.
    const FIXED_NOW = 1797228471644;
    class FixedDate extends Date {
        constructor(...args) { super(...(args.length ? args : [FIXED_NOW])); }
        static now() { return FIXED_NOW; }
    }
    // Was der Code an Globals anfasst (per Probe ermittelt) plus die
    // GM-Funktionen aus dem @grant-Block. Alles andere Fenster-Zeug kommt aus
    // der Kopierschleife darunter.
    const target = {
        Date: FixedDate,
        ...gm,
        window,
        document,
        location,
        navigator: window.navigator,
        console: { log: recording('log'), warn: recording('warn'), error: recording('error'), info: recording('info'), debug: recording('debug') },
        setTimeout: (fn) => { CALLBACKS.push(fn); return 0; },
        clearTimeout: () => {},
        setInterval: (fn) => { CALLBACKS.push(fn); return 0; },
        requestAnimationFrame: (fn) => { CALLBACKS.push(fn); return 0; },
        matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
        // Die Notizen richten ihre Ebene nach dem Bild aus (objectFit).
        getComputedStyle: () => ({ objectFit: 'contain', getPropertyValue: () => '' }),
        IntersectionObserver: class { observe() {} unobserve() {} disconnect() {} },
        // Kein Netzwerk: jede Anfrage scheitert sofort.
        fetch: () => Promise.reject(new Error('offline')),
        URL,
        URLSearchParams,
        Event: window.Event,
        CustomEvent: window.CustomEvent,
        Node: window.Node,
        // Echtes Element, kein Attrappen-Objekt: der Code hängt es in den DOM
        // (appendChild) und linkedom braucht dafür ownerDocument.
        Image: function Image() { return document.createElement('img'); },
        localStorage: { getItem: () => null, setItem() {}, removeItem() {} },
        performance: { now: () => 0 },
        Math: Object.create(Math),
    };
    target.Math.random = random;
    // Alles, was das echte Fenster zusätzlich hat (Blob, DOMParser, Element, …),
    // unverändert übernehmen: sonst bricht der Lauf an einer Browser-Globalen
    // ab und der Vergleich endet vorzeitig.
    for (const key of Object.getOwnPropertyNames(window)) {
        if (!(key in target)) {
            try { target[key] = window[key]; } catch { /* schreibgeschützt */ }
        }
    }
    // linkedom kennt NodeFilter nicht, der Code nutzt es für die Tag-Sidebar.
    target.NodeFilter = { FILTER_ACCEPT: 1, FILTER_REJECT: 2, FILTER_SKIP: 3, SHOW_ELEMENT: 1, SHOW_TEXT: 4 };
    // Cookie-Speicher: linkedom hat keinen, der Code liest und schreibt aber
    // welche (Blocklist). Ein kleiner Speicher pro Lauf hält beide Läufe gleich.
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
    return { target, document, store, consoleLines };
}

function run(label, file, page, after) {
    CALLBACKS.length = 0;
    const { target, document, store, consoleLines } = makeSandbox(page);
    const errors = [];
    // Timer-Attrappen ausführen (höchstens zwei Runden: Laden, dann was die
    // Timer selbst nachlegen).
    const drain = () => {
        for (const fn of CALLBACKS.splice(0)) {
            try { fn(); } catch (e) { errors.push({ where: 'timer', message: String(e && e.message).slice(0, 200) }); }
        }
    };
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
    drain();
    // DOMContentLoaded wie im Browser nachreichen
    try {
        document.dispatchEvent(new target.Event('DOMContentLoaded'));
    } catch (e) {
        errors.push({ where: 'domcontentloaded', message: String(e && e.message).slice(0, 200) });
    }
    drain();
    if (after) {
        try { after(document, target); } catch (e) {
            errors.push({ where: 'extras', message: String(e && e.message).slice(0, 300) });
        }
    }

    // Zeilenenden normalisieren: die Module sind LF, das Original teils CRLF.
    // Für CSS/Text ist das ohne Wirkung; verglichen wird der Inhalt.
    const norm = (s) => String(s || '').replace(/\r\n/g, '\n');
    const hash = (s) => {
        let h = 5381;
        for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
        return h;
    };
    const styles = [...document.querySelectorAll('style')]
        .map((s) => ({ id: s.id || '(ohne id)', text: norm(s.textContent) }));
    const htmlClasses = String(document.documentElement.className || '').split(/\s+/).filter(Boolean);
    const s34 = new Set([...document.querySelectorAll('*')]
        .flatMap((el) => [...(el.classList || [])].filter((c) => c.startsWith('s34-')))
        .concat(htmlClasses.filter((c) => c.startsWith('s34-'))));
    return {
        errors,
        console: consoleLines.slice(0, 40),
        htmlClass: htmlClasses.sort().join(' '),
        styleIds: styles.map((s) => s.id).sort(),
        styleTexts: Object.fromEntries(styles.map((s) => [s.id, s.text])),
        styleHashes: Object.fromEntries(styles.map((s) => [s.id, hash(s.text)])),
        s34Classes: [...s34].sort(),
        nodeCount: document.querySelectorAll('*').length,
        bodyHash: hash(norm(document.body.innerHTML)),
        store: Object.fromEntries([...store].sort(([a], [b]) => (a < b ? -1 : 1))),
        title: document.title,
    };
}

// Die Extras öffnen: Downloads-Fenster meldet seinen Aufbau, danach die
// Notizen-Liste. Beide Wege laufen sonst nie in einem Test.
function extrasHook(document, target) {
    const body = document.createElement('div');
    document.body.appendChild(body);
    body.dispatchEvent(new target.CustomEvent('s34-downloads-rendered', { bubbles: true, detail: { body, render() {} } }));
    document.dispatchEvent(new target.CustomEvent('s34-open-notes'));
    if (!body.querySelector('.s34-lc')) throw new Error('Bibliothek-Check wurde nicht eingehängt');
    const notesWin = document.querySelector('.s34-noteswin');
    if (!notesWin) throw new Error('Notizen-Fenster wurde nicht geöffnet');
    const row = notesWin.querySelector('.s34-nw-row');
    if (!row) throw new Error('Die gespeicherte Notiz fehlt im Notizen-Fenster');
    // Löschen und Undo wirklich durchklicken (Speicher prüfen, nicht nur DOM)
    row.querySelector('.s34-nw-del').click();
    if (target.GM_getValue('steamy34_notes', {})['123']) throw new Error('Notiz nach Delete noch gespeichert');
    if (notesWin.querySelector('.s34-nw-row')) throw new Error('Notiz-Zeile nach Delete noch sichtbar');
    const toasts = notesWin.parentNode ? [...notesWin.parentNode.querySelectorAll('.s34-toast')] : [];
    const toast = toasts.find(t => /Note deleted/.test(t.textContent));
    const undo = toast && toast.querySelector('button:not(.s34-toast-close)');
    if (!undo) throw new Error('Kein Undo nach dem Löschen');
    undo.click();
    const back = target.GM_getValue('steamy34_notes', {});
    if (!back['123'] || !back['123'].length) throw new Error('Undo hat die Notiz nicht zurückgebracht');
    if (!notesWin.querySelector('.s34-nw-row')) throw new Error('Notiz-Zeile nach Undo nicht wieder da');

    // (Extras 1) New for you: Zeile in der Following-Leiste, dann das Fenster
    const box = document.createElement('div');
    box.className = 's34-follow-box';
    box.innerHTML = '<div class="s34-follow-head"><b>Following</b></div>';
    document.body.appendChild(box);
    box.dispatchEvent(new target.CustomEvent('s34-followbox-rendered', { bubbles: true, detail: { box } }));
    const ibRow = box.querySelector('.s34-ib-open');
    if (!ibRow) throw new Error('New-for-you-Zeile fehlt in der Following-Leiste');
    ibRow.click();
    if (!document.querySelector('.s34-ib-win')) throw new Error('New-for-you-Fenster wurde nicht geöffnet');

    // (Extras 4) Bibliothek-Suche über den Knopf im Downloads-Check
    const search = body.querySelector('.s34-lc-search');
    if (!search) throw new Error('Knopf „Search your library“ fehlt');
    search.click();
    if (!document.querySelector('.s34-lib-win')) throw new Error('Bibliothek-Suche wurde nicht geöffnet');

    // (Extras 3) Dossier über das Ereignis aus dem Tag-Menü
    const menu = document.createElement('div');
    menu.className = 's34-cmenu s34-tmenu';
    menu.innerHTML = '<div class="s34-tm-foot">↑ ↓ and Enter · Esc closes</div>';
    document.body.appendChild(menu);
    menu.dispatchEvent(new target.CustomEvent('s34-tag-menu', { bubbles: true, detail: { tag: 'test_artist', type: 'artist', menu } }));
    const dos = menu.querySelector('[data-tm="dossier"]');
    if (!dos) throw new Error('Dossier-Eintrag fehlt im Tag-Menü (' + String(menu.innerHTML).slice(0, 160) + ')');
    dos.click();
    if (!document.querySelector('.s34-dos-win')) throw new Error('Dossier-Fenster wurde nicht geöffnet');
}

const details = {};
const problems = [];
for (const page of PAGES) {
    if (EXTRAS) {
        const b = run('bundle', bundle, page, extrasHook);
        if (b.errors.length) {
            problems.push(page.name);
            console.log(`  FEHLER   ${page.name}`);
            for (const e of b.errors) console.error(`    @${e.where}: ${e.message}`);
        } else {
            console.log(`  startet  ${page.name} mit Extras (${b.nodeCount} Knoten)`);
        }
        continue;
    }
    const a = run('original', source, page);
    const b = run('bundle', bundle, page);
    // Hat die Seite überhaupt das erwartete Markup ausgelöst? Sonst wären zwei
    // leere Läufe ebenfalls "gleich". Geprüft wird der Original-Lauf.
    const missing = [];
    const expect = page.expect || {};
    for (const id of expect.styles || []) if (!a.styleIds.includes(id)) missing.push(`Style ${id} fehlt (vorhanden: ${a.styleIds.join(', ')})`);
    for (const cls of expect.s34 || []) if (!a.s34Classes.includes(cls)) missing.push(`Klasse ${cls} fehlt`);
    for (const key of expect.store || []) if (!(key in a.store)) missing.push(`Storage-Schlüssel ${key} fehlt`);
    if (missing.length) {
        problems.push(page.name + ' (Markup)');
        console.error(`\nSeite ${page.name} löst nicht das erwartete Markup aus:`);
        for (const line of missing) console.error(`  ${line}`);
    }

    const fields = Object.keys(a);
    const diffs = fields.filter((k) => JSON.stringify(a[k]) !== JSON.stringify(b[k]));

    // Ein Lauf, der abbricht, hat keine gültige Momentaufnahme: nicht zusätzlich
    // Feld für Feld vergleichen (das wäre nur derselbe Fehler zweimal).
    let crashed = false;
    for (const [label, result] of [['original', a], ['bundle', b]]) {
        for (const e of result.errors.filter((x) => x.where !== 'timer')) {
            crashed = true;
            problems.push(`${page.name}: ${label} @${e.where}: ${e.message}`);
            console.error(`\nAbbruch im Sandkasten (${page.name}, ${label} @${e.where}): ${e.message}`);
            for (const line of e.stack || []) console.error(`    ${line}`);
        }
    }
    details[page.name] = { original: a, bundle: b };
    if (crashed) continue;
    if (diffs.length) {
        problems.push(page.name);
        console.log(`  ANDERS   ${page.name}`);
        for (const k of diffs) {
            console.log(`    ${k}\n      original: ${JSON.stringify(a[k]).slice(0, 600)}\n      bundle:   ${JSON.stringify(b[k]).slice(0, 600)}`);
        }
    } else {
        console.log(`  gleich   ${page.name} (${fields.length} Felder, ${a.styleIds.length} Styles, ${a.nodeCount} Knoten)`);
    }
}

console.log(problems.length
    ? `\n${problems.length} Problem(e) – siehe oben.`
    : EXTRAS
        ? `\nExtras-Smoke OK – das Bundle startet auf ${PAGES.length} Seitenarten mit Extras und öffnet Bibliothek, Notizen, New for you, Suche und Dossier.`
        : `\nParity OK – Original und Bundle verhalten sich im Sandkasten auf ${PAGES.length} Seitenarten gleich.`);
if (problems.length) {
    const tmp = path.join(os.tmpdir(), 'steamy34-parity.json');
    fs.writeFileSync(tmp, JSON.stringify(details, null, 2));
    console.log(`Details: ${tmp}`);
}
process.exit(problems.length ? 1 : 0);
