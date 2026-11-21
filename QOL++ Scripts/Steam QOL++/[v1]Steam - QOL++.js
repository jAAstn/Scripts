// ==UserScript==
// @name         Steam - QOL++
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1
// @description  Altersabfragen, Abo-Checkboxen, Workshop-/Aktivitäts-Subscribe-Buttons, Aktivitätsfilter, Adult-Bild-Entschärfung
// @match        https://steamcommunity.com/*
// @match        https://store.steampowered.com/*
// @match        https://checkout.steampowered.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=steamcommunity.com
// @grant        none
// @run-at       document-start
// @tag          Eigene Scripts
// ==/UserScript==

/*
 * Zusammengeführt aus:
 *  - Steam Activity Filter (1.4.1)
 *  - Steam Activity Workshop Subscribe Button (3.0.0)
 *  - Steam: Automatically check Subscriber Agreement checkboxes (1.6.1)
 *  - Steam: Bypass age confirmation prompts (2.1)
 *  - Steam Workshop Subscribe Button Injector & Steam Wallpaper Deblur (1)
 */

(function () {
	'use strict';

	// ------------------------------------------------------------
	// Konfiguration: Module ein- oder ausschalten
	// ------------------------------------------------------------
	const CFG = {
		ageBypass: true,
		subscriberCheckboxes: true,
		workshopButtons: true,
		activityFilter: true,
		blurRemoval: true
	};

	// ------------------------------------------------------------
	// Core: Seitenerkennung, Hilfsfunktionen
	// ------------------------------------------------------------
	const host = location.hostname;
	const isCommunity = host === 'steamcommunity.com';
	const isStore = host === 'store.steampowered.com';
	const isCheckout = host === 'checkout.steampowered.com';
	const isHome = isCommunity && /\/home(\/|$)/.test(location.pathname);

	function log(...args) {
		console.debug('[Steam QOL]', ...args);
	}

	// Ein Modul darf die anderen nie zum Absturz bringen.
	function guard(name, fn) {
		try {
			fn();
		} catch (error) {
			console.error(`[Steam QOL] Modul "${name}" fehlgeschlagen:`, error);
		}
	}

	function whenReady(fn) {
		if (document.readyState === 'loading') {
			document.addEventListener('DOMContentLoaded', fn, { once: true });
		} else {
			fn();
		}
	}

	function getSessionId() {
		if (typeof window.g_sessionID === 'string' && window.g_sessionID.length > 0) {
			return window.g_sessionID;
		}
		const match = document.cookie.match(/(?:^|;\s*)sessionid=([^;]+)/);
		return match ? decodeURIComponent(match[1]) : null;
	}

	// ------------------------------------------------------------
	// Modul 1: Altersabfragen umgehen (läuft bei document-start)
	// ------------------------------------------------------------
	function ageBypass() {
		if (!CFG.ageBypass) return;

		const cookieOptions = '; Secure; Path=/; Max-Age=31536000; SameSite=None';

		// Gilt für Community und Store.
		document.cookie = 'wants_mature_content=1' + cookieOptions;

		if (isStore) {
			// 25 Jahre in Millisekunden (788.400.000.000 ms), umgerechnet in Sekunden.
			const birthtime = ((Date.now() - 788400000000) / 1000).toFixed();
			document.cookie = 'birthtime=' + birthtime + cookieOptions;
		}

		whenReady(() => {
			// Reload höchstens einmal pro Sitzung, um Endlosschleifen zu verhindern.
			if (isStore && document.getElementById('app_agegate')) {
				if (!sessionStorage.getItem('steamQolAgeReload')) {
					sessionStorage.setItem('steamQolAgeReload', '1');
					location.reload();
				}
			}

			if (isCommunity && 'AcceptAppHub' in window) {
				proceedAgeGate();
			}
		});
	}

	function proceedAgeGate() {
		const proceed = function (context = window) {
			if ('AcceptAppHub' in context) {
				context.Proceed?.();
			}
		};

		if ('wrappedJSObject' in window) {
			// Firefox-Sandbox: direkt ausführen.
			proceed(window.wrappedJSObject);
		} else {
			const script = document.createElement('script');
			script.text = `"use strict";(${proceed})();`;
			(document.head ?? document.documentElement).prepend(script);
			script.remove();
		}
	}

	// ------------------------------------------------------------
	// Modul 2: Abo-Checkboxen automatisch setzen und sperren
	// ------------------------------------------------------------
	const SSA_IDS = [
		'accept_ssa',
		'market_sell_dialog_accept_ssa',
		'market_buyorder_dialog_accept_ssa',
		'market_buynow_dialog_accept_ssa',
		'market_multi_accept_ssa'
	];

	// Merkt sich Elemente, die bereits gesperrt sind. Neue Dialoge werden erneut erfasst.
	const lockedBoxes = new WeakSet();

	function keepChecked(event) {
		if (!this.checked) {
			event.preventDefault();
		}
	}

	function lockSsaCheckboxes() {
		if (!CFG.subscriberCheckboxes) return;

		const found = [];

		for (const id of SSA_IDS) {
			const box = document.getElementById(id);
			if (box?.type === 'checkbox' && !lockedBoxes.has(box)) {
				box.checked = true;
				box.defaultChecked = true;
				box.tabIndex = -1;
				box.addEventListener('click', keepChecked);
				lockedBoxes.add(box);
				found.push(id);
			}
		}

		if (found.length) {
			// Verhindert, dass JavaScript die Checkbox wieder entfernt.
			const inject = function (ids) {
				const descriptor = {
					configurable: true,
					enumerable: false,
					set() {},
					get: Reflect.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'checked').get
				};
				for (const id of ids) {
					const el = document.getElementById(id);
					if (el) Reflect.defineProperty(el, 'checked', descriptor);
				}
			};

			const script = document.createElement('script');
			script.textContent = `"use strict";(${inject})(${JSON.stringify(found)});`;
			(document.head ?? document.documentElement).prepend(script);
			script.remove();
			log('Abo-Checkboxen gesetzt:', found);
		}
	}

	// ------------------------------------------------------------
	// Modul 3: Subscribe-Buttons (Workshop und Aktivitätsfeed)
	// ------------------------------------------------------------
	const BTN_CLASS = 'fbsub-button';
	const MARK = 'data-fbsub-done';
	const subCache = new Map(); // fileId -> boolean

	// Liest den Zustand aus Steams eigenem Button. null = kein nativer Button vorhanden.
	function readNativeState(fileId) {
		const buttons = document.querySelectorAll(`[id="SubscribeItemBtn${fileId}"]`);
		if (!buttons.length) return null;

		for (const button of buttons) {
			if (
				button.classList.contains('subscribed') ||
				button.classList.contains('is_subscribed') ||
				button.querySelector('.subscribeOption.subscribed.selected')
			) {
				return true;
			}
		}
		return false;
	}

	function getSubState(fileId) {
		if (subCache.has(fileId)) return subCache.get(fileId);
		return readNativeState(fileId) ?? false;
	}

	// Einziger Schreibpfad für Abo-Änderungen auf dem Skript.
	async function setSubscription(fileId, appId, subscribe) {
		const sessionId = getSessionId();
		if (!sessionId) {
			throw new Error('Keine Steam-Session-ID gefunden. Lade Steam neu und stelle sicher, dass du eingeloggt bist.');
		}

		const body = new URLSearchParams({ id: fileId, appid: appId, sessionid: sessionId });

		const response = await fetch(`/sharedfiles/${subscribe ? 'subscribe' : 'unsubscribe'}`, {
			method: 'POST',
			credentials: 'same-origin',
			headers: {
				'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8',
				'X-Requested-With': 'XMLHttpRequest'
			},
			body
		});

		const text = await response.text();

		if (!response.ok) {
			throw new Error(`Steam antwortete mit HTTP ${response.status}.`);
		}

		// Steam antwortet meist mit {"success":1}. Nicht-JSON bei HTTP 200 wird akzeptiert.
		try {
			const result = JSON.parse(text);
			if (result.success === false || String(result.success) === '0') {
				throw new Error('Steam hat die Änderung abgelehnt.');
			}
		} catch (error) {
			if (!(error instanceof SyntaxError)) throw error;
		}
	}

	function addStyles() {
		if (document.getElementById('fbsub-style')) return;

		const style = document.createElement('style');
		style.id = 'fbsub-style';
		style.textContent = `
			.${BTN_CLASS} {
				display: inline-block;
				margin-left: 8px;
				padding: 4px 10px;
				min-width: 90px;
				box-sizing: border-box;
				color: #d6d7d8;
				background: #3b668e;
				border: 1px solid #1a2736;
				border-radius: 2px;
				font-size: 12px;
				line-height: 18px;
				text-align: center;
				vertical-align: middle;
				cursor: pointer;
				user-select: none;
			}
			.${BTN_CLASS}:hover {
				color: #fff;
				background: #67a5d4;
			}
			.${BTN_CLASS}.subscribed {
				color: #d7e9f8;
				background: #28547a;
			}
			.${BTN_CLASS}.subscribed:hover {
				color: #fff;
				background: #713f3f;
			}
		`;
		document.head.appendChild(style);
	}

	function renderButton(state) {
		state.btn.className = `${BTN_CLASS}${state.subscribed ? ' subscribed' : ''}`;
		state.btn.textContent = state.busy ? 'Working...' : (state.subscribed ? 'Unsubscribe' : 'Subscribe');
		state.btn.title = state.subscribed ? 'Workshop-Item abbestellen' : 'Workshop-Item abonnieren';
	}

	function createSubButton(fileId, appId, container) {
		const btn = document.createElement('span');
		btn.id = `fbsub-${fileId}`;
		btn.setAttribute('role', 'button');
		btn.tabIndex = 0;

		const state = {
			fileId,
			appId,
			btn,
			subscribed: getSubState(fileId),
			busy: false
		};

		const run = async () => {
			if (state.busy) return;

			state.busy = true;
			renderButton(state);

			try {
				const next = !state.subscribed;
				await setSubscription(fileId, appId, next);
				// Erst nach Steam-Bestätigung umschalten.
				state.subscribed = next;
				subCache.set(fileId, next);
			} catch (error) {
				console.error('[Steam QOL]', error);
				alert(`Steam konnte das Abonnement nicht ändern:\n\n${error.message}`);
			} finally {
				state.busy = false;
				renderButton(state);
			}
		};

		btn.addEventListener('click', (event) => {
			event.preventDefault();
			event.stopPropagation();
			run();
		});

		btn.addEventListener('keydown', (event) => {
			if (event.key === 'Enter' || event.key === ' ') {
				event.preventDefault();
				run();
			}
		});

		container.appendChild(btn);
		renderButton(state);
	}

	function injectSubscribeButtons() {
		if (!CFG.workshopButtons) return;

		// Aktivitätsfeed: nur auf /home, jeder Block nur einmal.
		if (isHome) {
			document.querySelectorAll('.blotter_workshopitempublished').forEach((block) => {
				if (block.hasAttribute(MARK)) return;
				block.setAttribute(MARK, '1');

				const link = block.querySelector('a[data-publishedfileid][data-appid]');
				const controls = block.querySelector('.blotter_control_container > div');
				if (!link || !controls) return;

				// Steam hat bereits einen eigenen Button: kein zweiter.
				if (readNativeState(link.dataset.publishedfileid) !== null) return;

				createSubButton(link.dataset.publishedfileid, link.dataset.appid, controls);
			});
		}

		// Workshop-Listen: Items innerhalb von Aktivitätsblöcken werden übersprungen.
		document.querySelectorAll('.ugc[data-publishedfileid][data-appid]').forEach((item) => {
			if (item.hasAttribute(MARK) || item.closest('.blotter_block')) return;
			item.setAttribute(MARK, '1');

			const fileId = item.dataset.publishedfileid;

			// Hat Steam bereits einen eigenen Button, wird keiner ergänzt.
			if (readNativeState(fileId) !== null) return;

			createSubButton(fileId, item.dataset.appid, item);
		});
	}

	// ------------------------------------------------------------
	// Modul 4: Adult-Bilder entschärfen
	// ------------------------------------------------------------
	function removeBlur() {
		if (!CFG.blurRemoval) return;

		document
		.querySelectorAll(
			'.ugc.has_adult_content img:not([data-deblurred]), .ugc.has_adult_content div.imgWallItem:not([data-deblurred])'
		)
		.forEach((el) => {
			el.style.filter = 'none';
			el.setAttribute('data-deblurred', 'true');
		});
	}

	// ------------------------------------------------------------
	// Modul 5: Aktivitätsfilter (nur /home, benötigt Steams Prototype/Scriptaculous)
	// ------------------------------------------------------------
	function initActivityFilter() {
		if (!CFG.activityFilter || !isHome) return;
		if (typeof Ajax === 'undefined' || typeof Effect === 'undefined') {
			log('Aktivitätsfilter übersprungen: Steam-Bibliotheken fehlen.');
			return;
		}

		const ActivityContainer = document.getElementById('blotter_content');
		if (!ActivityContainer) return;

		let ActivityList = {};
		const ActivityDay = new Date();
		const BaseURL = location.href.split('home')[0];
		let CalendarDates = [];
		let ActivityLinks = [];

		// Nur Antworten auf eigene Requests treiben die Warteschlange voran.
		const ActivityResponder = {
			onComplete: function (request) {
				const url = (request && request.url) || '';
				if (url.indexOf('ajaxgetusernews') !== -1) {
					ActivityLoader();
				}
			}
		};

		function ActivityInitialize() {
			ActivityDay.setHours(0, 0, 0, 0);

			const TmpElem = document.createElement('div');
			TmpElem.innerHTML =
				'<style>' +
				'#blotter_throbber {display:inline-block; position:fixed; left:0; top:0; width:100%; height:100%; margin-top:0; background-color:rgba(0,0,0,0.5); z-index:500;}' +
				'.throbber {position:relative; top:250px;}' +
				'</style>' +
				'<style>' +
				'#ActivityFilter {line-height:0;}' +
				'#cal1 {position:absolute; z-index:10;}' +
				'.calendarBox .days a:hover {width:18px; height:16px; background-color:#D05F29; color:#1F1F1F; border:solid #D05F29 1px; cursor:pointer;}' +
				'.ActivityButtonThin {width:45px;}' +
				'.ActivityButtonWide {width:90px;}' +
				'.ActivityCenter {text-align:center;}' +
				'.ActivityStart {width:90px;}' +
				'.ActivityLength {width:25px;}' +
				'.ActivitySpacer {display:inline-block; margin:5px;}' +
				'.ActivityNames {display:inline-block; width:33%; margin:0; padding:0; border:none; overflow:hidden; text-align:left; vertical-align:top;}' +
				'.ActivityLabel {display:block; white-space:pre;}' +
				'</style>' +
				'<form id="ActivityFilter" class="ActivityCenter">' +
				'<div id="ActivityPlayer1" class="ActivityNames ActivityPlayer"></div>' +
				'<div id="ActivityPlayer2" class="ActivityNames ActivityPlayer"></div>' +
				'<div id="ActivityPlayer3" class="ActivityNames ActivityPlayer"></div>' +
				'<hr id="ActivityHRPlayer" style="display:none;">' +
				'<div id="ActivityGroup1" class="ActivityNames ActivityGroup"></div>' +
				'<div id="ActivityGroup2" class="ActivityNames ActivityGroup"></div>' +
				'<div id="ActivityGroup3" class="ActivityNames ActivityGroup"></div>' +
				'<hr id="ActivityHRGroup" style="display:none;">' +
				'<div id="ActivityGame1" class="ActivityNames ActivityGame"></div>' +
				'<div id="ActivityGame2" class="ActivityNames ActivityGame"></div>' +
				'<div id="ActivityGame3" class="ActivityNames ActivityGame"></div>' +
				'<br id="ActivityBr" class="ActivitySpacer" style="display:none;">' +
				'<div style="float:left;">' +
				'<input id="ActivityStart" type="text" value="Day" class="ActivityCenter ActivityStart">' +
				'<b> + </b>' +
				'<input id="ActivityLength" type="text" value="0" class="ActivityCenter ActivityLength">' +
				'<div class="ActivitySpacer"></div>' +
				'<input type="submit" value="Load" class="btn_green_white_innerfade btn_small_wide ActivityButtonWide">' +
				'</div>' +
				'<div style="display:inline-block;">' +
				'<input id="ActivityAll" type="button" value="All" class="btn_grey_black btn_small_thin ActivityButtonThin">' +
				'<div class="ActivitySpacer"></div>' +
				'<input id="ActivityNone" type="button" value="None" class="btn_grey_black btn_small_thin ActivityButtonThin">' +
				'</div>' +
				'<div style="float:right;">' +
				'<input id="ActivityClear" type="button" value="Clear" class="btn_grey_black btn_small_wide ActivityButtonWide">' +
				'<div class="ActivitySpacer"></div>' +
				'<input id="ActivityShow" type="button" value="Show" class="btn_green_white_innerfade btn_small_wide ActivityButtonWide">' +
				'</div>' +
				'</form>' +
				'<div id="cal1" style="display:none;">' +
				'<div id="calendarBox_cal1" class="calendarBox">' +
				'<div id="monthRow_cal1" class="monthRow">' +
				'<div id="monthNav_cal1" class="monthNav">' +
				'<a><img width="17" height="17" border="0" src="//steamcommunity-a.akamaihd.net/public/images/skin_1/monthBackOn.gif"></a>' +
				'&nbsp;' +
				'<a><img width="17" height="17" border="0" src="//steamcommunity-a.akamaihd.net/public/images/skin_1/monthForwardOn.gif"></a>' +
				'</div>' +
				'<h1 id="monthTitle_cal1" class="monthTitle"></h1>' +
				'</div>' +
				'<div id="weekHead_cal1" class="weekHead">' +
				'<div class="day">S</div><div class="day">M</div><div class="day">T</div><div class="day">W</div>' +
				'<div class="day">T</div><div class="day">F</div><div class="day">S</div>' +
				'</div>' +
				'<div id="days_cal1" class="days"></div>' +
				'</div>' +
				'</div>' +
				'<br>';

			// Calendar-CSS nachladen (Steams eigene Datei).
			const calLink = document.createElement('link');
			calLink.rel = 'stylesheet';
			calLink.href = '//steamcommunity-a.akamaihd.net/public/css/skin_1/calendar.css';
			document.head.appendChild(calLink);

			ActivityContainer.insertBefore(TmpElem, ActivityContainer.firstChild);

			document.getElementById('ActivityFilter').addEventListener('submit', (event) => {
				ActivityDayLoad(ActivityDay.getTime() / 1000);
				event.preventDefault();
			});
			document.getElementById('ActivityStart').addEventListener('focus', () => {
				new Effect.Appear('cal1', { duration: 0.5 });
			});
			document.getElementById('ActivityAll').addEventListener('click', () => ActivityCheckboxes(true));
			document.getElementById('ActivityNone').addEventListener('click', () => ActivityCheckboxes(false));
			document.getElementById('ActivityClear').addEventListener('click', () => {
				ActivityList = {};
				ActivityFilterClear();
				ActivityContentClear();
			});
			document.getElementById('ActivityShow').addEventListener('click', ActivityContentShow);

			const nav = document.getElementById('monthNav_cal1').getElementsByTagName('A');
			nav[0].addEventListener('click', () => ActivityCalendarLoad('cal1', CalendarDates[1], CalendarDates[2]));
			nav[1].addEventListener('click', () => ActivityCalendarLoad('cal1', CalendarDates[3], CalendarDates[4]));

			document.getElementById('ActivityStart').value = ActivityDay.toLocaleDateString();
			ActivityCalendarLoad('cal1', parseInt(ActivityDay.getMonth(), 10) + 1, ActivityDay.getFullYear());
		}

		function ActivityCalendarLoad(CalendarId, NewMonth, NewYear, GroupCalendar) {
			const CalendarURL = GroupCalendar ? '/groups/0_oWassup/' : BaseURL;
			const PostData = { calendarID: CalendarId };

			if (NewMonth !== undefined && NewYear !== undefined) {
				PostData.month = NewMonth;
				PostData.year = NewYear;
			}

			new Ajax.Request(CalendarURL + 'events?action=calendarFeed', {
				method: 'post',
				parameters: PostData,
				onSuccess: function (Data) {
					const Response = Data.responseXML.documentElement;
					const Results = Response.getElementsByTagName('results')[0].firstChild.nodeValue;
					if (Results === 'OK') {
						ActivityCalendarFill(Response);
					} else {
						alert('Error\r\n' + Results);
					}
				},
				onFailure: function (Data) {
					if (!GroupCalendar) {
						new Effect.Highlight('ActivityStart');
						ActivityCalendarLoad(CalendarId, NewMonth, NewYear, true);
					} else if (Data.responseText) {
						alert(Data.statusText + '\r\n' + Data.responseText);
					} else {
						alert(Data.statusText + "\r\nCouldn't load calendar.");
					}
				}
			});
		}

		function ActivityCalendarFill(Response) {
			const CalendarId = Response.getElementsByTagName('calendarID')[0].firstChild.nodeValue;
			const HTMLDays = document.getElementById('days_' + CalendarId);
			const XMLDays = Response.getElementsByTagName('day');
			const NavLinks = Response.getElementsByTagName('monthNav')[0].firstChild.nodeValue;

			CalendarDates = NavLinks.match(/ (\d{1,2}), (\d{4}) [^]* (\d{1,2}), (\d{4}) /);
			document.getElementById('monthTitle_' + CalendarId).textContent =
				Response.getElementsByTagName('monthTitle')[0].firstChild.nodeValue;

			HTMLDays.textContent = '';
			let DayCounter = 0;

			for (let A = 0; A < XMLDays.length; A++) {
				if (DayCounter === 7) {
					DayCounter = 0;
					const Breaker = document.createElement('br');
					Breaker.clear = 'left';
					HTMLDays.appendChild(Breaker);
				}

				const NewDay = document.createElement('a');
				NewDay.textContent = XMLDays[A].firstChild.nodeValue;
				NewDay.id = XMLDays[A].getAttribute('linkID');
				NewDay.className = XMLDays[A].getAttribute('cssClass').replace('noRollover', '');
				NewDay.addEventListener('click', function () {
					ActivityDaySet.call(this);
				});
				HTMLDays.appendChild(NewDay);
				DayCounter++;
			}
		}

		function ActivityDaySet() {
			const parts = this.id.split('_');
			const dateParts = parts[1].split('/');
			const CalendarId = parts[0];
			const ThisDay = new Date('20' + dateParts[2], dateParts[0] - 1, dateParts[1]);

			ActivityDay.setTime(ThisDay.getTime());
			document.getElementById('ActivityStart').value = ThisDay.toLocaleDateString();
			new Effect.Fade(CalendarId, { duration: 0.5 });
		}

		function ActivityFilterClear() {
			const TmpElem = ActivityContainer.getElementsByClassName('ActivityNames');
			for (let A = 0; A < TmpElem.length; A++) {
				TmpElem[A].textContent = '';
			}
			document.getElementById('ActivityBr').style.display = 'none';
			document.getElementById('ActivityHRPlayer').style.display = 'none';
			document.getElementById('ActivityHRGroup').style.display = 'none';
		}

		function ActivityContentClear() {
			const TmpElem = ActivityContainer.getElementsByClassName('blotter_day');
			while (TmpElem.length > 0) {
				TmpElem[0].parentElement.removeChild(TmpElem[0]);
			}
		}

		function ActivityCheckboxes(TargetState) {
			const Checkboxes = document.getElementById('ActivityFilter').getElementsByClassName('ActivityCheckbox');
			for (let A = 0; A < Checkboxes.length; A++) {
				if (Checkboxes[A].checked !== TargetState) {
					Checkboxes[A].checked = TargetState;
				}
			}
		}

		function ActivityDayLoad(LoadingDay) {
			let Period = parseInt(document.getElementById('ActivityLength').value, 10);

			if (isNaN(Period)) {
				new Effect.Highlight('ActivityLength');
				document.getElementById('ActivityLength').value = 0;
				return;
			}

			new Effect.Appear('blotter_throbber', { duration: 0.5 });

			if (Period < 0) {
				Period = Math.abs(Period);
				LoadingDay -= Period * 86400;
			}

			for (; Period >= 0; Period--) {
				const CrtDay = LoadingDay + 86400 * Period;
				ActivityLinks.push(BaseURL + 'ajaxgetusernews/?start=' + CrtDay.toString());
			}

			Ajax.Responders.register(ActivityResponder);
			ActivityLoader();
		}

		function ActivityLoader() {
			if (ActivityLinks.length > 0) {
				StartLoadingBlotter(ActivityLinks.shift());
			} else {
				Ajax.Responders.unregister(ActivityResponder);
				window.g_BlotterNextLoadURL = null;
				if (typeof Blotter_AddHighlightSliders === 'function') {
					Blotter_AddHighlightSliders();
				}
				ActivityParse(ActivityContainer.getElementsByClassName('blotter_block'));
			}
		}

		function ActivityParse(EventContainer) {
			[].forEach.call(EventContainer, function (Match) {
				let EventAuthor;
				let EventType;
				let EventLink;
				let TmpElem;

				if (Match.getElementsByClassName('blotter_author_block').length > 0) {
					TmpElem = Match.getElementsByClassName('blotter_author_block')[0].getElementsByTagName('A');
					for (let A = 0; A < TmpElem.length; A++) {
						if ((TmpElem[A].href.indexOf('/id/') !== -1 || TmpElem[A].href.indexOf('/profiles/') !== -1) && /\S/.test(TmpElem[A].textContent)) {
							EventAuthor = TmpElem[A].textContent;
							EventType = 'Player';
							EventLink = TmpElem[A].href;
							break;
						}
					}
				} else if (Match.getElementsByClassName('blotter_group_announcement_header').length > 0) {
					TmpElem = Match.getElementsByClassName('blotter_group_announcement_header')[0].getElementsByTagName('A');
					for (let A = 0; A < TmpElem.length; A++) {
						if (TmpElem[A].href.indexOf('/groups/') !== -1 && /\S/.test(TmpElem[A].textContent)) {
							EventAuthor = TmpElem[A].textContent;
							EventType = 'Group';
							EventLink = TmpElem[A].href;
							break;
						}
					}
				} else if (Match.getElementsByClassName('blotter_group_announcement_header_ogg').length > 0) {
					TmpElem = Match.getElementsByClassName('blotter_group_announcement_header_ogg')[0].getElementsByTagName('A');
					for (let A = 0; A < TmpElem.length; A++) {
						if (TmpElem[A].href.indexOf('/games/') !== -1 && /\S/.test(TmpElem[A].textContent)) {
							EventAuthor = TmpElem[A].textContent;
							EventType = 'Game';
							EventLink = TmpElem[A].href;
							break;
						}
					}
				} else if (Match.getElementsByClassName('blotter_daily_rollup').length > 0) {
					EventAuthor = 'Gabe Newell Daily';
					EventType = 'Player';
					EventLink = 'http://steamcommunity.com/id/gabelogannewell';
				} else {
					log('Unsortierte Aktivität:', Match.outerHTML);
					return;
				}

				const Id = EventLink.split('/').filter(Boolean).pop();
				if (!Id) return;

				if (!(Id in ActivityList)) {
					ActivityList[Id] = { Name: EventAuthor, Type: EventType, Content: [] };
				}

				Match.style.display = 'none';
				ActivityList[Id].Content.push(Match);
			});

			ActivitySplit();
		}

		function ActivitySplit() {
			const ActivitySorted = { Player: [], Group: [], Game: [] };
			let Types = 0;

			ActivityFilterClear();

			for (const Key in ActivityList) {
				const type = ActivityList[Key].Type;
				if (ActivitySorted[type]) {
					ActivitySorted[type].push({ Id: Key, Name: ActivityList[Key].Name.toLocaleUpperCase() });
				}
			}

			for (const Key in ActivitySorted) {
				ActivitySorted[Key].sort(ActivitySort);
				ActivityFilterShow(ActivitySorted[Key], Key);
				if (ActivitySorted[Key].length > 0) Types++;
			}

			if (Types >= 3) document.getElementById('ActivityHRGroup').style.display = '';
			if (Types >= 2) document.getElementById('ActivityHRPlayer').style.display = '';
			if (Types >= 1) document.getElementById('ActivityBr').style.display = '';
		}

		function ActivitySort(a, b) {
			return +(a.Name > b.Name) || +(a.Name === b.Name) - 1;
		}

		function ActivityFilterShow(Activity, Type) {
			const columns = ActivityContainer.getElementsByClassName('Activity' + Type).length;
			if (Activity.length === 0 || columns === 0) return;

			const WrapPoint = Math.round(Activity.length / columns);
			let DivNumber = 1;
			let Counter = 0;

			Activity.forEach(function (Match) {
				const label = document.createElement('label');
				label.className = 'ActivityLabel';
				label.textContent = ActivityList[Match.Id].Name;

				const checkbox = document.createElement('input');
				checkbox.type = 'checkbox';
				checkbox.value = Match.Id;
				checkbox.className = 'ActivityCheckbox';
				label.insertBefore(checkbox, label.firstChild);

				document.getElementById('Activity' + Type + DivNumber).appendChild(label);
				Counter++;

				if (Counter === WrapPoint * DivNumber && DivNumber < columns) {
					DivNumber++;
				}
			});
		}

		function ActivityContentShow() {
			const Checkboxes = document.getElementById('ActivityFilter').getElementsByClassName('ActivityCheckbox');

			for (let A = 0; A < Checkboxes.length; A++) {
				const entries = ActivityList[Checkboxes[A].value];
				if (!entries) continue;

				if (Checkboxes[A].checked) {
					entries.Content.forEach(function (Match) {
						new Effect.Appear(Match, { duration: 0.5 });
					});
				} else {
					entries.Content.forEach(function (Match) {
						if (Match.style.display !== 'none') {
							Match.style.display = 'none';
						}
					});
				}
			}
		}

		ActivityInitialize();
	}

	// ------------------------------------------------------------
	// Ein einziger, gedrosselter Observer für alle DOM-abhängigen Module
	// ------------------------------------------------------------
	let domTimer = null;

	function domWork() {
		guard('styles', addStyles);
		guard('abo-checkboxen', lockSsaCheckboxes);
		guard('subscribe-buttons', injectSubscribeButtons);
		guard('blur', removeBlur);
	}

	function scheduleDomWork() {
		clearTimeout(domTimer);
		domTimer = setTimeout(domWork, 200);
	}

	// ------------------------------------------------------------
	// Start
	// ------------------------------------------------------------
	guard('altersabfrage', ageBypass);

	whenReady(() => {
		guard('dom-start', domWork);

		const observer = new MutationObserver((mutations) => {
			for (const mutation of mutations) {
				if (mutation.addedNodes.length > 0) {
					scheduleDomWork();
					return;
				}
			}
		});
		observer.observe(document.body, { childList: true, subtree: true });

		if (isHome) {
			guard('aktivitätsfilter', initActivityFilter);
		}
	});
})();