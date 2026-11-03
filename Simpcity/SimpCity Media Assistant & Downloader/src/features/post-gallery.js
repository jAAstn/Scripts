import { state } from '../core/state.js';
import { $$ } from '../core/util.js';
import { stopAutoScroll } from './autoscroll.js';
import { applyExpandedImage } from './image-controls.js';
import { getRedgifsId } from '../media/selectors.js';
import { collectGalleryItems } from '../media/items.js';
import { observeRedgifsPlaceholders } from '../media/gif-loaders.js';
import { openGallery } from '../gallery/index.js';


		const attachedMedia=new WeakSet();

		const postGalleryButtonsAttached=new WeakSet();
		const attachPostGalleryButtons=()=>{
			const postSelector='article.message--post, .message--post, article[data-content^="post-"], [data-content^="post-"]';
			const posts=[...new Set($$(postSelector))].filter(post=>post instanceof HTMLElement&&post.isConnected);
			posts.forEach(post=>{
				// Remove numbering left by older script versions; post numbers are no longer used.
				if(post.hasAttribute('data-sc-post-number'))post.removeAttribute('data-sc-post-number');
				const existingRow=post.querySelector(':scope > .sc-post-gallery-actions');
				if(postGalleryButtonsAttached.has(post)&&existingRow?.querySelector('.sc-post-gallery-button')){
					existingRow.querySelector('.sc-post-number')?.remove();
					return;
				}
				let row=existingRow;
				if(!row){
					row=document.createElement('div');
					row.className='sc-post-gallery-actions';
					const postTop=post.querySelector(':scope > .message-inner')||post.firstElementChild;
					if(postTop)post.insertBefore(row,postTop);
					else post.insertBefore(row,post.firstChild);
				}
				// Clean up any numbering UI created by older builds.
				row.querySelectorAll('.sc-post-number').forEach(number=>number.remove());
				let button=row.querySelector('.sc-post-gallery-button');
				if(!button){
					button=document.createElement('button');
					button.type='button';
					button.className='sc-post-gallery-button';
					button.textContent='Gallery View';
					button.setAttribute('aria-label','Open this post in Gallery View');
					button.addEventListener('click',e=>{
						e.preventDefault();
						e.stopPropagation();
						stopAutoScroll();
						const firstPostMedia=collectGalleryItems().find(item=>post.contains(item.el));
						if(firstPostMedia)openGallery(firstPostMedia.el);
						else alert('No supported gallery media was found in this post.');
					});
					row.appendChild(button);
				}
				postGalleryButtonsAttached.add(post);
			});
		};
		export const attachGallery=()=>{

			$$('img.bbImage').forEach(img=>{

				if(!attachedMedia.has(img)){

					attachedMedia.add(img);

					img.addEventListener('click',e=>{

						if(state.galleryOpen)return;

						const id=getRedgifsId(img.closest('a[href]')||img);

						e.preventDefault();
						e.stopPropagation();

						openGallery(
							id?(img.closest('a[href]')||img):img
						);

					},true);

				}

				if(state.allImagesHidden){
					img.style.setProperty('display','none','important');
				}else if(state.allImagesExpanded){
					applyExpandedImage(img);
				}

			});

			$$(
				'a[href*="redgifs.com/watch"],' +
				'a[href*="redgifs.com/ifr"]'
			).forEach(a=>{

				if(attachedMedia.has(a))return;

				attachedMedia.add(a);

				a.addEventListener('click',e=>{

					if(state.galleryOpen)return;

					const id=getRedgifsId(a);

					if(!id)return;

					e.preventDefault();
					e.stopPropagation();

					openGallery(a);

				},true);

			});

			// Give each forum post its own Gallery View entry point. MutationObserver
			// calls attachGallery again when XenForo inserts more posts.
			attachPostGalleryButtons();

			// Keep watching wrappers inserted later by XenForo and load each one as it
			// approaches the viewport during ordinary thread scrolling. The RedGIFs
			// placeholder itself is never intercepted for Gallery View; SimpCity owns it.
			observeRedgifsPlaceholders();

		};