import { getPageGlobal } from '../core/utils.js';

export function getJwPlayer() {
    const jw = getPageGlobal('jwplayer');
    if (typeof jw !== 'function') return null;
    try { return jw(); } catch { return null; }
}