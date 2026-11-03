import { state } from '../core/state.js';
import { DOWNLOAD_FAILURES_SCOPE_SESSION_KEY, DOWNLOAD_FAILURES_STORAGE_KEY, downloadFailures, getDownloadFailureScope } from './failure-store.js';
import { downloadFailureList, downloadGrid, downloadProgress } from './view.js';
import { downloadItemPreview, downloadItemType, getMediaSourceCandidates, getYouTubeVideoInfo } from './items.js';
import { getGoonboxImageId } from '../features/image-urls.js';
import { getMediaSource } from '../media/sources.js';
import { getTurboVideoId } from '../media/turbo.js';
import { downloadOneMedia, filenameFromUrl } from './engine.js';
import { openOriginalMediaForItem } from '../features/media-actions.js';
import { goToPostForItem } from '../features/post-actions.js';


		export const downloadItemName=(item,index)=>{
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

		export const getDownloadFailureKey=item=>{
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
				GM_setValue(DOWNLOAD_FAILURES_STORAGE_KEY,records);
			}catch(error){
				console.warn('[SimpCity Media Assistant] Could not persist download failures:',error);
			}
		};

		const findItemForDownloadFailure=(key,failure)=>{
			const current=state.downloadItems.find(item=>getDownloadFailureKey(item)===key);
			if(current){
				failure.item=current;
				return current;
			}
			if(failure?.item?.el?.isConnected||failure?.item?.postElement?.isConnected)return failure.item;
			return null;
		};

		export const updateDownloadFailureDisplay=()=>{
			const failures=[...downloadFailures.entries()];
			downloadFailureList.replaceChildren();
			downloadFailureList.style.display=failures.length?'block':'none';
			if(failures.length){
				const heading=document.createElement('div');
				heading.className='sc-dl-failures-title';
				heading.textContent=`Failed Downloads (${failures.length})`;
				downloadFailureList.appendChild(heading);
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
					retryButton.disabled=!failedItem;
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
				const item=state.downloadItems[index];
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

		export const recordDownloadFailure=(item,index,error)=>{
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

		export const clearDownloadFailure=item=>{
			const key=getDownloadFailureKey(item);
			if(key&&downloadFailures.delete(key)){
				persistDownloadFailures();
				updateDownloadFailureDisplay();
			}
		};

		const retryFailedDownload=async(key,button)=>{
			const failure=downloadFailures.get(key);
			const item=failure?findItemForDownloadFailure(key,failure):null;
			if(!item){
				alert('This media item is no longer available on the current page. Refresh the Download Menu and try again.');
				return;
			}
			const label=button.textContent;
			button.disabled=true;
			button.textContent='Retrying...';
			try{
				const filename=await downloadOneMedia(item);
				clearDownloadFailure(item);
				downloadProgress.textContent='Downloaded: '+filename;
			}catch(error){
				recordDownloadFailure(item,Math.max(0,state.downloadItems.indexOf(item)),error);
				downloadProgress.textContent='Retry failed for '+downloadItemName(item,Math.max(0,state.downloadItems.indexOf(item)))+'. See Failed Downloads.';
				console.error('[SimpCity Media Assistant] Retry download:',error);
			}finally{
				if(button.isConnected){button.disabled=false;button.textContent=label;}
			}
		};

		// Clear the persisted failure list as soon as this tab leaves its current
		// thread (or leaves a thread page). Same-thread page/order changes keep it.
		const syncDownloadFailurePageScope=()=>{
			const nextScope=getDownloadFailureScope();
			if(nextScope===state.activeDownloadFailureScope)return;
			state.activeDownloadFailureScope=nextScope;
			downloadFailures.clear();
			try{GM_setValue(DOWNLOAD_FAILURES_STORAGE_KEY,[]);}catch{}
			try{sessionStorage.setItem(DOWNLOAD_FAILURES_SCOPE_SESSION_KEY,nextScope);}catch{}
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