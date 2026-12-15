// features/site-menu.js – Seiten-Menü, Cookies, Video-Server
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 23658–23965.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG, isPhoneLayout, onReady, params, saveSettingsNow } from '../core/settings.js';
import { getFollowing, makeFollowButton } from './following.js';
import { SPLASH_SVG } from './collections-sync.js';
// =====================================================================
//  MY ACCOUNT & OPTIONS in steamy34's look (Beta 3.7)
//  My Account: only a redesign - the site's own links as tiles, rule34's
//  pages on top, password / two-factor / e-mail below (no steamy34 extras
//  there: the user's wish - it's rule34's page).
//  Options: the site's form, sorted into four groups with a small menu:
//  Filtering (steamy34's Blacklist panel, inline - see 25), Display, Video
//  server, Account & API. The site's own fields are MOVED into the new
//  layout (never copied), so its Save button sends exactly what it always
//  did. Anything the site adds later lands in "More" as it is.
//  The API key field stays folded away: steamy34 never reads it.
//  Setting accountPages (Look & feel); off = the site's own pages.
//
//  Also here, on every page: rule34's own theme cookie follows the colour
//  mode (matchSiteTheme), the video server (videoServer, same cookies as
//  the site's "Preferred CDN location") and the site's own suggestion
//  list on / off (siteSuggestions - it's kept in the site's localStorage).
// =====================================================================
const ACC_SVG = {
    user: '<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"/><path d="M4.5 20.5c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5"/>',
    mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="M3.5 7l8.5 6 8.5-6"/>',
    heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z"/>',
    sliders: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2.5 2.5M14 9l2 2"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.6-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.9-7.5-9.5V6z"/><path d="M9 12l2 2 4-4"/>',
    at: '<circle cx="12" cy="12" r="3.5"/><path d="M15.5 12v1.5a2.5 2.5 0 0 0 5 0V12a8.5 8.5 0 1 0-3.4 6.8"/>',
    out: '<path d="M14 4h4.5A1.5 1.5 0 0 1 20 5.5v13a1.5 1.5 0 0 1-1.5 1.5H14"/><path d="M10 16l-4-4 4-4M6 12h10"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'
};

export const accIcon = name => `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${ACC_SVG[name] || ACC_SVG.link}</svg>`;


// ---- (Beta 3.9.3) rule34's other pages in steamy34's look ----
// Artists, Wiki, Aliases, iCame Top 100: calmer tables in the colour mode's
// own colours (so White / Dark / OLED all work), plus a few helpers. Every
// site link and form stays as it is. Setting sitePages.
const SITE_PAGE = (params.get('page') || '').toLowerCase();


// ---- (Beta 3.9.2) The top menu stays put on your favourites ----
// rule34 switches to the "My Account" tab there, so the Posts row (Video,
// Upload, … My Favorites, Random …) disappears. steamy34 keeps the Posts
// tab and its row, with My Favorites highlighted. The row is remembered
// from the last posts page (it has your own favourites link).
const POSTS_ROW_KEY = 'steamy34_posts_row';

function rememberPostsRow() {
    const sub = document.querySelector('#subnavbar');
    if (!sub || params.get('page') !== 'post' || !sub.querySelector('a[href*="page=favorites"]')) return;
    try { GM_setValue(POSTS_ROW_KEY, sub.innerHTML); } catch (e) {}
}

function keepPostsMenuOnFavourites() {
    if (params.get('page') !== 'favorites') return;
    const nav = document.querySelector('#navbar');
    if (!nav) return;
    let sub = document.querySelector('#subnavbar');
    if (!sub) {
        // (rule34's favourites page has no second row at all)
        sub = document.createElement('ul');
        sub.className = 'flat-list';
        sub.id = 'subnavbar';
        nav.after(sub);
    }
    let row = '';
    try { row = GM_getValue(POSTS_ROW_KEY, ''); } catch (e) {}
    if (!row) return;
    const postsLi = Array.from(nav.querySelectorAll('li')).find(li => li.querySelector('a[href*="page=post"][href*="s=list"]'));
    if (!postsLi) return;
    nav.querySelectorAll('li.current-page').forEach(li => li.classList.remove('current-page'));
    postsLi.classList.add('current-page');
    sub.innerHTML = row;
    const fav = sub.querySelector('a[href*="page=favorites"]');
    if (fav) fav.closest('li').classList.add('s34-sub-current');
}

// The page you're on, marked in the second row (rule34 doesn't): the link
// whose page / s (and tags, if it has any) match this address
function markCurrentSubnav() {
    const sub = document.querySelector('#subnavbar');
    if (!sub) return;
    const here = new URL(location.href);
    const want = k => (here.searchParams.get(k) || '').toLowerCase();
    let best = null, bestScore = 0;
    sub.querySelectorAll('li a[href]').forEach(a => {
        if (/#/.test(a.getAttribute('href'))) return; // ((4.0) a click-only link - a pool's Delete - isn't this page)
        let u;
        try { u = new URL(a.getAttribute('href'), location.href); } catch (e) { return; }
        if (u.origin !== here.origin) return;
        const page = (u.searchParams.get('page') || '').toLowerCase(), s = (u.searchParams.get('s') || '').toLowerCase(), tags = (u.searchParams.get('tags') || '').toLowerCase();
        if (!page || page !== want('page')) return;
        if (s && s !== want('s')) return;
        if (tags && tags !== want('tags').trim()) return;
        const score = 1 + (s ? 1 : 0) + (tags ? 1 : 0);
        if (score > bestScore) { best = a; bestScore = score; }
    });
    if (best && bestScore > 1) best.closest('li').classList.add('s34-sub-current');
}


// ---- rule34's own cookies, written the way the site writes them ----
export function readSiteCookie(name) {
    const m = document.cookie.match(new RegExp('(?:^|;\\s*)' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '=([^;]*)'));
    if (!m) return null;
    try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
}

function writeSiteCookie(name, value) {
    const until = new Date(Date.now() + 365 * 20 * 864e5).toUTCString(); // (the site's own: about 20 years)
    document.cookie = `${name}=${value}; expires=${until}; path=/`;
}

function removeSiteCookie(name) {
    document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}


// "Preferred CDN location": the same four cookies the site's Options set
export const VIDEO_SERVERS = {
    default: { label: 'Default' },
    eu:   { label: 'EU', loc: 'EU', vid: 'https://ws-cdn-video.rule34.xxx/', img: 'https://wimg.rule34.xxx/', thumb: 'https://wimg.rule34.xxx/' },
    cusa: { label: 'Central USA', loc: 'Central USA', vid: 'https://uswebm.rule34.xxx/', img: 'https://wimg.rule34.xxx/', thumb: 'https://us.rule34.xxx/' },
    eusa: { label: 'East USA', loc: 'East USA', vid: 'https://nymp4.rule34.xxx/', img: 'https://wimg.rule34.xxx/', thumb: 'https://us.rule34.xxx/' },
    wusa: { label: 'West USA', loc: 'West USA', vid: 'https://ahrimp4.rule34.xxx/', img: 'https://wimg.rule34.xxx/', thumb: 'https://us.rule34.xxx/' },
    api:  { label: 'API-CDN', loc: 'API-CDN', vid: 'https://api-cdn-mp4.rule34.xxx/', img: 'https://api-cdn.rule34.xxx/', thumb: 'https://api-cdn.rule34.xxx/' }
};

const VS_APPLIED_KEY = 'steamy34_vserver_applied'; // the server steamy34 last put in the cookies


function videoServerFromCookie() {
    const loc = readSiteCookie('domain_override_location');
    return Object.keys(VIDEO_SERVERS).find(k => loc && VIDEO_SERVERS[k].loc === loc) || 'default';
}

export function writeVideoServer(key) {
    const s = VIDEO_SERVERS[key] || VIDEO_SERVERS.default;
    if (!s.loc) ['vid_domain_override', 'img_domain_override', 'domain_override_location', 'thumb_domain_override'].forEach(removeSiteCookie);
    else {
        writeSiteCookie('vid_domain_override', s.vid);
        writeSiteCookie('img_domain_override', s.img);
        writeSiteCookie('domain_override_location', s.loc);
        writeSiteCookie('thumb_domain_override', s.thumb);
    }
    try { GM_setValue(VS_APPLIED_KEY, key); } catch (e) {}
}

// Changed in steamy34's settings -> into the cookies. Changed on the site
// (its Options) -> steamy34's setting follows. The first time, steamy34
// takes over whatever the site has.
function syncVideoServer() {
    let applied;
    try { applied = GM_getValue(VS_APPLIED_KEY, null); } catch (e) { return; }
    const site = videoServerFromCookie();
    if (applied === null || (applied === CONFIG.videoServer && site !== applied)) {
        try { GM_setValue(VS_APPLIED_KEY, site); } catch (e) {}
        if (CONFIG.videoServer !== site) saveSettingsNow({ videoServer: site });
        return;
    }
    if (applied !== CONFIG.videoServer) writeVideoServer(CONFIG.videoServer);
}


function syncSiteSwitches() {
    // rule34's theme cookie follows the colour mode (pages arrive dark - no white flash)
    if (CONFIG.matchSiteTheme) {
        const want = CONFIG.theme === 'white' ? 'light' : 'dark';
        if (readSiteCookie('theme') !== want) writeSiteCookie('theme', want);
    }
    // the site's own suggestion list (it reads this itself)
    try {
        const want = CONFIG.siteSuggestions ? 'true' : 'false';
        if (localStorage.getItem('doAutocomplete') !== want) localStorage.setItem('doAutocomplete', want);
    } catch (e) {}
    syncVideoServer();
}

// Startcode: läuft beim Import von src/init.js (im Original an dieser Stelle
// im IIFE-Rumpf, in derselben Reihenfolge).
export function mount() {
    if (CONFIG.sitePages && ['artist', 'wiki', 'alias', 'icame'].includes(SITE_PAGE) && !isPhoneLayout()) {
        document.documentElement.classList.add('s34-pg', 's34-pg-' + SITE_PAGE);
        const st = document.createElement('style');
        st.id = 's34-site-pages';
        st.textContent = `
            html.s34-pg table.highlightable { border-collapse: separate !important; border-spacing: 0 6px !important; width: 100% !important; max-width: 1100px; }
            html.s34-pg table.highlightable tr.tableheader th, html.s34-pg table.highlightable thead th { text-align: left; padding: 4px 14px !important; font: 600 11px/1.2 system-ui, sans-serif; text-transform: uppercase; letter-spacing: 1px; color: var(--s34-muted, #999) !important; background: none !important; border: 0 !important; }
            html.s34-pg table.highlightable tr:not(.tableheader) td { padding: 10px 14px !important; background: var(--s34-panel, #1c1c20) !important; border-top: 1px solid var(--s34-border, #33333b) !important; border-bottom: 1px solid var(--s34-border, #33333b) !important; vertical-align: middle; }
            html.s34-pg table.highlightable tr:not(.tableheader) td:first-child { border-left: 1px solid var(--s34-border, #33333b) !important; border-radius: 10px 0 0 10px; }
            html.s34-pg table.highlightable tr:not(.tableheader) td:last-child { border-right: 1px solid var(--s34-border, #33333b) !important; border-radius: 0 10px 10px 0; }
            html.s34-pg table.highlightable tr:not(.tableheader):hover td { background: var(--s34-panel-2, #24242a) !important; }
            html.s34-pg table.highlightable a { text-decoration: none !important; }
            html.s34-pg-artist table.highlightable td:nth-child(2) a { font-size: 15px; font-weight: 700; }
            html.s34-pg-artist table.highlightable td:first-child { width: 96px; white-space: nowrap; }
            html.s34-pg-artist table.highlightable td:first-child a, html.s34-pg-artist .s34-pg-off { display: inline-block; min-width: 18px; margin-right: 3px; padding: 1px 6px; border-radius: 6px; border: 1px solid var(--s34-border, #33333b); font-size: 11px; text-align: center; }
            html.s34-pg-artist .s34-pg-off { opacity: .35; cursor: default; }
            html.s34-pg-artist .s34-pg-bell { margin-left: 8px; vertical-align: middle; }
            html.s34-pg-alias table.highlightable td:first-child::after { content: '→'; float: right; opacity: .5; font-weight: 700; }
            html.s34-pg-alias table.highlightable td:nth-child(3) { color: var(--s34-muted, #999) !important; font-style: italic; }
            html.s34-pg-alias details.s34-pg-add { margin: 14px 0; max-width: 1100px; }
            html.s34-pg-alias details.s34-pg-add summary { cursor: pointer; font-weight: 600; padding: 8px 0; }
            html.s34-pg-wiki table.highlightable td h3 { margin: 0; display: inline-block; padding: 2px 10px; border-radius: 99px; font-size: 11px; border: 1px solid var(--s34-border, #33333b); color: var(--s34-muted, #999); }
            html.s34-pg-wiki table.highlightable td:nth-child(2) > a { font-size: 15px; font-weight: 700; }
            /* (4.0) iCame Top 100 as a leaderboard: a podium for 1-3, calm rows below */
            html.s34-pg-icame #content, html.s34-pg-icame body > div[style*="margin-left"] { max-width: 920px; }
            html.s34-pg-icame h1 { font-size: 26px !important; font-weight: 800; margin: 6px 0 6px !important; }
            html.s34-pg-icame h1 .s34-ic-icon svg { width: 26px; height: 26px; vertical-align: -3px; margin-right: 8px; }
            html.s34-pg-icame .s34-ic-intro { display: block; max-width: 720px; margin: 0 0 18px; font-size: 13px; line-height: 1.55; color: var(--s34-muted, #9a9aa3) !important; }
            html.s34-pg-icame table.highlightable thead tr, html.s34-pg-icame table.highlightable thead { background: none !important; }
            html.s34-pg-icame table.highlightable thead th { padding: 0 16px 2px !important; }
            html.s34-pg-icame table.highlightable thead th:last-child { text-align: right; }
            html.s34-pg-icame table.highlightable tr td { font-size: 14px; border-left: 0 !important; border-right: 0 !important; }
            html.s34-pg-icame table.highlightable tr td:first-child { border-left: 1px solid var(--s34-border, #33333b) !important; }
            html.s34-pg-icame table.highlightable tr td:last-child { border-right: 1px solid var(--s34-border, #33333b) !important; }
            html.s34-pg-icame table.highlightable tr td:first-child { width: 56px; text-align: center; font-weight: 800; color: var(--s34-muted, #9a9aa3) !important; }
            html.s34-pg-icame table.highlightable tr.s34-ic-top { display: none; }
            html.s34-pg-icame table.highlightable td:nth-child(2) a { font-weight: 600; text-transform: capitalize; text-decoration: none !important; }
            html.s34-pg-icame table.highlightable td.s34-ic-count { width: 42%; text-align: right; font-weight: 700; font-variant-numeric: tabular-nums; }
            html.s34-pg-icame td.s34-ic-count .s34-ic-bar { display: block; height: 4px; margin: 6px 0 0 auto; border-radius: 99px; background: linear-gradient(90deg, #ff5f8f, #8b3dff); width: var(--p, 0%); opacity: .8; }
            html.s34-pg-icame .s34-ic-bell { margin-left: 8px; vertical-align: middle; }
            html.s34-pg-icame .s34-ic-bell:not(.s34-following) { opacity: 0; transition: opacity .12s ease; }
            html.s34-pg-icame tr:hover .s34-ic-bell, html.s34-pg-icame .s34-ic-bell:focus-visible { opacity: 1; }
            @media (hover: none) { html.s34-pg-icame .s34-ic-bell:not(.s34-following) { opacity: .7; } }
            html.s34-pg-icame .s34-ic-podium { display: grid; grid-template-columns: 1fr 1.15fr 1fr; align-items: end; gap: 12px; max-width: 920px; margin: 0 0 18px; }
            html.s34-pg-icame .s34-ic-step { position: relative; display: flex; flex-direction: column; align-items: center; gap: 4px; padding: 18px 12px 16px; border-radius: 18px; text-align: center; text-decoration: none !important;
                background-color: var(--s34-panel, #1c1c20) !important; border: 1px solid var(--s34-border, #33333b) !important; }
            html.s34-pg-icame .s34-ic-step:hover { border-color: #8b3dff !important; }
            html.s34-pg-icame .s34-ic-step.s34-ic-1 { order: 2; padding-top: 28px; padding-bottom: 26px; border-color: rgba(255,196,0,.55) !important; }
            html.s34-pg-icame .s34-ic-step.s34-ic-2 { order: 1; }
            html.s34-pg-icame .s34-ic-step.s34-ic-3 { order: 3; }
            html.s34-pg-icame .s34-ic-step .s34-ic-medal { font-size: 30px; line-height: 1; }
            html.s34-pg-icame .s34-ic-step.s34-ic-1 .s34-ic-medal { font-size: 40px; }
            html.s34-pg-icame .s34-ic-step b { font-size: 16px; font-weight: 800; text-transform: capitalize; color: var(--s34-fg, #dcdce0) !important; }
            html.s34-pg-icame .s34-ic-step small { font: 700 13px system-ui, sans-serif; font-variant-numeric: tabular-nums; color: var(--s34-muted, #9a9aa3) !important; }
            @media (max-width: 760px), (pointer: coarse) and (max-width: 1000px) {
                html.s34-pg-icame .s34-ic-podium { grid-template-columns: 1fr; }
                html.s34-pg-icame .s34-ic-step { order: 0 !important; flex-direction: row; justify-content: flex-start; gap: 12px; padding: 12px 14px !important; text-align: left; }
                html.s34-pg-icame .s34-ic-step small { margin-left: auto; }
                html.s34-pg-icame table.highlightable td.s34-ic-count { width: 38%; }
            }
        `;
        (document.head || document.documentElement).appendChild(st);
        onReady(() => setTimeout(() => {
            try {
                if (SITE_PAGE === 'artist') {
                    // rule34 writes "P" as plain text when an artist has no posts - same shape, greyed
                    document.querySelectorAll('table.highlightable tr[id^="artist-"] td:first-child').forEach(td => {
                        Array.from(td.childNodes).forEach(n => {
                            if (n.nodeType !== 3 || !n.textContent.trim()) return;
                            const sp = document.createElement('span');
                            sp.className = 's34-pg-off';
                            sp.textContent = n.textContent.trim();
                            sp.title = 'No posts yet';
                            n.replaceWith(sp);
                        });
                    });
                    // a follow bell next to every artist
                    const following = CONFIG.followButtons ? getFollowing() : null;
                    if (following) document.querySelectorAll('table.highlightable tr[id^="artist-"] td:nth-child(2) a').forEach(a => {
                        const tag = a.textContent.trim().toLowerCase().replace(/\s+/g, '_');
                        if (!tag || a.parentElement.querySelector('.s34-pg-bell')) return;
                        const b = makeFollowButton(tag, 's34-chip-follow s34-pg-bell', following);
                        a.after(b);
                    });
                }
                if (SITE_PAGE === 'alias') {
                    // the "Add Alias" form folded away
                    const head = Array.from(document.querySelectorAll('#content h2, #content h3, #content h4, #content h5')).find(h => /add alias/i.test(h.textContent));
                    const form = head && (head.nextElementSibling && head.nextElementSibling.tagName === 'FORM' ? head.nextElementSibling : head.parentElement.querySelector('form:not([action*="search"])'));
                    if (head && form) {
                        const det = document.createElement('details');
                        det.className = 's34-pg-add';
                        det.innerHTML = '<summary>+ Suggest an alias</summary>';
                        head.before(det);
                        det.append(head, form);
                    }
                }
                if (SITE_PAGE === 'icame') {
                    const h1 = document.querySelector('h1');
                    if (h1 && !h1.querySelector('.s34-ic-icon')) h1.insertAdjacentHTML('afterbegin', '<span class="s34-ic-icon">' + SPLASH_SVG + '</span>');
                    // rule34's intro sentence (loose text after the title) as a quiet line
                    if (h1 && !document.querySelector('.s34-ic-intro')) {
                        const words = [];
                        for (let n = h1.nextSibling; n && !(n.nodeType === 1 && n.tagName === 'TABLE'); n = n.nextSibling) words.push(n);
                        const text = words.filter(n => n.nodeType === 3).map(n => n.textContent).join(' ').replace(/\s+/g, ' ').trim();
                        if (text) {
                            const intro = document.createElement('span');
                            intro.className = 's34-ic-intro';
                            intro.textContent = text;
                            words.forEach(n => { if (n.nodeType === 3 || (n.nodeType === 1 && n.tagName === 'BR')) n.remove(); });
                            h1.after(intro);
                        }
                    }
                    const rows = Array.from(document.querySelectorAll('table.highlightable tbody tr')).filter(r => r.cells.length >= 3);
                    const num = r => parseInt(String(r.cells[r.cells.length - 1].textContent).replace(/[^0-9]/g, ''), 10) || 0;
                    const max = Math.max(1, ...rows.map(num));
                    const fmt = n => n.toLocaleString('en-US');
                    const following = CONFIG.followButtons && CONFIG.followMore ? getFollowing() : null;
                    const podium = document.createElement('div');
                    podium.className = 's34-ic-podium';
                    rows.forEach((r, i) => {
                        const n = num(r);
                        const cell = r.cells[r.cells.length - 1];
                        cell.classList.add('s34-ic-count');
                        if (!cell.querySelector('.s34-ic-bar')) {
                            cell.textContent = fmt(n);
                            const bar = document.createElement('span');
                            bar.className = 's34-ic-bar';
                            bar.style.setProperty('--p', Math.round(n / max * 100) + '%');
                            cell.appendChild(bar);
                        }
                        // the character: a click searches its posts (rule34 links it - older pages didn't)
                        const name = r.cells[1];
                        if (name && !name.querySelector('a')) {
                            const t = name.textContent.trim();
                            if (t) { const a = document.createElement('a'); a.href = 'index.php?page=post&s=list&tags=' + encodeURIComponent(t.replace(/\s+/g, '_')); a.textContent = t; name.replaceChildren(a); }
                        }
                        const link = name && name.querySelector('a');
                        const tag = link ? link.textContent.trim().toLowerCase().replace(/\s+/g, '_') : '';
                        if (following && tag && !name.querySelector('.s34-ic-bell')) name.appendChild(makeFollowButton(tag, 's34-chip-follow s34-ic-bell', following, 'character'));
                        // places 1-3: the podium (their rows step aside)
                        if (i < 3 && link) {
                            r.classList.add('s34-medal-' + (i + 1), 's34-ic-top');
                            const step = document.createElement('a');
                            step.className = 's34-ic-step s34-ic-' + (i + 1);
                            step.href = link.href;
                            step.innerHTML = '<span class="s34-ic-medal"></span><b></b><small></small>';
                            step.querySelector('.s34-ic-medal').textContent = ['🥇', '🥈', '🥉'][i];
                            step.querySelector('b').textContent = link.textContent.trim();
                            step.querySelector('small').textContent = fmt(n) + ' ×';
                            podium.appendChild(step);
                        }
                    });
                    const table = document.querySelector('table.highlightable');
                    if (podium.children.length === 3 && table && !document.querySelector('.s34-ic-podium')) table.before(podium);
                    else rows.slice(0, 3).forEach(r => r.classList.remove('s34-ic-top'));
                }
            } catch (e) { console.warn('[steamy34] Page look:', e); }
        }, 0));
    }

    onReady(() => { try { rememberPostsRow(); keepPostsMenuOnFavourites(); markCurrentSubnav(); } catch (e) {} });

    window.addEventListener('load', () => setTimeout(() => document.documentElement.classList.add('s34-nav-ready'), 50));

    try { syncSiteSwitches(); } catch (e) { console.warn('[steamy34] Site settings:', e); }
}
