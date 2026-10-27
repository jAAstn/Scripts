/* =========================================================================
 * kt_seek.js — YouTube-style skip gestures for kt_player
 * -------------------------------------------------------------------------
 * Adds, without modifying the (minified) player core:
 *   - Arrow keys: Left = back, Right = forward (ARROW_SKIP seconds).
 *     Intercepted in capture phase to override kt_player's own tiny
 *     duration/200 arrow-seek.
 *   - Double-tap (touch) / double-click (mouse) on the LEFT or RIGHT third
 *     of the video = skip back / forward (TAP_SKIP seconds), with a brief
 *     on-screen indicator. In the side zones we fully own the gesture, so a
 *     single tap toggles play/pause (after a short delay to disambiguate)
 *     and a double tap seeks WITHOUT changing play state. The CENTER is left
 *     untouched, so the player's own click-to-pause and double-click-to-
 *     fullscreen keep working there.
 *
 * Loaded once site-wide from include_footer_general.tpl. All handlers are
 * delegated on `document`, so they cover any player on the page — including
 * popup players opened via AJAX — and survive player reloads. Seeks and
 * play/pause go through the underlying <video class="fp-engine"> element, so
 * the player UI updates via its native event handling. Suppressed while an
 * ad is on screen and while interacting with the control bar.
 * ========================================================================= */
(function () {
	'use strict';

	if (window.__ktSeekInit) { return; }
	window.__ktSeekInit = true;

	var ARROW_SKIP = 5;       // seconds — arrow-key step (YouTube uses 5)
	var TAP_SKIP   = 10;      // seconds — double-tap step (YouTube uses 10)
	var DOUBLE_MS  = 300;     // max gap to count two taps/clicks as a double
	var SIDE_LEFT  = 0.40;    // left edge of the "back" zone (fraction of width)
	var SIDE_RIGHT = 0.60;    // right edge of the "forward" zone
	var TOUCH_GUARD_MS = 700; // ignore mouse events synthesized after a touch

	function closestSel(el, sel) {
		while (el && el.nodeType === 1) {
			if (el.matches && el.matches(sel)) { return el; }
			el = el.parentElement;
		}
		return null;
	}
	function playerFromTarget(target) { return closestSel(target, '.kt-player'); }
	function isControlTarget(target) {
		return !!closestSel(target,
			'.fp-controls, .fp-embed, .fp-embed-code, .fp-logo, .fp-ui-skip-ad, .fp-ui-close');
	}
	function isAd(player) {
		var c = player.classList;
		return c.contains('is-ad-playing') || c.contains('is-ad-visible') || c.contains('is-ad-paused');
	}
	function videoOf(player) { return player.querySelector('video.fp-engine'); }

	function seekVideo(v, delta) {
		if (!v || !isFinite(v.duration) || v.duration <= 0) { return false; }
		var t = v.currentTime + delta;
		if (t < 0) { t = 0; }
		if (t > v.duration) { t = v.duration; }
		try { v.currentTime = t; } catch (e) { return false; }
		return true;
	}
	function zoneFromX(player, clientX) {
		var r = player.getBoundingClientRect();
		if (!r.width) { return 'center'; }
		var rel = (clientX - r.left) / r.width;
		if (rel < SIDE_LEFT)  { return 'back'; }
		if (rel > SIDE_RIGHT) { return 'fwd'; }
		return 'center';
	}

	function showFeedback(player, side, secs) {
		var el = document.createElement('div');
		el.className = 'ktseek-feedback ktseek-' + side;
		el.innerHTML =
			'<span class="ktseek-icon">' + (side === 'fwd' ? '▶▶' : '◀◀') + '</span>' +
			'<span class="ktseek-text">' + secs + 's</span>';
		player.appendChild(el);
		void el.offsetWidth;
		el.classList.add('ktseek-show');
		setTimeout(function () { el.classList.remove('ktseek-show'); }, 380);
		setTimeout(function () { if (el.parentNode) { el.parentNode.removeChild(el); } }, 700);
	}

	function skipPlayer(player, dir, secs) {
		if (!player || isAd(player)) { return false; }
		if (seekVideo(videoOf(player), dir * secs)) {
			showFeedback(player, dir > 0 ? 'fwd' : 'back', secs);
			return true;
		}
		return false;
	}

	/* --- Keyboard: arrow keys override the player's tiny step ------------ */
	function activePlayer() {
		var players = document.querySelectorAll('.kt-player');
		if (!players.length) { return null; }
		for (var i = 0; i < players.length; i++) {
			if (players[i].classList.contains('is-playing')) { return players[i]; }
		}
		return players[players.length - 1];   /* popup players are appended last */
	}
	function isTyping(el) {
		if (!el) { return false; }
		var t = el.tagName;
		return t === 'INPUT' || t === 'TEXTAREA' || t === 'SELECT' || el.isContentEditable;
	}
	/* Bound on `window` (capture) so we run before flowplayer's document-level
	 * keydown.fp handler — which otherwise fires t.trigger("keydown") and lets
	 * the wrapper do its duration/200 relative seek. Stopping it here makes our
	 * fixed ARROW_SKIP authoritative. Only arrows are swallowed; the player's
	 * other shortcuts (volume, mute, number-seek, shift+arrow speed) pass through. */
	window.addEventListener('keydown', function (e) {
		if (e.ctrlKey || e.altKey || e.metaKey || e.shiftKey) { return; }
		if (isTyping(document.activeElement)) { return; }
		var code = e.keyCode || e.which;
		if (code !== 37 && code !== 39) { return; }
		var p = activePlayer();
		/* a /review page's player (static/js/review_player.js): the arrows stay the page's (next / back) */
		if (!p || isAd(p) || (p.closest && p.closest('[data-kvs-rp]'))) { return; }
		e.preventDefault();
		e.stopPropagation();
		if (e.stopImmediatePropagation) { e.stopImmediatePropagation(); }
		skipPlayer(p, code === 39 ? 1 : -1, ARROW_SKIP);
	}, true);

	/* --- Side-zone double-click / double-tap seeking --------------------
	 * Single clicks are NOT intercepted at all — play/pause stays 100%
	 * native and instant. We only react to a genuine double on a side:
	 * seek, then restore the pre-double play state so the native click
	 * toggles can't leave the video paused. The center is never touched,
	 * so center double-click → fullscreen still works. */
	var lastTouchAt = 0;

	function videoPaused(player) { var v = videoOf(player); return !v || v.paused; }

	/* After a double-seek, re-assert the play state captured before it, once
	 * the native click/tap toggles have settled. Only ever resumes playback
	 * that the gesture interrupted — never pauses. */
	function restorePlay(player, wasPlaying) {
		if (!wasPlaying) { return; }
		setTimeout(function () {
			var v = videoOf(player);
			if (v && v.paused && !isAd(player)) {
				var p = v.play();
				if (p && p.catch) { p.catch(function () {}); }
			}
		}, 80);
	}

	/* Returns {player, zone} for a side interaction, or null to leave the
	 * event entirely to the player (center, controls, ads, not a player). */
	function sideTarget(target, clientX) {
		var player = playerFromTarget(target);
		if (!player || isControlTarget(target) || isAd(player)) { return null; }
		var zone = zoneFromX(player, clientX);
		if (zone === 'center') { return null; }
		return { player: player, zone: zone };
	}

	/* Mouse: detect the second mousedown of a double on a side. We stop only
	 * that mousedown (to suppress the player's double-click fullscreen) and
	 * leave every click untouched, so play/pause stays native. */
	var mTime = 0, mZone = null, mPlayer = null, mWasPlaying = false;
	document.addEventListener('mousedown', function (e) {
		if (e.button !== 0) { return; }
		if (Date.now() - lastTouchAt < TOUCH_GUARD_MS) { return; }   /* synthesized from touch */
		var s = sideTarget(e.target, e.clientX);
		if (!s) { mTime = 0; mZone = null; mPlayer = null; return; }
		var now = Date.now();
		if (now - mTime < DOUBLE_MS && s.zone === mZone && s.player === mPlayer) {
			e.stopPropagation();                                     /* block side double-click fullscreen */
			skipPlayer(s.player, s.zone === 'fwd' ? 1 : -1, TAP_SKIP);
			restorePlay(s.player, mWasPlaying);
			mTime = 0; mZone = null; mPlayer = null;
		} else {
			mTime = now; mZone = s.zone; mPlayer = s.player;
			mWasPlaying = !videoPaused(s.player);
		}
	}, true);

	/* Touch: detect the second tap of a double on a side. Single taps stay
	 * native (controls/play-pause). preventDefault on the 2nd tap blocks
	 * double-tap zoom without affecting the single tap. */
	var tTime = 0, tZone = null, tPlayer = null, tWasPlaying = false;
	document.addEventListener('touchend', function (e) {
		if (e.touches && e.touches.length > 0) { return; }
		var t = e.changedTouches && e.changedTouches[0];
		if (!t) { return; }
		lastTouchAt = Date.now();
		var s = sideTarget(e.target, t.clientX);
		if (!s) { tTime = 0; tZone = null; tPlayer = null; return; }
		var now = Date.now();
		if (now - tTime < DOUBLE_MS && s.zone === tZone && s.player === tPlayer) {
			e.preventDefault();
			skipPlayer(s.player, s.zone === 'fwd' ? 1 : -1, TAP_SKIP);
			restorePlay(s.player, tWasPlaying);
			tTime = 0; tZone = null; tPlayer = null;
		} else {
			tTime = now; tZone = s.zone; tPlayer = s.player;
			tWasPlaying = !videoPaused(s.player);
		}
	}, true);

	/* --- Indicator CSS --------------------------------------------------- */
	function injectCss() {
		if (document.getElementById('ktseek-css')) { return; }
		var css =
			'.ktseek-feedback{position:absolute;top:50%;-webkit-transform:translateY(-50%) scale(.85);' +
			'transform:translateY(-50%) scale(.85);display:-webkit-box;display:flex;' +
			'-webkit-box-orient:vertical;-webkit-box-direction:normal;flex-direction:column;' +
			'-webkit-box-align:center;align-items:center;-webkit-box-pack:center;justify-content:center;' +
			'min-width:64px;padding:14px 16px;color:#fff;background:rgba(0,0,0,.55);border-radius:14px;' +
			'font-family:Roboto,Arial,Helvetica,sans-serif;font-size:13px;font-weight:700;line-height:1;' +
			'pointer-events:none;z-index:50;opacity:0;' +
			'-webkit-transition:opacity .15s ease,-webkit-transform .15s ease;' +
			'transition:opacity .15s ease,transform .15s ease;}' +
			'.ktseek-feedback.ktseek-back{left:11%;}' +
			'.ktseek-feedback.ktseek-fwd{right:11%;}' +
			'.ktseek-feedback .ktseek-icon{font-size:20px;margin-bottom:6px;letter-spacing:-2px;}' +
			'.ktseek-feedback.ktseek-show{opacity:1;-webkit-transform:translateY(-50%) scale(1);' +
			'transform:translateY(-50%) scale(1);}';
		var s = document.createElement('style');
		s.id = 'ktseek-css';
		s.type = 'text/css';
		s.appendChild(document.createTextNode(css));
		(document.head || document.documentElement).appendChild(s);
	}
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', injectCss);
	} else {
		injectCss();
	}
})();
