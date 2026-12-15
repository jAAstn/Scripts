// features/backup.js – Backup exportieren / importieren
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 15907–16126.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { SETTINGS_KEY } from '../core/settings.js';
import { showToast } from '../ui/toast.js';
import { DLHIST_KEY, DLHIST_LIMIT, THEATER_KEY, getDlHistory } from '../ui/windows.js';
import { saveBlob } from './download-filename.js';
import { DOWNLOADED_KEY, UNSEEN_KEY, VIEWED_KEY, getUnseen, loadDownloaded, loadViewed } from './download-tracking.js';
import { NOTES_KEY, NOTE_MAX, getAllNotes, notePoint } from './notes.js';
import { BL_TIMES_KEY, getBlTimes, getSoftTags, readBlocklist, setSoftTag, writeBlocklist } from './blocklist.js';
import { FAVTAGS_KEY, HISTORY_KEY, HISTORY_MAX, addToHistory, getPins, getStoredList, setPins } from './search-box.js';
import { TAGTYPE_KEY, tagTypes } from './thumb-tags.js';
import { getFollowing, isFollowed, saveFollowing } from './following.js';
import { FAVS_KEY, getFavs } from './favourites.js';
import { getSavedSearches, isSavedSearch, normQuery, saveSavedSearches } from './saved-searches.js';
import { VIDEO_KEY, getVideoPrefs } from './api.js';
import { syncPartsText } from './sync-code.js';
import { VOTES_KEY } from './popup-info.js';
import { AUTO_KEY } from './auto-next.js';
import { LATER_DONE_KEY } from './collections-sync.js';
import { DLTHUMBS_KEY, getDlThumbs } from './downloads-window.js';
import { COLL_KEY, getCollections } from './collections.js';
import { markBackupSaved } from './backup-state.js';

// ---- Backup: everything steamy34 remembers, in one file ----
export function collectBackupData() {
    return {
        app: 'Steamy34',
        exported: new Date().toISOString(),
        settings: GM_getValue(SETTINGS_KEY, {}),
        history: getStoredList(HISTORY_KEY),
        favTags: getStoredList(FAVTAGS_KEY),
        pinnedFilters: getPins(),
        collections: getCollections(),
        downloadHistory: getDlHistory(),
        downloaded: loadDownloaded(),
        viewed: loadViewed(),
        favs: getFavs(),
        votes: GM_getValue(VOTES_KEY, {}) || {},
        video: getVideoPrefs(),
        autoNext: GM_getValue(AUTO_KEY, {}) || {},
        theater: GM_getValue(THEATER_KEY, false) === true,
        blacklist: readBlocklist(),
        blacklistDates: getBlTimes(),
        blurTags: Array.from(getSoftTags()), // (Beta 3.11.1: "blur instead of hide")
        tagTypes: Object.fromEntries(tagTypes),
        following: getFollowing(),
        savedSearches: getSavedSearches(),
        downloadPictures: getDlThumbs(), // (Beta 3.9: the Downloads window's pictures)
        notViewed: getUnseen(),          // (downloaded posts you switched to "not viewed")
        privateNotes: getAllNotes(),     // (3.18) your notes on posts
        laterDone: GM_getValue(LATER_DONE_KEY, {}) || {} // (extras) Watch later progress
    };
}

export function exportBackup() {
    const data = collectBackupData();
    const blob = new Blob([JSON.stringify(data)], { type: 'application/json' });
    saveBlob(blob, 'steamy34_backup_' + new Date().toISOString().slice(0, 10) + '.json');
    markBackupSaved();
    showToast('Backup saved to your downloads.');
}

// Extras: the backup reminder's "Back up now" button (features/extras.js)
window.addEventListener('s34-backup-now', () => exportBackup());


// Reload the page and show a message once it's back (instead of a
// blocking alert box right before the reload)
const FLASH_KEY = 's34_flash';

export function reloadWithMessage(text) {
    try { sessionStorage.setItem(FLASH_KEY, text); } catch (e) {}
    location.reload();
}

export function showFlashMessage() {
    let text = null;
    try { text = sessionStorage.getItem(FLASH_KEY); sessionStorage.removeItem(FLASH_KEY); } catch (e) {}
    if (text) showToast(text, null, null, 8000);
}


// The import question: combine (this device keeps its settings) or also take over the settings
export function askImportMode(d, what = 'backup') {
    return new Promise(resolve => {
        const when = d.exported ? new Date(d.exported).toLocaleDateString() : 'an unknown date';
        const overlay = document.createElement('div');
        overlay.className = 's34-overlay s34-confirm-overlay';
        overlay.innerHTML = `
                <div class="s34-confirm" role="dialog" aria-modal="true">
                    <div class="s34-confirm-icon">⇄</div>
                    <div class="s34-confirm-title">Combine this ${what}?</div>
                    <div class="s34-confirm-text">From ${when}. Everything in it – ${what === 'backup' ? 'searches, follows, saved searches, collections, viewed / downloaded marks, favourites and the blacklist' : syncPartsText(d)} – is <b>added</b> to what's here. Nothing here is removed, so you can go back and forth between two devices.</div>
                    ${d.settings ? `<label class="s34-confirm-check"><input type="checkbox"> Also use the ${what}'s settings (look, keys, switches) – otherwise this device keeps its own</label>` : ''}
                    <div class="s34-confirm-foot">
                        <button type="button" class="s34-btn" data-act="no">Cancel</button>
                        <button type="button" class="s34-btn s34-primary" data-act="yes">Combine</button>
                    </div>
                </div>`;
        const check = overlay.querySelector('input[type="checkbox"]');
        const done = v => { document.removeEventListener('keydown', onKey, true); overlay.remove(); resolve(v); };
        const onKey = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); done(null); } };
        overlay.addEventListener('click', e => {
            const act = e.target.closest('[data-act]');
            if (act) done(act.dataset.act === 'yes' ? (check && check.checked ? 'settings' : 'combine') : null);
            else if (e.target === overlay) done(null);
        });
        document.addEventListener('keydown', onKey, true);
        document.body.appendChild(overlay);
        overlay.querySelector('[data-act="yes"]').focus();
    });
}


export function importBackup() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json,application/json';
    input.addEventListener('change', async () => {
        const file = input.files && input.files[0];
        if (!file) return;
        let d;
        try { d = JSON.parse(await file.text()); } catch (e) { d = null; }
        if (!d || d.app !== 'Steamy34') {
            showToast('That file isn\'t a steamy34 backup – pick the "steamy34_backup_….json" file.', null, null, 9000);
            return;
        }
        // (Beta 3.9) Importing combines: the file is added to what's here, so two
        // devices can be kept in step by going back and forth. Settings stay
        // this device's own - unless you choose to take them over too.
        const choice = await askImportMode(d);
        if (!choice) return;

        mergeBackupData(d, choice);
    });
    input.click();
}



// Adds a backup (a file or a sync code) to what's here - nothing is removed.
// choice: 'combine' or 'settings' (also take over its settings). Reloads the page.
export function mergeBackupData(d, choice, what = 'Backup') {
    const obj = x => (x && typeof x === 'object' && !Array.isArray(x)) ? x : {};
    const arr = x => Array.isArray(x) ? x : [];

    const takeSettings = choice === 'settings';
    if (d.settings && takeSettings) GM_setValue(SETTINGS_KEY, obj(d.settings));
    try {
        const pics = getDlThumbs();
        Object.entries(obj(d.downloadPictures)).forEach(([id, src]) => { if (!pics[id] && typeof src === 'string') pics[id] = src; });
        GM_setValue(DLTHUMBS_KEY, pics);
        GM_setValue(UNSEEN_KEY, Object.assign({}, obj(d.notViewed), getUnseen()));
        GM_setValue(LATER_DONE_KEY, Object.assign({}, obj(d.laterDone), GM_getValue(LATER_DONE_KEY, {}) || {}));
    } catch (e) {}
    // (3.18) private notes: the file's notes are added, the same note isn't doubled
    try {
        const notes = getAllNotes();
        Object.entries(obj(d.privateNotes)).forEach(([id, list]) => {
            const mine = Array.isArray(notes[id]) ? notes[id] : [];
            arr(list).forEach(n => {
                if (!n || typeof n.text !== 'string' || !n.text.trim()) return;
                const same = mine.some(m => m.text === n.text && Math.abs(notePoint(m).x - notePoint(n).x) < 0.01 && Math.abs(notePoint(m).y - notePoint(n).y) < 0.01);
                if (!same) { const pt = notePoint(n); mine.push({ x: pt.x, y: pt.y, text: n.text.slice(0, NOTE_MAX), at: +n.at || Date.now() }); }
            });
            if (mine.length) notes[id] = mine;
        });
        GM_setValue(NOTES_KEY, notes);
    } catch (e) {}

    const hist = getStoredList(HISTORY_KEY);
    arr(d.history).forEach(q => { if (typeof q === 'string' && !hist.includes(q)) hist.push(q); });
    GM_setValue(HISTORY_KEY, hist.slice(0, HISTORY_MAX));

    const favTags = getStoredList(FAVTAGS_KEY);
    const favLower = new Set(favTags.map(t => String(t).toLowerCase()));
    arr(d.favTags).forEach(t => {
        if (typeof t === 'string' && t && !favLower.has(t.toLowerCase())) { favTags.push(t); favLower.add(t.toLowerCase()); }
    });
    GM_setValue(FAVTAGS_KEY, favTags);
    if (d.pinnedFilters) setPins(obj(d.pinnedFilters));

    // Collections: add the ones you don't have; same name -> posts merged
    // (their note, cover and order come along - this device's win if it has one)
    const colls = getCollections();
    const extras = c => { const x = {}; if (typeof c.note === 'string' && c.note) x.note = c.note.slice(0, 500); if (c.cover) x.cover = c.cover; if (typeof c.sort === 'string') x.sort = c.sort; return x; };
    arr(d.collections).forEach(c => {
        if (!c || !c.name || !Array.isArray(c.posts)) return;
        const same = colls.find(x => x.name === c.name);
        if (same) {
            c.posts.forEach(p => { if (p && p.id && !same.posts.some(q => q.id === p.id)) same.posts.push(p); });
            Object.entries(extras(c)).forEach(([k, v]) => { if (same[k] == null || same[k] === '') same[k] = v; });
        } else colls.push(Object.assign({ id: c.id || 'c' + Date.now().toString(36) + colls.length, name: c.name, created: c.created || Date.now(), posts: c.posts.filter(p => p && p.id) }, extras(c)));
    });
    GM_setValue(COLL_KEY, colls);

    const dlHist = getDlHistory();
    const have = new Set(dlHist.map(h => h.id));
    arr(d.downloadHistory).forEach(h => { if (h && h.id && !have.has(h.id)) dlHist.push(h); });
    dlHist.sort((a, b) => (b.time || 0) - (a.time || 0));
    GM_setValue(DLHIST_KEY, dlHist.slice(0, DLHIST_LIMIT));

    GM_setValue(DOWNLOADED_KEY, Object.assign({}, obj(d.downloaded), loadDownloaded()));
    GM_setValue(VIEWED_KEY, Object.assign({}, obj(d.viewed), loadViewed()));
    GM_setValue(FAVS_KEY, Object.assign({}, obj(d.favs), getFavs()));
    GM_setValue(VOTES_KEY, Object.assign({}, obj(d.votes), GM_getValue(VOTES_KEY, {}) || {}));
    // (Beta 3.11.1) video options, the Auto next timer and theater mode are
    // settings too: only taken over when you ticked that box
    if (takeSettings) {
        if (d.video) GM_setValue(VIDEO_KEY, obj(d.video));
        if (d.autoNext) GM_setValue(AUTO_KEY, obj(d.autoNext));
        if (typeof d.theater === 'boolean') GM_setValue(THEATER_KEY, d.theater);
    }
    try {
        GM_setValue(TAGTYPE_KEY, Object.assign({}, obj(d.tagTypes), GM_getValue(TAGTYPE_KEY, {}) || {}));
    } catch (e) {}

    if (Array.isArray(d.blacklist) || Array.isArray(d.blurTags)) { // ((3.19) a sync code may leave it out)
        const bl = readBlocklist();
        const lower = new Set(bl.map(t => t.toLowerCase()));
        arr(d.blacklist).forEach(t => {
            if (typeof t === 'string' && t && !lower.has(t.toLowerCase())) { bl.push(t); lower.add(t.toLowerCase()); }
        });
        writeBlocklist(bl);
        // Restore the real "blacklisted on" dates (writeBlocklist just stamped them "now")
        GM_setValue(BL_TIMES_KEY, Object.assign(getBlTimes(), obj(d.blacklistDates)));
        arr(d.blurTags).forEach(t => { if (typeof t === 'string' && t) setSoftTag(t, true); });
    }

    // Following: add the artists you don't follow yet. Searches from older
    // backups (followed searches, "saved" searches) go into Recent - since
    // Beta 3.6 only artists are followed
    const inArtists = d.following && (Array.isArray(d.following.artists) ? d.following.artists
        : Array.isArray(d.following.tags) ? d.following.tags.filter(t => t && (!t.type || t.type === 'artist')) : null);
    if (inArtists) {
        const fol = getFollowing();
        inArtists.forEach(t => {
            if (t && typeof t.tag === 'string' && t.tag && !isFollowed(t.tag, fol)) {
                const entry = { tag: t.tag.toLowerCase(), added: t.added || Date.now(), seen: 0, latest: 0, count: 0, more: false };
                if (t.type === 'character' || t.type === 'copyright') entry.type = t.type; // ((3.20) characters / series)
                fol.artists.push(entry);
            }
        });
        saveFollowing(fol);
    }
    // Saved searches (Beta 3.7): add the ones you don't have yet
    const savedNow = getSavedSearches();
    arr(d.savedSearches).forEach(s => {
        if (s && typeof s.query === 'string' && normQuery(s.query) && !isSavedSearch(s.query, savedNow)) savedNow.push(Object.assign({}, s, { query: normQuery(s.query), count: 0, more: false }));
    });
    saveSavedSearches(savedNow);
    arr(d.following && d.following.searches).concat(arr(d.saved))
        .map(s => s && typeof s.query === 'string' ? s.query : '').filter(Boolean).reverse().forEach(addToHistory);
    reloadWithMessage(choice === 'settings'
        ? what + ' combined – its settings are used here now, and everything else was added to what you had.'
        : what + ' combined – what was in it was added to what you had. Your settings here stayed as they were.');
}
