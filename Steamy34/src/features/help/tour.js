// ─────────────────────────────────────────────────────────────────────────────
//  features/help/tour.js
//  Welcome tour and the phone guide.
// ─────────────────────────────────────────────────────────────────────────────
import { DISCORD_URL } from '../../config/links.js';
import { isPhoneLayout, isPostView } from '../../config/page.js';
import { SETTINGS_UI } from '../../config/schema.js';
import { CONFIG, saveSettingsNow } from '../../config/settings.js';
import { exportBackup } from '../backup.js';
import { BLOCK_SVG } from '../blacklist-panel.js';
import { BELL_SVG } from '../following.js';
import { CHANGELOG, CHANGELOG_SEEN_KEY, CURRENT_VERSION, SPARKLE_SVG, compareVersions, openChangelog } from './changelog.js';
import { TIPS_KEY, TIPS_VERSION, openQuickTips } from './tips.js';
import { THEATER_SVG } from '../popup/theater.js';
import { showToast } from '../../lib/dom.js';
import { keyLabel } from '../../lib/format.js';
import { FOLDER_SVG, logoData } from '../../lib/icons.js';
import { openWindow } from '../../lib/window.js';

// ---- Announcement: "Steamy34 on your phone" + Android guide ----
// Shown once to people using Steamy34 on a computer; reopen it from
// Settings → Help. Raise MOBILE_ANNOUNCE_VERSION to show it once more.
const MOBILE_ANNOUNCE_KEY = 'steamy34_mobile_seen';

const MOBILE_ANNOUNCE_VERSION = 1;

const PHONE_SVG = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2.5" width="12" height="19" rx="2.5"/><path d="M10.5 18.5h3"/></svg>';

// Phone with the Steamy34 cup on its screen
const PHONE_ART = '<svg class="s34-mob-phone" viewBox="0 0 80 140" xmlns="http://www.w3.org/2000/svg"><rect x="3" y="3" width="74" height="134" rx="14" fill="#16151c" stroke="#fff" stroke-opacity=".85" stroke-width="3"/><rect x="9" y="14" width="62" height="108" rx="6" fill="#1f1d27"/><rect x="31" y="7" width="18" height="3" rx="1.5" fill="#fff" opacity=".5"/><g transform="translate(22 46) scale(.56)"><rect width="64" height="64" rx="15" fill="#ff5f8f"/><g fill="none" stroke="#fff" stroke-width="3.2" stroke-linecap="round"><path d="M22 26c-3.2-3 3.2-5.6 0-8.6s3.2-5.6 0-8.4"/><path d="M31 26c-3.2-3 3.2-5.6 0-8.6s3.2-5.6 0-8.4"/><path d="M40 26c-3.2-3 3.2-5.6 0-8.6s3.2-5.6 0-8.4"/></g><path d="M14 31h34v7a13 13 0 0 1-13 13h-8a13 13 0 0 1-13-13z" fill="#fff"/><path d="M47.5 34.5h2.5a5.5 5.5 0 0 1 0 11h-4" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/></g><rect x="17" y="94" width="46" height="5" rx="2.5" fill="#fff" opacity=".22"/><rect x="23" y="104" width="34" height="5" rx="2.5" fill="#fff" opacity=".14"/><rect x="32" y="128" width="16" height="3" rx="1.5" fill="#fff" opacity=".5"/></svg>';

const onTouchDevice = () => {
	try { return matchMedia('(pointer: coarse)').matches && !matchMedia('(any-pointer: fine)').matches; } catch (e) { return false; }
};

function openMobileGuide() {
	if (document.querySelector('.s34-mob-overlay')) return;
	const w = openWindow({ cls: 's34-mob-overlay', icon: PHONE_SVG, title: 'Steamy34 on Android', width: 600 });
	w.setSub('Take your setup with you – step by step');
	w.body.innerHTML = `
            <div class="s34-mob-hero">
                ${PHONE_ART}
                <div class="s34-mob-hero-text">
                    <span class="s34-mob-badge">New · Beta</span>
                    <h3>Steamy34, now in your pocket</h3>
                    <p>Popup viewer, smart search, collections and tag-named downloads – on your Android phone too.
                       Setup takes about two minutes.</p>
                </div>
            </div>
            <div class="s34-mob-steps">
                <div class="s34-mob-step"><div>
                    <b>Get Firefox</b>
                    <span>Install <em>Firefox</em> from the Play Store. (Chrome on Android can't run add-ons, so it won't work there.)</span>
                </div></div>
                <div class="s34-mob-step"><div>
                    <b>Add Tampermonkey</b>
                    <span>In Firefox tap <em>⋮</em> → <em>Extensions</em> (or <em>Add-ons</em>) → find <em>Tampermonkey</em>
                          → <em>Add</em>. Violentmonkey works too.</span>
                </div></div>
                <div class="s34-mob-step"><div>
                    <b>Install Steamy34</b>
                    <span>Put the Steamy34 file (<em>Steamy34_….user.js</em>) on your phone – e.g. send it to yourself
                          and download it. Then open the <em>Tampermonkey dashboard</em> → <em>Utilities</em> tab →
                          <em>Import from file</em> → <em>Browse…</em>, pick the file and confirm the install.</span>
                </div></div>
                <div class="s34-mob-step s34-mob-optional"><div>
                    <b>Bring your stuff along <span class="s34-mob-opt">optional</span></b>
                    <span>Here on the computer: <em>Export backup</em> (button below). Send the file to your phone
                          (e.g. e-mail it to yourself). On the phone: <em>☰ Menu</em> → <em>⚙ Settings</em> → <em>Privacy &amp; data</em>
                          → <em>Import backup</em>. Searches, favourite tags, collections and marks come along.</span>
                </div></div>
                <div class="s34-mob-step"><div>
                    <b>Open rule34.xxx in Firefox</b>
                    <span>That's it – Steamy34 starts by itself.</span>
                </div></div>
            </div>
            <div class="s34-mob-note">
                <b>Good to know – Steamy34 is in beta.</b> It was made for mouse and keyboard first, so on a phone:
                <ul>
                    <li>Tap a post to open it – swipe left / right on the picture to browse, swipe down or press <b>Back</b> to close.</li>
                    <li>Steamy34's switches, Settings, Blacklist and the quick tips (with a <b>Phone</b> tab for all gestures) are in the <b>☰ Menu</b> at the top right.</li>
                    <li>Hover previews need a mouse, so they're off on phones.</li>
                    <li>Something awkward or broken? Tell steamycorner in #feedback on the <a href="${DISCORD_URL}" target="_blank" rel="noopener noreferrer">Discord</a> – it helps make the touch version better.</li>
                </ul>
            </div>
            <div class="s34-mob-foot">
                <button type="button" class="s34-mob-backup">⬇ Export backup</button>
                <button type="button" class="s34-mob-ok">Got it</button>
            </div>`;
	w.body.querySelector('.s34-mob-backup').addEventListener('click', exportBackup);
	w.body.querySelector('.s34-mob-ok').addEventListener('click', () => w.close());
	w.onClose = () => GM_setValue(MOBILE_ANNOUNCE_KEY, MOBILE_ANNOUNCE_VERSION);
	w.body.querySelector('.s34-mob-ok').focus({ preventScroll: true });
	w.body.scrollTop = 0;
}

// ---- Welcome tour: the best bits, slide by slide ----
// Opens by itself on the very first start (instead of the quick tips);
// later from Settings → Help → Welcome tour or the "What's new" window.
// Picking a colour mode reloads the page - the tour then comes back on
// the same slide (TOUR_RESUME_KEY in sessionStorage).
const WELCOME_KEY = 'steamy34_welcome_seen';

const TOUR_RESUME_KEY = 's34_tour_resume';

// Small drawings for the tour's thumbnail pickers (fixed colours, so they
// look the same in every colour mode)
function thumbStyleArt(style) {
	const pic = (h, r) => `<rect x="1" y="1" width="62" height="${h}" rx="${r}" fill="#7b8fb8"/><circle cx="20" cy="14" r="5" fill="#c7d3ee"/><path d="M1 ${h - 6} L22 ${h - 22} L36 ${h - 10} L46 ${h - 18} L63 ${h - 4} V${h - 1 + 2} H1 Z" fill="#5a6d96"/>`;
	const chips = y => `<rect x="5" y="${y}" width="17" height="6" rx="3" fill="#ff8a80"/><rect x="24" y="${y}" width="14" height="6" rx="3" fill="#7ee07e"/><circle cx="56" cy="${y + 3}" r="3.5" fill="#ff6b7a"/>`;
	let body;
	if (style === 'below') body = pic(30, 4) + `<rect x="1" y="33" width="62" height="10" rx="2" fill="#2a2a31"/>` + chips(35);
	else if (style === 'hover') body = pic(42, 4) + `<path d="M44 20 l0 13 l3.2-3 l2.4 5 l2.2-1 l-2.4-5 l4.4-.2 z" fill="#fff" stroke="#222" stroke-width="1"/>`;
	else body = pic(42, 4) + `<rect x="1" y="30" width="62" height="13" fill="rgba(0,0,0,0.35)"/>` + chips(34);
	return `<svg viewBox="0 0 64 44" width="64" height="44" aria-hidden="true">${body}</svg>`;
}

function cornerArt(round) {
	const r = round ? 7 : 0;
	return `<svg viewBox="0 0 64 44" width="64" height="44" aria-hidden="true"><rect x="2" y="2" width="28" height="40" rx="${r}" fill="#7b8fb8"/><rect x="34" y="2" width="28" height="18" rx="${r}" fill="#5a6d96"/><rect x="34" y="24" width="28" height="18" rx="${r}" fill="#9aa9c9"/></svg>`;
}

function welcomeSlides() {
	const phone = isPhoneLayout();
	const k = t => `<kbd>${t}</kbd>`;
	const dl = keyLabel(CONFIG.downloadKey);
	const prevNext = CONFIG.browseKeys === 'wasd' ? `${k('A')} ${k('D')}` : CONFIG.browseKeys === 'both' ? `${k('←')} ${k('→')} or ${k('A')} ${k('D')}` : `${k('←')} ${k('→')}`;
	const ic = id => (SETTINGS_UI.find(s => s.id === id) || {}).icon || '';
	return [
		{
			art: `<img src="${logoData()}" alt="">`, step: 'Welcome',
			title: 'Hi! This is Steamy34',
			text: 'rule34.xxx, upgraded – a cleaner look, a popup viewer, a much easier search and tidy downloads. Here are the best bits in under a minute.',
			promise: ['🎁 Free, always', '🚫 No ads, no tracking', '🔒 Everything stays on your device', '💜 A fan-made hobby project'],
			note: 'Steamy34 isn\'t made by or connected to rule34.xxx.'
		},
		{
			art: ic('viewing'), step: '1 · Popup viewer',
			title: 'Posts open right here',
			text: (phone ? 'Tap' : 'Click') + ' a post and it opens in a big viewer on top of the list – no new tabs, and you never lose your place.',
			cards: [
				['↔', 'Browse', phone ? 'Swipe left / right on the picture.' : `${prevNext} for the previous / next post.`],
				['✕', 'Close', phone ? 'Swipe down or press Back.' : `${k('Esc')} or a middle click anywhere.`],
				['▶', 'Auto next', 'A slideshow with your own timer – videos play to the end first.'],
				[THEATER_SVG, 'Theater mode', 'Only the picture, using the whole screen' + (phone ? '.' : ` – ${k(keyLabel(CONFIG.theaterKey))}.`)],
				['💬', 'Everything inside', 'Tags, votes, favourites, pools and comments – right in the popup.'],
				['🔍', 'Full size', phone ? 'Tap the picture to see it in full size.' : 'Click the picture for full size, drag to look around.']
			]
		},
		{
			art: ic('search'), step: '2 · Search',
			title: 'Search without typing tags_like_this',
			text: 'Tags become bubbles you can add, remove or exclude with one ' + (phone ? 'tap' : 'click') + '.',
			cards: [
				['🏷️', 'Tag bubbles', phone ? 'Type a tag and pick a suggestion.' : `${k('Space')} or ${k('Enter')} turns a word into a bubble – with suggestions while you type.`],
				['⊘', 'Exclude', (phone ? 'Tap' : 'Click') + ' a bubble to exclude it, again to bring it back.'],
				['🎚️', 'Filters', 'Score, size, sort, type and rating – pin one to keep it for every search.'],
				['★', 'Favourite tags', 'Your go-to tags, one ' + (phone ? 'tap' : 'click') + ' away.'],
				['🕘', 'Recent searches', (phone ? 'Tap' : 'Click') + ' Recent for a small list of your earlier searches – one ' + (phone ? 'tap' : 'click') + ' runs one again.']
			]
		},
		{
			art: ic('following'), step: '3 · Following',
			title: 'Your artists, newest first',
			text: (phone ? 'Tap' : 'Click') + ' the bell next to an artist in a post to follow them. Their newest posts wait for you in the Following window.',
			cards: [
				['◎', 'A circle each', 'Everyone you follow sits in a row at the top – a coloured ring means new posts.'],
				['NEW', 'Since your last visit', 'Their newest posts in a grid, each in its own shape – NEW on the ones you haven\'t seen.'],
				['↔', 'Browse right there', (phone ? 'Tap' : 'Click') + ' a post and it opens in the popup – ' + (phone ? 'swipe' : prevNext) + ' through that artist, more load at the end.'],
				[BELL_SVG, 'Open it', phone ? 'Following in the ☰ Menu – Back closes it.' : `${k(keyLabel(CONFIG.followingKey))} or a name in the sidebar's Following box – "Bigger" makes it nearly full screen.`]
			]
		},
		{
			art: ic('downloads'), step: '4 · Downloads',
			title: 'One key, a perfectly named file',
			text: phone ? 'Tap Download for the original file in full resolution.' : `Press ${k(dl)} on any post for the original file in full resolution.`,
			cards: [
				['📄', 'Named for you', '[character] [series] [artist] – no more 8f3a9c…c2.jpg.'],
				['⬇', 'Batch download', 'Tick posts or take a whole collection – with progress, Pause and Cancel.'],
				...(phone ? [] : [['📁', 'Your own folder', 'Settings → Downloads → Choose folder… – straight into any folder, e.g. Eagle\'s watch folder.']]),
				['✓', 'Never twice', 'Downloaded posts get a mark, and Steamy34 asks before saving one again.']
			]
		},
		{
			art: FOLDER_SVG, step: '5 · Organise',
			title: 'Keep track of everything',
			text: 'Your own little archive on top of rule34 – kept only on your device.',
			cards: [
				['👁', 'Viewed & downloaded', 'Small marks on the thumbnails – or hide those posts completely.'],
				[FOLDER_SVG, 'Collections', 'Your own folders of posts' + (phone ? '.' : ` – ${k(keyLabel(CONFIG.collectKey))} in the popup.`)],
				['📊', 'Stats', 'Your top artists, characters and series.'],
				[BLOCK_SVG, 'Blacklist', 'See, sort and edit everything you blacklisted.']
			]
		},
		{
			art: ic('look'), step: '6 · Thumbnails',
			title: 'Thumbnails your way',
			text: 'Tags, VID / GIF labels, ♥ and the viewed / downloaded marks can sit on the picture, ' + (phone ? 'stay out of the way' : 'show up only while you hover') + ' – or move to a strip below, so nothing covers the picture.',
			picks: [
				{ key: 'thumbExtras', options: [
					['on', thumbStyleArt('on'), 'On the picture'],
					['hover', thumbStyleArt('hover'), phone ? 'Clean' : 'Only on hover'],
					['below', thumbStyleArt('below'), 'Below']
				] },
				{ key: 'roundCorners', label: 'Corners', options: [
					[true, cornerArt(true), 'Rounded'],
					[false, cornerArt(false), 'Square']
				] }
			],
			note: 'Change both any time in Settings → Look.'
		},
		{
			art: SPARKLE_SVG, step: '7 · Make it yours',
			title: 'Pick your look',
			text: 'Choose a colour mode – you can switch any time' + (phone ? ' in the ☰ Menu.' : ' in the sidebar.'),
			picks: [
				{ key: 'theme', options: [
					['white', '<i style="background:linear-gradient(135deg,#ffffff 50%,#e9e9ee 50%) !important;border-color:#cfcfd6 !important"></i>', 'White'],
					['dark', '<i style="background:linear-gradient(135deg,#26262c 50%,#1b1b1f 50%) !important;border-color:#3a3a44 !important"></i>', 'Dark'],
					['oled', '<i style="background:#000 !important;border-color:#2a2a30 !important"></i>', 'OLED']
				] }
			],
			cards: [
				['⚙', 'Settings', 'Every option in one place, with a search field. This tour is there too – the ✨ Welcome tour button.'],
				phone ? ['☰', 'The Menu', 'Steamy34\'s switches, Settings and tips are in the ☰ Menu at the top right.']
				: [PHONE_SVG, 'On your phone too', 'Works on Android with Firefox – Settings → Help → On your phone.'],
				['?', 'All shortcuts', 'The quick tips list every key and gesture – the ? in the popup.'],
				['💌', 'Say hi', `Ideas or bugs? Come to the <a href="${DISCORD_URL}" target="_blank" rel="noopener noreferrer">Steamy34 Discord channels</a> – every report helps.`]
			]
		}
	];
}

function openWelcome(startAt) {
	if (document.querySelector('.s34-wel-overlay')) return;
	const slides = welcomeSlides();
	const w = openWindow({ cls: 's34-wel-overlay', icon: SPARKLE_SVG, title: 'Welcome to Steamy34', width: 680 });
	w.setSub(CURRENT_VERSION);
	let idx = Math.min(Math.max(parseInt(startAt, 10) || 0, 0), slides.length - 1);
	// Short tour first (welcome, popup, search, following, downloads); the rest
	// (organise, thumbnails, colours) only after "Show me more"
	const SHORT = 5;
	let full = idx >= SHORT;
	const shown = () => (full ? slides.length : SHORT);

	const stageWrap = document.createElement('div');
	const foot = document.createElement('div');
	foot.className = 's34-wel-foot';
	foot.innerHTML = `
            <div class="s34-wel-dots"></div>
            <button type="button" class="s34-wel-skip">Skip</button>
            <button type="button" class="s34-wel-btn s34-wel-prev">Back</button>
            <button type="button" class="s34-wel-btn s34-wel-tips"><span class="s34-qmark">?</span> All shortcuts</button>
            <button type="button" class="s34-wel-btn s34-wel-more">Show me more</button>
            <button type="button" class="s34-wel-next">Next</button>`;
	w.body.append(stageWrap, foot);

	const ico = i => (/^\s*</.test(i) ? i : `<span>${i}</span>`);
	function render(dir) {
		const s = slides[idx];
		const last = idx === shown() - 1;
		const stage = document.createElement('div');
		stage.className = 's34-wel-stage' + (dir < 0 ? ' s34-wel-back' : '');
		stage.innerHTML = `
                <div class="s34-wel-hero">
                    <div class="s34-wel-art">${s.art}</div>
                    <div class="s34-wel-hero-text">
                        <span class="s34-wel-step">${s.step}</span>
                        <h3></h3>
                        <p>${s.text}</p>
                    </div>
                </div>
                ${s.promise ? `<div class="s34-wel-promise">${s.promise.map(p => `<span>${p}</span>`).join('')}</div>` : ''}
                ${(s.picks || []).map((p, pi) => `${p.label ? `<div class="s34-wel-picklabel">${p.label}</div>` : ''}<div class="s34-wel-themes" data-pick="${pi}">${p.options.map(([, art, label], oi) => `<button type="button" data-o="${oi}">${art}${label}</button>`).join('')}</div>`).join('')}
                ${s.cards ? `<div class="s34-wel-cards">${s.cards.map(([i, b, t]) => `
                    <div class="s34-wel-card"><div class="s34-wel-ico">${ico(i)}</div><div><b>${b}</b><span>${t}</span></div></div>`).join('')}</div>` : ''}
                ${s.note ? `<p class="s34-wel-note" style="margin:0;font-size:12px;opacity:.6">${s.note}</p>` : ''}`;
		stage.querySelector('h3').textContent = s.title;
		// Pickers (colour mode, thumbnail style, corners): saved at once,
		// then the page reloads (the look is set up while it loads) and
		// the tour comes back on this slide
		stage.querySelectorAll('.s34-wel-themes[data-pick]').forEach(row => {
			const p = s.picks[+row.dataset.pick];
			row.querySelectorAll('button').forEach(b => {
				const v = p.options[+b.dataset.o][0];
				b.classList.toggle('s34-on', CONFIG[p.key] === v);
				b.addEventListener('click', () => {
					if (CONFIG[p.key] === v) return;
					saveSettingsNow({ [p.key]: v });
					try { sessionStorage.setItem(TOUR_RESUME_KEY, String(idx)); } catch (e) {}
					location.reload();
				});
			});
		});
		stageWrap.replaceChildren(stage);
		foot.querySelector('.s34-wel-dots').innerHTML = slides.slice(0, shown())
			.map((x, i) => `<button type="button" data-i="${i}" aria-label="Slide ${i + 1}"${i === idx ? ' class="s34-on"' : ''}></button>`).join('');
		foot.querySelector('.s34-wel-prev').hidden = idx === 0;
		foot.querySelector('.s34-wel-skip').hidden = last;
		foot.querySelector('.s34-wel-tips').hidden = !last || !full;
		foot.querySelector('.s34-wel-more').hidden = !last || full;
		const next = foot.querySelector('.s34-wel-next');
		next.textContent = idx === 0 ? 'Show me' : last ? 'Let\'s go!' : 'Next';
		w.body.scrollTop = 0;
	}
	function go(to) {
		if (to < 0) return;
		if (to >= shown()) { w.close(); return; }
		const dir = to < idx ? -1 : 1;
		idx = to;
		render(dir);
	}
	foot.addEventListener('click', e => {
		const b = e.target.closest('button');
		if (!b) return;
		if (b.dataset.i != null) go(+b.dataset.i);
		else if (b.classList.contains('s34-wel-next')) go(idx + 1);
		else if (b.classList.contains('s34-wel-prev')) go(idx - 1);
		else if (b.classList.contains('s34-wel-more')) { full = true; go(SHORT); }
		else if (b.classList.contains('s34-wel-skip')) w.close();
		else if (b.classList.contains('s34-wel-tips')) { w.close(); openQuickTips(); }
	});
	// ← / → (and A / D) step through the slides
	function onKey(e) {
		if (e.ctrlKey || e.metaKey || e.altKey || !w.overlay.isConnected) return;
		if (document.querySelector('.s34-tips-overlay')) return;
		const t = e.target;
		if (t && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName))) return;
		if (e.key === 'ArrowRight' || e.code === 'KeyD') { e.preventDefault(); e.stopPropagation(); go(idx + 1); }
		else if (e.key === 'ArrowLeft' || e.code === 'KeyA') { e.preventDefault(); e.stopPropagation(); go(idx - 1); }
	}
	document.addEventListener('keydown', onKey, true);
	// Phones: swipe through the slides
	let touchX = null;
	stageWrap.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
	stageWrap.addEventListener('touchend', e => {
		if (touchX == null) return;
		const dx = e.changedTouches[0].clientX - touchX;
		touchX = null;
		if (Math.abs(dx) > 50) go(idx + (dx < 0 ? 1 : -1));
	});
	w.onClose = () => {
		document.removeEventListener('keydown', onKey, true);
		try {
			GM_setValue(WELCOME_KEY, 1);
			// The tour covers these – no extra windows right after it
			if (GM_getValue(TIPS_KEY, 0) < TIPS_VERSION) GM_setValue(TIPS_KEY, TIPS_VERSION);
			GM_setValue(CHANGELOG_SEEN_KEY, CURRENT_VERSION);
			GM_setValue(MOBILE_ANNOUNCE_KEY, MOBILE_ANNOUNCE_VERSION);
		} catch (e) {}
	};
	render(0);
	foot.querySelector('.s34-wel-next').focus({ preventScroll: true });
}

// Once after installing or updating (posts page only, never two windows):
// - first install: the quick tips
// - after a notable update: the changelog (small fixes stay quiet)
function maybeShowQuickTips() {
	if (isPostView || !document.querySelector('.image-list')) return;
	let tipsSeen = 0, clSeen = null;
	try {
		tipsSeen = GM_getValue(TIPS_KEY, 0);
		clSeen = GM_getValue(CHANGELOG_SEEN_KEY, null);
	} catch (e) {}

	// Coming back from picking a colour mode in the welcome tour
	let resume = null;
	try { resume = sessionStorage.getItem(TOUR_RESUME_KEY); sessionStorage.removeItem(TOUR_RESUME_KEY); } catch (e) {}
	if (resume !== null) {
		setTimeout(() => { if (!document.querySelector('.s34-overlay')) openWelcome(resume); }, 300);
		return;
	}

	let show = null;
	if (!tipsSeen) {
		show = () => openWelcome(0);               // brand new: the welcome tour
		GM_setValue(CHANGELOG_SEEN_KEY, CURRENT_VERSION);
	} else {
		const since = clSeen || '12.2';            // used Steamy34 before the changelog existed
		const unseen = CHANGELOG.filter(e => compareVersions(e.v, since) > 0);
		if (unseen.some(e => e.notify)) {
			show = () => openChangelog(since);
			GM_setValue(TIPS_KEY, TIPS_VERSION);   // the changelog covers it - no tips on top
		} else {
			if (compareVersions(CURRENT_VERSION, since) > 0) {
				GM_setValue(CHANGELOG_SEEN_KEY, CURRENT_VERSION);
				// (Beta 3.8.2) A small update: no window, but a short note
				// once, so you know something changed
				setTimeout(() => showToast(`Steamy34 updated to ${CURRENT_VERSION}`, 'What\'s new', () => openChangelog(since), 9000), 1200);
			}
			if (tipsSeen < TIPS_VERSION) show = () => openQuickTips();
		}
	}
	// Nothing else to show: the "on your phone" announcement, once
	// (not on a phone itself - you're already there)
	if (!show && tipsSeen) {
		let seen = 0;
		try { seen = GM_getValue(MOBILE_ANNOUNCE_KEY, 0); } catch (e) {}
		if (seen < MOBILE_ANNOUNCE_VERSION) {
			if (onTouchDevice()) GM_setValue(MOBILE_ANNOUNCE_KEY, MOBILE_ANNOUNCE_VERSION);
			else show = () => openMobileGuide();
		}
	}
	if (!show) return;
	setTimeout(() => {
		if (!document.querySelector('.s34-overlay')) show();
	}, 1200);
}

export { MOBILE_ANNOUNCE_KEY, MOBILE_ANNOUNCE_VERSION, PHONE_SVG, PHONE_ART, onTouchDevice, openMobileGuide, WELCOME_KEY, TOUR_RESUME_KEY, thumbStyleArt, cornerArt, welcomeSlides, openWelcome, maybeShowQuickTips };
