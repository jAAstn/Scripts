import { galleryPlaybackVideos } from '../gallery/transforms.js';
import { findImagePost } from './media-actions.js';


		const autoPausedThreadVideos=new WeakSet();
		export const autoStartThenPauseThreadVideo=video=>{
			if(!(video instanceof HTMLVideoElement)||!video.isConnected||autoPausedThreadVideos.has(video))return;
			if(!findImagePost(video))return;
			if(video.closest('#sc-controls,#sc-gallery-media-hold,#sc-zoom-overlay,#sc-download-fullscreen,#sc-script-info-overlay'))return;
			const hasSource=!!(video.currentSrc||video.getAttribute('src')||video.getAttribute('data-src')||video.querySelector('source[src],source[data-src]'));
			if(!hasSource)return;
			autoPausedThreadVideos.add(video);
			let pausedAfterStart=false;
			const pauseAfterStart=()=>{
				if(galleryPlaybackVideos.has(video))return;
				if(pausedAfterStart)return;
				pausedAfterStart=true;
				try{video.pause();}catch{}
				video.removeEventListener('playing',pauseAfterStart);
			};
			// Mute before play() to prevent even a brief audible start and to allow
			// browsers that permit muted autoplay to start the video automatically.
			try{
				video.muted=true;
				video.defaultMuted=true;
				video.setAttribute('muted','');
				video.playsInline=true;
				video.setAttribute('playsinline','');
			}catch{}
			video.addEventListener('playing',pauseAfterStart,{once:true});
			try{
				const attempt=video.play();
				if(attempt&&typeof attempt.then==='function')attempt.then(pauseAfterStart).catch(error=>{
					console.debug('[SimpCity Media Assistant] Video autoplay was blocked:',error?.message||error);
				});
			}catch(error){
				console.debug('[SimpCity Media Assistant] Video autoplay was blocked:',error?.message||error);
			}
		};

		export const inspectThreadVideoNode=node=>{
			if(node instanceof HTMLVideoElement)autoStartThenPauseThreadVideo(node);
			if(node instanceof Element||node instanceof DocumentFragment){
				node.querySelectorAll?.('video').forEach(autoStartThenPauseThreadVideo);
				if(node instanceof HTMLSourceElement)autoStartThenPauseThreadVideo(node.closest('video'));
			}
		};

		export const autoStartThenPauseThreadVideos=()=>{
			document.querySelectorAll('video').forEach(autoStartThenPauseThreadVideo);
		};