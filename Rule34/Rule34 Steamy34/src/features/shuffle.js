// features/shuffle.js – Mischen und Suchen in Sammlungen und Favoriten
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 20188–20353.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { postPageUrl, thumbOrPlaceholder } from '../ui/windows.js';
import { openPopup } from '../ui/popup.js';
import { blockedTagSet, blockedTagsOf } from './blocklist.js';
import { orGroupTags, splitQuery } from './search-syntax.js';
import { coverBlockedTile, getCollections, uncoverTile } from './collections.js';
// =====================================================================
//  SHUFFLE + SEARCH for collections and your favourites (3.27, a wish
//  from a Sleazy Fork review)
//  - The search runs on this device, over the tags saved with each post:
//    every word has to match, "-word" leaves out, * and "( a ~ b )" work
//    like in rule34's search, a number finds the post number.
//  - Shuffle is only a way to look at a list: your own order in a
//    collection is never touched. ← / → in the popup follow the mix.
//  - rule34's cheat sheet knows no search for favourites, but its
//    favourites pages carry every post's tags: steamy34 reads your list
//    once, page after page with a pause in between, remembers it
//    (steamy34_favindex) and later only reads what's new.
// =====================================================================

// ---- What you typed → a test for a post ----
// A word matches where a word inside a tag starts: "croft" finds
// lara_croft, "girl" finds 1girl, "man" doesn't find woman.
function wordTest(word) {
    const w = word.replace(/^#/, '');
    if (!w) return null;
    const re = new RegExp('(^|[^\\p{L}])' + w.split('*').map(x => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('\\S*'), 'u');
    const num = /^\d+$/.test(w);
    return (tags, id) => (num && String(id).startsWith(w)) || (word[0] !== '#' && re.test(tags));
}

export function postSearch(query) {
    const terms = splitQuery(String(query || '').toLowerCase().replace(/,/g, ' ')).map(t => {
        const not = /^-./.test(t);
        const any = orGroupTags(not ? t.slice(1) : t).filter(x => /[\p{L}\p{N}]/u.test(x)).map(wordTest).filter(Boolean);
        return any.length ? { not, any } : null;
    }).filter(Boolean);
    if (!terms.length) return null; // nothing to look for = everything
    return (tags, id) => {
        const text = ' ' + String(tags || '').toLowerCase() + ' ';
        return terms.every(t => t.any.some(f => f(text, id)) !== t.not);
    };
}


// ---- The mix: each post keeps its place until you shuffle again ----
// (a removed post or a new cover must not deal the cards anew)
const shuffleRanks = new Map(); // list key → Map(post id → place)

export function newShuffle(key) { shuffleRanks.delete(key); }

export function shuffledPosts(posts, key) {
    let ranks = shuffleRanks.get(key);
    if (!ranks) shuffleRanks.set(key, ranks = new Map());
    const from = ranks.size; // posts that come in later go behind the ones you see already
    posts.forEach(p => { const id = String(p.id); if (!ranks.has(id)) ranks.set(id, from + Math.random()); });
    return posts.slice().sort((a, b) => ranks.get(String(a.id)) - ranks.get(String(b.id)));
}


// ---- The row with the search field (and Shuffle) in a window ----
// onSearch may build the window anew: the typing goes on in the new field
export function buildFindRow({ value, placeholder, onSearch, shuffled, onShuffle }) {
    const row = document.createElement('div');
    row.className = 's34-win-tools s34-find';
    const input = document.createElement('input');
    input.type = 'search';
    input.className = 's34-dlw-filter s34-find-in';
    input.placeholder = placeholder;
    input.autocomplete = 'off';
    input.spellcheck = false;
    input.value = value || '';
    input.setAttribute('aria-label', placeholder);
    let timer = null, last = input.value;
    input.addEventListener('keydown', e => e.stopPropagation());
    input.addEventListener('input', e => {
        if (e.isComposing) return;
        clearTimeout(timer);
        timer = setTimeout(() => {
            if (!input.isConnected || input.value === last) return;
            last = input.value;
            const root = input.closest('.s34-win-body');
            const had = document.activeElement === input, at = input.selectionStart;
            onSearch(input.value);
            const now = root && root.querySelector('.s34-find-in');
            if (had && now && now !== input) { now.focus(); try { now.setSelectionRange(at, at); } catch (err) {} }
        }, 250);
    });
    row.appendChild(input);
    if (onShuffle) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 's34-find-shuffle';
        b.textContent = shuffled ? '🔀 Shuffle again' : '🔀 Shuffle';
        b.title = shuffled ? 'A new mix' : 'Show the posts in random order – the popup follows it, your own order stays as it is';
        b.addEventListener('click', onShuffle);
        row.appendChild(b);
    }
    return row;
}


// ---- Tiles for a list of posts, a part at a time ----
// posts: { id, thumb, tags, video } – the popup goes through all of them
const FIND_PART = 60;

function buildPostTiles(w, posts, { caption, covered }) {
    const box = document.createElement('div');
    box.className = 's34-find-res';
    const tiles = document.createElement('div');
    tiles.className = 's34-tiles';
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 's34-win-more';
    box.append(tiles, more);
    const proxies = [];
    const popupPosts = { thumbs: () => proxies, state: () => (proxies.length < posts.length ? 'more' : 'done'), more: () => add() };
    const blSet = blockedTagSet();
    function add() {
        posts.slice(proxies.length, proxies.length + FIND_PART).forEach(p => {
            const s = document.createElement('span');
            s.className = 'thumb';
            s.innerHTML = '<a></a>';
            s.firstChild.href = postPageUrl(p.id);
            const im = new Image();
            im.alt = '';
            if (p.thumb) im.src = p.thumb;
            if (p.tags) im.dataset.s34Tags = p.tags;
            if (typeof p.video === 'boolean') { if (p.video) im.className = 'webm-thumb'; }
            else s.dataset.s34TypeUnknown = '1';
            s.firstChild.appendChild(im);
            proxies.push(s);

            const tile = document.createElement('div');
            tile.className = 's34-tile';
            const link = document.createElement('a');
            link.href = postPageUrl(p.id);
            link.target = '_blank';
            link.rel = 'noopener';
            link.title = 'Open the post (Ctrl + click: the post page in a new tab)';
            link.addEventListener('click', e => {
                if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
                e.preventDefault();
                w.overlay.classList.add('s34-under-popup');
                openPopup(s, popupPosts);
            });
            link.appendChild(thumbOrPlaceholder(p.thumb, p.id));
            const cap = document.createElement('div');
            cap.className = 's34-tile-cap';
            cap.innerHTML = '<div class="s34-tile-title"></div><div class="s34-tile-sub"></div>';
            cap.firstChild.textContent = '#' + p.id;
            cap.lastChild.textContent = caption ? caption(p) : '';
            tile.append(link, cap);
            const id = String(p.id);
            const hit = p.tags ? blockedTagsOf(p.tags, blSet) : [];
            if (hit.length && !covered.all && !covered.shown.has(id)) coverBlockedTile(tile, link, hit, () => { covered.shown.add(id); uncoverTile(tile); });
            tiles.appendChild(tile);
        });
        more.hidden = proxies.length >= posts.length;
        more.textContent = `Show more (${posts.length - proxies.length} left)`;
    }
    more.addEventListener('click', add);
    add();
    return box;
}

export function findNothing(query) {
    const e = document.createElement('div');
    e.className = 's34-win-empty';
    e.textContent = 'Nothing matches "' + query.trim() + '".';
    return e;
}

// Posts saved without tags (e.g. imported links) can't be found by a word
export function noTagsNote(n) {
    const e = document.createElement('div');
    e.className = 's34-win-note s34-find-notags';
    e.textContent = `${n} post${n === 1 ? ' was' : 's were'} saved without tags – only the post number finds ${n === 1 ? 'it' : 'them'}.`;
    return e;
}


// ---- Search in all collections (the Collections page) ----
export function collectionResults(w, query, covered, tagsOf) {
    const test = postSearch(query);
    const found = new Map();
    let noTags = 0;
    getCollections().forEach(c => c.posts.forEach(p => {
        const id = String(p.id);
        const have = found.get(id);
        if (have) { if (!have.cols.includes(c.name)) have.cols.push(c.name); return; }
        const tags = tagsOf(p);
        if (!tags) noTags++;
        found.set(id, { id: p.id, thumb: p.thumb, tags, video: p.video, cols: [c.name] });
    }));
    const posts = Array.from(found.values()).filter(p => !test || test(p.tags, p.id));
    const box = posts.length ? buildPostTiles(w, posts, { caption: p => p.cols.join(', '), covered }) : findNothing(query);
    return { n: posts.length, box, noTags };
}
