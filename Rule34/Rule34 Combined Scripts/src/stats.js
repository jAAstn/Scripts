// src/stats.js – „Viewed“- und „Downloaded“-Stats (Vorbild: Steamy34).
// Merkt sich geöffnete (viewed) und heruntergeladene (downloaded) Posts in
// GM_getValue/GM_setValue und markiert Thumbnails:
//   grüner Haken ✓ = heruntergeladen, dunkles Auge 👁 = viewed.
// Beim ersten Start werden vorhandene Steamy34-Listen (steamy34_viewed,
// steamy34_downloaded, steamy34_unseen) einmalig in die eigenen Keys kopiert.
// Storage: r34_viewed_posts / r34_downloaded_posts / r34_unseen_posts (GM),
// r34_stats_rev (GM, Änderungszähler für andere Tabs).
import { CONFIG, getRoute } from './core.js';
import { STATS_CSS } from './css.js';

export const VIEWED_KEY = 'r34_viewed_posts';
export const DOWNLOADED_KEY = 'r34_downloaded_posts';
export const UNSEEN_KEY = 'r34_unseen_posts';
export const STATS_REV_KEY = 'r34_stats_rev';
export const STATS_LIMIT = 50000;

const LEGACY_KEYS = {
    viewed: 'steamy34_viewed',
    downloaded: 'steamy34_downloaded',
    unseen: 'steamy34_unseen',
};

let lastReadFailed = false;
const gmRead = (key) => {
    lastReadFailed = false;
    try {
        if (typeof GM_getValue === 'function') {
            const value = GM_getValue(key, null);
            if (value === undefined) lastReadFailed = true;
            return value === null ? undefined : value;
        }
    } catch { lastReadFailed = true; }
    return undefined;
};
const gmWrite = (key, value) => {
    try {
        if (typeof GM_setValue === 'function') {
            GM_setValue(key, value);
            return true;
        }
    } catch { /* storage can fail */ }
    return false;
};

const asMap = (value) => (value && typeof value === 'object' && !Array.isArray(value) ? { ...value } : null);
const readMap = (ownKey, legacyKey) => {
    const own = asMap(gmRead(ownKey));
    if (own) return own;
    if (lastReadFailed) return {};
    const legacy = asMap(gmRead(legacyKey));
    if (legacy) {
        gmWrite(ownKey, legacy);
        return legacy;
    }
    return {};
};

let viewed = null;
let downloaded = null;
let unseen = null;
let viewedPending = {};
let viewedSaveTimer = null;
let revSeen = null;
export const touchedNow = new Set();

export const resetStatsCache = () => {
    if (viewedSaveTimer) { clearTimeout(viewedSaveTimer); viewedSaveTimer = null; }
    viewed = null;
    downloaded = null;
    unseen = null;
    viewedPending = {};
    revSeen = null;
    touchedNow.clear();
};

const ensureLoaded = () => {
    if (!viewed) viewed = readMap(VIEWED_KEY, LEGACY_KEYS.viewed);
    if (!downloaded) downloaded = readMap(DOWNLOADED_KEY, LEGACY_KEYS.downloaded);
    if (!unseen) unseen = readMap(UNSEEN_KEY, LEGACY_KEYS.unseen);
};

export const loadViewed = () => {
    viewed = readMap(VIEWED_KEY, LEGACY_KEYS.viewed);
    return viewed;
};
export const loadDownloaded = () => {
    downloaded = readMap(DOWNLOADED_KEY, LEGACY_KEYS.downloaded);
    return downloaded;
};

const trimMap = (map) => {
    const ids = Object.keys(map);
    if (ids.length <= STATS_LIMIT) return;
    ids.sort((a, b) => map[a] - map[b])
        .slice(0, ids.length - STATS_LIMIT)
        .forEach(id => { delete map[id]; });
};

const bumpRev = () => {
    const now = Date.now();
    revSeen = now;
    gmWrite(STATS_REV_KEY, now);
};

const setUnseen = (id, on) => {
    ensureLoaded();
    if (!!unseen[id] === on) return;
    if (on) unseen[id] = Date.now();
    else delete unseen[id];
    trimMap(unseen);
    gmWrite(UNSEEN_KEY, unseen);
};
export const getUnseen = () => {
    ensureLoaded();
    return unseen;
};

export const isViewed = (id) => {
    if (!id) return false;
    ensureLoaded();
    return !!viewed[String(id)];
};
export const isDownloaded = (id) => {
    if (!id) return false;
    ensureLoaded();
    return !!downloaded[String(id)];
};
// Heruntergeladen zählt wie viewed – außer das Auge wurde am Thumbnail
// ausgeschaltet (Steamy34: „unseen“).
export const isSeen = (id, done) => isViewed(id) || (!!done && !getUnseen()[String(id)]);

export const saveViewed = () => {
    if (viewedSaveTimer) { clearTimeout(viewedSaveTimer); viewedSaveTimer = null; }
    const pendingIds = Object.keys(viewedPending);
    if (!pendingIds.length) return;
    ensureLoaded();
    // Frisch aus dem Storage lesen und mit anderen Tabs mergen; bei Lesefehler
    // nichts schreiben, damit fremde Einträge nicht überschrieben werden.
    const fresh = asMap(gmRead(VIEWED_KEY));
    if (lastReadFailed) return;
    const merged = { ...(fresh || {}), ...viewed, ...viewedPending };
    pendingIds.forEach(id => { delete viewedPending[id]; });
    trimMap(merged);
    viewed = merged;
    gmWrite(VIEWED_KEY, viewed);
    bumpRev();
};

export const flushStats = () => {
    if (Object.keys(viewedPending).length) saveViewed();
};

const scheduleViewedSave = () => {
    if (viewedSaveTimer) clearTimeout(viewedSaveTimer);
    viewedSaveTimer = setTimeout(() => { viewedSaveTimer = null; saveViewed(); }, 1200);
};

// Öffnen eines Posts = viewed (leicht verzögert gespeichert, wie Steamy34).
export const rememberView = (id) => {
    if (!id) return;
    const key = String(id);
    touchedNow.add(key);
    if (!CONFIG.trackViewed) return;
    ensureLoaded();
    if (unseen[key]) setUnseen(key, false);
    viewed[key] = Date.now();
    viewedPending[key] = viewed[key];
    scheduleViewedSave();
};

export const rememberDownload = (id) => {
    if (!id) return;
    const key = String(id);
    touchedNow.add(key);
    if (!CONFIG.trackDownloaded) return;
    ensureLoaded();
    const fresh = asMap(gmRead(DOWNLOADED_KEY));
    if (lastReadFailed) return;
    downloaded = { ...(fresh || {}), ...downloaded, [key]: Date.now() };
    trimMap(downloaded);
    gmWrite(DOWNLOADED_KEY, downloaded);
    bumpRev();
};

// Auge am Thumbnail: viewed an/aus (auch für heruntergeladene Posts).
export const setViewed = (id, on) => {
    if (!id) return;
    const key = String(id);
    ensureLoaded();
    if (on) {
        touchedNow.add(key);
        setUnseen(key, false);
        if (!CONFIG.trackViewed) return;
        viewed[key] = viewedPending[key] = Date.now();
        scheduleViewedSave();
        return;
    }
    delete viewedPending[key];
    delete viewed[key];
    touchedNow.delete(key);
    const fresh = asMap(gmRead(VIEWED_KEY));
    if (!lastReadFailed && fresh) {
        delete fresh[key];
        viewed = { ...fresh, ...viewed };
    }
    delete viewed[key];
    if (isDownloaded(key)) setUnseen(key, true);
    gmWrite(VIEWED_KEY, viewed);
    bumpRev();
};

export const thumbPostId = (thumb) => {
    if (!thumb) return null;
    if (thumb.id && /^p\d+$/.test(thumb.id)) return thumb.id.slice(1);
    const a = thumb.querySelector?.('a[href*="page=post"][href*="id="], a[href*="id="], a[id^="p"]');
    if (a) {
        if (a.id && /^p\d+$/.test(a.id)) return a.id.slice(1);
        try {
            const id = new URL(a.href || a.getAttribute?.('href') || '', location.href).searchParams.get('id');
            if (id) return id;
        } catch { /* ignore */ }
    }
    return null;
};

const setClass = (el, cls, on) => {
    if (!el || !el.classList) return;
    try {
        if (on) el.classList.add(cls);
        else el.classList.remove(cls);
    } catch { /* ignore */ }
};

const MARK_SVG = {
    dl: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/></svg>',
    seen: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
};

// Markiert alle span.thumb unterhalb von root (oder root selbst).
export const markThumbs = (root) => {
    if (!root) return;
    if (!CONFIG.trackViewed && !CONFIG.trackDownloaded) return;
    ensureLoaded();
    const thumbs = root.matches && root.matches('span.thumb')
        ? [root]
        : Array.from(root.querySelectorAll ? root.querySelectorAll('span.thumb') : []);
    thumbs.forEach(thumb => {
        if (!thumb) return;
        if (!thumb.dataset.r34StatsId) thumb.dataset.r34StatsId = thumbPostId(thumb) || '';
        const id = thumb.dataset.r34StatsId;
        const done = !!(CONFIG.trackDownloaded && id && isDownloaded(id));
        const seen = !!(CONFIG.trackViewed && id && isSeen(id, done));
        setClass(thumb, 'r34-was-downloaded', done);
        setClass(thumb, 'r34-was-viewed', seen);
        setClass(thumb, 'r34-stats-touched', !!id && touchedNow.has(id));

        const want = done ? 'dl' : seen ? 'seen' : '';
        let mark = thumb.querySelector('.r34-stats-mark');
        if (!want || !CONFIG.thumbMarks) {
            if (mark) mark.remove();
            return;
        }
        if (!mark) {
            mark = document.createElement('span');
            mark.className = 'r34-stats-mark';
            mark.setAttribute('role', 'button');
            mark.addEventListener('click', (e) => {
                const kind = mark.dataset.kind;
                if (kind === 'seen') {
                    e.preventDefault();
                    e.stopPropagation();
                    const pid = thumb.dataset.r34StatsId || thumbPostId(thumb);
                    setViewed(pid, false);
                    markThumbs(thumb);
                    return;
                }
                // Grüner Haken: Klick öffnet den Post (wie ein Klick aufs Thumbnail).
                const link = thumb.querySelector('a[href]');
                if (link && typeof link.click === 'function') link.click();
                else if (e && typeof e.stopPropagation === 'function') e.stopPropagation();
            });
            thumb.appendChild(mark);
        }
        if (mark.dataset.kind !== want) {
            mark.dataset.kind = want;
            mark.className = 'r34-stats-mark' + (want === 'seen' ? ' r34-stats-seen' : '');
            mark.innerHTML = want === 'dl' ? MARK_SVG.dl : MARK_SVG.seen;
            mark.title = want === 'dl' ? 'Downloaded – click to open' : 'Viewed – click to mark as not viewed';
            mark.setAttribute('aria-label', want === 'dl' ? 'Downloaded' : 'Viewed');
        }
    });
};

// Auf der Post-Ansicht: geöffneter Post = viewed.
export const trackCurrentPost = () => {
    const route = getRoute();
    if (route.isPostView && route.id) rememberView(String(route.id));
};

export const setupStatsTracking = () => {
    GM_addStyle(STATS_CSS);
    window.addEventListener('pagehide', flushStats);
    window.addEventListener('focus', () => {
        if (!CONFIG.trackViewed && !CONFIG.trackDownloaded) return;
        const rev = Number(gmRead(STATS_REV_KEY)) || 0;
        if (revSeen === null) revSeen = rev;
        if (rev === revSeen) return;
        revSeen = rev;
        viewed = readMap(VIEWED_KEY, LEGACY_KEYS.viewed);
        downloaded = readMap(DOWNLOADED_KEY, LEGACY_KEYS.downloaded);
        unseen = readMap(UNSEEN_KEY, LEGACY_KEYS.unseen);
        markThumbs(document);
    });
    // Direkte Medien-Downloads (Link mit download-Attribut oder Mediadatei-Link)
    // zählen ebenfalls als „downloaded“.
    document.addEventListener('click', (e) => {
        if (!CONFIG.trackDownloaded) return;
        const anchor = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!anchor) return;
        const href = anchor.getAttribute('href') || '';
        const isMediaLink = anchor.hasAttribute('download') ||
            /\.(?:jpe?g|png|gif|webp|bmp|webm|mp4|mov)(?:[?#]|$)/i.test(href);
        if (!isMediaLink) return;
        const thumb = anchor.closest('span.thumb');
        const route = getRoute();
        const id = (thumb && thumbPostId(thumb)) || (route.isPostView ? route.id : null);
        if (!id) return;
        setTimeout(() => {
            rememberDownload(id);
            markThumbs(thumb || document);
        }, 0);
    }, true);
};
