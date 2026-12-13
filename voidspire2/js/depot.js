'use strict';
/* =========================================================
   DEPOT por ciudad (como Tibia): cofre personal en el banco de cada ciudad. Lo guardado NO se pierde al morir.
   Cada ciudad tiene el suyo: para sacar algo hay que ir a esa ciudad. El oro del banco sigue siendo uno solo.
   hero.depot = {ciudad:{id:n}, escarcha:{}, khet:{}}
   ========================================================= */
const DEPOT=(()=>{
const CAP=1000;
const TOWN_OF={'Tesorero Aldric':'ciudad','Tesorera Wyn':'escarcha','Tesorero Amun':'khet','Tesorero Hakim':'ankra','Tesorera Mara':'pantano','Tesorero Elarion':'bosque','Tesorero Marino':'brisa','Tesorera Nalani':'palma','Tesorero Jamal':'darashia','Tesorero Durgan':'montana'};
const TN={ciudad:'Ciudad de OnlyCrash',escarcha:'Aldea Escarcha',khet:'Oasis de Khet'};
let force=null;
const town=()=>force||(typeof npcUI!=='undefined'&&npcUI&&TOWN_OF[npcUI.n.n])||'ciudad';
const D=t=>{const d=hero.depot||(hero.depot={});return d[t]||(d[t]={})};
const tot=t=>Object.values(D(t)).reduce((a,b)=>a+b,0);
function dep(id,n){const t=town();if(!stashIds().includes(id))return;const c=itemCount(id);
  n=n==='all'?c:Math.min(+n||1,c);n=Math.min(n,CAP-tot(t));
  if(n>0){addItem(id,-n);D(t)[id]=(D(t)[id]||0)+n;try{saveGame()}catch(e){}}else if(tot(t)>=CAP)toast('El depot está lleno',1500)}
function wd(id,n){const t=town(),d=D(t);if(!d[id])return;n=n==='all'?d[id]:Math.min(+n||1,d[id]);
  if(n>0){d[id]-=n;if(d[id]<=0)delete d[id];addItem(id,n);try{saveGame()}catch(e){}}}
function depAll(){const t=town();let moved=0;stashIds().forEach(id=>{const c=itemCount(id);if(c>0&&!(typeof POTS!=='undefined'&&POTS[id])){const n=Math.min(c,CAP-tot(t));if(n>0){addItem(id,-n);D(t)[id]=(D(t)[id]||0)+n;moved+=n}}});
  if(moved){toast('📦 Guardaste '+moved+' materiales (las pociones se quedan contigo)',2200);try{saveGame()}catch(e){}}else toast('No hay materiales que guardar',1400)}
const row=(k,n,act)=>{const i=stashInfo(k);return '<div class="row"><span class="nm">'+i.ic+' '+i.n+' ×'+n+'</span><button class="sb" data-a="'+act+':'+k+':1">×1</button><button class="sb" data-a="'+act+':'+k+':10">×10</button><button class="sb go" data-a="'+act+':'+k+':all">Todo</button></div>'};
function html(){const t=town(),d=D(t),n=tot(t);
  let h='<div class="note">📦 <b>Depot de '+TN[t]+'</b> ('+n+' / '+CAP+'). Lo que guardes aquí <b>no se pierde si mueres</b>, pero solo lo recoges en esta ciudad. Cada ciudad tiene su propio depot.</div>';
  const inv=stashIds().filter(k=>itemCount(k)>0);
  h+='<h4>En tu mochila</h4>'+(inv.length?'<div style="text-align:right;margin-bottom:4px"><button class="sb go" data-a="ddepall">Guardar todos los materiales</button></div>'+inv.map(k=>row(k,itemCount(k),'ddep')).join(''):'<div class="note">No llevas nada que guardar.</div>');
  const box=Object.keys(d).filter(k=>d[k]>0);
  h+='<h4>En el depot</h4>'+(box.length?box.map(k=>row(k,d[k],'dwd')).join(''):'<div class="note">Está vacío.</div>');
  const others=Object.keys(TN).filter(x=>x!==t&&tot(x)>0);
  if(others.length)h+='<div class="note">También tienes cosas en: '+others.map(x=>TN[x]+' ('+tot(x)+')').join(', ')+'.</div>';
  return h}
return {html,dep,wd,depAll,setTown:t=>{force=t||null},D,tot};
})();
