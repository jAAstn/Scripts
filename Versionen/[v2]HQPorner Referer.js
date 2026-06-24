// ==UserScript==
// @name         HQPorner Referer Fix & Tweaks
// @namespace    http://tampermonkey.net/
// @version      2
// @description  Fixes 404 error by forcing an internal Referer dynamically. No DOM link rewriting required.
// @author       J / Gemini
// @match        https://hqporner.com/*
// @grant        none
// @run-at       document-start
// @icon         https://i.imgur.com/D20GZAU.png
// ==/UserScript==

(function() {
    'use strict';

    // ==========================================
    // 1. REFERER FIX (Ohne DOM-Manipulation)
    // ==========================================
    const REFERER_FIX_PARAM = 'referer_fix_url=';

    // A: Sind wir auf der Bounce-Seite? (Umleitung mit neuem Referer ausführen)
    if (window.location.search.includes(REFERER_FIX_PARAM)) {
        const urlParams = new URLSearchParams(window.location.search);
        const targetUrl = urlParams.get('referer_fix_url');
        if (targetUrl) {
            window.location.replace(decodeURIComponent(targetUrl));
        }
        return; // Skript hier stoppen, restliche Logik wird nicht gebraucht
    }

    // B: Sind wir auf einer Video-Seite?
    if (window.location.pathname.startsWith('/hdporn/')) {

        // Prüfen, ob ein gültiger interner Referer existiert
        let hasValidReferrer = false;
        try {
            if (document.referrer && new URL(document.referrer).hostname === window.location.hostname) {
                hasValidReferrer = true;
            }
        } catch (e) {}

        // Wenn kein interner Referer vorliegt (Direct Link, New Tab von extern): Bouncen!
        if (!hasValidReferrer) {
            const fixUrl = window.location.origin + '/?' + REFERER_FIX_PARAM + encodeURIComponent(window.location.href);
            window.location.replace(fixUrl);
            return;
        }

        // C: F5 / Strg+R abfangen (Da Reloads den Referer oft leeren oder Server-seitig blockiert werden)
        document.addEventListener('keydown', function(e) {
            if (e.key === 'F5' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'r')) {
                e.preventDefault();
                const fixUrl = window.location.origin + '/?' + REFERER_FIX_PARAM + encodeURIComponent(window.location.href);
                window.location.replace(fixUrl);
            }
        });
    }

    // ==========================================
    // 2. DARKMODE COOKIE (Schreibzugriffe minimiert)
    // ==========================================
    // Checkt vorher, ob der Cookie schon passend gesetzt ist, um unnötige Schreibvorgänge zu vermeiden
    if (!document.cookie.includes('darkTheme=yes')) {
        try {
            document.cookie = "darkTheme=yes; path=/; max-age=" + (365 * 24 * 60 * 60) + "; SameSite=Lax";
        } catch (e) {}
    }

    // ==========================================
    // 3. HIDE MODERN SCROLL (IFRAME SUPPORT)
    // ==========================================
    if (window !== window.top) { // Nur innerhalb von iframes ausführen
        const hideScrollbar = () => {
            const host = document.querySelector("#modern_scroll");
            if (host?.shadowRoot) {
                const elV = host.shadowRoot.querySelector("#ms_v_container");
                const elH = host.shadowRoot.querySelector("#ms_h_container");

                if (elV && elV.style.display !== "none") elV.style.display = "none";
                if (elH && elH.style.display !== "none") elH.style.display = "none";

                return true; // Erfolgreich gefunden und versteckt
            }
            return false; // Element noch nicht im DOM
        };

        window.addEventListener('DOMContentLoaded', () => {
            // Erster Versuch: Ist das Element direkt beim Laden schon da?
            if (!hideScrollbar()) {
                // Falls nicht, Observer starten
                const obs = new MutationObserver((mutations, observer) => {
                    if (hideScrollbar()) {
                        observer.disconnect(); // CPU-Tweak: Überwachung sofort beenden, sobald erledigt!
                    }
                });
                obs.observe(document.documentElement, { childList: true, subtree: true });
            }
        });
    }

})();