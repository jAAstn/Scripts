// ─────────────────────────────────────────────────────────────────────────────
//  features/phone-menu.js
//  One ☰ menu on phones instead of the site's two.
// ─────────────────────────────────────────────────────────────────────────────
import { isPhoneLayout, isPostView } from '../config/page.js';

// ---- Phones: one Menu button instead of the site's two ☰ ----
// The site splits its phone menu in two (main pages / this section).
// Steamy34 shows one clear button that opens a side panel with:
//  - "Steamy34": its own tools (switches, Collections · Stats, Blacklist,
//    Settings, tips) - on a phone they'd otherwise sit below the posts,
//    out of reach because infinite scroll keeps loading more,
//  - the site's pages, built from its own links.
// If the site's links can't be found, its own ☰ buttons stay.
const MENU_SVG = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';

function setupPhoneMenu() {
	if (!isPhoneLayout() || document.querySelector('.s34-menu-btn')) return;
	const read = sel => {
		const seen = new Set();
		return Array.from(document.querySelectorAll(sel)).map(a => ({
			text: a.textContent.replace(/\s+/g, ' ').trim(),
			href: a.getAttribute('href') || '',
			current: !!a.closest('li.current-page, li[class*="current"]')
		})).filter(l => l.text && l.href && !/^\s*(#|javascript:)/i.test(l.href) && !seen.has(l.href) && seen.add(l.href));
	};
	const siteMenu = !!document.querySelector('label.tlabel');
	const main = siteMenu ? read('#navbar a') : [];
	const sub = siteMenu ? read('#subnavbar a') : [];
	if (siteMenu) console.log('[Steamy34] Phone menu:', main.length, 'site links,', sub.length, 'section links.');

	// Steamy34's own tools on the posts page (the gear is the anchor the
	// other tools are placed around, so they all end up in here)
	const gear = !isPostView && document.querySelector('.s34-gear.s34-inline');
	if (!main.length && !sub.length && !gear) return;

	let tools = null;
	if (gear) {
		tools = document.createElement('div');
		tools.className = 's34-menu-tools';
		document.body.appendChild(tools); // hidden until the menu opens
		tools.appendChild(gear);
	}

	const header = document.getElementById('header');
	const btn = document.createElement('button');
	btn.type = 'button';
	btn.className = 's34-menu-btn' + (header ? '' : ' s34-menu-btn-fixed');
	btn.title = 'Menu';
	btn.setAttribute('aria-label', 'Menu');
	btn.innerHTML = MENU_SVG;
	(header || document.body).appendChild(btn);
	if (main.length || sub.length) document.documentElement.classList.add('s34-phone-menu');

	btn.addEventListener('click', () => {
		if (document.querySelector('.s34-menu-overlay')) return;
		const overlay = document.createElement('div');
		overlay.className = 's34-menu-overlay';
		overlay.innerHTML = `
                <nav class="s34-menu" aria-label="Menu">
                    <div class="s34-menu-head"><b>Menu</b><button type="button" class="s34-menu-x" aria-label="Close">✕</button></div>
                </nav>`;
		const panel = overlay.querySelector('.s34-menu');
		const label = text => {
			const h = document.createElement('div');
			h.className = 's34-menu-label';
			h.textContent = text;
			panel.appendChild(h);
		};
		const section = (title, links) => {
			if (!links.length) return;
			label(title);
			const list = document.createElement('div');
			list.className = 's34-menu-list';
			links.forEach(l => {
				const a = document.createElement('a');
				a.href = l.href;
				a.textContent = l.text;
				if (l.current) a.classList.add('s34-on');
				list.appendChild(a);
			});
			panel.appendChild(list);
		};
		if (tools) {
			label('Steamy34');
			panel.appendChild(tools); // moved in while the menu is open
		}
		const here = main.find(l => l.current);
		section('rule34', main);
		section(here ? here.text : 'This section', sub);

		function close() {
			document.removeEventListener('keydown', onKey, true);
			overlay.classList.remove('s34-show');
			setTimeout(() => {
				if (tools) document.body.appendChild(tools); // back into hiding
				overlay.remove();
			}, 200);
		}
		function onKey(e) {
			if (e.key !== 'Escape' || document.querySelector('.s34-overlay')) return;
			e.preventDefault();
			e.stopPropagation();
			close();
		}
		overlay.addEventListener('click', e => {
			if (e.target === overlay || e.target.closest('.s34-menu-x')) { close(); return; }
			// A tool that opens a window (or select mode): the menu steps
			// aside so the window is on top. Switches & sliders keep it open.
			if (e.target.closest('.s34-menu-tools .s34-gear, .s34-menu-tools .s34-blbtn, .s34-menu-tools .s34-follow-box a[data-fb]:not([data-fb="more"]), .s34-menu-tools .s34-follow-box a[data-fs], .s34-menu-tools .s34-saved-box a[data-ss], .s34-menu-tools .s34-hub button, .s34-menu-tools .s34-tipslink button, .s34-menu-tools .s34-q-select')) close();
		}, true); // (checked before the tool reacts: opening the Following window
		// redraws the Following list, and the tapped row would be gone)
		document.addEventListener('keydown', onKey, true);
		document.body.appendChild(overlay);
		requestAnimationFrame(() => overlay.classList.add('s34-show'));
	});
}

export { MENU_SVG, setupPhoneMenu };
