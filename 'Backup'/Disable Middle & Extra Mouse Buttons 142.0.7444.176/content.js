(function () {
  function handleLinkOpening(e) {
    const target = e.target.closest('a');

    if (!target || !target.href || target.href.startsWith('javascript:') || target.href.startsWith(window.location.href.split('#')[0] + '#')) {
      return;
    }

    if (e.button === 1) {
      e.preventDefault();
      e.stopPropagation();

      if (e.type === 'pointerdown') {
        // Kontext prüfen – chrome.runtime kann nach Reload/Update der Extension undefined sein
        if (typeof chrome === 'undefined' || !chrome.runtime?.id) {
          console.warn('Extension-Kontext ungültig – bitte Seite neu laden');
          return;
        }
        try {
          chrome.runtime.sendMessage({ action: "openTab", url: target.href });
        } catch (err) {
          console.warn('Message konnte nicht gesendet werden:', err);
        }
      }
    }
  }

  document.addEventListener('pointerdown', handleLinkOpening, true);
  document.addEventListener('click', handleLinkOpening, true);
  document.addEventListener('auxclick', handleLinkOpening, true);
})();
