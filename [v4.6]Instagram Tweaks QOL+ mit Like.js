// ==UserScript==
// @name         Instagram: Tweaks QOL+ mit Like
// @description  ←/→ + A/D + Mausrad für Bilder und Posts. Shift springt direkt zwischen Posts. ESC schließt Posts. Entfernt Werbung. Rechtsklick erlaubt. 1-Linksklick IMG Download, KEINE VIDEOS/REELS (Memory Saver).
// @match        https://www.instagram.com/*
// @connect      cdninstagram.com
// @connect      instagram.com
// @connect      *
// @version      4.6
// @author       J (überarbeitet)
// @icon         https://www.instagram.com/favicon.ico
// @namespace    greasyfork.org/users/12559
// @license      MIT
// @grant        GM.download
// @grant        GM.xmlHttpRequest
// ==/UserScript==

// Instagram v4.5 fixed
// https://claude.ai/chat/d23f4d74-5ee7-45e2-ba3f-650a485a953f

// Erste Version die von Claude überarbeitet wurde


// CHANGELOG 4.4 -> 4.5:
// - Reels werden nicht mehr ausgeblendet, sondern vollständig aus dem DOM entfernt
// - Nachfolgende Bilder/Posts rutschen automatisch an die Stelle der entfernten Reels
// - ✓ CSS-LAYOUT FIX: Bilder werden auf max 20% Breite limitiert (5 pro Reihe)
// - ✓ Grid-Flow auf 'row' gesetzt (nicht 'dense') damit Bilder nicht zu groß werden
// - Speicherverbrauch reduziert (keine versteckten Elemente mehr)
// CHANGELOG 4.3 -> 4.4:
// - Reels / removeReelDivs Fallback (Sämtliche reels werden erfolgreich ausgeblendet)
// CHANGELOG 4.2 -> 4.3:
// - Rechtsklick auf Bilder schließt nun den geöffneten Post (ohne Kontextmenü)
// - Verbesserte Selektor-Kette für Close-Button (unterstützt SVG, Button, Div, Dialog)
// - Automatische Parent-Ermittlung für klickbare Elemente (closest button/div[role="button"])
// - Kleine Timeout-Verzögerung (10ms) für zuverlässigeres Schließen
// - //console.log bei erfolgreichem Schließen hinzugefügt

// ========== SELEKTOREN (AKTUALISIERT für 2026) ==========
const nextImg = () => document.querySelector('article button[aria-label="Next"], div[role="dialog"] button[aria-label="Next"]');
const prevImg = () => document.querySelector('article button[aria-label="Go back"], div[role="dialog"] button[aria-label="Go back"]');
const nextPgImg = () => document.querySelector('div[role="button"] button[aria-label="Next"]');
const prevPgImg = () => document.querySelector('div[role="button"] button[aria-label="Go back"]');
const nextPost = () => document.querySelector('svg[aria-label="Next"], div[role="dialog"] svg[aria-label="Next"]');
const prevPost = () => document.querySelector('svg[aria-label="Go back"], div[role="dialog"] svg[aria-label="Go back"]');
const closePost = () => document.querySelector('svg[aria-label="Close"], div[aria-label="Schließen"], button[aria-label="Close"]');
const openFirst = () => document.querySelector('[role="tablist"]');
const likePost = () => document.querySelector('svg[aria-label="Like"]');

// ========== TASTATURSTEUERUNG (unverändert) ==========
document.addEventListener('keydown', event => {
    if (!location.pathname.match(/^\/$|^\/reels\/|^\/direct\/|^\/accounts\/|^\/your_activity\/|^\/.*\/saved\//g)) {
        event.stopPropagation();
        const key = event.key.toLowerCase();

        switch (true) {
            case (event.shiftKey && (event.key === 'ArrowRight' || key === 'd')):
                nextPost()?.parentElement?.click();
                break;
            case (event.key === 'ArrowRight' || key === 'd'):
                if (nextImg()) {
                    nextImg().click();
                } else if (nextPost()) {
                    nextPost().parentElement.click();
                } else if (openFirst()) {
                    openFirst().nextSibling?.querySelector('a')?.click();
                } else {
                    nextPgImg()?.click();
                }
                break;
            case (event.shiftKey && (event.key === 'ArrowLeft' || key === 'a')):
                prevPost()?.parentElement?.click();
                break;
            case (event.key === 'ArrowLeft' || key === 'a'):
                if (prevImg()) {
                    prevImg().click();
                } else if (prevPost()) {
                    prevPost().parentElement.click();
                } else {
                    prevPgImg()?.click();
                }
                break;
            case (event.key === 'Escape'):
                closePost()?.click();
                break;
        }
    }
});

// ========== RECHTSKLICK: SCHLIESST POSTS (NUR BEI BILDERN, KEIN KONTEXTMENÜ) ==========
document.addEventListener("contextmenu", (event) => {
    const target = event.target;
    const isImage = target.tagName === 'IMG';

    // Sucht nach dem Close-Button im aktuellen Post/Dialog
    const closeBtn = document.querySelector(
        'svg[aria-label="Close"], ' +
        'div[aria-label="Schließen"], ' +
        'button[aria-label="Close"], ' +
        'div[role="dialog"] button[aria-label="Close"], ' +
        'div[role="dialog"] svg[aria-label="Close"]'
    );

    // Wenn Post offen UND Klick auf Bild
    if (closeBtn && isImage) {
        event.preventDefault();
        event.stopPropagation();

        // Finde den tatsächlichen klickbaren Parent
        const actualButton = closeBtn.closest('button, div[role="button"]') || closeBtn;

        // Klicke mit einer kleinen Verzögerung (safe)
        setTimeout(() => {
            actualButton.click();
        }, 10);

        //console.log("📸 Post durch Rechtsklick auf Bild geschlossen");
        return false;
    }
});

// ========== MAUSRADSTEUERUNG ==========
window.addEventListener('wheel', function(event) {
    if (location.pathname.match(/p/)) {
        if (event.deltaY > 0) {
            if (nextImg()) {
                nextImg().click();
            } else if (nextPost()) {
                nextPost().parentElement.click();
            } else if (openFirst()) {
                openFirst().nextSibling?.querySelector('a')?.click();
            } else {
                nextPgImg()?.click();
            }
        } else {
            if (prevImg()) {
                prevImg().click();
            } else if (prevPost()) {
                prevPost().parentElement.click();
            } else {
                prevPgImg()?.click();
            }
        }
    }
});

// ========== RECHTSKLICK ZUM SPEICHERN ERLAUBT ==========
(function () {
    let css = `
    ._ovg3g, ._si7dy, ._9AhH0, ._aagw,
    .x1qjc9v5.x972fbf.xcfux6l.x1qhh985.xm0m39n.x9f619.x78zum5.xdt5ytf.x2lah0s.xk390pu
    .xdj266r.x11i5rnm.xat24cr.x1mh8g0r.xexx8yu.x4uap5.x18d9i69.xkhd6sd.xggy1nq
    .x11njtxf.x5yr21d.x10l6tqk.x17qophe.x13vifvy.xh8yej3 {
        display: none !important;
    }
    `;
    if (typeof GM_addStyle !== "undefined") {
        GM_addStyle(css);
    } else {
        const styleNode = document.createElement("style");
        styleNode.appendChild(document.createTextNode(css));
        (document.querySelector("head") || document.documentElement).appendChild(styleNode);
    }
    document.addEventListener('contextmenu', e => e.preventDefault());
})();

// ========== OVERLAY UEBER BILDER ENTFERNEN ZUM DOWNLOADEN ==========
(function () {
    'use strict';

    const TARGET_CLASSES = ['x1ey2m1c', 'xtijo5x', 'x1o0tod', 'x10l6tqk', 'x13vifvy'];

    function removeOverlayDivs() {
        const selector = TARGET_CLASSES.map(c => `.${c}`).join('');
        const divs = document.querySelectorAll(`div${selector}`);

        divs.forEach(div => {
            if (!div.children.length && !div.textContent.trim()) {
                div.remove();
            }
        });
    }

    // Beim Laden ausführen
    removeOverlayDivs();

    // MutationObserver für dynamisch nachgeladene Inhalte (Instagram lädt per Scroll nach)
    const observer = new MutationObserver(() => removeOverlayDivs());

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });

})();

// ========== 1-CLICK-BILD-DOWNLOAD + LIKE + WEITER (REPARIERT) ==========
(function () {
    'use strict';

    class HttpError extends Error {
        constructor(verb, response) {
            super(`HTTP request ${verb}.`, { cause: response });
        }
    }

    function httpRequest(method, url) {
        return new Promise((resolve, reject) => {
            function fail(verb) {
                return error => reject(new HttpError(verb, error));
            }

            GM.xmlHttpRequest({
                method,
                url: url.href,
                onload: resolve,
                onabort: fail('aborted'),
                ontimeout: fail('timed out'),
                responseType: 'blob',
            });
        });
    }

    function httpDownload(url, name) {
        return new Promise((resolve, reject) => {
            function fail(verb) {
                return error => reject(new HttpError(verb, error));
            }

            GM.download({
                url: url.href,
                name,
                onload: () => resolve(),
                onabort: fail('aborted'),
                ontimeout: fail('timed out'),
                responseType: 'blob',
            });
        });
    }

    const lineSeparator = '\r\n';
    const headerSeparator = ": ";

    function parseHeaders(headersString) {
        return headersString.split(lineSeparator).reduce((accumulator, line) => {
            const pivot = line.indexOf(headerSeparator);
            if (pivot === -1) return accumulator;
            const name = line.slice(0, pivot).trim().toLowerCase();
            const value = line.slice(pivot + headerSeparator.length).trim();
            accumulator[name] = value;
            return accumulator;
        }, {});
    }

    function filterFilename(name) {
        const match = /^.+\.(?:jpe?g|png|webp|heic)$/iu.exec(name)?.[0];
        return match?.replace(/\.(webp|heic)$/i, '.jpeg');
    }

    async function queryFilename(url) {
        const response = await httpRequest('HEAD', url);
        const disposition = parseHeaders(response.responseHeaders)['content-disposition'];
        if (disposition != null) {
            const serverName = /^(?:attachment|inline)\s*;\s*filename="([^"]+)"/iu.exec(disposition)?.[1];
            if (serverName != null) {
                return filterFilename(serverName);
            }
        }
    }

    function readFilename(url) {
        const branch = url.pathname;
        const leaf = branch.slice(branch.lastIndexOf('/') + 1);
        return filterFilename(leaf);
    }

    function sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }

    async function isImageTallEnough(url) {
        const image = new Image();
        image.src = url.href;
        await new Promise(resolve => image.onload = resolve);
        return image.height > 1000;
    }

    async function downloadImage(url, name, image) {
        const oldOpacity = image.style.opacity ?? 1;
        image.style.opacity = 1;
        await Promise.all([httpDownload(url, name), sleep(100)]);
        image.style.opacity = oldOpacity;
    }

    // NEUSTE BEGINN
    async function handleImageDownload(event, imageElement) {
        const url = new URL(imageElement.src, location.origin);
        // Hinweis: readFilename und queryFilename müssen im restlichen Skript definiert sein
        const name = (typeof readFilename === 'function' ? readFilename(url) : null) ?? (typeof queryFilename === 'function' ? await queryFilename(url) : "download.jpg");

        if (!name) {
            console.error("Kein gültiger Dateiname ermittelt.");
            return;
        }

        // Verhindert immer Link-Öffnen
        event.preventDefault();
        event.stopPropagation();

        // Hinweis: isImageTallEnough und downloadImage müssen definiert sein
        const isTallEnough = typeof isImageTallEnough === 'function' ? await isImageTallEnough(url) : true;

        if (isTallEnough) {
            if (typeof downloadImage === 'function') {
                downloadImage(url, name, imageElement).catch(console.error);
            } else {
                //console.log("Mock Download:", name);
            }
        } else {
            console.warn("Bild nicht groß genug – kein Download gestartet:", url.href);
        }
    }

    // Klick-Event Listener
    document.addEventListener('click', async event => {
        const target = event.target;
        const url = location.href;

        // Fall: Explore-Seite -> nichts tun
        if (url.includes("instagram.com/explore/")) {
            return;
        }

        // Fall: Post-Seite ODER genau die Startseite
        if (url.includes("instagram.com/p/") || url === "https://www.instagram.com/" || url === "https://instagram.com/") {
            if (target.tagName === 'IMG') {
                // 1. Download ausführen
                await handleImageDownload(event, target);

                // --- NEUER CODE START ---
                // 2. Suche das umschließende <article> Element (den Post-Container)
                const article = target.closest('article');

                if (article) {
                    // Schritt A: Versuche erst den "Carousel Next" Button innerhalb des Artikels zu finden
                    let nextButton = article.querySelector('button[aria-label="Next"]');

                    // Schritt B: Falls kein Carousel-Button da ist (Ende der Galerie oder Einzelbild)
                    if (!nextButton) {

                        // +++ NEU: LIKE FUNKTION EINGEFÜGT +++
                        // Wir suchen den Like-Button innerhalb dieses Artikels
                        const likeSvg = article.querySelector('svg[aria-label="Like"]');
                        if (likeSvg) {
                            // Dein HTML zeigt ein div mit role="button", daher suchen wir das Parent-Element
                            const likeBtn = likeSvg.closest('[role="button"]') || likeSvg.closest('button');

                            if (likeBtn) {
                                likeBtn.click();
                                //console.log("Post wurde geliked.");
                                // Kurze Pause, damit Instagram den Like registriert, bevor weitergeschaltet wird
                                await new Promise(r => setTimeout(r, 200));
                            }
                        }
                        // +++ ENDE LIKE FUNKTION +++

                        // Jetzt suche nach dem globalen "Nächster Beitrag" Button (der Pfeil rechts außen)
                        // Wir suchen nach einem SVG mit aria-label="Next"
                        const allNextIcons = document.querySelectorAll('svg[aria-label="Next"]');

                        for (const icon of allNextIcons) {
                            const btn = icon.closest('button');
                            // Wir nehmen den ersten Button, den wir finden (da der Carousel-Button oben schon ausgeschlossen wurde)
                            if (btn) {
                                nextButton = btn;
                                //console.log("Carousel Ende erreicht - wechsle zum nächsten Post Button.");
                                break;
                            }
                        }
                    }

                    // 4. Wenn irgendein "Next" Button gefunden wurde (Carousel oder Global), klicken
                    if (nextButton) {
                        // Optional: Kleine Verzögerung, damit es natürlicher wirkt
                        setTimeout(() => {
                            nextButton.click();
                            //console.log("Next-Button (Carousel oder Post) geklickt.");
                        }, 100);
                    }
                }
                // --- NEUER CODE ENDE ---
            }
            return;
        }

        // Fall 2: Bild im eigenen Container (#igBigContainer > #igAllImages > a > img)
        const specialImg = target.closest("div#igBigContainer div#igAllImages a img");
        if (specialImg) {
            await handleImageDownload(event, specialImg);
        }
    });
    /*
    document.addEventListener('contextmenu', async event => {
        const target = event.target;
        // Fall 3: normale
        if (location.href.includes("instagram.com/p/")) {
            // Hinweis: Selektoren ggf. prüfen, da Instagram Klassen oft ändert
            const normal = target.closest("div._aagu div._aagv img");
            if (target.tagName === 'IMG') {
                await handleImageDownload(event, target); // Hier eventuell "normal" statt target nutzen, je nach Logik
            }
            return;
        }
    });
    */
    // NEUSTE ENDE
})();

// ========== MEMORY SAVER v4.6 ==========
(function () {
    'use strict';

    // ----- CONFIG -----
    const MAX_POSTS = 50;                 // ab hier räumen wir auf
    const CLEANUP_THRESHOLD = 70;         // erst ab 70 Posts läuft Cleanup
    const REEL_CELL_SELECTOR  = 'div.x1lliihq.x1n2onr6.xh8yej3.x4gyw5p.x14z9mp.xhe4ym4.xaudc5v';
    const REEL_LINK_SELECTOR  = 'a[href*="/reel/"]';
    const OBSERVER_DEBOUNCE_MS = 100;      // max. ein Cleanup pro 100ms

    // ----- CSS (statisches Ausblenden, kein Layout-Shift) -----
    const style = document.createElement('style');
    style.textContent = `
        div[role="presentation"] > div[aria-label="Stories"],
        div[role="presentation"] > div[aria-label="Reels"] {
            display: none !important;
        }
        div.x1lliihq.x1n2onr6.xh8yej3.x4gyw5p.x14z9mp.xhe4ym4.xaudc5v:has(a[href*="/reel/"]) {
            display: none !important;
        }
        div.x1lliihq.x1n2onr6.xh8yej3.x4gyw5p.x14z9mp.xhe4ym4.xaudc5v {
            flex-basis: 20% !important;
            max-width: 20% !important;
            min-width: 20% !important;
        }
        div[class*="x1iyjqo2"][class*="xs83m0k"] {
            grid-auto-flow: row !important;
        }
    `;
    document.head.appendChild(style);

    // ----- HELPERS -----

    /**
     * Pausiert alle <video> innerhalb eines Wurzelknotens und blendet den
     * umgebenden <article> aus – aber NUR EINMAL pro Article (Marker-Flag).
     * Im Original wurde das Flag abgefragt, aber NIE gesetzt → Endlos-Schleife.
     */
    function hideVideos(root) {
        if (!root || !root.querySelectorAll) return;
        const videos = root.querySelectorAll('video');
        for (const video of videos) {
            video.pause();
            const article = video.closest('article');
            if (article && !article.dataset.scriptHidden) {
                article.dataset.scriptHidden = '1';     // ← BUG FIX
                article.style.opacity = '0';
                article.style.pointerEvents = 'none';
                article.style.height = '0';
                article.style.overflow = 'hidden';
            }
        }
    }

    /**
     * Entfernt alte <article>, wenn der Feed zu lang wird.
     * Threshold + Flag + Soft-Delay verhindern ständiges Re-Removal.
     */
    function cleanupPosts() {
        const articles = document.querySelectorAll('article:not([data-script-cleaned])');
        if (articles.length < CLEANUP_THRESHOLD) return;

        const excess = articles.length - MAX_POSTS;
        for (let i = 0; i < excess; i++) {
            const post = articles[i];
            // Doppelte Sicherheit: nicht den gerade sichtbaren entfernen
            const rect = post.getBoundingClientRect();
            if (rect.bottom > 0 && rect.top < window.innerHeight) continue;

            post.dataset.scriptCleaned = '1';           // ← BUG FIX
            // Bilder-src freigeben → Memory wird vom GC gegriffen
            post.querySelectorAll('img').forEach(img => {
                img.src = '';
                img.removeAttribute('src');
            });
            post.remove();
        }
    }

    /**
     * Entfernt Reel-/Video-Kacheln aus dem DOM (nicht nur ausblenden).
     * Idempotent: bereits entfernte Knoten treffen das Set nicht mehr.
     */
    function removeReelDivs(root = document) {
        if (!root) return;
        // Filter auf Kandidaten, um den querySelectorAll zu verkleinern
        const isReelContainer = (el) =>
            el.nodeType === 1 &&
            (el.matches?.(REEL_CELL_SELECTOR) || el.querySelector?.(REEL_LINK_SELECTOR));

        let nodes = [];
        if (isReelContainer(root)) nodes.push(root);
        if (root.querySelectorAll) {
            // nur Container-Divs selektieren, alles andere sind Kinder
            nodes.push(...root.querySelectorAll(REEL_CELL_SELECTOR));
        }

        for (const div of nodes) {
            if (!div.isConnected) continue;            // schon weg
            if (div.querySelector(REEL_LINK_SELECTOR)) {
                div.remove();
            }
        }
    }

    /**
     * Stories-/Reels-Strip oben im Feed direkt entfernen.
     */
    function stripHeaderBlocks(root) {
        if (!root) return;
        const headerSelectors = 'div[aria-label="Stories"], div[aria-label="Reels"]';
        const matches = root.matches?.(headerSelectors)
            ? [root]
            : root.querySelectorAll?.(headerSelectors) ?? [];
        matches.forEach(n => n.remove());
    }

    // ----- DEBOUNCED MAIN LOOP -----

    let scheduled = false;

    /**
     * Ein einziger rAF-getriggerter Cycle pro Observer-Burst statt
     * Aktionen pro Node. Verhindert CPU-Spikes beim Scroll.
     */
    function scheduleScrub() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
            hideVideos(document);
            removeReelDivs(document);
            stripHeaderBlocks(document);
            cleanupPosts();
        });
    }

    // ----- INIT -----

    function init() {
        if (document.body) {
            scheduleScrub();
            const observer = new MutationObserver(scheduleScrub);
            observer.observe(document.body, { childList: true, subtree: true });
        } else {
            // Edge case: body noch nicht da → einmalig beobachten
            new MutationObserver((_, obs) => {
                if (document.body) {
                    obs.disconnect();
                    init();
                }
            }).observe(document.documentElement, { childList: true });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();

// ========== DISABLE DOUBLE TAP TO LIKE ==========
(function() {
    'use strict';
    function preventDoubleTapToLike(event) {
        const target = event.target;
        if (target.tagName?.toLowerCase() === 'img' ||
            target.closest('article') ||
            target.closest('[role="presentation"]')) {
            event.stopPropagation();
            event.preventDefault();
            return false;
        }
    }
    document.addEventListener('dblclick', preventDoubleTapToLike, true);
})();

// ========== FULL-SIZE MEDIA SCROLL WALL ==========
(function() {
    'use strict';

    //console.log('hi insta scroll');
    // https://www.instagram.com/graphql/query/?query_hash=<hash>&variables={%22shortcode%22:%22<shortcode>%22}
    // https://i.instagram.com/api/v1/usertags/0000000000/feed/?count=12&max_id=0000000000000000000


    const IMAGES_PER_QUERY = 12;
    const NTH_TO_LAST_IMAGE = 3;
    const HEIGHT_PCT = .8;
    const WIDTH_PCT = .49;
    const VID_VOLUME = 0.02;
    var MODE = 'profile';
    const win = window;
    var userId = win.userId;
    var notLoaded = true;
    const tempDiv = document.createElement('div');

    if (win.trustedTypes && win.trustedTypes.createPolicy) { // Feature testing
        win.trustedTypes.createPolicy('default', {
            createHTML: (str) => str
        });
    }

    function pickMode() {
        //console.log('picking mode');
        if (document.location.href.match(/https:\/\/(www\.)?instagram.com\/?(\?|$|#)/)) {
            MODE = 'home';
            getQueryHash();
        } else if (document.location.href.match(/\/tagged\//)) {
            MODE = 'tagged';
            getUserId();
        } else if (document.location.href.match(/\/explore\//)) {
            MODE = 'explore';
            //console.log('"Explore" loading not implemented yet!');
            //getQueryHash();
        } else if (document.location.href.match(/https:\/\/(www\.)?instagram.com\/p\//)) {
            MODE = 'post';
        } else {
            MODE = 'profile';
            getUserId();
        }
        //console.log('MODE', MODE);
    }

    function getUserId() {
        ////console.log('getUserId');
        userId = userId || document.body.innerHTML.match(/profilePage_(\d+)/)?.[1];
        userId = userId || document.body.innerHTML.match(/<a author_id="(\d+)" class="heKAw"/)?.[1];
        if (userId) {
            //console.log('userId', userId);
            getQueryHash();
        } else {
            let req = indexedDB.open('redux');
            req.onsuccess = function(evt) {
                //console.log('req evt', evt);
                let db = req.result;
                let os = db.transaction("paths")?.objectStore("paths");
                let req2 = db.transaction("paths")?.objectStore("paths")?.get('users.usernameToId');
                req2.onsuccess = function(evt) {
                    //console.log('db evt', evt);
                    let result = req2?.result;
                    let userName = document.location.href.match(/https:\/\/(?:www\.)?instagram.com\/([^\/]{3,})/)?.[1];
                    //console.log('userName', userName);
                    userId = result?.[userName];
                    if (userId) {
                        getQueryHash();
                    } else {
                        requestUserId();
                        //console.log("Couldn't find user ID!");
                        return;
                    }
                };
            };
        }
    }

    function requestUserId() {
        let loc = document.location.href;
        if (loc.match(/https:\/\/(?:www\.)?instagram.com\/([^\/]{3,})\/?$/)) {
            loc += '?__a=1';
            fetch(loc)
                .then(resp => {
                return resp.json();
            })
                .then(json => {
                //console.log('userId json', json);
                userId = json?.graphql?.user?.id;
                if (userId) {
                    getQueryHash();
                } else {
                    //console.log("Couldn't find user ID!");
                    return;
                }
            });
        } else {
            //console.log("URL doesn't match a profile page");
            return;
        }
    }

    function getQueryHash() {
        //console.log('getQueryHash');
        let allScripts = Array.from(document.getElementsByTagName('script'));
        let PostPageContainer = allScripts.find(el => el.src && el.src.match(/ProfilePageContainer.js/));
        let ConsumerLibCommons = allScripts.find(el => el.src && el.src.match(/ConsumerLibCommons.js/));
        let Consumer = allScripts.find(el => el.src && el.src.match(/Consumer.js/));
        let randomJs = allScripts.find(el => el.src && el.src.match(/miOdM842jTv\.js/));
        randomJs = null;

        let y8 = '';//allScripts.find(el => el.src && el.src.match(/\/v3iNkn4\/|ODje2xQc3d4\.js|\/y8\//))?.src;

        var query_hash = false,
            query_id = false,
            doc_id = false;

        if (ConsumerLibCommons) {
            fetch(ConsumerLibCommons.src)
                .then(resp => {
                //console.log('resp 1', resp);
                return resp.text();
            })
                .then(text => {
                query_id = text.match(/profilePosts\.byUserId\.get.*?queryId:"([a-f0-9]+)"/)?.[1]; //profilePosts.byUserId.get(n))||void 0===s?void 0:s.pagination},queryId:"e5555555555555555555555555555508"
                let app_id = text.match(/instagramWebDesktopFBAppId='(\d+)'/)?.[1];
                let asbd_id = text.match(/ASBD_ID='(\d+)'/)?.[1];
                query_id && notLoaded && loadImages(query_id, query_hash, doc_id, app_id, asbd_id);
            });
        }

        if (PostPageContainer) {
            fetch(PostPageContainer.src)
                .then(resp => {
                //console.log('resp 2', resp);
                return resp.text();
            })
                .then(text => {
                query_id = text.match(/profilePosts\.byUserId\.get.*?queryId:"([a-f0-9]+)"/)?.[1]; //profilePosts.byUserId.get(n))||void 0===s?void 0:s.pagination},queryId:"e5555555555555555555555555555508"
                let app_id = text.match(/instagramWebDesktopFBAppId='(\d+)'/)?.[1];
                let asbd_id = text.match(/ASBD_ID='(\d+)'/)?.[1];
                query_id && notLoaded && loadImages(query_id, query_hash, doc_id, app_id, asbd_id);
            });
        }

        // l.pagination},queryId:"15b55555555555555555555555555551"
        if (Consumer) {
            fetch(Consumer.src)
                .then(resp => {
                //console.log('resp 3', resp);
                return resp.text();
            })
                .then(text => {
                query_id = text.match(/profilePosts\.byUserId\.get[^;]+queryId:\s*"([a-f0-9]+)"/)?.[1]; //text.match(/l\.pagination\},queryId:"([a-f0-9]+)"/); //const s="05555555555555555555555555555554",E="
                let app_id = text.match(/instagramWebDesktopFBAppId='(\d+)'/)?.[1];
                let asbd_id = text.match(/ASBD_ID='(\d+)'/)?.[1];
                query_id && notLoaded && loadImages(query_id, query_hash, doc_id, app_id, asbd_id);
            });
        }

        if (randomJs) {
            fetch(randomJs.src)
                .then(resp => {
                //console.log('resp 4', resp);
                return resp.text();
            })
                .then(text => {
                doc_id = text.match(/,"polarisUnexpected"\],\(function\(a,b,c,d,e,f,g\)\{"use strict";e=0;f="(\d+)";var h="/)?.[1]; //text.match(/l\.pagination\},queryId:"([a-f0-9]+)"/); //const s="05555555555555555555555555555554",E="
                let app_id = text.match(/instagramWebDesktopFBAppId='(\d+)'/)?.[1];
                app_id = app_id || text.match(/;\s*([a-z])\s*=\s*(['"])(\d+)\2;[^}]*f\.instagramWebDesktopFBAppId\s*=\s*\1;/)?.[3];
                let asbd_id = text.match(/ASBD_ID='(\d+)'/)?.[1];
                asbd_id = asbd_id || text.match(/([a-z]+)="(\d+)";f.ASBD_ID=\1/)?.[2];
                //console.log('app_id, asbd_id, doc_id', app_id, asbd_id, doc_id);
                doc_id && notLoaded && loadImages(query_id, query_hash, doc_id, app_id, asbd_id);
            });
        }

        //let fberror = win?.require?.('PolarisAPI')?.fetchFBInfo('foo');
        let fberror = null;
        (function checkError() {
            if (fberror?._state == 2) {
                ////console.log(typeof fberror?._value, '_value', fberror?._value);
                //console.log(fberror);
                y8 = fberror?._value?.fileName;
                y8 = y8 || fberror?._value?.stack?.match(/\((https[^\)]+)\)/)?.[1];
                y8 = y8 || Object.values(Object.values(win.pldmp)?.[0]).find(o => o.refs.length === 4 && o.url.match(/rsrc\.php.*\/[a-z]{2,3}_[A-Z]{2,3}\/[^\/.]{9,15}\.js/));
                if (y8) {
                    //console.log('y8', y8);
                    fetch(y8)
                        .then(resp => {
                        //console.log('resp 1', resp);
                        return resp.text();
                    })
                        .then(text => {
                        query_id = text.match(/,"regeneratorRuntime"\],\(function\(a,b,c,d,e,f,g\)\{f=0;var h="([a-f0-9]+)"/)?.[1];
                        query_id = query_id || text.match(/,"regeneratorRuntime"\],\(function\(a,b,c,d,e,f,g\)\{"use strict";f=0;var h="([a-f0-9]+)"/)?.[1];
                        query_id = query_id || text.match(/,"regeneratorRuntime"\],\(function\(a,b,c,d,e,f,g\)\{"use strict";e=0;f="([a-f0-9]+)"/)?.[1];
                        //query_id = query_id || text.match(/([a-z]{1,2})="([a-f0-9]{32})".*queryId:\1/)?.[2];
                        if (query_id && notLoaded) {
                            loadImages(query_id);
                        } else if (notLoaded) {
                            loadImages(-1);
                        }
                    });
                }
            } else {
                //window.setTimeout(checkError, 20);
                if (notLoaded) {
                    loadImages(-1);
                }
            }
        })();
    }

    // https://www.instagram.com/graphql/query/?query_hash=<queryhash>&variables=%7B%22id%22%3A%22<profle_id>%22%2C%22first%22%3A12%2C%22after%22%3A%22<after_code>%3D%3D%22%7D
    // https://www.instagram.com/graphql/query/?doc_id=<doc_id>&variables={"id":"<profile_id>","after":"<after_code>","first":12}
    function loadImages(query_id=0, query_hash=0, doc_id=0, app_id=936619743392459, asbd_id=129477, after=null) { // asbd_id=198387
        notLoaded = false;
        //console.log('MODE', MODE, 'query_id', query_id, 'query_hash', query_hash);
        app_id = app_id || 936619743392459;
        asbd_id = asbd_id || 129477;

        // let userId = document.querySelector('head > meta[property="instapp:owner_user_id"]')?.content;
        let imageListQueryUrl;
        let init = { responseType: 'json', credentials: 'include', referrerPolicy: 'no-referrer'};
        // if (MODE == 'profile') {
        //     if (!userId) {
        //         //console.log("Couldn't find user ID!", userId);
        //         return;
        //     }
        //     let queryVariables = {"id": userId, "first": IMAGES_PER_QUERY};
        //     if (after) queryVariables.after = after;
        //     let queryVariablesString = encodeURIComponent(JSON.stringify(queryVariables));
        //     imageListQueryUrl = `https://www.instagram.com/graphql/query/?query_hash=${query_id}&variables=${queryVariablesString}`;
        if (MODE == 'profile') {
            if (!userId) {
                //console.log("Couldn't find user ID!", userId);
                return;
            }
            let queryVariables = {"id": userId, "first": IMAGES_PER_QUERY};
            if (after) queryVariables.after = after;
            let queryVariablesString = encodeURIComponent(JSON.stringify(queryVariables));
            //https://i.instagram.com/api/v1/feed/user/696969696/?count=12&max_id=0000000000000000000_696969696
            imageListQueryUrl = `https://i.instagram.com/api/v1/feed/user/${userId}/?count=12`;
            if (after) {
                imageListQueryUrl += `&max_id=${after}`;
            }

            init.headers = {
                'X-IG-App-ID': app_id,
                'X-ASBD-ID': asbd_id,
                'X-CSRFToken': win._sharedData?.config?.csrf_token
            };
            //console.log(imageListQueryUrl, queryVariablesString, init);
        }
        if (MODE == 'tagged') {
            if (!userId) {
                //console.log("Couldn't find user ID!", userId);
                return;
            }
            imageListQueryUrl = `https://i.instagram.com/api/v1/usertags/${userId}/feed/?count=${IMAGES_PER_QUERY}`;
            if (after) {
                imageListQueryUrl += `&max_id=${after}`;
            }
            init.headers = {
                'X-IG-App-ID': app_id,
                'X-ASBD-ID': asbd_id,
                'X-CSRFToken': win._sharedData?.config.csrf_token
            }
        }
        if (MODE == 'home') {
            imageListQueryUrl = 'https://i.instagram.com/api/v1/feed/timeline/';
            //let fd = new FormData();
            let fd = new URLSearchParams();
            fd.set('is_async_ads_rti', 0);
            fd.set('is_async_ads_double_request', 0);
            fd.set('rti_delivery_backend', 0);
            fd.set('is_async_ads_in_headload_enabled', 0);
            fd.set('devide_id', win._sharedData?.device_id);
            if (after) {
                fd.set('max_id', after);
            }
            init.body = fd;
            init.method = 'POST';
            init.headers = {
                'X-IG-App-ID': app_id,
                'X-ASBD-ID': asbd_id,
                'X-CSRFToken': win._sharedData?.config.csrf_token
            }
        }

        fetch(imageListQueryUrl, init)
            .then(resp => {
            //console.log('json resp', resp);
            return resp.json();
        })
            .then(json => {
            //console.log('json', json);

            let timelineMedia, end_cursor, mediaList;

            timelineMedia = json.data?.user.edge_owner_to_timeline_media;
            end_cursor = timelineMedia?.page_info.end_cursor || json.next_max_id;
            mediaList = timelineMedia?.edges.map(n => n.node) || json.items || json.feed_items?.map(n => n.media_or_ad).filter(n => n);
            //console.log('end_cursor', end_cursor, 'media list', mediaList);

            let bigContainer = document.querySelector('#igBigContainer');
            // Create the main container if it doesn't exist
            if (!bigContainer) {
                tempDiv.innerHTML = `<div id="igBigContainer" style="background-color: #000;width: 100%;height: 100%;z-index: 999;position: fixed;top: 0;left: 0;overflow: scroll;overflow-x: hidden;">
                    <div id="igAllImages" style="display:block; text-align:center;"></div></div>`;
                bigContainer = tempDiv.firstElementChild;
                let newBody = document.createElement('body');
                document.body = newBody;
                document.body.appendChild(bigContainer);
                XMLHttpRequest.prototype.send = (evt) => {
                    ////console.log('No send!');
                };


                let imgStyle = document.createElement('style');
                imgStyle.type = 'text/css';
                setMaxSize(imgStyle);
                document.body.appendChild(imgStyle);
                window.addEventListener('resize', evt => setMaxSize(imgStyle));
                styleIt();
            }
            let innerContainer = bigContainer.firstElementChild;

            //console.log(mediaList);
            for (let media of mediaList) {
                addMedia(media, innerContainer);
            }

            if (end_cursor) {
                ////console.log('end_cursor', end_cursor);
                let triggerImage = document.querySelector('#igAllImages a:nth-last-of-type(3)') || document.querySelector('#igAllImages a:last-of-type');
                bigContainer.onscroll = (evt) => {
                    let vh = document.documentElement.clientHeight || window.innerHeight || 0;
                    if (triggerImage.getBoundingClientRect().top - 800 < vh) {
                        bigContainer.onscroll = null;
                        //console.log('loading next set of images');
                        loadImages(query_id, query_hash, doc_id, app_id, asbd_id, end_cursor);
                    }

                }
            }
        });
    }

    function getBestImage(media) {
        let bestUrl = null;
        let bestSize = 0;
        let list = media?.display_resources || media?.image_versions2?.candidates;;
        for (let m of list) {
            let w = m?.width || m?.config_width || 0;
            let h = m?.height || m?.config_height || 0;
            let size = Math.max(w, h);
            ////console.log('size', size, m);
            if (size > bestSize) {
                bestSize = size;
                bestUrl = m?.url || m?.src;
            }
        }
        //best = media?.display_resources?.reduce((a, b) => Math.max(a.width, a.height) > Math.max(b.width, b.height) ? a : b).src;
        return bestUrl;
    }

    function addMedia(media, container) {
        ////console.log('media', media);
        let shortcode = media?.shortcode || media?.code;
        let medias = media?.edge_sidecar_to_children?.edges?.map(n => n.node) ||
            media?.carousel_media ||
            [ media ];

        for (let i = 0; i < medias.length; i++) {
            let m = medias[i];
            let a = document.createElement('a');
            a.href = `https://www.instagram.com/p/${shortcode}/`;
            let un = media?.user?.username || media?.owner?.username;
            let caption = media?.caption?.text || media?.edge_media_to_caption?.edges?.[0]?.node?.text;
            a.title = ``;
            ////console.log('m', m);
            if (m?.is_video || m?.is_unified_video || m?.video_duration) {
                continue;
            } else if (m?.ad_id || m?.label === 'Sponsored') {
                //console.log('Skipping ad', m);
                return;
            } else {
                a.innerHTML += `<img src="${getBestImage(m)}">`;
                container.appendChild(a);
            }
        }
    }

    function setMaxSize(userStyle) {
        let vw = document.documentElement.clientWidth || window.innerWidth || 0;
        let vh = document.documentElement.clientHeight || window.innerHeight || 0;
        userStyle.innerHTML = `
#igAllImages img {
  max-height: 470px;
  max-width: ${vw * WIDTH_PCT}px;
  padding: 3px;
}
`;
    }

    function styleIt() {
        let userStyle = document.createElement('style');
        userStyle.type = 'text/css';
        userStyle.innerHTML = `

/*#loadallbutton {
  padding-top: 40px;
}*/
`;
        document.body.appendChild(userStyle);
        //console.log('styled');
    }

    function startUp() {
        (function insertButton() {
            let loadButton = document.querySelector("#loadallbutton");
            let insAt = null;
            if (!loadButton && !document.location.href.includes('instagram.com/p/')) {
                insAt = document.querySelector('div.fx7hk, div[role*=tablist]'); //, .ENC4C, .ZcHy5, ._47KiJ');
                if (insAt) {
                    styleIt();
                    tempDiv.innerHTML = profileButton;
                    loadButton = tempDiv.firstElementChild;
                    loadButton.onclick = pickMode;
                    insAt.appendChild(loadButton);
                } else {
                    //insAt = document.querySelector('article._8Rm4L, article[role="presentation"]')?.parentNode;
                    insAt = document.querySelector('._aac4._aac5._aac6._aac7, ._aac4._aac5._aac6');
                    insAt = document.querySelector('._aam1._aam2._aam5');
                    insAt = document.querySelector('._ab6o._ab6q');
                    insAt = document.querySelector('._aalv._aalx._aalz');
                    insAt = document.querySelector('._aak6');
                    insAt = insAt || document.querySelector('main > div.MxEZm');
                    if (insAt) {
                        styleIt();
                        tempDiv.innerHTML = homeButton;
                        loadButton = tempDiv.firstElementChild;

                        loadButton.onclick = pickMode;
                        insAt.prepend(loadButton);
                        //insAt.before(loadButton);
                        //insAt.after(loadButton);
                        //insAt.appendChild(loadButton);
                    }
                }
            }
            if (!insAt) {
                window.setTimeout(insertButton, 50);
            }
        })();
    }

    const profileButton = `<a aria-selected="false" class="_9VEo1 oajrlxb2 g5ia77u1 qu0x051f esr5mh6w e9989ue4 r7d6kgcz rq0escxv nhd2j8a9 nc684nl6 p7hjln8o kvgmc6g5 cxmmr5t8 oygrvhab hcukyx3x jb3vyjys rz4wbd8a qt6c0cv9 a8nywdso i1ao9s8h esuyzwwr f1sip0of lzcic4wl _aa-z _a6hd" role="tab" tabindex="0" id="loadallbutton"><span class="qzihg"><span class="_08DtY">Load Images</span></span></a>`;
    const homeButton = `<article class="_ab6k _ab6l _ab6m _aatb _aatc _aate _aatf _aath _aati _8Rm4L bLWKA M9sTE _1gNme L_LMM SgTZ1 Tgarh ePUX4" role="presentation" tabindex="-1" style="cursor: pointer;" id="loadallbutton">
    <div class="_ab8w  _ab94 _ab99 _ab9h _ab9m _ab9p qF0y9 Igw0E IwRSH YBx95 _4EzTm" style="max-height: inherit; max-width: inherit;">
        <div class="_aasi _aasj UE9AK">
            <div class="_ab8w  _ab94 _ab97 _ab9i _ab9k _ab9p qF0y9 Igw0E rBNOH CcYR1 ybXk5 _4EzTm">
                <header class="_aaqw _aaqx Ppjfr">
                    <div class="_aap6 _aap7 _aapa Jv7Aj mArmR pZp3x">
                        <div class="_aarf _aarg _aaqq RR-M- mrq0Z" aria-disabled="true" role="button" tabindex="-1">
                            <svg aria-label="" class="_8-yf5" color="#262626" fill="#262626" role="img" width="22" height="22" viewBox="0 0 24 20">
                                <rect fill="none" height="18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" width="18" x="3" y="3"></rect>
                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="9.015" x2="9.015" y1="3" y2="21"></line>
                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="14.985" x2="14.985" y1="3" y2="21"></line>
                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="9.015" y2="9.015"></line>
                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="14.985" y2="14.985"></line>
                            </svg>
                        </div>
                    </div>
                    <div class="_aaqy _aaq- o-MQd z8cbW">
                        <div class=" _aar1 RqtMr">
                            <div class="_aaqt e1e1d">
                                <div class="_aacl _aaco _aacw _aacx _aad6 _aade">
                                    <span class="_aap6 _aap7 _aap8 Jv7Aj mArmR MqpiF"><a class="oajrlxb2 g5ia77u1 qu0x051f esr5mh6w e9989ue4 r7d6kgcz rq0escxv nhd2j8a9 nc684nl6 p7hjln8o kvgmc6g5 cxmmr5t8 oygrvhab hcukyx3x jb3vyjys rz4wbd8a qt6c0cv9 a8nywdso i1ao9s8h esuyzwwr f1sip0of lzcic4wl _acan _acao _acat _acaw _a6hd sqdOP yWX7d _8A5w5 ZIAjV" tabindex="0">Load Images</a></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>
            </div>
        </div>
    </div>
</article>
`;
    startUp();

})();