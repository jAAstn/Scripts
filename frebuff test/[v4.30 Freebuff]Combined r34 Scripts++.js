// ==UserScript==
// @name         Combined r34 Scripts++ v4.30
// @namespace    http://tampermonkey.net/
// @version      4.30
// @description  v4.30 Komplett-Rewrite mit Property-Override für Title-Blockade, Mutation-basiertem Favicon-Guard, querySelectorAll?. statt $$-Helper, und allen v4.30-Fixes aus dem Review.
// @author       Ich -> Gemini Pro 3.1 -> DeepSeek -> Claude (v4.29) -> Claude + Freebuff (v4.30)
// @match        https://rule34.xxx/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAAAGVQALYondf////+67aQPAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9hiwEAAAAAAAC4DBA7jkr2kN6btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCVjvaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAfkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq16PvkiAAAAAElFTkSuQmCC
// @grant        GM_addStyle
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM.xmlHttpRequest
// @grant        unsafeWindow
// @connect      api.rule34.xxx
// ==/UserScript==

/**
 * Combined r34 Scripts++ v4.30
 * ─────────────────────────────
 * Module (logisch getrennt, alle in einer Datei):
 *   §1  Konstanten & Storage
 *   §2  Utils
 *   §3  Styles
 *   §4  Modal-System (ersetzt alert/prompt)
 *   §5  API (Validate + Restore Deleted)
 *   §6  Favicon + FaviconGuard (Mutation-basiert)
 *   §7  PageIndicator
 *   §8  Header (collapsible)
 *   §9  Favorite On Hover
 *   §10 Control Panel
 *   §11 Thumbs (mit Property-Override für Title-Blockade)
 *   §12 Observer & Init
 */

(function () {
    'use strict';

    /* ════════════════════════════════════════════════════════════════
       §1  KONSTANTEN & STORAGE
       ════════════════════════════════════════════════════════════════ */

    const STORE_KEYS = Object.freeze({
        API_KEY:        'r34_api_key',
        USER_ID:        'r34_user_id',
        API_REMINDER:   'r34_api_reminder',
        FEATURE_FLAGS:  'r34_feature_flags',
        HEADER_FIXED:   'r34_header_fixed',
        BUTTON_POS:     'r34_button_pos',
        BUTTON_VISIBLE: 'r34_button_visible',
    });

    const URL_PATTERNS = Object.freeze({
        FAVORITES_VIEW:  'page=favorites&s=view',
        FAVORITES_LIST:  'page=favorites',
        POST_VIEW:       'page=post&s=view&id=',
        POST_LIST_ALL:   'page=post&s=list&tags=all',
        ACCOUNT_OPTIONS: 'page=account&s=options',
        OPTIONS_URL:     'https://rule34.xxx/index.php?page=account&s=options',
    });

    const SELECTORS = Object.freeze({
        CONTENT:           '#content',
        IMAGE_LIST:        'div.image-list',
        THUMB:             'span.thumb',
        BLACKLIST_IMG:     'img.blacklist-img',
        THUMB_IMG:         '.thumb img',
        STATUS_NOTICE:     '.status-notice',
        PAGINATOR:         '#paginator',
        FIT_TO_SCREEN:     '#fit-to-screen',
        PI_LINK:           'a#pi',
        POSTS_SCRIPT_TXT:  'posts[',
    });

    const CONSTANTS = Object.freeze({
        PER_PAGE_FAVORITES:    50,
        PER_PAGE_DEFAULT:      42,
        HEADER_COLLAPSED_PX:   40,
        DEBOUNCE_MUTATION_MS:  150,
        API_RETRY_ATTEMPTS:    3,
        BANNER_DISPLAY_MS:     3000,
        HEADER_EXPAND_DELAY:   250,
        HEADER_COLLAPSE_DELAY: 100,
        API_TIMEOUT_MS:        10000,
        RETRY_BASE_DELAY_MS:   1000,
        COLON_ENCODED:         '%3a',
        JITTER_FACTOR:         0.25,
    });

    const DEFAULT_CONFIG = Object.freeze({
        favoriteOnMouse:           true,
        hideBlacklisted:           true,
        removeDuplicates:          true,
        removeAnnoyances:          true,
        collapsibleHeader:         true,
        fixPaginatorLinks:         true,
        removePidParameter:        true,
        nativeLazyLoading:         true,
        restoreDeletedPost:        true,
        hideEmptyThumbSpans:       true,
        faviconChanger:            true,
        pageIndicator:             true,
        removeThumbTitles:         true,
        cleanupFavoritesArtifacts: true,
    });

    const Store = {
        async get(key, fallback = null) {
            const v = await GM_getValue(key, fallback);
            return (v === null || v === undefined) ? fallback : v;
        },
        async set(key, value) { await GM_setValue(key, value); },
        async getJSON(key, fallback) {
            const raw = await GM_getValue(key, null);
            if (raw === null || raw === undefined) return fallback;
            try { return typeof raw === 'string' ? JSON.parse(raw) : raw; }
            catch { return fallback; }
        },
        async setJSON(key, obj) { await GM_setValue(key, JSON.stringify(obj)); },
    };

    let CONFIG = { ...DEFAULT_CONFIG };
    // CONFIG-Override wird im init() erneut geladen (asynchron),
    // damit DEFAULT_CONFIG -> User-Settings gilt.

    /* ════════════════════════════════════════════════════════════════
       §2  UTILS
       ════════════════════════════════════════════════════════════════ */

    const debounce = (fn, ms) => {
        let t;
        return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
    };

    const idle = (fn, timeout = 100) =>
        'requestIdleCallback' in window
            ? requestIdleCallback(fn, { timeout })
            : setTimeout(fn, 0);

    const $ = (sel, root = document) => root?.querySelector(sel) ?? null;

    // Achtung: $$ ist null-safe – falls root mal kein Element ist (Text/Comment-Node),
    // wird leeres Array zurückgegeben statt zu crashen.
    const $$ = (sel, root = document) => Array.from(root?.querySelectorAll?.(sel) || []);

    const backoff = (attempt, baseMs = CONSTANTS.RETRY_BASE_DELAY_MS) => {
        const exp = Math.pow(2, attempt) * baseMs;
        const jitter = 1 - CONSTANTS.JITTER_FACTOR + Math.random() * CONSTANTS.JITTER_FACTOR * 2;
        return Math.round(exp * jitter);
    };

    const perf = {
        enabled: false,  // für Dev auf true setzen
        _t: new Map(),
        start(l) { if (this.enabled) this._t.set(l, performance.now()); },
        end(l) {
            if (!this.enabled) return;
            const s = this._t.get(l);
            if (s) { console.debug(`[perf] ${l}: ${(performance.now() - s).toFixed(2)}ms`); this._t.delete(l); }
        },
    };

    /* ════════════════════════════════════════════════════════════════
       §3  STYLES
       ════════════════════════════════════════════════════════════════ */

    GM_addStyle(`
        :root {
            --r34-bg:        #1a1a1a;
            --r34-bg-soft:   #222;
            --r34-fg:        #eee;
            --r34-border:    #555;
            --r34-accent:    #0af;
            --r34-danger:    #ff6b6b;
        }
        #header { transition: height 0.3s ease; overflow: hidden; }
        .header-fix-btn { position:absolute; top:5px; right:10px; z-index:1000; padding:2px 6px; font-size:12px; cursor:pointer; background:var(--r34-bg-soft); color:var(--r34-fg); border:1px solid var(--r34-border); border-radius:4px; }
        .r34-panel-btn { position:absolute; z-index:10000; padding:4px 8px; font-size:12px; background:var(--r34-bg-soft); color:var(--r34-fg); border:1px solid var(--r34-border); border-radius:0; cursor:move; user-select:none; }
        .r34-panel { position:absolute; background:var(--r34-bg); color:var(--r34-fg); padding:15px; border-radius:8px; font-size:12px; z-index:9999; display:none; font-family:sans-serif; border:1px solid var(--r34-border); min-width:280px; }
        .r34-panel form label { display:block; margin-bottom:5px; cursor:pointer; }
        .r34-panel form input[type="checkbox"] { margin-right:8px; }
        .r34-panel form strong { color:var(--r34-accent); margin-top:10px; display:block; border-bottom:1px solid var(--r34-border); padding-bottom:3px; margin-bottom:8px; }
        .r34-panel button { margin-top:15px; padding:5px 10px; color:#fff; border:none; border-radius:4px; cursor:pointer; margin-right:4px; }
        .r34-panel .save-btn { background:var(--r34-accent); }
        .r34-panel .cancel-btn { background:#444; }
        .r34-panel .reset-btn { background:#664; }
        .r34-panel .minimize-btn { position:absolute; right:5px; top:5px; padding:0 5px; margin:0; background:#333; font-size:14px; }
        #page-indicator { position:fixed; bottom:10px; right:10px; background:rgba(30,30,30,0.9); color:#fff; padding:6px 12px; border-radius:20px; font-size:13px; font-family:monospace; z-index:9999; pointer-events:none; backdrop-filter:blur(5px); border:1px solid var(--r34-border); box-shadow:0 2px 8px rgba(0,0,0,0.3); display:none; }
        .blacklisted, span.thumb:has(img.blacklist-img), .blacklisted-image.thumb,
        span.blacklisted-image, div.a_list#lmid, div[style*="display: inline-flex"],
        div.horizontalFlexWithMargins[style*="justify-content: center"],
        .exo-native-widget-outer-container, span[data-nosnippet] { display:none !important; }

        .r34-modal-overlay { position:fixed; inset:0; background:rgba(0,0,0,0.7); display:flex; justify-content:center; align-items:center; z-index:99999; font-family:sans-serif; }
        .r34-modal-card    { background:var(--r34-bg); color:var(--r34-fg); padding:20px 30px; border-radius:8px; text-align:center; max-width:420px; border:1px solid var(--r34-border); }
        .r34-modal-card p  { margin:0 0 16px; line-height:1.5; }
        .r34-modal-card button { background:#333; color:#fff; border:1px solid var(--r34-border); padding:10px 15px; border-radius:5px; cursor:pointer; margin:0 6px; }
        .r34-modal-card button.primary { background:var(--r34-accent); }
        .r34-modal-card button.danger { background:#a33; }
        .r34-modal-card input, .r34-modal-card textarea { display:block; width:calc(100% - 20px); margin:10px auto; padding:8px; background:#333; border:1px solid var(--r34-border); color:#fff; border-radius:4px; font-family:inherit; }
        .r34-modal-error { color:var(--r34-danger); margin-top:8px; min-height:1em; }

        .tooltip-info { cursor:help; margin-left:4px; opacity:.7; }
        .tooltip-info:hover { opacity:1; }

        .r34-banner { background-color:#4CAF50; color:white; padding:15px; text-align:center; position:fixed; top:0; left:0; width:100%; z-index:10000; font-size:16px; }
        .r34-error-banner { background-color:var(--r34-danger); }
    `);

    /* ════════════════════════════════════════════════════════════════
       §4  MODAL-SYSTEM (reusable)
       ════════════════════════════════════════════════════════════════ */

    const Modal = {
        show({ message, buttons = [{ label: 'OK', value: 'ok' }], withInput = null }) {
            return new Promise(resolve => {
                const overlay = Object.assign(document.createElement('div'), { className: 'r34-modal-overlay' });
                const card    = Object.assign(document.createElement('div'), { className: 'r34-modal-card' });
                const msg     = Object.assign(document.createElement('p'), { textContent: message });
                card.appendChild(msg);

                const finish = (val) => {
                    overlay.remove();
                    document.removeEventListener('keydown', onEsc);
                    resolve(val);
                };
                const onEsc = (e) => { if (e.key === 'Escape') finish(null); };
                document.addEventListener('keydown', onEsc);

                if (withInput) {
                    const inp = document.createElement(withInput.multiline ? 'textarea' : 'input');
                    if (!withInput.multiline) inp.type = withInput.type || 'text';
                    if (withInput.placeholder) inp.placeholder = withInput.placeholder;
                    card.appendChild(inp);
                    const err = Object.assign(document.createElement('div'), { className: 'r34-modal-error' });
                    card.appendChild(err);

                    buttons.forEach(spec => {
                        const { label, value, className, validate } = typeof spec === 'string'
                            ? { label: spec, value: spec.toLowerCase() }
                            : spec;
                        const btn = Object.assign(document.createElement('button'), { textContent: label });
                        if (className) btn.className = className;
                        btn.addEventListener('click', () => {
                            if (value === 'cancel' || value === null) return finish(null);
                            const v = inp.value;
                            if (validate) {
                                const r = validate(v);
                                if (r !== true) { err.textContent = r; return; }
                            }
                            finish(v);
                        });
                        card.appendChild(btn);
                    });
                } else {
                    buttons.forEach(spec => {
                        const { label, value, className } = typeof spec === 'string'
                            ? { label: spec, value: spec.toLowerCase() }
                            : spec;
                        const btn = Object.assign(document.createElement('button'), { textContent: label });
                        if (className) btn.className = className;
                        btn.addEventListener('click', () => finish(value));
                        card.appendChild(btn);
                    });
                }

                overlay.appendChild(card);
                document.body.appendChild(overlay);
            });
        },

        banner(text, kind = 'ok') {
            const b = document.createElement('div');
            b.className = 'r34-banner' + (kind === 'error' ? ' r34-error-banner' : '');
            b.textContent = text;
            document.body.prepend(b);
            setTimeout(() => b.remove(), CONSTANTS.BANNER_DISPLAY_MS);
        },
    };

    /* ════════════════════════════════════════════════════════════════
       §5  API
       ════════════════════════════════════════════════════════════════ */

    function apiUrl(extraParams = {}) {
        const u = new URL('https://api.rule34.xxx/index.php');
        u.searchParams.set('page', 'dapi');
        u.searchParams.set('s',    'post');
        u.searchParams.set('q',    'index');
        u.searchParams.set('json', '1');
        Object.entries(extraParams).forEach(([k, v]) => u.searchParams.set(k, v));
        return u.toString();
    }

    async function validateCredentials(apiKey, userId) {
        try {
            const r = await GM.xmlHttpRequest({
                method: 'GET',
                url: apiUrl({ limit: 1, api_key: apiKey, user_id: userId }),
                timeout: CONSTANTS.API_TIMEOUT_MS,
            });
            return r.status === 200;
        } catch { return false; }
    }

    async function fetchWithRetry(url, attempts = CONSTANTS.API_RETRY_ATTEMPTS) {
        let lastErr = null, lastResp = null;
        for (let i = 0; i < attempts; i++) {
            try {
                const r = await GM.xmlHttpRequest({
                    method: 'GET',
                    url,
                    responseType: 'json',
                    timeout: CONSTANTS.API_TIMEOUT_MS,
                });
                if (r.status === 200) return r;
                lastResp = r;
                if (r.status === 429 || r.status >= 500) {
                    await new Promise(res => setTimeout(res, backoff(i)));
                    continue;
                }
                return r;
            } catch (e) {
                lastErr = e;
                if (i < attempts - 1) await new Promise(res => setTimeout(res, backoff(i)));
            }
        }
        if (lastResp) return lastResp;
        throw lastErr || new Error('No response after ' + attempts + ' attempts');
    }

    async function handleOptionsPage() {
        if (!location.href.includes(URL_PATTERNS.ACCOUNT_OPTIONS)) return;
        const ta = document.querySelector('textarea[value*="&api_key="]');
        if (!ta) return;
        try {
            const params = new URLSearchParams(ta.value.replace(/&amp;/g, '&'));
            const apiKey = params.get('api_key');
            const userId = params.get('user_id');
            if (!apiKey || !userId) return;
            const ok = await validateCredentials(apiKey, userId);
            if (ok) {
                await Store.set(STORE_KEYS.API_KEY, apiKey);
                await Store.set(STORE_KEYS.USER_ID, userId);
                Modal.banner('Combined r34 Scripts++: API Key validated & saved!');
            } else {
                await Modal.show({ message: 'API credentials invalid. Please check and try again.', buttons: ['OK'] });
            }
        } catch (e) { console.debug('[r34] options page parse failed', e); }
    }

    async function checkApiKey() {
        if (location.href.includes(URL_PATTERNS.ACCOUNT_OPTIONS)) return true;
        const apiKey = await Store.get(STORE_KEYS.API_KEY);
        const userId  = await Store.get(STORE_KEYS.USER_ID);
        if (!apiKey || !userId) { showApiKeyPrompt(); return false; }
        return true;
    }

    async function showApiKeyPrompt() {
        const last = parseInt(await Store.get(STORE_KEYS.API_REMINDER, '0'), 10);
        if (Date.now() - last < 24 * 3600 * 1000) return;

        const choice = await Modal.show({
            message: 'For the "Restore Deleted Post" feature, this script needs an API key. Enter it manually or open the Options page.',
            buttons: [
                { label: 'Enter Manually', value: 'manual' },
                { label: 'Open Options',   value: 'options', className: 'primary' },
                { label: 'Remind Later',   value: 'later' },
            ],
        });

        if (choice === 'options') { location.href = URL_PATTERNS.OPTIONS_URL; return; }
        if (choice === 'later')   { await Store.set(STORE_KEYS.API_REMINDER, String(Date.now())); return; }
        if (choice === 'manual') {
            const cred = await Modal.show({
                message: 'Paste the full text from the "API Access Credentials" box:',
                buttons: [
                    { label: 'Save & Reload', value: 'save', className: 'primary' },
                    { label: 'Cancel', value: null },
                ],
                withInput: { type: 'text', placeholder: '&api_key=...&user_id=...' },
            });
            if (!cred) return;
            try {
                const params = new URLSearchParams(cred.startsWith('?') ? cred : '?' + cred);
                const apiKey = params.get('api_key');
                const userId  = params.get('user_id');
                if (!apiKey || !userId) {
                    await Modal.show({ message: 'Invalid format. Paste the full string.', buttons: ['OK'] });
                    return;
                }
                const ok = await validateCredentials(apiKey, userId);
                if (ok) {
                    await Store.set(STORE_KEYS.API_KEY, apiKey);
                    await Store.set(STORE_KEYS.USER_ID, userId);
                    Modal.banner('API credentials saved. Reloading…');
                    setTimeout(() => location.reload(), 400);
                } else {
                    await Modal.show({ message: 'Invalid credentials. Try again later.', buttons: ['OK'] });
                }
            } catch { /* ignore */ }
        }
    }

    async function restoreDeletedPost() {
        perf.start('restoreDeletedPost');
        try {
            const notice = $(SELECTORS.STATUS_NOTICE);
            if (!notice?.innerText.includes('This post was deleted.')) return;

            const postId = new URLSearchParams(location.search).get('id');
            if (!postId) return;

            const [apiKey, userId] = await Promise.all([
                Store.get(STORE_KEYS.API_KEY, ''),
                Store.get(STORE_KEYS.USER_ID, ''),
            ]);
            if (!apiKey || !userId) return;

            const url = apiUrl({ id: postId, api_key: apiKey, user_id: userId });
            const r = await fetchWithRetry(url);
            if (r.status !== 200) throw new Error('HTTP ' + r.status);

            const data = r.response;
            const post = Array.isArray(data) ? data[0] : data;
            if (!post?.file_url) throw new Error('Post gone or empty data');

            const ext = post.file_url.split('.').pop().toLowerCase();
            const isVideo = ['webm', 'mp4'].includes(ext);
            const el = document.createElement(isVideo ? 'video' : 'img');
            el.src = post.file_url;
            Object.assign(el.style, { maxWidth: '95vw', maxHeight: '90vh', objectFit: 'contain', display: 'block' });
            if (isVideo) Object.assign(el, { controls: true, autoplay: true, loop: true, muted: true });

            const c = $(SELECTORS.FIT_TO_SCREEN);
            if (c) {
                c.replaceChildren(el);
                notice.innerText += '\n[Userscript] Restored deleted media.';
            }
        } catch (err) {
            const notice = $(SELECTORS.STATUS_NOTICE);
            if (notice) {
                const msg = document.createElement('div');
                msg.style.cssText = 'color:var(--r34-danger);margin-top:10px;';
                msg.textContent = '⚠️ Media could not be restored.';
                notice.appendChild(msg);
            }
            console.warn('[r34] restore failed', err);
        } finally { perf.end('restoreDeletedPost'); }
    }

    /* ════════════════════════════════════════════════════════════════
       §6  FAVICON + FAVICON-GUARD
       ════════════════════════════════════════════════════════════════ */

    const ICON_MAP = [
        { match: URL_PATTERNS.POST_VIEW,
          icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAAAGVQALYondf////+67aQPAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9hiwEAAAAAAAC4DBA7jkr2kN6btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCVjvaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAfkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq16PvkiAAAAAElFTkSuQmCC' },
        { match: 'user:',
          icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAABVAHmNAMrNnf////9vNKohAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9hiwEAAAAAAAC4DBA7jkr2kN6btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCVjvaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAfkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq16PvkiAAAAAElFTkSuQmCC' },
        { match: 'page=account&s=profile&uname=',
          icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAATExMgICBISEj///+FO3OXAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9hiwEAAAAAAAC4DBA7jkr2kN6btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCVjvaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAfkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq16PvkiAAAAAElFTkSuQmCC' },
        { match: 'page=favorites&s=view&id=',
          icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAABOAACBEBD/UVH///9FPR7/AAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9hiwEAAAAAAAC4DBA7jkr2kN6btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCVjvaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAfkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq16PvkiAAAAAElFTkSuQmCC' },
    ];

    function updateFavicon() {
        try {
            const url = location.href;
            const entry = ICON_MAP.find(e =>
                url.includes(e.match) ||
                url.includes(e.match.replace(':', CONSTANTS.COLON_ENCODED))
            );
            if (!entry) return;

            // Alle bestehenden icon-Links entfernen, eigenen hinzufügen.
            document.head.querySelectorAll('link[rel*="icon"]').forEach(l => l.remove());

            const link = document.createElement('link');
            link.rel  = 'icon';
            link.type = 'image/png';
            link.href = entry.icon;
            document.head.appendChild(link);
        } catch (e) { console.debug('[r34] updateFavicon failed:', e); }
    }

    /**
     * FaviconGuard: MutationObserver auf <head>.
     * Wird jede Änderung an icon-Links mit unserem Icon überschrieben –
     * Schutz gegen rule34-eigenes Re-Apply beim Page-Change / Hover / AJAX.
     */
    function makeFaviconGuard() {
        return new MutationObserver(() => {
            if (!CONFIG.faviconChanger) return;
            updateFavicon();
        });
    }

    /* ════════════════════════════════════════════════════════════════
       §7  PAGE INDICATOR
       ════════════════════════════════════════════════════════════════ */

    const PageIndicator = (() => {
        let indicator = null;
        let totalPages = null;
        const perPage = () => location.href.includes(URL_PATTERNS.FAVORITES_LIST)
            ? CONSTANTS.PER_PAGE_FAVORITES
            : CONSTANTS.PER_PAGE_DEFAULT;

        const currentPage = () => {
            const pid = parseInt(new URLSearchParams(location.search).get('pid'), 10);
            if (!isNaN(pid) && pid >= 0) return Math.floor(pid / perPage()) + 1;
            const b = $(`${SELECTORS.PAGINATOR} b`);
            return parseInt(b?.textContent, 10) || 1;
        };

        const totalFromPaginator = () => {
            const p = $(SELECTORS.PAGINATOR);
            if (!p) return null;
            const pp = perPage();
            const lastLink = p.querySelector('a[href*="pid"]:last-of-type');
            if (lastLink) {
                const u = new URL(lastLink.href, location.href);
                const maxPid = parseInt(u.searchParams.get('pid'), 10);
                return isNaN(maxPid) ? null : Math.floor(maxPid / pp) + 1;
            }
            const pages = new Set();
            $$('a[href*="pid"]', p).forEach(a => {
                const pid = parseInt(new URL(a.href, location.href).searchParams.get('pid'), 10);
                if (!isNaN(pid)) pages.add(Math.floor(pid / pp) + 1);
            });
            return pages.size ? Math.max(...pages) : null;
        };

        const render = () => {
            if (!indicator) return;
            try {
                if (totalPages === null && !location.href.includes('#')) totalPages = totalFromPaginator();
                const cp = currentPage();
                indicator.textContent = `Page ${cp}${totalPages && totalPages > 0 ? ' / ' + totalPages : ''}`;
                indicator.style.display = 'block';
            } catch { /* silent */ }
        };

        const init = () => {
            if (location.href.includes(URL_PATTERNS.POST_VIEW) || location.href.includes(URL_PATTERNS.POST_LIST_ALL)) {
                if (indicator) indicator.style.display = 'none';
                return;
            }
            if (!indicator) {
                indicator = document.createElement('div');
                indicator.id = 'page-indicator';
                document.body.appendChild(indicator);
            }
            if (!location.href.includes('#')) totalPages = null;
            render();
        };

        return Object.assign(init, {
            update: render,
            hide:   () => { if (indicator) indicator.style.display = 'none'; },
            show:   () => { if (indicator) indicator.style.display = 'block'; },
            invalidate: () => { totalPages = null; },
        });
    })();

    /* ════════════════════════════════════════════════════════════════
       §8  HEADER
       ════════════════════════════════════════════════════════════════ */

    async function setupCollapsibleHeader() {
        const header = $('#header');
        if (!header) return;
        if (location.href.includes(URL_PATTERNS.FAVORITES_VIEW + '&id=')) return;

        let isFixed = (await Store.get(STORE_KEYS.HEADER_FIXED, 'false')) === 'true';
        let expandT, collapseT;

        const btn = header.querySelector('.header-fix-btn')
                 ?? Object.assign(document.createElement('button'), { className: 'header-fix-btn' });
        if (!btn.isConnected) header.appendChild(btn);

        const update = () => {
            header.style.height = isFixed ? 'auto' : `${CONSTANTS.HEADER_COLLAPSED_PX}px`;
            btn.textContent = isFixed ? '❌ Unpin' : '📌 Pin';
        };
        const toggle = async () => {
            isFixed = !isFixed;
            await Store.set(STORE_KEYS.HEADER_FIXED, String(isFixed));
            update();
        };

        btn.addEventListener('click', toggle);
        header.addEventListener('mouseenter', () => { if (!isFixed) { clearTimeout(collapseT); expandT = setTimeout(() => header.style.height = 'auto', CONSTANTS.HEADER_EXPAND_DELAY); } });
        header.addEventListener('mouseleave', () => { if (!isFixed) { clearTimeout(expandT); collapseT = setTimeout(() => header.style.height = `${CONSTANTS.HEADER_COLLAPSED_PX}px`, CONSTANTS.HEADER_COLLAPSE_DELAY); } });
        document.addEventListener('keydown', e => e.altKey && e.key.toLowerCase() === 'h' && toggle());

        update();
    }

    /* ════════════════════════════════════════════════════════════════
       §9  FAVORITE ON HOVER
       ════════════════════════════════════════════════════════════════ */

    function setupFavoriteOnHover() {
        let hovered = null;
        document.addEventListener('mouseenter', e => { hovered = e.target; }, { passive: true, capture: true });
        document.addEventListener('mouseleave', e => { if (e.target === hovered) hovered = null; }, { capture: true });
        window.addEventListener('pointerdown', e => {
            if (e.button !== 3) return;
            const a = document.activeElement;
            if (a?.tagName === 'INPUT' || a?.tagName === 'TEXTAREA') return;
            const link = hovered?.closest('a[href*="id="], a[id^="p"]');
            const postId = link
                ? (new URL(link.href, location.href).searchParams.get('id') ?? link.id.slice(1))
                : new URLSearchParams(location.search).get('id');
            if (postId && typeof unsafeWindow.addFav === 'function') unsafeWindow.addFav(postId);
        }, true);
    }

    /* ════════════════════════════════════════════════════════════════
       §10 CONTROL PANEL
       ════════════════════════════════════════════════════════════════ */

    const FEATURE_GROUPS = Object.freeze({
        Core:        ['favoriteOnMouse','removeDuplicates','removeAnnoyances','fixPaginatorLinks','removePidParameter','restoreDeletedPost'],
        Performance: ['nativeLazyLoading'],
        Visual:      ['collapsibleHeader','hideBlacklisted','hideEmptyThumbSpans','faviconChanger','pageIndicator','removeThumbTitles','cleanupFavoritesArtifacts'],
    });

    const DESCRIPTIONS = Object.freeze({
        DE: {
            favoriteOnMouse:           'Aktiviert Favorisieren mit Mausrad-Klick',
            removeDuplicates:          'Entfernt doppelte Thumbnails auf der Seite',
            removeAnnoyances:          'Entfernt Werbung und störende Elemente',
            fixPaginatorLinks:         'Repariert defekte Paginierungs-Links',
            removePidParameter:        'Entfernt unnötige PID-Parameter aus URLs',
            restoreDeletedPost:        'Stellt gelöschte Posts über die API wieder her',
            nativeLazyLoading:         'Aktiviert natives Lazy Loading für Bilder',
            collapsibleHeader:         'Header klappt automatisch ein/aus',
            hideBlacklisted:           'Versteckt geblacklistete Inhalte',
            hideEmptyThumbSpans:       'Entfernt leere Thumbnail-Container',
            faviconChanger:            'Ändert das Favicon je nach Seite',
            pageIndicator:             'Zeigt aktuelle Seitennummer an',
            removeThumbTitles:         'Entfernt Tooltips von Thumbnails',
            cleanupFavoritesArtifacts: 'Räumt Lücken/Reste auf Favoriten-Seiten auf',
        },
    });
    const i18n = DESCRIPTIONS.DE;

    function buildPanel() {
        const toggleBtn = Object.assign(document.createElement('button'), { textContent: '⚙️ r34 Panel', className: 'r34-panel-btn' });
        const panel     = Object.assign(document.createElement('div'),    { className: 'r34-panel' });
        const form      = document.createElement('form');

        Object.entries(FEATURE_GROUPS).forEach(([group, keys]) => {
            const head = Object.assign(document.createElement('strong'), { textContent: group });
            form.appendChild(head);
            keys.forEach(key => {
                const label = document.createElement('label');
                const cb = Object.assign(document.createElement('input'), {
                    type: 'checkbox', name: key,
                });
                if (CONFIG[key]) cb.checked = true;

                const labelText = key.replace(/([A-Z])/g, ' $1').replace(/^./, s => s.toUpperCase());
                label.appendChild(cb);
                label.appendChild(document.createTextNode(' ' + labelText));

                if (i18n[key]) {
                    const tip = Object.assign(document.createElement('span'), {
                        className: 'tooltip-info', title: i18n[key], textContent: ' ℹ️',
                    });
                    label.appendChild(tip);
                }
                form.appendChild(label);
            });
        });

        const mkBtn = (label, cls, type = 'button') => {
            const b = Object.assign(document.createElement('button'), { type, textContent: label });
            if (cls) b.className = cls;
            form.appendChild(b);
            return b;
        };
        const actionRow = document.createElement('div');
        form.appendChild(actionRow);
        const saveBtn   = mkBtn('💾 Save & Reload',  'save-btn',  'submit');
        const cancelBtn = mkBtn('❌ Cancel',         'cancel-btn');
        const resetBtn  = mkBtn('🔁 Reset Defaults', 'reset-btn');
        const exportBtn = mkBtn('📤 Export',         'export-btn');
        const importBtn = mkBtn('📥 Import',         'import-btn');
        actionRow.append(saveBtn, cancelBtn, resetBtn, exportBtn, importBtn);

        const minBtn = Object.assign(document.createElement('button'), { textContent: '−', className: 'minimize-btn' });
        panel.appendChild(minBtn);

        const minimize = () => {
            const isMin = !panel.classList.toggle('r34-panel-min');
            form.style.display = isMin ? 'none' : '';
            minBtn.textContent = isMin ? '+' : '−';
        };
        minBtn.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); minimize(); });

        form.addEventListener('submit', async e => {
            e.preventDefault();
            const data = new FormData(form);
            const newCfg = {};
            Object.keys(DEFAULT_CONFIG).forEach(k => newCfg[k] = data.has(k));
            await Store.setJSON(STORE_KEYS.FEATURE_FLAGS, newCfg);
            Modal.banner('Saved. Reloading…');
            setTimeout(() => location.reload(), 300);
        });
        cancelBtn.addEventListener('click', () => { panel.style.display = 'none'; });
        resetBtn.addEventListener('click', async () => {
            const ok = await Modal.show({
                message: 'Reset all settings to defaults?',
                buttons: [
                    { label: 'Reset',  value: 'yes', className: 'danger' },
                    { label: 'Cancel', value: null },
                ],
            });
            if (ok === 'yes') {
                await Store.setJSON(STORE_KEYS.FEATURE_FLAGS, { ...DEFAULT_CONFIG });
                location.reload();
            }
        });
        exportBtn.addEventListener('click', async () => {
            try {
                const cfg = await Store.getJSON(STORE_KEYS.FEATURE_FLAGS, { ...DEFAULT_CONFIG });
                await navigator.clipboard.writeText(JSON.stringify(cfg, null, 2));
                Modal.banner('Config copied to clipboard.');
            } catch { await Modal.show({ message: 'Could not copy to clipboard.', buttons: ['OK'] }); }
        });
        importBtn.addEventListener('click', async () => {
            const text = await Modal.show({
                message: 'Paste exported config JSON:',
                buttons: [
                    { label: 'Import & Reload', value: 'json', className: 'primary' },
                    { label: 'Cancel', value: null },
                ],
                withInput: { multiline: true, placeholder: '{"favoriteOnMouse":true,…}' },
            });
            if (!text) return;
            try {
                JSON.parse(text);
                await Store.setJSON(STORE_KEYS.FEATURE_FLAGS, JSON.parse(text));
                Modal.banner('Imported. Reloading…');
                setTimeout(() => location.reload(), 300);
            } catch { await Modal.show({ message: 'Invalid JSON.', buttons: ['OK'] }); }
        });

        panel.appendChild(form);
        return { toggleBtn, panel };
    }

    async function setupControlPanel() {
        const savedPos = await Store.getJSON(STORE_KEYS.BUTTON_POS, { top: 10, left: 162 });
        const isVisible = (await Store.get(STORE_KEYS.BUTTON_VISIBLE, 'true')) !== 'false';

        const { toggleBtn, panel } = buildPanel();
        Object.assign(toggleBtn.style, { top: `${savedPos.top}px`, left: `${savedPos.left}px` });

        toggleBtn.addEventListener('click', () => {
            const rect = toggleBtn.getBoundingClientRect();
            panel.style.left = `${rect.left}px`;
            panel.style.top  = `${rect.bottom + window.scrollY + 5}px`;
            panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        });

        toggleBtn.addEventListener('mousedown', e => {
            if (e.button !== 0) return;
            const shiftX = e.clientX - toggleBtn.getBoundingClientRect().left;
            const shiftY = e.clientY - toggleBtn.getBoundingClientRect().top;
            const moveHandler = (ev) => {
                toggleBtn.style.left = `${ev.pageX - shiftX}px`;
                toggleBtn.style.top  = `${ev.pageY - shiftY}px`;
            };
            const upHandler = async () => {
                document.removeEventListener('mousemove', moveHandler);
                document.removeEventListener('mouseup', upHandler);
                await Store.setJSON(STORE_KEYS.BUTTON_POS, {
                    top:  parseInt(toggleBtn.style.top, 10)  || 0,
                    left: parseInt(toggleBtn.style.left, 10) || 0,
                });
            };
            document.addEventListener('mousemove', moveHandler);
            document.addEventListener('mouseup', upHandler);
        });
        toggleBtn.ondragstart = () => false;

        document.addEventListener('keydown', async e => {
            if (!(e.altKey && e.key.toLowerCase() === 'p')) return;
            e.preventDefault();
            const visible = document.body.contains(toggleBtn);
            if (visible) {
                toggleBtn.remove();
                panel.remove();
                await Store.set(STORE_KEYS.BUTTON_VISIBLE, 'false');
            } else {
                document.body.append(toggleBtn, panel);
                await Store.set(STORE_KEYS.BUTTON_VISIBLE, 'true');
            }
        });

        if (isVisible) document.body.append(toggleBtn, panel);
    }

    /* ════════════════════════════════════════════════════════════════
       §11 THUMBS – mit Property-Override für Title-Blockade
       ════════════════════════════════════════════════════════════════ */

    function removePostContainer(thumbSpan) {
        const parent = thumbSpan.parentElement;
        const isFavoritesWrapper = parent && !parent.classList.contains('image-list') && parent.tagName === 'SPAN';
        const container = isFavoritesWrapper ? parent : thumbSpan;
        const next = container.nextElementSibling;
        if (next?.tagName === 'SCRIPT' && next.textContent.includes(SELECTORS.POSTS_SCRIPT_TXT)) next.remove();
        container.remove();
    }

    function isSpanEmpty(span) {
        if (span.children.length === 0) return true;
        for (const a of span.getElementsByTagName('a')) {
            if (a.style.display !== 'none' && !a.hidden) return false;
        }
        return true;
    }

    function hideBlacklisted(ctx) {
        $$(SELECTORS.BLACKLIST_IMG, ctx).forEach(img => {
            const tc = img.closest(SELECTORS.THUMB);
            if (tc) removePostContainer(tc);
        });
    }

    function removeAnnoyances(ctx) {
        $$('.a_list#lmid, div[style*="display: inline-flex"], div.horizontalFlexWithMargins[style*="justify-content: center"], .exo-native-widget-outer-container, span[data-nosnippet]', ctx)
            .forEach(el => el.remove());
    }

    function fixPaginatorLinks(ctx) {
        $$(`${SELECTORS.PAGINATOR} a[onclick]`, ctx).forEach(a => {
            const m = (a.getAttribute('onclick') || '').match(/document\.location='([^']+)'/);
            if (m && a.getAttribute('href') === '#') a.setAttribute('href', m[1]);
        });
    }

    function removePidParameter(ctx) {
        $$('a[onclick*="return_pid="]', ctx).forEach(a => {
            a.setAttribute('onclick', (a.getAttribute('onclick') || '').replace(/[?&]return_pid=\d+/, ''));
        });
    }

    function setNativeLazyLoading(ctx) {
        const direct = ctx.nodeType === 1 && ctx.matches?.('img:not([loading])') ? [ctx] : null;
        const images = direct ?? $$( 'img:not([loading])', ctx );
        if (images.length === 0) return;
        idle(() => {
            for (const img of images) {
                img.loading = 'lazy';
                img.decoding = 'async';
                if (!img.hasAttribute('referrerPolicy')) img.referrerPolicy = 'no-referrer';
            }
        });
    }

    function hideEmptyThumbSpans(ctx) {
        const direct = ctx.nodeType === 1 && ctx.matches?.(SELECTORS.THUMB) ? [ctx] : null;
        const spans = direct ?? $$(SELECTORS.THUMB, ctx);
        spans.forEach(s => { if (isSpanEmpty(s)) removePostContainer(s); });
    }

    /**
     * Title-Blockade – die entscheidende Schutzschicht.
     * Entfernt title-Attribut UND setzt Property-Override,
     * so dass auch rule34-eigene Setter (Property oder Attribut) wirkungslos bleiben.
     */
    function stripTitle(img) {
        try { img.removeAttribute('title'); } catch { /* detached */ }
        try {
            Object.defineProperty(img, 'title', {
                configurable: true,
                get() { return ''; },
                set(_v) { /* swallow – neuer Wert wird verworfen */ },
            });
        } catch { /* schon definiert / locked */ }
    }

    function removeThumbTitles(ctx) {
        // Selektor sowohl auf ctx-Element als auch via querySelectorAll erlauben.
        const direct = ctx.nodeType === 1 && ctx.matches?.(SELECTORS.THUMB_IMG) ? [ctx] : null;
        const imgs = direct ?? $$(SELECTORS.THUMB_IMG, ctx);
        imgs.forEach(stripTitle);
    }

    function cleanupFavoritesArtifacts() {
        if (!location.href.includes(URL_PATTERNS.FAVORITES_VIEW)) return;
        $$(SELECTORS.PI_LINK).forEach(a => a.closest('div')?.remove());

        const list = $(SELECTORS.IMAGE_LIST);
        if (!list) return;
        Array.from(list.children).forEach(child => {
            if (child.tagName === 'BR') return child.remove();
            if (child.tagName === 'SCRIPT' && child.textContent.includes(SELECTORS.POSTS_SCRIPT_TXT)) {
                const prev = child.previousElementSibling;
                const isValid = prev?.tagName === 'SPAN' && prev.querySelector(SELECTORS.THUMB);
                if (!isValid) child.remove();
            }
        });
    }

    const removeDuplicateThumbnails = (() => {
        let seen = new Set();
        const fn = (ctx) => {
            const thumbs = ctx.nodeType === 1 && ctx.matches?.(SELECTORS.THUMB) ? [ctx] : $$(SELECTORS.THUMB, ctx);
            if (thumbs.length === 0) return ctx;
            const toRemove = [];
            for (const el of thumbs) {
                const id = el.id?.slice(1);
                if (!id) continue;
                if (seen.has(id)) toRemove.push(el); else seen.add(id);
            }
            toRemove.forEach(removePostContainer);
            return ctx;
        };
        fn.reset = () => { seen = new Set(); };
        return fn;
    })();

    /* ════════════════════════════════════════════════════════════════
       §12 OBSERVER & INIT
       ════════════════════════════════════════════════════════════════ */

    const Observers = {
        list: [],
        add(o) { this.list.push(o); return o; },
        disconnectAll() {
            this.list.forEach(o => { try { o.disconnect?.(); } catch { /* ignore */ } });
            this.list.length = 0;
        },
    };

    function makeRunAll() {
        return (contexts = [document]) => {
            perf.start('runAll');
            for (const ctx of contexts) {
                if (!ctx || ctx.nodeType !== 1) continue;
                if (CONFIG.hideBlacklisted)     hideBlacklisted(ctx);
                if (CONFIG.removeDuplicates)    removeDuplicateThumbnails(ctx);
                if (CONFIG.removeAnnoyances)    removeAnnoyances(ctx);
                if (CONFIG.fixPaginatorLinks)   fixPaginatorLinks(ctx);
                if (CONFIG.removePidParameter)  removePidParameter(ctx);
                if (CONFIG.nativeLazyLoading)   setNativeLazyLoading(ctx);
                if (CONFIG.hideEmptyThumbSpans) hideEmptyThumbSpans(ctx);
                if (CONFIG.removeThumbTitles)   removeThumbTitles(ctx);
            }
            if (CONFIG.cleanupFavoritesArtifacts) cleanupFavoritesArtifacts();
            perf.end('runAll');
        };
    }

    function attachObservers(runAll) {
        // A) Content-Observer: neue Thumbs im #content abfangen
        const buffer = new Set();
        const flush = debounce(() => {
            if (!buffer.size) return;
            perf.start('processAddedNodes');
            for (const n of buffer) runAll([n]);
            buffer.clear();
            perf.end('processAddedNodes');
        }, CONSTANTS.DEBOUNCE_MUTATION_MS);

        const mo = new MutationObserver(muts => {
            for (const m of muts) {
                for (const n of m.addedNodes) {
                    if (n.nodeType !== 1) continue;
                    if (n.id === 'content') { buffer.clear(); buffer.add(n); break; }

                    const isThumb = n.matches?.(SELECTORS.THUMB) ||
                                    n.classList?.contains('image-list') ||
                                    n.querySelector?.(SELECTORS.THUMB);

                    const isFavArtifact = CONFIG.cleanupFavoritesArtifacts &&
                                         location.href.includes(URL_PATTERNS.FAVORITES_VIEW) &&
                                         (n.tagName === 'BR' || n.querySelector?.(SELECTORS.PI_LINK) || n.matches?.(SELECTORS.PI_LINK));

                    if (!isThumb && !isFavArtifact) continue;
                    buffer.add(n);

                    // Zusätzlich: alle frisch eingefügten Thumb-Bilder gegen Title-Setter abschirmen.
                    if (CONFIG.removeThumbTitles && n.querySelectorAll) {
                        n.querySelectorAll(SELECTORS.THUMB_IMG).forEach(stripTitle);
                    }
                }
            }
            flush();
        });

        const target = $(SELECTORS.CONTENT) || document.body;
        mo.observe(target, { childList: true, subtree: true });
        Observers.add(mo);

        // B) FaviconGuard: jede Mutation im <head> greift unser Icon neu durch
        // Deklaration VOR url-Change, weil url-Change eventuell neue favicon-links einfügt.
        const fg = makeFaviconGuard();
        fg.observe(document.head || document.documentElement, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['href', 'rel'],
        });
        Observers.add(fg);

        // C) URL-Change-Handler
        let lastHref = location.href;
        const onUrl = () => {
            const newUrl = location.href;
            if (newUrl === lastHref) return;
            const isPageChange = new URL(lastHref).pathname !== new URL(newUrl).pathname;
            lastHref = newUrl;
            perf.start('urlChange');
            if (CONFIG.removeDuplicates) removeDuplicateThumbnails.reset();
            if (isPageChange) {
                if (CONFIG.faviconChanger) updateFavicon();
                if (CONFIG.pageIndicator)   PageIndicator();
                if (CONFIG.restoreDeletedPost && location.href.includes(URL_PATTERNS.POST_VIEW)) {
                    setTimeout(restoreDeletedPost, 500);
                }
                runAll();
            }
            perf.end('urlChange');
        };
        window.addEventListener('popstate', onUrl);
        window.addEventListener('r34:urlchange', onUrl);
        Observers.add({ disconnect() {
            window.removeEventListener('popstate', onUrl);
            window.removeEventListener('r34:urlchange', onUrl);
        } });
    }

    async function init() {
        perf.start('totalInit');

        // CONFIG final laden (nach Modul-Init)
        CONFIG = { ...DEFAULT_CONFIG, ...(await Store.getJSON(STORE_KEYS.FEATURE_FLAGS, {})) };

        await handleOptionsPage();

        let canRestore = false;
        if (CONFIG.restoreDeletedPost) canRestore = await checkApiKey();

        if (CONFIG.favoriteOnMouse)   setupFavoriteOnHover();
        if (CONFIG.collapsibleHeader) await setupCollapsibleHeader();
        await setupControlPanel();

        if (CONFIG.restoreDeletedPost && canRestore && location.href.includes(URL_PATTERNS.POST_VIEW)) {
            setTimeout(restoreDeletedPost, 500);
        }

        const runAll = makeRunAll();
        runAll();
        if (CONFIG.pageIndicator)  PageIndicator();
        if (CONFIG.faviconChanger) updateFavicon();

        attachObservers(runAll);

        window.addEventListener('beforeunload', () => Observers.disconnectAll());

        perf.end('totalInit');
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();