// ==UserScript==
// @name         Fileditchfiles CSS,Cleaner & Reorder
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      2
// @description  Ändert die Reihenfolge (Preview vor Pathline) und entfernt Share, Report und Footer.
// @match        *://*fileditchfiles.me/*
// @tag          Eigene Scripts
// @run-at       document-end
// @grant        GM_addStyle
// @icon         https://i.imgur.com/GVApOwt.png
// ==/UserScript==
/*
^https:\/\/fileditchfiles.*
*/

(function() {
    'use strict';

    GM_addStyle(`
  video {
    border-radius: 0px !important;
    width: 100%;
    max-height: 2931px !important;
    height: 100vh !important;
  }
  .wrap {
    width: 100%;
    border-radius: 0px;
    padding: 5px;
    max-width: none;
    margin: -30px 0 0 0;
    border: 0px solid rgba(255, 255, 255, .08);
  }
  .foot { display: none; }
  .controls { margin: 30px 0px 5px 0px; }
  .preview { margin-top: -11.5px; margin-bottom: 0px; }
  .btn {
    padding: 5px 5px;
    border-radius: 0px;
    margin: -23px 0px -4px 0px;
  }
  button#share-button,
  a.btn.btn-alt { display: none; }
  .notif { display: none; }
  .brand { margin-bottom: 8px; }
  .preview .plyr:not(.plyr--fullscreen-active) .plyr__video-wrapper {
    max-height: none;
    background: #000;
  }
  .preview .plyr { border-radius: 0px; }
  body {
    margin-top: 0px !important;
    padding-top: 0px;
    padding-bottom: 0px;
    padding-right: 0px !important;
    padding-left: 0px !important;
    margin-right: 0px !important;
  }
  div#modern_scroll {
    display: none !important;
    overflow-y: hidden;
  }
`);

    // Elemente im DOM auswählen
    const wrap = document.querySelector('.wrap');
    const preview = document.querySelector('.preview');
    const pathline = document.querySelector('.pathline');
    const controls = document.querySelector('.controls');
    const foot = document.querySelector('.foot');
    const shareBtn = document.getElementById('share-button');

    // 1. Reihenfolge ändern: Preview VOR die Pathline schieben
    if (wrap && preview && pathline) {
        wrap.insertBefore(preview, pathline);
    }

    // 2. Share-Button entfernen
    if (shareBtn) {
        shareBtn.remove();
    }

    // 3. Report-Link entfernen
    // Sucht spezifisch nach dem Link in den Controls, der zur report.php führt
    if (controls) {
        const reportBtn = controls.querySelector('a[href*="report.php"]');
        if (reportBtn) {
            reportBtn.remove();
        }
    }

    // 4. Footer (foot) vollständig entfernen
    if (foot) {
        foot.remove();
    }

})();