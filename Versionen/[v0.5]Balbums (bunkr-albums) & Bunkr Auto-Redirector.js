// ==UserScript==
// @name         Balbums (bunkr-albums) & Bunkr Auto-Redirector
// @namespace    http://tampermonkey.net/
// @version      0.5
// @description  Kombiniertes Skript: Ändert per=20/40/60 zu 100 auf Balbums UND leitet alle bunkr.* Domains auf bunkr.pk um.
// @author       Ich / Gemini Pro 3.1 / ChatGPT / DeepSeek / Claude
// @include      *://balbums.*
// @include      *://bunkr.*
// @run-at       document-start
// @grant        none
// @icon         https://i.imgur.com/wY9dGSH.png
// ==/UserScript==

(() => {
    'use strict';

    // ==========================================
    // 1 Logik für Balbums (Parameter-Anpassung änderung damit es gleich ist wie aus dem alten script)
    // ==========================================
    const currentHost = window.location.hostname;
    if (currentHost.includes('balbums.st')) {
        const url = new URL(window.location.href);
        const params = url.searchParams;

        // Prüfen, ob der Parameter 'per' existiert und 20, 40 oder 60 ist
        if (params.has('per')) {
            const perValue = params.get('per');

            if (['20', '40', '60'].includes(perValue)) {
                params.set('per', '100'); // Wert auf 100 setzen
                window.location.replace(url.toString());
            }
        }
        return; // Skript hier beenden, die restliche Bunkr-Logik wird nicht gebraucht
    }

    // ==========================================
    // 1,5 Logik für Balbums (Parameter-Anpassung änderung damit es gleich ist wie aus dem alten script)
    // ==========================================
    //         if (!location.href.includes("balbums.st")) return; {
    //             const url = new URL(window.location.href);
    //             const params = url.searchParams;

    //             // Prüfen, ob der Parameter 'per' existiert und 20, 40 oder 60 ist
    //             if (params.has('per')) {
    //                 const perValue = params.get('per');

    //                 if (['20', '40', '60'].includes(perValue)) {
    //                     params.set('per', '100'); // Wert auf 100 setzen
    //                     window.location.replace(url.toString());
    //                 }
    //             }
    //             return; // Skript hier beenden, die restliche Bunkr-Logik wird nicht gebraucht
    //         }

    // ==========================================
    // 2. Logik für Bunkr (Domain-Redirect)
    // ==========================================
//     if (currentHost.includes('bunkr.')) {
//         const CANONICAL_HOST = 'bunkr.cr';

//         // Schneller Abbruch, falls wir bereits auf der richtigen Domain sind
//         if (currentHost === CANONICAL_HOST) return;

//         // Regex-Muster: (optionale Subdomain.) (bunkr) . (beliebige TLD)
//         const pattern = /^(?<sub>.*\.)?bunkr\.[a-z0-9-]{2,}$/i;
//         if (!pattern.test(currentHost)) return;

//         // Subdomain (falls vorhanden) beibehalten
//         const { groups: { sub = '' } = {} } = currentHost.match(pattern) ?? {};
//         const newHost = `${sub}${CANONICAL_HOST}`.replace(/^\./, '');

//         // Neue Ziel-URL zusammenbauen
//         const target = new URL(window.location.href);
//         target.hostname = newHost;

//         // Redirect durchführen
//         if (target.hostname !== currentHost) {
//             window.location.replace(target.href);
//         }
//     }

    // ==========================================
    // 2,5. Logik für Bunkr (Domain-Redirect Aus dem alten Script)
    // ==========================================
        if (!location.href.includes("bunkr.")) return; {
            const CANONICAL_HOST = 'bunkr.cr';

            if (location.hostname === CANONICAL_HOST) return;

            const pattern = /^(?<sub>.*\.)?bunkr\.[a-z0-9-]{2,}$/i;

            const current = location.hostname;

            if (!pattern.test(current)) return;          // nothing to do

            const { groups: { sub = '' } = {} } = current.match(pattern) ?? {};
            const newHost = `${sub}${CANONICAL_HOST}`.replace(/^\./, ''); // strip leading dot if no sub

            const target = new URL(location.href);
            target.hostname = newHost;

            if (target.hostname !== location.hostname) {
                location.replace(target.href);
            }
        }
})();