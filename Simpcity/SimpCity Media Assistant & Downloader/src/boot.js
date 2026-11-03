import { state } from './core/state.js';
import { $, isThreadPage, num } from './core/util.js';
import { fitDesktopPanel, initPanelShell, mobileShowButton, panel, preloadStatus, restoreSavedPanel, savePanel, showMediaPanelButton, updatePanelScale } from './ui/panel.js';
import { restoreLabels } from './ui/buttons.js';
import { MOST_RECENT_ACTION_KEY, continueMostRecentPost } from './features/most-recent-post.js';
import { hideAllButton, initImageControls, updateExpandButton } from './features/image-controls.js';
import { extraControls, initPanelControls, initPanelFooter, moreButton } from './ui/panel-controls.js';
import { applyMobileMode, hideMainPanel, initMobile } from './ui/mobile.js';
import { preloadImages } from './features/preload.js';
import { autoStartThenPauseThreadVideo, autoStartThenPauseThreadVideos, inspectThreadVideoNode } from './features/thread-videos.js';
import { attachGallery } from './features/post-gallery.js';
import { injectStyles } from './ui/styles.js';
import { initAutoScroll } from './features/autoscroll.js';
import { initScriptInfoFont } from './ui/script-info-font.js';
import { initDownloadView } from './downloads/view.js';
import { initDownloadMenu } from './downloads/menu.js';
import { initPanelButtons } from './ui/panel-buttons.js';
import { initScriptInfo } from './script-info/overlay.js';
import { initChangelog } from './script-info/changelog.js';
import { initScriptViewer } from './script-info/source-view.js';
import { initGalleryDom } from './gallery/dom.js';
import { initGalleryInfo } from './gallery/info.js';
import { initGallerySlideshow } from './gallery/slideshow.js';
import { initMediaActions } from './features/media-actions.js';
import { initGalleryMediaButtons } from './features/post-actions.js';
import { initGalleryActions } from './gallery/index.js';
import { initGalleryZoom } from './gallery/zoom.js';
import { initWindowObserver } from './ui/window.js';


export function boot(){


		if(!document.documentElement){
			setTimeout(boot,0);
			return;
		}

		if($('#sc-controls'))return;
		injectStyles();

		initPanelShell();

		initAutoScroll();

		initImageControls();

		initPanelControls();

		initScriptInfoFont();

		initPanelFooter();

		initDownloadView();

		initDownloadMenu();

		initPanelButtons();

		initScriptInfo();

		initChangelog();

		initScriptViewer();

		initMobile();

		initGalleryDom();

		initGalleryInfo();

		initGallerySlideshow();

		initMediaActions();

		initGalleryMediaButtons();

		initGalleryActions();

		initGalleryZoom();

		initWindowObserver();



		/* ------------------------------ INITIALIZATION ------------------------------ */

		let galleryAttachTimer=null;
		const observerMediaSelector='img.bbImage, video, iframe, a[href*="redgifs.com"], a[href*="cyberdrop."], a[href*="bunkr."], a[href*="turbo.cr/"],a[href*="turbo.co/"]';
		const observerPostSelector='article.message--post, .message--post, article[data-content^="post-"], [data-content^="post-"]';
		const isRelevantAddedNode=node=>{
			if(!(node instanceof Element))return false;
			if(node.closest('#sc-controls,#sc-gallery-info,#sc-download-fullscreen,#sc-script-info-overlay,#sc-gallery-media-hold,#sc-zoom-overlay,#sc-zoom-info,.sc-video-info-probe,.sc-post-gallery-actions'))return false;
			if(node.matches('#sc-controls,#sc-gallery-info,#sc-download-fullscreen,#sc-script-info-overlay,#sc-gallery-media-hold,#sc-zoom-overlay,#sc-zoom-info,.sc-video-info-probe,.sc-post-gallery-actions'))return false;
			return node.matches(observerMediaSelector)||node.matches(observerPostSelector)||!!node.querySelector(observerMediaSelector)||!!node.querySelector(observerPostSelector);
		};
		const bodyObserver=new MutationObserver(records=>{
			if(!isThreadPage())return;
			let relevant=false;
			for(const record of records){
				if(record.type==='attributes'){
					const target=record.target;
					if(target instanceof HTMLVideoElement)autoStartThenPauseThreadVideo(target);
					else if(target instanceof HTMLSourceElement)autoStartThenPauseThreadVideo(target.closest('video'));
				}
				for(const node of record.addedNodes){
					inspectThreadVideoNode(node);
					if(isRelevantAddedNode(node))relevant=true;
				}
			}
			if(!relevant||galleryAttachTimer!==null)return;
			// Batched, filtered scans prevent a long thread's image/player insertion
			// stream from repeatedly rescanning the entire document during initial load.
			galleryAttachTimer=setTimeout(()=>{
				galleryAttachTimer=null;
				if(isThreadPage())attachGallery();
			},220);
		});

		const initialize=async()=>{
			if(!isThreadPage()){
				state.loading=false;
				panel.style.display='none';
				return;
			}

			bodyObserver.observe(document.documentElement,{
				childList:true,
				subtree:true,
				attributes:true,
				attributeFilter:['src','data-src']
			});

			// Render the controls first; original-image resolution continues in the background.
			state.loading=false;
			attachGallery();
			autoStartThenPauseThreadVideos();

			if(state.mobileMode){
				applyMobileMode();
			}else{
				panel.classList.remove('sc-mobile');
				restoreLabels();
				restoreSavedPanel();
				extraControls.style.display=state.moreControlsOpen?'flex':'none';
				moreButton.textContent=state.moreControlsOpen?'Hide More Controls':'More Controls';
				updateExpandButton();
				if(num(state.savedPanel.height)>=150){
					panel.style.overflow='hidden';
					updatePanelScale();
					savePanel();
				}else{
					fitDesktopPanel();
				}
			}

			if(state.panelHidden){
				hideMainPanel();
			}else{
				panel.style.display='block';
				if(state.mobileMode){
					mobileShowButton.style.display='none';
					hideAllButton.textContent='H';
					updateExpandButton();
					preloadStatus.style.display='none';
				}else{
					showMediaPanelButton.style.display='none';
					mobileShowButton.style.display='none';
					hideAllButton.textContent=state.allImagesHidden?'Show All Images':'Hide All Images';
					updateExpandButton();
				}
			}

			preloadImages();

			// Resume a Most Recent Post action if sorting or page navigation reloaded the thread.
			const pending=GM_getValue(MOST_RECENT_ACTION_KEY,null);
			if(pending&&typeof pending==='object'&&pending.createdAt&&Date.now()-pending.createdAt<120000){
				setTimeout(continueMostRecentPost,500);
			}else if(pending){
				GM_setValue(MOST_RECENT_ACTION_KEY,null);
			}
		};

		initialize();
}
