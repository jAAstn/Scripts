// ==UserScript==
// @name         Rule34Video - Ultimate Optimizer
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      4.5.3
// @description  Vereint: Auto-Login, Ads-Remover, Futa-Filter, HD-Filter, Autopager (Infinite Scroll), Skip-Fix, integriertes CSS (Stylus Ersatz), IDM-Download-Integration, Download-Buttons (1080p/720p) mit Auto-Favorit beim Download & Volume-Number, Fancybox-Key-Nav-Block (←/J/→/K), Popup-Autoplay-Guard & Favoriten-Toggle im Fancybox-Popup.
// @match        https://rule34video.com/*
// @match        https://www.rule34video.com/*
// @icon         https://rule34video.com/favicon.ico
// @run-at       document-start
// @grant        unsafeWindow
// @grant        GM_addStyle
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(function() {
	'use strict';

	// =================================================================================
	// FIX für Error-Spam wegen Fullscreen
	// =================================================================================
	window.addEventListener('error', function(e) {
		// Unterdrückt den Flowplayer-Fehler auf Seiten wie Rule34Video
		if (e.message && e.message.includes("Cannot read properties of undefined (reading 'trigger')")) {
			e.preventDefault();
			e.stopPropagation();
			return false;
		}
	}, true);

	// ==========================================
	// ⚙️ KONFIGURATION
	// ==========================================
	const CONFIG = {
		login: {
			username: "ashbndjahsdikasn@outlook.de",
			password: "Sommer123"
		},
		filters: {
			hdOnly: false,        // true  = nur Videos mit HD-Badge anzeigen (Client-Filter auf Karten)
			futaFilter: 'hide',   // 'all' = alles zeigen | 'hide' = Futa ausblenden | 'only' = nur Futa zeigen
			autoHdParam: true     // true  = Listing-Seiten automatisch mit ?is_hd=2 (Full HD 1080p+) aufrufen
		},
		autopager: {
			enabled: false         // Infinite Scroll (automatisches Nachladen der nächsten Seite)
		},
		popup: {
			forceAutoplayOff: true,  // Autoplay-Schalter (.rd-pop-auto) im Fancybox-Popup erzwingen AUS
			hideKeyHint: true,       // Tote Keyboard-Hinweise (←/J/→/K) im Popup ausblenden
			arrowSeekStep: 5         // Sekunden pro Pfeiltaste im Popup: ← = zurück, → = vor
		},
		player: {
			volumeNumber: true       // Volume-Icon im Flowplayer durch Prozentzahl ersetzen (Klick bei 0% stellt 100% wieder her)
		},
		download: {
			favoriteOnDownload: true // true  = Klick auf gerenderten Download-Button fügt das Video automatisch den Favoriten hinzu
		}
	};

	// Sicherer Zugriff auf den echten Window-Kontext
	const win = typeof unsafeWindow !== 'undefined' ? unsafeWindow : window;

	// ==========================================
	// 🎭 MODUL: FULLSCREEN-SCROLL-FIX (NEU)
	// ==========================================
	let savedScrollY = 0;

	function initFullscreenFix() {
		// Wenn Fullscreen betreten wird: Scrollposition merken
		document.addEventListener('fullscreenchange', () => {
			if (document.fullscreenElement) {
				savedScrollY = window.scrollY;
			} else {
				// Wenn verlassen: Warte kurz und setze Position hart zurück,
				// um das Springen nach oben zu verhindern.
				setTimeout(() => {
					window.scrollTo(0, savedScrollY);
				}, 1);
			}
		});
	}

	// ==========================================
	// 🎨 MODUL 0: INTEGRIERTES CSS (STYLUS ERSATZ)
	// ==========================================
	// Body-Klassen brauchen das DOM und werden in init() gesetzt.
	function initPageClasses() {
		// Feste Body-Klasse setzen basierend auf dem echten Seiten-Laden.
		// Verhindert das Zerschießen des Layouts, wenn Fancybox die URL ändert.
		const path = window.location.pathname;
		if (path.startsWith('/models/')) document.body.classList.add('page-models');
		else if (path.startsWith('/members/')) document.body.classList.add('page-members');
		else if (path.startsWith('/my/')) document.body.classList.add('page-my');
		else if (path.startsWith('/video/')) document.body.classList.add('page-video');
	}

	let pageStyleEl = null;
	const PAGE_CSS_MARKER = '/* r34-optimizer-css */';

	// Eigenes <style> ans Ende von <head> verschieben: Die Seiten-CSS
	// (style.min.css, custom.css) werden erst nach der document-start-Injektion
	// geparst und würden sonst gleich spezifische Regeln gewinnen (Layout verschoben).
	function movePageStyleToEnd() {
		let el = pageStyleEl;
		if (!el || !el.isConnected) {
			el = Array.from(document.querySelectorAll('style')).find(s => (s.textContent || '').includes(PAGE_CSS_MARKER)) || null;
		}
		if (!el) return;
		pageStyleEl = el;
		const head = document.head || document.documentElement;
		if (head && head.lastElementChild !== el) head.appendChild(el);
	}

	// Alle Styles in EINEM GM_addStyle-Aufruf – top-level (document-start),
	// damit die Seite nicht kurz unstyled aufblitzt (FOUC).
	function injectPageCSS() {
		let css = `${PAGE_CSS_MARKER}
/* --- GLOBALE REGELN --- */
 .kt-player .fp-skip-indicator span {
     display: block;
     white-space: nowrap;
}
 .aside.order, .filter, .sidebar_pages .sidebar {
     width: 260px !important;
     margin: 0 10px 0 -250px !important;
}
 .content_general {
     margin-right: -120px !important;
}
 .fancybox-inner, .fancybox-outer, .fancybox-wrap {
     max-width: 200% !important;
     width: 1420px !important;
     height: auto !important;
}
.aside.member-sidebar {
    left: 0px;
    position: relative;
    margin: 0px !important;
    width: 1720px !important;
}
 .fancybox-wrap.fancybox-desktop.fancybox-type-ajax.fancybox-opened {
     top: 0px !important;
}
 .container {
     margin-left: 100px;
     width: 1600px;
     max-width: 1920px;
     position: relative;
     margin-right: 0px;
     padding-right: 0px;
     padding-left: 0px;
}
 .profile_wrap.profile_wrap_custom {
     left: 750px;
     position: relative;
}
 .popup.second {
     max-width: none !important;
}
/* --- MODELS & MEMBERS BASE --- */
 body.page-models .container, body.page-members .container {
    margin-left: 100px;
}
/* --- MEMBERS ONLY --- */
body.page-members .profile_wrap {
    scale: 0.9;
    left: 594px !important;
    top: 5px !important;
}
 body.page-members .videos_list {
    /* left: 115px !important; */
     width: 1720px !important;
     height: 375px !important;
}
/* --- VIDEO PAGE ONLY --- */
 body.page-video .profile_wrap.profile_wrap_custom {
     left: 750px;
     position: relative;
}
 body.page-video .videos_list.videos_list_clear {
     left: 115px;
}
 .video_container {
     margin-bottom: 10px;
     scale: 0.98;
}
.popup.popup-view .video_container,
.rd .popup.popup-view .video_container {
    position: relative;
    padding: 0 40px !important;
    border-radius: 10px;
    overflow: hidden;
    scale: 1;
}
 .spot_under {
     display: none !important;
}
 body.page-video .twocolumns {
     margin-right: -60px !important;
}
 body.page-video .content_general {
     margin-right: 0px !important;
}
/* body.page-video #tab_video_info {
    padding-top: 200px;
     position: relative;
}*/
/* Player füllt den Container, behält 16:9 automatisch */
 body.page-video .kt-player, body.page-video .kt-player .fp-player, body.page-video div#kt_player {
     width: 100% !important;
     height: 100% !important;
     aspect-ratio: 16 / 9;
     margin: 0 auto;
     max-width: 100%;
}
 body.page-video .kt-player .fp-player video, body.page-video #kt_player video {
     width: 100% !important;
     height: 100% !important;
    /* object-fit: cover !important; */
}
/* --- MONITOR-BREITEN (1920x1080 im Fokus) --- */
/* 1920x1080 / 1920+ : Player füllt praktisch den ganzen Schirm */
/*
 @media (min-width: 1920px) {
     body.page-video .container {
          width: calc(100vw - 100px); // 1820 px bei 1920 //
          width: 100vw;
          margin-left: 0;
          padding-right: 100px; // optischer Ausgleich rechts //
          max-width: 1220px; // harte Obergrenze //
    }
}*/
/* --- MY & VIDEO KOMBINIERT --- */
 body.page-my .aside.order.profile_wrap.profile_wrap_custom, body.page-video .aside.order.profile_wrap.profile_wrap_custom {
     left: 0 !important;
     position: relative !important;
}
body.page-my .profile_wrap {
    scale: 0.85 !important;
    left: 115px !important;
    top: -50px !important;
}
 body.page-video .profile_wrap {
     transform: scale(0.85);
     transform-origin: top left;
     left: 36.1rem;
}
 body.page-my .aside.member-sidebar, body.page-video .aside.member-sidebar {
     left: 0px;
     position: static;
     margin-left: 10px !important;
}
body.page-my .aside.order, body.page-my .filter, body.page-my .sidebar_pages .sidebar {
    width: 280px !important;
    margin: 0px !important;
    left: -234px !important;
    position: relative;
}

body.page-my .content_general {
    margin-right: -120px;
    margin-left: -120px;
}

/* --- Fancybox/Popup Video vergrößtert (deaktiviert war nur ein test) --- */
/* ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
.fancybox-wrap.fancybox-desktop.fancybox-type-ajax.fancybox-opened { top: -61px !important;}
.fancybox-inner, .fancybox-outer, .fancybox-wrap { max-width: 200% !important; width: 1760px !important; height: auto !important; left: 50% !important; transform: translateX(-50%) !important; }
body.page-video .fancybox-inner { max-width: 200% !important; width: 1760px !important; height: auto !important; left: 50% !important; transform: translateX(-50%) !important; }
------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ */
/* --- NEUSTE --- */
.rd .ma-grid {
    display: grid;
    grid-template-columns: repeat(5,minmax(0,1fr)) !important;
    width: 1600px !important;
}
.rd .ma-content {
    min-width: 0;
    left: -115px;
    position: relative;
}
.rd .ma-side {
    display: block;
    position: relative;
    left: -95px;
}
.rd .ma-profile {
    width: 1600px !important;
}
.ma-profile__side,
.ma-pub__about {
    display: none !important;
}
.thumbs {
    width: 1750px !important;
}
.rd .fs-pager {
    width: 1750px !important;
	max-width: none !important;
}
.rd .fs-bar {
    width: 1730px !important;
}
.rd body.page-models .fs-bar.fs-pin.is-stuck {
    padding: 5px 0px !important;
}
.rd body.page-models .fs-pin.is-stuck {
    position: relative !important;
	box-shadow: none !important;
    border-bottom: 0px !important;
}
		`;

		// 3. Minimales CSS für den Autopager-Statusanzeiger (nur wenn aktiv)
		if (CONFIG.autopager.enabled) {
			css += `
.r34-autopager-status {
	display: flex;
	justify-content: center;
	align-items: center;
	gap: 10px;
	padding: 14px 0;
	width: 100%;
	color: #999;
	font-size: 12px;
	font-weight: 600;
	letter-spacing: 0.04em;
	text-transform: uppercase;
}
.r34-spinner {
	width: 13px;
	height: 13px;
	border: 2px solid rgba(255, 255, 255, 0.15);
	border-top-color: #ff4d6d;
	border-radius: 50%;
	animation: r34-spin 0.6s linear infinite;
}
@keyframes r34-spin {
	to { transform: rotate(360deg); }
}
.r34-autopager-retry {
	background: #ff4d6d;
	border: none;
	border-radius: 4px;
	color: #fff;
	padding: 4px 12px;
	font-size: 11px;
	font-weight: 700;
	cursor: pointer;
	margin-left: 6px;
}
`;
		}

		// 4. Download-Button-Styles (kompakte v1.4-Variante – bleibt, weil die
		// Buttons in .vp-actions neben Favourite sitzen, nicht in einer Leiste).
		// Selektoren mit .rd/.video_tools.vp-Präfix + !important, damit die
		// neuen Seiten-Regeln (.rd .video_tools.vp .vp-btn) die Buttons nicht
		// verschieben oder das Original-Download-Sheet sichtbar machen.
		css += `
.vp-btn[data-sheet="download"],
.rd .video_tools.vp .vp-btn[data-sheet="download"] {
	display: none !important;
}
.vp-actions .vp-btn.r34-dl-btn,
.rd .video_tools.vp .vp-actions .vp-btn.r34-dl-btn {
	display: inline-flex !important;
	//flex-direction: column !important;
	align-items: center !important;
	justify-content: center !important;
	width: auto !important;
	min-height: 0 !important;
	margin: 0 !important;
	//padding-top: 1px !important;
	//padding-bottom: 1px !important;
	//padding-left: 5px !important;
	//padding-right: 5px !important;
	background-color: #24282e !important;
	border: 1px solid #373d46 !important;
	border-radius: 8px !important;
	text-decoration: none !important;
	white-space: nowrap !important;
	cursor: pointer !important;
	user-select: none !important;
	box-sizing: border-box !important;
	//gap: 0px !important;
	transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
	text-align: center !important;
}
.vp-actions .vp-btn.r34-dl-btn:hover,
.rd .video_tools.vp .vp-actions .vp-btn.r34-dl-btn:hover {
	background-color: #313740 !important;
	border-color: #c65d5d !important;
}
.vp-actions .vp-btn.r34-dl-btn:active,
.rd .video_tools.vp .vp-actions .vp-btn.r34-dl-btn:active {
	transform: translateY(1px);
}
.vp-actions .vp-btn.r34-dl-btn .r34-dl-quality,
.rd .video_tools.vp .vp-actions .vp-btn.r34-dl-btn .r34-dl-quality {
	font-size: 12px !important;
	font-weight: 700 !important;
	line-height: 17px !important;
	color: #ffffff !important;
	display: block !important;
}
.vp-actions .vp-btn.r34-dl-btn .r34-dl-size,
.rd .video_tools.vp .vp-actions .vp-btn.r34-dl-btn .r34-dl-size {
	font-size: 10px !important;
	font-weight: 500 !important;
	line-height: 14px !important;
	color: #9aa0a6 !important;
	display: block !important;
}
`;

		// 5. Popup: tote Keyboard-Hinweise (←/J/→/K) ausblenden – die Keys
		// werden ohnehin vom Key-Nav-Block abgefangen.
		if (CONFIG.popup.hideKeyHint) {
			css += '.rd-pop-tip { display: none !important; }\n';
		}

		// 6. Volume-Number (integriert aus R34 Download Buttons + Volume Number v1.5):
		// Volume-Icon im Flowplayer durch Prozentzahl ersetzen.
		if (CONFIG.player.volumeNumber) {
			css += `
.fp-volume {
	visibility: hidden !important;
}
.fp-volumeslider {
	visibility: visible;
}
.fp-volume .fp-mute {
	visibility: visible !important;
	display: inline-flex !important;
	align-items: center !important;
	justify-content: center !important;
	background: none !important;
	font-size: 14px !important;
	font-weight: bold !important;
	font-variant-numeric: tabular-nums !important;
	text-decoration: none !important;
	line-height: normal !important;
	width: 44px !important;
	min-width: 44px !important;
	flex-shrink: 0 !important;
	cursor: pointer !important;
}
.fp-volume .fp-mute::before,
.fp-volume .fp-mute::after {
	display: none !important;
	content: none !important;
}
`;
		}

		pageStyleEl = GM_addStyle(css) || null;
	}

	// ==========================================
	// 🛡️ MODUL 1: EVENT-INTERCEPTION
	// ==========================================
	const origAddEventListener = EventTarget.prototype.addEventListener;
	EventTarget.prototype.addEventListener = function(type, listener, options) {
		if (type === 'dblclick' || type === 'doubletap') {
			return;
		}
		return origAddEventListener.call(this, type, listener, options);
	};

	// Doppel-Tap-Sperre: nur auf Touch-Geräten und nur im Player-Bereich aktiv.
	// Außerhalb des Players (Buttons, Formulare, Seiteninhalt) sowie auf
	// Bedienelementen im Player bleiben Doppel-Taps erlaubt.
	const hasTouch = ('ontouchstart' in win) || (Number(navigator.maxTouchPoints) > 0);
	if (hasTouch) {
		let lastTouch = 0;
		document.addEventListener('touchstart', e => {
			if (e.touches.length !== 1) return;
			const target = e.target;
			if (!target || !target.closest) return;
			if (!target.closest('.kt-player, .fp-player, #kt_player')) return;
			if (target.closest('a, button, input, textarea, select, .fp-controls')) return;
			const now = Date.now();
			if (now - lastTouch < 400) {
				e.preventDefault();
				e.stopImmediatePropagation();
			}
			lastTouch = now;
		}, { capture: true, passive: false });
	}


	// ==========================================
	// 🛠️ MODUL 2: DOM MANIPULATION & LOGIK
	// ==========================================
	function killSkipControls() {
		// Nur entfernen, was gerade im DOM ist – unabhängig von jQuery.
		document.querySelectorAll('.fp-skip-indicator').forEach(el => el.remove());

		if (win.__kvsSkipControls && win.__kvsSkipControls.observer) {
			win.__kvsSkipControls.observer.disconnect();
		}
	}

	function cleanDOM() {
		// Ad-Karten (mit header-Element) in ALLEN Listencontainern entfernen.
		// Vorher lief das nur für den einen Container "most_recent_videos".
		document.querySelectorAll('.thumbs').forEach(container => {
			// Nur direkte Kinder prüfen (:scope > div > header) statt aller Nachfahren
			container.querySelectorAll(':scope > div > header').forEach(header => {
				if (header.parentElement) header.parentElement.remove();
			});
		});
	}

	// ==========================================
	// 🎯 MODUL: HD- & FUTA-FILTER
	// ==========================================
	// Erkennt pro Video-Karte, ob es sich um HD- bzw. Futa-Content handelt.
	function isHdCard(item) {
		return item.querySelector('.quality, .custom-hd') !== null;
	}

	function isFutaCard(item) {
		return item.querySelector('.futa') !== null;
	}

	// Blendet Video-Karten anhand von CONFIG.filters ein/aus (statt sie hart zu entfernen,
	// damit eine spätere Konfigurationsänderung ohne Reload greifen würde).
	function applyContentFilters(root = document) {
		const { hdOnly, futaFilter } = CONFIG.filters;
		if (!hdOnly && futaFilter === 'all') return;

		const cards = root.querySelectorAll('div.item.thumb');
		cards.forEach(item => {
			let hide = false;
			if (hdOnly && !isHdCard(item)) hide = true;
			if (futaFilter !== 'all') {
				const futa = isFutaCard(item);
				if (futaFilter === 'hide' && futa) hide = true;
				if (futaFilter === 'only' && !futa) hide = true;
			}

			// style.display nur schreiben, wenn sich der Wert wirklich ändert
			const want = hide ? 'none' : '';
			if (item.style.display !== want) item.style.display = want;
		});
	}

	// ==========================================
	// ⬇️ MODUL: FANCYBOX-KEY-NAV-BLOCK
	// ==========================================
	// Deaktiviert die Keyboard-Navigation des Fancybox-Popups der Seite:
	// ← oder J = Previous video, → oder K = Next video.
	// WICHTIG: Der Handler hängt an WINDOW in der Capture-Phase und muss
	// spätestens bei document-start registriert sein: window-capture läuft VOR
	// document-capture, und die Seiten-Skripte (rd-pop) registrieren ihren
	// Keydown-Handler beim Parsen – wer zuerst dranhängt, gewinnt. Das alte
	// Binding in init() (document-end/document-capture) kam zu spät.
	function initPopupKeyNavBlock() {
		// Erkennt die vier Navigations-Tasten der Seite (auch Großschreibung via Shift)
		function isNavKey(key) {
			if (!key) return false;
			const k = key.length === 1 ? key.toLowerCase() : key;
			return k === 'ArrowLeft' || k === 'ArrowRight' || k === 'j' || k === 'k';
		}

		// Prüft, ob das Fancybox-Popup gerade geöffnet ist
		function isFancyboxPopupOpen() {
			// Fancybox 2 entfernt den Wrap erst beim Schließen aus dem DOM
			if (document.querySelector('.fancybox-wrap.fancybox-opened, .fancybox-wrap')) return true;
			// Absicherung: Overlay sichtbar, Wrap ggf. noch nicht gesetzt
			const overlay = document.querySelector('.fancybox-overlay');
			return Boolean(overlay && getComputedStyle(overlay).display !== 'none');
		}

		// Window + Capture: erster Knoten im Propagation-Pfad
		window.addEventListener('keydown', (e) => {
			// Browser-Kombinationen wie Strg+J (Downloads) nie anfassen
			if (e.ctrlKey || e.altKey || e.metaKey) return;

			// Eingabefelder (Suche etc.) unberührt lassen
			const el = document.activeElement;
			const tag = el && el.tagName;
			if (tag === 'INPUT' || tag === 'TEXTAREA' || (el && el.isContentEditable)) return;

			if (!isNavKey(e.key)) return;
			if (!isFancyboxPopupOpen()) return;

			// Capture-Phase auf WINDOW: erster Knoten im Propagation-Pfad
			e.preventDefault();
			e.stopImmediatePropagation();

			// Nur die Video-Navigation der Seite wird blockiert:
			// ← und → seeken weiterhin im Popup-Player (±arrowSeekStep Sekunden),
			// J und K bleiben komplett tot.
			const navKey = e.key.length === 1 ? e.key.toLowerCase() : e.key;
			if (navKey === 'ArrowLeft' || navKey === 'ArrowRight') {
				seekPopupVideo(navKey === 'ArrowRight' ? CONFIG.popup.arrowSeekStep : -CONFIG.popup.arrowSeekStep);
			}
		}, true);

		// Eigenes Seeken im Popup-Player – ersetzt das von der Site blockierte
		// Verhalten (ohne diesen Aufruf hätte die Seite mit dem Key das Video
		// gewechselt und der Flowplayer bekäme den Key nie zu sehen).
		function seekPopupVideo(seconds) {
			const video = document.querySelector('.fancybox-wrap video.fp-engine, .fancybox-wrap video, video.fp-engine');
			if (!video || video.readyState < 1) return;
			let t = video.currentTime + seconds;
			if (Number.isFinite(video.duration)) t = Math.min(video.duration, t);
			video.currentTime = Math.max(0, t);
		}
	}

	function initAutoLogin() {
		const LOGGED_IN_SELECTOR = 'a[href*="/logout/"], #logout, #rd-hd-acct';

		// Schnell-Check: bereits eingeloggt (Logout-Link/Accountmenü) -> nichts tun.
		if (document.querySelector(LOGGED_IN_SELECTOR)) return;

		const isLoginPage = location.pathname.startsWith('/login');
		let triggerClicked = false;
		let done = false;
		let observer = null;
		let startupTimer = 0;
		let stopTimer = 0;

		// Füllt ein gefundenes Login-Formular aus und schickt es ab.
		// Funktioniert sowohl auf der echten Login-Seite als auch im Fancybox-Popup.
		function fillAndSubmit() {
			const userInput = document.querySelector('#login_username');
			const passInput = document.querySelector('#login_pass');
			if (!userInput || !passInput) return false;

			const form = userInput.closest('form');
			if (!form) return false;

			userInput.value = CONFIG.login.username;
			passInput.value = CONFIG.login.password;
			userInput.dispatchEvent(new Event('input', { bubbles: true }));
			passInput.dispatchEvent(new Event('change', { bubbles: true }));

			// KVS schickt das Formular per AJAX-POST (kein action-URL mehr);
			// der Submit ist ein <button type="submit">, nicht input[type=submit].
			const submitBtn = form.querySelector('button[type="submit"], input[type="submit"]');
			if (submitBtn) submitBtn.click();
			else if (form.requestSubmit) form.requestSubmit();
			else form.submit();
			return true;
		}

		function stop() {
			if (done) return;
			done = true;
			if (observer) observer.disconnect();
			observer = null;
			if (startupTimer) clearTimeout(startupTimer);
			if (stopTimer) clearTimeout(stopTimer);
		}

		// Ein Durchlauf, ausgelöst durch DOM-Änderungen statt 100-ms-Dauerpolling.
		function check() {
			if (done) return;
			if (document.querySelector(LOGGED_IN_SELECTOR)) { stop(); return; }
			if (fillAndSubmit()) { stop(); return; }

			// Nur ausserhalb der Login-Seite den Header-Link klicken, um das
			// Fancybox-Popup zu öffnen. Auf /login/ selbst würde der Klick
			// (href=/login/) die Seite neu laden und das Skript erneut starten
			// -> Endlosschleife mit Reload in etwa jeder Sekunde.
			if (!isLoginPage && !triggerClicked) {
				const trigger = document.getElementById('login');
				if (trigger) {
					triggerClicked = true;
					trigger.click();
				}
			}
		}

		// Kurz warten, damit die Seiten-Skripte Fancybox/Login-Handler gebunden haben.
		startupTimer = setTimeout(() => {
			startupTimer = 0;
			check();
			if (done) return;

			observer = new MutationObserver(check);
			observer.observe(document.body || document.documentElement, { childList: true, subtree: true });

			// Sicherheitsnetz: Beobachter nach 8 Sekunden beenden
			stopTimer = setTimeout(stop, 8000);
		}, 200);
	}

	// ==========================================
	// ♾️ MODUL 3: AUTOPAGER (INFINITE SCROLL)
	// ==========================================
	// Findet den Container, der die Video-Karten der aktuellen Listenansicht enthält.
	function findVideosContainer() {
		return document.querySelector('.content_general .thumbs')
		|| document.querySelector('[id^="custom_list_videos_"][id$="_items"].thumbs')
		|| document.querySelector('.twocolumns .thumbs')
		|| document.querySelector('.thumbs')
		|| document.querySelector('[id$="_items"]');
	}

	// Manche Wrapper-Divs setzen overflow:hidden, was das Nachladen per Scroll blockiert.
	function unclipBodyOverflow() {
		document.querySelectorAll('body > div').forEach(w => {
			if (w.style.overflow === 'hidden') {
				w.style.overflow = 'visible';
			}
		});
	}

	// Baut aus dem "next"-Link der Pagination eine vollständige, funktionierende URL
	// (übernimmt fehlende Query-Parameter von der aktuellen Seite, z.B. Suchfilter).
	function resolveNextPageUrl(currentUrlStr, nextRawHref) {
		try {
			const trimmedHref = (nextRawHref || '').trim();
			if (!trimmedHref || trimmedHref.startsWith('#') || trimmedHref.startsWith('javascript:')) {
				return '';
			}
			const current = new URL(currentUrlStr);
			const next = new URL(trimmedHref, current.href);
			if (!next.search && current.search) {
				next.search = current.search;
			} else if (current.search && next.search) {
				current.searchParams.forEach((val, key) => {
					if (!next.searchParams.has(key)) {
						next.searchParams.set(key, val);
					}
				});
			}
			return next.toString();
		} catch {
			return nextRawHref;
		}
	}

	class AutoPager {
		constructor() {
			this.container = null;
			this.statusEl = null;
			this.sentinel = null;
			this.observer = null;
			this.nextUrl = null;
			this.currentPage = 1;
			this.isLoading = false;
			this.isAppending = false;
			this.seenIds = new Set();
			this.scrollHandler = null;
		}

		init() {
			unclipBodyOverflow();
			this.container = findVideosContainer();
			if (!this.container) return;

			this.currentPage = this.detectCurrentPageNumber();

			this.container.querySelectorAll('div.item.thumb').forEach(card => {
				const id = card.dataset.videoCardId || card.querySelector('a[href*="/video/"]')?.getAttribute('href');
				if (id) this.seenIds.add(id);
			});

			this.detectNextPageUrl(document);
			this.mountStatusElement();
			this.setupObserver();
			this.setupScrollListener();
		}

		getIsAppending() {
			return this.isAppending;
		}

		detectCurrentPageNumber() {
			try {
				const url = new URL(window.location.href);
				const fromParam = url.searchParams.get('from_videos') || url.searchParams.get('from');
				if (fromParam) {
					const p = parseInt(fromParam, 10);
					if (!isNaN(p) && p > 0) return p;
				}
				const pathMatch = /\/(\d+)\/?$/.exec(url.pathname);
				if (pathMatch) {
					const p = parseInt(pathMatch[1], 10);
					if (!isNaN(p) && p > 0) return p;
				}
			} catch {}
			return 1;
		}

		computeNextPageUrlFromCurrent(currentUrlStr, nextPageNum) {
			try {
				const url = new URL(currentUrlStr);
				const pathname = url.pathname;
				if (pathname === '' || pathname === '/') {
					url.pathname = `/latest-updates/${nextPageNum}/`;
					return url.toString();
				}
				if (pathname.includes('/search/')) {
					url.searchParams.set('from_videos', String(nextPageNum));
					return url.toString();
				}
				if (/\/\d+\/?$/.test(pathname)) {
					url.pathname = pathname.replace(/\/\d+\/?$/, `/${nextPageNum}/`);
					return url.toString();
				}
				if (pathname.endsWith('/')) {
					url.pathname = `${pathname}${nextPageNum}/`;
					return url.toString();
				}
				url.pathname = `${pathname}/${nextPageNum}/`;
				return url.toString();
			} catch {
				return null;
			}
		}

		detectNextPageUrl(root) {
			const nextLink = root.querySelector(
				'.pagination .item.pager.next a, .pagination .item.active + .item a, .pagination a.next'
			);
			this.nextUrl = null;
			if (nextLink) {
				const raw = nextLink.getAttribute('href') || '';
				const dataParams = nextLink.getAttribute('data-parameters') || '';
				if (raw && !raw.startsWith('#') && !raw.startsWith('javascript:')) {
					const resolved = resolveNextPageUrl(window.location.href, raw);
					if (resolved) this.nextUrl = resolved;
				} else if (dataParams) {
					const match = /(?:from_videos|from):(\d+)/.exec(dataParams);
					if (match) {
						this.nextUrl = this.computeNextPageUrlFromCurrent(window.location.href, parseInt(match[1], 10));
					}
				}
			}
			if (!this.nextUrl) {
				this.nextUrl = this.computeNextPageUrlFromCurrent(window.location.href, this.currentPage + 1);
			}
			const nativePagination = document.querySelector('.pagination');
			if (nativePagination) nativePagination.style.display = 'none';
		}

		mountStatusElement() {
			if (!this.container) return;
			if (!this.statusEl) {
				this.statusEl = document.createElement('div');
				this.statusEl.className = 'r34-autopager-status';
				this.container.after(this.statusEl);
			}
			if (!this.sentinel) {
				this.sentinel = document.createElement('div');
				this.sentinel.style.height = '1px';
				this.statusEl.before(this.sentinel);
			}
			this.updateStatus();
		}

		setupObserver() {
			if (typeof IntersectionObserver === 'undefined') return;
			this.observer?.disconnect();
			this.observer = new IntersectionObserver((entries) => {
				if (this.isLoading || !this.nextUrl) return;
				for (const entry of entries) {
					if (entry.isIntersecting) {
						void this.loadNextPage();
						break;
					}
				}
			}, { rootMargin: '1000px 0px', threshold: 0 });
			if (this.sentinel) this.observer.observe(this.sentinel);
		}

		setupScrollListener() {
			if (this.scrollHandler) return;
			let ticking = false;
			this.scrollHandler = () => {
				if (ticking) return;
				ticking = true;
				requestAnimationFrame(() => {
					ticking = false;
					if (this.isLoading || !this.nextUrl) return;
					const scrollY = window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
					const winHeight = window.innerHeight || document.documentElement.clientHeight;
					const docHeight = Math.max(
						document.body.scrollHeight,
						document.documentElement.scrollHeight,
						document.body.offsetHeight,
						document.documentElement.offsetHeight
					);
					if (scrollY + winHeight >= docHeight - 1200) {
						void this.loadNextPage();
					}
				});
			};
			window.addEventListener('scroll', this.scrollHandler, { passive: true });
			window.addEventListener('touchmove', this.scrollHandler, { passive: true });
			window.addEventListener('resize', this.scrollHandler, { passive: true });
		}

		updateStatus() {
			if (!this.statusEl) return;
			if (this.isLoading) {
				this.statusEl.innerHTML = `<div class="r34-spinner"></div><span>Lade Seite ${this.currentPage + 1}...</span>`;
			} else if (!this.nextUrl) {
				this.statusEl.innerHTML = `<span>Keine weiteren Videos (${this.seenIds.size} geladen)</span>`;
			} else {
				this.statusEl.innerHTML = '';
			}
		}

		async loadNextPage() {
			if (this.isLoading || !this.nextUrl) return;
			this.container = findVideosContainer();
			if (!this.container) return;

			this.isLoading = true;
			this.updateStatus();
			const fetchUrl = this.nextUrl;

			try {
				const response = await fetch(fetchUrl, {
					credentials: 'include',
					headers: { Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' }
				});
				if (!response.ok) throw new Error(`HTTP ${response.status} beim Laden von ${fetchUrl}`);

				const htmlText = await response.text();
				const doc = new DOMParser().parseFromString(htmlText, 'text/html');

				const newCardElements = Array.from(doc.querySelectorAll('.thumbs .item.thumb, .item.thumb'));
				const cardsToAppend = [];

				for (const card of newCardElements) {
					const id = card.dataset.videoCardId || card.querySelector('a[href*="/video/"]')?.getAttribute('href');
					if (id && this.seenIds.has(id)) continue;
					if (id) this.seenIds.add(id);

					const img = card.querySelector('img');
					if (img) {
						const webp = img.getAttribute('data-webp') || img.dataset.webp;
						const original = img.getAttribute('data-original') || img.dataset.original;
						const resolvedSrc = webp || original;
						if (resolvedSrc) img.src = resolvedSrc;
						img.removeAttribute('data-original');
						img.removeAttribute('data-webp');
						img.classList.remove('lazy-load');
						img.loading = 'lazy';
					}
					cardsToAppend.push(card);
				}

				if (cardsToAppend.length > 0) {
					this.isAppending = true;
					try {
						this.container.append(...cardsToAppend);
					} finally {
						setTimeout(() => { this.isAppending = false; }, 50);
					}
					// Neue Karten durch die Filter/Cleanup-Logik laufen lassen
					applyContentFilters(this.container);
					killSkipControls();
					cleanDOM();
				}

				this.currentPage++;

				const nextLink = doc.querySelector(
					'.pagination .item.pager.next a, .pagination .item.active + .item a, .pagination a.next'
				);
				this.nextUrl = null;
				if (nextLink) {
					const rawHref = nextLink.getAttribute('href') || '';
					const dataParams = nextLink.getAttribute('data-parameters') || '';
					if (rawHref && !rawHref.startsWith('#') && !rawHref.startsWith('javascript:')) {
						const resolved = resolveNextPageUrl(fetchUrl, rawHref);
						if (resolved) this.nextUrl = resolved;
					} else if (dataParams) {
						const match = /(?:from_videos|from):(\d+)/.exec(dataParams);
						if (match) {
							this.nextUrl = this.computeNextPageUrlFromCurrent(fetchUrl, parseInt(match[1], 10));
						}
					}
				}
				if (!this.nextUrl && cardsToAppend.length > 0) {
					this.nextUrl = this.computeNextPageUrlFromCurrent(fetchUrl, this.currentPage + 1);
				}
			} catch (err) {
				console.error('[R34 Ultimate Optimizer] Autopager-Fehler:', err);
				if (this.statusEl) {
					this.statusEl.innerHTML = `<span style="color:#ff4d6d;">Fehler beim Laden</span><button type="button" class="r34-autopager-retry">Erneut versuchen</button>`;
					this.statusEl.querySelector('button')?.addEventListener('click', () => {
						void this.loadNextPage();
					});
				}
			} finally {
				this.isLoading = false;
				this.updateStatus();
				unclipBodyOverflow();
			}
		}
	}

	let autoPager = null;

	function initAutoPager() {
		if (!CONFIG.autopager.enabled) return;
		if (autoPager) return;
		autoPager = new AutoPager();
		autoPager.init();
	}

	// ==========================================
	// ⬇️ MODUL: DOWNLOAD-BUTTONS + VOLUME NUMBER (integriert aus R34 Download Buttons + Volume Number v1.5)
	// ==========================================
	// Download: nur 1080p + 720p (Whitelist), höchste Qualität zuerst, Buttons
	// in .vp-actions nach dem Favoriten-Button (kein separates #r34-quick-dl-bar).
	// Quellen-Tracking {src: 'sheet'|'flash'} steuert das smarte Re-Render.
	// Letzte Quelle der gerenderten Buttons ('' = noch nichts gerendert).
	let renderedDlSrc = '';
	// Liefert { src, items }:
	// - 'sheet': Download-Sheet der Seite, NUR 1080p/720p (Whitelist), mit MB-Größen
	// - 'flash': Flashvars-Fallback, erst ab readyState 'complete', nur url3/url2
	function getDownloadItems() {
		const sheetLinks = Array.from(document.querySelectorAll('.vp-sheet[data-sheet="download"] a'));
		if (sheetLinks.length > 0) {
			const items = sheetLinks.map(a => {
				const text = (a.textContent || '').trim().replace(/\s+/g, ' ');
				const rawLabel = text.replace(/MP4\s*/gi, '').trim();
				const match = rawLabel.match(/(\d+p|4k)/i);
				const label = match ? (match[1].toLowerCase() === '4k' ? '4K' : match[1]) : rawLabel;

				// Nur 1080p und 720p anzeigen (Whitelist)
				// if (!/^(1080p|720p)$/i.test(label)) {
				if (!/^(1080p)$/i.test(label)) {
					return null;
				}

				const metaEl = a.querySelector('.vp-sheet__meta');
				const size = metaEl ? metaEl.textContent.trim() : '';

				return {
					label: label,
					size: size,
					url: a.href
				};
			}).filter(item => item !== null && Boolean(item.url));
			return { src: 'sheet', items };
		}

		// Flashvars-Fallback erst NACH vollständigem Laden (v1.5): zu frühe
		// Auswertung liefert leere/incomplete Daten. win (=unsafeWindow) nutzen:
		// im Tampermonkey-Sandbox ist window.flashvars nicht zuverlässig sichtbar.
		if (document.readyState === 'complete') {
			const pageFlashvars = (typeof win !== 'undefined' && win.flashvars) || window.flashvars;
			if (pageFlashvars && typeof pageFlashvars === 'object') {
				const fv = pageFlashvars;
				const urls = [
					// url3 = 1080p, url2 = 720p (url4 = 4K, url = 480p, video_url = 360p)
					{ url: fv.video_alt_url3, label: '1080p' },
					// { url: fv.video_alt_url2, label: '720p' }
				];
				const items = urls.filter(u => Boolean(u.url)).map(u => ({
					label: u.label,
					size: '',
					url: u.url
				}));
				return { src: 'flash', items };
			}
		}

		return { src: '', items: [] };
	}

	// Findet den Einsetzpunkt: nach dem Favoriten-Button (.btn-favourites.vp-fav)
	function getInsertTarget() {
		const actions = document.querySelector('.vp-actions');
		if (!actions) return null;

		const favBtn = actions.querySelector('.btn-favourites.vp-fav');
		if (!favBtn) return null;

		// Insert after the entire .btn-favourites block
		return favBtn;
	}

	// Rendert Download-Buttons in .vp-actions nach dem Favoriten-Button.
	// Idempotent: Smart Re-Render (v1.5) – nur neu bauen, wenn Buttons fehlen
	// oder wenn Sheet-Daten (mit MB-Größen) die Flashvars-Buttons ersetzen.
	function renderDownloadBar() {
		const insertAfterEl = getInsertTarget();
		if (!insertAfterEl) return;

		const existingBtns = insertAfterEl.parentElement.querySelectorAll('.vp-btn.r34-dl-btn');
		// Sheet ist die endgültige Quelle: Stehen die Buttons schon, ist nichts zu tun
		if (renderedDlSrc === 'sheet' && existingBtns.length > 0) return;

		const { src, items } = getDownloadItems();
		if (items.length === 0) return;

		if (existingBtns.length > 0 && src !== 'sheet') return;

		// Reverse order: höchste Qualität zuerst (1080p vor 720p) – beim Einfügen
		// nach dem Favoriten-Button landet das LETZTE eingefügte Element direkt
		// daneben, daher die Umkehrung.
		items.reverse();

		// Alte Buttons entfernen (Duplikatschutz)
		existingBtns.forEach(btn => btn.remove());

		items.forEach(item => {
			const btn = document.createElement('a');
			btn.className = 'vp-btn r34-dl-btn';
			btn.href = item.url;
			btn.download = '';

			const qualitySpan = document.createElement('span');
			qualitySpan.className = 'r34-dl-quality';
			qualitySpan.textContent = item.label;
			btn.appendChild(qualitySpan);

			if (item.size) {
				const sizeSpan = document.createElement('span');
				sizeSpan.className = 'r34-dl-size';
				sizeSpan.textContent = item.size;
				btn.appendChild(sizeSpan);
			}

			insertAfterEl.parentElement.insertBefore(btn, insertAfterEl.nextSibling);
		});

		renderedDlSrc = src;
	}

	// Initialisiert die Download-Buttons. Das Nachladen übernimmt der zentrale
	// Observer (gebündelt, ca. 150 ms) – renderDownloadBar() ist dank Quellen-Tracking
	// idempotent und macht einen separaten Wrapper überflüssig.
	function initDownloadButtons() {
		renderDownloadBar();
	}

	// ==========================================
	// 🔊 MODUL: VOLUME-NUMBER (integriert aus R34 Download Buttons + Volume Number v1.5)
	// ==========================================
	// Ersetzt das Volume-Icon im Flowplayer durch eine Prozentzahl und stellt
	// bei 0% per Klick auf die Zahl / linke Slider-Kante 100% wieder her.
	function updateVolumePercent(levelBar) {
		const muteBtn = levelBar.closest('.fp-volume')?.querySelector('.fp-mute');
		if (!muteBtn) return;

		const rawWidth = levelBar.style.width || '';
		const match = rawWidth.match(/([\d.]+)%/);
		let value = match ? Math.round(parseFloat(match[1])) : 0;
		if (value >= 99) value = 100;
		muteBtn.textContent = `${value}%`;
	}

	// Idempotent: pro .fp-volumelevel genau ein Observer (Flag auf dem Element).
	// querySelectorAll, damit Haupt- UND Popup-Player bedient werden.
	function initVolumeObserver() {
		if (!CONFIG.player.volumeNumber) return;

		document.querySelectorAll('.fp-volume').forEach(container => {
			const levelBar = container.querySelector('.fp-volumelevel');
			if (!levelBar || levelBar._volObsAttached) return;

			const observer = new MutationObserver(() => updateVolumePercent(levelBar));
			observer.observe(levelBar, { attributes: true, attributeFilter: ['style'] });
			levelBar._volObsAttached = true;

			updateVolumePercent(levelBar);
		});
	}

	// Einmalig (in init) binden: Klick auf Mute-Zahl oder linke Slider-Kante
	// bei 0% stellt 100% wieder her – und verhindert, dass Flowplayer den
	// Klick als Mute-Toggle verarbeitet.
	function initVolumeZeroRestore() {
		if (!CONFIG.player.volumeNumber) return;

		window.addEventListener('click', (e) => {
			const target = e.target;
			if (!target || !target.closest) return;

			// Früh raus: Der Klick muss auf Mute-Zahl oder Lautstärke-Slider landen
			const mute = target.closest('a.fp-mute');
			const slider = target.closest('.fp-volumeslider');
			if (!mute && !slider) return;

			// Den Player suchen, in dem geklickt wurde (Haupt- oder Popup-Video)
			const scope = target.closest('.fp-player, .kt-player') || document;
			const video = scope.querySelector('video') || document.querySelector('video');
			if (!video || video.volume > 0) return;

			let hit = Boolean(mute);
			if (slider) {
				const r = slider.getBoundingClientRect();
				hit = (e.clientX - r.left) / r.width <= 0;
			}
			if (!hit) return;

			e.stopImmediatePropagation();
			e.preventDefault();
			video.muted = false;
			video.volume = 1;
		}, true);
	}

	// ==========================================
	// ⬇️ MODUL: POPUP-AUTOPLAY-GUARD
	// ==========================================
	// Der Autoplay-Schalter im Fancybox-Popup (.rd-pop-auto, role="switch")
	// wechselt bei Videobläufe automatisch zum nächsten Video. Wir erzwingen
	// aria-checked="false" und fangen Klicks auf den Schalter ab, solange das
	// Popup offen ist. Über CONFIG.popup.forceAutoplayOff abschaltbar.
	function enforcePopupAutoplayOff() {
		if (!CONFIG.popup.forceAutoplayOff) return;
		const toggle = document.querySelector('.rd-pop-auto');
		if (!toggle) return;
		if (toggle.getAttribute('aria-checked') === 'true') {
			toggle.setAttribute('aria-checked', 'false');
			toggle.setAttribute('title', 'Autoplay is off');
		}
	}

	function initPopupAutoplayGuard() {
		if (!CONFIG.popup.forceAutoplayOff) return;

		document.addEventListener('click', (e) => {
			const btn = e.target && e.target.closest ? e.target.closest('.rd-pop-auto') : null;
			if (!btn) return;
			// Nur abfangen, solange das Fancybox-Popup offen ist
			if (!document.querySelector('.fancybox-wrap.fancybox-opened')) return;
			e.preventDefault();
			e.stopImmediatePropagation();
			btn.setAttribute('aria-checked', 'false');
		}, true);
	}

	// ==========================================
	// ⬇️ MODUL: AUTO-HD-URL-FILTER (1080p+)
	// ==========================================
	// Ruft Listing-Seiten automatisch mit ?is_hd=2 (Full HD 1080p+) auf – das
	// ist der serverseitige Quality-Filter der Seite (Filter-Panel "Quality"
	// → "Full HD 1080p+"). Anders als filters.hdOnly (Client-Filter, blendet
	// nur Karten aus) liefert der Server direkt nur passende Videos.
	// Vorhandene is_hd-Werte (z.B. 4K) werden respektiert, nur fehlende ergänzt.
	function isListingLikeUrl(url) {
		const p = url.pathname;
		// Video-, Download-, Account- und Rechtsseiten ausschließen
		return !/^\/(video|get_file|login|signup|logout|invite|premium|static|info|feedback|dmca|tos|my)\b/.test(p);
	}

	function initAutoHdFilter() {
		if (!CONFIG.filters.autoHdParam) return;

		let url;
		try { url = new URL(location.href); } catch { return; }

		if (!isListingLikeUrl(url)) return;

		// Vorhandenen Parameter (egal welcher Wert, z.B. 4K) nie überschreiben
		if (url.searchParams.has('is_hd')) {
			try { sessionStorage.removeItem('r34_hd_redirect'); } catch {}
			return;
		}

		// Endlosschleife-Schutz: Hat die letzte Weiterleitung nicht gehalten
		// (Server hat den Parameter entfernt), beim nächsten Mal nicht erneut
		// weiterleiten.
		try {
			const key = url.pathname + url.search + url.hash;
			const last = sessionStorage.getItem('r34_hd_redirect');
			sessionStorage.removeItem('r34_hd_redirect');
			if (last === key) return;
			sessionStorage.setItem('r34_hd_redirect', key);
		} catch {}

		// URLSearchParams setzt das korrekte "?" bzw. "&" automatisch
		url.searchParams.set('is_hd', '2');
		location.replace(url.toString());
	}

	// ==========================================
	// ⭐ MODUL: FAVORITEN-TOGGLE IM FANCYBOX-POPUP
	// ==========================================
	// Problem: Die Favoriten-Links (a.button_fav, href="#add_to_fav" bzw. "#delete")
	// im per AJAX geladenen Fancybox-Popup haben keinen Klick-Handler mehr. Die
	// Seite bindet ihren Handler nur einmal beim Seitenaufbau (main.min.js:
	// $(".btn-favourites li a").click(...)) und custom.min.js behandelt Favoriten
	// nur auf Playlist-Seiten (.rd-plp-vp). Ohne Handler folgt der Browser dem
	// Anker -> "#add_to_fav" landet in der URL und das Popup schließt.
	// Seit dem Seiten-Update lehnt der Server Favoriten-Änderungen außerdem ab,
	// wenn sie nicht als POST mit csrf_token + X-Playlist-CSRF kommen
	// (custom.min.js wrappt dafür jQuery.ajax). Dieses Modul übernimmt den Klick
	// nur, wenn die Seite ihn nicht selbst verarbeitet hat (e.defaultPrevented),
	// und schickt den Request im exakt gleichen Format wie die Seite.
	let playlistCsrfPromise = null;

	function getCsrfTokenSafe() {
		try {
			if (typeof win.getCsrfToken === 'function') return win.getCsrfToken();
		} catch { /* egal */ }
		const match = /(?:^|;\s*)csrf_token=([^;]*)/.exec(document.cookie || '');
		return match ? decodeURIComponent(match[1]) : '';
	}

	function getPlaylistCsrfToken() {
		if (!playlistCsrfPromise) {
			playlistCsrfPromise = fetch('/playlist_security.php', {
				credentials: 'same-origin',
				cache: 'no-store',
				headers: {
					Accept: 'application/json',
					'X-Requested-With': 'XMLHttpRequest'
				}
			})
				.then(res => {
				if (!res.ok) throw new Error(`HTTP ${res.status}`);
				return res.json();
			})
				.then(data => {
				const token = (data && typeof data.csrf_token === 'string') ? data.csrf_token : '';
				if (!token) throw new Error('Leerer CSRF-Token');
				return token;
			})
				.catch(() => {
				// Fehler/leerer Token nicht dauerhaft cachen: der nächste Aufruf
				// versucht es erneut, statt bis zum Seitenreload ohne Token zu bleiben.
				playlistCsrfPromise = null;
				return '';
			});
		}
		return playlistCsrfPromise;
	}

	// Video-ID: eigener data-Attribut-Wert, sonst der umgebende Block, sonst die URL
	function getFavVideoId(anchor) {
		const own = anchor.getAttribute('data-video-id');
		if (own) return own;
		const holder = anchor.closest('[data-video-id]');
		if (holder && holder.getAttribute('data-video-id')) return holder.getAttribute('data-video-id');
		const match = /^\/video\/(\d+)\//.exec(location.pathname);
		return match ? match[1] : '';
	}

	// Request-Ziel: die Videoseite, zu der das Popup gehört
	function getFavRequestPath(anchor, videoId) {
		const holder = anchor.closest('[data-video-url]');
		const raw = holder && holder.getAttribute('data-video-url');
		if (raw) {
			try {
				const url = new URL(raw, location.href);
				if (url.origin === location.origin) return url.pathname;
			} catch { /* ungültige URL ignorieren */ }
		}
		if (/^\/video\/\d+\//.test(location.pathname)) return location.pathname;
		return `/video/${videoId}/`;
	}

	// UI wie die Seite umschalten: add_fav_* aus, delete_fav_* an (bzw. umgekehrt)
	function updateFavUI(anchor, favType, removed) {
		const scope = anchor.closest('ul') || document;
		const addItem = scope.querySelector('#add_fav_' + favType) || scope.querySelector('li[id^="add_fav_"]');
		const deleteItem = scope.querySelector('#delete_fav_' + favType) || scope.querySelector('li[id^="delete_fav_"]');
		if (addItem) addItem.classList.toggle('hidden', !removed);
		if (deleteItem) deleteItem.classList.toggle('hidden', removed);
	}

	// Schickt eine Favoriten-Änderung im exakt gleichen Format wie die Seite:
	// POST mit csrf_token im Body + X-Playlist-CSRF-Header vom Security-Token.
	async function sendFavoriteChange(path, action, videoId, favType, playlistId) {
		const token = await getPlaylistCsrfToken();

		// Body-Format wie custom.min.js: komplette Query + csrf_token als POST-Body
		const body = new URLSearchParams({
			mode: 'async',
			format: 'json',
			action: action,
			video_id: videoId,
			fav_type: favType || '0',
			playlist_id: playlistId || '0',
			csrf_token: getCsrfTokenSafe()
		});

		const res = await fetch(path + '?mode=async&format=json', {
			method: 'POST',
			credentials: 'same-origin',
			headers: Object.assign({
				'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
				'X-Requested-With': 'XMLHttpRequest'
			}, token ? { 'X-Playlist-CSRF': token } : {}),
			body: body.toString()
		});

		return res.json().catch(() => null);
	}

	function initFavoritesFix() {
		if (document.documentElement.dataset.r34FavFix === '1') return;
		document.documentElement.dataset.r34FavFix = '1';

		// Bubble-Phase (kein capture): der Seiten-Handler am Link läuft vorher und
		// setzt defaultPrevented -> wir fassen den Klick dann nicht mehr an.
		document.addEventListener('click', async (e) => {
			if (e.defaultPrevented) return;
			if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;

			const anchor = e.target && e.target.closest ? e.target.closest('a.button_fav') : null;
			if (!anchor) return;

			const href = anchor.getAttribute('href');
			const isDelete = href === '#delete' || anchor.classList.contains('delete');
			if (!isDelete && href !== '#add_to_fav') return;

			const videoId = getFavVideoId(anchor);
			if (!videoId) return; // ohne ID nichts zu speichern -> Standardverhalten

			e.preventDefault();
			e.stopPropagation();

			const favType = anchor.getAttribute('data-fav-type') || '0';
			const action = isDelete ? 'delete_from_favourites' : 'add_to_favourites';
			const path = getFavRequestPath(anchor, videoId);

			try {
				const data = await sendFavoriteChange(path, action, videoId, favType, anchor.getAttribute('data-playlist-id') || '0');
				if (data && data.status === 'success') {
					updateFavUI(anchor, favType, isDelete);
				} else {
					console.warn('[R34 Optimizer] Favoriten-Änderung abgelehnt:', data);
				}
			} catch (err) {
				console.warn('[R34 Optimizer] Favoriten-Request fehlgeschlagen:', err);
			}
		});
	}

	// ==========================================
	// ⭐ MODUL: AUTO-FAVORIT BEIM DOWNLOAD
	// ==========================================
	// Ein Klick auf einen gerenderten Download-Button (.r34-dl-btn) fügt das
	// Video automatisch den Favoriten hinzu (fav_type 0). Bereits favorisierte
	// Videos werden nicht erneut gesendet; Gäste werden übersprungen.
	const downloadFavBusy = new Set();

	// Liest Video-ID, Fav-Typ, Login-Status, Favoriten-Status und Request-Pfad
	// aus dem umgebenden Player-Block (.video_tools.vp, Seite oder Popup).
	function getDownloadFavoriteContext(btn) {
		const scope = btn.closest('.video_tools.vp, .vp') || btn.closest('.video_container, .popup-view, .fancybox-wrap') || document;

		// Eingeloggt: Favoriten-Anker haben data-video-id (Gast: login-required-Link)
		const favAnchor = scope.querySelector('.btn-favourites a.button_fav[data-video-id]');
		const holder = btn.closest('[data-video-id]');
		const videoId = (favAnchor && favAnchor.getAttribute('data-video-id'))
		|| (holder && holder.getAttribute('data-video-id'))
		|| '';
		if (!videoId) return null;

		const favType = (favAnchor && favAnchor.getAttribute('data-fav-type')) || '0';

		// Favorisiert = Delete-Button sichtbar (deren <li> nicht mehr hidden ist)
		const deleteAnchor = scope.querySelector('.btn-favourites a.button_fav.delete, .btn-favourites a.button_fav[href="#delete"]');
		const deleteLi = scope.querySelector('#delete_fav_' + favType) || (deleteAnchor && deleteAnchor.closest('li'));
		const deleteHidden = Boolean(
			(deleteLi && deleteLi.classList.contains('hidden'))
			|| (deleteAnchor && deleteAnchor.classList.contains('hidden'))
		);
		const alreadyFavorited = Boolean(deleteAnchor && !deleteHidden);

		return {
			favAnchor,
			videoId,
			favType,
			loggedIn: Boolean(favAnchor),
			alreadyFavorited,
			path: getFavRequestPath(favAnchor || btn, videoId)
		};
	}

	async function favoriteVideoFromDownload(btn) {
		const ctx = getDownloadFavoriteContext(btn);
		if (!ctx) return;

		if (!ctx.loggedIn) {
			console.info('[R34 Optimizer] Auto-Favorit übersprungen: nicht eingeloggt.');
			return;
		}
		if (ctx.alreadyFavorited || downloadFavBusy.has(ctx.videoId)) return;

		downloadFavBusy.add(ctx.videoId);
		try {
			const data = await sendFavoriteChange(ctx.path, 'add_to_favourites', ctx.videoId, ctx.favType, '0');
			if (data && data.status === 'success') {
				updateFavUI(ctx.favAnchor, ctx.favType, false);
				console.info('[R34 Optimizer] Video automatisch favorisiert:', ctx.videoId);
			} else {
				console.warn('[R34 Optimizer] Auto-Favorit abgelehnt:', data);
			}
		} catch (err) {
			console.warn('[R34 Optimizer] Auto-Favorit fehlgeschlagen:', err);
		} finally {
			downloadFavBusy.delete(ctx.videoId);
		}
	}

	// Window-Capture, damit der Klick ankommt, BEVOR der IDM-Handler (unten)
	// ihn mit stopImmediatePropagation beendet. Der Download selbst bleibt
	// unverändert (IDM-Modul läuft direkt danach). Hinweis: Ist das separate
	// Skript "rule34video – IDM Fancybox Downloads" zusätzlich in Tampermonkey
	// aktiv, muss es NACH diesem Skript laufen, sonst beendet sein Handler den
	// Klick zuerst.
	function initDownloadAutoFavorite() {
		if (!CONFIG.download.favoriteOnDownload) return;
		window.addEventListener('click', (e) => {
			if (e.button !== 0) return;
			const btn = e.target && e.target.closest ? e.target.closest('.r34-dl-btn') : null;
			if (!btn) return;
			void favoriteVideoFromDownload(btn);
		}, true);
	}

	// ==========================================
	// 🚀 INITIALISIERUNG & OBSERVER
	// ==========================================
	function init() {
		initPageClasses(); // Body-Klassen für die seitenspezifischen CSS-Regeln
		movePageStyleToEnd(); // Eigenes CSS hinter die Seiten-CSS (style.min.css, custom.css) legen
		initFullscreenFix();
		cleanDOM();
		killSkipControls();
		initAutoLogin();
		initDownloadButtons(); // Download-Buttons initialisieren
		initVolumeObserver(); // Volume-Number: Prozentanzeige aktivieren
		initVolumeZeroRestore(); // Volume-Number: 0% -> 100% Klick-Handler
		initPopupAutoplayGuard(); // Fancybox: Autoplay-Schalter erzwingen AUS
		initFavoritesFix(); // Fancybox-Popup: Favoriten-Toggle (Anker-Navigation verhindern)
		initAutoPager(); // startet nur bei CONFIG.autopager.enabled === true

		// Zentraler Observer: Nur relevante Änderungen lösen einen Durchlauf aus.
		// Mehrere Mutationen werden gebündelt (150 ms) statt pro Frame verarbeitet.
		// Eigene Injektionen und reine Player-UI-Änderungen (z. B. .fp-ui) zählen nicht.
		const SELF_SELECTOR = '.r34-dl-btn, .r34-autopager-status, .r34-spinner';
		// Neu hinzugefügte Elemente, die einen Durchlauf brauchen. Nur hier drin:
		// .item.thumb, .fancybox-wrap und .fp-skip-indicator (werden nie als Ziel
		// gebraucht, sondern nur selbst hinzugefügt).
		const WATCH_SELECTOR = '.thumbs, .item.thumb, .vp-actions, .vp-sheet, .fp-volume, .fancybox-wrap, .rd-pop-auto, .video_tools, .fp-skip-indicator';
		// Container, in die hinein geändert wird (Player-UI bewusst nicht dabei):
		const TARGET_SELECTOR = '.thumbs, .vp-actions, .vp-sheet, .video_tools, .fp-volume, .rd-pop-auto';

		let domPassTimer = 0;
		let needsThumbsClean = false;

		const runDomPass = () => {
			domPassTimer = 0;
			if (needsThumbsClean) {
				needsThumbsClean = false;
				cleanDOM();
			}
			applyContentFilters();
			killSkipControls();
			renderDownloadBar();
			initVolumeObserver();
			enforcePopupAutoplayOff();
		};

		const scheduleDomPass = () => {
			if (domPassTimer) return; // laufender Timer bündelt weitere Mutationen
			domPassTimer = setTimeout(runDomPass, 150);
		};

		const centralObserver = new MutationObserver((mutations) => {
			// Während der Autopager selbst Karten anhängt, nicht doppelt reagieren
			if (autoPager?.getIsAppending()) return;

			let relevant = false;
			for (const mutation of mutations) {
				const target = mutation.target;
				const targetInThumbs = Boolean(target.closest && target.closest('.thumbs'));
				const targetWatch = Boolean(target.closest && target.closest(TARGET_SELECTOR));

				for (const node of mutation.addedNodes) {
					if (node.nodeType !== 1) continue; // nur Elemente
					if (node.closest && node.closest(SELF_SELECTOR)) continue; // eigene Nodes

					const nodeHasThumbs = Boolean(
						(node.matches && node.matches('.thumbs'))
						|| (node.querySelector && node.querySelector('.thumbs'))
					);
					const nodeWatch = nodeHasThumbs
					|| (node.matches && node.matches(WATCH_SELECTOR))
					|| (node.querySelector && node.querySelector(WATCH_SELECTOR));
					if (!nodeWatch && !targetWatch && !targetInThumbs) continue;

					relevant = true;
					if (targetInThumbs || nodeHasThumbs) needsThumbsClean = true;
				}
			}
			if (relevant) scheduleDomPass();
		});

		centralObserver.observe(document.body, { childList: true, subtree: true });

		// AJAX-Antworten laufen über denselben gebündelten Durchlauf, statt pro
		// Aufruf eigene 300-ms-Timer zu starten. Im Hintergrund-Tab: aus.
		const $ = win.jQuery || win.$;
		if (typeof $ !== 'undefined') {
			$(document).ajaxComplete(() => {
				if (document.hidden) return;
				needsThumbsClean = true;
				scheduleDomPass();
			});
		}
	}

	// WICHTIG: Key-Nav-Block sofort top-level binden (NICHT in init()):
	// mit @run-at document-start läuft das VOR allen Seiten-Skripten und unser
	// window-capture-Handler ist der erste im Propagation-Pfad.
	initPopupKeyNavBlock();

	// HD-URL-Filter ebenfalls sofort ausführen (document-start): Listing-Seiten
	// bekommen vor dem ersten Paint ?is_hd=2 (Full HD 1080p+).
	initAutoHdFilter();

	// Styles so früh wie möglich injizieren (document-start); die Body-Klassen
	// brauchen das DOM und werden in init() über initPageClasses() gesetzt.
	injectPageCSS();

	// Auto-Favorit beim Download-Button SOFORT top-level binden (document-start):
	// muss VOR dem IDM-Modul (weiter unten) registriert sein, weil dessen
	// window-Capture-Handler den Klick mit stopImmediatePropagation beendet.
	initDownloadAutoFavorite();

	// Nach vollständigem Laden: Flashvars-Fallback (readyState 'complete') und
	// spät eingefügte Player/Buttons nachziehen.
	window.addEventListener('load', () => {
		movePageStyleToEnd();
		renderDownloadBar();
		initVolumeObserver();
	});

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init);
	} else {
		init();
	}

})();

// Fancybox Rechtsklick schließen
(function() {
	'use strict';

	document.addEventListener('contextmenu', function(event) {
		const overlay = document.querySelector('.fancybox-overlay');
		if (!overlay || getComputedStyle(overlay).display === 'none') {
			return;
		}

		if (event.target.closest('.fancybox-wrap')) {
			return;
		}

		event.preventDefault();

		const closeBtn = document.querySelector('.fancybox-close');

		if (closeBtn) {
			closeBtn.click();
		} else if (typeof window.jQuery !== 'undefined' && window.jQuery.fancybox) {
			window.jQuery.fancybox.close();
		}
	});
})();

// ==========================================
// ⬇️ MODUL: IDM-FANCYBOX-DOWNLOADS
// ==========================================
// Übernommen aus "rule34video – IDM Fancybox Downloads" (v2.0):
// Schickt rule34video-Downloads an IDM, ohne die Videoseite zu verlassen.
// Klicks auf /get_file/-Links werden abgefangen und in einem Offscreen-Iframe geöffnet,
// damit IDM den Request abfangen kann - kein Fancybox-Iframe, kein Tab-Wechsel.
(function() {
	'use strict';

	// Auf true lassen: erzwingt beim Server einen Anhang (Content-Disposition),
	// damit nichts im Iframe gerendert wird. Weglassen, wenn schon vorhanden.
	const FORCE_ATTACHMENT = true;

	const attributes = ['href', 'data-href', 'data-download-url', 'data-url'];

	function getDownloadUrl(target) {
		if (!(target instanceof Element)) return null;

		const element = target.closest(
			'a[href], [data-href], [data-download-url], [data-url]'
		);
		if (!element) return null;

		for (const attribute of attributes) {
			const value = element.getAttribute(attribute);
			if (!value || value === '#' || /^javascript:/i.test(value)) continue;

			try {
				const url = new URL(value, location.href);

				// Nur rule34videos eigene Datei-URLs anfassen
				if (url.origin === location.origin && /^\/get_file\//i.test(url.pathname)) {
					if (FORCE_ATTACHMENT && url.searchParams.get('download') !== 'true') {
						url.searchParams.set('download', 'true');
					}
					return url;
				}
			} catch { /* ungültige URL ignorieren */ }
		}
		return null;
	}

	function startIdmDownload(url) {
		const iframe = document.createElement('iframe');

		// display:none kann den Browsing-Context beeinträchtigen -> offscreen statt hidden
		iframe.style.cssText = `
			position: fixed;
			left: -10000px;
			top: -10000px;
			width: 1px;
			height: 1px;
			border: 0;
			opacity: 0;
			pointer-events: none;
		`;
		iframe.setAttribute('aria-hidden', 'true');

		(document.body || document.documentElement).appendChild(iframe);

		// Normaler Request -> IDM kann ihn abfangen
		iframe.src = url.href;

		// Genug Zeit für IDM/Browser lassen, dann aufräumen
		setTimeout(() => iframe.remove(), 10 * 60 * 1000);
	}

	function handleClick(event) {
		if (event.type === 'click' && event.button !== 0) return;

		const url = getDownloadUrl(event.target);
		if (!url) return;

		// Keine Fancybox-/Tab-Navigation -> kein Tampermonkey-„restricted"
		event.preventDefault();
		event.stopImmediatePropagation();

		startIdmDownload(url);
	}

	window.addEventListener('click', handleClick, true);
})();