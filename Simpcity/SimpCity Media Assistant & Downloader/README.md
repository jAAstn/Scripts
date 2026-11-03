# SimpCity Media Assistant & Downloader

A Tampermonkey userscript that makes media-heavy SimpCity threads easier to
browse: automatic original-image loading, a full-screen gallery with zoom and
slideshow, a download library, batch downloads, and a floating control panel.

- **Install:** [`dist/SimpCity Media Assistant & Downloader.user.js`](dist/SimpCity%20Media%20Assistant%20%26%20Downloader.user.js) (or the
  [Greasy Fork listing](https://greasyfork.org/en/scripts/564652-simpcity-media-assistant))
- **Version:** 19.2.66
- **Licence:** MIT — do whatever you want with it
- **Runs on:** `simpcity.cr`; inside `turbo.cr` / `turbo.co` frames it only handles
  that frame's own video

## Features

**Media**

- Preloads thread media and swaps in original images (Goonbox, Pixhost, direct
  links), with a progress display and a Refresh Images control.
- Detects media added later by the site and attaches it to the gallery and
  download tools.

**Gallery View**

- One full-screen gallery for images, GIFs, videos, RedGIFs and supported embeds,
  with per-post entry buttons.
- Arrow-key navigation, filters for images/GIFs/videos, slideshow, a file strip
  for jumping between items, and an information panel (resolution, aspect ratio,
  megapixels, format, duration).
- Wheel/pinch zoom and drag panning; opened players stay available when you
  switch items.

**Download manager**

- Collects the thread's media into a library, either fullscreen or attached to the
  panel.
- Filters, search, thumbnail-size slider, Select All, bulk download, progress,
  stop, and a failed-download list with retry and "go to post".
- Provider-aware downloads with the right referer/headers, Turbo re-signing, and
  Goonbox retries.

**Thread tooling**

- Auto-scroll with adjustable speed and direction.
- Expand/hide all thread images, scroll to top/bottom, jump to the most recent
  post, previous/next page, sort by reaction or date.
- Draggable, resizable panel with automatic scaling, a compact mobile mode, and
  persisted geometry.
- Script Info with a built-in changelog and a viewable copy of the installed
  source.

## Project layout

```
src/
  main.js               entry: Turbo guard, then boot()
  boot.js               mounts the UI, calls every init*() in order
  meta.js               userscript header (build banner)
  turbo-frame.js        controller for turbo.cr / turbo.co frames
  core/                 constants, utils, shared state, preferences, reset, video sync
  ui/                   styles, panel, buttons, mobile mode, window/geometry, script info font
  features/             preload, image URLs, navigation, post gallery buttons, media actions
  media/                providers (Goonbox/Pixhost/Cyberdrop/Turbo/RedGIFs), previews, item collection
  downloads/            library view, cards, failures, menu, download engine
  gallery/              overlay DOM, transforms, info panel, zoom, slideshow, filters
  script-info/          info dialog, changelog, source viewer
tools/
  build.mjs             esbuild bundle → dist/
  smoke-test.mjs        jsdom boot checks
  equivalence-check.mjs legacy vs. modular DOM diff
  harness.html          browser harness (also used for manual QA)
  serve-harness.mjs     static server for the harness
legacy/                 the pre-split single-file build (reference only)
docs/                   architecture, context, performance audit, roadmap
```

See [`docs/architecture.md`](docs/architecture.md) for the module map and
lifecycle, [`docs/context.md`](docs/context.md) for the reverse-engineering notes
and evidence, [`docs/performance-audit.md`](docs/performance-audit.md) for cost
analysis, and [`docs/roadmap.md`](docs/roadmap.md) for what comes next.

## Development

```bash
node tools/build.mjs            # bundle src/ → dist/…user.js
node tools/build.mjs --watch    # rebuild on change
npm run check                   # lint + build + jsdom + equivalence checks
```

> The folder name of this checkout contains `&`, which npm's shell cannot resolve
> when it builds `node_modules/.bin` paths. The npm scripts therefore call
> `node node_modules/...` explicitly; running the `node tools/...` commands above
> directly always works.

### Verification

- `node tools/smoke-test.mjs` — builds a thread-like page in jsdom, checks that the
  panel, overlays and per-post buttons appear, that the reset menu command is
  registered once, and that the SimpCity UI is *not* created inside a Turbo frame.
- `node tools/equivalence-check.mjs` — runs the legacy build and the bundle side by
  side and diffs the DOM after 14 scripted interactions.
- `node tools/serve-harness.mjs` then open
  `http://127.0.0.1:8788/threads/test-thread.12345/?build=modular` (or
  `?build=legacy`) for a real-browser run; `window.__runSequence()` replays the
  gallery/download sequence.

The current build is byte-identical to the legacy one in those checks: same DOM,
same 42 532-character stylesheet, same gallery/download state at every step.

## Notes and limitations

- The script makes many requests by design (original-image resolution); on metered
  connections or very large threads it is heavy. Use the Refresh Images control
  rather than reloading.
- Provider flows (Turbo signing, Cyberdrop, RedGIFs) depend on third-party APIs
  that can change or block requests.
- Downloads run through the userscript manager (`GM_download`), with a
  blob/anchor fallback.
- One deliberate difference from the single-file build: on Turbo frames the
  import-time modules (shared video volume sync, reset menu command) are active
  before the frame guard runs. No SimpCity UI is created there.

## Licence

MIT. Original script by John Smittyy.
