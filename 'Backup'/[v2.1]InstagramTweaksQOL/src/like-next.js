// ========== 1-KLICK AUF BILD: LIKE + WEITER ==========
// Hinweis: Der frühere IMG-Download-Code (GM.download / GM.xmlHttpRequest /
// queryFilename / isImageTallEnough …) war komplett auskommentiert und wurde
// beim Modul-Umbau entfernt. Aktives Feature: Klick auf ein Bild in einem
// Post = Like + automatisches Weiterblättern. Videos/Reels werden bewusst
// NICHT angetastet (Memory Saver).
(function () {
    'use strict';

    document.addEventListener('click', async event => {
        const target = event.target;
        const url = location.href;

        if (url.includes("instagram.com/explore/")) {
            return;
        }

        if (url.includes("instagram.com/p/") || url === "https://www.instagram.com/" || url === "https://instagram.com/") {
            if (target.tagName === 'IMG') {
                const article = target.closest('article');

                if (article) {
                    let nextButton = article.querySelector('button[aria-label="Next"]');

                    if (!nextButton) {
                        const likeSvg = article.querySelector('svg[aria-label="Like"]');
                        if (likeSvg) {
                            const likeBtn = likeSvg.closest('[role="button"]') || likeSvg.closest('button');
                            if (likeBtn) {
                                likeBtn.click();
                                await new Promise(r => setTimeout(r, 200));
                            }
                        }

                        const allNextIcons = document.querySelectorAll('svg[aria-label="Next"]');
                        for (const icon of allNextIcons) {
                            const btn = icon.closest('button');
                            if (btn) {
                                nextButton = btn;
                                break;
                            }
                        }
                    }

                    if (nextButton) {
                        setTimeout(() => {
                            nextButton.click();
                        }, 100);
                    }
                }
            }
        }
    });
})();
