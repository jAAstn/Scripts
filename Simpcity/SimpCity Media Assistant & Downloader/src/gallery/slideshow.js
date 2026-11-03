import { state } from '../core/state.js';
import { clamp } from '../core/util.js';
import { slideshowButton, slideshowSpeed } from './dom.js';
import { nextGalleryImage } from './transforms.js';

export const stopGallerySlideshow=()=>{

			clearInterval(state.slideshowTimer);

			state.slideshowTimer=null;

			slideshowButton.textContent='Start Slideshow';

			slideshowButton.classList.remove('active');

		};
const startGallerySlideshow=()=>{

			if(!state.galleryOpen||!state.galleryItems.length)return;

			clearInterval(state.slideshowTimer);

			state.slideshowTimer=setInterval(()=>{

				if(!state.galleryOpen||!state.galleryItems.length){
					stopGallerySlideshow();
					return;
				}

				nextGalleryImage();

			},state.slideshowInterval*1000);

			slideshowButton.textContent='Stop Slideshow';

			slideshowButton.classList.add('active');

		};

export function initGallerySlideshow(){


		slideshowButton.addEventListener('click',e=>{

			e.preventDefault();
			e.stopPropagation();

			state.slideshowTimer
				?stopGallerySlideshow()
				:startGallerySlideshow();

		});


		slideshowSpeed.addEventListener('change',()=>{

			state.slideshowInterval=clamp(Number(slideshowSpeed.value),.5,3);

			GM_setValue('gallerySlideshowInterval',state.slideshowInterval);

			if(state.slideshowTimer)startGallerySlideshow();

		});
}
