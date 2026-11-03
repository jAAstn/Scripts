import { state } from '../core/state.js';
import { clamp } from '../core/util.js';
import { activeViewer, scheduleGalleryTransform, zoomGalleryAt, zoomImage, zoomOverlay } from './dom.js';
import { currentItem, nextGalleryImage, previousGalleryImage } from './transforms.js';
import { closeGallery } from './index.js';

let touchMode, touchLastX, touchLastY, touchLastDistance, touchLastMidX, touchLastMidY;
const startPan=e=>{

			if(!state.galleryOpen||e.button!==0||currentItem()?.kind!=='image')return;

			e.preventDefault();

			state.galleryPanning=true;

			state.galleryStartX=e.clientX-state.galleryPanX;
			state.galleryStartY=e.clientY-state.galleryPanY;

			activeViewer().style.cursor='grabbing';

		};
const touchDistance=(a,b)=>Math.hypot(
			b.clientX-a.clientX,
			b.clientY-a.clientY
		);
const touchMidpoint=(a,b)=>({
			x:(a.clientX+b.clientX)/2,
			y:(a.clientY+b.clientY)/2
		});

export function initGalleryZoom(){
		zoomOverlay.addEventListener('wheel',e=>{

			if(!state.galleryOpen)return;

			e.preventDefault();
			if(currentItem()?.kind!=='image')return;

			let delta=e.deltaY;

			if(e.deltaMode===1)delta*=16;
			else if(e.deltaMode===2)delta*=innerHeight;

			zoomGalleryAt(
				e.clientX,
				e.clientY,
				Math.exp(-clamp(delta,-500,500)*.0018)
			);

		},{passive:false});


		zoomImage.addEventListener('mousedown',startPan);


		document.addEventListener('mousemove',e=>{

			if(!state.galleryPanning)return;

			state.galleryPanX=e.clientX-state.galleryStartX;
			state.galleryPanY=e.clientY-state.galleryStartY;

			scheduleGalleryTransform();

		});


		document.addEventListener('mouseup',()=>{

			if(!state.galleryPanning)return;

			state.galleryPanning=false;

			activeViewer().style.cursor='grab';

		});


		/* MOBILE PINCH ZOOM AND PAN */

		touchMode='none';

		touchLastX=0; touchLastY=0;

		touchLastDistance=0; touchLastMidX=0; touchLastMidY=0;


		zoomOverlay.addEventListener('touchstart',e=>{

			if(!state.galleryOpen||currentItem()?.kind!=='image')return;

			if(e.touches.length>=2){

				e.preventDefault();

				const a=e.touches[0];
				const b=e.touches[1];

				const mid=touchMidpoint(a,b);

				touchMode='pinch';

				touchLastDistance=touchDistance(a,b);
				touchLastMidX=mid.x;
				touchLastMidY=mid.y;

				return;
			}

			if(e.touches.length===1){

				touchMode='pan';

				touchLastX=e.touches[0].clientX;
				touchLastY=e.touches[0].clientY;

			}

		},{passive:false});


		zoomOverlay.addEventListener('touchmove',e=>{

			if(!state.galleryOpen||currentItem()?.kind!=='image')return;

			if(e.touches.length>=2){

				e.preventDefault();

				const a=e.touches[0];
				const b=e.touches[1];

				const mid=touchMidpoint(a,b);
				const distance=touchDistance(a,b);

				if(touchMode!=='pinch'||!touchLastDistance){

					touchMode='pinch';

					touchLastDistance=distance;
					touchLastMidX=mid.x;
					touchLastMidY=mid.y;

					return;
				}

				state.galleryPanX+=mid.x-touchLastMidX;
				state.galleryPanY+=mid.y-touchLastMidY;

				zoomGalleryAt(
					mid.x,
					mid.y,
					distance/touchLastDistance
				);

				touchLastDistance=distance;
				touchLastMidX=mid.x;
				touchLastMidY=mid.y;

				scheduleGalleryTransform();

				return;
			}

			if(e.touches.length===1&&touchMode==='pan'){

				e.preventDefault();

				const t=e.touches[0];

				state.galleryPanX+=t.clientX-touchLastX;
				state.galleryPanY+=t.clientY-touchLastY;

				touchLastX=t.clientX;
				touchLastY=t.clientY;

				scheduleGalleryTransform();

			}

		},{passive:false});


		zoomOverlay.addEventListener('touchend',e=>{

			if(!state.galleryOpen||currentItem()?.kind!=='image')return;

			if(e.touches.length>=2){

				const a=e.touches[0];
				const b=e.touches[1];

				const mid=touchMidpoint(a,b);

				touchMode='pinch';

				touchLastDistance=touchDistance(a,b);
				touchLastMidX=mid.x;
				touchLastMidY=mid.y;

				return;
			}

			if(e.touches.length===1){

				touchMode='pan';

				touchLastX=e.touches[0].clientX;
				touchLastY=e.touches[0].clientY;

				touchLastDistance=0;

				return;
			}

			touchMode='none';
			touchLastDistance=0;

		},{passive:false});


		zoomOverlay.addEventListener('touchcancel',()=>{

			touchMode='none';
			touchLastDistance=0;

		},{passive:true});


		/* KEYBOARD CONTROLS */

		document.addEventListener('keydown',e=>{

			if(!state.galleryOpen)return;

			if(['INPUT','SELECT','TEXTAREA'].includes(e.target?.tagName))return;

			if(e.key==='Escape'){

				e.preventDefault();
				e.stopImmediatePropagation();

				closeGallery();

			}else if(e.key==='ArrowLeft'){

				e.preventDefault();
				e.stopImmediatePropagation();

				previousGalleryImage();

			}else if(e.key==='ArrowRight'){

				e.preventDefault();
				e.stopImmediatePropagation();

				nextGalleryImage();

			}

		},{capture:true});
}
