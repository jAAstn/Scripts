// ─────────────────────────────────────────────────────────────────────────────
//  lib/format.js
//  Formatting helpers: file-name cleaning, sizes, relative times, version compare.
// ─────────────────────────────────────────────────────────────────────────────

// "KeyB" -> "B", "Digit5" -> "5", "F2" -> "F2"
function keyLabel(code) {
	return String(code || '').replace(/^Key/, '').replace(/^Digit/, '').replace(/^Numpad/, 'Num ');
}

function formatSize(bytes) {
	if (bytes < 1024) return bytes + ' B';
	return (bytes / 1024).toFixed(bytes < 10240 ? 1 : 0) + ' KB';
}

function timeAgo(ms) {
	if (!ms) return '';
	const s = Math.max(0, (Date.now() - ms) / 1000);
	if (s < 60) return 'just now';
	if (s < 3600) return Math.floor(s / 60) + ' min ago';
	if (s < 86400) return Math.floor(s / 3600) + ' h ago';
	if (s < 86400 * 30) return Math.floor(s / 86400) + ' d ago';
	return new Date(ms).toLocaleDateString();
}

export { keyLabel, formatSize, timeAgo };
