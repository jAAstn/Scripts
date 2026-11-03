import { downloadFilter, downloadGrid, downloadSearch, updateDownloadSelection } from './view.js';
import { getMediaSource } from '../media/sources.js';
import { resolveExistingProviderPreview } from '../media/preview.js';
import { isGifImageItem } from '../media/gif-loaders.js';


		export const getYouTubeVideoId=value=>{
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
		export const getYouTubeVideoInfo=item=>{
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

		export const downloadItemType=item=>item.kind==='image'?(isGifImageItem(item)?'GIF':'Image'):item.kind==='redgifs'?'GIF':isYouTubeMediaItem(item)?'YouTube Video':'Video';
		export const downloadItemCategory=item=>item.kind==='image'?(isGifImageItem(item)?'gif':'image'):item.kind==='redgifs'?'gif':/(?:\.gifv?)(?:$|[?#])/i.test(getMediaSource(item?._generatedVideo||item?.el)||'')?'gif':'video';
		export const applyDownloadFilter=()=>{
			const filter=downloadFilter.value||'all';
			const query=String(downloadSearch.value||'').trim().toLocaleLowerCase();
			downloadGrid.querySelectorAll('.sc-dl-card').forEach(card=>{
				const typeMatches=filter==='all'||card.dataset.mediaType===filter;
				const searchMatches=!query||(card.dataset.searchText||'').includes(query);
				card.hidden=!(typeMatches&&searchMatches);
			});
			updateDownloadSelection();
		};

		export const existingMediaPreviewCache=new WeakMap();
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
		export const downloadItemPreview=item=>{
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
		export const getMediaSourceCandidates=item=>{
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
		export const fillDownloadPreview=(item,preview)=>{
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