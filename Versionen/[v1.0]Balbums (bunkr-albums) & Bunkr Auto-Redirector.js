// ==UserScript==
// @name         Balbums (bunkr-albums) & Bunkr Auto-Redirector
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Kombiniertes Skript: Ändert per=20/40/60 zu 100 auf Balbums UND leitet alle bunkr.* Domains auf bunkr.pk um.
// @author       Gemini / ChatGPT
// @include      *://balbums.st/*
// @include       ://bunkr.*/*
// @run-at       document-start
// @grant        none
// @icon         https://i.imgur.com/wY9dGSH.png
// ==/UserScript==

(() => {
    'use strict';

    const currentHost = window.location.hostname;

    // ==========================================
    // 1. Logik für Balbums (Parameter-Anpassung)
    // ==========================================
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
    // 2. Logik für Bunkr (Domain-Redirect)
    // ==========================================
    if (currentHost.includes('bunkr.')) {
        const CANONICAL_HOST = 'bunkr.pk';

        // Schneller Abbruch, falls wir bereits auf der richtigen Domain sind
        if (currentHost === CANONICAL_HOST) return;

        // Regex-Muster: (optionale Subdomain.) (bunkr) . (beliebige TLD)
        const pattern = /^(?<sub>.*\.)?bunkr\.[a-z0-9-]{2,}$/i;
        if (!pattern.test(currentHost)) return;

        // Subdomain (falls vorhanden) beibehalten
        const { groups: { sub = '' } = {} } = currentHost.match(pattern) ?? {};
        const newHost = `${sub}${CANONICAL_HOST}`.replace(/^\./, '');

        // Neue Ziel-URL zusammenbauen
        const target = new URL(window.location.href);
        target.hostname = newHost;

        // Redirect durchführen
        if (target.hostname !== currentHost) {
            window.location.replace(target.href);
        }
    }
})();