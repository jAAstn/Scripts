import { getMediaSourceCandidates, getYouTubeVideoInfo } from './items.js';
import { requestGoonboxPageOriginal } from '../features/image-urls.js';
import { getImageDownloadDetails, requestPixhostOriginal } from '../media/pixhost.js';
import { getMediaSource } from '../media/sources.js';
import { getCyberdropMediaDetails } from '../media/cyberdrop.js';
import { getTurboMediaDetails, getTurboSignedMediaDetails, getTurboVideoId } from '../media/turbo.js';
import { getRedgifsMeta } from '../media/redgifs.js';


		export const delay=ms=>new Promise(resolve=>setTimeout(resolve,ms));

		export const filenameFromUrl=url=>{

			try{

				let name=decodeURIComponent(
					new URL(url).pathname.split('/').pop()||'image'
				);

				return name.replace(
					/[<>:"/\\|?*\x00-\x1F]/g,
					'_'
				)||'SimpCity-Image';

			}catch{
				return'SimpCity-Image';
			}

		};

		const extensionFromMime=mime=>({

			'image/jpeg':'jpg',
			'image/jpg':'jpg',
			'image/png':'png',
			'image/gif':'gif',
			'image/webp':'webp',
			'image/avif':'avif',
			'image/bmp':'bmp',
			'image/tiff':'tiff',
			'image/svg+xml':'svg',
			'video/mp4':'mp4',
			'video/webm':'webm',
			'video/quicktime':'mov',
			'video/x-m4v':'m4v',
			'video/mpeg':'mpg'

		})[String(mime||'').split(';')[0].trim().toLowerCase()]||'jpg';

		const responseHeader=(headers,name)=>{

			const escaped=name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');

			const match=String(headers||'').match(
				new RegExp('^'+escaped+':\\s*(.+)$','im')
			);

			return match?match[1].trim():'';

		};

		const fetchMediaBlob=(url,referer,extraHeaders={})=>new Promise((resolve,reject)=>{

			try{

				GM_xmlhttpRequest({

					method:'GET',
					url,
					responseType:'blob',

					headers:{
						Accept:'image/avif,image/webp,image/apng,image/*,video/*,*/*;q=0.8',
						Referer:referer||location.href,
						...extraHeaders
					},

					timeout:60000,

					onload:r=>{

						try{

							if(r.status<200||r.status>=300){
								reject(new Error('Media server returned HTTP '+r.status));
								return;
							}

							let blob=r.response;

							if(!(blob instanceof Blob)){

								blob=new Blob(
									[blob||r.responseText],
									{
										type:responseHeader(r.responseHeaders,'content-type')||
										'application/octet-stream'
									}
								);

							}

							if(!blob.size){
								reject(new Error('The media server returned an empty file.'));
								return;
							}

							if(blob.type==='text/html'){
								reject(new Error('The server returned a webpage instead of a media file.'));
								return;
							}

							resolve({

								blob,

								contentType:
								blob.type||
								responseHeader(r.responseHeaders,'content-type'),

								contentDisposition:
								responseHeader(r.responseHeaders,'content-disposition')

							});

						}catch(error){
							reject(error);
						}

					},

					onerror:()=>reject(new Error('Could not contact the media server.')),
					ontimeout:()=>reject(new Error('The download request timed out.'))

				});

			}catch(error){
				reject(error);
			}

		});

		const saveMediaBlob=(blob,name)=>new Promise((resolve,reject)=>{

			let finished=false;
			let objectUrl='';

			const cleanup=()=>{

				if(objectUrl){

					setTimeout(()=>{
						URL.revokeObjectURL(objectUrl);
					},60000);

					objectUrl='';

				}

			};

			const done=()=>{

				if(finished)return;

				finished=true;
				cleanup();

				resolve();
			};

			const fallback=()=>{

				if(finished)return;

				try{

					if(!objectUrl){
						objectUrl=URL.createObjectURL(blob);
					}

					const link=document.createElement('a');

					link.href=objectUrl;
					link.download=name;
					link.style.display='none';

					document.documentElement.appendChild(link);

					link.click();
					link.remove();

					done();

				}catch(error){

					if(!finished){
						finished=true;
						cleanup();
						reject(error);
					}

				}

			};

			try{

				objectUrl=URL.createObjectURL(blob);

				GM_download({

					url:objectUrl,
					name,
					saveAs:false,

					onload:done,
					onerror:fallback,
					ontimeout:fallback,

					onabort:()=>{

						if(!finished){
							finished=true;
							cleanup();
							reject(new Error('Download cancelled.'));
						}

					}

				});

			}catch{
				fallback();
			}

		});

		const fetchResolvedImageBlob=async details=>{
			if(!details?.url)throw new Error('Could not resolve the original image URL.');
			try{
				return await fetchMediaBlob(details.url,details.referer||details.pageUrl||location.href,details.goonbox?{Origin:'https://goonbox.cr'}:{});
			}catch(firstError){
				if(details.pixhost&&details.pageUrl){
					const refreshed=await requestPixhostOriginal(details.pageUrl,{refresh:true});
					if(refreshed&&refreshed!==details.url){
						try{
							const result=await fetchMediaBlob(refreshed,details.pageUrl);
							details.url=refreshed;
							return result;
						}catch(secondError){
							throw new Error('Pixhost original image download failed: '+(secondError?.message||firstError?.message||'unknown error'));
						}
					}
					throw new Error('Pixhost original image could not be retrieved: '+(firstError?.message||'unknown error'));
				}
				throw firstError;
			}
		};

		export const downloadOneImage=async image=>{

			const details=await getImageDownloadDetails(image);
			const url=details?.url||'';

			if(!url){
				throw new Error('Could not resolve the original image URL.');
			}

			let result;
			if(details.pixhost){
				result=await fetchResolvedImageBlob(details);
			}else try{
				result=await fetchMediaBlob(url,details.referer||location.href,details.goonbox?{Origin:'https://goonbox.cr'}:{});
			}catch(firstError){
				if(!details.goonbox)throw firstError;
				const referers=[details.pageUrl,'https://goonbox.cr/',location.href].filter((value,index,array)=>value&&array.indexOf(value)===index);
				let retryError=firstError;
				let success=false;
				for(const referer of referers){
					if(referer===details.referer)continue;
					try{
						result=await fetchMediaBlob(url,referer,{Origin:'https://goonbox.cr'});
						success=true;
						break;
					}catch(error){retryError=error;}
				}
				if(!success&&details.id&&details.pageUrl){
					// The legacy API can return an expired or blocked URL. Re-read the image
					// landing page and extract its current /imagesN/ or /panda/ download target.
					const pageTarget=await requestGoonboxPageOriginal(details.id,details.pageUrl);
					if(pageTarget&&pageTarget!==url){
						try{
							result=await fetchMediaBlob(pageTarget,details.pageUrl,{Origin:'https://goonbox.cr'});
							details.url=pageTarget;
							success=true;
						}catch(error){retryError=error;}
					}
				}
				if(!success)throw new Error('Goonbox media download failed from '+(()=>{try{return new URL(details.url||url).hostname;}catch{return'Goonbox';}})()+': '+(retryError?.message||firstError?.message||'unknown error'));
			}

			let name=filenameFromUrl(details.url||url);

			const match=(result.contentDisposition||'').match(
				/filename\*=(?:UTF-8'')?([^;]+)|filename="?([^";]+)"?/i
			);

			if(match){

				try{
					name=decodeURIComponent(
						(match[1]||match[2]).replace(/^"|"$/g,'')
					);
				}catch{
					name=match[1]||match[2]||name;
				}

			}

			if(!/\.[a-z0-9]{2,8}$/i.test(name)){
				name+='.'+extensionFromMime(result.contentType);
			}

			await saveMediaBlob(result.blob,name);

			return name;
		};

		export const getGalleryMediaDetails=async item=>{
			if(!item)return null;

			if(item.kind==='image'){
				const image=item.el;
				const imageDetails=await getImageDownloadDetails(image,{resolvePage:true});
				const originalUrl=imageDetails?.url||'';
				if(!originalUrl)throw new Error('Could not resolve the original image URL.');
				return{
					kind:'image',
					originalUrl,
					pageUrl:imageDetails.pageUrl||location.href,
					referer:imageDetails.referer||imageDetails.pageUrl||location.href,
					pixhost:!!imageDetails.pixhost,
					goonbox:!!imageDetails.goonbox,
					id:imageDetails.id||'',
					filename:filenameFromUrl(originalUrl)
				};
			}

			if(item.kind==='redgifs'){
				const meta=item._rgMeta||await getRedgifsMeta(item.id);
				if(!meta?.mp4)throw new Error('Could not resolve the RedGIFs video URL.');
				item._rgMeta=meta;
				return{kind:'redgifs',originalUrl:meta.mp4,pageUrl:meta.page||'https://www.redgifs.com/watch/'+item.id,filename:item.id+'.mp4'};
			}

			if(item.kind==='video'){
				const media=item._generatedVideo||item.el;
				const source=getMediaSource(media);
				const youtube=getYouTubeVideoInfo(item);
				if(youtube){
					return{
						kind:'video',
						originalUrl:youtube.url,
						pageUrl:youtube.url,
						originalPageUrl:youtube.url,
						youtubeId:youtube.id,
						isYouTube:true,
						filename:'YouTube Video ('+youtube.id+')'
					};
				}
				if(!source)throw new Error('Could not locate the video URL.');

				const cyberdrop=await getCyberdropMediaDetails(source);
				if(cyberdrop){
					if(!cyberdrop.url)throw new Error('Cyberdrop could not provide a download URL. The file may be unavailable or Cyberdrop may be blocking the API request.');
					return{kind:'video',originalUrl:cyberdrop.url,pageUrl:cyberdrop.pageUrl,filename:cyberdrop.filename||filenameFromUrl(cyberdrop.url),mimeType:cyberdrop.mimeType};
				}

				const turboSource=getTurboVideoId(source)?source:getMediaSourceCandidates(item).find(candidate=>getTurboVideoId(candidate))||'';
				const turboId=getTurboVideoId(turboSource);
				const turbo=turboId?await getTurboMediaDetails(turboSource):null;
				if(turbo){
					item._turboDetails=turbo;
					item._turboDownloadPageUrl=turbo.downloadPageUrl;
					return{
						kind:'video',
						originalUrl:turbo.url,
						pageUrl:turbo.pageUrl,
						originalPageUrl:turbo.originalPageUrl,
						downloadPageUrl:turbo.downloadPageUrl,
						turboId:turbo.id,
						filename:turbo.filename||filenameFromUrl(turbo.url)
					};
				}

				if(media.tagName==='IFRAME'&&!/\.(?:mp4|webm|mov|m4v)(?:$|[?#])/i.test(source)){
					throw new Error('This embedded player does not expose a direct video file URL.');
				}

				return{kind:'video',originalUrl:source,pageUrl:location.href,filename:filenameFromUrl(source)};
			}

			throw new Error('This media type cannot be downloaded.');
		};

		const downloadResolvedMedia=async details=>{
			if(details?.isYouTube){
				const error=new Error('YouTube video failed to download. Direct YouTube video downloads are not supported by this script. Use Open Original Media to watch the video on YouTube.');
				error.mediaPlatform='YouTube';
				error.youtubeVideoId=details.youtubeId||'';
				throw error;
			}
			if(!details?.originalUrl)throw new Error('Could not resolve the original media file.');
			let result;
			if(details.pixhost){
				result=await fetchResolvedImageBlob({
					url:details.originalUrl,
					pageUrl:details.pageUrl,
					referer:details.referer,
					pixhost:true
				});
			}else try{
				result=await fetchMediaBlob(details.originalUrl,details.pageUrl||location.href,details.turboId?{Accept:'*/*'}:{});
			}catch(firstError){
				if(!details.turboId)throw firstError;
				// Signed Turbo CDN links expire. Re-sign once if the CDN rejects the first URL.
				try{
					const refreshed=await getTurboSignedMediaDetails('https://turbo.cr/v/'+encodeURIComponent(details.turboId));
					if(!refreshed?.url)throw firstError;
					result=await fetchMediaBlob(refreshed.url,refreshed.pageUrl||'https://turbo.cr/embed/'+encodeURIComponent(details.turboId),{Accept:'*/*'});
					details.originalUrl=refreshed.url;
					if(refreshed.filename)details.filename=refreshed.filename;
				}catch(retryError){
					const pageUrl=details.downloadPageUrl||'https://turbo.cr/d/'+encodeURIComponent(details.turboId);
					const error=new Error('Turbo.cr rejected the direct media download ('+(retryError?.message||firstError?.message||'unknown error')+'). Open the Turbo download page to complete its download or verification step.');
					error.turboDownloadPageUrl=pageUrl;
					error.cause=retryError||firstError;
					throw error;
				}
			}
			let name=details.filename||filenameFromUrl(details.originalUrl);
			const match=(result.contentDisposition||'').match(/filename\*=(?:UTF-8'')?([^;]+)|filename="?([^";]+)"?/i);
			if(match){
				try{name=decodeURIComponent((match[1]||match[2]).replace(/^"|"$/g,''));}
				catch{name=match[1]||match[2]||name;}
			}
			if(!/\.[a-z0-9]{2,8}$/i.test(name)){
				const ext=extensionFromMime(result.contentType);
				name+='.'+ext;
			}
			await saveMediaBlob(result.blob,name);
			return name;
		};

		export const downloadOneMedia=async item=>downloadResolvedMedia(await getGalleryMediaDetails(item));