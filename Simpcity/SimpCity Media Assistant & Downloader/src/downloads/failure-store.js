import { state } from '../core/state.js';
import { DS } from '../core/constants.js';
import { clamp } from '../core/util.js';




	// Failed downloads persist while this browser tab remains on the same thread,
	// including closing/reopening the Download Menu and refreshing that thread.
	// A tab-specific storage key avoids failures from other SimpCity tabs mixing in.
	export const getDownloadFailureScope=()=>{
		const match=location.pathname.match(/\/threads\/[^/]*\.(\d+)(?:\/|$)/i);
		return match?'thread:'+match[1]:'page:'+location.pathname;
	};
	const DOWNLOAD_FAILURES_TAB_ID_SESSION_KEY='scma_download_failures_tab_id_v2';
	export const DOWNLOAD_FAILURES_SCOPE_SESSION_KEY='scma_download_failures_scope_v2';
	let downloadFailuresTabId='';
	try{
		downloadFailuresTabId=sessionStorage.getItem(DOWNLOAD_FAILURES_TAB_ID_SESSION_KEY)||'';
		if(!downloadFailuresTabId){
			downloadFailuresTabId='tab_'+Date.now().toString(36)+'_'+Math.random().toString(36).slice(2,10);
			sessionStorage.setItem(DOWNLOAD_FAILURES_TAB_ID_SESSION_KEY,downloadFailuresTabId);
		}
	}catch{
		downloadFailuresTabId='session-unavailable';
	}
	export const DOWNLOAD_FAILURES_STORAGE_KEY='scma_download_failures_v2_'+downloadFailuresTabId;
	export const downloadFailures=new Map();
	try{
		let storedFailures=[];
		let previousScope=null;
		try{previousScope=sessionStorage.getItem(DOWNLOAD_FAILURES_SCOPE_SESSION_KEY);}catch{}
		if(previousScope===state.activeDownloadFailureScope){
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
			GM_setValue(DOWNLOAD_FAILURES_STORAGE_KEY,Array.isArray(storedFailures)?storedFailures:[]);
			try{sessionStorage.setItem(DOWNLOAD_FAILURES_SCOPE_SESSION_KEY,state.activeDownloadFailureScope);}catch{}
		}
		if(Array.isArray(storedFailures)){
			storedFailures.forEach(record=>{
				if(record&&typeof record.key==='string'&&record.key){
					downloadFailures.set(record.key,{...record,item:null});
				}
			});
		}
	}catch{}

	if(!Number.isFinite(state.autoScrollSpeed)||state.autoScrollSpeed<0.5) state.autoScrollSpeed=DS;
	if(!Number.isFinite(state.slideshowInterval)) state.slideshowInterval=1;
	state.slideshowInterval=clamp(state.slideshowInterval,0.5,3);

	if(!Number.isFinite(state.infoScale)) state.infoScale=1;
	state.infoScale=clamp(Math.round(state.infoScale),1,5);