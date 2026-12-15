// ==UserScript==
// @name         Image Tools (Hover Info + 1-Click Download)
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2.9
// @icon         https://i.imgur.com/CArQ2bK.png
// @description  Kombiniertes Tool für Bild-Info beim Hovern und 1-Click Download. Vollständig konfigurierbar über ein dynamisches UI.
// @tag          Eigene Scripts
// @match        https://rule34.xxx/*
// @match        https://simpcity.cr/threads/*
// @match        https://wallhaven.cc/w/*
// @match        https://i.redd.it/*
// @match        https://*.reddit.com/*
// @match        https://pawchive.pw/*
// @include      /^(https?:\/\/)*bunkr.*/(a|f)\/.*/
// @include      /^(https?:\/\/)*jpg[1-9].*/
// @grant        GM_xmlhttpRequest
// @grant        GM_download
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @connect      *
// @run-at       document-idle
// @noframes
// ==/UserScript==

(function () {
	'use strict';

	const CONFIG_KEY = 'imageTools_v2_config';
	const GRID = '3fr 80px 80px 84px 84px 84px 92px 40px';

	const DEFAULT_SETTINGS = {
		'rule34':    { hover: true, download: true, width: 400, height: 800, minDownloadHeight: 1000, ignoreThumbnails: true },
		'bunkr':     { hover: true, download: true, width: 400, height: 600, minDownloadHeight: 1000, ignoreThumbnails: true },
		'instagram': { hover: true, download: false, width: 500, height: 1000, minDownloadHeight: 1000, ignoreThumbnails: true },
		'filester':  { hover: true, download: true, width: 400, height: 801, minDownloadHeight: 1000, ignoreThumbnails: true },
		'simpcity':  { hover: true, download: true, width: 501, height: 501, minDownloadHeight: 1000, ignoreThumbnails: true },
		'reddit':    { hover: true, download: true, width: 400, height: 600, minDownloadHeight: 1000, ignoreThumbnails: true },
		'default':   { hover: true, download: true, width: 400, height: 800, minDownloadHeight: 1000, ignoreThumbnails: true }
	};

	const NUMERIC_FIELDS = ['width', 'height', 'minDownloadHeight'];

	const Settings = (() => {
		let _current = { ...DEFAULT_SETTINGS.default };

		const readStoredConfig = () => {
			try {
				const raw = GM_getValue(CONFIG_KEY, '{}');
				if (raw && typeof raw === 'object') return raw;
				const parsed = JSON.parse(raw);
				return (parsed && typeof parsed === 'object') ? parsed : {};
			} catch (e) {
				console.warn('[Image Tools] Gespeicherte Config unlesbar → Standard wird benutzt.', e);
				return {};
			}
		};

		const writeStoredConfig = (cfg) => {
			try { GM_setValue(CONFIG_KEY, JSON.stringify(cfg)); }
			catch (e) { console.warn('[Image Tools] Config konnte nicht gespeichert werden.', e); }
		};

		const normalizeEntry = (entry) => {
			const src = (entry && typeof entry === 'object') ? entry : {};
			const out = {
				hover: true, download: true, ignoreThumbnails: true,
				width: 400, height: 800, minDownloadHeight: 1000
			};
			for (const key in src) {
				if (NUMERIC_FIELDS.includes(key)) {
					out[key] = Math.max(0, parseInt(src[key], 10) || out[key]);
				} else if (['hover', 'download', 'ignoreThumbnails'].includes(key)) {
					out[key] = src[key] !== false;
				}
			}
			return out;
		};

		const mergeConfig = (stored) => {
			const merged = {};
			for (const key in DEFAULT_SETTINGS) {
				merged[key] = normalizeEntry({ ...DEFAULT_SETTINGS[key], ...(stored[key] || {}) });
			}
			for (const key in stored) {
				if (!(key in merged)) merged[key] = normalizeEntry(stored[key]);
			}
			return merged;
		};

		const getSettingsForScope = () => {
			const merged = mergeConfig(readStoredConfig());
			const pageUrl = location.href;
			const pageHost = location.hostname;

			const urlRules = Object.entries(merged)
			.filter(([k]) => k !== 'default' && isUrlPatternRule(k))
			.sort((a, b) => b[0].length - a[0].length);
			for (const [rule, settings] of urlRules) {
				if (matchRule(rule, pageUrl, pageHost)) return settings;
			}

			const hostRules = Object.entries(merged)
			.filter(([k]) => k !== 'default' && !isUrlPatternRule(k))
			.sort((a, b) => b[0].length - a[0].length);
			for (const [rule, settings] of hostRules) {
				if (matchRule(rule, pageUrl, pageHost)) return settings;
			}
			return merged.default;
		};

		return {
			get readStoredConfig() { return readStoredConfig; },
			get writeStoredConfig() { return writeStoredConfig; },
			get normalizeEntry() { return normalizeEntry; },
			get mergeConfig() { return mergeConfig; },
			get getSettingsForScope() { return getSettingsForScope; },
			set current(val) { _current = normalizeEntry(val); },
			get current() { return _current; },
			refresh() {
				try { _current = getSettingsForScope(); }
				catch (e) { _current = normalizeEntry(DEFAULT_SETTINGS.default); }
			}
		};
	})();

	function isUrlPatternRule(rule) {
		return rule.startsWith('regex:') || rule.includes('/') || rule.includes('*') || rule.includes('?');
	}

	function patternToRegex(rule) {
		const escaped = rule.replace(/[.+?^${}()|[\]\\]/g, '\\$&');
		return new RegExp('^' + escaped.replace(/\*/g, '.*') + '$', 'i');
	}

	function matchRule(rule, pageUrl, pageHost) {
		if (rule.startsWith('regex:')) {
			try { return new RegExp(rule.slice(6), 'i').test(pageUrl); }
			catch (e) { console.warn('[Image Tools] ungültiger Regex:', rule); return false; }
		}
		if (isUrlPatternRule(rule)) return patternToRegex(rule).test(pageUrl);
		return pageHost.includes(rule);
	}

	Settings.refresh();

	// ========================================================
	// SETTINGS-PANEL UI
	// ========================================================

	const STYLES = {
		cyan: '#00ff88', green: '#2bff96',
		background: '#0a0a0a', border: '1px solid #1f2b25',
		rowEven: 'transparent', rowOdd: '#0d0d0d',
		input: {
			fontFamily: "'IBM Plex Mono', monospace",
			background: '#141414', border: '1px solid #2a2a2a',
			borderRadius: '6px', color: '#fff', fontSize: '12px',
			padding: '6px 4px', width: '100%', boxSizing: 'border-box',
			textAlign: 'center'
		},
		inputText: {
			fontFamily: "'IBM Plex Mono', monospace",
			background: '#141414', border: '1px solid #2a2a2a',
			borderRadius: '6px', color: '#fff', fontSize: '12px',
			padding: '6px 10px', width: '100%', boxSizing: 'border-box'
		},
		disabled: {
			background: '#101010', border: '1px solid #1c1c1c',
			color: '#4d4d4d', cursor: 'not-allowed', opacity: '0.55'
		},
		enabled: {
			background: '#141414', border: '1px solid #2a2a2a',
			color: '#fff', cursor: 'default', opacity: '1'
		}
	};

	let settingsBackdrop = null;
	let renderPanelRules = null;

	function createSettingsPanel() {
		if (document.getElementById('image-tools-backdrop')) return;

		if (!document.querySelector('link[href*="IBM+Plex+Mono"]')) {
			const fontLink = document.createElement('link');
			fontLink.rel = 'stylesheet';
			fontLink.href = 'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;600&display=swap';
			document.head.appendChild(fontLink);
		}

		const panelStyle = document.createElement('style');
		panelStyle.textContent = `
			#image-tools-backdrop input:focus {
				outline: none; border-color: ${STYLES.cyan} !important;
				box-shadow: 0 0 0 2px rgba(0,255,136,0.15);
			}
			#image-tools-backdrop .it-row { transition: background 0.15s; }
			#image-tools-backdrop .it-row:hover { background: #161616 !important; }
			#image-tools-backdrop .it-del:hover { color: #ff5555 !important; }
			#image-tools-backdrop .it-add:hover {
				background: ${STYLES.green} !important;
				box-shadow: 0 0 14px rgba(0,255,136,0.35);
			}
			#image-tools-backdrop .it-toggle-on { box-shadow: 0 0 6px rgba(0,255,136,0.25); }
			#image-tools-backdrop .it-col-header { white-space: nowrap; }
			#image-tools-backdrop ::-webkit-scrollbar { width: 8px; height: 8px; }
			#image-tools-backdrop ::-webkit-scrollbar-track { background: #0a0a0a; }
			#image-tools-backdrop ::-webkit-scrollbar-thumb { background: #2a2a2a; border-radius: 4px; }
			#image-tools-backdrop ::-webkit-scrollbar-thumb:hover { background: #3a3a3a; }
		`;
		document.head.appendChild(panelStyle);

		const backdrop = document.createElement('div');
		backdrop.id = 'image-tools-backdrop';
		Object.assign(backdrop.style, {
			position: 'fixed', inset: '0', background: 'rgba(0,0,0,0.75)',
			backdropFilter: 'blur(4px)', zIndex: '2147483646',
			display: 'flex', alignItems: 'center', justifyContent: 'center'
		});

		const panel = document.createElement('div');
		Object.assign(panel.style, {
			fontFamily: "'IBM Plex Mono', monospace",
			background: STYLES.background,
			border: STYLES.border, borderRadius: '12px',
			width: 'min(1000px, 92vw)', maxWidth: '1000px',
			maxHeight: '85vh', display: 'flex', flexDirection: 'column',
			overflow: 'hidden',
			boxShadow: '0 20px 60px rgba(0,0,0,0.8)', color: '#e0e0e0'
		});

		const header = document.createElement('header');
		Object.assign(header.style, {
			padding: '16px 20px', borderBottom: '1px solid #1f2b25',
			display: 'flex', justifyContent: 'space-between', alignItems: 'center',
			background: 'linear-gradient(180deg, #0d1512 0%, #111 100%)'
		});

		const title = document.createElement('span');
		title.textContent = '⚙ Image Tools — Domain-Konfiguration';
		Object.assign(title.style, { fontSize: '14px', fontWeight: '600', color: STYLES.cyan, letterSpacing: '0.05em' });

		const closeBtn = document.createElement('button');
		closeBtn.textContent = '✕';
		Object.assign(closeBtn.style, { background: 'none', border: 'none', color: '#666', cursor: 'pointer', fontSize: '18px' });

		header.appendChild(title);
		header.appendChild(closeBtn);

		function closePanel() {
			document.removeEventListener('keydown', onKeyDown, true);
			settingsBackdrop = null;
			backdrop.remove();
		}
		const onKeyDown = (e) => { if (e.key === 'Escape') closePanel(); };
		closeBtn.addEventListener('click', closePanel);
		document.addEventListener('keydown', onKeyDown, true);

		const desc = document.createElement('p');
		desc.innerHTML = 'Verwalte hier die aktiven Features und die Mindestmaße (Breite × Höhe) für den Hover-Filter sowie die Mindesthöhe für den 1-Click-Download.<br>Neue Domains werden automatisch erkannt. Wildcards (<code>*</code>) und <code>regex:…</code> sind im Identifikator erlaubt.';
		Object.assign(desc.style, { margin: '0', padding: '12px 20px', fontSize: '11px', color: '#9a9a9a', borderBottom: '1px solid #161616' });

		const colHeaders = document.createElement('div');
		Object.assign(colHeaders.style, {
			display: 'grid', gridTemplateColumns: GRID, gap: '10px',
			padding: '10px 0', fontSize: '10px', color: '#7a7a7a',
			textTransform: 'uppercase', borderBottom: '1px solid #1a1a1a',
			background: '#0c0c0c', fontWeight: 'bold',
			position: 'sticky', top: '0', zIndex: '2'
		});
		['Domain / Identifikator', 'Hover Info', '1-Click DL', 'Ignore Thumbs', 'Min Breite', 'Min Höhe', 'Min. DL Höhe', ''].forEach(t => {
			const c = document.createElement('span');
			c.textContent = t;
			c.className = 'it-col-header';
			if (t !== 'Domain / Identifikator' && t !== '') c.style.textAlign = 'center';
			colHeaders.appendChild(c);
		});

		const rulesList = document.createElement('div');
		Object.assign(rulesList.style, { overflowY: 'auto', flex: '1', padding: '0px' });

		const footer = document.createElement('footer');
		Object.assign(footer.style, { padding: '12px 20px', borderTop: '1px solid #1f2b25', display: 'flex', alignItems: 'center', gap: '10px', background: '#0d0d0d' });

		const addBlankBtn = document.createElement('button');
		addBlankBtn.textContent = '+ Neue Domain hinzufügen';
		addBlankBtn.className = 'it-add';
		Object.assign(addBlankBtn.style, {
			fontFamily: "'IBM Plex Mono', monospace",
			background: STYLES.cyan, color: '#000',
			border: 'none', borderRadius: '8px', padding: '9px 18px',
			fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.15s'
		});

		const footerHint = document.createElement('span');
		footerHint.textContent = 'Änderungen werden automatisch gespeichert.';
		Object.assign(footerHint.style, { fontSize: '11px', color: '#666', marginLeft: 'auto' });
		footer.appendChild(addBlankBtn);
		footer.appendChild(footerHint);

		// Panel-Logik
		function updateRule(domainKey, baseData, mutate) {
			const current = Settings.readStoredConfig();
			if (!current[domainKey]) current[domainKey] = Settings.normalizeEntry(baseData);
			mutate(current[domainKey]);
			current[domainKey] = Settings.normalizeEntry(current[domainKey]);
			Settings.writeStoredConfig(current);
			Settings.refresh();
		}

		function applyNumberDisabled(input, isDisabled) {
			input.disabled = isDisabled;
			Object.assign(input.style, isDisabled ? STYLES.disabled : STYLES.enabled);
		}

		function createToggle(type, isActive, toggleCallback) {
			const wrap = document.createElement('div');
			Object.assign(wrap.style, {
				display: 'flex', flexDirection: 'column',
				alignItems: 'center', cursor: 'pointer'
			});
			const track = document.createElement('div');
			track.className = isActive ? 'it-toggle-on' : 'it-toggle-off';
			track.style.background = isActive ? '#003a1e' : '#3a0a0a';
			track.style.border = isActive ? '1px solid #00aa55' : '1px solid #7a1a1a';
			Object.assign(track.style, {
				width: '36px', height: '18px', borderRadius: '9px',
				position: 'relative', transition: 'all 0.2s'
			});

			const knob = document.createElement('div');
			Object.assign(knob.style, {
				position: 'absolute', top: '2px',
				left: isActive ? '18px' : '2px',
				width: '12px', height: '12px', borderRadius: '50%',
				background: isActive ? STYLES.cyan : '#cc2222',
				transition: 'all 0.2s'
			});
			track.appendChild(knob);
			wrap.appendChild(track);
			wrap.title = type === 'thumb'
				? 'Thumbnails komplett ignorieren (Hover + Download)'
				: (type === 'hover' ? 'Hover-Info anzeigen' : '1-Click-Download aktivieren');
			wrap.addEventListener('click', () => toggleCallback(!isActive));
			return wrap;
		}

		function createNumberInput(value, field, domainKey, data, disabledBy) {
			const input = document.createElement('input');
			input.type = 'number';
			input.min = '0';
			input.value = value;
			Object.assign(input.style, STYLES.input);
			input.addEventListener('change', () => {
				const next = Math.max(0, parseInt(input.value, 10) || 0);
				input.value = next;
				updateRule(domainKey, data, (entry) => { entry[field] = next; });
			});
			applyNumberDisabled(input, !data[disabledBy]);
			return input;
		}

		function renderRules() {
			rulesList.innerHTML = '';
			rulesList.appendChild(colHeaders);
			const config = Settings.mergeConfig(Settings.readStoredConfig());

			Object.entries(config).forEach(([domainKey, data], index) => {
				const row = document.createElement('div');
				row.className = 'itrow';
				Object.assign(row.style, {
					display: 'grid', gridTemplateColumns: GRID, gap: '10px',
					alignItems: 'center', padding: '9px 8px', borderRadius: '8px',
					background: index % 2 === 0 ? STYLES.rowEven : STYLES.rowOdd
				});

				if (domainKey === 'default') {
					const label = document.createElement('span');
					label.textContent = 'Standard (alle anderen Seiten)';
					label.title = label.textContent;
					Object.assign(label.style, {
						fontSize: '11px', color: '#8a8a8a', fontStyle: 'italic',
						whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'
					});
					row.appendChild(label);
				} else {
					const input = document.createElement('input');
					input.type = 'text';
					input.value = domainKey;
					Object.assign(input.style, STYLES.inputText);
					input.addEventListener('change', () => {
						const next = input.value.trim();
						if (!next || next === domainKey) {
							input.value = domainKey;
							return;
						}
						const current = Settings.readStoredConfig();
						if (Object.prototype.hasOwnProperty.call(current, next)) {
							alert(`"${next}" existiert bereits — Umbenennen abgebrochen.`);
							input.value = domainKey;
							return;
						}
						current[next] = current[domainKey] ?? Settings.normalizeEntry(data);
						delete current[domainKey];
						Settings.writeStoredConfig(current);
						Settings.refresh();
						renderRules();
					});
					row.appendChild(input);
				}

				row.appendChild(createToggle('hover', data.hover, (nextState) => {
					updateRule(domainKey, data, (entry) => { entry.hover = nextState; });
					renderRules();
				}));

				row.appendChild(createToggle('download', data.download, (nextState) => {
					updateRule(domainKey, data, (entry) => { entry.download = nextState; });
					renderRules();
				}));

				row.appendChild(createToggle('thumb', data.ignoreThumbnails, (nextState) => {
					updateRule(domainKey, data, (entry) => { entry.ignoreThumbnails = nextState; });
					renderRules();
				}));

				row.appendChild(createNumberInput(data.width, 'width', domainKey, data, 'hover'));
				row.appendChild(createNumberInput(data.height, 'height', domainKey, data, 'hover'));
				row.appendChild(createNumberInput(data.minDownloadHeight ?? 1000, 'minDownloadHeight', domainKey, data, 'download'));

				const delBtn = document.createElement('button');
				delBtn.textContent = '✕';
				delBtn.className = 'it-del';
				Object.assign(delBtn.style, {
					background: 'none', border: 'none',
					color: domainKey === 'default' ? '#2a2a2a' : '#666',
					cursor: domainKey === 'default' ? 'default' : 'pointer',
					fontSize: '14px', transition: 'color 0.15s'
				});
				if (domainKey !== 'default') {
					delBtn.addEventListener('click', () => {
						const current = Settings.readStoredConfig();
						delete current[domainKey];
						Settings.writeStoredConfig(current);
						Settings.refresh();
						renderRules();
					});
				}
				row.appendChild(delBtn);
				rulesList.appendChild(row);
			});
		}

		addBlankBtn.addEventListener('click', () => {
			const current = Settings.readStoredConfig();
			let pseudoName = 'neue-seite-' + Date.now().toString().slice(-4);
			while (pseudoName in current) pseudoName += '_';
			current[pseudoName] = Settings.normalizeEntry(DEFAULT_SETTINGS.default);
			Settings.writeStoredConfig(current);
			Settings.refresh();
			renderRules();
		});

		backdrop.addEventListener('click', (e) => { if (e.target === backdrop) closePanel(); });
		panel.appendChild(header);
		panel.appendChild(desc);
		panel.appendChild(rulesList);
		panel.appendChild(footer);
		backdrop.appendChild(panel);
		(document.body || document.documentElement).appendChild(backdrop);
		settingsBackdrop = backdrop;
		renderPanelRules = renderRules;
		renderRules();
	}

	GM_registerMenuCommand('⚙ Image Tools — Einstellungen öffnen', createSettingsPanel);

	// ========================================================
	// MODUL A — HOVER INFO LOGIK
	// ========================================================

	const imageInfoDiv = document.createElement('div');
	imageInfoDiv.id = 'web-image-info';
	Object.assign(imageInfoDiv.style, {
		position: 'fixed', backgroundColor: 'rgba(0, 0, 0, 0.85)',
		color: '#fff', padding: '6px 10px', borderRadius: '6px',
		fontFamily: 'monospace', fontSize: '12px', fontWeight: 'bold',
		zIndex: '2147483647', pointerEvents: 'none', display: 'none',
		whiteSpace: 'nowrap', boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
		border: '1px solid rgba(255,255,255,0.2)'
	});
	(document.body || document.documentElement).appendChild(imageInfoDiv);

	const styleOverride = document.createElement('style');
	styleOverride.textContent = `
		#web-image-info {
			color: rgb(0, 255, 0) !important;
			background-color: rgba(0, 0, 0, 0.85) !important;
			--darkreader-inline-color: unset !important;
			--darkreader-inline-bgcolor: unset !important;
		}
		#web-image-info.warning {
			color: rgb(255 0 0) !important;
			--darkreader-inline-color: unset !important;
		}
	`;
	document.head.appendChild(styleOverride);

	const imageCache = new Map();
	const cacheOrder = [];
	const dimensionCache = new Map();
	const dimensionCacheOrder = [];

	function addToCache(url, size) {
		if (imageCache.has(url)) {
			cacheOrder.splice(cacheOrder.indexOf(url), 1);
		} else if (imageCache.size >= 200) {
			imageCache.delete(cacheOrder.shift());
		}
		cacheOrder.push(url);
		imageCache.set(url, { size, timestamp: Date.now() });
	}

	function addToDimensionCache(url, dimensions) {
		if (dimensionCache.has(url)) {
			dimensionCacheOrder.splice(dimensionCacheOrder.indexOf(url), 1);
		} else if (dimensionCache.size >= 100) {
			dimensionCache.delete(dimensionCacheOrder.shift());
		}
		dimensionCacheOrder.push(url);
		dimensionCache.set(url, dimensions);
	}

	const IMAGE_FORMATS = ['png', 'jpg', 'jpeg', 'gif', 'webp', 'svg', 'ico'];
	const getFileType = (urlString) => {
		try {
			const u = new URL(urlString, location.origin);
			const format = u.searchParams.get('format');
			if (format && IMAGE_FORMATS.includes(format.toLowerCase())) return format.toUpperCase();
		} catch (e) {}
		const match = urlString.match(/\.(png|jpe?g|gif|webp|svg|ico|avif|bmp)(?:[?#]|$)/i);
		return match ? match[1].toUpperCase() : (urlString.startsWith('data:image/') ? 'DATA-URI' : 'Unknown');
	};

	const formatSize = (bytes) => {
		if (!bytes || bytes <= 0) return '';
		const si = GM_getValue('unitSystem', 'IEC') === 'SI';
		if (si) {
			if (bytes >= 1_000_000) return ` ${(bytes / 1_000_000).toFixed(1)} MB`;
			if (bytes >= 1_000)     return ` ${(bytes / 1_000).toFixed(2)} KB`;
			return ` ${bytes} B`;
		}
		if (bytes >= 1024 * 1024) return ` ${(bytes / (1024 * 1024)).toFixed(1)} MB`;
		if (bytes >= 1024)        return ` ${(bytes / 1024).toFixed(2)} KB`;
		return ` ${bytes} B`;
	};

	function isThumbnailUrl(url) {
		if (!url) return false;
		try {
			const path = new URL(url, location.href).pathname.toLowerCase();
			return path.includes('/thumbnails/') ||
				path.includes('/thumbs/') ||
				/(^|\/)thumbnail[_\-.]/.test(path) ||
				/(^|\/)thumb[_\-.]/.test(path);
		} catch (e) { return false; }
	}

	const THUMBNAIL_NODE_SELECTORS = ['span.thumb', '.preview'];

	function isThumbnailNode(node) {
		if (!node || node.nodeType !== 1) return false;
		for (const sel of THUMBNAIL_NODE_SELECTORS) {
			if (typeof node.matches === 'function' && node.matches(sel)) return true;
			if (typeof node.closest === 'function' && node.closest(sel)) return true;
		}
		return false;
	}

	function isThumbnail(url, node) {
		return isThumbnailUrl(url) || isThumbnailNode(node);
	}

	const domainMethodCache = new Map();
	const METHOD_CACHE_TTL = 5 * 60 * 1000;
	const KNOWN_RANGE_ONLY_SUFFIXES = ['cuckcapital.cr'];

	function getCachedMethodFor(host) {
		const entry = domainMethodCache.get(host);
		if (entry) {
			if (Date.now() - entry.ts < METHOD_CACHE_TTL) return entry.method;
			domainMethodCache.delete(host);
		}
		if (KNOWN_RANGE_ONLY_SUFFIXES.some(suffix => host.endsWith(suffix))) return 'range';
		return undefined;
	}

	const HEAD_TIMEOUT = 1500;
	const RANGE_TIMEOUT = 1500;

	function getHostname(url) {
		try { return new URL(url, location.href).hostname; } catch (e) { return ''; }
	}

	const pendingSize = new Map();

	const getFileSizeOfURL = (url, callback) => {
		if (imageCache.has(url)) {
			callback(null, imageCache.get(url).size);
			return;
		}
		if (pendingSize.has(url)) {
			pendingSize.get(url).push(callback);
			return;
		}
		pendingSize.set(url, [callback]);

		const done = (err, size) => {
			const cbs = pendingSize.get(url) || [];
			pendingSize.delete(url);
			for (const cb of cbs) { try { cb(err, size); } catch (e) {} }
		};

		if (url.startsWith('data:image/')) {
			const comma = url.indexOf(',');
			const meta = comma === -1 ? '' : url.slice(5, comma);
			const payload = comma === -1 ? '' : url.slice(comma + 1);
			let size = 0;
			if (payload) {
				if (/;base64/i.test(meta)) {
					size = Math.ceil(payload.length * 0.75);
				} else {
					try { size = new TextEncoder().encode(decodeURIComponent(payload)).length; }
					catch (e) { size = payload.length; }
				}
			}
			addToCache(url, size);
			done(null, size);
			return;
		}

		const host = getHostname(url);
		const method = getCachedMethodFor(host) || 'head';
		if (method === 'range') {
			tryGetWithRange(url, done, host);
			return;
		}

		GM_xmlhttpRequest({
			method: 'HEAD', url: url, timeout: HEAD_TIMEOUT,
			onload: function (response) {
				const headers = response.responseHeaders || '';
				const cl = (response.status >= 200 && response.status < 300)
					? headers.match(/content-length:\s*(\d+)/i)
					: null;
				const size = cl ? parseInt(cl[1], 10) : 0;
				if (size > 0) {
					domainMethodCache.set(host, { method: 'head', ts: Date.now(), fails: 0 });
					addToCache(url, size);
					done(null, size);
				} else {
					const entry = domainMethodCache.get(host) || { fails: 0 };
					entry.fails++;
					if (entry.fails >= 2) entry.method = 'range';
					domainMethodCache.set(host, entry);
					tryGetWithRange(url, done, host);
				}
			},
			onerror:   () => { tryGetWithRange(url, done, host); },
			ontimeout: () => { tryGetWithRange(url, done, host); }
		});
	};

	const tryGetWithRange = (url, callback, host) => {
		let settled = false;
		let request = null;
		let progressTotal = 0;

		const finish = (err, size) => {
			if (settled) return;
			settled = true;
			callback(err, size);
		};
		const accept = (size) => { addToCache(url, size); finish(null, size); };

		request = GM_xmlhttpRequest({
			method: 'GET', url: url,
			headers: { 'Range': 'bytes=0-1' },
			timeout: RANGE_TIMEOUT,
			onprogress: (p) => {
				if (!progressTotal && p && p.total > 0) progressTotal = p.total;
				if (p && p.loaded > 262144) { try { request?.abort?.(); } catch (e) {} }
			},
			onload: function (response) {
				if (response.status !== 206) {
					finish(new Error(`HTTP ${response.status} (kein Teil-Inhalt)`));
					return;
				}
				const headers = response.responseHeaders || '';
				const cr = headers.match(/content-range:\s*bytes\s+\d+-\d+\/(\d+)/i);
				const cl = headers.match(/content-length:\s*(\d+)/i);
				const size = cr ? parseInt(cr[1], 10) : (cl ? parseInt(cl[1], 10) : 0);
				if (size > 0) accept(size);
				else finish(new Error('Keine Größe ermittelbar'));
			},
			onabort: () => {
				if (progressTotal > 0) accept(progressTotal);
				else finish(new Error('Abgebrochen'));
			},
			onerror:   () => finish(new Error('Netzwerkfehler')),
			ontimeout: () => finish(new Error('Timeout'))
		});
	};

	let currentInfo = '';
	let activeTargetNode = null;

	const positionInfoDiv = (rect) => {
		if (!rect) return;
		imageInfoDiv.style.left = '0px';
		imageInfoDiv.style.top  = '0px';
		const w = imageInfoDiv.offsetWidth  || 0;
		const h = imageInfoDiv.offsetHeight || 0;
		const maxLeft = Math.max(4, window.innerWidth  - w - 8);
		const maxTop  = Math.max(4, window.innerHeight - h - 8);
		imageInfoDiv.style.left = Math.min(Math.max(4, rect.left + 8), maxLeft) + 'px';
		imageInfoDiv.style.top  = Math.min(Math.max(4, rect.top  + 8), maxTop)  + 'px';
	};

	const showImageInfoOfURL = (dimensions, url, imageRect, isStillValid = () => true, targetElement) => {
		if (Settings.current.ignoreThumbnails && isThumbnail(url, targetElement)) {
			hideImageInfo();
			return;
		}
		if (dimensions.width < Settings.current.width || dimensions.height < Settings.current.height) {
			hideImageInfo();
			return;
		}
		const fileType = getFileType(url);

		const warnBelow = Settings.current.minDownloadHeight ?? 1000;
		const isWarning = warnBelow > 0 && dimensions.height < warnBelow;
		const warnIcon = isWarning ? '⚠️ ' : '';

		getFileSizeOfURL(url, (err, size) => {
			if (!isStillValid()) return;
			const sizeText = (typeof size === 'number' && size > 0) ? formatSize(size) : '';
			const infoText = `${warnIcon}${dimensions.width}×${dimensions.height} | ${fileType}${sizeText}`;

			if (currentInfo !== infoText) {
				currentInfo = infoText;
				imageInfoDiv.textContent = infoText;
				imageInfoDiv.classList.toggle('warning', isWarning);
			}
			activeTargetNode = targetElement;
			imageInfoDiv.style.display = 'block';
			const rect = (targetElement && targetElement.getBoundingClientRect)
				? targetElement.getBoundingClientRect()
				: imageRect;
			positionInfoDiv(rect);
		});
	};

	const hideImageInfo = () => {
		currentInfo = '';
		activeTargetNode = null;
		imageInfoDiv.style.display = 'none';
	};

	const isNodeVisible = (node) => {
		if (!node || !node.isConnected) return false;
		const s = window.getComputedStyle(node);
		if (s.display === 'none' || s.visibility === 'hidden' || s.opacity === '0') return false;
		const r = node.getBoundingClientRect();
		return r.width > 0 && r.height > 0;
	};

	let movePending = false;
	let lastEvent = null;
	let currentHovered = null;
	let hoverId = 0;

	const isVideoThumbnail = (node) => {
		if (!node || node.nodeType !== 1) return false;
		const isVideoContainer = node.closest('video, .plyr, #video-wrapper, #video-container, [class*="video-poster"]');
		const isPlyrPoster = node.classList && node.classList.contains('plyr__poster');
		return !!(isVideoContainer || isPlyrPoster);
	};

	document.addEventListener('mousemove', (e) => {
		lastEvent = e;
		if (movePending) return;
		movePending = true;
		requestAnimationFrame(() => {
			movePending = false;
			const ev = lastEvent;
			if (!ev) return;
			if (!Settings.current.hover) { hideImageInfo(); return; }

			const node = ev.target;
			if (!node || node.nodeType !== 1) return;

			if (node === currentHovered) return;
			currentHovered = node;

			const myId = ++hoverId;
			const stillValid = () => myId === hoverId && isNodeVisible(node);

			if (isVideoThumbnail(node)) { hideImageInfo(); return; }

			const url = node.currentSrc || node.src;

			if (Settings.current.ignoreThumbnails && isThumbnail(url, node)) { hideImageInfo(); return; }

			if (node.tagName === 'IMG' && url) {
				if (!node.complete || node.naturalWidth === 0) {
					node.addEventListener('load', () => {
						if (!stillValid()) return;
						showImageInfoOfURL(
							{ width: node.naturalWidth, height: node.naturalHeight },
							url, node.getBoundingClientRect(),
							stillValid, node
						);
					}, { once: true });
					hideImageInfo();
					return;
				}
				showImageInfoOfURL(
					{ width: node.naturalWidth, height: node.naturalHeight },
					url, node.getBoundingClientRect(),
					stillValid, node
				);
				return;
			}

			const bg = window.getComputedStyle(node).backgroundImage;
			if (bg && bg.startsWith('url')) {
				const match = bg.match(/url\(["']?([^"')]+)["']?/);
				if (match) {
					const bgURL = match[1];
					if (dimensionCache.has(bgURL)) {
						showImageInfoOfURL(
							dimensionCache.get(bgURL),
							bgURL, node.getBoundingClientRect(),
							stillValid, node
						);
						return;
					}
					const img = new Image();
					img.onload = () => {
						if (!stillValid()) return;
						const dims = { width: img.width, height: img.height };
						addToDimensionCache(bgURL, dims);
						showImageInfoOfURL(dims, bgURL, node.getBoundingClientRect(), stillValid, node);
					};
					img.src = bgURL;
					return;
				}
			}

			if (node.tagName === 'PICTURE' || node.closest?.('picture')) {
				const pic = node.tagName === 'PICTURE' ? node : node.closest('picture');
				const img = pic?.querySelector('img');
				if (img && (img.currentSrc || img.src) && img.complete) {
					showImageInfoOfURL(
						{ width: img.naturalWidth, height: img.naturalHeight },
						img.currentSrc || img.src,
						pic.getBoundingClientRect(),
						() => myId === hoverId && isNodeVisible(pic),
						pic
					);
					return;
				}
			}
			hideImageInfo();
		});
	});

	document.addEventListener('mouseleave', () => {
		hoverId++;
		currentHovered = null;
		lastEvent = null;
		hideImageInfo();
	});
	window.addEventListener('blur', hideImageInfo);
	document.addEventListener('visibilitychange', () => {
		if (document.hidden) hideImageInfo();
	});

	// ========================================================
	// LIVE SCROLL / RESIZE TRACKING
	// ========================================================

	let viewportTickPending = false;

	function syncInfoPosition() {
		if (!activeTargetNode) return;
		const rect = activeTargetNode.getBoundingClientRect();

		if (rect.bottom < 0 || rect.top > window.innerHeight ||
			rect.right < 0 || rect.left > window.innerWidth) {
			hideImageInfo();
			return;
		}
		positionInfoDiv(rect);
	}

	function scheduleViewportSync() {
		if (viewportTickPending) return;
		viewportTickPending = true;
		requestAnimationFrame(() => {
			viewportTickPending = false;
			syncInfoPosition();
		});
	}

	window.addEventListener('scroll', scheduleViewportSync, { passive: true });
	window.addEventListener('resize', scheduleViewportSync);

	// ========================================================
	// MODUL B — 1-CLICK DOWNLOAD LOGIK
	// ========================================================

	function parseHeaders(headersString) {
		return String(headersString || '').split(/\r\n|\n|\r/).reduce((acc, line) => {
			const pivot = line.indexOf(':');
			if (pivot === -1) return acc;
			const name  = line.slice(0, pivot).trim().toLowerCase();
			const value = line.slice(pivot + 1).trim();
			if (name) acc[name] = value;
			return acc;
		}, {});
	}

	function decodeRFC5987(value) {
		const m = /^([^']*)'[^']*(.*)$/.exec(value);
		const encoded = m ? m[2] : value;
		try { return decodeURIComponent(encoded); } catch (e) { return encoded; }
	}

	function filenameFromDisposition(disposition) {
		if (!disposition) return undefined;
		const star = /filename\*\s*=\s*([^;]+)/i.exec(disposition);
		if (star) {
			const decoded = decodeRFC5987(star[1].trim().replace(/^"|"$/g, ''));
			if (decoded) return decoded;
		}
		const plain = /filename\s*=\s*"([^"]+)"|filename\s*=\s*([^;]+)/i.exec(disposition);
		if (plain) return ((plain[1] || plain[2] || '').trim() || undefined);
		return undefined;
	}

	const sanitizeFilename = (name) =>
	String(name || '').replace(/[\\/:*?"<>|\u0000-\u001f]/g, '_').trim();

	const readFilenameFromURL = (url) => {
		let leaf = '';
		try {
			leaf = decodeURIComponent(url.pathname.slice(url.pathname.lastIndexOf('/') + 1));
		} catch (e) {
			leaf = url.pathname.slice(url.pathname.lastIndexOf('/') + 1);
		}
		if (!leaf) return undefined;

		const format = url.searchParams.get('format');
		if (format && IMAGE_FORMATS.includes(format.toLowerCase()) && !/\.[a-z0-9]{2,5}$/i.test(leaf)) {
			return `${leaf}.${format.toLowerCase()}`;
		}
		return leaf;
	};

	function gmDownload(url, name) {
		return new Promise((resolve, reject) => {
			// Abbruch darf NICHT den Blob-Fallback auslösen (sonst lädt ein
			// abgebrochener Download sofort ein zweites Mal).
			const cancelled = () => {
				const error = new Error('download aborted');
				error.cancelled = true;
				reject(error);
			};
			GM_download({
				url: url.href,
				name,
				onload: resolve,
				onerror: () => reject(new Error('download error')),
				onabort: cancelled,
				ontimeout: () => reject(new Error('download timed out')),
			});
		});
	}

	// Ordner-Extension: Blob-Downloads haben keinen Host in der URL. Der
	// "@@host@@"-Marker im Dateinamen nennt den echten Bild-Host; die Extension
	// entfernt ihn beim Einsortieren wieder, der Dateiname bleibt also sauber.
	// Auf false setzen, wenn die Ordner-Extension den Marker noch nicht kennt
	// (dann bliebe "@@host@@" im Dateinamen stehen).
	const HOST_MARKER = true;

	const withHostMarker = (url, name) => {
		if (!HOST_MARKER) return name;
		try {
			const host = url.hostname.toLowerCase();
			return host ? `@@${host}@@${name}` : name;
		} catch (e) { return name; }
	};

	// Diese CDNs verlangen einen Referer. GM_download kann keinen setzen
	// (Chrome verbietet den Header dort), GM_xmlhttpRequest schon - deshalb
	// hier holen und ueber einen kurzlebigen Blob speichern.
	function gmDownloadViaBlob(url, name) {
		return new Promise((resolve, reject) => {
			GM_xmlhttpRequest({
				method: 'GET',
				url: url.href,
				responseType: 'blob',
				timeout: 60000,
				headers: {
					'Accept': 'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
					'Referer': location.href
				},
				onload: (res) => {
					try {
						if (res.status < 200 || res.status >= 300 || !res.response) {
							reject(new Error('HTTP ' + res.status));
							return;
						}
						// Keine Fehlerseite/JSON-Antwort als Bild speichern.
						const type = String(res.response.type || '').toLowerCase();
						if (/^(?:text\/html|application\/json|text\/xml)/.test(type)) {
							reject(new Error('Server lieferte ' + type));
							return;
						}
						const objectUrl = URL.createObjectURL(res.response);
						const a = document.createElement('a');
						a.href = objectUrl;
						a.download = withHostMarker(url, name);
						a.style.display = 'none';
						document.body.appendChild(a);
						a.click();
						a.remove();
						setTimeout(() => URL.revokeObjectURL(objectUrl), 30000);
						resolve();
					} catch (e) { reject(e); }
				},
				onerror: () => reject(new Error('download error')),
				ontimeout: () => reject(new Error('download timed out'))
			});
		});
	}

	// Hosts, die Downloads ohne Referer mit 403 blockieren: dort direkt den
	// XHR-Weg nehmen, damit kein fehlgeschlagener Download in der Liste landet.
	const REFERER_ONLY_HOSTS = [/(^|\.)cuckcapital\.cr$/i];
	const needsRefererFetch = (url) => REFERER_ONLY_HOSTS.some((re) => re.test(url.hostname));

	// Kleine sichtbare Meldung, damit ein fehlgeschlagener Download nicht wie ein
	// toter Klick aussieht (z. B. wenn der Referer nicht ankommt).
	function showDownloadError(err) {
		const message = String((err && err.message) || err || 'unbekannter Fehler');
		console.warn('[Image Tools] Download fehlgeschlagen:', message);
		try {
			const el = document.createElement('div');
			el.textContent = 'Download fehlgeschlagen: ' + message;
			Object.assign(el.style, {
				position: 'fixed', right: '20px', bottom: '60px', zIndex: '10002',
				background: 'rgba(160,0,0,0.92)', color: '#fff', padding: '8px 12px',
				borderRadius: '6px', font: '12px/1.4 monospace', maxWidth: '460px'
			});
			document.body.appendChild(el);
			setTimeout(() => el.remove(), 8000);
		} catch (e) { /* Anzeige ist optional */ }
	}

	function queryFilename(url) {
		return new Promise((resolve) => {
			GM_xmlhttpRequest({
				method: 'HEAD', url: url.href, timeout: 4000,
				onload: (response) => {
					const headers = parseHeaders(response.responseHeaders);
					resolve(filenameFromDisposition(headers['content-disposition']));
				},
				onerror: () => resolve(undefined),
				ontimeout: () => resolve(undefined)
			});
		});
	}

	function getOriginalHeight(imgEl, src) {
		if (imgEl.naturalHeight > 0) return Promise.resolve(imgEl.naturalHeight);
		return new Promise((resolve) => {
			let settled = false;
			const done = (value) => {
				if (!settled) { settled = true; resolve(value); }
			};
			const probe = new Image();
			probe.onload  = () => done(probe.naturalHeight || 0);
			probe.onerror = () => done(0);
			probe.src = src;
			setTimeout(() => done(0), 5000);
		});
	}

	document.addEventListener('click', async (e) => {
		if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;

		const imgEl = e.target;
		if (!imgEl || imgEl.nodeName !== 'IMG') return;

		const active = Settings.getSettingsForScope();
		if (!active.download) return;

		const src = imgEl.currentSrc || imgEl.src;
		if (!src) return;

		if (active.ignoreThumbnails && isThumbnail(src, imgEl)) return;

		if (imgEl.dataset.itDownloading === '1') return;
		imgEl.dataset.itDownloading = '1';

		try {
			const url = new URL(src, location.origin);

			const originalHeight = await getOriginalHeight(imgEl, src);
			const minDownloadHeight = active.minDownloadHeight ?? 1000;
			if (originalHeight > 0 && originalHeight < minDownloadHeight) return;

			const name = sanitizeFilename(
				readFilenameFromURL(url) ||
				await queryFilename(url) ||
				`image-${Date.now()}`
			);
			if (!name) return;

			const origOpacity = imgEl.style.opacity;
			imgEl.style.opacity = '1';
			try {
				if (needsRefererFetch(url)) {
					await gmDownloadViaBlob(url, name);
				} else {
					try {
						await gmDownload(url, name);
					} catch (err) {
						if (!err || !err.cancelled) await gmDownloadViaBlob(url, name);
					}
				}
			} catch (err) {
				if (!err || !err.cancelled) showDownloadError(err);
			} finally {
				imgEl.style.opacity = origOpacity;
			}
		} finally {
			delete imgEl.dataset.itDownloading;
		}
	});

	// ========================================================
	// SPA-NAVIGATIONS-WATCHER
	// ========================================================

	let lastSpaUrl = location.href;
	let spaTickPending = false;

	function onSpaNavigation() {
		const newUrl = location.href;
		if (newUrl === lastSpaUrl) return;
		lastSpaUrl = newUrl;

		hoverId++;
		currentHovered = null;
		lastEvent = null;
		hideImageInfo();

		Settings.refresh();

		if (renderPanelRules && document.getElementById('image-tools-backdrop')) {
			renderPanelRules();
		}

		const body = document.body || document.documentElement;
		if (!imageInfoDiv.isConnected) body.appendChild(imageInfoDiv);
		if (settingsBackdrop && !settingsBackdrop.isConnected) body.appendChild(settingsBackdrop);

		console.info('[Image Tools] SPA-Navigation erkannt →', newUrl);
	}

	function scheduleSpaCheck() {
		if (spaTickPending) return;
		spaTickPending = true;
		setTimeout(() => {
			spaTickPending = false;
			onSpaNavigation();
		}, 0);
	}

	const originalPushState    = history.pushState;
	const originalReplaceState = history.replaceState;

	history.pushState = function (...args) {
		const oldUrl = location.href;
		const result = originalPushState.apply(this, args);
		if (location.href !== oldUrl) scheduleSpaCheck();
		return result;
	};

	history.replaceState = function (...args) {
		const oldUrl = location.href;
		const result = originalReplaceState.apply(this, args);
		if (location.href !== oldUrl) scheduleSpaCheck();
		return result;
	};

	window.addEventListener('popstate', () => scheduleSpaCheck());

})();