import { matchesSite } from './utils.js';
import { setSiteSpecificScrollAction } from '../features/scroll-handler.js';

export const SITE_RULES = {
    mouse4Exclude: [
        'youtube.com', 'youtu.be',
        'supjav.com', 'javdoe.to',
        'fullporner.com', 'hentaimama.io',
        'xvideos.com', 'watchhentai',
        'oppai.stream', 'streamtapeadblockuser',
        'cyberfile.me',
    ],
    autoScrollBlacklist: [
        'youtube.com', 'youtu.be',
        'reddit.com', 'twitter.com', 'x.com', 'instagram.com',
        'tiktok.com', 'facebook.com',
        'steamcommunity.com', 'store.steampowered.com',
        'gofile.io',
    ],
    manualScroll: [
        { site: 'eporner.',          selector: 'video',                                offset: 40 },
        { site: 'bunkr.',            selector: 'video, img.relative.z-20',              offset: 66.5 },
        { site: 'hqporner.com',      selector: 'video',                                offset: -500 },
        { site: 'porntrex.com',      selector: 'img',                                  offset: -50 },
        { site: 'filester.',         selector: '.w-full.max-w-4xl.mx-auto.px-4.py-10',  offset: -235 },
    ],
};

export const allowMouse4 = !SITE_RULES.mouse4Exclude.some(matchesSite);
export const isAutoScrollBlacklisted = SITE_RULES.autoScrollBlacklist.some(matchesSite);

export function applyManualScrollRules() {
    SITE_RULES.manualScroll.forEach(rule => {
        if (matchesSite(rule.site)) {
            setSiteSpecificScrollAction(rule.selector, rule.offset);
        }
    });
}