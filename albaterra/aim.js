// Apuntado manual: arrastra desde ⚔️ (móvil) o mueve el ratón (PC) y ataca en esa dirección
(function(){
const AIM={a:0,on:0,show:0,mt:0};let _man=0,tDown=0;
const ang=()=>AIM.on?AIM.a:[-1.5708,0,1.5708,3.1416][P.dir||0];
const _da=doAttack;doAttack=function(m){if(S.aim&&!_man)return;return _da(m)};
const _ba=basicAtk;
basicAtk=function(){
 if(!S.aim)return _ba();
 if(atkT>0||HP<=0||!VOC)return;
 const R=atkRange()+.15,a=ang(),ux=Math.cos(a),uy=Math.sin(a);let m=null,bs=1e9;
 for(const o of MON){if(o.dead)continue;const dx=o.x-P.x,dy=(o.y-.4)-P.y,d=Math.hypot(dx,dy);if(d>R||d<.01)continue;
  const along=dx*ux+dy*uy,perp=Math.abs(-dx*uy+dy*ux);if(along<0||perp>(.55+.12*along))continue;const sc=along+perp*2;if(sc<bs){bs=sc;m=o}}
 P.dir=Math.abs(ux)>Math.abs(uy)?(ux>0?1:3):(uy>0?2:0);
 if(m){TARGET=m;_man=1;try{doAttack(m)}finally{_man=0}}
 else{atkT=VOC==='g'?.6:.8;lunge=.18;if(VOCS[VOC].rng)PRJ.push({x0:P.x,y0:P.y-.6,x1:P.x+ux*R,y1:P.y-.6+uy*R,t:0,c:VOC==='a'?'#d9c28a':'#8fe0ff'});try{sfx(VOC==='a'?'bow':VOC==='g'?'swing':'cast')}catch(e){}}
};
// ratón (PC): apunta hacia el cursor
const cvs=document.getElementById('c')||cv;
cvs.addEventListener('mousemove',e=>{if(!S.aim)return;const r=cvs.getBoundingClientRect(),wx=((e.clientX-r.left)/CAM.z+CAM.x)/TS,wy=((e.clientY-r.top)/CAM.z+CAM.y)/TS;
 const dx=wx-P.x,dy=wy-(P.y-.4);if(Math.hypot(dx,dy)>.3){AIM.a=Math.atan2(dy,dx);AIM.on=1;AIM.show=1;AIM.mt=performance.now()}});
// táctil: arrastrar desde el botón ⚔️
function bindBtn(){const b=document.getElementById('atkB');if(!b||b._aim)return;b._aim=1;let dn=0;
 b.addEventListener('pointerdown',e=>{dn=1;try{b.setPointerCapture(e.pointerId)}catch(_){}if(S.aim){AIM.on=0;AIM.show=1}});
 b.addEventListener('pointermove',e=>{if(!dn||!S.aim)return;const r=b.getBoundingClientRect(),dx=e.clientX-(r.left+r.width/2),dy=e.clientY-(r.top+r.height/2);if(Math.hypot(dx,dy)>14){AIM.a=Math.atan2(dy,dx);AIM.on=1;AIM.show=1}});
 for(const ev of['pointerup','pointercancel']) b.addEventListener(ev,()=>{dn=0;setTimeout(()=>{if(!dn&&performance.now()-AIM.mt>2500)AIM.show=0},600)});}
bindBtn();document.addEventListener('DOMContentLoaded',bindBtn);setTimeout(bindBtn,500);setTimeout(bindBtn,2500);
// línea de puntería
const _fx=drawFX;drawFX=function(camx,camy,dt){_fx(camx,camy,dt);
 try{if(!S.aim||!AIM.show||!VOC||HP<=0)return;if(AIM.mt&&performance.now()-AIM.mt>3000&&!ATKH&&!('ontouchstart' in window)){AIM.show=0;return}
  const R=(atkRange()+.15)*TS,a=ang(),cx=P.x*TS-camx,cy=(P.y-.5)*TS-camy,ex=cx+Math.cos(a)*R,ey=cy+Math.sin(a)*R,t=performance.now()/200;
  g.save();g.globalAlpha=.55;g.strokeStyle='#ffd23c';g.lineWidth=1.4;g.setLineDash([4,4]);g.lineDashOffset=-t;g.beginPath();g.moveTo(cx+Math.cos(a)*14,cy+Math.sin(a)*14);g.lineTo(ex,ey);g.stroke();g.setLineDash([]);
  g.globalAlpha=.8;g.beginPath();g.arc(ex,ey,4+Math.sin(t)*.8,0,7);g.stroke();
  const ux=Math.cos(a),uy=Math.sin(a);let best=null,bs=1e9;const Rt=atkRange()+.15;
  for(const o of MON){if(o.dead)continue;const dx=o.x-P.x,dy=(o.y-.4)-P.y,d=Math.hypot(dx,dy);if(d>Rt)continue;const al=dx*ux+dy*uy,pp=Math.abs(-dx*uy+dy*ux);if(al<0||pp>(.55+.12*al))continue;if(al+pp*2<bs){bs=al+pp*2;best=o}}
  if(best){g.globalAlpha=.9;g.strokeStyle='#ff5a3c';g.lineWidth=2;g.beginPath();g.ellipse(best.x*TS-camx,best.y*TS-camy+2,15,7,0,0,7);g.stroke()}
  g.restore()}catch(e){window.__err=(window.__err||'')+'aim:'+e}};
// hechizos apuntables: en modo Manual solo golpean a quien esté en la línea de puntería
function pickAim(R){const a=ang(),ux=Math.cos(a),uy=Math.sin(a);let m=null,bs=1e9;
 for(const o of MON){if(o.dead)continue;const dx=o.x-P.x,dy=(o.y-.4)-P.y,d=Math.hypot(dx,dy);if(d>R||d<.01)continue;const al=dx*ux+dy*uy,pp=Math.abs(-dx*uy+dy*ux);if(al<0||pp>(.6+.14*al))continue;if(al+pp*2<bs){bs=al+pp*2;m=o}}return m}
const _tgt=tgt;tgt=function(r){if(!S.aim)return _tgt(r);const m=pickAim(r);if(m){TARGET=m;P.dir=Math.abs(Math.cos(ang()))>Math.abs(Math.sin(ang()))?(Math.cos(ang())>0?1:3):(Math.sin(ang())>0?2:0)}return m};
const _cs3=castSpell;castSpell=function(i){
 if(S.aim&&HP>0&&VOC&&(i===1||(i===3&&VOC!=='s'&&VOC!=='m'))){const sp=i===3?vsp():SPELLS[i];
  if(sp&&LV>=sp.lv&&!(SCD[i]>0)&&MP>=sp.mp){const R=i===1?6:atkRange()+.4,m=pickAim(R);
   if(m){TARGET=m;const a=ang();P.dir=Math.abs(Math.cos(a))>Math.abs(Math.sin(a))?(Math.cos(a)>0?1:3):(Math.sin(a)>0?2:0)}
   else{const a=ang();MP-=sp.mp;SCD[i]=sp.cd;calm=0;castT=.45;lunge=.18;PRJ.push({x0:P.x,y0:P.y-.6,x1:P.x+Math.cos(a)*R,y1:P.y-.6+Math.sin(a)*R,t:0,c:i===1?'#ffe85a':'#ff6a3c'});say('Fallaste: nadie en la línea');return}}}
 return _cs3(i)};
window.AIM=AIM;
})();
