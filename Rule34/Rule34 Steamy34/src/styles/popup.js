// styles/popup.js – POPUP_SIDE, COLLECTIONS, POPUP_INFO, MISC – Popup und Fenster
// Portiert aus "Steamy34 - 3.27.3-beta.js", Original-Zeilen 2974–4141.
// Übernommen aus dem Original; geändert sind nur Einrückung, Importe/Exporte,
// mount() für Startcode und die im README genannten Setter/Getter.
// Erzeugt von tools/generate-modules.mjs: Handänderungen hier sind möglich,
// überschreiben aber beim nächsten Erzeugen die Zuordnung in tools/module-map.mjs.


export const POPUP_SIDE_CSS = `
        /* Popup: theater mode (no sidebar) */
        .s34-pv-theaterbtn {
            display: flex;
            align-items: center;
            padding: 0 3px;
            cursor: pointer;
            color: #dcdce0 !important;
            opacity: .65;
        }
        .s34-pv-theaterbtn:hover { opacity: 1; }
        .s34-pv-theaterbtn svg { display: block; }
        .s34-pv-overlay.s34-pv-theater { grid-template-columns: minmax(0, 1fr); }
        .s34-pv-overlay.s34-pv-theater .s34-pv-side { display: none; }
        .s34-pv-overlay.s34-pv-theater .s34-pv-stage { padding: 0; }
        .s34-pv-tbar {
            display: none;
            position: absolute;
            top: 12px;
            right: 18px;
            z-index: 6;
            gap: 6px;
            opacity: .4;
            transition: opacity .15s;
        }
        .s34-pv-theater .s34-pv-tbar { display: flex; }
        .s34-pv-tbar:hover { opacity: 1; }
        .s34-pv-tbar button {
            width: 36px;
            height: 36px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0 !important;
            border-radius: 50%;
            border: 1px solid rgba(255,255,255,0.18) !important;
            background-color: rgba(16,16,20,0.75) !important;
            backdrop-filter: blur(6px);
            color: #fff !important;
            font-size: 18px;
            cursor: pointer;
        }
        .s34-pv-tbar button:hover { background-color: rgba(40,40,50,0.9) !important; }

        /* Popup: ♥ Favourite + 📁 Collection side by side */
        .s34-pv-row2 { display: flex; gap: 8px; }
        .s34-pv-row2 > * { flex: 1; min-width: 0; }
        .s34-pv-collect, .s34-post-collect, .s34-pv-later, .s34-pv-icame {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 7px;
            height: 34px;
            border-radius: 8px;
            cursor: pointer;
            font: 600 13px system-ui, -apple-system, Segoe UI, sans-serif;
            background-color: #24242a !important;
            border: 1px solid #3a3a44 !important;
            color: #e8e8ee !important;
        }
        .s34-pv-collect:hover, .s34-post-collect:hover, .s34-pv-later:hover, .s34-pv-icame:hover { border-color: #ffb347 !important; }
        .s34-pv-collect svg, .s34-post-collect svg, .s34-pv-later svg, .s34-pv-icame svg { display: block; flex: none; }
        .s34-post-collect { width: 100%; }

        /* "Save to collection" menu */
        .s34-cmenu {
            position: fixed;
            z-index: 100001;
            width: 250px;
            max-height: 60vh;
            overflow-y: auto;
            display: flex;
            flex-direction: column;
            gap: 2px;
            padding: 8px;
            border-radius: 12px;
            background-color: #24222c !important;
            border: 1px solid rgba(255,255,255,0.12) !important;
            box-shadow: 0 14px 34px rgba(0,0,0,0.6);
            color: #e8e8ee !important;
            font: 13px/1.3 system-ui, -apple-system, Segoe UI, sans-serif;
            text-align: left;
        }
        .s34-cmenu-head { padding: 2px 6px 6px; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: .8px; opacity: .6; }
        .s34-cmenu-empty { padding: 2px 6px 6px; font-size: 12px; opacity: .7; }
        .s34-cmenu .s34-cmenu-item {
            display: flex;
            align-items: center;
            gap: 8px;
            width: 100%;
            padding: 7px 8px !important;
            border-radius: 8px;
            border: none !important;
            background: transparent !important;
            color: inherit !important;
            font: inherit;
            text-align: left;
            cursor: pointer;
        }
        .s34-cmenu .s34-cmenu-item:hover { background-color: rgba(255,255,255,0.07) !important; }
        .s34-cmenu-check {
            flex: none;
            width: 16px;
            height: 16px;
            border-radius: 4px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 11px;
            font-weight: 800;
            border: 1.5px solid rgba(255,255,255,0.3) !important;
        }
        .s34-cmenu-item.s34-on .s34-cmenu-check { background-color: #ffb347 !important; border-color: #ffb347 !important; color: #1a1a1a !important; }
        .s34-cmenu-name { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .s34-cmenu-n { font-size: 11px; opacity: .5; }

        /* (3.19, #11) the tag menu - right click on a tag */
        .s34-cmenu.s34-tmenu { width: 236px; max-height: calc(100vh - 16px); padding: 6px; gap: 1px; z-index: 2147483600; }
        .s34-tm-head { display: flex; flex-direction: column; gap: 1px; padding: 4px 8px 7px; }
        .s34-tm-type { font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: .8px; opacity: .55; }
        .s34-tm-tag { font-size: 14px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .s34-cmenu .s34-tm-item { padding: 6px 8px !important; text-decoration: none !important; }
        .s34-cmenu .s34-tm-item:focus-visible { outline: 2px solid #ff3df2; outline-offset: -2px; }
        .s34-tm-ic { flex: none; width: 18px; display: flex; justify-content: center; opacity: .75; }
        .s34-tm-ic svg { display: block; }
        .s34-tm-item.s34-on .s34-tm-ic { color: #ff3df2 !important; opacity: 1; }
        .s34-cmenu .s34-tm-item.s34-tm-danger:hover { color: #ff6b81 !important; }
        .s34-tm-note { font-size: 11px; opacity: .55; white-space: nowrap; }
        .s34-tm-line { height: 1px; margin: 4px 6px; background: rgba(255,255,255,0.09); }
        .s34-tm-foot { padding: 5px 8px 2px; font-size: 11px; opacity: .45; }
        @media (hover: none) { .s34-tm-foot { display: none; } .s34-cmenu .s34-tm-item { padding: 9px 8px !important; } }
        .s34-cmenu-new { display: flex; gap: 6px; margin-top: 6px; padding-top: 8px; border-top: 1px solid rgba(255,255,255,0.08) !important; }
        .s34-cmenu-new input, .s34-coll-new input {
            flex: 1;
            min-width: 0;
            height: 30px;
            box-sizing: border-box;
            padding: 0 8px !important;
            border-radius: 7px;
            font-size: 12.5px;
            background-color: rgba(0,0,0,0.35) !important;
            border: 1px solid rgba(255,255,255,0.12) !important;
            color: #e8e8ee !important;
        }
        .s34-cmenu-new button, .s34-coll-new button {
            height: 30px;
            padding: 0 12px !important;
            border-radius: 7px;
            border: none !important;
            background: linear-gradient(135deg, #ffb347, #ff5f8f) !important;
            color: #fff !important;
            font-weight: 700;
            cursor: pointer;
        }

    `;


export const COLLECTIONS_CSS = `
        /* Windows: Collections / Stats / What's new (same look as the blacklist) */
        .s34-win {
            width: min(720px, calc(100vw - 32px));
            max-height: min(86vh, 860px);
            display: flex;
            flex-direction: column;
            box-sizing: border-box;
            border-radius: 18px;
            overflow: hidden;
            background: linear-gradient(180deg, #1f1d26 0%, #17161c 100%) !important;
            border: 1px solid rgba(255,255,255,0.08) !important;
            box-shadow: 0 30px 80px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.05);
            color: #e8e8ee !important;
            font: 13px/1.4 system-ui, -apple-system, Segoe UI, sans-serif;
            text-align: left !important;
            animation: s34-blm-in .16s ease-out;
        }
        .s34-win-head { display: flex; align-items: center; gap: 12px; padding: 18px 20px 12px; }
        .s34-win-icon {
            flex: none;
            width: 42px;
            height: 42px;
            border-radius: 12px;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #ffb347, #ff5f8f) !important;
            color: #fff !important;
        }
        .s34-win-icon svg { width: 22px; height: 22px; }
        .s34-win-heading { flex: 1; min-width: 0; }
        .s34-win-title { font-size: 18px; font-weight: 800; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .s34-win-sub { font-size: 12px; opacity: .6; }
        .s34-win .s34-win-close {
            width: 32px; height: 32px; padding: 0 !important; border-radius: 10px; border: none !important;
            background-color: rgba(255,255,255,0.06) !important; color: #e8e8ee !important; cursor: pointer; font-size: 14px;
        }
        .s34-win .s34-win-close:hover { background-color: rgba(255,255,255,0.12) !important; }
        .s34-win-body { overflow-y: auto; padding: 4px 20px 20px; display: flex; flex-direction: column; gap: 12px; }
        .s34-win-tools { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
        .s34-win-tools .s34-grow { flex: 1; }
        .s34-win .s34-win-tools button, .s34-win .s34-win-more {
            height: 32px;
            padding: 0 12px !important;
            border-radius: 9px;
            font-size: 12.5px;
            font-weight: 600;
            cursor: pointer;
            background-color: rgba(255,255,255,0.06) !important;
            border: 1px solid rgba(255,255,255,0.12) !important;
            color: #e8e8ee !important;
        }
        .s34-win .s34-win-tools button:hover, .s34-win .s34-win-more:hover { border-color: #ffb347 !important; }
        .s34-win .s34-win-tools button.s34-win-primary { background: linear-gradient(135deg, #ffb347, #ff5f8f) !important; border-color: transparent !important; color: #fff !important; }
        .s34-win-status { font-size: 12px; color: #ffcf8a !important; }
        .s34-win-status[hidden] { display: none; }
        .s34-win-empty { padding: 26px 4px; opacity: .55; font-style: italic; grid-column: 1 / -1; }
        .s34-win-note { font-size: 11.5px; opacity: .55; display: flex; flex-direction: column; gap: 8px; align-items: flex-start; }

        /* Picture tiles (inside a collection) */
        .s34-tiles { display: grid; grid-template-columns: repeat(auto-fill, minmax(130px, 1fr)); gap: 10px; }
        .s34-tile {
            position: relative;
            display: flex;
            flex-direction: column;
            border-radius: 12px;
            overflow: hidden;
            background-color: rgba(255,255,255,0.04) !important;
            border: 1px solid rgba(255,255,255,0.07) !important;
        }
        .s34-tile > a { display: block; text-decoration: none !important; }
        .s34-tile-img {
            aspect-ratio: 1 / 1;
            display: flex;
            align-items: center;
            justify-content: center;
            overflow: hidden;
            background-color: #121216 !important;
            color: #8a8a94 !important;
            font-size: 12px;
            font-weight: 600;
        }
        .s34-tile-img img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .s34-tile-cap { padding: 6px 8px 8px; min-width: 0; }
        .s34-tile-title { font-size: 12px; font-weight: 700; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .s34-tile-sub { font-size: 10.5px; opacity: .5; }
        .s34-tile-acts { position: absolute; top: 6px; right: 6px; display: flex; gap: 4px; opacity: 0; transition: opacity .12s; }
        .s34-tile:hover .s34-tile-acts { opacity: 1; }
        .s34-tile-acts a, .s34-win .s34-tile-acts button {
            width: 28px;
            height: 28px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0 !important;
            border-radius: 50%;
            border: none !important;
            background-color: rgba(16,16,20,0.82) !important;
            color: #fff !important;
            font-size: 13px;
            text-decoration: none !important;
            cursor: pointer;
        }
        .s34-tile-acts a:hover, .s34-win .s34-tile-acts button:hover { background-color: #ff5f8f !important; }

        /* Collections overview */
        .s34-coll-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(170px, 1fr)); gap: 12px; }
        .s34-win .s34-coll-card {
            display: flex;
            flex-direction: column;
            gap: 4px;
            padding: 8px !important;
            border-radius: 14px;
            text-align: left;
            cursor: pointer;
            background-color: rgba(255,255,255,0.04) !important;
            border: 1px solid rgba(255,255,255,0.08) !important;
            color: #e8e8ee !important;
            font: inherit;
        }
        .s34-win .s34-coll-card:hover { border-color: rgba(255,255,255,0.25) !important; }
        .s34-coll-cover {
            aspect-ratio: 4 / 3;
            border-radius: 10px;
            overflow: hidden;
            display: grid;
            grid-template-columns: repeat(2, minmax(0, 1fr));
            grid-template-rows: repeat(2, minmax(0, 1fr));
            gap: 2px;
            place-items: stretch;
            background-color: #121216 !important;
            color: #6a6a74 !important;
        }
        .s34-coll-cover svg { width: 34px; height: 34px; grid-column: 1 / -1; grid-row: 1 / 3; place-self: center; }
        .s34-coll-cover img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .s34-coll-cover.s34-coll-cover-n1 img { grid-column: 1 / -1; grid-row: 1 / 3; }
        .s34-coll-cover.s34-coll-cover-n2 img { grid-row: 1 / 3; }
        .s34-coll-cover.s34-coll-cover-n3 img:first-child { grid-row: 1 / 3; }
        .s34-coll-name { font-weight: 700; font-size: 13.5px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; padding: 2px 2px 0; }
        .s34-coll-n { font-size: 11px; opacity: .55; padding: 0 2px; }
        /* (Beta 3.16) Collections, tidied: calm cards, an "Empty" placeholder, a dashed "+ New collection",
           one toolbar row (back · order · out once downloaded … ⋯ · Download all), a quiet note */
        .s34-coll-cover.s34-coll-cover-empty { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; background-color: rgba(255,255,255,0.03) !important; color: #5e5c66 !important; }
        .s34-coll-cover.s34-coll-cover-empty svg { width: 26px; height: 26px; grid-column: auto; grid-row: auto; }
        .s34-coll-cover.s34-coll-cover-empty span { font-size: 11px; letter-spacing: .4px; }
        .s34-win .s34-coll-card.s34-coll-new { padding: 0 !important; border-style: dashed !important; background: transparent !important; justify-content: center; min-height: 140px; }
        .s34-win .s34-coll-newbtn { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; width: 100%; border: none !important; background: transparent !important; color: #9a98a3 !important; font: 600 12.5px system-ui, sans-serif; cursor: pointer; }
        .s34-win .s34-coll-newbtn:hover { color: #fff !important; }
        .s34-coll-newform { display: flex; flex-direction: column; gap: 8px; padding: 12px; }
        .s34-coll-newform[hidden] { display: none; }
        .s34-win .s34-coll-newform input { height: 32px; padding: 0 10px; border: 1px solid rgba(255,255,255,0.14) !important; background: rgba(0,0,0,.3) !important; color: inherit !important; font: 13px system-ui, sans-serif; }
        .s34-win .s34-coll-newform .s34-coll-create { height: 32px; border: none !important; background: linear-gradient(135deg, #ff5f8f, #8b3dff) !important; color: #fff !important; font: 700 12.5px system-ui, sans-serif; cursor: pointer; }
        .s34-win-tools.s34-coll-bar { flex-wrap: nowrap; gap: 8px; }
        .s34-win .s34-win-tools .s34-coll-back { width: 34px; padding: 0 !important; font-size: 16px; }
        .s34-coll-morewrap { position: relative; }
        .s34-win .s34-win-tools .s34-coll-more { width: 34px; padding: 0 !important; font-size: 16px; letter-spacing: 1px; }
        .s34-coll-menu { position: absolute; right: 0; top: calc(100% + 4px); z-index: 5; display: flex; flex-direction: column; min-width: 200px; padding: 4px; background: #17161c !important; border: 1px solid rgba(255,255,255,0.12) !important; box-shadow: 0 14px 34px rgba(0,0,0,.6); }
        .s34-coll-menu[hidden] { display: none; }
        .s34-win .s34-coll-menu button { justify-content: flex-start; height: 32px; width: 100%; padding: 0 10px !important; border: none !important; background: transparent !important; text-align: left; font: 600 12.5px system-ui, sans-serif; }
        .s34-win .s34-coll-menu button:hover { background: rgba(255,255,255,0.06) !important; }
        .s34-win .s34-coll-menu button[hidden] { display: none; }
        .s34-win .s34-coll-menu .s34-coll-danger { color: #ff7a8a !important; }
        .s34-win .s34-win-tools.s34-coll-bar button.s34-win-primary { background: linear-gradient(135deg, #ff5f8f, #8b3dff) !important; border-color: transparent !important; white-space: nowrap; }
        @media (max-width: 640px) { .s34-win-tools.s34-coll-bar { flex-wrap: wrap; } }
        /* (Beta 3.10) collection tools: note, sort, cover, drag to arrange */
        .s34-coll-notep { font-size: 11px; opacity: .7; padding: 0 2px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-style: italic; }
        .s34-win textarea.s34-coll-note { display: block; width: 100%; box-sizing: border-box; margin: 0 0 10px; padding: 6px 2px; min-height: 30px; resize: none; border-radius: 0;
            border: none !important; border-bottom: 1px solid transparent !important; background: transparent !important; color: inherit !important; font: 13px/1.45 system-ui, sans-serif; opacity: .85; }
        .s34-win textarea.s34-coll-note:hover { border-bottom-color: rgba(255,255,255,0.12) !important; }
        .s34-win textarea.s34-coll-note:focus { outline: none; opacity: 1; border-bottom-color: #ff5f8f !important; }
        .s34-win select.s34-coll-sort { height: 32px; padding: 0 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,0.12) !important; background: rgba(255,255,255,0.04) !important; color: inherit !important; font: 600 12px system-ui, sans-serif; }
        .s34-win select.s34-coll-sort option { background: #1c1c22; color: #e8e8ee; }
        .s34-tiles-drag .s34-tile { cursor: grab; }
        .s34-win .s34-coll-dropdl { display: inline-flex; align-items: center; gap: 6px; font-size: 12px; opacity: .85; cursor: pointer; white-space: nowrap; }
        .s34-win .s34-coll-dropdl input { accent-color: #ff5f8f; }
        .s34-tile.s34-dragging { opacity: .35; }
        .s34-tile.s34-drop-before { box-shadow: -4px 0 0 #ff5f8f; }
        .s34-tile.s34-drop-after { box-shadow: 4px 0 0 #ff5f8f; }
        .s34-win .s34-tile-acts button.s34-tile-cover.s34-on { background-color: #f5b301 !important; color: #111 !important; }
        .s34-tile.s34-tile-iscover .s34-tile-acts { opacity: 1; }
        .s34-tile.s34-tile-iscover .s34-tile-acts button:not(.s34-on) { opacity: 0; }
        .s34-tile.s34-tile-iscover:hover .s34-tile-acts button { opacity: 1; }
        .s34-coll-new { cursor: default; justify-content: center; gap: 8px !important; }
        .s34-coll-plus { font-size: 26px; font-weight: 300; text-align: center; opacity: .5; }
        .s34-coll-new input { flex: none; width: 100%; }

        /* Stats */
        .s34-stat-tiles { display: grid; grid-template-columns: repeat(3, 1fr); gap: 10px; }
        .s34-stat-tile {
            display: flex;
            flex-direction: column;
            padding: 12px 14px;
            border-radius: 12px;
            background-color: rgba(255,255,255,0.04) !important;
            border: 1px solid rgba(255,255,255,0.07) !important;
        }
        .s34-stat-tile b {
            font-size: 22px;
            font-weight: 800;
            background: linear-gradient(135deg, #ffb347, #ff5f8f);
            -webkit-background-clip: text;
            background-clip: text;
            color: transparent !important;
        }
        .s34-stat-tile span { font-size: 11.5px; opacity: .6; }
        .s34-stat-label { margin: 6px 0 2px; font-size: 10.5px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; color: #ff8fa3 !important; }
        .s34-stat-chart { display: flex; gap: 5px; align-items: flex-end; height: 120px; }
        .s34-stat-day { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 4px; height: 100%; }
        .s34-stat-cols { flex: 1; width: 100%; display: flex; gap: 2px; align-items: flex-end; }
        .s34-stat-cols i { flex: 1; min-height: 2px; border-radius: 3px 3px 0 0; }
        .s34-stat-v { background-color: #8b7bff !important; }
        .s34-stat-d { background-color: #ff5f8f !important; }
        .s34-stat-day span { font-size: 10px; opacity: .5; }
        .s34-stat-legend { display: flex; align-items: center; gap: 6px; font-size: 11.5px; opacity: .7; }
        .s34-stat-legend span { width: 10px; height: 10px; border-radius: 3px; display: inline-block; }
        .s34-stat-legend span + span { margin-left: 10px; }
        .s34-stat-tops { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }
        .s34-stat-bar { display: grid; grid-template-columns: minmax(0, 1fr) 60px 24px; align-items: center; gap: 6px; margin: 4px 0; font-size: 12px; }
        .s34-stat-name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-weight: 600; color: inherit !important; }
        .s34-stat-track i { color: inherit !important; }
        .s34-stat-bar.s34-blm-artist    { color: #ff8a80 !important; }
        .s34-stat-bar.s34-blm-character { color: #7ee07e !important; }
        .s34-stat-bar.s34-blm-copyright { color: #d68cff !important; }
        .s34-stat-track { height: 6px; border-radius: 999px; background-color: rgba(255,255,255,0.07) !important; overflow: hidden; }
        .s34-stat-track i { display: block; height: 100%; border-radius: 999px; background-color: currentColor !important; }
        .s34-stat-bar b { font-size: 11px; text-align: right; color: #e8e8ee !important; }
        .s34-stat-bar.s34-blm-artist, .s34-stat-bar.s34-blm-character, .s34-stat-bar.s34-blm-copyright { border: none !important; background: none !important; }
        @media (max-width: 640px) {
            .s34-stat-tops, .s34-stat-tiles { grid-template-columns: 1fr 1fr; }
        }

        /* Sidebar: Collections · Stats */
        .s34-hub { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 6px; margin: 14px 0 -6px; }
        .s34-tools .s34-hub { margin: 0; }
        .s34-hub button {
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 2px;
            min-width: 0;
            padding: 8px 4px !important;
            border-radius: 9px;
            cursor: pointer;
            background-color: #1c1c20 !important;
            border: 1px solid #33333a !important;
            color: #dcdce0 !important;
            font: 12px system-ui, -apple-system, Segoe UI, sans-serif;
        }
        .s34-hub button:hover { background-color: #24242a !important; border-color: #ffb347 !important; }
        .s34-hub svg { display: block; color: #ffb347 !important; }
        .s34-hub button { overflow: hidden; }
        .s34-hub b, .s34-hub small {
            display: block;
            max-width: 100%;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
            text-align: center;
        }
        .s34-hub b { font-size: 10.5px; letter-spacing: -.1px; }
        .s34-hub small { font-size: 9.5px; opacity: .55; }

        /* (Beta 3.8) Collections on all devices: the one-time choice, the
           favourites page bar and the folder chips on its thumbnails */
        .s34-collsync-card { margin: 0 0 16px; padding: 14px 16px; border-radius: 12px; background: rgba(255,95,143,.08); border: 1px solid rgba(255,95,143,.35); }
        .s34-collsync-card b { display: block; font-size: 15px; margin-bottom: 4px; }
        .s34-collsync-card p { margin: 0 0 8px; font-size: 13px; line-height: 1.5; opacity: .9; }
        .s34-collsync-card .s34-collsync-small { font-size: 12px; opacity: .65; }
        .s34-collsync-btns { display: flex; gap: 8px; justify-content: flex-end; flex-wrap: wrap; }
        .s34-favcoll-bar { margin: 0 0 16px; padding: 14px 16px; border-radius: 12px; background: var(--s34-panel, rgba(255,255,255,.04)); border: 1px solid rgba(255,255,255,.08); }
        .s34-favcoll-bar h2 { margin: 0; font-size: 20px; }
        .s34-dlw-filter { flex: 1 1 240px; min-width: 0; padding: 7px 10px; border-radius: 8px; border: 1px solid rgba(255,255,255,.14) !important; background: rgba(0,0,0,.25) !important; color: inherit !important; font: inherit; font-size: 13px; }
        /* (3.27) search + shuffle: collections, favourites */
        .s34-win-tools.s34-find[hidden], .s34-win-more[hidden] { display: none !important; }
        .s34-win .s34-win-tools button.s34-find-shuffle { white-space: nowrap; }
        .s34-favcoll-find { display: flex; flex-wrap: wrap; gap: 6px; margin: 4px 0 10px; }
        .s34-favcoll-find button { padding: 6px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.05); color: inherit; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; white-space: nowrap; }
        .s34-favcoll-find button:hover { border-color: #ff5f8f; }
        /* (3.27.1) your favourites shuffled on their page */
        .s34-favcoll-find [hidden], .s34-favmix-status[hidden], .s34-favmix-more[hidden] { display: none !important; }
        .s34-favmix-status { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; margin: 0 0 10px; font-size: 13px; }
        .s34-favmix-status button { border: none; background: transparent; color: inherit; font: inherit; font-weight: 600; text-decoration: underline; cursor: pointer; }
        .s34-favmix-status select { margin-left: auto; padding: 5px 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,.14) !important; background: rgba(0,0,0,.25) !important; color: inherit !important; font: inherit; }
        html.s34-favmix-on :is(#paginator, .s34-page-divider) { display: none !important; }
        .s34-shuffle { display: inline-flex; align-items: center; gap: 6px; margin: 0 0 10px; padding: 6px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,.14) !important; background: rgba(255,255,255,.05) !important; color: inherit !important; font: 600 13px system-ui, sans-serif; cursor: pointer; }
        .s34-shuffle:hover { border-color: #ff5f8f !important; }
        .s34-shuffle.s34-shuffle-sb { display: flex; width: 100%; justify-content: center; margin: 8px 0 0; box-sizing: border-box; }
        .s34-win-more { display: block; margin: 14px auto 4px; padding: 8px 16px; border-radius: 8px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.05); color: inherit; font: inherit; font-weight: 600; cursor: pointer; }
        .s34-win-more:hover { border-color: #ff5f8f; }
        .s34-favcoll-top { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; margin-bottom: 6px; }
        .s34-favcoll-acts { margin-left: auto; display: flex; gap: 6px; flex-wrap: wrap; }
        .s34-favcoll-acts button { display: inline-flex; align-items: center; gap: 6px; padding: 6px 12px; border-radius: 8px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.05); color: inherit; font: inherit; font-size: 13px; font-weight: 600; cursor: pointer; }
        .s34-favcoll-acts button:hover { border-color: #ff5f8f; }
        .s34-favcoll-acts button svg { width: 14px; height: 14px; }
        .s34-favcoll-acts .s34-favcoll-primary { background: #ff5f8f !important; border-color: #ff5f8f !important; color: #fff !important; }
        .s34-batch button.s34-armed { background: #c0392b !important; color: #fff !important; }
        .s34-favcoll-bar p { margin: 0 0 10px; opacity: .7; font-size: 13px; }
        .s34-favcoll-view { display: flex; flex-wrap: wrap; gap: 4px 18px; margin: 8px 0 4px; }
        .s34-favcoll-view .s34-q-switch { margin: 0; }
        .s34-favcoll-list { display: flex; flex-wrap: wrap; gap: 6px; }
        .s34-favcoll-list button { display: inline-flex; align-items: center; gap: 6px; padding: 5px 10px; border-radius: 99px; border: 1px solid rgba(255,255,255,.12); background: rgba(255,255,255,.05); color: inherit; font: inherit; font-size: 13px; cursor: pointer; }
        .s34-favcoll-list button:hover { border-color: #ff5f8f; }
        .s34-favcoll-list small { opacity: .6; }
        .s34-cchip { position: absolute; left: 6px; top: 6px; z-index: 4; transition: opacity .15s; max-width: calc(100% - 12px); display: inline-flex; align-items: center; gap: 4px; padding: 2px 7px; border-radius: 6px; background-color: rgba(20,20,24,0.85) !important; color: #fff !important; font: 600 11px/1.4 system-ui, sans-serif; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: none; }
        .s34-cchip svg { flex: none; width: 12px; height: 12px; }
        /* top left like the VID / GIF label - under it when there is one; the
           score pill takes its place while hovering */
        span.thumb:has(.s34-badge, .s34-new-badge) .s34-cchip { top: 30px; }
        html.s34-tx-below span.thumb .s34-cchip { top: 6px; }
        span.thumb:hover:has(.s34-info) .s34-cchip { opacity: 0; }

    `;


export const POPUP_INFO_CSS = `
        /* Popup: auto next (slideshow) */
        .s34-auto {
            display: flex;
            flex-direction: column;
            gap: 7px;
            padding: 9px 10px;
            border-radius: 10px;
            background-color: #1c1c21 !important;
            border: 1px solid #2a2a31 !important;
            color: #dcdce0 !important;
            font-size: 12px;
        }
        .s34-auto.s34-auto-running { border-color: rgba(255,95,143,0.5) !important; }
        .s34-auto .s34-auto-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 7px;
            height: 32px;
            border-radius: 8px;
            cursor: pointer;
            font: 600 13px system-ui, -apple-system, Segoe UI, sans-serif;
            background-color: #24242a !important;
            border: 1px solid #3a3a44 !important;
            color: #e8e8ee !important;
        }
        .s34-auto .s34-auto-toggle:hover { border-color: #ff5f8f !important; }
        .s34-auto .s34-auto-toggle.s34-on {
            background: linear-gradient(135deg, #ff5f8f, #8b3dff) !important;
            border-color: transparent !important;
            color: #fff !important;
        }
        .s34-auto-icon { font-size: 11px; letter-spacing: -1px; }
        .s34-auto-row { display: flex; align-items: center; gap: 8px; }
        .s34-auto-row span { opacity: .65; }
        .s34-auto .s34-auto-row input[type="range"] {
            flex: 1;
            min-width: 0;
            padding: 0 !important;
            border: none !important;
            background: transparent !important;
            accent-color: #ff5f8f;
            cursor: pointer;
        }
        .s34-auto-sec { min-width: 30px; text-align: right; font-size: 12px; color: #fff !important; }
        .s34-auto-bar {
            display: none;
            height: 4px;
            border-radius: 999px;
            overflow: hidden;
            background-color: rgba(255,255,255,0.08) !important;
        }
        .s34-auto.s34-auto-running .s34-auto-bar { display: block; }
        .s34-auto-bar i {
            display: block;
            height: 100%;
            width: 0%;
            border-radius: 999px;
            background: linear-gradient(90deg, #ff5f8f, #8b3dff) !important;
            transition: width .1s linear;
        }
        .s34-auto-note { font-size: 10.5px; opacity: .5; }

        /* Popup: post info */
        .s34-pv-info {
            display: flex;
            flex-direction: column;
            gap: 6px;
            padding: 10px;
            border-radius: 8px;
            background-color: #1c1c21 !important;
            border: 1px solid #2a2a31 !important;
            font-size: 12px;
            color: #c8c8ce !important;
        }
        .s34-pv-info:empty { display: none; }
        .s34-pv-stats { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; }
        .s34-pv-score { font-weight: 700; color: #ffd36b !important; font-size: 13px; }
        .s34-pv-vote {
            height: 22px;
            padding: 0 7px !important;
            border-radius: 6px;
            cursor: pointer;
            font-size: 11px;
            background-color: #26262d !important;
            border: 1px solid #3a3a44 !important;
            color: #e8e8ec !important;
        }
        .s34-pv-vote:hover { border-color: #7ee07e !important; color: #7ee07e !important; }
        .s34-pv-vote.s34-on { background-color: rgba(126,224,126,0.15) !important; border-color: #7ee07e !important; color: #7ee07e !important; }
        .s34-pv-pill {
            padding: 1px 7px;
            border-radius: 999px;
            background-color: #26262d !important;
            border: 1px solid #33333a !important;
            font-size: 11px;
        }
        .s34-pv-line { overflow-wrap: anywhere; }
        .s34-pv-info a { color: #8ab4f8 !important; text-decoration: none !important; }
        .s34-pv-info a:hover { text-decoration: underline !important; }
        .s34-pv-notice {
            padding: 6px 8px;
            border-radius: 6px;
            background-color: rgba(255,184,107,0.10) !important;
            border: 1px solid rgba(255,184,107,0.35) !important;
            color: #ffd9ad !important;
            overflow-wrap: anywhere;
        }

        /* Popup: right side scrolls - media fills the first screen, comments below */
        .s34-pv-main {
            position: relative;
            min-width: 0;
            min-height: 0;
            overflow-y: auto;
            overflow-x: hidden;
            scrollbar-width: thin;
        }
        .s34-pv-main > .s34-pv-stage { height: 100%; box-sizing: border-box; }
        /* Comments */
        .s34-cm-section {
            max-width: 820px;
            margin: 0 auto;
            padding: 28px 24px 70px;
            box-sizing: border-box;
            color: #e4e4ea !important;
            font: 13.5px/1.55 system-ui, -apple-system, Segoe UI, sans-serif;
            text-align: left;
        }
        .s34-cm-head {
            display: flex;
            align-items: center;
            gap: 10px;
            padding-bottom: 14px;
            margin-bottom: 8px;
            border-bottom: 1px solid rgba(255,255,255,0.08) !important;
        }
        .s34-cm-head h3 { margin: 0 !important; font-size: 18px !important; font-weight: 800; color: #fff !important; }
        .s34-cm-count {
            padding: 1px 9px;
            border-radius: 999px;
            font-size: 12px;
            font-weight: 700;
            background-color: rgba(255,95,143,0.16) !important;
            color: #ff8fb0 !important;
        }
        .s34-cm-count[hidden] { display: none; }
        .s34-cm-write {
            margin-left: auto;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 1px;
            padding: 6px 12px;
            border-radius: 9px;
            text-decoration: none !important;
            background-color: rgba(255,255,255,0.06) !important;
            border: 1px solid rgba(255,255,255,0.12) !important;
            color: #e8e8ee !important;
        }
        .s34-cm-write-main { display: inline-flex; align-items: center; gap: 6px; font-size: 12.5px; font-weight: 600; }
        .s34-cm-write-main svg { display: block; opacity: .8; }
        .s34-cm-write-sub { font-size: 10.5px; font-weight: 500; opacity: .55; white-space: nowrap; }
        .s34-cm-write:hover { border-color: #ff5f8f !important; color: #fff !important; }
        .s34-cm-write:hover .s34-cm-write-sub { opacity: .8; }
        .s34-cm-list { display: flex; flex-direction: column; gap: 4px; }
        .s34-cm {
            display: flex;
            gap: 12px;
            padding: 12px 10px;
            border-radius: 12px;
            transition: background-color .12s;
        }
        .s34-cm:hover { background-color: rgba(255,255,255,0.035) !important; }
        .s34-cm-avatar {
            flex: none;
            width: 36px;
            height: 36px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            font: 800 15px system-ui, -apple-system, Segoe UI, sans-serif;
            color: #fff !important;
            box-shadow: inset 0 0 0 2px rgba(255,255,255,0.12);
        }
        .s34-cm-main { flex: 1; min-width: 0; }
        .s34-cm-meta { display: flex; flex-wrap: wrap; align-items: baseline; gap: 8px; margin-bottom: 3px; }
        .s34-cm-user { font-weight: 700; color: #fff !important; text-decoration: none !important; }
        a.s34-cm-user:hover { text-decoration: underline !important; }
        .s34-cm-date { font-size: 11.5px; opacity: .5; }
        .s34-cm-score {
            font-size: 11px;
            font-weight: 700;
            padding: 0 6px;
            border-radius: 6px;
            background-color: rgba(126,224,126,0.12) !important;
            color: #7ee07e !important;
        }
        .s34-cm-text { white-space: pre-wrap; overflow-wrap: anywhere; color: #d4d4dc !important; }
        .s34-cm-text a { color: #8ab4f8 !important; }
        .s34-cm-empty { padding: 26px 4px; opacity: .6; font-style: italic; display: flex; align-items: center; gap: 8px; }
        .s34-cm-more {
            display: block;
            width: 100%;
            margin: 8px 0 4px;
            height: 36px;
            border-radius: 10px;
            border: 1px solid rgba(255,255,255,0.12) !important;
            background-color: rgba(255,255,255,0.05) !important;
            color: #e8e8ee !important;
            font: 600 12.5px system-ui, -apple-system, Segoe UI, sans-serif;
            cursor: pointer;
        }
        .s34-cm-more:hover { border-color: #ff5f8f !important; }
        .s34-cm-more:disabled { opacity: .6; cursor: progress; }

        /* (Beta 3.9.2) Info as chips: when, who, where from */
        .s34-pv-chips2 { display: flex; flex-wrap: wrap; gap: 6px; margin-top: 8px; }
        .s34-pv-chip2 { display: inline-flex; align-items: center; gap: 4px; padding: 3px 9px; border-radius: 99px; border: 1px solid rgba(255,255,255,.12) !important;
            background: rgba(255,255,255,.05) !important; color: #dcdce4 !important; font: 500 12px/1.4 system-ui, sans-serif; text-decoration: none !important; max-width: 100%; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        a.s34-pv-chip2:hover { border-color: #ff5f8f !important; color: #fff !important; }
        .s34-pv-source { font-weight: 700; }
        /* (Beta 3.9.2) Favourite · Collection / Later · iCame: two even rows */
        .s34-pv-row2 { display: grid !important; grid-template-columns: 1fr 1fr; gap: 6px; }
        .s34-pv-row2 > button { width: auto !important; min-width: 0; justify-content: center; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        .s34-pv-row2 > button span { overflow: hidden; text-overflow: ellipsis; }
        /* (Beta 3.9.3) More: Find source · Similar · Upscale · Report */
        .s34-pv-more { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 6px; }
        .s34-pv-morebtn { display: flex; align-items: center; justify-content: center; height: 30px; padding: 0 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,.12) !important;
            background: rgba(255,255,255,.04) !important; color: #cfcfd8 !important; font: 600 12px/1 system-ui, sans-serif; text-decoration: none !important; cursor: pointer; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; box-sizing: border-box; }
        .s34-pv-morebtn:hover { border-color: #ff5f8f !important; color: #fff !important; }
        .s34-pv-report:hover { border-color: #ff6b6b !important; }
        .s34-report-why { width: 100%; box-sizing: border-box; margin: 4px 0 10px; padding: 8px 10px; border-radius: 8px; border: 1px solid #3a3a44 !important; background: #121216 !important; color: #eee !important; font: 14px system-ui, sans-serif; resize: vertical; }
        /* (Beta 3.9.4) Similar: a filmstrip along the bottom of the picture */
        .s34-pv-simstrip { position: sticky; bottom: 0; z-index: 6; margin-top: -132px; height: 132px; box-sizing: border-box; padding: 8px 10px; background: linear-gradient(to top, rgba(10,10,14,.96), rgba(10,10,14,.82)) !important; border-top: 1px solid rgba(255,255,255,.12); }
        .s34-pv-strip-head { display: flex; align-items: center; gap: 10px; margin-bottom: 6px; font: 600 12px system-ui, sans-serif; color: #dcdce4; }
        .s34-pv-strip-head b { flex: 1; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .s34-pv-strip-keys { flex: none; font-weight: 500; font-size: 11px; color: #9a9aa6; }
        @media (max-width: 700px) { .s34-pv-strip-keys { display: none; } }
        .s34-pv-strip-head button { border: none !important; background: none !important; color: #ccc !important; cursor: pointer; font-size: 14px; }
        .s34-pv-strip-row { display: flex; gap: 8px; overflow-x: auto; overflow-y: hidden; height: 90px; align-items: center; scrollbar-width: thin; overscroll-behavior: contain; }
        .s34-pv-strip-item { flex: none; height: 86px; width: 86px; padding: 0 !important; border-radius: 8px; overflow: hidden; border: 2px solid transparent !important; background: #1b1b20 !important; cursor: pointer; }
        .s34-pv-strip-item img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .s34-pv-strip-item:hover, .s34-pv-strip-item.s34-on { border-color: #ff5f8f !important; }
        .s34-pv-strip-wait { color: #aaa; font-size: 12px; }
        /* (3.21, #4) Versions: a strip on the right of the popup */
        .s34-pv-verstrip { position: absolute; right: 18px; top: 60px; z-index: 7; width: 98px; max-height: calc(100% - 230px); display: flex; flex-direction: column; box-sizing: border-box; padding: 8px; border-radius: 12px; background: rgba(10,10,14,.88) !important; border: 1px solid rgba(255,255,255,.12); box-shadow: 0 8px 24px rgba(0,0,0,.45); }
        .s34-pv-ver-head { display: flex; align-items: center; gap: 4px; margin-bottom: 6px; font: 600 11px system-ui, sans-serif; color: #dcdce4; }
        .s34-pv-ver-head b { flex: 1; white-space: nowrap; }
        .s34-pv-ver-hide { border: none !important; background: none !important; color: #ccc !important; cursor: pointer; font-size: 17px; line-height: 1; padding: 0 4px !important; }
        .s34-pv-ver-list { display: flex; flex-direction: column; gap: 6px; overflow-y: auto; overflow-x: hidden; scrollbar-width: none; overscroll-behavior: contain; min-height: 0; }
        .s34-pv-ver-item { flex: none; width: 80px; height: 80px; padding: 0 !important; border-radius: 8px; overflow: hidden; border: 2px solid transparent !important; background: #1b1b20 !important; cursor: pointer; }
        .s34-pv-ver-item img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .s34-pv-ver-item:hover, .s34-pv-ver-item.s34-on { border-color: #ff5f8f !important; }
        .s34-pv-ver-tab { display: none; }
        .s34-pv-verstrip.s34-closed { width: auto; padding: 0; background: none !important; border: none; box-shadow: none; }
        .s34-pv-verstrip.s34-closed > :not(.s34-pv-ver-tab) { display: none; }
        .s34-pv-verstrip.s34-closed .s34-pv-ver-tab { display: block; border: 1px solid rgba(255,255,255,.16) !important; background: rgba(10,10,14,.88) !important; color: #e6e6ee !important; border-radius: 99px; padding: 5px 11px !important; cursor: pointer; font: 700 12px system-ui, sans-serif; white-space: nowrap; }
        .s34-pv-verstrip.s34-closed .s34-pv-ver-tab:hover { border-color: #ff5f8f !important; }
        /* (3.21, #4) "+N versions": the versions fan out like playing cards */
        .s34-vfan { position: fixed; z-index: 2147483000; height: 300px; }
        .s34-vfan-cards { position: absolute; left: 0; right: 0; top: 0; height: 246px; }
        .s34-vfan-card { position: absolute; left: 50%; bottom: 0; width: 132px; height: 184px; margin-left: -66px; padding: 0 !important; border: 2px solid rgba(255,255,255,.85) !important; border-radius: 10px; overflow: hidden; background: #15151a !important; cursor: pointer; box-shadow: 0 10px 28px rgba(0,0,0,.55); transform-origin: 50% 130%; transform: scale(.9); opacity: 0; transition: transform .3s cubic-bezier(.2,.8,.2,1.1) var(--d, 0ms), opacity .2s var(--d, 0ms), border-color .15s; }
        /* (3.21) versions your filters hide: marked in the fan and the strip */
        .s34-var-badge.s34-var-filtered { background: linear-gradient(135deg, rgba(52,98,196,.95), rgba(139,61,255,.95)) !important; }
        .s34-vfan-card.s34-filtered img, .s34-pv-ver-item.s34-filtered img { opacity: .75; }
        .s34-vfan-card .s34-vfan-tag { position: absolute; left: 6px; right: 6px; bottom: 6px; padding: 2px 6px; border-radius: 99px; text-align: center;
            font: 700 10px/1.4 system-ui, sans-serif; letter-spacing: .3px; background: rgba(0,0,0,.72) !important; color: #fff !important; pointer-events: none; }
        .s34-pv-ver-item.s34-filtered { position: relative; outline: 1px dashed rgba(180,140,255,.7); outline-offset: -1px; }
        .s34-vfan.s34-open .s34-vfan-card { opacity: 1; transform: translate(var(--x), var(--y)) rotate(var(--r)); }
        .s34-vfan.s34-open .s34-vfan-card:hover, .s34-vfan.s34-open .s34-vfan-card:focus-visible { transform: translate(var(--x), calc(var(--y) - 18px)) rotate(var(--r)) scale(1.06); z-index: 99 !important; border-color: #ff5f8f !important; transition-delay: 0ms; }
        .s34-vfan-card img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .s34-vfan-card.s34-first::after { content: '1st'; position: absolute; left: 6px; top: 6px; padding: 1px 6px; border-radius: 99px; background: rgba(0,0,0,.72); color: #fff; font: 700 10px system-ui, sans-serif; }
        .s34-vfan-foot { position: absolute; left: 50%; bottom: 0; transform: translateX(-50%); display: flex; align-items: center; gap: 8px; padding: 6px 8px 6px 14px; border-radius: 99px; background: rgba(12,12,16,.94) !important; border: 1px solid rgba(255,255,255,.14); box-shadow: 0 8px 24px rgba(0,0,0,.5); white-space: nowrap; font: 600 12px system-ui, sans-serif; color: #e6e6ee; }
        .s34-vfan-foot button { border: 1px solid rgba(255,255,255,.18) !important; background: rgba(255,255,255,.06) !important; color: #e6e6ee !important; border-radius: 99px; padding: 4px 10px !important; cursor: pointer; font: inherit; }
        .s34-vfan-foot button:hover { border-color: #ff5f8f !important; }
        /* phones: a sheet at the bottom, the cards in a row */
        .s34-vfan.s34-vfan-phone { left: 0; right: 0; bottom: 0; top: auto; height: auto; padding: 14px 0 calc(12px + env(safe-area-inset-bottom, 0px)); background: rgba(12,12,16,.97) !important; border-top: 1px solid rgba(255,255,255,.14); border-radius: 16px 16px 0 0; box-shadow: 0 -10px 30px rgba(0,0,0,.5); }
        .s34-vfan-phone .s34-vfan-cards { position: static; height: auto; display: flex; gap: 10px; overflow-x: auto; overflow-y: hidden; padding: 4px 14px 12px; -webkit-overflow-scrolling: touch; }
        .s34-vfan-phone .s34-vfan-card { position: relative; left: auto; bottom: auto; margin: 0; flex: none; width: 112px; height: 152px; transform: translateY(24px); transform-origin: 50% 50%; }
        .s34-vfan-phone.s34-open .s34-vfan-card, .s34-vfan-phone.s34-open .s34-vfan-card:hover { transform: none; }
        .s34-vfan-phone .s34-vfan-foot { position: static; transform: none; margin: 0 14px; border-radius: 12px; box-shadow: none; }
        .s34-vfan-phone .s34-vfan-foot b { flex: 1; overflow: hidden; text-overflow: ellipsis; }
        /* (Beta 3.13) Viewed / Downloaded in the popup */
        .s34-pv-marks { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 6px; }
        .s34-pv-marks[hidden], .s34-pv-marks button[hidden] { display: none; }
        .s34-pv-marks button { display: flex; align-items: center; justify-content: center; gap: 6px; height: 30px; min-width: 0; padding: 0 8px !important; border: 1px solid rgba(255,255,255,.1) !important;
            background: transparent !important; color: #77757f !important; font: 600 12px system-ui, sans-serif; white-space: nowrap; cursor: pointer; }
        .s34-pv-marks button span { overflow: hidden; text-overflow: ellipsis; }
        .s34-pv-marks button:hover { border-color: rgba(255,255,255,.25) !important; color: #ddd !important; }
        .s34-pv-marks button[data-act="markseen"].s34-on { color: #8ab4f8 !important; border-color: rgba(138,180,248,.5) !important; }
        .s34-pv-marks button[data-act="markdl"].s34-on { color: #7ee07e !important; border-color: rgba(126,224,126,.5) !important; }
        .s34-pv-marks button:only-of-type, .s34-pv-marks button:has(+ button[hidden]) { grid-column: 1 / -1; }
        /* Later / iCame next to Collection */
        .s34-pv-later.s34-on { border-color: #8ab4f8 !important; color: #cfe0ff !important; }
        .s34-pv-icame svg { width: 17px; height: 17px; }
        .s34-pv-icame.s34-on { color: #9fd8ff !important; border-color: rgba(159,216,255,.6) !important; }
        .s34-pv-icame.s34-pop svg { animation: s34-splash .6s ease-out; }
        @keyframes s34-splash { 0% { transform: scale(1); } 35% { transform: scale(1.45) rotate(-8deg); } 100% { transform: scale(1); } }

        /* Popup: zoom */
        .s34-pv-overlay { grid-template-rows: minmax(0, 1fr); }
        .s34-pv-stage img.s34-pv-media:not(.s34-pv-placeholder) { cursor: zoom-in; }
        .s34-pv-stage.s34-pv-beside .s34-pv-media { cursor: zoom-out !important; }
        .s34-pv-stage.s34-pv-zoomed {
            display: block;
            overflow: auto;
            padding: 0;
            cursor: default;
        }
        .s34-pv-stage.s34-pv-zoomed img.s34-pv-media {
            display: block;
            max-width: none !important;
            max-height: none !important;
            object-fit: fill;
            margin: 0 auto;
            cursor: grab;
        }
        .s34-pv-stage.s34-pv-dragging img.s34-pv-media { cursor: grabbing !important; }
        .s34-pv-stage.s34-pv-strip { overflow-x: hidden; overflow-y: auto; }
        .s34-pv-stage.s34-pv-strip img.s34-pv-media { cursor: zoom-out; }

    `;


export const MISC_CSS = `
        /* Private notes (3.18) - pins. Colours from variables on the layer (13b-notes - not recoloured); !important where steamy34's general button / field styles would win */
        .s34-notes { position: fixed !important; z-index: 60 !important; pointer-events: none !important; font-family: system-ui, -apple-system, Segoe UI, sans-serif !important; }
        .s34-pv-overlay .s34-notes { z-index: 5 !important; }
        .s34-pv-overlay.s34-pv-blocked .s34-notes { display: none !important; }
        .s34-notes.s34-notes-draw { pointer-events: auto !important; cursor: crosshair !important; box-shadow: inset 0 0 0 2px var(--s34n-acc) !important; }
        .s34-notes .s34-pin { position: absolute !important; width: 0 !important; height: 0 !important; } /* (3.19: only the notes' pins - the search's 📌 has the same class) */
        .s34-pin-num { position: absolute !important; left: -13px !important; top: -13px !important; width: 26px !important; height: 26px !important; box-sizing: border-box !important; display: flex !important; align-items: center !important; justify-content: center !important; background: var(--s34n-acc) !important; color: var(--s34n-on-acc) !important; border: 2px solid var(--s34n-line) !important; border-radius: 0 !important; font: 800 12px/1 system-ui, sans-serif !important; cursor: pointer !important; pointer-events: auto !important; box-shadow: 0 0 0 1px var(--s34n-hair), 0 6px 16px var(--s34n-shadow) !important; transition: transform .12s !important; user-select: none !important; }
        .s34-pin-num:hover, .s34-pin-num:focus-visible, .s34-pin-editing .s34-pin-num { transform: scale(1.15) !important; outline: none !important; }
        .s34-pin-num:focus-visible, .s34-note-btn:focus-visible, .s34-note-editor textarea:focus-visible { outline: 2px solid #ff3df2 !important; outline-offset: 2px !important; }
        .s34-pin-text { position: absolute !important; left: 20px !important; top: -13px !important; z-index: 2 !important; width: max-content !important; min-width: 60px !important; max-width: 280px !important; padding: 6px 11px !important; box-sizing: border-box !important; background: var(--s34n-glass) !important; color: var(--s34n-text) !important; border: 1px solid var(--s34n-edge) !important; border-left: 3px solid var(--s34n-acc) !important; font: 13px/1.45 system-ui, sans-serif !important; white-space: pre-wrap !important; word-break: break-word !important; box-shadow: 0 14px 36px var(--s34n-shadow) !important; -webkit-backdrop-filter: blur(10px) !important; backdrop-filter: blur(10px) !important; pointer-events: none !important; opacity: 0 !important; transform: translateX(-4px) !important; transition: opacity .15s, transform .15s !important; }
        .s34-pin-left .s34-pin-text { left: auto !important; right: 20px !important; border-left: 1px solid var(--s34n-edge) !important; border-right: 3px solid var(--s34n-acc) !important; transform: translateX(4px) !important; }
        .s34-pin-num:hover + .s34-pin-text, .s34-pin-num:focus-visible + .s34-pin-text { opacity: 1 !important; transform: none !important; }
        .s34-pin-editing .s34-pin-text { display: none !important; }
        .s34-notes-hint { position: absolute !important; left: 50% !important; top: 12px !important; transform: translateX(-50%) !important; padding: 7px 12px !important; background: var(--s34n-glass) !important; color: var(--s34n-text) !important; border: 1px solid var(--s34n-edge) !important; font: 12px system-ui, sans-serif !important; white-space: nowrap !important; pointer-events: none !important; box-shadow: 0 10px 30px var(--s34n-shadow) !important; -webkit-backdrop-filter: blur(10px) !important; backdrop-filter: blur(10px) !important; }
        .s34-notes-hint b { color: var(--s34n-acc) !important; font-weight: 700 !important; }
        .s34-note-editor { position: absolute !important; z-index: 3 !important; width: 260px !important; margin: 22px 0 0 -13px !important; padding: 12px !important; box-sizing: border-box !important; background: var(--s34n-glass) !important; border: 1px solid var(--s34n-edge) !important; border-top: 3px solid var(--s34n-acc) !important; box-shadow: 0 24px 70px var(--s34n-shadow) !important; -webkit-backdrop-filter: blur(12px) !important; backdrop-filter: blur(12px) !important; pointer-events: auto !important; cursor: auto !important; }
        .s34-note-editor.s34-ed-left { margin-left: -247px !important; }
        .s34-note-editor.s34-ed-up { margin-top: 0 !important; transform: translateY(calc(-100% - 22px)) !important; }
        .s34-note-ed-head { display: flex !important; align-items: baseline !important; justify-content: space-between !important; gap: 8px !important; margin-bottom: 8px !important; color: var(--s34n-text) !important; font: 700 13px system-ui, sans-serif !important; }
        .s34-note-ed-head span { color: var(--s34n-muted) !important; font: 400 11px system-ui, sans-serif !important; }
        .s34-note-editor textarea { display: block !important; width: 100% !important; box-sizing: border-box !important; resize: vertical !important; min-height: 64px !important; margin: 0 !important; padding: 8px 10px !important; background: var(--s34n-field) !important; color: var(--s34n-text) !important; border: 1px solid var(--s34n-edge) !important; border-radius: 0 !important; box-shadow: none !important; font: 13px/1.5 system-ui, sans-serif !important; outline: none !important; }
        .s34-note-editor textarea:focus { border-color: var(--s34n-acc) !important; }
        .s34-note-editor textarea::placeholder { color: var(--s34n-muted) !important; }
        .s34-note-ed-row { display: flex !important; gap: 6px !important; margin-top: 10px !important; }
        .s34-note-btn { flex: 1 !important; padding: 7px 0 !important; text-align: center !important; border: 1px solid var(--s34n-edge) !important; background: var(--s34n-field) !important; color: var(--s34n-text) !important; font: 600 12px system-ui, sans-serif !important; cursor: pointer !important; user-select: none !important; }
        .s34-note-btn:hover, .s34-note-btn:focus-visible { border-color: var(--s34n-muted) !important; }
        .s34-note-btn.s34-note-save { flex: 1.4 !important; background: var(--s34n-acc) !important; border-color: transparent !important; color: var(--s34n-on-acc) !important; }
        .s34-note-btn.s34-note-del:hover { border-color: var(--s34n-danger) !important; color: var(--s34n-danger) !important; }
        .s34-note-ed-keys { margin-top: 8px !important; color: var(--s34n-muted) !important; font: 11px system-ui, sans-serif !important; }
        /* (3.19, #19) video controls in steamy34's look */
        .s34-vp { position: absolute; z-index: 6; transform: translateY(-100%); box-sizing: border-box; padding: 26px 10px 6px; display: flex; flex-direction: column; gap: 2px;
            background: linear-gradient(to top, rgba(0, 0, 0, .78), rgba(0, 0, 0, .35) 60%, transparent) !important; color: #fff !important;
            font: 600 12.5px/1 system-ui, -apple-system, Segoe UI, sans-serif; transition: opacity .2s; user-select: none; -webkit-user-select: none; text-align: left; }
        .s34-vp-host.s34-vp-idle .s34-vp { opacity: 0; pointer-events: none; }
        .s34-vp-host.s34-vp-idle, .s34-vp-host.s34-vp-idle video { cursor: none !important; }
        .s34-vp-row { display: flex; align-items: center; gap: 2px; min-width: 0; }
        .s34-vp-gap { flex: 1; }
        .s34-vp .s34-vp-btn { flex: none; display: inline-flex; align-items: center; justify-content: center; min-width: 34px; height: 34px; padding: 0 6px; box-sizing: border-box; border-radius: 8px; color: #fff !important; background: transparent !important; border: none !important; cursor: pointer; opacity: .9; }
        .s34-vp .s34-vp-btn:hover { background: rgba(255, 255, 255, .14) !important; opacity: 1; }
        .s34-vp .s34-vp-btn:focus-visible, .s34-vp-seek:focus-visible { outline: 2px solid #ff3df2; outline-offset: 1px; }
        .s34-vp .s34-vp-btn.s34-on { color: #ff3df2 !important; opacity: 1; }
        .s34-vp-rate { font-weight: 700; font-size: 12.5px; }
        .s34-vp-time { padding: 0 8px; font-variant-numeric: tabular-nums; white-space: nowrap; opacity: .92; }
        .s34-vp-vol { display: inline-flex; align-items: center; }
        .s34-vp input.s34-vp-volrange { -webkit-appearance: none; appearance: none; width: 0; opacity: 0; height: 4px; margin: 0 !important; padding: 0 !important; border: none !important; border-radius: 99px; cursor: pointer; transition: width .15s, opacity .15s, margin .15s;
            background: linear-gradient(to right, #fff var(--s34-vp-v, 100%), rgba(255, 255, 255, .3) var(--s34-vp-v, 100%)) !important; }
        .s34-vp-vol:hover input.s34-vp-volrange, .s34-vp input.s34-vp-volrange:focus { width: 76px; opacity: 1; margin: 0 6px 0 2px !important; }
        .s34-vp input.s34-vp-volrange::-webkit-slider-thumb { -webkit-appearance: none; width: 12px; height: 12px; border-radius: 50%; background: #fff; border: none; }
        .s34-vp input.s34-vp-volrange::-moz-range-thumb { width: 12px; height: 12px; border-radius: 50%; background: #fff; border: none; }
        .s34-vp-seek { position: relative; height: 16px; display: flex; align-items: center; cursor: pointer; touch-action: none; outline: none; }
        .s34-vp-track { position: relative; width: 100%; height: 4px; border-radius: 99px; background: rgba(255, 255, 255, .22) !important; overflow: hidden; transition: height .12s; }
        .s34-vp-seek:hover .s34-vp-track, .s34-vp-seek.s34-vp-dragging .s34-vp-track { height: 6px; }
        .s34-vp-buf { position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: rgba(255, 255, 255, .32) !important; }
        .s34-vp-done { position: absolute; left: 0; top: 0; bottom: 0; width: 0; background: #ff3df2 !important; }
        .s34-vp-knob { position: absolute; top: 50%; width: 13px; height: 13px; margin: -6.5px 0 0 -6.5px; border-radius: 50%; background: #ff3df2 !important; box-shadow: 0 0 0 3px rgba(255, 255, 255, .9), 0 1px 4px rgba(0, 0, 0, .5); transform: scale(0); transition: transform .12s; pointer-events: none; }
        .s34-vp-seek:hover .s34-vp-knob, .s34-vp-seek.s34-vp-dragging .s34-vp-knob, .s34-vp-seek:focus-visible .s34-vp-knob { transform: scale(1); }
        .s34-vp-tip { position: absolute; bottom: 20px; transform: translateX(-50%); padding: 3px 7px; border-radius: 6px; background: rgba(16, 14, 20, .92) !important; color: #fff !important; font-size: 11.5px; font-variant-numeric: tabular-nums; opacity: 0; pointer-events: none; white-space: nowrap; transition: opacity .1s; }
        .s34-vp-seek:hover .s34-vp-tip { opacity: 1; }
        .s34-vp-narrow .s34-vp-loop, .s34-vp-narrow .s34-vp-rate { display: none; }
        .s34-vp-narrow .s34-vp-time { padding: 0 4px; font-size: 11.5px; }
        .s34-vp-big { position: absolute; z-index: 5; width: 64px; height: 64px; margin: -32px 0 0 -32px; border-radius: 50%; display: none; align-items: center; justify-content: center; pointer-events: none;
            background: rgba(0, 0, 0, .55) !important; color: #fff !important; border: 2px solid rgba(255, 255, 255, .85); box-shadow: 0 4px 18px rgba(0, 0, 0, .45); }
        .s34-vp-big svg { width: 28px; height: 28px; margin-left: 3px; }
        .s34-vp-host.s34-vp-paused .s34-vp-big { display: flex; }
        .s34-vp-host:fullscreen { background: #000 !important; display: flex; align-items: center; justify-content: center; }
        .s34-vp-host:fullscreen video { width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; object-fit: contain; }
        /* Fluid Player (post pages): its bar and big button make way for ours */
        .s34-vp-fluid .fluid_controls_container, .s34-vp-fluid .fluid_initial_play, .s34-vp-fluid .fluid_initial_play_button_container, .s34-vp-fluid .fluid_html_on_pause_container, .s34-vp-fluid .fluid_timeline_preview_container { display: none !important; }
        /* the loop / speed under the video are in the bar now */
        html.s34-vp-on .s34-vopts .s34-vopt-loop, html.s34-vp-on .s34-vopts .s34-vopt-speed { display: none !important; }
        @media (hover: none) { .s34-vp .s34-vp-btn { min-width: 40px; height: 40px; } .s34-vp-seek { height: 22px; } .s34-vp-track { height: 5px; } .s34-vp-knob { transform: scale(1); } }

        /* (3.19, #7) "Strip width 120 %" while you Ctrl + scroll a long strip */
        .s34-strip-zoom { position: fixed; left: 50%; bottom: 28px; transform: translate(-50%, 8px); z-index: 2147483600; padding: 7px 14px; border-radius: 999px; background: rgba(16, 14, 20, .9) !important; color: #f4f1f8 !important; border: 1px solid rgba(255, 255, 255, .14); font: 600 13px/1.2 system-ui, sans-serif; pointer-events: none; opacity: 0; transition: opacity .15s, transform .15s; }
        .s34-strip-zoom.s34-show { opacity: 1; transform: translate(-50%, 0); }
        /* the mark on thumbnails of posts with your notes */
        .s34-note-mark { position: absolute; left: 6px; bottom: 6px; z-index: 4; display: inline-flex; align-items: center; gap: 3px; height: 20px; min-width: 20px; padding: 0 5px; box-sizing: border-box; justify-content: center; background: var(--s34n-acc, #ff3df2) !important; color: var(--s34n-on-acc, #fff) !important; border: 1.5px solid rgba(255, 255, 255, .9); box-shadow: 0 1px 4px rgba(0, 0, 0, .45); font: 800 10px/1 system-ui, sans-serif; pointer-events: auto; cursor: default; transition: opacity .15s; }
        .s34-note-mark svg { display: block; color: inherit !important; }
        .s34-note-mark b { font-weight: 800; color: inherit !important; }
        span.thumb:hover .s34-note-mark { opacity: 0; pointer-events: none; }
        html.s34-tx-below span.thumb .s34-note-mark { bottom: calc(var(--s34-strip) + 6px); }
        html.s34-tx-below span.thumb:hover .s34-note-mark { opacity: 1; }
        html.s34-selecting .image-list span.thumb .s34-note-mark { display: none !important; }
        /* (4.0, #2) Post page: rule34's picture column and ad column didn't shrink - at
           1280 px the page scrolled sideways (rule34's own layout too, by ~120 px) */
        #post-view > #right-col { min-width: 0 !important; }
        #post-view #right-col .flexi > div:not(.postViewSidebarRight) { min-width: 0 !important; }
        /* (3.20.1) Tags on the picture (always on phones, or "On the picture"): the mark covered
           them - it goes to the top left, under VID / NEW (and "+N versions" moves under it) */
        html.s34-tx-on span.thumb:has(.s34-tagbar) .s34-note-mark { bottom: auto; top: 6px; }
        html.s34-tx-on span.thumb:has(.s34-tagbar):has(.s34-badge, .s34-new-badge) .s34-note-mark { top: 30px; }
        html.s34-tx-on span.thumb:has(.s34-tagbar):has(.s34-note-mark) .s34-var-badge { top: 58px; }
        @media (hover: none), (max-width: 760px), (pointer: coarse) and (max-width: 1000px) {
            html.s34-tx-hover span.thumb:has(.s34-tagbar) .s34-note-mark { bottom: auto; top: 6px; }
            html.s34-tx-hover span.thumb:has(.s34-tagbar):has(.s34-badge, .s34-new-badge) .s34-note-mark { top: 30px; }
            html.s34-tx-hover span.thumb:has(.s34-tagbar):has(.s34-note-mark) .s34-var-badge { top: 58px; }
        }
        .s34-note-pagebtn { display: block; width: 100%; margin: 6px 0; padding: 7px 10px; box-sizing: border-box; border: 1px solid rgba(255, 255, 255, .14); border-radius: 0; background: #241d2b; color: #f2eef7; font: 600 12px system-ui, sans-serif; text-align: left; cursor: pointer; }
        .s34-note-pagebtn:hover { border-color: rgba(255, 61, 242, .6); }
        /* Saved search: "+N new" */
        .s34-sb-new {
            display: inline-block;
            margin-right: 5px;
            padding: 0 5px;
            border-radius: 4px;
            background-color: #e0457b !important;
            color: #fff !important;
            font-size: 10px;
            font-weight: 700;
            line-height: 16px;
        }

        /* Censored mode (X): every picture and video blurred - steamy34's
           own little icons (data: pictures) stay sharp. clip-path keeps the
           blur inside each picture's box. --s34-blur grows with the size on
           screen (20d-screenshot-mode.js) - 24px until it's measured. */
        html.s34-sfw img:not([src^="data:"]),
        html.s34-sfw video,
        html.s34-sfw canvas {
            filter: blur(var(--s34-blur, 24px)) saturate(.6) !important;
            clip-path: inset(0) !important;
        }
        /* (Beta 3.16.3) ...tag words: only artist / character / series / meta stay
           readable - general tags and ones of unknown type are blurred (20d) */
        html.s34-sfw .s34-chip:not(.s34-chip-artist):not(.s34-chip-character):not(.s34-chip-copyright):not(.s34-chip-metadata) .s34-chip-name,
        html.s34-sfw #tag-sidebar li:not(.tag-type-artist):not(.tag-type-character):not(.tag-type-copyright):not(.tag-type-metadata) > a,
        html.s34-sfw .s34-blm-chip:not(.s34-blm-artist):not(.s34-blm-character):not(.s34-blm-copyright):not(.s34-blm-metadata) .s34-blm-name,
        html.s34-sfw :is(.s34-pill, .s34-ft-chip):not(.s34-pill-artist):not(.s34-pill-character):not(.s34-pill-copyright):not(.s34-pill-metadata) :is(.s34-pill-text, .s34-ft-name),
        html.s34-sfw .s34-sfw-word {
            filter: blur(5px) !important;
            user-select: none;
        }
        /* ...and comments: text and names (setting censorComments) - in the
           popup and on the site's own post pages */
        html.s34-sfw-text :is(.s34-cm-text, .s34-cm-user, .s34-cm-avatar, #comment-list [id^="cbody"], #comment-list .col1 a) {
            filter: blur(5px) !important;
            user-select: none;
        }
        /* (Beta 3.17.2, #16) the feedback note: bottom right, goes after 10 s (the line shows it) */
        .s34-fb-nudge { position: fixed; right: 18px; bottom: 18px; z-index: 100002; width: 300px; max-width: calc(100vw - 36px); box-sizing: border-box;
            display: grid; gap: 4px; padding: 12px 14px 14px; overflow: hidden;
            background-color: #1c1c20 !important; border: 1px solid #33333a !important; box-shadow: 0 12px 32px rgba(0,0,0,.55);
            font: 13px/1.4 system-ui, -apple-system, Segoe UI, sans-serif; color: #dcdce0 !important;
            opacity: 0; transform: translateY(10px); transition: opacity .25s ease, transform .25s ease; }
        .s34-fb-nudge.s34-show { opacity: 1; transform: none; }
        .s34-fb-nudge b { color: #fff !important; font-size: 13.5px; }
        .s34-fb-nudge span { color: #a9a9b3 !important; }
        .s34-fb-row { display: flex; align-items: center; gap: 8px; margin-top: 6px; }
        a.s34-fb-go:is(:link, :visited) { flex: 1; display: inline-flex; justify-content: center; align-items: center; height: 30px; background: linear-gradient(135deg, #ff5f8f, #8b3dff) !important; color: #fff !important; font-weight: 700; text-decoration: none; }
        .s34-fb-nudge .s34-fb-x { width: 30px; height: 30px; padding: 0 !important; border: 1px solid #3a3a44 !important; background: transparent !important; color: #a9a9b3 !important; cursor: pointer; }
        .s34-fb-nudge .s34-fb-x:hover { color: #fff !important; }
        .s34-fb-time { position: absolute; left: 0; bottom: 0; height: 2px; width: 100%; background: linear-gradient(90deg, #ff5f8f, #8b3dff); transform-origin: left; animation: s34-fb-time 10s linear forwards; }
        .s34-fb-nudge:hover .s34-fb-time { animation-play-state: paused; }
        @keyframes s34-fb-time { from { transform: scaleX(1); } to { transform: scaleX(0); } }
        @media (max-width: 760px) { .s34-fb-nudge { right: 12px; bottom: 76px; } }
        /* "Info for a bug report" window */
        .s34-debug-win .s34-win-body { display: flex; flex-direction: column; gap: 12px; }
        .s34-debug-text {
            margin: 0;
            padding: 10px 12px;
            max-height: 44vh;
            overflow: auto;
            white-space: pre-wrap;
            word-break: break-word;
            border-radius: 8px;
            border: 1px solid #2e2e36 !important;
            background-color: #121216 !important;
            color: #dcdce0 !important;
            font: 12px/1.5 ui-monospace, Consolas, monospace;
            user-select: text;
        }
        .s34-debug-how { margin: 0; font-size: 12.5px; line-height: 1.5; opacity: .85; }
        .s34-debug-foot { display: flex; justify-content: flex-end; }
        .s34-debug-foot button {
            height: 32px;
            padding: 0 18px !important;
            border-radius: 8px;
            border: none !important;
            background: linear-gradient(135deg, #ffb347, #ff5f8f) !important;
            color: #fff !important;
            font: 600 13px system-ui, -apple-system, Segoe UI, sans-serif;
            cursor: pointer;
        }
        .s34-sfw-label {
            position: fixed;
            right: 12px;
            bottom: 12px;
            z-index: 100000;
            display: inline-flex;
            align-items: center;
            gap: 7px;
            height: 28px;
            padding: 0 6px 0 11px !important;
            border-radius: 999px;
            border: 1px solid rgba(255,255,255,0.18) !important;
            background-color: rgba(18,18,22,0.9) !important;
            color: #e8e8ee !important;
            font: 600 12px system-ui, -apple-system, Segoe UI, sans-serif;
            cursor: pointer;
            box-shadow: 0 4px 14px rgba(0,0,0,0.35);
        }
        .s34-sfw-label span { color: inherit !important; }
        @media (max-width: 760px) { .s34-sfw-label { bottom: 76px; } } /* above the messages on phones */
        .s34-sfw-label kbd {
            padding: 1px 6px;
            border-radius: 4px;
            background-color: rgba(255,255,255,0.14) !important;
            color: #fff !important;
            font: 700 11px system-ui, sans-serif;
        }

        /* Ad spaces with an ad blocker on (right column, the box above the
           posts) - posts use the space */
        .s34-empty-col { display: none !important; }
        /* Until the check (ad blocker seen last time): out of the layout */
        html.s34-adcol-early .content ~ span:has(.postListSidebarRight),
        html.s34-adcol-early .content ~ .postListSidebarRight,
        html.s34-adcol-early :is(span, div):has(~ .image-list):has(ins):not([class*="s34-"]) {
            position: absolute !important;
            visibility: hidden !important;
            pointer-events: none !important;
        }

        /* Small icon buttons (popup ✕ ? Theater, message ✕, window ✕): real
           buttons for the keyboard, but without the page's button look */
        .s34-pv-top .s34-pv-iconbtn,
        .s34-pv-top .s34-pv-iconbtn:hover {
            background: transparent !important;
            margin: 0 !important;
            font: inherit;
            line-height: 1;
            cursor: pointer;
        }
        .s34-pv-top .s34-pv-close, .s34-pv-top .s34-pv-theaterbtn { border: none !important; padding: 0 6px !important; }
        .s34-pv-top .s34-pv-close { font-size: 18px; }
        .s34-pv-top .s34-pv-help { padding: 0 !important; font-size: 13px; font-weight: 800; }
        .s34-cf-panel .s34-close { border: none !important; }
        /* Keyboard focus: a clear ring (mouse clicks don't show it) */
        .s34-pv-iconbtn:focus-visible, .s34-toast-close:focus-visible, .s34-close:focus-visible,
        .s34-gear:focus-visible, .s34-blbtn:focus-visible, .s34-dl-btn:focus-visible,
        .s34-menu-btn:focus-visible, .s34-menu-list a:focus-visible {
            outline: 2px solid #b48cff !important;
            outline-offset: 2px;
        }

        /* Phones: one Menu button (on the banner) + side panel */
        html.s34-phone-menu label.tlabel { display: none !important; }
        html.s34-phone-menu #header { position: relative; }
        .s34-menu-btn {
            position: absolute;
            top: 15px;
            right: 12px;
            z-index: 60;
            width: 42px;
            height: 42px;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 0 !important;
            border-radius: 13px !important;
            background-color: rgba(16,16,20,0.72) !important;
            border: 1px solid rgba(255,255,255,0.22) !important;
            color: #f4f4f6 !important; /* follows the colour mode (pure #fff wouldn't) */
            backdrop-filter: blur(8px);
            box-shadow: 0 4px 14px rgba(0,0,0,0.35);
            cursor: pointer;
        }
        .s34-menu-btn svg { display: block; color: inherit !important; }
        .s34-menu-btn.s34-menu-btn-fixed { position: fixed; top: 10px; right: 10px; z-index: 9990; }
        /* steamy34's own tools: hidden, shown inside the menu panel */
        .s34-menu-tools { display: none; }
        .s34-menu .s34-menu-tools { display: flex; flex-direction: column; gap: 8px; }
        .s34-menu .s34-menu-tools > * { margin: 0 !important; }
        .s34-menu .s34-menu-tools .s34-tipslink { justify-content: space-around; }
        /* Icons on dark buttons keep the button's colour (White mode would
           otherwise paint them dark - dark on dark) */
        .s34-fav-btn svg, .s34-dl-mark svg, .s34-pv-tbar svg { color: inherit !important; }
        .s34-vopt-tools { display: grid; grid-template-columns: 1fr 1fr 2fr; gap: 6px; flex: 0 0 100%; margin-top: 0; }
        .s34-vopt-tools button { height: 28px; padding: 0 8px; border-radius: 8px; border: 1px solid rgba(255,255,255,.14) !important; background: rgba(255,255,255,.04) !important; color: inherit !important; font: 600 12px system-ui, sans-serif; cursor: pointer; white-space: nowrap; }
        .s34-vopt-tools button.s34-on { border-color: #8ab4f8 !important; color: #cfe0ff !important; }
        /* ...and the shapes inside them: the colour-mode rule paints every
           element grey, which turned favourited hearts grey instead of red */
        .s34-fav-btn svg *, .s34-pv-fav svg *, .s34-dl-mark svg *, .s34-pv-tbar svg * { color: inherit !important; }
        .s34-menu-overlay {
            position: fixed;
            inset: 0;
            z-index: 100002;
            background-color: rgba(0,0,0,0.5) !important;
            opacity: 0;
            transition: opacity .18s;
        }
        .s34-menu-overlay.s34-show { opacity: 1; }
        .s34-menu {
            position: absolute;
            top: 0;
            right: 0;
            bottom: 0;
            width: min(320px, 86vw);
            box-sizing: border-box;
            display: flex;
            flex-direction: column;
            gap: 6px;
            padding: 14px 14px 28px;
            overflow-y: auto;
            background-color: #17161c !important;
            border-left: 1px solid rgba(255,255,255,0.08) !important;
            box-shadow: -20px 0 50px rgba(0,0,0,0.5);
            transform: translateX(100%);
            transition: transform .2s ease;
            font: 14px/1.3 system-ui, -apple-system, Segoe UI, sans-serif;
            text-align: left;
        }
        .s34-menu-overlay.s34-show .s34-menu { transform: none; }
        .s34-menu-head { display: flex; align-items: center; justify-content: space-between; padding: 2px 4px 6px; }
        .s34-menu-head b { font-size: 19px; font-weight: 800; color: #f2f2f6 !important; }
        .s34-menu .s34-menu-x {
            width: 38px; height: 38px; padding: 0 !important; border-radius: 11px;
            border: none !important; background-color: rgba(255,255,255,0.07) !important;
            color: #e8e8ee !important; font-size: 15px; cursor: pointer;
        }
        .s34-menu-label {
            margin: 12px 4px 4px;
            font-size: 10.5px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            color: #ff8fa3 !important;
        }
        .s34-menu-list { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; }
        .s34-menu .s34-menu-list a {
            display: flex;
            align-items: center;
            min-height: 44px;
            padding: 0 12px;
            border-radius: 12px;
            text-decoration: none !important;
            font-weight: 600;
            overflow-wrap: anywhere;
            color: #e8e8ee !important;
            background-color: rgba(255,255,255,0.045) !important;
            border: 1px solid rgba(255,255,255,0.08) !important;
        }
        .s34-menu .s34-menu-list a:active { background-color: rgba(255,255,255,0.1) !important; }
        /* (4.0) the sections with their pages (a ▾ opens them, full width below) */
        .s34-menu-groups .s34-menu-cell { position: relative; display: flex; min-width: 0; }
        .s34-menu-groups .s34-menu-cell > a { flex: 1; min-width: 0; }
        .s34-menu-groups .s34-menu-cell:has(.s34-menu-more) > a { padding-right: 40px; }
        .s34-menu .s34-menu-more {
            position: absolute; right: 2px; top: 50%; transform: translateY(-50%);
            width: 38px; height: 38px; padding: 0 !important; border: 0 !important; border-radius: 10px;
            background: none !important; color: #b9b9c3 !important; cursor: pointer;
        }
        .s34-menu .s34-menu-more::before {
            content: ''; display: inline-block; vertical-align: middle;
            border: 5px solid transparent; border-bottom: 0; border-top: 6px solid currentColor; transition: transform .15s ease;
        }
        .s34-menu-cell.s34-open .s34-menu-more::before { transform: rotate(180deg); }
        .s34-menu-subs { grid-column: 1 / -1; display: flex; flex-wrap: wrap; gap: 6px; padding: 4px 2px 8px; }
        .s34-menu-subs[hidden] { display: none; }
        .s34-menu .s34-menu-list .s34-menu-subs a {
            min-height: 38px; padding: 0 13px; border-radius: 999px; font-weight: 500; font-size: 14px;
            background-color: transparent !important;
        }
        .s34-menu .s34-menu-list a.s34-on {
            background: linear-gradient(135deg, rgba(255,95,143,0.3), rgba(139,61,255,0.3)) !important;
            border-color: rgba(255,143,176,0.55) !important;
            color: #ffd6e6 !important;
        }

    `;
