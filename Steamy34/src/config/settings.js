// ─────────────────────────────────────────────────────────────────────────────
//  config/settings.js
//  Reads saved settings from Tampermonkey storage and exposes the live CONFIG object.
// ─────────────────────────────────────────────────────────────────────────────
import { DEFAULTS } from './defaults.js';

const SETTINGS_KEY = 'steamy34_settings';

function loadSaved() {
	try {
		const saved = GM_getValue(SETTINGS_KEY, {});
		// Only keep keys that still exist, with the right type
		const clean = {};
		for (const k in saved) {
			if (k in DEFAULTS && typeof saved[k] === typeof DEFAULTS[k]) clean[k] = saved[k];
		}
		return clean;
	} catch (e) {
		return {};
	}
}

const CONFIG = Object.assign({}, DEFAULTS, loadSaved());

// Save one or more settings right away (used by the quick controls in
// the sidebar - the settings menu saves everything at once instead)
function saveSettingsNow(changes) {
	Object.assign(CONFIG, changes);
	const saved = loadSaved();
	for (const k in changes) {
		if (changes[k] === DEFAULTS[k]) delete saved[k];
		else saved[k] = changes[k];
	}
	GM_setValue(SETTINGS_KEY, saved);
}

export { SETTINGS_KEY, loadSaved, CONFIG, saveSettingsNow };
