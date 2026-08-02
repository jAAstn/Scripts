// ==UserScript==
// @name         Simpcity - QOL++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      8.7
// @description  FastView mit Carousel-Navigation, Downloads, Link-Umbruch, Header-Collapse. Goonbox-API nur on-demand beim Klick (kein Seitenladen-Overhead). (lazy-loadinm)
// @match        https://simpcity.cr/*
// @connect      *
// @connect      goonbox.cr
// @icon         https://i.imgur.com/dwQoMTK.png
// @tag          Eigene Scripts
// @grant        GM_download
// @grant        GM_addStyle
// @grant        GM_xmlhttpRequest
// ==/UserScript==

(function() {
    'use strict';

    // ========== KONFIGURATION ==========
    const CONFIG = {
        minImageHeight: 900,
        blockedDomains: ['cdn.turbo.cr', 'turbovid.cr', 'turbo.cr', 'redgifs.com', 'youtube.com', 'cyberdrop.cr'],
        // blockedDomains: ['redgifs.com'],
        domainPatterns: [
            /:\/\/(?:[^\/]*\.)?bunkr\./i,
            /:\/\/(?:[^\/]*\.)?gofile\.io\//i,
            /:\/\/(?:[^\/]*\.)?porntrex\.com\//i,
            /:\/\/(?:[^\/]*\.)?pixeldrain\.com\//i,
            /:\/\/(?:[^\/]*\.)?bunkrrr\./i,
            /:\/\/(?:[^\/]*\.)?eporner\.com\//i,
            /:\/\/(?:[^\/]*\.)?coomer\.cr\//i
        ],
        // goonbox.cr Link-Erkennung (für Klick-Handler, KEINE API-Auflösung mehr -
        // stattdessen wie früher einfach .md aus der bereits im DOM vorhandenen
        // Thumbnail-URL entfernen, und zwar erst bei Bedarf: Download-Klick / Zoom)
        goonboxLinkPattern: /^https?:\/\/(?:[^\/]*\.)?goonbox\.cr\/img\/([A-Za-z0-9]+)/i,
        goonboxApiBase: 'https://goonbox.cr/api/images/',
        goonboxApiTimeout: 8000,

        // Lazy-Loader Tuning
        lazyEnabled: true,
        lazyRootMargin: '400px 0px',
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
        .sc-lazy-embed { display:block; min-height:80px; background:linear-gradient(90deg,#181818 0%,#2a2a2a 50%,#181818 100%); background-size:200% 100%; animation:sc-shimmer 1.4s linear infinite; border:1px solid #2a2a2a; border-radius:4px; }
        @keyframes sc-shimmer { 0%{background-position:0 0} 100%{background-position:-200% 0} }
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
        // .md (und ältere .small/.thumb Marker) entfernen, um an das Original-Bild
        // statt das Thumbnail zu kommen - erst hier beim tatsächlichen Download,
        // nicht schon beim Laden der Seite.
        const fullUrl = cleanImageUrl(srcUrl).replace(/\.(small|thumb)\.(jpg|jpeg|png|webp)$/i, '.$2');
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

    // Sammelt alle Bilder aus dem Post-Container (mit URL-Korrektur .md -> .jpg)
    // Hilfsfunktion: .md entfernen, ursprüngliche Extension bewahren
    function cleanImageUrl(src) {
        if (!src) return src;
        // Regex erklärt:
        // \.md(\.[a-z]+)$ = .md + beliebige Extension am Ende
        // Ersetze es mit nur der Extension ($1)
        return src.replace(/\.md(\.[a-z]+)$/i, '$1');
    }

    // ========== GOONBOX ON-DEMAND API-LOOKUP ==========
    // Cache: Bild-ID -> original_url (verhindert doppelte Requests beim Carousel-Durchlaufen)
    const goonboxCache = new Map();

    // Liefert die Full-Res-URL für eine goonbox.cr/img/XXXX Link-URL.
    // Strategie:
    //   1. Hat src bereits ein .md? → cleanImageUrl() reicht, kein API-Call nötig
    //   2. Kein .md → API-Call gegen goonbox.cr/api/images/{id} → original_url
    // Wird ausschließlich on-demand beim Klick aufgerufen, nie beim Seitenladen.
    function getOriginalUrl(imgSrc, goonboxHref) {
        // Fall 1: .md in der Quell-URL → einfach entfernen, fertig
        const cleaned = cleanImageUrl(imgSrc);
        if (cleaned !== imgSrc) return Promise.resolve(cleaned);

        // Fall 2: kein .md → API-Call nötig
        const match = goonboxHref && goonboxHref.match(CONFIG.goonboxLinkPattern);
        if (!match) return Promise.resolve(imgSrc); // kein goonbox-Link → Original zurückgeben
        const id = match[1];

        if (goonboxCache.has(id)) return Promise.resolve(goonboxCache.get(id));

        return new Promise((resolve) => {
            GM_xmlhttpRequest({
                method: 'GET',
                url: CONFIG.goonboxApiBase + id,
                timeout: CONFIG.goonboxApiTimeout,
                headers: { 'Accept': 'application/json' },
                onload: (res) => {
                    try {
                        const data = JSON.parse(res.responseText);
                        const url = cleanImageUrl(data?.image?.original_url || imgSrc);
                        goonboxCache.set(id, url);
                        resolve(url);
                    } catch {
                        resolve(imgSrc);
                    }
                },
                onerror: () => resolve(imgSrc),
                ontimeout: () => resolve(imgSrc)
            });
        });
    }

    // ========== /ENDE GOONBOX-BLOCK ==========

    // Sammelt alle Bilder aus dem Post-Container (mit URL-Korrektur .md entfernen)
    async function collectUrlsFromPost(imgElement) {
        let container = imgElement.closest('.bbWrapper');
        if (!container) container = imgElement.closest('article.message--post, .message-content');
        if (!container) {
            console.log('[Carousel] Kein Container gefunden');
            return [];
        }
        const allImgs = Array.from(container.querySelectorAll('img.bbImage'));
        const results = await Promise.all(allImgs.map(async img => {
            const src = img.dataset?.url || img.src;
            if (!src || !src.startsWith('http')) return null;
            const parentLink = img.closest('a[href]');
            const href = parentLink?.href || '';
            return await getOriginalUrl(src, href);
        }));
        const urls = [];
        const seen = new Set();
        for (const url of results) {
            if (!url || seen.has(url)) continue;
            seen.add(url);
            urls.push(url);
        }
        console.log(`[Carousel] Gefunden: ${urls.length} Bilder`, urls);
        return urls;
    }

    async function openZoom(imgElement) {
        if (!zoomOverlay) createZoomOverlay();

        const parentLink = imgElement.closest('a[href]');
        const clickedSrc = imgElement.dataset?.url || imgElement.src;
        const clickedFull = await getOriginalUrl(clickedSrc, parentLink?.href || '');

        const urls = await collectUrlsFromPost(imgElement);
        if (urls.length === 0) {
            carouselUrls = [clickedFull];
        } else {
            carouselUrls = urls;
        }

        let idx = carouselUrls.findIndex(u => u === clickedFull);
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
        fullImg.dataset.scIgnoreLazy = '1';
        zoomOverlay.appendChild(fullImg);
        zoomOverlay.style.opacity = '1';
        zoomOverlay.style.pointerEvents = 'auto';

        if (idx + 1 < carouselUrls.length) { const p = new Image(); p.src = carouselUrls[idx+1]; }
        if (idx - 1 >= 0) { const p = new Image(); p.src = carouselUrls[idx-1]; }
    }

    function createZoomOverlay() {
        if (zoomOverlay) return;
        zoomOverlay = document.createElement('div');
        zoomOverlay.dataset.scIgnoreLazy = '1';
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
        // Wenn Zoom geöffnet ist
        if (currentZoomed) {
            e.preventDefault();
            e.stopPropagation();

            // Download nur bei Klick direkt auf das Bild (Klick daneben lädt nicht herunter)
            if (e.target === currentZoomed) {
                await downloadImage(currentZoomed.src, true, false);
            }

            // Linksklick (auf dem Bild ODER daneben) navigiert immer zum nächsten Bild,
            // bzw. schließt den Zoom, falls es das letzte Bild im Carousel war
            const isLastImage = (currentCarouselIndex === carouselUrls.length - 1);

            if (isLastImage) {
                // Letztes Bild → Zoom schließen
                console.log('[Carousel] Letztes Bild erreicht, schließe Zoom');
                setTimeout(() => {
                    closeZoom();
                }, 150)
            } else {
                // Nicht letztes Bild → zum nächsten wechseln
                setTimeout(() => {
                    nextImage();
                }, 150);
            }
            return;
        }

        // Fall 1: Direkter Klick auf ein Bild innerhalb eines external Links
        const clickedImg = e.target.closest('img');
        if (clickedImg) {
            const parentLink = clickedImg.closest('a.link--external');
            if (parentLink && CONFIG.goonboxLinkPattern.test(parentLink.href)) {
                e.preventDefault();
                e.stopPropagation();
                const src = clickedImg.dataset?.url || clickedImg.src;
                const fullUrl = await getOriginalUrl(src, parentLink.href);
                await downloadImage(fullUrl, false, false);
                return;
            }
        }

        // Fall 2: Klick auf einen external Link ohne Bild (zur Sicherheit)
        const a = e.target.closest('a.link--external');
        if (a && CONFIG.goonboxLinkPattern.test(a.href)) {
            const linkedImg = a.querySelector('img');
            if (linkedImg) {
                e.preventDefault();
                e.stopPropagation();
                const src = linkedImg.dataset?.url || linkedImg.src;
                const fullUrl = await getOriginalUrl(src, a.href);
                await downloadImage(fullUrl, false, false);
            }
        }

        // --- NEU: Fall 3 einfügen ---
        // Fall 3: Direkter Klick auf ein eingebettetes Forum-Bild im bbImageWrapper
        const bbWrapper = e.target.closest('.bbImageWrapper');
        if (bbWrapper) {
            e.preventDefault();
            e.stopPropagation();

            const imgElement = bbWrapper.querySelector('img');
            const targetUrl = bbWrapper.getAttribute('data-src') ||
                  (imgElement && (imgElement.getAttribute('data-url') || imgElement.src));

            if (targetUrl) {
                await downloadImage(targetUrl, false, false);
            }
            return;
        }
        // --- ENDE NEU ---

    }, true);

    // ========== LAZY LOADER ==========
    const lazyState = { io: null, seen: new WeakSet(), videoTags: new WeakSet() };

    function initLazyObserver() {
        if (lazyState.io) return lazyState.io;
        lazyState.io = new IntersectionObserver((entries) => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                const el = entry.target;
                const ds = el.dataset?.scSrc;
                if (ds) {
                    el.src = ds;
                    delete el.dataset.scSrc;
                }
                if (el.tagName === 'VIDEO') {
                    if (!el.preload || el.preload === 'none') el.preload = 'metadata';
                    el.querySelectorAll('source').forEach(s => {
                        if (s.dataset?.scSrc) { s.src = s.dataset.scSrc; delete s.dataset.scSrc; }
                    });
                }
                lazyState.io.unobserve(el);
            }
        }, {
            rootMargin: CONFIG.lazyRootMargin || '400px 0px',
            threshold: CONFIG.lazyThreshold || 0.01
        });
        return lazyState.io;
    }

    function lazyProcessImage(img) {
        if (!img || lazyState.seen.has(img)) return;
        if (img.closest('[data-sc-ignore-lazy]')) { lazyState.seen.add(img); return; }
        if (!img.hasAttribute('loading')) img.setAttribute('loading', 'lazy');
        if (!img.hasAttribute('decoding')) img.setAttribute('decoding', 'async');
        // XenForo-Thumbnails teils via data-src/data-lazy-src → src synchronisieren
        const lazyAttr = img.getAttribute('data-src') || img.getAttribute('data-lazy-src');
        if (lazyAttr && (!img.src || img.src.endsWith('.md'))) {
            img.src = lazyAttr;
            img.removeAttribute('data-src');
            img.removeAttribute('data-lazy-src');
        }
        lazyState.seen.add(img);
    }

    function lazyProcessEmbed(el) {
        if (!el || lazyState.seen.has(el)) return;
        if (el.closest('[data-sc-ignore-lazy]')) { lazyState.seen.add(el); return; }
        initLazyObserver();
        const realSrc = el.getAttribute('src') || el.dataset?.scSrc || el.getAttribute('data-lazy-src') || el.getAttribute('data-src');
        if (!realSrc) { lazyState.seen.add(el); return; }
        if (el.tagName === 'VIDEO') {
            el.dataset.scSrc = realSrc;
            el.removeAttribute('src');
            if (el.preload !== 'none') { /* bleibt - wird bei Sichtbarkeit geladen */ }
            el.querySelectorAll('source').forEach(s => {
                if (s.getAttribute('src')) {
                    s.dataset.scSrc = s.getAttribute('src');
                    s.removeAttribute('src');
                }
            });
            el.classList.add('sc-lazy-embed');
            lazyState.io.observe(el);
        } else {
            // Iframe
            el.dataset.scSrc = realSrc;
            el.removeAttribute('src');
            el.removeAttribute('data-lazy-src');
            el.removeAttribute('data-src');
            // Größe setzen damit Layout stabil bleibt, falls Iframe keine hat
            if (!el.style.minHeight) el.style.minHeight = '300px';
            el.classList.add('sc-lazy-embed');
            lazyState.io.observe(el);
        }
        lazyState.seen.add(el);
    }

    function applyLazyLoading(root) {
        if (!CONFIG.lazyEnabled) return;
        root = root || document;
        const imgScope = (root.nodeType === 1) ? root.querySelectorAll('img') : (root.matches?.('img') ? [root] : []);
        imgScope.forEach(lazyProcessImage);
        const embedScope = (root.nodeType === 1) ? root.querySelectorAll('iframe, video') : ((root.matches && (root.matches('iframe') || root.matches('video'))) ? [root] : []);
        embedScope.forEach(lazyProcessEmbed);
        if (root.nodeType === 1 && (root.matches?.('img') || root.matches?.('iframe') || root.matches?.('video'))) {
            lazyProcessImage(root.matches?.('img') ? root : null);
            lazyProcessEmbed(root.matches?.('iframe') || root.matches?.('video') ? root : null);
        }
    }

    function processLazyInitial() {
        applyLazyLoading(document);
    }
    // ========== /LAZY LOADER ==========

    // ========== DOM MANIPULATION ==========
    const cleanJsLbImage = (el) => {
        if (el.classList?.contains("js-lbImage")) el.classList.remove("js-lbImage");
        el.querySelectorAll?.("div.bbImageWrapper.js-lbImage").forEach(w => w.classList.remove("js-lbImage"));
    };

    const checkAndRemoveElement = (element) => {
        let shouldRemove = false;
        if (element.tagName === 'IFRAME') {
            const src = element.getAttribute('src') || element.dataset?.src || element.getAttribute('data-lazy-src') || '';
            if (CONFIG.blockedDomains.some(d => src.includes(d))) shouldRemove = true;
        } else if (element.tagName === 'SPAN' && element.getAttribute('data-s9e-mediaembed') === 'redgifs') {
            shouldRemove = true;
        }

        if (!shouldRemove) return false;

        const postArticle = element.closest('article.message--post');
        if (postArticle) {
            // 🔍 Zuerst ALLE .generic2wide-iframe-div aus der .bbWrapper entfernen
            const bbWrapper = postArticle.querySelector('.bbWrapper');

            if (bbWrapper) {
                const genericIframes = bbWrapper.querySelectorAll('.generic2wide-iframe-div');
                genericIframes.forEach(iframe => iframe.remove());

                // Jetzt prüfen, ob die .bbWrapper noch echten Inhalt hat
                const hasContent = bbWrapper.innerText.trim() !== '' ||
                      bbWrapper.querySelector('img, a, video, div:not(.generic2wide-iframe-div), span') !== null;

                if (hasContent) {
                    // Post hat noch anderen Inhalt → nur das geblockte Element entfernen
                    console.log('[Simpcity] Post hat weiteren Inhalt, entferne nur das geblockte Element');
                    element.remove();
                    return true;
                }
            }

            // bbWrapper ist leer oder existiert nicht → ganzen Post löschen
            console.log('[Simpcity] Post ist leer, lösche gesamten Post');
            postArticle.remove();
            return true;
        } else {
            // Fallback: wenn kein article.message--post gefunden wurde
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

    // (Keine eigenständige .md-Bereinigung mehr beim Laden - das passiert jetzt
    // ausschließlich on-demand in downloadImage()/openZoom()/collectUrlsFromPost(),
    // damit Thumbnails als Thumbnails geladen werden und nicht die ganze Seite
    // beim Öffnen unnötig viele Full-Res-Bilder nachlädt.)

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

    // ========== INITIALISIERUNG (Redirect komplett entfernt) ==========
    const processInitialDOM = () => {
        // Normale Seiten: Wrapper, Bilder, verarbeiten (KEINE Redirect-Links mehr)
        document.querySelectorAll('div.bbWrapper').forEach(processWrapper);
        cleanJsLbImage(document.body);
        document.querySelectorAll('iframe, span[data-s9e-mediaembed="redgifs"]').forEach(checkAndRemoveElement);
        // KEINE processRedirectLink mehr!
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
                        applyLazyLoading(node);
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
        processLazyInitial();
    };

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initAll);
    else initAll();
})();