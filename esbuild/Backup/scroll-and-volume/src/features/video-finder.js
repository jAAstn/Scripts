import { qa } from '../core/utils.js';
import { MIN_VIDEO_WIDTH } from '../core/config.js';
import { State } from '../core/state.js';

const videoSelectors = [
    '.video-js video', '.vjs-player video',
    '.plyr video', '.jwplayer video',
    '.fp-player video', '.kt-player video',
    '.html5-video-player video',
    '.fluid-player video', '.fluid_video_wrapper video',
    '.bitmovin-player video', '.shaka-player video',
    '.flowplayer video', '.vgplayer video',
    '.mejs-container video',
    '[data-player] video', '[data-video-player] video',
    '.video-container video', '.video-wrapper video',
    '.player-container video', '.player-wrapper video',
    '.media-player video', '.media-container video',
    'main > video',
    'video:not(.preview-video):not([class*="preview"])',
    'video',
];

function isPreviewVideo(video) {
    return !!video?.matches && (
        video.matches('.preview-video, [class*="preview"], [class*="thumbnail"]') ||
        video.parentElement?.matches?.('.preview-container, .thumbnail-container')
    );
}

export function isPreview(video) { return isPreviewVideo(video); }

export function findBestVideo() {
    const cached = State.cachedBestVideo;
    if (cached?.isConnected
        && cached.offsetWidth >= MIN_VIDEO_WIDTH
        && !isPreviewVideo(cached)
        && cached.offsetParent !== null) {
        return cached;
    }

    const all = qa('video');
    if (all.length === 0) return null;

    for (const sel of videoSelectors) {
        const el = document.querySelector(sel);
        if (el?.tagName === 'VIDEO'
            && el.offsetWidth >= MIN_VIDEO_WIDTH
            && !isPreviewVideo(el)) {
            State.cachedBestVideo = el;
            return el;
        }
    }

    const candidates = all.filter(v =>
        v.offsetWidth >= MIN_VIDEO_WIDTH && !isPreviewVideo(v));
    if (candidates.length === 0) return null;

    State.cachedBestVideo = candidates.reduce((best, v) =>
        (v.offsetWidth * v.offsetHeight > best.offsetWidth * best.offsetHeight) ? v : best
    );
    return State.cachedBestVideo;
}

export function invalidateVideoCache() { State.cachedBestVideo = null; }