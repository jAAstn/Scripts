import { normalizeProviderPreviewUrl } from './preview.js';


		const cyberdropInfoCache=new Map();
		const cyberdropDetailsCache=new Map();

		export const getCyberdropFileId=value=>{
			try{
				const u=new URL(value,location.href);
				if(!/(^|\.)cyberdrop\.(?:cr|me|to|cc|ch|nl|cloud)$/i.test(u.hostname))return'';
				const match=u.pathname.match(/^\/(?:[ef]\/|api\/file\/d\/)([^/]+)/i);
				return match?decodeURIComponent(match[1]):'';
			}catch{return'';}
		};

		export const getCyberdropPageUrl=(id,kind='f')=>'https://cyberdrop.cr/'+kind+'/'+encodeURIComponent(id);

		export const cyberdropRequestText=(url,referer='https://cyberdrop.cr/')=>new Promise((resolve,reject)=>{
			try{
				GM_xmlhttpRequest({
					method:'GET',url,
					headers:{Accept:'application/json, text/plain, text/html, */*',Referer:referer},
					responseType:'text',timeout:20000,anonymous:false,
					onload:r=>{
						const body=String(r.responseText||r.response||'');
						if(r.status>=200&&r.status<300)resolve({status:r.status,text:body,headers:r.responseHeaders||''});
						else reject(new Error('Cyberdrop returned HTTP '+r.status));
					},
					onerror:()=>reject(new Error('Could not contact Cyberdrop.')),
					ontimeout:()=>reject(new Error('Cyberdrop request timed out.'))
				});
			}catch(error){reject(error);}
		});

		const cyberdropDataObjects=data=>{
			const list=[];
			const add=o=>{if(o&&typeof o==='object'&&!Array.isArray(o)&&!list.includes(o))list.push(o);};
			add(data);add(data?.data);add(data?.file);add(data?.data?.file);add(data?.result);add(data?.result?.file);
			return list;
		};

		const getCyberdropInfo= id=>{
			if(!id)return Promise.resolve(null);
			if(cyberdropInfoCache.has(id))return cyberdropInfoCache.get(id);
			const promise=(async()=>{
				try{
					const response=await cyberdropRequestText('https://api.cyberdrop.cr/api/file/info/'+encodeURIComponent(id),getCyberdropPageUrl(id));
					const data=JSON.parse(response.text||'{}');
					if(data?.error||data?.success===false)throw new Error(data.message||'Cyberdrop file information unavailable.');
					return data;
				}catch(error){
					console.warn('[SimpCity Media Assistant] Cyberdrop file info:',error);
					return null;
				}
			})();
			cyberdropInfoCache.set(id,promise);
			return promise;
		};

		export const getCyberdropMediaDetails=async value=>{
			const id=getCyberdropFileId(value);
			if(!id)return null;
			if(cyberdropDetailsCache.has(id))return cyberdropDetailsCache.get(id);
			const promise=(async()=>{
				const pageUrl=getCyberdropPageUrl(id,'f');
				const info=await getCyberdropInfo(id);
				const objects=cyberdropDataObjects(info);
				let name='';
				let directUrl='';
				let authUrl='';
				let mimeType='';
				let previewUrl='';
				for(const obj of objects){
					name=name||obj.name||obj.filename||obj.fileName||obj.original_filename||obj.originalFilename||'';
					directUrl=directUrl||obj.url||obj.downloadUrl||obj.download_url||obj.direct_url||'';
					authUrl=authUrl||obj.auth_url||obj.authUrl||'';
					mimeType=mimeType||obj.mime_type||obj.mimeType||obj.content_type||'';
					previewUrl=previewUrl||obj.thumbnail_url||obj.thumbnailUrl||obj.thumbnail||obj.thumb_url||obj.thumbUrl||obj.preview_url||obj.previewUrl||obj.preview||obj.poster||obj.cover_url||obj.coverUrl||'';
				}
				previewUrl=normalizeProviderPreviewUrl(previewUrl,'https://cyberdrop.cr/');
				const apiBase='https://api.cyberdrop.cr';
				if(authUrl&&!/^https?:\/\//i.test(authUrl)){
					try{authUrl=new URL(authUrl,apiBase).href;}catch{}
				}
				const authCandidates=[];
				if(authUrl)authCandidates.push(authUrl);
				authCandidates.push(apiBase+'/api/file/auth/'+encodeURIComponent(id));
				for(const candidate of authCandidates){
					if(directUrl)break;
					try{
						const authResponse=await cyberdropRequestText(candidate,pageUrl);
						const authData=JSON.parse(authResponse.text||'{}');
						const authObjects=cyberdropDataObjects(authData);
						for(const obj of authObjects){
							directUrl=directUrl||obj.url||obj.file||obj.downloadUrl||obj.download_url||'';
							name=name||obj.name||obj.filename||obj.fileName||obj.original_filename||'';
						}
						if(directUrl)break;
					}catch{}
				}
				if(directUrl&&directUrl.startsWith('//'))directUrl='https:'+directUrl;
				if(directUrl&&directUrl.startsWith('/'))directUrl=new URL(directUrl,apiBase).href;
				if(!/^https?:\/\//i.test(directUrl))directUrl='';
				return{
					id,url:directUrl,pageUrl,filename:String(name||''),mimeType:String(mimeType||''),previewUrl
				};
			})();
			cyberdropDetailsCache.set(id,promise);
			return promise;
		};