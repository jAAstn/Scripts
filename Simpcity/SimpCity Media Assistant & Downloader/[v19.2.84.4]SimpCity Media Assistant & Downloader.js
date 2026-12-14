// ==UserScript==
// @name         SimpCity Media Assistant & Downloader
// @namespace    jAstn
// @author       It's a Me, jAstn!
// @version      19.2.84.10
// @description  Enhances SimpCity threads with media preloading, a fullscreen gallery, zoom, video controls, and batch downloads
// @match        https://simpcity.cr/*
// @exclude      https://turbo.cr/*
// @exclude      https://*.turbo.cr/*
// @exclude      https://turbo.co/*
// @exclude      https://*.turbo.co/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_listValues
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @grant        GM_download
// @connect      *
// @run-at       document-start
// @tag          Eigene Scripts
// @icon         https://i.imgur.com/dwQoMTK.png
// ==/UserScript==
(()=>{

	'use strict';

	// Turbo.cr and Turbo.co embeds are cross-origin from SimpCity. Run a small
	// controller in the provider frame so autoplay attributes are disabled there
	// too, and so a player can be paused when its gallery item is left.
	if(/(?:^|\.)(?:turbo\.cr|turbo\.co)$/i.test(location.hostname)){
		const disableTurboVideoAutoplay=video=>{
			if(!(video instanceof HTMLVideoElement))return;
			try{video.autoplay=false;}catch{}
			if(video.hasAttribute('autoplay'))video.removeAttribute('autoplay');
		};
		const inspectTurboVideoNode=node=>{
			if(node instanceof HTMLVideoElement)disableTurboVideoAutoplay(node);
			if(node instanceof Element||node instanceof DocumentFragment){
				node.querySelectorAll?.('video').forEach(disableTurboVideoAutoplay);
			}
		};
		const turboVideoObserver=new MutationObserver(records=>{
			for(const record of records){
				if(record.type==='attributes'&&record.target instanceof HTMLVideoElement){
					disableTurboVideoAutoplay(record.target);
				}
				for(const node of record.addedNodes)inspectTurboVideoNode(node);
			}
		});
		turboVideoObserver.observe(document,{childList:true,subtree:true,attributes:true,attributeFilter:['autoplay']});
		document.querySelectorAll('video').forEach(disableTurboVideoAutoplay);
		addEventListener('message',event=>{
			if(event.source!==parent||event.data?.source!=='SimpCityMediaAssistant')return;
			if(event.data?.action==='gallery-pause-video'){
				document.querySelectorAll('video').forEach(video=>{
					disableTurboVideoAutoplay(video);
					try{video.pause();}catch{}
				});
			}
		});
		return;
	}

	const A='SimpCity Media Assistant';
	const SCRIPT_VERSION='19.2.84.10';
	const PW=360, PT=120, PL=14, IW=285, IT=14, IL=14, TW=12000;
	const PRELOAD_WORKERS=6;
	const DOWNLOAD_WORKERS=4;

	const $=(s,root=document)=>root.querySelector(s);
	const $$=(s,root=document)=>[...root.querySelectorAll(s)];
	const clamp=(v,min,max)=>Math.min(Math.max(v,min),max);
	const num=v=>{const n=parseFloat(v);return Number.isFinite(n)?n:0};


	let panelHidden=!!GM_getValue('panelHidden',false);
	let scriptInfoFontScale=clamp(Number(GM_getValue('scriptInfoFontScale',GM_getValue('panelFontScale',100)))||100,50,200);
	let galleryInfoHidden=!!GM_getValue('galleryInfoHidden',false);
	let infoScale=Number(GM_getValue('galleryInfoScale',1));
	const PANEL_STORAGE_KEY='panel_sc-controls';
	const PANEL_LOCAL_STORAGE_KEY='scma_panel_sc-controls_v1';

	const readSavedPanel=()=>{
		let gmState=null;
		let localState=null;
		try{
			const value=GM_getValue(PANEL_STORAGE_KEY,null);
			if(value&&typeof value==='object'&&!Array.isArray(value))gmState=value;
		}catch{}
		try{
			const raw=localStorage.getItem(PANEL_LOCAL_STORAGE_KEY);
			if(raw){
				const value=JSON.parse(raw);
				if(value&&typeof value==='object'&&!Array.isArray(value))localState=value;
			}
		}catch{}
		if(gmState&&localState){
			return Number(localState.savedAt||0)>Number(gmState.savedAt||0)?localState:gmState;
		}
		return gmState||localState||{};
	};

	let savedPanel=readSavedPanel();
	let resettingAllSettings=false;
	const resetCleanupCallbacks=new Set();
	const pendingStoredWrites=new Set();

	// All persistent writes go through these helpers. Once a full reset starts,
	// late preload/download callbacks are no longer allowed to recreate deleted data.
	// Track asynchronous Tampermonkey writes so reset can wait for already-started
	// writes to settle before deleting the userscript's stored values.
	const setStoredValue=(key,value)=>{
		if(resettingAllSettings)return undefined;
		const result=GM_setValue(key,value);
		if(result&&typeof result.then==='function'){
			const pending=Promise.resolve(result);
			pendingStoredWrites.add(pending);
			pending.then(()=>pendingStoredWrites.delete(pending),()=>pendingStoredWrites.delete(pending));
			return pending;
		}
		return result;
	};
	const setScriptLocalItem=(key,value)=>{
		if(resettingAllSettings)return undefined;
		return localStorage.setItem(key,value);
	};
	const setScriptSessionItem=(key,value)=>{
		if(resettingAllSettings)return undefined;
		return sessionStorage.setItem(key,value);
	};

	/* ------------------------------ SHARED VIDEO VOLUME ------------------------------ */

	// Keep volume and mute state consistent across native video players on the
	// thread and in Gallery View. The default mute preference is shared, and
	// user changes become the shared state.
	const SHARED_VIDEO_VOLUME_KEY='scmaSharedVideoVolume';
	const SHARED_VIDEO_MUTED_KEY='scmaSharedVideoMuted';
	let sharedVideoVolume=1;
	let sharedVideoMuted=true;
	let applyingSharedVideoSettings=false;
	try{
		const savedVolume=Number(GM_getValue(SHARED_VIDEO_VOLUME_KEY,1));
		if(Number.isFinite(savedVolume))sharedVideoVolume=Math.min(1,Math.max(0,savedVolume));
		sharedVideoMuted=GM_getValue(SHARED_VIDEO_MUTED_KEY,true)!==false;
	}catch{}

	const applySharedVideoSettings=(video,{force=false}={})=>{
		if(!(video instanceof HTMLVideoElement))return;
		applyingSharedVideoSettings=true;
		try{
			if(force||Math.abs(video.volume-sharedVideoVolume)>.001)video.volume=sharedVideoVolume;
			if(force||video.muted!==sharedVideoMuted)video.muted=sharedVideoMuted;
		}catch{}
		finally{applyingSharedVideoSettings=false;}
	};

	// Disable automatic playback for native videos and embedded players. This is
	// applied to existing and dynamically inserted media across matched pages.
	const disableVideoAutoplay=video=>{
		if(!(video instanceof HTMLVideoElement))return;
		try{video.autoplay=false;}catch{}
		if(video.hasAttribute('autoplay'))video.removeAttribute('autoplay');
	};
	const stripIframeAutoplayPermission=frame=>{
		if(!(frame instanceof HTMLIFrameElement))return null;
		const current=frame.getAttribute('allow');
		if(current===null)return null;
		const safe=current.split(';').map(part=>part.trim()).filter(part=>part&&!/^autoplay\b/i.test(part));
		if(safe.length){
			const value=safe.join('; ');
			if(value!==current)frame.setAttribute('allow',value);
			return value;
		}
		frame.removeAttribute('allow');
		return null;
	};
	const enforceNoAutoplayInNode=node=>{
		if(node instanceof HTMLVideoElement){disableVideoAutoplay(node);applySharedVideoSettings(node,{force:true});}
		if(node instanceof HTMLIFrameElement)stripIframeAutoplayPermission(node);
		if(node instanceof Element||node instanceof DocumentFragment){
			node.querySelectorAll?.('video').forEach(video=>{disableVideoAutoplay(video);applySharedVideoSettings(video,{force:true});});
			node.querySelectorAll?.('iframe').forEach(stripIframeAutoplayPermission);
		}
	};

	const syncSharedVideoSettingsInDocument=()=>{
		applyingSharedVideoSettings=true;
		try{
			document.querySelectorAll('video').forEach(video=>{
				try{
					if(Math.abs(video.volume-sharedVideoVolume)>.001)video.volume=sharedVideoVolume;
					if(video.muted!==sharedVideoMuted)video.muted=sharedVideoMuted;
				}catch{}
			});
		}finally{applyingSharedVideoSettings=false;}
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
				sharedVideoMuted=newValue!==false;
				syncSharedVideoSettingsInDocument();
			});
		}
	}catch{}

	// Capture volumechange because the media event does not bubble. A guard plus
	// value comparisons prevents synchronization from recursively triggering.
	document.addEventListener('volumechange',event=>{
		const source=event.target;
		if(applyingSharedVideoSettings||!(source instanceof HTMLVideoElement))return;
		sharedVideoVolume=Math.min(1,Math.max(0,Number(source.volume)||0));
		sharedVideoMuted=!!source.muted;
		try{
			setStoredValue(SHARED_VIDEO_VOLUME_KEY,sharedVideoVolume);
			setStoredValue(SHARED_VIDEO_MUTED_KEY,sharedVideoMuted);
		}catch{}
		applyingSharedVideoSettings=true;
		try{
			document.querySelectorAll('video').forEach(video=>{
				if(video===source) return;
				try{
					if(Math.abs(video.volume-sharedVideoVolume)>.001)video.volume=sharedVideoVolume;
					if(video.muted!==sharedVideoMuted)video.muted=sharedVideoMuted;
				}catch{}
			});
		}finally{applyingSharedVideoSettings=false;}
	},true);

	// Newly inserted players inherit the last user-selected volume and mute state,
	// while autoplay attributes and iframe autoplay permissions are stripped.
	const sharedVideoObserver=new MutationObserver(records=>{
		for(const record of records){
			if(record.type==='attributes'){
				if(record.target instanceof HTMLVideoElement)disableVideoAutoplay(record.target);
				else if(record.target instanceof HTMLIFrameElement)stripIframeAutoplayPermission(record.target);
			}
			for(const node of record.addedNodes)enforceNoAutoplayInNode(node);
		}
	});
	try{sharedVideoObserver.observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['autoplay','allow']});}catch{}
	document.querySelectorAll('video').forEach(disableVideoAutoplay);
	document.querySelectorAll('iframe').forEach(stripIframeAutoplayPermission);

	let loading=true, preloadFinished=false, preloadDiscoveryComplete=false;
	let totalImages=0, loadedImages=0, failedImages=0, resolvedImages=0, preparedImages=0;
	let backgroundStatusVisible=false;
	let preloadScopedPosts=new Set();
	let scopedPreloadStates=new Map();
	const activeScopedPreloadRuns=new Map();
	const scopedPreloadClaims=new Set();
	let preloadScopedRunSeq=0;


	let galleryOpen=false, galleryOpening=false, galleryItems=[], galleryAllItems=[], galleryIndex=0;
	let galleryWheelIdleTimer=null;
	const GALLERY_HIDE_IMAGES_KEY='scma_gallery_hide_images_v1';
	const GALLERY_HIDE_GIFS_KEY='scma_gallery_hide_gifs_v1';
	const GALLERY_HIDE_VIDEOS_KEY='scma_gallery_hide_videos_v1';
	const readGalleryFilterSetting=key=>{try{return GM_getValue(key,false)===true;}catch{return false;}};
	let galleryHideImages=readGalleryFilterSetting(GALLERY_HIDE_IMAGES_KEY);
	let galleryHideGifs=readGalleryFilterSetting(GALLERY_HIDE_GIFS_KEY);
	let galleryHideVideos=readGalleryFilterSetting(GALLERY_HIDE_VIDEOS_KEY);
	let galleryScale=1, galleryPanX=0, galleryPanY=0, galleryRenderFrame=null;
	let galleryPanning=false, galleryStartX=0, galleryStartY=0;
	let currentInfoImage=null;

	let rgToken='', rgTokenAt=0;
	const rgCache=new Map();
	const originalCache=new Map();

	let persistedOriginalCache={};

	try {
		const c=GM_getValue('goonboxOriginalUrlCache',{});
		if(c&&typeof c==='object'&&!Array.isArray(c)) persistedOriginalCache=c;
	} catch {}

	let downloadItems=[], downloadSelected=new Set(), downloadRunning=false, downloadCancel=false;
	let downloadPanelGeometry=null;
	let scriptInfoPanelGeometry=null;
	let panelGeometryLocked=false;

	// Failed downloads persist while this browser tab remains on the same thread,
	// including closing/reopening the Download Menu and refreshing that thread.
	// A tab-specific storage key avoids failures from other SimpCity tabs mixing in.
	const getDownloadFailureScope=()=>{
		const match=location.pathname.match(/\/threads\/[^/]*\.(\d+)(?:\/|$)/i);
		return match?'thread:'+match[1]:'page:'+location.pathname;
	};
	const DOWNLOAD_FAILURES_TAB_ID_SESSION_KEY='scma_download_failures_tab_id_v2';
	const DOWNLOAD_FAILURES_SCOPE_SESSION_KEY='scma_download_failures_scope_v2';
	let downloadFailuresTabId='';
	try{
		downloadFailuresTabId=sessionStorage.getItem(DOWNLOAD_FAILURES_TAB_ID_SESSION_KEY)||'';
		if(!downloadFailuresTabId){
			downloadFailuresTabId='tab_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,10);
			setScriptSessionItem(DOWNLOAD_FAILURES_TAB_ID_SESSION_KEY,downloadFailuresTabId);
		}
	}catch{
		downloadFailuresTabId='session-unavailable';
	}
	const DOWNLOAD_FAILURES_STORAGE_KEY='scma_download_failures_v2_'+downloadFailuresTabId;
	let activeDownloadFailureScope=getDownloadFailureScope();
	const downloadFailures=new Map();
	try{
		let storedFailures=[];
		let previousScope=null;
		try{previousScope=sessionStorage.getItem(DOWNLOAD_FAILURES_SCOPE_SESSION_KEY);}catch{}
		if(previousScope===activeDownloadFailureScope){
			storedFailures=GM_getValue(DOWNLOAD_FAILURES_STORAGE_KEY,[]);
		}else{
			// One-time migration of this thread's failures from v19.2.42.
			// Do not migrate legacy data after the tab has moved to another page/thread.
			const threadMatch=location.pathname.match(/\/threads\/[^.]+\.(\d+)/i);
			if(previousScope===null&&threadMatch){
				const legacyKey='scma_download_failures_v1_'+threadMatch[1];
				const legacyRecords=GM_getValue(legacyKey,[]);
				if(Array.isArray(legacyRecords))storedFailures=legacyRecords;
				try{GM_deleteValue(legacyKey);}catch{}
			}
			setStoredValue(DOWNLOAD_FAILURES_STORAGE_KEY,Array.isArray(storedFailures)?storedFailures:[]);
			try{setScriptSessionItem(DOWNLOAD_FAILURES_SCOPE_SESSION_KEY,activeDownloadFailureScope);}catch{}
		}
		if(Array.isArray(storedFailures)){
			storedFailures.forEach(record=>{
				if(record&&typeof record.key==='string'&&record.key){
					downloadFailures.set(record.key,{...record,item:null});
				}
			});
		}
	}catch{}
	let downloadThumbnailSize=clamp(Number(GM_getValue('downloadThumbnailSize',180))||180,100,420);
	let downloadFullscreenActive=false;


	if(!Number.isFinite(infoScale)) infoScale=1;
	infoScale=clamp(Math.round(infoScale),1,5);

	const isThreadPage=()=>/^\/threads\//i.test(location.pathname)&&!/^\/watched\/threads(?:\/|$)/i.test(location.pathname);
	const viewportWidth=()=>Math.max(230,innerWidth-28);
	const viewportHeight=()=>Math.max(150,innerHeight-28);

	GM_registerMenuCommand('Reset SimpCity Media Assistant',async()=>{
		if(resettingAllSettings)return;
		if(!confirm('Fully reset SimpCity Media Assistant, clear its saved settings and caches, then reload the page?'))return;

		// Close the write gate before touching storage. This prevents pending async
		// work from recreating a cache or preference after it has been deleted.
		resettingAllSettings=true;
		const livePanel=document.getElementById('sc-controls');
		if(livePanel){livePanel.style.pointerEvents='none';livePanel.style.display='none';}

		// Stop active in-memory work first (especially preload workers and delayed
		// Goonbox cache writes). A reload below then starts the script from scratch.
		for(const cleanup of resetCleanupCallbacks){
			try{cleanup();}catch(error){console.warn('[SimpCity Media Assistant] Reset cleanup failed:',error);}
		}

		// Allow writes that began before the reset barrier to finish, then remove
		// their values below. New writes are blocked by setStoredValue().
		while(pendingStoredWrites.size){
			await Promise.allSettled([...pendingStoredWrites]);
		}

		const keys=new Set([
			'panel_sc-controls','scma_panel_defaults_v1','scma_panel_sc-controls_v1',
			'autoScrollEnabled','autoScrollSpeed','autoScrollDirection',
			'mobileMode','panelHidden','moreControlsOpen','scriptInfoFontScale','panelFontScale',
			'galleryInfoHidden','galleryInfoScale',
			'scma_gallery_ui_hidden_v1','galleryFileViewOpen',
			'scma_gallery_hide_images_v1','scma_gallery_hide_gifs_v1','scma_gallery_hide_videos_v1',
			'downloadThumbnailSize','goonboxOriginalUrlCache',
			'scmaSharedVideoVolume','scmaSharedVideoMuted','scMostRecentPostAction',
			'scma_download_failures_tab_id_v2','scma_download_failures_scope_v2'
		]);

		// Include tab/thread-specific download-failure records even if the manager's
		// key enumeration is temporarily unavailable.
		try{
			const tabId=sessionStorage.getItem('scma_download_failures_tab_id_v2');
			if(tabId)keys.add('scma_download_failures_v2_'+tabId);
			const threadMatch=location.pathname.match(/\/threads\/[^.]+\.(\d+)/i);
			if(threadMatch)keys.add('scma_download_failures_v1_'+threadMatch[1]);
		}catch{}

		// GM_listValues is scoped to this userscript by Tampermonkey. Re-scan and
		// delete in several passes to catch dynamic keys and any already-queued write.
		const deleteUserscriptValues=async()=>{
			let remaining=[];
			for(let pass=0;pass<3;pass++){
				let storedKeys=[];
				try{
					const listed=await Promise.resolve(GM_listValues());
					if(Array.isArray(listed))storedKeys=listed;
				}catch(error){
					console.warn('[SimpCity Media Assistant] Could not list all stored settings:',error);
				}
				const batch=new Set([...keys,...storedKeys]);
				await Promise.all([...batch].map(async key=>{
					try{await Promise.resolve(GM_deleteValue(key));}
					catch(error){console.warn('[SimpCity Media Assistant] Could not delete setting '+key+':',error);}
				}));
				try{
					const listed=await Promise.resolve(GM_listValues());
					remaining=Array.isArray(listed)?listed:[];
				}catch{
					remaining=[];
				}
				if(!remaining.length)break;
				if(pass===2)console.warn('[SimpCity Media Assistant] Some userscript values remained after the reset:',remaining);
			}
		};

		// Only remove this userscript's mirrored keys. SimpCity's own site data,
		// cookies, and unrelated local/session-storage entries are left untouched.
		const clearScriptStorage=storage=>{
			try{
				const knownScriptKeys=new Set([
					...keys,
					'panel_sc-controls','scma_panel_sc-controls_v1','scma_panel_defaults_v1',
					'autoScrollEnabled','autoScrollSpeed','autoScrollDirection',
					'mobileMode','panelHidden','moreControlsOpen','scriptInfoFontScale','panelFontScale',
					'galleryInfoHidden','galleryInfoScale',
					'scma_gallery_ui_hidden_v1','galleryFileViewOpen',
					'scma_gallery_hide_images_v1','scma_gallery_hide_gifs_v1','scma_gallery_hide_videos_v1',
					'downloadThumbnailSize','goonboxOriginalUrlCache',
					'scmaSharedVideoVolume','scmaSharedVideoMuted','scMostRecentPostAction'
				]);
				const remove=[];
				for(let i=0;i<storage.length;i++){
					const key=storage.key(i);
					if(key&&(/^scma_/i.test(key)||key==='panel_sc-controls'||knownScriptKeys.has(key)))remove.push(key);
				}
				remove.forEach(key=>storage.removeItem(key));
			}catch(error){console.warn('[SimpCity Media Assistant] Could not clear mirrored script settings:',error);}
		};

		await deleteUserscriptValues();
		clearScriptStorage(localStorage);
		clearScriptStorage(sessionStorage);
		// Final sweep after local/session storage has been cleared.
		await deleteUserscriptValues();
		location.reload();
	});

	function boot(){

		if(resettingAllSettings)return;

		if(!document.documentElement){
			setTimeout(boot,0);
			return;
		}

		if($('#sc-controls'))return;

		/* ------------------------------ STYLES ------------------------------ */

		const style=document.createElement('style');

		style.textContent=`
.sc-panel{position:fixed;left:14px;top:120px;z-index:2147483647;width:360px;height:430px;min-width:230px;min-height:150px;max-width:calc(100vw - 28px);max-height:calc(100vh - 28px);display:none;padding:12px;box-sizing:border-box;background:rgba(18,18,18,.96);color:#e6e6e6;border:1px solid #2b2b2b;border-radius:16px;font-family:system-ui,sans-serif;font-size:calc(13px * var(--sc-scale,1));font-weight:bold;line-height:1.2;box-shadow:0 8px 24px rgba(0,0,0,.6);resize:both;overflow:hidden;--sc-scale:1}
.sc-panel *{box-sizing:border-box}
.sc-header{width:100%;min-height:calc(28px * var(--sc-scale,1));margin-bottom:calc(8px * var(--sc-scale,1));display:flex;align-items:center;gap:calc(6px * var(--sc-scale,1));color:#3aff9d;user-select:none}
.sc-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;cursor:move;touch-action:none;font-size:calc(14px * var(--sc-scale,1))}
.sc-header-btn{flex:0 0 auto;display:flex;align-items:center;justify-content:center;padding:calc(5px * var(--sc-scale,1)) calc(8px * var(--sc-scale,1));background:#1c1c1c;border:1px solid #333;border-radius:calc(8px * var(--sc-scale,1));color:#3aff9d;font-size:calc(11px * var(--sc-scale,1));font-weight:bold;line-height:1;cursor:pointer;white-space:nowrap}
.sc-header-btn:hover{background:#114d2b;border-color:#3aff9d}
.sc-content{width:100%;display:flex;flex-direction:column;align-items:stretch;gap:calc(8px * var(--sc-scale,1))}
.sc-btn{width:100%;min-width:0;min-height:calc(38px * var(--sc-scale,1));padding:calc(10px * var(--sc-scale,1));display:flex;align-items:center;justify-content:center;background:#1c1c1c;border:1px solid #333;border-radius:calc(10px * var(--sc-scale,1));color:#e6e6e6;font-size:calc(13px * var(--sc-scale,1));font-weight:bold;line-height:1.2;text-align:center;cursor:pointer;user-select:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;transition:background .18s,border-color .18s,color .18s}
.sc-btn:hover,.sc-btn.active{background:#114d2b;border-color:#3aff9d;color:#3aff9d}
.sc-default-btn{position:absolute;top:50%;right:calc(8px * var(--sc-scale,1));transform:translateY(-50%);padding:calc(4px * var(--sc-scale,1)) calc(7px * var(--sc-scale,1));background:#0f0f0f;border:1px solid #333;border-radius:calc(6px * var(--sc-scale,1));color:#3aff9d;font-size:calc(10px * var(--sc-scale,1));cursor:pointer;transition:background .18s,border-color .18s,color .18s,box-shadow .18s}
.sc-default-btn:hover,.sc-default-btn:focus-visible{background:#114d2b;border-color:#3aff9d;color:#3aff9d;box-shadow:0 0 8px rgba(58,255,157,.42);outline:none}
.sc-download-menu-main{position:relative;padding-right:calc(54px * var(--sc-scale,1))!important}
.sc-download-menu-label{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:0!important;text-align:center;pointer-events:none}
.sc-download-menu-attach{z-index:2;min-width:42px;font-weight:700;line-height:1.1;white-space:nowrap}
.sc-download-menu-attach:hover{background:#114d2b;border-color:#3aff9d}
.sc-show-media{position:fixed;left:14px;bottom:14px;z-index:2147483647;display:none;width:max-content;max-width:calc(100vw - 28px);padding:9px 12px;background:#1c1c1c;border:1px solid #333;border-radius:10px;color:#3aff9d;font: bold 12px system-ui;cursor:pointer}
.sc-panel.sc-download-attached{display:flex!important;flex-direction:column!important;min-height:0!important}
.sc-panel.sc-download-attached>.sc-header{flex:0 0 auto}
.sc-panel.sc-download-attached>.sc-preload-status{flex:0 0 auto}
.sc-panel.sc-download-attached>.sc-download-view{flex:1 1 auto;height:1px;min-height:0;max-height:none!important;overflow:hidden}
.sc-panel.sc-download-attached .sc-dl-grid{flex:1 1 auto;min-height:0;max-height:none}
.sc-script-info-button{align-self:flex-start;width:auto;min-width:0;min-height:28px;padding:6px 11px;margin-top:2px;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d;font:700 11px/1.1 system-ui,sans-serif;cursor:pointer;transition:background .16s,border-color .16s}
.sc-script-info-button:hover{background:#114d2b;border-color:#3aff9d}
#sc-script-info-overlay *{box-sizing:border-box}
.sc-script-info-close{flex:0 0 auto;padding:9px 14px;background:#1c1c1c;border:1px solid #444;border-radius:9px;color:#3aff9d;font:700 12px system-ui,sans-serif;cursor:pointer}
.sc-script-info-close:hover{background:#114d2b;border-color:#3aff9d}
@media(max-width:700px){.sc-script-info-topbar{flex-wrap:wrap;align-items:flex-start;gap:8px}.sc-script-info-title{flex:1 1 100%}.sc-script-info-actions{width:100%;justify-content:flex-start;flex-wrap:wrap;gap:5px}.sc-script-info-font-button,.sc-script-info-close{min-height:30px;padding:6px 8px;font-size:10px}}
.sc-script-info-scroll{width:100%;max-width:1100px;min-height:0;margin:0 auto;overflow:auto;padding:2px 3px 28px;scrollbar-width:thin;overscroll-behavior:contain}
.sc-script-info-meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:9px;margin:0 0 24px}
.sc-script-info-meta-item{min-width:0;padding:11px 13px;background:#141414;border:1px solid #303030;border-radius:10px}
.sc-script-info-meta-label{display:block;margin-bottom:4px;color:#969696;font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.sc-script-info-meta-value{display:block;color:#e9e9e9;font-size:13px;font-weight:700;overflow-wrap:anywhere}
.sc-script-info-meta-value strong{color:#3aff9d}
.sc-script-info-link{color:#3aff9d;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}
.sc-script-info-description{padding:clamp(14px,2vw,24px);background:#111;border:1px solid #2d2d2d;border-radius:12px;color:#d8d8d8}
.sc-script-info-description h2{margin:0 0 8px;color:#3aff9d;font-size:20px}
.sc-script-info-description h3{margin:22px 0 10px;color:#3aff9d;font-size:16px}
.sc-script-info-description h4{margin:16px 0 5px;color:#e8e8e8;font-size:13px}
.sc-script-info-description p{margin:7px 0 12px}
.sc-script-info-description ul{margin:5px 0 13px;padding-left:22px}
.sc-script-info-description li{margin:3px 0}
.sc-script-info-warning{padding:10px 12px;background:#1b1711;border:1px solid #594323;border-radius:8px;color:#f0d4a2}
@media(max-width:600px){
 #sc-script-info-overlay{padding:10px}
 .sc-script-info-topbar{margin-bottom:10px}
 .sc-script-info-close{padding:8px 10px}
 .sc-script-info-meta{grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin-bottom:15px}
 .sc-script-info-meta-item{padding:8px}
 .sc-script-info-meta-value{font-size:11px}
 .sc-script-info-description{padding:12px;font-size:13px}
}
#sc-zoom-overlay{position:fixed;inset:0;z-index:2147483650;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.9);cursor:auto;touch-action:none;overflow:hidden}
#sc-zoom-overlay img,#sc-zoom-overlay video{max-width:95vw;max-height:95vh;cursor:auto;user-select:none;-webkit-user-drag:none;touch-action:none;transform-origin:center;transition:none!important;will-change:transform;backface-visibility:hidden}
#sc-zoom-overlay .sc-gallery-native{position:relative;display:none;align-items:center;justify-content:center;width:90vw;height:90vh;max-width:95vw;max-height:90vh;transform-origin:center;will-change:transform;overflow:hidden;touch-action:auto;cursor:default}
#sc-zoom-overlay .sc-gallery-native video{display:block;max-width:95vw;max-height:90vh;width:auto;height:auto;object-fit:contain;background:#000;cursor:default;touch-action:auto}
#sc-zoom-overlay .sc-gallery-native iframe{display:block;width:90vw;height:90vh;max-width:95vw;max-height:90vh;border:0;background:#000;touch-action:auto}
#sc-zoom-overlay #sc-gallery-stage>img{cursor:pointer}
#sc-close-zoom-btn{position:fixed;top:14px;right:14px;z-index:2147483660;display:none;padding:7px 12px;background:#1c1c1c;border:1px solid #333;border-radius:12px;color:#3aff9d;font-size:13px;font-weight:bold;cursor:pointer}
#sc-zoom-arrow-left,#sc-zoom-arrow-right{position:fixed;top:50%;z-index:2147483660;display:none;align-items:center;justify-content:center;transform:translateY(-50%);width:44px;height:32px;padding:0 0 2px;background:rgba(28,28,28,.92);border:1px solid #444;border-radius:9px;color:#3aff9d;font-family:Arial,sans-serif;font-size:30px;font-weight:700;line-height:1;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-tap-highlight-color:transparent}
#sc-zoom-arrow-left{left:14px}
#sc-zoom-arrow-right{right:14px}
#sc-zoom-arrow-left::before,#sc-zoom-arrow-right::before{content:'';display:block;width:10px;height:10px;border-top:3px solid currentColor;border-right:3px solid currentColor}
#sc-zoom-arrow-left::before{transform:rotate(-135deg);margin-left:5px}
#sc-zoom-arrow-right::before{transform:rotate(45deg);margin-right:5px}
.sc-gallery-filter-row{display:flex;gap:5px;width:100%}
.sc-gallery-filter-row button{flex:1;min-width:0;white-space:normal!important;line-height:1.15}
#sc-counter{position:fixed;top:20px;left:1761px;z-index:2147483665;transform:translateX(-50%);color:#3aff9d;font-size:16px;font-weight:bold;pointer-events:none}
#sc-zoom-info{position:fixed;top:14px;left:14px;z-index:2147483658;width:285px;min-width:205px;max-width:calc(100vw - 28px);max-height:calc(100vh - 28px);display:none;resize:none;overflow:hidden;box-sizing:border-box;background:rgba(18,18,18,.97);color:#e6e6e6;border:1px solid #333;border-radius:14px;box-shadow:0 8px 24px rgba(0,0,0,.58);--info-scale:1}
#sc-zoom-info-header{display:flex;align-items:center;width:100%;gap:calc(6px * var(--info-scale));padding:calc(7px * var(--info-scale)) calc(9px * var(--info-scale));background:rgba(18,18,18,.99);border-bottom:1px solid #333;color:#3aff9d;font-size:calc(13px * var(--info-scale));font-weight:bold}
#sc-zoom-info-title{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sc-info-actions{display:flex;align-items:center;gap:calc(5px * var(--info-scale))}
.sc-info-action{display:flex;align-items:center;justify-content:center;min-width:36px;padding:calc(5px * var(--info-scale)) calc(8px * var(--info-scale));background:#1c1c1c;border:1px solid #333;border-radius:calc(7px * var(--info-scale));color:#3aff9d;font-size:calc(11px * var(--info-scale));font-weight:bold;cursor:pointer}
#sc-zoom-info-body{padding:calc(9px * var(--info-scale));font-size:calc(12px * var(--info-scale));line-height:1.45;overflow-wrap:anywhere}
.sc-info-row{margin-bottom:calc(4px * var(--info-scale))}
#sc-zoom-info-show{position:fixed;top:14px;left:14px;z-index:2147483659;display:none;align-items:center;justify-content:center;width:92px;height:32px;background:#1c1c1c;border:1px solid #333;border-radius:10px;color:#3aff9d;font: bold 11px system-ui;cursor:pointer}
.sc-preload-status{display:flex;visibility:hidden;width:100%;height:60px;min-height:60px;max-height:60px;flex:0 0 60px;flex-direction:column;gap:4px;margin:0 0 7px;padding:7px 10px;overflow:hidden;background:rgba(28,28,28,.96);border:1px solid #315c45;border-radius:10px;color:#e6e6e6;font-size:11px;box-sizing:border-box}
.sc-preload-status-head{display:flex;align-items:center;justify-content:space-between;width:100%;height:14px;min-height:14px;flex:0 0 14px;min-width:0;overflow:hidden;color:#3aff9d;font-size:12px;font-weight:700;line-height:14px}
.sc-preload-status-head span:first-child{min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sc-preload-status-head span:last-child{flex:0 0 auto;margin-left:6px;white-space:nowrap}
.sc-preload-status-track{width:100%;height:6px;min-height:6px;flex:0 0 6px;overflow:hidden;background:#090909;border:1px solid #333;border-radius:6px}
.sc-preload-status-fill{width:0;height:100%;background:#3aff9d;border-radius:6px;transition:width .2s ease}
.sc-preload-status-detail{width:100%;height:12px;min-height:12px;flex:0 0 12px;overflow:hidden;color:#bdbdbd;font-size:10px;line-height:12px;white-space:nowrap;text-overflow:ellipsis}
#sc-zoom-tools{position:fixed;top:54px;right:14px;z-index:2147483662;width:190px;display:none;flex-direction:column;gap:6px}
#sc-zoom-tools button,#sc-zoom-tools select{height:32px;min-width:0;padding:0 9px;background:rgba(25,25,25,.96);border:1px solid #444;border-radius:9px;color:#3aff9d;font: bold 11px system-ui;cursor:pointer}
#sc-zoom-tools button{width:100%;white-space:nowrap}
#sc-zoom-tools button:hover,#sc-zoom-tools button.active{background:#114d2b;border-color:#3aff9d;color:#fff}
#sc-zoom-tools button:disabled{opacity:.55;cursor:wait}
#sc-gallery-hide-ui{position:fixed;left:14px;bottom:14px;z-index:2147483670;display:none;align-items:center;justify-content:center;min-height:34px;padding:8px 13px;background:rgba(25,25,25,.97);border:1px solid #444;border-radius:9px;color:#3aff9d;font:700 11px system-ui;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.4)}
#sc-gallery-hide-ui:hover{background:#114d2b;border-color:#3aff9d;color:#fff}
#sc-gallery-empty-message{position:absolute;inset:0;z-index:2147483656;display:none;align-items:center;justify-content:center;padding:24px;pointer-events:none;text-align:center}
#sc-gallery-empty-message span{display:block;max-width:min(620px,88vw);padding:15px 19px;background:rgba(10,10,10,.88);border:1px solid #555;border-radius:12px;color:#f0f0f0;font:700 14px/1.5 system-ui,sans-serif;box-shadow:0 5px 22px rgba(0,0,0,.55);text-shadow:0 1px 2px #000}
@media(max-width:700px){#sc-gallery-empty-message{padding:15px}#sc-gallery-empty-message span{font-size:12px;padding:12px 14px}}
.sc-gallery-open .sc-post-gallery-actions,.sc-gallery-open .sc-show-media,.sc-gallery-open #sc-controls{display:none!important}
.sc-gallery-open.sc-gallery-ui-hidden #sc-gallery-file-view{display:none!important}
.sc-download-view{display:none;flex-direction:column;gap:8px;width:100%;min-height:0;overflow:hidden;max-height:calc(100vh - 160px)}
.sc-dl-heading{display:flex;justify-content:space-between;align-items:center;color:#3aff9d;font-size:14px;padding-bottom:6px;border-bottom:1px solid #333}
.sc-dl-toolbar{display:flex;flex-wrap:wrap;gap:5px;width:100%}
.sc-dl-toolbar button,.sc-dl-toolbar select,.sc-dl-card button{background:#202020;color:#3aff9d;border:1px solid #444;border-radius:7px;padding:7px 9px;font: bold 11px system-ui;cursor:pointer}
.sc-dl-toolbar button:hover,.sc-dl-toolbar select:hover,.sc-dl-card button:hover{background:#114d2b;border-color:#3aff9d}
.sc-dl-toolbar button:disabled,.sc-dl-card button:disabled{opacity:.4;cursor:default}
.sc-dl-progress{width:100%;padding:7px 8px;background:#111;border:1px solid #333;border-radius:8px;color:#ccc;font-size:11px;line-height:1.4}
.sc-dl-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:7px;width:100%;overflow-y:auto;overflow-x:hidden;max-height:55vh;min-height:100px;padding:2px;scrollbar-width:thin;overscroll-behavior:contain}
.sc-dl-card{position:relative;min-width:0;display:flex;flex-direction:column;gap:5px;padding:5px;background:#171717;border:1px solid #333;border-radius:8px}
.sc-dl-card.selected{border-color:#3aff9d}
.sc-dl-card[hidden]{display:none!important}
.sc-dl-filter{min-width:100px;max-width:145px;background:#202020;color:#3aff9d;border:1px solid #444;border-radius:7px;padding:6px 8px;font:bold 11px system-ui}
.sc-dl-search{display:none;min-width:150px;max-width:260px;flex:1 1 190px;background:#171717;color:#eee;border:1px solid #444;border-radius:7px;padding:7px 10px;font:600 12px system-ui;outline:none}
.sc-dl-search:focus{border-color:#3aff9d;box-shadow:0 0 0 2px rgba(58,255,157,.12)}
.sc-dl-fullscreen-view .sc-dl-search{display:block!important}
.sc-dl-panel-view .sc-dl-search{display:none!important}
.sc-dl-type{align-self:flex-start;padding:3px 7px;border:1px solid #444;border-radius:5px;background:#252525;color:#ddd;font-size:9px;font-weight:800;letter-spacing:.5px}
.sc-dl-type-image{color:#80c7ff;border-color:#315d78}
.sc-dl-type-video{color:#ffca75;border-color:#765a2b}
.sc-dl-type-gif{color:#d7a2ff;border-color:#65417d}
.sc-dl-card img,.sc-dl-card video{display:block;width:100%;height:85px;object-fit:contain;background:#080808;border-radius:5px}
.sc-dl-preview{display:flex;align-items:center;justify-content:center;width:100%;height:85px;overflow:hidden;background:#080808;border-radius:5px;color:#3aff9d;font-size:11px;font-weight:700;text-align:center}
.sc-dl-preview img{width:100%;height:100%;object-fit:contain}
.sc-dl-placeholder{padding:5px;line-height:1.3}
.sc-dl-name{color:#bbb;font-size:9px;line-height:1.25;overflow:hidden;overflow-wrap:anywhere;max-height:25px}
.sc-dl-select{display:flex;align-items:center;gap:4px;color:#ddd;font-size:10px}
.sc-dl-select input{accent-color:#3aff9d}
.sc-dl-card button{width:100%;padding:6px 3px;font-size:10px}
.sc-dl-card-controls{width:100%;min-height:28px;padding:5px 6px!important;font-size:10px!important}
.sc-dl-card-actions{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:5px;width:100%}
.sc-dl-card-actions[hidden]{display:none!important}
.sc-dl-card-actions button{min-width:0;min-height:30px;padding:5px 3px!important;font-size:9px!important;line-height:1.15;white-space:normal;overflow-wrap:anywhere}
.sc-dl-card-actions .sc-dl-card-download{grid-column:1/-1}
.sc-dl-empty{color:#999;font-size:12px;text-align:center;padding:25px 8px;border:1px dashed #444;border-radius:8px}
#sc-download-fullscreen{position:fixed;inset:0;z-index:2147483648;display:none;width:100vw;height:100vh;height:100dvh;padding:clamp(8px,1.5vw,22px);box-sizing:border-box;overflow:hidden;background:rgba(7,7,7,.985);color:#e6e6e6;font: bold 13px/1.3 system-ui,sans-serif}
#sc-download-fullscreen *{box-sizing:border-box}
#sc-download-fullscreen .sc-download-view{display:flex;width:100%;height:100%;max-height:none;min-height:0;flex:1 1 auto;gap:12px;overflow:hidden}
#sc-download-fullscreen .sc-dl-heading{flex:0 0 auto;font-size:18px;padding:3px 2px 10px}
#sc-download-fullscreen .sc-dl-toolbar{flex:0 0 auto;align-items:center;gap:8px}
#sc-download-fullscreen .sc-dl-toolbar button,#sc-download-fullscreen .sc-dl-toolbar select{min-height:34px;padding:8px 11px;font-size:12px}
#sc-download-fullscreen .sc-dl-progress{flex:0 0 auto}
#sc-download-fullscreen .sc-dl-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(var(--sc-dl-card-width,180px),1fr));gap:10px;flex:1 1 auto;min-height:0;max-height:none;overflow:auto;padding:4px;align-content:start}
#sc-download-fullscreen .sc-dl-card{padding:8px;gap:7px;border-radius:10px}
#sc-download-fullscreen .sc-dl-card img,#sc-download-fullscreen .sc-dl-card video{height:var(--sc-dl-thumb-height,122px)}
#sc-download-fullscreen .sc-dl-preview{height:var(--sc-dl-thumb-height,122px);flex:0 0 auto}
#sc-download-fullscreen .sc-dl-name{font-size:11px;max-height:3.9em}
#sc-download-fullscreen .sc-dl-select{font-size:12px}
#sc-download-fullscreen .sc-dl-card button{padding:8px 5px;font-size:11px}
.sc-dl-size-control{display:none;align-items:center;gap:8px;min-width:210px;padding:5px 9px;background:#171717;border:1px solid #444;border-radius:8px;color:#ddd;font-size:11px;font-weight:700}
.sc-dl-size-control input{width:clamp(85px,13vw,190px);accent-color:#3aff9d;cursor:pointer}
.sc-dl-size-value{min-width:36px;color:#3aff9d;text-align:right;font-variant-numeric:tabular-nums}
.sc-dl-attach-panel{display:none!important}
.sc-dl-fullscreen-panel{display:none!important}
.sc-dl-panel-view .sc-dl-fullscreen-panel{display:block!important}
.sc-dl-fullscreen-view .sc-dl-size-control{display:flex!important}
.sc-dl-fullscreen-view .sc-dl-attach-panel{display:block!important}
@media(max-width:700px){
 #sc-download-fullscreen{padding:7px;}
 #sc-download-fullscreen .sc-dl-search{min-width:100%;max-width:none;flex:1 1 100%;order:8;}
 #sc-download-fullscreen .sc-download-view{gap:8px}
 #sc-download-fullscreen .sc-dl-heading{font-size:15px;padding-bottom:7px}
 #sc-download-fullscreen .sc-dl-toolbar{gap:5px}
 #sc-download-fullscreen .sc-dl-toolbar button,#sc-download-fullscreen .sc-dl-toolbar select{min-height:32px;padding:6px 7px;font-size:10px}
 #sc-download-fullscreen .sc-dl-grid{gap:6px}
 .sc-dl-size-control{width:100%;min-width:0;flex:1 1 100%;justify-content:space-between;order:9}
 .sc-dl-size-control input{width:auto;flex:1 1 auto;min-width:80px}
}
@media(max-width:700px){
 #sc-zoom-arrow-left,#sc-zoom-arrow-right{width:36px;height:29px;padding-bottom:2px;font-size:27px;border-radius:8px}
 #sc-zoom-arrow-left{left:5px}
 #sc-zoom-arrow-right{right:5px}
 #sc-zoom-tools{top:52px;right:7px;width:min(43vw,175px);gap:5px}
 #sc-zoom-tools button,#sc-zoom-tools select{min-height:30px;height:auto;padding:6px 5px;font-size:10px;line-height:1.15;white-space:normal}
 #sc-counter{top:15px;font-size:13px}
}
.sc-gallery-post-target{outline:3px solid #3aff9d!important;outline-offset:4px!important}
.sc-script-info-font-button{flex:0 0 auto;min-height:34px;padding:8px 12px;background:#171717;border:1px solid #3b3b3b;border-radius:8px;color:#3aff9d;font:700 12px/1.1 system-ui,sans-serif;white-space:nowrap;cursor:pointer;transition:background .16s,border-color .16s}
.sc-script-info-font-button:hover{background:#114d2b;border-color:#3aff9d}
.sc-post-gallery-actions{display:flex;align-items:center;justify-content:space-between;gap:7px;clear:both;width:100%;margin:0 0 8px;padding:0}
.sc-post-gallery-button{display:inline-flex;align-items:center;justify-content:center;min-height:30px;padding:6px 11px;background:#1c1c1c;border:1px solid #3b3b3b;border-radius:7px;color:#3aff9d;font:700 11px/1.1 system-ui,sans-serif;cursor:pointer;transition:background .16s,border-color .16s}
.sc-post-gallery-button:hover{background:#114d2b;border-color:#3aff9d}
.sc-post-original-media-button{white-space:nowrap}
.sc-post-original-media-button:disabled{cursor:progress;opacity:.75}
@media(max-width:600px){.sc-post-gallery-actions{justify-content:flex-start}.sc-post-gallery-button{min-height:34px;padding:7px 12px}}
@media(max-width:700px){#sc-zoom-arrow-left,#sc-zoom-arrow-right{font-size:27px}}
#sc-script-info-overlay{position:fixed;inset:0;z-index:2147483700;display:none;flex-direction:column;width:100vw;height:100vh;height:100dvh;padding:clamp(12px,2.5vw,32px);overflow:hidden;box-sizing:border-box;background:rgba(7,7,7,.99);color:#e6e6e6;font:400 14px/1.55 system-ui,sans-serif;--sc-info-font-scale:1;font-size:calc(14px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-title{font-size:calc(26px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-close{font-size:calc(12px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-meta-label{font-size:calc(10px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-meta-value{font-size:calc(13px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description{font-size:calc(14px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description h2{font-size:calc(20px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description h3{font-size:calc(16px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description h4{font-size:calc(13px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-font-button{font-size:calc(12px * var(--sc-info-font-scale,1))}
.sc-gallery-file-overlay .sc-gallery-file-name{position:relative!important;inset:auto!important;display:block!important;align-items:initial!important;justify-content:initial!important;text-align:center!important;padding:3px 6px!important;font-size:14px!important;font-weight:900!important;line-height:1.1!important;letter-spacing:.35px!important;color:#fff!important;text-shadow:0 2px 5px #000,0 0 3px #000!important;background:rgba(0,0,0,.78)!important;pointer-events:none!important}
.sc-panel-footer{display:flex;align-items:stretch;justify-content:space-between;gap:6px;width:100%;min-width:0;flex-wrap:nowrap}
#sc-controls .sc-panel-footer>*{box-sizing:border-box;width:0!important;min-width:0!important;max-width:none!important;min-height:30px!important;height:30px!important;max-height:30px!important;padding:4px 3px!important;margin:0!important;align-self:stretch;flex:1 1 0!important;display:flex;align-items:center;justify-content:center;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d!important;font:700 10px/1.1 system-ui,sans-serif!important;text-align:center;white-space:normal!important;overflow-wrap:anywhere;cursor:pointer;transition:background .16s,border-color .16s}
.sc-panel-footer>*:hover,.sc-panel-footer>*:focus-visible{background:#114d2b;border-color:#3aff9d;outline:none}
.sc-panel-footer>*:disabled{opacity:.6;cursor:wait}
.sc-panel-footer .sc-refresh-images-button{width:0!important;min-width:0!important;min-height:30px;height:30px;padding:4px 3px;flex:1 1 0!important;white-space:normal;overflow-wrap:anywhere}
.sc-refresh-images-button{min-height:28px;padding:6px 11px;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d;font:700 11px/1.1 system-ui,sans-serif;white-space:nowrap;cursor:pointer;transition:background .16s,border-color .16s}
.sc-refresh-images-button:hover,.sc-refresh-images-button:focus-visible{background:#114d2b;border-color:#3aff9d;outline:none}
.sc-refresh-images-button:disabled{opacity:.6;cursor:wait}
/* Script Info controls reflow instead of overflowing as the Font Size label grows. */
.sc-script-info-topbar{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;max-width:1100px;margin:0 auto 16px;padding-bottom:12px;border-bottom:1px solid #333;flex:0 0 auto;flex-wrap:wrap;align-items:flex-start}
.sc-script-info-title{margin:0;color:#3aff9d;font-size:clamp(20px,3vw,28px);font-weight:800;line-height:1.2;flex:1 1 100%;min-width:0}
.sc-script-info-actions{align-items:center;justify-content:flex-end;flex:0 0 auto;display:flex;width:100%;max-width:100%;flex:1 1 100%;flex-wrap:wrap;align-items:stretch;justify-content:flex-start;gap:7px;min-width:0}
.sc-script-info-actions>button{flex:1 1 128px;min-width:0;max-width:100%;min-height:34px;white-space:normal;overflow-wrap:anywhere;line-height:1.2;text-align:center}
.sc-script-info-actions .sc-script-info-font-button{flex:1 1 155px;min-width:0;white-space:normal;overflow-wrap:anywhere}
.sc-script-info-actions .sc-script-info-close{flex:0 1 auto;min-width:70px}
@media(max-width:700px){.sc-script-info-actions{width:100%;flex:1 1 100%;gap:5px}.sc-script-info-actions>button{flex:1 1 105px;min-width:0;padding:6px 7px;font-size:10px}.sc-script-info-actions .sc-script-info-font-button{flex:1 1 135px}}
.sc-dl-failures{display:none;flex:0 0 auto;width:100%;max-height:140px;overflow:auto;padding:8px 10px;background:#211313;border:1px solid #713b3b;border-radius:8px;color:#ffb0b0;font-size:11px;line-height:1.4;scrollbar-width:thin}
.sc-dl-failures-title{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;color:#ff8888;font-weight:800}
.sc-dl-retry-all{flex:0 0 auto;padding:5px 9px!important;background:#163323!important;border:1px solid #31895b!important;border-radius:6px!important;color:#a8ffc9!important;font:800 10px/1.1 system-ui,sans-serif!important;cursor:pointer}
.sc-dl-retry-all:hover{background:#205638!important;border-color:#3aff9d!important;color:#fff!important}
.sc-dl-retry-all:disabled{opacity:.5!important;cursor:wait!important}
.sc-dl-failure-item{margin:2px 0;overflow-wrap:anywhere}
.sc-dl-failure-actions{gap:5px;margin-top:5px;display:flex;flex-wrap:wrap;gap:6px;margin:5px 0 8px}
.sc-dl-failure-actions button{background:#202020;color:#3aff9d;border:1px solid #654040;padding:5px 7px;font:700 10px system-ui;padding:5px 8px;background:#171717;border:1px solid #713b3b;border-radius:6px;color:#ffb0b0;font:700 10px system-ui,sans-serif;cursor:pointer}
.sc-dl-failure-actions button:hover{background:#114d2b;border-color:#3aff9d;background:#351919;border-color:#ff8888;color:#fff}
.sc-dl-failure-actions button:disabled{opacity:.5;cursor:wait}
.sc-dl-failure-item a{display:inline-block;margin-left:5px;color:#8dffc4;text-decoration:underline;font-weight:800}
.sc-dl-failure-item a:hover{color:#fff}
.sc-dl-card-status{padding:4px 5px;border-radius:5px;background:#321818;color:#ff9999;font-size:10px;font-weight:800;line-height:1.3;overflow-wrap:anywhere}
.sc-dl-card-status[hidden]{display:none!important}
#sc-zoom-overlay.sc-gallery-file-view-open{padding-bottom:216px}
#sc-zoom-overlay.sc-gallery-file-view-open>img{max-height:calc(100vh - 236px)}
#sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native{height:calc(100vh - 236px);max-height:calc(100vh - 236px)}
#sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native video,
#sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native iframe{max-height:calc(100vh - 242px)}
#sc-gallery-file-view{position:fixed;left:14px;right:14px;bottom:58px;z-index:2147483668;display:none;flex-direction:column;gap:6px;max-height:140px;padding:7px 9px;background:rgba(15,15,15,.96);border:1px solid #3b3b3b;border-radius:10px;box-shadow:0 5px 18px rgba(0,0,0,.55);color:#e6e6e6}
#sc-gallery-file-view[hidden]{display:none!important}
.sc-gallery-file-view-heading{display:flex;align-items:center;justify-content:space-between;gap:8px;min-height:14px;color:#3aff9d;font:700 10px/1.2 system-ui,sans-serif}
.sc-gallery-file-view-hint{color:#999;font-weight:500}
.sc-gallery-file-items{display:flex;align-items:stretch;gap:7px;width:100%;min-height:0;overflow-x:auto;overflow-y:hidden;padding:1px 1px 5px;scrollbar-width:thin;overscroll-behavior-x:contain}
.sc-gallery-file-card{position:relative;flex:0 0 112px;min-width:0;display:flex;flex-direction:column;gap:3px;padding:4px;background:#1b1b1b;border:1px solid #3b3b3b;border-radius:7px;color:#ddd;text-align:left;cursor:pointer;overflow:hidden}
.sc-gallery-file-card:hover{background:#202820;border-color:#3aff9d}
.sc-gallery-file-card.active{border-color:#3aff9d;box-shadow:0 0 0 1px rgba(58,255,157,.28)}
.sc-gallery-file-number{text-align:center;font-size:11px;font-weight:800;color:#3aff9d;padding:2px 0 4px;display:block;width:100%;padding:0 2px;color:#aaa;font:800 9px/1.2 system-ui,sans-serif;text-align:left;font-variant-numeric:tabular-nums}
.sc-gallery-file-card.active .sc-gallery-file-number{color:#3aff9d}
.sc-gallery-file-preview{position:relative!important;overflow:hidden!important;position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:66px;flex:0 0 66px;overflow:hidden;background:#080808;border-radius:4px;color:#3aff9d;font:800 10px/1.2 system-ui,sans-serif}
.sc-gallery-file-preview img{object-fit:cover;display:block;width:100%;height:100%;object-fit:contain;background:#080808}
.sc-gallery-file-preview[data-no-preview="true"]::before{content:attr(data-type);position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#3aff9d;font:800 10px/1.2 system-ui,sans-serif}
.sc-gallery-file-overlay{position:absolute;inset:0;z-index:2;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;padding:5px;background:linear-gradient(transparent,rgba(0,0,0,.28));pointer-events:none}
.sc-gallery-file-name{position:relative;display:block;max-width:100%;padding:3px 6px;background:rgba(0,0,0,.78);border:1px solid rgba(58,255,157,.35);border-radius:4px;color:#fff;font:900 14px/1.1 system-ui,sans-serif;text-align:center;text-shadow:0 2px 5px #000;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.sc-gallery-file-type{display:block;max-width:100%;padding:2px 7px;background:rgba(0,0,0,.8);border:1px solid rgba(58,255,157,.45);border-radius:4px;color:#3aff9d;font:800 10px/1.1 system-ui,sans-serif;text-align:center;letter-spacing:.3px}
.sc-gallery-file-card.active .sc-gallery-file-name{color:#3aff9d;border-color:#3aff9d}
.sc-gallery-file-view-button{order:0}
@media(max-width:700px){
 #sc-zoom-overlay.sc-gallery-file-view-open{padding-bottom:184px}
 #sc-zoom-overlay.sc-gallery-file-view-open>img{max-height:calc(100vh - 204px)}
 #sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native{height:calc(100vh - 204px);max-height:calc(100vh - 204px)}
 #sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native video,
 #sc-zoom-overlay.sc-gallery-file-view-open .sc-gallery-native iframe{max-height:calc(100vh - 210px)}
 #sc-gallery-file-view{left:7px;right:7px;bottom:52px;max-height:120px;padding:6px;gap:5px}
 .sc-gallery-file-card{flex-basis:88px;padding:3px;gap:2px}
 .sc-gallery-file-number{font-size:8px}
 .sc-gallery-file-preview{height:52px;flex-basis:52px}
 .sc-gallery-file-name{font-size:7px}
}

`;

		style.textContent += '\n#sc-zoom-overlay.sc-gallery-file-view-open{padding-bottom:0!important}\n';
		// The media is contained in its own clipped stage. The stage's reserved edges
		// remain clear of the left/right arrows, top buttons, right-side tool stack,
		// and bottom controls even while users zoom or pan the media.
		style.textContent += '\n#sc-gallery-stage{position:absolute!important;top:66px!important;right:230px!important;bottom:62px!important;left:62px!important;display:flex;align-items:center;justify-content:center;box-sizing:border-box!important;overflow:hidden!important;contain:layout paint;z-index:1}\n#sc-gallery-stage>img{display:block;max-width:100%!important;max-height:100%!important;width:auto;height:auto;object-fit:contain;flex:0 1 auto}\n#sc-gallery-stage>.sc-gallery-native{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;max-width:none!important;max-height:none!important;box-sizing:border-box!important}\n#sc-gallery-stage .sc-gallery-native video{max-width:100%!important;max-height:100%!important;object-fit:contain}\n#sc-gallery-stage .sc-gallery-native iframe{width:100%!important;height:100%!important;max-width:100%!important;max-height:100%!important}\n@media(max-width:700px){#sc-gallery-stage{top:58px!important;right:calc(min(43vw,175px) + 23px)!important;bottom:58px!important;left:54px!important}}\n';

		// The stage shows a neutral spinner while an original image is still loading,
		// so the low-resolution thumbnail never flashes before the full-size file.
		style.textContent += '\n#sc-gallery-loading{position:absolute;inset:0;z-index:3;display:none;align-items:center;justify-content:center;pointer-events:none}\n#sc-gallery-loading::after{content:"";width:36px;height:36px;border:3px solid rgba(58,255,157,.25);border-top-color:#3aff9d;border-radius:50%;animation:sc-gallery-loading-spin .8s linear infinite}\n@keyframes sc-gallery-loading-spin{to{transform:rotate(360deg)}}\n';
		// Keep gallery media inside the unobstructed viewing area. The file strip
		// occupies the lower edge of the viewport, so increase the stage's bottom
		// inset while it is visible; overflow clipping also contains zoomed/panned media.
		style.textContent += '\n#sc-gallery-stage{overflow:hidden!important;clip-path:inset(0)!important}\n#sc-zoom-overlay.sc-gallery-file-view-open #sc-gallery-stage{bottom:216px!important}\n@media(max-width:700px){#sc-zoom-overlay.sc-gallery-file-view-open #sc-gallery-stage{bottom:184px!important}}\n';
		// Hide secondary gallery controls while preserving the controls users still
		// need in compact mode.
		style.textContent += '\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-close-zoom-btn{display:block!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-arrow-left,.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-arrow-right{display:flex!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-counter{display:block!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-gallery-file-view{display:none!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-info{display:none!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-info-show{display:flex!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden.sc-gallery-info-visible-while-hidden #sc-zoom-info{display:block!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden.sc-gallery-info-visible-while-hidden #sc-zoom-info-show{display:none!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-gallery-stage{top:0px!important;right:0px!important;bottom:0px!important;left:0px!important}\n'+
			'@media(max-width:700px){.sc-gallery-open.sc-gallery-ui-hidden #sc-gallery-stage{top:0px!important;right:0px!important;bottom:0px!important;left:0px!important}}\n';

		document.documentElement.appendChild(style);

		/* ------------------------------ PANEL ------------------------------ */

		const panel=document.createElement('div');
		panel.className='sc-panel';
		panel.id='sc-controls';
		panel.style.display='none';

		const header=document.createElement('div');
		header.className='sc-header';

		const title=document.createElement('span');
		title.className='sc-title';
		title.textContent=A;
		header.appendChild(title);

		const preloadStatus=document.createElement('div');
		preloadStatus.className='sc-preload-status';
		preloadStatus.setAttribute('aria-live','polite');

		const preloadStatusHead=document.createElement('div');
		preloadStatusHead.className='sc-preload-status-head';

		const preloadStatusTitle=document.createElement('span');
		const preloadStatusPercent=document.createElement('span');
		preloadStatusHead.append(preloadStatusTitle,preloadStatusPercent);

		const preloadStatusTrack=document.createElement('div');
		preloadStatusTrack.className='sc-preload-status-track';

		const preloadStatusFill=document.createElement('div');
		preloadStatusFill.className='sc-preload-status-fill';
		preloadStatusTrack.appendChild(preloadStatusFill);

		const preloadStatusDetail=document.createElement('div');
		preloadStatusDetail.className='sc-preload-status-detail';

		preloadStatus.append(preloadStatusHead,preloadStatusTrack,preloadStatusDetail);

		const content=document.createElement('div');
		content.className='sc-content';

		panel.append(header,preloadStatus,content);
		document.documentElement.appendChild(panel);

		const hideButton=document.createElement('div');
		hideButton.className='sc-header-btn';
		hideButton.textContent='Hide';
		header.appendChild(hideButton);

		const showMediaPanelButton=document.createElement('div');
		showMediaPanelButton.className='sc-show-media';
		showMediaPanelButton.textContent='Show Media Assistant Panel';
		document.documentElement.appendChild(showMediaPanelButton);


		// Keep the user's normal panel geometry stable while temporary overlays or
		// attached tools replace the panel's regular content.
		const capturePanelGeometry=()=>{
			const rect=panel.getBoundingClientRect();
			return{
				left:Math.round(rect.left)+'px',
				top:Math.round(rect.top)+'px',
				width:Math.round(rect.width)+'px',
				height:Math.round(rect.height)+'px'
			};
		};
		const restorePanelGeometry=(snapshot,{preservePosition=false}={})=>{
			if(!snapshot)return;
			const currentLeft=num(panel.style.left);
			const currentTop=num(panel.style.top);
			const left=preservePosition&&Number.isFinite(currentLeft)?currentLeft:num(snapshot.left);
			const top=preservePosition&&Number.isFinite(currentTop)?currentTop:num(snapshot.top);
			const width=clamp(num(snapshot.width)||PW,230,viewportWidth());
			const height=clamp(num(snapshot.height)||430,150,viewportHeight());
			panel.style.width=width+'px';
			panel.style.height=height+'px';
			panel.style.left=clamp(left,0,Math.max(0,innerWidth-width))+'px';
			panel.style.top=clamp(top,0,Math.max(0,innerHeight-height))+'px';
			updatePanelScale();
		};

		/* PANEL SIZE */

		const updatePanelScale=()=>{
			if(!panelHidden){
				panel.style.setProperty('--sc-scale',clamp(panel.getBoundingClientRect().width/PW,.75,2).toFixed(3));
			}
		};

		const restoreSavedPanel=()=>{

			// Refresh from persistent storage every time we restore. This matters when
			// the browser brings a thread back from the back/forward cache.
			savedPanel=readSavedPanel();

			const w=clamp(num(savedPanel.width)||PW,230,viewportWidth());
			const rawHeight=num(savedPanel.height);
			const h=rawHeight>=150?clamp(rawHeight,150,viewportHeight()):0;
			const rawLeft=savedPanel.left!==undefined?num(savedPanel.left):PL;
			const rawTop=savedPanel.top!==undefined?num(savedPanel.top):PT;
			const left=clamp(rawLeft,0,Math.max(0,innerWidth-w));
			const top=clamp(rawTop,0,Math.max(0,innerHeight-(h||150)));

			panel.style.width=w+'px';
			panel.style.height=h?h+'px':'auto';
			panel.style.left=left+'px';
			panel.style.top=top+'px';
		};

		const savePanel=()=>{
			if(resettingAllSettings||panelGeometryLocked||panelHidden||!panel.isConnected)return;

			const rect=panel.getBoundingClientRect();
			if(rect.width<1||rect.height<1)return;

			const state={
				top:Math.round(rect.top)+'px',
				left:Math.round(rect.left)+'px',
				width:Math.round(rect.width)+'px',
				height:Math.round(rect.height)+'px',
				savedAt:Date.now()
			};

			savedPanel=state;
			try{setStoredValue(PANEL_STORAGE_KEY,state);}catch(error){
				console.warn('[SimpCity Media Assistant] Could not save panel settings to userscript storage:',error);
			}
			try{setScriptLocalItem(PANEL_LOCAL_STORAGE_KEY,JSON.stringify(state));}catch(error){
				console.warn('[SimpCity Media Assistant] Could not save panel settings to local storage:',error);
			}
		};

		const fitDesktopPanel=()=>{
			if(panelHidden||panelGeometryLocked)return;
			requestAnimationFrame(()=>{
				panel.style.height='auto';
				panel.style.height=clamp(panel.scrollHeight,150,viewportHeight())+'px';
				panel.style.overflow='hidden';
				updatePanelScale();
				savePanel();
			});
		};

		/* PANEL DRAG */

		// 		let panelDragging=false,panelDragX=0,panelDragY=0,panelDragPointerId=null;

		// 		const canDragPanel=()=>
		// 		!panelHidden&&
		// 			  !galleryOpen&&
		// 			  !downloadFullscreenActive;

		// 		// The title remains visible while the download library is attached, so it can
		// 		// continue to act as the panel's drag handle.
		// 		title.addEventListener('pointerdown',e=>{
		// 			if(e.button!==0||!canDragPanel())return;
		// 			panelDragging=true;
		// 			panelDragPointerId=e.pointerId;
		// 			const rect=panel.getBoundingClientRect();
		// 			panelDragX=e.clientX-rect.left;
		// 			panelDragY=e.clientY-rect.top;
		// 			document.body.style.userSelect='none';
		// 			try{title.setPointerCapture(e.pointerId);}catch{}
		// 			e.preventDefault();
		// 		});

		// 		document.addEventListener('pointermove',e=>{
		// 			if(!panelDragging||e.pointerId!==panelDragPointerId)return;
		// 			const maxLeft=Math.max(0,innerWidth-panel.offsetWidth);
		// 			const maxTop=Math.max(0,innerHeight-panel.offsetHeight);
		// 			panel.style.left=clamp(e.clientX-panelDragX,0,maxLeft)+'px';
		// 			panel.style.top=clamp(e.clientY-panelDragY,0,maxTop)+'px';
		// 		});

		// 		const finishPanelDrag=e=>{
		// 			if(!panelDragging)return;
		// 			if(e&&panelDragPointerId!==null&&e.pointerId!==undefined&&e.pointerId!==panelDragPointerId)return;
		// 			panelDragging=false;
		// 			panelDragPointerId=null;
		// 			document.body.style.userSelect='';
		// 			savePanel();
		// 		};

		// 		document.addEventListener('pointerup',finishPanelDrag);
		// 		document.addEventListener('pointercancel',finishPanelDrag);

		/* ------------------------------ BUTTON HELPERS ------------------------------ */

		const makeButton=(label,action,cls='sc-btn')=>{
			const b=document.createElement('div');
			b.className=cls;
			b.textContent=label;
			b.addEventListener('click',e=>{
				e.preventDefault();
				e.stopPropagation();
				if(!loading)action();
			});
			return b;
		};

		/* ------------------------------ MORE CONTROLS ------------------------------ */

		const fontSizeCycleValues=[50,75,100,125,150,175,200];
		const scriptInfoFontButtons=[];
		const applyScriptInfoFontScale=value=>{
			scriptInfoFontScale=clamp(Number(value)||100,50,200);
			const cssScale=(scriptInfoFontScale/100).toFixed(2);
			[scriptInfoOverlay].forEach(page=>{
				if(page)page.style.setProperty('--sc-info-font-scale',cssScale);
			});
			scriptInfoFontButtons.forEach(button=>{
				button.textContent='Font Size: '+scriptInfoFontScale+'%';
				button.setAttribute('aria-label','Change Script Info font size; current size '+scriptInfoFontScale+'%');
			});
			try{setStoredValue('scriptInfoFontScale',scriptInfoFontScale);}catch(error){
				console.warn('[SimpCity Media Assistant] Could not save Script Info font size:',error);
			}
		};

		const createScriptInfoFontButton=()=>{
			const button=document.createElement('button');
			button.type='button';
			button.className='sc-script-info-font-button';
			button.setAttribute('aria-label','Change Script Info font size from 50% to 200%');
			button.title='Click to cycle through 50%, 75%, 100%, 125%, 150%, 175%, and 200%';
			button.textContent='Font Size: '+scriptInfoFontScale+'%';
			button.addEventListener('click',()=>{
				const next=fontSizeCycleValues.find(value=>value>scriptInfoFontScale)??fontSizeCycleValues[0];
				applyScriptInfoFontScale(next);
			});
			scriptInfoFontButtons.push(button);
			return button;
		};
		const fontSizeCycleButton=createScriptInfoFontButton();



		const scrollTopButton=makeButton('Scroll To Top',()=>{
			scrollTo({top:0,behavior:'smooth'});
		});

		const scrollBottomButton=makeButton('Scroll To Bottom',()=>{
			scrollTo({top:document.body.scrollHeight,behavior:'smooth'});
		});


		/* ------------------------------ DOWNLOAD MENU ------------------------------ */

		const downloadView=document.createElement('div');
		downloadView.className='sc-download-view';

		const downloadHeading=document.createElement('div');
		downloadHeading.className='sc-dl-heading';

		const downloadHeadingTitle=document.createElement('span');
		downloadHeadingTitle.textContent='Download Menu';

		const downloadHeadingCount=document.createElement('span');
		downloadHeadingCount.textContent='0 Media';

		downloadHeading.append(downloadHeadingTitle,downloadHeadingCount);

		const downloadToolbar=document.createElement('div');
		downloadToolbar.className='sc-dl-toolbar';

		const downloadBackButton=document.createElement('button');
		downloadBackButton.textContent='Back To controls';

		const fullscreenPanelButton=document.createElement('button');
		fullscreenPanelButton.className='sc-dl-fullscreen-panel';
		fullscreenPanelButton.type='button';
		fullscreenPanelButton.textContent='Fullscreen Panel';

		const refreshDownloadButton=document.createElement('button');
		refreshDownloadButton.textContent='Refresh Images';

		const selectAllButton=document.createElement('button');
		selectAllButton.textContent='Select All';

		const clearSelectionButton=document.createElement('button');
		clearSelectionButton.textContent='Clear Selection';

		const downloadFilter=document.createElement('select');
		downloadFilter.className='sc-dl-filter';
		[['all','All Media'],['image','Images'],['video','Videos'],['gif','GIFs']].forEach(([value,label])=>{
			const option=document.createElement('option');
			option.value=value; option.textContent=label; downloadFilter.appendChild(option);
		});

		const downloadSearch=document.createElement('input');
		downloadSearch.className='sc-dl-search';
		downloadSearch.type='search';
		downloadSearch.placeholder='Search files...';
		downloadSearch.setAttribute('aria-label','Search files in fullscreen download menu');
		downloadSearch.autocomplete='off';

		const downloadSelectedButton=document.createElement('button');
		downloadSelectedButton.textContent='Download Selected';

		const stopDownloadsButton=document.createElement('button');
		stopDownloadsButton.textContent='Stop Downloads';
		stopDownloadsButton.disabled=true;

		const downloadSizeControl=document.createElement('label');
		downloadSizeControl.className='sc-dl-size-control';
		const downloadSizeLabel=document.createElement('span');
		downloadSizeLabel.textContent='Thumbnail Size';
		const downloadSizeSlider=document.createElement('input');
		downloadSizeSlider.type='range';
		downloadSizeSlider.min='100';
		downloadSizeSlider.max='420';
		downloadSizeSlider.step='20';
		downloadSizeSlider.value=String(downloadThumbnailSize);
		downloadSizeSlider.setAttribute('aria-label','Thumbnail Size');
		const downloadSizeValue=document.createElement('output');
		downloadSizeValue.className='sc-dl-size-value';
		downloadSizeControl.append(downloadSizeLabel,downloadSizeSlider,downloadSizeValue);

		const attachDownloadToPanelButton=document.createElement('button');
		attachDownloadToPanelButton.className='sc-dl-attach-panel';
		attachDownloadToPanelButton.type='button';
		attachDownloadToPanelButton.textContent='Attach To Panel';
		attachDownloadToPanelButton.setAttribute('aria-label','Attach the download menu to the floating panel');
		attachDownloadToPanelButton.title='Move the download menu into the floating panel';

		downloadToolbar.append(
			downloadBackButton,
			fullscreenPanelButton,
			refreshDownloadButton,
			downloadFilter,
			downloadSearch,
			selectAllButton,
			clearSelectionButton,
			downloadSelectedButton,
			stopDownloadsButton,
			downloadSizeControl,
			attachDownloadToPanelButton
		);

		const downloadProgress=document.createElement('div');
		downloadProgress.className='sc-dl-progress';
		downloadProgress.textContent='Select images to download.';

		const downloadFailureList=document.createElement('div');
		downloadFailureList.className='sc-dl-failures';
		downloadFailureList.setAttribute('aria-live','polite');

		const downloadFailureHeading=document.createElement('div');
		downloadFailureHeading.className='sc-dl-failures-title';
		const downloadFailureTitle=document.createElement('span');
		const retryAllFailedButton=document.createElement('button');
		retryAllFailedButton.type='button';
		retryAllFailedButton.className='sc-dl-retry-all';
		retryAllFailedButton.textContent='Retry All';
		retryAllFailedButton.title='Retry every failed download still available on this thread';
		retryAllFailedButton.setAttribute('aria-label','Retry all failed downloads');
		downloadFailureHeading.append(downloadFailureTitle,retryAllFailedButton);

		const downloadGrid=document.createElement('div');
		downloadGrid.className='sc-dl-grid';

		downloadView.append(
			downloadHeading,
			downloadToolbar,
			downloadProgress,
			downloadFailureList,
			downloadGrid
		);

		const downloadFullscreen=document.createElement('div');
		downloadFullscreen.id='sc-download-fullscreen';
		downloadFullscreen.setAttribute('role','dialog');
		downloadFullscreen.setAttribute('aria-label','Fullscreen download gallery');
		downloadFullscreen.setAttribute('aria-modal','true');
		document.documentElement.appendChild(downloadFullscreen);

		const applyDownloadThumbnailSize=()=>{
			downloadThumbnailSize=clamp(Number(downloadSizeSlider.value)||180,100,420);
			downloadSizeSlider.value=String(downloadThumbnailSize);
			downloadSizeValue.textContent=downloadThumbnailSize+'px';
			downloadGrid.style.setProperty('--sc-dl-card-width',downloadThumbnailSize+'px');
			downloadGrid.style.setProperty('--sc-dl-thumb-height',clamp(Math.round(downloadThumbnailSize*0.68),80,286)+'px');
			try{setStoredValue('downloadThumbnailSize',downloadThumbnailSize);}catch{}
		};
		applyDownloadThumbnailSize();

		downloadSizeSlider.addEventListener('input',applyDownloadThumbnailSize);
		downloadSizeSlider.addEventListener('change',applyDownloadThumbnailSize);

		const updateDownloadSelection=()=>{
			downloadHeadingCount.textContent=
				`${downloadItems.length} Media · ${downloadSelected.size} Selected`;

			downloadSelectedButton.disabled=!downloadSelected.size||downloadRunning;

			downloadGrid.querySelectorAll('.sc-dl-card').forEach(card=>{
				card.classList.toggle(
					'selected',
					!!card.querySelector('input')?.checked
				);
			});
		};

		const getYouTubeVideoId=value=>{
			if(!value)return'';
			try{
				const url=new URL(String(value).trim(),location.href);
				const host=url.hostname.toLowerCase().replace(/^www\./,'');
				let id='';
				if(host==='youtu.be')id=url.pathname.split('/').filter(Boolean)[0]||'';
				else if(host==='youtube.com'||host.endsWith('.youtube.com')||host==='youtube-nocookie.com'||host.endsWith('.youtube-nocookie.com')){
					id=url.searchParams.get('v')||((url.pathname.match(/^\/(?:embed|shorts|live|v)\/([^/?#]+)/i)||[])[1]||'');
				}else if(host==='i.ytimg.com'||host.endsWith('.ytimg.com')){
					id=(url.pathname.match(/\/vi(?:_webp|_webm)?\/([A-Za-z0-9_-]{6,})\//i)||[])[1]||'';
				}
				return /^[A-Za-z0-9_-]{6,20}$/.test(id)?id:'';
			}catch{return'';}
		};

		// Return canonical YouTube page details when a thread item is a YouTube link
		// or embed. These details are also used by Open Original Media; downloading is
		// intentionally reported as unsupported with a clear YouTube-specific reason.
		const getYouTubeVideoInfo=item=>{
			if(!item)return null;
			const media=item._generatedVideo||item.el;
			const candidates=[];
			const add=value=>{if(value&&!candidates.includes(String(value)))candidates.push(String(value));};
			try{add(getMediaSource(media));}catch{}
			try{getMediaSourceCandidates(item).forEach(add);}catch{}
			if(media instanceof Element){
				add(media.getAttribute('title'));
				const link=media.matches('a[href]')?media:media.closest('a[href]');
				if(link)add(link.href||link.getAttribute('href'));
			}
			for(const candidate of candidates){
				const id=getYouTubeVideoId(candidate);
				if(id)return{id,url:'https://www.youtube.com/watch?v='+encodeURIComponent(id)};
			}
			return null;
		};

		const isYouTubeMediaItem=item=>!!getYouTubeVideoInfo(item);

		const downloadItemType=item=>item.kind==='image'?(isGifImageItem(item)?'GIF':'Image'):item.kind==='redgifs'?'GIF':isYouTubeMediaItem(item)?'YouTube Video':'Video';
		const downloadItemCategory=item=>item.kind==='image'?(isGifImageItem(item)?'gif':'image'):item.kind==='redgifs'?'gif':/(?:\.gifv?)(?:$|[?#])/i.test(getMediaSource(item?._generatedVideo||item?.el)||'')?'gif':'video';
		const applyDownloadFilter=()=>{
			const filter=downloadFilter.value||'all';
			const query=String(downloadSearch.value||'').trim().toLocaleLowerCase();
			downloadGrid.querySelectorAll('.sc-dl-card').forEach(card=>{
				const typeMatches=filter==='all'||card.dataset.mediaType===filter;
				const searchMatches=!query||(card.dataset.searchText||'').includes(query);
				card.hidden=!(typeMatches&&searchMatches);
			});
			updateDownloadSelection();
		};

		const existingMediaPreviewCache=new WeakMap();
		const normalizeExistingPreviewUrl=value=>{
			if(!value)return'';
			const raw=String(value).trim().replace(/^url\([\"']?|[\"']?\)$/g,'');
			if(!raw)return'';
			try{
				const url=new URL(raw,location.href);
				if(!['http:','https:','blob:','data:'].includes(url.protocol))return'';
				if(/^https?:$/.test(url.protocol)&&/\.(?:mp4|webm|mov|m4v|m3u8)(?:$|[?#])/i.test(url.href))return'';
				return url.href;
			}catch{return'';}
		};
		const getImageElementPreview=image=>{
			if(!(image instanceof Element)||image.tagName!=='IMG')return'';
			const values=[image.currentSrc,image.getAttribute('src'),image.getAttribute('data-src'),image.getAttribute('data-original'),image.getAttribute('data-lazy-src'),image.getAttribute('data-url'),image.getAttribute('data-image'),image.getAttribute('data-thumb'),image.getAttribute('data-thumbnail')];
			const srcset=image.getAttribute('srcset')||image.getAttribute('data-srcset')||'';
			if(srcset){const first=srcset.split(',')[0]?.trim().split(/\s+/)[0];if(first)values.unshift(first);}
			for(const value of values){const normalized=normalizeExistingPreviewUrl(value);if(normalized)return normalized;}
			return'';
		};
		const getNodePreviewAttribute=node=>{
			if(!(node instanceof Element))return'';
			if(node.tagName==='IMG')return getImageElementPreview(node);
			const attributes=['poster','data-poster','data-poster-src','data-preview','data-preview-src','data-preview-url','data-thumbnail','data-thumbnail-src','data-thumbnail-url','data-thumb','data-thumb-src','data-thumb-url','data-poster-url','data-cover','data-cover-url','data-image-preview','data-preview-image','data-image','data-src','data-original','data-lazy-src'];
			for(const attribute of attributes){
				const normalized=normalizeExistingPreviewUrl(node.getAttribute(attribute));
				if(normalized&&!/\.(?:mp4|m4v|mov|webm|m3u8)(?:$|[?#])/i.test(normalized))return normalized;
			}
			if(node.tagName==='VIDEO'){
				const normalized=normalizeExistingPreviewUrl(node.poster||node.getAttribute('poster'));
				if(normalized)return normalized;
			}
			// Some thread themes use CSS background images instead of <img> previews.
			try{
				const background=getComputedStyle(node).backgroundImage||'';
				const match=background.match(/url\([\"']?(.*?)[\"']?\)/i);
				const normalized=normalizeExistingPreviewUrl(match?.[1]||'');
				if(normalized)return normalized;
			}catch{}
			return'';
		};
		const getPreviewFromContainer=(container,allowAnyImage=false)=>{
			if(!(container instanceof Element))return'';
			const direct=getNodePreviewAttribute(container);
			if(direct)return direct;
			const nestedVideos=container.querySelectorAll?.('video[poster],video[data-poster],video[data-preview]')||[];
			for(const video of nestedVideos){const value=getNodePreviewAttribute(video);if(value)return value;}
			const markedImages=container.querySelectorAll?.('img[data-preview],img[data-thumbnail],img[data-thumb],img[class*=\"preview\" i],img[class*=\"thumb\" i],img[class*=\"poster\" i]')||[];
			for(const image of markedImages){const value=getImageElementPreview(image);if(value)return value;}
			if(allowAnyImage){
				const images=container.querySelectorAll?.('img[src],img[data-src],img[data-original],img[data-lazy-src]')||[];
				for(const image of images){const value=getImageElementPreview(image);if(value)return value;}
			}
			return'';
		};
		const downloadItemPreview=item=>{
			if(!item)return'';
			const original=item.el instanceof Element?item.el:null;
			const cached=item._existingPreviewSource||item._rgMeta?.previewUrl||item._cyberdropDetails?.previewUrl||(original?existingMediaPreviewCache.get(original):'');
			if(cached)return cached;
			if(item.kind==='image')return getImageElementPreview(original)||'';
			if(item.kind==='redgifs'){
				const image=original?.matches?.('img')?original:original?.querySelector?.('img');
				return getImageElementPreview(image)||getNodePreviewAttribute(original)||getNodePreviewAttribute(item._rgVid)||item._rgMeta?.previewUrl||'';
			}
			// Turbo thumbnail URLs are not considered valid until an image response is
			// actually received. The asynchronous resolver below checks provider metadata
			// first and only then attempts the known CDN thumbnail endpoint.
			// Always inspect the source-page element first. The generated gallery video is
			// moved into the overlay and has no relationship to the original thumbnail.
			const directNodes=[original,item._generatedVideo,item._rgVid].filter(node=>node instanceof Element);
			for(const node of directNodes){const value=getNodePreviewAttribute(node);if(value)return value;}
			const media=original;
			if(!media)return'';
			const wrapperSelector='.bbMediaWrapper,.message-attachmentView,.message-attachment,.generic2wide-iframe-div';
			const wrapper=media.closest?.(wrapperSelector);
			if(wrapper){
				const value=getPreviewFromContainer(wrapper,true);
				if(value)return value;
			}
			if(media.tagName==='IFRAME'){
				// Same-origin embeds may expose their already-loaded player poster or
				// social preview metadata. Cross-origin access is blocked by the browser
				// and safely ignored here; no thumbnail is generated or fetched.
				try{
					const frameDoc=media.contentDocument;
					if(frameDoc){
						const frameVideo=frameDoc.querySelector('video[poster],video[data-poster],video[data-preview]');
						const videoPreview=getNodePreviewAttribute(frameVideo);
						if(videoPreview)return videoPreview;
						const metaImage=frameDoc.querySelector('meta[property=\"og:image\"],meta[name=\"twitter:image\"]');
						const metaPreview=normalizeExistingPreviewUrl(metaImage?.content||metaImage?.getAttribute('content'));
						if(metaPreview)return metaPreview;
						const frameImage=frameDoc.querySelector('img[data-preview],img[data-thumbnail],img[data-thumb],img[class*=\"preview\" i],img[class*=\"thumb\" i]');
						const imagePreview=getImageElementPreview(frameImage);
						if(imagePreview)return imagePreview;
					}
				}catch{}
			}
			// Some XenForo attachment previews are siblings of the player rather than
			// descendants of its media wrapper. Only inspect the immediate attachment
			// neighborhood, not the entire post (which could contain unrelated photos).
			const siblings=[media.previousElementSibling,media.nextElementSibling,media.parentElement?.previousElementSibling,media.parentElement?.nextElementSibling];
			for(const sibling of siblings){
				if(!(sibling instanceof Element))continue;
				const value=getPreviewFromContainer(sibling,sibling.matches('img')||/preview|thumb|poster|attachment|media/i.test(String(sibling.className||'')));
				if(value)return value;
			}
			let ancestor=media.parentElement;
			let depth=0;
			while(ancestor&&depth<5){
				const marked=ancestor.querySelectorAll?.('img[data-preview],img[data-thumbnail],img[data-thumb],img[class*="preview" i],img[class*="thumb" i],img[class*="poster" i],video[poster],video[data-poster]')||[];
				for(const candidate of marked){
					const value=candidate.tagName==='IMG'?getImageElementPreview(candidate):getNodePreviewAttribute(candidate);
					if(value)return value;
				}
				const directPreview=getNodePreviewAttribute(ancestor);
				if(directPreview)return directPreview;
				const images=[...(ancestor.querySelectorAll?.('img[src],img[data-src],img[data-original],img[data-lazy-src]')||[])];
				if(images.length===1){const value=getImageElementPreview(images[0]);if(value)return value;}
				ancestor=ancestor.parentElement;
				depth++;
			}
			// A few embeds carry the already-supplied preview URL as a query parameter.
			for(const node of [media,wrapper].filter(Boolean)){
				const source=node.getAttribute?.('src')||node.getAttribute?.('href')||'';
				try{
					const url=new URL(source,location.href);
					for(const key of ['poster','preview','thumbnail','thumb','image','cover']){
						const candidate=normalizeExistingPreviewUrl(url.searchParams.get(key));
						if(candidate)return candidate;
					}
				}catch{}
			}
			return'';
		};

		// Gather real media URLs only. Poster, thumbnail, preview, and CSS background
		// URLs are intentionally excluded so they cannot be mistaken for media files.
		const getMediaSourceCandidates=item=>{
			const values=[];
			const add=value=>{
				if(!value)return;
				const raw=String(value).trim();
				if(!raw||raw==='about:blank'||raw==='javascript:')return;
				try{
					const url=new URL(raw,location.href);
					if(/^https?:$/.test(url.protocol)&&!values.includes(url.href))values.push(url.href);
				}catch{}
			};
			const addNode=node=>{
				if(!(node instanceof Element))return;
				add(getMediaSource(node));
				['src','href','data-src','data-url','data-original','data-lazy-src','onclick'].forEach(attr=>add(node.getAttribute(attr)));
			};
			const media=item?._generatedVideo||item?.el;
			if(!(media instanceof Element))return values;
			addNode(media);
			addNode(media.closest?.('a[href]'));
			addNode(media.closest?.('[onclick]'));
			if(media.tagName==='VIDEO')media.querySelectorAll('source[src]').forEach(addNode);
			const localWrapper=media.closest?.('.bbMediaWrapper,.message-attachmentView,.message-attachment,.generic2wide-iframe-div');
			if(localWrapper){
				addNode(localWrapper);
				localWrapper.querySelectorAll?.('iframe[src],iframe[data-src],video[src],video source[src],a[href]').forEach(addNode);
				// If the player wrapper has a single associated provider file link, use it
				// as an additional provider hint without scanning unrelated post content.
				const siblingNodes=[localWrapper.previousElementSibling,localWrapper.nextElementSibling,media.previousElementSibling,media.nextElementSibling];
				for(const sibling of siblingNodes){
					if(sibling?.matches?.('a[href*="bunkr."],a[href*="turbo.cr/"],a[href*="turbo.co/"],a[href*="cyberdrop."]'))addNode(sibling);
					else if(sibling?.querySelector){
						const links=sibling.querySelectorAll('a[href*="bunkr."],a[href*="turbo.cr/"],a[href*="turbo.co/"],a[href*="cyberdrop."]');
						if(links.length===1)addNode(links[0]);
					}
				}
			}else{
				for(const sibling of [media.previousElementSibling,media.nextElementSibling]){
					if(sibling?.matches?.('a[href*="bunkr."],a[href*="turbo.cr/"],a[href*="turbo.co/"],a[href*="cyberdrop."]'))addNode(sibling);
				}
			}
			return values;
		};

		// The Download Menu may show a thumbnail that the source page already supplied
		// (an image element or native video poster). The script no longer fetches,
		// generates, or overlays thumbnails of its own.
		const fillDownloadPreview=(item,preview)=>{
			if(!preview?.isConnected)return;
			let currentUrl='';
			const show=url=>{
				if(!url||!preview.isConnected||url===currentUrl)return;
				currentUrl=url;
				const image=document.createElement('img');
				image.loading='eager';
				image.decoding='async';
				image.alt='';
				if(/cdn\.turbo\.cr\/thumbs\//i.test(url))image.referrerPolicy='no-referrer';
				image.onload=()=>{if(image.naturalWidth>0&&preview.isConnected&&currentUrl===url)preview.replaceChildren(image);};
				image.onerror=()=>{if(currentUrl===url)currentUrl='';};
				image.src=url;
				if(image.complete&&image.naturalWidth>0)preview.replaceChildren(image);
			};
			show(downloadItemPreview(item));
			resolveExistingProviderPreview(item).then(show).catch(error=>console.debug('[SimpCity Media Assistant] Provider preview lookup:',error?.message||error));
		};

		const downloadItemName=(item,index)=>{
			if(item.kind==='redgifs')return item.id+'.mp4';
			const youtube=getYouTubeVideoInfo(item);
			if(youtube)return 'YouTube Video ('+youtube.id+')';
			const src=item.kind==='image'?downloadItemPreview(item):getMediaSource(item.el);
			if(src){
				const name=filenameFromUrl(src);
				if(name!=='SimpCity-Image')return name;
			}
			return downloadItemType(item)+' '+(index+1);
		};

		const getDownloadFailureKey=item=>{
			if(!item)return'';
			const youtube=getYouTubeVideoInfo(item);
			if(youtube)return'youtube:'+youtube.id;
			if(item.kind==='redgifs'&&item.id)return'redgifs:'+String(item.id).toLowerCase();
			if(item.kind==='image'){
				const goonboxId=getGoonboxImageId(item.el);
				if(goonboxId)return'goonbox:'+goonboxId;
			}
			const candidates=[];
			const add=value=>{
				if(!value)return;
				const raw=String(value).trim();
				if(raw&&!candidates.includes(raw))candidates.push(raw);
			};
			try{getMediaSourceCandidates(item).forEach(add);}catch{}
			try{add(getMediaSource(item._generatedVideo||item.el));}catch{}
			if(item.kind==='image'){
				try{add(downloadItemPreview(item));}catch{}
			}
			const source=candidates.find(value=>value&&value!=='about:blank')||'';
			if(source){
				try{
					const url=new URL(source,location.href);
					return String(item.kind||'media')+':'+url.origin+url.pathname;
				}catch{return String(item.kind||'media')+':'+source;}
			}
			return String(item.kind||'media')+':'+downloadItemName(item,0);
		};

		const persistDownloadFailures=()=>{
			try{
				const records=[...downloadFailures.entries()].map(([key,failure])=>({
					key,
					name:String(failure.name||'Media file'),
					reason:String(failure.reason||'Download failed'),
					pageUrl:String(failure.pageUrl||''),
					platform:String(failure.platform||''),
					updatedAt:Number(failure.updatedAt)||Date.now()
				})).slice(-250);
				setStoredValue(DOWNLOAD_FAILURES_STORAGE_KEY,records);
			}catch(error){
				console.warn('[SimpCity Media Assistant] Could not persist download failures:',error);
			}
		};

		const findItemForDownloadFailure=(key,failure)=>{
			const current=downloadItems.find(item=>getDownloadFailureKey(item)===key);
			if(current){
				failure.item=current;
				return current;
			}
			if(failure?.item?.el?.isConnected||failure?.item?.postElement?.isConnected)return failure.item;
			return null;
		};

		const updateDownloadFailureDisplay=()=>{
			const failures=[...downloadFailures.entries()];
			downloadFailureList.replaceChildren();
			downloadFailureList.style.display=failures.length?'block':'none';
			if(failures.length){
				downloadFailureTitle.textContent=`Failed Downloads (${failures.length})`;
				const retryableCount=failures.reduce((count,[key,failure])=>count+(findItemForDownloadFailure(key,failure)?1:0),0);
				retryAllFailedButton.disabled=downloadRunning||retryableCount===0;
				retryAllFailedButton.title=retryableCount
					?`Retry all ${retryableCount} failed download${retryableCount===1?'':'s'} available on this thread`
				:'No failed media items are currently available to retry. Refresh the Download Menu first.';
				downloadFailureList.appendChild(downloadFailureHeading);
				failures.forEach(([failureKey,failure])=>{
					const row=document.createElement('div');
					row.className='sc-dl-failure-item';
					const message=document.createElement('span');
					message.textContent=failure.name+' — '+failure.reason;
					row.appendChild(message);
					if(failure.pageUrl){
						const link=document.createElement('a');
						link.href=failure.pageUrl;
						link.target='_blank';
						link.rel='noopener noreferrer';
						link.textContent='Open Turbo Download Page';
						row.appendChild(link);
					}
					const actions=document.createElement('div');
					actions.className='sc-dl-failure-actions';
					const failedItem=findItemForDownloadFailure(failureKey,failure);
					const retryButton=document.createElement('button');
					retryButton.type='button';
					retryButton.textContent='Retry';
					retryButton.disabled=!failedItem||downloadRunning;
					retryButton.title=failedItem?'Retry this download':'Refresh the Download Menu to restore this item before retrying';
					retryButton.addEventListener('click',e=>{
						e.preventDefault();e.stopPropagation();
						retryFailedDownload(failureKey,retryButton);
					});
					const goButton=document.createElement('button');
					goButton.type='button';
					goButton.textContent='Go To Post';
					goButton.disabled=!failedItem;
					goButton.addEventListener('click',e=>{
						e.preventDefault();e.stopPropagation();
						if(failedItem)goToPostForItem(failedItem);
					});
					const originalButton=document.createElement('button');
					originalButton.type='button';
					originalButton.textContent='Open Original Media';
					originalButton.disabled=!failedItem;
					originalButton.addEventListener('click',e=>{
						e.preventDefault();e.stopPropagation();
						if(failedItem)openOriginalMediaForItem(failedItem,originalButton);
					});
					actions.append(retryButton,goButton,originalButton);
					row.appendChild(actions);
					downloadFailureList.appendChild(row);
				});
			}
			downloadGrid.querySelectorAll('.sc-dl-card').forEach(card=>{
				const index=Number(card.dataset.downloadIndex);
				const item=downloadItems[index];
				const status=card.querySelector('.sc-dl-card-status');
				const button=card.querySelector('.sc-dl-card-download');
				const failure=item?downloadFailures.get(getDownloadFailureKey(item)):null;
				if(status){
					status.hidden=!failure;
					status.textContent=failure?'FAILED: '+failure.reason:'';
				}
				if(button&&!button.disabled)button.textContent=failure?'Retry':'Download';
			});
		};

		const recordDownloadFailure=(item,index,error)=>{
			const reason=String(error?.message||error||'Download failed');
			const mediaSource=getMediaSource(item?._generatedVideo||item?.el)||'';
			const turboSource=getTurboVideoId(mediaSource)?mediaSource:getMediaSourceCandidates(item).find(candidate=>getTurboVideoId(candidate))||'';
			const turboId=getTurboVideoId(turboSource);
			const youtube=getYouTubeVideoInfo(item);
			const goonboxId=item?.kind==='image'?getGoonboxImageId(item.el):'';
			const pageUrl=error?.turboDownloadPageUrl||item?._turboDownloadPageUrl||(turboId?'https://turbo.cr/d/'+encodeURIComponent(turboId):'');
			const key=getDownloadFailureKey(item);
			if(!key)return;
			downloadFailures.set(key,{
				key,
				item,
				name:downloadItemName(item,index),
				reason,
				pageUrl,
				platform:youtube?'YouTube':goonboxId?'Goonbox':error?.mediaPlatform||'',
				updatedAt:Date.now()
			});
			persistDownloadFailures();
			updateDownloadFailureDisplay();
		};

		const clearDownloadFailure=item=>{
			const key=getDownloadFailureKey(item);
			if(key&&downloadFailures.delete(key)){
				persistDownloadFailures();
				updateDownloadFailureDisplay();
			}
		};

		const retryFailedDownload=async(key,button)=>{
			if(downloadRunning)return;
			const failure=downloadFailures.get(key);
			const item=failure?findItemForDownloadFailure(key,failure):null;
			if(!item){
				alert('This media item is no longer available on the current page. Refresh the Download Menu and try again.');
				return;
			}
			const label=button.textContent;
			downloadRunning=true;
			button.disabled=true;
			button.textContent='Retrying...';
			updateDownloadFailureDisplay();
			updateDownloadSelection();
			try{
				const filename=await downloadOneMedia(item);
				clearDownloadFailure(item);
				downloadProgress.textContent='Downloaded: '+filename;
			}catch(error){
				recordDownloadFailure(item,Math.max(0,downloadItems.indexOf(item)),error);
				downloadProgress.textContent='Retry failed for '+downloadItemName(item,Math.max(0,downloadItems.indexOf(item)))+'. See Failed Downloads.';
				console.error('[SimpCity Media Assistant] Retry download:',error);
			}finally{
				downloadRunning=false;
				if(button.isConnected){button.disabled=false;button.textContent=label;}
				updateDownloadFailureDisplay();
				updateDownloadSelection();
			}
		};

		const retryAllFailedDownloads=async()=>{
			if(downloadRunning)return;
			const failedEntries=[...downloadFailures.entries()];
			const retryItems=failedEntries.map(([key,failure])=>({key,failure,item:findItemForDownloadFailure(key,failure)})).filter(entry=>entry.item);
			const unavailable=failedEntries.length-retryItems.length;
			if(!retryItems.length){
				downloadProgress.textContent=failedEntries.length
					?'None of the failed files are available on this page. Refresh the Download Menu and try again.'
				:'There are no failed downloads to retry.';
				return;
			}

			downloadRunning=true;
			downloadCancel=false;
			stopDownloadsButton.disabled=false;
			downloadSelectedButton.disabled=true;
			retryAllFailedButton.disabled=true;
			updateDownloadFailureDisplay();

			let nextIndex=0,completed=0,failed=0,active=0;
			const updateRetryProgress=()=>{
				const processed=completed+failed;
				downloadProgress.textContent=`Retrying Failed Downloads: ${processed}/${retryItems.length} processed · ${active} active · ${completed} Recovered · ${failed} Still Failed`;
			};
			const worker=async()=>{
				while(!downloadCancel){
					const index=nextIndex++;
					if(index>=retryItems.length)return;
					const {item}=retryItems[index];
					active++;
					updateRetryProgress();
					try{
						await downloadOneMedia(item);
						completed++;
						clearDownloadFailure(item);
					}catch(error){
						failed++;
						recordDownloadFailure(item,Math.max(0,downloadItems.indexOf(item)),error);
						console.error('[SimpCity Media Assistant] Retry all download:',error);
					}finally{
						active--;
						updateRetryProgress();
					}
				}
			};

			await Promise.all(Array.from({length:Math.min(DOWNLOAD_WORKERS,retryItems.length)},()=>worker()));
			const stopped=downloadCancel;
			const notAttempted=retryItems.length-completed-failed;
			downloadRunning=false;
			stopDownloadsButton.disabled=true;
			downloadProgress.textContent=stopped
				?`Retry stopped · ${completed} Recovered · ${failed} Still Failed · ${notAttempted} Not Retried${unavailable?' · '+unavailable+' Unavailable':''}`
			:`Retry finished · ${completed} Recovered · ${failed} Still Failed${unavailable?' · '+unavailable+' Unavailable':''}`;
			updateDownloadFailureDisplay();
			updateDownloadSelection();
		};

		retryAllFailedButton.addEventListener('click',e=>{
			e.preventDefault();e.stopPropagation();
			retryAllFailedDownloads();
		});

		// Clear the persisted failure list as soon as this tab leaves its current
		// thread (or leaves a thread page). Same-thread page/order changes keep it.
		const syncDownloadFailurePageScope=()=>{
			const nextScope=getDownloadFailureScope();
			if(nextScope===activeDownloadFailureScope)return;
			activeDownloadFailureScope=nextScope;
			downloadFailures.clear();
			try{setStoredValue(DOWNLOAD_FAILURES_STORAGE_KEY,[]);}catch{}
			try{setScriptSessionItem(DOWNLOAD_FAILURES_SCOPE_SESSION_KEY,nextScope);}catch{}
			updateDownloadFailureDisplay();
		};
		const wrapDownloadFailureHistoryMethod=method=>{
			const original=history[method];
			if(typeof original!=='function'||original.__scmaFailureScopeWrapped)return;
			const wrapped=function(...args){
				const result=original.apply(this,args);
				queueMicrotask(syncDownloadFailurePageScope);
				return result;
			};
			wrapped.__scmaFailureScopeWrapped=true;
			history[method]=wrapped;
		};
		wrapDownloadFailureHistoryMethod('pushState');
		wrapDownloadFailureHistoryMethod('replaceState');
		addEventListener('popstate',syncDownloadFailurePageScope);
		addEventListener('hashchange',syncDownloadFailurePageScope);
		addEventListener('pageshow',syncDownloadFailurePageScope);

		const renderDownloadItems=()=>{
			downloadGrid.innerHTML='';
			downloadSelected.clear();

			downloadItems=collectGalleryItems();
			// Preserve each media item's source post for the download-menu actions.
			downloadItems.forEach(item=>{
				item.postElement=item.postElement?.isConnected?item.postElement:findImagePost(item.el)||findImagePost(item._generatedVideo)||findImagePost(item._rgVid)||null;
			});

			if(!downloadItems.length){
				const empty=document.createElement('div');
				empty.className='sc-dl-empty';
				empty.textContent='No images or videos were found on this page.';
				downloadGrid.appendChild(empty);

				downloadProgress.textContent='No media available.';
				updateDownloadSelection();
				return;
			}

			const fragment=document.createDocumentFragment();

			downloadItems.forEach((item,index)=>{
				const card=document.createElement('div');
				card.className='sc-dl-card';
				card.dataset.mediaType=downloadItemCategory(item);
				card.dataset.downloadIndex=String(index);
				card.dataset.searchText=[downloadItemName(item,index),downloadItemType(item),downloadItemCategory(item)].join(' ').toLocaleLowerCase();

				const preview=document.createElement('div');
				preview.className='sc-dl-preview';
				const placeholder=document.createElement('div');
				placeholder.className='sc-dl-placeholder';
				placeholder.textContent=downloadItemType(item);
				preview.appendChild(placeholder);

				const typeBadge=document.createElement('div');
				typeBadge.className='sc-dl-type sc-dl-type-'+downloadItemCategory(item);
				typeBadge.textContent=downloadItemType(item).toUpperCase();

				const checkboxLabel=document.createElement('label');
				checkboxLabel.className='sc-dl-select';

				const checkbox=document.createElement('input');
				checkbox.type='checkbox';
				checkbox.addEventListener('change',()=>{
					if(checkbox.checked)downloadSelected.add(item);
					else downloadSelected.delete(item);
					updateDownloadSelection();
				});

				const label=document.createElement('span');
				label.textContent='Select';
				checkboxLabel.append(checkbox,label);

				const name=document.createElement('div');
				name.className='sc-dl-name';
				name.textContent=downloadItemName(item,index);

				const status=document.createElement('div');
				status.className='sc-dl-card-status';
				status.hidden=true;

				const controlsButton=document.createElement('button');
				controlsButton.type='button';
				controlsButton.className='sc-dl-card-controls';
				controlsButton.textContent='Controls';
				controlsButton.setAttribute('aria-expanded','false');
				controlsButton.title='Show actions for this media item';

				const actions=document.createElement('div');
				actions.className='sc-dl-card-actions';
				actions.hidden=true;

				controlsButton.addEventListener('click',e=>{
					e.preventDefault();e.stopPropagation();
					actions.hidden=!actions.hidden;
					controlsButton.setAttribute('aria-expanded',String(!actions.hidden));
				});

				const goToPostCardButton=document.createElement('button');
				goToPostCardButton.type='button';
				goToPostCardButton.textContent='Go To Post';
				goToPostCardButton.addEventListener('click',e=>{
					e.preventDefault();e.stopPropagation();
					goToPostForItem(item);
				});

				const openOriginalCardButton=document.createElement('button');
				openOriginalCardButton.type='button';
				openOriginalCardButton.textContent='Open Original Media';
				openOriginalCardButton.addEventListener('click',e=>{
					e.preventDefault();e.stopPropagation();
					openOriginalMediaForItem(item,openOriginalCardButton);
				});

				const single=document.createElement('button');
				single.type='button';
				single.className='sc-dl-card-download';
				single.textContent='Download';
				single.addEventListener('click',async e=>{
					e.preventDefault();
					e.stopPropagation();
					clearDownloadFailure(item);
					single.disabled=true;
					single.textContent='Downloading...';
					try{
						const filename=await downloadOneMedia(item);
						single.textContent='Done';
						downloadProgress.textContent='Downloaded: '+filename;
					}catch(error){
						recordDownloadFailure(item,index,error);
						single.textContent='Retry';
						downloadProgress.textContent='Download failed for '+downloadItemName(item,index)+'. See the Failed Downloads list.';
						console.error('[SimpCity Media Assistant] Download menu:',error);
					}finally{
						single.disabled=false;
						if(!downloadFailures.has(getDownloadFailureKey(item)))setTimeout(()=>{if(!single.disabled)single.textContent='Download';},1500);
					}
				});

				actions.append(goToPostCardButton,openOriginalCardButton,single);

				card.addEventListener('click',e=>{
					if(e.target.closest?.('button,label,input'))return;
					checkbox.checked=!checkbox.checked;
					checkbox.dispatchEvent(new Event('change'));
				});

				card.append(preview,typeBadge,checkboxLabel,name,status,controlsButton,actions);
				fragment.appendChild(card);
			});

			downloadGrid.appendChild(fragment);
			applyDownloadFilter();
			updateDownloadFailureDisplay();
			downloadItems.forEach((item,index)=>{
				const card=downloadGrid.children[index];
				const preview=card?.querySelector('.sc-dl-preview');
				if(preview)fillDownloadPreview(item,preview,index);
			});
			downloadProgress.textContent=`${downloadItems.length} media items found. Choose items individually or select all.`;
			updateDownloadFailureDisplay();
			updateDownloadSelection();
		};
		const moveDownloadViewToPanel=()=>{
			if(downloadFullscreenActive){
				downloadFullscreenActive=false;
				downloadFullscreen.style.display='none';
				panel.appendChild(downloadView);
				downloadView.classList.remove('sc-dl-fullscreen-view','sc-dl-panel-view');
			}
		};

		const openDownloadFullscreenView=()=>{
			downloadFullscreenActive=true;
			panel.classList.remove('sc-download-attached','sc-download-open');
			downloadView.classList.remove('sc-dl-panel-view');
			downloadView.classList.add('sc-dl-fullscreen-view');
			downloadFullscreen.appendChild(downloadView);
			downloadFullscreen.style.display='flex';
			panel.style.display='none';
			showMediaPanelButton.style.display='none';
			applyDownloadThumbnailSize();
		};

		const attachDownloadToPanel=()=>{
			moveDownloadViewToPanel();
			// Search is a fullscreen-only tool; clear its filter when attaching the library to the panel.
			if(downloadSearch.value){downloadSearch.value='';applyDownloadFilter();}
			downloadView.classList.remove('sc-dl-fullscreen-view');
			downloadView.classList.add('sc-dl-panel-view');
			panelHidden=false;
			try{setStoredValue('panelHidden',false);}catch{}
			panel.style.display='block';
			showMediaPanelButton.style.display='none';
			content.style.display='none';
			downloadView.style.display='flex';
			panel.classList.add('sc-download-attached');
			updatePanelScale();
		};

		const openDownloadMenu=async(attachDirectly=false)=>{
			if(!downloadPanelGeometry){
				downloadPanelGeometry=capturePanelGeometry();
				panelGeometryLocked=true;
			}
			content.style.display='none';
			downloadView.style.display='flex';
			downloadProgress.textContent='Loading expandable GIFs and media...';
			if(attachDirectly){
				downloadFullscreenActive=false;
				downloadFullscreen.style.display='none';
				downloadView.classList.remove('sc-dl-fullscreen-view');
				downloadView.classList.add('sc-dl-panel-view');
			}else{
				openDownloadFullscreenView();
			}
			await loadThreadGifs();
			if(downloadView.style.display!=='flex')return;
			renderDownloadItems();
			if(attachDirectly){
				// Match the in-menu Attach To Panel action after the media list is ready.
				attachDownloadToPanel();
			}else if(!downloadFullscreenActive){
				fitDesktopPanel();
			}
		};

		const closeDownloadMenu=()=>{
			moveDownloadViewToPanel();
			downloadView.classList.remove('sc-dl-panel-view','sc-dl-fullscreen-view');
			downloadView.style.display='none';
			content.style.display='flex';
			panel.classList.remove('sc-download-open','sc-download-attached');
			if(panelHidden){
				panel.style.display='none';
				showMediaPanelButton.style.display='block';
			}else{
				panel.style.display='block';
				showMediaPanelButton.style.display='none';
			}
			if(!panelHidden)restorePanelGeometry(downloadPanelGeometry,{preservePosition:true});
			panelGeometryLocked=false;
			downloadPanelGeometry=null;
			if(!panelHidden)savePanel();
		};

		downloadBackButton.addEventListener('click',closeDownloadMenu);
		fullscreenPanelButton.addEventListener('click',openDownloadFullscreenView);
		attachDownloadToPanelButton.addEventListener('click',attachDownloadToPanel);
		downloadFilter.addEventListener('change',applyDownloadFilter);
		downloadSearch.addEventListener('input',applyDownloadFilter);
		document.addEventListener('keydown',e=>{
			if(e.key==='Escape'&&downloadFullscreenActive&&!galleryOpen){
				e.preventDefault();
				closeDownloadMenu();
			}
		});

		refreshDownloadButton.addEventListener('click',()=>{
			if(!downloadRunning)renderDownloadItems();
		});

		selectAllButton.addEventListener('click',()=>{
			if(downloadRunning)return;

			downloadGrid.querySelectorAll('.sc-dl-card').forEach(card=>{
				if(card.hidden)return;
				const index=Array.prototype.indexOf.call(downloadGrid.children,card);
				const item=downloadItems[index];
				if(item)downloadSelected.add(item);
				const box=card.querySelector('input[type="checkbox"]');
				if(box)box.checked=true;
			});

			updateDownloadSelection();
		});

		clearSelectionButton.addEventListener('click',()=>{
			if(downloadRunning)return;

			downloadSelected.clear();

			downloadGrid.querySelectorAll('input[type="checkbox"]').forEach(box=>{
				box.checked=false;
			});

			updateDownloadSelection();
		});

		stopDownloadsButton.addEventListener('click',()=>{
			downloadCancel=true;
			downloadProgress.textContent='Stopping after the active downloads finish...';
		});

		downloadSelectedButton.addEventListener('click',async()=>{
			if(downloadRunning)return;

			const selected=downloadItems.filter(item=>downloadSelected.has(item));
			if(!selected.length)return;

			downloadRunning=true;
			downloadCancel=false;
			stopDownloadsButton.disabled=false;
			downloadSelectedButton.disabled=true;

			let nextIndex=0,completed=0,failed=0,active=0;
			const updateBulkProgress=()=>{
				const processed=completed+failed;
				downloadProgress.textContent=`Downloading: ${processed}/${selected.length} processed · ${active} active · ${completed} Successful · ${failed} Failed`;
			};
			const worker=async()=>{
				while(!downloadCancel){
					const index=nextIndex++;
					if(index>=selected.length)return;
					const item=selected[index];
					active++;
					updateBulkProgress();
					try{
						await downloadOneMedia(item);
						completed++;
						clearDownloadFailure(item);
					}catch(error){
						failed++;
						recordDownloadFailure(item,downloadItems.indexOf(item),error);
						console.error('[SimpCity Media Assistant] Bulk download:',error);
					}finally{
						active--;
						updateBulkProgress();
					}
				}
			};

			await Promise.all(Array.from({length:Math.min(DOWNLOAD_WORKERS,selected.length)},()=>worker()));
			downloadRunning=false;
			stopDownloadsButton.disabled=true;
			downloadProgress.textContent=downloadCancel
				?`Stopped · ${completed} Downloaded · ${failed} Failed · ${completed+failed}/${selected.length} Processed${failed?' · See Failed Downloads below':''}`
			:`Finished · ${completed} Downloaded · ${failed} Failed${failed?' · See Failed Downloads below':''}`;
			updateDownloadFailureDisplay();
			updateDownloadSelection();
		});

		const downloadMenuButton=makeButton('Download Menu',()=>openDownloadMenu(false),'sc-btn sc-download-menu-main');
		const downloadMenuLabel=document.createElement('span');
		downloadMenuLabel.className='sc-download-menu-label';
		downloadMenuLabel.textContent='Download Menu';
		downloadMenuButton.textContent='';
		downloadMenuButton.appendChild(downloadMenuLabel);

		const downloadMenuAttachButton=document.createElement('button');
		downloadMenuAttachButton.className='sc-default-btn sc-download-menu-attach';
		downloadMenuAttachButton.type='button';
		downloadMenuAttachButton.textContent='Attach';
		downloadMenuAttachButton.setAttribute('aria-label','Attach the Download Menu to the floating panel');
		downloadMenuAttachButton.title='Open the Download Menu attached to the floating panel';
		downloadMenuAttachButton.addEventListener('click',e=>{
			e.preventDefault();
			e.stopPropagation();
			if(!loading)openDownloadMenu(true);
		});
		downloadMenuButton.appendChild(downloadMenuAttachButton);

		const galleryButton=makeButton('Gallery View',async()=>{
			await loadThreadGifs();
			const items=collectGalleryItems();
			if(!items.length){
				alert('No gallery images, videos, or RedGIFs embeds were found on this page.');
				return;
			}
			await openGallery(items[0].el);
		});

		// Panel fallback: resolve every image on the page in one pass, exactly like
		// the old automatic startup preload. Individual posts use their own button.
		const loadAllOriginalMediaButton=makeButton('Load all Original Media',async()=>{
			if(loadAllOriginalMediaButton.disabled)return;
			loadAllOriginalMediaButton.disabled=true;
			loadAllOriginalMediaButton.textContent='Loading...';
			try{
				await preloadImages({resolvePage:true});
			}catch(error){
				console.error('[SimpCity Media Assistant] Load all original media:',error);
			}finally{
				loadAllOriginalMediaButton.disabled=false;
				if(loadAllOriginalMediaButton.isConnected){
					loadAllOriginalMediaButton.textContent='Load all Original Media';
				}
			}
		});

		const scriptInfoButton=document.createElement('button');
		scriptInfoButton.className='sc-script-info-button';
		scriptInfoButton.type='button';
		scriptInfoButton.textContent='Script Info';
		scriptInfoButton.setAttribute('aria-label','Open Script Information');

		const refreshImagesButton=document.createElement('button');
		refreshImagesButton.className='sc-refresh-images-button';
		refreshImagesButton.type='button';
		refreshImagesButton.textContent='Refresh Images';
		refreshImagesButton.setAttribute('aria-label','Refresh and reload thread images');
		refreshImagesButton.title='Recheck available thread images and reload their original media';

		const panelFooter=document.createElement('div');
		panelFooter.className='sc-panel-footer';
		panelFooter.append(refreshImagesButton);

		const setRefreshImagesBusy=busy=>{
			refreshImagesButton.disabled=!!busy;
			refreshImagesButton.textContent=busy?'Refreshing...':'Refresh Images';
		};

		const runManualImageRefresh=async()=>{
			if(refreshImagesButton.disabled)return;
			setRefreshImagesBusy(true);
			try{
				await preloadImages({forceReload:true});
			}catch(error){
				console.error('[SimpCity Media Assistant] Manual image refresh:',error);
			}finally{
				setRefreshImagesBusy(false);
			}
		};
		refreshImagesButton.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();runManualImageRefresh();});

		const scriptInfoOverlay=document.createElement('section');
		scriptInfoOverlay.id='sc-script-info-overlay';
		scriptInfoOverlay.setAttribute('role','dialog');
		scriptInfoOverlay.setAttribute('aria-modal','true');
		scriptInfoOverlay.setAttribute('aria-label','SimpCity Media Assistant Script Information');
		scriptInfoOverlay.innerHTML=`
 <div class="sc-script-info-topbar">
  <h1 class="sc-script-info-title">SimpCity Media Assistant &amp; Downloader</h1>
  <button type="button" class="sc-script-info-close">Close</button>
 </div>
 <div class="sc-script-info-scroll">
  <div class="sc-script-info-meta">
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Installed Script Version</span><span class="sc-script-info-meta-value"><strong>${SCRIPT_VERSION}</strong></span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Creator</span><span class="sc-script-info-meta-value">John Smittyy</span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Original Script Posted</span><span class="sc-script-info-meta-value">January 31, 2026</span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">License</span><span class="sc-script-info-meta-value">MIT</span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Applies To</span><span class="sc-script-info-meta-value">simpcity.cr (main interface); turbo.cr and turbo.co (video handling)</span></div>
   <div class="sc-script-info-meta-item"><span class="sc-script-info-meta-label">Official Greasy Fork Page</span><span class="sc-script-info-meta-value"><a class="sc-script-info-link" href="https://greasyfork.org/en/scripts/564652-simpcity-media-assistant" target="_blank" rel="noopener noreferrer">View on Greasy Fork</a></span></div>
  </div>
  <article class="sc-script-info-description">
   <p>Please Do Whatever You Want With This Script</p>
   <p>(LMK If You Experience Any Bugs or Want Any Features Added)</p>
   <p class="sc-script-info-warning"><strong>Warning:</strong> Media preloading and media discovery can generate a high number of requests in a short period of time. Users on limited connections or low-memory systems should use caution when enabling this script on large threads.</p>
   <p>SimpCity Media Assistant &amp; Downloader is a feature-rich Tampermonkey userscript that enhances media-heavy SimpCity threads with a customizable floating control panel, automatic media preloading, a fullscreen media gallery, image and video controls, batch downloads, and advanced browsing tools. It supports common images, GIFs, and videos, along with supported embedded and linked media from services such as RedGIFs, Cyberdrop, Bunkr, and Turbo.</p>
   <h3>Features</h3>
   <h4>• Media Preloading &amp; Dynamic Media Detection</h4>
   <ul>
    <li>Loads original media on demand: every post has its own Load Original Media button; post buttons can run in parallel and report how many images were loaded.</li>
    <li>Includes a Load all Original Media control in the panel that resolves every image on the page, plus a Refresh Images control to recheck and reload them.</li>
    <li>Detects newly added media as thread content changes and attaches supported items to the gallery and download tools.</li>
    <li>Uses thread-page detection to avoid activating the main media controls on unrelated SimpCity pages.</li>
   </ul>
   <h4>• Fullscreen Gallery</h4>
   <ul>
    <li>Browse supported images, GIFs, videos, and supported provider embeds in one gallery.</li>
    <li>Move between items using on-screen arrows or the keyboard arrow keys.</li>
    <li>Shows the current item position and provides controls to close the gallery, open the original media, jump to the source post, or download the current item.</li>
    <li>Includes filters to hide images, GIFs, or videos independently.</li>
    <li>Includes an optional file-view strip below the main gallery that lets you preview and jump directly to other files; its on/off preference is remembered.</li>
    <li>Keeps previously opened gallery video and embedded-player instances available when switching files, so revisiting an item can reuse its existing player.</li>
    <li>Keeps gallery media inside the available viewing area so images and videos are not covered by gallery buttons or the file-view strip.</li>
   </ul>
   <h4>• Image &amp; Video Zoom and Pan</h4>
   <ul>
    <li>Zoom with the mouse wheel on desktop and pinch gestures on supported touch devices.</li>
    <li>Pan by dragging with a mouse or touch.</li>
    <li>Supports high zoom levels.</li>
   </ul>
   <h4>• Video Controls</h4>
   <ul>
    <li>Synchronizes volume and mute settings across supported native video players.</li>
    <li>Includes automatic muted video activation for supported native players and Turbo.cr/Turbo.co embeds.</li>
   </ul>
   <h4>• Media Information Panel</h4>
   <p>Displays details for the selected image, including resolution, aspect ratio, megapixels, file format, and file name. The information panel can be resized and hidden.</p>
   <h4>• Download Manager</h4>
   <ul>
    <li>Collects supported media from the current thread into a dedicated download library.</li>
    <li>Opens in a fullscreen media view with a thumbnail-size slider, or can be attached inside the floating panel.</li>
    <li>Filters the library by all media, images, GIFs, or videos, and includes a search field in fullscreen mode.</li>
    <li>Supports individual downloads, selecting multiple items, Select All, Clear Selection, and Download Selected.</li>
    <li>Displays download progress and includes a Stop Downloads control.</li>
    <li>Provides individual retry controls and a Retry All action for failed downloads.</li>
   </ul>
   <h4>• Quick Navigation</h4>
   <ul>
    <li>Scroll to the top or bottom of the page.</li>
   </ul>
   <h4>• Customizable Floating Control Panel</h4>
   <ul>
    <li>Drag and resize the SimpCity Media Assistant panel.</li>
    <li>Automatically scales the interface to suit the panel width.</li>
    <li>Hide and restore the panel when you need more page space.</li>
   </ul>
   <h4>• Mobile Mode</h4>
   <p>Provides a compact mobile-friendly panel with abbreviated controls, touch-friendly gallery navigation, and mobile pinch-to-zoom and pan support. Gallery spacing is adjusted for smaller screens, and the Refresh Images button displays a compact loaded/total image counter while media is being checked.</p>
   <h4>• Script Information</h4>
   <ul>
    <li>Adjust the Script Info page text size independently of the rest of the interface.</li>
   </ul>
   <h4>• Persistent Settings</h4>
   <p>The script saves user preferences through Tampermonkey storage, including panel position and size, mobile mode, panel visibility, Script Info font size, download thumbnail size, gallery file-view visibility, gallery information-panel layout, and the Hide Images, Hide GIFs, and Hide Videos filters.</p>
   <h4>• Reset Option</h4>
   <p>A Tampermonkey menu command is available to reset SimpCity Media Assistant settings, clear saved panel and layout preferences, and restore the default brand-new-install configuration.</p>
   <p>SimpCity Media Assistant is designed to make large, media-heavy SimpCity threads easier to browse, organize, view, and download on both desktop and mobile devices.</p>
  </article>
 </div>
`;

		scriptInfoOverlay.style.setProperty('--sc-info-font-scale',(scriptInfoFontScale/100).toFixed(2));

		const scriptInfoTopbar=scriptInfoOverlay.querySelector('.sc-script-info-topbar');
		const scriptInfoCloseButton=scriptInfoTopbar?.querySelector('.sc-script-info-close');
		const scriptInfoActions=document.createElement('div');
		scriptInfoActions.className='sc-script-info-actions';
		if(scriptInfoTopbar&&scriptInfoCloseButton){
			scriptInfoActions.append(fontSizeCycleButton,scriptInfoCloseButton);
			scriptInfoTopbar.appendChild(scriptInfoActions);
		}

		document.documentElement.appendChild(scriptInfoOverlay);

		let scriptInfoPreviousOverflow='';
		const closeScriptInfo=()=>{
			scriptInfoOverlay.style.display='none';
			if(document.body)document.body.style.overflow=scriptInfoPreviousOverflow;
			panel.style.display=panelHidden?'none':'block';
			showMediaPanelButton.style.display=panelHidden?'block':'none';
			if(!panelHidden)restorePanelGeometry(scriptInfoPanelGeometry);
			panelGeometryLocked=false;
			scriptInfoPanelGeometry=null;
			if(!panelHidden)savePanel();
		};

		scriptInfoButton.addEventListener('click',()=>{
			scriptInfoPreviousOverflow=document.body?.style.overflow||'';
			scriptInfoPanelGeometry=capturePanelGeometry();
			panelGeometryLocked=true;
			if(document.body)document.body.style.overflow='hidden';
			panel.style.display='none';
			showMediaPanelButton.style.display='none';
			scriptInfoOverlay.style.display='flex';
			scriptInfoOverlay.querySelector('.sc-script-info-close')?.focus();
		});
		scriptInfoCloseButton?.addEventListener('click',closeScriptInfo);
		scriptInfoOverlay.addEventListener('click',e=>{
			if(e.target===scriptInfoOverlay)closeScriptInfo();
		});

		document.addEventListener('keydown',e=>{
			if(e.key!=='Escape')return;
			if(scriptInfoOverlay.style.display==='flex'){
				e.preventDefault();
				closeScriptInfo();
			}
		});

		// Keep Script Info and Refresh Images together in one persistent row.
		panelFooter.insertBefore(scriptInfoButton,refreshImagesButton);
		refreshImagesButton.textContent='Refresh Images';

		content.append(
			scrollTopButton,
			scrollBottomButton,
			galleryButton,
			loadAllOriginalMediaButton,
			downloadMenuButton,
			panelFooter
		);

		panel.appendChild(downloadView);

		const hideMainPanel=()=>{

			panelHidden=true;
			setStoredValue('panelHidden',true);

			panel.style.display='none';

			showMediaPanelButton.style.display='block';
		};

		const showMainPanel=()=>{

			panelHidden=false;
			setStoredValue('panelHidden',false);

			panel.style.display='block';

			showMediaPanelButton.style.display='none';
			updateBackgroundStatus();
			fitDesktopPanel();
		};

		hideButton.addEventListener('click',hideMainPanel);
		showMediaPanelButton.addEventListener('click',showMainPanel);


		/* ------------------------------ IMAGE URL HELPERS ------------------------------ */

		const waitForThreadImages=()=>new Promise(resolve=>{
			// XenForo can continue inserting post content after the first images appear.
			// Returning on the first img.bbImage (or on an unrelated iframe/video) made
			// the initial preload see only a partial thread. Wait until the actual image
			// element list has remained unchanged for a quiet window, but always enforce
			// the maximum wait so discovery cannot stall indefinitely.
			const startedAt=Date.now();
			const quietWindow=3000;
			const maximumWait=Math.max(TW,15000);
			let lastImages=[];
			let lastPosts=[];
			let lastChangeAt=startedAt;
			let pollTimer=null;
			let observer=null;
			let finished=false;

			const sameElements=(left,right)=>left.length===right.length&&left.every((element,index)=>element===right[index]);
			const finish=images=>{
				if(finished)return;
				finished=true;
				if(pollTimer!==null)clearInterval(pollTimer);
				try{observer?.disconnect();}catch{}
				resolve(images);
			};
			const check=()=>{
				if(!isThreadPage())return finish([]);
				const images=$$('img.bbImage');
				const posts=$$('article.message--post, .message--post, article[data-content^="post-"], [data-content^="post-"]');
				// Track both the images and the post containers: XenForo may append another
				// post before its images are inserted, so a temporarily unchanged image
				// count alone is not enough to declare the thread complete.
				if(!sameElements(images,lastImages)||!sameElements(posts,lastPosts)){
					lastImages=images;
					lastPosts=posts;
					lastChangeAt=Date.now();
				}
				const now=Date.now();
				const imageListSettled=images.length>0&&now-lastChangeAt>=quietWindow;
				const maximumReached=now-startedAt>=maximumWait;
				if(imageListSettled||maximumReached)finish(images);
			};

			// Detect newly inserted post content and class changes that cause an image
			// already in the DOM to become part of the .bbImage collection.
			try{
				observer=new MutationObserver(check);
				observer.observe(document.documentElement||document,{
					childList:true,
					subtree:true,
					attributes:true,
					attributeFilter:['class']
				});
			}catch{}
			pollTimer=setInterval(check,200);
			check();
		});

		const decodeThreadRedirect=value=>{

			try{

				const u=new URL(value,location.href);
				const encoded=u.searchParams.get('to');

				if(!encoded||u.searchParams.get('m')!=='b64')return value;

				let b=encoded.replace(/ /g,'+').replace(/-/g,'+').replace(/_/g,'/');
				b+='='.repeat((4-b.length%4)%4);

				const bytes=Uint8Array.from(
					atob(b),
					c=>c.charCodeAt(0)
				);

				return new TextDecoder().decode(bytes);

			}catch{
				return value;
			}
		};

		const getGoonboxImageId=image=>{

			const anchor=image?.closest('a[href]');

			const candidates=[
				anchor?.getAttribute('href'),
				image?.getAttribute('data-url'),
				image?.getAttribute('data-src'),
				image?.getAttribute('src'),
				image?.currentSrc,
				image?.src
			].filter(Boolean);

			for(const candidate of candidates){

				try{

					const u=new URL(decodeThreadRedirect(candidate),location.href);

					if(!/(^|\.)goonbox\.cr$/i.test(u.hostname))continue;

					const match=u.pathname.match(/\/img\/([^/]+)/i);

					if(match)return decodeURIComponent(match[1]);

				}catch{}

			}

			return'';
		};

		const getGoonboxPageUrl=(image,id)=>{

			if(id)return'https://goonbox.cr/img/'+encodeURIComponent(id);

			const anchor=image?.closest('a[href]');

			if(anchor){
				try{

					const u=new URL(decodeThreadRedirect(anchor.href),location.href);

					if(/(^|\.)goonbox\.cr$/i.test(u.hostname)&&/^\/img\//i.test(u.pathname)){
						return u.href;
					}

				}catch{}
			}

			return'';
		};

		let cacheSaveTimer=null;

		const saveOriginalCache=()=>{

			if(resettingAllSettings)return;
			clearTimeout(cacheSaveTimer);

			cacheSaveTimer=setTimeout(()=>{
				try{
					setStoredValue('goonboxOriginalUrlCache',persistedOriginalCache);
				}catch{}
			},1000);
		};

		const requestGoonboxOriginal=(id,pageUrl,{refresh=false}={})=>{

			if(refresh){
				delete persistedOriginalCache[id];
				originalCache.delete(id);
			}

			if(!refresh&&persistedOriginalCache[id]){
				return Promise.resolve(persistedOriginalCache[id]);
			}

			if(!refresh&&originalCache.has(id)){
				return originalCache.get(id);
			}

			const promise=(async()=>{

				const once=()=>new Promise(resolve=>{

					try{

						GM_xmlhttpRequest({

							method:'GET',

							url:'https://goonbox.cr/api/images/'+encodeURIComponent(id),

							headers:{
								Accept:'application/json',
								Referer:pageUrl||'https://goonbox.cr/'
							},

							timeout:15000,

							onload:r=>{

								try{

									if(r.status<200||r.status>=300)return resolve('');

									const d=JSON.parse(r.responseText||'{}');

									const raw=
										  d?.image?.original_url||
										  d?.original_url||
										  d?.image?.url||
										  '';

									if(typeof raw!=='string'||!raw.trim())return resolve('');

									const u=new URL(raw,'https://goonbox.cr/');

									resolve(/^https?:$/.test(u.protocol)?u.href:'');

								}catch{
									resolve('');
								}
							},

							onerror:()=>resolve(''),
							ontimeout:()=>resolve('')

						});

					}catch{
						resolve('');
					}

				});

				for(let i=0;i<2;i++){

					const url=await once();

					if(url){

						if(resettingAllSettings)return '';
						persistedOriginalCache[id]=url;

						const keys=Object.keys(persistedOriginalCache);

						if(keys.length>1500){
							keys.slice(0,keys.length-1500).forEach(k=>{
								delete persistedOriginalCache[k];
							});
						}

						saveOriginalCache();

						return url;
					}

					if(i===0)await delay(400);
				}

				return'';

			})();

			originalCache.set(id,promise);

			return promise;
		};

		const goonboxPageResolutionCache=new Map();

		const normalizeGoonboxDownloadUrl=(raw,baseUrl='https://goonbox.cr/')=>{
			if(!raw)return'';
			try{
				let value=String(raw).trim()
				.replace(/&amp;/gi,'&')
				.replace(/\\u0026/gi,'&')
				.replace(/\\\//g,'/')
				.replace(/^['\"]|['\"]$/g,'');
				const absolute=value.startsWith('//')?'https:'+value:value;
				const url=new URL(absolute,baseUrl);
				if(!/^https?:$/.test(url.protocol))return'';
				if(!/^simp\d+\.cuckcapital\.cr$/i.test(url.hostname))return'';
				if(!/^\/(?:images\d*|panda)\//i.test(url.pathname))return'';
				return url.href;
			}catch{return'';}
		};

		const extractGoonboxDownloadUrl=html=>{
			if(typeof html!=='string'||!html)return'';
			const decoded=html
			.replace(/&amp;/gi,'&')
			.replace(/\\u0026/gi,'&')
			.replace(/\\\//g,'/')
			.replace(/\u003a/gi,':')
			.replace(/\u002f/gi,'/');
			const candidates=[];
			const add=value=>{
				const normalized=normalizeGoonboxDownloadUrl(value);
				if(normalized&&!candidates.includes(normalized))candidates.push(normalized);
			};
			try{
				const doc=new DOMParser().parseFromString(decoded,'text/html');
				doc.querySelectorAll('a[href],img[src],source[src],video[src],a[data-href],a[data-url],[data-download-url],[data-url]').forEach(node=>{
					['href','src','data-href','data-url','data-download-url','content'].forEach(attr=>add(node.getAttribute(attr)));
				});
			}catch{}
			// The preceding normalization handles HTML entities and JSON-escaped slashes.
			const directUrlPattern=/https?:\/\/simp\d+\.cuckcapital\.cr\/(?:images\d*|panda)\/[^\s"'<>\\]+/gi;
			for(const match of decoded.matchAll(directUrlPattern))add(match[0]);
			return candidates[0]||'';
		};

		const requestGoonboxPageOriginal=(id,pageUrl,{refresh=false}={})=>{
			const page=pageUrl||(id?'https://goonbox.cr/img/'+encodeURIComponent(id):'');
			if(!page)return Promise.resolve('');
			const cacheKey=id||page;
			if(refresh)goonboxPageResolutionCache.delete(cacheKey);
			if(!refresh&&goonboxPageResolutionCache.has(cacheKey))return goonboxPageResolutionCache.get(cacheKey);
			const promise=new Promise(resolve=>{
				try{
					GM_xmlhttpRequest({
						method:'GET',
						url:page,
						responseType:'text',
						headers:{Accept:'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',Referer:location.href},
						timeout:20000,
						onload:r=>{
							const finalUrl=normalizeGoonboxDownloadUrl(r.finalUrl||'');
							if(finalUrl){resolve(finalUrl);return;}
							if(r.status<200||r.status>=400){resolve('');return;}
							resolve(extractGoonboxDownloadUrl(String(r.responseText||'')));
						},
						onerror:()=>resolve(''),
						ontimeout:()=>resolve('')
					});
				}catch{resolve('');}
			});
			const cachedPromise=promise.then(result=>{
				if(!result)goonboxPageResolutionCache.delete(cacheKey);
				return result;
			});
			goonboxPageResolutionCache.set(cacheKey,cachedPromise);
			return cachedPromise;
		};

		/* ------------------------------ PIXHOST ORIGINAL IMAGE RESOLUTION ------------------------------ */

		const pixhostResolutionCache=new Map();
		let persistedPixhostCache={};
		try{
			const cachedPixhost=GM_getValue('pixhostOriginalUrlCache',{});
			if(cachedPixhost&&typeof cachedPixhost==='object'&&!Array.isArray(cachedPixhost))persistedPixhostCache=cachedPixhost;
		}catch{}
		let pixhostCacheSaveTimer=null;
		const savePixhostOriginalCache=()=>{
			if(resettingAllSettings)return;
			clearTimeout(pixhostCacheSaveTimer);
			pixhostCacheSaveTimer=setTimeout(()=>{
				try{setStoredValue('pixhostOriginalUrlCache',persistedPixhostCache);}catch{}
			},1000);
		};
		const PIXHOST_DOMAIN_RE=/(?:^|\.)pixhost\.(?:cc|to|st)$/i;
		const PIXHOST_ORIGINAL_HOST_RE=/^img\d+\.pixhost\.(?:cc|to|st)$/i;

		const normalizePixhostOriginalUrl=(raw,baseUrl=location.href)=>{
			if(!raw)return'';
			try{
				const value=String(raw).trim()
				.replace(/&amp;/gi,'&')
				.replace(/\\\//g,'/')
				.replace(/^['\"]|['\"]$/g,'');
				const url=new URL(value,baseUrl);
				if(!/^https?:$/.test(url.protocol))return'';
				if(!PIXHOST_ORIGINAL_HOST_RE.test(url.hostname))return'';
				if(!/^\/images\//i.test(url.pathname))return'';
				return url.href;
			}catch{return'';}
		};

		const getPixhostImagePageUrl=image=>{
			const candidates=[
				image?.closest('a[href]')?.getAttribute('href'),
				image?.getAttribute('data-page-url'),
				image?.getAttribute('data-original-url'),
				image?.getAttribute('data-url'),
				image?.getAttribute('data-src'),
				image?.currentSrc,
				image?.getAttribute('src')
			].filter(Boolean);
			for(const raw of candidates){
				try{
					const url=new URL(decodeThreadRedirect(raw),location.href);
					if(!PIXHOST_DOMAIN_RE.test(url.hostname))continue;
					if(/^\/show\/\d+\//i.test(url.pathname))return url.href;
				}catch{}
			}
			return'';
		};

		const pixhostOriginalFromThumbnail=raw=>{
			if(!raw)return'';
			try{
				const url=new URL(raw,location.href);
				const match=url.hostname.match(/^t(\d+)\.pixhost\.(cc|to|st)$/i);
				if(!match||!/^\/thumbs\//i.test(url.pathname))return'';
				url.hostname='img'+match[1]+'.pixhost.'+match[2].toLowerCase();
				url.pathname=url.pathname.replace(/^\/thumbs\//i,'/images/');
				return normalizePixhostOriginalUrl(url.href,url.href);
			}catch{return'';}
		};

		const extractPixhostOriginalUrl=html=>{
			if(typeof html!=='string'||!html)return'';
			const decoded=html
			.replace(/&amp;/gi,'&')
			.replace(/\\\//g,'/')
			.replace(/\\u002f/gi,'/');
			const candidates=[];
			const add=value=>{
				const url=normalizePixhostOriginalUrl(value,'https://pixhost.cc/');
				if(url&&!candidates.includes(url))candidates.push(url);
			};
			try{
				const doc=new DOMParser().parseFromString(decoded,'text/html');
				const nodes=doc.querySelectorAll(
					'.image-img, #image, #show_image, img.image-center, img[src*="/images/"], a[href*="/images/"], meta[property="og:image"], meta[name="twitter:image"]'
				);
				nodes.forEach(node=>{
					['src','data-src','data-original','href','content'].forEach(attr=>add(node.getAttribute(attr)));
				});
			}catch{}
			// Pixhost's image viewer may also expose the image URL in PhotoSwipe data.
			const pattern=/(?:https?:)?\\?\/\\?\/img\d+\.pixhost\.(?:cc|to|st)\/images\/[^\s"'<>\\]+/ig;
			for(const match of decoded.matchAll(pattern))add(match[0].replace(/\\\//g,'/'));
			return candidates[0]||'';
		};

		const requestPixhostOriginal=(pageUrl,{refresh=false}={})=>{
			if(!pageUrl)return Promise.resolve('');
			if(!refresh&&persistedPixhostCache[pageUrl]){
				const saved=normalizePixhostOriginalUrl(persistedPixhostCache[pageUrl],pageUrl);
				if(saved)return Promise.resolve(saved);
				delete persistedPixhostCache[pageUrl];
			}
			if(!refresh&&pixhostResolutionCache.has(pageUrl))return pixhostResolutionCache.get(pageUrl);
			const promise=new Promise(resolve=>{
				try{
					GM_xmlhttpRequest({
						method:'GET',
						url:pageUrl,
						responseType:'text',
						headers:{Accept:'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',Referer:location.href},
						timeout:18000,
						onload:r=>{
							if(r.status<200||r.status>=400){resolve('');return;}
							const result=normalizePixhostOriginalUrl(r.finalUrl||'')||extractPixhostOriginalUrl(String(r.responseText||''));
							resolve(result);
						},
						onerror:()=>resolve(''),
						ontimeout:()=>resolve('')
					});
				}catch{resolve('');}
			});
			const cached=promise.then(result=>{
				if(result){
					if(!resettingAllSettings){
						persistedPixhostCache[pageUrl]=result;
						const keys=Object.keys(persistedPixhostCache);
						if(keys.length>1500)keys.slice(0,keys.length-1500).forEach(key=>delete persistedPixhostCache[key]);
						savePixhostOriginalCache();
					}
				}else if(pixhostResolutionCache.get(pageUrl)===cached){
					pixhostResolutionCache.delete(pageUrl);
				}
				return result;
			});
			pixhostResolutionCache.set(pageUrl,cached);
			return cached;
		};

		const getPixhostImageDetails=async(image,{resolvePage=true,refresh=false}={})=>{
			const pageUrl=getPixhostImagePageUrl(image);
			const sources=[
				image?.currentSrc,
				image?.getAttribute('src'),
				image?.src,
				image?.getAttribute('data-original'),
				image?.getAttribute('data-url'),
				image?.getAttribute('data-src')
			].filter(Boolean);

			// If the page already contains a direct full-size Pixhost URL, use it.
			for(const raw of sources){
				const direct=normalizePixhostOriginalUrl(raw,location.href);
				if(direct)return{url:direct,referer:pageUrl||location.href,pageUrl,pixhost:true};
			}

			// Pixhost thumbnail hosts mirror the original image host and path. For
			// example, t3.pixhost.to/thumbs/... maps to img3.pixhost.to/images/....
			for(const raw of sources){
				const direct=pixhostOriginalFromThumbnail(raw);
				if(direct)return{url:direct,referer:pageUrl||location.href,pageUrl,pixhost:true,fromThumbnail:true};
			}

			// If the thumbnail host cannot be mapped, inspect the public image page for
			// its authoritative .image-img / PhotoSwipe original-image URL.
			if(pageUrl&&resolvePage){
				const direct=await requestPixhostOriginal(pageUrl,{refresh});
				if(direct)return{url:direct,referer:pageUrl,pageUrl,pixhost:true};
			}

			return null;
		};

		const IMAGE_FILE_PATH_RE=/\.(?:jpe?g|png|gif|webp|avif|bmp|tiff?)(?:$)/i;
		const normalizeThreadImageUrl=raw=>{
			if(!raw)return'';
			try{
				const decoded=decodeThreadRedirect(String(raw).trim());
				const url=new URL(decoded,location.href);
				return /^https?:$/.test(url.protocol)?url.href:'';
			}catch{return'';}
		};
		const isDirectImageFileUrl=raw=>{
			const normalized=normalizeThreadImageUrl(raw);
			if(!normalized)return false;
			try{return IMAGE_FILE_PATH_RE.test(new URL(normalized).pathname);}catch{return false;}
		};
		const getThreadImageSourceUrls=image=>{
			if(!(image instanceof HTMLImageElement))return[];
			const anchor=image.closest('a[href]');
			const parseSrcset=value=>String(value||'').split(',').map(part=>{
				const tokens=part.trim().split(/\s+/);
				const raw=tokens[0]||'';
				const descriptor=tokens[1]||'1x';
				const number=parseFloat(descriptor)||1;
				const score=/w$/i.test(descriptor)?number:number*10000;
				return{raw,score};
			}).filter(item=>item.raw).sort((a,b)=>b.score-a.score).map(item=>item.raw);
			const rawValues=[
				image.getAttribute('data-original'),image.getAttribute('data-full'),image.getAttribute('data-full-src'),
				image.getAttribute('data-original-url'),image.getAttribute('data-url'),image.getAttribute('data-src'),
				image.getAttribute('data-lazy-src'),image.getAttribute('data-image'),
				anchor?.getAttribute('href'),
				...parseSrcset(image.getAttribute('data-srcset')),
				...parseSrcset(image.getAttribute('srcset')),
				image.currentSrc,image.getAttribute('src')
			];
			const result=[];
			for(const raw of rawValues){
				const normalized=normalizeThreadImageUrl(raw);
				if(normalized&&isDirectImageFileUrl(normalized)&&!result.includes(normalized))result.push(normalized);
			}
			return result;
		};

		const getImageDownloadDetails=async(image,{resolvePage=true,refresh=false}={})=>{
			// Resolve provider-specific originals first. For ordinary forum attachments,
			// inspect both data attributes and a direct image-file link around the thumb;
			// XenForo often keeps the original URL on the wrapping anchor.
			const pixhost=await getPixhostImageDetails(image,{resolvePage,refresh});
			if(pixhost)return pixhost;
			const id=getGoonboxImageId(image);
			const page=getGoonboxPageUrl(image,id);
			if(id){
				const apiUrl=resolvePage
				?await requestGoonboxOriginal(id,page,{refresh})
				:(persistedOriginalCache[id]||'');
				if(apiUrl){
					const normalized=normalizeGoonboxDownloadUrl(apiUrl,page)||apiUrl;
					return{url:normalized,sourceUrl:normalized,candidates:[normalized],referer:page||'https://goonbox.cr/',pageUrl:page,goonbox:true,id};
				}
				if(resolvePage){
					const pageUrl=await requestGoonboxPageOriginal(id,page,{refresh});
					if(pageUrl)return{url:pageUrl,sourceUrl:pageUrl,candidates:[pageUrl],referer:page||'https://goonbox.cr/',pageUrl,goonbox:true,id};
				}
			}
			const directSources=getThreadImageSourceUrls(image);
			const list=[
				image?.getAttribute('data-original'),
				image?.getAttribute('data-full'),
				image?.getAttribute('data-full-src'),
				image?.getAttribute('data-url'),
				image?.getAttribute('data-src'),
				image?.getAttribute('data-lazy-src'),
				...directSources,
				image?.currentSrc,
				image?.getAttribute('src'),
				image?.src
			].filter(Boolean);
			const src=list.find(value=>{
				try{
					const url=new URL(decodeThreadRedirect(String(value)),location.href);
					return!(/(^|\.)goonbox\.cr$/i.test(url.hostname)&&/^\/img\//i.test(url.pathname));
				}catch{return true;}
			})||'';
			const url=legacyFullSizeUrl(src);
			const candidates=[];
			const addCandidate=value=>{
				const normalized=normalizeThreadImageUrl(value);
				if(normalized&&!candidates.includes(normalized))candidates.push(normalized);
			};
			// Try the transformed version first, then any other authoritative full-image
			// URLs attached to the element (not XenForo attachment landing-page links).
			addCandidate(url);
			for(const value of directSources){
				const full=legacyFullSizeUrl(value);
				addCandidate(full);
			}
			let isGoonbox=false;
			try{const parsed=new URL(url);isGoonbox=/^simp\d+\.cuckcapital\.cr$/i.test(parsed.hostname)&&/^\/(?:images\d*|panda)\//i.test(parsed.pathname);}catch{}
			return{url,sourceUrl:src,candidates,referer:isGoonbox?(page||'https://goonbox.cr/'):location.href,pageUrl:page,goonbox:isGoonbox,id};
		};

		const legacyFullSizeUrl=url=>String(url||'').replace(/\.(?:md|th)\.(?=(?:jpe?g|png|gif|webp|avif|bmp|tiff?)(?:$|[?#]))/i,'.');

		const preloadImageValidationCache=new Map();
		const validatePreloadImageUrl=(url,{refresh=false,retries=0,timeout=9000}={})=>{
			if(!url)return Promise.resolve(false);
			if(refresh)preloadImageValidationCache.delete(url);
			if(preloadImageValidationCache.has(url))return preloadImageValidationCache.get(url);
			const task=(async()=>{
				for(let attempt=0;attempt<=retries;attempt++){
					const valid=await new Promise(resolve=>{
						const probe=new Image();
						let finished=false;
						const finish=ok=>{
							if(finished)return;
							finished=true;
							clearTimeout(timer);
							probe.onload=null;
							probe.onerror=null;
							resolve(!!ok&&probe.naturalWidth>0&&probe.naturalHeight>0);
						};
						const timer=setTimeout(()=>finish(false),timeout);
						probe.decoding='async';
						probe.onload=()=>finish(true);
						probe.onerror=()=>finish(false);
						probe.src=url;
						if(probe.complete)setTimeout(()=>finish(probe.naturalWidth>0&&probe.naturalHeight>0),0);
					});
					if(valid)return true;
					if(attempt<retries)await new Promise(resolve=>setTimeout(resolve,350*(attempt+1)));
				}
				return false;
			})();
			preloadImageValidationCache.set(url,task);
			task.then(valid=>{
				// A forced refresh may have replaced this promise while it was pending.
				// Never let an older failed probe erase the newer request from the cache.
				if(!valid){if(preloadImageValidationCache.get(url)===task)preloadImageValidationCache.delete(url);}
				else setTimeout(()=>{if(preloadImageValidationCache.get(url)===task)preloadImageValidationCache.delete(url);},60000);
			});
			return task;
		};

		/* ------------------------------ ONE BACKGROUND STATUS FUNCTION ------------------------------ */

		const isScopedPreloadStatus=()=>preloadScopedPosts.size>0;
		const scopedPreloadTitle=()=>preloadScopedPosts.size>1?'Selected Posts Media Check Complete':'Post Media Check Complete';
		const scopedPreloadScopeLabel=()=>preloadScopedPosts.size===1?'this post':'the selected posts';
		const seedScopedPreloadImages=(post,images=null)=>{
			for(const image of images||$$('img.bbImage',post)){
				if(!image?.isConnected||scopedPreloadStates.has(image))continue;
				const known=preloadImageStates.get(image);
				scopedPreloadStates.set(image,known==='loaded'?'loaded':known==='failed'?'failed':'pending');
			}
		};
		const syncScopedPreloadTotals=()=>{
			let loaded=0,failed=0;
			for(const [image,state] of [...scopedPreloadStates]){
				if(!image?.isConnected){scopedPreloadStates.delete(image);continue;}
				if(state==='loaded')loaded++;
				else if(state==='failed')failed++;
			}
			totalImages=scopedPreloadStates.size;
			loadedImages=loaded;
			failedImages=failed;
			// Only report completion once every selected post has finished, so one run
			// cannot mark the combined status complete while another is still loading.
			preloadFinished=activeScopedPreloadRuns.size===0&&(totalImages===0||loaded+failed>=totalImages);
		};
		const clearScopedPreloadScope=()=>{
			for(const run of activeScopedPreloadRuns.values())run.cancelled=true;
			activeScopedPreloadRuns.clear();
			scopedPreloadClaims.clear();
			preloadScopedPosts.clear();
			scopedPreloadStates.clear();
		};
		const finishScopedPreloadRun=run=>{
			if(run.finished)return;
			run.finished=true;
			activeScopedPreloadRuns.delete(run.id);
			if(!preloadScopedPosts.size)return;
			syncScopedPreloadTotals();
			updateBackgroundStatus();
		};

		const updateBackgroundStatus=()=>{
			if(isScopedPreloadStatus())syncScopedPreloadTotals();
			// This element owns a fixed 60px layout slot from panel initialization.
			// Only its visibility changes; showing it or changing status never changes
			// the panel's measured height.
			preloadStatus.style.display='flex';
			preloadStatus.style.visibility=backgroundStatusVisible?'visible':'hidden';
			preloadStatusTrack.style.display='block';
			preloadStatusDetail.style.display='block';

			const completed=Math.min(totalImages,loadedImages+failedImages);
			const percent=totalImages?Math.min(100,Math.round(completed/totalImages*100)):0;
			let barPercent=percent;

			if(!totalImages){
				preloadStatusTitle.textContent=preloadFinished
					?(isScopedPreloadStatus()?scopedPreloadTitle():'Background Loading Complete')
				:'Loading Original Media';
				preloadStatusPercent.textContent=preloadFinished?'0/0':'...';
				preloadStatusDetail.textContent=preloadFinished
					?'No images needed preloading.'
				:`Finding images in ${isScopedPreloadStatus()?scopedPreloadScopeLabel():'this thread'}`;
				preloadStatusFill.style.width='0%';
				return;
			}

			if(preloadFinished){
				preloadStatusTitle.textContent=isScopedPreloadStatus()?scopedPreloadTitle():'Original Media Check Complete';
				preloadStatusPercent.textContent=`${loadedImages}/${totalImages} - ${failedImages} Failed`;
				preloadStatusDetail.textContent=failedImages
					?(isScopedPreloadStatus()?'This pass is complete. Press the post button again to retry.':'This pass is complete. Unresolved images may be retried automatically.')
				:(isScopedPreloadStatus()?`All images in ${scopedPreloadScopeLabel()} have been checked.`:'All discovered images have been checked.');
			}else{
				preloadStatusTitle.textContent=preloadRetryPassActive?'Retrying Failed Images':'Loading Original Media';
				// Keep the thread-wide totals visible during retry passes rather than
				// replacing them with the smaller retry subset.
				preloadStatusPercent.textContent=preloadRetryPassActive
					?`${loadedImages}/${totalImages} - ${failedImages} Failed`
				:percent+'%';
				barPercent=preloadRetryPassActive&&preloadRetryAttemptTotal
					?Math.round(preloadRetryAttemptCompleted/preloadRetryAttemptTotal*100)
				:percent;
				preloadStatusDetail.textContent=preloadRetryPassActive
					?`${loadedImages}/${totalImages} loaded - ${failedImages} Failed - Retry progress: ${preloadRetryAttemptCompleted}/${preloadRetryAttemptTotal}`
				:(isScopedPreloadStatus()
				  ?`${loadedImages}/${totalImages} loaded - ${failedImages} Failed`
				  :`${loadedImages}/${totalImages} loaded - ${failedImages} Failed - URLs resolved: ${resolvedImages}/${totalImages}`);
			}

			preloadStatusFill.style.width=barPercent+'%';
		};
		/* ------------------------------ PRELOAD COMPLETION ------------------------------ */

		const finishPreload=()=>{
			preloadFinished=true;
			loading=false;
			updateBackgroundStatus();
		};

		/* ------------------------------ IMAGE PRELOADING ------------------------------ */

		let preloadRunId=0;
		let preloadRetryPassActive=false;
		let preloadImageStates=new Map();
		let preloadRetryAttemptTotal=0, preloadRetryAttemptCompleted=0;
		const preloadRetryImages=new Set();
		let preloadRetryTimer=null;
		let preloadAutoRetryPass=0;
		const scheduleFailedImageRetry=()=>{
			if(preloadRetryTimer!==null){clearTimeout(preloadRetryTimer);preloadRetryTimer=null;}
			for(const image of [...preloadRetryImages])if(!image?.isConnected)preloadRetryImages.delete(image);
			if(!preloadRetryImages.size){preloadAutoRetryPass=0;return;}
			// Three bounded background passes give hosts/CDNs time to recover without
			// continuously polling or repeatedly reloading images that already work.
			const retryDelays=[5000,14000,30000];
			if(preloadAutoRetryPass>=retryDelays.length)return;
			const wait=retryDelays[preloadAutoRetryPass++];
			const runRetry=()=>{
				if(galleryOpen||galleryOpening){preloadRetryTimer=setTimeout(runRetry,5000);return;}
				if(isScopedPreloadStatus()){preloadRetryTimer=null;return;}
				preloadRetryTimer=null;
				if(isThreadPage())preloadImages({forceReload:true,retryOnly:true,automaticRetry:true});
			};
			preloadRetryTimer=setTimeout(runRetry,wait);
		};
		const orderPreloadImagesBottomFirst=images=>{
			const posts=new Map();
			for(const image of images){
				const post=image.closest('article.message--post, .message--post, article[data-content^="post-"], [data-content^="post-"]')||
					  image.closest('.message-body, .message-userContent')||image.parentElement||image;
				if(!posts.has(post))posts.set(post,[]);
				posts.get(post).push(image);
			}
			// Keep the normal order of images within each post, but process the posts
			// from the bottom of the thread toward the top.
			return [...posts.values()].reverse().flat();
		};

		const preloadImages=({forceReload=false,retryOnly=false,automaticRetry=false,resolvePage=false,postRoot=null}={})=>{
			// Post-scoped runs are interactive and may run alongside other post-scoped
			// runs. Thread-wide runs stay exclusive: they cancel scoped work, while
			// starting a scoped run stops an active thread-wide run.
			const scopedPost=postRoot instanceof Element&&postRoot.isConnected?postRoot:null;
			const scoped=!!scopedPost;
			if(automaticRetry&&isScopedPreloadStatus())return Promise.resolve({cancelled:true,total:0,loaded:0,failed:0});

			if(!automaticRetry){
				if(preloadRetryTimer!==null){clearTimeout(preloadRetryTimer);preloadRetryTimer=null;}
				preloadAutoRetryPass=0;
			}
			preloadRetryPassActive=!!automaticRetry;

			const run=scoped?{
				id:++preloadScopedRunSeq,
				cancelled:false,
				finished:false,
				total:0,
				loaded:0,
				failed:0
			}:null;

			if(scoped){
				// Invalidate a thread-wide run without touching other post-scoped runs.
				preloadRunId++;
				preloadScopedPosts.add(scopedPost);
				activeScopedPreloadRuns.set(run.id,run);
				seedScopedPreloadImages(scopedPost);
			}else{
				// A thread-wide run owns the panel and supersedes all post-scoped work.
				clearScopedPreloadScope();
			}

			const runId=scoped?0:++preloadRunId;
			const isActive=()=>scoped?!run.cancelled:runId===preloadRunId;

			preloadFinished=false;
			preloadDiscoveryComplete=false;
			backgroundStatusVisible=true;
			loading=false; // Background preloading must never block panel controls.

			if(!automaticRetry&&!scoped){
				preloadImageStates=new Map();
				totalImages=0;
				loadedImages=0;
				failedImages=0;
				resolvedImages=0;
			}
			if(!scoped)preparedImages=0;
			preloadRetryAttemptTotal=0;
			preloadRetryAttemptCompleted=0;

			preloadStatusFill.style.width='0%';
			preloadStatusTrack.style.display='block';
			preloadStatusDetail.style.display='block';
			updateBackgroundStatus();

			if(!isThreadPage()){
				preloadDiscoveryComplete=true;
				if(scoped)finishScopedPreloadRun(run);else finishPreload();
				return Promise.resolve({cancelled:false,total:0,loaded:0,failed:0});
			}

			return (async()=>{
				const discoveredImages=scoped
				?$$('img.bbImage',scopedPost).filter(image=>image.isConnected)
				:await waitForThreadImages();
				if(!isActive()||!isThreadPage())return scoped?{cancelled:true,total:run.total,loaded:run.loaded,failed:run.failed}:undefined;

				if(scoped){
					// Keep the panel totals limited to the selected posts, but reuse results a
					// previous thread-wide run already produced for these images.
					seedScopedPreloadImages(scopedPost,discoveredImages);
				}else{
					// Drop detached image records and reconcile their contribution to the totals.
					for(const [image,state] of [...preloadImageStates]){
						if(image?.isConnected&&discoveredImages.includes(image))continue;
						if(state==='loaded')loadedImages=Math.max(0,loadedImages-1);
						else if(state==='failed')failedImages=Math.max(0,failedImages-1);
						preloadImageStates.delete(image);
						preloadRetryImages.delete(image);
					}
					for(const image of discoveredImages){
						if(!preloadImageStates.has(image))preloadImageStates.set(image,'pending');
					}
					totalImages=preloadImageStates.size;
				}

				const pendingImages=retryOnly
				?discoveredImages.filter(image=>preloadRetryImages.has(image))
				:discoveredImages;
				const imgs=orderPreloadImagesBottomFirst(pendingImages);

				preloadDiscoveryComplete=true;
				preloadRetryAttemptTotal=automaticRetry?imgs.length:0;
				updateBackgroundStatus();
				if(!imgs.length){
					if(!scoped){finishPreload();scheduleFailedImageRetry();}
					return scoped?{cancelled:false,total:0,loaded:0,failed:0}:undefined;
				}

				let next=0;
				let settledCount=0;
				const settled=new WeakSet();
				const markSettled=(img,ok)=>{
					if(!isActive()||settled.has(img))return;
					settled.add(img);
					settledCount++;
					if(scoped){
						scopedPreloadStates.set(img,ok?'loaded':'failed');
						if(ok)run.loaded++;else run.failed++;
						updateBackgroundStatus();
						return;
					}
					const previous=preloadImageStates.get(img);
					if(previous==='loaded')loadedImages=Math.max(0,loadedImages-1);
					else if(previous==='failed')failedImages=Math.max(0,failedImages-1);
					preloadImageStates.set(img,ok?'loaded':'failed');
					if(ok)loadedImages++;else failedImages++;
					if(automaticRetry)preloadRetryAttemptCompleted++;
					updateBackgroundStatus();
					if(settledCount>=imgs.length&&preparedImages>=imgs.length)finishPreload();
				};
				const markPrepared=()=>{
					if(!isActive())return;
					if(scoped){updateBackgroundStatus();return;}
					preparedImages++;
					updateBackgroundStatus();
					if(preparedImages>=imgs.length&&settledCount>=imgs.length)finishPreload();
				};

				const getCandidates=async(img,refresh)=>{
					let details=null;
					try{details=await getImageDownloadDetails(img,{resolvePage:!!resolvePage||!!refresh,refresh});}catch{}
					const candidates=[];
					const add=value=>{
						const normalized=normalizeThreadImageUrl(value);
						if(normalized&&isDirectImageFileUrl(normalized)&&!candidates.includes(normalized))candidates.push(normalized);
					};
					add(details?.url);
					for(const value of details?.candidates||[])add(value);
					for(const value of getThreadImageSourceUrls(img))add(legacyFullSizeUrl(value));
					// The original-link target should be tried ahead of the srcset-selected thumb.
					const current=normalizeThreadImageUrl(img.currentSrc||img.getAttribute('src')||'');
					return{details,candidates:candidates.filter(value=>value!==current||!img.complete||!img.naturalWidth||forceReload)};
				};

				const applyVerifiedSource=(img,url)=>new Promise(resolve=>{
					if(!isActive()||!img.isConnected)return resolve(false);
					const before={
						src:img.getAttribute('src'),
						srcset:img.getAttribute('srcset'),
						sizes:img.getAttribute('sizes')
					};
					let finished=false;
					const cleanup=()=>{
						clearTimeout(timer);
						img.removeEventListener('load',onLoad);
						img.removeEventListener('error',onError);
					};
					const restore=()=>{
						if(!isActive())return;
						if(before.src===null)img.removeAttribute('src');else img.setAttribute('src',before.src);
						if(before.srcset===null)img.removeAttribute('srcset');else img.setAttribute('srcset',before.srcset);
						if(before.sizes===null)img.removeAttribute('sizes');else img.setAttribute('sizes',before.sizes);
					};
					const finish=ok=>{
						if(finished)return;
						finished=true;
						cleanup();
						const success=!!ok&&isActive()&&img.naturalWidth>0&&img.naturalHeight>0;
						if(!success)restore();
						resolve(success);
					};
					const onLoad=()=>finish(true);
					const onError=()=>finish(false);
					const timer=setTimeout(()=>finish(false),10000);
					img.addEventListener('load',onLoad);
					img.addEventListener('error',onError);
					// Only remove responsive sources after a validated original candidate is
					// ready to be applied. If it fails, restore the exact prior thumbnail setup.
					img.removeAttribute('srcset');
					img.removeAttribute('sizes');
					const previousUrl=normalizeThreadImageUrl(before.src||img.currentSrc||'');
					if(previousUrl===url)img.removeAttribute('src'); // Force a real retry for a broken current URL.
					img.setAttribute('src',url);
					if(img.complete)setTimeout(()=>finish(img.naturalWidth>0&&img.naturalHeight>0),0);
				});

				const prepare=async img=>{
					if(!isActive())return;
					try{
						// If Gallery View was opened while an automatic retry pass was active,
						// leave the current page images untouched and retry them after the gallery
						// closes. This prevents the retry loop from swapping image sources mid-view.
						if((galleryOpen||galleryOpening)&&automaticRetry){
							if(img.isConnected)preloadRetryImages.add(img);
							markPrepared();
							markSettled(img,false);
							return;
						}
						img.loading='eager';
						img.decoding='async';
						try{img.fetchPriority=img.getBoundingClientRect().top<innerHeight*1.5?'high':'low';}catch{}

						const currentSources=[img.getAttribute('src'),img.currentSrc,img.getAttribute('data-original'),img.getAttribute('data-full'),img.getAttribute('data-full-src'),img.getAttribute('data-url'),img.getAttribute('data-src'),...getThreadImageSourceUrls(img)].filter(Boolean);
						const hasLegacySizeMarker=currentSources.some(value=>/\.(?:md|th)\.(?:jpe?g|png|gif|webp|avif|bmp|tiff?)(?:$|[?#])/i.test(String(value)));
						let loadedOriginal=false;
						let hadBetterCandidate=false;
						let attempted=new Set();

						// Retry transient CDN/host failures in the same refresh operation. On
						// subsequent rounds, bypass both provider resolution and image-validation
						// caches so a stale or temporarily unavailable URL can be resolved again.
						const rounds=automaticRetry?1:(forceReload?2:1);
						for(let round=0;round<rounds&&!loadedOriginal;round++){
							if(!isActive())return;
							const fresh=forceReload||round>0;
							const result=await getCandidates(img,fresh);
							if(!isActive())return;
							const candidates=result.candidates.slice(0,3);
							const currentForRound=normalizeThreadImageUrl(img.currentSrc||img.getAttribute('src')||'');
							if(candidates.some(candidate=>candidate!==currentForRound))hadBetterCandidate=true;
							for(const candidate of candidates){
								if(!isActive())return;
								if(attempted.has(candidate)&&round===0)continue;
								attempted.add(candidate);
								const current=normalizeThreadImageUrl(img.currentSrc||img.getAttribute('src')||'');
								const isCurrent=candidate===current;
								// Do not reload already-working full-size images on every page refresh.
								// A manual Refresh Images action may retry a current source only when it
								// is still marked as a thumbnail or the element is presently broken.
								if(isCurrent&&!hasLegacySizeMarker&&img.complete&&img.naturalWidth>0)continue;
								const valid=await validatePreloadImageUrl(candidate,{refresh:fresh||round>0,retries:0,timeout:fresh?9000:6500});
								if(!isActive())return;
								if(!valid)continue;
								if(isCurrent&&img.complete&&img.naturalWidth>0){loadedOriginal=true;break;}
								const applied=await applyVerifiedSource(img,candidate);
								if(!isActive())return;
								if(applied){loadedOriginal=true;break;}
							}
							if(!loadedOriginal&&round<rounds-1){
								await new Promise(resolve=>setTimeout(resolve,[500,1000,1600][Math.min(round,2)]));
							}
						}

						// A valid thumbnail remains visible if no original URL can be verified.
						// If the current image is broken, make one final attempt with its original
						// source (without stripping srcset/sizes or guessing a .md./.th. URL).
						if(!isActive())return;
						if(!loadedOriginal&&(!img.complete||!img.naturalWidth)){
							const fallback=normalizeThreadImageUrl(img.getAttribute('src')||img.getAttribute('data-src')||img.getAttribute('data-original')||'');
							if(fallback){
								const valid=await validatePreloadImageUrl(fallback,{refresh:true,retries:0});
								if(!isActive())return;
								if(valid){
									const applied=await applyVerifiedSource(img,fallback);
									if(!isActive())return;
									if(applied)loadedOriginal=true;
								}
							}
						}

						if(!scoped)resolvedImages++;
						markPrepared();
						const hasDisplayImage=img.complete&&img.naturalWidth>0&&img.naturalHeight>0;
						const currentDisplayUrl=normalizeThreadImageUrl(img.currentSrc||img.getAttribute('src')||'');
						const currentStillThumbnail=/\.(?:md|th)\.(?:jpe?g|png|gif|webp|avif|bmp|tiff?)(?:$|[?#])/i.test(currentDisplayUrl);
						const needsRetry=!loadedOriginal&&(currentStillThumbnail||hadBetterCandidate||!hasDisplayImage);
						if(!scoped){
							if(needsRetry&&img.isConnected)preloadRetryImages.add(img);
							else preloadRetryImages.delete(img);
						}
						markSettled(img,loadedOriginal||(hasDisplayImage&&!currentStillThumbnail&&!hadBetterCandidate));
					}catch(error){
						if(!isActive())return;
						console.warn('[SimpCity Media Assistant] Image preload failed:',error);
						if(!scoped){
							resolvedImages++;
							if(img.isConnected)preloadRetryImages.add(img);
						}
						markPrepared();
						markSettled(img,img.complete&&img.naturalWidth>0&&!/\.(?:md|th)\.(?:jpe?g|png|gif|webp|avif|bmp|tiff?)(?:$|[?#])/i.test(img.currentSrc||img.src||''));
					}
				};

				const worker=async()=>{
					while(isActive()&&next<imgs.length){
						const img=imgs[next++];
						if(!scoped){await prepare(img);continue;}
						if(scopedPreloadClaims.has(img))continue;
						scopedPreloadClaims.add(img);
						run.total++;
						try{await prepare(img);}finally{scopedPreloadClaims.delete(img);}
					}
				};

				await Promise.all(Array.from({length:Math.min(PRELOAD_WORKERS,imgs.length)},worker));
				if(!isActive())return scoped?{cancelled:true,total:run.total,loaded:run.loaded,failed:run.failed}:undefined;
				if(scoped)return{cancelled:false,total:run.total,loaded:run.loaded,failed:run.failed};
				if(preparedImages>=imgs.length)finishPreload();
				// Automatic retries are thread-wide by design; post-scoped runs must not keep
				// resolving images from other posts in the background.
				scheduleFailedImageRetry();
				try{setStoredValue('goonboxOriginalUrlCache',persistedOriginalCache);}catch{}
				return undefined;
			})().catch(error=>{
				if(isActive()){
					console.error('[SimpCity Media Assistant] Background preload:',error);
					if(!scoped)finishPreload();
				}
				return scoped?{cancelled:false,total:run.total,loaded:run.loaded,failed:run.failed}:undefined;
			}).finally(()=>{
				if(scoped)finishScopedPreloadRun(run);
			});
		};

		/* ------------------------------ REDGIFS ------------------------------ */

		const REDGIFS_RE=/redgifs\.com\/(?:watch|ifr)\/([a-z0-9-]+)/i;

		const IMG_SEL='img.bbImage';
		const VIDEO_SEL=[
			'iframe.saint-iframe',
			'iframe[src*="redgifs.com"]',
			'iframe[data-src*="redgifs.com"]',
			'.message-body iframe[src*="redgifs.com/ifr"]',
			'.message-body iframe[data-src*="redgifs.com/ifr"]',
			'.message-body .generic2wide-iframe-div[onclick*="redgifs.com/ifr"]',
			'a[href*="redgifs.com/watch"]',
			'a[href*="redgifs.com/ifr"]',
			'.message-body iframe[src*="youtube.com"],.message-body iframe[data-src*="youtube.com"]',
			'.message-body iframe[src*="youtube-nocookie.com"],.message-body iframe[data-src*="youtube-nocookie.com"]',
			'.message-attachments iframe[src*="youtube.com"],.message-attachments iframe[data-src*="youtube.com"]',
			'.message-body a[href*="youtube.com/"],.message-body a[href*="youtube-nocookie.com/"],.message-body a[href*="youtu.be/"]',
			'.message-attachments a[href*="youtube.com/"],.message-attachments a[href*="youtube-nocookie.com/"],.message-attachments a[href*="youtu.be/"]',
			'.bbWrapper iframe[src*="turbo.cr"],iframe[src*="turbo.co"]',
			'.bbWrapper iframe[data-src*="turbo.cr"],iframe[data-src*="turbo.co"]',
			'.message-body iframe[src*="/embed/"]',
			'.message-body iframe[data-src*="/embed/"]',
			'.bbMediaWrapper iframe',
			'.message-body video',
			'.message-attachments video',
			'article.message--post video',
			'.message-body a[href*=".mp4"]',
			'.message-attachments a[href*=".mp4"]',
			'.message-body a[href*=".webm"]',
			'.message-attachments a[href*=".webm"]',
			'.message-body a[href$=".mp4" i]',
			'.message-body a[href*=".mp4?"]',
			'.message-attachments a[href$=".mp4" i]',
			'.message-body a[href$=".webm" i]',
			'.message-attachments a[href$=".webm" i]',
			'.message-body a[href$=".mov" i]',
			'.message-attachments a[href$=".mov" i]',
			'.message-body a[href$=".m4v" i]',
			'.message-attachments a[href$=".m4v" i]',
			'.message-body a[href*="turbo.cr/d/"],.message-body a[href*="turbo.co/d/"]',
			'.message-body a[href*="turbo.cr/v/"],.message-body a[href*="turbo.co/v/"]',
			'.message-body a[href*="turbo.cr/embed/"],.message-body a[href*="turbo.co/embed/"]',
			'.message-attachments a[href*="turbo.cr/d/"],.message-attachments a[href*="turbo.co/d/"]',
			'.message-attachments a[href*="turbo.cr/v/"],.message-attachments a[href*="turbo.co/v/"]',
			'.message-attachments a[href*="turbo.cr/embed/"],' +
			'iframe[src*="bunkr."],' +
			'iframe[data-src*="bunkr."],' +
			'.message-body a[href*="bunkr."][href*="/f/"],' +
			'.message-body a[href*="bunkr."][href*="/v/"],' +
			'.message-body a[href*="bunkr."][href*="/d/"],' +
			'.message-attachments a[href*="bunkr."][href*="/f/"],' +
			'.message-attachments a[href*="bunkr."][href*="/v/"],' +
			'iframe[src*="turbo.cr/"],' +
			'iframe[data-src*="turbo.cr/"],' +
			'iframe[src*="cyberdrop."],' +
			'iframe[data-src*="cyberdrop."],' +
			'iframe[src*="cyberdrop.cr/e/"],' +
			'iframe[data-src*="cyberdrop.cr/e/"],' +
			'.message-body iframe[src*="cyberdrop."],' +
			'.message-body iframe[data-src*="cyberdrop."],' +
			'.message-body a[href*="cyberdrop."],' +
			'.message-attachments a[href*="cyberdrop."]'
		].join(',');
		const MEDIA_SEL=IMG_SEL+','+VIDEO_SEL;

		const getRedgifsId=element=>{
			if(!(element instanceof Element))return'';

			const candidates=[];
			const add=e=>{
				if(!e)return;
				['src','href','data-src','data-url','onclick'].forEach(a=>{
					const v=e.getAttribute?.(a);
					if(v)candidates.push(v);
				});
			};

			add(element);
			add(element.closest?.('[onclick]'));
			add(element.closest?.('a[href]'));
			element.querySelectorAll?.('iframe[src*="redgifs.com"],iframe[data-src*="redgifs.com"]').forEach(add);

			for(const value of candidates){
				const m=REDGIFS_RE.exec(value);
				if(m)return m[1].toLowerCase().replace(/-mobile$/,'');
			}
			return'';
		};

		const getMediaSource=element=>{
			if(!element)return'';
			if(element.tagName==='VIDEO'){
				return element.dataset?.scmaSrc||element.currentSrc||element.getAttribute('src')||element.querySelector('source[src]')?.src||element.getAttribute('data-src')||'';
			}
			if(element.tagName==='IFRAME'){
				const current=element.dataset?.scmaSrc||element.getAttribute('src')||'';
				if(current&&current!=='about:blank')return current;
				return element.getAttribute('data-src')||element.getAttribute('data-url')||current||'';
			}
			if(element.tagName==='A')return element.href||element.getAttribute('href')||'';
			const frame=element.querySelector?.('iframe');
			if(frame)return getMediaSource(frame);
			return element.getAttribute?.('href')||element.getAttribute?.('src')||'';
		};

		/* CYBERDROP + TURBO.CR MEDIA RESOLUTION */

		const cyberdropInfoCache=new Map();
		const cyberdropDetailsCache=new Map();

		const getCyberdropFileId=value=>{
			try{
				const u=new URL(value,location.href);
				if(!/(^|\.)cyberdrop\.(?:cr|me|to|cc|ch|nl|cloud)$/i.test(u.hostname))return'';
				const match=u.pathname.match(/^\/(?:[ef]\/|api\/file\/d\/)([^/]+)/i);
				return match?decodeURIComponent(match[1]):'';
			}catch{return'';}
		};

		const getCyberdropPageUrl=(id,kind='f')=>'https://cyberdrop.cr/'+kind+'/'+encodeURIComponent(id);

		const cyberdropRequestText=(url,referer='https://cyberdrop.cr/')=>new Promise((resolve,reject)=>{
			try{
				GM_xmlhttpRequest({
					method:'GET',url,
					headers:{Accept:'application/json, text/plain, text/html, */*',Referer:referer},
					responseType:'text',timeout:20000,anonymous:false,
					onload:r=>{
						const body=String(r.responseText||r.response||'');
						if(r.status>=200&&r.status<300)resolve({status:r.status,text:body,headers:r.responseHeaders||''});
						else reject(new Error('Cyberdrop returned HTTP '+r.status));
					},
					onerror:()=>reject(new Error('Could not contact Cyberdrop.')),
					ontimeout:()=>reject(new Error('Cyberdrop request timed out.'))
				});
			}catch(error){reject(error);}
		});

		const cyberdropDataObjects=data=>{
			const list=[];
			const add=o=>{if(o&&typeof o==='object'&&!Array.isArray(o)&&!list.includes(o))list.push(o);};
			add(data);add(data?.data);add(data?.file);add(data?.data?.file);add(data?.result);add(data?.result?.file);
			return list;
		};

		const getCyberdropInfo= id=>{
			if(!id)return Promise.resolve(null);
			if(cyberdropInfoCache.has(id))return cyberdropInfoCache.get(id);
			const promise=(async()=>{
				try{
					const response=await cyberdropRequestText('https://api.cyberdrop.cr/api/file/info/'+encodeURIComponent(id),getCyberdropPageUrl(id));
					const data=JSON.parse(response.text||'{}');
					if(data?.error||data?.success===false)throw new Error(data.message||'Cyberdrop file information unavailable.');
					return data;
				}catch(error){
					console.warn('[SimpCity Media Assistant] Cyberdrop file info:',error);
					return null;
				}
			})();
			cyberdropInfoCache.set(id,promise);
			return promise;
		};

		const getCyberdropMediaDetails=async value=>{
			const id=getCyberdropFileId(value);
			if(!id)return null;
			if(cyberdropDetailsCache.has(id))return cyberdropDetailsCache.get(id);
			const promise=(async()=>{
				const pageUrl=getCyberdropPageUrl(id,'f');
				const info=await getCyberdropInfo(id);
				const objects=cyberdropDataObjects(info);
				let name='';
				let directUrl='';
				let authUrl='';
				let mimeType='';
				let previewUrl='';
				for(const obj of objects){
					name=name||obj.name||obj.filename||obj.fileName||obj.original_filename||obj.originalFilename||'';
					directUrl=directUrl||obj.url||obj.downloadUrl||obj.download_url||obj.direct_url||'';
					authUrl=authUrl||obj.auth_url||obj.authUrl||'';
					mimeType=mimeType||obj.mime_type||obj.mimeType||obj.content_type||'';
					previewUrl=previewUrl||obj.thumbnail_url||obj.thumbnailUrl||obj.thumbnail||obj.thumb_url||obj.thumbUrl||obj.preview_url||obj.previewUrl||obj.preview||obj.poster||obj.cover_url||obj.coverUrl||'';
				}
				previewUrl=normalizeProviderPreviewUrl(previewUrl,'https://cyberdrop.cr/');
				const apiBase='https://api.cyberdrop.cr';
				if(authUrl&&!/^https?:\/\//i.test(authUrl)){
					try{authUrl=new URL(authUrl,apiBase).href;}catch{}
				}
				const authCandidates=[];
				if(authUrl)authCandidates.push(authUrl);
				authCandidates.push(apiBase+'/api/file/auth/'+encodeURIComponent(id));
				for(const candidate of authCandidates){
					if(directUrl)break;
					try{
						const authResponse=await cyberdropRequestText(candidate,pageUrl);
						const authData=JSON.parse(authResponse.text||'{}');
						const authObjects=cyberdropDataObjects(authData);
						for(const obj of authObjects){
							directUrl=directUrl||obj.url||obj.file||obj.downloadUrl||obj.download_url||'';
							name=name||obj.name||obj.filename||obj.fileName||obj.original_filename||'';
						}
						if(directUrl)break;
					}catch{}
				}
				if(directUrl&&directUrl.startsWith('//'))directUrl='https:'+directUrl;
				if(directUrl&&directUrl.startsWith('/'))directUrl=new URL(directUrl,apiBase).href;
				if(!/^https?:\/\//i.test(directUrl))directUrl='';
				return{
					id,url:directUrl,pageUrl,filename:String(name||''),mimeType:String(mimeType||''),previewUrl
				};
			})();
			cyberdropDetailsCache.set(id,promise);
			return promise;
		};

		const getTurboVideoId=value=>{
			try{
				const u=new URL(value,location.href);
				if(!/(^|\.)turbo\.(?:cr|co)$/i.test(u.hostname))return'';
				const match=u.pathname.match(/^\/(?:d|embed|v)\/([^/]+)/i);
				return match?decodeURIComponent(match[1]):'';
			}catch{return'';}
		};
		const getTurboThumbnailUrl=value=>{
			const id=getTurboVideoId(value);
			return id?'https://cdn.turbo.cr/thumbs/'+encodeURIComponent(id)+'.jpg':'';
		};

		const normalizeProviderPreviewUrl=(value,baseUrl)=>{
			if(!value)return'';
			const raw=String(value).trim().replace(/^url\([\"']?|[\"']?\)$/g,'').replace(/&amp;/g,'&');
			if(!raw||/^(?:data:|blob:|javascript:)/i.test(raw))return'';
			try{
				const url=new URL(raw,baseUrl||location.href);
				return ['http:','https:'].includes(url.protocol)?url.href:'';
			}catch{return'';}
		};
		const extractProviderPreviewFromDocument=(doc,baseUrl)=>{
			if(!doc)return'';
			const selectors=[
				'meta[property=\"og:image\"]','meta[property="og:image:secure_url"]',
				'meta[name=\"twitter:image\"]','meta[name=\"twitter:image:src\"]',
				'meta[property=\"og:video:thumbnail\"]','meta[itemprop=\"thumbnailUrl\"]',
				'video[poster]','video[data-poster]','img[data-preview]','img[data-thumbnail]','img[data-thumb]',
				'img[class*=\"preview\" i]','img[class*=\"thumb\" i]','img[class*=\"poster\" i]'
			];
			for(const selector of selectors){
				let node=null;try{node=doc.querySelector(selector);}catch{}
				if(!node)continue;
				const raw=node.tagName==='VIDEO'?(node.getAttribute('poster')||node.getAttribute('data-poster')):
				node.tagName==='IMG'?(node.currentSrc||node.getAttribute('src')||node.getAttribute('data-src')||node.getAttribute('data-original')||node.getAttribute('data-thumbnail')||node.getAttribute('data-thumb')):
				(node.getAttribute('content')||node.getAttribute('href'));
				const url=normalizeProviderPreviewUrl(raw,baseUrl);
				if(url)return url;
			}
			// Some providers publish their poster only in inline player configuration.
			const html=doc.documentElement?.innerHTML||'';
			const patterns=[
				/[\"'](?:poster|thumbnail|thumbnail_url|thumb_url|preview|preview_url|cover_url)[\"']\s*:\s*[\"']([^\"']+)[\"']/i,
				/(?:poster|thumbnail|preview)(?:Url|URL)?\s*[:=]\s*[\"']([^\"']+)[\"']/i
			];
			for(const pattern of patterns){const match=html.match(pattern);if(match){const url=normalizeProviderPreviewUrl(match[1],baseUrl);if(url)return url;}}
			return'';
		};
		const providerPreviewPageCache=new Map();
		const fetchProviderPagePreview=value=>{
			const pageUrl=normalizeProviderPreviewUrl(value,location.href);
			if(!pageUrl||/\.(?:mp4|m4v|mov|webm|m3u8|gif|jpe?g|png|webp)(?:$|[?#])/i.test(pageUrl))return Promise.resolve('');
			if(providerPreviewPageCache.has(pageUrl))return providerPreviewPageCache.get(pageUrl);
			const promise=new Promise(resolve=>{
				try{
					GM_xmlhttpRequest({
						method:'GET',url:pageUrl,headers:{Accept:'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8'},
						responseType:'text',timeout:18000,anonymous:false,
						onload:response=>{
							if(response.status<200||response.status>=400){resolve('');return;}
							try{
								const doc=new DOMParser().parseFromString(String(response.responseText||''),'text/html');
								resolve(extractProviderPreviewFromDocument(doc,pageUrl));
							}catch{resolve('');}
						},
						onerror:()=>resolve(''),ontimeout:()=>resolve('')
					});
				}catch{resolve('');}
			});
			providerPreviewPageCache.set(pageUrl,promise);
			return promise;
		};

		const getTurboPreviewFromData=data=>{
			const queue=[{value:data,depth:0}];
			const visited=new Set();
			const keys=['poster','poster_url','posterUrl','thumbnail','thumbnail_url','thumbnailUrl','thumb','thumb_url','thumbUrl','preview','preview_url','previewUrl','vthumbnail','cover','cover_url','coverUrl','image','image_url','imageUrl'];
			while(queue.length){
				const entry=queue.shift();
				const value=entry?.value;
				if(!value||typeof value!=='object'||visited.has(value)||entry.depth>5)continue;
				visited.add(value);
				for(const key of keys){
					const raw=value[key];
					if(typeof raw==='string'){
						const normalized=normalizeProviderPreviewUrl(raw,'https://turbo.cr/');
						if(normalized)return normalized;
					}
				}
				if(Array.isArray(value)){
					for(const child of value)if(child&&typeof child==='object')queue.push({value:child,depth:entry.depth+1});
				}else{
					for(const child of Object.values(value))if(child&&typeof child==='object')queue.push({value:child,depth:entry.depth+1});
				}
			}
			return '';
		};

		const providerImageObjectUrlCache=new Map();
		const providerImageRequestCache=new Map();
		const fetchProviderImageAsObjectUrl=(value,referer='')=>{
			const url=normalizeProviderPreviewUrl(value,referer||location.href);
			if(!url||/^(?:data:|blob:)/i.test(url))return Promise.resolve(url||'');
			if(providerImageObjectUrlCache.has(url))return Promise.resolve(providerImageObjectUrlCache.get(url));
			if(providerImageRequestCache.has(url))return providerImageRequestCache.get(url);
			const promise=new Promise(resolve=>{
				const finish=(payload,headerType='')=>{
					const verify=async()=>{
						let bytes=null;
						let type=String(headerType||'').split(';')[0].trim().toLowerCase();
						try{
							if(payload&&typeof payload.size==='number'&&typeof payload.slice==='function'){
								type=type||String(payload.type||'').toLowerCase();
								bytes=new Uint8Array(await payload.slice(0,32).arrayBuffer());
							}else if(payload instanceof ArrayBuffer){
								bytes=new Uint8Array(payload.slice(0,32));
							}else if(ArrayBuffer.isView(payload)){
								bytes=new Uint8Array(payload.buffer,payload.byteOffset,Math.min(payload.byteLength,32));
							}else if(typeof payload==='string'&&payload.length){
								const limit=Math.min(payload.length,32);
								bytes=new Uint8Array(limit);
								for(let i=0;i<limit;i++)bytes[i]=payload.charCodeAt(i)&255;
							}
						}catch{}
						if(!bytes||!bytes.length){resolve('');return;}
						// Some CDN edges omit or mislabel Content-Type. Verify common image
						// signatures rather than rejecting a valid response based only on headers.
						if(!(type&&type.startsWith('image/'))){
							if(bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff)type='image/jpeg';
							else if(bytes[0]===0x89&&bytes[1]===0x50&&bytes[2]===0x4e&&bytes[3]===0x47)type='image/png';
							else if(bytes[0]===0x47&&bytes[1]===0x49&&bytes[2]===0x46)type='image/gif';
							else if(bytes[0]===0x52&&bytes[1]===0x49&&bytes[2]===0x46&&bytes[8]===0x57&&bytes[9]===0x45&&bytes[10]===0x42&&bytes[11]===0x50)type='image/webp';
							else if(bytes.length>=12&&String.fromCharCode(...bytes.slice(4,8))==='ftyp'&&/avif|avis/.test(String.fromCharCode(...bytes.slice(8,16))))type='image/avif';
							else if(bytes[0]===0x42&&bytes[1]===0x4d)type='image/bmp';
							else if(String.fromCharCode(...bytes.slice(0,5)).toLowerCase()==='<svg '||String.fromCharCode(...bytes.slice(0,4)).toLowerCase()==='<svg')type='image/svg+xml';
						}
						if(!type||!type.startsWith('image/')){resolve('');return;}
						try{
							let imageBlob;
							if(payload&&typeof payload.size==='number'&&typeof payload.slice==='function'){
								imageBlob=payload.type&&String(payload.type).startsWith('image/')?payload:new Blob([payload],{type});
							}else{
								// Re-fetch the complete binary payload if the manager returned a short
								// text preview (normally GM_xmlhttpRequest returns the full ArrayBuffer).
								imageBlob=new Blob([payload],{type});
							}
							if(!imageBlob.size){resolve('');return;}
							const objectUrl=URL.createObjectURL(imageBlob);
							providerImageObjectUrlCache.set(url,objectUrl);
							resolve(objectUrl);
						}catch{resolve('');}
					};
					verify();
				};
				try{
					GM_xmlhttpRequest({
						method:'GET',url,
						headers:{Accept:'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',...(referer?{Referer:referer,Origin:'https://turbo.cr'}:{})},
						responseType:'arraybuffer',timeout:20000,anonymous:false,
						onload:r=>{
							if(r.status<200||r.status>=300){resolve('');return;}
							const headerType=String(r.responseHeaders||'').match(/(?:^|\r?\n)content-type\s*:\s*([^;\r\n]+)/i)?.[1]||'';
							const response=r.response??r.responseBlob??r.responseText??null;
							finish(response,headerType);
						},
						onerror:()=>resolve(''),ontimeout:()=>resolve('')
					});
				}catch{resolve('');}
			});
			providerImageRequestCache.set(url,promise);
			promise.then(result=>{if(!result)providerImageRequestCache.delete(url);});
			return promise;
		};

		const fetchTurboThumbnailAsObjectUrl=id=>{
			if(!id)return Promise.resolve('');
			const url=getTurboThumbnailUrl('https://turbo.cr/embed/'+encodeURIComponent(id));
			return fetchProviderImageAsObjectUrl(url,'https://turbo.cr/embed/'+encodeURIComponent(id));
		};

		const turboPageDetailsCache=new Map();
		const getTurboPageDetails=async value=>{
			const id=getTurboVideoId(value);
			if(!id)return null;
			if(turboPageDetailsCache.has(id))return turboPageDetailsCache.get(id);
			const promise=(async()=>{
				const pages=[
					'https://turbo.cr/v/'+encodeURIComponent(id),
					'https://turbo.cr/embed/'+encodeURIComponent(id)
				];
				for(const pageUrl of pages){
					try{
						const response=await cyberdropRequestText(pageUrl,pageUrl);
						const html=String(response.text||'');
						const doc=new DOMParser().parseFromString(html,'text/html');
						const candidates=[];
						const addFile=raw=>{
							if(!raw)return;
							let value=String(raw).trim().replace(/\\\//g,'/').replace(/&amp;/g,'&');
							if(!value||/^(?:data:|blob:|javascript:)/i.test(value))return;
							try{
								const url=new URL(value,pageUrl);
								if(!/^https?:$/.test(url.protocol)||!/(^|\.)turbo\.cr$/i.test(url.hostname))return;
								if(!/\.(?:mp4|m4v|mov|webm)(?:$|[?#])/i.test(url.pathname+url.search))return;
								if(!candidates.includes(url.href))candidates.push(url.href);
							}catch{}
						};
						doc.querySelectorAll('a[href],video[src],source[src],meta[content],input[value],[data-src],[data-url],[data-href]').forEach(el=>{
							['href','src','content','value','data-src','data-url','data-href'].forEach(attr=>addFile(el.getAttribute(attr)||''));
						});
						// The watch page labels the original MP4 as its "Direct file link".
						// Look for root-relative and absolute video paths in the raw page as well,
						// since some versions render the link through client-side markup.
						const patterns=[
							/(?:href|src|value|data-src|data-url|data-href)\s*=\s*["']([^"']+\.(?:mp4|m4v|mov|webm)(?:\?[^"']*)?)["']/ig,
							/["']([^"']+\.(?:mp4|m4v|mov|webm)(?:\?[^"']*)?)["']/ig
						];
						for(const re of patterns){let match;while((match=re.exec(html)))addFile(match[1]);}
						const bodyText=doc.body?.textContent||'';
						const directText=bodyText.match(/direct\s+file\s+link\s*[:：]?\s*((?:https?:\/\/[^\s]+)?\/[^\s]+\.(?:mp4|m4v|mov|webm)(?:\?[^\s]*)?)/i);
						if(directText)addFile(directText[1]);
						const previewUrl=extractProviderPreviewFromDocument(doc,pageUrl);
						if(candidates.length){
							const heading=doc.querySelector('h1')?.textContent?.trim()||doc.title||'';
							return{ id,url:candidates[0],pageUrl,originalPageUrl:new URL(value,location.href).href,filename:heading.replace(/^#\s*/,''),previewUrl };
						}
						if(previewUrl)return{ id,pageUrl,originalPageUrl:new URL(value,location.href).href,previewUrl };
					}catch(error){
						console.debug('[SimpCity Media Assistant] Turbo watch-page lookup:',error?.message||error);
					}
				}
				return null;
			})();
			turboPageDetailsCache.set(id,promise);
			return promise;
		};

		const getTurboSignedMediaDetails=async value=>{
			const id=getTurboVideoId(value);
			if(!id)return null;
			const pageUrl='https://turbo.cr/embed/'+encodeURIComponent(id);
			const originalPageUrl='https://turbo.cr/v/'+encodeURIComponent(id);
			const downloadPageUrl='https://turbo.cr/d/'+encodeURIComponent(id);
			return await new Promise((resolve,reject)=>{
				try{
					GM_xmlhttpRequest({
						method:'GET',
						url:'https://turbo.cr/api/sign?v='+encodeURIComponent(id),
						headers:{Accept:'*/*',Referer:pageUrl,'Cache-Control':'no-cache','Pragma':'no-cache'},
						timeout:30000,
						onload:r=>{
							try{
								if(r.status<200||r.status>=300)throw new Error('Turbo.cr signing endpoint returned HTTP '+r.status);
								const data=JSON.parse(r.responseText||'{}');
								const rawUrl=data?.url||data?.data?.url||data?.video?.url||'';
								const previewUrl=getTurboPreviewFromData(data);
								if((typeof rawUrl!=='string'||!rawUrl.trim())&&!previewUrl)throw new Error('Turbo.cr did not provide a signed video URL or preview.');
								const mediaUrl=rawUrl?new URL(rawUrl,pageUrl).href:'';
								if(mediaUrl&&!/^https?:\/\//i.test(mediaUrl))throw new Error('Turbo.cr returned an invalid signed video URL.');
								resolve({
									id,url:mediaUrl,pageUrl,originalPageUrl,downloadPageUrl,
									filename:data?.original_filename||data?.filename||data?.name||data?.data?.filename||data?.video?.filename||'',
									previewUrl
								});
							}catch(error){reject(error);}
						},
						onerror:()=>reject(new Error('Could not contact Turbo.cr to resolve the video.')),
						ontimeout:()=>reject(new Error('Turbo.cr video resolution timed out.'))
					});
				}catch(error){reject(error);}
			});
		};

		const getTurboMediaDetails=async value=>{
			const id=getTurboVideoId(value);
			if(!id)return null;
			// Turbo's embed player signs the CDN URL through /api/sign. Prefer a fresh
			// signed URL: watch-page direct-file paths can return HTTP 404 from the CDN.
			try{
				const signed=await getTurboSignedMediaDetails(value);
				if(signed?.url)return signed;
			}catch(error){
				console.debug('[SimpCity Media Assistant] Turbo signing endpoint unavailable; trying watch-page direct link:',error?.message||error);
			}
			try{
				const pageDetails=await getTurboPageDetails(value);
				if(pageDetails?.url)return{
					...pageDetails,
					downloadPageUrl:'https://turbo.cr/d/'+encodeURIComponent(id)
				};
			}catch(error){
				console.debug('[SimpCity Media Assistant] Turbo watch-page fallback failed:',error?.message||error);
			}
			return null;
		};

		/* BUNKR FILE IDENTIFICATION */
		const getBunkrFileId=value=>{
			try{
				const u=new URL(value,location.href);
				if(!/(^|\.)bunkrr?\.[a-z0-9.-]+$/i.test(u.hostname))return'';
				const match=u.pathname.match(/^\/(?:f|v|d|i|e)\/([^/]+)/i);
				return match?decodeURIComponent(match[1]):'';
			}catch{return'';}
		};

		/* REDGIFS API */

		const redgifsRequest=(url,headers={})=>new Promise((resolve,reject)=>{
			try{
				GM_xmlhttpRequest({
					method:'GET',url,
					headers:{Accept:'application/json',...headers},
					timeout:15000,
					onload:r=>{
						if(r.status>=200&&r.status<300)resolve(r.responseText);
						else reject(new Error('RedGIFs HTTP '+r.status));
					},
					onerror:()=>reject(new Error('RedGIFs connection failed')),
					ontimeout:()=>reject(new Error('RedGIFs request timed out'))
				});
			}catch(error){reject(error);}
		});

		const getRedgifsMeta=id=>{
			if(rgCache.has(id))return rgCache.get(id);
			const promise=(async()=>{
				for(let attempt=0;attempt<2;attempt++){
					try{
						if(!rgToken||Date.now()-rgTokenAt>6*60*60*1000){
							const auth=JSON.parse(await redgifsRequest('https://api.redgifs.com/v2/auth/temporary'));
							rgToken=auth?.token||'';
							rgTokenAt=Date.now();
							if(!rgToken)throw new Error('RedGIFs token unavailable');
						}
						const data=JSON.parse(await redgifsRequest(
							'https://api.redgifs.com/v2/gifs/'+encodeURIComponent(id),
							{Authorization:'Bearer '+rgToken}
						));
						const gif=data?.gif;
						const urls=gif?.urls||{};
						const mp4=urls.hd||urls.sd||'';
						if(!mp4)throw new Error('RedGIFs video URL unavailable');
						const previewUrl=normalizeProviderPreviewUrl(urls.poster||urls.thumbnail||urls.vthumbnail||gif.poster||gif.thumbnail||gif.poster_url||gif.thumbnail_url,'https://www.redgifs.com/');
						return{
							id,mp4,quality:urls.hd?'HD':'SD',previewUrl,
							width:gif.width||0,height:gif.height||0,
							duration:gif.duration||0,
							page:'https://www.redgifs.com/watch/'+id
						};
					}catch(error){
						rgToken='';
						if(attempt===1)console.warn('[SimpCity Media Assistant] RedGIFs:',error);
					}
				}
				return null;
			})();
			rgCache.set(id,promise);
			return promise;
		};

		const resolveExistingProviderPreview=async item=>{
			if(!item)return'';
			const immediate=downloadItemPreview(item);
			const initialCandidates=[];
			try{initialCandidates.push(...getMediaSourceCandidates(item));}catch{}
			const baseSource=getMediaSource(item?._generatedVideo||item?.el);
			if(baseSource&&!initialCandidates.includes(baseSource))initialCandidates.unshift(baseSource);
			const turboCandidate=initialCandidates.find(candidate=>getTurboVideoId(candidate));
			// For non-Turbo media, a page-provided poster is already the best available source.
			// Turbo iframe previews are resolved below so a failed guessed CDN URL cannot short-circuit lookup.
			if(immediate&&!turboCandidate)return immediate;
			if(item.kind==='redgifs'&&item.id){
				try{
					const meta=item._rgMeta||await getRedgifsMeta(item.id);
					if(meta){
						item._rgMeta=meta;
						if(meta.previewUrl){
							const preview=await fetchProviderImageAsObjectUrl(meta.previewUrl,meta.page||'https://www.redgifs.com/');
							const result=preview||meta.previewUrl;
							item._existingPreviewSource=result;
							if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
							return result;
						}
					}
				}catch{}
			}
			for(const candidate of initialCandidates){
				const turboId=getTurboVideoId(candidate);
				if(turboId){
					const embedUrl='https://turbo.cr/embed/'+encodeURIComponent(turboId);
					const pageUrl='https://turbo.cr/v/'+encodeURIComponent(turboId);
					// Turbo.cr's actual player page exposes the authoritative poster on
					// video[data-poster]. Read that page before falling back to Turbo.cr API
					// endpoints; do not guess a thumbnail URL from the video ID.
					try{
						const sourcePagePreview=await fetchProviderPagePreview(candidate);
						if(sourcePagePreview){
							const result=sourcePagePreview;
							item._turboDetails={...(item._turboDetails||{}),id:turboId,pageUrl:candidate,previewUrl:result};
							item._existingPreviewSource=result;
							if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
							return result;
						}
					}catch{}
					let details=null;
					try{details=await getTurboPageDetails(candidate);}catch{}
					item._turboDetails=details||item._turboDetails||{id:turboId,pageUrl:embedUrl};
					let previewUrl=details?.previewUrl||'';
					if(previewUrl){
						const fetched=await fetchProviderImageAsObjectUrl(previewUrl,details?.pageUrl||embedUrl);
						const result=fetched||previewUrl;
						item._existingPreviewSource=result;
						if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
						return result;
					}
					// Newer Turbo responses may expose the poster only in /api/sign JSON.
					try{
						const signed=await getTurboSignedMediaDetails(candidate);
						if(signed?.previewUrl){
							const fetched=await fetchProviderImageAsObjectUrl(signed.previewUrl,embedUrl);
							const result=fetched||signed.previewUrl;
							item._turboDetails={...(item._turboDetails||{}),...signed};
							item._existingPreviewSource=result;
							if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
							return result;
						}
					}catch{}
					// If the watch-page parser did not find a preview, inspect the embed page
					// directly for Open Graph / Twitter / player poster metadata.
					try{
						const metadataPreview=await fetchProviderPagePreview(embedUrl)||await fetchProviderPagePreview(pageUrl);
						if(metadataPreview){
							const fetched=await fetchProviderImageAsObjectUrl(metadataPreview,embedUrl);
							const result=fetched||metadataPreview;
							item._turboDetails={...(item._turboDetails||{}),id:turboId,pageUrl:embedUrl,previewUrl:result};
							item._existingPreviewSource=result;
							if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
							return result;
						}
					}catch{}
					// Last resort: request the documented Turbo thumbnail URL with a Turbo
					// embed Referer through the userscript request API, then verify image bytes.
					const thumbnail=await fetchTurboThumbnailAsObjectUrl(turboId);
					if(thumbnail){
						item._turboDetails={...(item._turboDetails||{}),id:turboId,previewUrl:thumbnail};
						item._existingPreviewSource=thumbnail;
						if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,thumbnail);
						return thumbnail;
					}
					// Last browser-native attempt: this only references Turbo's supplied
					// thumbnail file; it does not create or capture a frame from the video.
					const directThumbnail=getTurboThumbnailUrl(embedUrl);
					if(directThumbnail){
						item._turboDetails={...(item._turboDetails||{}),id:turboId,previewUrl:directThumbnail};
						item._existingPreviewSource=directThumbnail;
						if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,directThumbnail);
						return directThumbnail;
					}
					continue;
				}
				if(getCyberdropFileId(candidate)){
					try{
						const details=await getCyberdropMediaDetails(candidate);
						if(details?.previewUrl){
							const fetched=await fetchProviderImageAsObjectUrl(details.previewUrl,details.pageUrl||'https://cyberdrop.cr/');
							const result=fetched||details.previewUrl;
							item._cyberdropDetails=details;item._existingPreviewSource=result;
							if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
							return result;
						}
						const preview=await fetchProviderPagePreview(details?.pageUrl||getCyberdropPageUrl(getCyberdropFileId(candidate)));
						if(preview){
							const fetched=await fetchProviderImageAsObjectUrl(preview,details?.pageUrl||'https://cyberdrop.cr/');
							const result=fetched||preview;
							item._cyberdropDetails=details||{};item._existingPreviewSource=result;
							if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
							return result;
						}
					}catch{}
				}
				if(getBunkrFileId(candidate)){
					const preview=await fetchProviderPagePreview(candidate);
					if(preview){
						const fetched=await fetchProviderImageAsObjectUrl(preview,candidate);
						const result=fetched||preview;
						item._existingPreviewSource=result;
						if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
						return result;
					}
				}
				const url=normalizeProviderPreviewUrl(candidate,location.href);
				if(url&&!/\.(?:mp4|m4v|mov|webm|m3u8|gif|jpe?g|png|webp)(?:$|[?#])/i.test(url)){
					const preview=await fetchProviderPagePreview(url);
					if(preview){
						const fetched=await fetchProviderImageAsObjectUrl(preview,url);
						const result=fetched||preview;
						item._existingPreviewSource=result;
						if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
						return result;
					}
				}
			}
			return immediate||'';
		};

		/* MIXED IMAGE / VIDEO COLLECTION */

		const collectGalleryItems=()=>{
			const items=[];
			const seenElements=new Set();
			const seenRedgifs=new Set();

			for(const candidate of $$(MEDIA_SEL)){
				if(!(candidate instanceof Element)||!candidate.isConnected)continue;

				let el=candidate;

				// Bunkr /f/ URLs are file landing-page links, not playable media.
				// Keep them available to the download-menu resolver, but never add the
				// anchor itself as a gallery video item. Real iframe/video embeds remain
				// eligible for the gallery.
				if(el.tagName==='A' && getBunkrFileId(el.href||el.getAttribute('href')||''))continue;

				if(el.classList?.contains('generic2wide-iframe-div')){
					const inner=el.querySelector('iframe');
					if(inner)el=inner;
				}

				if(seenElements.has(el))continue;
				seenElements.add(el);

				if(el.matches(IMG_SEL)){
					const anchor=el.closest('a[href]');
					const rgId=getRedgifsId(anchor||el);
					if(rgId){
						if(!seenRedgifs.has(rgId)){
							seenRedgifs.add(rgId);
							items.push({kind:'redgifs',id:rgId,el:anchor||el});
						}
						continue;
					}
					items.push({kind:'image',el});
					continue;
				}

				const id=getRedgifsId(el);
				if(id){
					if(seenRedgifs.has(id))continue;
					seenRedgifs.add(id);
					items.push({kind:'redgifs',id,el});
					continue;
				}

				// Direct MP4/WebM/MOV links, supported provider links, and YouTube page
				// links are video records. YouTube is recognized for clear failure reporting
				// and original-page navigation; the actual video stream is not downloaded.
				if(el.tagName==='A'&&!/\.(?:mp4|webm|mov|m4v)(?:$|[?#])/i.test(el.href||'')&&!getTurboVideoId(el.href||'')&&!getCyberdropFileId(el.href||'')&&!getBunkrFileId(el.href||'')&&!getYouTubeVideoId(el.href||''))continue;
				if(el.tagName!=='VIDEO'&&el.tagName!=='IFRAME'&&el.tagName!=='A')continue;

				items.push({kind:'video',el});
			}

			items.sort((a,b)=>{
				if(a.el===b.el)return 0;
				const pos=a.el.compareDocumentPosition(b.el);
				return pos&Node.DOCUMENT_POSITION_FOLLOWING?-1:
				pos&Node.DOCUMENT_POSITION_PRECEDING?1:0;
			});
			// Preserve page-supplied posters/thumbs before Gallery View moves video and
			// iframe elements out of their original attachment wrappers.
			items.forEach(item=>{
				let preview='';
				try{preview=downloadItemPreview(item);}catch{}
				if(preview){
					item._existingPreviewSource=preview;
					if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,preview);
				}
			});
			return items;
		};

		const isGifImageItem=item=>{
			if(item?.kind!=='image')return false;
			const src=item.el?.currentSrc||item.el?.getAttribute?.('src')||item.el?.src||'';
			return /\.gif(?:$|[?#])/i.test(src);
		};

		/* EXPAND THREAD GIF PLACEHOLDERS */

		const clickedGifLoaders=new WeakSet();
		const gifLoaderText=/(?:click\s+(?:here\s+)?to\s+(?:load|view|show|see)\s+(?:(?:the|all)\s+)?(?:(?:red)?gifs?|videos?|media)(?:\s+media)?|load\s+(?:(?:all\s+)?(?:red)?gifs?)(?:\s+media)?)/i;

		const triggerRedgifsLoader=wrapper=>{
			if(!(wrapper instanceof Element)||!wrapper.isConnected)return false;
			if(!isRedgifsPlaceholder(wrapper))return false;

			// Let the real click event reach SimpCity's inline handler:
			// onclick="loadMedia(this, '//redgifs.com/ifr/...')".
			// attachGallery deliberately does NOT intercept clicks on these wrappers.
			// Using .click() preserves the expected event target and `this` value.
			try{
				if(typeof wrapper.onclick!=='function')return false;
				wrapper.click();
				return true;
			}catch(error){
				console.warn('[SimpCity Media Assistant] Could not trigger SimpCity RedGIFs loader:',error);
				return false;
			}
		};

		// Load placeholders as the reader approaches them while scrolling the thread.
		// The gallery/download actions still use loadThreadGifs() to expand everything.
		const redgifsViewportObserved=new WeakSet();
		const redgifsLoadAttempts=new WeakMap();
		let redgifsViewportObserver=null;
		let redgifsScrollFallbackFrame=0;

		const isRedgifsPlaceholder=wrapper=>
		wrapper instanceof Element&&
			  wrapper.isConnected&&
			  wrapper.matches('.generic2wide-iframe-div')&&
			  !!wrapper.querySelector('.iframe-wrapper-redgifs-info')&&
			  /loadMedia|redgifs\.com\/ifr/i.test(wrapper.getAttribute('onclick')||'');

		// RedGIFs handles ArrowUp/ArrowDown internally as volume shortcuts. If its
		// cross-origin iframe keeps keyboard focus after a click, those keys cannot
		// be intercepted by the parent document. Blur the iframe after pointer-up so
		// normal page/gallery keyboard navigation remains in control. Playback itself
		// is unaffected by blurring the frame.
		const isRedgifsFrame=frame=>{
			if(!(frame instanceof HTMLIFrameElement))return false;
			try{return /(^|\.)redgifs\.com$/i.test(new URL(frame.getAttribute('src')||frame.src,location.href).hostname);}
			catch{return /redgifs\.com/i.test(frame.getAttribute('src')||'');}
		};
		let redgifsKeyboardGuard=false;
		document.addEventListener('pointerdown',event=>{
			const target=event.target;
			const clickedRedgifsFrame=target instanceof HTMLIFrameElement&&isRedgifsFrame(target);
			const clickedRedgifsWrapper=target instanceof Element&&!!target.closest('.generic2wide-iframe-div[onclick*="loadMedia"],.generic2wide-iframe-div[onclick*="redgifs.com/ifr"]');
			if(!clickedRedgifsFrame&&!clickedRedgifsWrapper)redgifsKeyboardGuard=false;
		},true);
		document.addEventListener('pointerup',event=>{
			const target=event.target;
			const frame=target instanceof HTMLIFrameElement&&isRedgifsFrame(target)?target:
			target instanceof Element?target.closest('.generic2wide-iframe-div[onclick*="loadMedia"],.generic2wide-iframe-div[onclick*="redgifs.com/ifr"]')?.querySelector('iframe'):null;
			if(!frame||!isRedgifsFrame(frame))return;
			redgifsKeyboardGuard=true;
			setTimeout(()=>{
				try{if(document.activeElement===frame)frame.blur();}catch{}
			},80);
		},true);
		// Also neutralize volume-key shortcuts when RedGIFs has recently received a
		// click and the key event is delivered to the parent document. A click outside
		// the player clears the guard so ordinary page keyboard use is unaffected.
		document.addEventListener('keydown',event=>{
			if(event.key!=='ArrowUp'&&event.key!=='ArrowDown')return;
			const active=document.activeElement;
			if(!redgifsKeyboardGuard&&!isRedgifsFrame(active))return;
			event.preventDefault();
			event.stopImmediatePropagation();
			if(isRedgifsFrame(active))try{active.blur();}catch{}
		},true);

		const autoLoadRedgifsPlaceholder=wrapper=>{
			if(!isRedgifsPlaceholder(wrapper)||clickedGifLoaders.has(wrapper))return;

			const attempts=(redgifsLoadAttempts.get(wrapper)||0)+1;
			redgifsLoadAttempts.set(wrapper,attempts);

			if(triggerRedgifsLoader(wrapper)){
				clickedGifLoaders.add(wrapper);
				return;
			}

			// Some threads expose the placeholder before the site's loader script is
			// ready. Retry a few times while it remains near the viewport.
			if(attempts<4){
				setTimeout(()=>{
					if(!isRedgifsPlaceholder(wrapper)||clickedGifLoaders.has(wrapper))return;
					if(redgifsViewportObserver){
						redgifsViewportObserver.observe(wrapper);
					}else{
						autoLoadRedgifsPlaceholder(wrapper);
					}
				},900);
			}
		};

		const scanRedgifsNearViewport=()=>{
			if(!isThreadPage()||galleryOpen)return;
			const loadDistance=650;
			for(const wrapper of $$('.generic2wide-iframe-div[onclick*="loadMedia"], .generic2wide-iframe-div[onclick*="redgifs.com/ifr"]')){
				if(!isRedgifsPlaceholder(wrapper)||clickedGifLoaders.has(wrapper))continue;
				const rect=wrapper.getBoundingClientRect();
				if(rect.top<innerHeight+loadDistance&&rect.bottom>-loadDistance){
					autoLoadRedgifsPlaceholder(wrapper);
				}
			}
		};

		const scheduleRedgifsScrollScan=()=>{
			if(redgifsScrollFallbackFrame)return;
			redgifsScrollFallbackFrame=requestAnimationFrame(()=>{
				redgifsScrollFallbackFrame=0;
				scanRedgifsNearViewport();
			});
		};

		const observeRedgifsPlaceholders=()=>{
			if(!isThreadPage()||galleryOpen)return;

			if('IntersectionObserver' in window){
				if(!redgifsViewportObserver){
					redgifsViewportObserver=new IntersectionObserver(entries=>{
						for(const entry of entries){
							if(!entry.isIntersecting)continue;
							const wrapper=entry.target;
							redgifsViewportObserver.unobserve(wrapper);
							autoLoadRedgifsPlaceholder(wrapper);
						}
					},{root:null,rootMargin:'650px 0px 650px 0px',threshold:0});
				}

				for(const wrapper of $$('.generic2wide-iframe-div[onclick*="loadMedia"], .generic2wide-iframe-div[onclick*="redgifs.com/ifr"]')){
					if(!isRedgifsPlaceholder(wrapper)||clickedGifLoaders.has(wrapper)||redgifsViewportObserved.has(wrapper))continue;
					redgifsViewportObserved.add(wrapper);
					redgifsViewportObserver.observe(wrapper);
				}
			}else{
				scanRedgifsNearViewport();
			}
		};

		addEventListener('scroll',()=>{
			if(!('IntersectionObserver' in window))scheduleRedgifsScrollScan();
		},{passive:true});

		const loadThreadGifs=async()=>{
			let clicked=0;
			const wrappers=$$('.generic2wide-iframe-div[onclick*="loadMedia"], .generic2wide-iframe-div[onclick*="redgifs.com/ifr"]');

			// Handle the exact SimpCity markup first. The visible info span is only a
			// label; its parent wrapper owns the loadMedia(this, URL) handler.
			for(const wrapper of wrappers){
				if(!(wrapper instanceof Element)||!wrapper.isConnected||clickedGifLoaders.has(wrapper))continue;
				const label=String(wrapper.querySelector('.iframe-wrapper-redgifs-info')?.textContent||'').replace(/\s+/g,' ').trim();
				if(!wrapper.querySelector('.iframe-wrapper-redgifs-info')&&!/redgifs\.com\/ifr/i.test(wrapper.getAttribute('onclick')||''))continue;
				if(triggerRedgifsLoader(wrapper)){
					clickedGifLoaders.add(wrapper);
					clicked++;
				}
			}

			// Keep support for other site-provided GIF/video expansion controls.
			const candidates=$$('a,button,[role="button"],[onclick],.bbCodeBlock-expandLink,.js-expandLink');
			for(const el of candidates){
				if(!(el instanceof Element)||!el.isConnected||clickedGifLoaders.has(el))continue;
				if(el.matches('.generic2wide-iframe-div'))continue;
				const label=String(el.innerText||el.textContent||el.getAttribute('aria-label')||el.title||'').replace(/\s+/g,' ').trim();
				if(!gifLoaderText.test(label))continue;
				clickedGifLoaders.add(el);
				try{
					el.click();
					clicked++;
				}catch(error){
					console.warn('[SimpCity Media Assistant] Could not expand GIF placeholder:',error);
				}
			}

			// Let SimpCity replace the placeholder with the actual iframe/player.
			if(clicked){
				await delay(1200);
				await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
			}
			return clicked;
		};

		/* ------------------------------ DOWNLOAD HELPERS ------------------------------ */

		const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));

		const filenameFromUrl=url=>{

			try{

				let name=decodeURIComponent(
					new URL(url).pathname.split('/').pop()||'image'
				);

				return name.replace(
					/[<>:"/\\|?*\x00-\x1F]/g,
					'_'
				)||'SimpCity-Image';

			}catch{
				return'SimpCity-Image';
			}

		};

		// Ordner-Extension: Blob-Downloads haben keinen Host in der URL. Der
		// "@@host@@"-Marker im Dateinamen nennt den echten Bild-Host; die
		// Extension entfernt ihn beim Einsortieren wieder.
		// Auf false setzen, wenn die Ordner-Extension den Marker noch nicht kennt
		// (dann bliebe "@@host@@" im Dateinamen stehen).
		const HOST_MARKER=true;
		const withDownloadHostMarker=(sourceUrl,name)=>{
			if(!HOST_MARKER)return name;
			try{
				const host=new URL(sourceUrl).hostname.toLowerCase();
				return host?('@@'+host+'@@'+name):name;
			}catch{
				return name;
			}
		};

		// CDNs, die Downloads ohne Referer mit 403 beantworten. Dort ist ein
		// blanker GM_download sinnlos (er kann keinen Referer setzen); der
		// XHR-Weg holt die Bytes mit Referer und speichert sie als Blob.
		const REFERER_ONLY_HOSTS=[/(^|\.)cuckcapital\.cr$/i];
		const needsRefererDownload=url=>{
			try{
				return REFERER_ONLY_HOSTS.some(re=>re.test(new URL(url).hostname));
			}catch{
				return false;
			}
		};

		const extensionFromMime=mime=>({

			'image/jpeg':'jpg',
			'image/jpg':'jpg',
			'image/png':'png',
			'image/gif':'gif',
			'image/webp':'webp',
			'image/avif':'avif',
			'image/bmp':'bmp',
			'image/tiff':'tiff',
			'image/svg+xml':'svg',
			'video/mp4':'mp4',
			'video/webm':'webm',
			'video/quicktime':'mov',
			'video/x-m4v':'m4v',
			'video/mpeg':'mpg'

		})[String(mime||'').split(';')[0].trim().toLowerCase()]||'jpg';

		const responseHeader=(headers,name)=>{

			const escaped=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');

			const match=String(headers||'').match(
				new RegExp('^'+escaped+':\\s*(.+)$','im')
			);

			return match?match[1].trim():'';

		};

		const fetchMediaBlob=(url,referer,extraHeaders={})=>new Promise((resolve,reject)=>{

			try{

				GM_xmlhttpRequest({

					method:'GET',
					url,
					responseType:'blob',

					headers:{
						Accept:'image/avif,image/webp,image/apng,image/*,video/*,*/*;q=0.8',
						Referer:referer||location.href,
						...extraHeaders
					},

					timeout:60000,

					onload:r=>{

						try{

							if(r.status<200||r.status>=300){
								reject(new Error('Media server returned HTTP '+r.status));
								return;
							}

							let blob=r.response;

							if(!(blob instanceof Blob)){

								blob=new Blob(
									[blob||r.responseText],
									{
										type:responseHeader(r.responseHeaders,'content-type')||
										'application/octet-stream'
									}
								);

							}

							if(!blob.size){
								reject(new Error('The media server returned an empty file.'));
								return;
							}

							if(blob.type==='text/html'){
								reject(new Error('The server returned a webpage instead of a media file.'));
								return;
							}

							resolve({

								blob,

								contentType:
								blob.type||
								responseHeader(r.responseHeaders,'content-type'),

								contentDisposition:
								responseHeader(r.responseHeaders,'content-disposition')

							});

						}catch(error){
							reject(error);
						}

					},

					onerror:()=>reject(new Error('Could not contact the media server.')),
					ontimeout:()=>reject(new Error('The download request timed out.'))

				});

			}catch(error){
				reject(error);
			}

		});

		const DOWNLOAD_REFUSAL_CODES=new Set(['not_enabled','not_permitted','not_whitelisted']);
		const downloadErrorText=event=>{
			if(!event)return'';
			if(typeof event==='string')return event.trim();
			const details=event.details;
			const detail=typeof details==='string'
			?details.trim()
			:(typeof details?.reason==='string'?details.reason.trim():'');
			if(detail)return detail;
			const message=typeof event.message==='string'?event.message.trim():'';
			if(message)return message;
			const code=typeof event.error==='string'?event.error.trim():'';
			return code&&code!=='unknown'?code:'';
		};
		const downloadErrorIsRefusal=error=>{
			const code=String(error?.downloadCode||'').toLowerCase();
			if(DOWNLOAD_REFUSAL_CODES.has(code))return true;
			return /\b(?:not[_\s-]?(?:enabled|permitted|whitelisted)|whitelist(?:ed)?)\b/i.test(String(error?.message||''));
		};
		const downloadErrorIsCancellation=error=>{
			if(error?.cancelled)return true;
			const code=String(error?.downloadCode||'').toLowerCase();
			if(code==='abort'||code==='aborted'||code==='cancel'||code==='cancelled'||code==='canceled')return true;
			const message=String(error?.message||'').trim();
			if(/^(?:the\s+)?(?:download\s+)?abort(?:ed)?(?:\s+by\s+(?:the\s+)?user)?\.?$/i.test(message))return true;
			return /\bcancel(?:led|ed)?\b/i.test(message);
		};
		const supportsManagerBlobDownload=()=>{
			try{
				if(typeof GM_info==='undefined'||!GM_info)return false;
				if(!/tampermonkey/i.test(String(GM_info.scriptHandler||'')))return false;
				const version=String(GM_info.version||'').split('.').map(part=>parseInt(part,10)||0);
				const [major=0,minor=0,patch=0]=version;
				return major>5||(major===5&&(minor>4||(minor===4&&patch>=6226)));
			}catch{return false;}
		};
		const downloadRefusalMessage=(kind,error)=>{
			const code=String(error?.downloadCode||'').toLowerCase();
			if(code==='not_whitelisted')return 'The userscript manager does not allow this file extension. Whitelist it in the manager or use Open Original Media.';
			if(code==='not_enabled')return 'Downloads are disabled in the userscript manager for this script. Enable them or use Open Original Media.';
			if(code==='not_permitted')return 'The userscript manager is missing download permission. Grant it or use Open Original Media.';
			return 'The userscript manager did not allow the '+kind+' download ('+(code||error?.message||'unknown')+'). Use Open Original Media.';
		};
		const throwDirectDownloadBlocked=(error,kind,originalUrl)=>{
			if(error?.cancelled||downloadErrorIsCancellation(error)){
				const cancelled=new Error('Download cancelled.');
				cancelled.cancelled=true;
				throw cancelled;
			}
			if(downloadErrorIsRefusal(error)){
				const blocked=new Error(downloadRefusalMessage(kind,error));
				blocked.directDownloadFailed=true;
				blocked.originalUrl=originalUrl||'';
				throw blocked;
			}
		};

		const saveMediaBlob=(blob,name,{timeoutMs=0,sourceUrl=''}={})=>new Promise((resolve,reject)=>{

			let finished=false;
			let objectUrl='';
			let managerTimer=0;
			const downloadName=withDownloadHostMarker(sourceUrl,name);

			const cleanup=()=>{

				if(managerTimer){
					clearTimeout(managerTimer);
					managerTimer=0;
				}

				if(objectUrl){

					setTimeout(()=>{
						URL.revokeObjectURL(objectUrl);
					},60000);

					objectUrl='';

				}

			};

			const done=()=>{

				if(finished)return;

				finished=true;
				cleanup();

				resolve();

			};

			const fail=error=>{

				if(finished)return;

				finished=true;

				cleanup();

				reject(error instanceof Error?error:new Error(String(error||'Download failed.')));

			};

			const saveWithLink=()=>{

				if(finished)return;

				try{

					if(!objectUrl){
						objectUrl=URL.createObjectURL(blob);
					}

					const link=document.createElement('a');

					link.href=objectUrl;
					link.download=downloadName;
					link.style.display='none';

					document.documentElement.appendChild(link);

					link.click();

					link.remove();

					done();

				}catch(error){

					fail(error);

				}

			};

			// Tampermonkey 5.4.6226+ accepts a Blob/File directly, so the manager
			// receives the intended file name with the payload. The source is still
			// a Blob here; the direct URL path above is what avoids about:blank.
			// Older managers skip that call and use a normal download link. A gallery
			// fallback also uses a short timer in case the manager never calls back.
			if(!supportsManagerBlobDownload()){
				saveWithLink();
				return;
			}
			if(timeoutMs>0)managerTimer=setTimeout(saveWithLink,timeoutMs);
			let payload=blob;
			try{
				if(!(blob instanceof File))payload=new File([blob],downloadName,{type:blob.type||'application/octet-stream'});
			}catch{}
			try{

				GM_download({

					url:payload,
					name:downloadName,
					saveAs:false,

					onload:done,
					onerror:event=>{
						const error=new Error(downloadErrorText(event)||'Download failed.');
						error.downloadCode=typeof event?.error==='string'?event.error:'';
						if(downloadErrorIsCancellation(error)){
							error.cancelled=true;
							fail(error);
							return;
						}
						if(downloadErrorIsRefusal(error)){
							fail(error);
							return;
						}
						saveWithLink();
					},
					ontimeout:saveWithLink,

					onabort:()=>{

						const error=new Error('Download cancelled.');

						error.cancelled=true;

						fail(error);

					}

				});

			}catch(thrown){

				const error=thrown instanceof Error?thrown:new Error(String(thrown||'Download failed.'));

				if(downloadErrorIsCancellation(error)){

					error.cancelled=true;

					fail(error);

				}else if(downloadErrorIsRefusal(error)){

					fail(error);

				}else{

					saveWithLink();

				}

			}

		});

		// Save the real media URL through the userscript manager. This path never
		// uses an object URL: some managers save those as about:blank and the
		// browser then loses the original host URL. saveMediaBlob above uses a Blob
		// directly for downloads that cannot go through the manager as a URL.
		const saveRemoteMedia=(url,name,headers=null)=>new Promise((resolve,reject)=>{
			let finished=false;
			const done=()=>{
				if(finished)return;
				finished=true;
				resolve();
			};
			const fail=error=>{
				if(finished)return;
				finished=true;
				reject(error instanceof Error?error:new Error(String(error||'Download failed.')));
			};
			try{
				const options={
					url,
					name,
					saveAs:false,
					onload:done,
					onerror:event=>{
						const error=new Error(downloadErrorText(event)||'unknown');
						error.downloadCode=typeof event?.error==='string'?event.error:'';
						if(downloadErrorIsCancellation(error))error.cancelled=true;
						fail(error);
					},
					ontimeout:()=>{
						const error=new Error('The download request timed out.');
						error.timeout=true;
						fail(error);
					},
					onabort:()=>{
						const error=new Error('Download cancelled.');
						error.cancelled=true;
						fail(error);
					}
				};
				if(headers&&Object.keys(headers).length)options.headers=headers;
				GM_download(options);
			}catch(error){
				fail(error);
			}
		});

		const tryDirectMediaDownload=async(url,name,headers={})=>{
			let firstError=null;
			let lastError=null;
			// Try the manager's own request first. With no custom headers it can
			// send its page Referer, keep the real CDN URL and avoid the Blob path
			// that appears as about:blank. Only if that fails use the explicit
			// Referer, for managers that need it. Never pass an empty header object.
			const attempts=Object.keys(headers||{}).length?[null,headers]:[null];
			for(const attemptHeaders of attempts){
				try{
					await saveRemoteMedia(url,name,attemptHeaders);
					return{ok:true};
				}catch(error){
					if(error?.cancelled)throw error;
					if(!firstError)firstError=error;
					lastError=error;
					if(downloadErrorIsRefusal(error)||downloadErrorIsCancellation(error)||error?.timeout)break;
				}
			}
			return{ok:false,error:lastError,firstError};
		};

		// Videos usually carry their filename in the URL; only extensionless direct
		// video links need the fallback. Images use directImageDownloadName below.
		const directVideoDownloadName=details=>{
			let name=details.filename||filenameFromUrl(details.originalUrl);
			const knownExtension=/\.(?:jpe?g|png|gif|webp|avif|bmp|tiff?|svg|mp4|webm|mov|m4v|mpg)$/i;
			if(!knownExtension.test(name)){
				name=name.replace(/\.[a-z0-9]{2,8}$/i,'')||'SimpCity-Media';
				name+='.mp4';
			}
			return name;
		};

		// Extensionless URLs cannot name their file, and provider-resolved URLs can
		// return a 200 login/challenge page. Those cases get one HEAD request so the
		// saved file is named from Content-Type and an HTML/JSON/XML page is rejected
		// with a clear message. Ordinary extension-bearing attachments stay on the
		// one-step GM_download path. A failed HEAD keeps the URL's extension (or .jpg)
		// so a valid image is never blocked.
		const IMAGE_EXTENSION_BY_CONTENT_TYPE={
			'image/jpeg':'jpg','image/jpg':'jpg','image/png':'png','image/gif':'gif',
			'image/webp':'webp','image/avif':'avif','image/bmp':'bmp','image/tiff':'tiff',
			'image/svg+xml':'svg'
		};
		const probeImageContentType=(url,headers={})=>new Promise(resolve=>{
			let settled=false;
			const finish=value=>{
				if(settled)return;
				settled=true;
				resolve(value);
			};
			try{
				GM_xmlhttpRequest({
					method:'HEAD',
					url,
					headers:{
						Accept:'image/avif,image/webp,image/apng,image/*,*/*;q=0.8',
						...headers
					},
					timeout:6000,
					onload:r=>{
						if(!(r.status>=200&&r.status<400)){finish('');return;}
						finish(responseHeader(r.responseHeaders,'content-type').split(';')[0].trim().toLowerCase());
					},
					onerror:()=>finish(''),
					ontimeout:()=>finish(''),
					onabort:()=>finish('')
				});
			}catch{
				finish('');
			}
		});
		const downloadImageName=(name,contentType)=>{
			const base=String(name||'SimpCity-Media').replace(/\.[a-z0-9]{2,8}$/i,'')||'SimpCity-Media';
			const extension=IMAGE_EXTENSION_BY_CONTENT_TYPE[String(contentType||'').split(';')[0].trim().toLowerCase()];
			if(extension)return base+'.'+extension;
			return /\.[a-z0-9]{2,8}$/i.test(name)?name:base+'.jpg';
		};
		const directImageDownloadName=async(details,url,headers={})=>{
			const name=details.filename||filenameFromUrl(url);
			const hasExtension=/\.(?:jpe?g|png|gif|webp|avif|bmp|tiff?|svg)$/i.test(name);
			// Match the working QOL++ download: for a normal image URL, name the
			// file from the URL and call GM_download immediately. A HEAD probe is
			// unnecessary and can make the CDN reject the following download.
			// Pixhost and extensionless provider URLs still need the probe.
			if(hasExtension&&!details.pixhost)return name;
			const contentType=await probeImageContentType(url,headers);
			if(/^(?:text\/html|application\/(?:json|xhtml\+xml|xml)|text\/xml)$/i.test(contentType)){
				const error=new Error('The image link returned '+contentType+' instead of an image file. Use Open Original Media to open it from the source.');
				error.invalidMediaResponse=true;
				error.originalUrl=url;
				throw error;
			}
			return downloadImageName(name,contentType);
		};

		const fetchResolvedImageBlob=async details=>{
			if(!details?.url)throw new Error('Could not resolve the original image URL.');
			try{
				return await fetchMediaBlob(details.url,details.referer||details.pageUrl||location.href);
			}catch(firstError){
				if(details.pixhost&&details.pageUrl){
					const refreshed=await requestPixhostOriginal(details.pageUrl,{refresh:true});
					if(refreshed&&refreshed!==details.url){
						try{
							const result=await fetchMediaBlob(refreshed,details.pageUrl);
							details.url=refreshed;
							return result;
						}catch(secondError){
							throw new Error('Pixhost original image download failed: '+(secondError?.message||firstError?.message||'unknown error'));
						}
					}
					throw new Error('Pixhost original image could not be retrieved: '+(firstError?.message||'unknown error'));
				}
				throw firstError;
			}
		};


		const getGalleryMediaDetails=async item=>{
			if(!item)return null;

			if(item.kind==='image'){
				const image=item.el;
				const imageDetails=await getImageDownloadDetails(image,{resolvePage:true});
				// Prefer the exact original Gallery View selected and displayed, so a
				// click on the image saves the same (largest) file the reader sees.
				// Normalize relative data-src values before deriving a filename.
				const originalUrl=normalizeThreadImageUrl(item._galleryOriginalUrl||imageDetails?.url||'');
				if(!originalUrl)throw new Error('Could not resolve the original image URL.');
				return{
					kind:'image',
					originalUrl,
					pageUrl:imageDetails.pageUrl||location.href,
					referer:imageDetails.referer||imageDetails.pageUrl||location.href,
					pixhost:!!imageDetails.pixhost,
					goonbox:!!imageDetails.goonbox,
					id:imageDetails.id||'',
					filename:filenameFromUrl(originalUrl)
				};
			}

			if(item.kind==='redgifs'){
				const meta=item._rgMeta||await getRedgifsMeta(item.id);
				if(!meta?.mp4)throw new Error('Could not resolve the RedGIFs video URL.');
				item._rgMeta=meta;
				return{kind:'redgifs',originalUrl:meta.mp4,pageUrl:meta.page||'https://www.redgifs.com/watch/'+item.id,filename:item.id+'.mp4'};
			}

			if(item.kind==='video'){
				const media=item._generatedVideo||item.el;
				const source=getMediaSource(media);
				const youtube=getYouTubeVideoInfo(item);
				if(youtube){
					return{
						kind:'video',
						originalUrl:youtube.url,
						pageUrl:youtube.url,
						originalPageUrl:youtube.url,
						youtubeId:youtube.id,
						isYouTube:true,
						filename:'YouTube Video ('+youtube.id+')'
					};
				}
				if(!source)throw new Error('Could not locate the video URL.');

				const cyberdrop=await getCyberdropMediaDetails(source);
				if(cyberdrop){
					if(!cyberdrop.url)throw new Error('Cyberdrop could not provide a download URL. The file may be unavailable or Cyberdrop may be blocking the API request.');
					return{kind:'video',originalUrl:cyberdrop.url,pageUrl:cyberdrop.pageUrl,filename:cyberdrop.filename||filenameFromUrl(cyberdrop.url),mimeType:cyberdrop.mimeType};
				}

				const turboSource=getTurboVideoId(source)?source:getMediaSourceCandidates(item).find(candidate=>getTurboVideoId(candidate))||'';
				const turboId=getTurboVideoId(turboSource);
				const turbo=turboId?await getTurboMediaDetails(turboSource):null;
				if(turbo){
					item._turboDetails=turbo;
					item._turboDownloadPageUrl=turbo.downloadPageUrl;
					return{
						kind:'video',
						originalUrl:turbo.url,
						pageUrl:turbo.pageUrl,
						originalPageUrl:turbo.originalPageUrl,
						downloadPageUrl:turbo.downloadPageUrl,
						turboId:turbo.id,
						filename:turbo.filename||filenameFromUrl(turbo.url)
					};
				}

				if(media.tagName==='IFRAME'&&!/\.(?:mp4|webm|mov|m4v)(?:$|[?#])/i.test(source)){
					throw new Error('This embedded player does not expose a direct video file URL.');
				}

				// Relative players exist; direct downloads need an absolute media URL.
				const directSource=normalizeThreadImageUrl(source)||source;
				return{kind:'video',originalUrl:directSource,pageUrl:location.href,filename:filenameFromUrl(directSource)};
			}

			throw new Error('This media type cannot be downloaded.');
		};

		let directFallbackNoticeShown=false;
		const fallbackDownloadAdvice=()=>{
			const mode=String(GM_info?.downloadMode||'').toLowerCase();
			if(mode==='native')return 'The manager is already using Native download mode, so use Open Original Media for the exact source file.';
			return 'If the download appears as about:blank, set the userscript manager to Native download mode and retry. Tampermonkey: Settings > Downloads. Violentmonkey: Advanced.';
		};
		const downloadResolvedMedia=async(details,{directOnly=false,preferDirect=false}={})=>{
			if(details?.isYouTube){
				const error=new Error('YouTube video failed to download. Direct YouTube video downloads are not supported by this script. Use Open Original Media to watch the video on YouTube.');
				error.mediaPlatform='YouTube';
				error.youtubeVideoId=details.youtubeId||'';
				throw error;
			}
			if(!details?.originalUrl)throw new Error('Could not resolve the original media file.');
			// Gallery downloads go straight to the real media host. The Download Menu
			// keeps its fetched-blob path; only gallery actions pass directOnly.
			if(directOnly&&details.kind==='image'){
				const directUrl=normalizeThreadImageUrl(details.originalUrl);
				if(!directUrl)throw new Error('This image does not have a direct download URL.');
				details.originalUrl=directUrl;
				const directHeaders={Referer:details.referer||details.pageUrl||location.href};
				let firstError=null;
				let lastError=null;
				let lastName='';
				const attemptDirect=async(url,headers=directHeaders)=>{
					// Hotlink-CDN: direkt den XHR-Weg nehmen, damit kein
					// fehlgeschlagener Download in der Liste landet.
					if(needsRefererDownload(url))return '';
					let name;
					try{
						name=await directImageDownloadName(details,url,headers);
					}catch(error){
						// A HEAD that returns an anti-bot HTML page must not block the
						// GET fallback; the fallback rejects real HTML responses itself.
						if(error?.invalidMediaResponse){
							lastError=error;
							return'';
						}
						throw error;
					}
					lastName=name;
					const result=await tryDirectMediaDownload(url,name,headers);
					if(result.ok)return name;
					firstError=firstError||result.firstError||null;
					lastError=result.error||lastError;
					return'';
				};
				const directName=await attemptDirect(directUrl);
				if(directName)return directName;
				throwDirectDownloadBlocked(lastError,'image',details.originalUrl);
				// Cached Pixhost originals expire. Refresh the real URL once before
				// reporting that the host refused the direct download.
				if(details.pixhost&&details.pageUrl){
					try{
						const refreshed=await requestPixhostOriginal(details.pageUrl,{refresh:true});
						const refreshedUrl=normalizeThreadImageUrl(refreshed);
						if(refreshedUrl&&refreshedUrl!==details.originalUrl){
							details.originalUrl=refreshedUrl;
							details.filename=filenameFromUrl(refreshedUrl);
							const refreshedName=await attemptDirect(refreshedUrl,{Referer:details.pageUrl});
							if(refreshedName)return refreshedName;
						}
					}catch(error){
						if(error?.cancelled)throw error;
						console.debug('[SimpCity Media Assistant] Pixhost direct refresh:',error?.message||error);
					}
				}
				// A manager that refuses downloads must not be bypassed through the
				// fallback; the user has to enable it or use Open Original Media.
				throwDirectDownloadBlocked(lastError,'image',details.originalUrl);
				// Some managers use the browser download API, which ignores custom
				// Referer headers. Hotlink-protected CDNs (e.g. Goonbox) then answer 403
				// and GM_download only reports "unknown". GM_xmlhttpRequest does keep the
				// Referer, so fetch the bytes there and save them under the same name.
				// The direct manager download remains the first choice because it keeps
				// the real source URL instead of a temporary blob.
				let fallbackError=null;
				try{
					const fallback=await fetchResolvedImageBlob({
						url:details.originalUrl,
						pageUrl:details.pageUrl,
						referer:details.referer||details.pageUrl||location.href,
						pixhost:details.pixhost
					});
					const fallbackName=downloadImageName(
						lastName||details.filename||filenameFromUrl(details.originalUrl),
						fallback.contentType
					);
					await saveMediaBlob(fallback.blob,fallbackName,{timeoutMs:15000,sourceUrl:details.originalUrl});
					// Nur melden, wenn wirklich ein direkter Versuch gescheitert ist.
					// Bei Hotlink-CDN wird er bewusst übersprungen (kein Fehler).
					if((firstError||lastError)&&!directFallbackNoticeShown){
						directFallbackNoticeShown=true;
						setTimeout(()=>alert('Direct image download failed, so a fallback copy was saved.\n\n'+fallbackDownloadAdvice()),0);
					}
					return fallbackName;
				}catch(error){
					if(error?.cancelled)throw error;
					fallbackError=error;
				}
				const directFailure=firstError?.message&&!/^unknown$/i.test(firstError.message)?firstError:lastError;
				const directReason=directFailure?.message&&!/^unknown$/i.test(directFailure.message)?directFailure.message:'';
				const fallbackReason=fallbackError
				?(downloadErrorIsRefusal(fallbackError)
				  ?downloadRefusalMessage('image',fallbackError)
				  :(fallbackError.message&&!/^unknown$/i.test(fallbackError.message)?fallbackError.message:''))
				:'';
				const reason=[directReason&&'Direct: '+directReason,fallbackReason&&'Fallback: '+fallbackReason].filter(Boolean).join(' ');
				const error=new Error('The image download failed'+(reason?' ('+reason+')':'')+'. Use Open Original Media to download it from the source.');
				error.directDownloadFailed=true;
				error.originalUrl=details.originalUrl;
				throw error;
			}
			// Videos, RedGIFs and provider embeds try the real URL first, but keep
			// their existing provider-aware path as the fallback.
			if(preferDirect&&details.kind!=='image'){
				const directUrl=normalizeThreadImageUrl(details.originalUrl);
				if(directUrl){
					details.originalUrl=directUrl;
					const directHeaders={
						Referer:details.referer||details.pageUrl||location.href,
						...(details.turboId?{Accept:'*/*'}:{})
					};
					const directName=directVideoDownloadName(details);
					const directResult=await tryDirectMediaDownload(directUrl,directName,directHeaders);
					if(directResult.ok)return directName;
					throwDirectDownloadBlocked(directResult.error,'video',details.originalUrl);
				}
			}
			let result;
			if(details.pixhost){
				result=await fetchResolvedImageBlob({
					url:details.originalUrl,
					pageUrl:details.pageUrl,
					referer:details.referer,
					pixhost:true
				});
			}else try{
				result=await fetchMediaBlob(details.originalUrl,details.pageUrl||location.href,details.turboId?{Accept:'*/*'}:{});
			}catch(firstError){
				if(!details.turboId)throw firstError;
				// Signed Turbo CDN links expire. Re-sign once if the CDN rejects the first URL.
				try{
					const refreshed=await getTurboSignedMediaDetails('https://turbo.cr/v/'+encodeURIComponent(details.turboId));
					if(!refreshed?.url)throw firstError;
					result=await fetchMediaBlob(refreshed.url,refreshed.pageUrl||'https://turbo.cr/embed/'+encodeURIComponent(details.turboId),{Accept:'*/*'});
					details.originalUrl=refreshed.url;
					if(refreshed.filename)details.filename=refreshed.filename;
				}catch(retryError){
					const pageUrl=details.downloadPageUrl||'https://turbo.cr/d/'+encodeURIComponent(details.turboId);
					const error=new Error('Turbo.cr rejected the direct media download ('+(retryError?.message||firstError?.message||'unknown error')+'). Open the Turbo download page to complete its download or verification step.');
					error.turboDownloadPageUrl=pageUrl;
					error.cause=retryError||firstError;
					throw error;
				}
			}
			let name=details.filename||filenameFromUrl(details.originalUrl);
			const match=(result.contentDisposition||'').match(/filename\*=(?:UTF-8'')?([^;]+)|filename="?([^";]+)"?/i);
			if(match){
				try{name=decodeURIComponent((match[1]||match[2]).replace(/^"|"$/g,''));}
				catch{name=match[1]||match[2]||name;}
			}
			if(!/\.[a-z0-9]{2,8}$/i.test(name)){
				const ext=extensionFromMime(result.contentType);
				name+='.'+ext;
			}
			await saveMediaBlob(result.blob,name,{sourceUrl:details.originalUrl});
			return name;
		};

		// Exact working pattern from QOL++: take the URL the Gallery View is
		// already displaying (or the resolved original), derive the filename from
		// that URL, and call GM_download with no headers or probing. Do this before
		// the slower provider lookup so the manager still has the click's download
		// context and never turns the image into an about:blank Blob first.
		const quickGalleryImageDownload=item=>{
			if(!item||item.kind!=='image'||typeof GM_download!=='function')return '';
			const displayed=currentItem()===item
			?normalizeThreadImageUrl(zoomImage.currentSrc||zoomImage.getAttribute('src')||'')
			:'';
			const threadSource=normalizeThreadImageUrl(galleryImageSource(item));
			const rawUrl=item._galleryOriginalUrl||(displayed&&displayed!==threadSource?displayed:'');
			const url=normalizeThreadImageUrl(legacyFullSizeUrl(rawUrl));
			if(!url)return '';
			// Hotlink-CDN: kein blanker GM_download, sondern die Fallback-Kette
			// des Aufrufers (XHR mit Referer + Blob) nutzen.
			if(needsRefererDownload(url))return '';
			const name=downloadImageName(filenameFromUrl(url)||'SimpCity-Media','');
			// This is the actual QOL++ call: bare GM_download, real URL, no
			// headers, no HEAD probe and no Blob. A synchronous refusal falls back
			// to the provider-aware path in the caller.
			try{
				GM_download({url,name,saveAs:false});
				return name;
			}catch{return'';}
		};
		const downloadOneMedia=async(item,options)=>downloadResolvedMedia(await getGalleryMediaDetails(item),options);

		/* ------------------------------ GALLERY DOM ------------------------------ */

		const zoomOverlay=document.createElement('div');
		zoomOverlay.id='sc-zoom-overlay';

		const zoomImage=document.createElement('img');
		zoomImage.draggable=false;
		zoomImage.loading='eager';
		zoomImage.decoding='async';
		try{zoomImage.fetchPriority='high';}catch{}
		zoomImage.style.transform='translate3d(0,0,0) scale(1)';

		const zoomNative=document.createElement('div');
		zoomNative.className='sc-gallery-native';
		zoomNative.style.display='none';

		const mediaHold=document.createElement('div');
		mediaHold.id='sc-gallery-media-hold';
		mediaHold.style.display='none';
		document.documentElement.appendChild(mediaHold);

		// Keep each visited gallery player mounted for the lifetime of the gallery.
		// Reparenting an iframe on every selection causes its document to reload; keeping
		// it in its own hidden wrapper preserves its player state and already-loaded media.
		const galleryMediaCache=new Map();
		let activeGalleryMedia=null;
		const galleryEmptyMessage=document.createElement('div');
		galleryEmptyMessage.id='sc-gallery-empty-message';
		const galleryEmptyMessageText=document.createElement('span');
		galleryEmptyMessageText.textContent='No media is currently visible. Use the filter buttons to show images or GIFs/videos again.';
		galleryEmptyMessage.appendChild(galleryEmptyMessageText);
		galleryEmptyMessage.style.display='none';
		const zoomStage=document.createElement('div');
		zoomStage.id='sc-gallery-stage';
		const galleryLoading=document.createElement('div');
		galleryLoading.id='sc-gallery-loading';
		galleryLoading.setAttribute('role','status');
		galleryLoading.setAttribute('aria-label','Loading original media');
		zoomStage.append(zoomImage,zoomNative,galleryLoading);
		zoomOverlay.append(zoomStage,galleryEmptyMessage);

		document.documentElement.appendChild(zoomOverlay);

		const closeGalleryButton=document.createElement('div');
		closeGalleryButton.id='sc-close-zoom-btn';
		closeGalleryButton.textContent='Close Gallery';
		document.documentElement.appendChild(closeGalleryButton);

		const leftArrow=document.createElement('div');
		leftArrow.id='sc-zoom-arrow-left';
		leftArrow.textContent='';
		leftArrow.setAttribute('role','button');
		leftArrow.setAttribute('aria-label','Previous media');
		leftArrow.tabIndex=0;
		document.documentElement.appendChild(leftArrow);

		const rightArrow=document.createElement('div');
		rightArrow.id='sc-zoom-arrow-right';
		rightArrow.textContent='';
		rightArrow.setAttribute('role','button');
		rightArrow.setAttribute('aria-label','Next media');
		rightArrow.tabIndex=0;
		document.documentElement.appendChild(rightArrow);

		const counter=document.createElement('div');
		counter.id='sc-counter';
		document.documentElement.appendChild(counter);

		/* SMOOTH GALLERY TRANSFORM */

		const activeViewer=()=>zoomNative.style.display==='flex'?zoomNative:zoomImage;

		const scheduleGalleryTransform=()=>{

			if(galleryRenderFrame!==null)return;

			galleryRenderFrame=requestAnimationFrame(()=>{

				galleryRenderFrame=null;

				const transform=
					  `translate3d(${galleryPanX}px,${galleryPanY}px,0) scale(${galleryScale})`;

				zoomImage.style.transform=transform;
				zoomNative.style.transform=transform;

			});

		};

		const resetGalleryTransform=()=>{

			galleryScale=1;
			galleryPanX=0;
			galleryPanY=0;

			scheduleGalleryTransform();

		};

		const zoomGalleryAt=(x,y,factor)=>{

			if(!galleryOpen)return;

			const old=galleryScale;
			const next=clamp(old*factor,.5,100);

			if(Math.abs(next-old)<.0001)return;

			const r=activeViewer().getBoundingClientRect();

			const ox=x-(r.left+r.width/2);
			const oy=y-(r.top+r.height/2);

			const ratio=next/old;

			galleryPanX-=ox*(ratio-1);
			galleryPanY-=oy*(ratio-1);

			galleryScale=next;

			scheduleGalleryTransform();

		};

		/* GALLERY ACTIONS */

		const galleryTools=document.createElement('div');
		galleryTools.id='sc-zoom-tools';

		const galleryFilterRow=document.createElement('div');
		galleryFilterRow.className='sc-gallery-filter-row';

		const hideGalleryImagesButton=document.createElement('button');
		hideGalleryImagesButton.type='button';
		hideGalleryImagesButton.textContent='Hide Images';

		const hideGalleryGifsButton=document.createElement('button');
		hideGalleryGifsButton.type='button';
		hideGalleryGifsButton.textContent='Hide GIFs';

		const hideGalleryVideosButton=document.createElement('button');
		hideGalleryVideosButton.type='button';
		hideGalleryVideosButton.textContent='Hide Videos';

		galleryFilterRow.append(hideGalleryImagesButton,hideGalleryGifsButton,hideGalleryVideosButton);

		const openOriginalButton=document.createElement('button');
		openOriginalButton.type='button';
		openOriginalButton.textContent='Open Original Media';

		const gotoPostButton=document.createElement('button');
		gotoPostButton.type='button';
		gotoPostButton.textContent='Go To Post';

		const galleryFileViewButton=document.createElement('button');
		galleryFileViewButton.type='button';
		galleryFileViewButton.className='sc-gallery-file-view-button';
		galleryFileViewButton.textContent='Show File View';
		galleryFileViewButton.setAttribute('aria-pressed','false');

		galleryFileViewButton.title='Show or hide the gallery file preview strip';

		const downloadImageButton=document.createElement('button');
		downloadImageButton.type='button';
		downloadImageButton.textContent='Download';

		galleryTools.append(
			galleryFilterRow,
			openOriginalButton,
			gotoPostButton,
			galleryFileViewButton,
			downloadImageButton
		);

		document.documentElement.appendChild(galleryTools);

		const GALLERY_UI_HIDDEN_STORAGE_KEY='scma_gallery_ui_hidden_v1';
		let galleryUiHidden=false;
		try{galleryUiHidden=GM_getValue(GALLERY_UI_HIDDEN_STORAGE_KEY,false)===true;}catch{}
		const hideGalleryUiButton=document.createElement('button');
		hideGalleryUiButton.id='sc-gallery-hide-ui';
		hideGalleryUiButton.type='button';
		hideGalleryUiButton.textContent=galleryUiHidden?'Show UI':'Hide UI';
		hideGalleryUiButton.setAttribute('aria-pressed',String(galleryUiHidden));
		hideGalleryUiButton.title='Hide or restore gallery controls. Hidden mode expands the media view.';
		const setGalleryUiHidden=hidden=>{
			galleryUiHidden=!!hidden;
			const galleryIsOpen=document.documentElement.classList.contains('sc-gallery-open');
			document.documentElement.classList.toggle('sc-gallery-ui-hidden',galleryIsOpen&&galleryUiHidden);
			if(!galleryUiHidden)document.documentElement.classList.remove('sc-gallery-info-visible-while-hidden');
			hideGalleryUiButton.textContent=galleryUiHidden?'Show UI':'Hide UI';
			hideGalleryUiButton.setAttribute('aria-pressed',String(galleryUiHidden));
			try{setStoredValue(GALLERY_UI_HIDDEN_STORAGE_KEY,galleryUiHidden);}catch(error){console.warn('[SimpCity Media Assistant] Could not save the gallery UI setting:',error);}
			updateGalleryFileViewVisibility();
		};
		hideGalleryUiButton.addEventListener('click',e=>{
			e.preventDefault();e.stopPropagation();
			setGalleryUiHidden(!galleryUiHidden);
		});
		document.documentElement.appendChild(hideGalleryUiButton);
		// Do not apply the saved gallery-only class on a normal thread page.
		// openGallery() applies it after setting sc-gallery-open.

		// Optional filmstrip of the files already collected by Gallery View. It only
		// reuses previews supplied by the source page (image URLs or native video
		// posters); it does not generate, capture, or fetch new thumbnails.
		const GALLERY_FILE_VIEW_STORAGE_KEY='galleryFileViewOpen';
		let galleryFileViewOpen=GM_getValue(GALLERY_FILE_VIEW_STORAGE_KEY,true)!==false;
		const galleryFileView=document.createElement('section');
		galleryFileView.id='sc-gallery-file-view';
		galleryFileView.setAttribute('aria-label','Gallery file previews');
		const galleryFileViewHeading=document.createElement('div');
		galleryFileViewHeading.className='sc-gallery-file-view-heading';
		const galleryFileViewTitle=document.createElement('span');
		galleryFileViewTitle.textContent='Gallery Files';
		const galleryFileViewHint=document.createElement('span');
		galleryFileViewHint.className='sc-gallery-file-view-hint';
		galleryFileViewHint.textContent='Select a file to view it';
		galleryFileViewHeading.append(galleryFileViewTitle,galleryFileViewHint);
		const galleryFileItems=document.createElement('div');
		galleryFileItems.className='sc-gallery-file-items';
		galleryFileItems.setAttribute('role','list');
		galleryFileView.append(galleryFileViewHeading,galleryFileItems);
		document.documentElement.appendChild(galleryFileView);

		let galleryFileViewLayoutFrame=null;
		const adjustGalleryPlayerForFileView=()=>{
			const visible=galleryOpen&&galleryFileViewOpen&&!galleryUiHidden;
			if(galleryFileViewLayoutFrame!==null){cancelAnimationFrame(galleryFileViewLayoutFrame);galleryFileViewLayoutFrame=null;}
			const activePlayer=activeGalleryMedia?.node||null;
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
				if(!galleryOpen||!galleryFileViewOpen||galleryUiHidden)return;
				const stripRect=galleryFileView.getBoundingClientRect();
				const reservedBottom=Math.max(window.innerWidth<=700?58:62,Math.ceil(window.innerHeight-stripRect.top+24));
				// Move the clipped media stage above the preview strip. Since zooming happens
				// inside this clipped stage, enlarged media can never spill over the strip or
				// any fixed gallery control.
				zoomStage.style.setProperty('bottom',reservedBottom+'px','important');
				const player=activeGalleryMedia?.node||null;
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

		const updateGalleryFileViewVisibility=()=>{
			const visible=galleryOpen&&galleryFileViewOpen&&!galleryUiHidden;
			galleryFileView.style.display=visible?'flex':'none';
			zoomOverlay.classList.toggle('sc-gallery-file-view-open',visible);
			adjustGalleryPlayerForFileView();
			galleryFileViewButton.textContent=galleryFileViewOpen?'Hide File View':'Show File View';
			galleryFileViewButton.setAttribute('aria-pressed',String(galleryFileViewOpen));
		};

		addEventListener('resize',adjustGalleryPlayerForFileView,{passive:true});

		const setGalleryFileViewOpen=open=>{
			galleryFileViewOpen=!!open;
			try{setStoredValue(GALLERY_FILE_VIEW_STORAGE_KEY,galleryFileViewOpen);}catch(error){console.warn('[SimpCity Media Assistant] Could not save gallery file-view setting:',error);}
			updateGalleryFileViewVisibility();
			if(galleryFileViewOpen){
				updateGalleryFileViewActive(true);
			}
		};

		galleryFileViewButton.addEventListener('click',e=>{
			e.preventDefault();e.stopPropagation();
			setGalleryFileViewOpen(!galleryFileViewOpen);
		});

		const getGalleryFilePreviewSource=item=>downloadItemPreview(item);

		const updateGalleryFileViewActive=scrollToActive=>{
			const cards=[...galleryFileItems.querySelectorAll('.sc-gallery-file-card')];
			cards.forEach((card,index)=>{
				const active=index===galleryIndex;
				card.classList.toggle('active',active);
				card.setAttribute('aria-current',active?'true':'false');
			});
			if(scrollToActive){
				const active=cards[galleryIndex];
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

		const renderGalleryFileView=()=>{
			galleryFileItems.replaceChildren();
			galleryFileViewTitle.textContent=`Gallery Files (${galleryItems.length})`;
			galleryItems.forEach((item,index)=>{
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
					if(!galleryOpen||index>=galleryItems.length)return;
					galleryIndex=index;
					showGalleryItem();
				});
				galleryFileItems.appendChild(card);
			});
			updateGalleryFileViewActive(false);
			updateGalleryFileViewVisibility();
		};

		/* ------------------------------ IMAGE INFORMATION PANEL ------------------------------ */

		const infoPanel=document.createElement('div');
		infoPanel.id='sc-zoom-info';

		infoPanel.style.resize='none';
		infoPanel.style.top=IT+'px';
		infoPanel.style.left=IL+'px';
		infoPanel.style.right='auto';
		infoPanel.style.height='auto';
		infoPanel.style.minHeight='0';

		const infoHeader=document.createElement('div');
		infoHeader.id='sc-zoom-info-header';

		const infoTitle=document.createElement('span');
		infoTitle.id='sc-zoom-info-title';
		infoTitle.textContent='Media Information';

		const infoActions=document.createElement('div');
		infoActions.className='sc-info-actions';

		const infoSizeButton=document.createElement('button');
		infoSizeButton.type='button';
		infoSizeButton.className='sc-info-action';

		const infoHideButton=document.createElement('button');
		infoHideButton.type='button';
		infoHideButton.className='sc-info-action';
		infoHideButton.textContent='Hide';

		infoActions.append(infoSizeButton,infoHideButton);

		infoHeader.append(infoTitle,infoActions);

		const infoBody=document.createElement('div');
		infoBody.id='sc-zoom-info-body';

		infoPanel.append(infoHeader,infoBody);
		document.documentElement.appendChild(infoPanel);

		const infoShowButton=document.createElement('button');
		infoShowButton.id='sc-zoom-info-show';
		infoShowButton.type='button';
		infoShowButton.textContent='Show Panel';

		document.documentElement.appendChild(infoShowButton);

		const updateInfoScale=()=>{

			infoPanel.style.setProperty('--info-scale',String(infoScale));

			infoSizeButton.textContent=infoScale+'x';

		};

		let infoPanelFitFrame=0;
		const fitInfoPanel=()=>{
			if(!galleryOpen||galleryInfoHidden)return;
			infoPanel.style.width=Math.min(IW*infoScale,viewportWidth())+'px';
			infoPanel.style.height='auto';
			// Rapid arrow navigation can request several fits in one frame. Keep only
			// the newest request so repeated layout reads do not build up behind it.
			if(infoPanelFitFrame)cancelAnimationFrame(infoPanelFitFrame);
			infoPanelFitFrame=requestAnimationFrame(()=>{
				infoPanelFitFrame=0;
				if(!galleryOpen||galleryInfoHidden)return;
				const natural=infoPanel.scrollHeight;
				const max=viewportHeight();
				infoPanel.style.height=Math.min(natural,max)+'px';
				infoPanel.style.overflowX='hidden';
				infoPanel.style.overflowY=natural>max?'auto':'hidden';
				updateInfoScale();
			});
		};

		const applyInfoSize=()=>{

			updateInfoScale();

			infoPanel.style.width=Math.min(IW*infoScale,viewportWidth())+'px';
			infoPanel.style.height='auto';
			infoPanel.style.minHeight='0';
			infoPanel.style.resize='none';

			fitInfoPanel();

			setStoredValue('galleryInfoScale',infoScale);

		};

		infoSizeButton.addEventListener('click',e=>{

			e.preventDefault();
			e.stopPropagation();

			infoScale=infoScale>=5?1:infoScale+1;

			applyInfoSize();

		});

		const updateInfoVisibility=()=>{

			if(!galleryOpen){

				infoPanel.style.display='none';
				infoShowButton.style.display='none';

				return;
			}

			if(galleryInfoHidden){

				infoPanel.style.display='none';
				infoShowButton.style.display='flex';

			}else{

				infoPanel.style.display='block';
				infoShowButton.style.display='none';

				applyInfoSize();

			}

		};

		infoHideButton.addEventListener('click',e=>{

			e.preventDefault();
			e.stopPropagation();

			galleryInfoHidden=true;
			document.documentElement.classList.remove('sc-gallery-info-visible-while-hidden');

			setStoredValue('galleryInfoHidden',true);

			updateInfoVisibility();

		});

		infoShowButton.addEventListener('click',e=>{

			e.preventDefault();
			e.stopPropagation();

			galleryInfoHidden=false;
			if(galleryUiHidden)document.documentElement.classList.add('sc-gallery-info-visible-while-hidden');
			else document.documentElement.classList.remove('sc-gallery-info-visible-while-hidden');

			setStoredValue('galleryInfoHidden',false);

			updateInfoVisibility();
			fitInfoPanel();

		});

		const renderImageInformation=image=>{

			if(!image)return;

			currentInfoImage=image;

			infoTitle.textContent='Media Information';

			const w=image.naturalWidth||0;
			const h=image.naturalHeight||0;

			const aspect=w&&h?(w/h).toFixed(3):'—';
			const mp=w&&h?(w*h/1e6).toFixed(1):'—';

			const src=image.currentSrc||image.src||'';

			const file=(src.split('/').pop()||'').split('?')[0]||'—';

			const ext=(file.match(/\.([a-z0-9]{2,8})$/i)||[])[1]||'—';

			infoBody.innerHTML=
				`<div class="sc-info-row">Resolution: ${w&&h?`${w} x ${h}`:'Loading...'}</div>`+
				`<div class="sc-info-row">Aspect Ratio: ${aspect}</div>`+
				`<div class="sc-info-row">Megapixels: ${mp}</div>`+
				`<div class="sc-info-row">Format: ${ext.toUpperCase()}</div>`+
				`<div class="sc-info-row">File: ${file}</div>`;

			updateInfoScale();

		};

		const renderRedgifsInformation=(id,meta)=>{

			infoTitle.textContent='Media Information';

			infoBody.innerHTML=
				`<div class="sc-info-row">Platform: RedGIFs</div>`+
				`<div class="sc-info-row">ID: ${id}</div>`+
				`<div class="sc-info-row">Quality: ${meta?.quality||'Resolving...'}</div>`+
				`<div class="sc-info-row">Resolution: ${meta?.width&&meta?.height?`${meta.width} x ${meta.height}`:'—'}</div>`+
				`<div class="sc-info-row">Duration: ${meta?.duration?meta.duration.toFixed(1)+' seconds':'—'}</div>`;

			updateInfoScale();

		};

		const videoInfoMetadataCache=new Map();
		const probeVideoMetadata=url=>{
			if(!url||!/^https?:\/\//i.test(url)&&!/^blob:/i.test(url))return Promise.resolve(null);
			if(videoInfoMetadataCache.has(url))return videoInfoMetadataCache.get(url);
			const promise=new Promise(resolve=>{
				let settled=false,timer=null,probe=null;
				const finish=value=>{
					if(settled)return;
					settled=true;
					clearTimeout(timer);
					try{if(probe){probe.pause();probe.removeAttribute('src');probe.load();probe.remove();}}catch{}
					resolve(value||null);
				};
				try{
					probe=document.createElement('video');
					probe.className='sc-video-info-probe';
					probe.preload='metadata';
					probe.muted=true;
					probe.playsInline=true;
					probe.setAttribute('playsinline','');
					Object.assign(probe.style,{position:'fixed',left:'-10000px',top:'-10000px',width:'2px',height:'2px',opacity:'0',pointerEvents:'none'});
					(document.body||document.documentElement).appendChild(probe);
					probe.addEventListener('loadedmetadata',()=>finish({
						width:probe.videoWidth||0,
						height:probe.videoHeight||0,
						duration:Number.isFinite(probe.duration)?probe.duration:0
					}),{once:true});
					probe.addEventListener('error',()=>finish(null),{once:true});
					timer=setTimeout(()=>finish(null),12000);
					probe.src=url;
					probe.load();
				}catch{finish(null);}
			});
			videoInfoMetadataCache.set(url,promise);
			return promise;
		};

		const resolveVideoInformationSource=async(media,item)=>{
			const candidates=[];
			const add=value=>{if(value&&!candidates.includes(value))candidates.push(value);};
			add(getMediaSource(media));
			if(item&&item.el!==media)add(getMediaSource(item.el));
			if(item){
				try{getMediaSourceCandidates(item).forEach(add);}catch{}
			}
			const turboSource=candidates.find(value=>getTurboVideoId(value));
			if(turboSource){
				try{const details=await getTurboMediaDetails(turboSource);if(details?.url)return details.url;}catch{}
			}
			const cyberdropSource=candidates.find(value=>getCyberdropFileId(value));
			if(cyberdropSource){
				try{const details=await getCyberdropMediaDetails(cyberdropSource);if(details?.url)return details.url;}catch{}
			}
			const redgifsId=getRedgifsId(item?.el||media);
			if(redgifsId){
				try{const meta=item?._rgMeta||await getRedgifsMeta(redgifsId);if(meta?.mp4)return meta.mp4;}catch{}
			}
			const direct=candidates.find(value=>/\.(?:mp4|webm|mov|m4v|ogv)(?:$|[?#])/i.test(value));
			return direct||candidates[0]||'';
		};

		const renderVideoInformation=media=>{
			if(!media)return;
			const item=currentItem();
			infoTitle.textContent='Media Information';
			const isVideo=media.tagName==='VIDEO';
			const src=getMediaSource(media)||getMediaSource(item?.el)||'';
			let host='Embedded media';
			let file='—';
			let extension='—';
			try{
				const u=new URL(src,location.href);
				host=u.hostname.replace(/^www\./,'');
				file=decodeURIComponent(u.pathname.split('/').pop()||'—');
				extension=(file.match(/\.([a-z0-9]{2,8})$/i)||[])[1]?.toUpperCase()||'—';
			}catch{}
			const immediate={
				width:isVideo?(media.videoWidth||0):0,
				height:isVideo?(media.videoHeight||0):0,
				duration:isVideo&&Number.isFinite(media.duration)?media.duration:0
			};
			const makeRow=(label,value)=>{
				const row=document.createElement('div');
				row.className='sc-info-row';
				row.dataset.infoField=label.toLowerCase().replace(/[^a-z]+/g,'-');
				row.textContent=label+': '+value;
				infoBody.appendChild(row);
				return row;
			};
			infoBody.replaceChildren();
			const platformRow=makeRow('Platform',host);
			makeRow('Type',isVideo?'HTML5 Video':media.tagName==='IFRAME'?'Embedded Player':'Linked Video');
			const resolutionRow=makeRow('Resolution',immediate.width&&immediate.height?`${immediate.width} × ${immediate.height}`:'Checking media…');
			const aspectRow=makeRow('Aspect Ratio',immediate.width&&immediate.height?(immediate.width/immediate.height).toFixed(3):'—');
			const durationRow=makeRow('Duration',immediate.duration?`${immediate.duration.toFixed(1)} seconds`:'Checking media…');
			const formatRow=makeRow('Format',extension);
			const fileRow=makeRow('File',file);
			updateInfoScale();
			const updateMetadata=meta=>{
				if(!meta||!galleryOpen)return;
				const active=currentItem();
				if(active!==item&&active?.el!==media&&active?._generatedVideo!==media&&active?._rgVid!==media)return;
				if(meta.width&&meta.height){
					resolutionRow.textContent=`Resolution: ${meta.width} × ${meta.height}`;
					aspectRow.textContent='Aspect Ratio: '+(meta.width/meta.height).toFixed(3);
				}else if(resolutionRow.textContent.endsWith('Checking media…')){
					resolutionRow.textContent='Resolution: Unavailable from source';
				}
				durationRow.textContent=meta.duration?`Duration: ${meta.duration.toFixed(1)} seconds`:'Duration: Unavailable from source';
			};
			if(immediate.width&&immediate.height||immediate.duration){
				updateMetadata(immediate);
			}
			if(!immediate.width||!immediate.height||!immediate.duration){
				resolveVideoInformationSource(media,item).then(url=>{
					if(!url)return null;
					try{
						const resolved=new URL(url,location.href);
						const resolvedFile=decodeURIComponent(resolved.pathname.split('/').pop()||'');
						const resolvedExt=(resolvedFile.match(/\.([a-z0-9]{2,8})$/i)||[])[1]?.toUpperCase()||'';
						if(resolvedExt)formatRow.textContent='Format: '+resolvedExt;
						if(resolvedFile&&resolvedFile!=='/')fileRow.textContent='File: '+resolvedFile;
						if(host==='Embedded media')platformRow.textContent='Platform: '+resolved.hostname.replace(/^www\./,'');
					}catch{}
					return probeVideoMetadata(url);
				}).then(updateMetadata).catch(()=>{});
			}
		};

		/* ------------------------------ GALLERY TRANSFORMS ------------------------------ */

		// Prepare the selected video for manual playback. Opening or navigating the
		// gallery never starts a video; playback begins only when the user presses Play.
		const prepareGalleryVideo=video=>{
			if(!(video instanceof HTMLVideoElement)||!video.isConnected)return;
			disableVideoAutoplay(video);
			applySharedVideoSettings(video,{force:true});
			try{
				video.controls=true;
				video.playsInline=true;
				video.setAttribute('playsinline','');
				video.preload='metadata';
				video.setAttribute('preload','metadata');
			}catch{}
		};

		const galleryTurboFrameLoadHooks=new WeakSet();
		const sendGalleryIframeAction=(frame,action)=>{
			if(action!=='gallery-pause-video')return;
			try{
				const frameUrl=new URL(frame.getAttribute('src')||frame.src,location.href);
				if(!/(^|\.)turbo\.(?:cr|co)$/i.test(frameUrl.hostname))return;
				frame.contentWindow?.postMessage({source:'SimpCityMediaAssistant',action},frameUrl.origin);
			}catch{}
		};

		const prepareGalleryIframe=frame=>{
			if(!(frame instanceof HTMLIFrameElement))return;
			stripIframeAutoplayPermission(frame);
			if(!galleryTurboFrameLoadHooks.has(frame)){
				galleryTurboFrameLoadHooks.add(frame);
				frame.addEventListener('load',()=>stripIframeAutoplayPermission(frame));
			}
		};

		const parkActiveGalleryMedia=()=>{
			const entry=activeGalleryMedia;
			if(!entry)return;
			entry.wrapper.style.display='none';
			if(entry.node.tagName==='VIDEO'){
				try{entry.node.pause();}catch{}
			}else if(entry.node.tagName==='IFRAME'){
				sendGalleryIframeAction(entry.node,'gallery-pause-video');
			}
			activeGalleryMedia=null;
		};

		const moveVideoIn=node=>{
			if(!node)return false;
			// Reuse the same live player when this item has already been visited. In
			// particular, never detach/reinsert an iframe after its first gallery visit.
			const cached=galleryMediaCache.get(node);
			if(cached){
				parkActiveGalleryMedia();
				cached.wrapper.style.display='flex';
				activeGalleryMedia=cached;
				if(cached.wrapper.parentNode!==zoomNative)zoomNative.appendChild(cached.wrapper);
				zoomNative.style.display='flex';
				if(cached.node.tagName==='IFRAME')prepareGalleryIframe(cached.node);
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
				autoplay:null,
				muted:node.getAttribute('muted'),
				loop:node.getAttribute('loop'),
				allow:node.tagName==='IFRAME'?stripIframeAutoplayPermission(node):null,
				playbackRate:node.tagName==='VIDEO'?(node.playbackRate||1):1,
				style:node.getAttribute('style'),
				classHad:node.classList.contains('sc-gallery-active-media'),
				parent
			};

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
				stripIframeAutoplayPermission(node);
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
			activeGalleryMedia=entry;
			zoomNative.style.display='flex';

			if(node.tagName==='IFRAME')prepareGalleryIframe(node);
			adjustGalleryPlayerForFileView();

			if(node.tagName==='VIDEO'){
				const refreshVideoInfo=()=>{
					if(galleryOpen&&(currentItem()?.el===node||currentItem()?._generatedVideo===node||currentItem()?._rgVid===node))renderVideoInformation(node);
					adjustGalleryPlayerForFileView();
				};
				node.addEventListener('loadedmetadata',refreshVideoInfo,{once:true});
				node.addEventListener('durationchange',refreshVideoInfo,{once:true});
			}else if(node.tagName==='IFRAME'){
				node.addEventListener('load',()=>{
					if(galleryOpen&&currentItem()?.el===node)fitInfoPanel();
					adjustGalleryPlayerForFileView();
				},{once:true});
			}
			return true;
		};

		const restoreMovedVideo=()=>{
			const entries=[...galleryMediaCache.values()];
			activeGalleryMedia=null;
			entries.forEach(entry=>{
				const {node,marker,saved,wrapper}=entry;
				try{
					if(node.tagName==='VIDEO'){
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

		const stopGalleryMedia=({restore=false}={})=>{
			if(restore)restoreMovedVideo();
			else parkActiveGalleryMedia();
			zoomImage.style.display='none';
			zoomNative.style.display='none';
		};
		const currentItem=()=>galleryItems[galleryIndex]||null;

		// Preload the originals around the current position. Resolving a neighbor
		// fetches its full-size candidates through the same probes the stage uses
		// and caches the chosen URL on the item, so a later step can reuse the
		// browser's image cache. Two workers keep a mixed gallery from flooding a
		// media host.
		const GALLERY_IMAGE_PRELOAD_WORKERS=2;
		const galleryImageWarmQueue=[];
		const galleryImageWarmQueued=new Set();
		let galleryImageWarmActive=0;
		let galleryImageWarmEpoch=0;
		const galleryImageSource=item=>{
			const element=item?.el;
			return element?.currentSrc||element?.getAttribute?.('src')||element?.src||'';
		};

		// Resolve the original, highest-resolution image for Gallery View. Posts
		// often display a scaled thumbnail while the full-size file sits on the
		// wrapping link, a data attribute, a srcset entry, or a provider page.
		// Candidates are loaded and measured first, and the stage only swaps when
		// the candidate is actually larger, so a stale or smaller URL can never
		// downgrade an already-correct image.
		let galleryOriginalResolveTimer=null;
		const probeGalleryImageDimensions=url=>new Promise(resolve=>{
			if(!url)return resolve(null);
			const probe=new Image();
			let finished=false;
			let timer=null;
			const finish=ok=>{
				if(finished)return;
				finished=true;
				clearTimeout(timer);
				probe.onload=null;
				probe.onerror=null;
				resolve(ok&&probe.naturalWidth>0&&probe.naturalHeight>0
						?{width:probe.naturalWidth,height:probe.naturalHeight}
						:null);
			};
			timer=setTimeout(()=>finish(false),10000);
			probe.decoding='async';
			probe.onload=()=>finish(true);
			probe.onerror=()=>finish(false);
			probe.src=url;
			if(probe.complete)setTimeout(()=>finish(probe.naturalWidth>0&&probe.naturalHeight>0),0);
		});
		const resolveGalleryOriginalSource=item=>{
			if(!item||item.kind!=='image'||!(item.el instanceof HTMLImageElement))return Promise.resolve('');
			if(item._galleryOriginalUrl)return Promise.resolve(item._galleryOriginalUrl);
			if(item._galleryOriginalPromise)return item._galleryOriginalPromise;
			const displaySource=normalizeThreadImageUrl(galleryImageSource(item));
			const displayedArea=Math.max(0,(item.el.naturalWidth||0)*(item.el.naturalHeight||0));
			const promise=(async()=>{
				const candidates=[];
				// Provider-resolved originals are real image files even when their CDN
				// path has no file extension; they still have to pass the image probe.
				const addCandidate=(value,allowExtensionless=false)=>{
					const normalized=normalizeThreadImageUrl(value);
					if(!normalized||normalized===displaySource||candidates.includes(normalized))return;
					if(!allowExtensionless&&!isDirectImageFileUrl(normalized))return;
					try{
						const url=new URL(normalized);
						if(/(^|\.)goonbox\.cr$/i.test(url.hostname)&&/^\/img\//i.test(url.pathname))return;
					}catch{return;}
					candidates.push(normalized);
				};
				// Check full-size URLs already present on the page first. This avoids a
				// provider lookup for the common wrapping-link and data-attribute cases.
				for(const value of getThreadImageSourceUrls(item.el))addCandidate(legacyFullSizeUrl(value));
				const tried=new Set();
				let probes=0;
				let best='';
				let bestArea=displayedArea;
				// Measure the bounded candidate set and keep the largest valid image. A
				// page can expose several previews (data-src, srcset) and the true original
				// is not necessarily the first candidate that happens to be larger.
				const pickLargestCandidate=async(list,limit)=>{
					let attempts=0;
					for(const candidate of list){
						if(probes>=7||attempts>=limit)break;
						if(!candidate||candidate===displaySource||tried.has(candidate))continue;
						tried.add(candidate);
						probes++;
						attempts++;
						const size=await probeGalleryImageDimensions(candidate);
						if(!size)continue;
						const area=size.width*size.height;
						const baseline=Math.max(displayedArea,(item.el.naturalWidth||0)*(item.el.naturalHeight||0));
						if(area>baseline&&area>bestArea){bestArea=area;best=candidate;}
					}
					// The page image may have finished loading while probes were running.
					const baseline=Math.max(displayedArea,(item.el.naturalWidth||0)*(item.el.naturalHeight||0));
					if(bestArea<=baseline){best='';bestArea=displayedArea;return'';}
					return best;
				};
				const localMatch=await pickLargestCandidate(candidates,4);
				// A .md/.th thumbnail maps directly to its full file. That is the provider
				// original, so an API/page lookup would only repeat work.
				const legacyDisplay=normalizeThreadImageUrl(legacyFullSizeUrl(displaySource));
				if(localMatch&&legacyDisplay&&localMatch===legacyDisplay)return localMatch;
				// Fall back to the same provider resolution used by downloads (Pixhost,
				// Goonbox, legacy .md/.th markers) so the gallery and a saved file always
				// refer to the same original media.
				try{
					const details=await getImageDownloadDetails(item.el,{resolvePage:true});
					const allowExtensionless=!!(details?.pixhost||details?.goonbox);
					addCandidate(details?.url,allowExtensionless);
					for(const value of details?.candidates||[])addCandidate(value,allowExtensionless);
				}catch(error){
					console.debug('[SimpCity Media Assistant] Gallery original lookup:',error?.message||error);
				}
				// Compare provider originals against the local best instead of assuming
				// the first larger local preview is the true original.
				const providerMatch=await pickLargestCandidate(candidates,3);
				// If nothing is larger than what the page already shows, that displayed
				// source is the authoritative file for both viewing and downloading.
				return providerMatch||localMatch||displaySource||'';
			})().catch(error=>{
				console.debug('[SimpCity Media Assistant] Gallery original lookup:',error?.message||error);
				return'';
			});
			item._galleryOriginalPromise=promise;
			promise.then(url=>{
				item._galleryOriginalPromise=null;
				if(url)item._galleryOriginalUrl=url;
			});
			return promise;
		};
		// Resolving a neighbor is itself the preload: the candidate probes fetch the
		// original bytes and leave the chosen URL on the item, so the stage does not
		// need a second, duplicate Image request.
		const pumpGalleryImageWarmQueue=()=>{
			while(galleryImageWarmActive<GALLERY_IMAGE_PRELOAD_WORKERS&&galleryImageWarmQueue.length){
				const item=galleryImageWarmQueue.shift();
				galleryImageWarmQueued.delete(item);
				if(!item||item.kind!=='image'||item._galleryOriginalUrl||item._galleryOriginalPromise)continue;
				const epoch=galleryImageWarmEpoch;
				galleryImageWarmActive++;
				let released=false;
				const release=()=>{
					if(released)return;
					released=true;
					// A gallery closed or reopened while this lookup was running. Leave
					// the new session's worker count alone.
					if(epoch!==galleryImageWarmEpoch)return;
					galleryImageWarmActive=Math.max(0,galleryImageWarmActive-1);
					pumpGalleryImageWarmQueue();
				};
				resolveGalleryOriginalSource(item).then(release,release);
			}
		};
		// Keep the next two and previous two images ready. Videos/RedGIFs in between
		// do not consume an image slot.
		const queueNearbyGalleryImageWarmup=()=>{
			if(!galleryOpen||!galleryItems.length)return;
			galleryImageWarmQueue.length=0;
			galleryImageWarmQueued.clear();
			const total=galleryItems.length;
			const queueDirection=direction=>{
				let found=0;
				for(let step=1;step<total&&found<2;step++){
					const index=((galleryIndex+direction*step)%total+total)%total;
					if(index===galleryIndex)continue;
					const item=galleryItems[index];
					if(item?.kind!=='image')continue;
					found++;
					if(item._galleryOriginalUrl||galleryImageWarmQueued.has(item))continue;
					galleryImageWarmQueue.push(item);
					galleryImageWarmQueued.add(item);
				}
			};
			queueDirection(1);
			queueDirection(-1);
			pumpGalleryImageWarmQueue();
		};

		const updateGalleryCounter=()=>{

			counter.textContent=galleryItems.length
				?`${galleryIndex+1} / ${galleryItems.length}`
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
				frame.allow='fullscreen; picture-in-picture';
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
					if(galleryOpen&&currentItem()===item)renderRedgifsInformation(item.id,null);
					return;
				}
				const video=document.createElement('video');
				video.src=meta.mp4;
				video.preload='metadata';
				video.controls=true;
				video.playsInline=true;
				video.autoplay=false;
				video.removeAttribute('autoplay');
				video.muted=true;
				video.loop=false;
				video.dataset.rgId=item.id;
				video.addEventListener('error',()=>{
					item._rgDead=true;
					if(galleryOpen&&currentItem()===item){
						createRedgifsFallback(item);
						renderRedgifsInformation(item.id,item._rgMeta||null);
					}
				},{once:true});
				mediaHold.appendChild(video);
				item._rgVid=video;
				if(galleryOpen&&currentItem()===item){
					moveVideoIn(video);
					renderRedgifsInformation(item.id,meta);
					prepareGalleryVideo(video);
					fitInfoPanel();
				}
			}).catch(error=>{
				item._rgDead=true;
				console.warn('[SimpCity Media Assistant] RedGIFs metadata:',error);
			});
		};

		const showGalleryLoading=()=>{
			galleryLoading.style.display='flex';
			zoomImage.style.visibility='hidden';
		};
		const hideGalleryLoading=()=>{
			galleryLoading.style.display='none';
			zoomImage.style.visibility='visible';
		};

		const showGalleryItem=async()=>{
			const item=currentItem();
			if(!item){
				resetGalleryTransform();
				stopGalleryMedia();
				hideGalleryLoading();
				zoomImage.removeAttribute('src');
				zoomImage.style.display='none';
				zoomNative.style.display='none';
				galleryEmptyMessage.style.display='flex';
				updateGalleryCounter();
				counter.textContent='0 / 0';
				infoTitle.textContent='Gallery Filters';
				infoBody.textContent='No media is currently visible. Use the filter buttons to show images or GIFs/videos again.';
				if(galleryOpen&&!galleryInfoHidden)fitInfoPanel();
				return;
			}
			resetGalleryTransform();
			stopGalleryMedia();
			hideGalleryLoading();
			galleryEmptyMessage.style.display='none';
			updateGalleryCounter();
			updateGalleryFileViewActive(galleryFileViewOpen&&!galleryUiHidden);
			queueNearbyGalleryImageWarmup();

			if(item.kind==='image'){
				zoomImage.style.display='block';
				showGalleryLoading();
				const source=galleryImageSource(item);
				const initialSource=item._galleryOriginalUrl||'';
				zoomImage.onload=()=>{
					if(!galleryOpen||currentItem()!==item)return;
					hideGalleryLoading();
					renderImageInformation(zoomImage);
					if(!galleryInfoHidden)fitInfoPanel();
				};
				zoomImage.onerror=()=>{
					if(!galleryOpen||currentItem()!==item)return;
					const failedUrl=zoomImage.getAttribute('src')||'';
					// An expired signed original must not poison later visits.
					if(item._galleryOriginalUrl&&failedUrl===item._galleryOriginalUrl){
						item._galleryOriginalUrl='';
						item._galleryOriginalPromise=null;
					}
					// Never leave the stage broken: fall back to the source thumbnail.
					if(source&&failedUrl!==source)zoomImage.src=source;
					else hideGalleryLoading();
				};
				if(initialSource){
					if(zoomImage.getAttribute('src')!==initialSource)zoomImage.src=initialSource;
					// Returning to an already loaded image (for example from a video)
					// does not fire onload again; reveal it without waiting for one.
					else if(zoomImage.complete)hideGalleryLoading();
				}else{
					zoomImage.removeAttribute('src');
				}
				renderImageInformation(item.el);
				// Never display the low-resolution thumbnail while the original is
				// resolving. Preloaded neighbors usually fill the stage immediately;
				// the spinner covers the remaining wait on a first view.
				if(galleryOriginalResolveTimer!==null){clearTimeout(galleryOriginalResolveTimer);galleryOriginalResolveTimer=null;}
				galleryOriginalResolveTimer=setTimeout(()=>{
					galleryOriginalResolveTimer=null;
					if(!galleryOpen||currentItem()!==item)return;
					resolveGalleryOriginalSource(item).then(original=>{
						if(!galleryOpen||currentItem()!==item)return;
						const next=original||source;
						if(!next){hideGalleryLoading();return;}
						if(zoomImage.getAttribute('src')!==next)zoomImage.src=next;
						else if(zoomImage.complete&&zoomImage.naturalWidth>0)hideGalleryLoading();
					}).catch(()=>{if(galleryOpen&&currentItem()===item)hideGalleryLoading();});
				},120);
				if(galleryOpen&&!galleryInfoHidden)fitInfoPanel();
				return;
			}

			if(item.kind==='redgifs'){
				renderRedgifsInformation(item.id,item._rgMeta||null);
				zoomNative.style.display='flex';
				if(item._rgVid&&!item._rgDead){
					moveVideoIn(item._rgVid);
					prepareGalleryVideo(item._rgVid);
				}else{
					createRedgifsFallback(item);
					primeRedgifs(item);
				}
				if(galleryOpen&&!galleryInfoHidden)fitInfoPanel();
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
						if(!galleryOpen||currentItem()!==item)return;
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
					prepareGalleryVideo(video);
				}else{
					moveVideoIn(el);
					renderVideoInformation(el);
					if(el.tagName==='VIDEO')prepareGalleryVideo(el);
					else if(el.tagName==='IFRAME')prepareGalleryIframe(el);
				}
				if(galleryOpen&&!galleryInfoHidden)fitInfoPanel();
			}
		};
		const previousGalleryImage=()=>{

			if(!galleryItems.length)return;

			galleryIndex=
				(galleryIndex-1+galleryItems.length)%galleryItems.length;

			showGalleryItem();

		};

		const nextGalleryImage=()=>{

			if(!galleryItems.length)return;

			galleryIndex=
				(galleryIndex+1)%galleryItems.length;

			showGalleryItem();

		};

		/* ------------------------------ CURRENT MEDIA ACTIONS ------------------------------ */


		const mediaDetailsForItem=async item=>{
			if(!item)return null;
			const details=await getGalleryMediaDetails(item);
			if(item.kind==='image'){
				details.image=item.el;
				details.id=getGoonboxImageId(item.el);
				details.pageUrl=getGoonboxPageUrl(item.el,details.id)||details.pageUrl;
			}
			return details;
		};

		/* OPEN ORIGINAL */

		const openOriginalMediaForItem=async(item,triggerButton=null)=>{
			const label=triggerButton?.textContent||'Open Original Media';
			if(triggerButton){triggerButton.disabled=true;triggerButton.textContent='Opening...';}
			try{
				const d=await mediaDetailsForItem(item);
				if(!d)throw new Error('No media selected.');
				// Match Gallery View: open the provider/original page, not a transient signed file URL.
				const url=d.kind==='image'
				?(d.pageUrl||d.originalUrl)
				:d.kind==='redgifs'
				?d.pageUrl
				:(d.originalPageUrl||d.pageUrl||d.originalUrl);
				if(!url)throw new Error('Could not locate the original media URL.');
				if(typeof GM_openInTab==='function')GM_openInTab(url,{active:true,insert:true});
				else window.open(url,'_blank','noopener');
				if(triggerButton)triggerButton.textContent='Opened';
				return true;
			}catch(error){
				console.error('[SimpCity Media Assistant] Open original media:',error);
				if(triggerButton)triggerButton.textContent='Open Failed';
				alert(error.message||'Could not open original media.');
				return false;
			}finally{
				if(triggerButton)setTimeout(()=>{triggerButton.disabled=false;triggerButton.textContent=label;},1500);
			}
		};

		const openOriginalImage=()=>openOriginalMediaForItem(currentItem(),openOriginalButton);

		openOriginalButton.addEventListener('click',e=>{
			e.preventDefault();
			e.stopPropagation();
			openOriginalImage();
		});

		/* GO TO POST */

		const findImagePost=el=>{
			if(!(el instanceof Element))return null;

			// XenForo posts normally use .message--post, but SimpCity's media content
			// also carries data-lb-id="post-N". Include both structures so links,
			// iframe players and native video elements can be mapped to their post.
			const direct=el.closest(
				'article.message--post, .message--post, article[data-content^="post-"], [data-content^="post-"], article.message, .message'
			);
			if(direct)return direct;

			const content=el.closest('[data-lb-id^="post-"], .message-userContent[data-lb-id]');
			if(content){
				const lbId=content.getAttribute('data-lb-id')||'';
				if(/^post-\d+$/.test(lbId)){
					const byContent=document.querySelector('[data-content="'+lbId+'"]');
					if(byContent)return byContent;
					const byId=document.getElementById('js-'+lbId)||document.getElementById(lbId);
					if(byId)return byId;
				}
				const root=content.closest('article.message, .message, article');
				if(root)return root;
				const inner=content.closest('.message-inner');
				if(inner)return inner.closest('article, .message')||inner;
				return content;
			}

			const inner=el.closest('.message-inner');
			if(inner)return inner.closest('article, .message')||inner;
			return null;
		};

		const goToPostForItem=item=>{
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
			if(galleryOpen){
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

		gotoPostButton.addEventListener('click',e=>{
			e.preventDefault();
			e.stopPropagation();
			goToCurrentImagePost();
		});

		/* DOWNLOAD CURRENT GALLERY ITEM */

		const downloadCurrentGalleryItem=async()=>{
			const label=downloadImageButton.textContent;
			downloadImageButton.disabled=true;
			downloadImageButton.textContent='Preparing...';
			try{
				downloadImageButton.textContent='Downloading...';
				const item=currentItem();
				// First use the same immediate URL download as QOL++. Only fall back
				// to the slower provider resolution if that direct manager call is
				// unavailable for this item.
				let filename=quickGalleryImageDownload(item);
				if(!filename){
					// Match the click-to-download behavior: wait for the gallery's
					// max-resolution choice before saving the current image.
					if(item?.kind==='image')await resolveGalleryOriginalSource(item);
					filename=await downloadOneMedia(item,item?.kind==='image'?{directOnly:true}:{preferDirect:true});
				}
				downloadImageButton.textContent='Downloaded';
				console.info('[SimpCity Media Assistant] Downloaded:',filename);
			}catch(error){
				if(error?.cancelled){
					console.info('[SimpCity Media Assistant] Gallery download cancelled.');
					downloadImageButton.textContent='Cancelled';
				}else{
					console.error('[SimpCity Media Assistant] Gallery download:',error);
					downloadImageButton.textContent='Download Failed';
					alert('Media download failed:\n\n'+(error.message||'Unknown error'));
				}
			}finally{
				setTimeout(()=>{downloadImageButton.disabled=false;downloadImageButton.textContent=label;},1800);
			}
		};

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

		/* ------------------------------ GALLERY FILTERS / OPEN / CLOSE ------------------------------ */

		const updateGalleryFilterButtons=()=>{
			hideGalleryImagesButton.textContent=galleryHideImages?'Show Images':'Hide Images';
			hideGalleryGifsButton.textContent=galleryHideGifs?'Show GIFs':'Hide GIFs';
			hideGalleryVideosButton.textContent=galleryHideVideos?'Show Videos':'Hide Videos';
			hideGalleryImagesButton.classList.toggle('active',galleryHideImages);
			hideGalleryGifsButton.classList.toggle('active',galleryHideGifs);
			hideGalleryVideosButton.classList.toggle('active',galleryHideVideos);
		};

		const getVisibleGalleryItems=items=>items.filter(item=>{
			if(galleryHideImages&&item.kind==='image'&&!isGifImageItem(item))return false;
			if(galleryHideGifs&&(item.kind==='redgifs'||isGifImageItem(item)||downloadItemCategory(item)==='gif'))return false;
			if(galleryHideVideos&&item.kind==='video')return false;
			return true;
		});

		const applyGalleryFilters=preferredItem=>{
			const oldIndex=galleryIndex;
			const current=preferredItem||currentItem();
			galleryItems=getVisibleGalleryItems(galleryAllItems);
			const index=current?galleryItems.indexOf(current):-1;
			galleryIndex=galleryItems.length?(index>=0?index:Math.min(oldIndex,galleryItems.length-1)):0;
			updateGalleryFilterButtons();
			renderGalleryFileView();
			showGalleryItem();
		};

		hideGalleryImagesButton.addEventListener('click',e=>{
			e.preventDefault();e.stopPropagation();
			galleryHideImages=!galleryHideImages;
			try{setStoredValue(GALLERY_HIDE_IMAGES_KEY,galleryHideImages);}catch(error){console.warn('[SimpCity Media Assistant] Could not save image filter:',error);}
			applyGalleryFilters();
		});

		hideGalleryGifsButton.addEventListener('click',e=>{
			e.preventDefault();e.stopPropagation();
			galleryHideGifs=!galleryHideGifs;
			try{setStoredValue(GALLERY_HIDE_GIFS_KEY,galleryHideGifs);}catch(error){console.warn('[SimpCity Media Assistant] Could not save GIF filter:',error);}
			applyGalleryFilters();
		});

		hideGalleryVideosButton.addEventListener('click',e=>{
			e.preventDefault();e.stopPropagation();
			galleryHideVideos=!galleryHideVideos;
			try{setStoredValue(GALLERY_HIDE_VIDEOS_KEY,galleryHideVideos);}catch(error){console.warn('[SimpCity Media Assistant] Could not save video filter:',error);}
			applyGalleryFilters();
		});

		const openGallery=async(target,postScope=null)=>{
			if(!target&&!postScope)return;
			galleryOpening=true;
			try{await loadThreadGifs();}finally{galleryOpening=false;}
			const pageItems=collectGalleryItems();
			// Keep a reference to each media item's original forum post before native
			// video/iframe elements are moved into the gallery container.
			pageItems.forEach(item=>{
				item.postElement=findImagePost(item.el)||postScope||null;
			});
			galleryAllItems=postScope?pageItems.filter(item=>postScope.contains(item.el)):pageItems;
			if(!galleryAllItems.length){
				alert(postScope?'No supported gallery media was found in this post.':'No gallery images, videos, or RedGIFs embeds were found on this page.');
				return;
			}
			let allIndex=target?galleryAllItems.findIndex(item=>item.el===target||item.el.contains?.(target)||target.contains?.(item.el)):-1;
			if(allIndex<0&&target instanceof Element){
				const id=getRedgifsId(target);
				if(id)allIndex=galleryAllItems.findIndex(item=>item.kind==='redgifs'&&item.id===id);
			}
			if(allIndex<0)allIndex=0;
			const preferredItem=galleryAllItems[allIndex]||null;
			galleryItems=getVisibleGalleryItems(galleryAllItems);
			galleryIndex=preferredItem?galleryItems.indexOf(preferredItem):0;
			if(galleryIndex<0&&galleryItems.length){
				let nearest=0,nearestDistance=Infinity;
				galleryItems.forEach((item,index)=>{
					const distance=Math.abs(galleryAllItems.indexOf(item)-allIndex);
					if(distance<nearestDistance){nearest=index;nearestDistance=distance;}
				});
				galleryIndex=nearest;
			}
			if(!galleryItems.length)galleryIndex=0;
			updateGalleryFilterButtons();
			galleryOpen=true;
			document.documentElement.classList.add('sc-gallery-open');
			document.documentElement.classList.toggle('sc-gallery-ui-hidden',galleryUiHidden);
			renderGalleryFileView();
			updateGalleryFileViewVisibility();

			resetGalleryTransform();

			panel.style.display='none';

			showMediaPanelButton.style.display='none';

			zoomOverlay.style.display='flex';

			closeGalleryButton.style.display='block';
			leftArrow.style.display='flex';
			rightArrow.style.display='flex';

			galleryTools.style.display='flex';
			hideGalleryUiButton.style.display='flex';

			showGalleryItem();
			updateInfoVisibility();

		};

		const closeGallery=()=>{

			stopGalleryMedia({restore:true});

			if(galleryOriginalResolveTimer!==null){clearTimeout(galleryOriginalResolveTimer);galleryOriginalResolveTimer=null;}
			if(galleryWheelIdleTimer!==null){clearTimeout(galleryWheelIdleTimer);galleryWheelIdleTimer=null;}
			galleryOpen=false;
			document.documentElement.classList.remove('sc-gallery-open','sc-gallery-ui-hidden','sc-gallery-info-visible-while-hidden');

			zoomOverlay.style.display='none';
			galleryEmptyMessage.style.display='none';

			closeGalleryButton.style.display='none';
			leftArrow.style.display='none';
			rightArrow.style.display='none';

			galleryTools.style.display='none';
			hideGalleryUiButton.style.display='none';
			updateGalleryFileViewVisibility();
			galleryFileView.style.display='none';
			galleryFileItems.replaceChildren();
			zoomOverlay.classList.remove('sc-gallery-file-view-open');
			// Invalidate in-flight preloads so a reopened gallery is not starved by
			// work belonging to the previous session.
			galleryImageWarmEpoch++;
			galleryImageWarmActive=0;
			galleryImageWarmQueue.length=0;
			galleryImageWarmQueued.clear();


			counter.textContent='';

			infoPanel.style.display='none';
			infoShowButton.style.display='none';

			if(panelHidden){

				panel.style.display='none';

				showMediaPanelButton.style.display='block';

			}else{

				panel.style.display='block';

				updateBackgroundStatus();
				fitDesktopPanel();

			}

			galleryItems=[];
			galleryAllItems=[];

		};

		closeGalleryButton.addEventListener('click',e=>{

			e.preventDefault();
			e.stopPropagation();

			closeGallery();

		});

		/* ------------------------------ ZOOM / PAN ------------------------------ */

		// 		zoomOverlay.addEventListener('wheel',e=>{

		// 			if(!galleryOpen)return;

		// 			e.preventDefault();
		// 			if(currentItem()?.kind!=='image')return;

		// 			let delta=e.deltaY;

		// 			if(e.deltaMode===1)delta*=16;
		// 			else if(e.deltaMode===2)delta*=innerHeight;

		// 			zoomGalleryAt(
		// 				e.clientX,
		// 				e.clientY,
		// 				Math.exp(-clamp(delta,-500,500)*.0018)
		// 			);

		// 		},{passive:false});

		// 		const startPan=e=>{

		// 			if(!galleryOpen||e.button!==0||currentItem()?.kind!=='image')return;

		// 			e.preventDefault();

		// 			galleryPanning=true;

		// 			galleryStartX=e.clientX-galleryPanX;
		// 			galleryStartY=e.clientY-galleryPanY;

		// 			activeViewer().style.cursor='grabbing';

		// 		};

		// 		zoomImage.addEventListener('mousedown',startPan);

		// 		document.addEventListener('mousemove',e=>{

		// 			if(!galleryPanning)return;

		// 			galleryPanX=e.clientX-galleryStartX;
		// 			galleryPanY=e.clientY-galleryStartY;

		// 			scheduleGalleryTransform();

		// 		});

		// 		document.addEventListener('mouseup',()=>{

		// 			if(!galleryPanning)return;

		// 			galleryPanning=false;

		// 			activeViewer().style.cursor='grab';

		// 		});

		// 		/* MOBILE PINCH ZOOM AND PAN */

		// 		let touchMode='none';
		// 		let touchLastX=0,touchLastY=0;
		// 		let touchLastDistance=0,touchLastMidX=0,touchLastMidY=0;

		// 		const touchDistance=(a,b)=>Math.hypot(
		// 			b.clientX-a.clientX,
		// 			b.clientY-a.clientY
		// 		);

		// 		const touchMidpoint=(a,b)=>({
		// 			x:(a.clientX+b.clientX)/2,
		// 			y:(a.clientY+b.clientY)/2
		// 		});

		// 		zoomOverlay.addEventListener('touchstart',e=>{

		// 			if(!galleryOpen||currentItem()?.kind!=='image')return;

		// 			if(e.touches.length>=2){

		// 				e.preventDefault();

		// 				const a=e.touches[0];
		// 				const b=e.touches[1];

		// 				const mid=touchMidpoint(a,b);

		// 				touchMode='pinch';

		// 				touchLastDistance=touchDistance(a,b);
		// 				touchLastMidX=mid.x;
		// 				touchLastMidY=mid.y;

		// 				return;
		// 			}

		// 			if(e.touches.length===1){

		// 				touchMode='pan';

		// 				touchLastX=e.touches[0].clientX;
		// 				touchLastY=e.touches[0].clientY;

		// 			}

		// 		},{passive:false});

		// 		zoomOverlay.addEventListener('touchmove',e=>{

		// 			if(!galleryOpen||currentItem()?.kind!=='image')return;

		// 			if(e.touches.length>=2){

		// 				e.preventDefault();

		// 				const a=e.touches[0];
		// 				const b=e.touches[1];

		// 				const mid=touchMidpoint(a,b);
		// 				const distance=touchDistance(a,b);

		// 				if(touchMode!=='pinch'||!touchLastDistance){

		// 					touchMode='pinch';

		// 					touchLastDistance=distance;
		// 					touchLastMidX=mid.x;
		// 					touchLastMidY=mid.y;

		// 					return;
		// 				}

		// 				galleryPanX+=mid.x-touchLastMidX;
		// 				galleryPanY+=mid.y-touchLastMidY;

		// 				zoomGalleryAt(
		// 					mid.x,
		// 					mid.y,
		// 					distance/touchLastDistance
		// 				);

		// 				touchLastDistance=distance;
		// 				touchLastMidX=mid.x;
		// 				touchLastMidY=mid.y;

		// 				scheduleGalleryTransform();

		// 				return;
		// 			}

		// 			if(e.touches.length===1&&touchMode==='pan'){

		// 				e.preventDefault();

		// 				const t=e.touches[0];

		// 				galleryPanX+=t.clientX-touchLastX;
		// 				galleryPanY+=t.clientY-touchLastY;

		// 				touchLastX=t.clientX;
		// 				touchLastY=t.clientY;

		// 				scheduleGalleryTransform();

		// 			}

		// 		},{passive:false});

		// 		zoomOverlay.addEventListener('touchend',e=>{

		// 			if(!galleryOpen||currentItem()?.kind!=='image')return;

		// 			if(e.touches.length>=2){

		// 				const a=e.touches[0];
		// 				const b=e.touches[1];

		// 				const mid=touchMidpoint(a,b);

		// 				touchMode='pinch';

		// 				touchLastDistance=touchDistance(a,b);
		// 				touchLastMidX=mid.x;
		// 				touchLastMidY=mid.y;

		// 				return;
		// 			}

		// 			if(e.touches.length===1){

		// 				touchMode='pan';

		// 				touchLastX=e.touches[0].clientX;
		// 				touchLastY=e.touches[0].clientY;

		// 				touchLastDistance=0;

		// 				return;
		// 			}

		// 			touchMode='none';
		// 			touchLastDistance=0;

		// 		},{passive:false});

		// 		zoomOverlay.addEventListener('touchcancel',()=>{

		// 			touchMode='none';
		// 			touchLastDistance=0;

		// 		},{passive:true});

		/* KEYBOARD CONTROLS */

		document.addEventListener('keydown',e=>{

			if(!galleryOpen)return;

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

			}else if(e.key==='ArrowUp'||e.key==='ArrowDown'){

				// RedGIFs uses vertical arrows for volume when its iframe has focus. Keep
				// those shortcuts from unmuting/raising the volume of embedded GIF players.
				e.preventDefault();
				e.stopImmediatePropagation();

			}

		},{capture:true});

		// Mouse wheel navigates the gallery instead of scrolling the thread.
		// Up goes to the next file, down to the previous one. Only the first
		// event of a gesture navigates; the idle timer keeps a continuous trackpad
		// swipe from skipping several files.
		document.addEventListener('wheel',e=>{
			if(!galleryOpen)return;
			if(e.ctrlKey)return;
			if(!e.deltaY)return;
			e.preventDefault();
			e.stopImmediatePropagation();
			const firstEvent=galleryWheelIdleTimer===null;
			if(galleryWheelIdleTimer!==null)clearTimeout(galleryWheelIdleTimer);
			galleryWheelIdleTimer=setTimeout(()=>{galleryWheelIdleTimer=null;},180);
			if(!firstEvent)return;
			if(e.deltaY<0)nextGalleryImage();
			else previousGalleryImage();
		},{passive:false,capture:true});

		/* CLICK NAVIGATION / RIGHT-CLICK CLOSE */

		// Mirror the QOL++ zoom controls inside Gallery View:
		//   click the image -> save the original image and advance
		//   click beside it -> advance only (no download)
		//   right-click     -> close the whole Gallery View
		const downloadGalleryImageFromClick=item=>{
			// Use the exact QOL++ direct call first while the click still has the
			// user's download context. Only if the displayed URL is not resolved yet
			// wait for the gallery's max-resolution lookup.
			const quickName=quickGalleryImageDownload(item);
			if(quickName){
				console.info('[SimpCity Media Assistant] Gallery click download:',quickName);
				return;
			}
			resolveGalleryOriginalSource(item).then(()=>downloadOneMedia(item,{directOnly:true})).then(name=>{
				console.info('[SimpCity Media Assistant] Gallery click download:',name);
			}).catch(error=>{
				if(error?.cancelled){
					console.info('[SimpCity Media Assistant] Gallery click download cancelled.');
					return;
				}
				console.warn('[SimpCity Media Assistant] Gallery click download failed:',error);
				alert('Download failed:\n\n'+(error?.message||'Unknown error'));
			});
		};

		zoomOverlay.addEventListener('click',e=>{
			if(!galleryOpen)return;
			const item=currentItem();
			if(!item)return;
			if(e.target instanceof Element&&e.target.closest('button,a,input,select,textarea'))return;
			// A click on a native player belongs to its controls; never cancel it.
			if(item.kind!=='image'&&e.target instanceof Element&&e.target.closest('video,iframe'))return;
			e.preventDefault();
			e.stopPropagation();
			if(item.kind==='image'){
				if(e.target===zoomImage)downloadGalleryImageFromClick(item);
				nextGalleryImage();
				return;
			}
			// Only the surrounding stage advances for video items.
			nextGalleryImage();
		});

		document.addEventListener('contextmenu',e=>{
			if(!galleryOpen)return;
			e.preventDefault();
			e.stopPropagation();
			closeGallery();
		},{capture:true});

		/* ------------------------------ ATTACH MEDIA ------------------------------ */

		const attachedMedia=new WeakSet();

		const postGalleryButtonsAttached=new WeakSet();
		const attachPostGalleryButtons=()=>{
			const postSelector='article.message--post, .message--post, article[data-content^="post-"], [data-content^="post-"]';
			const posts=[...new Set($$(postSelector))].filter(post=>post instanceof HTMLElement&&post.isConnected);
			posts.forEach(post=>{
				// Remove numbering left by older script versions; post numbers are no longer used.
				if(post.hasAttribute('data-sc-post-number'))post.removeAttribute('data-sc-post-number');
				const existingRow=post.querySelector(':scope > .sc-post-gallery-actions');
				if(postGalleryButtonsAttached.has(post)&&existingRow?.querySelector('.sc-post-gallery-button')&&existingRow?.querySelector('.sc-post-original-media-button')){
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
						const firstPostMedia=collectGalleryItems().find(item=>post.contains(item.el));
						if(firstPostMedia)openGallery(firstPostMedia.el);
						else alert('No supported gallery media was found in this post.');
					});
					row.appendChild(button);
				}
				// Each post loads only its own original media. This replaces the automatic
				// thread-wide preload that used to run as soon as a thread was opened.
				let originalButton=row.querySelector('.sc-post-original-media-button');
				if(!originalButton){
					originalButton=document.createElement('button');
					originalButton.type='button';
					originalButton.className='sc-post-gallery-button sc-post-original-media-button';
					originalButton.textContent='Load Original Media';
					originalButton.setAttribute('aria-label','Load original media for the images in this post only');
					originalButton.title='Find and load original media for images in this post only';
					originalButton.addEventListener('click',async e=>{
						e.preventDefault();
						e.stopPropagation();
						if(originalButton.disabled)return;
						if(!$$('img.bbImage',post).length){
							originalButton.textContent='No images';
							setTimeout(()=>{if(originalButton.isConnected)originalButton.textContent='Load Original Media';},1500);
							return;
						}
						originalButton.disabled=true;
						originalButton.textContent='Loading...';
						try{
							const result=await preloadImages({postRoot:post,resolvePage:true});
							if(!originalButton.isConnected||!result)return;
							if(result.cancelled){
								originalButton.textContent='Stopped';
								originalButton.title='This post load was stopped by a thread-wide load.';
							}else if(result.total){
								originalButton.textContent=`Loaded ${result.loaded}/${result.total}`;
								originalButton.title=result.failed
									?`${result.loaded}/${result.total} images loaded. ${result.failed} could not be resolved; click to retry.`
								:`All ${result.total} images in this post were checked. Click to check again.`;
							}else{
								originalButton.textContent='Load Original Media';
							}
						}catch(error){
							console.error('[SimpCity Media Assistant] Post original media:',error);
							if(originalButton.isConnected)originalButton.textContent='Load failed';
						}finally{
							if(originalButton.isConnected)originalButton.disabled=false;
						}
					});
					row.appendChild(originalButton);
				}
				postGalleryButtonsAttached.add(post);
			});
		};
		const attachGallery=()=>{

			$$('img.bbImage').forEach(img=>{

				if(!attachedMedia.has(img)){

					attachedMedia.add(img);

					img.addEventListener('click',e=>{

						if(galleryOpen)return;

						const id=getRedgifsId(img.closest('a[href]')||img);

						e.preventDefault();
						e.stopPropagation();

						openGallery(
							id?(img.closest('a[href]')||img):img
						);

					},true);

				}


			});

			$$(
				'a[href*="redgifs.com/watch"],' +
				'a[href*="redgifs.com/ifr"]'
			).forEach(a=>{

				if(attachedMedia.has(a))return;

				attachedMedia.add(a);

				a.addEventListener('click',e=>{

					if(galleryOpen)return;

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

		/* ------------------------------ RESIZE / WINDOW ------------------------------ */

		new ResizeObserver(()=>{

			if(panelHidden||galleryOpen||panelGeometryLocked)return;

			const r=panel.getBoundingClientRect();

			if(r.width>0&&r.height>0){

				panel.style.width=Math.round(r.width)+'px';
				panel.style.height=Math.round(r.height)+'px';

			}

			panel.style.overflow='hidden';

			updatePanelScale();
			savePanel();

		}).observe(panel);

		addEventListener('resize',()=>{

			if(!panelHidden&&!galleryOpen){

				panel.style.width=clamp(
					panel.offsetWidth,
					230,
					viewportWidth()
				)+'px';

				panel.style.height=clamp(
					panel.offsetHeight,
					150,
					viewportHeight()
				)+'px';

				panel.style.left=clamp(
					num(panel.style.left)||14,
					0,
					Math.max(0,innerWidth-panel.offsetWidth)
				)+'px';

				panel.style.top=clamp(
					num(panel.style.top)||120,
					0,
					Math.max(0,innerHeight-panel.offsetHeight)
				)+'px';

				updatePanelScale();
				savePanel();

			}

			if(galleryOpen)applyInfoSize();

		});

		// Persist the final geometry before normal navigation and refreshes. The
		// localStorage copy also survives page transitions where the userscript's
		// page context may be restored from the browser's back/forward cache.
		addEventListener('pagehide',()=>savePanel(),{capture:true});
		addEventListener('beforeunload',()=>savePanel(),{capture:true});

		// When returning to a cached thread page, reload the latest panel geometry
		// rather than relying on the old in-memory savedPanel snapshot.
		addEventListener('pageshow',event=>{
			if(!event.persisted||!isThreadPage())return;
			savedPanel=readSavedPanel();
			if(!savedPanel||!Object.keys(savedPanel).length)return;
			restoreSavedPanel();
			if(!panelHidden){
				panel.style.display='block';
				updatePanelScale();
				savePanel();
			}
		});

		// XenForo/browser history navigation can change the active route without a
		// complete script restart. Re-apply the saved geometry after history changes.
		addEventListener('popstate',()=>{
			if(!isThreadPage())return;
			setTimeout(()=>{
				savedPanel=readSavedPanel();
				restoreSavedPanel();
				if(!panelHidden&&!galleryOpen){
					panel.style.display='block';
					updatePanelScale();
				}
			},100);
		});

		/* ------------------------------ INITIALIZATION ------------------------------ */

		let galleryAttachTimer=null;
		const observerMediaSelector='img.bbImage, video, iframe, a[href*="redgifs.com"], a[href*="cyberdrop."], a[href*="bunkr."], a[href*="turbo.cr/"],a[href*="turbo.co/"]';
		const observerPostSelector='article.message--post, .message--post, article[data-content^="post-"], [data-content^="post-"]';
		const isRelevantAddedNode=node=>{
			if(!(node instanceof Element))return false;
			if(node.closest('#sc-controls,#sc-gallery-info,#sc-download-fullscreen,#sc-script-info-overlay,#sc-gallery-media-hold,#sc-zoom-overlay,#sc-zoom-info,.sc-video-info-probe,.sc-post-gallery-actions'))return false;
			if(node.matches('#sc-controls,#sc-gallery-info,#sc-download-fullscreen,#sc-script-info-overlay,#sc-gallery-media-hold,#sc-zoom-overlay,#sc-zoom-info,.sc-video-info-probe,.sc-post-gallery-actions'))return false;
			return node.matches(observerMediaSelector)||node.matches(observerPostSelector)||!!node.querySelector(observerMediaSelector)||!!node.querySelector(observerPostSelector);
		};
		const bodyObserver=new MutationObserver(records=>{
			if(!isThreadPage())return;
			let relevant=false;
			for(const record of records){
				for(const node of record.addedNodes){
					if(isRelevantAddedNode(node))relevant=true;
				}
			}
			if(!relevant||galleryAttachTimer!==null)return;
			// Batched, filtered scans prevent a long thread's image/player insertion
			// stream from repeatedly rescanning the entire document during initial load.
			galleryAttachTimer=setTimeout(()=>{
				galleryAttachTimer=null;
				if(isThreadPage())attachGallery();
			},220);
		});

		const initialize=async()=>{
			if(!isThreadPage()){
				loading=false;
				panel.style.display='none';
				return;
			}

			bodyObserver.observe(document.documentElement,{
				childList:true,
				subtree:true,
				attributes:true,
				attributeFilter:['src','data-src']
			});

			// Render the controls first; original-image resolution continues in the background.
			loading=false;
			attachGallery();


			restoreSavedPanel();
			if(num(savedPanel.height)>=150){
				panel.style.overflow='hidden';
				updatePanelScale();
				savePanel();
			}else{
				fitDesktopPanel();
			}

			if(panelHidden){
				hideMainPanel();
			}else{
				panel.style.display='block';
				showMediaPanelButton.style.display='none';
			}

			// Original media is resolved on demand only. Each post has its own
			// Load Original Media button, and the panel offers a Load all Original Media
			// fallback below Gallery View for thread-wide loading. Nothing is preloaded
			// automatically when the thread opens.

		};

		// A reset can be triggered while the preload or provider lookups are still
		// running. Invalidate their run IDs, cancel timers, and empty script-owned
		// caches before persistent storage is deleted by the menu command.
		resetCleanupCallbacks.add(()=>{
			preloadRunId++;
			if(preloadRetryTimer!==null){clearTimeout(preloadRetryTimer);preloadRetryTimer=null;}
			if(cacheSaveTimer!==null){clearTimeout(cacheSaveTimer);cacheSaveTimer=null;}
			if(pixhostCacheSaveTimer!==null){clearTimeout(pixhostCacheSaveTimer);pixhostCacheSaveTimer=null;}
			if(galleryAttachTimer!==null){clearTimeout(galleryAttachTimer);galleryAttachTimer=null;}
			try{bodyObserver.disconnect();}catch{}
			try{sharedVideoObserver.disconnect();}catch{}

			preloadFinished=true;
			preloadDiscoveryComplete=false;
			preloadRetryPassActive=false;
			clearScopedPreloadScope();
			preloadImageStates.clear();
			preloadRetryImages.clear();
			preloadImageValidationCache.clear();

			downloadCancel=true;
			downloadRunning=false;
			downloadFailures.clear();
			downloadSelected.clear();
			downloadItems.length=0;

			persistedOriginalCache={};
			persistedPixhostCache={};
			rgToken='';
			rgTokenAt=0;
			for(const cache of [
				rgCache,originalCache,goonboxPageResolutionCache,pixhostResolutionCache,
				cyberdropInfoCache,cyberdropDetailsCache,providerPreviewPageCache,
				providerImageObjectUrlCache,providerImageRequestCache,turboPageDetailsCache,
				galleryMediaCache,videoInfoMetadataCache
			])cache.clear();
			galleryImageWarmEpoch++;
			galleryImageWarmActive=0;
			galleryImageWarmQueue.length=0;
			galleryImageWarmQueued.clear();
		});

		initialize();

	} // end boot

	if(document.documentElement){
		boot();
	}else{
		document.addEventListener('DOMContentLoaded',boot,{once:true});
	}

})();