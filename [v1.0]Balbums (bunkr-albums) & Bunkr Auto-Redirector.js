// ==UserScript==
// @name         Balbums (bunkr-albums) & Bunkr Auto-Redirector
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      1.5
// @description  Combined script: Changes Items Per page "per=20/40/60" to 100 on NEW Balbums AND redirects all bunkr.* domains to your choice
// @include      *://balbums.*
// @include      *://bunkr.*
// @run-at       document-start
// @tag          Eigene Scripts
// @grant        none
// @icon         https://i.imgur.com/wY9dGSH.png
// ==/UserScript==

/////////////////////////
// Use 1. OR 1.5       //
// Use 2. OR 2.5 OR 3. //
/////////////////////////

(() => {
    'use strict';

    // ==========================================
    // 1. Logic for Balbums (Parameter adjustment to match the old script) - Laut Gemini Besser
    // ==========================================
    const currentHost = window.location.hostname;
    if (currentHost.includes('balbums.st')) {
        const url = new URL(window.location.href);
        const params = url.searchParams;

        // Check if the parameter 'per' exists and is 20, 40, or 60
        if (params.has('per')) {
            const perValue = params.get('per');

            if (['20', '40', '60'].includes(perValue)) {
                params.set('per', '100'); // Set value to 100
                window.location.replace(url.toString());
            }
        }
        return; // Terminate script here, the remaining Bunkr logic is not needed
    }

    // ==========================================
    // 1.5. Logic for Balbums (Parameter adjustment - from old script, just in case)
    // ==========================================
    //           if (!location.href.includes("balbums.st")) return; {
    //               const url = new URL(window.location.href);
    //               const params = url.searchParams;

    //               // Check if the parameter 'per' exists and is 20, 40, or 60
    //               if (params.has('per')) {
    //                   const perValue = params.get('per');

    //                   if (['20', '40', '60'].includes(perValue)) {
    //                       params.set('per', '100'); // Set value to 100
    //                       window.location.replace(url.toString());
    //                   }
    //               }
    //               return; // Terminate script here
    //           }

    // ==========================================
    // 2. Logic for Bunkr (Domain Redirect) - Laut Gemini Besser
    // ==========================================
    //     if (currentHost.includes('bunkr.')) {
    //         // Change .pk if you want
    //         const CANONICAL_HOST = 'bunkr.cr';

    //         // Fast exit if we are already on the correct domain
    //         if (currentHost === CANONICAL_HOST) return;

    //         // Regex pattern: (optional subdomain.) (bunkr) . (any TLD)
    //         const pattern = /^(?<sub>.*\.)?bunkr\.[a-z0-9-]{2,}$/i;
    //         if (!pattern.test(currentHost)) return;

    //         // Keep subdomain (if present)
    //         const { groups: { sub = '' } = {} } = currentHost.match(pattern) ?? {};
    //         const newHost = `${sub}${CANONICAL_HOST}`.replace(/^\./, '');

    //         // Reconstruct target URL
    //         const target = new URL(window.location.href);
    //         target.hostname = newHost;

    //         // Execute redirect
    //         if (target.hostname !== currentHost) {
    //             window.location.replace(target.href);
    //         }
    //     }

    // ==========================================
    // 2.5. Logic for Bunkr (Domain Redirect - from old script, just in case)
    // ==========================================
    //         if (!location.href.includes("bunkr.")) return; {
    //             // Change .pk if you want
    //             const CANONICAL_HOST = 'bunkr.cr';

    //             if (location.hostname === CANONICAL_HOST) return;

    //             const pattern = /^(?<sub>.*\.)?bunkr\.[a-z0-9-]{2,}$/i;

    //             const current = location.hostname;

    //             if (!pattern.test(current)) return;

    //             const { groups: { sub = '' } = {} } = current.match(pattern) ?? {};
    //             const newHost = `${sub}${CANONICAL_HOST}`.replace(/^\./, ''); // strip leading dot if no sub

    //             const target = new URL(location.href);
    //             target.hostname = newHost;

    //             if (target.hostname !== location.hostname) {
    //                 location.replace(target.href);
    //             }
    //         }

    // ==========================================
    // 3. Logic for Bunkr (Domain Redirect + ?advanced=1)
    // ==========================================
    if (currentHost.includes('bunkr.')) {
        const CANONICAL_HOST = 'bunkr.cr';

        // Wir erstellen das Target-URL-Objekt direkt am Anfang
        const target = new URL(window.location.href);
        let needsRedirect = false;

        // 1. Domain-Logik prüfen und anpassen
        const pattern = /^(?<sub>.*\.)?bunkr\.[a-z0-9-]{2,}$/i;
        if (pattern.test(currentHost)) {
            const { groups: { sub = '' } = {} } = currentHost.match(pattern) ?? {};
            const newHost = `${sub}${CANONICAL_HOST}`.replace(/^\./, '');

            if (target.hostname !== newHost) {
                target.hostname = newHost;
                needsRedirect = true;
            }
        }

        // 2. Pfad-Logik für "/a/*" prüfen
        // Wenn der Pfad mit "/a/" beginnt UND der Parameter "advanced=1" noch nicht da ist
        if (target.pathname.startsWith('/a/')) {
            if (target.searchParams.get('advanced') !== '1') {
                target.searchParams.set('advanced', '1'); // Hängt ?advanced=1 sicher an
                needsRedirect = true;
            }
        }

        // 3. Nur weiterleiten, wenn sich Domain oder Parameter geändert haben
        if (needsRedirect) {
            window.location.replace(target.href);
        }
    }
})();