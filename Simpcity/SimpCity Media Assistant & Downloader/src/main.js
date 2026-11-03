/**
 * Userscript entry point.
 *
 * Provider frames (turbo.cr / turbo.co) are claimed by the Turbo embed
 * controller and never start the SimpCity UI. On SimpCity itself the panel is
 * mounted as soon as <html> exists, which matches the original document-start
 * behaviour.
 *
 * Modules that only register globals (the reset menu command, the shared video
 * volume listeners) are imported for their side effects, in the same order the
 * original closure ran them.
 */
import './core/reset.js';
import './core/video-sync.js';
import { runTurboFrameController } from './turbo-frame.js';
import { boot } from './boot.js';

if (!runTurboFrameController()) {
	if (document.documentElement) {
		boot();
	} else {
		document.addEventListener('DOMContentLoaded', boot, { once: true });
	}
}
