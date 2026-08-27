// ==UserScript==
// @name         Instagram Tweaks QOL+ mit Like
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1
// @description  ←/→ + A/D + Mausrad für Bilder und Posts. Shift springt direkt zwischen Posts. ESC schließt Posts. Entfernt Werbung. Rechtsklick erlaubt. 1-Linksklick IMG Download, KEINE VIDEOS/REELS (Memory Saver).
// @match        https://www.instagram.com/*
// @icon         https://www.instagram.com/favicon.ico
// @grant        GM.download
// @grant        GM.xmlHttpRequest
// @connect      cdninstagram.com
// @connect      instagram.com
// @connect      *
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

// ========== SELEKTOREN (AKTUALISIERT für 2026) ==========
const nextImg = () => document.querySelector('article button[aria-label="Next"], div[role="dialog"] button[aria-label="Next"]');
const prevImg = () => document.querySelector('article button[aria-label="Go back"], div[role="dialog"] button[aria-label="Go back"]');
const nextPgImg = () => document.querySelector('div[role="button"] button[aria-label="Next"]');
const prevPgImg = () => document.querySelector('div[role="button"] button[aria-label="Go back"]');
const nextPost = () => document.querySelector('svg[aria-label="Next"], div[role="dialog"] svg[aria-label="Next"]');
const prevPost = () => document.querySelector('svg[aria-label="Go back"], div[role="dialog"] svg[aria-label="Go back"]');
const closePost = () => document.querySelector('svg[aria-label="Close"], div[aria-label="Schließen"], button[aria-label="Close"]');
const openFirst = () => document.querySelector('[role="tablist"]');
const likePost = () => document.querySelector('svg[aria-label="Like"]');

// ========== REELS IN DER POST-SEQUENZ AUTOMATISCH ÜBERSPRINGEN ==========
const MAX_SKIPS = 15;          // Sicherheitsgrenze gegen Endlosschleifen
let navTimer = null;

const isDialogOpen = () => !!document.querySelector('div[role="dialog"]');

const currentPostIsReel = () => {
	const dialog = document.querySelector('div[role="dialog"]');
	if (!dialog) return false;
	const article = dialog.querySelector('article');
	if (!article) return false;   // noch am Laden → NICHT überspringen
	return !!article.querySelector('video, a[href*="/reel/"]');
};

function navPost(dir) {                              // dir: 1 = weiter, -1 = zurück
	clearInterval(navTimer);                         // vorherigen Lauf abbrechen
	const getBtn = () => (dir === 1 ? nextPost() : prevPost());
	const click = () => getBtn()?.parentElement?.click();

	click();
	let skips = 0;
	let checks = 0;

	navTimer = setInterval(() => {
		if (!isDialogOpen() || skips >= MAX_SKIPS || checks >= 8) {
			clearInterval(navTimer);
			return;
		}
		checks++;
		if (currentPostIsReel()) {
			skips++;
			checks = 0;                              // nach einem Skip neu zählen
			click();
		}
	}, 140);
}

// ========== TASTATURSTEUERUNG ==========
document.addEventListener('keydown', event => {
	if (!location.pathname.match(/^\/$|^\/reels\/|^\/direct\/|^\/accounts\/|^\/your_activity\/|^\/.*\/saved\//g)) {
		event.stopPropagation();
		const key = event.key.toLowerCase();

		switch (true) {
			case (event.shiftKey && (event.key === 'ArrowRight' || key === 'd')):
				navPost(1);
				break;
			case (event.key === 'ArrowRight' || key === 'd'):
				if (nextImg()) {
					nextImg().click();
				} else if (nextPost()) {
					navPost(1);
				} else if (openFirst()) {
					openFirst().nextSibling?.querySelector('a')?.click();
				} else {
					nextPgImg()?.click();
				}
				break;
			case (event.shiftKey && (event.key === 'ArrowLeft' || key === 'a')):
				navPost(-1);
				break;
			case (event.key === 'ArrowLeft' || key === 'a'):
				if (prevImg()) {
					prevImg().click();
				} else if (prevPost()) {
					navPost(-1);
				} else {
					prevPgImg()?.click();
				}
				break;
			case (event.key === 'Escape'):
				closePost()?.click();
				break;
		}
	}
});

// ========== RECHTSKLICK: SCHLIESST POSTS (NUR BEI BILDERN, KEIN KONTEXTMENÜ) ==========
document.addEventListener("contextmenu", (event) => {
	const target = event.target;
	const isImage = target.tagName === 'IMG';

	const closeBtn = document.querySelector(
		'svg[aria-label="Close"], ' +
		'div[aria-label="Schließen"], ' +
		'button[aria-label="Close"], ' +
		'div[role="dialog"] button[aria-label="Close"], ' +
		'div[role="dialog"] svg[aria-label="Close"]'
	);

	if (closeBtn && isImage) {
		event.preventDefault();
		event.stopPropagation();

		const actualButton = closeBtn.closest('button, div[role="button"]') || closeBtn;

		setTimeout(() => {
			actualButton.click();
		}, 10);

		return false;
	}
});

// ========== SRCSET ENTFERNEN: IMMER ORIGINAL-AUFLÖSUNG ==========
(function () {
	'use strict';

	function enforceOriginalRes() {
		document.querySelectorAll('img[srcset]').forEach(img => {
			// Nur Instagram-CDN-Bilder – Avatare/Icons bleiben normal
			if (img.src.includes('cdninstagram.com')) {
				img.removeAttribute('srcset');
				img.removeAttribute('sizes');
			}
		});
	}

	enforceOriginalRes();

	const observer = new MutationObserver(enforceOriginalRes);
	observer.observe(document.body, {
		childList: true,
		subtree: true,
		attributes: true,
		attributeFilter: ['srcset']   // nur srcset beobachten = kaum Performance-Kosten
	});
})();

// ========== MAUSRADSTEUERUNG ==========
window.addEventListener('wheel', function(event) {
	if (location.pathname.match(/p/)) {
		if (event.deltaY > 0) {
			if (nextImg()) {
				nextImg().click();
			} else if (nextPost()) {
				navPost(1);
			} else if (openFirst()) {
				openFirst().nextSibling?.querySelector('a')?.click();
			} else {
				nextPgImg()?.click();
			}
		} else {
			if (prevImg()) {
				prevImg().click();
			} else if (prevPost()) {
				navPost(-1);
			} else {
				prevPgImg()?.click();
			}
		}
	}
});

// ========== RECHTSKLICK ZUM SPEICHERN ERLAUBT ==========
(function () {
	let css = `
    ._ovg3g, ._si7dy, ._9AhH0, ._aagw,
    .x1qjc9v5.x972fbf.xcfux6l.x1qhh985.xm0m39n.x9f619.x78zum5.xdt5ytf.x2lah0s.xk390pu
    .xdj266r.x11i5rnm.xat24cr.x1mh8g0r.xexx8yu.x4uap5.x18d9i69.xkhd6sd.xggy1nq
    .x11njtxf.x5yr21d.x10l6tqk.x17qophe.x13vifvy.xh8yej3 {
        display: none !important;
    }
    `;
	if (typeof GM_addStyle !== "undefined") {
		GM_addStyle(css);
	} else {
		const styleNode = document.createElement("style");
		styleNode.appendChild(document.createTextNode(css));
		(document.querySelector("head") || document.documentElement).appendChild(styleNode);
	}
	document.addEventListener('contextmenu', e => e.preventDefault());
})();

// ========== OVERLAY UEBER BILDER ENTFERNEN ZUM DOWNLOADEN ==========
(function () {
	'use strict';

	const TARGET_CLASSES = ['x1ey2m1c', 'xtijo5x', 'x1o0tod', 'x10l6tqk', 'x13vifvy'];

	function removeOverlayDivs() {
		const selector = TARGET_CLASSES.map(c => `.${c}`).join('');
		const divs = document.querySelectorAll(`div${selector}`);

		divs.forEach(div => {
			if (!div.children.length && !div.textContent.trim()) {
				div.remove();
			}
		});
	}

	removeOverlayDivs();

	const observer = new MutationObserver(() => removeOverlayDivs());
	observer.observe(document.body, { childList: true, subtree: true });
})();

// ========== 1-CLICK-BILD-DOWNLOAD + LIKE + WEITER ==========
(function () {
	'use strict';

	//     class HttpError extends Error {
	//         constructor(verb, response) {
	//             super(`HTTP request ${verb}.`, { cause: response });
	//         }
	//     }

	//     function httpRequest(method, url) {
	//         return new Promise((resolve, reject) => {
	//             function fail(verb) {
	//                 return error => reject(new HttpError(verb, error));
	//             }

	//             GM.xmlHttpRequest({
	//                 method,
	//                 url: url.href,
	//                 onload: resolve,
	//                 onabort: fail('aborted'),
	//                 ontimeout: fail('timed out'),
	//                 responseType: 'blob',
	//             });
	//         });
	//     }

	//     function httpDownload(url, name) {
	//         return new Promise((resolve, reject) => {
	//             function fail(verb) {
	//                 return error => reject(new HttpError(verb, error));
	//             }

	//             GM.download({
	//                 url: url.href,
	//                 name,
	//                 onload: () => resolve(),
	//                 onabort: fail('aborted'),
	//                 ontimeout: fail('timed out'),
	//                 responseType: 'blob',
	//             });
	//         });
	//     }

	//     const lineSeparator = '\r\n';
	//     const headerSeparator = ": ";

	//     function parseHeaders(headersString) {
	//         return headersString.split(lineSeparator).reduce((accumulator, line) => {
	//             const pivot = line.indexOf(headerSeparator);
	//             if (pivot === -1) return accumulator;
	//             const name = line.slice(0, pivot).trim().toLowerCase();
	//             const value = line.slice(pivot + headerSeparator.length).trim();
	//             accumulator[name] = value;
	//             return accumulator;
	//         }, {});
	//     }

	//     function filterFilename(name) {
	//         const match = /^.+\.(?:jpe?g|png|webp|heic)$/iu.exec(name)?.[0];
	//         return match?.replace(/\.(webp|heic)$/i, '.jpeg');
	//     }

	//     async function queryFilename(url) {
	//         const response = await httpRequest('HEAD', url);
	//         const disposition = parseHeaders(response.responseHeaders)['content-disposition'];
	//         if (disposition != null) {
	//             const serverName = /^(?:attachment|inline)\s*;\s*filename="([^"]+)"/iu.exec(disposition)?.[1];
	//             if (serverName != null) {
	//                 return filterFilename(serverName);
	//             }
	//         }
	//     }

	//     function readFilename(url) {
	//         const branch = url.pathname;
	//         const leaf = branch.slice(branch.lastIndexOf('/') + 1);
	//         return filterFilename(leaf);
	//     }

	//     function sleep(ms) {
	//         return new Promise(resolve => setTimeout(resolve, ms));
	//     }

	//     async function isImageTallEnough(url) {
	//         const image = new Image();
	//         image.src = url.href;
	//         await new Promise(resolve => image.onload = resolve);
	//         return image.height > 1000;
	//     }

	//     async function downloadImage(url, name, image) {
	//         const oldOpacity = image.style.opacity ?? 1;
	//         image.style.opacity = 1;
	//         await Promise.all([httpDownload(url, name), sleep(100)]);
	//         image.style.opacity = oldOpacity;
	//     }

	//     // NEUSTE BEGINN
	//     async function handleImageDownload(event, imageElement) {
	//         const url = new URL(imageElement.src, location.origin);
	//         const name = (typeof readFilename === 'function' ? readFilename(url) : null) ?? (typeof queryFilename === 'function' ? await queryFilename(url) : "download.jpg");

	//         if (!name) {
	//             console.error("Kein gültiger Dateiname ermittelt.");
	//             return;
	//         }

	//         event.preventDefault();
	//         event.stopPropagation();

	//         const isTallEnough = typeof isImageTallEnough === 'function' ? await isImageTallEnough(url) : true;

	//         if (isTallEnough) {
	//             if (typeof downloadImage === 'function') {
	//                 downloadImage(url, name, imageElement).catch(console.error);
	//             } else {
	//                 //console.log("Mock Download:", name);
	//             }
	//         } else {
	//             console.warn("Bild nicht groß genug – kein Download gestartet:", url.href);
	//         }
	//     }

	// Klick-Event Listener
	document.addEventListener('click', async event => {
		const target = event.target;
		const url = location.href;

		if (url.includes("instagram.com/explore/")) {
			return;
		}

		if (url.includes("instagram.com/p/") || url === "https://www.instagram.com/" || url === "https://instagram.com/") {
			if (target.tagName === 'IMG') {
				const article = target.closest('article');

				if (article) {
					let nextButton = article.querySelector('button[aria-label="Next"]');

					if (!nextButton) {
						const likeSvg = article.querySelector('svg[aria-label="Like"]');
						if (likeSvg) {
							const likeBtn = likeSvg.closest('[role="button"]') || likeSvg.closest('button');
							if (likeBtn) {
								likeBtn.click();
								await new Promise(r => setTimeout(r, 200));
							}
						}

						const allNextIcons = document.querySelectorAll('svg[aria-label="Next"]');
						for (const icon of allNextIcons) {
							const btn = icon.closest('button');
							if (btn) {
								nextButton = btn;
								break;
							}
						}
					}

					if (nextButton) {
						setTimeout(() => {
							nextButton.click();
						}, 100);
					}
				}
			}
		}
	});
	/*
    document.addEventListener('contextmenu', async event => {
        const target = event.target;
        // Fall 3: normale
        if (location.href.includes("instagram.com/p/")) {
            // Hinweis: Selektoren ggf. prüfen, da Instagram Klassen oft ändert
            const normal = target.closest("div._aagu div._aagv img");
            if (target.tagName === 'IMG') {
                await handleImageDownload(event, target);
            }
            return;
        }
    });
    */
	// NEUSTE ENDE
})();

// ========== MEMORY SAVER v5 ==========
(function () {
	'use strict';

	// ----- CONFIG -----
	const MAX_POSTS = 50;
	const CLEANUP_THRESHOLD = 70;
	const PER_ROW = 5;

	// ----- CSS (nur Stories-/Reels-Strip ausblenden) -----
	const style = document.createElement('style');
	style.textContent = `
        div[role="presentation"] > div[aria-label="Stories"],
        div[role="presentation"] > div[aria-label="Reels"] {
            display: none !important;
        }
    `;
	document.head.appendChild(style);

	// ----- HELPERS -----

	/** Videos pausieren. Dialog: Reel komplett entfernen. Feed: display:none. */
	function hideVideos(root) {
		if (!root || !root.querySelectorAll) return;
		for (const video of root.querySelectorAll('video')) {
			video.pause();
			const article = video.closest('article');
			if (!article || article.dataset.scriptHidden) continue;
			article.dataset.scriptHidden = '1';

			if (article.closest('div[role="dialog"]')) {
				// NICHT remove()! navPost erkennt das Reel über das <video> im Artikel.
				article.style.visibility = 'hidden';
			} else {
				// Home-Feed: visibility:hidden statt display:none (Infinite Scroll intakt)
				article.style.visibility = 'hidden';
			}
		}
	}

	/** Entfernt alte <article>, wenn der Feed zu lang wird. */
	function cleanupPosts() {
		const articles = document.querySelectorAll('article:not([data-script-cleaned])');
		if (articles.length < CLEANUP_THRESHOLD) return;
		const excess = articles.length - MAX_POSTS
		for (let i = 0; i < excess; i++) {
			const post = articles[i];
			const rect = post.getBoundingClientRect();
			if (rect.bottom > 0 && rect.top < window.innerHeight) continue;
			post.dataset.scriptCleaned = '1';
			post.querySelectorAll('img').forEach(img => {
				img.src = '';
				img.removeAttribute('src');
			});
			post.remove();
			// if (location.pathname !== '/') post.remove();
		}
	}

	/** Profil-Grid: Reels entfernen + Reihen auf 5 Bilder auffüllen. */
	function rebalanceGrid() {
		const allRows = [...document.querySelectorAll('main div._ac7v')].filter(r =>
																																						r.querySelector('a[href*="/p/"], a[href*="/reel/"]')
																																					 );
		const rows = allRows.filter(r => !allRows.some(o => o !== r && o.contains(r)));
		if (!rows.length) return;

		rows.forEach(row => {
			[...row.children].forEach(cell => {
				if (cell.querySelector('a[href*="/reel/"]')) cell.remove();
			});
		});

		const cells = [];
		rows.forEach(row => {
			[...row.children].forEach(cell => {
				if (cell.querySelector('a[href*="/p/"]')) cells.push(cell);
			});
		});

		cells.forEach(cell => {
			cell.style.flexBasis = '20%';
			cell.style.maxWidth = '20%';
			cell.style.minWidth = '20%';
		});

		cells.forEach((cell, i) => {
			const target = rows[Math.floor(i / PER_ROW)];
			if (target && cell.parentElement !== target) {
				target.appendChild(cell);
			}
		});

		rows.forEach(row => {
			if (!row.children.length) row.remove();
		});
	}

	/** Stories-/Reels-Strip oben im Feed entfernen. */
	function stripHeaderBlocks(root) {
		if (!root) return;
		const headerSelectors = 'div[aria-label="Stories"], div[aria-label="Reels"]';
		const matches = root.matches?.(headerSelectors)
		? [root]
		: root.querySelectorAll?.(headerSelectors) ?? [];
		matches.forEach(n => n.remove());
	}

	// ----- DEBOUNCED MAIN LOOP -----
	let scheduled = false;
	function scheduleScrub() {
		if (scheduled) return;
		scheduled = true;
		requestAnimationFrame(() => {
			scheduled = false;
			hideVideos(document);
			rebalanceGrid();
			stripHeaderBlocks(document);
			cleanupPosts();
		});
	}

	// ----- INIT -----
	function init() {
		if (document.body) {
			scheduleScrub();
			new MutationObserver(scheduleScrub).observe(document.body, { childList: true, subtree: true });
		} else {
			new MutationObserver((_, obs) => {
				if (document.body) { obs.disconnect(); init(); }
			}).observe(document.documentElement, { childList: true });
		}
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', init, { once: true });
	} else {
		init();
	}
})();

// ========== DISABLE DOUBLE TAP TO LIKE ==========
(function() {
	'use strict';
	function preventDoubleTapToLike(event) {
		const target = event.target;
		if (target.tagName?.toLowerCase() === 'img' ||
				target.closest('article') ||
				target.closest('[role="presentation"]')) {
			event.stopPropagation();
			event.preventDefault();
			return false;
		}
	}
	document.addEventListener('dblclick', preventDoubleTapToLike, true);
})();

// ========== FULL-SIZE MEDIA SCROLL WALL ==========
!function(){"use strict";var e="profile";const t=window;var a=t.userId,n=!0;const i=document.createElement("div");function o(){document.location.href.match(/https:\/\/(www\.)?instagram.com\/?(\?|$|#)/)?(e="home",s()):document.location.href.match(/\/tagged\//)?(e="tagged",r()):document.location.href.match(/\/explore\//)?e="explore":document.location.href.match(/https:\/\/(www\.)?instagram.com\/p\//)?e="post":(e="profile",r())}function r(){if(a=(a=a||document.body.innerHTML.match(/profilePage_(\d+)/)?.[1])||document.body.innerHTML.match(/<a author_id="(\d+)" class="heKAw"/)?.[1])s();else{let e=indexedDB.open("redux");e.onsuccess=function(t){let n=e.result,i=(n.transaction("paths")?.objectStore("paths"),n.transaction("paths")?.objectStore("paths")?.get("users.usernameToId"));i.onsuccess=function(e){let t=i?.result,n=document.location.href.match(/https:\/\/(?:www\.)?instagram.com\/([^\/]{3,})/)?.[1];a=t?.[n],a?s():function(){let e=document.location.href;if(!e.match(/https:\/\/(?:www\.)?instagram.com\/([^\/]{3,})\/?$/))return;e+="?__a=1",fetch(e).then(e=>e.json()).then(e=>{a=e?.graphql?.user?.id,a&&s()})}()}}}}function s(){let e=Array.from(document.getElementsByTagName("script")),t=e.find(e=>e.src&&e.src.match(/ProfilePageContainer.js/)),a=e.find(e=>e.src&&e.src.match(/ConsumerLibCommons.js/)),i=e.find(e=>e.src&&e.src.match(/Consumer.js/)),o=e.find(e=>e.src&&e.src.match(/miOdM842jTv\.js/));o=null;var r=!1,s=!1,c=!1;a&&fetch(a.src).then(e=>e.text()).then(e=>{s=e.match(/profilePosts\.byUserId\.get.*?queryId:"([a-f0-9]+)"/)?.[1];let t=e.match(/instagramWebDesktopFBAppId='(\d+)'/)?.[1],a=e.match(/ASBD_ID='(\d+)'/)?.[1];s&&n&&d(s,r,c,t,a)}),t&&fetch(t.src).then(e=>e.text()).then(e=>{s=e.match(/profilePosts\.byUserId\.get.*?queryId:"([a-f0-9]+)"/)?.[1];let t=e.match(/instagramWebDesktopFBAppId='(\d+)'/)?.[1],a=e.match(/ASBD_ID='(\d+)'/)?.[1];s&&n&&d(s,r,c,t,a)}),i&&fetch(i.src).then(e=>e.text()).then(e=>{s=e.match(/profilePosts\.byUserId\.get[^;]+queryId:\s*"([a-f0-9]+)"/)?.[1];let t=e.match(/instagramWebDesktopFBAppId='(\d+)'/)?.[1],a=e.match(/ASBD_ID='(\d+)'/)?.[1];s&&n&&d(s,r,c,t,a)});n&&d(-1)}function d(o=0,r=0,s=0,c=936619743392459,u=129477,_=null){let p;n=!1,c=c||936619743392459,u=u||129477;let f={responseType:"json",credentials:"include",referrerPolicy:"no-referrer"};if("profile"==e){if(!a)return;let e={id:a,first:12};_&&(e.after=_);encodeURIComponent(JSON.stringify(e));p=`https://i.instagram.com/api/v1/feed/user/${a}/?count=12`,_&&(p+=`&max_id=${_}`),f.headers={"X-IG-App-ID":c,"X-ASBD-ID":u,"X-CSRFToken":t._sharedData?.config?.csrf_token}}if("tagged"==e){if(!a)return;p=`https://i.instagram.com/api/v1/usertags/${a}/feed/?count=12`,_&&(p+=`&max_id=${_}`),f.headers={"X-IG-App-ID":c,"X-ASBD-ID":u,"X-CSRFToken":t._sharedData?.config.csrf_token}}if("home"==e){p="https://i.instagram.com/api/v1/feed/timeline/";let e=new URLSearchParams;e.set("is_async_ads_rti",0),e.set("is_async_ads_double_request",0),e.set("rti_delivery_backend",0),e.set("is_async_ads_in_headload_enabled",0),e.set("devide_id",t._sharedData?.device_id),_&&e.set("max_id",_),f.body=e,f.method="POST",f.headers={"X-IG-App-ID":c,"X-ASBD-ID":u,"X-CSRFToken":t._sharedData?.config.csrf_token}}fetch(p,f).then(e=>e.json()).then(e=>{let t,a,n;t=e.data?.user.edge_owner_to_timeline_media,a=t?.page_info.end_cursor||e.next_max_id,n=t?.edges.map(e=>e.node)||e.items||e.feed_items?.map(e=>e.media_or_ad).filter(e=>e);let _=document.querySelector("#igBigContainer");if(!_){i.innerHTML='<div id="igBigContainer" style="background-color: #000;width: 100%;height: 100%;z-index: 999;position: fixed;top: 0;left: 0;overflow: scroll;overflow-x: hidden;">\n                    <div id="igAllImages" style="display:block; text-align:center;"></div></div>',_=i.firstElementChild;let e=document.createElement("body");document.body=e,document.body.appendChild(_),XMLHttpRequest.prototype.send=e=>{};let t=document.createElement("style");t.type="text/css",m(t),document.body.appendChild(t),window.addEventListener("resize",e=>m(t)),h()}let p=_.firstElementChild;for(let e of n)l(e,p);if(a){let e=document.querySelector("#igAllImages a:nth-last-of-type(3)")||document.querySelector("#igAllImages a:last-of-type");_.onscroll=t=>{let n=document.documentElement.clientHeight||window.innerHeight||0;e.getBoundingClientRect().top-800<n&&(_.onscroll=null,d(o,r,s,c,u,a))}}})}function c(e){let t=null,a=0,n=e?.display_resources||e?.image_versions2?.candidates;for(let e of n){let n=e?.width||e?.config_width||0,i=e?.height||e?.config_height||0,o=Math.max(n,i);o>a&&(a=o,t=e?.url||e?.src)}return t}function l(e,t){let a=e?.shortcode||e?.code,n=e?.edge_sidecar_to_children?.edges?.map(e=>e.node)||e?.carousel_media||[e];for(let e=0;e<n.length;e++){let i=n[e],o=document.createElement("a");o.href=`https://www.instagram.com/p/${a}/`;if(o.title="",!(i?.is_video||i?.is_unified_video||i?.video_duration)){if(i?.ad_id||"Sponsored"===i?.label)return;o.innerHTML+=`<img src="${c(i)}">`,t.appendChild(o)}}}function m(e){let t=document.documentElement.clientWidth||window.innerWidth||0;document.documentElement.clientHeight||window.innerHeight;e.innerHTML=`\n#igAllImages img {\n  max-height: 470px;\n  max-width: ${.49*t}px;\n  padding: 3px;\n}\n`}function h(){let e=document.createElement("style");e.type="text/css",e.innerHTML="\n\n/*#loadallbutton {\n  padding-top: 40px;\n}*/\n",document.body.appendChild(e)}t.trustedTypes&&t.trustedTypes.createPolicy&&t.trustedTypes.createPolicy("default",{createHTML:e=>e});const u='<a aria-selected="false" class="_9VEo1 oajrlxb2 g5ia77u1 qu0x051f esr5mh6w e9989ue4 r7d6kgcz rq0escxv nhd2j8a9 nc684nl6 p7hjln8o kvgmc6g5 cxmmr5t8 oygrvhab hcukyx3x jb3vyjys rz4wbd8a qt6c0cv9 a8nywdso i1ao9s8h esuyzwwr f1sip0of lzcic4wl _aa-z _a6hd" role="tab" tabindex="0" id="loadallbutton"><span class="qzihg"><span class="_08DtY">Load Images</span></span></a>',_='<article class="_ab6k _ab6l _ab6m _aatb _aatc _aate _aatf _aath _aati _8Rm4L bLWKA M9sTE _1gNme L_LMM SgTZ1 Tgarh ePUX4" role="presentation" tabindex="-1" style="cursor: pointer;" id="loadallbutton">\n    <div class="_ab8w  _ab94 _ab99 _ab9h _ab9m _ab9p qF0y9 Igw0E IwRSH YBx95 _4EzTm" style="max-height: inherit; max-width: inherit;">\n        <div class="_aasi _aasj UE9AK">\n            <div class="_ab8w  _ab94 _ab97 _ab9i _ab9k _ab9p qF0y9 Igw0E rBNOH CcYR1 ybXk5 _4EzTm">\n                <header class="_aaqw _aaqx Ppjfr">\n                    <div class="_aap6 _aap7 _aapa Jv7Aj mArmR pZp3x">\n                        <div class="_aarf _aarg _aaqq RR-M- mrq0Z" aria-disabled="true" role="button" tabindex="-1">\n                            <svg aria-label="" class="_8-yf5" color="#262626" fill="#262626" role="img" width="22" height="22" viewBox="0 0 24 20">\n                                <rect fill="none" height="18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" width="18" x="3" y="3"></rect>\n                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="9.015" x2="9.015" y1="3" y2="21"></line>\n                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="14.985" x2="14.985" y1="3" y2="21"></line>\n                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="9.015" y2="9.015"></line>\n                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="14.985" y2="14.985"></line>\n                            </svg>\n                        </div>\n                    </div>\n                    <div class="_aaqy _aaq- o-MQd z8cbW">\n                        <div class=" _aar1 RqtMr">\n                            <div class="_aaqt e1e1d">\n                                <div class="_aacl _aaco _aacw _aacx _aad6 _aade">\n                                    <span class="_aap6 _aap7 _aap8 Jv7Aj mArmR MqpiF"><a class="oajrlxb2 g5ia77u1 qu0x051f esr5mh6w e9989ue4 r7d6kgcz rq0escxv nhd2j8a9 nc684nl6 p7hjln8o kvgmc6g5 cxmmr5t8 oygrvhab hcukyx3x jb3vyjys rz4wbd8a qt6c0cv9 a8nywdso i1ao9s8h esuyzwwr f1sip0of lzcic4wl _acan _acao _acat _acaw _a6hd sqdOP yWX7d _8A5w5 ZIAjV" tabindex="0">Load Images</a></span>\n                                </div>\n                            </div>\n                        </div>\n                    </div>\n                </header>\n            </div>\n        </div>\n    </div>\n</article>\n';!function e(){let t=document.querySelector("#loadallbutton"),a=null;t||document.location.href.includes("instagram.com/p/")||(a=document.querySelector("div.fx7hk, div[role*=tablist]"),a?(h(),i.innerHTML=u,t=i.firstElementChild,t.onclick=o,a.appendChild(t)):(a=document.querySelector("._aac4._aac5._aac6._aac7, ._aac4._aac5._aac6"),a=document.querySelector("._aam1._aam2._aam5"),a=document.querySelector("._ab6o._ab6q"),a=document.querySelector("._aalv._aalx._aalz"),a=document.querySelector("._aak6"),a=a||document.querySelector("main > div.MxEZm"),a&&(h(),i.innerHTML=_,t=i.firstElementChild,t.onclick=o,a.prepend(t)))),a||window.setTimeout(e,50)}()}();