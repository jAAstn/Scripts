// features/collections.js – Sammlungen: Daten, Menü, Fenster, Import aus Text
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 18182–18982, 20088–20170.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG, isPostView, params } from '../core/settings.js';
import { getTagFromRow } from '../core/helpers.js';
import { showToast } from '../ui/toast.js';
import { getPostSidebarSlot } from '../ui/settings-menu.js';
import { markCollectionThumbs, refreshCollThumbButtons, thumbButtonsHidden } from '../ui/thumb-buttons.js';
import { FOLDER_SVG, STATS_SVG, downloadPostById, openStatsWindow, openWindow, postPageUrl, thumbOrPlaceholder } from '../ui/windows.js';
import { openPopup } from '../ui/popup.js';
import { isDownloaded } from './download-tracking.js';
import { primeDownloadFolder } from './download.js';
import { blockedTagSet, blockedTagsOf } from './blocklist.js';
import { cloudflarePaused } from './page-queue.js';
import { pause } from './favourites.js';
import { openDownloadPanel } from './api.js';
import { CLOCK_SVG, LATER_ID, buildCollSyncCard, checkFavouritesElsewhere, collSyncAsked, collectionsAdded, laterOpenCount, stylePopupExtras } from './collections-sync.js';
import { DL_ICON_SVG, openDownloadsWindow, updateDownloadsCount } from './downloads-window.js';
import { openLookAlikes } from './look-alikes.js';
import { buildFindRow, collectionResults, findNothing, newShuffle, noTagsNote, postSearch, shuffledPosts } from './shuffle.js';
import { favIndexTags } from './favourites-index.js';
import { timeAgo } from './blacklist-manager.js';

// ---- Local collections (your own folders, only on this computer) ----
export const COLL_KEY = 'steamy34_collections';


export function getCollections() {
    try {
        const v = GM_getValue(COLL_KEY, []);
        return Array.isArray(v) ? v.filter(c => c && c.id && Array.isArray(c.posts)) : [];
    } catch (e) { return []; }
}


export function saveCollections(list) {
    GM_setValue(COLL_KEY, list);
    updateHubCounts();
    try { refreshCollThumbButtons(); } catch (e) {}
}


// (Beta 3.13) Collections set to "Out once downloaded" (e.g. a "Download later"
// list) let go of posts as soon as they're downloaded - with Undo
export function dropDownloadedFromCollections(ids) {
    const want = new Set(ids.map(String));
    const all = getCollections();
    const gone = [];
    all.forEach(c => {
        if (!c.dropOnDownload) return;
        for (let i = c.posts.length - 1; i >= 0; i--) {
            if (want.has(String(c.posts[i].id))) { gone.push({ col: c.id, name: c.name, index: i, entry: c.posts[i] }); c.posts.splice(i, 1); }
        }
    });
    if (!gone.length) return;
    saveCollections(all);
    const names = Array.from(new Set(gone.map(g => g.name)));
    showToast(`Downloaded – taken out of ${names.length === 1 ? '"' + names[0] + '"' : names.length + ' collections'}.`, 'Undo', () => {
        const again = getCollections();
        gone.slice().reverse().forEach(g => {
            const c = again.find(x => x.id === g.col);
            if (c && !c.posts.some(p => String(p.id) === String(g.entry.id))) c.posts.splice(Math.min(g.index, c.posts.length), 0, g.entry);
        });
        saveCollections(again);
    }, 9000);
}


function createCollection(name) {
    const list = getCollections();
    const c = { id: 'c' + Date.now().toString(36), name: name.trim().slice(0, 60) || 'New collection', created: Date.now(), posts: [] };
    list.push(c);
    saveCollections(list);
    return c;
}


// Small menu: tick collections for one post, or add several posts at once
// (Beta 3.13) The collection button adds straight away when there's only one
// collection (or, if chosen, to the one used last) - opts.menu: always the list
const COLL_LAST_KEY = 'steamy34_coll_last';

function oneClickCollection() {
    const list = getCollections();
    if (CONFIG.collectOneClick === 'off' || !list.length) return null;
    if (list.length === 1) return list[0];
    if (CONFIG.collectOneClick !== 'last') return null;
    let last = '';
    try { last = GM_getValue(COLL_LAST_KEY, ''); } catch (e) {}
    return list.find(c => c.id === last) || null;
}

function rememberLastCollection(id) { try { GM_setValue(COLL_LAST_KEY, id); } catch (e) {} }

function quickCollect(anchor, c, p) {
    const all = getCollections();
    const col = all.find(x => x.id === c.id);
    if (!col) return;
    const has = col.posts.some(x => String(x.id) === String(p.id));
    if (has) {
        const at = col.posts.findIndex(x => String(x.id) === String(p.id));
        const [entry] = col.posts.splice(at, 1);
        saveCollections(all);
        showToast(`Removed from "${col.name}".`, 'Undo', () => {
            const again = getCollections();
            const cc = again.find(x => x.id === c.id);
            if (cc && !cc.posts.some(x => String(x.id) === String(p.id))) { cc.posts.splice(Math.min(at, cc.posts.length), 0, entry); saveCollections(again); }
        });
    } else {
        col.posts.unshift(Object.assign({ id: p.id, thumb: p.thumb || '', time: Date.now() }, p.tags ? { tags: String(p.tags).slice(0, 2000) } : {}));
        saveCollections(all);
        setTimeout(() => collectionsAdded([p.id]), 0);
        showToast(`Saved to "${col.name}".`, 'Other collection…', () => openCollectMenu(anchor, [p], { menu: true }));
    }
    rememberLastCollection(col.id);
    try { stylePopupExtras(); } catch (e) {}
}


// Several posts at once into one collection (only adds - nothing is taken out)
function quickCollectMany(anchor, c, posts) {
    const all = getCollections();
    const col = all.find(x => x.id === c.id);
    if (!col) return;
    const addedIds = [];
    posts.forEach(p => {
        if (p.id && !col.posts.some(x => String(x.id) === String(p.id))) {
            col.posts.unshift(Object.assign({ id: p.id, thumb: p.thumb || '', time: Date.now() }, p.tags ? { tags: String(p.tags).slice(0, 2000) } : {}));
            addedIds.push(p.id);
        }
    });
    saveCollections(all);
    if (addedIds.length) setTimeout(() => collectionsAdded(addedIds), 0);
    rememberLastCollection(col.id);
    const n = addedIds.length;
    showToast(n ? `Saved ${n === 1 ? '1 post' : n + ' posts'} to "${col.name}".` : `Already in "${col.name}".`, 'Other collection…', () => openCollectMenu(anchor, posts, { menu: true }));
    try { stylePopupExtras(); } catch (e) {}
}


export function openCollectMenu(anchor, posts, opts = {}) {
    // (Beta 3.9.6) the same button again closes it
    const open = document.querySelector('.s34-cmenu');
    if (open && open._anchor === anchor) { open.remove(); return; }
    if (!opts.menu && posts.length === 1 && posts[0].id) {
        const target = oneClickCollection();
        if (target) { quickCollect(anchor, target, posts[0]); return; }
    }
    // (Beta 3.16.2) several posts (batch select): the same rules - straight in, no list
    if (!opts.menu && posts.length > 1) {
        const target = oneClickCollection();
        if (target) { quickCollectMany(anchor, target, posts); return; }
    }
    document.querySelectorAll('.s34-cmenu').forEach(m => m.remove());
    const single = posts.length === 1;
    const menu = document.createElement('div');
    menu.className = 's34-cmenu';
    menu._anchor = anchor;

    function render() {
        menu.replaceChildren();
        const head = document.createElement('div');
        head.className = 's34-cmenu-head';
        head.textContent = single ? 'Save to collection' : `Add ${posts.length} posts to…`;
        menu.appendChild(head);
        const list = getCollections();
        if (!list.length) {
            const e = document.createElement('div');
            e.className = 's34-cmenu-empty';
            e.textContent = 'No collections yet – make your first one:';
            menu.appendChild(e);
        }
        list.forEach(c => {
            const has = single && c.posts.some(p => p.id === posts[0].id);
            const b = document.createElement('button');
            b.type = 'button';
            b.className = 's34-cmenu-item' + (has ? ' s34-on' : '');
            b.innerHTML = `<span class="s34-cmenu-check">${has ? '✓' : ''}</span><span class="s34-cmenu-name"></span><span class="s34-cmenu-n">${c.posts.length}</span>`;
            b.querySelector('.s34-cmenu-name').textContent = c.name;
            b.addEventListener('click', () => {
                const all = getCollections();
                const col = all.find(x => x.id === c.id);
                if (!col) return;
                if (single && has) {
                    col.posts = col.posts.filter(p => p.id !== posts[0].id);
                    showToast(`Removed from "${col.name}".`);
                } else {
                    let added = 0;
                    const addedIds = [];
                    posts.forEach(p => {
                        if (p.id && !col.posts.some(x => x.id === p.id)) {
                            col.posts.unshift(Object.assign({ id: p.id, thumb: p.thumb || '', time: Date.now() }, p.tags ? { tags: String(p.tags).slice(0, 2000) } : {}));
                            added++;
                            addedIds.push(p.id);
                        }
                    });
                    setTimeout(() => collectionsAdded(addedIds), 0); // (after saving below)
                    showToast(added ? `Saved ${added === 1 ? '' : added + ' posts '}to "${col.name}".` : `Already in "${col.name}".`);
                }
                saveCollections(all);
                rememberLastCollection(col.id);
                if (single) render(); else menu.remove();
            });
            menu.appendChild(b);
        });
        const add = document.createElement('div');
        add.className = 's34-cmenu-new';
        add.innerHTML = '<input type="text" placeholder="New collection…" maxlength="60"><button type="button">Create</button>';
        const input = add.querySelector('input');
        const create = () => {
            if (!input.value.trim()) { input.focus(); return; }
            const c = createCollection(input.value);
            const all = getCollections();
            const col = all.find(x => x.id === c.id);
            posts.forEach(p => { if (p.id) col.posts.unshift(Object.assign({ id: p.id, thumb: p.thumb || '', time: Date.now() }, p.tags ? { tags: String(p.tags).slice(0, 2000) } : {})); });
            saveCollections(all);
            collectionsAdded(posts.map(p => p.id).filter(Boolean));
            rememberLastCollection(col.id);
            showToast(`Made "${col.name}" and saved ${posts.length === 1 ? 'the post' : posts.length + ' posts'}.`);
            if (single) render(); else menu.remove();
        };
        add.querySelector('button').addEventListener('click', create);
        input.addEventListener('keydown', e => {
            e.stopPropagation(); // typing doesn't trigger hotkeys
            if (e.key === 'Enter') { e.preventDefault(); create(); }
            if (e.key === 'Escape') menu.remove();
        });
        menu.appendChild(add);
    }
    render();
    document.body.appendChild(menu);
    // Next to the button, kept on screen
    const r = anchor.getBoundingClientRect();
    const mw = menu.offsetWidth, mh = menu.offsetHeight;
    let left = Math.min(r.left, window.innerWidth - mw - 8);
    let top = r.bottom + 6;
    if (top + mh > window.innerHeight - 8) top = Math.max(8, r.top - mh - 6);
    menu.style.left = Math.max(8, left) + 'px';
    menu.style.top = top + 'px';
    const off = e => {
        if (!menu.isConnected) { document.removeEventListener('mousedown', off, true); return; }
        if (!menu.contains(e.target) && !anchor.contains(e.target)) {
            menu.remove();
            document.removeEventListener('mousedown', off, true);
        }
    };
    setTimeout(() => document.addEventListener('mousedown', off, true), 0);
}


// (Beta 3.9.1) A tile whose known tags are blacklisted: covered, "Show" uncovers it
export function coverBlockedTile(tile, link, hit, onShow) {
    tile.classList.add('s34-tile-bl');
    const box = link.querySelector('.s34-tile-img') || link;
    const cover = document.createElement('div');
    cover.className = 's34-tile-blcover';
    cover.innerHTML = '<span></span><button type="button">Show</button>';
    cover.querySelector('span').textContent = 'Blacklisted: ' + hit.slice(0, 3).map(t => t.replace(/_/g, ' ')).join(', ');
    cover.querySelector('button').addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); onShow(); });
    box.appendChild(cover);
    // a covered post doesn't open - except its own "Show" button works
    link.addEventListener('click', e => {
        if (!tile.classList.contains('s34-tile-bl') || (e.target.closest && e.target.closest('.s34-tile-blcover button'))) return;
        e.preventDefault(); e.stopImmediatePropagation();
    }, true);
}

export function uncoverTile(tile) {
    tile.classList.remove('s34-tile-bl');
    const c = tile.querySelector('.s34-tile-blcover');
    if (c) c.remove();
}

// The "Show blacklisted (N)" switch in a window's tool bar
export function blacklistToggle(bar, count, on, onChange) {
    if (!count) return null;
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 's34-bl-toggle' + (on ? ' s34-on' : '');
    b.textContent = (on ? 'Hide' : 'Show') + ' blacklisted (' + count + ')';
    b.title = 'Posts with a blacklisted tag – you saved them yourself, so you decide';
    b.addEventListener('click', () => onChange(!on));
    const grow = bar.querySelector('.s34-grow');
    if (grow) grow.after(b); else bar.appendChild(b);
    return b;
}


export function openCollectionsWindow(openId) {
    if (document.querySelector('.s34-coll-overlay')) return;
    const w = openWindow({ cls: 's34-coll-overlay', icon: FOLDER_SVG, title: 'Collections', width: 820 });
    let current = openId || null;
    let downloading = null; // { stop }
    let showBlocked = false;              // (Beta 3.9.1) "Show blacklisted (N)"
    const shownNow = new Set();           // single posts uncovered with "Show"
    let allQuery = '', oneQuery = '';     // ((3.27) the search: in all collections / in the open one)
    let favTags = null;
    const tagsOf = p => p.tags || (favTags = favTags || favIndexTags())[p.id] || '';
    const allCovered = { all: false, shown: new Set() };
    checkFavouritesElsewhere(15 * 60000); // posts un-favourited on another device leave their collections

    function renderList() {
        current = null;
        w.setTitle('Collections');
        const list = getCollections();
        const where = CONFIG.collectionsSync ? 'on all your devices (as favourites)' : 'only on this device';
        w.setSub(list.length ? `${list.length} collection${list.length === 1 ? '' : 's'} · ${where}` : 'Your own folders for posts – ' + where);
        w.body.replaceChildren();
        if (!collSyncAsked()) w.body.appendChild(buildCollSyncCard(renderList));
        // (3.27) search the posts of all collections
        if (list.some(c => c.posts.length)) {
            w.body.appendChild(buildFindRow({ value: allQuery, placeholder: 'Search all collections: tags or a post number', onSearch: v => { allQuery = v; renderList(); } }));
            if (postSearch(allQuery)) {
                const res = collectionResults(w, allQuery, allCovered, tagsOf);
                w.setSub(`${res.n} post${res.n === 1 ? '' : 's'} found in your collections`);
                if (res.noTags) w.body.appendChild(noTagsNote(res.noTags));
                w.body.appendChild(res.box);
                return;
            }
        }
        const grid = document.createElement('div');
        grid.className = 's34-coll-grid';
        list.forEach(c => {
            const card = document.createElement('button');
            card.type = 'button';
            card.className = 's34-coll-card';
            const cover = document.createElement('div');
            cover.className = 's34-coll-cover';
            const blSet = blockedTagSet();
            const clean = c.posts.filter(p => !(p.tags && blockedTagsOf(p.tags, blSet).length));
            // (Beta 3.10) a chosen cover fills the card; otherwise the first four
            const chosen = c.cover && clean.find(p => String(p.id) === String(c.cover) && p.thumb);
            (chosen ? [chosen] : clean.slice(0, 4)).forEach(p => { if (p.thumb) { const i = new Image(); i.src = p.thumb; i.alt = ''; i.loading = 'lazy'; cover.appendChild(i); } });
            if (!cover.childElementCount) { cover.innerHTML = (c.id === LATER_ID ? CLOCK_SVG : FOLDER_SVG) + '<span>Empty</span>'; cover.classList.add('s34-coll-cover-empty'); }
            cover.classList.toggle('s34-coll-cover-n' + Math.min(4, cover.querySelectorAll('img').length), true);
            const name = document.createElement('div');
            name.className = 's34-coll-name';
            name.textContent = c.name;
            const n = document.createElement('div');
            n.className = 's34-coll-n';
            n.textContent = c.posts.length + (c.posts.length === 1 ? ' post' : ' posts');
            if (c.id === LATER_ID && CONFIG.extras !== false) {
                const open = laterOpenCount();
                if (open !== c.posts.length) n.textContent += ' · ' + open + ' open';
            }
            card.append(cover, name, n);
            if (c.note) {
                const note = document.createElement('div');
                note.className = 's34-coll-notep';
                note.textContent = c.note;
                card.appendChild(note);
            }
            card.addEventListener('click', () => { oneQuery = ''; renderOne(c.id); });
            grid.appendChild(card);
        });
        // New collection card
        const add = document.createElement('div');
        add.className = 's34-coll-card s34-coll-new';
        add.innerHTML = '<button type="button" class="s34-coll-newbtn"><span class="s34-coll-plus">+</span>New collection</button>'
            + '<div class="s34-coll-newform" hidden><input type="text" placeholder="Name…" maxlength="60"><button type="button" class="s34-coll-create">Create</button></div>';
        const input = add.querySelector('input');
        add.querySelector('.s34-coll-newbtn').addEventListener('click', () => {
            add.querySelector('.s34-coll-newbtn').hidden = true;
            add.querySelector('.s34-coll-newform').hidden = false;
            input.focus();
        });
        const create = () => {
            if (!input.value.trim()) { input.focus(); return; }
            createCollection(input.value);
            renderList();
        };
        add.querySelector('.s34-coll-create').addEventListener('click', create);
        input.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') create(); if (e.key === 'Escape') w.close(); });
        grid.appendChild(add);
        w.body.appendChild(grid);
        // (3.25) the same picture saved more than once, in all collections
        if (list.reduce((n, c) => n + c.posts.length, 0) > 1) {
            const la = document.createElement('button');
            la.type = 'button';
            la.className = 's34-btn s34-coll-la';
            la.textContent = '⧉ Find look-alikes in all collections';
            la.title = 'The same picture saved more than once (also uploaded under different post numbers) – keep the best-tagged one';
            la.addEventListener('click', () => { const lw = openLookAlikes({ all: true }); if (lw) lw.onChange = () => { if (!current) renderList(); }; });
            w.body.appendChild(la);
        }
        // (3.26) saved posts from another app or site → a new collection
        const imp = document.createElement('button');
        imp.type = 'button';
        imp.className = 's34-btn s34-coll-la s34-coll-import';
        imp.textContent = '⇪ Import saved posts…';
        imp.title = 'A list of saved posts from another app or site (a .json export, or a .txt with one link or post number per line) becomes a new collection. Only rule34.xxx posts – others are skipped';
        imp.addEventListener('click', () => pickImportFile(id => { if (!current) renderList(); }));
        w.body.appendChild(imp);
        if (!list.length) {
            const hint = document.createElement('div');
            hint.className = 's34-win-note';
            hint.textContent = 'Save posts with the Collection button in the popup or on a post page – or tick several with Batch download and use "Add to collection".';
            w.body.appendChild(hint);
        }
    }

    function renderOne(id) {
        const c = getCollections().find(x => x.id === id);
        if (!c) { renderList(); return; }
        current = id;
        w.setTitle(c.name);
        w.setSub(`${c.posts.length} post${c.posts.length === 1 ? '' : 's'} · collection`);
        w.body.replaceChildren();
        let dlLabel = '⬇ Download all';
        const bar = document.createElement('div');
        bar.className = 's34-win-tools';
        bar.classList.add('s34-coll-bar');
        bar.innerHTML = `
                <button type="button" data-a="back" class="s34-coll-back" title="All collections">←</button>
                <select class="s34-coll-sort" title="Order of the posts">
                    <option value="mine">${thumbButtonsHidden() ? 'My order (hold a post, then drag)' : 'My order (drag to arrange)'}</option>
                    <option value="shuffle">Shuffled</option>
                    <option value="new">Newest added first</option>
                    <option value="old">Oldest added first</option>
                    <option value="idhi">Post number, high → low</option>
                    <option value="idlo">Post number, low → high</option>
                </select>
                <label class="s34-coll-dropdl" title="Posts leave this collection as soon as you download them (or mark them as downloaded) – e.g. for a &quot;Download later&quot; list"><input type="checkbox"> Out once downloaded</label>
                <span class="s34-grow"></span>
                <div class="s34-coll-morewrap">
                    <button type="button" data-a="more" class="s34-coll-more" title="Rename, tidy up, delete" aria-haspopup="true">⋯</button>
                    <div class="s34-coll-menu" hidden>
                        <button type="button" data-a="rename">Rename</button>
                        <button type="button" data-a="lookalikes">Find look-alikes</button>
                        <button type="button" data-a="dropdone" hidden></button>
                        <button type="button" data-a="delete" class="s34-coll-danger">Delete collection</button>
                    </div>
                </div>
                <button type="button" data-a="dl" class="s34-win-primary">⬇ Download all</button>`;
        bar.addEventListener('click', async e => {
            const a = e.target.closest('[data-a]');
            if (!a) return;
            const act = a.dataset.a;
            const menu = bar.querySelector('.s34-coll-menu');
            if (act === 'more') { menu.hidden = !menu.hidden; return; }
            if (menu) menu.hidden = true;
            if (act === 'back') { if (downloading) downloading.stop = true; renderList(); }
            else if (act === 'lookalikes') { const lw = openLookAlikes({ collection: id }); if (lw) lw.onChange = () => { if (current === id) renderOne(id); }; }
            else if (act === 'dropdone') {
                const all = getCollections();
                const col = all.find(x => x.id === id);
                const before = col.posts.slice();
                col.posts = col.posts.filter(p => !isDownloaded(p.id));
                const n = before.length - col.posts.length;
                saveCollections(all);
                renderOne(id);
                showToast(`Took ${n} downloaded post${n === 1 ? '' : 's'} out of "${col.name}".`, 'Undo', () => {
                    const again = getCollections();
                    const cc = again.find(x => x.id === id);
                    if (cc) { cc.posts = before; saveCollections(again); if (current === id) renderOne(id); }
                }, 9000);
            }
            else if (act === 'rename') {
                const name = prompt('New name for this collection:', c.name);
                if (name === null || !name.trim()) return;
                const all = getCollections();
                all.find(x => x.id === id).name = name.trim().slice(0, 60);
                saveCollections(all);
                renderOne(id);
            } else if (act === 'delete') {
                if (!confirm(`Delete the collection "${c.name}"? The posts themselves stay on rule34 – only this list is removed.`)) return;
                saveCollections(getCollections().filter(x => x.id !== id));
                renderList();
            } else if (act === 'dl') {
                if (downloading) { downloading.stop = true; return; }
                primeDownloadFolder();
                const find = postSearch(oneQuery); // ((3.27) searching: only what you see)
                const posts = getCollections().find(x => x.id === id).posts.filter(p => !find || find(tagsOf(p), p.id));
                if (!posts.length) return;
                downloading = { stop: false };
                const status = w.body.querySelector('.s34-win-status');
                a.textContent = '■ Stop';
                let ok = 0, failed = 0;
                const job = downloading;
                const panel = openDownloadPanel(posts.length, 'Collection "' + c.name + '"', () => { job.stop = true; });
                for (let i = 0; i < posts.length && !job.stop; i++) {
                    await panel.waitWhilePaused();
                    if (job.stop) break;
                    status.hidden = false;
                    status.textContent = `Downloading ${i + 1} / ${posts.length}…`;
                    panel.status(`Post ${i + 1} of ${posts.length}…`);
                    while (cloudflarePaused() && !job.stop) {
                        status.textContent = 'Paused – solve the Cloudflare check to continue';
                        panel.status(status.textContent);
                        await pause(2000);
                    }
                    if (job.stop) break;
                    const done = await downloadPostById(posts[i].id, posts[i].thumb);
                    if (done) ok++; else failed++;
                    panel.item(done);
                    if (i < posts.length - 1 && !job.stop) await pause(CONFIG.batchDelay);
                }
                const stopped = job.stop;
                const sum = panel.finish(stopped);
                downloading = null;
                if (!w.overlay.isConnected) return;
                a.textContent = dlLabel;
                status.textContent = sum;
            }
        });
        bar.addEventListener('focusout', e => { if (!bar.contains(e.relatedTarget)) { const m = bar.querySelector('.s34-coll-menu'); if (m) m.hidden = true; } });
        // (Beta 3.13) "Out once downloaded" + "Remove the N downloaded"
        const dropCb = bar.querySelector('.s34-coll-dropdl input');
        dropCb.checked = !!c.dropOnDownload;
        dropCb.addEventListener('change', () => {
            const all = getCollections();
            all.find(x => x.id === id).dropOnDownload = dropCb.checked || undefined;
            saveCollections(all);
            showToast(dropCb.checked ? `Posts leave "${c.name}" once they're downloaded.` : `Posts stay in "${c.name}" after downloading.`);
        });
        const doneN = CONFIG.trackDownloads ? c.posts.filter(p => isDownloaded(p.id)).length : 0;
        const dropBtn = bar.querySelector('[data-a="dropdone"]');
        if (doneN) { dropBtn.hidden = false; dropBtn.textContent = `Remove the ${doneN} downloaded`; dropBtn.title = 'Take every post you already downloaded out of this collection'; }
        // (Beta 3.10) order: your own (drag), by date added or by post number
        const sort = c.sort || 'mine';
        const sortSel = bar.querySelector('.s34-coll-sort');
        sortSel.value = sort;
        const setSort = v => {
            if (v === 'shuffle') newShuffle(id);
            const all = getCollections();
            all.find(x => x.id === id).sort = v;
            saveCollections(all);
            renderOne(id);
        };
        sortSel.addEventListener('change', () => setSort(sortSel.value));
        // (3.27) search + shuffle: only what you see - the saved order stays
        const test = postSearch(oneQuery);
        let shown = c.posts.filter(p => !test || test(tagsOf(p), p.id));
        const canDrag = sort === 'mine' && !test && shown.length > 1;
        const findRow = buildFindRow({
            value: oneQuery, placeholder: 'Search this collection: tags or a post number', shuffled: sort === 'shuffle',
            onSearch: v => { oneQuery = v; renderOne(id); },
            onShuffle: () => setSort('shuffle')
        });
        findRow.hidden = c.posts.length < 2 && !test;
        if (test) {
            w.setSub(`${shown.length} of ${c.posts.length} posts match`);
            dlLabel = `⬇ Download these ${shown.length}`;
            const dlBtn = bar.querySelector('[data-a="dl"]');
            if (!downloading) dlBtn.textContent = dlLabel;
            dlBtn.disabled = !shown.length;
        }
        if (sort === 'shuffle') shown = shuffledPosts(shown, id);
        if (sort === 'new') shown.sort((a, b) => (b.time || 0) - (a.time || 0));
        else if (sort === 'old') shown.sort((a, b) => (a.time || 0) - (b.time || 0));
        else if (sort === 'idhi') shown.sort((a, b) => b.id - a.id);
        else if (sort === 'idlo') shown.sort((a, b) => a.id - b.id);
        // a note for the collection (saved as you type)
        const note = document.createElement('textarea');
        note.className = 's34-coll-note';
        note.rows = 1;
        note.maxLength = 500;
        note.placeholder = '✎ Add a note…';
        note.value = c.note || '';
        let noteTimer = null;
        const fitNote = () => { note.style.height = 'auto'; note.style.height = Math.min(140, note.scrollHeight + 2) + 'px'; };
        note.addEventListener('input', () => {
            fitNote();
            clearTimeout(noteTimer);
            noteTimer = setTimeout(() => {
                const all = getCollections();
                const col = all.find(x => x.id === id);
                if (!col) return;
                col.note = note.value.trim().slice(0, 500);
                if (!col.note) delete col.note;
                saveCollections(all);
            }, 400);
        });
        note.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Escape') note.blur(); });
        setTimeout(fitNote, 0);
        const status = document.createElement('div');
        status.className = 's34-win-status';
        status.hidden = true;
        const tiles = document.createElement('div');
        tiles.className = 's34-tiles' + (canDrag ? ' s34-tiles-drag' : '');
        if (!c.posts.length) {
            const e = document.createElement('div');
            e.className = 's34-win-empty';
            e.textContent = 'Empty – save posts here with the Collection button.';
            tiles.appendChild(e);
        } else if (!shown.length) tiles.appendChild(findNothing(oneQuery));
        // A post opens in the popup viewer on top, ← / → go through this
        // collection (Beta 3.6 - before, the post page in a new tab; Ctrl /
        // middle click still does that). The popup gets a small stand-in
        // thumbnail per post; picture or video is learned from the post page
        // the first time and kept with the post.
        const proxies = shown.map(p => {
            const s = document.createElement('span');
            s.className = 'thumb';
            s.innerHTML = '<a></a>';
            s.firstChild.href = postPageUrl(p.id);
            const im = new Image();
            im.alt = '';
            if (p.thumb) im.src = p.thumb;
            if (typeof p.video === 'boolean') { if (p.video) im.className = 'webm-thumb'; }
            else s.dataset.s34TypeUnknown = '1';
            s.firstChild.appendChild(im);
            s._s34OnType = isVideo => {
                const all = getCollections();
                const col = all.find(x => x.id === id);
                const item = col && col.posts.find(x => x.id === p.id);
                if (item && item.video !== isVideo) { item.video = isVideo; saveCollections(all); }
            };
            return s;
        });
        const list = { thumbs: () => proxies, state: () => 'done', more: () => {} };
        const blSet = blockedTagSet();
        const hitOf = p => (p.tags ? blockedTagsOf(p.tags, blSet) : []);
        const blCount = c.posts.filter(p => hitOf(p).length).length;
        blacklistToggle(bar, blCount, showBlocked, v => { showBlocked = v; renderOne(id); });
        let dragFrom = null;
        // move a post (in "My order") to a place in front of index "to"
        const movePost = (from, to) => {
            if (from < to) to--;
            if (to === from) { renderOne(id); return; }
            const all = getCollections();
            const col = all.find(x => x.id === id);
            const [moved] = col.posts.splice(from, 1);
            col.posts.splice(to, 0, moved);
            saveCollections(all);
            renderOne(id);
        };
        // (Beta 3.10.1) phones: hold a post for a moment, then drag it with the finger
        if (canDrag) {
            let hold = null, drag = null, start = null;
            const tileList = () => Array.from(tiles.querySelectorAll('.s34-tile'));
            const clearMarks = () => tiles.querySelectorAll('.s34-drop-before, .s34-drop-after').forEach(x => x.classList.remove('s34-drop-before', 's34-drop-after'));
            tiles.addEventListener('touchstart', e => {
                const tile = e.target.closest('.s34-tile');
                if (!tile || e.touches.length !== 1 || e.target.closest('.s34-tile-acts, .s34-tile-blcover')) return;
                start = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                clearTimeout(hold);
                hold = setTimeout(() => {
                    hold = null;
                    drag = { from: tileList().indexOf(tile), tile, over: null, after: false };
                    tile.classList.add('s34-dragging');
                    try { navigator.vibrate && navigator.vibrate(12); } catch (err) {}
                }, 380);
            }, { passive: true });
            tiles.addEventListener('touchmove', e => {
                const t = e.touches[0];
                if (!drag) {
                    if (hold && start && Math.abs(t.clientX - start.x) + Math.abs(t.clientY - start.y) > 10) { clearTimeout(hold); hold = null; }
                    return;
                }
                e.preventDefault(); // (the finger moves the post, not the page)
                const el = document.elementFromPoint(t.clientX, t.clientY);
                const over = el && el.closest && el.closest('.s34-tile');
                clearMarks();
                drag.over = over && over !== drag.tile && tiles.contains(over) ? over : null;
                if (drag.over) {
                    const r = drag.over.getBoundingClientRect();
                    drag.after = t.clientX > r.left + r.width / 2;
                    drag.over.classList.add(drag.after ? 's34-drop-after' : 's34-drop-before');
                }
                // near the top / bottom edge: the list scrolls along
                const sc = w.body;
                const br = sc.getBoundingClientRect();
                if (t.clientY < br.top + 60) sc.scrollTop -= 14;
                else if (t.clientY > br.bottom - 60) sc.scrollTop += 14;
            }, { passive: false });
            const end = e => {
                clearTimeout(hold); hold = null;
                if (!drag) return;
                const d = drag; drag = null;
                d.tile.classList.remove('s34-dragging');
                clearMarks();
                if (e.cancelable) e.preventDefault(); // (no tap on the post afterwards)
                tiles._s34NoClick = Date.now();
                if (e.type === 'touchend' && d.over) movePost(d.from, tileList().indexOf(d.over) + (d.after ? 1 : 0));
            };
            tiles.addEventListener('touchend', end);
            tiles.addEventListener('touchcancel', end);
            tiles.addEventListener('click', e => { if (Date.now() - (tiles._s34NoClick || 0) < 600) { e.preventDefault(); e.stopPropagation(); } }, true);
            tiles.addEventListener('contextmenu', e => { if (e.target.closest('.s34-tile')) e.preventDefault(); });
        }
        shown.forEach((p, n) => {
            const tile = document.createElement('div');
            tile.className = 's34-tile' + (String(c.cover) === String(p.id) ? ' s34-tile-iscover' : '');
            // (Beta 3.10) drag to arrange (in "My order")
            if (canDrag) {
                tile.draggable = true;
                tile.addEventListener('dragstart', e => { dragFrom = n; tile.classList.add('s34-dragging'); try { e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', String(p.id)); } catch (err) {} });
                tile.addEventListener('dragend', () => { tile.classList.remove('s34-dragging'); tiles.querySelectorAll('.s34-drop-before, .s34-drop-after').forEach(x => x.classList.remove('s34-drop-before', 's34-drop-after')); });
                tile.addEventListener('dragover', e => {
                    if (dragFrom === null) return;
                    e.preventDefault();
                    const r = tile.getBoundingClientRect();
                    const after = e.clientX > r.left + r.width / 2;
                    tiles.querySelectorAll('.s34-drop-before, .s34-drop-after').forEach(x => { if (x !== tile) x.classList.remove('s34-drop-before', 's34-drop-after'); });
                    tile.classList.toggle('s34-drop-after', after);
                    tile.classList.toggle('s34-drop-before', !after);
                });
                tile.addEventListener('drop', e => {
                    if (dragFrom === null) return;
                    e.preventDefault();
                    const after = tile.classList.contains('s34-drop-after');
                    const from = dragFrom;
                    dragFrom = null;
                    movePost(from, n + (after ? 1 : 0));
                });
            }
            const link = document.createElement('a');
            link.href = postPageUrl(p.id);
            link.target = '_blank';
            link.rel = 'noopener';
            link.title = 'Open the post (Ctrl + click: the post page in a new tab)';
            link.addEventListener('click', e => {
                if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                w.overlay.classList.add('s34-under-popup'); // steps aside until the popup closes
                openPopup(proxies[n], list);
            });
            link.appendChild(thumbOrPlaceholder(p.thumb, p.id));
            link.draggable = false;
            link.querySelectorAll('img').forEach(i => { i.draggable = false; });
            const cap = document.createElement('div');
            cap.className = 's34-tile-cap';
            cap.innerHTML = '<div class="s34-tile-title"></div><div class="s34-tile-sub"></div>';
            cap.firstChild.textContent = '#' + p.id;
            cap.lastChild.textContent = 'added ' + timeAgo(p.time);
            const acts = document.createElement('div');
            acts.className = 's34-tile-acts';
            const rm = document.createElement('button');
            rm.type = 'button';
            rm.textContent = '×';
            rm.title = 'Remove from this collection';
            rm.addEventListener('click', () => {
                const all = getCollections();
                const col = all.find(x => x.id === id);
                col.posts = col.posts.filter(x => x.id !== p.id);
                saveCollections(all);
                renderOne(id);
            });
            // (Beta 3.10) this post as the collection's cover
            const cv = document.createElement('button');
            cv.type = 'button';
            cv.className = 's34-tile-cover' + (String(c.cover) === String(p.id) ? ' s34-on' : '');
            cv.textContent = '★';
            cv.title = String(c.cover) === String(p.id) ? 'The cover – click to go back to the first four posts' : 'Use as the collection\'s cover';
            cv.addEventListener('click', () => {
                const all = getCollections();
                const col = all.find(x => x.id === id);
                if (String(col.cover) === String(p.id)) delete col.cover; else col.cover = p.id;
                saveCollections(all);
                renderOne(id);
            });
            acts.append(cv, rm);
            tile.append(link, cap, acts);
            const hit = hitOf(p);
            if (hit.length && !showBlocked && !shownNow.has(p.id)) coverBlockedTile(tile, link, hit, () => { shownNow.add(p.id); uncoverTile(tile); });
            tiles.appendChild(tile);
        });
        w.body.append(bar, findRow, note, status);
        const noTags = test ? c.posts.filter(p => !tagsOf(p)).length : 0;
        if (noTags) w.body.appendChild(noTagsNote(noTags));
        w.body.appendChild(tiles);
    }

    w.onClose = () => { if (downloading) downloading.stop = true; };
    if (current) renderOne(current); else renderList();
}


// ---- Sidebar: Collections · Stats ----
export function updateHubCounts() {
    const hub = document.querySelector('.s34-hub');
    if (!hub) return;
    const n = getCollections().length;
    hub.querySelector('[data-hub="coll"] small').textContent = n ? n + (n === 1 ? ' folder' : ' folders') : 'none yet';
    updateDownloadsCount();
}


export function addHub() {
    if (document.querySelector('.s34-hub')) return;
    const anchor = document.querySelector('.s34-blbtn') || document.querySelector('.s34-gear.s34-inline');
    if (!anchor) return;
    const hub = document.createElement('div');
    hub.className = 's34-hub';
    hub.innerHTML = `
            <button type="button" data-hub="coll" title="Your own collections of posts">${FOLDER_SVG}<b>Collections</b><small></small></button>
            <button type="button" data-hub="stats" title="Your stats">${STATS_SVG}<b>Stats</b><small>overview</small></button>
            <button type="button" data-hub="dl" title="Every post you downloaded">${DL_ICON_SVG}<b>Downloads</b><small></small></button>`;
    hub.addEventListener('click', e => {
        const b = e.target.closest('[data-hub]');
        if (!b) return;
        if (b.dataset.hub === 'coll') openCollectionsWindow();
        else if (b.dataset.hub === 'dl') openDownloadsWindow();
        else openStatsWindow();
    });
    anchor.before(hub);
    updateHubCounts();
}


// ---- Sidebar order (Beta 3.3): calmer, four groups ----
//   Search card (Recent · Tags · 🔔)  →  Following  →  View  →
//   [Collections | Stats] [Blacklist | Settings]  →  tips · version
// The pieces are built elsewhere (each placed next to the Settings
// button); this only moves the last four into one 2×2 block and puts
// Following above View. Runs after everything is built.
export function arrangeSidebarTools() {
    const gear = document.querySelector('.s34-gear.s34-inline');
    if (!gear || document.querySelector('.s34-dock')) return;
    const dock = document.createElement('div');
    dock.className = 's34-dock';
    gear.before(dock);
    const hub = document.querySelector('.s34-hub');
    const bl = document.querySelector('.s34-blbtn');
    if (hub) dock.appendChild(hub);   // its two buttons become two tiles
    if (bl) dock.appendChild(bl);
    // (Beta 3.8) Settings is in the top menu - its tile here only on phones
    if (!gear.classList.contains('s34-gear-in-nav')) dock.appendChild(gear);
    const follow = document.querySelector('.s34-follow-box');
    const view = document.querySelector('.s34-quick');
    if (follow && view && follow.parentElement === view.parentElement) view.before(follow);
    const saved = document.querySelector('.s34-saved-box'); // saved searches right under Following
    if (saved && follow) follow.after(saved);
}


// Single post page: "📁 Collection" button under Download
export function addPostCollectButton() {
    if (!isPostView || document.querySelector('.s34-post-collect')) return;
    const slot = getPostSidebarSlot();
    const id = params.get('id');
    if (!slot || !id) return;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 's34-post-collect';
    btn.innerHTML = FOLDER_SVG + '<span>Save to collection</span>';
    const postOf = () => {
        const img = document.querySelector('#image');
        const tags = Array.from(document.querySelectorAll('#tag-sidebar li[class*="tag-type-"]')).map(getTagFromRow).filter(Boolean).join(' ');
        return [{ id, thumb: img ? img.src : '', tags }];
    };
    btn.addEventListener('click', e => openCollectMenu(btn, postOf(), { menu: e.shiftKey }));
    btn.addEventListener('contextmenu', e => { e.preventDefault(); openCollectMenu(btn, postOf(), { menu: true }); });
    const dl = slot.querySelector('.s34-dl-btn');
    if (dl) dl.after(btn); else slot.prepend(btn);
}

// ---- (3.26, a Discord wish) Import saved posts into a collection ----
// A list of saved posts from another app or site - a JSON export (with
// each post's site, number, tags, score, thumbnail and save date) or plain
// text with one link or post number per line - becomes a new collection.
// Only rule34.xxx posts: other sites' numbers aren't rule34 posts, they're
// skipped and counted. The file is read here, nothing is sent anywhere;
// posts aren't favourited (even with "Collections on all your devices").

// text → { posts: [{ id, thumb, tags, time }], other, bad }
function parseImportText(text) {
    const out = new Map();
    let other = 0, bad = 0;
    const isR34 = s => /(^|\.)rule34\.xxx$/i.test(String(s || '').replace(/^https?:\/\//, '').split('/')[0]);
    let data = null;
    try { data = JSON.parse(text); } catch (e) { data = null; }
    const list = data && (Array.isArray(data) ? data : Array.isArray(data.posts) ? data.posts : null);
    if (list) {
        list.forEach(p => {
            if (!p || typeof p !== 'object') { bad++; return; }
            const url = p.original_post_url || p.post_url || p.url || '';
            const domain = p.original_domain || p.domain || (url ? url : 'rule34.xxx');
            if (!isR34(domain)) { other++; return; }
            const id = String(parseInt(p.original_id || p.id || (String(url).match(/[?&]id=(\d+)/) || [])[1], 10) || '');
            if (!id || id === 'NaN') { bad++; return; }
            const f = p.files || {};
            const thumb = (f.preview && f.preview.url) || p.preview_url || p.thumb || '';
            let tags = '';
            if (p.tags && typeof p.tags === 'object' && !Array.isArray(p.tags)) tags = [].concat(...Object.values(p.tags).filter(Array.isArray)).join(' ');
            else if (Array.isArray(p.tags)) tags = p.tags.join(' ');
            else if (typeof p.tags === 'string') tags = p.tags;
            if (p.score != null && !/\bscore:/.test(tags)) tags = (tags + ' score:' + p.score).trim();
            const t = Date.parse(String(p.saved_at || p.created_at || '').replace(' ', 'T')) || 0;
            if (!out.has(id)) out.set(id, { id, thumb: /^https:\/\/[^/]*rule34\.xxx\//i.test(thumb) ? thumb : '', tags: tags.slice(0, 1500), time: t });
        });
    } else {
        String(text || '').split(/[\r\n]+/).map(l => l.trim()).filter(Boolean).forEach(l => {
            const m = l.match(/^https?:\/\/([^/\s]+)\/\S*?[?&]id=(\d+)/i);
            if (m) { if (isR34(m[1])) { if (!out.has(m[2])) out.set(m[2], { id: m[2], thumb: '', tags: '', time: 0 }); } else other++; return; }
            if (/^\d{1,9}$/.test(l)) { if (!out.has(l)) out.set(l, { id: l, thumb: '', tags: '', time: 0 }); return; }
            bad++;
        });
    }
    return { posts: Array.from(out.values()), other, bad };
}


// Writes the new collection. Resolves its id (null = nothing to import).
function importIntoNewCollection(name, found) {
    if (!found.posts.length) return null;
    const c = createCollection(name);
    const all = getCollections();
    const col = all.find(x => x.id === c.id);
    const now = Date.now();
    // (newest saved first in the collection, like posts you add by hand)
    col.posts = found.posts.map((p, i) => Object.assign({ id: p.id, thumb: p.thumb || '', time: p.time || now - i }, p.tags ? { tags: p.tags } : {}))
        .sort((a, b) => b.time - a.time);
    saveCollections(all);
    try { markCollectionThumbs(); } catch (e) {}
    return c.id;
}


function pickImportFile(done) {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,.txt,.csv,application/json,text/plain';
    input.style.display = 'none';
    input.addEventListener('change', () => {
        const f = input.files && input.files[0];
        input.remove();
        if (!f) return;
        if (f.size > 60 * 1024 * 1024) { showToast('That file is too big to import (over 60 MB).'); return; }
        const r = new FileReader();
        r.onload = () => {
            const found = parseImportText(String(r.result || ''));
            if (!found.posts.length) {
                showToast('No rule34.xxx posts found in that file' + (found.other ? ` (${found.other} from other sites).` : '.'));
                return;
            }
            const base = f.name.replace(/\.[a-z0-9]+$/i, '').replace(/[-_]+/g, ' ').trim().slice(0, 40) || 'Imported';
            const id = importIntoNewCollection('Imported – ' + base, found);
            const skipped = [found.other ? `${found.other} from other sites skipped` : '', found.bad ? `${found.bad} line${found.bad === 1 ? '' : 's'} not understood` : ''].filter(Boolean).join(', ');
            showToast(`Imported ${found.posts.length} post${found.posts.length === 1 ? '' : 's'} into a new collection` + (skipped ? ` (${skipped}).` : '.'), 'Undo', () => {
                saveCollections(getCollections().filter(c => c.id !== id));
                if (done) done(null);
            }, 12000);
            if (done) done(id);
        };
        r.onerror = () => showToast('Couldn\'t read that file.');
        r.readAsText(f);
    });
    document.body.appendChild(input);
    input.click();
}
