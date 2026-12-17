const D=require('../js/rpgdata.js'),I=D.ITEMS;
const PACK=1.8;const rnd=(a,b)=>a+Math.random()*(b-a);
function bestWeapon(v,L){let b=null;for(const k in I){const d=I[k];if(d.t!=='arma'||d.lv>L)continue;if(d.voc&&!d.voc.includes(v))continue;if(!b||d.atk>I[b].atk)b=k}return I[b]}
const armOf=L=>L<5?0:L<14?4:L<26?12:L<40?22:30;
const shieldOf=(v,L)=>(v==='caballero'||v==='paladin')?(L<10?8:L<26?16:27):0;
function sim(v,hours,pol){const V=D.VOC[v];let L=1,xp=0,gold=0,t=0,deaths=0,pots=0,kills=0;const lv={};const sp=D.SPELLS[v];
 let hp=D.maxHp(v,L),mp=D.maxMp(v,L),cds={};const potHP=L=>L<12?'pocion_vida_p':L<30?'pocion_vida_m':'pocion_vida_g';
 while(t<hours*3600){
  const tier=L<7?0:L<16?1:L<32?2:3,pool=[];for(const id in D.MON){const m=D.MON[id];if(m.tier===tier)pool.push([id,m.w]);else if(m.tier===tier-1)pool.push([id,m.w*.5])}
  let tot=pool.reduce((a,x)=>a+x[1],0),r=Math.random()*tot,id=pool[0][0];for(const [k,w] of pool){r-=w;if(r<=0){id=k;break}}
  const M=D.MON[id];let mh=M.hp;const w=bestWeapon(v,L),main=V.main,sk=Math.round(8+L*(main==='mag'?.2:.6)),mag=Math.round(main==='mag'?L*.9:L*.45);
  const ar=armOf(L)+(v==='hechicero'||v==='druida'?-4:0),def=shieldOf(v,L);
  let fight=0,mcd=0,pcd=0;
  while(mh>0&&hp>0){fight+=.1;t+=.1;mcd-=.1;pcd-=.1;for(const k in cds)cds[k]-=.1;
   if(pcd<=0){const a=w.cls==='vara'?D.calc.wandMax(w.atk,mag,L):D.calc.meleeMax(w.atk,sk,L,0);if(Math.random()<D.calc.hitChance(sk)){mh-=Math.max(0,rnd(a*.45,a)-rnd(M.arm*.4,M.arm))}pcd=w.spd}
   // hechizos
   let best=null,bv=0;for(const s of sp){if(s.lv>L||(cds[s.id]||0)>0||mp<s.mp)continue;let d=0;
    if(s.k==='dmg'){const[lo,hi]=D.calc.spellRange(s,mag,L);d=(lo+hi)/2}else if(s.k==='strike'){d=D.calc.meleeMax(w.atk,sk,L,0)*.72*s.mul}else if(s.k==='aoe'){d=(s.melee||s.ranged?D.calc.meleeMax(w.atk,sk,L,0)*.72:D.calc.spellRange({lo:.8,hi:1.2,a:6},mag,L).reduce((a,b)=>a+b)/2)*s.mul}
    if(s.k==='heal'&&hp<D.maxHp(v,L)*.5){const[lo,hi]=D.calc.healRange(s,mag,L);d=(lo+hi)/2*.8}
    d=Math.max(0,d-M.arm*.5);const val=d/s.mp+d*.05;if(d>0&&val>bv){bv=val;best=s}}
   if(best&&mp>=best.mp&&(mp>D.maxMp(v,L)*.25||best.mp<=10)){mp-=best.mp;cds[best.id]=best.cd;if(best.k==='heal'){const[lo,hi]=D.calc.healRange(best,mag,L);hp=Math.min(D.maxHp(v,L),hp+rnd(lo,hi))}else{let d;if(best.k==='dmg'){const[lo,hi]=D.calc.spellRange(best,mag,L);d=rnd(lo,hi)}else if(best.k==='strike'){d=rnd(.45,1)*D.calc.meleeMax(w.atk,sk,L,0)*best.mul}else{d=(best.melee||best.ranged?rnd(.4,1)*D.calc.meleeMax(w.atk,sk,L,0):rnd(...D.calc.spellRange({lo:.8,hi:1.2,a:6},mag,L)))*best.mul}mh-=Math.max(0,d-M.arm*.5)}}
   // monstruo
   if(Math.floor(fight/1.8)!==Math.floor((fight-.1)/1.8)){if(Math.random()<.8){if(Math.random()<D.calc.blockChance(sk,def))continue;const raw=Math.round(rnd(M.dmin,M.dmax));hp-=PACK*Math.max(0,raw-rnd(ar*.4,ar))}}
   if(hp<D.maxHp(v,L)*.35&&hp>0){pots++;hp+=(L<12?60:L<30?150:300);gold-=I[potHP(L)].b*.9;if(Math.random()<.5)mp=Math.min(D.maxMp(v,L),mp+(L<20?50:150))}
  }
  if(hp<=0){deaths++;t+=120;xp=Math.max(0,xp-Math.floor(xp*.1));L=D.lvlFromXp(xp);hp=D.maxHp(v,L);mp=D.maxMp(v,L);continue}
  for(const l of M.loot||[]){gold+=l[1]*((l[2]+l[3])/2)*(I[l[0]].s||0)}kills++;xp+=Math.round(M.xp*D.XPMUL*(L>M.tier*8+12?.5:1));gold+=rnd(...(M.gold||[0,0]))*D.GOLDMUL;
  let nl=D.lvlFromXp(xp);if(nl>L){L=nl;hp=D.maxHp(v,L);mp=D.maxMp(v,L)}
  for(const T of [10,20,30,40,50])if(L>=T&&!lv[T])lv[T]=(t/3600).toFixed(1)+'h';
  // caminar/descansar entre peleas
  const rest=6+Math.max(0,(D.maxHp(v,L)-hp)/(D.maxHp(v,L)*.003+.25)/3.5);t+=Math.min(rest,25);hp=Math.min(D.maxHp(v,L),hp+(D.maxHp(v,L)*.003+.25)*Math.min(rest,25));mp=Math.min(D.maxMp(v,L),mp+(D.maxMp(v,L)*.004+.3)*Math.min(rest,25)*1.5)}
 return{L,lv,deaths,kills,gold:Math.round(gold),potsPerH:(pots/hours).toFixed(1),goldPerH:Math.round(gold/hours)}}
for(const v of Object.keys(D.VOC)){const r=[];for(let i=0;i<3;i++)r.push(sim(v,40));console.log(v,JSON.stringify(r[0]));console.log('  muertes',r.map(x=>x.deaths).join('/'),' nivel@40h',r.map(x=>x.L).join('/'))}
