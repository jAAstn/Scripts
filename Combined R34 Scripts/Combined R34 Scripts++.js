// ==UserScript==
// @name         Combined R34 Scripts++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      5.27
// @description  Combines multiple scripts for rule34 with performance improvements, UI Panel, API key support + integrated Tag Hider++ (live toggle, no reload).
// @match        https://rule34.xxx/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAAAGVQALYondf////+67aQPAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC
// @grant        GM_addStyle
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM.getValue
// @grant        GM.setValue
// @grant        GM.xmlHttpRequest
// @grant        unsafeWindow
// @connect      *
// @run-at       document-end
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(function() {
    'use strict';

    // Duplicate-Guard (verhindert Doppel-Ausführung, falls alte Skripte noch aktiv sind)
    if (window.__r34CombinedV50Active) return;
    window.__r34CombinedV50Active = true;

    // Cleanup-Liste für Observer beim Page Unload
    let observers = [];

    // --- KONSTANTEN & CONFIG ---
    const API_KEY_NAME = 'r34_api_key';
    const USER_ID_NAME = 'r34_user_id';
    const REMINDER_KEY = 'r34_api_reminder';
    const CONSTANTS = {
        PER_PAGE_FAVORITES: 50,
        PER_PAGE_DEFAULT: 42,
        HEADER_COLLAPSED_HEIGHT: '40px',
        DEBOUNCE_MUTATION_MS: 150,
        DEBOUNCE_URL_MS: 150,
        API_RETRY_ATTEMPTS: 3,
        BANNER_DISPLAY_MS: 3000,
        HEADER_EXPAND_DELAY_MS: 250,
        HEADER_COLLAPSE_DELAY_MS: 100,
        API_TIMEOUT_MS: 10000,
        ROUTE_TRANSITION_MAX_WAIT_MS: 5000,
    };
    const DEFAULT_CONFIG = {
        favoriteOnMouse: true,
        hideBlacklisted: true,
        removeDuplicates: true,
        removeAnnoyances: true,
        collapsibleHeader: true,
        fixPaginatorLinks: true,
        removePidParameter: true,
        nativeLazyLoading: true,
        restoreDeletedPost: true,
        hideEmptyThumbSpans: true,
        faviconChanger: true,
        pageIndicator: true,
        removeThumbTitles: true,
        cleanupFavoritesArtifacts: true,
    };

    const getRoute = (href = location.href) => {
        const url = new URL(href, location.href);
        const page = url.searchParams.get('page');
        const section = url.searchParams.get('s');
        const tags = url.searchParams.get('tags');
        return {
            url,
            page,
            section,
            id: url.searchParams.get('id'),
            isFavoritesPage: page === 'favorites',
            isFavoritesView: page === 'favorites' && section === 'view',
            isPostView: page === 'post' && section === 'view',
            isAllPostsList: page === 'post' && section === 'list' && tags === 'all',
            isUserSearch: Array.from(url.searchParams.values()).some(value => value.includes('user:')),
            isOptionsPage: page === 'account' && section === 'options',
        };
    };
    const getPerPage = (href = location.href) =>
    getRoute(href).isFavoritesPage ? CONSTANTS.PER_PAGE_FAVORITES : CONSTANTS.PER_PAGE_DEFAULT;

    const safeStorageGet = (key) => {
        try { return localStorage.getItem(key); }
        catch (error) { console.debug(`[Storage] Could not read ${key}:`, error); return null; }
    };
    const safeStorageSet = (key, value) => {
        try { localStorage.setItem(key, value); return true; }
        catch (error) { console.debug(`[Storage] Could not write ${key}:`, error); return false; }
    };
    const readJson = (key, fallback) => {
        const raw = safeStorageGet(key);
        if (!raw) return fallback;
        try {
            const value = JSON.parse(raw);
            return value ?? fallback;
        } catch (error) {
            console.debug(`[Storage] Invalid JSON in ${key}:`, error);
            return fallback;
        }
    };

    // Konfig laden + validieren: nur echte Booleans aus localStorage übernehmen,
    // alles andere (z.B. importierter Müll) fällt auf den Default zurück.
    const loadConfig = () => {
        const storedValue = readJson('r34_feature_flags', {});
        const stored = storedValue && typeof storedValue === 'object' && !Array.isArray(storedValue)
        ? storedValue
        : {};
        const config = { ...DEFAULT_CONFIG };
        Object.keys(DEFAULT_CONFIG).forEach(key => {
            if (typeof stored[key] === 'boolean') config[key] = stored[key];
        });
        return config;
    };
    const CONFIG = loadConfig();

    // =========================================================================
    // MODUL: Tag Hider++ (integriert – kein Panel, kein Alt+P, kein Guard)
    // Live-Toggle ohne Reload: Tags werden beim ERSTEN Durchlauf (bevor
    // removeThumbTitle läuft) pro Post-ID in den Cache übernommen.
    // =========================================================================
    const TAG = (() => {
        const K = {
            rules: 'r34th_rules_v3', rulesLegacyV2: 'r34th_rules_v2', rulesLegacy: 'forbiddenTags',
            enabledLegacy: 'enabled', enabled: 'r34th_enabled',
        };
        const safeGet = (key, fb) => { try { const v = GM_getValue(key, fb); return (v === undefined || v === null) ? fb : v; } catch (e) { return fb; } };
        const safeSet = (key, val) => { try { GM_setValue(key, val); } catch (e) { /* ignore */ } };
        const loadBool = (pk, lk, fb) => { const v = safeGet(pk, undefined); const r = v === undefined ? safeGet(lk, fb) : v; return r !== false && r !== 'false'; };

        // --- PROFILE & AN/AUS-MATRIX ---
        // Regeln: 2 getrennte Profile (Favoriten _fav vs. Rest), damit die Regeln
        // unabhängig bleiben, wenn man zwischen Favoriten und Tags wechselt.
        // Zustand: pro Routen-Typ (Favoriten / Post-Ansicht / Listen).
        const isFavProfile = () => getRoute().isFavoritesPage;
        // Ausnahme-Posts (Favoriten-Ansicht): SmartSkip ist hier IMMER aus
        const FAVORITES_EXEMPT_IDS = ['5598646'];
        const isExemptFavorite = () => {
            const r = getRoute();
            return r.isFavoritesPage && r.section === 'view' && FAVORITES_EXEMPT_IDS.indexOf(String(r.id)) !== -1;
        };
        // Routen-Typ: 'postview' | 'fav' | 'main'
        const routeType = () => {
            const r = getRoute();
            if (r.page === 'post' && r.section === 'view') return 'postview';
            if (r.isFavoritesPage) return 'fav';
            return 'main';
        };
        // Fest deaktivierte Routen: Ausnahme-Post & alle Post-Ansichten
        const isRouteLockedOff = () => (isExemptFavorite() || routeType() === 'postview');
        const rulesSuffix = () => (isFavProfile() ? '_fav' : '');
        // '_fav2' = neuer Key: der alte (r34th_enabled_fav) hatte Standard AUS und
        // würde den neuen Standard AN sonst überschreiben.
        const enabledSuffix = () => {
            const t = routeType();
            return t === 'postview' ? '_postview' : (t === 'fav' ? '_fav2' : '');
        };
        const rulesKey = () => K.rules + rulesSuffix();
        const enabledKey = () => K.enabled + enabledSuffix();
        // Standard: Favoriten & Listen AN, Post-Ansicht AUS
        const defaultEnabled = () => (routeType() === 'postview' ? false : true);
        let enabled = isRouteLockedOff() ? false : loadBool(enabledKey(), routeType() === 'main' ? K.enabledLegacy : undefined, defaultEnabled());

        const normalizeTag = t => String(t == null ? '' : t).trim().toLowerCase().replace(/\s+/g, '_');
        const wildcardToRegex = pattern => {
            const ph = [];
            let tmp = String(pattern).replace(/\*/g, () => { const p = '__W' + ph.length + '__'; ph.push(p); return p; });
            tmp = tmp.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
            ph.forEach(p => { tmp = tmp.split(p).join('.*'); });
            return new RegExp('^' + tmp + '$', 'i');
        };
        const tokenizeRule = line => {
            const raw = String(line).split('//')[0];
            const out = [];
            for (let i = 0; i < raw.length;) {
                const c = raw[i];
                if (c === ' ' || c === '\t' || c === '\r' || c === '\n') { i++; continue; }
                if (c === '(' || c === ')' || c === '|' || c === '&' || c === '!') { out.push({ type: c }); i++; continue; }
                let j = i;
                while (j < raw.length && ' \t\r\n&|()!'.indexOf(raw[j]) === -1) j++;
                const w = normalizeTag(raw.slice(i, j));
                if (w) out.push({ type: 'word', value: w });
                i = j;
            }
            return out;
        };
        const parseRuleLine = line => {
            const tokens = tokenizeRule(line);
            if (!tokens.length) return null;
            let pos = 0;
            const peek = () => tokens[pos];
            const parseOr = () => {
                let left = parseAnd();
                while (peek() && peek().type === '|') { pos++; left = { kind: 'or', a: left, b: parseAnd() }; }
                return left;
            };
            const parseAnd = () => {
                let left = parseNot();
                while (peek() && (peek().type === '&' || peek().type === 'word' || peek().type === '!' || peek().type === '(')) {
                    if (peek().type === '&') pos++;
                    left = { kind: 'and', a: left, b: parseNot() };
                }
                return left;
            };
            const parseNot = () => (peek() && peek().type === '!') ? (pos++, { kind: 'not', child: parsePrimary() }) : parsePrimary();
            const parsePrimary = () => {
                const t = peek();
                if (!t) return null;
                if (t.type === '(') { pos++; const inner = parseOr(); if (peek() && peek().type === ')') pos++; return inner; }
                if (t.type === 'word') { pos++; return { kind: 'word', value: t.value }; }
                pos++;
                return null;
            };
            return parseOr() || null;
        };
        const AST_PREC = { or: 1, and: 2, not: 3, word: 4 };
        const renderPrec = (node, parentPrec) => {
            if (!node) return '';
            if (node.kind === 'word') return node.value;
            const myPrec = AST_PREC[node.kind];
            let str;
            if (node.kind === 'or') str = renderPrec(node.a, myPrec) + ' | ' + renderPrec(node.b, myPrec);
            else if (node.kind === 'and') str = renderPrec(node.a, myPrec) + ' ' + renderPrec(node.b, myPrec);
            else if (node.kind === 'not') str = '!' + renderPrec(node.child, myPrec);
            return myPrec < parentPrec ? '(' + str + ')' : str;
        };
        const astToText = ast => renderPrec(ast, 0);
        const walkTokens = (ast, out) => {
            if (!ast) return;
            if (ast.kind === 'word') { out.push(ast.value); return; }
            if (ast.kind === 'and' || ast.kind === 'or') { walkTokens(ast.a, out); walkTokens(ast.b, out); return; }
            if (ast.kind === 'not') walkTokens(ast.child, out);
        };
        const compileAst = ast => {
            if (!ast) return () => true;
            if (ast.kind === 'word') {
                const word = ast.value;
                if (word.indexOf('*') === -1) return set => set.has(word);
                const re = wildcardToRegex(word);
                return (set, tags) => { for (let i = 0; i < tags.length; i++) if (re.test(tags[i])) return true; return false; };
            }
            if (ast.kind === 'and') { const a = compileAst(ast.a), b = compileAst(ast.b); return (set, tags) => a(set, tags) && b(set, tags); }
            if (ast.kind === 'or') { const a = compileAst(ast.a), b = compileAst(ast.b); return (set, tags) => a(set, tags) || b(set, tags); }
            if (ast.kind === 'not') { const c = compileAst(ast.child); return (set, tags) => !c(set, tags); }
            return () => true;
        };
        const v2ToAst = rule => {
            if (!rule || !Array.isArray(rule.orGroups) || !rule.orGroups.length) return null;
            const branches = [];
            rule.orGroups.forEach(g => {
                if (!Array.isArray(g) || !g.length) return;
                let acc = null;
                g.forEach(raw => {
                    const s = String(raw || '');
                    const neg = s.charAt(0) === '-';
                    const w = normalizeTag(neg ? s.slice(1) : s);
                    if (!w) return;
                    const node = neg ? { kind: 'not', child: { kind: 'word', value: w } } : { kind: 'word', value: w };
                    acc = acc ? { kind: 'and', a: acc, b: node } : node;
                });
                if (acc) branches.push(acc);
            });
            if (!branches.length) return null;
            let res = branches[0];
            for (let k = 1; k < branches.length; k++) res = { kind: 'or', a: res, b: branches[k] };
            return res;
        };
        const parseRulesInput = input => {
            if (Array.isArray(input)) return input.map(l => parseRuleLine(String(l))).filter(Boolean);
            return String(input == null ? '' : input).split(/[\n,;]/).map(l => parseRuleLine(l)).filter(Boolean);
        };
        const compileRules = asts => asts.map(compileAst);
        const anyRuleMatches = (compiled, postTags) => {
            if (!postTags || !postTags.length) return false;
            const set = new Set(postTags);
            for (let i = 0; i < compiled.length; i++) if (compiled[i](set, postTags)) return true;
            return false;
        };
        const getTagsFromCookie = () => {
            try {
                const m = document.cookie.match(new RegExp('(^| )tag_blacklist=([^;]+)'));
                if (m) {
                    let raw = decodeURIComponent(m[2]);
                    if (raw.indexOf('%') !== -1) raw = decodeURIComponent(raw);
                    return raw.split(/[\s+]+/).map(normalizeTag).filter(t => t.length > 0);
                }
            } catch (e) { /* ignore */ }
            return [];
        };
        let rules = [];
        let compiled = [];
        const loadRules = (key) => {
            const v3 = safeGet(key, null);
            if (Array.isArray(v3) && v3.length > 0) {
                if (v3.every(r => r && typeof r.kind === 'string')) return v3;
                const conv = v3.map(r => (r && typeof r.kind === 'string') ? r : (r && Array.isArray(r.orGroups)) ? v2ToAst(r) : null).filter(Boolean);
                if (conv.length) { safeSet(key, conv); return conv; }
            }
            // Legacy-Migration + Cookie-Import NUR für das Haupt-Profil (r34th_rules_v3)
            if (key === K.rules) {
                const v2 = safeGet(K.rulesLegacyV2, null);
                if (Array.isArray(v2) && v2.length > 0) {
                    const mig = v2.map(v2ToAst).filter(Boolean);
                    if (mig.length) { safeSet(K.rules, mig); return mig; }
                }
                const v1 = safeGet(K.rulesLegacy, []);
                if (Array.isArray(v1) && v1.length) {
                    const seed = v1.map(t => { const w = normalizeTag(t); return w ? { kind: 'word', value: w } : null; }).filter(Boolean);
                    if (seed.length) { safeSet(K.rules, seed); return seed; }
                }
                const cookie = getTagsFromCookie();
                if (cookie.length) { const fromCookie = cookie.map(t => ({ kind: 'word', value: t })); safeSet(K.rules, fromCookie); return fromCookie; }
            }
            return [];
        };
        const saveRules = (newRules, key) => {
            const target = key || rulesKey();
            safeSet(target, newRules);
            // Nur in den Arbeitsspeicher übernehmen, wenn noch das gleiche Profil aktiv ist
            if (rulesKey() === target) {
                rules = newRules;
                compiled = compileRules(rules);
            }
        };
        rules = loadRules(rulesKey());
        compiled = compileRules(rules);

        // Profil-Cache + Reload für SPA-Navigation (ohne Seitenneuladung)
        let lastProfile = routeType() + (isExemptFavorite() ? ':exempt' : '');
        const reloadForRoute = () => {
            // Offenes Bearbeitungsfenster bei Seitenwechsel schließen – verhindert
            // versehentliches Speichern ins falsche Profil (SPA-Navigation).
            const openModal = document.querySelector('.r34-modal-overlay');
            if (openModal) openModal.remove();
            const prof = routeType() + (isExemptFavorite() ? ':exempt' : '');
            if (prof === lastProfile) return;
            lastProfile = prof;
            enabled = isRouteLockedOff() ? false : loadBool(enabledKey(), routeType() === 'main' ? K.enabledLegacy : undefined, defaultEnabled());
            rules = loadRules(rulesKey());
            compiled = compileRules(rules);
            reapply();
            refreshBlacklistedSidebar();
            const panelBtn = document.getElementById('toggleSkip');
            if (panelBtn) panelBtn.textContent = enabled ? 'Disable 🔴' : 'Enable 🟢';
        };

        const escapeHtml = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
        const buildModal = (title, bodyHtml, actions) => {
            const overlay = document.createElement('div');
            overlay.className = 'r34-modal-overlay';
            const box = document.createElement('div');
            box.className = 'r34-modal-box';
            box.innerHTML = '<h3>' + escapeHtml(title) + '</h3>' + (bodyHtml || '');
            if (actions && actions.length) {
                const actWrap = document.createElement('div');
                actWrap.className = 'actions';
                actions.forEach(a => {
                    const btn = document.createElement('button');
                    btn.className = 'r34-btn';
                    btn.style.marginTop = '0';
                    btn.style.flex = '1';
                    btn.textContent = a.label;
                    btn.addEventListener('click', () => {
                        let result;
                        try { if (a.onClick) result = a.onClick(box); } catch (e) { console.error(e); }
                        if (a.closeOnClick !== false) overlay.remove();
                        if (typeof a.afterClose === 'function') a.afterClose(result, overlay);
                    });
                    actWrap.append(btn);
                });
                box.append(actWrap);
            }
            overlay.append(box);
            overlay.addEventListener('click', e => { if (e.target === overlay) overlay.remove(); });
            (document.body || document.documentElement).appendChild(overlay);
            return overlay;
        };
        const openTagsEditor = () => {
            const targetKey = rulesKey(); // Profil beim Öffnen einfrieren
            const overlay = buildModal('Edit blacklist rules' + (isFavProfile() ? ' — Favorites' : ' — Tags/Posts'), [
                '<div class="hint">One rule per line (comma also accepted).<br>Whitespace / <code>&amp;</code> = AND, <code>|</code> = OR. Wildcards: <code>furry*</code> · Comments after <code>//</code>.</div>',
                '<textarea id="r34th-rules-text"></textarea>',
            ].join(''), [
                { label: 'Cancel' },
                { label: 'Save', afterClose: (_, ov) => {
                    const ta = ov.querySelector('#r34th-rules-text');
                    saveRules(parseRulesInput(ta ? ta.value : ''), targetKey);
                    reapply();
                } },
            ]);
            const ta = overlay.querySelector('#r34th-rules-text');
            ta.value = rules.map(astToText).filter(Boolean).join('\n');
        };
        const openCookieDialog = () => {
            const targetKey = rulesKey(); // Profil beim Öffnen einfrieren
            const cookie = getTagsFromCookie();
            if (!cookie.length) { alert("Kein 'tag_blacklist' Cookie gefunden oder Liste ist leer."); return; }
            const currentSet = new Set();
            rules.forEach(ast => { const toks = []; walkTokens(ast, toks); toks.forEach(t => currentSet.add(t)); });
            const cookieSet = new Set(cookie);
            const inBoth = [], onlyCookie = [], onlyLocal = [];
            cookie.forEach(t => currentSet.has(t) ? inBoth.push(t) : onlyCookie.push(t));
            currentSet.forEach(t => { if (!cookieSet.has(t)) onlyLocal.push(t); });
            const pills = arr => arr.length ? arr.slice(0, 60).map(t => '<span class="r34-pill">' + escapeHtml(t) + '</span>').join('') + (arr.length > 60 ? ' <span class="r34-pill">+' + (arr.length - 60) + '</span>' : '') : '<span style="color:#888">—</span>';
            buildModal('Import from cookie', [
                '<div class="hint">Cookie tags: <b>' + cookie.length + '</b> · Local rules: <b>' + currentSet.size + '</b><br>',
                '<span style="color:#7c7">' + inBoth.length + ' in both</span> · <span style="color:#6cf">' + onlyCookie.length + ' only in cookie</span> · <span style="color:#fc6">' + onlyLocal.length + ' only local</span></div>',
                '<div class="hint">Tags only in cookie (would be added):</div><div class="r34-tag-list">' + pills(onlyCookie) + '</div>',
                '<div class="hint">Replace = cookie wins · Merge = union · Cancel = keep as is.</div>',
            ].join(''), [
                { label: 'Cancel' },
                { label: 'Replace', afterClose: () => { saveRules(parseRulesInput(cookie.join('\n')), targetKey); reapply(); } },
                { label: 'Merge (union)', afterClose: () => { const m = new Set(); currentSet.forEach(t => m.add(t)); cookie.forEach(t => m.add(t)); saveRules(parseRulesInput(Array.from(m).join('\n')), targetKey); reapply(); } },
            ]);
        };

        const HIDDEN_ATTR = 'r34thHiderHidden';
        const PROCESSED_ATTR = 'r34thHiderProcessed';
        const ORIGINAL_DISPLAY_ATTR = 'r34thHiderOriginalDisplay';
        const PARSED_SCRIPT_ATTR = 'r34thHiderParsed';
        const PARSED_SIGNATURE_ATTR = 'r34thHiderSignature';
        let viewCheck = null;

        const getThumbCache = () => window.__r34thFavCache || (window.__r34thFavCache = {});
        const getTagsFromTitle = title => String(title || '').split(/\s+/).map(normalizeTag).filter(Boolean);
        const parseFavScripts = cache => {
            document.querySelectorAll('script').forEach(script => {
                const scriptText = script.textContent || '';
                if (script.dataset[PARSED_SCRIPT_ATTR] === '1' && script.dataset[PARSED_SIGNATURE_ATTR] === scriptText) return;
                let parsedAny = false;
                try {
                    const matches = scriptText.matchAll(/posts\[(\d+)\]\s*=\s*\{[^}]*['"]?tags['"]?\s*:\s*["']([^"']+)["']/g);
                    for (const m of matches) { cache[m[1]] = getTagsFromTitle(m[2]); parsedAny = true; }
                } catch (e) { /* skip script */ }
                if (parsedAny) script.dataset[PARSED_SCRIPT_ATTR] = '1';
                if (parsedAny) script.dataset[PARSED_SIGNATURE_ATTR] = scriptText;
            });
        };
        const getThumbId = thumb => {
            let id = null;
            if (thumb.id && thumb.id.indexOf('p') === 0) id = thumb.id.slice(1);
            if (!id) {
                const a = thumb.querySelector('a[href*="page=post"][href*="id="]');
                if (a) { try { id = new URL(a.href, location.origin).searchParams.get('id'); } catch (e) { id = null; } }
            }
            return id;
        };
        // Cache-first + Titel-Capture: einmal gesehene Tags bleiben für Toggles erhalten
        const getThumbTags = (thumb, cache) => {
            const id = getThumbId(thumb);
            if (id && cache[id]) return cache[id];
            const media = thumb.querySelector('img, video');
            if (media) {
                const t = (media.title || '').trim();
                if (t) {
                    const parsed = getTagsFromTitle(t);
                    if (parsed.length) { if (id) cache[id] = parsed; return parsed; }
                }
            }
            return null;
        };
        // Inkrementeller Spiegel versteckter Elemente (ersetzt Voll-Dokument-Scans)
        let hiddenElements = new Set();
        const hideElement = el => {
            if (!el || el.dataset[HIDDEN_ATTR] === '1') return;
            el.dataset[ORIGINAL_DISPLAY_ATTR] = el.style.display || '';
            el.dataset[HIDDEN_ATTR] = '1';
            el.style.display = 'none';
            hiddenElements.add(el);
        };
        const restoreHiddenElements = () => {
            hiddenElements.forEach(el => {
                if (!el.isConnected) return; // wurde inzwischen extern aus dem DOM entfernt
                el.style.display = el.dataset[ORIGINAL_DISPLAY_ATTR] || '';
                delete el.dataset[HIDDEN_ATTR];
                delete el.dataset[ORIGINAL_DISPLAY_ATTR];
            });
            hiddenElements.clear();
        };
        const getHiddenCount = () => {
            // Nur noch im DOM befindliche zählen; verwaiste Einträge aufräumen
            let n = 0;
            hiddenElements.forEach(el => {
                if (el.isConnected) n++;
                else hiddenElements.delete(el);
            });
            return n;
        };
        const clearProcessedState = () => {
            document.querySelectorAll('[data-r34th-hider-processed="1"]').forEach(el => delete el.dataset[PROCESSED_ATTR]);
            document.querySelectorAll('script[data-r34th-hider-parsed]').forEach(script => {
                delete script.dataset[PARSED_SCRIPT_ATTR];
                delete script.dataset[PARSED_SIGNATURE_ATTR];
            });
        };
        const processListPage = candidateThumbs => {
            if (!enabled) return;
            const cache = getThumbCache();
            parseFavScripts(cache);
            const thumbs = candidateThumbs || document.querySelectorAll(".thumb:not([data-r34th-hider-processed='1'])");
            for (let i = 0; i < thumbs.length; i++) {
                const thumb = thumbs[i];
                if (!thumb || !thumb.isConnected || thumb.dataset[PROCESSED_ATTR] === '1') continue;
                const postTags = getThumbTags(thumb, cache);
                if (!postTags) continue;
                thumb.dataset[PROCESSED_ATTR] = '1';
                if (anyRuleMatches(compiled, postTags)) hideElement(thumb);
            }
        };
        const processFavoritesPage = () => {
            if (!enabled) return;
            const cache = getThumbCache();
            parseFavScripts(cache);
            const slots = document.querySelectorAll('a[href*="page=post"][href*="id="]');
            for (let i = 0; i < slots.length; i++) {
                const a = slots[i];
                const slot = a.closest('.thumb');
                if (!slot || slot.dataset[PROCESSED_ATTR] === '1') continue;
                const id = getThumbId(slot);
                if (!id) continue;
                const postTags = getThumbTags(slot, cache);
                if (!postTags) continue;
                slot.dataset[PROCESSED_ATTR] = '1';
                if (anyRuleMatches(compiled, postTags)) {
                    const parentSpan = slot.parentElement;
                    hideElement(parentSpan && parentSpan.tagName === 'SPAN' ? parentSpan : slot);
                }
            }
        };
        const processViewPage = () => {
            let dir = 'next';
            const nextLink = document.getElementById('next_search_link');
            const prevLink = document.getElementById('prev_search_link');
            if (nextLink) nextLink.addEventListener('mousedown', () => { dir = 'next'; });
            if (prevLink) prevLink.addEventListener('mousedown', () => { dir = 'prev'; });
            viewCheck = () => {
                if (!enabled) return;
                const tagList = document.getElementById('tag-sidebar');
                const img = document.getElementById('image');
                if (!tagList || !img) return;
                const anchors = tagList.querySelectorAll('li a');
                if (!anchors.length) return;
                const tags = [];
                anchors.forEach(a => tags.push(normalizeTag(a.textContent)));
                let postId = '';
                try { postId = new URL(location.href).searchParams.get('id') || ''; } catch (e) { /* ignore */ }
                const media = img.currentSrc || img.src || img.getAttribute('src') || '';
                const signature = postId + '\u001f' + media + '\u001f' + tags.join('\u001e');
                if (img.dataset.r34thHiderSignature === signature) return;
                img.dataset.r34thHiderSignature = signature;
                img.style.visibility = '';
                if (anyRuleMatches(compiled, tags)) {
                    img.style.visibility = 'hidden';
                    const target = dir === 'next' ? nextLink : prevLink;
                    if (target && target.href && !target.href.endsWith('#')) { try { target.click(); } catch (e) { /* ignore */ } }
                }
            };
            const root = document.getElementById('post-view') || document.body;
            const obs = new MutationObserver(makeCoalesced(viewCheck));
            obs.observe(root, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'alt', 'src'] });
            observers.push(obs);
            viewCheck();
        };
        const reapply = () => {
            restoreHiddenElements();
            clearProcessedState();
            const r = getRoute();
            if (r.isPostView) {
                const img = document.getElementById('image');
                if (img) { img.style.visibility = ''; delete img.dataset.r34thHiderSignature; }
            }
            if (!enabled) { refreshBlacklistedSidebar(); return; }
            if (r.isFavoritesPage) processFavoritesPage();
            else if (r.section === 'list' || !r.page) processListPage();
            else if (r.isPostView && viewCheck) viewCheck();
            refreshBlacklistedSidebar();
        };
        const processAll = () => {
            if (!enabled) return;
            const r = getRoute();
            if (r.isFavoritesPage) processFavoritesPage();
            else if (r.section === 'list' || !r.page) processListPage();
            else if (r.isPostView) { if (!viewCheck) processViewPage(); else viewCheck(); }
        };
        const toggle = () => {
            // Fest deaktivierte Routen können nicht eingeschaltet werden
            if (isRouteLockedOff()) return false;
            enabled = !enabled;
            safeSet(enabledKey(), enabled);
            reapply();
            const panelBtn = document.getElementById('toggleSkip');
            if (panelBtn) panelBtn.textContent = enabled ? 'Disable 🔴' : 'Enable 🟢';
            return enabled;
        };

        const observerOptions = { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['title', 'alt', 'src'] };
        const makeCoalesced = fn => { let q = false; return () => { if (q) return; q = true; Promise.resolve().then(() => { q = false; fn(); }); }; };
        const makeMutationCoalesced = fn => { let q = false; let pending = []; return mutations => { if (mutations && mutations.length) pending.push.apply(pending, mutations); if (q) return; q = true; Promise.resolve().then(() => { const batch = pending; pending = []; q = false; fn(batch); }); }; };
        const collectMutationThumbs = mutations => {
            const found = new Set();
            (mutations || []).forEach(mutation => {
                const candidates = mutation.type === 'attributes' ? [mutation.target]
                : mutation.type === 'characterData' ? [mutation.target && mutation.target.parentElement]
                : Array.from(mutation.addedNodes || []);
                candidates.forEach(node => {
                    if (!node || node.nodeType !== 1) return;
                    const thumb = node.matches && node.matches('.thumb') ? node : (node.closest ? node.closest('.thumb') : null);
                    if (thumb) found.add(thumb);
                    if (node.querySelectorAll) node.querySelectorAll('.thumb').forEach(n => found.add(n));
                });
                if (mutation.type === 'childList' && mutation.target && mutation.target.closest) {
                    const parentThumb = mutation.target.closest('.thumb');
                    if (parentThumb) found.add(parentThumb);
                }
            });
            return Array.from(found);
        };
        let observersInitialized = false;
        const initObservers = () => {
            // Idempotent: nur EIN Observer-Satz pro Session (keine Doppel-Verarbeitung)
            if (observersInitialized) return;
            observersInitialized = true;
            const r = getRoute();
            if (r.section === 'list' || !r.page) {
                const obs = new MutationObserver(makeMutationCoalesced(ms => { const cands = collectMutationThumbs(ms); if (cands.length) processListPage(cands); }));
                obs.observe(document.documentElement, observerOptions);
                observers.push(obs);
                processListPage();
                refreshBlacklistedSidebar();
            } else if (r.isFavoritesPage) {
                const obs = new MutationObserver(makeMutationCoalesced(ms => {
                    const relevant = (ms || []).some(m => m.type === 'attributes'
                                                     ? !!(m.target.closest && m.target.closest('.thumb'))
                                                     : m.type === 'characterData'
                                                     ? !!(m.target.parentElement && m.target.parentElement.closest('script, .thumb'))
                                                     : Array.from(m.addedNodes || []).some(n => n.nodeType === 1 && (n.matches && (n.matches('.thumb, script, a[href*="page=post"]') || n.querySelector('.thumb, script, a[href*="page=post"]')))));
                    if (relevant) processFavoritesPage();
                }));
                obs.observe(document.documentElement, observerOptions);
                observers.push(obs);
                processFavoritesPage();
                refreshBlacklistedSidebar();
            } else if (r.isPostView) {
                processViewPage();
            }
        };
        GM_addStyle([
            '.r34-btn:focus-visible{outline:2px solid #6cf;outline-offset:1px}',
            '.r34-btn{margin-top:4px;width:100%;cursor:pointer;font-size:12px;background:#333;color:#fff;border:1px solid #555;padding:5px 8px;border-radius:3px;transition:background .15s;box-sizing:border-box;text-align:center}',
            '.r34-btn:hover{background:#444}',
            '.r34-btn:active{filter:brightness(1.2)}',
            '.r34-modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:100000;display:flex;align-items:center;justify-content:center;font-family:ui-sans-serif,system-ui,sans-serif}',
            '.r34-modal-box{background:#222;color:#fff;border:1px solid #444;border-radius:6px;padding:14px 16px;min-width:340px;max-width:90vw;max-height:none;overflow-y:auto;box-shadow:0 6px 18px rgba(0,0,0,.5);width:800px}',
            '.r34-modal-box h3{margin:0 0 8px;font-size:14px}',
            '.r34-modal-box textarea{width:100%;height:800px;min-height:9em;background:#1a1a1a;color:#fff;border:1px solid #444;border-radius:3px;padding:6px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;resize:vertical;box-sizing:border-box;}',
            '.r34-modal-box .r34-pill{display:inline-block;background:#1a1a1a;padding:2px 6px;border-radius:10px;font-size:11px;margin:2px;color:#ddd}',
            '.r34-modal-box .actions{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}',
            '.r34-modal-box .hint{font-size:11px;color:#aaa;margin-top:8px;line-height:1.45}',
            '.r34-modal-box code{background:#1a1a1a;padding:1px 4px;border-radius:2px;color:#cfc}',
            '.r34-tag-list{background:#1a1a1a;padding:6px 8px;border-radius:3px;max-height:14em;overflow-y:auto;font-size:11px;margin:6px 0;line-height:1.4}',
        ].join('\n'));

        return { getEnabled: () => enabled, toggle, reapply, processAll, openRules: openTagsEditor, openCookie: openCookieDialog, initObservers, reloadForRoute, isRouteLockedOff, getHiddenCount };
    })();
    // --- UTILS ---
    const debounce = (fn, ms) => {
        let t;
        return (...args) => { clearTimeout(t); t = setTimeout(() => fn(...args), ms); };
    };
    const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

    // True, wenn der Nutzer gerade in ein Eingabefeld tippt
    const isTyping = () => {
        const el = document.activeElement;
        if (!el) return false;
        const tag = el.tagName;
        return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
    };

    // Einheitlicher GM.xmlHttpRequest-Wrapper.
    // Nutzt onload/onerror/ontimeout statt der Promise-Rückgabe, damit er in
    // Tampermonkey, Violentmonkey UND Greasemonkey 4+ identisch funktioniert.
    const gmRequest = (url, options = {}) => new Promise((resolve, reject) => {
        GM.xmlHttpRequest({
            method: options.method || 'GET',
            url: url,
            headers: options.headers || {},
            responseType: options.responseType || 'json',
            timeout: options.timeout || CONSTANTS.API_TIMEOUT_MS,
            onload: (res) => resolve(res),
            onerror: (err) => reject(err),
            ontimeout: () => reject(new Error(`Request timeout: ${url}`)),
        });
    });
    const buildApiUrl = (params = {}) => {
        const url = new URL('https://api.rule34.xxx/index.php');
        url.search = new URLSearchParams(
            Object.entries(params).map(([key, value]) => [key, String(value)])
        ).toString();
        return url.href;
    };

    // --- WERBUNG/STÖR-SELEKTOREN ---
    // Eine Quelle für CSS (sofort verstecken) UND JS-Entfernung (pagetual-Batches).
    const AD_SELECTORS = [
        'div.a_list#lmid',
        'div.horizontalFlexWithMargins[style*="justify-content: center"]',
        '.exo-native-widget-outer-container',
        'span[data-nosnippet]',
    ];
    // Marker, anhand derer Werbung/iframes in inline-flex-Containern erkannt werden
    const AD_MARKERS = [
        '.exo-native-widget-outer-container',
        '.adsbygoogle',
        'ins.adsbygoogle',
        'iframe[src*="exoclick"]',
        'iframe[src*="exosrv"]',
        '[data-ad-slot]',
        '[data-ad-client]'
    ];

    // --- STYLES ---
    GM_addStyle(`
        ${CONFIG.collapsibleHeader ? `
        #header { transition: height 0.3s ease; overflow: hidden; }
        .header-fix-btn { position: absolute; top: 5px; right: 10px; z-index: 1000; padding: 2px 6px; font-size: 12px; cursor: pointer; background: #222; color: #fff; border: 1px solid #444; border-radius: 4px; }
        ` : ''}
.r34-panel-btn {
    position: absolute;
    z-index: 10000;
    padding: 4px 8px;
    font-size: 16px;
    background: #222;
    color: #eee;
    border: 1px solid #444;
    border-radius: 0px;
    cursor: move;
    user-select: none;
    width: 278px !important;
    left: 100px !important;
    top: 1px !important;
    border-bottom-width: 0px;
    height: 31px;
}
.r34-panel {
    position: absolute;
    background: #222;
    color: #eee;
    padding: 10px;
    border-radius: 0;
    font-size: 12px;
    z-index: 9999;
    display: none;
    font-family: sans-serif;
    border: 1px solid #555;
    top: 27px !important;
    width: 255.859px !important;
    left: 100px !important;
    padding-top: 5px;
}
        .r34-panel form label { display:block; margin-bottom: 2px; cursor:pointer; }
        .r34-panel form input { margin-right: 8px; }
        .r34-panel form strong { color:#0af; margin-top:0px; display:block; border-bottom: 1px solid #444; padding-bottom: 0px; margin-bottom: 0px; }
        .r34-panel button {
    margin-top: 4px;
    padding: 2px 5px;
    color: #fff;
    border: none;
    border-radius: 0;
    cursor: pointer;
    margin-right: 4px;
}
        .r34-panel .save-btn { background:#0af; }
        .r34-panel .cancel-btn { background:#444; }
        ${CONFIG.pageIndicator ? `
        #page-indicator { position: fixed; bottom: 10px; right: 10px; background: rgba(30, 30, 30, 0.9); color: #fff; padding: 6px 12px; border-radius: 20px; font-size: 13px; font-family: monospace; z-index: 9999; pointer-events: none; backdrop-filter: blur(5px); border: 1px solid #444; box-shadow: 0 2px 8px rgba(0,0,0,0.3); display: none; }
        ` : ''}
        ${CONFIG.hideBlacklisted ? `
        span.thumb:has(img.blacklist-img), .blacklisted-image.thumb, span.blacklisted-image { display: none !important; }
        ` : ''}
        ${CONFIG.removeAnnoyances ? `
        ${AD_SELECTORS.join(', ')} { display: none !important; }
        /* Nur inline-flex-Container ausblenden, die nachweislich Werbung/iframes enthalten */
        div[style*="display: inline-flex"]:has(iframe), div[style*="display: inline-flex"]:has(ins.adsbygoogle), div[style*="display: inline-flex"]:has(.adsbygoogle) { display: none !important; }
        ` : ''}
        #r34-modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0,0,0,0.7); display: flex; justify-content: center; align-items: center; z-index: 99999; font-family: sans-serif; }
        #r34-modal-content { background-color: #1e1e1e; color: #eee; padding: 20px 30px; border-radius: 8px; text-align: center; max-width: 400px; border: 1px solid #555; }
        #r34-modal-content p { margin: 0 0 20px 0; line-height: 1.5; }
        #r34-modal-buttons button, #r34-manual-input button { background-color: #333; color: #fff; border: 1px solid #555; padding: 10px 15px; border-radius: 5px; cursor: pointer; margin: 0 10px; }
        #r34-manual-input { margin-top: 20px; }
        #r34-manual-input input { display: block; width: calc(100% - 20px); margin: 10px auto; padding: 8px; background-color: #333; border: 1px solid #555; color: #fff; border-radius: 4px; }
        .tooltip-info { cursor: help; margin-left: 4px; opacity: 0.7; }
        .tooltip-info:hover { opacity: 1; }
    `);

    // --- VALIDIERUNG & CREDENTIALS ---
    const validateCredentials = async (apiKey, userId) => {
        try {
            const testUrl = buildApiUrl({
                page: 'dapi',
                s: 'post',
                q: 'index',
                limit: 1,
                json: 1,
                api_key: apiKey,
                user_id: userId,
            });
            const response = await gmRequest(testUrl);
            if (response.status !== 200) return false;

            // Nicht nur auf Status 200 vertrauen, sondern die Antwort tatsächlich prüfen
            const body = response.response;
            if (!body) return false;
            if (typeof body === 'string') {
                try { JSON.parse(body); } catch { return false; }
            } else if (typeof body === 'object') {
                if (body.error || body.message || body.success === false) return false;
            }
            return true;
        } catch {
            return false;
        }
    };
    async function handleOptionsPage() {
        if (!getRoute().isOptionsPage) return;
        const credTextarea = Array.from(document.querySelectorAll('textarea')).find(ta => ta.value.includes('&api_key=') && ta.value.includes('&user_id='));
        if (credTextarea) {
            try {
                const params = new URLSearchParams(credTextarea.value.replace(/&amp;/g, '&'));
                const apiKey = params.get('api_key');
                const userId = params.get('user_id');

                if (apiKey && userId) {
                    const isValid = await validateCredentials(apiKey, userId);
                    if (isValid) {
                        await GM.setValue(API_KEY_NAME, apiKey);
                        await GM.setValue(USER_ID_NAME, userId);
                        const banner = document.createElement('div');
                        banner.textContent = 'Combined r34 Scripts++: API Key and User ID validated and saved!';
                        Object.assign(banner.style, { backgroundColor: '#4CAF50', color: 'white', padding: '15px', textAlign: 'center', position: 'fixed', top: '0', left: '0', width: '100%', zIndex: '10000', fontSize: '16px' });
                        document.body.prepend(banner);
                        setTimeout(() => banner.remove(), CONSTANTS.BANNER_DISPLAY_MS);
                    } else {
                        alert('Invalid API credentials. Please check and try again.');
                    }
                }
            } catch (e) {
                console.error("[Userscript] Could not parse API credentials.", e);
            }
        }
    }
    function showApiKeyPrompt() {
        const lastReminder = safeStorageGet(REMINDER_KEY);
        if (lastReminder && Date.now() - parseInt(lastReminder, 10) < 24 * 60 * 60 * 1000) return;

        const overlay = document.createElement('div');
        overlay.id = 'r34-modal-overlay';
        overlay.innerHTML = `
            <div id="r34-modal-content">
                <p>For the "Restore Deleted Post" feature, this script now needs an API key. Please generate one or enter it manually.</p>
                <div id="r34-modal-buttons">
                    <button id="r34-manual-btn">Enter Manually</button>
                    <button id="r34-generate-btn">Go to Options Page</button>
                    <button id="r34-later-btn">Remind Later</button>
                </div>
                <div id="r34-manual-input" style="display: none;">
                    <p style="font-size: 0.9em;">Copy the full text from the 'API Access Credentials' box and paste it here.</p>
                    <input type="text" id="r34-credential-input" placeholder="&api_key=...&user_id=...">
                    <button id="r34-save-manual-btn">Save & Reload</button>
                </div>
            </div>`;
        document.body.appendChild(overlay);

        document.getElementById('r34-generate-btn').addEventListener('click', () => window.location.href = 'https://rule34.xxx/index.php?page=account&s=options');
        document.getElementById('r34-manual-btn').addEventListener('click', () => {
            document.getElementById('r34-modal-buttons').style.display = 'none';
            document.getElementById('r34-manual-input').style.display = 'block';
        });
        document.getElementById('r34-later-btn').addEventListener('click', () => {
            safeStorageSet(REMINDER_KEY, Date.now().toString());
            overlay.remove();
        });
        document.getElementById('r34-save-manual-btn').addEventListener('click', async () => {
            const credString = document.getElementById('r34-credential-input').value.trim();
            if (!credString) return;
            try {
                const params = new URLSearchParams(credString.startsWith('?') ? credString : '?' + credString);
                const apiKey = params.get('api_key');
                const userId = params.get('user_id');
                if (apiKey && userId) {
                    const isValid = await validateCredentials(apiKey, userId);
                    if (isValid) {
                        await GM.setValue(API_KEY_NAME, apiKey);
                        await GM.setValue(USER_ID_NAME, userId);
                        alert('API Key and User ID validated and saved! The page will now reload.');
                        location.reload();
                    } else {
                        alert('Invalid credentials. Please check and try again.');
                    }
                } else alert('Invalid format. Please paste the full string.');
            } catch (e) { alert('Could not parse the provided string.'); }
        });
    }
    async function checkApiKey() {
        if (getRoute().isOptionsPage) return true;
        const apiKey = await GM.getValue(API_KEY_NAME);
        const userId = await GM.getValue(USER_ID_NAME);
        if (!apiKey || !userId) {
            console.log("Combined r34 Scripts++: API key or User ID not found. Displaying prompt.");
            showApiKeyPrompt();
            return false;
        }
        return true;
    }
    async function restoreDeletedPost() {
        try {
            const notice = document.querySelector('.status-notice');
            if (!notice || !notice.innerText.includes("This post was deleted.")) return;

            const postId = getRoute().id;
            if (!postId) return;

            const apiKey = await GM.getValue(API_KEY_NAME, '');
            const userId = await GM.getValue(USER_ID_NAME, '');
            const apiUrl = buildApiUrl({
                page: 'dapi',
                s: 'post',
                q: 'index',
                id: postId,
                json: 1,
                api_key: apiKey,
                user_id: userId,
            });

            let attempts = 0;
            const maxAttempts = CONSTANTS.API_RETRY_ATTEMPTS;
            let response = null;

            // Fail-fast bei 4xx (außer 429), Retry mit Backoff nur bei 429/Netzwerkfehlern
            while (attempts < maxAttempts) {
                let res;
                try {
                    res = await gmRequest(apiUrl);
                } catch (error) {
                    console.debug(`API attempt ${attempts + 1} failed (network/timeout):`, error);
                    attempts++;
                    if (attempts < maxAttempts) await sleep(1000 * attempts);
                    continue;
                }

                if (res.status === 200) { response = res; break; }
                if (res.status === 429) {
                    const waitTime = Math.pow(2, attempts) * 1000;
                    await sleep(waitTime);
                    attempts++;
                    continue;
                }
                if (res.status >= 400 && res.status < 500) {
                    throw new Error(`API responded with ${res.status} (post not found or forbidden)`);
                }
                attempts++;
                if (attempts < maxAttempts) await sleep(1000 * attempts);
            }

            if (!response || response.status !== 200) throw new Error(`Failed after ${maxAttempts} attempts`);

            let data = response.response;
            if (typeof data === 'string') {
                try { data = JSON.parse(data); } catch { throw new Error("Invalid JSON in API response"); }
            }
            if (!data) throw new Error("Empty API response");
            const post = Array.isArray(data) ? data[0] : data;
            if (!post?.file_url) throw new Error(`Post not found: ${postId || 'unknown'}`);

            const isVideo = ['webm', 'mp4'].includes(post.file_url.split('.').pop().toLowerCase());
            const mediaElement = document.createElement(isVideo ? 'video' : 'img');
            mediaElement.src = post.file_url;
            Object.assign(mediaElement.style, { maxWidth: '95vw', maxHeight: '90vh', objectFit: 'contain', display: 'block' });
            if (isVideo) Object.assign(mediaElement, { controls: true, autoplay: true, loop: true, muted: true });

            const container = document.getElementById('fit-to-screen');
            if (container) {
                container.innerHTML = '';
                container.appendChild(mediaElement);
                notice.innerText += `\n[Userscript] Restored deleted media.`;
            }
        } catch (err) {
            const notice = document.querySelector('.status-notice');
            if (notice) {
                const errorMsg = document.createElement('div');
                errorMsg.style.cssText = 'color:#ff6b6b;margin-top:10px;';
                errorMsg.textContent = '⚠️ Media could not be restored.';
                notice.appendChild(errorMsg);
            }
            console.warn("[Userscript] Could not restore deleted post:", err);
        }
    }

    // --- CORE FEATURES ---

    // Auf den Favorites-Seiten (page=favorites&s=view) ist span.thumb NICHT direktes
    // Kind von div.image-list, sondern steckt in einem äußeren Wrapper-<span>
    // (z.B. <span style="display:grid;..."><span class="thumb">...</span></span>).
    // Direkt danach folgt als Geschwister-Element ein <script> mit posts[id] = {...}.
    // Wird nur der innere span.thumb entfernt, bleiben der leere Wrapper UND das
    // verwaiste <script> als Lücke im Grid zurück. Diese Funktion entfernt daher
    // immer den korrekten äußeren Container plus das zugehörige Script in einem Zug.
    // Auf der normalen page=post&s=list Seite ist der Wrapper === thumb selbst,
    // daher funktioniert dieselbe Funktion unverändert für beide Seitentypen.
    const removePostContainer = (thumbSpan) => {
        // Wrapper ist der Elternknoten, FALLS dieser kein .image-list ist (Favorites-Fall).
        // Sonst (normale Liste) ist der thumbSpan selbst direktes Kind von .image-list.
        const parent = thumbSpan.parentElement;
        const container = (parent && !parent.classList.contains('image-list') && parent.tagName === 'SPAN')
        ? parent
        : thumbSpan;

        const nextScript = container.nextElementSibling;
        const hasAssociatedScript = nextScript?.tagName === 'SCRIPT' &&
              nextScript.textContent.includes('posts[');

        container.remove();
        if (hasAssociatedScript) nextScript.remove();
    };
    const hideBlacklisted = (ctx) => {
        // 1. Fallback für alte Strukturen
        ctx.querySelectorAll?.('.blacklisted').forEach(el => el.remove());

        // 2. Neue Logik: Sucht das Blacklist-Bild und entfernt den Hauptcontainer
        //    (inkl. Favorites-Wrapper + zugehöriges Script, siehe removePostContainer)
        ctx.querySelectorAll?.('img.blacklist-img, img[src*="blacklisted.png"]').forEach(img => {
            const thumbContainer = img.closest('span.thumb');
            if (thumbContainer) {
                removePostContainer(thumbContainer);
            }
        });
    };

    const removeAnnoyances = (ctx) => {
        // Bekannte Ad-/Stör-Container direkt entfernen (Selektoren aus AD_SELECTORS)
        ctx.querySelectorAll?.(AD_SELECTORS.join(', ')).forEach(el => el.remove());

        // div[style*="display: inline-flex"] nur entfernen, wenn sie nachweislich
        // Werbung/iframes enthalten – der alte pauschale Selektor hätte auch
        // legitime Layouts (z.B. Formularzeilen) zerstört.
        ctx.querySelectorAll?.('div[style*="display: inline-flex"]').forEach(el => {
            const hasAdContent = AD_MARKERS.some(sel => el.querySelector(sel));
            if (hasAdContent) el.remove();
        });
    };

    // Räumt Artefakte auf, die spezifisch auf den Favorites-Seiten
    // (page=favorites&s=view) am Seitenende bzw. nach entfernten Posts zurückbleiben:
    // 1. Das "Show/Hide"-Steuerelement (id="pi") - erzeugt mit margin-top:200px eine
    //    sichtbare Lücke am Ende der Liste, wird hier komplett entfernt.
    // 2. Verwaiste <br>-Elemente direkt in .image-list - kein gültiger Post ist je ein
    //    <br>, daher sind diese immer Überbleibsel und können bedenkenlos weg.
    // 3. Verwaiste <script>posts[id]={...}</script>-Tags, deren zugehöriger Wrapper-Span
    //    bereits entfernt wurde (z.B. durch rule34.xxx's eigenes serverseitiges Markup
    //    oder durch eine Entfernung, die nicht über removePostContainer lief).
    //
    // WICHTIG: ctx wird hier bewusst NICHT als Suchbereich für .image-list verwendet.
    // Der letzte pagetual-Batch am Seitenende besteht oft NUR aus <br> + dem
    // Show/Hide-Div, ohne jegliches .thumb-Element. Würde man wie sonst üblich
    // ctx.querySelector('div.image-list') aufrufen, schlägt das fehl, sobald ctx
    // selbst INNERHALB von .image-list liegt (z.B. ctx = eines der <br> selbst) -
    // querySelector findet ja nur Nachkommen, nicht Vorfahren. Daher wird .image-list
    // hier immer direkt über das Dokument gesucht; das ist ohnehin günstig (einmaliger
    // Klassen-Lookup) und unabhängig vom jeweils übergebenen ctx zuverlässig.
    const cleanupFavoritesArtifacts = () => {
        if (!getRoute().isFavoritesView) return;

        document.querySelectorAll('a#pi').forEach(link => link.closest('div')?.remove());

        const imageList = document.querySelector('div.image-list');
        if (!imageList) return;

        Array.from(imageList.children).forEach(child => {
            if (child.tagName === 'BR') {
                child.remove();
            } else if (child.tagName === 'SCRIPT' && child.textContent.includes('posts[')) {
                const prev = child.previousElementSibling;
                const hasValidWrapper = prev?.tagName === 'SPAN' && prev.querySelector('span.thumb');
                if (!hasValidWrapper) child.remove();
            }
        });
    };
    const fixPaginatorLinks = (ctx) => ctx.querySelectorAll?.('#paginator a[onclick]').forEach(link => {
        const match = (link.getAttribute('onclick') || '').match(/document\.location='([^']+)'/);
        if (match && link.getAttribute('href') === '#') link.setAttribute('href', match[1]);
    });
    const removePidParameter = (ctx) => ctx.querySelectorAll?.('a[onclick*="return_pid="]').forEach(link => {
        link.setAttribute('onclick', (link.getAttribute('onclick') || '').replace(/[?&]return_pid=\d+/, ''));
    });
    const setNativeLazyLoading = (ctx) => {
        let images;
        if (ctx.nodeType === 1 && ctx.matches?.('img:not([loading])')) {
            images = [ctx];
        } else {
            images = ctx.querySelectorAll?.('img:not([loading])');
        }
        if (images?.length) {
            // Diese Attribute müssen synchron gesetzt werden: Bei einem verzögerten
            // Idle-Callback könnte der Browser das Bild bereits angefordert haben,
            // bevor loading/referrerPolicy wirksam werden.
            let i = 0;
            images.forEach(img => {
                if (i < 15) {
                    img.loading = 'eager';
                    img.fetchPriority = 'high';
                } else {
                    img.loading = 'lazy';
                }
                img.decoding = 'async';
                if (!img.hasAttribute('referrerpolicy')) img.referrerPolicy = 'no-referrer';
                i++;
            });
        }
    };

    // Prüft NUR den übergebenen ctx (bei pagetual-Batches: der/die neu eingefügten
    // Nodes, nicht die komplette, potenziell riesige Liste). Beim initialen Page-Load
    // ist ctx = document, was weiterhin alles erfasst - das Verhalten bleibt identisch,
    // nur der Scope bei inkrementellen Batches ist jetzt eng statt künstlich auf
    // die gesamte #content > div.image-list erweitert.
    // Relativer Selektor (kein "#content >"-Anker) macht das unabhängig davon, ob
    // pagetual Spans direkt einfügt oder in einem Wrapper-Container verpackt.
    const isSpanEmpty = (span) => {
        if (span.children.length === 0) return true;
        const links = span.querySelectorAll('a');
        for (let i = 0; i < links.length; i++) {
            const link = links[i];
            // Inline-Style zuerst (günstig), dann getComputedStyle für CSS-Klassen
            if (/display\s*:\s*none/i.test(link.getAttribute('style') || '')) continue;
            return false; // alles andere gilt als sichtbar
        }
        return true;
    };
    const hideEmptyThumbSpans = (ctx) => {
        const isDirectSpan = ctx.nodeType === 1 && ctx.matches?.('span.thumb');
        const spans = isDirectSpan ? [ctx] : (ctx.querySelectorAll?.('span.thumb') || []);
        spans.forEach(span => {
            if (span.dataset.r34thHiderHidden === '1') return; // vom Tag-Hider versteckt: nicht anfassen
            if (isSpanEmpty(span)) removePostContainer(span);
        });
    };
    const removeThumbTitle = (ctx) => ctx.querySelectorAll?.('.thumb img[title]').forEach(img => img.removeAttribute('title'));

    // Globaler Cache aller bereits gesehenen Post-IDs über alle pagetual-Batches hinweg.
    // Vermeidet, dass jedes Element per getElementById gegen das GESAMTE Dokument
    // geprüft werden muss - ein Set-Lookup ist günstiger und wächst linear mit,
    // statt bei jedem Batch erneut DOM-weit zu suchen.
    const removeDuplicateThumbnails = (() => {
        let seenIds = new Set();

        const fn = (ctx) => {
            const thumbs = ctx.matches?.('span.thumb')
            ? [ctx]
            : Array.from(ctx.querySelectorAll?.('span.thumb') || []);

            if (thumbs.length === 0) return ctx;

            const toRemove = [];

            thumbs.forEach(el => {
                const id = el.id?.slice(1);
                if (!id) return;

                if (seenIds.has(id)) {
                    // Selbstheilender Duplikat-Check: Nur entfernen, wenn das Original
                    // wirklich noch im DOM existiert. Nachgeladener Inhalt (Pagetual),
                    // der nach einem Blacklist-Toggle neu gerendert wird, überlebt so,
                    // statt massenhaft als "Duplikat" entfernt zu werden.
                    const liveNode = document.getElementById(el.id);
                    if (liveNode && liveNode !== el) toRemove.push(el);
                } else {
                    seenIds.add(id);
                }
            });

            toRemove.forEach(el => removePostContainer(el));
            return ctx;
        };

        // Beim Seitenwechsel (neue Post-Liste) muss der Cache geleert werden,
        // sonst hält removeDuplicateThumbnails fälschlich Posts der vorherigen
        // Seite für Duplikate.
        fn.reset = () => { seenIds = new Set(); };
        return fn;
    })();
    const updateFavicon = () => {
        try {
            // 4 eindeutige Icons; 'profile-name'/'profile-id' teilen denselben URI
            const ICON_POST = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAAAGVQALYondf////+67aQPAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC';
            const ICON_USER = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAABVAHmNAMrNnf////9vNKohAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC';
            const ICON_PROFILE = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAAATExMgICBISEj///+FO3OXAAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC';
            const ICON_FAVORITES = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQAAAAEABAMAAACuXLVVAAAAElBMVEX///8AAABOAACBEBD/UVH///9FPR7/AAAAAXRSTlMBN+Ho8AAAAShJREFUeNrt3c0RgyAQBlBbsIW0kBbSgv23kotcNsPwM0xck/fdkAUfNwdG3bYzzy9niwEAAAAAAAC4DBA7jkr2kN4btcYDAAAAAAAA5AHUCktGIb0LAAAAAAAAAMgD2BvpBcQ6AAAAAAAAgPsCRjcaav0AAAAAAAAA9wHMHljM9pcAAAAAAAAA5AOMblAckwEAAAAAAAD4HcDsQQcAAAAAAABAPkAsHD2wqC0EAAAAAAAA4D6A1oZDbYJlLzwCAAAAAAAApAH0pvcDCK1xAAAAAAAAAHkAvZBS92gkzlcbBwAAAAAAAJAHUC68zpSBsb26DgAAAAAAACAfoDXh6joAAAAAAACAfABPRAAAAAAAAP8HKIkPELX2qrqPPzwCAAAAAAAAXAV4A8N+Sq06PvkiAAAAAElFTkSuQmCC';
            const ICON_MAP = [
                { match: 'post', icon: ICON_POST },
                { match: 'user', icon: ICON_USER },
                { match: 'profile-name', icon: ICON_PROFILE },
                { match: 'profile-id', icon: ICON_PROFILE },
                { match: 'favorites', icon: ICON_FAVORITES },
            ];
            const route = getRoute();
            const iconEntry = route.isPostView
            ? ICON_MAP.find(entry => entry.match === 'post')
            : route.isUserSearch
            ? ICON_MAP.find(entry => entry.match === 'user')
            : route.isOptionsPage
            ? undefined
            : route.page === 'account' && route.section === 'profile'
            ? ICON_MAP.find(entry => entry.match === (route.url.searchParams.has('uname') ? 'profile-name' : 'profile-id'))
            : route.isFavoritesView
            ? ICON_MAP.find(entry => entry.match === 'favorites')
            : undefined;
            const newIcon = iconEntry?.icon;
            if (newIcon) {
                let link = document.querySelector('link[rel="shortcut icon"]') || document.querySelector('link[rel="icon"]');
                if (!link) { link = document.createElement('link'); link.setAttribute('rel', 'shortcut icon'); document.head.appendChild(link); }
                link.setAttribute('href', newIcon);
            }
        } catch (e) {}
    };
    const updatePageIndicator = (() => {
        let indicator = null;
        let totalPages = null;
        const getCurrentPage = () => {
            const { url } = getRoute();
            const pid = parseInt(url.searchParams.get('pid'), 10);
            if (!isNaN(pid)) return Math.floor(pid / getPerPage()) + 1;
            const paginator = document.querySelector('#paginator');
            if (paginator) {
                const currentPageElem = paginator.querySelector('b');
                if (currentPageElem) return parseInt(currentPageElem.textContent, 10) || 1;
            }
            return 1;
        };

        const getTotalPagesFromPaginator = () => {
            const paginator = document.querySelector('#paginator');
            if (!paginator) return null;
            const perPage = getPerPage();
            const lastLink = paginator.querySelector('a[href*="pid"]:last-of-type');
            if (lastLink) {
                const url = new URL(lastLink.href, location.href);
                const maxPid = parseInt(url.searchParams.get('pid'), 10) || 0;
                return Math.floor(maxPid / perPage) + 1;
            }
            const pageLinks = paginator.querySelectorAll('a[href*="pid"]');
            if (pageLinks.length > 0) {
                const pages = new Set();
                pageLinks.forEach(link => {
                    const url = new URL(link.href, location.href);
                    const pid = parseInt(url.searchParams.get('pid'), 10);
                    if (!isNaN(pid)) pages.add(Math.floor(pid / perPage) + 1);
                });
                return Math.max(...pages, 1);
            }
            return null;
        };

        const updateDisplay = () => {
            if (!indicator) return;
            try {
                const currentPage = getCurrentPage();
                if (totalPages === null) totalPages = getTotalPagesFromPaginator();
                let text = `Page ${currentPage}`;
                if (totalPages !== null && totalPages > 0) text += ` / ${totalPages}`;
                indicator.textContent = text;
                indicator.style.display = 'block';
            } catch (e) {
                console.debug('[PageIndicator] Fehler:', e);
            }
        };

        const fn = () => {
            try {
                const route = getRoute();
                if (route.isPostView || route.isAllPostsList) {
                    if (indicator) indicator.style.display = 'none';
                    return;
                }
                if (!indicator) {
                    indicator = document.createElement('div');
                    indicator.id = 'page-indicator';
                    document.body.appendChild(indicator);
                }
                if (!getRoute().url.hash) totalPages = null;
                updateDisplay();
            } catch (e) {
                console.debug('[PageIndicator] Fehler:', e);
            }
        };

        return fn;
    })();

    // --- USER INTERFACE (MOUSE & UI PANELS) ---
    const setupFavoriteOnHover = () => {
        let hoveredElement = null;
        document.addEventListener('mouseenter', e => { hoveredElement = e.target; }, { passive: true, capture: true });
        document.addEventListener('mouseleave', e => { if (e.target === hoveredElement) hoveredElement = null; }, { capture: true });
        // Seitentasten dürfen nicht die Browser-Navigation (Zurück/Vorwärts)
        // auslösen. X1 (button 3) bleibt zusätzlich der Favorisieren-Auslöser.
        window.addEventListener('pointerdown', e => {
            if (e.button !== 3) return;

            const active = document.activeElement;
            if (active?.tagName === 'INPUT' || active?.tagName === 'TEXTAREA') return;
            const link = hoveredElement?.closest('a[href*="id="], a[id^="p"]');
            const postId = link ? (new URL(link.href, location.href).searchParams.get('id') || link.id.slice(1)) : getRoute().id;
            if (postId && typeof unsafeWindow.addFav === 'function') {
                unsafeWindow.addFav(postId);
            }
        }, true);
    };
    const setupCollapsibleHeader = () => {
        const header = document.querySelector('#header');
        if (!header || getRoute().isFavoritesView) return;
        let expandTimeout, collapseTimeout;
        let isFixed = safeStorageGet('r34_header_fixed') === 'true';
        let fixButton = header.querySelector('.header-fix-btn');
        if (!fixButton) {
            fixButton = document.createElement('button');
            fixButton.className = 'header-fix-btn';
            header.appendChild(fixButton);
        }
        const updateState = () => {
            header.style.height = isFixed ? 'auto' : CONSTANTS.HEADER_COLLAPSED_HEIGHT;
            fixButton.textContent = isFixed ? '❌ Unpin' : '📌 Pin';
        };
        const toggleFixed = () => { isFixed = !isFixed; safeStorageSet('r34_header_fixed', String(isFixed)); updateState(); };
        fixButton.addEventListener('click', toggleFixed);
        header.addEventListener('mouseenter', () => { if (!isFixed) { clearTimeout(collapseTimeout); expandTimeout = setTimeout(() => header.style.height = 'auto', CONSTANTS.HEADER_EXPAND_DELAY_MS); } });
        header.addEventListener('mouseleave', () => { if (!isFixed) { clearTimeout(expandTimeout); collapseTimeout = setTimeout(() => header.style.height = CONSTANTS.HEADER_COLLAPSED_HEIGHT, CONSTANTS.HEADER_COLLAPSE_DELAY_MS); } });
        document.addEventListener('keydown', e => { if (e.altKey && e.key.toLowerCase() === 'h' && !isTyping()) toggleFixed(); });
        updateState();
    };
    const dedupeContexts = (contexts) => {
        const unique = [];
        for (const ctx of contexts) {
            if (!ctx || typeof ctx.querySelectorAll !== 'function') continue;
            if (unique.some(existing => existing === ctx || existing.contains?.(ctx))) continue;
            for (let i = unique.length - 1; i >= 0; i--) {
                if (ctx.contains?.(unique[i])) unique.splice(i, 1);
            }
            unique.push(ctx);
        }
        return unique;
    };
    // =========================================================================
    // MODUL: Blacklisted-Sidebar → SmartSkip+ (Auto-Create & Color Toggle)
    // Erstellt die Sidebar in der Navbar, falls keine existiert (z.B. Favoriten).
    // =========================================================================
    const BLACKLISTED_LINK_ON = 'Blacklist ON🟢';
    const BLACKLISTED_LINK_OFF = 'Blacklist OFF🔴';
    const COLOR_ON = 'rgb(72 239 67 / 43%)';
    const COLOR_OFF = 'rgb(239 67 67 / 43%)';

    const refreshBlacklistedSidebar = () => {
        const sidebar = document.getElementById('blacklisted-sidebar');
        if (!sidebar) return;
        const enabled = TAG.getEnabled();
        const link = sidebar.querySelector('#blacklistedSidebarLink');
        if (link) link.textContent = enabled ? BLACKLISTED_LINK_ON : BLACKLISTED_LINK_OFF;
        // Hintergrundfarbe je nach Zustand wechseln
        sidebar.style.backgroundColor = enabled ? COLOR_ON : COLOR_OFF;
        const count = sidebar.querySelector('#blacklist-count');
        if (count) {
            // Inkrementeller Zähler aus dem TAG-Modul statt Voll-Dokument-Scan
            const n = TAG.getHiddenCount();
            count.textContent = n > 0 ? String(n) : '';
        }
    };

    const createBlacklistedSidebar = () => {
        if (document.getElementById('blacklisted-sidebar')) return;
        const navbar = document.querySelector('ul#navbar.flat-list') || document.getElementById('navbar');
        if (!navbar) return;
        const sidebar = document.createElement('div');
        sidebar.id = 'blacklisted-sidebar';
        sidebar.style.cssText = 'top: -31px; position: absolute; left: 380px; padding: 5px 10px; color: rgb(255, 255, 255); border: 1px solid rgb(204, 204, 204); border-radius: 3px; cursor: pointer; font-size: 14px; height: 22px; display: flex; align-items: center; margin: 0;';
        const h5 = document.createElement('h5');
        h5.style.margin = '0';
        sidebar.appendChild(h5);
        // 4. Platz in der Navbar (sonst ans Ende)
        const ref = navbar.children[3] || null;
        navbar.insertBefore(sidebar, ref);
    };

    const integrateBlacklistedSidebar = (sidebar) => {
        if (!sidebar || sidebar.dataset.r34thSmartSkip === '1') return;
        sidebar.dataset.r34thSmartSkip = '1';
        sidebar.style.display = '';
        let h5 = sidebar.querySelector('h5');
        if (!h5) { h5 = document.createElement('h5'); sidebar.appendChild(h5); }
        const oldLink = sidebar.querySelector('a[href="#"]');
        const link = document.createElement('a');
        link.href = '#';
        link.id = 'blacklistedSidebarLink';
        link.style.color = 'white';

        const toggleAction = (e) => { e.preventDefault(); e.stopPropagation(); TAG.toggle(); };
        const editAction  = (e) => { e.preventDefault(); e.stopPropagation(); TAG.openRules(); };
        // Events auf Link UND ganze Sidebar (auch Klicks aufs Padding)
        link.addEventListener('click', toggleAction);
        link.addEventListener('contextmenu', editAction);
        sidebar.addEventListener('click', toggleAction);
        sidebar.addEventListener('contextmenu', editAction);

        if (oldLink && oldLink.parentNode) oldLink.parentNode.replaceChild(link, oldLink);
        else h5.insertBefore(link, h5.firstChild);

        let count = sidebar.querySelector('#blacklist-count');
        if (!count) {
            count = document.createElement('span');
            count.id = 'blacklist-count';
            count.className = 'post-count';
            count.style.marginLeft = '5px';
            h5.appendChild(count);
        }
        refreshBlacklistedSidebar();
    };

    const setupSidebarIntegration = () => {
        const tryIntegrate = () => {
            const sidebar = document.getElementById('blacklisted-sidebar');
            // Bereits integriert: nur noch prüfen, ob die Route die Sidebar entfernen will
            if (sidebar && sidebar.dataset.r34thSmartSkip === '1') {
                if (TAG.isRouteLockedOff()) sidebar.remove();
                return;
            }
            // Gesperrte Routen (Post-Ansicht, Ausnahme-Favorit): Sidebar komplett entfernen
            if (TAG.isRouteLockedOff()) {
                if (sidebar) sidebar.remove();
                return;
            }
            createBlacklistedSidebar();
            const sb = document.getElementById('blacklisted-sidebar');
            if (sb) integrateBlacklistedSidebar(sb);
        };
        tryIntegrate();
        // Sicherheitsnetz für später eingefügte Sidebars – debounced statt pro Mutation
        const obs = new MutationObserver(debounce(tryIntegrate, CONSTANTS.DEBOUNCE_MUTATION_MS));
        obs.observe(document.documentElement, { childList: true, subtree: true });
        observers.push(obs);
    };
    const setupControlPanel = () => {
        const storedPos = readJson('r34_button_pos', {});
        const savedPos = {
            top: Number.isFinite(Number(storedPos?.top)) ? Number(storedPos.top) : 10,
            left: Number.isFinite(Number(storedPos?.left)) ? Number(storedPos.left) : 162,
        };
        let isVisible = safeStorageGet('r34_button_visible') !== 'false';
        const toggleBtn = document.createElement('button');
        toggleBtn.textContent = 'R34 Panel⚙️';
        toggleBtn.className = 'r34-panel-btn';
        Object.assign(toggleBtn.style, { top: `${savedPos.top}px`, left: `${savedPos.left}px` });
        const panel = document.createElement('div');
        panel.className = 'r34-panel';

        // --- SmartSkip+ Sektion (Tag Hider) ---
        const smartSkip = document.createElement('div');
        smartSkip.className = 'r34-panel-section';
        smartSkip.style.borderBottom = '1px solid #444';
        smartSkip.style.marginBottom = '8px';
        smartSkip.style.paddingBottom = '8px';
        smartSkip.innerHTML = [
            '<strong>SmartSkip+</strong>',
            '<button id="toggleSkip" class="r34-btn" type="button">' + (TAG.getEnabled() ? 'Disable 🔴' : 'Enable 🟢') + '</button>',
            '<button id="editTags" class="r34-btn" type="button">Edit Rules</button>',
            '<button id="importCookie" class="r34-btn" type="button">Import Cookie</button>',
        ].join('');
        panel.appendChild(smartSkip);

        const form = document.createElement('form');
        const groupedFeatures = {
            'Core': ['favoriteOnMouse', 'removeDuplicates', 'removeAnnoyances', 'fixPaginatorLinks', 'removePidParameter', 'restoreDeletedPost'],
            'Performance': ['nativeLazyLoading'],
            'Visual': ['collapsibleHeader', 'hideBlacklisted', 'hideEmptyThumbSpans', 'faviconChanger', 'pageIndicator', 'removeThumbTitles', 'cleanupFavoritesArtifacts']
        };
        const descriptions = {
            favoriteOnMouse: 'Favorisieren mit Seitentaste (X1)',
            removeDuplicates: 'Entfernt doppelte Thumbnails auf der Seite',
            removeAnnoyances: 'Entfernt Werbung und störende Elemente',
            fixPaginatorLinks: 'Repariert defekte Paginierungs-Links',
            removePidParameter: 'Entfernt unnötige PID-Parameter aus URLs',
            restoreDeletedPost: 'Stellt gelöschte Posts über die API wieder her',
            nativeLazyLoading: 'Aktiviert natives Lazy Loading für Bilder',
            collapsibleHeader: 'Header klappt automatisch ein/aus',
            hideBlacklisted: 'Versteckt geblacklistete Inhalte',
            hideEmptyThumbSpans: 'Entfernt leere Thumbnail-Container',
            faviconChanger: 'Ändert das Favicon je nach Seite',
            pageIndicator: 'Zeigt aktuelle Seitennummer an',
            removeThumbTitles: 'Entfernt Tooltips von Thumbnails',
            cleanupFavoritesArtifacts: 'Räumt Lücken/Reste auf Favoriten-Seiten auf'
        };

        Object.entries(groupedFeatures).forEach(([group, keys]) => {
            let sectionHtml = `<strong>${group}</strong>`;
            keys.forEach(key => {
                sectionHtml += `<label><input type="checkbox" name="${key}" ${CONFIG[key] ? 'checked' : ''}> ${key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}`;
                if (descriptions[key]) sectionHtml += `<span class="tooltip-info" title="${descriptions[key]}"> ℹ️</span>`;
                sectionHtml += `</label>`;
            });
            form.insertAdjacentHTML('beforeend', sectionHtml);
        });

        form.insertAdjacentHTML('beforeend', `<div><button type="submit" class="save-btn">💾 Save & Reload</button><button type="button" class="cancel-btn">❌ Cancel</button></div>`);
        panel.appendChild(form);

        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const formData = new FormData(form);
            const newConfig = {};
            Object.keys(DEFAULT_CONFIG).forEach(key => newConfig[key] = formData.has(key));
            safeStorageSet('r34_feature_flags', JSON.stringify(newConfig));
            location.reload();
        });
        form.querySelector('.cancel-btn').addEventListener('click', () => panel.style.display = 'none');

        // --- SmartSkip+ Verdrahtung (Tag Hider) ---
        // WICHTIG: Das Panel wird erst am Ende von setupControlPanel in den
        // Body gehängt. Deshalb hier NIE document.getElementById verwenden,
        // sondern im bereits erzeugten Panel-Knoten suchen.
        const skipToggleBtn = smartSkip.querySelector('#toggleSkip');
        const skipEditBtn = smartSkip.querySelector('#editTags');
        const skipImportBtn = smartSkip.querySelector('#importCookie');
        skipToggleBtn.addEventListener('click', () => {
            const nowEnabled = TAG.toggle();
            skipToggleBtn.textContent = nowEnabled ? 'Disable 🔴' : 'Enable 🟢';
        });
        skipEditBtn.addEventListener('click', TAG.openRules);
        skipImportBtn.addEventListener('click', TAG.openCookie);

        // Rechtsklick auf Button oder Panel → Panel komplett ausblenden (dauerhaft)
        const hidePanelCompletely = () => {
            toggleBtn.remove();
            panel.remove();
            safeStorageSet('r34_button_visible', 'false');
            isVisible = false;
        };
        toggleBtn.addEventListener('contextmenu', e => { e.preventDefault(); hidePanelCompletely(); });
        panel.addEventListener('contextmenu', e => { e.preventDefault(); hidePanelCompletely(); });

        let suppressNextPanelClick = false;
        toggleBtn.addEventListener('click', () => {
            if (suppressNextPanelClick) {
                suppressNextPanelClick = false;
                return;
            }
            const rect = toggleBtn.getBoundingClientRect();
            panel.style.left = `${rect.left}px`;
            panel.style.top = `${rect.bottom + window.scrollY + 5}px`;
            panel.style.display = panel.style.display === 'none' ? 'block' : 'none';
        });
        toggleBtn.addEventListener('mousedown', e => {
            if (e.button !== 0) return;
            e.preventDefault();
            const rect = toggleBtn.getBoundingClientRect();
            const shiftX = e.clientX - rect.left;
            const shiftY = e.clientY - rect.top;
            const startX = e.pageX;
            const startY = e.pageY;
            let hasMoved = false;
            const dragThreshold = 5;
            const moveAt = (pageX, pageY) => {
                toggleBtn.style.left = `${pageX - shiftX}px`;
                toggleBtn.style.top = `${pageY - shiftY}px`;
            };
            const onMouseMove = moveEvent => {
                if (!hasMoved && Math.hypot(moveEvent.pageX - startX, moveEvent.pageY - startY) < dragThreshold) return;
                hasMoved = true;
                suppressNextPanelClick = true;
                moveAt(moveEvent.pageX, moveEvent.pageY);
            };
            const onMouseUp = () => {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
                if (!hasMoved) {
                    suppressNextPanelClick = false;
                    return;
                }
                safeStorageSet('r34_button_pos', JSON.stringify({
                    top: parseInt(toggleBtn.style.top, 10) || 0,
                    left: parseInt(toggleBtn.style.left, 10) || 0,
                }));
                // Falls der Browser nach einem Drag keinen click feuert,
                // darf der Zustand keinen späteren echten Klick verschlucken.
                setTimeout(() => { suppressNextPanelClick = false; }, 250);
            };
            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
        toggleBtn.ondragstart = () => false;

        document.addEventListener('keydown', e => {
            if (e.altKey && e.key.toLowerCase() === 'p' && !isTyping()) {
                e.preventDefault();
                const isNowVisible = document.body.contains(toggleBtn);
                if (isNowVisible) {
                    toggleBtn.remove();
                    panel.remove();
                    safeStorageSet('r34_button_visible', 'false');
                } else {
                    document.body.appendChild(toggleBtn);
                    document.body.appendChild(panel);
                    safeStorageSet('r34_button_visible', 'true');
                }
            }
        });

        if (isVisible) {
            document.body.appendChild(toggleBtn);
            document.body.appendChild(panel);
        }
    };

    // --- CLEANUP FUNKTION ---
    const cleanup = () => {
        observers.forEach(obs => {
            try { obs.disconnect(); } catch (e) { console.debug('Observer disconnect failed:', e); }
        });
        observers = [];
    };

    // --- MAIN INITIALIZATION & OBSERVER ---
    const init = async () => {

        // FOUC-Schutz: Tag-Hider SOFORT und synchron starten, bevor irgendein
        // await (Options-Seite, API-Key-Check) läuft – sonst blitzen
        // geblacklistete Karten kurz auf, bevor sie ausgeblendet werden.
        TAG.initObservers();
        TAG.processAll();

        await handleOptionsPage();
        let canRestore = false;
        if (CONFIG.restoreDeletedPost) canRestore = await checkApiKey();
        if (CONFIG.favoriteOnMouse) setupFavoriteOnHover();
        if (CONFIG.collapsibleHeader) setupCollapsibleHeader();
        setupControlPanel();
        setupSidebarIntegration();
        // Kein zweites initObservers/processAll: Guard macht es idempotent,
        // runAll() darunter verarbeitet den kompletten DOM.
        if (typeof GM_registerMenuCommand === 'function') {
            GM_registerMenuCommand('Toggle r34 Panel', () => {
                const p = document.querySelector('.r34-panel');
                if (p) p.style.display = p.style.display === 'none' ? 'block' : 'none';
            });
        }
        if (CONFIG.restoreDeletedPost && canRestore && getRoute().isPostView) setTimeout(restoreDeletedPost, 500);

        const runAll = (contexts = [document]) => {
            const unique = dedupeContexts(contexts);
            // Tag-Hider EINMAL pro Batch – processAll() scannt ohnehin das ganze Dokument
            TAG.processAll();
            unique.forEach(ctx => {
                if (CONFIG.hideBlacklisted) hideBlacklisted(ctx);
                if (CONFIG.removeDuplicates) removeDuplicateThumbnails(ctx);
                if (CONFIG.removeAnnoyances) removeAnnoyances(ctx);
                if (CONFIG.fixPaginatorLinks) fixPaginatorLinks(ctx);
                if (CONFIG.removePidParameter) removePidParameter(ctx);
                if (CONFIG.nativeLazyLoading) setNativeLazyLoading(ctx);
                if (CONFIG.removeThumbTitles) removeThumbTitle(ctx);
            });
            // Leere Thumb-Spans erst nach dem Paint prüfen – blockiert den Load nicht mehr
            if (CONFIG.hideEmptyThumbSpans) {
                const defer = window.requestIdleCallback || ((cb) => setTimeout(cb, 200));
                defer(() => unique.forEach(ctx => hideEmptyThumbSpans(ctx)));
            }
            if (CONFIG.cleanupFavoritesArtifacts) cleanupFavoritesArtifacts();
        };

        runAll();
        if (CONFIG.pageIndicator) updatePageIndicator();
        if (CONFIG.faviconChanger) updateFavicon();

        const addedNodesBuffer = new Set();
        let routeTransitionPending = false;
        let routeTransitionHref = null;
        let routeTransitionStartedAt = 0;
        let lastRelevantMutationAt = 0;
        let routeTransitionBaseline = '';
        let routeTransitionBaselineNodes = null;
        let routeChangeTimer = null;

        const processAddedNodes = debounce(() => {
            // Bei einer SPA-Navigation wartet der vollständige Route-Scan auf
            // eine ruhige DOM-Phase. So werden alte und neue Thumbnails nicht
            // versehentlich gemeinsam in den Duplicate-Cache aufgenommen.
            if (routeTransitionPending || addedNodesBuffer.size === 0) return;
            runAll(Array.from(addedNodesBuffer));
            addedNodesBuffer.clear();
        }, CONSTANTS.DEBOUNCE_MUTATION_MS);

        const getRouteContentNodes = (href) => {
            const route = getRoute(href);
            if (route.isPostView) {
                return {
                    primary: document.querySelector('.status-notice'),
                    secondary: document.querySelector('#fit-to-screen'),
                    media: document.querySelector('#fit-to-screen')?.firstElementChild,
                };
            }
            if (route.isFavoritesView || (route.page === 'post' && route.section === 'list')) {
                const content = document.querySelector('#content');
                return {
                    primary: content,
                    secondary: content?.querySelector('div.image-list') || document.querySelector('div.image-list'),
                    media: null,
                };
            }
            return { primary: null, secondary: null, media: null };
        };

        const getRouteContentSignature = (href) => {
            const route = getRoute(href);
            if (route.isPostView) {
                const notice = document.querySelector('.status-notice');
                const fitToScreen = document.querySelector('#fit-to-screen');
                const media = fitToScreen?.firstElementChild;
                return [
                    'post',
                    notice?.textContent?.slice(0, 200) || '',
                    fitToScreen?.childElementCount || 0,
                    media?.tagName || '',
                    media?.getAttribute?.('src') || '',
                ].join('|');
            }

            if (route.isFavoritesView || (route.page === 'post' && route.section === 'list')) {
                const content = document.querySelector('#content');
                const imageList = content?.querySelector('div.image-list') || document.querySelector('div.image-list');
                const thumbs = imageList ? Array.from(imageList.querySelectorAll('span.thumb')) : [];
                const thumbIds = thumbs.map(thumb => thumb.id).join(',');
                return [
                    'list',
                    content?.childElementCount || 0,
                    imageList?.childElementCount || 0,
                    thumbIds,
                ].join('|');
            }

            return `${route.page || ''}|${route.section || ''}|${route.url.search}`;
        };

        const isRouteContentReady = (href) => {
            const route = getRoute(href);
            if (!(route.isPostView || route.isFavoritesView || (route.page === 'post' && route.section === 'list'))) {
                return true;
            }

            if (getRouteContentSignature(href) !== routeTransitionBaseline) return true;

            const currentNodes = getRouteContentNodes(href);
            const baselineNodes = routeTransitionBaselineNodes;
            return Boolean(
                baselineNodes &&
                (currentNodes.primary !== baselineNodes.primary ||
                 currentNodes.secondary !== baselineNodes.secondary ||
                 currentNodes.media !== baselineNodes.media)
            );
        };

        const mutationTouchesRouteContent = (mutation) => {
            const contentSelector = '#content, div.image-list, .status-notice, #fit-to-screen';
            const target = mutation.target?.nodeType === 1 ? mutation.target : mutation.target?.parentElement;
            if (target?.closest?.(contentSelector)) return true;

            const changedNodes = [...mutation.addedNodes, ...mutation.removedNodes];
            return changedNodes.some(node =>
                                     node.nodeType === 1 &&
                                     (node.matches?.(contentSelector) || node.querySelector?.(contentSelector))
                                    );
        };

        const scheduleRouteScan = () => {
            clearTimeout(routeChangeTimer);
            routeChangeTimer = setTimeout(() => {
                if (!routeTransitionPending) return;

                const now = performance.now();
                const elapsed = now - routeTransitionStartedAt;
                const quietFor = now - lastRelevantMutationAt;
                const maxWait = CONSTANTS.ROUTE_TRANSITION_MAX_WAIT_MS;
                const contentReady = isRouteContentReady(routeTransitionHref);

                if ((elapsed < maxWait && quietFor < CONSTANTS.DEBOUNCE_URL_MS) ||
                    (elapsed < maxWait && !contentReady)) {
                    scheduleRouteScan();
                    return;
                }

                if (location.href !== routeTransitionHref) {
                    routeTransitionPending = false;
                    routeTransitionBaselineNodes = null;
                    addedNodesBuffer.clear();
                    return;
                }

                // Nach dem maximalen Wartefenster wird immer einmal der
                // aktuelle DOM verarbeitet. Die Fingerprint-Prüfung verzögert
                // den Scan nur während eines laufenden Content-Austauschs;
                // sie darf eine Route nicht dauerhaft unverarbeitet lassen.
                routeTransitionPending = false;
                addedNodesBuffer.clear();
                if (CONFIG.removeDuplicates && typeof removeDuplicateThumbnails.reset === 'function') {
                    removeDuplicateThumbnails.reset();
                }
                runAll();
                routeTransitionBaselineNodes = null;
                if (CONFIG.pageIndicator) updatePageIndicator();
                if (CONFIG.restoreDeletedPost && canRestore && getRoute(routeTransitionHref).isPostView) {
                    restoreDeletedPost();
                }
            }, CONSTANTS.DEBOUNCE_URL_MS);
        };

        const observer = new MutationObserver((mutations) => {
            let needsUpdate = false;
            for (const m of mutations) {
                if (routeTransitionPending && mutationTouchesRouteContent(m)) {
                    lastRelevantMutationAt = performance.now();
                    scheduleRouteScan();
                }

                for (const n of m.addedNodes) {
                    if (n.nodeType === 1) {
                        if (n.id === 'content') {
                            addedNodesBuffer.clear();
                            addedNodesBuffer.add(n);
                            needsUpdate = true;
                            break;
                        }
                        const hasThumb = n.matches?.('.thumb') ||
                              n.classList?.contains('image-list') ||
                              (n.querySelector && n.querySelector('.thumb'));
                        // Auf Favoriten-Seiten kann der letzte pagetual-Batch NUR aus
                        // <br>-Elementen und/oder dem Show/Hide-Div bestehen, ohne
                        // jegliches .thumb-Element. Ohne diesen Zusatz-Check würde
                        // hasThumb hier false bleiben und runAll() (also auch
                        // cleanupFavoritesArtifacts) nie für diesen Batch laufen -
                        // die <br> blieben dauerhaft als Lücke im DOM zurück.
                        const isFavoritesArtifact = CONFIG.cleanupFavoritesArtifacts &&
                              getRoute().isFavoritesView &&
                              (n.tagName === 'BR' || n.querySelector?.('a#pi') || n.matches?.('a#pi'));
                        if (hasThumb || isFavoritesArtifact) {
                            addedNodesBuffer.add(n);
                            needsUpdate = true;
                        }
                    }
                }
            }
            if (needsUpdate && !routeTransitionPending) processAddedNodes();
        });
        observers.push(observer);
        // Die globale Überwachung bleibt bewusst auf Strukturänderungen
        // beschränkt. Während einer Route-Transition prüft scheduleRouteScan()
        // den DOM-Fingerprint ohnehin wiederholt; dadurch werden auch In-place-
        // Änderungen erkannt, ohne dauerhaft jedes style/class/src-Attribut und
        // jede Textänderung im gesamten Body zu beobachten.
        observer.observe(document.body, { childList: true, subtree: true });

        let lastHref = location.href;
        const handleUrlChangeImmediate = () => {
            const newUrl = new URL(location.href);
            const oldUrl = new URL(lastHref);
            if (newUrl.href === oldUrl.href) return;

            // Query-Änderungen sind bei Rule34 häufig echte Seitenwechsel,
            // obwohl pathname (/index.php) gleich bleibt.
            const isPageChange =
                  newUrl.pathname !== oldUrl.pathname ||
                  newUrl.search !== oldUrl.search;

            lastHref = newUrl.href;
            TAG.reloadForRoute();

            if (CONFIG.removeDuplicates && typeof removeDuplicateThumbnails.reset === 'function') {
                removeDuplicateThumbnails.reset();
            }
            if (isPageChange) {
                if (CONFIG.faviconChanger) updateFavicon();
                if (CONFIG.pageIndicator) updatePageIndicator();

                // Rule34 aktualisiert den DOM bei SPA-Navigation oft erst nach
                // pushState/popstate. Der vollständige Scan wartet deshalb auf
                // eine kurze ruhige DOM-Phase, maximal jedoch wenige Debounce-
                // Intervalle. Relevante Mutationen verlängern diese Ruhephase.
                routeTransitionPending = true;
                routeTransitionHref = newUrl.href;
                routeTransitionStartedAt = performance.now();
                lastRelevantMutationAt = routeTransitionStartedAt;
                routeTransitionBaseline = getRouteContentSignature(routeTransitionHref);
                routeTransitionBaselineNodes = getRouteContentNodes(routeTransitionHref);
                addedNodesBuffer.clear();
                scheduleRouteScan();
            }
        };

        const debouncedHeadObserver = debounce(handleUrlChangeImmediate, CONSTANTS.DEBOUNCE_URL_MS);
        const headObserver = new MutationObserver(debouncedHeadObserver);
        observers.push(headObserver);
        headObserver.observe(document.head || document.documentElement, { childList: true, subtree: true });

        window.addEventListener('popstate', handleUrlChangeImmediate);
        window.addEventListener('pushstate', handleUrlChangeImmediate);
        window.addEventListener('replacestate', handleUrlChangeImmediate);
        window.addEventListener('beforeunload', cleanup);

        const wrapHistoryMethod = (type) => {
            const orig = history[type];
            return function() {
                const rv = orig.apply(this, arguments);
                window.dispatchEvent(new Event(type.toLowerCase()));
                return rv;
            };
        };
        history.pushState = wrapHistoryMethod('pushState');
        history.replaceState = wrapHistoryMethod('replaceState');
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();