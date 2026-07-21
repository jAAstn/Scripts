import { matchesSite } from '../core/utils.js';

export function initPornoneFix() {
    if (!matchesSite('pornone.com')) return;

    window.addEventListener('error', e => {
        if (e.filename?.includes('video-') && e.message?.includes('classList')) {
            e.preventDefault();
            e.stopPropagation();
            console.warn('[Scroll.js] Unterdrückter pornone classList-Fehler:', e.message);
        }
    }, true);
}