// ==UserScript==
// @name         Instagram Tweaks QOL+ mit Like
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2.0
// @description  ←/→ + A/D + Mausrad für Bilder und Posts. Shift springt direkt zwischen Posts. ESC schließt Posts. Entfernt Werbung. Rechtsklick erlaubt. 1-Linksklick auf IMG: Like + Weiter – KEINE VIDEOS/REELS (Memory Saver).
// @match        https://www.instagram.com/*
// @icon         https://www.instagram.com/favicon.ico
// @grant        GM_addStyle
// @tag          Eigene Scripts
// @noframes
// ==/UserScript==

(function() {
    'use strict';

    // Duplicate-Guard (verhindert Doppel-Ausführung, falls alte Skripte noch aktiv sind)
    if (window.__igTweaksQOLActive) return;
    window.__igTweaksQOLActive = true;

(() => {
  // src/selectors.js
  var nextImg = () => document.querySelector('article button[aria-label="Next"], div[role="dialog"] button[aria-label="Next"]');
  var prevImg = () => document.querySelector('article button[aria-label="Go back"], div[role="dialog"] button[aria-label="Go back"]');
  var nextPgImg = () => document.querySelector('div[role="button"] button[aria-label="Next"]');
  var prevPgImg = () => document.querySelector('div[role="button"] button[aria-label="Go back"]');
  var nextPost = () => document.querySelector('svg[aria-label="Next"], div[role="dialog"] svg[aria-label="Next"]');
  var prevPost = () => document.querySelector('svg[aria-label="Go back"], div[role="dialog"] svg[aria-label="Go back"]');
  var closePost = () => document.querySelector('svg[aria-label="Close"], div[aria-label="Schlie\xDFen"], button[aria-label="Close"]');
  var openFirst = () => document.querySelector('[role="tablist"]');
  var isDialogOpen = () => !!document.querySelector('div[role="dialog"]');
  var currentPostIsReel = () => {
    const dialog = document.querySelector('div[role="dialog"]');
    if (!dialog) return false;
    const article = dialog.querySelector("article");
    if (!article) return false;
    return !!article.querySelector('video, a[href*="/reel/"]');
  };

  // src/reel-skip.js
  var MAX_SKIPS = 15;
  var navTimer = null;
  function navPost(dir) {
    clearInterval(navTimer);
    const getBtn = () => dir === 1 ? nextPost() : prevPost();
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
        checks = 0;
        click();
      }
    }, 140);
  }

  // src/navigation.js
  var IGNORED_ROUTES = /^\/$|^\/reels\/|^\/direct\/|^\/accounts\/|^\/your_activity\/|^\/.*\/saved\//g;
  document.addEventListener("keydown", (event) => {
    if (!location.pathname.match(IGNORED_ROUTES)) {
      event.stopPropagation();
      const key = event.key.toLowerCase();
      switch (true) {
        case (event.shiftKey && (event.key === "ArrowRight" || key === "d")):
          navPost(1);
          break;
        case (event.key === "ArrowRight" || key === "d"):
          if (nextImg()) {
            nextImg().click();
          } else if (nextPost()) {
            navPost(1);
          } else if (openFirst()) {
            openFirst().nextSibling?.querySelector("a")?.click();
          } else {
            nextPgImg()?.click();
          }
          break;
        case (event.shiftKey && (event.key === "ArrowLeft" || key === "a")):
          navPost(-1);
          break;
        case (event.key === "ArrowLeft" || key === "a"):
          if (prevImg()) {
            prevImg().click();
          } else if (prevPost()) {
            navPost(-1);
          } else {
            prevPgImg()?.click();
          }
          break;
        case event.key === "Escape":
          closePost()?.click();
          break;
      }
    }
  });
  window.addEventListener("wheel", function(event) {
    if (location.pathname.match(/p/)) {
      if (event.deltaY > 0) {
        if (nextImg()) {
          nextImg().click();
        } else if (nextPost()) {
          navPost(1);
        } else if (openFirst()) {
          openFirst().nextSibling?.querySelector("a")?.click();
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
  document.addEventListener("contextmenu", (event) => {
    const target = event.target;
    const isImage = target.tagName === "IMG";
    const closeBtn = document.querySelector(
      'svg[aria-label="Close"], div[aria-label="Schlie\xDFen"], button[aria-label="Close"], div[role="dialog"] button[aria-label="Close"], div[role="dialog"] svg[aria-label="Close"]'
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

  // src/rightclick-save.js
  (function() {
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
    document.addEventListener("contextmenu", (e) => e.preventDefault());
  })();

  // src/original-res.js
  (function() {
    "use strict";
    function enforceOriginalRes() {
      document.querySelectorAll("img[srcset]").forEach((img) => {
        if (img.src.includes("cdninstagram.com")) {
          img.removeAttribute("srcset");
          img.removeAttribute("sizes");
        }
      });
    }
    enforceOriginalRes();
    const observer = new MutationObserver(enforceOriginalRes);
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["srcset"]
      // nur srcset beobachten = kaum Performance-Kosten
    });
  })();

  // src/overlay-removal.js
  (function() {
    "use strict";
    const TARGET_CLASSES = ["x1ey2m1c", "xtijo5x", "x1o0tod", "x10l6tqk", "x13vifvy"];
    function removeOverlayDivs() {
      const selector = TARGET_CLASSES.map((c) => `.${c}`).join("");
      const divs = document.querySelectorAll(`div${selector}`);
      divs.forEach((div) => {
        if (!div.children.length && !div.textContent.trim()) {
          div.remove();
        }
      });
    }
    removeOverlayDivs();
    const observer = new MutationObserver(() => removeOverlayDivs());
    observer.observe(document.body, { childList: true, subtree: true });
  })();

  // src/like-next.js
  (function() {
    "use strict";
    document.addEventListener("click", async (event) => {
      const target = event.target;
      const url = location.href;
      if (url.includes("instagram.com/explore/")) {
        return;
      }
      if (url.includes("instagram.com/p/") || url === "https://www.instagram.com/" || url === "https://instagram.com/") {
        if (target.tagName === "IMG") {
          const article = target.closest("article");
          if (article) {
            let nextButton = article.querySelector('button[aria-label="Next"]');
            if (!nextButton) {
              const likeSvg = article.querySelector('svg[aria-label="Like"]');
              if (likeSvg) {
                const likeBtn = likeSvg.closest('[role="button"]') || likeSvg.closest("button");
                if (likeBtn) {
                  likeBtn.click();
                  await new Promise((r) => setTimeout(r, 200));
                }
              }
              const allNextIcons = document.querySelectorAll('svg[aria-label="Next"]');
              for (const icon of allNextIcons) {
                const btn = icon.closest("button");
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
  })();

  // src/memory-saver.js
  (function() {
    "use strict";
    const MAX_POSTS = 50;
    const CLEANUP_THRESHOLD = 70;
    const PER_ROW = 5;
    const style = document.createElement("style");
    style.textContent = `
        div[role="presentation"] > div[aria-label="Stories"],
        div[role="presentation"] > div[aria-label="Reels"] {
            display: none !important;
        }
    `;
    document.head.appendChild(style);
    function hideVideos(root) {
      if (!root || !root.querySelectorAll) return;
      for (const video of root.querySelectorAll("video")) {
        video.pause();
        const article = video.closest("article");
        if (!article || article.dataset.scriptHidden) continue;
        article.dataset.scriptHidden = "1";
        if (article.closest('div[role="dialog"]')) {
          article.style.visibility = "hidden";
        } else {
          article.style.visibility = "hidden";
        }
      }
    }
    function cleanupPosts() {
      const articles = document.querySelectorAll("article:not([data-script-cleaned])");
      if (articles.length < CLEANUP_THRESHOLD) return;
      const excess = articles.length - MAX_POSTS;
      for (let i = 0; i < excess; i++) {
        const post = articles[i];
        const rect = post.getBoundingClientRect();
        if (rect.bottom > 0 && rect.top < window.innerHeight) continue;
        post.dataset.scriptCleaned = "1";
        post.querySelectorAll("img").forEach((img) => {
          img.src = "";
          img.removeAttribute("src");
        });
        post.remove();
      }
    }
    function rebalanceGrid() {
      const allRows = [...document.querySelectorAll("main div._ac7v")].filter(
        (r) => r.querySelector('a[href*="/p/"], a[href*="/reel/"]')
      );
      const rows = allRows.filter((r) => !allRows.some((o) => o !== r && o.contains(r)));
      if (!rows.length) return;
      rows.forEach((row) => {
        [...row.children].forEach((cell) => {
          if (cell.querySelector('a[href*="/reel/"]')) cell.remove();
        });
      });
      const cells = [];
      rows.forEach((row) => {
        [...row.children].forEach((cell) => {
          if (cell.querySelector('a[href*="/p/"]')) cells.push(cell);
        });
      });
      cells.forEach((cell) => {
        cell.style.flexBasis = "20%";
        cell.style.maxWidth = "20%";
        cell.style.minWidth = "20%";
      });
      cells.forEach((cell, i) => {
        const target = rows[Math.floor(i / PER_ROW)];
        if (target && cell.parentElement !== target) {
          target.appendChild(cell);
        }
      });
      rows.forEach((row) => {
        if (!row.children.length) row.remove();
      });
    }
    function stripHeaderBlocks(root) {
      if (!root) return;
      const headerSelectors = 'div[aria-label="Stories"], div[aria-label="Reels"]';
      const matches = root.matches?.(headerSelectors) ? [root] : root.querySelectorAll?.(headerSelectors) ?? [];
      matches.forEach((n) => n.remove());
    }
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
    function init() {
      if (document.body) {
        scheduleScrub();
        new MutationObserver(scheduleScrub).observe(document.body, { childList: true, subtree: true });
      } else {
        new MutationObserver((_, obs) => {
          if (document.body) {
            obs.disconnect();
            init();
          }
        }).observe(document.documentElement, { childList: true });
      }
    }
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", init, { once: true });
    } else {
      init();
    }
  })();

  // src/double-tap.js
  (function() {
    "use strict";
    function preventDoubleTapToLike(event) {
      const target = event.target;
      if (target.tagName?.toLowerCase() === "img" || target.closest("article") || target.closest('[role="presentation"]')) {
        event.stopPropagation();
        event.preventDefault();
        return false;
      }
    }
    document.addEventListener("dblclick", preventDoubleTapToLike, true);
  })();

  // src/scroll-wall.js
  (function() {
    "use strict";
    const win = window;
    let mode = "profile";
    let userId = win.userId || null;
    let canFetch = true;
    const holder = document.createElement("div");
    function determineMode() {
      if (document.location.href.match(/https:\/\/(www\.)?instagram.com\/?(\?|$|#)/)) {
        mode = "home";
        startFeed();
      } else if (document.location.href.match(/\/tagged\//)) {
        mode = "tagged";
        resolveUserId();
      } else if (document.location.href.match(/\/explore\//)) {
        mode = "explore";
      } else if (document.location.href.match(/https:\/\/(www\.)?instagram.com\/p\//)) {
        mode = "post";
      } else {
        mode = "profile";
        resolveUserId();
      }
    }
    function resolveUserId() {
      userId = userId || document.body.innerHTML.match(/profilePage_(\d+)/)?.[1] || document.body.innerHTML.match(/<a author_id="(\d+)" class="heKAw"/)?.[1];
      if (userId) {
        startFeed();
        return;
      }
      const openReq = indexedDB.open("redux");
      openReq.onsuccess = function() {
        const db = openReq.result;
        const store = db.transaction("paths")?.objectStore("paths");
        const getReq = store?.get("users.usernameToId");
        getReq.onsuccess = function() {
          const map = getReq?.result;
          const username = document.location.href.match(/https:\/\/(?:www\.)?instagram.com\/([^/]{3,})/)?.[1];
          userId = map?.[username];
          if (userId) {
            startFeed();
          } else {
            let url = document.location.href;
            if (!url.match(/https:\/\/(?:www\.)?instagram.com\/([^/]{3,})\/?$/)) return;
            url += "?__a=1";
            fetch(url).then((res) => res.json()).then((data) => {
              userId = data?.graphql?.user?.id;
              if (userId) startFeed();
            });
          }
        };
      };
    }
    function startFeed() {
      const scripts = Array.from(document.getElementsByTagName("script"));
      const profileContainer = scripts.find((s) => s.src && s.src.match(/ProfilePageContainer.js/));
      const consumerLibCommons = scripts.find((s) => s.src && s.src.match(/ConsumerLibCommons.js/));
      const consumer = scripts.find((s) => s.src && s.src.match(/Consumer.js/));
      const tryStart = (scriptEl, regex) => {
        if (!scriptEl) return;
        fetch(scriptEl.src).then((res) => res.text()).then((text) => {
          const queryId = text.match(regex)?.[1];
          const fbAppId = text.match(/instagramWebDesktopFBAppId='(\d+)'/)?.[1];
          const asbdId = text.match(/ASBD_ID='(\d+)'/)?.[1];
          if (queryId && canFetch) fetchFeed(fbAppId, asbdId);
        });
      };
      tryStart(consumerLibCommons, /profilePosts\.byUserId\.get.*?queryId:"([a-f0-9]+)"/);
      tryStart(profileContainer, /profilePosts\.byUserId\.get.*?queryId:"([a-f0-9]+)"/);
      tryStart(consumer, /profilePosts\.byUserId\.get[^;]+queryId:\s*"([a-f0-9]+)"/);
      if (canFetch) fetchFeed();
    }
    function fetchFeed(appId = 936619743392459, asbdId = 129477, cursor = null) {
      let url;
      canFetch = false;
      appId = appId || 936619743392459;
      asbdId = asbdId || 129477;
      const fetchOpts = {
        responseType: "json",
        credentials: "include",
        referrerPolicy: "no-referrer"
      };
      if (mode === "profile") {
        if (!userId) return;
        url = `https://i.instagram.com/api/v1/feed/user/${userId}/?count=12`;
        if (cursor) url += `&max_id=${cursor}`;
        fetchOpts.headers = {
          "X-IG-App-ID": appId,
          "X-ASBD-ID": asbdId,
          "X-CSRFToken": win._sharedData?.config?.csrf_token
        };
      }
      if (mode === "tagged") {
        if (!userId) return;
        url = `https://i.instagram.com/api/v1/usertags/${userId}/feed/?count=12`;
        if (cursor) url += `&max_id=${cursor}`;
        fetchOpts.headers = {
          "X-IG-App-ID": appId,
          "X-ASBD-ID": asbdId,
          "X-CSRFToken": win._sharedData?.config.csrf_token
        };
      }
      if (mode === "home") {
        url = "https://i.instagram.com/api/v1/feed/timeline/";
        const params = new URLSearchParams();
        params.set("is_async_ads_rti", 0);
        params.set("is_async_ads_double_request", 0);
        params.set("rti_delivery_backend", 0);
        params.set("is_async_ads_in_headload_enabled", 0);
        params.set("devide_id", win._sharedData?.device_id);
        if (cursor) params.set("max_id", cursor);
        fetchOpts.body = params;
        fetchOpts.method = "POST";
        fetchOpts.headers = {
          "X-IG-App-ID": appId,
          "X-ASBD-ID": asbdId,
          "X-CSRFToken": win._sharedData?.config.csrf_token
        };
      }
      fetch(url, fetchOpts).then((res) => res.json()).then((data) => {
        let pageInfo, endCursor, items;
        pageInfo = data.data?.user.edge_owner_to_timeline_media;
        endCursor = pageInfo?.page_info.end_cursor || data.next_max_id;
        items = pageInfo?.edges.map((e) => e.node) || data.items || data.feed_items?.map((e) => e.media_or_ad).filter((e) => e);
        let container = document.querySelector("#igBigContainer");
        if (!container) {
          holder.innerHTML = '<div id="igBigContainer" style="background-color: #000;width: 100%;height: 100%;z-index: 999;position: fixed;top: 0;left: 0;overflow: scroll;overflow-x: hidden;">\n                    <div id="igAllImages" style="display:block; text-align:center;"></div></div>';
          container = holder.firstElementChild;
          const body = document.createElement("body");
          document.body = body;
          document.body.appendChild(container);
          XMLHttpRequest.prototype.send = () => {
          };
          const styleEl = document.createElement("style");
          styleEl.type = "text/css";
          applyWallCss(styleEl);
          document.body.appendChild(styleEl);
          window.addEventListener("resize", () => applyWallCss(styleEl));
          appendFooterStyle();
        }
        const imageWall = container.firstElementChild;
        for (const item of items) renderMediaNode(item, imageWall);
        if (endCursor) {
          const probe = document.querySelector("#igAllImages a:nth-last-of-type(3)") || document.querySelector("#igAllImages a:last-of-type");
          container.onscroll = () => {
            const viewport = document.documentElement.clientHeight || window.innerHeight || 0;
            if (probe.getBoundingClientRect().top - 800 < viewport) {
              container.onscroll = null;
              fetchFeed(appId, asbdId, endCursor);
            }
          };
        }
      });
    }
    function pickBestImage(item) {
      let best = null;
      let maxDimension = 0;
      const candidates = item?.display_resources || item?.image_versions2?.candidates;
      for (const candidate of candidates) {
        const width = candidate?.width || candidate?.config_width || 0;
        const height = candidate?.height || candidate?.config_height || 0;
        const dimension = Math.max(width, height);
        if (dimension > maxDimension) {
          maxDimension = dimension;
          best = candidate?.url || candidate?.src;
        }
      }
      return best;
    }
    function renderMediaNode(item, container) {
      const shortcode = item?.shortcode || item?.code;
      const media = item?.edge_sidecar_to_children?.edges?.map((e) => e.node) || item?.carousel_media || [item];
      for (let i = 0; i < media.length; i++) {
        const node = media[i];
        const link = document.createElement("a");
        link.href = `https://www.instagram.com/p/${shortcode}/`;
        link.title = "";
        if (node?.is_video || node?.is_unified_video || node?.video_duration) continue;
        if (node?.ad_id || "Sponsored" === node?.label) return;
        link.innerHTML += `<img src="${pickBestImage(node)}">`;
        container.appendChild(link);
      }
    }
    function applyWallCss(styleEl) {
      const width = document.documentElement.clientWidth || window.innerWidth || 0;
      styleEl.innerHTML = `
#igAllImages img {
  max-height: 470px;
  max-width: ${0.49 * width}px;
  padding: 3px;
}
`;
    }
    function appendFooterStyle() {
      const el = document.createElement("style");
      el.type = "text/css";
      el.innerHTML = `

/*#loadallbutton {
  padding-top: 40px;
}*/
`;
      document.body.appendChild(el);
    }
    if (win.trustedTypes && win.trustedTypes.createPolicy) {
      win.trustedTypes.createPolicy("default", { createHTML: (html) => html });
    }
    const TAB_MARKUP = `<a aria-selected="false" class="_9VEo1 oajrlxb2 g5ia77u1 qu0x051f esr5mh6w e9989ue4 r7d6kgcz rq0escxv nhd2j8a9 nc684nl6 p7hjln8o kvgmc6g5 cxmmr5t8 oygrvhab hcukyx3x jb3vyjys rz4wbd8a qt6c0cv9 a8nywdso i1ao9s8h esuyzwwr f1sip0of lzcic4wl _aa-z _a6hd" role="tab" tabindex="0" id="loadallbutton"><span class="qzihg"><span class="_08DtY">Load Images</span></span></a>`;
    const POST_MARKUP = `<article class="_ab6k _ab6l _ab6m _aatb _aatc _aate _aatf _aath _aati _8Rm4L bLWKA M9sTE _1gNme L_LMM SgTZ1 Tgarh ePUX4" role="presentation" tabindex="-1" style="cursor: pointer;" id="loadallbutton">
    <div class="_ab8w  _ab94 _ab99 _ab9h _ab9m _ab9p qF0y9 Igw0E IwRSH YBx95 _4EzTm" style="max-height: inherit; max-width: inherit;">
        <div class="_aasi _aasj UE9AK">
            <div class="_ab8w  _ab94 _ab97 _ab9i _ab9k _ab9p qF0y9 Igw0E rBNOH CcYR1 ybXk5 _4EzTm">
                <header class="_aaqw _aaqx Ppjfr">
                    <div class="_aap6 _aap7 _aapa Jv7Aj mArmR pZp3x">
                        <div class="_aarf _aarg _aaqq RR-M- mrq0Z" aria-disabled="true" role="button" tabindex="-1">
                            <svg aria-label="" class="_8-yf5" color="#262626" fill="#262626" role="img" width="22" height="22" viewBox="0 0 24 20">
                                <rect fill="none" height="18" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" width="18" x="3" y="3"></rect>
                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="9.015" x2="9.015" y1="3" y2="21"></line>
                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="14.985" x2="14.985" y1="3" y2="21"></line>
                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="9.015" y2="9.015"></line>
                                <line fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" x1="21" x2="3" y1="14.985" y2="14.985"></line>
                            </svg>
                        </div>
                    </div>
                    <div class="_aaqy _aaq- o-MQd z8cbW">
                        <div class=" _aar1 RqtMr">
                            <div class="_aaqt e1e1d">
                                <div class="_aacl _aaco _aacw _aacx _aad6 _aade">
                                    <span class="_aap6 _aap7 _aap8 Jv7Aj mArmR MqpiF"><a class="oajrlxb2 g5ia77u1 qu0x051f esr5mh6w e9989ue4 r7d6kgcz rq0escxv nhd2j8a9 nc684nl6 p7hjln8o kvgmc6g5 cxmmr5t8 oygrvhab hcukyx3x jb3vyjys rz4wbd8a qt6c0cv9 a8nywdso i1ao9s8h esuyzwwr f1sip0of lzcic4wl _acan _acao _acat _acaw _a6hd sqdOP yWX7d _8A5w5 ZIAjV" tabindex="0">Load Images</a></span>
                                </div>
                            </div>
                        </div>
                    </div>
                </header>
            </div>
        </div>
    </div>
</article>
`;
    (function injectLoadAllButton() {
      let button = document.querySelector("#loadallbutton");
      let target = null;
      if (!button && !document.location.href.includes("instagram.com/p/")) {
        target = document.querySelector("div.fx7hk, div[role*=tablist]");
        if (target) {
          appendFooterStyle();
          holder.innerHTML = TAB_MARKUP;
          button = holder.firstElementChild;
          button.onclick = determineMode;
          target.appendChild(button);
        } else {
          target = document.querySelector("._aak6") || document.querySelector("main > div.MxEZm");
          if (target) {
            appendFooterStyle();
            holder.innerHTML = POST_MARKUP;
            button = holder.firstElementChild;
            button.onclick = determineMode;
            target.prepend(button);
          }
        }
      }
      if (!target) window.setTimeout(injectLoadAllButton, 50);
    })();
  })();
})();

})();
