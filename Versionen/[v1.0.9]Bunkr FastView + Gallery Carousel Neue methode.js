// ==UserScript==
// @name         Bunkr FastView + Gallery Carousel
// @version      1.0.9
// @description  Combined: FastView + Gallery Carousel mit Smart Click, CDN URL Fix, Signed URL Support, Enhanced Navigation, Download & Preload
// @author       Ich / Gemini Pro 3.1 / Claude / DeepSeek
// @include      https://bunkr.*/*
// @icon         https://i.imgur.com/wY9dGSH.png
// @grant        GM_xmlhttpRequest
// @grant        GM_addStyle
// @grant        GM_download
// @connect      *
// ==/UserScript==


// ============================================
// Version: 1.0.9
//
// FIX: Sign-API gibt manchmal HTTP 408 (Timeout) zurueck — bisher fuehrte
//      das sofort zu Fehler und kein Bild wurde angezeigt.
//      gmFetchSignTokenWithRetry() versucht bis zu 3x mit 800/1600ms Delay.
//      Pro Versuch gilt ein harter Timeout von 8s (statt vorher 15s).
//      Nur Timeout/408/Netzwerkfehler werden wiederholt; HTTP 4xx (ausser 408)
//      schlaegt sofort durch (keine sinnlosen Retries bei Auth-Fehlern).
// ============================================
// Version: 1.0.8
//
// PERF: Token-Caching — Sign-API wird pro UUID nur einmal aufgerufen.
//       Signed URLs werden mit ihrem ex-Timestamp gecacht (signTokenCache).
//       Zurücknavigieren oder Wiederholen = sofortige Anzeige ohne API-Call.
// PERF: preloadSignTokensAround() — holt Sign-Tokens für die nächsten N Bilder
//       parallel im Hintergrund, ohne /f/-Page-Fetch (UUID direkt aus thumbUrl).
//       Wenn der Token beim Navigieren schon da ist, entfällt der 7s Sign-Wait.
// PERF: openMedia (FastView) — prüft Token-Cache zuerst. Bei Cache-Treffer wird
//       kein Page-Fetch mehr gemacht; bei vorgeladenem Token (pending: false,
//       token+ex bekannt) wird nur noch der Host via Page-Fetch geholt.
// ============================================
// Version: 1.0.7
//
// FIX: Sign-API-Request schlug wegen CORS-Blockade fehl ("Failed to fetch").
//      fetch() aus dem Userscript-Kontext wird von glb-apisign.cdn.cr blockiert.
//      Lösung: GM_xmlhttpRequest (gmFetchSignToken) umgeht CORS vollständig.
// FIX: jsCDN-URL enthielt escaped Slashes (\/), was new URL() mit HTTP 400
//      quittierte. Fix: .split('\/').join('/') vor URL-Parsing.
// ============================================
// Version: 1.0.6
//
// FIX: Bunkr nutzt jetzt Signed URLs für alle Medien-Dateien.
//      Das HTML von /f/<slug> enthält keine fertigen CDN-URLs mehr in img.src.
//      Stattdessen stehen jsCDN + signUrl als JS-Variablen im Seiten-Script,
//      und ein inline IIFE ruft /sign?path=... auf um Token+Ex zu bekommen.
//
//      Neue Funktion: extractSignedUrlFromHtml(html)
//        1. Liest jsCDN und signUrl aus dem <script>-Tag per Regex
//        2. Ruft signUrl + '?path=' + encodedPath auf (credentials: 'omit')
//        3. Baut die fertige signed URL mit token + ex zurück
//      Diese Funktion ersetzt alle alten DOM-Selektoren in:
//        - loadImageAtIndex  (Carousel)
//        - extractHiResUrl   (Preload)
//        - openMedia         (FastView)
//
//      Alte DOM-Selektoren bleiben als Fallback erhalten falls kein jsCDN
//      im HTML gefunden wird (Rückwärtskompatibilität).
// ============================================
// Version: 1.0.5
//
// NEW: Gallery zeigt nur Bilder an — Videos/Audio werden komplett ignoriert.
//      DOM-Scraping: nur .type-Image Elemente werden gesammelt.
//      albumFiles-Merge: Extension-Filter (jpg/png/gif/webp/avif/…) verhindert
//      dass nicht-geladene Videos hinten angehängt werden.
//      Ergebnis: "Bild 1 / 10" statt "Bild 1 / 100" bei 90 Videos + 10 Bildern.
// ============================================
// Version: 1.0.4
//
// FIX: Manuelle Sortierreihenfolge wird wieder korrekt eingehalten.
//      DOM liefert Reihenfolge + thumbUrl (bereits sichtbare Items),
//      window.albumFiles liefert die fehlenden Items (noch nicht gescrollt).
//      Ergebnis: DOM-Reihenfolge zuerst, Rest hinten angehängt.
// ============================================
// Version: 1.0.3
//
// NEW: Gallery lädt beim Öffnen die KOMPLETTE Album-Liste via ?advanced=1.
//      Bunkr bettet alle Dateien als window.albumFiles in das HTML ein wenn
//      dieser Parameter gesetzt ist – unabhängig vom Infinite Scroll.
//      Dadurch wird sofort "Bild 1 / 2302" statt "Bild 1 / 60" angezeigt.
//      DOM-Scraping als Fallback bleibt erhalten falls der Fetch fehlschlägt.
// ============================================
// Version: 1.0.2
//
// FIX: Race Condition bei schneller Navigation.
//      AbortController bricht laufende fetch()-Requests ab wenn navigiert wird.
//      Stale-Index-Guard verhindert dass veraltete onload-Callbacks das
//      aktuelle Bild überschreiben.
// FIX: preloadSingleImage schreibt URL erst in Cache wenn img.onload feuert,
//      nicht sofort nach dem fetch. Verhindert Cache-Treffer auf Bilder die
//      noch nicht im Browser-Cache sind.
// ============================================
// Version: 1.0.1
//
// Changelog:
// REMOVED: Preload-Status-Indikator.
// OPTIMIZED: JavaScript Beautifier verwendet.
// ============================================
// Version: 1
// FIX: Gallery Carousel downloads schlugen fehl, weil fixCDNUrl() bereits
//      korrigierte URLs nochmal fixed (ivi1.scdn.st → iivi1.scdn.st).
//      Negation-Checks hinzugefügt um Double-Fix zu verhindern.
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

    // ============ CDN URL FIX (GLOBAL) Alternative: Regex  ============
    //     function fixCDNUrl(url) {
    //         if (!url) return url;

    //         console.log('[Bunkr] Original URL:', url);

    //         // Fix für vi1.scdn.st → ivi1.scdn.st (mit Word Boundary)
    //         if (url.match(/\bvi1\.scdn\.st/)) {
    //             url = url.replace(/\bvi1\.scdn\.st/g, 'ivi1.scdn.st');
    //             console.log('[Bunkr] ✅ CDN Fixed (vi1 → ivi1):', url);
    //         }

    //         // Fix für no1.scdn.st → ino1.scdn.st
    //         if (url.match(/\bno1\.scdn\.st/)) {
    //             url = url.replace(/\bno1\.scdn\.st/g, 'ino1.scdn.st');
    //             console.log('[Bunkr] ✅ CDN Fixed (no1 → ino1):', url);
    //         }

    //         return url;
    //     };


    // ============ SIGNED URL HELPER ============
    // Bunkr bettet seit ~Mai 2026 die Bild-URL nicht mehr direkt in img.src ein.
    // Stattdessen stehen im HTML zwei JS-Variablen:
    //   var jsCDN   = "https://c4s5-b.cdn.cr/storage/media/<uuid>.<ext>";
    //   var signUrl = "https://glb-apisign.cdn.cr/sign";
    // Ein inline IIFE ruft dann /sign?path=... auf und setzt erst danach img.src.
    //
    // Diese Funktion repliziert exakt diesen Ablauf aus dem Userscript heraus.
    // Gibt die fertige signed URL zurück oder null bei Fehler.
    // Ruft die Bunkr-Sign-API via GM_xmlhttpRequest auf (umgeht CORS).
    // Gibt Promise<{token, ex}> zurück oder wirft bei Fehler.
    // Einzelner Sign-API-Request via GM_xmlhttpRequest (8s Timeout).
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

    // Retry-Wrapper: bis zu maxRetries Versuche mit kurzem Delay bei Timeout/408.
    // Gibt {token, ex} zurück oder wirft nach dem letzten Versuch.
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
                const delay = attempt * 800; // 800ms, 1600ms
                console.warn(`[SignedURL] ⚠️ Versuch ${attempt} fehlgeschlagen (${msg}), Retry in ${delay}ms...`);
                await new Promise(r => setTimeout(r, delay));
            }
        }
        throw lastErr;
    }

    async function extractSignedUrlFromHtml(html) {
        // jsCDN und signUrl aus dem Script-Block per Regex lesen.
        // Bunkr escaped Slashes als \/ im JS-Literal → entfernen vor URL-Parsing.
        const jsCDNMatch   = html.match(/var\s+jsCDN\s*=\s*["']([^"']+)["']/);
        const signUrlMatch = html.match(/var\s+signUrl\s*=\s*["']([^"']+)["']/);

        if (!jsCDNMatch || !signUrlMatch) {
            console.log('[SignedURL] jsCDN/signUrl nicht gefunden — kein Signed-URL-Flow');
            return null;
        }

        // \/ → / normalisieren (JSON/JS escaped forward slashes)
        const jsCDN   = jsCDNMatch[1].split('\\/').join('/');
        const signUrl = signUrlMatch[1].split('\\/').join('/');
        console.log('[SignedURL] jsCDN (normalisiert):', jsCDN);
        console.log('[SignedURL] signUrl:', signUrl);

        // Cache prüfen (spart Sign-API-Call wenn Token noch gültig)
        const uuid = extractUuidFromUrl(jsCDN);
        if (uuid) {
            const entry = signTokenCache.get(uuid);
            if (entry && !entry.pending && Date.now() < entry.exMs - 60_000) {
                // Fall 1: volle signedUrl bereits gecacht (normaler Cache-Treffer)
                if (entry.signedUrl) {
                    console.log('[SignedURL] ⚡ Cache-Treffer (signedUrl):', uuid.slice(0,8));
                    return entry.signedUrl;
                }
                // Fall 2: Token durch preloadSignTokensAround vorgeladen, aber Host
                //         war noch unbekannt → jetzt bauen wir die volle URL zusammen
                if (entry.token && entry.ex) {
                    console.log('[SignedURL] ⚡ Cache-Treffer (preloaded token):', uuid.slice(0,8));
                    const orig = new URL(jsCDN);
                    orig.searchParams.set('token', entry.token);
                    orig.searchParams.set('ex', entry.ex);
                    const signedUrl = orig.toString();
                    // Eintrag mit vollständiger URL aktualisieren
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
            // Token cachen für schnelle Wiederverwendung
            if (uuid) signTokenCache.set(uuid, { signedUrl, exMs: ex * 1000 });
            console.log('[SignedURL] ✅ Signed URL erhalten:', signedUrl);
            return signedUrl;
        } catch (err) {
            console.warn('[SignedURL] ❌ Sign-Fehler:', err.message);
            return null;
        }
    }

    // ============ SIGNED URL TOKEN CACHE ============
    // Cache: uuid → { signedUrl: string, exMs: number }
    // Verhindert wiederholte Sign-API-Calls für dasselbe Bild (Tokens sind ~1h gültig).
    const signTokenCache = new Map();

    // Gibt die gecachte Signed URL zurück wenn noch mindestens 60s gültig, sonst null.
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

    // Extrahiert die UUID (ohne Extension) aus einer cdn.cr- oder scdn.st-URL.
    // https://c4s5-b.cdn.cr/storage/media/fd3b4adb-...-426850764ae4.png → fd3b4adb-...-426850764ae4
    // https://static.scdn.st/<id>/thumbs/fd3b4adb-...-426850764ae4.png  → fd3b4adb-...-426850764ae4
    function extractUuidFromUrl(url) {
        if (!url) return null;
        const match = url.match(/([0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12})\.[a-z]+$/i);
        return match ? match[1] : null;
    }

    // Baut eine Sign-Request-URL aus einer bekannten cdn.cr-Basis-URL (ohne Token).
    // Wenn nur die UUID + Extension bekannt sind, wird der Pfad rekonstruiert.
    function buildRawCdnUrl(jsCDNorThumbUrl) {
        // Wenn es bereits eine cdn.cr-URL ist, direkt verwenden
        if (jsCDNorThumbUrl && jsCDNorThumbUrl.includes('cdn.cr')) {
            return jsCDNorThumbUrl.split('?')[0]; // Token-Parameter entfernen falls vorhanden
        }
        return null;
    }

    // Holt einen Signed Token für eine bekannte Roh-URL und speichert ihn im Cache.
    // rawUrl: vollständige cdn.cr-URL ohne Token-Parameter
    // signApiBase: z.B. "https://glb-apisign.cdn.cr/sign"
    async function fetchAndCacheToken(rawUrl, signApiBase) {
        const uuid = extractUuidFromUrl(rawUrl);
        if (!uuid) return null;

        // Bereits gecacht?
        const cached = getCachedSignedUrl(uuid);
        if (cached) return cached;

        try {
            const orig = new URL(rawUrl);
            const path = decodeURIComponent(orig.pathname);
            const apiUrl = signApiBase + '?path=' + encodeURIComponent(path);

            const { token, ex } = await gmFetchSignTokenWithRetry(apiUrl);
            orig.searchParams.set('token', token);
            orig.searchParams.set('ex', ex);
            const signedUrl = orig.toString();

            // ex ist Unix-Timestamp in Sekunden
            signTokenCache.set(uuid, { signedUrl, exMs: ex * 1000 });
            console.log('[SignedURL] ✅ Token gecacht für UUID:', uuid);
            return signedUrl;
        } catch (err) {
            console.warn('[SignedURL] fetchAndCacheToken Fehler:', err.message);
            return null;
        }
    }

    // ============ CAROUSEL STYLES ============
    GM_addStyle(`
        #carousel-wrapper {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: linear-gradient(135deg, #0a0a0a 0%, #16213e 100%);
            display: flex;
            flex-direction: column;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            opacity: 0;
            pointer-events: none;
            transition: opacity 0.3s ease;
            overflow: hidden;
        }

        #carousel-wrapper.active {
            opacity: 1;
            pointer-events: auto;
        }

        .carousel-container {
            position: relative;
            width: 100vw;
            max-width: none;
            height: 105vh;
            display: flex;
            align-items: center;
            justify-content: center;
}

        .carousel-image-wrapper {
            position: relative;
            width: 100%;
            height: 100%;
            display: flex;
            justify-content: center;
            align-items: center;
            border-radius: 8px;
            overflow: hidden;
            background: rgba(0, 0, 0, 0.5);
        }

        .carousel-image {
            max-width: 95%;
            max-height: 95%;
            object-fit: contain;
            border-radius: 0px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.8);
            animation: fadeInImage 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            cursor: auto;
        }

        .carousel-image:active {
            cursor: auto;
        }

        @keyframes fadeInImage {
            from {
                opacity: 0;
                transform: scale(0.98) translateY(10px);
            }
            to {
                opacity: 1;
                transform: scale(1) translateY(0);
            }
        }

        .carousel-nav-button {
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: linear-gradient(135deg, rgba(167, 139, 250, 0.9), rgba(139, 92, 246, 0.9));
            border: 1px solid rgba(167, 139, 250, 0.5);
            color: white;
            width: 55px;
            height: 55px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 26px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            z-index: 10;
            box-shadow: 0 8px 25px rgba(167, 139, 250, 0.3);
        }

        .carousel-nav-button:hover {
            background: linear-gradient(135deg, rgba(167, 139, 250, 1), rgba(139, 92, 246, 1));
            transform: translateY(-50%) scale(1.15);
            box-shadow: 0 12px 35px rgba(167, 139, 250, 0.5);
        }

        .carousel-nav-button:active {
            transform: translateY(-50%) scale(0.92);
        }

        .carousel-nav-button.prev {
            left: 25px;
        }

        .carousel-nav-button.next {
            right: 25px;
        }

        .carousel-controls {
            position: absolute;
            bottom: 35px;
            left: 15%;
            transform: translateX(-50%);
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 10px;
            background: linear-gradient(135deg, rgba(20, 25, 50, 0.95), rgba(30, 40, 70, 0.95));
            padding: 10px 15px;
            border-radius: 0px;
            backdrop-filter: blur(15px);
            border: 1px solid rgba(167, 139, 250, 0.4);
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.4);
}

        .carousel-info {
            text-align: center;
            color: #a78bfa;
            font-family: 'Courier New', monospace;
            max-width: 400px;
        }

        .carousel-filename {
            color: #e0e7ff;
            font-weight: 600;
            font-size: 15px;
            margin-bottom: 6px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            width: 100%;
        }

        .carousel-filesize {
            font-size: 13px;
            opacity: 0.85;
            color: #c4b5fd;
        }

        .carousel-counter {
            font-size: 17px;
            font-weight: bold;
            color: #a78bfa;
            margin-top: 6px;
            letter-spacing: 1px;
        }

        .carousel-actions {
            display: flex;
            gap: 12px;
            align-items: center;
            flex-wrap: wrap;
            justify-content: center;
        }

        .carousel-jump {
            display: flex;
            gap: 8px;
            align-items: center;
            background: rgba(100, 50, 200, 0.2);
            padding: 6px 10px;
            border-radius: 6px;
            border: 1px solid rgba(167, 139, 250, 0.3);
        }

        .carousel-jump input {
            width: 50px;
            padding: 6px 8px;
            background: rgba(167, 139, 250, 0.15);
            border: 1px solid rgba(167, 139, 250, 0.4);
            color: white;
            border-radius: 4px;
            text-align: center;
            font-weight: bold;
            font-size: 13px;
            transition: all 0.2s;
        }

        .carousel-jump input:focus {
            outline: none;
            background: rgba(167, 139, 250, 0.35);
            border-color: rgba(167, 139, 250, 0.8);
            box-shadow: 0 0 10px rgba(167, 139, 250, 0.3);
        }

        .carousel-jump input::placeholder {
            color: rgba(255, 255, 255, 0.4);
        }

        .carousel-jump button,
        .carousel-download-btn {
            padding: 6px 12px;
            background: linear-gradient(135deg, rgba(167, 139, 250, 0.8), rgba(139, 92, 246, 0.8));
            border: none;
            color: white;
            border-radius: 4px;
            cursor: pointer;
            font-weight: bold;
            font-size: 12px;
            transition: all 0.2s;
            white-space: nowrap;
        }

        .carousel-jump button:hover,
        .carousel-download-btn:hover {
            background: linear-gradient(135deg, rgba(167, 139, 250, 1), rgba(139, 92, 246, 1));
            transform: translateY(-2px);
            box-shadow: 0 4px 12px rgba(167, 139, 250, 0.3);
        }

        .carousel-download-btn {
            background: linear-gradient(135deg, rgba(34, 197, 94, 0.8), rgba(16, 185, 129, 0.8));
            padding: 8px 14px;
        }

        .carousel-download-btn:hover {
            background: linear-gradient(135deg, rgba(34, 197, 94, 1), rgba(16, 185, 129, 1));
        }

        .carousel-close-btn {
            position: absolute;
            top: 30px;
            right: 30px;
            background: linear-gradient(135deg, rgba(239, 68, 68, 0.9), rgba(220, 38, 38, 0.9));
            border: 1px solid rgba(239, 68, 68, 0.5);
            color: white;
            width: 50px;
            height: 50px;
            border-radius: 50%;
            cursor: pointer;
            font-size: 26px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            z-index: 11;
            box-shadow: 0 8px 25px rgba(239, 68, 68, 0.3);
        }

        .carousel-close-btn:hover {
            background: linear-gradient(135deg, rgba(239, 68, 68, 1), rgba(220, 38, 38, 1));
            transform: scale(1.12);
            box-shadow: 0 12px 35px rgba(239, 68, 68, 0.5);
        }

        .carousel-close-btn:active {
            transform: scale(0.92);
        }

        .carousel-loading {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            width: 60px;
            height: 60px;
            border: 4px solid rgba(167, 139, 250, 0.2);
            border-top-color: rgba(167, 139, 250, 1);
            border-radius: 50%;
            animation: spin 1s linear infinite;
        }

        @keyframes spin {
            to { transform: translate(-50%, -50%) rotate(360deg); }
        }

        .carousel-progress-bar {
            position: absolute;
            bottom: 0;
            left: 0;
            height: 3px;
            background: linear-gradient(90deg, #a78bfa, #8b5cf6);
            border-radius: 0 0 8px 0;
            transition: width 0.3s ease;
        }

        .carousel-preload-setting {
            display: flex;
            gap: 6px;
            align-items: center;
            background: rgba(100, 50, 200, 0.15);
            padding: 5px 10px;
            border-radius: 6px;
            border: 1px solid rgba(167, 139, 250, 0.25);
            font-family: 'Courier New', monospace;
            font-size: 12px;
            color: #c4b5fd;
        }

        .carousel-preload-setting label {
            white-space: nowrap;
            user-select: none;
        }

        .carousel-preload-setting input[type=number] {
            width: 42px;
            padding: 4px 6px;
            background: rgba(167, 139, 250, 0.15);
            border: 1px solid rgba(167, 139, 250, 0.4);
            color: white;
            border-radius: 4px;
            text-align: center;
            font-weight: bold;
            font-size: 12px;
        }

        .carousel-preload-setting input[type=number]:focus {
            outline: none;
            background: rgba(167, 139, 250, 0.3);
            border-color: rgba(167, 139, 250, 0.8);
        }

        .preload-dot {
            width: 6px;
            height: 6px;
            border-radius: 50%;
            background: #a78bfa;
            animation: preload-pulse 1.2s ease-in-out infinite;
        }

        @keyframes preload-pulse {
            0%, 100% { opacity: 0.3; transform: scale(0.8); }
            50%       { opacity: 1;   transform: scale(1.2); }
        }

        @media (max-width: 768px) {
            .carousel-nav-button {
                width: 45px;
                height: 45px;
                font-size: 20px;
            }

            .carousel-nav-button.prev {
                left: 15px;
            }

            .carousel-nav-button.next {
                right: 15px;
            }

            .carousel-controls {
                padding: 18px 22px;
                bottom: 15px;
                gap: 12px;
            }

            .carousel-filename {
                font-size: 13px;
                max-width: 250px;
            }

            .carousel-actions {
                flex-direction: column;
                width: 100%;
            }

            .carousel-jump,
            .carousel-download-btn {
                width: 100%;
                justify-content: center;
            }
        }
    `);

    // ============ CAROUSEL STATE ============
    let carouselState = {
        isOpen: false,
        currentIndex: 0,
        items: [],
        isLoading: false,
        preloadCount: parseInt(localStorage.getItem('bunkr_preload_count') ?? '3', 10),
        preloadCache: new Map(),   // index → { url: string, blobUrl: string|null }
        loadAbortController: null  // AbortController für den aktiven loadImageAtIndex-Fetch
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

    // Extrahiert die Hi-Res-URL aus rohem HTML-String + geparstem Dokument.
    // Versucht zuerst Signed-URL-Flow (neu seit ~Mai 2026), dann DOM-Fallbacks.
    async function extractHiResUrl(html, doc, pageUrl) {
        // 1. Signed URL (neuer Flow: jsCDN + signUrl im Script-Tag)
        const signedUrl = await extractSignedUrlFromHtml(html);
        if (signedUrl) return signedUrl;

        // 2. Fallback: klassische DOM-Selektoren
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

        if (!src) {
            const figImgAny = doc.querySelector('figure img');
            // icon.svg und kleine Icons explizit ausschliessen
            if (figImgAny?.src && !figImgAny.src.includes('icon.svg') && !figImgAny.src.includes('/images/')) {
                src = figImgAny.src;
            }
        }

        if (!src) {
            for (const img of doc.querySelectorAll('img')) {
                if (img.src && !img.src.includes('icon.svg') && !img.src.includes('/images/') &&
                    (img.src.includes('.jpg') || img.src.includes('.png') || img.src.includes('cdn'))) {
                    if (img.width > 100 || img.height > 100 || !img.hasAttribute('width')) {
                        src = img.src;
                        break;
                    }
                }
            }
        }

        return src ? fixCDNUrl(src) : null;
    }

    // Lädt ein einzelnes Bild per GM_xmlhttpRequest als Blob in den Cache
    function preloadSingleImage(index) {
        if (index < 0 || index >= carouselState.items.length) return;
        if (carouselState.preloadCache.has(index)) return;

        const item = carouselState.items[index];
        // Status auf "pending" setzen
        carouselState.preloadCache.set(index, { url: null, pending: true });

        console.log(`[Preload] Suche Hi-Res URL für Index ${index}: ${item.name}`);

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

            // Bild vollständig in Browser-Cache laden, DANN URL als bereit markieren
            const imgPreloader = new Image();
            imgPreloader.onload = () => {
                carouselState.preloadCache.set(index, { url: hiResSrc, pending: false });
                carouselState.items[index].downloadUrl = hiResSrc;
                console.log(`[Preload] ✅ URL gefunden & im Browser-Cache: ${index}`);
            };
            imgPreloader.onerror = () => {
                carouselState.preloadCache.set(index, { url: null, pending: false });
                console.warn(`[Preload] ⚠️ Bild-Preload fehlgeschlagen: ${index}`);
            };
            imgPreloader.src = hiResSrc;

        })
            .catch(err => {
            carouselState.preloadCache.set(index, { url: null, pending: false });
        });
    }

    // Startet Vorladung der nächsten (und optionale vorherigen) Bilder
    // Holt Sign-Tokens für umliegende Items parallel im Hintergrund —
    // ohne die /f/-Seite fetchen zu müssen (UUID direkt aus thumbUrl).
    // Dadurch ist der Token schon im Cache wenn loadImageAtIndex aufgerufen wird.
    // signApiBase wird aus dem ersten verfügbaren Item mit bekannter signUrl geholt,
    // oder als Fallback-Konstante angenommen.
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
            if (!item) continue;

            // thumbUrl enthält dieselbe UUID wie die echte Mediendatei
            const thumbUrl = item.thumbUrl;
            if (!thumbUrl) continue;

            const uuid = extractUuidFromUrl(thumbUrl);
            if (!uuid) continue;

            // Bereits gecacht?
            if (getCachedSignedUrl(uuid)) continue;

            // Roh-CDN-URL aus thumbUrl rekonstruieren:
            // thumbs/<uuid>.png → storage/media/<uuid>.png (gleiche Extension)
            const extMatch = thumbUrl.match(/\.([a-z]+)(\?|$)/i);
            const ext = extMatch ? extMatch[1] : 'jpg';
            // cdn.cr-Host aus thumbUrl ableiten oder Default-Host verwenden.
            // thumbUrl ist scdn.st — wir brauchen aber cdn.cr.
            // Der tatsächliche Host ist in jsCDN auf der /f/-Seite, aber wir kennen
            // die UUID → wir fragen einfach /sign mit dem Pfad ab.
            // Der Sign-Endpunkt braucht nur den Pfad, nicht den Host.
            const rawPath = '/storage/media/' + uuid + '.' + ext;
            const apiUrl = SIGN_API_BASE + '?path=' + encodeURIComponent(rawPath);

            // Placeholder im Cache setzen um doppelte Requests zu verhindern
            signTokenCache.set(uuid, { signedUrl: null, exMs: Date.now() + 5000, pending: true });

            gmFetchSignTokenWithRetry(apiUrl).then(({ token, ex }) => {
                // Wir kennen den echten Host noch nicht — wir speichern erstmal nur
                // token+ex. extractSignedUrlFromHtml liefert später die volle URL,
                // dann überschreibt fetchAndCacheToken den Eintrag mit der vollen URL.
                // Hier markieren wir nur dass der Token verfügbar ist.
                signTokenCache.set(uuid, {
                    signedUrl: null, // Host unbekannt, wird in extractSignedUrlFromHtml befüllt
                    rawPath,
                    token,
                    ex,
                    exMs: ex * 1000,
                    pending: false
                });
                console.log(`[TokenPreload] ✅ Token für Index ${idx} vorgeladen (UUID: ${uuid.slice(0,8)}...)`);
            }).catch(err => {
                signTokenCache.delete(uuid);
                console.warn(`[TokenPreload] ⚠️ Token-Preload für Index ${idx} fehlgeschlagen:`, err.message);
            });
        }
    }

    function preloadImagesAround(centerIndex) {
        const count = carouselState.preloadCount;
        if (count <= 0) return;

        // Erst Sign-Tokens parallel holen (schnell, kein /f/-Page-Fetch nötig)
        preloadSignTokensAround(centerIndex);

        // Dann vollständigen Bild-Preload (lädt /f/-Seite + Bild in Browser-Cache)
        for (let i = 1; i <= count; i++) {
            const idx = centerIndex + i;
            if (idx < carouselState.items.length) preloadSingleImage(idx);
        }

        // 1 Bild rückwärts vorladen (für Backward-Navigation)
        const prevIdx = centerIndex - 1;
        if (prevIdx >= 0) preloadSingleImage(prevIdx);
    }

    // Gibt gecachtes Blob-Objekt zurück, falls bereit – sonst null
    function getCachedEntry(index) {
        const entry = carouselState.preloadCache.get(index);
        if (!entry || entry.pending || !entry.blobUrl) return null;
        return entry;
    }

    // Alten Cache-Einträge bereinigen (Blobs revoken) die weit weg vom aktuellen Index sind
    function cleanPreloadCache(currentIndex) {
        const keepRadius = carouselState.preloadCount + 2;
        for (const [idx, entry] of carouselState.preloadCache.entries()) {
            if (Math.abs(idx - currentIndex) > keepRadius) {
                carouselState.preloadCache.delete(idx);
            }
        }
    }

    function downloadImage(imageUrl = null) {
        let downloadUrl = imageUrl;

        if (!downloadUrl) {
            const item = carouselState.items[carouselState.currentIndex];
            if (!item || !item.downloadUrl) {
                console.warn('[Carousel] Kein Download-URL verfügbar');
                return;
            }
            downloadUrl = item.downloadUrl;
        }

        downloadUrl = fixCDNUrl(downloadUrl);
        const fileName = carouselState.items[carouselState.currentIndex]?.name || `bunkr-image-${carouselState.currentIndex + 1}.jpg`;

        console.log(`[Carousel] Starte Download: ${fileName}`);
        console.log(`[Carousel] Download URL (nach CDN-Fix): ${downloadUrl}`);

        GM_download({
            url: downloadUrl,
            name: fileName,
            saveAs: false,
        });
    }

    function loadImageAtIndex(index) {
        if (index < 0 || index >= carouselState.items.length) return;

        // Laufenden Fetch abbrechen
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

        console.log(`[Carousel] Lade Bild ${index + 1}: ${item.name}`);

        // ── Cache-Treffer: Bild sofort aus dem Preload-Cache anzeigen ──────────
        const cached = carouselState.preloadCache.get(index);
        if (cached && cached.url && !cached.pending) {
            console.log(`[Carousel] ⚡ Nutze gecachte URL für Index ${index}`);
            const img = document.createElement('img');
            img.className = 'carousel-image';
            img.alt = item.name;
            img.src = cached.url; // Direkte URL statt blob:

            img.onload = () => {
                if (carouselState.currentIndex !== index) return; // veralteter Callback
                imageWrapper.innerHTML = '';
                imageWrapper.appendChild(img);
                carouselState.isLoading = false;
                cleanPreloadCache(index);
                preloadImagesAround(index);
            };
            img.onerror = () => {
                if (carouselState.currentIndex !== index) return;
                carouselState.preloadCache.delete(index);
                loadImageAtIndex(index);
            };
            return;
        }
        // ────────────────────────────────────────────────────────────────────────

        fetch(item.pageUrl, { signal: abortController.signal })
            .then(r => r.text())
            .then(async html => {
            if (carouselState.currentIndex !== index) return; // Navigation hat sich geändert

            const parser = new DOMParser();
            const doc = parser.parseFromString(html, 'text/html');

            let foundVia = 'unknown';

            // extractHiResUrl: versucht zuerst Signed URL, dann DOM-Fallbacks
            let hiResSrc = await extractHiResUrl(html, doc, item.pageUrl);
            if (hiResSrc) {
                // Prüfen ob es ein Signed-URL-Treffer oder DOM-Treffer war
                foundVia = hiResSrc.includes('token=') ? 'signed URL' : 'DOM fallback';
                console.log('[Carousel] ✅ Hi-Res gefunden via:', foundVia);
            }

            // Letzter Fallback: Thumbnail
            if (!hiResSrc) {
                console.warn('[Carousel] ⚠️ Kein Hi-Res gefunden, nutze Thumbnail');
                hiResSrc = item.thumbUrl;
                foundVia = 'thumbnail fallback';
                if (!hiResSrc) {
                    console.error('[Carousel] ❌ Auch kein Thumbnail vorhanden!');
                    throw new Error('Weder Hi-Res noch Thumbnail verfügbar');
                }
            }

            console.log(`[Carousel] URL zum Laden: ${hiResSrc}`);

            const img = document.createElement('img');
            img.className = 'carousel-image';
            img.src = hiResSrc;
            img.alt = item.name;

            img.onload = () => {
                if (carouselState.currentIndex !== index) return; // veralteter Callback
                console.log(`[Carousel] ✅ Bild erfolgreich geladen (${foundVia})`);
                imageWrapper.innerHTML = '';
                imageWrapper.appendChild(img);
                carouselState.items[index].downloadUrl = hiResSrc;
                carouselState.isLoading = false;
                // Nächste Bilder im Hintergrund vorladen
                cleanPreloadCache(index);
                preloadImagesAround(index);
            };

            img.onerror = () => {
                console.warn(`[Carousel] ❌ Bild-URL fehlerhaft, nutze Thumbnail`);
                const img2 = document.createElement('img');
                img2.className = 'carousel-image';
                img2.src = item.thumbUrl;
                img2.alt = item.name;

                img2.onload = () => {
                    imageWrapper.innerHTML = '';
                    imageWrapper.appendChild(img2);
                    carouselState.items[index].downloadUrl = item.thumbUrl;
                    carouselState.isLoading = false;
                    console.log('[Carousel] ✅ Thumbnail geladen als Fallback');
                };

                img2.onerror = () => {
                    console.error('[Carousel] ❌ Auch Thumbnail fehlgeschlagen');
                    imageWrapper.innerHTML = '<div style="color: #ef4444; text-align: center;">Fehler beim Laden des Bildes</div>';
                    carouselState.isLoading = false;
                };
            };
        })
            .catch(err => {
            // AbortError ist kein echter Fehler – passiert bei schneller Navigation
            if (err.name === 'AbortError') return;
            if (carouselState.currentIndex !== index) return;

            console.error('[Carousel] ❌ Fehler beim Abrufen:', err);
            console.log('[Carousel] Fallback zu Thumbnail...');

            const img = document.createElement('img');
            img.className = 'carousel-image';
            img.src = item.thumbUrl;
            img.alt = item.name;

            img.onload = () => {
                if (carouselState.currentIndex !== index) return;
                imageWrapper.innerHTML = '';
                imageWrapper.appendChild(img);
                carouselState.items[index].downloadUrl = item.thumbUrl;
                carouselState.isLoading = false;
                console.log('[Carousel] ✅ Thumbnail geladen (Fetch-Fehler)');
            };

            img.onerror = () => {
                console.error('[Carousel] ❌ Thumbnail auch fehlgeschlagen');
                imageWrapper.innerHTML = '<div style="color: #ef4444; text-align: center;">Fehler beim Laden</div>';
                carouselState.isLoading = false;
            };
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

    function nextImage() {
        const nextIndex = (carouselState.currentIndex + 1) % carouselState.items.length;
        loadImageAtIndex(nextIndex);
    }

    function previousImage() {
        const prevIndex = (carouselState.currentIndex - 1 + carouselState.items.length) % carouselState.items.length;
        loadImageAtIndex(prevIndex);
    }

    function jumpToImage() {
        const input = document.getElementById('carousel-jump-input');
        const num = parseInt(input.value);
        if (num > 0 && num <= carouselState.items.length) {
            loadImageAtIndex(num - 1);
        }
    }

    function closeCarousel() {
        carouselState.isOpen = false;
        document.getElementById('carousel-wrapper').classList.remove('active');
        carouselState.preloadCache.clear();
        console.log('[Carousel] Geschlossen, Cache geleert');
    }

    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    // ============ SMART CLICK NAVIGATION ============
    // Wenn auf Bild klicken = Download + Nächstes Bild
    // Wenn daneben klicken = Nur nächstes Bild
    function setupSmartClickNavigation() {
        document.addEventListener('click', (e) => {
            if (!carouselState.isOpen) return;

            const imageWrapper = document.querySelector('.carousel-image-wrapper');
            const clickedImage = e.target.closest('.carousel-image');
            const clickedControls = e.target.closest('.carousel-controls');
            const clickedButton = e.target.closest('button');

            // Ignoriere Klicks auf Controls und Buttons
            if (clickedControls || clickedButton) return;

            // Wenn direkt auf Bild geklickt
            if (clickedImage) {
                console.log('[Carousel] ✅ Click auf Bild: Download + Next');
                downloadImage();
                setTimeout(() => nextImage(), 300);
            }
            // Wenn daneben geklickt
            else if (imageWrapper && e.target.closest('.carousel-image-wrapper')) {
                console.log('[Carousel] Click neben Bild: Nur Next');
                nextImage();
            }
        }, true);
    }

    // ============ VOLLSTÄNDIGE NAVIGATION ============
    function setupCompleteNavigation() {
        // --- KEYBOARD NAVIGATION ---
        document.addEventListener('keydown', (e) => {
            if (document.activeElement && ['input', 'textarea'].includes(document.activeElement.tagName.toLowerCase())) return;

            if (!carouselState.isOpen) return;

            const key = e.key.toLowerCase();

            if (e.key === 'ArrowLeft' || key === 'a') {
                e.preventDefault();
                previousImage();
            }
            if (e.key === 'ArrowRight' || key === 'd') {
                e.preventDefault();
                nextImage();
            }
            if (e.key === 'Escape') {
                e.preventDefault();
                closeCarousel();
            }
            if ((e.ctrlKey || e.metaKey) && e.key === 's') {
                e.preventDefault();
                downloadImage();
            }
        }, true);

        // --- SCROLL ANYWHERE FIX ---
        document.addEventListener('wheel', throttle((e) => {
            if (!carouselState.isOpen || carouselState.isLoading) return;

            const delta = e.deltaY;
            if (delta < 0) {
                nextImage();
            } else if (delta > 0) {
                previousImage();
            }
        }, 300), { passive: true });

        // --- CONTEXT MENU ---
        document.addEventListener('contextmenu', (e) => {
            if (!carouselState.isOpen) return;

            const wrapper = document.getElementById('carousel-wrapper');
            if (wrapper && wrapper.classList.contains('active')) {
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
                <button class="carousel-nav-button prev" aria-label="Vorheriges Bild">‹</button>
                <button class="carousel-nav-button next" aria-label="Nächstes Bild">›</button>
                <div class="carousel-image-wrapper">
                    <div class="carousel-loading"></div>
                </div>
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
                        <div class="carousel-preload-setting" title="Anzahl der Bilder die im Voraus geladen werden">
                            <label for="preload-count-input">⚡ Preload:</label>
                            <input type="number" id="preload-count-input" min="0" max="10" value="${carouselState.preloadCount}" title="0 = deaktiviert, max 10">
                        </div>
                        <button class="carousel-download-btn" id="carousel-dl-btn" title="Bild herunterladen">⬇ Download</button>
                    </div>
                </div>
                <div class="carousel-progress-bar"></div>
                <button class="carousel-close-btn" aria-label="Schließen">✕</button>
            </div>
        `;

        document.body.appendChild(wrapper);

        wrapper.querySelector('.prev').addEventListener('click', () => previousImage());
        wrapper.querySelector('.next').addEventListener('click', () => nextImage());
        wrapper.querySelector('.carousel-close-btn').addEventListener('click', () => closeCarousel());
        document.getElementById('carousel-jump-btn').addEventListener('click', () => jumpToImage());
        document.getElementById('carousel-jump-input').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') jumpToImage();
        });
        document.getElementById('carousel-dl-btn').addEventListener('click', () => downloadImage());

        // Preload-Anzahl live änderbar
        document.getElementById('preload-count-input').addEventListener('change', (e) => {
            const val = Math.min(10, Math.max(0, parseInt(e.target.value) || 0));
            e.target.value = val;
            carouselState.preloadCount = val;
            localStorage.setItem('bunkr_preload_count', val);
            console.log(`[Preload] Preload-Anzahl geändert: ${val}`);
            if (carouselState.isOpen) preloadImagesAround(carouselState.currentIndex);
        });

        setupCompleteNavigation();
        setupSmartClickNavigation();

        return wrapper;
    }

    // ============ FASTVIEW MODULE (ORIGINAL) ============
    (function initFastView() {
        if (!/bunkr\.[a-z.]+\/a\//.test(location.href)) return;

        let currentZoomed = null;
        let zoomOverlay = null;
        let isFetching = false;

        // ScrollAnywhere Fix Variablen
        let startX = 0;
        let startY = 0;
        let isRightClickHeld = false;
        const dragTolerance = 15;
        let lastClick = 0;
        const cooldown = 150;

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
            spinner.style = 'position:absolute; width:50px; height:50px; border:5px solid rgba(255,255,255,0.3); border-top-color:#a78bfa; border-radius:50%; animation: fastview-spin 1s linear infinite; display:none;';

            zoomOverlay.appendChild(spinner);
            document.body.appendChild(zoomOverlay);

            zoomOverlay.addEventListener("mousedown", (e) => {
                if (e.button === 2) {
                    setTimeout(() => { resetZoom(); }, 150);
                }
            });

            zoomOverlay.addEventListener("wheel", (e) => {
                e.preventDefault();
                e.stopPropagation();
            }, { passive: false });
        };

        const downloadImageFastView = (url) => {
            if (!url) return;
            url = fixCDNUrl(url);
            const fileName = url.split('/').pop().split('?')[0] || 'bunkr_image.jpg';

            console.log('[FastView] Starte Download (CDN-Fixed):', fileName);
            GM_download({
                url: url,
                name: fileName,
                saveAs: false,
                onerror: (err) => {
                    console.error("[FastView] Download Error:", err);
                }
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

                // Optimierung: UUID aus Thumbnail-src lesen und Token aus Cache holen.
                // Wenn der Token durch preloadSignTokensAround bereits vorgeladen wurde,
                // sparen wir uns den gesamten /f/-Page-Fetch (~3-7 Sekunden).
                const thumbImg = item.querySelector('img.grid-images_box-img');
                const thumbUrl = thumbImg ? thumbImg.src : null;
                if (thumbUrl) {
                    const uuid = extractUuidFromUrl(thumbUrl);
                    if (uuid) {
                        const cacheEntry = signTokenCache.get(uuid);
                        if (cacheEntry && !cacheEntry.pending && Date.now() < cacheEntry.exMs - 60_000) {
                            if (cacheEntry.signedUrl) {
                                // Volle URL bereits gecacht — sofort anzeigen
                                hiResSrc = cacheEntry.signedUrl;
                                console.log('[FastView] ⚡ Token-Cache-Treffer, kein Page-Fetch nötig');
                            } else if (cacheEntry.token && cacheEntry.ex) {
                                // Token vorgeladen, aber wir brauchen noch den echten cdn.cr-Host.
                                // Holen wir ihn schnell aus der /f/-Seite (nur fetch, kein Sign-Call).
                                console.log('[FastView] ⚡ Token vorgeladen, hole nur Host via Page-Fetch');
                                const response = await fetch(linkEl.href);
                                const text = await response.text();
                                const jsCDNMatch = text.match(/var\s+jsCDN\s*=\s*["']([^"']+)["']/);
                                if (jsCDNMatch) {
                                    const rawUrl = jsCDNMatch[1].split('\/').join('/');
                                    const orig = new URL(rawUrl);
                                    orig.searchParams.set('token', cacheEntry.token);
                                    orig.searchParams.set('ex', cacheEntry.ex);
                                    hiResSrc = orig.toString();
                                    signTokenCache.set(uuid, { signedUrl: hiResSrc, exMs: cacheEntry.exMs });
                                }
                            }
                        }
                    }
                }

                // Kein Cache-Treffer: normaler Weg — Page fetchen + Sign-API
                if (!hiResSrc) {
                    const response = await fetch(linkEl.href);
                    const text = await response.text();

                    const parser = new DOMParser();
                    const doc = parser.parseFromString(text, 'text/html');

                    // 1. Signed URL (neuer Bunkr-Flow seit ~Mai 2026)
                    hiResSrc = await extractSignedUrlFromHtml(text);

                    // 2. DOM-Fallback (alter Flow)
                    if (!hiResSrc) {
                        const hiResImgEl = doc.querySelector('figure img.z-20') ||
                            doc.querySelector('a.btn-seco-outline[href$=".jpg"], a.btn-seco-outline[href$=".png"]');
                        if (hiResImgEl) hiResSrc = hiResImgEl.src || hiResImgEl.href || null;
                    }
                }

                if (!hiResSrc) throw new Error("Originalbild konnte nicht gefunden werden.");

                const fullImg = Object.assign(document.createElement('img'), { src: hiResSrc });
                Object.assign(fullImg.style, {
                    maxWidth: '95vw', maxHeight: '95vh',
                    objectFit: 'contain', boxShadow: '0 0 20px rgba(0,0,0,0.5)',
                    borderRadius: '4px', cursor: 'pointer', title: 'Klick für Download'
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

        // Right-Click Handling
        document.addEventListener('mousedown', (e) => {
            if (e.button === 2) {
                const item = e.target.closest('.theItem');
                if (item && item.querySelector('.type-Image')) {
                    let startX = e.clientX;
                    let startY = e.clientY;

                    document.addEventListener('mouseup', function handleMouseUp(e2) {
                        const diffX = Math.abs(e2.clientX - startX);
                        const diffY = Math.abs(e2.clientY - startY);

                        if (diffX < 15 && diffY < 15) {
                            openMedia(item);
                        }
                        document.removeEventListener('mouseup', handleMouseUp);
                    });
                }
            }
        }, true);

        document.addEventListener('mouseup', (e) => {
            if (e.button === 2 && isRightClickHeld) {
                isRightClickHeld = false;

                const item = e.target.closest('.theItem');
                if (!item || !item.querySelector('.type-Image')) return;

                const diffX = Math.abs(e.clientX - startX);
                const diffY = Math.abs(e.clientY - startY);

                // Nur ausführen, wenn die Maus nicht signifikant bewegt wurde (< 15px)
                if (diffX < dragTolerance && diffY < dragTolerance) {
                    const now = Date.now();
                    if (now - lastClick >= cooldown) {
                        lastClick = now;
                        openMedia(item);
                    }
                }
            }
        }, true);

        document.addEventListener('contextmenu', (e) => {
            // Verhindert das Kontextmenü immer, WENN das Overlay offen ist
            if (zoomOverlay && zoomOverlay.style.opacity === '1') {
                e.preventDefault();
                return;
            }

            const item = e.target.closest('.theItem');
            if (!item || !item.querySelector('.type-Image')) return;

            const diffX = Math.abs(e.clientX - startX);
            const diffY = Math.abs(e.clientY - startY);

            // Verhindert das Kontextmenü auf der Seite NUR, wenn es ein statischer Klick war
            // Wenn man zieht (Drag), öffnet sich das Menü/ScrollAnywhere greift!
            if (diffX < dragTolerance && diffY < dragTolerance) {
                e.preventDefault();
            }
        }, true);

        document.addEventListener('click', e => {
            if (currentZoomed || (zoomOverlay && zoomOverlay.style.opacity === '1')) {
                e.preventDefault();
                e.stopPropagation();

                if (e.target === currentZoomed) {
                    downloadImageFastView(currentZoomed.src);
                }

                resetZoom();
            }
        }, true);

    })();

    // ============ GALLERY CAROUSEL INTEGRATION ============
    (function setupGalleryCarousel() {
        const checkGallery = () => {
            const galleryBtn = document.querySelector('#lunchGallery');
            if (!galleryBtn) {
                setTimeout(checkGallery, 500);
                return;
            }

            const newBtn = galleryBtn.cloneNode(true);
            galleryBtn.parentNode.replaceChild(newBtn, galleryBtn);

            newBtn.addEventListener('click', async (e) => {
                e.preventDefault();
                e.stopPropagation();

                createCarouselDOM();
                carouselState.isOpen = true;
                document.getElementById('carousel-wrapper').classList.add('active');

                // Zeige sofort Ladespinner während wir die komplette Liste holen
                const imageWrapper = document.querySelector('.carousel-image-wrapper');
                if (imageWrapper) imageWrapper.innerHTML = '<div class="carousel-loading"></div>';

                // Nur Bild-Extensions — Videos/Audio werden ignoriert
                const IMAGE_EXTENSIONS = new Set([
                    'jpg','jpeg','png','gif','webp','avif','bmp','tiff','tif','svg','heic','heif'
                ]);
                const isImageFile = name =>
                    IMAGE_EXTENSIONS.has(name.split('.').pop().toLowerCase());

                // Schritt 1: DOM scrapen → liefert die KORREKTE Reihenfolge (manuell sortiert)
                //             sowie thumbUrl für bereits geladene Einträge
                //             Nur .type-Image Einträge — Videos werden übersprungen
                const domItems = [];
                const domSlugs = new Set();
                document.querySelectorAll('.theItem').forEach(el => {
                    // Bunkr setzt .type-Image / .type-Video auf dem Item-Element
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

                // Schritt 2: Vollständige Liste via ?advanced=1 holen (ignoriert Infinite Scroll)
                //            Gibt Map<slug → item> zurück damit wir fehlende Items ergänzen können
                const allItemsBySlug = await fetchAllAlbumItemsMap();

                // Schritt 3: thumbUrl in DOM-Items aus albumFiles ergänzen (falls vorhanden)
                //            und fehlende Items (noch nicht per Scroll geladen) hinten anhängen
                let items = domItems;

                if (allItemsBySlug.size > 0) {
                    // Fehlende Items hinten anhängen — nur Bilder (Extension-Filter)
                    for (const [slug, item] of allItemsBySlug) {
                        if (!domSlugs.has(slug) && isImageFile(item.name)) {
                            items.push(item);
                        }
                    }
                    console.log(`[Carousel] ${domItems.length} aus DOM + ${items.length - domItems.length} aus albumFiles ergänzt = ${items.length} gesamt`);
                }

                // Letzter Fallback: nur DOM-Items (kein advanced=1 verfügbar)
                if (items.length === 0) {
                    alert('Keine Bilder gefunden');
                    closeCarousel();
                    return;
                }

                carouselState.items = items;
                carouselState.currentIndex = 0;
                carouselState.preloadCache.clear();
                loadImageAtIndex(0);
            });
        };

        // ============ VOLLSTÄNDIGE ALBUM-LISTE via ?advanced=1 ============
        // Gibt Map<slug → item> zurück damit der Aufrufer die DOM-Reihenfolge
        // beibehalten und nur fehlende Items ergänzen kann.
        async function fetchAllAlbumItemsMap() {
            const map = new Map();
            try {
                const albumUrl = location.href.split('?')[0] + '?advanced=1';
                console.log('[Carousel] Lade komplette Album-Liste:', albumUrl);

                const response = await fetch(albumUrl);
                if (!response.ok) throw new Error(`HTTP ${response.status}`);
                const html = await response.text();

                // window.albumFiles = [\n{...},\n{...}\n] aus dem HTML extrahieren
                const startMarker = 'window.albumFiles = [';
                const startIdx = html.indexOf(startMarker);
                if (startIdx === -1) throw new Error('window.albumFiles nicht gefunden');

                const arrayStart = startIdx + startMarker.length - 1; // auf "[" zeigen
                const endIdx = html.indexOf('];', arrayStart);
                if (endIdx === -1) throw new Error('window.albumFiles Ende nicht gefunden');

                const rawArray = html.slice(arrayStart, endIdx + 1);

                // Bunkr nutzt JS-Objekt-Syntax (unquoted keys), kein sauberes JSON.
                // Format: { id: 12345, original:'name.jpg', slug:'abc', size: 1234567 ... }
                const origin = location.origin;
                const entries = rawArray.split('\n},\n');

                for (const entry of entries) {
                    const nameMatch = entry.match(/\boriginal:\s*['"]?(.*?)['"]?\s*,/);
                    const slugMatch = entry.match(/\bslug:\s*['"]([^'"]+)['"]/);
                    const sizeMatch = entry.match(/\bsize:\s*(\d+)/);

                    if (!slugMatch) continue;

                    const slug = slugMatch[1];
                    const name = nameMatch
                        ? nameMatch[1].replace(/\\'/g, "'").replace(/\\"/g, '"').trim()
                        : slug;
                    const size = sizeMatch ? parseInt(sizeMatch[1], 10) : 0;

                    map.set(slug, {
                        name,
                        size,
                        pageUrl:     `${origin}/f/${slug}`,
                        thumbUrl:    null,
                        downloadUrl: null
                    });
                }

                console.log(`[Carousel] ✅ ${map.size} Einträge aus window.albumFiles geladen`);

            } catch (err) {
                console.warn('[Carousel] fetchAllAlbumItemsMap Fehler:', err);
            }
            return map;
        }

        checkGallery();
    })();

})();