// ==UserScript==
// @name         Eporner & Bunkr QOL++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      4.5
// @description  Enhances Eporner and Bunkr with auto-unmute, UI fixes, auto-show related, favicon changing, fullscreen exit scrolling, filtering of low-res/VR content, and improved watch later buttons.
// @include      *://*eporner.com*
// @include      *://bunkr.*
// @include      *://balbums.*
// @tag           Eigene Scripts
// @grant        unsafeWindow
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// @icon         https://cdn-icons-png.flaticon.com/512/3998/3998861.png
// ==/UserScript==
// 4.0 -> 4.5 favicon change

(function() {
    'use strict';

    // =============================================================================
    // KONFIGURATION
    // =============================================================================
    const CONFIG = {
        DEBOUNCE_DELAY: 150,
        OBSERVER_DELAY: 200,
        BLOCKED_EXTENSIONS: [/*'.rar', '.zip', '.7z',*/'.00', '.part', '.f4v', '.gif'],
        FAVICON_MAP: [
            { match: 'https://www.eporner.com/', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAclBMVEUAAQUAAgwAAxAABRsAByMACCYACzkAD0wAF2wAG4MAHYsAIqQAJK40Ub88PDxgYGBgYmp1dXV1idOoqKioqrGotOO/v7+/x+W/yOvP1vDQ0NDQ0dXQ1vDY2NjY2d7Y3fPf39/g4ODv7+/39/f6+vr///9PNI2MAAAAdElEQVQ4y2PgIQAYBpsCCVUwEOfGpUAeokCWhZACZjwKlISFhQXxKZBiZGdn58CngBmfL6iiQFlaRpKXh4A3BTgJKODH5wsVRUUFPrzeZGBlZeUa2HCgXIGSiKioEKGQlGMnO0VBE60YTgU8bExgwDbIsh4A9Z454jwX9RoAAAAASUVORK5CYII=' },
            { include: 'www.eporner.com/profile/', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAclBMVEUAAQUAAgwAAxAABRsAByMACCYACzkAD0wAF2wAG4MAHYsAIqQAJK40Ub88PDxgYGBgYmp1dXV1idOoqKioqrGotOO/v7+/x+W/yOvP1vDQ0NDQ0dXQ1vDY2NjY2d7Y3fPf39/g4ODv7+/39/f6+vr///9PNI2MAAAAdElEQVQ4y2PgIQAYBpsCCVUwEOfGpUAeokCWhZACZjwKlISFhQXxKZBiZGdn58CngBmfL6iiQFlaRpKXh4A3BTgJKODH5wsVRUUFPrzeZGBlZeUa2HCgXIGSiKioEKGQlGMnO0VBE60YTgU8bExgwDbIsh4A9Z454jwX9RoAAAAASUVORK5CYII=' },
            { include: 'www.eporner.com/pornstar/', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAAAAABWESUoAAAAd0lEQVQ4y2OwIgAYBpuCc//B4Iw5LgUPIQpu8BBSwIlHwfsVK1aU4lNwgUVSUlIFnwJOfL6gioLvl27fSrYi4M1kHQIKEvD54teDB/dt8HqTiZeXV39gw4FyBe9X79kzlVBI3pIkO0VBE+1+nAqshFnBQHiQZT0ABPs+0AnS0Y4AAAAASUVORK5CYII=' },

            { include: 'bunkr', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAPFBMVEUAAADX/0DV/zrT/zzW/z3V/zrT/zzU/zvU/zvU/zvT/zrU/zrU/zvU/zrU/zvU/zrT/zvT/zoKCgvU/zpB9TALAAAAEnRSTlMAIDBAUGBvcJ+gr7C/z9Df7/DOMGIbAAAAp0lEQVRYw+2Xyw6DMAwEx20gBAoN9f//aw99CHEq2Uurek657EiJYskLD6wfr/4x89gbW2zwwwwbRVe9gZreeW+kE/PuCeDUnvdqwEUQeIGzSxhFE2SqJpjQ8j6rAg9BCL5acHuyP4fgvwQxC/EPQhCzEIIfFSxafmFSl+2srvumFg6tcRTA1vb8agBJrH168YTUdIs1bcp3w0uWXX/P04E/uUz5Fb8DgpslUI6PJuYAAAAASUVORK5CYII=' },
            { include: 'balbums', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAPFBMVEUAAADX/0DV/zrT/zzW/z3V/zrT/zzU/zvU/zvU/zvT/zrU/zrU/zvU/zrU/zvU/zrT/zvT/zoKCgvU/zpB9TALAAAAEnRSTlMAIDBAUGBvcJ+gr7C/z9Df7/DOMGIbAAAAp0lEQVRYw+2Xyw6DMAwEx20gBAoN9f//aw99CHEq2Uurek657EiJYskLD6wfr/4x89gbW2zwwwwbRVe9gZreeW+kE/PuCeDUnvdqwEUQeIGzSxhFE2SqJpjQ8j6rAg9BCL5acHuyP4fgvwQxC/EPQhCzEIIfFSxafmFSl+2srvumFg6tcRTA1vb8agBJrH168YTUdIs1bcp3w0uWXX/P04E/uUz5Fb8DgpslUI6PJuYAAAAASUVORK5CYII=' }
        ]

    };

    // =============================================================================
    // UTILITY FUNKTIONEN
    // =============================================================================
    const debounce = (fn, delay = CONFIG.DEBOUNCE_DELAY) => {
        let timer;
        return (...args) => {
            clearTimeout(timer);
            timer = setTimeout(() => fn(...args), delay);
        };
    };

    const safeQuerySelector = (selector, parent = document) => parent.querySelector(selector);

    const addStyles = (css) => GM_addStyle(css);

    // =============================================================================
    // EPORNER: AUTO-PLAY & VIDEOJS
    // =============================================================================
    if (location.href.includes("eporner.com/video") && !location.href.includes("eporner.com/profile/") || location.href.includes("eporner.com/hd-porn")) {
        const tryPlay = () => {
            const vjs = unsafeWindow.videojs;
            if (!vjs) return false;
            const player = vjs('EPvideo');
            if (!player) return false;

            player.muted(true);
            const playPromise = player.play();

            const handlePlaySuccess = () => {
                player.one('playing', () => {
                    player.volume(currentVolume);
                    player.muted(false);
                });
                window.removeEventListener('click', onUserInteraction);
                window.removeEventListener('keydown', onUserInteraction);
            };

            const handlePlayError = () => {
                window.addEventListener('click', onUserInteraction, { once: true });
                window.addEventListener('keydown', onUserInteraction, { once: true });
            };

            // Type-Check: Prüfen, ob play() ein Promise zurückgibt
            if (playPromise !== undefined && typeof playPromise.then === 'function') {
                playPromise.then(handlePlaySuccess).catch(handlePlayError);
            } else {
                // Fallback für ältere Video.js Versionen ohne Promise-Rückgabe
                handlePlaySuccess();
            }
            return true;
        };

        const handlePlaySuccess = (player) => {
            player.volume(currentVolume);
            player.muted(false);
            removeInteractionListeners();
        };

        const addInteractionListeners = () => {
            window.addEventListener('click', onUserInteraction, { once: true });
            window.addEventListener('keydown', onUserInteraction, { once: true });
        };

        const removeInteractionListeners = () => {
            window.removeEventListener('click', onUserInteraction);
            window.removeEventListener('keydown', onUserInteraction);
        };

        const onUserInteraction = () => {
            const videojs = unsafeWindow.videojs;
            if (!videojs) return;
            const player = videojs('EPvideo');
            if (!player) return;

            const playPromise = player.play();
            if (playPromise?.then) {
                playPromise.then(() => handlePlaySuccess(player)).catch(e => console.log('[Eporner] Playback error:', e));
            } else {
                handlePlaySuccess(player);
            }
        };

        let attempts = 0;
        const maxAttempts = 20;
        const interval = setInterval(() => {
            if (document.body && (tryPlay() || ++attempts >= maxAttempts)) {
                clearInterval(interval);
            }
        }, 300);
    }

    // =============================================================================
    // EPORNER: RELATED VIDEOS ANZEIGEN
    // =============================================================================
    if (location.href.includes('eporner.com/video')) {
        const showAllRelated = () => {
            const relatedDiv = document.getElementById('relateddiv');
            if (relatedDiv) relatedDiv.classList.add('relatedshowall');
            const moreRelated = document.getElementById('morerelated');
            if (moreRelated) moreRelated.style.display = 'none';
        };
        showAllRelated();
    }

    // =============================================================================
    // FULLSCREEN-SCROLL
    // =============================================================================
    const createFullscreenScrollHandler = (selector, offset) => {
        let targetElement = null;
        let hasScrolled = false;

        const scrollToTarget = (element, force = false) => {
            if (!element || (hasScrolled && !force)) return;
            const scrollElement = element.parentElement?.classList.contains('video-control-wrapper')
            ? element.parentElement : element;
            const scrollY = window.scrollY + scrollElement.getBoundingClientRect().top - offset;
            window.scrollTo({ top: scrollY, behavior: 'smooth' });
            if (!force) hasScrolled = true;
        };

        const init = (element) => {
            if (!element || targetElement === element) return;
            targetElement = element;

            document.addEventListener('fullscreenchange', () => {
                if (!document.fullscreenElement) {
                    setTimeout(() => scrollToTarget(document.querySelector(selector) || element, true), 50);
                }
            });
            setTimeout(() => scrollToTarget(element), 100);
        };

        const observer = new MutationObserver(debounce(() => {
            const element = document.querySelector(selector);
            if (element) init(element);
        }, CONFIG.OBSERVER_DELAY));

        observer.observe(document.body, { childList: true, subtree: true, attributeFilter: ['class'] });

        const existing = document.querySelector(selector);
        if (existing) init(existing);
    };

    if (location.href.includes('eporner.com/video')) createFullscreenScrollHandler('video', 40);
    if (location.href.includes("bunkr.")) createFullscreenScrollHandler('video, img.relative.z-20', 77);

    // =============================================================================
    // FAVICON
    // =============================================================================

    const bunkerRegex = /^https?:\/\/[^/]*bunkr\.[a-z]+/i;
    const balbumsRegex = /^https?:\/\/([^/]+\.)?balbums\.st(\/|$)/i;

    const setFavicon = (iconDataUri) => {
        document.querySelectorAll('link[rel~="icon"]').forEach(el => el.remove());
        const link = document.createElement('link');
        link.rel = 'icon';
        link.href = iconDataUri;
        document.head.appendChild(link);
    };

    if (
        location.href.includes('eporner.com') ||
        bunkerRegex.test(location.href) ||
        balbumsRegex.test(location.href)
    ) {
        const matchedIcon = CONFIG.FAVICON_MAP.find(entry =>
                                                    (entry.match && location.href === entry.match) ||
                                                    (entry.include && location.href.includes(entry.include))
                                                   );

        if (matchedIcon) {
            setFavicon(matchedIcon.icon);

            // Nur balbums überschreibt das Favicon nachträglich -> beobachten und neu setzen
            if (balbumsRegex.test(location.href)) {
                new MutationObserver(() => {
                    const current = document.querySelector('link[rel~="icon"]');
                    if (!current || current.href !== matchedIcon.icon) {
                        setFavicon(matchedIcon.icon);
                    }
                }).observe(document.head, {
                    childList: true,
                    subtree: true,
                    attributes: true,
                    attributeFilter: ['href']
                });
            }
        }
    }


    // =============================================================================
    // FILTER: LOW-QUALITY & VR (Eporner) & VR -> HD BTN (Hauptseite)
    // =============================================================================
    if (location.href.includes('eporner.com')) {
        // 1. CSS EINMALIG HINZUFÜGEN (Gilt global für die Seite, verhindert das Flackern)
        if (!document.getElementById('custom-eporner-style')) {
            const style = document.createElement('style');
            style.id = 'custom-eporner-style';
            style.innerHTML = `
            #toptopbelin a[href="/cat/vr-porn/"] { visibility: hidden; }
            #toptopbelin a.hd-ready { visibility: visible !important; }
        `;
            document.head.appendChild(style);
        }

        const filterLowQuality = (root = document) => {
            // --- URL-Prüfungen ---
            const isVideoPage = location.href.includes('/video-');
            // Regex prüft auf /profile/IRGENDWAS/playlists/
            const isProfilePlaylistsPage = /\/profile\/.*\/playlists\//.test(location.href);

            // --- HILFSFUNKTION: Prüft, ob ein Element geschützt werden soll ---
            const isProtected = (el) => {
                // 1. Schutz für Playlisten auf einer Video-Seite
                if (isVideoPage && el.closest('#inplaylistsdiv')) return true;

                // 2. Schutz für Playlisten auf der Profil-Seite
                if (isProfilePlaylistsPage && el.closest('.ep-cols-container .streamevents')) return true;

                return false;
            };

            // --- NEUE LOGIK: VR zu HD Link ändern ---
            const vrLink = root.querySelector('#toptopbelin a[href="/cat/vr-porn/"]');
            if (vrLink) {
                vrLink.href = '/cat/hd-1080p/';
                vrLink.textContent = 'HD';
                vrLink.classList.add('hd-ready');
            }

            // --- BESTEHENDE LOGIK (ANGEPASST MIT SCHUTZ) ---

            // Entferne unerwünschte Elemente (normale .mb ohne .hdy)
            root.querySelectorAll('div.mb:not(.hdy), div.mbphoto').forEach(el => {
                if (isProtected(el)) return; // Wenn geschützt -> überspringen
                el.remove();
            });

            // Entferne .hdy mit VR-Badge
            root.querySelectorAll('div.mb.hdy').forEach(el => {
                if (isProtected(el)) return;
                if (el.querySelector('div.mbimg span.vrico')) el.remove();
            });

            // Entferne Channel-Uploads
            root.querySelectorAll('div.mb:has(span.mb-uploader.ischannel)').forEach(el => {
                if (isProtected(el)) return;
                el.remove();
            });

            // Entferne leere Container
            root.querySelectorAll('div.streameventsday.showAll').forEach(container => {
                // WICHTIG: Auf der Profil-Playlist-Seite dürfen wir den Container nicht löschen,
                // da die geschützten Playlisten kein ".hdy" haben und der Container sonst als "leer" gilt.
                if (isProfilePlaylistsPage && container.closest('.ep-cols-container')) return;

                if (!container.querySelector('div.mb.hdy')) container.remove();
            });
        };

        filterLowQuality();
        const observer = new MutationObserver(debounce(() => filterLowQuality(), CONFIG.OBSERVER_DELAY));
        observer.observe(document.body, { childList: true, subtree: true });
    }

    // =============================================================================
    // WATCH LATER BUTTONS (Eporner)
    // =============================================================================
    if (location.href.includes('eporner.com/video-') || location.href.includes('eporner.com/hd-porn')) {
        const saveSpan = document.querySelector('span.uvmspn5');
        if (saveSpan) {
            addStyles(`
                #simplemodal-overlay, .simplemodal-container { display: none !important; }
                #gm-watchlater-btn, #gm-downloaded-btn, #gm-pf-btn, #gm-JAV-btn, #gm-fav-btn, #gm-web-btn {
                    background: #ae0000 !important;
                    color: white;
                    padding-left: 12px !important;
                    cursor: pointer;
                }
                #gm-watchlater-btn.added, #gm-downloaded-btn.added, #gm-pf-btn.added,
                #gm-JAV-btn.added, #gm-fav-btn.added, #gm-web-btn.added {
                    background: green !important;
                }
            `);

            saveSpan.click();

            const interval = setInterval(() => {
                const checkboxes = {
                    wl: document.querySelector('#stl-wl'),
                    dl: document.querySelector('#stl-pl-1848755499'),
                    pf: document.querySelector('#stl-pl-1850259227'),
                    jav: document.querySelector('#stl-pl-1850564436'),
                    fav: document.querySelector('#stl-fav'),
                    web: document.querySelector('#stl-pl-1851218539')
                };

                if (checkboxes.wl && checkboxes.dl) {
                    clearInterval(interval);

                    const createButton = (checkbox, id, labelOn, labelOff, insertAfter) => {
                        if (!checkbox) return insertAfter;

                        let isChecked = checkbox.checked;
                        const button = document.createElement('span');
                        button.id = id;
                        button.textContent = isChecked ? labelOn : labelOff;
                        if (isChecked) button.classList.add('added');

                        insertAfter.parentNode.insertBefore(button, insertAfter.nextSibling);

                        button.addEventListener('click', () => {
                            checkbox.click();
                            setTimeout(() => {
                                isChecked = checkbox.checked;
                                button.textContent = isChecked ? labelOn : labelOff;
                                button.classList.toggle('added', isChecked);
                            }, 200);
                        });

                        return button;
                    };

                    let lastBtn = saveSpan;
                    lastBtn = createButton(checkboxes.fav, 'gm-fav-btn', '💛 In Favorites', '🔝 Add to Favorites', lastBtn) || lastBtn;
                    lastBtn = createButton(checkboxes.wl, 'gm-watchlater-btn', '💾 In Watch-Later', '➕ Add to Watch-Later', lastBtn) || lastBtn;
                    lastBtn = createButton(checkboxes.pf, 'gm-pf-btn', '💯 In Elite', '⚠️ Add to Elite', lastBtn) || lastBtn;
                    lastBtn = createButton(checkboxes.web, 'gm-web-btn', '👀 In Web', '🔥 Add to Web', lastBtn) || lastBtn;
                    lastBtn = createButton(checkboxes.jav, 'gm-JAV-btn', '🈯 In JAV', '🟦 Add to JAV', lastBtn) || lastBtn;
                    lastBtn = createButton(checkboxes.dl, 'gm-downloaded-btn', '📥 In Downloaded', '✅ Add to Downloaded', lastBtn) || lastBtn;

                    saveSpan.addEventListener('click', () => {
                        document.querySelector('#simplemodal-overlay')?.style.setProperty('display', 'block', 'important');
                        document.querySelector('.simplemodal-container')?.style.setProperty('display', 'block', 'important');
                    });
                }
            }, 100);
        }
    }

    // =============================================================================
    // WATCH LATER HOVER Main v1 (Eporner)
    // =============================================================================
    /*    if (location.href.includes('eporner.com')) {
        const { jQuery: $, EPwatchLaterList, EPt, EPchangeWatchLater, EPcheckVideos } = unsafeWindow;

        if ($ && EPwatchLaterList && EPchangeWatchLater) {
            const createWatchLaterBox = (element) => {
                if (!element?.id || element.querySelector('.watchlater')) return;

                const videoId = element.dataset.id;
                const boxId = `watchlaterbox_${element.id}`;
                let isAdded = typeof EPwatchLaterList[`v${videoId}`] !== 'undefined';

                const box = $(`
                    <div id="${boxId}" class="watchlater ${isAdded ? 'added' : ''}" style="display: none;">
                        <span>${isAdded ? EPt('Added') : EPt('Watch later')}</span><i></i>
                    </div>
                `);

                box.on('click', (e) => {
                    e.stopPropagation();
                    EPchangeWatchLater(videoId, isAdded ? 0 : 1);
                    isAdded = !isAdded;
                    EPwatchLaterList[`v${videoId}`] = isAdded ? true : undefined;
                    box.toggleClass('added', isAdded);
                    box.find('span').text(isAdded ? EPt('Added') : EPt('Watch later'));
                });

                $(element).find('.mbimg').append(box);
                $(element)
                    .on('mouseenter', () => box.stop(true, true).fadeIn('fast'))
                    .on('mouseleave', () => box.stop(true, true).fadeOut('fast'));
            };

            const handleVideos = debounce(() => {
                $(document.body).find('.mb').each((_, el) => createWatchLaterBox(el));
                if (typeof EPcheckVideos === 'function') EPcheckVideos();
            }, CONFIG.OBSERVER_DELAY);

            handleVideos();
            new MutationObserver(handleVideos).observe(document.body, { childList: true, subtree: true });
        }
    } */
    /*
    // =============================================================================
    // VIDEO PREVIEWS (Eporner)
    // =============================================================================
    if (location.href.includes('eporner.com') && !location.href.includes('eporner.com/profile')) {
        const getPreviewUrl = (id) =>
            `https://static-eu-cdn.eporner.com/thumbs/static4/${id.substring(0,1)}/${id.substring(0,2)}/${id.substring(0,3)}/${id}/${id}-preview.webm`;

        const attachPreviewLogic = debounce(() => {
            document.querySelectorAll('.mb:not(.js-preview-handled)').forEach(mbElement => {
                mbElement.classList.add('js-preview-handled');

                mbElement.addEventListener('mouseenter', function() {
                    let previewDiv = this.querySelector('.previdthumb');
                    if (!previewDiv) {
                        const videoId = this.dataset.id;
                        const link = this.querySelector('.mbcontent > a');
                        const content = this.querySelector('.mbcontent');

                        if (!videoId || !link || !content) return;

                        previewDiv = document.createElement('div');
                        previewDiv.className = 'previdthumb';
                        previewDiv.style.display = 'block';
                        previewDiv.dataset.custom = 'true';

                        const anchor = document.createElement('a');
                        anchor.href = link.href;
                        anchor.setAttribute('onclick', 'EP.beacon.bindThumbA(this);');

                        const video = document.createElement('video');
                        Object.assign(video, {
                            loop: true,
                            muted: true,
                            playsInline: true,
                            preload: 'auto',
                            src: getPreviewUrl(videoId)
                        });

                        anchor.appendChild(video);
                        previewDiv.appendChild(anchor);
                        content.appendChild(previewDiv);

                        const img = this.querySelector('.mbimg');
                        if (img && !img.hasAttribute('data-fullscreen-container')) {
                            img.setAttribute('data-fullscreen-container', 'true');
                        }

                        video._playPromise = video.play();
                    }
                });

                mbElement.addEventListener('mouseleave', function() {
                    const customPreview = this.querySelector('.previdthumb[data-custom="true"]');
                    if (customPreview) {
                        customPreview.style.display = 'none';
                        const video = customPreview.querySelector('video');
                        if (video) {
                            const cleanup = () => {
                                video.pause();
                                video.removeAttribute('src');
                                video.load();
                                customPreview.remove();
                            };
                            video._playPromise?.then(cleanup).catch(cleanup) ?? cleanup();
                        }
                    } else {
                        const nativeVideo = this.querySelector('.previdthumb video');
                        if (nativeVideo) {
                            nativeVideo.play()?.then(() => {
                                nativeVideo.pause();
                                nativeVideo.currentTime = 0;
                            }).catch(() => {});
                        }
                    }
                });
            });
        }, CONFIG.OBSERVER_DELAY);

        attachPreviewLogic();
        new MutationObserver(attachPreviewLogic).observe(document.body, { childList: true, subtree: true });
    }

    // =============================================================================
    // VIDEO PREVIEWS (Eporner) – minimaler Fallback
    // =============================================================================
    if (location.href.includes('eporner.com') && !location.href.includes('eporner.com/profile')) {
        // Nur einmal beim Initial Load ausführen (Pagetual übernimmt den Rest)
        const initPreview = () => {
            if (typeof unsafeWindow.EPtbnsVPRebind === 'function') {
                unsafeWindow.EPtbnsVPRebind();
            }
        };

        if (document.readyState === 'loading') {
            document.addEventListener('DOMContentLoaded', initPreview);
        } else {
            initPreview();
        }
    }
*/
    // =============================================================================
    // WATCH LATER HOVER Test (Eporner)
    // =============================================================================
    if (location.href.includes('eporner.com')) {
        const { jQuery: $, EPwatchLaterList, EPt, EPchangeWatchLater, EPcheckVideos } = unsafeWindow;

        if ($ && EPwatchLaterList && EPchangeWatchLater) {

            // 1. CSS-Regel für den Hover-Effekt einmalig in den Head laden
            if (!document.getElementById('ep-custom-hover-css')) {
                const style = document.createElement('style');
                style.id = 'ep-custom-hover-css';
                style.textContent = `
                .mb .watchlater {
                    opacity: 0;
                    transition: opacity 0.15s ease-in-out;
                    /* Wichtig, damit unsichtbare Boxen keine Klicks abfangen: */
                    pointer-events: none;
                }
                .mb:hover .watchlater {
                    opacity: 1;
                    pointer-events: auto;
                }
            `;
                document.head.appendChild(style);
            }

            const createWatchLaterBox = (element) => {
                // Guard Clause bleibt unverändert
                if (!element?.id || element.querySelector('.watchlater')) return;

                const videoId = element.dataset.id;
                let isAdded = typeof EPwatchLaterList[`v${videoId}`] !== 'undefined';

                // 2. Inline-Style "display: none;" entfernt, da nun CSS die Arbeit übernimmt
                const box = $(`
                <div class="watchlater ${isAdded ? 'added' : ''}">
                    <span>${isAdded ? EPt('Added') : EPt('Watch later')}</span><i></i>
                </div>
            `);

                box.on('click', (e) => {
                    e.preventDefault(); // Verhindert unerwartetes Scrollen/Navigieren
                    e.stopPropagation();

                    // State-Logik bleibt identisch
                    EPchangeWatchLater(videoId, isAdded ? 0 : 1);
                    isAdded = !isAdded;
                    EPwatchLaterList[`v${videoId}`] = isAdded ? true : undefined;

                    // UI Updates
                    box.toggleClass('added', isAdded);
                    box.find('span').text(isAdded ? EPt('Added') : EPt('Watch later'));
                });

                // Box anhängen (ohne die jQuery fadeIn/fadeOut Events!)
                $(element).find('.mbimg').append(box);
            };

            const handleVideos = debounce(() => {
                // 3. Vanilla JS ist für pure Selektionen meistens einen Tick schneller
                document.querySelectorAll('.mb').forEach(createWatchLaterBox);
                if (typeof EPcheckVideos === 'function') EPcheckVideos();
            }, CONFIG.OBSERVER_DELAY);

            handleVideos();
            new MutationObserver(handleVideos).observe(document.body, { childList: true, subtree: true });
        }
    }

    // =============================================================================
    // UPLOAD DATE ANZEIGEN (Eporner)
    // =============================================================================
    if (location.href.includes('eporner.com/video-')) {
        const jsonLd = document.querySelector('script[type="application/ld+json"]');
        if (jsonLd) {
            let uploadDate = null;

            try {
                const cleanJson = jsonLd.textContent.trim().replace(/[\n\r\t]+/g, ' ').replace(/\\+/g, '\\\\').replace(/'/g, "\\'");
                uploadDate = JSON.parse(cleanJson).uploadDate;
            } catch {
                const match = jsonLd.textContent.match(/"uploadDate"\s*:\s*"([^"]+)"/);
                if (match) uploadDate = match[1];
            }

            if (uploadDate) {
                const formatted = new Date(uploadDate).toLocaleString('de-DE', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric',
                    hour: '2-digit',
                    minute: '2-digit'
                }) + ' Uhr';

                const qualityElements = document.querySelectorAll('span.vid-quality');
                if (qualityElements.length > 0) {
                    const lastQuality = qualityElements[qualityElements.length - 1];

                    if (!lastQuality.nextSibling?.classList?.contains('upload-date-span')) {
                        const dateSpan = document.createElement('span');
                        dateSpan.className = 'upload-date-span';
                        dateSpan.style.cssText = 'margin-left: 10px; color: #999; font-size: 12px; display: inline-flex; align-items: center; vertical-align: middle;';
                        dateSpan.innerHTML = `
                            <svg width="16" height="16" viewBox="0 0 24 24" style="margin-right: 4px; fill: #999;">
                                <path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V9h14v10zm0-12H5V5h14v2zM7 11h10v2H7zm0 4h10v2H7zm0 4h10v2H7z"/>
                            </svg>
                            ${formatted}
                        `;
                        lastQuality.parentNode.insertBefore(dateSpan, lastQuality.nextSibling);

                        const heading = document.querySelector('#video-info h1');
                        if (heading) {
                            heading.style.display = 'flex';
                            heading.style.alignItems = 'center';
                            heading.querySelectorAll('span').forEach(span => {
                                span.style.display = 'inline-flex';
                                span.style.alignItems = 'center';
                            });
                        }
                    }
                }
            }
        }
    }

    // =============================================================================
    // BUNKR: DATEIEN FILTERN
    // =============================================================================
    if (location.href.includes("bunkr.") && (location.href.includes("/a/") || location.href.includes("/f/"))) {
        const filterBlockedFiles = debounce(() => {
            const selector = location.href.includes('/a/')
            ? 'main > div.grid.grid-images > div'
            : '#related-files-grid > div';

            document.querySelectorAll(selector).forEach(item => {
                const text = (
                    (item.getAttribute('title') || '') +
                    ' ' + (item.querySelector('a')?.href || '') +
                    ' ' + (item.querySelector('img')?.src || '')
                ).toLowerCase();

                if (CONFIG.BLOCKED_EXTENSIONS.some(ext => text.includes(ext))) {
                    item.remove();
                }
            });
        }, CONFIG.OBSERVER_DELAY);

        filterBlockedFiles();
        new MutationObserver(filterBlockedFiles).observe(document.body, { childList: true, subtree: true });
    }

    // =============================================================================
    // EPORNER: PROFIL-FILTER (TrunkSSJ)
    // =============================================================================
    if (location.href.includes("eporner.com/profile/TrunkSSJ")) {

        // Einfache Debounce-Funktion (verhindert, dass der Code zu oft hintereinander läuft)
        const debounce = (func, wait) => {
            let timeout;
            return function executedFunction(...args) {
                const later = () => {
                    clearTimeout(timeout);
                    func(...args);
                };
                clearTimeout(timeout);
                timeout = setTimeout(later, wait);
            };
        };

        const removeTrunkSSJ = debounce(() => {
            // Wir suchen direkt nach den einzelnen Event-Tagen/Einträgen
            // Passe '.streameventsday' an, falls das Container-Element der einzelnen Box anders heißt
            document.querySelectorAll('.streameventsday').forEach(eventItem => {

                // Wenn der Text innerhalb dieser spezifischen Box den Namen enthält
                if (eventItem.textContent.includes('TrunkSSJ')) {
                    // Element komplett entfernen
                    eventItem.remove();

                    // Alternativ: Falls .remove() das Layout zerschießt, nutze stattdessen:
                    // eventItem.style.display = 'none';
                }
            });
        }, 250); // 250ms Delay anstelle von CONFIG.OBSERVER_DELAY

        // Initiale Ausführung
        removeTrunkSSJ();

        // Observer für dynamisch nachgeladene Inhalte
        const observer = new MutationObserver((mutations) => {
            // Nur triggern, wenn auch wirklich neue Elemente hinzugefügt wurden
            const hasNewNodes = mutations.some(mutation => mutation.addedNodes.length > 0);
            if (hasNewNodes) {
                removeTrunkSSJ();
            }
        });

        observer.observe(document.body, { childList: true, subtree: true });
    }
})();