/* =========================================================
   ECO DEL VACÍO (Echo Raids) · mientras cazas en el mapa principal, de vez en cuando aparece una esfera de luz cerca de ti
   (dura 3 min). Al entrar se abre una grieta con monstruos "influenciados" (más vida). Si limpias la grieta en 90 s ganas XP, oro y puntos del Pase.
   Prueba: ?echo=1 hace aparecer una enseguida.
   ========================================================= */
const ECHO=(function(){
  const FORCE=/[?&]echo=1/.test(location.search),EVERY=[10*6e4,16*6e4],LIFE=180000,FIGHT=90000;
  let sph=null,fight=null,nextAt=Date.now()+(FORCE?3000:rnd(EVERY[0],EVERY[1])),n=0;
  const okLv=()=>typeof LV!=='undefined'&&LV&&LV.id==='sur'&&hero.hp>0&&hero.lv>=12;
  const inCity=(x,y)=>{const L=LV;return !!(L&&L.noSpawn&&L.noSpawn.some(r=>x>r[0]&&x<r[1]&&y>r[2]&&y<r[3]))};
  function place(){const L=LV,near=(L.spawns||[]).filter(s=>{const cx=(s.x0+s.x1)/2,cy=(s.y0+s.y1)/2;const d=Math.hypot(cx-hero.x,cy-hero.y);return d>6*TS&&d<45*TS&&s.lv[1]>=hero.lv-25&&s.lv[0]<=hero.lv+10});
    if(!near.length)return false;const s=near[(Math.random()*near.length)|0];
    for(let i=0;i<30;i++){const x=rnd(s.x0,s.x1),y=rnd(s.y0,s.y1);if(!blocked(L,x,y)&&!inCity(x,y)&&Math.hypot(x-hero.x,y-hero.y)>5*TS){sph={x,y,sp:s,born:Date.now()};toast('✨ Una esfera de luz brilla cerca: ¡entra y cierra la grieta!',5000);return true}}return false}
  function open(){const L=LV,s=sph.sp,mid=Math.round((s.lv[0]+s.lv[1])/2);let k=0;sph=null;fight={t:Date.now(),mobs:[],lv:mid,x:hero.x,y:hero.y};
    for(let i=0;i<7;i++){const before=wild.length,m=pickMob(L,s),a=Math.random()*6.283,px=hero.x+Math.cos(a)*rnd(90,170),py=hero.y+Math.sin(a)*rnd(90,170);
      spawnOne(L,{x0:px-4,x1:px+4,y0:py-4,y1:py+4,lv:s.lv},m,px,py,null);if(wild.length===before)continue;const b=wild[wild.length-1];b.echo=n;b.max=b.hp=Math.round(b.max*1.5);b.aggro=1;fight.mobs.push(b);k++}
    if(!k){fight=null;return}toast('🌀 ¡Grieta abierta! Derrota a los '+k+' monstruos influenciados en 90 s.',5000)}
  function finish(win){const f=fight;fight=null;f.mobs.forEach(b=>{if(b.hp>0){const i=wild.indexOf(b);if(i>=0)wild.splice(i,1);if(hero.target===b)hero.target=null}});
    if(!win){toast('🌀 La grieta se cerró.',3000);return}
    const lvX=Math.min(hero.lv,Math.max(5,f.lv)),xp=Math.round(.12*xpNeed(lvX)/100)*100,gold=Math.round(f.lv*f.lv*1.6/100)*100;addXp(xp);hero.gold+=gold;if(typeof COS!=='undefined')COS.pts(6);
    toast('✨ ¡Grieta cerrada! +'+money(xp)+' XP · +'+gp(gold)+' <i class="cn"></i> · +6 pts del Pase',5000);try{saveGame()}catch(e){}}
  function tick(){try{if(!okLv()){return}
    const now=Date.now();
    if(fight){const left=fight.mobs.filter(b=>b.hp>0&&wild.includes(b)).length;if(!left)finish(true);else if(now-fight.t>FIGHT)finish(false);return}
    if(sph){if(now-sph.born>LIFE){sph=null;return}
      if(Math.hypot(sph.x-hero.x,sph.y-hero.y)<46)open();
      else if(typeof parts!=='undefined'&&Math.random()<.8){const t=now/1000;for(let i=0;i<2;i++)parts.push({x:sph.x+rnd(-10,10),y:sph.y-30+Math.sin(t*3)*6+rnd(-10,10),vx:rnd(-12,12),vy:-rnd(10,50),l:1.3,c:i?'#9fe6ff':'#ffffff',s:3,g:0,add:1,h:1,am:.9})}
      return}
    if(now>=nextAt){nextAt=now+rnd(EVERY[0],EVERY[1]);if(!(typeof RAID!=='undefined'&&RAID.cur())&&hero.combatT!==undefined)place()}
  }catch(e){}}
  setInterval(tick,300);
  return{tick,get sphere(){return sph},get fight(){return fight},place,open,finish}
})();
