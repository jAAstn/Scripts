// ─────────────────────────────────────────────────────────────────────────────
//  features/media.js
//  Post pages: fit to viewport, autoplay, blocked-post cover, video options.
// ─────────────────────────────────────────────────────────────────────────────
import { isPostView } from '../config/page.js';
import { CONFIG } from '../config/settings.js';
import { blockedTagsOf } from './blacklist.js';
import { getPostSidebarSlot } from './sidebar.js';
import { onReady } from '../lib/dom.js';
import { getOriginalUrl, getTagFromRow, isLongStrip } from '../lib/site.js';

function setupMedia() {
	const img = document.querySelector('#image');
	const video = document.querySelector('#gelcomVideoPlayer, #content video');
	const media = video || img;
	if (!media) return;

	const notice = document.querySelector('#resized_notice');
	if (notice) notice.style.display = 'none';

	function getBox() {
		if (video) {
			return video.closest('.fluid_video_wrapper') ||
				document.getElementById('fluid_video_wrapper_gelcomVideoPlayer') ||
				video;
		}
		return img;
	}

	function getNaturalSize() {
		if (video) return { w: video.videoWidth, h: video.videoHeight };
		return { w: img.naturalWidth, h: img.naturalHeight };
	}

	// Left edge of the content column - the sidebar is only read, never changed
	function getLeftEdge() {
		const column = media.closest('.content') || getBox().parentElement;
		return column.getBoundingClientRect().left;
	}

	function setSize(el, w, h) {
		el.removeAttribute('width');
		el.removeAttribute('height');
		el.style.setProperty('width', w + 'px', 'important');
		el.style.setProperty('height', h + 'px', 'important');
		el.style.setProperty('max-width', 'none', 'important');
		el.style.setProperty('max-height', 'none', 'important');
		el.style.setProperty('object-fit', 'contain', 'important');
	}

	// (Beta 3.7.2) Pictures can also be shown at their real size - a click
	// on the picture switches. Videos are always fitted.
	let realSize = !!img && !video && !CONFIG.fitToScreen;

	function fit() {
		const { w, h } = getNaturalSize();
		if (!w || !h) return;
		if (realSize) {
			setSize(img, w, h);
			img.style.setProperty('cursor', 'zoom-out', 'important');
			return;
		}
		if (img && !video) img.style.setProperty('cursor', 'zoom-in', 'important');

		const availW = document.documentElement.clientWidth - getLeftEdge() - CONFIG.padding;
		const availH = window.innerHeight - CONFIG.padding * 2;

		let scale = Math.min(availW / w, availH / h);
		// long strips (comics): fit the width only, the page scrolls
		if (img && !video && isLongStrip(w, h)) scale = availW / w;
		if (!CONFIG.allowUpscale) scale = Math.min(scale, 1);

		const newW = Math.floor(w * scale);
		const newH = Math.floor(h * scale);

		const box = getBox();
		setSize(box, newW, newH);
		if (video && box !== video) setSize(video, newW, newH);
	}

	function scrollIntoPlace() {
		if (!CONFIG.scrollToMedia) return;
		const top = getBox().getBoundingClientRect().top + window.scrollY - CONFIG.padding;
		window.scrollTo({ top: Math.max(0, top) });
	}

	if (img && !video && CONFIG.useOriginalImage) {
		const original = getOriginalUrl();
		if (original && img.src !== original) img.src = original;
	}

	let scrolled = false;
	function fitAndScroll() {
		fit();
		if (!scrolled && getNaturalSize().w) {
			scrolled = true;
			scrollIntoPlace();
		}
	}

	if (img) img.addEventListener('load', fitAndScroll);
	if (img && !video) {
		img.addEventListener('click', () => {
			const { w, h } = getNaturalSize();
			if (!w || !h) return;
			const before = img.getBoundingClientRect();
			realSize = !realSize;
			fit();
			// keep the top of the picture where it was
			if (realSize && before.top < 0) window.scrollTo({ top: window.scrollY + img.getBoundingClientRect().top - before.top });
		});
	}
	if (video) {
		video.addEventListener('loadedmetadata', fitAndScroll);
		[300, 1000, 2500].forEach(t => setTimeout(fit, t));
	}
	window.addEventListener('resize', fit);
	fitAndScroll();

	// ---- Autoplay ----
	if (video && CONFIG.autoplay) {
		let userPaused = false;
		let started = false;

		video.addEventListener('pause', () => { if (started) userPaused = true; });
		video.addEventListener('playing', () => { started = true; userPaused = false; });

		function tryPlay() {
			if (started || userPaused || !video.paused) return;
			const p = video.play();
			if (p && p.catch) {
				p.catch(err => {
					if (err.name === 'NotAllowedError' && CONFIG.muteIfBlocked && !video.muted) {
						console.log('[Steamy34] Autoplay with sound blocked, playing muted.');
						autoMute(video);
						video.play().catch(e => console.warn('[Steamy34] Autoplay failed:', e));
					}
				});
			}
		}

		video.autoplay = true;
		video.preload = 'auto';
		video.addEventListener('loadedmetadata', tryPlay);
		video.addEventListener('canplay', tryPlay);
		[0, 500, 1500, 3000].forEach(t => setTimeout(tryPlay, t));
	}
}

function checkPostBlocked() {
	const root = document.documentElement;
	try {
		const tags = Array.from(document.querySelectorAll('#tag-sidebar li[class*="tag-type-"]')).map(getTagFromRow).filter(Boolean);
		const hit = blockedTagsOf(tags);
		if (!hit.length) return;
		root.classList.add('s34-post-blocked');
		const media = document.querySelector('#gelcomVideoPlayer, #content video');
		const holdVideo = () => { if (media && root.classList.contains('s34-post-blocked')) { media.pause(); media.muted = true; } };
		if (media) { media.autoplay = false; holdVideo(); media.addEventListener('play', holdVideo); }
		const spot = document.querySelector('.fluid_video_wrapper, #fluid_video_wrapper_gelcomVideoPlayer, #image, #gelcomVideoPlayer');
		const cover = makeBlockCover(hit, () => { root.classList.remove('s34-post-blocked'); cover.remove(); });
		cover.classList.add('s34-blcover-post');
		if (spot) spot.before(cover); else (document.querySelector('#content') || document.body).prepend(cover);
	} finally {
		root.classList.remove('s34-post-pending');
	}
}

function makeBlockCover(hit, onShow) {
	const cover = document.createElement('div');
	cover.className = 's34-blcover';
	cover.innerHTML = '<b>Hidden</b><span>This post has a tag you blacklisted:</span><span class="s34-blcover-tags"></span><button type="button">Show anyway</button>';
	cover.querySelector('.s34-blcover-tags').textContent = hit.map(t => t.replace(/_/g, ' ')).join(', ');
	cover.querySelector('button').addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); onShow(); });
	return cover;
}

// ---- Video options: remembered volume, loop, speed ----
const VIDEO_KEY = 'steamy34_video';

function getVideoPrefs() {
	let v = {};
	try { v = GM_getValue(VIDEO_KEY, {}) || {}; } catch (e) {}
	return Object.assign({ volume: 1, muted: false, loop: true, rate: 1 }, v);
}

function setVideoPrefs(changes) {
	GM_setValue(VIDEO_KEY, Object.assign(getVideoPrefs(), changes));
}

// Muting done by the script (sound blocked) must not be remembered
function autoMute(video) {
	video.dataset.s34AutoMuted = '1';
	video.muted = true;
	setTimeout(() => { delete video.dataset.s34AutoMuted; }, 300);
}

function applyVideoPrefs(video) {
	const p = getVideoPrefs();
	video.volume = Math.min(Math.max(p.volume, 0), 1);
	video.muted = !!p.muted;
	video.loop = !!p.loop;
	video.defaultPlaybackRate = p.rate;
	video.playbackRate = p.rate;
	if (video.dataset.s34Prefs) return;
	video.dataset.s34Prefs = '1';
	video.addEventListener('volumechange', () => {
		if (video.dataset.s34AutoMuted) return;
		setVideoPrefs({ volume: video.volume, muted: video.muted });
	});
	// Some players reset the speed when a new source loads
	video.addEventListener('loadedmetadata', () => {
		video.playbackRate = getVideoPrefs().rate;
	});
}

function makeVideoOptions(getVideo) {
	const box = document.createElement('div');
	box.className = 's34-vopts';
	box.innerHTML = `
            <button type="button" class="s34-vopt-loop"></button>
            <label class="s34-vopt-speed">Speed
                <select>${[0.25, 0.5, 0.75, 1, 1.25, 1.5, 2].map(r => `<option value="${r}">${r}×</option>`).join('')}</select>
            </label>`;
	const loopBtn = box.querySelector('.s34-vopt-loop');
	const sel = box.querySelector('select');
	const showLoop = () => {
		const on = getVideoPrefs().loop;
		loopBtn.innerHTML = '<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/></svg>' +
			(on ? ' Loop: on' : ' Loop: off');
		loopBtn.classList.toggle('s34-on', on);
	};
	loopBtn.addEventListener('click', () => {
		const on = !getVideoPrefs().loop;
		setVideoPrefs({ loop: on });
		const v = getVideo();
		if (v) v.loop = on;
		showLoop();
	});
	sel.value = String(getVideoPrefs().rate);
	sel.addEventListener('change', () => {
		const r = parseFloat(sel.value);
		setVideoPrefs({ rate: r });
		const v = getVideo();
		if (v) { v.defaultPlaybackRate = r; v.playbackRate = r; }
		sel.blur();
	});
	showLoop();
	return box;
}

function setupPostVideoOptions() {
	const video = document.querySelector('#gelcomVideoPlayer, #content video');
	if (!video || video.tagName !== 'VIDEO') return;
	applyVideoPrefs(video);
	const slot = getPostSidebarSlot();
	if (slot) slot.appendChild(makeVideoOptions(() => video));
}


// Top-level code from the original script, kept in its original order.
export function installMedia() {
// (Beta 3.8.1) Blocked stays blocked: a post page with a blacklisted tag
// is covered - the picture / video stays invisible from the start
// (s34-post-pending, set at document-start) until the tags are checked.
if (isPostView) {
	document.documentElement.classList.add('s34-post-pending');
	setTimeout(() => document.documentElement.classList.remove('s34-post-pending'), 5000); // (never stuck hidden)
}

if (isPostView) onReady(() => setTimeout(checkPostBlocked, 0));

if (isPostView) onReady(setupMedia);
}

export { setupMedia, checkPostBlocked, makeBlockCover, VIDEO_KEY, getVideoPrefs, setVideoPrefs, autoMute, applyVideoPrefs, makeVideoOptions, setupPostVideoOptions };
