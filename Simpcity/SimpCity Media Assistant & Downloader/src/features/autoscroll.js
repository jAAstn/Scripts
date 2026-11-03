import { state } from '../core/state.js';
import { DS, SI } from '../core/constants.js';
import { makeButton } from '../ui/buttons.js';

let autoMain, autoLabel, defaultSpeedButton, directionGroup, upButton, downButton, speedGroup, decreaseSpeedButton, increaseSpeedButton;
export let autoBox;
export const stopAutoScroll=()=>{
			clearInterval(state.autoScrollTimer);
			state.autoScrollTimer=null;
			state.autoScrollEnabled=false;
			GM_setValue('autoScrollEnabled',false);

			if(typeof autoMain!=='undefined'){
				autoMain.classList.remove('active');
			}
		};
export const startAutoScroll=()=>{
			clearInterval(state.autoScrollTimer);
			state.autoScrollTimer=setInterval(()=>{
				scrollBy(0,state.autoScrollSpeed*state.autoScrollDirection);
			},SI);
		};
const updateAutoLabel=()=>{
			autoLabel.textContent=`Auto Scroll ${state.autoScrollSpeed.toFixed(1)}`;
		};

export function initAutoScroll(){


		autoBox=document.createElement('div');

		autoBox.className='sc-box';


		autoMain=document.createElement('div');

		autoMain.className='sc-btn sc-auto-main';


		autoLabel=document.createElement('span');

		autoLabel.className='sc-auto-label';


		updateAutoLabel();

		autoMain.appendChild(autoLabel);


		defaultSpeedButton=document.createElement('div');

		defaultSpeedButton.className='sc-default-btn';

		defaultSpeedButton.textContent='Default';


		defaultSpeedButton.addEventListener('click',e=>{
			e.preventDefault();
			e.stopPropagation();
			state.autoScrollSpeed=DS;
			GM_setValue('autoScrollSpeed',state.autoScrollSpeed);
			updateAutoLabel();
			if(state.autoScrollEnabled)startAutoScroll();
		});


		autoMain.appendChild(defaultSpeedButton);

		autoMain.classList.toggle('active',state.autoScrollEnabled);


		autoMain.addEventListener('click',()=>{
			state.autoScrollEnabled=!state.autoScrollEnabled;
			GM_setValue('autoScrollEnabled',state.autoScrollEnabled);
			autoMain.classList.toggle('active',state.autoScrollEnabled);
			clearInterval(state.autoScrollTimer);
			if(state.autoScrollEnabled)startAutoScroll();
		});


		directionGroup=document.createElement('div');

		directionGroup.className='sc-btn-group';


		upButton=makeButton('Up',()=>{
			state.autoScrollDirection=-1;
			GM_setValue('autoScrollDirection',-1);
			upButton.classList.add('active');
			downButton.classList.remove('active');
			if(state.autoScrollEnabled)startAutoScroll();
		},'sc-btn small');


		downButton=makeButton('Down',()=>{
			state.autoScrollDirection=1;
			GM_setValue('autoScrollDirection',1);
			downButton.classList.add('active');
			upButton.classList.remove('active');
			if(state.autoScrollEnabled)startAutoScroll();
		},'sc-btn small');


		(state.autoScrollDirection===-1?upButton:downButton).classList.add('active');

		directionGroup.append(upButton,downButton);


		speedGroup=document.createElement('div');

		speedGroup.className='sc-btn-group';


		decreaseSpeedButton=makeButton('- Speed',()=>{
			state.autoScrollSpeed=Math.max(.5,state.autoScrollSpeed-.5);
			GM_setValue('autoScrollSpeed',state.autoScrollSpeed);
			updateAutoLabel();
			if(state.autoScrollEnabled)startAutoScroll();
		},'sc-btn small');


		increaseSpeedButton=makeButton('+ Speed',()=>{
			state.autoScrollSpeed+=1;
			GM_setValue('autoScrollSpeed',state.autoScrollSpeed);
			updateAutoLabel();
			if(state.autoScrollEnabled)startAutoScroll();
		},'sc-btn small');


		speedGroup.append(decreaseSpeedButton,increaseSpeedButton);

		autoBox.append(autoMain,directionGroup,speedGroup);
}
