/* =========================================================
   AYUDANTES (hirelings) · contrata ayudantes por una semana (panel 🎟 → 🧑‍🍳 Ayudantes). Desde el nivel 20.
   Comerciante: vende tus materiales desde donde estés. Cocinero: te sirve un pastel (llena hambre) cada 5 min.
   Banquero: deposita o retira tu oro desde donde estés. No funcionan en combate; el banquero no atiende con calavera.
   Cada contrato dura 7 días reales y se puede renovar hasta 28. Guarda en hero.pass.x.hi = {id:expira}.
   ========================================================= */
const HIRE=(function(){
  const MINLV=20,WEEK=7*864e5,CAP=28*864e5,CD=300000;
  const DEF={merc:{n:'Comerciante',ic:'🧰',d:'vende todos tus materiales al precio de la tienda, esté donde esté'},cook:{n:'Cocinero',ic:'🍖',d:'te sirve un pastel de la casa (comida) cada 5 min'},banq:{n:'Banquero',ic:'🏦',d:'deposita o retira tu oro desde donde estés'}};
  const X=()=>{hero.pass=hero.pass||{pts:0,done:[],prem:0};const x=hero.pass.x=hero.pass.x||{w:null,bt:{},cs:0,ch:{own:[]}};x.hi=x.hi||{};return x.hi};
  const cost=id=>Math.round((id==='banq'?1.2:id==='cook'?.9:1.5)*Math.max(20,hero.lv)*Math.max(20,hero.lv)/100+5)*100;
  const left=id=>Math.max(0,(X()[id]||0)-Date.now());
  const days=id=>Math.ceil(left(id)/864e5);
  let cookT=0;
  function hire(id){if(!DEF[id])return;if(hero.lv<MINLV){toast('Los ayudantes se contratan desde el nivel '+MINLV,2200);return}const c=cost(id);if(left(id)+WEEK>CAP){toast('Ya tienes el contrato al máximo (28 días)',2200);return}if(hero.gold<c){toast('Necesitas '+gp(c),2200);return}
    hero.gold-=c;X()[id]=Math.max(Date.now(),X()[id]||0)+WEEK;toast('🧑‍🍳 Contrataste a tu '+DEF[id].n.toLowerCase()+' por 7 días',2800);try{saveGame()}catch(e){}}
  const busy=()=>hero.hp<=0||hero.combatT>0;
  function use(id,arg){if(left(id)<=0)return;if(busy()){toast('No pueden atenderte en combate',1800);return}
    if(id==='merc'){let g=0;Object.keys(MATS).forEach(m=>{const c=itemCount(m);if(c>0){g+=c*itemSell(m);addItem(m,-c)}});if(!g){toast('No tienes materiales para vender',1800);return}hero.gold+=g;toast('🧰 Tu comerciante vendió todo por '+gp(g)+' <i class="cn"></i>',2400)}
    else if(id==='cook'){if(Date.now()<cookT){toast('🍖 El cocinero está preparando otro pastel ('+Math.ceil((cookT-Date.now())/1000)+' s)',2000);return}if((hero.food||0)>=FOOD_MAX-50){toast('Ya estás lleno',1800);return}const f=FOODS.find(q=>q.id==='pastel')||FOODS[FOODS.length-1];hero.food=Math.min(FOOD_MAX,(hero.food||0)+f.t);cookT=Date.now()+CD;toast(f.ic+' Tu cocinero te sirvió un '+f.n.toLowerCase(),2200)}
    else if(id==='banq'){if(hero.skull){toast('El banquero no atiende con calavera',2000);return}if(arg==='dep'){const v=Math.floor(hero.gold);if(v>0){hero.gold-=v;hero.bank+=v;toast('🏦 Depositaste '+gp(v)+' <i class="cn"></i>',2000)}}else{const v=Math.floor(hero.bank);if(v>0){hero.bank-=v;hero.gold+=v;toast('🏦 Retiraste '+gp(v)+' <i class="cn"></i>',2000)}}}
    try{saveGame()}catch(e){}}
  function html(){let o='<div class="note">🧑‍🍳 Contrata ayudantes por <b>7 días reales</b> (hasta 28 si renuevas). Desde el nivel '+MINLV+'. No te atienden en combate.</div>';
    Object.keys(DEF).forEach(id=>{const D=DEF[id],l=left(id),on=l>0;o+='<div class="row" style="margin:5px 0;padding:6px;border-radius:12px;background:rgba(255,255,255,.05)"><b>'+D.ic+' '+D.n+'</b>'+(on?' · <span class="sub">'+days(id)+' día(s)</span>':'')+'<br><span style="font-size:12px">'+D.d+'</span><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:5px">'
      +(on?(id==='banq'?'<button class="sb go" data-a="hi:u:banq_dep">Depositar todo</button><button class="sb go" data-a="hi:u:banq_ret">Retirar todo</button>':'<button class="sb go" data-a="hi:u:'+id+'">'+(id==='merc'?'Vender materiales':'Pedir pastel')+'</button>'):'')
      +'<button class="sb'+(hero.gold>=cost(id)&&hero.lv>=MINLV?' go':'')+'" data-a="hi:h:'+id+'">'+(on?'Renovar 7 días':'Contratar 7 días')+' · '+gp(cost(id))+'</button></div></div>'});return o}
  function act(a,b){if(a==='h')hire(b);else if(a==='u'){const[id,arg]=String(b).split('_');use(id,arg)}}
  return{html,act,hire,use,left,cost}
})();
