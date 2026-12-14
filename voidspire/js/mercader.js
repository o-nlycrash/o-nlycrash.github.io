/* =========================================================
   MERCADER ERRANTE · tienda semanal (panel 🎟 → 🛒 Mercader). Cambia cada lunes (hora del Este de EE.UU.).
   4 ofertas: lote de pociones con descuento, Elixir de Saber (+25% XP), Elixir de Poder (+15% daño) y un cofre de materiales.
   Cada oferta se compra una vez por semana. Los elixires duran 30 min de combate. Guarda en hero.pass.x.mer.
   ========================================================= */
const MER=(function(){
  const dayET=()=>Math.floor((Date.now()-5*36e5)/864e5),weekId=()=>Math.floor((dayET()+3)/7),daysLeft=()=>7-((dayET()+3)%7);
  const X=()=>{hero.pass=hero.pass||{pts:0,done:[],prem:0};const x=hero.pass.x=hero.pass.x||{w:null,bt:{},cs:0,ch:{own:[]}};const m=x.mer=x.mer||{w:0,b:[],xp:0,dm:0};if(m.w!==weekId()){m.w=weekId();m.b=[]}return m};
  const MINLV=10,ELX=1800;
  const rng=s=>()=>{s=(s*1664525+1013904223)>>>0;return s/4294967296};
  /* los 3 materiales del cofre cambian cada semana (iguales para todos) */
  const chest=()=>{const r=rng(weekId()*7919+13),ids=Object.keys(MATS).filter(id=>MATS[id].p>=10&&MATS[id].p<=70),o=[];while(o.length<3&&ids.length)o.push(ids.splice((r()*ids.length)|0,1)[0]);return o};
  const bestPot=k=>{let b=null;Object.keys(POTS).forEach(id=>{const p=POTS[id];if(p.k===k&&p.req<=hero.lv&&(!b||p.req>POTS[b].req))b=id});return b};
  const offers=()=>{const L=Math.max(MINLV,hero.lv),hp=bestPot('hp'),mp=bestPot('mp'),cs=chest();return[
    {id:'pot',ic:'🧪',n:'Lote de pociones',d:'15 de '+(hp?POTS[hp].n:'vida')+' y 15 de '+(mp?POTS[mp].n:'maná')+' con 30% de descuento',p:Math.round(.7*15*((hp?POTS[hp].p:0)+(mp?POTS[mp].p:0))/100)*100||200},
    {id:'xp',ic:'📚',n:'Elixir de Saber',d:'+25% de XP al matar durante 30 min de combate',p:Math.round(L*L*2.2/100+8)*100},
    {id:'dm',ic:'💪',n:'Elixir de Poder',d:'+15% de daño durante 30 min de combate',p:Math.round(L*L*2.6/100+8)*100},
    {id:'mat',ic:'📦',n:'Cofre del mercader',d:'4 de cada: '+cs.map(id=>MATS[id].ic+' '+MATS[id].n).join(', '),p:Math.round(4*cs.reduce((a,id)=>a+MATS[id].p,0)*1.6/100)*100||300}]};
  function buy(id){if(hero.lv<MINLV){toast('El mercader atiende desde el nivel '+MINLV,2200);return}const m=X(),o=offers().find(q=>q.id===id);if(!o||m.b.includes(id))return;if(hero.gold<o.p){toast('Necesitas '+gp(o.p),2200);return}
    hero.gold-=o.p;m.b.push(id);
    if(id==='pot'){addItem(bestPot('hp'),15);addItem(bestPot('mp'),15)}
    else if(id==='xp')m.xp=Math.min(ELX*2,(m.xp||0)+ELX);
    else if(id==='dm')m.dm=Math.min(ELX*2,(m.dm||0)+ELX);
    else chest().forEach(k=>addItem(k,4));
    toast('🛒 Compraste: '+o.n,2600);try{saveGame()}catch(e){}}
  function html(){const m=X();let o='<div class="note">🛒 El mercader errante cambia su mercancía cada lunes (quedan '+daysLeft()+' día(s)). Cada oferta se compra <b>una vez por semana</b>. Desde el nivel '+MINLV+'.'+(m.xp>0?'<br>📚 Saber activo: '+Math.ceil(m.xp/60)+' min':'')+(m.dm>0?'<br>💪 Poder activo: '+Math.ceil(m.dm/60)+' min':'')+'</div>';
    offers().forEach(q=>{const got=m.b.includes(q.id),ok=hero.gold>=q.p&&hero.lv>=MINLV;o+='<div class="row" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:5px 0;padding:6px;border-radius:12px;background:rgba(255,255,255,.05);opacity:'+(got?.55:1)+'"><span><b>'+q.ic+' '+q.n+'</b><br><span style="font-size:12px">'+q.d+'</span></span>'+(got?'<span class="sub">✔ comprado</span>':'<button class="sb'+(ok?' go':'')+'" data-a="me:b:'+q.id+'">'+gp(q.p)+'</button>')+'</div>'});return o}
  function act(a,b){if(a==='b')buy(b)}
  const active=k=>{try{return X()[k]>0}catch(e){return false}};
  (function(){const o=window.hit;if(typeof o==='function')window.hit=function(b,mult,kb){if(b&&b.mob&&active('dm'))mult*=1.15;return o.call(this,b,mult,kb)}})();
  (function(){if(typeof TAREAS==='undefined')return;const o=TAREAS.kBonus;TAREAS.kBonus=function(id,type){let v=o.apply(this,arguments);if(type==='xp'&&active('xp'))v+=.25;return v}})();
  setInterval(()=>{try{if(typeof hero==='undefined'||hero.hp<=0||!(hero.combatT>0))return;const m=X();['xp','dm'].forEach(k=>{if(m[k]>0){m[k]-=1;if(m[k]<=0)toast('🛒 Se acabó tu elixir de '+(k==='xp'?'Saber':'Poder'),3000)}})}catch(e){}},1000);
  return{html,act,buy,offers,active}
})();
