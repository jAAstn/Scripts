import { $$ } from '../core/util.js';


		const normalizedText=e=>String(
			e?.textContent||e?.value||e?.getAttribute('aria-label')||e?.title||''
		).replace(/\s+/g,' ').trim().toLowerCase();

		const findSiteButton=({exact=[],contains=[],selectors=[],hrefPattern=null})=>{
			const ex=exact.map(x=>x.toLowerCase());
			const co=contains.map(x=>x.toLowerCase());

			for(const sel of selectors){
				try{
					for(const el of document.querySelectorAll(sel)){
						const t=normalizedText(el);
						if(ex.includes(t)||co.some(x=>t.includes(x)))return el;

						if(hrefPattern&&el.matches('a[href]')&&hrefPattern.test(el.getAttribute('href')||'')){
							return el;
						}
					}
				}catch{}
			}

			const candidates=$$('a[href],button,[role="button"],input[type="button"],input[type="submit"]');

			for(const el of candidates){
				if(ex.includes(normalizedText(el)))return el;
			}

			for(const el of candidates){
				if(co.some(x=>normalizedText(el).includes(x)))return el;
			}

			if(hrefPattern){
				return candidates.find(el=>el.matches('a[href]')&&hrefPattern.test(el.getAttribute('href')||''))||null;
			}

			return null;
		};

		const activateSiteButton=b=>{
			if(!b)return false;

			if(b.matches?.('a[href]')){
				const href=b.href||b.getAttribute('href')||'';
				if(href&&href!=='#'&&!href.startsWith('javascript:')){
					location.assign(href);
					return true;
				}
			}

			b.click();
			return true;
		};

		export const clickNextPage=()=>{
			const b=findSiteButton({
				exact:['next','next page','next thread','next ›','next »','› next','» next'],
				contains:['next page','next thread'],
				selectors:[
					'a[rel="next"]',
					'.pageNav-jump--next',
					'.pageNav-jump--next a',
					'.pageNav-page--next',
					'a[aria-label*="next" i]',
					'a[title*="next" i]'
				],
				hrefPattern:/(?:[?&]page=|\/page-|\/page\/|next)/i
			});

			return b?activateSiteButton(b):false;
		};

		export const clickPreviousPage=()=>{
			const b=findSiteButton({
				exact:['previous','previous page','previous thread','previous ‹','previous «','‹ previous','« previous','prev'],
				contains:['previous page','previous thread'],
				selectors:[
					'a[rel="prev"]',
					'.pageNav-jump--prev',
					'.pageNav-jump--prev a',
					'.pageNav-page--prev',
					'a[aria-label*="previous" i]',
					'a[title*="previous" i]'
				],
				hrefPattern:/(?:[?&]page=|\/page-|\/page\/|prev)/i
			});

			return b?activateSiteButton(b):false;
		};

		export const clickReactionSort=()=>{
			const b=findSiteButton({
				exact:['sort by reaction'],
				contains:['sort by reaction'],
				selectors:['[aria-label*="sort by reaction" i]','[title*="sort by reaction" i]']
			});

			return b?activateSiteButton(b):false;
		};

		export const clickDateSort=()=>{
			const b=findSiteButton({
				exact:['sort by date'],
				contains:['sort by date'],
				selectors:['[aria-label*="sort by date" i]','[title*="sort by date" i]']
			});

			if(!b)return false;
			b.click();
			return true;
		};