// ─────────────────────────────────────────────────────────────────────────────
//  features/search/query.js
//  Search query model: read, build, apply, pins, filters, history.
// ─────────────────────────────────────────────────────────────────────────────
import { isPostView, params } from '../../config/page.js';
import { thumbPostId } from '../downloads/track.js';
import { feedFromHash } from '../following.js';
import { prettyTag } from '../tag-bars.js';
import { showToast } from '../../lib/dom.js';
import { getTagFromRow, tagsFromUrl } from '../../lib/site.js';
import { getStoredList } from '../../lib/storage.js';

const LAST_SEARCH_KEY = 'steamy34_lastsearch';

function searchBox() {
	return document.querySelector('textarea.s34-search, .sidebar input[name="tags"], input[name="tags"]');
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

function rememberSearch() {
	if (isPostView) return;
	const t = tagsFromUrl(location.href);
	if (t) {
		GM_setValue(LAST_SEARCH_KEY, t);
		addToHistory(t); // for "Recent" in the search box
	}
}

function setSearchBox(query) {
	const box = searchBox();
	if (!box) return;
	box.value = query;
	box.dispatchEvent(new Event('input', { bubbles: true })); // grow + sync
}

function runSearch(query) {
	GM_setValue(LAST_SEARCH_KEY, query);
	location.href = 'index.php?page=post&s=list&tags=' + encodeURIComponent(withPins(query));
}

function searchWords() {
	return currentSearch().split(/\s+/).filter(Boolean);
}

// 'in' = tag is in the search, 'out' = excluded (-tag), '' = not there
function searchState(tag, words = searchWords()) {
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
function toggleTagInSearch(tag, exclude) {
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

function refreshSearchButtons() {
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

function makeAddButton(tag, className, words) {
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
function addSearchButtons() {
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

const HISTORY_KEY = 'steamy34_history';

const SAVED_KEY = 'steamy34_saved';

const FAVTAGS_KEY = 'steamy34_favtags';

const HISTORY_MAX = 15;

function addToHistory(q) {
	q = (q || '').trim().replace(/\s+/g, ' ');
	if (!q) return;
	// "3d lara_croft" and "lara_croft 3d" are the same search
	const same = x => normalizeQuery(x) === normalizeQuery(q);
	const list = getStoredList(HISTORY_KEY).filter(x => !same(x));
	list.unshift(q);
	GM_setValue(HISTORY_KEY, list.slice(0, HISTORY_MAX));
}

const SEARCH_FILTERS = [
	{ key: 'score', label: 'Score', options: [
		['', 'Any'], ['50', '≥ 50'], ['100', '≥ 100'], ['250', '≥ 250'],
		['500', '≥ 500'], ['1000', '≥ 1000'], ['custom', 'Custom…']] },
	{ key: 'res', label: 'Size', options: [
		['', 'Any'], ['720', '720p+'], ['1080', '1080p+'], ['1440', '1440p+'],
		['2160', '4K'], ['custom', 'Custom…']] },
	{ key: 'sort', label: 'Sort', options: [
		['', 'Newest'], ['sort:score:desc', 'Top score'], ['sort:id:asc', 'Oldest'],
		['sort:random', 'Random']] },
	{ key: 'type', label: 'Type', options: [
		['', 'All'], ['video', 'Videos'], ['animated', 'Animated'], ['image', 'Images']] },
	{ key: 'rating', label: 'Rating', options: [
		['', 'Any'], ['rating:safe', 'Safe'], ['rating:questionable', 'Questionable'],
		['rating:explicit', 'Explicit'], ['-rating:explicit', 'Not explicit']] }
];

const TYPE_FILTER_TERMS = {
	video: ['video'],
	animated: ['animated', '-video'],
	image: ['-video', '-animated']
};

// Split a search into tag chips and filter settings
function parseQuery(q) {
	const f = { score: '', scoreOp: '>=', res: '', sort: '', type: '', rating: '' };
	let rest = [];
	let h = null, w = null;
	for (const word of (q || '').split(/\s+/).filter(Boolean)) {
		const lw = word.toLowerCase();
		let m;
		if (!f.score && (m = lw.match(/^score:(>=?)(\d+)$/))) { f.scoreOp = m[1]; f.score = m[2]; continue; }
		if (!f.sort && lw.startsWith('sort:')) { f.sort = lw; continue; }
		if (!f.rating && /^-?rating:[a-z]+$/.test(lw)) { f.rating = lw; continue; }
		if (h === null && (m = lw.match(/^height:>=(\d+)$/))) { h = m[1]; continue; }
		if (w === null && (m = lw.match(/^width:>=(\d+)$/))) { w = m[1]; continue; }
		rest.push(word);
	}
	// Size = "both sides at least N" (works for portrait and landscape)
	if (h !== null && h === w) f.res = h;
	else {
		if (h !== null) rest.push('height:>=' + h);
		if (w !== null) rest.push('width:>=' + w);
	}
	for (const [type, terms] of [['image', TYPE_FILTER_TERMS.image],
								 ['animated', TYPE_FILTER_TERMS.animated],
								 ['video', TYPE_FILTER_TERMS.video]]) {
		const lower = rest.map(x => x.toLowerCase());
		if (terms.every(t => lower.includes(t))) {
			f.type = type;
			rest = rest.filter(x => !terms.includes(x.toLowerCase()));
			break;
		}
	}
	return { terms: rest, f };
}

function filterTerms(f) {
	const out = [];
	if (f.score) out.push('score:' + f.scoreOp + f.score);
	if (f.res) out.push('height:>=' + f.res, 'width:>=' + f.res);
	if (f.sort) out.push(f.sort);
	if (f.type) out.push(...TYPE_FILTER_TERMS[f.type]);
	if (f.rating) out.push(f.rating);
	return out;
}

// ---- Pinned filters: kept for every new search ----
// { score: '100', scoreOp: '>=', res: '1080', sort: 'sort:score:desc', type: 'video' }
const PINS_KEY = 'steamy34_pinned';

function getPins() {
	try {
		const v = GM_getValue(PINS_KEY, {});
		return v && typeof v === 'object' ? v : {};
	} catch (e) { return {}; }
}

function setPins(p) { GM_setValue(PINS_KEY, p); }

// Pinned filters fill in whatever a search doesn't set itself
// (a search that has its own score / size / ... keeps it)
function withPins(q) {
	const pins = getPins();
	const keys = SEARCH_FILTERS.map(d => d.key).filter(k => pins[k]);
	if (!keys.length) return q;
	const parsed = parseQuery(q || '');
	let changed = false;
	keys.forEach(k => {
		if (parsed.f[k]) return;
		parsed.f[k] = pins[k];
		if (k === 'score') parsed.f.scoreOp = pins.scoreOp || '>=';
		changed = true;
	});
	return changed ? parsed.terms.concat(filterTerms(parsed.f)).join(' ') : q;
}

// Links to a search (tags, favourite tags, the site's own links…) get the
// pinned filters added right before they're followed
function addPinsToLink(e) {
	const a = e.target && e.target.closest && e.target.closest('a[href]');
	if (!a) return;
	let u;
	try { u = new URL(a.href, location.href); } catch (err) { return; }
	if (u.origin !== location.origin || u.searchParams.get('page') !== 'post' ||
		u.searchParams.get('s') !== 'list' || u.searchParams.get('pid')) return; // page 2, 3… stay as they are
	const q = (u.searchParams.get('tags') || '').trim();
	const next = withPins(q === 'all' ? '' : q);
	if (next === q) return;
	u.searchParams.set('tags', next);
	a.href = u.href;
}

// ---- Helpers for searches (Recent, Continue, Following visits) ----
function normalizeQuery(q) {
	return String(q || '').toLowerCase().split(/\s+/).filter(Boolean).sort().join(' ');
}

function pageMaxPostId(root = document) {
	let max = 0;
	root.querySelectorAll('span.thumb').forEach(t => {
		const n = parseInt(thumbPostId(t), 10);
		if (n > max) max = n;
	});
	return max;
}

function onFirstResultsPage() {
	return !isPostView && !(parseInt(params.get('pid') || '0', 10) > 0);
}


// Top-level code from the original script, kept in its original order.
export function installSearchPins() {
document.addEventListener('mousedown', addPinsToLink, true);

document.addEventListener('click', addPinsToLink, true);

// Arrived at a search some other way (bookmark, the site's menu…) without
// the pinned filters? Add them right away - once, never in a loop.
(function applyPinsOnArrival() {
	if (isPostView || params.get('page') !== 'post' || params.get('s') !== 'list' || params.get('pid')) return;
	if (feedFromHash(location.hash)) return; // an old Following page: opens the Following window instead
	const q = (params.get('tags') || '').trim();
	const next = withPins(q === 'all' ? '' : q);
	if (next === q) return;
	const target = location.pathname + '?page=post&s=list&tags=' + encodeURIComponent(next);
	try {
		if (sessionStorage.getItem('s34_pin_redirect') === target) return; // already tried
		sessionStorage.setItem('s34_pin_redirect', target);
	} catch (e) { return; }
	location.replace(target);
})();
}

export { LAST_SEARCH_KEY, searchBox, currentSearch, rememberSearch, setSearchBox, runSearch, searchWords, searchState, applySearch, toggleTagInSearch, styleAddButton, refreshSearchButtons, searchBoxWatched, watchSearchBox, makeAddButton, addSearchButtons, HISTORY_KEY, SAVED_KEY, FAVTAGS_KEY, HISTORY_MAX, addToHistory, SEARCH_FILTERS, TYPE_FILTER_TERMS, parseQuery, filterTerms, PINS_KEY, getPins, setPins, withPins, addPinsToLink, normalizeQuery, pageMaxPostId, onFirstResultsPage };
