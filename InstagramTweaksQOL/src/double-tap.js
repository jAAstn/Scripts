// ========== DISABLE DOUBLE TAP TO LIKE ==========
(function() {
    'use strict';
    function preventDoubleTapToLike(event) {
        const target = event.target;
        if (target.tagName?.toLowerCase() === 'img' ||
                target.closest('article') ||
                target.closest('[role="presentation"]')) {
            event.stopPropagation();
            event.preventDefault();
            return false;
        }
    }
    document.addEventListener('dblclick', preventDoubleTapToLike, true);
})();
