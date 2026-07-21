import { State }           from '../core/state.js';
import { SCROLL_RESET_MS } from '../core/config.js';

let hudState = { pending: false, message: '', container: null };

export function createHUD() {
    const d = document.createElement('div');
    d.id = 'video-control-hud';
    return d;
}

export function showHUD(message, container) {
    if (!container) return;
    hudState.message   = message;
    hudState.container = container;
    if (hudState.pending) return;
    hudState.pending = true;

    requestAnimationFrame(() => {
        hudState.pending = false;
        if (!State.hud) State.hud = createHUD();

        const target = document.fullscreenElement;
        if (!target || hudState.container !== target) return;
        if (State.hud.parentElement !== target) target.appendChild(State.hud);

        State.hud.textContent   = hudState.message;
        State.hud.style.display = 'block';
        void State.hud.offsetWidth;            // Force Reflow
        State.hud.style.opacity = '1';

        clearTimeout(State.hudTimeout);
        State.hudTimeout = setTimeout(() => {
            State.hud.style.opacity = '0';
            setTimeout(() => {
                if (State.hud) State.hud.style.display = 'none';
            }, 300);
            State.currentDelta = 0;
        }, SCROLL_RESET_MS);
    });
}