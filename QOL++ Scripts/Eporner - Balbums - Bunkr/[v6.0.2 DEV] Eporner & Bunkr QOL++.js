// ==UserScript==
// @name         [DEV] Eporner & Bunkr QOL++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      6.0.1
// @description  Enhances Eporner, Bunkr and Balbums: auto-unmute, playlist buttons with real feedback, live settings panel, low-res/VR filtering, related videos, favicon, fullscreen scroll, profile scroll protection.
// @include      *://*.eporner.com/*
// @include      *://bunkr.*/*
// @include      *://balbums.*/*
// @run-at       document-start
// @noframes
// @tag          Eigene Scripts
// @grant        unsafeWindow
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_registerMenuCommand
// @icon         https://cdn-icons-png.flaticon.com/512/3998/3998861.png
// ==/UserScript==

/*
  v6.0.0 – Aufbau als Feature-Registry statt Monolith.

  Warum: Die vier Baustellen aus der Analyse (Watch-Later-Feedback,
  Live-Einstellungen, Profil-Scroll, Flackern) hängen alle daran, dass man ein
  Feature sauber an- und abschalten kann. Jedes Feature ist jetzt ein Objekt
  {id, label, pages, init}. init() bekommt einen Kontext mit addStyle(),
  onMutations() und onDispose() und gibt eine Aufräumfunktion zurück. Das Panel
  wird aus derselben Liste gebaut, "ausschalten" heisst einfach aufräumen.

  Wichtige Korrekturen gegenüber 5.74 (durch Quelltext-Analyse belegt):
  - EPwatchLaterList, EPchangeWatchLater, EPcheckVideos, EP_list_manage und
    EP.modal liegen heute in core.js, nicht mehr in ajax3.js. Der 15-Sekunden-
    Warteblock ist raus (jetzt <= 2 s, mit klarer Warnung).
  - EPchangeWatchLater() liefert kein Promise, sondern false. Der Zustand wird
    deshalb über die Checkbox und EPwatchLaterList verifiziert.
  - Die Seite feuert bei Fehlern ihr eigenes alert(). Während unseres eigenen
    Klicks wird es für 2 s ersetzt und immer wieder zurückgesetzt.
  - Das Save-Modal wird über EP.modal.close() bzw. .ep-modal-close geschlossen;
    #EPmodal-overlay wird nur visibility/opacity/pointer-events versteckt
    (NIE display:none, sonst bleibt der Scroll-Lock der Seite hängen).
*/

(function () {
	'use strict';

	// =========================================================================
	// KONSTANTEN
	// =========================================================================
	const VERSION = '6.0.1';

	const ICONS = {
		EPORNER: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAMAAABEpIrGAAAAclBMVEUAAQUAAgwAAxAABRsAByMACCYACzkAD0wAF2wAG4MAHYsAIqQAJK40Ub88PDxgYGBgYmp1dXV1idOoqKioqrGotOO/v7+/x+W/yOvP1vDQ0NDQ0dXQ1vDY2NjY2d7Y3fPf39/g4ODv7+/39/f6+vr///9PNI2MAAAAdElEQVQ4y2PgIQAYBpsCCVUwEOfGpUAeokCWhZACZjwKlISFhQXxKZBiZGdn58CngBmfL6iiQFlaRpKXh4A3BTgJKODH5wsVRUUFPrzeZGBlZeUa2HCgXIGSiKioEKGQlGMnO0VBE60YTgU8bExgwDbIsh4A9Z454jwX9RoAAAAASUVORK5CYII=',
		BUNKRALBUM: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAPFBMVEUAAACfU7ifU7ifU7ifU7ifU7ifU7ifU7ifU7ifU7ifU7ifU7ifU7ifU7ifU7ifU7ifU7ifU7gKCgufU7hCOIBoAAAAEnRSTlMAIDBAUGBvcJ+gr7C/z9Df7/DOMGIbAAAAp0lEQVRYw+2Xyw6DMAwEx20gBAoN9f//aw99CHEq2Uurek657EiJYskLD6wfr/4x89gbW2zwwwwbRVe9gZreeW+kE/PuCeDUnvdqwEUQeIGzSxhFE2SqJpjQ8j6rAg9BCL5acHuyP4fgvwQxC/EPQhCzEIIfFSxafmFSl+2srvumFg6tcRTA1vb8agBJrH168YTUdIs1bcp3w0uWXX/P04E/uUz5Fb8DgpslUI6PJuYAAAAASUVORK5CYII=',
		BUNKRFOLDER: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAPFBMVEUAAABHGJBHGJBHGJBHGJBHGJBHGJBHGJBHGJBHGJBHGJBHGJBHGJBHGJBHGJBHGJBHGJBHGJAKCgtHGJCPTRD7AAAAEnRSTlMAIDBAUGBvcJ+gr7C/z9Df7/DOMGIbAAAAp0lEQVRYw+2Xyw6DMAwEx20gBAoN9f//aw99CHEq2Uurek657EiJYskLD6wfr/4x89gbW2zwwwwbRVe9gZreeW+kE/PuCeDUnvdqwEUQeIGzSxhFE2SqJpjQ8j6rAg9BCL5acHuyP4fgvwQxC/EPQhCzEIIfFSxafmFSl+2srvumFg6tcRTA1vb8agBJrH168YTUdIs1bcp3w0uWXX/P04E/uUz5Fb8DgpslUI6PJuYAAAAASUVORK5CYII=',
		BALBUMS: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEAAAABACAMAAACdt4HsAAAAPFBMVEUAAAB/+1B/+1B/+1B/+1B/+1B/+1B/+1B/+1B/+1B/+1B/+1B/+1B/+1B/+1B/+1B/+1B/+1AKCgt/+1BqB178AAAAEnRSTlMAIDBAUGBvcJ+gr7C/z9Df7/DOMGIbAAAAp0lEQVRYw+2Xyw6DMAwEx20gBAoN9f//aw99CHEq2Uurek657EiJYskLD6wfr/4x89gbW2zwwwwbRVe9gZreeW+kE/PuCeDUnvdqwEUQeIGzSxhFE2SqJpjQ8j6rAg9BCL5acHuyP4fgvwQxC/EPQhCzEIIfFSxafmFSl+2srvumFg6tcRTA1vb8agBJrH168YTUdIs1bcp3w0uWXX/P04E/uUz5Fb8DgpslUI6PJuYAAAAASUVORK5CYII='
	};

	const CONFIG = {
		DEBOUNCE_DELAY: 150,
		FILTER_DEBOUNCE_DELAY: 120,

		// Auto-Unmute
		UNMUTE_MAX_ATTEMPTS: 20,
		UNMUTE_RETRY_MS: 300,
		UNMUTE_VOLUME: 0.5,

		// Wie lange auf jQuery / EP-Globals gewartet wird (die liegen in core.js,
		// das lange vor DOMContentLoaded fertig ist – 2 s sind reichlich).
		PAGE_LIBS_TIMEOUT_MS: 2000,

		// Abstand beim Scrollen zurück zum Player
		EPORNER_SCROLL_OFFSET: 40,
		BUNKR_SCROLL_OFFSET: 66.5,

		// Playlist-Button: wie lange nach dem Klick auf den Zustandswechsel gewartet wird
		WL_VERIFY_MS: 450,
		// Eigenes Seiten-alert() nur so lange stumm schalten
		ALERT_SILENCE_MS: 2000,

		// Profil-Scroll
		KEEP_MIN_Y: 600,
		KEEP_MAX_AGE: 30 * 60 * 1000,
		RELOAD_WINDOW: 5 * 60 * 1000,
		RELOAD_MAX: 4,

		BLOCKED_EXTENSIONS: ['.00', '.part', '.f4v', '.gif'],
		BLOCKED_PATTERNS: [
			/\.part\d+\.(rar|zip|7z|tar|gz|rev)$/i,
			/\-seg\d+\.mp4$/i,
			/\.\d{3}$/i,
			/\.r\d{2,3}$/i,
			/\.z\d{2,3}$/i
		]
	};

	const WATCH_LATER_LISTS = [
		{ id: 'stl-fav', on: '💛 In Favorites', off: '🔝 Add to Favorites' },
		{ id: 'stl-wl', on: '💾 In Watch-Later', off: '➕ Add to Watch-Later' },
		{ id: 'stl-pl-1848755499', on: '📥 In Downloaded', off: '✅ Add to Downloaded' },
		{ id: 'stl-pl-1850259227', on: '💯 In pf', off: '⚠️ Add to pf' },
		{ id: 'stl-pl-1851218539', on: '👀 In Web', off: '🔥 Add to Web' },
		{ id: 'stl-pl-1850564436', on: '🈯 In JAV', off: '🟦 Add to JAV' }
	];

	const HIDE_PROFILE_ENTRIES = { TrunkSSJ: '.streamevents' };

	// URL-basiert wie in v5.74: match = exakte Adresse, include = Teilstring.
	const FAVICON_MAP = [
		{ match: 'https://www.eporner.com/', icon: ICONS.EPORNER },
		{ include: 'www.eporner.com/profile/', icon: ICONS.EPORNER },
		{ include: 'www.eporner.com/pornstar/', icon: ICONS.EPORNER },
		{ url: /\/\/[^/]*bunkr\.[a-z.]+\/a\//i, icon: ICONS.BUNKRALBUM },
		{ url: /\/\/[^/]*bunkr\.[a-z.]+\/f\//i, icon: ICONS.BUNKRFOLDER },
		{ include: 'balbums', icon: ICONS.BALBUMS }
	];

	const PREFIX = '[EP/Bunkr QOL]';
	const log = (...args) => console.log(PREFIX, ...args);
	const warn = (...args) => console.warn(PREFIX, ...args);
	const noop = () => {};
	const getUW = () => {
		try { return typeof unsafeWindow !== 'undefined' ? unsafeWindow : window; } catch { return window; }
	};

	// =========================================================================
	// EINSTELLUNGEN
	// =========================================================================
	const SETTINGS_KEY = 'epbunkr-state-v2';
	const LEGACY_KEY = 'epbunkr-state-v1';

	const DEFAULTS = {
		epPlayer: true,
		epRelated: true,
		epEarlyFilter: true,
		epWatchLaterButtons: true,
		epWatchLaterHover: true,
		epUploadDate: true,
		epShowMore: true,
		epProfileScroll: true,
		epProfileHide: true,
		sharedFavicon: true,
		sharedScroll: true,
		bunkrFilter: true
	};

	// v1-Keys -> v2-IDs. Bestehende Installationen behalten ihre Auswahl.
	const LEGACY_MAP = {
		autoUnmute: 'epPlayer',
		lowQualityFilter: 'epEarlyFilter',
		watchLaterHover: 'epWatchLaterHover',
		watchLaterButtons: 'epWatchLaterButtons',
		showAllRelated: 'epRelated',
		uploadDate: 'epUploadDate',
		bunkrFilter: 'bunkrFilter',
		communityShowMore: 'epShowMore',
		profileScrollProtect: 'epProfileScroll'
	};

	const gm = {
		get(key, fallback) {
			try {
				if (typeof GM_getValue !== 'function') return fallback;
				const value = GM_getValue(key, undefined);
				return value === undefined ? fallback : value;
			} catch { return fallback; }
		},
		set(key, value) {
			try { if (typeof GM_setValue === 'function') GM_setValue(key, value); } catch { /* Manager blockt */ }
		}
	};

	const settings = {
		data: Object.assign({}, DEFAULTS),
		load() {
			const stored = gm.get(SETTINGS_KEY, null);
			if (stored && typeof stored === 'object') {
				this.data = Object.assign({}, DEFAULTS, stored);
				return;
			}
			const legacy = gm.get(LEGACY_KEY, null);
			if (legacy && typeof legacy === 'object') {
				for (const [oldKey, newKey] of Object.entries(LEGACY_MAP)) {
					if (oldKey in legacy) this.data[newKey] = legacy[oldKey] !== false;
				}
				gm.set(SETTINGS_KEY, this.data);
			}
		},
		isOn(key) { return this.data[key] !== false; },
		set(key, value) { this.data[key] = value; gm.set(SETTINGS_KEY, this.data); }
	};
	settings.load();

	// =========================================================================
	// SEITENERKENNUNG
	// =========================================================================
	const pageUrl = new URL(location.href);
	const hostname = pageUrl.hostname.toLowerCase();

	const PAGE = {
		host: hostname,
		path: pageUrl.pathname,
		search: pageUrl.search,
		isEporner: /(^|\.)eporner\.com$/.test(hostname),
		isBunkr: /(^|\.)bunkr\./.test(hostname),
		isBalbums: /(^|\.)balbums\./.test(hostname)
	};
	PAGE.isVideo = PAGE.isEporner && PAGE.path.startsWith('/video-');
	PAGE.isHdPorn = PAGE.isEporner && PAGE.path.startsWith('/hd-porn');
	PAGE.isProfile = PAGE.isEporner && PAGE.path.startsWith('/profile/');
	PAGE.isProfilePlaylists = PAGE.isEporner && /^\/profile\/[^/]+\/playlists\//.test(PAGE.path);
	PAGE.isBunkrFile = (PAGE.isBunkr || PAGE.isBalbums) &&
		(PAGE.path.startsWith('/f/') || PAGE.path.startsWith('/a/'));
	PAGE.isSupported = PAGE.isEporner || PAGE.isBunkr || PAGE.isBalbums;

	// =========================================================================
	// DOM-WERKZEUGE
	// =========================================================================
	const isQueryable = (node) => !!node && (node.nodeType === 1 || node.nodeType === 9 || node.nodeType === 11);
	const collectRoots = (nodes) => Array.from(nodes || []).filter(isQueryable);

	/**
	 * Fügt ein <style> mit fester ID ein. Liefert eine Funktion, die es entfernt.
	 * Bei document-start existiert eventuell noch kein <head> – dann wird kurz
	 * nachgestartet (5 ms), damit der Frühfilter nicht ins Leere läuft.
	 */
	const addStyle = (id, css) => {
		const existing = document.getElementById(id);
		if (existing) return () => existing.remove();

		const style = document.createElement('style');
		style.id = id;
		style.textContent = css;

		const host = document.head || document.documentElement;
		if (host) {
			host.appendChild(style);
			return () => style.remove();
		}

		let tries = 0;
		const timer = setInterval(() => {
			const later = document.head || document.documentElement;
			if (later) {
				clearInterval(timer);
				later.appendChild(style);
			} else if (++tries > 200) {
				clearInterval(timer);
			}
		}, 5);
		return () => { clearInterval(timer); style.remove(); };
	};

	/** Pollt, bis predicate() truthy liefert oder der Timeout greift. */
	const waitFor = (predicate, { timeout = 5000, interval = 100 } = {}) => {
		const maxTries = Math.max(1, Math.ceil(timeout / interval));
		let tries = 0;
		const id = setInterval(() => {
			let ok = false;
			try { ok = predicate(); } catch { ok = false; }
			if (ok) { clearInterval(id); return; }
			if (++tries >= maxTries) clearInterval(id);
		}, interval);
		return () => clearInterval(id);
	};

	const debounce = (fn, delay = CONFIG.DEBOUNCE_DELAY) => {
		let timer = null;
		const run = (...args) => {
			clearTimeout(timer);
			timer = setTimeout(() => fn(...args), delay);
		};
		run.cancel = () => { clearTimeout(timer); timer = null; };
		return run;
	};

	// =========================================================================
	// EIN OBSERVER FÜR ALLES
	// =========================================================================
	// Beobachtet `document`, nicht `document.body`: funktioniert damit schon bei
	// document-start, ohne auf <body> warten zu müssen.
	const busHandlers = new Set();
	let busStarted = false;

	const bus = {
		on(fn) {
			busHandlers.add(fn);
			return () => busHandlers.delete(fn);
		},
		start() {
			if (busStarted) return;
			busStarted = true;
			new MutationObserver((mutations) => {
				for (const fn of [...busHandlers]) {
					try { fn(mutations); } catch (err) { warn('Handler-Fehler:', err); }
				}
			}).observe(document, { childList: true, subtree: true });
		}
	};

	// =========================================================================
	// FEATURE-REGISTRY
	// =========================================================================
	const FEATURES = [];
	const mounted = new Map();

	const makeCtx = () => {
		const disposers = [];
		return {
			page: PAGE,
			uw: getUW(),
			settings: settings.data,
			addStyle(id, css) {
				const off = addStyle(id, css);
				disposers.push(off);
				return off;
			},
			onMutations(fn) {
				const off = bus.on(fn);
				disposers.push(off);
				return off;
			},
			onDispose(fn) { if (typeof fn === 'function') disposers.push(fn); },
			waitFor,
			debounce,
			collectRoots,
			flush() {
				while (disposers.length) {
					const fn = disposers.pop();
					try { fn(); } catch (err) { warn('Aufräumen fehlgeschlagen:', err); }
				}
			}
		};
	};

	const mount = (feature) => {
		if (mounted.has(feature.id)) return;
		if (feature.pages && !feature.pages(PAGE)) return;

		const ctx = makeCtx();
		let extraDispose = noop;
		try {
			extraDispose = feature.init(ctx) || noop;
		} catch (err) {
			warn(`Feature "${feature.id}" konnte nicht starten:`, err);
		}

		mounted.set(feature.id, () => {
			try { extraDispose(); } catch (err) { warn(err); }
			ctx.flush();
		});
	};

	const unmount = (feature) => {
		const dispose = mounted.get(feature.id);
		if (!dispose) return;
		mounted.delete(feature.id);
		dispose();
	};

	const applyFeature = (feature) => {
		if (settings.isOn(feature.id)) mount(feature);
		else unmount(feature);
	};

	const applyAll = () => FEATURES.forEach(applyFeature);

	const setFeature = (id, on) => {
		settings.set(id, !!on);
		const feature = FEATURES.find(f => f.id === id);
		if (feature) applyFeature(feature);
	};

	const defineFeature = (feature) => { FEATURES.push(feature); return feature; };

	// =========================================================================
	// HILFEN, DIE MEHRERE FEATURES TEILEN
	// =========================================================================
	/** Schaltet das Seiten-alert() für ein kurzes Fenster stumm. Gibt Restore zurück. */
	const silenceAlerts = (uw, ms = CONFIG.ALERT_SILENCE_MS) => {
		let original;
		try {
			original = uw.alert;
			uw.alert = function () { /* bewusst still */ };
		} catch { return noop; }

		let done = false;
		const restore = () => {
			if (done) return;
			done = true;
			try { uw.alert = original; } catch { /* ignore */ }
		};
		setTimeout(restore, ms);
		return restore;
	};

	/** true, wenn die Seite selbst sagt: nicht eingeloggt. */
	const isLoggedOut = (uw) => {
		try {
			const login = uw.EP && uw.EP.account && uw.EP.account.login;
			if (login && typeof login.checkSilent === 'function') return login.checkSilent() === false;
		} catch { /* ignore */ }
		return false;
	};

	/**
	 * Favicon setzen wie in v5.74: das vorhandene <link rel="icon"> wird
	 * ueberschrieben, statt ein zweites Icon daneben zu haengen.
	 */
	const setFavicon = (iconDataUri) => {
		const links = Array.from(document.querySelectorAll('link[rel~="icon"]'));
		const target = links.find(l => (l.getAttribute('type') || '').startsWith('image/')) || links[0];

		if (target) {
			if (!target.dataset.gmOriginalHref) {
				target.dataset.gmOriginalHref = target.getAttribute('href') || '';
			}
			if (target.getAttribute('href') !== iconDataUri) target.setAttribute('href', iconDataUri);
			target.setAttribute('data-gm-favicon', '1');
			return;
		}

		// Noch kein Icon im DOM (document-start): nur in <head> anhaengen,
		// ein Link am <html> wird vom Browser ignoriert.
		const head = document.head;
		if (!head) return;

		const link = document.createElement('link');
		link.rel = 'icon';
		link.type = 'image/png';
		link.href = iconDataUri;
		link.setAttribute('data-gm-favicon', '1');
		head.appendChild(link);
	};

	/** Dateiname aus title/href/src ziehen – nur die echte Endung zählt. */
	const filenameFrom = (value) => {
		if (!value) return '';
		return String(value).split(/[?#]/)[0].split('/').pop() || '';
	};

	// =========================================================================
	// FEATURE: FAVICON
	// =========================================================================
	defineFeature({
		id: 'sharedFavicon',
		label: 'Eigenes Favicon',
		pages: (p) => p.isSupported,
		init() {
			const href = location.href;
			const hit = FAVICON_MAP.find(entry =>
										 (entry.match && href === entry.match) ||
										 (entry.include && href.includes(entry.include)) ||
										 (entry.host && entry.host.test(PAGE.host)) ||
										 (entry.url && entry.url.test(href))
										);
			if (!hit) return noop;

			let applying = false;
			const apply = () => {
				if (applying) return;
				applying = true;
				try { setFavicon(hit.icon); } catch (err) { warn(err); } finally { applying = false; }
			};

			apply();

			// balbums setzt das Favicon spaeter selbst -> beobachten und erneut setzen.
			let observer = null;
			const watchRoot = document.head || document.documentElement;
			if (PAGE.isBalbums && watchRoot) {
				observer = new MutationObserver(() => {
					const current = document.querySelector('link[data-gm-favicon]');
					if (!current || current.getAttribute('href') !== hit.icon) apply();
				});
				observer.observe(watchRoot, {
					childList: true,
					subtree: true,
					attributes: true,
					attributeFilter: ['href']
				});
			}

			// <head> kann beim Start noch fehlen -> einmal nachfassen.
			const retry = document.head ? 0 : setInterval(() => {
				if (!document.head) return;
				clearInterval(retry);
				apply();
			}, 100);

			return () => {
				if (observer) observer.disconnect();
				if (retry) clearInterval(retry);
				document.querySelectorAll('link[data-gm-favicon]').forEach(link => {
					const original = link.dataset.gmOriginalHref || '';
					link.removeAttribute('data-gm-favicon');
					if (original) link.setAttribute('href', original);
					else link.remove();
				});
			};
		}
	});

	// =========================================================================
	// FEATURE: FULLSCREEN-RÜCKSCROLL
	// =========================================================================
	defineFeature({
		id: 'sharedScroll',
		label: 'Rückscrollen nach Fullscreen',
		pages: (p) => p.isVideo || p.isBunkr || p.isBalbums,
		init(ctx) {
			const selector = PAGE.isVideo ? 'video' : 'video, img.relative.z-20';
			const offset = PAGE.isVideo ? CONFIG.EPORNER_SCROLL_OFFSET : CONFIG.BUNKR_SCROLL_OFFSET;

			let userScrolled = false;
			const markScrolled = () => { userScrolled = true; };
			window.addEventListener('wheel', markScrolled, { passive: true, once: true });
			window.addEventListener('touchmove', markScrolled, { passive: true, once: true });
			window.addEventListener('keydown', markScrolled, { once: true });

			const scrollToTarget = (force = false) => {
				if (userScrolled && !force) return;
				const element = document.querySelector(selector);
				if (!element) return;
				const scrollElement = element.parentElement &&
					  element.parentElement.classList.contains('video-control-wrapper')
				? element.parentElement
				: element;
				const rect = scrollElement.getBoundingClientRect();
				window.scrollTo({ top: window.scrollY + rect.top - offset, behavior: 'smooth' });
			};

			const onFullscreenChange = () => {
				if (!document.fullscreenElement) setTimeout(() => scrollToTarget(true), 50);
			};
			document.addEventListener('fullscreenchange', onFullscreenChange);

			const timers = [
				setTimeout(() => scrollToTarget(), 100),
				setTimeout(() => scrollToTarget(), 800)
			];

			ctx.onDispose(() => {
				document.removeEventListener('fullscreenchange', onFullscreenChange);
				timers.forEach(clearTimeout);
			});
		}
	});

	// =========================================================================
	// FEATURE: VERWANDTE VIDEOS
	// =========================================================================
	defineFeature({
		id: 'epRelated',
		label: 'Alle verwandten Videos',
		pages: (p) => p.isVideo,
		init(ctx) {
			let moreStyle = null;
			const showAll = () => {
				const related = document.getElementById('relateddiv');
				if (related) related.classList.add('relatedshowall');
				const more = document.getElementById('morerelated');
				if (more) {
					if (moreStyle === null) moreStyle = more.getAttribute('style');
					more.style.display = 'none';
				}
			};

			showAll();
			const stop = ctx.waitFor(() => {
				showAll();
				return !!document.getElementById('relateddiv');
			}, { timeout: 3000, interval: 200 });

			return () => {
				stop();
				const related = document.getElementById('relateddiv');
				if (related) related.classList.remove('relatedshowall');
				const more = document.getElementById('morerelated');
				if (more && moreStyle !== null) {
					if (moreStyle) more.setAttribute('style', moreStyle);
					else more.removeAttribute('style');
				}
			};
		}
	});

	// =========================================================================
	// FEATURE: UPLOAD-DATUM
	// =========================================================================
	defineFeature({
		id: 'epUploadDate',
		label: 'Upload-Datum anzeigen',
		pages: (p) => p.isVideo,
		init(ctx) {
			const CLOCK = '<svg width="16" height="16" viewBox="0 0 24 24" style="margin-right:4px;fill:#999">' +
				  '<path d="M19 3h-1V1h-2v2H8V1H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 16H5V9h14v10zm0-12H5V5h14v2zM7 11h10v2H7zm0 4h10v2H7zm0 4h10v2H7z"/></svg>';

			const readUploadDate = (raw) => {
				if (!raw) return null;
				try {
					const parsed = JSON.parse(raw.trim());
					if (parsed.uploadDate) return parsed.uploadDate;
					if (Array.isArray(parsed)) {
						const hit = parsed.find(n => n && n.uploadDate);
						if (hit) return hit.uploadDate;
					}
					if (parsed['@graph']) {
						const hit = parsed['@graph'].find(n => n && n.uploadDate);
						if (hit) return hit.uploadDate;
					}
				} catch { /* fällt unten in den Regex */ }
				const match = raw.match(/"uploadDate"\s*:\s*"([^"]+)"/);
				return match ? match[1] : null;
			};

			const render = () => {
				if (document.querySelector('.upload-date-span')) return true;

				let uploadDate = null;
				for (const node of document.querySelectorAll('script[type="application/ld+json"]')) {
					uploadDate = readUploadDate(node.textContent);
					if (uploadDate) break;
				}
				if (!uploadDate) return false;

				const date = new Date(uploadDate);
				if (Number.isNaN(date.getTime())) {
					warn('Ungültiges uploadDate:', uploadDate);
					return false;
				}

				const qualities = document.querySelectorAll('span.vid-quality');
				if (!qualities.length) return false;

				const formatted = date.toLocaleString('de-DE', {
					day: '2-digit', month: '2-digit', year: 'numeric',
					hour: '2-digit', minute: '2-digit', hour12: false
				}) + ' Uhr';

				const lastQuality = qualities[qualities.length - 1];
				const span = document.createElement('span');
				span.className = 'upload-date-span';
				span.style.cssText = 'margin-left:10px;color:#999;font-size:12px;display:inline-flex;align-items:center;vertical-align:middle';
				span.insertAdjacentHTML('afterbegin', CLOCK);
				span.appendChild(document.createTextNode(' ' + formatted));
				lastQuality.parentNode.insertBefore(span, lastQuality.nextSibling);

				const heading = document.querySelector('#video-info h1');
				if (heading) {
					heading.style.display = 'flex';
					heading.style.alignItems = 'center';
					heading.querySelectorAll('span').forEach(s => {
						s.style.display = 'inline-flex';
						s.style.alignItems = 'center';
					});
				}
				return true;
			};

			const stop = ctx.waitFor(render, { timeout: 8000, interval: 250 });

			return () => {
				stop();
				const span = document.querySelector('.upload-date-span');
				if (span) span.remove();
			};
		}
	});

	// =========================================================================
	// FEATURE: "SHOW ALL" AUTOMATISCH AUSFÜHREN
	// =========================================================================
	// Die Karten sind bereits im DOM, nur per CSS versteckt. Der Klick der Seite
	// setzt nur .showAll auf .streameventsday und versteckt den Button.
	defineFeature({
		id: 'epShowMore',
		label: '"Show all" automatisch ausführen',
		pages: (p) => p.isEporner,
		init(ctx) {
			// Sets statt WeakSet: nur so laesst sich beim Abschalten alles
			// wieder zuruecknehmen, ohne die Seite neu zu laden.
			const buttons = new Set();
			const days = new Set();

			const expand = (button) => {
				if (buttons.has(button)) return;
				buttons.add(button);
				const day = button.closest('.streameventsday') || button.parentElement;
				if (day) {
					days.add(day);
					day.classList.add('showAll');
				}
				button.style.display = 'none';
			};

			const expandIn = (root) => {
				if (!root || root.nodeType !== 1) return;
				if (root.matches && root.matches('.communityshowmore')) expand(root);
				if (typeof root.querySelectorAll === 'function') {
					root.querySelectorAll('.communityshowmore').forEach(expand);
				}
			};

			expandIn(document.documentElement);

			const off = ctx.onMutations((mutations) => {
				for (const mutation of mutations) {
					for (const node of mutation.addedNodes) {
						if (node && node.nodeType === 1) expandIn(node);
					}
				}
			});

			return () => {
				off();
				days.forEach(day => day.classList.remove('showAll'));
				buttons.forEach(button => { button.style.removeProperty('display'); });
				days.clear();
				buttons.clear();
			};
		}
	});

	// =========================================================================
	// FEATURE: BUNKR-DATEIFILTER
	// =========================================================================
	defineFeature({
		id: 'bunkrFilter',
		label: 'Bunkr-Dateifilter (Splits/VR)',
		pages: (p) => p.isBunkrFile,
		init(ctx) {
			const isBlocked = (item) => {
				const candidates = [
					item.getAttribute('title') || item.getAttribute('data-name') || '',
					item.querySelector('a')?.getAttribute('href') || '',
					item.querySelector('img')?.getAttribute('src') || ''
				];
				return candidates.some(raw => {
					const name = filenameFrom(raw).toLowerCase();
					if (!name) return false;
					if (CONFIG.BLOCKED_EXTENSIONS.some(ext => name.endsWith(ext))) return true;
					return CONFIG.BLOCKED_PATTERNS.some(re => re.test(name));
				});
			};

			// Beides steht nicht direkt unter <main>: das Album-Grid liegt in
			// main > div.album-adv > div.grid-images, die Dateiseite nutzt
			// #related-files-grid. Gemeinsamer Nenner ist .theItem.
			const selector = '.grid-images > .theItem, #related-files-grid > .theItem';

			const filterRoot = (root) => {
				const items = [];
				if (root.nodeType === 1 && root.matches?.(selector)) items.push(root);
				root.querySelectorAll(selector).forEach(el => items.push(el));

				items.forEach(item => {
					if (item.dataset.gmChecked === '1') return;
					item.dataset.gmChecked = '1';
					if (isBlocked(item)) item.remove();
				});
			};

			const pending = new Set();
			const sweep = ctx.debounce(() => {
				const roots = [...pending];
				pending.clear();
				roots.forEach(filterRoot);
			}, CONFIG.FILTER_DEBOUNCE_DELAY);

			filterRoot(document);

			return ctx.onMutations((mutations) => {
				let changed = false;
				mutations.forEach(m => {
					for (const node of collectRoots(m.addedNodes)) {
						pending.add(node);
						changed = true;
					}
				});
				if (changed) sweep();
			});
		}
	});

	// =========================================================================
	// FEATURE: PROFIL-EINTRÄGE AUSBLENDEN
	// =========================================================================
	defineFeature({
		id: 'epProfileHide',
		label: 'Bestimmte Profil-Einträge ausblenden',
		pages: (p) => p.isProfile,
		init(ctx) {
			const entries = Object.entries(HIDE_PROFILE_ENTRIES).filter(([profile]) => {
				const root = `/profile/${profile}`;
				return PAGE.path === root || PAGE.path.startsWith(`${root}/`);
			});
			if (!entries.length) return noop;

			const remove = () => {
				for (const [profile, selector] of entries) {
					document.querySelectorAll(selector).forEach(item => {
						if (item.textContent.includes(profile)) item.remove();
					});
				}
			};

			remove();
			const later = ctx.debounce(remove, 250);
			const off = ctx.onMutations(() => later());

			return () => {
				later.cancel();
				off();
			};
		}
	});

	// =========================================================================
	// FEATURE: AUTO-UNMUTE & AUTOPLAY
	// =========================================================================
	defineFeature({
		id: 'epPlayer',
		label: 'Auto-Unmute & Autoplay',
		pages: (p) => p.isVideo || p.isHdPorn,
		init(ctx) {
			const uw = ctx.uw;

			const getPlayer = () => {
				const videojs = uw.videojs;
				if (typeof videojs !== 'function') return null;
				try { return videojs('EPvideo') || null; } catch { return null; }
			};

			const handled = new WeakSet();
			const unmuted = new WeakSet();
			let interactionBound = false;
			let unsubscribeBus = null;

			const clearInteractionListeners = () => {
				window.removeEventListener('click', onUserInteraction);
				window.removeEventListener('keydown', onUserInteraction);
				interactionBound = false;
			};

			const bindInteractionListeners = () => {
				if (interactionBound) return;
				interactionBound = true;
				window.addEventListener('click', onUserInteraction, { once: true });
				window.addEventListener('keydown', onUserInteraction, { once: true });
			};

			const unmutePlayer = (player) => {
				clearInteractionListeners();
				if (!player || unmuted.has(player)) return;
				unmuted.add(player);
				try {
					player.volume(CONFIG.UNMUTE_VOLUME);
					player.muted(false);
				} catch (err) { warn('Unmute fehlgeschlagen:', err); }
			};

			const startPlayback = (player) => {
				if (!player) return false;
				if (handled.has(player)) return true;
				handled.add(player);

				// Autoplay ist nur stumm erlaubt.
				try { player.muted(true); } catch { /* ignore */ }
				try { player.one('playing', () => unmutePlayer(player)); } catch { /* ignore */ }

				let promise;
				try { promise = player.play(); } catch { promise = null; }
				if (promise && typeof promise.then === 'function') {
					promise.then(() => unmutePlayer(player)).catch(() => {
						// Autoplay geblockt: erste Geste startet es mit Ton.
						bindInteractionListeners();
					});
				} else {
					bindInteractionListeners();
				}
				return true;
			};

			function onUserInteraction() {
				clearInteractionListeners();
				const player = getPlayer();
				if (!player || unmuted.has(player)) return;
				let promise;
				try { promise = player.play(); } catch { promise = null; }
				if (promise && typeof promise.then === 'function') {
					promise.then(() => unmutePlayer(player)).catch(err => warn('Playback error:', err));
				} else {
					unmutePlayer(player);
				}
			}

			let attempts = 0;
			const retry = setInterval(() => {
				if (startPlayback(getPlayer()) || ++attempts >= CONFIG.UNMUTE_MAX_ATTEMPTS) clearInterval(retry);
			}, CONFIG.UNMUTE_RETRY_MS);

			const checkPlayer = ctx.debounce(() => {
				if (!document.getElementById('EPvideo')) return;
				if (startPlayback(getPlayer()) && unsubscribeBus) {
					unsubscribeBus();
					unsubscribeBus = null;
				}
			}, 200);

			unsubscribeBus = ctx.onMutations(() => checkPlayer());

			return () => {
				clearInterval(retry);
				clearInteractionListeners();
				if (unsubscribeBus) { unsubscribeBus(); unsubscribeBus = null; }
				checkPlayer.cancel();
			};
		}
	});

	// =========================================================================
	// FEATURE: WATCH-LATER / PLAYLIST-BUTTONS
	// =========================================================================
	defineFeature({
		id: 'epWatchLaterButtons',
		label: 'Playlist-Buttons mit Feedback',
		pages: (p) => p.isVideo || p.isHdPorn,
		init(ctx) {
			const uw = ctx.uw;
			const OFF_COLOR = '#ae0000';
			const ON_COLOR = 'green';
			const SILENT_ID = 'gm-silent-save-modal';
			// Auch die aus dem DOM abgeleiteten Playlist-Buttons stylen, nicht nur
			// die fest eingetragenen – sonst bleiben fremde Listen farblos.
			const BTN_IDS = '#gm-fav-btn, #gm-wl-btn, [id^="gm-pl-"][id$="-btn"]';
			// Beim Abschalten muessen die eigenen Buttons wirklich verschwinden.
			const createdButtons = new Set();
			ctx.onDispose(() => {
				createdButtons.forEach(button => button.remove());
				createdButtons.clear();
			});

			ctx.addStyle('gm-watchlater-buttons-css', `
				${BTN_IDS} {
					background: ${OFF_COLOR} !important;
					color: #fff;
					padding-left: 12px !important;
					cursor: pointer;
					user-select: none;
				}
			`);

			const addSilentOverlay = () => {
				if (document.getElementById(SILENT_ID)) return;
				const style = document.createElement('style');
				style.id = SILENT_ID;
				style.textContent = `#EPmodal-overlay {
					visibility: hidden !important;
					opacity: 0 !important;
					pointer-events: none !important;
					transition: none !important;
					animation: none !important;
				}`;
				(document.head || document.documentElement).appendChild(style);
			};

			const releaseSilent = () => document.getElementById(SILENT_ID)?.remove();
			ctx.onDispose(releaseSilent);

			// Schließen über die Seiten-API, dann über ihren X-Button, zuletzt roh.
			const closeSaveModal = () => {
				try {
					const modal = uw.EP && uw.EP.modal;
					if (modal && typeof modal.close === 'function') { modal.close(); return true; }
				} catch { /* weiter */ }
				const closeBtn = document.querySelector('#modal-save-to .ep-modal-close');
				if (closeBtn) { closeBtn.click(); return true; }
				return false;
			};

			const hideSaveModal = () => {
				let tries = 0;
				const attempt = () => {
					if (!document.getElementById(SILENT_ID)) return; // Nutzer hat selbst geklickt
					if (closeSaveModal()) { setTimeout(releaseSilent, 60); return; }
					if (++tries < 40) { setTimeout(attempt, 25); return; }
					releaseSilent();
					const overlay = document.getElementById('EPmodal-overlay');
					if (overlay) overlay.style.setProperty('display', 'none', 'important');
				};
				attempt();
			};

			const paint = (button, checked) => {
				const color = checked ? ON_COLOR : OFF_COLOR;
				button.style.setProperty('background', color, 'important');
				button.style.setProperty('background-color', color, 'important');
			};

			const flash = (button, text) => {
				if (!button.dataset.gmLabel) button.dataset.gmLabel = button.textContent;
				button.textContent = text;
				button.classList.add('gm-failed');
				setTimeout(() => {
					button.classList.remove('gm-failed');
					button.textContent = button.dataset.gmLabel;
					delete button.dataset.gmLabel;
				}, 1800);
			};

			const createButton = (checkbox, labels, insertAfter) => {
				const button = document.createElement('span');
				button.id = `gm-${checkbox.id.replace(/^stl-/, '')}-btn`;

				const liveCheckbox = () => document.getElementById(checkbox.id) || checkbox;
				const render = () => {
					const checked = !!liveCheckbox().checked;
					button.textContent = checked ? labels.on : labels.off;
					paint(button, checked);
				};

				render();
				insertAfter.parentNode.insertBefore(button, insertAfter.nextSibling);
				createdButtons.add(button);

				const onChange = () => render();
				checkbox.addEventListener('change', onChange);

				let busy = false;
				const onClick = (event) => {
					event.preventDefault();
					event.stopPropagation();
					if (busy) return;

					const current = liveCheckbox();
					if (!current) return;

					if (isLoggedOut(uw)) {
						flash(button, '🔒 Login nötig');
						return;
					}

					const before = !!current.checked;
					busy = true;
					button.classList.add('gm-pending');

					const restoreAlert = silenceAlerts(uw);
					try {
						current.click();
					} catch (err) {
						warn('Checkbox-Klick fehlgeschlagen:', err);
					}

					// Kein Promise von der Seite: Zustand nach kurzer Zeit vergleichen.
					setTimeout(() => {
						restoreAlert();
						busy = false;
						button.classList.remove('gm-pending');

						const after = !!liveCheckbox().checked;
						if (after === before) {
							flash(button, '⚠️ nicht übernommen');
						} else {
							render();
						}
					}, CONFIG.WL_VERIFY_MS);
				};
				button.addEventListener('click', onClick);

				ctx.onDispose(() => {
					button.removeEventListener('click', onClick);
					checkbox.removeEventListener('change', onChange);
				});

				return button;
			};

			const inferLabels = (checkbox) => {
				const label = checkbox.closest('label') ||
					  document.querySelector(`label[for="${checkbox.id}"]`);
				const text = (label?.textContent || checkbox.getAttribute('data-name') || 'Playlist').trim();
				return { on: `✅ In ${text}`, off: `➕ Add to ${text}` };
			};

			const buildButtons = (saveSpan) => {
				const known = WATCH_LATER_LISTS
				.map(l => ({ cb: document.getElementById(l.id), labels: { on: l.on, off: l.off } }))
				.filter(entry => entry.cb);

				const unknown = Array.from(document.querySelectorAll('input[id^="stl-pl-"]'))
				.filter(cb => !WATCH_LATER_LISTS.some(l => l.id === cb.id))
				.map(cb => ({ cb, labels: inferLabels(cb) }));

				let last = saveSpan;
				[...known, ...unknown].forEach(({ cb, labels }) => {
					last = createButton(cb, labels, last) || last;
				});

				hideSaveModal();

				const onSaveClick = (event) => {
					if (event.isTrusted) releaseSilent();
					paintButtonsLater();
				};
				saveSpan.addEventListener('click', onSaveClick);
				ctx.onDispose(() => saveSpan.removeEventListener('click', onSaveClick));
			};

			const paintButtonsLater = () => {
				setTimeout(() => {
					document.querySelectorAll('[id^="gm-"][id$="-btn"]').forEach(btn => {
						btn.classList.remove('gm-pending', 'gm-failed');
					});
				}, 50);
			};

			const checkboxesPresent = () =>
			!!document.querySelector('#stl-wl, #stl-fav, input[id^="stl-pl-"]');

			let built = false;
			let unsubscribeBuild = null;

			const tryBuild = () => {
				if (built) return true;
				const saveSpan = document.querySelector('span.uvmspn5');
				if (!saveSpan) return false;
				if (!checkboxesPresent()) return false;

				built = true;
				if (unsubscribeBuild) { unsubscribeBuild(); unsubscribeBuild = null; }
				buildButtons(saveSpan);
				return true;
			};

			// Modal nur öffnen, wenn die Checkboxen noch nicht im DOM liegen.
			// Genau einmal – sonst würde jeder Poll erneut klicken.
			let modalOpened = false;
			// Der Span traegt onclick="open_modal_playlist(...)". Ist die Funktion
			// der Seite noch nicht definiert, wirft unser Klick einen
			// ReferenceError in ihrer Konsole – also erst klicken, wenn sie da ist.
			const modalHandlerReady = () => {
				try {
					return typeof getUW().open_modal_playlist === 'function';
				} catch {
					return false;
				}
			};
			const openIfNeeded = () => {
				if (modalOpened) return;
				const saveSpan = document.querySelector('span.uvmspn5');
				if (!saveSpan || checkboxesPresent()) return;
				if (!modalHandlerReady()) return;
				modalOpened = true;
				addSilentOverlay();
				try { saveSpan.click(); } catch (err) { warn('Modal-Klick fehlgeschlagen:', err); }
			};

			const stopWait = ctx.waitFor(() => {
				openIfNeeded();
				return tryBuild();
			}, { timeout: 6000, interval: 150 });

			unsubscribeBuild = ctx.onMutations(() => tryBuild());

			// Sicherheitsnetz: nichts hängen lassen.
			const bail = setTimeout(() => {
				if (unsubscribeBuild) { unsubscribeBuild(); unsubscribeBuild = null; }
				if (!built) { hideSaveModal(); releaseSilent(); }
			}, 6500);

			return () => {
				stopWait();
				clearTimeout(bail);
				if (unsubscribeBuild) { unsubscribeBuild(); unsubscribeBuild = null; }
			};
		}
	});

	// =========================================================================
	// FEATURE: WATCH-LATER HOVER-BOX AUF THUMBNAILS
	// =========================================================================
	defineFeature({
		id: 'epWatchLaterHover',
		label: 'Watch-Later Hover-Box',
		pages: (p) => p.isEporner,
		init(ctx) {
			let started = false;
			let unsubscribeBus = null;
			let stopWait = null;
			const boxes = [];

			const init = (uw) => {
				const $ = uw.jQuery;
				const list = uw.EPwatchLaterList;
				const changeWatchLater = uw.EPchangeWatchLater;
				const checkVideos = uw.EPcheckVideos;
				const t = (s) => (typeof uw.EPt === 'function' ? uw.EPt(s) : s);

				ctx.addStyle('ep-custom-hover-css', `
					.mb .watchlater { opacity: 0; transition: opacity .15s ease-in-out; pointer-events: none; }
					.mb:hover .watchlater { opacity: 1; pointer-events: auto; }
					.mb .watchlater.gm-pending { opacity: .5 !important; }
					.mb .watchlater.gm-failed { outline: 2px solid #ae0000; }
				`);

				const createBox = (element) => {
					const videoId = element.dataset.id;
					if (!element.id || !videoId || element.querySelector('.watchlater')) return;
					if (!list) return;

					const key = `v${videoId}`;
					let added = typeof list[key] !== 'undefined';
					let busy = false;

					const box = $(`<div class="watchlater"><span></span><i></i></div>`);

					const render = () => {
						box.toggleClass('added', added);
						box.find('span').text(t(added ? 'Added' : 'Watch later'));
					};
					render();

					box.on('click', (event) => {
						event.preventDefault();
						event.stopPropagation();
						if (busy) return;
						if (isLoggedOut(uw)) {
							box.addClass('gm-failed');
							setTimeout(() => box.removeClass('gm-failed'), 1600);
							return;
						}

						const next = !added;
						busy = true;
						box.addClass('gm-pending');

						const restoreAlert = silenceAlerts(uw);
						const finish = (ok) => {
							restoreAlert();
							busy = false;
							box.removeClass('gm-pending');
							if (ok) {
								added = next;
								if (added) list[key] = true;
								else delete list[key];
								render();
							} else {
								box.addClass('gm-failed');
								setTimeout(() => box.removeClass('gm-failed'), 2000);
							}
						};

						const request = changeWatchLater ? changeWatchLater(videoId, next ? 1 : 0) : null;
						if (request && typeof request.done === 'function' && typeof request.fail === 'function') {
							request.done(() => finish(true)).fail(() => finish(false));
						} else {
							// EPchangeWatchLater liefert kein Promise -> über die Map prüfen.
							setTimeout(() => {
								const now = typeof list[key] !== 'undefined';
								finish(now === next);
							}, CONFIG.WL_VERIFY_MS);
						}
					});

					$(element).find('.mbimg').append(box);
					element.dataset.gmWlBox = '1';
					boxes.push([element, box]);
				};

				const addBoxes = (roots) => {
					let sawNew = false;
					roots.forEach(root => {
						const thumbs = [];
						if (root.nodeType === 1 && root.matches('.mb')) thumbs.push(root);
						if (typeof root.querySelectorAll === 'function') {
							root.querySelectorAll('.mb').forEach(el => thumbs.push(el));
						}
						thumbs.forEach(el => {
							if (el.dataset.gmWlBox === '1') return;
							sawNew = true;
							createBox(el);
						});
					});
					if (sawNew && typeof checkVideos === 'function') {
						try { checkVideos(); } catch (err) { warn('EPcheckVideos:', err); }
					}
				};

				const pending = new Set();
				const flush = ctx.debounce(() => {
					const roots = [...pending];
					pending.clear();
					addBoxes(roots);
				}, CONFIG.FILTER_DEBOUNCE_DELAY);

				addBoxes([document.documentElement]);

				unsubscribeBus = ctx.onMutations((mutations) => {
					let changed = false;
					for (const mutation of mutations) {
						for (const node of collectRoots(mutation.addedNodes)) {
							if (node.classList && node.classList.contains('watchlater')) continue;
							pending.add(node);
							changed = true;
						}
					}
					if (changed) flush();
				});
			};

			stopWait = ctx.waitFor(() => {
				const uw = ctx.uw;
				if (!uw.jQuery || !uw.EPwatchLaterList || typeof uw.EPchangeWatchLater !== 'function') return false;
				started = true;
				init(uw);
				return true;
			}, { timeout: CONFIG.PAGE_LIBS_TIMEOUT_MS, interval: 150 });

			const warnTimer = setTimeout(() => {
				if (!started) warn('Watch-Later-Hover: jQuery/EP-Globals nicht gefunden, Feature bleibt aus.');
			}, CONFIG.PAGE_LIBS_TIMEOUT_MS + 100);

			return () => {
				stopWait();
				clearTimeout(warnTimer);
				if (unsubscribeBus) { unsubscribeBus(); unsubscribeBus = null; }
				boxes.forEach(([element, box]) => {
					try { box.remove(); } catch { /* schon weg */ }
					delete element.dataset.gmWlBox;
				});
				boxes.length = 0;
			};
		}
	});

	// =========================================================================
	// FEATURE: FRÜHFILTER (LOW-QUALITY / VR / CHANNEL)
	// =========================================================================
	defineFeature({
		id: 'epEarlyFilter',
		label: 'Low-Quality/VR/Channel-Filter',
		pages: (p) => p.isEporner,
		init(ctx) {
			const isVideoPage = PAGE.isVideo;
			const isProfilePlaylists = PAGE.isProfilePlaylists;

			const protectSel = [
				isVideoPage ? ':not(#inplaylistsdiv *)' : '',
				isProfilePlaylists ? ':not(.ep-cols-container .streamevents *)' : ''
			].join('');

			// Bis ein Thumb klassifiziert ist, ist er unsichtbar -> kein Aufblitzen.
			ctx.addStyle('gm-early-pending',
						 `div.mb:not(.gm-ok):not(.gm-low):not(.mbplaylist)${protectSel}{visibility:hidden!important;}`);

			// Sicherheitsnetz: falls niemand klassifiziert, nach 3 s alles zeigen.
			const release = setTimeout(() => document.getElementById('gm-early-pending')?.remove(), 3000);
			ctx.onDispose(() => clearTimeout(release));

			ctx.addStyle('gm-early-filter', `
				div.mb.gm-low:not(.mbplaylist)${protectSel},
				div.mb:not(.hdy):not(.mbplaylist)${protectSel},
				div.mb:has(div.mbimg span.vrico):not(.mbplaylist)${protectSel},
				div.mb:has(span.mb-uploader.ischannel)${protectSel} { display: none !important; }
				#toptopbelin a[href="/cat/vr-porn/"] { display: none !important; }
			`);

			const isProtected = (el) => {
				if (el.classList.contains('mbplaylist')) return true;
				if (isVideoPage && el.closest('#inplaylistsdiv')) return true;
				if (isProfilePlaylists && el.closest('.ep-cols-container .streamevents')) return true;
				return false;
			};

			const isLowQuality = (mb) =>
			!mb.classList.contains('hdy') ||
				  !!mb.querySelector('div.mbimg span.vrico') ||
				  !!mb.querySelector('span.mb-uploader.ischannel');

			const classify = (mb) => {
				if (mb.classList.contains('gm-ok') || mb.classList.contains('gm-low')) return;
				if (isProtected(mb) || !isLowQuality(mb)) mb.classList.add('gm-ok');
				else mb.classList.add('gm-low');
			};

			const scan = (node) => {
				if (!node || node.nodeType !== 1) return;
				const mb = node.closest('div.mb');
				if (mb) classify(mb);
				if (typeof node.querySelectorAll === 'function') {
					node.querySelectorAll('div.mb').forEach(classify);
				}
			};

			// VR-Link in der Top-Bar durch einen HD-Link ersetzen.
			const fixVrNavLink = () => {
				const vrLink = document.querySelector('#toptopbelin a[href="/cat/vr-porn/"]');
				if (!vrLink || vrLink.dataset.gmHd === '1') return;
				const hdLink = vrLink.cloneNode(true);
				hdLink.removeAttribute('href');
				hdLink.href = '/cat/hd-1080p/';
				hdLink.textContent = 'HD';
				hdLink.dataset.gmHd = '1';
				vrLink.dataset.gmHd = '1';
				vrLink.after(hdLink);
			};

			const processRoot = (root) => {
				fixVrNavLink();
				scan(root);

				const candidates = [];
				if (root.nodeType === 1 && root.matches?.('div.mb')) candidates.push(root);
				if (typeof root.querySelectorAll === 'function') {
					root.querySelectorAll('div.mb').forEach(el => candidates.push(el));
				}
				candidates.forEach(el => {
					if (el.dataset.gmChecked === '1') return;
					el.dataset.gmChecked = '1';
					classify(el);
					if (el.classList.contains('gm-low') && !isProtected(el)) el.remove();
				});

				if (typeof root.querySelectorAll !== 'function') return;
				root.querySelectorAll('div.streameventsday.showAll').forEach(container => {
					if (container.dataset.gmChecked === '1') return;
					container.dataset.gmChecked = '1';
					if (isProfilePlaylists && container.closest('.ep-cols-container')) return;
					if (!container.querySelector('div.mb.hdy')) container.remove();
				});
			};

			scan(document.documentElement);

			const pending = [];
			const flush = ctx.debounce(() => {
				const roots = pending.splice(0);
				roots.forEach(processRoot);
			}, CONFIG.FILTER_DEBOUNCE_DELAY);

			const off = ctx.onMutations((mutations) => {
				for (const mutation of mutations) {
					if (mutation.type === 'attributes') scan(mutation.target);
					else for (const node of collectRoots(mutation.addedNodes)) pending.push(node);
				}
				if (pending.length) flush();
			});

			return () => {
				off();
				flush.cancel();
			};
		}
	});

	// =========================================================================
	// FEATURE: PROFIL-SCROLL-SCHUTZ
	// =========================================================================
	// Die Seite lädt im Activity-Stream per POST nach und ruft bei {reload:true}
	// window.location.reload(). Der Reload wird NICHT unterdrückt (sonst friert
	// der Loader ein), sondern die Position wird gesichert und danach
	// schrittweise wiederhergestellt.
	defineFeature({
		id: 'epProfileScroll',
		label: 'Profil-Scroll-Schutz',
		pages: (p) => p.isProfile,
		init(ctx) {
			const KEEP_KEY = `epbunkr-pkeep:${PAGE.path}${PAGE.search}`;
			const COUNT_KEY = `epbunkr-preload:${PAGE.path}${PAGE.search}`;

			try { if ('scrollRestoration' in history) history.scrollRestoration = 'manual'; } catch { /* ignore */ }

			const ss = {
				get(key) {
					try {
						const raw = sessionStorage.getItem(key);
						return raw ? JSON.parse(raw) : null;
					} catch { return null; }
				},
				set(key, value) {
					try { sessionStorage.setItem(key, JSON.stringify(value)); } catch { /* Quota/privat */ }
				},
				del(key) {
					try { sessionStorage.removeItem(key); } catch { /* ignore */ }
				}
			};

			const docEl = () => document.scrollingElement || document.documentElement;
			const maxScroll = () => {
				const el = docEl();
				return Math.max(0, (el ? el.scrollHeight : 0) - window.innerHeight);
			};

			const saveNow = () => {
				try {
					const el = docEl();
					ss.set(KEEP_KEY, {
						y: window.scrollY || (el ? el.scrollTop : 0) || 0,
						h: el ? el.scrollHeight : 0,
						t: Date.now(),
						url: location.href
					});
				} catch { /* ignore */ }
			};

			let saveQueued = false;
			const queueSave = () => {
				if (saveQueued) return;
				saveQueued = true;
				(window.requestAnimationFrame || setTimeout)(() => {
					saveQueued = false;
					saveNow();
				});
			};

			// reload() nur zum Sichern umhüllen, danach normal weiterlaufen lassen.
			const uw = ctx.uw;
			let restoreReload = null;
			try {
				const proto = uw.Location && uw.Location.prototype;
				if (proto && !proto.__gmKeepWrapped) {
					const originalReload = proto.reload;
					Object.defineProperty(proto, '__gmKeepWrapped', { value: true, configurable: true });
					proto.reload = function (...args) {
						try { saveNow(); ss.set(`${KEEP_KEY}:reload`, { t: Date.now() }); } catch { /* ignore */ }
						return originalReload.apply(this, args);
					};
					restoreReload = () => {
						try {
							proto.reload = originalReload;
							delete proto.__gmKeepWrapped;
						} catch { /* ignore */ }
					};
					ctx.onDispose(restoreReload);
				}
			} catch { /* nicht überschreibbar -> pagehide-Sicherung greift */ }

			window.addEventListener('scroll', queueSave, { passive: true });
			const keepTimer = setInterval(saveNow, 1500);
			const onPageHide = () => saveNow();
			window.addEventListener('pagehide', onPageHide);
			const onVisibility = () => { if (document.visibilityState === 'hidden') saveNow(); };
			document.addEventListener('visibilitychange', onVisibility);

			ctx.onDispose(() => {
				window.removeEventListener('scroll', queueSave);
				window.removeEventListener('pagehide', onPageHide);
				document.removeEventListener('visibilitychange', onVisibility);
				clearInterval(keepTimer);
			});

			ctx.addStyle('gm-profile-keeper-css', `
				#gm-profile-keeper {
					position: fixed; right: 14px; bottom: 14px; z-index: 999999;
					background: #1a1a1a; color: #eee; border: 1px solid #444; border-radius: 8px;
					padding: 8px 10px; font-size: 12px; line-height: 1.4; max-width: 320px;
					box-shadow: 0 4px 16px rgba(0,0,0,.5); display: none;
				}
				#gm-profile-keeper button {
					background: #ae0000; color: #fff; border: 0; border-radius: 5px;
					padding: 4px 8px; margin: 6px 6px 0 0; cursor: pointer; font-size: 12px;
				}
				#gm-profile-keeper button.gm-keeper-close { background: #444; }
			`);

			const keeperEl = () => document.getElementById('gm-profile-keeper');

			const showKeeper = (html, { sticky = false } = {}) => {
				let box = keeperEl();
				if (!box) {
					box = document.createElement('div');
					box.id = 'gm-profile-keeper';
					document.body.appendChild(box);
				}
				box.innerHTML = html;
				box.style.display = 'block';
				box.querySelectorAll('[data-gm-keeper-close]').forEach(btn =>
																	   btn.addEventListener('click', () => { box.style.display = 'none'; })
																	  );
				if (!sticky) {
					setTimeout(() => {
						if (keeperEl() === box && !box.querySelector('[data-gm-keeper-back]')) box.style.display = 'none';
					}, 6000);
				}
				return box;
			};

			const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

			// Generisch: durch Scrollen ans Ende den Seiten-Loader triggern, bis die
			// alte Dokumenthöhe wieder erreicht ist.
			let cancelled = false;
			const cancel = () => { cancelled = true; };
			ctx.onDispose(() => { cancelled = true; });

			const waitForFeed = async (ms = 12000) => {
				const start = Date.now();
				while (Date.now() - start < ms) {
					const hit = document.querySelector('[data-pf-more-activity], #EP_UP_streamLoader, .pf-act, .streamevents, .filler');
					if (hit) return true;
					await sleep(150);
				}
				return false;
			};

			const restoreTo = async (targetY) => {
				cancelled = false;
				const stopOnInput = () => cancel();
				window.addEventListener('wheel', stopOnInput, { passive: true, once: true });
				window.addEventListener('touchmove', stopOnInput, { passive: true, once: true });
				window.addEventListener('keydown', stopOnInput, { once: true });

				const found = await waitForFeed();
				if (!found) {
					showKeeper('Gespeicherte Position: Feed nicht gefunden – nichts wiederhergestellt. ' +
							   '<button data-gm-keeper-close class="gm-keeper-close">OK</button>');
					return false;
				}

				await sleep(800);
				let lastHeight = 0;
				let stable = 0;

				for (let i = 0; i < 40 && !cancelled; i++) {
					if (maxScroll() >= targetY - 80) break;
					const box = showKeeper(
						`Stelle Position wieder her … (${i + 1}/40)<br>` +
						'<button data-gm-keeper-close class="gm-keeper-close">Abbrechen</button>',
						{ sticky: true }
					);
					box.querySelector('[data-gm-keeper-close]').addEventListener('click', cancel, { once: true });

					const el = docEl();
					window.scrollTo(0, el ? el.scrollHeight : 0);
					await sleep(900);

					const height = el ? el.scrollHeight : 0;
					if (height <= lastHeight + 2) {
						if (++stable >= 3) break;
					} else {
						stable = 0;
					}
					lastHeight = height;
				}

				if (cancelled) {
					const box = keeperEl();
					if (box) box.style.display = 'none';
					return false;
				}

				window.scrollTo(0, Math.min(targetY, maxScroll()));
				saveNow();
				showKeeper('Position wiederhergestellt. <button data-gm-keeper-close class="gm-keeper-close">OK</button>');
				return true;
			};

			const isReloadNav = () => {
				const flag = ss.get(`${KEEP_KEY}:reload`);
				if (flag && Date.now() - flag.t < 60000) {
					ss.del(`${KEEP_KEY}:reload`);
					return true;
				}
				try {
					const nav = performance.getEntriesByType && performance.getEntriesByType('navigation')[0];
					if (nav && nav.type) return nav.type === 'reload';
				} catch { /* ignore */ }
				return false;
			};

			const saved = ss.get(KEEP_KEY);
			const fresh = saved && (Date.now() - saved.t) < CONFIG.KEEP_MAX_AGE && saved.y > CONFIG.KEEP_MIN_Y;
			if (!fresh) return noop;

			const offerRestore = () => {
				if (isReloadNav()) {
					const counter = ss.get(COUNT_KEY) || { n: 0, first: Date.now() };
					const count = (Date.now() - counter.first > CONFIG.RELOAD_WINDOW)
					? { n: 1, first: Date.now() }
					: { n: counter.n + 1, first: counter.first };
					ss.set(COUNT_KEY, count);

					if (count.n > CONFIG.RELOAD_MAX) {
						const box = showKeeper(
							`Seite wurde ${count.n}x neu geladen – automatisches Zurückscrollen pausiert (Endlosschutz).<br>` +
							'<button data-gm-keeper-back>Trotzdem zurückspringen</button>' +
							'<button data-gm-keeper-close class="gm-keeper-close">Schließen</button>',
							{ sticky: true }
						);
						if (box) box.querySelector('[data-gm-keeper-back]').addEventListener('click', () => restoreTo(saved.y));
					} else {
						const timer = setTimeout(() => restoreTo(saved.y), 1200);
						ctx.onDispose(() => clearTimeout(timer));
					}
				} else {
					const when = new Date(saved.t).toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
					const box = showKeeper(
						`Gespeicherte Position (${when}, ${Math.round(saved.y)}px).<br>` +
						'<button data-gm-keeper-back>Zurückspringen</button>' +
						'<button data-gm-keeper-close class="gm-keeper-close">Verwerfen</button>',
						{ sticky: true }
					);
					if (box) box.querySelector('[data-gm-keeper-back]').addEventListener('click', () => restoreTo(saved.y));
				}
			};

			// Bei document-start existiert noch kein <body> – Pille erst danach bauen.
			return ctx.waitFor(() => {
				if (!document.body) return false;
				offerRestore();
				return true;
			}, { timeout: 15000, interval: 200 });
		}
	});

	// =========================================================================
	// EINSTELLUNGS-PANEL
	// =========================================================================
	const PANEL_CSS = `
		#gm-qol-gear {
			position: fixed; right: 14px; bottom: 14px; z-index: 999998;
			width: 34px; height: 34px; border-radius: 50%; border: 1px solid #555;
			background: #1a1a1a; color: #eee; font-size: 17px; line-height: 1;
			cursor: pointer; opacity: .35; transition: opacity .15s ease;
		}
		#gm-qol-gear:hover, #gm-qol-gear:focus-visible { opacity: 1; }
		#gm-qol-panel {
			position: fixed; right: 14px; bottom: 56px; z-index: 999999;
			width: min(340px, calc(100vw - 28px)); max-height: 70vh; overflow: auto;
			background: #141414; color: #eaeaea; border: 1px solid #3a3a3a;
			border-radius: 10px; padding: 12px 14px;
			font: 13px/1.45 system-ui, -apple-system, "Segoe UI", sans-serif;
			box-shadow: 0 10px 30px rgba(0,0,0,.55); display: none;
		}
		#gm-qol-panel.open { display: block; }
		#gm-qol-panel h2 {
			margin: 0 0 2px; font-size: 14px; font-weight: 600; color: #fff;
		}
		#gm-qol-panel .gm-sub { margin: 0 0 10px; font-size: 11px; color: #8a8a8a; }
		#gm-qol-panel label {
			display: flex; align-items: flex-start; gap: 8px;
			padding: 5px 0; border-top: 1px solid #242424; cursor: pointer;
		}
		#gm-qol-panel label:first-of-type { border-top: 0; }
		#gm-qol-panel input { margin: 2px 0 0; accent-color: #ae0000; }
		#gm-qol-panel .gm-hint { display: block; font-size: 11px; color: #7d7d7d; }
		#gm-qol-panel .gm-foot { margin-top: 10px; font-size: 11px; color: #6f6f6f; }
		#gm-qol-panel button.gm-reset {
			margin-top: 8px; background: #2a2a2a; color: #ddd; border: 1px solid #444;
			border-radius: 6px; padding: 5px 9px; font-size: 12px; cursor: pointer;
		}
		@media (prefers-color-scheme: light) {
			#gm-qol-gear { background: #fff; color: #222; border-color: #bbb; }
			#gm-qol-panel { background: #fff; color: #1c1c1c; border-color: #cfcfcf; }
			#gm-qol-panel h2 { color: #000; }
			#gm-qol-panel label { border-top-color: #eee; }
			#gm-qol-panel .gm-sub, #gm-qol-panel .gm-hint, #gm-qol-panel .gm-foot { color: #777; }
			#gm-qol-panel button.gm-reset { background: #f2f2f2; color: #333; border-color: #ccc; }
		}
	`;

	// Features, die Knoten entfernen oder auf den Seitenaufbau warten – die
	// lassen sich technisch nicht live zuruecknehmen, das Panel sagt es dazu.
	const NEXT_LOAD_HINT = new Set(['epEarlyFilter', 'epProfileScroll', 'bunkrFilter', 'epProfileHide']);
	const SUPPORTED_HINT = new Set(['sharedFavicon', 'sharedScroll']);

	let panelEl = null;
	let gearEl = null;

	const buildPanel = () => {
		if (panelEl) return panelEl;

		const panel = document.createElement('div');
		panel.id = 'gm-qol-panel';

		const title = document.createElement('h2');
		title.textContent = 'Eporner & Bunkr QOL++';
		panel.appendChild(title);

		const sub = document.createElement('p');
		sub.className = 'gm-sub';
		sub.textContent = `v${VERSION} · Änderungen wirken sofort`;
		panel.appendChild(sub);

		for (const feature of FEATURES) {
			if (feature.pages && !feature.pages(PAGE)) continue;

			const label = document.createElement('label');
			const input = document.createElement('input');
			input.type = 'checkbox';
			input.checked = settings.isOn(feature.id);
			input.addEventListener('change', () => setFeature(feature.id, input.checked));

			const text = document.createElement('span');
			text.textContent = feature.label;

			if (NEXT_LOAD_HINT.has(feature.id)) {
				const hint = document.createElement('span');
				hint.className = 'gm-hint';
				hint.textContent = 'wirkt beim nächsten Seitenaufbau';
				text.appendChild(hint);
			} else if (SUPPORTED_HINT.has(feature.id)) {
				const hint = document.createElement('span');
				hint.className = 'gm-hint';
				hint.textContent = 'gilt für alle unterstützten Seiten';
				text.appendChild(hint);
			}

			label.appendChild(input);
			label.appendChild(text);
			panel.appendChild(label);
		}

		const reset = document.createElement('button');
		reset.type = 'button';
		reset.className = 'gm-reset';
		reset.textContent = 'Alle zurücksetzen';
		reset.addEventListener('click', () => {
			Object.assign(settings.data, DEFAULTS);
			gm.set(SETTINGS_KEY, settings.data);
			panel.querySelectorAll('input[type="checkbox"]').forEach((input, index) => {
				const feature = FEATURES.filter(f => !f.pages || f.pages(PAGE))[index];
				if (!feature) return;
				input.checked = settings.isOn(feature.id);
				applyFeature(feature);
			});
		});
		panel.appendChild(reset);

		const foot = document.createElement('p');
		foot.className = 'gm-foot';
		foot.textContent = 'Einstellungen liegen lokal im Tampermonkey-Speicher.';
		panel.appendChild(foot);

		document.body.appendChild(panel);
		panelEl = panel;
		return panel;
	};

	const togglePanel = () => {
		const panel = buildPanel();
		panel.classList.toggle('open');
	};

	const buildGear = () => {
		if (gearEl || !document.body) return;
		const gear = document.createElement('button');
		gear.id = 'gm-qol-gear';
		gear.type = 'button';
		gear.title = 'QOL++ Einstellungen';
		gear.setAttribute('aria-label', 'QOL++ Einstellungen');
		gear.textContent = '⚙';
		gear.addEventListener('click', togglePanel);
		document.body.appendChild(gear);
		gearEl = gear;
	};

	const setupMenu = () => {
		try {
			if (typeof GM_registerMenuCommand !== 'function') return;
			GM_registerMenuCommand('QOL++ Einstellungen', togglePanel);
		} catch (err) { warn('Menü-Eintrag fehlgeschlagen:', err); }
	};

	// =========================================================================
	// BOOT
	// =========================================================================
	const boot = () => {
		bus.start();
		applyAll();

		addStyle('gm-qol-panel-css', PANEL_CSS);

		setupMenu();
		const stopGear = waitFor(() => {
			if (!document.body) return false;
			buildGear();
			return true;
		}, { timeout: 10000, interval: 200 });

		document.addEventListener('DOMContentLoaded', () => {
			stopGear();
			buildGear();
		}, { once: true });
	};

	if (PAGE.isSupported) boot();
})();
