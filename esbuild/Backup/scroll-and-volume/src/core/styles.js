const GLOBAL_CSS = `
/* Fullscreen-Root/Host für Player-Container und Fallback-Hosts */
.video-control-fullscreen-root:fullscreen,
.video-control-fullscreen-root:-webkit-full-screen,
.video-control-fullscreen-host:fullscreen,
.video-control-fullscreen-host:-webkit-full-screen {
    background: #000 !important;
    display: flex !important;
    align-items: center !important;
    justify-content: center !important;
    width: 100vw !important;
    height: 100vh !important;
    margin: 0 !important;
    padding: 0 !important;
    border: none !important;
    position: fixed !important;
    top: 0 !important;
    left: 0 !important;
    overflow: hidden !important;
}
.video-control-fullscreen-root:fullscreen video,
.video-control-fullscreen-root:-webkit-full-screen video,
.video-control-fullscreen-host:fullscreen video,
.video-control-fullscreen-host:-webkit-full-screen video,
video:fullscreen,
video:-webkit-full-screen {
    width: 100vw !important; height: 100vh !important;
    max-width: 100vw !important; max-height: 100vh !important;
    object-fit: contain !important;
    margin: 0 !important; padding: 0 !important;
    top: 0 !important; left: 0 !important;
    transform: none !important; display: block !important;
}
#video-control-hud {
    position: absolute !important;
    left: 50% !important; top: 40px !important;
    transform: translateX(-50%) !important;
    padding: 8px 16px !important;
    background: rgba(0, 0, 0, 0.85) !important;
    color: rgb(0, 255, 0) !important;
    border: 2px solid rgb(0, 255, 0) !important;
    border-radius: 8px !important;
    font-size: 20px !important;
    font-weight: bold !important;
    pointer-events: none !important;
    z-index: 2147483647 !important;
    transition: opacity 300ms ease !important;
    display: none;
    opacity: 0;
}
`;

export function injectGlobalStyles() {
    if (document.getElementById('video-control-global-style')) return;
    const s = document.createElement('style');
    s.id = 'video-control-global-style';
    s.textContent = GLOBAL_CSS;
    (document.head || document.documentElement).appendChild(s);
}

export function removeGlobalStyles() {
    document.getElementById('video-control-global-style')?.remove();
}