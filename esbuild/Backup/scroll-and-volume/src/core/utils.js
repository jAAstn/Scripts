// clamp(n, min, max)
export const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

// top-frame-check
export const isTopFrame = () => window === window.top;

// matchesSite('youtube.com') → true, wenn hostname ODER href den String enthält
export function matchesSite(site) {
    return location.hostname.includes(site) || location.href.includes(site);
}

// q als shorthand für short-lived querySelector
export const q = (sel, root = document) => root.querySelector(sel);
export const qa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

// unsichere Globals vom Page-Context holen (jwplayer, etc.)
export function getPageGlobal(name) {
    try {
        const w = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;
        return w[name];
    } catch { return undefined; }
}

// Lowercase class/id Heuristik
export function elHasPlayerHints(el) {
    const cls = (el?.className || '').toString().toLowerCase();
    const id  = (el?.id || '').toString().toLowerCase();
    return /(player|video[-_]?(wrap|container|box|holder|frame)|media[-_]?(wrap|container)|stream)/i.test(cls)
        || /(player|video)/i.test(id);
}