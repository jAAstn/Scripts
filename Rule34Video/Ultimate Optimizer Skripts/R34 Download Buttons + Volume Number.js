// ==UserScript==
// @name         R34 Download Buttons + Volume Number
// @namespace    http://tampermonkey.net/
// @version      1.5
// @description  Direct video download buttons and volume percentage display
// @match        https://rule34video.com/video/*
// @match        *://*.rule34video.com/video/*
// @run-at       document-start
// @icon         https://www.google.com/s2/favicons?sz=64&domain=rule34video.com
// @grant        none
// ==/UserScript==

(function() {
  'use strict';

  // Toggle for replacing the sound icon with a number (1 - enabled, 0 - disabled)
  const CHANGE_SOUND_ICON_TO_NUMBER = 1;

  // Zero volume threshold
  const ZERO = 0.0;

  // Inject button and volume styles
  function injectStyles() {
    if (document.getElementById('r34-video-download-style')) return;
    const style = document.createElement('style');
    style.id = 'r34-video-download-style';
    style.textContent = `
      .vp-btn[data-sheet="download"] {
        display: none;
      }
      #r34-quick-dl-bar {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        align-items: center;
        margin-top: 10px;
        margin-bottom: 10px;
        z-index: 100;
      }
      .r34-dl-btn {
        display: inline-flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        width: auto;
        padding-top: 5px;
        padding-bottom: 5px;
        padding-left: 14px;
        padding-right: 14px;
        background-color: #24282e;
        border: 1px solid #373d46;
        border-radius: 8px;
        text-decoration: none;
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        box-sizing: border-box;
        gap: 2px;
        transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.1s ease;
      }
      .r34-dl-btn:hover {
        background-color: #313740;
        border-color: #c65d5d;
      }
      .r34-dl-btn:active {
        transform: translateY(1px);
      }
      .r34-dl-quality {
        font-size: 15px;
        font-weight: 700;
        line-height: 17px;
        color: #ffffff;
      }
      .r34-dl-size {
        font-size: 12px;
        font-weight: 500;
        line-height: 14px;
        color: #9aa0a6;
      }
      ${CHANGE_SOUND_ICON_TO_NUMBER ? `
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
      ` : ''}
    `;
    (document.head || document.documentElement).appendChild(style);
  }

  // Intercept click to restore 100% volume when at zero
  if (CHANGE_SOUND_ICON_TO_NUMBER) {
    window.addEventListener('click', (e) => {
      const target = e.target;
      if (!target || !target.closest) return;

      const video = document.querySelector('video');
      if (!video || video.volume > ZERO) return;

      const mute = target.closest('a.fp-mute');
      const slider = target.closest('.fp-volumeslider');
      let hit = Boolean(mute);

      if (slider) {
        const r = slider.getBoundingClientRect();
        hit = (e.clientX - r.left) / r.width <= ZERO;
      }
      if (!hit) return;

      e.stopImmediatePropagation();
      e.preventDefault();
      video.muted = false;
      video.volume = 1;
    }, true);
  }

  // Get download links
  const getDownloadItems = () => {
    const sheetLinks = Array.from(document.querySelectorAll('.vp-sheet[data-sheet="download"] a.tag_item_download, .vp-sheet[data-sheet="download"] a'));
    if (sheetLinks.length > 0) {
      const items = sheetLinks.map(a => {
        const text = (a.textContent || '').trim().replace(/\s+/g, ' ');
        const rawLabel = text.replace(/MP4\s*/gi, '').trim();
        const match = rawLabel.match(/(\d+p|4k)/i);
        const label = match ? (match[1].toLowerCase() === '4k' ? '4K' : match[1]) : rawLabel;

        const metaEl = a.querySelector('.vp-sheet__meta');
        const size = metaEl ? metaEl.textContent.trim() : '';

        return {
          label: label,
          size: size,
          url: a.href
        };
      }).filter(item => Boolean(item.url));
      return { src: 'sheet', items };
    }

    // Fallback source only after full page load
    if (document.readyState === 'complete' && typeof window.flashvars === 'object' && window.flashvars !== null) {
      const fv = window.flashvars;
      const urls = [
        { url: fv.video_alt_url4, label: fv.video_alt_url4_text || '4K' },
        { url: fv.video_alt_url3, label: fv.video_alt_url3_text || '1080p' },
        { url: fv.video_alt_url2, label: fv.video_alt_url2_text || '720p' },
        { url: fv.video_alt_url,  label: fv.video_alt_url_text  || '480p' },
        { url: fv.video_url,      label: fv.video_url_text      || '360p' }
      ];
      const items = urls.filter(u => Boolean(u.url)).map(u => ({
        label: u.label.toUpperCase() === '4K' ? '4K' : u.label,
        size: '',
        url: u.url
      }));
      return { src: 'flash', items };
    }

    return { src: '', items: [] };
  };

  // Render button bar
  const renderDownloadBar = () => {
    const mountTarget = document.querySelector('.video_container') || document.querySelector('.player');
    if (!mountTarget) return;

    const { src, items } = getDownloadItems();
    if (items.length === 0) return;

    let dlBar = document.getElementById('r34-quick-dl-bar');
    if (dlBar && dlBar.previousElementSibling === mountTarget && (dlBar.dataset.src === 'sheet' || src !== 'sheet')) {
      return;
    }

    if (!dlBar) {
      dlBar = document.createElement('div');
      dlBar.id = 'r34-quick-dl-bar';
    } else {
      dlBar.innerHTML = '';
    }
    dlBar.dataset.src = src;

    items.forEach(item => {
      const btn = document.createElement('a');
      btn.className = 'r34-dl-btn';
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

      dlBar.appendChild(btn);
    });

    mountTarget.insertAdjacentElement('afterend', dlBar);
  };

  // Update volume value
  const updateVolumePercent = (levelBar, muteBtn) => {
    const rawWidth = levelBar.style.width || '';
    const match = rawWidth.match(/([\d.]+)%/);
    let value = match ? Math.round(parseFloat(match[1])) : 0;
    if (value >= 99) value = 100;
    muteBtn.textContent = `${value}%`;
  };

  // Attach volume observer
  const initVolumeObserver = () => {
    if (!CHANGE_SOUND_ICON_TO_NUMBER) return;

    const container = document.querySelector('.fp-volume');
    const muteBtn = container?.querySelector('.fp-mute');
    const levelBar = container?.querySelector('.fp-volumelevel');

    if (!container || !muteBtn || !levelBar) return;
    if (levelBar._volObsAttached) return;

    const observer = new MutationObserver(() => updateVolumePercent(levelBar, muteBtn));
    observer.observe(levelBar, { attributes: true, attributeFilter: ['style'] });
    levelBar._volObsAttached = true;

    updateVolumePercent(levelBar, muteBtn);
  };

  // Initialize interface components
  const init = () => {
    injectStyles();
    renderDownloadBar();
    initVolumeObserver();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  // Re-render after full page load
  window.addEventListener('load', init);

  // Observe document structure changes
  const observer = new MutationObserver(() => {
    injectStyles();
    renderDownloadBar();
    initVolumeObserver();
  });

  observer.observe(document.documentElement, {
    childList: true,
    subtree: true
  });
})();