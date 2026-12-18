// Simulador de balance: jugadores automáticos 1–500. Uso: node tools/sim_balance.js [horas] [vocacion]
const D=require('../js/rpgdata.js'),I=D.ITEMS,PACK=1.8,rnd=(a,b)=>a+Math.random()*(b-a);
const TB=[1,8,20,35,55,80,110,150,200,260,350],tierOfL=L=>{let t=0;for(let i=0;i<TB.length;i++)if(L>=TB[i])t=i;return t};
const ENG={hechicero:.45,druida:.45,paladin:.7,caballero:1,monje:1};
const sk=L=>L<100?8+L*.85:93+(L-100)*.15;
const mlOf=(v,L)=>{const m=L<100?L*.95:95+(L-100)*.28;return v==='hechicero'||v==='druida'?m:v==='caballero'?m*.12:m*.35};
function best(v,L,f,key){let b=null,bv=-1;for(const k in I){const d=I[k];if(!f(d)||(d.lv&&d.lv>L)||(d.voc&&!d.voc.includes(v)))continue;const x=d[key]||0;if(x>bv){bv=x;b=d}}return b}
function sim(v,maxH,stopL){const V=D.VOC[v],sp=D.SPELLS[v];D.DM=V.dm||1;const tl=[0,0];const dh={};let L=1,xp=0,gold=0,t=0,deaths=0,pots=0,kills=0,hp=D.maxHp(v,1),mp=D.maxMp(v,1);const lv={},cds={};let rd=0,lastT=0;let gear=null,gL=-1;
 while(t<maxH*3600&&L<stopL){
  if(gL!==L){gL=L;const sl=s=>best(v,L,d=>d.sl===s&&d.t==='armadura','arm'),a=[sl('casco'),sl('peto'),sl('piernas'),sl('botas'),best(v,L,d=>d.sl==='amuleto','arm')];
   gear={w:best(v,L,d=>d.t==='arma'&&(v==='hechicero'||v==='druida'?d.cls==='vara':v==='paladin'?d.cls!=='vara':d.cls==='melee'),'atk'),ar:a.reduce((x,i)=>x+(i?i.arm:0),0)-(V.main==='mag'?2:0),def:(v!=='hechicero'&&v!=='druida')?(best(v,L,d=>d.t==='escudo','def')||{def:0}).def:0,
    hpP:best(v,L,d=>d.t==='pocion'&&d.heal&&!d.mana,'heal')||best(v,L,d=>d.t==='pocion'&&d.heal,'heal'),mpP:best(v,L,d=>d.t==='pocion'&&d.mana&&!d.heal,'mana')}}
  rd=Math.max(0,rd-(t-lastT)/3600*.4);lastT=t;const tier=tierOfL(L*(1-.1*Math.min(4,rd))),pool=[];for(const id in D.MON){const m=D.MON[id];if(m.boss)continue;if(m.tier===tier)pool.push([id,m.w]);else if(m.tier===tier-1)pool.push([id,m.w*.5])}
  let tot=pool.reduce((a,x)=>a+x[1],0),r=Math.random()*tot,id=pool[0][0];for(const [k,w] of pool){r-=w;if(r<=0){id=k;break}}
  const M=D.MON[id],w=gear.w;let mh=M.hp;const S=sk(L),mag=mlOf(v,L),ar=gear.ar,def=gear.def,MH=D.maxHp(v,L),MM=D.maxMp(v,L);
  let fight=0,pcd=0,potCd=0,buf={atk:0,arm:0,u:0};
  while(mh>0&&hp>0){fight+=.1;t+=.1;pcd-=.1;potCd-=.1;buf.u-=.1;if(buf.u<=0){buf.atk=0;buf.arm=0}for(const k in cds)cds[k]-=.1;
   const am=1+buf.atk,mel=()=>D.calc.meleeMax(w.atk,S,L,0)*am;
   if(pcd<=0){const a=w.cls==='vara'?D.calc.wandMax(w.atk,mag,L)*am:mel();if(Math.random()<D.calc.hitChance(S))mh-=Math.max(0,rnd(a*.45,a)-rnd(M.arm*.4,M.arm));pcd=w.spd}
   let b=null,bv=0;for(const s of sp){if(s.lv>L||(cds[s.id]||0)>0||mp<s.mp)continue;let d=0;
    if(s.k==='dmg'){const[lo,hi]=D.calc.spellRange(s,mag,L);d=(lo+hi)/2*am}else if(s.k==='strike')d=mel()*.72*s.mul;
    else if(s.k==='aoe')d=(s.melee||s.ranged?mel()*.72*s.mul:(()=>{const r=D.calc.spellRange({lo:.8*s.mul,hi:1.2*s.mul,a:6},mag,L);return(r[0]+r[1])/2*am})())*1.5;
    else if(s.k==='heal'&&hp<MH*.5){const[lo,hi]=D.calc.healRange(s,mag,L);d=(lo+hi)/2*.8}
    else if(s.k==='buff'&&buf.u<=0&&mh>M.hp*.5)d=(s.buff.atk?s.buff.atk*400:s.buff.arm*40)+L;
    d=s.k==='heal'||s.k==='buff'?d:Math.max(0,d-M.arm*.5);const val=d/s.mp+d*.05;if(d>0&&val>bv){bv=val;b=s}}
   if(b&&(mp>MM*.25||b.mp<=10)){mp-=b.mp;cds[b.id]=b.cd;if(b.k==='heal'){const[lo,hi]=D.calc.healRange(b,mag,L);hp=Math.min(MH,hp+rnd(lo,hi))}else if(b.k==='buff'){buf.atk=b.buff.atk||0;buf.arm=b.buff.arm||0;buf.u=b.dur}else{let d;if(b.k==='dmg'){const[lo,hi]=D.calc.spellRange(b,mag,L);d=rnd(lo,hi)*am}else if(b.k==='strike')d=rnd(.45,1)*mel()*b.mul;else d=(b.melee||b.ranged?rnd(.45,1)*mel()*b.mul:(()=>{const r=D.calc.spellRange({lo:.8*b.mul,hi:1.2*b.mul,a:6},mag,L);return rnd(r[0],r[1])*am})())*1.5;mh-=Math.max(0,d-rnd(M.arm*.4,M.arm))}}
   if(Math.floor(fight/1.8)!==Math.floor((fight-.1)/1.8)&&Math.random()<.8){if(Math.random()>=D.calc.blockChance(S,def)){const raw=Math.round(rnd(M.dmin,M.dmax));hp-=PACK*ENG[v]*Math.max(0,raw-rnd((ar+buf.arm)*.4,ar+buf.arm))}}
   if(hp<MH*.35&&hp>0&&gear.hpP&&potCd<=0){potCd=1.5;pots++;hp+=gear.hpP.heal;gold-=gear.hpP.b;if(gear.hpP.mana)mp=Math.min(MM,mp+gear.hpP.mana)}
   if(mp<MM*.2&&gear.mpP&&V.main==='mag'&&potCd<=0){potCd=1.5;pots++;mp=Math.min(MM,mp+gear.mpP.mana);gold-=gear.mpP.b}}
  if(hp<=0){deaths++;dh[Math.floor(L/50)*50+':'+id]=(dh[Math.floor(L/50)*50+':'+id]||0)+1;rd+=1;t+=120;xp-=Math.floor(xp*.1);L=D.lvlFromXp(xp);hp=D.maxHp(v,L);mp=D.maxMp(v,L);continue}
  for(const l of M.loot||[])if(Math.random()<l[1])gold+=rnd(l[2],l[3]+.99)*(I[l[0]].s||0);gold+=rnd(...(M.gold||[0,0]))*D.GOLDMUL;kills++;xp+=Math.round(M.xp*D.XPMUL);
  const nl=D.lvlFromXp(xp);if(nl>L){for(let q=L+1;q<=nl;q++)tl[q]=t/3600;L=nl;hp=D.maxHp(v,L);mp=D.maxMp(v,L)}
  for(const T of [10,20,35,50,80,100,150,200,250,300,400,500])if(L>=T&&!lv[T])lv[T]=Math.round(t/3600)+'h';
  const rest=6+Math.max(0,(D.maxHp(v,L)-hp)/(D.maxHp(v,L)*.003+.25)/3.5);const rr=Math.min(rest,25);t+=rr;hp=Math.min(D.maxHp(v,L),hp+(D.maxHp(v,L)*.003+.25)*rr);mp=Math.min(D.maxMp(v,L),mp+(D.maxMp(v,L)*.004+.3)*rr*1.5)}
 return{tl,dh,L,h:Math.round(t/3600),lv,deaths,kills,goldH:Math.round(gold/(t/3600)),potH:(pots/(t/3600)).toFixed(1)}}
if(require.main===module){const H=+process.argv[2]||300,only=process.argv[3];for(const v of Object.keys(D.VOC)){if(only&&v!==only)continue;console.log(v,JSON.stringify(sim(v,H,500)))}}
module.exports=sim;
