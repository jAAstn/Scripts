import { state } from '../core/state.js';
import { rgCache } from './cache.js';
import { normalizeProviderPreviewUrl } from './preview.js';


		const redgifsRequest=(url,headers={})=>new Promise((resolve,reject)=>{
			try{
				GM_xmlhttpRequest({
					method:'GET',url,
					headers:{Accept:'application/json',...headers},
					timeout:15000,
					onload:r=>{
						if(r.status>=200&&r.status<300)resolve(r.responseText);
						else reject(new Error('RedGIFs HTTP '+r.status));
					},
					onerror:()=>reject(new Error('RedGIFs connection failed')),
					ontimeout:()=>reject(new Error('RedGIFs request timed out'))
				});
			}catch(error){reject(error);}
		});

		export const getRedgifsMeta=id=>{
			if(rgCache.has(id))return rgCache.get(id);
			const promise=(async()=>{
				for(let attempt=0;attempt<2;attempt++){
					try{
						if(!state.rgToken||Date.now()-state.rgTokenAt>6*60*60*1000){
							const auth=JSON.parse(await redgifsRequest('https://api.redgifs.com/v2/auth/temporary'));
							state.rgToken=auth?.token||'';
							state.rgTokenAt=Date.now();
							if(!state.rgToken)throw new Error('RedGIFs token unavailable');
						}
						const data=JSON.parse(await redgifsRequest(
							'https://api.redgifs.com/v2/gifs/'+encodeURIComponent(id),
							{Authorization:'Bearer '+state.rgToken}
						));
						const gif=data?.gif;
						const urls=gif?.urls||{};
						const mp4=urls.hd||urls.sd||'';
						if(!mp4)throw new Error('RedGIFs video URL unavailable');
						const previewUrl=normalizeProviderPreviewUrl(urls.poster||urls.thumbnail||urls.vthumbnail||gif.poster||gif.thumbnail||gif.poster_url||gif.thumbnail_url,'https://www.redgifs.com/');
						return{
							id,mp4,quality:urls.hd?'HD':'SD',previewUrl,
							width:gif.width||0,height:gif.height||0,
							duration:gif.duration||0,
							page:'https://www.redgifs.com/watch/'+id
						};
					}catch(error){
						state.rgToken='';
						if(attempt===1)console.warn('[SimpCity Media Assistant] RedGIFs:',error);
					}
				}
				return null;
			})();
			rgCache.set(id,promise);
			return promise;
		};