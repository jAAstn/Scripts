// ==UserScript==
// @name         Bild info Maushover
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      3.60
// @description  Zeigt Breite, Höhe und Größe von Bildern an. Mit Throttle, Lazy-Load-Unterstützung, Cache-Limit.
// @icon         https://i.imgur.com/TohQdSE.png
// @match        https://rule34.xxx/*
// @match        https://www.instagram.com/*
// @match        https://simpcity.cr/threads/*
// @include      https://bunkr.*/a/*
// @match        *://*.reddit.com/*
// @connect      *
// @tag          Eigene Scripts
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// ==/UserScript==

// CHANGELOG 3.59 -> 3.60:
// - .md-Bereinigung für Dateigrößen-Abfrage hinzugefügt (simpcity/goonbox.cr CDN
//   liefert Thumbnail-Marker ".md" im Dateinamen, der bei HEAD/Range-Requests
//   zu falscher/fehlender Content-Length führte). Dimensionen bleiben unverändert
//   vom sichtbaren <img> (naturalWidth/naturalHeight).
// CHANGELOG 3.58 -> 3.59:
// - GET-Fallback hinzugefügt für URLs ohne Content-Length in HEAD
// - Range-Header nutzen um nur 1 Byte zu fetchen (Größe minimieren)
// - rule34 CDN Kompatibilität verbessert
// CHANGELOG 3.57 -> 3.58:
// - Scroll-Handler für position:fixed korrigiert (Performance-Fix)
// - Redundanten Element-Position-Check im load-Event entfernt
// - Optimierte requestAnimationFrame-Nutzung
// CHANGELOG 3.56 -> 3.57:
// - isNodeVisible in allen isStillValid-Guards integriert
// - @connect * für reibungslose HEAD-Requests hinzugefügt
// - Reddit-Match auf @match umgestellt
// - visibilityObserver mit requestAnimationFrame entlastet
// - Dimensions-Cache für Hintergrundbilder hinzugefügt
// - Tooltip auf position:fixed umgestellt (einfachere Positionierung)

(function () {
    'use strict';

    // ========== KONFIGURATION ==========
    let MIN_WIDTH = 400;
    let MIN_HEIGHT = 800;
    const CACHE_MAX_SIZE = 200;
    const DIMENSION_CACHE_MAX_SIZE = 100;
    const OVERLAY_OFFSET_X = 8;
    const OVERLAY_OFFSET_Y = 8;

    // ========== DOMAIN-EINSTELLUNGEN ==========
    const domainSpecificSettings = {
        'rule34': { width: 400, height: 800 },
        'bunkr': { width: 400, height: 600 },
        'instagram': { width: 500, height: 1000 },
        'coomer': { width: 400, height: 1000 },
        'simpcity': { width: 501, height: 501 },
        'reddit': { width: 400, height: 600 },
        'default': { width: 400, height: 800 }
    };
    const setMinDimensionsForDomain = () => {
        const currentDomain = window.location.hostname;
        for (const [domain, settings] of Object.entries(domainSpecificSettings)) {
            if (currentDomain.includes(domain)) {
                MIN_WIDTH = settings.width;
                MIN_HEIGHT = settings.height;
                return;
            }
        }
        MIN_WIDTH = domainSpecificSettings.default.width;
        MIN_HEIGHT = domainSpecificSettings.default.height;
    };
    setMinDimensionsForDomain();

    // ========== OVERLAY-ELEMENT ==========
    const imageInfoDiv = document.createElement('div');
    imageInfoDiv.id = 'web-image-info';
    Object.assign(imageInfoDiv.style, {
        position: 'fixed',
        backgroundColor: 'rgba(0, 0, 0, 0.85)',
        color: '#fff',
        padding: '6px 10px',
        borderRadius: '6px',
        fontFamily: 'monospace',
        fontSize: '12px',
        fontWeight: 'bold',
        zIndex: '2147483647',
        pointerEvents: 'none',
        display: 'none',
        whiteSpace: 'nowrap',
        boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
        border: '1px solid rgba(255,255,255,0.2)'
    });
    document.body.appendChild(imageInfoDiv);

    // ========== DARK READER FIX ==========
    const styleOverride = document.createElement('style');
    styleOverride.textContent = `
    #web-image-info {
        //color: #88ff88 !important;
        color: rgb(0, 255, 0) !important;
        background-color: rgba(0, 0, 0, 0.85) !important;
        --darkreader-inline-color: unset !important;
        --darkreader-inline-bgcolor: unset !important;
    }
    #web-image-info.warning {
        //color: #ff8888 !important;
        color: rgb(255 0 0) !important;
        --darkreader-inline-color: unset !important;
    }
`;
    document.head.appendChild(styleOverride);

    // ========== CACHING ==========
    const imageCache = new Map();
    const cacheOrder = [];
    const dimensionCache = new Map();
    const dimensionCacheOrder = [];

    function addToCache(url, size) {
        if (imageCache.has(url)) {
            cacheOrder.splice(cacheOrder.indexOf(url), 1);
            cacheOrder.push(url);
            imageCache.set(url, { size, timestamp: Date.now() });
        } else {
            if (imageCache.size >= CACHE_MAX_SIZE) {
                const oldest = cacheOrder.shift();
                imageCache.delete(oldest);
            }
            cacheOrder.push(url);
            imageCache.set(url, { size, timestamp: Date.now() });
        }
    }
    function addToDimensionCache(url, dimensions) {
        if (dimensionCache.has(url)) {
            dimensionCacheOrder.splice(dimensionCacheOrder.indexOf(url), 1);
            dimensionCacheOrder.push(url);
        } else {
            if (dimensionCache.size >= DIMENSION_CACHE_MAX_SIZE) {
                const oldest = dimensionCacheOrder.shift();
                dimensionCache.delete(oldest);
            }
            dimensionCacheOrder.push(url);
            dimensionCache.set(url, dimensions);
        }
    }

    // ========== HILFSFUNKTIONEN ==========
    let currentInfo = '';
    let currentImageRect = null;

    const getFileType = (url) => {
        const match = url.match(/\.(png|jpg|jpeg|gif|webp|svg|ico)(?:\?|$)/i);
        return match ? match[1].toUpperCase() : (url.includes('data:image/') ? 'DATA-URI' : 'Unknown');
    };
    // Entfernt ein ".md" vor der Dateiendung (z.B. goonbox.cr/simpcity CDN-Thumbnail-Marker),
    // damit die Dateigrößen-Abfrage gegen die echte Originaldatei geht statt gegen die
    // (oft nicht direkt abrufbare bzw. andere) .md-Variante.
    const cleanImageUrl = (url) => {
        if (!url) return url;
        return url.replace(/\.md(\.[a-z0-9]+)(\?.*)?$/i, '$1$2');
    };
    const formatSize = (bytes) => {
        if (bytes === 0) return '';
        const unit = GM_getValue('unitSystem', 'IEC');
        if (unit === 'IEC') {
            if (bytes >= 1024 * 1024) return ` ${(bytes / (1024 * 1024)).toFixed(1)} MiB`;
            if (bytes >= 1024) return ` ${(bytes / 1024).toFixed(2)} KiB`;
            return ` ${bytes} B`;
        } else {
            if (bytes >= 1_000_000) return ` ${(bytes / 1_000_000).toFixed(1)} MB`;
            if (bytes >= 1_000) return ` ${(bytes / 1_000).toFixed(2)} KB`;
            return ` ${bytes} B`;
        }
    };

    const getFileSizeOfURL = (rawUrl, callback) => {
        const url = cleanImageUrl(rawUrl);
        if (imageCache.has(url)) {
            callback(null, imageCache.get(url).size);
            return;
        }
        if (url.startsWith('data:image/')) {
            const base64 = url.split(',')[1];
            const size = Math.ceil(base64.length * 0.75);
            addToCache(url, size);
            callback(null, size);
            return;
        }

        // Zuerst HEAD versuchen
        GM_xmlhttpRequest({
            method: 'HEAD',
            url: url,
            timeout: 3000,
            onload: function (response) {
                if (response.status >= 200 && response.status < 300) {
                    const contentLength = response.responseHeaders.match(/Content-Length:\s*(\d+)/i);
                    const size = contentLength ? parseInt(contentLength[1], 10) : 0;
                    if (size > 0) {
                        addToCache(url, size);
                        callback(null, size);
                    } else {
                        // Falls HEAD kein Content-Length hat, GET mit Range versuchen
                        tryGetWithRange(url, callback);
                    }
                } else {
                    // Bei HTTP-Fehler auch GET mit Range versuchen
                    tryGetWithRange(url, callback);
                }
            },
            onerror: (err) => {
                // Bei Fehler (z.B. blocked HEAD) GET mit Range versuchen
                tryGetWithRange(url, callback);
            },
            ontimeout: () => {
                tryGetWithRange(url, callback);
            }
        });
    };

    const tryGetWithRange = (url, callback) => {
        // GET mit Range-Header: nur Byte 0-0 abrufen, aber Response-Header auslesen
        GM_xmlhttpRequest({
            method: 'GET',
            url: url,
            headers: {
                'Range': 'bytes=0-0'
            },
            timeout: 3000,
            onload: function (response) {
                if (response.status >= 200 && response.status < 300) {
                    // Content-Length im normalen Response
                    let contentLength = response.responseHeaders.match(/Content-Length:\s*(\d+)/i);
                    let size = contentLength ? parseInt(contentLength[1], 10) : 0;

                    // Falls Range unterstützt, im Content-Range Header nachschauen
                    if (size === 0 || size === 1) {
                        const contentRange = response.responseHeaders.match(/Content-Range:\s*bytes\s+\d+-\d+\/(\d+)/i);
                        if (contentRange) {
                            size = parseInt(contentRange[1], 10);
                        }
                    }

                    if (size > 0) {
                        addToCache(url, size);
                        callback(null, size);
                    } else {
                        callback(new Error('No size info'));
                    }
                } else {
                    callback(new Error(`HTTP ${response.status}`));
                }
            },
            onerror: (err) => callback(err),
            ontimeout: () => callback(new Error('Timeout'))
        });
    };

    const positionOverlayAtImage = (rect) => {
        imageInfoDiv.style.left = `${rect.left + OVERLAY_OFFSET_X}px`;
        imageInfoDiv.style.top = `${rect.top + OVERLAY_OFFSET_Y}px`;
    };
    const showImageInfo = (infoText, imageRect, isWarning) => {
        if (currentInfo !== infoText) {
            currentInfo = infoText;
            imageInfoDiv.textContent = infoText;
            if (isWarning) {
                imageInfoDiv.classList.add('warning');
            } else {
                imageInfoDiv.classList.remove('warning');
            }
        }
        positionOverlayAtImage(imageRect);
        imageInfoDiv.style.display = 'block';
        currentImageRect = imageRect;
    };
    const hideImageInfo = () => {
        currentInfo = '';
        currentImageRect = null;
        imageInfoDiv.style.display = 'none';
    };
    const showImageInfoOfURL = (dimensions, url, imageRect, isStillValid = () => true) => {
        if (dimensions.width < MIN_WIDTH || dimensions.height < MIN_HEIGHT) {
            hideImageInfo();
            return;
        }
        const fileType = getFileType(url);
        const isWarning = dimensions.height < 1000;

        getFileSizeOfURL(url, (err, size) => {
            if (!isStillValid()) return;
            const sizeText = size > 0 ? formatSize(size) : '';
            const warnIcon = isWarning ? '⚠️ ' : '';
            const infoText = `${warnIcon}${dimensions.width}×${dimensions.height} | ${fileType}${sizeText}`;
            showImageInfo(infoText, imageRect, isWarning);
        });
    };
    const isNodeVisible = (node) => {
        if (!node || !node.isConnected) return false;
        const style = window.getComputedStyle(node);
        if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
        const rect = node.getBoundingClientRect();
        if (rect.width === 0 || rect.height === 0) return false;
        return true;
    };

    // ========== LAZY-LOAD UNTERSTÜTZUNG ==========
    const lazyLoadObserver = new MutationObserver((mutations) => {
        for (const mutation of mutations) {
            for (const node of mutation.addedNodes) {
                if (node.nodeType === 1) {
                    if (node.tagName === 'IMG') {
                        ensureImageLoaded(node);
                    }
                    node.querySelectorAll?.('img').forEach(ensureImageLoaded);
                }
            }
        }
    });
    lazyLoadObserver.observe(document.body, { childList: true, subtree: true });
    function ensureImageLoaded(img) {
        if (img.complete && img.naturalWidth > 0) return;
        img.addEventListener('load', () => {}, { once: true });
    }

    // ========== MOUSEMOVE MIT THROTTLE ==========
    let pending = false;
    let lastMouseEvent = null;
    let currentHoveredNode = null;
    let requestId = 0;

    document.addEventListener('mousemove', (e) => {
        lastMouseEvent = e;
        if (pending) return;
        pending = true;
        requestAnimationFrame(() => {
            pending = false;
            if (!lastMouseEvent) return;
            handleMouseMove(lastMouseEvent);
        });
    });
    function handleMouseMove(e) {
        const node = e.target;
        currentHoveredNode = node;
        const myRequestId = ++requestId;

        // Normale <img> Elemente
        if (node.tagName === 'IMG' && node.src) {
            if (!node.complete || node.naturalWidth === 0) {
                node.addEventListener('load', () => {
                    if (myRequestId !== requestId || !isNodeVisible(node)) return;
                    showImageInfoOfURL(
                        { width: node.naturalWidth, height: node.naturalHeight },
                        node.src,
                        node.getBoundingClientRect(),
                        () => myRequestId === requestId && isNodeVisible(node)
                    );
                }, { once: true });
                hideImageInfo();
                return;
            }

            showImageInfoOfURL(
                { width: node.naturalWidth, height: node.naturalHeight },
                node.src,
                node.getBoundingClientRect(),
                () => myRequestId === requestId && isNodeVisible(node)
            );
            return;
        }

        // Hintergrundbilder (CSS)
        const style = window.getComputedStyle(node);
        const bg = style.backgroundImage;
        if (bg && bg.startsWith('url')) {
            const match = bg.match(/url\(["']?([^"')]+)["']?\)/);
            if (match) {
                const bgURL = match[1];

                if (dimensionCache.has(bgURL)) {
                    const cachedDims = dimensionCache.get(bgURL);
                    showImageInfoOfURL(
                        cachedDims,
                        bgURL,
                        node.getBoundingClientRect(),
                        () => myRequestId === requestId && isNodeVisible(node)
                    );
                    return;
                }

                const img = new Image();
                img.onload = () => {
                    if (myRequestId !== requestId || !isNodeVisible(node)) return;
                    const dims = { width: img.width, height: img.height };
                    addToDimensionCache(bgURL, dims);
                    showImageInfoOfURL(
                        dims,
                        bgURL,
                        node.getBoundingClientRect(),
                        () => myRequestId === requestId && isNodeVisible(node)
                    );
                };
                img.onerror = () => hideImageInfo();
                img.src = bgURL;
                return;
            }
        }

        // <picture> Elemente
        if (node.tagName === 'PICTURE' || node.closest?.('picture')) {
            const picture = node.tagName === 'PICTURE' ? node : node.closest('picture');
            const img = picture?.querySelector('img');
            if (img && img.src && img.complete) {
                showImageInfoOfURL(
                    { width: img.naturalWidth, height: img.naturalHeight },
                    img.src,
                    picture.getBoundingClientRect(),
                    () => myRequestId === requestId && isNodeVisible(picture)
                );
                return;
            }
        }

        hideImageInfo();
    }

    // ========== VISIBILITY OBSERVER (mit Debouncing) ==========
    let visibilityPending = false;
    const visibilityObserver = new MutationObserver(() => {
        if (visibilityPending) return;
        visibilityPending = true;
        requestAnimationFrame(() => {
            visibilityPending = false;
            if (currentHoveredNode && !isNodeVisible(currentHoveredNode)) {
                hideImageInfo();
            }
        });
    });
    visibilityObserver.observe(document.body, {
        attributes: true,
        attributeFilter: ['style', 'class'],
        subtree: true
    });

    // ========== CUSTOM EVENTS FÜR DYNAMISCHE GALERIEN ==========
    ['coomerImagesLoaded', 'imagesUpdated', 'galleryReady'].forEach(eventName => {
        document.addEventListener(eventName, (e) => {
            const images = e.detail?.images || document.querySelectorAll('img');
            images.forEach(img => {
                if (img.src && !imageCache.has(img.src)) {
                    getFileSizeOfURL(img.src, () => {});
                }
            });
        });
    });

    // ========== MENÜ UND TASTATURKÜRZEL ==========
    GM_registerMenuCommand(`Einheit umschalten (aktuell: ${GM_getValue('unitSystem', 'IEC')})`, () => {
        const newUnit = GM_getValue('unitSystem', 'IEC') === 'IEC' ? 'SI' : 'IEC';
        GM_setValue('unitSystem', newUnit);
        alert(`Einheit geändert zu: ${newUnit === 'IEC' ? 'MiB/KiB' : 'MB/KB'}`);
    });

    // ========== OVERLAY BEIM SCROLLEN AUSBLENDEN (FIX FÜR POSITION:FIXED) ==========
    let scrollPending = false;
    window.addEventListener('scroll', () => {
        if (!currentImageRect || scrollPending) return;
        scrollPending = true;
        requestAnimationFrame(() => {
            scrollPending = false;
            if (!currentImageRect) return;

            // Für position:fixed müssen wir die aktuellen Viewport-Koordinaten prüfen
            const viewportTop = 0;
            const viewportBottom = window.innerHeight;

            // currentImageRect ist bereits relativ zum Viewport (dank getBoundingClientRect)
            if (currentImageRect.bottom < viewportTop || currentImageRect.top > viewportBottom) {
                hideImageInfo();
            }
        });
    });
})();