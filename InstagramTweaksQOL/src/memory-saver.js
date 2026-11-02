// ========== MEMORY SAVER v9 ==========
//
// Grundprinzip seit v6: Instagrams UI ist React (Comet) – entfernt oder
// verschiebt ein Script React-verwaltete Knoten, crasht React beim nächsten
// Reconciliation mit "removeChild … not a child of this node" („Something went
// wrong“). Deshalb gilt: React-verwaltete Knoten werden NIE entfernt oder
// verschoben, sondern nur per display/visibility ausgeblendet.
//
// 5-Spalten-Zwang: PRIMÄR übernimmt reel-blocker.js das Entfernen der Reels
// auf der Datenschicht (bevor React sie rendert). Bekommt React keine Reels,
// rendert es von selbst ein sauberes 5er-Grid ohne Löcher – kein DOM-Eingriff
// nötig. Der Flow-Through-Ansatz (display:contents auf den Reihen + 20 %-Breiten
// + aspect-ratio) wurde nach mehreren kaputten Varianten (gestapelt/leer/
// gestapelt) VERWORFEN – der Restore-Test hat erneut dasselbe kaputte Layout
// gezeigt. Hier bleibt nur ein minimaler React-sicherer Fallback: durchgerutschte
// Reel-Zellen per display:none ausblenden.
//
// Was HIER bleibt (echter Memory Saver, React-sicher):
//   • Fallback: Reel-Zellen ausblenden (hideProfileReelCells)
//   • Videos pausieren (hideVideos)
//   • alte Feed-Artikel ausblenden, wenn der Feed zu lang wird (cleanupPosts)
//   • Stories-/Reels-Strip am Seitenanfang per CSS ausblenden
(function () {
    'use strict';

    // ----- CONFIG -----
    const MAX_POSTS = 50;
    const CLEANUP_THRESHOLD = 70;

    // ----- CSS (Stories-/Reels-Strip am Seitenanfang ausblenden) -----
    // Hinweis: Dies blendet den horizontalen Highlights-Bereich aus, NICHT die
    // Reel-Kacheln im Profil-Grid (die übernimmt reel-blocker auf Datenschicht).
    // @run-at document-start: document.head kann beim Laden noch null sein –
    // deshalb GM_addStyle (vom Tampermonkey-Handler) bzw. ein Head-Fallback,
    // der dokument-start-sicher ist (genau wie in rightclick-save.js).
    const stripCss = `
        div[role="presentation"] > div[aria-label="Stories"],
        div[role="presentation"] > div[aria-label="Reels"] {
            display: none !important;
        }
    `;
    if (typeof GM_addStyle !== "undefined") {
        GM_addStyle(stripCss);
    } else {
        const styleNode = document.createElement("style");
        styleNode.appendChild(document.createTextNode(stripCss));
        (document.querySelector("head") || document.documentElement).appendChild(styleNode);
    }

    // ----- HELPERS -----

    /**
     * Fallback: Reel-Kacheln im Profil-Grid ausblenden (React-sicher:
     * display:none auf der ZELLE, kein Entfernen). Primär entfernt reel-blocker.js
     * die Reels auf der Datenschicht (bevor React sie rendert) – dann existieren
     * gar keine Reel-Zellen und dieser Fallback findet nichts. Falls doch ein
     * Reel durchrutscht, wird hier die ganze Zelle (nicht nur der Link)
     * ausgeblendet, damit keine leere Fläche stehen bleibt.
     * (Rheie wird verkleinert)
	 */
    function hideProfileReelCells() {
        const path1 = (location.pathname || '').split('/')[1] || '';
        const isReserved = /^(reels|direct|accounts|explore|p|stories|s|tags|search|your_activity|session|api|about|legal|privacy|help|m)$/i.test(path1);
        if (!path1 || isReserved) return;
        document.querySelectorAll('a[href*="/reel/"]').forEach(link => {
            // Die ZELLE ausblenden (Eltern-Kachel), nicht nur den Link.
            const cell = link.closest('div');
            if (cell && cell.style.display !== 'none') {
                cell.style.setProperty('display', 'none', 'important');
            }
        });
    }
	let gridDiagnosed = true;
	/**
     * Fallback: Reel-Kacheln im Profil-Grid ausblenden (React-sicher:
     * display:none auf der ZELLE, kein Entfernen). Primär entfernt reel-blocker.js
     * die Reels auf der Datenschicht (bevor React sie rendert) – dann existieren
     * gar keine Reel-Zellen und dieser Fallback findet nichts. Falls doch ein
     * Reel durchrutscht, wird hier die ganze Zelle (nicht nur der Link)
     * ausgeblendet, damit keine leere Fläche stehen bleibt.
     * Entfernt Vollständig 
	 */
	function hideProfileReelTiles() {
		const path1 = (location.pathname || "").split("/")[1] || "";
		const isReserved = /^(reels|direct|accounts|explore|p|stories|s|tags|search|your_activity|session|api|about|legal|privacy|help|m)$/i.test(path1);
		if (!path1 || isReserved) return;
		const reels = document.querySelectorAll('a[href*="/reel/"]');
		reels.forEach((a) => {
			if (!a.dataset.scriptReelHidden) {
				a.dataset.scriptReelHidden = "1";
				a.style.display = "none";
			}
		});
		if (!gridDiagnosed && reels.length > 0) {
			gridDiagnosed = true;
			try {
				const tile = document.querySelector('main a[href*="/p/"], main a[href*="/reel/"]');
				const box = tile?.parentElement;
				const cs = box ? getComputedStyle(box) : null;
				console.log(
					"[reel-blocker] DOM: reels=" + reels.length,
					"| posts=" + document.querySelectorAll('main a[href*="/p/"]').length,
					"| container.display=" + (cs?.display || "-"),
					"| autoFlow=" + (cs?.gridAutoFlow || "-"),
					"| flexWrap=" + (cs?.flexWrap || "-"),
					"| gridCols=" + (cs?.gridTemplateColumns || "-")
				);
			} catch {
			}
		}
	}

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

    // ----- DEBOUNCED MAIN LOOP -----
    let scheduled = false;
    function scheduleScrub() {
        if (scheduled) return;
        scheduled = true;
        requestAnimationFrame(() => {
            scheduled = false;
			hideProfileReelTiles();
            // hideProfileReelCells();
            hideVideos(document);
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