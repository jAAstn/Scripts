// ==UserScript==
// @name         Image Tools (Hover Info + 1-Click Download)
// @namespace    miep
// @version      1.0.0
// @description  Bild-Info beim Hovern + 1-Click Download. Beide Features einzeln per URL/Domain deaktivierbar.
// @author       jAstn -> gemini -> deepseek -> Claude
// @icon         https://i.imgur.com/TohQdSE.png
// @match        https://rule34.xxx/*
// @match        *://coomer.st/*/user/*/post*
// @match        https://www.instagram.com/*
// @match        https://simpcity.cr/threads/*
// @match        https://bunkr.*/a/*
// @match        *://*.reddit.com/*
// @include      *://kemono.su/*
// @include      *://coomer.st/*
// @include      *://wallhaven.cc/*
// @include      /^(https?:\/\/)*jpg[1-9].*/
// @include      *://bunkr.*/*
// @include      *://i.redd.it/*
// @include      *://*reddit.com/*
// @include        *://*instagram.com/*
// @grant        GM_xmlhttpRequest
// @grant        GM_download
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @connect      *
// @noframes
// ==/UserScript==

(function () {
    'use strict';

    // ════════════════════════════════════════════════════════
    //  STORAGE HELPERS
    // ════════════════════════════════════════════════════════

    const STORAGE_KEY_RULES = 'imageTools_rules';

    /** @returns {{ url: string, disableHover: boolean, disableDownload: boolean }[]} */
    function getRules() {
        try {
            return JSON.parse(GM_getValue(STORAGE_KEY_RULES, '[]'));
        } catch {
            return [];
        }
    }

    function saveRules(rules) {
        GM_setValue(STORAGE_KEY_RULES, JSON.stringify(rules));
    }

    /**
     * Check if a feature is disabled for the current page URL.
     * Supports glob-style wildcards (*) at the end of a pattern.
     * @param {'hover'|'download'} feature
     */
    function isFeatureDisabled(feature) {
        const rules = getRules();
        const href = location.href;
        for (const rule of rules) {
            if (!rule.url) continue;
            const pattern = rule.url.trim();
            // Build a RegExp from the rule pattern:
            // Escape everything except * which becomes .*
            const escaped = pattern.replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*');
            try {
                if (new RegExp('^' + escaped + '$').test(href)) {
                    if (feature === 'hover' && rule.disableHover) return true;
                    if (feature === 'download' && rule.disableDownload) return true;
                }
            } catch {
                // invalid regex — skip
            }
        }
        return false;
    }

    // ════════════════════════════════════════════════════════
    //  SETTINGS PANEL UI
    // ════════════════════════════════════════════════════════

    function createSettingsPanel() {
        // ── Fonts ──
        const fontLink = document.createElement('link');
        fontLink.rel = 'stylesheet';
        fontLink.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&display=swap';
        document.head.appendChild(fontLink);

        // ── Overlay backdrop ──
        const backdrop = document.createElement('div');
        Object.assign(backdrop.style, {
            position: 'fixed', inset: '0',
            background: 'rgba(0,0,0,0.72)',
            backdropFilter: 'blur(3px)',
            zIndex: '2147483646',
            display: 'none',
            alignItems: 'center',
            justifyContent: 'center',
        });

        // ── Panel ──
        const panel = document.createElement('div');
        Object.assign(panel.style, {
            fontFamily: "'IBM Plex Mono', monospace",
            background: '#0d0d0d',
            border: '1px solid #2a2a2a',
            borderRadius: '10px',
            width: '640px',
            maxWidth: '96vw',
            maxHeight: '85vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden',
            boxShadow: '0 24px 80px rgba(0,0,0,0.9)',
            color: '#e0e0e0',
        });

        // ── Header ──
        const header = document.createElement('div');
        Object.assign(header.style, {
            padding: '16px 20px',
            borderBottom: '1px solid #1e1e1e',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            background: '#111',
            flexShrink: '0',
        });
        const title = document.createElement('span');
        title.textContent = '⚙ Image Tools — URL-Regeln';
        Object.assign(title.style, { fontSize: '13px', fontWeight: '600', color: '#00ff88', letterSpacing: '0.05em' });
        const closeBtn = document.createElement('button');
        closeBtn.textContent = '✕';
        Object.assign(closeBtn.style, {
            background: 'none', border: 'none', color: '#666',
            cursor: 'pointer', fontSize: '16px', padding: '0 4px',
            transition: 'color 0.15s',
        });
        closeBtn.onmouseenter = () => closeBtn.style.color = '#fff';
        closeBtn.onmouseleave = () => closeBtn.style.color = '#666';
        closeBtn.onclick = () => { backdrop.style.display = 'none'; };
        header.appendChild(title);
        header.appendChild(closeBtn);

        // ── Description ──
        const desc = document.createElement('p');
        desc.innerHTML = 'Trage URL-Muster ein (Wildcards <code style="color:#f9a825">*</code> erlaubt).<br>Beispiel: <code style="color:#7cb9f4">https://rule34.xxx/index.php?page=favorites*</code>';
        Object.assign(desc.style, {
            margin: '0', padding: '12px 20px',
            fontSize: '11px', color: '#888',
            background: '#0d0d0d',
            borderBottom: '1px solid #1a1a1a',
            lineHeight: '1.7',
            flexShrink: '0',
        });

        // ── Column headers ──
        const colHeaders = document.createElement('div');
        Object.assign(colHeaders.style, {
            display: 'grid',
            gridTemplateColumns: '1fr 110px 110px 36px',
            gap: '8px',
            padding: '8px 20px',
            fontSize: '10px',
            color: '#555',
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            borderBottom: '1px solid #1a1a1a',
            flexShrink: '0',
            background: '#0a0a0a',
        });
        ['URL-Muster', 'Hover Info', '1-Click DL', ''].forEach(t => {
            const c = document.createElement('span');
            c.textContent = t;
            if (t === 'Hover Info') c.style.textAlign = 'center';
            if (t === '1-Click DL') c.style.textAlign = 'center';
            colHeaders.appendChild(c);
        });

        // ── Rules list ──
        const rulesList = document.createElement('div');
        Object.assign(rulesList.style, {
            overflowY: 'auto',
            flex: '1',
            padding: '8px 20px',
        });

        // ── Footer (add button) ──
        const footer = document.createElement('div');
        Object.assign(footer.style, {
            padding: '12px 20px',
            borderTop: '1px solid #1e1e1e',
            display: 'flex',
            gap: '8px',
            background: '#0a0a0a',
            flexShrink: '0',
        });

        const addBtn = document.createElement('button');
        addBtn.textContent = '+ Aktuelle URL als Regel hinzufügen';
        Object.assign(addBtn.style, {
            fontFamily: "'IBM Plex Mono', monospace",
            background: '#00ff88', color: '#000',
            border: 'none', borderRadius: '5px',
            padding: '8px 14px', fontSize: '11px',
            fontWeight: '600', cursor: 'pointer',
            transition: 'background 0.15s',
        });
        addBtn.onmouseenter = () => addBtn.style.background = '#00cc6a';
        addBtn.onmouseleave = () => addBtn.style.background = '#00ff88';

        const addBlankBtn = document.createElement('button');
        addBlankBtn.textContent = '+ Leer';
        Object.assign(addBlankBtn.style, {
            fontFamily: "'IBM Plex Mono', monospace",
            background: '#1e1e1e', color: '#aaa',
            border: '1px solid #333', borderRadius: '5px',
            padding: '8px 12px', fontSize: '11px',
            cursor: 'pointer', transition: 'background 0.15s',
        });
        addBlankBtn.onmouseenter = () => addBlankBtn.style.background = '#2a2a2a';
        addBlankBtn.onmouseleave = () => addBlankBtn.style.background = '#1e1e1e';

        footer.appendChild(addBtn);
        footer.appendChild(addBlankBtn);

        // ── Render rules ──
        function renderRules() {
            rulesList.innerHTML = '';
            const rules = getRules();
            if (rules.length === 0) {
                const empty = document.createElement('div');
                empty.textContent = 'Keine Regeln. Klicke unten, um eine hinzuzufügen.';
                Object.assign(empty.style, { color: '#444', fontSize: '12px', padding: '20px 0', textAlign: 'center' });
                rulesList.appendChild(empty);
                return;
            }
            rules.forEach((rule, idx) => {
                const row = document.createElement('div');
                Object.assign(row.style, {
                    display: 'grid',
                    gridTemplateColumns: '1fr 110px 110px 36px',
                    gap: '8px',
                    alignItems: 'center',
                    padding: '6px 0',
                    borderBottom: '1px solid #181818',
                });

                // URL input
                const urlInput = document.createElement('input');
                urlInput.type = 'text';
                urlInput.value = rule.url;
                urlInput.placeholder = 'https://example.com/*';
                Object.assign(urlInput.style, {
                    fontFamily: "'IBM Plex Mono', monospace",
                    background: '#161616',
                    border: '1px solid #2a2a2a',
                    borderRadius: '4px',
                    color: '#d0d0d0',
                    fontSize: '11px',
                    padding: '5px 8px',
                    width: '100%',
                    boxSizing: 'border-box',
                    outline: 'none',
                });
                urlInput.onfocus = () => urlInput.style.borderColor = '#00ff88';
                urlInput.onblur = () => {
                    urlInput.style.borderColor = '#2a2a2a';
                    const rules = getRules();
                    rules[idx].url = urlInput.value;
                    saveRules(rules);
                };

                // Toggle factory
                function makeToggle(label, checked, onChange) {
                    const wrap = document.createElement('div');
                    Object.assign(wrap.style, { display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '3px' });

                    const track = document.createElement('div');
                    const isOn = !checked; // "checked" means DISABLED, so green = feature active = NOT disabled
                    Object.assign(track.style, {
                        width: '38px', height: '20px',
                        borderRadius: '10px',
                        background: checked ? '#3a0a0a' : '#003a1e',
                        border: checked ? '1px solid #7a1a1a' : '1px solid #00aa55',
                        cursor: 'pointer',
                        position: 'relative',
                        transition: 'background 0.2s, border 0.2s',
                    });
                    const knob = document.createElement('div');
                    Object.assign(knob.style, {
                        position: 'absolute',
                        top: '2px',
                        left: checked ? '2px' : '18px',
                        width: '14px', height: '14px',
                        borderRadius: '50%',
                        background: checked ? '#cc2222' : '#00ff88',
                        transition: 'left 0.2s, background 0.2s',
                    });
                    track.appendChild(knob);

                    const lbl = document.createElement('span');
                    lbl.textContent = checked ? 'AUS' : 'AN';
                    Object.assign(lbl.style, { fontSize: '9px', color: checked ? '#cc2222' : '#00ff88', letterSpacing: '0.06em' });

                    track.onclick = () => {
                        const newDisabled = !checked;
                        checked = newDisabled;
                        // update visuals
                        track.style.background = checked ? '#3a0a0a' : '#003a1e';
                        track.style.border = checked ? '1px solid #7a1a1a' : '1px solid #00aa55';
                        knob.style.left = checked ? '2px' : '18px';
                        knob.style.background = checked ? '#cc2222' : '#00ff88';
                        lbl.textContent = checked ? 'AUS' : 'AN';
                        lbl.style.color = checked ? '#cc2222' : '#00ff88';
                        onChange(newDisabled);
                    };

                    wrap.appendChild(track);
                    wrap.appendChild(lbl);
                    return wrap;
                }

                const hoverToggle = makeToggle('Hover', rule.disableHover, (disabled) => {
                    const rules = getRules();
                    rules[idx].disableHover = disabled;
                    saveRules(rules);
                });

                const dlToggle = makeToggle('Download', rule.disableDownload, (disabled) => {
                    const rules = getRules();
                    rules[idx].disableDownload = disabled;
                    saveRules(rules);
                });

                // Delete button
                const delBtn = document.createElement('button');
                delBtn.textContent = '✕';
                Object.assign(delBtn.style, {
                    background: 'none', border: '1px solid #2a2a2a',
                    color: '#555', cursor: 'pointer',
                    borderRadius: '4px', fontSize: '12px',
                    width: '28px', height: '28px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.15s',
                });
                delBtn.onmouseenter = () => { delBtn.style.color = '#ff4444'; delBtn.style.borderColor = '#ff4444'; };
                delBtn.onmouseleave = () => { delBtn.style.color = '#555'; delBtn.style.borderColor = '#2a2a2a'; };
                delBtn.onclick = () => {
                    const rules = getRules();
                    rules.splice(idx, 1);
                    saveRules(rules);
                    renderRules();
                };

                row.appendChild(urlInput);
                row.appendChild(hoverToggle);
                row.appendChild(dlToggle);
                row.appendChild(delBtn);
                rulesList.appendChild(row);
            });
        }

        addBtn.onclick = () => {
            const rules = getRules();
            rules.push({ url: location.href, disableHover: false, disableDownload: false });
            saveRules(rules);
            renderRules();
        };
        addBlankBtn.onclick = () => {
            const rules = getRules();
            rules.push({ url: '', disableHover: false, disableDownload: false });
            saveRules(rules);
            renderRules();
        };

        panel.appendChild(header);
        panel.appendChild(desc);
        panel.appendChild(colHeaders);
        panel.appendChild(rulesList);
        panel.appendChild(footer);
        backdrop.appendChild(panel);
        document.body.appendChild(backdrop);

        // Close on backdrop click
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) backdrop.style.display = 'none';
        });

        return {
            open() {
                renderRules();
                backdrop.style.display = 'flex';
            }
        };
    }

    const settingsPanel = createSettingsPanel();

    GM_registerMenuCommand('⚙ Image Tools — Einstellungen öffnen', () => settingsPanel.open());
    GM_registerMenuCommand(`Einheit umschalten (aktuell: ${GM_getValue('unitSystem', 'IEC')})`, () => {
        const newUnit = GM_getValue('unitSystem', 'IEC') === 'IEC' ? 'SI' : 'IEC';
        GM_setValue('unitSystem', newUnit);
        alert(`Einheit geändert zu: ${newUnit === 'IEC' ? 'MiB/KiB' : 'MB/KB'}`);
    });

    // ════════════════════════════════════════════════════════
    //  SHARED UTILITIES
    // ════════════════════════════════════════════════════════

    class HttpError extends Error {
        constructor(verb, response) {
            super(`HTTP request ${verb}.`, { cause: response });
        }
    }

    const lineSeparator = '\r\n';
    const headerSeparator = ': ';

    function parseHeaders(headersString) {
        return headersString.split(lineSeparator).reduce((acc, line) => {
            const pivot = line.indexOf(headerSeparator);
            if (pivot === -1) return acc;
            const name = line.slice(0, pivot).trim().toLowerCase();
            const value = line.slice(pivot + headerSeparator.length).trim();
            acc[name] = value;
            return acc;
        }, {});
    }

    function filterFilename(name) {
        const match = /^.+\.(?:jpe?g|png|webp)$/iu.exec(name)?.[0];
        return match?.replace(/\.webp$/i, '.jpeg');
    }

    function readFilenameFromURL(url) {
        const branch = url.pathname;
        const leaf = branch.slice(branch.lastIndexOf('/') + 1);
        return filterFilename(leaf);
    }

    function sleep(millis) {
        return new Promise(resolve => setTimeout(resolve, millis));
    }

    // ════════════════════════════════════════════════════════
    //  MODULE A — HOVER INFO
    // ════════════════════════════════════════════════════════

    (function initHoverInfo() {
        // ── Konfiguration ──
        let MIN_WIDTH = 400;
        let MIN_HEIGHT = 800;
        const CACHE_MAX_SIZE = 200;
        const DIMENSION_CACHE_MAX_SIZE = 100;
        const OVERLAY_OFFSET_X = 8;
        const OVERLAY_OFFSET_Y = 8;

        const domainSpecificSettings = {
            'rule34':    { width: 400, height: 800 },
            'bunkr':     { width: 400, height: 600 },
            'instagram': { width: 500, height: 1000 },
            'coomer':    { width: 400, height: 1000 },
            'simpcity':  { width: 501, height: 501 },
            'reddit':    { width: 400, height: 600 },
            'default':   { width: 400, height: 800 },
        };

        const setMinDimensionsForDomain = () => {
            const host = window.location.hostname;
            for (const [domain, settings] of Object.entries(domainSpecificSettings)) {
                if (host.includes(domain)) {
                    MIN_WIDTH = settings.width;
                    MIN_HEIGHT = settings.height;
                    return;
                }
            }
            MIN_WIDTH = domainSpecificSettings.default.width;
            MIN_HEIGHT = domainSpecificSettings.default.height;
        };
        setMinDimensionsForDomain();

        // ── Overlay ──
        const imageInfoDiv = document.createElement('div');
        imageInfoDiv.id = 'web-image-info';
        Object.assign(imageInfoDiv.style, {
            position: 'fixed',
            backgroundColor: 'rgba(0,0,0,0.85)',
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
            border: '1px solid rgba(255,255,255,0.2)',
        });
        document.body.appendChild(imageInfoDiv);

        const styleOverride = document.createElement('style');
        styleOverride.textContent = `
            #web-image-info {
                color: rgb(0,255,0) !important;
                background-color: rgba(0,0,0,0.85) !important;
                --darkreader-inline-color: unset !important;
                --darkreader-inline-bgcolor: unset !important;
            }
            #web-image-info.warning {
                color: rgb(255,0,0) !important;
                --darkreader-inline-color: unset !important;
            }
        `;
        document.head.appendChild(styleOverride);

        // ── Caches ──
        const imageCache = new Map();
        const cacheOrder = [];
        const dimensionCache = new Map();
        const dimensionCacheOrder = [];

        function addToCache(url, size) {
            if (imageCache.has(url)) {
                cacheOrder.splice(cacheOrder.indexOf(url), 1);
            } else if (imageCache.size >= CACHE_MAX_SIZE) {
                imageCache.delete(cacheOrder.shift());
            }
            cacheOrder.push(url);
            imageCache.set(url, { size, timestamp: Date.now() });
        }

        function addToDimensionCache(url, dimensions) {
            if (dimensionCache.has(url)) {
                dimensionCacheOrder.splice(dimensionCacheOrder.indexOf(url), 1);
            } else if (dimensionCache.size >= DIMENSION_CACHE_MAX_SIZE) {
                dimensionCache.delete(dimensionCacheOrder.shift());
            }
            dimensionCacheOrder.push(url);
            dimensionCache.set(url, dimensions);
        }

        // ── Helpers ──
        let currentInfo = '';
        let currentImageRect = null;

        const getFileType = (url) => {
            const match = url.match(/\.(png|jpg|jpeg|gif|webp|svg|ico)(?:\?|$)/i);
            return match ? match[1].toUpperCase() : (url.includes('data:image/') ? 'DATA-URI' : 'Unknown');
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

        const getFileSizeOfURL = (url, callback) => {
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
            GM_xmlhttpRequest({
                method: 'HEAD',
                url,
                timeout: 3000,
                onload(response) {
                    if (response.status >= 200 && response.status < 300) {
                        const cl = response.responseHeaders.match(/Content-Length:\s*(\d+)/i);
                        const size = cl ? parseInt(cl[1], 10) : 0;
                        if (size > 0) addToCache(url, size);
                        callback(null, size);
                    } else {
                        callback(new Error(`HTTP ${response.status}`));
                    }
                },
                onerror: (err) => callback(err),
                ontimeout: () => callback(new Error('Timeout')),
            });
        };

        const positionOverlay = (rect) => {
            imageInfoDiv.style.left = `${rect.left + OVERLAY_OFFSET_X}px`;
            imageInfoDiv.style.top = `${rect.top + OVERLAY_OFFSET_Y}px`;
        };

        const showImageInfo = (infoText, imageRect, isWarning) => {
            if (currentInfo !== infoText) {
                currentInfo = infoText;
                imageInfoDiv.textContent = infoText;
                imageInfoDiv.classList.toggle('warning', isWarning);
            }
            positionOverlay(imageRect);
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
                showImageInfo(`${warnIcon}${dimensions.width}×${dimensions.height} | ${fileType}${sizeText}`, imageRect, isWarning);
            });
        };

        const isNodeVisible = (node) => {
            if (!node || !node.isConnected) return false;
            const style = window.getComputedStyle(node);
            if (style.display === 'none' || style.visibility === 'hidden' || style.opacity === '0') return false;
            const rect = node.getBoundingClientRect();
            return rect.width > 0 && rect.height > 0;
        };

        // ── Lazy-load observer ──
        const lazyLoadObserver = new MutationObserver((mutations) => {
            for (const mutation of mutations) {
                for (const node of mutation.addedNodes) {
                    if (node.nodeType === 1) {
                        if (node.tagName === 'IMG') ensureImageLoaded(node);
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

        // ── Mouse move with throttle ──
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
                // ── Feature-Gate ──
                if (isFeatureDisabled('hover')) {
                    hideImageInfo();
                    return;
                }
                handleMouseMove(lastMouseEvent);
            });
        });

        function handleMouseMove(e) {
            const node = e.target;
            currentHoveredNode = node;
            const myRequestId = ++requestId;

            // Normal <img>
            if (node.tagName === 'IMG' && node.src) {
                if (!node.complete || node.naturalWidth === 0) {
                    node.addEventListener('load', () => {
                        if (myRequestId !== requestId || !isNodeVisible(node)) return;
                        showImageInfoOfURL(
                            { width: node.naturalWidth, height: node.naturalHeight },
                            node.src, node.getBoundingClientRect(),
                            () => myRequestId === requestId && isNodeVisible(node)
                        );
                    }, { once: true });
                    hideImageInfo();
                    return;
                }
                showImageInfoOfURL(
                    { width: node.naturalWidth, height: node.naturalHeight },
                    node.src, node.getBoundingClientRect(),
                    () => myRequestId === requestId && isNodeVisible(node)
                );
                return;
            }

            // CSS background
            const style = window.getComputedStyle(node);
            const bg = style.backgroundImage;
            if (bg && bg.startsWith('url')) {
                const match = bg.match(/url\(["']?([^"')]+)["']?\)/);
                if (match) {
                    const bgURL = match[1];
                    if (dimensionCache.has(bgURL)) {
                        showImageInfoOfURL(dimensionCache.get(bgURL), bgURL, node.getBoundingClientRect(),
                            () => myRequestId === requestId && isNodeVisible(node));
                        return;
                    }
                    const img = new Image();
                    img.onload = () => {
                        if (myRequestId !== requestId || !isNodeVisible(node)) return;
                        const dims = { width: img.width, height: img.height };
                        addToDimensionCache(bgURL, dims);
                        showImageInfoOfURL(dims, bgURL, node.getBoundingClientRect(),
                            () => myRequestId === requestId && isNodeVisible(node));
                    };
                    img.onerror = () => hideImageInfo();
                    img.src = bgURL;
                    return;
                }
            }

            // <picture>
            if (node.tagName === 'PICTURE' || node.closest?.('picture')) {
                const picture = node.tagName === 'PICTURE' ? node : node.closest('picture');
                const img = picture?.querySelector('img');
                if (img && img.src && img.complete) {
                    showImageInfoOfURL(
                        { width: img.naturalWidth, height: img.naturalHeight },
                        img.src, picture.getBoundingClientRect(),
                        () => myRequestId === requestId && isNodeVisible(picture)
                    );
                    return;
                }
            }

            hideImageInfo();
        }

        // ── Visibility observer ──
        let visibilityPending = false;
        new MutationObserver(() => {
            if (visibilityPending) return;
            visibilityPending = true;
            requestAnimationFrame(() => {
                visibilityPending = false;
                if (currentHoveredNode && !isNodeVisible(currentHoveredNode)) hideImageInfo();
            });
        }).observe(document.body, { attributes: true, attributeFilter: ['style', 'class'], subtree: true });

        // ── Dynamic gallery events ──
        ['coomerImagesLoaded', 'imagesUpdated', 'galleryReady'].forEach(eventName => {
            document.addEventListener(eventName, (e) => {
                const images = e.detail?.images || document.querySelectorAll('img');
                images.forEach(img => {
                    if (img.src && !imageCache.has(img.src)) getFileSizeOfURL(img.src, () => {});
                });
            });
        });

        // ── Scroll hide ──
        let scrollPending = false;
        window.addEventListener('scroll', () => {
            if (!currentImageRect || scrollPending) return;
            scrollPending = true;
            requestAnimationFrame(() => {
                scrollPending = false;
                if (!currentImageRect) return;
                if (currentImageRect.bottom < 0 || currentImageRect.top > window.innerHeight) hideImageInfo();
            });
        });
    })();

    // ════════════════════════════════════════════════════════
    //  MODULE B — 1-CLICK DOWNLOAD
    // ════════════════════════════════════════════════════════

    (function initDownload() {

        function gmXhrBlob(url) {
            return new Promise((resolve, reject) => {
                const fail = (verb) => (err) => reject(new HttpError(verb, err));
                GM_xmlhttpRequest({
                    url: url.href,
                    method: 'GET',
                    responseType: 'blob',
                    onload: resolve,
                    onabort: fail('aborted'),
                    ontimeout: fail('timed out'),
                    onerror: fail('failed'),
                });
            });
        }

        function gmDownload(url, name) {
            return new Promise((resolve, reject) => {
                const fail = (verb) => (err) => reject(new HttpError(verb, err));
                GM.download({
                    url: url.href,
                    name,
                    onload: () => resolve(),
                    onabort: fail('aborted'),
                    ontimeout: fail('timed out'),
                    onerror: fail('failed'),
                });
            });
        }

        async function queryFilename(url) {
            return new Promise((resolve) => {
                GM_xmlhttpRequest({
                    method: 'HEAD',
                    url: url.href,
                    timeout: 5000,
                    onload(response) {
                        const headers = parseHeaders(response.responseHeaders);
                        const disposition = headers['content-disposition'];
                        if (disposition) {
                            const serverName = /^(?:attachment|inline)\s*;\s*filename="([^"]+)"/iu.exec(disposition)?.[1];
                            if (serverName) { resolve(filterFilename(serverName)); return; }
                        }
                        resolve(undefined);
                    },
                    onerror: () => resolve(undefined),
                    ontimeout: () => resolve(undefined),
                });
            });
        }

        function nativeDownload(blob, filename) {
            const link = document.createElement('a');
            const objURL = URL.createObjectURL(blob);
            link.href = objURL;
            link.download = filename;
            document.body.appendChild(link);
            link.click();
            link.remove();
            // Defer revoke so browser has time to start the download
            setTimeout(() => URL.revokeObjectURL(objURL), 5000);
        }

        async function getImageHeight(url) {
            return new Promise((resolve) => {
                const img = new Image();
                img.onload = () => resolve(img.height);
                img.onerror = () => resolve(0);
                img.src = url.href;
            });
        }

        async function onImageClick(e) {
            if (e.target.nodeName !== 'IMG') return;

            // ── Feature-Gate ──
            if (isFeatureDisabled('download')) return;

            const imageElement = e.target;
            const url = new URL(imageElement.src, location.origin);
            const name = readFilenameFromURL(url) ?? await queryFilename(url);

            if (!name) {
                console.warn('[ImageTools] Could not determine filename for', url.href);
                return;
            }

            const height = await getImageHeight(url);
            const isR34 = location.href.includes('rule34.');

            if (height >= 1000) {
                // High-res: use GM.download directly (preserves original filename)
                const origOpacity = imageElement.style.opacity;
                imageElement.style.opacity = '0';
                try {
                    await Promise.all([gmDownload(url, name), sleep(100)]);
                } catch (err) {
                    console.error('[ImageTools] GM.download failed, falling back:', err);
                    const response = await gmXhrBlob(url);
                    nativeDownload(response.response, name);
                } finally {
                    imageElement.style.opacity = origOpacity;
                }
            } else {
                // Low-res on rule34: prefix with TopazAI_ and use blob download
                if (!isR34) return;
                const response = await gmXhrBlob(url);
                nativeDownload(response.response, 'TopazAI_' + name);
            }
        }

        document.body.addEventListener('click', (e) => onImageClick(e).catch(console.error));
    })();

})();