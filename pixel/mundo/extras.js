// Extras: animaciones de ataque por vocacion, set de novato, pistas de misiones
(function(){
// ---- animacion de ataque ----
let ATF=0;window.__dv=null;
const _da=doAttack;doAttack=function(m){_da(m);ATF=.34};
const _cs=castSpell;castSpell=function(i){const c0=castT;_cs(i);if(castT>c0)ATF=.34};
const _sc=simCombat;simCombat=function(dt){if(ATF>0)ATF-=dt;_sc(dt)};
if(typeof mcast==='function'){const _mc=mcast;mcast=function(id){const c0=castT;_mc(id);if(castT>c0)ATF=.34}}
const DV={0:[0,-1],1:[1,0],2:[0,1],3:[-1,0]};
const COL={g:'255,235,170',a:'230,200,140',m:'140,220,255',s:'150,255,170'};
const _ds=drawSprite;drawSprite=function(sx,sy,dir,fr,mv){const v=window.__dv||VOC||'g',bot=!!window.__dv;
 const p=bot?(lunge>0?1-lunge/.18:-1):(ATF>0?1-ATF/.34:-1),ca=castT>0?1-castT/.45:-1;
 const d=DV[dir]||[0,1],s=p>=0?Math.sin(Math.min(1,p)*Math.PI):0;let ox=0,oy=0;
 if(p>=0){const k=v==='g'?4:v==='a'?-2:1.5;if(dir===0||dir===2)oy=d[1]*s*k;else ox=d[0]*s*(v==='g'?1:v==='a'?-1.5:.5)}
 if(ca>=0&&(v==='m'||v==='s'))oy-=Math.sin(ca*Math.PI)*2;
 g.save();g.translate(ox,oy);_ds(sx,sy,dir,fr,mv);g.restore();
 if(p<0&&ca<0)return;
 const c=COL[v]||COL.g;g.save();
 if(p>=0){const hx=sx+d[0]*13+(dir===1?3:dir===3?-3:0),hy=sy-26+(dir===2?4:dir===0?-6:0);
  if(v==='g'){g.globalCompositeOperation='lighter';g.strokeStyle='rgba('+c+','+(.9*(1-p*.6))+')';g.lineWidth=3;const ang=Math.atan2(d[1],d[0]);g.beginPath();g.arc(sx+d[0]*4,sy-26+d[1]*2,22,ang-1.2,ang-1.2+2.4*Math.min(1,p*1.3));g.stroke();g.lineWidth=1.5;g.beginPath();g.arc(sx+d[0]*4,sy-26+d[1]*2,17,ang-1.1,ang-1.1+2.2*Math.min(1,p*1.3));g.stroke()}
  else if(v==='a'){g.strokeStyle='rgba(150,100,50,'+(1-p*.5)+')';g.lineWidth=2;const ang=Math.atan2(d[1],d[0]);g.beginPath();g.arc(hx-d[0]*4,hy-d[1]*3,11,ang-1.1,ang+1.1);g.stroke();g.strokeStyle='rgba(255,255,255,'+(.8*(1-p))+')';g.lineWidth=1;const a1=ang-1.1,a2=ang+1.1,pull=(1-p)*5;g.beginPath();g.moveTo(hx-d[0]*4+Math.cos(a1)*11,hy-d[1]*3+Math.sin(a1)*11);g.lineTo(hx-d[0]*(4+pull),hy-d[1]*(3+pull));g.lineTo(hx-d[0]*4+Math.cos(a2)*11,hy-d[1]*3+Math.sin(a2)*11);g.stroke()}
  else{g.globalCompositeOperation='lighter';const r=3+9*s,gr=g.createRadialGradient(hx,hy,1,hx,hy,r+4);gr.addColorStop(0,'rgba(255,255,255,'+(.9*(1-p*.4))+')');gr.addColorStop(.4,'rgba('+c+','+(.7*(1-p*.4))+')');gr.addColorStop(1,'rgba('+c+',0)');g.fillStyle=gr;g.fillRect(hx-r-5,hy-r-5,2*r+10,2*r+10);
   for(let i=0;i<4;i++){const a=p*6+i*1.57,rr=6+6*s;g.fillStyle='rgba('+c+','+(.8*(1-p))+')';g.fillRect(hx+Math.cos(a)*rr-1,hy+Math.sin(a)*rr-1,2,2)}}}
 if(ca>=0&&(v==='m'||v==='s')){g.globalCompositeOperation='lighter';const k=Math.sin(ca*Math.PI),r=10+22*ca;g.strokeStyle='rgba('+c+','+(.7*k)+')';g.lineWidth=2;g.beginPath();g.ellipse(sx,sy+2,r,r*.4,0,0,6.3);g.stroke();const gr=g.createRadialGradient(sx,sy-26,2,sx,sy-26,24);gr.addColorStop(0,'rgba('+c+','+(.35*k)+')');gr.addColorStop(1,'rgba('+c+',0)');g.fillStyle=gr;g.fillRect(sx-26,sy-52,52,52)}
 g.restore()};
const _db=drawBot;drawBot=function(b,cx,cy){window.__dv=b.voc||'g';try{_db(b,cx,cy)}finally{window.__dv=null}};
// ---- set de novato ----
const START={dag:1,tun:1,cas:1,esc:1,bot:1};
function giveStarter(fresh){if(MG.starter)return;MG.starter=1;for(const id in START){const it=ITEMS[id];if(it&&!EQ[it.t])EQ[it.t]=id}
 if(fresh){INV['Poción de vida']=(INV['Poción de vida']||0)+3;INV['Pan']=(INV['Pan']||0)+3}saveMg();saveInv();invUp()}
const _pv=pickVoc;pickVoc=function(k){_pv(k);giveStarter(true);say('Recibiste el set de novato: daga, túnica, casco, escudo y botas.')};
setTimeout(()=>{try{if(VOC&&!MG.starter&&!EQ.w&&!EQ.a){giveStarter(false);say('Recibiste el set de novato.')}else if(VOC&&!MG.starter){MG.starter=1;saveMg()}}catch(e){}},1500);
// ---- pistas de misiones ----
const ND=['norte','noreste','este','sureste','sur','suroeste','oeste','noroeste'];
function findSpawn(t){let best=null,bd=1e9;const px=Math.floor(P.x),py=Math.floor(P.y);for(let r=6;r<=220;r+=3){for(let a=0;a<Math.max(8,r*2);a++){const an=a/Math.max(8,r*2)*6.283,x=Math.floor(px+Math.cos(an)*r),y=Math.floor(py+Math.sin(an)*r);if(x<2||y<2||x>=WS-2||y>=WS-2||SOL[y*WS+x])continue;const gid=GR[y*WS+x];if([2,3,9,14,15,7,12].includes(gid)||inTown(x,y,6))continue;const set=GM[gid]||[0,4];if(set.includes(t)){const d=Math.hypot(x-P.x,y-P.y);if(d<bd){bd=d;best=[x,y]}}}if(best)break}
 if(!best)return null;const dx=best[0]-P.x,dy=best[1]-P.y,ang=Math.atan2(dx,-dy),dir=ND[Math.round(((ang+6.283)%6.283)/.7854)%8];return{d:Math.round(bd),dir,x:best[0],y:best[1]}}
const _rq=rQs;rQs=function(){let h=_rq();try{let hs='';for(const q of QD){const s=QS[q.id];if(s&&s.st===1&&q.kind==='kill'&&(s.p||0)<q.n){const f=findSpawn(q.t);hs+=`<div class="qst"><b>${MT[q.t].n}</b><div style="opacity:.85;font-size:11.5px">${f?'La zona más cercana donde aparecen está a unos '+f.d+' pasos al '+f.dir+'. Se llega por el terreno donde viven; fíjate en el nombre sobre cada monstruo.':'No hay una zona cerca; viaja más lejos.'}</div></div>`}else if(s&&s.st===1&&q.kind==='item'&&(INV[q.item]||0)<q.n)hs+=`<div class="qst"><b>${q.item}</b><div style="opacity:.85;font-size:11.5px">Se consigue como botín al matar monstruos; vuelve con ${q.n}.</div></div>`}
 if(hs)h+='<h5>Pistas</h5>'+hs}catch(e){}return h};
})();
