// src/fastview.js – R34 FastView++ (v5.0.1) als integriertes Feature.
// Öffnet Posts per Rechtsklick sofort im Overlay (ohne die Post-Seite zu
// laden), blättert mit Pfeiltasten ←/→/↑/↓ und Mausrad weiter und holt die
// Datei über die rule34-API (mit HTML-Fallback). Die Datei wird bevorzugt
// über wimg.rule34.xxx geladen; ein Fehler dort fällt einmal auf
// api-cdn.rule34.xxx zurück.
// Übernommen aus „[v5.0.1]R34 FastView++.js“; Änderungen:
//   - Modul statt eigenes Userscript, Klassen mit r34-fv-Prefix (keine Kollision
//     mit rule34-CSS), API-Key aus dem Panel (src/api.js) statt fest eingebaut
//   - kein fest eingebauter Fallback-Key (nur gespeicherte Zugangsdaten)
//   - öffnen eines Posts zählt als „viewed“; Download-Knopf speichert die
//     Datei und zählt als „downloaded“ (src/stats.js)
import { gmRequest, buildApiUrl } from './core.js';
import { FASTVIEW_CSS } from './css.js';
import { getStoredCredentialsSync } from './api.js';
import { rememberView, rememberDownload, markThumbs } from './stats.js';

const DEBUG = false;
const log = (...args) => { if (DEBUG) console.log('[FastView]', ...args); };
const scrub = (url) => String(url).replace(/([?&](?:api_key|user_id)=)[^&]*/g, '$1***');

// GETUNT (wie im Original): Nachbar-Prefetch aus, damit das aktuelle Bild
// nicht um Bandbreite kämpft; API-Call schon beim Drücken der rechten Maustaste.
const PREFETCH = {
    rightMouseDown: true,
    hover: false,
    hoverDelay: 300,
    neighbors: 0,
    videoBytes: false,
};
const MAX_RETRIES = 1;
const RETRY_DELAY_MS = 300;
const NAVIGATE_THROTTLE_MS = 160;
const DRAG_TOLERANCE = 15;

const SELECTORS = {
    thumb: 'span.thumb, .post-preview img, .thumbnail-preview img, .preview',
};

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

class LRUCache {
    constructor(limit = 200) {
        this.limit = limit;
        this.map = new Map();
    }
    get(key) {
        if (!this.map.has(key)) return undefined;
        const value = this.map.get(key);
        this.map.delete(key);
        this.map.set(key, value);
        return value;
    }
    has(key) {
        return this.map.has(key);
    }
    set(key, value) {
        if (this.limit <= 0) return;
        if (this.map.has(key)) {
            this.map.delete(key);
        } else if (this.map.size >= this.limit) {
            this.map.delete(this.map.keys().next().value);
        }
        this.map.set(key, value);
    }
}

const mediaCache = new LRUCache(200);
const inFlightMedia = new Map();

export const preferWimgForImages = (src, isVideo) => (isVideo
    ? String(src).replace('api-cdn-mp4.rule34.xxx', 'ws-cdn-video.rule34.xxx')
    : String(src).replace('api-cdn.rule34.xxx', 'wimg.rule34.xxx'));

const fetchText = async (url, timeout) => {
    const response = await gmRequest(url, { responseType: 'text', timeout });
    const status = Number(response && response.status);
    if (status >= 200 && status < 300) {
        if (response.responseText !== undefined && response.responseText !== null) return response.responseText;
        return response.response === undefined || response.response === null ? '' : String(response.response);
    }
    const err = new Error('HTTP ' + status);
    err.status = status;
    throw err;
};

const isRetryable = (err) => !!err && (
    /timeout/i.test(String(err.message || '')) ||
    err.message === 'network error' ||
    (typeof err.status === 'number' && err.status >= 500)
);

const smartFetch = async (url, isJson = false, timeout = 10000) => {
    let lastErr = null;
    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
        try {
            const text = await fetchText(url, timeout);
            if (isJson) return JSON.parse(text);
            return new DOMParser().parseFromString(text, 'text/html');
        } catch (err) {
            lastErr = err;
            if (!isRetryable(err) || attempt === MAX_RETRIES) break;
            log(`Fetch failed (${err.message}), retry ${attempt + 1}/${MAX_RETRIES}:`, scrub(url));
            await sleep(RETRY_DELAY_MS);
        }
    }
    throw lastErr;
};

const fetchMediaSource = async (pageUrl) => {
    try {
        const urlObj = new URL(pageUrl, window.location.origin);
        const postId = urlObj.searchParams.get('id');

        if (postId) {
            const { apiKey, userId } = getStoredCredentialsSync();
            if (apiKey && userId) {
                try {
                    const apiUrl = buildApiUrl({
                        page: 'dapi',
                        s: 'post',
                        q: 'index',
                        id: postId,
                        json: 1,
                        api_key: apiKey,
                        user_id: userId,
                    });
                    const jsonResponse = await smartFetch(apiUrl, true);
                    const item = Array.isArray(jsonResponse) ? jsonResponse[0] : jsonResponse;
                    const fileUrl = item && item.file_url;
                    if (fileUrl) {
                        const isVideo = /\.(mp4|webm|mov)$/i.test(fileUrl);
                        const mediaInfo = { src: preferWimgForImages(fileUrl, isVideo), type: isVideo ? 'video' : 'image' };
                        mediaCache.set(postId, mediaInfo);
                        return mediaInfo;
                    }
                } catch (apiErr) {
                    // 401/403 = Key ungültig: nicht abbrechen, die Post-Seite
                    // liefert die Quelle weiterhin per HTML.
                    log('API request failed, using HTML fallback…', apiErr);
                }
            }
        }

        // Fallback: Post-Seite abrufen
        const doc = await smartFetch(pageUrl, false);
        const highResElement = doc.querySelector('#image') || doc.querySelector('#gelbooru-video source');
        if (highResElement) {
            const rawSrc = highResElement.getAttribute('src') || highResElement.src;
            const isVideo = highResElement.tagName === 'SOURCE' || (rawSrc || '').endsWith('.mp4');
            const mediaInfo = { src: preferWimgForImages(rawSrc, isVideo), type: isVideo ? 'video' : 'image' };
            if (postId) mediaCache.set(postId, mediaInfo);
            return mediaInfo;
        }

        const metaImg = doc.querySelector('meta[property="og:image"]');
        const metaContent = metaImg && (metaImg.getAttribute('content') || metaImg.content);
        if (metaContent) {
            const mediaInfo = { src: preferWimgForImages(metaContent, false), type: 'image' };
            if (postId) mediaCache.set(postId, mediaInfo);
            return mediaInfo;
        }
        return null;
    } catch (err) {
        log('Fetch error:', err);
        return null;
    }
};

const getMediaSource = (pageUrl) => {
    const urlObj = new URL(pageUrl, window.location.origin);
    const postId = urlObj.searchParams.get('id');
    if (!postId) return fetchMediaSource(pageUrl);

    const cached = mediaCache.get(postId);
    if (cached) return Promise.resolve(cached);

    const inFlight = inFlightMedia.get(postId);
    if (inFlight) return inFlight;

    const requestPromise = fetchMediaSource(pageUrl).finally(() => {
        if (inFlightMedia.get(postId) === requestPromise) inFlightMedia.delete(postId);
    });
    inFlightMedia.set(postId, requestPromise);
    return requestPromise;
};

const prefetchedImages = new Set();
const prefetchBytes = (mediaInfo) => {
    if (!mediaInfo) return;
    if (mediaInfo.type === 'video' && !PREFETCH.videoBytes) return;
    if (mediaInfo.type !== 'image') return;
    if (prefetchedImages.has(mediaInfo.src)) return;
    prefetchedImages.add(mediaInfo.src);
    const img = new Image();
    img.decoding = 'async';
    img.src = mediaInfo.src;
};

const prefetchMedia = (pageUrl) => {
    getMediaSource(pageUrl)
        .then((info) => prefetchBytes(info))
        .catch((err) => log('Prefetch failed:', scrub(pageUrl), err));
};

const getPostIdFromThumb = (thumb) => {
    if (!thumb) return null;
    const container = thumb.closest('span.thumb, .thumb, article, .post') || thumb;
    const idMatch = String(container.id || '').match(/\d+/);
    return idMatch ? idMatch[0] : null;
};

const resolvePageUrl = (thumb) => {
    if (!thumb) return null;
    const link =
        thumb.querySelector('a[href*="page=post"][href*="id="]') ||
        thumb.closest('a[href*="page=post"][href*="id="]') ||
        thumb.querySelector('a[href*="id="]') ||
        thumb.closest('a[href*="id="]');
    if (link) {
        const href = link.getAttribute ? link.getAttribute('href') : link.href;
        if (href) {
            try {
                const url = new URL(href, location.origin);
                if (url.searchParams.has('id')) return url.href;
            } catch { /* ignore */ }
        }
    }
    const id = getPostIdFromThumb(thumb);
    return id ? `${location.origin}/index.php?page=post&s=view&id=${id}` : null;
};

// Tag Hider++ setzt display:none am Thumb bzw. Favoriten-Wrapper, die
// Site-Blacklist und das WebM-CSS blenden per CSS aus. checkVisibility deckt
// beides ab; offsetParent bleibt der Fallback für ältere Browser.
const isThumbHidden = (thumb) => {
    if (!thumb || !thumb.isConnected) return true;
    if (thumb.closest('[data-r34th-hider-hidden="1"], [hidden]')) return true;
    if (thumb.closest('[style*="display: none"], [style*="display:none"], [style*="visibility: hidden"], [style*="visibility:hidden"]')) {
        return true;
    }
    const media = thumb.matches('img, video') ? [thumb] : Array.from(thumb.querySelectorAll('img, video'));
    for (const node of media) {
        if (node.tagName === 'IMG' && node.matches('img.blacklist-img, img[src*="blacklisted.png"]')) return true;
        for (let el = node; el && el !== thumb.parentElement; el = el.parentElement) {
            if (el.hasAttribute && el.hasAttribute('hidden')) return true;
            if (el.dataset && el.dataset.r34thHiderHidden === '1') return true;
            const style = (el.getAttribute && el.getAttribute('style')) || '';
            if (/display\s*:\s*none/i.test(style) || /visibility\s*:\s*hidden/i.test(style)) return true;
            if (el === thumb) break;
        }
    }
    if (typeof thumb.checkVisibility === 'function') {
        try {
            if (!thumb.checkVisibility({ checkVisibilityCSS: true })) return true;
        } catch { /* older browsers ignore the option */ }
    }
    return thumb.offsetParent === null;
};

const markForThumb = (thumb) => {
    if (thumb && typeof thumb.closest === 'function') {
        const span = thumb.closest('span.thumb');
        if (span) { markThumbs(span); return; }
        if (typeof thumb.matches === 'function' && thumb.matches('span.thumb')) { markThumbs(thumb); return; }
    }
    markThumbs(document);
};

const extensionFor = (src, type) => {
    const clean = String(src || '').split(/[?#]/)[0];
    const match = clean.match(/\.([a-z0-9]{2,5})$/i);
    if (match) return match[1].toLowerCase();
    return type === 'video' ? 'mp4' : 'jpg';
};

const saveBlob = (blob, filename) => {
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.style.display = 'none';
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => { try { URL.revokeObjectURL(url); } catch { /* ignore */ } }, 10000);
};

const setVisibility = (el, isVisible) => {
    el.style.opacity = isVisible ? '1' : '0';
    el.style.pointerEvents = isVisible ? 'auto' : 'none';
};

const initFastImageView = (postList, content) => {
    const fastViewEl = document.createElement('div');
    fastViewEl.className = 'r34-fv-view';
    fastViewEl.setAttribute('role', 'dialog');
    fastViewEl.setAttribute('aria-modal', 'true');
    fastViewEl.setAttribute('aria-label', 'FastView');

    const closeButton = document.createElement('button');
    closeButton.type = 'button';
    closeButton.className = 'r34-fv-close';
    closeButton.setAttribute('aria-label', 'Close viewer');

    const downloadButton = document.createElement('button');
    downloadButton.type = 'button';
    downloadButton.className = 'r34-fv-download';
    downloadButton.textContent = '⬇ Download';
    downloadButton.title = 'Download this file (marks the post as downloaded)';
    downloadButton.setAttribute('aria-label', 'Download');

    const errorText = document.createElement('div');
    errorText.className = 'r34-fv-error';
    errorText.hidden = true;
    errorText.setAttribute('role', 'status');

    let currentMedia = null;
    let currentType = null;
    let currentSrc = '';
    let currentPageUrl = '';
    let currentPostId = null;
    let currentThumb = null;
    let openRequestId = 0;

    let isViewerOpen = false;
    let savedOverflow = null;
    let fastViewStartX = 0;
    let fastViewStartY = 0;
    let isFastViewRightClickHeld = false;
    let errorTimer = null;

    let lastNavigateAt = 0;
    let wheelAccumulator = 0;
    let wheelIdleTimer = null;
    const resetWheelAccumulator = () => {
        wheelAccumulator = 0;
        clearTimeout(wheelIdleTimer);
        wheelIdleTimer = null;
    };
    let hoverTimer = null;
    let lastHoverThumb = null;

    fastViewEl.appendChild(closeButton);
    fastViewEl.appendChild(downloadButton);
    fastViewEl.appendChild(errorText);
    content.appendChild(fastViewEl);
    setVisibility(fastViewEl, false);

    const hideLoadError = () => {
        clearTimeout(errorTimer);
        errorTimer = null;
        errorText.hidden = true;
    };

    const closeViewer = () => {
        openRequestId++;
        resetWheelAccumulator();
        lastNavigateAt = 0;
        hideLoadError();
        fastViewEl.classList.remove('r34-fv-loading');
        setVisibility(fastViewEl, false);
        isViewerOpen = false;
        document.body.style.overflow = savedOverflow ? savedOverflow.body : '';
        document.documentElement.style.overflow = savedOverflow ? savedOverflow.html : '';
        savedOverflow = null;
        if (currentMedia) {
            if (currentMedia.tagName === 'VIDEO') currentMedia.pause();
            currentMedia.classList.remove('r34-fv-media-loading');
        }
        currentThumb = null;
    };

    const showLoadError = () => {
        fastViewEl.classList.remove('r34-fv-loading');
        if (currentMedia) currentMedia.classList.add('r34-fv-media-loading');
        errorText.textContent = 'Media could not be loaded – closing the viewer…';
        errorText.hidden = false;
        clearTimeout(errorTimer);
        errorTimer = setTimeout(() => {
            errorText.hidden = true;
            closeViewer();
        }, 1800);
    };

    // Galerie-Reihenfolge: ausgeblendete Posts bleiben Anker, werden bei der
    // Navigation aber übersprungen.
    const getNavItems = () => {
        const items = [];
        const byKey = new Map();
        document.querySelectorAll(SELECTORS.thumb).forEach((el) => {
            const url = resolvePageUrl(el);
            if (!url) return;
            let postId;
            try { postId = new URL(url, location.origin).searchParams.get('id'); } catch { return; }
            const key = postId || url;
            const item = { el, url, postId, hidden: isThumbHidden(el) };
            const existing = byKey.get(key);
            if (!existing) {
                byKey.set(key, item);
                items.push(item);
                return;
            }
            if (existing.hidden && !item.hidden) {
                const existingIndex = items.indexOf(existing);
                if (existingIndex !== -1) items.splice(existingIndex, 1);
                byKey.set(key, item);
                items.push(item);
            }
        });
        return items;
    };

    const findNavIndex = (items) => {
        if (currentPostId) {
            const byId = items.findIndex((item) => item.postId === currentPostId);
            if (byId !== -1) return byId;
        }
        if (currentPageUrl) {
            const byUrl = items.findIndex((item) => item.url === currentPageUrl);
            if (byUrl !== -1) return byUrl;
        }
        if (currentThumb) {
            const byEl = items.findIndex((item) => item.el === currentThumb || item.el.contains(currentThumb));
            if (byEl !== -1) return byEl;
        }
        return -1;
    };

    const findNextVisibleIndex = (items, startIndex, direction) => {
        for (let i = startIndex + direction; i >= 0 && i < items.length; i += direction) {
            if (!items[i].hidden) return i;
        }
        return -1;
    };

    // Bilder bekommen immer ein frisches <img> (progressives Rendern),
    // Videos werden wiederverwendet (Abspielposition bleibt).
    const ensureMediaElement = (type, src) => {
        if (currentMedia && (currentType !== type || type === 'image')) {
            if (currentMedia.tagName === 'VIDEO') {
                currentMedia.pause();
                currentMedia.removeAttribute('src');
                currentMedia.load();
            } else {
                currentMedia.removeAttribute('src');
            }
            currentMedia.remove();
            currentMedia = null;
            currentType = null;
            currentSrc = '';
        }
        if (!currentMedia) {
            const el = type === 'video' ? document.createElement('video') : document.createElement('img');
            currentMedia = el;
            currentType = type;
            if (type === 'image') {
                el.fetchPriority = 'high';
                el.decoding = 'async';
            } else {
                el.controls = true;
                el.autoplay = true;
                el.loop = true;
                el.volume = 0.15;
            }
            // Rück-Fallback wimg → api-cdn (Primärhost ist wimg), nur einmal.
            el.addEventListener('error', (e) => {
                const media = e.currentTarget;
                if (!isViewerOpen || media !== currentMedia || media.dataset.r34FvRequest !== String(openRequestId)) return;
                if (media.dataset.r34FvWimgFallback !== '1') {
                    const fallbackUrl = String(media.src).replace('wimg.rule34.xxx', 'api-cdn.rule34.xxx');
                    if (fallbackUrl !== media.src) {
                        media.dataset.r34FvWimgFallback = '1';
                        log('wimg failed, switching to api-cdn fallback…');
                        media.src = fallbackUrl;
                        return;
                    }
                }
                showLoadError();
            });
            const showWhenReady = (e) => e.currentTarget.classList.remove('r34-fv-media-loading');
            el.addEventListener('load', showWhenReady);
            el.addEventListener('canplay', showWhenReady);
            fastViewEl.insertBefore(el, closeButton);
        }
                    currentMedia.dataset.r34FvRequest = String(openRequestId);
        // Fallback-Merker pro neuem Medium zurücksetzen (wiederverwendetes <video>).
        delete currentMedia.dataset.r34FvWimgFallback;
        if (currentSrc !== src) {
            if (type === 'video') {
                currentMedia.classList.add('r34-fv-media-loading');
                currentSrc = src;
                currentMedia.src = src;
                currentMedia.load();
                try {
                    const playResult = currentMedia.play();
                    if (playResult && typeof playResult.catch === 'function') playResult.catch(() => {});
                } catch { /* ignore */ }
            } else {
                currentSrc = src;
                currentMedia.src = src;
            }
        } else {
            currentMedia.classList.remove('r34-fv-media-loading');
            if (type === 'video') {
                try {
                    const playResult = currentMedia.play();
                    if (playResult && typeof playResult.catch === 'function') playResult.catch(() => {});
                } catch { /* ignore */ }
            }
        }
    };

    const prefetchNeighbors = (pageUrl) => {
        if (PREFETCH.neighbors <= 0) return;
        const items = getNavItems();
        const index = items.findIndex((item) => item.url === pageUrl);
        if (index === -1) return;
        let cursor = index;
        for (let prefetched = 0; prefetched < PREFETCH.neighbors; prefetched++) {
            cursor = findNextVisibleIndex(items, cursor, 1);
            if (cursor === -1) break;
            prefetchMedia(items[cursor].url);
        }
    };

    const downloadCurrent = async () => {
        if (!currentSrc) return;
        const originalText = downloadButton.textContent;
        downloadButton.disabled = true;
        downloadButton.textContent = '⏳ Saving…';
        try {
            const res = await gmRequest(currentSrc, { responseType: 'blob', timeout: 60000 });
            if (!res || res.status < 200 || res.status >= 300) throw new Error('HTTP ' + (res ? res.status : '?'));
            let blob = res.response;
            if (!(blob instanceof Blob)) blob = new Blob([blob]);
            saveBlob(blob, `r34_${currentPostId || 'media'}.${extensionFor(currentSrc, currentType)}`);
            if (currentPostId) {
                rememberDownload(currentPostId);
                markForThumb(currentThumb);
            }
            downloadButton.textContent = '✓ Saved';
            setTimeout(() => { downloadButton.textContent = originalText; }, 1500);
        } catch (err) {
            log('Download failed:', err);
            downloadButton.textContent = 'Download failed';
            setTimeout(() => { downloadButton.textContent = originalText; }, 1800);
        } finally {
            downloadButton.disabled = false;
        }
    };

    // Öffnen (Instant-Overlay, Latest-Wins)
    const openMedia = async (pageUrl, thumbEl = null) => {
        const requestId = ++openRequestId;
        resetWheelAccumulator();
        currentPageUrl = pageUrl;
        currentThumb = thumbEl || null;
        try {
            currentPostId = new URL(pageUrl, location.origin).searchParams.get('id');
        } catch {
            currentPostId = null;
        }
        if (currentPostId) {
            rememberView(currentPostId);
            markForThumb(currentThumb);
        }

        hideLoadError();
        if (!isViewerOpen) {
            savedOverflow = {
                body: document.body.style.overflow,
                html: document.documentElement.style.overflow,
            };
        }
        setVisibility(fastViewEl, true);
        isViewerOpen = true;
        fastViewEl.classList.add('r34-fv-loading');
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
        if (currentMedia) {
            if (currentMedia.tagName === 'VIDEO') currentMedia.pause();
            currentMedia.classList.add('r34-fv-media-loading');
        }

        try {
            const mediaInfo = await getMediaSource(pageUrl);
            if (requestId !== openRequestId) return;
            if (!mediaInfo) throw new Error('No media source found');
            ensureMediaElement(mediaInfo.type, mediaInfo.src);
            fastViewEl.classList.remove('r34-fv-loading');
            prefetchNeighbors(pageUrl);
        } catch (err) {
            if (requestId !== openRequestId) return;
            log('Error in openMedia:', err);
            showLoadError();
        }
    };

    const navigate = (direction) => {
        if (!isViewerOpen) return;
        const items = getNavItems();
        if (!items.length) return;
        const index = findNavIndex(items);
        if (index === -1) return;
        const targetIndex = findNextVisibleIndex(items, index, direction);
        if (targetIndex === -1) return;
        openMedia(items[targetIndex].url, items[targetIndex].el);
    };

    const requestNavigation = (direction) => {
        const now = Date.now();
        if (now - lastNavigateAt < NAVIGATE_THROTTLE_MS) return;
        lastNavigateAt = now;
        navigate(direction);
    };

    // Hover-Prefetch (standardmäßig aus, wie im Original)
    const onThumbMouseOver = (e) => {
        if (!PREFETCH.hover) return;
        const thumb = e.target.closest(SELECTORS.thumb);
        if (!thumb || !postList.contains(thumb)) return;
        if (thumb === lastHoverThumb) return;
        clearTimeout(hoverTimer);
        lastHoverThumb = thumb;
        hoverTimer = setTimeout(() => {
            const pageUrl = resolvePageUrl(thumb);
            if (pageUrl) prefetchMedia(pageUrl);
        }, PREFETCH.hoverDelay);
    };
    const onThumbMouseOut = (e) => {
        const thumb = e.target.closest(SELECTORS.thumb);
        if (!thumb || thumb !== lastHoverThumb) return;
        if (e.relatedTarget && thumb.contains(e.relatedTarget)) return;
        clearTimeout(hoverTimer);
        hoverTimer = null;
        lastHoverThumb = null;
    };
    postList.addEventListener('mouseover', onThumbMouseOver);
    postList.addEventListener('mouseout', onThumbMouseOut);

    // Rechtsklick: mousedown startet den API-Call, mouseup (ohne Ziehen) öffnet.
    const onPostListMouseDown = (e) => {
        if (e.button === 2) {
            const thumb = e.target.closest(SELECTORS.thumb);
            if (thumb && postList.contains(thumb)) {
                isFastViewRightClickHeld = true;
                fastViewStartX = e.clientX;
                fastViewStartY = e.clientY;
                if (PREFETCH.rightMouseDown) {
                    const pageUrl = resolvePageUrl(thumb);
                    if (pageUrl) prefetchMedia(pageUrl);
                }
            }
        }
    };
    const onPostListMouseUp = (e) => {
        if (e.button === 2 && isFastViewRightClickHeld) {
            isFastViewRightClickHeld = false;
            const thumb = e.target.closest(SELECTORS.thumb);
            if (!thumb) return;
            const diffX = Math.abs(e.clientX - fastViewStartX);
            const diffY = Math.abs(e.clientY - fastViewStartY);
            if (diffX < DRAG_TOLERANCE && diffY < DRAG_TOLERANCE) {
                e.stopPropagation();
                const pageUrl = resolvePageUrl(thumb);
                if (pageUrl) openMedia(pageUrl, thumb);
            }
        }
    };
    const onPostListContextMenu = (e) => {
        const thumb = e.target.closest(SELECTORS.thumb);
        if (!thumb) return;
        const diffX = Math.abs(e.clientX - fastViewStartX);
        const diffY = Math.abs(e.clientY - fastViewStartY);
        if (diffX < DRAG_TOLERANCE && diffY < DRAG_TOLERANCE) e.preventDefault();
    };
    postList.addEventListener('mousedown', onPostListMouseDown);
    postList.addEventListener('mouseup', onPostListMouseUp);
    postList.addEventListener('contextmenu', onPostListContextMenu);

    closeButton.addEventListener('click', closeViewer);
    downloadButton.addEventListener('click', () => { downloadCurrent(); });

    const onDocumentKeyDown = (e) => {
        if (e.key === 'Escape') {
            if (isViewerOpen) closeViewer();
            return;
        }
        if (!isViewerOpen) return;
        if (e.altKey || e.ctrlKey || e.metaKey) return;
        const target = e.target;
        if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable)) return;
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
            e.preventDefault();
            e.stopPropagation();
            requestNavigation(1);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
            e.preventDefault();
            e.stopPropagation();
            requestNavigation(-1);
        }
    };
    document.addEventListener('keydown', onDocumentKeyDown);

    const onWindowMouseMove = (e) => {
        if (isViewerOpen && isFastViewRightClickHeld) e.stopImmediatePropagation();
    };
    window.addEventListener('mousemove', onWindowMouseMove, { capture: true, passive: false });

    const onOverlayMouseDown = (e) => {
        if (e.button === 2) {
            isFastViewRightClickHeld = true;
            fastViewStartX = e.clientX;
            fastViewStartY = e.clientY;
            e.stopPropagation();
        }
    };
    const onOverlayMouseUp = (e) => {
        if (e.button === 2 && isFastViewRightClickHeld) {
            isFastViewRightClickHeld = false;
            const diffX = Math.abs(e.clientX - fastViewStartX);
            const diffY = Math.abs(e.clientY - fastViewStartY);
            if (diffX < DRAG_TOLERANCE && diffY < DRAG_TOLERANCE) setTimeout(closeViewer, 0);
        }
    };
    const onOverlayContextMenu = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    // Mausrad: runter = nächster Post, hoch = vorheriger.
    const onOverlayWheel = (e) => {
        e.preventDefault();
        e.stopPropagation();
        if (!isViewerOpen) return;
        const factor = e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? 100 : 1;
        const raw = (Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX) * factor;
        if (!raw) return;
        if (wheelAccumulator && Math.sign(wheelAccumulator) !== Math.sign(raw)) wheelAccumulator = 0;
        wheelAccumulator += raw;
        clearTimeout(wheelIdleTimer);
        wheelIdleTimer = setTimeout(resetWheelAccumulator, 220);
        if (Math.abs(wheelAccumulator) < 40) return;
        const direction = wheelAccumulator > 0 ? 1 : -1;
        wheelAccumulator = 0;
        requestNavigation(direction);
    };

    const onOverlayClick = (e) => {
        if (e.target === fastViewEl ||
            (currentMedia && currentMedia.tagName === 'IMG' && currentMedia.contains(e.target))) {
            const requestAtClick = openRequestId;
            setTimeout(() => {
                if (isViewerOpen && openRequestId === requestAtClick) closeViewer();
            }, 100);
        }
    };

    fastViewEl.addEventListener('mousedown', onOverlayMouseDown);
    fastViewEl.addEventListener('mouseup', onOverlayMouseUp);
    fastViewEl.addEventListener('contextmenu', onOverlayContextMenu);
    fastViewEl.addEventListener('wheel', onOverlayWheel, { passive: false });
    fastViewEl.addEventListener('click', onOverlayClick, { passive: true });
};

export const setupFastView = () => {
    GM_addStyle(FASTVIEW_CSS);
    try {
        ['https://api.rule34.xxx', 'https://api-cdn.rule34.xxx', 'https://wimg.rule34.xxx', 'https://ws-cdn-video.rule34.xxx']
            .forEach((host) => {
                const link = document.createElement('link');
                link.rel = 'preconnect';
                link.href = host;
                document.head.appendChild(link);
            });
    } catch { /* preconnect is optional */ }
    initFastImageView(document.body, document.body);
};
