import { state } from '../core/state.js';
import { clamp } from '../core/util.js';
import { downloadItemPreview } from '../downloads/items.js';
import { downloadItemName } from '../downloads/failures.js';
import { resolveExistingProviderPreview } from '../media/preview.js';
import { isGifImageItem } from '../media/gif-loaders.js';
import { showGalleryItem } from './transforms.js';

let galleryEmptyMessageText, zoomStage, slideshowRow, galleryFilterRow, galleryFileViewButton, GALLERY_FILE_VIEW_STORAGE_KEY, galleryFileViewHeading, galleryFileViewTitle, galleryFileViewHint, galleryFileViewLayoutFrame;
export let zoomOverlay, zoomImage, zoomNative, mediaHold, galleryMediaCache, galleryPausedPageVideos, galleryEmptyMessage, closeGalleryButton, leftArrow, rightArrow, counter, galleryTools, slideshowButton, slideshowSpeed, hideGalleryImagesButton, hideGalleryGifsButton, hideGalleryVideosButton, openOriginalButton, gotoPostButton, downloadImageButton, hideGalleryUiButton, galleryFileView, galleryFileItems;


		/* SMOOTH GALLERY TRANSFORM */
export const activeViewer=()=>zoomNative.style.display==='flex'?zoomNative:zoomImage;
export const scheduleGalleryTransform=()=>{

			if(state.galleryRenderFrame!==null)return;

			state.galleryRenderFrame=requestAnimationFrame(()=>{

				state.galleryRenderFrame=null;

				const transform=
					  `translate3d(${state.galleryPanX}px,${state.galleryPanY}px,0) scale(${state.galleryScale})`;

				zoomImage.style.transform=transform;
				zoomNative.style.transform=transform;

			});

		};
export const resetGalleryTransform=()=>{

			state.galleryScale=1;
			state.galleryPanX=0;
			state.galleryPanY=0;

			scheduleGalleryTransform();

		};
export const zoomGalleryAt=(x,y,factor)=>{

			if(!state.galleryOpen)return;

			const old=state.galleryScale;
			const next=clamp(old*factor,.5,100);

			if(Math.abs(next-old)<.0001)return;

			const r=activeViewer().getBoundingClientRect();

			const ox=x-(r.left+r.width/2);
			const oy=y-(r.top+r.height/2);

			const ratio=next/old;

			state.galleryPanX-=ox*(ratio-1);
			state.galleryPanY-=oy*(ratio-1);

			state.galleryScale=next;

			scheduleGalleryTransform();

		};
export const setGalleryUiHidden=hidden=>{
			state.galleryUiHidden=!!hidden;
			document.documentElement.classList.toggle('sc-gallery-ui-hidden',state.galleryUiHidden);
			hideGalleryUiButton.textContent=state.galleryUiHidden?'Show UI':'Hide UI';
			hideGalleryUiButton.setAttribute('aria-pressed',String(state.galleryUiHidden));
			updateGalleryFileViewVisibility();
		};
export const adjustGalleryPlayerForFileView=()=>{
			const visible=state.galleryOpen&&state.galleryFileViewOpen&&!state.galleryUiHidden;
			if(galleryFileViewLayoutFrame!==null){cancelAnimationFrame(galleryFileViewLayoutFrame);galleryFileViewLayoutFrame=null;}
			const activePlayer=state.activeGalleryMedia?.node||null;
			const clearPlayerLayout=()=>{
				zoomStage.style.removeProperty('bottom');
				if(activePlayer?.isConnected){
					activePlayer.style.setProperty('max-width','100%','important');
					activePlayer.style.setProperty('max-height','100%','important');
					if(activePlayer.tagName==='VIDEO'){
						activePlayer.style.setProperty('width','auto','important');
						activePlayer.style.setProperty('height','auto','important');
					}else{
						activePlayer.style.setProperty('width','100%','important');
						activePlayer.style.setProperty('height','100%','important');
					}
				}
			};
			if(!visible){clearPlayerLayout();return;}
			galleryFileViewLayoutFrame=requestAnimationFrame(()=>{
				galleryFileViewLayoutFrame=null;
				if(!state.galleryOpen||!state.galleryFileViewOpen||state.galleryUiHidden)return;
				const stripRect=galleryFileView.getBoundingClientRect();
				const reservedBottom=Math.max(window.innerWidth<=700?58:62,Math.ceil(window.innerHeight-stripRect.top+24));
				// Move the clipped media stage above the preview strip. Since zooming happens
				// inside this clipped stage, enlarged media can never spill over the strip or
				// any fixed gallery control.
				zoomStage.style.setProperty('bottom',reservedBottom+'px','important');
				const player=state.activeGalleryMedia?.node||null;
				if(player?.isConnected){
					player.style.setProperty('max-width','100%','important');
					player.style.setProperty('max-height','100%','important');
					if(player.tagName==='VIDEO'){
						player.style.setProperty('width','auto','important');
						player.style.setProperty('height','auto','important');
					}else{
						player.style.setProperty('width','100%','important');
						player.style.setProperty('height','100%','important');
					}
				}
			});
		};
export const updateGalleryFileViewVisibility=()=>{
			const visible=state.galleryOpen&&state.galleryFileViewOpen&&!state.galleryUiHidden;
			galleryFileView.style.display=visible?'flex':'none';
			zoomOverlay.classList.toggle('sc-gallery-file-view-open',visible);
			adjustGalleryPlayerForFileView();
			galleryFileViewButton.textContent=state.galleryFileViewOpen?'Hide File View':'Show File View';
			galleryFileViewButton.setAttribute('aria-pressed',String(state.galleryFileViewOpen));
		};
const setGalleryFileViewOpen=open=>{
			state.galleryFileViewOpen=!!open;
			try{GM_setValue(GALLERY_FILE_VIEW_STORAGE_KEY,state.galleryFileViewOpen);}catch(error){console.warn('[SimpCity Media Assistant] Could not save gallery file-view setting:',error);}
			updateGalleryFileViewVisibility();
			if(state.galleryFileViewOpen){
				updateGalleryFileViewActive(true);
			}
		};
const getGalleryFilePreviewSource=item=>downloadItemPreview(item);
export const updateGalleryFileViewActive=scrollToActive=>{
			const cards=[...galleryFileItems.querySelectorAll('.sc-gallery-file-card')];
			cards.forEach((card,index)=>{
				const active=index===state.galleryIndex;
				card.classList.toggle('active',active);
				card.setAttribute('aria-current',active?'true':'false');
			});
			if(scrollToActive){
				const active=cards[state.galleryIndex];
				if(active){
					// Move only when the selected card would be clipped. Do not recenter it
					// when it is already visible; this is especially helpful on video-heavy
					// threads where cards often have placeholders instead of thumbnails.
					requestAnimationFrame(()=>{
						if(!active.isConnected)return;
						const viewport=galleryFileItems.getBoundingClientRect();
						const selected=active.getBoundingClientRect();
						const inset=7;
						let delta=0;
						if(selected.left<viewport.left+inset)delta=selected.left-(viewport.left+inset);
						else if(selected.right>viewport.right-inset)delta=selected.right-(viewport.right-inset);
						if(Math.abs(delta)>1)galleryFileItems.scrollBy({left:delta,behavior:'smooth'});
					});
				}
			}
		};
export const renderGalleryFileView=()=>{
			galleryFileItems.replaceChildren();
			galleryFileViewTitle.textContent=`Gallery Files (${state.galleryItems.length})`;
			state.galleryItems.forEach((item,index)=>{
				const card=document.createElement('button');
				card.type='button';
				card.className='sc-gallery-file-card';
				card.setAttribute('role','listitem');
				const type=item.kind==='image'?(isGifImageItem(item)?'GIF':'IMAGE'):item.kind==='redgifs'?'GIF':'VIDEO';
				const name=downloadItemName(item,index);
				card.title=name;
				card.setAttribute('aria-label',`Open ${type.toLowerCase()} ${index+1}: ${name}`);
				const number=document.createElement('span');
				number.className='sc-gallery-file-number';
				number.textContent=String(index+1);
				const preview=document.createElement('span');
				preview.className='sc-gallery-file-preview';
				preview.dataset.type=type;
				const overlay=document.createElement('span');
				overlay.className='sc-gallery-file-overlay';
				const label=document.createElement('span');
				label.className='sc-gallery-file-name';
				const compactName=String(name||type).replace(/\s+/g,' ').trim();
				label.textContent=compactName.length>5?compactName.slice(0,5)+'...':compactName;
				label.title=name;
				const typeLabel=document.createElement('span');
				typeLabel.className='sc-gallery-file-type';
				typeLabel.textContent=type==='IMAGE'?'Image':type==='GIF'?'Gif':'Video';
				overlay.append(label,typeLabel);
				preview.appendChild(overlay);
				let appliedPreviewUrl='';
				const applyPreview=url=>{
					if(!url||url===appliedPreviewUrl)return;
					appliedPreviewUrl=url;
					const image=document.createElement('img');
					image.loading='lazy';
					image.decoding='async';
					image.alt='';
					if(/cdn\.turbo\.cr\/thumbs\//i.test(url))image.referrerPolicy='no-referrer';
					image.onload=()=>{if(image.naturalWidth>0&&preview.isConnected&&appliedPreviewUrl===url){preview.dataset.noPreview='false';const old=preview.querySelector(':scope > img');if(old&&old!==image)old.remove();if(!image.isConnected)preview.insertBefore(image,overlay);}};
					image.onerror=()=>{if(preview.isConnected&&appliedPreviewUrl===url){appliedPreviewUrl='';preview.dataset.noPreview='true';image.remove();}};
					image.src=url;
					if(image.complete&&image.naturalWidth>0){preview.dataset.noPreview='false';const old=preview.querySelector(':scope > img');if(old&&old!==image)old.remove();preview.insertBefore(image,overlay);}
				};
				const previewUrl=getGalleryFilePreviewSource(item);
				if(previewUrl)applyPreview(previewUrl);
				else preview.dataset.noPreview='true';
				card.append(number,preview);
				if(item.kind==='video'||!previewUrl){
					resolveExistingProviderPreview(item).then(applyPreview).catch(error=>console.debug('[SimpCity Media Assistant] Gallery preview lookup:',error?.message||error));
				}
				card.addEventListener('click',e=>{
					e.preventDefault();e.stopPropagation();
					if(!state.galleryOpen||index>=state.galleryItems.length)return;
					state.galleryIndex=index;
					showGalleryItem();
				});
				galleryFileItems.appendChild(card);
			});
			updateGalleryFileViewActive(false);
			updateGalleryFileViewVisibility();
		};

export function initGalleryDom(){
		zoomOverlay=document.createElement('div');

		zoomOverlay.id='sc-zoom-overlay';


		zoomImage=document.createElement('img');

		zoomImage.draggable=false;

		zoomImage.style.transform='translate3d(0,0,0) scale(1)';


		zoomNative=document.createElement('div');

		zoomNative.className='sc-gallery-native';

		zoomNative.style.display='none';


		mediaHold=document.createElement('div');

		mediaHold.id='sc-gallery-media-hold';

		mediaHold.style.display='none';

		document.documentElement.appendChild(mediaHold);


		// Keep each visited gallery player mounted for the lifetime of the gallery.
		// Reparenting an iframe on every selection causes its document to reload; keeping
		// it in its own hidden wrapper preserves its player state and already-loaded media.
		galleryMediaCache=new Map();

		galleryPausedPageVideos=new Set();

		galleryEmptyMessage=document.createElement('div');

		galleryEmptyMessage.id='sc-gallery-empty-message';

		galleryEmptyMessageText=document.createElement('span');

		galleryEmptyMessageText.textContent='No media is currently visible. Use the filter buttons to show images or GIFs/videos again.';

		galleryEmptyMessage.appendChild(galleryEmptyMessageText);

		galleryEmptyMessage.style.display='none';

		zoomStage=document.createElement('div');

		zoomStage.id='sc-gallery-stage';

		zoomStage.append(zoomImage,zoomNative);

		zoomOverlay.append(zoomStage,galleryEmptyMessage);


		document.documentElement.appendChild(zoomOverlay);


		closeGalleryButton=document.createElement('div');

		closeGalleryButton.id='sc-close-zoom-btn';

		closeGalleryButton.textContent='Close Gallery';

		document.documentElement.appendChild(closeGalleryButton);


		leftArrow=document.createElement('div');

		leftArrow.id='sc-zoom-arrow-left';

		leftArrow.textContent='‹';

		leftArrow.setAttribute('role','button');

		leftArrow.setAttribute('aria-label','Previous media');

		leftArrow.tabIndex=0;

		document.documentElement.appendChild(leftArrow);


		rightArrow=document.createElement('div');

		rightArrow.id='sc-zoom-arrow-right';

		rightArrow.textContent='›';

		rightArrow.setAttribute('role','button');

		rightArrow.setAttribute('aria-label','Next media');

		rightArrow.tabIndex=0;

		document.documentElement.appendChild(rightArrow);


		counter=document.createElement('div');

		counter.id='sc-counter';

		document.documentElement.appendChild(counter);


		/* GALLERY ACTIONS */

		galleryTools=document.createElement('div');

		galleryTools.id='sc-zoom-tools';


		slideshowRow=document.createElement('div');

		slideshowRow.className='sc-slideshow-row';


		slideshowButton=document.createElement('button');

		slideshowButton.type='button';

		slideshowButton.textContent='Start Slideshow';


		slideshowSpeed=document.createElement('select');


		[.5,.75,1,1.25,1.5,2,2.5,3].forEach(seconds=>{

			const option=document.createElement('option');

			option.value=String(seconds);
			option.textContent=seconds+'s';

			if(seconds===state.slideshowInterval)option.selected=true;

			slideshowSpeed.appendChild(option);

		});


		slideshowRow.append(slideshowButton,slideshowSpeed);


		galleryFilterRow=document.createElement('div');

		galleryFilterRow.className='sc-gallery-filter-row sc-gallery-ui-hide-target';


		hideGalleryImagesButton=document.createElement('button');

		hideGalleryImagesButton.type='button';

		hideGalleryImagesButton.textContent='Hide Images';


		hideGalleryGifsButton=document.createElement('button');

		hideGalleryGifsButton.type='button';

		hideGalleryGifsButton.textContent='Hide GIFs';


		hideGalleryVideosButton=document.createElement('button');

		hideGalleryVideosButton.type='button';

		hideGalleryVideosButton.textContent='Hide Videos';


		galleryFilterRow.append(hideGalleryImagesButton,hideGalleryGifsButton,hideGalleryVideosButton);


		openOriginalButton=document.createElement('button');

		openOriginalButton.type='button';

		openOriginalButton.className='sc-gallery-ui-hide-target';

		openOriginalButton.textContent='Open Original Media';


		gotoPostButton=document.createElement('button');

		gotoPostButton.type='button';

		gotoPostButton.className='sc-gallery-ui-hide-target';

		gotoPostButton.textContent='Go To Post';


		galleryFileViewButton=document.createElement('button');

		galleryFileViewButton.type='button';

		galleryFileViewButton.className='sc-gallery-ui-hide-target sc-gallery-file-view-button';

		galleryFileViewButton.textContent='Show File View';

		galleryFileViewButton.setAttribute('aria-pressed','false');


		galleryFileViewButton.title='Show or hide the gallery file preview strip';


		downloadImageButton=document.createElement('button');

		downloadImageButton.type='button';

		downloadImageButton.className='sc-gallery-ui-hide-target';

		downloadImageButton.textContent='Download';


		galleryTools.append(
			slideshowRow,
			galleryFilterRow,
			openOriginalButton,
			gotoPostButton,
			galleryFileViewButton,
			downloadImageButton
		);


		document.documentElement.appendChild(galleryTools);

		hideGalleryUiButton=document.createElement('button');

		hideGalleryUiButton.id='sc-gallery-hide-ui';

		hideGalleryUiButton.type='button';

		hideGalleryUiButton.textContent='Hide UI';

		hideGalleryUiButton.setAttribute('aria-pressed','false');

		hideGalleryUiButton.title='Hide or restore the gallery filters and media action buttons';

		hideGalleryUiButton.addEventListener('click',e=>{
			e.preventDefault();e.stopPropagation();
			setGalleryUiHidden(!state.galleryUiHidden);
		});

		document.documentElement.appendChild(hideGalleryUiButton);


		// Optional filmstrip of the files already collected by Gallery View. It only
		// reuses previews supplied by the source page (image URLs or native video
		// posters); it does not generate, capture, or fetch new thumbnails.
		GALLERY_FILE_VIEW_STORAGE_KEY='galleryFileViewOpen';

		galleryFileView=document.createElement('section');

		galleryFileView.id='sc-gallery-file-view';

		galleryFileView.setAttribute('aria-label','Gallery file previews');

		galleryFileViewHeading=document.createElement('div');

		galleryFileViewHeading.className='sc-gallery-file-view-heading';

		galleryFileViewTitle=document.createElement('span');

		galleryFileViewTitle.textContent='Gallery Files';

		galleryFileViewHint=document.createElement('span');

		galleryFileViewHint.className='sc-gallery-file-view-hint';

		galleryFileViewHint.textContent='Select a file to view it';

		galleryFileViewHeading.append(galleryFileViewTitle,galleryFileViewHint);

		galleryFileItems=document.createElement('div');

		galleryFileItems.className='sc-gallery-file-items';

		galleryFileItems.setAttribute('role','list');

		galleryFileView.append(galleryFileViewHeading,galleryFileItems);

		document.documentElement.appendChild(galleryFileView);


		galleryFileViewLayoutFrame=null;


		addEventListener('resize',adjustGalleryPlayerForFileView,{passive:true});


		galleryFileViewButton.addEventListener('click',e=>{
			e.preventDefault();e.stopPropagation();
			setGalleryFileViewOpen(!state.galleryFileViewOpen);
		});
}
