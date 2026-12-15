// features/extras-ui.js – gemeinsames Aussehen der Extras (CSS, kleine Helfer)
// Ein eigener Style-Block, erst beim ersten Fenster eingehängt: mit
// CONFIG.extras=false bleibt der Port unverändert (Parity-Test).
import { CONFIG } from '../core/settings.js';


export function extrasOn() {
    return CONFIG.extras !== false;
}


export function fmtN(n) {
    return Number(n || 0).toLocaleString('en-US');
}


export function ensureCss() {
    if (document.getElementById('s34-extras')) return;
    const st = document.createElement('style');
    st.id = 's34-extras';
    st.textContent = EXTRAS_CSS;
    (document.head || document.documentElement).appendChild(st);
}


export const EXTRAS_CSS = `
        .s34-lc { display: flex; flex-wrap: wrap; align-items: center; gap: 6px 12px; margin: 0 0 12px; padding: 10px 12px; border-radius: 10px;
            background-color: var(--s34-panel-2, #26262c) !important; border: 1px solid var(--s34-border, rgba(255,255,255,.1)); }
        .s34-lc-btn { display: inline-flex; align-items: center; gap: 7px; padding: 7px 12px; border-radius: 8px; cursor: pointer; font: 600 12.5px/1.2 system-ui, sans-serif;
            background-color: var(--s34-panel, #1c1c20) !important; color: var(--s34-fg, #e8e8ee) !important; border: 1px solid var(--s34-border, rgba(255,255,255,.14)) !important; }
        .s34-lc-btn:hover { border-color: var(--s34-accent, #c03cff) !important; }
        .s34-lc-btn[disabled] { opacity: .6; cursor: progress; }
        .s34-lc-hint { flex: 1 1 280px; font-size: 11.5px; line-height: 1.4; color: var(--s34-muted, #9a9aa6); }
        .s34-lc-hint b { font-weight: 600; color: var(--s34-fg, #e8e8ee); }
        .s34-lc-result { flex-basis: 100%; display: flex; flex-direction: column; gap: 10px; padding-top: 9px; border-top: 1px solid var(--s34-border, rgba(255,255,255,.1)); }
        .s34-lc-sum { font-size: 12.5px; line-height: 1.45; }
        .s34-lc-block { display: flex; flex-direction: column; gap: 4px; font-size: 12px; line-height: 1.45; }
        .s34-lc-block > b { font-size: 12.5px; }
        .s34-lc-ok { color: #4cbf6a; }
        .s34-lc-warn { color: #e6b23c; }
        .s34-lc-list { margin: 0; padding: 0; list-style: none; display: flex; flex-wrap: wrap; gap: 4px 10px; max-height: 150px; overflow: auto; }
        .s34-lc-list a { color: var(--s34-accent, #c03cff); text-decoration: none; }
        .s34-lc-list a:hover { text-decoration: underline; }
        .s34-lc-muted { color: var(--s34-muted, #9a9aa6); }
        .s34-lc-mark { align-self: flex-start; padding: 6px 12px; border-radius: 8px; cursor: pointer; font: 600 12px/1.2 system-ui, sans-serif;
            background-color: #2e9e4f !important; color: #fff !important; border: 1px solid transparent !important; }
        .s34-noteswin .s34-nw-row { display: flex; flex-direction: row; align-items: flex-start; gap: 10px; padding: 9px 0; border-top: 1px solid var(--s34-border, rgba(255,255,255,.1)); }
        .s34-nw-col { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
        .s34-nw-thumb { width: 46px; height: 46px; flex: 0 0 46px; border-radius: 6px; overflow: hidden; background-color: var(--s34-panel-2, #26262c); }
        .s34-nw-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .s34-noteswin .s34-nw-row:first-of-type { border-top: none; }
        .s34-nw-top { display: flex; align-items: center; gap: 10px; font-size: 11.5px; }
        .s34-nw-top a { color: var(--s34-accent, #c03cff); text-decoration: none; font-weight: 600; }
        .s34-nw-top a:hover { text-decoration: underline; }
        .s34-nw-del { margin-left: auto; padding: 3px 9px; border-radius: 6px; cursor: pointer; font: 500 11px/1.3 system-ui, sans-serif;
            background: transparent !important; color: var(--s34-muted, #9a9aa6) !important; border: 1px solid var(--s34-border, rgba(255,255,255,.14)) !important; }
        .s34-nw-del:hover { color: #ff6b81 !important; border-color: #ff6b81 !important; }
        .s34-nw-text { font-size: 12.5px; line-height: 1.45; white-space: pre-wrap; word-break: break-word; }
        .s34-nw-empty { padding: 14px 0; color: var(--s34-muted, #9a9aa6); font-size: 12.5px; }
        .s34-privacy-backup { margin: 8px 0 0; font-size: 11.5px; color: var(--s34-muted, #9a9aa6); }
        .s34-privacy-backup b { color: var(--s34-fg, #e8e8ee); }

        /* New for you */
        .s34-ib-sec { margin: 14px 0 4px; font: 800 10.5px system-ui, sans-serif; letter-spacing: .8px; text-transform: uppercase; color: var(--s34-muted, #9a9aa6); }
        .s34-ib-row { display: flex; align-items: center; gap: 10px; padding: 8px 0; border-top: 1px solid var(--s34-border, rgba(255,255,255,.08)); }
        .s34-ib-row:first-of-type { border-top: none; }
        .s34-ib-name { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
        .s34-ib-name b { font-size: 13px; font-weight: 600; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .s34-ib-name small { font-size: 11px; color: var(--s34-muted, #9a9aa6); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .s34-ib-n { flex: none; font: 700 12px system-ui, sans-serif; color: #ffb347; }
        .s34-ib-btn { flex: none; padding: 5px 10px; border-radius: 7px; cursor: pointer; font: 600 11.5px/1.2 system-ui, sans-serif;
            background: transparent !important; color: var(--s34-fg, #e8e8ee) !important; border: 1px solid var(--s34-border, rgba(255,255,255,.16)) !important; }
        .s34-ib-btn:hover { border-color: var(--s34-accent, #c03cff) !important; }
        .s34-ib-empty { padding: 12px 0; color: var(--s34-muted, #9a9aa6); font-size: 12.5px; line-height: 1.5; }

        /* Artist dossier */
        .s34-dos-head { display: flex; align-items: center; gap: 12px; padding-bottom: 10px; }
        .s34-dos-name { flex: 1; min-width: 0; }
        .s34-dos-name b { display: block; font-size: 18px; font-weight: 700; }
        .s34-dos-name small { font-size: 11.5px; color: var(--s34-muted, #9a9aa6); }
        .s34-dos-stats { display: grid; grid-template-columns: repeat(auto-fit, minmax(96px, 1fr)); gap: 8px; margin: 6px 0 12px; }
        .s34-dos-stat { padding: 9px 10px; border-radius: 9px; background-color: var(--s34-panel-2, #26262c); border: 1px solid var(--s34-border, rgba(255,255,255,.08)); }
        .s34-dos-stat b { display: block; font-size: 16px; }
        .s34-dos-stat small { font-size: 10.5px; text-transform: uppercase; letter-spacing: .6px; color: var(--s34-muted, #9a9aa6); }
        .s34-dos-tiles { display: flex; flex-wrap: wrap; gap: 6px; }
        .s34-dos-tiles .s34-tile-img { width: 72px; height: 72px; border-radius: 7px; overflow: hidden; background-color: var(--s34-panel-2, #26262c); }
        .s34-dos-tiles img { width: 100%; height: 100%; object-fit: cover; }

        /* Library search */
        .s34-lib-row { display: flex; align-items: flex-start; gap: 10px; padding: 9px 0; border-top: 1px solid var(--s34-border, rgba(255,255,255,.08)); }
        .s34-lib-row:first-of-type { border-top: none; }
        .s34-lib-thumb { width: 52px; height: 52px; flex: 0 0 52px; border-radius: 7px; overflow: hidden; background-color: var(--s34-panel-2, #26262c); }
        .s34-lib-thumb img { width: 100%; height: 100%; object-fit: cover; display: block; }
        .s34-lib-main { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 3px; }
        .s34-lib-top { display: flex; align-items: center; gap: 8px; font-size: 12px; }
        .s34-lib-top a { color: var(--s34-accent, #c03cff); font-weight: 700; text-decoration: none; }
        .s34-lib-top a:hover { text-decoration: underline; }
        .s34-lib-chip { font-size: 10px; padding: 1px 6px; border-radius: 999px; background-color: var(--s34-panel-2, #26262c); color: var(--s34-muted, #9a9aa6); border: 1px solid var(--s34-border, rgba(255,255,255,.08)); }
        .s34-lib-tags { font-size: 11.5px; color: var(--s34-muted, #9a9aa6); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .s34-lib-note { font-size: 11.5px; color: var(--s34-fg, #e8e8ee); opacity: .85; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .s34-lib-more { padding: 10px 0; color: var(--s34-muted, #9a9aa6); font-size: 11.5px; }
    `;
