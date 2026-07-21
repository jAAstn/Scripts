// ==UserScript==
// @name         Eporner & Bunkr QOL++ (Optimized)
// @namespace    http://tampermonkey.net/
// @version      08-06-2026-v5.3
// @description  Enhances Eporner and Bunkr with auto-unmute, UI fixes, auto-show related, favicon changing, fullscreen exit scrolling, filtering of low-res/VR content, and improved watch later buttons.
// @author       me (optimized)
// @match        *://*/*
// @grant        unsafeWindow
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @grant        GM_addStyle
// @icon         https://cdn-icons-png.flaticon.com/512/3998/3998861.png
// ==/UserScript==

(function() {
    'use strict';

    // =============================================================================
    // KONFIGURATION
    // =============================================================================
    const CONFIG = {
        DEFAULT_VOLUME: 0.2,
        STORAGE_KEY: window.location.hostname,
        DEBOUNCE_DELAY: 150,
        OBSERVER_DELAY: 200,
        BLOCKED_EXTENSIONS: ['.rar', '.zip', '.7z', '.f4v', '.gif'],
        FAVICON_MAP: [
            { match: 'https://www.eporner.com/', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAclBMVEUAAQUAAgwAAxAABRsAByMACCYACzkAD0wAF2wAG4MAHYsAIqQAJK40Ub88PDxgYGBgYmp1dXV1idOoqKioqrGotOO/v7+/x+W/yOvP1vDQ0NDQ0dXQ1vDY2NjY2d7Y3fPf39/g4ODv7+/39/f6+vr///9PNI2MAAAAdElEQVQ4y2PgIQAYBpsCCVUwEOfGpUAeokCWhZACZjwKlISFhQXxKZBiZGdn58CngBmfL6iiQFlaRpKXh4A3BTgJKODH5wsVRUUFPrzeZGBlZeUa2HCgXIGSiKioEKGQlGMnO0VBE60YTgU8bExgwDbIsh4A9Z454jwX9RoAAAAASUVORK5CYII=' },
            { include: 'www.eporner.com/profile/', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAclBMVEUAAQUAAgwAAxAABRsAByMACCYACzkAD0wAF2wAG4MAHYsAIqQAJK40Ub88PDxgYGBgYmp1dXV1idOoqKioqrGotOO/v7+/x+W/yOvP1vDQ0NDQ0dXQ1vDY2NjY2d7Y3fPf39/g4ODv7+/39/f6+vr///9PNI2MAAAAdElEQVQ4y2PgIQAYBpsCCVUwEOfGpUAeokCWhZACZjwKlISFhQXxKZBiZGdn58CngBmfL6iiQFlaRpKXh4A3BTgJKODH5wsVRUUFPrzeZGBlZeUa2HCgXIGSiKioEKGQlGMnO0VBE60YTgU8bExgwDbIsh4A9Z454jwX9RoAAAAASUVORK5CYII=' },
            { include: 'www.eporner.com/pornstar/', icon: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAAAAABWESUoAAAAd0lEQVQ4y2OwIgAYBpuCc//B4Iw5LgUPIQpu8BBSwIlHwfsVK1aU4lNwgUVSUlIFnwJOfL6gioLvl27fSrYi4M1kHQIKEvD54teDB/dt8HqTiZeXV39gw4FyBe9X79kzlVBI3pIkO0VBE+1+nAqshFnBQHiQZT0ABPs+0AnS0Y4AAAAASUVORK5CYII=' }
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
    // VOLUMEN-STEUERUNG (Generisch)
    // =============================================================================
    let currentVolume = GM_getValue(CONFIG.STORAGE_KEY, CONFIG.DEFAULT_VOLUME);
    console.log(`[Volume] ${CONFIG.STORAGE_KEY}: ${(currentVolume * 100).toFixed(0)}%`);

    const enforceVolume = (media) => {
        if (media.volume !== currentVolume) media.volume = currentVolume;
    };

    const initVolumeControl = (element) => {
        const mediaElements = element.nodeName === 'VIDEO' || element.nodeName === 'AUDIO'
        ? [element]
        : element.querySelectorAll?.('video, audio') || [];

        mediaElements.forEach(media => {
            // FIX: Prüfe ZUERST, ob wir das Video schon kennen.
            // Wenn ja, mach nichts. Wenn nein, setze das Volumen.
            if (!media.dataset.volumeControlled) {
                enforceVolume(media); // Erst hier das Volumen erzwingen

                media.dataset.volumeControlled = 'true';
                ['loadedmetadata', 'play', 'playing'].forEach(event => {
                    media.addEventListener(event, () => enforceVolume(media), { once: true });
                });
            }
        });
    };

    if (document.body) {
        initVolumeControl(document.body);
        const observer = new MutationObserver(mutations => {
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === 1) initVolumeControl(node);
                });
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });
    }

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
    // VOLUMEN-MENÜ
    // =============================================================================
    const changeVolume = () => {
        const input = prompt(`Volume (0.0 - 1.0) for ${CONFIG.STORAGE_KEY}:`, currentVolume);
        if (input === null) return;

        const newVolume = parseFloat(input);
        if (isNaN(newVolume)) return;

        const clampedVolume = Math.max(0, Math.min(1, newVolume));
        if (currentVolume !== clampedVolume) {
            GM_setValue(CONFIG.STORAGE_KEY, clampedVolume);
            currentVolume = clampedVolume;
            initVolumeControl(document.body);

            if (location.href.includes('eporner.com/video')) {
                const videojs = unsafeWindow.videojs;
                videojs?.('EPvideo')?.volume(clampedVolume);
            }
        }
    };
    GM_registerMenuCommand('🔊 Change volume for this site', changeVolume);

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
    // FAVICON (Eporner)
    // =============================================================================
    if (location.href.includes('eporner.com')) {
        const matchedIcon = CONFIG.FAVICON_MAP.find(entry =>
                                                    (entry.match && location.href === entry.match) ||
                                                    (entry.include && location.href.includes(entry.include))
                                                   );

        if (matchedIcon) {
            document.querySelectorAll('link[rel="icon"], link[rel="shortcut icon"]').forEach(fav => fav.remove());
            const link = document.createElement('link');
            link.rel = 'icon';
            link.href = matchedIcon.icon;
            document.head.appendChild(link);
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

            // --- NEUE LOGIK: VR zu HD Link ändern ---
            // Wir suchen im übergebenen "root", falls das Menü mal dynamisch geladen wird
            const vrLink = root.querySelector('#toptopbelin a[href="/cat/vr-porn/"]');
            if (vrLink) {
                vrLink.href = '/cat/hd-1080p/';
                vrLink.textContent = 'HD';
                vrLink.classList.add('hd-ready'); // Macht den Link durch das CSS wieder sichtbar
            }

            // --- DEINE BESTEHENDE LOGIK ---
            // Entferne unerwünschte Elemente
            root.querySelectorAll('div.mb:not(.hdy), div.mbphoto').forEach(el => el.remove());

            // Entferne .hdy mit VR-Badge
            root.querySelectorAll('div.mb.hdy').forEach(el => {
                if (el.querySelector('div.mbimg span.vrico')) el.remove();
            });

            // Entferne leere Container
            root.querySelectorAll('div.streameventsday.showAll').forEach(container => {
                if (!container.querySelector('div.mb.hdy')) container.remove();
            });

            // Entferne Channel-Uploads
            root.querySelectorAll('div.mb:has(span.mb-uploader.ischannel)').forEach(el => el.remove());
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
    // WATCH LATER HOVER (Eporner)
    // =============================================================================
    if (location.href.includes('eporner.com')) {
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
    }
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
    if (location.href.includes('eporner.com/profile/TrunkSSJ/')) {
        const filterTrunkSSJ = debounce(() => {
            document.querySelectorAll('#pcontent > div.fillerOuter.profilemain > div.filler > div.streamevents').forEach(event => {
                event.querySelectorAll('div.streameventsday.showAll > div.seheader').forEach(header => {
                    if (header.textContent.includes('TrunkSSJ')) {
                        event.remove();
                    }
                });
            });
        }, CONFIG.OBSERVER_DELAY);

        filterTrunkSSJ();
        new MutationObserver(filterTrunkSSJ).observe(document.body, { childList: true, subtree: true });
    }

    console.log('[QOL++] Script initialized successfully');
})();