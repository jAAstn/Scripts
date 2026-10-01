// "Disable Middle & Extra Mouse Buttons" – Service Worker.
//
// Relay für zwei Dinge:
//  1. Mittelklick auf einen Link -> Tab direkt rechts daneben öffnen.
//  2. Kurzzeit-Register für blockierte Seitentasten-Drücke (Button 3/4). Der
//     Content-Script meldet jeden blockierten Druck hierher; zusätzlich wird
//     Frame 0 ("armed") informiert, damit der Top-Frame eine Browser-Navigation
//     zurücknehmen kann, die Chromium trotz preventDefault() ausgeführt hat.
//     Das passiert, wenn der Cursor über einem cross-origin-iframe (z. B. einem
//     Video) steht: dort landet das mouseup in einem Frame, dessen "konsumiert"-
//     Ack nicht mehr für die Tab-Navigation zählt.
const PRESS_DEDUPE_MS = 250;
const PRESS_RECENT_MS = 1500;

let lastPress = null;

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request?.action === 'openTab' && sender.tab) {
    // Öffnet den Tab direkt rechts (index + 1) neben dem Ursprungs-Tab
    chrome.tabs.create({
      url: request.url,
      active: false,
      index: sender.tab.index + 1,
    });
    return;
  }

  if (request?.action === 'navPress' && sender.tab) {
    const now = Date.now();
    // Ein Druck erzeugt mousedown + mouseup -> Nachrichten entprellen.
    if (!lastPress || now - lastPress.ts >= PRESS_DEDUPE_MS) {
      lastPress = { button: request.button, ts: now };
      chrome.tabs
        .sendMessage(
          sender.tab.id,
          { action: 'armed', button: request.button },
          { frameId: 0 },
        )
        .catch(() => {
          // Kein Top-Frame oder Script dort nicht aktiv -> nicht schlimm.
        });
    }
    return;
  }

  if (request?.action === 'getNavPress') {
    const press =
      lastPress && Date.now() - lastPress.ts < PRESS_RECENT_MS ? lastPress : null;
    lastPress = null; // einmalig auswerten
    sendResponse({ recent: !!press, button: press ? press.button : 3 });
  }
});