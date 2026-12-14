import test from "node:test";
import assert from "node:assert/strict";

import { normalizeSettings } from "../shared/rules.js";
import { resolveBestImage } from "../background/bestimage.js";

const THUMB =
  "https://simp6.cuckcapital.cr/panda/th/f22958f9-2c4b-4834-aaf4-afd488f13825.jpg";
const ORIGINAL =
  "https://simp6.cuckcapital.cr/panda/e05f6a09-128e-4bbc-89b8-d765d2439382.jpg?s=sda1L0oWPe-zogI8k_EPGUDkwFiA9vwQ8joT0vHSbQg";

const API_PAYLOAD = {
  image: {
    original_url: ORIGINAL,
    original_filename: "e05f6a09-128e-4bbc-89b8-d765d2439382.jpg",
    width: 3840,
    height: 5120,
    size_bytes: 2457619,
    mime: "image/jpeg",
  },
};

function settings(overrides = {}) {
  return normalizeSettings({
    download: { bestQuality: true, resolveSource: true, ...overrides },
  });
}

function jsonResponse(payload, status = 200) {
  return new Response(JSON.stringify(payload), {
    status,
    headers: { "content-type": "application/json" },
  });
}

function pngResponse(width = 1600, height = 1200, total = 1000) {
  const bytes = new Uint8Array(24);
  bytes.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 0);
  const view = new DataView(bytes.buffer);
  view.setUint32(16, width);
  view.setUint32(20, height);
  return new Response(bytes, {
    status: 206,
    headers: {
      "content-type": "image/png",
      "content-range": `bytes 0-65535/${total}`,
    },
  });
}

function withFetch(handler, fn) {
  const original = globalThis.fetch;
  globalThis.fetch = handler;
  return Promise.resolve()
    .then(fn)
    .finally(() => {
      globalThis.fetch = original;
    });
}

test("goonbox-API wird abgefragt und liefert das Original", async () => {
  const calls = [];
  await withFetch(
    async (url) => {
      calls.push(String(url));
      return jsonResponse(API_PAYLOAD);
    },
    async () => {
      const result = await resolveBestImage({
        url: THUMB,
        sourceUrl: "https://goonbox.cr/img/sVTEOoJMAmT",
        pageUrl: "https://simpcity.cr/threads/1/",
        settings: settings(),
      });
      assert.equal(result.url, ORIGINAL);
      assert.equal(result.width, 3840);
      assert.equal(result.height, 5120);
      assert.equal(result.size, 2457619);
      assert.equal(result.mime, "image/jpeg");
      assert.equal(result.filename, "e05f6a09-128e-4bbc-89b8-d765d2439382.jpg");
      assert.equal(result.via, "goonbox");
      assert.equal(result.upgraded, true);
      assert.equal(calls.length, 1);
      assert.match(calls[0], /^https:\/\/goonbox\.cr\/api\/images\/sVTEOoJMAmT$/);
    },
  );
});

test("Ergebnis wird gecacht (kein zweiter API-Request)", async () => {
  let calls = 0;
  await withFetch(
    async () => {
      calls += 1;
      return jsonResponse(API_PAYLOAD);
    },
    async () => {
      const options = {
        url: THUMB,
        sourceUrl: "https://goonbox.cr/img/CacheTest1",
        pageUrl: "https://simpcity.cr/threads/1/",
        settings: settings(),
      };
      const first = await resolveBestImage(options);
      const second = await resolveBestImage(options);
      assert.equal(first.url, ORIGINAL);
      assert.equal(second.url, ORIGINAL);
      assert.equal(calls, 1);
    },
  );
});

test("API-Fehler -> Fallback auf das Thumbnail", async () => {
  await withFetch(
    async () => new Response("blocked", { status: 403, headers: { "content-type": "text/html" } }),
    async () => {
      const result = await resolveBestImage({
        url: THUMB,
        sourceUrl: "https://goonbox.cr/img/FailTest1",
        pageUrl: "https://simpcity.cr/threads/1/",
        settings: settings(),
      });
      assert.equal(result.url, THUMB);
      assert.equal(result.upgraded, false);
    },
  );
});

test("bestQuality=false und resolveSource=false fragen nichts ab", async () => {
  let calls = 0;
  await withFetch(
    async () => {
      calls += 1;
      return jsonResponse(API_PAYLOAD);
    },
    async () => {
      const off = await resolveBestImage({
        url: THUMB,
        sourceUrl: "https://goonbox.cr/img/OffTest1",
        settings: settings({ bestQuality: false }),
      });
      assert.equal(off.url, THUMB);
      const noSource = await resolveBestImage({
        url: THUMB,
        sourceUrl: "https://goonbox.cr/img/OffTest2",
        settings: settings({ resolveSource: false }),
      });
      assert.equal(noSource.url, THUMB);
      assert.equal(calls, 0);
    },
  );
});

test("ohne Quell-Link bleibt die URL unverändert", async () => {
  let calls = 0;
  await withFetch(
    async () => {
      calls += 1;
      return jsonResponse(API_PAYLOAD);
    },
    async () => {
      const result = await resolveBestImage({ url: THUMB, settings: settings() });
      assert.equal(result.url, THUMB);
      assert.equal(calls, 0);
    },
  );
});

test("direkter Bild-Link wird inklusive Maßen geprüft", async () => {
  await withFetch(
    async () => pngResponse(1600, 1200, 123456),
    async () => {
      const result = await resolveBestImage({
        url: THUMB,
        sourceUrl: "https://cdn.example.com/original.png",
        pageUrl: "https://simpcity.cr/threads/1/",
        settings: settings(),
      });
      assert.equal(result.url, "https://cdn.example.com/original.png");
      assert.equal(result.width, 1600);
      assert.equal(result.height, 1200);
      assert.equal(result.size, 123456);
      assert.equal(result.via, "link");
      assert.equal(result.upgraded, true);
    },
  );
});

test("fremde Artikel-Seite wird nicht ausgewertet (kein Logo-Download)", async () => {
  let calls = 0;
  await withFetch(
    async () => {
      calls += 1;
      return new Response('<meta property="og:image" content="/logo.jpg">', {
        status: 200,
        headers: { "content-type": "text/html" },
      });
    },
    async () => {
      const result = await resolveBestImage({
        url: THUMB,
        sourceUrl: "https://external.example/post/other.1/",
        pageUrl: "https://simpcity.cr/threads/current.2/",
        settings: settings(),
      });
      assert.equal(result.url, THUMB);
      assert.equal(result.upgraded, false);
      assert.equal(calls, 0);
    },
  );
});
