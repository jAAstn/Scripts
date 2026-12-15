import test from "node:test";
import assert from "node:assert/strict";

import {
  DEFAULT_SETTINGS,
  legacyPattern,
  normalizeSettings,
  settingsFromLegacyConfig,
} from "../shared/rules.js";

test("Legacy-Migration mappt Image-Tools-Config auf das neue Datenmodell", () => {
  const settings = settingsFromLegacyConfig({
    simpcity: {
      hover: true,
      download: true,
      width: 501,
      height: 999,
      minDownloadHeight: 1000,
      ignoreThumbnails: true,
    },
    instagram: {
      hover: false,
      download: false,
      width: 400,
      height: 800,
      minDownloadHeight: 1000,
      ignoreThumbnails: false,
    },
    bunkr: {
      hover: true,
      download: true,
      width: 400,
      height: 600,
      minDownloadHeight: 1000,
      ignoreThumbnails: true,
    },
    default: {
      hover: true,
      download: false,
      width: 400,
      height: 800,
      minDownloadHeight: 1000,
      ignoreThumbnails: true,
    },
  });

  assert.ok(settings);
  assert.equal(settings.version, 2);
  assert.equal(settings.sites.length, 4);

  const simpcity = settings.sites.find((site) => site.id === "simpcity");
  assert.equal(simpcity.pattern, "simpcity.cr");
  assert.equal(simpcity.minWidth, 501);
  assert.equal(simpcity.minHeight, 999);
  assert.equal(simpcity.minDownloadHeight, 1000);
  assert.equal(simpcity.ignoreThumbs, true);

  const instagram = settings.sites.find((site) => site.id === "legacy-instagram");
  assert.equal(instagram.pattern, "*instagram*");
  assert.equal(instagram.hover, false);
  assert.equal(instagram.download, false);
  assert.equal(instagram.minWidth, 400);
  assert.equal(instagram.ignoreThumbs, false);

  const bunkr = settings.sites.find((site) => site.id === "legacy-bunkr");
  assert.equal(bunkr.pattern, "*bunkr*");

  const fallback = settings.sites.find((site) => site.id === "default");
  assert.equal(fallback.download, false);
  assert.equal(fallback.minWidth, 400);
});

test("Legacy-Migration: nn-Mapping ergänzt die SimpCity-Ordnerregel", () => {
  const settings = settingsFromLegacyConfig({ nn: [".jpg", ".PNG", "kaputt"] });
  assert.ok(settings);
  const folder = settings.folders.find((rule) => rule.pattern === "simp6.cuckcapital.cr");
  assert.ok(folder);
  assert.equal(folder.byType, true);
  assert.equal(folder.typeMap[".jpg"], "nn");
  assert.equal(folder.typeMap[".png"], "nn");
  assert.equal(folder.typeMap.kaputt, undefined);

  assert.equal(settingsFromLegacyConfig(null), null);
  assert.equal(settingsFromLegacyConfig({ foo: "bar" }), null);
  assert.equal(settingsFromLegacyConfig([1, 2]), null);
});

test("Legacy-Muster: Host-Kürzel, Regex und URL bleiben kompatibel", () => {
  assert.equal(legacyPattern("simpcity"), "*simpcity*");
  assert.equal(legacyPattern("default"), "*");
  assert.equal(legacyPattern("regex:^https://x"), "regex:^https://x");
  assert.equal(legacyPattern("https://x/*"), "https://x/*");
  assert.equal(legacyPattern("example.com"), "example.com");
});

test("Export/Import-Roundtrip erhält das normalisierte Datenmodell", () => {
  const normalized = normalizeSettings(DEFAULT_SETTINGS);
  const imported = normalizeSettings(JSON.parse(JSON.stringify(normalized)));
  assert.deepEqual(imported, normalized);
});
