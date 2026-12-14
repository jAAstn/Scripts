// pages/options.js – Options-Seite in Gruppen
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 24063–24401.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG, saveSettingsNow } from '../core/settings.js';
import { SETTINGS_TAB_KEY, openSettings } from '../ui/settings-menu.js';
import { readBlocklist, unescapeHtml, writeBlocklist } from '../features/blocklist.js';
import { accountDiff, buildBlacklistPanel, setAccountBlacklist } from '../features/blacklist-manager.js';
import { VIDEO_SERVERS, accIcon, readSiteCookie, writeVideoServer } from '../features/site-menu.js';

// =====================================================================
//  Options
// =====================================================================
// The account's list comes HTML-escaped from the site (dandy&#039;s_world),
// the browser's cookie is read unescaped (dandy's_world): compare and show
// them by the real tag, but leave the site's own spelling in its field.
const tagKey = t => unescapeHtml(t).toLowerCase();

const splitTags = text => {
    const seen = new Set();
    return String(text || '').split(/\s+/).filter(t => {
        const k = tagKey(t);
        if (!t || seen.has(k)) return false;
        seen.add(k);
        return true;
    });
};

// rule34's Options page says "Max limit 100 tags", but longer lists are
// saved on the account. What limits the browser: one cookie of about
// 4,000 characters - so steamy34 keeps the full list and hides what
// doesn't fit itself (see readBlocklist / blCookieFit in 14-tag-buttons).

export function setupOptionsPage() {
    if (!CONFIG.accountPages) return;
    const wrap = document.getElementById('user-edit');
    const form = wrap && wrap.querySelector('form');
    const tagsBox = form && form.querySelector('textarea#tags, textarea[name="tags"]');
    const table = form && form.querySelector('table');
    if (!tagsBox || !table || wrap.querySelector('.s34-opt')) return;

    // The site's rows: [label cell, control cell]
    const rows = Array.from(table.querySelectorAll('tr')).filter(tr => tr.cells.length === 2 && tr.cells[0].querySelector('label'));
    const used = new Set();
    const rowOf = sel => rows.find(tr => !used.has(tr) && tr.querySelector(sel));
    const labelOf = tr => (tr.cells[0].querySelector('label') || tr.cells[0]).textContent.replace(/\?\s*$/, '').trim();
    const hintOf = tr => { const p = tr.cells[0].querySelector('p'); return p ? p.textContent.replace(/\s+/g, ' ').trim() : ''; };

    const opt = document.createElement('div');
    opt.className = 's34-opt';
    opt.innerHTML = `
            <nav class="s34-opt-nav" aria-label="Sections"></nav>
            <div class="s34-opt-main"></div>`;
    const nav = opt.querySelector('.s34-opt-nav');
    const main = opt.querySelector('.s34-opt-main');

    const cards = {};
    const card = (id, title) => {
        const c = document.createElement('section');
        c.className = 's34-opt-card';
        c.id = 's34-opt-' + id;
        c.innerHTML = '<h2 class="s34-opt-h"></h2>';
        c.querySelector('h2').textContent = title;
        cards[id] = c;
        const b = document.createElement('button');
        b.type = 'button';
        b.dataset.sec = id;
        b.textContent = title;
        b.addEventListener('click', () => {
            nav.querySelectorAll('button').forEach(x => x.classList.toggle('s34-on', x === b));
            c.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
        nav.appendChild(b);
        main.appendChild(c);
        return c;
    };
    // One row: title + hint on the left, the control on the right (or below: wide)
    const row = (into, title, hint, ctl, wide) => {
        const r = document.createElement('div');
        r.className = 's34-opt-row' + (wide ? ' s34-opt-wide' : '');
        r.innerHTML = '<div class="s34-opt-txt"><b></b><small></small></div><div class="s34-opt-ctl"></div>';
        r.querySelector('b').textContent = title;
        r.querySelector('small').textContent = hint || '';
        if (!hint) r.querySelector('small').remove();
        if (ctl) r.querySelector('.s34-opt-ctl').append(...[].concat(ctl));
        into.appendChild(r);
        return r;
    };
    // A row of buttons that click the site's own radio buttons (their
    // onclick sets the site's cookies) or set its <select>
    const segment = (choices, current, pick) => {
        const seg = document.createElement('div');
        seg.className = 's34-opt-seg';
        seg.setAttribute('role', 'group');
        const draw = on => seg.querySelectorAll('button').forEach(b => b.classList.toggle('s34-on', b.dataset.v === on));
        choices.forEach(([v, text]) => {
            const b = document.createElement('button');
            b.type = 'button';
            b.dataset.v = v;
            b.textContent = text;
            b.addEventListener('click', () => { if (pick(v) !== false) draw(v); });
            seg.appendChild(b);
        });
        draw(current);
        seg.s34Draw = draw;
        return seg;
    };
    const radioSegment = (radios, names) => {
        const list = radios.map(r => {
            const lab = r.id && form.querySelector(`label[for="${CSS.escape(r.id)}"]`);
            return [r.id || r.value, names[r.id] || (lab ? lab.textContent.replace(/[:\s]+$/, '').trim() : r.value), r];
        });
        const on = list.find(x => x[2].checked);
        return segment(list.map(x => [x[0], x[1]]), on ? on[0] : '', v => { const x = list.find(y => y[0] === v); if (x) x[2].click(); });
    };

    // ---- Filtering ----
    const filter = card('filter', 'Filtering');
    const blRow = rowOf('#tags, textarea[name="tags"]');
    used.add(blRow);
    const blCtl = document.createElement('div');
    blCtl.className = 's34-opt-bl';
    blCtl.id = 's34-blacklist'; // (the window's "Save to account" lands here)
    filter.appendChild(blCtl);
    buildBlacklistEditor(blCtl, tagsBox);

    const scoreRow = (sel, title, hint) => {
        const tr = rowOf(sel);
        if (!tr) return;
        used.add(tr);
        const input = tr.querySelector(sel);
        input.classList.add('s34-opt-num');
        input.inputMode = 'numeric';
        row(filter, title, hint, input);
    };
    scoreRow('input[name="pthreshold"]', 'Hide posts below a score', 'Posts with a lower score are left out of every list');
    scoreRow('input[name="cthreshold"]', 'Hide comments below a score', 'Comments with a lower score are left out');

    // ---- Display ----
    const display = card('display', 'Display');
    {
        const tr = rowOf('input[name="theme"]');
        if (tr) {
            used.add(tr);
            const seg = radioSegment(Array.from(tr.querySelectorAll('input[name="theme"]')), { radThemeLight: 'Light', radThemeDark: 'Dark' });
            const hint = CONFIG.matchSiteTheme
                ? 'steamy34 keeps this in step with its colour mode, so pages don\'t flash white while loading (steamy34 Settings → Look & feel → advanced)'
                : 'rule34\'s own colours, under steamy34\'s';
            const r = row(display, 'rule34\'s theme', hint, seg);
            if (CONFIG.matchSiteTheme) {
                r.classList.add('s34-opt-auto');
                // (the page was made before steamy34 set the cookie - show what it is now)
                seg.s34Draw(readSiteCookie('theme') === 'dark' ? 'radThemeDark' : 'radThemeLight');
                seg.querySelectorAll('button').forEach(b => { b.disabled = true; });
            }
        }
    }
    {
        const tr = rowOf('select[name="mobile_layout"]');
        if (tr) {
            used.add(tr);
            const sel = tr.querySelector('select');
            const names = ['Automatic', 'Always', 'Never'];
            const choices = Array.from(sel.options).map((o, i) => [o.value, names[i] || o.textContent.trim()]);
            const seg = segment(choices, sel.value, v => { sel.value = v; sel.dispatchEvent(new Event('change', { bubbles: true })); });
            row(display, 'rule34\'s phone layout', 'When the site uses its own phone pages', seg);
        }
    }
    {
        const tr = rowOf('input[name="origimage"]');
        if (tr) {
            used.add(tr);
            const seg = radioSegment(Array.from(tr.querySelectorAll('input[name="origimage"]')), { radResizeDefault: 'Ask', radResizeAlwaysOriginal: 'Always original', radResizeDisable: 'No note' });
            row(display, 'Original pictures', 'On single post pages: the note "this image has been resized" – or always the full-size picture', seg);
        }
    }
    {
        const tr = rowOf('#showAutocomplete');
        if (tr) {
            used.add(tr);
            const box = tr.querySelector('#showAutocomplete');
            box.checked = !!CONFIG.siteSuggestions;
            box.onchange = null; // (the site's own handler; steamy34 keeps the setting)
            box.addEventListener('change', () => {
                saveSettingsNow({ siteSuggestions: box.checked });
                try { localStorage.setItem('doAutocomplete', box.checked ? 'true' : 'false'); } catch (e) {}
            });
            const sw = document.createElement('label');
            sw.className = 's34-sw';
            sw.append(box, Object.assign(document.createElement('span'), { className: 's34-sw-track' }));
            row(display, 'rule34\'s own tag suggestions', 'The site\'s list under tag boxes, e.g. when you edit a post. steamy34\'s search box has its own', sw);
        }
    }

    // ---- Video server ----
    {
        const tr = rowOf('input[name="domain"]');
        if (tr) {
            used.add(tr);
            const vs = card('video', 'Video server');
            const radios = Array.from(tr.querySelectorAll('input[name="domain"]'));
            const keyOf = r => { const lab = r.id && form.querySelector(`label[for="${CSS.escape(r.id)}"]`); const t = lab ? lab.textContent.trim() : ''; return Object.keys(VIDEO_SERVERS).find(k => VIDEO_SERVERS[k].label === t) || null; };
            const known = radios.map(r => [keyOf(r), r]).filter(x => x[0]);
            known.sort((a, b) => (a[0] === 'default' ? -1 : b[0] === 'default' ? 1 : 0));
            const on = known.find(x => x[1].checked);
            const seg = segment(known.map(([k]) => [k, VIDEO_SERVERS[k].label]), on ? on[0] : 'default', k => {
                const x = known.find(y => y[0] === k);
                if (x) x[1].click(); // the site's own cookies
                writeVideoServer(k);   // (the same - and steamy34 remembers it)
                saveSettingsNow({ videoServer: k });
            });
            row(vs, 'Where videos load from', 'Videos stall or won\'t start? Try another server – it applies right away, no need to save. Also in steamy34 Settings → Viewing posts', seg, true);
            if (known.length < radios.length) { // a server steamy34 doesn't know yet: the site's own choice as well
                const extra = document.createElement('div');
                extra.className = 's34-opt-site';
                extra.append(...Array.from(tr.cells[1].childNodes));
                row(vs, 'All servers', '', extra, true);
            }
        }
    }

    // ---- Account & API ----
    const account = card('account', 'Account & API');
    {
        const tr = rowOf('textarea[name="my_tags"]');
        if (tr) {
            used.add(tr);
            const ta = tr.querySelector('textarea[name="my_tags"]');
            const holder = ta.closest('.awesomplete') || ta;
            ta.classList.add('s34-opt-text');
            row(account, 'My Tags', 'Offered when you add or edit a post', holder, true);
        }
    }
    // Supporter e-mail and "Disable ads": the site's own, folded
    {
        const trs = [rowOf('input[name="patreon_email"]'), rows.find(tr => !used.has(tr) && /disable ads/i.test(labelOf(tr)))].filter(Boolean);
        if (trs.length) {
            const fold = document.createElement('div');
            fold.className = 's34-opt-fold';
            fold.hidden = true;
            trs.forEach(tr => {
                used.add(tr);
                row(fold, labelOf(tr), hintOf(tr), Array.from(tr.cells[1].childNodes), true);
            });
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 's34-opt-btn';
            btn.textContent = 'Show';
            btn.addEventListener('click', () => { fold.hidden = !fold.hidden; btn.textContent = fold.hidden ? 'Show' : 'Hide'; });
            row(account, 'Supporter e-mail · Disable ads', 'rule34\'s supporter options, as the site has them', btn);
            account.appendChild(fold);
        }
    }
    // API access: folded away, never read
    {
        const tr = rows.find(tr => !used.has(tr) && (/api/i.test(labelOf(tr)) || tr.querySelector('input[name="generate_api_key"]')));
        if (tr) {
            used.add(tr);
            const fold = document.createElement('div');
            fold.className = 's34-opt-fold s34-opt-api';
            fold.hidden = true;
            fold.append(...Array.from(tr.cells[1].childNodes)); // moved, not read
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 's34-opt-btn';
            btn.textContent = 'Unfold';
            btn.addEventListener('click', () => { fold.hidden = !fold.hidden; btn.textContent = fold.hidden ? 'Unfold' : 'Fold'; });
            const r = row(account, 'API access', 'For your own scripts and apps. Folded away – steamy34 never reads this field. (If you like, you can give steamy34 your key yourself, for fewer Cloudflare checks: steamy34 Settings → API key.)', btn);
            const why = document.createElement('button');
            why.type = 'button';
            why.className = 's34-opt-btn';
            why.textContent = 'steamy34 & the API';
            why.title = 'What steamy34 can do with a key – optional';
            why.addEventListener('click', () => { try { sessionStorage.setItem(SETTINGS_TAB_KEY, 'api'); } catch (e) {} openSettings(); });
            btn.after(why);
            r.classList.add('s34-opt-locked');
            r.querySelector('.s34-opt-txt').insertAdjacentHTML('afterbegin', `<span class="s34-opt-lock">${accIcon('lock')}</span>`);
            account.appendChild(fold);
        }
    }

    // ---- Anything else the site has (or adds later): as it is ----
    const rest = rows.filter(tr => !used.has(tr));
    if (rest.length) {
        const more = card('more', 'More');
        rest.forEach(tr => row(more, labelOf(tr), hintOf(tr), Array.from(tr.cells[1].childNodes), true));
    }

    // ---- Save: the site's own button ----
    const submit = form.querySelector('input[type="submit"], button[type="submit"]');
    const bar = document.createElement('div');
    bar.className = 's34-opt-save';
    bar.innerHTML = '<span class="s34-opt-dirty" hidden>Unsaved changes</span><button type="button" class="s34-opt-btn" data-act="undo">Undo changes</button>';
    bar.querySelector('[data-act="undo"]').addEventListener('click', () => location.reload());
    if (submit) {
        submit.classList.add('s34-opt-submit');
        if (submit.tagName === 'INPUT') submit.value = 'Save';
        bar.appendChild(submit);
    }
    main.appendChild(bar);
    const markDirty = () => { bar.querySelector('.s34-opt-dirty').hidden = false; };
    form.addEventListener('input', e => { if (e.target.type !== 'radio' && e.target.type !== 'checkbox' && !e.target.classList.contains('s34-opt-add')) markDirty(); });
    // (the site's radio buttons - theme, original pictures, video server -
    // set their cookie right away, and the suggestions switch saves itself)
    form.addEventListener('change', e => { if (e.target.type !== 'radio' && !e.target.closest('.s34-opt-seg, .s34-sw')) markDirty(); });
    opt.addEventListener('s34-opt-dirty', markDirty);

    form.prepend(opt);
    wrap.classList.add('s34-opt-on'); // the site's table (and its intro line) stay, hidden
    // The menu follows along while scrolling
    const spy = () => {
        let on = null;
        Object.values(cards).forEach(c => { if (c.getBoundingClientRect().top <= 120) on = c; });
        if (!on) on = Object.values(cards)[0];
        if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) on = Object.values(cards).pop(); // (the bottom)
        nav.querySelectorAll('button').forEach(b => b.classList.toggle('s34-on', on && b.dataset.sec === on.id.replace('s34-opt-', '')));
    };
    let spyQueued = false;
    window.addEventListener('scroll', () => { if (!spyQueued) { spyQueued = true; requestAnimationFrame(() => { spyQueued = false; spy(); }); } }, { passive: true });
    spy();
}


// The blacklist on Options: steamy34's blacklist panel (the same as the
// window), inline. One list - this browser's - edited right away; the
// site's (hidden) field always holds it, so Save puts exactly this list
// on the account. Opening Options takes over the account's tags first.
function buildBlacklistEditor(host, tagsBox) {
    const account = splitTags(tagsBox.value).map(unescapeHtml);
    const before = readBlocklist();
    const known = new Set(before.map(t => t.toLowerCase()));
    const pickedUp = account.filter(t => !known.has(t.toLowerCase()));
    if (pickedUp.length) writeBlocklist(before.concat(pickedUp), true); // (no "blacklisted now" dates)
    setAccountBlacklist(account);

    host.innerHTML = '<p class="s34-opt-picked" hidden></p><div class="s34-opt-blpanel"></div>';
    if (pickedUp.length) {
        const p = host.querySelector('.s34-opt-picked');
        p.textContent = `✓ Took over ${pickedUp.length === 1 ? '1 tag' : pickedUp.length + ' tags'} from your account – ${pickedUp.length === 1 ? 'it\'s' : 'they\'re'} active in this browser now.`;
        p.hidden = false;
    }
    const sync = () => {
        tagsBox.value = readBlocklist().join(' ');
        const diff = accountDiff(readBlocklist());
        if (diff && diff.add.length + diff.gone.length) host.dispatchEvent(new CustomEvent('s34-opt-dirty', { bubbles: true }));
    };
    const panel = buildBlacklistPanel(host.querySelector('.s34-opt-blpanel'), { inline: true, onChange: sync });
    if (tagsBox.form) tagsBox.form.addEventListener('submit', () => {
        tagsBox.value = readBlocklist().join(' ');
        setAccountBlacklist(readBlocklist()); // (what the account has after this save)
    });
    // after the page is put together (the dirty mark needs the save bar)
    setTimeout(() => {
        sync();
        panel.lookup();
        if (location.hash === '#s34-blacklist') host.scrollIntoView({ block: 'start' });
    }, 0);
}
