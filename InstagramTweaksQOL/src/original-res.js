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

    const observer = new MutationObserver(enforceOriginalRes);
    observer.observe(document.body, {
        childList: true,
        subtree: true,
        attributes: true,
        attributeFilter: ['srcset']   // nur srcset beobachten = kaum Performance-Kosten
    });
})();
