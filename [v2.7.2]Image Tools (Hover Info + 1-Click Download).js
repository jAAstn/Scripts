// ==UserScript==
// @name         Image Tools (Hover Info + 1-Click Download)
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2.7.2
// @description  Bildinformationen beim Hovern und 1-Klick-Download mit konfigurierbaren Domain-Regeln.
// @match        https://rule34.xxx/*
// @match        https://simpcity.cr/threads/*
// @match        https://wallhaven.cc/w/
// @match        https://i.redd.it/*
// @match        https://*.reddit.com/*
// @include      https://filester.*/d/*
// @include      /^(https?:\/\/)*bunkr.*/(a|f)/.*/
// @include      /^(https?:\/\/)*jpg[1-9].*/
// @noframes
// @tag          Eigene Scripts
// @grant        GM_xmlhttpRequest
// @grant        GM_download
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @connect      *
// @icon         https://i.imgur.com/CArQ2bK.png
// ==/UserScript==

(function () {
    'use strict';

    const CONFIG_KEY = 'imageTools_v3_config';
    const MAX_SIZE_CACHE = 200;
    const MAX_DIMENSION_CACHE = 100;
    const HEAD_TIMEOUT = 1500;
    const RANGE_TIMEOUT = 1500;

    // =========================================================
    // EINSTELLUNGEN
    // =========================================================

    const DEFAULT_SETTINGS = {
        rule34: {
            hover: true,
            download: true,
            width: 400,
            height: 800,
            ignoreThumbnails: true
        },

        bunkr: {
            hover: true,
            download: true,
            width: 400,
            height: 600,
            ignoreThumbnails: true
        },

        instagram: {
            hover: true,
            download: false,
            width: 500,
            height: 1000,
            ignoreThumbnails: true
        },

        filester: {
            hover: true,
            download: true,
            width: 400,
            height: 801,
            ignoreThumbnails: true
        },

        simpcity: {
            hover: true,
            download: true,
            width: 501,
            height: 501,
            ignoreThumbnails: true
        },

        reddit: {
            hover: true,
            download: true,
            width: 400,
            height: 600,
            ignoreThumbnails: true
        },

        // Für alle anderen Webseiten.
        // Für einen sichereren Betrieb beide Werte auf false setzen.
        default: {
            hover: true,
            download: true,
            width: 400,
            height: 800,
            ignoreThumbnails: true
        }
    };

    let currentSettings = null;

    function normalizeSettings(value, fallback = DEFAULT_SETTINGS.default) {
        const source = value && typeof value === 'object' ? value : {};

        return {
            hover: Boolean(source.hover ?? fallback.hover),
            download: Boolean(source.download ?? fallback.download),
            width: Math.max(0, Number.parseInt(source.width, 10) || fallback.width || 0),
            height: Math.max(0, Number.parseInt(source.height, 10) || fallback.height || 0),
            ignoreThumbnails: source.ignoreThumbnails !== false
        };
    }

    function readStoredConfig() {
        try {
            const value = GM_getValue(CONFIG_KEY, '{}');

            if (typeof value === 'object' && value !== null) {
                return value;
            }

            return JSON.parse(value || '{}') || {};
        } catch (error) {
            console.warn('[Image Tools] Ungültige Konfiguration:', error);
            return {};
        }
    }

    function getConfig() {
        const stored = readStoredConfig();
        const config = {};

        for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
            config[key] = normalizeSettings(value);
        }

        for (const [key, value] of Object.entries(stored)) {
            config[key] = normalizeSettings(value, config.default);
        }

        return config;
    }

    function saveConfig(config) {
        try {
            GM_setValue(CONFIG_KEY, JSON.stringify(config));
        } catch (error) {
            console.error('[Image Tools] Konfiguration konnte nicht gespeichert werden:', error);
        }
    }

    function escapeRegex(value) {
        return value.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
    }

    function patternToRegex(pattern) {
        const escaped = escapeRegex(pattern).replace(/\*/g, '.*');
        return new RegExp(`^${escaped}$`, 'i');
    }

    function matchesRule(rule, pageUrl, pageHost) {
        if (!rule || rule === 'default') {
            return false;
        }

        // Benutzerdefinierter regulärer Ausdruck:
        // regex:reddit\\.com\\/r\\/test
        if (rule.startsWith('regex:')) {
            try {
                return new RegExp(rule.slice(6), 'i').test(pageUrl);
            } catch (error) {
                console.warn('[Image Tools] Ungültiger Regex:', rule);
                return false;
            }
        }

        // URL-Regel, z. B.:
        // https://example.com/gallery/*
        if (rule.includes('/') || rule.includes('*') || rule.includes('?')) {
            try {
                return patternToRegex(rule).test(pageUrl);
            } catch (error) {
                console.warn('[Image Tools] Ungültige URL-Regel:', rule);
                return false;
            }
        }

        // Legacy-Regeln wie "reddit" oder "rule34".
        // Regeln mit Punkt werden als Domain/Subdomain behandelt.
        if (rule.includes('.')) {
            return pageHost === rule || pageHost.endsWith(`.${rule}`);
        }

        return pageHost.includes(rule.toLowerCase());
    }

    function getSettingsForCurrentPage() {
        const config = getConfig();
        const pageUrl = location.href;
        const pageHost = location.hostname.toLowerCase();

        const rules = Object.entries(config)
        .filter(([key]) => key !== 'default');

        // URL- und Regex-Regeln haben Priorität.
        const urlRules = rules
        .filter(([key]) =>
                key.startsWith('regex:') ||
                key.includes('/') ||
                key.includes('*') ||
                key.includes('?')
               )
        .sort((a, b) => b[0].length - a[0].length);

        for (const [rule, settings] of urlRules) {
            if (matchesRule(rule, pageUrl, pageHost)) {
                return normalizeSettings(settings);
            }
        }

        // Danach Hostnamen-Regeln.
        const hostRules = rules
        .filter(([key]) =>
                !key.startsWith('regex:') &&
                !key.includes('/') &&
                !key.includes('*') &&
                !key.includes('?')
               )
        .sort((a, b) => b[0].length - a[0].length);

        for (const [rule, settings] of hostRules) {
            if (matchesRule(rule, pageUrl, pageHost)) {
                return normalizeSettings(settings);
            }
        }

        return normalizeSettings(config.default);
    }

    function reloadSettings() {
        currentSettings = getSettingsForCurrentPage();
    }

    reloadSettings();

    // =========================================================
    // SETTINGS-PANEL
    // =========================================================

    function whenBodyReady(callback) {
        if (document.body) {
            callback();
            return;
        }

        document.addEventListener('DOMContentLoaded', callback, { once: true });
    }

    function createSettingsPanel() {
        whenBodyReady(() => {
            if (document.getElementById('image-tools-backdrop')) {
                return;
            }

            const backdrop = document.createElement('div');
            backdrop.id = 'image-tools-backdrop';

            Object.assign(backdrop.style, {
                position: 'fixed',
                inset: '0',
                zIndex: '2147483646',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                padding: '16px',
                background: 'rgba(0, 0, 0, 0.78)',
                backdropFilter: 'blur(4px)'
            });

            const panel = document.createElement('div');

            Object.assign(panel.style, {
                width: '900px',
                maxWidth: '100%',
                maxHeight: '90vh',
                display: 'flex',
                flexDirection: 'column',
                overflow: 'hidden',
                color: '#e0e0e0',
                background: '#0a0a0a',
                border: '1px solid #252525',
                borderRadius: '12px',
                boxShadow: '0 20px 60px rgba(0,0,0,.8)',
                fontFamily: "'IBM Plex Mono', monospace"
            });

            const header = document.createElement('div');

            Object.assign(header.style, {
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '16px 20px',
                background: '#111',
                borderBottom: '1px solid #1c1c1c'
            });

            const title = document.createElement('strong');
            title.textContent = '⚙ Image Tools — Domain-Konfiguration';

            Object.assign(title.style, {
                color: '#00ff88',
                fontSize: '14px'
            });

            const closeButton = document.createElement('button');
            closeButton.type = 'button';
            closeButton.textContent = '✕';

            Object.assign(closeButton.style, {
                color: '#777',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontSize: '18px'
            });

            closeButton.addEventListener('click', () => backdrop.remove());

            header.append(title, closeButton);

            const description = document.createElement('div');
            description.textContent =
                'Regeln können Hostnamen, URL-Muster oder regex:... enthalten. ' +
                'URL-Muster unterstützen * als Wildcard. Neue Regeln greifen sofort.';

            Object.assign(description.style, {
                padding: '12px 20px',
                color: '#888',
                fontSize: '11px',
                lineHeight: '1.6',
                borderBottom: '1px solid #151515'
            });

            const scrollWrapper = document.createElement('div');

            Object.assign(scrollWrapper.style, {
                overflow: 'auto',
                flex: '1'
            });

            const table = document.createElement('div');
            table.style.minWidth = '760px';

            const headerRow = createGridRow();

            [
                'Domain / Regel',
                'Hover',
                'Download',
                'Thumbs ignorieren',
                'Min. Breite',
                'Min. Höhe',
                ''
            ].forEach((text, index) => {
                const cell = document.createElement('span');
                cell.textContent = text;

                if (index > 0) {
                    cell.style.textAlign = 'center';
                }

                headerRow.appendChild(cell);
            });

            Object.assign(headerRow.style, {
                padding: '10px 20px',
                color: '#666',
                fontSize: '10px',
                textTransform: 'uppercase',
                background: '#050505',
                borderBottom: '1px solid #151515'
            });

            const rulesContainer = document.createElement('div');
            rulesContainer.style.padding = '10px 20px';

            const footer = document.createElement('div');

            Object.assign(footer.style, {
                display: 'flex',
                gap: '10px',
                padding: '12px 20px',
                background: '#111',
                borderTop: '1px solid #1c1c1c'
            });

            const addButton = document.createElement('button');
            addButton.type = 'button';
            addButton.textContent = '+ Neue Regel';

            Object.assign(addButton.style, {
                padding: '8px 16px',
                color: '#000',
                background: '#00ff88',
                border: 'none',
                borderRadius: '6px',
                cursor: 'pointer',
                fontFamily: 'inherit',
                fontWeight: 'bold'
            });

            footer.appendChild(addButton);

            function createGridRow() {
                const row = document.createElement('div');

                Object.assign(row.style, {
                    display: 'grid',
                    gridTemplateColumns: 'minmax(220px, 2fr) 80px 90px 110px 90px 90px 45px',
                    gap: '10px',
                    alignItems: 'center'
                });

                return row;
            }

            function readUiConfig() {
                const stored = readStoredConfig();
                const config = {};

                for (const [key, value] of Object.entries(DEFAULT_SETTINGS)) {
                    config[key] = normalizeSettings(value);
                }

                for (const [key, value] of Object.entries(stored)) {
                    config[key] = normalizeSettings(value, config.default);
                }

                return config;
            }

            function updateConfig(mutator) {
                const config = readUiConfig();
                mutator(config);
                saveConfig(config);
                reloadSettings();
                renderRules();
            }

            function createToggle(active, callback, titleText) {
                const button = document.createElement('button');
                button.type = 'button';
                button.title = titleText;
                button.setAttribute('aria-pressed', String(active));

                Object.assign(button.style, {
                    width: '42px',
                    height: '22px',
                    margin: 'auto',
                    padding: '0',
                    position: 'relative',
                    cursor: 'pointer',
                    borderRadius: '12px',
                    border: active ? '1px solid #00aa55' : '1px solid #7a1a1a',
                    background: active ? '#003a1e' : '#3a0a0a'
                });

                const knob = document.createElement('span');

                Object.assign(knob.style, {
                    position: 'absolute',
                    top: '3px',
                    left: active ? '21px' : '3px',
                    width: '14px',
                    height: '14px',
                    borderRadius: '50%',
                    background: active ? '#00ff88' : '#cc2222',
                    transition: 'left .15s'
                });

                button.appendChild(knob);
                button.addEventListener('click', callback);

                return button;
            }

            function createNumberInput(value, domainKey, field) {
                const input = document.createElement('input');
                input.type = 'number';
                input.min = '0';
                input.step = '1';
                input.value = String(value);

                Object.assign(input.style, {
                    width: '100%',
                    boxSizing: 'border-box',
                    padding: '5px',
                    color: '#fff',
                    background: '#141414',
                    border: '1px solid #292929',
                    borderRadius: '4px',
                    fontFamily: 'inherit'
                });

                input.addEventListener('change', () => {
                    const number = Math.max(0, Number.parseInt(input.value, 10) || 0);

                    updateConfig(config => {
                        config[domainKey][field] = number;
                    });
                });

                return input;
            }

            function renderRules() {
                rulesContainer.textContent = '';

                const config = readUiConfig();

                for (const [domainKey, settings] of Object.entries(config)) {
                    const row = createGridRow();

                    Object.assign(row.style, {
                        padding: '8px 0',
                        borderBottom: '1px solid #141414'
                    });

                    if (domainKey === 'default') {
                        const label = document.createElement('span');
                        label.textContent = 'Standard (alle anderen Seiten)';

                        Object.assign(label.style, {
                            color: '#999',
                            fontStyle: 'italic',
                            fontSize: '12px'
                        });

                        row.appendChild(label);
                    } else {
                        const ruleInput = document.createElement('input');
                        ruleInput.type = 'text';
                        ruleInput.value = domainKey;
                        ruleInput.title = 'Hostname, URL-Muster oder regex:...';

                        Object.assign(ruleInput.style, {
                            width: '100%',
                            boxSizing: 'border-box',
                            padding: '5px 8px',
                            color: '#fff',
                            background: '#141414',
                            border: '1px solid #292929',
                            borderRadius: '4px',
                            fontFamily: 'inherit'
                        });

                        ruleInput.addEventListener('change', () => {
                            const newKey = ruleInput.value.trim();

                            if (!newKey || newKey === domainKey) {
                                return;
                            }

                            updateConfig(config => {
                                if (config[newKey]) {
                                    alert(`Die Regel "${newKey}" existiert bereits.`);
                                    return;
                                }

                                config[newKey] = config[domainKey];
                                delete config[domainKey];
                            });
                        });

                        row.appendChild(ruleInput);
                    }

                    row.appendChild(createToggle(
                        settings.hover,
                        () => updateConfig(config => {
                            config[domainKey].hover = !settings.hover;
                        }),
                        'Hover-Information aktivieren/deaktivieren'
                    ));

                    row.appendChild(createToggle(
                        settings.download,
                        () => updateConfig(config => {
                            config[domainKey].download = !settings.download;
                        }),
                        '1-Klick-Download aktivieren/deaktivieren'
                    ));

                    row.appendChild(createToggle(
                        settings.ignoreThumbnails,
                        () => updateConfig(config => {
                            config[domainKey].ignoreThumbnails = !settings.ignoreThumbnails;
                        }),
                        'Vorschaubilder ignorieren'
                    ));

                    row.appendChild(createNumberInput(
                        settings.width,
                        domainKey,
                        'width'
                    ));

                    row.appendChild(createNumberInput(
                        settings.height,
                        domainKey,
                        'height'
                    ));

                    const deleteButton = document.createElement('button');
                    deleteButton.type = 'button';
                    deleteButton.textContent = '✕';

                    Object.assign(deleteButton.style, {
                        color: domainKey === 'default' ? '#333' : '#777',
                        background: 'none',
                        border: 'none',
                        cursor: domainKey === 'default' ? 'default' : 'pointer',
                        fontSize: '15px'
                    });

                    if (domainKey !== 'default') {
                        deleteButton.addEventListener('click', () => {
                            updateConfig(config => {
                                delete config[domainKey];
                            });
                        });
                    }

                    row.appendChild(deleteButton);
                    rulesContainer.appendChild(row);
                }
            }

            addButton.addEventListener('click', () => {
                updateConfig(config => {
                    let index = 1;
                    let key = 'neue-regel';

                    while (config[key]) {
                        key = `neue-regel-${index++}`;
                    }

                    config[key] = {
                        hover: true,
                        download: true,
                        width: 400,
                        height: 800,
                        ignoreThumbnails: true
                    };
                });
            });

            backdrop.addEventListener('click', event => {
                if (event.target === backdrop) {
                    backdrop.remove();
                }
            });

            table.append(headerRow, rulesContainer);
            scrollWrapper.appendChild(table);
            panel.append(header, description, scrollWrapper, footer);
            backdrop.appendChild(panel);
            document.body.appendChild(backdrop);

            renderRules();
        });
    }

    GM_registerMenuCommand(
        '⚙ Image Tools — Einstellungen öffnen',
        createSettingsPanel
    );

    // =========================================================
    // CACHE
    // =========================================================

    const sizeCache = new Map();
    const sizeCacheOrder = [];
    const pendingSizeRequests = new Map();

    const dimensionCache = new Map();
    const dimensionCacheOrder = [];

    function cacheSet(map, order, key, value, maxSize) {
        if (map.has(key)) {
            const index = order.indexOf(key);

            if (index >= 0) {
                order.splice(index, 1);
            }
        } else if (map.size >= maxSize) {
            const oldest = order.shift();

            if (oldest !== undefined) {
                map.delete(oldest);
            }
        }

        order.push(key);
        map.set(key, value);
    }

    // =========================================================
    // BILD- UND THUMBNAIL-ERKENNUNG
    // =========================================================

    function getFileType(url) {
        if (!url) {
            return 'Unknown';
        }

        if (url.startsWith('data:image/')) {
            return 'DATA-URI';
        }

        try {
            const path = new URL(url, location.href).pathname;
            const match = path.match(
                /\.(png|jpe?g|gif|webp|avif|svg|ico|bmp)$/i
            );

            return match ? match[1].toUpperCase() : 'Unknown';
        } catch {
            return 'Unknown';
        }
    }

    function isThumbnailUrl(url) {
        if (!url) {
            return false;
        }

        try {
            const path = new URL(url, location.href).pathname.toLowerCase();

            return (
                path.includes('/thumbnails/') ||
                path.includes('/thumbnail/') ||
                path.includes('/thumbs/') ||
                path.includes('/thumb/') ||
                /(^|\/)thumbnail[_\-.]/.test(path) ||
                /(^|\/)thumb[_\-.]/.test(path)
            );
        } catch {
            return false;
        }
    }

    const THUMBNAIL_SELECTORS = [
        'span.thumb',
        '.preview'
    ];

    function isThumbnailNode(node) {
        if (!node || node.nodeType !== 1) {
            return false;
        }

        return THUMBNAIL_SELECTORS.some(selector => {
            try {
                return node.matches(selector) || Boolean(node.closest(selector));
            } catch {
                return false;
            }
        });
    }

    function isThumbnail(url, node) {
        return isThumbnailUrl(url) || isThumbnailNode(node);
    }

    function isVideoElement(node) {
        if (!node || node.nodeType !== 1) {
            return false;
        }

        try {
            return Boolean(node.closest(
                'video, .plyr, #video-wrapper, #video-container, [class*="video-poster"]'
            ));
        } catch {
            return false;
        }
    }

    function getBackgroundUrl(node) {
        if (!node || node.nodeType !== 1) {
            return null;
        }

        const background = getComputedStyle(node).backgroundImage;

        if (!background || background === 'none') {
            return null;
        }

        const match = background.match(
            /url\(\s*(['"]?)(.*?)\1\s*\)/i
        );

        return match ? match[2] : null;
    }

    function getImageTarget(node, includeBackground = true) {
        if (!node || node.nodeType !== 1) {
            return null;
        }

        const image = node.closest('img');

        if (image) {
            return {
                node: image,
                url: image.currentSrc || image.src,
                type: 'img'
            };
        }

        const picture = node.closest('picture');

        if (picture) {
            const pictureImage = picture.querySelector('img');

            if (pictureImage) {
                return {
                    node: pictureImage,
                    url: pictureImage.currentSrc || pictureImage.src,
                    type: 'img'
                };
            }
        }

        if (includeBackground) {
            const backgroundUrl = getBackgroundUrl(node);

            if (backgroundUrl) {
                return {
                    node,
                    url: new URL(backgroundUrl, location.href).href,
                    type: 'background'
                };
            }
        }

        return null;
    }

    function isVisible(node) {
        if (!node || !node.isConnected) {
            return false;
        }

        const style = getComputedStyle(node);
        const rect = node.getBoundingClientRect();

        return (
            style.display !== 'none' &&
            style.visibility !== 'hidden' &&
            style.opacity !== '0' &&
            rect.width > 0 &&
            rect.height > 0
        );
    }

    // =========================================================
    // GRÖSSENABFRAGE
    // =========================================================

    function getHeader(headers, name) {
        if (!headers) {
            return null;
        }

        const expression = new RegExp(
            `(?:^|\\r?\\n)${name}:\\s*([^\\r\\n]*)`,
            'i'
        );

        return headers.match(expression)?.[1]?.trim() || null;
    }

    function getSizeFromHeaders(headers, status = 0) {
        const contentRange = getHeader(headers, 'Content-Range');
        const contentLength = getHeader(headers, 'Content-Length');

        if (contentRange) {
            const match = contentRange.match(/\/(\d+)\s*$/);

            if (match) {
                return Number.parseInt(match[1], 10);
            }
        }

        // Bei 206 ist Content-Length meistens nur die Größe des Teils,
        // nicht die Gesamtgröße.
        if (status !== 206 && contentLength) {
            return Number.parseInt(contentLength, 10) || 0;
        }

        return 0;
    }

    function getDataUriSize(url) {
        const payload = url.split(',')[1] || '';

        if (url.includes(';base64,')) {
            return Math.ceil(payload.length * 0.75);
        }

        try {
            return new Blob([decodeURIComponent(payload)]).size;
        } catch {
            return 0;
        }
    }

    function requestHeadSize(url) {
        return new Promise(resolve => {
            let settled = false;

            const finish = value => {
                if (settled) {
                    return;
                }

                settled = true;
                resolve(value || 0);
            };

            try {
                GM_xmlhttpRequest({
                    method: 'HEAD',
                    url,
                    timeout: HEAD_TIMEOUT,

                    onload(response) {
                        if (
                            response.status >= 200 &&
                            response.status < 300
                        ) {
                            finish(getSizeFromHeaders(
                                response.responseHeaders,
                                response.status
                            ));
                        } else {
                            finish(0);
                        }
                    },

                    onerror: () => finish(0),
                    ontimeout: () => finish(0),
                    onabort: () => finish(0)
                });
            } catch {
                finish(0);
            }
        });
    }

    function requestRangeSize(url) {
        return new Promise(resolve => {
            let settled = false;
            let request = null;

            const finish = value => {
                if (settled) {
                    return;
                }

                settled = true;
                resolve(value || 0);
            };

            const abortAfterHeaders = size => {
                if (size > 0) {
                    finish(size);

                    // Verhindert bei Servern, die Range ignorieren,
                    // möglichst das Laden der vollständigen Datei.
                    try {
                        request?.abort();
                    } catch {
                        // Bereits abgeschlossener Request.
                    }
                }
            };

            try {
                request = GM_xmlhttpRequest({
                    method: 'GET',
                    url,
                    headers: {
                        Range: 'bytes=0-0'
                    },
                    timeout: RANGE_TIMEOUT,

                    onreadystatechange(response) {
                        if (settled || response.readyState !== 2) {
                            return;
                        }

                        const size = getSizeFromHeaders(
                            response.responseHeaders,
                            response.status
                        );

                        abortAfterHeaders(size);
                    },

                    onload(response) {
                        if (settled) {
                            return;
                        }

                        finish(getSizeFromHeaders(
                            response.responseHeaders,
                            response.status
                        ));
                    },

                    onerror: () => finish(0),
                    ontimeout: () => finish(0),
                    onabort: () => finish(0)
                });
            } catch {
                finish(0);
            }
        });
    }

    function getFileSize(url) {
        if (!url) {
            return Promise.resolve(0);
        }

        if (sizeCache.has(url)) {
            return Promise.resolve(sizeCache.get(url));
        }

        if (url.startsWith('data:image/')) {
            const size = getDataUriSize(url);
            cacheSet(sizeCache, sizeCacheOrder, url, size, MAX_SIZE_CACHE);
            return Promise.resolve(size);
        }

        if (pendingSizeRequests.has(url)) {
            return pendingSizeRequests.get(url);
        }

        const request = (async () => {
            let size = await requestHeadSize(url);

            if (!size) {
                size = await requestRangeSize(url);
            }

            if (size > 0) {
                cacheSet(
                    sizeCache,
                    sizeCacheOrder,
                    url,
                    size,
                    MAX_SIZE_CACHE
                );
            }

            return size;
        })();

        pendingSizeRequests.set(url, request);

        request.finally(() => {
            pendingSizeRequests.delete(url);
        });

        return request;
    }

    function formatSize(bytes) {
        if (!bytes || bytes < 0) {
            return '';
        }

        if (bytes >= 1024 * 1024) {
            return ` ${(bytes / (1024 * 1024)).toFixed(1)} MB`;
        }

        if (bytes >= 1024) {
            return ` ${(bytes / 1024).toFixed(2)} KB`;
        }

        return ` ${bytes} B`;
    }

    // =========================================================
    // HOVER-INFORMATIONEN
    // =========================================================

    let infoElement = null;
    let activeTarget = null;
    let hoverToken = 0;
    let moveFramePending = false;
    let lastMouseEvent = null;

    // Pro Bild maximal ein Load-Listener.
    // Der Callback kann bei erneutem Hovern aktualisiert werden.
    const pendingImageLoads = new WeakMap();

    function ensureInfoElement() {
        if (infoElement || !document.body) {
            return;
        }

        infoElement = document.createElement('div');
        infoElement.id = 'web-image-info';

        Object.assign(infoElement.style, {
            position: 'fixed',
            zIndex: '2147483647',
            display: 'none',
            pointerEvents: 'none',
            padding: '6px 10px',
            color: '#00ff00',
            background: 'rgba(0, 0, 0, .88)',
            border: '1px solid rgba(255, 255, 255, .2)',
            borderRadius: '6px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, .3)',
            font: 'bold 12px monospace',
            whiteSpace: 'nowrap'
        });

        document.body.appendChild(infoElement);
    }

    function hideInfo() {
        activeTarget = null;

        if (infoElement) {
            infoElement.style.display = 'none';
        }
    }

    function showInfo(dimensions, url, target, token) {
        if (!infoElement || !isVisible(target)) {
            return;
        }

        if (
            currentSettings.ignoreThumbnails &&
            isThumbnail(url, target)
        ) {
            hideInfo();
            return;
        }

        if (
            dimensions.width < currentSettings.width ||
            dimensions.height < currentSettings.height
        ) {
            hideInfo();
            return;
        }

        const warning = dimensions.height < 1000;
        const warningIcon = warning ? '⚠️ ' : '';

        getFileSize(url)
            .catch(() => 0)
            .then(size => {
            if (
                token !== hoverToken ||
                !isVisible(target) ||
                !infoElement
            ) {
                return;
            }

            const rect = target.getBoundingClientRect();
            const type = getFileType(url);

            infoElement.textContent =
                `${warningIcon}${dimensions.width}×${dimensions.height}` +
                ` | ${type}${formatSize(size)}`;

            infoElement.style.color = warning ? '#ff3333' : '#00ff00';
            infoElement.style.left = `${rect.left + 8}px`;
            infoElement.style.top = `${rect.top + 8}px`;
            infoElement.style.display = 'block';

            activeTarget = target;
        });
    }

    function handleImageLoad(img, callback) {
        let entry = pendingImageLoads.get(img);

        if (!entry) {
            entry = {
                callback: null
            };

            entry.listener = () => {
                pendingImageLoads.delete(img);

                if (entry.callback) {
                    entry.callback();
                }
            };

            pendingImageLoads.set(img, entry);
            img.addEventListener('load', entry.listener, { once: true });
        }

        entry.callback = callback;
    }

    function processHover(event) {
        if (!currentSettings.hover) {
            hideInfo();
            return;
        }

        const target = event.target;

        if (!(target instanceof Element)) {
            hideInfo();
            return;
        }

        if (isVideoElement(target)) {
            hideInfo();
            return;
        }

        const imageData = getImageTarget(target, true);

        if (!imageData || !imageData.url) {
            hideInfo();
            return;
        }

        if (
            currentSettings.ignoreThumbnails &&
            isThumbnail(imageData.url, imageData.node)
        ) {
            hideInfo();
            return;
        }

        const token = ++hoverToken;
        const imageNode = imageData.node;

        const isStillValid = () =>
        token === hoverToken && isVisible(imageNode);

        if (imageData.type === 'img') {
            if (
                !imageNode.complete ||
                imageNode.naturalWidth <= 0
            ) {
                handleImageLoad(imageNode, () => {
                    const url = imageNode.currentSrc || imageNode.src;

                    if (!isStillValid() || !url) {
                        return;
                    }

                    showInfo(
                        {
                            width: imageNode.naturalWidth,
                            height: imageNode.naturalHeight
                        },
                        url,
                        imageNode,
                        token
                    );
                });

                hideInfo();
                return;
            }

            showInfo(
                {
                    width: imageNode.naturalWidth,
                    height: imageNode.naturalHeight
                },
                imageData.url,
                imageNode,
                token
            );

            return;
        }

        // CSS-background image.
        if (dimensionCache.has(imageData.url)) {
            showInfo(
                dimensionCache.get(imageData.url),
                imageData.url,
                imageData.node,
                token
            );

            return;
        }

        const temporaryImage = new Image();

        temporaryImage.onload = () => {
            const dimensions = {
                width: temporaryImage.naturalWidth || temporaryImage.width,
                height: temporaryImage.naturalHeight || temporaryImage.height
            };

            cacheSet(
                dimensionCache,
                dimensionCacheOrder,
                imageData.url,
                dimensions,
                MAX_DIMENSION_CACHE
            );

            if (isStillValid()) {
                showInfo(
                    dimensions,
                    imageData.url,
                    imageData.node,
                    token
                );
            }
        };

        temporaryImage.onerror = () => {
            if (token === hoverToken) {
                hideInfo();
            }
        };

        temporaryImage.src = imageData.url;
    }

    function installHoverHandlers() {
        ensureInfoElement();

        document.addEventListener('mousemove', event => {
            lastMouseEvent = event;

            if (moveFramePending) {
                return;
            }

            moveFramePending = true;

            requestAnimationFrame(() => {
                moveFramePending = false;

                if (lastMouseEvent) {
                    processHover(lastMouseEvent);
                }
            });
        }, { passive: true });

        window.addEventListener('scroll', () => {
            if (!activeTarget || !infoElement) {
                return;
            }

            requestAnimationFrame(() => {
                if (!activeTarget || !isVisible(activeTarget)) {
                    hideInfo();
                    return;
                }

                const rect = activeTarget.getBoundingClientRect();

                infoElement.style.left = `${rect.left + 8}px`;
                infoElement.style.top = `${rect.top + 8}px`;
            });
        }, { passive: true });
    }

    // =========================================================
    // DOWNLOAD
    // =========================================================

    function sanitizeFilename(filename) {
        if (!filename) {
            return null;
        }

        let result = filename.trim();

        try {
            result = decodeURIComponent(result);
        } catch {
            // Bereits dekodiert oder ungültige Codierung.
        }

        result = result
            .replace(/[<>:"/\\|?*\u0000-\u001F]/g, '_')
            .replace(/\s+/g, ' ')
            .trim();

        if (!result || result === '.' || result === '..') {
            return null;
        }

        return result.slice(0, 240);
    }

    function getFilenameFromContentDisposition(header) {
        if (!header) {
            return null;
        }

        // RFC 5987: filename*=UTF-8''datei%20name.jpg
        const encoded = header.match(
            /filename\*\s*=\s*(?:UTF-8'')?([^;]+)/i
        );

        if (encoded) {
            return sanitizeFilename(
                encoded[1].trim().replace(/^["']|["']$/g, '')
            );
        }

        const normal = header.match(
            /filename\s*=\s*(?:"([^"]+)"|([^;\r\n]+))/i
        );

        if (normal) {
            return sanitizeFilename(normal[1] || normal[2]);
        }

        return null;
    }

    function getFilenameFromUrl(url) {
        try {
            const parsed = new URL(url, location.href);
            const lastPart = parsed.pathname.split('/').pop();

            if (!lastPart || !lastPart.includes('.')) {
                return null;
            }

            return sanitizeFilename(lastPart);
        } catch {
            return null;
        }
    }

    function requestFilenameFromHeaders(url) {
        return new Promise(resolve => {
            let settled = false;

            const finish = value => {
                if (settled) {
                    return;
                }

                settled = true;
                resolve(value || null);
            };

            try {
                GM_xmlhttpRequest({
                    method: 'HEAD',
                    url,
                    timeout: 4000,

                    onload(response) {
                        finish(getFilenameFromContentDisposition(
                            getHeader(
                                response.responseHeaders,
                                'Content-Disposition'
                            )
                        ));
                    },

                    onerror: () => finish(null),
                    ontimeout: () => finish(null),
                    onabort: () => finish(null)
                });
            } catch {
                finish(null);
            }
        });
    }

    function downloadUrl(url, filename) {
        return new Promise((resolve, reject) => {
            try {
                GM_download({
                    url,
                    name: filename,
                    saveAs: false,
                    onload: resolve,
                    onerror: error => reject(
                        error instanceof Error
                        ? error
                        : new Error('Download fehlgeschlagen')
                    ),
                    onabort: () => reject(
                        new Error('Download abgebrochen')
                    ),
                    ontimeout: () => reject(
                        new Error('Download-Timeout')
                    )
                });
            } catch (error) {
                reject(error);
            }
        });
    }

    const activeDownloads = new WeakSet();

    async function handleDownloadClick(event) {
        if (
            event.button !== undefined &&
            event.button !== 0
        ) {
            return;
        }

        if (
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey
        ) {
            return;
        }

        const settings = getSettingsForCurrentPage();

        if (!settings.download) {
            return;
        }

        const target = event.target;

        if (!(target instanceof Element)) {
            return;
        }

        // Download nur für echte Bilder, nicht für reine CSS-Hintergründe.
        const imageData = getImageTarget(target, false);

        if (
            !imageData ||
            imageData.type !== 'img' ||
            !imageData.url
        ) {
            return;
        }

        if (
            settings.ignoreThumbnails &&
            isThumbnail(imageData.url, imageData.node)
        ) {
            // Normales Link-Verhalten bleibt erhalten.
            return;
        }

        // Navigation des umschließenden <a>-Elements verhindern.
        // event.preventDefault();
        // event.stopPropagation();

        const imageNode = imageData.node;

        if (activeDownloads.has(imageNode)) {
            return;
        }

        activeDownloads.add(imageNode);

        const originalOpacity = imageNode.style.opacity;
        imageNode.style.opacity = '1';

        try {
            let filename = getFilenameFromUrl(imageData.url);

            if (!filename) {
                filename = await requestFilenameFromHeaders(imageData.url);
            }

            if (!filename) {
                filename = `image_${Date.now()}.${(
                    getFileType(imageData.url).toLowerCase() === 'unknown'
                    ? 'jpg'
                    : getFileType(imageData.url).toLowerCase()
                )}`;
            }

            await downloadUrl(imageData.url, filename);
        } catch (error) {
            console.warn(
                '[Image Tools] Download fehlgeschlagen:',
                error
            );
        } finally {
            imageNode.style.opacity = originalOpacity;
            activeDownloads.delete(imageNode);
        }
    }

    function installDownloadHandler() {
        // Capture-Phase verhindert zuverlässig die Navigation
        // eines umschließenden Links.
        document.addEventListener(
            'click',
            handleDownloadClick,
            true
        );
    }

    // =========================================================
    // START
    // =========================================================

    whenBodyReady(() => {
        installHoverHandlers();
        installDownloadHandler();
    });
})();
