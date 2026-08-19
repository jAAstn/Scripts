// src/overlay.js – Hover-Overlay für Thumbnails (Tags mit Kategorien-Farben)
// Hover über einen Thumbnail → die Post-Seite wird einmalig geladen (same-origin),
// daraus werden Tags + Kategorien geparst und in einem Overlay neben dem Thumbnail
// angezeigt (per Post-ID gecacht). Klick-Aktionen auf die Tags:
//   Linksklick   → Tag zur Suche hinzufügen
//   Rechtsklick  → Tag als -Tag ausschließen
//   Mittelklick  → direkt nach dem Tag suchen (Formular absenden)
// Die Kategorien kommen per Post-Seiten-Scrape (li.tag.tag-type-*) – kein Backend nötig.
import { OVERLAY_CSS } from './css.js';

const CATEGORY_COLORS = {
    artist: '#ffa500',
    copyright: '#b06fdb',
    character: '#6fdb6f',
    metadata: '#ffd700',
    deprecated: '#ff6b6b',
    lore: '#6cf',
    general: '#ddd',
};
const CATEGORY_ORDER = ['artist', 'copyright', 'character', 'metadata', 'deprecated', 'lore', 'general'];
const CACHE_LIMIT = 200;
const SHOW_DELAY_MS = 250;
const HIDE_DELAY_MS = 150;

const setupThumbOverlay = () => {
    GM_addStyle(OVERLAY_CSS);

    const postCache = new Map(); // postId -> [{ name, category }]
    let overlay = null;
    let showTimer = null;
    let hideTimer = null;
    let fetchSeq = 0;

    const getOverlay = () => {
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.id = 'r34-thumb-overlay';
            document.body.appendChild(overlay);
        }
        return overlay;
    };
    const hideOverlay = () => { if (overlay) overlay.style.display = 'none'; };

    const getThumbId = (thumb) => {
        if (thumb.id && thumb.id[0] === 'p' && /^\d+$/.test(thumb.id.slice(1))) return thumb.id.slice(1);
        const a = thumb.querySelector('a[href*="page=post"][href*="id="]');
        if (a) {
            try { return new URL(a.href, location.href).searchParams.get('id'); } catch (e) { return null; }
        }
        return null;
    };

    // Post-Seite scrapen: Tags + Kategorien aus #tag-sidebar (li.tag.tag-type-*)
    const fetchPostTags = async (postId) => {
        const url = 'https://rule34.xxx/index.php?page=post&s=view&id=' + postId;
        const res = await fetch(url, { credentials: 'include' });
        if (!res.ok) throw new Error('HTTP ' + res.status);
        const html = await res.text();
        const dom = new DOMParser().parseFromString(html, 'text/html');
        const tags = [];
        dom.querySelectorAll('#tag-sidebar li.tag, li.tag').forEach(li => {
            const m = (li.className || '').match(/tag-type-([a-z]+)/);
            const category = m && CATEGORY_COLORS[m[1]] ? m[1] : 'general';
            const a = li.querySelector('a');
            const name = a ? a.textContent.replace(/\s+/g, ' ').trim().replace(/ /g, '_') : '';
            if (name && name !== '?') tags.push({ name, category });
        });
        return tags;
    };

    // Fallback, falls die Post-Seite nicht geladen werden kann: Tags aus dem
    // title-Attribut (nur vorhanden, wenn removeThumbTitles nicht aktiv ist).
    const getTagsFromTitle = (thumb) => {
        const img = thumb.querySelector('img, video');
        const title = img && img.title ? img.title : '';
        if (!title) return [];
        return String(title).split(/\s+/).map(t => t.trim()).filter(Boolean).map(name => ({ name, category: 'general' }));
    };

    const renderTags = (el, postId, tags) => {
        el.innerHTML = '';
        const header = document.createElement('div');
        header.className = 'r34-ov-header';
        header.textContent = '#' + postId;
        el.appendChild(header);

        const groups = new Map();
        tags.forEach(t => {
            if (!groups.has(t.category)) groups.set(t.category, []);
            groups.get(t.category).push(t.name);
        });
        CATEGORY_ORDER.forEach(cat => {
            const names = groups.get(cat);
            if (!names || !names.length) return;
            const row = document.createElement('div');
            row.className = 'r34-ov-group';
            const label = document.createElement('span');
            label.className = 'r34-ov-label';
            label.style.color = CATEGORY_COLORS[cat];
            label.textContent = cat;
            row.appendChild(label);
            // General-Listen kappen, um das Overlay kompakt zu halten
            const shown = cat === 'general' ? names.slice(0, 12) : names;
            shown.forEach(name => {
                const tag = document.createElement('span');
                tag.className = 'r34-ov-tag';
                tag.dataset.tag = name;
                tag.dataset.category = cat;
                tag.style.borderColor = CATEGORY_COLORS[cat];
                tag.style.color = CATEGORY_COLORS[cat];
                tag.textContent = name.replace(/_/g, ' ');
                row.appendChild(tag);
            });
            if (cat === 'general' && names.length > 12) {
                const more = document.createElement('span');
                more.className = 'r34-ov-more';
                more.textContent = '+' + (names.length - 12) + ' general';
                row.appendChild(more);
            }
            el.appendChild(row);
        });

        const hint = document.createElement('div');
        hint.className = 'r34-ov-hint';
        hint.textContent = 'L-click: add · R-click: exclude · M-click: search';
        el.appendChild(hint);
    };

    const positionOverlay = (el, thumb) => {
        const rect = thumb.getBoundingClientRect();
        const width = 380;
        let left = rect.right + 12;
        if (left + width > window.innerWidth) left = Math.max(8, rect.left - width - 12);
        let top = rect.top;
        if (top + el.offsetHeight > window.innerHeight) top = Math.max(8, window.innerHeight - el.offsetHeight - 8);
        el.style.left = left + 'px';
        el.style.top = top + 'px';
    };

    const showOverlay = async (thumb) => {
        const postId = getThumbId(thumb);
        if (!postId) return;
        const seq = ++fetchSeq;
        let tags = postCache.get(postId);
        if (!tags) {
            try {
                tags = await fetchPostTags(postId);
                if (seq !== fetchSeq) return; // inzwischen anderes Thumbnail gehovert
                if (postCache.size >= CACHE_LIMIT) postCache.delete(postCache.keys().next().value);
                postCache.set(postId, tags);
            } catch (e) {
                tags = getTagsFromTitle(thumb);
            }
        }
        if (seq !== fetchSeq) return;
        if (!tags || !tags.length) return;
        const el = getOverlay();
        renderTags(el, postId, tags);
        el.style.display = 'block';
        positionOverlay(el, thumb);
    };

    // Show/Hide via Event-Delegation auf dem Dokument
    document.addEventListener('mouseover', (e) => {
        const target = e.target;
        if (!target || typeof target.closest !== 'function') return;
        if (overlay && overlay.contains(target)) { clearTimeout(hideTimer); return; }
        const thumb = target.closest('span.thumb');
        clearTimeout(hideTimer);
        if (!thumb) {
            clearTimeout(showTimer);
            hideTimer = setTimeout(hideOverlay, HIDE_DELAY_MS);
            return;
        }
        clearTimeout(showTimer);
        showTimer = setTimeout(() => showOverlay(thumb), SHOW_DELAY_MS);
    });

    // Klick auf Tags: Linksklick = add, Rechtsklick = exclude, Mittelklick = search
    document.addEventListener('mousedown', (e) => {
        if (!overlay || overlay.style.display === 'none') return;
        const tagEl = e.target && typeof e.target.closest === 'function' ? e.target.closest('.r34-ov-tag') : null;
        if (!tagEl || !tagEl.dataset.tag) return;
        e.preventDefault();
        e.stopPropagation();
        const input = document.querySelector('input[name="tags"]');
        if (input) {
            const term = (e.button === 2 ? '-' : '') + tagEl.dataset.tag;
            const current = String(input.value || '').trim();
            input.value = current ? current + ' ' + term : term;
            if (e.button === 1) {
                const form = input.closest('form');
                if (form) form.submit();
            } else {
                input.focus();
            }
        }
        hideOverlay();
    }, true);
    document.addEventListener('contextmenu', (e) => {
        const target = e.target;
        if (target && typeof target.closest === 'function' && target.closest('.r34-ov-tag')) e.preventDefault();
    });

    window.addEventListener('scroll', hideOverlay, { passive: true });
    window.addEventListener('popstate', hideOverlay);
    window.addEventListener('pushstate', hideOverlay);
    window.addEventListener('replacestate', hideOverlay);
};

export { setupThumbOverlay };
