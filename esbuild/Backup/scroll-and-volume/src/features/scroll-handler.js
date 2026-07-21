import { State } from '../core/state.js';

// Manueller Scroll-Override für Seiten, die nicht zur Standard-Heuristik passen.
//   selector : CSS-Selector des Zielelements
//   offset   : Pixel vom oberen Seitenrand (positiv = weiter nach unten, negativ = hoch)
export function setSiteSpecificScrollAction(selector, offset) {
    const performScroll = () => {
        const el = document.querySelector(selector);
        if (!el) return;
        const top    = el.getBoundingClientRect().top + window.scrollY;
        const target = top - offset;
        window.scrollTo({ top: target, behavior: 'smooth' });
    };
    State.siteSpecificScrollAction = performScroll;
    if (document.readyState === 'complete') setTimeout(performScroll, 500);
    else window.addEventListener('load', () => setTimeout(performScroll, 500));
}