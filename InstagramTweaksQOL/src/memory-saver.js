// ========== MEMORY SAVER v6 ==========
//
// v6: React-Kompatibilität (Bugfix). Instagrams UI ist React (Comet) – entfernt
// oder verschiebt ein Script Knoten, die React verwaltet, crasht React beim
// nächsten Reconciliation mit
//   "Failed to execute 'removeChild' on 'Node': The node to be removed is
//    not a child of this node"
// und Instagram zeigt "Something went wrong". Das passierte beim Scrollen auf
// Profilen: rebalanceGrid v5 hat Reel-Zellen entfernt und Bild-Zellen zwischen
// Reihen verschoben. Deshalb gilt hier ab v6:
//   → React-verwaltete Knoten werden NIE entfernt oder verschoben, sondern
//     nur per display/visibility ausgeblendet (Knoten bleibt React erhalten).
(function () {
    'use strict';

    // ----- CONFIG -----
    const MAX_POSTS = 50;
    const CLEANUP_THRESHOLD = 70;

    // ----- CSS (Stories-/Reels-Strip ausblenden – ersetzt die alte
    //      stripHeaderBlocks-Funktion, die Knoten per remove() entfernt hat) -----
    const style = document.createElement('style');
    style.textContent = `
        div[role="presentation"] > div[aria-label="Stories"],
        div[role="presentation"] > div[aria-label="Reels"] {
            display: none !important;
        }
    `;
    document.head.appendChild(style);

    // ----- HELPERS -----

    /** Videos pausieren. Artikel ausblenden statt entfernen (React). */
    function hideVideos(root) {
        if (!root || !root.querySelectorAll) return;
        for (const video of root.querySelectorAll('video')) {
            video.pause();
            const article = video.closest('article');
            if (!article || article.dataset.scriptHidden) continue;
            article.dataset.scriptHidden = '1';
            // NICHT remove()! navPost erkennt das Reel über das <video> im Artikel.
            article.style.visibility = 'hidden';
        }
    }

    /**
     * Blendet alte <article> aus, wenn der Feed zu lang wird.
     * display:none statt remove() – der Knoten bleibt React erhalten, fällt
     * aber aus dem Layout (kein sichtbarer Platz, wie vorher nach remove()).
     * Die img.src-Entleerung bleibt, weil sie den Bildspeicher freigibt,
     * ohne Reacts Knotenstruktur anzufassen.
     */
    function cleanupPosts() {
        const articles = document.querySelectorAll('article:not([data-script-cleaned])');
        if (articles.length < CLEANUP_THRESHOLD) return;
        const excess = articles.length - MAX_POSTS;
        for (let i = 0; i < excess; i++) {
            const post = articles[i];
            const rect = post.getBoundingClientRect();
            if (rect.bottom > 0 && rect.top < window.innerHeight) continue;
            post.dataset.scriptCleaned = '1';
            post.querySelectorAll('img').forEach(img => {
                img.src = '';
                img.removeAttribute('src');
            });
            post.style.display = 'none';
        }
    }

    /**
     * Profil-Grid: Reel-Zellen ausblenden (React-sicher).
     * v5 hat Reel-Zellen per remove() entfernt und Bild-Zellen per
     * appendChild() zwischen Reihen verschoben (5 pro Reihe erzwungen) – genau
     * das hat Reacts DOM-Annahmen zerstört und den "Something went wrong"-
     * Crash beim Zurückscrollen ausgelöst. display:none entfernt Flex-Items
     * aus dem Layout, ohne den Knoten anzufassen: Reels sind weg, React bleibt
     * konsistent.
     */
    function hideGridReels() {
        const allRows = [...document.querySelectorAll('main div._ac7v')].filter(r =>
            r.querySelector('a[href*="/p/"], a[href*="/reel/"]')
        );
        const rows = allRows.filter(r => !allRows.some(o => o !== r && o.contains(r)));
        rows.forEach(row => {
            [...row.children].forEach(cell => {
                if (cell.querySelector('a[href*="/reel/"]') && !cell.dataset.reelHidden) {
                    cell.dataset.reelHidden = '1';
                    cell.style.display = 'none';
                }
            });
        });
    }

    // ----- DEBOUNCED MAIN LOOP -----
    let scheduled = false;
    function scheduleScrub() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
            hideVideos(document);
            hideGridReels();
            cleanupPosts();
        });
    }

    // ----- INIT -----
    function init() {
        if (document.body) {
            scheduleScrub();
            new MutationObserver(scheduleScrub).observe(document.body, { childList: true, subtree: true });
        } else {
            new MutationObserver((_, obs) => {
                if (document.body) { obs.disconnect(); init(); }
            }).observe(document.documentElement, { childList: true });
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init, { once: true });
    } else {
        init();
    }
})();
