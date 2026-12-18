// Animación viva de monstruos y NPC: respiración, saltitos, retroceso al golpe, embestida y muerte
(function(){
const hs=o=>((o.x*7.13+o.y*3.77)%6.283);
function wrap(fn,get){return function(o,camx,camy){let ok=false;try{ok=get(o,camx,camy)}catch(e){window.__err=(window.__err||'')+'an:'+e}
 fn(o,camx,camy);if(ok)g.restore()}}
const _dm=drawMon;
drawMon=function(m,camx,camy){
 let ok=false;
 try{
  const sx=m.x*TS-camx,sy=m.y*TS-camy+4,t=performance.now()/1000,ph=hs(m),slime=m.t===0;
  let kx=1,ky=1,rot=0,tx=0,ty=0;
  const br=Math.sin(t*2.2+ph);kx=1-br*.015;ky=1+br*.03;
  if(m.mv){const w=Math.sin(t*9+ph);ky=1+Math.abs(w)*(slime?.16:.05)-(slime?.05:0);kx=1-Math.abs(w)*(slime?.1:.03);rot=w*(slime?.02:.05);ty=-Math.abs(w)*(slime?3:1.2)}
  if(m.fl>0){const k=m.fl/.12;kx*=1+.2*k;ky*=1-.16*k}
  if(m.cd>1.0){const k=(m.cd-1.0)/.2,dx=P.x-m.x,dy=P.y-m.y,l=Math.hypot(dx,dy)||1;tx=dx/l*7*k;ty+=dy/l*5*k;kx*=1+.1*k;ky*=1-.1*k}
  if(m.dead){const k=1-Math.max(0,m.dead/.6);kx*=1+.5*k;ky*=Math.max(.15,1-k*.85);rot=(m.x%2>1?1:-1)*k*.5}
  if(m.age===undefined)m.age=0;m.age+=.016;if(m.age<.35){const k=m.age/.35,e=1-Math.pow(1-k,3);ky*=.4+.6*e+Math.sin(k*3.14)*.12;kx*=1.5-.5*e}
  g.save();ok=true;g.translate(sx+tx,sy+ty);g.rotate(rot);g.scale(kx,ky);g.translate(-sx,-sy);
 }catch(e){window.__err=(window.__err||'')+'am:'+e}
 _dm(m,camx,camy);if(ok)g.restore();
};
const _dn=drawNpc;
drawNpc=function(n,camx,camy){
 let ok=false;
 try{
  const sx=n.x*TS-camx,sy=n.y*TS-camy+10,t=performance.now()/1000,ph=hs(n);let kx=1,ky=1,ty=0;
  const br=Math.sin(t*1.8+ph);ky=1+br*.012;kx=1-br*.008;
  if(n.mv){const w=Math.sin(t*8+ph);ty=-Math.abs(w)*1.2;ky*=1+Math.abs(w)*.015}
  const d=Math.hypot(P.x-n.x,P.y-n.y);
  if(d<2.6&&!SHOP){if(!n._g){n._g=1;n._gt=0}n._gt+=.016;if(n._gt<.45){const k=n._gt/.45;ty-=Math.sin(k*3.14)*4;ky*=1+Math.sin(k*3.14)*.04}}else if(d>3.4)n._g=0;
  g.save();ok=true;g.translate(sx,sy+ty);g.scale(kx,ky);g.translate(-sx,-sy);
 }catch(e){window.__err=(window.__err||'')+'an2:'+e}
 _dn(n,camx,camy);if(ok)g.restore();
};
})();
