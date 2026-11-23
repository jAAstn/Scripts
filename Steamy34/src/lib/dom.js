// ─────────────────────────────────────────────────────────────────────────────
//  lib/dom.js
//  Small DOM helpers: ready hook, toasts, HTML escaping, window buttons, hotkey labels.
// ─────────────────────────────────────────────────────────────────────────────

function onReady(fn) {
	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', fn);
	} else {
		fn();
	}
}

// The site stores the blacklist like PHP does: tags HTML-escaped
// (' -> &#039;), joined with "%20", and the whole thing URL-encoded
// again ("%2520" between tags). So: decode until no %xx is left, split
// on spaces, and turn &#039; etc. back into normal characters.
function unescapeHtml(s) {
	return s.replace(/&#0*39;|&#x0*27;/gi, "'").replace(/&quot;/g, '"')
		.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
}

function escapeHtml(s) {
	return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
		.replace(/"/g, '&quot;').replace(/'/g, '&#039;');
}

// Messages at the bottom. Several can be on screen at once (newest at the
// bottom, at most 3), each with its own timer - so an "Undo" doesn't
// vanish just because another message came in. The same text twice
// just refreshes the one that's there.
// durationMs = 0 keeps the message until it's closed
const TOAST_MAX = 3;

function hideToast(toast) {
	if (!toast || !toast.isConnected) return;
	clearTimeout(toast._s34Timer);
	toast.classList.remove('s34-show');
	setTimeout(() => toast.remove(), 220);
}

function showToast(text, actionLabel, action, durationMs = 6000) {
	if (!document.body) return;
	let stack = document.querySelector('.s34-toasts');
	if (!stack) {
		stack = document.createElement('div');
		stack.className = 's34-toasts';
		document.body.appendChild(stack);
	}
	const live = Array.from(stack.querySelectorAll('.s34-toast.s34-show'));
	let toast = live.find(t => t._s34Text === text + '|' + (actionLabel || ''));
	if (!toast) {
		toast = document.createElement('div');
		toast.className = 's34-toast';
		toast._s34Text = text + '|' + (actionLabel || '');
		const msg = document.createElement('span');
		msg.textContent = text;
		toast.appendChild(msg);
		if (actionLabel) {
			const btn = document.createElement('button');
			btn.type = 'button';
			btn.textContent = actionLabel;
			btn.addEventListener('click', () => {
				action();
				hideToast(toast);
			});
			toast.appendChild(btn);
		}
		const close = document.createElement('button');
		close.type = 'button';
		close.setAttribute('aria-label', 'Close');
		close.className = 's34-toast-close';
		close.textContent = '✕';
		close.title = 'Close';
		close.addEventListener('click', () => hideToast(toast));
		toast.appendChild(close);
		stack.appendChild(toast);
		// Too many? The oldest goes first
		live.slice(0, Math.max(0, live.length + 1 - TOAST_MAX)).forEach(hideToast);
		requestAnimationFrame(() => toast.classList.add('s34-show'));
	}
	clearTimeout(toast._s34Timer);
	if (durationMs > 0) toast._s34Timer = setTimeout(() => hideToast(toast), durationMs);
}

// A div that acts as a button: reachable with Tab, Enter / Space click it
function makeKeyClickable(el, label) {
	el.setAttribute('role', 'button');
	el.tabIndex = 0;
	if (label) el.setAttribute('aria-label', label);
	el.addEventListener('keydown', e => {
		if ((e.key === 'Enter' || e.key === ' ') && e.target === el) {
			e.preventDefault();
			e.stopPropagation();
			el.click();
		}
	});
	return el;
}

export { onReady, unescapeHtml, escapeHtml, TOAST_MAX, hideToast, showToast, makeKeyClickable };
