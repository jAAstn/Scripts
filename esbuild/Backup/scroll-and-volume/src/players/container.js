import { STRONG_PLAYER_CONTAINER_SELECTOR,
         GENERIC_PLAYER_CONTAINER_SELECTOR,
         PLAYER_CONTROL_SELECTOR } from './selectors.js';
import { elHasPlayerHints } from '../core/utils.js';

export function markFullscreenRoot(el) {
    if (el?.classList) el.classList.add('video-control-fullscreen-root');
    return el;
}

export function findPlayerContainer(video) {
    if (!video) return null;

    let p = video.closest(STRONG_PLAYER_CONTAINER_SELECTOR);
    if (p) return markFullscreenRoot(p);

    p = video.closest(GENERIC_PLAYER_CONTAINER_SELECTOR);
    if (p?.querySelector(PLAYER_CONTROL_SELECTOR)) return markFullscreenRoot(p);

    let current = video.parentElement;
    let depth   = 0;
    while (current && current !== document.body && depth < 5) {
        if (elHasPlayerHints(current) && current.querySelector(PLAYER_CONTROL_SELECTOR)) {
            return markFullscreenRoot(current);
        }
        current = current.parentElement;
        depth++;
    }
    return null;
}