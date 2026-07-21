export function getPlyrInstance(video) {
    const c = video?.closest('.plyr');
    return c?.plyr || c?.__plyr || null;
}