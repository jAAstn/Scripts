import test from "node:test";
import assert from "node:assert/strict";

import {
  FakeElement,
  createChrome,
  createDocument,
  createWindow,
  loadContentScript,
  overlayOf,
} from "./helpers/content-harness.js";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function hover(document, target, x = 30, y = 40) {
  document.dispatch("mousemove", { target, clientX: x, clientY: y });
  await sleep(160);
  await new Promise((resolve) => setImmediate(resolve));
}

test("Hover zeigt Maße und entfernt den Tooltip bei zu kleinem Folgeziel", async () => {
  const document = createDocument();
  const window = createWindow();
  const chrome = createChrome({
    site: { hover: true, minWidth: 400, minHeight: 400 },
    info: { showSize: false, showType: false },
  });
  await loadContentScript(document, window, chrome);

  const big = new FakeElement("IMG", {
    currentSrc: "https://example.com/big.jpg",
    src: "https://example.com/big.jpg",
    naturalWidth: 1200,
    naturalHeight: 1500,
    isConnected: true,
    rect: { left: 20, top: 30, width: 200, height: 250, right: 220, bottom: 280 },
  });
  await hover(document, big);

  const overlay = overlayOf(document);
  assert.ok(overlay, "Tooltip wurde nicht angelegt");
  assert.equal(overlay.textContent, "1200×1500");
  assert.equal(overlay.style.display, "block");

  const small = new FakeElement("IMG", {
    currentSrc: "https://example.com/small.jpg",
    src: "https://example.com/small.jpg",
    naturalWidth: 100,
    naturalHeight: 100,
    isConnected: true,
  });
  await hover(document, small, 40, 50);

  assert.equal(overlay.style.display, "none", "alter Tooltip bleibt stehen");
});

test("Hover erkennt Datei-Links und zeigt den Dateinamen", async () => {
  const document = createDocument();
  const window = createWindow();
  const chrome = createChrome({
    site: { hover: true, fileLinks: true },
    info: { showSize: false, showType: false },
    download: { fileExtensions: ["pdf"] },
  });
  await loadContentScript(document, window, chrome);

  const link = new FakeElement("A", {
    href: "https://example.com/files/report.pdf",
    isConnected: true,
    rect: { left: 10, top: 10, width: 120, height: 20, right: 130, bottom: 30 },
  });
  await hover(document, link);

  const overlay = overlayOf(document);
  assert.ok(overlay, "Tooltip für Datei-Link fehlt");
  assert.equal(overlay.textContent, "report.pdf");
});
