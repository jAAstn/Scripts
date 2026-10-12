// ==UserScript==
// @name         R34 Scroll/Arrow rewind + Space pause + 2TapRewind Disable + MMB Fullscreen
// @namespace    http://tampermonkey.net/
// @version      3.3
// @description  Перемотка скроллом/стрелками, пауза пробелом. Блокировка перемотки по краям экрана. Фулскрин СКМ
// @match        https://rule34video.com/video/*
// @grant        none
// @run-at       document-start
// @icon         https://www.google.com/s2/favicons?sz=64&domain=rule34video.com
// @all-frames   true
// @downloadURL https://update.sleazyfork.org/scripts/557937/R34%20ScrollArrow%20rewind%20%2B%20Space%20pause%20%2B%202TapRewind%20Disable%20%2B%20MMB%20Fullscreen.user.js
// @updateURL https://update.sleazyfork.org/scripts/557937/R34%20ScrollArrow%20rewind%20%2B%20Space%20pause%20%2B%202TapRewind%20Disable%20%2B%20MMB%20Fullscreen.meta.js
// ==/UserScript==

(function() {
    'use strict';

    // === НАСТРОЙКИ ===
    const CONFIG = {
        wheelStep: 1,           // Шаг перемотки колесиком мыши (сек)
        arrowRightStep: 5,      // Стрелка вправо (сек)
        arrowLeftStep: -5,      // Стрелка влево (сек)
        arrowDownStep: 30,      // Стрелка вниз (сек)
        arrowUpStep: -30,       // Стрелка вверх (сек)
        seekZoneThreshold: 0.4 // Зона по краям для блокировки (40% слева и справа)
    };

    const IGNORE_CLASS = 'fp-controls';
    // =================

    let videoElement = null;
    let playerContainer = null;
    let keyboardMouseAttached = false;

    function togglePlayPause() {
        if (!videoElement) {
            videoElement = document.querySelector('video');
        }
        if (!videoElement) return;
        videoElement.paused ? videoElement.play() : videoElement.pause();
    }

    function toggleFullscreen() {
        const fsBtn = document.querySelector('.fp-fullscreen') || document.querySelector('.fp-screen');
        if (fsBtn) {
            fsBtn.click();
            return;
        }

        const fsElement = document.fullscreenElement || document.webkitFullscreenElement;
        const target = document.querySelector('#kt_player') || playerContainer || document.querySelector('.fp-player') || videoElement;

        if (fsElement) {
            if (document.exitFullscreen) document.exitFullscreen();
            else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
        } else if (target) {
            if (target.requestFullscreen) target.requestFullscreen();
            else if (target.webkitRequestFullscreen) target.webkitRequestFullscreen();
        }
    }

    function seekVideo(seconds) {
        if (!videoElement) {
            videoElement = document.querySelector('video');
        }
        if (!videoElement || videoElement.readyState < 1) return;
        let t = videoElement.currentTime + seconds;
        videoElement.currentTime = Math.min(videoElement.duration || 0, Math.max(0, t));
    }

    // --- ЧАСТЬ 1: МЫШЬ И КЛАВИАТУРА ---

    function onWheel(e) {
        playerContainer = playerContainer || document.querySelector('#kt_player') || document.querySelector('.fp-player') || document.querySelector('.flowplayer');
        if (!playerContainer || !playerContainer.contains(e.target)) return;

        e.preventDefault();
        e.stopPropagation();

        if (e.deltaY > 0) seekVideo(CONFIG.wheelStep);
        else if (e.deltaY < 0) seekVideo(-CONFIG.wheelStep);
    }

    function onAuxClick(e) {
        if (e.button !== 1) return;
        playerContainer = playerContainer || document.querySelector('#kt_player') || document.querySelector('.fp-player') || document.querySelector('.flowplayer');
        if (!playerContainer || !playerContainer.contains(e.target)) return;

        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();
        toggleFullscreen();
    }

    function onMouseDown(e) {
        if (e.button === 1) {
            playerContainer = playerContainer || document.querySelector('#kt_player') || document.querySelector('.fp-player') || document.querySelector('.flowplayer');
            if (playerContainer && playerContainer.contains(e.target)) {
                e.preventDefault();
            }
        }
    }

    function onKeydown(e) {
        const tag = document.activeElement?.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return;

        const HANDLED_KEYS = ['Space', 'ArrowRight', 'ArrowLeft', 'ArrowDown', 'ArrowUp'];

        if (HANDLED_KEYS.includes(e.code)) {
            e.preventDefault();
            e.stopPropagation();
            e.stopImmediatePropagation();

            if (e.code === 'Space') togglePlayPause();
            else if (e.code === 'ArrowRight') seekVideo(CONFIG.arrowRightStep);
            else if (e.code === 'ArrowLeft') seekVideo(CONFIG.arrowLeftStep);
            else if (e.code === 'ArrowDown') seekVideo(CONFIG.arrowDownStep);
            else if (e.code === 'ArrowUp') seekVideo(CONFIG.arrowUpStep);
        }
    }

    // --- ЧАСТЬ 2: БЛОКИРОВКА ДВОЙНОГО НАЖАТИЯ ПО КРАЯМ ---

    function getRelativeX(event, element) {
        const rect = element.getBoundingClientRect();
        const clientX = event.clientX || (event.changedTouches && event.changedTouches[0] ? event.changedTouches[0].clientX : null);
        if (clientX === null || !rect.width) return null;
        return (clientX - rect.left) / rect.width;
    }

    function handleEdgeBlock(e) {
        if (e.button === 1) return;

        playerContainer = playerContainer || document.querySelector('#kt_player') || document.querySelector('.fp-player') || document.querySelector('.flowplayer');
        if (!playerContainer) return;

        const path = e.composedPath ? e.composedPath() : [];
        const isPlayer = path.some(el => el.classList && (el.classList.contains('fp-player') || el.classList.contains('flowplayer') || el.id === 'kt_player'));
        if (!isPlayer) return;

        const isVot = path.some(el => el.tagName === 'VOT-TRANSLATION' || (el.classList && String(el.classList.value).includes('vot')));
        if (isVot || (e.target.closest && e.target.closest('.' + IGNORE_CLASS))) {
            return;
        }

        const relativeX = getRelativeX(e, playerContainer);
        if (relativeX === null) return;

        if (relativeX <= CONFIG.seekZoneThreshold || relativeX >= (1 - CONFIG.seekZoneThreshold)) {
            e.stopImmediatePropagation();
            e.preventDefault();

            if (e.type === 'click') {
                togglePlayPause();
            }
        }
    }

    // --- ЧАСТЬ 3: СИНХРОНИЗАЦИЯ КЛАССА IS-FULLSCREEN ---

    function syncFullscreenClass() {
        const kt = document.querySelector('#kt_player');
        if (!kt) return;
        const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
        kt.classList.toggle('is-fullscreen', isFs);
    }

    // Инициализация перехватов на глобальном уровне
    function initGlobalHandlers() {
        if (keyboardMouseAttached) return;

        ['pointerdown', 'mousedown', 'touchstart', 'click', 'dblclick', 'touchend'].forEach(type => {
            window.addEventListener(type, handleEdgeBlock, true);
        });

        document.addEventListener('wheel', onWheel, { capture: true, passive: false });
        document.addEventListener('auxclick', onAuxClick, { capture: true, passive: false });
        document.addEventListener('mousedown', onMouseDown, { capture: true, passive: false });
        document.addEventListener('keydown', onKeydown, { capture: true, passive: false });

        document.addEventListener('fullscreenchange', syncFullscreenClass);
        document.addEventListener('webkitfullscreenchange', syncFullscreenClass);

        keyboardMouseAttached = true;
    }

    if (document.readyState === 'interactive' || document.readyState === 'complete') {
        initGlobalHandlers();
    } else {
        window.addEventListener('DOMContentLoaded', initGlobalHandlers);
    }
    initGlobalHandlers();
})();