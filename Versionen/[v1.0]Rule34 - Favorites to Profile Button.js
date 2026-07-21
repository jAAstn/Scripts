// ==UserScript==
// @name         Rule34 - Favorites to Profile Button
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1.0
// @description  Fügt einen "View Profile" Button in der Navbar ein, wenn man eine Favoriten-Seite besucht
// @match        https://rule34.xxx/index.php?page=favorites&s=view&id=*
// @icon         https://www.google.com/s2/favicons?sz=256&domain_url=https%3A%2F%2Frule34.xxx%2F
// @grant        GM_addStyle
// @run-at       document-body
// @tag          Eigene Scripts
// ==/UserScript==

(function () {
    'use strict';

    GM_addStyle(`
        div#header ul#navbar li:nth-of-type(4) { display: none !important; }
    `);

    // Aktuelle URL auslesen und ID extrahieren
    const url = window.location.href;
    const match = url.match(/[?&]id=(\d+)/);
    if (!match) return;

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

})();