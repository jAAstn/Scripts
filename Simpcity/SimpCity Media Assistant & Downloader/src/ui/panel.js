import { state } from '../core/state.js';
import { A, PL, PT, PW } from '../core/constants.js';
import { clamp, num, viewportHeight, viewportWidth } from '../core/util.js';
import { PANEL_LOCAL_STORAGE_KEY, PANEL_STORAGE_KEY, readSavedPanel } from '../core/prefs.js';
import { downloadView } from '../downloads/view.js';

let header, preloadStatusHead, panelDragging, panelDragX, panelDragY, panelDragPointerId;
export let panel, title, preloadStatus, preloadStatusTitle, preloadStatusPercent, preloadStatusTrack, preloadStatusFill, preloadStatusDetail, content, defaultPanelButton, mobileButton, hideButton, showMediaPanelButton, mobileShowButton;


		/* PANEL SIZE */
export const updatePanelScale=()=>{
			if(!state.mobileMode&&!state.panelHidden){
				panel.style.setProperty('--sc-scale',clamp(panel.getBoundingClientRect().width/PW,.75,2).toFixed(3));
			}
		};
export const restoreSavedPanel=()=>{
			if(state.mobileMode)return;

			// Refresh from persistent storage every time we restore. This matters when
			// the browser brings a thread back from the back/forward cache.
			state.savedPanel=readSavedPanel();

			const w=clamp(num(state.savedPanel.width)||PW,230,viewportWidth());
			const rawHeight=num(state.savedPanel.height);
			const h=rawHeight>=150?clamp(rawHeight,150,viewportHeight()):0;
			const rawLeft=state.savedPanel.left!==undefined?num(state.savedPanel.left):PL;
			const rawTop=state.savedPanel.top!==undefined?num(state.savedPanel.top):PT;
			const left=clamp(rawLeft,0,Math.max(0,innerWidth-w));
			const top=clamp(rawTop,0,Math.max(0,innerHeight-(h||150)));

			panel.style.width=w+'px';
			panel.style.height=h?h+'px':'auto';
			panel.style.left=left+'px';
			panel.style.top=top+'px';
		};
export const savePanel=()=>{
			if(state.resettingAllSettings||state.restoringPanelDefaults||state.mobileMode||state.panelHidden||!panel.isConnected)return;

			const rect=panel.getBoundingClientRect();
			if(rect.width<1||rect.height<1)return;

			const snapshot={
				top:Math.round(rect.top)+'px',
				left:Math.round(rect.left)+'px',
				width:Math.round(rect.width)+'px',
				height:Math.round(rect.height)+'px',
				savedAt:Date.now()
			};

			state.savedPanel=snapshot;
			try{GM_setValue(PANEL_STORAGE_KEY,snapshot);}catch(error){
				console.warn('[SimpCity Media Assistant] Could not save panel settings to userscript storage:',error);
			}
			try{localStorage.setItem(PANEL_LOCAL_STORAGE_KEY,JSON.stringify(snapshot));}catch(error){
				console.warn('[SimpCity Media Assistant] Could not save panel settings to local storage:',error);
			}
		};
export const fitDesktopPanel=()=>{
			if(state.mobileMode||state.panelHidden)return;
			requestAnimationFrame(()=>{
				panel.style.height='auto';
				panel.style.height=clamp(panel.scrollHeight,150,viewportHeight())+'px';
				panel.style.overflow='hidden';
				updatePanelScale();
				savePanel();
			});
		};
const isDownloadAttachedToPanel=()=>
		downloadView.style.display==='flex'&&
			  downloadView.classList.contains('sc-dl-panel-view')&&
			  panel.contains(downloadView);
const canDragPanel=()=>
		!state.panelHidden&&
			  !state.galleryOpen&&
			  !state.downloadFullscreenActive&&
			  (!state.mobileMode||isDownloadAttachedToPanel());
const finishPanelDrag=e=>{
			if(!panelDragging)return;
			if(e&&panelDragPointerId!==null&&e.pointerId!==undefined&&e.pointerId!==panelDragPointerId)return;
			panelDragging=false;
			panelDragPointerId=null;
			document.body.style.userSelect='';
			savePanel();
		};

export function initPanelShell(){
		panel=document.createElement('div');

		panel.className='sc-panel';

		panel.id='sc-controls';

		panel.style.display='none';


		header=document.createElement('div');

		header.className='sc-header';


		title=document.createElement('span');

		title.className='sc-title';

		title.textContent=A;

		header.appendChild(title);


		preloadStatus=document.createElement('div');

		preloadStatus.className='sc-preload-status';

		preloadStatus.setAttribute('aria-live','polite');


		preloadStatusHead=document.createElement('div');

		preloadStatusHead.className='sc-preload-status-head';


		preloadStatusTitle=document.createElement('span');

		preloadStatusPercent=document.createElement('span');

		preloadStatusHead.append(preloadStatusTitle,preloadStatusPercent);


		preloadStatusTrack=document.createElement('div');

		preloadStatusTrack.className='sc-preload-status-track';


		preloadStatusFill=document.createElement('div');

		preloadStatusFill.className='sc-preload-status-fill';

		preloadStatusTrack.appendChild(preloadStatusFill);


		preloadStatusDetail=document.createElement('div');

		preloadStatusDetail.className='sc-preload-status-detail';


		preloadStatus.append(preloadStatusHead,preloadStatusTrack,preloadStatusDetail);


		content=document.createElement('div');

		content.className='sc-content';


		panel.append(header,preloadStatus,content);

		document.documentElement.appendChild(panel);


		defaultPanelButton=document.createElement('button');

		defaultPanelButton.type='button';

		defaultPanelButton.className='sc-header-btn sc-panel-default-button';

		defaultPanelButton.textContent='Default';

		defaultPanelButton.title='Restore the saved default panel settings';

		header.appendChild(defaultPanelButton);


		mobileButton=document.createElement('div');

		mobileButton.className='sc-header-btn';

		mobileButton.textContent=state.mobileMode?'M':'Mobile';

		header.appendChild(mobileButton);


		hideButton=document.createElement('div');

		hideButton.className='sc-header-btn';

		hideButton.textContent=state.mobileMode?'H':'Hide';

		header.appendChild(hideButton);


		showMediaPanelButton=document.createElement('div');

		showMediaPanelButton.className='sc-show-media';

		showMediaPanelButton.textContent='Show Media Assistant Panel';

		document.documentElement.appendChild(showMediaPanelButton);


		mobileShowButton=document.createElement('div');

		mobileShowButton.className='sc-mobile-show';

		mobileShowButton.textContent='S';

		document.documentElement.appendChild(mobileShowButton);


		/* PANEL DRAG */

		panelDragging=false; panelDragX=0; panelDragY=0; panelDragPointerId=null;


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


		document.addEventListener('pointerup',finishPanelDrag);

		document.addEventListener('pointercancel',finishPanelDrag);
}
