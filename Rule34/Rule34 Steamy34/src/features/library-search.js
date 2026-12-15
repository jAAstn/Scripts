// features/library-search.js – eine Suche über die eigene Bibliothek
//
// Durchsucht, was lokal gespeichert ist: Downloads (mit ihren Tags aus dem
// Verlauf), Favoriten, Sammlungen (Name und Tags) und Notizen. Passt ein Post
// an mehreren Stellen, steht er einmal da – mit allen Fundstellen.
import { getDlHistory, openWindow, postPageUrl, thumbOrPlaceholder } from '../ui/windows.js';
import { getDlThumbs } from './downloads-window.js';
import { favIndexTags } from './favourites-index.js';
import { getCollections } from './collections.js';
import { getAllNotes } from './notes.js';
import { ensureCss, extrasOn, fmtN } from './extras-ui.js';

const LIB_ICON = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>';
const SHOW_LIMIT = 80;


function norm(text) {
    return String(text || '').toLowerCase().replace(/_/g, ' ');
}


function buildIndex() {
    const rows = new Map();
    const add = (id, place, tags, note, thumb) => {
        id = String(id || '');
        if (!id) return;
        let row = rows.get(id);
        if (!row) {
            row = { id, places: new Set(), tags: new Set(), notes: [], thumbs: [] };
            rows.set(id, row);
        }
        if (place) row.places.add(place);
        String(tags || '').split(/\s+/).filter(Boolean).forEach(t => row.tags.add(t));
        if (note) row.notes.push(note);
        if (thumb) row.thumbs.push(thumb);
    };

    getDlHistory().forEach(h => {
        if (!h || !h.id) return;
        add(h.id, 'Downloads', [...(h.artist || []), ...(h.character || []), ...(h.copyright || [])].join(' '), '', '');
    });

    Object.entries(favIndexTags()).forEach(([id, tags]) => add(id, 'Favourites', tags, '', ''));

    getCollections().forEach(c => (c.posts || []).forEach(p => add(p.id, c.name || 'Collection', p.tags || '', '', p.thumb || '')));

    Object.entries(getAllNotes()).forEach(([id, list]) => {
        const texts = (Array.isArray(list) ? list : []).map(n => n && n.text ? String(n.text).trim() : '').filter(Boolean);
        if (texts.length) add(id, 'Notes', '', texts.join(' · '), '');
    });

    const thumbs = getDlThumbs();
    return [...rows.values()].map(r => Object.assign(r, { thumb: r.thumbs[0] || thumbs[r.id] || '' }))
        .sort((a, b) => (+b.id || 0) - (+a.id || 0));
}


export function openLibrarySearch() {
    if (!extrasOn() || document.querySelector('.s34-lib-win')) return;
    ensureCss();
    const index = buildIndex();
    const w = openWindow({ cls: 's34-lib-win', icon: LIB_ICON, title: 'Search your library', width: 780 });
    const tools = document.createElement('div');
    tools.className = 's34-win-tools';
    const input = document.createElement('input');
    input.type = 'search';
    input.className = 's34-dlw-filter';
    input.placeholder = 'Post number, tag, collection name or a word from your notes';
    input.autocomplete = 'off';
    input.spellcheck = false;
    tools.appendChild(input);
    w.body.appendChild(tools);
    const sum = document.createElement('div');
    sum.className = 's34-lib-more';
    w.body.appendChild(sum);
    const list = document.createElement('div');
    w.body.appendChild(list);
    w.setSub(`${fmtN(index.length)} post${index.length === 1 ? '' : 's'} in your library · downloads, favourites, collections and notes`);

    const render = () => {
        const q = norm(input.value).trim().replace(/^#/, '');
        const words = q.split(/\s+/).filter(Boolean);
        const hits = !words.length ? index : index.filter(r => {
            const hay = norm([r.id, [...r.tags].join(' '), [...r.places].join(' '), r.notes.join(' ')].join(' '));
            return words.every(t => hay.includes(t));
        });
        list.replaceChildren();
        sum.textContent = words.length
            ? `${fmtN(hits.length)} match${hits.length === 1 ? '' : 'es'} for “${input.value.trim()}”`
            : `${fmtN(index.length)} post${index.length === 1 ? '' : 's'} – type to search`;
        if (!hits.length) {
            const e = document.createElement('div');
            e.className = 's34-lib-more';
            e.textContent = index.length
                ? 'Nothing matches. Try a shorter word, a tag with spaces instead of underscores, or a post number.'
                : 'Your library is empty. Downloads, favourites, collections and notes show up here.';
            list.appendChild(e);
            return;
        }
        hits.slice(0, SHOW_LIMIT).forEach(r => {
            const row = document.createElement('div');
            row.className = 's34-lib-row';
            const thumb = thumbOrPlaceholder(r.thumb, r.id);
            thumb.classList.add('s34-lib-thumb');
            const main = document.createElement('div');
            main.className = 's34-lib-main';
            const top = document.createElement('div');
            top.className = 's34-lib-top';
            const a = document.createElement('a');
            a.href = postPageUrl(r.id);
            a.textContent = '#' + r.id;
            a.title = 'Open this post';
            top.appendChild(a);
            [...r.places].sort().forEach(p => {
                const chip = document.createElement('span');
                chip.className = 's34-lib-chip';
                chip.textContent = p;
                top.appendChild(chip);
            });
            main.appendChild(top);
            if (r.tags.size) {
                const tags = document.createElement('div');
                tags.className = 's34-lib-tags';
                tags.textContent = [...r.tags].map(t => t.replace(/_/g, ' ')).join(' · ');
                main.appendChild(tags);
            }
            if (r.notes.length) {
                const note = document.createElement('div');
                note.className = 's34-lib-note';
                note.textContent = '✎ ' + r.notes.join(' · ');
                main.appendChild(note);
            }
            row.append(thumb, main);
            list.appendChild(row);
        });
        if (hits.length > SHOW_LIMIT) {
            const more = document.createElement('div');
            more.className = 's34-lib-more';
            more.textContent = `… and ${fmtN(hits.length - SHOW_LIMIT)} more – narrow the search.`;
            list.appendChild(more);
        }
    };
    input.addEventListener('input', render);
    input.addEventListener('keydown', e => e.stopPropagation());
    render();
    setTimeout(() => input.focus(), 30);
    return w;
}
