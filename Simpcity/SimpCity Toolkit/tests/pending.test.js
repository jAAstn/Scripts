import test from "node:test";
import assert from "node:assert/strict";

import {
  MAX_PENDING_PER_URL,
  pageFailureHint,
  pruneDownloadRules,
  restoreDownloadRules,
  restorePendingState,
  serializeDownloadRules,
  serializePending,
  withPageHint,
} from "../background/pending.js";

const URL_A = "https://simp6.cuckcapital.cr/panda/ecd562e0.jpg";
const PAGE = "https://simpcity.cr/threads/test.123/";

test("Pending-State: Roundtrip erhält Pfad, Seite, Download- und Regel-ID", () => {
  const state = new Map([
    [
      URL_A,
      [
        {
          url: URL_A,
          path: "SimpCity/Bilder/ecd562e0.jpg",
          folder: "SimpCity",
          pageUrl: PAGE,
          mode: "page",
          conflict: "overwrite",
          downloadId: 42,
          ruleId: 900000,
          blobUrl: "",
          expires: 2_000,
        },
      ],
    ],
  ]);

  const stored = serializePending(state);
  const restored = restorePendingState(stored, 1_000);
  const [entry] = restored.get(URL_A);

  assert.equal(entry.url, URL_A);
  assert.equal(entry.path, "SimpCity/Bilder/ecd562e0.jpg");
  assert.equal(entry.folder, "SimpCity");
  assert.equal(entry.pageUrl, PAGE);
  assert.equal(entry.mode, "page");
  assert.equal(entry.downloadId, 42);
  assert.equal(entry.ruleId, 900000);
  assert.equal(entry.expires, 2_000);
});

test("Pending-State: abgelaufene, kaputte und überzählige Einträge fallen weg", () => {
  const list = [
    { path: "", expires: 9_999 },
    { path: "A/alt.jpg", expires: 1 },
    ...Array.from({ length: 6 }, (_, index) => ({
      path: `A/${index}.jpg`,
      expires: 5_000,
      mode: "page",
      downloadId: index === 5 ? "keine-zahl" : null,
      ruleId: index === 5 ? 7 : null,
    })),
  ];
  const restored = restorePendingState({ [URL_A]: list, kaputt: "nein", "": [] }, 1_000);
  const entries = restored.get(URL_A);

  assert.deepEqual([...restored.keys()], [URL_A]);
  assert.equal(entries.length, MAX_PENDING_PER_URL);
  assert.equal(entries.some((entry) => entry.path === "A/alt.jpg"), false);
  assert.equal(entries.some((entry) => entry.path === ""), false);
  assert.equal(entries.at(-1).path, "A/5.jpg");
  assert.equal(entries.at(-1).downloadId, null);
  assert.equal(entries.at(-1).ruleId, 7);
});

test("Pending-State: unbekannte Speicherform wird toleriert", () => {
  assert.equal(restorePendingState(null).size, 0);
  assert.equal(restorePendingState("kaputt").size, 0);
  assert.deepEqual(serializePending(null), {});
});

test("pageFailureHint nennt Blob zuerst und warnt vor API bei Referer-Schutz", () => {
  const hint = pageFailureHint("timeout");
  assert.match(hint, /API/);
  assert.match(hint, /Blob/);
  assert.match(hint, /Zeitüberschreitung/);
  assert.match(hint, /Referer-Schutz/);
  assert.ok(hint.indexOf("Blob") < hint.indexOf("Nur API"));
  assert.match(pageFailureHint("rule"), /DNR-Regel abgelehnt/);
});

test("withPageHint ergänzt Timeout/Unknown um API und Blob", () => {
  const timeout = withPageHint({ ok: false, reason: "timeout" });
  assert.match(timeout.hint, /API/);
  assert.match(timeout.hint, /Blob/);
  assert.match(timeout.hint, /Zeitüberschreitung/);

  const unknown = withPageHint({ ok: false, reason: "unknown" });
  assert.match(unknown.hint, /kein Download erkannt/);

  const ok = withPageHint({ ok: true, id: 7 });
  assert.equal(ok.hint, undefined);
});

test("pruneDownloadRules entfernt nur Zuordnungen gelöschter Regeln", () => {
  assert.deepEqual(pruneDownloadRules([900001], { 42: 900000, 43: 900001 }), { 42: 900000 });
  assert.deepEqual(pruneDownloadRules([], { 42: 900000 }), { 42: 900000 });
  assert.deepEqual(pruneDownloadRules([1], null), {});
});

test("Download-Regel-Zuordnung: Roundtrip und Müll", () => {
  const stored = serializeDownloadRules(
    new Map([
      [42, 900000],
      [43, 900001],
      [44, "x"],
    ]),
  );
  assert.deepEqual(stored, { 42: 900000, 43: 900001 });

  const restored = restoreDownloadRules({ 42: 900000, 43: "x", kaputt: 1 });
  assert.equal(restored.get(42), 900000);
  assert.equal(restored.has(43), false);
  assert.equal(restoreDownloadRules(null).size, 0);
});
