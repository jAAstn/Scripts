// ==UserScript==
// @name         Simpcity - QOL++ - v8.2
// @namespace    Ich -> Gemini -> DeepSeek
// @version      8.2
// @description  FastView mit Carousel-Navigation, Downloads, Link-Umbruch, Header-Collapse, Goonbox & .md Fix
// @match        https://simpcity.cr/*
// @connect      *
// @icon         https://i.imgur.com/dwQoMTK.png
// @grant        GM_download
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// ==/UserScript==

(function() {
    'use strict';

    // ========== KONFIGURATION ==========
    const CONFIG = {
        minImageHeight: 930,
        blockedDomains: ['cdn.turbo.cr', 'turbovid.cr', 'turbo.cr', 'redgifs.com', 'youtube.com'],
        // blockedDomains: ['redgifs.com'],
        domainPatterns: [
            /:\/\/(?:[^\/]*\.)?bunkr\./i,
            /:\/\/(?:[^\/]*\.)?gofile\.io\//i,
            /:\/\/(?:[^\/]*\.)?porntrex\.com\//i,
            /:\/\/(?:[^\/]*\.)?pixeldrain\.com\//i,
            /:\/\/(?:[^\/]*\.)?bunkrrr\./i,
            /:\/\/(?:[^\/]*\.)?eporner\.com\//i,
            /:\/\/(?:[^\/]*\.)?coomer\.cr\//i
        ]
    };

    // ========== GLOBALE STYLES ==========
    GM_addStyle(`
        #header { overflow: hidden; max-height: 0px !important; opacity: 0; padding-top: 0 !important; padding-bottom: 0 !important; transition: max-height 0.2s ease-in-out, opacity 0.2s ease-in-out !important; }
        #header.sc-expanded { max-height: 200px !important; opacity: 1; padding-top: 0px !important; padding-bottom: 0px !important; }
        .zoom-enabled { cursor: pointer; border-radius: 4px; box-shadow: 0 0 20px rgba(0,0,0,0.5); transition: opacity 0.15s; }
        .zoom-enabled:hover { opacity: 1; }
        .zoom-hint { position: fixed; bottom: 20px; right: 20px; background: rgba(0,0,0,0.7); color: #fff; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-family: monospace; z-index: 10000; pointer-events: none; backdrop-filter: blur(4px); }
        .zoom-counter { position: fixed; bottom: 20px; left: 20px; background: rgba(0,0,0,0.7); color: #ffaa00; padding: 6px 12px; border-radius: 6px; font-size: 12px; font-family: monospace; z-index: 10000; pointer-events: none; backdrop-filter: blur(4px); }
        .zoom-nav-arrow { position: fixed; top: 50%; transform: translateY(-50%); width: 48px; height: 48px; background: rgba(0,0,0,0.6); color: white; font-size: 32px; display: flex; align-items: center; justify-content: center; cursor: pointer; border-radius: 50%; z-index: 10001; opacity: 0; transition: opacity 0.2s; pointer-events: none; user-select: none; backdrop-filter: blur(4px); }
        .zoom-nav-arrow:hover { background: rgba(0,0,0,0.9); transform: translateY(-50%) scale(1.05); }
        .zoom-nav-arrow.show { opacity: 0.7; pointer-events: auto; }
        .zoom-nav-arrow.show:hover { opacity: 1; }
        .zoom-nav-prev { left: 20px; }
        .zoom-nav-next { right: 20px; }
    `);

    // ========== ZUSTAND ==========
    let currentZoomed = null;
    let zoomOverlay = null;
    let zoomCounter = null;
    let navPrev = null;
    let navNext = null;
    let carouselUrls = [];
    let currentCarouselIndex = -1;

    // ========== HILFSFUNKTIONEN ==========

    async function downloadImage(srcUrl, heightCheck = true, force = false) {
        const fullUrl = srcUrl.replace(/\.(md|small|thumb)\.(jpg|png|webp)$/i, '.$2');
        const fileName = fullUrl.split('/').pop().split('?')[0] || `image_${Date.now()}.jpg`;
        if (heightCheck && !force) {
            try {
                const testImg = new Image();
                testImg.src = fullUrl;
                await new Promise((resolve, reject) => {
                    if (testImg.complete && testImg.naturalHeight > 0) return resolve();
                    testImg.onload = resolve;
                    testImg.onerror = () => reject(new Error('Laden fehlgeschlagen'));
                    setTimeout(() => reject(new Error('Timeout')), 5000);
                });
                if (testImg.height < CONFIG.minImageHeight && !force) {
                    return;
                }
            } catch (e) {
                return;
            }
        }
        try {
            await GM_download({ url: fullUrl, name: fileName, saveAs: false });
        } catch (e) {
        }
    }
    
    // Scannt Bilder im Container nach .md Fehlern und Goonbox-Links
    function upgradeImages(container) {
        const images = container.querySelectorAll('img.bbImage:not([data-sc-upgraded])');
        images.forEach(img => {
            img.setAttribute('data-sc-upgraded', 'true');

            // 1. .md direkt aus den src-Attributen im Forum entfernen
            let src = img.src || '';
            let dataUrl = img.dataset?.url || '';

            if (/\.md(\.[a-z]+)$/i.test(src)) {
                img.src = src.replace(/\.md(\.[a-z]+)$/i, '$1');
            }
            if (/\.md(\.[a-z]+)$/i.test(dataUrl)) {
                img.dataset.url = dataUrl.replace(/\.md(\.[a-z]+)$/i, '$1');
            }

            // 2. Goonbox Full-Resolution dynamisch laden
            const parentLink = img.closest('a.link--external');
            if (parentLink && /^https?:\/\/goonbox\.cr\/img\//.test(parentLink.href)) {
                const targetUrl = parentLink.href;

                GM_xmlhttpRequest({
                    method: "GET",
                    url: targetUrl,
                    onload: function(response) {
                        if (response.status === 200) {
                            const parser = new DOMParser();
                            const doc = parser.parseFromString(response.responseText, "text/html");
                            const fullResImg = doc.querySelector('img[alt="Full resolution"]');

                            if (fullResImg && fullResImg.src) {
                                // Tausche das Thumbnail durch das originale Bild aus
                                img.src = fullResImg.src;
                                img.dataset.url = fullResImg.src;
                                // Cleanup der bbImage Größenbeschränkungen (damit es nicht winzig bleibt)
                                img.style.width = 'auto';
                                img.style.height = 'auto';
                            }
                        }
                    }
                });
            }
        });
    }

    // ========== CAROUSEL KERN ==========
    function updateCarouselUI() {
        if (!zoomCounter) return;
        if (carouselUrls.length === 0) {
            zoomCounter.textContent = '📷 0 / 0';
            if (navPrev) navPrev.classList.remove('show');
            if (navNext) navNext.classList.remove('show');
            return;
        }
        zoomCounter.textContent = `📷 ${currentCarouselIndex + 1} / ${carouselUrls.length}`;
        if (navPrev) {
            if (currentCarouselIndex > 0) navPrev.classList.add('show');
            else navPrev.classList.remove('show');
        }
        if (navNext) {
            if (currentCarouselIndex < carouselUrls.length - 1) navNext.classList.add('show');
            else navNext.classList.remove('show');
        }
    }

    async function loadImageByIndex(index) {
        if (!carouselUrls.length || index < 0 || index >= carouselUrls.length) return;
        if (index === currentCarouselIndex) return;
        currentCarouselIndex = index;
        updateCarouselUI();
        const url = carouselUrls[index];
        console.log(`[Carousel] Lade ${index+1}/${carouselUrls.length}: ${url}`);

        const newImg = document.createElement('img');
        newImg.src = url;
        newImg.className = 'zoom-enabled';
        newImg.title = 'Klick = Download | ESC = Schließen | Mausrad/Pfeiltasten = Navigieren';
        Object.assign(newImg.style, {
            maxWidth: '100%', maxHeight: '100%', cursor: 'pointer',
            opacity: '0', transition: 'opacity 0.15s'
        });

        if (currentZoomed && currentZoomed.parentNode) {
            currentZoomed.style.opacity = '0';
            setTimeout(() => {
                if (currentZoomed && currentZoomed.parentNode) currentZoomed.remove();
                currentZoomed = newImg;
                if (zoomOverlay) zoomOverlay.appendChild(newImg);
                setTimeout(() => newImg.style.opacity = '1', 10);
            }, 100);
        } else {
            currentZoomed = newImg;
            if (zoomOverlay) zoomOverlay.appendChild(newImg);
            setTimeout(() => newImg.style.opacity = '1', 10);
        }

        // Prefetch benachbarte Bilder
        if (index + 1 < carouselUrls.length) { const p = new Image(); p.src = carouselUrls[index+1]; }
        if (index - 1 >= 0) { const p = new Image(); p.src = carouselUrls[index-1]; }
    }

    function nextImage() {
        if (currentCarouselIndex < carouselUrls.length - 1) loadImageByIndex(currentCarouselIndex + 1);
    }
    function prevImage() {
        if (currentCarouselIndex > 0) loadImageByIndex(currentCarouselIndex - 1);
    }
    function closeZoom() {
        if (zoomOverlay) {
            zoomOverlay.style.opacity = '0';
            zoomOverlay.style.pointerEvents = 'none';
        }
        if (currentZoomed) {
            const old = currentZoomed;
            currentZoomed = null;
            setTimeout(() => old?.remove(), 200);
        }
        carouselUrls = [];
        currentCarouselIndex = -1;
        if (zoomCounter) zoomCounter.textContent = '📷 0 / 0';
        if (navPrev) navPrev.classList.remove('show');
        if (navNext) navNext.classList.remove('show');
    }

    function cleanImageUrl(src) {
        if (!src) return src;
        return src.replace(/\.md(\.[a-z]+)$/i, '$1');
    }

    function collectUrlsFromPost(imgElement) {
        let container = imgElement.closest('.bbWrapper');
        if (!container) container = imgElement.closest('article.message--post, .message-content');
        if (!container) {
            console.log('[Carousel] Kein Container gefunden');
            return [];
        }
        const allImgs = container.querySelectorAll('img');
        const urls = [];
        const seen = new Set();
        for (let img of allImgs) {
            let src = img.src;
            if (img.dataset?.url) src = img.dataset.url;
            if (!src || !src.startsWith('http')) continue;
            src = cleanImageUrl(src);
            if (seen.has(src)) continue;
            seen.add(src);
            urls.push(src);
        }
        console.log(`[Carousel] Gefunden: ${urls.length} Bilder`, urls);
        return urls;
    }

    async function openZoom(imgElement) {
        if (!zoomOverlay) createZoomOverlay();

        const urls = collectUrlsFromPost(imgElement);
        if (urls.length === 0) {
            let src = imgElement.src;
            if (imgElement.dataset?.url) src = imgElement.dataset.url;
            src = cleanImageUrl(src);
            carouselUrls = [src];
        } else {
            carouselUrls = urls;
        }

        let currentSrc = imgElement.src;
        if (imgElement.dataset?.url) currentSrc = imgElement.dataset.url;
        currentSrc = cleanImageUrl(currentSrc);
        let idx = carouselUrls.findIndex(u => u === currentSrc);
        if (idx === -1) idx = 0;
        currentCarouselIndex = idx;

        console.log(`[Carousel] Starte mit Index ${idx}, ${carouselUrls.length} Bilder total`);
        updateCarouselUI();

        const firstUrl = carouselUrls[idx];
        const fullImg = document.createElement('img');
        fullImg.src = firstUrl;
        fullImg.className = 'zoom-enabled';
        fullImg.title = 'Klick = Download | ESC = Schließen | Mausrad/Pfeiltasten = Navigieren';
        Object.assign(fullImg.style, { maxWidth: '100%', maxHeight: '100%', cursor: 'pointer' });

        await new Promise(resolve => { fullImg.onload = resolve; fullImg.onerror = resolve; setTimeout(resolve, 5000); });

        if (currentZoomed && currentZoomed.parentNode) currentZoomed.remove();
        currentZoomed = fullImg;
        zoomOverlay.appendChild(fullImg);
        zoomOverlay.style.opacity = '1';
        zoomOverlay.style.pointerEvents = 'auto';

        if (idx + 1 < carouselUrls.length) { const p = new Image(); p.src = carouselUrls[idx+1]; }
        if (idx - 1 >= 0) { const p = new Image(); p.src = carouselUrls[idx-1]; }
    }

    function createZoomOverlay() {
        if (zoomOverlay) return;
        zoomOverlay = document.createElement('div');
        Object.assign(zoomOverlay.style, {
            position: 'fixed', top: '0', left: '0', width: '100vw', height: '100vh',
            display: 'flex', justifyContent: 'center', alignItems: 'center',
            zIndex: '9999', background: 'rgba(0,0,0,0.85)', transition: 'opacity 0.2s',
            cursor: 'default', opacity: '0', pointerEvents: 'none'
        });
        const hint = document.createElement('div');
        hint.className = 'zoom-hint';
        hint.textContent = '🔍 Klick = Download | ESC = Schließen | ⬅️ ➡️ / Mausrad = Navigieren';
        zoomCounter = document.createElement('div');
        zoomCounter.className = 'zoom-counter';
        zoomCounter.textContent = '📷 0 / 0';
        navPrev = document.createElement('div');
        navPrev.className = 'zoom-nav-arrow zoom-nav-prev';
        navPrev.innerHTML = '‹';
        navPrev.title = 'Vorheriges Bild (← / Mausrad hoch)';
        navNext = document.createElement('div');
        navNext.className = 'zoom-nav-arrow zoom-nav-next';
        navNext.innerHTML = '›';
        navNext.title = 'Nächstes Bild (→ / Mausrad runter)';
        navPrev.addEventListener('click', (e) => { e.stopPropagation(); prevImage(); });
        navNext.addEventListener('click', (e) => { e.stopPropagation(); nextImage(); });
        zoomOverlay.appendChild(hint);
        zoomOverlay.appendChild(zoomCounter);
        zoomOverlay.appendChild(navPrev);
        zoomOverlay.appendChild(navNext);
        document.body.appendChild(zoomOverlay);
    }

    // ========== EVENT LISTENER ==========
    document.addEventListener('wheel', (e) => {
        if (currentZoomed && carouselUrls.length > 1) {
            e.preventDefault();
            if (e.deltaY < 0) nextImage();
            else if (e.deltaY > 0) prevImage();
        }
    }, { passive: false });

    document.addEventListener('keydown', (e) => {
        if (currentZoomed) {
            if (e.key === 'ArrowLeft') { e.preventDefault(); prevImage(); }
            else if (e.key === 'ArrowRight') { e.preventDefault(); nextImage(); }
            else if (e.key === 'Escape') { e.preventDefault(); closeZoom(); }
        }
        if (e.altKey && e.key.toLowerCase() === 'w') {
            const img = document.querySelector('img.zoom-enabled, img');
            if (img && img.src) { e.preventDefault(); downloadImage(img.src, false, true); }
        }
    });

    document.body.addEventListener('contextmenu', async (e) => {
        const img = e.target.closest('img');
        if (currentZoomed) { e.preventDefault(); closeZoom(); return; }
        if (!img) return;
        e.preventDefault();
        await openZoom(img);
    });

    document.body.addEventListener('click', async e => {
        if (currentZoomed) {
            e.preventDefault();
            e.stopPropagation();

            if (e.target === currentZoomed) {
                await downloadImage(currentZoomed.src, true, false);
            }

            const isLastImage = (currentCarouselIndex === carouselUrls.length - 1);
            if (isLastImage) {
                console.log('[Carousel] Letztes Bild erreicht, schließe Zoom');
                setTimeout(() => closeZoom(), 150);
            } else {
                setTimeout(() => nextImage(), 150);
            }
            return;
        }

        // Klick auf direktes Bild - nun inklusive goonbox.cr
        const clickedImg = e.target.closest('img');
        if (clickedImg) {
            const parentLink = clickedImg.closest('a.link--external');
            if (parentLink && /^https?:\/\/(jpg[1-9]\.(su|cr)|goonbox\.cr)\/img\//.test(parentLink.href)) {
                e.preventDefault();
                e.stopPropagation();
                await downloadImage(clickedImg.src, true, false);
                return;
            }
        }

        const a = e.target.closest('a.link--external');
        if (a && /^https?:\/\/(jpg[1-9]\.(su|cr)|goonbox\.cr)\/img\//.test(a.href)) {
            const linkedImg = a.querySelector('img');
            if (linkedImg) {
                e.preventDefault();
                e.stopPropagation();
                await downloadImage(linkedImg.src, true, false);
            }
        }
    }, true);

    // ========== DOM MANIPULATION ==========
    const cleanJsLbImage = (el) => {
        if (el.classList?.contains("js-lbImage")) el.classList.remove("js-lbImage");
        el.querySelectorAll?.("div.bbImageWrapper.js-lbImage").forEach(w => w.classList.remove("js-lbImage"));
    };

    const checkAndRemoveElement = (element) => {
        let shouldRemove = false;
        if (element.tagName === 'IFRAME') {
            const src = element.getAttribute('src') || '';
            if (CONFIG.blockedDomains.some(d => src.includes(d))) shouldRemove = true;
        } else if (element.tagName === 'SPAN' && element.getAttribute('data-s9e-mediaembed') === 'redgifs') {
            shouldRemove = true;
        }

        if (!shouldRemove) return false;

        const postArticle = element.closest('article.message--post');
        if (postArticle) {
            const bbWrapper = postArticle.querySelector('.bbWrapper');
            if (bbWrapper) {
                const genericIframes = bbWrapper.querySelectorAll('.generic2wide-iframe-div');
                genericIframes.forEach(iframe => iframe.remove());

                const hasContent = bbWrapper.innerText.trim() !== '' ||
                      bbWrapper.querySelector('img, a, video, div:not(.generic2wide-iframe-div), span') !== null;

                if (hasContent) {
                    element.remove();
                    return true;
                }
            }
            postArticle.remove();
            return true;
        } else {
            const container = element.closest('.message-content, .bbWrapper, .generic2wide-iframe-div');
            if (container) {
                const bbWrapper = container.querySelector('.bbWrapper') || container;
                const genericIframes = bbWrapper.querySelectorAll('.generic2wide-iframe-div');
                genericIframes.forEach(iframe => iframe.remove());

                const hasContent = bbWrapper.innerText.trim() !== '' ||
                      bbWrapper.querySelector('img, a, video, div:not(.generic2wide-iframe-div), span') !== null;

                if (hasContent && container.classList.contains('message-content')) {
                    element.remove();
                } else {
                    container.style.display = 'none';
                    container.innerHTML = '<div style="padding:10px;color:#888;text-align:center;">[Inhalt entfernt - geblockte Domain]</div>';
                }
            } else {
                element.remove();
            }
        }
        return true;
    };

    const processWrapper = (wrapper) => {
        wrapper.querySelectorAll('a[href]').forEach(link => {
            if (CONFIG.domainPatterns.some(p => p.test(link.href)) && (!link.nextSibling || link.nextSibling.nodeName !== 'BR')) {
                link.after(document.createElement('br'));
            }
        });
        let lastWasBr = false;
        const toRemove = [];
        Array.from(wrapper.childNodes).forEach(node => {
            if (node.nodeName === 'BR') {
                if (lastWasBr) toRemove.push(node);
                else lastWasBr = true;
            } else if (node.nodeType !== Node.TEXT_NODE || node.textContent.trim() !== '') {
                lastWasBr = false;
            }
        });
        toRemove.forEach(node => node.remove());
        if (wrapper.lastChild?.nodeName === 'BR') wrapper.lastChild.remove();
        if (wrapper.nextSibling?.nodeName === 'BR') wrapper.nextSibling.remove();
    };

    const swapNavLinks = () => {
        const ul = document.querySelector('.p-sectionLinks-list');
        if (ul && ul.children.length >= 4) {
            const second = ul.children[1];
            const fourth = ul.children[3];
            if (second && fourth) ul.insertBefore(fourth, second);
        }
    };

    const initHeaderCollapse = () => {
        const header = document.querySelector('#header');
        if (!header) return;
        let expandTimeout, collapseTimeout;
        let isFixed = false;
        try { isFixed = localStorage.getItem('simpcity_headerFixed') === 'true'; } catch(e) {}
        let isExpanded = isFixed;
        if (isFixed) header.classList.add('sc-expanded');
        const expandHeader = () => { if (isFixed) return; clearTimeout(collapseTimeout); if (!isExpanded) expandTimeout = setTimeout(() => { header.classList.add('sc-expanded'); isExpanded = true; }, 100); };
        const collapseHeader = () => { if (isFixed) return; clearTimeout(expandTimeout); if (isExpanded) collapseTimeout = setTimeout(() => { header.classList.remove('sc-expanded'); isExpanded = false; }, 200); };
        document.addEventListener('mousemove', (e) => {
            const activeZone = isExpanded ? 150 : 40;
            const excludeWidth = 300, excludeHeight = 60;
            const inExcluded = (e.clientX > window.innerWidth - excludeWidth) && (e.clientY <= excludeHeight);
            if (e.clientY <= activeZone && !inExcluded) expandHeader();
            else if (e.clientY > 100) collapseHeader();
        });
        window.addEventListener('scroll', () => { if (!isFixed && isExpanded) collapseHeader(); });
        document.addEventListener('keydown', e => { if (e.altKey && e.key.toLowerCase() === 'h') { isFixed = !isFixed; try { localStorage.setItem('simpcity_headerFixed', isFixed); } catch(err) {} if (isFixed) { header.classList.add('sc-expanded'); isExpanded = true; } else collapseHeader(); const oldBorder = header.style.border; header.style.border = '2px solid #ff6600'; setTimeout(() => header.style.border = oldBorder, 300); } });
    };

    // ========== INITIALISIERUNG ==========
    const processInitialDOM = () => {
        document.querySelectorAll('div.bbWrapper').forEach(processWrapper);
        cleanJsLbImage(document.body);
        document.querySelectorAll('iframe, span[data-s9e-mediaembed="redgifs"]').forEach(checkAndRemoveElement);
        upgradeImages(document.body); // Führt den .md & Goonbox Fix aus
    };

    let observerTimeout;
    const debouncedProcess = () => {
        if (observerTimeout) clearTimeout(observerTimeout);
        observerTimeout = setTimeout(() => {
            document.querySelectorAll('div.bbWrapper:not([data-processed])').forEach(w => {
                processWrapper(w);
                w.setAttribute('data-processed', 'true');
            });
            document.querySelectorAll('iframe, span[data-s9e-mediaembed="redgifs"]').forEach(checkAndRemoveElement);
            upgradeImages(document.body); // Führt den Fix für dynamisch geladene Posts aus
        }, 100);
    };

    const masterObserver = new MutationObserver(mutations => {
        let needsProcess = false;
        for (const m of mutations) {
            if (m.type === 'childList' && m.addedNodes.length) {
                needsProcess = true;
                for (const node of m.addedNodes) if (node.nodeType === 1) {
                    if (node.matches?.('div.bbWrapper') && !node.hasAttribute('data-processed')) {
                        processWrapper(node);
                        node.setAttribute('data-processed', 'true');
                    }
                    cleanJsLbImage(node);
                    if (node.tagName === 'IFRAME' || (node.tagName === 'SPAN' && node.getAttribute('data-s9e-mediaembed') === 'redgifs')) {
                        checkAndRemoveElement(node);
                    }
                }
            }
        }
        if (needsProcess) debouncedProcess();
    });

    const initAll = () => {
        processInitialDOM();
        swapNavLinks();
        initHeaderCollapse();
        createZoomOverlay();
        masterObserver.observe(document.body, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['data-pending', 'class']
        });
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll);
    else initAll();
})();