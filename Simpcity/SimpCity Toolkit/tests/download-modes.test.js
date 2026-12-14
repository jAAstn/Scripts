import test from "node:test";
import assert from "node:assert/strict";

import { DEFAULT_SETTINGS, normalizeSettings } from "../shared/rules.js";

// --- Chrome-Mock -------------------------------------------------------------

const localStore = {};
const sessionStore = {};
const listeners = { filename: [], created: [], changed: [] };
const sessionRules = [];
const downloadCalls = [];
let offscreenCalls = 0;
let existingItems = [];

const clone = (value) => structuredClone(value);

globalThis.chrome = {
  storage: {
    local: {
      async get(key) {
        if (typeof key === "string") return key in localStore ? { [key]: clone(localStore[key]) } : {};
        if (Array.isArray(key)) {
          const out = {};
          for (const item of key) if (item in localStore) out[item] = clone(localStore[item]);
          return out;
        }
        return clone(localStore);
      },
      async set(values) {
        Object.assign(localStore, clone(values));
      },
    },
    session: {
      async get(key) {
        if (typeof key === "string") return key in sessionStore ? { [key]: clone(sessionStore[key]) } : {};
        if (Array.isArray(key)) {
          const out = {};
          for (const item of key) if (item in sessionStore) out[item] = clone(sessionStore[item]);
          return out;
        }
        return clone(sessionStore);
      },
      async set(values) {
        Object.assign(sessionStore, clone(values));
      },
    },
  },
  downloads: {
    onDeterminingFilename: { addListener: (fn) => listeners.filename.push(fn) },
    onCreated: { addListener: (fn) => listeners.created.push(fn) },
    onChanged: { addListener: (fn) => listeners.changed.push(fn) },
    async download(options) {
      downloadCalls.push(options);
      return downloadCalls.length + 100;
    },
    async search(query) {
      if (query && Array.isArray(query.query)) return existingItems.slice();
      return [];
    },
  },
  declarativeNetRequest: {
    async getSessionRules() {
      return clone(sessionRules);
    },
    async updateSessionRules({ addRules = [], removeRuleIds = [] } = {}) {
      for (const id of removeRuleIds) {
        const index = sessionRules.findIndex((rule) => rule.id === id);
        if (index >= 0) sessionRules.splice(index, 1);
      }
      sessionRules.push(...clone(addRules));
    },
    async getDynamicRules() {
      return [];
    },
    async updateDynamicRules() {},
  },
  offscreen: {
    async getContexts() {
      return [];
    },
    async createDocument() {
      offscreenCalls += 1;
    },
    async closeDocument() {},
  },
  runtime: {
    id: "test-extension",
    async sendMessage(message) {
      if (message?.type === "make-blob") {
        return { ok: true, blobUrl: "blob:chrome-extension://test/blob", bytes: 600 };
      }
      return { ok: true };
    },
  },
};

const { saveSettings } = await import("../background/settings.js");
const { handleDownload, planTarget } = await import("../background/downloads.js?modes=1");
const { probeSize } = await import("../background/media.js?probe=1");

const PAGE = "https://simpcity.cr/threads/test.123/";
const SIMP = "https://simp6.cuckcapital.cr/panda/a.jpg";

async function configure(overrides = {}) {
  const settings = normalizeSettings({
    ...clone(DEFAULT_SETTINGS),
    ...overrides,
  });
  await saveSettings(settings);
  return settings;
}

function lastNaming() {
  return listeners.filename.at(-1);
}

async function nameItem(url) {
  const suggestion = await new Promise((resolve) => {
    lastNaming()({ url, finalUrl: url, filename: "Downloads/a.jpg" }, resolve);
  });
  return suggestion;
}

test("API-Weg: echte URL, keine DNR-Regel, erlaubte Header", async () => {
  await configure({
    download: { ...DEFAULT_SETTINGS.download, mode: "api" },
    headers: [
      {
        ...DEFAULT_SETTINGS.headers[0],
        referer: { mode: "page", value: "" },
        set: [{ name: "Accept", value: "image/*", op: "set" }],
      },
    ],
  });

  const before = downloadCalls.length;
  const result = await handleDownload({ url: SIMP, pageUrl: PAGE }, { tab: { id: 11 } });

  assert.equal(result.ok, true);
  assert.equal(result.mode, "api");
  assert.equal(result.path, "SimpCity/Bilder/a.jpg");
  assert.equal(sessionRules.length, 0, "API-Weg darf keine Session-Regel anlegen");
  assert.equal(downloadCalls.length, before + 1);
  const options = downloadCalls.at(-1);
  assert.equal(options.url, SIMP);
  assert.equal(options.conflictAction, "overwrite");
  assert.deepEqual(options.headers, [{ name: "Accept", value: "image/*" }]);

  const suggestion = await nameItem(SIMP);
  assert.equal(suggestion.filename, "SimpCity/Bilder/a.jpg");
});

test("auto wählt bei Referer-Regel den Seiten-Weg; ohne Regel den API-Weg", async () => {
  offscreenCalls = 0;
  for (const refererMode of ["page", "fixed"]) {
    await configure({
      download: { ...DEFAULT_SETTINGS.download, mode: "auto" },
      headers: [
        {
          ...DEFAULT_SETTINGS.headers[0],
          referer: { mode: refererMode, value: "https://simpcity.cr/" },
        },
      ],
    });
    const before = downloadCalls.length;
    const result = await handleDownload({ url: SIMP, pageUrl: PAGE }, { tab: { id: 21 } });

    assert.equal(result.ok, true);
    assert.equal(result.mode, "page", `auto + ${refererMode}-Referer muss Seite wählen`);
    assert.equal(downloadCalls.length, before, "Seiten-Weg darf die API nicht zusätzlich starten");
    const rule = sessionRules.find((entry) => entry.id === result.ruleId);
    assert.ok(rule, "Seiten-Weg muss eine Session-Regel installieren");
    assert.equal(rule.action.requestHeaders[0].header, "Referer");
    assert.equal(
      rule.action.requestHeaders[0].value,
      refererMode === "page" ? PAGE : "https://simpcity.cr/",
    );
    assert.match(rule.action.responseHeaders[0].value, /^attachment;/);
    await chrome.declarativeNetRequest.updateSessionRules({ removeRuleIds: [result.ruleId] });
  }

  await configure({ download: { ...DEFAULT_SETTINGS.download, mode: "auto" }, headers: [] });
  const before = downloadCalls.length;
  const api = await handleDownload({ url: SIMP, pageUrl: PAGE }, { tab: { id: 22 } });
  assert.equal(api.ok, true);
  assert.equal(api.mode, "api");
  assert.equal(api.mode === "blob", false, "auto darf nie in den Blob-Weg fallen");
  assert.equal(sessionRules.length, 0, "API-Weg ohne Header darf keine Session-Regel anlegen");
  assert.equal(downloadCalls.length, before + 1);
  assert.equal(downloadCalls.at(-1).url, SIMP);
  assert.equal(offscreenCalls, 0, "auto ohne Blob-Config darf Offscreen nicht anfassen");
});

test("Blob-Weg: SW-fetch mit Referer-Regel, Blob-URL, Naming", async () => {
  await configure({
    download: { ...DEFAULT_SETTINGS.download, mode: "blob", maxBlobMB: 4 },
  });

  const originalFetch = globalThis.fetch;
  globalThis.fetch = async () =>
    new Response(new Uint8Array(600), {
      status: 200,
      headers: { "content-type": "image/jpeg" },
    });
  try {
    const before = downloadCalls.length;
    const result = await handleDownload({ url: SIMP, pageUrl: PAGE }, { tab: { id: 12 } });

    assert.equal(result.ok, true);
    assert.equal(result.mode, "blob");
    assert.equal(result.path, "SimpCity/Bilder/a.jpg");
    assert.equal(downloadCalls.length, before + 1);
    const options = downloadCalls.at(-1);
    assert.match(options.url, /^blob:chrome-extension:\/\/test\/blob$/);
    assert.equal(sessionRules.length, 0, "Session-Regel muss nach dem Blob-Fetch weg sein");
    assert.ok(offscreenCalls > 0, "Blob-Weg muss das Offscreen-Dokument verwenden");

    const suggestion = await nameItem(options.url);
    assert.equal(suggestion.filename, "SimpCity/Bilder/a.jpg");
    assert.equal(suggestion.conflictAction, "overwrite");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("Ordner-Zuordnung: CDN vor Seiten-Fallback, deaktivierte Regel zählt nicht", () => {
  const settings = normalizeSettings({
    ...clone(DEFAULT_SETTINGS),
    folders: [
      {
        id: "page",
        enabled: true,
        pattern: "simpcity.cr",
        folder: "SimpCity",
        byType: true,
        typeMap: { ".jpg": "Bilder" },
        conflict: "uniquify",
        skipIfExists: true,
      },
      {
        id: "cdn",
        enabled: false,
        pattern: "simp6.cuckcapital.cr",
        folder: "CDN",
        byType: false,
        typeMap: {},
        conflict: "overwrite",
        skipIfExists: false,
      },
    ],
  });

  const viaPage = planTarget(settings, {
    url: "https://goonbox.cr/img/x.jpg",
    pageUrl: PAGE,
  });
  assert.equal(viaPage.folderRule.id, "page");
  assert.equal(viaPage.path, "SimpCity/Bilder/x.jpg");
  assert.equal(viaPage.conflict, "uniquify");
  assert.equal(viaPage.skipExisting, true);

  const direct = planTarget(settings, { url: SIMP, pageUrl: PAGE });
  assert.equal(direct.folderRule.id, "page", "deaktivierte CDN-Regel darf nicht greifen");
});

test("Größen-Probe: HEAD, Range-Fallback, Cache und Referer-Regel", async () => {
  await configure({ headers: [] });

  const originalFetch = globalThis.fetch;
  let calls = [];
  try {
    globalThis.fetch = async (url, options = {}) => {
      calls.push({ url: String(url), method: options.method || "GET" });
      if (options.method === "HEAD") {
        return new Response(null, { status: 200, headers: { "content-length": "12345" } });
      }
      return new Response(new Uint8Array(2), {
        status: 206,
        headers: { "content-range": "bytes 0-1/98765" },
      });
    };

    const first = await probeSize("https://example.com/size-a.jpg");
    const second = await probeSize("https://example.com/size-a.jpg");
    assert.equal(first, 12345);
    assert.equal(second, 12345);
    assert.equal(calls.length, 1, "zweite Probe muss aus dem Cache kommen");
    assert.equal(calls[0].method, "HEAD");

    // HEAD ohne Content-Length → Range-Fallback.
    globalThis.fetch = async (url, options = {}) => {
      calls.push({ url: String(url), method: options.method || "GET" });
      if (options.method === "HEAD") return new Response(null, { status: 200 });
      return new Response(new Uint8Array(2), {
        status: 206,
        headers: { "content-range": "bytes 0-1/98765" },
      });
    };
    calls = [];
    const ranged = await probeSize("https://example.com/size-b.jpg");
    assert.equal(ranged, 98765);
    assert.deepEqual(calls.map((call) => call.method), ["HEAD", "GET"]);
  } finally {
    globalThis.fetch = originalFetch;
  }

  // Header-Regel: Die Session-Regel muss nur für den Probe-Request leben.
  await configure({
    headers: [
      {
        id: "probe-referer",
        enabled: true,
        pattern: "example.com",
        referer: { mode: "fixed", value: "https://page.example/" },
        set: [],
        resourceTypes: ["xmlhttprequest", "other"],
      },
    ],
  });
  let sawRule = false;
  try {
    globalThis.fetch = async () => {
      sawRule = sessionRules.length > 0;
      return new Response(null, { status: 200, headers: { "content-length": "555" } });
    };
    const size = await probeSize("https://example.com/size-rule.jpg");
    assert.equal(size, 555);
    assert.equal(sawRule, true, "Größen-Probe muss die Referer-Session-Regel sehen");
    assert.equal(sessionRules.length, 0, "Session-Regel nach der Probe aufräumen");
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("skipExisting verhindert den Download vor dem Start", async () => {
  await configure({
    download: { ...DEFAULT_SETTINGS.download, mode: "api" },
    folders: [
      {
        id: "cdn",
        enabled: true,
        pattern: "simp6.cuckcapital.cr",
        folder: "SimpCity",
        byType: true,
        typeMap: { ".jpg": "Bilder" },
        conflict: "overwrite",
        skipIfExists: true,
      },
    ],
  });
  existingItems = [
    { exists: true, filename: "C:\\Downloads\\SimpCity\\Bilder\\a.jpg", state: "complete" },
  ];
  const before = downloadCalls.length;
  try {
    const result = await handleDownload({ url: SIMP, pageUrl: PAGE }, { tab: { id: 13 } });
    assert.equal(result.ok, false);
    assert.match(result.error, /übersprungen/);
    assert.equal(downloadCalls.length, before, "übersprungener Download darf nicht starten");
  } finally {
    existingItems = [];
  }
});
