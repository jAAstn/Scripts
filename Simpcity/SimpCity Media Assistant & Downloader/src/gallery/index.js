import { state } from '../core/state.js';
import { fitDesktopPanel, mobileShowButton, panel, showMediaPanelButton } from '../ui/panel.js';
import { startAutoScroll } from '../features/autoscroll.js';
import { downloadItemCategory } from '../downloads/items.js';
import { applyMobileMode } from '../ui/mobile.js';
import { updateBackgroundStatus } from '../features/preload.js';
import { getRedgifsId } from '../media/selectors.js';
import { collectGalleryItems } from '../media/items.js';
import { isGifImageItem, loadThreadGifs } from '../media/gif-loaders.js';
import { closeGalleryButton, counter, galleryEmptyMessage, galleryFileItems, galleryFileView, galleryPausedPageVideos, galleryTools, hideGalleryGifsButton, hideGalleryImagesButton, hideGalleryUiButton, hideGalleryVideosButton, leftArrow, renderGalleryFileView, resetGalleryTransform, rightArrow, setGalleryUiHidden, updateGalleryFileViewVisibility, zoomOverlay } from './dom.js';
import { infoPanel, infoShowButton, updateInfoVisibility } from './info.js';
import { currentItem, showGalleryItem, stopGalleryMedia } from './transforms.js';
import { stopGallerySlideshow } from './slideshow.js';
import { findImagePost } from '../features/media-actions.js';

const updateGalleryFilterButtons=()=>{
			hideGalleryImagesButton.textContent=state.galleryHideImages?'Show Images':'Hide Images';
			hideGalleryGifsButton.textContent=state.galleryHideGifs?'Show GIFs':'Hide GIFs';
			hideGalleryVideosButton.textContent=state.galleryHideVideos?'Show Videos':'Hide Videos';
			hideGalleryImagesButton.classList.toggle('active',state.galleryHideImages);
			hideGalleryGifsButton.classList.toggle('active',state.galleryHideGifs);
			hideGalleryVideosButton.classList.toggle('active',state.galleryHideVideos);
		};
const applyGalleryFilters=preferredItem=>{
			const oldIndex=state.galleryIndex;
			const current=preferredItem||currentItem();
			const filtered=state.galleryAllItems.filter(item=>{
				if(state.galleryHideImages&&item.kind==='image'&&!isGifImageItem(item))return false;
				if(state.galleryHideGifs&&(item.kind==='redgifs'||isGifImageItem(item)||downloadItemCategory(item)==='gif'))return false;
				if(state.galleryHideVideos&&item.kind==='video')return false;
				return true;
			});
			state.galleryItems=filtered;
			const index=current?state.galleryItems.indexOf(current):-1;
			state.galleryIndex=state.galleryItems.length?(index>=0?index:Math.min(oldIndex,state.galleryItems.length-1)):0;
			updateGalleryFilterButtons();
			renderGalleryFileView();
			showGalleryItem();
		};
export const openGallery=async(target,postScope=null)=>{
			if(!target&&!postScope)return;
			await loadThreadGifs();
			stopGallerySlideshow();
			state.galleryPausedAutoScroll=state.autoScrollEnabled;
			clearInterval(state.autoScrollTimer);
			state.autoScrollTimer=null;
			const pageItems=collectGalleryItems();
			// Keep a reference to each media item's original forum post before native
			// video/iframe elements are moved into the gallery container.
			pageItems.forEach(item=>{
				item.postElement=findImagePost(item.el)||postScope||null;
			});
			state.galleryAllItems=postScope?pageItems.filter(item=>postScope.contains(item.el)):pageItems;
			state.galleryHideImages=false;
			state.galleryHideGifs=false;
			state.galleryHideVideos=false;
			setGalleryUiHidden(false);
			state.galleryItems=state.galleryAllItems.slice();
			if(!state.galleryItems.length){
				alert(postScope?'No supported gallery media was found in this post.':'No gallery images, videos, or RedGIFs embeds were found on this page.');
				return;
			}
			let index=target?state.galleryItems.findIndex(item=>item.el===target||item.el.contains?.(target)||target.contains?.(item.el)):-1;
			if(index<0&&target instanceof Element){
				const id=getRedgifsId(target);
				if(id)index=state.galleryItems.findIndex(item=>item.kind==='redgifs'&&item.id===id);
			}
			if(index<0)index=0;
			state.galleryIndex=index;
			updateGalleryFilterButtons();
			state.galleryOpen=true;
			renderGalleryFileView();
			updateGalleryFileViewVisibility();

			resetGalleryTransform();

			panel.style.display='none';

			showMediaPanelButton.style.display='none';
			mobileShowButton.style.display='none';

			zoomOverlay.style.display='flex';

			closeGalleryButton.style.display='block';
			leftArrow.style.display='flex';
			rightArrow.style.display='flex';

			galleryTools.style.display='flex';
			hideGalleryUiButton.style.display='flex';

			showGalleryItem();
			updateInfoVisibility();

		};
export const closeGallery=()=>{

			stopGallerySlideshow();
			stopGalleryMedia({restore:true});

			state.galleryOpen=false;

			galleryPausedPageVideos.forEach(video=>{
				if(!video.isConnected)return;
				try{
					const play=video.play();
					if(play?.catch)play.catch(()=>{});
				}catch{}
			});
			galleryPausedPageVideos.clear();

			zoomOverlay.style.display='none';
			galleryEmptyMessage.style.display='none';

			closeGalleryButton.style.display='none';
			leftArrow.style.display='none';
			rightArrow.style.display='none';

			galleryTools.style.display='none';
			hideGalleryUiButton.style.display='none';
			updateGalleryFileViewVisibility();
			galleryFileView.style.display='none';
			galleryFileItems.replaceChildren();
			zoomOverlay.classList.remove('sc-gallery-file-view-open');
			setGalleryUiHidden(false);

			counter.textContent='';

			infoPanel.style.display='none';
			infoShowButton.style.display='none';

			if(state.panelHidden){

				panel.style.display='none';

				if(state.mobileMode)mobileShowButton.style.display='flex';
				else showMediaPanelButton.style.display='block';

			}else{

				panel.style.display='block';

				if(state.mobileMode){
					applyMobileMode();
				}else{
					updateBackgroundStatus();
					fitDesktopPanel();
				}

			}

			if(state.galleryPausedAutoScroll&&state.autoScrollEnabled){
				startAutoScroll();
			}

			state.galleryPausedAutoScroll=false;
			state.galleryItems=[];
			state.galleryAllItems=[];

		};

export function initGalleryActions(){


		hideGalleryImagesButton.addEventListener('click',e=>{
			e.preventDefault();e.stopPropagation();
			state.galleryHideImages=!state.galleryHideImages;
			applyGalleryFilters();
		});


		hideGalleryGifsButton.addEventListener('click',e=>{
			e.preventDefault();e.stopPropagation();
			state.galleryHideGifs=!state.galleryHideGifs;
			applyGalleryFilters();
		});


		hideGalleryVideosButton.addEventListener('click',e=>{
			e.preventDefault();e.stopPropagation();
			state.galleryHideVideos=!state.galleryHideVideos;
			applyGalleryFilters();
		});


		closeGalleryButton.addEventListener('click',e=>{

			e.preventDefault();
			e.stopPropagation();

			closeGallery();

		});
}
