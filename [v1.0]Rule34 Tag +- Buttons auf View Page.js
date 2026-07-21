// ==UserScript==
// @name        Rule34 Tag +/- Buttons auf View Page
// @namespace   jAstn
// @author      It's a Me, jAstn!
// @version     1.0
// @description Fügt + und - Buttons neben dem "?" auf view&id Seiten hinzu.
// @match       https://rule34.xxx/index.php?page=post&s=view&id=*&tags=*
// @grant       none
// @tag         Eigene Scripts
// @icon        https://i.imgur.com/A4mCAUN.png
// ==/UserScript==

(function() {
    'use strict';

    // 1. Finde das Suchfeld
    const searchInput = document.querySelector('input[name="tags"]') || document.getElementById('tags');

    // 2. Leere den aktuellen Inhalt (value) des Suchfelds beim Laden der Seite
    if (searchInput) {
        searchInput.value = "";
    }

    // 3. Finde alle Tag-Listenelemente (tag-type-copyright, tag-type-character etc.)
    const tagItems = document.querySelectorAll('li[class^="tag-type-"]');

    tagItems.forEach(li => {
        // Hole alle Links (<a>) innerhalb dieses <li>
        const links = li.querySelectorAll('a');

        // Wenn es weniger als 2 Links gibt (also ? und den Tag-Namen), überspringen
        if (links.length < 2) return;

        const tagLink = links[1]; // Der zweite Link enthält den Tag-Namen als href

        // Extrahiere den genauen Tag aus der URL (z.B. aus &tags=bandai_namco)
        const urlParams = new URLSearchParams(tagLink.search);
        const tagName = urlParams.get('tags');

        if (!tagName) return;

        // Erstelle den '+' Button
        const plusBtn = document.createElement('a');
        plusBtn.href = "#";
        plusBtn.textContent = "+";
        plusBtn.style.margin = "0 3px"; // Ein kleines bisschen Abstand
        plusBtn.addEventListener('click', (e) => {
            e.preventDefault();
            addTagToSearch(tagName);
        });

        // Erstelle den '-' Button
        const minusBtn = document.createElement('a');
        minusBtn.href = "#";
        minusBtn.textContent = "-";
        minusBtn.style.marginRight = "4px"; // Abstand zum eigentlichen Tag
        minusBtn.addEventListener('click', (e) => {
            e.preventDefault();
            addTagToSearch("-" + tagName);
        });

        // Füge die beiden Buttons direkt VOR dem eigentlichen Tag-Link ein
        li.insertBefore(plusBtn, tagLink);
        li.insertBefore(minusBtn, tagLink);
    });

    // Hilfsfunktion, um Tags in das Suchfeld einzufügen
    function addTagToSearch(tag) {
        if (searchInput) {
            // Wenn schon Text drin steht, und es nicht mit einem Leerzeichen endet, hänge eins an
            if (searchInput.value && !searchInput.value.endsWith(" ")) {
                searchInput.value += " ";
            }
            searchInput.value += tag + " "; // Fügt den Tag mit einem Leerzeichen am Ende an
        }
    }
})();