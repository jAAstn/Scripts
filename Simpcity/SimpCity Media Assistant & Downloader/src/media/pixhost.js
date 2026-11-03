import { decodeThreadRedirect, getGoonboxImageId, getGoonboxPageUrl, normalizeGoonboxDownloadUrl, requestGoonboxOriginal, requestGoonboxPageOriginal } from '../features/image-urls.js';


		const pixhostResolutionCache=new Map();
		const PIXHOST_DOMAIN_RE=/(?:^|\.)pixhost\.(?:cc|to|st)$/i;
		const PIXHOST_ORIGINAL_HOST_RE=/^img\d+\.pixhost\.(?:cc|to|st)$/i;

		const normalizePixhostOriginalUrl=(raw,baseUrl=location.href)=>{
			if(!raw)return'';
			try{
				const value=String(raw).trim()
				.replace(/&amp;/gi,'&')
				.replace(/\\\//g,'/')
				.replace(/^['\"]|['\"]$/g,'');
				const url=new URL(value,baseUrl);
				if(!/^https?:$/.test(url.protocol))return'';
				if(!PIXHOST_ORIGINAL_HOST_RE.test(url.hostname))return'';
				if(!/^\/images\//i.test(url.pathname))return'';
				return url.href;
			}catch{return'';}
		};

		const getPixhostImagePageUrl=image=>{
			const candidates=[
				image?.closest('a[href]')?.getAttribute('href'),
				image?.getAttribute('data-page-url'),
				image?.getAttribute('data-original-url'),
				image?.getAttribute('data-url'),
				image?.getAttribute('data-src'),
				image?.currentSrc,
				image?.getAttribute('src')
			].filter(Boolean);
			for(const raw of candidates){
				try{
					const url=new URL(decodeThreadRedirect(raw),location.href);
					if(!PIXHOST_DOMAIN_RE.test(url.hostname))continue;
					if(/^\/show\/\d+\//i.test(url.pathname))return url.href;
				}catch{}
			}
			return'';
		};

		const pixhostOriginalFromThumbnail=raw=>{
			if(!raw)return'';
			try{
				const url=new URL(raw,location.href);
				const match=url.hostname.match(/^t(\d+)\.pixhost\.(cc|to|st)$/i);
				if(!match||!/^\/thumbs\//i.test(url.pathname))return'';
				url.hostname='img'+match[1]+'.pixhost.'+match[2].toLowerCase();
				url.pathname=url.pathname.replace(/^\/thumbs\//i,'/images/');
				return normalizePixhostOriginalUrl(url.href,url.href);
			}catch{return'';}
		};

		const extractPixhostOriginalUrl=html=>{
			if(typeof html!=='string'||!html)return'';
			const decoded=html
			.replace(/&amp;/gi,'&')
			.replace(/\\\//g,'/')
			.replace(/\\u002f/gi,'/');
			const candidates=[];
			const add=value=>{
				const url=normalizePixhostOriginalUrl(value,'https://pixhost.cc/');
				if(url&&!candidates.includes(url))candidates.push(url);
			};
			try{
				const doc=new DOMParser().parseFromString(decoded,'text/html');
				const nodes=doc.querySelectorAll(
					'.image-img, #image, #show_image, img.image-center, img[src*="/images/"], a[href*="/images/"], meta[property="og:image"], meta[name="twitter:image"]'
				);
				nodes.forEach(node=>{
					['src','data-src','data-original','href','content'].forEach(attr=>add(node.getAttribute(attr)));
				});
			}catch{}
			// Pixhost's image viewer may also expose the image URL in PhotoSwipe data.
			const pattern=/(?:https?:)?\\?\/\\?\/img\d+\.pixhost\.(?:cc|to|st)\/images\/[^\s"'<>\\]+/ig;
			for(const match of decoded.matchAll(pattern))add(match[0].replace(/\\\//g,'/'));
			return candidates[0]||'';
		};

		export const requestPixhostOriginal=(pageUrl,{refresh=false}={})=>{
			if(!pageUrl)return Promise.resolve('');
			if(!refresh&&pixhostResolutionCache.has(pageUrl))return pixhostResolutionCache.get(pageUrl);
			const promise=new Promise(resolve=>{
				try{
					GM_xmlhttpRequest({
						method:'GET',
						url:pageUrl,
						responseType:'text',
						headers:{Accept:'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',Referer:location.href},
						timeout:18000,
						onload:r=>{
							if(r.status<200||r.status>=400){resolve('');return;}
							const result=normalizePixhostOriginalUrl(r.finalUrl||'')||extractPixhostOriginalUrl(String(r.responseText||''));
							resolve(result);
						},
						onerror:()=>resolve(''),
						ontimeout:()=>resolve('')
					});
				}catch{resolve('');}
			});
			const cached=promise.then(result=>{
				if(!result)pixhostResolutionCache.delete(pageUrl);
				return result;
			});
			pixhostResolutionCache.set(pageUrl,cached);
			return cached;
		};

		const getPixhostImageDetails=async(image,{resolvePage=true,refresh=false}={})=>{
			const pageUrl=getPixhostImagePageUrl(image);
			const sources=[
				image?.currentSrc,
				image?.getAttribute('src'),
				image?.src,
				image?.getAttribute('data-original'),
				image?.getAttribute('data-url'),
				image?.getAttribute('data-src')
			].filter(Boolean);

			// If the page already contains a direct full-size Pixhost URL, use it.
			for(const raw of sources){
				const direct=normalizePixhostOriginalUrl(raw,location.href);
				if(direct)return{url:direct,referer:pageUrl||location.href,pageUrl,pixhost:true};
			}

			// Pixhost thumbnail hosts mirror the original image host and path. For
			// example, t3.pixhost.to/thumbs/... maps to img3.pixhost.to/images/....
			for(const raw of sources){
				const direct=pixhostOriginalFromThumbnail(raw);
				if(direct)return{url:direct,referer:pageUrl||location.href,pageUrl,pixhost:true,fromThumbnail:true};
			}

			// If the thumbnail host cannot be mapped, inspect the public image page for
			// its authoritative .image-img / PhotoSwipe original-image URL.
			if(pageUrl&&resolvePage){
				const direct=await requestPixhostOriginal(pageUrl,{refresh});
				if(direct)return{url:direct,referer:pageUrl,pageUrl,pixhost:true};
			}

			return null;
		};

		export const getImageDownloadDetails=async(image,{resolvePage=true,refresh=false}={})=>{
			// Preserve Pixhost page resolution used by the existing preload path, while
			// allowing manual refresh to bypass the cached page response.
			const pixhost=await getPixhostImageDetails(image,{resolvePage:true,refresh});
			if(pixhost)return pixhost;
			const id=getGoonboxImageId(image);
			const page=getGoonboxPageUrl(image,id);
			if(id){
				const apiUrl=await requestGoonboxOriginal(id,page,{refresh});
				if(apiUrl){
					const normalized=normalizeGoonboxDownloadUrl(apiUrl,page)||apiUrl;
					return{url:normalized,referer:page||'https://goonbox.cr/',pageUrl:page,goonbox:true,id};
				}
				if(resolvePage){
					const pageUrl=await requestGoonboxPageOriginal(id,page,{refresh});
					if(pageUrl)return{url:pageUrl,referer:page||'https://goonbox.cr/',pageUrl:page,goonbox:true,id};
				}
			}
			const list=[
				image?.currentSrc,
				image?.getAttribute('src'),
				image?.src,
				image?.getAttribute('data-url'),
				image?.getAttribute('data-src')
			].filter(Boolean);
			const src=list.find(value=>{
				try{
					const url=new URL(value,location.href);
					return!(/(^|\.)goonbox\.cr$/i.test(url.hostname)&&/^\/img\//i.test(url.pathname));
				}catch{return true;}
			})||'';
			const url=legacyFullSizeUrl(src);
			let isGoonbox=false;
			try{isGoonbox=/^simp\d+\.cuckcapital\.cr$/i.test(new URL(url).hostname)&&/^\/(?:images\d*|panda)\//i.test(new URL(url).pathname);}catch{}
			return{url,referer:isGoonbox?(page||'https://goonbox.cr/'):location.href,pageUrl:page,goonbox:isGoonbox,id};
		};

		const legacyFullSizeUrl=url=>String(url||'').replace(/\.(?:md|th)\./i,'.');

		export const getImageTarget=async(image,options={})=>{
			const details=await getImageDownloadDetails(image,{resolvePage:false,...options});
			return details?.url||'';
		};