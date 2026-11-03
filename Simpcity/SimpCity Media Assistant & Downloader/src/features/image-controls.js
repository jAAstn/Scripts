import { state } from '../core/state.js';
import { $$ } from '../core/util.js';
import { fitDesktopPanel } from '../ui/panel.js';
import { makeButton } from '../ui/buttons.js';
import { stopAutoScroll } from './autoscroll.js';
import { fitMobilePanel } from '../ui/mobile.js';

export let hideAllButton;
export const applyExpandedImage=image=>{
			if(!image)return;

			image.classList.add('sc-expanded-image');

			[
				['display','block'],
				['width','100%'],
				['max-width','100%'],
				['height','auto'],
				['max-height','none'],
				['object-fit','contain']
			].forEach(([p,v])=>image.style.setProperty(p,v,'important'));
		};
const removeExpandedImage=image=>{
			if(!image)return;

			image.classList.remove('sc-expanded-image');

			['display','width','max-width','height','max-height','object-fit']
			.forEach(p=>image.style.removeProperty(p));
		};
export const updateExpandButton=()=>{
			if(!state.expandAllButton)return;

			if(state.allImagesHidden){
				state.expandAllButton.classList.add('sc-expand-hidden');
				state.expandAllButton.style.display='none';
				return;
			}

			state.expandAllButton.classList.remove('sc-expand-hidden');
			state.expandAllButton.style.display='flex';

			state.expandAllButton.textContent=state.mobileMode
				?'E'
				:state.allImagesExpanded?'Shrink All Images':'Expanded All Images';
		};
const setAllImagesExpanded=next=>{
			state.allImagesExpanded=next;

			$$('img.bbImage').forEach(img=>{
				if(state.allImagesExpanded&&!state.allImagesHidden)applyExpandedImage(img);
				else removeExpandedImage(img);
			});

			updateExpandButton();
			state.mobileMode?fitMobilePanel():fitDesktopPanel();
		};

export function initImageControls(){


		state.expandAllButton=makeButton('Expanded All Images',()=>{
			stopAutoScroll();
			setAllImagesExpanded(!state.allImagesExpanded);
		});


		hideAllButton=makeButton('Hide All Images',()=>{
			stopAutoScroll();

			state.allImagesHidden=!state.allImagesHidden;

			$$('img.bbImage').forEach(img=>{
				removeExpandedImage(img);

				if(state.allImagesHidden){
					img.style.setProperty('display','none','important');
				}else{
					img.style.removeProperty('display');
				}
			});

			state.allImagesExpanded=false;

			hideAllButton.textContent=state.mobileMode
				?'H'
				:state.allImagesHidden?'Show All Images':'Hide All Images';

			updateExpandButton();
			state.mobileMode?fitMobilePanel():fitDesktopPanel();
		});
}
