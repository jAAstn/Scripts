# Changelog

All notable changes to the merged userscript
`Image Drag Disabler, Tooltip and Image Zoom Remover` are documented here.

## [3.0.5]
### Changed
- Klick-Policy: verlinkte Bilder navigieren normal, auch mit Ctrl/Cmd/Shift-Klick. Nur Standalone-Bilddokumente und unverlinkte Bilder werden noch per `preventDefault` geblockt.
- Drag-Schutz: `-webkit-user-drag`-Regeln getrennt, damit ein nicht unterstütztes `a:has()` nicht die ganze Regel invalidiert.
- Drag-Suppression: `mouseup` setzt den Drag-Status per Timeout zurück; `stopImmediatePropagation` entfernt, damit andere Skripte auf dem Klick weiterlaufen.
- Title-Handling: proaktives Blanken per MutationObserver entfernt. Titel werden erst bei Hover/Fokus versteckt und beim Verlassen wiederhergestellt.
- Cursor: `cursor: default` nur noch auf Standalone-Bilddokumenten und expliziten Zoom-Bildern statt auf allen Bildern.
- Touch: `touchmove` wird nur während einer Multitouch-Geste non-passive registriert; `wheel` bleibt non-passive, weil Trackpad-Pinch Ctrl+Wheel ohne Tastendruck sendet.
### Fixed
- Drag-Threshold 0 wird nicht mehr still auf 6 gesetzt (`Number.isFinite` statt `||`).
- Gespeicherte Exclusions-Listen werden mit `Array.isArray` abgesichert.
### Internal
- `stopAll` → `preventZoom`; `requestIdleCallback` mit `{ timeout: 1000 }`; Einrückung im Threshold-Menü korrigiert.

## [3.0.4]
### Fixed
- Removed all `stopPropagation`/`stopImmediatePropagation` from the image zoom protection. Only `preventDefault` is used now, so other userscripts (e.g. 1-Click-Download) keep working on image clicks.
- Removed `mousedown/pointerdown/mouseup/pointerup` blocking entirely (was breaking other scripts).
- Browser-native zoom (standalone images, Ctrl+wheel, double-click, pinch, Safari gestures) is still blocked.
- Note: site-eigene JS-Zoom-Handler (Lightboxen) können dadurch noch ausgelöst werden – das ist der bewusste Trade-off, damit andere Skripte funktionieren.

## [3.0.3]
### Fixed
- Re-added click-based zoom blocking for standalone images (e.g. Steam image URLs) where clicking zooms in. Browser-native zoom-on-click is now prevented via `preventDefault`.
- Videos are now explicitly excluded from image detection (`imgOf` returns null when target is inside a `<video>`), so video playback is no longer blocked.
- `mousedown/pointerdown/mouseup/pointerup` blocking re-added for images only (catches lightboxes that trigger on pointer events).
- CSS now sets `cursor: default` on all `img`/`picture` elements to hide the zoom cursor.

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
