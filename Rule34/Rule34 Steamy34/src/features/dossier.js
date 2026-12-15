// features/dossier.js – Künstler-Dossier: was du über einen Tag hast
//
// Ein Fenster mit allem, was lokal zu einem Tag bekannt ist: Following-Zahl,
// Downloads, Favoriten, Sammlungen, Notizen und Watch later. Dazu die neuen
// Bilder und ein Link zu den Beiträgen. Keine Netzabfrage.
import { getDlHistory, openWindow, postPageUrl, thumbOrPlaceholder } from '../ui/windows.js';
import { getFollowing, plainSearchUrl, toggleFollow, openFollowingWindow, canFollowType } from './following.js';
import { getCollections } from './collections.js';
import { getDlThumbs } from './downloads-window.js';
import { favIndexTags } from './favourites-index.js';
import { getAllNotes } from './notes.js';
import { LATER_ID } from './collections-sync.js';
import { ensureCss, extrasOn, fmtN } from './extras-ui.js';

const DOSSIER_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/><path d="M9 7h7M9 11h5"/></svg>';

const TYPE_NAMES = { artist: 'Artist', character: 'Character', copyright: 'Series', general: 'Tag', metadata: 'Meta', meta: 'Meta' };


function tokens(text) {
    return String(text || '').toLowerCase().replace(/_/g, ' ').split(/\s+/).filter(Boolean);
}


function hasTag(tags, tag) {
    const t = tag.toLowerCase().replace(/_/g, ' ');
    return tokens(tags).includes(t);
}


function pretty(tag) {
    return String(tag || '').replace(/_/g, ' ');
}


export function openArtistDossier(tag, type) {
    if (!extrasOn() || !tag) return;
    const existing = document.querySelector('.s34-dos-win');
    if (existing) { existing.remove(); }
    ensureCss();
    const w = openWindow({ cls: 's34-dos-win', icon: DOSSIER_ICON, title: 'Dossier', width: 760 });
    const ownType = type || 'artist';

    const render = () => {
        w.body.replaceChildren();
        const following = getFollowing();
        const entry = following.artists.find(a => String(a.tag).toLowerCase() === String(tag).toLowerCase());
        const dl = getDlHistory().filter(h => h && (
            (h.artist || []).some(t => String(t).toLowerCase() === tag.toLowerCase())
            || (h.character || []).some(t => String(t).toLowerCase() === tag.toLowerCase())
            || (h.copyright || []).some(t => String(t).toLowerCase() === tag.toLowerCase())
        ));
        const favs = Object.entries(favIndexTags()).filter(([, tags]) => hasTag(tags, tag));
        const colls = getCollections();
        const collPosts = [];
        const collNames = new Set();
        colls.forEach(c => (c.posts || []).forEach(p => {
            if (hasTag(p.tags, tag)) { collPosts.push(p); collNames.add(c.name || 'Collection'); }
        }));
        const later = (colls.find(c => String(c.id) === String(LATER_ID)) || {}).posts || [];
        const laterPosts = later.filter(p => hasTag(p.tags, tag));
        const ids = new Set([...dl.map(x => String(x.id)), ...favs.map(([id]) => String(id)), ...collPosts.map(p => String(p.id))]);
        const notes = getAllNotes();
        const noteCount = [...ids].reduce((s, id) => s + (Array.isArray(notes[id]) ? notes[id].length : 0), 0);
        const collIds = new Set(collPosts.map(p => String(p.id)));

        const head = document.createElement('div');
        head.className = 's34-dos-head';
        const name = document.createElement('div');
        name.className = 's34-dos-name';
        const b = document.createElement('b');
        b.textContent = pretty(tag);
        const small = document.createElement('small');
        small.textContent = `${TYPE_NAMES[ownType] || TYPE_NAMES[entry && entry.type] || 'Tag'} · ${entry ? 'followed' : 'not followed'}`;
        name.append(b, small);
        head.appendChild(name);

        const posts = document.createElement('a');
        posts.className = 's34-ib-btn';
        posts.href = plainSearchUrl(tag);
        posts.textContent = 'Posts';
        head.appendChild(posts);

        if (canFollowType(ownType)) {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 's34-ib-btn';
            btn.textContent = entry ? 'Unfollow' : 'Follow';
            btn.addEventListener('click', () => {
                toggleFollow(tag, ownType);
                render();
            });
            head.appendChild(btn);
        }
        const fw = document.createElement('button');
        fw.type = 'button';
        fw.className = 's34-ib-btn';
        fw.textContent = 'Following';
        fw.addEventListener('click', () => openFollowingWindow());
        head.appendChild(fw);
        w.body.appendChild(head);

        const stats = document.createElement('div');
        stats.className = 's34-dos-stats';
        [
            ['New', entry && entry.count ? entry.count + (entry.more ? '+' : '') : '0'],
            ['Downloads', fmtN(dl.length)],
            ['Favourites', fmtN(favs.length)],
            ['Collections', fmtN(collIds.size)],
            ['Watch later', fmtN(laterPosts.length)],
            ['Notes', fmtN(noteCount)],
        ].forEach(([label, value]) => {
            const s = document.createElement('div');
            s.className = 's34-dos-stat';
            const v = document.createElement('b');
            v.textContent = value;
            const l = document.createElement('small');
            l.textContent = label;
            s.append(v, l);
            stats.appendChild(s);
        });
        w.body.appendChild(stats);

        w.setSub(entry
            ? `${entry.count || 0}${entry.more ? '+' : ''} new since your last visit · ${fmtN(ids.size)} post${ids.size === 1 ? '' : 's'} known locally`
            : `${fmtN(ids.size)} post${ids.size === 1 ? '' : 's'} known locally`);

        const sec = title => {
            const h = document.createElement('div');
            h.className = 's34-ib-sec';
            h.textContent = title;
            w.body.appendChild(h);
        };

        if (collNames.size) {
            sec('In your collections');
            const p = document.createElement('div');
            p.className = 's34-lc-muted';
            p.textContent = [...collNames].join(' · ');
            w.body.appendChild(p);
        }

        // Thumbnails: newest downloads first, then saved collection posts.
        const thumbs = getDlThumbs();
        const tiles = [
            ...dl.map(x => ({ id: x.id, thumb: thumbs[x.id] || '' })),
            ...collPosts.map(p => ({ id: p.id, thumb: p.thumb || '' })),
        ];
        const seen = new Set();
        const uniq = tiles.filter(x => x.id && !seen.has(String(x.id)) && seen.add(String(x.id))).slice(0, 18);
        if (uniq.length) {
            sec('Pictures you kept');
            const box = document.createElement('div');
            box.className = 's34-dos-tiles';
            uniq.forEach(x => {
                const a = document.createElement('a');
                a.className = 's34-tile-img';
                a.href = postPageUrl(x.id);
                a.title = 'Post #' + x.id;
                const t = thumbOrPlaceholder(x.thumb, x.id);
                a.appendChild(t);
                box.appendChild(a);
            });
            w.body.appendChild(box);
        }

        if (!entry && !dl.length && !favs.length && !collIds.size && !noteCount) {
            const e = document.createElement('div');
            e.className = 's34-ib-empty';
            e.textContent = 'Nothing saved for this tag yet. Follow it, download a post, or put one in a collection, and this page fills itself.';
            w.body.appendChild(e);
        }
    };

    render();
    return w;
}


// Einstieg im Tag-Menü (Ereignis aus tag-menu.js, kein Import dort).
export function setupDossier() {
    document.addEventListener('s34-tag-menu', e => {
        const d = e && e.detail;
        if (!d || !d.menu || !d.tag || !extrasOn()) return;
        const menu = d.menu;
        if (menu.querySelector('[data-tm="dossier"]')) return;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 's34-cmenu-item s34-tm-item';
        b.dataset.tm = 'dossier';
        b.setAttribute('role', 'menuitem');
        b.innerHTML = '<span class="s34-tm-ic">' + DOSSIER_ICON + '</span><span class="s34-cmenu-name">Open the dossier</span>';
        b.addEventListener('click', ev => {
            ev.preventDefault();
            ev.stopPropagation();
            menu.dispatchEvent(new CustomEvent('s34-close-menu'));
            openArtistDossier(d.tag, d.type);
        });
        const foot = menu.querySelector('.s34-tm-foot');
        menu.insertBefore(b, foot || null);
    });
}
