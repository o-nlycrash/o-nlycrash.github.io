/* =========================================================
   FOSA DE ALMAS · arena de olas. Las criaturas sueltan (poco) un Núcleo de alma de su especie.
   Un núcleo se gasta en el Portal de la Fosa (sacerdote → Portales): te lleva a un claro fuera de la ciudad
   y enfrentas 4 olas de esa criatura reforzada + una final enorme. Si ganas, Maestría permanente: +10% de XP contra ella.
   Datos en hero.pass.x.sc (núcleos) y hero.pass.x.ms (maestrías).
   ========================================================= */
const FOSA=(function(){
  const X=()=>{hero.pass=hero.pass||{pts:0,done:[],prem:0};const x=hero.pass.x=hero.pass.x||{w:null,bt:{},cs:0,ch:{own:[]}};x.sc=x.sc||{};x.ms=x.ms||{};return x};
  const DROP=.012,MINLV=10,LIM=240000;let run=null;
  const inCity=(x,y)=>{const L=LV;return !!(L&&L.noSpawn&&L.noSpawn.some(r=>x>r[0]&&x<r[1]&&y>r[2]&&y<r[3]))};
  const elig=id=>{const m=MOBS[id];return !!m&&!m.boss&&!m.pl&&!m.noq&&m.lv&&m.lv[0]>=MINLV};
  const cores=()=>{const x=X();return Object.keys(x.sc).filter(k=>x.sc[k]>0&&MOBS[k])};
  const nCores=()=>cores().reduce((a,k)=>a+X().sc[k],0);
  const mastery=id=>!!X().ms[id];
  function spot(tp){const L=LV;for(let i=0;i<400;i++){const a=Math.random()*6.283,r=(12+Math.random()*24)*TS,x=tp.x+Math.cos(a)*r,y=tp.y+Math.sin(a)*r;if(!blocked(L,x,y)&&!inCity(x,y))return[x,y]}return null}
  function canStart(id){if(run)return 'Ya estás en la Fosa';if(!LV||LV.id!=='sur')return 'Solo se entra desde el continente';if(hero.skull)return 'No con calavera';if(T0-(hero.lastHit||-99)<6)return 'No en pleno combate';if(!(X().sc[id]>0))return 'No tienes ese núcleo';if(!elig(id))return 'Criatura no válida';return ''}
  function start(id,tp){const why=canStart(id);if(why){toast('🕳 '+why,2200);return false}
    const p=spot(tp);if(!p){toast('🕳 No hay espacio, prueba en otra ciudad',2200);return false}
    const x=X();x.sc[id]--;if(x.sc[id]<=0)delete x.sc[id];
    run={id,tp:{x:tp.x,y:tp.y},c:p,w:0,t:Date.now(),mobs:[],end:0};hero.x=p[0];hero.y=p[1];hero.target=null;
    toast('🕳 Fosa de Almas: '+MOBS[id].n+' · 4 olas y una final. ¡Aguanta!',4500);wave();try{saveGame()}catch(e){}return true}
  function wave(){const r=run,L=LV,m=MOBS[r.id],last=r.w===4,n=last?1:3+r.w,mid=Math.round((m.lv[0]+m.lv[1])/2);r.mobs=[];
    for(let i=0;i<n;i++){const a=Math.random()*6.283,d=rnd(90,150),px=r.c[0]+Math.cos(a)*d,py=r.c[1]+Math.sin(a)*d,before=wild.length;
      spawnOne(L,{x0:px-4,x1:px+4,y0:py-4,y1:py+4,lv:m.lv},m,px,py,null);if(wild.length===before)continue;const b=wild[wild.length-1];b.fosa=1;b.aggro=1;
      b.max=b.hp=Math.round(b.max*(last?6.35:1.3+.25*r.w));if(last){b.fosaN='💀 Alma de '+m.n}r.mobs.push(b)}
    if(!r.mobs.length){r.fail=(r.fail|0)+1;if(r.fail>8)end(false);return}r.fail=0;
    r.w++;if(r.w<=4&&!last)toast('🕳 Ola '+r.w+' de 4',2000);else toast('💀 ¡Ola final!',3000)}
  function clean(){for(let i=wild.length-1;i>=0;i--)if(wild[i].fosa){if(hero.target===wild[i])hero.target=null;wild.splice(i,1)}}
  function end(win){const r=run;if(!r)return;run=null;clean();
    const L=LV,m=MOBS[r.id];hero.x=r.tp.x;hero.y=r.tp.y+TS;hero.target=null;
    if(!win){toast('🕳 La Fosa te devolvió al templo. El núcleo se consumió.',3500);return}
    const mid=Math.round((m.lv[0]+m.lv[1])/2),lvX=Math.min(hero.lv,Math.max(5,mid)),xp=Math.round(.3*xpNeed(lvX)/100)*100,gold=Math.round(mid*mid*2.4/100)*100,first=!X().ms[r.id];
    addXp(xp);hero.gold+=gold;if(typeof COS!=='undefined')COS.pts(first?12:6);X().ms[r.id]=1;
    toast('🏆 ¡Fosa superada! +'+money(xp)+' XP · +'+gp(gold)+' <i class="cn"></i>'+(first?' · 🧠 Maestría: +10% XP contra '+m.n:''),6000);try{saveGame()}catch(e){}}
  function tick(){try{const r=run;if(!r)return;if(hero.hp<=0||LV.id!=='sur'){run=null;clean();return}
    if(Date.now()-r.t>LIM){end(false);return}
    const left=r.mobs.filter(b=>b.hp>0&&wild.includes(b)).length;if(!left){if(r.w>=5&&r.mobs.length)end(true);else wave()}}catch(e){}}
  setInterval(tick,300);
  (function(){const o=window.killMob;if(typeof o==='function')window.killMob=function(b){const r=o.apply(this,arguments);try{if(b&&b.mob&&!b.fosa&&!b.raidBoss&&!b.ev&&elig(b.mob)&&hero.lv>=MINLV&&Math.random()<DROP){const x=X();x.sc[b.mob]=(x.sc[b.mob]|0)+1;toast('💠 Núcleo de alma: '+MOBS[b.mob].n,2600)}}catch(e){}return r}})();
  function html(tp,townKey){const x=X(),ks=cores();let h='<h4>🕳 Fosa de Almas</h4><div class="note">Las criaturas sueltan a veces un <b>Núcleo de alma</b>. Gástalo aquí para enfrentar 4 olas de esa criatura reforzada y una final enorme. Si ganas, ganas <b>Maestría</b>: +10% de XP contra ella para siempre. No se puede repetir la maestría, pero cada victoria da premio.</div>';
    h+=ks.length?ks.map(k=>'<div class="row"><span class="nm">💠 '+MOBS[k].n+' ×'+x.sc[k]+'<span class="sub">Nv '+MOBS[k].lv[0]+'–'+MOBS[k].lv[1]+(x.ms[k]?' · 🧠 maestría':'')+'</span></span><button class="sb go" data-a="fosa:'+k+':'+townKey+'">Entrar</button></div>').join(''):'<div class="note">Aún no tienes núcleos (desde el Nv '+MINLV+').</div>';
    const ms=Object.keys(x.ms).filter(k=>MOBS[k]);if(ms.length)h+='<div class="note">🧠 Maestrías: '+ms.map(k=>MOBS[k].n).join(', ')+'</div>';return h}
  return{canStart,html,start,tick,mastery,cores,nCores,get run(){return run},X}
})();
