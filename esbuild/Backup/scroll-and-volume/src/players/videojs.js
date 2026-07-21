export function getVideoJsPlayer(video) {
    return video?.player || video?.closest('.video-js, .vjs-player')?.player || null;
}