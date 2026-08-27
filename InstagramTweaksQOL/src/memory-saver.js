// ========== MEMORY SAVER v5 ==========
(function () {
    'use strict';

    // ----- CONFIG -----
    const MAX_POSTS = 50;
    const CLEANUP_THRESHOLD = 70;
    const PER_ROW = 5;

    // ----- CSS (nur Stories-/Reels-Strip ausblenden) -----
    const style = document.createElement('style');
    style.textContent = `
        div[role="presentation"] > div[aria-label="Stories"],
        div[role="presentation"] > div[aria-label="Reels"] {
            display: none !important;
        }
    `;
    document.head.appendChild(style);

    // ----- HELPERS -----

    /** Videos pausieren. Dialog: Reel komplett entfernen. Feed: display:none. */
    function hideVideos(root) {
        if (!root || !root.querySelectorAll) return;
        for (const video of root.querySelectorAll('video')) {
            video.pause();
            const article = video.closest('article');
            if (!article || article.dataset.scriptHidden) continue;
            article.dataset.scriptHidden = '1';

            if (article.closest('div[role="dialog"]')) {
                // NICHT remove()! navPost erkennt das Reel über das <video> im Artikel.
                article.style.visibility = 'hidden';
            } else {
                // Home-Feed: visibility:hidden statt display:none (Infinite Scroll intakt)
                article.style.visibility = 'hidden';
            }
        }
    }

    /** Entfernt alte <article>, wenn der Feed zu lang wird. */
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
            post.remove();
        }
    }

    /** Profil-Grid: Reels entfernen + Reihen auf 5 Bilder auffüllen. */
    function rebalanceGrid() {
        const allRows = [...document.querySelectorAll('main div._ac7v')].filter(r =>
            r.querySelector('a[href*="/p/"], a[href*="/reel/"]')
        );
        const rows = allRows.filter(r => !allRows.some(o => o !== r && o.contains(r)));
        if (!rows.length) return;

        rows.forEach(row => {
            [...row.children].forEach(cell => {
                if (cell.querySelector('a[href*="/reel/"]')) cell.remove();
            });
        });

        const cells = [];
        rows.forEach(row => {
            [...row.children].forEach(cell => {
                if (cell.querySelector('a[href*="/p/"]')) cells.push(cell);
            });
        });

        cells.forEach(cell => {
            cell.style.flexBasis = '20%';
            cell.style.maxWidth = '20%';
            cell.style.minWidth = '20%';
        });

        cells.forEach((cell, i) => {
            const target = rows[Math.floor(i / PER_ROW)];
            if (target && cell.parentElement !== target) {
                target.appendChild(cell);
            }
        });

        rows.forEach(row => {
            if (!row.children.length) row.remove();
        });
    }

    /** Stories-/Reels-Strip oben im Feed entfernen. */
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
    function scheduleScrub() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
            hideVideos(document);
            rebalanceGrid();
            stripHeaderBlocks(document);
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
