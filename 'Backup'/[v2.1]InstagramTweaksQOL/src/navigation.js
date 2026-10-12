// ========== TASTATURSTEUERUNG + MAUSRAD + RECHTSKLICK-SCHLIESSEN ==========
import {
    nextImg, prevImg, nextPgImg, prevPgImg,
    nextPost, prevPost, closePost, openFirst,
} from './selectors.js';
import { navPost } from './reel-skip.js';

// Auf diesen Seiten nicht eingreifen (Eingaben des Nutzers nicht blockieren)
const IGNORED_ROUTES = /^\/$|^\/reels\/|^\/direct\/|^\/accounts\/|^\/your_activity\/|^\/.*\/saved\//g;

// ----- TASTATURSTEUERUNG -----
document.addEventListener('keydown', event => {
    if (!location.pathname.match(IGNORED_ROUTES)) {
        event.stopPropagation();
        const key = event.key.toLowerCase();

        switch (true) {
            case (event.shiftKey && (event.key === 'ArrowRight' || key === 'd')):
                navPost(1);
                break;
            case (event.key === 'ArrowRight' || key === 'd'):
                if (nextImg()) {
                    nextImg().click();
                } else if (nextPost()) {
                    navPost(1);
                } else if (openFirst()) {
                    openFirst().nextSibling?.querySelector('a')?.click();
                } else {
                    nextPgImg()?.click();
                }
                break;
            case (event.shiftKey && (event.key === 'ArrowLeft' || key === 'a')):
                navPost(-1);
                break;
            case (event.key === 'ArrowLeft' || key === 'a'):
                if (prevImg()) {
                    prevImg().click();
                } else if (prevPost()) {
                    navPost(-1);
                } else {
                    prevPgImg()?.click();
                }
                break;
            case (event.key === 'Escape'):
                closePost()?.click();
                break;
        }
    }
});

// ----- MAUSRADSTEUERUNG -----
window.addEventListener('wheel', function(event) {
    if (location.pathname.match(/p/)) {
        if (event.deltaY > 0) {
            if (nextImg()) {
                nextImg().click();
            } else if (nextPost()) {
                navPost(1);
            } else if (openFirst()) {
                openFirst().nextSibling?.querySelector('a')?.click();
            } else {
                nextPgImg()?.click();
            }
        } else {
            if (prevImg()) {
                prevImg().click();
            } else if (prevPost()) {
                navPost(-1);
            } else {
                prevPgImg()?.click();
            }
        }
    }
});

// ----- RECHTSKLICK: SCHLIESST POSTS (NUR BEI BILDERN, KEIN KONTEXTMENÜ) -----
document.addEventListener("contextmenu", (event) => {
    const target = event.target;
    const isImage = target.tagName === 'IMG';

    const closeBtn = document.querySelector(
        'svg[aria-label="Close"], ' +
        'div[aria-label="Schließen"], ' +
        'button[aria-label="Close"], ' +
        'div[role="dialog"] button[aria-label="Close"], ' +
        'div[role="dialog"] svg[aria-label="Close"]'
    );

    if (closeBtn && isImage) {
        event.preventDefault();
        event.stopPropagation();

        const actualButton = closeBtn.closest('button, div[role="button"]') || closeBtn;

        setTimeout(() => {
            actualButton.click();
        }, 10);

        return false;
    }
});
