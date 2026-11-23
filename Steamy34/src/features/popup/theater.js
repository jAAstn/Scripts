// ─────────────────────────────────────────────────────────────────────────────
//  features/popup/theater.js
//  Theater mode and the popup thumbnail helper.
// ─────────────────────────────────────────────────────────────────────────────
import { S } from '../../state.js';

const THEATER_KEY = 'steamy34_theater';

const THEATER_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9V4h5"/><path d="M20 9V4h-5"/><path d="M4 15v5h5"/><path d="M20 15v5h-5"/></svg>';

const THEATER_EXIT_SVG = '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 4v5H4"/><path d="M15 4v5h5"/><path d="M9 20v-5H4"/><path d="M15 20v-5h5"/></svg>';

// ---- Theater mode: the popup without its sidebar ----
function setTheater(on, overlay) {
	overlay = overlay || (S.popupState && S.popupState.overlay);
	if (!overlay) return;
	overlay.classList.toggle('s34-pv-theater', on);
	GM_setValue(THEATER_KEY, on);
}

function popupThumbSrc(state) {
	const img = state && state.thumb && state.thumb.querySelector('img');
	return img ? (img.getAttribute('src') || img.dataset.s34Src || '') : '';
}

export { THEATER_KEY, THEATER_SVG, THEATER_EXIT_SVG, setTheater, popupThumbSrc };
