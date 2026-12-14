// features/account-home.js – My Account als Kachel-Übersicht
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 23970–24055.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG } from '../core/settings.js';
import { accIcon } from './site-menu.js';

// =====================================================================
//  My Account
// =====================================================================
export function setupAccountHome() {
    if (!CONFIG.accountPages) return;
    const box = document.getElementById('user-index');
    if (!box || box.querySelector('.s34-acc')) return;

    // The site's entries: <h4> with a link (or the Logout button) + a <p>
    const entries = Array.from(box.querySelectorAll('h4')).map(h4 => {
        const a = h4.querySelector('a[href]');
        const btn = h4.querySelector('button, input[type="submit"]');
        const holder = h4.closest('form') && box.contains(h4.closest('form')) ? h4.closest('form') : h4;
        const p = holder.nextElementSibling && holder.nextElementSibling.tagName === 'P' ? holder.nextElementSibling : null;
        return { a, btn, title: h4.textContent.replace(/^[\s»>]+/, '').trim(), text: p ? p.textContent.trim() : '' };
    }).filter(e => e.title && (e.a || e.btn));
    if (!entries.length) return;

    const KINDS = [
        { re: /s=profile/, kind: 'profile' },
        { re: /page=gmail/, kind: 'rule34', icon: 'mail', title: 'My Mail', text: 'Read and answer your messages' },
        { re: /page=favorites/, kind: 'rule34', icon: 'heart', title: CONFIG.collectionsSync ? 'Favourites & Collections' : 'My Favorites', text: CONFIG.collectionsSync ? 'Everything you\'ve favourited – and your collections' : 'Everything you\'ve favourited' },
        { re: /s=options/, kind: 'rule34', icon: 'sliders', title: 'Options', text: 'Blacklist, thresholds, theme, video server' },
        { re: /change_password/, kind: 'security', icon: 'key', title: 'Change Password', text: 'A new password for your account' },
        { re: /s=security/, kind: 'security', icon: 'shield', title: 'Two-factor authentication', text: 'A code from an authenticator app at login' },
        { re: /change_email/, kind: 'security', icon: 'at', title: 'Change E-Mail', text: 'The address that proves the account is yours' }
    ];
    let profile = null, logout = null;
    const groups = { rule34: [], security: [] };
    entries.forEach(e => {
        if (e.btn && !e.a) { logout = e.btn; return; }
        const href = e.a.getAttribute('href') || '';
        const k = KINDS.find(x => x.re.test(href));
        if (k && k.kind === 'profile') { profile = e.a; return; }
        // (anything the site adds later: its own words, with the rule34 links)
        groups[k ? k.kind : 'rule34'].push({ href: e.a.href, icon: k ? k.icon : 'link', title: k ? k.title : e.title, text: k ? k.text : e.text });
    });

    const acc = document.createElement('div');
    acc.className = 's34-acc';
    acc.innerHTML = `
            <div class="s34-acc-head">
                <span class="s34-acc-avatar">${accIcon('user')}</span>
                <div class="s34-acc-name"><b>My Account</b><small>rule34.xxx · signed in</small></div>
                <div class="s34-acc-headbtns"></div>
            </div>`;
    const headBtns = acc.querySelector('.s34-acc-headbtns');
    if (profile) {
        const a = document.createElement('a');
        a.className = 's34-acc-btn';
        a.href = profile.href;
        a.innerHTML = accIcon('user') + '<span>My Profile</span>';
        headBtns.appendChild(a);
    }
    if (logout) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 's34-acc-btn';
        b.innerHTML = accIcon('out') + '<span>Log out</span>';
        b.addEventListener('click', () => logout.click()); // the site's own form
        headBtns.appendChild(b);
    }

    const section = (label, tiles, cls = '') => {
        if (!tiles.length) return;
        const h = document.createElement('div');
        h.className = 's34-acc-label';
        h.innerHTML = '<span></span>';
        h.querySelector('span').textContent = label;
        const grid = document.createElement('div');
        grid.className = 's34-acc-grid ' + cls;
        tiles.forEach(t => {
            const el = document.createElement('a');
            el.href = t.href;
            el.className = 's34-acc-tile';
            el.innerHTML = `<span class="s34-acc-ico">${accIcon(t.icon)}</span><span class="s34-acc-txt"><b></b><small></small></span>`;
            el.querySelector('b').textContent = t.title;
            el.querySelector('small').textContent = t.text;
            grid.appendChild(el);
        });
        acc.append(h, grid);
    };

    section('rule34', groups.rule34);
    section('Security', groups.security, 's34-acc-quiet');

    box.prepend(acc);
    box.classList.add('s34-acc-on'); // the site's list stays in the page, hidden
}
