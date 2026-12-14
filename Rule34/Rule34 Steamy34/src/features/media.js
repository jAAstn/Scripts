// features/media.js – Bild an das Fenster anpassen, Autoplay, Video-Bedienleiste
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 8146–8631.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.

import { CONFIG, isPostView, onReady } from '../core/settings.js';
import { getOriginalUrl, getTagFromRow, isLongStrip, s34EditFromLink, setPostStripReset, setStripZoom, showPictureZoom, showStripZoom, stepStripZoom, stripWidth, stripZoom, wheelZoomFactor } from '../core/helpers.js';
import { blockedTagsOf } from './blocklist.js';
import { autoMute, setVideoPrefs } from './api.js';
import { besideMedia } from './popup-zoom.js';
// =====================================================================
//  2c. VIDEO CONTROLS IN STEAMY'S LOOK (3.19, #19)
//  The popup's videos and the post page's (instead of Fluid Player's bar):
//  play, a seek bar (with what's loaded), time, volume, speed, loop and
//  full screen. The bar fades while a video plays and you don't move the
//  mouse. Keys: Space or K play / pause, J and . jump 5 s back / on.
//  Settings → Popup & post page → Video controls: steamy34's or the
//  browser's own.
// =====================================================================

const VP_SVG = {
    play: '<path d="M8 5.5v13l10.5-6.5z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="6.5" y="5" width="3.8" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.7" y="5" width="3.8" height="14" rx="1" fill="currentColor" stroke="none"/>',
    vol: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M15.5 9a4 4 0 0 1 0 6"/><path d="M18 6.5a7.5 7.5 0 0 1 0 11"/>',
    mute: '<path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" fill="currentColor" stroke="none"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>',
    loop: '<path d="M17 2l3 3-3 3"/><path d="M4 11V9a4 4 0 0 1 4-4h12"/><path d="M7 22l-3-3 3-3"/><path d="M20 13v2a4 4 0 0 1-4 4H4"/>',
    full: '<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
    unfull: '<path d="M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5"/>'
};

const vpIcon = k => '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + VP_SVG[k] + '</svg>';

const VP_RATES = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 2];


function vpTime(s) {
    if (!isFinite(s) || s < 0) s = 0;
    s = Math.floor(s);
    const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, sec = s % 60;
    return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(sec).padStart(2, '0');
}


export const useSteamyControls = () => CONFIG.videoControls !== 'browser';


// host: the element the bar sits in (it is positioned over the video's box)
export function attachVideoControls(video, host) {
    if (!video || !host || video._s34Vp) return video && video._s34Vp;
    if (!useSteamyControls()) { video.controls = true; return null; }
    video.controls = false;
    document.documentElement.classList.add('s34-vp-on');
    if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
    host.classList.add('s34-vp-host');

    const bar = document.createElement('div');
    bar.className = 's34-vp';
    bar.innerHTML = `
            <div class="s34-vp-seek" role="slider" tabindex="0" aria-label="Seek" aria-valuemin="0">
                <div class="s34-vp-track"><div class="s34-vp-buf"></div><div class="s34-vp-done"></div></div>
                <div class="s34-vp-knob"></div>
                <div class="s34-vp-tip"></div>
            </div>
            <div class="s34-vp-row">
                <span class="s34-vp-btn s34-vp-play" role="button" tabindex="0"></span>
                <span class="s34-vp-vol">
                    <span class="s34-vp-btn s34-vp-mute" role="button" tabindex="0"></span>
                    <input type="range" class="s34-vp-volrange" min="0" max="1" step="0.02" aria-label="Volume">
                </span>
                <span class="s34-vp-time">0:00 / 0:00</span>
                <span class="s34-vp-gap"></span>
                <span class="s34-vp-btn s34-vp-rate" role="button" tabindex="0" title="Speed – click: faster, Shift + click: slower"></span>
                <span class="s34-vp-btn s34-vp-loop" role="button" tabindex="0"></span>
                <span class="s34-vp-btn s34-vp-full" role="button" tabindex="0"></span>
            </div>`;
    const big = document.createElement('span');
    big.className = 's34-vp-big';
    big.setAttribute('aria-hidden', 'true');
    big.innerHTML = vpIcon('play');
    host.appendChild(big);
    host.appendChild(bar);
    const $ = s => bar.querySelector(s);
    const seek = $('.s34-vp-seek'), buf = $('.s34-vp-buf'), done = $('.s34-vp-done'), knob = $('.s34-vp-knob'), tip = $('.s34-vp-tip');
    const playBtn = $('.s34-vp-play'), muteBtn = $('.s34-vp-mute'), volRange = $('.s34-vp-volrange');
    const timeEl = $('.s34-vp-time'), rateBtn = $('.s34-vp-rate'), loopBtn = $('.s34-vp-loop'), fullBtn = $('.s34-vp-full');

    // ---- sits on the video's box (the video is fitted inside its host) ----
    function place() {
        if (!bar.isConnected) { if (video._s34Vp) video._s34Vp.destroy(); return; }
        const h = host.getBoundingClientRect(), v = video.getBoundingClientRect();
        let { left, top, width, height } = { left: v.left - h.left, top: v.top - h.top, width: v.width, height: v.height };
        // the picture inside the video box (object-fit: contain)
        const vw = video.videoWidth, vh = video.videoHeight;
        if (vw && vh && width && height) {
            const s = Math.min(width / vw, height / vh);
            const pw = vw * s, ph = vh * s;
            left += (width - pw) / 2; top += (height - ph) / 2; width = pw; height = ph;
        }
        left += host.scrollLeft; top += host.scrollTop;
        Object.assign(bar.style, { left: left + 'px', top: (top + height) + 'px', width: Math.max(0, width) + 'px' });
        Object.assign(big.style, { left: (left + width / 2) + 'px', top: (top + height / 2) + 'px' });
        bar.classList.toggle('s34-vp-narrow', width < 380);
    }
    let ro = null;
    try { ro = new ResizeObserver(place); ro.observe(video); ro.observe(host); } catch (e) {}
    window.addEventListener('resize', place);

    // ---- state → bar ----
    function showPlay() {
        const p = video.paused || video.ended;
        playBtn.innerHTML = vpIcon(p ? 'play' : 'pause');
        playBtn.title = (p ? 'Play' : 'Pause') + ' (Space or K)';
        host.classList.toggle('s34-vp-paused', p);
    }
    function showTime() {
        const d = video.duration, t = video.currentTime;
        const f = isFinite(d) && d > 0 ? Math.min(1, t / d) : 0;
        done.style.width = (f * 100) + '%';
        knob.style.left = (f * 100) + '%';
        timeEl.textContent = vpTime(t) + ' / ' + vpTime(d);
        seek.setAttribute('aria-valuemax', String(Math.floor(d || 0)));
        seek.setAttribute('aria-valuenow', String(Math.floor(t || 0)));
        let b = 0;
        try { for (let i = 0; i < video.buffered.length; i++) if (video.buffered.start(i) <= t + 0.5) b = Math.max(b, video.buffered.end(i)); } catch (e) {}
        buf.style.width = (isFinite(d) && d > 0 ? Math.min(100, b / d * 100) : 0) + '%';
    }
    function showVol() {
        const m = video.muted || video.volume === 0;
        muteBtn.innerHTML = vpIcon(m ? 'mute' : 'vol');
        muteBtn.title = m ? 'Sound on' : 'Mute';
        volRange.value = String(video.muted ? 0 : video.volume);
        volRange.style.setProperty('--s34-vp-v', (video.muted ? 0 : video.volume) * 100 + '%');
    }
    function showRate() { rateBtn.textContent = (video.playbackRate || 1) + '×'; rateBtn.classList.toggle('s34-on', video.playbackRate !== 1); }
    function showLoop() {
        loopBtn.innerHTML = vpIcon('loop');
        loopBtn.classList.toggle('s34-on', video.loop);
        loopBtn.title = video.loop ? 'Loop: on' : 'Loop: off';
    }
    function isFull() { return document.fullscreenElement === host; }
    function showFull() { fullBtn.innerHTML = vpIcon(isFull() ? 'unfull' : 'full'); fullBtn.title = isFull() ? 'Leave full screen' : 'Full screen (double click)'; }
    ['play', 'pause', 'ended'].forEach(ev => video.addEventListener(ev, () => { showPlay(); wake(); }));
    ['timeupdate', 'durationchange', 'progress', 'loadedmetadata', 'seeked'].forEach(ev => video.addEventListener(ev, showTime));
    video.addEventListener('loadedmetadata', place);
    video.addEventListener('volumechange', showVol);
    video.addEventListener('ratechange', showRate);
    document.addEventListener('fullscreenchange', () => { showFull(); place(); });

    // ---- actions ----
    function togglePlay() { if (video.paused || video.ended) { const p = video.play(); if (p && p.catch) p.catch(() => {}); } else video.pause(); }
    function jump(s) { if (isFinite(video.duration)) video.currentTime = Math.min(Math.max(0, video.currentTime + s), video.duration); wake(); }
    const act = (el, fn) => {
        el.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); fn(e); wake(); });
        el.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); fn(e); } });
    };
    act(playBtn, togglePlay);
    act(muteBtn, () => { if (video.muted || video.volume === 0) { video.muted = false; if (video.volume === 0) video.volume = 0.5; } else video.muted = true; });
    volRange.addEventListener('input', () => { const v = parseFloat(volRange.value); video.volume = v; video.muted = v === 0; });
    act(rateBtn, e => {
        const i = VP_RATES.indexOf(video.playbackRate);
        const n = VP_RATES[Math.min(VP_RATES.length - 1, Math.max(0, (i < 0 ? 3 : i) + (e.shiftKey ? -1 : 1)))];
        const next = n === video.playbackRate && !e.shiftKey ? VP_RATES[0] : n; // after 2×: back to the slowest
        video.playbackRate = next; video.defaultPlaybackRate = next;
        try { setVideoPrefs({ rate: next }); } catch (x) {}
    });
    act(loopBtn, () => { video.loop = !video.loop; try { setVideoPrefs({ loop: video.loop }); } catch (x) {} showLoop(); });
    act(fullBtn, toggleFull);
    function toggleFull() {
        if (isFull()) { document.exitFullscreen().catch(() => {}); return; }
        if (host.requestFullscreen) host.requestFullscreen().catch(() => {});
    }

    // seek bar: click / drag, a time above the mouse
    const fracAt = x => { const r = seek.getBoundingClientRect(); return Math.min(1, Math.max(0, (x - r.left) / Math.max(1, r.width))); };
    let dragging = false, wasPlaying = false;
    seek.addEventListener('pointerdown', e => {
        if (e.button !== 0 || !isFinite(video.duration)) return;
        e.preventDefault(); e.stopPropagation();
        dragging = true; wasPlaying = !video.paused;
        try { seek.setPointerCapture(e.pointerId); } catch (x) {}
        video.currentTime = fracAt(e.clientX) * video.duration;
        seek.classList.add('s34-vp-dragging');
    });
    seek.addEventListener('pointermove', e => {
        const f = fracAt(e.clientX);
        tip.textContent = vpTime(f * (video.duration || 0));
        tip.style.left = (f * 100) + '%';
        if (dragging) { video.currentTime = f * video.duration; showTime(); }
    });
    const endDrag = () => { if (!dragging) return; dragging = false; seek.classList.remove('s34-vp-dragging'); if (wasPlaying && video.paused) video.play().catch(() => {}); };
    seek.addEventListener('pointerup', endDrag);
    seek.addEventListener('pointercancel', endDrag);
    seek.addEventListener('keydown', e => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); jump(e.key === 'ArrowLeft' ? -5 : 5); }
    });
    bar.addEventListener('click', e => e.stopPropagation());
    bar.addEventListener('mousedown', e => e.stopPropagation());
    bar.addEventListener('dblclick', e => e.stopPropagation());

    // a click on the video: play / pause (a tap on a phone first shows the bar)
    let lastPointer = 'mouse';
    video.addEventListener('pointerdown', e => { lastPointer = e.pointerType; });
    video.addEventListener('click', e => {
        if (besideMedia(e)) return; // ((3.19) beside the video in the popup: that closes it)
        if (lastPointer === 'touch' && host.classList.contains('s34-vp-idle')) { wake(); return; }
        // (Fluid Player on post pages plays / pauses on a click itself - then we don't)
        const before = video.paused;
        setTimeout(() => { if (video.paused === before) togglePlay(); wake(); }, 60);
    });
    video.addEventListener('dblclick', e => { e.preventDefault(); toggleFull(); });

    // ---- the bar fades while playing and the mouse rests ----
    let idleTimer = 0;
    function wake() {
        host.classList.remove('s34-vp-idle');
        clearTimeout(idleTimer);
        idleTimer = setTimeout(() => {
            if (!video.paused && !dragging && !bar.matches(':hover') && !bar.contains(document.activeElement)) host.classList.add('s34-vp-idle');
        }, 2200);
    }
    host.addEventListener('pointermove', wake);
    host.addEventListener('pointerleave', () => { if (!video.paused) { clearTimeout(idleTimer); idleTimer = setTimeout(() => host.classList.add('s34-vp-idle'), 600); } });

    showPlay(); showTime(); showVol(); showRate(); showLoop(); showFull(); place(); wake();
    const ctl = { video, host, bar, place, togglePlay, jump,
        destroy() { try { ro && ro.disconnect(); } catch (e) {} window.removeEventListener('resize', place); bar.remove(); big.remove(); host.classList.remove('s34-vp-host', 's34-vp-idle', 's34-vp-paused'); } };
    video._s34Vp = ctl;
    setTimeout(place, 50); setTimeout(place, 400);
    return ctl;
}


// The keys: for the popup's video when it's open, else the post page's
function activeVideoControls() {
    const pv = document.querySelector('.s34-pv-overlay video.s34-pv-media');
    if (document.documentElement.classList.contains('s34-pv-open')) return pv && pv._s34Vp || null;
    const v = document.querySelector('#gelcomVideoPlayer, #content video');
    return v && v._s34Vp || null;
}


// Post page: Fluid Player's bar → ours (Fluid stays for everything else)
export function setupPostVideoControls() {
    if (!useSteamyControls()) return;
    const video = document.querySelector('#gelcomVideoPlayer, #content video');
    if (!video || video.tagName !== 'VIDEO') return;
    const go = () => {
        const host = video.closest('.fluid_video_wrapper') || video.parentElement;
        if (host.classList.contains('fluid_video_wrapper')) host.classList.add('s34-vp-fluid');
        attachVideoControls(video, host);
    };
    // Fluid Player builds its wrapper right after the page loads
    if (video.closest('.fluid_video_wrapper') || !document.querySelector('script[src*="fluidplayer"]')) go();
    else { let n = 0; const t = setInterval(() => { if (video.closest('.fluid_video_wrapper') || ++n > 20) { clearInterval(t); go(); } }, 150); }
}

// =====================================================================
//  2. FIT TO VIEWPORT + 3. AUTOPLAY
// =====================================================================

function setupMedia() {
    const img = document.querySelector('#image');
    const video = document.querySelector('#gelcomVideoPlayer, #content video');
    const media = video || img;
    if (!media) return;

    const notice = document.querySelector('#resized_notice');
    if (notice) notice.style.display = 'none';
    // (3.19) a Discord report: a post opened in a new tab landed far down the page.
    // We scroll to the picture while it's still small; when it grows to its fitted
    // size, the browser's scroll anchoring dragged the page down by the difference.
    document.documentElement.style.setProperty('overflow-anchor', 'none');

    function getBox() {
        if (video) {
            return video.closest('.fluid_video_wrapper') ||
                   document.getElementById('fluid_video_wrapper_gelcomVideoPlayer') ||
                   video;
        }
        return img;
    }

    function getNaturalSize() {
        if (video) return { w: video.videoWidth, h: video.videoHeight };
        return { w: img.naturalWidth, h: img.naturalHeight };
    }

    // Left edge of the content column - the sidebar is only read, never changed
    function getLeftEdge() {
        const column = media.closest('.content') || getBox().parentElement;
        return column.getBoundingClientRect().left + window.scrollX; // (page coordinates: the same when the page is scrolled sideways - 3.19)
    }

    function setSize(el, w, h) {
        el.removeAttribute('width');
        el.removeAttribute('height');
        el.style.setProperty('width', w + 'px', 'important');
        el.style.setProperty('height', h + 'px', 'important');
        el.style.setProperty('max-width', 'none', 'important');
        el.style.setProperty('max-height', 'none', 'important');
        el.style.setProperty('object-fit', 'contain', 'important');
    }

    // (Beta 3.7.2) Pictures can also be shown at their real size - a click
    // on the picture switches. Videos are always fitted.
    let realSize = !!img && !video && !CONFIG.fitToScreen;
    let postZoom = 1; // (3.19) Ctrl + scroll: times the fitted size (not kept - each post opens fitted)

    function fit() {
        const { w, h } = getNaturalSize();
        if (!w || !h) return;
        if (realSize) {
            setSize(img, w, h);
            img.style.setProperty('cursor', 'zoom-out', 'important');
            return;
        }
        if (img && !video) img.style.setProperty('cursor', 'zoom-in', 'important');

        // ((4.0, #2) rule34's ad column right of the picture: the picture stops there - the page scrolled sideways)
        let rightEdge = document.documentElement.clientWidth;
        const adCol = document.querySelector('#right-col .postViewSidebarRight');
        if (adCol) { const ar = adCol.getBoundingClientRect(); if (ar.width > 0 && ar.height > 40 && ar.left + window.scrollX > getLeftEdge()) rightEdge = Math.min(rightEdge, ar.left + window.scrollX); }
        const availW = rightEdge - getLeftEdge() - CONFIG.padding;
        const availH = window.innerHeight - CONFIG.padding * 2;

        let scale = Math.min(availW / w, availH / h);
        // long strips (comics): a reading column, the page scrolls (3.19: not
        // the whole screen width any more - Ctrl + scroll makes it wider)
        if (img && !video && isLongStrip(w, h)) scale = stripWidth(availW, availH, w) / w;
        if (!CONFIG.allowUpscale) scale = Math.min(scale, 1);
        if (img && !video && !isLongStrip(w, h)) scale *= postZoom;

        const newW = Math.floor(w * scale);
        const newH = Math.floor(h * scale);

        const box = getBox();
        setSize(box, newW, newH);
        if (video && box !== video) setSize(video, newW, newH);
    }

    function scrollIntoPlace() {
        if (!CONFIG.scrollToMedia || s34EditFromLink) return;
        const top = getBox().getBoundingClientRect().top + window.scrollY - CONFIG.padding;
        window.scrollTo({ top: Math.max(0, top) });
    }

    if (img && !video && CONFIG.useOriginalImage) {
        const original = getOriginalUrl();
        if (original && img.src !== original) img.src = original;
    }

    let scrolled = false;
    function fitAndScroll() {
        fit();
        if (!scrolled && getNaturalSize().w) {
            scrolled = true;
            scrollIntoPlace();
        }
    }
    // (3.19) Until you scroll (or click / press a key) yourself, the picture stays
    // where it should be while the page settles: the picture growing to its size, the
    // tags loading above it. (A tab opened in the background settles once you look.)
    if (CONFIG.scrollToMedia && typeof ResizeObserver === 'function') {
        let yours = false, visibleAt = document.visibilityState === 'visible' ? Date.now() : 0;
        ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(ev => window.addEventListener(ev, () => { yours = true; }, { passive: true, capture: true }));
        document.addEventListener('visibilitychange', () => { if (!visibleAt && document.visibilityState === 'visible') visibleAt = Date.now(); });
        const ro = new ResizeObserver(() => {
            if (yours || (visibleAt && Date.now() - visibleAt > 5000)) { ro.disconnect(); return; }
            if (scrolled) scrollIntoPlace();
        });
        ro.observe(document.body);
        ro.observe(getBox());
        // ((4.0) and the boxes around the picture: a page with a fixed body height
        // grew inside it - steamy34's sidebar tools above the picture went unseen)
        for (let e = getBox().parentElement; e && e !== document.body && e !== document.documentElement; e = e.parentElement) ro.observe(e);
    }

    if (img) img.addEventListener('load', fitAndScroll);
    if (img && !video) {
        img.addEventListener('click', () => {
            const { w, h } = getNaturalSize();
            if (!w || !h) return;
            if (postZoom !== 1) { postZoom = 1; fit(); showPictureZoom(1); return; } // (zoomed with Ctrl + scroll: a click goes back to fitted)
            const before = img.getBoundingClientRect();
            realSize = !realSize;
            fit();
            // keep the top of the picture where it was
            if (realSize && before.top < 0) window.scrollTo({ top: window.scrollY + img.getBoundingClientRect().top - before.top });
        });
    }
    if (video) {
        video.addEventListener('loadedmetadata', fitAndScroll);
        [300, 1000, 2500].forEach(t => setTimeout(fit, t));
    }
    window.addEventListener('resize', fit);
    fitAndScroll();

    // (3.19, #7) Ctrl + scroll on a long strip: wider / narrower, the spot
    // under the mouse stays put. Ctrl + 0 goes back to the normal width.
    function onStrip() { const { w, h } = getNaturalSize(); return img && !video && !realSize && isLongStrip(w, h); }
    function reStrip(clientY, change) {
        const r = img.getBoundingClientRect();
        const fy = (clientY - r.top) / Math.max(1, r.height);
        change();
        fit();
        const n = img.getBoundingClientRect();
        window.scrollBy(0, n.top + fy * n.height - clientY);
    }
    if (img && !video) {
        window.addEventListener('wheel', e => {
            if (!e.ctrlKey || !img.contains(e.target)) return;
            e.preventDefault();
            if (onStrip()) reStrip(e.clientY, () => stepStripZoom(e.deltaY));
            else zoomPost(e.clientX, e.clientY, wheelZoomFactor(e.deltaY));
        }, { passive: false });
        // (3.19) any other picture: zoom, the spot under the mouse stays put
        function zoomPost(cx, cy, f) {
            const { w } = getNaturalSize();
            if (!w) return;
            const r = img.getBoundingClientRect();
            const fx = (cx - r.left) / Math.max(1, r.width), fy = (cy - r.top) / Math.max(1, r.height);
            if (realSize) { realSize = false; postZoom = 1; fit(); postZoom = Math.max(1, r.width / Math.max(1, img.getBoundingClientRect().width)); }
            postZoom = Math.min(8, Math.max(1, postZoom * f));
            if (postZoom < 1.02) postZoom = 1;
            fit();
            const n = img.getBoundingClientRect();
            window.scrollBy(n.left + fx * n.width - cx, n.top + fy * n.height - cy);
            showPictureZoom(postZoom);
        }
        setPostStripReset(() => {
            if (onStrip()) return stripZoom() !== 1 ? () => reStrip(innerHeight / 2, () => showStripZoom(setStripZoom(1))) : null;
            return postZoom !== 1 ? () => { postZoom = 1; fit(); showPictureZoom(1); } : null;
        });
    }

    // ---- Autoplay ----
    if (video && CONFIG.autoplay) {
        let userPaused = false;
        let started = false;

        video.addEventListener('pause', () => { if (started) userPaused = true; });
        video.addEventListener('playing', () => { started = true; userPaused = false; });

        function tryPlay() {
            if (started || userPaused || !video.paused) return;
            const p = video.play();
            if (p && p.catch) {
                p.catch(err => {
                    if (err.name === 'NotAllowedError' && CONFIG.muteIfBlocked && !video.muted) {
                        console.log('[steamy34] Autoplay with sound blocked, playing muted.');
                        autoMute(video);
                        video.play().catch(e => console.warn('[steamy34] Autoplay failed:', e));
                    }
                });
            }
        }

        video.autoplay = true;
        video.preload = 'auto';
        video.addEventListener('loadedmetadata', tryPlay);
        video.addEventListener('canplay', tryPlay);
        [0, 500, 1500, 3000].forEach(t => setTimeout(tryPlay, t));
    }
}

function checkPostBlocked() {
    const root = document.documentElement;
    try {
        const tags = Array.from(document.querySelectorAll('#tag-sidebar li[class*="tag-type-"]')).map(getTagFromRow).filter(Boolean);
        const hit = blockedTagsOf(tags);
        if (!hit.length) return;
        root.classList.add('s34-post-blocked');
        const media = document.querySelector('#gelcomVideoPlayer, #content video');
        const holdVideo = () => { if (media && root.classList.contains('s34-post-blocked')) { media.pause(); media.muted = true; } };
        if (media) { media.autoplay = false; holdVideo(); media.addEventListener('play', holdVideo); }
        const spot = document.querySelector('.fluid_video_wrapper, #fluid_video_wrapper_gelcomVideoPlayer, #image, #gelcomVideoPlayer');
        const cover = makeBlockCover(hit, () => { root.classList.remove('s34-post-blocked'); cover.remove(); });
        cover.classList.add('s34-blcover-post');
        if (spot) spot.before(cover); else (document.querySelector('#content') || document.body).prepend(cover);
    } finally {
        root.classList.remove('s34-post-pending');
    }
}

export function makeBlockCover(hit, onShow) {
    const cover = document.createElement('div');
    cover.className = 's34-blcover';
    cover.innerHTML = '<b>Hidden</b><span>This post has a tag you blacklisted:</span><span class="s34-blcover-tags"></span><button type="button">Show anyway</button>';
    cover.querySelector('.s34-blcover-tags').textContent = hit.map(t => t.replace(/_/g, ' ')).join(', ');
    cover.querySelector('button').addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); onShow(); });
    return cover;
}

// Startcode: läuft beim Import von src/init.js (im Original an dieser Stelle
// im IIFE-Rumpf, in derselben Reihenfolge).
export function mount() {
    document.addEventListener('keydown', e => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
        const t = e.target;
        if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
        if (t && t.closest && t.closest('.s34-vp') && (e.key === ' ' || e.key === 'Enter')) return; // the bar's own buttons
        if (e.code !== 'Space' && e.code !== 'KeyK' && e.code !== 'KeyJ' && e.code !== 'Period') return;
        if ([CONFIG.downloadKey, CONFIG.favKey, CONFIG.collectKey, CONFIG.theaterKey, CONFIG.followKey, CONFIG.markViewedKey, CONFIG.markDlKey].includes(e.code)) return; // your own keys win
        const c = activeVideoControls();
        if (!c) return;
        e.preventDefault();
        e.stopPropagation();
        if (e.code === 'Space' || e.code === 'KeyK') c.togglePlay();
        else c.jump(e.code === 'KeyJ' ? -5 : 5);
    }, true);


    // (Beta 3.8.1) Blocked stays blocked: a post page with a blacklisted tag
    // is covered - the picture / video stays invisible from the start
    // (s34-post-pending, set at document-start) until the tags are checked.
    if (isPostView) {
        document.documentElement.classList.add('s34-post-pending');
        setTimeout(() => document.documentElement.classList.remove('s34-post-pending'), 5000); // (never stuck hidden)
    }

    if (isPostView) onReady(() => setTimeout(checkPostBlocked, 0)); // (after every part of the script is set up)

    if (isPostView) onReady(setupMedia);
}
