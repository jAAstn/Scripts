import { $$ } from '../core/util.js';
import { downloadItemPreview, existingMediaPreviewCache, getYouTubeVideoId } from '../downloads/items.js';
import { IMG_SEL, MEDIA_SEL, getRedgifsId } from './selectors.js';
import { getCyberdropFileId } from './cyberdrop.js';
import { getTurboVideoId } from './turbo.js';
import { getBunkrFileId } from './sources.js';


		export const collectGalleryItems=()=>{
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