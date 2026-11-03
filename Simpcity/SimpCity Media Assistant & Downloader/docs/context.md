# Reverse-engineering context

This file records what was established about the shipped script, how, and what
remains unknown. It is the reference for future changes: every claim below came
from the artifact or from execution, not from assumptions about SimpCity.

## Target

| Field | Value |
| ----- | ----- |
| Artifact | `SimpCity Media Assistant & Downloader.js` (now `legacy/SimpCity Media Assistant & Downloader.v19.2.66.js`) |
| Version | 19.2.66 |
| Author / licence | John Smittyy / MIT |
| Size | 403 463 bytes, 7 561 lines |
| Distribution | Greasy Fork script 564652 (`greasyfork.org/en/scripts/564652-simpcity-media-assistant`) |
| Run at | `document-start` |
| Matches | `simpcity.cr`, `turbo.cr`, `*.turbo.cr`, `turbo.co`, `*.turbo.co` |
| Grants | `GM_setValue`, `GM_getValue`, `GM_addValueChangeListener`, `GM_registerMenuCommand`, `GM_listValues`, `GM_deleteValue`, `GM_xmlhttpRequest`, `GM_openInTab`, `GM_download` |
| Cross-origin grants | 42 `@connect` entries (SimpCity CDN shards `simpN.cuckcapital.cr`, `goonbox.cr`, `redgifs.com`/`api.redgifs.com`, `turbo.cr`/`turbo.co`/`cdn.turbo.cr`, `bunkr.*` aliases, `cyberdrop.cr`, `pixhost.*`, `imgbox`, `giphy`, plus a terminal `@connect *`) |

## Structure observed in the original

- One arrow-function IIFE with `'use strict'`, containing a single `boot()`
  declaration. `boot()` body: ~7 035 lines, executed once per page.
- 68 bindings at IIFE level (constants, preferences, caches, menu command) and
  397 declarations directly inside `boot()` — all closure-scoped.
- No classes, no `import`/`require`, no build step, no `async` module loader.
  Asynchrony is promise-based (`GM_xmlhttpRequest` wrappers, `fetch`-free).
- DOM is created imperatively: ~120 `document.createElement` calls, then
  `appendChild` into `document.documentElement`.
- All user preferences go through `GM_*` storage with a `localStorage` mirror
  for panel geometry only.
- The script embeds its own changelog *and* a gzip-compressed snapshot of its own
  source (`DecompressionStream`) for the "Script Code" page.

## Behaviour inventory (verified by reading and by execution)

1. **Media discovery.** `collectGalleryItems()` classifies page nodes into
   `image`, `video` and `redgifs` items using `img.bbImage`, provider iframes,
   attachment links and direct-file anchors. It is the single source of truth for
   both Gallery View and the Download Menu.
2. **Image preloading.** After the panel renders, `preloadImages()` waits up to
   12 s for thread media, resolves each image's original URL (Goonbox API →
   Goonbox landing page → Pixhost mapping → legacy `.<ext>` renaming) and rewrites
   `img.src` with 12 concurrent workers. Progress is shown in the panel.
3. **Gallery.** A full-screen overlay reusing the page's own media nodes, with
   filters, slideshow, zoom/pan, file strip, information panel, and "open
   original"/"go to post"/"download" actions. Gallery activation notifies Turbo
   frames via `postMessage({source:'SimpCityMediaAssistant'})`.
4. **Download manager.** A library (fullscreen or attached to the panel) with
   type filter, search, selection, bulk download with 500 ms pacing, and a
   tab-scoped failure list with retry.
5. **Downloads.** `GM_xmlhttpRequest` fetches a blob (provider-specific headers
   and Referer), then `GM_download` saves it, falling back to an anchor click.
   Turbo signed URLs are re-signed once on failure; Goonbox retries with
   alternative referers and the landing page; Pixhost re-resolves the page.
6. **Navigation helpers.** Next/previous page, sort by reaction/date, "Most
   Recent Post" (sorts, jumps to the last page, scrolls to the bottom, resuming
   across the reload it triggers).
7. **Shared video behaviour.** Volume/mute is synchronised across every native
   video and propagated to Turbo frames through Tampermonkey value listeners.
   Thread videos are started muted and paused on first `playing`.
8. **Mobile mode.** An 86 px icon panel with abbreviated labels and a hide/show
   button, plus a compact Refresh Images counter.
9. **Turbo frames.** On `turbo.cr`/`turbo.co` the script does nothing except keep
   its own player muted and pause it after it starts buffering; Gallery View can
   ask it to keep playing.

## Method used for the split

1. **Static mapping.** The file was parsed with `acorn`; the IIFE body and the
   `boot()` body were treated as two top-level scopes. Each statement was mapped
   to a target module, and every identifier was resolved through a hand-built
   scope chain so that only true cross-module references were rewritten.
2. **Categorisation.** Cross-module `let` bindings became properties of
   `core/state.js`; other cross-module bindings became ES exports. Statements
   whose declarations are needed by other modules but that construct DOM were
   moved behind `init*()` functions.
3. **Behavioural equivalence.** The legacy file and the bundle were loaded into
   identical jsdom pages with stubbed `GM_*` helpers, and the resulting DOM was
   diffed. Then the same scripted interaction sequence was replayed in Chromium
   against a local harness page (`tools/harness.html`) for both builds.

## Evidence

| Check | Result |
| ----- | ------ |
| `tools/equivalence-check.mjs` (jsdom, 14 steps) | element tree, ids, panel labels and overlay text identical after every step; injected CSS identical (42 532 chars); reset menu command registered once in both |
| Chromium harness, 12-step sequence | snapshot hashes identical for both builds at every step: boot, More Controls, expand images, gallery open (`1 / 7`), next, next, file select, filters, close, download menu (`7 Media`), attach to panel, back to controls |
| `tools/smoke-test.mjs` | panel mounted on thread pages, 8 expected controls present, five overlays created, one per-post Gallery View button, panel hidden on non-thread pages, SimpCity UI absent inside a Turbo frame |
| ESLint (`no-undef`, `no-unused-vars`, …) | no errors across `src/` and `tools/` |
| Build | 55 inputs, 410.6 KiB unminified bundle (legacy: 403.5 KiB) |

The bundle is slightly larger than the legacy file because ES module bindings
survive as `var` plus accessor wrappers after esbuild's IIFE conversion; no
behaviour depends on that difference.

## Open questions / not verified

- **No live SimpCity session was used.** Thread markup in the harness is a
  reduced XenForo sample; markup variations on the live site are unverified.
- **Provider network paths were not executed.** `GM_xmlhttpRequest` was stubbed, so
  the Turbo `/api/sign` flow, Cyberdrop auth, RedGifs token exchange, Pixhost page
  scraping and Goonbox retry ladder are covered only by reading the code.
- **Saving a download was not exercised.** `GM_download` and the anchor fallback
  need a real userscript manager.
- **Touch gestures** (pinch zoom, touch pan) and **mobile layout** were not driven
  in a device environment.
- **Settings migration** from v19.2.42 (failure-list key) and the
  `panelFontScale` → `scriptInfoFontScale` fallback were not replayed with real
  legacy storage values.
- `GM_registerMenuCommand` returns a handle in some managers; the script ignores
  it, so unregistering is not possible (unchanged behaviour).

## Notable findings while splitting

- `downloadOneImage()` and `currentMediaDetails()` are dead in the original: they
  are declared but never called. They are kept (exported) so the refactor does not
  silently drop code; removing them is listed in `docs/roadmap.md`.
- `setAllImagesExpanded(state => …)` shadows the outer `state`-like flag name in
  the original; the parameter is now `next` to avoid colliding with
  `core/state.js`.
- The panel persists geometry to both GM storage and `localStorage` and prefers
  the newer `savedAt`, so a back/forward-cache restore keeps the latest size.
- Several selectors are longer than 2 048 characters (all thread media in one
  query). Browsers accept them; jsdom's selector engine does not, which is why the
  browser harness exists.
- Failure persistence is keyed by a per-tab id from `sessionStorage`, deliberately
  so two SimpCity tabs on different threads never mix failure lists.
