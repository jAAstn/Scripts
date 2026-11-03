# Roadmap

Ordered by value, not by effort. Nothing here is started; the current tree is a
behaviour-preserving restructuring of v19.2.66.

## 1. Close the verification gaps

- **Record real page fixtures.** Capture anonymised XenForo thread markup
  (attachments, Goonbox links, provider embeds, spoiler-hidden images) and use it
  in `tools/harness.html` so the equivalence check covers real-world shapes.
- **Cover provider network paths** with recorded responses (Turbo `/api/sign`,
  Cyberdrop API, RedGifs token, Pixhost image page, Goonbox API/landing page) and
  replay them through a stubbed `GM_xmlhttpRequest`. Today those flows are only
  reviewed, not exercised.
- **Exercise the download save path** in a real userscript manager (both
  `GM_download` and the anchor fallback) and the touch gestures on a device.

## 2. Tests with real assertions

The split makes unit-testable functions reachable for the first time:
`filenameFromUrl`, `extensionFromMime`, `getYouTubeVideoId`, `decodeThreadRedirect`,
`normalizeGoonboxDownloadUrl`, `normalizePixhostOriginalUrl`,
`normalizeExistingPreviewUrl`, `pageNumberFromElement`, `getLastThreadPage`
(against fixture markup), `downloadItemType`/`downloadItemCategory`.

Add Vitest with a `jsdom` environment, keep `tools/smoke-test.mjs` and
`tools/equivalence-check.mjs` as integration guards, and wire everything into a CI
workflow (`node tools/build.mjs && eslint && vitest`).

## 3. Reduce remaining large modules

| Module | Lines | Candidate split |
| ------ | ----- | --------------- |
| `gallery/dom.js` | 515 | element builders vs. file-strip logic |
| `downloads/engine.js` | 455 | blob transport vs. per-provider strategies |
| `gallery/transforms.js` | 407 | media parking/restore vs. item display |
| `script-info/*` | 545 | keep, but move the embedded payload out of the JS into a build-time asset |

## 4. Performance work (see `docs/performance-audit.md`)

- Cache `collectGalleryItems()` per DOM generation.
- Debounce `savePanel()` instead of writing on every resize tick.
- Split the multi-kilobyte `MEDIA_SEL` into smaller queries.
- Batch failure-list rendering and stop double-updating it per render.
- Add provider failure backoff before retrying a blocked host per image.

Measure before and after with the harness plus a real thread; do not adopt any of
these on the strength of the code reading alone.

## 5. Code quality

- Remove the two dead functions kept for fidelity (`downloadOneImage`,
  `currentMediaDetails`).
- Turn the 48 remaining `no-useless-escape` warnings into a deliberate cleanup
  pass over the URL/regex helpers (they are verbatim from the original and need
  per-pattern review, not a bulk rewrite).
- Enable `prefer-const`, `eqeqeq`, `no-var` once the generated `export let`-style
  declarations are converted back to `const` where the module owns the value.
- Consider JSDoc typedefs for `item` (`{kind, el, id, _rgMeta, _generatedVideo, …}`)
  — that shape is currently implicit across three features.

## 6. Known deviations from the legacy build

- On `turbo.cr`/`turbo.co` frames the module graph still evaluates import-time
  code before the Turbo guard runs, so the shared video volume sync and the reset
  menu command are active there. No SimpCity UI is created. This is a consequence
  of static ES imports; it is benign but should be stated in the README.
- The repository root no longer contains the installable script; use
  `dist/SimpCity Media Assistant & Downloader.user.js`. The pre-split build lives in
  `legacy/` for comparison.

## 7. Ideas not scheduled

- Minified build variant for slow devices (`--minify`).
- Userscript-manager portability check (Violentmonkey `GM.*` promise API).
- Optional "quiet mode" that skips original-image rewriting for metered
  connections.
- Generate the Script Info changelog from `CHANGELOG.md` at build time instead of
  maintaining two lists.
