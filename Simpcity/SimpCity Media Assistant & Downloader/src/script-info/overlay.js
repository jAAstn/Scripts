import { state } from '../core/state.js';
import { SCRIPT_VERSION } from '../core/constants.js';
import { fitDesktopPanel, mobileShowButton, panel, showMediaPanelButton } from '../ui/panel.js';
import { createScriptInfoFontButton, fontSizeCycleButton } from '../ui/script-info-font.js';
import { scriptInfoButton } from '../ui/panel-buttons.js';
import { fitMobilePanel } from '../ui/mobile.js';

let scriptInfoTopbar, scriptInfoCloseButton, scriptInfoActions, scriptInfoPreviousOverflow;
export let scriptInfoOverlay, changelogButton, scriptCodeButton;
const closeScriptInfo=()=>{
			scriptInfoOverlay.style.display='none';
			if(state.changelogOverlay)state.changelogOverlay.overlay.style.display='none';
			if(state.scriptCodeOverlay)state.scriptCodeOverlay.overlay.style.display='none';
			if(document.body)document.body.style.overflow=scriptInfoPreviousOverflow;
			panel.style.display='block';
			showMediaPanelButton.style.display='none';
			mobileShowButton.style.display='none';
			if(state.mobileMode)fitMobilePanel();
			else fitDesktopPanel();
		};
const createScriptExtraPage=(id,title)=>{
			const overlay=document.createElement('section');
			overlay.id=id;
			overlay.className='sc-script-extra-overlay';
			overlay.setAttribute('role','dialog');
			overlay.setAttribute('aria-modal','true');
			overlay.setAttribute('aria-label',title);
			overlay.style.setProperty('--sc-info-font-scale',(state.scriptInfoFontScale/100).toFixed(2));
			const topbar=document.createElement('div');
			topbar.className='sc-script-extra-topbar';
			const heading=document.createElement('h1');
			heading.className='sc-script-extra-title';
			heading.textContent=title;
			const actions=document.createElement('div');
			actions.className='sc-script-extra-actions';
			const pageFontSizeButton=createScriptInfoFontButton();
			const backButton=document.createElement('button');
			backButton.type='button';
			backButton.className='sc-script-extra-button';
			backButton.textContent='Back To Script Info';
			const closeButton=document.createElement('button');
			closeButton.type='button';
			closeButton.className='sc-script-extra-button';
			closeButton.textContent='Close';
			actions.append(pageFontSizeButton,backButton,closeButton);
			topbar.append(heading,actions);
			const body=document.createElement('div');
			body.className='sc-script-extra-scroll';
			overlay.append(topbar,body);
			document.documentElement.appendChild(overlay);
			const open=()=>{
				scriptInfoOverlay.style.display='none';
				overlay.style.display='flex';
				backButton.focus();
			};
			const back=()=>{
				overlay.style.display='none';
				scriptInfoOverlay.style.display='flex';
			};
			backButton.addEventListener('click',back);
			closeButton.addEventListener('click',closeScriptInfo);
			return{overlay,body,open,back};
		};

export function initScriptInfo(){
		scriptInfoOverlay=document.createElement('section');

		scriptInfoOverlay.id='sc-script-info-overlay';

		scriptInfoOverlay.setAttribute('role','dialog');

		scriptInfoOverlay.setAttribute('aria-modal','true');

		scriptInfoOverlay.setAttribute('aria-label','SimpCity Media Assistant Script Information');

		scriptInfoOverlay.innerHTML=`
 <div class="sc-script-info-topbar">
  <h1 class="sc-script-info-title">SimpCity Media Assistant &amp; Downloader</h1>
  <button type="button" class="sc-script-info-close">Close</button>
 </div>
 <div class="sc-script-info-scroll">
  <div class="sc-script-info-meta">
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Installed Script Version</span><span class="sc-script-info-meta-value"><strong>${SCRIPT_VERSION}</strong></span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Creator</span><span class="sc-script-info-meta-value">John Smittyy</span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Original Script Posted</span><span class="sc-script-info-meta-value">January 31, 2026</span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">License</span><span class="sc-script-info-meta-value">MIT</span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Applies To</span><span class="sc-script-info-meta-value">simpcity.cr (main interface); turbo.cr and turbo.co (video handling)</span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Official Greasy Fork Page</span><span class="sc-script-info-meta-value"><a class="sc-script-info-link" href="https://greasyfork.org/en/scripts/564652-simpcity-media-assistant" target="_blank" rel="noopener noreferrer">View on Greasy Fork</a></span></div>
  </div>
  <article class="sc-script-info-description">
   <p>Please Do Whatever You Want With This Script</p>
   <p>(LMK If You Experience Any Bugs or Want Any Features Added)</p>
   <p class="sc-script-info-warning"><strong>Warning:</strong> Media preloading and media discovery can generate a high number of requests in a short period of time. Users on limited connections or low-memory systems should use caution when enabling this script on large threads.</p>
   <p>SimpCity Media Assistant &amp; Downloader is a feature-rich Tampermonkey userscript that enhances media-heavy SimpCity threads with a customizable floating control panel, automatic media preloading, a fullscreen media gallery, image and video controls, batch downloads, and advanced browsing tools. It supports common images, GIFs, and videos, along with supported embedded and linked media from services such as RedGIFs, Cyberdrop, Bunkr, and Turbo.</p>
   <h3>Features</h3>
   <h4>• Media Preloading &amp; Dynamic Media Detection</h4>
   <ul>
    <li>Preloads thread media and provides a progress display while media is loading.</li>
    <li>Includes a Refresh Images control to recheck and reload available thread images on demand.</li>
    <li>Detects newly added media as thread content changes and attaches supported items to the gallery and download tools.</li>
    <li>Uses thread-page detection to avoid activating the main media controls on unrelated SimpCity pages.</li>
   </ul>
   <h4>• Fullscreen Gallery</h4>
   <ul>
    <li>Browse supported images, GIFs, videos, and supported provider embeds in one gallery.</li>
    <li>Move between items using on-screen arrows or the keyboard arrow keys.</li>
    <li>Shows the current item position and provides controls to close the gallery, open the original media, jump to the source post, or download the current item.</li>
    <li>Includes filters to hide images, GIFs, or videos independently.</li>
    <li>Includes a configurable slideshow with adjustable playback intervals.</li>
    <li>Includes an optional file-view strip below the main gallery that lets you preview and jump directly to other files; its on/off preference is remembered.</li>
    <li>Keeps previously opened gallery video and embedded-player instances available when switching files, so revisiting an item can reuse its existing player.</li>
    <li>Keeps gallery media inside the available viewing area so images and videos are not covered by gallery buttons or the file-view strip.</li>
   </ul>
   <h4>• Image &amp; Video Zoom and Pan</h4>
   <ul>
    <li>Zoom with the mouse wheel on desktop and pinch gestures on supported touch devices.</li>
    <li>Pan by dragging with a mouse or touch.</li>
    <li>Supports high zoom levels.</li>
   </ul>
   <h4>• Video Controls</h4>
   <ul>
    <li>Synchronizes volume and mute settings across supported native video players.</li>
    <li>Includes automatic muted video activation for supported native players and Turbo.cr/Turbo.co embeds.</li>
   </ul>
   <h4>• Media Information Panel</h4>
   <p>Displays details for the selected image, including resolution, aspect ratio, megapixels, file format, and file name. The information panel can be resized and hidden.</p>
   <h4>• Download Manager</h4>
   <ul>
    <li>Collects supported media from the current thread into a dedicated download library.</li>
    <li>Opens in a fullscreen media view with a thumbnail-size slider, or can be attached inside the floating panel.</li>
    <li>Filters the library by all media, images, GIFs, or videos, and includes a search field in fullscreen mode.</li>
    <li>Supports individual downloads, selecting multiple items, Select All, Clear Selection, and Download Selected.</li>
    <li>Displays download progress and includes a Stop Downloads control.</li>
    <li>Provides retry controls for failed downloads.</li>
   </ul>
   <h4>• Thread Image Controls</h4>
   <ul>
    <li>Expand all thread images to use the available post width.</li>
    <li>Hide all thread images and restore them when needed.</li>
   </ul>
   <h4>• Auto Scroll</h4>
   <ul>
    <li>Automatically scrolls up or down through a thread.</li>
    <li>Adjusts scroll speed with increase, decrease, and default-speed controls.</li>
    <li>Pauses while Gallery View is open and resumes after the gallery closes.</li>
   </ul>
   <h4>• Quick Navigation</h4>
   <ul>
    <li>Scroll to the top or bottom of the page.</li>
    <li>Jump to the most recent post.</li>
    <li>Navigate to the previous or next page.</li>
    <li>Sort threads by reaction or date.</li>
   </ul>
   <h4>• Customizable Floating Control Panel</h4>
   <ul>
    <li>Drag and resize the SimpCity Media Assistant panel.</li>
    <li>Automatically scales the interface to suit the panel width.</li>
    <li>Hide and restore the panel when you need more page space.</li>
    <li>Expand More Controls to access additional navigation and sorting.</li>
   </ul>
   <h4>• Mobile Mode</h4>
   <p>Provides a compact mobile-friendly panel with abbreviated controls, touch-friendly gallery navigation, and mobile pinch-to-zoom and pan support. Gallery spacing is adjusted for smaller screens, and the Refresh Images button displays a compact loaded/total image counter while media is being checked.</p>
   <h4>• Script Information &amp; Release Notes</h4>
   <ul>
    <li>View the current installed build's changelog and a built-in copy of the supplied Greasy Fork release history, including direct version links.</li>
    <li>View a built-in source snapshot for the currently installed build; no remote latest-version source is fetched.</li>
    <li>Adjust the Script Info page text size independently of the rest of the interface.</li>
   </ul>
   <h4>• Persistent Settings</h4>
   <p>The script saves user preferences through Tampermonkey storage, including panel position and size, mobile mode, panel visibility, additional-control visibility, Script Info font size, auto-scroll settings, download thumbnail size, slideshow interval, gallery file-view visibility, and gallery information-panel layout.</p>
   <h4>• Reset Option</h4>
   <p>A Tampermonkey menu command is available to reset SimpCity Media Assistant settings, clear saved panel and layout preferences, and restore the default brand-new-install configuration.</p>
   <p>SimpCity Media Assistant is designed to make large, media-heavy SimpCity threads easier to browse, organize, view, and download on both desktop and mobile devices.</p>
  </article>
 </div>
`;


		scriptInfoOverlay.style.setProperty('--sc-info-font-scale',(state.scriptInfoFontScale/100).toFixed(2));


		scriptInfoTopbar=scriptInfoOverlay.querySelector('.sc-script-info-topbar');

		scriptInfoCloseButton=scriptInfoTopbar?.querySelector('.sc-script-info-close');

		changelogButton=document.createElement('button');

		changelogButton.type='button';

		changelogButton.className='sc-script-info-page-button';

		changelogButton.textContent='Changelog';

		changelogButton.setAttribute('aria-label','Open script changelog and Greasy Fork version history');

		scriptCodeButton=document.createElement('button');

		scriptCodeButton.type='button';

		scriptCodeButton.className='sc-script-info-page-button';

		scriptCodeButton.textContent='Script Code';

		scriptCodeButton.setAttribute('aria-label','View the currently installed script source code');

		scriptInfoActions=document.createElement('div');

		scriptInfoActions.className='sc-script-info-actions';

		if(scriptInfoTopbar&&scriptInfoCloseButton){
			scriptInfoActions.append(fontSizeCycleButton,changelogButton,scriptCodeButton,scriptInfoCloseButton);
			scriptInfoTopbar.appendChild(scriptInfoActions);
		}


		document.documentElement.appendChild(scriptInfoOverlay);


		scriptInfoPreviousOverflow='';


		state.changelogOverlay=createScriptExtraPage('sc-script-changelog-overlay','SimpCity Media Assistant Changelog');

		state.scriptCodeOverlay=createScriptExtraPage('sc-script-code-overlay','SimpCity Media Assistant — Script Code');


		scriptInfoButton.addEventListener('click',()=>{
			scriptInfoPreviousOverflow=document.body?.style.overflow||'';
			if(document.body)document.body.style.overflow='hidden';
			panel.style.display='none';
			showMediaPanelButton.style.display='none';
			mobileShowButton.style.display='none';
			scriptInfoOverlay.style.display='flex';
			scriptInfoOverlay.querySelector('.sc-script-info-close')?.focus();
		});

		scriptInfoCloseButton?.addEventListener('click',closeScriptInfo);

		scriptInfoOverlay.addEventListener('click',e=>{
			if(e.target===scriptInfoOverlay)closeScriptInfo();
		});


		document.addEventListener('keydown',e=>{
			if(e.key!=='Escape')return;
			if(state.scriptCodeOverlay?.overlay.style.display==='flex'){
				e.preventDefault();
				state.scriptCodeOverlay.back();
			}else if(state.changelogOverlay?.overlay.style.display==='flex'){
				e.preventDefault();
				state.changelogOverlay.back();
			}else if(scriptInfoOverlay.style.display==='flex'){
				e.preventDefault();
				closeScriptInfo();
			}
		});
}
