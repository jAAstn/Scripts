// Zentrales, mutables State-Objekt.
// Direkt-Imports in andere Module:   import { State } from '../core/state.js';
// Mutation:                          State.x = …
export const State = {
    // --- Auto-Scroll ---
    autoScrollDone: false,
    hasScrolledWhileVisible: false,
    autoScrollObserverTimer: null,
    autoScrollObserver: null,

    // --- Site-Regeln ---
    siteSpecificScrollAction: null,   // ()=>void, gesetzt von scroll-handler oder auto-scroll

    // --- Video-Cache ---
    cachedBestVideo: null,

    // --- Fullscreen ---
    lastActiveFullscreenVideo: null,  // das <video>, das im letzten FS war
    fullscreenHostState: null,        // { video, host, placeholder, originalParent, originalNextSibling }

    // --- HUD ---
    hud: null,
    hudTimeout: null,

    // --- Wheel / Seek ---
    currentDelta: 0,
    lastScrollTime: Date.now(),

    // --- Mouse 4 ---
    lastMouse4Time: 0,

    // --- Context-Menu Observer ---
    contextMenuObserver: null,
    contextMenuObserverActive: false,
};