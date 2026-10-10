// "Disable Middle & Extra Mouse Buttons" – Content-Script.
// Läuft in JEDEM Frame (all_frames) und ab document_start.
//
// Warum das Blocken so aufwendig aussieht – und warum iframes die ganze Zeit
// Probleme gemacht haben:
// Chromium entscheidet über die Mausbuttons 3/4 (Zurück/Vor) im Browser-Prozess,
// und zwar beim *mouseup*:
//   RenderWidgetHostImpl::OnMouseEventAck()  -> nur wenn der Renderer das Event
//                                               NICHT konsumiert hat
//   WebContentsImpl::HandleMouseEvent()      -> NavigationController::GoBack()/
//                                               GoForward()
// Ein preventDefault() muss also in dem Frame laufen, in dem das mouseup landet.
// Ein Handler nur im Top-Frame bringt nichts, sobald der Cursor über einem
// (cross-origin) iframe steht. Deshalb: alle Frames, window/capture, und
// zusätzlich pointerdown/pointerup/auxclick abdecken – Chromium wertet den
// "konsumiert"-Ack je Event aus, es ist nicht garantiert, dass er dauerhaft beim
// mouseup bleibt.
//
// Wichtig: Es wird ausschliesslich preventDefault() gesetzt, KEINE Propagation
// gestoppt. Der Browser braucht nur den "konsumiert"-Ack für History/Autoscroll;
// die Seite soll die Seitentasten weiterhin sehen (rule34 Combined Scripts
// nutzt X1 zum Favorisieren, das Overlay nutzt den Mittelklick).
(() => {
  // 1 = Mittelklick (Autoscroll/Link), 3 = Zurück, 4 = Vor
  const BLOCKED_BUTTONS = new Set([1, 3, 4]);
  const BLOCKED_EVENTS = [
    'pointerdown',
    'pointerup',
    'mousedown',
    'mouseup',
    'auxclick',
    'click',
    'dblclick',
  ];

  // Zeitfenster, in dem eine Browser-Navigation noch als "durchgerutscht" gilt.
  const UNDO_WINDOW_MS = 1500;

  function send(message, callback) {
    // Nach Reload/Update der Extension ist chrome.runtime.id kurzzeitig
    // undefined, dann gibt es keinen Weg zur Background-Seite.
    if (typeof chrome === 'undefined' || !chrome.runtime?.id) return;
    try {
      chrome.runtime.sendMessage(message, (reply) => {
        // lastError nur lesen, damit Chrome nicht "unchecked runtime.lastError" loggt.
        void chrome.runtime.lastError;
        if (callback) callback(reply);
      });
    } catch (err) {
      if (callback) callback(null);
    }
  }

  function linkForEvent(e) {
    const target = e.target;
    if (!target || typeof target.closest !== 'function') return null;
    const link = target.closest('a[href]');
    if (!link) return null;
    const href = link.href;
    if (!href || href.startsWith('javascript:')) return null;
    const base = window.location.href.split('#')[0];
    // Reine Sprungmarken würden den Tab nicht verlassen -> nichts zu tun.
    if (href === base || href.startsWith(base + '#')) return null;
    return href;
  }

  function onMouseEvent(e) {
    if (!BLOCKED_BUTTONS.has(e.button)) return;

    if (e.button === 1) {
      // Mittelklick auf einen Link: im Tab neben dem aktuellen öffnen, statt
      // den Tab zu navigieren (passiert auf pointerdown, sonst gäbe es kein
      // Default mehr).
      const href = linkForEvent(e);
      if (href && e.type === 'pointerdown') send({ action: 'openTab', url: href });
    } else {
      // 3/4: dem Background melden. Falls Chromium trotz preventDefault()
      // navigiert (iframe-Fall), nimmt der Top-Frame das unten zurück.
      if (e.type === 'mousedown' || e.type === 'mouseup') {
        armUndo(e.button); // sofort, ohne den Umweg über den Background
        send({ action: 'navPress', button: e.button, url: window.location.href });
      }
    }

    // Nur das Default unterbinden. Kein stopPropagation/stopImmediatePropagation:
    // sonst sehen die Seiten-Scripte (Favorisieren per X1, Tag-Overlay per
    // Mittelklick) die Seitentasten nicht mehr – der Browser selbst ist mit
    // preventDefault() trotzdem ausgeschaltet.
    e.preventDefault();
  }

  for (const type of BLOCKED_EVENTS) {
    // window/capture ist der frühestmögliche Punkt im Frame.
    window.addEventListener(type, onMouseEvent, { capture: true, passive: false });
  }

  // ------------------------------------------------------------------
  // Rücknahme der Browser-Navigation (nur Top-Frame, nur nach einem Druck,
  // den dieser Script selbst blockiert hat)
  // ------------------------------------------------------------------
  const isTopFrame = () => window.top === window;

  let undoArmedUntil = 0;
  let undoCooldownUntil = 0;
  let undoButton = 3;

  function undoNavigation() {
    const now = performance.now();
    if (now < undoCooldownUntil) return;
    undoCooldownUntil = now + UNDO_WINDOW_MS;
    undoArmedUntil = 0;
    // 3 = Zurück gedrückt -> wir sind eine History-Stufe zu weit zurück.
    if (undoButton === 3) history.forward();
    else history.back();
  }

  function armUndo(button) {
    if (!isTopFrame()) return;
    undoButton = button;
    undoArmedUntil = performance.now() + UNDO_WINDOW_MS;
  }

  if (isTopFrame()) {
    // Gleiches Dokument (SPA/pushState, z.B. rule34): der Sprung ist als
    // popstate sofort sichtbar.
    window.addEventListener(
      'popstate',
      () => {
        if (performance.now() < undoArmedUntil) undoNavigation();
      },
      true,
    );

    // Anderes Dokument: nach einem Back-Sprung landen wir entweder frisch hier
    // (dann steht es im Navigation-Timing) oder aus dem bfcache (pageshow mit
    // persisted). Der Background sagt uns, ob kurz zuvor ein Druck blockiert
    // wurde.
    window.addEventListener(
      'pageshow',
      (e) => {
        if (e.persisted && performance.now() < undoArmedUntil) undoNavigation();
      },
      true,
    );

    send({ action: 'getNavPress' }, (reply) => {
      if (!reply || !reply.recent || !isTopFrame()) return;
      const entry = performance.getEntriesByType('navigation')[0];
      if (!entry || entry.type !== 'back_forward') return;
      undoButton = reply.button;
      undoNavigation();
    });
  }

  // Der Background meldet jeden blockierten 3/4-Druck an Frame 0, weil der
  // Druck in einem iframe ja im iframe selbst aufläuft.
  chrome.runtime?.onMessage?.addListener((request) => {
    if (request?.action === 'armed') armUndo(request.button);
  });
})();