// ==UserScript==
// @name         Bunkr + Balbums Favorites
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2
// @description  Shared favorites for bunkr.cr and balbums.st. Buttons are integrated directly into the page (no shadow root).
// @match        https://bunkr.cr/*
// @match        https://balbums.st/*
// @grant        GM_getValue
// @grant        GM_setValue
// @grant        GM_xmlhttpRequest
// @icon         https://i.imgur.com/CaXIHsn.png
// @connect      *
// @tag          Eigene Scripts
// ==/UserScript==

(() => {
	"use strict";

	// DEBUG = true: zeigt im Favoriten-Panel zusätzlich "Check all" – prüft alle
	// gespeicherten Alben nacheinander auf ihre aktuelle Dateianzahl.
	const DEBUG = false;
	const PREFIX = "[BunkrFavorites]";
	const STORE_KEYS = { favorites: "bgv:favorites:v1" };

	const CONFIG = {
		allowedAlbumHosts: ["bunkr.cr"],
		allowedNavigationHosts: [
			"bunkr.cr", "balbums.st",
			"dl.bunkr.cr", "s.bunkr.ru",
			"glb-apisign.cdn.cr", "cdn.cr", ".cdn.cr",
			"scdn.st", ".scdn.st"
		],
		// Dateianzahl: bunkr schreibt die Gesamtzahl in die Meta-Description, auch
		// ohne ?advanced=1 ("Explore this album with 259 files.").
		counts: {
			patterns: [
				/Explore this album with\s+([\d.,]+)\s+files/i,
				/<meta[^>]+(?:og:)?description[^>]+content="[^"]*?([\d.,]+)\s+files/i,
				/<span class="font-semibold">\s*\([^)]*\)\s*([\d.,]+)\s*Files/i
			]
		},
		selectors: {
			bunkr: {
				albumTitle:      "main h1, h1",
				albumHeader:     "main header, header",
				albumCover:      'meta[property="og:image"]',
				albumActionsBar: "body > main > div.flex.items-center.flex-wrap.gap-4",
				topNav:          'nav, header[class*="nav" i], [role="navigation"], header',
				// Kandidatenkette: bunkr-Header ist nicht garantiert identisch zu balbums.
				headerCandidates: [
					"body > header > div > div.flex.items-center.gap-4.relative",
					"body > header > div > div.flex",
					"body > header nav",
					"body > header > nav",
					"body > nav",
					"header nav",
					"body > header",
					"header"
				]
			},
			balbums: {
				albumCard:        'a.card[href*="bunkr.cr/a/"], a[href*="bunkr.cr/a/"]',
				albumTitle:       "h3",
				albumCover:       "img.thumb-img, img[src]",
				albumCount:       ".mono span, span",
				// v2.1: rechte Header-Gruppe = Favorites-Button + #theme-switcher + LIVE
				headerBar:        "body > header > div > div.flex.items-center.gap-3",
				headerThemeBtn:   "#theme-switcher",
				headerCandidates: [
					"body > header > div > div.flex.items-center.gap-3",
					"body > header > div > div.flex.items-center.gap-4.relative",
					"body > header > div > div.flex",
					"body > header nav",
					"body > header > nav",
					"body > nav",
					"header nav",
					"body > header",
					"header"
				]
			}
		}
	};

	const log  = (...a) => DEBUG && console.log (PREFIX, ...a);
	const warn = (...a) => DEBUG && console.warn(PREFIX, ...a);

	const Icons = {
		paths: {
			grid:        '<rect x="3" y="3" width="7" height="7" rx="1.5"></rect><rect x="14" y="3" width="7" height="7" rx="1.5"></rect><rect x="3" y="14" width="7" height="7" rx="1.5"></rect><rect x="14" y="14" width="7" height="7" rx="1.5"></rect>',
			play:        '<polygon points="6 3 20 12 6 21 6 3"></polygon>',
			pause:       '<rect x="6" y="4" width="4" height="16" rx="1"></rect><rect x="14" y="4" width="4" height="16" rx="1"></rect>',
			image:       '<rect x="3" y="4" width="18" height="16" rx="2"></rect><circle cx="8.5" cy="9" r="1.5"></circle><path d="m21 15-5-5L5 20"></path>',
			arrowUp:     '<path d="m12 19V5"></path><path d="m5 12 7-7 7 7"></path>',
			arrowDown:   '<path d="m12 5v14"></path><path d="m19 12-7 7-7-7"></path>',
			close:       '<path d="M18 6 6 18"></path><path d="m6 6 12 12"></path>',
			external:    '<path d="M15 3h6v6"></path><path d="M10 14 21 3"></path><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>',
			link:        '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path>',
			download:    '<path d="M12 3v12"></path><path d="m7 10 5 5 5-5"></path><path d="M5 21h14"></path>',
			volume:      '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M15.5 8.5a5 5 0 0 1 0 7"></path><path d="M19 5a10 10 0 0 1 0 14"></path>',
			volumeX:     '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="m22 9-6 6"></path><path d="m16 9 6 6"></path>',
			zoom:        '<circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.3-4.3"></path>',
			heart:       '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8"></path>',
			heartFilled: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8" fill="currentColor"></path>'
		},
		svg(name) { return `<svg class="bgv-icon" viewBox="0 0 24 24" aria-hidden="true">${this.paths[name] || ""}</svg>`; },
		set(el, name) { if (el) el.innerHTML = this.svg(name); }
	};

	if (window.__BGV_USERSCRIPT_ACTIVE__) return;
	window.__BGV_USERSCRIPT_ACTIVE__ = true;

	const Utils = {
		sleep(ms) { return new Promise(r => setTimeout(r, ms)); },
		absoluteUrl(url, base = location.href) {
			if (!url) return "";
			try { return new URL(url, base).href; } catch { return ""; }
		},
		normalizeAlbumUrl(url) {
			try {
				const u = new URL(url, location.href);
				u.hash = ""; u.search = "";
				u.pathname = u.pathname.replace(/\/+$/, "");
				return `${u.origin}${u.pathname}`.toLowerCase();
			} catch {
				return String(url || "").replace(/[?#].*$/, "").replace(/\/+$/, "").toLowerCase();
			}
		},
		albumKey(url) { return this.normalizeAlbumUrl(url); },
		isBunkrAlbumUrl(url = location.href) {
			try {
				const u = new URL(url);
				return u.hostname === "bunkr.cr" && /^\/a\/[^/]+\/?$/.test(u.pathname);
			} catch { return false; }
		},
		isBalbums() { return location.hostname === "balbums.st"; },
		isOurHostname() { return location.hostname === "bunkr.cr" || location.hostname === "balbums.st"; },
		escapeHtml(value) {
			return String(value ?? "").replace(/[&<>"']/g, ch => ({
				"&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
			}[ch]));
		},
		attr(value) { return this.escapeHtml(value); },
		safeHttpsUrl(url, base = location.href) {
			if (!url) return "";
			try {
				const u = new URL(url, base);
				return u.protocol === "https:" ? u.href : "";
			} catch { return ""; }
		},
		safeAttrUrl(url, base = location.href) { return this.attr(this.safeHttpsUrl(url, base)); },
		isAllowedNavigationUrl(url, base = location.href) {
			try {
				const u = new URL(url, base);
				if (u.protocol !== "https:" && u.protocol !== "http:") return false;
				return CONFIG.allowedNavigationHosts.some(host =>
														  host.startsWith(".") ? u.hostname.endsWith(host) : u.hostname === host
														 );
			} catch { return false; }
		},
		isAllowedAlbumUrl(url) {
			try {
				const u = new URL(url, location.href);
				return u.protocol === "https:"
				&& CONFIG.allowedAlbumHosts.includes(u.hostname)
				&& /^\/a\/[^/]+\/?$/.test(u.pathname);
			} catch { return false; }
		},
		normalizeFavorite(raw) {
			if (!raw || !this.isAllowedAlbumUrl(raw.url)) return null;
			const url = this.normalizeAlbumUrl(raw.url);
			const cover = this.safeHttpsUrl(raw.cover || "");
			const files = (raw.fileCount === null || raw.fileCount === undefined || raw.fileCount === "")
				? NaN
				: Number(raw.fileCount);
			return {
				key:     this.albumKey(url),
				title:   String(raw.title || "Untitled album").slice(0, 300),
				url, cover,
				source:  String(raw.source || "unknown").slice(0, 80),
				addedAt: Number.isFinite(Date.parse(raw.addedAt)) ? new Date(raw.addedAt).toISOString() : new Date().toISOString(),
				fileCount: Number.isFinite(files) && files >= 0 ? Math.floor(files) : null,
				countCheckedAt: Number.isFinite(Date.parse(raw.countCheckedAt)) ? new Date(raw.countCheckedAt).toISOString() : null
			};
		},
		debounce(fn, ms) {
			let timer = 0;
			return (...args) => {
				clearTimeout(timer);
				timer = setTimeout(() => fn(...args), ms);
			};
		}
	};

	// Liefert den ersten passenden Header-Target (bunkr/balbums haben unterschiedliche Markup).
	function findHeaderTarget() {
		const list = Utils.isBalbums()
			? CONFIG.selectors.balbums.headerCandidates
			: CONFIG.selectors.bunkr.headerCandidates;
		for (const sel of list) {
			const el = document.querySelector(sel);
			if (el) return el;
		}
		return document.querySelector("header, nav");
	}

	const Store = {
		async get(key, fallback) {
			try {
				if (typeof GM_getValue === "function") {
					return await Promise.resolve(GM_getValue(key, fallback));
				}
			} catch (err) { warn("GM_getValue failed", err); }
			try {
				const raw = localStorage.getItem(key);
				return raw == null ? fallback : JSON.parse(raw);
			} catch { return fallback; }
		},
		async set(key, value) {
			try {
				if (typeof GM_setValue === "function") {
					await Promise.resolve(GM_setValue(key, value));
					return;
				}
			} catch (err) { warn("GM_setValue failed", err); }
			localStorage.setItem(key, JSON.stringify(value));
		}
	};

	// ---- File-Anzahl ----
	// bunkr liefert die Gesamtzahl in der Meta-Description, auch ohne ?advanced=1:
	//   "Explore this album with 259 files."
	// Auf Albumseiten steht sie direkt im DOM, von balbums.st aus wird sie nachgeladen.
	const CountService = {
		parse(text) {
			const source = String(text || "");
			for (const re of CONFIG.counts.patterns) {
				const found = source.match(re);
				if (!found) continue;
				const n = parseInt(String(found[1]).replace(/[.,]/g, ""), 10);
				if (Number.isFinite(n)) return n;
			}
			return null;
		},
		fromDocument() {
			const metas = [
				document.querySelector('meta[name="description"]'),
				document.querySelector('meta[property="og:description"]')
			];
			for (const meta of metas) {
				const n = this.parse(meta?.content);
				if (n !== null) return n;
			}
			return this.parse(document.querySelector("main header, header")?.textContent || "");
		},
		fetch(url) {
			const target = Utils.normalizeAlbumUrl(url);
			if (!target) return Promise.reject(new Error("invalid album url"));
			if (typeof GM_xmlhttpRequest !== "function") return Promise.reject(new Error("GM_xmlhttpRequest unavailable"));
			return new Promise((resolve, reject) => {
				GM_xmlhttpRequest({
					method: "GET",
					url: target,
					timeout: 20000,
					headers: { "Accept": "text/html,application/xhtml+xml" },
					onload: res => {
						if (res.status < 200 || res.status >= 300) {
							reject(new Error(`HTTP ${res.status}`));
							return;
						}
						const n = this.parse(res.responseText);
						if (n === null) reject(new Error("file count not found"));
						else resolve(n);
					},
					onerror: () => reject(new Error("network error")),
					ontimeout: () => reject(new Error("timeout"))
				});
			});
		}
	};

	const NavigationGuard = {
		installed: false,
		notify: null,
		install(notify) {
			if (typeof notify === "function") this.notify = notify;
			if (this.installed) return;
			this.installed = true;

			const blocked = url => {
				this.notify?.(`Blocked suspicious navigation: ${url}`, "error");
				warn("blocked suspicious navigation", url);
			};
			const isAllowed = url => !!url && Utils.isAllowedNavigationUrl(url);
			const fromOwnUi = e => {
				const path = typeof e.composedPath === "function" ? e.composedPath() : [];
				return path.some(node => node?.dataset?.bgv === "1");
			};
			const interactiveSelector = [
				"div", "a[href]", "button", "input", "select", "textarea",
				"label", "summary", "[role='button']", "[contenteditable='true']",
				"video", "audio"
			].join(",");
			const isInteractive = e => !!e.target?.closest?.(interactiveSelector);

			const nativeOpen = window.open;
			window.open = function (url, ...args) {
				const target = String(url || "");
				if (!isAllowed(target)) { blocked(target || "about:blank"); return null; }
				return nativeOpen.call(window, url, ...args);
			};

			const nativeAnchorClick = HTMLAnchorElement.prototype.click;
			HTMLAnchorElement.prototype.click = function () {
				if (this.dataset.bgvAllow === "1" || isAllowed(this.href)) {
					return nativeAnchorClick.call(this);
				}
				blocked(this.href);
				return undefined;
			};

			const stopUnsafeLink = e => {
				if (fromOwnUi(e)) return;
				const anchor = e.target?.closest?.("a[href]");
				if (anchor && anchor.dataset.bgvAllow !== "1" && !isAllowed(anchor.href)) {
					e.preventDefault(); e.stopImmediatePropagation();
					blocked(anchor.href); return true;
				}
				return false;
			};
			const stopEmptyBunkrTrap = e => {
				if (location.hostname !== "bunkr.cr" || fromOwnUi(e) || isInteractive(e)) return;
				e.stopImmediatePropagation();
			};
			const guardPointerStage = e => {
				if (stopUnsafeLink(e)) return;
				stopEmptyBunkrTrap(e);
			};
			const guardClickStage = e => {
				if (stopUnsafeLink(e)) return;
				if (location.hostname === "bunkr.cr" && !fromOwnUi(e) && !isInteractive(e)) {
					e.stopImmediatePropagation();
				}
			};

			["pointerdown", "mousedown", "mouseup", "pointerup", "touchstart", "touchend"].forEach(type => {
				window.addEventListener(type, guardPointerStage, true);
				document.addEventListener(type, guardPointerStage, true);
			});
			["click", "auxclick"].forEach(type => {
				window.addEventListener(type, guardClickStage, true);
				document.addEventListener(type, guardClickStage, true);
			});
			document.addEventListener("submit", e => {
				const form = e.target;
				if (!(form instanceof HTMLFormElement)) return;
				const action = form.action || location.href;
				if (isAllowed(action)) return;
				e.preventDefault(); e.stopImmediatePropagation();
				blocked(action);
			}, true);
		}
	};
	NavigationGuard.install();

	class FavoritesStore {
		async list() {
			const v = await Store.get(STORE_KEYS.favorites, []);
			return Array.isArray(v) ? v : [];
		}
		async save(list) { await Store.set(STORE_KEYS.favorites, list); }
		async isSaved(url) {
			const key = Utils.albumKey(url);
			return (await this.list()).some(item => item.key === key);
		}
		async toggle(album) {
			const list = await this.list();
			const n = Utils.normalizeFavorite(album);
			if (!n) throw new Error("Only https://bunkr.cr/a/... albums can be saved");
			const idx = list.findIndex(i => i.key === n.key);
			if (idx >= 0) { list.splice(idx, 1); await this.save(list); return false; }
			list.unshift(n); await this.save(list); return true;
		}
		async remove(url) {
			const key = Utils.albumKey(url);
			await this.save((await this.list()).filter(i => i.key !== key));
		}
		// Dateianzahl eines gespeicherten Albums setzen (null = unbekannt).
		async setCount(url, fileCount) {
			const key = Utils.albumKey(url);
			const list = await this.list();
			const item = list.find(i => i.key === key);
			if (!item) return { found: false, changed: false, fileCount: null };
			const prev = Number.isFinite(item.fileCount) ? item.fileCount : null;
			const next = Number.isFinite(fileCount) && fileCount >= 0 ? Math.floor(fileCount) : null;
			item.fileCount = next;
			item.countCheckedAt = new Date().toISOString();
			await this.save(list);
			return { found: true, changed: prev !== next, fileCount: next };
		}
	}

	class App {
		constructor() {
			this.favorites = new FavoritesStore();
			this.toastEl = null;
			this.panel   = null;
			this.lastUrl = "";
			this.mutationObserver = null;
			this.toastTimer = 0;
			this.mainBtn = null;
			this._favPanelEscape = null;
			this._favPanelOutsideClick = null;
		}

		async start() {
			this.installNavigationGuard();
			this.mountUi();
			this.patchHistory();
			this.observeDom();
			await this.scan();
			// Wichtig: Header wird oft erst nach dem ersten Frame gerendert (SPA).
			// Bis zu 6s warten und erneut injizieren, wenn das Markup auftaucht.
			await this.ensureIntegratedControls(6000);
			if (Utils.isBalbums()) await this.scanBalbumsCards();
			// Gespeichertes Album geöffnet? Anzahl gegenprüfen (steht im DOM, kein Request).
			if (Utils.isBunkrAlbumUrl()) await this.syncCurrentAlbumCount();
		}

		installNavigationGuard() {
			NavigationGuard.install((message, tone) => this.toast(message, tone));
		}

		// CSS einmalig + Toast/Panel-Container direkt im DOM (kein Shadow).
		mountUi() {
			if (!document.getElementById("bgv-style")) {
				const style = document.createElement("style");
				style.id = "bgv-style";
				style.dataset.bgv = "1";
				style.textContent = this.css();
				(document.head || document.documentElement).appendChild(style);
			}
			if (!document.getElementById("bgv-toast")) {
				const toast = document.createElement("div");
				toast.id = "bgv-toast";
				toast.className = "bgv-toast";
				toast.dataset.bgv = "1";
				toast.hidden = true;
				document.body.appendChild(toast);
				this.toastEl = toast;
			}
			if (!document.getElementById("bgv-panel-root")) {
				const panel = document.createElement("div");
				panel.id = "bgv-panel-root";
				panel.dataset.bgv = "1";
				document.body.appendChild(panel);
				this.panel = panel;
			}
		}

		patchHistory() {
			const fire = () => setTimeout(() => window.dispatchEvent(new Event("bgv:locationchange")), 50);
			for (const name of ["pushState", "replaceState"]) {
				const original = history[name];
				history[name] = function (...args) {
					const v = original.apply(this, args);
					fire();
					return v;
				};
			}
			window.addEventListener("popstate", fire);
			window.addEventListener("bgv:locationchange", () => this.scan());
		}

		// Beobachtet DOM-Mutationen, ignoriert eigene, re-scannt bei relevanten Änderungen.
		observeDom() {
			const onMutate = Utils.debounce(() => {
				this.scan();
				this.injectHeaderMainBtn();
			}, 400);

			const isOurs = node => {
				if (!node || node.nodeType !== 1) return true;
				if (node.id === "bgv-style") return true;
				if (node.dataset?.bgv === "1") return true;
				return typeof node.closest === "function" && !!node.closest('[data-bgv="1"], #bgv-style');
			};
			const isOwnMutation = m =>
			m.type === "childList"
			&& [...m.addedNodes].every(isOurs)
			&& [...m.removedNodes].every(isOurs);

			this.mutationObserver = new MutationObserver(mutations => {
				if (mutations.length && mutations.every(isOwnMutation)) return;
				// Header kann von der SPA ohne URL-Wechsel ersetzt werden -> immer re-injizieren.
				onMutate();
			});
			this.mutationObserver.observe(document.documentElement, { childList: true, subtree: true });
		}

		async scan() {
			if (!document.body) return;
			this.lastUrl = location.href;
			this.removeIntegratedControls();
			await this.renderIntegratedControls();
			if (Utils.isBalbums()) await this.scanBalbumsCards();
		}

		// Slot-Spans (Heart-Button Wrapper) entfernen – Haupt-Button bleibt stehen.
		removeIntegratedControls() {
			document.querySelectorAll(
				'.bgv-album-actions-slot[data-bgv="1"], .bgv-album-title-slot[data-bgv="1"]'
			).forEach(el => el.remove());
		}

		// Wartet aktiv darauf, dass das Header-Markup existiert und injiziert.
		ensureIntegratedControls(maxWaitMs = 6000) {
			return new Promise(resolve => {
				const deadline = Date.now() + maxWaitMs;
				const tryOnce = (final) => {
					this.injectHeaderMainBtn();
					if (Utils.isBunkrAlbumUrl()) this.findOrCreateSlot("heart");
					const haveHeader = !!this.mainBtn;
					if (final && !haveHeader) this.injectFallbackBar();
					return haveHeader;
				};
				if (tryOnce(false)) return resolve();

				let observer;
				const cleanup = () => {
					if (observer) observer.disconnect();
					tryOnce(true);
					resolve();
				};
				observer = new MutationObserver(() => {
					if (tryOnce(false) || Date.now() > deadline) cleanup();
				});
				observer.observe(document.documentElement, { childList: true, subtree: true });
				setTimeout(cleanup, maxWaitMs);
			});
		}

		// Setzt den Favoriten-Button in den balbums/bunkr-Header (bevorzugt vor btn-mode).
		injectHeaderMainBtn() {
			if (!Utils.isOurHostname()) return false;

			const container = findHeaderTarget();
			if (!container) return false;

			// Schon vorhanden? Nur aria-expanded angleichen.
			let btn = container.querySelector(':scope button.bgv-main-btn[data-bgv="1"]');
			if (!btn) {
				btn = document.createElement("button");
				btn.className = "bgv-main-btn";
				btn.type = "button";
				btn.dataset.action = "favorites-panel";
				btn.dataset.bgv = "1";
				btn.textContent = "Favorites";
				btn.setAttribute("aria-haspopup", "dialog");
				btn.setAttribute("aria-expanded", "false");
				btn.addEventListener("click", () => this.openFavoritesPanel());

				// v2.1: direkt vor die Theme-Swatches setzen; auf bunkr weiterhin vor
				// btn-mode, sonst ans Ende der Header-Gruppe.
				const anchor =
					  container.querySelector(':scope > #theme-switcher, :scope > button.btn-mode, :scope button.btn-mode')
				|| document.querySelector(CONFIG.selectors.balbums.headerThemeBtn);
				if (anchor && anchor.parentElement) anchor.parentElement.insertBefore(btn, anchor);
				else container.appendChild(btn);
			}
			this.mainBtn = btn;
			return true;
		}

		// Sichtbarer Notnagel oben rechts, falls gar kein Header passt.
		injectFallbackBar() {
			if (document.getElementById("bgv-fallback-bar")) return;
			const bar = document.createElement("div");
			bar.id = "bgv-fallback-bar";
			bar.className = "bgv-fallback-bar";
			bar.dataset.bgv = "1";

			const btn = document.createElement("button");
			btn.className = "bgv-main-btn";
			btn.type = "button";
			btn.dataset.action = "favorites-panel";
			btn.dataset.bgv = "1";
			btn.textContent = "Favorites";
			btn.setAttribute("aria-haspopup", "dialog");
			btn.setAttribute("aria-expanded", "false");
			btn.addEventListener("click", () => this.openFavoritesPanel());

			bar.appendChild(btn);
			document.body.appendChild(bar);
			this.mainBtn = btn;
		}

		findOrCreateSlot(kind) {
			// ---- Bunkr Album-Seite: Heart in die Action-Leiste in <main> ----
			if (Utils.isBunkrAlbumUrl() && kind === "heart") {
				const target = document.querySelector(CONFIG.selectors.bunkr.albumActionsBar);
				if (target) {
					let slot = target.querySelector(':scope > .bgv-album-actions-slot[data-bgv="1"]');
					if (!slot) {
						slot = document.createElement("span");
						slot.className = "bgv-album-actions-slot";
						slot.dataset.bgv = "1";
						slot.style.display = "inline-flex";
						slot.style.alignItems = "center";
						slot.style.marginLeft = "4px";
						target.appendChild(slot);
					}
					return slot;
				}
				// Fallback: neben <h1>
				const h1 = document.querySelector(CONFIG.selectors.bunkr.albumTitle);
				if (h1) {
					const parent = h1.parentElement || h1;
					let slot = parent.querySelector(':scope > .bgv-album-title-slot[data-bgv="1"]');
					if (!slot) {
						slot = document.createElement("span");
						slot.className = "bgv-album-title-slot";
						slot.dataset.bgv = "1";
						slot.style.display = "inline-flex";
						slot.style.alignItems = "center";
						slot.style.marginLeft = "10px";
						slot.style.verticalAlign = "middle";
						parent.appendChild(slot);
					}
					return slot;
				}
				return null;
			}
			// Header-Slot läuft über injectHeaderMainBtn() – hier nichts.
			return null;
		}

		async renderIntegratedControls() {
			// ---- Heart-Button: Bunkr Album-Seite ----
			if (Utils.isBunkrAlbumUrl()) {
				const slot = this.findOrCreateSlot("heart");
				if (slot) {
					const saved = await this.favorites.isSaved(location.href);
					const existing = slot.querySelector('[data-action="favorite"]');
					if (existing) {
						const next = saved ? "1" : "0";
						if (existing.dataset.saved !== next) {
							existing.dataset.saved = next;
							const label = saved ? "Remove from Favorites" : "Add to Favorites";
							existing.title = label;
							existing.setAttribute("aria-label", label);
							Icons.set(existing, saved ? "heartFilled" : "heart");
						}
					} else {
						const btn = document.createElement("button");
						btn.type = "button";
						btn.className = "bgv-heart-btn";
						btn.dataset.action = "favorite";
						btn.dataset.bgv = "1";
						btn.dataset.saved = saved ? "1" : "0";
						const label = saved ? "Remove from Favorites" : "Add to Favorites";
						btn.title = label;
						btn.setAttribute("aria-label", label);
						btn.innerHTML = Icons.svg(saved ? "heartFilled" : "heart");
						btn.addEventListener("click", async () => {
							try {
								const nowSaved = await this.toggleCurrentAlbum();
								this.toast(nowSaved ? "Added to favorites." : "Removed from favorites.");
								await this.renderIntegratedControls();
							} catch (err) {
								this.toast(`Favorite failed: ${err.message}`, "error");
							}
						});
						slot.appendChild(btn);
					}
				}
			}

			// ---- Favorites-Button: Bunkr Home + Balbums (idempotent) ----
			const showHeaderBtn =
				  (location.hostname === "bunkr.cr" && !Utils.isBunkrAlbumUrl())
			|| Utils.isBalbums();
			if (showHeaderBtn) this.injectHeaderMainBtn();
		}

		setMainBtnOpen(open) {
			const btn = this.mainBtn;
			if (!btn) return;
			btn.setAttribute("aria-expanded", open ? "true" : "false");
			btn.classList.toggle("is-open", !!open);
		}

		currentAlbumData() {
			const s = CONFIG.selectors.bunkr;
			const title = document.querySelector(s.albumTitle)?.textContent?.trim()
			|| document.title.replace(/\s*\|\s*Bunkr\s*$/i, "")
			|| "Bunkr album";
			const cover = document.querySelector(s.albumCover)?.content || "";
			return {
				title, url: location.href, cover, source: "bunkr.cr",
				fileCount: CountService.fromDocument(),
				countCheckedAt: new Date().toISOString()
			};
		}
		async toggleCurrentAlbum() { return this.favorites.toggle(this.currentAlbumData()); }

		// Beim Öffnen eines gespeicherten Albums die Anzahl gegenprüfen und ggf. updaten.
		async syncCurrentAlbumCount() {
			try {
				const key = Utils.albumKey(location.href);
				if (!(await this.favorites.list()).some(i => i.key === key)) return;
				const n = CountService.fromDocument();
				if (n === null) return;
				const res = await this.favorites.setCount(location.href, n);
				if (res.changed) this.toast(`Files updated: ${n}`);
			} catch (err) { warn("count sync failed", err); }
		}

		// Nach dem Speichern eines balbums-Albums die Gesamtzahl nachziehen.
		async refreshFavoriteCount(url) {
			const n = await CountService.fetch(url);
			await this.favorites.setCount(url, n);
			return n;
		}

		async scanBalbumsCards() {
			const cards = [...document.querySelectorAll(CONFIG.selectors.balbums.albumCard)]
			.filter(a => /https:\/\/bunkr\.cr\/a\//i.test(a.href));
			if (!cards.length) return;
			const savedKeys = new Set((await this.favorites.list()).map(i => i.key));

			for (const card of cards) {
				if (card.dataset.bgvFavReady === "1") continue;
				card.dataset.bgvFavReady = "1";
				if (getComputedStyle(card).position === "static") card.style.position = "relative";

				const btn = document.createElement("button");
				btn.type = "button";
				btn.className = "bgv-card-fav";
				btn.dataset.bgv = "1";
				const key = Utils.albumKey(card.href);
				const isSaved = savedKeys.has(key);
				Icons.set(btn, isSaved ? "heartFilled" : "heart");
				btn.title = isSaved ? "Remove from Favorites" : "Add to Favorites";
				btn.dataset.saved = isSaved ? "1" : "0";

				btn.addEventListener("click", async e => {
					e.preventDefault(); e.stopPropagation();
					const title = card.querySelector(CONFIG.selectors.balbums.albumTitle)?.textContent?.trim()
					|| card.querySelector("img[alt]")?.alt
					|| card.textContent.trim().replace(/\s+/g, " ").slice(0, 120)
					|| "Bunkr album";
					const cover = card.querySelector(CONFIG.selectors.balbums.albumCover)?.src || "";
					try {
						const saved = await this.favorites.toggle({ title, url: card.href, cover, source: "balbums.st" });
						if (saved) {
							savedKeys.add(key);
							// Gesamtzahl nachziehen (balbums.st -> bunkr.cr ist cross-origin).
							this.refreshFavoriteCount(card.href).catch(err => warn("file count failed", err));
						} else savedKeys.delete(key);
						Icons.set(btn, saved ? "heartFilled" : "heart");
						btn.title = saved ? "Remove from Favorites" : "Add to Favorites";
						btn.dataset.saved = saved ? "1" : "0";
						this.toast(saved ? "Added to favorites." : "Removed from favorites.");
					} catch (err) {
						this.toast(`Favorite failed: ${err.message}`, "error");
					}
				});
				card.appendChild(btn);
			}
		}

		async openFavoritesPanel() {
			this.closeFavoritesPanel();
			this.panel.innerHTML = `
        <section class="bgv-panel" role="dialog" aria-label="Favorites">
          <header class="bgv-panel-head">
            <strong class="bgv-panel-title">Favorites</strong>
            <input class="bgv-input" data-role="fav-search" type="search" placeholder="Search title">
            <select class="bgv-select" data-role="fav-sort">
              <option value="addedAt">Date added</option>
              <option value="title">Title</option>
              <option value="source">Source</option>
            </select>
            <button class="bgv-btn" data-role="fav-random" type="button" title="Liste zufällig mischen">[RANDOM]</button>
            <button class="bgv-btn" data-role="fav-files" type="button" title="Nach Dateianzahl sortieren (viele zuerst)">FILES &darr;</button>
            ${DEBUG ? '<button class="bgv-btn" data-role="fav-check-all" type="button" title="Debug: alle Alben nacheinander pr\u00fcfen">Check all</button>' : ""}
            <button class="bgv-btn bgv-danger" data-role="fav-close" type="button">Close</button>
          </header>
          <div class="bgv-fav-list" data-role="fav-list"></div>
        </section>
      `;

			// null = Sortierung aus dem Select, sonst die zuletzt per Button gewählte.
			let order = null;
			const shuffleKeys = list => {
				const keys = list.map(i => i.key);
				for (let i = keys.length - 1; i > 0; i--) {
					const j = Math.floor(Math.random() * (i + 1));
					[keys[i], keys[j]] = [keys[j], keys[i]];
				}
				return keys;
			};
			const applyOrder = list => {
				if (!order) return list;
				const pos = new Map(order.map((k, i) => [k, i]));
				const at = item => (pos.has(item.key) ? pos.get(item.key) : Number.MAX_SAFE_INTEGER);
				return list.sort((a, b) => at(a) - at(b));
			};
			const filesOf = item => (Number.isFinite(item.fileCount) ? item.fileCount : -1);

			const render = async action => {
				const q = this.panel.querySelector('[data-role="fav-search"]').value.toLowerCase().trim();
				const sort = this.panel.querySelector('[data-role="fav-sort"]').value;
				const items = (await this.favorites.list()).filter(item => !q || item.title.toLowerCase().includes(q));

				const bySelect = (a, b) => {
					if (sort === "addedAt") return String(b.addedAt).localeCompare(String(a.addedAt));
					return String(a[sort] || "").localeCompare(String(b[sort] || ""));
				};

				if (action === "random") {
					// Erst die aktuelle Ansicht herstellen, dann daraus neu mischen –
					// so liefert jeder Klick garantiert eine andere Reihenfolge.
					if (order) applyOrder(items); else items.sort(bySelect);
					order = shuffleKeys(items);
					applyOrder(items);
				} else if (action === "files") {
					order = null;
					items.sort((a, b) => filesOf(b) - filesOf(a));
				} else if (order) applyOrder(items);
				else items.sort(bySelect);

				this.panel.querySelector('[data-role="fav-list"]').innerHTML = items.length ? items.map(item => `
          <article class="bgv-fav-item">
            <img src="${Utils.safeAttrUrl(item.cover)}" alt="">
            <div>
              <div class="bgv-fav-title">${Utils.escapeHtml(item.title)}</div>
              <div class="bgv-meta"><span class="bgv-files">${Number.isFinite(item.fileCount) ? Utils.escapeHtml(item.fileCount.toLocaleString()) + " files" : "? files"}</span> · ${Utils.escapeHtml(item.source)} · ${Utils.escapeHtml(new Date(item.addedAt).toLocaleString())}</div>
              <a href="${Utils.safeAttrUrl(item.url)}" target="_blank" rel="noopener">${Utils.escapeHtml(item.url)}</a>
            </div>
            <div class="bgv-fav-actions">
              <button class="bgv-btn" data-count="${Utils.attr(item.url)}" type="button" title="Dateianzahl jetzt prüfen">Manuell</button>
              <button class="bgv-btn bgv-danger" data-remove="${Utils.attr(item.url)}" type="button">Remove</button>
            </div>
          </article>
        `).join("") : `<div class="bgv-empty">No favorites yet.</div>`;

				this.panel.querySelectorAll("[data-remove]").forEach(btn => {
					btn.addEventListener("click", async () => {
						await this.favorites.remove(btn.dataset.remove);
						await render();
						await this.renderIntegratedControls();
					});
				});

				// Manuell: Anzahl genau dieses Albums neu holen.
				this.panel.querySelectorAll("[data-count]").forEach(btn => {
					btn.addEventListener("click", async () => {
						const url = btn.dataset.count;
						btn.disabled = true;
						btn.textContent = "…";
						try {
							const n = await CountService.fetch(url);
							const res = await this.favorites.setCount(url, n);
							this.toast(res.changed ? `Files updated: ${n}` : `Files unchanged: ${n}`);
							await render();
						} catch (err) {
							btn.disabled = false;
							btn.textContent = "Manuell";
							this.toast(`Count failed: ${err.message}`, "error");
						}
					});
				});
			};

			this.panel.querySelector('[data-role="fav-close"]').addEventListener("click", () => this.closeFavoritesPanel());
			this.panel.querySelector('[data-role="fav-search"]').addEventListener("input", () => render());
			this.panel.querySelector('[data-role="fav-sort"]').addEventListener("change", () => { order = null; render(); });
			this.panel.querySelector('[data-role="fav-random"]').addEventListener("click", () => render("random"));
			this.panel.querySelector('[data-role="fav-files"]').addEventListener("click", () => render("files"));

			// Debug: alle Alben nacheinander prüfen (nur vorhanden, wenn DEBUG = true).
			this.panel.querySelector('[data-role="fav-check-all"]')?.addEventListener("click", async event => {
				const btn = event.currentTarget;
				const items = await this.favorites.list();
				if (!items.length) { this.toast("No favorites to check."); return; }

				btn.disabled = true;
				let done = 0, updated = 0, failed = 0;
				for (const item of items) {
					if (!this.panel.children.length) return; // Panel zwischenzeitlich geschlossen
					btn.textContent = `Check all ${done + 1}/${items.length}`;
					try {
						const n = await CountService.fetch(item.url);
						const res = await this.favorites.setCount(item.url, n);
						if (res.changed) updated++;
					} catch (err) {
						failed++;
						warn("count failed", item.url, err.message);
					}
					done++;
					await Utils.sleep(300); // bunkr nicht fluten
				}

				this.toast(`Checked ${done} albums · ${updated} updated` + (failed ? ` · ${failed} failed` : ""));
				if (this.panel.children.length) {
					btn.disabled = false;
					btn.textContent = "Check all";
					await render();
				}
			});

			this._favPanelEscape = e => {
				if (this.panel.children.length === 0) return;
				if (e.key !== "Escape") return;
				e.preventDefault(); e.stopImmediatePropagation();
				this.closeFavoritesPanel();
			};
			document.addEventListener("keydown", this._favPanelEscape, true);

			this._favPanelOutsideClick = e => {
				if (this.panel.children.length === 0) return;
				const path = typeof e.composedPath === "function" ? e.composedPath() : [];
				const inside = path.some(n => n?.classList?.contains?.("bgv-panel"));
				if (!inside) this.closeFavoritesPanel();
			};
			window.addEventListener("click", this._favPanelOutsideClick, true);
			window.addEventListener("auxclick", this._favPanelOutsideClick, true);

			this.setMainBtnOpen(true);
			await render();
		}

		closeFavoritesPanel() {
			this.setMainBtnOpen(false);
			if (this._favPanelEscape) {
				document.removeEventListener("keydown", this._favPanelEscape, true);
				this._favPanelEscape = null;
			}
			if (this._favPanelOutsideClick) {
				window.removeEventListener("click", this._favPanelOutsideClick, true);
				window.removeEventListener("auxclick", this._favPanelOutsideClick, true);
				this._favPanelOutsideClick = null;
			}
			this.panel.innerHTML = "";
		}

		toast(message, tone = "info") {
			if (!this.toastEl) return;
			clearTimeout(this.toastTimer);
			this.toastEl.textContent = message;
			this.toastEl.dataset.tone = tone;
			this.toastEl.hidden = false;
			this.toastTimer = setTimeout(() => { this.toastEl.hidden = true; }, tone === "error" ? 5200 : 2800);
		}

		css() {
			return `
        .bgv-icon {
          width: 18px; height: 18px;
          display: block;
          fill: none; stroke: currentColor;
          stroke-width: 2; stroke-linecap: round; stroke-linejoin: round;
          pointer-events: none;
        }
        .bgv-heart-btn .bgv-icon { width: 22px; height: 22px; }

        /* Heart-Slot in Bunkr Albumseiten (Wrapper-span). */
        .bgv-album-actions-slot,
        .bgv-album-title-slot {
          display: inline-flex;
          align-items: center;
          vertical-align: middle;
        }
        .bgv-album-actions-slot { margin-left: 4px; }
        .bgv-album-title-slot  { margin-left: 10px; }

        /* ---- Favoriten-Button (Akzentfarbe des Themes, offen = Fläche + Ring) ---- */
        button.bgv-main-btn,
        .bgv-main-btn {
          background-color: var(--accent, #d4ff3a) !important;
          color: var(--accent-fg, #000000) !important;
          border: 1px solid var(--accent, #d4ff3a) !important;
          border-radius: 8px !important;
          padding: 6px 10px !important;
          min-height: 32px !important;
          font: 700 12px/1.2 system-ui, -apple-system, "Segoe UI", sans-serif !important;
          cursor: pointer !important;
          box-shadow: 0 6px 18px rgba(0, 0, 0, .25) !important;
          outline: none !important;
          appearance: none !important;
          -webkit-appearance: none !important;
          text-decoration: none !important;
          transition: background-color .15s ease, color .15s ease, border-color .15s ease, box-shadow .15s ease;
          letter-spacing: .01em;
          flex: 0 0 auto;
          margin: 0;
          position: static;
          white-space: nowrap;
        }
        .bgv-main-btn:hover { filter: brightness(1.04); }
        .bgv-main-btn:focus-visible {
          outline: 2px solid var(--accent, #d4ff3a) !important;
          outline-offset: 2px;
        }
        .bgv-main-btn[aria-expanded="true"],
        .bgv-main-btn.is-open {
          background-color: var(--bg-elev, #1a1a1a) !important;
          color: var(--text, #ffffff) !important;
          border-color: var(--accent, #d4ff3a) !important;
          box-shadow: inset 0 0 0 2px var(--accent, #d4ff3a), 0 6px 18px rgba(0,0,0,.35) !important;
        }
        .bgv-main-btn[aria-expanded="true"]:hover,
        .bgv-main-btn.is-open:hover { filter: brightness(1.15); }

        /* ---- Heart-Button in Bunkr Albumseiten ---- */
        .bgv-heart-btn {
          width: 40px;
          padding: 5px;
          border-radius: 999px !important;
          background-color: var(--card, #0f0f12) !important;
          color: var(--text, #ffffff) !important;
          border: 1px solid var(--border, rgba(255,255,255,.18)) !important;
          font: 800 25px/1 system-ui, sans-serif !important;
          cursor: pointer !important;
          display: inline-grid; place-items: center;
          outline: none !important;
          -webkit-appearance: none !important; appearance: none !important;
        }
        .bgv-heart-btn[data-saved="1"] {
          background-color: #ff3b69 !important;
          border-color: #ff3b69 !important;
        }
        .bgv-heart-btn:focus-visible { outline: 2px solid var(--text, #fff); outline-offset: 2px; }

        /* ---- Heart-Button auf Balbums-Karten ---- */
        .bgv-card-fav {
          position: absolute !important;
          right: 10px !important; top: 10px !important;
          z-index: 20 !important;
          border: 0 !important;
          width: 36px !important; height: 36px !important;
          border-radius: 999px !important;
          padding: 0 !important;
          font: 700 23px/1 system-ui, sans-serif !important;
          background-color: var(--card, #0a0a0c) !important;
          color: var(--text, #fff) !important;
          cursor: pointer !important;
          box-shadow: 0 8px 24px rgba(0,0,0,.32) !important;
        }
        .bgv-card-fav[data-saved="1"] { background-color: #ff3b69 !important; color: #fff !important; }
        .bgv-card-fav .bgv-icon { width: 20px !important; height: 20px !important; margin: 8px !important; display: block !important; }

        /* ---- Toast ---- */
        .bgv-toast {
          position: fixed;
          z-index: 2147483647;
          left: 50%; top: max(16px, env(safe-area-inset-top));
          transform: translateX(-50%);
          max-width: min(520px, calc(100vw - 24px));
          padding: 10px 14px;
          border-radius: 8px;
          background-color: var(--bg-elev, #16161a);
          color: var(--text, #fff);
          border: 1px solid var(--border, rgba(255,255,255,.16));
          box-shadow: 0 18px 60px rgba(0,0,0,.32);
          font: 700 13px/1.35 system-ui, sans-serif;
          text-align: center;
          overflow-wrap: anywhere;
        }
        .bgv-toast[data-tone="error"] { background-color: rgba(127,29,29,.96); border-color: rgba(248,113,113,.44); }
        .bgv-toast[hidden] { display: none; }

        /* ---- Panel-Buttons (Export, Import, Close, Remove) ---- */
        .bgv-btn {
          background-color: var(--input-bg, #181a1b) !important;
          color: var(--text, #dddad6) !important;
          border-top-color: rgba(48, 52, 54, 0.16) !important;
          border-right-color: rgba(48, 52, 54, 0.16) !important;
          border-bottom-color: rgba(48, 52, 54, 0.16) !important;
          border-left-color: rgba(48, 52, 54, 0.16) !important;
          border: 1px solid var(--border, rgba(255,255,255,.16)) !important;
          border: 1px solid var(--border, rgba(255,255,255,.16)) !important;
          border-radius: 8px !important;
          padding: 8px 12px !important;
          min-height: 36px !important;
          font: 600 13px/1.2 system-ui, sans-serif !important;
          cursor: pointer !important;
          display: inline-flex; align-items: center; justify-content: center; gap: 6px;
          text-decoration: none !important;
          -webkit-appearance: none !important; appearance: none !important;
        }
        .bgv-btn:hover { filter: brightness(.96); }
        .bgv-btn[disabled] { opacity: .6; cursor: progress; }
        .bgv-fav-actions { display: flex; align-items: center; justify-content: flex-end; gap: 8px; flex-wrap: wrap; }
        .bgv-files { color: var(--accent, #a78bfa); font-weight: 700; }
        .bgv-danger { background-color: #ef4444 !important; color: #fff !important; border-color: #ef4444 !important; }
        .bgv-input,
        .bgv-select {
          background-color: var(--input-bg, #181a1b) !important;
          color: var(--text, #dddad6) !important;
          border-top-color: rgba(48, 52, 54, 0.16) !important;
          border-right-color: rgba(48, 52, 54, 0.16) !important;
          border-bottom-color: rgba(48, 52, 54, 0.16) !important;
          border-left-color: rgba(48, 52, 54, 0.16) !important;
          border: 1px solid var(--border, rgba(255,255,255,.16)) !important;
          border-radius: 8px !important;
          padding: 8px 12px !important;
          min-height: 36px !important;
          font: 600 13px/1.2 system-ui, sans-serif !important;
          -webkit-appearance: none !important; appearance: none !important;
        }
        .bgv-input  { min-width: 180px; font-weight: 500; }
        .bgv-select { font-weight: 600; }

        /* ---- Panel-Container + Inhalt ---- */
        .bgv-panel {
          position: fixed;
          z-index: 2147483647;
          inset: 5vh 5vw;
          background-color: var(--card, #121216);
          color: var(--text, #ffffff);
          border: 1px solid var(--border, rgba(255,255,255,.14));
          border-radius: 10px;
          box-shadow: 0 30px 80px rgba(0,0,0,.55);
          display: grid;
          grid-template-rows: auto 1fr;
          overflow: hidden;
        }
        .bgv-panel-head {
          min-height: 56px;
          display: flex; align-items: center; gap: 8px;
          padding: 10px;
          background-color: var(--bg-elev, #0c0c10);
          color: var(--text, #fff);
          border-bottom: 1px solid var(--border, rgba(255,255,255,.12));
          backdrop-filter: blur(14px);
          flex-wrap: wrap;
        }
        .bgv-panel-title { color: var(--text, #fff); font: 800 14px/1 system-ui, sans-serif; padding: 0 4px 0 2px; }
        .bgv-empty {
          color: var(--muted, rgba(255,255,255,.75));
          font: 600 15px system-ui, sans-serif;
          text-align: center;
          padding: 24px;
          background-color: var(--card, #14141a);
        }
        .bgv-fav-list { overflow: auto; padding: 12px; display: grid; gap: 10px; background-color: var(--card, #14141a); }
        .bgv-fav-item {
          display: grid;
          grid-template-columns: 92px minmax(0,1fr) auto;
          gap: 12px; align-items: center;
          padding: 10px;
          border-radius: 8px;
          border: 1px solid var(--border, rgba(255,255,255,.12));
          background-color: var(--bg-elev, #1e1e24);
          color: var(--text, #fff);
        }
        .bgv-fav-item img {
          width: 92px; aspect-ratio: 4 / 3;
          object-fit: cover; border-radius: 6px;
          background-color: var(--border, rgba(255,255,255,.12));
        }
        .bgv-fav-title { font: 700 14px/1.25 system-ui, sans-serif; margin-bottom: 4px; color: var(--text, #fff); }
        .bgv-fav-item a { color: var(--accent, #a78bfa); overflow-wrap: anywhere; font: 500 12px system-ui, sans-serif; padding: 56px 1250px 18px 0px; }
        .bgv-meta {
          display: flex; gap: 10px; flex-wrap: wrap;
          color: var(--muted, rgba(255,255,255,.72));
          font: 500 12px/1.3 system-ui, sans-serif;
        }

        /* Vom User explizit gewünscht: button innerhalb von a innerhalb article ausblenden. */
        #bgv-panel-root > section > div > article > div > a > button {
          display: none;
        }

        /* ---- Notnagel-Fallback (sichtbar nur wenn Header-Injection komplett scheitert) ---- */
        .bgv-fallback-bar {
          position: fixed;
          z-index: 2147483646;
          top: max(8px, env(safe-area-inset-top));
          right: max(8px, env(safe-area-inset-right));
          display: inline-flex;
          gap: 8px;
          background-color: var(--card, #121216);
          padding: 6px;
          border-radius: 10px;
          border: 1px solid var(--border, rgba(255,255,255,.12));
          box-shadow: 0 8px 24px rgba(0,0,0,.35);
        }

        @media (max-width: 720px) {
          .bgv-album-actions-slot { margin-left: 4px; }
          .bgv-main-btn { padding: 8px 10px !important; }
          .bgv-panel    { inset: 2vh 2vw; }
          .bgv-fav-item { grid-template-columns: 72px minmax(0,1fr); }
          .bgv-fav-actions { grid-column: 1 / -1; justify-content: flex-start; }
        }
      `;
		}
	}

	const app = new App();
	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", () => app.start(), { once: true });
	} else {
		app.start();
	}
})();