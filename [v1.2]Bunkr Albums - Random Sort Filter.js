// ==UserScript==
// @name         Bunkr Albums - Random Sort Filter (Fixed Grid)
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1.2
// @description  Fügt eine "Random"-Sortieroption hinzu und mischt nur die echten Alben durch.
// @match        https://balbums.st/*
// @match        https://balbums.se/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=balbums.st
// @grant        unsafeWindow
// @connect      bunkr.cr
// @connect      balbums.st
// @connect      dl.bunkr.cr
// @connect      s.bunkr.ru
// @connect      glb-apisign.cdn.cr
// @connect      cdn.cr
// @connect      *.cdn.cr
// @connect      scdn.st
// @connect      *.scdn.st
// @tag          Eigene Scripts
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    let isRandomActive = false;
    let observer = null;

    // Hilfsfunktion: Findet das RICHTIGE Grid (die Alben) und ignoriert Layout-Grids im Menü
    function getAlbumGrid() {
        const grids = Array.from(document.querySelectorAll('.grid'));
        if (grids.length === 0) return null;

        // Filtere Grids heraus, die Teil des Formulars/Menüs sind
        const contentGrids = grids.filter(g => !g.closest('form'));
        if (contentGrids.length === 0) return null;

        // Von den verbleibenden Grids nehmen wir dasjenige mit den meisten Elementen (Kindern).
        // Das Haupt-Album-Grid hat dutzende Kinder, Layout-Grids meist nur 2 bis 4.
        return contentGrids.reduce((prev, current) => (prev.children.length > current.children.length) ? prev : current);
    }

    // Fisher-Yates Shuffle-Algorithmus
    function shuffleArray(array) {
        for (let i = array.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [array[i], array[j]] = [array[j], array[i]];
        }
        return array;
    }

    // Sortiert die aktuell im Grid vorhandenen Alben
    function shuffleExistingAlbums() {
        const container = getAlbumGrid();
        if (!container) return;

        // Nur echte HTML-Elemente filtern (keine Text-Nodes)
        const items = Array.from(container.children).filter(item => item.nodeType === Node.ELEMENT_NODE);
        if (items.length === 0) return;

        shuffleArray(items);

        // DOM-Elemente neu anordnen
        items.forEach(item => container.appendChild(item));
    }

    // Überwacht das Nachladen von neuen Alben (Infinite Scroll)
    function setupInfiniteScrollObserver() {
        const container = getAlbumGrid();
        if (!container || observer) return;

        observer = new MutationObserver((mutations) => {
            if (!isRandomActive) return;

            let addedNodes = [];
            mutations.forEach(mutation => {
                mutation.addedNodes.forEach(node => {
                    if (node.nodeType === Node.ELEMENT_NODE) {
                        addedNodes.push(node);
                    }
                });
            });

            if (addedNodes.length > 0) {
                // Observer kurz pausieren, um Endlosschleife beim Umsortieren zu vermeiden
                observer.disconnect();

                shuffleArray(addedNodes);
                addedNodes.forEach(node => container.appendChild(node));

                // Observer reaktivieren
                observer.observe(container, { childList: true });
            }
        });

        observer.observe(container, { childList: true });
    }

    // Injiziert den Random-Button stabil in das Filter-Formular
    function injectRandomFilter() {
        if (document.getElementById('random-sort-btn')) return;

        // Sucht das Flex-Verzeichnis der Buttons im Advanced-Bereich
        const buttonGroup = document.querySelector('form[method="get"] .flex.flex-wrap') || document.querySelector('button[name="sort"]')?.parentElement;
        if (!buttonGroup) return;

        // Einen neuen Button im exakten Stil der Seite erstellen
        const randomBtn = document.createElement('button');
        randomBtn.id = 'random-sort-btn';
        randomBtn.type = 'button'; // Verhindert das Neuladen der Seite!

        // Klassen von einem bestehenden Button kopieren für das identische Design
        const siblingBtn = buttonGroup.querySelector('button');
        if (siblingBtn) {
            randomBtn.className = siblingBtn.className;
        } else {
            randomBtn.className = "px-3 py-1.5 text-sm font-medium rounded-md bg-secondary text-secondary-foreground hover:bg-secondary/80 transition-colors";
        }

        // Standard-Zustand (inaktiv) setzen
        randomBtn.classList.remove('bg-primary', 'text-primary-foreground', 'bg-slate-900', 'text-white');
        randomBtn.classList.add('bg-secondary', 'text-secondary-foreground');
        randomBtn.style.cursor = 'pointer';
        randomBtn.textContent = 'Random';

        // Event-Handling beim Klick auf "Random"
        randomBtn.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();

            isRandomActive = true;

            // Alle anderen Buttons in der Gruppe visuell deaktivieren
            Array.from(buttonGroup.querySelectorAll('button, a')).forEach(btn => {
                if (btn !== randomBtn) {
                    btn.classList.remove('bg-primary', 'text-primary-foreground', 'bg-slate-900', 'text-white');
                    btn.classList.add('bg-secondary', 'text-secondary-foreground');
                }
            });

            // Random Button als aktiv markieren
            randomBtn.classList.remove('bg-secondary', 'text-secondary-foreground');
            randomBtn.classList.add('bg-primary', 'text-primary-foreground');

            // Sofort die Alben mischen
            shuffleExistingAlbums();

            // Sicherstellen, dass der Observer läuft, falls weiter runtergescrollt wird
            setupInfiniteScrollObserver();
        });

        // Button an das Ende der Gruppe anhängen
        buttonGroup.appendChild(randomBtn);
    }

    // Kontinuierliche Überprüfung, falls DOM-Elemente leicht verzögert laden
    const checkInterval = setInterval(() => {
        const container = getAlbumGrid();
        const buttonGroup = document.querySelector('button[name="sort"]') || document.querySelector('form[method="get"]');

        if (container && buttonGroup) {
            injectRandomFilter();
        }
    }, 500);

})();