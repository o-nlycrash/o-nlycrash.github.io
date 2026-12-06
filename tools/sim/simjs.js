window.__simSetup=function(cfg){try{try{close()}catch(_){}window.__c3t=1;
 const r=rp();r.lvl=cfg.lvl;const pts=(cfg.lvl-1)*3;r.fue=Math.round(pts*.4);r.vid=Math.round(pts*.35);r.def=pts-r.fue-r.vid;r.sp=0;
 r.weaps=[...new Set(r.weaps.concat([cfg.w]))];r.weap=cfg.w;r.armrs=[...new Set(r.armrs.concat(cfg.a||[]))];(cfg.a||[]).forEach(k=>eqArmor(k));
 S.up=Object.assign({},S.up||{});S.up[cfg.w]=cfg.up|0;(cfg.a||[]).forEach(k=>S.up['a_'+k]=cfg.up|0);
 r.eq=(cfg.pow||[]).filter(k=>POW[k]);S.pows=[...new Set((S.pows||[]).concat(r.eq))];try{r.pw=[...new Set((r.pw||[]).concat(r.eq))]}catch(_){}
 S.energy=99;if(typeof DG!=='undefined'&&DG){try{DG.state='end'}catch(_){}DG=null}try{close()}catch(_){}
 const D=DUNG.find(x=>x.id===cfg.id);RUNOK=D;startRun(D);return DG?'ok':'nostart'}catch(e){return 'E '+e.message}};
window.__simRun=function(cfg){const d=DG;if(!d)return JSON.stringify({err:'noDG'});const D=d.D;d.rpause=1;
 if(d.path){d.en.forEach(e=>e.sl=1);pathBoss()}
 d.en=d.en.filter(e=>EN[e.k].boss);if(!d.en.length)addEnemy(D.boss,d.AW/2,220,1);
 const G=cfg.gm||1;d.st.dmg*=G;d.st.hp*=(cfg.gh||1);d.p.max=d.st.hp;d.p.hp=d.st.hp;
 const dt=1/30;let T=0,tk=0,dealt=0,heal=0,hp0=d.p.max;const b0=d.en.find(e=>EN[e.k].boss);const bmax=b0?b0.max:1;
 while(T<(cfg.T||300)&&d.state==='play'){const p=d.p,b=d.en.find(e=>e.hp>0&&EN[e.k].boss);if(!b)break;
  const w=WEAP[rp().weap],rng=w[6]==='r'?Math.min(w[4]*.8,360):b.r+Math.max(30,w[4]*.6);
  let dx=b.x-p.x,dy=b.y-p.y,dist=Math.hypot(dx,dy)||1;let mx=0,my=0;
  const want=dist-rng;mx+=dx/dist*Math.max(-1,Math.min(1,want/60));my+=dy/dist*Math.max(-1,Math.min(1,want/60));
  // orbitar un poco
  mx+=-dy/dist*.35;my+=dx/dist*.35;
  // peligros: círculos y franjas del mar, telegrafías del jefe, disparos
  (d.c3a||[]).forEach(a=>{if(a.hit||a.on-d.t>1.8)return;if(a.k==='lv'){const o=p.y-a.y;if(Math.abs(o)<a.h/2+40){my+=(o>=0?1:-1)*3}}else{const ox=p.x-a.x,oy=p.y-a.y,od=Math.hypot(ox,oy)||1;if(od<a.r+40){mx+=ox/od*3;my+=oy/od*3}}});
  const B=b.bk;if(B&&B.st==='wind'&&B.tx!=null){const ox=p.x-B.tx,oy=p.y-B.ty,od=Math.hypot(ox,oy)||1;if(od<(B.r||150)+50){mx+=ox/od*2.5;my+=oy/od*2.5}}
  (d.bco||[]).forEach(c=>{if(c.x==null)return;const ox=p.x-c.x,oy=p.y-c.y,od=Math.hypot(ox,oy)||1;if(od<(c.r||80)+40){mx+=ox/od*2;my+=oy/od*2}});
  d.shots.forEach(s=>{const ox=p.x-s.x,oy=p.y-s.y,od=Math.hypot(ox,oy);if(od<110&&(s.vx*ox+s.vy*oy)>0){const L=Math.hypot(s.vx,s.vy)||1;mx+=-s.vy/L*1.2;my+=s.vx/L*1.2}});
  // oxígeno
  if(d.oxy!=null&&d.oxy<40&&(d.bub||[]).length){const q=d.bub.reduce((a,c)=>Math.hypot(c.x-p.x,c.y-p.y)<Math.hypot(a.x-p.x,a.y-p.y)?c:a);const ox=q.x-p.x,oy=q.y-p.y,od=Math.hypot(ox,oy)||1;mx=ox/od*3;my=oy/od*3}
  // bordes
  if(p.x<90)mx+=1;if(p.x>d.AW-90)mx-=1;if(p.y<110)my+=1;if(p.y>d.AH-90)my-=1;
  const m=Math.hypot(mx,my)||1;d.joy={dx:mx/m,dy:my/m};d.atk=true;
  for(let i=0;i<3;i++){try{if(((d.skcd||{})[(rp().eq||[])[i]]||0)<=0)castPow(i)}catch(_){}}
  try{if(typeof clsCast==='function'&&myCls())clsCast()}catch(_){}
  if(p.hp<p.max*.3&&p.dcd<=0&&Math.random()<.2)dash();
  const h0=p.hp,bh=b.hp;dgUpdate(dt);if(p.hp<h0)tk+=h0-p.hp;if(b.hp<bh)dealt+=bh-b.hp;else heal+=b.hp-bh;T+=dt}
 const b=d.en.find(e=>EN[e.k].boss);const win=!b||b.hp<=0;
 return JSON.stringify({win,t:Math.round(T),hpFin:Math.max(0,Math.round(d.p.hp/hp0*100)),bossLeft:b?Math.round(Math.max(0,b.hp)/bmax*100):0,taken:Math.round(tk/hp0*100),dps:Math.round(dealt/Math.max(1,T)),heal:Math.round(heal),bmax:Math.round(bmax),php:Math.round(hp0),st:d.state,sdmg:+d.st.dmg.toFixed(1),def:+d.st.def.toFixed(2)})};
