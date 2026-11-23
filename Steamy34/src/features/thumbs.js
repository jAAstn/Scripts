// ─────────────────────────────────────────────────────────────────────────────
//  features/thumbs.js
//  Thumbnail decoration: ratios, badges, tooltips, blocklist hiding.
// ─────────────────────────────────────────────────────────────────────────────
import { unescapeHtml } from '../lib/dom.js';

// Give each thumbnail its aspect ratio (--r) for the justified layout
// thumbs (here and below): only these - e.g. a freshly loaded page;
// without it, every thumbnail on the page
const pageThumbs = () => document.querySelectorAll('.image-list span.thumb');

function setThumbRatios(thumbs) {
	(thumbs || pageThumbs()).forEach(thumb => {
		if (thumb.dataset.s34Ratio) return;
		const img = thumb.querySelector('img');
		if (!img) return;
		thumb.dataset.s34Ratio = '1';

		const apply = () => {
			const w = img.naturalWidth || parseInt(img.getAttribute('width'), 10);
			const h = img.naturalHeight || parseInt(img.getAttribute('height'), 10);
			if (w && h) {
				// Clamp extreme panoramas / tall strips so rows stay sane
				const r = Math.min(Math.max(w / h, 0.4), 3);
				thumb.style.setProperty('--r', r.toFixed(4));
			}
		};

		if (img.complete && img.naturalWidth) apply();
		else img.addEventListener('load', apply, { once: true });
	});
}

function thumbTags(img) {
	const text = img.dataset.s34Tags || img.title || img.alt || '';
	// (Beta 3.8) rule34 writes ' as &#039; - "five_nights_at_freddy&#039;s"
	// never matched the blacklisted "five_nights_at_freddy's"
	return ' ' + unescapeHtml(text.toLowerCase()).replace(/\s+/g, ' ') + ' ';
}

// Remove the tag tooltip on hover: move the title into a data attribute
// (so badge/video detection can still read it) and drop the title itself
function removeTagTooltips(thumbs) {
	(thumbs || document.querySelectorAll('.image-list span.thumb, .thumb')).forEach(thumb => {
		thumb.querySelectorAll('[title]').forEach(el => {
			if (!el.dataset.s34Tags) el.dataset.s34Tags = el.getAttribute('title');
			el.removeAttribute('title');
		});
	});
	const main = document.querySelector('#image[title]');
	if (main) main.removeAttribute('title');
}

function isVideoThumb(img) {
	// the site marks video thumbnails with "webm-thumb" – also catches videos without a video tag
	return img.classList.contains('webm-thumb') || /\s(video|webm|mp4|animated_video)\s/.test(thumbTags(img));
}

// VIDEO / GIF labels on thumbnails, based on the tags in the image title
function addThumbBadges(thumbs) {
	(thumbs || pageThumbs()).forEach(thumb => {
		if (thumb.querySelector('.s34-badge')) return;
		const img = thumb.querySelector('img');
		if (!img) return;

		const tags = thumbTags(img);
		let label = '';
		let cls = '';
		if (isVideoThumb(img)) { label = '▶ VID'; cls = 's34-video'; }
		else if (/\s(animated|gif|animated_gif)\s/.test(tags)) { label = 'GIF'; cls = 's34-gif'; }
		if (!label) return;

		const badge = document.createElement('span');
		badge.className = 's34-badge ' + cls;
		badge.textContent = label;
		thumb.appendChild(badge);
	});
}

// rule34's "Hidden" link (in its sidebar) shows the hidden posts - also the
// ones Steamy34 hid; a second click hides them again
let siteHiddenWatched = false;

function watchSiteHiddenLink() {
	if (siteHiddenWatched) return;
	siteHiddenWatched = true;
	document.addEventListener('click', e => {
		if (!e.target.closest || !e.target.closest('#blacklisted-sidebar a, a[onclick*="showHideBlacklistedPosts"]')) return;
		const reveal = !document.documentElement.classList.toggle('s34-bl-reveal') ? false : true;
		document.querySelectorAll(reveal ? '.image-list span.thumb.s34-bl-hidden' : '.image-list span.thumb.s34-bl-revealed').forEach(t => {
			t.classList.toggle('s34-bl-hidden', !reveal);
			t.classList.toggle('s34-bl-revealed', reveal);
		});
	}, true);
}

export { pageThumbs, setThumbRatios, thumbTags, removeTagTooltips, isVideoThumb, addThumbBadges, siteHiddenWatched, watchSiteHiddenLink };
