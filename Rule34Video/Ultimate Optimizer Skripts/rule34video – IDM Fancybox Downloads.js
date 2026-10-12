// ==UserScript==
// @name         rule34video – IDM Fancybox Downloads
// @namespace    local.rule34video.idm
// @version      2.0
// @description  Schickt rule34video-Downloads an IDM, ohne die Videoseite zu verlassen
// @match        https://rule34video.com/*
// @match        https://www.rule34video.com/*
// @exclude      https://rule34video.com/get_file/*
// @exclude      https://www.rule34video.com/get_file/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(() => {
    'use strict';

    // Auf true lassen: erzwingt beim Server einen Anhang (Content-Disposition),
    // damit nichts im Iframe gerendert wird. Weglassen, wenn schon vorhanden.
    const FORCE_ATTACHMENT = true;

    const attributes = ['href', 'data-href', 'data-download-url', 'data-url'];

    function getDownloadUrl(target) {
        if (!(target instanceof Element)) return null;

        const element = target.closest(
            'a[href], [data-href], [data-download-url], [data-url]'
        );
        if (!element) return null;

        for (const attribute of attributes) {
            const value = element.getAttribute(attribute);
            if (!value || value === '#' || /^javascript:/i.test(value)) continue;

            try {
                const url = new URL(value, location.href);

                // Nur rule34videos eigene Datei-URLs anfassen
                if (url.origin === location.origin && /^\/get_file\//i.test(url.pathname)) {
                    if (FORCE_ATTACHMENT && url.searchParams.get('download') !== 'true') {
                        url.searchParams.set('download', 'true');
                    }
                    return url;
                }
            } catch { /* ungültige URL ignorieren */ }
        }
        return null;
    }

    function startIdmDownload(url) {
        const iframe = document.createElement('iframe');

        // display:none kann den Browsing-Context beeinträchtigen -> offscreen statt hidden
        iframe.style.cssText = `
            position: fixed;
            left: -10000px;
            top: -10000px;
            width: 1px;
            height: 1px;
            border: 0;
            opacity: 0;
            pointer-events: none;
        `;
        iframe.setAttribute('aria-hidden', 'true');

        (document.body || document.documentElement).appendChild(iframe);

        // Normaler Request -> IDM kann ihn abfangen
        iframe.src = url.href;

        // Genug Zeit für IDM/Browser lassen, dann aufräumen
        setTimeout(() => iframe.remove(), 10 * 60 * 1000);
    }

    function handleClick(event) {
        if (event.type === 'click' && event.button !== 0) return;

        const url = getDownloadUrl(event.target);
        if (!url) return;

        // Keine Fancybox-/Tab-Navigation -> kein Tampermonkey-„restricted"
        event.preventDefault();
        event.stopImmediatePropagation();

        startIdmDownload(url);
    }

    window.addEventListener('click', handleClick, true);
})();