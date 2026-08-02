// ==UserScript==
// @name         Rule34 Filter Fix (Favorites)
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1.0
// @description  Verhindert den Absturz der filterPosts Funktion auf der Favoriten-Seite
// @match        *://rule34.xxx/index.php?page=favorites*
// @icon         https://i.imgur.com/9wDRVKB.png
// @grant        none
// @run-at       document-start
// @tag          Eigene Scripts
// ==/UserScript==

(function() {
    'use strict';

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
})();