(() => {
  const BLOCKED_BUTTONS = new Set([1, 3, 4]);

  function blockMouseEvent(e) {
    if (!BLOCKED_BUTTONS.has(e.button)) return;

    // Optional: Konsole zur Debug-Zwecken
    // console.log(`Mouse button ${e.button} blocked`);

    e.preventDefault();
    e.stopImmediatePropagation();
  }

  document.addEventListener('mousedown', blockMouseEvent, true);
  document.addEventListener('mouseup', blockMouseEvent, true);
})();
