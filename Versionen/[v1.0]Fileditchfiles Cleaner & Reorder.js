// ==UserScript==
// @name         Fileditchfiles Cleaner & Reorder
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1.0
// @description  Ändert die Reihenfolge (Preview vor Pathline) und entfernt Share, Report und Footer.
// @match        *://*fileditchfiles.me/*
// @tag          Eigene Scripts
// @grant        none
// @run-at       document-end
// @icon         https://i.imgur.com/GVApOwt.png
// ==/UserScript==
/*
^https:\/\/fileditchfiles.*
*/

(function() {
    'use strict';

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