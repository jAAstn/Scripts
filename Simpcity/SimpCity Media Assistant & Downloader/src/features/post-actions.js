import { state } from '../core/state.js';
import { downloadView } from '../downloads/view.js';
import { closeDownloadMenu } from '../downloads/menu.js';
import { downloadOneMedia } from '../downloads/engine.js';
import { downloadImageButton, gotoPostButton, leftArrow, rightArrow } from '../gallery/dom.js';
import { currentItem, nextGalleryImage, previousGalleryImage } from '../gallery/transforms.js';
import { stopGallerySlideshow } from '../gallery/slideshow.js';
import { findImagePost } from './media-actions.js';
import { closeGallery } from '../gallery/index.js';

export const goToPostForItem=item=>{
			if(!item)return;
			// Keep the source post reference before gallery nodes are moved into the viewer.
			const post=(item.postElement?.isConnected?item.postElement:null)||
				  findImagePost(item.el)||
				  findImagePost(item._generatedVideo)||
				  findImagePost(item._rgVid);
			if(!post){
				alert('Could not find the forum post containing this media.');
				return;
			}
			if(state.galleryOpen){
				stopGallerySlideshow();
				closeGallery();
			}else if(downloadView.style.display==='flex'){
				// Close either the fullscreen or attached download view so the post is visible.
				closeDownloadMenu();
			}
			requestAnimationFrame(()=>{
				post.scrollIntoView({behavior:'smooth',block:'center'});
				post.classList.add('sc-gallery-post-target');
				setTimeout(()=>post.classList.remove('sc-gallery-post-target'),2200);
			});
		};
const goToCurrentImagePost=()=>goToPostForItem(currentItem());


		/* DOWNLOAD CURRENT GALLERY ITEM */
const downloadCurrentGalleryItem=async()=>{
			const label=downloadImageButton.textContent;
			downloadImageButton.disabled=true;
			downloadImageButton.textContent='Preparing...';
			try{
				downloadImageButton.textContent='Downloading...';
				const filename=await downloadOneMedia(currentItem());
				downloadImageButton.textContent='Downloaded';
				console.info('[SimpCity Media Assistant] Downloaded:',filename);
			}catch(error){
				console.error('[SimpCity Media Assistant] Gallery download:',error);
				downloadImageButton.textContent='Download Failed';
				alert('Media download failed:\n\n'+(error.message||'Unknown error'));
			}finally{
				setTimeout(()=>{downloadImageButton.disabled=false;downloadImageButton.textContent=label;},1800);
			}
		};

export function initGalleryMediaButtons(){


		gotoPostButton.addEventListener('click',e=>{
			e.preventDefault();
			e.stopPropagation();
			goToCurrentImagePost();
		});


		downloadImageButton.addEventListener('click',e=>{

			e.preventDefault();
			e.stopPropagation();

			downloadCurrentGalleryItem();

		});


		/* GALLERY ARROWS */

		leftArrow.addEventListener('click',e=>{
			e.preventDefault();
			e.stopPropagation();
			previousGalleryImage();
		});


		rightArrow.addEventListener('click',e=>{
			e.preventDefault();
			e.stopPropagation();
			nextGalleryImage();
		});


		[leftArrow,rightArrow].forEach((arrow,index)=>arrow.addEventListener('keydown',e=>{
			if(e.key==='Enter'||e.key===' '){
				e.preventDefault();
				index===0?previousGalleryImage():nextGalleryImage();
			}
		}));
}
