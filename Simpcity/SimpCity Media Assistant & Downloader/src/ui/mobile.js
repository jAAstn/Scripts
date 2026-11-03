import { state } from '../core/state.js';
import { clamp, num } from '../core/util.js';
import { defaultPanelButton, fitDesktopPanel, hideButton, mobileButton, mobileShowButton, panel, preloadStatus, showMediaPanelButton, title, updatePanelScale } from './panel.js';
import { applyMobileLabels, restoreLabels } from './buttons.js';
import { hideAllButton, updateExpandButton } from '../features/image-controls.js';
import { extraControls, moreButton } from './panel-controls.js';
import { downloadView } from '../downloads/view.js';
import { downloadMenuButton } from '../downloads/menu.js';
import { refreshImagesButton, refreshImagesMobileLabel } from './panel-buttons.js';
import { updateBackgroundStatus } from '../features/preload.js';

export function fitMobilePanel(){

			if(!state.mobileMode)return;

			requestAnimationFrame(()=>{
				panel.style.height='auto';

				const h=clamp(
					panel.scrollHeight,
					0,
					Math.max(0,innerHeight-28)
				);

				panel.style.height=h+'px';
				panel.style.overflow='hidden';

				panel.style.top=clamp(
					num(panel.style.top)||120,
					0,
					Math.max(0,innerHeight-h)
				)+'px';
			});
		}
export const applyMobileMode=()=>{
			document.documentElement.classList.toggle('scma-mobile-mode',state.mobileMode);

			if(state.mobileMode){

				panel.classList.add('sc-mobile');
				panel.style.display='block';
				panel.style.resize='none';

				panel.style.width='86px';
				panel.style.minWidth='86px';
				panel.style.maxWidth='86px';

				panel.style.height='auto';
				panel.style.minHeight='0';
				panel.style.maxHeight='calc(100vh - 28px)';

				panel.style.padding='5px';

				title.style.display='none';
				refreshImagesButton.textContent='RI';
				refreshImagesMobileLabel.textContent='RI';

				defaultPanelButton.textContent='Default';
				mobileButton.textContent='M';
				hideButton.textContent='H';

				preloadStatus.style.display='none';

				extraControls.style.display=state.moreControlsOpen?'flex':'none';
				moreButton.textContent=state.moreControlsOpen?'-':'+';

				applyMobileLabels();
				downloadMenuButton.classList.add('sc-download-menu-hidden');
				downloadMenuButton.style.display='none';

				hideAllButton.textContent='H';
				updateExpandButton();

				if(downloadView.style.display==='flex'){
					panel.classList.add('sc-download-open');
				}

				fitMobilePanel();

			}else{

				panel.classList.remove('sc-mobile','sc-download-open');

				panel.style.resize='both';

				panel.style.minWidth='230px';
				panel.style.minHeight='150px';

				panel.style.maxWidth='calc(100vw - 28px)';
				panel.style.maxHeight='calc(100vh - 28px)';

				panel.style.padding='12px';

				title.style.display='';
				refreshImagesButton.textContent='Refresh Images';
				refreshImagesMobileLabel.textContent='RI';

				defaultPanelButton.textContent='Default';
				mobileButton.textContent='Mobile';
				hideButton.textContent='Hide';

				restoreLabels();
				downloadMenuButton.classList.remove('sc-download-menu-hidden');
				downloadMenuButton.style.display='flex';

				hideAllButton.textContent=state.allImagesHidden
					?'Show All Images'
					:'Hide All Images';

				updateExpandButton();

				extraControls.style.display=state.moreControlsOpen?'flex':'none';

				moreButton.textContent=state.moreControlsOpen
					?'Hide More Controls'
					:'More Controls';

				updatePanelScale();
				updateBackgroundStatus();
			}
		};
export const hideMainPanel=()=>{

			state.panelHidden=true;
			GM_setValue('panelHidden',true);

			panel.style.display='none';

			if(state.mobileMode){
				mobileShowButton.style.display='flex';
				showMediaPanelButton.style.display='none';
			}else{
				showMediaPanelButton.style.display='block';
				mobileShowButton.style.display='none';
			}
		};
const showMainPanel=()=>{

			state.panelHidden=false;
			GM_setValue('panelHidden',false);

			panel.style.display='block';

			if(state.mobileMode){
				applyMobileMode();
				mobileShowButton.style.display='none';
			}else{
				showMediaPanelButton.style.display='none';
				updateBackgroundStatus();
				fitDesktopPanel();
			}
		};

export function initMobile(){


		hideButton.addEventListener('click',hideMainPanel);

		showMediaPanelButton.addEventListener('click',showMainPanel);

		mobileShowButton.addEventListener('click',showMainPanel);


		mobileButton.addEventListener('click',()=>{
			state.mobileMode=!state.mobileMode;

			GM_setValue('mobileMode',state.mobileMode);
			GM_setValue('panelHidden',false);
			GM_setValue('moreControlsOpen',false);

			location.reload();
		});
}
