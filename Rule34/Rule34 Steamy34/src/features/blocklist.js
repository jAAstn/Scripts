// features/blocklist.js – Blacklist: Cookie, Tag-Buttons, Zensur
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 8958–9244.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG } from '../core/settings.js';
import { getTagFromRow } from '../core/helpers.js';
// =====================================================================
//  4. BLOCKLIST BUTTON NEXT TO EVERY TAG
//  Uses the site's own blacklist (cookie "tag_blacklist", the same list
//  as "My Account > Options > Tag Blacklist").
// =====================================================================

const BL_COOKIE = 'tag_blacklist';


// The site stores the blacklist like PHP does: tags HTML-escaped
// (' -> &#039;), joined with "%20", and the whole thing URL-encoded
// again ("%2520" between tags). So: decode until no %xx is left, split
// on spaces, and turn &#039; etc. back into normal characters.
export function unescapeHtml(s) {
    return s.replace(/&#0*39;|&#x0*27;/gi, "'").replace(/&quot;/g, '"')
            .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}


export function escapeHtml(s) {
    return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}


// Parsed once per cookie value (it's read very often while rendering)
let blCacheRaw = null;

let blCacheList = [];


// Beta 3.7: a blacklist as long as you like. rule34 keeps it in ONE
// cookie, and browsers refuse cookies over about 4,000 characters - so
// the full list lives in steamy34's storage, the cookie gets as many
// tags as fit (rule34 hides those itself), and steamy34 hides the rest
// (hideExtraBlocklisted - since 3.8 every blacklisted tag - on rule34's own pages, hideBlocklisted on every
// page steamy34 loads). readBlocklist = the full list + anything the
// site put in the cookie on its own (e.g. after saving Options).
const BL_FULL_KEY = 'steamy34_bl_full';

export const BL_COOKIE_MAX = 4000; // characters, name included (browsers allow 4096)

let blFullCache = null;

let blFullAt = 0;


function readFullBlocklist() {
    if (blFullCache && Date.now() - blFullAt < 2000) return blFullCache;
    let v = null;
    try { v = GM_getValue(BL_FULL_KEY, null); } catch (e) {}
    blFullCache = Array.isArray(v) ? v.filter(t => typeof t === 'string' && t).map(unescapeHtml) : [];
    blFullAt = Date.now();
    return blFullCache;
}


export function readCookieBlocklist() {
    const m = document.cookie.match(new RegExp('(?:^|;\\s*)' + BL_COOKIE + '=([^;]*)'));
    if (!m) { blCacheRaw = ''; blCacheList = []; return []; }
    if (m[1] === blCacheRaw) return blCacheList.slice();
    blCacheRaw = m[1];
    blCacheList = parseBlocklist(m[1]);
    return blCacheList.slice();
}


// (Beta 3.8.1) Blocked stays blocked: the blacklist as a set to compare
// posts with - lower case, ' instead of &#039;, and rule34's short ratings
// (rating:e / q / s) as the posts write them (rating:explicit …)
const RATING_LONG = { e: 'explicit', q: 'questionable', s: 'safe', g: 'general' };


// (Beta 3.9.1) Muted tags: hidden like blacklisted ones, but only until a
// time - then they come back by themselves. steamy34 hides them itself
// (they never go into rule34's cookie).
// (Beta 3.10) Soft block: blacklisted tags you'd rather see blurred (with
// a Show button) than hidden. A post is only blurred when ALL its
// blacklisted tags are soft ones - any other one still hides it.
const SOFT_KEY = 'steamy34_bl_soft';

let softCache = null, softAt = 0;

export function getSoftTags() {
    if (softCache && Date.now() - softAt < 2000) return softCache;
    let v = [];
    try { v = GM_getValue(SOFT_KEY, []); } catch (e) {}
    softCache = new Set(Array.isArray(v) ? v.map(t => unescapeHtml(String(t)).toLowerCase()) : []);
    softAt = Date.now();
    return softCache;
}

export function setSoftTag(tag, on) {
    const s = new Set(getSoftTags());
    const k = unescapeHtml(String(tag)).toLowerCase();
    if (on) s.add(k); else s.delete(k);
    try { GM_setValue(SOFT_KEY, Array.from(s)); } catch (e) {}
    softCache = s; softAt = Date.now();
}

// the blacklisted tags a post has, and whether they only blur it
export function blockModeOf(hit, mutes) {
    if (!hit.length) return '';
    const soft = getSoftTags(), m = mutes || getMutes();
    return hit.every(t => soft.has(t) && !(t in m)) ? 'soft' : 'hide';
}


const MUTE_KEY = 'steamy34_muted';

export function getMutes() {
    let m = {};
    try { const v = GM_getValue(MUTE_KEY, {}); m = v && typeof v === 'object' ? v : {}; } catch (e) {}
    const now = Date.now();
    let changed = false;
    Object.keys(m).forEach(t => { if (!(m[t] > now)) { delete m[t]; changed = true; } });
    if (changed) { try { GM_setValue(MUTE_KEY, m); } catch (e) {} }
    return m;
}

export function muteTags(tags, ms) {
    const m = getMutes();
    const until = Date.now() + ms;
    tags.forEach(t => { const k = unescapeHtml(String(t)).toLowerCase().trim(); if (k) m[k] = until; });
    GM_setValue(MUTE_KEY, m);
}

export function unmuteTag(tag) {
    const m = getMutes();
    delete m[String(tag).toLowerCase()];
    GM_setValue(MUTE_KEY, m);
}


export function blockedTagSet() {
    const set = new Set(Object.keys(getMutes()));
    readBlocklist().forEach(t => {
        let k = unescapeHtml(String(t)).toLowerCase().trim();
        if (!k) return;
        const r = k.match(/^rating:([eqsg])$/);
        if (r) k = 'rating:' + RATING_LONG[r[1]];
        set.add(k);
    });
    return set;
}

// The blacklisted tags a post has (tags: a list, or the words of a thumbnail)
export function blockedTagsOf(tags, set) {
    const s = set || blockedTagSet();
    if (!s.size) return [];
    return Array.from(new Set((Array.isArray(tags) ? tags : String(tags).split(/\s+/))
        .map(t => unescapeHtml(String(t)).toLowerCase()).filter(t => t && s.has(t))));
}


// (read very often while rendering: the merged list is kept until the
// cookie or the stored list changes)
let blMergeKey = null, blMergeFull = null, blMergeList = [];

export function readBlocklist() {
    const cookie = readCookieBlocklist();
    const full = readFullBlocklist();
    if (!full.length) return cookie;
    if (blMergeFull === full && blMergeKey === blCacheRaw) return blMergeList.slice();
    const seen = new Set(full.map(t => t.toLowerCase()));
    blMergeList = full.concat(cookie.filter(t => looksLikeTag(t) && !seen.has(t.toLowerCase())));
    blMergeFull = full;
    blMergeKey = blCacheRaw;
    return blMergeList.slice();
}


// The tags that fit into rule34's cookie (the rest: steamy34 hides them)
const blCookieValue = list => encodeURIComponent(list.map(escapeHtml).join('%20'));

export function blCookieFit(list) {
    const fit = [];
    let len = BL_COOKIE.length + 1;
    list.forEach(t => {
        const add = encodeURIComponent(escapeHtml(t)).length + (fit.length ? 5 : 0); // ("%2520" between tags)
        if (len + add <= BL_COOKIE_MAX) { fit.push(t); len += add; }
    });
    return fit;
}


function parseBlocklist(cookieValue) {
    let raw = cookieValue.replace(/\+/g, ' ');
    for (let i = 0; i < 4 && /%[0-9a-f]{2}/i.test(raw); i++) {
        try { raw = decodeURIComponent(raw); } catch (e) { break; }
    }
    const seen = new Set();
    return raw.split(/\s+/).map(unescapeHtml).filter(t => {
        const k = t.toLowerCase();
        if (!t || seen.has(k)) return false;
        seen.add(k);
        return true;
    });
}


// When each tag was blacklisted (the site's cookie has no dates), for
// "Recently blacklisted" and sorting in the blacklist window
export const BL_TIMES_KEY = 'steamy34_bltimes';


export function getBlTimes() {
    try {
        const v = GM_getValue(BL_TIMES_KEY, {});
        return v && typeof v === 'object' ? v : {};
    } catch (e) { return {}; }
}


// quiet: tags taken over from elsewhere (the account) - no "blacklisted now" date
export function writeBlocklist(list, quiet) {
    const before = new Set(readBlocklist().map(t => t.toLowerCase()));
    // The full list in steamy34's storage, what fits into the cookie -
    // in the same format the site itself writes (see readBlocklist)
    const seen = new Set();
    list = list.map(t => unescapeHtml(String(t || ''))).filter(t => t && !seen.has(t.toLowerCase()) && seen.add(t.toLowerCase()));
    try { GM_setValue(BL_FULL_KEY, list); blFullCache = list.slice(); blFullAt = Date.now(); } catch (e) {}
    const maxAge = 60 * 60 * 24 * 365 * 5; // 5 years
    document.cookie = `${BL_COOKIE}=${blCookieValue(blCookieFit(list))}; path=/; max-age=${maxAge}; SameSite=Lax`;
    try {
        const times = getBlTimes();
        const now = Date.now();
        const lower = new Set(list.map(t => t.toLowerCase()));
        if (!quiet) lower.forEach(k => { if (!before.has(k) && !times[k]) times[k] = now; });
        Object.keys(times).forEach(k => { if (!lower.has(k)) delete times[k]; });
        GM_setValue(BL_TIMES_KEY, times);
    } catch (e) {}
    // Keep the sidebar "Blacklist · N tags" button up to date
    const count = document.querySelector('.s34-blbtn-count');
    if (count) count.textContent = list.length === 1 ? '1 tag' : list.length + ' tags';
}


// A real tag: no spaces, no leftover %-codes or HTML bits, not absurdly long
function looksLikeTag(t) {
    return typeof t === 'string' && /^[^\s%<>"]{1,150}$/.test(t);
}


// (Beta 3.8.3) rule34 now uses the blacklist cookie on its server, inside
// every search - a damaged cookie made searches come back empty ("Nobody
// here but us chickens!"), seen on a phone after reloading during a
// Cloudflare check. On every page steamy34 compares the cookie with the
// list and writes it fresh when it's damaged, missing or out of step.
export let blCookieRepaired = '';

export function repairBlacklistCookie() {
    let stored = null;
    try { stored = GM_getValue(BL_FULL_KEY, null); } catch (e) {}
    if (Array.isArray(stored) && stored.some(t => typeof t === 'string' && /&(#0*39|#x0*27|amp|quot|lt|gt);/i.test(t))) {
        console.log('[steamy34] Blacklist: tag names with "&#039;" cleaned up.');
        writeBlocklist(stored, true); // (writeBlocklist stores the real names)
    }
    const full = readFullBlocklist();
    if (!full.length) return;
    const m = document.cookie.match(new RegExp('(?:^|;\\s*)' + BL_COOKIE + '=([^;]*)'));
    const raw = m ? m[1] : null;
    const cookieTags = raw === null ? [] : parseBlocklist(raw);
    const damaged = cookieTags.some(t => !looksLikeTag(t));
    const seen = new Set(full.map(t => t.toLowerCase()));
    const merged = full.concat(cookieTags.filter(t => looksLikeTag(t) && !seen.has(t.toLowerCase()) && seen.add(t.toLowerCase())));
    const want = blCookieValue(blCookieFit(merged));
    if (raw === want) return;
    blCookieRepaired = raw === null ? 'missing' : damaged ? 'damaged' : 'out of step';
    console.log('[steamy34] rule34\'s blacklist cookie was ' + blCookieRepaired + ' – written fresh.');
    writeBlocklist(merged, true);
}


export function isBlocked(tag) {
    return readBlocklist().some(t => t.toLowerCase() === tag.toLowerCase());
}


export function toggleBlock(tag) {
    let list = readBlocklist();
    const lower = tag.toLowerCase();
    const blocked = list.some(t => t.toLowerCase() === lower);

    if (blocked) {
        list = list.filter(t => t.toLowerCase() !== lower);
    } else {
        list.push(tag);
    }
    writeBlocklist(list);
    console.log(`[steamy34] ${blocked ? 'Removed from the blacklist' : 'Blacklisted'}: ${tag}`);
    return !blocked;
}


export function styleButton(btn, blocked) {
    btn.textContent = blocked ? '↺' : '⊘'; // ↺ unblock / ⊘ block
    btn.title = blocked ? 'Blacklisted - click to remove from the blacklist'
                        : 'Add to blacklist';
    btn.classList.toggle('blocked', blocked);
    const row = btn.closest('li');
    if (row) row.classList.toggle('s34-li-blocked', blocked); // crossed-out tag
}


export function addBlocklistButtons() {
    document.querySelectorAll('#tag-sidebar li[class*="tag-type-"]').forEach(row => {
        if (row.querySelector('.r34-block-btn')) return;

        const tag = getTagFromRow(row);
        if (!tag) return;

        const btn = document.createElement('a');
        btn.href = '#';
        btn.className = 'r34-block-btn';
        styleButton(btn, isBlocked(tag));

        btn.addEventListener('click', e => {
            e.preventDefault();
            e.stopPropagation();
            const nowBlocked = toggleBlock(tag);
            styleButton(btn, nowBlocked);
            if (CONFIG.reloadAfterBlock) location.reload();
        });

        // At the end of the tag, like on the thumbnail chips
        row.appendChild(btn);
        styleButton(btn, isBlocked(tag)); // again, now that it's in the row
    });
}
