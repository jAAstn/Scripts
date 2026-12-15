// ==UserScript==
// @name         ForumSeen — Track Viewed & New Posts on SimpCity
// @namespace    local.forum-seen, jAstn
// @version      0.1.11
// @description  SimpCity clears its unread markers after three days. ForumSeen keeps your viewing history, flags new replies in watched threads, and lets you filter thread lists by viewing status or personal tags.
// @match        https://simpcity.cr/*
// @icon         https://i.imgur.com/dwQoMTK.png
// @run-at       document-idle
// @noframes
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_listValues
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// ==/UserScript==
/*
// @downloadURL https://update.greasyfork.org/scripts/607983/Forum%20Seen%20%E2%80%94%20%D1%81%D0%B2%D0%BE%D1%8F%20%D0%BF%D0%B0%D0%BC%D1%8F%D1%82%D1%8C%20%D0%BF%D1%80%D0%BE%D1%81%D0%BC%D0%BE%D1%82%D1%80%D0%B0.user.js 
// @updateURL https://update.greasyfork.org/scripts/607983/Forum%20Seen%20%E2%80%94%20%D1%81%D0%B2%D0%BE%D1%8F%20%D0%BF%D0%B0%D0%BC%D1%8F%D1%82%D1%8C%20%D0%BF%D1%80%D0%BE%D1%81%D0%BC%D0%BE%D1%82%D1%80%D0%B0.meta.js
*/
(() => {
	'use strict';
	const PREFIX = 'forum-seen:v1:';
	const BASELINE_KEY = `${PREFIX}baseline`;
	const THREAD_TAGS = `${PREFIX}tags:`;
	const THREAD_MARKS = `${PREFIX}thread-mark:`;
	const TAG_FILTER_KEY = 'forum-seen:tag-filter:v1';
	const STATUS_FILTER_KEY = 'forum-seen:status-filter:v1';
	const FILTER_SELECTION_KEY = 'forum-seen:filter-selection:v1';
	const WATCHED_FILTERS_ONLY_KEY = 'forum-seen:watched-filters-only:v1';
	const HIDE_NATIVE_NEW_KEY = 'forum-seen:hide-native-new:v1';
	const PREFIX_DISPLAY_KEY = 'forum-seen:prefix-display:v1';
	const OUTLINE_PREFIXES_KEY = 'forum-seen:outline-prefixes:v1';
	const HIDE_PREFIXES_KEY = 'forum-seen:hide-prefixes:v1';
	const WATCHED_DIRECTORY = /^\/watched\/threads\/?$/;
	const WATCHED_CACHE_AGE = 60 * 60 * 1000;
	const WATCHED_SCAN_INTERVAL_KEY = 'forum-seen:watched-scan-interval:v1';
	const WATCHED_BOOKMARK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M6 4h12v16l-6-4-6 4Z"/></svg>';
	const UNSEEN_EYE = '<svg viewBox="0 0 24 24" fill="none" stroke="#9298a1" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"/><circle cx="12" cy="12" r="2.6"/><path d="m3.5 3.5 17 17"/></svg>';
	const THREAD_PAGE = /^\/threads\/[^/]+(?:\/page-([1-9]\d*))?\/?$/;
	const POST_PATH = /^\/posts\/(\d+)\/?$/;
	const POST_HISTORY_KEY = /^forum-seen:v1:post:\d+:\d+$/;
	const THREAD_HISTORY_KEY = /^forum-seen:v1:(?:page|inventory|post|anchor|visit|tail|resume|thread-mark):(\d+)(?=:|$)/;
	const DEFAULT_PAGE_SIZE = 20;
	const MAX_THREAD_TAGS = 12;
	const MAX_TAG_LENGTH = 48;
	const STEP = 32;
	const DWELL = 800;
	const DWELL_KEY = 'forum-seen:dwell-seconds:v1';
	const BACKUP_KEY = 'forum-seen:backup:v1';
	const BACKUP_STATUS_KEY = 'forum-seen:backup-status:v1';
	const MAX_HISTORY_BYTES = 64 * 1024 * 1024;

	function assertHistorySize(file) {
		if (file.size > MAX_HISTORY_BYTES) throw new Error(`History files can be at most ${MAX_HISTORY_BYTES / (1024 * 1024)} MiB.`);
	}

	function historyBlob(data) {
		return new Blob([JSON.stringify(data)], { type: 'application/json' });
	}

	async function readHistoryFile(file) {
		assertHistorySize(file);
		return JSON.parse(await file.text());
	}

	function backupDue(settings, now) {
		return !!settings.enabled && (!settings.lastAt || now - settings.lastAt >= settings.every * (settings.unit === 'days' ? 86400000 : 3600000));
	}

	function backupFilesToRemove(names, owner, keep) {
		const prefix = `forum-seen-${owner}-`;
		return names.filter(name => name.startsWith(prefix)
							&& /^\d{4}-\d{2}-\d{2}T\d{2}-\d{2}-\d{2}-\d{3}Z-[a-f0-9-]{36}\.json$/.test(name.slice(prefix.length)))
			.sort().reverse().slice(keep);
	}

	async function storeBackup(directory, snapshot, settings, now) {
		const blob = historyBlob(snapshot);
		assertHistorySize(blob);
		const stamp = new Date(now).toISOString().replace(/[:.]/g, '-');
		const name = `forum-seen-${settings.owner}-${stamp}-${crypto.randomUUID()}.json`;
		const file = await directory.getFileHandle(name, { create: true });
		let writer;
		try {
			writer = await file.createWritable();
			await writer.write(blob);
			await writer.close();
		} catch (error) {
			try { await writer?.abort(); } catch { /* The writer may already be closed. */ }
			try { await directory.removeEntry(name); } catch { /* Preserve the original write error. */ }
			throw error;
		}
		// Rotate only after a complete new copy exists, and only this installation's own files.
		let cleanupError = '';
		try {
			const names = [];
			for await (const [entryName, entry] of directory.entries()) if (entry.kind === 'file') names.push(entryName);
			for (const old of backupFilesToRemove(names, settings.owner, settings.keep)) await directory.removeEntry(old);
		} catch (error) { cleanupError = error.message; }
		return { name, cleanupError };
	}

	function threadId(path) {
		return path.match(/^\/threads\/(?:[^/]*\.)?(\d+)(?:\/|$)/)?.[1] || null;
	}

	function resolvePostThreads(ids, keys, readRecord) {
		const pending = new Set(ids), resolved = new Map();
		const resolve = (post, id, url) => {
			if (pending.delete(post)) resolved.set(post, {id, url});
		};
		for (const key of keys) {
			if (!pending.size) break;
			const match = /^forum-seen:v1:inventory:(\d+):/.exec(key);
			const inventory = match && readRecord(key);
			if (Array.isArray(inventory?.ids)) for (const post of inventory.ids) resolve(post, match[1], inventory.url);
		}
		for (const key of keys) {
			if (!pending.size) break;
			const match = /^forum-seen:v1:post:(\d+):(\d+)$/.exec(key);
			if (match) resolve(match[2], match[1]);
		}
		return resolved;
	}

	function mergeRanges(ranges) {
		const result = [];
		for (const [start, end] of ranges.slice().sort((a, b) => a[0] - b[0])) {
			const last = result[result.length - 1];
			if (last && start <= last[1] + 1) last[1] = Math.max(last[1], end);
			else result.push([start, end]);
		}
		return result;
	}

	class Coverage {
		constructor(height, ranges = [], dwell = DWELL) {
			this.height = height;
			this.dwell = dwell;
			this.count = Math.ceil(height / STEP);
			this.seen = new Set();
			this.streak = new Map();
			this.include(ranges);
		}
		include(ranges) {
			for (const [a, b] of ranges) {
				for (let i = Math.max(0, a); i <= Math.min(this.count - 1, b); i++) this.seen.add(i);
			}
		}
		sample(lo, hi, elapsed, blocked = []) {
			if (!(elapsed > 0 && elapsed <= 500)) this.streak.clear();
			const next = new Map();
			let changed = false;
			for (let i = 0; i < this.count; i++) {
				const a = i * STEP, b = Math.min(this.height, a + STEP);
				if (a < lo - 2 || b > hi + 2 || blocked.some(([x, y]) => a < y && b > x)) continue;
				if (this.seen.has(i)) continue;
				const time = (this.streak.get(i) || 0) + (this.streak.has(i) ? Math.max(0, Math.min(500, elapsed)) : 0);
				if (time >= this.dwell) { this.seen.add(i); changed = true; }
				else next.set(i, time);
			}
			this.streak = next;
			return changed;
		}
		ranges() { return mergeRanges([...this.seen].map(i => [i, i])); }
		get complete() { return this.count > 0 && this.seen.size === this.count; }
		get percent() { return this.count ? Math.floor(100 * this.seen.size / this.count) : 0; }
	}

	function validRecord(r) {
		return r && typeof r === 'object' && ['seen', 'partial', 'unseen'].includes(r.state)
		&& Number.isFinite(r.at) && r.at > 0
		&& (r.wasEnd === undefined || r.state === 'seen' && r.wasEnd === true)
		&& (r.resetAt === undefined || (Number.isSafeInteger(r.resetAt) && r.resetAt > 0))
		&& (r.frozen === undefined || typeof r.frozen === 'boolean')
		&& (r.editAt === undefined || (Number.isFinite(r.editAt) && r.editAt >= 0))
		&& (r.editId === undefined || (typeof r.editId === 'string' && r.editId.length <= 100))
		&& (r.state !== 'partial' || (typeof r.shape === 'string' && r.shape.length < 200
									  && Array.isArray(r.ranges) && r.ranges.length <= 10000
									  && r.ranges.every(pair => Array.isArray(pair) && pair.length === 2
														&& pair.every(n => Number.isSafeInteger(n) && n >= 0 && n <= 100000)
														&& pair[0] <= pair[1])));
	}

	function hash(text) {
		let n = 2166136261;
		for (let i = 0; i < text.length; i++) n = Math.imul(n ^ text.charCodeAt(i), 16777619);
		return (n >>> 0).toString(36);
	}

	function isFrozen(record) {
		// Older explicit unread marks already disabled automatic tracking.
		return record?.frozen ?? (record?.state === 'unseen');
	}

	function editVersion(record) {
		if (record?.editAt !== undefined) return { editAt: record.editAt, editId: record.editId || '' };
		// Preserve the priority of manual actions made before synchronization was introduced.
		return record && (record.frozen !== undefined || isFrozen(record))
			? { editAt: record.at, editId: 'legacy' } : { editAt: 0, editId: '' };
	}

	function nextEdit(record, now) {
		return { editAt: Math.max(now, editVersion(record).editAt + 1), editId: crypto.randomUUID() };
	}

	function canonicalPost(record) {
		const result = { state: record.state, at: record.at, frozen: isFrozen(record), ...editVersion(record) };
		if (record.resetAt) result.resetAt = record.resetAt;
		if (record.wasEnd) result.wasEnd = true;
		if (record.state === 'partial') { result.shape = record.shape; result.ranges = mergeRanges(record.ranges); }
		return result;
	}

	function mergePost(local, remote) {
		if (!local) return canonicalPost(remote);
		const a = canonicalPost(local), b = canonicalPost(remote);
		if (a.resetAt !== b.resetAt) return (a.resetAt || 0) > (b.resetAt || 0) ? a : b;
		if (a.state === 'seen' && b.state === 'seen' && (a.wasEnd || b.wasEnd)) a.wasEnd = b.wasEnd = true;
		if (a.editAt !== b.editAt) return a.editAt > b.editAt ? a : b;
		if (a.editId !== b.editId) return a.editId > b.editId ? a : b;
		const newest = a.at !== b.at ? (a.at > b.at ? a : b) : (JSON.stringify(a) > JSON.stringify(b) ? a : b);
		if (a.frozen || b.frozen) return newest;
		const common = { state: 'seen', at: Math.max(a.at, b.at), frozen: false, editAt: a.editAt, editId: a.editId };
		if (a.resetAt) common.resetAt = a.resetAt;
		if (a.wasEnd || b.wasEnd) common.wasEnd = true;
		if (a.state === 'seen' || b.state === 'seen') return common;
		if (a.state === 'partial' && b.state === 'partial' && a.shape === b.shape) {
			const ranges = mergeRanges([...a.ranges, ...b.ranges]);
			const height = Number(a.shape.split(':')[1]);
			if (height > 0 && new Coverage(height, ranges).complete) return common;
			return { ...common, state: 'partial', shape: a.shape, ranges };
		}
		if (a.state === 'partial' && b.state === 'unseen') return a;
		if (b.state === 'partial' && a.state === 'unseen') return b;
		return newest;
	}

	function forumTotal(text) {
		const value = String(text || '').trim();
		if (!/^\d[\d,\s\u00a0]*$/.test(value)) return null;
		const replies = Number(value.replace(/[,\s\u00a0]/g, ''));
		return Number.isSafeInteger(replies) && replies >= 0 ? replies + 1 : null;
	}

	function indexThreadHistory(records, threadIds) {
		const byThread = new Map();
		for (const id of threadIds) {
			if (!byThread.has(id)) byThread.set(id, { [BASELINE_KEY]: records[BASELINE_KEY] });
		}
		if (!byThread.size) return byThread;

		for (const [key, value] of Object.entries(records)) {
			const match = THREAD_HISTORY_KEY.exec(key);
			if (!match) continue;
			const history = byThread.get(match[1]);
			if (history) history[key] = value;
		}
		return byThread;
	}

	function afterThreadReset(mark, record) {
		return (record?.resetAt || 0) === (mark?.resetAt || 0);
	}

	function coveredByThreadMark(mark, post, record) {
		return Boolean(mark?.end && Number(post) <= Number(mark.end.id) && editVersion(record).editAt <= mark.at);
	}

	function recoverViewedEnd(inventories, post, viewedAt) {
		let latest;
		for (const inventory of inventories) {
			const offset = inventory.ids.indexOf(post);
			if (offset < 0 || inventory.at < viewedAt || latest && inventory.at < latest.at) continue;
			const url = new URL(inventory.url);
			if (url.searchParams.has('order') || url.searchParams.has('page')) continue;
			latest = inventory;
		}
		if (!latest) return null;
		const next = latest.ids[latest.ids.indexOf(post) + 1];
		const position = latest.positions?.[post];
		const publishedAt = latest.dates?.[post], nextPublishedAt = latest.dates?.[next];
		if (!Number.isSafeInteger(position) || !(Number(next) > Number(post)) || latest.positions[next] !== position + 1 ||
			!(publishedAt > 0 && publishedAt <= viewedAt && nextPublishedAt > viewedAt && nextPublishedAt <= latest.at)) return null;
		return {id:post, at:latest.at, viewedAt};
	}

	function threadStatus(records, id, total, latestAt, useSavedEnd = false) {
		const known = new Map(), states = new Map(), dates = new Map(), positions = new Map();
		const inventories = [];
		const observedEnds = new Set();
		const mark = records[THREAD_MARKS + id];
		const cachedTail = records[`${PREFIX}tail:${id}`];
		if (cachedTail) observedEnds.add(cachedTail.id);
		const covered = post => coveredByThreadMark(mark, post, states.has(post) ? records[`${PREFIX}post:${id}:${post}`] : null);
		const seen = post => states.get(post) === 'seen' || covered(post);
		let lastVisit = Math.max(records[`${PREFIX}visit:${id}`]?.at || 0, mark?.resetAt || 0), oldestInventory = Infinity;
		let visitedEnd;
		for (const [key, value] of Object.entries(records)) {
			if (key.startsWith(`${PREFIX}page:${id}:`)) lastVisit = Math.max(lastVisit, value.at || 0);
			if (key.startsWith(`${PREFIX}inventory:${id}:`) && Array.isArray(value.ids)) {
				inventories.push(value);
				oldestInventory = Math.min(oldestInventory, value.at);
				if (value.end) observedEnds.add(value.end.id);
				if (value.end && (!visitedEnd || value.end.at > visitedEnd.at)) {
					visitedEnd = {...value.end, latestAt: value.dates?.[value.end.id] || 0};
				}
				for (const post of value.ids) if (!known.has(post)) known.set(post, `${value.url}#post-${post}`);
				for (const [post, at] of Object.entries(value.dates || {})) dates.set(post, at);
				for (const [post, position] of Object.entries(value.positions || {})) positions.set(post, position);
			}
			if (key.startsWith(`${PREFIX}post:${id}:`) && validRecord(value) && afterThreadReset(mark, value)) {
				const post = key.split(':').at(-1);
				states.set(post, value.state);
				if (value.wasEnd) observedEnds.add(post);
			}
		}
		const pending = new Map([...known].filter(([post]) => !seen(post)).sort((a, b) => {
			const page = url => Number(new URL(url).pathname.match(/\/page-(\d+)/)?.[1] || 1);
			return page(a[1]) - page(b[1]);
		}));
		for (const post of states.keys()) if (!seen(post) && !pending.has(post)) pending.set(post, `/posts/${post}/`);
		const individuallySeen = [...states].filter(([,state]) => state === 'seen').map(([post]) => post);
		const lastSeenId = [...individuallySeen, mark?.end?.id].filter(Boolean).sort((a,b) => Number(b) - Number(a))[0] || null;
		const markedAnchor = lastSeenId && mark?.end?.id === lastSeenId ? mark.end : null;
		const anchor = records[`${PREFIX}anchor:${id}:${lastSeenId}`];
		const oldGaps = new Map([...pending].filter(([post]) => !lastSeenId || Number(post) < Number(lastSeenId)));
		const knownTail = !!lastSeenId && ([...known.keys()].some(post => Number(post) > Number(lastSeenId)) || Number(anchor?.lastId) > Number(lastSeenId));
		const publishedAt = markedAnchor?.latestAt || anchor?.publishedAt || dates.get(lastSeenId);
		const baseline = postSaveBaseline(records[BASELINE_KEY]);
		const viewedAt = records[`${PREFIX}post:${id}:${lastSeenId}`]?.at;
		const reference = publishedAt || viewedAt || baseline;
		const confirmedEnd = mark?.end || [...observedEnds].some(seen);
		const recoveredEnd = !confirmedEnd && lastSeenId && viewedAt > 0 ? recoverViewedEnd(inventories, lastSeenId, viewedAt) : null;
		const newAfterId = confirmedEnd || recoveredEnd ? lastSeenId : null;
		const newSince = baseline && Math.max(baseline, mark?.resetAt || 0);
		const lastSeenPosition = markedAnchor?.total || anchor?.position || positions.get(lastSeenId);
		const matchesTotal = end => total === null || total === end.total;
		const hasLaterPost = id => [...known.keys(), ...states.keys()].some(post => Number(post) > Number(id));
		const markedEnd = mark?.end && !hasLaterPost(mark.end.id) ? {...mark.end, at:mark.at} : null;
		const ends = [cachedTail, visitedEnd, markedEnd];
		const savedEnd = ends.reduce((latest, end) => end && (!latest || end.at >= latest.at) ? end : latest, null);
		let tail = ends.find(end => end && end.latestAt === latestAt && (latestAt > 0 || end === cachedTail) && matchesTotal(end));
		if (!tail && useSavedEnd && !latestAt && savedEnd && matchesTotal(savedEnd) &&
			!hasLaterPost(savedEnd.id)) tail = savedEnd;
		if (total === null && tail) total = tail.total;
		const tailId = tail?.id || [...dates].filter(([post,at]) => at === latestAt && latestAt > 0 && (total === null || positions.get(post) === total)).map(([post]) => post).sort((a,b) => Number(b)-Number(a))[0] || null;
		if (total === null && tailId && positions.has(tailId)) total = positions.get(tailId);
		const lastViewed = !!tailId && seen(tailId);
		let seenCount = individuallySeen.length;
		if (mark?.end) {
			const markedRecords = [...states.keys()].filter(post => Number(post) <= Number(mark.end.id));
			seenCount = Math.max(0, mark.end.total - markedRecords.length) + [...states.keys()].filter(seen).length;
		}
		const hasProgress = seenCount > 0 || [...states.values()].includes('partial');
		const complete = Number.isSafeInteger(total) && total > 0 && seenCount >= total && lastViewed;
		const percent = complete ? 100 : Number.isSafeInteger(total) && total > 0 ? Math.min(99, Math.floor(seenCount * 100 / total)) : null;
		return {
			total, seenCount, hasProgress, tailId, lastViewed, complete, percent, marked: Boolean(mark?.end),
			observedAt: useSavedEnd && !latestAt && tail ? tail.at : 0,
			lastVisit, lastSeenId, lastSeenPosition, anchorMissing: !!lastSeenId && !markedAnchor && !anchor && !dates.has(lastSeenId) && !positions.has(lastSeenId), oldPending: oldGaps.size, oldURL: oldGaps.values().next().value,
			newAfterId, newSince, recoveredEnd,
			newSinceVisit: !lastViewed && (newAfterId
										   ? knownTail || (lastSeenPosition && Number.isSafeInteger(total) ? total > lastSeenPosition || publishedAt > 0 && latestAt > publishedAt : reference > 0 && latestAt > reference)
										   : newSince > 0 && (latestAt ? latestAt > newSince : [...dates].some(([post, at]) => at > newSince && !seen(post)))),
			pending: pending.size, firstURL: pending.values().next().value,
			incomplete: !Number.isSafeInteger(total) || known.size !== total || oldestInventory === Infinity || !latestAt || oldestInventory < latestAt
		};
	}

	function estimateThreadProgress(history, id, state, currentPageCount) {
		let knownPageCount = 0, pageCountAt = 0, size = DEFAULT_PAGE_SIZE, sizeAt = 0, newestKnownPosition = 0;
		let savedEnd = history[`${PREFIX}tail:${id}`];
		for (const [key, record] of Object.entries(history)) {
			if (!key.startsWith(`${PREFIX}inventory:${id}:`) || !Array.isArray(record.ids)) continue;
			let url;
			try { url = new URL(record.url); } catch { continue; }
			const match = url.pathname.match(THREAD_PAGE);
			if (!match || url.searchParams.has('order')) continue;
			if (record.end?.total && (!savedEnd || record.end.at >= savedEnd.at)) savedEnd = record.end;
			const page = Number(match[1] || 1);
			if (record.pageCount && record.at >= pageCountAt) { knownPageCount = record.pageCount; pageCountAt = record.at; }
			for (const position of Object.values(record.positions || {})) newestKnownPosition = Math.max(newestKnownPosition, position);
			const firstPosition = record.positions?.[record.ids[0]];
			const inferred = page > 1 ? (firstPosition - 1) / (page - 1) : record.pageCount > 1 ? record.ids.length : NaN;
			if (Number.isSafeInteger(inferred) && inferred > 0 && inferred >= record.ids.length && record.at >= sizeAt) {
				size = inferred; sizeAt = record.at;
			}
		}
		const pages = currentPageCount || knownPageCount;
		const low = Math.max((pages - 1) * size + 1, newestKnownPosition);
		const high = pages * size;
		// An estimate never supplies a total to the completion or NEW rules.
		const percent = total => Math.min(99, Math.round(state.seenCount * 100 / total));
		const savedEstimate = savedEnd && {percent:percent(savedEnd.total), hint:`Based on the saved post count: ${savedEnd.total}.`, observedAt:savedEnd.at};
		if (pages && Number.isSafeInteger(high) && low <= high) {
			if (savedEnd?.total >= low && savedEnd.total <= high) {
				return savedEstimate;
			}
			return {percent:percent((low + high) / 2), hint:`Estimated from the last known page (${pages}). There are ${low} to ${high} posts, with ${size} per full page.`};
		}
		if (savedEnd?.total >= Math.max(1, newestKnownPosition)) {
			return savedEstimate;
		}
		return null;
	}

	function threadBaseURL(value, origin) {
		const url = new URL(value, origin);
		if (!threadId(url.pathname)) throw new Error('Invalid thread link');
		url.pathname = url.pathname.match(/^\/threads\/[^/]+/)[0] + '/'; url.search = ''; url.hash = '';
		return url;
	}

	function newStartPage(value, records, id, postId, fallback) {
		const base = threadBaseURL(value);
		let best = null, bestAt = -Infinity;
		function consider(href, at) {
			try {
				const url = new URL(href, base);
				if (url.origin !== base.origin || threadId(url.pathname) !== id || url.searchParams.has('order')) return;
				const route = url.pathname.split('/').slice(3).join('/').replace(/\/$/, '');
				if (route && !/^page-\d+$/.test(route)) return;
				if (at > bestAt) {
					best = new URL(route, base);
					bestAt = at;
				}
			} catch { /* Ignore invalid saved URLs. */ }
		}
		const resume = records[`${PREFIX}resume:${id}`];
		if (resume?.id === postId) consider(resume.url, resume.at);
		const mark = records[THREAD_MARKS + id];
		if (mark?.end?.id === postId) consider(mark.end.url, mark.at);
		for (const [key, entry] of Object.entries(records)) {
			if (key.startsWith(`${PREFIX}inventory:${id}:`) && entry.ids?.includes(postId)) consider(entry.url, entry.at);
		}
		const destination = best || new URL(fallback || base);
		destination.searchParams.set('fs-after-post', postId);
		return destination;
	}

	function postSaveBaseline(record) {
		return record?.source === 'post-save' && Number.isFinite(record.at) && record.at > 0 ? record.at : 0;
	}

	function firstPostSaveAt(records) {
		let earliest = postSaveBaseline(records[BASELINE_KEY]) || Infinity;
		for (const [key, value] of Object.entries(records)) {
			if (POST_HISTORY_KEY.test(key) && Number.isFinite(value?.at) && value.at > 0) earliest = Math.min(earliest, value.at);
		}
		return Number.isFinite(earliest) ? earliest : 0;
	}

	async function findNextAfterSeen(loadPage, totalPages, afterId, startPage = 1) {
		const after = Number(afterId);
		if (!/^\d+$/.test(afterId) || !Number.isSafeInteger(after) || after <= 0 || !Number.isSafeInteger(totalPages) || totalPages < 1 || totalPages > 100000) throw new Error('Invalid post lookup parameters');
		const pages = new Map();
		async function read(page) {
			if (!pages.has(page)) {
				const posts = await loadPage(page);
				if (!posts.length || posts.some((post, i) => !/^\d+$/.test(post.id) || i > 0 && Number(posts[i - 1].id) >= Number(post.id))) throw new Error('Could not read posts in chronological order');
				pages.set(page, posts);
			}
			return pages.get(page);
		}
		const firstAfter = (posts, page) => {
			const post = posts.find(({id}) => Number(id) > after);
			return post ? {page, id:post.id} : null;
		};
		let lo = 1, hi = totalPages;
		const current = await read(startPage);
		if (Number(current.at(-1).id) <= after) {
			lo = startPage + 1;
			if (lo > hi) return null;
			const next = firstAfter(await read(lo), lo);
			if (next) return next;
			lo++;
		} else {
			if (startPage === 1 || Number(current[0].id) <= after) return firstAfter(current, startPage);
			hi = startPage - 1;
			const previous = await read(hi);
			if (Number(previous.at(-1).id) <= after) return firstAfter(current, startPage);
			if (hi === 1 || Number(previous[0].id) <= after) return firstAfter(previous, hi);
		}
		if (lo > hi || !firstAfter(await read(hi), hi)) return null;
		while (lo < hi) {
			const mid = Math.floor((lo + hi) / 2);
			if (firstAfter(await read(mid), mid)) hi = mid;
			else lo = mid + 1;
		}
		return firstAfter(await read(lo), lo);
	}

	function tagNames(text) {
		const names = new Map();
		for (const part of text.split(',')) {
			const name = part.trim().replace(/\s+/g, ' ');
			const key = name.toLowerCase();
			if (name && !names.has(key)) names.set(key, name);
		}
		return names;
	}

	function validHistoryEntry(key, value, origin) {
		const threadMark = key.match(/^forum-seen:v1:thread-mark:(\d+)$/);
		if (threadMark) {
			if (!Number.isFinite(value?.at) || value.at <= 0) return false;
			if (value.resetAt !== undefined && (!Number.isSafeInteger(value.resetAt) || value.resetAt <= 0 || value.resetAt > value.at)) return false;
			if (value.end === null) return true;
			const end = value.end;
			if (typeof end?.id !== 'string' || !/^\d+$/.test(end.id) || !Number.isFinite(end.latestAt) || end.latestAt <= 0 ||
				!Number.isSafeInteger(end.total) || end.total < 1) return false;
			try {
				const url = new URL(end.url);
				return url.origin === origin && threadId(url.pathname) === threadMark[1] && THREAD_PAGE.test(url.pathname) && !url.search;
			} catch { return false; }
		}
		if (key.startsWith(THREAD_TAGS)) {
			return /^\d+$/.test(key.slice(THREAD_TAGS.length)) && Number.isFinite(value?.at) && value.at > 0
			&& Array.isArray(value.names) && value.names.length <= MAX_THREAD_TAGS
			&& value.names.every(name => typeof name === 'string' && name.trim().replace(/\s+/g, ' ') === name && name.length > 0 && name.length <= MAX_TAG_LENGTH && !name.includes(','))
			&& tagNames(value.names.join(',')).size === value.names.length;
		}
		if (/^forum-seen:v1:tail:\d+$/.test(key)) return Number.isFinite(value?.at) && value.at > 0 && /^\d+$/.test(value.id) && Number.isFinite(value.latestAt) && value.latestAt > 0 && Number.isSafeInteger(value.total) && value.total > 0 &&
			(value.checkedAfter === undefined || /^\d+$/.test(value.checkedAfter));
		if (key === BASELINE_KEY) return Number.isFinite(value?.at) && value.at > 0;
		if (/^forum-seen:v1:anchor:\d+:\d+$/.test(key)) return Number.isFinite(value?.at) && (Number.isFinite(value.publishedAt) && value.publishedAt > 0 && Number.isSafeInteger(value.position) && value.position > 0 || /^\d+$/.test(value.lastId));
		if (/^forum-seen:v1:visit:\d+$/.test(key)) return Number.isFinite(value?.at) && value.at > 0;
		const inventory = key.match(/^forum-seen:v1:inventory:(\d+):.+$/);
		if (inventory) {
			if (!Number.isFinite(value?.at) || !Array.isArray(value.ids) || value.ids.length > 1000 || !value.ids.every(id => /^\d+$/.test(id))) return false;
			if (value.dates !== undefined && (!value.dates || typeof value.dates !== 'object' || Array.isArray(value.dates) || Object.entries(value.dates).some(([id,at]) => !value.ids.includes(id) || !Number.isFinite(at) || at <= 0))) return false;
			if (value.positions !== undefined && (!value.positions || typeof value.positions !== 'object' || Array.isArray(value.positions) || Object.entries(value.positions).some(([id,n]) => !value.ids.includes(id) || !Number.isSafeInteger(n) || n < 1))) return false;
			if (value.end !== undefined && (!/^\d+$/.test(value.end?.id) || !Number.isFinite(value.end.at) || value.end.at <= 0 ||
											(value.end.total !== null && (!Number.isSafeInteger(value.end.total) || value.end.total < 1)))) return false;
			if (value.pageCount !== undefined && (!Number.isSafeInteger(value.pageCount) || value.pageCount < 1)) return false;
			try { const url = new URL(value.url); return url.origin === origin && threadId(url.pathname) === inventory[1]; }
			catch { return false; }
		}
		if (POST_HISTORY_KEY.test(key)) return validRecord(value);
		if (/^forum-seen:v1:page:\d+:\/threads\//.test(key)) return Number.isFinite(value?.at);
		if (!/^forum-seen:v1:resume:\d+$/.test(key) || !/^\d+$/.test(value?.id) || !Number.isFinite(value?.at)) return false;
		try { const url = new URL(value.url); return url.origin === origin && !!threadId(url.pathname); }
		catch { return false; }
	}

	function validateSnapshot(data, origin) {
		if (data?.format !== 'forum-seen' || data.version !== 1 || !data.records || typeof data.records !== 'object' || Array.isArray(data.records)) {
			throw new Error('Unrecognized history format');
		}
		for (const [key, value] of Object.entries(data.records)) {
			if (!validHistoryEntry(key, value, origin)) throw new Error('Invalid history entry');
		}
	}

	async function exchangeHistory(directory, owner, snapshot, merge, origin) {
		const ownName = `forum-seen-sync-${owner}.json`;
		const payload = data => JSON.stringify([data.records, data.filters ?? null]);
		let ownPayload = null;
		let ownOversized = false;
		const errors = [];
		for await (const [name, handle] of directory.entries()) {
			if (handle.kind !== 'file' || !/^forum-seen-sync-[a-f0-9-]{36}\.json$/.test(name)) continue;
			try {
				const file = await handle.getFile();
				if (name === ownName && file.size > MAX_HISTORY_BYTES) ownOversized = true;
				const data = await readHistoryFile(file);
				validateSnapshot(data, origin);
				if (name === ownName) ownPayload = payload(data);
				merge(data);
			} catch (error) { errors.push(`${name}: ${error.message}`); }
		}
		if (ownOversized) return { published: false, errors };
		const data = snapshot();
		let published = false;
		if (payload(data) !== ownPayload) {
			const blob = historyBlob(data);
			assertHistorySize(blob);
			const handle = await directory.getFileHandle(ownName, { create: true });
			const writer = await handle.createWritable();
			try { await writer.write(blob); await writer.close(); published = true; }
			catch (error) { try { await writer.abort(); } catch { /* A closed stream cannot be aborted. */ } throw error; }
		}
		return { published, errors };
	}

	if (typeof module !== 'undefined' && module.exports) {
		module.exports = { Coverage, mergeRanges, threadId, validRecord, isFrozen, backupDue, backupFilesToRemove, storeBackup, mergePost, editVersion, nextEdit, validateSnapshot, readHistoryFile, exchangeHistory, indexThreadHistory, threadStatus, estimateThreadProgress, firstPostSaveAt, threadBaseURL, newStartPage, findNextAfterSeen, forumTotal };
		return;
	}

	const thread = threadId(location.pathname);
	const watchedList = WATCHED_DIRECTORY.test(location.pathname);
	const searchList = /^\/(?:search|tags)(?:\/|$)/.test(location.pathname);
	const listTitle = searchList ? '.structItem--thread .structItem-title, .block-row .contentRow-title' : '.structItem--thread .structItem-title';
	const hasThreadList = watchedList || [...document.querySelectorAll(listTitle)].some(title => [...title.querySelectorAll('a[href]')].some(link =>
																																			 link.origin === location.origin && (threadId(link.pathname) || searchList && POST_PATH.test(link.pathname))));
	if (!thread && !hasThreadList) return;
	const pageNumber = location.pathname.match(/\/page-(\d+)/)?.[1] || '1';
	const pageURL = new URL(location.href);
	let landingPost;
	const newPostId = pageURL.searchParams.get('fs-new-post');
	if (thread && newPostId !== null) {
		landingPost = postsOn(document).find(post => post.id === newPostId)?.element;
		pageURL.searchParams.delete('fs-new-post');
		history.replaceState(history.state, '', pageURL);
	} else if (thread && (pageURL.searchParams.has('fs-after-post') || pageURL.searchParams.has('fs-new-after'))) {
		const after = pageURL.searchParams.get('fs-after-post') || threadStatus(snapshotData().records, thread, null, 0).lastSeenId;
		if (after && /^\d+$/.test(after)) {
			const current = postsOn(document);
			const next = current.find(post => Number(post.id) > Number(after));
			if (!next || (pageNumber !== '1' && Number(current[0].id) > Number(after))) {
				void jumpToNew(after, current);
				return;
			}
			pageURL.hash = `post-${next.id}`;
			landingPost = next.element;
		}
		pageURL.searchParams.delete('fs-after-post');
		pageURL.searchParams.delete('fs-new-after');
		history.replaceState(history.state, '', pageURL);
	}
	pageURL.hash = '';
	let highlightNewPost = landingPost;
	const posts = new Map();
	const linkedDecorations = new Map();
	const postPrefix = `${PREFIX}post:${thread}:`;
	const threadMarkKey = THREAD_MARKS + thread;
	let threadMark = thread ? GM_getValue(threadMarkKey, null) : null;
	const resumeKey = `${PREFIX}resume:${thread}`;
	const previousResume = GM_getValue(resumeKey, null);
	const pageKey = `${PREFIX}page:${thread}:${pageURL.pathname}${pageURL.search}`;
	const inventoryKey = `${PREFIX}inventory:${thread}:${encodeURIComponent(pageURL.pathname + pageURL.search)}`;
	let paused = false, failed = false, lastTick = 0, lastY = scrollY, resumeAt = 0;
	let panel, summary, optionsPanel, resumeLink, importInput;
	let backupWarning = false;
	let refreshThreadList = () => {};
	let refreshThreadHeader = () => {};
	let refreshThreadTags = () => {};
	let refreshHistorySize = () => {};
	let stopHoldingPost = () => {};
	const accountId = document.querySelector('.p-navgroup-link--user[data-user-id], .p-navgroup-link--user [data-user-id]')?.dataset.userId;
	const watchedIndexKey = accountId && /^[1-9]\d*$/.test(accountId) ? `forum-seen:watched-threads:v1:${location.origin}:${accountId}` : null;
	let watchedIndex = watchedIndexKey ? GM_getValue(watchedIndexKey, null) : null;
	let watchedIds = new Set(watchedIndex?.ids || []), watchedLookupAfter = 0;
	let watchedFiltersOnly = GM_getValue(WATCHED_FILTERS_ONLY_KEY, false) === true;
	const storedDwell = GM_getValue(DWELL_KEY, DWELL / 1000);
	let dwellMs = Number.isFinite(storedDwell) && storedDwell >= 0.1 && storedDwell <= 60 ? storedDwell * 1000 : DWELL;

	function applyDwell(seconds) {
		dwellMs = seconds * 1000;
		for (const p of posts.values()) {
			if (p.coverage) { p.coverage.dwell = dwellMs; p.coverage.streak.clear(); }
		}
	}

	function read(key) {
		const record = GM_getValue(key, null);
		return validRecord(record) ? record : null;
	}

	function hasWatchedThread(id) {
		const cutoff = Date.now() - WATCHED_CACHE_AGE;
		const observation = watchedIndex?.observed?.[id];
		if (observation?.at > cutoff) return observation.watched;
		return (watchedIndex?.saved || watchedIndex?.at > cutoff) && watchedIds.has(id);
	}

	function applyWatchedIndex(index) {
		watchedIndex = index;
		watchedIds = new Set(index?.ids || []);
		refreshThreadList(); refreshThreadHeader();
		if (thread) refreshLinkedProgress();
	}

	function scanWatchedIndex({intervalMs = 0, onProgress, signal} = {}) {
		const update = async () => {
			const cached = GM_getValue(watchedIndexKey, null);
			if (!onProgress && cached?.at > Date.now() - WATCHED_CACHE_AGE) { applyWatchedIndex(cached); return cached; }
			const pages = new Set(), ids = new Set();
			let next = new URL('/watched/threads', location.origin);
			let totalPages;
			while (next) {
				if (next.origin !== location.origin || !WATCHED_DIRECTORY.test(next.pathname) || pages.has(next.href)) throw new Error('Invalid Watched pagination');
				pages.add(next.href);
				const timeout = AbortSignal.timeout(15000);
				const response = await fetch(next, {credentials:'same-origin', signal:signal ? AbortSignal.any([signal, timeout]) : timeout});
				const url = new URL(response.url);
				if (!response.ok || url.origin !== location.origin || !WATCHED_DIRECTORY.test(url.pathname)) throw new Error('Could not load Watched');
				const doc = new DOMParser().parseFromString(await response.text(), 'text/html');
				const rows = doc.querySelectorAll('.structItem--thread');
				if (!rows.length && doc.documentElement.dataset.template !== 'watched_threads') throw new Error('Could not identify Watched');
				for (const link of doc.querySelectorAll('.structItem--thread .structItem-title a[href]')) {
					const target = new URL(link.getAttribute('href'), url), id = threadId(target.pathname);
					if (target.origin === location.origin && id) ids.add(id);
				}
				const link = doc.querySelector('a.pageNav-jump--next[href], a.pageNavSimple-el--next[href], .pageNav a[rel~="next"][href], link[rel~="next"][href]');
				next = link ? new URL(link.getAttribute('href'), url) : null;
				if (onProgress) {
					const last = doc.querySelector('[rel~="last"][href], .pageNav-page:last-child a[href]');
					if (last) {
						const destination = new URL(last.getAttribute('href'), url);
						const number = Number(destination.searchParams.get('page'));
						if (destination.origin === location.origin && WATCHED_DIRECTORY.test(destination.pathname) &&
							Number.isSafeInteger(number) && number > pages.size) totalPages = number;
					}
					if (!next) totalPages = pages.size;
					else if (totalPages <= pages.size) totalPages = undefined;
					onProgress(pages.size, totalPages, ids.size);
				}
				if (next && intervalMs) {
					signal?.throwIfAborted();
					const delay = AbortSignal.timeout(intervalMs);
					const wait = signal ? AbortSignal.any([signal, delay]) : delay;
					await new Promise(resolve => wait.addEventListener('abort', resolve, {once:true}));
				}
				signal?.throwIfAborted();
			}
			const index = {at:Date.now(), ids:[...ids], pages:pages.size};
			if (onProgress || cached?.saved) index.saved = true;
			GM_setValue(watchedIndexKey, index);
			applyWatchedIndex(index);
			return index;
		};
		return navigator.locks ? navigator.locks.request(watchedIndexKey, signal ? {signal} : {}, update) : update();
	}

	function requestWatchedIndex() {
		if (!watchedIndexKey || Date.now() < watchedLookupAfter || watchedIndex?.at > Date.now() - WATCHED_CACHE_AGE) return;
		watchedLookupAfter = Infinity;
		void scanWatchedIndex().catch(error => console.warn('Forum Seen: could not refresh Watched', error.message))
			.finally(() => { watchedLookupAfter = Date.now() + 5 * 60 * 1000; });
	}

	function threadWatchControl(id) {
		return [...document.querySelectorAll('a[data-sk-watch][data-sk-unwatch][href]')].find(link =>
																							  link.origin === location.origin && threadId(link.pathname) === id && /\/watch\/?$/.test(link.pathname));
	}

	function nativeThreadWatched(control) {
		if (!control) return undefined;
		const normalize = text => text?.trim().replace(/\s+/g, ' ').toLowerCase();
		const labels = [control.textContent, control.getAttribute('aria-label'), control.title].map(normalize).filter(Boolean);
		if (labels.includes(normalize(control.dataset.skUnwatch?.split(',').at(-1))) || labels.includes('unwatch')) return true;
		if (labels.includes(normalize(control.dataset.skWatch?.split(',').at(-1))) || labels.includes('watch')) return false;
		return undefined;
	}

	function rowThreadWatched(row) {
		return [...row.querySelectorAll('.structItem-status--watched')].some(icon =>
																			 [icon.title, icon.getAttribute('data-original-title'), icon.nextElementSibling?.textContent].some(text => text?.trim().toLowerCase() === 'thread watched'));
	}

	function rememberThreadWatched(id, watched) {
		if (!watchedIndexKey) return;
		const update = async () => {
			const cached = GM_getValue(watchedIndexKey, null) || {at:0, ids:[]};
			const at = Date.now(), cutoff = at - WATCHED_CACHE_AGE;
			const previous = cached.observed?.[id];
			if (previous?.at > cutoff && previous.watched === watched) return;
			if (!watched && !previous?.watched && !cached.ids.includes(id)) return;
			const observed = Object.fromEntries(Object.entries(cached.observed || {}).filter(([, value]) => value.at > cutoff));
			observed[id] = {watched, at};
			// A button describes one thread. Keep the full list's fetch time separate.
			const index = {...cached, observed};
			if (cached.saved) {
				const ids = new Set(cached.ids);
				if (watched) ids.add(id);
				else ids.delete(id);
				index.ids = [...ids];
			}
			GM_setValue(watchedIndexKey, index);
			applyWatchedIndex(index);
		};
		const pending = navigator.locks ? navigator.locks.request(watchedIndexKey, update) : update();
		void pending.catch(error => console.warn('Forum Seen: could not save Watched status', error.message));
	}
	function readCurrentPost(key) {
		const record = read(key);
		return afterThreadReset(threadMark, record) ? record : null;
	}
	function write(key, value) {
		try { GM_setValue(key, value); return true; }
		catch (error) {
			failed = true;
			if (summary) summary.textContent = 'Storage error. Export a backup. Automatic tracking has stopped.';
			console.error('Forum Seen: storage error', error);
			return false;
		}
	}
	function rememberPostSave(at) {
		const current = postSaveBaseline(GM_getValue(BASELINE_KEY, null));
		if (at > 0 && (!current || at < current)) return write(BASELINE_KEY, {at, source:'post-save'});
	}
	function writePost(key, record) {
		if (record.state === 'seen' && !record.wasEnd) {
			const inventory = GM_getValue(inventoryKey);
			if (inventory?.end?.id === key.slice(postPrefix.length) && inventory.end.at === inventory.at) record.wasEnd = true;
		}
		if (!write(key, record)) return false;
		rememberPostSave(record.at);
		return true;
	}
	function rememberViewedEnd(id, end) {
		const key = `${PREFIX}post:${id}:${end.id}`;
		const record = read(key);
		const mark = GM_getValue(THREAD_MARKS + id, null);
		if (record?.state !== 'seen' || record.wasEnd || !afterThreadReset(mark, record) || end.at < (mark?.resetAt || 0) ||
			end.viewedAt !== undefined && end.viewedAt !== record.at) return;
		const updated = {...record, wasEnd:true};
		if (!write(key, updated)) return false;
		const post = id === thread && posts.get(end.id);
		if (post) post.record = updated;
		return true;
	}
	function button(text, action, parent, title = '') {
		const el = document.createElement('button');
		el.type = 'button'; el.textContent = text; el.title = title;
		el.addEventListener('click', action); parent.append(el); return el;
	}
	function postState(p) {
		return coveredByThreadMark(threadMark, p.id, p.record) ? 'seen' : p.record?.state || 'unseen';
	}
	function refreshThreadMark() {
		const current = GM_getValue(threadMarkKey, null);
		if (JSON.stringify(current) === JSON.stringify(threadMark)) return;
		const didReset = current?.resetAt !== threadMark?.resetAt;
		threadMark = current;
		for (const p of posts.values()) {
			if (didReset) { p.record = readCurrentPost(p.key); p.shape = null; p.coverage = null; }
			else p.coverage?.streak.clear();
			paint(p);
		}
		if (resumeLink) resumeLink.parentElement.hidden = previousResume.at <= (threadMark?.resetAt || 0);
		updateSummary(); decoratePages(); refreshThreadHeader(); refreshThreadList();
	}
	function paint(p) {
		const state = postState(p);
		const frozen = isFrozen(p.record);
		const height = Number(p.record?.shape?.split(':')[1]);
		const percent = p.coverage?.percent ?? (height > 0 ? new Coverage(height, p.record.ranges).percent : 0);
		p.el.dataset.fsState = state;
		p.el.dataset.fsFrozen = String(frozen);
		p.label.textContent = (state === 'seen' ? '✓' : state === 'partial' ? `◐ ${percent}%` : '○') + (frozen ? ' 🔒' : '');
		const description = state === 'seen' ? 'Viewed' : state === 'partial' ? `Partially viewed: ${percent}%` : 'No viewing record';
		const viewedAt = state === 'seen' ? p.record?.state === 'seen' ? p.record.at : threadMark?.at : 0;
		const viewTitle = viewedAt ? `${p.record?.state === 'seen' ? 'Viewed' : 'Marked as viewed'} on ${new Date(viewedAt).toLocaleString('en-US', {dateStyle:'medium', timeStyle:'medium'})}` : '';
		p.label.title = `${viewTitle || description}. ${frozen ? 'Status locked' : 'Automatic tracking is on'}. Click to ${state === 'seen' ? 'clear the viewing mark' : 'mark as viewed'}. Ctrl+click to ${frozen ? 'resume automatic tracking' : 'lock the current status'}.`;
		const title = p.el.getAttribute('title');
		if (title === null || title === p.viewTitle) {
			if (viewTitle) p.el.title = viewTitle;
			else if (p.viewTitle) p.el.removeAttribute('title');
			p.viewTitle = viewTitle;
		}
		p.label.setAttribute('aria-label', p.label.title);
		refreshThreadHeader(p);
	}
	function updateSummary() {
		if (failed) return;
		if (!thread) { summary.textContent = `Forum Seen${backupWarning ? ' · ⚠ Backup' : ''}`; return; }
		const list = [...posts.values()];
		const seen = list.filter(p => postState(p) === 'seen').length;
		const partial = list.filter(p => postState(p) === 'partial').length;
		const text = `${paused ? '⏸ Paused · ' : ''}✓ ${seen}/${list.length} · ◐ ${partial} · ○ ${list.length - seen - partial}${backupWarning ? ' · ⚠ Backup' : ''}`;
		if (summary.textContent === text) return;
		summary.textContent = text;
		decoratePages(true);
	}
	function manual(p) {
		refreshThreadMark();
		savePostEdit(p, {state:postState(p) === 'seen' ? 'unseen' : 'seen', frozen:true});
	}
	function toggleFreeze(p) {
		refreshThreadMark();
		const previous = coveredByThreadMark(threadMark, p.id, p.record) ? {state:'seen'} : p.record || {state:'unseen'};
		savePostEdit(p, {...previous, frozen:!isFrozen(p.record)});
	}
	function savePostEdit(p, changes) {
		const now = Date.now(), resetAt = threadMark?.resetAt;
		const record = {...changes, at:changes.state === 'seen' && changes.at || now, ...nextEdit(readCurrentPost(p.key) || p.record, Math.max(now, (threadMark?.at || 0) + 1))};
		if (resetAt) record.resetAt = resetAt;
		if (!writePost(p.key, record)) return;
		p.record = record; p.coverage = null; p.shape = null;
		paint(p); updateSummary();
	}
	function discover() {
		for (const el of document.querySelectorAll('article.js-post[data-content^="post-"]')) {
			const id = el.getAttribute('data-content').match(/^post-(\d+)$/)?.[1];
			const body = el.querySelector('.message-body .bbWrapper');
			if (!id || !body || posts.get(id)?.el === el) continue;
			const key = postPrefix + id;
			const p = { id, key, el, body, record: readCurrentPost(key), coverage: null, shape: null };
			const bar = document.createElement('div'); bar.className = 'fs-post-tools';
			p.label = button('', event => {
				if (event.ctrlKey) toggleFreeze(p);
				else manual(p);
			}, bar);
			p.label.className = 'fs-status';
			const content = el.querySelector('.message-content.js-messageContent');
			const footer = el.querySelector('.message-footer');
			if (content) content.after(bar);
			else if (footer) footer.before(bar);
			else body.closest('.message-body').after(bar);
			posts.set(id, p); paint(p);
			GM_addValueChangeListener(key, (_key, _old, _value, remote) => {
				if (!remote) return;
				p.record = readCurrentPost(key);
				p.shape = null; p.coverage = null; paint(p); updateSummary();
			});
		}
		for (const [id, p] of posts) if (!p.el.isConnected) posts.delete(id);
		updateSummary();
	}

	function refreshLinkedProgress() {
		const links = new Map(), histories = new Map();
		const groups = [], postIds = new Set();
		for (const {body} of posts.values()) {
			const candidates = [];
			for (const link of body.querySelectorAll('a[href]')) {
				if (link.origin !== location.origin || !link.textContent.trim()) continue;
				const id = threadId(link.pathname), post = link.pathname.match(POST_PATH)?.[1];
				if (!id && !post) continue;
				if (post) postIds.add(post);
				candidates.push({link, id, post});
			}
			if (candidates.length) groups.push(candidates);
		}
		const keys = postIds.size ? GM_listValues() : null;
		const redirects = keys && resolvePostThreads(postIds, keys, key => GM_getValue(key));
		for (const candidates of groups) {
			const added = new Set();
			for (const {link, id: directId, post} of candidates) {
				const id = directId || redirects?.get(post)?.id;
				if (!id || id === thread || added.has(id)) continue;
				links.set(link, id); added.add(id);
				if (!histories.has(id)) {
					histories.set(id, { records: {}, inventories: {}, savedTail: GM_getValue(`${PREFIX}tail:${id}`), visitedEnd: null, highestKnown: 0 });
				}
			}
		}
		for (const [link, decoration] of linkedDecorations) {
			if (!links.has(link)) { decoration.remove(); linkedDecorations.delete(link); }
		}
		if (!links.size) return;
		// List keys once and read only records for threads linked from this page.
		for (const key of keys || GM_listValues()) {
			const match = /^forum-seen:v1:(post|inventory):(\d+):(.+)$/.exec(key);
			if (!match) continue;
			const [, type, id, entry] = match;
			const history = histories.get(id);
			if (!history) continue;
			if (type === 'inventory') {
				const inventory = GM_getValue(key);
				if (!Array.isArray(inventory?.ids)) continue;
				history.inventories[key] = inventory;
				history.highestKnown = Math.max(history.highestKnown, ...inventory.ids.map(Number));
				const end = inventory.end;
				if (end && (!history.visitedEnd || end.at > history.visitedEnd.at)) history.visitedEnd = end;
				continue;
			}
			const record = read(key);
			if (!record) continue;
			history.records[key] = record;
			history.highestKnown = Math.max(history.highestKnown, Number(entry));
		}
		const details = new Map();
		let needsWatched = false;
		for (const [id, {records, inventories, savedTail, visitedEnd, highestKnown}] of histories) {
			const watched = hasWatchedThread(id);
			const info = {tags: GM_getValue(THREAD_TAGS + id, null)?.names || [], watched};
			details.set(id, info);
			const mark = GM_getValue(THREAD_MARKS + id, null);
			if (mark) records[THREAD_MARKS + id] = mark;
			const markedEnd = mark?.end && {...mark.end, at:mark.at};
			const end = markedEnd && (!visitedEnd || markedEnd.at >= visitedEnd.at) ? markedEnd : visitedEnd || savedTail;
			const raw = end && records[`${PREFIX}post:${id}:${end.id}`];
			const record = afterThreadReset(mark, raw) ? raw : null;
			const lastViewed = end && (record?.state === 'seen' || coveredByThreadMark(mark, end.id, record));
			const tail = visitedEnd?.total && (!savedTail || visitedEnd.at >= savedTail.at) ? visitedEnd : savedTail;
			const latestAt = tail?.latestAt || 0;
			if (tail && highestKnown <= Number(tail.id)) records[`${PREFIX}tail:${id}`] = {...tail, latestAt};
			const state = threadStatus(records, id, null, latestAt);
			const {hasProgress, seenCount, percent, total} = state;
			if (!hasProgress) {
				if (watched) info.progress = {unviewed:true, hint:'No views recorded by Forum Seen'};
				continue;
			}
			if (!watched && (lastViewed || percent === null)) needsWatched = true;
			const estimate = !watched && percent === null ? estimateThreadProgress(inventories, id, state, 0) : null;
			if (!watched && percent === null && !estimate) continue;
			let label;
			if (percent !== null) label = `${watched && lastViewed ? '✓ · ' : ''}${percent}%`;
			else if (estimate) label = `≈${estimate.percent}%`;
			else if (lastViewed) label = `✓ · ${seenCount}`;
			else label = seenCount ? `◐ · ${seenCount}` : '◐';
			let hint = `Posts fully viewed: ${seenCount}`;
			if (total !== null) hint += ` of ${total}. Total recorded on ${new Date(tail?.at || mark?.at).toLocaleDateString('en-US')}`;
			hint += '.';
			if (estimate) {
				hint += ` ${estimate.hint}`;
				if (estimate.observedAt) hint += ` Total recorded on ${new Date(estimate.observedAt).toLocaleDateString('en-US')}.`;
			}
			if (watched && lastViewed) hint += ' The last recorded post was viewed.';
			if (!seenCount) hint += ' Some posts were partially viewed.';
			if (mark?.end) hint += ' Includes the whole-thread mark.';
			info.progress = {label, hint};
		}
		for (const [link, id] of links) {
			const info = details.get(id);
			let decoration = linkedDecorations.get(link);
			if (!info.watched && !info.progress && !info.tags.length) {
				if (decoration) { decoration.remove(); linkedDecorations.delete(link); }
				continue;
			}
			if (!decoration) {
				decoration = document.createElement('span'); decoration.className = 'fs-link-decorations';
				linkedDecorations.set(link, decoration);
			}
			// Generated CSS text keeps decorations out of the post's viewing signature.
			const signature = JSON.stringify(info);
			if (decoration.dataset.signature !== signature) {
				const children = [];
				for (const name of info.tags) {
					const chip = document.createElement('span'); chip.className = 'fs-tag-chip fs-link-tag';
					chip.dataset.label = name;
					chip.setAttribute('role', 'img'); chip.setAttribute('aria-label', `Personal tag ${name}`);
					children.push(chip);
				}
				if (info.watched) {
					const badge = document.createElement('span'); badge.className = 'fs-link-watched';
					badge.innerHTML = WATCHED_BOOKMARK;
					badge.title = 'In your Watched list';
					badge.setAttribute('role', 'img'); badge.setAttribute('aria-label', badge.title);
					children.push(badge);
				}
				if (info.progress) {
					const {label, hint, unviewed} = info.progress;
					const badge = document.createElement('span'); badge.className = 'fs-link-progress';
					if (unviewed) badge.innerHTML = UNSEEN_EYE;
					else badge.dataset.label = label;
					badge.title = hint; badge.setAttribute('role', 'img'); badge.setAttribute('aria-label', hint);
					children.push(badge);
				}
				decoration.replaceChildren(...children);
				decoration.dataset.signature = signature;
			}
			if (link.nextElementSibling !== decoration) link.after(decoration);
		}
		if (needsWatched) requestWatchedIndex();
	}

	function snapshotData(now = Date.now()) {
		const records = {};
		for (const key of GM_listValues().sort()) if (key.startsWith(PREFIX)) records[key] = GM_getValue(key);
		return { format: 'forum-seen', version: 1, exportedAt: now, records };
	}
	function mergeSnapshot(data) {
		validateSnapshot(data, location.origin);
		let count = 0;
		const replacedEnds = [];
		for (const [key, value] of Object.entries(data.records)) {
			if (key === BASELINE_KEY) continue;
			const old = GM_getValue(key, null);
			const resetOrder = old && key.startsWith(THREAD_MARKS) ? (value.resetAt || 0) - (old.resetAt || 0) : 0;
			let merged = POST_HISTORY_KEY.test(key) ? mergePost(validRecord(old) ? old : null, value)
			: resetOrder ? resetOrder > 0 ? value : old
			: !old || value.at > old.at || (value.at === old.at && JSON.stringify(value) > JSON.stringify(old)) ? value : old;
			if (key.startsWith(`${PREFIX}inventory:`)) {
				const previousEnd = old?.end, incomingEnd = value.end;
				const keepPrevious = previousEnd && (!incomingEnd || previousEnd.at > incomingEnd.at ||
													 (previousEnd.at === incomingEnd.at && JSON.stringify(previousEnd) > JSON.stringify(incomingEnd)));
				const end = keepPrevious ? previousEnd : incomingEnd;
				if (end && end !== merged.end) merged = {...merged, end};
				for (const candidate of [previousEnd, incomingEnd]) {
					if (candidate && candidate.id !== end?.id) replacedEnds.push([key.split(':')[3], candidate]);
				}
			} else if (key.startsWith(`${PREFIX}tail:`)) {
				for (const candidate of [old, value]) {
					if (candidate && candidate.id !== merged.id) replacedEnds.push([key.split(':')[3], candidate]);
				}
			}
			if (JSON.stringify(old) !== JSON.stringify(merged)) {
				if (!write(key, merged)) throw new Error('Could not save history');
				count++;
			}
		}
		for (const [id, end] of replacedEnds) {
			const saved = rememberViewedEnd(id, end);
			if (saved === false) throw new Error('Could not save history');
			if (saved) count++;
		}
		const baselineSaved = rememberPostSave(firstPostSaveAt(data.records));
		if (baselineSaved === false) throw new Error('Could not save history');
		if (baselineSaved) count++;
		if (thread && count) refreshThreadMark();
		for (const p of posts.values()) {
			const record = readCurrentPost(p.key);
			if (JSON.stringify(p.record) === JSON.stringify(record)) continue;
			p.record = record; p.shape = null; p.coverage = null; paint(p);
		}
		if (count) {
			decoratePages(); updateSummary(); refreshThreadList();
			if (thread) { refreshLinkedProgress(); refreshThreadHeader(); refreshThreadTags(); }
		}
		return count;
	}
	function exportData() {
		try {
			const blob = historyBlob(snapshotData());
			assertHistorySize(blob);
			const url = URL.createObjectURL(blob), a = document.createElement('a');
			a.href = url; a.download = `forum-seen-${new Date().toISOString().slice(0, 10)}.json`; a.click();
			setTimeout(() => URL.revokeObjectURL(url), 10000);
		} catch (error) { alert(`Forum Seen: ${error.message}`); }
	}
	async function importData(file) {
		if (!file) return;
		try {
			const data = await readHistoryFile(file);
			const count = mergeSnapshot(data);
			alert(`Imported ${count} entries into the local history.`);
		} catch (error) { alert(`Forum Seen: ${error.message}`); }
		importInput.value = '';
	}
	function safeResume(value) {
		try { const url = new URL(value); return url.origin === location.origin && !!threadId(url.pathname); }
		catch { return false; }
	}
	function decoratePages(currentOnly = false) {
		// Ranked pages can change membership without adding or removing any posts.
		if (!thread || pageURL.searchParams.has('order')) return;
		const progress = new Map();
		for (const a of document.querySelectorAll('.pageNav-page a[href]')) {
			const href = a.getAttribute('href');
			if (!href) continue;
			let url;
			try { url = new URL(href, location.href); }
			catch { continue; }
			const route = url.pathname.match(THREAD_PAGE);
			if (!route || url.origin !== location.origin || threadId(url.pathname) !== thread) continue;
			const current = (route[1] || '1') === pageNumber && url.search === pageURL.search;
			if (url.searchParams.has('order') || (currentOnly && !current)) continue;
			const key = current ? inventoryKey : `${PREFIX}inventory:${thread}:${encodeURIComponent(url.pathname + url.search)}`;
			if (!progress.has(key)) {
				let inventory = GM_getValue(key, null);
				if (!current && !inventory) {
					const alternate = url.pathname.endsWith('/') ? url.pathname.slice(0, -1) : url.pathname + '/';
					inventory = GM_getValue(`${PREFIX}inventory:${thread}:${encodeURIComponent(alternate + url.search)}`, null);
				}
				if (!Array.isArray(inventory?.ids) || !inventory.ids.length) continue;
				const ids = new Set(inventory.ids);
				let seen = 0, partial = 0;
				for (const id of ids) {
					const post = current ? posts.get(id) : null;
					const state = postState(post || {id, record:readCurrentPost(postPrefix + id)});
					if (state === 'seen') seen++;
					else if (state === 'partial') partial++;
				}
				progress.set(key, {seen, partial, total:ids.size});
			}
			const {seen, partial, total} = progress.get(key);
			a.dataset.fsPageView = seen === total ? 'seen' : seen || partial ? 'partial' : 'unseen';
			const percent = Math.floor(100 * seen / total);
			a.title = `${seen} of ${total} posts fully viewed (${percent}%)${partial ? ` · ${partial} partially viewed` : ''}${current ? '' : ' · Posts from the last visit'}`;
		}
	}

	function backupSettings() {
		return { enabled: false, every: 24, unit: 'hours', keep: 10, lastAt: 0, syncEnabled: false, syncFilters: false, lastSyncAt: 0, ...GM_getValue(BACKUP_KEY, {}) };
	}

	function filterSelection() {
		return GM_getValue(FILTER_SELECTION_KEY, null) || {
			tags: GM_getValue(TAG_FILTER_KEY, []), statuses: GM_getValue(STATUS_FILTER_KEY, [])
		};
	}

	function syncsFiltersIn(directoryId) {
		const settings = backupSettings();
		return settings.syncEnabled && settings.syncFilters && settings.directoryId === directoryId;
	}

	function saveFilterSelection(changes) {
		const current = filterSelection(), settings = backupSettings();
		const selection = {tags:current.tags, statuses:current.statuses, ...changes};
		if (settings.directoryId && settings.syncEnabled && settings.syncFilters) {
			selection.directoryId = settings.directoryId;
			selection.at = Math.max(Date.now(), (current.at || 0) + 1);
			selection.by = settings.owner;
		}
		return write(FILTER_SELECTION_KEY, selection);
	}

	function syncSnapshot(settings) {
		const data = snapshotData();
		if (!syncsFiltersIn(settings.directoryId)) return data;
		let selection = filterSelection();
		if (selection.directoryId !== settings.directoryId) {
			if (!saveFilterSelection({})) throw new Error('Could not save filters');
			selection = filterSelection();
		}
		const {at, by, tags, statuses} = selection;
		return {...data, filters:{at, by, tags, statuses}};
	}

	function mergeSyncSnapshot(data, settings) {
		mergeSnapshot(data);
		if (data.filters === undefined || !syncsFiltersIn(settings.directoryId)) return;
		const {at, by, tags, statuses} = data.filters || {};
		const validEntries = (entries, validKey) => Array.isArray(entries) && entries.every(entry =>
																							Array.isArray(entry) && entry.length === 2 && validKey(entry[0]) && ['include', 'exclude'].includes(entry[1])) &&
			  new Set(entries.map(([key]) => key)).size === entries.length;
		if (!Number.isSafeInteger(at) || at <= 0 || typeof by !== 'string' || !/^[a-f0-9-]{36}$/.test(by) ||
			!validEntries(tags, key => typeof key === 'string' && key.length > 0 && key === key.toLowerCase()) ||
			!validEntries(statuses, key => ['seen', 'unseen', 'new'].includes(key))) throw new Error('Invalid synced filters');
		const current = filterSelection();
		if (current.directoryId === settings.directoryId && (current.at > at || (current.at === at && current.by >= by))) return;
		if (!write(FILTER_SELECTION_KEY, {at, by, tags, statuses, directoryId:settings.directoryId})) throw new Error('Could not save filters');
		refreshThreadList();
	}

	async function savedDirectory(key, value) {
		const database = await new Promise((resolve, reject) => {
			const request = indexedDB.open('forum-seen-backups', 1);
			request.onupgradeneeded = () => request.result.createObjectStore('directories');
			request.onsuccess = () => resolve(request.result);
			request.onerror = () => reject(request.error);
		});
		return new Promise((resolve, reject) => {
			const transaction = database.transaction('directories', value === undefined ? 'readonly' : 'readwrite');
			const store = transaction.objectStore('directories');
			const request = value === undefined ? store.get(key) : store.put(value, key);
			transaction.oncomplete = () => { database.close(); resolve(request.result); };
			transaction.onabort = () => { database.close(); reject(transaction.error || new Error('Could not save the folder selection')); };
		});
	}

	function installBackups() {
		const section = document.createElement('details'); section.id = 'fs-backup';
		const heading = document.createElement('summary'); heading.textContent = 'Sync and backups'; section.append(heading);
		const form = document.createElement('form'); form.className = 'fs-backup-form'; section.append(form);
		const enabledLabel = document.createElement('label');
		const enabled = document.createElement('input'); enabled.type = 'checkbox'; enabled.id = 'fs-backup-enabled';
		enabledLabel.append(enabled, ' Automatic backups'); form.append(enabledLabel);
		const periodLabel = document.createElement('label'); periodLabel.textContent = 'Every ';
		const every = document.createElement('input'); every.type = 'number'; every.min = '1'; every.step = '1'; every.required = true; every.id = 'fs-backup-every';
		periodLabel.append(every); form.append(periodLabel);
		const unit = document.createElement('select'); unit.id = 'fs-backup-unit'; unit.setAttribute('aria-label', 'Interval unit');
		for (const [value, text] of [['hours', 'hours'], ['days', 'days']]) {
			const option = document.createElement('option'); option.value = value; option.textContent = text; unit.append(option);
		}
		form.append(unit);
		const keepLabel = document.createElement('label'); keepLabel.textContent = 'Copies to keep: ';
		const keep = document.createElement('input'); keep.type = 'number'; keep.min = '1'; keep.step = '1'; keep.required = true; keep.id = 'fs-backup-keep';
		keepLabel.append(keep); form.append(keepLabel);
		const syncLabel = document.createElement('label');
		const syncEnabled = document.createElement('input'); syncEnabled.type = 'checkbox'; syncEnabled.id = 'fs-sync-enabled';
		syncLabel.append(syncEnabled, ' Sync using this folder'); form.append(syncLabel);
		const syncFiltersLabel = document.createElement('label'); syncFiltersLabel.id = 'fs-sync-filters-option';
		const syncFilters = document.createElement('input'); syncFilters.type = 'checkbox'; syncFilters.id = 'fs-sync-filters';
		syncFiltersLabel.append(syncFilters, ' Sync filters');
		syncFiltersLabel.title = 'Share the selected Show and Hide filters for tags and statuses';
		syncEnabled.addEventListener('change', () => { syncFilters.disabled = !syncEnabled.checked; });
		const folder = document.createElement('p'); folder.id = 'fs-backup-folder'; section.append(folder);
		const historySize = document.createElement('p'); historySize.id = 'fs-history-size'; historySize.className = 'fs-muted'; section.append(historySize);
		refreshHistorySize = () => {
			if (!section.open || optionsPanel.hidden) return;
			const bytes = historyBlob(snapshotData()).size;
			const [divisor, label] = bytes >= 1024 ** 2 ? [1024 ** 2, 'MiB'] : bytes >= 1024 ? [1024, 'KiB'] : [1, 'B'];
			const size = (bytes / divisor).toLocaleString('en-US', {maximumFractionDigits:1});
			historySize.textContent = `History size: ${size} ${label}`;
			historySize.title = `JSON export size: ${bytes.toLocaleString('en-US')} bytes`;
		};
		section.addEventListener('toggle', refreshHistorySize);
		const dropZone = document.createElement('button'); dropZone.type = 'button'; dropZone.id = 'fs-folder-drop';
		dropZone.textContent = 'Choose folder';
		dropZone.title = 'Click to choose a folder or drag one from File Explorer';
		section.append(dropZone);
		const actions = document.createElement('div'); actions.className = 'fs-actions'; section.append(actions);
		const status = document.createElement('p'); status.id = 'fs-backup-status'; status.setAttribute('role', 'status');
		const syncStatus = document.createElement('p'); syncStatus.id = 'fs-sync-status'; syncStatus.setAttribute('role', 'status');
		const help = document.createElement('p');
		help.className = 'fs-muted';
		help.textContent = 'Choose the same folder in both browsers. Sync runs every 15 seconds while the forum is open. Use a dedicated ForumSync folder because the site gets access to it.';
		section.insertBefore(folder, form); section.insertBefore(historySize, form); section.insertBefore(dropZone, form); section.insertBefore(actions, form);
		section.append(status, syncStatus, help); optionsPanel.insertBefore(section, document.querySelector('#fs-transfer'));

		let formDirty = false;
		const render = (fields = false) => {
			const settings = backupSettings(), report = GM_getValue(BACKUP_STATUS_KEY, {});
			if (fields && !formDirty) {
				enabled.checked = settings.enabled; every.value = settings.every; unit.value = settings.unit; keep.value = settings.keep;
				syncEnabled.checked = settings.syncEnabled;
				syncFilters.checked = settings.syncFilters;
				syncFilters.disabled = !settings.syncEnabled;
			}
			folder.textContent = settings.folder ? `Folder: ${settings.folder}` : 'Choose a folder for sync and backups';
			dropZone.textContent = settings.folder ? 'Change folder' : 'Choose a folder or drop it here';
			permissionButton.hidden = !settings.directoryId;
			if (settings.directoryId) {
				const directoryId = settings.directoryId;
				savedDirectory(directoryId).then(async directory => {
					const granted = directory && await directory.queryPermission({ mode: 'readwrite' }) === 'granted';
					if (backupSettings().directoryId === directoryId) permissionButton.hidden = !!granted;
				}).catch(() => { if (backupSettings().directoryId === directoryId) permissionButton.hidden = false; });
			}
			backupWarning = !!report.error && (settings.enabled || settings.syncEnabled) || !!report.syncError && settings.syncEnabled;
			status.textContent = report.error || (settings.lastAt ? `Last backup: ${new Date(settings.lastAt).toLocaleString('en-US')}. ${settings.enabled ? 'Automatic backups are on.' : 'Automatic backups are off.'}` : 'No automatic backups yet.');
			status.dataset.error = String(!!report.error);
			syncStatus.textContent = report.syncError || (settings.syncEnabled
														  ? settings.lastSyncAt ? `Last sync: ${new Date(settings.lastSyncAt).toLocaleString('en-US')}` : 'Waiting for the first sync.'
														  : 'Sync is off.');
			syncStatus.dataset.error = String(!!report.syncError);
			updateSummary();
		};
		const reportError = error => {
			const message = `Backup: ${error.message || error}`;
			try { GM_setValue(BACKUP_STATUS_KEY, { ...GM_getValue(BACKUP_STATUS_KEY, {}), error: message }); } catch { /* Show storage failures in this tab. */ }
			render(); status.textContent = message; status.dataset.error = 'true';
		};
		let pendingRuns = 0;
		const run = async (force = false, forceSync = false) => {
			const manual = force || forceSync;
			if (!manual && pendingRuns) return;
			const requestedDirectory = manual ? backupSettings().directoryId : null;
			pendingRuns++;
			try {
				if (!navigator.locks) throw new Error('This browser does not support locks across tabs');
				await navigator.locks.request('forum-seen-backup', { ifAvailable: !manual }, async lock => {
					if (!lock) return;
					const settings = backupSettings(), now = Date.now();
					if (manual && settings.directoryId !== requestedDirectory) throw new Error('The backup folder changed while waiting. Click again to use the new folder.');
					const wantBackup = force || backupDue(settings, now);
					const wantSync = forceSync || settings.syncEnabled && now - settings.lastSyncAt >= 15000;
					if (!wantBackup && !wantSync) return;
					if (!settings.directoryId) throw new Error('Choose a folder first');
					const directory = await savedDirectory(settings.directoryId);
					if (!directory || await directory.queryPermission({ mode: 'readwrite' }) !== 'granted') {
						throw new Error('Folder access is required. Click Grant write access or drop the folder again.');
					}
					let syncResult;
					if (wantSync) syncResult = await exchangeHistory(directory, settings.owner,
																	 () => syncSnapshot(settings), data => mergeSyncSnapshot(data, settings), location.origin);
					const result = wantBackup ? await storeBackup(directory, snapshotData(now), settings, now) : null;
					const current = backupSettings();
					if (current.directoryId === settings.directoryId) {
						GM_setValue(BACKUP_KEY, { ...current, lastAt: result ? now : current.lastAt, lastSyncAt: syncResult ? now : current.lastSyncAt });
						GM_setValue(BACKUP_STATUS_KEY, { ...GM_getValue(BACKUP_STATUS_KEY, {}),
														error: result?.cleanupError ? `The new backup was saved. Could not remove older backups: ${result.cleanupError}` : '',
														syncError: syncResult ? syncResult.errors.length ? `Could not read all sync files: ${syncResult.errors.join('; ')}` : '' : GM_getValue(BACKUP_STATUS_KEY, {}).syncError || '' });
					}
				});
				render();
			} catch (error) { reportError(error); }
			finally { pendingRuns--; }
		};
		const rememberDirectory = async directory => {
			if (directory?.kind !== 'directory') throw new Error('Select a folder');
			status.textContent = `Saving access to “${directory.name}”…`;
			const directoryId = crypto.randomUUID();
			await savedDirectory(directoryId, directory);
			const current = backupSettings();
			GM_setValue(BACKUP_KEY, { ...current, directoryId, folder: directory.name, owner: current.owner || crypto.randomUUID(), lastAt: 0, lastSyncAt: 0 });
			const permission = await directory.queryPermission({ mode: 'readwrite' });
			GM_setValue(BACKUP_STATUS_KEY, { error: permission === 'granted' ? '' : 'Folder saved. Click Grant write access to enable backups and sync.', syncError: '' });
			render();
		};
		dropZone.addEventListener('click', async () => {
			let directory;
			try {
				if (!window.showDirectoryPicker) throw new Error('This browser requires you to drag the folder into the panel');
				directory = await window.showDirectoryPicker({ mode: 'read' });
			} catch (error) {
				reportError(new Error(`Folder selection: ${error.name}: ${error.message}`));
				return;
			}
			try { await rememberDirectory(directory); }
			catch (error) { reportError(new Error(`Could not save the folder: ${error.name}: ${error.message}`)); }
		});
		dropZone.addEventListener('dragover', event => { event.preventDefault(); event.dataTransfer.dropEffect = 'copy'; });
		dropZone.addEventListener('drop', async event => {
			event.preventDefault(); event.stopPropagation();
			try {
				const items = [...event.dataTransfer.items].filter(item => item.kind === 'file');
				if (items.length !== 1 || !items[0].getAsFileSystemHandle) throw new Error('Drag one folder from File Explorer using a browser that supports File System Access');
				// Obtain the promise in the drop event's own tick, before any await.
				const pendingDirectory = items[0].getAsFileSystemHandle();
				await rememberDirectory(await pendingDirectory);
			} catch (error) {
				reportError(new Error(`Could not save the folder: ${error.name}: ${error.message}`));
			}
		});
		const permissionButton = button('Grant write access', async () => {
			try {
				const settings = backupSettings();
				if (!settings.directoryId) throw new Error('Choose a folder or drop it into the panel first');
				const directory = await savedDirectory(settings.directoryId);
				if (!directory) throw new Error('The saved folder is unavailable. Choose it or drop it again.');
				if (await directory.requestPermission({ mode: 'readwrite' }) !== 'granted') throw new Error('Chrome denied write access to the folder');
				GM_setValue(BACKUP_STATUS_KEY, { error: '', syncError: '' });
				render(); void run();
			} catch (error) { reportError(error); }
		}, actions);
		const save = button('Save settings', () => {}, form); save.type = 'submit';
		save.className = 'fs-primary';
		const syncGroup = document.createElement('fieldset');
		const syncLegend = document.createElement('legend'); syncLegend.textContent = 'Browser sync'; syncGroup.append(syncLegend, syncLabel, syncFiltersLabel, syncStatus);
		const backupGroup = document.createElement('fieldset');
		const backupLegend = document.createElement('legend'); backupLegend.textContent = 'Backups'; backupGroup.append(backupLegend, enabledLabel);
		const schedule = document.createElement('div'); schedule.className = 'fs-schedule'; schedule.append(periodLabel, unit, keepLabel);
		backupGroup.append(schedule, status); form.prepend(syncGroup, backupGroup);
		const savedNotice = document.createElement('p'); savedNotice.setAttribute('role', 'status'); form.append(savedNotice);
		form.addEventListener('input', () => { formDirty = true; savedNotice.textContent = 'Unsaved changes. Click Save settings.'; });
		form.addEventListener('submit', event => {
			event.preventDefault();
			try {
				const n = Number(every.value), copies = Number(keep.value);
				if (!Number.isSafeInteger(n) || n < 1 || !Number.isSafeInteger(copies) || copies < 1) throw new Error('Enter whole numbers of at least 1 for the interval and the number of copies');
				const current = backupSettings();
				if ((enabled.checked || syncEnabled.checked) && !current.directoryId) throw new Error('Choose a folder first');
				GM_setValue(BACKUP_KEY, { ...current, enabled: enabled.checked, every: n, unit: unit.value, keep: copies,
										 syncEnabled: syncEnabled.checked, syncFilters: syncFilters.checked });
				GM_setValue(BACKUP_STATUS_KEY, { error: '' });
				formDirty = false; render(true); savedNotice.textContent = 'Settings saved.';
				void run(false, syncEnabled.checked && current.syncFilters !== syncFilters.checked);
			} catch (error) { reportError(error); }
		});
		function manualAction(label, parent, forceBackup) {
			button(label, async ({currentTarget:control}) => {
				control.disabled = true;
				control.textContent = forceBackup ? 'Backing up…' : 'Syncing…';
				try { await run(forceBackup, !forceBackup); }
				finally { control.disabled = false; control.textContent = label; }
			}, parent);
		}
		manualAction('Back up now', backupGroup, true);
		manualAction('Sync now', syncGroup, false);
		GM_addValueChangeListener(BACKUP_KEY, (_key, _old, _value, remote) => { if (remote) render(true); });
		GM_addValueChangeListener(BACKUP_STATUS_KEY, () => render());
		window.addEventListener('focus', () => { void run(); });
		document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') void run(); });
		setInterval(() => { void run(); }, 60000);
		setInterval(() => { if (backupSettings().syncEnabled) void run(); }, 15000);
		render(true); void run();
	}

	function installPanel() {
		const style = document.createElement('style');
		style.textContent = `
            [data-fs-state="unseen"] { box-shadow: inset 4px 0 #69a9ff !important; }
            [data-fs-state="partial"] { box-shadow: inset 4px 0 #e8b759 !important; }
            [data-fs-state="seen"] { box-shadow: inset 4px 0 #58ae85 !important; }
            .message-attribution:has(> .fs-post-new) { position:relative; }
            .fs-post-new { position:absolute; top:50%; left:50%; transform:translate(-50%,-50%); font:normal 11px/1 sans-serif; pointer-events:none; border:1px solid color-mix(in srgb, currentColor 50%, transparent); border-radius:4px; padding:2px 4px; }
            @media (prefers-reduced-motion:no-preference) {
                .fs-post-new-arrived::after { content:''; position:absolute; inset:-1px; border-radius:inherit; box-shadow:0 0 8px 1px currentColor; animation:fs-pulse-post-new 1s ease-in-out both; }
                @keyframes fs-pulse-post-new { 0%, 100% { opacity:0; } 45% { opacity:.45; } }
            }
            .fs-post-new-viewed { animation:fs-hide-post-new 1s step-end forwards; }
            @keyframes fs-hide-post-new { to { visibility:hidden; } }
            .fs-post-tools { display:flex; flex-wrap:nowrap; gap:8px; align-items:center; justify-content:safe center; min-width:0; overflow-x:auto; font:12px/1.6 sans-serif; }
            .fs-post-tools > * { flex-shrink:0; white-space:nowrap; }
            .fs-post-tools button, #fs-panel button { font:inherit; color:inherit; background:transparent; border:1px solid #8888; border-radius:5px; padding:2px 7px; cursor:pointer; }
            .fs-post-tools .fs-status { font:normal 10px/1 sans-serif; min-width:18px; height:14px; padding:1px 4px; box-sizing:border-box; border-color:currentColor; background:transparent; }
            .fs-status:hover { filter:brightness(1.25); }
            .fs-status:focus-visible { outline:2px solid currentColor; outline-offset:2px; }
            [data-fs-state="unseen"] .fs-status { color:#83c6ff; }
            [data-fs-state="partial"] .fs-status { color:#ffd166; }
            [data-fs-state="seen"] .fs-status { color:#73e2a4; }
            [data-fs-page-view]::after { margin-inline-start:.25em; font-size:.75em; }
            [data-fs-page-view="unseen"]::after { content:'○'; color:#83c6ff; }
            [data-fs-page-view="partial"]::after { content:'◐'; color:#ffd166; }
            [data-fs-page-view="seen"]::after { content:'✓'; color:#73e2a4; }
            .fs-link-progress, .fs-link-watched { margin-inline-start:.35em; font-size:.75em; color:#aebdce; white-space:nowrap; }
            .fs-link-progress { font-variant-numeric:tabular-nums; }
            .fs-link-watched { color:#9ec8ff; }
            .fs-link-decorations svg { width:1.15em; height:1.15em; vertical-align:-.2em; }
            .fs-link-decorations svg, .fs-link-decorations svg * { fill:none!important; }
            .fs-link-progress::after, .fs-link-tag::after { content:attr(data-label); }
            .fs-link-decorations .fs-link-tag { display:inline-block; margin-inline-start:.35em; padding:0 .35em; max-width:calc(100% - .35em); font-size:.75em; line-height:1.3; }
            .fs-thread-marks { float:right; display:inline-flex; align-items:center; gap:12px; margin-left:14px; font:normal 12px/1.7 sans-serif; white-space:nowrap; }
            .fs-thread-marks:empty { display:none; }
            .fs-thread-marks a { border:0!important; background:none!important; padding:0!important; text-decoration:underline!important; text-underline-offset:3px; }
            .fs-thread-marks a.fs-thread-new, .fs-post-new:not(.fs-post-new-by-date) { color:#9ec8ff!important; }
            .fs-thread-marks a.fs-thread-pending { color:#d8b46d!important; }
            .fs-thread-marks a:hover { filter:brightness(1.25); }
            .fs-thread-marks a:focus-visible { outline:2px solid currentColor; outline-offset:3px; }
            .fs-thread-ghost, .fs-post-new-by-date { color:#9298a1; cursor:default; }
            .fs-thread-progress { display:inline-flex; align-items:center; gap:5px; color:#b9bec7; font-variant-numeric:tabular-nums; cursor:default; }
            .fs-thread-progress svg { width:17px; height:17px; vertical-align:middle; }
            .fs-thread-progress svg, .fs-thread-progress svg * { fill:none!important; }
            .fs-thread-progress.fs-complete, .fs-thread-last { color:#73e2a4; }
            .fs-thread-progress.fs-complete { border:1px solid currentColor; border-radius:3px; min-width:18px; height:16px; justify-content:center; line-height:1; box-sizing:border-box; }
            .fs-thread-title-marks { float:none; margin-left:0; margin-inline-start:12px; vertical-align:middle; }
            .fs-thread-view-actions { display:inline-flex; gap:4px; margin-inline-start:8px; vertical-align:middle; }
            .fs-thread-view-actions button { display:grid; place-items:center; width:24px; height:24px; padding:0; border:1px solid #657489; border-radius:5px; background:transparent; color:#aebdce; font:normal 13px/1 sans-serif; cursor:pointer; }
            .fs-thread-view-actions button:hover:not(:disabled) { border-color:#9ec8ff; }
            .fs-thread-view-actions button:focus-visible { outline:2px solid #9ec8ff; outline-offset:2px; }
            .fs-thread-view-actions button:disabled { cursor:wait; }
            .fs-hide-native-new .structItem--thread.is-unread .structItem-title::after,
            .fs-hide-native-new .structItem--thread .structItem-title > a[href*="/unread"]::after { content:none !important; }
            #fs-panel { --fs-panel-right:60px; --fs-panel-width:calc(100vw - var(--fs-panel-right) - 12px); position:fixed; bottom:12px; right:var(--fs-panel-right); z-index:2147483647; color:#edf3fc; background:#1c2431; border:1px solid #657489; border-radius:9px; box-shadow:0 3px 18px #0005; font:13px/1.5 sans-serif; padding:9px; max-width:min(420px,var(--fs-panel-width)); }
            #fs-panel:has(> .fs-toolbar:not([hidden])) { padding:5px 6px; font-size:12px; }
            #fs-panel > .fs-toolbar { display:flex; align-items:center; gap:4px; }
            #fs-panel .fs-toolbar[hidden] { display:none; }
            #fs-panel .fs-toolbar button { flex:none; min-width:24px; min-height:24px; font:normal 13px/1.2 sans-serif; padding:1px 4px; }
            #fs-options { max-height:72vh; overflow-y:auto; }
            #fs-panel .fs-actions { display:flex; gap:6px; flex-wrap:wrap; margin-top:8px; }
            #fs-panel p { margin:8px 0 0; max-width:360px; font-size:12px; }
            #fs-panel, #fs-panel * { box-sizing:border-box; }
            #fs-panel button:hover { background:#ffffff12; }
            #fs-panel button:focus-visible, #fs-panel summary:focus-visible, #fs-panel input:focus-visible, #fs-panel select:focus-visible { outline:2px solid #9ec8ff; outline-offset:2px; }
            #fs-panel button { min-height:30px; }
            #fs-panel .fs-muted { color:#aebdce; }
            #fs-panel details { border-top:1px solid #65748966; margin-top:10px; padding-top:10px; }
            #fs-panel summary { cursor:pointer; padding:4px 0; font-weight:normal; }
            #fs-panel fieldset { min-width:0; margin:12px 0; padding:10px; border:1px solid #65748966; border-radius:6px; }
            #fs-panel legend { padding:0 5px; color:#b5cce7; }
            #fs-panel fieldset label { display:inline-flex; align-items:center; gap:5px; }
            #fs-panel #fs-sync-filters-option { display:flex; }
            #fs-panel .fs-schedule { display:flex; flex-wrap:wrap; gap:8px; align-items:center; margin-top:10px; }
            #fs-panel input, #fs-panel select { color:#edf3fc; background:#293444; border:1px solid #657489; border-radius:4px; padding:4px; }
            #fs-panel input[type=checkbox] { accent-color:#9ec8ff; }
            #fs-panel .fs-primary { background:#345779; border-color:#8fb8df; padding:5px 10px; }
            #fs-panel .fs-options-heading { display:flex; align-items:center; justify-content:space-between; margin-bottom:10px; }
            #fs-panel #fs-options-collapse { min-width:30px; padding:0; font-size:16px; line-height:1; }
            #fs-panel .fs-display-option { display:flex; align-items:center; gap:6px; }
            #fs-panel .fs-prefix-options { display:flex; flex-wrap:wrap; column-gap:14px; }
            #fs-watched-interval { width:64px; }
            #fs-watched-dialog { width:min(360px,calc(100vw - 32px)); box-sizing:border-box; color:#edf3fc; background:#1c2431; border:1px solid #657489; border-radius:9px; padding:16px; }
            #fs-watched-dialog::backdrop { background:#0008; }
            #fs-watched-dialog h2 { font-size:16px; margin:0 0 10px; }
            #fs-watched-dialog progress { display:block; width:100%; accent-color:#9ec8ff; }
            #fs-watched-dialog p { margin:8px 0 12px; }
            #fs-watched-dialog button { display:block; margin-inline-start:auto; color:inherit; background:#293444; border:1px solid #657489; border-radius:5px; font:inherit; padding:4px 10px; cursor:pointer; }
            #fs-watched-dialog button:focus-visible { outline:2px solid #9ec8ff; outline-offset:2px; }
            #fs-panel .fs-backup-form { display:block; }
            #fs-panel #fs-options { width:min(360px,calc(var(--fs-panel-width) - 20px)); max-height:min(72vh,calc(100vh - 100px)); }
            #fs-panel a { color:#9ec8ff; }
            #fs-backup { margin-top:10px; border-top:1px solid #657489; padding-top:8px; }
            .fs-backup-form { display:flex; align-items:center; flex-wrap:wrap; gap:8px; margin-top:8px; }
            .fs-backup-form input[type="number"] { width:65px; }
            #fs-backup-status[data-error="true"], #fs-sync-status[data-error="true"] { color:#ffd166; }
            #fs-backup-folder { overflow-wrap:anywhere; }
            #fs-panel #fs-folder-drop { display:block; width:100%; border:1px dashed #9ec8ff; border-radius:5px; padding:12px 8px; margin:8px 0; text-align:center; color:#9ec8ff; }
        `;
		document.head.append(style);
		panel = document.createElement('div'); panel.id = 'fs-panel';
		const toolbar = document.createElement('div'); toolbar.className = 'fs-toolbar'; panel.append(toolbar);
		summary = document.createElement('span'); toolbar.append(summary);
		if (thread) summary.title = `Viewing progress on page ${pageNumber}`;
		const next = button('↓', jumpToUnviewed, toolbar, 'Jump to the next unviewed area on this page. Wraps to the first unviewed area at the end.');
		next.id = 'fs-next-unseen'; next.setAttribute('aria-label', 'Next unviewed post');
		optionsPanel = document.createElement('div'); optionsPanel.id = 'fs-options'; optionsPanel.hidden = true;
		const optionsButton = button('⚙', () => setOptionsOpen(true), toolbar, 'Forum Seen settings');
		optionsButton.id = 'fs-options-toggle'; optionsButton.setAttribute('aria-label', 'Forum Seen settings');
		optionsButton.setAttribute('aria-controls', 'fs-options'); optionsButton.setAttribute('aria-expanded', 'false');
		panel.append(optionsPanel);
		const optionsHeading = document.createElement('div'); optionsHeading.className = 'fs-options-heading';
		const name = document.createElement('span'); name.textContent = 'Forum Seen'; optionsHeading.append(name);
		const collapse = button('−', () => setOptionsOpen(false), optionsHeading, 'Collapse settings');
		collapse.id = 'fs-options-collapse'; collapse.setAttribute('aria-label', collapse.title);
		optionsPanel.append(optionsHeading);
		function setOptionsOpen(open) {
			optionsPanel.hidden = !open;
			toolbar.hidden = open;
			optionsButton.setAttribute('aria-expanded', String(open));
			if (open) refreshHistorySize();
			(open ? collapse : optionsButton).focus();
		}
		panel.addEventListener('keydown', event => { if (event.key === 'Escape' && !optionsPanel.hidden) { event.stopPropagation(); setOptionsOpen(false); } });
		const filterLabel = document.createElement('label'); filterLabel.className = 'fs-display-option';
		const filterToggle = document.createElement('input'); filterToggle.type = 'checkbox';
		filterToggle.checked = watchedFiltersOnly;
		filterLabel.append(filterToggle, 'Show filters only in Watched directory'); optionsPanel.append(filterLabel);
		const applyFilterScope = value => {
			watchedFiltersOnly = value === true;
			filterToggle.checked = watchedFiltersOnly;
			refreshThreadList();
		};
		filterToggle.addEventListener('change', () => {
			if (write(WATCHED_FILTERS_ONLY_KEY, filterToggle.checked)) applyFilterScope(filterToggle.checked);
			else filterToggle.checked = watchedFiltersOnly;
		});
		GM_addValueChangeListener(WATCHED_FILTERS_ONLY_KEY, (_key, _old, value, remote) => { if (remote) applyFilterScope(value); });
		function displayOption(title, className, container = optionsPanel) {
			const label = document.createElement('label'); label.className = 'fs-display-option';
			const toggle = document.createElement('input'); toggle.type = 'checkbox';
			label.append(toggle, title); container.append(label);
			return {
				toggle,
				apply(value) {
					toggle.checked = value === true;
					document.documentElement.classList.toggle(className, toggle.checked);
				}
			};
		}
		const unreadDot = displayOption('Hide the forum’s unread dot', 'fs-hide-native-new');
		unreadDot.apply(GM_getValue(HIDE_NATIVE_NEW_KEY, false));
		unreadDot.toggle.addEventListener('change', () => {
			const enabled = unreadDot.toggle.checked;
			unreadDot.apply(write(HIDE_NATIVE_NEW_KEY, enabled) ? enabled : !enabled);
		});
		GM_addValueChangeListener(HIDE_NATIVE_NEW_KEY, (_key, _old, value, remote) => { if (remote) unreadDot.apply(value); });

		const prefixOptions = document.createElement('div'); prefixOptions.className = 'fs-prefix-options';
		const prefixChoices = [
			['outline', displayOption('Outline forum prefixes', 'fs-outline-prefixes', prefixOptions)],
			['hide', displayOption('Hide prefixes', 'fs-hide-prefixes', prefixOptions)]
		];
		const refreshPrefixDisplay = () => {
			// Hide took precedence in the old layout when both flags were enabled.
			const value = GM_getValue(PREFIX_DISPLAY_KEY, null) ?? (
				GM_getValue(HIDE_PREFIXES_KEY, false) === true ? 'hide' :
				GM_getValue(OUTLINE_PREFIXES_KEY, false) === true ? 'outline' : 'default'
			);
			for (const [mode, option] of prefixChoices) option.apply(mode === value);
		};
		refreshPrefixDisplay();
		for (const [mode, {toggle}] of prefixChoices) {
			toggle.addEventListener('change', () => {
				write(PREFIX_DISPLAY_KEY, toggle.checked ? mode : 'default');
				refreshPrefixDisplay();
			});
		}
		GM_addValueChangeListener(PREFIX_DISPLAY_KEY, (_key, _old, _value, remote) => { if (remote) refreshPrefixDisplay(); });
		optionsPanel.append(prefixOptions);
		if (thread) {
			const actions = document.createElement('div'); actions.className = 'fs-actions'; optionsPanel.append(actions);
			button('Pause tracking', event => {
				paused = !paused; event.target.textContent = paused ? 'Resume tracking' : 'Pause tracking';
				for (const p of posts.values()) p.coverage?.streak.clear();
				updateSummary();
			}, actions);
		}
		const viewing = document.createElement('details'); viewing.id = 'fs-viewing';
		const viewingHeading = document.createElement('summary'); viewingHeading.textContent = 'Viewing time'; viewing.append(viewingHeading);
		const dwellLabel = document.createElement('label'); dwellLabel.textContent = 'Time per post section (seconds): ';
		const dwellInput = document.createElement('input'); dwellInput.id = 'fs-dwell'; dwellInput.type = 'number';
		dwellInput.min = '0.1'; dwellInput.max = '60'; dwellInput.step = '0.1'; dwellInput.required = true; dwellInput.value = dwellMs / 1000;
		dwellInput.style.width = '75px'; dwellLabel.append(dwellInput); viewing.append(dwellLabel);
		const dwellNotice = document.createElement('p'); dwellNotice.className = 'fs-muted'; dwellNotice.setAttribute('role', 'status');
		dwellNotice.textContent = 'Each section must stay visible for this long. Changes save immediately. Viewed posts keep their mark.';
		viewing.append(dwellNotice); optionsPanel.append(viewing);
		dwellInput.addEventListener('change', () => {
			if (!dwellInput.reportValidity()) return;
			try {
				const seconds = dwellInput.valueAsNumber;
				GM_setValue(DWELL_KEY, seconds); applyDwell(seconds);
				dwellNotice.textContent = `Saved. Each post section needs ${seconds} s of viewing time.`;
			} catch (error) { dwellNotice.textContent = `Could not save: ${error.message}`; }
		});
		GM_addValueChangeListener(DWELL_KEY, (_key, _old, value, remote) => {
			if (remote && Number.isFinite(value) && value >= 0.1 && value <= 60) { applyDwell(value); dwellInput.value = value; }
		});
		if (watchedIndexKey) installWatchedScan(optionsPanel);
		const transfer = document.createElement('details'); transfer.id = 'fs-transfer';
		const transferHeading = document.createElement('summary'); transferHeading.textContent = 'Import and export history'; transfer.append(transferHeading);
		button('Export', exportData, transfer);
		button('Import', () => importInput.click(), transfer);
		const transferNote = document.createElement('p'); transferNote.className = 'fs-muted'; transferNote.textContent = 'Export saves your history as JSON. Import merges a file with your current viewing history.'; transfer.append(transferNote);
		importInput = document.createElement('input'); importInput.type = 'file'; importInput.accept = '.json,application/json';
		importInput.hidden = true; importInput.addEventListener('change', () => importData(importInput.files[0])); optionsPanel.append(importInput);
		if (previousResume?.at > (threadMark?.resetAt || 0) && safeResume(previousResume.url)) {
			resumeLink = document.createElement('a'); resumeLink.textContent = 'Resume from your last visit';
			resumeLink.href = previousResume.url; const resumeRow = document.createElement('p'); resumeRow.append(resumeLink); optionsPanel.append(resumeRow);
		}
		const note = document.createElement('p');
		note.textContent = '○ Unviewed · ◐ Partial · ✓ Viewed · 🔒 Locked. Click a mark to change it. Ctrl+click toggles automatic tracking for that post. Set the delay under Viewing time. Videos, links and hidden content are outside the viewing check. Export your local history to keep a copy.';
		const help = document.createElement('details'); help.id = 'fs-help';
		const helpHeading = document.createElement('summary'); helpHeading.textContent = 'How viewing marks work'; help.append(helpHeading, note);
		optionsPanel.append(transfer, help); document.body.append(panel);
		if (!thread) next.hidden = true;
	}

	function installWatchedScan(optionsPanel) {
		const section = document.createElement('details');
		section.innerHTML = `<summary>Watched list</summary>
            <p class="fs-muted">When you first install Forum Seen, scan Watched so links inside posts can show which threads you watch and your viewing status.</p>
            <div class="fs-schedule"><label for="fs-watched-interval">Seconds between pages</label>
            <input id="fs-watched-interval" type="number" min="0.1" max="60" step="0.1" required></div>`;
		optionsPanel.append(section);
		const interval = section.querySelector('input');
		interval.value = GM_getValue(WATCHED_SCAN_INTERVAL_KEY, 2.5);
		const dialog = document.createElement('dialog'); dialog.id = 'fs-watched-dialog';
		dialog.setAttribute('aria-labelledby', 'fs-watched-title');
		dialog.innerHTML = '<h2 id="fs-watched-title">Scan Watched list</h2><progress aria-label="Watched pages scanned"></progress><p role="status"></p>';
		const progress = dialog.querySelector('progress'), status = dialog.querySelector('[role=status]');
		let controller;
		dialog.addEventListener('cancel', () => controller?.abort());
		const close = button('Cancel', () => { controller?.abort(); dialog.close(); }, dialog);
		document.body.append(dialog);
		const start = button('Scan Watched', async () => {
			if (controller || !interval.reportValidity()) return;
			const seconds = interval.valueAsNumber;
			const scan = new AbortController();
			controller = scan;
			start.disabled = true;
			close.textContent = 'Cancel';
			progress.removeAttribute('value');
			status.textContent = 'Starting scan…';
			dialog.showModal();
			try {
				GM_setValue(WATCHED_SCAN_INTERVAL_KEY, seconds);
				const index = await scanWatchedIndex({
					intervalMs:Math.round(seconds * 1000), signal:scan.signal,
					onProgress(pages, total, threads) {
						if (total) { progress.max = total; progress.value = pages; }
						else progress.removeAttribute('value');
						status.textContent = total
							? `Page ${pages} of ${total} · ${threads} threads found`
						: `${pages} pages scanned · ${threads} threads found`;
					}
				});
				status.textContent = `Watched list saved. Scanned ${index.pages} pages and found ${index.ids.length} threads. You can close this window.`;
			} catch (error) {
				if (!scan.signal.aborted) {
					progress.removeAttribute('value');
					status.textContent = `Could not scan Watched. ${error.message}`;
				}
			} finally {
				controller = null;
				start.disabled = false;
				close.textContent = 'Close';
			}
		}, section.querySelector('.fs-schedule'));
	}

	function jumpToUnviewed() {
		const minimumTop = 80;
		const top = Math.max(minimumTop, viewportBounds().top + 8);
		let target;
		for (const p of posts.values()) {
			const state = postState(p);
			if (state === 'seen') continue;
			let anchor = p.el, offset = 0;
			if (state === 'partial') {
				const bounds = p.body.getBoundingClientRect();
				if (bounds.height > 0 && postShape(p.body, bounds) === p.record.shape) {
					const [firstRange] = mergeRanges(p.record.ranges);
					const gap = firstRange?.[0] === 0 ? (firstRange[1] + 1) * STEP : 0;
					if (gap < bounds.height) { anchor = p.body; offset = gap; }
				}
			}
			const candidate = { post:p.el, anchor, offset };
			if (anchor.getBoundingClientRect().top + offset > top + 1) {
				target = candidate;
				break;
			}
			target ??= candidate;
		}
		if (target) landAtPost(target.post, {minimumTop, anchor:target.anchor, offset:target.offset});
	}

	function landAtPost(post, {minimumTop = 0, initialNavigation = false, anchor = post, offset = 0} = {}) {
		stopHoldingPost();
		const top = Math.max(minimumTop, viewportBounds().top + 8);
		const targetTop = () => anchor.getBoundingClientRect().top + offset;
		scrollBy({top:targetTop() - top, behavior:'instant'});
		const stickyTop = Math.max(minimumTop, viewportBounds().top + 8);
		if (stickyTop > top) scrollBy({top:targetTop() - stickyTop, behavior:'instant'});

		const anchorTop = targetTop();
		let lastScroll = scrollY, documentTop = anchorTop + lastScroll;
		const controller = new AbortController();
		const {signal} = controller;
		const observer = new ResizeObserver(keepPosition);
		let settling = initialNavigation && document.readyState !== 'complete';
		stopHoldingPost = stop;

		function stop() {
			controller.abort(); observer.disconnect();
			stopHoldingPost = () => {};
		}

		function keepPosition() {
			if (signal.aborted) return;
			if (!anchor.isConnected) { stop(); return; }
			const y = scrollY, currentTop = targetTop();
			const newDocumentTop = currentTop + y;
			if (Math.abs(newDocumentTop - documentTop) <= 1) {
				if (Math.abs(y - lastScroll) <= 1) return;
				if (!settling) { stop(); return; }
			}
			documentTop = newDocumentTop;
			if (Math.abs(currentTop - anchorTop) > 1) scrollBy({top:currentTop - anchorTop, behavior:'instant'});
			lastScroll = scrollY;
		}

		// The browser can still perform its initial fragment scroll during page load.
		if (settling) window.addEventListener('load', () => requestAnimationFrame(() => {
			keepPosition();
			settling = false;
		}), {once:true, signal});
		observer.observe(document.body, {box:'border-box'});
		for (const earlier of document.querySelectorAll('article.js-post')) {
			if (earlier === post) break;
			observer.observe(earlier, {box:'border-box'});
		}
		window.addEventListener('scroll', keepPosition, {passive:true, signal});
		for (const event of ['wheel', 'touchmove', 'pagehide']) {
			window.addEventListener(event, stop, {capture:true, passive:true, signal});
		}
		window.addEventListener('pointerdown', event => {
			if (event.button === 1) stop();
		}, {capture:true, passive:true, signal});
		window.addEventListener('keydown', event => {
			if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) stop();
		}, {capture:true, signal});
	}

	function landAtPostHash(initialNavigation = false) {
		const id = location.hash.match(/^#(?:js-)?post-(\d+)$/)?.[1];
		const post = id && document.querySelector(`article.js-post[data-content="post-${id}"]`);
		if (post) landAtPost(post, {initialNavigation});
		else stopHoldingPost();
	}

	// Only the on-screen portion is counted. Sticky bars and our panel reduce the usable viewport.
	function viewportBounds() {
		let top = 0, bottom = innerHeight;
		for (const el of document.querySelectorAll('.p-navSticky, .p-header, .p-nav, .p-sectionLinks, #fs-panel')) {
			const r = el.getBoundingClientRect(), pos = getComputedStyle(el).position;
			if (!['fixed', 'sticky'].includes(pos) || r.height <= 0 || r.bottom <= 0 || r.top >= innerHeight) continue;
			if (r.top <= 1) top = Math.max(top, r.bottom);
			else if (r.bottom >= innerHeight - 24) bottom = Math.min(bottom, r.top);
		}
		return { top, bottom };
	}
	function postShape(body, bounds) {
		const signature = hash(body.textContent + [...body.querySelectorAll('img,iframe,video')].map(e => e.getAttribute('src') || e.getAttribute('data-src') || '').join('|'));
		return `${Math.round(bounds.width)}:${Math.round(bounds.height)}:${signature}`;
	}
	function tick() {
		const now = performance.now(), elapsed = now - lastTick;
		const jumped = Math.abs(scrollY - lastY) > 100;
		lastTick = now; lastY = scrollY;
		if (paused || failed || document.visibilityState !== 'visible' || !document.hasFocus()) {
			for (const p of posts.values()) p.coverage?.streak.clear();
			return;
		}
		const { top, bottom } = viewportBounds();
		let resume = null;
		for (const p of posts.values()) {
			const r = p.body.getBoundingClientRect();
			if (!r.height || !r.width || r.bottom <= top || r.top >= bottom || r.left < -2 || r.right > innerWidth + 2) {
				p.coverage?.streak.clear(); continue;
			}
			if (!resume) resume = p;
			if (postState(p) === 'seen' || isFrozen(p.record)) continue;
			const shape = postShape(p.body, r);
			if (p.shape !== shape) {
				p.shape = shape;
				const stored = readCurrentPost(p.key);
				p.coverage = new Coverage(r.height, stored?.shape === shape ? stored.ranges : [], dwellMs);
				paint(p);
			}
			const blocked = [];
			// Do not count unloaded pictures, but ignore pictures hidden inside collapsed quotes/spoilers.
			for (const img of p.body.querySelectorAll('img')) {
				if (img.complete) continue;
				let ir = img.getBoundingClientRect(), a = ir.top, b = ir.bottom;
				for (let parent = img.parentElement; parent && parent !== p.body; parent = parent.parentElement) {
					if (getComputedStyle(parent).overflowY !== 'visible') {
						const pr = parent.getBoundingClientRect(); a = Math.max(a, pr.top); b = Math.min(b, pr.bottom);
					}
				}
				if (b > a) blocked.push([a - r.top, b - r.top]);
			}
			// A lightbox, modal or other overlay must not accrue viewing of the post behind it.
			for (let i = 0; i < p.coverage.count; i++) {
				const a = i * STEP, b = Math.min(r.height, a + STEP), y = r.top + (a + b) / 2;
				if (y < top || y >= bottom || p.coverage.seen.has(i)) continue;
				if ([r.left + 2, (r.left + r.right) / 2, r.right - 2].some(x => {
					const hit = document.elementFromPoint(x, y);
					return !hit || !p.body.contains(hit);
				})) blocked.push([a, b]);
			}
			if (!p.coverage.sample(Math.max(0, top - r.top), Math.min(r.height, bottom - r.top), jumped ? 0 : elapsed, blocked)) continue;
			const current = readCurrentPost(p.key);
			if (isFrozen(current) || current?.state === 'seen') {
				p.record = current; paint(p); continue;
			}
			// Each post has its own key: viewing another post in another tab cannot overwrite it.
			if (current?.shape === shape) {
				p.coverage.include(current.ranges);
			}
			const version = editVersion(current);
			const record = p.coverage.complete ? { state: 'seen', at: Date.now(), ...version }
			: { state: 'partial', shape, ranges: p.coverage.ranges(), at: Date.now(), ...version };
			if (threadMark?.resetAt) record.resetAt = threadMark.resetAt;
			if (writePost(p.key, record)) { p.record = record; paint(p); }
		}
		if (resume && !jumped && now - resumeAt > 3000) {
			write(resumeKey, { id: resume.id, url: `${pageURL.href}#post-${resume.id}`, at: Date.now() }); resumeAt = now;
		}
		updateSummary();
	}

	function tagCatalog(records) {
		const names = new Map();
		for (const key of records ? Object.keys(records) : GM_listValues()) {
			if (!key.startsWith(THREAD_TAGS)) continue;
			const record = records ? records[key] : GM_getValue(key, null);
			for (const name of record?.names || []) names.set(name.toLowerCase(), name);
		}
		return new Map([...names].sort(([, a], [, b]) => a.localeCompare(b, 'ru')));
	}

	function renderTagButton(title, id, threadName, assigned) {
		let edit = title.querySelector('.fs-thread-tags');
		if (!edit) {
			edit = button('', () => openTagEditor(id, threadName()), title);
			edit.className = 'fs-thread-tags';
			if (title.classList.contains('fs-search-result-title')) title.querySelector('.fs-thread-marks').before(edit);
		}
		const signature = JSON.stringify(assigned);
		if (edit.dataset.tags === signature) return;
		const chips = assigned.map(name => {
			const chip = document.createElement('span');
			chip.className = 'fs-tag-chip'; chip.textContent = name; return chip;
		});
		if (!chips.length) {
			const add = document.createElement('span'); add.className = 'fs-tag-add'; add.textContent = '+';
			chips.push(add);
		}
		edit.replaceChildren(...chips);
		edit.dataset.tags = signature;
		edit.title = assigned.length ? 'Add or edit personal tags' : 'Add personal tags';
		edit.setAttribute('aria-label', assigned.length ? `${edit.title}: ${assigned.join(', ')}` : edit.title);
	}

	function installTagEditor() {
		const style = document.createElement('style');
		style.textContent = `
            #fs-tag-editor { color:#edf3fc; background:#1c2431; border:1px solid #657489; border-radius:7px; width:min(420px, calc(100vw - 32px)); box-sizing:border-box; padding:16px; }
            #fs-tag-editor::backdrop { background:#0008; }
            #fs-tag-editor h2, #fs-tag-editor p { margin:0 0 10px; }
            #fs-tag-editor label, #fs-tag-editor textarea { display:block; width:100%; box-sizing:border-box; }
            #fs-tag-editor textarea { margin:6px 0 10px; resize:vertical; }
            #fs-tag-editor textarea, #fs-tag-editor button { color:inherit; background:#293444; border:1px solid #657489; border-radius:5px; padding:4px 7px; font:inherit; }
            #fs-tag-editor #fs-tag-suggestions, #fs-tag-editor .fs-tag-actions { display:flex; flex-wrap:wrap; gap:6px; }
            #fs-tag-suggestions { max-height:25vh; overflow:auto; margin-bottom:12px; }
            #fs-tag-editor button[aria-pressed="true"] { border-color:#9ec8ff; color:#9ec8ff; }
            #fs-tag-editor .fs-tag-actions { justify-content:flex-end; }
            #fs-tag-error { color:#ffd166; }
            .fs-thread-tags { display:inline-flex; flex-wrap:wrap; align-items:center; gap:4px; max-width:100%; margin-inline-start:6px; padding:0; border:0; background:none; color:inherit; font:normal 12px/1.4 sans-serif; vertical-align:middle; cursor:pointer; text-align:start; }
            .p-title-value > .fs-thread-tags { max-width:calc(100% - 6px); }
            .fs-tag-chip, .fs-tag-add { border:1px solid #657489; border-radius:5px; padding:2px 7px; max-width:100%; box-sizing:border-box; overflow-wrap:anywhere; }
            .fs-tag-chip { color:#c1cedd; background:#7896bf19; }
            .fs-tag-add { color:#a2a9b4; border-color:transparent; }
            .fs-thread-tags:hover .fs-tag-add, .fs-thread-tags:hover .fs-tag-chip { border-color:#9ec8ff; }
            .fs-thread-tags:focus-visible { outline:2px solid #9ec8ff; outline-offset:2px; }
        `;
		document.head.append(style);

		const editor = document.createElement('dialog'); editor.id = 'fs-tag-editor';
		editor.setAttribute('aria-labelledby', 'fs-tag-editor-title');
		editor.innerHTML = `<form><h2 id="fs-tag-editor-title">Personal tags</h2><p id="fs-tag-thread-name"></p>
            <label for="fs-tag-names">Comma-separated tags</label><textarea id="fs-tag-names" rows="2" placeholder="Favorites, Archive" autofocus></textarea>
            <div id="fs-tag-suggestions" aria-label="Existing tags"></div><p id="fs-tag-error" role="alert" hidden></p>
            <div class="fs-tag-actions"><button type="button" id="fs-tag-cancel">Cancel</button><button type="submit">Save</button></div></form>`;
		document.body.append(editor);
		const input = editor.querySelector('textarea');
		const suggestions = editor.querySelector('#fs-tag-suggestions');
		const error = editor.querySelector('#fs-tag-error');
		let editingId;

		function updateSuggestions() {
			const selected = tagNames(input.value);
			for (const item of suggestions.children) item.setAttribute('aria-pressed', String(selected.has(item.dataset.tag)));
		}

		input.addEventListener('input', updateSuggestions);
		editor.querySelector('#fs-tag-cancel').addEventListener('click', () => editor.close());
		editor.querySelector('form').addEventListener('submit', event => {
			event.preventDefault();
			const names = [...tagNames(input.value).values()];
			if (names.length > MAX_THREAD_TAGS || names.some(name => name.length > MAX_TAG_LENGTH)) {
				error.textContent = `Use up to ${MAX_THREAD_TAGS} tags per thread and ${MAX_TAG_LENGTH} characters per tag.`;
				error.hidden = false;
				return;
			}
			const key = THREAD_TAGS + editingId, old = GM_getValue(key, null);
			if (JSON.stringify(names) !== JSON.stringify(old?.names || [])) {
				if (!write(key, { at: Math.max(Date.now(), (old?.at || 0) + 1), names })) {
					error.textContent = 'Could not save the tags.'; error.hidden = false; return;
				}
			}
			editor.close();
			refreshThreadList(); refreshThreadTags();
			if (document.activeElement === document.body) document.querySelector('#fs-tag-choices input')?.focus();
		});

		return (id, threadName) => {
			editingId = id;
			editor.querySelector('#fs-tag-thread-name').textContent = threadName;
			input.value = (GM_getValue(THREAD_TAGS + id, null)?.names || []).join(', ');
			error.hidden = true;
			suggestions.replaceChildren();
			for (const [key, name] of tagCatalog()) {
				const item = button(name, () => {
					const selected = tagNames(input.value);
					if (selected.has(key)) selected.delete(key);
					else selected.set(key, name);
					input.value = [...selected.values()].join(', ');
					updateSuggestions();
				}, suggestions);
				item.dataset.tag = key;
			}
			updateSuggestions();
			editor.showModal();
		};
	}

	function installThreadFilters(style) {
		style.textContent += `
            #fs-tag-toolbar { --fs-tag-row-height:22px; display:flex; align-items:flex-start; gap:6px; padding:3px 8px; font:normal 13px/1.35 sans-serif; }
            #fs-tag-toolbar[hidden], #fs-tag-toolbar > [hidden], #fs-tag-filters > [hidden] { display:none; }
            #fs-tag-toolbar [role="status"] { flex:none; padding-top:3px; color:#a2a9b4; font-size:12px; white-space:nowrap; }
            #fs-tag-filters { display:flex; align-items:flex-start; flex:1; min-width:0; gap:6px; }
            #fs-status-filters { display:flex; flex-wrap:wrap; justify-content:flex-end; gap:4px; min-width:0; margin-inline-start:auto; padding-inline-start:6px; border-inline-start:1px solid #65748966; }
            #fs-tag-filters[hidden] + #fs-status-filters { border-inline-start:0; }
            #fs-status-filters .fs-tag-filter-row { background:#65748935; }
            #fs-status-filters svg, #fs-status-filters svg * { fill:none!important; }
            #fs-status-filters svg { display:block; width:15px; height:15px; }
            #fs-status-filters .fs-filter-seen { color:#73e2a4; }
            #fs-status-filters .fs-filter-new { color:#9ec8ff; }
            @media (max-width:540px) {
                #fs-tag-toolbar { flex-wrap:wrap; }
                #fs-tag-filters { flex-basis:100%; }
                #fs-status-filters { padding-inline-start:0; border-inline-start:0; }
            }
            #fs-tag-choices { position:relative; flex:1; min-width:0; display:flex; flex-wrap:wrap; gap:4px 6px; align-content:flex-start; max-height:var(--fs-tag-row-height); overflow:clip; }
            #fs-tag-choices[data-expanded="true"] { max-height:45vh; overflow:auto; }
            .fs-tag-filter-row { flex:none; max-width:100%; box-sizing:border-box; display:grid; grid-template-columns:minmax(0, 1fr) auto auto; align-items:center; gap:2px; height:var(--fs-tag-row-height); padding:0 2px 0 6px; border-radius:5px; background:#7896bf19; }
            .fs-tag-filter-row > span { overflow:hidden; text-overflow:ellipsis; white-space:nowrap; font:inherit; }
            .fs-tag-filter-row[inert] { visibility:hidden; }
            #fs-tag-overflow, #fs-tag-reset { flex:none; width:20px; height:20px; margin-top:1px; padding:0; box-sizing:border-box; color:inherit; background:none; border:1px solid #657489; border-radius:5px; font:inherit; cursor:pointer; }
            .fs-tag-flag { display:grid; place-items:center; width:18px; height:20px; font:inherit; cursor:pointer; }
            .fs-tag-flag input, .fs-tag-flag span { grid-area:1 / 1; transform:translateY(-1px); }
            .fs-tag-flag input { appearance:none; width:12px; height:12px; box-sizing:border-box; margin:0; padding:0; border:1px solid #657489; border-radius:2px; background:#293444; font:inherit; cursor:pointer; }
            .fs-tag-flag span { color:#b4bfce; font-size:11px; line-height:1; pointer-events:none; }
            .fs-tag-flag.fs-tag-exclude span { color:#f1a3a3; }
            .fs-tag-flag input:checked { border-color:#9ec8ff; background:#9ec8ff; }
            .fs-tag-flag.fs-tag-exclude input:checked { border-color:#f1a3a3; background:#f1a3a3; }
            .fs-tag-flag input:checked + span { color:#18202c; }
            .fs-tag-flag.fs-tag-exclude input:checked + span { color:#632626; }
            #fs-tag-toolbar :focus-visible { outline:2px solid #9ec8ff; outline-offset:2px; }
            #fs-tag-choices input:focus-visible { outline-offset:0; }
            .fs-tag-hidden { display:none!important; }
        `;

		const toolbar = document.createElement('div'); toolbar.id = 'fs-tag-toolbar';
		const tagsGroup = document.createElement('div'); tagsGroup.id = 'fs-tag-filters'; toolbar.append(tagsGroup);
		tagsGroup.setAttribute('role', 'group'); tagsGroup.setAttribute('aria-label', 'Tag filters');
		const choices = document.createElement('div'); choices.id = 'fs-tag-choices'; tagsGroup.append(choices);
		let expanded = false;
		const overflow = button('⌄', () => { expanded = !expanded; layoutTags(); }, tagsGroup);
		overflow.id = 'fs-tag-overflow'; overflow.hidden = true;
		overflow.setAttribute('aria-controls', choices.id);
		const statusGroup = document.createElement('div'); statusGroup.id = 'fs-status-filters'; toolbar.append(statusGroup);
		statusGroup.setAttribute('role', 'group'); statusGroup.setAttribute('aria-label', 'Status filters');
		const statusFilters = [
			['seen', 'Last post viewed', '✓', ({state}) => state.lastViewed],
			['unseen', 'Unviewed threads', UNSEEN_EYE, ({state, watched}) => showsUnviewedEye(state, watched)],
			['new', 'NEW', 'NEW', ({state, watched}) => showsThreadNew(state, watched)]
		].map(([key, name, marker, matches]) => {
			const icon = document.createElement('span'); icon.className = `fs-filter-${key}`;
			if (key === 'unseen') icon.innerHTML = marker;
			else icon.textContent = marker;
			return {key, matches, ...addFilter(statusGroup, key, name, icon, 'statuses')};
		});
		const count = document.createElement('span'); count.setAttribute('role', 'status'); count.hidden = true; toolbar.append(count);
		const reset = button('↺', () => {
			const {tags, statuses} = filterSelection();
			if (tags.length || statuses.length) saveFilterSelection({tags:[], statuses:[]});
			refreshThreadList();
			(choices.querySelector('input') || statusGroup.querySelector('input'))?.focus();
		}, toolbar, 'Reset filters');
		reset.id = 'fs-tag-reset'; reset.setAttribute('aria-label', reset.title);
		reset.hidden = true;

		function layoutTags() {
			if (!toolbar.isConnected || toolbar.hidden || tagsGroup.hidden) return;
			const tags = [...choices.children];
			const gap = Number.parseFloat(getComputedStyle(choices).columnGap);
			const fullWidth = tags.reduce((width, tag) => width + tag.getBoundingClientRect().width, 0) + gap * (tags.length - 1);
			// Measure against the space available before reserving room for the arrow.
			const arrowWidth = overflow.hidden ? 0 : overflow.offsetWidth + gap;
			const fits = fullWidth <= choices.getBoundingClientRect().width + arrowWidth + 0.01;
			if (fits) expanded = false;
			if (fits && document.activeElement === overflow) choices.querySelector('input')?.focus();
			overflow.hidden = fits;
			overflow.textContent = expanded ? '⌃' : '⌄';
			overflow.setAttribute('aria-expanded', String(expanded));
			overflow.title = expanded ? 'Collapse tags' : 'Show more tags';
			overflow.setAttribute('aria-label', overflow.title);
			choices.dataset.expanded = String(expanded);
			const top = tags[0]?.offsetTop;
			for (const tag of tags) {
				const clipped = !expanded && tag.offsetTop !== top;
				if (clipped && tag.contains(document.activeElement)) overflow.focus();
				tag.inert = clipped;
			}
		}
		const tagResize = new ResizeObserver(layoutTags);
		tagResize.observe(toolbar);
		GM_addValueChangeListener(FILTER_SELECTION_KEY, (_key, _old, _value, remote) => { if (remote) refreshThreadList(); });
		const disabledByFilter = new WeakSet();

		function addFilter(group, key, name, caption, type) {
			const row = document.createElement('div'); row.className = 'fs-tag-filter-row';
			caption.title = name; row.append(caption); group.append(row);
			return {
				show: addFlag(row, key, name, 'include', '✓', 'Show', type),
				hide: addFlag(row, key, name, 'exclude', '×', 'Hide', type)
			};
		}

		function addFlag(row, key, name, mode, glyph, action, type) {
			const label = document.createElement('label'); label.className = `fs-tag-flag fs-tag-${mode}`;
			label.title = `${action}: ${name}`;
			const checkbox = document.createElement('input'); checkbox.type = 'checkbox';
			checkbox.setAttribute('aria-label', label.title);
			const icon = document.createElement('span'); icon.textContent = glyph; icon.setAttribute('aria-hidden', 'true');
			label.append(checkbox, icon); row.append(label);
			checkbox.addEventListener('change', () => {
				const settings = new Map(filterSelection()[type]);
				if (checkbox.checked) settings.set(key, mode);
				else if (settings.get(key) === mode) settings.delete(key);
				saveFilterSelection({[type]:[...settings]});
				refreshThreadList();
			});
			return checkbox;
		}

		function filteredOut(matched, hasInclude) {
			return matched.includes('exclude') || (hasInclude && !matched.includes('include'));
		}

		let filterSignature;
		const flags = new Map();
		return (records, rows) => {
			const catalog = tagCatalog(records);
			if (!toolbar.isConnected && rows.length) {
				const first = rows[0].row;
				const container = first.closest('.structItemContainer') || (first.matches('.block-row') && first.closest('.block-body')) || first;
				container.before(toolbar);
			}
			const filtersActive = watchedList || !watchedFiltersOnly;
			toolbar.hidden = !rows.length || !filtersActive;
			const {tags, statuses} = filterSelection();
			const modes = new Map(filtersActive ? tags.filter(([key]) => catalog.has(key)) : []);
			const statusModes = new Map(filtersActive ? statuses : []);
			const included = [...modes.values()].includes('include');
			const statusIncluded = [...statusModes.values()].includes('include');
			const hasFilters = modes.size > 0 || statusModes.size > 0;
			tagsGroup.hidden = !catalog.size;
			const signature = JSON.stringify([...catalog]);
			if (filterSignature !== signature) {
				choices.replaceChildren();
				flags.clear();
				for (const [key, name] of catalog) {
					const text = document.createElement('span'); text.textContent = name;
					flags.set(key, addFilter(choices, key, name, text, 'tags'));
				}
				filterSignature = signature;
			}
			for (const [key, {show, hide}] of flags) {
				show.checked = modes.get(key) === 'include';
				hide.checked = modes.get(key) === 'exclude';
			}
			for (const {key, show, hide} of statusFilters) {
				show.checked = statusModes.get(key) === 'include';
				hide.checked = statusModes.get(key) === 'exclude';
			}
			reset.hidden = !hasFilters;
			let shown = 0;
			for (const item of rows) {
				const {row, title, link, id} = item;
				const assigned = records[THREAD_TAGS + id]?.names || [];
				renderTagButton(title, id, () => link.textContent.trim(), assigned);
				const tagMatches = assigned.map(name => modes.get(name.toLowerCase()));
				const statusMatches = statusFilters.filter(({matches}) => matches(item)).map(({key}) => statusModes.get(key));
				const hidden = filteredOut(tagMatches, included) || filteredOut(statusMatches, statusIncluded);
				row.classList.toggle('fs-tag-hidden', hidden);
				for (const checkbox of row.querySelectorAll('input[name="thread_ids[]"]')) {
					if (hidden && !checkbox.disabled) { checkbox.disabled = true; disabledByFilter.add(checkbox); }
					if (!hidden && disabledByFilter.has(checkbox)) { checkbox.disabled = false; disabledByFilter.delete(checkbox); }
				}
				if (!hidden) shown++;
			}
			count.hidden = !hasFilters;
			const countText = `${shown} / ${rows.length}`;
			if (count.textContent !== countText) {
				count.textContent = countText;
				count.setAttribute('aria-label', `Threads on this page: ${shown} of ${rows.length}`);
			}
			layoutTags();
		};
	}

	function showsThreadNew(state, watched) {
		return watched && state.newSinceVisit && (watchedList || searchList || Boolean(thread) || state.newAfterId !== null);
	}

	function showsUnviewedEye(state, watched) {
		return !state.hasProgress || (watched && (watchedList || searchList || thread) && !state.lastViewed && !showsThreadNew(state, watched));
	}

	function viewingMarksNeedWatched(state, estimate) {
		return state.hasProgress && (searchList || state.lastViewed || showsThreadNew(state, true) || (state.percent === null && !estimate));
	}

	function renderThreadMarks(marks, state, estimate, newHref, watched, inThreadHeader = false) {
		const showWithoutProgress = watchedList || (searchList || inThreadHeader) && watched;
		if ((!state.hasProgress && !showWithoutProgress) || (!watched && state.percent === null && !estimate)) {
			if (marks.hasChildNodes()) marks.replaceChildren();
			delete marks.dataset.signature;
			return;
		}
		const showNew = showsThreadNew(state, watched);
		const showEye = showsUnviewedEye(state, watched);
		const signature = JSON.stringify([state.hasProgress, state.seenCount, state.total, state.percent,
										  state.complete, state.lastViewed, state.marked, watched, showNew, showEye, state.observedAt, estimate, newHref]);
		if (marks.dataset.signature === signature) return;
		const parts = [];
		if (showNew) {
			const badge = document.createElement(newHref ? 'a' : 'span'); badge.textContent = 'NEW';
			badge.className = newHref ? 'fs-thread-new' : 'fs-thread-ghost';
			if (newHref) {
				badge.href = newHref;
				badge.addEventListener('click', event => event.stopPropagation());
				badge.title = 'Go to the first post after the last viewed post';
			} else badge.title = 'Unviewed replies published since Forum Seen started tracking.';
			parts.push(badge);
		}
		const progress = document.createElement('span'); progress.className = 'fs-thread-progress';
		if (!state.hasProgress) {
			progress.innerHTML = UNSEEN_EYE;
			progress.title = 'No views recorded by Forum Seen';
		} else if (watched && state.complete) {
			progress.textContent = '✓'; progress.classList.add('fs-complete');
			progress.title = `Thread fully viewed${state.observedAt ? ' according to saved history' : ''}. ${state.seenCount} viewing marks recorded for ${state.total} posts.`;
		} else {
			if (state.percent !== null) progress.textContent = `${state.observedAt ? '≈' : ''}${state.percent}%`;
			else progress.textContent = estimate ? `≈${estimate.percent}%` : '—%';
			progress.title = `Posts fully viewed: ${state.seenCount} of ${state.total ?? 'an unknown total'}. The count includes all pages. Deleted posts may inflate the percentage.`;
			if (estimate) progress.title += ` ${estimate.hint}`;
			if (watched && state.lastViewed) {
				const check = document.createElement('span'); check.className = 'fs-thread-last'; check.textContent = '✓';
				check.title = state.observedAt ? 'Last known post viewed' : 'Current last post viewed'; progress.append(check);
			}
			if (showEye) {
				progress.insertAdjacentHTML('beforeend', UNSEEN_EYE);
				progress.title += ' Last post unviewed.';
			}
		}
		const observedAt = state.observedAt || estimate?.observedAt;
		if (observedAt) progress.title += ` Data recorded on ${new Date(observedAt).toLocaleDateString('en-US')}.`;
		if (state.marked) progress.title += ' Includes the whole-thread mark.';
		progress.setAttribute('role', 'img'); progress.setAttribute('aria-label', progress.title); parts.push(progress);
		marks.replaceChildren(...parts);
		marks.dataset.signature = signature;
	}

	function installThreadList() {
		const style = document.createElement('style');
		document.head.append(style);
		const checkedAnchors = new Set();
		let anchorQueue = Promise.resolve();
		style.textContent = `
            .fs-search-result-title { display:flex; align-items:flex-start; gap:6px; }
            .fs-search-result-title > a { min-width:0; overflow-wrap:anywhere; }
            .fs-search-result-title > .fs-thread-tags { margin-inline-start:0; }
            .fs-search-result-title > .fs-thread-marks { float:none; flex:none; margin:0; margin-inline-start:auto; }
            .fs-hide-prefixes :is(${listTitle}) :is(.labelLink, .label, .label-append) { display:none!important; }
            @supports (background-clip: border-area) {
                .fs-outline-prefixes :is(${listTitle}) .label {
                    background-origin:border-box!important;
                    background-clip:border-area!important;
                    border:1px solid color-mix(in srgb, currentColor 24%, transparent)!important;
                    color:inherit!important;
                    -webkit-text-fill-color:currentColor!important;
                    text-shadow:none!important;
                    box-shadow:none!important;
                }
            }
        `;
		const refreshFilters = installThreadFilters(style);
		const restoreTail = (id, latestAt, total, url, lastSeenId) => {
			const check = `tail:${id}:${latestAt}:${total}:${lastSeenId}`;
			if (checkedAnchors.has(check)) return;
			checkedAnchors.add(check);
			anchorQueue = anchorQueue.then(async () => {
				try {
					const {doc, url: page} = await fetchThreadPage(url, id);
					const inventory = pageInventory(doc, page);
					const last = inventory.ids.at(-1);
					if (!last) throw new Error('Could not find the last post');
					const publishedAt = inventory.dates[last], position = inventory.positions[last];
					if (!(publishedAt > 0 && position > 0)) throw new Error('The last post is missing a date or position');
					const key = `${PREFIX}tail:${id}`;
					const end = {at:inventory.at, id:last, latestAt:publishedAt, total:position};
					const previous = GM_getValue(key, null);
					if (previous && previous.id !== end.id && rememberViewedEnd(id, previous) === false) return;
					if (lastSeenId) {
						const view = read(`${PREFIX}post:${id}:${lastSeenId}`);
						const recovered = view?.state === 'seen' ? recoverViewedEnd([inventory], lastSeenId, view.at) : null;
						if (recovered && rememberViewedEnd(id, recovered) === false) return;
						end.checkedAfter = lastSeenId;
					}
					if (write(key, end)) refreshThreadList();
				} catch (error) { console.warn('Forum Seen: could not verify the last post', id, error.message); }
			});
		};
		const restoreAnchor = (id, post, lastPage) => {
			const key = `${PREFIX}anchor:${id}:${post}`;
			if (checkedAnchors.has(key)) return;
			checkedAnchors.add(key);
			anchorQueue = anchorQueue.then(async () => {
				try {
					let metadata;
					try {
						const {doc} = await fetchThreadPage(new URL(`/posts/${post}/`, location.origin), id);
						const el = doc.querySelector(`article.js-post[data-content="post-${post}"]`);
						if (el) {
							const { publishedAt, position } = postMetadata(el);
							if (publishedAt > 0 && Number.isSafeInteger(position) && position > 0) metadata = { publishedAt, position };
						}
					} catch { /* A deleted post has no redirect; inspect the current tail instead. */ }
					if (!metadata) {
						const {doc} = await fetchThreadPage(lastPage, id);
						const ids = [...doc.querySelectorAll('article.js-post[data-content^="post-"]')].map(el => el.dataset.content.slice(5)).filter(value => /^\d+$/.test(value));
						if (!ids.length) throw new Error('No post data found');
						metadata = { lastId: ids.sort((a,b) => Number(b)-Number(a))[0] };
					}
					if (write(key, { at: Date.now(), ...metadata })) refreshThreadList();
				} catch (error) { console.warn('Forum Seen: could not verify the last viewed post', post, error.message); }
			});
		};
		function listRows(records) {
			const rows = [];
			const unresolved = new Map();
			for (const title of document.querySelectorAll(listTitle)) {
				const row = title.closest('.structItem--thread, .block-row');
				const links = [...title.querySelectorAll('a[href]:not(.fs-thread-marks a)')].filter(link => link.origin === location.origin);
				const direct = links.find(link => threadId(link.pathname));
				if (direct) {
					rows.push({row, title, link:direct, id:threadId(direct.pathname), url:new URL(direct.href)});
					continue;
				}
				if (!searchList || !title.matches('.contentRow-title')) continue;
				const link = links.find(link => POST_PATH.test(link.pathname));
				if (!link) continue;
				const ref = [...row.querySelectorAll('.contentRow-minor a[href]')].find(a => a.origin === location.origin && threadId(a.pathname));
				const item = {row, title, link, id:ref ? threadId(ref.pathname) : null, url:ref ? new URL(ref.href) : null};
				rows.push(item);
				if (!ref) {
					const post = link.pathname.match(POST_PATH)[1];
					if (!unresolved.has(post)) unresolved.set(post, []);
					unresolved.get(post).push(item);
				}
			}
			if (unresolved.size) {
				// Post redirects contain no thread ID. Resolve only from the stored post index.
				for (const [post, {id, url}] of resolvePostThreads(unresolved.keys(), Object.keys(records), key => records[key])) {
					for (const row of unresolved.get(post)) {
						row.id = id;
						row.url = new URL(url || `/threads/${id}/`, location.origin);
					}
				}
			}
			return rows.filter(item => item.id);
		}
		refreshThreadList = () => {
			const records = snapshotData().records;
			const rows = listRows(records);
			const historyByThread = indexThreadHistory(records, rows.map(({id}) => id));
			const filtersUseWatched = !watchedFiltersOnly && filterSelection().statuses.some(([key]) => key === 'new');
			let needsWatched = false;
			for (const item of rows) {
				const {row, title, id, url} = item;
				const time = row.querySelector('.structItem-latestDate');
				const timestamp = Number(time?.getAttribute('data-timestamp'));
				const latestAt = timestamp > 0 ? timestamp * 1000 : Date.parse(time?.getAttribute('datetime') || '') || 0;
				const counter = row.querySelector('.structItem-cell--meta dl dd');
				const total = forumTotal(counter?.getAttribute('title')) ?? forumTotal(counter?.textContent);
				let lastPageNumber = 0;
				for (const link of row.querySelectorAll('.structItem-pageJump a[href]')) {
					if (link.origin !== location.origin || threadId(link.pathname) !== id) continue;
					const page = Number(link.pathname.match(THREAD_PAGE)?.[1] || 0);
					lastPageNumber = Math.max(lastPageNumber, page);
				}
				const base = threadBaseURL(url.href);
				const lastPage = lastPageNumber > 1 ? new URL(`page-${lastPageNumber}`, base) : undefined;
				const history = historyByThread.get(id);
				const state = threadStatus(history, id, total, latestAt, !latestAt && !lastPageNumber);
				item.state = state;
				const watched = item.watched = watchedList || hasWatchedThread(id) || rowThreadWatched(row);
				if (watched && state.recoveredEnd) rememberViewedEnd(id, state.recoveredEnd);
				if (watchedList && state.hasProgress) {
					const latestLink = time?.closest('a[href]');
					const savedTail = history[`${PREFIX}tail:${id}`];
					const view = history[`${PREFIX}post:${id}:${state.lastSeenId}`];
					// Older caches saved the last post without retaining the preceding post from the same fetch.
					const missingBoundary = state.newSinceVisit && !state.newAfterId && state.lastSeenPosition && total === state.lastSeenPosition + 1 &&
						  latestAt > view?.at && savedTail?.checkedAfter !== state.lastSeenId;
					if ((!state.tailId || missingBoundary) && latestLink?.origin === location.origin && threadId(latestLink.pathname) === id) {
						restoreTail(id, latestAt, total, new URL(latestLink.href), state.lastSeenId);
					}
				}
				if (watchedList && state.newAfterId && state.anchorMissing) restoreAnchor(id, state.newAfterId, lastPage || base);
				const estimate = state.hasProgress && state.percent === null ? estimateThreadProgress(history, id, state, lastPageNumber) : null;
				if (!watched && (viewingMarksNeedWatched(state, estimate) || (filtersUseWatched && showsThreadNew(state, true)))) needsWatched = true;
				let marks = title.querySelector('.fs-thread-marks');
				if (!marks) {
					marks = document.createElement('span'); marks.className = 'fs-thread-marks';
					if (title.matches('.contentRow-title')) {
						title.classList.add('fs-search-result-title'); title.append(marks);
					} else title.prepend(marks);
				}
				const newHref = showsThreadNew(state, watched) && state.newAfterId ? newStartPage(url, history, id, state.newAfterId, lastPage).href : null;
				renderThreadMarks(marks, state, estimate, newHref, watched);
			}
			refreshFilters(records, rows);
			if (needsWatched) requestWatchedIndex();
		};
		refreshThreadList();
		window.addEventListener('focus', refreshThreadList);
		document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') refreshThreadList(); });
		setInterval(() => { if (document.visibilityState === 'visible') refreshThreadList(); }, 15000);
		const listRowSelector = searchList ? '.structItem--thread, .block-row' : '.structItem--thread';
		new MutationObserver(mutations => {
			if (mutations.some(m => [...m.addedNodes, ...m.removedNodes].some(n => n.nodeType === 1 && (n.matches?.(listRowSelector) || n.querySelector?.(listRowSelector))))) refreshThreadList();
		}).observe(document.body, { childList: true, subtree: true });
	}

	function postMetadata(el) {
		const time = el.querySelector('.message-attribution time');
		const stamp = Number(time?.getAttribute('data-timestamp'));
		const number = [...el.querySelectorAll('.message-attribution-opposite a')].find(a => /^#\d+$/.test(a.textContent.trim()));
		return {
			publishedAt: stamp > 0 ? stamp * 1000 : Date.parse(time?.getAttribute('datetime') || ''),
			position: number ? Number(number.textContent.trim().slice(1)) : null
		};
	}

	async function fetchThreadPage(url, id) {
		const controller = new AbortController(), timeout = setTimeout(() => controller.abort(), 15000);
		try {
			const response = await fetch(url, { credentials: 'same-origin', signal: controller.signal });
			const finalURL = new URL(response.url);
			if (!response.ok || finalURL.origin !== location.origin || threadId(finalURL.pathname) !== id) throw new Error('Could not load the forum page. Sign in if needed and try again.');
			return {doc: new DOMParser().parseFromString(await response.text(), 'text/html'), url: finalURL};
		} finally { clearTimeout(timeout); }
	}

	function postsOn(doc) {
		return [...doc.querySelectorAll('article.js-post[data-content^="post-"]')].map(element => ({id:element.dataset.content.slice(5), element}));
	}

	function pageInventory(doc, url) {
		const ids = [], dates = {}, positions = {};
		for (const {id, element} of postsOn(doc)) {
			if (!/^\d+$/.test(id)) continue;
			ids.push(id);
			const {publishedAt, position} = postMetadata(element);
			if (Number.isFinite(publishedAt) && publishedAt > 0) dates[id] = publishedAt;
			if (position) positions[id] = position;
		}
		return {at:Date.now(), url:url.href, ids, dates, positions};
	}

	function threadPagination(doc = document, url = pageURL) {
		const current = url.pathname.match(THREAD_PAGE);
		if (!current || url.searchParams.has('order') || url.searchParams.has('page')) return {isLast:false};
		const page = Number(current[1] || 1);
		let hasEarlier = false, hasLater = false, lastNumber = page, lastLinkedPage = page;
		for (const link of doc.querySelectorAll('.pageNav a[href], .pageNavSimple a[href], .pageNav-page a[href], a.pageNav-jump[href]')) {
			let destination;
			try { destination = new URL(link.getAttribute('href'), url); } catch { continue; }
			if (destination.origin !== location.origin || threadId(destination.pathname) !== thread) continue;
			const target = destination.pathname.match(THREAD_PAGE);
			if (!target) continue;
			const number = Number(target[1] || 1);
			lastLinkedPage = Math.max(lastLinkedPage, number);
			if (number > page || link.matches('.pageNav-jump--next, .pageNavSimple-el--next, [rel~="next"]')) hasLater = true;
			if (number < page) hasEarlier = true;
			if (!link.closest('.pageNavSimple')) lastNumber = Math.max(lastNumber, number);
		}
		const isLast = !hasLater && (page === 1 || hasEarlier);
		return {isLast, pageCount: isLast || lastNumber > page ? lastNumber : undefined, lastLinkedPage};
	}

	function installThreadHeader() {
		const title = document.querySelector('.p-title-value, .p-body-header h1');
		if (!title) return;
		const threadName = title.textContent.trim();
		const tagsKey = THREAD_TAGS + thread;
		refreshThreadTags = () => renderTagButton(title, thread, () => threadName, GM_getValue(tagsKey, null)?.names || []);
		refreshThreadTags();
		GM_addValueChangeListener(tagsKey, (_key, _old, _value, remote) => { if (remote) refreshThreadTags(); });
		const marks = document.createElement('span');
		marks.className = 'fs-thread-marks fs-thread-title-marks'; title.append(marks);
		const watchControl = threadWatchControl(thread);
		let nativeWatched = nativeThreadWatched(watchControl);
		if (nativeWatched !== undefined) rememberThreadWatched(thread, nativeWatched);
		if (watchControl) {
			new MutationObserver(() => {
				const next = nativeThreadWatched(watchControl);
				if (next === nativeWatched || next === undefined) return;
				nativeWatched = next;
				rememberThreadWatched(thread, next);
				refreshThreadHeader();
			}).observe(watchControl, {subtree:true, childList:true, characterData:true, attributes:true, attributeFilter:['title', 'aria-label']});
		}
		const base = threadBaseURL(pageURL.href);
		const actions = document.createElement('span'); actions.className = 'fs-thread-view-actions'; title.append(actions);
		actions.setAttribute('role', 'group'); actions.setAttribute('aria-label', 'Thread viewing actions');
		const markAll = button('✓', () => { void updateThreadMark(false); }, actions, 'Mark entire thread as viewed');
		const reset = button('↺', () => { void updateThreadMark(true); }, actions, 'Reset thread viewing progress');
		for (const action of [markAll, reset]) action.setAttribute('aria-label', action.title);

		async function updateThreadMark(clear) {
			const previous = GM_getValue(threadMarkKey, null);
			const message = clear
			? 'Reset all viewing progress for this thread? Every post will be unviewed, and you can track it again from the beginning.'
			: 'Mark all current posts in this thread as viewed? Future replies will still appear as new.';
			if (!confirm(message)) return;
			markAll.disabled = reset.disabled = true;
			if (!clear) markAll.textContent = '…';
			try {
				let end = null;
				if (!clear) {
					const {doc, url} = await fetchThreadPage(new URL('latest', base), thread);
					const posts = postsOn(doc), last = posts.at(-1);
					if (!last || !threadPagination(doc, url).isLast) throw new Error('Could not verify the last page.');
					const {publishedAt, position} = postMetadata(last.element);
					const total = position || (url.pathname.match(THREAD_PAGE)?.[1] ? 0 : posts.length);
					if (!(publishedAt > 0 && total > 0)) throw new Error('The last post is missing a date or position.');
					url.hash = ''; url.search = '';
					end = {id:last.id, latestAt:publishedAt, total, url:url.href};
				}
				if (JSON.stringify(GM_getValue(threadMarkKey, null)) !== JSON.stringify(previous)) {
					throw new Error('The thread mark changed in another tab. Try again.');
				}
				const at = Math.max(Date.now(), (previous?.at || 0) + 1);
				const record = {at, end};
				const resetAt = clear ? at : previous?.resetAt;
				if (resetAt) record.resetAt = resetAt;
				if (!write(threadMarkKey, record)) throw new Error('Could not save the thread mark.');
				refreshThreadMark();
			} catch (error) { alert(`Forum Seen: ${error.message}`); }
			finally { markAll.disabled = reset.disabled = false; markAll.textContent = '✓'; }
		}
		const chronological = !pageURL.searchParams.has('order');
		let newAfter, visitThreadMark;
		let records = {}, pending = false;
		refreshThreadHeader = post => {
			if (post) {
				if (records[post.key] === post.record) return;
				records[post.key] = post.record;
			} else {
				records = {};
				for (const key of GM_listValues()) {
					if (THREAD_HISTORY_KEY.exec(key)?.[1] === thread || key === BASELINE_KEY) records[key] = GM_getValue(key);
				}
			}
			if (pending) return;
			pending = true;
			queueMicrotask(() => {
				pending = false;
				const inventory = records[inventoryKey];
				const end = inventory?.end && inventory.end.at === inventory.at ? inventory.end : null;
				const latestAt = end ? inventory.dates?.[end.id] || 0 : 0;
				const state = threadStatus(records, thread, end?.total ?? null, latestAt, !latestAt);
				if (end && state.tailId === end.id) state.observedAt = 0;
				const pages = inventory?.pageCount || 0;
				const estimate = state.hasProgress && state.percent === null ? estimateThreadProgress(records, thread, state, pages) : null;
				const lastPage = pages > 1 ? new URL(`page-${pages}`, base) : undefined;
				const watched = nativeWatched ?? hasWatchedThread(thread);
				if (watched && state.recoveredEnd) rememberViewedEnd(thread, state.recoveredEnd);
				const newHref = showsThreadNew(state, watched) && state.newAfterId ? newStartPage(base, records, thread, state.newAfterId, lastPage).href : null;
				renderThreadMarks(marks, state, estimate, newHref, watched, true);
				if (chronological) {
					// Keep an established boundary so jumping ahead does not clear skipped posts on this page.
					if (newAfter === undefined || visitThreadMark !== threadMark || newAfter === null && newHref) {
						newAfter = state.newAfterId;
						visitThreadMark = threadMark;
					}
					renderPostNewMarks(watched ? newAfter : null, watched ? state.newSince : 0, inventory?.dates);
				}
				if (nativeWatched === undefined && !watched && viewingMarksNeedWatched(state, estimate)) requestWatchedIndex();
			});
		};
		refreshThreadHeader();
	}

	function renderPostNewMarks(after, since, dates) {
		for (const post of posts.values()) {
			const newer = after ? Number(post.id) > Number(after) : since > 0 && dates?.[post.id] > since;
			if (!newer) {
				if (post.newBadge) { post.newBadge.remove(); post.newBadge = null; }
				continue;
			}
			const viewed = postState(post) === 'seen';
			if (!post.newBadge) {
				if (viewed) continue;
				const header = post.el.querySelector('.message-attribution');
				if (!header) continue;
				const badge = document.createElement('span');
				badge.className = 'fs-post-new'; badge.textContent = 'NEW';
				if (post.el === highlightNewPost) {
					badge.classList.add('fs-post-new-arrived');
					highlightNewPost = null;
				}
				badge.addEventListener('animationend', event => {
					if (event.animationName !== 'fs-hide-post-new' || post.newBadge !== badge || postState(post) !== 'seen') return;
					badge.remove(); post.newBadge = null;
				});
				header.append(badge); post.newBadge = badge;
			}
			post.newBadge.classList.toggle('fs-post-new-by-date', !after);
			post.newBadge.classList.toggle('fs-post-new-viewed', viewed);
		}
	}

	async function jumpToNew(afterId, current) {
		const notice = document.createElement('div'); notice.setAttribute('role', 'status');
		notice.style.cssText = 'position:fixed;top:12px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#1c2431;color:#edf3fc;border:1px solid #9ec8ff;border-radius:6px;padding:12px;max-width:90vw;font:14px/1.5 sans-serif';
		notice.textContent = 'Opening the next post…'; document.body.append(notice);
		const base = threadBaseURL(location.href);
		const pageLink = page => new URL(page === 1 ? base.href : `${base.href.replace(/\/$/, '')}/page-${page}`);
		try {
			let start = Number(pageNumber);
			let lastLinkedPage = threadPagination().lastLinkedPage ?? start;
			const pages = new Map([[start, current]]);
			const loadPage = async page => {
				if (!pages.has(page)) {
					const {doc, url} = await fetchThreadPage(pageLink(page), thread);
					lastLinkedPage = Math.max(lastLinkedPage, threadPagination(doc, url).lastLinkedPage ?? page);
					pages.set(page, postsOn(doc));
				}
				return pages.get(page);
			};
			let result;
			while (true) {
				const bound = lastLinkedPage;
				result = await findNextAfterSeen(loadPage, bound, afterId, start);
				if (result || lastLinkedPage === bound) break;
				start = bound;
			}
			if (!result) throw new Error('There are no newer posts. The list may be out of date.');
			const target = pageLink(result.page);
			target.searchParams.set('fs-new-post', result.id);
			target.hash = `post-${result.id}`; location.replace(target.href);
		} catch (error) {
			notice.textContent = `Could not open the post: ${error.message} `;
			const link = document.createElement('a'); link.href = pageLink(Number(pageNumber)).href; link.textContent = 'Open this page'; link.style.color = '#9ec8ff'; notice.append(link);
		}
	}
	installPanel();
	if (!postSaveBaseline(GM_getValue(BASELINE_KEY, null))) rememberPostSave(firstPostSaveAt(snapshotData().records));
	if (watchedIndexKey) GM_addValueChangeListener(watchedIndexKey, (_key, _old, value, remote) => { if (remote) applyWatchedIndex(value); });
	const openTagEditor = installTagEditor();
	if (hasThreadList) installThreadList();
	if (!thread) { installBackups(); return; }
	const recordVisit = () => {
		if (document.visibilityState !== 'visible' || !document.hasFocus()) return;
		const at = Date.now();
		write(`${PREFIX}visit:${thread}`, { at }); write(pageKey, { at });
	};
	recordVisit(); window.addEventListener('focus', recordVisit); document.addEventListener('visibilitychange', recordVisit);
	discover();
	const recordInventory = () => {
		const inventory = pageInventory(document, pageURL);
		const {at, ids, positions} = inventory;
		if (!ids.length) return;
		const id = ids.at(-1);
		const {isLast, pageCount} = threadPagination();
		const previousEnd = GM_getValue(inventoryKey)?.end;
		const end = isLast
		? {id, at, total: positions[id] || (pageNumber === '1' ? ids.length : null)}
		: previousEnd;
		if (previousEnd && end.id !== previousEnd.id && rememberViewedEnd(thread, previousEnd) === false) return;
		write(inventoryKey, {...inventory, ...(end ? {end} : {}), ...(pageCount ? {pageCount} : {})});
		decoratePages(); refreshThreadHeader();
	};
	recordInventory();
	installThreadHeader();
	if (landingPost) landAtPost(landingPost, {initialNavigation:true});
	else if (performance.getEntriesByType('navigation')[0]?.type === 'navigate') landAtPostHash(true);
	window.addEventListener('hashchange', () => landAtPostHash());
	window.addEventListener('focus', () => { refreshThreadMark(); decoratePages(); refreshThreadHeader(); refreshThreadTags(); });
	GM_addValueChangeListener(threadMarkKey, (_key, _old, _value, remote) => { if (remote) refreshThreadMark(); });
	refreshLinkedProgress();
	window.addEventListener('focus', refreshLinkedProgress);
	installBackups();
	let discoveryPending = false;
	new MutationObserver(mutations => {
		if (discoveryPending) return;
		const postsAdded = mutations.some(m => [...m.addedNodes].some(n => n.nodeType === 1 && (n.matches('article.js-post') || n.querySelector('article.js-post'))));
		const linksChanged = mutations.some(m => m.target.closest?.('.message-body .bbWrapper') &&
											(m.type === 'attributes' || [...m.addedNodes, ...m.removedNodes].some(n => n.nodeType === 1 && (n.matches('a[href]') || n.querySelector('a[href]')))));
		if (!postsAdded && !linksChanged) return;
		discoveryPending = true;
		queueMicrotask(() => {
			discoveryPending = false;
			if (postsAdded) { discover(); recordInventory(); }
			refreshLinkedProgress();
		});
	}).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter:['href'] });
	setInterval(tick, 200);
	GM_registerMenuCommand('Forum Seen: export backup', exportData);
})();
