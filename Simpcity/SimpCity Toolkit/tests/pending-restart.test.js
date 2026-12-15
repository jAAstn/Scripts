import test, { mock } from "node:test";
import assert from "node:assert/strict";

import { DEFAULT_SETTINGS } from "../shared/rules.js";

// --- Chrome-Mock -------------------------------------------------------------

const localStore = { settings: structuredClone(DEFAULT_SETTINGS) };
const sessionStore = {};
const listeners = { filename: [], created: [], changed: [] };
const sessionRules = [];
let failRuleInstall = false;
let sessionGetDelay = 0;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

globalThis.chrome = {
  storage: {
    local: {
      async get(key) {
        if (typeof key === "string") return key in localStore ? { [key]: structuredClone(localStore[key]) } : {};
        return structuredClone(localStore);
      },
      async set(values) {
        Object.assign(localStore, structuredClone(values));
      },
    },
    session: {
      async get(keys) {
        if (sessionGetDelay) {
          const delay = sessionGetDelay;
          sessionGetDelay = 0;
          await sleep(delay);
        }
        const list = Array.isArray(keys) ? keys : typeof keys === "string" ? [keys] : Object.keys(sessionStore);
        const out = {};
        for (const key of list) {
          if (key in sessionStore) out[key] = structuredClone(sessionStore[key]);
        }
        return out;
      },
      async set(values) {
        Object.assign(sessionStore, structuredClone(values));
      },
    },
  },
  downloads: {
    onDeterminingFilename: { addListener: (fn) => listeners.filename.push(fn) },
    onCreated: { addListener: (fn) => listeners.created.push(fn) },
    onChanged: { addListener: (fn) => listeners.changed.push(fn) },
    async download() {
      return 1;
    },
    async search() {
      return [];
    },
  },
  declarativeNetRequest: {
    async getSessionRules() {
      return structuredClone(sessionRules);
    },
    async updateSessionRules({ addRules = [], removeRuleIds = [] } = {}) {
      if (failRuleInstall) {
        failRuleInstall = false;
        throw new Error("blocked by policy");
      }
      for (const id of removeRuleIds) {
        const index = sessionRules.findIndex((rule) => rule.id === id);
        if (index >= 0) sessionRules.splice(index, 1);
      }
      sessionRules.push(...structuredClone(addRules));
    },
    async getDynamicRules() {
      return [];
    },
    async updateDynamicRules() {},
  },
};

const SIMP = "https://simp6.cuckcapital.cr/panda/ecd562e0.jpg";
const PAGE = "https://simpcity.cr/threads/test.123/";

test("Pending-State überlebt einen SW-Neustart und benennt weiter", async () => {
  const first = await import("../background/downloads.js?boot=first");
  const result = await first.handleDownload({ url: SIMP, pageUrl: PAGE }, { tab: { id: 3 } });

  assert.equal(result.ok, true);
  assert.equal(result.mode, "page");
  assert.equal(result.path, "SimpCity/Bilder/ecd562e0.jpg");

  // Chrome legt den Download an -> downloadId + Regel-ID müssen persistiert werden.
  for (const listener of listeners.created) {
    listener({ id: 42, url: SIMP, finalUrl: SIMP });
  }
  await sleep(20);
  const stored = sessionStore.pendingDownloads;
  assert.ok(stored?.[SIMP]?.length, "Pending-Eintrag fehlt in storage.session");
  const entry = stored[SIMP][0];
  assert.equal(entry.url, SIMP);
  assert.equal(entry.pageUrl, PAGE);
  assert.equal(entry.path, "SimpCity/Bilder/ecd562e0.jpg");
  assert.equal(entry.folder, "SimpCity");
  assert.equal(entry.downloadId, 42);
  assert.equal(entry.ruleId, result.ruleId);
  assert.equal(sessionStore.pendingRules?.["42"], result.ruleId);

  // "Neustart": frisches Modul, nur chrome.storage.session bleibt erhalten.
  const before = listeners.filename.length;
  await import("../background/downloads.js?boot=second");
  const freshListener = listeners.filename[before];
  assert.equal(typeof freshListener, "function", "Neustart-Modul hat keinen Namensgeber registriert");

  const suggestion = await new Promise((resolve) => {
    freshListener({ url: SIMP, finalUrl: SIMP, filename: "Downloads/ecd562e0.jpg" }, resolve);
  });
  assert.equal(suggestion.filename, "SimpCity/Bilder/ecd562e0.jpg");
  assert.equal(suggestion.conflictAction, "overwrite");

  // Die Regel-ID überlebt auch das Naming: ein weiterer Neustart räumt die
  // Session-Regel beim Abschluss noch auf.
  const changedBefore = listeners.changed.length;
  await import("../background/downloads.js?boot=rules");
  // Das neue Modul registriert Abschluss- und Aufräum-Listener; beide müssen
  // den Endzustand sehen.
  for (const listener of listeners.changed.slice(changedBefore)) {
    listener({ id: 42, state: { current: "complete" } });
  }
  await sleep(40);
  assert.equal(sessionRules.some((rule) => rule.id === result.ruleId), false);
});

test("Seiten-Fehler liefert die Handlungsanweisung (API oder Blob)", async () => {
  const third = await import("../background/downloads.js?boot=third");
  failRuleInstall = true;

  const result = await third.handleDownload(
    { url: "https://simp6.cuckcapital.cr/panda/zweite.jpg", pageUrl: PAGE },
    { tab: { id: 4 } },
  );

  assert.equal(result.ok, false);
  assert.equal(result.mode, "page");
  assert.match(result.error, /DNR-Regel abgelehnt/);
  assert.match(result.hint, /API/);
  assert.match(result.hint, /Blob/);
});

test("Langsamer Restore überschreibt keinen alten Pending-Eintrag", async () => {
  const url = "https://simp6.cuckcapital.cr/panda/alt.jpg";
  const old = Array.from({ length: 4 }, (_, index) => ({
    url,
    path: `SimpCity/Bilder/alt-${index}.jpg`,
    folder: "SimpCity",
    pageUrl: PAGE,
    mode: "page",
    conflict: "overwrite",
    downloadId: 100 + index,
    ruleId: 900000 + index,
    expires: Date.now() + 60_000,
  }));
  sessionStore.pendingDownloads = { [url]: old };
  sessionGetDelay = 80;

  const before = listeners.filename.length;
  const race = await import("../background/downloads.js?boot=race");
  const planned = await race.handleDownload({ url, pageUrl: PAGE }, { tab: { id: 9 } });
  assert.equal(planned.mode, "page");
  await sleep(20);

  const stored = sessionStore.pendingDownloads[url];
  // Bei einem Schreiben vor dem Restore würde der neue Eintrag vom Cap
  // weggeschnitten; nach dem Merge bleibt er und der älteste fällt weg.
  assert.ok(
    stored.some((entry) => entry.path === "SimpCity/Bilder/alt.jpg" && entry.downloadId === null),
    "neuer Eintrag wurde weggeschnitten",
  );
  assert.equal(stored.length, 4);
  assert.equal(stored.some((entry) => entry.path === "SimpCity/Bilder/alt-0.jpg"), false);

  const raceListener = listeners.filename[before];
  const suggestion = await new Promise((resolve) => {
    raceListener({ url, finalUrl: url, filename: "alt.jpg" }, resolve);
  });
  assert.equal(suggestion.filename, "SimpCity/Bilder/alt-1.jpg");
});

test("Naming bindet die Regel auch ohne onCreated an die Item-ID", async () => {
  const url = "https://simp6.cuckcapital.cr/panda/naming.jpg";
  sessionStore.pendingDownloads = {
    [url]: [
      {
        url,
        path: "SimpCity/Bilder/naming.jpg",
        folder: "SimpCity",
        pageUrl: PAGE,
        mode: "page",
        conflict: "overwrite",
        downloadId: null,
        ruleId: 900060,
        expires: Date.now() + 60_000,
      },
    ],
  };

  const before = listeners.filename.length;
  await import("../background/downloads.js?boot=naming");
  const naming = listeners.filename[before];
  const suggestion = await new Promise((resolve) => {
    naming({ id: 88, url, finalUrl: url, filename: "naming.jpg" }, resolve);
  });
  await sleep(20);

  assert.equal(suggestion.filename, "SimpCity/Bilder/naming.jpg");
  assert.equal(sessionStore.pendingRules["88"], 900060);
});

test("Seiten-Download: erst complete ist Erfolg, interrupted ist ein Fehler", async () => {
  const url = "https://simp6.cuckcapital.cr/panda/seitenstatus.jpg";
  const beforeCreated = listeners.created.length;
  const beforeChanged = listeners.changed.length;
  const terminal = await import(`../background/downloads.js?boot=terminal-${Date.now()}`);

  const result = await terminal.handleDownload({ url, pageUrl: PAGE }, { tab: { id: 11 } });
  assert.equal(result.ok, true);
  assert.equal(result.mode, "page");

  const wait = terminal.awaitPageDownload(result.token);
  let resolved = false;
  wait.then(() => {
    resolved = true;
  });

  const created = listeners.created[beforeCreated];
  const changed = listeners.changed[beforeChanged];
  assert.equal(typeof created, "function");
  assert.equal(typeof changed, "function");

  created({ id: 501, url, finalUrl: url, state: "in_progress" });
  await sleep(20);
  assert.equal(resolved, false, "onCreated darf noch keinen Erfolg melden");

  changed({ id: 501, state: { current: "interrupted" }, error: { current: "FILE_FAILED" } });
  const interrupted = await wait;
  assert.equal(interrupted.ok, false);
  assert.equal(interrupted.reason, "interrupted");
  assert.match(interrupted.error, /FILE_FAILED/);
  assert.equal(interrupted.completed, undefined);
  await sleep(20);
  assert.equal(
    sessionRules.some((rule) => rule.id === result.ruleId),
    true,
    "Session-Regel muss für den Anchor-Fallback erhalten bleiben",
  );
});

test("Seiten-Download: complete liefert den bestätigten Erfolg", async () => {
  const url = "https://simp6.cuckcapital.cr/panda/seitenstatus-ok.jpg";
  const beforeCreated = listeners.created.length;
  const beforeChanged = listeners.changed.length;
  const terminal = await import(`../background/downloads.js?boot=terminal-ok-${Date.now()}`);

  const result = await terminal.handleDownload({ url, pageUrl: PAGE }, { tab: { id: 12 } });
  assert.equal(result.ok, true);
  assert.equal(result.mode, "page");

  const wait = terminal.awaitPageDownload(result.token);
  const created = listeners.created[beforeCreated];
  const changed = listeners.changed[beforeChanged];
  created({ id: 502, url, finalUrl: url, state: "in_progress" });
  await sleep(20);
  changed({ id: 502, state: { current: "complete" } });

  const completed = await wait;
  assert.equal(completed.ok, true);
  assert.equal(completed.completed, true);
  assert.equal(completed.id, 502);
});

test("onCreated nach dem Aufwachen bindet Regel trotz spätem Restore", async () => {
  const url = "https://simp6.cuckcapital.cr/panda/spaet.jpg";
  sessionStore.pendingDownloads = {
    [url]: [
      {
        url,
        path: "SimpCity/Bilder/spaet.jpg",
        folder: "SimpCity",
        pageUrl: PAGE,
        mode: "page",
        conflict: "overwrite",
        downloadId: null,
        ruleId: 900050,
        expires: Date.now() + 60_000,
      },
    ],
  };
  sessionStore.pendingRules = {};
  sessionGetDelay = 80;

  const before = listeners.created.length;
  await import("../background/downloads.js?boot=created");
  const created = listeners.created[before];
  created({ id: 77, url, finalUrl: url });
  await sleep(160);

  const entry = sessionStore.pendingDownloads[url].find(
    (candidate) => candidate.path === "SimpCity/Bilder/spaet.jpg",
  );
  assert.equal(entry.downloadId, 77);
  assert.equal(sessionStore.pendingRules["77"], 900050);
});

test("Seiten-Download: nach 15 s läuft er noch -> started, kein zweiter Klick", async () => {
  mock.timers.enable({ apis: ["setTimeout"] });
  try {
    const url = "https://simp6.cuckcapital.cr/panda/seitenstatus-langsam.jpg";
    const beforeCreated = listeners.created.length;
    const terminal = await import(`../background/downloads.js?boot=terminal-started-${Date.now()}`);

    const result = await terminal.handleDownload({ url, pageUrl: PAGE }, { tab: { id: 13 } });
    assert.equal(result.ok, true);
    assert.equal(result.mode, "page");

    const wait = terminal.awaitPageDownload(result.token);
    const created = listeners.created[beforeCreated];
    created({ id: 503, url, finalUrl: url, state: "in_progress" });

    mock.timers.tick(15_000);
    const started = await wait;
    assert.equal(started.ok, true);
    assert.equal(started.started, true);
    assert.equal(started.state, "in_progress");
    assert.equal(started.completed, undefined);
  } finally {
    mock.timers.reset();
  }
});
