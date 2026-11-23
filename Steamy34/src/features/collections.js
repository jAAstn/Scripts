// ─────────────────────────────────────────────────────────────────────────────
//  features/collections.js
//  Collections: local folders of posts, the collect menu and window.
// ─────────────────────────────────────────────────────────────────────────────
import { isPostView, params } from '../config/page.js';
import { CONFIG } from '../config/settings.js';
import { buildCollSyncCard, checkFavouritesElsewhere, collSyncAsked, collectionsAdded } from './collections-sync.js';
import { openDownloadPanel } from './downloads/batch.js';
import { updateDownloadsCount } from './downloads/window.js';
import { pause } from './favourites.js';
import { cloudflarePaused } from './net/cloudflare.js';
import { openPopup } from './popup/viewer.js';
import { getPostSidebarSlot } from './sidebar.js';
import { downloadPostById } from './stats.js';
import { showToast } from '../lib/dom.js';
import { timeAgo } from '../lib/format.js';
import { FOLDER_SVG } from '../lib/icons.js';
import { openWindow, postPageUrl, thumbOrPlaceholder } from '../lib/window.js';

// ---- Local collections (your own folders, only on this computer) ----
const COLL_KEY = 'steamy34_collections';

function getCollections() {
	try {
		const v = GM_getValue(COLL_KEY, []);
		return Array.isArray(v) ? v.filter(c => c && c.id && Array.isArray(c.posts)) : [];
	} catch (e) { return []; }
}

function saveCollections(list) {
	GM_setValue(COLL_KEY, list);
	updateHubCounts();
}

function createCollection(name) {
	const list = getCollections();
	const c = { id: 'c' + Date.now().toString(36), name: name.trim().slice(0, 60) || 'New collection', created: Date.now(), posts: [] };
	list.push(c);
	saveCollections(list);
	return c;
}

// Small menu: tick collections for one post, or add several posts at once
function openCollectMenu(anchor, posts) {
	document.querySelectorAll('.s34-cmenu').forEach(m => m.remove());
	const single = posts.length === 1;
	const menu = document.createElement('div');
	menu.className = 's34-cmenu';

	function render() {
		menu.replaceChildren();
		const head = document.createElement('div');
		head.className = 's34-cmenu-head';
		head.textContent = single ? 'Save to collection' : `Add ${posts.length} posts to…`;
		menu.appendChild(head);
		const list = getCollections();
		if (!list.length) {
			const e = document.createElement('div');
			e.className = 's34-cmenu-empty';
			e.textContent = 'No collections yet – make your first one:';
			menu.appendChild(e);
		}
		list.forEach(c => {
			const has = single && c.posts.some(p => p.id === posts[0].id);
			const b = document.createElement('button');
			b.type = 'button';
			b.className = 's34-cmenu-item' + (has ? ' s34-on' : '');
			b.innerHTML = `<span class="s34-cmenu-check">${has ? '✓' : ''}</span><span class="s34-cmenu-name"></span><span class="s34-cmenu-n">${c.posts.length}</span>`;
			b.querySelector('.s34-cmenu-name').textContent = c.name;
			b.addEventListener('click', () => {
				const all = getCollections();
				const col = all.find(x => x.id === c.id);
				if (!col) return;
				if (single && has) {
					col.posts = col.posts.filter(p => p.id !== posts[0].id);
					showToast(`Removed from "${col.name}".`);
				} else {
					let added = 0;
					const addedIds = [];
					posts.forEach(p => {
						if (p.id && !col.posts.some(x => x.id === p.id)) {
							col.posts.unshift({ id: p.id, thumb: p.thumb || '', time: Date.now() });
							added++;
							addedIds.push(p.id);
						}
					});
					setTimeout(() => collectionsAdded(addedIds), 0); // (after saving below)
					showToast(added ? `Saved ${added === 1 ? '' : added + ' posts '}to "${col.name}".` : `Already in "${col.name}".`);
				}
				saveCollections(all);
				if (single) render(); else menu.remove();
			});
			menu.appendChild(b);
		});
		const add = document.createElement('div');
		add.className = 's34-cmenu-new';
		add.innerHTML = '<input type="text" placeholder="New collection…" maxlength="60"><button type="button">Create</button>';
		const input = add.querySelector('input');
		const create = () => {
			if (!input.value.trim()) { input.focus(); return; }
			const c = createCollection(input.value);
			const all = getCollections();
			const col = all.find(x => x.id === c.id);
			posts.forEach(p => { if (p.id) col.posts.unshift({ id: p.id, thumb: p.thumb || '', time: Date.now() }); });
			saveCollections(all);
			collectionsAdded(posts.map(p => p.id).filter(Boolean));
			showToast(`Made "${col.name}" and saved ${posts.length === 1 ? 'the post' : posts.length + ' posts'}.`);
			if (single) render(); else menu.remove();
		};
		add.querySelector('button').addEventListener('click', create);
		input.addEventListener('keydown', e => {
			e.stopPropagation(); // typing doesn't trigger hotkeys
			if (e.key === 'Enter') { e.preventDefault(); create(); }
			if (e.key === 'Escape') menu.remove();
		});
		menu.appendChild(add);
	}
	render();
	document.body.appendChild(menu);
	// Next to the button, kept on screen
	const r = anchor.getBoundingClientRect();
	const mw = menu.offsetWidth, mh = menu.offsetHeight;
	let left = Math.min(r.left, window.innerWidth - mw - 8);
	let top = r.bottom + 6;
	if (top + mh > window.innerHeight - 8) top = Math.max(8, r.top - mh - 6);
	menu.style.left = Math.max(8, left) + 'px';
	menu.style.top = top + 'px';
	const off = e => {
		if (!menu.isConnected) { document.removeEventListener('mousedown', off, true); return; }
		if (!menu.contains(e.target) && !anchor.contains(e.target)) {
			menu.remove();
			document.removeEventListener('mousedown', off, true);
		}
	};
	setTimeout(() => document.addEventListener('mousedown', off, true), 0);
}

function openCollectionsWindow(openId) {
	if (document.querySelector('.s34-coll-overlay')) return;
	const w = openWindow({ cls: 's34-coll-overlay', icon: FOLDER_SVG, title: 'Collections', width: 820 });
	let current = openId || null;
	let downloading = null; // { stop }
	checkFavouritesElsewhere(15 * 60000); // posts un-favourited on another device leave their collections

	function renderList() {
		current = null;
		w.setTitle('Collections');
		const list = getCollections();
		const where = CONFIG.collectionsSync ? 'on all your devices (as favourites)' : 'only on this device';
		w.setSub(list.length ? `${list.length} collection${list.length === 1 ? '' : 's'} · ${where}` : 'Your own folders for posts – ' + where);
		w.body.replaceChildren();
		if (!collSyncAsked()) w.body.appendChild(buildCollSyncCard(renderList));
		const grid = document.createElement('div');
		grid.className = 's34-coll-grid';
		list.forEach(c => {
			const card = document.createElement('button');
			card.type = 'button';
			card.className = 's34-coll-card';
			const cover = document.createElement('div');
			cover.className = 's34-coll-cover';
			c.posts.slice(0, 4).forEach(p => { if (p.thumb) { const i = new Image(); i.src = p.thumb; i.alt = ''; i.loading = 'lazy'; cover.appendChild(i); } });
			if (!cover.childElementCount) cover.innerHTML = FOLDER_SVG;
			cover.classList.toggle('s34-coll-cover-n' + Math.min(4, cover.querySelectorAll('img').length), true);
			const name = document.createElement('div');
			name.className = 's34-coll-name';
			name.textContent = c.name;
			const n = document.createElement('div');
			n.className = 's34-coll-n';
			n.textContent = c.posts.length + (c.posts.length === 1 ? ' post' : ' posts');
			card.append(cover, name, n);
			card.addEventListener('click', () => renderOne(c.id));
			grid.appendChild(card);
		});
		// New collection card
		const add = document.createElement('div');
		add.className = 's34-coll-card s34-coll-new';
		add.innerHTML = '<div class="s34-coll-plus">+</div><input type="text" placeholder="New collection…" maxlength="60"><button type="button">Create</button>';
		const input = add.querySelector('input');
		const create = () => {
			if (!input.value.trim()) { input.focus(); return; }
			createCollection(input.value);
			renderList();
		};
		add.querySelector('button').addEventListener('click', create);
		input.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') create(); if (e.key === 'Escape') w.close(); });
		grid.appendChild(add);
		w.body.appendChild(grid);
		if (!list.length) {
			const hint = document.createElement('div');
			hint.className = 's34-win-note';
			hint.textContent = 'Save posts with the Collection button in the popup or on a post page – or tick several with Batch download and use "Add to collection".';
			w.body.appendChild(hint);
		}
	}

	function renderOne(id) {
		const c = getCollections().find(x => x.id === id);
		if (!c) { renderList(); return; }
		current = id;
		w.setTitle(c.name);
		w.setSub(`${c.posts.length} post${c.posts.length === 1 ? '' : 's'} · collection`);
		w.body.replaceChildren();
		const bar = document.createElement('div');
		bar.className = 's34-win-tools';
		bar.innerHTML = `
                <button type="button" data-a="back">← All collections</button>
                <span class="s34-grow"></span>
                <button type="button" data-a="rename">✎ Rename</button>
                <button type="button" data-a="delete">Delete</button>
                <button type="button" data-a="dl" class="s34-win-primary">⬇ Download all</button>`;
		bar.addEventListener('click', async e => {
			const a = e.target.closest('[data-a]');
			if (!a) return;
			const act = a.dataset.a;
			if (act === 'back') { if (downloading) downloading.stop = true; renderList(); }
			else if (act === 'rename') {
				const name = prompt('New name for this collection:', c.name);
				if (name === null || !name.trim()) return;
				const all = getCollections();
				all.find(x => x.id === id).name = name.trim().slice(0, 60);
				saveCollections(all);
				renderOne(id);
			} else if (act === 'delete') {
				if (!confirm(`Delete the collection "${c.name}"? The posts themselves stay on rule34 – only this list is removed.`)) return;
				saveCollections(getCollections().filter(x => x.id !== id));
				renderList();
			} else if (act === 'dl') {
				if (downloading) { downloading.stop = true; return; }
				const posts = getCollections().find(x => x.id === id).posts.slice();
				if (!posts.length) return;
				downloading = { stop: false };
				const status = w.body.querySelector('.s34-win-status');
				a.textContent = '■ Stop';
				let ok = 0, failed = 0;
				const job = downloading;
				const panel = openDownloadPanel(posts.length, 'Collection "' + c.name + '"', () => { job.stop = true; });
				for (let i = 0; i < posts.length && !job.stop; i++) {
					await panel.waitWhilePaused();
					if (job.stop) break;
					status.hidden = false;
					status.textContent = `Downloading ${i + 1} / ${posts.length}…`;
					panel.status(`Post ${i + 1} of ${posts.length}…`);
					while (cloudflarePaused() && !job.stop) {
						status.textContent = 'Paused – solve the Cloudflare check to continue';
						panel.status(status.textContent);
						await pause(2000);
					}
					if (job.stop) break;
					const done = await downloadPostById(posts[i].id, posts[i].thumb);
					if (done) ok++; else failed++;
					panel.item(done);
					if (i < posts.length - 1 && !job.stop) await pause(CONFIG.batchDelay);
				}
				const stopped = job.stop;
				const sum = panel.finish(stopped);
				downloading = null;
				if (!w.overlay.isConnected) return;
				a.textContent = '⬇ Download all';
				status.textContent = sum;
			}
		});
		const status = document.createElement('div');
		status.className = 's34-win-status';
		status.hidden = true;
		const tiles = document.createElement('div');
		tiles.className = 's34-tiles';
		if (!c.posts.length) {
			const e = document.createElement('div');
			e.className = 's34-win-empty';
			e.textContent = 'Empty – save posts here with the Collection button.';
			tiles.appendChild(e);
		}
		// A post opens in the popup viewer on top, ← / → go through this
		// collection (Beta 3.6 - before, the post page in a new tab; Ctrl /
		// middle click still does that). The popup gets a small stand-in
		// thumbnail per post; picture or video is learned from the post page
		// the first time and kept with the post.
		const proxies = c.posts.map(p => {
			const s = document.createElement('span');
			s.className = 'thumb';
			s.innerHTML = '<a></a>';
			s.firstChild.href = postPageUrl(p.id);
			const im = new Image();
			im.alt = '';
			if (p.thumb) im.src = p.thumb;
			if (typeof p.video === 'boolean') { if (p.video) im.className = 'webm-thumb'; }
			else s.dataset.s34TypeUnknown = '1';
			s.firstChild.appendChild(im);
			s._s34OnType = isVideo => {
				const all = getCollections();
				const col = all.find(x => x.id === id);
				const item = col && col.posts.find(x => x.id === p.id);
				if (item && item.video !== isVideo) { item.video = isVideo; saveCollections(all); }
			};
			return s;
		});
		const list = { thumbs: () => proxies, state: () => 'done', more: () => {} };
		c.posts.forEach((p, n) => {
			const tile = document.createElement('div');
			tile.className = 's34-tile';
			const link = document.createElement('a');
			link.href = postPageUrl(p.id);
			link.target = '_blank';
			link.rel = 'noopener';
			link.title = 'Open the post (Ctrl + click: the post page in a new tab)';
			link.addEventListener('click', e => {
				if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
				e.preventDefault();
				w.overlay.classList.add('s34-under-popup'); // steps aside until the popup closes
				openPopup(proxies[n], list);
			});
			link.appendChild(thumbOrPlaceholder(p.thumb, p.id));
			const cap = document.createElement('div');
			cap.className = 's34-tile-cap';
			cap.innerHTML = '<div class="s34-tile-title"></div><div class="s34-tile-sub"></div>';
			cap.firstChild.textContent = '#' + p.id;
			cap.lastChild.textContent = 'added ' + timeAgo(p.time);
			const acts = document.createElement('div');
			acts.className = 's34-tile-acts';
			const rm = document.createElement('button');
			rm.type = 'button';
			rm.textContent = '×';
			rm.title = 'Remove from this collection';
			rm.addEventListener('click', () => {
				const all = getCollections();
				const col = all.find(x => x.id === id);
				col.posts = col.posts.filter(x => x.id !== p.id);
				saveCollections(all);
				renderOne(id);
			});
			acts.appendChild(rm);
			tile.append(link, cap, acts);
			tiles.appendChild(tile);
		});
		w.body.append(bar, status, tiles);
	}

	w.onClose = () => { if (downloading) downloading.stop = true; };
	if (current) renderOne(current); else renderList();
}

// ---- Sidebar: Collections · Stats ----
function updateHubCounts() {
	const hub = document.querySelector('.s34-hub');
	if (!hub) return;
	const n = getCollections().length;
	hub.querySelector('[data-hub="coll"] small').textContent = n ? n + (n === 1 ? ' folder' : ' folders') : 'none yet';
	updateDownloadsCount();
}

// Single post page: "📁 Collection" button under Download
function addPostCollectButton() {
	if (!isPostView || document.querySelector('.s34-post-collect')) return;
	const slot = getPostSidebarSlot();
	const id = params.get('id');
	if (!slot || !id) return;
	const btn = document.createElement('button');
	btn.type = 'button';
	btn.className = 's34-post-collect';
	btn.innerHTML = FOLDER_SVG + '<span>Save to collection</span>';
	btn.addEventListener('click', () => {
		const img = document.querySelector('#image');
		openCollectMenu(btn, [{ id, thumb: img ? img.src : '' }]);
	});
	const dl = slot.querySelector('.s34-dl-btn');
	if (dl) dl.after(btn); else slot.prepend(btn);
}

export { COLL_KEY, getCollections, saveCollections, createCollection, openCollectMenu, openCollectionsWindow, updateHubCounts, addPostCollectButton };
