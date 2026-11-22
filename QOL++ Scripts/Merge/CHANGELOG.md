# Changelog

All notable changes to the merged userscript
`Image Drag Disabler, Tooltip and Image Zoom Remover` are documented here.

## [3.0.2]
### Fixed
- Image zoom protection no longer blocks normal single clicks on images (including images inside links and videos). Only actual zoom behaviors are blocked (Ctrl/Cmd+wheel, double-click, pinch-to-zoom, Safari gestures).
- Removed overly aggressive `mousedown/pointerdown/mouseup/pointerup` propagation blocking that broke link navigation and video playback.

## [3.0.1]
### Changed
- Gated drag-suppression and drag-threshold menu behind tooltip exclusion.
- Simplified tooltip title save/restore logic.
- Added cleanup of removed DOM nodes in MutationObserver to reduce leaks.
- Hardened title restore with try/catch.

## [3.0.0]
### Added
- Merged tooltip/link-drag and image-zoom protection into one script.
- Separate exclusion lists: `excluded_sites` (tooltip/drag) and `excluded_zoom_sites` (zoom).
- Per-feature menu commands: exclude/remove for each function.
- CSS-based drag disabling (`img, picture, a:has(img/picture)`).
- MutationObserver to clear titles on dynamically added nodes.
- Focusin/focusout title handling.
- Drag threshold setting via menu (`drag_threshold`).
- Drag-suppression: clicks after real dragging are canceled.
- Safe GM value wrappers (`safeGet`/`safeSet`).

## [2.0.0]
### Changed
- Optimized tooltip title handling (WeakMap, restore bugfix).
- Named event handlers, early returns, minified CSS.
- Version bumped to semver.

## [1.1.0] - merged v1
### Added
- Initial merge of `Tooltip & Image/Link Drag Disabler` and `Bild-Zoom deaktivieren (universal)`.
- Independent toggles for both features.

## Source scripts
- `Zusammengeführt/[v1]Tooltip & Image, Link Drag Disabler.js` (v1)
- `Zusammengeführt/[v2]Bild-Zoom deaktivieren (universal).js` (v2)
- `TT Alt/Tooltip Remover (No Conflict).js` (v1.1)
- `TT Alt/Tooltip Remover (No Conflict Performance).js` (v1.3)
