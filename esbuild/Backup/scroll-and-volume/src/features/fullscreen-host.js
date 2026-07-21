import { State } from '../core/state.js';

export function createFullscreenHost(video) {
    if (!video?.parentNode) return video;
    if (State.fullscreenHostState?.host?.contains(video)) return State.fullscreenHostState.host;

    restoreFullscreenHost();

    const placeholder = document.createComment('video-control-fullscreen-placeholder');
    const originalParent = video.parentNode;
    const originalNextSibling = video.nextSibling;

    const host = document.createElement('div');
    host.className = 'video-control-fullscreen-host';
    const w = video.offsetWidth  > 0 ? video.offsetWidth  + 'px' : '100%';
    const h = video.offsetHeight > 0 ? video.offsetHeight + 'px' : '100%';
    host.style.cssText = `
        position: relative;
        display: flex;
        align-items: center;
        justify-content: center;
        width: ${w}; height: ${h};
        max-width: 100%;
        background: #000;
        overflow: hidden;
    `;

    originalParent.insertBefore(placeholder, originalNextSibling);
    originalParent.insertBefore(host, placeholder);
    host.appendChild(video);

    State.fullscreenHostState = { video, host, placeholder, originalParent, originalNextSibling };
    return host;
}

export function restoreFullscreenHost() {
    const s = State.fullscreenHostState;
    if (!s) return;

    const { video, host, placeholder, originalParent, originalNextSibling } = s;

    if (video && originalParent) {
        if (originalNextSibling && originalNextSibling.parentNode === originalParent) {
            originalParent.insertBefore(video, originalNextSibling);
        } else if (placeholder?.parentNode === originalParent) {
            originalParent.insertBefore(video, placeholder);
        } else {
            originalParent.appendChild(video);
        }
    }
    placeholder?.parentNode?.removeChild(placeholder);
    host?.parentNode?.removeChild(host);
    State.fullscreenHostState = null;
}