// ==UserScript==
// @name         Rule34 - Favorites Profile Button & Filter Fix
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2
// @description  Verhindert den Absturz der filterPosts Funktion und fügt einen "View Profile" Button in der Navbar ein
// @match        https://rule34.xxx/*
// @icon         https://www.google.com/s2/favicons?sz=256&domain_url=https%3A%2F%2Frule34.xxx%2F
// @grant        GM_addStyle
// @tag          Eigene Scripts
// @run-at       document-start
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
    // TEIL 2: Navbar Anpassungen (wartet auf DOM)
    // ==========================================

    // Wir müssen warten, bis der HTML-Body geladen ist, um die Navbar zu finden
    window.addEventListener('DOMContentLoaded', () => {
        const navbar = document.getElementById('navbar');
        if (!navbar) return;

        // Alle Listen-Elemente (li) der Navbar abrufen
        const items = navbar.querySelectorAll(':scope > li');

        // 1. "Posts" Link an 2. Stelle (Index 1) anpassen
        if (items.length >= 2) {
            const postsLink = items[1].querySelector('a');
            // Zur Sicherheit prüfen, ob es wirklich der "Posts" Link ist
            if (postsLink && postsLink.textContent.includes('Posts')) {
                // &amp; wird im href zu einem normalen &
                postsLink.href = 'https://rule34.xxx/index.php?page=post&s=list&tags=+-animated+-video+-animation+-gif+height%3a%3e1000';
            }
        }

        // 2. "View Profile" Button einfügen (nur wenn wir auf einer s=view Seite sind)
        const url = window.location.href;
        const match = url.match(/[?&]id=(\d+)/);

        if (url.includes('s=view') && match) {
            GM_addStyle(`
                div#header ul#navbar li:nth-of-type(4) { display: none !important; }
            `);

            const userId = match[1];
            const profileUrl = `https://rule34.xxx/index.php?page=account&s=profile&id=${userId}`;

            // Neues <li> Element erstellen
            const newLi = document.createElement('li');
            const newA = document.createElement('a');
            newA.href = profileUrl;
            newA.textContent = 'View Profile';
            newA.style.color = '#7ec8e3';
            newLi.appendChild(newA);

            // An 3. Stelle einfügen (nach "Posts", Index 1)
            if (items.length >= 2) {
                items[1].insertAdjacentElement('afterend', newLi);
            } else {
                // Fallback: ans Ende anhängen
                navbar.appendChild(newLi);
            }
        }
    });

})();