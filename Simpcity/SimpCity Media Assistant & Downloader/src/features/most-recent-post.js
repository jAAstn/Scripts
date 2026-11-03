import { stopAutoScroll } from './autoscroll.js';
import { clickDateSort } from './navigation.js';


		export const MOST_RECENT_ACTION_KEY='scMostRecentPostAction';

		const pageNumberFromElement=el=>{
			if(!el)return 0;
			const text=String(el.textContent||'').trim();
			if(/^\d+$/.test(text))return Number(text);
			const href=el.getAttribute?.('href')||'';
			const match=href.match(/\/page-(\d+)(?:\/|$)|[?&]page=(\d+)/i);
			return match?Number(match[1]||match[2]):0;
		};

		const getLastThreadPage=()=>{
			const nav=document.querySelector('.pageNav-main')||
				  document.querySelector('.pageNav-page')?.closest('.pageNav')||
				  document.querySelector('.pageNav');
			if(!nav)return null;

			const currentLink=nav.querySelector('.pageNav-page--current a');
			const currentPage=pageNumberFromElement(currentLink)||
				  Number((location.pathname.match(/\/page-(\d+)(?:\/|$)/i)||[])[1]||1);
			const jumpInput=nav.querySelector('.js-pageJumpPage')||document.querySelector('.js-pageJumpPage');
			const maxFromInput=Number(jumpInput?.max)||0;
			const links=[...nav.querySelectorAll('li.pageNav-page a[href]')];
			const numbered=links.map(a=>({page:pageNumberFromElement(a),url:a.href})).filter(x=>x.page>0&&x.url);
			const maxFromLinks=numbered.reduce((m,x)=>Math.max(m,x.page),0);
			const lastPage=Math.max(maxFromInput,maxFromLinks,currentPage);
			if(!lastPage)return null;

			let url=numbered.find(x=>x.page===lastPage)?.url||'';
			if(!url){
				const template=nav.querySelector('.menu-row[data-page-url]')?.getAttribute('data-page-url')||
					  document.querySelector('.menu-row[data-page-url]')?.getAttribute('data-page-url')||'';
				if(template&&template.includes('%page%')){
					url=new URL(template.replace(/%page%/g,String(lastPage)),location.href).href;
				}else{
					const u=new URL(location.href);
					if(/\/page-\d+\/?$/i.test(u.pathname))u.pathname=u.pathname.replace(/\/page-\d+\/?$/i,'/page-'+lastPage);
					else if(/\/page\/\d+\/?$/i.test(u.pathname))u.pathname=u.pathname.replace(/\/page\/\d+\/?$/i,'/page/'+lastPage);
					else u.pathname=u.pathname.replace(/\/?$/,'/')+'page-'+lastPage;
					url=u.href;
				}
			}
			return{currentPage,lastPage,url};
		};

		const scrollThreadToBottom=()=>{
			const scroll=()=>{
				const scroller=document.scrollingElement||document.documentElement||document.body;
				const height=Math.max(scroller?.scrollHeight||0,document.body?.scrollHeight||0,document.documentElement?.scrollHeight||0);
				window.scrollTo({top:height,behavior:'smooth'});
			};
			scroll();
			// Recheck after images and embeds have had a moment to expand the page layout.
			setTimeout(scroll,700);
			setTimeout(scroll,1600);
		};

		export const continueMostRecentPost=async()=>{
			let action=GM_getValue(MOST_RECENT_ACTION_KEY,null);
			if(!action||typeof action!=='object')return;
			if(!action.createdAt||Date.now()-action.createdAt>120000){
				GM_setValue(MOST_RECENT_ACTION_KEY,null);
				return;
			}

			if(action.stage==='scroll'){
				GM_setValue(MOST_RECENT_ACTION_KEY,null);
				setTimeout(scrollThreadToBottom,350);
				return;
			}

			// Give XenForo time to finish its date-sort navigation/rendering.
			await new Promise(resolve=>setTimeout(resolve,1100));
			action=GM_getValue(MOST_RECENT_ACTION_KEY,null);
			if(!action||action.stage!=='sort')return;

			const target=getLastThreadPage();
			if(target&&target.lastPage>target.currentPage&&target.url){
				GM_setValue(MOST_RECENT_ACTION_KEY,{stage:'scroll',createdAt:action.createdAt});
				location.assign(target.url);
				return;
			}

			GM_setValue(MOST_RECENT_ACTION_KEY,null);
			scrollThreadToBottom();
		};

		export const runMostRecentPost=()=>{
			stopAutoScroll();
			const action={stage:'sort',createdAt:Date.now()};
			// Save first because the site's sort control may navigate/reload the page.
			GM_setValue(MOST_RECENT_ACTION_KEY,action);
			if(!clickDateSort()){
				GM_setValue(MOST_RECENT_ACTION_KEY,null);
				alert('Could not find the Sort By Date control on this page.');
				return;
			}
			// The saved stage survives a full page reload caused by the site's sort control.
			setTimeout(continueMostRecentPost,1100);
		};