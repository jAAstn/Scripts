// ========== REELS IN DER POST-SEQUENZ AUTOMATISCH ÜBERSPRINGEN ==========
import { isDialogOpen, currentPostIsReel, nextPost, prevPost } from './selectors.js';

const MAX_SKIPS = 15;          // Sicherheitsgrenze gegen Endlosschleifen
let navTimer = null;

/**
 * Navigiert zwischen Posts (dir: 1 = weiter, -1 = zurück) und überspringt
 * Reels automatisch, solange die Limits es erlauben.
 */
export function navPost(dir) {
    clearInterval(navTimer);                         // vorherigen Lauf abbrechen
    const getBtn = () => (dir === 1 ? nextPost() : prevPost());
    const click = () => getBtn()?.parentElement?.click();

    click();
    let skips = 0;
    let checks = 0;

    navTimer = setInterval(() => {
        if (!isDialogOpen() || skips >= MAX_SKIPS || checks >= 8) {
            clearInterval(navTimer);
            return;
        }
        checks++;
        if (currentPostIsReel()) {
            skips++;
            checks = 0;                              // nach einem Skip neu zählen
            click();
        }
    }, 140);
}
