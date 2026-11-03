import { state } from './state.js';


	const SHARED_VIDEO_VOLUME_KEY='scmaSharedVideoVolume';
	const SHARED_VIDEO_MUTED_KEY='scmaSharedVideoMuted';
	let sharedVideoVolume=1;
	try{
		const savedVolume=Number(GM_getValue(SHARED_VIDEO_VOLUME_KEY,1));
		if(Number.isFinite(savedVolume))sharedVideoVolume=Math.min(1,Math.max(0,savedVolume));
		state.sharedVideoMuted=GM_getValue(SHARED_VIDEO_MUTED_KEY,true)!==false;
	}catch{}

	export const applySharedVideoSettings=(video,{force=false}={})=>{
		if(!(video instanceof HTMLVideoElement))return;
		state.applyingSharedVideoSettings=true;
		try{
			if(force||Math.abs(video.volume-sharedVideoVolume)>.001)video.volume=sharedVideoVolume;
			if(force||video.muted!==state.sharedVideoMuted)video.muted=state.sharedVideoMuted;
		}catch{}
		finally{state.applyingSharedVideoSettings=false;}
	};

	const syncSharedVideoSettingsInDocument=()=>{
		state.applyingSharedVideoSettings=true;
		try{
			document.querySelectorAll('video').forEach(video=>{
				try{
					if(Math.abs(video.volume-sharedVideoVolume)>.001)video.volume=sharedVideoVolume;
					if(video.muted!==state.sharedVideoMuted)video.muted=state.sharedVideoMuted;
				}catch{}
			});
		}finally{state.applyingSharedVideoSettings=false;}
	};

	// Tampermonkey's value-change listener carries the same volume/mute state into
	// separately running Turbo.cr/Turbo.co iframe contexts.
	try{
		if(typeof GM_addValueChangeListener==='function'){
			GM_addValueChangeListener(SHARED_VIDEO_VOLUME_KEY,(_key,_oldValue,newValue,remote)=>{
				if(!remote)return;
				const value=Number(newValue);
				if(Number.isFinite(value))sharedVideoVolume=Math.min(1,Math.max(0,value));
				syncSharedVideoSettingsInDocument();
			});
			GM_addValueChangeListener(SHARED_VIDEO_MUTED_KEY,(_key,_oldValue,newValue,remote)=>{
				if(!remote)return;
				state.sharedVideoMuted=newValue!==false;
				syncSharedVideoSettingsInDocument();
			});
		}
	}catch{}

	// Capture volumechange because the media event does not bubble. A guard plus
	// value comparisons prevents synchronization from recursively triggering.
	document.addEventListener('volumechange',event=>{
		const source=event.target;
		if(state.applyingSharedVideoSettings||!(source instanceof HTMLVideoElement))return;
		sharedVideoVolume=Math.min(1,Math.max(0,Number(source.volume)||0));
		state.sharedVideoMuted=!!source.muted;
		try{
			GM_setValue(SHARED_VIDEO_VOLUME_KEY,sharedVideoVolume);
			GM_setValue(SHARED_VIDEO_MUTED_KEY,state.sharedVideoMuted);
		}catch{}
		state.applyingSharedVideoSettings=true;
		try{
			document.querySelectorAll('video').forEach(video=>{
				if(video===source) return;
				try{
					if(Math.abs(video.volume-sharedVideoVolume)>.001)video.volume=sharedVideoVolume;
					if(video.muted!==state.sharedVideoMuted)video.muted=state.sharedVideoMuted;
				}catch{}
			});
		}finally{state.applyingSharedVideoSettings=false;}
	},true);

	// Newly inserted players inherit the last user-selected volume and mute state.
	const sharedVideoObserver=new MutationObserver(records=>{
		for(const record of records){
			for(const node of record.addedNodes){
				if(!(node instanceof Element))continue;
				if(node instanceof HTMLVideoElement)applySharedVideoSettings(node,{force:true});
				node.querySelectorAll?.('video').forEach(video=>applySharedVideoSettings(video,{force:true}));
			}
		}
	});
	try{sharedVideoObserver.observe(document.documentElement,{childList:true,subtree:true});}catch{}