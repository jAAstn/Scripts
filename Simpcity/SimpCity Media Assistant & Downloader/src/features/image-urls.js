import { state } from '../core/state.js';
import { TW } from '../core/constants.js';
import { $$, isThreadPage } from '../core/util.js';
import { originalCache } from '../media/cache.js';
import { delay } from '../downloads/engine.js';


		export const waitForThreadImages=()=>new Promise(resolve=>{

			const start=Date.now();

			const check=()=>{

				if(!isThreadPage())return resolve([]);

				const imgs=$$('img.bbImage');
				const media=$$(
					'iframe.saint-iframe,'+
					'iframe[src*="redgifs.com"],'+
					'iframe[data-src*="redgifs.com"],'+
					'.generic2wide-iframe-div[onclick*="redgifs.com/ifr"],'+
					'a[href*="redgifs.com/watch"],'+
					'.bbWrapper iframe[src*="turbo.cr"],iframe[src*="turbo.co"],'+
					'.bbWrapper iframe[data-src*="turbo.cr"],iframe[data-src*="turbo.co"],'+
					'.message-body iframe[src*="/embed/"],'+
					'.message-body iframe[data-src*="/embed/"],'+
					'.bbMediaWrapper iframe,'+
					'.message-body video,'+
					'.message-attachments video,'+
					'article.message--post video,'+
					'.message-body a[href*=".mp4"],'+
					'.message-attachments a[href*=".mp4"],'+
					'.message-body a[href*=".webm"],'+
					'.message-attachments a[href*=".webm"]'
				);

				if(imgs.length||media.length)return resolve(imgs);

				if(Date.now()-start>=TW)return resolve([]);

				setTimeout(check,100);
			};

			check();
		});

		export const decodeThreadRedirect=value=>{

			try{

				const u=new URL(value,location.href);
				const encoded=u.searchParams.get('to');

				if(!encoded||u.searchParams.get('m')!=='b64')return value;

				let b=encoded.replace(/ /g,'+').replace(/-/g,'+').replace(/_/g,'/');
				b+='='.repeat((4-b.length%4)%4);

				const bytes=Uint8Array.from(
					atob(b),
					c=>c.charCodeAt(0)
				);

				return new TextDecoder().decode(bytes);

			}catch{
				return value;
			}
		};

		export const getGoonboxImageId=image=>{

			const anchor=image?.closest('a[href]');

			const candidates=[
				anchor?.getAttribute('href'),
				image?.getAttribute('data-url'),
				image?.getAttribute('data-src'),
				image?.getAttribute('src'),
				image?.currentSrc,
				image?.src
			].filter(Boolean);

			for(const candidate of candidates){

				try{

					const u=new URL(decodeThreadRedirect(candidate),location.href);

					if(!/(^|\.)goonbox\.cr$/i.test(u.hostname))continue;

					const match=u.pathname.match(/\/img\/([^/]+)/i);

					if(match)return decodeURIComponent(match[1]);

				}catch{}

			}

			return'';
		};

		export const getGoonboxPageUrl=(image,id)=>{

			if(id)return'https://goonbox.cr/img/'+encodeURIComponent(id);

			const anchor=image?.closest('a[href]');

			if(anchor){
				try{

					const u=new URL(decodeThreadRedirect(anchor.href),location.href);

					if(/(^|\.)goonbox\.cr$/i.test(u.hostname)&&/^\/img\//i.test(u.pathname)){
						return u.href;
					}

				}catch{}
			}

			return'';
		};

		let cacheSaveTimer=null;

		const saveOriginalCache=()=>{

			clearTimeout(cacheSaveTimer);

			cacheSaveTimer=setTimeout(()=>{
				try{
					GM_setValue('goonboxOriginalUrlCache',state.persistedOriginalCache);
				}catch{}
			},1000);
		};

		export const requestGoonboxOriginal=(id,pageUrl,{refresh=false}={})=>{

			if(refresh){
				delete state.persistedOriginalCache[id];
				originalCache.delete(id);
			}

			if(!refresh&&state.persistedOriginalCache[id]){
				return Promise.resolve(state.persistedOriginalCache[id]);
			}

			if(!refresh&&originalCache.has(id)){
				return originalCache.get(id);
			}

			const promise=(async()=>{

				const once=()=>new Promise(resolve=>{

					try{

						GM_xmlhttpRequest({

							method:'GET',

							url:'https://goonbox.cr/api/images/'+encodeURIComponent(id),

							headers:{
								Accept:'application/json',
								Referer:pageUrl||'https://goonbox.cr/'
							},

							timeout:15000,

							onload:r=>{

								try{

									if(r.status<200||r.status>=300)return resolve('');

									const d=JSON.parse(r.responseText||'{}');

									const raw=
										  d?.image?.original_url||
										  d?.original_url||
										  d?.image?.url||
										  '';

									if(typeof raw!=='string'||!raw.trim())return resolve('');

									const u=new URL(raw,'https://goonbox.cr/');

									resolve(/^https?:$/.test(u.protocol)?u.href:'');

								}catch{
									resolve('');
								}
							},

							onerror:()=>resolve(''),
							ontimeout:()=>resolve('')

						});

					}catch{
						resolve('');
					}

				});

				for(let i=0;i<2;i++){

					const url=await once();

					if(url){

						state.persistedOriginalCache[id]=url;

						const keys=Object.keys(state.persistedOriginalCache);

						if(keys.length>1500){
							keys.slice(0,keys.length-1500).forEach(k=>{
								delete state.persistedOriginalCache[k];
							});
						}

						saveOriginalCache();

						return url;
					}

					if(i===0)await delay(400);
				}

				return'';

			})();

			originalCache.set(id,promise);

			return promise;
		};

		const goonboxPageResolutionCache=new Map();

		export const normalizeGoonboxDownloadUrl=(raw,baseUrl='https://goonbox.cr/')=>{
			if(!raw)return'';
			try{
				let value=String(raw).trim()
				.replace(/&amp;/gi,'&')
				.replace(/\\u0026/gi,'&')
				.replace(/\\\//g,'/')
				.replace(/^['\"]|['\"]$/g,'');
				const absolute=value.startsWith('//')?'https:'+value:value;
				const url=new URL(absolute,baseUrl);
				if(!/^https?:$/.test(url.protocol))return'';
				if(!/^simp\d+\.cuckcapital\.cr$/i.test(url.hostname))return'';
				if(!/^\/(?:images\d*|panda)\//i.test(url.pathname))return'';
				return url.href;
			}catch{return'';}
		};

		const extractGoonboxDownloadUrl=html=>{
			if(typeof html!=='string'||!html)return'';
			const decoded=html
			.replace(/&amp;/gi,'&')
			.replace(/\\u0026/gi,'&')
			.replace(/\\\//g,'/')
			.replace(/\u003a/gi,':')
			.replace(/\u002f/gi,'/');
			const candidates=[];
			const add=value=>{
				const normalized=normalizeGoonboxDownloadUrl(value);
				if(normalized&&!candidates.includes(normalized))candidates.push(normalized);
			};
			try{
				const doc=new DOMParser().parseFromString(decoded,'text/html');
				doc.querySelectorAll('a[href],img[src],source[src],video[src],a[data-href],a[data-url],[data-download-url],[data-url]').forEach(node=>{
					['href','src','data-href','data-url','data-download-url','content'].forEach(attr=>add(node.getAttribute(attr)));
				});
			}catch{}
			// The preceding normalization handles HTML entities and JSON-escaped slashes.
			const directUrlPattern=/https?:\/\/simp\d+\.cuckcapital\.cr\/(?:images\d*|panda)\/[^\s"'<>\\]+/gi;
			for(const match of decoded.matchAll(directUrlPattern))add(match[0]);
			return candidates[0]||'';
		};

		export const requestGoonboxPageOriginal=(id,pageUrl,{refresh=false}={})=>{
			const page=pageUrl||(id?'https://goonbox.cr/img/'+encodeURIComponent(id):'');
			if(!page)return Promise.resolve('');
			const cacheKey=id||page;
			if(refresh)goonboxPageResolutionCache.delete(cacheKey);
			if(!refresh&&goonboxPageResolutionCache.has(cacheKey))return goonboxPageResolutionCache.get(cacheKey);
			const promise=new Promise(resolve=>{
				try{
					GM_xmlhttpRequest({
						method:'GET',
						url:page,
						responseType:'text',
						headers:{Accept:'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8',Referer:location.href},
						timeout:20000,
						onload:r=>{
							const finalUrl=normalizeGoonboxDownloadUrl(r.finalUrl||'');
							if(finalUrl){resolve(finalUrl);return;}
							if(r.status<200||r.status>=400){resolve('');return;}
							resolve(extractGoonboxDownloadUrl(String(r.responseText||'')));
						},
						onerror:()=>resolve(''),
						ontimeout:()=>resolve('')
					});
				}catch{resolve('');}
			});
			const cachedPromise=promise.then(result=>{
				if(!result)goonboxPageResolutionCache.delete(cacheKey);
				return result;
			});
			goonboxPageResolutionCache.set(cacheKey,cachedPromise);
			return cachedPromise;
		};