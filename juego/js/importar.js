/* Traer el progreso del juego anterior (Ciudad OnlyCrash clásica).
   - SOLO LEE tu perfil viejo (players/<tu uid>, con la misma cuenta de Google); no escribe ni borra nada del juego viejo.
   - Una sola vez por personaje (hero.imp). Da oro y un reconocimiento de Fundador según lo que tenías; nada que dé poder de combate. */
const IMP=(function(){
  const gv=(o,k,d)=>o&&o[k]!==undefined?o[k]:d;
  const CENT={tl_cel:299,pase1:499,pase1p:999,pase1s:499,apoyo:199,dragon:699,starter:199,casa_xl:599,taller:499,dlc_noche:799,dlc_noche_p:599,vip:499,tr_vip:0};
  function calc(p){const rpg=p.rpg||{},lvl=Math.max(1,Math.min(60,rpg.lvl|0||1)),pr=p.prem,prem=Array.isArray(pr)?pr.filter(k=>typeof k==='string').map(k=>k.replace(/_\d{10,}$/,'')):(pr&&typeof pr==='object'?Object.keys(pr).filter(k=>pr[k]):[]);
    const comp=prem.filter(k=>k.startsWith('cp_')).length,usd=prem.reduce((a,k)=>a+(CENT[k]||(k.startsWith('cp_')?999:0)),0)/100;
    const pay=prem.length>0||(+p.paid>0)||p.comprador===true,benef=prem.includes('apoyo')||p.benefactor===true||!!p.muro;
    const gold=Math.min(5000,lvl*80)+(pay?Math.min(6000,1000*prem.length+500*comp):0); // simbólico: el valor real de las compras se paga con cosméticos de Fundador (hero.valorCompras)
    return{lvl,prem,pay,benef,usd,gold}}
  async function run(){const b=document.getElementById('impMsg');const say=t=>{if(b)b.textContent=t;else toast(t,3500)};
    if(hero.imp)return say('Ya trajiste tu progreso antes.');
    if(!window.CLOUD||!CLOUD.user)return say('Primero conecta tu cuenta de Google (☁) con la misma del juego anterior.');
    say('Buscando tu progreso…');const p=await CLOUD.oldProfile();
    if(!p)return say('No encontré progreso del juego anterior en esta cuenta.');
    const c=calc(p);if(!confirm('Encontré tu perfil del juego anterior (nivel '+c.lvl+(c.pay?', con compras':'')+').\nTe doy 🪙 '+c.gold.toLocaleString('es')+' de oro'+(c.pay?' y el título de Fundador'+(c.benef?' y Benefactor':''):'')+'. Solo se puede hacer una vez. Tu progreso viejo NO se borra. ¿Continuar?'))return say('Cancelado.');
    hero.gold+=c.gold;hero.imp={t:Date.now(),lvl:c.lvl,pay:c.pay?1:0,n:c.prem.length,usd:c.usd};if(c.pay)hero.fundador=1;if(c.benef)hero.benefactor=1;if(c.pay&&typeof COS!=='undefined')COS.grantFounder(c.benef,c.prem.some(k=>/^pase1/.test(k)));if(c.usd>0)hero.valorCompras=c.usd;
    try{saveGame()}catch(e){}say('✅ Listo: +'+c.gold.toLocaleString('es')+' de oro'+(c.pay?' · Fundador':''));toast('🎁 Progreso anterior traído: +'+c.gold.toLocaleString('es')+' 🪙',4000)}
  const p=document.getElementById('pSet');if(p){const h=document.createElement('div');
    h.innerHTML='<h4>Juego anterior</h4><button id="sImp" style="padding:9px;font-size:13px;width:100%">🎁 Traer mi progreso del juego anterior</button><div id="impMsg" class="note" style="font-size:11px;margin-top:4px"></div>';p.appendChild(h);h.querySelector('#sImp').onclick=run}
  return{run,calc}})();
