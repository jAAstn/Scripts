import { state } from '../core/state.js';
import { $$, isThreadPage } from '../core/util.js';
import { delay } from '../downloads/engine.js';


		export const isGifImageItem=item=>{
			if(item?.kind!=='image')return false;
			const src=item.el?.currentSrc||item.el?.getAttribute?.('src')||item.el?.src||'';
			return /\.gif(?:$|[?#])/i.test(src);
		};

		/* EXPAND THREAD GIF PLACEHOLDERS */

		const clickedGifLoaders=new WeakSet();
		const gifLoaderText=/(?:click\s+(?:here\s+)?to\s+(?:load|view|show|see)\s+(?:(?:the|all)\s+)?(?:(?:red)?gifs?|videos?|media)(?:\s+media)?|load\s+(?:(?:all\s+)?(?:red)?gifs?)(?:\s+media)?)/i;

		const triggerRedgifsLoader=wrapper=>{
			if(!(wrapper instanceof Element)||!wrapper.isConnected)return false;
			if(!isRedgifsPlaceholder(wrapper))return false;

			// Let the real click event reach SimpCity's inline handler:
			// onclick="loadMedia(this, '//redgifs.com/ifr/...')".
			// attachGallery deliberately does NOT intercept clicks on these wrappers.
			// Using .click() preserves the expected event target and `this` value.
			try{
				if(typeof wrapper.onclick!=='function')return false;
				wrapper.click();
				return true;
			}catch(error){
				console.warn('[SimpCity Media Assistant] Could not trigger SimpCity RedGIFs loader:',error);
				return false;
			}
		};

		// Load placeholders as the reader approaches them while scrolling the thread.
		// The gallery/download actions still use loadThreadGifs() to expand everything.
		const redgifsViewportObserved=new WeakSet();
		const redgifsLoadAttempts=new WeakMap();
		let redgifsViewportObserver=null;
		let redgifsScrollFallbackFrame=0;

		const isRedgifsPlaceholder=wrapper=>
		wrapper instanceof Element&&
			  wrapper.isConnected&&
			  wrapper.matches('.generic2wide-iframe-div')&&
			  !!wrapper.querySelector('.iframe-wrapper-redgifs-info')&&
			  /loadMedia|redgifs\.com\/ifr/i.test(wrapper.getAttribute('onclick')||'');

		const autoLoadRedgifsPlaceholder=wrapper=>{
			if(!isRedgifsPlaceholder(wrapper)||clickedGifLoaders.has(wrapper))return;

			const attempts=(redgifsLoadAttempts.get(wrapper)||0)+1;
			redgifsLoadAttempts.set(wrapper,attempts);

			if(triggerRedgifsLoader(wrapper)){
				clickedGifLoaders.add(wrapper);
				return;
			}

			// Some threads expose the placeholder before the site's loader script is
			// ready. Retry a few times while it remains near the viewport.
			if(attempts<4){
				setTimeout(()=>{
					if(!isRedgifsPlaceholder(wrapper)||clickedGifLoaders.has(wrapper))return;
					if(redgifsViewportObserver){
						redgifsViewportObserver.observe(wrapper);
					}else{
						autoLoadRedgifsPlaceholder(wrapper);
					}
				},900);
			}
		};

		const scanRedgifsNearViewport=()=>{
			if(!isThreadPage()||state.galleryOpen)return;
			const loadDistance=650;
			for(const wrapper of $$('.generic2wide-iframe-div[onclick*="loadMedia"], .generic2wide-iframe-div[onclick*="redgifs.com/ifr"]')){
				if(!isRedgifsPlaceholder(wrapper)||clickedGifLoaders.has(wrapper))continue;
				const rect=wrapper.getBoundingClientRect();
				if(rect.top<innerHeight+loadDistance&&rect.bottom>-loadDistance){
					autoLoadRedgifsPlaceholder(wrapper);
				}
			}
		};

		const scheduleRedgifsScrollScan=()=>{
			if(redgifsScrollFallbackFrame)return;
			redgifsScrollFallbackFrame=requestAnimationFrame(()=>{
				redgifsScrollFallbackFrame=0;
				scanRedgifsNearViewport();
			});
		};

		export const observeRedgifsPlaceholders=()=>{
			if(!isThreadPage()||state.galleryOpen)return;

			if('IntersectionObserver' in window){
				if(!redgifsViewportObserver){
					redgifsViewportObserver=new IntersectionObserver(entries=>{
						for(const entry of entries){
							if(!entry.isIntersecting)continue;
							const wrapper=entry.target;
							redgifsViewportObserver.unobserve(wrapper);
							autoLoadRedgifsPlaceholder(wrapper);
						}
					},{root:null,rootMargin:'650px 0px 650px 0px',threshold:0});
				}

				for(const wrapper of $$('.generic2wide-iframe-div[onclick*="loadMedia"], .generic2wide-iframe-div[onclick*="redgifs.com/ifr"]')){
					if(!isRedgifsPlaceholder(wrapper)||clickedGifLoaders.has(wrapper)||redgifsViewportObserved.has(wrapper))continue;
					redgifsViewportObserved.add(wrapper);
					redgifsViewportObserver.observe(wrapper);
				}
			}else{
				scanRedgifsNearViewport();
			}
		};

		addEventListener('scroll',()=>{
			if(!('IntersectionObserver' in window))scheduleRedgifsScrollScan();
		},{passive:true});

		export const loadThreadGifs=async()=>{
			let clicked=0;
			const wrappers=$$('.generic2wide-iframe-div[onclick*="loadMedia"], .generic2wide-iframe-div[onclick*="redgifs.com/ifr"]');

			// Handle the exact SimpCity markup first. The visible info span is only a
			// label; its parent wrapper owns the loadMedia(this, URL) handler.
			for(const wrapper of wrappers){
				if(!(wrapper instanceof Element)||!wrapper.isConnected||clickedGifLoaders.has(wrapper))continue;
				if(!wrapper.querySelector('.iframe-wrapper-redgifs-info')&&!/redgifs\.com\/ifr/i.test(wrapper.getAttribute('onclick')||''))continue;
				if(triggerRedgifsLoader(wrapper)){
					clickedGifLoaders.add(wrapper);
					clicked++;
				}
			}

			// Keep support for other site-provided GIF/video expansion controls.
			const candidates=$$('a,button,[role="button"],[onclick],.bbCodeBlock-expandLink,.js-expandLink');
			for(const el of candidates){
				if(!(el instanceof Element)||!el.isConnected||clickedGifLoaders.has(el))continue;
				if(el.matches('.generic2wide-iframe-div'))continue;
				const label=String(el.innerText||el.textContent||el.getAttribute('aria-label')||el.title||'').replace(/\s+/g,' ').trim();
				if(!gifLoaderText.test(label))continue;
				clickedGifLoaders.add(el);
				try{
					el.click();
					clicked++;
				}catch(error){
					console.warn('[SimpCity Media Assistant] Could not expand GIF placeholder:',error);
				}
			}

			// Let SimpCity replace the placeholder with the actual iframe/player.
			if(clicked){
				await delay(1200);
				await new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve)));
			}
			return clicked;
		};