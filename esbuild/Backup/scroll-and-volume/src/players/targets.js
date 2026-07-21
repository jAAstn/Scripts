import { createFullscreenHost } from '../features/fullscreen-host.js';
import { findPlayerContainer }   from './container.js';
import { getPlyrInstance }       from './plyr.js';
import { getJwPlayer }           from './jw.js';
import { getVideoJsPlayer }      from './videojs.js';

export function getFullscreenTarget(video, targetElement) {
    if (targetElement?.tagName === 'IFRAME') {
        return { type: 'iframe', element: targetElement };
    }
    const c = findPlayerContainer(video);
    if (c)   return { type: 'container', element: c };

    const plyr = getPlyrInstance(video);
    if (plyr?.fullscreen?.enter || plyr?.fullscreen?.toggle) {
        return { type: 'plyr', player: plyr };
    }
    const jw = getJwPlayer();
    if (jw?.setFullscreen) return { type: 'jw', player: jw };

    const vjs = getVideoJsPlayer(video);
    if (vjs?.requestFullscreen) return { type: 'videojs', player: vjs };

    return { type: 'host', element: createFullscreenHost(video) };
}

export function enterFullscreenTarget(target, video) {
    if (!target) return;
    switch (target.type) {
        case 'plyr':
            target.player.fullscreen.enter?.() ?? target.player.fullscreen.toggle?.();
            return;
        case 'jw':
            target.player.setFullscreen(true); return;
        case 'videojs':
            target.player.requestFullscreen(); return;
    }
    (target.element || video)?.requestFullscreen?.().catch(err => {
        console.warn('[Scroll.js] Fullscreen target failed, fallback to video', err);
        video?.requestFullscreen?.().catch(e => console.error(e));
    });
}

export function exitActiveFullscreen(video) {
    const plyr = getPlyrInstance(video);
    plyr?.fullscreen?.exit?.();
    if (plyr?.fullscreen?.exit) return;

    const jw = getJwPlayer();
    jw?.setFullscreen?.(false);
    if (jw?.setFullscreen) return;

    const vjs = getVideoJsPlayer(video);
    vjs?.exitFullscreen?.();
    if (vjs?.exitFullscreen) return;

    document.exitFullscreen().catch(err => console.error(err));
}