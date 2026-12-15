// features/search-actions.js – Tags zur Suche hinzufügen
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 9252–9399.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { isPostView } from '../core/settings.js';
import { getTagFromRow } from '../core/helpers.js';
import { showToast } from '../ui/toast.js';
import { addToHistory, withPins } from './search-box.js';
import { prettyTag } from './thumb-tags.js';

// =====================================================================
//  4b. ADD TAG TO THE CURRENT SEARCH
//  "+" next to every tag on a post (full page and popup) adds it to the
//  search you came from. Shift+click adds it as an exclusion (-tag).
// =====================================================================

const LAST_SEARCH_KEY = 'steamy34_lastsearch';


export function searchBox() {
    return document.querySelector('textarea.s34-search, .sidebar input[name="tags"], input[name="tags"]');
}


export function tagsFromUrl(url) {
    try {
        const u = new URL(url, location.href);
        if (u.hostname.replace(/^www\./, '') !== location.hostname.replace(/^www\./, '')) return '';
        if (u.searchParams.get('page') !== 'post') return '';
        const t = (u.searchParams.get('tags') || '').trim();
        return t === 'all' ? '' : t;
    } catch (e) { return ''; }
}


// The search the post was found with: what's in the search box, else the
// address, else the page you came from, else the last search you ran.
function currentSearch() {
    const box = searchBox();
    const fromBox = box && box.value.trim();
    if (fromBox) return fromBox;
    return tagsFromUrl(location.href) || tagsFromUrl(document.referrer) ||
           (GM_getValue(LAST_SEARCH_KEY, '') || '');
}


export function rememberSearch() {
    if (isPostView) return;
    const t = tagsFromUrl(location.href);
    if (t) {
        GM_setValue(LAST_SEARCH_KEY, t);
        addToHistory(t); // for "Recent" in the search box
    }
}


export function setSearchBox(query) {
    const box = searchBox();
    if (!box) return;
    box.value = query;
    box.dispatchEvent(new Event('input', { bubbles: true })); // grow + sync
}


export function runSearch(query) {
    GM_setValue(LAST_SEARCH_KEY, query);
    location.href = 'index.php?page=post&s=list&tags=' + encodeURIComponent(withPins(query));
}


export function searchWords() {
    return currentSearch().split(/\s+/).filter(Boolean);
}


// 'in' = tag is in the search, 'out' = excluded (-tag), '' = not there
export function searchState(tag, words = searchWords()) {
    const lower = words.map(w => w.toLowerCase());
    tag = tag.toLowerCase();
    if (lower.includes(tag)) return 'in';
    if (lower.includes('-' + tag)) return 'out';
    return '';
}


function applySearch(next) {
    setSearchBox(next);
    GM_setValue(LAST_SEARCH_KEY, next);
    refreshSearchButtons();
    showToast(next ? `Search: ${next.replace(/_/g, ' ')}` : 'Search is now empty.',
              'Search now', () => runSearch(next), 8000);
}


// +  : add the tag            Shift+click: add it as -tag
// −  : tag already in search -> take it out of the search
// ↺  : tag is excluded (-tag) -> remove the exclusion
export function toggleTagInSearch(tag, exclude) {
    const words = searchWords();
    const lowerTag = tag.toLowerCase();
    const state = searchState(tag, words);
    let next;
    if (state) {
        const drop = (state === 'in' ? '' : '-') + lowerTag;
        next = words.filter(w => w.toLowerCase() !== drop);
    } else {
        next = words.concat((exclude ? '-' : '') + tag);
    }
    applySearch(next.join(' '));
}


function styleAddButton(btn, state) {
    const t = prettyTag(btn.dataset.tag);
    btn.dataset.state = state;
    btn.textContent = state === 'in' ? '−' : state === 'out' ? '↺' : '+';
    btn.title = state === 'in' ? `"${t}" is in the search - click to take it out`
              : state === 'out' ? `"${t}" is excluded from the search - click to stop excluding it`
              : `Add "${t}" to the current search (Shift+click: exclude it)`;
}


export function refreshSearchButtons() {
    const words = searchWords();
    document.querySelectorAll('.r34-add-btn, .s34-chip-add').forEach(btn =>
        styleAddButton(btn, searchState(btn.dataset.tag, words)));
}


// Keep the buttons in step when you type in the search box yourself
let searchBoxWatched = null;

function watchSearchBox() {
    if (searchBoxWatched && searchBoxWatched.isConnected) return; // already watching (cheap check)
    const box = searchBox();
    if (!box || box === searchBoxWatched) return;
    searchBoxWatched = box;
    let t = null;
    box.addEventListener('input', () => {
        clearTimeout(t);
        t = setTimeout(refreshSearchButtons, 150);
    });
}


export function makeAddButton(tag, className, words) {
    const btn = document.createElement(className === 'r34-add-btn' ? 'a' : 'button');
    if (btn.tagName === 'A') btn.href = '#';
    else btn.type = 'button';
    btn.className = className;
    btn.dataset.tag = tag;
    styleAddButton(btn, searchState(tag, words || searchWords()));
    btn.addEventListener('click', e => {
        e.preventDefault();
        e.stopPropagation();
        toggleTagInSearch(tag, e.shiftKey);
    });
    watchSearchBox();
    return btn;
}


// Full post page: "+" in every tag row, before the block button
export function addSearchButtons() {
    document.querySelectorAll('#tag-sidebar li[class*="tag-type-"]').forEach(row => {
        if (row.querySelector('.r34-add-btn')) return;
        const tag = getTagFromRow(row);
        if (!tag) return;
        const btn = makeAddButton(tag, 'r34-add-btn');
        const block = row.querySelector('.r34-block-btn');
        if (block) block.before(btn); else row.appendChild(btn);
    });
    // Show the search the post came from, so you see what you add to
    const box = searchBox();
    if (box && !box.value.trim()) {
        const q = currentSearch();
        if (q) setSearchBox(q);
    }
    refreshSearchButtons();
}
