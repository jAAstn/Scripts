import { getGoonboxImageId, getGoonboxPageUrl } from './image-urls.js';
import { getGalleryMediaDetails } from '../downloads/engine.js';
import { openOriginalButton } from '../gallery/dom.js';
import { currentItem } from '../gallery/transforms.js';

export const currentMediaDetails=async()=>{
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
export const openOriginalMediaForItem=async(item,triggerButton=null)=>{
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


		/* GO TO POST */
export const findImagePost=el=>{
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

export function initMediaActions(){


		openOriginalButton.addEventListener('click',e=>{
			e.preventDefault();
			e.stopPropagation();
			openOriginalImage();
		});
}
