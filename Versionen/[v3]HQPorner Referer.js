// ==UserScript==
// @name         HQPorner Referer Fix & Tweaks
// @namespace    jAstn
// @version      3
// @description  Fixes 404 error by forcing an internal Referer dynamically. No DOM link rewriting required.
// @author       It's a Me, jAstn!
// @match        https://hqporner.com/*
// @tag         Eigene Scripts
// @grant        none
// @run-at       document-start
// @icon         https://i.imgur.com/D20GZAU.png
// ==/UserScript==

(function() {
    'use strict';

    const REFERER_FIX_PARAM = 'referer_fix_url';
    const urlParams = new URLSearchParams(window.location.search);

    // ==========================================
    // 1. REFERER FIX
    // ==========================================

    // A: Sind wir auf der Bounce-Seite?
    if (urlParams.has(REFERER_FIX_PARAM)) {
        const targetUrl = urlParams.get(REFERER_FIX_PARAM); // .get() dekodiert automatisch!

        // Simpler Check, ob die Ziel-URL auch wirklich zur Domain gehört
        if (targetUrl && targetUrl.startsWith(window.location.origin)) {
            window.location.replace(targetUrl);
        }
        return; // Skript hier stoppen
    }

    // B: Sind wir auf einer Video-Seite?
    if (window.location.pathname.startsWith('/hdporn/')) {

        // Hilfsfunktion für den Bounce (DRY-Prinzip)
        const triggerBounce = () => {
            const fixUrl = new URL(window.location.origin);
            fixUrl.searchParams.set(REFERER_FIX_PARAM, window.location.href);
            window.location.replace(fixUrl.toString());
        };

        // Prüfen, ob ein gültiger interner Referer existiert (ohne try-catch)
        const hasValidReferrer = document.referrer && document.referrer.startsWith(window.location.origin);

        // Wenn kein interner Referer vorliegt: Bouncen!
        if (!hasValidReferrer) {
            triggerBounce();
            return;
        }

        // C: F5 / Strg+R (und Shift+F5 / Strg+Shift+R) abfangen
        window.addEventListener('keydown', function(e) {
            if (e.key === 'F5' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'r')) {
                e.preventDefault();
                triggerBounce();
            }
        });
    }

    // ==========================================
    // 2. DARKMODE COOKIE (Schreibzugriffe minimiert)
    // ==========================================
    // Checkt vorher, ob der Cookie schon passend gesetzt ist, um unnötige Schreibvorgänge zu vermeiden
    // if (!document.cookie.includes('darkTheme=yes')) {
    //     try {
    //         document.cookie = "darkTheme=yes; path=/; max-age=" + (365 * 24 * 60 * 60) + "; SameSite=Lax";
    //     } catch (e) {}
    // }

    // ==========================================
    // 3. HIDE MODERN SCROLL (IFRAME SUPPORT)
    // ==========================================
    //     if (window !== window.top) { // Nur innerhalb von iframes ausführen
    //         const hideScrollbar = () => {
    //             const host = document.querySelector("#modern_scroll");
    //             if (host?.shadowRoot) {
    //                 const elV = host.shadowRoot.querySelector("#ms_v_container");
    //                 const elH = host.shadowRoot.querySelector("#ms_h_container");

    //                 if (elV && elV.style.display !== "none") elV.style.display = "none";
    //                 if (elH && elH.style.display !== "none") elH.style.display = "none";

    //                 return true; // Erfolgreich gefunden und versteckt
    //             }
    //             return false; // Element noch nicht im DOM
    //         };

    //         window.addEventListener('DOMContentLoaded', () => {
    //             // Erster Versuch: Ist das Element direkt beim Laden schon da?
    //             if (!hideScrollbar()) {
    //                 // Falls nicht, Observer starten
    //                 const obs = new MutationObserver((mutations, observer) => {
    //                     if (hideScrollbar()) {
    //                         observer.disconnect(); // CPU-Tweak: Überwachung sofort beenden, sobald erledigt!
    //                     }
    //                 });
    //                 obs.observe(document.documentElement, { childList: true, subtree: true });
    //             }
    //         });
    //     }
})();