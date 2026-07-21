import { State }           from '../core/state.js';
import { SCROLL_RESET_MS } from '../core/config.js';
import { showHUD }         from './hud.js';
import { clamp }           from '../core/utils.js';

export function attachWheelListener() {
    window.addEventListener('wheel', handleWheel, { passive: false, capture: true });
}

export function detachWheelListener() {
    window.removeEventListener('wheel', handleWheel, { capture: true });
}

function handleWheel(e) {
    if (!document.fullscreenElement) return;

    const fsEl  = document.fullscreenElement;
    const video = fsEl.tagName === 'VIDEO'
        ? fsEl
        : (fsEl.querySelector('video') || State.lastActiveFullscreenVideo);
    if (!video) return;

    e.preventDefault();
    e.stopPropagation();

    const deltaY = -e.deltaY;
    const sign   = Math.sign(deltaY);
    const now    = Date.now();

    if (now - State.lastScrollTime > SCROLL_RESET_MS) State.currentDelta = 0;
    State.currentDelta  += sign * 5;
    State.lastScrollTime = now;

    const targetContainer = document.fullscreenElement;

    if ((e.buttons & 2) !== 0) {
        video.volume = clamp(video.volume + sign * 0.05, 0, 1);
        showHUD(`🔊 ${Math.round(video.volume * 100)}%`, targetContainer);
    } else {
        const max = Number.isFinite(video.duration) ? video.duration : Number.MAX_SAFE_INTEGER;
        video.currentTime = clamp(video.currentTime + sign * 5, 0, max);
        showHUD(`${State.currentDelta < 0 ? '⏪ -' : '⏩ +'}${Math.abs(State.currentDelta)}s`,
                targetContainer);
    }
}