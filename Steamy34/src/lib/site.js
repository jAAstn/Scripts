// ─────────────────────────────────────────────────────────────────────────────
//  lib/site.js
//  Reads rule34 pages: tag rows, tag lists, original media URL, site cookies.
// ─────────────────────────────────────────────────────────────────────────────
import { unescapeHtml } from './dom.js';

// Real tag name for one sidebar <li>
function getTagFromRow(row) {
	let tag = '';

	// 1. Wiki link ("?") contains the real tag name
	const wikiLink = row.querySelector('a[href*="page=wiki"][href*="search="]');
	if (wikiLink) {
		try { tag = new URL(wikiLink.href).searchParams.get('search') || ''; } catch (e) {}
	}

	// 2. Post-search link
	if (!tag) {
		const tagLink = row.querySelector('a[href*="tags="]');
		if (tagLink) {
			try {
				tag = (new URL(tagLink.href).searchParams.get('tags') || '')
					.trim().split(/\s+/)[0];
			} catch (e) {}
		}
	}

	// 3. Visible text, excluding the ? + - controls
	if (!tag) {
		const link = Array.from(row.querySelectorAll('a')).find(a => {
			const t = a.textContent.trim();
			return t && !['?', '+', '-'].includes(t);
		});
		if (link) tag = link.textContent.trim().replace(/\s+/g, '_');
	}

	return unescapeHtml(tag.trim()); // (Beta 3.8: rule34 writes ' as &#039;)
}

function getTags(type) {
	const result = [];
	document.querySelectorAll(`#tag-sidebar li.tag-type-${type}`).forEach(row => {
		const tag = getTagFromRow(row);
		if (tag && !result.includes(tag)) result.push(tag);
	});
	return result;
}

// (Beta 3.7.3) Pictures this many times taller than wide are long strips
// (comics): they're fitted to the width and read from the top instead of
// being shrunk until the whole strip fits - far too small to read.
const LONG_STRIP_RATIO = 2.5;

const isLongStrip = (w, h) => !!w && h / w >= LONG_STRIP_RATIO;

function getOriginalUrl() {
	const link = Array.from(document.querySelectorAll('a'))
	.find(a => /original\s*image/i.test(a.textContent));
	if (link && link.href) return link.href;

	const video = document.querySelector('#gelcomVideoPlayer source, video source');
	if (video && video.src) return video.src;

	return null;
}

function tagsFromUrl(url) {
	try {
		const u = new URL(url, location.href);
		if (u.hostname.replace(/^www\./, '') !== location.hostname.replace(/^www\./, '')) return '';
		if (u.searchParams.get('page') !== 'post') return '';
		const t = (u.searchParams.get('tags') || '').trim();
		return t === 'all' ? '' : t;
	} catch (e) { return ''; }
}

// ---- rule34's own cookies, written the way the site writes them ----
function readSiteCookie(name) {
	const m = document.cookie.match(new RegExp('(?:^|;\\s*)' + name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '=([^;]*)'));
	if (!m) return null;
	try { return decodeURIComponent(m[1]); } catch (e) { return m[1]; }
}

function writeSiteCookie(name, value) {
	const until = new Date(Date.now() + 365 * 20 * 864e5).toUTCString(); // (the site's own: about 20 years)
	document.cookie = `${name}=${value}; expires=${until}; path=/`;
}

function removeSiteCookie(name) {
	document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
}

export { getTagFromRow, getTags, LONG_STRIP_RATIO, isLongStrip, getOriginalUrl, tagsFromUrl, readSiteCookie, writeSiteCookie, removeSiteCookie };
