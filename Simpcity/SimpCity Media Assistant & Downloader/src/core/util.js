
	export const $=(s,root=document)=>root.querySelector(s);
	export const $$=(s,root=document)=>[...root.querySelectorAll(s)];
	export const clamp=(v,min,max)=>Math.min(Math.max(v,min),max);
	export const num=v=>{const n=parseFloat(v);return Number.isFinite(n)?n:0};	export const isThreadPage=()=>/^\/threads\//i.test(location.pathname)&&!/^\/watched\/threads(?:\/|$)/i.test(location.pathname);
	export const viewportWidth=()=>Math.max(230,innerWidth-28);
	export const viewportHeight=()=>Math.max(150,innerHeight-28);