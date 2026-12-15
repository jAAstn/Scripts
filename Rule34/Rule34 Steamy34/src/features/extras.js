// features/extras.js – Zusätze dieser Fassung (nicht im Original 3.27.3)
//
//  1. Bibliothek-Check im Downloads-Fenster: Dateien im Download-Ordner mit
//     den gemerkten Downloads vergleichen (fehlend, unbekannt, exakte Doppel).
//  2. Notizen-Fenster: alle privaten Notizen an einer Stelle, mit Suche.
//  3. Backup-Wächter: ruhiger Hinweis, wenn das letzte Backup zu alt ist.
//
// Alles hängt an CONFIG.extras. Der Parity-Test setzt die Einstellung auf
// false und prüft damit weiter nur den Port.
import { CONFIG, onReady } from '../core/settings.js';
import { showToast } from '../ui/toast.js';
import { getDlHistory, openWindow, postPageUrl, thumbOrPlaceholder } from '../ui/windows.js';
import { loadDownloaded, showDownloadedState, unmarkDownloaded } from './download-tracking.js';
import { getFolderHandle } from './download.js';
import { importDownloadedIds, postIdFromFileName, scanFileNames } from './folder-import.js';
import { getAllNotes, setNotes } from './notes.js';
import { getCollections } from './collections.js';
import { getDlThumbs } from './downloads-window.js';
import { lastBackupAt } from './backup-state.js';
import { duplicateClusters, formatBytes, libraryReport, sameSizeGroups } from './extras-pure.js';
import { ensureCss, extrasOn } from './extras-ui.js';
import { getHashes, HASH_MAX_FILE, rememberHashes } from './dup-guard.js';
import { openLibrarySearch } from './library-search.js';
import { setupInbox } from './inbox.js';
import { setupDossier } from './dossier.js';

const NAG_KEY = 'steamy34_backup_nag';
const MAX_FILES = 20000;
const MAX_HASH_BYTES = 512 * 1024 * 1024;


// ---------------------------------------------------------------- 1. Bibliothek-Check
const SEARCH_ICON = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6.5A1.5 1.5 0 0 1 4.5 5H9l2 2.5h8.5A1.5 1.5 0 0 1 21 9v9.5a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18.5z"/><circle cx="11" cy="13.5" r="2.6"/><path d="M13 15.5l2 2"/></svg>';


// The row on top of the Downloads window (above "mark a folder").
export function addLibraryCheck(body, onDone) {
    if (!extrasOn()) return;
    ensureCss();
    const row = document.createElement('div');
    row.className = 's34-lc';
    row.innerHTML = `<button type="button" class="s34-lc-btn s34-lc-check">${SEARCH_ICON}<span>Check the folder</span></button>
        <button type="button" class="s34-lc-btn s34-lc-search">${SEARCH_ICON}<span>Search your library</span></button>
        <span class="s34-lc-hint">Compare the files in your own download folder with the list here: files that are gone, files steamy34 doesn't know, and the same file twice. <b>Only reads – nothing is deleted.</b></span>`;
    const btn = row.querySelector('.s34-lc-check');
    btn.addEventListener('click', () => runLibraryCheck(row, btn, onDone));
    row.querySelector('.s34-lc-search').addEventListener('click', () => openLibrarySearch());
    body.insertBefore(row, body.firstChild);
}


async function readAllowed(h) {
    const opts = { mode: 'read' };
    let state = 'denied';
    try { state = await h.queryPermission(opts); } catch (e) {}
    if (state === 'prompt') {
        try { state = await h.requestPermission(opts); } catch (e) {}
    }
    return state === 'granted';
}


// Alle Dateien im Ordner, auch Unterordner ("A subfolder per artist").
async function walkFolder(root, onCount) {
    const files = [];
    let stopped = false;
    const walk = async (dir, prefix) => {
        for await (const entry of dir.values()) {
            if (files.length >= MAX_FILES) { stopped = true; return; }
            if (String(entry.name).startsWith('.')) continue;
            if (entry.kind === 'directory') { await walk(entry, prefix + entry.name + '/'); if (stopped) return; continue; }
            let f = null;
            try { f = await entry.getFile(); } catch (e) { continue; }
            files.push({ rel: prefix + entry.name, size: f.size, lastModified: f.lastModified, file: f });
            if (onCount && files.length % 200 === 0) onCount(files.length);
        }
    };
    await walk(root, '');
    return { files, stopped };
}


// Gleiche Größe, dann SHA-256: nur so fällt "dasselbe Bild unter zwei
// Post-Nummern" auf. Hashen ist freiwillig und begrenzt.
async function findExactDuplicates(files) {
    const clusters = [];
    let skipped = 0;
    let hashedBytes = 0;
    const subtle = typeof window !== 'undefined' && window.crypto && window.crypto.subtle;
    // Einmal lesen, neue Hashes sammeln, einmal schreiben – nicht je Datei.
    const known = getHashes();
    const fresh = {};
    for (const group of sameSizeGroups(files)) {
        if (!subtle || group.size > HASH_MAX_FILE || hashedBytes + group.size * group.files.length > MAX_HASH_BYTES) {
            skipped += group.files.length;
            continue;
        }
        const entries = [];
        for (const f of group.files) {
            const id = postIdFromFileName(f.rel);
            const k = id ? known[id] : null;
            const saved = k && k.hash && (!k.size || k.size === f.size) ? k.hash : '';
            if (saved) { entries.push({ name: f.rel, size: f.size, hash: saved }); continue; }
            try {
                const buf = await f.file.arrayBuffer();
                hashedBytes += buf.byteLength;
                const digest = await window.crypto.subtle.digest('SHA-256', buf);
                const hash = [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
                if (id) fresh[id] = { hash, size: f.size };
                entries.push({ name: f.rel, size: f.size, hash });
            } catch (e) { skipped++; }
        }
        clusters.push(...duplicateClusters(entries));
    }
    rememberHashes(fresh);
    return { clusters, skipped };
}


async function runLibraryCheck(row, btn, onDone) {
    const out = row.querySelector('.s34-lc-result') || (() => {
        const d = document.createElement('div');
        d.className = 's34-lc-result';
        row.appendChild(d);
        return d;
    })();
    const say = text => { out.replaceChildren(); const p = document.createElement('div'); p.className = 's34-lc-muted'; p.textContent = text; out.appendChild(p); };

    btn.disabled = true;
    say('Reading the folder…');
    try {
        const h = await getFolderHandle();
        if (!h) {
            say('No own download folder yet. Pick one in Settings → Downloads → "Choose folder…", then check again. (Chrome, Edge or Brave on a computer.)');
            return;
        }
        if (!(await readAllowed(h))) {
            say('steamy34 may not read "' + h.name + '". Allow it when the browser asks, then try again.');
            return;
        }
        const { files, stopped } = await walkFolder(h, n => say(`Reading the folder… ${n.toLocaleString('en-US')} files`));
        if (!files.length) { say('The folder "' + h.name + '" is empty – or only has subfolders steamy34 cannot read.'); return; }

        const marked = new Set(Object.keys(loadDownloaded()));
        getDlHistory().forEach(x => { if (x && x.id) marked.add(String(x.id)); });
        const report = libraryReport(files.map(f => ({ name: f.rel, size: f.size, id: postIdFromFileName(f.rel) })), [...marked]);
        say('Checking for the same file twice… (only files with equal size)');
        const dup = await findExactDuplicates(files);
        renderLibraryResult(out, report, dup, { stopped }, files, onDone);
    } catch (e) {
        say('The check stopped: ' + ((e && e.message) || e));
    } finally {
        btn.disabled = false;
    }
}


function renderLibraryResult(out, report, dup, meta, files, onDone) {
    out.replaceChildren();
    const sum = document.createElement('div');
    sum.className = 's34-lc-sum';
    const bits = [`<b>${report.total.toLocaleString('en-US')} file${report.total === 1 ? '' : 's'}</b>`, formatBytes(report.bytes)];
    if (!report.missing.length && !report.unknown.length) bits.push('<span class="s34-lc-ok">everything matches</span>');
    sum.innerHTML = bits.join(' · ');
    out.appendChild(sum);
    if (meta.stopped) {
        const p = document.createElement('div');
        p.className = 's34-lc-muted';
        p.textContent = `Stopped after ${report.total.toLocaleString('en-US')} files – the folder is very large.`;
        out.appendChild(p);
    }
    if (report.noId.length) {
        const p = document.createElement('div');
        p.className = 's34-lc-muted';
        p.textContent = `${report.noId.length.toLocaleString('en-US')} file${report.noId.length === 1 ? '' : 's'} have no rule34 post number in the name – they can't be matched to a post.`;
        out.appendChild(p);
    }

    const block = (title, cls) => {
        const b = document.createElement('div');
        b.className = 's34-lc-block';
        const h = document.createElement('b');
        h.className = cls || '';
        h.textContent = title;
        b.appendChild(h);
        out.appendChild(b);
        return b;
    };

    if (report.missing.length) {
        const b = block(`${report.missing.length.toLocaleString('en-US')} marked post${report.missing.length === 1 ? '' : 's'} not found in this folder`, 's34-lc-warn');
        const ul = document.createElement('ul');
        ul.className = 's34-lc-list';
        report.missing.slice(0, 40).forEach(id => {
            const li = document.createElement('li');
            const a = document.createElement('a');
            a.href = postPageUrl(id);
            a.textContent = '#' + id;
            li.appendChild(a);
            ul.appendChild(li);
        });
        if (report.missing.length > 40) {
            const li = document.createElement('li');
            li.className = 's34-lc-muted';
            li.textContent = `… and ${report.missing.length - 40} more`;
            ul.appendChild(li);
        }
        b.appendChild(ul);
    }

    if (report.unknown.length) {
        const ids = new Set(report.unknown.map(f => String(f.id)));
        const b = block(`${report.unknown.length.toLocaleString('en-US')} file${report.unknown.length === 1 ? '' : 's'} steamy34 doesn't know (${ids.size} post${ids.size === 1 ? '' : 's'})`, 's34-lc-warn');
        const ul = document.createElement('ul');
        ul.className = 's34-lc-list';
        report.unknown.slice(0, 40).forEach(f => {
            const li = document.createElement('li');
            li.className = 's34-lc-muted';
            li.textContent = f.name;
            ul.appendChild(li);
        });
        if (report.unknown.length > 40) {
            const li = document.createElement('li');
            li.className = 's34-lc-muted';
            li.textContent = `… and ${report.unknown.length - 40} more`;
            ul.appendChild(li);
        }
        b.appendChild(ul);
        if (CONFIG.trackDownloads !== false) {
            const go = document.createElement('button');
            go.type = 'button';
            go.className = 's34-lc-mark';
            go.textContent = `Mark ${ids.size} post${ids.size === 1 ? '' : 's'} as downloaded`;
            go.addEventListener('click', () => {
                const scan = scanFileNames(files.map(f => ({ name: f.rel, lastModified: f.lastModified })));
                const done = importDownloadedIds(scan.found, scan.fresh);
                if (!done.length) { showToast('Nothing new to mark.'); return; }
                showToast(`✓ ${done.length} post${done.length === 1 ? '' : 's'} marked as downloaded`, 'Undo', () => {
                    unmarkDownloaded(done);
                    showDownloadedState();
                    if (onDone) onDone();
                }, 12000);
                if (onDone) onDone();
            });
            b.appendChild(go);
        } else {
            const hint = document.createElement('div');
            hint.className = 's34-lc-muted';
            hint.textContent = '"Remember downloaded posts" is off – turn it on in Settings → Downloads to mark them.';
            b.appendChild(hint);
        }
    }

    if (dup.clusters.length) {
        const b = block(`${dup.clusters.length} time${dup.clusters.length === 1 ? '' : 's'} the same file twice`, 's34-lc-warn');
        dup.clusters.slice(0, 20).forEach(g => {
            const p = document.createElement('div');
            const names = g.map(e => e.name);
            p.textContent = `${g.length} copies · ${formatBytes(g[0].size)} each — ${names.slice(0, 6).join(' · ')}${names.length > 6 ? ' …' : ''}`;
            b.appendChild(p);
        });
        if (dup.clusters.length > 20) {
            const p = document.createElement('div');
            p.className = 's34-lc-muted';
            p.textContent = `… and ${dup.clusters.length - 20} more`;
            b.appendChild(p);
        }
    } else {
        block('No exact duplicates found', 's34-lc-ok').appendChild(Object.assign(document.createElement('div'), {
            className: 's34-lc-muted',
            textContent: dup.skipped ? `${dup.skipped} file${dup.skipped === 1 ? '' : 's'} were too big or not hashable and were skipped.` : 'Nothing is stored twice – not even under another name.'
        }));
    }
}


// ---------------------------------------------------------------- 2. Notizen-Fenster
const NOTE_ICON = '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/></svg>';


function noteItems() {
    const all = getAllNotes();
    const items = [];
    Object.entries(all).forEach(([id, list]) => {
        (Array.isArray(list) ? list : []).forEach((n, i) => {
            if (n && typeof n.text === 'string' && n.text.trim()) items.push({ id: String(id), i, text: n.text.trim(), at: +n.at || 0 });
        });
    });
    items.sort((a, b) => b.at - a.at);
    return items;
}


export function openNotesList() {
    if (!extrasOn() || document.querySelector('.s34-noteswin')) return;
    ensureCss();
    let items = noteItems();
    const w = openWindow({ cls: 's34-noteswin', icon: NOTE_ICON, title: 'Your notes', width: 720 });
    const setSubtitle = () => {
        const posts = new Set(items.map(x => x.id)).size;
        w.setSub(items.length
            ? `${items.length} note${items.length === 1 ? '' : 's'} on ${posts} post${posts === 1 ? '' : 's'} – only on this device, and in your backup`
            : 'Private notes on pictures');
    };
    setSubtitle();

    const bar = document.createElement('div');
    bar.className = 's34-win-tools';
    const input = document.createElement('input');
    input.type = 'search';
    input.className = 's34-dlw-filter';
    input.placeholder = 'Search your notes: words or a post number';
    input.autocomplete = 'off';
    input.spellcheck = false;
    bar.appendChild(input);
    w.body.appendChild(bar);
    const list = document.createElement('div');
    w.body.appendChild(list);

    const render = () => {
        items = noteItems(); // Delete / Undo change the storage – show that
        setSubtitle();
        const q = input.value.trim().toLowerCase();
        const shown = q
            ? items.filter(n => n.id.includes(q.replace(/^#/, '')) || n.text.toLowerCase().includes(q))
            : items;
        // Thumbnails: the storage is read once per render, not once per note
        const thumbs = getDlThumbs();
        let colls = null;
        const thumbOf = id => {
            if (thumbs[id]) return thumbs[id];
            colls = colls || getCollections();
            for (const c of colls) {
                const p = (c.posts || []).find(x => String(x.id) === String(id));
                if (p && p.thumb) return p.thumb;
            }
            return '';
        };
        list.replaceChildren();
        if (!shown.length) {
            const e = document.createElement('div');
            e.className = 's34-nw-empty';
            e.textContent = items.length ? 'Nothing matches "' + input.value.trim() + '".' : 'No notes yet. Open a post, click "✎ Add a private note", then click a spot of the picture.';
            list.appendChild(e);
            return;
        }
        shown.forEach(n => {
            const row = document.createElement('div');
            row.className = 's34-nw-row';
            const thumb = thumbOrPlaceholder(thumbOf(n.id), n.id);
            thumb.classList.add('s34-nw-thumb');
            const col = document.createElement('div');
            col.className = 's34-nw-col';
            const top = document.createElement('div');
            top.className = 's34-nw-top';
            const a = document.createElement('a');
            a.href = postPageUrl(n.id);
            a.textContent = 'Post #' + n.id;
            a.title = 'Open this post';
            const when = document.createElement('span');
            when.className = 's34-lc-muted';
            when.textContent = n.at ? new Date(n.at).toLocaleDateString() : '';
            const del = document.createElement('button');
            del.type = 'button';
            del.className = 's34-nw-del';
            del.textContent = 'Delete';
            del.title = 'Delete this note (Undo is offered)';
            del.addEventListener('click', () => deleteNote(n, render));
            top.append(a, when, del);
            const text = document.createElement('div');
            text.className = 's34-nw-text';
            text.textContent = n.text;
            col.append(top, text);
            row.append(thumb, col);
            list.appendChild(row);
        });
    };
    input.addEventListener('input', render);
    input.addEventListener('keydown', e => e.stopPropagation());
    render();
    w.body.querySelector('input').focus();
    return w;
}


function deleteNote(note, render) {
    const list = (getAllNotes()[note.id] || []).slice();
    const gone = list[note.i];
    if (!gone || gone.text !== note.text) return;
    list.splice(note.i, 1);
    setNotes(note.id, list);
    showToast('Note deleted.', 'Undo', () => {
        const back = (getAllNotes()[note.id] || []).slice();
        back.splice(note.i, 0, gone);
        setNotes(note.id, back);
        render();
    });
    render();
}


// ---------------------------------------------------------------- 3. Backup-Wächter
export function setupBackupGuard() {
    if (!extrasOn() || !CONFIG.backupReminder) return;
    const last = lastBackupAt();
    const age = Date.now() - last;
    if (last && age < 30 * 86400000) return;
    const hasNotes = Object.keys(getAllNotes()).length > 0;
    const hasColls = getCollections().some(c => c.posts && c.posts.length);
    const hasDl = Object.keys(loadDownloaded()).length >= 25;
    if (!hasNotes && !hasColls && !hasDl) return;
    let nag = 0;
    try { nag = +GM_getValue(NAG_KEY, 0) || 0; } catch (e) {}
    if (nag && Date.now() - nag < 7 * 86400000) return;
    try { GM_setValue(NAG_KEY, Date.now()); } catch (e) {}
    const days = last ? Math.floor(age / 86400000) : 0;
    const text = last
        ? `Your last backup is ${days} days old – it is the only copy of your notes, collections and marks.`
        : 'You have no backup yet – your notes, collections and marks live only on this device.';
    setTimeout(() => {
        if (!extrasOn()) return;
        showToast(text, 'Back up now', () => window.dispatchEvent(new CustomEvent('s34-backup-now')), 14000);
    }, 9000);
}


// ---------------------------------------------------------------- Start
export function mount() {
    onReady(() => {
        if (!extrasOn()) return;
        // The Downloads window and the privacy section ask over events, so
        // neither ported module has to import these extras (no cycles).
        document.addEventListener('s34-downloads-rendered', e => {
            const d = e && e.detail;
            if (d && d.body) addLibraryCheck(d.body, d.render);
        });
        document.addEventListener('s34-open-notes', () => openNotesList());
        setupInbox();
        setupDossier();
        try { setupBackupGuard(); } catch (e) { console.warn('[steamy34] Backup reminder failed:', e); }
    });
}
