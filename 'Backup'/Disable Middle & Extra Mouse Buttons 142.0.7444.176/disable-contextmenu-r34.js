(() => {
    window.addEventListener('contextmenu', function(e) {
        e.preventDefault();
        e.stoppropagation
    }, true);
})();
