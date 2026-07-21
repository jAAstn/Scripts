// ==UserScript==
// @name         Rule34 - Favorites Profile Button & Filter Fix
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1.0
// @description  Verhindert den Absturz der filterPosts Funktion und fügt einen "View Profile" Button in der Navbar ein
// @include      *://rule34.xxx/index.php?page=favorites*
// @icon         https://www.google.com/s2/favicons?sz=256&domain_url=https%3A%2F%2Frule34.xxx%2F
// @grant        GM_addStyle
// @tag          Eigene Scripts
// @run-at       document-body
// ==/UserScript==

(function () {
    'use strict';

    // ==========================================
    // TEIL 1: Filter Fix (läuft sofort)
    // ==========================================

    // Wir erstellen einen unsichtbaren Container, damit das Layout nicht gestört wird
    var dummyContainer = document.createElement('div');
    dummyContainer.style.display = 'none';

    // Dummy für den Blacklist-Zähler (das Element, das den "innerHTML"-Fehler auslöst)
    var countDummy = document.createElement('span');
    countDummy.id = 'blacklist-count';

    // Dummy für die Blacklist-Sidebar (das Element, das versteckt werden soll)
    var sidebarDummy = document.createElement('div');
    sidebarDummy.id = 'blacklisted-sidebar';

    // Füge die Dummys in den Container ein
    dummyContainer.appendChild(countDummy);
    dummyContainer.appendChild(sidebarDummy);

    // Hänge den Container direkt ans oberste HTML-Dokument.
    document.documentElement.appendChild(dummyContainer);
    console.log("Rule34 Filter Fix: Dummy-Elemente wurden erfolgreich injiziert.");


    // ==========================================
    // TEIL 2: Profile Button (wartet auf DOM)
    // ==========================================

    const url = window.location.href;
    const match = url.match(/[?&]id=(\d+)/);

    // Führe Teil 2 nur aus, wenn wir auf einer spezifischen "view" Seite mit einer ID sind
    if (url.includes('s=view') && match) {

        // Wir müssen warten, bis der HTML-Body geladen ist, um die Navbar zu finden
        window.addEventListener('DOMContentLoaded', () => {

            GM_addStyle(`
                div#header ul#navbar li:nth-of-type(4) { display: none !important; }
            `);

            const userId = match[1];
            const profileUrl = `https://rule34.xxx/index.php?page=account&s=profile&id=${userId}`;

            // Navbar finden
            const navbar = document.getElementById('navbar');
            if (!navbar) return;

            // Neues <li> Element erstellen
            const newLi = document.createElement('li');
            const newA = document.createElement('a');
            newA.href = profileUrl;
            newA.textContent = 'View Profile';
            newA.style.color = '#7ec8e3';
            newLi.appendChild(newA);

            // An 3. Stelle einfügen (nach "Posts", Index 2)
            const items = navbar.querySelectorAll(':scope > li');
            if (items.length >= 2) {
                // Nach dem 2. <li> (index 1 = "Posts") einfügen
                items[1].insertAdjacentElement('afterend', newLi);
            } else {
                // Fallback: ans Ende anhängen
                navbar.appendChild(newLi);
            }
        });
    }

})();