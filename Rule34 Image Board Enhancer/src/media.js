// media.js – Resize/Autoplay/Scroll für Bild & Video auf der Post-Ansicht.
// State (Fenster-/Content-Proportionen, resizeReady) ist modul-lokal,
// Einstellungen kommen aus settings.js, Selektoren aus core.js `state`.
// Verhalten identisch zum Original (fitContent/scrollToContent über
// setTimeout-Delays, applyResize setzt width/height-Attribute und entfernt
// danach den Style – beim Fluid-Player inline Styles).
import { state, computeFit, debounce, isTyping } from './core.js';
import { settings } from './settings.js';

let currentWindowWidth = 0;
let currentWindowHeight = 0;
let currentWindowAspect = 0;
let contentTrueWidth = 0;
let contentTrueHeight = 0;
let contentTrueAspect = 0;
let resizeReady = false;

function getWindowProps() {
    currentWindowWidth = document.documentElement.clientWidth;
    currentWindowHeight = document.documentElement.clientHeight;
    const sidebar = document.querySelector('.sidebar') || document.querySelector('#tag-sidebar');

    if (sidebar && sidebar.offsetParent !== null) { // Prüft auf is:visible
        const style = window.getComputedStyle(sidebar);
        const outerWidth = sidebar.offsetWidth + parseFloat(style.marginLeft) + parseFloat(style.marginRight);
        currentWindowWidth = currentWindowWidth - outerWidth - 20;
    }
    if (currentWindowWidth !== 0 && currentWindowHeight !== 0) {
        currentWindowAspect = currentWindowWidth / currentWindowHeight;
    }
}

export function getContentProps() {
    const img = document.querySelector(`${state.containerDOM} ${state.imageDOM}`);
    const video = document.querySelector(`${state.containerDOM} video`);

    if (img) {
        if (img.videoWidth) {
            contentTrueWidth = img.videoWidth;
            contentTrueHeight = img.videoHeight;
        } else {
            contentTrueWidth = img.naturalWidth || img.width;
            contentTrueHeight = img.naturalHeight || img.height;
        }
    } else if (video) {
        contentTrueWidth = video.videoWidth;
        contentTrueHeight = video.videoHeight;
    }

    if (contentTrueWidth !== 0 && contentTrueHeight !== 0) {
        contentTrueAspect = contentTrueWidth / contentTrueHeight;
    }
    resizeReady = true;
}

function applyResize(el, isFluidPlayer = false) {
    if (!el) return;
    el.style.maxWidth = '';

    const fit = computeFit(currentWindowAspect, contentTrueAspect, currentWindowWidth, currentWindowHeight);
    if (isFluidPlayer) {
        el.style.width = fit.width + 'px';
        el.style.height = fit.height + 'px';
    } else {
        el.width = fit.width;
        el.height = fit.height;
    }

    if (!isFluidPlayer) el.removeAttribute('style');
}

export function scrollToContent(delay) {
    setTimeout(() => {
        const target = document.querySelector(`${state.containerDOM} ${state.imageDOM}`) ||
            document.querySelector(`${state.containerDOM} ${state.playerDOM}`) ||
            document.querySelector(`${state.containerDOM} video`);
        if (target) {
            target.scrollIntoView({ behavior: 'auto', block: 'start' });
        }
    }, delay);
}

export function fitContent(delay) {
    setTimeout(() => {
        if (resizeReady) {
            getWindowProps();
            const img = document.querySelector(`${state.containerDOM} ${state.imageDOM}`);
            const player = document.querySelector(`${state.containerDOM} ${state.playerDOM}`);
            const video = document.querySelector(`${state.containerDOM} video`);

            if (img) applyResize(img, false);
            else if (player) applyResize(player, true);
            else if (video) applyResize(video, false);
        }
    }, delay);
}

function removeFluidPlayer() {
    const player = document.querySelector(state.playerDOM);
    const sourceVideo = document.querySelector(`${state.containerDOM} video`) || document.querySelector(`${state.containerDOM} video source`);
    if (player && sourceVideo && sourceVideo.src) {
        const newVideo = document.createElement('video');
        newVideo.src = sourceVideo.src;
        newVideo.controls = true;
        player.replaceWith(newVideo);
    }
}

export function enhanceContent() {
    if (state.site === 'gelbooru.com') {
        document.querySelectorAll('video:not([id])').forEach(v => v.remove());
    }
    if (settings.removeFluid && document.querySelector(state.playerDOM)) removeFluidPlayer();

    const video = document.querySelector(`${state.containerDOM} video`);
    const img = document.querySelector(`${state.containerDOM} ${state.imageDOM}`);

    if (video || img) {
        if (settings.alwaysShowScrollbars) document.documentElement.style.overflow = 'scroll';
        getContentProps();
        if (settings.resizeImageToFit) fitContent(0);
        if (settings.autoScrollToContent) {
            scrollToContent(0);
            let firstRun = true;
            window.addEventListener('focus', () => {
                if (firstRun) { scrollToContent(0); firstRun = false; }
            });
        }
    }

    if (video) {
        video.autoplay = settings.autoplayVideos;
        video.volume = settings.videoVolume;
        video.loop = true;

        if (settings.autoplayVideos) video.play().catch(e => console.warn("Autoplay prevented:", e));
        else video.pause();

        video.addEventListener('loadedmetadata', () => {
            getContentProps();
            if (settings.resizeVideoToFit) fitContent(200);
            if (settings.autoScrollToContent) scrollToContent(200);
            video.play().catch(e => console.warn("Autoplay prevented:", e));
        });
    } else if (img) {
        img.addEventListener('load', () => {
            getContentProps();
            if (settings.resizeImageToFit) fitContent(200);
            if (settings.autoScrollToContent) scrollToContent(200);
        });
    }
}

export function addWindowEvents() {
    if (settings.updateWithWindowResize) {
        window.addEventListener('resize', debounce(() => {
            fitContent(0);
            if (settings.updateScrollOnWindowResize) scrollToContent(0);
        }, 150));
    }
}

export function keyboardShortcuts() {
    document.addEventListener('keyup', (e) => {
        // v2.0.7: Shortcuts nicht feuern, wenn der Nutzer gerade in ein
        // Eingabefeld tippt (Suchfeld etc.) – isTyping-Guard wie im Combined Scripts.
        if (isTyping()) return;

        if (state.changeKeyboardShortcut && e.code === 'Escape') {
            document.getElementById('resizeButton').innerHTML = settings.resizeButton;
            document.getElementById('scrollButton').innerHTML = settings.scrollButton;
            state.changeKeyboardShortcut = false;
        }
        if (!state.changeKeyboardShortcut) {
            if (e.code === settings.resizeButton) { getContentProps(0); fitContent(0); }
            else if (e.code === settings.scrollButton) scrollToContent(0);
        } else if (state.changeKeyboardShortcut === 'resizeButton') {
            settings.resizeButton = e.code;
            document.getElementById('resizeButton').innerHTML = e.code;
            state.changeKeyboardShortcut = false;
        } else if (state.changeKeyboardShortcut === 'scrollButton') {
            settings.scrollButton = e.code;
            document.getElementById('scrollButton').innerHTML = e.code;
            state.changeKeyboardShortcut = false;
        }
    });
}
