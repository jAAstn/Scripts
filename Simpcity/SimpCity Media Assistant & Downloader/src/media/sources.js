
		export const getMediaSource=element=>{
			if(!element)return'';
			if(element.tagName==='VIDEO'){
				return element.dataset?.scmaSrc||element.currentSrc||element.getAttribute('src')||element.querySelector('source[src]')?.src||element.getAttribute('data-src')||'';
			}
			if(element.tagName==='IFRAME'){
				const current=element.dataset?.scmaSrc||element.getAttribute('src')||'';
				if(current&&current!=='about:blank')return current;
				return element.getAttribute('data-src')||element.getAttribute('data-url')||current||'';
			}
			if(element.tagName==='A')return element.href||element.getAttribute('href')||'';
			const frame=element.querySelector?.('iframe');
			if(frame)return getMediaSource(frame);
			return element.getAttribute?.('href')||element.getAttribute?.('src')||'';
		};		export const getBunkrFileId=value=>{
			try{
				const u=new URL(value,location.href);
				if(!/(^|\.)bunkrr?\.[a-z0-9.-]+$/i.test(u.hostname))return'';
				const match=u.pathname.match(/^\/(?:f|v|d|i|e)\/([^/]+)/i);
				return match?decodeURIComponent(match[1]):'';
			}catch{return'';}
		};