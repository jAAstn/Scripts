import { state } from '../core/state.js';
import { fitDesktopPanel } from './panel.js';
import { makeButton } from './buttons.js';
import { autoBox, stopAutoScroll } from '../features/autoscroll.js';
import { clickDateSort, clickNextPage, clickPreviousPage, clickReactionSort } from '../features/navigation.js';
import { runMostRecentPost } from '../features/most-recent-post.js';
import { fitMobilePanel } from './mobile.js';

let previousPageButton, nextPageButton, reactionSortButton, dateSortButton;
export let extraControls;
export let moreButton, scrollTopButton, scrollBottomButton, mostRecentPostButton;

export function initPanelControls(){
		extraControls=document.createElement('div');

		extraControls.className='sc-extra';

		extraControls.style.display=state.moreControlsOpen?'flex':'none';


		previousPageButton=makeButton('Previous Page',()=>{
			stopAutoScroll();
			if(!clickPreviousPage())alert('Could not find the Previous Page control on this page.');
		});


		nextPageButton=makeButton('Next Page',()=>{
			stopAutoScroll();
			if(!clickNextPage())alert('Could not find the Next Page control on this page.');
		});


		reactionSortButton=makeButton('Sort By Reaction',()=>{
			stopAutoScroll();
			if(!clickReactionSort())alert('Could not find the Sort By Reaction control on this page.');
		});


		dateSortButton=makeButton('Sort By Date',()=>{
			stopAutoScroll();
			if(!clickDateSort())alert('Could not find the Sort By Date control on this page.');
		});
}

export function initPanelFooter(){
		extraControls.append(
			autoBox,
			previousPageButton,
			nextPageButton,
			reactionSortButton,
			dateSortButton
		);


		moreButton=makeButton(
			state.moreControlsOpen?'Hide More Controls':'More Controls',
			()=>{
				state.moreControlsOpen=!state.moreControlsOpen;
				GM_setValue('moreControlsOpen',state.moreControlsOpen);

				extraControls.style.display=state.moreControlsOpen?'flex':'none';

				moreButton.textContent=state.mobileMode
					?(state.moreControlsOpen?'-':'+')
					:(state.moreControlsOpen?'Hide More Controls':'More Controls');

				state.mobileMode?fitMobilePanel():fitDesktopPanel();
			}
		);


		scrollTopButton=makeButton('Scroll To Top',()=>{
			stopAutoScroll();
			scrollTo({top:0,behavior:'smooth'});
		});


		scrollBottomButton=makeButton('Scroll To Bottom',()=>{
			stopAutoScroll();
			scrollTo({top:document.body.scrollHeight,behavior:'smooth'});
		});


		mostRecentPostButton=makeButton('Most Recent Post',runMostRecentPost);
}
