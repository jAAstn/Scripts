// ─────────────────────────────────────────────────────────────────────────────
//  features/downloads/track.js
//  Remembers downloaded and viewed posts, paints the marks.
// ─────────────────────────────────────────────────────────────────────────────
import { S } from '../../state.js';
import { isPostView, params } from '../../config/page.js';
import { CONFIG } from '../../config/settings.js';
import { rememberDlThumb } from './window.js';
import { styleDlThumbButton, styleSeenButton, thumbButtonsHidden } from '../favourites.js';
import { addDlHistory } from '../stats.js';
import { showToast } from '../../lib/dom.js';

// ---- Downloaded posts are remembered (post id -> time) ----
const DOWNLOADED_KEY = 'steamy34_downloaded';

const DOWNLOADED_LIMIT = 50000;

// If reading the stored list ever fails, nothing is saved over it
// (saving would replace your whole history with an almost empty list)
let downloadedUnreadable = false;

function loadDownloaded() {
	try {
		const v = GM_getValue(DOWNLOADED_KEY, {});
		downloadedUnreadable = false;
		S.downloaded = v && typeof v === 'object' ? v : {};
	} catch (e) { S.downloaded = {}; downloadedUnreadable = true; }
	return S.downloaded;
}

function isDownloaded(id) {
	if (!id) return false;
	return !!(S.downloaded || loadDownloaded())[id];
}

function postIdFrom(url) {
	try { return new URL(url, location.href).searchParams.get('id') || ''; } catch (e) { return ''; }
}

function thumbPostId(thumb) {
	const a = thumb.querySelector('a[href*="id="]');
	return (a && postIdFrom(a.getAttribute('href'))) || (thumb.id || '').replace(/^s/, '');
}

// info (optional): { thumb, tags: { artist, character, copyright } } for the history
function rememberDownload(id, info) {
	if (id) touchedNow.add(id);
	if (!id || !CONFIG.trackDownloads) return;
	addDlHistory(id, info);
	if (info && info.thumb) rememberDlThumb(id, info.thumb); // (the Downloads window shows it)
	loadDownloaded(); // fresh copy (another tab may have added some)
	S.downloaded[id] = Date.now();
	const ids = Object.keys(S.downloaded);
	if (ids.length > DOWNLOADED_LIMIT) {
		ids.sort((a, b) => S.downloaded[a] - S.downloaded[b])
			.slice(0, ids.length - DOWNLOADED_LIMIT)
			.forEach(k => delete S.downloaded[k]);
	}
	if (!downloadedUnreadable) GM_setValue(DOWNLOADED_KEY, S.downloaded);
	bumpMarksRev();
	showDownloadedState();
}

// Change counter for the downloaded / viewed lists (see the focus handler)
const MARKS_REV_KEY = 'steamy34_marks_rev';

function bumpMarksRev() {
	S.marksRevSeen = Date.now();
	GM_setValue(MARKS_REV_KEY, S.marksRevSeen);
}

function styleDownloadButton(btn, done) {
	if (!btn) return;
	btn.classList.toggle('s34-dl-done', done);
	const main = btn.querySelector('.s34-dl-main');
	const sub = btn.querySelector('.s34-dl-sub');
	if (main) main.textContent = done ? '✓ Downloaded' : '⬇ Download';
	if (sub) sub.textContent = done ? 'Click to download the original again' : 'Original file · maximum resolution';
	btn.title = done ? 'Already downloaded – click to download it again'
	: 'Download the original file in maximum resolution, with tags in the filename';
}

// ---- Viewed posts are remembered too (opened as page or popup) ----
const VIEWED_KEY = 'steamy34_viewed';

const VIEWED_LIMIT = 30000;

let viewedUnreadable = false;

function loadViewed() {
	try {
		const v = GM_getValue(VIEWED_KEY, {});
		viewedUnreadable = false;
		S.viewed = v && typeof v === 'object' ? v : {};
	} catch (e) { S.viewed = {}; viewedUnreadable = true; }
	return S.viewed;
}

function isViewed(id) {
	if (!id) return false;
	return !!(S.viewed || loadViewed())[id];
}

// Posts opened/downloaded since this page loaded: never hidden by the
// "Hide viewed / downloaded" switches (they'd vanish under your cursor)
const touchedNow = new Set();

// Viewed posts are noted in memory right away and saved a moment later
// in one go (saving the whole list on every click was slow)
const viewedPending = {};

let viewedSaveTimer = null;

// (Beta 3.8) "Mark all as downloaded" on the favourites page: only the
// mark, no file and no Stats entry. Resolves the ids that were new.
function markDownloadedOnly(ids) {
	if (!CONFIG.trackDownloads) return [];
	loadDownloaded();
	const fresh = ids.filter(id => id && !S.downloaded[id]);
	fresh.forEach(id => { S.downloaded[id] = Date.now(); touchedNow.add(id); });
	if (fresh.length && !downloadedUnreadable) { GM_setValue(DOWNLOADED_KEY, S.downloaded); bumpMarksRev(); }
	return fresh;
}

function unmarkDownloaded(ids) {
	loadDownloaded();
	ids.forEach(id => delete S.downloaded[id]);
	if (!downloadedUnreadable) { GM_setValue(DOWNLOADED_KEY, S.downloaded); bumpMarksRev(); }
}

// Downloaded posts count as viewed - unless you switch their eye off
// (Beta 3.8): those few are kept here
const UNSEEN_KEY = 'steamy34_unseen';

function getUnseen() { try { const v = GM_getValue(UNSEEN_KEY, {}); return v && typeof v === 'object' ? v : {}; } catch (e) { return {}; } }

function setUnseen(id, on) {
	const u = getUnseen();
	if (!!u[id] === on) return;
	if (on) u[id] = Date.now(); else delete u[id];
	GM_setValue(UNSEEN_KEY, u);
}

function isSeen(id, done) { return isViewed(id) || (done && !getUnseen()[id]); }

// The eye on thumbnails: viewed on / off (also for downloaded posts)
function setThumbViewed(id, on) {
	if (!id) return;
	if (on) { setUnseen(id, false); rememberView(id); saveViewed(); }
	else { forgetView(id); if (isDownloaded(id)) setUnseen(id, true); }
}

function rememberView(id) {
	if (id) touchedNow.add(id);
	if (!id || !CONFIG.trackViewed) return;
	if (getUnseen()[id]) setUnseen(id, false);
	if (!S.viewed) loadViewed();
	S.viewed[id] = viewedPending[id] = Date.now();
	clearTimeout(viewedSaveTimer);
	viewedSaveTimer = setTimeout(saveViewed, 1500);
}

function saveViewed() {
	viewedSaveTimer = null;
	if (!Object.keys(viewedPending).length) return;
	loadViewed(); // fresh copy: another tab may have added some
	Object.assign(S.viewed, viewedPending);
	Object.keys(viewedPending).forEach(k => delete viewedPending[k]);
	const ids = Object.keys(S.viewed);
	if (ids.length > VIEWED_LIMIT) {
		ids.sort((a, b) => S.viewed[a] - S.viewed[b])
			.slice(0, ids.length - VIEWED_LIMIT)
			.forEach(k => delete S.viewed[k]);
	}
	if (!viewedUnreadable) GM_setValue(VIEWED_KEY, S.viewed);
	bumpMarksRev();
}

// (Beta 3.7.4) The eye button on thumbnails: "not viewed after all"
function forgetView(id) {
	if (!id) return;
	delete viewedPending[id];
	loadViewed();
	Object.assign(S.viewed, viewedPending);
	delete S.viewed[id];
	if (!viewedUnreadable) GM_setValue(VIEWED_KEY, S.viewed);
	bumpMarksRev();
}

// Marks every place that shows a post: thumbnails, popup, post page.
// Thumbnails: green ✓ = downloaded, eye = viewed (and slightly faded).
// thumbs: only these (e.g. the one just opened); default: all on the page
function showDownloadedState(thumbs) {
	if (!CONFIG.trackDownloads && !CONFIG.trackViewed) return;
	(thumbs || document.querySelectorAll('.image-list span.thumb')).forEach(thumb => {
		if (!thumb) return;
		const id = thumb._s34Id || (thumb._s34Id = thumbPostId(thumb));
		const done = CONFIG.trackDownloads && isDownloaded(id);
		const seen = CONFIG.trackViewed && isSeen(id, done);
		thumb.classList.toggle('s34-was-downloaded', done);
		thumb.classList.toggle('s34-was-viewed', seen);
		thumb.classList.toggle('s34-touched-now', touchedNow.has(id));
		// (Beta 3.8) The ⬇ and 👁 buttons show the state themselves (green /
		// blue, and they stay while not hovering) - the corner mark is only
		// drawn for what has no button (switched off, or phones: no hover)
		const dlBtn = thumb.querySelector('.s34-tdl'), eyeBtn = thumb.querySelector('.s34-tseen');
		styleSeenButton(eyeBtn, seen);
		styleDlThumbButton(dlBtn, done);
		const fly = thumb.querySelector('.s34-tseen-fly');
		if (fly) {
			fly.querySelector('[data-m="viewed"]').classList.toggle('s34-on', seen);
			const fd = fly.querySelector('[data-m="dl"]');
			if (fd) fd.classList.toggle('s34-on', done);
		}
		const usable = b => !!b && !thumbButtonsHidden();
		let want = done ? 'dl' : seen ? 'seen' : '';
		if (want === 'dl' && usable(dlBtn)) want = '';
		if (want === 'seen' && usable(eyeBtn)) want = '';
		let mark = thumb.querySelector('.s34-dl-mark');
		if (!want || !CONFIG.thumbMarks) { if (mark) mark.remove(); return; }
		if (!mark) {
			mark = document.createElement('span');
			// Clicking the icon opens the post like the thumbnail does -
			// the "viewed" eye undoes "viewed" instead (Beta 3.7.4: people
			// clicked it to un-see a post, which opened it = viewed again)
			mark.addEventListener('click', e => {
				e.preventDefault();
				e.stopPropagation();
				if (mark.dataset.kind === 'seen') {
					const pid = thumbPostId(thumb);
					setThumbViewed(pid, false);
					showDownloadedState([thumb]);
					showToast('Marked as not viewed', 'Undo', () => { setThumbViewed(pid, true); showDownloadedState([thumb]); });
					return;
				}
				const a = thumb.querySelector('a[href]');
				if (a) a.click();
			});
			thumb.appendChild(mark);
		}
		if (mark.dataset.kind !== want) {
			mark.dataset.kind = want;
			mark.className = 's34-dl-mark' + (want === 'seen' ? ' s34-seen-mark' : '');
			// Download icon (arrow into a tray) / eye icon
			mark.innerHTML = want === 'dl'
				? '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12"/><path d="M7 10l5 5 5-5"/><path d="M4 17v3h16v-3"/></svg>'
			: '<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
			mark.dataset.label = want === 'dl' ? 'Downloaded' : 'Viewed – click to undo';
			mark.title = want === 'dl' ? 'Downloaded – click to open' : 'Viewed – click to mark as not viewed';
		}
	});
	if (!CONFIG.trackDownloads) return;
	if (isPostView) {
		styleDownloadButton(document.querySelector('.s34-dl-btn:not([data-act])'), isDownloaded(params.get('id')));
	}
	if (S.popupState) {
		styleDownloadButton(S.popupState.overlay.querySelector('.s34-dl-btn'), isDownloaded(postIdFrom(S.popupState.postUrl)));
	}
}


// Top-level code from the original script, kept in its original order.
export function installTrackedWrites() {
// initial value of the shared state S.marksRevSeen
S.marksRevSeen = (() => { try { return GM_getValue(MARKS_REV_KEY, 0); } catch (e) { return 0; } })();

// Don't lose the last few when the page is left
window.addEventListener('pagehide', () => { if (viewedSaveTimer) { clearTimeout(viewedSaveTimer); saveViewed(); } });
}

export { DOWNLOADED_KEY, DOWNLOADED_LIMIT, downloadedUnreadable, loadDownloaded, isDownloaded, postIdFrom, thumbPostId, rememberDownload, MARKS_REV_KEY, bumpMarksRev, styleDownloadButton, VIEWED_KEY, VIEWED_LIMIT, viewedUnreadable, loadViewed, isViewed, touchedNow, viewedPending, viewedSaveTimer, markDownloadedOnly, unmarkDownloaded, UNSEEN_KEY, getUnseen, setUnseen, isSeen, setThumbViewed, rememberView, saveViewed, forgetView, showDownloadedState };
