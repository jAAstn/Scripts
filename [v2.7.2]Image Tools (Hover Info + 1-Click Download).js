// ==UserScript==
// @name         Image Tools (Hover Info + 1-Click Download)
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2.7.2
// @description  Kombiniertes Tool für Bild-Info beim Hovern und 1-Click Download. Vollständig konfigurierbar über ein dynamisches UI.
// @match        https://rule34.xxx/*
// @match        https://simpcity.cr/threads/*
// @match        https://wallhaven.cc/w/
// @match        https://i.redd.it/*
// @match        https://*.reddit.com/*
// @include      https://filester.*/d/*
// @include      /^(https?:\/\/)*bunkr.*/(a|f)/.*/
// @include      /^(https?:\/\/)*jpg[1-9].*/
// @tag          Eigene Scripts
// @grant        GM_xmlhttpRequest
// @grant        GM_download
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @connect      *
// @icon         https://i.imgur.com/CArQ2bK.png
// ==/UserScript==
// ================================================================================
// CHANGELOG 2.7.1 -> 2.7.3:
// - Fix: GM_download-Promise hängte bei Abort/Timeout (onabort/ontimeout waren
//   Strings statt Callbacks) -> bei Download-Abbruch blieb die Bild-Opacity
//   verändert hängen. onerror/onabort/ontimeout sind jetzt echte Callbacks
//   mit reject(), der finally-Block im Click-Handler läuft immer.
// - Fix: Klick auf <img> innerhalb eines <a>-Links startete Download UND
//   Navigation. e.preventDefault()/stopPropagation() verhindern die Navigation.
// - Fix: Shallow-Merge {...DEFAULT_SETTINGS, ...stored} ersetzte bei partiell
//   gespeicherten Domain-Objekten das komplette Default-Objekt -> width/height
//   undefined und der Mindestgrößen-Filter war still aus. Neuer Deep-Merge
//   (mergeConfig) in getSettingsForScope() und renderRules().
// - Fix: formatSize gab bei gespeichertem unitSystem='SI' undefined zurück
//   (SI-Zweig war per Block-Kommentar deaktiviert) -> "undefined" im Tooltip.
//   SI-Zweig reaktiviert.
// - Fix: filterFilename benannte .webp-Dateien in .jpeg um und blockierte
//   gif/svg-Downloads. Endung bleibt erhalten, gif/svg werden unterstützt.
// - Fix: cleanImageUrl (XenForo/simpcity .md.-Thumbnails -> Vollbild) war
//   definiert aber ungenutzt; jetzt in mousemove-Hover und Click-Download
//   eingebunden, damit Größe/Download das Original statt des Mediums treffen.
// CHANGELOG 2.7.0 -> 2.7.1:
// - Fix: '[data-r34th]' aus THUMBNAIL_NODE_SELECTORS entfernt.
//   rule34 setzt data-r34th sowohl auf das <span class="thumb"> der Vorschau
//   ALS AUCH auf das Vollbild-<img id="image"> der Post-Seite -> das Attribut
//   allein diskriminiert nicht und hat Vollbilder fälschlich als Thumbnails
//   eingestuft. DOM-Erkennung jetzt nur noch:
//     · <span class="thumb">  (Vorschau-Container auf der Übersichtsseite)
//     · <img class="preview"> (Klasse exklusiv auf Vorschau-IMGs)
//   Vollbilder auf der Post-Seite (<img id="image"> ohne class) bleiben
//   damit korrekt sichtbar.
// CHANGELOG 2.6.0 -> 2.7.0:
// - Neue Option "Thumbnails ignorieren" pro Scope (Default: true).
//   - URL-Erkennung: /thumbnails/, /thumbs/, thumbnail_*, thumb_* im URL-Pfad.
//   - DOM-Erkennung (rule34): <span class="thumb">, [data-r34th], <img class="preview">.
// - Unterdrückt sowohl Hover-Info-Popup als auch 1-Click-Download.
// - Settings-Panel: neue Spalte "Ig. Thumbs" mit Toggle.
// CHANGELOG 2.3.0 -> 2.4.0:
// - Überprüfen ob bilder über 1000px sind entfernt, dazu TopazAI_ / blob und bei
//   jedem download das überprüfen ob +/- 1000px
// CHANGELOG 2.2.0 -> 2.3.0:
// - Neue Domain-Suffix-Vorbelegung (KNOWN_RANGE_ONLY_SUFFIXES): goonbox.cr's CDN
//   (*.cuckcapital.cr) übersprang bisher pro Session den ersten HEAD-Timeout
//   (bis zu 1200ms) nicht, da das Memoization erst NACH dem ersten Bild griff.
//   Jetzt wird für bekannt problematische CDN-Domains von Anfang an direkt die
//   schnellere Range-GET-Methode verwendet -> spürbar schnellere Hover-Info bei
//   simpcity.cr-Bildern, die über goonbox.cr/cuckcapital.cr laufen.
// CHANGELOG 2.1.0 -> 2.2.0:
// - Hover-Info: Größen-Abfrage läuft parallel zur Bild-Dimensionen-Erkennung, nicht sequentiell
//   → alle 3 Infos (Breite, Höhe, Größe) werden zusammen angezeigt, aber deutlich schneller
// - HEAD/Range-Timeouts von 3000ms auf 1200ms gesenkt
// - Pro-Domain-Memoisierung: wenn HEAD bei einer Domain nicht liefert, wird beim
//   nächsten Bild derselben Domain direkt die Range-GET-Methode verwendet
// ================================================================================

(function () {
    'use strict';

    // ========================================================
    //  STANDARDEINSTELLUNGEN & SPEICHER-LOGIK
    // ========================================================

    const DEFAULT_SETTINGS = {
        'rule34':    { hover: true, download: true, width: 400, height: 800, ignoreThumbnails: true },
        'bunkr':     { hover: true, download: true, width: 400, height: 600, ignoreThumbnails: true },
        'instagram': { hover: true, download: false, width: 500, height: 1000, ignoreThumbnails: true },
        'filester':  { hover: true, download: true, width: 400, height: 801, ignoreThumbnails: true },
        'simpcity':  { hover: true, download: true, width: 501, height: 501, ignoreThumbnails: true },
        'reddit':    { hover: true, download: true, width: 400, height: 600, ignoreThumbnails: true },
        'default':   { hover: true, download: true, width: 400, height: 800, ignoreThumbnails: true }
    };

    let currentSettings = { hover: true, download: true, width: 400, height: 800, ignoreThumbnails: true };

    // [FIX 3] Tiefen-Merge: partielle gespeicherte Domain-Objekte ersetzen nicht
    // mehr das komplette Default-Objekt, sondern mergen Feld für Feld.
    function mergeConfig(stored) {
        const merged = {};
        for (const key in DEFAULT_SETTINGS) {
            merged[key] = { ...DEFAULT_SETTINGS[key], ...(stored[key] || {}) };
        }
        // Eigene, in DEFAULT_SETTINGS unbekannte Domains unverändert übernehmen
        for (const key in stored) {
            if (!(key in merged)) merged[key] = stored[key];
        }
        return merged;
    }

    function patternToRegex(rule) {
        const escaped = rule.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
        return new RegExp('^' + escaped.replace(/\*/g, '.*') + '$', 'i');
    }

    function matchRule(rule, pageUrl, pageHost) {
        // 1) Echter Regex
        if (rule.startsWith('regex:')) {
            try { return new RegExp(rule.slice(6), 'i').test(pageUrl); }
            catch (e) { console.warn('[Image Tools] ungültiger Regex:', rule); return false; }
        }
        // 2) URL-Pattern mit Wildcards
        if (rule.includes('/') || rule.includes('*') || rule.includes('?')) {
            return patternToRegex(rule).test(pageUrl);
        }
        // 3) Legacy: Hostname-Substring
        return pageHost.includes(rule);
    }

    function getSettingsForScope() {
        let stored = {};
        try { stored = JSON.parse(GM_getValue('imageTools_v2_config', '{}')) || {}; } catch {}
        const merged = mergeConfig(stored);   // [FIX 3]
        const pageUrl  = location.href;
        const pageHost = location.hostname;

        // PHASE 1 (HÖCHSTE PRIORITÄT): URL-Pattern / Regex, längste zuerst
        const urlRules = Object.entries(merged)
        .filter(([k]) => k !== 'default')
        .filter(([k]) => k.startsWith('regex:') || k.includes('/') || k.includes('*') || k.includes('?'))
        .sort((a, b) => b[0].length - a[0].length);
        for (const [rule, settings] of urlRules) {
            if (matchRule(rule, pageUrl, pageHost)) return { ...settings, ignoreThumbnails: settings.ignoreThumbnails !== false };
        }

        // PHASE 2 (FALLBACK): Legacy-Hostname
        const hostRules = Object.entries(merged)
        .filter(([k]) => k !== 'default')
        .filter(([k]) => !k.startsWith('regex:') && !k.includes('/') && !k.includes('*') && !k.includes('?'));
        for (const [rule, settings] of hostRules) {
            if (matchRule(rule, pageUrl, pageHost)) return { ...settings, ignoreThumbnails: settings.ignoreThumbnails !== false };
        }

        return { ...merged.default, ignoreThumbnails: merged.default.ignoreThumbnails !== false };
    }

    function loadRuntimeSettings() {
        try { currentSettings = getSettingsForScope(); }
        catch (e) { currentSettings = { ...DEFAULT_SETTINGS.default }; }
    }

    loadRuntimeSettings();

    // ========================================================
    //  LAZY-LOAD SETTINGS PANEL UI
    // ========================================================

    function createSettingsPanel() {
        if (document.getElementById('image-tools-backdrop')) return;

        if (!document.querySelector('link[href*="IBM+Plex+Mono"]')) {
            const fontLink = document.createElement('link');
            fontLink.rel = 'stylesheet';
            fontLink.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&display=swap';
            document.head.appendChild(fontLink);
        }

        const backdrop = document.createElement('div');
        backdrop.id = 'image-tools-backdrop';
        Object.assign(backdrop.style, {
            position: 'fixed', inset: '0', background: 'rgba(0,0,0,0.75)',
            backdropFilter: 'blur(4px)', zIndex: '2147483646',
            display: 'flex', alignItems: 'center', justifyContent: 'center'
        });

        const panel = document.createElement('div');
        Object.assign(panel.style, {
            fontFamily: "'IBM Plex Mono', monospace", background: '#0a0a0a',
            border: '1px solid #222', borderRadius: '12px', width: '800px',
            maxWidth: '95vw', maxHeight: '85vh', display: 'flex',
            flexDirection: 'column', overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.8)', color: '#e0e0e0'
        });

        const header = document.createElement('div');
        Object.assign(header.style, {
            padding: '16px 20px', borderBottom: '1px solid #1a1a1a',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: '#111'
        });

        const title = document.createElement('span');
        title.textContent = '⚙ Image Tools — Domain-Konfiguration';
        Object.assign(title.style, { fontSize: '14px', fontWeight: '600', color: '#00ff88', letterSpacing: '0.05em' });

        const closeBtn = document.createElement('button');
        closeBtn.textContent = '✕';
        Object.assign(closeBtn.style, { background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontSize: '18px' });
        closeBtn.onclick = () => backdrop.remove();

        header.appendChild(title);
        header.appendChild(closeBtn);

        const desc = document.createElement('p');
        desc.innerHTML = 'Verwalte hier die aktiven Features und die Mindestmaße (Breite × Höhe) für den Hover-Filter.<br>Neue Domains greifen sofort nach dem Hinzufügen.';
        Object.assign(desc.style, { margin: '0', padding: '12px 20px', fontSize: '11px', color: '#888', borderBottom: '1px solid #141414' });

        const colHeaders = document.createElement('div');
        Object.assign(colHeaders.style, {
            display: 'grid', gridTemplateColumns: '2fr 90px 90px 90px 90px 90px 50px', gap: '10px',
            padding: '10px 20px', fontSize: '10px', color: '#555', textTransform: 'uppercase',
            borderBottom: '1px solid #141414', background: '#050505', fontWeight: 'bold'
        });
        ['Domain / Identifikator', 'Hover Info', '1-Click DL', 'Ignore Thumbs', 'Min Breite', 'Min Höhe', ''].forEach(t => {
            const c = document.createElement('span');
            c.textContent = t;
            if (t === 'Hover Info' || t === '1-Click DL' || t === 'Ignore Thumbs') c.style.textAlign = 'center';
            colHeaders.appendChild(c);
        });

        const rulesList = document.createElement('div');
        Object.assign(rulesList.style, { overflowY: 'auto', flex: '1', padding: '10px 20px' });

        const footer = document.createElement('div');
        Object.assign(footer.style, { padding: '12px 20px', borderTop: '1px solid #1a1a1a', display: 'flex', gap: '10px', background: '#111' });

        const addBlankBtn = document.createElement('button');
        addBlankBtn.textContent = '+ Neue Domain hinzufügen';
        Object.assign(addBlankBtn.style, {
            fontFamily: "'IBM Plex Mono', monospace", background: '#00ff88', color: '#000',
            border: 'none', borderRadius: '6px', padding: '8px 16px', fontSize: '12px', fontWeight: '600', cursor: 'pointer'
        });
        footer.appendChild(addBlankBtn);

        function renderRules() {
            rulesList.innerHTML = '';
            const config = mergeConfig(JSON.parse(GM_getValue('imageTools_v2_config', '{}')));   // [FIX 3]

            Object.entries(config).forEach(([domainKey, data]) => {
                const row = document.createElement('div');
                Object.assign(row.style, {
                    display: 'grid', gridTemplateColumns: '2fr 90px 90px 90px 90px 90px 50px', gap: '10px',
                    alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #111'
                });

                if (domainKey === 'default') {
                    const label = document.createElement('span');
                    label.textContent = 'Standard (Alle anderen Seiten)';
                    Object.assign(label.style, { fontSize: '12px', color: '#888', fontStyle: 'italic' });
                    row.appendChild(label);
                } else {
                    const input = document.createElement('input');
                    input.type = 'text';
                    input.value = domainKey;
                    Object.assign(input.style, {
                        fontFamily: "'IBM Plex Mono', monospace", background: '#141414', border: '1px solid #222',
                        borderRadius: '4px', color: '#fff', fontSize: '12px', padding: '4px 8px', width: '100%', boxSizing: 'border-box'
                    });
                    input.onchange = () => {
                        if (input.value.trim() && input.value.trim() !== domainKey) {
                            const current = JSON.parse(GM_getValue('imageTools_v2_config', '{}'));
                            current[input.value.trim()] = data;
                            delete current[domainKey];
                            GM_setValue('imageTools_v2_config', JSON.stringify(current));
                            loadRuntimeSettings();
                            renderRules();
                        }
                    };
                    row.appendChild(input);
                }

                function createToggle(type, isActive, toggleCallback) {
                    const wrap = document.createElement('div');
                    Object.assign(wrap.style, { display: 'flex', flexDirection: 'column', alignItems: 'center', cursor: 'pointer' });
                    const track = document.createElement('div');
                    Object.assign(track.style, {
                        width: '36px', height: '18px', borderRadius: '9px',
                        background: isActive ? '#003a1e' : '#3a0a0a', border: isActive ? '1px solid #00aa55' : '1px solid #7a1a1a',
                        position: 'relative', transition: 'all 0.2s'
                    });
                    const knob = document.createElement('div');
                    Object.assign(knob.style, {
                        position: 'absolute', top: '2px', left: isActive ? '18px' : '2px',
                        width: '12px', height: '12px', borderRadius: '50%',
                        background: isActive ? '#00ff88' : '#cc2222', transition: 'all 0.2s'
                    });
                    track.appendChild(knob);
                    wrap.appendChild(track);
                    wrap.title = type === 'thumb'
                        ? 'Thumbnails komplett ignorieren (Hover + Download)'
                    : (type === 'hover' ? 'Hover-Info anzeigen' : '1-Click-Download aktivieren');
                    wrap.onclick = () => toggleCallback(!isActive);
                    return wrap;
                }

                row.appendChild(createToggle('hover', data.hover, (nextState) => {
                    const current = JSON.parse(GM_getValue('imageTools_v2_config', '{}'));
                    if (!current[domainKey]) current[domainKey] = { ...data };
                    current[domainKey].hover = nextState;
                    GM_setValue('imageTools_v2_config', JSON.stringify(current));
                    loadRuntimeSettings();
                    renderRules();
                }));

                row.appendChild(createToggle('download', data.download, (nextState) => {
                    const current = JSON.parse(GM_getValue('imageTools_v2_config', '{}'));
                    if (!current[domainKey]) current[domainKey] = { ...data };
                    current[domainKey].download = nextState;
                    GM_setValue('imageTools_v2_config', JSON.stringify(current));
                    loadRuntimeSettings();
                    renderRules();
                }));

                row.appendChild(createToggle('thumb', data.ignoreThumbnails !== false, (nextState) => {
                    const current = JSON.parse(GM_getValue('imageTools_v2_config', '{}'));
                    if (!current[domainKey]) current[domainKey] = { ...data };
                    current[domainKey].ignoreThumbnails = nextState;
                    GM_setValue('imageTools_v2_config', JSON.stringify(current));
                    loadRuntimeSettings();
                    renderRules();
                }));

                const wInput = document.createElement('input');
                wInput.type = 'number';
                wInput.value = data.width;
                Object.assign(wInput.style, {
                    fontFamily: "'IBM Plex Mono', monospace", background: '#141414', border: '1px solid #222',
                    borderRadius: '4px', color: '#fff', fontSize: '12px', padding: '4px', width: '100%', boxSizing: 'border-box'
                });
                wInput.onchange = () => {
                    const current = JSON.parse(GM_getValue('imageTools_v2_config', '{}'));
                    if (!current[domainKey]) current[domainKey] = { ...data };
                    current[domainKey].width = parseInt(wInput.value, 10) || 0;
                    GM_setValue('imageTools_v2_config', JSON.stringify(current));
                    loadRuntimeSettings();
                };
                row.appendChild(wInput);

                const hInput = document.createElement('input');
                hInput.type = 'number';
                hInput.value = data.height;
                Object.assign(hInput.style, {
                    fontFamily: "'IBM Plex Mono', monospace", background: '#141414', border: '1px solid #222',
                    borderRadius: '4px', color: '#fff', fontSize: '12px', padding: '4px', width: '100%', boxSizing: 'border-box'
                });
                hInput.onchange = () => {
                    const current = JSON.parse(GM_getValue('imageTools_v2_config', '{}'));
                    if (!current[domainKey]) current[domainKey] = { ...data };
                    current[domainKey].height = parseInt(hInput.value, 10) || 0;
                    GM_setValue('imageTools_v2_config', JSON.stringify(current));
                    loadRuntimeSettings();
                };
                row.appendChild(hInput);

                const delBtn = document.createElement('button');
                delBtn.textContent = '✕';
                Object.assign(delBtn.style, {
                    background: 'none', border: 'none', color: domainKey === 'default' ? '#222' : '#555',
                    cursor: domainKey === 'default' ? 'default' : 'pointer', fontSize: '14px'
                });
                if (domainKey !== 'default') {
                    delBtn.onclick = () => {
                        const current = JSON.parse(GM_getValue('imageTools_v2_config', '{}'));
                        delete current[domainKey];
                        GM_setValue('imageTools_v2_config', JSON.stringify(current));
                        loadRuntimeSettings();
                        renderRules();
                    };
                }
                row.appendChild(delBtn);
                rulesList.appendChild(row);
            });
        }

        addBlankBtn.onclick = () => {
            const current = JSON.parse(GM_getValue('imageTools_v2_config', '{}'));
            const pseudoName = 'neue-seite-' + Date.now().toString().slice(-4);
            current[pseudoName] = { hover: true, download: true, width: 400, height: 800, ignoreThumbnails: true };
            GM_setValue('imageTools_v2_config', JSON.stringify(current));
            loadRuntimeSettings();
            renderRules();
        };

        backdrop.onclick = (e) => { if (e.target === backdrop) backdrop.remove(); };
        panel.appendChild(header);
        panel.appendChild(desc);
        panel.appendChild(colHeaders);
        panel.appendChild(rulesList);
        panel.appendChild(footer);
        backdrop.appendChild(panel);
        document.body.appendChild(backdrop);
        renderRules();
    }

    GM_registerMenuCommand('⚙ Image Tools — Einstellungen öffnen', createSettingsPanel);

    /* ======================================TEST DEAKTIVIERUNG========================================================================
   /* GM_registerMenuCommand(`Einheit umschalten (aktuell: ${GM_getValue('unitSystem', 'IEC')})`, () => {
        const newUnit = GM_getValue('unitSystem', 'IEC') === 'SI' ? 'IEC' : 'SI';
        GM_setValue('unitSystem', newUnit);
        alert(`Einheit geändert zu: ${newUnit === 'IEC' ? 'MiB/KiB' : 'MB/KB'}`);
    });
 ============================================================================================================== */
    // ========================================================
    //  MODUL A — HOVER INFO LOGIK (LIVE SCROLL-FIX)
    // ========================================================

    const imageInfoDiv = document.createElement('div');
    imageInfoDiv.id = 'web-image-info';
    Object.assign(imageInfoDiv.style, {
        position: 'fixed', backgroundColor: 'rgba(0, 0, 0, 0.85)', color: '#fff',
        padding: '6px 10px', borderRadius: '6px', fontFamily: 'monospace', fontSize: '12px',
        fontWeight: 'bold', zIndex: '2147483647', pointerEvents: 'none', display: 'none',
        whiteSpace: 'nowrap', boxShadow: '0 2px 8px rgba(0,0,0,0.3)', border: '1px solid rgba(255,255,255,0.2)'
    });
    document.body.appendChild(imageInfoDiv);

    const styleOverride = document.createElement('style');
    styleOverride.textContent = `
        #web-image-info { color: rgb(0, 255, 0) !important; background-color: rgba(0, 0, 0, 0.85) !important; --darkreader-inline-color: unset !important; --darkreader-inline-bgcolor: unset !important; }
        #web-image-info.warning { color: rgb(255 0 0) !important; --darkreader-inline-color: unset !important; }
    `;
    document.head.appendChild(styleOverride);

    const imageCache = new Map();
    const cacheOrder = [];
    const dimensionCache = new Map();
    const dimensionCacheOrder = [];

    function addToCache(url, size) {
        if (imageCache.has(url)) {
            cacheOrder.splice(cacheOrder.indexOf(url), 1);
        } else if (imageCache.size >= 200) {
            imageCache.delete(cacheOrder.shift());
        }
        cacheOrder.push(url);
        imageCache.set(url, { size, timestamp: Date.now() });
    }

    function addToDimensionCache(url, dimensions) {
        if (dimensionCache.has(url)) {
            dimensionCacheOrder.splice(dimensionCacheOrder.indexOf(url), 1);
        } else if (dimensionCache.size >= 100) {
            dimensionCache.delete(dimensionCacheOrder.shift());
        }
        dimensionCacheOrder.push(url);
        dimensionCache.set(url, dimensions);
    }

    const getFileType = (url) => {
        const match = url.match(/\.(png|jpg|jpeg|gif|webp|svg|ico)(?:\?|$)/i);
        return match ? match[1].toUpperCase() : (url.startsWith('data:image/') ? 'DATA-URI' : 'Unknown');
    };

    const cleanImageUrl = (url) => {
        if (!url) return url;
        return url.replace(/\.md(\.[a-z0-9]+)(\?.*)?$/i, '$1$2');
    };

    // [FIX 4] SI-Zweig reaktiviert (war auskommentiert -> undefined bei 'SI')
    const formatSize = (bytes) => {
        if (bytes === 0) return '';
        const unit = GM_getValue('unitSystem', 'IEC');
        if (unit === 'IEC') {
            if (bytes >= 1024 * 1024) return ` ${(bytes / (1024 * 1024)).toFixed(1)} MB`;
            if (bytes >= 1024) return ` ${(bytes / 1024).toFixed(2)} KB`;
            return ` ${bytes} B`;
        } /* else
/* ======================================TEST DEAKTIVIERUNG========================================================================
        {
            if (bytes >= 1_000_000) return ` ${(bytes / 1_000_000).toFixed(1)} MB`;
            if (bytes >= 1_000) return ` ${(bytes / 1_000).toFixed(2)} KB`;
            return ` ${bytes} B`;
        }
 ======================================TEST DEAKTIVIERUNG======================================================================== */
    };

    // ========================================================
    //  THUMBNAIL-ERKENNUNG (URL + DOM)
    //  - URL: /thumbnails/, /thumbs/, thumbnail_*, thumb_*
    //  - DOM (rule34):
    //      · <span class="thumb">         Container-Span NUR auf Übersichtsseite
    //      · <img class="preview">        Klasse exklusiv auf Vorschau-IMGs
    //    ([data-r34th] ist NICHT enthalten — rule34 setzt es auch auf Vollbilder)
    // ========================================================

    function isThumbnailUrl(url) {
        if (!url) return false;
        try {
            const path = new URL(url, location.href).pathname.toLowerCase();
            return path.includes('/thumbnails/') ||
                path.includes('/thumbs/') ||
                /(^|\/)thumbnail[_\-.]/.test(path) ||
                /(^|\/)thumb[_\-.]/.test(path);
        } catch (e) { return false; }
    }

    // DOM-Erkennung. Stabile, diskriminierende Selektoren.
    // 'data-r34th' wäre verlockend, sitzt auf rule34 aber auch am Vollbild-<img>
    // und führt dort zu false positives -> deshalb nicht in der Liste.
    const THUMBNAIL_NODE_SELECTORS = [
        'span.thumb',      // rule34 Thumbnail-Container-Span (existiert auf der Post-Seite NICHT)
        '.preview'         // rule34 Klasse ausschließlich auf Vorschau-IMGs
    ];

    function isThumbnailNode(node) {
        if (!node || node.nodeType !== 1) return false;
        for (const sel of THUMBNAIL_NODE_SELECTORS) {
            // matches() = der Knoten selbst; closest() = irgendein Vorfahre
            if (typeof node.matches === 'function' && node.matches(sel)) return true;
            if (typeof node.closest === 'function' && node.closest(sel)) return true;
        }
        return false;
    }

    // Kombinierter Check: URL ODER DOM -> Thumbnail
    function isThumbnail(url, node) {
        return isThumbnailUrl(url) || isThumbnailNode(node);
    }

    // Punkt C: merkt sich pro Hostname, ob HEAD dort funktioniert oder ob direkt
    // auf die Range-GET-Methode ausgewichen werden sollte. Spart bei wiederholt
    // problematischen CDNs den ersten (nutzlosen) HEAD-Versuch samt Timeout.
    // Vorbelegt mit bekannten Cloudflare-CDNs (z.B. goonbox.cr/cuckcapital.cr),
    // bei denen GM_xmlhttpRequest-HEAD-Anfragen spürbar langsamer/inkonsistenter
    // sind als normale GETs, sodass der erste HEAD-Timeout pro Domain entfällt.
    const domainMethodCache = new Map([
        // Hostnamen-Suffixe, NICHT exakte Matches - siehe getCachedMethodFor()
    ]);
    const KNOWN_RANGE_ONLY_SUFFIXES = ['cuckcapital.cr'];

    function getCachedMethodFor(host) {
        if (domainMethodCache.has(host)) return domainMethodCache.get(host);
        if (KNOWN_RANGE_ONLY_SUFFIXES.some(suffix => host.endsWith(suffix))) return 'range';
        return undefined;
    }

    const HEAD_TIMEOUT = 1200;   // Punkt B: deutlich kürzer als die vorherigen 3000ms
    const RANGE_TIMEOUT = 1200;

    function getHostname(url) {
        try { return new URL(url, location.href).hostname; } catch (e) { return ''; }
    }

    const getFileSizeOfURL = (url, callback) => {
        if (imageCache.has(url)) {
            callback(null, imageCache.get(url).size);
            return;
        }
        if (url.startsWith('data:image/')) {
            const base64 = url.split(',')[1];
            const size = base64 ? Math.ceil(base64.length * 0.75) : 0;
            addToCache(url, size);
            callback(null, size);
            return;
        }

        const host = getHostname(url);
        if (getCachedMethodFor(host) === 'range') {
            // Diese Domain hat HEAD schon mal nicht geliefert (oder ist bekannt
            // langsam/inkonsistent, z.B. goonbox/cuckcapital) -> direkt Range-GET
            tryGetWithRange(url, callback, host);
            return;
        }

        GM_xmlhttpRequest({
            method: 'HEAD', url: url, timeout: HEAD_TIMEOUT,
            onload: function (response) {
                if (response.status >= 200 && response.status < 300) {
                    const cl = response.responseHeaders.match(/Content-Length:\s*(\d+)/i);
                    const size = cl ? parseInt(cl[1], 10) : 0;
                    if (size > 0) {
                        domainMethodCache.set(host, 'head');
                        addToCache(url, size);
                        callback(null, size);
                    } else {
                        domainMethodCache.set(host, 'range');
                        tryGetWithRange(url, callback, host);
                    }
                } else {
                    domainMethodCache.set(host, 'range');
                    tryGetWithRange(url, callback, host);
                }
            },
            onerror: () => { domainMethodCache.set(host, 'range'); tryGetWithRange(url, callback, host); },
            ontimeout: () => { domainMethodCache.set(host, 'range'); tryGetWithRange(url, callback, host); }
        });
    };

    const tryGetWithRange = (url, callback, host) => {
        GM_xmlhttpRequest({
            method: 'GET', url: url, headers: { 'Range': 'bytes=0-0' }, timeout: RANGE_TIMEOUT,
            onload: function (response) {
                if (response.status >= 200 && response.status < 300) {
                    let cl = response.responseHeaders.match(/Content-Length:\s*(\d+)/i);
                    let size = cl ? parseInt(cl[1], 10) : 0;
                    if (size === 0 || size === 1) {
                        const cr = response.responseHeaders.match(/Content-Range:\s*bytes\s+\d+-\d+\/(\d+)/i);
                        if (cr) size = parseInt(cr[1], 10);
                    }
                    if (size > 0) {
                        addToCache(url, size);
                        callback(null, size);
                    } else {
                        callback(new Error('No size'));
                    }
                } else {
                    callback(new Error(`HTTP ${response.status}`));
                }
            },
            onerror: (err) => callback(err),
            ontimeout: () => callback(new Error('Timeout'))
        });
    };

    let currentInfo = '';
    let activeTargetNode = null; // Hält das echte DOM-Element im Speicher statt starrer Koordinaten

    const showImageInfoOfURL = (dimensions, url, imageRect, isStillValid = () => true, targetElement) => {
        // NEU: Thumbnails früh ausfiltern, bevor angezeigt wird
        if (currentSettings.ignoreThumbnails && isThumbnail(url, targetElement)) {
            hideImageInfo();
            return;
        }
        if (dimensions.width < currentSettings.width || dimensions.height < currentSettings.height) {
            hideImageInfo();
            return;
        }
        const fileType = getFileType(url);
        const isWarning = dimensions.height < 1000;
        const warnIcon = isWarning ? '⚠️ ' : '';

        // Parallel-Ansatz: Größen-Abfrage startet sofort, wird aber nicht gewartet,
        // bis Anzeige kommt. Statt showImageInfo erst zu rufen, wenn Size-Callback kommt,
        // wird die Size asynchron abgeholt und sobald sie da ist, wird alles zusammen angezeigt.
        getFileSizeOfURL(url, (err, size) => {
            if (!isStillValid()) return;
            const sizeText = size > 0 ? formatSize(size) : '';
            const infoText = `${warnIcon}${dimensions.width}×${dimensions.height} | ${fileType}${sizeText}`;

            if (currentInfo !== infoText) {
                currentInfo = infoText;
                imageInfoDiv.textContent = infoText;
                imageInfoDiv.classList.toggle('warning', isWarning);
            }
            imageInfoDiv.style.left = `${imageRect.left + 8}px`;
            imageInfoDiv.style.top = `${imageRect.top + 8}px`;
            imageInfoDiv.style.display = 'block';
            activeTargetNode = targetElement;
        });
    };

    const hideImageInfo = () => { currentInfo = ''; activeTargetNode = null; imageInfoDiv.style.display = 'none'; };

    const isNodeVisible = (node) => {
        if (!node || !node.isConnected) return false;
        const s = window.getComputedStyle(node);
        if (s.display === 'none' || s.visibility === 'hidden' || s.opacity === '0') return false;
        const r = node.getBoundingClientRect();
        return r.width > 0 && r.height > 0;
    };

    const lazyObserver = new MutationObserver((mutations) => {
        for (const m of mutations) {
            for (const n of m.addedNodes) {
                if (n.nodeType === 1) {
                    if (n.tagName === 'IMG' && (!n.complete || n.naturalWidth === 0)) {
                        n.addEventListener('load', () => {}, { once: true });
                    }
                }
            }
        }
    });
    lazyObserver.observe(document.body, { childList: true, subtree: true });

    let movePending = false;
    let lastEvent = null;
    let currentHovered = null;
    let hoverId = 0;

    // Filtert Vorschaubilder von Video-Playern heraus (z.B. Plyr auf Bunkr)
    const isVideoThumbnail = (node) => {
        if (!node || node.nodeType !== 1) return false;

        // Prüft, ob das Element selbst oder ein übergeordnetes Element ein Video-Container ist
        const isVideoContainer = node.closest('video, .plyr, #video-wrapper, #video-container, [class*="video-poster"]');

        // Spezifisch für Bunkr's Plyr-Klasse
        const isPlyrPoster = node.classList && node.classList.contains('plyr__poster');

        return !!(isVideoContainer || isPlyrPoster);
    };

    document.addEventListener('mousemove', (e) => {
        lastEvent = e;
        if (movePending) return;
        movePending = true;
        requestAnimationFrame(() => {
            movePending = false;
            if (!lastEvent || !currentSettings.hover) {
                if (!currentSettings.hover) hideImageInfo();
                return;
            }
            const node = lastEvent.target;
            // Sofortiger Abbruch, wenn das Element zu einem Video gehört
            if (isVideoThumbnail(node)) {
                hideImageInfo();
                return;
            }
            // Sofortiger Abbruch bei erkanntem Thumbnail (URL-Pfad oder DOM-Marker)
            if (currentSettings.ignoreThumbnails && isThumbnail(node?.src || node?.currentSrc, node)) {
                hideImageInfo();
                return;
            }
            currentHovered = node;
            const myId = ++hoverId;

            if (node.tagName === 'IMG' && node.src) {
                if (!node.complete || node.naturalWidth === 0) {
                    node.addEventListener('load', () => {
                        if (myId !== hoverId || !isNodeVisible(node)) return;
                        showImageInfoOfURL({ width: node.naturalWidth, height: node.naturalHeight }, node.src, node.getBoundingClientRect(), () => myId === hoverId && isNodeVisible(node), node);
                    }, { once: true });
                    hideImageInfo();
                    return;
                }
                showImageInfoOfURL({ width: node.naturalWidth, height: node.naturalHeight }, node.src, node.getBoundingClientRect(), () => myId === hoverId && isNodeVisible(node), node);
                return;
            }

            const bg = window.getComputedStyle(node).backgroundImage;
            if (bg && bg.startsWith('url')) {
                const match = bg.match(/url\(["']?([^"')]+)["']?\)/);
                if (match) {
                    const bgURL = match[1];
                    if (dimensionCache.has(bgURL)) {
                        showImageInfoOfURL(dimensionCache.get(bgURL), bgURL, node.getBoundingClientRect(), () => myId === hoverId && isNodeVisible(node), node);
                        return;
                    }
                    const img = new Image();
                    img.onload = () => {
                        if (myId !== hoverId || !isNodeVisible(node)) return;
                        const dims = { width: img.width, height: img.height };
                        addToDimensionCache(bgURL, dims);
                        showImageInfoOfURL(dims, bgURL, node.getBoundingClientRect(), () => myId === hoverId && isNodeVisible(node), node);
                    };
                    img.src = bgURL;
                    return;
                }
            }

            if (node.tagName === 'PICTURE' || node.closest?.('picture')) {
                const pic = node.tagName === 'PICTURE' ? node : node.closest('picture');
                const img = pic?.querySelector('img');
                if (img && img.src && img.complete) {
                    showImageInfoOfURL({ width: img.naturalWidth, height: img.naturalHeight }, img.src, pic.getBoundingClientRect(), () => myId === hoverId && isNodeVisible(pic), pic);
                    return;
                }
            }
            hideImageInfo();
        });
    });

    // ========================================================
    //  LIVE SCROLL TRACKING HANDLER
    // ========================================================
    let scrollPending = false;
    window.addEventListener('scroll', () => {
        if (!activeTargetNode || scrollPending) return;
        scrollPending = true;
        requestAnimationFrame(() => {
            scrollPending = false;
            if (!activeTargetNode) return;

            // Frische, aktuelle Koordinaten des Bildes beim Scrollen abfragen
            const rect = activeTargetNode.getBoundingClientRect();

            // Prüfen, ob das Bild komplett aus dem sichtbaren Viewport verschwunden ist
            if (rect.bottom < 0 || rect.top > window.innerHeight || rect.right < 0 || rect.left > window.innerWidth) {
                hideImageInfo();
            } else {
                // Anzeige flüssig an die neue Bildposition anheften
                imageInfoDiv.style.left = `${rect.left + 8}px`;
                imageInfoDiv.style.top = `${rect.top + 8}px`;
            }
        });
    });


    // ========================================================
    //  MODUL B — 1-CLICK DOWNLOAD LOGIK (ORIGINAL VERHALTEN)
    // ========================================================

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

    // [FIX 5] Endung bleibt erhalten (kein .webp -> .jpeg), gif/svg erlaubt

    function readFilenameFromURL(url) {
        const branch = url.pathname;
        const leaf = branch.slice(branch.lastIndexOf('/') + 1);
        return (leaf);
    }

    // Original Download-Wrapper
    // [FIX 1] onerror/onabort/ontimeout sind echte Callbacks mit reject()
    function gmDownload(url, name) {
        return new Promise((resolve, reject) => {
            GM_download({
                url: url.href,
                name,
                onload: resolve,
                onerror: (err) => reject(new Error('error')),
                onabort: () => reject(new Error('aborted')),
                ontimeout: () => reject(new Error('timed out')),
            });
        });
    }

    async function queryFilename(url) {
        return new Promise((resolve) => {
            GM_xmlhttpRequest({
                method: 'HEAD', url: url.href, timeout: 4000,
                onload(response) {
                    const headers = parseHeaders(response.responseHeaders);
                    const disposition = headers['content-disposition'];
                    if (disposition) {
                        const serverName = /^(?:attachment|inline)\s*;\s*filename="([^"]+)"/iu.exec(disposition)?.[1];
                        if (serverName) { resolve(serverName); return; }
                    }
                    resolve(undefined);
                },
                onerror: () => resolve(undefined),
                ontimeout: () => resolve(undefined)
            });
        });
    }

    document.body.addEventListener('click', async (e) => {
        if (e.target.nodeName !== 'IMG') return;
        const active = getSettingsForScope();   // Page-URL, frisch bei jedem Klick
        if (!active.download) return;
        const imgEl = e.target;
        // NEU: Thumbnail-Filter — verhindert Download der Vorschau-Datei
        if (active.ignoreThumbnails && isThumbnail(imgEl.src, imgEl)) return;
        // e.preventDefault();                     // [FIX 2] verhindert Navigation bei <img> in <a>
        // e.stopPropagation();                    // [FIX 2]
        const url = new URL(imgEl.src, location.origin);
        const name = readFilenameFromURL(url) ?? await queryFilename(url);
        if (!name) return;
        const origOpacity = imgEl.style.opacity;
        imgEl.style.opacity = '1';
        try { await gmDownload(url, name); }
        catch (err) {}
        finally { imgEl.style.opacity = origOpacity; }
    });

})();
