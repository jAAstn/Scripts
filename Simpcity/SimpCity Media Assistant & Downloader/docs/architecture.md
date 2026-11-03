# Architecture

## What the artifact is

SimpCity Media Assistant & Downloader is a Tampermonkey userscript that runs on
`simpcity.cr` (and inside `turbo.cr` / `turbo.co` provider frames). It has no
build-time framework: the shipped artifact is one classic `<script>`-style file
that the userscript manager injects at `document-start`.

The source is now 55 ES modules under `src/`, bundled by esbuild into that single
file. The userscript header (`// ==UserScript== … // ==/UserScript==`) is not
part of any module body; `tools/build.mjs` prepends it from `src/meta.js`, so
`@version` can never drift from `SCRIPT_VERSION` in `src/core/constants.js`.

```
src/main.js  ──► src/meta.js ──► // ==UserScript== header (build banner)
     │
     ├─► src/turbo-frame.js            (claims turbo.cr / turbo.co frames, then stops)
     └─► src/boot.js                   (mounts the SimpCity UI)
```

## Runtime lifecycle

There are exactly three execution phases, and the module graph is arranged so
that each phase stays recognisable.

1. **Import time (document-start, before `<html>` may exist).**
   Only modules with no DOM dependency run top-level code here: constants,
   utilities, preference reading (`core/prefs.js`), the shared `state` object, the
   media caches, the download failure store, the reset menu command, and the
   shared video volume listeners.
   `src/main.js` imports these for their side effects *before* importing `boot`.

2. **Turbo guard.** `runTurboFrameController()` returns `true` when the current
   host is a Turbo provider frame. In that case nothing else happens: that frame
   only synchronises its own `<video>` elements and answers `postMessage`
   requests from Gallery View.

3. **`boot()` (SimpCity only).** `src/boot.js` waits for `document.documentElement`,
   bails out if a panel already exists, and then calls one `init*()` function per
   DOM-owning module in the original construction order:

   ```
   injectStyles → initPanelShell → initAutoScroll → initImageControls
   → initPanelControls → initScriptInfoFont → initPanelFooter → initDownloadView
   → initDownloadMenu → initPanelButtons → initScriptInfo → initChangelog
   → initScriptViewer → initGalleryDom → initGalleryInfo → initGallerySlideshow
   → initMediaActions → initGalleryMediaButtons → initGalleryActions
   → initGalleryZoom → initMobile → initWindowObserver
   ```

   The order matters: panels append children that other inits created earlier, so
   it mirrors the statement order of the original single closure. After the inits,
   `boot()` runs the existing thread-page initialisation (observers, preload,
   geometry restore, resumed "Most Recent Post" action).

## Why modules look the way they do

The original build was one 7 561-line IIFE in which every function and DOM node
was a closure variable of `boot()`. Splitting that naively is not possible: a
closure allows *cross-assignment* of `let` bindings, while ES modules only allow
the declaring module to assign. The split therefore uses three mechanisms:

| Mechanism | Used for | Example |
| --------- | -------- | ------- |
| Named exports/imports | functions and constants | `collectGalleryItems`, `fitDesktopPanel` |
| `core/state.js` (`state.*`) | mutable values written from more than one module | `state.galleryIndex`, `state.downloadItems` |
| `init*()` functions | DOM construction and event wiring | `initGalleryDom`, `initDownloadMenu` |

`state` is a single mutable object, not a store with subscribers. The script is
already event-driven through real DOM events, so no reactive layer is needed.

DOM nodes are exported as **live `let` bindings** (`export let panel`), assigned
inside the module's `init*()`. Importers read them at runtime only, which is
guaranteed because everything that touches the panel runs after `boot()`.

### Module cycles

Several modules import each other directly (`gallery/dom ⇄ gallery/transforms`,
`media/preview ⇄ media/turbo`, `downloads/failures ⇄ downloads/engine`). These
cycles are harmless because no module reads an imported binding at import time —
every cross-module read happens inside a function or an `init*()`. If a future
change needs a value at import time, move it into `core/state.js` instead of
deepening a cycle.

## Module map

### Core

| Module | Responsibility |
| ------ | -------------- |
| `core/constants.js` | script name, `SCRIPT_VERSION`, geometry/timing constants, preload worker count |
| `core/util.js` | `$`, `$$`, `clamp`, `num`, thread-page detection, viewport helpers |
| `core/state.js` | every cross-module mutable value plus its persisted defaults |
| `core/prefs.js` | panel geometry persistence (GM storage + `localStorage` mirror, newest wins) and panel default presets |
| `core/reset.js` | "Reset SimpCity Media Assistant" menu command: clears script-owned keys from GM, `localStorage` and `sessionStorage`, then reloads |
| `core/video-sync.js` | shared volume/mute state for all native videos, cross-frame sync via `GM_addValueChangeListener` |
| `meta.js` | userscript header lines (build-time banner) |

### Shell (`ui/`)

| Module | Responsibility |
| ------ | -------------- |
| `ui/styles.js` | the whole stylesheet as one injected `<style>` |
| `ui/panel.js` | panel element, header buttons, geometry restore/save, drag, resize fitting |
| `ui/buttons.js` | `makeButton` factory plus the desktop/mobile label swap |
| `ui/panel-controls.js` | "More Controls" container: page navigation, sorting, scroll buttons |
| `ui/panel-buttons.js` | Refresh Images control (+ mobile counter), panel footer |
| `ui/script-info-font.js` | font-size cycling shared by every Script Info page |
| `ui/mobile.js` | compact 86 px panel mode and hide/show plumbing |
| `ui/window.js` | `ResizeObserver` + `resize`/`pagehide`/`pageshow`/`popstate` handling for panel geometry |

### Features (`features/`)

| Module | Responsibility |
| ------ | -------------- |
| `autoscroll.js` | auto-scroll timer, speed/direction controls, label |
| `navigation.js` | robust lookup of Next/Previous page and sort controls in XenForo markup |
| `most-recent-post.js` | two-stage (sort → last page → scroll) action that survives the page navigation it triggers |
| `image-controls.js` | "Expanded All Images" / "Hide All Images" |
| `preload.js` | background original-image resolution with 12 workers, progress model, manual refresh |
| `image-urls.js` | `goonbox.cr` API + landing-page resolution, redirect decoding, persisted original-URL cache |
| `media-actions.js` | "Open Original Media" and the open-original request flow |
| `thread-videos.js` | muted start-then-pause for thread videos (autoplay-safe previews) |
| `post-actions.js` | gallery button wiring for arrows, slideshow, download, goto-post, file view |
| `post-gallery.js` | attaches one "Gallery View" entry point per forum post; batches document scans |

### Media layer (`media/`)

| Module | Responsibility |
| ------ | -------------- |
| `selectors.js` | `IMG_SEL`, `VIDEO_SEL`, `MEDIA_SEL`, RedGIFs URL pattern |
| `cache.js` | original-URL cache and the two API promise caches shared by resolvers |
| `sources.js` | `getMediaSource`, Bunkr/Bunkr-alias detection |
| `items.js` | `collectGalleryItems` — the single source of truth for "what is media on this page" |
| `gif-loaders.js` | expands SimpCity GIF/RedGIFs placeholders (`loadMedia`), viewport-driven loading |
| `pixhost.js` | Pixhost thumbnail → original mapping, image-page scraping |
| `cyberdrop.js` | Cyberdrop API resolution (file id, auth token, direct URL) |
| `turbo.js` | Turbo `/api/sign` signed URLs, page/format/thumbnail metadata |
| `redgifs.js` | RedGIFs token + metadata (`mp4`, preview) resolution |
| `preview.js` | preview/thumbnail discovery for downloads and the file strip |
| `provider-image.js` | fetches provider thumbnails as object URLs with content-type verification |

### Downloads (`downloads/`)

| Module | Responsibility |
| ------ | -------------- |
| `view.js` | download library DOM, thumbnail-size slider, selection state |
| `items.js` | YouTube id/info detection, item naming, type/category, filtering, preview fill |
| `failures.js` | failure keys, tab-scoped persistence, failure list UI, retry |
| `failure-store.js` | tab id + thread scope + persisted failure map bootstrap |
| `render.js` | builds the media cards for the library |
| `menu.js` | open/close/attach/fullscreen transitions, bulk select and download loop |
| `engine.js` | `GM_xmlhttpRequest` blob fetch, `GM_download` save with anchor fallback, per-provider download strategy |

### Gallery (`gallery/`)

| Module | Responsibility |
| ------ | -------------- |
| `dom.js` | overlay, arrows, counter, tool stack, filters, info panel container, file strip |
| `info.js` | image/video information panel (resolution, aspect, pixels, format, duration) |
| `transforms.js` | item display, video/iframe parking and reuse, RedGIFs priming, counter |
| `slideshow.js` | interval cycling |
| `index.js` | filters, open/close, current-item helpers |
| `zoom.js` | wheel/pinch zoom, pan, keyboard and arrow navigation |

### Script info (`script-info/`)

| Module | Responsibility |
| ------ | -------------- |
| `overlay.js` | the Script Info dialog and the shared "extra page" shell |
| `changelog.js` | built-in changelog, bundled Greasy Fork history, version links |
| `source-view.js` | embedded, gzip-compressed snapshot of the installed build |

## Build and tooling

```
node tools/build.mjs        # esbuild → dist/SimpCity Media Assistant & Downloader.user.js
node tools/build.mjs --watch
node node_modules/eslint/bin/eslint.js src tools eslint.config.js
node tools/smoke-test.mjs         # jsdom boot checks (panel, overlays, Turbo guard)
node tools/equivalence-check.mjs  # legacy vs. modular DOM diff over 14 steps
npm run check                     # lint + build + both checks
```

`npm` itself cannot resolve binaries in this checkout because the directory name
contains `&`; the npm scripts therefore call `node node_modules/...` explicitly.

The bundle is intentionally not minified: userscripts are reviewed by users, and
Greasy Fork diffs are useful. esbuild targets `chrome100`/`firefox115`/`safari16`
and keeps template literals and CSS strings byte-identical to the source.

`legacy/` keeps the pre-split build so `tools/equivalence-check.mjs` can compare
behaviour. It is reference material only and is not part of the build.

## Persistence

| Key | Storage | Contents |
| --- | ------- | -------- |
| `panel_sc-controls` / `scma_panel_sc-controls_v1` | GM / `localStorage` | panel geometry (newest `savedAt` wins) |
| `scma_panel_defaults_v1` | GM + `localStorage` | user-saved "Default" panel preset |
| `autoScrollEnabled`, `autoScrollSpeed`, `autoScrollDirection` | GM | auto-scroll preferences |
| `mobileMode`, `panelHidden`, `moreControlsOpen` | GM | panel presentation |
| `scriptInfoFontScale` (legacy `panelFontScale`), `galleryInfoScale`, `galleryInfoHidden` | GM | text/info scaling |
| `gallerySlideshowInterval`, `galleryFileViewOpen` | GM | slideshow and file-strip preferences |
| `downloadThumbnailSize` | GM | library thumbnail size |
| `goonboxOriginalUrlCache` | GM | resolved original URLs (trimmed to 1500 entries) |
| `scma_download_failures_v2_<tabId>` | GM | failed downloads for the current tab |
| `scma_download_failures_tab_id_v2`, `scma_download_failures_scope_v2` | `sessionStorage` | tab identity and current thread scope |
| `scMostRecentPostAction` | GM | resumable two-stage "Most Recent Post" action |
