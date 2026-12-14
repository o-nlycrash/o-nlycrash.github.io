/* =========================================================
   IMBUING · encantamientos temporales para tu arma y tu armadura (panel 🎟 → 🔮 Imbuing)
   Se pagan con oro, tienen 3 grados y duran 20 minutos de combate. Arma: robo de vida, robo de maná o daño extra.
   Armadura: menos daño recibido o regeneración en combate. Se guardan en hero.pass.x.im.
   ========================================================= */
const IMB=(function(){
  const DUR=1200,MINLV=15;
  const DEF={
    arma:{n:'Arma',ic:'⚔',o:{vamp:{n:'Sed de sangre',ic:'🩸',d:'recuperas vida igual a un % del daño que haces',v:[.05,.10,.15]},void:{n:'Vacío',ic:'🌀',d:'recuperas maná igual a un % del daño que haces',v:[.04,.08,.12]},strike:{n:'Golpe feroz',ic:'💢',d:'+% de daño con todos tus ataques',v:[.06,.12,.20]}}},
    arm:{n:'Armadura',ic:'🛡',o:{ward:{n:'Égida de piedra',ic:'🪨',d:'−% del daño que te hacen los monstruos',v:[.04,.08,.12]},regen:{n:'Savia viva',ic:'🌿',d:'cada 5 s en combate recuperas un % de tu vida máxima',v:[.01,.02,.035]}}}
  };
  const X=()=>{hero.pass=hero.pass||{pts:0,done:[],prem:0};const x=hero.pass.x=hero.pass.x||{w:null,bt:{},cs:0,ch:{own:[]}};x.im=x.im||{};return x.im};
  const cost=n=>Math.round(n*n*200*(1+hero.lv/10)/100)*100;
  const roman=['I','II','III'];
  const cur=slot=>{const i=X()[slot];return i&&i.t>0?i:null};
  const val=(slot,k)=>{const i=cur(slot);return i&&i.k===k?DEF[slot].o[k].v[i.n-1]:0};
  function apply(slot,k,n){if(hero.lv<MINLV){toast('Imbuing desde el nivel '+MINLV,2200);return}const o=DEF[slot]&&DEF[slot].o[k];if(!o||!(n>=1&&n<=3))return;const c=cost(n);if(hero.gold<c){toast('Necesitas '+gp(c),2200);return}
    const i=cur(slot);if(i&&i.k===k&&i.n>n){toast('Ya tienes un grado mayor activo',2200);return}
    hero.gold-=c;const x=X();x[slot]={k,n,t:(i&&i.k===k?i.t:0)+DUR>DUR*3?DUR*3:(i&&i.k===k?i.t:0)+DUR};toast('🔮 '+o.n+' '+roman[n-1]+' activo ('+Math.round(x[slot].t/60)+' min de combate)',3200);try{saveGame()}catch(e){}}
  function remove(slot){const x=X();delete x[slot]}
  function html(){let o='<div class="note">🔮 Encanta tu equipo con oro. Cada encantamiento dura <b>20 min de combate</b> (se acumulan hasta 60) y solo cuenta mientras peleas. Un encantamiento por ranura; elegir otro reemplaza el anterior. Desde el nivel '+MINLV+'.</div>';
    Object.keys(DEF).forEach(slot=>{const S=DEF[slot],i=cur(slot);o+='<div style="margin-top:10px"><b>'+S.ic+' '+S.n+'</b>'+(i?' · <span class="sub">'+S.o[i.k].ic+' '+S.o[i.k].n+' '+roman[i.n-1]+' · '+Math.ceil(i.t/60)+' min</span> <button class="sb" data-a="im:q:'+slot+'">Quitar</button>':'')+'</div>';
      Object.keys(S.o).forEach(k=>{const e=S.o[k];o+='<div class="row" style="margin:5px 0;padding:6px;border-radius:12px;background:rgba(255,255,255,.05)"><b>'+e.ic+' '+e.n+'</b><br><span style="font-size:12px">'+e.d+'</span><div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:5px">'+[1,2,3].map(n=>'<button class="sb'+(hero.gold>=cost(n)&&hero.lv>=MINLV?' go':'')+'" data-a="im:'+slot+':'+k+'_'+n+'">'+roman[n-1]+' · '+Math.round(e.v[n-1]*1000)/10+'% · '+gp(cost(n))+'</button>').join('')+'</div></div>'})});return o}
  function act(a,b){if(a==='q')remove(b);else{const[k,n]=String(b).split('_');apply(a,k,+n)}}
  /* efectos */
  (function(){const o=window.hit;if(typeof o==='function')window.hit=function(b,mult,kb){const st=val('arma','strike');if(st)mult*=1+st;const hp0=b&&b.mob?b.hp:0;const r=o.call(this,b,mult,kb);
      try{if(b&&b.mob&&hp0>b.hp&&hero.hp>0){const d=hp0-b.hp,v=val('arma','vamp'),m=val('arma','void');if(v)hero.hp=Math.min(hero.mhp,hero.hp+d*v);if(m)hero.mp=Math.min(hero.mmp,hero.mp+d*m)}}catch(e){}return r}})();
  (function(){const o=window.hurt;if(typeof o==='function')window.hurt=function(d,msg,src){const w=val('arm','ward');if(w&&d>0)d*=1-w;return o.call(this,d,msg,src)}})();
  setInterval(()=>{try{if(typeof hero==='undefined'||hero.hp<=0||!(hero.combatT>0))return;const x=X();['arma','arm'].forEach(s=>{if(x[s]&&x[s].t>0){x[s].t-=1;if(x[s].t<=0){toast('🔮 Se acabó el encantamiento de '+DEF[s].n.toLowerCase(),3000);delete x[s]}}})}catch(e){}},1000);
  setInterval(()=>{try{if(typeof hero==='undefined'||hero.hp<=0||!(hero.combatT>0))return;const r=val('arm','regen');if(r)hero.hp=Math.min(hero.mhp,hero.hp+hero.mhp*r)}catch(e){}},5000);
  return{html,act,apply,val,cost,DEF,cur}
})();
