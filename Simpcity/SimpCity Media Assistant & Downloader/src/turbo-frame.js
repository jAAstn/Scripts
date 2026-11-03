/**
 * Turbo.cr / Turbo.co embed controller.
 *
 * This runs inside the cross-origin provider frame on its own: it keeps the
 * provider player muted, starts it just far enough to buffer a background
 * preview and parks it again, and lets Gallery View ask the frame (over
 * postMessage) to keep a video playing.
 *
 * Returns true when the frame was claimed, so the SimpCity UI never boots here.
 */
export function runTurboFrameController(){
	if(/(?:^|\.)(?:turbo\.cr|turbo\.co)$/i.test(location.hostname)){
		const activeTurboVideoStarts=new WeakSet();
		const galleryPlaybackVideos=new WeakSet();
		let galleryPlaybackActive=false;
		const startThenPauseTurboVideo=video=>{
			if(!(video instanceof HTMLVideoElement)||!video.isConnected||activeTurboVideoStarts.has(video))return;
			const hasSource=!!(video.currentSrc||video.getAttribute('src')||video.getAttribute('data-src')||video.querySelector('source[src],source[data-src]'));
			if(!hasSource)return;
			activeTurboVideoStarts.add(video);
			let pausedAfterStart=false;
			const pauseAfterStart=()=>{
				// A gallery activation supersedes the background-preview pause request.
				if(galleryPlaybackVideos.has(video))return;
				if(pausedAfterStart)return;
				pausedAfterStart=true;
				try{video.pause();}catch{}
				video.removeEventListener('playing',pauseAfterStart);
				activeTurboVideoStarts.delete(video);
			};
			// Turbo's player uses preload="none". Switch it to auto and explicitly
			// start its media resource before calling play(). Keep it muted throughout.
			try{
				video.muted=true;
				video.defaultMuted=true;
				video.setAttribute('muted','');
				video.playsInline=true;
				video.setAttribute('playsinline','');
				video.preload='auto';
				video.setAttribute('preload','auto');
				if(video.networkState===HTMLMediaElement.NETWORK_EMPTY)video.load();
			}catch{}
			video.addEventListener('playing',pauseAfterStart,{once:true});
			try{
				const attempt=video.play();
				if(attempt&&typeof attempt.then==='function')attempt.then(pauseAfterStart).catch(error=>{
					video.removeEventListener('playing',pauseAfterStart);
					activeTurboVideoStarts.delete(video);
					console.debug('[SimpCity Media Assistant] Turbo autoplay was blocked:',error?.message||error);
				});
			}catch(error){
				video.removeEventListener('playing',pauseAfterStart);
				activeTurboVideoStarts.delete(video);
				console.debug('[SimpCity Media Assistant] Turbo autoplay was blocked:',error?.message||error);
			}
		};
		const playTurboVideoInGallery=video=>{
			if(!(video instanceof HTMLVideoElement)||!video.isConnected)return;
			const hasSource=!!(video.currentSrc||video.getAttribute('src')||video.getAttribute('data-src')||video.querySelector('source[src],source[data-src]'));
			if(!hasSource)return;
			galleryPlaybackVideos.add(video);
			try{
				video.muted=true;
				video.defaultMuted=true;
				video.setAttribute('muted','');
				video.playsInline=true;
				video.setAttribute('playsinline','');
				video.preload='auto';
				video.setAttribute('preload','auto');
				if(video.networkState===HTMLMediaElement.NETWORK_EMPTY)video.load();
			}catch{}
			try{
				const attempt=video.play();
				if(attempt&&typeof attempt.catch==='function')attempt.catch(error=>{
					console.debug('[SimpCity Media Assistant] Turbo gallery playback was blocked:',error?.message||error);
				});
			}catch(error){
				console.debug('[SimpCity Media Assistant] Turbo gallery playback was blocked:',error?.message||error);
			}
		};
		const handleTurboVideoNode=node=>{
			if(node instanceof HTMLVideoElement)(galleryPlaybackActive?playTurboVideoInGallery: startThenPauseTurboVideo)(node);
			if(node instanceof Element||node instanceof DocumentFragment){
				node.querySelectorAll?.('video').forEach(video=>(galleryPlaybackActive?playTurboVideoInGallery:startThenPauseTurboVideo)(video));
				if(node instanceof HTMLSourceElement){
					const video=node.closest('video');
					if(video)(galleryPlaybackActive?playTurboVideoInGallery:startThenPauseTurboVideo)(video);
				}
			}
		};
		const turboVideoObserver=new MutationObserver(records=>{
			for(const record of records){
				if(record.type==='attributes'){
					const target=record.target;
					if(target instanceof HTMLVideoElement)(galleryPlaybackActive?playTurboVideoInGallery:startThenPauseTurboVideo)(target);
					else if(target instanceof HTMLSourceElement){
						const video=target.closest('video');
						if(video)(galleryPlaybackActive?playTurboVideoInGallery:startThenPauseTurboVideo)(video);
					}
				}
				for(const node of record.addedNodes)handleTurboVideoNode(node);
			}
		});
		turboVideoObserver.observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:['src','data-src']});
		document.querySelectorAll('video').forEach(startThenPauseTurboVideo);
		addEventListener('message',event=>{
			if(event.source!==parent||event.data?.source!=='SimpCityMediaAssistant')return;
			if(event.data?.action==='gallery-activate-video'){
				galleryPlaybackActive=true;
				document.querySelectorAll('video').forEach(playTurboVideoInGallery);
			}else if(event.data?.action==='gallery-pause-video'){
				galleryPlaybackActive=false;
				document.querySelectorAll('video').forEach(video=>{
					galleryPlaybackVideos.delete(video);
					activeTurboVideoStarts.delete(video);
					try{video.pause();}catch{}
				});
			}
		});
		return true;
	}
	return false;
}
