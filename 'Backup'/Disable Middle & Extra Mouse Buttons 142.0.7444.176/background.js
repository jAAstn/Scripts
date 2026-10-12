chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === "openTab" && sender.tab) {
    // Öffnet den Tab direkt rechts (index + 1) neben dem Ursprungs-Tab
    chrome.tabs.create({
      url: request.url,
      active: false,
      index: sender.tab.index + 1
    });
  }
});