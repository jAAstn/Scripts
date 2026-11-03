import { state } from '../core/state.js';
import { clamp } from '../core/util.js';
import { scriptInfoOverlay } from '../script-info/overlay.js';

let fontSizeCycleValues, scriptInfoFontButtons;
export let fontSizeCycleButton;
const applyScriptInfoFontScale=value=>{
			state.scriptInfoFontScale=clamp(Number(value)||100,50,200);
			const cssScale=(state.scriptInfoFontScale/100).toFixed(2);
			[scriptInfoOverlay,state.changelogOverlay?.overlay,state.scriptCodeOverlay?.overlay].forEach(page=>{
				if(page)page.style.setProperty('--sc-info-font-scale',cssScale);
			});
			scriptInfoFontButtons.forEach(button=>{
				button.textContent='Font Size: '+state.scriptInfoFontScale+'%';
				button.setAttribute('aria-label','Change Script Info font size; current size '+state.scriptInfoFontScale+'%');
			});
			try{GM_setValue('scriptInfoFontScale',state.scriptInfoFontScale);}catch(error){
				console.warn('[SimpCity Media Assistant] Could not save Script Info font size:',error);
			}
		};
export const createScriptInfoFontButton=()=>{
			const button=document.createElement('button');
			button.type='button';
			button.className='sc-script-info-font-button';
			button.setAttribute('aria-label','Change Script Info font size from 50% to 200%');
			button.title='Click to cycle through 50%, 75%, 100%, 125%, 150%, 175%, and 200%';
			button.textContent='Font Size: '+state.scriptInfoFontScale+'%';
			button.addEventListener('click',()=>{
				const next=fontSizeCycleValues.find(value=>value>state.scriptInfoFontScale)??fontSizeCycleValues[0];
				applyScriptInfoFontScale(next);
			});
			scriptInfoFontButtons.push(button);
			return button;
		};

export function initScriptInfoFont(){
		fontSizeCycleValues=[50,75,100,125,150,175,200];

		scriptInfoFontButtons=[];

		fontSizeCycleButton=createScriptInfoFontButton();
}
