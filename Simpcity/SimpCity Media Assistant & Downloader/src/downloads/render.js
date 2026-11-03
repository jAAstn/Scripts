import { state } from '../core/state.js';
import { downloadFailures } from './failure-store.js';
import { downloadGrid, downloadProgress, updateDownloadSelection } from './view.js';
import { applyDownloadFilter, downloadItemCategory, downloadItemType, fillDownloadPreview } from './items.js';
import { clearDownloadFailure, downloadItemName, getDownloadFailureKey, recordDownloadFailure, updateDownloadFailureDisplay } from './failures.js';
import { collectGalleryItems } from '../media/items.js';
import { downloadOneMedia } from './engine.js';
import { findImagePost, openOriginalMediaForItem } from '../features/media-actions.js';
import { goToPostForItem } from '../features/post-actions.js';


		export const renderDownloadItems=()=>{
			downloadGrid.innerHTML='';
			state.downloadSelected.clear();

			state.downloadItems=collectGalleryItems();
			// Preserve each media item's source post for the download-menu actions.
			state.downloadItems.forEach(item=>{
				item.postElement=item.postElement?.isConnected?item.postElement:findImagePost(item.el)||findImagePost(item._generatedVideo)||findImagePost(item._rgVid)||null;
			});

			if(!state.downloadItems.length){
				const empty=document.createElement('div');
				empty.className='sc-dl-empty';
				empty.textContent='No images or videos were found on this page.';
				downloadGrid.appendChild(empty);

				downloadProgress.textContent='No media available.';
				updateDownloadSelection();
				return;
			}

			const fragment=document.createDocumentFragment();

			state.downloadItems.forEach((item,index)=>{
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
					if(checkbox.checked)state.downloadSelected.add(item);
					else state.downloadSelected.delete(item);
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
			state.downloadItems.forEach((item,index)=>{
				const card=downloadGrid.children[index];
				const preview=card?.querySelector('.sc-dl-preview');
				if(preview)fillDownloadPreview(item,preview,index);
			});
			downloadProgress.textContent=`${state.downloadItems.length} media items found. Choose items individually or select all.`;
			updateDownloadFailureDisplay();
			updateDownloadSelection();
		};