import { state } from '../core/state.js';
import { clamp } from '../core/util.js';

let downloadHeading, downloadHeadingTitle, downloadHeadingCount, downloadToolbar, downloadSizeControl, downloadSizeLabel, downloadSizeSlider, downloadSizeValue;
export let downloadView, downloadBackButton, fullscreenPanelButton, refreshDownloadButton, selectAllButton, clearSelectionButton, downloadFilter, downloadSearch, downloadSelectedButton, stopDownloadsButton, attachDownloadToPanelButton, downloadProgress, downloadFailureList, downloadGrid, downloadFullscreen;
export const applyDownloadThumbnailSize=()=>{
			state.downloadThumbnailSize=clamp(Number(downloadSizeSlider.value)||180,100,420);
			downloadSizeSlider.value=String(state.downloadThumbnailSize);
			downloadSizeValue.textContent=state.downloadThumbnailSize+'px';
			downloadGrid.style.setProperty('--sc-dl-card-width',state.downloadThumbnailSize+'px');
			downloadGrid.style.setProperty('--sc-dl-thumb-height',clamp(Math.round(state.downloadThumbnailSize*0.68),80,286)+'px');
			try{GM_setValue('downloadThumbnailSize',state.downloadThumbnailSize);}catch{}
		};
export const updateDownloadSelection=()=>{
			downloadHeadingCount.textContent=
				`${state.downloadItems.length} Media · ${state.downloadSelected.size} Selected`;

			downloadSelectedButton.disabled=!state.downloadSelected.size||state.downloadRunning;

			downloadGrid.querySelectorAll('.sc-dl-card').forEach(card=>{
				card.classList.toggle(
					'selected',
					!!card.querySelector('input')?.checked
				);
			});
		};

export function initDownloadView(){
		downloadView=document.createElement('div');

		downloadView.className='sc-download-view';


		downloadHeading=document.createElement('div');

		downloadHeading.className='sc-dl-heading';


		downloadHeadingTitle=document.createElement('span');

		downloadHeadingTitle.textContent='Download Menu';


		downloadHeadingCount=document.createElement('span');

		downloadHeadingCount.textContent='0 Media';


		downloadHeading.append(downloadHeadingTitle,downloadHeadingCount);


		downloadToolbar=document.createElement('div');

		downloadToolbar.className='sc-dl-toolbar';


		downloadBackButton=document.createElement('button');

		downloadBackButton.textContent='Back To controls';


		fullscreenPanelButton=document.createElement('button');

		fullscreenPanelButton.className='sc-dl-fullscreen-panel';

		fullscreenPanelButton.type='button';

		fullscreenPanelButton.textContent='Fullscreen Panel';


		refreshDownloadButton=document.createElement('button');

		refreshDownloadButton.textContent='Refresh Images';


		selectAllButton=document.createElement('button');

		selectAllButton.textContent='Select All';


		clearSelectionButton=document.createElement('button');

		clearSelectionButton.textContent='Clear Selection';


		downloadFilter=document.createElement('select');

		downloadFilter.className='sc-dl-filter';

		[['all','All Media'],['image','Images'],['video','Videos'],['gif','GIFs']].forEach(([value,label])=>{
			const option=document.createElement('option');
			option.value=value; option.textContent=label; downloadFilter.appendChild(option);
		});


		downloadSearch=document.createElement('input');

		downloadSearch.className='sc-dl-search';

		downloadSearch.type='search';

		downloadSearch.placeholder='Search files...';

		downloadSearch.setAttribute('aria-label','Search files in fullscreen download menu');

		downloadSearch.autocomplete='off';


		downloadSelectedButton=document.createElement('button');

		downloadSelectedButton.textContent='Download Selected';


		stopDownloadsButton=document.createElement('button');

		stopDownloadsButton.textContent='Stop Downloads';

		stopDownloadsButton.disabled=true;


		downloadSizeControl=document.createElement('label');

		downloadSizeControl.className='sc-dl-size-control';

		downloadSizeLabel=document.createElement('span');

		downloadSizeLabel.textContent='Thumbnail Size';

		downloadSizeSlider=document.createElement('input');

		downloadSizeSlider.type='range';

		downloadSizeSlider.min='100';

		downloadSizeSlider.max='420';

		downloadSizeSlider.step='20';

		downloadSizeSlider.value=String(state.downloadThumbnailSize);

		downloadSizeSlider.setAttribute('aria-label','Thumbnail Size');

		downloadSizeValue=document.createElement('output');

		downloadSizeValue.className='sc-dl-size-value';

		downloadSizeControl.append(downloadSizeLabel,downloadSizeSlider,downloadSizeValue);


		attachDownloadToPanelButton=document.createElement('button');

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


		downloadProgress=document.createElement('div');

		downloadProgress.className='sc-dl-progress';

		downloadProgress.textContent='Select images to download.';


		downloadFailureList=document.createElement('div');

		downloadFailureList.className='sc-dl-failures';

		downloadFailureList.setAttribute('aria-live','polite');


		downloadGrid=document.createElement('div');

		downloadGrid.className='sc-dl-grid';


		downloadView.append(
			downloadHeading,
			downloadToolbar,
			downloadProgress,
			downloadFailureList,
			downloadGrid
		);


		downloadFullscreen=document.createElement('div');

		downloadFullscreen.id='sc-download-fullscreen';

		downloadFullscreen.setAttribute('role','dialog');

		downloadFullscreen.setAttribute('aria-label','Fullscreen download gallery');

		downloadFullscreen.setAttribute('aria-modal','true');

		document.documentElement.appendChild(downloadFullscreen);

		applyDownloadThumbnailSize();


		downloadSizeSlider.addEventListener('input',applyDownloadThumbnailSize);

		downloadSizeSlider.addEventListener('change',applyDownloadThumbnailSize);
}
