// ==UserScript==
// @name         Rule34Video - Ultimate Optimizer
// @namespace    Ich / Gemini / Deepseek / Claude
// @version      3.1
// @description  Vereint: Auto-Login, Ads-Remover, Futa-Filter & perfekte Deaktivierung der +/- 10s Skip-Funktion.
// @author       Du & Gemini (Senior Dev) & deepseek
// @license      MIT
// @include      *://rule34video.com/*
// @icon         https://rule34video.com/favicon.ico
// @grant        unsafeWindow
// ==/UserScript==
/* @include      /^(https?:\/\/)[www.]*rule34video\.+[a-zA-Z]{2,63}(\/[^\s]*)?/
*/

// Ultimate Optimizer
(function() {
    'use strict';

    // ==========================================
    // ⚙️ KONFIGURATION
    // ==========================================
    const CONFIG = {
        login: {
            username: "ashbndjahsdikasn@outlook.de",
            password: "Sommer123"
        }
    };

    // Sicherer Zugriff auf den echten Window-Kontext der Webseite (wichtig für das site-eigene jQuery)
    const win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

    // ==========================================
    // 🛡️ MODUL 1: EVENT-INTERCEPTION (Run early)
    // ==========================================

    // Blockiert dblclick/doubletap direkt an der Wurzel, bevor der Player sie registrieren kann
    const origAddEventListener = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function(type, listener, options) {
        if (type === 'dblclick' || type === 'doubletap') {
            return;
        }
        return origAddEventListener.call(this, type, listener, options);
    };

    // Failsafe für Mobile Double-Tap
    document.addEventListener('touchstart', e => {
        if (e.touches.length === 1) {
            const now = Date.now();
            const last = document.lastTouch || 0;
            if (now - last < 400) {
                e.preventDefault();
                e.stopImmediatePropagation();
            }
            document.lastTouch = now;
        }
    }, { capture: true, passive: false });


    // ==========================================
    // 🛠️ MODUL 2: DOM MANIPULATION & LOGIK
    // ==========================================

    function killSkipControls() {
        const $ = win.jQuery || win.$;
        if (typeof $ !== 'undefined') {
            // Native Events des Players abklemmen
            $(document).off('.skipControls');
            $('.kt-player, .fp-ui, video').off('.skipControls');

            // UI-Elemente killen
            $('.fp-skip-indicator').remove();

            // MutationObserver der Webseite killen, der die Events neu binden will
            if (win.__kvsSkipControls && win.__kvsSkipControls.observer) {
                win.__kvsSkipControls.observer.disconnect();
            }
        }
    }

    function cleanDOM() {
        // 1. Werbung entfernen
        const adContainer = document.getElementById('custom_list_videos_most_recent_videos_items');
        if (adContainer) {
            adContainer.querySelectorAll('div > header').forEach(header => {
                if (header.parentElement) header.parentElement.remove();
            });
        }

        // 2. Futa-Videos entfernen
        document.querySelectorAll('div.item.thumb').forEach(item => {
            const futaTag = item.querySelector('a.th.js-open-popup > div.img.wrap_image > div.futa');
            if (futaTag) {
                item.remove();
            }
        });
    }

    function initAutoLogin() {
        const loginMenuButton = document.getElementById('login');
        if (!loginMenuButton) return; // Wenn der Button nicht da ist, sind wir bereits eingeloggt

        loginMenuButton.click(); // Popup öffnen

        let attempts = 0;
        const maxAttempts = 50; // Max 5 Sekunden warten

        const waitForPopup = setInterval(() => {
            attempts++;
            const usernameInput = document.getElementById('login_username');
            const passwordInput = document.getElementById('login_pass');
            const submitButton = document.querySelector('form[action="https://rule34video.com/login/"] input[type="submit"]');

            if (usernameInput && passwordInput && submitButton) {
                clearInterval(waitForPopup);
                usernameInput.value = CONFIG.login.username;
                passwordInput.value = CONFIG.login.password;

                // Kurze Pause, damit React/Vue (falls genutzt) den Value-Change registrieren kann
                setTimeout(() => submitButton.click(), 100);
            } else if (attempts >= maxAttempts) {
                clearInterval(waitForPopup);
            }
        }, 100);
    }

    // ==========================================
    // 🆕 MODUL 3: VIDEO IN NEUEM TAB + AUTO-SCROLL
    // ==========================================

    let loading = false;

    // 3.1 Video-Klicks in neuem Tab öffnen

    // function initNewTabVideo() {
    //     document.body.addEventListener('click', function(event) {
    //         let link = event.target.closest('a[href*="/video/"]');
    //         if (link) {
    //             event.preventDefault();
    //             event.stopPropagation();
    //             window.open(link.href, '_blank');
    //         }
    //     }, true);
    // }

    // 3.2 Automatisches Scrollen für unendlich viele Inhalte
    function loadMore() {
        if (loading) return;

        let nextButton = document.querySelector('div.item.pager.next > a[data-action="ajax"]');
        if (nextButton && nextButton.offsetParent !== null) {
            loading = true;
            nextButton.click();
            setTimeout(() => { loading = false; }, 1000);
        }
    }

    function initAutoScroll() {
        // Scroll-Listener
        window.addEventListener('scroll', function() {
            if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 0) {
                loadMore();
            }
        });

        // Anfangs einmal ausführen
        // setTimeout(loadMore, 1000);
    }

    // ==========================================
    // 🚀 INITIALISIERUNG & OBSERVER
    // ==========================================

    function init() {
        cleanDOM();
        killSkipControls();
        initAutoLogin();
        // initNewTabVideo();
        // initAutoScroll();

        // Ein EINZIGER, zentraler MutationObserver für die ganze Seite (viel besser für Performance)
        const centralObserver = new MutationObserver((mutations) => {
            let domChanged = false;
            for (let mutation of mutations) {
                if (mutation.addedNodes.length > 0) {
                    domChanged = true;
                    break;
                }
            }
            if (domChanged) {
                cleanDOM();
                killSkipControls(); // Nachfassen, falls der Player asynchron geladen wurde
            }
        });

        centralObserver.observe(document.body, { childList: true, subtree: true });

        // AJAX Hook als finaler Failsafe für SPA-Navigation
        const $ = win.jQuery || win.$;
        if (typeof $ !== 'undefined') {
            $(document).ajaxComplete(() => {
                setTimeout(() => {
                    cleanDOM();
                    killSkipControls();
                }, 300);
            });
        }
    }

    // Skript starten, sobald das DOM bereit ist
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    console.log('Rule34video Ultimate Script aktiviert - Alle Funktionen (Auto-Login, Ad-Remover, Futa-Filter, Skip-Block, Auto-Scroll, New-Tab-Video)');
})();

// Fancybox Rechtsklick schließen
(function() {
    'use strict';

    document.addEventListener('contextmenu', function(event) {
        // 1. Prüfen, ob das Fancybox-Overlay existiert
        const overlay = document.querySelector('.fancybox-overlay');
        if (!overlay || getComputedStyle(overlay).display === 'none') {
            return; // Fancybox ist nicht offen -> Skript abbauen
        }

        // 2. Prüfen, ob der Rechtsklick INNERHALB der Fancybox (roter Bereich) stattfand
        if (event.target.closest('.fancybox-wrap')) {
            // Klick war im Content-Bereich -> normales Kontextmenü erlauben, nichts tun
            return;
        }

        // 3. Klick war AUSSERHALB (grüner Bereich)
        // Standard-Kontextmenü des Browsers unterdrücken, damit es nicht stört
        event.preventDefault();

        // 4. Den nativen Schließen-Button der Fancybox suchen und anklicken
        const closeBtn = document.querySelector('.fancybox-close');

        if (closeBtn) {
            closeBtn.click();
        } else if (typeof window.jQuery !== 'undefined' && window.jQuery.fancybox) {
            // Fallback: Falls der Button im DOM fehlt, über die Fancybox-API schließen
            window.jQuery.fancybox.close();
        }
    });
})();

/*
// Cookie für Dauer Anmeldung
(function() {
    'use strict';

    // 1. Alle Cookies mit ihren spezifischen Attributen definieren
    const cookiesConfig = [
        { name: "category_group_id", value: "2109,1821", domain: ".rule34video.com", secure: false },
        { name: "kt_acctoken", value: "ODcuMTU4LjIyNS4xMzA", domain: ".rule34video.com", secure: true },
        { name: "kt_member", value: "1", domain: ".rule34video.com", secure: true },

        // kt_tcookie existiert zweimal auf leicht unterschiedlichen Domains (.rule34video.com vs rule34video.com)
        //{ name: "kt_tcookie", value: "1", domain: ".rule34video.com", secure: true },
        { name: "kt_tcookie", value: "1", domain: "rule34video.com", secure: false },

        // ACHTUNG: PHPSESSID ist HttpOnly. JavaScript kann das nicht überprüfen!
        // "check: false" sorgt dafür, dass das Skript diesen Cookie nicht abfragt,
        // um eine Endlos-Neuladeschleife zu verhindern.
        { name: "PHPSESSID", value: "juvlvkd2bc7cbucocvn1q5m7u7", domain: ".rule34video.com", secure: true, sameSite: "lax", check: false }
    ];

    // Hilfsfunktion: Liest den Wert aus
    function getCookie(name) {
        const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
        return match ? match[2] : null;
    }

    let needsUpdate = false;

    // 2. Prüfen, ob die überprüfbaren Cookies korrekt sind
    for (const config of cookiesConfig) {
        // Ignoriere Cookies, die wir nicht überprüfen sollen (wie HttpOnly)
        if (config.check === false) {
            continue;
        }

        if (getCookie(config.name) !== config.value) {
            needsUpdate = true;
            break; // Einer ist falsch/fehlt, also müssen wir updaten
        }
    }

    // 3. Cookies dynamisch setzen und Seite neu laden
    if (needsUpdate) {
        const expires = new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toUTCString(); // 1 Jahr

        cookiesConfig.forEach(config => {
            // Grundbaustein des Cookies
            let cookieString = `${config.name}=${config.value}; expires=${expires}; domain=${config.domain}; path=/`;

            // Sicherheits-Flags anhängen, falls sie im Array definiert sind
            if (config.secure) {
                cookieString += "; secure";
            }
            if (config.sameSite) {
                cookieString += `; SameSite=${config.sameSite}`;
            }

            // Cookie in den Browser schreiben
            document.cookie = cookieString;
        });

        console.log("[Tampermonkey] Cookies wurden nach neuen Vorgaben aktualisiert.");
        window.location.reload();
    }
})();
/*
//R34 Auto Max Quality
(function() {
    'use strict';

    // Maximum desired quality — change here
    // 5 = 4K, 4 = 1080p, 3 = 720p, 2 = 480p, 1 = 360p
    const MAX_QUALITY = 4;

    const FORMATS = [5, 4, 3, 2, 1]; // Format list from high to low

    // Gets currently selected format from DOM
    function getSelectedFormat() {
        const sel = document.querySelector('.fp-settings-list-item.is-selected a[data-format]');
        return sel ? parseInt(sel.getAttribute('data-format')) : 0;
    }

    // Determines real quality from video src suffix
    function getRealFormatFromSrc() {
        const vid = document.querySelector('video.fp-engine');
        if (!vid || !vid.src) return 0;

        const src = vid.src;
        if (src.includes('_1080p.mp4')) return 4;
        return 0;
    }

    // Finds highest available format ≤ MAX_QUALITY
    function getMaxAvailable() {
        for (let fmt of FORMATS) {
            if (fmt > MAX_QUALITY) continue;
            if (document.querySelector(`a[data-format="${fmt}"]`)) return fmt;
        }
        return 1;
    }

    // Clicks quality button
    function clickQuality(fmt) {
        const btn = document.querySelector(`a[data-format="${fmt}"]`);
        if (!btn) return false;

        // Remove tooltip if cursor over timeline
        const timeline = document.querySelector('.fp-timeline');
        if (timeline) {
            timeline.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true }));
        }

        // Open quality menu if closed
        const settingsBtn = document.querySelector('a.fp-settings');
        if (settingsBtn && !document.querySelector('.fp-settings-list.is-open')) {
            settingsBtn.click();
        }

        btn.click();
        console.log(`[R34-Q] Кликнули ${fmt}p / Clicked ${fmt}p`);
        return true;
    }

    // Main quality sync function
    function syncQuality(attempt = 1) {
        if (document.visibilityState !== 'visible') return;

        const selected = getSelectedFormat();
        const real    = getRealFormatFromSrc();
        const target  = getMaxAvailable();


        if (real === target) {
            return;
        }

        if (attempt > 20) {
            return;
        }

        if (clickQuality(target)) {
            setTimeout(() => syncQuality(attempt + 1), 1800);
        } else {
            setTimeout(() => syncQuality(attempt + 1), 1200);
        }
    }

    // Trigger on tab focus
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') {
            setTimeout(() => syncQuality(1), 1000);
        }
    });

    // Initial check if tab is already visible
    if (document.visibilityState === 'visible') {
        setTimeout(() => syncQuality(1), 4000);
    }

})();
*/