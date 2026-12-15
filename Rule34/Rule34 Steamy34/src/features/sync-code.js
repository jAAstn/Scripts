// features/sync-code.js – Sync-Codes und Datenschutz-Bereich
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 16135–16465.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG } from '../core/settings.js';
import { showToast } from '../ui/toast.js';
import { LOCK_SVG } from '../ui/settings-menu.js';
import { resetDownloaded, resetViewed, showDownloadedState } from './download-tracking.js';
import { activeNotes, markNoteThumbs } from './notes.js';
import { escapeHtml } from './blocklist.js';
import { tagTypes } from './thumb-tags.js';
import { copyText } from './support.js';
import { askImportMode, collectBackupData, exportBackup, mergeBackupData, reloadWithMessage } from './backup.js';
import { lastBackupAt } from './backup-state.js';

// =====================================================================
//  SYNC CODE (3.19.x, a Discord wish: "a string of data I swap between
//  phone and browser"). A backup as text: copy it here, send it to
//  yourself any way you like, paste it on the other device - it's added
//  to what's there, like importing a backup. Nothing goes anywhere but
//  your clipboard. Packed small (deflate + base64url); you pick the parts.
// =====================================================================
const SYNC_PREFIX = 'STEAMY34-SYNC:';

const SYNC_PARTS = [
    // [id, label, keys in the backup, on by default, a short hint]
    ['coll', 'Collections and Watch later', ['collections'], true, ''],
    ['follow', 'Following and saved searches', ['following', 'savedSearches'], true, ''],
    ['search', 'Recent searches, favourite tags, pins', ['history', 'favTags', 'pinnedFilters'], true, ''],
    ['bl', 'Blacklist', ['blacklist', 'blacklistDates', 'blurTags'], true, 'with blur tags'],
    ['notes', 'Private notes', ['privateNotes'], true, ''],
    ['marks', 'Viewed / downloaded marks, favourites, votes', ['downloaded', 'viewed', 'notViewed', 'downloadHistory', 'downloadPictures', 'favs', 'votes', 'tagTypes'], false, 'makes it long'],
    ['settings', 'Settings', ['settings', 'video', 'autoNext', 'theater'], false, 'each device has its own']
];

export function syncPartsText(d) {
    const names = SYNC_PARTS.filter(p => p[2].some(k => k in d)).map(p => p[1].toLowerCase());
    return names.length ? names.join(', ') : 'nothing';
}

function bytesToB64url(u8) {
    let s = '';
    for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function b64urlToBytes(t) {
    t = t.replace(/-/g, '+').replace(/_/g, '/');
    while (t.length % 4) t += '=';
    const s = atob(t), u = new Uint8Array(s.length);
    for (let i = 0; i < s.length; i++) u[i] = s.charCodeAt(i);
    return u;
}

async function packStream(bytes, Kind) {
    return new Uint8Array(await new Response(new Blob([bytes]).stream().pipeThrough(new Kind('deflate'))).arrayBuffer());
}

// STEAMY34-SYNC:1:<deflated, base64url>  (0 = not packed, when the browser can't)
async function makeSyncCode(parts) {
    const all = collectBackupData();
    const d = { app: 'Steamy34', exported: all.exported, sync: 1 };
    SYNC_PARTS.forEach(p => { if (parts.includes(p[0])) p[2].forEach(k => { d[k] = all[k]; }); });
    const bytes = new TextEncoder().encode(JSON.stringify(d));
    if (typeof CompressionStream === 'function') {
        try { return SYNC_PREFIX + '1:' + bytesToB64url(await packStream(bytes, CompressionStream)); } catch (e) {}
    }
    return SYNC_PREFIX + '0:' + bytesToB64url(bytes);
}

// (spaces / line breaks a chat app put in are fine)
async function readSyncCode(text) {
    const m = /STEAMY34-SYNC:([01]):([A-Za-z0-9_\-\s]+)/.exec(String(text || ''));
    if (!m) throw new Error('That isn\'t a steamy34 sync code – it starts with "STEAMY34-SYNC:".');
    let u;
    try { u = b64urlToBytes(m[2].replace(/\s+/g, '')); } catch (e) { throw new Error('The code is broken – copy it again, all of it.'); }
    if (m[1] === '1') {
        if (typeof DecompressionStream !== 'function') throw new Error('This browser can\'t unpack the code – update it, or use Export / Import backup.');
        try { u = await packStream(u, DecompressionStream); } catch (e) { throw new Error('The code is cut off or broken – copy it again, all of it.'); }
    }
    let d = null;
    try { d = JSON.parse(new TextDecoder().decode(u)); } catch (e) {}
    if (!d || d.app !== 'Steamy34') throw new Error('The code is cut off or broken – copy it again, all of it.');
    return d;
}

const SYNC_PICK_KEY = 'steamy34_sync_parts';

function syncSize(n) { return n < 1024 ? n + ' characters' : (n / 1024).toFixed(n < 10240 ? 1 : 0) + ' KB'; }


export function openSyncCopy() {
    if (document.querySelector('.s34-sync-overlay')) return;
    let picked = null;
    try { picked = GM_getValue(SYNC_PICK_KEY, null); } catch (e) {}
    if (!Array.isArray(picked)) picked = SYNC_PARTS.filter(p => p[3]).map(p => p[0]);
    const overlay = document.createElement('div');
    overlay.className = 's34-overlay s34-confirm-overlay s34-sync-overlay';
    overlay.innerHTML = `
            <div class="s34-confirm s34-sync" role="dialog" aria-modal="true" aria-label="Copy a sync code">
                <div class="s34-sync-head"><div class="s34-confirm-icon">⇄</div><div class="s34-confirm-title">Copy a sync code</div></div>
                <div class="s34-confirm-text">Your steamy34 stuff as one line of text. Send it to yourself, then on the other device: Settings → Privacy &amp; data → <b>Paste sync code</b>. It's added there – nothing is removed.</div>
                <div class="s34-sync-label">What goes in</div>
                <div class="s34-sync-parts">${SYNC_PARTS.map(p => `<label class="s34-sync-part"><input type="checkbox" value="${p[0]}"${picked.includes(p[0]) ? ' checked' : ''}><span class="s34-sync-name">${escapeHtml(p[1])}</span>${p[4] ? `<span class="s34-sync-hint">${escapeHtml(p[4])}</span>` : ''}</label>`).join('')}</div>
                <div class="s34-sync-size" role="status"></div>
                <div class="s34-confirm-foot">
                    <button type="button" class="s34-btn" data-act="no">Close</button>
                    <button type="button" class="s34-btn s34-primary" data-act="copy">Copy code</button>
                </div>
            </div>`;
    const sizeEl = overlay.querySelector('.s34-sync-size');
    const copyBtn = overlay.querySelector('[data-act="copy"]');
    let code = '', turn = 0;
    const parts = () => Array.from(overlay.querySelectorAll('.s34-sync-parts input:checked')).map(i => i.value);
    async function update() {
        const mine = ++turn, list = parts();
        copyBtn.disabled = !list.length;
        if (!list.length) { code = ''; sizeEl.textContent = 'Pick at least one part.'; return; }
        sizeEl.textContent = 'Packing…';
        const c = await makeSyncCode(list);
        if (mine !== turn) return;
        code = c;
        sizeEl.textContent = 'About ' + syncSize(c.length) + (c.length > 60000 ? ' – long: chat apps may cut it. A note or an e-mail to yourself works.' : ' · it only goes to your clipboard');
        sizeEl.classList.toggle('s34-sync-long', c.length > 60000);
    }
    const done = () => { document.removeEventListener('keydown', onKey, true); overlay.remove(); };
    const onKey = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); done(); } };
    overlay.addEventListener('change', e => {
        if (!e.target.closest('.s34-sync-parts')) return;
        try { GM_setValue(SYNC_PICK_KEY, parts()); } catch (x) {}
        update();
    });
    overlay.addEventListener('click', async e => {
        const act = e.target.closest('[data-act]');
        if (!act) { if (e.target === overlay) done(); return; }
        if (act.dataset.act === 'no') { done(); return; }
        if (!code) await update();
        if (!code) return;
        copyText(code).then(ok => {
            if (!ok) { showToast('Copying didn\'t work here – try again, or use Export backup.'); return; }
            done();
            showToast(`Sync code copied (${syncSize(code.length)}) – paste it on your other device: Settings → Privacy & data → Paste sync code.`, null, null, 9000);
        });
    });
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(overlay);
    update();
    copyBtn.focus();
}


export function openSyncPaste() {
    if (document.querySelector('.s34-sync-overlay')) return;
    const overlay = document.createElement('div');
    overlay.className = 's34-overlay s34-confirm-overlay s34-sync-overlay';
    overlay.innerHTML = `
            <div class="s34-confirm s34-sync" role="dialog" aria-modal="true" aria-label="Paste a sync code">
                <div class="s34-sync-head"><div class="s34-confirm-icon">⇄</div><div class="s34-confirm-title">Paste a sync code</div></div>
                <div class="s34-confirm-text">The code from your other device (Settings → Privacy &amp; data → Copy sync code). What's in it is <b>added</b> here – nothing is removed.</div>
                <textarea class="s34-sync-input" rows="4" spellcheck="false" placeholder="STEAMY34-SYNC:…" aria-label="Sync code"></textarea>
                <div class="s34-sync-size" role="status"></div>
                <div class="s34-confirm-foot">
                    <button type="button" class="s34-btn" data-act="no">Cancel</button>
                    <button type="button" class="s34-btn s34-primary" data-act="go">Combine</button>
                </div>
            </div>`;
    const ta = overlay.querySelector('textarea'), msg = overlay.querySelector('.s34-sync-size');
    const done = () => { document.removeEventListener('keydown', onKey, true); overlay.remove(); };
    const onKey = e => { if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); done(); } };
    overlay.addEventListener('click', async e => {
        const act = e.target.closest('[data-act]');
        if (!act) { if (e.target === overlay) done(); return; }
        if (act.dataset.act === 'no') { done(); return; }
        let d;
        try { d = await readSyncCode(ta.value); }
        catch (err) { msg.textContent = err.message; msg.classList.add('s34-sync-long'); ta.focus(); return; }
        done();
        const choice = await askImportMode(d, 'sync code');
        if (choice) mergeBackupData(d, choice, 'Sync code');
    });
    document.addEventListener('keydown', onKey, true);
    document.body.appendChild(overlay);
    ta.focus();
}


// ---- Settings: "Privacy & your data" - what is stored, and removing it ----
// [key, label, what it is, empty value]
const STORED_DATA = [
    ['steamy34_settings', 'Settings', 'Your choices in this menu and the sidebar switches', {}],
    ['steamy34_following', 'Following', 'Artists you follow, and the newest post you\'ve seen from each', {}],
    ['steamy34_history', 'Recent searches', 'Your last searches', []],
    ['steamy34_api', 'Your rule34 API key', 'Only if you added one (Settings → API key) – sent to rule34\'s own API only, never in a backup', {}],
    ['steamy34_saved_searches', 'Saved searches', 'Searches you saved with the disk button, and the newest post seen in each', []],
    ['steamy34_resume', 'Where you left off', 'The page you were on per search, for "Continue at page N" (kept 24 hours)', {}],
    ['steamy34_favtags', 'Favourite tags', 'Tags in the ★ Favourite tags area', []],
    ['steamy34_pinned', 'Pinned filters', 'Search filters kept for every new search', {}],
    ['steamy34_downloaded', 'Downloaded posts', 'Post numbers you downloaded (for the ⬇ mark)', {}],
    ['steamy34_dlhistory', 'Download tags', 'Artist / character / series of each download (for Stats)', []],
    ['steamy34_filehashes', 'File checksums', 'SHA-256 and size of files you saved, so steamy34 can ask before saving the same file twice (extras) – safe to delete', {}],
    ['steamy34_collections', 'Collections', 'Your own folders of saved posts', []],
    ['steamy34_viewed', 'Viewed posts', 'Post numbers you opened (for the eye mark)', {}],
    ['steamy34_favs', 'Favourite marks', 'Posts you added to favourites (the ♥ stays filled)', {}],
    ['steamy34_favindex', 'Your favourites list', 'Post numbers, tags and thumbnail addresses of your favourites, so you can search and shuffle them – read again from rule34 when needed, never in a backup', {}],
    ['steamy34_votes', 'Votes', 'Posts you voted for (the ▲ stays green)', {}],
    ['steamy34_notes', 'Private notes', 'Your own notes on posts (the ✎ boxes on the picture) – only kept here and in your backup', {}],
    ['steamy34_later_done', 'Watch later progress', 'Which Watch later posts you marked as done (extras)', {}],
    ['steamy34_bl_full', 'Full blacklist', 'Your whole blacklist – also the tags that don\'t fit into rule34\'s own list (its cookie holds about 4,000 characters)', []],
    ['steamy34_bl_account', 'Your account\'s blacklist', 'What your account\'s blacklist held the last time Options was open – for the "not on your account yet" marks', {}],
    ['steamy34_bltimes', 'Blacklist dates', 'When you blacklisted each tag', {}],
    ['steamy34_collfav_failed', 'Collections → favourites pause', 'When adding collection posts to your favourites last failed (it waits a few hours before trying again)', 0],
    ['steamy34_bl_soft', 'Blurred blacklist tags', 'Blacklisted tags whose posts are blurred with a Show button instead of hidden', []],
    ['steamy34_video', 'Video options', 'Volume, mute, loop and speed', {}],
    ['steamy34_auto', 'Auto next timer', 'Seconds per post for "Auto next"', {}],
    ['steamy34_theater', 'Theater mode', 'Whether the popup opens without its sidebar', false],
    ['steamy34_tagtypes', 'Tag types', 'Which tags are artists / characters / … (makes tag bars faster)', {}],
    ['steamy34_mediahosts', 'Media servers', 'Which file servers worked (faster previews)', {}],
    ['steamy34_cf_last', 'Last Cloudflare check', 'When the last check came and what steamy34 was loading just before (for bug reports)', {}],
    ['steamy34_lastsearch', 'Last search', 'The search you came from (for the + buttons)', ''],
    ['steamy34_dlfolder', 'Download folder', 'The name of the folder you picked for downloads (the browser keeps the access to it)', ''],
    ['steamy34_fw_pins', 'Following window pins', 'Score / Size / Sort you pinned in the Following window, per artist, character or series (apart from the posts page pins)', {}],
    ['steamy34_dateids', 'Search by date', 'The first post of each month you searched by date (found once, then remembered)', {}],
    ['steamy34_dateprobes', 'Search by date: lookups', 'Upload dates of the posts looked up for it - they make the next date search quicker', []],
    ['steamy34_sync_parts', 'Sync code choice', 'Which parts you put into a sync code last time', null],
    ['steamy34_sbmenu_open', 'Small preferences', 'Whether lists are folded, sort order, which tips / news / guides you\'ve seen, whether an ad blocker was found', null],
    ['steamy34_blsort', null, null, null]
];

// Everything that's shown together as "Small preferences"
const SMALL_PREF_KEYS = ['steamy34_sbmenu_open', 'steamy34_sb_panel', 'steamy34_fw_big', 'steamy34_sfw', 'steamy34_first_seen', 'steamy34_rate_asked', 'steamy34_sitecheck_warned', 'steamy34_blsort', 'steamy34_adblock_seen',
    'steamy34_tips_seen', 'steamy34_changelog_seen', 'steamy34_mobile_seen', 'steamy34_marks_rev', 'steamy34_welcome_seen', 'steamy34_hints_seen', 'steamy34_vserver_applied'];


function storedCount(v) {
    if (Array.isArray(v)) return v.length;
    if (v && typeof v === 'object') return Object.keys(v).length;
    return v === '' || v == null ? 0 : 1;
}


function storedSize(v) {
    try { return JSON.stringify(v === undefined ? null : v).length; } catch (e) { return 0; }
}


function formatSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    return (bytes / 1024).toFixed(bytes < 10240 ? 1 : 0) + ' KB';
}


function deleteStored(key, empty) {
    if (typeof GM_deleteValue === 'function') GM_deleteValue(key);
    else GM_setValue(key, empty);
}


export function buildPrivacySection() {
    const wrap = document.createElement('div');
    wrap.className = 's34-privacy';
    wrap.innerHTML = `
            <div class="s34-privacy-hero">
                <div class="s34-privacy-icon">${LOCK_SVG}</div>
                <div>
                    <b>No data is collected.</b>
                    steamy34 has no tracking, no analytics and no server of its own. Everything it
                    remembers is stored <b>only on this computer</b>, inside your browser's Tampermonkey
                    storage – nothing is uploaded or shared.
                </div>
            </div>
            <div class="s34-privacy-backup"></div>
            <div class="s34-privacy-note">
                The script only talks to rule34.xxx itself (loading pages, pictures and tag
                suggestions – just like browsing), and only sends something to your account when you
                use ♥ Favourite or ▲ Vote. Your blacklist is kept here in full and, as far as it fits,
                in rule34's own cookie; your account gets a copy when you save it in Options. steamy34 also
                sets a few of rule34's own preferences the way its Options page does (theme, video server,
                its suggestion list) – see Settings.
            </div>
            <div class="s34-privacy-head">
                <span>Stored on this computer</span>
                <span class="s34-privacy-total"></span>
            </div>
            <div class="s34-privacy-list"></div>
            <div class="s34-privacy-actions">
                <button type="button" class="s34-btn" data-pv="notes">✎ Your notes</button>
                <button type="button" class="s34-btn" data-pv="export">⬇ Export a backup first</button>
                <button type="button" class="s34-btn s34-danger" data-pv="all">Delete all steamy34 data</button>
            </div>
            <div class="s34-privacy-note">
                Other ways to remove everything: uninstalling steamy34 in Tampermonkey deletes all of it,
                or open the Tampermonkey dashboard → steamy34 → <i>Storage</i> tab.
                Downloaded files are normal files in your downloads folder – steamy34 never touches them.
            </div>`;

    // Extras: how old is the last backup? (one line, no extra import cycle)
    const backupEl = wrap.querySelector('.s34-privacy-backup');
    if (backupEl) {
        const t = lastBackupAt();
        const days = t ? Math.floor((Date.now() - t) / 86400000) : 0;
        backupEl.innerHTML = t
            ? `Last backup: <b>${new Date(t).toLocaleDateString()}</b>${days ? ` (${days} day${days === 1 ? '' : 's'} ago)` : ' (today)'} – it is the only copy of your notes, collections and marks.`
            : 'No backup yet – your notes, collections and marks live only on this device. The button below writes one file.';
    }

    // The notes list is an extra (features/extras.js) – no dead button when off
    const notesBtn = wrap.querySelector('[data-pv="notes"]');
    if (notesBtn && CONFIG.extras === false) notesBtn.hidden = true;

    const list = wrap.querySelector('.s34-privacy-list');

    function render() {
        list.replaceChildren();
        let total = 0;
        STORED_DATA.forEach(([key, label, what, empty]) => {
            if (!label) return;
            let v;
            try { v = GM_getValue(key, undefined); } catch (e) { v = undefined; }
            // The small preferences row covers several keys
            const keys = key === 'steamy34_sbmenu_open' ? SMALL_PREF_KEYS : [key];
            const size = keys.reduce((s, k) => {
                let x; try { x = GM_getValue(k, undefined); } catch (e) {}
                return s + (x === undefined ? 0 : storedSize(x));
            }, 0);
            total += size;
            const count = ['steamy34_sbmenu_open', 'steamy34_video', 'steamy34_settings', 'steamy34_lastsearch'].includes(key)
                ? null : key === 'steamy34_api' ? null : key === 'steamy34_favindex' ? (v && Array.isArray(v.posts) ? v.posts.length : 0) : key === 'steamy34_bl_account' ? (v && Array.isArray(v.tags) ? v.tags.length : 0) : storedCount(v);

            const row = document.createElement('div');
            row.className = 's34-privacy-row' + (size ? '' : ' s34-privacy-empty');
            const info = document.createElement('div');
            info.className = 's34-privacy-info';
            const name = document.createElement('div');
            name.className = 's34-privacy-name';
            name.textContent = label;
            const sub = document.createElement('div');
            sub.className = 's34-privacy-what';
            sub.textContent = what;
            info.append(name, sub);
            const amount = document.createElement('div');
            amount.className = 's34-privacy-amount';
            amount.textContent = !size ? 'empty' : (count != null ? count + ' · ' : '') + formatSize(size);
            const clear = document.createElement('button');
            clear.type = 'button';
            clear.className = 's34-privacy-clear';
            clear.textContent = 'Clear';
            clear.disabled = !size;
            clear.title = 'Delete this from your computer';
            clear.addEventListener('click', () => {
                const extra = key === 'steamy34_settings' ? '\n\nAll settings go back to their defaults (after a reload).' : '';
                if (!confirm(`Delete "${label}" from this computer? This can't be undone.${extra}`)) return;
                keys.forEach(k => deleteStored(k, k === key ? empty : null));
                // Forget the copies this page still holds in memory
                if (key === 'steamy34_downloaded') resetDownloaded();
                if (key === 'steamy34_viewed') resetViewed();
                if (key === 'steamy34_tagtypes') tagTypes.clear();
                if (key === 'steamy34_downloaded' || key === 'steamy34_viewed') showDownloadedState();
                if (key === 'steamy34_notes') { try { markNoteThumbs(); if (activeNotes) activeNotes.refresh(); } catch (e) {} }
                render();
                showToast(`Deleted: ${label}.`);
            });
            row.append(info, amount, clear);
            list.appendChild(row);
        });
        wrap.querySelector('.s34-privacy-total').textContent = 'Total ' + formatSize(total);
    }

    wrap.addEventListener('click', e => {
        const act = e.target.closest('[data-pv]');
        if (!act) return;
        if (act.dataset.pv === 'export') exportBackup();
        else if (act.dataset.pv === 'notes') document.dispatchEvent(new CustomEvent('s34-open-notes'));
        else if (act.dataset.pv === 'all') {
            if (!confirm('Delete ALL steamy34 data from this computer?\n\nSettings, saved & recent searches, favourite tags, ' +
                         'downloaded / viewed marks and everything else listed here will be gone. This can\'t be undone.\n\n' +
                         'Your blacklist (kept by rule34.xxx) and your downloaded files are not touched.')) return;
            const keys = typeof GM_listValues === 'function'
                ? GM_listValues()
                : STORED_DATA.map(d => d[0]);
            keys.forEach(k => {
                const def = STORED_DATA.find(d => d[0] === k);
                deleteStored(k, def ? def[3] : null);
            });
            reloadWithMessage('All steamy34 data was deleted from this device.');
        }
    });

    render();
    return wrap;
}
