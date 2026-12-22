// src/css.js – ZENTRALE CSS-SAMMLUNG (eine Quelle für alle Styles)
//
// Alle Styles des Scripts an einem Ort, damit man auf einen Blick sieht,
// was gestylt wird. Jedes Feature importiert NUR seine Konstanten und
// injiziert sie per GM_addStyle dort, wo es aktiv wird:
//   TAG_CSS            → tag-hider.js (SmartSkip+-Buttons + Regeln-Modal)
//   HEADER_CSS         → features.js (setupCollapsibleHeader)
//   PAGE_INDICATOR_CSS → features.js (updatePageIndicator)
//   BLACKLIST_CSS      → features.js (hideBlacklisted)
//   PANEL_CSS          → panel.js (setupControlPanel, Steamy34-Stil)
//   API_MODAL_CSS      → api.js (showApiKeyPrompt)
//   OVERLAY_CSS        → overlay.js (Thumbnail-Hover-Overlay)
//   INFINITE_SCROLL_CSS → infinite-scroll.js (Status + Pagetual-Hinweis)
//   WEBM_HIDE_CSS      → tag-hider.js (webm/mp4/gif-Thumbs, an die Blacklist gekoppelt)
//   FASTVIEW_CSS       → fastview.js (FastView++-Overlay + Download-Knopf)
//   STATS_CSS          → stats.js (Viewed-/Downloaded-Markierung auf Thumbnails)

// --- Tag Hider++ / SmartSkip+ (tag-hider.js): Buttons + Regeln-Modal ---
// Look angelehnt an steamy34: dunkle Karten, runde Ecken, Pink-Lila-Akzent.
export const TAG_CSS = [
    '.r34-btn:focus-visible{outline:2px solid #8b3dff!important;outline-offset:2px!important}',
    '.r34-btn{margin-top:4px;width:100%;cursor:pointer;font:600 12.5px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif!important;background:rgba(255,255,255,.06)!important;color:#e8e8ee!important;border:1px solid rgba(255,255,255,.12)!important;padding:9px 12px;border-radius:10px;transition:border-color .15s,background-color .15s,filter .15s;box-sizing:border-box;text-align:center;white-space:nowrap}',
    '.r34-btn:hover{border-color:#ff5f8f!important;background:rgba(255,255,255,.09)!important}',
    '.r34-btn:active{filter:brightness(1.12)}',
    '.r34-modal-overlay{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:100000;display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box;font-family:system-ui,-apple-system,"Segoe UI",sans-serif}',
    '.r34-modal-box{background:#17161c!important;color:#e8e8ee!important;border:1px solid rgba(255,255,255,.08)!important;border-radius:16px;padding:18px 20px;min-width:340px;max-width:min(800px,calc(100vw - 32px));max-height:calc(100vh - 48px);overflow-y:auto;box-shadow:0 30px 80px rgba(0,0,0,.7);width:800px;font:13px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif}',
    '.r34-modal-box h3{margin:0 0 10px!important;font-size:17px!important;font-weight:800;color:#fff!important}',
    '.r34-modal-box textarea{width:100%;height:min(58vh,520px);min-height:9em;background:#121116!important;color:#e8e8ee!important;border:1px solid rgba(255,255,255,.12)!important;border-radius:10px;padding:10px;font-family:ui-monospace,Menlo,Consolas,monospace!important;font-size:12px!important;resize:vertical;box-sizing:border-box;margin-top:8px}',
    '.r34-modal-box textarea:focus{outline:none;border-color:#8b3dff!important}',
    '.r34-modal-box .r34-pill{display:inline-block;background:rgba(255,255,255,.06);padding:3px 8px;border-radius:999px;font-size:11px;margin:2px;color:#dcdce0}',
    '.r34-modal-box .actions{display:flex;gap:8px;margin-top:12px;flex-wrap:wrap}',
    '.r34-modal-box .hint{font-size:11.5px;color:#9a9aa3;margin-top:8px;line-height:1.45}',
    '.r34-modal-box .r34-check{display:flex;align-items:flex-start;gap:8px;font-size:12px;margin:8px 0 0;cursor:pointer;line-height:1.45;color:#c9c9d1}',
    '.r34-modal-box .r34-check input{margin:2px 0 0;flex:none;accent-color:#8b3dff}',
    '.r34-modal-box code{background:#121116;padding:1px 5px;border-radius:4px;color:#9fe3b8}',
    '.r34-tag-list{background:#121116;padding:8px 10px;border-radius:10px;max-height:14em;overflow-y:auto;font-size:11px;margin:6px 0;line-height:1.5}',
    // Letzter Knopf (Save / Merge) ist die Hauptaktion im Modal.
    '.r34-modal-box .actions .r34-btn:last-child{margin-top:0;background:linear-gradient(135deg,#ff5f8f,#8b3dff)!important;border-color:transparent!important;color:#fff!important}',
    '.r34-modal-box .actions .r34-btn:last-child:hover{filter:brightness(1.1)}',
].join('\n');

// --- CollapsibleHeader (features.js): Übergang + Fix-Button ---
export const HEADER_CSS = [
    '#header{transition:height .3s ease;overflow:hidden}',
    '.header-fix-btn{position:absolute;top:5px;right:10px;z-index:1000;padding:2px 6px;font-size:12px;cursor:pointer;background:#222;color:#fff;border:1px solid #444;border-radius:4px}',
].join('\n');

// --- PageIndicator (features.js) ---
export const PAGE_INDICATOR_CSS = '#page-indicator{position:fixed;bottom:10px;right:10px;background:rgba(30,30,30,.9);color:#fff;padding:6px 12px;border-radius:20px;font-size:13px;font-family:monospace;z-index:9999;pointer-events:auto;cursor:pointer;backdrop-filter:blur(5px);border:1px solid #444;box-shadow:0 2px 8px rgba(0,0,0,.3);display:none}';

// --- hideBlacklisted (features.js): CSS-Sicherheitsnetz für Blacklist-Bilder ---
export const BLACKLIST_CSS = 'span.thumb:has(img.blacklist-img),.blacklisted-image.thumb,span.blacklisted-image{display:none!important}';

// --- Control-Panel (panel.js) ---
// Steamy34-inspiriertes Einstellungsfenster: Navigation links, eine Sektion
// rechts, Karten mit Zeilen, Schalter statt Checkboxen, Suche, Save/Cancel.
// Der schwebende Knopf (.r34-panel-btn) bleibt frei verschiebbar; Position
// kommt inline per setProperty(..., 'important') aus panel.js.
export const PANEL_CSS = [
    // Schwebender Auslöser
    '.r34-panel-btn{position:absolute;z-index:10000;display:inline-flex;align-items:center;gap:8px;padding:7px 14px 7px 8px;font:600 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif!important;background:#17161c!important;color:#e8e8ee!important;border:1px solid rgba(255,255,255,.12)!important;border-radius:999px;cursor:move;user-select:none;box-shadow:0 6px 18px rgba(0,0,0,.45);transition:border-color .15s,background-color .15s}',
    '.r34-panel-btn:hover{border-color:#ff5f8f!important;background:#1d1b25!important}',
    '.r34-panel-btn:focus-visible{outline:2px solid #8b3dff;outline-offset:2px}',
    '.r34-panel-btn-gear{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:linear-gradient(135deg,#ff5f8f,#8b3dff);color:#fff;font-size:13px;line-height:1}',
    // Overlay + Fenster
    '.r34-panel-overlay{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;padding:16px;box-sizing:border-box}',
    '.r34-panel{box-sizing:border-box;width:min(860px,calc(100vw - 32px));height:min(640px,calc(100vh - 48px));display:grid;grid-template-columns:220px minmax(0,1fr);border-radius:18px;overflow:hidden;background:#17161c!important;border:1px solid rgba(255,255,255,.08)!important;box-shadow:0 30px 80px rgba(0,0,0,.7);color:#e8e8ee!important;font:13px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:left}',
    '.r34-panel *{box-sizing:border-box}',
    // Navigation links
    '.r34-panel-nav{display:flex;flex-direction:column;gap:4px;padding:18px 12px;background:#121116!important;border-right:1px solid rgba(255,255,255,.06)!important;min-height:0;overflow-y:auto}',
    '.r34-panel-brand{display:flex;align-items:center;gap:10px;padding:0 6px 14px}',
    '.r34-panel-logo{flex:none;width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;background:linear-gradient(135deg,#ff5f8f,#8b3dff)!important;color:#fff!important;font:800 12px/1 system-ui,sans-serif;letter-spacing:.3px}',
    '.r34-panel-brand b{display:block;font-size:14px;line-height:1.2;color:#fff!important}',
    '.r34-panel-brand span{font-size:11px;color:#9a9aa3!important}',
    '.r34-panel-nav nav{display:flex;flex-direction:column;gap:2px}',
    '.r34-panel-nav nav button{display:flex;align-items:center;gap:10px;width:100%;height:36px;padding:0 10px!important;border:none!important;border-radius:9px;background:transparent!important;color:#b8b8c2!important;font:600 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif!important;text-align:left;cursor:pointer}',
    '.r34-panel-nav nav button svg{flex:none;display:block;opacity:.8}',
    '.r34-panel-nav nav button:hover{background:rgba(255,255,255,.05)!important;color:#fff!important}',
    '.r34-panel-nav nav button.r34-on{background:rgba(255,95,143,.14)!important;color:#ff8fb0!important}',
    '.r34-panel-nav nav button.r34-on svg{opacity:1}',
    '.r34-panel-safe{margin-top:auto;display:flex;gap:8px;align-items:flex-start;padding:10px;border-radius:10px;font-size:11px;line-height:1.4;color:#9fd9b4!important;background:rgba(46,160,90,.08)!important}',
    '.r34-panel-safe svg{flex:none;width:15px;height:15px;margin-top:1px}',
    // Hauptbereich
    '.r34-panel-main{display:flex;flex-direction:column;min-width:0;min-height:0}',
    '.r34-panel-head{display:flex;align-items:center;gap:10px;padding:18px 22px 10px}',
    '.r34-panel-head h2{margin:0!important;flex:1;font:800 19px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif!important;color:#fff!important}',
    '.r34-panel-search{width:210px;max-width:45%;height:30px;padding:0 10px;border-radius:8px;font:400 12.5px system-ui,sans-serif;background:#1a1a1f!important;border:1px solid #34343c!important;color:#e6e6ea!important}',
    '.r34-panel-search:focus{outline:none;border-color:#8b3dff!important}',
    '.r34-panel-x{flex:none;width:32px;height:32px;padding:0!important;border-radius:10px;border:none!important;background:rgba(255,255,255,.06)!important;color:#e8e8ee!important;font-size:14px;cursor:pointer}',
    '.r34-panel-x:hover{background:rgba(255,255,255,.12)!important}',
    '.r34-panel-body{flex:1;min-height:0;overflow-y:auto;padding:4px 22px 18px}',
    '.r34-panel-page{display:flex;flex-direction:column;gap:12px}',
    '.r34-panel-card{border-radius:14px;background:rgba(255,255,255,.03)!important;border:1px solid rgba(255,255,255,.07)!important}',
    '.r34-panel-row{display:flex;align-items:center;gap:14px;min-height:52px;padding:8px 14px;border-top:1px solid rgba(255,255,255,.06)!important}',
    '.r34-panel-row:first-child{border-top:none!important}',
    '.r34-panel-label{flex:1;min-width:0;display:flex;flex-direction:column;cursor:pointer;color:#e8e8ee!important}',
    '.r34-panel-label.r34-panel-plain-label{cursor:default}',
    '.r34-panel-label span{font-weight:600;font-size:13px;white-space:normal!important;color:#e8e8ee!important}',
    '.r34-panel-label small{font-size:11.5px;line-height:1.4;margin-top:1px;color:#9a9aa3!important;white-space:normal!important}',
    '.r34-panel-ctl{flex:none;display:flex;align-items:center;gap:6px}',
    // Zahlenfelder (Infinite-Scroll-Tuning) + Einheit
    '.r34-panel-num{width:96px;height:30px;padding:0 8px;border-radius:8px;font:600 12.5px ui-monospace,Consolas,monospace;background:#1a1a1f!important;border:1px solid #34343c!important;color:#e6e6ea!important;text-align:right}',
    '.r34-panel-num:focus{outline:none;border-color:#8b3dff!important}',
    '.r34-panel-unit{min-width:24px;font-size:11.5px;color:#9a9aa3!important}',
    // Auswahlfeld (Favorites: Auto-Scan)
    '.r34-panel-select{height:32px;min-width:160px;padding:0 10px;border-radius:8px;font:600 12.5px system-ui,-apple-system,"Segoe UI",sans-serif;background:#1a1a1f!important;border:1px solid #34343c!important;color:#e6e6ea!important;cursor:pointer}',
    '.r34-panel-select:focus{outline:none;border-color:#8b3dff!important}',
    // API-Key-Seite (Steamy34-Vorbild)
    '.r34-panel-apihero{display:flex;align-items:center;gap:12px;padding:12px 14px;margin:6px 0;border-radius:12px;border:1px solid rgba(95,208,138,.35)!important;background:rgba(95,208,138,.08)!important;color:#cfeedd!important;font-size:12.5px;line-height:1.45}',
    '.r34-panel-apihero b{color:#9fe3b8!important}',
    '.r34-panel-apiicon{flex:none;width:36px;height:36px;border-radius:10px;display:grid;place-items:center;background:linear-gradient(135deg,#ff5f8f,#8b3dff)!important;color:#fff!important}',
    '.r34-panel-api code{padding:1px 5px;border-radius:4px;background:#24242a!important;font-size:12px}',
    '.r34-panel-apikey-row{display:flex;gap:8px;margin:6px 0 8px}',
    '.r34-panel-apikey-input{flex:1;min-width:0;height:34px;padding:0 10px;border-radius:8px;border:1px solid #3a3a44!important;background:#0d0d10!important;color:#e8e8ee!important;font:13px ui-monospace,Consolas,monospace}',
    '.r34-panel-apikey-input:focus{outline:none;border-color:#8b3dff!important}',
    '.r34-panel-apikey-status{min-height:18px;margin:2px 0 8px;font-size:12.5px;color:#a9a9b3!important}',
    '.r34-panel-apikey-status.r34-panel-apikey-ok{color:#5fd08a!important}',
    '.r34-panel-apikey-status.r34-panel-apikey-bad{color:#ff8a8a!important}',
    '.r34-panel-apikey-actions{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:8px}',
    '.r34-panel-api-terms{font-size:11.5px;color:#8e8e9a!important}',
    '.r34-panel-steps{margin:4px 0 10px;padding-left:20px;font-size:12.5px;line-height:1.55;color:#c9c9d1!important}',
    '.r34-panel-steps li{margin:2px 0}',
    '.r34-panel-plain a{color:#8ab4f8!important}',
    '.r34-panel-fav-status{padding:0 14px;margin:10px 0 2px}',
    // Schalter (wie steamy34: graue Spur, Pink-Lila-Verlauf wenn an)
    '.r34-sw{position:relative;display:inline-block;width:40px;height:22px;cursor:pointer}',
    '.r34-sw input{position:absolute;opacity:0;width:0;height:0}',
    '.r34-sw-track{position:absolute;inset:0;border-radius:999px;background:#3a3a44!important;transition:background-color .15s}',
    '.r34-sw-track::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.4);transition:transform .15s}',
    '.r34-sw input:checked + .r34-sw-track{background:linear-gradient(135deg,#ff5f8f,#8b3dff)!important}',
    '.r34-sw input:checked + .r34-sw-track::after{transform:translateX(18px)}',
    '.r34-sw input:focus-visible + .r34-sw-track{outline:2px solid #8b3dff;outline-offset:2px}',
    // Buttons
    '.r34-panel-action{display:inline-flex;align-items:center;justify-content:center;gap:6px;height:34px;padding:0 14px;border-radius:10px;border:1px solid rgba(255,255,255,.12)!important;background:rgba(255,255,255,.06)!important;color:#e8e8ee!important;font:600 12.5px/1 system-ui,-apple-system,"Segoe UI",sans-serif!important;white-space:nowrap;cursor:pointer}',
    '.r34-panel-action:hover{border-color:#ff5f8f!important}',
    '.r34-panel-action.r34-primary{border:none!important;background:linear-gradient(135deg,#ff5f8f,#8b3dff)!important;color:#fff!important;padding:0 20px}',
    '.r34-panel-pillbtn{display:inline-flex;align-items:center;justify-content:center;min-width:112px;height:32px;padding:0 14px;border-radius:999px;border:1px solid rgba(255,255,255,.14)!important;background:rgba(255,255,255,.06)!important;color:#e8e8ee!important;font:600 12px/1 system-ui,sans-serif!important;cursor:pointer}',
    '.r34-panel-pillbtn:hover{border-color:#ff5f8f!important}',
    '.r34-panel-pillbtn:disabled{opacity:.55;cursor:not-allowed}',
    '.r34-panel-hint{display:flex;align-items:flex-start;gap:8px;padding:10px 14px;font-size:11.5px;line-height:1.45;color:#ffcf8a!important;border-top:1px solid rgba(255,255,255,.06)!important}',
    '.r34-panel-empty{padding:18px 16px;font-size:12.5px;line-height:1.5;color:#9a9aa3!important}',
    '.r34-panel-empty b{color:#e8e8ee!important}',
    // Info-Seite (Help)
    '.r34-panel-plain{padding:4px 16px 14px}',
    '.r34-panel-cardhead{margin:14px 0 4px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:1px;color:#ff8fa3!important}',
    '.r34-panel-plain p{margin:0 0 10px!important;font-size:12.5px;line-height:1.5;color:#c9c9d1!important}',
    '.r34-panel-plain kbd{display:inline-block;padding:1px 5px;border:1px solid rgba(255,255,255,.2);border-bottom-width:2px;border-radius:4px;background:rgba(255,255,255,.04);font:700 11px/1.4 ui-monospace,Consolas,monospace;color:#e8e8ee}',
    '.r34-panel-plain .r34-panel-ver{font-size:11.5px;color:#9a9aa3!important;opacity:.7}',
    '.r34-panel-keys{white-space:nowrap}',
    // Fußzeile
    '.r34-panel-foot{display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:12px 22px;border-top:1px solid rgba(255,255,255,.07)!important}',
    '.r34-panel-dirty{margin-right:auto;font-size:12px;color:#ffcf8a!important}',
    // Gespeicherte Suchen
    '.r34-saved-list{display:flex;flex-direction:column;gap:2px;padding:4px}',
    '.r34-saved-row{display:flex;align-items:center;gap:6px;padding:6px 8px;border-radius:9px}',
    '.r34-saved-row:hover{background:rgba(255,255,255,.04)}',
    '.r34-saved-row a{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:#8ab4f8!important;font-size:12.5px;text-decoration:none!important}',
    '.r34-saved-row a:hover{text-decoration:underline!important}',
    '.r34-saved-remove{flex:none;width:24px;height:24px;padding:0!important;border-radius:50%;border:1px solid rgba(255,255,255,.14)!important;background:transparent!important;color:#b8b8c2!important;font-size:10px;line-height:1;cursor:pointer}',
    '.r34-saved-remove:hover{color:#fff!important;border-color:#ff4d6d!important}',
    // Suche + Trefferliste
    '.r34-panel-results{padding:4px!important}',
    '.r34-panel-hit{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:1px 12px;width:100%;padding:9px 12px!important;border:none!important;border-radius:8px;background:none!important;color:inherit!important;font:inherit!important;text-align:left;cursor:pointer}',
    '.r34-panel-hit:hover,.r34-panel-hit:focus-visible{background:rgba(255,255,255,.05)!important}',
    '.r34-panel-hit b{font-weight:600;font-size:13px;color:#fff!important}',
    '.r34-panel-hit small{grid-column:1;font-size:11.5px;color:#9a9aa3!important}',
    '.r34-panel-hit em{grid-column:2;grid-row:1/span 2;align-self:center;font-style:normal;font-size:11px;color:#9a9aa3!important;white-space:nowrap}',
    '.r34-panel-nohit{margin:0!important;padding:14px;color:#9a9aa3!important}',
    '@keyframes r34-panel-flash{0%,40%{background-color:rgba(255,95,143,.18)}100%{background-color:transparent}}',
    '.r34-panel-row.r34-panel-flash{animation:r34-panel-flash 1.8s ease-out}',
    // Fokus-Ring (Tastatur)
    '.r34-panel button:focus-visible,.r34-panel a:focus-visible{outline:2px solid #8b3dff!important;outline-offset:2px!important}',
    // Schmale Bildschirme: Navigation wird eine waagerechte Leiste
    '@media (max-width:640px){.r34-panel-overlay{padding:12px}.r34-panel{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);height:min(640px,calc(100vh - 24px))}.r34-panel-nav{flex-direction:row;min-width:0;max-width:100%;overflow-x:auto;padding:10px;border-right:none!important;border-bottom:1px solid rgba(255,255,255,.06)!important}.r34-panel-brand,.r34-panel-safe{display:none}.r34-panel-nav nav{flex-direction:row;flex:none;min-width:0}.r34-panel-nav nav button{width:auto;flex:none;padding:0 12px!important;white-space:nowrap}.r34-panel-head{padding:12px 16px 8px}.r34-panel-head h2{font-size:17px!important}.r34-panel-search{width:130px}.r34-panel-body{padding:4px 16px 14px}.r34-panel-row{gap:10px;padding:8px 12px}.r34-panel-foot{padding:10px 16px}}',
    '@media (prefers-reduced-motion:reduce){.r34-panel-row.r34-panel-flash{animation:none}}',
].join('\n');

// --- webm/mp4/gif-Thumbs (tag-hider.js) ---
// Frühes CSS gegen den Lazy-Load-Flash: die Thumbs sind schon unsichtbar, bevor
// das Bild geladen wird. Wird nur dann in ein <style>-Element GESCHRIEBEN, wenn
// die Blacklist aktiv ist und die Ausnahme-Checkbox NICHT gesetzt ist – beim
// Abschalten wird der Inhalt geleert (ein dauerhaft injiziertes !important
// ließe sich sonst nicht wieder rückgängig machen).
export const WEBM_HIDE_CSS = [
    'span.thumb:has(img.webm-thumb){display:none!important}',
    'img.webm-thumb{display:none!important}',
].join('\n');

// --- Infinite-Scroll (infinite-scroll.js): Status + Pagetual-Hinweis ---
export const INFINITE_SCROLL_CSS = [
    '#r34-inf-scroll-status{text-align:center;padding:10px 0;color:#888;font-size:12px;font-family:ui-sans-serif,system-ui,sans-serif;user-select:none}',
    '#r34-inf-scroll-status.r34-inf-loading{color:#6cf}',
    '#r34-inf-scroll-status.r34-inf-error{color:#f66}',
    '#r34-inf-scroll-status.r34-inf-end{padding:0}',
    '#r34-inf-pagetual-hint{position:fixed;top:10px;left:50%;transform:translateX(-50%);z-index:100000;background:#3a2a00;color:#ffd27a;border:1px solid #7a5a00;border-radius:6px;padding:8px 14px;font-size:13px;font-family:ui-sans-serif,system-ui,sans-serif;box-shadow:0 4px 14px rgba(0,0,0,.5)}',
    '.r34th-page-divider{display:flex;align-items:center;gap:8px;margin:14px 0 8px;color:#888;font-size:12px;font-family:ui-sans-serif,system-ui,sans-serif;user-select:none}',
    '.r34th-page-divider::before,.r34th-page-divider::after{content:"";flex:1;border-top:1px solid #333}',
    '.r34th-page-divider span{padding:2px 10px;border:1px solid #333;border-radius:10px;background:rgba(30,30,30,.6)}',
    '.r34th-page-divider.r34th-first{margin-top:4px}',
    '.r34th-page-block.r34th-page-parked{overflow:hidden}',
    '.r34th-end-card{max-width:520px;margin:18px auto;padding:16px 18px;border:1px solid #3a3a3a;border-radius:8px;background:rgba(28,28,28,.7);color:#ddd;text-align:center;font-family:ui-sans-serif,system-ui,sans-serif}',
    '.r34th-end-card h3{margin:0 0 6px;font-size:15px;color:#fff}',
    '.r34th-end-card p{margin:0 0 12px;font-size:12px;color:#aaa}',
    '.r34th-end-acts{display:flex;gap:8px;justify-content:center;flex-wrap:wrap}',
    '.r34th-end-acts button,.r34-inf-retry-btn{background:#333;color:#eee;border:1px solid #555;border-radius:5px;padding:6px 12px;font-size:12px;cursor:pointer}',
    '.r34th-end-acts button:hover,.r34-inf-retry-btn:hover{background:#444}',
].join('\n');

// --- Cloudflare-Check: Hinweis-Pill, Solve-Fenster, Inline-Hinweis ---
export const CLOUDFLARE_CSS = [
    '#r34th-cf-pill{position:fixed;left:12px;bottom:12px;z-index:100001;display:flex;align-items:center;gap:10px;max-width:min(440px,calc(100vw - 24px));padding:10px 12px;border-radius:10px;background:rgba(24,24,24,.97);color:#eee;border:1px solid #7a5a00;box-shadow:0 6px 20px rgba(0,0,0,.55);font-family:ui-sans-serif,system-ui,sans-serif;font-size:12px}',
    '#r34th-cf-pill .r34th-cf-icon{font-size:18px;flex:none}',
    '#r34th-cf-pill .r34th-cf-text{display:flex;flex-direction:column;gap:2px;line-height:1.35}',
    '#r34th-cf-pill small{color:#bbb}',
    '#r34th-cf-pill button{background:#333;color:#eee;border:1px solid #666;border-radius:5px;padding:5px 9px;font-size:12px;cursor:pointer;flex:none}',
    '#r34th-cf-pill button:hover{background:#444}',
    '#r34th-cf-pill .r34th-cf-close{background:transparent;border-color:#555;color:#aaa;padding:3px 7px}',
    '#r34th-cf-overlay{position:fixed;inset:0;z-index:100002;background:rgba(0,0,0,.72);display:flex;align-items:center;justify-content:center}',
    '#r34th-cf-panel{width:min(720px,92vw);height:min(560px,88vh);display:flex;flex-direction:column;background:#1c1c1c;color:#eee;border:1px solid #555;border-radius:8px;font-family:ui-sans-serif,system-ui,sans-serif;overflow:hidden}',
    '#r34th-cf-panel .r34th-cf-head{display:flex;align-items:center;justify-content:space-between;padding:10px 14px;border-bottom:1px solid #333}',
    '#r34th-cf-panel h2{margin:0;font-size:15px}',
    '#r34th-cf-panel .r34th-cf-panel-close{background:transparent;border:1px solid #555;color:#bbb;border-radius:4px;cursor:pointer;padding:2px 7px}',
    '#r34th-cf-panel .r34th-cf-note{padding:8px 14px;font-size:12px;color:#bbb;line-height:1.4}',
    '#r34th-cf-panel .r34th-cf-frame{flex:1;width:100%;border:0;background:#fff}',
    '#r34th-cf-panel .r34th-cf-foot{display:flex;gap:8px;justify-content:flex-end;padding:10px 14px;border-top:1px solid #333}',
    '#r34th-cf-panel .r34th-cf-foot button,.r34th-cf-inline button{background:#333;color:#eee;border:1px solid #666;border-radius:5px;padding:6px 11px;font-size:12px;cursor:pointer}',
    '#r34th-cf-panel .r34th-cf-foot button:hover,.r34th-cf-inline button:hover{background:#444}',
    '.r34th-cf-inline{display:inline-flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap;font-size:12px}',
    '.r34th-cf-inline .r34th-cf-icon{font-size:16px}',
].join('\n');

// --- Gesundheits-Check (support.js): einmaliger Hinweis bei schwerer Seite ---
export const PERF_WATCH_CSS = [
    '.r34th-health-toast{position:fixed;left:12px;bottom:64px;z-index:99999;display:flex;align-items:center;gap:10px;max-width:min(480px,calc(100vw - 24px));padding:10px 12px;border-radius:8px;background:#1e1e1e;color:#eee;border:1px solid #555;box-shadow:0 6px 20px rgba(0,0,0,.5);font-family:ui-sans-serif,system-ui,sans-serif;font-size:12px}',
    '.r34th-health-toast button{background:#333;color:#eee;border:1px solid #666;border-radius:5px;padding:5px 10px;font-size:12px;cursor:pointer;flex:none}',
    '.r34th-health-toast button:hover{background:#444}',
    '.r34th-health-toast .r34th-health-close{background:transparent;border-color:#555;color:#aaa;padding:3px 7px}',
].join('\n');

// --- Thumbnail-Hover-Overlay (overlay.js): Tags mit Kategorien-Farben ---
export const OVERLAY_CSS = [
    '#r34-thumb-overlay{position:fixed;z-index:99999;background:rgba(24,24,24,.97);color:#eee;border:1px solid #555;border-radius:6px;padding:8px 10px;font-size:12px;max-width:380px;box-shadow:0 6px 20px rgba(0,0,0,.55);font-family:ui-sans-serif,system-ui,sans-serif;display:none}',
    '#r34-thumb-overlay .r34-ov-header{display:flex;justify-content:space-between;align-items:center;gap:8px;font-weight:700;color:#888;border-bottom:1px solid #444;padding-bottom:4px;margin-bottom:6px}',
    '#r34-thumb-overlay .r34-ov-user{color:#ff6b6b;text-decoration:none;font-weight:600;white-space:nowrap}',
    '#r34-thumb-overlay .r34-ov-user:hover{text-decoration:underline}',
    '#r34-thumb-overlay .r34-ov-group{display:flex;flex-wrap:wrap;gap:4px;align-items:center;margin-bottom:5px}',
    '#r34-thumb-overlay .r34-ov-label{font-size:10px;text-transform:uppercase;letter-spacing:.5px;opacity:.85;margin-right:2px;min-width:52px}',
    '#r34-thumb-overlay .r34-ov-tag{cursor:pointer;padding:2px 6px;border:1px solid;border-radius:10px;font-size:11px;background:rgba(255,255,255,.04);user-select:none}',
    '#r34-thumb-overlay .r34-ov-tag:hover{background:rgba(255,255,255,.12)}',
    '#r34-thumb-overlay .r34-ov-more{font-size:10px;color:#777;align-self:center}',
    '#r34-thumb-overlay .r34-ov-hint{font-size:10px;color:#777;margin-top:6px}',
].join('\n');

// --- API-Key-Prompt (api.js): ID-basiertes Modal ---
export const API_MODAL_CSS = [
    '#r34-modal-overlay{position:fixed;top:0;left:0;width:100%;height:100%;background-color:rgba(0,0,0,.7);display:flex;justify-content:center;align-items:center;z-index:99999;font-family:sans-serif}',
    '#r34-modal-content{background-color:#1e1e1e;color:#eee;padding:20px 30px;border-radius:8px;text-align:center;max-width:400px;border:1px solid #555}',
    '#r34-modal-content p{margin:0 0 20px;line-height:1.5}',
    '#r34-modal-buttons button,#r34-manual-input button{background-color:#333;color:#fff;border:1px solid #555;padding:10px 15px;border-radius:5px;cursor:pointer;margin:0 10px}',
    '#r34-manual-input{margin-top:20px}',
    '#r34-manual-input input{display:block;width:calc(100% - 20px);margin:10px auto;padding:8px;background-color:#333;border:1px solid #555;color:#fff;border-radius:4px}',
].join('\n');

// --- Viewed-/Downloaded-Markierung (stats.js) ---
// Grüner Haken ✓ = heruntergeladen, dunkles Auge = viewed (Steamy34-Optik).
export const STATS_CSS = [
    '.image-list span.thumb{position:relative}',
    '.r34-stats-mark{position:absolute;top:6px;right:6px;z-index:3;width:24px;height:24px;box-sizing:border-box;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(31,122,62,.92)!important;color:#fff!important;box-shadow:0 1px 4px rgba(0,0,0,.45);cursor:pointer}',
    '.r34-stats-mark.r34-stats-seen{background:rgba(20,20,24,.82)!important}',
    '.r34-stats-touched .r34-stats-mark{box-shadow:0 0 0 2px rgba(255,255,255,.35),0 1px 4px rgba(0,0,0,.45)}',
    '.r34-stats-mark svg{display:block;width:14px;height:14px;pointer-events:none}',
].join('\n');

// --- FastView++ (fastview.js) ---
// Vollbild-Overlay für Bilder/Videos; Klassen mit r34-fv-Prefix, damit nichts
// mit rule34-CSS kollidiert.
export const FASTVIEW_CSS = [
    '.r34-fv-view{position:fixed;inset:0;width:100vw;height:100vh;background:rgba(0,0,0,.7);z-index:2147483000;transition:opacity .12s}',
    '.r34-fv-view.r34-fv-loading{opacity:.65}',
    '.r34-fv-view.r34-fv-loading::before{content:"";width:50px;height:50px;display:block;border-radius:50%;border:10px solid #fff;border-top:10px solid #93c393;position:fixed;left:calc(50% - 25px);top:calc(50% - 25px);z-index:2147483646;animation:r34-fv-spin 1s infinite linear}',
    '@keyframes r34-fv-spin{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}',
    '.r34-fv-view img,.r34-fv-view video{max-height:100%;max-width:100%;margin:auto;position:absolute;top:0;left:0;right:0;bottom:0;background-color:rgba(0,0,0,.1);-webkit-user-drag:none}',
    '.r34-fv-view .r34-fv-media-loading{visibility:hidden}',
    '.r34-fv-view .r34-fv-close{position:fixed;top:10px;right:10px;width:30px;height:30px;cursor:pointer;z-index:101;background:none;border:none;padding:0}',
    '.r34-fv-view .r34-fv-close::before,.r34-fv-view .r34-fv-close::after{content:"";position:absolute;width:100%;height:3px;background-color:#fff;top:50%;left:0;transform:rotate(45deg)}',
    '.r34-fv-view .r34-fv-close::after{transform:rotate(-45deg)}',
    '.r34-fv-view .r34-fv-download{position:fixed;top:10px;right:50px;z-index:101;height:32px;padding:0 12px;border-radius:999px;border:1px solid rgba(255,255,255,.25);background:rgba(20,20,24,.82);color:#fff;font:600 12px/1 system-ui,-apple-system,"Segoe UI",sans-serif;cursor:pointer}',
    '.r34-fv-view .r34-fv-download:hover{border-color:#ff5f8f}',
    '.r34-fv-view .r34-fv-download:disabled{opacity:.6;cursor:wait}',
    '.r34-fv-view .r34-fv-error{position:absolute;inset:0;z-index:100;display:flex;align-items:center;justify-content:center;padding:24px;box-sizing:border-box;color:#fff;background:rgba(0,0,0,.55);font:16px/1.4 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:center;pointer-events:none}',
    '.r34-fv-view .r34-fv-error[hidden]{display:none}',
].join('\n');
