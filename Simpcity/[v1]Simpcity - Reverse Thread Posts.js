// ==UserScript==
// @name         Simpcity - Reverse Thread Posts
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1
// @description  Adds a toggle button inside every .block-outer on simpcity.cr thread pages. Click to switch .block-body.js-replyNewMessageContainer from block to flex column-reverse, click again to revert.
// @match        https://simpcity.cr/threads/*
// @grant        GM_addStyle
// @icon         https://i.imgur.com/dwQoMTK.png
// @tag          Eigene Scripts
// ==/UserScript==

(function () {
	"use strict";

	GM_addStyle(`
    body.sc-reverse-posts .block-body.js-replyNewMessageContainer {
        display: flex !important;
        flex-direction: column-reverse !important;
    }
.block-outer.js-threadStatusField {
    display: none;
}
  `);

	const ICON_DOWN = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;"><line x1="12" y1="5" x2="12" y2="19"></line><polyline points="19 12 12 19 5 12"></polyline></svg>`;
	const ICON_UP   = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:-2px;margin-right:4px;"><line x1="12" y1="19" x2="12" y2="5"></line><polyline points="5 12 12 5 19 12"></polyline></svg>`;

	function buildButton(initialReversed = false) {
		const group = document.createElement("div");
		group.className = "buttonGroup";

		const link = document.createElement("a");
		link.href = "#";
		link.className = "button--link button rippleButton sc-reverse-btn";
		link.setAttribute("aria-expanded", String(initialReversed));
		link.setAttribute("role", "button");

		const renderLabel = (reversed) => {
			link.innerHTML = `<span class="button-text">${reversed ? ICON_UP : ICON_DOWN}${reversed ? "Normal Order" : "Reverse Posts"}</span>`;
		};
		renderLabel(initialReversed);

		link.addEventListener("click", (e) => {
			e.preventDefault();
			const reversed = !document.body.classList.contains("sc-reverse-posts");
			document.body.classList.toggle("sc-reverse-posts", reversed);
			renderLabel(reversed);
			link.setAttribute("aria-expanded", String(reversed));
		});

		group.appendChild(link);
		return group;
	}

	function injectInto(blockOuter) {
		if (blockOuter.querySelector(":scope > .sc-reverse-host")) return;
		const host = document.createElement("div");
		host.className = "block-outer-opposite sc-reverse-host";
		host.appendChild(buildButton());
		blockOuter.appendChild(host);
	}

	function injectAll() {
		document.querySelectorAll(".block-outer").forEach(injectInto);
	}

	const run = () => injectAll();

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", run);
	} else {
		run();
	}

	const mo = new MutationObserver(() => {
		if (document.querySelector(".block-outer:not(:has(> .sc-reverse-host))")) {
			injectAll();
		}
	});
	mo.observe(document.body, { childList: true, subtree: true });
})();