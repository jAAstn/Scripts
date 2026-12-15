import test from "node:test";
import assert from "node:assert/strict";

import { DEFAULT_SETTINGS } from "../shared/rules.js";

// Absichtlich KEIN chrome.storage.session: Der Seiten-Weg und die Benennung
// müssen auch dann funktionieren (nur ohne Neustart-Persistenz).

const localStore = { settings: structuredClone(DEFAULT_SETTINGS) };
const listeners = { filename: [], created: [] };
const sessionRules = [];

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
  },
  downloads: {
    onDeterminingFilename: { addListener: (fn) => listeners.filename.push(fn) },
    onCreated: { addListener: (fn) => listeners.created.push(fn) },
    onChanged: { addListener: () => {} },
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

test("Ohne storage.session läuft der Seiten-Weg samt Benennung weiter", async () => {
  const downloads = await import("../background/downloads.js?boot=no-session");
  const result = await downloads.handleDownload({ url: SIMP, pageUrl: PAGE }, { tab: { id: 1 } });

  assert.equal(result.ok, true);
  assert.equal(result.mode, "page");
  assert.equal(result.path, "SimpCity/Bilder/ecd562e0.jpg");

  for (const listener of listeners.created) {
    listener({ id: 5, url: SIMP, finalUrl: SIMP });
  }

  const suggestion = await new Promise((resolve) => {
    listeners.filename[0]({ url: SIMP, finalUrl: SIMP, filename: "Downloads/ecd562e0.jpg" }, resolve);
  });
  assert.equal(suggestion.filename, "SimpCity/Bilder/ecd562e0.jpg");
});
