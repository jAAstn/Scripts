// ─────────────────────────────────────────────────────────────────────────────
//  features/net/fetch.js
//  Fetches post pages and media, remembers which CDN host worked.
// ─────────────────────────────────────────────────────────────────────────────
import { apiPostMedia, hasApiKey } from '../api.js';
import { cloudflarePaused } from './cloudflare.js';
import { bumpPage, isUserKind, loadPage } from './loader.js';
import { learnTagTypes } from '../tag-bars.js';
import { thumbTags } from '../thumbs.js';

const mediaCache = new Map();

const postDocCache = new Map();

// fetch() that gives up after a while instead of hanging forever
// (the timer also covers reading the page body; aborting a finished
// request does nothing, so it is simply left to run out)
function fetchWithTimeout(url, ms = 12000) {
	const ctrl = new AbortController();
	setTimeout(() => ctrl.abort(), ms);
	return fetch(url, { credentials: 'include', signal: ctrl.signal });
}

// kind: who needs it (PAGE_KINDS) - decides its place in the line.
// opts.wanted: () => false drops it if it hasn't started yet.
function fetchPostDoc(postUrl, kind = 'popup', opts) {
	if (postDocCache.has(postUrl)) {
		bumpPage(postUrl, kind, opts && opts.wanted);
		return postDocCache.get(postUrl);
	}
	if (!isUserKind(kind) && cloudflarePaused()) return Promise.resolve(null);
	const p = loadPage(postUrl, kind, opts)
	.then(page => {
		if (!page.ok) throw new Error('HTTP ' + page.status);
		const doc = new DOMParser().parseFromString(page.html, 'text/html');
		learnTagTypes(doc);
		return doc;
	})
	.catch(err => {
		if (!err.cancelled && !err.paused) console.warn('[Steamy34] Could not read post', postUrl, err.message || err);
		postDocCache.delete(postUrl); // allow a retry later
		return null;
	});
	postDocCache.set(postUrl, p);
	return p;
}

// Read the post page once: video source, or the full-quality image
function getPostMedia(postUrl, kind = 'popup', opts) {
	if (mediaCache.has(postUrl)) bumpPage(postUrl, kind, opts && opts.wanted);
	if (!mediaCache.has(postUrl)) {
		// With an API key (20h): hover previews ask the API for the file
		// first - much less than the whole post page. (Not batch downloads:
		// they need the post page anyway, for the tags in the file name.)
		const viaApi = kind === 'hover' && hasApiKey()
		? apiPostMedia(postUrl).then(m => { if (m) { if (m.video) rememberMediaHost('video', m.video); if (m.image) rememberMediaHost('image', m.image); } return m; })
		: Promise.resolve(null);
		const p = viaApi.then(m => m || fetchPostDoc(postUrl, kind, opts)
							  .then(doc => {
			if (!doc) throw new Error('post page not available');
			const abs = u => u ? new URL(u, location.href).href : null;

			const source = doc.querySelector('#gelcomVideoPlayer source, video source, video[src]');
			let video = source && (source.getAttribute('src') || '');

			const orig = Array.from(doc.querySelectorAll('a'))
			.find(a => /original\s*image/i.test(a.textContent));
			const origHref = orig && orig.getAttribute('href');

			let image = null;
			if (origHref && /\.(mp4|webm)(\?|$)/i.test(origHref)) {
				if (!video) video = origHref;
			} else if (origHref) {
				image = origHref;
			} else {
				const main = doc.querySelector('#image');
				image = main && main.getAttribute('src');
			}
			const result = { video: abs(video), image: abs(image) };
			if (result.video) rememberMediaHost('video', result.video);
			if (result.image) rememberMediaHost('image', result.image);
			return result;
		})
							  .catch(err => {
			console.warn('[Steamy34] Could not read post', postUrl, err);
			mediaCache.delete(postUrl); // allow a retry later
			return null;
		})); // (the API's answer, or else the page's)
		mediaCache.set(postUrl, p);
	}
	return mediaCache.get(postUrl);
}

// ---- Media addresses built from the thumbnail ----
// Thumbnail: <host>/thumbnails/<dir>/thumbnail_<hash>.jpg
// Original:  <media host>/images/<dir>/<hash>.<ext>
// The media hosts that actually work are remembered.
const MEDIA_HOSTS_KEY = 'steamy34_mediahosts';

const DEFAULT_MEDIA_HOSTS = {
	video: ['https://aws-mp4.rule34.xxx', 'https://wimg.rule34.xxx', 'https://api-cdn-mp4.rule34.xxx'],
	image: ['https://wimg.rule34.xxx', 'https://api-cdn.rule34.xxx']
};

const mediaHosts = (() => {
	try { return GM_getValue(MEDIA_HOSTS_KEY, null) || {}; } catch (e) { return {}; }
})();

function hostsFor(kind) {
	return [...new Set([...(mediaHosts[kind] || []), ...DEFAULT_MEDIA_HOSTS[kind]])];
}

function rememberMediaHost(kind, url) {
	try {
		const origin = new URL(url).origin;
		const list = mediaHosts[kind] || [];
		if (list[0] === origin) return;
		mediaHosts[kind] = [origin, ...list.filter(h => h !== origin)].slice(0, 4);
		GM_setValue(MEDIA_HOSTS_KEY, mediaHosts);
	} catch (e) {}
}

function mediaCandidates(img, isVideo) {
	const src = img.getAttribute('src') || img.dataset.s34Src || '';
	const m = src.match(/\/thumbnails\/+([^/]+)\/+thumbnail_([^./?]+)\./i);
	if (!m) return [];
	const [, dir, hash] = m;
	const isGif = /\s(animated|gif|animated_gif)\s/.test(thumbTags(img));
	const exts = isVideo ? ['mp4', 'webm']
	: isGif   ? ['gif', 'jpeg', 'jpg', 'png']
	: ['jpeg', 'jpg', 'png', 'gif'];
	const out = [];
	hostsFor(isVideo ? 'video' : 'image').forEach(host =>
												  exts.forEach(ext => out.push(`${host}/images/${dir}/${hash}.${ext}`)));
	return out;
}

export { mediaCache, postDocCache, fetchWithTimeout, fetchPostDoc, getPostMedia, MEDIA_HOSTS_KEY, DEFAULT_MEDIA_HOSTS, mediaHosts, hostsFor, rememberMediaHost, mediaCandidates };
