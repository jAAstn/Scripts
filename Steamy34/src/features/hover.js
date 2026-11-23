// ─────────────────────────────────────────────────────────────────────────────
//  features/hover.js
//  Hover previews (video/image) and the score/resolution pill.
// ─────────────────────────────────────────────────────────────────────────────
import { NO_HOVER } from '../config/page.js';
import { CONFIG } from '../config/settings.js';
import { allThumbs } from './favourites.js';
import { fetchPostDoc, getPostMedia, mediaCandidates, rememberMediaHost } from './net/fetch.js';
import { isVideoThumb, thumbTags } from './thumbs.js';

function setupHoverPreview(thumbs) {
	if (NO_HOVER) return; // touch screens: a tap opens the post instead
	(thumbs || document.querySelectorAll('.image-list span.thumb')).forEach(thumb => {
		if (thumb.dataset.s34Hover) return;
		const img = thumb.querySelector('img');
		const link = thumb.querySelector('a[href]');
		if (!img || !link) return;

		const isVideo = isVideoThumb(img);
		if (isVideo && !CONFIG.hoverPreview) return;
		if (!isVideo && !CONFIG.hoverHighRes) return;
		thumb.dataset.s34Hover = '1';

		let timer = null;
		let overlay = null;
		let hovering = false;
		let hoverId = 0;

		function stop() {
			hovering = false;
			clearTimeout(timer);
			thumb.classList.remove('s34-loading');
			if (overlay) {
				if (overlay.tagName === 'VIDEO') {
					overlay.pause();
					overlay.removeAttribute('src');
					overlay.load(); // abort the download
				} else {
					overlay.removeAttribute('src'); // cancel a half-loaded image
				}
				overlay.remove();
				overlay = null;
			}
		}

		thumb.addEventListener('mouseenter', () => {
			hovering = true;
			const myId = ++hoverId;
			timer = setTimeout(() => {
				if (!hovering || myId !== hoverId || overlay) return;
				if (thumb.classList.contains('s34-bl-marked')) return; // blacklisted: no preview
				thumb.classList.add('s34-loading');

				// 1st choice: build the file address straight from the
				// thumbnail (no post page needed, so Cloudflare checks on
				// the site don't matter). 2nd choice: read the post page.
				const candidates = mediaCandidates(img, isVideo);
				let next = 0;
				let triedPostPage = false;

				const el = overlay = isVideo ? document.createElement('video') : new Image();
				el.className = 's34-hover-video';
				if (isVideo) {
					el.muted = CONFIG.hoverMuted;
					el.loop = true;
					el.playsInline = true;
					el.preload = 'auto';
					el.autoplay = true;
				} else {
					el.decoding = 'async';
				}

				function play() {
					el.play().catch(err => {
						// Sound blocked -> fall back to muted
						if (overlay === el && err.name === 'NotAllowedError' && !el.muted) {
							el.muted = true;
							el.play().catch(() => {});
						}
					});
				}

				async function tryNext() {
					if (overlay !== el) return; // mouse already left
					if (next < candidates.length) {
						el.src = candidates[next++];
						if (isVideo) play();
						return;
					}
					if (triedPostPage) { thumb.classList.remove('s34-loading'); return; }
					triedPostPage = true;
					const media = await getPostMedia(link.href, 'hover', { wanted: () => overlay === el });
					const url = media && (isVideo ? media.video : media.image);
					if (overlay !== el) return;
					if (url) {
						el.src = url;
						if (isVideo) play();
					} else {
						thumb.classList.remove('s34-loading');
					}
				}

				const reveal = () => {
					if (overlay !== el || el.classList.contains('s34-playing')) return;
					thumb.classList.remove('s34-loading');
					el.classList.add('s34-playing');
					rememberMediaHost(isVideo ? 'video' : 'image', el.currentSrc || el.src);
				};
				if (!isVideo) el.addEventListener('load', reveal);
				else {
					// Videos (Beta 3.6): start a bit into the clip - many open
					// on a dark intro or fade-in - and only show the video once a
					// real frame is drawn (before, it showed on "playing", and a
					// not yet drawn frame looked like a black box)
					el.addEventListener('loadedmetadata', () => {
						const d = el.duration;
						if (isFinite(d) && d > 4) { try { el.currentTime = Math.min(d * 0.15, 8); } catch (e) {} }
					}, { once: true });
					el.addEventListener('playing', () => {
						if (typeof el.requestVideoFrameCallback === 'function') el.requestVideoFrameCallback(() => reveal());
						el.addEventListener('timeupdate', reveal, { once: true }); // (whichever comes first)
					});
				}
				el.addEventListener('error', tryNext); // wrong guess -> next one

				thumb.appendChild(el);
				tryNext();
			}, isVideo ? CONFIG.hoverVideoDelay : CONFIG.hoverDelay); // videos wait a bit longer (they're big)
		});

		thumb.addEventListener('mouseleave', stop);
	});
}

// ---- Score & resolution while hovering a thumbnail ----
function renderHoverInfo(pill, score, size) {
	pill.textContent = [score !== '' && score != null ? '★ ' + score : '', size].filter(Boolean).join('  ·  ') || '…';
}

function showHoverInfo(thumb) {
	let pill = thumb.querySelector('.s34-info');
	if (!pill) {
		pill = document.createElement('span');
		pill.className = 's34-info';
		thumb.appendChild(pill);
	}
	const img = thumb.querySelector('img');
	const m = img && thumbTags(img).match(/ score:(-?\d+) /);
	const score = thumb.dataset.s34Score || (m ? m[1] : '');
	renderHoverInfo(pill, score, thumb.dataset.s34Size || '');
	if (thumb.dataset.s34Size) return;

	// Resolution is only on the post page: load it if you keep hovering
	// (a full second since Beta 3.5, and in line behind what you asked
	// for - sweeping the mouse over the list loads nothing)
	setTimeout(() => {
		if (!thumb.matches(':hover') || thumb.dataset.s34Size) return;
		const a = thumb.querySelector('a[href]');
		if (!a) return;
		pill.classList.add('s34-info-loading');
		fetchPostDoc(a.href, 'hover', { wanted: () => thumb.matches(':hover') }).then(doc => {
			pill.classList.remove('s34-info-loading');
			if (!doc) return;
			const text = (doc.querySelector('#stats') || doc.body || doc.documentElement).textContent;
			const s = text.match(/Size:\s*(\d+)\s*[x×]\s*(\d+)/i);
			const sc = text.match(/Score:\s*(-?\d+)/i);
			if (s) thumb.dataset.s34Size = s[1] + '×' + s[2];
			if (sc) thumb.dataset.s34Score = sc[1];
			renderHoverInfo(pill, thumb.dataset.s34Score || score, thumb.dataset.s34Size || '');
		});
	}, 1000);
}

function setupHoverInfo(thumbs) {
	if (!CONFIG.hoverInfo || NO_HOVER) return;
	(thumbs || allThumbs()).forEach(thumb => {
		if (thumb.dataset.s34Info) return;
		thumb.dataset.s34Info = '1';
		let timer = null;
		thumb.addEventListener('mouseenter', () => {
			clearTimeout(timer);
			timer = setTimeout(() => showHoverInfo(thumb), 300);
		});
		thumb.addEventListener('mouseleave', () => clearTimeout(timer));
	});
}

export { setupHoverPreview, renderHoverInfo, showHoverInfo, setupHoverInfo };
