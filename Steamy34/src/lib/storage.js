// ─────────────────────────────────────────────────────────────────────────────
//  lib/storage.js
//  Generic read/write helpers on top of GM_getValue.
// ─────────────────────────────────────────────────────────────────────────────

function getStoredList(key) {
	try {
		const v = GM_getValue(key, []);
		return Array.isArray(v) ? v : [];
	} catch (e) { return []; }
}

export { getStoredList };
