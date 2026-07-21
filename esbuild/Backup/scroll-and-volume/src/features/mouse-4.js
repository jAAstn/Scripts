import { State }                       from '../core/state.js';
import { MIN_VIDEO_WIDTH }             from '../core/config.js';
import { allowMouse4 }                 from '../core/sites.js';
import { findBestVideo }               from './video-finder.js';
import { enterFullscreenTarget, exitActiveFullscreen,
         getFullscreenTarget }         from '../players/targets.js';

const PORNONE_VIDEO_RE =
    /^https?:\/\/pornone\.com\/[^/]+\/[^/]+\/[^/]+\/?(?:#related[1-5])?$/;

export function initMouse4() {
    if (!allowMouse4) return;
    const handler = e => onMouse4(e);
    window.addEventListener('pointerdown', handler, { capture: true, passive: false });
    window.addEventListener('mousedown',   handler, { capture: true, passive: false });
}

function onMouse4(e) {
    if (e.button !== 3) return;

    const now = Date.now();
    if (now - State.lastMouse4Time < 150) {
        e.preventDefault(); e.stopPropagation();
        return;
    }

    const target = document.elementFromPoint(e.clientX, e.clientY);

    if (PORNONE_VIDEO_RE.test(location.href) && target?.closest('.js-related')) return;
    if (target?.closest('.mbcontent, .h-thumb-video, .video-preview')) return;

    // Fullscreen aktiv → beenden
    if (document.fullscreenElement) {
        e.preventDefault(); e.stopPropagation();
        State.lastMouse4Time = now;
        const active = document.fullscreenElement.tagName === 'VIDEO'
            ? document.fullscreenElement
            : (document.fullscreenElement.querySelector('video') || State.lastActiveFullscreenVideo);

        if (document.activeElement && document.activeElement.tagName !== 'BODY') {
            document.activeElement.blur?.();
        }
        exitActiveFullscreen(active);
        return;
    }

    // Iframe → Fullscreen via iframe-container
    if (target?.tagName === 'IFRAME') {
        e.preventDefault(); e.stopPropagation();
        State.lastMouse4Time = now;
        enterFullscreenTarget(getFullscreenTarget(null, target), null);
        return;
    }

    // Video suchen
    let video = target?.closest('video')
             || target?.parentElement?.querySelector('video')
             || target?.closest('div, figure, .player, .video-wrapper')?.querySelector('video');

    if (!video) video = findBestVideo();
    if (!video || (video.offsetWidth > 0 && video.offsetWidth < MIN_VIDEO_WIDTH)) return;

    e.preventDefault(); e.stopPropagation();
    State.lastMouse4Time = now;
    State.lastActiveFullscreenVideo = video;
    enterFullscreenTarget(getFullscreenTarget(video, target), video);
}