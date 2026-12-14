// features/search-syntax.js – Suchsyntax: Ops, Datumsfilter, Mehr-Panel
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 10156–10359.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { showToast } from '../ui/toast.js';
import { fetchPostDoc } from './hover-preview.js';
import { loadPage } from './page-queue.js';
import { apiPosts, hasApiKey } from './api.js';

// =====================================================================
//  4d. SEARCH SYNTAX (3.20, #12 + #12.1)
//  rule34's whole search language, made easy:
//  - "( a ~ b )" either / or - one bubble "a or b" (type "a ~ b")
//  - readable bubbles for the special words: uploaded by, source, versions
//    of a post, md5, shape, width / height, similar spelling (night~)
//  - every sort, both ways (the Sort menu) and a Shape filter (16-search)
//  - the More panel: uploader, source site, versions, md5 - and the date
//  - #12.1 search by date: ids only go up, so "before Feb 2018" is
//    id:<N with N the first post of Feb 2018. steamy34 finds N once with
//    a few lookups of upload dates, then remembers it.
// =====================================================================

// The words of a search - "( a ~ b )" (spaces around the braces) stays one
export function splitQuery(q) {
    const words = String(q || '').trim().split(/\s+/).filter(Boolean);
    const out = [];
    for (let i = 0; i < words.length; i++) {
        if (words[i] === '(') {
            const j = words.indexOf(')', i + 1);
            if (j > i) { const g = orGroup(words.slice(i + 1, j)); if (g) out.push(g); i = j; continue; }
        }
        out.push(words[i]);
    }
    return out;
}

// "( a ~ b ~ c )" from its words (the ~ between them are added / tidied)
export function orGroup(words) {
    const tags = words.filter(w => w && w !== '~' && w !== '(' && w !== ')').map(w => w.replace(/^~/, ''));
    if (!tags.length) return '';
    return tags.length === 1 ? tags[0] : '( ' + tags.join(' ~ ') + ' )';
}

export function isOrGroup(t) { return /^\( .+ \)$/.test(t || ''); }

export function orGroupTags(t) { return isOrGroup(t) ? t.slice(2, -2).split(' ~ ').filter(Boolean) : [t]; }


// rule34 takes each special word once (a second user: doesn't work) - its kind
export function metaKind(t) {
    const m = /^-?(user|md5|parent|sourcedomains?|aspectratiof?|id):/i.exec(t || '');
    return m ? m[1].toLowerCase().replace(/^sourcedomain$/, 'sourcedomains').replace(/^aspectratiof$/, 'aspectratio') : '';
}


const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const OPS = { '>=': '≥', '<=': '≤', '>': '>', '<': '<', '=': '=' };


// A bubble's text for the special words - null: a normal tag
export function termLabel(term) {
    const not = /^-/.test(term) ? 'not ' : '';
    const t = String(term || '').replace(/^-/, '');
    let m;
    if (isOrGroup(t)) return orGroupTags(t).map(x => x.replace(/_/g, ' ')).join(' or ');
    if ((m = /^user:(.+)$/i.exec(t))) return not + 'uploaded by ' + m[1];
    if ((m = /^sourcedomains?:(.+)$/i.exec(t))) return not + 'source ' + m[1];
    if ((m = /^parent:(\d+)$/i.exec(t))) return not + 'versions of #' + m[1];
    if ((m = /^md5:(.+)$/i.exec(t))) return not + 'md5 ' + m[1].slice(0, 10) + (m[1].length > 10 ? '…' : '');
    if ((m = /^aspectratiof?:(.+)$/i.exec(t))) return not + 'shape ' + m[1];
    if ((m = /^(width|height):(>=|<=|>|<|=)?(\d+)$/i.exec(t))) return not + m[1].toLowerCase() + ' ' + OPS[m[2] || '='] + ' ' + m[3];
    if ((m = /^id:(<=|>=|<|>)(\d+)$/i.exec(t))) {
        const before = m[1][0] === '<', month = monthOfId(+m[2] + (m[1] === '<=' ? 1 : m[1] === '>' ? 1 : 0));
        if (month) return (before ? 'before ' : 'from ') + month;
        return (before ? 'older than #' : 'newer than #') + m[2];
    }
    if (/^[^*~:]+~$/.test(t)) return not + '≈ ' + t.slice(0, -1).replace(/_/g, ' ');
    return null;
}


// ---- #12.1 Search by date ----
const DATE_IDS_KEY = 'steamy34_dateids';       // { '2018-02': first post id of that month }

const DATE_PROBES_KEY = 'steamy34_dateprobes'; // [[post id, upload time], …] - every lookup so far

const RULE34_START = Date.UTC(2007, 0, 1);

function getDateIds() { try { const v = GM_getValue(DATE_IDS_KEY, {}); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }

function getProbes() { try { const v = GM_getValue(DATE_PROBES_KEY, []); return Array.isArray(v) ? v : []; } catch (e) { return []; } }

function rememberProbe(p) {
    const list = getProbes().filter(x => x[0] !== p.id);
    list.push([p.id, p.ts]);
    list.sort((a, b) => a[0] - b[0]);
    try { GM_setValue(DATE_PROBES_KEY, list.slice(-400)); } catch (e) {}
}

function monthKey(y, mo) { return y + '-' + String(mo + 1).padStart(2, '0'); }

function monthOfId(id) {
    const d = getDateIds();
    const k = Object.keys(d).find(x => d[x] === id);
    if (!k) return '';
    const [y, mo] = k.split('-');
    return MONTH_NAMES[+mo - 1] + ' ' + y;
}

function postedTime(doc) {
    const li = Array.from(doc.querySelectorAll('#stats li, li')).find(l => /^\s*Posted:/i.test(l.textContent));
    const m = li && /Posted:\s*(\d{4})-(\d\d)-(\d\d)(?:\s+(\d\d):(\d\d):(\d\d))?/.exec(li.textContent);
    return m ? Date.UTC(+m[1], +m[2] - 1, +m[3], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0)) : 0;
}

function firstThumbId(html) { const m = /id="s(\d+)"/.exec(html || ''); return m ? +m[1] : 0; }

// The upload time of post id - or of the next post that still exists: { id, ts } or null
async function probePostDate(id) {
    if (typeof hasApiKey === 'function' && hasApiKey()) {
        try { const p = (await apiPosts('id:>=' + id + ' sort:id:asc', 1))[0]; if (p && p.created) return { id: p.id, ts: p.created }; } catch (e) {}
    }
    const view = async n => { const doc = await fetchPostDoc('index.php?page=post&s=view&id=' + n, 'action').catch(() => null); return doc ? postedTime(doc) : 0; };
    let at = id, ts = await view(id);
    if (!ts) { // (deleted - the next one that's there)
        const page = await loadPage('index.php?page=post&s=list&tags=' + encodeURIComponent('id:>=' + id + ' sort:id:asc'), 'action').catch(() => null);
        at = page && page.ok ? firstThumbId(page.html) : 0;
        if (!at) return null;
        ts = await view(at);
    }
    return ts ? { id: at, ts } : null;
}

let newestPostCache = null;

async function newestPost() {
    if (newestPostCache) return newestPostCache;
    const page = await loadPage('index.php?page=post&s=list&tags=all', 'action').catch(() => null);
    const id = page && page.ok ? firstThumbId(page.html) : 0;
    return id ? (newestPostCache = { id, ts: Date.now() }) : null;
}

// The first post id of a month - found once (a handful of lookups), then remembered.
// Ids only go up with time, so the search narrows in on it.
async function firstIdOfMonth(y, mo, onStep) {
    const key = monthKey(y, mo);
    const known = getDateIds();
    if (known[key]) return known[key];
    const T = Date.UTC(y, mo, 1);
    if (T <= RULE34_START) return 1;
    if (T > Date.now()) throw new Error('That month hasn\'t happened yet.');
    let lo = { id: 0, ts: RULE34_START }, hi = null;
    getProbes().forEach(([id, ts]) => { if (ts < T && id > lo.id) lo = { id, ts }; if (ts >= T && (!hi || id < hi.id)) hi = { id, ts }; });
    if (!hi) {
        const top = await newestPost();
        if (!top) throw new Error('rule34 didn\'t answer – try again in a moment.');
        hi = { id: top.id + 1, ts: top.ts };
    }
    for (let n = 0; n < 18 && hi.id - lo.id > 1 && hi.ts - lo.ts > 6 * 36e5; n++) {
        let guess = lo.id + (hi.id - lo.id) * (T - lo.ts) / Math.max(1, hi.ts - lo.ts);
        if (n % 3 === 2) guess = (lo.id + hi.id) / 2; // (every third: the middle - safe when the posting speed changed a lot)
        guess = Math.min(hi.id - 1, Math.max(lo.id + 1, Math.round(guess)));
        if (onStep) onStep(n + 1);
        const p = await probePostDate(guess);
        if (!p) throw new Error('rule34 didn\'t answer – try again in a moment.');
        rememberProbe(p);
        if (p.ts < T) lo = { id: p.id, ts: p.ts };
        else hi = { id: guess, ts: p.ts }; // (nothing older from here on)
    }
    const all = getDateIds();
    all[key] = hi.id;
    try { GM_setValue(DATE_IDS_KEY, all); } catch (e) {}
    return hi.id;
}


// ---- The More panel (opens next to the search like Recent / Tags) ----
// api: { addTerms(words), hasKind(kind) }
export function buildMorePanel(el, api) {
    const now = new Date();
    const years = [];
    for (let y = now.getFullYear(); y >= 2007; y--) years.push(y);
    el.innerHTML = `
            <div class="s34-sb-menu-head">More filters</div>
            <div class="s34-more-row s34-more-date">
                <span class="s34-more-label">Posted</span>
                <div class="s34-more-fields">
                    <select class="s34-more-when" aria-label="Before or from"><option value="before">before</option><option value="from">from</option></select>
                    <select class="s34-more-month" aria-label="Month">${MONTH_NAMES.map((m, i) => `<option value="${i}">${m}</option>`).join('')}</select>
                    <select class="s34-more-year" aria-label="Year">${years.map(y => `<option value="${y}">${y}</option>`).join('')}</select>
                    <button type="button" class="s34-sb-btn s34-more-add" data-more="date">Add</button>
                </div>
                <div class="s34-more-note" role="status"></div>
            </div>
            ${[['user', 'Uploaded by', 'user name', 'user:'], ['source', 'Source site', 'e.g. pixiv.net', 'sourcedomains:'], ['parent', 'Versions of post', 'post number', 'parent:'], ['md5', 'File md5', 'md5 (a * at the end works)', 'md5:']].map(([id, label, ph, pre]) => `
            <div class="s34-more-row">
                <span class="s34-more-label">${label}</span>
                <div class="s34-more-fields">
                    <input type="text" class="s34-more-input" data-pre="${pre}" placeholder="${ph}" autocomplete="off" spellcheck="false" aria-label="${label}">
                    <button type="button" class="s34-sb-btn s34-more-add" data-more="${id}">Add</button>
                </div>
            </div>`).join('')}
            <div class="s34-more-tricks">
                <b>Search tricks</b> – type them in the search box:
                <div><code>a ~ b</code> either one (one bubble: "a or b")</div>
                <div><code>-tag</code> without it · a click on a bubble does that too</div>
                <div><code>ta*</code> any ending (wildcard)</div>
                <div><code>night~</code> similar spelling</div>
                <div>rule34 takes each special word (uploaded by, source, date …) once per search</div>
            </div>`;
    const note = el.querySelector('.s34-more-note');
    const month = el.querySelector('.s34-more-month');
    month.value = String(now.getMonth());
    el.addEventListener('keydown', e => {
        if (e.key !== 'Enter' || !e.target.matches('.s34-more-input')) return;
        e.preventDefault();
        e.target.parentElement.querySelector('.s34-more-add').click();
    });
    el.addEventListener('click', async e => {
        const b = e.target.closest('[data-more]');
        if (!b) return;
        if (b.dataset.more !== 'date') {
            const input = b.parentElement.querySelector('input');
            let v = input.value.trim().replace(/\s+/g, '_');
            if (b.dataset.more === 'parent') v = v.replace(/^#/, '');
            if (!v || (b.dataset.more === 'parent' && !/^\d+$/.test(v))) { input.focus(); return; }
            if (b.dataset.more === 'source') v = v.replace(/^https?:\/\//i, '').replace(/^www\./i, '').replace(/\/.*$/, '');
            api.addTerms([input.dataset.pre + v]);
            input.value = '';
            return;
        }
        const y = +el.querySelector('.s34-more-year').value, mo = +month.value, from = el.querySelector('.s34-more-when').value === 'from';
        const name = MONTH_NAMES[mo] + ' ' + y;
        b.disabled = true;
        note.classList.remove('s34-more-bad');
        note.textContent = getDateIds()[monthKey(y, mo)] ? '' : 'Finding the first post of ' + name + '…';
        try {
            const id = await firstIdOfMonth(y, mo, n => { note.textContent = 'Finding the first post of ' + name + '… (lookup ' + n + ')'; });
            note.textContent = '';
            if (from && id <= 1) { showToast('That\'s before rule34 began – every post counts.'); return; }
            api.addTerms([from ? 'id:>=' + id : 'id:<' + id]);
            showToast((from ? 'From ' : 'Before ') + name + ' – posts ' + (from ? 'from #' + id + ' on.' : 'older than #' + id + '.'));
        } catch (err) {
            note.textContent = err.message || String(err);
            note.classList.add('s34-more-bad');
        } finally { b.disabled = false; }
    });
}
