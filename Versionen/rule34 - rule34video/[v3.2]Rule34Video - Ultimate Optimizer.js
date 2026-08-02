// ==UserScript==
// @name         Rule34Video - Ultimate Optimizer
// @namespace    Ich / Gemini / Deepseek / Claude
// @version      3.2
// @description  Vereint: Auto-Login, Ads-Remover, Futa-Filter, Skip-Fix & integriertes CSS (Stylus Ersatz).
// @author       Du & Gemini (Senior Dev) & deepseek
// @license      MIT
// @match        https://rule34video.com/*
// @icon         https://rule34video.com/favicon.ico
// @grant        unsafeWindow
// @grant        GM_addStyle
// ==/UserScript==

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

    // Sicherer Zugriff auf den echten Window-Kontext
    const win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

    // ==========================================
    // 🎨 MODUL 0: INTEGRIERTES CSS (STYLUS ERSATZ)
    // ==========================================
    function initPageCSS() {
        // 1. Feste Body-Klasse setzen basierend auf dem echten Seiten-Laden.
        // Verhindert das Zerschießen des Layouts, wenn Fancybox die URL ändert.
        const path = window.location.pathname;
        if (path.startsWith('/models/')) document.body.classList.add('page-models');
        else if (path.startsWith('/members/')) document.body.classList.add('page-members');
        else if (path.startsWith('/my/')) document.body.classList.add('page-my');
        else if (path.startsWith('/video/')) document.body.classList.add('page-video');

        // 2. CSS injizieren
        const customCSS = `
            /* --- GLOBALE REGELN --- */
            .kt-player .fp-skip-indicator span { display: block; white-space: nowrap; }
            .aside.order, .filter, .sidebar_pages .sidebar { width: 260px; margin: 0 10px 0 -250px; }
            .content_general { margin-right: -120px; }
            .fancybox-inner, .fancybox-outer, .fancybox-wrap { max-width: 200% !important; width: 1420px !important; height: auto !important; }
            .aside.member-sidebar { left: 0px; position: relative; margin-left: -20px !important; }
            .fancybox-wrap.fancybox-desktop.fancybox-type-ajax.fancybox-opened { top: 0px !important; }
            .container {
    margin-left: 100px;
    width: 1600px;
    max-width: 1920px;
    position: relative;
    margin-right: 0px;
    padding-right: 0px;
    padding-left: 0px;
}
            .profile_wrap.profile_wrap_custom { left: 750px; position: relative; }
            .popup.second { max-width: none; }

            /* --- MODELS & MEMBERS BASE --- */
            body.page-models .container,
            body.page-members .container { margin-left: 100px; }

            /* --- MEMBERS ONLY --- */
            body.page-members .profile_wrap { scale: 0.85; left: 38rem !important; top: 0px !important; }
            body.page-members .videos_list { left: 115px !important; }

            /* --- VIDEO PAGE ONLY --- */
            body.page-video .profile_wrap.profile_wrap_custom { left: 750px; position: relative; }
            body.page-video .videos_list.videos_list_clear { left: 115px; }
            body.page-members .videos_list_clear {
    position: relative;
    background: -o-linear-gradient(right,#ce5f5d,#424c55);
    background: -webkit-gradient(linear,right top,left top,from(#ce5f5d),to(#424c55));
    background: linear-gradient(-90deg,#ce5f5d,#424c55);
    background-size: 200% 200%;
    -webkit-animation: 10s infinite gradient;
    animation: 10s infinite gradient;
    padding: 10px 20px;
    margin: 0 0 10px;
    height: auto;
    overflow: hidden;
}
            body.page-video .twocolumns { margin-right: -60px; }
            body.page-video .content_general {margin-right: 0px;}

            /* --- MY & VIDEO KOMBINIERT --- */
            body.page-my .aside.order.profile_wrap.profile_wrap_custom,
            body.page-video .aside.order.profile_wrap.profile_wrap_custom { left: 0 !important; position: relative !important; }

            body.page-my .profile_wrap { scale: 0.85 !important; left: 35px !important; top: 0px !important; }
            body.page-video .profile_wrap { scale: 0.85 !important; left: 36.1rem !important; top: 0px !important; }

            body.page-my .aside.member-sidebar,
            body.page-video .aside.member-sidebar { left: 0px; position: static; margin-left: 10px !important; }
        `;

        GM_addStyle(customCSS);
    }

    // ==========================================
    // 🛡️ MODUL 1: EVENT-INTERCEPTION
    // ==========================================
    const origAddEventListener = EventTarget.prototype.addEventListener;
    EventTarget.prototype.addEventListener = function(type, listener, options) {
        if (type === 'dblclick' || type === 'doubletap') {
            return;
        }
        return origAddEventListener.call(this, type, listener, options);
    };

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
            $(document).off('.skipControls');
            $('.kt-player, .fp-ui, video').off('.skipControls');
            $('.fp-skip-indicator').remove();

            if (win.__kvsSkipControls && win.__kvsSkipControls.observer) {
                win.__kvsSkipControls.observer.disconnect();
            }
        }
    }

    function cleanDOM() {
        const adContainer = document.getElementById('custom_list_videos_most_recent_videos_items');
        if (adContainer) {
            adContainer.querySelectorAll('div > header').forEach(header => {
                if (header.parentElement) header.parentElement.remove();
            });
        }

        document.querySelectorAll('div.item.thumb').forEach(item => {
            const futaTag = item.querySelector('a.th.js-open-popup > div.img.wrap_image > div.futa');
            if (futaTag) {
                item.remove();
            }
        });
    }

    function initAutoLogin() {
        const loginMenuButton = document.getElementById('login');
        if (!loginMenuButton) return;

        loginMenuButton.click();

        let attempts = 0;
        const maxAttempts = 50;

        const waitForPopup = setInterval(() => {
            attempts++;
            const usernameInput = document.getElementById('login_username');
            const passwordInput = document.getElementById('login_pass');
            const submitButton = document.querySelector('form[action="https://rule34video.com/login/"] input[type="submit"]');

            if (usernameInput && passwordInput && submitButton) {
                clearInterval(waitForPopup);
                usernameInput.value = CONFIG.login.username;
                passwordInput.value = CONFIG.login.password;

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

//     function initAutoScroll() {
//         // Scroll-Listener
//         window.addEventListener('scroll', function() {
//             if (window.innerHeight + window.scrollY >= document.body.offsetHeight - 0) {
//                 loadMore();
//             }
//         });

//         // Anfangs einmal ausführen
//         setTimeout(loadMore, 1000);
//     }

    // ==========================================
    // 🚀 INITIALISIERUNG & OBSERVER
    // ==========================================
    function init() {
        initPageCSS(); // Lade das CSS direkt beim Start
        cleanDOM();
        killSkipControls();
        initAutoLogin();
        // initNewTabVideo();
        // initAutoScroll();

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
                killSkipControls();
            }
        });

        centralObserver.observe(document.body, { childList: true, subtree: true });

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

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    console.log('Rule34video Ultimate Script aktiviert - Inklusive Custom CSS!');
})();

// Fancybox Rechtsklick schließen
(function() {
    'use strict';

    document.addEventListener('contextmenu', function(event) {
        const overlay = document.querySelector('.fancybox-overlay');
        if (!overlay || getComputedStyle(overlay).display === 'none') {
            return;
        }

        if (event.target.closest('.fancybox-wrap')) {
            return;
        }

        event.preventDefault();

        const closeBtn = document.querySelector('.fancybox-close');

        if (closeBtn) {
            closeBtn.click();
        } else if (typeof window.jQuery !== 'undefined' && window.jQuery.fancybox) {
            window.jQuery.fancybox.close();
        }
    });
})();