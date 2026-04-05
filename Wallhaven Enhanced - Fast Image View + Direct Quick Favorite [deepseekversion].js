// ==UserScript==
// @name         Wallhaven Enhanced - Fast Image View + Direct Quick Favorite
// @namespace    userscript.wallhaven.enhanced
// @version      2.0
// @description  Rechtsklick für großes Bild + Direktes Hinzufügen zu Collection ohne Overlay
// @match        https://wallhaven.cc/*
// @grant        none
// @icon         https://www.google.com/s2/favicons?domain=wallhaven.cc
// ==/UserScript==

(function () {
  'use strict';

  // ==================== KONFIGURATION ====================
  // ÄNDERE DIESE ZAHL ZU DEINER COLLECTION ID!
  const COLLECTION_ID = 269504;  // ← HIER DEINE COLLECTION ID EINTRAGEN
  // =======================================================

  const ACCENT = "rgb(128, 175, 255)";

  // ==================== STYLES (von fastview.js) ====================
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

  // ==================== HELPER FUNKTIONEN ====================
  const addStyles = () => {
    const style = document.createElement("style");
    style.textContent = STYLE;
    document.head.appendChild(style);
  };

  // Notification anzeigen
  function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
      position: fixed;
      bottom: 20px;
      right: 20px;
      background: ${type === 'success' ? '#4CAF50' : '#f44336'};
      color: white;
      padding: 10px 20px;
      border-radius: 5px;
      z-index: 100000;
      font-family: Arial, sans-serif;
      font-size: 14px;
      box-shadow: 0 2px 5px rgba(0,0,0,0.2);
      animation: fadeInOut 2s ease-in-out;
    `;

    const style = document.createElement('style');
    style.textContent = `
      @keyframes fadeInOut {
        0% { opacity: 0; transform: translateY(20px); }
        15% { opacity: 1; transform: translateY(0); }
        85% { opacity: 1; transform: translateY(0); }
        100% { opacity: 0; transform: translateY(-20px); }
      }
    `;
    document.head.appendChild(style);
    document.body.appendChild(notification);

    setTimeout(() => {
      notification.remove();
    }, 2000);
  }

  // CSRF Token holen
  function getToken() {
    const metaToken = document.querySelector('meta[name="csrf-token"]');
    if (metaToken && metaToken.getAttribute('content')) {
      return metaToken.getAttribute('content');
    }

    const favLink = document.querySelector('a[href*="/favorites/quickFav?"]');
    if (favLink) {
      const match = favLink.href.match(/_token=([^&]+)/);
      if (match) return match[1];
    }

    return null;
  }

  // Wallpaper ID aus Element holen
  function getWallpaperId(element) {
    const figure = element.closest('figure');
    if (figure && figure.dataset.wallpaperId) {
      return figure.dataset.wallpaperId;
    }

    const href = element.getAttribute('href');
    if (href) {
      const match = href.match(/\/favorites\/fav\/([^\/?]+)/);
      if (match) return match[1];
    }

    return null;
  }

  // Zur Collection hinzufügen
  async function addToCollection(wallpaperId, collectionId, csrfToken) {
    const url = `https://wallhaven.cc/favorites/quickFav?wallHashid=${wallpaperId}&collectionId=${collectionId}&_token=${csrfToken}`;

    try {
      const response = await fetch(url, {
        method: 'GET',
        credentials: 'same-origin',
        headers: {
          'X-Requested-With': 'XMLHttpRequest'
        }
      });

      if (response.ok) {
        console.log(`✅ Wallpaper ${wallpaperId} added to collection ${collectionId}`);
        showNotification('Added to collection!', 'success');
        return true;
      } else {
        console.error(`❌ Failed to add wallpaper ${wallpaperId}: ${response.status}`);
        showNotification('Failed to add to collection', 'error');
        return false;
      }
    } catch (error) {
      console.error('Error adding to collection:', error);
      showNotification('Error adding to collection', 'error');
      return false;
    }
  }

  // ==================== FAST VIEW (von fastview.js) ====================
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

  // ==================== FAVORITE BUTTON HANDLER ====================
  function handleFavoriteClick(event) {
    const button = event.currentTarget;
    const wallpaperId = getWallpaperId(button);

    if (!wallpaperId) {
      console.error('Could not find wallpaper ID');
      return;
    }

    const token = getToken();
    if (!token) {
      console.error('Could not get CSRF token');
      showNotification('Error: Could not get token', 'error');
      return;
    }

    event.preventDefault();
    event.stopPropagation();

    addToCollection(wallpaperId, COLLECTION_ID, token);
  }

  function attachFavoriteListeners() {
    const favButtons = document.querySelectorAll('.thumb-btn-fav, a[original-title="Add to favorites"]');

    favButtons.forEach(button => {
      button.removeEventListener('click', handleFavoriteClick);
      button.addEventListener('click', handleFavoriteClick);
    });
  }

  // ==================== MUTATION OBSERVER (für dynamischen Content) ====================
  function setupObserver() {
    const observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        if (mutation.addedNodes.length) {
          attachFavoriteListeners();
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // ==================== INITIALISIERUNG ====================
  const run = () => {
    addStyles();

    // Fast View initialisieren
    const showViewer = initImageViewer();

    // Rechtsklick für Fast View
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

    // Direct Favorite initialisieren
    setTimeout(() => {
      attachFavoriteListeners();
      setupObserver();
      console.log('✅ Wallhaven Enhanced Script geladen');
      console.log(`📁 Verwendete Collection ID: ${COLLECTION_ID}`);
      console.log('🖱️ Fast View: Rechtsklick auf Thumbnails');
      console.log('⭐ Direktes Favorisieren: Klick auf Stern-Button');
    }, 1000);
  };

  // Script starten
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", run);
  } else {
    run();
  }
})();