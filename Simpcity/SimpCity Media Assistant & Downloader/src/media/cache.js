import { state } from '../core/state.js';



	export const rgCache=new Map();
	export const originalCache=new Map();

	try {
		const c=GM_getValue('goonboxOriginalUrlCache',{});
		if(c&&typeof c==='object'&&!Array.isArray(c)) state.persistedOriginalCache=c;
	} catch {}