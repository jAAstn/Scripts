# Performance audit

Scope: cost of the userscript itself — parse/inject cost, work done at boot, and
background request/CPU behaviour while browsing a thread. **No runtime
measurement on the live site was performed**; numbers below are either measured
locally (marked *measured*) or derived from the code path (marked *derived*).
Recommendations are not implemented, and no speed-up is claimed for any of them.

## Measured

| Metric | Value |
| ------ | ----- |
| Bundle size (unminified) | 410.6 KiB / 420 504 bytes |
| Legacy single file | 403 463 bytes |
| Module count | 55 (`src/**/*.js`) |
| Injected stylesheet | 42 532 characters, byte-identical to legacy *measured* |
| DOM nodes created at boot | 366 elements in the harness page (legacy and modular identical) *measured* |
| Gallery open (7 media items) | 419 elements, 7 file cards *measured* |
| Download library with 7 items | 475 elements, 7 cards *measured* |

Parsing 410 KiB of userscript is a one-off cost per page load. The bundle is
deliberately unminified; `node tools/build.mjs --minify` is a one-flag change if
startup becomes measurable on low-end devices.

## Work performed at boot

1. **Stylesheet injection** — one `<style>` with ~42 KB of CSS. Style
   recalculation is paid by the browser once; the rules are scoped by `.sc-*` ids
   and classes, so no selector invalidates the site's own styling broadly.
2. **Panel construction** — ~120 `createElement` calls plus listeners. Cheap.
3. **Three document-wide `MutationObserver`s**
   - shared video sync (all videos, `childList` + `subtree`)
   - thread body observer (`childList`, `subtree`, `attributes` on `src`/`data-src`)
   - RedGIFs placeholder observation (per placeholder `IntersectionObserver`)
   Each callback filters before doing work, and `features/post-gallery.js` debounces
   rescans by 220 ms, so a thread that inserts hundreds of images does not trigger
   hundreds of full scans.
4. **Preload pass** — `waitForThreadImages()` polls every 100 ms for up to 12 s
   (`TW`) until thread media exists, then resolves images with 12 concurrent
   workers (`PRELOAD_WORKERS`). Per image it may perform:
   - up to 2 Goonbox API requests (loop `i < 2`, 400 ms apart),
   - or 1 Goonbox landing-page request,
   - or 1 Pixhost page request,
   - and it rewrites `img.src` (removing `srcset`, `sizes`, `data-src`), which
     forces a fresh network fetch for every image.
   This is the dominant network cost of the script and is intentional (it is how
   thumbnails are replaced by originals), but it also means a thread with 200
   images can produce ~200 requests plus provider lookups.
5. **Gallery/download collection** — `collectGalleryItems()` runs one very large
   selector (`MEDIA_SEL`, several KB of text) over the whole document on every
   gallery open and download-library refresh. Selector text length also makes
   the call expensive to compile compared with small scoped queries.

## Hot paths worth attention

| Path | Cost | Notes |
| ---- | ---- | ----- |
| `collectGalleryItems()` | full-document query, per gallery/library open | result is not cached between opens; the body observer already knows when media changed, so a generation counter would make caching safe |
| `preloadImages()` | 1–2 provider requests + image re-fetch per image, 12 concurrent | bounded by `PRELOAD_WORKERS`; no backoff on failure, a failing provider is retried for every image |
| `updateDownloadFailureDisplay()` | rebuilds the whole failure list and iterates every card | called from `recordDownloadFailure()` and again at the end of `renderDownloadItems()` (twice per render) |
| `renderDownloadItems()` | clears the grid and recreates every card | clears selection; on a 300-item thread this is 300 card builds plus preview resolution |
| `savePanel()` | GM write + `localStorage` write | invoked from the `ResizeObserver` on every observed size change, i.e. continuously while the user drags the resize corner |
| `goonboxOriginalUrlCache` | object keyed by image id, trimmed to 1500 entries, write debounced 1 s | trimming rebuilds the key list on each save |
| Bulk download | fixed 500 ms delay between items | serial by design to avoid hammering hosts |
| Gallery media reuse | keeps opened players mounted for the gallery's lifetime | deliberate (revisiting an item reuses its player) but memory grows with distinct videos opened |
| Script Code page | gzip payload decompression + full text render | only on demand |

## Recommendations (ordered by expected value, none implemented)

1. **Cache media collection per DOM generation.** Keep `collectGalleryItems()`
   results until the thread observer reports a relevant insertion.
2. **Debounce panel geometry writes.** Save at most every ~250 ms while resizing
   and on `pointerup`/`pagehide`, instead of on every `ResizeObserver` tick.
3. **Split the giant media selector.** `MEDIA_SEL` is several KB; issuing 4–5
   smaller queries (images, videos, provider iframes, attachment links) is cheaper
   to compile and easier to read, and avoids browser-specific selector limits.
   (jsdom rejects selectors over 2 048 characters, which is how this was noticed.)
4. **Batch failure-list updates** with `requestAnimationFrame`, and stop calling
   the display update twice at the end of a render.
5. **Reuse download cards** on refresh instead of `innerHTML=''` + rebuild, or at
   least keep the selection when the item set is unchanged.
6. **Add a failure backoff** for provider resolution so a blocked host is not
   retried once per image in a 200-image thread.
7. **Consider `loading="lazy"` / `content-visibility` for download cards** far
   outside the viewport (the library is a long grid).
8. **Offer a minified build** if startup cost on low-end mobile becomes an issue;
   `minify: true` plus `legalComments: 'none'` is a single build option.
9. **Drop the duplicate Goonbox attempt** (`i < 2` in `requestGoonboxOriginal`)
   once the API's failure modes are understood — it doubles requests on failure.

## Things that are already fine

- Preload concurrency is capped and cancellation is handled by a run id, so a
  manual refresh cannot corrupt counters.
- Failure persistence is capped at 250 records.
- Bulk downloads are paced and cancellable.
- Gallery transforms are batched into one `requestAnimationFrame`.
- Provider resolutions are memoised (promise caches, so concurrent callers share a
  request), and failed resolutions are evicted instead of being cached forever.
- The two most expensive observers filter added nodes against an allow-list of
  selectors before scheduling a rescan.
