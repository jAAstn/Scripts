import { getRoute, observers } from './core.js';
import { normalizeTag, v2ToAst, astToText, walkTokens, parseRulesInput, compileRules, anyRuleMatches } from './parser.js';
import { refreshBlacklistedSidebar } from './sidebar.js';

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

export { TAG };
