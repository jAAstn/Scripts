import test from "node:test";
import assert from "node:assert/strict";

import {
  APPEND_ALLOWED_HEADERS,
  DEFAULT_SETTINGS,
  buildDynamicRules,
  buildFolderPath,
  buildSessionRule,
  chooseMode,
  domainsFromPattern,
  entryMatches,
  extensionOf,
  fileNameFromUrl,
  findFolderRule,
  findHeaderRule,
  findSiteRule,
  formatBytes,
  headersForApi,
  hostGlobToUrlRegex,
  isFileUrl,
  isForbiddenForApi,
  needsPageMode,
  normalizeSettings,
  parseHeaderLines,
  parseHostMarker,
  resolveConflictAction,
  resolveDownloadSource,
  resolveHeaderPlan,
  sanitizeFilename,
  sanitizeFolderPath,
  serializeHeaderLines,
  validateSettings,
} from "../shared/rules.js";

const B = String.fromCharCode(92); // Windows-Backslash ohne Heredoc-Verluste

test("globToRegex: Apex, Subdomain, Wildcard", () => {
  assert.equal(globToRegexMatch("simpcity.cr", "simpcity.cr"), true);
  assert.equal(globToRegexMatch("simpcity.cr", "www.simpcity.cr"), true);
  assert.equal(globToRegexMatch("simpcity.cr", "a.b.simpcity.cr"), false);
  assert.equal(globToRegexMatch("*.reddit.com", "old.reddit.com"), true);
  assert.equal(globToRegexMatch("*.reddit.com", "reddit.com"), false);
  assert.equal(globToRegexMatch("*", "anything.example"), true);
});

function globToRegexMatch(pattern, host) {
  return entryMatches({ pattern, match: "glob" }, { host, url: `https://${host}/` });
}

test("entryMatches: Regex, URL-Muster, Pfad", () => {
  assert.equal(entryMatches({ pattern: "regex:^https://simp6\\.", match: "regex" }, { url: "https://simp6.cuckcapital.cr/x.jpg" }), true);
  assert.equal(entryMatches({ pattern: "regex:kaputt[", match: "regex" }, { url: "https://x/" }), false);
  assert.equal(entryMatches({ pattern: "https://simpcity.cr/threads/*" }, { url: "https://simpcity.cr/threads/123/" }), true);
  assert.equal(entryMatches({ pattern: "https://simpcity.cr/threads/*" }, { url: "https://simpcity.cr/" }), false);
});

test("findSiteRule: spezifisch vor default", () => {
  const settings = normalizeSettings({
    sites: [
      { id: "default", pattern: "*" },
      { id: "s1", pattern: "simpcity.cr", hover: false },
      { id: "s2", pattern: "simpcity.cr/threads/*", download: false },
      { id: "s3", pattern: "other.cr" },
    ],
  });
  const thread = findSiteRule(settings.sites, { url: "https://simpcity.cr/threads/1/", host: "simpcity.cr" });
  assert.equal(thread.id, "s2");
  const home = findSiteRule(settings.sites, { url: "https://simpcity.cr/", host: "simpcity.cr" });
  assert.equal(home.id, "s1");
  const other = findSiteRule(settings.sites, { url: "https://x.cr/", host: "x.cr" });
  assert.equal(other.id, "default");
});

test("Ordnerpfad: byType, Windows-Sicherheit, Traversal", () => {
  assert.equal(
    buildFolderPath({ folder: "SimpCity/Bilder", byType: true, typeMap: { ".jpg": "Fotos" }, filename: "a.jpg" }),
    "SimpCity/Bilder/Fotos/a.jpg",
  );
  assert.equal(buildFolderPath({ folder: "SimpCity", filename: "a.jpg" }), "SimpCity/a.jpg");
  assert.equal(buildFolderPath({ folder: "../etc", filename: "a.jpg" }), "etc/a.jpg");
  assert.equal(buildFolderPath({ folder: "C:" + B + "temp", filename: "a.jpg" }), "C_/temp/a.jpg");
  assert.equal(buildFolderPath({ folder: "x", filename: "a<b>c.jpg" }), "x/a_b_c.jpg");
  assert.equal(buildFolderPath({ folder: "", filename: "" }), "");
  assert.equal(sanitizeFolderPath("a//b/../c/"), "a/b/c");
  assert.equal(sanitizeFilename("C:" + B + "x" + B + ".." + B + "evil.jpg"), "evil.jpg");
  assert.equal(sanitizeFilename("..."), "");
  assert.equal(sanitizeFilename("name. "), "name");
});

test("Endungen, Datei-URLs, Größen", () => {
  assert.equal(extensionOf("https://x/a.JPG?s=1"), ".jpg");
  assert.equal(extensionOf("a.tar.gz"), ".gz");
  assert.equal(extensionOf("noext"), "");
  assert.equal(isFileUrl("https://x/a.mp4?x=1", ["mp4"]), true);
  assert.equal(isFileUrl("https://x/a", ["mp4"]), false);
  assert.equal(fileNameFromUrl("https://x/y/Na%20me.jpg?s=1"), "Na me.jpg");
  assert.equal(formatBytes(436220), "426.0 KB");
  assert.equal(formatBytes(0), "");
});

test("Host-Marker und Blob-Quelle", () => {
  const marker = parseHostMarker("@@simp6.cuckcapital.cr@@3-blob.jpg");
  assert.deepEqual(marker, { host: "simp6.cuckcapital.cr", filename: "3-blob.jpg" });
  assert.equal(parseHostMarker("normal.jpg"), null);

  const blob = resolveDownloadSource({
    url: "blob:chrome-extension://abc/def",
    filename: "@@simp6.cuckcapital.cr@@3-blob.jpg",
    referrer: "https://simpcity.cr/",
  });
  assert.equal(blob.hostUrl, "https://simp6.cuckcapital.cr/");
  assert.equal(blob.filename, "3-blob.jpg");
  assert.equal(blob.fromMarker, true);

  const plain = resolveDownloadSource({ url: "https://x/a.jpg", filename: "a.jpg" });
  assert.equal(plain.fromMarker, false);
  assert.equal(plain.hostUrl, "https://x/a.jpg");

  assert.equal(resolveConflictAction(true), "overwrite");
  assert.equal(resolveConflictAction(false), "uniquify");
});

test("Header-Plan: off, page, fixed, none, manuell", () => {
  assert.deepEqual(resolveHeaderPlan({ referer: { mode: "off" }, set: [] }), { set: [], remove: [] });

  const page = resolveHeaderPlan(
    { referer: { mode: "page" }, set: [] },
    { pageUrl: "https://simpcity.cr/threads/1" },
  );
  assert.deepEqual(page.set, [{ name: "Referer", value: "https://simpcity.cr/threads/1", op: "set" }]);
  assert.equal(needsPageMode(page), true);

  const fixed = resolveHeaderPlan({ referer: { mode: "fixed", value: "https://simpcity.cr/" }, set: [] });
  assert.deepEqual(fixed.set, [{ name: "Referer", value: "https://simpcity.cr/", op: "set" }]);
  assert.equal(needsPageMode(fixed), true);

  const none = resolveHeaderPlan({ referer: { mode: "none" }, set: [] });
  assert.deepEqual(none.remove, ["referer"]);
  assert.equal(needsPageMode(none), true);

  const manual = resolveHeaderPlan({ referer: { mode: "off" }, set: [{ name: "Accept", value: "image/*", op: "set" }] });
  assert.deepEqual(manual.set, [{ name: "Accept", value: "image/*", op: "set" }]);
  assert.equal(needsPageMode(manual), false);
  assert.deepEqual(headersForApi(manual), [{ name: "Accept", value: "image/*" }]);

  // Doppelter Header: letzte Aktion gewinnt, remove hebt set auf.
  const dedupe = resolveHeaderPlan({
    referer: { mode: "fixed", value: "https://a/" },
    set: [
      { name: "Referer", value: "https://b/", op: "set" },
      { name: "Accept", value: "", op: "remove" },
    ],
  });
  assert.deepEqual(dedupe.set, [{ name: "Referer", value: "https://b/", op: "set" }]);
  assert.deepEqual(dedupe.remove, ["accept"]);
});

test("Verbotsliste und API-Header", () => {
  assert.equal(isForbiddenForApi("Referer"), true);
  assert.equal(isForbiddenForApi("user-agent"), true);
  assert.equal(isForbiddenForApi("Sec-Fetch-Site"), true);
  assert.equal(isForbiddenForApi("X-Custom"), false);
  assert.equal(APPEND_ALLOWED_HEADERS.includes("accept"), true);

  const plan = resolveHeaderPlan({
    referer: { mode: "fixed", value: "https://s/" },
    set: [
      { name: "Accept", value: "image/*", op: "set" },
      { name: "X-Test", value: "1", op: "set" },
    ],
  });
  assert.deepEqual(headersForApi(plan).map((h) => h.name), ["Accept", "X-Test"]);
});

test("chooseMode: auto/api/page/blob", () => {
  const pagePlan = resolveHeaderPlan({ referer: { mode: "page" }, set: [] }, { pageUrl: "https://s.cr/" });
  const fixedPlan = resolveHeaderPlan({ referer: { mode: "fixed", value: "https://fixed.cr/" }, set: [] });
  const apiPlan = resolveHeaderPlan({ referer: { mode: "off" }, set: [{ name: "Accept", value: "image/*" }] });

  assert.equal(chooseMode({ mode: "auto", plan: pagePlan }).mode, "page");
  assert.equal(chooseMode({ mode: "auto", plan: fixedPlan }).mode, "page");
  assert.notEqual(chooseMode({ mode: "auto", plan: pagePlan }).mode, "blob");
  assert.equal(chooseMode({ mode: "auto", plan: apiPlan }).mode, "api");
  assert.equal(chooseMode({ mode: "auto", plan: pagePlan, hasContentScript: false }).mode, "api");
  assert.equal(chooseMode({ mode: "api", plan: pagePlan }).mode, "api");
  assert.match(chooseMode({ mode: "api", plan: pagePlan }).reason, /Verbotsliste/);
  assert.equal(chooseMode({ mode: "page", plan: apiPlan }).mode, "page");
  assert.equal(chooseMode({ mode: "page", plan: apiPlan, hasContentScript: false }).mode, "api");
  assert.equal(chooseMode({ mode: "blob", plan: apiPlan }).mode, "blob");
});

test("DNR-Dauerregeln: Domains, Regex, page wird übersprungen", () => {
  assert.deepEqual(domainsFromPattern("simp6.cuckcapital.cr"), ["simp6.cuckcapital.cr"]);
  assert.deepEqual(domainsFromPattern("*.reddit.com"), ["reddit.com"]);
  assert.equal(domainsFromPattern("*"), null);
  assert.equal(domainsFromPattern("regex:^https://x"), null);
  assert.equal(hostGlobToUrlRegex("simp*.cr").startsWith("^https?://"), true);

  const rules = buildDynamicRules([
    { id: "a", enabled: true, pattern: "simp6.cuckcapital.cr", referer: { mode: "fixed", value: "https://simpcity.cr/" }, set: [{ name: "Accept", value: "image/*", op: "set" }], resourceTypes: ["image", "media"] },
    { id: "b", enabled: true, pattern: "other.cr", referer: { mode: "page", value: "" }, set: [] },
    { id: "c", enabled: false, pattern: "off.cr", referer: { mode: "fixed", value: "https://x/" }, set: [] },
  ], { baseId: 100000 });

  assert.equal(rules.length, 1);
  assert.equal(rules[0].id, 100000);
  assert.equal(rules[0].action.type, "modifyHeaders");
  assert.deepEqual(rules[0].condition.requestDomains, ["simp6.cuckcapital.cr"]);
  assert.deepEqual(rules[0].condition.resourceTypes, ["image", "media"]);
  assert.deepEqual(
    rules[0].action.requestHeaders.map((h) => `${h.header}:${h.operation}`),
    ["Referer:set", "Accept:set"],
  );
});

test("Session-Regel: exakte URL, Tab, Content-Disposition", () => {
  const plan = resolveHeaderPlan({ referer: { mode: "page" }, set: [] }, { pageUrl: "https://simpcity.cr/threads/1" });
  const rule = buildSessionRule({ id: 900001, url: "https://simp6.cuckcapital.cr/a.jpg?s=1", plan, filename: 'Bild "1".jpg', tabId: 42 });

  assert.equal(rule.id, 900001);
  assert.equal(rule.condition.regexFilter, "^https://simp6\\.cuckcapital\\.cr/a\\.jpg\\?s=1$");
  assert.deepEqual(rule.condition.resourceTypes, ["main_frame", "sub_frame"]);
  assert.deepEqual(rule.condition.tabIds, [42]);
  assert.equal(rule.action.requestHeaders[0].header, "Referer");
  assert.equal(rule.action.requestHeaders[0].value, "https://simpcity.cr/threads/1");
  const disposition = rule.action.responseHeaders[0].value;
  assert.match(disposition, /^attachment; filename="Bild _1_\.jpg"; filename\*=UTF-8''/);
});

test("Header-Zeilen parsen und serialisieren", () => {
  const parsed = parseHeaderLines("Accept: image/*\n-Referer\nX-Test: +=a, b\n# Kommentar\nkaputt");
  assert.deepEqual(parsed, [
    { name: "Accept", value: "image/*", op: "set" },
    { name: "Referer", value: "", op: "remove" },
    { name: "X-Test", value: "a, b", op: "append" },
  ]);
  const text = serializeHeaderLines(parsed);
  assert.match(text, /Accept: image\/\*/);
  assert.match(text, /-Referer/);
  assert.match(text, /X-Test: \+=a, b/);
});

test("normalizeSettings: Defaults, Klemmen, Fallback", () => {
  const settings = normalizeSettings({
    enabled: false,
    info: { maxWidth: 99999, maxHeight: 1, font: 100, opacity: 5 },
    download: { mode: "quatsch", conflict: "x", maxBlobMB: 1, fileExtensions: [".MP4", "jpg"] },
    sites: [],
    folders: [
      { id: "f1", pattern: "simp6.cuckcapital.cr", folder: "SimpCity", byType: true, typeMap: { jpg: "Fotos", ".mp4": "Videos" } },
      { id: "f2", pattern: "", folder: "x" },
      { id: "f3", pattern: "x.cr", folder: "" },
    ],
    headers: [{ pattern: "x.cr", referer: { mode: "page" }, set: [{ name: "Accept", value: "a" }] }, { pattern: "" }],
  });

  assert.equal(settings.enabled, false);
  assert.equal(settings.version, 2);
  assert.equal(settings.info.maxWidth, 2000);
  assert.equal(settings.info.maxHeight, 60);
  assert.equal(settings.info.font, 24);
  assert.equal(settings.info.opacity, 1);
  assert.equal(settings.download.mode, "auto");
  assert.equal(settings.download.conflict, "overwrite");
  assert.equal(settings.download.maxBlobMB, 4);
  assert.deepEqual(settings.download.fileExtensions, ["mp4", "jpg"]);
  assert.equal(settings.sites.length, 2);
  assert.equal(settings.sites.find((site) => site.id === "default").pattern, "*");
  assert.equal(settings.folders.length, 1);
  assert.deepEqual(Object.keys(settings.folders[0].typeMap).sort(), [".jpg", ".mp4"]);
  assert.equal(settings.headers.length, 1);
  assert.equal(settings.headers[0].referer.mode, "page");
});

test("normalizeSettings: Default-Referer ist 'off'", () => {
  const settings = normalizeSettings({ headers: [{ pattern: "x.cr", set: [{ name: "Accept", value: "a" }] }] });
  assert.equal(settings.headers[0].referer.mode, "off");
  const plan = resolveHeaderPlan(settings.headers[0]);
  assert.equal(needsPageMode(plan), false);
});

test("validateSettings: Fehler und Warnungen", () => {
  const result = validateSettings({
    sites: [{ id: "default", pattern: "regex:kaputt[" }],
    folders: [{ pattern: "x", folder: "" }],
    headers: [
      { pattern: "x", referer: { mode: "fixed", value: "" } },
      { pattern: "y", set: [{ name: "Host", value: "x" }, { name: "X-Test", value: "v", op: "append" }] },
    ],
  });
  assert.ok(result.errors.some((message) => /ungültiger Regex/.test(message)));
  assert.ok(result.errors.some((message) => /Zielordner fehlt/.test(message)));
  assert.ok(result.errors.some((message) => /fester Referer ohne Wert/.test(message)));
  assert.ok(result.warnings.some((message) => /Host/.test(message)));
  assert.ok(result.warnings.some((message) => /append/.test(message)));
});

test("findFolderRule/findHeaderRule: deaktivierte Regeln zählen nicht", () => {
  const folders = [
    { id: "1", pattern: "*.cuckcapital.cr", folder: "A", enabled: false },
    { id: "2", pattern: "simp6.cuckcapital.cr", folder: "B" },
  ];
  assert.equal(findFolderRule(folders, { host: "simp6.cuckcapital.cr" }).folder, "B");
  assert.equal(findFolderRule(folders, { host: "other.cr" }), null);

  const headers = [
    { id: "1", pattern: "simp6.cuckcapital.cr", enabled: true, referer: { mode: "fixed", value: "https://s/" } },
  ];
  assert.equal(findHeaderRule(headers, { host: "simp6.cuckcapital.cr" }).id, "1");
  assert.equal(findHeaderRule(headers, { host: "x.cr" }), null);
});

test("DEFAULT_SETTINGS bleibt konsistent", () => {
  const normalized = normalizeSettings(DEFAULT_SETTINGS);
  assert.equal(normalized.sites[0].id, "simpcity");
  assert.equal(normalized.sites.find((site) => site.id === "default").pattern, "*");
  assert.equal(normalized.download.mode, "auto");
  assert.deepEqual(validateSettings(normalized).errors, []);
});

test("Bestauflösung: standardmäßig an und abschaltbar", () => {
  assert.equal(DEFAULT_SETTINGS.download.bestQuality, true);
  assert.equal(DEFAULT_SETTINGS.download.resolveSource, true);
  assert.equal(normalizeSettings({}).download.bestQuality, true);

  const off = normalizeSettings({ download: { bestQuality: false, resolveSource: false } });
  assert.equal(off.download.bestQuality, false);
  assert.equal(off.download.resolveSource, false);
});

test("buildDynamicRules: URL-Muster bekommt kein zweites Schema", () => {
  const rules = buildDynamicRules([
    {
      id: "url",
      enabled: true,
      pattern: "https://cdn.example.com/path/*",
      referer: { mode: "none" },
      set: [],
      resourceTypes: ["image"],
    },
  ]);
  assert.equal(rules.length, 1);
  assert.equal(rules[0].condition.requestDomains, undefined);
  assert.ok(rules[0].condition.regexFilter.startsWith("^https:\\/\\/cdn\\.example\\.com\\/path\\/"));
  assert.equal(rules[0].condition.regexFilter.includes("https?://https"), false);
});

test("Header-Plan: append nur für Chromes Allowlist", () => {
  const plan = resolveHeaderPlan({
    referer: { mode: "off" },
    set: [
      { name: "Accept-Language", value: "de", op: "append" },
      { name: "X-Test", value: "1", op: "append" },
    ],
  });
  const byName = Object.fromEntries(plan.set.map((header) => [header.name, header.op]));
  assert.equal(byName["Accept-Language"], "append");
  assert.equal(byName["X-Test"], "set");

  const rules = buildDynamicRules([
    {
      id: "append",
      enabled: true,
      pattern: "example.com",
      referer: { mode: "off" },
      set: [{ name: "Accept-Language", value: "de", op: "append" }],
      resourceTypes: ["image"],
    },
  ]);
  assert.equal(rules[0].action.requestHeaders[0].operation, "append");
});

test("buildSessionRule: Fragment fällt aus dem Regex", () => {
  const plan = resolveHeaderPlan({ referer: { mode: "page" }, set: [] }, { pageUrl: "https://s/" });
  const rule = buildSessionRule({ id: 900000, url: "https://x/a.jpg#big", plan, filename: "a.jpg" });
  assert.equal(rule.condition.regexFilter.includes("#"), false);
  assert.ok(rule.condition.regexFilter.includes("a\\.jpg"));
});

test("normalizeSettings: CRLF in Header-Werten wird entschärft", () => {
  const normalized = normalizeSettings({
    ...DEFAULT_SETTINGS,
    headers: [
      {
        id: "h",
        pattern: "example.com",
        enabled: true,
        referer: { mode: "fixed", value: "https://a/\r\nX: 1" },
        set: [],
      },
    ],
  });
  assert.equal(normalized.headers[0].referer.value.includes("\n"), false);
  assert.equal(normalized.headers[0].referer.value, "https://a/ X: 1");
});
