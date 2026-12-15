import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

import { findSiteRule, normalizeSettings } from "../shared/rules.js";

const preset = JSON.parse(
  await readFile(new URL("../image-tools-domains.json", import.meta.url), "utf8"),
);

test("Preset importiert ohne Fehler und behält alle 17 Regeln", () => {
  const settings = normalizeSettings(preset);
  assert.equal(settings.sites.length, 17);
  assert.equal(settings.download.bestQuality, true);
  assert.equal(settings.download.resolveSource, true);
  assert.equal(settings.folders.length, 2);
  assert.equal(settings.headers.length, 1);
  assert.equal(settings.sites.find((site) => site.id === "default").pattern, "*");
});

test("Preset: SimpCity mit Screenshot-Maßen und Klick-Download", () => {
  const settings = normalizeSettings(preset);
  const site = findSiteRule(settings.sites, { url: "https://simpcity.cr/threads/test.123/" });
  assert.equal(site.id, "simpcity");
  assert.equal(site.hover, true);
  assert.equal(site.download, true);
  assert.equal(site.ignoreThumbs, true);
  assert.equal(site.minWidth, 501);
  assert.equal(site.minHeight, 999);
  assert.equal(site.minDownloadHeight, 1000);
});

test("Preset: URL-Regeln gewinnen gegen Host-Globs", () => {
  const settings = normalizeSettings(preset);
  assert.equal(
    findSiteRule(settings.sites, { url: "https://bunkr.cz/a/YVuDPn" }).id,
    "bunkr-cz-album",
  );
  assert.equal(
    findSiteRule(settings.sites, { url: "https://pbs.twimg.com/media/abc.jpg" }).id,
    "pbs-twimg",
  );
  assert.equal(
    findSiteRule(settings.sites, { url: "https://thirstythics.cc/p/123" }).id,
    "thirstythics",
  );
  assert.equal(
    findSiteRule(settings.sites, { url: "https://www.instagram.com/p/abc/" }).id,
    "instagram-regex",
  );
  assert.equal(
    findSiteRule(settings.sites, { url: "file:///C:/Users/x/RedditExplorer%20Selber.html?x=1" }).id,
    "reddit-explorer",
  );
});

test("Preset: unbekannte Seite fällt auf default zurück", () => {
  const settings = normalizeSettings(preset);
  const site = findSiteRule(settings.sites, { url: "https://example.org/thread/1" });
  assert.equal(site.id, "default");
  assert.equal(site.hover, true);
  assert.equal(site.download, false);
});
