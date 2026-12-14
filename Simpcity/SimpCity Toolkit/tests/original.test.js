import test from "node:test";
import assert from "node:assert/strict";

import {
  goonboxImageCandidates,
  goonboxImageId,
  imageDimensionsFromBytes,
  isGoonboxImagePage,
  isImageUrl,
  isSafeRemoteUrl,
  parseGoonboxImage,
  unwrapRedirectUrl,
} from "../shared/original.js";

const ORIGINAL =
  "https://simp6.cuckcapital.cr/panda/e05f6a09-128e-4bbc-89b8-d765d2439382.jpg?s=sda1L0oWPe-zogI8k_EPGUDkwFiA9vwQ8joT0vHSbQg";

test("goonbox: Bild-ID, API-URLs, Album wird ignoriert", () => {
  assert.equal(goonboxImageId("https://goonbox.cr/img/sVTEOoJMAmT"), "sVTEOoJMAmT");
  assert.equal(goonboxImageId("https://goonbox.cr/img/sVTEOoJMAmT?x=1"), "sVTEOoJMAmT");
  assert.equal(goonboxImageId("https://goonbox.cr/a/YVuDPn"), "");
  assert.equal(goonboxImageId("https://example.com/img/abc"), "");
  assert.equal(isGoonboxImagePage("https://goonbox.cr/img/abc"), true);

  assert.deepEqual(goonboxImageCandidates("https://goonbox.cr/img/sVTEOoJMAmT"), [
    "https://goonbox.cr/api/images/sVTEOoJMAmT",
  ]);
  // Alte Links mit Slug: volle ID und ID vor dem Punkt.
  assert.deepEqual(goonboxImageCandidates("https://goonbox.cr/img/TvSaUIsQ.thGmYmw"), [
    "https://goonbox.cr/api/images/TvSaUIsQ.thGmYmw",
    "https://goonbox.cr/api/images/TvSaUIsQ",
  ]);
});

test("goonbox-API-Antwort liefert Original-URL, Maße und Größe", () => {
  const parsed = parseGoonboxImage({
    image: {
      original_url: ORIGINAL,
      original_filename: "e05f6a09-128e-4bbc-89b8-d765d2439382.jpg",
      width: 3840,
      height: 5120,
      size_bytes: 2457619,
      mime: "image/jpeg",
    },
  });
  assert.deepEqual(parsed, {
    url: ORIGINAL,
    width: 3840,
    height: 5120,
    size: 2457619,
    mime: "image/jpeg",
    filename: "e05f6a09-128e-4bbc-89b8-d765d2439382.jpg",
  });

  assert.equal(parseGoonboxImage({ image: { original_url: "http://127.0.0.1/x.jpg" } }), null);
  assert.equal(parseGoonboxImage({ image: { width: 10 } }), null);
  assert.equal(parseGoonboxImage(null), null);
});

test("SimpCity-Redirect dekodiert Base64 (URL-safe, ohne Padding)", () => {
  const encoded = Buffer.from("https://goonbox.cr/img/sVTEOoJMAmT")
    .toString("base64")
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");
  assert.equal(
    unwrapRedirectUrl(`https://simpcity.cr/redirect/?to=${encoded}`),
    "https://goonbox.cr/img/sVTEOoJMAmT",
  );
  assert.equal(unwrapRedirectUrl("https://simpcity.cr/threads/1/"), "https://simpcity.cr/threads/1/");
  assert.equal(unwrapRedirectUrl("javascript:alert(1)"), "");
});

test("SSRF-Schutz: nur öffentliche http(s)-Hosts", () => {
  assert.equal(isSafeRemoteUrl("https://simp6.cuckcapital.cr/a.jpg"), true);
  assert.equal(isSafeRemoteUrl("https://fc2.com/a.jpg"), true);
  assert.equal(isSafeRemoteUrl("http://localhost/a"), false);
  assert.equal(isSafeRemoteUrl("http://127.0.0.1/a"), false);
  assert.equal(isSafeRemoteUrl("http://192.168.1.2/a"), false);
  assert.equal(isSafeRemoteUrl("http://172.20.0.1/a"), false);
  assert.equal(isSafeRemoteUrl("http://[::1]/a"), false);
  assert.equal(isSafeRemoteUrl("http://169.254.169.254/latest"), false);
  assert.equal(isSafeRemoteUrl("file:///etc/passwd"), false);
  assert.equal(isSafeRemoteUrl("https://user:pass@example.com/a"), false);
});

test("Bild-URL-Erkennung inklusive ?format=", () => {
  assert.equal(isImageUrl("https://x/a.JPG?s=1"), true);
  assert.equal(isImageUrl("https://x/a?format=webp"), true);
  assert.equal(isImageUrl("https://x/a.mp4"), false);
  assert.equal(isImageUrl("https://goonbox.cr/img/abc"), false);
});

test("Bildmaße aus Kopfbytes: PNG, JPEG, GIF, WebP", () => {
  const png = new Uint8Array(24);
  png.set([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a], 0);
  const pngView = new DataView(png.buffer);
  pngView.setUint32(16, 1600);
  pngView.setUint32(20, 1200);
  assert.deepEqual(imageDimensionsFromBytes(png), { width: 1600, height: 1200 });

  const jpeg = new Uint8Array([
    0xff, 0xd8, 0xff, 0xc0, 0x00, 0x11, 0x08, 0x04, 0xb0, 0x06, 0x40, 0x03, 0x01, 0x22, 0x00, 0x02, 0x11, 0x01,
  ]);
  assert.deepEqual(imageDimensionsFromBytes(jpeg), { width: 1600, height: 1200 });

  const gif = new Uint8Array([0x47, 0x49, 0x46, 0x38, 0x39, 0x61, 0x40, 0x06, 0xb0, 0x04]);
  assert.deepEqual(imageDimensionsFromBytes(gif), { width: 1600, height: 1200 });

  const webp = new Uint8Array(30);
  webp.set([0x52, 0x49, 0x46, 0x46, 0x1a, 0x00, 0x00, 0x00, 0x57, 0x45, 0x42, 0x50], 0);
  webp.set([0x56, 0x50, 0x38, 0x58], 12);
  webp.set([0x0a, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x00, 0x3f, 0x06, 0x00, 0xaf, 0x04, 0x00], 16);
  assert.deepEqual(imageDimensionsFromBytes(webp), { width: 1600, height: 1200 });

  assert.equal(imageDimensionsFromBytes(new Uint8Array([1, 2, 3])), null);
  assert.equal(imageDimensionsFromBytes(new Uint8Array(24)), null);
});
