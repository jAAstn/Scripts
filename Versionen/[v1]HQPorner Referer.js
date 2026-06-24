// ==UserScript==
// @name         HQPorner Referer Fix
// @namespace    http://tampermonkey.net/
// @version      1
// @description  Fixes 404 error when opening direct links or reloading (F5) by forcing an internal Referer.
// @author       ChatGPT / Gemini
// @match        https://hqporner.com/*
// @grant        none
// @run-at       document-start
// @icon         https://i.imgur.com/D20GZAU.png
// ==/UserScript==

// HQPorner Referer Fix
(function() {
    'use strict';

    // Die temporäre URL, die nur zur Referer-Setzung dient.
    const REFERER_FIX_PARAM = 'referer_fix_url=';

    // 1. Prüfen, ob wir uns im Referer-Fix-Modus befinden (die Umleitungsseite).
    if (window.location.search.includes(REFERER_FIX_PARAM)) {
        const urlParams = new URLSearchParams(window.location.search);
        const targetUrl = urlParams.get('referer_fix_url');

        if (targetUrl) {
            console.log('Tampermonkey: Leite mit korrektem Referer um zu:', targetUrl);
            window.location.replace(decodeURIComponent(targetUrl));
        }
        return; // Beendet die Ausführung hier, damit der Rest nicht läuft.
    }

    // 2. Automatischer Check: Falls die Seite direkt, per Reload-Button oder F5 aufgerufen wurde
    // Wir prüfen: Sind wir im Video-Bereich UND kommt der Referer NICHT von dieser Seite?
    if (window.location.pathname.startsWith('/hdporn/') && !document.referrer.includes(window.location.hostname)) {
        console.log('Tampermonkey: Kein interner Referer erkannt! Erzwinge Umleitung für Referer-Fix...');
        const fixUrl = window.location.origin + '/?' + REFERER_FIX_PARAM + encodeURIComponent(window.location.href);
        window.location.replace(fixUrl);
        return;
    }

    // 3. Tastatur-Event für F5 und Strg+R abfangen
    document.addEventListener('keydown', function(e) {
        // Prüft auf F5 (Taste) oder Strg/Cmd + R
        if (e.key === 'F5' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'r')) {
            // Nur eingreifen, wenn wir auf einer Video-Unterseite sind
            if (window.location.pathname.startsWith('/hdporn/')) {
                e.preventDefault(); // Verhindert das Standard-Neuladen des Browsers
                console.log('Tampermonkey: F5/Reload abgefangen. Lade Seite über Referer-Fix neu...');

                // Schickt die aktuelle Seite durch den Bouncer
                const fixUrl = window.location.origin + '/?' + REFERER_FIX_PARAM + encodeURIComponent(window.location.href);
                window.location.replace(fixUrl);
            }
        }
    });

    // 4. ALLE relevanten Links auf der Seite umschreiben
    // DOMContentLoaded ist oft schneller als 'load', daher reagiert das Script zügiger
    window.addEventListener('DOMContentLoaded', () => {
        const videoLinks = document.querySelectorAll('a[href*="/hdporn/"]');

        videoLinks.forEach(link => {
            const originalHref = link.href;

            // Verhindern, dass Links doppelt umgeschrieben werden
            if (!originalHref.includes(REFERER_FIX_PARAM)) {
                const newHref = window.location.origin + `/?${REFERER_FIX_PARAM}` + encodeURIComponent(originalHref);
                link.setAttribute('href', newHref);
                link.setAttribute('data-original-href', originalHref);
            }
        });

        console.log('Tampermonkey: Alle Video-Links auf hqporner.com für Referer-Fix umgeschrieben.');
    });

})();
/*
// Hide Modern Scroll (Iframe Support)
(function () {
    'use strict';

    // 1. Kontext-Prüfung: Sind wir im Hauptfenster?
    // Wenn ja, brechen wir das Skript sofort ab. Es passiert nichts.
    if (window === window.top) {
        return;
    }

    // 2. Ab hier läuft der Code NUR noch innerhalb von iframes
    function initScrollbarHider() {
        function hideScrollbar() {
            const host = document.querySelector("#modern_scroll");

            // Da sich die Struktur im Shadow DOM befindet, müssen wir diesen durchdringen
            if (host?.shadowRoot) {
                // Vertikalen Container verstecken
                const elV = host.shadowRoot.querySelector("#ms_v_container");
                if (elV && elV.style.display !== "none") {
                    elV.style.display = "none";
                }

                // Horizontalen Container verstecken (optional, aber anhand deines HTMLs sinnvoll)
                const elH = host.shadowRoot.querySelector("#ms_v_container");
                if (elH && elH.style.display !== "none") {
                    elH.style.display = "none";
                }
            }
        }

        // Initiale Ausführung
        hideScrollbar();

        // Observer für den Fall, dass #modern_scroll asynchron im iframe geladen wird
        const obs = new MutationObserver((mutations) => {
            for (const mutation of mutations) {
                if (mutation.addedNodes.length > 0) {
                    hideScrollbar();
                    break; // Ein Treffer pro Batch reicht
                }
            }
        });

        const targetNode = document.body || document.documentElement;
        if (targetNode) {
            obs.observe(targetNode, { childList: true, subtree: true });
        }
    }

    initScrollbarHider();

})();
*/
/*
// Cookie für Darkmode
(function() {
    'use strict';

    try {
        createCookie('darkTheme', 'yes', 365);
    } catch {}
    function createCookie(name, value, days) {
        let expires = "";
        if (days) {
            const date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = "; expires=" + date.toUTCString();
        }
        // Setzt das Cookie. Wichtig: Pfad und Secure/SameSite
        document.cookie = name + "=" + value + expires + "; path=/; SameSite=Lax";
    }
})();
*/