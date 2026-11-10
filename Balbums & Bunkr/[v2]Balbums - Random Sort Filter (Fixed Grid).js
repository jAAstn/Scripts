// ==UserScript==
// @name         balbums - Random Sort Filter (Fixed Grid)
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2
// @description  v2.1: [RANDOM]-Button rechts neben dem SORT-Select. Jeder Klick mischt die Album-Karten im Grid neu, nachgeladene Karten werden weiter mitgemischt.
// @match        https://balbums.st/*
// @icon         https://i.imgur.com/CaXIHsn.png
// @tag          Eigene Scripts
// @run-at       document-end
// @connect      *
// ==/UserScript==

(function () {
  'use strict';

  const CARD_SEL = 'a[href*="bunkr.cr/a/"]';
  const SENTINEL_ID = 'balbums-sentinel'; // Sentinel von "Random Pages" muss am Ende bleiben
  const BTN_ID = 'rsf-random-btn';

  let observer = null;
  let observedGrid = null;

  // ---------- Grid ----------
  // v2.1: <div class="grid grid-cols-2 …"> mit den Karten als direkten <a>-Kindern.
  function getAlbumGrid() {
    const contentGrids = Array.from(document.querySelectorAll('.grid'))
      .filter(g => !g.closest('form')); // Layout-Grids im Formular ignorieren
    if (!contentGrids.length) return null;

    // Das Grid mit den meisten Album-Links gewinnt (nicht das mit den meisten Kindern,
    // sonst könnte ein Sentinel/Platzhalter-Grid dazwischenfunken).
    let best = null;
    let bestCount = 0;
    for (const grid of contentGrids) {
      const n = grid.querySelectorAll(':scope > ' + CARD_SEL).length;
      if (n > bestCount) { bestCount = n; best = grid; }
    }
    if (best) return best;

    return contentGrids.reduce((prev, current) =>
      (prev.children.length > current.children.length) ? prev : current);
  }

  const albumCards = grid =>
    Array.from(grid.children).filter(el => el.nodeType === Node.ELEMENT_NODE && el.matches(CARD_SEL));

  function keepSentinelLast(grid) {
    const sentinel = grid.querySelector('#' + SENTINEL_ID);
    if (sentinel) grid.appendChild(sentinel);
  }

  // Fisher-Yates
  function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
  }

  function shuffleGrid() {
    const grid = getAlbumGrid();
    if (!grid) return false;

    // Nur echte Album-Karten mischen – keine Sentinel-/Fremd-Knoten.
    const cards = albumCards(grid);
    if (cards.length < 2) return false;

    shuffleArray(cards);
    cards.forEach(card => grid.appendChild(card));
    keepSentinelLast(grid);
    return true;
  }

  // ---------- Nachladen ----------
  // "Random Pages" hängt nachgeladene Karten ans Grid; die werden hier mitgemischt.
  // Der Observer startet erst mit dem ersten Klick auf [RANDOM].
  function watchGrid() {
    const grid = getAlbumGrid();
    if (!grid) return;
    if (observer && observedGrid === grid && grid.isConnected) return;

    if (observer) observer.disconnect();
    observedGrid = grid;

    observer = new MutationObserver(mutations => {
      const added = [];
      for (const mutation of mutations) {
        for (const node of mutation.addedNodes) {
          if (node.nodeType === Node.ELEMENT_NODE && node.matches && node.matches(CARD_SEL)) {
            added.push(node);
          }
        }
      }
      if (!added.length) return;

      // disconnect, sonst löst das Umsortieren selbst neue Mutationen aus (Endlosschleife)
      observer.disconnect();
      shuffleArray(added);
      added.forEach(node => grid.appendChild(node));
      keepSentinelLast(grid);
      observer.observe(grid, { childList: true });
    });

    observer.observe(grid, { childList: true });
  }

  // ---------- Button ----------
  // v2.1: Die rechte Gruppe der Filterzeile enthält PER, SORT und den [RESET]-Link.
  // Der Button wird direkt vor [RESET] eingesetzt und übernimmt dessen Chrome-Optik.
  function findButtonSlot() {
    const reset = document.querySelector('#searchForm a[href*="?search="]');
    if (reset && reset.parentElement) return { parent: reset.parentElement, before: reset };

    const sortSelect = document.querySelector('#searchForm select[name="sort"]');
    if (sortSelect && sortSelect.parentElement && sortSelect.parentElement.parentElement) {
      return { parent: sortSelect.parentElement.parentElement, before: null };
    }
    return null;
  }

  function buildButton() {
    const existing = document.getElementById(BTN_ID);
    if (existing) return existing;

    const slot = findButtonSlot();
    if (!slot) return null;

    const btn = document.createElement('button');
    btn.id = BTN_ID;
    btn.type = 'button'; // kein Formular-Submit
    btn.textContent = '[RANDOM]';
    btn.title = 'Grid neu mischen';
    btn.setAttribute('aria-label', 'Grid neu mischen');
    // Identisch zu den Selects der Filterzeile (theme-input setzt Fläche + Rahmenfarbe).
    btn.className = 'theme-input border px-1.5 py-1 text-[10px] focus:outline-none cursor-pointer';
    btn.addEventListener('click', event => {
      event.preventDefault();
      event.stopPropagation();
      if (!shuffleGrid()) return;
      watchGrid();
      // sichtbar "an": Akzentfarbe des Themes
      btn.style.color = 'var(--accent)';
      btn.style.fontWeight = '600';
    });

    if (slot.before && slot.before.parentElement === slot.parent) slot.parent.insertBefore(btn, slot.before);
    else slot.parent.appendChild(btn);
    return btn;
  }

  // ---------- Start ----------
  // document-end: Formular steht bereits. Kurz nachfassen, falls es später gerendert wird.
  let attempts = 0;
  (function boot() {
    if (buildButton()) return;
    if (!document.querySelector('#searchForm')) return; // Seite ohne Suche/Sortierung
    if (attempts++ < 20) setTimeout(boot, 250);         // max. 5 s
  })();
})();
