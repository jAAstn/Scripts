import { cyberdropRequestText } from './cyberdrop.js';
import { extractProviderPreviewFromDocument, getTurboPreviewFromData } from './preview.js';


		export const getTurboVideoId=value=>{
			try{
				const u=new URL(value,location.href);
				if(!/(^|\.)turbo\.(?:cr|co)$/i.test(u.hostname))return'';
				const match=u.pathname.match(/^\/(?:d|embed|v)\/([^/]+)/i);
				return match?decodeURIComponent(match[1]):'';
			}catch{return'';}
		};
		export const getTurboThumbnailUrl=value=>{
			const id=getTurboVideoId(value);
			return id?'https://cdn.turbo.cr/thumbs/'+encodeURIComponent(id)+'.jpg':'';
		};		const turboPageDetailsCache=new Map();
		export const getTurboPageDetails=async value=>{
			const id=getTurboVideoId(value);
			if(!id)return null;
			if(turboPageDetailsCache.has(id))return turboPageDetailsCache.get(id);
			const promise=(async()=>{
				const pages=[
					'https://turbo.cr/v/'+encodeURIComponent(id),
					'https://turbo.cr/embed/'+encodeURIComponent(id)
				];
				for(const pageUrl of pages){
					try{
						const response=await cyberdropRequestText(pageUrl,pageUrl);
						const html=String(response.text||'');
						const doc=new DOMParser().parseFromString(html,'text/html');
						const candidates=[];
						const addFile=raw=>{
							if(!raw)return;
							let value=String(raw).trim().replace(/\\\//g,'/').replace(/&amp;/g,'&');
							if(!value||/^(?:data:|blob:|javascript:)/i.test(value))return;
							try{
								const url=new URL(value,pageUrl);
								if(!/^https?:$/.test(url.protocol)||!/(^|\.)turbo\.cr$/i.test(url.hostname))return;
								if(!/\.(?:mp4|m4v|mov|webm)(?:$|[?#])/i.test(url.pathname+url.search))return;
								if(!candidates.includes(url.href))candidates.push(url.href);
							}catch{}
						};
						doc.querySelectorAll('a[href],video[src],source[src],meta[content],input[value],[data-src],[data-url],[data-href]').forEach(el=>{
							['href','src','content','value','data-src','data-url','data-href'].forEach(attr=>addFile(el.getAttribute(attr)||''));
						});
						// The watch page labels the original MP4 as its "Direct file link".
						// Look for root-relative and absolute video paths in the raw page as well,
						// since some versions render the link through client-side markup.
						const patterns=[
							/(?:href|src|value|data-src|data-url|data-href)\s*=\s*["']([^"']+\.(?:mp4|m4v|mov|webm)(?:\?[^"']*)?)["']/ig,
							/["']([^"']+\.(?:mp4|m4v|mov|webm)(?:\?[^"']*)?)["']/ig
						];
						for(const re of patterns){let match;while((match=re.exec(html)))addFile(match[1]);}
						const bodyText=doc.body?.textContent||'';
						const directText=bodyText.match(/direct\s+file\s+link\s*[:：]?\s*((?:https?:\/\/[^\s]+)?\/[^\s]+\.(?:mp4|m4v|mov|webm)(?:\?[^\s]*)?)/i);
						if(directText)addFile(directText[1]);
						const previewUrl=extractProviderPreviewFromDocument(doc,pageUrl);
						if(candidates.length){
							const heading=doc.querySelector('h1')?.textContent?.trim()||doc.title||'';
							return{ id,url:candidates[0],pageUrl,originalPageUrl:new URL(value,location.href).href,filename:heading.replace(/^#\s*/,''),previewUrl };
						}
						if(previewUrl)return{ id,pageUrl,originalPageUrl:new URL(value,location.href).href,previewUrl };
					}catch(error){
						console.debug('[SimpCity Media Assistant] Turbo watch-page lookup:',error?.message||error);
					}
				}
				return null;
			})();
			turboPageDetailsCache.set(id,promise);
			return promise;
		};

		export const getTurboSignedMediaDetails=async value=>{
			const id=getTurboVideoId(value);
			if(!id)return null;
			const pageUrl='https://turbo.cr/embed/'+encodeURIComponent(id);
			const originalPageUrl='https://turbo.cr/v/'+encodeURIComponent(id);
			const downloadPageUrl='https://turbo.cr/d/'+encodeURIComponent(id);
			return await new Promise((resolve,reject)=>{
				try{
					GM_xmlhttpRequest({
						method:'GET',
						url:'https://turbo.cr/api/sign?v='+encodeURIComponent(id),
						headers:{Accept:'*/*',Referer:pageUrl,'Cache-Control':'no-cache','Pragma':'no-cache'},
						timeout:30000,
						onload:r=>{
							try{
								if(r.status<200||r.status>=300)throw new Error('Turbo.cr signing endpoint returned HTTP '+r.status);
								const data=JSON.parse(r.responseText||'{}');
								const rawUrl=data?.url||data?.data?.url||data?.video?.url||'';
								const previewUrl=getTurboPreviewFromData(data);
								if((typeof rawUrl!=='string'||!rawUrl.trim())&&!previewUrl)throw new Error('Turbo.cr did not provide a signed video URL or preview.');
								const mediaUrl=rawUrl?new URL(rawUrl,pageUrl).href:'';
								if(mediaUrl&&!/^https?:\/\//i.test(mediaUrl))throw new Error('Turbo.cr returned an invalid signed video URL.');
								resolve({
									id,url:mediaUrl,pageUrl,originalPageUrl,downloadPageUrl,
									filename:data?.original_filename||data?.filename||data?.name||data?.data?.filename||data?.video?.filename||'',
									previewUrl
								});
							}catch(error){reject(error);}
						},
						onerror:()=>reject(new Error('Could not contact Turbo.cr to resolve the video.')),
						ontimeout:()=>reject(new Error('Turbo.cr video resolution timed out.'))
					});
				}catch(error){reject(error);}
			});
		};

		export const getTurboMediaDetails=async value=>{
			const id=getTurboVideoId(value);
			if(!id)return null;
			// Turbo's embed player signs the CDN URL through /api/sign. Prefer a fresh
			// signed URL: watch-page direct-file paths can return HTTP 404 from the CDN.
			try{
				const signed=await getTurboSignedMediaDetails(value);
				if(signed?.url)return signed;
			}catch(error){
				console.debug('[SimpCity Media Assistant] Turbo signing endpoint unavailable; trying watch-page direct link:',error?.message||error);
			}
			try{
				const pageDetails=await getTurboPageDetails(value);
				if(pageDetails?.url)return{
					...pageDetails,
					downloadPageUrl:'https://turbo.cr/d/'+encodeURIComponent(id)
				};
			}catch(error){
				console.debug('[SimpCity Media Assistant] Turbo watch-page fallback failed:',error?.message||error);
			}
			return null;
		};