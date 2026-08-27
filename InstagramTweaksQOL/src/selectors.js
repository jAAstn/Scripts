// ========== SELEKTOREN (AKTUALISIERT für 2026) ==========
// Geteilte DOM-Selektoren für Navigation, Reel-Skip, Tastatur & Mausrad.
// Instagram ändert Klassen oft – Selektoren zentral pflegen!

export const nextImg = () => document.querySelector('article button[aria-label="Next"], div[role="dialog"] button[aria-label="Next"]');
export const prevImg = () => document.querySelector('article button[aria-label="Go back"], div[role="dialog"] button[aria-label="Go back"]');
export const nextPgImg = () => document.querySelector('div[role="button"] button[aria-label="Next"]');
export const prevPgImg = () => document.querySelector('div[role="button"] button[aria-label="Go back"]');
export const nextPost = () => document.querySelector('svg[aria-label="Next"], div[role="dialog"] svg[aria-label="Next"]');
export const prevPost = () => document.querySelector('svg[aria-label="Go back"], div[role="dialog"] svg[aria-label="Go back"]');
export const closePost = () => document.querySelector('svg[aria-label="Close"], div[aria-label="Schließen"], button[aria-label="Close"]');
export const openFirst = () => document.querySelector('[role="tablist"]');
export const likePost = () => document.querySelector('svg[aria-label="Like"]');

export const isDialogOpen = () => !!document.querySelector('div[role="dialog"]');

export const currentPostIsReel = () => {
    const dialog = document.querySelector('div[role="dialog"]');
    if (!dialog) return false;
    const article = dialog.querySelector('article');
    if (!article) return false;   // noch am Laden → NICHT überspringen
    return !!article.querySelector('video, a[href*="/reel/"]');
};
