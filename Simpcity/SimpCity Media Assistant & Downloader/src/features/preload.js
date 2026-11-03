import { state } from '../core/state.js';
import { PRELOAD_WORKERS } from '../core/constants.js';
import { isThreadPage } from '../core/util.js';
import { preloadStatus, preloadStatusDetail, preloadStatusFill, preloadStatusPercent, preloadStatusTitle, preloadStatusTrack } from '../ui/panel.js';
import { startAutoScroll } from './autoscroll.js';
import { updateRefreshImagesMobileCount } from '../ui/panel-buttons.js';
import { waitForThreadImages } from './image-urls.js';
import { getImageTarget } from '../media/pixhost.js';


		export const updateBackgroundStatus=()=>{
			updateRefreshImagesMobileCount();

			if(state.mobileMode||!state.backgroundStatusVisible){
				preloadStatus.style.display='none';
				return;
			}

			preloadStatus.style.display='flex';

			const completed=state.loadedImages+state.failedImages;
			const percent=state.totalImages
				?Math.min(100,Math.round(completed/state.totalImages*100))
				:0;

			if(!state.totalImages){
				preloadStatusTitle.textContent=state.preloadFinished?'Background Loading Complete':'Loading Original Media';
				preloadStatusPercent.textContent=state.preloadFinished?'':'...';
				preloadStatusTrack.style.display='none';
				preloadStatusDetail.style.display='block';
				preloadStatusDetail.textContent=state.preloadFinished?'No images needed preloading.':'Finding images in this thread';
				return;
			}

			if(state.preloadFinished){
				preloadStatusTitle.textContent='Original Images Loaded';
				preloadStatusPercent.textContent=`${state.loadedImages}/${state.totalImages} · ${state.failedImages} Failed`;
				preloadStatusTrack.style.display='none';
				preloadStatusDetail.style.display='none';
			}else{
				preloadStatusTitle.textContent='Loading Original Media';
				preloadStatusPercent.textContent=percent+'%';
				preloadStatusTrack.style.display='block';
				preloadStatusDetail.style.display='block';
				preloadStatusFill.style.width=percent+'%';
				preloadStatusDetail.textContent=`${state.loadedImages}/${state.totalImages} loaded · ${state.failedImages} Failed · URLs resolved: ${state.resolvedImages}/${state.totalImages}`;
			}
		};

		/* ------------------------------ PRELOAD COMPLETION ------------------------------ */

		const finishPreload=()=>{
			state.preloadFinished=true;
			state.loading=false;
			updateBackgroundStatus();
			if(state.autoScrollEnabled&&!state.galleryOpen)startAutoScroll();
		};

		/* ------------------------------ IMAGE PRELOADING ------------------------------ */

		let preloadRunId=0;
		export const preloadImages=({forceReload=false}={})=>{
			const runId=++preloadRunId;
			state.preloadFinished=false;
			state.preloadDiscoveryComplete=false;
			state.backgroundStatusVisible=true;
			state.loading=false; // Background preloading must never block panel controls.

			state.totalImages=0;
			state.loadedImages=0;
			state.failedImages=0;
			state.resolvedImages=0;
			state.preparedImages=0;

			preloadStatus.style.display='none';
			preloadStatusFill.style.width='0%';
			preloadStatusTrack.style.display='block';
			preloadStatusDetail.style.display='block';
			updateBackgroundStatus();

			if(!isThreadPage()){
				state.preloadDiscoveryComplete=true;
				finishPreload();
				return Promise.resolve();
			}

			// Each run has its own identity. A manual refresh supersedes the previous
			// run, preventing older image events from corrupting the new progress totals.
			return (async()=>{
				const imgs=await waitForThreadImages();
				if(runId!==preloadRunId||!isThreadPage())return;

				state.preloadDiscoveryComplete=true;
				state.totalImages=imgs.length;
				updateBackgroundStatus();

				if(!state.totalImages){
					finishPreload();
					return;
				}

				let next=0;
				const settled=new WeakSet();

				const markSettled=(img,ok)=>{
					if(runId!==preloadRunId||settled.has(img))return;
					settled.add(img);
					if(ok)state.loadedImages++;
					else state.failedImages++;
					updateBackgroundStatus();
					if(state.loadedImages+state.failedImages>=state.totalImages&&state.preparedImages>=state.totalImages)finishPreload();
				};

				const markPrepared=()=>{
					if(runId!==preloadRunId)return;
					state.preparedImages++;
					updateBackgroundStatus();
					if(state.preparedImages>=state.totalImages&&state.loadedImages+state.failedImages>=state.totalImages)finishPreload();
				};

				const prepare=async img=>{
					if(runId!==preloadRunId)return;
					let target='';
					try{target=await getImageTarget(img,{refresh:forceReload});}catch{}
					if(runId!==preloadRunId)return;

					try{
						img.loading='eager';
						img.decoding='async';
						img.removeAttribute('srcset');
						img.removeAttribute('sizes');
						img.removeAttribute('data-srcset');
						img.removeAttribute('data-src');
						state.resolvedImages++;

						try{img.fetchPriority=img.getBoundingClientRect().top<innerHeight*1.5?'high':'low';}catch{}

						const current=img.getAttribute('src')||'';
						const final=target||current||img.currentSrc||img.src||'';
						img.addEventListener('load',()=>markSettled(img,true),{once:true});
						img.addEventListener('error',()=>markSettled(img,false),{once:true});

						if(final){
							let normalized='';
							try{normalized=new URL(current,location.href).href;}catch{}
							if(forceReload){
								// Clearing and restoring src forces a fresh request even when the URL
								// is unchanged, which retries images that previously failed to load.
								img.removeAttribute('src');
								img.setAttribute('src',final);
							}else if(final!==normalized){
								img.setAttribute('src',final);
							}
						}else{
							markSettled(img,false);
						}

						markPrepared();
						if(img.complete){
							setTimeout(()=>{
								if(runId===preloadRunId&&!settled.has(img)&&img.complete)markSettled(img,img.naturalWidth>0);
							},0);
						}
					}catch{
						state.resolvedImages++;
						markPrepared();
						markSettled(img,false);
					}
				};

				const worker=async()=>{
					while(runId===preloadRunId&&next<imgs.length){
						const img=imgs[next++];
						await prepare(img);
					}
				};

				await Promise.all(Array.from({length:Math.min(PRELOAD_WORKERS,imgs.length)},worker));
				if(runId!==preloadRunId)return;
				if(state.preparedImages>=state.totalImages&&state.loadedImages+state.failedImages>=state.totalImages)finishPreload();
				try{GM_setValue('goonboxOriginalUrlCache',state.persistedOriginalCache);}catch{}
			})().catch(error=>{
				if(runId===preloadRunId){
					console.error('[SimpCity Media Assistant] Background preload:',error);
					finishPreload();
				}
			});
		};