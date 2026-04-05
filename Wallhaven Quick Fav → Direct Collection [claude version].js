// ==UserScript==
// @name         Wallhaven Quick Fav → Direct Collection
// @namespace    https://wallhaven.cc/
// @version      1.0
// @description  Ersetzt den Quick-Fav-Button so, dass Bilder direkt in eine bestimmte Collection gespeichert werden – ohne Overlay.
// @author       Du & claude
// @match        https://wallhaven.cc/*
// @grant        GM_xmlhttpRequest
// @grant        GM_getValue
// @grant        GM_setValue
// @connect      wallhaven.cc
// @icon         https://www.google.com/s2/favicons?domain=wallhaven.cc
// ==/UserScript==

(function () {
    'use strict';

    // ─────────────────────────────────────────────
    //  KONFIGURATION  ←  hier deine Werte eintragen
    // ─────────────────────────────────────────────
    const DEFAULT_COLLECTION_ID = '269504';   // deine Collection-ID
    // Token wird automatisch aus der Seite gelesen; du kannst hier einen
    // Fallback eintragen, falls das automatische Lesen fehlschlägt:
    const FALLBACK_TOKEN = '';
    // ─────────────────────────────────────────────

    /* ── Token aus dem Seiten-Meta lesen ── */
    function getToken() {
        const meta = document.querySelector('meta[name="csrf-token"]');
        if (meta) return meta.getAttribute('content');
        // Alternativ: aus einem vorhandenen quickFav-Link extrahieren
        const link = document.querySelector('a[href*="_token="]');
        if (link) {
            const m = link.href.match(/_token=([^&]+)/);
            if (m) return m[1];
        }
        return GM_getValue('wh_token', FALLBACK_TOKEN);
    }

    /* ── Collection-ID aus dem gespeicherten Wert oder Default ── */
    function getCollectionId() {
        return GM_getValue('wh_collection_id', DEFAULT_COLLECTION_ID);
    }

    /* ── visuelles Feedback direkt am Button ── */
    function showFeedback(btn, success) {
        const icon = btn.querySelector('i');
        const original = icon ? icon.className : '';
        btn.style.transition = 'background 0.2s';

        if (success) {
            btn.style.background = '#27ae60';
            if (icon) icon.className = 'fas fa-fw fa-check';
        } else {
            btn.style.background = '#c0392b';
            if (icon) icon.className = 'fas fa-fw fa-times';
        }

        setTimeout(() => {
            btn.style.background = '';
            if (icon) icon.className = original;
        }, 1800);
    }

    /* ── Kleines Settings-Panel (Zahnrad oben rechts) ── */
    function buildSettingsPanel() {
        const panel = document.createElement('div');
        panel.id = 'wh-qf-settings';
        panel.innerHTML = `
            <style>
                #wh-qf-settings {
                    position: fixed;
                    bottom: 18px;
                    right: 18px;
                    z-index: 99999;
                    font-family: sans-serif;
                }
                #wh-qf-toggle {
                    width: 38px; height: 38px;
                    border-radius: 50%;
                    background: #1a1a2e;
                    border: 2px solid #f5a623;
                    color: #f5a623;
                    font-size: 16px;
                    cursor: pointer;
                    display: flex; align-items: center; justify-content: center;
                    box-shadow: 0 2px 8px rgba(0,0,0,.5);
                    transition: transform .3s;
                }
                #wh-qf-toggle:hover { transform: rotate(60deg); }
                #wh-qf-box {
                    display: none;
                    position: absolute;
                    bottom: 46px; right: 0;
                    background: #1a1a2e;
                    border: 1px solid #f5a623;
                    border-radius: 8px;
                    padding: 14px 16px;
                    min-width: 240px;
                    color: #eee;
                    box-shadow: 0 4px 20px rgba(0,0,0,.6);
                }
                #wh-qf-box label { display: block; font-size: 11px; color: #aaa; margin-bottom: 4px; }
                #wh-qf-box input {
                    width: 100%; box-sizing: border-box;
                    background: #0d0d1a; border: 1px solid #555;
                    color: #fff; border-radius: 4px; padding: 5px 8px;
                    font-size: 13px; margin-bottom: 10px;
                }
                #wh-qf-save {
                    width: 100%; padding: 7px;
                    background: #f5a623; border: none;
                    border-radius: 4px; color: #000;
                    font-weight: bold; cursor: pointer; font-size: 13px;
                }
                #wh-qf-save:hover { background: #ffc04d; }
                #wh-qf-status { font-size: 11px; color: #27ae60; margin-top: 6px; min-height: 14px; }
            </style>
            <div id="wh-qf-box">
                <label>Collection-ID</label>
                <input id="wh-qf-col" type="text" placeholder="${DEFAULT_COLLECTION_ID}" />
                <label>CSRF-Token (optional – wird auto erkannt)</label>
                <input id="wh-qf-tok" type="text" placeholder="auto" />
                <button id="wh-qf-save">💾 Speichern</button>
                <div id="wh-qf-status"></div>
            </div>
            <button id="wh-qf-toggle" title="QuickFav Einstellungen">⚙</button>
        `;
        document.body.appendChild(panel);

        const box   = panel.querySelector('#wh-qf-box');
        const toggle = panel.querySelector('#wh-qf-toggle');
        const colIn  = panel.querySelector('#wh-qf-col');
        const tokIn  = panel.querySelector('#wh-qf-tok');
        const status = panel.querySelector('#wh-qf-status');

        colIn.value = getCollectionId();
        tokIn.value = GM_getValue('wh_token', '');

        toggle.addEventListener('click', () => {
            box.style.display = box.style.display === 'block' ? 'none' : 'block';
        });

        panel.querySelector('#wh-qf-save').addEventListener('click', () => {
            GM_setValue('wh_collection_id', colIn.value.trim());
            if (tokIn.value.trim()) GM_setValue('wh_token', tokIn.value.trim());
            status.textContent = '✓ Gespeichert!';
            setTimeout(() => { status.textContent = ''; }, 2000);
        });
    }

    /* ── Hauptlogik: Quick-Fav-Button abfangen ── */
    function interceptFavButtons() {
        // Event-Delegation auf das gesamte Dokument für dynamisch geladene Thumbs
        document.addEventListener('click', function (e) {
            const btn = e.target.closest('a.thumb-btn-fav');
            if (!btn) return;

            e.preventDefault();
            e.stopImmediatePropagation();

            // Wallpaper-ID aus data-wallpaper-id des übergeordneten figure-Elements
            const figure = btn.closest('figure[data-wallpaper-id]');
            if (!figure) return;
            const wallId = figure.dataset.wallpaperId;

            const collectionId = getCollectionId();
            const token        = getToken();

            if (!token) {
                alert('QuickFav: Kein CSRF-Token gefunden.\nBitte im ⚙-Panel eintragen oder auf wallhaven.cc einloggen.');
                return;
            }

            const url = `https://wallhaven.cc/favorites/quickFav?wallHashid=${wallId}&collectionId=${collectionId}&_token=${token}`;

            // Optimistic UI: Button kurz dimmen
            btn.style.opacity = '0.5';
            btn.style.pointerEvents = 'none';

            GM_xmlhttpRequest({
                method: 'GET',
                url: url,
                headers: {
                    'X-Requested-With': 'XMLHttpRequest',
                    'Accept': 'application/json, text/javascript, */*'
                },
                onload(resp) {
                    btn.style.opacity = '';
                    btn.style.pointerEvents = '';
                    const ok = resp.status >= 200 && resp.status < 300;
                    showFeedback(btn, ok);
                    if (!ok) {
                        console.warn('[QuickFav] Fehler:', resp.status, resp.responseText);
                    }
                },
                onerror() {
                    btn.style.opacity = '';
                    btn.style.pointerEvents = '';
                    showFeedback(btn, false);
                }
            });
        }, true); // capture = true → läuft vor Wallhavens eigenem Handler
    }

    /* ── Init ── */
    interceptFavButtons();
    buildSettingsPanel();

})();