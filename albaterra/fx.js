// Efectos de daño: números con rebote, chispas, estela de arma, explosión al morir
(function(){
const PT=[],SL=[];
const _ft=fxText;
fxText=function(x,y,txt,col){const n=FX.length;_ft(x,y,txt,col);if(FX.length>n){const f=FX[FX.length-1];f.txt=String(f.txt);f.r=Math.random()*2-1}};
function burst(m,n,cols,sp,up){const x=m.x,y=m.y-.6;for(let i=0;i<n;i++){const a=Math.random()*6.283,v=(.4+Math.random())*sp;PT.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(up||0),t:0,l:.35+Math.random()*.35,c:cols[i%cols.length],s:1+Math.random()*1.6})}}
const _dm=dmgMon;
dmgMon=function(m,d,crit){
 const was=m.hp;_dm(m,d,crit);
 try{
  const dead=m.hp<=0&&was>0;
  burst(m,crit?16:7,crit?['#fff','#ffd23c','#ff9d2e']:['#fff','#ffe9a8','#ffb84a'],crit?5:3.2,1);
  if(VOC==='g'||!VOC){const a=Math.atan2(m.y-P.y,m.x-P.x);SL.push({x:P.x,y:P.y-.6,a,t:0,c:crit})}
  if(crit){PT.push({x:m.x,y:m.y-.6,ring:1,t:0,l:.3,c:'#ffd23c',s:0})}
  if(dead){burst(m,m.boss?40:18,['#fff','#ffd23c','#9be37a','#ff7a5a'],m.boss?7:5,2);PT.push({x:m.x,y:m.y-.5,ring:1,t:0,l:.45,c:'#fff',s:0})}
 }catch(e){window.__err=(window.__err||'')+'fx:'+e}
};
function easeOutBack(k){const c=1.7;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)}
drawFX=function(camx,camy,dt){
 // estelas de arma
 for(let i=SL.length-1;i>=0;i--){const s=SL[i];s.t+=dt;const k=s.t/.22;if(k>=1){SL.splice(i,1);continue}
  const cx=s.x*TS-camx,cy=s.y*TS-camy,R=TS*(1.15+k*.35),sw=1.9,a0=s.a-sw/2+(k*sw*.9),a1=a0+sw*(.15+.85*Math.min(1,k*2.5));
  g.save();g.translate(cx,cy);g.globalAlpha=(1-k)*.9;g.lineCap='round';
  g.strokeStyle=s.c?'#ffd23c':'#fff';g.lineWidth=s.c?5:3.5;g.beginPath();g.arc(0,0,R,a0,a1);g.stroke();
  g.strokeStyle=s.c?'#fff6c0':'#bfe6ff';g.lineWidth=1.6;g.beginPath();g.arc(0,0,R-1.5,a0+.1,a1);g.stroke();g.restore()}
 // partículas y ondas
 for(let i=PT.length-1;i>=0;i--){const p=PT[i];p.t+=dt;if(p.t>p.l){PT.splice(i,1);continue}const k=p.t/p.l,x=p.x*TS-camx,y=p.y*TS-camy;
  if(p.ring){g.globalAlpha=1-k;g.strokeStyle=p.c;g.lineWidth=2.5*(1-k)+.5;g.beginPath();g.arc(x,y,6+k*22,0,7);g.stroke();continue}
  p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=9*dt;g.globalAlpha=1-k;g.fillStyle=p.c;const s=p.s*(1-k*.5);g.fillRect(x-s/2,y-s/2,s,s)}
 g.globalAlpha=1;
 // números flotantes
 for(let i=FX.length-1;i>=0;i--){const f=FX[i];const crit=f.txt.indexOf('!')>=0,xp=f.txt.indexOf('xp')>=0;f.t+=dt*(crit?.7:xp?.65:1);if(f.t>1){FX.splice(i,1);continue}
  const k=f.t,pop=k<.18?easeOutBack(k/.18):1,sz=(crit?15:xp?9:10.5)*pop;
  const x=f.x*TS-camx+(f.r||0)*k*14,y=f.y*TS-camy-Math.sin(Math.min(1,k*1.4)*1.57)*(crit?30:22)+(k>.55?(k-.55)*8:0);
  g.globalAlpha=k<.7?1:1-(k-.7)/.3;g.textAlign='center';g.font='bold '+sz.toFixed(1)+'px monospace';
  g.lineJoin='round';g.lineWidth=crit?3.2:2.4;g.strokeStyle='#1a0d00';g.strokeText(f.txt,x,y);
  g.fillStyle=f.col;g.fillText(f.txt,x,y);
  if(crit&&k<.3){g.fillStyle='#fff';g.globalAlpha=(1-k/.3)*.8;g.fillText(f.txt,x,y-.5)}
  g.globalAlpha=1}
};
})();
