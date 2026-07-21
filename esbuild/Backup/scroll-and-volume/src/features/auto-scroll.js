import { State }                       from '../core/state.js';
import { isAutoScrollBlacklisted }     from '../core/sites.js';
import { findBestVideo, invalidateVideoCache } from './video-finder.js';

export function initAutoScroll() {
    if (isAutoScrollBlacklisted) return;
    startUniversalAutoScroll();
}

function startUniversalAutoScroll() {
    const tick = () => {
        if (document.readyState === 'complete') {
            setTimeout(universalAutoScroll, 500);
        } else {
            window.addEventListener('load', () => setTimeout(universalAutoScroll, 500));
        }
    };
    tick();
    setTimeout(() => waitForVideoAndScroll(0), 500);
    setupObserver();
}

function universalAutoScroll() {
    if (isAutoScrollBlacklisted || State.siteSpecificScrollAction || State.autoScrollDone) return;

    const video = findBestVideo();
    if (!video) return;
    if (document.visibilityState !== 'visible') return;

    video.scrollIntoView({ behavior: 'smooth', block: 'center' });
    State.autoScrollDone = true;
    State.hasScrolledWhileVisible = true;
    State.autoScrollObserver?.disconnect();

    video.addEventListener('loadedmetadata', () => {
        if (!State.siteSpecificScrollAction) {
            video.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    }, { once: true });

    // Capture last position for FS-Exit scroll-back
    State.siteSpecificScrollAction = () => {
        const v = findBestVideo();
        if (v) v.scrollIntoView({ behavior: 'auto', block: 'center' });
    };
}

function waitForVideoAndScroll(retries = 0) {
    if (isAutoScrollBlacklisted || State.siteSpecificScrollAction || State.autoScrollDone) return;
    universalAutoScroll();
    if (!State.autoScrollDone && retries < 15) {
        setTimeout(() => waitForVideoAndScroll(retries + 1), 500);
    }
}

function setupObserver() {
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible' && !State.hasScrolledWhileVisible) {
            State.autoScrollDone = false;
            waitForVideoAndScroll(0);
        }
    });

    State.autoScrollObserver = new MutationObserver(mutations => {
        if (State.autoScrollDone || isAutoScrollBlacklisted || State.siteSpecificScrollAction) {
            State.autoScrollObserver?.disconnect();
            return;
        }
        const hasPotentialVideo = mutations.some(m =>
            Array.from(m.addedNodes).some(n =>
                n.nodeName === 'VIDEO' || (n.nodeType === 1 && n.querySelector('video'))
            )
        );
        if (!hasPotentialVideo) return;
        invalidateVideoCache();
        clearTimeout(State.autoScrollObserverTimer);
        State.autoScrollObserverTimer = setTimeout(universalAutoScroll, 250);
    });

    const start = () => {
        const root = document.body || document.documentElement;
        if (root) State.autoScrollObserver.observe(root, { childList: true, subtree: true });
        else document.addEventListener('DOMContentLoaded', start, { once: true });
    };
    start();
}