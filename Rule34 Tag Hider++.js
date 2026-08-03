// ==UserScript==
// @name         Rule34 Tag Hider++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      7.6
// @description  Hides forbidden tags with full expression parser: | OR, &/whitespace AND, ! negation, (parens), // comments. Optimized literal/wildcard compiler, duplicate-injection guard, attribute-aware Infinite Scroll filtering, auto-next-page, live stats, cookie diff/merge dialog, and dry-run sandbox tester.
// @match        https://rule34.xxx/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// @icon         https://i.imgur.com/A4mCAUN.png
// @run-at       document-end
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(function () {
    'use strict';

    // Guard against duplicate injection in the same document. The DOM check
    // also covers userscript managers that execute each script in an isolated
    // sandbox where a window property is not shared between injections.
    var existingUi = document.getElementById('r34_tag_hider_ui');
    if (window.__r34thV76Active || existingUi) {
        // A generic legacy panel means another Rule34 Tag Hider instance is
        // still installed. Do not create a second observer/UI; the console
        // message makes that setup problem visible instead of failing silently.
        if (existingUi && existingUi.dataset.r34thVersion !== '7.6') {
            try { console.warn('[SmartSkip+v7.6] skipped: another Tag Hider instance is already active'); } catch (e) { /* ignore */ }
        }
        return;
    }
    window.__r34thV76Active = true;

    // Diagnostic banner — open the browser console to see whether the script
    // actually loaded (rule34 / extensions can silently no-op on some setups).
    try { console.info('[SmartSkip+v7.6] init', {
        href: location.href,
        timeOrigin: (window.performance && performance.timeOrigin) || null,
    }); } catch (e) { /* ignore */ }

    // ===========================================================================
    // STORAGE KEYS (versioned prefix so legacy keys can co-exist)
    // ===========================================================================

    // NOTE: storage keys must stay stable across the full keyspace so users
    // upgrading from any prior version keep their settings (panel position,
    // enable flag, UI visibility, rule data).
    var K = {
        rules: 'r34th_rules_v3',         // [{kind: 'or'|'and'|'not'|'word', ...}, ...]
        rulesLegacyV2: 'r34th_rules_v2', // [{ orGroups: [[tokens], ...] }, ...]
        rulesLegacy: 'forbiddenTags',    // legacy v1: string[] of tokens
        enabledLegacy: 'enabled',        // legacy v1 key
        uiVisibleLegacy: 'uiVisible',    // legacy v1 key
        uiPosLegacy: 'uiPosition',       // legacy v1 key
        stats: 'r34th_stats',            // { processed, hidden }
        enabled: 'r34th_enabled',
        uiVisible: 'r34th_ui_visible',
        uiPos: 'r34th_ui_pos',
        autoAdvance: 'r34th_auto_advance',
    };

    function safeGet(key, fallback) {
        try { var v = GM_getValue(key, fallback); return (v === undefined || v === null) ? fallback : v; }
        catch (e) { return fallback; }
    }
    function safeSet(key, value) { try { GM_setValue(key, value); } catch (e) { /* ignore */ } }

    // ===========================================================================
    // STYLES
    // ===========================================================================

    GM_addStyle([
        '#r34_tag_hider_ui{background:#222;color:#fff;padding:6px 8px;border-radius:0px;z-index:99999;font-size:13px;border:1px solid #444;user-select:none;box-shadow:0 4px 6px rgba(0,0,0,.3);transition:opacity .2s;font-family:ui-sans-serif,system-ui,sans-serif}',
        '#r34_tag_hider_ui_header{cursor:move;border-bottom:1px solid #444;padding-bottom:5px;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;gap:8px}',
        '#r34_tag_hider_ui_header b{font-size:13px}',
        '#r34_tag_hider_ui_header .close{font-size:14px;color:#aaa;cursor:pointer;font-weight:700;line-height:1;background:none;border:0;padding:0;font-family:inherit}',
        '#r34_tag_hider_ui_header .close:hover{color:#fff}',
        '#r34_tag_hider_ui_header .close:focus-visible{outline:2px solid #6cf;outline-offset:1px;border-radius:2px}',
        '.r34-btn:focus-visible{outline:2px solid #6cf;outline-offset:1px}',
        '.r34-tag-action:focus-visible{outline:2px solid #6cf;outline-offset:1px}',
        '.r34-btn{margin-top:4px;width:100%;cursor:pointer;font-size:12px;background:#333;color:#fff;border:1px solid #555;padding:5px 8px;border-radius:3px;transition:background .15s;box-sizing:border-box;text-align:center}',
        '.r34-btn:hover{background:#444}',
        '.r34-btn:active{filter:brightness(1.2)}',
        '#r34_tag_hider_stats{display:flex;justify-content:space-between;gap:8px;background:#1a1a1a;padding:4px 8px;border-radius:3px;margin-top:6px;font-size:11px;color:#aaa;align-items:center}',
        '#r34_tag_hider_stats b{color:#fff}',
        '#r34_tag_hider_stats .reset{cursor:pointer;color:#6cf}',
        '.r34-modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.6);z-index:100000;display:flex;align-items:center;justify-content:center;font-family:ui-sans-serif,system-ui,sans-serif}',
        '.r34-modal-box{background:#222;color:#fff;border:1px solid #444;border-radius:6px;padding:14px 16px;min-width:340px;max-width:90vw;max-height:none;overflow-y:auto;box-shadow:0 6px 18px rgba(0,0,0,.5)}',
        '.r34-modal-box h3{margin:0 0 8px;font-size:14px}',
        '.r34-modal-box textarea{width:100%;height:685px;min-height:9em;background:#1a1a1a;color:#fff;border:1px solid #444;border-radius:3px;padding:6px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:12px;resize:vertical;box-sizing:border-box;}',
        '.r34-modal-box .r34-pill{display:inline-block;background:#1a1a1a;padding:2px 6px;border-radius:10px;font-size:11px;margin:2px;color:#ddd}',
        '.r34-modal-box .actions{display:flex;gap:6px;margin-top:10px;flex-wrap:wrap}',
        '.r34-modal-box .hint{font-size:11px;color:#aaa;margin-top:8px;line-height:1.45}',
        '.r34-modal-box code{background:#1a1a1a;padding:1px 4px;border-radius:2px;color:#cfc}',
        '.r34-tag-list{background:#1a1a1a;padding:6px 8px;border-radius:3px;max-height:14em;overflow-y:auto;font-size:11px;margin:6px 0;line-height:1.4}',
    ].join('\n'));

    // ===========================================================================
    // RULE EXPRESSION PARSER
    //   Full expression syntax with precedence:
    //     • `//`     comment (rest of line)
    //     • `!tag`   negation (highest precedence)
    //     • `tag & tag2`  AND  (whitespace also AND)
    //     • `tag | tag2`  OR   (lowest precedence)
    //     • `( ... )`     grouping
    //   Inspired by Framework.TagQueryEngine + Brazen's parseRule helpers, but
    //   produces a serialized AST so we keep precedence/negation intact across
    //   round-trips through the editor textarea.
    // ===========================================================================

    function normalizeTag(t) {
        return String(t == null ? '' : t).trim().toLowerCase().replace(/\s+/g, '_');
    }

    function wildcardToRegex(pattern) {
        var placeholders = [];
        var temp = String(pattern).replace(/\*/g, function () {
            var ph = '__W' + placeholders.length + '__';
            placeholders.push(ph);
            return ph;
        });
        temp = temp.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
        placeholders.forEach(function (p) { temp = temp.split(p).join('.*'); });
        return new RegExp('^' + temp + '$', 'i');
    }

    /** Tokenize a rule line into {type, value?} entries. Whitespace discarded. */
    function tokenizeRule(line) {
        var raw = String(line).split('//')[0];
        var tokens = [];
        for (var i = 0; i < raw.length;) {
            var c = raw[i];
            if (c === ' ' || c === '\t' || c === '\r' || c === '\n') { i++; continue; }
            if (c === '(' || c === ')') { tokens.push({ type: c }); i++; continue; }
            if (c === '|') { tokens.push({ type: '|' }); i++; continue; }
            if (c === '&') { tokens.push({ type: '&' }); i++; continue; }
            if (c === '!') { tokens.push({ type: '!' }); i++; continue; }
            var j = i;
            while (j < raw.length && ' \t\r\n&|()!'.indexOf(raw[j]) === -1) j++;
            var word = normalizeTag(raw.slice(i, j));
            if (word) tokens.push({ type: 'word', value: word });
            i = j;
        }
        return tokens;
    }

    /** Recursive-descent precedence parser. Returns an AST node or null. */
    function parseRuleLine(line) {
        var tokens = tokenizeRule(line);
        if (!tokens.length) return null;
        var pos = 0;
        function peek() { return tokens[pos]; }
        function parseExpr() { return parseOr(); }
        function parseOr() {
            var left = parseAnd();
            while (peek() && peek().type === '|') {
                pos++;
                var right = parseAnd();
                left = { kind: 'or', a: left, b: right };
            }
            return left;
        }
        function parseAnd() {
            var left = parseNot();
            while (peek() && (peek().type === '&' || peek().type === 'word' || peek().type === '!' || peek().type === '(')) {
                if (peek().type === '&') pos++;
                var right = parseNot();
                left = { kind: 'and', a: left, b: right };
            }
            return left;
        }
        function parseNot() {
            if (peek() && peek().type === '!') {
                pos++;
                return { kind: 'not', child: parsePrimary() };
            }
            return parsePrimary();
        }
        function parsePrimary() {
            var t = peek();
            if (!t) return null;
            if (t.type === '(') {
                pos++;
                var inner = parseExpr();
                if (peek() && peek().type === ')') pos++;
                return inner;
            }
            if (t.type === 'word') {
                pos++;
                return { kind: 'word', value: t.value };
            }
            pos++; // recover from unexpected tokens
            return null;
        }
        var ast = parseExpr();
        return ast || null;
    }

    /**
     * Re-emit an AST as a string with parens inserted where precedence demands it,
     * so the user-visible text round-trips correctly through the editor.
     */
    var AST_PREC = { 'or': 1, 'and': 2, 'not': 3, 'word': 4 };
    function astToText(ast) {
        return renderPrec(ast, 0);
    }
    function renderPrec(node, parentPrec) {
        if (!node) return '';
        if (node.kind === 'word') return node.value;
        var myPrec = AST_PREC[node.kind];
        var str;
        if (node.kind === 'or') {
            str = renderPrec(node.a, myPrec) + ' | ' + renderPrec(node.b, myPrec);
        } else if (node.kind === 'and') {
            str = renderPrec(node.a, myPrec) + ' ' + renderPrec(node.b, myPrec);
        } else if (node.kind === 'not') {
            str = '!' + renderPrec(node.child, myPrec);
        }
        return myPrec < parentPrec ? '(' + str + ')' : str;
    }

    /** Walk an AST collecting every token (used for the cookie-diff "what we have" set). */
    function walkTokens(ast, out) {
        if (!ast) return;
        switch (ast.kind) {
            case 'word':
                out.push(ast.value);
                return;
            case 'and':
            case 'or':
                walkTokens(ast.a, out);
                walkTokens(ast.b, out);
                return;
            case 'not':
                walkTokens(ast.child, out);
                return;
        }
    }

    /**
     * Compile AST → matcher `(postTagSet, postTagsArray) → boolean`.
     * Literals use Set lookup; wildcards fall through to per-tag regex checks.
     */
    function compileAst(ast) {
        if (!ast) return function () { return true; };
        if (ast.kind === 'word') {
            var word = ast.value;
            if (word.indexOf('*') === -1) {
                return function (set /* , tags */) { return set.has(word); };
            }
            var regex = wildcardToRegex(word);
            return function (set, tags) {
                for (var i = 0; i < tags.length; i++) if (regex.test(tags[i])) return true;
                return false;
            };
        }
        if (ast.kind === 'and') {
            var a = compileAst(ast.a);
            var b = compileAst(ast.b);
            return function (set, tags) { return a(set, tags) && b(set, tags); };
        }
        if (ast.kind === 'or') {
            var oa = compileAst(ast.a);
            var ob = compileAst(ast.b);
            return function (set, tags) { return oa(set, tags) || ob(set, tags); };
        }
        if (ast.kind === 'not') {
            var nc = compileAst(ast.child);
            return function (set, tags) { return !nc(set, tags); };
        }
        return function () { return true; };
    }

    /** One-time v2 `{orGroups}` → AST conversion (kept for users who installed v4 once). */
    function v2ToAst(rule) {
        if (!rule || !Array.isArray(rule.orGroups) || !rule.orGroups.length) return null;

        var branches = [];
        for (var i = 0; i < rule.orGroups.length; i++) {
            var g = rule.orGroups[i];
            if (!Array.isArray(g) || !g.length) continue;
            var acc = null;
            for (var j = 0; j < g.length; j++) {
                var raw = String(g[j] || '');
                var isNeg = raw.charAt(0) === '-';
                var w = normalizeTag(isNeg ? raw.slice(1) : raw);
                if (!w) continue;
                var wnode = { kind: 'word', value: w };
                var node = isNeg ? { kind: 'not', child: wnode } : wnode;
                acc = acc ? { kind: 'and', a: acc, b: node } : node;
            }
            if (acc) branches.push(acc);
        }
        if (!branches.length) return null;
        var result = branches[0];
        for (var k = 1; k < branches.length; k++) result = { kind: 'or', a: result, b: branches[k] };
        return result;
    }

    /** Convert textarea input (string) or legacy array into an AST array. */
    function parseRulesInput(input) {
        if (Array.isArray(input)) {
            return input.map(function (line) { return parseRuleLine(String(line)); }).filter(Boolean);
        }
        return String(input == null ? '' : input)
            .split(/[\n,;]/)
            .map(function (line) { return parseRuleLine(line); })
            .filter(Boolean);
    }

    function compileRules(asts) { return asts.map(compileAst); }

    function anyRuleMatches(compiled, postTags) {
        if (!postTags || !postTags.length) return false;
        var postTagSet = new Set(postTags);
        for (var i = 0; i < compiled.length; i++) {
            if (compiled[i](postTagSet, postTags)) return true;
        }
        return false;
    }

    // ===========================================================================
    // COOKIE IMPORT (Rule34 stores `tag_blacklist` as space/+ separated tokens,
    // possibly double-URL-encoded by the site JS)
    // ===========================================================================

    function getTagsFromCookie() {
        try {
            var match = document.cookie.match(new RegExp('(^| )tag_blacklist=([^;]+)'));
            if (match) {
                var raw = decodeURIComponent(match[2]);
                if (raw.indexOf('%') !== -1) raw = decodeURIComponent(raw);
                return raw.split(/[\s+]+/).map(normalizeTag).filter(function (t) { return t.length > 0; });
            }
        } catch (e) { /* ignore */ }
        return [];
    }

    // ===========================================================================
    // STATE / MIGRATION
    // ===========================================================================

    // -- Stats uses {processed, hidden}; restore a sensible default if shape is bad.
    var stats = safeGet(K.stats, { processed: 0, hidden: 0 });
    if (typeof stats.processed !== 'number' || stats.processed < 0) stats.processed = 0;
    if (typeof stats.hidden !== 'number' || stats.hidden < 0) stats.hidden = 0;

    // -- Boolean state: fall back to the v1 keys when the v3 prefix is unset so
    //    upgrading does not silently flip enable flag / panel visibility.
    function loadBool(primaryKey, legacyKey, fallback) {
        var v = safeGet(primaryKey, undefined);
        if (v === undefined) v = safeGet(legacyKey, fallback);
        // Treat literal `false` and the string 'false' as the same off-state.
        return v !== false && v !== 'false';
    }
    var enabled = loadBool(K.enabled, K.enabledLegacy, true);
    var uiVisible = loadBool(K.uiVisible, K.uiVisibleLegacy, true);    var autoAdvance = safeGet(K.autoAdvance, true);

    // Module-scope rule storage. Declared before any read/write site so the
    // synchronous top-level assignments below (`rules = loadRules()`,
    // `compiled = compileRules(rules)`) never trip a strict-mode ReferenceError.
    var rules = [];
    var compiled = [];

    // -- Panel position: prefer new key, fall back to legacy object, else default.
    //    Declared at module scope (IIFE + undeclared 'uiPos =' would throw under
    //    'use strict').
    var legacyPos = safeGet(K.uiPosLegacy, undefined);
    var newPos = safeGet(K.uiPos, undefined);
    var uiPos = (newPos && typeof newPos === 'object') ? newPos
    : (legacyPos && typeof legacyPos === 'object') ? legacyPos
    : { top: '10px', right: '10px' };
    if (typeof uiPos.top !== 'string') uiPos.top = '10px';
    if (typeof uiPos.left !== 'string' && typeof uiPos.right !== 'string') uiPos.right = '10px';

    /**
     * Migrate in priority order: current AST (v3) → legacy orGroups shape (v2) →
     * legacy per-line string tokens (v1) → cookie seed. Mixed items in any array
     * are normalized to AST entries.
     */
    function loadRules() {
        var v3 = safeGet(K.rules, null);
        if (Array.isArray(v3) && v3.length > 0) {
            var allAsts = v3.every(function (r) { return r && typeof r.kind === 'string'; });
            if (allAsts) return v3;
            // Mix of AST + legacy orGroups → convert legacy entries.
            var converted = v3.map(function (r) {
                if (r && typeof r.kind === 'string') return r;
                if (r && Array.isArray(r.orGroups)) return v2ToAst(r);
                return null;
            }).filter(Boolean);
            if (converted.length) {
                safeSet(K.rules, converted);
                return converted;
            }
        }
        var v2 = safeGet(K.rulesLegacyV2, null);
        if (Array.isArray(v2) && v2.length > 0) {
            var migrated = v2.map(v2ToAst).filter(Boolean);
            if (migrated.length) {
                safeSet(K.rules, migrated);
                return migrated;
            }
        }
        var v1 = safeGet(K.rulesLegacy, []);
        if (Array.isArray(v1) && v1.length) {
            var seed = v1.map(function (t) {
                var w = normalizeTag(t);
                return w ? { kind: 'word', value: w } : null;
            }).filter(Boolean);
            if (seed.length) {
                safeSet(K.rules, seed);
                return seed;
            }
        }
        var cookie = getTagsFromCookie();
        if (cookie.length) {
            var fromCookie = cookie.map(function (t) { return { kind: 'word', value: t }; });
            safeSet(K.rules, fromCookie);
            return fromCookie;
        }
        return [];
    }

    function saveRules(newRules) {
        rules = newRules;
        compiled = compileRules(rules);
        safeSet(K.rules, rules);
    }

    rules = loadRules();
    compiled = compileRules(rules);

    // ===========================================================================
    // STATS
    // ===========================================================================

    function bumpStats(processedDelta, hiddenDelta) {
        if (processedDelta) stats.processed += processedDelta;
        if (hiddenDelta) stats.hidden += hiddenDelta;
    }
    function resetStats() {
        stats = { processed: 0, hidden: 0 };
        safeSet(K.stats, stats);
        updateStatsUi();
    }
    function updateStatsUi() {
        var p = document.getElementById('r34-stats-processed');
        var h = document.getElementById('r34-stats-hidden');
        if (p) p.textContent = stats.processed;
        if (h) h.textContent = stats.hidden;
        safeSet(K.stats, stats);
    }

    // ===========================================================================
    // MODAL / DIALOG HELPERS
    // ===========================================================================

    function escapeHtml(s) {
        return String(s).replace(/[&<>"']/g, function (c) {
            return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
        });
    }

    /**
     * Build a generic modal. Actions array of { label, onClick(box), closeOnClick, afterClose(result, overlay) }.
     * Clicking the overlay backdrop or a "Cancel" action closes without extra callbacks.
     */
    function buildModal(title, bodyHtml, actions) {
        var overlay = document.createElement('div');
        overlay.className = 'r34-modal-overlay';

        var box = document.createElement('div');
        box.className = 'r34-modal-box';
        box.innerHTML = '<h3>' + escapeHtml(title) + '</h3>' + (bodyHtml || '');

        if (actions && actions.length) {
            var actWrap = document.createElement('div');
            actWrap.className = 'actions';
            actions.forEach(function (a) {
                var btn = document.createElement('button');
                btn.className = 'r34-btn';
                btn.style.marginTop = '0';
                btn.style.flex = '1';
                btn.textContent = a.label;
                btn.addEventListener('click', function () {
                    var result;
                    try { if (a.onClick) result = a.onClick(box); } catch (e) { console.error(e); }
                    if (a.closeOnClick !== false) overlay.remove();
                    if (typeof a.afterClose === 'function') a.afterClose(result, overlay);
                });
                actWrap.append(btn);
            });
            box.append(actWrap);
        }
        overlay.append(box);
        overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.remove(); });
        (document.body || document.documentElement).appendChild(overlay);
        return overlay;
    }

    function openTagsEditor() {
        var body = [
            '<div class="hint">',
            'One rule per line (comma also accepted for back-compat).<br>',
            'Whitespace / <code>&amp;</code> = AND, <code>|</code> = OR. Wildcards: <code>furry*</code> &nbsp;·&nbsp; Comments after <code>//</code>.<br>',
            'Example: <code>furry &amp; solo</code> &nbsp;·&nbsp; <code>rating:explicit | rating:questionable</code> &nbsp;·&nbsp; <code>(furry | scalie) &amp; !futa</code>',
            '</div>',
            '<textarea id="r34th-rules-text"></textarea>',
        ].join('');

        var overlay = buildModal('Edit blacklist rules', body, [
            { label: 'Cancel' },
            {
                label: 'Save & reload',
                afterClose: function (_, ov) {
                    var ta = ov.querySelector('#r34th-rules-text');
                    var parsed = parseRulesInput(ta ? ta.value : '');
                    saveRules(parsed);
                    try { location.reload(); } catch (e) { /* ignore */ }
                },
            },
        ]);
        var ta = overlay.querySelector('#r34th-rules-text');
        // Render current rules back to text using astToText so parens/negation
        // round-trip through the editor correctly.
        ta.value = rules.map(astToText).filter(Boolean).join('\n');
    }

    function openCookieDialog() {
        var cookie = getTagsFromCookie();
        if (!cookie.length) {
            alert("Kein 'tag_blacklist' Cookie gefunden oder Liste ist leer.");
            return;
        }

        // Walk every rule AST and collect each unique token (literals + wildcards)
        // so the "only local" diff row actually represents what we have.
        var currentSet = new Set();
        rules.forEach(function (ast) {
            var tokens = [];
            walkTokens(ast, tokens);
            tokens.forEach(function (t) { currentSet.add(t); });
        });

        var cookieSet = new Set(cookie);
        var inBoth = [];
        var onlyCookie = [];
        cookie.forEach(function (t) { if (currentSet.has(t)) inBoth.push(t); else onlyCookie.push(t); });
        var onlyLocal = [];
        currentSet.forEach(function (t) { if (!cookieSet.has(t)) onlyLocal.push(t); });

        function renderPills(arr) {
            if (!arr.length) return '<span style="color:#888">—</span>';
            var head = arr.slice(0, 60).map(function (t) { return '<span class="r34-pill">' + escapeHtml(t) + '</span>'; }).join('');
            var more = arr.length > 60 ? ' <span class="r34-pill">+' + (arr.length - 60) + '</span>' : '';
            return head + more;
        }

        var body = [
            '<div class="hint">',
            'Cookie tags: <b>' + cookie.length + '</b> &nbsp;·&nbsp; Local rules (literals): <b>' + currentSet.size + '</b><br>',
            '<span style="color:#7c7">' + inBoth.length + ' in both</span>',
            ' · <span style="color:#6cf">' + onlyCookie.length + ' only in cookie</span>',
            ' · <span style="color:#fc6">' + onlyLocal.length + ' only local</span>',
            '</div>',
            '<div class="hint">Tags only in cookie (would be added on merge):</div>',
            '<div class="r34-tag-list">' + renderPills(onlyCookie) + '</div>',
            '<div class="hint">Replace = cookie wins &nbsp;·&nbsp; Merge = union &nbsp;·&nbsp; Cancel = keep as is.</div>',
        ].join('');

        buildModal('Import from cookie', body, [
            { label: 'Cancel' },
            {
                label: 'Replace',
                afterClose: function () {
                    saveRules(parseRulesInput(cookie.join('\n')));
                    try { location.reload(); } catch (e) { /* ignore */ }
                },
            },
            {
                label: 'Merge (union)',
                afterClose: function () {
                    var merged = new Set();
                    currentSet.forEach(function (t) { merged.add(t); });
                    cookie.forEach(function (t) { merged.add(t); });
                    saveRules(parseRulesInput(Array.from(merged).join('\n')));
                    try { location.reload(); } catch (e) { /* ignore */ }
                },
            },
        ]);
    }

    // ===========================================================================
    // RULE SANDBOX (dry-run one sample post through the compiled rule set —
    // no DOM mutation, safe to spam "Test" while iterating on the ruleset)
    // ===========================================================================

    function openTestSandbox() {
        var body = [
            '<div class="hint">',
            'Paste tags as rule34 would render them (whitespace-separated, underscores for spaces).<br>',
            'Example: <code>blue_eyes solo_focus furry rating:explicit</code>',
            '</div>',
            '<textarea id="r34th-sandbox-text" placeholder="blue_eyes solo_focus furry..."></textarea>',
            '<div id="r34th-sandbox-result" style="background:#1a1a1a;padding:8px 10px;border-radius:0px;font-size:12px;margin-top:8px;line-height:1.5;color:#aaa">— Press Test to simulate —</div>',
        ].join('');

        function runTest(box) {
            var ta = box.querySelector('#r34th-sandbox-text');
            var resultEl = box.querySelector('#r34th-sandbox-result');
            if (!ta || !resultEl) return;
            var raw = ta.value.trim();
            if (!raw) {
                resultEl.innerHTML = '<span style="color:#fc6">Enter at least one tag to simulate.</span>';
                return;
            }
            var tokens = raw.split(/\s+/).map(normalizeTag).filter(Boolean);
            if (!tokens.length) {
                resultEl.innerHTML = '<span style="color:#fc6">No valid tokens after normalization.</span>';
                return;
            }
            if (!rules.length) {
                resultEl.innerHTML =
                    '<b style="color:#7c7">Would NOT hide</b>' +
                    ' &nbsp;<span style="color:#888">(rule list is empty — nothing matches by definition).</span>';
                return;
            }

            var postTagSet = new Set(tokens);
            var matchedAsts = [];
            for (var i = 0; i < compiled.length; i++) {
                if (compiled[i](postTagSet, tokens)) matchedAsts.push(rules[i]);
            }

            var verdict = matchedAsts.length
            ? '<b style="color:#f66;font-size:13px">Would HIDE</b>'
            : '<b style="color:#7c7;font-size:13px">Would NOT hide</b>';
            var ruleListHtml = matchedAsts.length
            ? matchedAsts.map(function (r) {
                return '<span class="r34-pill" style="background:#401818;color:#fbb;border:1px solid #5a2626">' + escapeHtml(astToText(r)) + '</span>';
            }).join(' ')
            : '<span style="color:#888">— none of the ' + compiled.length + ' rules matched —</span>';
            var tokenListHtml = tokens.map(function (t) {
                return '<span class="r34-pill">' + escapeHtml(t) + '</span>';
            }).join(' ');

            resultEl.innerHTML =
                '<div style="margin-bottom:6px">' + verdict +
                ' &nbsp;<span style="color:#aaa;font-size:11px">' + matchedAsts.length + ' / ' + compiled.length + ' rules matched</span></div>' +
                '<div style="color:#888;font-size:11px;margin-bottom:4px">Sample tokens (after normalization):</div>' +
                '<div style="margin-bottom:8px">' + tokenListHtml + '</div>' +
                '<div style="color:#888;font-size:11px;margin-bottom:4px">Matched rules:</div>' +
                '<div>' + ruleListHtml + '</div>';
        }

        var overlay = buildModal('Blacklist test sandbox', body, [
            { label: 'Cancel' },
            {
                label: 'Clear',
                closeOnClick: false,
                onClick: function (box) {
                    var ta = box.querySelector('#r34th-sandbox-text');
                    if (ta) ta.value = '';
                    var resultEl = box.querySelector('#r34th-sandbox-result');
                    if (resultEl) resultEl.innerHTML = '<span style="color:#aaa">— Press Test to simulate —</span>';
                },
            },
            { label: 'Test', closeOnClick: false, onClick: runTest },
        ]);

        // Ctrl/Cmd+Enter inside the textarea → Test. Auto-focus so paste-and-run works.
        var ta = overlay.querySelector('#r34th-sandbox-text');
        if (ta) {
            ta.addEventListener('keydown', function (e) {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                    e.preventDefault();
                    runTest(overlay.querySelector('.r34-modal-box'));
                }
            });
            setTimeout(function () { try { ta.focus(); } catch (e) { /* ignore */ } }, 0);
        }
    }

    // ===========================================================================
    // UI - FLOATING PANEL
    // ===========================================================================

    var ui = document.createElement('div');
    ui.id = 'r34_tag_hider_ui';
    ui.dataset.r34thVersion = '7.6';
    ui.style.position = 'fixed';
    ui.style.top = (uiPos && uiPos.top) || '10px';
    if (uiPos && uiPos.left) ui.style.left = uiPos.left;
    else ui.style.right = (uiPos && uiPos.right) || '10px';
    // Clamp to viewport: a prior session on a larger monitor can leave the
    // panel anchored to coordinates that are off-screen now.
    try {
        var leftPx = parseInt(ui.style.left, 10);
        var topPx = parseInt(ui.style.top, 10);
        var w = window.innerWidth || document.documentElement.clientWidth || 1024;
        var h = window.innerHeight || document.documentElement.clientHeight || 768;
        if (!isNaN(leftPx) && leftPx > w - 80) ui.style.left = '10px';
        if (!isNaN(topPx) && topPx > h - 40) ui.style.top = '10px';
        var rightPx = parseInt(ui.style.right, 10);
        if (!isNaN(rightPx) && rightPx > w - 80) ui.style.right = '10px';
    } catch (e) { /* ignore */ }
    ui.style.display = uiVisible ? 'block' : 'none';

    ui.innerHTML = [
        '<div id="r34_tag_hider_ui_header" title="Drag to move">',
        '<b>SmartSkip+</b>',
        '<button type="button" class="close" id="closeSmartSkip" title="Hide panel (Alt+P)" aria-label="Close panel">✕</button>',
        '</div>',
        '<div>',
        '<button id="toggleSkip" class="r34-btn">' + (enabled ? 'Disable 🔴' : 'Enable 🟢') + '</button>',
        '<button id="editTags" class="r34-btn">Edit Rules</button>',
        '<button id="importCookie" class="r34-btn" title="Diff-merge from Rule34 cookie">Import Cookie</button>',
        '<button id="testSandbox" class="r34-btn" title="Dry-run a sample post against the live ruleset">Test Sample</button>',
        '<button id="toggleAutoAdvance" class="r34-btn">Auto-next: ' + (autoAdvance ? 'on' : 'off') + '</button>',
        '<div id="r34_tag_hider_stats">',
        '<span>proc <b id="r34-stats-processed">' + stats.processed + '</b></span>',
        '<span>hid <b id="r34-stats-hidden">' + stats.hidden + '</b></span>',
        '<span class="reset" id="r34-stats-reset" title="Reset counters">reset</span>',
        '</div>',
        '<div style="font-size:10px;color:#666;margin-top:6px;text-align:center;">Toggle: <b>Alt+P</b></div>',
        '</div>',
    ].join('');
    (document.body || document.documentElement).appendChild(ui);

    function toggleUI() {
        uiVisible = !uiVisible;
        ui.style.display = uiVisible ? 'block' : 'none';
        safeSet(K.uiVisible, uiVisible);
    }

    if (typeof GM_registerMenuCommand === 'function') {
        GM_registerMenuCommand('Toggle SmartSkip UI', toggleUI);
    }

    document.getElementById('closeSmartSkip').addEventListener('click', toggleUI);

    // Capture-phase listener on `window` so page-level handlers (jQuery on
    // rule34.xxx) cannot swallow Alt+P before we see it. e.code is layout-
    // independent — Alt+P on macOS / Dvorak produces 'π' as e.key, but e.code
    // stays 'KeyP'.
    window.addEventListener('keydown', function (e) {
        var ae = document.activeElement;
        var tag = (ae && ae.tagName) || '';
        var editing = tag === 'INPUT' || tag === 'TEXTAREA' || (ae && ae.isContentEditable === true);
        if (editing) return;
        if (e.altKey && (e.code === 'KeyP' || (e.key || '').toLowerCase() === 'p')) {
            e.preventDefault();
            toggleUI();
            return;
        }
        // Esc dismisses any open modal (only one is open at a time).
        if (e.key === 'Escape') {
            var modal = document.querySelector('.r34-modal-overlay');
            if (modal) {
                e.preventDefault();
                modal.remove();
            }
        }
    }, true);

    // Drag-to-move
    var isDragging = false, startX, startY, initialLeft, initialTop;
    var header = document.getElementById('r34_tag_hider_ui_header');
    header.addEventListener('mousedown', function (e) {
        if (e.target && e.target.id === 'closeSmartSkip') return;
        isDragging = true;
        var rect = ui.getBoundingClientRect();
        startX = e.clientX; startY = e.clientY;
        initialLeft = rect.left; initialTop = rect.top;
        ui.style.opacity = '0.8';
        ui.style.right = 'auto';
        ui.style.left = initialLeft + 'px';
        ui.style.top = initialTop + 'px';
    });
    document.addEventListener('mousemove', function (e) {
        if (!isDragging) return;
        e.preventDefault();
        var newLeft = Math.max(0, Math.min(window.innerWidth - ui.offsetWidth, initialLeft + (e.clientX - startX)));
        var newTop = Math.max(0, Math.min(window.innerHeight - ui.offsetHeight, initialTop + (e.clientY - startY)));
        ui.style.left = newLeft + 'px';
        ui.style.top = newTop + 'px';
    });
    document.addEventListener('mouseup', function () {
        if (isDragging) {
            isDragging = false;
            ui.style.opacity = '1';
            safeSet(K.uiPos, { top: ui.style.top, left: ui.style.left });
        }
    });

    document.getElementById('toggleSkip').addEventListener('click', function () {
        enabled = !enabled;
        safeSet(K.enabled, enabled);
        try { location.reload(); } catch (e) { /* ignore */ }
    });
    document.getElementById('editTags').addEventListener('click', openTagsEditor);
    document.getElementById('importCookie').addEventListener('click', openCookieDialog);
    document.getElementById('testSandbox').addEventListener('click', openTestSandbox);
    document.getElementById('toggleAutoAdvance').addEventListener('click', function () {
        autoAdvance = !autoAdvance;
        safeSet(K.autoAdvance, autoAdvance);
        var btn = document.getElementById('toggleAutoAdvance');
        if (btn) btn.textContent = 'Auto-next: ' + (autoAdvance ? 'on' : 'off');
    });
    document.getElementById('r34-stats-reset').addEventListener('click', function () {
        if (window.confirm('Reset processed/hidden counts?')) resetStats();
    });

    // ===========================================================================
    // COALESCED OBSERVERS — microtask wrapper that collapses a burst of DOM
    // mutations emitted in the same JS task into a single processing pass.
    // The microtask drains before paint, so hidden thumbs never flash even
    // for one frame after an Infinite-Scroll batch lands.
    // ===========================================================================

    function makeCoalesced(fn) {
        var queued = false;
        return function () {
            if (queued) return;
            queued = true;
            Promise.resolve().then(function () { queued = false; fn(); });
        };
    }

    // Keep observer work proportional to the mutation batch. New cards can be
    // nested several levels below an added wrapper, while title/alt/src changes
    // point directly at the image inside the affected card.
    function collectMutationThumbs(mutations) {
        var found = new Set();
        (mutations || []).forEach(function (mutation) {
            var candidates = mutation.type === 'attributes'
            ? [mutation.target]
            : mutation.type === 'characterData'
            ? [mutation.target && mutation.target.parentElement]
            : Array.from(mutation.addedNodes || []);
            candidates.forEach(function (node) {
                if (!node || node.nodeType !== 1) return;
                var thumb = node.matches && node.matches('.thumb')
                ? node
                : (node.closest ? node.closest('.thumb') : null);
                if (thumb) found.add(thumb);
                if (node.querySelectorAll) {
                    node.querySelectorAll('.thumb').forEach(function (nested) { found.add(nested); });
                }
            });
            if (mutation.type === 'childList' && mutation.target && mutation.target.closest) {
                var parentThumb = mutation.target.closest('.thumb');
                if (parentThumb) found.add(parentThumb);
            }
        });
        return Array.from(found);
    }

    function makeMutationCoalesced(fn) {
        var queued = false;
        var pending = [];
        return function (mutations) {
            if (mutations && mutations.length) pending.push.apply(pending, mutations);
            if (queued) return;
            queued = true;
            Promise.resolve().then(function () {
                var batch = pending;
                pending = [];
                queued = false;
                fn(batch);
            });
        };
    }

    // ===========================================================================
    // CORE - LIST VIEW (with auto-next on empty result)
    // ===========================================================================

    function getTagsFromTitle(title) {
        return String(title || '').split(/\s+/).map(normalizeTag).filter(Boolean);
    }

    function processListPage(candidateThumbs) {
        var thumbs = candidateThumbs || document.querySelectorAll(".thumb:not([data-r34th='1'])");
        var processed = 0, hidden = 0;
        for (var i = 0; i < thumbs.length; i++) {
            var thumb = thumbs[i];
            if (!thumb || !thumb.isConnected || thumb.dataset.r34th === '1') continue;
            var img = thumb.querySelector('img');
            // Pagetual may insert the card before its image or tags arrive.
            // Leave it unmarked so the attribute-aware observer can retry it.
            if (!img) continue;
            var tagsText = img.title || img.alt || '';
            if (!tagsText.trim()) continue;
            thumb.dataset.r34th = '1';
            processed++;
            if (anyRuleMatches(compiled, getTagsFromTitle(tagsText))) {
                thumb.remove();
                hidden++;
            }
        }
        if (processed) {
            bumpStats(processed, hidden);
            updateStatsUi();
            maybeAutoAdvanceList();
        }
    }

    var autoAdvanceTimer = null;
    function maybeAutoAdvanceList() {
        if (!autoAdvance) return;
        var visible = document.querySelectorAll(".thumb:not([data-r34th='1'])").length;
        if (visible > 0) return;
        if (autoAdvanceTimer) return;
        // Idle wait so any tiles streamed by Infinite Scroll can land before jumping.
        autoAdvanceTimer = setTimeout(function () {
            autoAdvanceTimer = null;
            var stillVisible = document.querySelectorAll(".thumb:not([data-r34th='1'])").length;
            if (stillVisible > 0) return;
            var next = document.querySelector('#paginator a[alt="next"]');
            if (!next || !next.href || next.href.endsWith('#')) return;
            try { location.href = next.href; } catch (e) { /* ignore */ }
        }, 1200);
    }

    function processFavoritesPage() {
        var cachedFavTags = window.__r34thFavCache || (window.__r34thFavCache = {});

        document.querySelectorAll('script').forEach(function (script) {
            var scriptText = script.textContent || '';
            if (script.dataset.r34th === '1' && script.dataset.r34thSignature === scriptText) return;
            var parsedAny = false;
            try {
                var matches = scriptText.matchAll(/posts\[(\d+)\]\s*=\s*\{[^}]*tags:\s*"([^"]+)"/g);
                for (var m of matches) {
                    cachedFavTags[m[1]] = getTagsFromTitle(m[2]);
                    parsedAny = true;
                }
            } catch (e) { /* skip script */ }
            // An empty or unrelated script can be populated/extended by
            // Pagetual in a later task. Keep it retryable until we parsed at
            // least one post record, and remember the exact parsed text so a
            // later update is evaluated again.
            if (parsedAny) script.dataset.r34th = '1';
            if (parsedAny) script.dataset.r34thSignature = scriptText;
        });

        var slots = document.querySelectorAll('a[href*="page=post"][href*="id="]');
        var processed = 0, hidden = 0;
        for (var i = 0; i < slots.length; i++) {
            var a = slots[i];
            var slot = a.closest('.thumb');
            if (!slot || slot.dataset.r34th === '1') continue;

            var id = null;
            if (slot.id && slot.id.indexOf('p') === 0) id = slot.id.slice(1);
            if (!id) {
                try { id = new URL(a.href, location.origin).searchParams.get('id'); } catch (e) { id = null; }
            }
            if (!id) continue;

            var postTags = null;
            var img = slot.querySelector('img');
            if (img) {
                var t = (img.title || img.alt || '').trim();
                if (t) postTags = getTagsFromTitle(t);
            }
            if (!postTags) postTags = cachedFavTags[id];
            if (!postTags) continue;

            slot.dataset.r34th = '1';
            processed++;
            if (anyRuleMatches(compiled, postTags)) {
                var parentSpan = slot.parentElement;
                if (parentSpan && parentSpan.tagName === 'SPAN') parentSpan.remove();
                else slot.remove();
                hidden++;
            }
        }
        if (processed) {
            bumpStats(processed, hidden);
            updateStatsUi();
        }
    }

    function processViewPage() {
        var dir = 'next';
        var nextLink = document.getElementById('next_search_link');
        var prevLink = document.getElementById('prev_search_link');
        if (nextLink) nextLink.addEventListener('mousedown', function () { dir = 'next'; });
        if (prevLink) prevLink.addEventListener('mousedown', function () { dir = 'prev'; });

        function checkView() {
            var tagList = document.getElementById('tag-sidebar');
            var img = document.getElementById('image');
            if (!tagList || !img) return;
            var anchors = tagList.querySelectorAll('li a');
            if (!anchors.length) return;
            var tags = [];
            for (var i = 0; i < anchors.length; i++) {
                tags.push(normalizeTag(anchors[i].textContent));
            }
            var postId = '';
            try { postId = new URL(location.href).searchParams.get('id') || ''; } catch (e) { /* ignore */ }
            var media = img.currentSrc || img.src || img.getAttribute('src') || '';            var signature = postId + '\\u001f' + media + '\\u001f' + tags.join('\\u001e');
            // In-place SPA navigation can reuse #image for another post;
            // identify content by route/media/tags instead of a permanent flag.
            if (img.dataset.r34thSignature === signature) return;
            img.dataset.r34thSignature = signature;
            // A previously blocked image may be reused for a new, allowed post.
            img.style.visibility = '';

            bumpStats(1, 0);
            if (anyRuleMatches(compiled, tags)) {
                img.style.visibility = 'hidden';
                bumpStats(0, 1);
                var target = dir === 'next' ? nextLink : prevLink;
                if (target && target.href && !target.href.endsWith('#')) {
                    try { target.click(); } catch (e) { /* ignore */ }
                }
            }
            updateStatsUi();
        }

        var root = document.getElementById('post-view') || document.body;
        new MutationObserver(makeCoalesced(checkView)).observe(root, {
            childList: true,
            subtree: true,
            characterData: true,
            attributes: true,
            attributeFilter: ['title', 'alt', 'src'],
        });
        checkView();
    }

    if (enabled) {
        var urlParams = new URLSearchParams(location.search);
        var page = urlParams.get('page');
        var s = urlParams.get('s');
        var pageType = page === 'favorites' ? 'favorites'
        : (s === 'list' || !s) ? 'list'
        : (s === 'view') ? 'view'
        : null;

        var observerOptions = {
            childList: true,
            subtree: true,
            characterData: true,
            // Infinite-scroll scripts often add the card first and set
            // img.title/img.alt/src in a later task.
            attributes: true,
            attributeFilter: ['title', 'alt', 'src'],
        };

        if (pageType === 'list') {
            // Observe the document element so a SPA/Pagetual replacement of
            // <body> does not orphan the observer.
            new MutationObserver(makeMutationCoalesced(function (mutations) {
                var candidates = collectMutationThumbs(mutations);
                if (candidates.length) processListPage(candidates);
            })).observe(document.documentElement, observerOptions);
            processListPage();
        } else if (pageType === 'favorites') {
            new MutationObserver(makeMutationCoalesced(function (mutations) {
                var relevant = (mutations || []).some(function (mutation) {
                    if (mutation.type === 'attributes') {
                        return !!(mutation.target.closest && mutation.target.closest('.thumb'));
                    }
                    if (mutation.type === 'characterData') {
                        return !!(mutation.target.parentElement && mutation.target.parentElement.closest('script, .thumb'));
                    }
                    return Array.from(mutation.addedNodes || []).some(function (node) {
                        return node.nodeType === 1 && (node.matches && (node.matches('.thumb, script, a[href*="page=post"]') || node.querySelector('.thumb, script, a[href*="page=post"]')));
                    });
                });
                if (relevant) processFavoritesPage();
            })).observe(document.documentElement, observerOptions);
            processFavoritesPage();
        } else if (pageType === 'view') {
            processViewPage();
        }

        // Auto-advance debounce lives at module scope; if the user navigates
        // away during the 1.2 s wait, cancel it so it cannot fire on the new
        // document after observers reconnect.
        window.addEventListener('pagehide', function () {
            if (autoAdvanceTimer) {
                clearTimeout(autoAdvanceTimer);
                autoAdvanceTimer = null;
            }
        });
    }
})();