// ========== SRCSET ENTFERNEN: IMMER ORIGINAL-AUFLÖSUNG ==========
(function () {
    'use strict';

    function enforceOriginalRes() {
        document.querySelectorAll('img[srcset]').forEach(img => {
            // Nur Instagram-CDN-Bilder – Avatare/Icons bleiben normal
            if (img.src.includes('cdninstagram.com')) {
                img.removeAttribute('srcset');
                img.removeAttribute('sizes');
            }
        });
    }

    enforceOriginalRes();

    // @run-at document-start: document.body kann beim Laden noch null sein.
    // document.documentElement existiert immer und ist Vorfahre von body – mit
    // subtree: true werden body-Änderungen genauso erfasst.
    const observer = new MutationObserver(enforceOriginalRes);
    observer.observe(document.documentElement, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['srcset']   // nur srcset beobachten = kaum Performance-Kosten
    });
})();
