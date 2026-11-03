import { state } from '../core/state.js';
import { clamp, isThreadPage, num, viewportHeight, viewportWidth } from '../core/util.js';
import { readSavedPanel } from '../core/prefs.js';
import { panel, restoreSavedPanel, savePanel, updatePanelScale } from './panel.js';
import { fitMobilePanel } from './mobile.js';
import { applyInfoSize } from '../gallery/info.js';


export function initWindowObserver(){
		new ResizeObserver(()=>{

			if(state.mobileMode||state.panelHidden||state.galleryOpen)return;

			const r=panel.getBoundingClientRect();

			if(r.width>0&&r.height>0){

				panel.style.width=Math.round(r.width)+'px';
				panel.style.height=Math.round(r.height)+'px';

			}

			panel.style.overflow='hidden';

			updatePanelScale();
			savePanel();

		}).observe(panel);


		addEventListener('resize',()=>{

			if(state.mobileMode){

				if(!panel.classList.contains('sc-download-open')){

					panel.style.width='86px';
					panel.style.minWidth='86px';
					panel.style.maxWidth='86px';

				}

				fitMobilePanel();

				panel.style.left=clamp(
					num(panel.style.left)||14,
					0,
					Math.max(0,innerWidth-panel.offsetWidth)
				)+'px';

				panel.style.top=clamp(
					num(panel.style.top)||120,
					0,
					Math.max(0,innerHeight-panel.offsetHeight)
				)+'px';

			}else if(!state.panelHidden&&!state.galleryOpen){

				panel.style.width=clamp(
					panel.offsetWidth,
					230,
					viewportWidth()
				)+'px';

				panel.style.height=clamp(
					panel.offsetHeight,
					150,
					viewportHeight()
				)+'px';

				panel.style.left=clamp(
					num(panel.style.left)||14,
					0,
					Math.max(0,innerWidth-panel.offsetWidth)
				)+'px';

				panel.style.top=clamp(
					num(panel.style.top)||120,
					0,
					Math.max(0,innerHeight-panel.offsetHeight)
				)+'px';

				updatePanelScale();
				savePanel();

			}

			if(state.galleryOpen)applyInfoSize();

		});


		// Persist the final geometry before normal navigation and refreshes. The
		// localStorage copy also survives page transitions where the userscript's
		// page context may be restored from the browser's back/forward cache.
		addEventListener('pagehide',()=>savePanel(),{capture:true});

		addEventListener('beforeunload',()=>savePanel(),{capture:true});


		// When returning to a cached thread page, reload the latest panel geometry
		// rather than relying on the old in-memory savedPanel snapshot.
		addEventListener('pageshow',event=>{
			if(!event.persisted||!isThreadPage()||state.mobileMode)return;
			state.savedPanel=readSavedPanel();
			if(!state.savedPanel||!Object.keys(state.savedPanel).length)return;
			restoreSavedPanel();
			if(!state.panelHidden){
				panel.style.display='block';
				updatePanelScale();
				savePanel();
			}
		});


		// XenForo/browser history navigation can change the active route without a
		// complete script restart. Re-apply the saved geometry after history changes.
		addEventListener('popstate',()=>{
			if(!isThreadPage()||state.mobileMode)return;
			setTimeout(()=>{
				state.savedPanel=readSavedPanel();
				restoreSavedPanel();
				if(!state.panelHidden&&!state.galleryOpen){
					panel.style.display='block';
					updatePanelScale();
				}
			},100);
		});
}
