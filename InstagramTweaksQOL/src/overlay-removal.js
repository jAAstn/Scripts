// ========== OVERLAY UEBER BILDER ENTFERNEN ZUM DOWNLOADEN ==========
(function () {
    'use strict';

    const TARGET_CLASSES = ['x1ey2m1c', 'xtijo5x', 'x1o0tod', 'x10l6tqk', 'x13vifvy'];

    function removeOverlayDivs() {
        const selector = TARGET_CLASSES.map(c => `.${c}`).join('');
        const divs = document.querySelectorAll(`div${selector}`);

        divs.forEach(div => {
            if (!div.children.length && !div.textContent.trim()) {
                div.remove();
            }
        });
    }

    removeOverlayDivs();

    const observer = new MutationObserver(() => removeOverlayDivs());
    observer.observe(document.body, { childList: true, subtree: true });
})();
