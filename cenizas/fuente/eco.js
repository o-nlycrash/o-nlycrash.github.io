// El oro, los objetos y la experiencia de quien juega con cuenta los lleva el servidor. Aqui se le pide cada cosa y se copia lo que responde.
// Con invitado no pasa nada de esto: todo sigue en este dispositivo.
export const cta=!!(globalThis.CZ&&!CZ.inv&&CZ.red), SINR='Sin conexión con el servidor. Se arregla solo en un momento.'; let man=null,seq=0,on=false,buf={},prim=true; const P={},FIN=[];
export const listo=()=>!cta||on, activa=()=>cta&&on, primera=()=>prim;
export const parte=(k,pon,ver)=>{P[k]={pon,ver}}, alFinal=f=>FIN.push(f), conMandar=f=>{man=f};
export const ec=(o,a={})=>{ if(!cta||!on)return false; man({t:'ac',q:++seq,o,a}); return true };
// pide algo que decide el servidor (suerte): no se adelanta nada en pantalla. f(resultado, error)
const ESPE=new Map(); export const pide=(o,a,f)=>{ if(!ec(o,a))return false; ESPE.set(seq,f); return true };
export const resuelve=d=>{ const f=d.q!==undefined&&ESPE.get(d.q); if(!f)return false; ESPE.delete(d.q); f(d.r,d.m); return true };
function vierte(){ const S=buf; buf={}; let h=0; for(const k in S)if(P[k]){ if(globalThis.DERIVA&&P[k].ver&&!prim){const a=JSON.stringify(P[k].ver()),b=JSON.stringify(S[k]);if(a!==b)DERIVA.push([k,a,b])} P[k].pon(S[k],prim);h=1 } if(h)for(const f of FIN)f(S,prim); prim=false }
// d: {S: partes que cambiaron, u o q: hasta que pedido van incluidas}. Mientras falte la respuesta de algo mas nuevo, espera
export function llega(d){ if(!d.S&&d.q===undefined)return; if(d.S)Object.assign(buf,d.S); if((d.q??d.u??0)>=seq)vierte() }
export function abre(S){ on=true;seq=0;buf={...S};vierte() } export function corta(){ on=false;buf={};ESPE.clear() }
