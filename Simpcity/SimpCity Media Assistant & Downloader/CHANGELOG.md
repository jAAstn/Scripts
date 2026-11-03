# Changelog

All notable changes to SimpCity Media Assistant & Downloader are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and
the project uses [Semantic Versioning](https://semver.org/).

## [Unreleased]

### Changed

- The single-file userscript was split into 55 ES modules under `src/` and is now
  bundled with esbuild into `dist/SimpCity Media Assistant & Downloader.user.js`.
  The userscript header is generated from `src/meta.js`, so `@version` always
  matches `SCRIPT_VERSION`.
- Cross-module mutable values moved into `core/state.js`; DOM construction moved
  behind `init*()` functions called from `boot()` in the original order. No user
  facing behaviour was intended to change.
- ESLint (flat config) covers `src/` and `tools/`; `npm run check` runs lint, build
  and both verification scripts.

### Added

- `docs/architecture.md` (module map, lifecycle, build, persistence keys).
- `docs/context.md` (reverse-engineering notes, evidence, open questions).
- `docs/performance-audit.md` (measured sizes, hot paths, recommendations).
- `docs/roadmap.md`.
- `tools/build.mjs`, `tools/smoke-test.mjs`, `tools/equivalence-check.mjs`,
  `tools/harness.html`, `tools/serve-harness.mjs`.
- `legacy/` keeps the pre-split v19.2.66 build as a comparison baseline.

### Removed

- An unused local (`label`) in the RedGIFs placeholder loader. No behaviour
  change.

### Known differences

- On `turbo.cr` / `turbo.co` frames the import-time modules (shared video volume
  sync, reset menu command) run before the Turbo guard. No SimpCity UI is created
  there.

## [19.2.66]

### Added

- Buttons to save the current panel geometry as the default layout.
- A preview strip in Gallery View for switching files directly.
- More information in the Script Info page.
- The Refresh Images button, which rechecks and reloads thread images on demand.
- Improved thumbnail support for the download library.

### Fixed

- An issue with the previous thumbnail-generation method.

## Earlier history

Versions 19.1.10 through 19.2.36 (gallery, download manager, mobile layout,
provider support and customisation work) are summarised inside the script itself
under **Script Info → Changelog**, which also lists the Greasy Fork release
history. This file starts from the modularisation of 19.2.66.
