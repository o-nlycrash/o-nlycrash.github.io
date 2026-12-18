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
 window.__ap=p;g.save();g.translate(ox,oy);_ds(sx,sy,dir,fr,mv);g.restore();window.__ap=-1;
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

// ---- arma en la mano (reemplaza el rectangulo viejo) ----
const _go=gearOver;
function tierCol(id,def){const m=/^g(\d+)[a-z]$/.exec(id||'');if(m){const h=(+m[1]*37)%360;return['hsl('+h+',45%,62%)','hsl('+h+',70%,88%)',+m[1]]}return def}
gearOver=function(ox,oy,dir,fr,KX,KY){if(KX===undefined)return _go(ox,oy,dir,fr);const wp=EQ.w,sh=EQ.s;if(!wp&&!sh)return;
 const v=window.__dv||VOC||'g',s=.5*SC,side=dir===1||dir===3,sg=dir===3?-1:1,bob=((fr&1)&&P.moving?.6:0);
 const ap=window.__ap===undefined?-1:window.__ap;
 // escudo en la otra mano
 if(sh&&v!=='a'){const A={2:[34,100],0:[34,98],1:[60,100],3:[68,100]}[dir]||[34,100],hx=ox+A[0]*s,hy=oy+A[1]*s+bob,tc=tierCol(sh,sh==='esr'?['#4a8ad8','#bfe4ff',0]:sh==='esa'?['#9aa6b6','#e6eef8',0]:['#8a5a2a','#c89a58',0]),rx=side?2.8:7;
  g.save();g.translate(Math.round(hx),Math.round(hy));g.fillStyle='#1c212b';g.beginPath();g.ellipse(0,0,rx+1.2,8.4,0,0,6.283);g.fill();g.fillStyle=tc[0];g.beginPath();g.ellipse(0,0,rx,7.2,0,0,6.283);g.fill();if(!side){g.fillStyle=tc[1];g.beginPath();g.ellipse(0,0,2.4,2.4,0,0,6.283);g.fill();g.strokeStyle=tc[1];g.lineWidth=1;g.beginPath();g.ellipse(0,0,rx-2,5.2,0,0,6.283);g.stroke()}g.restore()}
 if(!wp)return;
 const A={2:[93,99],0:[94,97],1:[70,99],3:[58,99]}[dir]||[93,99];let hx=ox+A[0]*s,hy=oy+A[1]*s+bob;
 const tc=tierCol(wp,wp==='run'?['#4aa8e8','#bff4ff',99]:wp==='dag'||wp==='esp'?['#cfd6e0','#fff',0]:['#cfd6e0','#fff',0]),glow=(tc[2]>=95||wp==='run')?(wp==='run'?'140,230,255':'200,230,255'):null;
 g.save();g.translate(Math.round(hx),Math.round(hy));g.lineJoin='round';
 if(v==='a'){ // arco
  g.translate(0,-9);g.scale(side?sg:1,1);const pull=ap>=0?Math.sin(Math.min(1,ap)*Math.PI)*5:0,col=tc[2]?tc[0]:'#9a6a34',e=1.15,r=12,cx=-8;
  g.strokeStyle='#1c212b';g.lineWidth=4;g.beginPath();g.arc(cx,0,r,-e,e);g.stroke();g.strokeStyle=col;g.lineWidth=2;g.stroke();
  const x1=cx+Math.cos(e)*r,y1=Math.sin(e)*r;g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=.9;g.beginPath();g.moveTo(x1,-y1);g.lineTo(x1-pull,0);g.lineTo(x1,y1);g.stroke();
  if(ap>=0&&ap<.5){g.strokeStyle='#d9c28a';g.lineWidth=1.4;g.beginPath();g.moveTo(x1-pull,0);g.lineTo(x1-pull+13,0);g.stroke()}
  g.restore();return}
 if(v==='m'||v==='s'){ // baston
  const base=side?sg*.12:.16;let ang=base;if(ap>=0)ang+=(side?sg:1)*Math.sin(Math.min(1,ap)*Math.PI)*.7;g.rotate(ang);const L=28,gem=v==='m'?'120,210,255':'130,255,160';
  g.fillStyle='#1c212b';g.fillRect(-2,-L,4,L+10);g.fillStyle=tc[2]?tc[0]:'#8a5a2a';g.fillRect(-1.2,-L,2.4,L+9);g.fillStyle='#d4aa3a';g.fillRect(-2.2,-L+4,4.4,1.6);
  g.fillStyle='#1c212b';g.beginPath();g.arc(0,-L-4,5.2,0,6.283);g.fill();g.fillStyle='rgb('+gem+')';g.beginPath();g.arc(0,-L-4,3.8,0,6.283);g.fill();g.fillStyle='#fff';g.fillRect(-1.6,-L-6,1.6,1.6);
  const act=(ap>=0||castT>0)?1:.45+.2*Math.sin(performance.now()/300);g.globalCompositeOperation='lighter';const q=g.createRadialGradient(0,-L-4,1,0,-L-4,14);q.addColorStop(0,'rgba('+gem+','+(.6*act)+')');q.addColorStop(1,'rgba('+gem+',0)');g.fillStyle=q;g.fillRect(-16,-L-20,32,32);g.restore();return}
 // espada / hacha (guerrero)
 let ang=side?sg*.45:.3;if(ap>=0){const e=Math.min(1,ap*1.15),sw=-1.2+2.5*(1-(1-e)*(1-e));ang+=side?sg*sw:sw}
 let blade=tc[0],edge=tc[1],len=21,wd=3.2,axe=0;
 if(wp==='dag'){len=11;wd=2.6}else if(wp==='hac'){axe=1;len=20}else if(wp==='run'){len=24;wd=3.6}else if(tc[2]){len=22+Math.min(6,tc[2]/80);wd=3.4}
 g.rotate(ang);
 if(axe){g.fillStyle='#6b4423';g.fillRect(-1,-len,2.2,len+4);g.fillStyle='#222a38';g.beginPath();g.moveTo(1,-len);g.lineTo(8,-len-3);g.lineTo(8,-len+8);g.lineTo(1,-len+5);g.fill();g.fillStyle='#b9c4d4';g.beginPath();g.moveTo(1.5,-len+.5);g.lineTo(6.5,-len-1.5);g.lineTo(6.5,-len+6.5);g.lineTo(1.5,-len+4);g.fill()}
 else{g.fillStyle='#4a2f18';g.fillRect(-1.2,0,2.4,4.5);g.fillStyle='#d4aa3a';g.fillRect(-wd-1,-1.2,wd*2+2,2);g.fillStyle='#1c212b';g.beginPath();g.moveTo(-wd/2-.8,-1.5);g.lineTo(-wd/2-.8,-len+3);g.lineTo(0,-len-1.8);g.lineTo(wd/2+.8,-len+3);g.lineTo(wd/2+.8,-1.5);g.fill();g.fillStyle=blade;g.beginPath();g.moveTo(-wd/2,-1.5);g.lineTo(-wd/2,-len+3);g.lineTo(0,-len);g.lineTo(wd/2,-len+3);g.lineTo(wd/2,-1.5);g.fill();g.fillStyle=edge;g.fillRect(-.4,-len+3,.9,len-5)}
 if(glow){g.globalCompositeOperation='lighter';const q=g.createRadialGradient(0,-len/2,1,0,-len/2,len*.8);q.addColorStop(0,'rgba('+glow+',.35)');q.addColorStop(1,'rgba('+glow+',0)');g.fillStyle=q;g.fillRect(-len,-len*1.5,len*2,len*2)}
 g.restore()};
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
