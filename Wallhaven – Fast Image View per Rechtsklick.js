// ==UserScript==
// @name         Wallhaven – Fast Image View per Rechtsklick
// @namespace    userscript.wallhaven.imageview
// @version      1.0
// @description  Zeigt bei Rechtsklick auf ein Thumbnail das große Bild direkt an (ähnlich wie Rule34-FastView)
// @match        https://wallhaven.cc/*
// @grant        none
// @icon         https://www.google.com/s2/favicons?domain=wallhaven.cc
// ==/UserScript==

(function () {
  'use strict';

  const ACCENT = "rgb(128, 175, 255)";

  const STYLE = `
    :root { --accent: ${ACCENT}; }
    .loading::before {
      content: '';
      width: 50px;
      height: 50px;
      display: block;
      border-radius: 50%;
      border: 10px solid rgb(255,255,255);
      border-top: var(--accent) 10px solid;
      position: fixed;
      animation: 1s infinite loading-ani;
      left: calc(50% - 25px);
      top: calc(50% - 25px);
      z-index: 999999;
    }
    .image-view {
      position: fixed;
      left: 0; top: 0;
      width: 100vw; height: 100vh;
      background-color: rgba(0,0,0,0.8);
      z-index: 999998;
    }
    .image-view img {
      max-height: 100%;
      max-width: 100%;
      margin: auto;
      position: absolute;
      top: 0; left: 0; right: 0; bottom: 0;
      background-color: rgba(0,0,0,0.1);
    }
    .image-view .close-button {
      position: fixed;
      top: 10px; right: 10px;
      width: 30px; height: 30px;
      cursor: pointer;
      z-index: 999999;
    }
    .image-view .close-button::before,
    .image-view .close-button::after {
      content: '';
      position: absolute;
      width: 100%;
      height: 3px;
      background-color: white;
      top: 50%;
      left: 0;
    }
    .image-view .close-button::before {
      transform: rotate(45deg);
    }
    .image-view .close-button::after {
      transform: rotate(-45deg);
    }
    @keyframes loading-ani {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;

  const addStyles = () => {
    const style = document.createElement("style");
    style.textContent = STYLE;
    document.head.appendChild(style);
  };

  const fetchDocument = async (url) => {
    const res = await fetch(url);
    const text = await res.text();
    return new DOMParser().parseFromString(text, "text/html");
  };

  const initImageViewer = () => {
    const viewer = document.createElement("div");
    viewer.className = "image-view";
    viewer.style.opacity = "0";
    viewer.style.pointerEvents = "none";

    const closeBtn = document.createElement("div");
    closeBtn.className = "close-button";
    viewer.appendChild(closeBtn);

    document.body.appendChild(viewer);

    let currentImg = null;

    const show = (src) => {
      if (currentImg) currentImg.remove();
      const img = new Image();
      img.src = src;
      viewer.insertBefore(img, closeBtn);
      viewer.style.opacity = "1";
      viewer.style.pointerEvents = "auto";
      currentImg = img;
    };

    const close = () => {
      viewer.style.opacity = "0";
      viewer.style.pointerEvents = "none";
      if (currentImg) {
        currentImg.remove();
        currentImg = null;
      }
    };

    closeBtn.addEventListener("click", close);
    viewer.addEventListener("contextmenu", e => { e.preventDefault(); close(); });
    viewer.addEventListener("click", e => {
      if (e.target === viewer || (currentImg && currentImg.contains(e.target))) {
        setTimeout(close, 150);
      }
    });

    return show;
  };

  const run = () => {
    addStyles();
    const showViewer = initImageViewer();

    document.body.addEventListener("contextmenu", async (e) => {
      const thumb = e.target.closest("figure.thumb");
      if (!thumb) return;

      e.preventDefault();

      const link = thumb.querySelector("a.preview")?.href;
      if (!link) return;

      const doc = await fetchDocument(link);
      const fullImg = doc.querySelector("img[id='wallpaper']")?.src;

      if (fullImg) {
        showViewer(fullImg);
      } else {
        console.warn("Kein Bild gefunden in:", link);
      }
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();
