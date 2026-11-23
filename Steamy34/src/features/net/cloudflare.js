// ─────────────────────────────────────────────────────────────────────────────
//  features/net/cloudflare.js
//  Cloudflare check detection, pause handling, pill and help panel.
// ─────────────────────────────────────────────────────────────────────────────
import { S } from '../../state.js';
import { hasApiKey } from '../api.js';
import { isUserKind, pageKind, recentPages } from './loader.js';
import { SETTINGS_TAB_KEY, openSettings } from '../settings-window.js';
import { lookupQueue, runLookups } from '../tag-bars.js';
import { hideToast, showToast } from '../../lib/dom.js';

// Load and parse a post page once; everything that needs it shares the result.
// Every loaded post page also teaches us the types of its tags.
// ---- Cloudflare checks ----
// When the site answers with a Cloudflare "checking your browser" page,
// background loading pauses for a few minutes instead of hammering it
// (which only makes the checks come more often).
let cfPausedUntil = 0;

const CF_PAUSE_MS = 3 * 60 * 1000;

// After a check everything loads more slowly for a while (Beta 3.5)
const CF_SLOW_MS = 10 * 60 * 1000;

// NOTE: normal pages also contain Cloudflare's "challenge-platform" helper
// script, so that alone must NOT count. A real check page has the
// "Just a moment" title, or an error status plus Cloudflare check markers.
function isCloudflareCheck(status, html) {
	html = html || '';
	if (/<title>\s*(Just a moment|Attention Required)/i.test(html)) return true;
	const errorStatus = status === 403 || status === 429 || status === 503;
	return errorStatus && /cf-chl-|cf_chl_|challenge-form|cf-browser-verification/i.test(html);
}

function cloudflarePaused() {
	return Date.now() < cfPausedUntil;
}

let cfCheckUrl = location.href;

// What set off the last check - shown in "Copy info for a bug report"
const CF_LAST_KEY = 'steamy34_cf_last';

function lastCheckInfo() {
	try { return GM_getValue(CF_LAST_KEY, null); } catch (e) { return null; }
}

// kind: what hit the check. Something you asked for (popup, scrolling, a
// click) makes the notice pulse; for the extras it just sits in the corner.
function pauseForCloudflare(url, kind) {
	kind = kind || 'action';
	const wasPaused = cloudflarePaused();
	cfPausedUntil = Date.now() + CF_PAUSE_MS;
	S.cfSlowUntil = Date.now() + CF_PAUSE_MS + CF_SLOW_MS;
	if (url) cfCheckUrl = url;
	if (!wasPaused) {
		try { GM_setValue(CF_LAST_KEY, { at: Date.now(), kind, before: recentPages(120000) }); } catch (e) {}
	}
	console.warn('[Steamy34] Cloudflare check (' + pageKind(kind).label + ') - background loading paused.');
	showCloudflarePill(isUserKind(kind));
}

// ---- The notice: a small glowing pill in the bottom-right corner ----
// (before 3.5 a big banner across the top, for every check)
const CF_SHIELD_SVG = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>';

let cfTitleBefore = null;

let cfPillHidden = false;

// The pause ran out (check solved elsewhere, e.g. in another tab)? Drop
// the notice; if the check is still there, the next request brings it back.
// Only runs while the notice is up - no timer at all the rest of the time.
let cfWatchTimer = null;

function watchCloudflarePause() {
	if (cfWatchTimer) return;
	cfWatchTimer = setInterval(() => {
		if (cloudflarePaused()) return;
		clearInterval(cfWatchTimer);
		cfWatchTimer = null;
		hideCloudflarePill();
	}, 5000);
}

function showCloudflarePill(loud) {
	if (!document.body) { document.addEventListener('DOMContentLoaded', () => showCloudflarePill(loud), { once: true }); return; }
	if (loud) cfPillHidden = false;
	watchCloudflarePause();
	if (cfPillHidden) return;
	let pill = document.querySelector('.s34-cf-pill');
	if (!pill) {
		pill = document.createElement('div');
		pill.className = 's34-cf-pill';
		pill.setAttribute('role', 'status');
		pill.innerHTML = `<span class="s34-cf-pill-icon">${CF_SHIELD_SVG}</span>
                <span class="s34-cf-pill-text"><b>Quick check needed</b><small>Nothing new loads until it's solved</small></span>
                <span class="s34-cf-why" tabindex="0" role="button" aria-label="Why is this needed?">?<span class="s34-cf-why-pop" role="tooltip"><b>Why is this needed?</b>rule34 is protected by Cloudflare, which now and then asks for a quick check that a real person is browsing. Until it's solved, rule34 turns down every request: no new pages, no post info in the popup, no hover previews, no Following updates. Steamy34 pauses its loading meanwhile, so it doesn't make things worse. <b>Solve</b> opens the check right here – afterwards everything carries on.</span></span>
                <button type="button" class="s34-cf-pill-solve">Solve</button>
                <button type="button" class="s34-cf-pill-x" title="Hide – loading stays paused until the check is solved" aria-label="Hide">✕</button>`;
		pill.querySelector('.s34-cf-pill-solve').addEventListener('click', openCloudflarePanel);
		// ? : the explanation on hover - and on a tap (phones can't hover)
		const why = pill.querySelector('.s34-cf-why');
		why.addEventListener('click', e => { e.stopPropagation(); why.classList.toggle('s34-on'); });
		why.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); why.classList.toggle('s34-on'); } });
		document.addEventListener('pointerdown', e => { if (!why.contains(e.target)) why.classList.remove('s34-on'); }, true);
		pill.querySelector('.s34-cf-pill-x').addEventListener('click', () => { cfPillHidden = true; hideCloudflarePill(); });
		document.body.appendChild(pill);
	}
	pill.title = 'rule34 (Cloudflare) wants to confirm you\'re human. Steamy34 pauses its extra loading until then.';
	// Something you asked for is blocked: a few pulses of the glow
	if (loud) {
		pill.classList.remove('s34-cf-pulse');
		void pill.offsetWidth; // restart the animation
		pill.classList.add('s34-cf-pulse');
		// A quiet note in the tab title, so it's seen from other tabs too
		if (cfTitleBefore === null) { cfTitleBefore = document.title; document.title = 'Check needed · ' + cfTitleBefore; }
	}
	setTimeout(() => pill.classList.add('s34-show'), 20); // (not requestAnimationFrame: background tabs skip those)
}

function hideCloudflarePill() {
	const pill = document.querySelector('.s34-cf-pill');
	if (pill) {
		pill.classList.remove('s34-show');
		setTimeout(() => { if (!pill.classList.contains('s34-show')) pill.remove(); }, 250);
	}
	if (cfTitleBefore !== null) document.title = document.title.replace('Check needed · ', '');
	cfTitleBefore = null;
}

// "Solve check" right where something stopped (end of the list, popup tags)
function cloudflareInline(text) {
	const box = document.createElement('div');
	box.className = 's34-cf-inline';
	box.innerHTML = `<span class="s34-cf-pill-icon">${CF_SHIELD_SVG}</span><span class="s34-cf-inline-text"></span><button type="button" class="s34-cf-pill-solve">Solve check</button>`;
	box.querySelector('.s34-cf-inline-text').textContent = text;
	box.querySelector('button').addEventListener('click', e => { e.stopPropagation(); openCloudflarePanel(); });
	return box;
}

// Called once the check has been passed: everything resumes
function cloudflarePassed() {
	cfPausedUntil = 0;
	cfPillHidden = false;
	console.log('[Steamy34] Cloudflare check passed - resuming.');
	hideCloudflarePill();
	// Drop "loading stays paused…" reminders
	document.querySelectorAll('.s34-toasts .s34-toast').forEach(t => {
		if (/paused|Cloudflare|check/i.test(t.textContent)) hideToast(t);
	});
	window.dispatchEvent(new CustomEvent('s34-cf-passed'));
	if (lookupQueue.length) { S.lookupRunning = false; runLookups(); }
}

// Shows the Cloudflare check page inside a window on top of the site, so
// you can tick "I'm not a robot" without leaving. It closes by itself
// once the check is passed.
// NOTE: the check page in the frame must be left exactly as it is - no
// restyling, hiding, scrolling or cropping. 13.3-13.6 tried that and
// Cloudflare kept starting the check over.
function openCloudflarePanel() {
	if (document.querySelector('.s34-cf-overlay')) return;

	const overlay = document.createElement('div');
	overlay.className = 's34-overlay s34-cf-overlay';
	const panel = document.createElement('div');
	panel.className = 's34-panel s34-cf-panel';
	panel.innerHTML = `
            <div class="s34-panel-head">
                <h2>Cloudflare check</h2>
                <button type="button" class="s34-close" title="Close" aria-label="Close">✕</button>
            </div>
            <div class="s34-cf-note">
                Confirm below that you're not a robot. This window closes by itself
                once the check is passed, and Steamy34 continues where it stopped.
            </div>
            <iframe class="s34-cf-frame" referrerpolicy="same-origin"></iframe>
            ${hasApiKey() ? '' : `<div class="s34-cf-api">
                <span><b>Fewer checks?</b> With your own rule34 API key, Steamy34 gets new-post counts and hover previews from rule34's API instead of its pages, so these checks come up less often. Optional: Steamy34 works fine without it.</span>
                <button class="s34-btn" data-act="api">About the API key</button>
            </div>`}
            <div class="s34-panel-foot">
                <button class="s34-btn s34-link" data-act="tab">Open in new tab instead</button>
                <button class="s34-btn" data-act="reload">Reload page</button>
                <button class="s34-btn s34-primary" data-act="done">I'm done</button>
            </div>`;
	overlay.appendChild(panel);

	const frame = panel.querySelector('.s34-cf-frame');

	function close() {
		clearInterval(poll);
		overlay.remove();
	}

	// The frame is on the same site, so we can see when it shows a normal
	// page again (= check passed)
	function frameShowsNormalPage() {
		try {
			const doc = frame.contentDocument;
			if (!doc || !doc.documentElement || doc.URL === 'about:blank') return false;
			const html = doc.documentElement.outerHTML;
			return html.length > 500 && !isCloudflareCheck(200, html);
		} catch (e) {
			return false; // not readable yet
		}
	}

	const poll = setInterval(() => {
		if (frameShowsNormalPage()) {
			close();
			cloudflarePassed();
			showToast('Cloudflare check passed – continuing.');
		}
	}, 1000);

	panel.addEventListener('click', e => {
		const act = e.target.dataset && e.target.dataset.act;
		if (e.target.classList.contains('s34-close')) close();
		else if (act === 'api') { close(); try { sessionStorage.setItem(SETTINGS_TAB_KEY, 'api'); } catch (err) {} openSettings(); } // (the check waits - the notice stays)
		else if (act === 'tab') window.open(cfCheckUrl, '_blank', 'noopener');
		else if (act === 'reload') location.reload();
		else if (act === 'done') { close(); cloudflarePassed(); }
	});

	document.body.appendChild(overlay);
	frame.src = cfCheckUrl;
}

export { cfPausedUntil, CF_PAUSE_MS, CF_SLOW_MS, isCloudflareCheck, cloudflarePaused, cfCheckUrl, CF_LAST_KEY, lastCheckInfo, pauseForCloudflare, CF_SHIELD_SVG, cfTitleBefore, cfPillHidden, cfWatchTimer, watchCloudflarePause, showCloudflarePill, hideCloudflarePill, cloudflareInline, cloudflarePassed, openCloudflarePanel };
