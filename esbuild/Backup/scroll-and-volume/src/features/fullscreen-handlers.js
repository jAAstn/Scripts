import { State } from '../core/state.js';
import { createFullscreenHost, restoreFullscreenHost } from './fullscreen-host.js';
import { matchesSite } from '../core/utils.js';
import {
    PLAYER_CONTEXT_MENU_SELECTOR,
    GENERIC_PLAYER_CONTAINER_SELECTOR,
    STRONG_PLAYER_CONTAINER_SELECTOR,
} from '../players/selectors.js';

export function initFullscreenHandlers({ onEnterFullscreen, onExitFullscreen }) {

    // 1) Naked-<video>-Fullscreen → in Host-Wrapper umlenken
    document.addEventListener('fullscreenchange', () => {
        const fsEl = document.fullscreenElement;
        if (fsEl
            && fsEl.tagName === 'VIDEO'
            && (!fsEl.parentElement
                || !fsEl.parentElement.classList.contains('video-control-fullscreen-host'))) {
            document.exitFullscreen().then(() => {
                const host = createFullscreenHost(fsEl);
                host?.requestFullscreen();
            }).catch(err => console.warn('[Scroll.js] Native Fullscreen Override Fehler:', err));
        }
    });

    // 2) Lifecycle + Wheel + RMB-Block
    const onFsChange = () => {
        if (document.fullscreenElement) {
            startContextMenuObserver();
            const fsEl = document.fullscreenElement;
            State.lastActiveFullscreenVideo =
                fsEl.tagName === 'VIDEO' ? fsEl : fsEl.querySelector('video');
            onEnterFullscreen?.();
        } else {
            stopContextMenuObserver();
            onExitFullscreen?.();
            setTimeout(() => {
                restoreFullscreenHost();
                State.siteSpecificScrollAction?.();
                State.lastActiveFullscreenVideo?.scrollIntoView({
                    behavior: 'auto', block: 'center',
                });
            }, 100);
        }
    };
    document.addEventListener('fullscreenchange',       onFsChange);
    document.addEventListener('webkitfullscreenchange', onFsChange);

    // 3) Rechte Maustaste im Fullscreen auf Video → unterdrücken
    ['mousedown', 'pointerdown', 'contextmenu'].forEach(type => {
        document.addEventListener(type, e => {
            if (e.button !== 2 || !document.fullscreenElement) return;
            if (e.target instanceof HTMLVideoElement || e.target.closest?.('video')) {
                e.preventDefault();
                e.stopImmediatePropagation();
            }
        }, true);
    });
}

// ------- Context-Menu Observer (nur im Fullscreen) -------

export function removePlayerContextMenus(root) {
    const fsRoot = document.fullscreenElement;
    if (!fsRoot || !root || root.nodeType !== 1) return;

    const candidates = [];
    if (root.matches?.(PLAYER_CONTEXT_MENU_SELECTOR)) candidates.push(root);
    root.querySelectorAll?.(PLAYER_CONTEXT_MENU_SELECTOR).forEach(el => candidates.push(el));
    candidates.forEach(el => {
        if (fsRoot.contains(el)
            || el.closest?.(`${STRONG_PLAYER_CONTAINER_SELECTOR}, ${GENERIC_PLAYER_CONTAINER_SELECTOR}`)) {
            el.remove();
        }
    });
}

function startContextMenuObserver() {
    if (!State.contextMenuObserver) {
        if (matchesSite('pornone.com')) return;     // pornone auslassen
        State.contextMenuObserver = new MutationObserver(mutations => {
            mutations.forEach(m =>
                m.addedNodes.forEach(n => removePlayerContextMenus(n))
            );
        });
    }
    if (State.contextMenuObserverActive) return;
    const root = document.body || document.documentElement;
    if (!root) return;
    State.contextMenuObserver.observe(root, { childList: true, subtree: true });
    State.contextMenuObserverActive = true;
}

function stopContextMenuObserver() {
    if (!State.contextMenuObserver || !State.contextMenuObserverActive) return;
    State.contextMenuObserver.disconnect();
    State.contextMenuObserverActive = false;
}