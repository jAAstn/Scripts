// ─────────────────────────────────────────────────────────────────────────────
//  features/net/loader.js
//  The paced background page loader that keeps Steamy34 gentle on rule34.
// ─────────────────────────────────────────────────────────────────────────────
import { S } from '../../state.js';
import { cloudflarePaused, isCloudflareCheck, pauseForCloudflare } from './cloudflare.js';
import { fetchWithTimeout } from './fetch.js';

// ---- One line for every page Steamy34 loads from rule34 (Beta 3.5) ----
// Cloudflare asks for a check when one browser loads many pages in a
// short time. Before 3.5 the popup, preloads, hover sizes, artist
// lookups, scrolling and the Following check all loaded at once, in
// bursts. Now they wait in one line: what you asked for first, a short
// gap between loads, the extras at most BG_PER_MINUTE a minute, and the
// Following check only while you're not clicking around.
// (Pictures and videos come from the image servers - not part of this.)
const PAGE_KINDS = {
	action:  { prio: 0, gap: 0,    label: 'vote / favourite' },
	popup:   { prio: 0, gap: 250,  label: 'popup' },
	scroll:  { prio: 1, gap: 400,  label: 'scrolling' },
	batch:   { prio: 2, gap: 900,  label: 'batch / collection download' },
	followNow: { prio: 2, gap: 900, label: 'Following "Check now"' },
	preload: { prio: 3, gap: 1000, label: 'next post in advance' },
	hover:   { prio: 3, gap: 1000, label: 'size on hover' },
	lookup:  { prio: 4, gap: 1200, label: 'artist lookup' },
	follow:  { prio: 5, gap: 1500, label: 'Following check' }
};

const pageKind = k => PAGE_KINDS[k] || PAGE_KINDS.lookup;

const isUserKind = k => pageKind(k).prio <= 1;

const BG_PER_MINUTE = 20;

const FOLLOW_IDLE_MS = 15000;

const pageQueue = [];

const pageLog = [];

let pageJobN = 0, pagePumping = false, pageStartedAt = 0, pageDoneAt = 0, pagesInFlight = 0;

let lastUserInputAt = 0;

const pageSleep = ms => new Promise(r => setTimeout(r, ms));

const pageError = (msg, flags) => Object.assign(new Error(msg), flags);

function logPage(kind) {
	const now = Date.now();
	pageLog.push({ at: now, kind });
	while (pageLog.length && now - pageLog[0].at > 600000) pageLog.shift();
}

function recentPages(ms) {
	const since = Date.now() - ms, out = {};
	pageLog.forEach(p => { if (p.at >= since) out[p.kind] = (out[p.kind] || 0) + 1; });
	return out;
}

// Loads a rule34 page through the line -> { status, ok, html }.
// Fails with err.cloudflare (the page was a check), err.paused (an extra,
// while a check waits) or err.cancelled (opts.wanted() said no longer needed).
function loadPage(url, kind = 'popup', opts = {}) {
	const abs = new URL(url, location.href).href;
	if (pageQueue.some(j => j.url === abs)) { bumpPage(abs, kind, opts.wanted); return pageQueue.find(j => j.url === abs).promise; }
	let job;
	const promise = new Promise((resolve, reject) => {
		job = { url: abs, kind, prio: pageKind(kind).prio, n: ++pageJobN, wanted: opts.wanted || null, ms: opts.ms || 12000, resolve, reject };
	});
	job.promise = promise;
	pageQueue.push(job);
	pumpPages();
	return promise;
}

// Something more important needs a page that's already waiting
function bumpPage(url, kind, wanted) {
	const abs = new URL(url, location.href).href;
	const j = pageQueue.find(x => x.url === abs);
	if (!j) return;
	if (pageKind(kind).prio < j.prio) { j.prio = pageKind(kind).prio; j.kind = kind; }
	if (!wanted) j.wanted = null; // needed for sure now
}

function pageGap(kind) {
	const g = pageKind(kind).gap;
	return Date.now() < S.cfSlowUntil ? g * 2.5 + 500 : g;
}

// Extras: at most BG_PER_MINUTE a minute (half after a check)
function extrasWait(now) {
	const cap = now < S.cfSlowUntil ? BG_PER_MINUTE / 2 : BG_PER_MINUTE;
	const recent = pageLog.filter(p => pageKind(p.kind).prio >= 3 && now - p.at < 60000);
	return recent.length < cap ? 0 : recent[recent.length - cap].at + 60000 - now;
}

function stillWanted(j) {
	if (!j.wanted) return true;
	try { return !!j.wanted(); } catch (e) { return false; }
}

async function pumpPages() {
	if (pagePumping) return;
	pagePumping = true;
	try {
		while (pageQueue.length) {
			const now = Date.now();
			for (let i = pageQueue.length - 1; i >= 0; i--) {
				const j = pageQueue[i];
				// While a check waits, the extras give up (they come back
				// later) - what you asked for still tries: maybe it's solved
				if (cloudflarePaused() && !isUserKind(j.kind)) { pageQueue.splice(i, 1); j.reject(pageError('waiting for the Cloudflare check', { paused: true })); }
				// Gone stale meanwhile (mouse left, popup closed, scrolled away)
				else if (!stillWanted(j)) { pageQueue.splice(i, 1); j.reject(pageError('no longer needed', { cancelled: true })); }
			}
			if (!pageQueue.length) break;
			pageQueue.sort((a, b) => a.prio - b.prio || a.n - b.n);
			const job = pageQueue.find(j => j.kind !== 'follow' || now - lastUserInputAt > FOLLOW_IDLE_MS);
			if (!job) { await pageSleep(2000); continue; }
			// What you asked for may run next to one other load; extras one at a time
			if (pagesInFlight >= (isUserKind(job.kind) ? 2 : 1)) { await pageSleep(100); continue; }
			const from = isUserKind(job.kind) ? pageStartedAt : Math.max(pageStartedAt, pageDoneAt);
			const wait = Math.max(from + pageGap(job.kind) - now, pageKind(job.kind).prio >= 3 ? extrasWait(now) : 0);
			if (wait > 0) { await pageSleep(Math.min(wait, 300)); continue; } // look again: something more important may have come in
			pageQueue.splice(pageQueue.indexOf(job), 1);
			runPageJob(job);
		}
	} finally {
		pagePumping = false;
	}
}

async function runPageJob(job) {
	pagesInFlight++;
	pageStartedAt = Date.now();
	logPage(job.kind);
	try {
		const r = await fetchWithTimeout(job.url, job.ms);
		const html = await r.text();
		if (isCloudflareCheck(r.status, html)) {
			pauseForCloudflare(job.url, job.kind);
			job.reject(pageError('Cloudflare check (HTTP ' + r.status + ')', { cloudflare: true }));
		} else {
			job.resolve({ status: r.status, ok: r.ok, html, url: r.url || job.url });
		}
	} catch (e) {
		job.reject(e);
	} finally {
		pagesInFlight--;
		pageDoneAt = Date.now();
	}
}


// Top-level code from the original script, kept in its original order.
export function installLoader() {
['pointerdown', 'keydown', 'wheel', 'touchstart'].forEach(t =>
														  window.addEventListener(t, () => { lastUserInputAt = Date.now(); }, { capture: true, passive: true }));
}

export { PAGE_KINDS, pageKind, isUserKind, BG_PER_MINUTE, FOLLOW_IDLE_MS, pageQueue, pageLog, pageJobN, pagePumping, pageStartedAt, pageDoneAt, pagesInFlight, lastUserInputAt, pageSleep, pageError, logPage, recentPages, loadPage, bumpPage, pageGap, extrasWait, stillWanted, pumpPages, runPageJob };
