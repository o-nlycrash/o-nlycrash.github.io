// Menu del boton derecho (computadora): en vez de las opciones del navegador salen las del juego, segun lo que tengas debajo del raton.
import {ficha} from './fichaobj.js'; import {listas} from './elementos.js'; import {OBJ} from './depot.js';
const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e}; let M,tipo='mouse';
export const cierraMenu=()=>{if(M)M.hidden=true};
export function menu(x,y,tit,sub,L){ if(!L.length)return cierraMenu(); $('tip').hidden=true; M.replaceChildren(); if(tit)M.append(el('h2','',tit)); if(sub)M.append(el('p','',sub));
  for(const[t,f,no,mal]of L){const b=el('button',mal?'mal':'',t);b.type='button';b.setAttribute('role','menuitem');b.disabled=!!no;b.onclick=()=>{cierraMenu();f()};M.append(b)}
  M.hidden=false; M.style.left=Math.max(6,x+M.offsetWidth+8>innerWidth?x-M.offsetWidth-2:x+2)+'px'; M.style.top=Math.max(6,Math.min(innerHeight-M.offsetHeight-6,y+2))+'px' }
// las mismas opciones que salen al tocar un objeto, pero junto al raton
function deCasilla(b,x,y){ const k=b.dataset.k; if(!OBJ[k])return false; let Q=null; const n=+b.dataset.n||1,m=+b.dataset.m||0,ver=['Ver detalles',()=>ficha.abre(k,m,n,Q&&Q[3]||[])];
  if(b.closest('#botg'))return menu(x,y,OBJ[k].n+(n>1?' ×'+n.toLocaleString('es'):''),'',[['Tomar',()=>b.click()],ver]),true;
  if(b.onclick&&b.dataset.toca){const a=ficha.abre;ficha.abre=(...q)=>{Q=q};try{b.onclick()}finally{ficha.abre=a}} if(!Q)Q=[k,m,n,[]];
  menu(x,y,OBJ[k].n+(m?' +'+m:'')+(n>1?' ×'+n.toLocaleString('es'):''),'',[...(Q[3]||[]).map(q=>[q[0],q[1],q[2]]),ver]); return true }
export function arrancaMenu(C){ M=el('div');M.id='cder';M.hidden=true;M.setAttribute('role','menu');document.body.append(M);
  addEventListener('pointerdown',e=>{tipo=e.pointerType;if(!M.hidden&&!M.contains(e.target))cierraMenu()},true); addEventListener('blur',cierraMenu); addEventListener('wheel',cierraMenu,{passive:true}); addEventListener('resize',cierraMenu);
  addEventListener('keydown',e=>{if(M.hidden)return;cierraMenu();if(e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation()}},true);
  addEventListener('contextmenu',e=>{ const t=e.target; if(t.closest&&t.closest('input,textarea,[contenteditable]'))return; /* al escribir si hace falta copiar y pegar */ e.preventDefault(); if((e.pointerType||tipo)==='touch'||tipo!=='mouse'||!t.closest||M.contains(t))return; cierraMenu();
    const x=e.clientX,y=e.clientY; if(t.id==='c')return C.suelo(e,x,y); const b=t.closest('[data-k]'); if(b&&!ficha.abierta&&deCasilla(b,x,y))return; const h=t.closest('#barra button'); if(h)C.hueco(h,x,y) }) }
export const debilA=D=>{const q=listas(D);return q.mas.length?'Débil a '+q.mas.slice(0,2).map(k=>q.f(k).toLowerCase()).join(' y '):''};
