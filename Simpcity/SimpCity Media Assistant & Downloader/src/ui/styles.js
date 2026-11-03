let style;

export function injectStyles(){
		style=document.createElement('style');


		style.textContent=`
.sc-panel{position:fixed;left:14px;top:120px;z-index:2147483647;width:360px;height:430px;min-width:230px;min-height:150px;max-width:calc(100vw - 28px);max-height:calc(100vh - 28px);display:none;padding:12px;box-sizing:border-box;background:rgba(18,18,18,.96);color:#e6e6e6;border:1px solid #2b2b2b;border-radius:16px;font-family:system-ui,sans-serif;font-size:calc(13px * var(--sc-scale,1));font-weight:bold;line-height:1.2;box-shadow:0 8px 24px rgba(0,0,0,.6);resize:both;overflow:hidden;--sc-scale:1}
.sc-panel *{box-sizing:border-box}
.sc-header{width:100%;min-height:calc(28px * var(--sc-scale,1));margin-bottom:calc(8px * var(--sc-scale,1));display:flex;align-items:center;gap:calc(6px * var(--sc-scale,1));color:#3aff9d;user-select:none}
.sc-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:move;touch-action:none;font-size:calc(14px * var(--sc-scale,1))}
.sc-header-btn{flex:0 0 auto;display:flex;align-items:center;justify-content:center;padding:calc(5px * var(--sc-scale,1)) calc(8px * var(--sc-scale,1));background:#1c1c1c;border:1px solid #333;border-radius:calc(8px * var(--sc-scale,1));color:#3aff9d;font-size:calc(11px * var(--sc-scale,1));font-weight:bold;line-height:1;cursor:pointer;white-space:nowrap}
.sc-header-btn:hover{background:#114d2b;border-color:#3aff9d}
.sc-content{width:100%;display:flex;flex-direction:column;align-items:stretch;gap:calc(8px * var(--sc-scale,1))}
.sc-btn{width:100%;min-width:0;min-height:calc(38px * var(--sc-scale,1));padding:calc(10px * var(--sc-scale,1));display:flex;align-items:center;justify-content:center;background:#1c1c1c;border:1px solid #333;border-radius:calc(10px * var(--sc-scale,1));color:#e6e6e6;font-size:calc(13px * var(--sc-scale,1));font-weight:bold;line-height:1.2;text-align:center;cursor:pointer;user-select:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:background .18s,border-color .18s,color .18s}
.sc-btn:hover,.sc-btn.active{background:#114d2b;border-color:#3aff9d;color:#3aff9d}
.sc-btn-group{width:100%;display:flex;gap:calc(6px * var(--sc-scale,1))}
.sc-btn.small{width:auto;flex:1;min-width:0;min-height:calc(34px * var(--sc-scale,1));padding:calc(7px * var(--sc-scale,1));font-size:calc(12px * var(--sc-scale,1))}
.sc-box{width:100%;display:flex;flex-direction:column;gap:calc(6px * var(--sc-scale,1));padding:calc(8px * var(--sc-scale,1));background:rgba(28,28,28,.92);border:1px solid #333;border-radius:calc(12px * var(--sc-scale,1))}
.sc-auto-main{position:relative;width:100%;min-height:calc(42px * var(--sc-scale,1));padding:calc(8px * var(--sc-scale,1));display:flex;align-items:center;justify-content:center}
.sc-auto-label{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
.sc-default-btn{position:absolute;top:50%;right:calc(8px * var(--sc-scale,1));transform:translateY(-50%);padding:calc(4px * var(--sc-scale,1)) calc(7px * var(--sc-scale,1));background:#0f0f0f;border:1px solid #333;border-radius:calc(6px * var(--sc-scale,1));color:#3aff9d;font-size:calc(10px * var(--sc-scale,1));cursor:pointer}
.sc-default-btn{transition:background .18s,border-color .18s,color .18s,box-shadow .18s}
.sc-default-btn:hover,.sc-default-btn:focus-visible{background:#114d2b;border-color:#3aff9d;color:#3aff9d;box-shadow:0 0 8px rgba(58,255,157,.42);outline:none}
.sc-download-menu-main{position:relative;padding-right:calc(54px * var(--sc-scale,1))!important}
.sc-download-menu-label{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:0!important;text-align:center;pointer-events:none}
.sc-download-menu-attach{z-index:2;min-width:42px;font-weight:700;line-height:1.1;white-space:nowrap}
.sc-download-menu-attach:hover{background:#114d2b;border-color:#3aff9d}
.sc-extra{width:100%!important;display:none;flex-direction:column!important;gap:calc(8px * var(--sc-scale,1))!important}
.sc-extra>*{width:100%!important;flex:0 0 auto!important}
.sc-show-media{position:fixed;left:14px;bottom:14px;z-index:2147483647;display:none;width:max-content;max-width:calc(100vw - 28px);padding:9px 12px;background:#1c1c1c;border:1px solid #333;border-radius:10px;color:#3aff9d;font: bold 12px system-ui;cursor:pointer}
.sc-mobile-show{position:fixed;left:14px;bottom:14px;z-index:2147483647;display:none;align-items:center;justify-content:center;width:34px;height:34px;background:#1c1c1c;border:1px solid #333;border-radius:10px;color:#3aff9d;font:bold 12px system-ui;cursor:pointer}
img.sc-expanded-image{display:block!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;object-fit:contain!important}
.sc-panel.sc-mobile{width:86px!important;min-width:86px!important;max-width:86px!important;height:auto!important;min-height:0!important;max-height:calc(100vh - 28px)!important;padding:5px!important;resize:none!important;overflow:hidden!important;border-radius:12px!important;--sc-scale:1!important}
.sc-panel.sc-mobile .sc-header{height:25px!important;min-height:25px!important;margin:0 0 5px!important;padding:0!important;gap:4px!important}
.sc-panel.sc-mobile .sc-title{display:none!important}
.sc-panel.sc-mobile .sc-header-btn{width:34px!important;height:25px!important;min-height:25px!important;flex:0 0 34px!important;padding:0!important;font-size:10px!important}
.sc-panel.sc-mobile .sc-content{gap:4px!important}
.sc-panel.sc-mobile .sc-btn{width:100%!important;height:36px!important;min-height:36px!important;max-height:36px!important;padding:0!important;display:flex!important;align-items:center!important;justify-content:center!important;border-radius:8px!important;font-size:11px!important;flex:0 0 auto!important}
.sc-panel.sc-mobile .sc-btn.sc-expand-hidden{display:none!important}
.sc-panel.sc-mobile .sc-btn.sc-download-menu-hidden{display:none!important}
.sc-panel.sc-mobile .sc-extra{gap:4px!important}
.sc-panel.sc-mobile .sc-extra>*{width:100%!important;flex:none!important}
.sc-panel.sc-mobile .sc-box{padding:5px!important;gap:4px!important}
.sc-panel.sc-mobile .sc-auto-main{height:38px!important;min-height:38px!important;max-height:38px!important;padding:0!important}
.sc-panel.sc-mobile .sc-auto-label{font-size:9px!important}
.sc-panel.sc-mobile .sc-default-btn{display:none!important}
.sc-panel.sc-mobile .sc-btn-group{gap:4px!important}
.sc-panel.sc-mobile .sc-btn.small{height:32px!important;min-height:32px!important;max-height:32px!important;flex:1!important;padding:0!important;font-size:10px!important}
.sc-panel.sc-mobile.sc-download-open{width:min(92vw,520px)!important;min-width:min(92vw,520px)!important;max-width:calc(100vw - 20px)!important;max-height:calc(100vh - 28px)!important}
.sc-panel.sc-mobile.sc-download-open .sc-title{display:block!important}
.sc-panel.sc-mobile.sc-download-open .sc-header{height:28px!important;min-height:28px!important}
.sc-script-info-button{align-self:flex-start;width:auto;min-width:0;min-height:28px;padding:6px 11px;margin-top:2px;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d;font:700 11px/1.1 system-ui,sans-serif;cursor:pointer;transition:background .16s,border-color .16s}
.sc-script-info-button:hover{background:#114d2b;border-color:#3aff9d}
.sc-panel.sc-mobile .sc-script-info-button{min-height:25px;height:25px;padding:0 7px;font-size:9px;border-radius:7px}
#sc-script-info-overlay{position:fixed;inset:0;z-index:2147483700;display:none;flex-direction:column;width:100vw;height:100vh;height:100dvh;padding:clamp(12px,2.5vw,32px);overflow:hidden;box-sizing:border-box;background:rgba(7,7,7,.99);color:#e6e6e6;font:400 14px/1.55 system-ui,sans-serif}
#sc-script-info-overlay *{box-sizing:border-box}
.sc-script-info-topbar{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;max-width:1100px;margin:0 auto 16px;padding-bottom:12px;border-bottom:1px solid #333;flex:0 0 auto}
.sc-script-info-title{margin:0;color:#3aff9d;font-size:clamp(20px,3vw,28px);font-weight:800;line-height:1.2}
.sc-script-info-close{flex:0 0 auto;padding:9px 14px;background:#1c1c1c;border:1px solid #444;border-radius:9px;color:#3aff9d;font:700 12px system-ui,sans-serif;cursor:pointer}
.sc-script-info-close:hover{background:#114d2b;border-color:#3aff9d}
.sc-script-info-actions{display:flex;align-items:center;justify-content:flex-end;gap:7px;flex:0 0 auto;min-width:0}
.sc-script-info-page-button{flex:0 0 auto;min-height:34px;padding:8px 12px;background:#171717;border:1px solid #3b3b3b;border-radius:8px;color:#3aff9d;font:700 12px/1.1 system-ui,sans-serif;white-space:nowrap;cursor:pointer;transition:background .16s,border-color .16s}
.sc-script-info-page-button:hover,.sc-script-info-page-button:focus-visible{background:#114d2b;border-color:#3aff9d;outline:none}
.sc-script-extra-overlay{position:fixed;inset:0;z-index:2147483702;display:none;flex-direction:column;width:100vw;height:100vh;height:100dvh;padding:clamp(10px,2vw,26px);overflow:hidden;box-sizing:border-box;background:rgba(7,7,7,.99);color:#e6e6e6;font:400 14px/1.5 system-ui,sans-serif}
.sc-script-extra-overlay *{box-sizing:border-box}
.sc-script-extra-topbar{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;max-width:1200px;margin:0 auto 14px;padding-bottom:11px;border-bottom:1px solid #333;flex:0 0 auto}
.sc-script-extra-title{margin:0;color:#3aff9d;font-size:clamp(20px,3vw,27px);font-weight:800;line-height:1.2}
.sc-script-extra-actions{display:flex;align-items:center;gap:7px;flex:0 0 auto}
.sc-script-extra-button{min-height:32px;padding:7px 11px;background:#1c1c1c;border:1px solid #444;border-radius:8px;color:#3aff9d;font:700 11px system-ui,sans-serif;white-space:nowrap;cursor:pointer}
.sc-script-extra-button:hover{background:#114d2b;border-color:#3aff9d}
.sc-script-extra-scroll{width:100%;max-width:1200px;min-height:0;margin:0 auto;flex:1 1 auto;overflow:auto;padding:2px 3px 24px;scrollbar-width:thin;overscroll-behavior:contain}
.sc-changelog-current{margin:0 0 18px;padding:14px 16px;background:#111b15;border:1px solid #28583c;border-radius:10px;color:#dcefe3}
.sc-changelog-current h2{margin:0 0 8px;color:#3aff9d;font-size:17px}
.sc-changelog-current ul{margin:8px 0 0;padding-left:22px}
.sc-changelog-heading{margin:18px 0 10px;color:#3aff9d;font-size:17px}
.sc-changelog-entry{margin:7px 0;padding:10px 12px;background:#131313;border:1px solid #333;border-radius:9px}
.sc-changelog-entry summary{display:flex;align-items:center;justify-content:space-between;gap:10px;color:#eee;font-weight:800;cursor:pointer;list-style-position:inside}
.sc-changelog-entry summary:hover{color:#3aff9d}
.sc-changelog-date{flex:0 0 auto;color:#999;font-size:11px;font-weight:500}
.sc-changelog-content{margin:10px 0 0;padding:10px 12px;background:#0c0c0c;border-radius:7px;color:#d6d6d6;font:400 12px/1.55 system-ui,sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}
.sc-changelog-version-link{display:inline-block;margin-top:8px;color:#3aff9d;font-size:11px;text-decoration:underline}
.sc-script-code-scroll{width:100%;max-width:1500px;min-height:0;margin:0 auto;flex:1 1 auto;overflow:auto;padding:0 2px 20px;scrollbar-width:thin;overscroll-behavior:contain}
.sc-script-code-note{margin:0 0 10px;color:#aaa;font-size:11px}
.sc-script-code-pre{margin:0;padding:14px;background:#090909;border:1px solid #333;border-radius:10px;color:#d8e4dc;font:11px/1.5 Consolas,Monaco,'Courier New',monospace;white-space:pre;tab-size:2;overflow:auto;overflow-wrap:normal;user-select:text}
/* The shared Script Info font-size control scales the Changelog and Script Code pages too. */
.sc-script-extra-overlay{--sc-info-font-scale:1;font-size:calc(14px * var(--sc-info-font-scale,1))}
.sc-script-extra-title{font-size:calc(clamp(20px,3vw,27px) * var(--sc-info-font-scale,1))}
.sc-script-extra-button{font-size:calc(11px * var(--sc-info-font-scale,1))}
.sc-changelog-current p,.sc-changelog-current li{font-size:calc(13px * var(--sc-info-font-scale,1))}
.sc-changelog-current h2,.sc-changelog-heading{font-size:calc(17px * var(--sc-info-font-scale,1))}
.sc-changelog-entry summary{font-size:calc(13px * var(--sc-info-font-scale,1))}
.sc-changelog-date,.sc-changelog-version-link{font-size:calc(11px * var(--sc-info-font-scale,1))}
.sc-changelog-content{font-size:calc(12px * var(--sc-info-font-scale,1))}
.sc-script-code-note{font-size:calc(11px * var(--sc-info-font-scale,1))}
.sc-script-code-pre{font-size:calc(11px * var(--sc-info-font-scale,1));line-height:1.5}
.sc-script-extra-actions .sc-script-info-font-button{font-size:calc(12px * var(--sc-info-font-scale,1))}

@media(max-width:700px){.sc-script-info-topbar{flex-wrap:wrap;align-items:flex-start;gap:8px}.sc-script-info-title{flex:1 1 100%}.sc-script-info-actions{width:100%;justify-content:flex-start;flex-wrap:wrap;gap:5px}.sc-script-info-page-button,.sc-script-info-font-button,.sc-script-info-close{min-height:30px;padding:6px 8px;font-size:10px}.sc-script-extra-overlay{padding:8px}.sc-script-extra-topbar{flex-wrap:wrap;gap:8px;margin-bottom:9px}.sc-script-extra-title{flex:1 1 100%}.sc-script-extra-actions{width:100%;flex-wrap:wrap}.sc-script-extra-button{min-height:30px;padding:6px 8px;font-size:10px}}
.sc-script-info-scroll{width:100%;max-width:1100px;min-height:0;margin:0 auto;overflow:auto;padding:2px 3px 28px;scrollbar-width:thin;overscroll-behavior:contain}
.sc-script-info-meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:9px;margin:0 0 24px}
.sc-script-info-meta-item{min-width:0;padding:11px 13px;background:#141414;border:1px solid #303030;border-radius:10px}
.sc-script-info-meta-label{display:block;margin-bottom:4px;color:#969696;font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.sc-script-info-meta-value{display:block;color:#e9e9e9;font-size:13px;font-weight:700;overflow-wrap:anywhere}
.sc-script-info-meta-value strong{color:#3aff9d}
.sc-script-info-link{color:#3aff9d;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}
.sc-script-info-note{margin:0 0 22px;padding:11px 13px;background:#111;border-left:3px solid #3aff9d;border-radius:5px;color:#bdbdbd;font-size:12px}
.sc-script-info-description{padding:clamp(14px,2vw,24px);background:#111;border:1px solid #2d2d2d;border-radius:12px;color:#d8d8d8}
.sc-script-info-description h2{margin:0 0 8px;color:#3aff9d;font-size:20px}
.sc-script-info-description h3{margin:22px 0 10px;color:#3aff9d;font-size:16px}
.sc-script-info-description h4{margin:16px 0 5px;color:#e8e8e8;font-size:13px}
.sc-script-info-description p{margin:7px 0 12px}
.sc-script-info-description ul{margin:5px 0 13px;padding-left:22px}
.sc-script-info-description li{margin:3px 0}
.sc-script-info-warning{padding:10px 12px;background:#1b1711;border:1px solid #594323;border-radius:8px;color:#f0d4a2}
@media(max-width:600px){
 #sc-script-info-overlay{padding:10px}
 .sc-script-info-topbar{margin-bottom:10px}
 .sc-script-info-close{padding:8px 10px}
 .sc-script-info-meta{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:15px}
 .sc-script-info-meta-item{padding:8px}
 .sc-script-info-meta-value{font-size:11px}
 .sc-script-info-description{padding:12px;font-size:13px}
}
#sc-zoom-overlay{position:fixed;inset:0;z-index:2147483650;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.9);cursor:grab;touch-action:none;overflow:hidden}
#sc-zoom-overlay img,#sc-zoom-overlay video{max-width:95vw;max-height:95vh;cursor:grab;user-select:none;-webkit-user-drag:none;touch-action:none;transform-origin:center;transition:none!important;will-change:transform;backface-visibility:hidden}
#sc-zoom-overlay .sc-gallery-native{position:relative;display:none;align-items:center;justify-content:center;width:90vw;height:90vh;max-width:95vw;max-height:90vh;transform-origin:center;will-change:transform;overflow:hidden;touch-action:auto;cursor:default}
#sc-zoom-overlay .sc-gallery-native video{display:block;max-width:95vw;max-height:90vh;width:auto;height:auto;object-fit:contain;background:#000;cursor:default;touch-action:auto}
#sc-zoom-overlay .sc-gallery-native iframe{display:block;width:90vw;height:90vh;max-width:95vw;max-height:90vh;border:0;background:#000;touch-action:auto}
#sc-close-zoom-btn{position:fixed;top:14px;right:14px;z-index:2147483660;display:none;padding:7px 12px;background:#1c1c1c;border:1px solid #333;border-radius:12px;color:#3aff9d;font-size:13px;font-weight:bold;cursor:pointer}
#sc-zoom-arrow-left,#sc-zoom-arrow-right{position:fixed;top:50%;z-index:2147483660;display:none;align-items:center;justify-content:center;transform:translateY(-50%);width:44px;height:32px;padding:0 0 2px;background:rgba(28,28,28,.92);border:1px solid #444;border-radius:9px;color:#3aff9d;font-family:Arial,sans-serif;font-size:30px;font-weight:700;line-height:1;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-tap-highlight-color:transparent}
#sc-zoom-arrow-left{left:14px}
#sc-zoom-arrow-right{right:14px}
.sc-gallery-filter-row{display:flex;gap:5px;width:100%}
.sc-gallery-filter-row button{flex:1;min-width:0;white-space:normal!important;line-height:1.15}
#sc-counter{position:fixed;top:20px;left:50%;z-index:2147483665;transform:translateX(-50%);color:#3aff9d;font-size:16px;font-weight:bold;pointer-events:none}
#sc-zoom-info{position:fixed;top:14px;left:14px;z-index:2147483658;width:285px;min-width:205px;max-width:calc(100vw - 28px);max-height:calc(100vh - 28px);display:none;resize:none;overflow:hidden;box-sizing:border-box;background:rgba(18,18,18,.97);color:#e6e6e6;border:1px solid #333;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.58);--info-scale:1}
#sc-zoom-info-header{display:flex;align-items:center;width:100%;gap:calc(6px * var(--info-scale));padding:calc(7px * var(--info-scale)) calc(9px * var(--info-scale));background:rgba(18,18,18,.99);border-bottom:1px solid #333;color:#3aff9d;font-size:calc(13px * var(--info-scale));font-weight:bold}
#sc-zoom-info-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sc-info-actions{display:flex;align-items:center;gap:calc(5px * var(--info-scale))}
.sc-info-action{display:flex;align-items:center;justify-content:center;min-width:36px;padding:calc(5px * var(--info-scale)) calc(8px * var(--info-scale));background:#1c1c1c;border:1px solid #333;border-radius:calc(7px * var(--info-scale));color:#3aff9d;font-size:calc(11px * var(--info-scale));font-weight:bold;cursor:pointer}
#sc-zoom-info-body{padding:calc(9px * var(--info-scale));font-size:calc(12px * var(--info-scale));line-height:1.45;overflow-wrap:anywhere}
.sc-info-row{margin-bottom:calc(4px * var(--info-scale))}
#sc-zoom-info-show{position:fixed;top:14px;left:14px;z-index:2147483659;display:none;align-items:center;justify-content:center;width:92px;height:32px;background:#1c1c1c;border:1px solid #333;border-radius:10px;color:#3aff9d;font: bold 11px system-ui;cursor:pointer}
.sc-preload-status{display:none;width:100%;flex:0 0 auto;flex-direction:column;gap:5px;margin:0 0 7px;padding:8px 10px;background:rgba(28,28,28,.96);border:1px solid #315c45;border-radius:10px;color:#e6e6e6;font-size:11px}
.sc-preload-status-head{display:flex;align-items:center;justify-content:space-between;color:#3aff9d;font-size:12px;font-weight:700}
.sc-preload-status-track{width:100%;height:6px;overflow:hidden;background:#090909;border:1px solid #333;border-radius:6px}
.sc-preload-status-fill{width:0;height:100%;background:#3aff9d;border-radius:6px;transition:width .2s ease}
.sc-preload-status-detail{color:#bdbdbd;font-size:10px}
.sc-panel.sc-mobile .sc-preload-status{display:none!important}
#sc-zoom-tools{position:fixed;top:54px;right:14px;z-index:2147483662;width:190px;display:none;flex-direction:column;gap:6px}
#sc-zoom-tools button,#sc-zoom-tools select{height:32px;min-width:0;padding:0 9px;background:rgba(25,25,25,.96);border:1px solid #444;border-radius:9px;color:#3aff9d;font: bold 11px system-ui;cursor:pointer}
#sc-zoom-tools button{width:100%;white-space:nowrap}
#sc-zoom-tools button:hover,#sc-zoom-tools button.active{background:#114d2b;border-color:#3aff9d;color:#fff}
#sc-zoom-tools button:disabled{opacity:.55;cursor:wait}
#sc-zoom-tools .sc-slideshow-row{display:flex;gap:5px;width:100%}
#sc-zoom-tools .sc-slideshow-row button{flex:1}
#sc-zoom-tools .sc-slideshow-row select{width:68px;flex:0 0 68px}
#sc-gallery-hide-ui{position:fixed;left:14px;bottom:14px;z-index:2147483670;display:none;align-items:center;justify-content:center;min-height:34px;padding:8px 13px;background:rgba(25,25,25,.97);border:1px solid #444;border-radius:9px;color:#3aff9d;font:700 11px system-ui;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.4)}
#sc-gallery-hide-ui:hover{background:#114d2b;border-color:#3aff9d;color:#fff}
#sc-gallery-empty-message{position:absolute;inset:0;z-index:2147483656;display:none;align-items:center;justify-content:center;padding:24px;pointer-events:none;text-align:center}
#sc-gallery-empty-message span{display:block;max-width:min(620px,88vw);padding:15px 19px;background:rgba(10,10,10,.88);border:1px solid #555;border-radius:12px;color:#f0f0f0;font:700 14px/1.5 system-ui,sans-serif;box-shadow:0 5px 22px rgba(0,0,0,.55);text-shadow:0 1px 2px #000}
@media(max-width:700px){#sc-gallery-empty-message{padding:15px}#sc-gallery-empty-message span{font-size:12px;padding:12px 14px}}

.sc-gallery-ui-hidden #sc-zoom-tools .sc-gallery-ui-hide-target{display:none!important}
.sc-gallery-ui-hidden #sc-gallery-file-view{display:none!important}
.sc-download-view{display:none;flex-direction:column;gap:8px;width:100%;min-height:0;overflow:hidden;max-height:calc(100vh - 160px)}
.sc-dl-heading{display:flex;justify-content:space-between;align-items:center;color:#3aff9d;font-size:14px;padding-bottom:6px;border-bottom:1px solid #333}
.sc-dl-toolbar{display:flex;flex-wrap:wrap;gap:5px;width:100%}
.sc-dl-toolbar button,.sc-dl-toolbar select,.sc-dl-card button{background:#202020;color:#3aff9d;border:1px solid #444;border-radius:7px;padding:7px 9px;font: bold 11px system-ui;cursor:pointer}
.sc-dl-toolbar button:hover,.sc-dl-toolbar select:hover,.sc-dl-card button:hover{background:#114d2b;border-color:#3aff9d}
.sc-dl-toolbar button:disabled,.sc-dl-card button:disabled{opacity:.4;cursor:default}
.sc-dl-progress{width:100%;padding:7px 8px;background:#111;border:1px solid #333;border-radius:8px;color:#ccc;font-size:11px;line-height:1.4}
.sc-dl-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;width:100%;overflow-y:auto;overflow-x:hidden;max-height:55vh;min-height:100px;padding:2px;scrollbar-width:thin;overscroll-behavior:contain}
.sc-dl-card{position:relative;min-width:0;display:flex;flex-direction:column;gap:5px;padding:5px;background:#171717;border:1px solid #333;border-radius:8px}
.sc-dl-card.selected{border-color:#3aff9d}
.sc-dl-card[hidden]{display:none!important}
.sc-dl-filter{min-width:100px;max-width:145px;background:#202020;color:#3aff9d;border:1px solid #444;border-radius:7px;padding:6px 8px;font:bold 11px system-ui}
.sc-dl-search{display:none;min-width:150px;max-width:260px;flex:1 1 190px;background:#171717;color:#eee;border:1px solid #444;border-radius:7px;padding:7px 10px;font:600 12px system-ui;outline:none}
.sc-dl-search:focus{border-color:#3aff9d;box-shadow:0 0 0 2px rgba(58,255,157,.12)}
.sc-dl-fullscreen-view .sc-dl-search{display:block!important}
.sc-dl-panel-view .sc-dl-search{display:none!important}
.sc-dl-type{align-self:flex-start;padding:3px 7px;border:1px solid #444;border-radius:5px;background:#252525;color:#ddd;font-size:9px;font-weight:800;letter-spacing:.5px}
.sc-dl-type-image{color:#80c7ff;border-color:#315d78}
.sc-dl-type-video{color:#ffca75;border-color:#765a2b}
.sc-dl-type-gif{color:#d7a2ff;border-color:#65417d}
.sc-dl-card img,.sc-dl-card video{display:block;width:100%;height:85px;object-fit:contain;background:#080808;border-radius:5px}
.sc-dl-preview{display:flex;align-items:center;justify-content:center;width:100%;height:85px;overflow:hidden;background:#080808;border-radius:5px;color:#3aff9d;font-size:11px;font-weight:700;text-align:center}
.sc-dl-preview img{width:100%;height:100%;object-fit:contain}
.sc-dl-placeholder{padding:5px;line-height:1.3}
.sc-dl-name{color:#bbb;font-size:9px;line-height:1.25;overflow:hidden;overflow-wrap:anywhere;max-height:25px}
.sc-dl-select{display:flex;align-items:center;gap:4px;color:#ddd;font-size:10px}
.sc-dl-select input{accent-color:#3aff9d}
.sc-dl-card button{width:100%;padding:6px 3px;font-size:10px}
.sc-dl-card-controls{width:100%;min-height:28px;padding:5px 6px!important;font-size:10px!important}
.sc-dl-card-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;width:100%}
.sc-dl-card-actions[hidden]{display:none!important}
.sc-dl-card-actions button{min-width:0;min-height:30px;padding:5px 3px!important;font-size:9px!important;line-height:1.15;white-space:normal;overflow-wrap:anywhere}
.sc-dl-card-actions .sc-dl-card-download{grid-column:1/-1}
.sc-dl-empty{color:#999;font-size:12px;text-align:center;padding:25px 8px;border:1px dashed #444;border-radius:8px}
.sc-dl-failure-actions{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}
.sc-dl-failure-actions button{background:#202020;color:#3aff9d;border:1px solid #654040;border-radius:6px;padding:5px 7px;font:700 10px system-ui;cursor:pointer}
.sc-dl-failure-actions button:hover{background:#114d2b;border-color:#3aff9d}
.sc-panel.sc-mobile .sc-download-view{max-height:65vh}
.sc-panel.sc-mobile .sc-dl-grid{grid-template-columns:repeat(3,minmax(0,1fr));max-height:45vh}
#sc-download-fullscreen{position:fixed;inset:0;z-index:2147483648;display:none;width:100vw;height:100vh;height:100dvh;padding:clamp(8px,1.5vw,22px);box-sizing:border-box;overflow:hidden;background:rgba(7,7,7,.985);color:#e6e6e6;font: bold 13px/1.3 system-ui,sans-serif}
#sc-download-fullscreen *{box-sizing:border-box}
#sc-download-fullscreen .sc-download-view{display:flex;width:100%;height:100%;max-height:none;min-height:0;flex:1 1 auto;gap:12px;overflow:hidden}
#sc-download-fullscreen .sc-dl-heading{flex:0 0 auto;font-size:18px;padding:3px 2px 10px}
#sc-download-fullscreen .sc-dl-toolbar{flex:0 0 auto;align-items:center;gap:8px}
#sc-download-fullscreen .sc-dl-toolbar button,#sc-download-fullscreen .sc-dl-toolbar select{min-height:34px;padding:8px 11px;font-size:12px}
#sc-download-fullscreen .sc-dl-progress{flex:0 0 auto}
#sc-download-fullscreen .sc-dl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--sc-dl-card-width,180px),1fr));gap:10px;flex:1 1 auto;min-height:0;max-height:none;overflow:auto;padding:4px;align-content:start}
#sc-download-fullscreen .sc-dl-card{padding:8px;gap:7px;border-radius:10px}
#sc-download-fullscreen .sc-dl-card img,#sc-download-fullscreen .sc-dl-card video{height:var(--sc-dl-thumb-height,122px)}
#sc-download-fullscreen .sc-dl-preview{height:var(--sc-dl-thumb-height,122px);flex:0 0 auto}
#sc-download-fullscreen .sc-dl-name{font-size:11px;max-height:3.9em}
#sc-download-fullscreen .sc-dl-select{font-size:12px}
#sc-download-fullscreen .sc-dl-card button{padding:8px 5px;font-size:11px}
.sc-dl-size-control{display:none;align-items:center;gap:8px;min-width:210px;padding:5px 9px;background:#171717;border:1px solid #444;border-radius:8px;color:#ddd;font-size:11px;font-weight:700}
.sc-dl-size-control input{width:clamp(85px,13vw,190px);accent-color:#3aff9d;cursor:pointer}
.sc-dl-size-value{min-width:36px;color:#3aff9d;text-align:right;font-variant-numeric:tabular-nums}
.sc-dl-attach-panel{display:none!important}
.sc-dl-fullscreen-panel{display:none!important}
.sc-dl-panel-view .sc-dl-fullscreen-panel{display:block!important}
.sc-dl-fullscreen-view .sc-dl-size-control{display:flex!important}
.sc-dl-fullscreen-view .sc-dl-attach-panel{display:block!important}
@media(max-width:700px){
 #sc-download-fullscreen{padding:7px;}
 #sc-download-fullscreen .sc-dl-search{min-width:100%;max-width:none;flex:1 1 100%;order:8;}
 #sc-download-fullscreen .sc-download-view{gap:8px}
 #sc-download-fullscreen .sc-dl-heading{font-size:15px;padding-bottom:7px}
 #sc-download-fullscreen .sc-dl-toolbar{gap:5px}
 #sc-download-fullscreen .sc-dl-toolbar button,#sc-download-fullscreen .sc-dl-toolbar select{min-height:32px;padding:6px 7px;font-size:10px}
 #sc-download-fullscreen .sc-dl-grid{gap:6px}
 .sc-dl-size-control{width:100%;min-width:0;flex:1 1 100%;justify-content:space-between;order:9}
 .sc-dl-size-control input{width:auto;flex:1 1 auto;min-width:80px}
}
@media(max-width:700px){
 #sc-zoom-arrow-left,#sc-zoom-arrow-right{width:36px;height:29px;padding-bottom:2px;font-size:27px;border-radius:8px}
 #sc-zoom-arrow-left{left:5px}
 #sc-zoom-arrow-right{right:5px}
 #sc-zoom-tools{top:52px;right:7px;width:min(43vw,175px);gap:5px}
 #sc-zoom-tools button,#sc-zoom-tools select{min-height:30px;height:auto;padding:6px 5px;font-size:10px;line-height:1.15;white-space:normal}
 #sc-zoom-tools .sc-slideshow-row select{width:58px;flex:0 0 58px}
 #sc-counter{top:15px;font-size:13px}
}
.sc-gallery-post-target{outline:3px solid #3aff9d!important;outline-offset:4px!important}

 .sc-script-info-font-button{flex:0 0 auto;min-height:34px;padding:8px 12px;background:#171717;border:1px solid #3b3b3b;border-radius:8px;color:#3aff9d;font:700 12px/1.1 system-ui,sans-serif;white-space:nowrap;cursor:pointer;transition:background .16s,border-color .16s}
.sc-script-info-font-button:hover{background:#114d2b;border-color:#3aff9d}
.sc-post-gallery-actions{display:flex;align-items:center;justify-content:space-between;gap:7px;clear:both;width:100%;margin:0 0 8px;padding:0}
.sc-post-gallery-button{display:inline-flex;align-items:center;justify-content:center;min-height:30px;padding:6px 11px;background:#1c1c1c;border:1px solid #3b3b3b;border-radius:7px;color:#3aff9d;font:700 11px/1.1 system-ui,sans-serif;cursor:pointer;transition:background .16s,border-color .16s}
.sc-post-gallery-button:hover{background:#114d2b;border-color:#3aff9d}
@media(max-width:600px){.sc-post-gallery-actions{justify-content:flex-start}.sc-post-gallery-button{min-height:34px;padding:7px 12px}}
@media(max-width:700px){#sc-zoom-arrow-left,#sc-zoom-arrow-right{font-size:27px}}
#sc-script-info-overlay{--sc-info-font-scale:1}
#sc-script-info-overlay{font-size:calc(14px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-title{font-size:calc(26px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-close{font-size:calc(12px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-meta-label{font-size:calc(10px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-meta-value{font-size:calc(13px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description{font-size:calc(14px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description h2{font-size:calc(20px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description h3{font-size:calc(16px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description h4{font-size:calc(13px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-font-button{font-size:calc(12px * var(--sc-info-font-scale,1))}
.sc-extra .sc-script-info-button{width:auto!important;align-self:flex-start}

.sc-gallery-file-overlay .sc-gallery-file-name{position:relative!important;inset:auto!important;display:block!important;align-items:initial!important;justify-content:initial!important;text-align:center!important;padding:3px 6px!important;font-size:14px!important;font-weight:900!important;line-height:1.1!important;letter-spacing:.35px!important;color:#fff!important;text-shadow:0 2px 5px #000,0 0 3px #000!important;background:rgba(0,0,0,.78)!important;pointer-events:none!important}
.sc-gallery-file-preview{position:relative!important;overflow:hidden!important}
.sc-gallery-file-preview img{width:100%;height:100%;object-fit:cover}
.sc-gallery-file-number{display:block;text-align:center;font-size:11px;font-weight:800;color:#3aff9d;padding:2px 0 4px}
.sc-panel-default-button{min-width:48px}
.sc-panel-footer{display:flex;align-items:stretch;justify-content:space-between;gap:6px;width:100%;min-width:0;flex-wrap:nowrap}
#sc-controls .sc-panel-footer>*{box-sizing:border-box;width:0!important;min-width:0!important;max-width:none!important;min-height:30px!important;height:30px!important;max-height:30px!important;padding:4px 3px!important;margin:0!important;align-self:stretch;flex:1 1 0!important;display:flex;align-items:center;justify-content:center;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d!important;font:700 10px/1.1 system-ui,sans-serif!important;text-align:center;white-space:normal!important;overflow-wrap:anywhere;cursor:pointer;transition:background .16s,border-color .16s}
.sc-panel-footer>*:hover,.sc-panel-footer>*:focus-visible{background:#114d2b;border-color:#3aff9d;outline:none}
.sc-panel-footer>*:disabled{opacity:.6;cursor:wait}
.sc-panel-footer .sc-refresh-images-button{width:0!important;min-width:0!important;min-height:30px;height:30px;padding:4px 3px;flex:1 1 0!important;white-space:normal;overflow-wrap:anywhere}
.sc-panel.sc-mobile .sc-panel-default-button,.sc-panel.sc-mobile .sc-panel-footer{display:none!important}
.sc-refresh-images-button{min-height:28px;padding:6px 11px;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d;font:700 11px/1.1 system-ui,sans-serif;white-space:nowrap;cursor:pointer;transition:background .16s,border-color .16s}
.sc-refresh-images-button:hover,.sc-refresh-images-button:focus-visible{background:#114d2b;border-color:#3aff9d;outline:none}
.sc-refresh-images-button:disabled{opacity:.6;cursor:wait}
.sc-refresh-images-mobile-button{display:none}
.sc-panel.sc-mobile .sc-script-info-button{display:none!important}

/* Script Info controls reflow instead of overflowing as the Font Size label grows. */
.sc-script-info-topbar{flex-wrap:wrap;align-items:flex-start}
.sc-script-info-title{flex:1 1 100%;min-width:0}
.sc-script-info-actions{display:flex;width:100%;max-width:100%;flex:1 1 100%;flex-wrap:wrap;align-items:stretch;justify-content:flex-start;gap:7px;min-width:0}
.sc-script-info-actions>button{flex:1 1 128px;min-width:0;max-width:100%;min-height:34px;white-space:normal;overflow-wrap:anywhere;line-height:1.2;text-align:center}
.sc-script-info-actions .sc-script-info-font-button{flex:1 1 155px;min-width:0;white-space:normal;overflow-wrap:anywhere}
.sc-script-info-actions .sc-script-info-close{flex:0 1 auto;min-width:70px}
@media(max-width:700px){.sc-script-info-actions{width:100%;flex:1 1 100%;gap:5px}.sc-script-info-actions>button{flex:1 1 105px;min-width:0;padding:6px 7px;font-size:10px}.sc-script-info-actions .sc-script-info-font-button{flex:1 1 135px}}

.sc-panel.sc-mobile .sc-panel-footer{justify-content:flex-start}
.sc-panel.sc-mobile .sc-panel-footer .sc-refresh-images-button{display:none!important}
.sc-panel.sc-mobile .sc-refresh-images-button{min-height:25px;height:25px;padding:0 8px;font-size:9px}
.sc-panel.sc-mobile .sc-refresh-images-mobile-button{display:flex!important;flex-direction:column!important;width:100%;height:36px;min-height:36px;max-height:36px;align-items:center;justify-content:center!important;gap:2px;padding:2px 0!important;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d;font:700 11px system-ui,sans-serif;cursor:pointer}
.sc-panel.sc-mobile .sc-refresh-images-mobile-button:disabled{opacity:.6;cursor:wait}
.sc-refresh-images-mobile-label{order:2;flex:0 0 auto;font-size:10px;line-height:1}
.sc-refresh-images-mobile-count{order:1;flex:0 0 auto;color:#a8ffc9;font:700 8px/1 system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.1px}
.sc-panel.sc-mobile .sc-refresh-images-mobile-button{flex-direction:column!important;justify-content:center!important;align-items:center!important;gap:2px!important;padding:2px 0!important}
.sc-dl-failures{display:none;flex:0 0 auto;width:100%;max-height:140px;overflow:auto;padding:8px 10px;background:#211313;border:1px solid #713b3b;border-radius:8px;color:#ffb0b0;font-size:11px;line-height:1.4;scrollbar-width:thin}
.sc-dl-failures-title{margin-bottom:4px;color:#ff8888;font-weight:800}
.sc-dl-failure-item{margin:2px 0;overflow-wrap:anywhere}
.sc-dl-failure-actions{display:flex;flex-wrap:wrap;gap:6px;margin:5px 0 8px}
.sc-dl-failure-actions button{padding:5px 8px;background:#171717;border:1px solid #713b3b;border-radius:6px;color:#ffb0b0;font:700 10px system-ui,sans-serif;cursor:pointer}
.sc-dl-failure-actions button:hover{background:#351919;border-color:#ff8888;color:#fff}
.sc-dl-failure-actions button:disabled{opacity:.5;cursor:wait}
.sc-dl-failure-item a{display:inline-block;margin-left:5px;color:#8dffc4;text-decoration:underline;font-weight:800}
.sc-dl-failure-item a:hover{color:#fff}
.sc-dl-card-status{padding:4px 5px;border-radius:5px;background:#321818;color:#ff9999;font-size:10px;font-weight:800;line-height:1.3;overflow-wrap:anywhere}
.sc-dl-card-status[hidden]{display:none!important}
#sc-zoom-overlay.sc-gallery-file-view-open{padding-bottom:216px}
#sc-zoom-overlay.sc-gallery-file-view-open>img{max-height:calc(100vh - 236px)}
#sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native{height:calc(100vh - 236px);max-height:calc(100vh - 236px)}
#sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native video,
#sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native iframe{max-height:calc(100vh - 242px)}
#sc-gallery-file-view{position:fixed;left:14px;right:14px;bottom:58px;z-index:2147483668;display:none;flex-direction:column;gap:6px;max-height:140px;padding:7px 9px;background:rgba(15,15,15,.96);border:1px solid #3b3b3b;border-radius:10px;box-shadow:0 5px 18px rgba(0,0,0,.55);color:#e6e6e6}
#sc-gallery-file-view[hidden]{display:none!important}
.sc-gallery-file-view-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:14px;color:#3aff9d;font:700 10px/1.2 system-ui,sans-serif}
.sc-gallery-file-view-hint{color:#999;font-weight:500}
.sc-gallery-file-items{display:flex;align-items:stretch;gap:7px;width:100%;min-height:0;overflow-x:auto;overflow-y:hidden;padding:1px 1px 5px;scrollbar-width:thin;overscroll-behavior-x:contain}
.sc-gallery-file-card{position:relative;flex:0 0 112px;min-width:0;display:flex;flex-direction:column;gap:3px;padding:4px;background:#1b1b1b;border:1px solid #3b3b3b;border-radius:7px;color:#ddd;text-align:left;cursor:pointer;overflow:hidden}
.sc-gallery-file-card:hover{background:#202820;border-color:#3aff9d}
.sc-gallery-file-card.active{border-color:#3aff9d;box-shadow:0 0 0 1px rgba(58,255,157,.28)}
.sc-gallery-file-number{display:block;width:100%;padding:0 2px;color:#aaa;font:800 9px/1.2 system-ui,sans-serif;text-align:left;font-variant-numeric:tabular-nums}
.sc-gallery-file-card.active .sc-gallery-file-number{color:#3aff9d}
.sc-gallery-file-preview{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:66px;flex:0 0 66px;overflow:hidden;background:#080808;border-radius:4px;color:#3aff9d;font:800 10px/1.2 system-ui,sans-serif}
.sc-gallery-file-preview img{display:block;width:100%;height:100%;object-fit:contain;background:#080808}
.sc-gallery-file-preview[data-no-preview="true"]::before{content:attr(data-type);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#3aff9d;font:800 10px/1.2 system-ui,sans-serif}
.sc-gallery-file-overlay{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:5px;background:linear-gradient(transparent,rgba(0,0,0,.28));pointer-events:none}
.sc-gallery-file-name{position:relative;display:block;max-width:100%;padding:3px 6px;background:rgba(0,0,0,.78);border:1px solid rgba(58,255,157,.35);border-radius:4px;color:#fff;font:900 14px/1.1 system-ui,sans-serif;text-align:center;text-shadow:0 2px 5px #000;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sc-gallery-file-type{display:block;max-width:100%;padding:2px 7px;background:rgba(0,0,0,.8);border:1px solid rgba(58,255,157,.45);border-radius:4px;color:#3aff9d;font:800 10px/1.1 system-ui,sans-serif;text-align:center;letter-spacing:.3px}
.sc-gallery-file-card.active .sc-gallery-file-name{color:#3aff9d;border-color:#3aff9d}
.sc-gallery-file-view-button{order:0}
@media(max-width:700px){
 #sc-zoom-overlay.sc-gallery-file-view-open{padding-bottom:184px}
 #sc-zoom-overlay.sc-gallery-file-view-open>img{max-height:calc(100vh - 204px)}
 #sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native{height:calc(100vh - 204px);max-height:calc(100vh - 204px)}
 #sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native video,
 #sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native iframe{max-height:calc(100vh - 210px)}
 #sc-gallery-file-view{left:7px;right:7px;bottom:52px;max-height:120px;padding:6px;gap:5px}
 .sc-gallery-file-card{flex-basis:88px;padding:3px;gap:2px}
 .sc-gallery-file-number{font-size:8px}
 .sc-gallery-file-preview{height:52px;flex-basis:52px}
 .sc-gallery-file-name{font-size:7px}
}
`;


		style.textContent += '\n#sc-zoom-overlay.sc-gallery-file-view-open{padding-bottom:0!important}\n';

		// The media is contained in its own clipped stage. The stage's reserved edges
		// remain clear of the left/right arrows, top buttons, right-side tool stack,
		// and bottom controls even while users zoom or pan the media.
		style.textContent += '\n#sc-gallery-stage{position:absolute!important;top:66px!important;right:230px!important;bottom:62px!important;left:62px!important;display:flex;align-items:center;justify-content:center;box-sizing:border-box!important;overflow:hidden!important;contain:layout paint;z-index:1}\n#sc-gallery-stage>img{display:block;max-width:100%!important;max-height:100%!important;width:auto;height:auto;object-fit:contain;flex:0 1 auto}\n#sc-gallery-stage>.sc-gallery-native{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;box-sizing:border-box!important}\n#sc-gallery-stage .sc-gallery-native video{max-width:100%!important;max-height:100%!important;object-fit:contain}\n#sc-gallery-stage .sc-gallery-native iframe{width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important}\n@media(max-width:700px){#sc-gallery-stage{top:58px!important;right:calc(min(43vw,175px) + 23px)!important;bottom:58px!important;left:54px!important}}\n';


		// Keep gallery media inside the unobstructed viewing area. The file strip
		// occupies the lower edge of the viewport, so increase the stage's bottom
		// inset while it is visible; overflow clipping also contains zoomed/panned media.
		style.textContent += '\n#sc-gallery-stage{overflow:hidden!important;clip-path:inset(0)!important}\n#sc-zoom-overlay.sc-gallery-file-view-open #sc-gallery-stage{bottom:216px!important}\n@media(max-width:700px){#sc-zoom-overlay.sc-gallery-file-view-open #sc-gallery-stage{bottom:184px!important}}\n';


		document.documentElement.appendChild(style);
}
