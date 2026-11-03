import { state } from '../core/state.js';
import { content, fitDesktopPanel, mobileShowButton, panel, showMediaPanelButton } from '../ui/panel.js';
import { makeButton } from '../ui/buttons.js';
import { applyDownloadThumbnailSize, attachDownloadToPanelButton, clearSelectionButton, downloadBackButton, downloadFilter, downloadFullscreen, downloadGrid, downloadProgress, downloadSearch, downloadSelectedButton, downloadView, fullscreenPanelButton, refreshDownloadButton, selectAllButton, stopDownloadsButton, updateDownloadSelection } from './view.js';
import { applyDownloadFilter } from './items.js';
import { clearDownloadFailure, recordDownloadFailure, updateDownloadFailureDisplay } from './failures.js';
import { renderDownloadItems } from './render.js';
import { applyMobileMode, fitMobilePanel } from '../ui/mobile.js';
import { loadThreadGifs } from '../media/gif-loaders.js';
import { delay, downloadOneMedia } from './engine.js';

let downloadMenuLabel, downloadMenuAttachButton;
export let downloadMenuButton;
const moveDownloadViewToPanel=()=>{
			if(state.downloadFullscreenActive){
				state.downloadFullscreenActive=false;
				downloadFullscreen.style.display='none';
				panel.appendChild(downloadView);
				downloadView.classList.remove('sc-dl-fullscreen-view','sc-dl-panel-view');
			}
		};
const openDownloadFullscreenView=()=>{
			state.downloadFullscreenActive=true;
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
			state.panelHidden=false;
			try{GM_setValue('panelHidden',false);}catch{}
			panel.style.display='block';
			showMediaPanelButton.style.display='none';
			mobileShowButton.style.display='none';
			content.style.display='none';
			downloadView.style.display='flex';
			panel.classList.toggle('sc-download-open',state.mobileMode);
			if(state.mobileMode){
				applyMobileMode();
				panel.classList.add('sc-download-open');
				fitMobilePanel();
			}else{
				fitDesktopPanel();
			}
		};
const openDownloadMenu=async(attachDirectly=false)=>{
			content.style.display='none';
			downloadView.style.display='flex';
			panel.classList.toggle('sc-download-open',state.mobileMode);
			downloadProgress.textContent='Loading expandable GIFs and media...';
			if(attachDirectly){
				state.downloadFullscreenActive=false;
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
			}else if(!state.downloadFullscreenActive){
				if(state.mobileMode)fitMobilePanel();
				else fitDesktopPanel();
			}
		};
export const closeDownloadMenu=()=>{
			moveDownloadViewToPanel();
			downloadView.classList.remove('sc-dl-panel-view','sc-dl-fullscreen-view');
			downloadView.style.display='none';
			content.style.display='flex';
			panel.classList.remove('sc-download-open');
			if(state.panelHidden){
				panel.style.display='none';
				if(state.mobileMode)mobileShowButton.style.display='flex';
				else showMediaPanelButton.style.display='block';
			}else{
				panel.style.display='block';
				showMediaPanelButton.style.display='none';
				mobileShowButton.style.display='none';
			}
			if(state.mobileMode)applyMobileMode();
			else fitDesktopPanel();
		};

export function initDownloadMenu(){


		downloadBackButton.addEventListener('click',closeDownloadMenu);

		fullscreenPanelButton.addEventListener('click',openDownloadFullscreenView);

		attachDownloadToPanelButton.addEventListener('click',attachDownloadToPanel);

		downloadFilter.addEventListener('change',applyDownloadFilter);

		downloadSearch.addEventListener('input',applyDownloadFilter);

		document.addEventListener('keydown',e=>{
			if(e.key==='Escape'&&state.downloadFullscreenActive&&!state.galleryOpen){
				e.preventDefault();
				closeDownloadMenu();
			}
		});


		refreshDownloadButton.addEventListener('click',()=>{
			if(!state.downloadRunning)renderDownloadItems();
		});


		selectAllButton.addEventListener('click',()=>{
			if(state.downloadRunning)return;

			downloadGrid.querySelectorAll('.sc-dl-card').forEach(card=>{
				if(card.hidden)return;
				const index=Array.prototype.indexOf.call(downloadGrid.children,card);
				const item=state.downloadItems[index];
				if(item)state.downloadSelected.add(item);
				const box=card.querySelector('input[type="checkbox"]');
				if(box)box.checked=true;
			});

			updateDownloadSelection();
		});


		clearSelectionButton.addEventListener('click',()=>{
			if(state.downloadRunning)return;

			state.downloadSelected.clear();

			downloadGrid.querySelectorAll('input[type="checkbox"]').forEach(box=>{
				box.checked=false;
			});

			updateDownloadSelection();
		});


		stopDownloadsButton.addEventListener('click',()=>{
			state.downloadCancel=true;
			downloadProgress.textContent='Stopping after the current download...';
		});


		downloadSelectedButton.addEventListener('click',async()=>{
			if(state.downloadRunning)return;

			const selected=state.downloadItems.filter(item=>state.downloadSelected.has(item));

			if(!selected.length)return;

			state.downloadRunning=true;
			state.downloadCancel=false;

			stopDownloadsButton.disabled=false;
			downloadSelectedButton.disabled=true;

			let completed=0,failed=0;

			for(const img of selected){
				if(state.downloadCancel)break;

				try{
					downloadProgress.textContent=
						`Downloading ${completed+failed+1}/${selected.length}...`;

					await downloadOneMedia(img);
					completed++;
					clearDownloadFailure(img);
				}catch(error){
					failed++;
					recordDownloadFailure(img,state.downloadItems.indexOf(img),error);
					console.error('[SimpCity Media Assistant] Bulk download:',error);
				}

				downloadProgress.textContent=
					`Downloading: ${completed+failed}/${selected.length} · ${completed} Successful · ${failed} Failed`;

				await delay(500);
			}

			state.downloadRunning=false;
			stopDownloadsButton.disabled=true;

			downloadProgress.textContent=state.downloadCancel
				?`Stopped · ${completed} Downloaded · ${failed} Failed${failed?' · See Failed Downloads below':''}`
				:`Finished · ${completed} Downloaded · ${failed} Failed${failed?' · See Failed Downloads below':''}`;

			updateDownloadFailureDisplay();
			updateDownloadSelection();
		});


		downloadMenuButton=makeButton('Download Menu',()=>openDownloadMenu(false),'sc-btn sc-download-menu-main');

		downloadMenuLabel=document.createElement('span');

		downloadMenuLabel.className='sc-download-menu-label';

		downloadMenuLabel.textContent='Download Menu';

		downloadMenuButton.textContent='';

		downloadMenuButton.appendChild(downloadMenuLabel);


		downloadMenuAttachButton=document.createElement('button');

		downloadMenuAttachButton.className='sc-default-btn sc-download-menu-attach';

		downloadMenuAttachButton.type='button';

		downloadMenuAttachButton.textContent='Attach';

		downloadMenuAttachButton.setAttribute('aria-label','Attach the Download Menu to the floating panel');

		downloadMenuAttachButton.title='Open the Download Menu attached to the floating panel';

		downloadMenuAttachButton.addEventListener('click',e=>{
			e.preventDefault();
			e.stopPropagation();
			if(!state.loading)openDownloadMenu(true);
		});

		downloadMenuButton.appendChild(downloadMenuAttachButton);
}
