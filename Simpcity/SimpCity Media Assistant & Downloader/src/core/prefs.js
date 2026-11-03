import { state } from './state.js';
import { num } from './util.js';


	export const PANEL_STORAGE_KEY='panel_sc-controls';
	export const PANEL_LOCAL_STORAGE_KEY='scma_panel_sc-controls_v1';

	export const readSavedPanel=()=>{
		let gmState=null;
		let localState=null;
		try{
			const value=GM_getValue(PANEL_STORAGE_KEY,null);
			if(value&&typeof value==='object'&&!Array.isArray(value))gmState=value;
		}catch{}
		try{
			const raw=localStorage.getItem(PANEL_LOCAL_STORAGE_KEY);
			if(raw){
				const value=JSON.parse(raw);
				if(value&&typeof value==='object'&&!Array.isArray(value))localState=value;
			}
		}catch{}
		if(gmState&&localState){
			return Number(localState.savedAt||0)>Number(gmState.savedAt||0)?localState:gmState;
		}
		return gmState||localState||{};
	};
	const PANEL_DEFAULTS_KEY='scma_panel_defaults_v1';
	const PANEL_DEFAULTS_LOCAL_KEY='scma_panel_defaults_v1';
	const DEFAULT_PANEL_SETTINGS={left:'14px',top:'120px',width:'360px',height:'430px',mobileMode:false,moreControlsOpen:false};
	const normalizePanelDefaults=value=>{
		const source=value&&typeof value==='object'&&!Array.isArray(value)?value:{};
		const px=(candidate,fallback,min=0)=>{
			const parsed=num(candidate);
			return Number.isFinite(parsed)&&parsed>=min?Math.round(parsed)+'px':fallback;
		};
		return {
			left:px(source.left,DEFAULT_PANEL_SETTINGS.left),
			top:px(source.top,DEFAULT_PANEL_SETTINGS.top),
			width:px(source.width,DEFAULT_PANEL_SETTINGS.width,230),
			height:px(source.height,DEFAULT_PANEL_SETTINGS.height,150),
			mobileMode:false,
			moreControlsOpen:!!source.moreControlsOpen,
			savedAt:Number(source.savedAt)||0
		};
	};
	export const getCurrentPanelDefaults=panelElement=>{
		if(!(panelElement instanceof Element))throw new Error('The control panel is not available.');
		const rect=panelElement.getBoundingClientRect();
		if(rect.width<1||rect.height<1)throw new Error('The control panel must be visible before saving its default settings.');
		return normalizePanelDefaults({
			left:Math.round(rect.left)+'px',top:Math.round(rect.top)+'px',
			width:Math.round(rect.width)+'px',height:Math.round(rect.height)+'px',
			mobileMode:false,moreControlsOpen:!!state.moreControlsOpen
		});
	};
	export const readPanelDefaults=()=>{
		let gmState=null,localState=null;
		try{const value=GM_getValue(PANEL_DEFAULTS_KEY,null);if(value&&typeof value==='object'&&!Array.isArray(value))gmState=value;}catch{}
		try{const raw=localStorage.getItem(PANEL_DEFAULTS_LOCAL_KEY);if(raw){const value=JSON.parse(raw);if(value&&typeof value==='object'&&!Array.isArray(value))localState=value;}}catch{}
		const selected=gmState&&localState?(Number(localState.savedAt||0)>Number(gmState.savedAt||0)?localState:gmState):(gmState||localState);
		return selected?normalizePanelDefaults(selected):{...DEFAULT_PANEL_SETTINGS,savedAt:0};
	};
	export const writePanelDefaults=value=>{
		const snapshot={...normalizePanelDefaults(value),mobileMode:false,savedAt:Date.now()};
		try{GM_setValue(PANEL_DEFAULTS_KEY,snapshot);}catch(error){console.warn('[SimpCity Media Assistant] Could not save default panel settings to userscript storage:',error);}
		try{localStorage.setItem(PANEL_DEFAULTS_LOCAL_KEY,JSON.stringify(snapshot));}catch(error){console.warn('[SimpCity Media Assistant] Could not save default panel settings to local storage:',error);}
		return snapshot;
	};