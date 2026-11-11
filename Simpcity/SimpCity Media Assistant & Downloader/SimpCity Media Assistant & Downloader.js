// ==UserScript==
// @name         SimpCity Media Assistant & Downloader
// @namespace    https://tampermonkey.net/
// @version      19.3.1
// @author       John Smittyy
// @description  Enhances SimpCity threads with media preloading, a fullscreen gallery, zoom, video controls, and batch downloads
// @match        https://simpcity.cr/*
// @match        https://turbo.cr/*
// @match        https://*.turbo.cr/*
// @match        https://turbo.co/*
// @match        https://*.turbo.co/*
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addValueChangeListener
// @grant        GM_registerMenuCommand
// @grant        GM_listValues
// @grant        GM_deleteValue
// @grant        GM_xmlhttpRequest
// @grant        GM_openInTab
// @grant        GM_download
// @connect      goonbox.cr
// @connect      simp6.cuckcapital.cr
// @connect      simp1.cuckcapital.cr
// @connect      api.redgifs.com
// @connect      redgifs.com
// @connect      www.redgifs.com
// @connect      turbo.cr
// @connect      turbo.co
// @connect      *.turbo.co
// @connect      cdn.turbo.cr
// @connect      bunkr.cr
// @connect      bunkr.ph
// @connect      bunkr.ac
// @connect      *.bunkr.ac
// @connect      bunkr.black
// @connect      *.bunkr.black
// @connect      *.bunkr.cr
// @connect      glb-apisign.cdn.cr
// @connect      *.cdn.cr
// @connect      *.turbocdn.st
// @connect      api.cyberdrop.cr
// @connect      cdn10.bunkr.ru
// @connect      bunkr.pk
// @connect      bunkr.ws
// @connect      cyberdrop.cr
// @connect      dl100.turbocdn.st
// @connect      simp4.cuckcapital.cr
// @connect      simp2.cuckcapital.cr
// @connect      simp3.cuckcapital.cr
// @connect      simp5.cuckcapital.cr
// @connect      media3.giphy.com
// @connect      i-cheese.bunkr.ru
// @connect      images2.imgbox.com
// @connect      greasyfork.org
// @connect      pixhost.cc
// @connect      *.pixhost.cc
// @connect      pixhost.to
// @connect      *.pixhost.to
// @connect      pixho.st
// @connect      *.pixho.st
// @connect      static.scdn.st
// @connect      cdn9.bunkr.ru
// @connect      *
// @run-at       document-start
// @license      MIT
// @downloadURL https://update.greasyfork.org/scripts/564652/SimpCity%20Media%20Assistant%20%20Downloader.user.js
// @updateURL https://update.greasyfork.org/scripts/564652/SimpCity%20Media%20Assistant%20%20Downloader.meta.js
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
	const SCRIPT_VERSION='19.3.1';
	const DS=5, SI=16, PW=360, PT=120, PL=14, IW=285, IT=14, IL=14, TW=12000;
	const PRELOAD_WORKERS=6;
	const DOWNLOAD_WORKERS=4;

	const $=(s,root=document)=>root.querySelector(s);
	const $$=(s,root=document)=>[...root.querySelectorAll(s)];
	const clamp=(v,min,max)=>Math.min(Math.max(v,min),max);
	const num=v=>{const n=parseFloat(v);return Number.isFinite(n)?n:0};

	let autoScrollEnabled=!!GM_getValue('autoScrollEnabled',false);
	let autoScrollSpeed=Number(GM_getValue('autoScrollSpeed',DS));
	let autoScrollDirection=Number(GM_getValue('autoScrollDirection',1))===-1?-1:1;
	let autoScrollTimer=null;

	let mobileMode=!!GM_getValue('mobileMode',false);
	let panelHidden=!!GM_getValue('panelHidden',false);
	let moreControlsOpen=!!GM_getValue('moreControlsOpen',false);
	let scriptInfoFontScale=clamp(Number(GM_getValue('scriptInfoFontScale',GM_getValue('panelFontScale',100)))||100,50,200);
	let galleryInfoHidden=!!GM_getValue('galleryInfoHidden',false);
	let slideshowInterval=Number(GM_getValue('gallerySlideshowInterval',1));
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
	let restoringPanelDefaults=false;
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

	const PANEL_DEFAULTS_KEY='scma_panel_defaults_v1';
	const PANEL_DEFAULTS_LOCAL_KEY='scma_panel_defaults_v1';
	const DEFAULT_PANEL_SETTINGS={left:'14px',top:'120px',width:'360px',height:'430px',mobileMode:false,moreControlsOpen:false};
	const normalizePanelDefaults=value=>{
		const source=value&&typeof value==='object'&&!Array.isArray(value)?value:{};
		const px=(candidate,fallback,min=0)=>{
			const parsed=num(candidate);
			return Number.isFinite(parsed)&&parsed>=min?Math.round(parsed)+'px':fallback;
		};
		return {
			left:px(source.left,DEFAULT_PANEL_SETTINGS.left),
			top:px(source.top,DEFAULT_PANEL_SETTINGS.top),
			width:px(source.width,DEFAULT_PANEL_SETTINGS.width,230),
			height:px(source.height,DEFAULT_PANEL_SETTINGS.height,150),
			mobileMode:false,
			moreControlsOpen:!!source.moreControlsOpen,
			savedAt:Number(source.savedAt)||0
		};
	};
	const getCurrentPanelDefaults=panelElement=>{
		if(!(panelElement instanceof Element))throw new Error('The control panel is not available.');
		if(document.documentElement.classList.contains('sc-gallery-open'))throw new Error('Close Gallery View before saving panel defaults.');
		if(mobileMode||panelHidden)throw new Error('Show the desktop control panel before saving panel defaults.');
		const rect=panelElement.getBoundingClientRect();
		if(rect.width<1||rect.height<1)throw new Error('The control panel must be visible before saving its default settings.');
		return normalizePanelDefaults({
			left:Math.round(rect.left)+'px',top:Math.round(rect.top)+'px',
			width:Math.round(rect.width)+'px',height:Math.round(rect.height)+'px',
			mobileMode:false,moreControlsOpen:!!moreControlsOpen
		});
	};
	const readPanelDefaults=()=>{
		let gmState=null,localState=null;
		try{const value=GM_getValue(PANEL_DEFAULTS_KEY,null);if(value&&typeof value==='object'&&!Array.isArray(value))gmState=value;}catch{}
		try{const raw=localStorage.getItem(PANEL_DEFAULTS_LOCAL_KEY);if(raw){const value=JSON.parse(raw);if(value&&typeof value==='object'&&!Array.isArray(value))localState=value;}}catch{}
		const selected=gmState&&localState?(Number(localState.savedAt||0)>Number(gmState.savedAt||0)?localState:gmState):(gmState||localState);
		return selected?normalizePanelDefaults(selected):{...DEFAULT_PANEL_SETTINGS,savedAt:0};
	};
	const writePanelDefaults=async value=>{
		const snapshot={...normalizePanelDefaults(value),mobileMode:false,savedAt:Date.now()};
		try{await Promise.resolve(setStoredValue(PANEL_DEFAULTS_KEY,snapshot));}catch(error){console.warn('[SimpCity Media Assistant] Could not save default panel settings to userscript storage:',error);}
		try{setScriptLocalItem(PANEL_DEFAULTS_LOCAL_KEY,JSON.stringify(snapshot));}catch(error){console.warn('[SimpCity Media Assistant] Could not save default panel settings to local storage:',error);}
		return snapshot;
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

	let allImagesHidden=false, allImagesExpanded=false;

	let galleryOpen=false, galleryOpening=false, galleryItems=[], galleryAllItems=[], galleryIndex=0;
	const GALLERY_HIDE_IMAGES_KEY='scma_gallery_hide_images_v1';
	const GALLERY_HIDE_GIFS_KEY='scma_gallery_hide_gifs_v1';
	const GALLERY_HIDE_VIDEOS_KEY='scma_gallery_hide_videos_v1';
	const readGalleryFilterSetting=key=>{try{return GM_getValue(key,false)===true;}catch{return false;}};
	let galleryHideImages=readGalleryFilterSetting(GALLERY_HIDE_IMAGES_KEY);
	let galleryHideGifs=readGalleryFilterSetting(GALLERY_HIDE_GIFS_KEY);
	let galleryHideVideos=readGalleryFilterSetting(GALLERY_HIDE_VIDEOS_KEY);
	let galleryScale=1, galleryPanX=0, galleryPanY=0, galleryRenderFrame=null;
	let galleryPanning=false, galleryStartX=0, galleryStartY=0;
	let galleryPausedAutoScroll=false, slideshowTimer=null;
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

	if(!Number.isFinite(autoScrollSpeed)||autoScrollSpeed<0.5) autoScrollSpeed=DS;
	if(!Number.isFinite(slideshowInterval)) slideshowInterval=1;
	slideshowInterval=clamp(slideshowInterval,0.5,3);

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
			'galleryInfoHidden','galleryInfoScale','gallerySlideshowInterval',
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
					'galleryInfoHidden','galleryInfoScale','gallerySlideshowInterval',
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
.sc-btn-group{width:100%;display:flex;gap:calc(6px * var(--sc-scale,1))}
.sc-btn.small{width:auto;flex:1;min-width:0;min-height:calc(34px * var(--sc-scale,1));padding:calc(7px * var(--sc-scale,1));font-size:calc(12px * var(--sc-scale,1))}
.sc-box{width:100%;display:flex;flex-direction:column;gap:calc(6px * var(--sc-scale,1));padding:calc(8px * var(--sc-scale,1));background:rgba(28,28,28,.92);border:1px solid #333;border-radius:calc(12px * var(--sc-scale,1))}
.sc-auto-main{position:relative;width:100%;min-height:calc(42px * var(--sc-scale,1));padding:calc(8px * var(--sc-scale,1));display:flex;align-items:center;justify-content:center}
.sc-auto-label{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
.sc-default-btn{position:absolute;top:50%;right:calc(8px * var(--sc-scale,1));transform:translateY(-50%);padding:calc(4px * var(--sc-scale,1)) calc(7px * var(--sc-scale,1));background:#0f0f0f;border:1px solid #333;border-radius:calc(6px * var(--sc-scale,1));color:#3aff9d;font-size:calc(10px * var(--sc-scale,1));cursor:pointer}
.sc-default-btn{transition:background .18s,border-color .18s,color .18s,box-shadow .18s}
.sc-default-btn:hover,.sc-default-btn:focus-visible{background:#114d2b;border-color:#3aff9d;color:#3aff9d;box-shadow:0 0 8px rgba(58,255,157,.42);outline:none}
.sc-download-menu-main{position:relative;padding-right:calc(54px * var(--sc-scale,1))!important}
.sc-download-menu-label{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:0!important;text-align:center;pointer-events:none}
.sc-download-menu-attach{z-index:2;min-width:42px;font-weight:700;line-height:1.1;white-space:nowrap}
.sc-download-menu-attach:hover{background:#114d2b;border-color:#3aff9d}
.sc-extra{width:100%!important;display:none;flex-direction:column!important;gap:calc(8px * var(--sc-scale,1))!important}
.sc-extra>*{width:100%!important;flex:0 0 auto!important}
.sc-show-media{position:fixed;left:14px;bottom:14px;z-index:2147483647;display:none;width:max-content;max-width:calc(100vw - 28px);padding:9px 12px;background:#1c1c1c;border:1px solid #333;border-radius:10px;color:#3aff9d;font: bold 12px system-ui;cursor:pointer}
.sc-mobile-show{position:fixed;left:14px;bottom:14px;z-index:2147483647;display:none;align-items:center;justify-content:center;width:34px;height:34px;background:#1c1c1c;border:1px solid #333;border-radius:10px;color:#3aff9d;font:bold 12px system-ui;cursor:pointer}
img.sc-expanded-image{display:block!important;width:100%!important;max-width:100%!important;height:auto!important;max-height:none!important;object-fit:contain!important}
.sc-panel.sc-mobile{width:86px!important;min-width:86px!important;max-width:86px!important;height:auto!important;min-height:0!important;max-height:calc(100vh - 28px)!important;padding:5px!important;resize:none!important;overflow:hidden!important;border-radius:12px!important;--sc-scale:1!important}
.sc-panel.sc-mobile .sc-header{height:25px!important;min-height:25px!important;margin:0 0 5px!important;padding:0!important;gap:4px!important}
.sc-panel.sc-mobile .sc-title{display:none!important}
.sc-panel.sc-mobile .sc-header-btn{width:34px!important;height:25px!important;min-height:25px!important;flex:0 0 34px!important;padding:0!important;font-size:10px!important}
.sc-panel.sc-mobile .sc-content{gap:4px!important}
.sc-panel.sc-mobile .sc-btn{width:100%!important;height:36px!important;min-height:36px!important;max-height:36px!important;padding:0!important;display:flex!important;align-items:center!important;justify-content:center!important;border-radius:8px!important;font-size:11px!important;flex:0 0 auto!important}
.sc-panel.sc-mobile .sc-btn.sc-expand-hidden{display:none!important}
.sc-panel.sc-mobile .sc-btn.sc-download-menu-hidden{display:none!important}
.sc-panel.sc-mobile .sc-extra{gap:4px!important}
.sc-panel.sc-mobile .sc-extra>*{width:100%!important;flex:none!important}
.sc-panel.sc-mobile .sc-box{padding:5px!important;gap:4px!important}
.sc-panel.sc-mobile .sc-auto-main{height:38px!important;min-height:38px!important;max-height:38px!important;padding:0!important}
.sc-panel.sc-mobile .sc-auto-label{font-size:9px!important}
.sc-panel.sc-mobile .sc-default-btn{display:none!important}
.sc-panel.sc-mobile .sc-btn-group{gap:4px!important}
.sc-panel.sc-mobile .sc-btn.small{height:32px!important;min-height:32px!important;max-height:32px!important;flex:1!important;padding:0!important;font-size:10px!important}
.sc-panel.sc-mobile.sc-download-open{width:min(92vw,520px)!important;min-width:min(92vw,520px)!important;max-width:calc(100vw - 20px)!important;max-height:calc(100vh - 28px)!important}
.sc-panel.sc-download-attached{display:flex!important;flex-direction:column!important;min-height:0!important}
.sc-panel.sc-download-attached>.sc-header{flex:0 0 auto}
.sc-panel.sc-download-attached>.sc-preload-status{flex:0 0 auto}
.sc-panel.sc-download-attached>.sc-download-view{flex:1 1 auto;height:1px;min-height:0;max-height:none!important;overflow:hidden}
.sc-panel.sc-download-attached .sc-dl-grid{flex:1 1 auto;min-height:0;max-height:none}
.sc-panel.sc-mobile.sc-download-open .sc-title{display:block!important}
.sc-panel.sc-mobile.sc-download-open .sc-header{height:28px!important;min-height:28px!important}
.sc-script-info-button{align-self:flex-start;width:auto;min-width:0;min-height:28px;padding:6px 11px;margin-top:2px;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d;font:700 11px/1.1 system-ui,sans-serif;cursor:pointer;transition:background .16s,border-color .16s}
.sc-script-info-button:hover{background:#114d2b;border-color:#3aff9d}
.sc-panel.sc-mobile .sc-script-info-button{min-height:25px;height:25px;padding:0 7px;font-size:9px;border-radius:7px}
#sc-script-info-overlay{position:fixed;inset:0;z-index:2147483700;display:none;flex-direction:column;width:100vw;height:100vh;height:100dvh;padding:clamp(12px,2.5vw,32px);overflow:hidden;box-sizing:border-box;background:rgba(7,7,7,.99);color:#e6e6e6;font:400 14px/1.55 system-ui,sans-serif}
#sc-script-info-overlay *{box-sizing:border-box}
.sc-script-info-topbar{display:flex;align-items:center;justify-content:space-between;gap:16px;width:100%;max-width:1100px;margin:0 auto 16px;padding-bottom:12px;border-bottom:1px solid #333;flex:0 0 auto}
.sc-script-info-title{margin:0;color:#3aff9d;font-size:clamp(20px,3vw,28px);font-weight:800;line-height:1.2}
.sc-script-info-close{flex:0 0 auto;padding:9px 14px;background:#1c1c1c;border:1px solid #444;border-radius:9px;color:#3aff9d;font:700 12px system-ui,sans-serif;cursor:pointer}
.sc-script-info-close:hover{background:#114d2b;border-color:#3aff9d}
.sc-script-info-actions{display:flex;align-items:center;justify-content:flex-end;gap:7px;flex:0 0 auto;min-width:0}
.sc-script-info-page-button{flex:0 0 auto;min-height:34px;padding:8px 12px;background:#171717;border:1px solid #3b3b3b;border-radius:8px;color:#3aff9d;font:700 12px/1.1 system-ui,sans-serif;white-space:nowrap;cursor:pointer;transition:background .16s,border-color .16s}
.sc-script-info-page-button:hover,.sc-script-info-page-button:focus-visible{background:#114d2b;border-color:#3aff9d;outline:none}
.sc-script-extra-overlay{position:fixed;inset:0;z-index:2147483702;display:none;flex-direction:column;width:100vw;height:100vh;height:100dvh;padding:clamp(10px,2vw,26px);overflow:hidden;box-sizing:border-box;background:rgba(7,7,7,.99);color:#e6e6e6;font:400 14px/1.5 system-ui,sans-serif}
.sc-script-extra-overlay *{box-sizing:border-box}
.sc-script-extra-topbar{display:flex;align-items:center;justify-content:space-between;gap:14px;width:100%;max-width:1200px;margin:0 auto 14px;padding-bottom:11px;border-bottom:1px solid #333;flex:0 0 auto}
.sc-script-extra-title{margin:0;color:#3aff9d;font-size:clamp(20px,3vw,27px);font-weight:800;line-height:1.2}
.sc-script-extra-actions{display:flex;align-items:center;gap:7px;flex:0 0 auto}
.sc-script-extra-button{min-height:32px;padding:7px 11px;background:#1c1c1c;border:1px solid #444;border-radius:8px;color:#3aff9d;font:700 11px system-ui,sans-serif;white-space:nowrap;cursor:pointer}
.sc-script-extra-button:hover{background:#114d2b;border-color:#3aff9d}
.sc-script-extra-scroll{width:100%;max-width:1200px;min-height:0;margin:0 auto;flex:1 1 auto;overflow:auto;padding:2px 3px 24px;scrollbar-width:thin;overscroll-behavior:contain}
.sc-changelog-current{margin:0 0 18px;padding:14px 16px;background:#111b15;border:1px solid #28583c;border-radius:10px;color:#dcefe3}
.sc-changelog-current h2{margin:0 0 8px;color:#3aff9d;font-size:17px}
.sc-changelog-current ul{margin:8px 0 0;padding-left:22px}
.sc-changelog-heading{margin:18px 0 10px;color:#3aff9d;font-size:17px}
.sc-changelog-entry{margin:7px 0;padding:10px 12px;background:#131313;border:1px solid #333;border-radius:9px}
.sc-changelog-entry summary{display:flex;align-items:center;justify-content:space-between;gap:10px;color:#eee;font-weight:800;cursor:pointer;list-style-position:inside}
.sc-changelog-entry summary:hover{color:#3aff9d}
.sc-changelog-date{flex:0 0 auto;color:#999;font-size:11px;font-weight:500}
.sc-changelog-content{margin:10px 0 0;padding:10px 12px;background:#0c0c0c;border-radius:7px;color:#d6d6d6;font:400 12px/1.55 system-ui,sans-serif;white-space:pre-wrap;overflow-wrap:anywhere}
.sc-changelog-version-link{display:inline-block;margin-top:8px;color:#3aff9d;font-size:11px;text-decoration:underline}
.sc-script-code-scroll{width:100%;max-width:1500px;min-height:0;margin:0 auto;flex:1 1 auto;overflow:auto;padding:0 2px 20px;scrollbar-width:thin;overscroll-behavior:contain}
.sc-script-code-note{margin:0 0 10px;color:#aaa;font-size:11px}
.sc-script-code-pre{margin:0;padding:14px;background:#090909;border:1px solid #333;border-radius:10px;color:#d8e4dc;font:11px/1.5 Consolas,Monaco,'Courier New',monospace;white-space:pre;tab-size:2;overflow:auto;overflow-wrap:normal;user-select:text}
/* The shared Script Info font-size control scales the Changelog and Script Code pages too. */
.sc-script-extra-overlay{--sc-info-font-scale:1;font-size:calc(14px * var(--sc-info-font-scale,1))}
.sc-script-extra-title{font-size:calc(clamp(20px,3vw,27px) * var(--sc-info-font-scale,1))}
.sc-script-extra-button{font-size:calc(11px * var(--sc-info-font-scale,1))}
.sc-changelog-current p,.sc-changelog-current li{font-size:calc(13px * var(--sc-info-font-scale,1))}
.sc-changelog-current h2,.sc-changelog-heading{font-size:calc(17px * var(--sc-info-font-scale,1))}
.sc-changelog-entry summary{font-size:calc(13px * var(--sc-info-font-scale,1))}
.sc-changelog-date,.sc-changelog-version-link{font-size:calc(11px * var(--sc-info-font-scale,1))}
.sc-changelog-content{font-size:calc(12px * var(--sc-info-font-scale,1))}
.sc-script-code-note{font-size:calc(11px * var(--sc-info-font-scale,1))}
.sc-script-code-pre{font-size:calc(11px * var(--sc-info-font-scale,1));line-height:1.5}
.sc-script-extra-actions .sc-script-info-font-button{font-size:calc(12px * var(--sc-info-font-scale,1))}

@media(max-width:700px){.sc-script-info-topbar{flex-wrap:wrap;align-items:flex-start;gap:8px}.sc-script-info-title{flex:1 1 100%}.sc-script-info-actions{width:100%;justify-content:flex-start;flex-wrap:wrap;gap:5px}.sc-script-info-page-button,.sc-script-info-font-button,.sc-script-info-close{min-height:30px;padding:6px 8px;font-size:10px}.sc-script-extra-overlay{padding:8px}.sc-script-extra-topbar{flex-wrap:wrap;gap:8px;margin-bottom:9px}.sc-script-extra-title{flex:1 1 100%}.sc-script-extra-actions{width:100%;flex-wrap:wrap}.sc-script-extra-button{min-height:30px;padding:6px 8px;font-size:10px}}
.sc-script-info-scroll{width:100%;max-width:1100px;min-height:0;margin:0 auto;overflow:auto;padding:2px 3px 28px;scrollbar-width:thin;overscroll-behavior:contain}
.sc-script-info-meta{display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:9px;margin:0 0 24px}
.sc-script-info-meta-item{min-width:0;padding:11px 13px;background:#141414;border:1px solid #303030;border-radius:10px}
.sc-script-info-meta-label{display:block;margin-bottom:4px;color:#969696;font-size:10px;font-weight:800;letter-spacing:.08em;text-transform:uppercase}
.sc-script-info-meta-value{display:block;color:#e9e9e9;font-size:13px;font-weight:700;overflow-wrap:anywhere}
.sc-script-info-meta-value strong{color:#3aff9d}
.sc-script-info-link{color:#3aff9d;text-decoration:underline;text-underline-offset:3px;overflow-wrap:anywhere}
.sc-script-info-note{margin:0 0 22px;padding:11px 13px;background:#111;border-left:3px solid #3aff9d;border-radius:5px;color:#bdbdbd;font-size:12px}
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
#sc-zoom-overlay{position:fixed;inset:0;z-index:2147483650;display:none;align-items:center;justify-content:center;background:rgba(0,0,0,.9);cursor:grab;touch-action:none;overflow:hidden}
#sc-zoom-overlay img,#sc-zoom-overlay video{max-width:95vw;max-height:95vh;cursor:grab;user-select:none;-webkit-user-drag:none;touch-action:none;transform-origin:center;transition:none!important;will-change:transform;backface-visibility:hidden}
#sc-zoom-overlay .sc-gallery-native{position:relative;display:none;align-items:center;justify-content:center;width:90vw;height:90vh;max-width:95vw;max-height:90vh;transform-origin:center;will-change:transform;overflow:hidden;touch-action:auto;cursor:default}
#sc-zoom-overlay .sc-gallery-native video{display:block;max-width:95vw;max-height:90vh;width:auto;height:auto;object-fit:contain;background:#000;cursor:default;touch-action:auto}
#sc-zoom-overlay .sc-gallery-native iframe{display:block;width:90vw;height:90vh;max-width:95vw;max-height:90vh;border:0;background:#000;touch-action:auto}
#sc-close-zoom-btn{position:fixed;top:14px;right:14px;z-index:2147483660;display:none;padding:7px 12px;background:#1c1c1c;border:1px solid #333;border-radius:12px;color:#3aff9d;font-size:13px;font-weight:bold;cursor:pointer}
#sc-zoom-arrow-left,#sc-zoom-arrow-right{position:fixed;top:50%;z-index:2147483660;display:none;align-items:center;justify-content:center;transform:translateY(-50%);width:44px;height:32px;padding:0 0 2px;background:rgba(28,28,28,.92);border:1px solid #444;border-radius:9px;color:#3aff9d;font-family:Arial,sans-serif;font-size:30px;font-weight:700;line-height:1;cursor:pointer;touch-action:manipulation;user-select:none;-webkit-tap-highlight-color:transparent}
#sc-zoom-arrow-left{left:14px}
#sc-zoom-arrow-right{right:14px}
#sc-zoom-arrow-left::before,#sc-zoom-arrow-right::before{content:'';display:block;width:10px;height:10px;border-top:3px solid currentColor;border-right:3px solid currentColor}
#sc-zoom-arrow-left::before{transform:rotate(-135deg);margin-left:5px}
#sc-zoom-arrow-right::before{transform:rotate(45deg);margin-right:5px}
.sc-gallery-filter-row{display:flex;gap:5px;width:100%}
.sc-gallery-filter-row button{flex:1;min-width:0;white-space:normal!important;line-height:1.15}
#sc-counter{position:fixed;top:20px;left:50%;z-index:2147483665;transform:translateX(-50%);color:#3aff9d;font-size:16px;font-weight:bold;pointer-events:none}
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
.sc-panel.sc-mobile .sc-preload-status{display:none!important}
#sc-zoom-tools{position:fixed;top:54px;right:14px;z-index:2147483662;width:190px;display:none;flex-direction:column;gap:6px}
#sc-zoom-tools button,#sc-zoom-tools select{height:32px;min-width:0;padding:0 9px;background:rgba(25,25,25,.96);border:1px solid #444;border-radius:9px;color:#3aff9d;font: bold 11px system-ui;cursor:pointer}
#sc-zoom-tools button{width:100%;white-space:nowrap}
#sc-zoom-tools button:hover,#sc-zoom-tools button.active{background:#114d2b;border-color:#3aff9d;color:#fff}
#sc-zoom-tools button:disabled{opacity:.55;cursor:wait}
#sc-zoom-tools .sc-slideshow-row{display:grid;grid-template-columns:minmax(0,1fr) 66px;align-items:stretch;gap:6px;width:100%;min-width:0}
#sc-zoom-tools .sc-slideshow-row button{display:flex;box-sizing:border-box;flex:none;width:100%!important;min-width:0;height:34px;min-height:34px;align-items:center;justify-content:center;padding:0 5px;font-size:10px;line-height:1.1;white-space:nowrap;letter-spacing:-.15px;overflow:hidden;text-overflow:clip}
#sc-zoom-tools .sc-slideshow-row select{display:block;box-sizing:border-box;width:66px;min-width:66px;height:34px;min-height:34px;flex:none;padding:0 3px;font-size:10px;line-height:1;text-align:center;text-align-last:center;white-space:nowrap}
#sc-gallery-hide-ui{position:fixed;left:14px;bottom:14px;z-index:2147483670;display:none;align-items:center;justify-content:center;min-height:34px;padding:8px 13px;background:rgba(25,25,25,.97);border:1px solid #444;border-radius:9px;color:#3aff9d;font:700 11px system-ui;cursor:pointer;box-shadow:0 3px 12px rgba(0,0,0,.4)}
#sc-gallery-hide-ui:hover{background:#114d2b;border-color:#3aff9d;color:#fff}
#sc-gallery-empty-message{position:absolute;inset:0;z-index:2147483656;display:none;align-items:center;justify-content:center;padding:24px;pointer-events:none;text-align:center}
#sc-gallery-empty-message span{display:block;max-width:min(620px,88vw);padding:15px 19px;background:rgba(10,10,10,.88);border:1px solid #555;border-radius:12px;color:#f0f0f0;font:700 14px/1.5 system-ui,sans-serif;box-shadow:0 5px 22px rgba(0,0,0,.55);text-shadow:0 1px 2px #000}
@media(max-width:700px){#sc-gallery-empty-message{padding:15px}#sc-gallery-empty-message span{font-size:12px;padding:12px 14px}}

.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools .sc-gallery-ui-hide-target{display:none!important}
.sc-gallery-open .sc-post-gallery-actions,.sc-gallery-open .sc-show-media,.sc-gallery-open .sc-mobile-show,.sc-gallery-open #sc-controls{display:none!important}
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
.sc-dl-failure-actions{display:flex;flex-wrap:wrap;gap:5px;margin-top:5px}
.sc-dl-failure-actions button{background:#202020;color:#3aff9d;border:1px solid #654040;border-radius:6px;padding:5px 7px;font:700 10px system-ui;cursor:pointer}
.sc-dl-failure-actions button:hover{background:#114d2b;border-color:#3aff9d}
.sc-panel.sc-mobile .sc-download-view{max-height:65vh}
.sc-panel.sc-mobile .sc-dl-grid{grid-template-columns:repeat(3,minmax(0,1fr));max-height:45vh}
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
 #sc-zoom-tools .sc-slideshow-row button{height:30px;min-height:30px;padding:0 2px;font-size:9px;line-height:1;white-space:nowrap}
 #sc-zoom-tools .sc-slideshow-row select{width:56px;min-width:56px;height:30px;flex:0 0 56px;padding:0 2px;font-size:10px;text-align:center;text-align-last:center}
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
#sc-script-info-overlay{--sc-info-font-scale:1}
#sc-script-info-overlay{font-size:calc(14px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-title{font-size:calc(26px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-close{font-size:calc(12px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-meta-label{font-size:calc(10px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-meta-value{font-size:calc(13px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description{font-size:calc(14px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description h2{font-size:calc(20px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description h3{font-size:calc(16px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-description h4{font-size:calc(13px * var(--sc-info-font-scale,1))}
#sc-script-info-overlay .sc-script-info-font-button{font-size:calc(12px * var(--sc-info-font-scale,1))}
.sc-extra .sc-script-info-button{width:auto!important;align-self:flex-start}

.sc-gallery-file-overlay .sc-gallery-file-name{position:relative!important;inset:auto!important;display:block!important;align-items:initial!important;justify-content:initial!important;text-align:center!important;padding:3px 6px!important;font-size:14px!important;font-weight:900!important;line-height:1.1!important;letter-spacing:.35px!important;color:#fff!important;text-shadow:0 2px 5px #000,0 0 3px #000!important;background:rgba(0,0,0,.78)!important;pointer-events:none!important}
.sc-gallery-file-preview{position:relative!important;overflow:hidden!important}
.sc-gallery-file-preview img{width:100%;height:100%;object-fit:cover}
.sc-gallery-file-number{display:block;text-align:center;font-size:11px;font-weight:800;color:#3aff9d;padding:2px 0 4px}
.sc-panel-default-button{min-width:48px}
.sc-panel-footer{display:flex;align-items:stretch;justify-content:space-between;gap:6px;width:100%;min-width:0;flex-wrap:nowrap}
#sc-controls .sc-panel-footer>*{box-sizing:border-box;width:0!important;min-width:0!important;max-width:none!important;min-height:30px!important;height:30px!important;max-height:30px!important;padding:4px 3px!important;margin:0!important;align-self:stretch;flex:1 1 0!important;display:flex;align-items:center;justify-content:center;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d!important;font:700 10px/1.1 system-ui,sans-serif!important;text-align:center;white-space:normal!important;overflow-wrap:anywhere;cursor:pointer;transition:background .16s,border-color .16s}
.sc-panel-footer>*:hover,.sc-panel-footer>*:focus-visible{background:#114d2b;border-color:#3aff9d;outline:none}
.sc-panel-footer>*:disabled{opacity:.6;cursor:wait}
.sc-panel-footer .sc-refresh-images-button{width:0!important;min-width:0!important;min-height:30px;height:30px;padding:4px 3px;flex:1 1 0!important;white-space:normal;overflow-wrap:anywhere}
.sc-panel.sc-mobile .sc-panel-default-button,.sc-panel.sc-mobile .sc-panel-footer{display:none!important}
.sc-refresh-images-button{min-height:28px;padding:6px 11px;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d;font:700 11px/1.1 system-ui,sans-serif;white-space:nowrap;cursor:pointer;transition:background .16s,border-color .16s}
.sc-refresh-images-button:hover,.sc-refresh-images-button:focus-visible{background:#114d2b;border-color:#3aff9d;outline:none}
.sc-refresh-images-button:disabled{opacity:.6;cursor:wait}
.sc-refresh-images-mobile-button{display:none}
.sc-panel.sc-mobile .sc-script-info-button{display:none!important}

/* Script Info controls reflow instead of overflowing as the Font Size label grows. */
.sc-script-info-topbar{flex-wrap:wrap;align-items:flex-start}
.sc-script-info-title{flex:1 1 100%;min-width:0}
.sc-script-info-actions{display:flex;width:100%;max-width:100%;flex:1 1 100%;flex-wrap:wrap;align-items:stretch;justify-content:flex-start;gap:7px;min-width:0}
.sc-script-info-actions>button{flex:1 1 128px;min-width:0;max-width:100%;min-height:34px;white-space:normal;overflow-wrap:anywhere;line-height:1.2;text-align:center}
.sc-script-info-actions .sc-script-info-font-button{flex:1 1 155px;min-width:0;white-space:normal;overflow-wrap:anywhere}
.sc-script-info-actions .sc-script-info-close{flex:0 1 auto;min-width:70px}
@media(max-width:700px){.sc-script-info-actions{width:100%;flex:1 1 100%;gap:5px}.sc-script-info-actions>button{flex:1 1 105px;min-width:0;padding:6px 7px;font-size:10px}.sc-script-info-actions .sc-script-info-font-button{flex:1 1 135px}}

.sc-panel.sc-mobile .sc-panel-footer{justify-content:flex-start}
.sc-panel.sc-mobile .sc-panel-footer .sc-refresh-images-button{display:none!important}
.sc-panel.sc-mobile .sc-refresh-images-button{min-height:25px;height:25px;padding:0 8px;font-size:9px}
.sc-panel.sc-mobile .sc-refresh-images-mobile-button{display:flex!important;flex-direction:column!important;width:100%;height:36px;min-height:36px;max-height:36px;align-items:center;justify-content:center!important;gap:2px;padding:2px 0!important;background:#1c1c1c;border:1px solid #333;border-radius:8px;color:#3aff9d;font:700 11px system-ui,sans-serif;cursor:pointer}
.sc-panel.sc-mobile .sc-refresh-images-mobile-button:disabled{opacity:.6;cursor:wait}
.sc-refresh-images-mobile-label{order:2;flex:0 0 auto;font-size:10px;line-height:1}
.sc-refresh-images-mobile-count{order:1;flex:0 0 auto;color:#a8ffc9;font:700 8px/1 system-ui,sans-serif;font-variant-numeric:tabular-nums;letter-spacing:-.1px}
.sc-panel.sc-mobile .sc-refresh-images-mobile-button{flex-direction:column!important;justify-content:center!important;align-items:center!important;gap:2px!important;padding:2px 0!important}
.sc-dl-failures{display:none;flex:0 0 auto;width:100%;max-height:140px;overflow:auto;padding:8px 10px;background:#211313;border:1px solid #713b3b;border-radius:8px;color:#ffb0b0;font-size:11px;line-height:1.4;scrollbar-width:thin}
.sc-dl-failures-title{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px;color:#ff8888;font-weight:800}
.sc-dl-retry-all{flex:0 0 auto;padding:5px 9px!important;background:#163323!important;border:1px solid #31895b!important;border-radius:6px!important;color:#a8ffc9!important;font:800 10px/1.1 system-ui,sans-serif!important;cursor:pointer}
.sc-dl-retry-all:hover{background:#205638!important;border-color:#3aff9d!important;color:#fff!important}
.sc-dl-retry-all:disabled{opacity:.5!important;cursor:wait!important}
.sc-dl-failure-item{margin:2px 0;overflow-wrap:anywhere}
.sc-dl-failure-actions{display:flex;flex-wrap:wrap;gap:6px;margin:5px 0 8px}
.sc-dl-failure-actions button{padding:5px 8px;background:#171717;border:1px solid #713b3b;border-radius:6px;color:#ffb0b0;font:700 10px system-ui,sans-serif;cursor:pointer}
.sc-dl-failure-actions button:hover{background:#351919;border-color:#ff8888;color:#fff}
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
.sc-gallery-file-number{display:block;width:100%;padding:0 2px;color:#aaa;font:800 9px/1.2 system-ui,sans-serif;text-align:left;font-variant-numeric:tabular-nums}
.sc-gallery-file-card.active .sc-gallery-file-number{color:#3aff9d}
.sc-gallery-file-preview{position:relative;display:flex;align-items:center;justify-content:center;width:100%;height:66px;flex:0 0 66px;overflow:hidden;background:#080808;border-radius:4px;color:#3aff9d;font:800 10px/1.2 system-ui,sans-serif}
.sc-gallery-file-preview img{display:block;width:100%;height:100%;object-fit:contain;background:#080808}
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

		// Keep gallery media inside the unobstructed viewing area. The file strip
		// occupies the lower edge of the viewport, so increase the stage's bottom
		// inset while it is visible; overflow clipping also contains zoomed/panned media.
		style.textContent += '\n#sc-gallery-stage{overflow:hidden!important;clip-path:inset(0)!important}\n#sc-zoom-overlay.sc-gallery-file-view-open #sc-gallery-stage{bottom:216px!important}\n@media(max-width:700px){#sc-zoom-overlay.sc-gallery-file-view-open #sc-gallery-stage{bottom:184px!important}}\n';
		// Hide secondary gallery controls while preserving the controls users still
		// need in compact mode. The stage begins below the Start Slideshow button.
		style.textContent += '\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools{display:flex!important;top:54px!important;right:14px!important;width:190px!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools>:not(.sc-slideshow-row){display:none!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools .sc-slideshow-row{display:flex!important;align-items:stretch!important;width:100%!important;min-width:0!important;gap:6px!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools .sc-slideshow-row select{display:block!important;flex:0 0 64px!important;width:64px!important;min-width:64px!important;height:32px!important;padding:0 4px!important;font-size:10px!important;text-align:center!important;text-align-last:center!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools .sc-slideshow-row button{display:flex!important;flex:1 1 0!important;width:auto!important;min-width:0!important;height:32px!important;min-height:32px!important;padding:0 6px!important;font-size:11px!important;line-height:1!important;white-space:nowrap!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-close-zoom-btn{display:block!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-arrow-left,.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-arrow-right{display:flex!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-counter{display:block!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-gallery-file-view{display:none!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-info{display:none!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-info-show{display:flex!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden.sc-gallery-info-visible-while-hidden #sc-zoom-info{display:block!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden.sc-gallery-info-visible-while-hidden #sc-zoom-info-show{display:none!important}\n'+
			'.sc-gallery-open.sc-gallery-ui-hidden #sc-gallery-stage{top:96px!important;right:8px!important;bottom:8px!important;left:8px!important}\n'+
			'@media(max-width:700px){.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools{top:52px!important;right:7px!important;width:min(43vw,175px)!important}.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools .sc-slideshow-row{gap:5px!important}.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools .sc-slideshow-row select{width:56px!important;min-width:56px!important;flex:0 0 56px!important;height:30px!important;padding:0 2px!important;font-size:10px!important}.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools .sc-slideshow-row button{height:30px!important;min-height:30px!important;padding:0 2px!important;font-size:9px!important}.sc-gallery-open.sc-gallery-ui-hidden #sc-gallery-stage{top:90px!important;right:6px!important;bottom:6px!important;left:6px!important}}\n';

		style.textContent += '\n.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools .sc-slideshow-row{display:grid!important;grid-template-columns:minmax(0,1fr) 66px!important;gap:6px!important}.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools .sc-slideshow-row button{width:100%!important;flex:none!important;height:34px!important;min-height:34px!important;padding:0 5px!important;font-size:10px!important}.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools .sc-slideshow-row select{display:block!important;width:66px!important;min-width:66px!important;flex:none!important;height:34px!important;min-height:34px!important}\n@media(max-width:700px){.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools .sc-slideshow-row{grid-template-columns:minmax(0,1fr) 58px!important;gap:5px!important}.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools .sc-slideshow-row button{height:32px!important;min-height:32px!important;padding:0 2px!important;font-size:9px!important}.sc-gallery-open.sc-gallery-ui-hidden #sc-zoom-tools .sc-slideshow-row select{width:58px!important;min-width:58px!important;height:32px!important;min-height:32px!important}#sc-zoom-tools .sc-slideshow-row{display:grid!important;grid-template-columns:minmax(0,1fr) 58px!important;gap:5px!important}#sc-zoom-tools .sc-slideshow-row button{height:32px!important;min-height:32px!important;padding:0 2px!important;font-size:9px!important;letter-spacing:-.25px!important}#sc-zoom-tools .sc-slideshow-row select{display:block!important;width:58px!important;min-width:58px!important;height:32px!important;min-height:32px!important;padding:0 2px!important;font-size:9px!important}}\n';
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

		const defaultPanelButton=document.createElement('button');
		defaultPanelButton.type='button';
		defaultPanelButton.className='sc-header-btn sc-panel-default-button';
		defaultPanelButton.textContent='Default';
		defaultPanelButton.title='Restore the saved default panel settings';
		header.appendChild(defaultPanelButton);

		const mobileButton=document.createElement('div');
		mobileButton.className='sc-header-btn';
		mobileButton.textContent=mobileMode?'M':'Mobile';
		header.appendChild(mobileButton);

		const hideButton=document.createElement('div');
		hideButton.className='sc-header-btn';
		hideButton.textContent=mobileMode?'H':'Hide';
		header.appendChild(hideButton);

		const showMediaPanelButton=document.createElement('div');
		showMediaPanelButton.className='sc-show-media';
		showMediaPanelButton.textContent='Show Media Assistant Panel';
		document.documentElement.appendChild(showMediaPanelButton);

		const mobileShowButton=document.createElement('div');
		mobileShowButton.className='sc-mobile-show';
		mobileShowButton.textContent='S';
		document.documentElement.appendChild(mobileShowButton);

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
			if(!mobileMode&&!panelHidden){
				panel.style.setProperty('--sc-scale',clamp(panel.getBoundingClientRect().width/PW,.75,2).toFixed(3));
			}
		};

		const restoreSavedPanel=()=>{
			if(mobileMode)return;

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
			if(resettingAllSettings||restoringPanelDefaults||panelGeometryLocked||mobileMode||panelHidden||!panel.isConnected)return;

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
			if(mobileMode||panelHidden||panelGeometryLocked)return;
			requestAnimationFrame(()=>{
				panel.style.height='auto';
				panel.style.height=clamp(panel.scrollHeight,150,viewportHeight())+'px';
				panel.style.overflow='hidden';
				updatePanelScale();
				savePanel();
			});
		};

		/* PANEL DRAG */

		let panelDragging=false,panelDragX=0,panelDragY=0,panelDragPointerId=null;

		const isDownloadAttachedToPanel=()=>
		downloadView.style.display==='flex'&&
			  downloadView.classList.contains('sc-dl-panel-view')&&
			  panel.contains(downloadView);

		const canDragPanel=()=>
		!panelHidden&&
			  !galleryOpen&&
			  !downloadFullscreenActive&&
			  (!mobileMode||isDownloadAttachedToPanel());

		// The title remains visible while the download library is attached, so it can
		// continue to act as the panel's drag handle in both desktop and mobile modes.
		title.addEventListener('pointerdown',e=>{
			if(e.button!==0||!canDragPanel())return;
			panelDragging=true;
			panelDragPointerId=e.pointerId;
			const rect=panel.getBoundingClientRect();
			panelDragX=e.clientX-rect.left;
			panelDragY=e.clientY-rect.top;
			document.body.style.userSelect='none';
			try{title.setPointerCapture(e.pointerId);}catch{}
			e.preventDefault();
		});

		document.addEventListener('pointermove',e=>{
			if(!panelDragging||e.pointerId!==panelDragPointerId)return;
			const maxLeft=Math.max(0,innerWidth-panel.offsetWidth);
			const maxTop=Math.max(0,innerHeight-panel.offsetHeight);
			panel.style.left=clamp(e.clientX-panelDragX,0,maxLeft)+'px';
			panel.style.top=clamp(e.clientY-panelDragY,0,maxTop)+'px';
		});

		const finishPanelDrag=e=>{
			if(!panelDragging)return;
			if(e&&panelDragPointerId!==null&&e.pointerId!==undefined&&e.pointerId!==panelDragPointerId)return;
			panelDragging=false;
			panelDragPointerId=null;
			document.body.style.userSelect='';
			savePanel();
		};

		document.addEventListener('pointerup',finishPanelDrag);
		document.addEventListener('pointercancel',finishPanelDrag);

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

		const originalLabels=new WeakMap();

		const mobileLabel=t=>{
			if(t.includes('Scroll To Top'))return'T';
			if(t.includes('Scroll To Bottom'))return'B';
			if(t.includes('Most Recent Post'))return'MR';
			if(t.includes('Gallery'))return'G';
			if(t.includes('Original Media'))return'OM';
			if(t.includes('Download Menu'))return'D';
			if(t.includes('Hide All Images')||t.includes('Show All Images'))return'H';
			if(t.includes('Expanded All Images')||t.includes('Shrink All Images'))return'E';
			if(t==='More Controls')return'+';
			if(t==='Hide More Controls')return'-';
			if(t.includes('Auto Scroll'))return'A';
			if(t.includes('Previous Page'))return'P';
			if(t.includes('Next Page'))return'N';
			if(t.includes('Sort By Reaction'))return'R';
			if(t.includes('Sort By Date'))return'D';
			if(t.includes('Up'))return'U';
			if(t.includes('Down'))return'D';
			if(t.includes('+ Speed'))return'+';
			if(t.includes('- Speed'))return'-';
			return t[0]||'?';
		};

		const getMainButtonLabelNode=b=>b.querySelector(':scope > .sc-download-menu-label, :scope > .sc-auto-label')||b;

		const applyMobileLabels=()=>{
			content.querySelectorAll('.sc-btn').forEach(b=>{
				const labelNode=getMainButtonLabelNode(b);
				if(!originalLabels.has(b))originalLabels.set(b,labelNode.textContent);
				const label=originalLabels.get(b);
				labelNode.textContent=mobileLabel(label);
				b.title=label;
			});

			if(typeof moreButton!=='undefined'){
				moreButton.textContent=moreControlsOpen?'-':'+';
			}
		};

		const restoreLabels=()=>{
			content.querySelectorAll('.sc-btn').forEach(b=>{
				const labelNode=getMainButtonLabelNode(b);
				if(originalLabels.has(b))labelNode.textContent=originalLabels.get(b);
				b.title='';
			});

			if(typeof moreButton!=='undefined'){
				moreButton.textContent=moreControlsOpen?'Hide More Controls':'More Controls';
			}
		};

		/* ------------------------------ AUTO SCROLL ------------------------------ */

		const stopAutoScroll=()=>{
			clearInterval(autoScrollTimer);
			autoScrollTimer=null;
			autoScrollEnabled=false;
			setStoredValue('autoScrollEnabled',false);

			if(typeof autoMain!=='undefined'){
				autoMain.classList.remove('active');
			}
		};

		const startAutoScroll=()=>{
			clearInterval(autoScrollTimer);
			autoScrollTimer=setInterval(()=>{
				scrollBy(0,autoScrollSpeed*autoScrollDirection);
			},SI);
		};

		const autoBox=document.createElement('div');
		autoBox.className='sc-box';

		const autoMain=document.createElement('div');
		autoMain.className='sc-btn sc-auto-main';

		const autoLabel=document.createElement('span');
		autoLabel.className='sc-auto-label';

		const updateAutoLabel=()=>{
			autoLabel.textContent=`Auto Scroll ${autoScrollSpeed.toFixed(1)}`;
		};

		updateAutoLabel();
		autoMain.appendChild(autoLabel);

		const defaultSpeedButton=document.createElement('div');
		defaultSpeedButton.className='sc-default-btn';
		defaultSpeedButton.textContent='Default';

		defaultSpeedButton.addEventListener('click',e=>{
			e.preventDefault();
			e.stopPropagation();
			autoScrollSpeed=DS;
			setStoredValue('autoScrollSpeed',autoScrollSpeed);
			updateAutoLabel();
			if(autoScrollEnabled)startAutoScroll();
		});

		autoMain.appendChild(defaultSpeedButton);
		autoMain.classList.toggle('active',autoScrollEnabled);

		autoMain.addEventListener('click',()=>{
			autoScrollEnabled=!autoScrollEnabled;
			setStoredValue('autoScrollEnabled',autoScrollEnabled);
			autoMain.classList.toggle('active',autoScrollEnabled);
			clearInterval(autoScrollTimer);
			if(autoScrollEnabled)startAutoScroll();
		});

		const directionGroup=document.createElement('div');
		directionGroup.className='sc-btn-group';

		const upButton=makeButton('Up',()=>{
			autoScrollDirection=-1;
			setStoredValue('autoScrollDirection',-1);
			upButton.classList.add('active');
			downButton.classList.remove('active');
			if(autoScrollEnabled)startAutoScroll();
		},'sc-btn small');

		const downButton=makeButton('Down',()=>{
			autoScrollDirection=1;
			setStoredValue('autoScrollDirection',1);
			downButton.classList.add('active');
			upButton.classList.remove('active');
			if(autoScrollEnabled)startAutoScroll();
		},'sc-btn small');

		(autoScrollDirection===-1?upButton:downButton).classList.add('active');
		directionGroup.append(upButton,downButton);

		const speedGroup=document.createElement('div');
		speedGroup.className='sc-btn-group';

		const decreaseSpeedButton=makeButton('- Speed',()=>{
			autoScrollSpeed=Math.max(.5,autoScrollSpeed-.5);
			setStoredValue('autoScrollSpeed',autoScrollSpeed);
			updateAutoLabel();
			if(autoScrollEnabled)startAutoScroll();
		},'sc-btn small');

		const increaseSpeedButton=makeButton('+ Speed',()=>{
			autoScrollSpeed+=1;
			setStoredValue('autoScrollSpeed',autoScrollSpeed);
			updateAutoLabel();
			if(autoScrollEnabled)startAutoScroll();
		},'sc-btn small');

		speedGroup.append(decreaseSpeedButton,increaseSpeedButton);
		autoBox.append(autoMain,directionGroup,speedGroup);

		/* ------------------------------ SITE NAVIGATION ------------------------------ */

		const normalizedText=e=>String(
			e?.textContent||e?.value||e?.getAttribute('aria-label')||e?.title||''
		).replace(/\s+/g,' ').trim().toLowerCase();

		const findSiteButton=({exact=[],contains=[],selectors=[],hrefPattern=null})=>{
			const ex=exact.map(x=>x.toLowerCase());
			const co=contains.map(x=>x.toLowerCase());

			for(const sel of selectors){
				try{
					for(const el of document.querySelectorAll(sel)){
						const t=normalizedText(el);
						if(ex.includes(t)||co.some(x=>t.includes(x)))return el;

						if(hrefPattern&&el.matches('a[href]')&&hrefPattern.test(el.getAttribute('href')||'')){
							return el;
						}
					}
				}catch{}
			}

			const candidates=$$('a[href],button,[role="button"],input[type="button"],input[type="submit"]');

			for(const el of candidates){
				if(ex.includes(normalizedText(el)))return el;
			}

			for(const el of candidates){
				if(co.some(x=>normalizedText(el).includes(x)))return el;
			}

			if(hrefPattern){
				return candidates.find(el=>el.matches('a[href]')&&hrefPattern.test(el.getAttribute('href')||''))||null;
			}

			return null;
		};

		const activateSiteButton=b=>{
			if(!b)return false;

			if(b.matches?.('a[href]')){
				const href=b.href||b.getAttribute('href')||'';
				if(href&&href!=='#'&&!href.startsWith('javascript:')){
					location.assign(href);
					return true;
				}
			}

			b.click();
			return true;
		};

		const clickNextPage=()=>{
			const b=findSiteButton({
				exact:['next','next page','next thread','next ›','next »','› next','» next'],
				contains:['next page','next thread'],
				selectors:[
					'a[rel="next"]',
					'.pageNav-jump--next',
					'.pageNav-jump--next a',
					'.pageNav-page--next',
					'a[aria-label*="next" i]',
					'a[title*="next" i]'
				],
				hrefPattern:/(?:[?&]page=|\/page-|\/page\/|next)/i
			});

			return b?activateSiteButton(b):false;
		};

		const clickPreviousPage=()=>{
			const b=findSiteButton({
				exact:['previous','previous page','previous thread','previous ‹','previous «','‹ previous','« previous','prev'],
				contains:['previous page','previous thread'],
				selectors:[
					'a[rel="prev"]',
					'.pageNav-jump--prev',
					'.pageNav-jump--prev a',
					'.pageNav-page--prev',
					'a[aria-label*="previous" i]',
					'a[title*="previous" i]'
				],
				hrefPattern:/(?:[?&]page=|\/page-|\/page\/|prev)/i
			});

			return b?activateSiteButton(b):false;
		};

		const clickReactionSort=()=>{
			const b=findSiteButton({
				exact:['sort by reaction'],
				contains:['sort by reaction'],
				selectors:['[aria-label*="sort by reaction" i]','[title*="sort by reaction" i]']
			});

			return b?activateSiteButton(b):false;
		};

		const clickDateSort=()=>{
			const b=findSiteButton({
				exact:['sort by date'],
				contains:['sort by date'],
				selectors:['[aria-label*="sort by date" i]','[title*="sort by date" i]']
			});

			if(!b)return false;
			b.click();
			return true;
		};

		/* ------------------------------ MOST RECENT POST ------------------------------ */

		const MOST_RECENT_ACTION_KEY='scMostRecentPostAction';

		const pageNumberFromElement=el=>{
			if(!el)return 0;
			const text=String(el.textContent||'').trim();
			if(/^\d+$/.test(text))return Number(text);
			const href=el.getAttribute?.('href')||'';
			const match=href.match(/\/page-(\d+)(?:\/|$)|[?&]page=(\d+)/i);
			return match?Number(match[1]||match[2]):0;
		};

		const getLastThreadPage=()=>{
			const nav=document.querySelector('.pageNav-main')||
				  document.querySelector('.pageNav-page')?.closest('.pageNav')||
				  document.querySelector('.pageNav');
			if(!nav)return null;

			const currentLink=nav.querySelector('.pageNav-page--current a');
			const currentPage=pageNumberFromElement(currentLink)||
				  Number((location.pathname.match(/\/page-(\d+)(?:\/|$)/i)||[])[1]||1);
			const jumpInput=nav.querySelector('.js-pageJumpPage')||document.querySelector('.js-pageJumpPage');
			const maxFromInput=Number(jumpInput?.max)||0;
			const links=[...nav.querySelectorAll('li.pageNav-page a[href]')];
			const numbered=links.map(a=>({page:pageNumberFromElement(a),url:a.href})).filter(x=>x.page>0&&x.url);
			const maxFromLinks=numbered.reduce((m,x)=>Math.max(m,x.page),0);
			const lastPage=Math.max(maxFromInput,maxFromLinks,currentPage);
			if(!lastPage)return null;

			let url=numbered.find(x=>x.page===lastPage)?.url||'';
			if(!url){
				const template=nav.querySelector('.menu-row[data-page-url]')?.getAttribute('data-page-url')||
					  document.querySelector('.menu-row[data-page-url]')?.getAttribute('data-page-url')||'';
				if(template&&template.includes('%page%')){
					url=new URL(template.replace(/%page%/g,String(lastPage)),location.href).href;
				}else{
					const u=new URL(location.href);
					if(/\/page-\d+\/?$/i.test(u.pathname))u.pathname=u.pathname.replace(/\/page-\d+\/?$/i,'/page-'+lastPage);
					else if(/\/page\/\d+\/?$/i.test(u.pathname))u.pathname=u.pathname.replace(/\/page\/\d+\/?$/i,'/page/'+lastPage);
					else u.pathname=u.pathname.replace(/\/?$/,'/')+'page-'+lastPage;
					url=u.href;
				}
			}
			return{currentPage,lastPage,url};
		};

		const scrollThreadToBottom=()=>{
			const scroll=()=>{
				const scroller=document.scrollingElement||document.documentElement||document.body;
				const height=Math.max(scroller?.scrollHeight||0,document.body?.scrollHeight||0,document.documentElement?.scrollHeight||0);
				window.scrollTo({top:height,behavior:'smooth'});
			};
			scroll();
			// Recheck after images and embeds have had a moment to expand the page layout.
			setTimeout(scroll,700);
			setTimeout(scroll,1600);
		};

		const continueMostRecentPost=async()=>{
			let action=GM_getValue(MOST_RECENT_ACTION_KEY,null);
			if(!action||typeof action!=='object')return;
			if(!action.createdAt||Date.now()-action.createdAt>120000){
				setStoredValue(MOST_RECENT_ACTION_KEY,null);
				return;
			}

			if(action.stage==='scroll'){
				setStoredValue(MOST_RECENT_ACTION_KEY,null);
				setTimeout(scrollThreadToBottom,350);
				return;
			}

			// Give XenForo time to finish its date-sort navigation/rendering.
			await new Promise(resolve=>setTimeout(resolve,1100));
			action=GM_getValue(MOST_RECENT_ACTION_KEY,null);
			if(!action||action.stage!=='sort')return;

			const target=getLastThreadPage();
			if(target&&target.lastPage>target.currentPage&&target.url){
				setStoredValue(MOST_RECENT_ACTION_KEY,{stage:'scroll',createdAt:action.createdAt});
				location.assign(target.url);
				return;
			}

			setStoredValue(MOST_RECENT_ACTION_KEY,null);
			scrollThreadToBottom();
		};

		const runMostRecentPost=()=>{
			stopAutoScroll();
			const action={stage:'sort',createdAt:Date.now()};
			// Save first because the site's sort control may navigate/reload the page.
			setStoredValue(MOST_RECENT_ACTION_KEY,action);
			if(!clickDateSort()){
				setStoredValue(MOST_RECENT_ACTION_KEY,null);
				alert('Could not find the Sort By Date control on this page.');
				return;
			}
			// The saved stage survives a full page reload caused by the site's sort control.
			setTimeout(continueMostRecentPost,1100);
		};

		/* ------------------------------ IMAGE CONTROLS ------------------------------ */

		let expandAllButton;

		const applyExpandedImage=image=>{
			if(!image)return;

			image.classList.add('sc-expanded-image');

			[
				['display','block'],
				['width','100%'],
				['max-width','100%'],
				['height','auto'],
				['max-height','none'],
				['object-fit','contain']
			].forEach(([p,v])=>image.style.setProperty(p,v,'important'));
		};

		const removeExpandedImage=image=>{
			if(!image)return;

			image.classList.remove('sc-expanded-image');

			['display','width','max-width','height','max-height','object-fit']
			.forEach(p=>image.style.removeProperty(p));
		};

		const updateExpandButton=()=>{
			if(!expandAllButton)return;

			if(allImagesHidden){
				expandAllButton.classList.add('sc-expand-hidden');
				expandAllButton.style.display='none';
				return;
			}

			expandAllButton.classList.remove('sc-expand-hidden');
			expandAllButton.style.display='flex';

			expandAllButton.textContent=mobileMode
				?'E'
				:allImagesExpanded?'Shrink All Images':'Expanded All Images';
		};

		const setAllImagesExpanded=state=>{
			allImagesExpanded=state;

			$$('img.bbImage').forEach(img=>{
				if(allImagesExpanded&&!allImagesHidden)applyExpandedImage(img);
				else removeExpandedImage(img);
			});

			updateExpandButton();
			mobileMode?fitMobilePanel():fitDesktopPanel();
		};

		expandAllButton=makeButton('Expanded All Images',()=>{
			stopAutoScroll();
			setAllImagesExpanded(!allImagesExpanded);
		});

		const hideAllButton=makeButton('Hide All Images',()=>{
			stopAutoScroll();

			allImagesHidden=!allImagesHidden;

			$$('img.bbImage').forEach(img=>{
				removeExpandedImage(img);

				if(allImagesHidden){
					img.style.setProperty('display','none','important');
				}else{
					img.style.removeProperty('display');
				}
			});

			allImagesExpanded=false;

			hideAllButton.textContent=mobileMode
				?'H'
				:allImagesHidden?'Show All Images':'Hide All Images';

			updateExpandButton();
			mobileMode?fitMobilePanel():fitDesktopPanel();
		});

		/* ------------------------------ MORE CONTROLS ------------------------------ */

		const extraControls=document.createElement('div');
		extraControls.className='sc-extra';
		extraControls.style.display=moreControlsOpen?'flex':'none';

		const previousPageButton=makeButton('Previous Page',()=>{
			stopAutoScroll();
			if(!clickPreviousPage())alert('Could not find the Previous Page control on this page.');
		});

		const nextPageButton=makeButton('Next Page',()=>{
			stopAutoScroll();
			if(!clickNextPage())alert('Could not find the Next Page control on this page.');
		});

		const reactionSortButton=makeButton('Sort By Reaction',()=>{
			stopAutoScroll();
			if(!clickReactionSort())alert('Could not find the Sort By Reaction control on this page.');
		});

		const dateSortButton=makeButton('Sort By Date',()=>{
			stopAutoScroll();
			if(!clickDateSort())alert('Could not find the Sort By Date control on this page.');
		});

		const fontSizeCycleValues=[50,75,100,125,150,175,200];
		const scriptInfoFontButtons=[];
		const applyScriptInfoFontScale=value=>{
			scriptInfoFontScale=clamp(Number(value)||100,50,200);
			const cssScale=(scriptInfoFontScale/100).toFixed(2);
			[scriptInfoOverlay,changelogOverlay?.overlay,scriptCodeOverlay?.overlay].forEach(page=>{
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

		extraControls.append(
			autoBox,
			previousPageButton,
			nextPageButton,
			reactionSortButton,
			dateSortButton
		);

		const moreButton=makeButton(
			moreControlsOpen?'Hide More Controls':'More Controls',
			()=>{
				moreControlsOpen=!moreControlsOpen;
				setStoredValue('moreControlsOpen',moreControlsOpen);

				extraControls.style.display=moreControlsOpen?'flex':'none';

				moreButton.textContent=mobileMode
					?(moreControlsOpen?'-':'+')
					:(moreControlsOpen?'Hide More Controls':'More Controls');

				mobileMode?fitMobilePanel():fitDesktopPanel();
			}
		);

		const scrollTopButton=makeButton('Scroll To Top',()=>{
			stopAutoScroll();
			scrollTo({top:0,behavior:'smooth'});
		});

		const scrollBottomButton=makeButton('Scroll To Bottom',()=>{
			stopAutoScroll();
			scrollTo({top:document.body.scrollHeight,behavior:'smooth'});
		});

		const mostRecentPostButton=makeButton('Most Recent Post',runMostRecentPost);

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
			mobileShowButton.style.display='none';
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
			mobileShowButton.style.display='none';
			content.style.display='none';
			downloadView.style.display='flex';
			panel.classList.toggle('sc-download-open',mobileMode);
			panel.classList.add('sc-download-attached');
			if(mobileMode){
				applyMobileMode();
				panel.classList.add('sc-download-open');
				fitMobilePanel();
			}else{
				updatePanelScale();
			}
		};

		const openDownloadMenu=async(attachDirectly=false)=>{
			if(!downloadPanelGeometry){
				downloadPanelGeometry=capturePanelGeometry();
				panelGeometryLocked=true;
			}
			content.style.display='none';
			downloadView.style.display='flex';
			panel.classList.toggle('sc-download-open',mobileMode);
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
				if(mobileMode)fitMobilePanel();
				else fitDesktopPanel();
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
				if(mobileMode)mobileShowButton.style.display='flex';
				else showMediaPanelButton.style.display='block';
			}else{
				panel.style.display='block';
				showMediaPanelButton.style.display='none';
				mobileShowButton.style.display='none';
			}
			if(mobileMode)applyMobileMode();
			if(!panelHidden)restorePanelGeometry(downloadPanelGeometry,{preservePosition:true});
			panelGeometryLocked=false;
			downloadPanelGeometry=null;
			if(!panelHidden&&!mobileMode)savePanel();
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
			stopAutoScroll();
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
					loadAllOriginalMediaButton.textContent=mobileMode?mobileLabel('Load all Original Media'):'Load all Original Media';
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
		refreshImagesButton.textContent=mobileMode?'RI':'Refresh Images';
		refreshImagesButton.setAttribute('aria-label','Refresh and reload thread images');
		refreshImagesButton.title='Recheck available thread images and reload their original media';

		const panelFooter=document.createElement('div');
		panelFooter.className='sc-panel-footer';
		panelFooter.append(refreshImagesButton);

		const refreshImagesMobileButton=document.createElement('button');
		refreshImagesMobileButton.className='sc-refresh-images-mobile-button';
		const refreshImagesMobileLabel=document.createElement('span');
		refreshImagesMobileLabel.className='sc-refresh-images-mobile-label';
		refreshImagesMobileLabel.textContent='RI';
		const refreshImagesMobileCount=document.createElement('span');
		refreshImagesMobileCount.className='sc-refresh-images-mobile-count';
		refreshImagesMobileCount.textContent='…/…';
		refreshImagesMobileButton.append(refreshImagesMobileCount,refreshImagesMobileLabel);
		refreshImagesMobileButton.setAttribute('aria-label','Refresh Images');
		refreshImagesMobileButton.title='Recheck available thread images and reload their original media';

		const updateRefreshImagesMobileCount=()=>{
			const progress=preloadDiscoveryComplete?`${loadedImages}/${totalImages}`:'…/…';
			refreshImagesMobileCount.textContent=progress;
			refreshImagesMobileButton.setAttribute('aria-label',`Refresh Images · ${preloadDiscoveryComplete?`${loadedImages} of ${totalImages} images loaded`:'checking available images'}`);
		};

		const setRefreshImagesBusy=busy=>{
			refreshImagesButton.disabled=!!busy;
			refreshImagesMobileButton.disabled=!!busy;
			refreshImagesButton.textContent=busy?'Refreshing...':'Refresh Images';
			refreshImagesMobileLabel.textContent='RI';
			updateRefreshImagesMobileCount();
		};

		const runManualImageRefresh=async()=>{
			if(refreshImagesButton.disabled||refreshImagesMobileButton.disabled)return;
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
		refreshImagesMobileButton.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();runManualImageRefresh();});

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
    <li>Includes a configurable slideshow with adjustable playback intervals.</li>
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
   <h4>• Thread Image Controls</h4>
   <ul>
    <li>Expand all thread images to use the available post width.</li>
    <li>Hide all thread images and restore them when needed.</li>
   </ul>
   <h4>• Auto Scroll</h4>
   <ul>
    <li>Automatically scrolls up or down through a thread.</li>
    <li>Adjusts scroll speed with increase, decrease, and default-speed controls.</li>
    <li>Pauses while Gallery View is open and resumes after the gallery closes.</li>
   </ul>
   <h4>• Quick Navigation</h4>
   <ul>
    <li>Scroll to the top or bottom of the page.</li>
    <li>Jump to the most recent post.</li>
    <li>Navigate to the previous or next page.</li>
    <li>Sort threads by reaction or date.</li>
   </ul>
   <h4>• Customizable Floating Control Panel</h4>
   <ul>
    <li>Drag and resize the SimpCity Media Assistant panel.</li>
    <li>Automatically scales the interface to suit the panel width.</li>
    <li>Hide and restore the panel when you need more page space.</li>
    <li>Expand More Controls to access additional navigation and sorting.</li>
   </ul>
   <h4>• Mobile Mode</h4>
   <p>Provides a compact mobile-friendly panel with abbreviated controls, touch-friendly gallery navigation, and mobile pinch-to-zoom and pan support. Gallery spacing is adjusted for smaller screens, and the Refresh Images button displays a compact loaded/total image counter while media is being checked.</p>
   <h4>• Script Information &amp; Release Notes</h4>
   <ul>
    <li>View the current installed build's changelog and a built-in copy of the supplied Greasy Fork release history, including direct version links.</li>
    <li>View a built-in source snapshot for the currently installed build; no remote latest-version source is fetched.</li>
    <li>Adjust the Script Info page text size independently of the rest of the interface.</li>
   </ul>
   <h4>• Persistent Settings</h4>
   <p>The script saves user preferences through Tampermonkey storage, including panel position and size, mobile mode, panel visibility, additional-control visibility, Script Info font size, auto-scroll settings, download thumbnail size, slideshow interval, gallery file-view visibility, gallery information-panel layout, and the Hide Images, Hide GIFs, and Hide Videos filters.</p>
   <h4>• Reset Option</h4>
   <p>A Tampermonkey menu command is available to reset SimpCity Media Assistant settings, clear saved panel and layout preferences, and restore the default brand-new-install configuration.</p>
   <p>SimpCity Media Assistant is designed to make large, media-heavy SimpCity threads easier to browse, organize, view, and download on both desktop and mobile devices.</p>
  </article>
 </div>
`;

		scriptInfoOverlay.style.setProperty('--sc-info-font-scale',(scriptInfoFontScale/100).toFixed(2));

		const scriptInfoTopbar=scriptInfoOverlay.querySelector('.sc-script-info-topbar');
		const scriptInfoCloseButton=scriptInfoTopbar?.querySelector('.sc-script-info-close');
		const changelogButton=document.createElement('button');
		changelogButton.type='button';
		changelogButton.className='sc-script-info-page-button';
		changelogButton.textContent='Changelog';
		changelogButton.setAttribute('aria-label','Open script changelog and Greasy Fork version history');
		const scriptCodeButton=document.createElement('button');
		scriptCodeButton.type='button';
		scriptCodeButton.className='sc-script-info-page-button';
		scriptCodeButton.textContent='Script Code';
		scriptCodeButton.setAttribute('aria-label','View the currently installed script source code');
		const scriptInfoActions=document.createElement('div');
		scriptInfoActions.className='sc-script-info-actions';
		if(scriptInfoTopbar&&scriptInfoCloseButton){
			scriptInfoActions.append(fontSizeCycleButton,changelogButton,scriptCodeButton,scriptInfoCloseButton);
			scriptInfoTopbar.appendChild(scriptInfoActions);
		}

		document.documentElement.appendChild(scriptInfoOverlay);

		let scriptInfoPreviousOverflow='';
		let changelogOverlay=null;
		let scriptCodeOverlay=null;
		const closeScriptInfo=()=>{
			scriptInfoOverlay.style.display='none';
			if(changelogOverlay)changelogOverlay.overlay.style.display='none';
			if(scriptCodeOverlay)scriptCodeOverlay.overlay.style.display='none';
			if(document.body)document.body.style.overflow=scriptInfoPreviousOverflow;
			panel.style.display=panelHidden?'none':'block';
			showMediaPanelButton.style.display=panelHidden&&!mobileMode?'block':'none';
			mobileShowButton.style.display=panelHidden&&mobileMode?'flex':'none';
			if(!panelHidden)restorePanelGeometry(scriptInfoPanelGeometry);
			panelGeometryLocked=false;
			scriptInfoPanelGeometry=null;
			if(!panelHidden&&!mobileMode)savePanel();
			if(mobileMode&&!panelHidden)fitMobilePanel();
		};

		const createScriptExtraPage=(id,title)=>{
			const overlay=document.createElement('section');
			overlay.id=id;
			overlay.className='sc-script-extra-overlay';
			overlay.setAttribute('role','dialog');
			overlay.setAttribute('aria-modal','true');
			overlay.setAttribute('aria-label',title);
			overlay.style.setProperty('--sc-info-font-scale',(scriptInfoFontScale/100).toFixed(2));
			const topbar=document.createElement('div');
			topbar.className='sc-script-extra-topbar';
			const heading=document.createElement('h1');
			heading.className='sc-script-extra-title';
			heading.textContent=title;
			const actions=document.createElement('div');
			actions.className='sc-script-extra-actions';
			const pageFontSizeButton=createScriptInfoFontButton();
			const backButton=document.createElement('button');
			backButton.type='button';
			backButton.className='sc-script-extra-button';
			backButton.textContent='Back To Script Info';
			const closeButton=document.createElement('button');
			closeButton.type='button';
			closeButton.className='sc-script-extra-button';
			closeButton.textContent='Close';
			actions.append(pageFontSizeButton,backButton,closeButton);
			topbar.append(heading,actions);
			const body=document.createElement('div');
			body.className='sc-script-extra-scroll';
			overlay.append(topbar,body);
			document.documentElement.appendChild(overlay);
			const open=()=>{
				scriptInfoOverlay.style.display='none';
				overlay.style.display='flex';
				backButton.focus();
			};
			const back=()=>{
				overlay.style.display='none';
				scriptInfoOverlay.style.display='flex';
			};
			backButton.addEventListener('click',back);
			closeButton.addEventListener('click',closeScriptInfo);
			return{overlay,body,open,back};
		};

		changelogOverlay=createScriptExtraPage('sc-script-changelog-overlay','SimpCity Media Assistant Changelog');
		scriptCodeOverlay=createScriptExtraPage('sc-script-code-overlay','SimpCity Media Assistant — Script Code');

		scriptInfoButton.addEventListener('click',()=>{
			scriptInfoPreviousOverflow=document.body?.style.overflow||'';
			scriptInfoPanelGeometry=capturePanelGeometry();
			panelGeometryLocked=true;
			if(document.body)document.body.style.overflow='hidden';
			panel.style.display='none';
			showMediaPanelButton.style.display='none';
			mobileShowButton.style.display='none';
			scriptInfoOverlay.style.display='flex';
			scriptInfoOverlay.querySelector('.sc-script-info-close')?.focus();
		});
		scriptInfoCloseButton?.addEventListener('click',closeScriptInfo);
		scriptInfoOverlay.addEventListener('click',e=>{
			if(e.target===scriptInfoOverlay)closeScriptInfo();
		});

		document.addEventListener('keydown',e=>{
			if(e.key!=='Escape')return;
			if(scriptCodeOverlay?.overlay.style.display==='flex'){
				e.preventDefault();
				scriptCodeOverlay.back();
			}else if(changelogOverlay?.overlay.style.display==='flex'){
				e.preventDefault();
				changelogOverlay.back();
			}else if(scriptInfoOverlay.style.display==='flex'){
				e.preventDefault();
				closeScriptInfo();
			}
		});

		/* ------------------------------ BUILT-IN SCRIPT CHANGELOG ------------------------------ */

		// This history is intentionally stored in the userscript. Opening the Changelog
		// page does not make a network request or depend on Greasy Fork being available.
		const localChangelogCard=document.createElement('article');
		localChangelogCard.className='sc-changelog-current';
		localChangelogCard.innerHTML=`
 <h2>Current Installed Build — v${SCRIPT_VERSION}</h2>
 <ul>
  <li>Fixed panel size and layout changing after returning from Download Menu or Script Info.</li>
  <li>Improved preloading so unverified .md./.th. full-size URL rewrites cannot replace a working thumbnail.</li>
  <li>Improved original-image source selection and added a fallback when a rewritten image URL fails.</li>
  <li>Made Download Selected faster by downloading up to four files concurrently and removing the per-file delay.</li>
  <li>Kept the full thread-wide preload totals and success/failure counts visible during automatic retry passes.</li>
  <li>Kept the preload status in a fixed-height panel slot and retained the progress/detail rows after completion, preventing automatic retries from resizing the panel.</li>
  <li>Changed thread preloading to start at the bottom post and work upward.</li>
  <li>Improved Gallery View image switching by warming and decoding nearby images in a small bounded cache.</li>
  <li>Made Hide Images, Hide GIFs, and Hide Videos preferences persist across gallery closes and page changes.</li>
  <li>Paused delayed retry passes while Gallery View is open to reduce background network competition.</li>
  <li>Retained automatic retries for images that still need their original media URL.</li>
 </ul>`;
		changelogOverlay.body.appendChild(localChangelogCard);

		const legacyChangelogText=`SimpCity Media Assistant

Changelog — v19.1.10 to v19.2.36

A major update focused on improving the media gallery, download manager, mobile experience, media compatibility, customization, and overall usability.

Gallery & Media Viewing
• Added a fullscreen media gallery for browsing images, GIFs, videos, and supported embedded media.
• Added individual Gallery View buttons to forum posts, positioned at the top of each post.
• Improved on-screen gallery navigation buttons, including sizing, positioning, and alignment.
• Improved mouse and touch dragging for panning zoomed images.
• Improved gallery handling for embedded videos and supported media providers.
• Added separate filters to hide images, GIFs, and videos.
• Added slideshow functionality with adjustable playback intervals.
• Added controls to open original media, jump to the source post, and download the current item.

Media Information Panel
• Improved video and GIF metadata detection to retrieve available information from supported media sources.
• Improved information panel resizing and reset behavior.

Download Manager
• Added download menu button with a dedicated fullscreen media library.
• Added an option to attach the Download Menu directly inside the floating control panel.
• Added the ability to switch between fullscreen and attached download views.
• Added a thumbnail-size slider for adjusting the media library layout.
• Added filtering for all media, images, GIFs, and videos.
• Added a search function available in fullscreen mode.
• Added individual file downloads.
• Added multiple-file selection, Select All, Clear Selection, and Download Selected.
• Added download progress indicators.
• Added a Stop Downloads control.
• Added a Failed Downloads section that identifies files that fail to download.
• Added individual failed-file status indicators and error information.

Image Preloading & Media Detection
• Fixed preloading not showing original file and using a thumbnail instead.
• Improved automatic image preloading.
• Added progress information while original media is loading.
• Improved thumbnail previews for supported media sources.

Navigation & Sorting
• Added button for navigation to the most recent post.

Script Info
• Added a fullscreen Script Info page accessible from the More Controls section.

Settings & Persistence
• Improved panel location persistence and preference saving through Tampermonkey storage.

Compatibility, Permissions & Bug Fixes
• Added additional Tampermonkey @connect permissions for supported image and media domains.
• Improved cross-origin media access handling.`;

		const legacy19110Text=`Change Log

New Features
• Added Sort by Reaction button.
• Added Sort by Date button.
• Added a More Controls button to keep the main interface cleaner and less cluttered.
• Added Previous Page navigation.
• Added Next Page navigation.
• Added an Image Information Panel in Gallery View, displaying useful details about the currently viewed image.
• Added a Skip Image Preloading button, allowing users to bypass preloading if a thread takes too long or gets stuck.
• Improved overall keyboard support and keybind handling in Gallery Mode.

Improvements
• Greatly improved mobile support and cleaned up the mobile interface for a better experience on smaller screens.
• Improved the overall layout and organization of the control panel.

Fixes & Changes
• Fixed an issue with Expand All Images.
• Removed individual post support for expanding images, as it was unnecessary and simplified the feature.

Known Issues
• There is currently a minor issue with resetting the Image Information Panel. This will be addressed in a future update.`;

		const changelogEntries=[
			{version:'19.3.1',date:'November 11, 2026',links:[],notes:`Made per-post original-media loading run in parallel: several post buttons can load at the same time, each button reports Loaded x/y when its run ends, and the panel status shows the combined images of the selected posts instead of thread-wide totals. Post-scoped runs still do not schedule thread-wide retries, and a thread-wide load stops active post runs.`},
			{version:'19.3.0',date:'November 11, 2026',links:[],notes:`Changed original-media loading to be selective. Threads no longer scan and preload every image as soon as they open; instead each post has a Load Original Media button that resolves only the images inside that post. The panel keeps a Load all Original Media fallback directly below Gallery View for loading the whole page, and the preload status now reflects whether the active run covers one post or the full thread.`},
			{version:'19.2.84',date:'November 7, 2026',links:[],notes:`Fixed incomplete initial thread discovery. Startup now waits for the .bbImage list to settle before starting the preload, instead of stopping as soon as the first image or an unrelated embedded video/iframe is found. Discovery observes added post content and image-class changes, with a bounded maximum wait.`},
			{version:'19.2.83',date:'November 7, 2026',links:[],notes:`Restored fast repeat-thread preloading by separating provider-page resolution from forced cache refresh. Startup now resolves missing original-image URLs while reusing saved Goonbox URLs and newly persisted Pixhost original URLs; manual Refresh Images remains the option that deliberately bypasses cached resolution data. Cache entries are bounded and are cleared by the full Reset command.`},
			{version:'19.2.81',date:'November 7, 2026',links:[],notes:`Hardened Reset SimpCity Media Assistant so it invalidates active preload runs, stops delayed cache saves, clears in-memory provider/preload/gallery caches, and waits for previously-started storage writes, and blocks late writes while reset is running. The reset now repeats the Tampermonkey-storage cleanup to catch dynamic keys and still preserves SimpCity's own site data.`},
			{version:'19.2.80',date:'November 7, 2026',links:[],notes:`Added a Retry All button to the Failed Downloads section in the Download Menu. It retries every failed media item still available on the current thread, uses the existing bounded download concurrency, updates the failure list as downloads recover, and can be stopped with Stop Downloads.`},
			{version:'19.2.79',date:'November 7, 2026',links:[],notes:`Improved preload speed by preventing initial preload from making unnecessary Pixhost page requests and Goonbox API lookups when direct or cached URLs are available.
Changed the first preload pass to make one validation pass per image instead of repeating several serial rounds; manual refreshes retain an extra pass and automatic retries use one bounded pass each.
Reduced initial failed-candidate wait time and capped sequential candidate checks to three per image.`},
			{version:'19.2.78',date:'November 7, 2026',links:[],notes:`Reserved a fixed-height slot for the preload status from panel initialization so its appearance cannot expand the panel.
Kept the progress bar and detail line present at completion and during automatic retry passes, preventing status transitions from changing panel height.`},
			{version:'19.2.77',date:'November 7, 2026',links:[],notes:`Improved Gallery View responsiveness by discarding stale queued image warmups during rapid navigation and keeping preparation focused on the nearest upcoming images. Coalesced repeated information-panel layout work into a single animation frame.
Reduced RedGIFs keyboard-volume interference by releasing iframe focus after clicks and consuming vertical-arrow shortcuts while Gallery View is active.`},
			{version:'19.2.76',date:'November 7, 2026',links:[],notes:`Fixed preload status resetting to the retry subset count by retaining the original thread-wide total and per-image loaded/failed results during automatic retries.
Changed image preload order to process the bottom-most thread posts first while preserving image order within each post.
Improved Gallery View image switching by prewarming and decoding a small number of neighboring images with a bounded cache and low background concurrency.
Made Hide Images, Hide GIFs, and Hide Videos preferences persist when Gallery View closes and across thread page changes.
Paused automatic background retry passes while Gallery View is open to reduce competition with gallery media loading.`},
			{version:'19.2.75',date:'November 7, 2026',links:[],notes:`Added automatic retries when original-image URLs are temporarily unavailable or fail to load, including three delayed background retry passes for unresolved images.
Made Refresh Images bypass stale validation and provider-resolution caches so it can recheck failed images without requiring repeated manual clicks.
Improved source discovery by checking direct image-file links attached to thumbnails and testing multiple candidate URLs.
Preserved the currently working thumbnail and its responsive-image sources unless a larger image has been verified and successfully loaded.
Reduced preload concurrency from 12 to 6 workers to lower the chance of temporary CDN throttling or failed requests.`},
			{version:'19.2.74',date:'November 7, 2026',links:[],notes:`Fixed the floating panel changing size after closing Download Menu or Script Info by preserving and restoring its previous geometry.
Constrained the attached Download Menu to the existing panel size and its own scrollable file list.
Improved image source selection and stopped preloading from replacing a working thumbnail with an unverified .md./.th. URL rewrite.
Added a fallback to the original source URL if a guessed full-size image URL fails.
Improved Download Selected with up to four concurrent downloads and removed the 500 ms delay between files.`},
			{version:'19.2.73',date:'November 4, 2026',links:[],notes:`Kept the current gallery position counter (for example, 3 / 18) visible when Hide UI is enabled. The preview strip and other hidden controls remain hidden.`},
			{version:'19.2.72',date:'November 4, 2026',links:[],notes:`Fixed saved Hide UI styling appearing on the normal thread page after Gallery View was closed or the page was reloaded. Hide UI styling is now scoped to an open Gallery View.
Separated gallery-only visibility from saved panel defaults and prevented panel defaults from being saved while Gallery View is open or the desktop panel is hidden/mobile.
Improved Set Default and Default storage writes, and expanded the full-reset fallback list to include all known persistent settings.`},
			{version:'19.2.71',date:'November 4, 2026',links:[],notes:`Fixed Hide UI state leaking onto the page after closing Gallery View; the preference is retained and reapplied when Gallery View is opened again.
Replaced mobile gallery arrow glyphs with CSS-drawn arrows and simplified loading-status text to avoid character-encoding issues.`},
			{version:'19.2.70',date:'November 4, 2026',links:[],notes:`Changed the Start Slideshow button and seconds selector to fit neatly side by side on desktop and mobile.
Kept the slideshow interval selector visible in Hide UI mode.
Hid the per-post Gallery View buttons while Gallery View is open.`},
			{version:'19.2.69',date:'November 4, 2026',links:[],notes:`Kept the slideshow seconds selector visible beside Start Slideshow, including in Hide UI mode.
Fixed slideshow button sizing and alignment on desktop and mobile.`},
			{version:'19.2.68',date:'November 4, 2026',links:[],notes:`Changed Hide UI to keep the navigation arrows, Show Panel, Start Slideshow, and Close Gallery visible.
Moved gallery content below the Start Slideshow button while the other controls are hidden.
Fixed Show Panel access while Hide UI is enabled.`},
			{version:'19.2.67',date:'November 4, 2026',links:[],notes:`Removed automatic video playback from thread previews and Gallery View.
Removed automatic playback from supported Turbo and embedded video handling.
Videos now wait for the user to press Play.
Made the Hide UI setting persist across page changes.
Expanded the gallery viewing area when UI is hidden.`},
			{version:'19.2.66',date:'November 2, 2026',links:[],notes:`Added buttons to save your panel defaults.
Added a preview strip to Gallery View.
Added more information to the Script Info section.
Added the Refresh Images button.
Improved thumbnail support.
Fixed an issue with the old thumbnail-generation method.`},
			{version:'19.2.43',date:'October 31, 2026',links:[1982324],notes:`Added buttons to the Download Menu for better individual file navigation.
Added a Hide UI button to the gallery, mainly for better mobile visibility.
Added better file download destination support so the script stops prompting for common destination sites regarding downloads.
Added a Download Menu retry button to failed-download notifications.
Added improved persistence for failed-download notifications.
Fixed some files not resolving original images.`},
			{version:'19.2.38',date:'October 31, 2026',links:[1981541],notes:'No separate release notes were included in the supplied changelog.'},
			{version:'19.2.37',date:'October 31, 2026',links:[1981506,1981505,1981503,1981491,1981489,1981484,1981482,1981480,1981479,1981478],notes:legacyChangelogText},
			{version:'19.1.10',date:'Late October 2026',links:[1976073,1976072],notes:'These two revision entries were labeled “last week” in the supplied history. The exact publication day was not included in that source.'},
			{version:'19.1.10',date:'September 7, 2026',links:[1924174],notes:legacy19110Text},
			{version:'18.0.1',date:'April 2, 2026',links:[1788708],notes:'Added a reset panel button attached to Tampermonkey (use this if it disappears).\nAdded a mobile button and better mobile functionality.\nAdded a hide panel button.\nChanged some button labels to support mobile.\nUpdated the script description.\nCleaned up some comments and added an image.'},
			{version:'18.0.0',date:'April 2, 2026',links:[1788692],notes:'Added a reset panel button attached to Tampermonkey.\nAdded a mobile button and better mobile functionality.\nAdded a hide panel button.\nChanged some button labels to support mobile.\nUpdated the script description.'},
			{version:'17.00.0',date:'March 16, 2026',links:[1776291],notes:'No separate release notes were included in the supplied changelog.'},
			{version:'16.80.0',date:'February 9, 2026',links:[1752137],notes:'Revision date converted from the date supplied in the changelog.'},
			{version:'16.80.0',date:'January 31, 2026',links:[1745660,1745654],notes:'Greasy Fork version history lists these revisions as January 31, 2026.'}
		];

		const changelogHeading=document.createElement('h2');
		changelogHeading.className='sc-changelog-heading';
		changelogHeading.textContent='Greasy Fork Release History';
		changelogOverlay.body.appendChild(changelogHeading);

		changelogEntries.forEach((entry,index)=>{
			const details=document.createElement('details');
			details.className='sc-changelog-entry';
			if(index===0)details.open=true;
			const summary=document.createElement('summary');
			const version=document.createElement('span');
			version.textContent='v'+entry.version;
			const date=document.createElement('span');
			date.className='sc-changelog-date';
			date.textContent=entry.date;
			summary.append(version,date);
			details.appendChild(summary);
			const content=document.createElement('div');
			content.className='sc-changelog-content';
			content.textContent=entry.notes;
			details.appendChild(content);
			const links=document.createElement('div');
			links.className='sc-changelog-version-links';
			entry.links.forEach((id,linkIndex)=>{
				const link=document.createElement('a');
				link.className='sc-changelog-version-link';
				link.href=`https://greasyfork.org/en/scripts/564652-simpcity-media-assistant-downloader?version=${encodeURIComponent(id)}`;
				link.target='_blank';
				link.rel='noopener noreferrer';
				link.textContent=entry.links.length>1?`View revision ${linkIndex+1} (${id}) on Greasy Fork`:'View this version on Greasy Fork';
				links.appendChild(link);
				if(linkIndex<entry.links.length-1)links.appendChild(document.createTextNode(' · '));
			});
			details.appendChild(links);
			changelogOverlay.body.appendChild(details);
		});

		changelogButton.addEventListener('click',()=>{
			changelogOverlay.open();
		});

		/* ------------------------------ SCRIPT SOURCE VIEWER ------------------------------ */

		const scriptCodeNote=document.createElement('p');
		scriptCodeNote.className='sc-script-code-note';
		scriptCodeNote.textContent='This page displays a built-in source snapshot for the currently installed build. It does not fetch a remote or latest Greasy Fork version.';
		const scriptCodePre=document.createElement('pre');
		scriptCodePre.className='sc-script-code-pre';
		scriptCodePre.textContent='Open this page to display the currently installed script source…';
		scriptCodeOverlay.body.className='sc-script-extra-scroll sc-script-code-scroll';
		scriptCodeOverlay.body.append(scriptCodeNote,scriptCodePre);

		// The current build is embedded as a gzip-compressed source snapshot.
		// In the displayed source copy, this one payload line is abbreviated because
		// embedding the snapshot's own compressed data would recursively duplicate it.
		const SCRIPT_CODE_GZIP_B64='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';
		let embeddedScriptSourceCache='';
		const getEmbeddedScriptSource=async()=>{
			if(embeddedScriptSourceCache)return embeddedScriptSourceCache;
			if(typeof DecompressionStream==='undefined')throw new Error('This browser does not support local gzip decompression.');
			const binary=atob(SCRIPT_CODE_GZIP_B64);
			const bytes=Uint8Array.from(binary,ch=>ch.charCodeAt(0));
			const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
			embeddedScriptSourceCache=await new Response(stream).text();
			return embeddedScriptSourceCache;
		};

		scriptCodeButton.addEventListener('click',async()=>{
			scriptCodeOverlay.open();
			scriptCodeNote.textContent=`Built-in source snapshot · ${SCRIPT_VERSION} · stored locally in this build`;
			scriptCodePre.textContent='Loading the embedded source snapshot…';
			try{
				const source=await getEmbeddedScriptSource();
				scriptCodeNote.textContent=`Built-in source snapshot · ${SCRIPT_VERSION} · ${source.length.toLocaleString()} characters · payload line abbreviated`;
				scriptCodePre.textContent=source;
			}catch(error){
				scriptCodeNote.textContent='Could not decode the built-in source snapshot.';
				scriptCodePre.textContent=`The source snapshot is embedded in this script but could not be decoded: ${error.message||error}`;
			}
		});

		// Keep Script Info, Refresh Images, and Set Default together in one persistent row.
		panelFooter.insertBefore(scriptInfoButton,refreshImagesButton);
		const setDefaultPanelButton=makeButton('Set Default',async()=>{
			try{
				const currentDefaults=getCurrentPanelDefaults(panel); // Validate context/visibility before writing.
				await writePanelDefaults(currentDefaults);
				setDefaultPanelButton.textContent='Saved';
				setTimeout(()=>{if(setDefaultPanelButton.isConnected)setDefaultPanelButton.textContent='Set Default';},1200);
			}catch(error){
				console.warn('[SimpCity Media Assistant] Could not save default panel settings:',error);
				setDefaultPanelButton.textContent='Not Saved';
				setTimeout(()=>{if(setDefaultPanelButton.isConnected)setDefaultPanelButton.textContent='Set Default';},1500);
			}
		},'sc-panel-set-default-button');
		panelFooter.appendChild(setDefaultPanelButton);

		defaultPanelButton.addEventListener('click',async e=>{
			e.preventDefault();e.stopPropagation();
			const defaults=readPanelDefaults();
			restoringPanelDefaults=true;
			defaultPanelButton.textContent='Restoring...';
			const savedAt=Date.now();
			const restored={left:defaults.left,top:defaults.top,width:defaults.width,height:defaults.height,savedAt};
			try{await Promise.resolve(setStoredValue(PANEL_STORAGE_KEY,restored));}catch(error){console.warn('[SimpCity Media Assistant] Could not restore panel settings in userscript storage:',error);}
			try{setScriptLocalItem(PANEL_LOCAL_STORAGE_KEY,JSON.stringify(restored));}catch(error){console.warn('[SimpCity Media Assistant] Could not restore panel settings in local storage:',error);}
			try{await Promise.all([
				Promise.resolve(setStoredValue('mobileMode',false)),
				Promise.resolve(setStoredValue('panelHidden',false)),
				Promise.resolve(setStoredValue('moreControlsOpen',!!defaults.moreControlsOpen))
			]);}catch(error){console.warn('[SimpCity Media Assistant] Could not restore panel mode settings:',error);}
			// Gallery-only Hide UI is deliberately left untouched: it is just a saved
			// preference and is applied only after Gallery View opens on the next page.
			location.reload();
		});
		refreshImagesButton.textContent=mobileMode?'RI':'Refresh Images';

		content.append(
			scrollTopButton,
			scrollBottomButton,
			mostRecentPostButton,
			galleryButton,
			loadAllOriginalMediaButton,
			downloadMenuButton,
			hideAllButton,
			expandAllButton,
			moreButton,
			extraControls,
			panelFooter,
			refreshImagesMobileButton
		);

		panel.appendChild(downloadView);

		/* ------------------------------ MOBILE MODE ------------------------------ */

		function fitMobilePanel(){

			if(!mobileMode)return;

			requestAnimationFrame(()=>{
				panel.style.height='auto';

				const h=clamp(
					panel.scrollHeight,
					0,
					Math.max(0,innerHeight-28)
				);

				panel.style.height=h+'px';
				panel.style.overflow='hidden';

				panel.style.top=clamp(
					num(panel.style.top)||120,
					0,
					Math.max(0,innerHeight-h)
				)+'px';
			});
		}

		const applyMobileMode=()=>{
			document.documentElement.classList.toggle('scma-mobile-mode',mobileMode);

			if(mobileMode){

				panel.classList.add('sc-mobile');
				panel.style.display='block';
				panel.style.resize='none';

				panel.style.width='86px';
				panel.style.minWidth='86px';
				panel.style.maxWidth='86px';

				panel.style.height='auto';
				panel.style.minHeight='0';
				panel.style.maxHeight='calc(100vh - 28px)';

				panel.style.padding='5px';

				title.style.display='none';
				refreshImagesButton.textContent='RI';
				refreshImagesMobileLabel.textContent='RI';

				defaultPanelButton.textContent='Default';
				mobileButton.textContent='M';
				hideButton.textContent='H';

				preloadStatus.style.display='none';

				extraControls.style.display=moreControlsOpen?'flex':'none';
				moreButton.textContent=moreControlsOpen?'-':'+';

				applyMobileLabels();
				downloadMenuButton.classList.add('sc-download-menu-hidden');
				downloadMenuButton.style.display='none';

				hideAllButton.textContent='H';
				updateExpandButton();

				if(downloadView.style.display==='flex'){
					panel.classList.add('sc-download-open');
				}

				fitMobilePanel();

			}else{

				panel.classList.remove('sc-mobile','sc-download-open');

				panel.style.resize='both';

				panel.style.minWidth='230px';
				panel.style.minHeight='150px';

				panel.style.maxWidth='calc(100vw - 28px)';
				panel.style.maxHeight='calc(100vh - 28px)';

				panel.style.padding='12px';

				title.style.display='';
				refreshImagesButton.textContent='Refresh Images';
				refreshImagesMobileLabel.textContent='RI';

				defaultPanelButton.textContent='Default';
				mobileButton.textContent='Mobile';
				hideButton.textContent='Hide';

				restoreLabels();
				downloadMenuButton.classList.remove('sc-download-menu-hidden');
				downloadMenuButton.style.display='flex';

				hideAllButton.textContent=allImagesHidden
					?'Show All Images'
					:'Hide All Images';

				updateExpandButton();

				extraControls.style.display=moreControlsOpen?'flex':'none';

				moreButton.textContent=moreControlsOpen
					?'Hide More Controls'
					:'More Controls';

				updatePanelScale();
				updateBackgroundStatus();
			}
		};

		const hideMainPanel=()=>{

			panelHidden=true;
			setStoredValue('panelHidden',true);

			panel.style.display='none';

			if(mobileMode){
				mobileShowButton.style.display='flex';
				showMediaPanelButton.style.display='none';
			}else{
				showMediaPanelButton.style.display='block';
				mobileShowButton.style.display='none';
			}
		};

		const showMainPanel=()=>{

			panelHidden=false;
			setStoredValue('panelHidden',false);

			panel.style.display='block';

			if(mobileMode){
				applyMobileMode();
				mobileShowButton.style.display='none';
			}else{
				showMediaPanelButton.style.display='none';
				updateBackgroundStatus();
				fitDesktopPanel();
			}
		};

		hideButton.addEventListener('click',hideMainPanel);
		showMediaPanelButton.addEventListener('click',showMainPanel);
		mobileShowButton.addEventListener('click',showMainPanel);

		mobileButton.addEventListener('click',()=>{
			mobileMode=!mobileMode;

			setStoredValue('mobileMode',mobileMode);
			setStoredValue('panelHidden',false);
			setStoredValue('moreControlsOpen',false);

			location.reload();
		});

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
		const getImageTarget=async(image,options={})=>{
			const details=await getImageDownloadDetails(image,{resolvePage:false,...options});
			return details?.url||'';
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
			if(!activeScopedPreloadRuns.size&&preloadFinished&&autoScrollEnabled&&!galleryOpen)startAutoScroll();
		};

		const updateBackgroundStatus=()=>{
			if(isScopedPreloadStatus())syncScopedPreloadTotals();
			updateRefreshImagesMobileCount();

			if(mobileMode){
				preloadStatus.style.display='none';
				return;
			}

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
			if(autoScrollEnabled&&!galleryOpen)startAutoScroll();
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

		const saveMediaBlob=(blob,name)=>new Promise((resolve,reject)=>{

			let finished=false;
			let objectUrl='';

			const cleanup=()=>{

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

			const fallback=()=>{

				if(finished)return;

				try{

					if(!objectUrl){
						objectUrl=URL.createObjectURL(blob);
					}

					const link=document.createElement('a');

					link.href=objectUrl;
					link.download=name;
					link.style.display='none';

					document.documentElement.appendChild(link);

					link.click();
					link.remove();

					done();

				}catch(error){

					if(!finished){
						finished=true;
						cleanup();
						reject(error);
					}

				}

			};

			try{

				objectUrl=URL.createObjectURL(blob);

				GM_download({

					url:objectUrl,
					name,
					saveAs:false,

					onload:done,
					onerror:fallback,
					ontimeout:fallback,

					onabort:()=>{

						if(!finished){
							finished=true;
							cleanup();
							reject(new Error('Download cancelled.'));
						}

					}

				});

			}catch{
				fallback();
			}

		});

		const fetchResolvedImageBlob=async details=>{
			if(!details?.url)throw new Error('Could not resolve the original image URL.');
			try{
				return await fetchMediaBlob(details.url,details.referer||details.pageUrl||location.href,details.goonbox?{Origin:'https://goonbox.cr'}:{});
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

		const downloadOneImage=async image=>{

			const details=await getImageDownloadDetails(image);
			const url=details?.url||'';

			if(!url){
				throw new Error('Could not resolve the original image URL.');
			}

			let result;
			if(details.pixhost){
				result=await fetchResolvedImageBlob(details);
			}else try{
				result=await fetchMediaBlob(url,details.referer||location.href,details.goonbox?{Origin:'https://goonbox.cr'}:{});
			}catch(firstError){
				// The .md./.th. filename rewrite is a best-effort original-size guess. If
				// the host has no matching full-size URL, fall back to the actual source
				// URL rather than reporting a false failure.
				if(!details.goonbox&&details.sourceUrl&&details.sourceUrl!==url){
					try{
						result=await fetchMediaBlob(details.sourceUrl,details.referer||location.href);
						details.url=details.sourceUrl;
					}catch(fallbackError){
						throw new Error('Original-size URL and source image both failed: '+(fallbackError?.message||firstError?.message||'unknown error'));
					}
				}else if(!details.goonbox)throw firstError;
				const referers=[details.pageUrl,'https://goonbox.cr/',location.href].filter((value,index,array)=>value&&array.indexOf(value)===index);
				let retryError=firstError;
				let success=false;
				for(const referer of referers){
					if(referer===details.referer)continue;
					try{
						result=await fetchMediaBlob(url,referer,{Origin:'https://goonbox.cr'});
						success=true;
						break;
					}catch(error){retryError=error;}
				}
				if(!success&&details.id&&details.pageUrl){
					// The legacy API can return an expired or blocked URL. Re-read the image
					// landing page and extract its current /imagesN/ or /panda/ download target.
					const pageTarget=await requestGoonboxPageOriginal(details.id,details.pageUrl);
					if(pageTarget&&pageTarget!==url){
						try{
							result=await fetchMediaBlob(pageTarget,details.pageUrl,{Origin:'https://goonbox.cr'});
							details.url=pageTarget;
							success=true;
						}catch(error){retryError=error;}
					}
				}
				if(!success)throw new Error('Goonbox media download failed from '+(()=>{try{return new URL(details.url||url).hostname;}catch{return'Goonbox';}})()+': '+(retryError?.message||firstError?.message||'unknown error'));
			}

			let name=filenameFromUrl(details.url||url);

			const match=(result.contentDisposition||'').match(
				/filename\*=(?:UTF-8'')?([^;]+)|filename="?([^";]+)"?/i
			);

			if(match){

				try{
					name=decodeURIComponent(
						(match[1]||match[2]).replace(/^"|"$/g,'')
					);
				}catch{
					name=match[1]||match[2]||name;
				}

			}

			if(!/\.[a-z0-9]{2,8}$/i.test(name)){
				name+='.'+extensionFromMime(result.contentType);
			}

			await saveMediaBlob(result.blob,name);

			return name;
		};

		const getGalleryMediaDetails=async item=>{
			if(!item)return null;

			if(item.kind==='image'){
				const image=item.el;
				const imageDetails=await getImageDownloadDetails(image,{resolvePage:true});
				const originalUrl=imageDetails?.url||'';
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

				return{kind:'video',originalUrl:source,pageUrl:location.href,filename:filenameFromUrl(source)};
			}

			throw new Error('This media type cannot be downloaded.');
		};

		const downloadResolvedMedia=async details=>{
			if(details?.isYouTube){
				const error=new Error('YouTube video failed to download. Direct YouTube video downloads are not supported by this script. Use Open Original Media to watch the video on YouTube.');
				error.mediaPlatform='YouTube';
				error.youtubeVideoId=details.youtubeId||'';
				throw error;
			}
			if(!details?.originalUrl)throw new Error('Could not resolve the original media file.');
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
			await saveMediaBlob(result.blob,name);
			return name;
		};

		const downloadOneMedia=async item=>downloadResolvedMedia(await getGalleryMediaDetails(item));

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
		zoomStage.append(zoomImage,zoomNative);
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

		const slideshowRow=document.createElement('div');
		slideshowRow.className='sc-slideshow-row';

		const slideshowButton=document.createElement('button');
		slideshowButton.type='button';
		slideshowButton.textContent='Start Slideshow';

		const slideshowSpeed=document.createElement('select');
		slideshowSpeed.setAttribute('aria-label','Slideshow interval in seconds');
		slideshowSpeed.title='Time per slide (seconds)';

		[.5,.75,1,1.25,1.5,2,2.5,3].forEach(seconds=>{

			const option=document.createElement('option');

			option.value=String(seconds);
			option.textContent=seconds+'s';

			if(seconds===slideshowInterval)option.selected=true;

			slideshowSpeed.appendChild(option);

		});

		slideshowRow.append(slideshowButton,slideshowSpeed);

		const galleryFilterRow=document.createElement('div');
		galleryFilterRow.className='sc-gallery-filter-row sc-gallery-ui-hide-target';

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
		openOriginalButton.className='sc-gallery-ui-hide-target';
		openOriginalButton.textContent='Open Original Media';

		const gotoPostButton=document.createElement('button');
		gotoPostButton.type='button';
		gotoPostButton.className='sc-gallery-ui-hide-target';
		gotoPostButton.textContent='Go To Post';

		const galleryFileViewButton=document.createElement('button');
		galleryFileViewButton.type='button';
		galleryFileViewButton.className='sc-gallery-ui-hide-target sc-gallery-file-view-button';
		galleryFileViewButton.textContent='Show File View';
		galleryFileViewButton.setAttribute('aria-pressed','false');

		galleryFileViewButton.title='Show or hide the gallery file preview strip';

		const downloadImageButton=document.createElement('button');
		downloadImageButton.type='button';
		downloadImageButton.className='sc-gallery-ui-hide-target';
		downloadImageButton.textContent='Download';

		galleryTools.append(
			slideshowRow,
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

		// Warm a few neighboring gallery images into the browser's decoded-image cache.
		// This avoids waiting for network fetch + image decode on every arrow press,
		// while keeping the retained Image objects bounded to avoid unbounded memory use.
		const GALLERY_IMAGE_CACHE_LIMIT=10;
		const GALLERY_IMAGE_WARM_WORKERS=2;
		const galleryImageDecodeCache=new Map();
		const galleryImageWarmQueue=[];
		const galleryImageWarmQueued=new Set();
		let galleryImageWarmActive=0;
		const galleryImageSource=item=>{
			const element=item?.el;
			return element?.currentSrc||element?.getAttribute?.('src')||element?.src||'';
		};
		const trimGalleryImageCache=()=>{
			while(galleryImageDecodeCache.size>GALLERY_IMAGE_CACHE_LIMIT){
				const activeUrl=galleryImageSource(currentItem());
				const victim=[...galleryImageDecodeCache.entries()]
				.filter(([url,entry])=>url!==activeUrl&&entry.state!=='loading')
				.sort((a,b)=>a[1].lastUsed-b[1].lastUsed)[0];
				if(!victim)break;
				galleryImageDecodeCache.delete(victim[0]);
			}
		};
		const pumpGalleryImageWarmQueue=()=>{
			while(galleryImageWarmActive<GALLERY_IMAGE_WARM_WORKERS&&galleryImageWarmQueue.length){
				const url=galleryImageWarmQueue.shift();
				galleryImageWarmQueued.delete(url);
				if(!url||galleryImageDecodeCache.has(url))continue;
				galleryImageWarmActive++;
				const image=new Image();
				image.decoding='async';
				image.loading='eager';
				try{image.fetchPriority='low';}catch{}
				const entry={image,state:'loading',lastUsed:Date.now()};
				galleryImageDecodeCache.set(url,entry);
				let finished=false;
				const finish=ok=>{
					if(finished)return;
					finished=true;
					entry.state=ok&&image.naturalWidth>0?'ready':'failed';
					entry.lastUsed=Date.now();
					if(entry.state==='failed'&&galleryImageDecodeCache.get(url)===entry)galleryImageDecodeCache.delete(url);
					galleryImageWarmActive=Math.max(0,galleryImageWarmActive-1);
					trimGalleryImageCache();
					pumpGalleryImageWarmQueue();
				};
				image.onload=()=>finish(true);
				image.onerror=()=>finish(false);
				image.src=url;
				if(typeof image.decode==='function')image.decode().then(()=>finish(true)).catch(()=>{});
				if(image.complete)setTimeout(()=>finish(image.naturalWidth>0),0);
			}
		};
		const queueNearbyGalleryImageWarmup=()=>{
			if(!galleryOpen||!galleryItems.length)return;
			// Rapid navigation used to leave a long tail of obsolete warmup requests.
			// Retain in-flight requests, but rebuild the waiting queue around the current
			// position so network/decode work is spent on the images most likely next.
			galleryImageWarmQueue.length=0;
			galleryImageWarmQueued.clear();
			for(const offset of [1,2,-1]){
				const index=(galleryIndex+offset+galleryItems.length)%galleryItems.length;
				const item=galleryItems[index];
				if(item?.kind!=='image')continue;
				const url=galleryImageSource(item);
				if(!url||galleryImageDecodeCache.has(url)||galleryImageWarmQueued.has(url))continue;
				galleryImageWarmQueue.push(url);
				galleryImageWarmQueued.add(url);
			}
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

		const showGalleryItem=async()=>{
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
				if(galleryOpen&&!galleryInfoHidden)fitInfoPanel();
				return;
			}
			resetGalleryTransform();
			stopGalleryMedia();
			galleryEmptyMessage.style.display='none';
			updateGalleryCounter();
			updateGalleryFileViewActive(galleryFileViewOpen&&!galleryUiHidden);
			queueNearbyGalleryImageWarmup();

			if(item.kind==='image'){
				zoomImage.style.display='block';
				const source=galleryImageSource(item);
				if(source&&zoomImage.getAttribute('src')!==source)zoomImage.src=source;
				const warmEntry=source?galleryImageDecodeCache.get(source):null;
				if(warmEntry)warmEntry.lastUsed=Date.now();
				renderImageInformation(item.el);
				zoomImage.onload=()=>{
					if(currentItem()===item)renderImageInformation(item.el);
				};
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

		/* ------------------------------ SLIDESHOW ------------------------------ */

		const stopGallerySlideshow=()=>{

			clearInterval(slideshowTimer);

			slideshowTimer=null;

			slideshowButton.textContent='Start Slideshow';

			slideshowButton.classList.remove('active');

		};

		const startGallerySlideshow=()=>{

			if(!galleryOpen||!galleryItems.length)return;

			clearInterval(slideshowTimer);

			slideshowTimer=setInterval(()=>{

				if(!galleryOpen||!galleryItems.length){
					stopGallerySlideshow();
					return;
				}

				nextGalleryImage();

			},slideshowInterval*1000);

			slideshowButton.textContent='Stop Slideshow';

			slideshowButton.classList.add('active');

		};

		slideshowButton.addEventListener('click',e=>{

			e.preventDefault();
			e.stopPropagation();

			slideshowTimer
				?stopGallerySlideshow()
				:startGallerySlideshow();

		});

		slideshowSpeed.addEventListener('change',()=>{

			slideshowInterval=clamp(Number(slideshowSpeed.value),.5,3);

			setStoredValue('gallerySlideshowInterval',slideshowInterval);

			if(slideshowTimer)startGallerySlideshow();

		});

		/* ------------------------------ CURRENT MEDIA ACTIONS ------------------------------ */

		const currentMediaDetails=async()=>{
			const item=currentItem();
			if(!item)return null;
			const details=await getGalleryMediaDetails(item);
			if(item.kind==='image'){
				details.image=item.el;
				details.id=getGoonboxImageId(item.el);
				details.pageUrl=getGoonboxPageUrl(item.el,details.id)||details.pageUrl;
			}
			return details;
		};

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
			stopGallerySlideshow();
			galleryPausedAutoScroll=autoScrollEnabled;
			clearInterval(autoScrollTimer);
			autoScrollTimer=null;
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
			mobileShowButton.style.display='none';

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

			stopGallerySlideshow();
			stopGalleryMedia({restore:true});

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
			galleryImageWarmQueue.length=0;
			galleryImageWarmQueued.clear();
			galleryImageDecodeCache.clear();


			counter.textContent='';

			infoPanel.style.display='none';
			infoShowButton.style.display='none';

			if(panelHidden){

				panel.style.display='none';

				if(mobileMode)mobileShowButton.style.display='flex';
				else showMediaPanelButton.style.display='block';

			}else{

				panel.style.display='block';

				if(mobileMode){
					applyMobileMode();
				}else{
					updateBackgroundStatus();
					fitDesktopPanel();
				}

			}

			if(galleryPausedAutoScroll&&autoScrollEnabled){
				startAutoScroll();
			}

			galleryPausedAutoScroll=false;
			galleryItems=[];
			galleryAllItems=[];

		};

		closeGalleryButton.addEventListener('click',e=>{

			e.preventDefault();
			e.stopPropagation();

			closeGallery();

		});

		/* ------------------------------ ZOOM / PAN ------------------------------ */

		zoomOverlay.addEventListener('wheel',e=>{

			if(!galleryOpen)return;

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

		const startPan=e=>{

			if(!galleryOpen||e.button!==0||currentItem()?.kind!=='image')return;

			e.preventDefault();

			galleryPanning=true;

			galleryStartX=e.clientX-galleryPanX;
			galleryStartY=e.clientY-galleryPanY;

			activeViewer().style.cursor='grabbing';

		};

		zoomImage.addEventListener('mousedown',startPan);

		document.addEventListener('mousemove',e=>{

			if(!galleryPanning)return;

			galleryPanX=e.clientX-galleryStartX;
			galleryPanY=e.clientY-galleryStartY;

			scheduleGalleryTransform();

		});

		document.addEventListener('mouseup',()=>{

			if(!galleryPanning)return;

			galleryPanning=false;

			activeViewer().style.cursor='grab';

		});

		/* MOBILE PINCH ZOOM AND PAN */

		let touchMode='none';
		let touchLastX=0,touchLastY=0;
		let touchLastDistance=0,touchLastMidX=0,touchLastMidY=0;

		const touchDistance=(a,b)=>Math.hypot(
			b.clientX-a.clientX,
			b.clientY-a.clientY
		);

		const touchMidpoint=(a,b)=>({
			x:(a.clientX+b.clientX)/2,
			y:(a.clientY+b.clientY)/2
		});

		zoomOverlay.addEventListener('touchstart',e=>{

			if(!galleryOpen||currentItem()?.kind!=='image')return;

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

			if(!galleryOpen||currentItem()?.kind!=='image')return;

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

				galleryPanX+=mid.x-touchLastMidX;
				galleryPanY+=mid.y-touchLastMidY;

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

				galleryPanX+=t.clientX-touchLastX;
				galleryPanY+=t.clientY-touchLastY;

				touchLastX=t.clientX;
				touchLastY=t.clientY;

				scheduleGalleryTransform();

			}

		},{passive:false});

		zoomOverlay.addEventListener('touchend',e=>{

			if(!galleryOpen||currentItem()?.kind!=='image')return;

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
						stopAutoScroll();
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

				if(allImagesHidden){
					img.style.setProperty('display','none','important');
				}else if(allImagesExpanded){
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

			if(mobileMode||panelHidden||galleryOpen||panelGeometryLocked)return;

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

			if(mobileMode){

				if(!panel.classList.contains('sc-download-open')){

					panel.style.width='86px';
					panel.style.minWidth='86px';
					panel.style.maxWidth='86px';

				}

				fitMobilePanel();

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

			}else if(!panelHidden&&!galleryOpen){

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
			if(!event.persisted||!isThreadPage()||mobileMode)return;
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
			if(!isThreadPage()||mobileMode)return;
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


			if(mobileMode){
				applyMobileMode();
			}else{
				panel.classList.remove('sc-mobile');
				restoreLabels();
				restoreSavedPanel();
				extraControls.style.display=moreControlsOpen?'flex':'none';
				moreButton.textContent=moreControlsOpen?'Hide More Controls':'More Controls';
				updateExpandButton();
				if(num(savedPanel.height)>=150){
					panel.style.overflow='hidden';
					updatePanelScale();
					savePanel();
				}else{
					fitDesktopPanel();
				}
			}

			if(panelHidden){
				hideMainPanel();
			}else{
				panel.style.display='block';
				if(mobileMode){
					mobileShowButton.style.display='none';
					hideAllButton.textContent='H';
					updateExpandButton();
					preloadStatus.style.display='none';
				}else{
					showMediaPanelButton.style.display='none';
					mobileShowButton.style.display='none';
					hideAllButton.textContent=allImagesHidden?'Show All Images':'Hide All Images';
					updateExpandButton();
				}
			}

			// Original media is resolved on demand only. Each post has its own
			// Load Original Media button, and the panel offers a Load all Original Media
			// fallback below Gallery View for thread-wide loading. Nothing is preloaded
			// automatically when the thread opens.

			// Resume a Most Recent Post action if sorting or page navigation reloaded the thread.
			const pending=GM_getValue(MOST_RECENT_ACTION_KEY,null);
			if(pending&&typeof pending==='object'&&pending.createdAt&&Date.now()-pending.createdAt<120000){
				setTimeout(continueMostRecentPost,500);
			}else if(pending){
				setStoredValue(MOST_RECENT_ACTION_KEY,null);
			}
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
			if(autoScrollTimer!==null){clearInterval(autoScrollTimer);autoScrollTimer=null;}
			if(slideshowTimer!==null){clearInterval(slideshowTimer);slideshowTimer=null;}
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
				galleryMediaCache,videoInfoMetadataCache,galleryImageDecodeCache
			])cache.clear();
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
