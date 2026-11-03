import { getTurboThumbnailUrl } from './turbo.js';
import { normalizeProviderPreviewUrl } from './preview.js';


		const providerImageObjectUrlCache=new Map();
		const providerImageRequestCache=new Map();
		export const fetchProviderImageAsObjectUrl=(value,referer='')=>{
			const url=normalizeProviderPreviewUrl(value,referer||location.href);
			if(!url||/^(?:data:|blob:)/i.test(url))return Promise.resolve(url||'');
			if(providerImageObjectUrlCache.has(url))return Promise.resolve(providerImageObjectUrlCache.get(url));
			if(providerImageRequestCache.has(url))return providerImageRequestCache.get(url);
			const promise=new Promise(resolve=>{
				const finish=(payload,headerType='')=>{
					const verify=async()=>{
						let bytes=null;
						let type=String(headerType||'').split(';')[0].trim().toLowerCase();
						try{
							if(payload&&typeof payload.size==='number'&&typeof payload.slice==='function'){
								type=type||String(payload.type||'').toLowerCase();
								bytes=new Uint8Array(await payload.slice(0,32).arrayBuffer());
							}else if(payload instanceof ArrayBuffer){
								bytes=new Uint8Array(payload.slice(0,32));
							}else if(ArrayBuffer.isView(payload)){
								bytes=new Uint8Array(payload.buffer,payload.byteOffset,Math.min(payload.byteLength,32));
							}else if(typeof payload==='string'&&payload.length){
								const limit=Math.min(payload.length,32);
								bytes=new Uint8Array(limit);
								for(let i=0;i<limit;i++)bytes[i]=payload.charCodeAt(i)&255;
							}
						}catch{}
						if(!bytes||!bytes.length){resolve('');return;}
						// Some CDN edges omit or mislabel Content-Type. Verify common image
						// signatures rather than rejecting a valid response based only on headers.
						if(!(type&&type.startsWith('image/'))){
							if(bytes[0]===0xff&&bytes[1]===0xd8&&bytes[2]===0xff)type='image/jpeg';
							else if(bytes[0]===0x89&&bytes[1]===0x50&&bytes[2]===0x4e&&bytes[3]===0x47)type='image/png';
							else if(bytes[0]===0x47&&bytes[1]===0x49&&bytes[2]===0x46)type='image/gif';
							else if(bytes[0]===0x52&&bytes[1]===0x49&&bytes[2]===0x46&&bytes[8]===0x57&&bytes[9]===0x45&&bytes[10]===0x42&&bytes[11]===0x50)type='image/webp';
							else if(bytes.length>=12&&String.fromCharCode(...bytes.slice(4,8))==='ftyp'&&/avif|avis/.test(String.fromCharCode(...bytes.slice(8,16))))type='image/avif';
							else if(bytes[0]===0x42&&bytes[1]===0x4d)type='image/bmp';
							else if(String.fromCharCode(...bytes.slice(0,5)).toLowerCase()==='<svg '||String.fromCharCode(...bytes.slice(0,4)).toLowerCase()==='<svg')type='image/svg+xml';
						}
						if(!type||!type.startsWith('image/')){resolve('');return;}
						try{
							let imageBlob;
							if(payload&&typeof payload.size==='number'&&typeof payload.slice==='function'){
								imageBlob=payload.type&&String(payload.type).startsWith('image/')?payload:new Blob([payload],{type});
							}else{
								// Re-fetch the complete binary payload if the manager returned a short
								// text preview (normally GM_xmlhttpRequest returns the full ArrayBuffer).
								imageBlob=new Blob([payload],{type});
							}
							if(!imageBlob.size){resolve('');return;}
							const objectUrl=URL.createObjectURL(imageBlob);
							providerImageObjectUrlCache.set(url,objectUrl);
							resolve(objectUrl);
						}catch{resolve('');}
					};
					verify();
				};
				try{
					GM_xmlhttpRequest({
						method:'GET',url,
						headers:{Accept:'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',...(referer?{Referer:referer,Origin:'https://turbo.cr'}:{})},
						responseType:'arraybuffer',timeout:20000,anonymous:false,
						onload:r=>{
							if(r.status<200||r.status>=300){resolve('');return;}
							const headerType=String(r.responseHeaders||'').match(/(?:^|\r?\n)content-type\s*:\s*([^;\r\n]+)/i)?.[1]||'';
							const response=r.response??r.responseBlob??r.responseText??null;
							finish(response,headerType);
						},
						onerror:()=>resolve(''),ontimeout:()=>resolve('')
					});
				}catch{resolve('');}
			});
			providerImageRequestCache.set(url,promise);
			promise.then(result=>{if(!result)providerImageRequestCache.delete(url);});
			return promise;
		};

		export const fetchTurboThumbnailAsObjectUrl=id=>{
			if(!id)return Promise.resolve('');
			const url=getTurboThumbnailUrl('https://turbo.cr/embed/'+encodeURIComponent(id));
			return fetchProviderImageAsObjectUrl(url,'https://turbo.cr/embed/'+encodeURIComponent(id));
		};