import test from "node:test";
import assert from "node:assert/strict";

import {
  FakeElement,
  createChrome,
  createDocument,
  createWindow,
  loadContentScript,
} from "./helpers/content-harness.js";

test("1-Klick stoppt die Propagation nicht: Seiten-Skripte sehen den Klick", async () => {
  const document = createDocument();
  const window = createWindow();
  const chrome = createChrome({
    site: {
      id: "instagram-regex",
      pattern: "instagram.com/p/*",
      hover: false,
      download: true,
      ignoreThumbs: true,
      minWidth: 0,
      minHeight: 0,
      minDownloadHeight: 0,
      selectors: [],
      excludeSelectors: [],
      fileLinks: false,
    },
  });

  await loadContentScript(document, window, chrome);

  let pageClicks = 0;
  document.addEventListener("click", () => {
    pageClicks += 1;
  });

  const url = "https://www.instagram.com/p/abc/media/?size=large";
  const image = new FakeElement("IMG", {
    currentSrc: url,
    src: url,
    naturalWidth: 1080,
    naturalHeight: 1350,
    isConnected: true,
  });
  const event = {
    target: image,
    button: 0,
    ctrlKey: false,
    metaKey: false,
    shiftKey: false,
    altKey: false,
  };
  document.dispatch("click", event);

  assert.equal(event.defaultPrevented, true, "Navigation zur Bild-URL wird verhindert");
  assert.equal(event.propagationStopped, undefined, "Propagation bleibt intakt");
  assert.equal(pageClicks, 1, "anderes Seiten-Skript erhält den Klick");

  await new Promise((resolve) => setImmediate(resolve));
  assert.ok(chrome.received.download, "Download wird weiterhin gestartet");
  assert.equal(chrome.received.download.url, url);
});
