// ─────────────────────────────────────────────────────────────────────────────
//  features/downloads/files.js
//  Builds file names from tags and saves the original file.
// ─────────────────────────────────────────────────────────────────────────────
import { S } from '../../state.js';
import { isPostView, params } from '../../config/page.js';
import { CONFIG, saveSettingsNow } from '../../config/settings.js';
import { folderAllowed, getFolderHandle, writeToFolder } from './folder.js';
import { isDownloaded, rememberDownload, styleDownloadButton } from './track.js';
import { popupThumbSrc } from '../popup/theater.js';
import { popupDownload } from '../popup/viewer.js';
import { getPostSidebarSlot } from '../sidebar.js';
import { makeKeyClickable, showToast } from '../../lib/dom.js';
import { keyLabel } from '../../lib/format.js';
import { getOriginalUrl, getTags } from '../../lib/site.js';

function clean(text) {
	return String(text)
		.replace(/\s+/g, '_')
		.replace(/[<>:"/\\|?*\x00-\x1F]/g, '')
		.replace(/_+/g, '_')
		.replace(/^[._]+|[. _]+$/g, '');
}

function formatGroup(tags, fallback) {
	if (!tags.length) return fallback;
	const shown = tags.slice(0, CONFIG.maxTagsPerGroup).map(clean).filter(Boolean);
	if (tags.length > CONFIG.maxTagsPerGroup) shown.push('etc');
	const joined = shown.join(CONFIG.tagJoiner);
	return CONFIG.wrapInBrackets ? `[${joined}]` : joined;
}

function getOriginalFilename(url) {
	try {
		const name = decodeURIComponent(new URL(url).pathname.split('/').pop());
		if (name && name.includes('.')) return clean(name);
	} catch (e) {}
	return 'original_file.jpg';
}

// "Size: 1920x1080" from a post page's info list -> "1920x1080" ('' if not there)
function readPostSize(doc) {
	const li = Array.from(doc.querySelectorAll('#stats li')).find(l => /^\s*Size\s*:/i.test(l.textContent));
	const text = li ? li.textContent : ((doc.querySelector('#stats') || {}).textContent || '');
	const m = text.match(/Size:?\s*(\d+)\s*[x×]\s*(\d+)/i);
	return m ? m[1] + 'x' + m[2] : '';
}

// File name: Character_Copyright_Artist_Resolution.ext
//   e.g. amelie_lacroix_overwatch_someartist_1920x1080.jpg
// tagsByType: optional { copyright: [], character: [], artist: [] }
// (the popup viewer passes the post's tags; otherwise the page's sidebar is read)
// size: "1920x1080" (left out if unknown)
// postId: the post number (bracket style adds it as " #1234567" if fileNamePostId is on)
function buildFilename(url, tagsByType, size, postId) {
	const tagsOf = type => tagsByType ? (tagsByType[type] || []) : getTags(type);
	if (CONFIG.fileNameStyle !== 'classic') return buildBracketFilename(url, tagsOf, postId);
	const sep = CONFIG.groupSeparator;
	const prefixParts = [
		formatGroup(tagsOf('character'), 'Unknown_Character'),
		formatGroup(tagsOf('copyright'), 'Unknown_Copyright'),
		formatGroup(tagsOf('artist'), 'Unknown_Artist')
	];
	const ext = ((getOriginalFilename(url).match(/\.[a-z0-9]{2,5}$/i) || ['.jpg'])[0]).toLowerCase();
	const res = clean(String(size || '').replace(/\s*[×x]\s*/i, 'x'));
	const tail = (res ? sep + res : '') + ext;

	let prefix = prefixParts.join(sep);
	const budget = CONFIG.maxFilenameLength - tail.length;
	if (prefix.length > budget) {
		prefix = prefix.slice(0, Math.max(0, budget)).replace(/[_+\[\]]+$/, '');
	}
	return (prefix || 'rule34') + tail;
}

// Bracket style (default): [character, character] [series] [artist].ext
//   e.g. [judy alvarez, panam palmer] [cyberpunk 2077] [someartist].jpg
// Spaces instead of _, no resolution. A missing group stays as [] so the
// order is always clear (only empty groups at the end are left out).
// Other tools may read these names - keep the format.
function bracketTag(t) {
	return String(t)
		.replace(/_/g, ' ')
		.replace(/[<>:"/\\|?*\x00-\x1F,]/g, ' ')   // not allowed in file names, comma = separator
		.replace(/\[/g, '(').replace(/\]/g, ')')
		.replace(/\s+/g, ' ')
		.trim()
		.replace(/[. ]+$/, '');
}

// Tidier names (Beta 1.7): rule34 lists costume and fan versions as extra characters
// ("nyl widowmaker", "lifeguard pharah" next to "widowmaker", "pharah") and companies
// as series ("blizzard entertainment"). Those are left out of the name.
const NAME_SKIP_SERIES = new Set([
	'blizzard entertainment', 'cd projekt red', 'riot games', 'nintendo', 'capcom', 'square enix', 'bioware',
	'ubisoft', 'naughty dog', 'sega', 'konami', 'bandai namco', 'koei tecmo', 'team ninja', 'respawn entertainment',
	'larian studios', 'activision', 'electronic arts', 'sony', 'playstation', 'xbox', 'microsoft', 'netflix',
	'disney', 'lucasfilm', 'shift up', 'sandfall interactive', 'quantic dream', 'square enix', 'warner bros', 'dc comics'
]);

// "Lara Croft (Survivor)" -> "lara croft", "Baldur's Gate 3" -> "baldurs gate 3"
function nameKey(t) {
	return String(t).toLowerCase().replace(/\([^)]*\)/g, ' ').replace(/['’`´]/g, '').replace(/&/g, ' and ')
		.replace(/[^a-z0-9]+/g, ' ').trim().replace(/^the (?=\S)/, '');
}

function tidyNameGroup(list, type) {
	let keys = list.map(nameKey);
	let out = list.filter((t, i) => keys[i] && keys.indexOf(keys[i]) === i);   // "lara croft (survivor)" after "lara croft"
	if (type === 'copyright') {
		const series = out.filter(t => !NAME_SKIP_SERIES.has(nameKey(t)));
		if (series.length) out = series;                                      // keep a company if it's all there is
	}
	keys = out.map(nameKey);
	if (type === 'character')   // "nyl widowmaker" when "widowmaker" is there
		out = out.filter((t, i) => !keys.some((o, j) => j !== i && keys[i].endsWith(' ' + o)));
	if (type === 'copyright')   // "call of duty warzone" when "call of duty" is there
		out = out.filter((t, i) => !keys.some((o, j) => j !== i && keys[i].startsWith(o + ' ')));
	return out;
}

function buildBracketFilename(url, tagsOf, postId) {
	const ext = ((getOriginalFilename(url).match(/\.[a-z0-9]{2,5}$/i) || ['.jpg'])[0]).toLowerCase();
	const idPart = CONFIG.fileNamePostId && /^\d+$/.test(String(postId || '')) ? ' #' + postId : '';
	const groups = ['character', 'copyright', 'artist'].map(type =>
															tidyNameGroup(Array.from(new Set(tagsOf(type).map(bracketTag).filter(Boolean))), type).slice(0, CONFIG.maxTagsPerGroup));
	const make = () => {
		let last = groups.length;
		while (last > 0 && !groups[last - 1].length) last--;
		return groups.slice(0, last).map(g => '[' + g.join(', ') + ']').join(' ');
	};
	let name = make();
	// Too long: drop tags from the end of the biggest group (never cut a name in half)
	while (name.length + idPart.length + ext.length > CONFIG.maxFilenameLength) {
		const big = groups.reduce((a, b) => (b.length > a.length ? b : a));
		if (big.length > 1) big.pop();
		else { name = name.slice(0, CONFIG.maxFilenameLength - idPart.length - ext.length); break; }
		name = make();
	}
	return (name || 'rule34') + idPart + ext;
}

function saveBlob(blob, filename) {
	const blobUrl = URL.createObjectURL(blob);
	const a = document.createElement('a');
	a.href = blobUrl;
	a.download = filename;
	a.style.display = 'none';
	document.body.appendChild(a);
	a.click();
	a.remove();
	setTimeout(() => URL.revokeObjectURL(blobUrl), 60000);
}

// Download buttons: "⬇ Download" or "✓ Downloaded"
// Download button: "⬇ Download [B]" with "Original · maximum resolution"
// underneath (or "✓ Downloaded" once you have it)
function downloadButtonHtml() {
	return '<span class="s34-dl-main">⬇ Download</span><kbd></kbd>' +
		'<span class="s34-dl-sub">Original file · maximum resolution</span>';
}

// Save a file under the given name. Resolves true/false.
// First the proven way: load the file, then save it under the tag name
// (works everywhere, incl. private windows and phones). Only if that
// fails, Tampermonkey's own downloader gets a try - it can't always
// keep our file name, so it's just the backup. Both give up after a
// while instead of hanging forever.
const DL_TIMEOUT_MS = 2 * 60000;

const DL_BIG_TIMEOUT_MS = 10 * 60000;

async function saveUrlAs(url, filename, referer) {
	const video = /\.(mp4|webm|mkv|mov)(\?|$)/i.test(url);
	const timeout = video ? DL_BIG_TIMEOUT_MS : DL_TIMEOUT_MS;
	const folder = await getFolderHandle().catch(() => null);
	if (folder) {
		// Ask now, while the key press still counts
		if (await folderAllowed(folder, true)) {
			const blob = await fetchBlob(url, referer, timeout);
			if (!blob) return false;
			try {
				const name = await writeToFolder(folder, filename, blob);
				console.log('[Steamy34] Saved into folder "' + folder.name + '":', name);
				return true;
			} catch (e) {
				console.error('[Steamy34] Writing into the folder failed:', e);
				showToast('Couldn\'t write into the folder "' + folder.name + '" (' + (e && e.message || e) + ') – saved to Downloads instead.');
				try { saveBlob(blob, filename); return true; } catch (e2) { return false; }
			}
		}
		if (!S.folderAskShown) {
			S.folderAskShown = true;
			showToast('Steamy34 may not write into "' + folder.name + '" yet – this one went to Downloads.', 'Allow folder', () => {
				folderAllowed(folder, true).then(ok => showToast(ok ? 'Folder allowed – the next downloads go into "' + folder.name + '".' : 'Not allowed – downloads keep going to Downloads.'));
			}, 15000);
		}
	}
	return saveViaBlob(url, filename, referer, timeout).then(ok => {
		if (ok || typeof GM_download !== 'function') return ok;
		console.log('[Steamy34] Trying Tampermonkey\'s downloader instead…');
		return saveViaDownloader(url, filename, referer);
	});
}

// Tampermonkey's downloader (the backup)
function saveViaDownloader(url, filename, referer) {
	return new Promise(resolve => {
		let done = false;
		let task = null;
		const finish = (ok, why) => {
			if (done) return;
			done = true;
			clearTimeout(timer);
			if (!ok) console.error('[Steamy34] Tampermonkey\'s downloader failed (' + why + '):', filename, url);
			resolve(ok);
		};
		const timer = setTimeout(() => {
			try { if (task && task.abort) task.abort(); } catch (e) {}
			finish(false, 'took too long');
		}, DL_BIG_TIMEOUT_MS);
		try {
			const opts = {
				url,
				name: filename,
				saveAs: false,
				onload: () => finish(true),
				onerror: e => {
					const err = e && e.error ? String(e.error) : '';
					const det = e && e.details ? (typeof e.details === 'string' ? e.details : JSON.stringify(e.details)) : '';
					finish(false, [err, det].filter(Boolean).join(': ') || 'error');
				},
				ontimeout: () => finish(false, 'timeout'),
				headers: { Referer: referer || location.href }
			};
			task = GM_download(opts);
		} catch (e) {
			finish(false, 'not available: ' + e.message);
		}
	});
}

// Load the whole file (resolves the Blob, or null)
function fetchBlob(url, referer, timeout) {
	return new Promise(resolve => {
		GM_xmlhttpRequest({
			method: 'GET',
			url,
			responseType: 'blob',
			headers: { Referer: referer || location.href },
			timeout: timeout || DL_TIMEOUT_MS,
			onload: res => {
				if (res.status < 200 || res.status >= 300 || !res.response) {
					console.error('[Steamy34] Download failed: HTTP ' + res.status, url);
					resolve(null);
					return;
				}
				resolve(res.response);
			},
			onerror: () => { console.error('[Steamy34] Download failed: no answer', url); resolve(null); },
			ontimeout: () => { console.error('[Steamy34] Download failed: took too long', url); resolve(null); }
		});
	});
}

// Load the whole file, then save it under our name (into Downloads)
function saveViaBlob(url, filename, referer, timeout) {
	return fetchBlob(url, referer, timeout).then(blob => {
		if (!blob) return false;
		try {
			saveBlob(blob, filename);
			return true;
		} catch (e) {
			console.error('[Steamy34] Saving the file failed:', e);
			return false;
		}
	});
}

// Without arguments: downloads the post shown on this page.
// With (url, tagsByType, postId): downloads that file (used by the popup viewer).
// "You already downloaded this" - asks before downloading a post again.
// Resolves true (download) or false (cancel).
function confirmRedownload() {
	return new Promise(resolve => {
		const overlay = document.createElement('div');
		overlay.className = 's34-overlay s34-confirm-overlay';
		overlay.innerHTML = `
                <div class="s34-confirm" role="dialog" aria-modal="true">
                    <div class="s34-confirm-icon">⬇</div>
                    <div class="s34-confirm-title">Already downloaded</div>
                    <div class="s34-confirm-text">You already downloaded this post. Are you sure you want to download it again?</div>
                    <label class="s34-confirm-check"><input type="checkbox"> Don't show this again</label>
                    <div class="s34-confirm-foot">
                        <button type="button" class="s34-btn" data-act="no">Cancel</button>
                        <button type="button" class="s34-btn s34-primary" data-act="yes">Download again</button>
                    </div>
                </div>`;
		const check = overlay.querySelector('input[type="checkbox"]');

		let done = false;
		function finish(ok) {
			if (done) return;
			done = true;
			document.removeEventListener('keydown', onKey, true);
			overlay.remove();
			if (check.checked) {
				saveSettingsNow({ confirmRedownload: false });
				showToast('Won\'t ask again – turn it back on in Settings → Download.');
			}
			resolve(ok);
		}
		function onKey(e) {
			if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); finish(false); }
			else if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); finish(true); }
			else if (e.code === CONFIG.downloadKey) { e.preventDefault(); e.stopPropagation(); } // no double trigger
		}
		overlay.addEventListener('click', e => {
			const act = e.target.closest('[data-act]');
			if (act) finish(act.dataset.act === 'yes');
			else if (e.target === overlay) finish(false);
		});
		document.addEventListener('keydown', onKey, true);
		document.body.appendChild(overlay);
		overlay.querySelector('[data-act="yes"]').focus();
	});
}

// size: the post's resolution ("1920x1080") when called from the popup
async function downloadOriginal(givenUrl, tagsByType, postId, confirmed, size) {
	if (typeof givenUrl !== 'string') givenUrl = null; // called as a click handler
	const url = givenUrl || getOriginalUrl();
	if (!url) {
		showToast('Couldn\'t find the original file on this page – try again once it has loaded.', null, null, 8000);
		return;
	}

	const id = givenUrl ? postId : params.get('id');
	if (!confirmed && CONFIG.confirmRedownload && CONFIG.trackDownloads && isDownloaded(id)) {
		if (document.querySelector('.s34-confirm-overlay')) return; // already asking
		if (!(await confirmRedownload())) return;
	}
	if (!givenUrl) size = readPostSize(document); // post page: from its own info list
	const filename = buildFilename(url, givenUrl ? tagsByType : undefined, size, id);
	// Tags of the download (for Stats)
	const historyInfo = {
		tags: givenUrl ? (tagsByType || {}) : {
			artist: getTags('artist'), character: getTags('character'), copyright: getTags('copyright')
		},
		thumb: givenUrl ? popupThumbSrc(S.popupState) : ((document.querySelector('#image') || {}).src || '')
	};
	showToast('Downloading ' + filename.slice(0, 80) + (filename.length > 80 ? '…' : ''));
	console.log('[Steamy34] Downloading:', url, '→', filename);

	// Same saving as batch downloads: time limit, big files via the downloader
	const ok = await saveUrlAs(url, filename, location.href);
	if (ok) {
		rememberDownload(id, historyInfo);
		console.log('[Steamy34] Download complete:', filename);
	} else {
		showToast('Download failed – the server didn\'t answer in time or refused it. Try again in a moment.',
				  'Retry', () => downloadOriginal(url, historyInfo.tags, id, true, size), 12000);
	}
}

// Clickable Download button on single post pages, showing the hotkey
function addDownloadButton() {
	if (!getOriginalUrl()) return;
	const btn = document.createElement('div');
	btn.className = 's34-dl-btn';
	btn.title = 'Download the original file with tags in the filename';
	btn.innerHTML = downloadButtonHtml();
	btn.querySelector('kbd').textContent = keyLabel(CONFIG.downloadKey);
	btn.addEventListener('click', downloadOriginal);
	makeKeyClickable(btn, 'Download the original file');

	const slot = getPostSidebarSlot();
	if (slot) {
		btn.classList.add('s34-inline');
		slot.prepend(btn);
	} else {
		document.body.appendChild(btn);
	}
	if (CONFIG.trackDownloads) styleDownloadButton(btn, isDownloaded(params.get('id')));
}


// Top-level code from the original script, kept in its original order.
export function installDownloadKey() {
// Download hotkey: on a post page, or while the popup viewer is open
document.addEventListener('keydown', function (event) {
	if (event.code !== CONFIG.downloadKey || event.ctrlKey || event.altKey ||
		event.metaKey || event.shiftKey || event.repeat) return;

	const t = event.target;
	if (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName)) return;
	if (document.querySelector('.s34-overlay:not(.s34-pv-overlay):not(.s34-under-popup)')) return; // settings etc. open

	if (S.popupState) {
		event.preventDefault();
		popupDownload();
	} else if (isPostView) {
		event.preventDefault();
		downloadOriginal();
	}
}, true);
}

export { clean, formatGroup, getOriginalFilename, readPostSize, buildFilename, bracketTag, NAME_SKIP_SERIES, nameKey, tidyNameGroup, buildBracketFilename, saveBlob, downloadButtonHtml, DL_TIMEOUT_MS, DL_BIG_TIMEOUT_MS, saveUrlAs, saveViaDownloader, fetchBlob, saveViaBlob, confirmRedownload, downloadOriginal, addDownloadButton };
