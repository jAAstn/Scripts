// ========== OVERLAY UEBER BILDER ENTFERNEN ZUM DOWNLOADEN ==========
// React-sicher: Overlays werden ausgeblendet (display:none) statt entfernt.
// Wer React-verwaltete Knoten per remove() entfernt, crasht Instagram beim
// nächsten Reconciliation mit removeChild-Fehlern ("Something went wrong").
// Für leere, transparente Overlay-Divs ist display:none optisch identisch –
// sie fallen aus Layout und Hit-Testing, Rechtsklick trifft das Bild.
(function () {
    'use strict';

    const TARGET_CLASSES = ['x1ey2m1c', 'xtijo5x', 'x1o0tod', 'x10l6tqk', 'x13vifvy'];

    function hideOverlayDivs() {
        const selector = TARGET_CLASSES.map(c => `.${c}`).join('');
        const divs = document.querySelectorAll(`div${selector}`);

        divs.forEach(div => {
            if (!div.children.length && !div.textContent.trim()) {
                div.style.display = 'none';
            }
        });
    }

    hideOverlayDivs();

    // @run-at document-start: document.body kann beim Laden noch null sein.
    // document.documentElement existiert immer und ist Vorfahre von body.
    const observer = new MutationObserver(() => hideOverlayDivs());
    observer.observe(document.documentElement, { childList: true, subtree: true });
})();
