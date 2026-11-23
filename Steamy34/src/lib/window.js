// ─────────────────────────────────────────────────────────────────────────────
//  lib/window.js
//  The generic Steamy34 window shell and tile helpers.
// ─────────────────────────────────────────────────────────────────────────────

// ---- A window in the same style as the blacklist window ----
function openWindow({ cls, icon, title, width }) {
	const overlay = document.createElement('div');
	overlay.className = 's34-overlay s34-win-overlay ' + (cls || '');
	overlay.innerHTML = `
            <div class="s34-win" role="dialog" aria-modal="true">
                <div class="s34-win-head">
                    <div class="s34-win-icon">${icon}</div>
                    <div class="s34-win-heading">
                        <div class="s34-win-title"></div>
                        <div class="s34-win-sub"></div>
                    </div>
                    <button type="button" class="s34-win-close" title="Close (Esc)">✕</button>
                </div>
                <div class="s34-win-body"></div>
            </div>`;
	const win = overlay.querySelector('.s34-win');
	if (width) win.style.width = `min(${width}px, calc(100vw - 32px))`;
	overlay.querySelector('.s34-win-title').textContent = title;
	const api = {
		overlay,
		body: overlay.querySelector('.s34-win-body'),
		setTitle: t => { overlay.querySelector('.s34-win-title').textContent = t; },
		setSub: t => { overlay.querySelector('.s34-win-sub').textContent = t; },
		onClose: null,
		close() {
			document.removeEventListener('keydown', onKey, true);
			overlay.remove();
			if (api.onClose) api.onClose();
		}
	};
	function onKey(e) {
		if (e.key !== 'Escape' || document.querySelector('.s34-tips-overlay, .s34-cmenu')) return;
		if (overlay.classList.contains('s34-under-popup') || e.defaultPrevented) return; // the popup on top closes first
		e.preventDefault();
		e.stopPropagation();
		api.close();
	}
	overlay.querySelector('.s34-win-close').addEventListener('click', () => api.close());
	overlay.addEventListener('mousedown', e => { if (e.target === overlay) api.close(); });
	document.addEventListener('keydown', onKey, true);
	document.body.appendChild(overlay);
	return api;
}

function postPageUrl(id) {
	return location.origin + '/index.php?page=post&s=view&id=' + encodeURIComponent(id);
}

// src: one picture or a list to try in order; onFail: called when none loads
function thumbOrPlaceholder(src, id, fallback, onFail) {
	const box = document.createElement('div');
	box.className = 's34-tile-img';
	const tries = [].concat(src || [], fallback || []).filter(Boolean);
	if (tries.length) {
		const img = new Image();
		img.loading = 'lazy';
		img.alt = '';
		let n = 0;
		img.src = tries[n];
		img.addEventListener('error', () => {
			if (++n < tries.length) { img.src = tries[n]; return; }
			img.remove();
			box.textContent = '#' + id;
			if (onFail) onFail();
		});
		box.appendChild(img);
	} else {
		box.textContent = '#' + id;
	}
	return box;
}

export { openWindow, postPageUrl, thumbOrPlaceholder };
