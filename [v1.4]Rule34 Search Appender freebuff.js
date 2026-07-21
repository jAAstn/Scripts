// ==UserScript==
// @name        Rule34 Search Appender freebuff
// @namespace   jAstn
// @author      It's a Me, jAstn!
// @version     1.4
// @description Fügt + und - Buttons neben dem "?" auf view&id Seiten hinzu.
// @match        *://rule34.xxx/*
// @grant       none
// @tag         Eigene Scripts
// @icon        https://i.imgur.com/A4mCAUN.png
// ==/UserScript==

(function () {
    'use strict';

    const FILTER_TOKENS = ['-animated', '-video', '-animation', '-gif', 'height:>1000'];
    const FILTER_SET = new Set(FILTER_TOKENS);

    function missingTokens(value) {
        const set = new Set((value || '').split(/\s+/).map(t => t.trim()).filter(Boolean));
        return FILTER_TOKENS.filter(t => !set.has(t));
    }

    function makeController(input, stripWindowMs = 2000) {
        const proto = Object.getPrototypeOf(input);
        const desc = Object.getOwnPropertyDescriptor(proto, 'value');
        if (!desc || !desc.set || !desc.get) return null;
        const origSet = desc.set;
        const origGet = desc.get;
        const installedAt = Date.now();

        // Im Strip-Fenster: Wert setzen und Filter herausschneiden
        function stripFiltersValue() {
            const cur = origGet.call(input) || '';
            const parts = cur.split(/\s+/).filter(Boolean);
            const kept = parts.filter(t => !FILTER_SET.has(t));
            if (kept.length === parts.length) return;
            origSet.call(input, kept.join(' '));
        }

        // Nach dem Strip-Fenster: fehlende Filter anhängen
        function appendMissingValue() {
            const cur = origGet.call(input) || '';
            const set = new Set(cur.split(/\s+/).filter(Boolean));
            const missing = FILTER_TOKENS.filter(t => !set.has(t));
            if (missing.length === 0) return;
            const trimmed = cur.replace(/\s+$/, '');
            origSet.call(input, (trimmed ? trimmed + ' ' : '') + missing.join(' '));
        }

        Object.defineProperty(input, 'value', {
            configurable: true,
            get() { return origGet.call(this); },
            set(v) {
                origSet.call(this, v);
                const elapsed = Date.now() - installedAt;
                if (elapsed < stripWindowMs) {
                    stripFiltersValue();
                } else {
                    clearTimeout(input._r34T);
                    input._r34T = setTimeout(appendMissingValue, 30);
                }
            }
        });

        return { stripFiltersValue, appendMissingValue };
    }

    function interceptTagLinks(e) {
        const a = e.target.closest && e.target.closest('a[href]');
        if (!a) return;
        const raw = a.getAttribute('href') || '';
        if (!/[?&#]tags=/.test(raw)) return;

        let url;
        try { url = new URL(raw, location.href); }
        catch (_) { return; }

        const current = url.searchParams.get('tags');
        if (current === null) return;

        const missing = missingTokens(current);
        if (missing.length === 0) return;

        const trimmed = current.replace(/\s+$/, '');
        url.searchParams.set(
            'tags',
            (trimmed ? trimmed + ' ' : '') + missing.join(' ')
        );

        e.preventDefault();
        location.assign(url.toString());
    }

    function setup() {
        const tagInput = document.querySelector('input[name="tags"]');
        const submitInput = document.querySelector('input[name="commit"][type="submit"]');
        if (!tagInput) return;

        const ctrl = makeController(tagInput);
        if (!ctrl) return;

        // 1) Page-Load: einmalig alles rausfiltern, was page-JS gerade reinpackt
        ctrl.stripFiltersValue();

        // 2) Submit: synchron Filter anhängen, damit der Server die Suche korrekt bekommt
        const form = tagInput.form || (submitInput && submitInput.form);
        if (form) {
            form.addEventListener('submit', () => ctrl.appendMissingValue(), true);
        }

        // 3) Tag-Links umschreiben
        document.addEventListener('click', interceptTagLinks, true);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', setup);
    } else {
        setup();
    }
})();