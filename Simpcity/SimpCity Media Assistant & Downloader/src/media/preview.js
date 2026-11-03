import { downloadItemPreview, existingMediaPreviewCache, getMediaSourceCandidates } from '../downloads/items.js';
import { getBunkrFileId, getMediaSource } from './sources.js';
import { getCyberdropFileId, getCyberdropMediaDetails, getCyberdropPageUrl } from './cyberdrop.js';
import { getTurboPageDetails, getTurboSignedMediaDetails, getTurboThumbnailUrl, getTurboVideoId } from './turbo.js';
import { fetchProviderImageAsObjectUrl, fetchTurboThumbnailAsObjectUrl } from './provider-image.js';
import { getRedgifsMeta } from './redgifs.js';


		export const normalizeProviderPreviewUrl=(value,baseUrl)=>{
			if(!value)return'';
			const raw=String(value).trim().replace(/^url\([\"']?|[\"']?\)$/g,'').replace(/&amp;/g,'&');
			if(!raw||/^(?:data:|blob:|javascript:)/i.test(raw))return'';
			try{
				const url=new URL(raw,baseUrl||location.href);
				return ['http:','https:'].includes(url.protocol)?url.href:'';
			}catch{return'';}
		};
		export const extractProviderPreviewFromDocument=(doc,baseUrl)=>{
			if(!doc)return'';
			const selectors=[
				'meta[property=\"og:image\"]','meta[property="og:image:secure_url"]',
				'meta[name=\"twitter:image\"]','meta[name=\"twitter:image:src\"]',
				'meta[property=\"og:video:thumbnail\"]','meta[itemprop=\"thumbnailUrl\"]',
				'video[poster]','video[data-poster]','img[data-preview]','img[data-thumbnail]','img[data-thumb]',
				'img[class*=\"preview\" i]','img[class*=\"thumb\" i]','img[class*=\"poster\" i]'
			];
			for(const selector of selectors){
				let node=null;try{node=doc.querySelector(selector);}catch{}
				if(!node)continue;
				const raw=node.tagName==='VIDEO'?(node.getAttribute('poster')||node.getAttribute('data-poster')):
				node.tagName==='IMG'?(node.currentSrc||node.getAttribute('src')||node.getAttribute('data-src')||node.getAttribute('data-original')||node.getAttribute('data-thumbnail')||node.getAttribute('data-thumb')):
				(node.getAttribute('content')||node.getAttribute('href'));
				const url=normalizeProviderPreviewUrl(raw,baseUrl);
				if(url)return url;
			}
			// Some providers publish their poster only in inline player configuration.
			const html=doc.documentElement?.innerHTML||'';
			const patterns=[
				/[\"'](?:poster|thumbnail|thumbnail_url|thumb_url|preview|preview_url|cover_url)[\"']\s*:\s*[\"']([^\"']+)[\"']/i,
				/(?:poster|thumbnail|preview)(?:Url|URL)?\s*[:=]\s*[\"']([^\"']+)[\"']/i
			];
			for(const pattern of patterns){const match=html.match(pattern);if(match){const url=normalizeProviderPreviewUrl(match[1],baseUrl);if(url)return url;}}
			return'';
		};
		const providerPreviewPageCache=new Map();
		const fetchProviderPagePreview=value=>{
			const pageUrl=normalizeProviderPreviewUrl(value,location.href);
			if(!pageUrl||/\.(?:mp4|m4v|mov|webm|m3u8|gif|jpe?g|png|webp)(?:$|[?#])/i.test(pageUrl))return Promise.resolve('');
			if(providerPreviewPageCache.has(pageUrl))return providerPreviewPageCache.get(pageUrl);
			const promise=new Promise(resolve=>{
				try{
					GM_xmlhttpRequest({
						method:'GET',url:pageUrl,headers:{Accept:'text/html,application/xhtml+xml;q=0.9,*/*;q=0.8'},
						responseType:'text',timeout:18000,anonymous:false,
						onload:response=>{
							if(response.status<200||response.status>=400){resolve('');return;}
							try{
								const doc=new DOMParser().parseFromString(String(response.responseText||''),'text/html');
								resolve(extractProviderPreviewFromDocument(doc,pageUrl));
							}catch{resolve('');}
						},
						onerror:()=>resolve(''),ontimeout:()=>resolve('')
					});
				}catch{resolve('');}
			});
			providerPreviewPageCache.set(pageUrl,promise);
			return promise;
		};

		export const getTurboPreviewFromData=data=>{
			const queue=[{value:data,depth:0}];
			const visited=new Set();
			const keys=['poster','poster_url','posterUrl','thumbnail','thumbnail_url','thumbnailUrl','thumb','thumb_url','thumbUrl','preview','preview_url','previewUrl','vthumbnail','cover','cover_url','coverUrl','image','image_url','imageUrl'];
			while(queue.length){
				const entry=queue.shift();
				const value=entry?.value;
				if(!value||typeof value!=='object'||visited.has(value)||entry.depth>5)continue;
				visited.add(value);
				for(const key of keys){
					const raw=value[key];
					if(typeof raw==='string'){
						const normalized=normalizeProviderPreviewUrl(raw,'https://turbo.cr/');
						if(normalized)return normalized;
					}
				}
				if(Array.isArray(value)){
					for(const child of value)if(child&&typeof child==='object')queue.push({value:child,depth:entry.depth+1});
				}else{
					for(const child of Object.values(value))if(child&&typeof child==='object')queue.push({value:child,depth:entry.depth+1});
				}
			}
			return '';
		};		export const resolveExistingProviderPreview=async item=>{
			if(!item)return'';
			const immediate=downloadItemPreview(item);
			const initialCandidates=[];
			try{initialCandidates.push(...getMediaSourceCandidates(item));}catch{}
			const baseSource=getMediaSource(item?._generatedVideo||item?.el);
			if(baseSource&&!initialCandidates.includes(baseSource))initialCandidates.unshift(baseSource);
			const turboCandidate=initialCandidates.find(candidate=>getTurboVideoId(candidate));
			// For non-Turbo media, a page-provided poster is already the best available source.
			// Turbo iframe previews are resolved below so a failed guessed CDN URL cannot short-circuit lookup.
			if(immediate&&!turboCandidate)return immediate;
			if(item.kind==='redgifs'&&item.id){
				try{
					const meta=item._rgMeta||await getRedgifsMeta(item.id);
					if(meta){
						item._rgMeta=meta;
						if(meta.previewUrl){
							const preview=await fetchProviderImageAsObjectUrl(meta.previewUrl,meta.page||'https://www.redgifs.com/');
							const result=preview||meta.previewUrl;
							item._existingPreviewSource=result;
							if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
							return result;
						}
					}
				}catch{}
			}
			for(const candidate of initialCandidates){
				const turboId=getTurboVideoId(candidate);
				if(turboId){
					const embedUrl='https://turbo.cr/embed/'+encodeURIComponent(turboId);
					const pageUrl='https://turbo.cr/v/'+encodeURIComponent(turboId);
					// Turbo.cr's actual player page exposes the authoritative poster on
					// video[data-poster]. Read that page before falling back to Turbo.cr API
					// endpoints; do not guess a thumbnail URL from the video ID.
					try{
						const sourcePagePreview=await fetchProviderPagePreview(candidate);
						if(sourcePagePreview){
							const result=sourcePagePreview;
							item._turboDetails={...(item._turboDetails||{}),id:turboId,pageUrl:candidate,previewUrl:result};
							item._existingPreviewSource=result;
							if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
							return result;
						}
					}catch{}
					let details=null;
					try{details=await getTurboPageDetails(candidate);}catch{}
					item._turboDetails=details||item._turboDetails||{id:turboId,pageUrl:embedUrl};
					let previewUrl=details?.previewUrl||'';
					if(previewUrl){
						const fetched=await fetchProviderImageAsObjectUrl(previewUrl,details?.pageUrl||embedUrl);
						const result=fetched||previewUrl;
						item._existingPreviewSource=result;
						if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
						return result;
					}
					// Newer Turbo responses may expose the poster only in /api/sign JSON.
					try{
						const signed=await getTurboSignedMediaDetails(candidate);
						if(signed?.previewUrl){
							const fetched=await fetchProviderImageAsObjectUrl(signed.previewUrl,embedUrl);
							const result=fetched||signed.previewUrl;
							item._turboDetails={...(item._turboDetails||{}),...signed};
							item._existingPreviewSource=result;
							if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
							return result;
						}
					}catch{}
					// If the watch-page parser did not find a preview, inspect the embed page
					// directly for Open Graph / Twitter / player poster metadata.
					try{
						const metadataPreview=await fetchProviderPagePreview(embedUrl)||await fetchProviderPagePreview(pageUrl);
						if(metadataPreview){
							const fetched=await fetchProviderImageAsObjectUrl(metadataPreview,embedUrl);
							const result=fetched||metadataPreview;
							item._turboDetails={...(item._turboDetails||{}),id:turboId,pageUrl:embedUrl,previewUrl:result};
							item._existingPreviewSource=result;
							if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
							return result;
						}
					}catch{}
					// Last resort: request the documented Turbo thumbnail URL with a Turbo
					// embed Referer through the userscript request API, then verify image bytes.
					const thumbnail=await fetchTurboThumbnailAsObjectUrl(turboId);
					if(thumbnail){
						item._turboDetails={...(item._turboDetails||{}),id:turboId,previewUrl:thumbnail};
						item._existingPreviewSource=thumbnail;
						if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,thumbnail);
						return thumbnail;
					}
					// Last browser-native attempt: this only references Turbo's supplied
					// thumbnail file; it does not create or capture a frame from the video.
					const directThumbnail=getTurboThumbnailUrl(embedUrl);
					if(directThumbnail){
						item._turboDetails={...(item._turboDetails||{}),id:turboId,previewUrl:directThumbnail};
						item._existingPreviewSource=directThumbnail;
						if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,directThumbnail);
						return directThumbnail;
					}
					continue;
				}
				if(getCyberdropFileId(candidate)){
					try{
						const details=await getCyberdropMediaDetails(candidate);
						if(details?.previewUrl){
							const fetched=await fetchProviderImageAsObjectUrl(details.previewUrl,details.pageUrl||'https://cyberdrop.cr/');
							const result=fetched||details.previewUrl;
							item._cyberdropDetails=details;item._existingPreviewSource=result;
							if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
							return result;
						}
						const preview=await fetchProviderPagePreview(details?.pageUrl||getCyberdropPageUrl(getCyberdropFileId(candidate)));
						if(preview){
							const fetched=await fetchProviderImageAsObjectUrl(preview,details?.pageUrl||'https://cyberdrop.cr/');
							const result=fetched||preview;
							item._cyberdropDetails=details||{};item._existingPreviewSource=result;
							if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
							return result;
						}
					}catch{}
				}
				if(getBunkrFileId(candidate)){
					const preview=await fetchProviderPagePreview(candidate);
					if(preview){
						const fetched=await fetchProviderImageAsObjectUrl(preview,candidate);
						const result=fetched||preview;
						item._existingPreviewSource=result;
						if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
						return result;
					}
				}
				const url=normalizeProviderPreviewUrl(candidate,location.href);
				if(url&&!/\.(?:mp4|m4v|mov|webm|m3u8|gif|jpe?g|png|webp)(?:$|[?#])/i.test(url)){
					const preview=await fetchProviderPagePreview(url);
					if(preview){
						const fetched=await fetchProviderImageAsObjectUrl(preview,url);
						const result=fetched||preview;
						item._existingPreviewSource=result;
						if(item.el instanceof Element)existingMediaPreviewCache.set(item.el,result);
						return result;
					}
				}
			}
			return immediate||'';
		};