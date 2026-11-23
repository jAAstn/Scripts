// ─────────────────────────────────────────────────────────────────────────────
//  features/sidebar.js
//  The Steamy34 block in the sidebar: hub, gear and their arrangement.
// ─────────────────────────────────────────────────────────────────────────────
import { isPhoneLayout } from '../config/page.js';
import { openCollectionsWindow, updateHubCounts } from './collections.js';
import { DL_ICON_SVG, openDownloadsWindow } from './downloads/window.js';
import { CURRENT_VERSION } from './help/changelog.js';
import { openSettings } from './settings-window.js';
import { openStatsWindow } from './stats.js';
import { makeKeyClickable } from '../lib/dom.js';
import { FOLDER_SVG, STATS_SVG, logoData } from '../lib/icons.js';

// Single post pages: a box in the sidebar, right below the search,
// that holds the Download and Settings buttons
let postSidebarSlot;

function getPostSidebarSlot() {
	if (postSidebarSlot !== undefined) return postSidebarSlot;
	postSidebarSlot = null;

	const sidebar = document.querySelector('.sidebar, #sidebar') ||
		  (document.querySelector('#tag-sidebar') || {}).parentElement;
	if (!sidebar) return null;

	const slot = document.createElement('div');
	slot.className = 's34-tools';

	// Find the search block. Climb up towards the sidebar, but never to an
	// element that also holds the tag list (that must not become sticky).
	const tagList = document.querySelector('#tag-sidebar');
	const searchField = sidebar.querySelector('input[name="tags"], textarea[name="tags"]');
	let anchor = searchField && (searchField.closest('.tag-search') || searchField.closest('form'));
	while (anchor && anchor.parentElement && anchor.parentElement !== sidebar &&
		   sidebar.contains(anchor.parentElement) &&
		   !(tagList && anchor.parentElement.contains(tagList))) {
		anchor = anchor.parentElement;
	}
	if (anchor && tagList && anchor.contains(tagList)) anchor = null;

	// Search + Download + Settings together in one box that stays at
	// the top while you scroll
	const box = document.createElement('div');
	box.className = 's34-sticky-top';
	if (anchor) {
		anchor.before(box);
		box.append(anchor, slot);
	} else {
		sidebar.prepend(box);
		box.append(slot);
	}

	postSidebarSlot = slot;
	return slot;
}

// Settings in rule34's top menu ("Steamy34 Settings"), on every page with
// that menu (computers - on phones it folds into ☰, which has Settings).
// Resolves true when it's there.
function addNavSettings() {
	if (isPhoneLayout()) return false;
	const nav = document.querySelector('#navbar');
	if (!nav) return false;
	if (nav.querySelector('.s34-nav-steamy')) return true;
	const gear = document.createElement('div');
	gear.className = 's34-gear s34-gear-nav';
	gear.title = 'Steamy34 Settings · ' + CURRENT_VERSION;
	makeKeyClickable(gear, 'Steamy34 Settings');
	const icon = new Image();
	icon.src = logoData();
	icon.alt = '';
	const label = document.createElement('span');
	label.textContent = 'Steamy34 Settings';
	gear.append(icon, label);
	gear.addEventListener('click', openSettings);
	const li = document.createElement('li');
	li.className = 's34-nav-steamy';
	li.appendChild(gear);
	nav.appendChild(li);
	return true;
}

function addHub() {
	if (document.querySelector('.s34-hub')) return;
	const anchor = document.querySelector('.s34-blbtn') || document.querySelector('.s34-gear.s34-inline');
	if (!anchor) return;
	const hub = document.createElement('div');
	hub.className = 's34-hub';
	hub.innerHTML = `
            <button type="button" data-hub="coll" title="Your own collections of posts">${FOLDER_SVG}<b>Collections</b><small></small></button>
            <button type="button" data-hub="stats" title="Your stats">${STATS_SVG}<b>Stats</b><small>overview</small></button>
            <button type="button" data-hub="dl" title="Every post you downloaded">${DL_ICON_SVG}<b>Downloads</b><small></small></button>`;
	hub.addEventListener('click', e => {
		const b = e.target.closest('[data-hub]');
		if (!b) return;
		if (b.dataset.hub === 'coll') openCollectionsWindow();
		else if (b.dataset.hub === 'dl') openDownloadsWindow();
		else openStatsWindow();
	});
	anchor.before(hub);
	updateHubCounts();
}

// ---- Sidebar order (Beta 3.3): calmer, four groups ----
//   Search card (Recent · Tags · 🔔)  →  Following  →  View  →
//   [Collections | Stats] [Blacklist | Settings]  →  tips · version
// The pieces are built elsewhere (each placed next to the Settings
// button); this only moves the last four into one 2×2 block and puts
// Following above View. Runs after everything is built.
function arrangeSidebarTools() {
	const gear = document.querySelector('.s34-gear.s34-inline');
	if (!gear || document.querySelector('.s34-dock')) return;
	const dock = document.createElement('div');
	dock.className = 's34-dock';
	gear.before(dock);
	const hub = document.querySelector('.s34-hub');
	const bl = document.querySelector('.s34-blbtn');
	if (hub) dock.appendChild(hub);   // its two buttons become two tiles
	if (bl) dock.appendChild(bl);
	// (Beta 3.8) Settings is in the top menu - its tile here only on phones
	if (!gear.classList.contains('s34-gear-in-nav')) dock.appendChild(gear);
	const follow = document.querySelector('.s34-follow-box');
	const view = document.querySelector('.s34-quick');
	if (follow && view && follow.parentElement === view.parentElement) view.before(follow);
	const saved = document.querySelector('.s34-saved-box'); // saved searches right under Following
	if (saved && follow) follow.after(saved);
}

export { postSidebarSlot, getPostSidebarSlot, addNavSettings, addHub, arrangeSidebarTools };
