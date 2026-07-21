import { isTopFrame }                  from './core/utils.js';
import { injectGlobalStyles }           from './core/styles.js';
import { applyManualScrollRules }       from './core/sites.js';
import { initPornoneFix }               from './site-fixes/pornone.js';
import { initAutoScroll }               from './features/auto-scroll.js';
import { initFullscreenHandlers }       from './features/fullscreen-handlers.js';
import { initMouse4 }                   from './features/mouse-4.js';
import { attachWheelListener, detachWheelListener } from './features/wheel.js';

// Performance-Guard: nur im Top-Frame
if (isTopFrame()) {
    injectGlobalStyles();
    initPornoneFix();
    applyManualScrollRules();
    initAutoScroll();
    initFullscreenHandlers({
        onEnterFullscreen: attachWheelListener,
        onExitFullscreen:  detachWheelListener,
    });
    initMouse4();
}