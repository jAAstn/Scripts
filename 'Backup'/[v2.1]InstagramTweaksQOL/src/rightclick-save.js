// ========== RECHTSKLICK ZUM SPEICHERN ERLAUBT ==========
// Blendet Werbe-/Overlay-Elemente aus (CSS) und verhindert das Standard-
// Kontextmenü, damit Rechtsklick-Speichern in Browsern funktioniert,
// die das per CSS unterbinden wollen.
(function () {
    let css = `
    ._ovg3g, ._si7dy, ._9AhH0, ._aagw,
    .x1qjc9v5.x972fbf.xcfux6l.x1qhh985.xm0m39n.x9f619.x78zum5.xdt5ytf.x2lah0s.xk390pu
    .xdj266r.x11i5rnm.xat24cr.x1mh8g0r.xexx8yu.x4uap5.x18d9i69.xkhd6sd.xggy1nq
    .x11njtxf.x5yr21d.x10l6tqk.x17qophe.x13vifvy.xh8yej3 {
        display: none !important;
    }
    `;
    if (typeof GM_addStyle !== "undefined") {
        GM_addStyle(css);
    } else {
        const styleNode = document.createElement("style");
        styleNode.appendChild(document.createTextNode(css));
        (document.querySelector("head") || document.documentElement).appendChild(styleNode);
    }
    document.addEventListener('contextmenu', e => e.preventDefault());
})();
