// ==UserScript==
// @name         Bunkr FastView + Gallery Carousel
// @version      2.0.0
// @description  Combined: FastView + Gallery Carousel mit Smart Click, CDN URL Fix, Signed URL Support, Enhanced Navigation, Download & Preload
// @author       Ich / Claude / Gemini
// @include      https://bunkr.*/*
// @icon         https://i.imgur.com/wY9dGSH.png
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_download
// @connect      *
// ==/UserScript==


// ============================================
// Version: 2.0.0
//
// PERF: Direct URL Extraction via #img-enlarge
//       Das /f/<slug>-HTML enthält <a id="img-enlarge"> mit der fertig signierten
//       CDN-URL (token + ex) direkt im href. Kein Sign-API-Call mehr nötig!
//       extractHiResUrl() liest diesen Link als Methode 1 aus dem geparsten DOM.
//       Wichtig: <base href=pageUrl> wird gesetzt damit href absolut aufgelöst wird.
//       Methode 2 (jsCDN + Sign-API) bleibt als Fallback erhalten.
//       Methode 3 (figure img.z-20 etc.) als Legacy-Fallback.
// PERF: Token-Cache: aus #img-enlarge extrahierte URLs werden auch in signTokenCache
//       gespiegelt — FastView profitiert bei bereits geladenen Carousel-Bildern.
// ============================================
// Version: 1.0.9
//
// FIX: Sign-API gibt manchmal HTTP 408 (Timeout) zurueck — bisher fuehrte
//      das sofort zu Fehler und kein Bild wurde angezeigt.
//      gmFetchSignTokenWithRetry() versucht bis zu 3x mit 800/1600ms Delay.
// ============================================

(function () {
    'use strict';

    // ============ CDN URL FIX (GLOBAL) ============
    function fixCDNUrl(url) {
        if (!url) return url;

        console.log('[Bunkr] Original URL:', url);

        // Fix für vi1.scdn.st → ivi1.scdn.st (nur wenn NICHT bereits ivi1)
        if (url.includes('vi1.scdn.st') && !url.includes('ivi1.scdn.st')) {
            url = url.replace('vi1.scdn.st', 'ivi1.scdn.st');
            console.log('[Bunkr] ✅ CDN Fixed (vi1 → ivi1):', url);
        }

        // Fix für no1.scdn.st → ino1.scdn.st (nur wenn NICHT bereits ino1)
        if (url.includes('no1.scdn.st') && !url.includes('ino1.scdn.st')) {
            url = url.replace('no1.scdn.st', 'ino1.scdn.st');
            console.log('[Bunkr] ✅ CDN Fixed (no1 → ino1):', url);
        }

        return url;
    }

    // ============ SIGNED URL HELPER ============
    function gmFetchSignToken(signApiUrl) {
        return new Promise((resolve, reject) => {
            GM_xmlhttpRequest({
                method: 'GET',
                url: signApiUrl,
                anonymous: true,
                responseType: 'json',
                onload: (resp) => {
                    if (resp.status < 200 || resp.status >= 300) {
                        reject(new Error('sign HTTP ' + resp.status));
                        return;
                    }
                    try {
                        const data = typeof resp.response === 'object'
                            ? resp.response
                            : JSON.parse(resp.responseText);
                        if (!data.token || !data.ex) {
                            reject(new Error('sign response fehlt token/ex'));
                            return;
                        }
                        resolve(data);
                    } catch (e) {
                        reject(new Error('sign JSON parse Fehler: ' + e.message));
                    }
                },
                onerror: (err) => {
                    const status = err.status || 0;
                    reject(new Error('GM_xhr ' + status));
                },
                ontimeout: () => reject(new Error('GM_xhr Timeout')),
                timeout: 8000
            });
        });
    }

    async function gmFetchSignTokenWithRetry(signApiUrl, maxRetries = 3) {
        let lastErr;
        for (let attempt = 1; attempt <= maxRetries; attempt++) {
            try {
                const result = await gmFetchSignToken(signApiUrl);
                if (attempt > 1) console.log(`[SignedURL] ✅ Retry ${attempt} erfolgreich`);
                return result;
            } catch (err) {
                lastErr = err;
                const msg = err.message || '';
                const isRetryable = msg.includes('Timeout') || msg.includes('408') || msg.includes('0');
                if (!isRetryable || attempt === maxRetries) break;
                const delay = attempt * 800;
                console.warn(`[SignedURL] ⚠️ Versuch ${attempt} fehlgeschlagen (${msg}), Retry in ${delay}ms...`);
                await new Promise(r => setTimeout(r, delay));
            }
        }
        throw lastErr;
    }

    async function extractSignedUrlFromHtml(html) {
        const jsCDNMatch   = html.match(/var\s+jsCDN\s*=\s*["']([^"']+)["']/);
        const signUrlMatch = html.match(/var\s+signUrl\s*=\s*["']([^"']+)["']/);

        if (!jsCDNMatch || !signUrlMatch) {
            console.log('[SignedURL] jsCDN/signUrl nicht gefunden — kein Signed-URL-Flow');
            return null;
        }

        const jsCDN   = jsCDNMatch[1].split('\\/').join('/');
        const signUrl = signUrlMatch[1].split('\\/').join('/');

        const uuid = extractUuidFromUrl(jsCDN);
        if (uuid) {
            const entry = signTokenCache.get(uuid);
            if (entry && !entry.pending && Date.now() < entry.exMs - 60_000) {
                if (entry.signedUrl) {
                    console.log('[SignedURL] ⚡ Cache-Treffer (signedUrl):', uuid.slice(0,8));
                    return entry.signedUrl;
                }
                if (entry.token && entry.ex) {
                    console.log('[SignedURL] ⚡ Cache-Treffer (preloaded token):', uuid.slice(0,8));
                    const orig = new URL(jsCDN);
                    orig.searchParams.set('token', entry.token);
                    orig.searchParams.set('ex', entry.ex);
                    const signedUrl = orig.toString();
                    signTokenCache.set(uuid, { signedUrl, exMs: entry.exMs });
                    return signedUrl;
                }
            }
        }

        try {
            const orig = new URL(jsCDN);
            const path = decodeURIComponent(orig.pathname);
            const apiUrl = signUrl + '?path=' + encodeURIComponent(path);

            console.log('[SignedURL] Rufe Sign-API auf:', apiUrl);
            const { token, ex } = await gmFetchSignTokenWithRetry(apiUrl);

            orig.searchParams.set('token', token);
            orig.searchParams.set('ex', ex);

            const signedUrl = orig.toString();
            if (uuid) signTokenCache.set(uuid, { signedUrl, exMs: ex * 1000 });
            console.log('[SignedURL] ✅ Signed URL erhalten:', signedUrl);
            return signedUrl;
        } catch (err) {
            console.warn('[SignedURL] ❌ Sign-Fehler:', err.message);
            return null;
        }
    }

    // ============ SIGNED URL TOKEN CACHE ============
    const signTokenCache = new Map();

    function getCachedSignedUrl(uuid) {
        const entry = signTokenCache.get(uuid);
        if (!entry) return null;
        if (Date.now() < entry.exMs - 60_000) {
            console.log('[SignedURL] ⚡ Token-Cache-Treffer für UUID:', uuid);
            return entry.signedUrl;
        }
        signTokenCache.delete(uuid);
        return null;
    }

    function extractUuidFromUrl(url) {
        if (!url) return null;
        const match = url.match(/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.[a-z]+$/i);
        return match ? match[1] : null;
    }

    // ============ CAROUSEL STYLES ============
    GM_addStyle(`
        #carousel-wrapper { position: fixed; top: 0; left: 0; width: 100vw; height: 100vh; background: linear-gradient(135deg, #0a0a0a 0%, #16213e 100%); display: flex; flex-direction: column; justify-content: center; align-items: center; z-index: 9999; opacity: 0; pointer-events: none; transition: opacity 0.3s ease; overflow: hidden; }
        #carousel-wrapper.active { opacity: 1; pointer-events: auto; }
        .carousel-container { position: relative; width: 100vw; max-width: none; height: 105vh; display: flex; align-items: center; justify-content: center; }
        .carousel-image-wrapper { position: relative; width: 100%; height: 100%; display: flex; justify-content: center; align-items: center; border-radius: 8px; overflow: hidden; background: rgba(0, 0, 0, 0.5); }
        .carousel-image { max-width: 95%; max-height: 95%; object-fit: contain; border-radius: 0px; box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8); animation: fadeInImage 0.4s cubic-bezier(0.4, 0, 0.2, 1); cursor: auto; }
        @keyframes fadeInImage { from { opacity: 0; transform: scale(0.98) translateY(10px); } to { opacity: 1; transform: scale(1) translateY(0); } }
        .carousel-nav-button { position: absolute; top: 50%; transform: translateY(-50%); background: linear-gradient(135deg, rgba(167, 139, 250, 0.9), rgba(139, 92, 246, 0.9)); border: 1px solid rgba(167, 139, 250, 0.5); color: white; width: 55px; height: 55px; border-radius: 50%; cursor: pointer; font-size: 26px; display: flex; align-items: center; justify-content: center; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); z-index: 10; box-shadow: 0 8px 25px rgba(167, 139, 250, 0.3); }
        .carousel-nav-button:hover { background: linear-gradient(135deg, rgba(167, 139, 250, 1), rgba(139, 92, 246, 1)); transform: translateY(-50%) scale(1.15); box-shadow: 0 12px 35px rgba(167, 139, 250, 0.5); }
        .carousel-nav-button:active { transform: translateY(-50%) scale(0.92); }
        .carousel-nav-button.prev { left: 25px; }
        .carousel-nav-button.next { right: 25px; }
        .carousel-controls { position: absolute; bottom: 35px; left: 15%; transform: translateX(-50%); display: flex; flex-direction: column; align-items: center; gap: 10px; background: linear-gradient(135deg, rgba(20, 25, 50, 0.95), rgba(30, 40, 70, 0.95)); padding: 10px 15px; border-radius: 0px; backdrop-filter: blur(15px); border: 1px solid rgba(167, 139, 250, 0.4); box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4); }
        .carousel-info { text-align: center; color: #a78bfa; font-family: 'Courier New', monospace; max-width: 400px; }
        .carousel-filename { color: #e0e7ff; font-weight: 600; font-size: 15px; margin-bottom: 6px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; width: 100%; }
        .carousel-filesize { font-size: 13px; opacity: 0.85; color: #c4b5fd; }
        .carousel-counter { font-size: 17px; font-weight: bold; color: #a78bfa; margin-top: 6px; letter-spacing: 1px; }
        .carousel-actions { display: flex; gap: 12px; align-items: center; flex-wrap: wrap; justify-content: center; }
        .carousel-jump { display: flex; gap: 8px; align-items: center; background: rgba(100, 50, 200, 0.2); padding: 6px 10px; border-radius: 6px; border: 1px solid rgba(167, 139, 250, 0.3); }
        .carousel-jump input { width: 50px; padding: 6px 8px; background: rgba(167, 139, 250, 0.15); border: 1px solid rgba(167, 139, 250, 0.4); color: white; border-radius: 4px; text-align: center; font-weight: bold; font-size: 13px; transition: all 0.2s; }
        .carousel-jump input:focus { outline: none; background: rgba(167, 139, 250, 0.35); border-color: rgba(167, 139, 250, 0.8); box-shadow: 0 0 10px rgba(167, 139, 250, 0.3); }
        .carousel-jump button, .carousel-download-btn { padding: 6px 12px; background: linear-gradient(135deg, rgba(167, 139, 250, 0.8), rgba(139, 92, 246, 0.8)); border: none; color: white; border-radius: 4px; cursor: pointer; font-weight: bold; font-size: 12px; transition: all 0.2s; white-space: nowrap; }
        .carousel-jump button:hover, .carousel-download-btn:hover { background: linear-gradient(135deg, rgba(167, 139, 250, 1), rgba(139, 92, 246, 1)); transform: translateY(-2px); box-shadow: 0 4px 12px rgba(167, 139, 250, 0.3); }
        .carousel-download-btn { background: linear-gradient(135deg, rgba(34, 197, 94, 0.8), rgba(16, 185, 129, 0.8)); padding: 8px 14px; }
        .carousel-download-btn:hover { background: linear-gradient(135deg, rgba(34, 197, 94, 1), rgba(16, 185, 129, 1)); }
        .carousel-close-btn { position: absolute; top: 30px; right: 30px; background: linear-gradient(135deg, rgba(239, 68, 68, 0.9), rgba(220, 38, 38, 0.9)); border: 1px solid rgba(239, 68, 68, 0.5); color: white; width: 50px; height: 50px; border-radius: 50%; cursor: pointer; font-size: 26px; display: flex; align-items: center; justify-content: center; transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); z-index: 11; box-shadow: 0 8px 25px rgba(239, 68, 68, 0.3); }
        .carousel-close-btn:hover { background: linear-gradient(135deg, rgba(239, 68, 68, 1), rgba(220, 38, 38, 1)); transform: scale(1.12); box-shadow: 0 12px 35px rgba(239, 68, 68, 0.5); }
        .carousel-loading { position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 60px; height: 60px; border: 4px solid rgba(167, 139, 250, 0.2); border-top-color: rgba(167, 139, 250, 1); border-radius: 50%; animation: spin 1s linear infinite; }
        @keyframes spin { to { transform: translate(-50%, -50%) rotate(360deg); } }
        .carousel-progress-bar { position: absolute; bottom: 0; left: 0; height: 3px; background: linear-gradient(90deg, #a78bfa, #8b5cf6); border-radius: 0 0 8px 0; transition: width 0.3s ease; }
        .carousel-preload-setting { display: flex; gap: 6px; align-items: center; background: rgba(100, 50, 200, 0.15); padding: 5px 10px; border-radius: 6px; border: 1px solid rgba(167, 139, 250, 0.25); font-family: 'Courier New', monospace; font-size: 12px; color: #c4b5fd; }
        .carousel-preload-setting input[type=number] { width: 42px; padding: 4px 6px; background: rgba(167, 139, 250, 0.15); border: 1px solid rgba(167, 139, 250, 0.4); color: white; border-radius: 4px; text-align: center; font-weight: bold; font-size: 12px; }
        @media (max-width: 768px) { .carousel-nav-button { width: 45px; height: 45px; font-size: 20px; } .carousel-nav-button.prev { left: 15px; } .carousel-nav-button.next { right: 15px; } .carousel-controls { padding: 18px 22px; bottom: 15px; gap: 12px; } .carousel-filename { font-size: 13px; max-width: 250px; } .carousel-actions { flex-direction: column; width: 100%; } .carousel-jump, .carousel-download-btn { width: 100%; justify-content: center; } }
    `);

    // ============ CAROUSEL STATE ============
    let carouselState = {
        isOpen: false,
        currentIndex: 0,
        items: [],
        isLoading: false,
        preloadCount: parseInt(localStorage.getItem('bunkr_preload_count') ?? '3', 10),
        preloadCache: new Map(),
        loadAbortController: null
    };

    function formatBytes(bytes) {
        if (!bytes || bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
    }

    function parseFileSize(sizeStr) {
        if (!sizeStr) return 0;
        const units = { B: 1, KB: 1024, MB: 1024 * 1024, GB: 1024 * 1024 * 1024 };
        const match = sizeStr.trim().match(/^([\d.]+)\s*([A-Z]+)$/i);
        if (!match) return 0;
        return parseFloat(match[1]) * (units[match[2].toUpperCase()] || 1);
    }

    // ============ PRELOAD SYSTEM ============
    async function extractHiResUrl(html, doc, pageUrl) {
        // METHODE 1: Direkt aus dem Enlarge-Button (Deine optimierte Methode — Extrem schnell)
        const enlargeLink = doc.querySelector('#img-enlarge');
        if (enlargeLink?.href) {
            const finalUrl = fixCDNUrl(enlargeLink.href);
            console.log('[Bunkr] ✅ Original-URL direkt aus #img-enlarge extrahiert:', finalUrl);

            // In Cache spiegeln, damit FastView und Carousel synchronisiert sind
            const uuid = extractUuidFromUrl(finalUrl);
            if (uuid) {
                const exMatch = finalUrl.match(/[?&]ex=(\d+)/);
                const exMs = exMatch ? parseInt(exMatch[1], 10) * 1000 : Date.now() + 3600000;
                signTokenCache.set(uuid, { signedUrl: finalUrl, exMs });
            }
            return finalUrl;
        }

        // METHODE 2: Fallback über Bunkrs API-Variablen (falls ID sich ändert)
        const signedUrl = await extractSignedUrlFromHtml(html);
        if (signedUrl) return signedUrl;

        // METHODE 3: Klassische DOM-Fallbacks (Legacy Support)
        let src = null;
        const figImg = doc.querySelector('figure img.z-20');
        if (figImg?.src) src = figImg.src;

        if (!src) {
            const dlLink = doc.querySelector('a.btn-seco-outline[href*=".jpg"], a.btn-seco-outline[href*=".png"], a.btn[href*=".jpg"], a.btn[href*=".png"]');
            if (dlLink?.href) src = dlLink.href;
        }

        if (!src) {
            const origImg = doc.querySelector('img[title*="original"]');
            if (origImg?.src) src = origImg.src;
        }

        return src ? fixCDNUrl(src) : null;
    }

    function preloadSingleImage(index) {
        if (index < 0 || index >= carouselState.items.length) return;
        if (carouselState.preloadCache.has(index)) return;

        const item = carouselState.items[index];
        carouselState.preloadCache.set(index, { url: null, pending: true });

        fetch(item.pageUrl)
            .then(r => r.text())
            .then(async html => {
                const parser = new DOMParser();
                const doc = parser.parseFromString(html, 'text/html');
                const base = doc.createElement('base');
                base.href = item.pageUrl;
                doc.head.prepend(base);

                const hiResSrc = await extractHiResUrl(html, doc, item.pageUrl);
                if (!hiResSrc) {
                    carouselState.preloadCache.set(index, { url: null, pending: false });
                    return;
                }

                const imgPreloader = new Image();
                imgPreloader.onload = () => {
                    carouselState.preloadCache.set(index, { url: hiResSrc, pending: false });
                    carouselState.items[index].downloadUrl = hiResSrc;
                    console.log(`[Preload] ✅ Bild im Browser-Cache registriert: ${index}`);
                };
                imgPreloader.onerror = () => {
                    carouselState.preloadCache.set(index, { url: null, pending: false });
                };
                imgPreloader.src = hiResSrc;
            })
            .catch(() => {
                carouselState.preloadCache.set(index, { url: null, pending: false });
            });
    }

    const SIGN_API_BASE = 'https://glb-apisign.cdn.cr/sign';

    function preloadSignTokensAround(centerIndex) {
        const count = carouselState.preloadCount;
        if (count <= 0) return;

        const indices = [];
        for (let i = 1; i <= count; i++) {
            if (centerIndex + i < carouselState.items.length) indices.push(centerIndex + i);
        }
        if (centerIndex - 1 >= 0) indices.push(centerIndex - 1);

        for (const idx of indices) {
            const item = carouselState.items[idx];
            if (!item || !item.thumbUrl) continue;

            const uuid = extractUuidFromUrl(item.thumbUrl);
            if (!uuid || getCachedSignedUrl(uuid)) continue;

            const extMatch = item.thumbUrl.match(/\.([a-z]+)(\?|$)/i);
            const ext = extMatch ? extMatch[1] : 'jpg';
            const rawPath = '/storage/media/' + uuid + '.' + ext;
            const apiUrl = SIGN_API_BASE + '?path=' + encodeURIComponent(rawPath);

            signTokenCache.set(uuid, { signedUrl: null, exMs: Date.now() + 5000, pending: true });

            gmFetchSignTokenWithRetry(apiUrl).then(({ token, ex }) => {
                signTokenCache.set(uuid, {
                    signedUrl: null,
                    rawPath, token, ex,
                    exMs: ex * 1000,
                    pending: false
                });
            }).catch(() => {
                signTokenCache.delete(uuid);
            });
        }
    }

    function preloadImagesAround(centerIndex) {
        const count = carouselState.preloadCount;
        if (count <= 0) return;

        preloadSignTokensAround(centerIndex);

        for (let i = 1; i <= count; i++) {
            const idx = centerIndex + i;
            if (idx < carouselState.items.length) preloadSingleImage(idx);
        }
        const prevIdx = centerIndex - 1;
        if (prevIdx >= 0) preloadSingleImage(prevIdx);
    }

    function cleanPreloadCache(currentIndex) {
        const keepRadius = carouselState.preloadCount + 2;
        for (const [idx] of carouselState.preloadCache.entries()) {
            if (Math.abs(idx - currentIndex) > keepRadius) {
                carouselState.preloadCache.delete(idx);
            }
        }
    }

    function downloadImage(imageUrl = null) {
        let downloadUrl = imageUrl;

        if (!downloadUrl) {
            const item = carouselState.items[carouselState.currentIndex];
            if (!item || !item.downloadUrl) return;
            downloadUrl = item.downloadUrl;
        }

        downloadUrl = fixCDNUrl(downloadUrl);
        const fileName = carouselState.items[carouselState.currentIndex]?.name || `bunkr-image-${carouselState.currentIndex + 1}.jpg`;

        GM_download({
            url: downloadUrl,
            name: fileName,
            saveAs: false,
        });
    }

    function loadImageAtIndex(index) {
        if (index < 0 || index >= carouselState.items.length) return;

        if (carouselState.loadAbortController) {
            carouselState.loadAbortController.abort();
        }
        const abortController = new AbortController();
        carouselState.loadAbortController = abortController;

        carouselState.currentIndex = index;
        carouselState.isLoading = true;

        const wrapper = document.getElementById('carousel-wrapper');
        const imageWrapper = wrapper.querySelector('.carousel-image-wrapper');
        const progressBar = wrapper.querySelector('.carousel-progress-bar');
        const item = carouselState.items[index];

        imageWrapper.innerHTML = '<div class="carousel-loading"></div>';
        updateCarouselUI();

        const progress = ((index + 1) / carouselState.items.length) * 100;
        progressBar.style.width = progress + '%';

        const cached = carouselState.preloadCache.get(index);
        if (cached && cached.url && !cached.pending) {
            const img = document.createElement('img');
            img.className = 'carousel-image';
            img.alt = item.name;
            img.src = cached.url;

            img.onload = () => {
                if (carouselState.currentIndex !== index) return;
                imageWrapper.innerHTML = '';
                imageWrapper.appendChild(img);
                carouselState.isLoading = false;
                cleanPreloadCache(index);
                preloadImagesAround(index);
            };
            return;
        }

        fetch(item.pageUrl, { signal: abortController.signal })
            .then(r => r.text())
            .then(async html => {
                if (carouselState.currentIndex !== index) return;

                const parser = new DOMParser();
                const doc = parser.parseFromString(html, 'text/html');

                let hiResSrc = await extractHiResUrl(html, doc, item.pageUrl);

                if (!hiResSrc) {
                    hiResSrc = item.thumbUrl;
                    if (!hiResSrc) throw new Error('No image source available');
                }

                const img = document.createElement('img');
                img.className = 'carousel-image';
                img.src = hiResSrc;
                img.alt = item.name;

                img.onload = () => {
                    if (carouselState.currentIndex !== index) return;
                    imageWrapper.innerHTML = '';
                    imageWrapper.appendChild(img);
                    carouselState.items[index].downloadUrl = hiResSrc;
                    carouselState.isLoading = false;
                    cleanPreloadCache(index);
                    preloadImagesAround(index);
                };

                img.onerror = () => {
                    const img2 = document.createElement('img');
                    img2.className = 'carousel-image';
                    img2.src = item.thumbUrl;
                    img2.onload = () => {
                        imageWrapper.innerHTML = '';
                        imageWrapper.appendChild(img2);
                        carouselState.items[index].downloadUrl = item.thumbUrl;
                        carouselState.isLoading = false;
                    };
                };
            })
            .catch(err => {
                if (err.name === 'AbortError') return;
                imageWrapper.innerHTML = '<div style="color: #ef4444; text-align: center;">Fehler beim Laden</div>';
                carouselState.isLoading = false;
            });
    }

    function updateCarouselUI() {
        const item = carouselState.items[carouselState.currentIndex];
        const wrapper = document.getElementById('carousel-wrapper');

        wrapper.querySelector('.carousel-filename').textContent = item.name;
        wrapper.querySelector('.carousel-filesize').textContent = 'Größe: ' + formatBytes(item.size);
        wrapper.querySelector('.carousel-counter').textContent = `Bild ${carouselState.currentIndex + 1} / ${carouselState.items.length}`;
        document.getElementById('carousel-jump-input').max = carouselState.items.length;
    }

    function nextImage() { loadImageAtIndex((carouselState.currentIndex + 1) % carouselState.items.length); }
    function previousImage() { loadImageAtIndex((carouselState.currentIndex - 1 + carouselState.items.length) % carouselState.items.length); }

    function jumpToImage() {
        const input = document.getElementById('carousel-jump-input');
        const num = parseInt(input.value);
        if (num > 0 && num <= carouselState.items.length) loadImageAtIndex(num - 1);
    }

    function closeCarousel() {
        carouselState.isOpen = false;
        document.getElementById('carousel-wrapper').classList.remove('active');
        carouselState.preloadCache.clear();
    }

    function throttle(func, limit) {
        let inThrottle;
        return function() {
            if (!inThrottle) {
                func.apply(this, arguments);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // ============ SMART CLICK NAVIGATION ============
    function setupSmartClickNavigation() {
        document.addEventListener('click', (e) => {
            if (!carouselState.isOpen) return;

            const imageWrapper = document.querySelector('.carousel-image-wrapper');
            const clickedImage = e.target.closest('.carousel-image');
            const clickedControls = e.target.closest('.carousel-controls');
            if (clickedControls || e.target.closest('button')) return;

            if (clickedImage) {
                downloadImage();
                setTimeout(() => nextImage(), 300);
            } else if (imageWrapper && e.target.closest('.carousel-image-wrapper')) {
                nextImage();
            }
        }, true);
    }

    // ============ VOLLSTÄNDIGE NAVIGATION ============
    function setupCompleteNavigation() {
        document.addEventListener('keydown', (e) => {
            if (document.activeElement && ['input', 'textarea'].includes(document.activeElement.tagName.toLowerCase())) return;
            if (!carouselState.isOpen) return;

            const key = e.key.toLowerCase();
            if (e.key === 'ArrowLeft' || key === 'a') { e.preventDefault(); previousImage(); }
            if (e.key === 'ArrowRight' || key === 'd') { e.preventDefault(); nextImage(); }
            if (e.key === 'Escape') { e.preventDefault(); closeCarousel(); }
            if ((e.ctrlKey || e.metaKey) && e.key === 's') { e.preventDefault(); downloadImage(); }
        }, true);

        document.addEventListener('wheel', throttle((e) => {
            if (!carouselState.isOpen || carouselState.isLoading) return;
            if (e.deltaY < 0) nextImage(); else if (e.deltaY > 0) previousImage();
        }, 300), { passive: true });

        document.addEventListener('contextmenu', (e) => {
            if (!carouselState.isOpen) return;
            const wrapper = document.getElementById('carousel-wrapper');
            if (wrapper?.classList.contains('active')) {
                e.preventDefault();
                setTimeout(() => closeCarousel(), 150);
            }
        }, true);
    }

    function createCarouselDOM() {
        let wrapper = document.getElementById('carousel-wrapper');
        if (wrapper) return wrapper;

        wrapper = document.createElement('div');
        wrapper.id = 'carousel-wrapper';
        wrapper.innerHTML = `
            <div class="carousel-container">
                <button class="carousel-nav-button prev">‹</button>
                <button class="carousel-nav-button next">›</button>
                <div class="carousel-image-wrapper"><div class="carousel-loading"></div></div>
                <div class="carousel-controls">
                    <div class="carousel-info">
                        <div class="carousel-filename">-</div>
                        <div class="carousel-filesize">-</div>
                        <div class="carousel-counter">- / -</div>
                    </div>
                    <div class="carousel-actions">
                        <div class="carousel-jump">
                            <input type="number" id="carousel-jump-input" placeholder="Nr." min="1">
                            <button id="carousel-jump-btn">Go</button>
                        </div>
                        <div class="carousel-preload-setting">
                            <label for="preload-count-input">⚡ Preload:</label>
                            <input type="number" id="preload-count-input" min="0" max="10" value="${carouselState.preloadCount}">
                        </div>
                        <button class="carousel-download-btn" id="carousel-dl-btn">⬇ Download</button>
                    </div>
                </div>
                <div class="carousel-progress-bar"></div>
                <button class="carousel-close-btn">✕</button>
            </div>
        `;

        document.body.appendChild(wrapper);

        wrapper.querySelector('.prev').addEventListener('click', () => previousImage());
        wrapper.querySelector('.next').addEventListener('click', () => nextImage());
        wrapper.querySelector('.carousel-close-btn').addEventListener('click', () => closeCarousel());
        document.getElementById('carousel-jump-btn').addEventListener('click', () => jumpToImage());
        document.getElementById('carousel-jump-input').addEventListener('keypress', (e) => { if (e.key === 'Enter') jumpToImage(); });
        document.getElementById('carousel-dl-btn').addEventListener('click', () => downloadImage());

        document.getElementById('preload-count-input').addEventListener('change', (e) => {
            const val = Math.min(10, Math.max(0, parseInt(e.target.value) || 0));
            e.target.value = val;
            carouselState.preloadCount = val;
            localStorage.setItem('bunkr_preload_count', val);
            if (carouselState.isOpen) preloadImagesAround(carouselState.currentIndex);
        });

        setupCompleteNavigation();
        setupSmartClickNavigation();
        return wrapper;
    }

    // ============ FASTVIEW MODULE ============
    (function initFastView() {
        if (!/bunkr\.[a-z.]+\/a\//.test(location.href)) return;

        let currentZoomed = null;
        let zoomOverlay = null;
        let isFetching = false;
        let startX = 0, startY = 0;

        const setVisibility = (el, isVisible) => {
            el.style.opacity = isVisible ? '1' : '0';
            el.style.pointerEvents = isVisible ? 'auto' : 'none';
        };

        const createZoomOverlay = () => {
            zoomOverlay = Object.assign(document.createElement('div'), {
                id: 'fastview-overlay',
                style: 'position:fixed;top:0;left:0;width:100vw;height:100vh;display:flex;justify-content:center;align-items:center;z-index:999998;background:rgba(0,0,0,0.85);transition:opacity 0.2s;cursor:pointer;opacity:0;pointer-events:none;'
            });

            const spinner = document.createElement('div');
            spinner.id = 'fastview-spinner';
            spinner.style = 'position:absolute; width:50px; height:50px; border:5px solid rgba(255,255,255,0.3); border-top-color:#a78bfa; border-radius:50%; animation: spin 1s linear infinite; display:none;';

            zoomOverlay.appendChild(spinner);
            document.body.appendChild(zoomOverlay);

            zoomOverlay.addEventListener("mousedown", (e) => { if (e.button === 2) setTimeout(resetZoom, 150); });
            zoomOverlay.addEventListener("wheel", (e) => { e.preventDefault(); }, { passive: false });
        };

        const downloadImageFastView = (url) => {
            if (!url) return;
            url = fixCDNUrl(url);
            const fileName = url.split('/').pop().split('?')[0] || 'bunkr_image.jpg';

            GM_download({
                url: url,
                name: fileName,
                saveAs: false
            });
        };

        const resetZoom = () => {
            if (zoomOverlay) {
                setVisibility(zoomOverlay, false);
                const spinner = document.getElementById('fastview-spinner');
                if (spinner) spinner.style.display = 'none';
            }
            if (currentZoomed) {
                const toRemove = currentZoomed;
                currentZoomed = null;
                setTimeout(() => toRemove.remove(), 200);
            }
            isFetching = false;
        };

        const openMedia = async (item) => {
            if (isFetching) return;
            const linkEl = item.querySelector('a[href^="/f/"]');
            if (!linkEl) return;

            if (!zoomOverlay) createZoomOverlay();

            isFetching = true;
            setVisibility(zoomOverlay, true);
            const spinner = document.getElementById('fastview-spinner');
            if (spinner) spinner.style.display = 'block';

            try {
                let hiResSrc = null;

                const thumbImg = item.querySelector('img.grid-images_box-img');
                if (thumbImg?.src) {
                    const uuid = extractUuidFromUrl(thumbImg.src);
                    if (uuid) {
                        const cacheEntry = signTokenCache.get(uuid);
                        if (cacheEntry && !cacheEntry.pending && Date.now() < cacheEntry.exMs - 60_000 && cacheEntry.signedUrl) {
                            hiResSrc = cacheEntry.signedUrl;
                            console.log('[FastView] ⚡ Direkt-Treffer aus Token-Cache');
                        }
                    }
                }

                if (!hiResSrc) {
                    const response = await fetch(linkEl.href);
                    const text = await response.text();

                    const parser = new DOMParser();
                    const doc = parser.parseFromString(text, 'text/html');

                    // Nutzt jetzt auch die schnelle #img-enlarge Logik
                    hiResSrc = await extractHiResUrl(text, doc, linkEl.href);
                }

                if (!hiResSrc) throw new Error("Originalbild nicht gefunden.");

                const fullImg = Object.assign(document.createElement('img'), { src: hiResSrc });
                Object.assign(fullImg.style, {
                    maxWidth: '95vw', maxHeight: '95vh',
                    objectFit: 'contain', boxShadow: '0 0 20px rgba(0,0,0,0.5)',
                    borderRadius: '4px', cursor: 'pointer'
                });

                await new Promise((resolve, reject) => {
                    fullImg.onload = resolve;
                    fullImg.onerror = reject;
                });

                if (spinner) spinner.style.display = 'none';
                currentZoomed = fullImg;
                zoomOverlay.appendChild(fullImg);

            } catch (err) {
                console.error("[FastView] Fehler:", err);
                resetZoom();
            } finally {
                isFetching = false;
            }
        };

        document.addEventListener('mousedown', (e) => {
            if (e.button === 2) {
                const item = e.target.closest('.theItem');
                if (item?.querySelector('.type-Image')) {
                    startX = e.clientX;
                    startY = e.clientY;

                    document.addEventListener('mouseup', function handleMouseUp(e2) {
                        if (Math.abs(e2.clientX - startX) < 15 && Math.abs(e2.clientY - startY) < 15) {
                            openMedia(item);
                        }
                        document.removeEventListener('mouseup', handleMouseUp);
                    });
                }
            }
        }, true);

        document.addEventListener('contextmenu', (e) => {
            if (zoomOverlay?.style.opacity === '1') { e.preventDefault(); return; }
            const item = e.target.closest('.theItem');
            if (item?.querySelector('.type-Image') && Math.abs(e.clientX - startX) < 15 && Math.abs(e.clientY - startY) < 15) {
                e.preventDefault();
            }
        }, true);

        document.addEventListener('click', e => {
            if (currentZoomed || zoomOverlay?.style.opacity === '1') {
                e.preventDefault(); e.stopPropagation();
                if (e.target === currentZoomed) downloadImageFastView(currentZoomed.src);
                resetZoom();
            }
        }, true);
    })();

    // ============ GALLERY CAROUSEL INTEGRATION ============
    (function setupGalleryCarousel() {
        const checkGallery = () => {
            const galleryBtn = document.querySelector('#lunchGallery');
            if (!galleryBtn) { setTimeout(checkGallery, 500); return; }

            const newBtn = galleryBtn.cloneNode(true);
            galleryBtn.parentNode.replaceChild(newBtn, galleryBtn);

            newBtn.addEventListener('click', async (e) => {
                e.preventDefault(); e.stopPropagation();

                createCarouselDOM();
                carouselState.isOpen = true;
                document.getElementById('carousel-wrapper').classList.add('active');

                const imageWrapper = document.querySelector('.carousel-image-wrapper');
                if (imageWrapper) imageWrapper.innerHTML = '<div class="carousel-loading"></div>';

                const IMAGE_EXTENSIONS = new Set(['jpg','jpeg','png','gif','webp','avif','bmp','tiff','tif','svg','heic','heif']);
                const isImageFile = name => IMAGE_EXTENSIONS.has(name.split('.').pop().toLowerCase());

                const domItems = [];
                const domSlugs = new Set();
                document.querySelectorAll('.theItem').forEach(el => {
                    if (!el.querySelector('.type-Image')) return;

                    const nameEl = el.querySelector('.grid-images_box-txt p');
                    const sizeEl = el.querySelector('.theSize');
                    const linkEl = el.querySelector('a[href^="/f/"]');
                    const imgEl  = el.querySelector('img');
                    if (!linkEl) return;

                    const slug = linkEl.href.split('/f/')[1];
                    if (slug) domSlugs.add(slug);

                    if (nameEl && sizeEl && linkEl) {
                        domItems.push({
                            name:        nameEl.textContent.trim(),
                            size:        parseFileSize(sizeEl.textContent.trim()),
                            pageUrl:     linkEl.href,
                            thumbUrl:    imgEl ? imgEl.src : null,
                            downloadUrl: null
                        });
                    }
                });

                const allItemsBySlug = await fetchAllAlbumItemsMap();
                let items = domItems;

                if (allItemsBySlug.size > 0) {
                    for (const [slug, item] of allItemsBySlug) {
                        if (!domSlugs.has(slug) && isImageFile(item.name)) {
                            items.push(item);
                        }
                    }
                }

                if (items.length === 0) { alert('Keine Bilder gefunden'); closeCarousel(); return; }

                carouselState.items = items;
                carouselState.currentIndex = 0;
                carouselState.preloadCache.clear();
                loadImageAtIndex(0);
            });
        };

        async function fetchAllAlbumItemsMap() {
            const map = new Map();
            try {
                const albumUrl = location.href.split('?')[0] + '?advanced=1';
                const response = await fetch(albumUrl);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const html = await response.text();

                const startMarker = 'window.albumFiles = [';
                const startIdx = html.indexOf(startMarker);
                if (startIdx === -1) throw new Error('window.albumFiles nicht gefunden');

                const arrayStart = startIdx + startMarker.length - 1;
                const endIdx = html.indexOf('];', arrayStart);
                if (endIdx === -1) throw new Error('window.albumFiles Ende nicht gefunden');

                const rawArray = html.slice(arrayStart, endIdx + 1);
                const origin = location.origin;
                const entries = rawArray.split('\n},\n');

                for (const entry of entries) {
                    const nameMatch = entry.match(/\boriginal:\s*['"]?(.*?)['"]?\s*,/);
                    const slugMatch = entry.match(/\bslug:\s*['"]([^'"]+)['"]/);
                    const sizeMatch = entry.match(/\bsize:\s*(\d+)/);

                    if (!slugMatch) continue;

                    const slug = slugMatch[1];
                    const name = nameMatch ? nameMatch[1].replace(/\\'/g, "'").replace(/\\"/g, '"').trim() : slug;
                    const size = sizeMatch ? parseInt(sizeMatch[1], 10) : 0;

                    map.set(slug, {
                        name, size,
                        pageUrl:     `${origin}/f/${slug}`,
                        thumbUrl:    null,
                        downloadUrl: null
                    });
                }
            } catch (err) {
                console.warn('[Carousel] fetchAllAlbumItemsMap Fehler:', err);
            }
            return map;
        }

        checkGallery();
    })();

})();