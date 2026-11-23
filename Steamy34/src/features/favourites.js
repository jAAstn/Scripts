// ─────────────────────────────────────────────────────────────────────────────
//  features/favourites.js
//  Favourites: ♥ state, API calls and the favourites page.
// ─────────────────────────────────────────────────────────────────────────────
import { S } from '../state.js';
import { params } from '../config/page.js';
import { CONFIG } from '../config/settings.js';
import { namesText, restoreToCollections, showCollectionChips, unfavouritedHere } from './collections-sync.js';
import { downloadThumb } from './downloads/batch.js';
import { confirmRedownload } from './downloads/files.js';
import { folderAllowed, getFolderHandle } from './downloads/folder.js';
import { isDownloaded, isSeen, markDownloadedOnly, postIdFrom, setThumbViewed, showDownloadedState, thumbPostId, unmarkDownloaded } from './downloads/track.js';
import { updateDownloadsCount } from './downloads/window.js';
import { openCloudflarePanel } from './net/cloudflare.js';
import { loadPage } from './net/loader.js';
import { showToast } from '../lib/dom.js';

const pause = ms => new Promise(r => setTimeout(r, ms));

function allThumbs() {
	return Array.from(document.querySelectorAll('.image-list span.thumb'));
}

// ---- Favourites (the site's own favourites list; needs a login) ----
const FAVS_KEY = 'steamy34_favs';

const HEART_SVG = '<svg viewBox="0 0 24 24" width="14" height="14" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M12 20.5s-7.5-4.6-9.4-9.3C1.2 7.6 3.6 4 7.1 4c2.1 0 3.6 1.1 4.9 2.8C13.3 5.1 14.8 4 16.9 4c3.5 0 5.9 3.6 4.5 7.2-1.9 4.7-9.4 9.3-9.4 9.3z"/></svg>';

function getFavs() {
	try {
		const v = GM_getValue(FAVS_KEY, {});
		return v && typeof v === 'object' ? v : {};
	} catch (e) { return {}; }
}

function isFav(id) {
	return !!(id && getFavs()[id]);
}

function rememberFav(id) {
	const f = getFavs();
	f[id] = Date.now();
	GM_setValue(FAVS_KEY, f);
}

// opts: { quiet: no "Added" message, kind: page-queue kind (collections use 'batch') }
async function addFavourite(id, opts = {}) {
	if (!id) return false;
	try {
		let r;
		try { r = await loadPage('public/addfav.php?id=' + encodeURIComponent(id), opts.kind || 'action'); }
		catch (e) { if (e.cloudflare) { showToast('Favourite not saved – solve the quick check first.', 'Solve check', openCloudflarePanel, 10000); return false; } throw e; }
		const text = r.html.trim();
		if (!r.ok) throw new Error('HTTP ' + r.status);
		if (text === '2') {
			showToast('Log in to rule34.xxx to use favourites.');
			return false;
		}
		rememberFav(id);
		if (!opts.quiet) showToast(text === '1' ? 'Already in your favourites ♥' : 'Added to your favourites ♥');
		return true;
	} catch (e) {
		showToast('Could not add to favourites (' + (e.message || e) + ').');
		return false;
	}
}

function forgetFav(id) {
	const f = getFavs();
	delete f[id];
	GM_setValue(FAVS_KEY, f);
}

// Beta 3.7: ♥ again = remove it (the site's own "Remove", from its
// favourites page: a plain address that removes it and shows the list)
async function removeFavourite(id, opts = {}) {
	if (!id) return false;
	try {
		let r;
		try { r = await loadPage('index.php?page=favorites&s=delete&id=' + encodeURIComponent(id) + '&return_pid=0', opts.kind || 'action'); }
		catch (e) { if (e.cloudflare) { showToast('Favourite not removed – solve the quick check first.', 'Solve check', openCloudflarePanel, 10000); return false; } throw e; }
		if (!r.ok) throw new Error('HTTP ' + r.status);
		if (/[?&]s=login\b/.test(r.url || '') || /name=["']?pass(word)?["']?/i.test(r.html)) {
			showToast('Log in to rule34.xxx to use favourites.');
			return false;
		}
		forgetFav(id);
		return true;
	} catch (e) {
		showToast('Could not remove the favourite (' + (e.message || e) + ').');
		return false;
	}
}

// Every ♥ for this post on the page (thumbnails, the popup) shows the state
function showFavState(id, faved) {
	allThumbs().filter(t => String(thumbPostId(t)) === String(id)).forEach(t => {
		styleFavButton(t.querySelector('.s34-fav-btn'), faved, false);
		t.classList.toggle('s34-unfaved', !faved && t.classList.contains('s34-on-favpage'));
	});
	if (S.popupState && String(postIdFrom(S.popupState.postUrl)) === String(id)) {
		styleFavButton(S.popupState.overlay.querySelector('.s34-pv-fav'), faved, true);
	}
}

// One click on a ♥: favourite - or, when it already is one, remove it
// (with Undo, so a slip costs nothing)
async function toggleFavourite(id, btn) {
	if (!id || (btn && btn.classList.contains('s34-busy'))) return;
	const faved = isFav(id) || (btn && btn.classList.contains('s34-faved'));
	setBusy(btn, true);
	const ok = faved ? await removeFavourite(id) : await addFavourite(id);
	setBusy(btn, false);
	if (!ok) return;
	showFavState(id, !faved);
	if (faved) {
		const gone = unfavouritedHere(id); // collections on all devices: out of its collections too
		const names = Array.from(new Set(gone.map(g => g.name)));
		showCollectionChips();
		showToast(names.length ? `Removed from your favourites and from ${namesText(names)}` : 'Removed from your favourites', 'Undo', async () => {
			if (await addFavourite(id, { quiet: !!gone.length })) {
				showFavState(id, true);
				if (gone.length) { restoreToCollections(gone); showCollectionChips(); showToast('Back in your favourites and collections ♥'); }
			}
		});
	}
}

// Your own favourites page: every post there is a favourite (the site
// shows "Remove" only on your own list) - the ♥ is filled and removes it
// right there; the site's "Remove" links step aside (CSS in 06a, so
// there's no flash of them)
function setupFavouritesPage() {
	if (!CONFIG.favButtons || params.get('page') !== 'favorites') return;
	const removes = Array.from(document.querySelectorAll('.image-list a[onclick*="s=delete"]'));
	removes.forEach(a => {
		const m = (a.getAttribute('onclick') || '').match(/[?&;]id=(\d+)/);
		const cell = a.parentElement;
		const thumb = cell && cell.querySelector('span.thumb');
		if (!m || !thumb) return;
		if (!isFav(m[1])) rememberFav(m[1]);
		thumb.classList.add('s34-on-favpage');
		a.classList.add('s34-site-remove');
		const br = a.previousElementSibling;
		if (br && br.tagName === 'BR') br.classList.add('s34-site-remove');
		styleFavButton(thumb.querySelector('.s34-fav-btn'), true, false);
	});
}

// Loading circle on a button while the site answers (♥ favourite, ▲ vote)
function setBusy(btn, busy) {
	if (!btn) return;
	btn.classList.toggle('s34-busy', busy);
	btn.disabled = busy;
	let spin = btn.querySelector('.s34-spin');
	if (busy && !spin) {
		spin = document.createElement('span');
		spin.className = 's34-spin';
		btn.appendChild(spin);
	} else if (!busy && spin) {
		spin.remove();
	}
}

function styleFavButton(btn, faved, withText) {
	if (!btn) return;
	btn.classList.toggle('s34-faved', faved);
	btn.innerHTML = HEART_SVG + (withText ? `<span>${faved ? 'In favourites' : 'Favourite'}</span>` : '');
	btn.title = faved ? 'In your favourites – click to remove' : 'Add to your favourites';
}

// ---- (Beta 3.7.4) Download and viewed buttons next to the ♥ on thumbnails ----
const TB_DL_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/></svg>';

const TB_EYE_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';

// On = blue and always there; off = only while hovering
function styleSeenButton(btn, seen) {
	if (!btn || btn.dataset.seen === String(seen)) return;
	btn.dataset.seen = String(seen);
	btn.classList.toggle('s34-on', seen);
	if (!btn.firstChild) btn.innerHTML = TB_EYE_SVG;
	// (no tooltip: the strip next to it says it - a tooltip covered it)
	btn.setAttribute('aria-label', seen ? 'Viewed – click to mark as not viewed' : 'Mark as viewed');
}

// On = green and always there
function styleDlThumbButton(btn, done) {
	if (!btn || btn.dataset.done === String(done)) return;
	btn.dataset.done = String(done);
	btn.classList.toggle('s34-on', done);
	btn.title = done ? 'Downloaded – click to download it again' : 'Download';
	btn.setAttribute('aria-label', btn.title);
}

// The buttons need a mouse: phones (and very narrow windows) keep the corner marks
const THUMB_NO_HOVER = '(hover: none), (max-width: 760px), (pointer: coarse) and (max-width: 1000px)';

function thumbButtonsHidden() { try { return window.matchMedia(THUMB_NO_HOVER).matches; } catch (e) { return false; } }

async function thumbDownload(thumb, btn) {
	if (btn.classList.contains('s34-busy')) return;
	const id = thumbPostId(thumb);
	if (CONFIG.confirmRedownload && CONFIG.trackDownloads && isDownloaded(id) && !(await confirmRedownload())) return;
	// Ask for the download folder now, while the click still counts
	const folder = await getFolderHandle().catch(() => null);
	if (folder) await folderAllowed(folder, true);
	setBusy(btn, true);
	let ok = false;
	try { ok = await downloadThumb(thumb, 'popup'); } catch (e) { console.warn('[Steamy34] Thumbnail download failed:', e); }
	setBusy(btn, false);
	showDownloadedState([thumb]);
	showToast(ok ? 'Downloaded' : 'The download didn\'t work – try it in the popup.');
}

function addThumbButtons(thumbs) {
	const wantDl = CONFIG.thumbDlButton, wantSeen = CONFIG.thumbSeenButton && CONFIG.trackViewed;
	if (!wantDl && !wantSeen) return;
	const made = [];
	thumbs.forEach(thumb => {
		if (thumb.querySelector('.s34-tbtns')) return;
		const id = thumbPostId(thumb);
		if (!id) return;
		const box = document.createElement('span');
		box.className = 's34-tbtns';
		const dl = document.createElement('button');
		dl.type = 'button';
		dl.className = 's34-tbtn s34-tdl';
		dl.innerHTML = TB_DL_SVG;
		styleDlThumbButton(dl, !!(CONFIG.trackDownloads && isDownloaded(id)));
		dl.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); thumbDownload(thumb, dl); });
		if (wantDl) box.appendChild(dl);
		if (wantSeen) {
			// (Beta 3.8) The eye opens a small strip to its left while
			// hovering: "Viewed" and "Downloaded" - the second only marks
			// the post (nothing is downloaded). A click on the eye itself
			// switches "viewed" as before.
			const wrap = document.createElement('span');
			wrap.className = 's34-tseen-wrap';
			const fly = document.createElement('span');
			fly.className = 's34-tseen-fly';
			fly.innerHTML = `<button type="button" data-m="viewed">${TB_EYE_SVG}<span>Viewed</span></button>`
				+ (CONFIG.trackDownloads ? `<button type="button" data-m="dl" title="Only the mark – nothing is downloaded">${TB_DL_SVG}<span>Downloaded</span></button>` : '');
			fly.addEventListener('click', e => {
				const b = e.target.closest('[data-m]');
				e.preventDefault();
				e.stopPropagation();
				if (!b) return;
				if (b.dataset.m === 'viewed') {
					setThumbViewed(id, !b.classList.contains('s34-on'));
				} else if (b.classList.contains('s34-on')) {
					unmarkDownloaded([id]);
					showToast('No longer marked as downloaded.');
				} else {
					markDownloadedOnly([id]);
					showToast('Marked as downloaded – nothing was downloaded.');
				}
				showDownloadedState([thumb]);
				if (typeof updateDownloadsCount === 'function') updateDownloadsCount();
			});
			const seen = document.createElement('button');
			seen.type = 'button';
			seen.className = 's34-tbtn s34-tseen';
			styleSeenButton(seen, !!(CONFIG.trackViewed && isSeen(id, CONFIG.trackDownloads && isDownloaded(id))));
			seen.addEventListener('click', e => {
				e.preventDefault();
				e.stopPropagation();
				setThumbViewed(id, seen.dataset.seen !== 'true');
				showDownloadedState([thumb]);
			});
			wrap.append(fly, seen);
			box.prepend(wrap);
		}
		thumb.appendChild(box);
		made.push(thumb);
	});
	// the marks were drawn before the buttons existed - the buttons show it now
	if (made.length) showDownloadedState(made);
}

function addFavButtons(thumbs) {
	addThumbButtons(thumbs || allThumbs());
	// (your own favourites page keeps the ♥ - it's how posts are removed there)
	if (!CONFIG.favButtons || (!CONFIG.thumbHeart && params.get('page') !== 'favorites')) return;
	const favs = getFavs();
	(thumbs || allThumbs()).forEach(thumb => {
		if (thumb.querySelector('.s34-fav-btn')) return;
		const id = thumbPostId(thumb);
		if (!id) return;
		const btn = document.createElement('button');
		btn.type = 'button';
		btn.className = 's34-fav-btn';
		styleFavButton(btn, !!favs[id], false);
		btn.addEventListener('click', e => {
			e.preventDefault();
			e.stopPropagation();
			toggleFavourite(id, btn);
		});
		thumb.appendChild(btn);
	});
}

export { pause, allThumbs, FAVS_KEY, HEART_SVG, getFavs, isFav, rememberFav, addFavourite, forgetFav, removeFavourite, showFavState, toggleFavourite, setupFavouritesPage, setBusy, styleFavButton, TB_DL_SVG, TB_EYE_SVG, styleSeenButton, styleDlThumbButton, THUMB_NO_HOVER, thumbButtonsHidden, thumbDownload, addThumbButtons, addFavButtons };
