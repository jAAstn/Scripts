import { state } from './state.js';


	GM_registerMenuCommand('Reset SimpCity Media Assistant',async()=>{
		if(!confirm('Reset all SimpCity Media Assistant settings to a brand-new-install state and reload the page?'))return;
		state.resettingAllSettings=true;
		const livePanel=document.getElementById('sc-controls');
		if(livePanel){livePanel.style.pointerEvents='none';livePanel.style.display='none';}

		// Delete every value owned by this userscript and wait for asynchronous
		// Tampermonkey storage operations before reloading. Explicitly include the
		// panel keys in case a manager returns an incomplete key list.
		const keys=new Set(['panel_sc-controls','scma_panel_defaults_v1']);
		try{
			const storedKeys=await Promise.resolve(GM_listValues());
			if(Array.isArray(storedKeys))storedKeys.forEach(key=>keys.add(key));
		}catch(error){console.warn('[SimpCity Media Assistant] Could not list all stored settings:',error);}
		for(const key of keys){
			try{await Promise.resolve(GM_deleteValue(key));}
			catch(error){console.warn('[SimpCity Media Assistant] Could not delete setting '+key+':',error);}
		}

		// Remove only this script's mirrored values; leave SimpCity's own site data intact.
		const clearScriptStorage=storage=>{
			try{
				const remove=[];
				for(let i=0;i<storage.length;i++){
					const key=storage.key(i);
					if(key&&(/^(?:scma_|panel[_-]sc-controls$)/i.test(key)))remove.push(key);
				}
				remove.forEach(key=>storage.removeItem(key));
			}catch(error){console.warn('[SimpCity Media Assistant] Could not clear mirrored script settings:',error);}
		};
		clearScriptStorage(localStorage);
		clearScriptStorage(sessionStorage);
		location.reload();
	});