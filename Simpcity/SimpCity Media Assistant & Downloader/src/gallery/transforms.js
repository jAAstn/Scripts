import { state } from '../core/state.js';
import { applySharedVideoSettings } from '../core/video-sync.js';
import { getMediaSource } from '../media/sources.js';
import { getTurboMediaDetails, getTurboVideoId } from '../media/turbo.js';
import { getRedgifsMeta } from '../media/redgifs.js';
import { adjustGalleryPlayerForFileView, counter, galleryEmptyMessage, galleryMediaCache, galleryPausedPageVideos, mediaHold, resetGalleryTransform, updateGalleryFileViewActive, zoomImage, zoomNative } from './dom.js';
import { fitInfoPanel, infoBody, infoTitle, renderImageInformation, renderRedgifsInformation, renderVideoInformation } from './info.js';


		export const galleryPlaybackVideos=new WeakSet();
		const activateGalleryVideo=video=>{
			if(!(video instanceof HTMLVideoElement)||!video.isConnected)return;
			galleryPlaybackVideos.add(video);
			const desiredMuted=state.sharedVideoMuted;
			try{
				applySharedVideoSettings(video,{force:true});
				// Begin muted so browser autoplay policies permit gallery playback, then
				// restore the user's shared mute preference once play() has started.
				state.applyingSharedVideoSettings=true;
				video.muted=true;
				video.defaultMuted=true;
				video.setAttribute('muted','');
				state.applyingSharedVideoSettings=false;
				video.playsInline=true;
				video.setAttribute('playsinline','');
				video.preload='auto';
				video.setAttribute('preload','auto');
				if(video.networkState===HTMLMediaElement.NETWORK_EMPTY)video.load();
			}catch{state.applyingSharedVideoSettings=false;}
			const restoreMutePreference=()=>{
				if(!video.isConnected||!galleryPlaybackVideos.has(video))return;
				state.applyingSharedVideoSettings=true;
				try{
					video.muted=desiredMuted;
					if(desiredMuted)video.setAttribute('muted','');
					else video.removeAttribute('muted');
				}catch{}
				finally{state.applyingSharedVideoSettings=false;}
			};
			try{
				const attempt=video.play();
				if(attempt&&typeof attempt.then==='function')attempt.then(restoreMutePreference).catch(error=>{
					console.debug('[SimpCity Media Assistant] Gallery autoplay was blocked:',error?.message||error);
				});
				else if(!video.paused)restoreMutePreference();
			}catch(error){
				console.debug('[SimpCity Media Assistant] Gallery autoplay was blocked:',error?.message||error);
			}
		};

		const galleryTurboFrameLoadHooks=new WeakSet();
		const sendGalleryIframeAction=(frame,action)=>{
			try{
				const frameUrl=new URL(frame.getAttribute('src')||frame.src,location.href);
				if(!/(^|\.)turbo\.(?:cr|co)$/i.test(frameUrl.hostname))return;
				frame.contentWindow?.postMessage({source:'SimpCityMediaAssistant',action},frameUrl.origin);
			}catch{}
		};

		const activateGalleryIframe=frame=>{
			if(!(frame instanceof HTMLIFrameElement))return;
			const notifyFrame=()=>sendGalleryIframeAction(frame,'gallery-activate-video');
			// Send immediately for an already-loaded embed, and again after a navigation
			// caused by the provider itself. The frame remains mounted while browsing.
			notifyFrame();
			if(!galleryTurboFrameLoadHooks.has(frame)){
				galleryTurboFrameLoadHooks.add(frame);
				frame.addEventListener('load',notifyFrame);
			}
		};

		const parkActiveGalleryMedia=()=>{
			const entry=state.activeGalleryMedia;
			if(!entry)return;
			entry.wrapper.style.display='none';
			if(entry.node.tagName==='VIDEO'){
				galleryPlaybackVideos.delete(entry.node);
				try{entry.node.pause();}catch{}
			}else if(entry.node.tagName==='IFRAME'){
				sendGalleryIframeAction(entry.node,'gallery-pause-video');
			}
			state.activeGalleryMedia=null;
		};

		const moveVideoIn=node=>{
			if(!node)return false;
			// Reuse the same live player when this item has already been visited. In
			// particular, never detach/reinsert an iframe after its first gallery visit.
			const cached=galleryMediaCache.get(node);
			if(cached){
				parkActiveGalleryMedia();
				cached.wrapper.style.display='flex';
				state.activeGalleryMedia=cached;
				if(cached.wrapper.parentNode!==zoomNative)zoomNative.appendChild(cached.wrapper);
				zoomNative.style.display='flex';
				if(cached.node.tagName==='IFRAME')activateGalleryIframe(cached.node);
				adjustGalleryPlayerForFileView();
				return true;
			}
			if(!node.parentNode)return false;
			parkActiveGalleryMedia();

			const marker=document.createElement('span');
			marker.style.display='none';
			marker.setAttribute('data-sc-gallery-placeholder','1');
			const parent=node.parentNode;
			parent.insertBefore(marker,node);

			const saved={
				controls:node.getAttribute('controls'),
				playsinline:node.getAttribute('playsinline'),
				autoplay:node.getAttribute('autoplay'),
				muted:node.getAttribute('muted'),
				loop:node.getAttribute('loop'),
				allow:node.tagName==='IFRAME'?node.getAttribute('allow'):null,
				playbackRate:node.tagName==='VIDEO'?(node.playbackRate||1):1,
				wasPlaying:node.tagName==='VIDEO'?!node.paused:false,
				style:node.getAttribute('style'),
				classHad:node.classList.contains('sc-gallery-active-media'),
				parent
			};
			if(saved.wasPlaying&&node.tagName==='VIDEO')galleryPausedPageVideos.add(node);

			if(node.tagName==='IFRAME'){
				const lazy=node.dataset.scmaSrc||node.getAttribute('data-src')||node.getAttribute('data-url');
				const current=node.getAttribute('src')||'';
				if(lazy&&(!current||current==='about:blank'))node.setAttribute('src',lazy);
			}
			if(node.tagName==='VIDEO'&&!node.getAttribute('src')&&!node.querySelector('source[src]')){
				const lazy=node.dataset.scmaSrc||node.getAttribute('data-src');
				if(lazy)node.setAttribute('src',lazy);
			}

			if(node.tagName==='VIDEO'){
				applySharedVideoSettings(node,{force:true});
				node.setAttribute('controls','');
				node.setAttribute('playsinline','');
				node.style.setProperty('display','block','important');
				node.style.setProperty('max-width','100%','important');
				node.style.setProperty('max-height','100%','important');
				node.style.setProperty('width','auto','important');
				node.style.setProperty('height','auto','important');
				node.style.setProperty('cursor','default','important');
				node.style.setProperty('touch-action','auto','important');
				try{node.pause();}catch{}
			}else if(node.tagName==='IFRAME'){
				const currentAllow=node.getAttribute('allow')||'';
				if(!/(^|[;\s])autoplay([;\s]|$)/i.test(currentAllow))node.setAttribute('allow',(currentAllow?currentAllow+'; ':'')+'autoplay');
				node.style.setProperty('display','block','important');
				node.style.setProperty('width','100%','important');
				node.style.setProperty('height','100%','important');
				node.style.setProperty('max-width','100%','important');
				node.style.setProperty('max-height','100%','important');
			}

			const wrapper=document.createElement('div');
			wrapper.className='sc-gallery-cached-media';
			Object.assign(wrapper.style,{
				position:'absolute',inset:'0',display:'flex',alignItems:'center',justifyContent:'center',
				width:'100%',height:'100%',overflow:'hidden'
			});
			node.classList.add('sc-gallery-active-media');
			wrapper.appendChild(node);
			zoomNative.appendChild(wrapper);
			const entry={node,marker,saved,parent,wrapper};
			galleryMediaCache.set(node,entry);
			state.activeGalleryMedia=entry;
			zoomNative.style.display='flex';

			if(node.tagName==='IFRAME')activateGalleryIframe(node);
			adjustGalleryPlayerForFileView();

			if(node.tagName==='VIDEO'){
				const refreshVideoInfo=()=>{
					if(state.galleryOpen&&(currentItem()?.el===node||currentItem()?._generatedVideo===node||currentItem()?._rgVid===node))renderVideoInformation(node);
					adjustGalleryPlayerForFileView();
				};
				node.addEventListener('loadedmetadata',refreshVideoInfo,{once:true});
				node.addEventListener('durationchange',refreshVideoInfo,{once:true});
			}else if(node.tagName==='IFRAME'){
				node.addEventListener('load',()=>{
					if(state.galleryOpen&&currentItem()?.el===node)fitInfoPanel();
					adjustGalleryPlayerForFileView();
				},{once:true});
			}
			return true;
		};

		const restoreMovedVideo=()=>{
			const entries=[...galleryMediaCache.values()];
			state.activeGalleryMedia=null;
			entries.forEach(entry=>{
				const {node,marker,saved,wrapper}=entry;
				try{
					if(node.tagName==='VIDEO'){
						galleryPlaybackVideos.delete(node);
						try{node.pause();}catch{}
						try{node.playbackRate=saved.playbackRate||1;}catch{}
						if(saved.controls===null)node.removeAttribute('controls');else node.setAttribute('controls',saved.controls);
						if(saved.playsinline===null)node.removeAttribute('playsinline');else node.setAttribute('playsinline',saved.playsinline);
						if(saved.autoplay===null)node.removeAttribute('autoplay');else node.setAttribute('autoplay',saved.autoplay);
						if(saved.muted===null)node.removeAttribute('muted');else node.setAttribute('muted',saved.muted);
						if(saved.loop===null)node.removeAttribute('loop');else node.setAttribute('loop',saved.loop);
					}else if(node.tagName==='IFRAME'){
						sendGalleryIframeAction(node,'gallery-pause-video');
						if(saved.allow===null)node.removeAttribute('allow');else node.setAttribute('allow',saved.allow);
					}
					if(saved.style===null)node.removeAttribute('style');else node.setAttribute('style',saved.style);
					if(!saved.classHad)node.classList.remove('sc-gallery-active-media');
					if(marker.isConnected&&marker.parentNode)marker.parentNode.replaceChild(node,marker);
					else if(saved.parent?.isConnected)saved.parent.appendChild(node);
					else if(node.parentNode===wrapper)(document.body||document.documentElement).appendChild(node);
					wrapper.remove();
				}catch(error){console.warn('[SimpCity Media Assistant] Could not restore moved media:',error);}
			});
			galleryMediaCache.clear();
		};

		export const stopGalleryMedia=({restore=false}={})=>{
			if(restore)restoreMovedVideo();
			else parkActiveGalleryMedia();
			zoomImage.style.display='none';
			zoomNative.style.display='none';
		};
		export const currentItem=()=>state.galleryItems[state.galleryIndex]||null;

		const updateGalleryCounter=()=>{

			counter.textContent=state.galleryItems.length
				?`${state.galleryIndex+1} / ${state.galleryItems.length}`
				:'';

		};

		const findRedgifsIframe=item=>{
			const el=item?.el;
			if(!el)return null;
			if(el.tagName==='IFRAME')return el;
			return el.querySelector?.('iframe[src*="redgifs.com"],iframe[data-src*="redgifs.com"]')||
				el.closest?.('.generic2wide-iframe-div')?.querySelector('iframe')||null;
		};

		const createRedgifsFallback=item=>{
			const live=findRedgifsIframe(item);
			if(live?.isConnected){
				moveVideoIn(live);
				return live;
			}
			if(!item._rgFrame){
				const frame=document.createElement('iframe');
				frame.src='https://www.redgifs.com/ifr/'+encodeURIComponent(item.id);
				frame.allow='autoplay; fullscreen; picture-in-picture';
				frame.allowFullscreen=true;
				frame.setAttribute('frameborder','0');
				frame.setAttribute('scrolling','no');
				frame.dataset.rgId=item.id;
				mediaHold.appendChild(frame);
				item._rgFrame=frame;
			}
			moveVideoIn(item._rgFrame);
			return item._rgFrame;
		};

		const primeRedgifs=item=>{
			if(item._rgTried||item._rgDead||item._rgVid)return;
			item._rgTried=true;
			getRedgifsMeta(item.id).then(meta=>{
				item._rgMeta=meta;
				if(!meta?.mp4){
					item._rgDead=true;
					if(state.galleryOpen&&currentItem()===item)renderRedgifsInformation(item.id,null);
					return;
				}
				const video=document.createElement('video');
				video.src=meta.mp4;
				video.preload='metadata';
				video.controls=true;
				video.playsInline=true;
				video.autoplay=true;
				video.muted=true;
				video.loop=false;
				video.dataset.rgId=item.id;
				video.addEventListener('error',()=>{
					item._rgDead=true;
					if(state.galleryOpen&&currentItem()===item){
						createRedgifsFallback(item);
						renderRedgifsInformation(item.id,item._rgMeta||null);
					}
				},{once:true});
				mediaHold.appendChild(video);
				item._rgVid=video;
				if(state.galleryOpen&&currentItem()===item){
					moveVideoIn(video);
					renderRedgifsInformation(item.id,meta);
					activateGalleryVideo(video);
					fitInfoPanel();
				}
			}).catch(error=>{
				item._rgDead=true;
				console.warn('[SimpCity Media Assistant] RedGIFs metadata:',error);
			});
		};

		export const showGalleryItem=async()=>{
			const item=currentItem();
			if(!item){
				resetGalleryTransform();
				stopGalleryMedia();
				zoomImage.removeAttribute('src');
				zoomImage.style.display='none';
				zoomNative.style.display='none';
				galleryEmptyMessage.style.display='flex';
				updateGalleryCounter();
				counter.textContent='0 / 0';
				infoTitle.textContent='Gallery Filters';
				infoBody.textContent='No media is currently visible. Use the filter buttons to show images or GIFs/videos again.';
				if(state.galleryOpen&&!state.galleryInfoHidden)fitInfoPanel();
				return;
			}
			resetGalleryTransform();
			stopGalleryMedia();
			galleryEmptyMessage.style.display='none';
			updateGalleryCounter();
			updateGalleryFileViewActive(state.galleryFileViewOpen&&!state.galleryUiHidden);

			if(item.kind==='image'){
				zoomImage.style.display='block';
				zoomImage.src=item.el.currentSrc||item.el.src;
				renderImageInformation(item.el);
				zoomImage.onload=()=>{
					if(currentItem()===item)renderImageInformation(item.el);
				};
				if(state.galleryOpen&&!state.galleryInfoHidden)fitInfoPanel();
				return;
			}

			if(item.kind==='redgifs'){
				renderRedgifsInformation(item.id,item._rgMeta||null);
				zoomNative.style.display='flex';
				if(item._rgVid&&!item._rgDead){
					moveVideoIn(item._rgVid);
					activateGalleryVideo(item._rgVid);
				}else{
					createRedgifsFallback(item);
					primeRedgifs(item);
				}
				if(state.galleryOpen&&!state.galleryInfoHidden)fitInfoPanel();
				return;
			}

			if(item.kind==='video'){
				const el=item.el;
				zoomNative.style.display='flex';
				renderVideoInformation(el);
				if(el.tagName==='A'){
					let video=item._generatedVideo;
					if(!video){
						let href=getMediaSource(el);
						const turboId=getTurboVideoId(href);
						if(turboId){
							try{
								const turbo=await getTurboMediaDetails(href);
								if(turbo?.url){href=turbo.url;item._turboDetails=turbo;}
							}catch(error){console.debug('[SimpCity Media Assistant] Turbo gallery stream lookup:',error?.message||error);}
						}
						if(!state.galleryOpen||currentItem()!==item)return;
						video=document.createElement('video');
						video.controls=true;
						video.playsInline=true;
						video.preload='metadata';
						video.muted=true;
						video.src=href;
						mediaHold.appendChild(video);
						item._generatedVideo=video;
					}
					moveVideoIn(video);
					renderVideoInformation(video);
					activateGalleryVideo(video);
				}else{
					moveVideoIn(el);
					renderVideoInformation(el);
					if(el.tagName==='VIDEO')activateGalleryVideo(el);
					else if(el.tagName==='IFRAME')activateGalleryIframe(el);
				}
				if(state.galleryOpen&&!state.galleryInfoHidden)fitInfoPanel();
			}
		};
		export const previousGalleryImage=()=>{

			if(!state.galleryItems.length)return;

			state.galleryIndex=
				(state.galleryIndex-1+state.galleryItems.length)%state.galleryItems.length;

			showGalleryItem();

		};

		export const nextGalleryImage=()=>{

			if(!state.galleryItems.length)return;

			state.galleryIndex=
				(state.galleryIndex+1)%state.galleryItems.length;

			showGalleryItem();

		};