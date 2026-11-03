import { state } from '../core/state.js';
import { content } from './panel.js';
import { moreButton } from './panel-controls.js';


		export const makeButton=(label,action,cls='sc-btn')=>{
			const b=document.createElement('div');
			b.className=cls;
			b.textContent=label;
			b.addEventListener('click',e=>{
				e.preventDefault();
				e.stopPropagation();
				if(!state.loading)action();
			});
			return b;
		};

		const originalLabels=new WeakMap();

		const mobileLabel=t=>{
			if(t.includes('Scroll To Top'))return'T';
			if(t.includes('Scroll To Bottom'))return'B';
			if(t.includes('Most Recent Post'))return'MR';
			if(t.includes('Gallery'))return'G';
			if(t.includes('Download Menu'))return'D';
			if(t.includes('Hide All Images')||t.includes('Show All Images'))return'H';
			if(t.includes('Expanded All Images')||t.includes('Shrink All Images'))return'E';
			if(t==='More Controls')return'+';
			if(t==='Hide More Controls')return'-';
			if(t.includes('Auto Scroll'))return'A';
			if(t.includes('Previous Page'))return'P';
			if(t.includes('Next Page'))return'N';
			if(t.includes('Sort By Reaction'))return'R';
			if(t.includes('Sort By Date'))return'D';
			if(t.includes('Up'))return'U';
			if(t.includes('Down'))return'D';
			if(t.includes('+ Speed'))return'+';
			if(t.includes('- Speed'))return'-';
			return t[0]||'?';
		};

		const getMainButtonLabelNode=b=>b.querySelector(':scope > .sc-download-menu-label, :scope > .sc-auto-label')||b;

		export const applyMobileLabels=()=>{
			content.querySelectorAll('.sc-btn').forEach(b=>{
				const labelNode=getMainButtonLabelNode(b);
				if(!originalLabels.has(b))originalLabels.set(b,labelNode.textContent);
				const label=originalLabels.get(b);
				labelNode.textContent=mobileLabel(label);
				b.title=label;
			});

			if(typeof moreButton!=='undefined'){
				moreButton.textContent=state.moreControlsOpen?'-':'+';
			}
		};

		export const restoreLabels=()=>{
			content.querySelectorAll('.sc-btn').forEach(b=>{
				const labelNode=getMainButtonLabelNode(b);
				if(originalLabels.has(b))labelNode.textContent=originalLabels.get(b);
				b.title='';
			});

			if(typeof moreButton!=='undefined'){
				moreButton.textContent=state.moreControlsOpen?'Hide More Controls':'More Controls';
			}
		};