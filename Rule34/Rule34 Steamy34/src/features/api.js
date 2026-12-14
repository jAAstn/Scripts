// features/api.js – API-Key, API-Abfragen, Batch-Auswahl, Video-Einstellungen
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 15253–15904.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG, DISCORD_URL } from '../core/settings.js';
import { thumbTags } from '../ui/theme.js';
import { showToast } from '../ui/toast.js';
import { getPostSidebarSlot } from '../ui/settings-menu.js';
import { FOLDER_SVG } from '../ui/windows.js';
import { popupState, readPostTags } from '../ui/popup.js';
import { buildFilename, readPostSize } from './download-filename.js';
import { isDownloaded, isSeen, markDownloadedOnly, postIdFrom, rememberDownload, setThumbViewed, showDownloadedState, thumbPostId, unmarkDownloaded } from './download-tracking.js';
import { primeDownloadFolder, saveUrlAs } from './download.js';
import { unescapeHtml } from './blocklist.js';
import { fetchPostDoc, getPostMedia } from './hover-preview.js';
import { cloudflarePaused } from './page-queue.js';
import { addFavourite, allThumbs, isFav, pause, removeFavourite, setBusy, showFavState } from './favourites.js';
import { batchUnfavourite, onOthersFavourites, onOwnFavourites } from './collections-sync.js';
import { updateDownloadsCount } from './downloads-window.js';
import { openCollectMenu } from './collections.js';
// =====================================================================
//  YOUR rule34 API KEY - strictly optional (Beta 3.7)
//  rule34's API answers searches with plain data instead of whole web
//  pages. With a key the person pasted in Settings → API key themselves,
//  steamy34 uses it for background work: new-post counts (Following,
//  saved searches) and hover previews (finding the file). Anything that
//  fails falls back to the normal pages. (Batch downloads still read
//  each post page - the file name needs its tag types.)
//  The promises (each one is checked by the test suite):
//   - the key only ever goes to rule34's own API (api.rule34.xxx), in
//     that address - nowhere else (apiGet is the only place it's used);
//     those requests carry no login cookies (anonymous)
//   - it's stored on its own (steamy34_api), NOT in the settings - so it
//     is never in a backup or in "Copy info for a bug report"
//   - steamy34 never reads it from rule34's Options page
//   - "Remove key" deletes it at once
//  Without a key nothing changes - everything works as it always did.
//  rule34's API terms: one key per person, no ads / paywalls (none here).
// =====================================================================
const API_KEY_STORE = 'steamy34_api';

const API_URL = 'https://api.rule34.xxx/index.php';

const API_PER_MINUTE = 50; // (rule34 allows 60 a minute)


export function getApiKey() {
    let v = null;
    try { v = GM_getValue(API_KEY_STORE, null); } catch (e) {}
    return v && /^\d{1,12}$/.test(String(v.user_id)) && /^[A-Za-z0-9]{16,200}$/.test(String(v.api_key)) ? v : null;
}

export const hasApiKey = () => !!getApiKey();


// What rule34 shows under "API Access Credentials": "&api_key=…&user_id=…"
function parseApiKeyText(text) {
    const s = String(text || '').trim();
    const k = s.match(/api_key=([A-Za-z0-9]{16,200})/i);
    const u = s.match(/user_id=(\d{1,12})/i);
    return k && u ? { api_key: k[1], user_id: u[1] } : null;
}

function setApiKey(v) { GM_setValue(API_KEY_STORE, { api_key: v.api_key, user_id: v.user_id, added: Date.now() }); }

function removeApiKey() {
    try { GM_deleteValue(API_KEY_STORE); } catch (e) { GM_setValue(API_KEY_STORE, null); }
    apiStats.uses = 0;
}


// Kept under rule34's limit: at most API_PER_MINUTE requests a minute -
// past that, the normal pages take over until the minute is through
const apiTimes = [];

export const apiStats = { uses: 0, lastError: '' };

function apiRoom() {
    const now = Date.now();
    while (apiTimes.length && now - apiTimes[0] > 60000) apiTimes.shift();
    return apiTimes.length < API_PER_MINUTE;
}


// One API request. The ONLY place the key is used: it goes into this
// address on api.rule34.xxx and nowhere else.
export function apiGet(params) {
    const key = getApiKey();
    if (!key) return Promise.reject(Object.assign(new Error('no key'), { noKey: true }));
    if (!apiRoom()) return Promise.reject(Object.assign(new Error('a minute\'s worth of requests used - the normal pages take over for now'), { limit: true }));
    apiTimes.push(Date.now());
    const q = new URLSearchParams(Object.assign({ page: 'dapi', q: 'index' }, params, { json: '1', api_key: key.api_key, user_id: key.user_id }));
    return new Promise((resolve, reject) => {
        GM_xmlhttpRequest({
            method: 'GET',
            url: API_URL + '?' + q.toString(),
            anonymous: true, // (no rule34 login cookies with it)
            timeout: 15000,
            onload: r => {
                if (r.status < 200 || r.status >= 300) { apiStats.lastError = 'HTTP ' + r.status; reject(new Error('HTTP ' + r.status)); return; }
                const text = (r.responseText || '').trim();
                if (!text) { apiStats.uses++; resolve([]); return; } // (nothing found)
                let data;
                try { data = JSON.parse(text); } catch (e) {
                    apiStats.lastError = text.slice(0, 120);
                    reject(Object.assign(new Error('rule34 answered: ' + text.slice(0, 120)), { answer: text.slice(0, 120) }));
                    return;
                }
                // Only a list of posts (or { post: [...] }) is an answer - anything
                // else (a message like "Missing authentication") counts as a no
                if (!Array.isArray(data) && !(data && Array.isArray(data.post))) {
                    apiStats.lastError = String(data && typeof data === 'object' ? data.message || 'not accepted' : data).slice(0, 120);
                    reject(new Error('rule34 answered: ' + apiStats.lastError));
                    return;
                }
                apiStats.uses++;
                resolve(data);
            },
            onerror: () => { apiStats.lastError = 'no connection'; reject(new Error('no connection')); },
            ontimeout: () => { apiStats.lastError = 'no answer'; reject(new Error('no answer')); }
        });
    });
}


// Posts for a search, newest first (as rule34 sorts them, filters included)
export async function apiPosts(tags, limit = 100, pid = 0) {
    const data = await apiGet({ s: 'post', tags: tags || '', limit: String(limit), pid: String(pid) });
    const list = Array.isArray(data) ? data : data && Array.isArray(data.post) ? data.post : [];
    return list.map(p => ({
        id: parseInt(p.id, 10) || 0,
        tags: unescapeHtml(String(p.tags || '')).toLowerCase().trim(),
        rating: String(p.rating || '').toLowerCase().trim(), // (a field of its own here - pages have it among the tags)
        preview: String(p.preview_url || ''),
        sample: String(p.sample_url || ''),
        file: String(p.file_url || ''),
        parent: parseInt(p.parent_id, 10) || 0,
        score: p.score != null && p.score !== '' ? parseInt(p.score, 10) || 0 : null, // ((3.25) look-alikes)
        hasChildren: p.has_children === true || p.has_children === 'true', // ((3.21) versions your filters hide)
        created: Date.parse(p.created_at) || 0 // ((3.20) the date search)
    })).filter(p => p.id);
}


// The file of one post (hover previews) - null: use the page
export async function apiPostMedia(postUrl) {
    if (!hasApiKey()) return null;
    let id = '';
    try { id = new URL(postUrl, location.href).searchParams.get('id') || ''; } catch (e) {}
    if (!/^\d+$/.test(id)) return null;
    try {
        const data = await apiGet({ s: 'post', id });
        const raw = (Array.isArray(data) ? data : data && Array.isArray(data.post) ? data.post : [])[0];
        const p = raw && { file: String(raw.file_url || '') };
        if (!p || !p.file) return null;
        const isVideo = /\.(mp4|webm)(\?|$)/i.test(p.file);
        return isVideo ? { video: p.file, image: null } : { video: null, image: p.file };
    } catch (e) { return null; }
}


// ---- Settings → API key: the page that explains it, and the box ----
export const KEY_SVG = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2.5 2.5M14 9l2 2"/></svg>';

export function buildApiSection() {
    const wrap = document.createElement('div');
    wrap.className = 's34-set-card s34-set-plain s34-api';
    wrap.innerHTML = `
            <div class="s34-api-hero">
                <div class="s34-api-icon">${KEY_SVG}</div>
                <div><b>Optional.</b> steamy34 works fully without it – nothing is missing if you leave this empty.</div>
            </div>
            <div class="s34-set-cardhead">What it's for</div>
            <p>rule34 offers an API: the same posts as plain data instead of whole web pages. With your key, steamy34 uses it for the work it does in the background:</p>
            <ul class="s34-api-list">
                <li>counting new posts of the artists you follow and your saved searches</li>
                <li>finding the file for hover previews</li>
                <li>pictures for older downloads in your Downloads window</li>
            </ul>
            <p>That's far less for rule34 to send – so Cloudflare checks come less often, and these things get quicker. Anything that doesn't work through the API simply uses the normal pages.</p>
            <div class="s34-set-cardhead">What steamy34 promises</div>
            <ul class="s34-api-promises">
                <li>Your key is only ever sent to rule34's own API (api.rule34.xxx) – nowhere else. steamy34 has no server of its own.</li>
                <li>It stays in this browser: it isn't in backups and isn't in "Copy info for a bug report".</li>
                <li>steamy34 never reads it from your Options page – it's only here if you paste it here yourself.</li>
                <li>"Remove key" deletes it right away, and everything works as before.</li>
            </ul>
            <p class="s34-api-ask">Not sure about it? Ask steamycorner on the <a href="${DISCORD_URL}" target="_blank" rel="noopener noreferrer">Discord</a> – happy to explain.</p>
            <div class="s34-set-cardhead">Your key</div>
            <p>On rule34: <b>My Account → Options → API access</b> (steamy34 folds it away there – click "Unfold"). Copy the whole line – it starts with <code>&amp;api_key=</code> – and paste it here.</p>
            <div class="s34-api-row">
                <input type="password" class="s34-api-input" placeholder="&amp;api_key=…&amp;user_id=…" autocomplete="off" spellcheck="false" aria-label="Your rule34 API key line">
                <button type="button" class="s34-set-btn s34-set-primary" data-api="save">Save key</button>
            </div>
            <div class="s34-api-status" role="status"></div>
            <div class="s34-set-actions">
                <button type="button" class="s34-set-btn" data-api="test">Test the key</button>
                <button type="button" class="s34-set-btn s34-set-danger" data-api="remove">Remove key</button>
            </div>
            <p class="s34-api-terms">rule34's API rules: one key per person, and no ads or paywalls with its content – steamy34 has neither.</p>`;
    const input = wrap.querySelector('.s34-api-input');
    const status = wrap.querySelector('.s34-api-status');
    const say = (text, kind) => { status.textContent = text; status.className = 's34-api-status' + (kind ? ' s34-api-' + kind : ''); };
    const draw = () => {
        const on = hasApiKey();
        wrap.classList.toggle('s34-api-on', on);
        wrap.querySelector('[data-api="test"]').disabled = !on;
        wrap.querySelector('[data-api="remove"]').disabled = !on;
        if (on) say('✓ A key is saved in this browser. In use for new-post counts and hover previews.', 'ok');
        else say('No key – steamy34 uses the normal pages, as always.', '');
    };
    wrap.addEventListener('click', async e => {
        const b = e.target.closest('[data-api]');
        if (!b || b.disabled) return;
        const what = b.dataset.api;
        if (what === 'save') {
            const v = parseApiKeyText(input.value);
            if (!v) { say('That doesn\'t look like the API line – copy the whole line from Options (it has api_key= and user_id= in it).', 'bad'); return; }
            setApiKey(v);
            input.value = ''; // (not left in the box)
            draw();
            say('✓ Saved in this browser. "Test the key" checks it with rule34.', 'ok');
        } else if (what === 'remove') {
            removeApiKey();
            draw();
            say('Key removed. steamy34 uses the normal pages again.', '');
        } else if (what === 'test') {
            b.disabled = true;
            say('Asking rule34…', '');
            try {
                const posts = await apiPosts('', 1);
                say(posts.length ? '✓ It works – rule34 answered.' : '✓ rule34 answered (with nothing – unusual, but the key was accepted).', 'ok');
            } catch (err) {
                say(err.limit ? err.message : 'rule34 didn\'t accept it (' + (err.message || err) + '). Copy the line from Options again – or remove the key.', 'bad');
            }
            b.disabled = !hasApiKey();
        }
    });
    input.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); wrap.querySelector('[data-api="save"]').click(); } });
    draw();
    return wrap;
}

// ---- Batch download: select posts, then download them one by one ----
export let selectMode = false;

export let batchRunning = false;

export let batchStop = false;

let batchStatus = '';

// Setter für Sammel-Aktionen anderer Module (Unfavourite auf der Favoritenseite).
export function setBatchRunning(value) { batchRunning = value; }
export function setBatchStop(value) { batchStop = value; }
export function setBatchStatus(value) { batchStatus = value; }

export const selected = new Set();


export function setSelectMode(on) {
    selectMode = on;
    document.documentElement.classList.toggle('s34-selecting', on);
    const btn = document.querySelector('.s34-q-select');
    if (btn) {
        btn.textContent = on ? '✕ Stop selecting' : '⬇ Batch download';
        btn.classList.toggle('s34-on', on);
    }
    if (!on && !batchRunning) {
        selected.forEach(t => t.classList.remove('s34-selected'));
        selected.clear();
    }
    renderBatchBar();
}


function toggleSelected(thumb, force) {
    const on = force !== undefined ? force : !selected.has(thumb);
    if (on) selected.add(thumb); else selected.delete(thumb);
    thumb.classList.toggle('s34-selected', on);
    renderBatchBar();
}


// (3.19) A thumbnail button on a ticked post = for every ticked post
function groupAction(btn, target) {
    const list = allThumbs().filter(t => selected.has(t)); // page order
    const ids = list.map(t => thumbPostId(t)).filter(Boolean);
    const n = ids.length, posts = n + ' post' + (n === 1 ? '' : 's');
    if (btn.classList.contains('s34-tdl')) { batchDownload(list); return; }
    if (btn.classList.contains('s34-fav-btn')) { groupFavourite(list, btn); return; }
    const pick = btn.classList.contains('s34-tseen') ? btn : target.closest('[data-m]');
    if (!pick) return;
    if (pick === btn || pick.dataset.m === 'viewed') {
        const on = pick === btn ? btn.dataset.seen !== 'true' : !pick.classList.contains('s34-on');
        const before = ids.map(id => [id, isSeen(id, CONFIG.trackDownloads && isDownloaded(id))]);
        ids.forEach(id => setThumbViewed(id, on));
        showDownloadedState(list);
        showToast(on ? `Marked ${posts} as viewed.` : `${posts} no longer marked as viewed.`, 'Undo', () => {
            before.forEach(([id, was]) => setThumbViewed(id, was));
            showDownloadedState(list);
        });
    } else if (pick.dataset.m === 'dl') {
        const on = !pick.classList.contains('s34-on');
        if (on) markDownloadedOnly(ids); else unmarkDownloaded(ids);
        showDownloadedState(list);
        if (typeof updateDownloadsCount === 'function') updateDownloadsCount();
        showToast(on ? `Marked ${posts} as downloaded – nothing was downloaded.` : `${posts} no longer marked as downloaded.`);
    }
}


// ♥ for the selection: favourites the ones that aren't yet (Undo takes them
// out again). All of them already favourites: ♥ twice unfavourites them
// (opts.addOnly, the bar on someone else's favourites: it never takes any out).
async function groupFavourite(list, btn, opts = {}) {
    const ids = list.map(t => thumbPostId(t));
    const add = ids.filter(id => id && !isFav(id));
    if (!add.length && opts.addOnly) {
        showToast(ids.length === 1 ? 'Already in your favourites ♥' : `All ${ids.length} are in your favourites already ♥`);
        return;
    }
    if (!add.length) {
        if (!btn.classList.contains('s34-armed')) {
            btn.classList.add('s34-armed');
            showToast(`All ${ids.length} are favourites – click ♥ again to unfavourite them.`, null, null, 4000);
            setTimeout(() => btn.classList.remove('s34-armed'), 4000);
            return;
        }
        btn.classList.remove('s34-armed');
        batchUnfavourite(list, { keep: true });
        return;
    }
    batchRunning = true;
    batchStop = false;
    const done = [];
    for (let i = 0; i < add.length && !batchStop; i++) {
        batchStatus = `Favouriting ${i + 1} / ${add.length}…`;
        renderBatchBar();
        const heart = (list[ids.indexOf(add[i])] || document).querySelector('.s34-fav-btn');
        setBusy(heart, true);
        const ok = await addFavourite(add[i], { quiet: true, kind: 'batch' });
        setBusy(heart, false);
        if (!ok) break;
        showFavState(add[i], true);
        done.push(add[i]);
    }
    batchRunning = false;
    batchStatus = '';
    renderBatchBar();
    if (!done.length) return;
    const p = n => n + ' post' + (n === 1 ? '' : 's');
    showToast(`Added ${p(done.length)} to your favourites ♥` + (ids.length > add.length ? ` (${ids.length - add.length} already were)` : ''), 'Undo', async () => {
        let back = 0;
        for (const id of done) {
            if (!(await removeFavourite(id, { kind: 'batch' }))) break;
            showFavState(id, false);
            back++;
        }
        showToast(`${p(back)} taken out of your favourites again.`);
    }, 15000);
}

// the selected posts, in page order, ready for a collection
function selectedPosts() {
    return allThumbs().filter(t => selected.has(t)).map(t => {
        const img = t.querySelector('img');
        return { id: thumbPostId(t), thumb: img ? img.getAttribute('src') : '', tags: img ? thumbTags(img).trim() : '' };
    });
}

function collectSelected(anchor, forceMenu) {
    const posts = selectedPosts();
    if (posts.length) openCollectMenu(anchor, posts, { menu: !!forceMenu });
}


export function renderBatchBar() {
    let bar = document.querySelector('.s34-batch');
    if (!selectMode && !batchRunning) {
        if (bar) bar.remove();
        return;
    }
    if (!bar) {
        bar = document.createElement('div');
        bar.className = 's34-batch';
        bar.addEventListener('click', e => {
            const act = e.target.closest('[data-act]');
            if (!act) return;
            const a = act.dataset.act;
            if (a === 'every') {
                allThumbs().filter(t => t.offsetParent !== null).forEach(t => toggleSelected(t, true));
            } else if (a === 'unfav') {
                // two clicks, so a slip can't unfavourite a whole page
                if (!act.classList.contains('s34-armed')) {
                    act.classList.add('s34-armed');
                    act.textContent = `Click again to unfavourite ${selected.size}`;
                    setTimeout(() => { if (act.isConnected) renderBatchBar(); }, 4000);
                    return;
                }
                const list = allThumbs().filter(t => selected.has(t));
                if (list.length) batchUnfavourite(list);
            } else if (a === 'fav') {
                const list = allThumbs().filter(t => selected.has(t));
                if (list.length) groupFavourite(list, act, { addOnly: true });
            } else if (a === 'all') {
                allThumbs().filter(t => t.offsetParent !== null && !t.classList.contains('s34-was-downloaded'))
                    .forEach(t => toggleSelected(t, true));
            } else if (a === 'none') {
                Array.from(selected).forEach(t => toggleSelected(t, false));
            } else if (a === 'go') {
                const list = allThumbs().filter(t => selected.has(t)); // page order
                if (list.length) batchDownload(list);
            } else if (a === 'collect') {
                collectSelected(act, e.shiftKey);   // (3.16.2: follows the collection rules; Shift = always the list)
            } else if (a === 'stop') {
                batchStop = true;
            } else if (a === 'done') {
                setSelectMode(false);
            }
        });
        document.body.appendChild(bar);
    }
    const n = selected.size;
    const favPage = onOwnFavourites();
    const othersFavs = !favPage && onOthersFavourites(); // (3.27.3)
    bar.innerHTML = batchRunning
        ? `<span class="s34-batch-status"></span>
               <button type="button" data-act="stop">Stop</button>`
        : `<span class="s34-batch-status"><b>${n}</b> selected</span>
               ${favPage || othersFavs ? '<button type="button" data-act="every" title="Select every loaded post">Select all</button>' : ''}
               <button type="button" data-act="all" title="Select every loaded post you haven't downloaded yet">Select all new</button>
               <button type="button" data-act="none">Clear</button>
               <button type="button" data-act="collect" ${n ? '' : 'disabled'} title="Save the selected posts in a collection" class="s34-batch-icon">${FOLDER_SVG} Add to collection</button>
               ${favPage ? `<button type="button" data-act="unfav" ${n ? '' : 'disabled'} title="Take the selected posts out of your favourites">♥ Unfavourite</button>` : ''}
               ${othersFavs && CONFIG.favButtons ? `<button type="button" data-act="fav" ${n ? '' : 'disabled'} title="Add the selected posts to your own favourites">♥ Favourite</button>` : ''}
               <button type="button" data-act="go" class="s34-batch-go" ${n ? '' : 'disabled'}>⬇ Download ${n || ''}</button>
               <button type="button" data-act="done" title="Leave select mode">✕</button>`;
    if (batchRunning) bar.querySelector('.s34-batch-status').textContent = batchStatus;
}


export async function downloadThumb(thumb, kind = 'batch') {
    const a = thumb.querySelector('a[href]');
    if (!a) return false;
    const doc = await fetchPostDoc(a.href, kind);
    if (!doc) return false;
    const media = await getPostMedia(a.href, kind);
    const url = media && (media.video || media.image);
    if (!url) return false;
    const g = readPostTags(doc);
    const names = k => (g[k] || []).map(x => x.tag);
    const tags = {
        copyright: names('copyright'),
        character: names('character'),
        artist: names('artist')
    };
    const filename = buildFilename(url, tags, readPostSize(doc), postIdFrom(a.href));
    const ok = await saveUrlAs(url, filename, a.href, { artist: (tags.artist || [])[0], postId: postIdFrom(a.href) });
    const img = thumb.querySelector('img');
    if (ok) rememberDownload(thumbPostId(thumb), { thumb: img ? img.getAttribute('src') : '', tags });
    return ok;
}


// ---- Download panel: one floating card for batch & collection downloads ----
// "12 / 40", a progress bar, Pause / Resume and Cancel. Pause waits for the
// file that's loading right now, then holds. onCancel: also stop the caller.
export function openDownloadPanel(total, title, onCancel) {
    const old = document.querySelector('.s34-dlp');
    if (old) old.remove();
    const el = document.createElement('div');
    el.className = 's34-dlp';
    el.setAttribute('role', 'status');
    el.innerHTML = `
            <div class="s34-dlp-head"><b></b><span class="s34-dlp-count"></span></div>
            <div class="s34-dlp-bar"><i></i></div>
            <div class="s34-dlp-text"></div>
            <div class="s34-dlp-btns">
                <button type="button" data-a="pause">Pause</button>
                <button type="button" data-a="cancel">Cancel</button>
            </div>`;
    el.querySelector('b').textContent = title;
    const st = { paused: false, stopped: false, done: 0, ok: 0, failed: 0 };
    const pauseBtn = el.querySelector('[data-a="pause"]');
    const draw = text => {
        el.querySelector('.s34-dlp-count').textContent = st.done + ' / ' + total;
        el.querySelector('.s34-dlp-bar i').style.width = (total ? Math.round(st.done / total * 100) : 0) + '%';
        if (text != null) el.querySelector('.s34-dlp-text').textContent = text;
        el.classList.toggle('s34-dlp-paused', st.paused);
        pauseBtn.textContent = st.paused ? 'Resume' : 'Pause';
    };
    el.addEventListener('click', e => {
        const a = e.target.closest('[data-a]');
        if (!a) return;
        if (a.dataset.a === 'pause') { st.paused = !st.paused; draw(st.paused ? 'Paused – the current file still finishes.' : 'Going on…'); }
        else if (a.dataset.a === 'cancel') { st.stopped = true; st.paused = false; draw('Cancelling…'); if (onCancel) onCancel(); }
        else if (a.dataset.a === 'close') el.remove();
    });
    document.body.appendChild(el);
    draw('Starting…');
    return {
        get stopped() { return st.stopped; },
        stop() { st.stopped = true; },
        status(text) { draw(text); },
        item(ok) { st.done++; if (ok) st.ok++; else st.failed++; draw(); },
        async waitWhilePaused() { while (st.paused && !st.stopped) await pause(400); },
        finish(stopped) {
            st.paused = false;
            const sum = st.ok + ' saved' + (st.failed ? ', ' + st.failed + ' failed' : '') + (stopped ? ' – stopped.' : '.');
            draw(sum);
            el.querySelector('b').textContent = stopped ? 'Download stopped' : 'Download finished';
            el.querySelector('.s34-dlp-btns').innerHTML = '<button type="button" data-a="close">Close</button>';
            setTimeout(() => { if (el.isConnected) el.remove(); }, 12000);
            return sum;
        }
    };
}


async function batchDownload(list) {
    primeDownloadFolder();   // (3.16.4: the folder question needs the click)
    batchRunning = true;
    batchStop = false;
    let ok = 0, failed = 0;
    const panel = openDownloadPanel(list.length, 'Downloading ' + list.length + ' posts', () => { batchStop = true; renderBatchBar(); });
    for (let i = 0; i < list.length && !batchStop; i++) {
        const thumb = list[i];
        await panel.waitWhilePaused();
        if (batchStop) break;
        batchStatus = `Downloading ${i + 1} / ${list.length}…`;
        panel.status(`Post ${i + 1} of ${list.length}…`);
        renderBatchBar();
        // Cloudflare check open? Wait until it's solved.
        while (cloudflarePaused() && !batchStop) {
            batchStatus = 'Paused – solve the Cloudflare check to continue';
            panel.status(batchStatus);
            renderBatchBar();
            await pause(2000);
        }
        if (batchStop) break;
        let done = await downloadThumb(thumb);
        if (!done && cloudflarePaused()) {   // check came up mid-way: retry once after
            while (cloudflarePaused() && !batchStop) await pause(2000);
            if (!batchStop) done = await downloadThumb(thumb);
        }
        if (done) {
            ok++;
            selected.delete(thumb);
            thumb.classList.remove('s34-selected');
        } else {
            failed++;
        }
        panel.item(done);
        if (i < list.length - 1 && !batchStop) await pause(CONFIG.batchDelay);
    }
    batchRunning = false;
    renderBatchBar();
    panel.finish(batchStop);
    if (failed) showToast(`${failed} download${failed === 1 ? '' : 's'} failed – those posts are still ticked, so you can try again.`, null, null, 10000);
}


// ---- Video options: remembered volume, loop, speed ----
export const VIDEO_KEY = 'steamy34_video';


export function getVideoPrefs() {
    let v = {};
    try { v = GM_getValue(VIDEO_KEY, {}) || {}; } catch (e) {}
    return Object.assign({ volume: 1, muted: false, loop: true, rate: 1 }, v);
}


export function setVideoPrefs(changes) {
    GM_setValue(VIDEO_KEY, Object.assign(getVideoPrefs(), changes));
}


// Muting done by the script (sound blocked) must not be remembered
export function autoMute(video) {
    video.dataset.s34AutoMuted = '1';
    video.muted = true;
    setTimeout(() => { delete video.dataset.s34AutoMuted; }, 300);
}


export function applyVideoPrefs(video) {
    const p = getVideoPrefs();
    video.volume = Math.min(Math.max(p.volume, 0), 1);
    video.muted = !!p.muted;
    video.loop = !!p.loop;
    video.defaultPlaybackRate = p.rate;
    video.playbackRate = p.rate;
    if (video.dataset.s34Prefs) return;
    video.dataset.s34Prefs = '1';
    video.addEventListener('volumechange', () => {
        if (video.dataset.s34AutoMuted) return;
        setVideoPrefs({ volume: video.volume, muted: video.muted });
    });
    // Some players reset the speed when a new source loads
    video.addEventListener('loadedmetadata', () => {
        video.playbackRate = getVideoPrefs().rate;
    });
}


export function makeVideoOptions(getVideo) {
    const box = document.createElement('div');
    box.className = 's34-vopts';
    box.innerHTML = `
            <button type="button" class="s34-vopt-loop"></button>
            <label class="s34-vopt-speed">Speed
                <select>${[0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map(r => `<option value="${r}">${r}×</option>`).join('')}</select>
            </label>`;
    const loopBtn = box.querySelector('.s34-vopt-loop');
    const sel = box.querySelector('select');
    const showLoop = () => {
        const on = getVideoPrefs().loop;
        loopBtn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>' +
            (on ? ' Loop: on' : ' Loop: off');
        loopBtn.classList.toggle('s34-on', on);
    };
    loopBtn.addEventListener('click', () => {
        const on = !getVideoPrefs().loop;
        setVideoPrefs({ loop: on });
        const v = getVideo();
        if (v) v.loop = on;
        showLoop();
    });
    sel.value = String(getVideoPrefs().rate);
    sel.addEventListener('change', () => {
        const r = parseFloat(sel.value);
        setVideoPrefs({ rate: r });
        const v = getVideo();
        if (v) { v.defaultPlaybackRate = r; v.playbackRate = r; }
        sel.blur();
    });
    // (Beta 3.9.3) Frame by frame (also , and . keys) and a loop between two points (A–B)
    const tools = document.createElement('div');
    tools.className = 's34-vopt-tools';
    tools.innerHTML = '<button type="button" data-v="back" title="One frame back (,)">⏮</button><button type="button" data-v="fwd" title="One frame on (.)">⏭</button><button type="button" data-v="ab" title="Loop a part: click at the start, click at the end, click again to stop">A–B</button>';
    const ab = { a: null, b: null };
    const abBtn = tools.querySelector('[data-v="ab"]');
    const showAb = () => {
        abBtn.textContent = ab.a == null ? 'A–B' : ab.b == null ? 'A ' + ab.a.toFixed(1) + 's – B?' : 'A–B ' + ab.a.toFixed(1) + '–' + ab.b.toFixed(1) + 's';
        abBtn.classList.toggle('s34-on', ab.a != null);
    };
    const step = dir => { const v = getVideo(); if (!v) return; v.pause(); v.currentTime = Math.max(0, Math.min((v.duration || 1e9), v.currentTime + dir / 30)); };
    tools.addEventListener('click', e => {
        const b = e.target.closest('[data-v]');
        if (!b) return;
        const v = getVideo();
        if (b.dataset.v === 'back') step(-1);
        else if (b.dataset.v === 'fwd') step(1);
        else if (v) {
            if (ab.a == null) ab.a = v.currentTime;
            else if (ab.b == null) { ab.b = Math.max(ab.a + 0.2, v.currentTime); v.currentTime = ab.a; v.play().catch(() => {}); }
            else { ab.a = ab.b = null; }
            showAb();
        }
    });
    const keepLoop = () => { const v = getVideo(); if (v && ab.a != null && ab.b != null && v.currentTime >= ab.b) v.currentTime = ab.a; };
    const onFrameKey = e => {
        if (!box.isConnected || !getVideo() || e.ctrlKey || e.metaKey || e.altKey) return;
        if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
        if (e.key === ',') { e.preventDefault(); step(-1); }
        else if (e.key === '.') { e.preventDefault(); step(1); }
    };
    document.addEventListener('keydown', onFrameKey, true);
    // (Beta 3.11.1) the popup builds new video tools each time it opens - once
    // these are gone, their timer and key listener go too (before, they ran on)
    let wasShown = false;
    const loopTimer = setInterval(() => {
        if (box.isConnected) { wasShown = true; keepLoop(); return; }
        if (!wasShown) return; // (not on the page yet)
        clearInterval(loopTimer);
        document.removeEventListener('keydown', onFrameKey, true);
    }, 100);
    showAb();
    box.appendChild(tools);
    showLoop();
    return box;
}


export function setupPostVideoOptions() {
    const video = document.querySelector('#gelcomVideoPlayer, #content video');
    if (!video || video.tagName !== 'VIDEO') return;
    applyVideoPrefs(video);
    const slot = getPostSidebarSlot();
    if (slot) slot.appendChild(makeVideoOptions(() => video));
}

// Startcode: läuft beim Import von src/init.js (im Original an dieser Stelle
// im IIFE-Rumpf, in derselben Reihenfolge).
export function mount() {

    // (Beta 3.13) Q (changeable): batch select on / off, on the posts page
    // ((3.27.3) and on favourites pages, yours and other people's)
    document.addEventListener('keydown', e => {
        if (e.code !== CONFIG.selectKey || e.ctrlKey || e.metaKey || e.altKey || e.shiftKey || e.repeat) return;
        const t = e.target;
        if (t && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName))) return;
        if (popupState || document.querySelector('.s34-overlay, .s34-cmenu, .s34-menu-overlay, .s34-fw-overlay')) return;
        if (!document.querySelector('.s34-q-select, .s34-favcoll-bar [data-fa="select"]')) return; // (only where the button is)
        e.preventDefault();
        setSelectMode(!selectMode);
    }, true);


    // In select mode a click on a thumbnail selects it instead of opening it
    // (registered before the popup viewer's click handler)
    document.addEventListener('click', e => {
        if (!selectMode) return;
        const thumb = e.target.closest('.image-list span.thumb');
        if (!thumb) return;
        // (3.19) ♥, 👁 and ⬇ on a thumbnail work in select mode too (before, this
        // click catcher swallowed them). On a ticked post - with more ticked - they
        // act on the whole selection; otherwise just on that post, and a button
        // never ticks or unticks it.
        const collBtn = e.target.closest('.s34-tcoll');
        const btn = !collBtn && e.target.closest('.s34-tbtn, .s34-fav-btn, .s34-tseen-fly');
        if (btn) {
            if (batchRunning) { e.preventDefault(); e.stopImmediatePropagation(); return; }
            if (!(selected.has(thumb) && selected.size > 1)) return; // (the button's own click: this post)
            e.preventDefault();
            e.stopImmediatePropagation();
            groupAction(btn, e.target);
            return;
        }
        e.preventDefault();
        e.stopImmediatePropagation();
        if (batchRunning) return;
        // (Beta 3.16.2) its collection button: save the selection - this post included - instead of unselecting it
        if (collBtn) { toggleSelected(thumb, true); collectSelected(collBtn, e.shiftKey); return; }
        toggleSelected(thumb);
    }, true);
}
