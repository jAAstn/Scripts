import { state } from '../core/state.js';
import { makeButton } from './buttons.js';
import { stopAutoScroll } from '../features/autoscroll.js';
import { preloadImages } from '../features/preload.js';
import { collectGalleryItems } from '../media/items.js';
import { loadThreadGifs } from '../media/gif-loaders.js';
import { openGallery } from '../gallery/index.js';

let refreshImagesMobileCount;
export let galleryButton, scriptInfoButton, refreshImagesButton, panelFooter, refreshImagesMobileButton, refreshImagesMobileLabel;
export const updateRefreshImagesMobileCount=()=>{
			const progress=state.preloadDiscoveryComplete?`${state.loadedImages}/${state.totalImages}`:'…/…';
			refreshImagesMobileCount.textContent=progress;
			refreshImagesMobileButton.setAttribute('aria-label',`Refresh Images · ${state.preloadDiscoveryComplete?`${state.loadedImages} of ${state.totalImages} images loaded`:'checking available images'}`);
		};
const setRefreshImagesBusy=busy=>{
			refreshImagesButton.disabled=!!busy;
			refreshImagesMobileButton.disabled=!!busy;
			refreshImagesButton.textContent=busy?'Refreshing...':'Refresh Images';
			refreshImagesMobileLabel.textContent='RI';
			updateRefreshImagesMobileCount();
		};
const runManualImageRefresh=async()=>{
			if(refreshImagesButton.disabled||refreshImagesMobileButton.disabled)return;
			setRefreshImagesBusy(true);
			try{
				await preloadImages({forceReload:true});
			}catch(error){
				console.error('[SimpCity Media Assistant] Manual image refresh:',error);
			}finally{
				setRefreshImagesBusy(false);
			}
		};

export function initPanelButtons(){
		galleryButton=makeButton('Gallery View',async()=>{
			stopAutoScroll();
			await loadThreadGifs();
			const items=collectGalleryItems();
			if(!items.length){
				alert('No gallery images, videos, or RedGIFs embeds were found on this page.');
				return;
			}
			await openGallery(items[0].el);
		});


		scriptInfoButton=document.createElement('button');

		scriptInfoButton.className='sc-script-info-button';

		scriptInfoButton.type='button';

		scriptInfoButton.textContent='Script Info';

		scriptInfoButton.setAttribute('aria-label','Open Script Information');


		refreshImagesButton=document.createElement('button');

		refreshImagesButton.className='sc-refresh-images-button';

		refreshImagesButton.type='button';

		refreshImagesButton.textContent=state.mobileMode?'RI':'Refresh Images';

		refreshImagesButton.setAttribute('aria-label','Refresh and reload thread images');

		refreshImagesButton.title='Recheck available thread images and reload their original media';


		panelFooter=document.createElement('div');

		panelFooter.className='sc-panel-footer';

		panelFooter.append(refreshImagesButton);


		refreshImagesMobileButton=document.createElement('button');

		refreshImagesMobileButton.className='sc-refresh-images-mobile-button';

		refreshImagesMobileLabel=document.createElement('span');

		refreshImagesMobileLabel.className='sc-refresh-images-mobile-label';

		refreshImagesMobileLabel.textContent='RI';

		refreshImagesMobileCount=document.createElement('span');

		refreshImagesMobileCount.className='sc-refresh-images-mobile-count';

		refreshImagesMobileCount.textContent='…/…';

		refreshImagesMobileButton.append(refreshImagesMobileCount,refreshImagesMobileLabel);

		refreshImagesMobileButton.setAttribute('aria-label','Refresh Images');

		refreshImagesMobileButton.title='Recheck available thread images and reload their original media';

		refreshImagesButton.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();runManualImageRefresh();});

		refreshImagesMobileButton.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();runManualImageRefresh();});
}
