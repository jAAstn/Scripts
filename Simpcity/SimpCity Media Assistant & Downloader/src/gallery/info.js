import { state } from '../core/state.js';
import { IL, IT, IW } from '../core/constants.js';
import { viewportHeight, viewportWidth } from '../core/util.js';
import { getMediaSourceCandidates } from '../downloads/items.js';
import { getRedgifsId } from '../media/selectors.js';
import { getMediaSource } from '../media/sources.js';
import { getCyberdropFileId, getCyberdropMediaDetails } from '../media/cyberdrop.js';
import { getTurboMediaDetails, getTurboVideoId } from '../media/turbo.js';
import { getRedgifsMeta } from '../media/redgifs.js';
import { currentItem } from './transforms.js';

let infoHeader, infoActions, infoSizeButton, infoHideButton, videoInfoMetadataCache;
export let infoPanel, infoTitle, infoBody, infoShowButton;
const updateInfoScale=()=>{

			infoPanel.style.setProperty('--info-scale',String(state.infoScale));

			infoSizeButton.textContent=state.infoScale+'x';

		};
export const fitInfoPanel=()=>{

			if(!state.galleryOpen||state.galleryInfoHidden)return;

			infoPanel.style.width=Math.min(IW*state.infoScale,viewportWidth())+'px';
			infoPanel.style.height='auto';

			requestAnimationFrame(()=>{

				if(!state.galleryOpen)return;

				const natural=infoPanel.scrollHeight;
				const max=viewportHeight();

				infoPanel.style.height=Math.min(natural,max)+'px';

				infoPanel.style.overflowX='hidden';
				infoPanel.style.overflowY=natural>max?'auto':'hidden';

				updateInfoScale();

			});

		};
export const applyInfoSize=()=>{

			updateInfoScale();

			infoPanel.style.width=Math.min(IW*state.infoScale,viewportWidth())+'px';
			infoPanel.style.height='auto';
			infoPanel.style.minHeight='0';
			infoPanel.style.resize='none';

			fitInfoPanel();

			GM_setValue('galleryInfoScale',state.infoScale);

		};
export const updateInfoVisibility=()=>{

			if(!state.galleryOpen){

				infoPanel.style.display='none';
				infoShowButton.style.display='none';

				return;
			}

			if(state.galleryInfoHidden){

				infoPanel.style.display='none';
				infoShowButton.style.display='flex';

			}else{

				infoPanel.style.display='block';
				infoShowButton.style.display='none';

				applyInfoSize();

			}

		};
export const renderImageInformation=image=>{

			if(!image)return;

			state.currentInfoImage=image;

			infoTitle.textContent='Media Information';

			const w=image.naturalWidth||0;
			const h=image.naturalHeight||0;

			const aspect=w&&h?(w/h).toFixed(3):'—';
			const mp=w&&h?(w*h/1e6).toFixed(1):'—';

			const src=image.currentSrc||image.src||'';

			const file=(src.split('/').pop()||'').split('?')[0]||'—';

			const ext=(file.match(/\.([a-z0-9]{2,8})$/i)||[])[1]||'—';

			infoBody.innerHTML=
				`<div class="sc-info-row">Resolution: ${w&&h?`${w} × ${h}`:'Loading…'}</div>`+
				`<div class="sc-info-row">Aspect Ratio: ${aspect}</div>`+
				`<div class="sc-info-row">Megapixels: ${mp}</div>`+
				`<div class="sc-info-row">Format: ${ext.toUpperCase()}</div>`+
				`<div class="sc-info-row">File: ${file}</div>`;

			updateInfoScale();

		};
export const renderRedgifsInformation=(id,meta)=>{

			infoTitle.textContent='Media Information';

			infoBody.innerHTML=
				`<div class="sc-info-row">Platform: RedGIFs</div>`+
				`<div class="sc-info-row">ID: ${id}</div>`+
				`<div class="sc-info-row">Quality: ${meta?.quality||'Resolving...'}</div>`+
				`<div class="sc-info-row">Resolution: ${meta?.width&&meta?.height?`${meta.width} × ${meta.height}`:'—'}</div>`+
				`<div class="sc-info-row">Duration: ${meta?.duration?meta.duration.toFixed(1)+' seconds':'—'}</div>`;

			updateInfoScale();

		};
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
export const renderVideoInformation=media=>{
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
				if(!meta||!state.galleryOpen)return;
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

export function initGalleryInfo(){
		infoPanel=document.createElement('div');

		infoPanel.id='sc-zoom-info';


		infoPanel.style.resize='none';

		infoPanel.style.top=IT+'px';

		infoPanel.style.left=IL+'px';

		infoPanel.style.right='auto';

		infoPanel.style.height='auto';

		infoPanel.style.minHeight='0';


		infoHeader=document.createElement('div');

		infoHeader.id='sc-zoom-info-header';


		infoTitle=document.createElement('span');

		infoTitle.id='sc-zoom-info-title';

		infoTitle.textContent='Media Information';


		infoActions=document.createElement('div');

		infoActions.className='sc-info-actions';


		infoSizeButton=document.createElement('button');

		infoSizeButton.type='button';

		infoSizeButton.className='sc-info-action';


		infoHideButton=document.createElement('button');

		infoHideButton.type='button';

		infoHideButton.className='sc-info-action';

		infoHideButton.textContent='Hide';


		infoActions.append(infoSizeButton,infoHideButton);


		infoHeader.append(infoTitle,infoActions);


		infoBody=document.createElement('div');

		infoBody.id='sc-zoom-info-body';


		infoPanel.append(infoHeader,infoBody);

		document.documentElement.appendChild(infoPanel);


		infoShowButton=document.createElement('button');

		infoShowButton.id='sc-zoom-info-show';

		infoShowButton.type='button';

		infoShowButton.textContent='Show Panel';


		document.documentElement.appendChild(infoShowButton);


		infoSizeButton.addEventListener('click',e=>{

			e.preventDefault();
			e.stopPropagation();

			state.infoScale=state.infoScale>=5?1:state.infoScale+1;

			applyInfoSize();

		});


		infoHideButton.addEventListener('click',e=>{

			e.preventDefault();
			e.stopPropagation();

			state.galleryInfoHidden=true;

			GM_setValue('galleryInfoHidden',true);

			updateInfoVisibility();

		});


		infoShowButton.addEventListener('click',e=>{

			e.preventDefault();
			e.stopPropagation();

			state.galleryInfoHidden=false;

			GM_setValue('galleryInfoHidden',false);

			updateInfoVisibility();
			fitInfoPanel();

		});


		videoInfoMetadataCache=new Map();
}
