/**
 * Script identity and tunable defaults shared by every module.
 *
 * `SCRIPT_VERSION` is also read by tools/build.mjs to stamp the userscript
 * banner, so bump it here and the header follows automatically.
 */

export const A = 'SimpCity Media Assistant';
export const SCRIPT_VERSION = '19.2.66';

// Auto-scroll defaults (DS = default speed, SI = scroll interval in ms),
// panel geometry defaults (PW width, PT top, PL left), image tile sizing
// (IW, IT, IL) and TW = how long the preload pass waits for thread media.
export const DS = 5, SI = 16, PW = 360, PT = 120, PL = 14, IW = 285, IT = 14, IL = 14, TW = 12000;

// Concurrent image resolvers used by the background preload pass.
export const PRELOAD_WORKERS = 12;
