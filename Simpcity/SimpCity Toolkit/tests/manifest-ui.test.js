import test from "node:test";
import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");
const exists = (path) => access(new URL(`../${path}`, import.meta.url));

const manifest = JSON.parse(await read("manifest.json"));

test("Manifest verdrahtet Service Worker, Content-Script, Options und Popup", async () => {
  assert.equal(manifest.manifest_version, 3);
  assert.equal(manifest.background.service_worker, "background/service-worker.js");
  assert.equal(manifest.background.type, "module");
  assert.equal(manifest.options_page, "options/options.html");
  assert.equal(manifest.action.default_popup, "popup/popup.html");
  assert.equal(manifest.content_scripts[0].js[0], "content/content.js");
  assert.equal(manifest.content_scripts[0].css[0], "content/content.css");
  assert.deepEqual(manifest.host_permissions, ["<all_urls>"]);
  for (const permission of ["downloads", "storage", "declarativeNetRequest", "activeTab"]) {
    assert.ok(manifest.permissions.includes(permission), `Permission ${permission} fehlt`);
  }
  assert.equal(manifest.permissions.includes("offscreen"), false, "offscreen darf nicht permanent aktiv sein");
  assert.ok(manifest.optional_permissions.includes("offscreen"));

  for (const file of [
    "background/service-worker.js",
    "content/content.js",
    "content/content.css",
    "options/options.html",
    "options/options.js",
    "options/options.css",
    "popup/popup.html",
    "popup/popup.js",
    "popup/popup.css",
    "offscreen/offscreen.html",
    "offscreen/offscreen.js",
  ]) {
    await exists(file);
  }
});

test("Options-UI enthält alle Regler des Datenmodells", async () => {
  const html = await read("options/options.html");
  for (const id of [
    "enabled",
    "mode",
    "bestQuality",
    "resolveSource",
    "conflict",
    "skipExisting",
    "fileExtensions",
    "maxBlobMB",
    "maxWidth",
    "maxHeight",
    "font",
    "opacity",
    "anchor",
    "showSize",
    "showType",
    "site-rows",
    "folder-rows",
    "header-rows",
    "export",
    "import",
    "preset",
    "reset",
  ]) {
    assert.match(html, new RegExp(`id="${id}"`), `Options-Feld ${id} fehlt`);
  }

  const js = await read("options/options.js");
  assert.match(js, /settingsFromLegacyConfig/, "Legacy-Migration ist nicht angebunden");
  assert.match(js, /save-settings/, "Options speichert nicht über den Service Worker");
  assert.match(js, /get-settings/, "Options lädt die Einstellungen nicht");
  assert.match(js, /collectSites/, "Website-Regler werden nicht eingesammelt");
  assert.match(js, /collectFolders/, "Ordner-Regler werden nicht eingesammelt");
  assert.match(js, /collectHeaders/, "Header-Regler werden nicht eingesammelt");
  assert.match(js, /if \(next\.download\.mode === "blob"\)/, "offscreen darf nur für Blob angefragt werden");
  assert.match(js, /chrome\.permissions\.request/, "Blob-Permission wird nicht angefragt");
});

test("Popup-UI bietet Master-Schalter und Website-Flags", async () => {
  const html = await read("popup/popup.html");
  const js = await read("popup/popup.js");
  for (const id of ["enabled", "host", "hover", "download", "note", "options"]) {
    assert.match(html, new RegExp(`id="${id}"`), `Popup-Feld ${id} fehlt`);
  }
  assert.match(js, /set-enabled/);
  assert.match(js, /set-site-flag/);
  assert.match(js, /findSiteRule/);
  assert.match(js, /openOptionsPage/);
});
