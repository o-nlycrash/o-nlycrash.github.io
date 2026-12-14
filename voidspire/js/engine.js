'use strict';
/* =========================================================
   MOTOR · texturas, chunks, entidades, luces, minimapa
   ========================================================= */
const $=s=>document.querySelector(s);
/* ---------- moneda propia del juego: "Cristal del Alba" (moneda de oro con runa de hielo y gema violeta) ---------- */
const COIN_CV=(()=>{const c=document.createElement('canvas');c.width=c.height=16;const x=c.getContext('2d');
  const P=(px,py,col)=>{x.fillStyle=col;x.fillRect(px,py,1,1)};
  for(let py=0;py<16;py++)for(let px=0;px<16;px++){const dx=px-7.5,dy=py-7.5,r=Math.hypot(dx,dy);if(r>7.7)continue;
    if(r>6.6)P(px,py,'#3b2410');else if(r>5.3)P(px,py,dx+dy<-1.5?'#ffe08a':dx+dy>2.5?'#a86a1a':'#e8b13a');else P(px,py,dx+dy<-2?'#d99a2b':'#b97a1c')}
  [[7,4],[8,4],[7,5],[8,5],[7,10],[8,10],[7,11],[8,11],[4,7],[4,8],[5,7],[5,8],[10,7],[10,8],[11,7],[11,8],[5,5],[10,5],[5,10],[10,10]].forEach(a=>P(a[0],a[1],'#c9f1ff'));
  [[7,7],[8,7],[7,8],[8,8]].forEach(a=>P(a[0],a[1],'#8a4bd8'));P(7,7,'#ffffff');return c})();
try{document.documentElement.style.setProperty('--coin','url('+COIN_CV.toDataURL()+')')}catch(e){}

const imgs={};
function IMG(src){if(imgs[src])return imgs[src];const i=new Image();i.src=src;imgs[src]=i;return i}
const ok=i=>i&&i.complete&&i.naturalWidth>0;
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c}
const rnd=(a,b)=>a+Math.random()*(b-a);
const rgb=a=>'rgb('+(a[0]|0)+','+(a[1]|0)+','+(a[2]|0)+')';
const rgba=(a,al)=>'rgba('+(a[0]|0)+','+(a[1]|0)+','+(a[2]|0)+','+al+')';
const shade=(a,k)=>[Math.min(255,a[0]*k),Math.min(255,a[1]*k),Math.min(255,a[2]*k)];

/* ---------- texturas por código (se cambian por hojas de Flow en la Fase 4) ---------- */
function speckTex(o){const N=128,c=mk(N,N),x=c.getContext('2d'),R=mulberry(o.seed||1);x.fillStyle=rgb(o.base);x.fillRect(0,0,N,N);
  for(let gy=0;gy<N;gy+=8)for(let gx=0;gx<N;gx+=8){const v=(R()-.5)*(o.noise||20);x.fillStyle=v>0?'rgba(255,255,255,'+v/255+')':'rgba(0,0,0,'+(-v/255)+')';x.fillRect(gx,gy,8,8)}
  (o.specks||[]).forEach(sp=>{for(let i=0;i<sp.n;i++){const px=R()*N,py=R()*N,w=sp.w||3,h=sp.h||2;x.fillStyle=sp.c;[[0,0],[-N,0],[0,-N],[-N,-N]].forEach(d=>x.fillRect((px+d[0])|0,(py+d[1])|0,w,h))}});
  if(o.after)o.after(x,N,R);return c}
function bricks(x,N,col,bh,bw){x.fillStyle=col;for(let y=0;y<N;y+=bh){x.fillRect(0,y,N,2);const off=((y/bh)&1)?bw/2:0;for(let xx=off;xx<N+bw;xx+=bw)x.fillRect(xx,y,2,bh)}}
function cobbleTex(){const N=192,c=mk(N,N),x=c.getContext('2d'),id=x.createImageData(N,N);const pts=[],r=mulberry(11);
  for(let i=0;i<9;i++)for(let j=0;j<9;j++)pts.push([(i+.5+(r()-.5)*.62)*N/9,(j+.5+(r()-.5)*.62)*N/9,(r()-.5)*24]);
  for(let y=0;y<N;y++)for(let xx=0;xx<N;xx++){let d1=1e9,d2=1e9,k=0;
    for(let i=0;i<pts.length;i++){for(let ox=-1;ox<=1;ox++)for(let oy=-1;oy<=1;oy++){const dx=xx-(pts[i][0]+ox*N),dy=y-(pts[i][1]+oy*N),d=dx*dx+dy*dy;if(d<d1){d2=d1;d1=d;k=i}else if(d<d2)d2=d}}
    const e=Math.sqrt(d2)-Math.sqrt(d1),o=(y*N+xx)*4;let cr,cg,cb;
    if(e<2.6){cr=88;cg=78;cb=68}else{const b=pts[k][2],hl=e<4.4?10:0;cr=152+b+hl;cg=140+b+hl;cb=120+b+hl}
    id.data[o]=cr;id.data[o+1]=cg;id.data[o+2]=cb;id.data[o+3]=255}
  x.putImageData(id,0,0);return c}
function mirrorTex(img,sc){const w=Math.round(img.naturalWidth*sc),h=Math.round(img.naturalHeight*sc),c=mk(w*2,h*2),x=c.getContext('2d');
  [[0,0,1,1],[w,0,-1,1],[0,h,1,-1],[w,h,-1,-1]].forEach(a=>{x.save();x.translate(a[0],a[1]);x.scale(a[2],a[3]);x.drawImage(img,a[2]<0?-w:0,a[3]<0?-h:0,w,h);x.restore()});return c}
const TEXDEF={};
TEXDEF[T.SNOW]=()=>{const im=IMG('a/env/snow.webp');return ok(im)?mirrorTex(im,.9):speckTex({base:[236,244,248],noise:10,seed:1,specks:[{c:'#cfdbe6',n:60,w:4,h:2}]})};
TEXDEF[T.DIRT]=()=>{const im=IMG('a/env/dirt.webp');return ok(im)?mirrorTex(im,.7):speckTex({base:[140,110,80],noise:24,seed:2})};
TEXDEF[T.COBBLE]=cobbleTex;
TEXDEF[T.TUNDRA]=()=>speckTex({base:[190,204,190],noise:24,seed:3,specks:[{c:'#7f9a78',n:130,w:3,h:2},{c:'#6f8a68',n:50,w:2,h:4},{c:'#f3f8fa',n:70,w:4,h:2}]});
TEXDEF[T.GRASS]=()=>speckTex({base:[88,150,78],noise:22,seed:19,specks:[{c:'#3f7a45',n:140,w:3,h:2},{c:'#6fb35a',n:90,w:2,h:3},{c:'#a6d878',n:40,w:2,h:2},{c:'#e8d85a',n:8,w:2,h:2}]});
TEXDEF[T.SAND]=()=>speckTex({base:[214,196,152],noise:18,seed:4,specks:[{c:'#b79f70',n:110,w:3,h:2},{c:'#ecdcb2',n:60,w:3,h:2}]});
TEXDEF[T.SWAMP]=()=>speckTex({base:[76,94,70],noise:30,seed:5,specks:[{c:'#3a5240',n:130,w:6,h:3},{c:'#4f7d86',n:26,w:14,h:5},{c:'#8aa05a',n:40,w:3,h:2}]});
TEXDEF[T.WATER]=()=>speckTex({base:[48,108,160],noise:16,seed:6,specks:[{c:'#8cc8e8',n:60,w:10,h:2},{c:'#2f6aa6',n:50,w:12,h:3}]});
TEXDEF[T.CAVE]=()=>speckTex({base:[96,86,80],noise:24,seed:7,specks:[{c:'#6c6058',n:140,w:4,h:3},{c:'#aa9c90',n:50,w:3,h:2}]});
TEXDEF[T.LAVA]=()=>speckTex({base:[212,78,24],noise:48,seed:8,specks:[{c:'#ffc83c',n:90,w:6,h:2},{c:'#7e2410',n:60,w:8,h:4}]});
TEXDEF[T.ASH]=()=>speckTex({base:[72,66,66],noise:24,seed:9,specks:[{c:'#a89c94',n:70,w:3,h:2},{c:'#38302e',n:90,w:4,h:3}]});
TEXDEF[T.GRAVEL]=()=>speckTex({base:[130,126,122],noise:26,seed:10,specks:[{c:'#8e8a86',n:150,w:4,h:3},{c:'#b8b4ac',n:90,w:3,h:2},{c:'#e9eff2',n:30,w:5,h:2}]});
TEXDEF[T.ICE]=()=>speckTex({base:[182,222,240],noise:12,seed:11,specks:[{c:'#ffffff',n:60,w:6,h:1}]});
TEXDEF[T.ROCK]=()=>speckTex({base:[60,56,64],noise:18,seed:12,specks:[{c:'#3c3842',n:100,w:5,h:4}]});
TEXDEF[T.WALL]=()=>speckTex({base:[150,146,152],noise:14,seed:13,after:(x,N)=>bricks(x,N,'rgba(70,66,74,.55)',16,32)});
TEXDEF[T.BRICK]=()=>speckTex({base:[116,110,116],noise:18,seed:14,after:(x,N)=>bricks(x,N,'rgba(54,50,58,.7)',32,64)});
TEXDEF[T.WOOD]=()=>speckTex({base:[128,90,54],noise:16,seed:15,after:(x,N)=>{x.fillStyle='rgba(60,36,18,.55)';for(let y=0;y<N;y+=16)x.fillRect(0,y,N,2);for(let y=0;y<N;y+=16){const o=((y/16)*37)%N;x.fillRect(o,y,2,16);x.fillRect((o+64)%N,y,2,16)}}});
TEXDEF[T.CARPET]=()=>speckTex({base:[150,46,54],noise:5,seed:16,specks:[{c:'#d8b858',n:5,w:3,h:3},{c:'#a8505a',n:40,w:6,h:2}]});
TEXDEF[T.STAIRS]=TEXDEF[T.BRICK];
const PRIO=new Int8Array(32).fill(-2);
PRIO[T.WATER]=0;PRIO[T.LAVA]=1;PRIO[T.SWAMP]=2;PRIO[T.SAND]=3;PRIO[T.ASH]=4;PRIO[T.GRAVEL]=5;PRIO[T.SNOW]=6;PRIO[T.ICE]=6;PRIO[T.TUNDRA]=7;PRIO[T.GRASS]=7;PRIO[T.DIRT]=8;PRIO[T.CAVE]=8;PRIO[T.CARPET]=9;PRIO[T.COBBLE]=10;PRIO[T.WOOD]=10;PRIO[T.BRICK]=10;PRIO[T.STAIRS]=10;
const SC=mk(2,2).getContext('2d'),PAT=[],TEXC=[];
function pat(t){if(!PAT[t]){const f=TEXDEF[t]||TEXDEF[T.ROCK];TEXC[t]=f();PAT[t]=SC.createPattern(TEXC[t],'repeat')}return PAT[t]}
function resetTextures(){PAT.length=0;chunkCache.clear()}

/* ---------- chunks (suelo pre-dibujado) ---------- */
const chunkCache=new Map();let CS=1,frameNo=0;const MAXPX=('ontouchstart' in window||navigator.maxTouchPoints>0)?18e6:48e6;
const PADT=ELEV*2+16;
const DIRS=[[0,-1],[1,0],[0,1],[-1,0]];
function blob(x,X,Y,d,p,R){x.save();x.beginPath();x.rect(X,Y,TS,TS);x.clip();x.beginPath();
  for(let k=0;k<5;k++){const s=(k+.5)/5*TS+(R()-.5)*8,r=9+R()*10;let px,py;
    if(d===0){px=X+s;py=Y}else if(d===1){px=X+TS;py=Y+s}else if(d===2){px=X+s;py=Y+TS}else{px=X;py=Y+s}
    x.moveTo(px+r,py);x.arc(px,py,r,0,6.2832)}
  x.clip();x.fillStyle=p;x.fillRect(X,Y,TS,TS);x.restore()}
function drawStairsArt(x,X,Y,sp,L){
  x.save();
  if(sp.look==='hatch'){
    x.fillStyle='#2b2a33';x.beginPath();x.ellipse(X+32,Y+34,27,21,0,0,7);x.fill();
    x.fillStyle='#0b0a10';x.beginPath();x.ellipse(X+32,Y+34,21,15,0,0,7);x.fill();
    x.strokeStyle='#6d6a76';x.lineWidth=3;for(let i=-2;i<=2;i++){x.beginPath();x.moveTo(X+32+i*8,Y+22);x.lineTo(X+32+i*8,Y+46);x.stroke()}
    x.strokeStyle='#8a8794';x.lineWidth=3;x.beginPath();x.ellipse(X+32,Y+34,25,19,0,0,7);x.stroke();
  }else if(sp.look==='cave'){
    x.fillStyle='#3a3640';x.beginPath();x.moveTo(X-2,Y+TS);x.lineTo(X+2,Y+14);x.quadraticCurveTo(X+32,Y-14,X+TS-2,Y+14);x.lineTo(X+TS+2,Y+TS);x.fill();
    const g=x.createLinearGradient(0,Y+10,0,Y+TS);g.addColorStop(0,'#000');g.addColorStop(1,'#26212e');x.fillStyle=g;
    x.beginPath();x.moveTo(X+8,Y+TS);x.lineTo(X+10,Y+20);x.quadraticCurveTo(X+32,Y+2,X+TS-10,Y+20);x.lineTo(X+TS-8,Y+TS);x.fill();
    x.fillStyle='rgba(130,200,255,.5)';for(let i=0;i<4;i++)x.fillRect(X+12+i*10,Y+26+i*8,8,3);
  }else{ // escaleras de mazmorra: marco de piedra y escalones que se alejan (bajan a la oscuridad o suben a la luz)
    const up=sp.dir==='up';x.fillStyle='#0d0b12';x.fillRect(X,Y,TS,TS);
    if(up){const g=x.createRadialGradient(X+32,Y+4,2,X+32,Y+4,40);g.addColorStop(0,'rgba(255,214,140,.55)');g.addColorStop(1,'rgba(255,214,140,0)');x.fillStyle=g;x.fillRect(X,Y,TS,TS)}
    for(let i=0;i<6;i++){const yt=Y+TS-(i+1)*10,ins=9+i*1.6,k=up?.62+i*.1:1-i*.14,tc=[160*k,155*k,168*k],rc=[88*k,84*k,98*k];
      x.fillStyle=rgb(rc);x.fillRect(X+ins,yt+6,TS-ins*2,4);
      x.fillStyle=rgb(tc);x.fillRect(X+ins,yt,TS-ins*2,7);
      x.fillStyle='rgba(255,255,255,.22)';x.fillRect(X+ins,yt,TS-ins*2,1.5)}
    for(let s=0;s<2;s++){const wx=s?X+TS-9:X;x.fillStyle='#4a4654';x.fillRect(wx,Y,9,TS);x.fillStyle='#6a6578';x.fillRect(s?wx:wx+7,Y,2,TS);
      x.fillStyle='rgba(0,0,0,.3)';for(let r=0;r<5;r++)x.fillRect(wx,Y+8+r*13,9,1.5)}
    x.fillStyle='#5a5566';x.fillRect(X,Y,TS,6);x.fillStyle='#7a7588';x.fillRect(X,Y,TS,2);
    x.fillStyle=up?'rgba(255,240,200,.9)':'rgba(190,200,255,.8)';x.font='700 13px system-ui';x.textAlign='center';x.fillText(up?'▲':'▼',X+32,Y+20);
  }
  x.restore();
}
/* rampa dibujada como escalinata: huellas, contrahuellas, baranda y postes (con código, estilo del juego) */
function drawRampArt(x,p,d,L,seed,tx,ty){
  const dark=!!(L.under||L.interior),tr=dark?[126,122,138]:[158,142,124],ri=dark?[62,58,74]:[84,72,64],cap=dark?[176,172,188]:[204,192,172];
  let s=seed|0;const rnd=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff};
  const lerp=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
  let s1,s2;
  if(d==='n'){s1=[p[3],p[0]];s2=[p[2],p[1]]}else if(d==='s'){s1=[p[0],p[3]];s2=[p[1],p[2]]}else if(d==='e'){s1=[p[0],p[1]];s2=[p[3],p[2]]}else{s1=[p[1],p[0]];s2=[p[2],p[3]]}
  const N=6,front=(d==='n'||d==='e'||d==='w'); // la contrahuella se ve de frente
  const quad=(a,b,c,e,col)=>{x.fillStyle=rgb(col);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(c[0],c[1]);x.lineTo(e[0],e[1]);x.closePath();x.fill()};
  x.save();x.beginPath();x.moveTo(p[0][0],p[0][1]);x.lineTo(p[1][0]+.5,p[1][1]);x.lineTo(p[2][0]+.5,p[2][1]);x.lineTo(p[3][0],p[3][1]);x.closePath();x.clip();
  for(let i=0;i<N;i++){const f0=i/N,f1=(i+1)/N,a0=lerp(s1[0],s1[1],f0),a1=lerp(s1[0],s1[1],f1),b0=lerp(s2[0],s2[1],f0),b1=lerp(s2[0],s2[1],f1),k=.84+i*.055;
    quad(a0,a1,b1,b0,[tr[0]*k,tr[1]*k,tr[2]*k]);
    // contrahuella (borde bajo del escalón) y filo claro (borde alto)
    x.lineWidth=front?3.5:2;x.strokeStyle=rgb(ri);x.beginPath();x.moveTo(a0[0],a0[1]);x.lineTo(b0[0],b0[1]);x.stroke();
    x.lineWidth=1.6;x.strokeStyle=rgb(cap);x.globalAlpha=.8;x.beginPath();x.moveTo(a1[0],a1[1]);x.lineTo(b1[0],b1[1]);x.stroke();x.globalAlpha=1;
    // desgaste / piedrecitas
    x.fillStyle='rgba(40,34,40,.28)';for(let q=0;q<3;q++){const t=rnd(),u=f0+(f1-f0)*rnd(),pa=lerp(s1[0],s1[1],u),pb=lerp(s2[0],s2[1],u),pt=lerp(pa,pb,t);x.fillRect(pt[0],pt[1],2,2)}}
  x.restore();
  // barandas de piedra a los dos lados con tapa y poste en la parte baja
  const rail=(a,b,side)=>{const h=side?9:6,w=side?5:4;
    x.fillStyle=rgb(ri);x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0],b[1]);x.lineTo(b[0],b[1]-h);x.lineTo(a[0],a[1]-h);x.closePath();x.fill();
    x.strokeStyle=rgb(cap);x.lineWidth=w;x.lineCap='butt';x.beginPath();x.moveTo(a[0],a[1]-h);x.lineTo(b[0],b[1]-h);x.stroke();
    x.fillStyle='rgba(0,0,0,.25)';x.fillRect(Math.min(a[0],b[0]),Math.min(a[1],b[1])-h+w/2,1.5,0);
    for(const q of [a,b]){x.fillStyle=rgb(ri);x.fillRect(q[0]-4,q[1]-h-5,8,h+5);x.fillStyle=rgb(cap);x.fillRect(q[0]-5,q[1]-h-7,10,4)}};
  const same=(nx,ny)=>{const q=L.spec.get(ny*L.w+nx);return q&&q.k==='ramp'&&q.dir===d};
  const v=(d==='n'||d==='s');
  if(!same(v?tx-1:tx,v?ty:ty-1))rail(s1[0],s1[1],false);
  if(!same(v?tx+1:tx,v?ty:ty+1))rail(s2[0],s2[1],!v)
}
function drawTileGround(x,L,tx,ty,R){
  const i=ty*L.w+tx,t=L.t[i],X=tx*TS,Y=ty*TS,sp=L.spec.get(i),ch=cornerH(L,tx,ty);
  const flat=ch[0]===ch[1]&&ch[1]===ch[2]&&ch[2]===ch[3];
  const under=(t===T.STAIRS)?(L.under||L.interior?T.BRICK:T.GRAVEL):t;
  x.fillStyle=pat(under===T.WALL||under===T.ROCK?(L.wallStyle==='cave'?T.ROCK:under):under);
  if(flat){const sy=Y-ch[0]*ELEV;x.fillRect(X,sy,TS+.5,TS+.5);
    const pr=PRIO[t];
    if(pr>=0)for(let d=0;d<4;d++){const nx=tx+DIRS[d][0],ny=ty+DIRS[d][1],nt=L.get(nx,ny),np=PRIO[nt];
      if(np>pr&&L.H(nx,ny)===L.ht[i]&&!L.spec.has(ny*L.w+nx)||(np>pr&&nt!==T.STAIRS&&L.H(nx,ny)===L.ht[i]))blob(x,X,sy,d,pat(nt),R)}
    if(ch[0]>0){ // acantilado sur
      const hn=Math.min(...cornerH(L,tx,ty+1).slice(0,2)),hs=ty+1>=L.h?0:hn,my=ch[2];
      if(my>hs){const y0=Y+TS-my*ELEV,y1=Y+TS-hs*ELEV;const g=x.createLinearGradient(0,y0,0,y1);g.addColorStop(0,'#8a8290');g.addColorStop(1,'#4a4452');x.fillStyle=g;x.fillRect(X,y0,TS+.5,y1-y0);
        x.fillStyle='rgba(30,26,36,.35)';for(let k=1;k<4;k++)x.fillRect(X,y0+k*(y1-y0)/4,TS,2);x.fillStyle='rgba(255,255,255,.18)';x.fillRect(X,y0,TS,3);x.fillStyle='rgba(20,16,26,.3)';for(let k=0;k<3;k++)x.fillRect(X+8+k*22+(R()*6|0),y0+4,3,y1-y0-4)}
      // labios laterales
      const wl=cornerH(L,tx-1,ty)[1],er=cornerH(L,tx+1,ty)[0];
      if(tx>0&&wl<ch[3]){x.fillStyle='rgba(30,26,36,.45)';x.fillRect(X,sy,3,TS)}
      if(er<ch[2]){x.fillStyle='rgba(30,26,36,.45)';x.fillRect(X+TS-3,sy,3,TS)}
    }
  }else{
    const p=[[X,Y-ch[0]*ELEV],[X+TS,Y-ch[1]*ELEV],[X+TS,Y+TS-ch[2]*ELEV],[X,Y+TS-ch[3]*ELEV]];
    x.beginPath();x.moveTo(p[0][0],p[0][1]);for(let k=1;k<4;k++)x.lineTo(p[k][0]+(k===1||k===2?.5:0),p[k][1]);x.closePath();x.fill();
    drawRampArt(x,p,sp.dir,L,tx*131+ty*17,tx,ty);
  }
  if(sp&&sp.k==='stairs')drawStairsArt(x,X,Y-ch[0]*ELEV,sp,L);
  if(sp&&sp.k==='portal'){x.fillStyle='rgba(140,60,220,.55)';x.beginPath();x.ellipse(X+32,Y+32,28,22,0,0,7);x.fill();x.fillStyle='rgba(30,0,50,.9)';x.beginPath();x.ellipse(X+32,Y+32,18,13,0,0,7);x.fill()}
  if(sp&&sp.k==='trap'&&sp.type==='pit'&&sp.hidden){x.strokeStyle='rgba(30,22,16,.35)';x.lineWidth=2;x.beginPath();x.moveTo(X+14,Y+22);x.lineTo(X+30,Y+34);x.lineTo(X+24,Y+46);x.moveTo(X+30,Y+34);x.lineTo(X+50,Y+30);x.stroke()}
}
function buildChunk(L,cx,cy){
  const c=mk(Math.ceil(CHPX*CS),Math.ceil((CHPX+PADT)*CS)),x=c.getContext('2d');
  x.setTransform(CS,0,0,CS,-cx*CHPX*CS,(PADT-cy*CHPX)*CS);
  const R=mulberry(cx*7919+cy*104729+13);
  for(let ty=cy*CHK;ty<(cy+1)*CHK;ty++)for(let tx=cx*CHK;tx<(cx+1)*CHK;tx++){if(tx<0||ty<0||tx>=L.w||ty>=L.h)continue;drawTileGround(x,L,tx,ty,R)}
  c.bx=cx*CHPX;c.by=cy*CHPX-PADT;return c;
}
let chunkBudget=3;
function getChunk(L,cx,cy,force){
  const key=L.id+'|'+CS+'|'+cx+'|'+cy;let c=chunkCache.get(key);
  if(c){c.u=frameNo;return c}
  if(!force&&chunkBudget<=0)return null;
  chunkBudget--;c=buildChunk(L,cx,cy);c.u=frameNo;chunkCache.set(key,c);
  let tot=0;chunkCache.forEach(v=>tot+=v.width*v.height);if(tot>MAXPX){const arr=[...chunkCache.entries()].sort((a,b)=>a[1].u-b[1].u);for(const [k,v] of arr){if(tot<=MAXPX*.8||frameNo-v.u<2)break;tot-=v.width*v.height;chunkCache.delete(k)}}
  return c;
}
function chunkFor(L,cx,cy){let c=getChunk(L,cx,cy);if(c)return c;for(const s of [1,1.5,2,.5]){if(s===CS)continue;c=chunkCache.get(L.id+'|'+s+'|'+cx+'|'+cy);if(c){c.u=frameNo;return c}}return null}
function computeEdges(L){const e=new Uint8Array(L.w*L.h);
  for(let y=0;y<L.h;y++)for(let x=0;x<L.w;x++){const t=L.t[y*L.w+x];if(t!==T.WALL&&t!==T.ROCK)continue;
    let ed=0;for(let dy=-1;dy<=1&&!ed;dy++)for(let dx=-1;dx<=1;dx++){const n=L.get(x+dx,y+dy);if(n!==T.WALL&&n!==T.ROCK&&n!==T.VOID){ed=1;break}}e[y*L.w+x]=ed?1:2}
  L.edge=e}

/* ---------- árboles y sprites procedurales ---------- */
function makeTree(seed){const r=mulberry(seed),w=44,h=64,c=mk(w,h),x=c.getContext('2d');
  x.fillStyle='#4a3322';x.fillRect(19,52,6,12);x.fillStyle='#352417';x.fillRect(19,52,2,12);
  [[26,2,22],[34,16,16],[42,32,14]].forEach((t,ti)=>{const top=t[1],hh=t[2],maxw=t[0];for(let y=0;y<hh;y++){const ww=Math.round(maxw*(y+3)/(hh+3)),x0=Math.round(22-ww/2);
      for(let xx=0;xx<ww;xx++){const sh=xx<ww*.4?0:xx>ww*.8?2:1;x.fillStyle=['#3f7a58','#2f6048','#234a38'][sh];x.fillRect(x0+xx,top+y+ti*4,1,1)}
      if(y<hh*.45){const sw=Math.round(ww*(.9-y/hh*.5));x.fillStyle='#f4f9fc';x.fillRect(Math.round(22-sw/2),top+y+ti*4,sw,1)}
      if(r()<.25){x.fillStyle='#f4f9fc';x.fillRect(x0+Math.floor(r()*ww),top+y+ti*4,2,1)}}});
  return c}
const treeVar=[0,1,2,3].map(i=>makeTree(100+i*17));
/* árbol tropical (Isla Esmeralda): v 0-1 = copa redonda frondosa, v 2-3 = palmera. Sin nieve. */
function makeJungleTree(seed,palm){const r=mulberry(seed),w=44,h=64,c=mk(w,h),x=c.getContext('2d');
  const G=['#2f7a3a','#3f9a48','#5cba55'];
  if(!palm){x.fillStyle='#5a3d26';x.fillRect(19,44,6,20);x.fillStyle='#3e2a1a';x.fillRect(19,44,2,20);
    [[22,26,19,13],[11,34,12,10],[33,33,12,10],[22,14,16,12],[16,22,12,9],[29,21,12,9]].forEach((e,i)=>{x.fillStyle=G[i%2?0:1];x.beginPath();x.ellipse(e[0],e[1],e[2],e[3],0,0,7);x.fill()});
    for(let i=0;i<70;i++){const px=6+r()*32,py=4+r()*38;x.fillStyle=r()<.5?G[2]:G[0];x.fillRect(px|0,py|0,3,2)}}
  else{x.fillStyle='#7a5a38';[[21,64],[22,52],[23,42],[24,34]].forEach((p,i)=>x.fillRect(p[0],p[1]-12,i<2?5:4,13));x.fillStyle='#5a4028';[52,44,36].forEach(y=>x.fillRect(21,y,6,1));
    [[-1,-.5],[1,-.5],[-1.2,.1],[1.2,.1],[0,-1],[-.6,.5],[.6,.5]].forEach(d=>{x.strokeStyle=r()<.5?G[1]:G[2];x.lineWidth=4;x.lineCap='round';x.beginPath();x.moveTo(24,30);x.quadraticCurveTo(24+d[0]*12,30+d[1]*14-8,24+d[0]*20,30+d[1]*10+8);x.stroke()})}
  return c}
const jungleVar=[makeJungleTree(301,0),makeJungleTree(318,0),makeJungleTree(335,1),makeJungleTree(352,1)];
/* arte generado (a/env/*.webp): se carga solo; si falta, se usa el dibujo por código */
const AIM={};function aimg(n){let i=AIM[n];if(!i){i=new Image();i.onload=()=>{try{chunkCache.clear()}catch(e){}};i.src='a/env/'+n+'.webp?v='+(window.BUILD||'');AIM[n]=i}return i}
function aok(i){return i&&i.complete&&i.naturalWidth>0}
['tree_jungle','fire_torch','fire_camp','fire_brazier','fire_bonfire','trap_spike_on','trap_spike_off','trap_fire_on','trap_fire_off','trap_pit'].forEach(aimg);
function flameDraw(c,im,x,yb,h,T0,seed){const w=h*im.naturalWidth/im.naturalHeight,fl=((T0*8+seed)|0)&1,wob=1+.035*Math.sin(T0*11+seed)+.02*Math.sin(T0*23+seed*2);
  c.save();c.translate(x,yb);c.scale(fl?-1:1,wob);c.imageSmoothingEnabled=false;c.drawImage(im,-w/2,-h,w,h);c.restore()}
function shadowE(ctx,x,y,rx,ry,a){ctx.fillStyle='rgba(30,40,60,'+(a||.28)+')';ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,7);ctx.fill()}

/* ---------- props con arte pixel (img/props) ---------- */
const PROP_ART={barrel:['barrel','h',46,0],crate:['crate','h',46,0],cask:['cask','h',48,0],sacks:['sacks','h',42,0],table:['table','w',1.05,0],stool:['stool','h',38,0],chest:['chest','w',1.05,0],goldpile:['goldpile','h',36,0],
 anvil:['anvil','h',46,0],forge:['forge','h',118,0],bellows:['bellows','h',32,0],coal:['coal','h',30,0],cauldron:['cauldron','h',54,0],plant:['fern','h',58,0],candles:['candelabra','h',84,0],
 bookshelf:['bookshelf','h',132,0],shelf:['wizshelf','w',1.0,34],rack:['rack','h',100,0],herbs:['herbs','h',92,52],fireplace:['fireplace','h',136,0],stove:['stove','h',100,0],column:['column','h',140,0],altar:['altar','h',104,0],
 bed:['bed','w',1.0,0],vault:['vault','h',130,0],banner:['banner','h',104,34],shield:['shield','h',70,56],painting:['painting','w',1.25,74],clock:['clock','h',104,0],
 curtain:['curtain','w',1.7,52],map:['map','w',1.0,72],lantern:['lantern','h',88,0],chandelier:['chandelier','w',1.9,150]};
const PROP_HANG={herbs:1,shield:1,painting:1,clock:0,curtain:1,map:1,banner:1,chandelier:1,mat:1,pelt:1};
const PIMG={};
(function(){const v=window.BUILD||'';Object.keys(PROP_ART).forEach(k=>{const n=PROP_ART[k][0];if(!PIMG[n]){const i=new Image();i.onload=()=>{try{chunkCache.clear()}catch(e){}};i.src='img/props/'+n+'.png?v='+v;PIMG[n]=i}})})();
// brillo de fuego/velas encima del arte (barato: 1-3 elipses aditivas)
const PROP_GLOW={fireplace:[[.5,.66,.34,.2,1]],forge:[[.5,.56,.34,.14,1]],stove:[[.5,.6,.3,.1,.8]],candles:[[.5,.09,.18,.07,.9],[.14,.2,.18,.07,.9],[.86,.2,.18,.07,.9]],lantern:[[.5,.15,.5,.1,1]],cauldron:[[.5,.35,.5,.2,.7]],coal:[[.5,.5,.3,.2,.5]],chandelier:[[.2,.5,.12,.12,.8],[.5,.42,.12,.12,.8],[.8,.5,.12,.12,.8]]};
function drawPropArt(c,o,T0){const a=PROP_ART[o.t];if(!a)return false;const im=PIMG[a[0]];if(!im||!im.complete||!im.naturalWidth)return false;
  const t=o.t,x=o.x,y=o.y;let dw,dh;
  if(a[1]==='h'){dh=a[2];dw=dh*im.naturalWidth/im.naturalHeight}
  else if(a[1]==='w'){dw=o.w*a[2];dh=dw*im.naturalHeight/im.naturalWidth}
  else{dw=o.w;dh=dw*im.naturalHeight/im.naturalWidth;const mx=(o.d||34)*1.6;if(dh>mx){dh=mx;dw=dh*im.naturalWidth/im.naturalHeight}}
  const by=a[1]==='flat'?y-4:y-a[3];
  if(t==='counter'&&o.w>140){const n=Math.max(2,Math.round(o.w/92)),sg=o.w/n,sw=sg*1.1,sh=sw*im.naturalHeight/im.naturalWidth;shadowE(c,x,y,o.w*.5,10,.24);
    for(let k=0;k<n;k++){c.drawImage(im,x-o.w/2+k*sg+sg/2-sw/2,y-sh+4,sw,sh)}return true}
  if(!PROP_HANG[t]&&t!=='mat'&&t!=='pelt')shadowE(c,x,y,Math.min(dw,o.w*1.1)*.46,Math.min(14,dw*.12),.26);
  c.drawImage(im,x-dw/2,by-dh,dw,dh);
  const g=PROP_GLOW[t];if(g){const f=.78+.22*Math.sin(T0*9+x*.05)+.06*Math.sin(T0*23+x);c.save();c.globalCompositeOperation='lighter';
    g.forEach((q,i)=>{const gx=x-dw/2+q[0]*dw,gy=by-dh+q[1]*dh,rx=q[2]*dw*(.9+.1*f),ry=q[3]*dh*(.9+.1*f);const gr=c.createRadialGradient(gx,gy,0,gx,gy,rx);const al=q[4]*.34*(i%2?f*.9:f);
      gr.addColorStop(0,'rgba(255,190,90,'+al+')');gr.addColorStop(1,'rgba(255,120,30,0)');c.fillStyle=gr;c.save();c.translate(gx,gy);c.scale(1,ry/rx);c.translate(-gx,-gy);c.beginPath();c.arc(gx,gy,rx,0,7);c.fill();c.restore()});
    c.restore()}
  if(t==='cauldron'){c.fillStyle='rgba(210,255,225,.85)';for(let k=0;k<4;k++){const f=(T0*.7+k*.25)%1;c.fillRect(x-12+k*8+Math.sin(T0*3+k)*2,by-dh*.55-f*26,2.5,2.5)}}
  if(t==='goldpile'){const sp=(T0*2)%1;c.fillStyle='rgba(255,255,255,'+(1-sp)*.9+')';c.fillRect(x-8+Math.sin(T0*3)*12,by-dh*.5-sp*10,2.5,2.5)}
  return true}
function box(ctx,x,y,w,h,d,top,front,side){ // caja 2.5D: (x,y)=centro-base del frente
  ctx.fillStyle=front;ctx.fillRect(x-w/2,y-h,w,h);ctx.fillStyle=top;ctx.fillRect(x-w/2,y-h-d,w,d);
  ctx.fillStyle='rgba(0,0,0,.18)';ctx.fillRect(x-w/2,y-h,w,3);ctx.fillStyle='rgba(255,255,255,.12)';ctx.fillRect(x-w/2,y-h-d,w,2)}


/* sprites de entorno dibujados por código (arte.js): base en el suelo, sombra y sin suavizado */
function arteDraw(c,im,x,y,sc,pad){const W=im.width*sc,H=im.height*sc;shadowE(c,x,y,W*.2,W*.055,.22);c.imageSmoothingEnabled=false;c.drawImage(im,x-W/2,y-H+(pad||4)*sc,W,H);c.imageSmoothingEnabled=true}
const DRAW={
  ship(c,o,T0){const x=o.x,y=o.y,b=Math.sin(T0*1.3+x)*3,y0=y+b;
    c.fillStyle='rgba(10,30,60,.28)';c.beginPath();c.ellipse(x,y+14,210,26,0,0,7);c.fill();
    // casco
    c.fillStyle='#5a3a20';c.beginPath();c.moveTo(x-200,y0-46);c.quadraticCurveTo(x-170,y0+16,x-90,y0+20);c.lineTo(x+120,y0+20);c.quadraticCurveTo(x+190,y0+10,x+208,y0-58);c.lineTo(x+150,y0-44);c.lineTo(x-130,y0-44);c.closePath();c.fill();
    c.fillStyle='#7a5230';c.beginPath();c.moveTo(x-196,y0-46);c.lineTo(x+150,y0-44);c.lineTo(x+206,y0-58);c.lineTo(x+196,y0-34);c.lineTo(x+140,y0-30);c.lineTo(x-170,y0-30);c.closePath();c.fill();
    c.strokeStyle='rgba(30,20,12,.45)';c.lineWidth=2;for(let k=0;k<3;k++){c.beginPath();c.moveTo(x-160+k*8,y0-22+k*14);c.lineTo(x+170-k*10,y0-22+k*14);c.stroke()}
    c.fillStyle='#d8b25a';for(let k=0;k<6;k++){c.beginPath();c.arc(x-120+k*52,y0-14,5,0,7);c.fill()}
    // cabina (popa)
    c.fillStyle='#6a4526';c.fillRect(x+90,y0-96,100,52);c.fillStyle='#8a5e36';c.fillRect(x+90,y0-100,100,8);c.fillStyle='#ffe39a';c.fillRect(x+112,y0-82,16,16);c.fillRect(x+148,y0-82,16,16);
    // mástil y velas
    c.fillStyle='#3a2616';c.fillRect(x-6,y0-270,12,230);c.fillRect(x-78,y0-232,156,7);
    c.fillStyle='#eee2c0';c.beginPath();c.moveTo(x-74,y0-224);c.quadraticCurveTo(x+Math.sin(T0*1.8)*8,y0-190,x+74,y0-224);c.lineTo(x+66,y0-120);c.quadraticCurveTo(x+Math.sin(T0*1.8+1)*8,y0-104,x-66,y0-120);c.closePath();c.fill();
    c.strokeStyle='rgba(120,90,50,.5)';c.lineWidth=2;c.beginPath();c.moveTo(x-70,y0-170);c.quadraticCurveTo(x,y0-152,x+70,y0-170);c.stroke();
    c.fillStyle='#c8453c';c.beginPath();c.moveTo(x+6,y0-268);c.lineTo(x+58+Math.sin(T0*5)*5,y0-256);c.lineTo(x+6,y0-244);c.fill();
    // cuerda y proa
    c.strokeStyle='#cbb47a';c.lineWidth=2;c.beginPath();c.moveTo(x-6,y0-262);c.lineTo(x-190,y0-52);c.stroke();
    c.fillStyle='#e8d6a0';c.fillRect(x-200,y0-62,18,10)},
  tree(c,o,T0){if(typeof ARTE!=='undefined'&&(!o.jg||o.v>=2)){if(o.jg)arteDraw(c,ARTE.palm(o.v&1),o.x,o.y,o.s*.72,6);else arteDraw(c,ARTE.snowPine(o.v),o.x,o.y,o.s*.78,3);return}
    if(o.jg&&o.v<2){const ti=aimg('tree_jungle');if(aok(ti)){const w=122*o.s,h=w*ti.naturalHeight/ti.naturalWidth;shadowE(c,o.x,o.y,w*.26,w*.07,.22);c.imageSmoothingEnabled=false;c.drawImage(ti,o.x-w/2,o.y+6*o.s-h,w,h);c.imageSmoothingEnabled=true;return}}
    const s=2.0*o.s,im=(o.jg?jungleVar:treeVar)[o.v];shadowE(c,o.x+4,o.y,16*o.s,5*o.s,.18);c.imageSmoothingEnabled=false;c.drawImage(im,o.x-22*s,o.y-64*s,44*s,64*s);c.imageSmoothingEnabled=true},
  deadtree(c,o,T0){if(typeof ARTE!=='undefined'){if(o.sw)arteDraw(c,ARTE.swamp(o.v),o.x,o.y,o.s*.62,7);else arteDraw(c,ARTE.dead(o.burnt,o.v),o.x,o.y,o.s*.55,6);return}const s=o.s,x=o.x,y=o.y;shadowE(c,x,y,14*s,5*s,.22);c.strokeStyle=o.burnt?'#1c1a1a':'#4a3a2c';c.lineCap='round';
    c.lineWidth=7*s;c.beginPath();c.moveTo(x,y);c.lineTo(x+2*s,y-50*s);c.stroke();c.lineWidth=4*s;
    [[-22,-62,-6,-34],[20,-70,4,-40],[-12,-86,0,-54],[16,-52,3,-30]].forEach((b,i)=>{if(i<2+o.v){c.beginPath();c.moveTo(x+b[2]*s,y+b[3]*s);c.lineTo(x+b[0]*s,y+b[1]*s);c.stroke()}});
    if(o.burnt){c.fillStyle='rgba(255,120,40,.8)';c.fillRect(x-2,y-30*s+Math.sin(T0*6+x)*2,3,3)}},
  rock(c,o){if(typeof ARTE!=='undefined'){arteDraw(c,ARTE.rock(o.dark?'dark':o.moss?'moss':o.sn?'snow':'gray',o.v),o.x,o.y,o.s*.8,10);return}const s=o.s,x=o.x,y=o.y,b=o.dark?[70,62,62]:[142,146,154];shadowE(c,x+3,y,28*s,8*s,.25);
    c.fillStyle=rgb(shade(b,.7));c.beginPath();c.moveTo(x-26*s,y);c.lineTo(x-22*s,y-20*s);c.lineTo(x-6*s,y-32*s);c.lineTo(x+14*s,y-28*s);c.lineTo(x+28*s,y-8*s);c.lineTo(x+26*s,y);c.fill();
    c.fillStyle=rgb(b);c.beginPath();c.moveTo(x-22*s,y-20*s);c.lineTo(x-6*s,y-32*s);c.lineTo(x+14*s,y-28*s);c.lineTo(x+4*s,y-14*s);c.lineTo(x-14*s,y-12*s);c.fill();
    c.fillStyle=o.dark?'rgba(255,140,60,.25)':o.moss?'rgba(110,190,90,.75)':'rgba(255,255,255,.7)';c.fillRect(x-8*s,y-32*s,16*s,4*s)},
  bush(c,o){if(typeof ARTE!=='undefined')arteDraw(c,ARTE.bush(o.kind,o.v),o.x,o.y,o.s*.9,6)},
  crystal(c,o,T0){const s=o.s,x=o.x,y=o.y,col=o.c;shadowE(c,x,y,16*s,5*s,.2);
    [[-14,0,-8,-44],[0,0,2,-62],[14,0,10,-36]].forEach((p,i)=>{c.fillStyle=col;c.globalAlpha=.9;c.beginPath();c.moveTo(x+(p[0]-6)*s,y);c.lineTo(x+p[2]*s,y+p[3]*s);c.lineTo(x+(p[0]+7)*s,y);c.fill();
      c.fillStyle='rgba(255,255,255,.5)';c.beginPath();c.moveTo(x+(p[0]-6)*s,y);c.lineTo(x+p[2]*s,y+p[3]*s);c.lineTo(x+p[0]*s,y);c.fill();c.globalAlpha=1});
    c.fillStyle='rgba(255,255,255,'+(.4+.4*Math.sin(T0*3+x))+')';c.fillRect(x+2*s,y-50*s,3,3)},
  obelisk(c,o){const x=o.x,y=o.y,s=o.s||1,w=18*s,h=96*s;shadowE(c,x,y,22*s,7*s,.25);
    c.fillStyle='#b99a62';c.fillRect(x-w*.8,y-10*s,w*1.6,10*s);c.fillStyle='#d9bf86';c.fillRect(x-w*.8,y-10*s,w*1.6,2*s);
    c.fillStyle='#cdb078';c.beginPath();c.moveTo(x-w/2,y-10*s);c.lineTo(x-w*.36,y-h);c.lineTo(x+w*.36,y-h);c.lineTo(x+w/2,y-10*s);c.fill();
    c.fillStyle='rgba(0,0,0,.18)';c.beginPath();c.moveTo(x+w*.05,y-10*s);c.lineTo(x+w*.1,y-h);c.lineTo(x+w*.36,y-h);c.lineTo(x+w/2,y-10*s);c.fill();
    c.fillStyle='#e8d29a';c.beginPath();c.moveTo(x-w*.36,y-h);c.lineTo(x,y-h-16*s);c.lineTo(x+w*.36,y-h);c.fill();
    c.fillStyle='#3a8a8a';for(let k=0;k<5;k++){c.fillRect(x-w*.2,y-22*s-k*14*s,w*.4,3*s);c.fillRect(x-w*.08,y-26*s-k*14*s,w*.16,6*s)}},
  lamp(c,o){const l=o;shadowE(c,l.x,l.y,9,3,.2);c.fillStyle='#2b2a33';c.fillRect(l.x-2.5,l.y-70,5,70);c.fillRect(l.x-9,l.y-76,18,4);c.fillStyle=ENV.d>.1?'#ffe9a8':'#c9b27a';c.fillRect(l.x-6,l.y-70,12,12);c.fillStyle='#2b2a33';c.fillRect(l.x-8,l.y-82,16,6)},
  sign(c,o){const x=o.x,y=o.y;shadowE(c,x,y,14,4,.2);c.fillStyle='#5a3c24';c.fillRect(x-3,y-56,6,56);c.fillStyle='#7a5532';c.fillRect(x-56,y-70,112,32);c.fillStyle='#8d6640';c.fillRect(x-56,y-70,112,5);
    c.fillStyle='#f3e3b8';c.font='700 9.5px system-ui';c.textAlign='center';c.fillText(o.l1,x,y-53);c.fillText(o.l2,x,y-42)},
  fire(c,o,T0){const im=aimg('fire_'+o.t);if(!aok(im))return;const h={camp:58,brazier:84,bonfire:112}[o.t]*(o.s||1);shadowE(c,o.x,o.y,h*.34,h*.09,.25);flameDraw(c,im,o.x,o.y+4,h,T0,o.x*.013)},
  torch(c,o,T0){const x=o.x,y=o.y-40;const ti=aimg('fire_torch');if(aok(ti)){flameDraw(c,ti,x,y+22,66,T0,x*.017);return}c.fillStyle='#3a2c20';c.fillRect(x-3,y,6,14);c.fillStyle='#222';c.fillRect(x-6,y-2,12,4);
    const f=Math.sin(T0*14+x)*2;c.fillStyle='rgba(255,170,60,.9)';c.beginPath();c.moveTo(x-6,y);c.quadraticCurveTo(x+f,y-26,x+6,y);c.fill();c.fillStyle='rgba(255,240,150,.95)';c.beginPath();c.moveTo(x-3,y);c.quadraticCurveTo(x+f*.5,y-15,x+3,y);c.fill()},
  fountain(c,o,T0){const x=o.x,y=o.y;shadowE(c,x,y+8,112,44,.22);
    c.fillStyle='#8b8579';c.beginPath();c.ellipse(x,y+4,104,48,0,0,7);c.fill();c.fillStyle='#b4ad9d';c.beginPath();c.ellipse(x,y-2,104,48,0,0,7);c.fill();c.fillStyle='#6e695f';c.beginPath();c.ellipse(x,y-4,86,38,0,0,7);c.fill();
    const g=c.createLinearGradient(0,y-40,0,y+30);g.addColorStop(0,'#7fd2f0');g.addColorStop(1,'#3f9fcb');c.fillStyle=g;c.beginPath();c.ellipse(x,y-4,80,34,0,0,7);c.fill();
    c.strokeStyle='rgba(255,255,255,.55)';c.lineWidth=2;for(let i=0;i<3;i++){const r=((T0*18+i*22)%66+66)%66;c.globalAlpha=1-r/66;c.beginPath();c.ellipse(x,y-4,r*1.15,r*.5,0,0,7);c.stroke()}c.globalAlpha=1;
    c.fillStyle='#a49d8d';c.fillRect(x-10,y-70,20,66);c.fillStyle='#c6bfae';c.fillRect(x-10,y-70,8,66);c.fillStyle='#b4ad9d';c.beginPath();c.ellipse(x,y-72,34,13,0,0,7);c.fill();c.fillStyle='#7fd2f0';c.beginPath();c.ellipse(x,y-73,27,9,0,0,7);c.fill();
    c.fillStyle='rgba(190,235,255,.8)';for(let i=0;i<10;i++){const a=i/10*6.28+T0*.3,rr=(T0*1.4+i*.3)%1;c.fillRect(x+Math.cos(a)*rr*40-1,y-78-Math.sin(rr*3.14)*34+rr*22,3,3)}},
  prop(c,o,T0){const x=o.x,y=o.y,w=o.w,d=o.d,t=o.t;if(drawPropArt(c,o,T0))return;shadowE(c,x,y,w*.55,d*.3,.22);
    if(t==='locker'){/* cofre de depot estilo Tibia: baúl de madera con bandas de hierro */
      const bw=Math.min(w,58),g=c.createLinearGradient(0,y-30,0,y);g.addColorStop(0,'#8a5a2c');g.addColorStop(1,'#5a3a1c');
      c.fillStyle=g;c.fillRect(x-bw/2,y-30,bw,30);c.fillStyle='#9a6a36';c.beginPath();c.moveTo(x-bw/2,y-30);c.quadraticCurveTo(x,y-52,x+bw/2,y-30);c.fill();
      c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1;for(let k=1;k<4;k++){c.beginPath();c.moveTo(x-bw/2,y-k*7.5);c.lineTo(x+bw/2,y-k*7.5);c.stroke()}
      c.fillStyle='#34343c';c.fillRect(x-bw/2+3,y-44,5,44);c.fillRect(x+bw/2-8,y-44,5,44);c.fillRect(x-bw/2,y-31,bw,3);
      c.fillStyle='#e0b840';c.fillRect(x-3,y-34,6,8);c.fillStyle='#5a4210';c.fillRect(x-1,y-31,2,3)}
    else if(t==='dcounter'||t==='counter'){/* mostrador recto: tabla de madera de frente */
      const bw=t==='counter'?w:Math.min(w,66),g=c.createLinearGradient(0,y-34,0,y);g.addColorStop(0,'#a8743c');g.addColorStop(1,'#6a4424');
      c.fillStyle='rgba(0,0,0,.22)';c.fillRect(x-bw/2+2,y-2,bw,5);
      c.fillStyle=g;c.fillRect(x-bw/2,y-26,bw,26);c.fillStyle='#c48c4c';c.fillRect(x-bw/2-3,y-32,bw+6,8);c.fillStyle='#e0aa66';c.fillRect(x-bw/2-3,y-32,bw+6,2);
      c.fillStyle='rgba(0,0,0,.3)';c.fillRect(x-bw/2,y-24,bw,2);c.fillRect(x-bw/2+bw/3,y-22,2,22);c.fillRect(x-bw/2+2*bw/3,y-22,2,22)}
    else if(t==='divider'){/* separador de casillas: tabique de madera oscura */
      const g=c.createLinearGradient(x-8,0,x+8,0);g.addColorStop(0,'#3e2614');g.addColorStop(.5,'#6a4426');g.addColorStop(1,'#3e2614');
      c.fillStyle=g;c.fillRect(x-8,y-92,16,92);c.fillStyle='#7c5230';c.fillRect(x-9,y-96,18,6);
      c.strokeStyle='rgba(0,0,0,.35)';c.lineWidth=1;for(let k=1;k<6;k++){c.beginPath();c.moveTo(x-8,y-k*15);c.lineTo(x+8,y-k*15);c.stroke()}}
    else if(t==='planter'){/* jardinera frontal con flores */
      const bw=Math.min(w,38);c.fillStyle='rgba(0,0,0,.22)';c.fillRect(x-bw/2+2,y-2,bw,4);
      c.fillStyle='#3f7a34';c.beginPath();c.ellipse(x,y-18,bw/2-1,9,0,0,7);c.fill();
      const fc=o.col?[o.col,'#f4e46a','#f08ac0']:['#e0504a','#f4e46a','#f08ac0'];[-10,0,10].forEach((dx,i)=>{c.fillStyle=fc[i%3];c.beginPath();c.arc(x+dx,y-23-(i===1?3:0),3.4,0,7);c.fill()});
      c.fillStyle='#7a4e2a';c.fillRect(x-bw/2,y-14,bw,14);c.fillStyle='#96663a';c.fillRect(x-bw/2,y-14,bw,3);c.fillStyle='rgba(0,0,0,.28)';c.fillRect(x-bw/2,y-9,bw,1);c.fillRect(x-bw/2,y-4,bw,1)}
    else if(t==='bench'){/* banca de plaza, de frente */
      const bw=Math.min(w,64);c.fillStyle='rgba(0,0,0,.22)';c.fillRect(x-bw/2+2,y-2,bw,5);
      c.fillStyle='#4a2f18';c.fillRect(x-bw/2+4,y-14,6,14);c.fillRect(x+bw/2-10,y-14,6,14);
      c.fillStyle='#8a5a30';c.fillRect(x-bw/2,y-20,bw,8);c.fillStyle='#a9743e';c.fillRect(x-bw/2,y-20,bw,3);
      c.fillStyle='#6a4426';c.fillRect(x-bw/2,y-34,bw,9);c.fillStyle='#855a34';c.fillRect(x-bw/2,y-34,bw,3);c.fillStyle='#4a2f18';c.fillRect(x-bw/2+4,y-27,5,8);c.fillRect(x+bw/2-9,y-27,5,8)}
    else if(t==='barrel'){c.fillStyle='#6a4426';c.fillRect(x-w/2,y-36,w,36);c.fillStyle='#855a34';c.fillRect(x-w/2+4,y-36,w/2-4,36);c.fillStyle='#3a3a42';c.fillRect(x-w/2,y-26,w,3);c.fillRect(x-w/2,y-10,w,3);c.fillStyle='#9a6a3e';c.beginPath();c.ellipse(x,y-36,w/2,7,0,0,7);c.fill()}
    else if(t==='crate'){box(c,x,y,w,32,12,'#b0834e','#8a5f34')}
    else if(t==='table'){const col=o.col||'#8a5a30';c.fillStyle='#4a2f18';c.fillRect(x-w/2+6,y-20,6,20);c.fillRect(x+w/2-12,y-20,6,20);box(c,x,y-14,w,8,d*.75,shadeCss(col,1.2),col);
      c.fillStyle='#e8d9a8';c.fillRect(x-14,y-34,10,6);c.fillStyle='#c0392b';c.fillRect(x+12,y-38,6,10)}
    else if(t==='counter'){const col=o.col||'#7a4a2a';box(c,x,y,w,34,d*.8,shadeCss(col,1.25),col);c.fillStyle='rgba(0,0,0,.25)';for(let k=40;k<w;k+=54)c.fillRect(x-w/2+k,y-30,2,26);if(o.mugs)for(let k=0;k<5;k++){const mx=x-w/2+30+k*((w-60)/4);c.fillStyle='#d8b050';c.fillRect(mx-5,y-d*.8-34,10,12);c.fillStyle='#fff';c.fillRect(mx-5,y-d*.8-36,10,4)}}
    else if(t==='shelf'){const col=o.col||'#7a4fb0';c.fillStyle='#4a2f18';c.fillRect(x-w/2,y-120,w,120);c.fillStyle='#6a4426';c.fillRect(x-w/2+4,y-116,w-8,112);
      for(let r=0;r<4;r++){c.fillStyle='#3a2410';c.fillRect(x-w/2+4,y-112+r*28+24,w-8,4);for(let k=0;k<5;k++){c.fillStyle=k%2?col:shadeCss(col,1.3);c.fillRect(x-w/2+10+k*(w-24)/5,y-110+r*28+8,10,16);}}}
    else if(t==='cauldron'){c.fillStyle='#2e2e36';c.beginPath();c.ellipse(x,y-14,w/2,24,0,0,7);c.fill();c.fillStyle='#4a4a56';c.beginPath();c.ellipse(x,y-26,w/2,16,0,0,7);c.fill();c.fillStyle='#6dff9e';c.beginPath();c.ellipse(x,y-28,w/2-6,12,0,0,7);c.fill();
      c.fillStyle='rgba(200,255,220,.8)';for(let k=0;k<4;k++){const f=(T0*.8+k*.25)%1;c.fillRect(x-14+k*9,y-30-f*30,3,3)}}
    else if(t==='anvil'){c.fillStyle='#3c3c46';c.fillRect(x-14,y-18,28,18);c.fillStyle='#6a6a78';c.fillRect(x-26,y-34,52,16);c.fillRect(x+16,y-30,16,8);c.fillStyle='#9a9aa8';c.fillRect(x-26,y-34,52,3)}
    else if(t==='forge'){box(c,x,y,w,70,36,'#6a6470','#4a4650');c.fillStyle='#120a08';c.fillRect(x-w/2+14,y-56,w-28,36);const f=.7+.3*Math.sin(T0*9);c.fillStyle='rgba(255,'+(120+f*60|0)+',30,.95)';c.fillRect(x-w/2+18,y-34,w-36,14);c.fillStyle='rgba(255,230,120,.9)';c.fillRect(x-w/2+30,y-30,w-60,6);c.fillStyle='#3a3640';c.fillRect(x+w/2-26,y-120,20,52)}
    else if(t==='rack'){c.fillStyle='#4a2f18';c.fillRect(x-w/2,y-110,w,110);c.fillStyle='#35210f';c.fillRect(x-w/2+4,y-106,w-8,102);
      for(let k=0;k<Math.floor(w/26);k++){c.fillStyle='#cfd6e0';c.fillRect(x-w/2+12+k*26,y-96,5,74);c.fillStyle='#8a5a30';c.fillRect(x-w/2+8+k*26,y-26,13,5)}}
    else if(t==='fireplace'){box(c,x,y,w,90,30,'#7a747e','#5a545e');c.fillStyle='#0e0806';c.fillRect(x-w/2+16,y-70,w-32,56);const f=.7+.3*Math.sin(T0*10);
      c.fillStyle='rgba(255,'+(110+f*70|0)+',30,.95)';c.beginPath();c.moveTo(x-w/2+22,y-16);c.quadraticCurveTo(x,y-80-f*14,x+w/2-22,y-16);c.fill();c.fillStyle='rgba(255,236,150,.9)';c.beginPath();c.moveTo(x-18,y-16);c.quadraticCurveTo(x,y-56,x+18,y-16);c.fill()}
    else if(t==='dummy'){c.fillStyle='#4a2f18';c.fillRect(x-4,y-70,8,70);c.fillStyle='#6a4426';c.fillRect(x-22,y-12,44,12);c.fillStyle='#c9a36a';c.beginPath();c.ellipse(x,y-52,15,22,0,0,6.3);c.fill();c.strokeStyle='#8a6a3a';c.lineWidth=2;c.stroke();c.fillStyle='#a8844a';c.fillRect(x-26,y-60,52,7);c.fillStyle='#c0392b';c.beginPath();c.arc(x,y-52,7,0,6.3);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(x,y-52,3.5,0,6.3);c.fill()}
    else if(t==='statue'){const col=o.col||'#9a9aa8';c.fillStyle=shadeCss(col,.7);c.fillRect(x-22,y-14,44,14);c.fillStyle=col;c.fillRect(x-15,y-64,30,50);c.beginPath();c.arc(x,y-76,11,0,6.3);c.fill();c.fillRect(x-24,y-62,10,30);c.fillRect(x+14,y-62,10,30);c.fillStyle=shadeCss(col,1.3);c.fillRect(x-15,y-64,6,50);c.fillStyle='rgba(0,0,0,.18)';c.fillRect(x+6,y-64,9,50)}
    else if(t==='counter'){box(c,x,y,w,40,Math.min(o.d||60,60)*.8,'#d8b25a','#8a5a2a');c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-w/2+4,y-8,w-8,3);c.fillStyle='#fff3c8';c.beginPath();c.ellipse(x-8,y-44,6,2.5,0,0,7);c.fill();c.fillStyle='#e8c15a';c.beginPath();c.ellipse(x+10,y-44,6,2.5,0,0,7);c.fill()}
    else if(t==='bed'){const col=o.col||'#b04a4a';box(c,x,y,w,26,d*.7,'#e8dcc8',col);c.fillStyle='#fff';c.fillRect(x-w/2+6,y-34,w*.3,10)}
    else if(t==='chest'){box(c,x,y,w,28,14,'#b0834e','#7a5230');c.fillStyle='#e8c15a';c.fillRect(x-4,y-24,8,10);c.fillRect(x-w/2,y-18,w,3)}
    else if(t==='vault'){box(c,x,y,w,120,26,'#9a9aa8','#6a6a78');c.fillStyle='#3c3c46';c.beginPath();c.arc(x,y-58,34,0,7);c.fill();c.fillStyle='#c9c9d6';c.beginPath();c.arc(x,y-58,26,0,7);c.fill();c.fillStyle='#e8c15a';c.fillRect(x-4,y-80,8,44);c.fillRect(x-22,y-62,44,8)}
    else if(t==='banner'){c.fillStyle='#4a2f18';c.fillRect(x-w/2,y-130,w,5);c.fillStyle=o.col||'#c9a64a';c.fillRect(x-w/2+4,y-125,w-8,84);c.beginPath();c.moveTo(x-w/2+4,y-41);c.lineTo(x,y-26);c.lineTo(x+w/2-4,y-41);c.fill();c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x-3,y-110,6,40)}
    else if(t==='stool'){c.fillStyle='#4a2f18';c.fillRect(x-9,y-12,4,12);c.fillRect(x+5,y-12,4,12);c.fillStyle='#8a5a30';c.beginPath();c.ellipse(x,y-14,w/2,7,0,0,7);c.fill();c.fillStyle='#a9743e';c.beginPath();c.ellipse(x,y-15,w/2-3,5,0,0,7);c.fill()}
    else if(t==='cask'){c.fillStyle='#6a4426';c.beginPath();c.ellipse(x,y-26,w/2,30,0,0,7);c.fill();c.fillStyle='#855a34';c.beginPath();c.ellipse(x-6,y-28,w/2-8,26,0,0,7);c.fill();c.fillStyle='#3a3a42';c.fillRect(x-w/2+2,y-38,w-4,3);c.fillRect(x-w/2+2,y-18,w-4,3);c.fillStyle='#d8b050';c.fillRect(x-4,y-14,8,8);c.fillStyle='#2a1a0c';c.fillRect(x-2,y-10,4,6)}
    else if(t==='sacks'){[[-14,0,.9],[12,2,1],[-2,-14,.85]].forEach(a=>{c.fillStyle='#b99a64';c.beginPath();c.ellipse(x+a[0],y-16*a[2]+a[1]-(a[1]<0?12:0),15*a[2],17*a[2],0,0,7);c.fill();c.fillStyle='#8e7448';c.fillRect(x+a[0]-5,y-31*a[2]+a[1]-(a[1]<0?12:0),10,4)})}
    else if(t==='plant'){c.fillStyle='#6a3a22';c.fillRect(x-10,y-16,20,16);c.fillStyle='#8a4e2e';c.fillRect(x-12,y-18,24,5);for(let k=0;k<7;k++){const a=-1.2+k*.4;c.strokeStyle=k%2?'#4a9a4a':'#6cc06c';c.lineWidth=4;c.beginPath();c.moveTo(x,y-18);c.quadraticCurveTo(x+Math.sin(a)*14,y-34,x+Math.sin(a)*24,y-26-Math.cos(a)*12);c.stroke()}}
    else if(t==='candles'){c.fillStyle='#2e2a30';c.fillRect(x-3,y-44,6,44);c.fillRect(x-12,y,24,3);c.fillRect(x-14,y-46,28,4);for(let k=-1;k<=1;k++){c.fillStyle='#efe6c8';c.fillRect(x+k*10-2,y-58,5,12);const f=.7+.3*Math.sin(T0*9+k);c.fillStyle='rgba(255,'+(170+f*50|0)+',70,.95)';c.beginPath();c.ellipse(x+k*10,y-64,3,5+f*2,0,0,7);c.fill()}}
    else if(t==='chandelier'){const cy=y-150;c.strokeStyle='#2e2a30';c.lineWidth=2;c.beginPath();c.moveTo(x,cy-40);c.lineTo(x,cy);c.stroke();c.lineWidth=5;c.beginPath();c.ellipse(x,cy+4,34,9,0,0,7);c.stroke();for(let k=0;k<5;k++){const px=x-30+k*15,fl=.7+.3*Math.sin(T0*8+k*1.7);c.fillStyle='#efe6c8';c.fillRect(px-2,cy-6+ (k%2?3:0),4,9);c.fillStyle='rgba(255,'+(180+fl*50|0)+',80,.95)';c.beginPath();c.ellipse(px,cy-10+(k%2?3:0),3,5+fl*2,0,0,7);c.fill()}}
    else if(t==='bookshelf'){const col=o.col||'#8a5a30';c.fillStyle='#3a2410';c.fillRect(x-w/2,y-128,w,128);c.fillStyle='#5a3a1e';c.fillRect(x-w/2+4,y-124,w-8,120);const bc=['#a33a3a','#3a5fa3','#3a8a4a','#c9a64a','#7a4fb0','#8a6a4a'];
      for(let r=0;r<4;r++){c.fillStyle='#2a1a0c';c.fillRect(x-w/2+4,y-100+r*28,w-8,4);let px=x-w/2+8;for(let k=0;px<x+w/2-12;k++){const bw=6+((r*7+k*5)%5),bh=18+((k*3+r)%3)*3;c.fillStyle=bc[(k+r*2)%6];c.fillRect(px,y-100+r*28-bh,bw,bh);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(px,y-100+r*28-bh,2,bh);px+=bw+1}}}
    else if(t==='herbs'){c.fillStyle='#4a2f18';c.fillRect(x-w/2,y-146,w,5);for(let k=0;k<5;k++){const px=x-w/2+10+k*(w-20)/4;c.strokeStyle='#6a5a3a';c.lineWidth=1.5;c.beginPath();c.moveTo(px,y-142);c.lineTo(px,y-124);c.stroke();c.fillStyle=['#6a9a4a','#8a6ab0','#a0a040','#5a8a5a','#b06a8a'][k];c.beginPath();c.moveTo(px-6,y-124);c.lineTo(px+6,y-124);c.lineTo(px+2,y-96);c.lineTo(px-2,y-96);c.fill()}}
    else if(t==='potions'){box(c,x,y,w,32,d*.7,'#9a6a3a','#7a4a24');const cs=['#ff6aa8','#6ad0ff','#8aff8a','#c08aff','#ffd24a'];for(let k=0;k<5;k++){const px=x-w/2+10+k*(w-20)/4,hh=14+(k%2)*6;c.fillStyle=cs[k];c.fillRect(px-4,y-38-hh,8,hh);c.fillStyle='#e8e8f0';c.fillRect(px-2,y-42-hh,4,5);c.fillStyle='rgba(255,255,255,.5)';c.fillRect(px-3,y-36-hh,2,hh-4)}}
    else if(t==='desk'){const col=o.col||'#c9a64a';box(c,x,y,w,34,d*.8,shadeCss(col,1.25),col);c.fillStyle='rgba(0,0,0,.22)';for(let k=34;k<w;k+=52)c.fillRect(x-w/2+k,y-30,2,26);c.fillStyle='#efe6c8';c.fillRect(x-w/2+18,y-44,22,12);c.fillStyle='#2a2a30';c.fillRect(x+w/2-30,y-44,8,10);c.strokeStyle='#fff';c.lineWidth=1.5;c.beginPath();c.moveTo(x+w/2-26,y-44);c.lineTo(x+w/2-18,y-62);c.stroke();c.fillStyle='#e8c15a';c.beginPath();c.ellipse(x,y-38,6,2.5,0,0,7);c.fill();c.beginPath();c.ellipse(x+10,y-40,6,2.5,0,0,7);c.fill()}
    else if(t==='goldpile'){c.fillStyle='#b8902a';c.beginPath();c.moveTo(x-28,y);c.quadraticCurveTo(x,y-46,x+28,y);c.fill();c.fillStyle='#e8c15a';for(let k=0;k<14;k++){c.fillRect(x-22+((k*13)%44),y-6-((k*7)%22),5,3)}const sp=(T0*2)%1;c.fillStyle='rgba(255,255,255,'+(1-sp)+')';c.fillRect(x-6+Math.sin(T0*3)*10,y-26-sp*10,3,3)}
    else if(t==='column'){c.fillStyle='#6a6a76';c.fillRect(x-w/2-4,y-12,w+8,12);c.fillStyle='#8a8a96';c.fillRect(x-w/2,y-132,w,122);c.fillStyle='#a8a8b4';c.fillRect(x-w/2,y-132,w*.35,122);c.fillStyle='#6a6a76';c.fillRect(x-w/2-4,y-140,w+8,10);c.fillStyle='rgba(0,0,0,.18)';for(let k=20;k<120;k+=24)c.fillRect(x-w/2,y-130+k,w,2)}
    else if(t==='lantern'){c.fillStyle='#2e2a30';c.fillRect(x-2,y-30,4,30);c.fillRect(x-9,y-4,18,4);c.fillStyle='#2e2a30';c.fillRect(x-9,y-52,18,22);c.fillStyle='rgba(255,210,120,.95)';c.fillRect(x-6,y-49,12,16)}
    else if(t==='shield'){const yy=y-92;c.fillStyle='#4a2f18';c.beginPath();c.arc(x,yy,24,0,7);c.fill();c.fillStyle=o.col||'#a33a3a';c.beginPath();c.arc(x,yy,20,0,7);c.fill();c.fillStyle='#c9c9d6';c.beginPath();c.arc(x,yy,6,0,7);c.fill();c.fillRect(x-3,yy-20,6,40);c.fillStyle='#cfd6e0';c.fillRect(x-34,yy-4,68,3);c.fillRect(x-30,yy+3,60,2)}
    else if(t==='bellows'){c.fillStyle='#4a2f18';c.fillRect(x-20,y-10,40,10);c.fillStyle='#7a4a2a';c.beginPath();c.moveTo(x-20,y-10);c.lineTo(x+16,y-24);c.lineTo(x+16,y-6);c.lineTo(x-20,y-2);c.fill();c.fillStyle='#3a3a42';c.fillRect(x+16,y-18,16,5)}
    else if(t==='trough'){box(c,x,y,w,26,d*.8,'#9aa8b8','#6a5a4a');c.fillStyle='#4a90c8';c.fillRect(x-w/2+6,y-34,w-12,d*.8-8);c.fillStyle='rgba(255,255,255,.4)';c.fillRect(x-w/2+14,y-34,18,2)}
    else if(t==='coal'){c.fillStyle='#1c1a20';c.beginPath();c.moveTo(x-26,y);c.quadraticCurveTo(x,y-34,x+26,y);c.fill();c.fillStyle='#3a3640';for(let k=0;k<8;k++)c.fillRect(x-18+((k*11)%36),y-4-((k*5)%16),5,4);c.fillStyle='rgba(255,120,40,'+(.5+.4*Math.sin(T0*6))+')';c.fillRect(x-4,y-14,4,3)}
    else if(t==='stove'){box(c,x,y,w,56,24,'#3a3640','#26242c');c.fillStyle='#120a08';c.fillRect(x-w/2+10,y-34,w-20,18);const f=.6+.4*Math.sin(T0*9);c.fillStyle='rgba(255,'+(120+f*60|0)+',40,.95)';c.fillRect(x-w/2+14,y-28,w-28,8);c.fillStyle='#3a3640';c.fillRect(x+w/2-14,y-110,10,54)}
    else if(t==='mat'){c.fillStyle='#3a2a1e';c.fillRect(x-w/2,y-d,w,d);c.fillStyle=o.col||'#8a3a3a';c.fillRect(x-w/2+3,y-d+3,w-6,d-6);c.fillStyle='rgba(255,230,150,.6)';c.fillRect(x-w/2+7,y-d+7,w-14,2);c.fillRect(x-w/2+7,y-5,w-14,2);for(let k=0;k<w;k+=6){c.fillStyle='#d8c090';c.fillRect(x-w/2+k,y-d-3,2,3);c.fillRect(x-w/2+k,y,2,3)}}
    else if(t==='pelt'){c.fillStyle=o.col||'#6a4a30';c.beginPath();c.ellipse(x,y-d/2,w/2,d/2,0,0,7);c.fill();c.fillStyle='rgba(255,255,255,.12)';c.beginPath();c.ellipse(x-6,y-d/2-4,w/3,d/4,0,0,7);c.fill();c.fillStyle='#2a1e14';c.beginPath();c.arc(x+w/2-10,y-d/2,7,0,7);c.fill();c.fillRect(x-w/2-6,y-d/2-3,8,6);c.fillRect(x+w/2-4,y-d/2-14,6,6)}
    else if(t==='painting'){const yy=y-100,col=o.col||'#4a6a9a';c.fillStyle='#5a3a1e';c.fillRect(x-w/2-4,yy-30,w+8,56);c.fillStyle='#c9a64a';c.fillRect(x-w/2-2,yy-28,w+4,52);c.fillStyle=col;c.fillRect(x-w/2+2,yy-24,w-4,44);c.fillStyle=shadeCss(col,1.4);c.fillRect(x-w/2+2,yy-24,w-4,18);c.fillStyle=shadeCss(col,.6);c.beginPath();c.moveTo(x-w/2+2,yy+20);c.lineTo(x-6,yy-4);c.lineTo(x+8,yy+10);c.lineTo(x+w/2-2,yy-8);c.lineTo(x+w/2-2,yy+20);c.fill();c.fillStyle='#ffe9a0';c.beginPath();c.arc(x+w/4,yy-12,5,0,7);c.fill()}
    else if(t==='clock'){const yy=y-110;c.fillStyle='#4a2f18';c.fillRect(x-14,yy-34,28,64);c.fillStyle='#6a4426';c.fillRect(x-11,yy-31,22,58);c.fillStyle='#f0e6c8';c.beginPath();c.arc(x,yy-14,9,0,7);c.fill();c.strokeStyle='#2a1e14';c.lineWidth=2;c.beginPath();c.moveTo(x,yy-14);c.lineTo(x+Math.sin(T0*.2)*6,yy-14-Math.cos(T0*.2)*6);c.moveTo(x,yy-14);c.lineTo(x+4,yy-14);c.stroke();c.fillStyle='#d8b050';const sw=Math.sin(T0*3)*5;c.fillRect(x-1+sw,yy+8,3,14);c.beginPath();c.arc(x+sw,yy+24,4,0,7);c.fill()}
    else if(t==='curtain'){const yy=y-120;c.fillStyle='#3a2410';c.fillRect(x-w/2-4,yy-20,w+8,5);const col=o.col||'#8a2a3a';c.fillStyle=col;c.fillRect(x-w/2,yy-15,w*.3,80);c.fillRect(x+w/2-w*.3,yy-15,w*.3,80);c.fillStyle='rgba(0,0,0,.25)';for(let k=6;k<w*.3;k+=8){c.fillRect(x-w/2+k,yy-15,2,80);c.fillRect(x+w/2-w*.3+k,yy-15,2,80)}c.fillStyle='#d8b050';c.fillRect(x-w/2+w*.3-3,yy+20,6,6);c.fillRect(x+w/2-w*.3-3,yy+20,6,6)}
    else if(t==='map'){const yy=y-96;c.fillStyle='#4a2f18';c.fillRect(x-w/2-3,yy-30,w+6,5);c.fillRect(x-w/2-3,yy+26,w+6,5);c.fillStyle='#e6d6a8';c.fillRect(x-w/2,yy-26,w,52);c.strokeStyle='#8a6a3a';c.lineWidth=1.5;c.beginPath();c.moveTo(x-w/2+8,yy+8);c.quadraticCurveTo(x-10,yy-18,x+8,yy);c.quadraticCurveTo(x+20,yy+16,x+w/2-8,yy-12);c.stroke();c.fillStyle='#c0392b';c.fillRect(x+4,yy-4,6,6)}
    else if(t==='altar'){box(c,x,y,w,50,30,'#5a2a34','#3a1a24');c.fillStyle='#ff4a4a';c.beginPath();c.arc(x,y-70,14,0,7);c.fill();c.fillStyle='rgba(255,100,100,'+(.4+.3*Math.sin(T0*4))+')';c.beginPath();c.arc(x,y-70,24,0,7);c.fill()}
  }
};
function shadeCss(hex,k){const m=hex.match(/\w\w/g).map(v=>Math.min(255,Math.round(parseInt(v,16)*k)));return 'rgb('+m.join(',')+')'}

/* ---------- muros, puertas, techos ---------- */
function wallColors(L,i){const wi=L.winfo.get(i);if(wi)return wi.b.wall;
  const s=L.wallStyle;return s==='city'?[150,146,152]:s==='dung'?[88,82,96]:s==='cave'?[84,74,70]:[124,94,66]}
const WSTY={A:{face:[236,224,190],trim:[96,60,38],k:'plaster'},B:{face:[150,152,172],trim:[226,184,64],k:'stone'},C:{face:[150,104,62],trim:[96,62,36],k:'logs'},D:{face:[206,140,142],trim:[120,70,70],k:'brick'},E:{face:[140,138,142],trim:[96,64,44],k:'stone',grille:1},F:{face:[170,150,196],trim:[110,60,150],k:'stone'},G:{face:[96,106,98],trim:[70,130,90],k:'stone'},H:{face:[122,104,92],trim:[130,200,230],k:'stone'},I:{face:[110,104,128],trim:[160,130,200],k:'stone'}};
const DUNGB={sewer:{ws:'G',mass:1,wall:[96,106,98]},mine:{ws:'H',mass:1,wall:[122,104,92]},crypt:{ws:'I',mass:1,wall:[110,104,128]}};
function hsh(a,b){let h=(a*374761393+b*668265263)>>>0;h=((h^(h>>>13))*1274126177)>>>0;return(h&255)/255}
function styledWall(c,L,tx,ty,X,Y,sh,WH,showFace,wi){
  const b=wi.b,s=WSTY[b.ws],fc=b.wc||s.face,top=shade(fc,1.18),T0=Y-sh-WH,trim=s.trim,iswall=(x,y)=>{const q=L.winfo.get(y*L.w+x);return q&&q.b===b||(L.getSpec&&0)};
  const nb=(x,y)=>{const t=L.get(x,y);if(b.mass)return t===T.WALL||t===T.ROCK;if(t===T.WALL)return(L.winfo.get(y*L.w+x)||{}).b===b;const q=L.sp(x,y);return !!(q&&q.k==='door'&&q.b===b)};
  // tapa delgada (solo una franja por muro)
  const CT=30,nL=nb(tx-1,ty),nR=nb(tx+1,ty),nU=nb(tx,ty-1),cx0=X+(TS-CT)/2,rects=[];
  if(b.mass)rects.push([X,T0,TS,TS]);else{
  if(nL||nR||!nU)rects.push([nL?X:cx0,T0+TS-CT,(nR?X+TS:cx0+CT)-(nL?X:cx0),CT]);
  if(nU||!(nL||nR))rects.push([cx0,nU?T0:T0+TS-CT,CT,(nU?TS:CT)])}
  rects.forEach(r=>{const[rx,ry,rw,rh]=r;
    c.fillStyle=rgb(top);c.fillRect(rx,ry,rw+.5,rh+.5);
    c.fillStyle='rgba(0,0,0,.05)';for(let k=0;k<rw;k+=8)c.fillRect(rx+k,ry+(hsh(tx*8+k,ty)*rh|0),4,2);
    if(b.mass){for(let k=0;k<7;k++){const hx=hsh(tx*11+k,ty*5),hy=hsh(tx*3,ty*13+k);c.fillStyle=k%3===0?rgb(shade(trim,.9)):'rgba(0,0,0,.18)';c.fillRect(rx+(hx*(rw-8)|0),ry+(hy*(rh-8)|0),k%3===0?4:8,k%3===0?4:5)}return}
    const horiz=rw>=rh;c.fillStyle=rgb(shade(fc,.8));
    if(horiz){c.fillRect(rx,ry+rh/2-3,rw,6);c.fillStyle=rgb(trim);for(let k=4;k<rw;k+=12)c.fillRect(rx+k,ry+rh/2-1,6,3)}
    else{c.fillRect(rx+rw/2-3,ry,6,rh);c.fillStyle=rgb(trim);for(let k=4;k<rh;k+=12)c.fillRect(rx+rw/2-1,ry+k,3,6)}
    c.fillStyle='rgba(255,255,255,.5)';c.fillRect(rx,ry,rw,2);if(horiz?!nL:!nU)c.fillRect(rx,ry,horiz?2:rw,horiz?rh:2);if(!horiz)c.fillRect(rx,ry,2,rh);
    c.fillStyle='rgba(0,0,0,.3)';c.fillRect(rx,ry+rh-2,rw,2);if(horiz?!nR:1)c.fillRect(rx+rw-2,ry,2,rh)});
  if(!showFace)return;
  const fy=Y+TS-sh-WH,k=s.k,bh=k==='logs'?10:12,col=shade(fc,.86);
  c.fillStyle=rgb(col);c.fillRect(X,fy,TS+.5,WH);
  if(k==='stone'||k==='brick'){const o2=(ty*3+tx)&1;for(let r=0,yy=0;yy<WH;yy+=bh,r++){c.fillStyle='rgba(0,0,0,.26)';c.fillRect(X,fy+yy+bh-2,TS,2);for(let xx=((r+o2)&1)?14:0;xx<TS;xx+=28){c.fillRect(X+xx,fy+yy,2,bh-2)}
      for(let xx=0;xx<TS;xx+=14){const v=hsh(tx*9+xx,ty*7+r);c.fillStyle=v<.3?'rgba(255,255,255,.10)':v>.75?'rgba(0,0,0,.10)':'rgba(0,0,0,0)';c.fillRect(X+xx,fy+yy,14,bh-2)}}}
  else if(k==='logs'){for(let yy=0;yy<WH;yy+=bh){c.fillStyle='rgba(255,255,255,.18)';c.fillRect(X,fy+yy,TS,2);c.fillStyle='rgba(0,0,0,.34)';c.fillRect(X,fy+yy+bh-3,TS,3);for(let xx=(hsh(tx,yy)*20|0);xx<TS;xx+=26+(hsh(xx,ty)*10|0)){c.fillStyle='rgba(0,0,0,.25)';c.fillRect(X+xx,fy+yy+4,3,2)}}}
  else{ // yeso con vigas
    c.fillStyle='rgba(0,0,0,.05)';for(let xx=0;xx<TS;xx+=6)c.fillRect(X+xx,fy+(hsh(tx*7+xx,ty)*WH|0),3,2);
    c.fillStyle=rgb(trim);c.fillRect(X,fy,4,WH);c.fillRect(X+TS-4,fy,4,WH);c.fillRect(X,fy+WH*.5|0,TS,4);
    c.strokeStyle=rgb(trim);c.lineWidth=4;c.beginPath();if((tx+ty)&1){c.moveTo(X+4,fy+WH*.5);c.lineTo(X+TS/2,fy+4)}else{c.moveTo(X+TS-4,fy+WH*.5);c.lineTo(X+TS/2,fy+4)}c.stroke()}
  // banda superior ornamental y zócalo
  c.fillStyle=rgb(trim);c.fillRect(X,fy,TS+.5,4);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(X,fy,TS,1);
  if(k==='plaster'||k==='logs'){c.fillStyle=rgb(shade(trim,.7));c.fillRect(X,fy+WH-7,TS+.5,7)}else{c.fillStyle=rgb(shade(fc,.55));c.fillRect(X,fy+WH-7,TS+.5,7);c.fillStyle='rgba(255,255,255,.18)';c.fillRect(X,fy+WH-7,TS,1)}
  c.fillStyle='rgba(0,0,0,.3)';c.fillRect(X,Y+TS-sh-3,TS,3);
  if(wi.win){const lit=ENV.d>.12||L.interior,wx=X+14,wy=fy+11,ww=36,wh=26;
    if(s.k==='plaster'||s.k==='logs'||s.k==='brick'){c.fillStyle=rgb(shade(trim,1.4));c.fillRect(wx-9,wy,9,wh);c.fillRect(wx+ww,wy,9,wh);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(wx-6,wy+4,3,wh-8);c.fillRect(wx+ww+3,wy+4,3,wh-8)}
    c.fillStyle='#2a2430';c.fillRect(wx-3,wy-3,ww+6,wh+6);c.fillStyle=lit?'#ffd987':'#8fc4e8';c.fillRect(wx,wy,ww,wh);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(wx,wy,ww,6);
    c.fillStyle='#2a2430';if(s.grille||s.k==='stone'){for(let xx=wx+9;xx<wx+ww;xx+=9)c.fillRect(xx,wy,3,wh);c.fillRect(wx,wy+wh/2-1,ww,3)}else{c.fillRect(wx+ww/2-1,wy,3,wh);c.fillRect(wx,wy+wh/2-1,ww,3)}
    c.fillStyle=rgb(shade(fc,.6));c.fillRect(wx-6,wy+wh+3,ww+12,5);c.fillStyle='rgba(255,255,255,.3)';c.fillRect(wx-6,wy+wh+3,ww+12,1)}
}
function drawWallBlock(c,L,tx,ty,alpha,door,bb){
  const i=ty*L.w+tx,X=tx*TS,Y=ty*TS,sh=L.ht[i]*ELEV,st=L.wallStyle;let wi=L.winfo.get(i)||(bb&&bb.ws?{b:bb,win:false}:null);if(!wi&&(st==='dung'||st==='cave'))wi={b:DUNGB[L.style==='sewer'?'sewer':L.style==='mine'?'mine':'crypt'],win:false};
  const WH=wi?52:(st==='city'?60:(st==='int'?52:46)),col=wi?wi.b.wall:wallColors(L,i);
  const south=L.get(tx,ty+1),showFace=door||(south!==T.WALL&&south!==T.ROCK);
  c.save();if(alpha<1)c.globalAlpha=alpha;
  if(wi&&wi.b.ws){styledWall(c,L,tx,ty,X,Y,sh,WH,showFace,wi);c.restore();return}
  c.fillStyle=rgb(shade(col,1.12));c.fillRect(X,Y-sh-WH,TS+.5,TS+.5);
  c.fillStyle='rgba(255,255,255,.22)';c.fillRect(X,Y-sh-WH,TS,3);
  if(wi||st==='city'){c.fillStyle='rgba(0,0,0,.14)';for(let k=0;k<TS;k+=16)c.fillRect(X+k,Y-sh-WH+4,2,TS-8)}
  if(showFace){const fy=Y+TS-sh-WH;c.fillStyle=rgb(shade(col,.78));c.fillRect(X,fy,TS+.5,WH);
    c.fillStyle='rgba(0,0,0,.22)';const bh=wi?13:15;for(let k=bh;k<WH;k+=bh)c.fillRect(X,fy+k,TS,2);
    const o2=(ty*3+tx)%2;for(let k=0,r=0;k<WH;k+=bh,r++){for(let xx=((r+o2)&1)?16:0;xx<TS;xx+=32)c.fillRect(X+xx,fy+k,2,bh)}
    c.fillStyle='rgba(0,0,0,.28)';c.fillRect(X,Y+TS-sh-4,TS,4);
    if(wi&&wi.win){c.fillStyle='#2a2430';c.fillRect(X+13,fy+8,38,28);const lit=ENV.d>.12||L.interior;c.fillStyle=lit?'#ffd987':'#8fc4e8';c.fillRect(X+16,fy+11,32,22);c.fillStyle='rgba(255,255,255,.35)';c.fillRect(X+16,fy+11,32,5);c.fillStyle='#2a2430';c.fillRect(X+31,fy+11,3,22);c.fillRect(X+16,fy+21,32,3);c.fillStyle='#5a3c24';c.fillRect(X+10,fy+36,44,4)}}
  c.restore();
}
function drawDoor(c,L,sp,alpha){
  const X=sp.tx*TS,Y=sp.ty*TS,i=sp.ty*L.w+sp.tx,sh=L.ht[i]*ELEV,op=sp.open;
  if(sp.dir==='ns'){
    drawWallBlock(c,L,sp.tx,sp.ty,alpha,true,sp.b);
    const WH=L.winfo.size&&L.buildings.length?52:(L.wallStyle==='city'?60:46),fy=Y+TS-sh-WH,dh=WH-10;
    c.save();if(alpha<1)c.globalAlpha=alpha;
    c.fillStyle='#120e0a';c.fillRect(X+6,fy+10,TS-12,dh);
    const vis=dh*(1-op);c.fillStyle='#6a4426';c.fillRect(X+6,fy+10,TS-12,vis);c.fillStyle='#855a34';c.fillRect(X+6,fy+10,(TS-12)/2,vis);
    c.fillStyle='#2e2a30';for(let k=14;k<vis;k+=14)c.fillRect(X+6,fy+10+k,TS-12,3);c.fillStyle='#d8b050';if(vis>20)c.fillRect(X+TS-18,fy+10+vis*.55,5,5);
    c.fillStyle='rgba(0,0,0,.35)';c.fillRect(X+6,fy+10,TS-12,3);
    if(vis>24){const kind=(sp.b&&sp.b.id)||'';const iron=kind==='banco'||kind==='herreria'||kind==='torre',fancy=kind==='alquimia'||kind==='taberna';
      c.fillStyle='rgba(0,0,0,.18)';for(let k=X+17;k<X+TS-8;k+=11)c.fillRect(k,fy+10,1,vis);
      c.fillStyle=iron?'#3a3a44':'#2a1e14';c.fillRect(X+6,fy+10+vis*.18,TS-12,3);c.fillRect(X+6,fy+10+vis*.72,TS-12,3);
      c.fillStyle=iron?'#8a8a98':'#c9a64a';for(const q of[.18,.72]){c.fillRect(X+8,fy+9+vis*q,5,6);}
      if(iron){c.fillStyle='#8a8a98';for(let k=0;k<4;k++)for(let r=0;r<3;r++)c.fillRect(X+14+k*11,fy+16+r*(vis-12)/3,3,3)}
      if(fancy){c.fillStyle='rgba(255,230,150,.9)';c.fillRect(X+TS/2-6,fy+14,12,9);c.fillStyle='#2a1e14';c.fillRect(X+TS/2-4,fy+16,8,5);c.fillStyle=kind==='alquimia'?'#9a6aff':'#d8b050';c.fillRect(X+TS/2-1,fy+17,2,3)}
      c.fillStyle='#e8d890';c.fillRect(X+TS-19,fy+10+vis*.55-1,7,7);c.fillStyle='#2a1e14';c.fillRect(X+TS-17,fy+10+vis*.55+1,3,3);
      c.fillStyle='#120e0a';c.beginPath();c.moveTo(X+6,fy+10);c.lineTo(X+6,fy+16);c.lineTo(X+14,fy+10);c.fill();c.beginPath();c.moveTo(X+TS-6,fy+10);c.lineTo(X+TS-6,fy+16);c.lineTo(X+TS-14,fy+10);c.fill()}
    if(sp.b&&sp.b.ws){const tr=WSTY[sp.b.ws].trim;c.fillStyle=rgb(tr);c.fillRect(X+2,fy+6,TS-4,5);c.fillRect(X+2,fy+6,5,dh+6);c.fillRect(X+TS-7,fy+6,5,dh+6);c.fillStyle='rgba(255,255,255,.3)';c.fillRect(X+2,fy+6,TS-4,1)}c.restore();
  }else{
    const WH=L.wallStyle==='city'?60:46,cx=X+TS/2,by=Y+TS*.5-sh;c.save();if(alpha<1)c.globalAlpha=alpha;
    const hh=WH*(1-op);if(hh>2){c.fillStyle='#6a4426';c.fillRect(cx-8,by-hh,16,hh);c.fillStyle='#855a34';c.fillRect(cx-8,by-hh,6,hh);c.fillStyle='#2e2a30';for(let k=12;k<hh;k+=14)c.fillRect(cx-8,by-hh+k,16,3);
      c.fillStyle='#8a5a30';c.beginPath();c.moveTo(cx-8,by-hh);c.lineTo(cx+8,by-hh);c.lineTo(cx+8,by-hh-8);c.lineTo(cx-8,by-hh-8);c.fill()}
    c.restore();
  }
}
function drawRoofRaw(c,L,b){
  const x0=b.tx*TS,y0=b.ty*TS,w=b.w*TS,h=b.h*TS,sh=b.ht*ELEV,WH=52;
  c.save();const oy=-sh-WH-18;
  const r1=b.roof,r2=b.roof2||shade(b.roof,.75);
  c.fillStyle='rgba(20,24,40,.25)';c.fillRect(x0-6,y0+oy+12+h*.15,w+12,h);
  // faldón norte (oscuro) y sur (claro) con cumbrera horizontal
  const ry=y0+oy+h*.5;
  c.fillStyle=rgb(r2);c.fillRect(x0-8,y0+oy,w+16,h*.5);
  c.fillStyle=rgb(r1);c.fillRect(x0-8,ry,w+16,h*.5+10);
  c.fillStyle='rgba(0,0,0,.18)';for(let k=0;k<w+16;k+=28){c.fillRect(x0-8+k,y0+oy,2,h*.5);c.fillRect(x0-8+k+14,ry,2,h*.5+10)}
  c.fillStyle='rgba(0,0,0,.25)';for(let k=0;k<h*.5;k+=14)c.fillRect(x0-8,y0+oy+k,w+16,2);for(let k=0;k<h*.5+10;k+=14)c.fillRect(x0-8,ry+k,w+16,2);
  c.fillStyle='rgba(255,255,255,.4)';c.fillRect(x0-8,ry-5,w+16,10); // nieve en la cumbrera
  c.fillStyle='rgba(255,255,255,.9)';for(let k=0;k<w+16;k+=22){c.beginPath();c.ellipse(x0-8+k+10,ry-2,13,7,0,0,7);c.fill()}
  c.fillStyle='rgba(0,0,0,.35)';c.fillRect(x0-8,ry+h*.5+10,w+16,6);
  // detalle extra: hileras de tejas, lucernas y alero de madera
  c.fillStyle='rgba(0,0,0,.14)';for(let k=0;k<h*.5+10;k+=14){for(let q=((k/14)&1)?14:0;q<w+16;q+=28){c.beginPath();c.arc(x0-8+q+14,ry+k+14,14,0,3.14);c.fill()}}
  c.fillStyle='#4a2f18';c.fillRect(x0-10,ry+h*.5+10,w+20,7);c.fillStyle='#6a4426';c.fillRect(x0-10,ry+h*.5+10,w+20,3);
  if(w>=300){[.28,.62].forEach(f=>{const dx=x0+w*f-22,dy=ry+14;c.fillStyle='#e8dcc8';c.fillRect(dx,dy,44,30);c.fillStyle=rgb(shade(r1,.7));c.beginPath();c.moveTo(dx-6,dy);c.lineTo(dx+22,dy-18);c.lineTo(dx+50,dy);c.fill();c.fillStyle='#4a2f18';c.fillRect(dx+8,dy+6,28,20);c.fillStyle='#ffd987';c.fillRect(dx+11,dy+9,10,14);c.fillRect(dx+23,dy+9,10,14)})}
  if(b.chim){c.fillStyle='#5a545e';c.fillRect(x0+w*.72,y0+oy-38,34,60);c.fillStyle='#3e3a44';c.fillRect(x0+w*.72-4,y0+oy-44,42,10);
    }
  c.restore();
}
function drawRoof(c,L,b){
  if(b.a<.02)return;const x0=b.tx*TS,y0=b.ty*TS,w=b.w*TS,h=b.h*TS,sh=b.ht*ELEV,oy=-sh-54-18;
  if(b.ws&&!b._rc){try{PXB.roof(b)}catch(er){console.error(er);b.ws=null}}
  if(b.ws&&b._rc){c.save();c.globalAlpha=b.a;c.imageSmoothingEnabled=false;c.drawImage(b._rc,b._rx,b._ry);
    if(b._sm){const t=performance.now()/1000;for(let k=0;k<4;k++){const f=(t*.5+k*.25)%1;c.fillStyle='rgba(225,225,235,'+(.55*(1-f))+')';c.beginPath();c.arc(b._smx+Math.sin(t+k)*6,b._smy-f*70,8+f*12,0,7);c.fill()}}
    c.restore();return}
  if(!b._rc){const ox=x0-24,oy0=y0+oy-70,cw=w+48,ch=h+120,cv=mk(cw,ch),cx=cv.getContext('2d');cx.translate(-ox,-oy0);drawRoofRaw(cx,L,b);b._rc=cv;b._rx=ox;b._ry=oy0}
  c.save();c.globalAlpha=b.a;c.drawImage(b._rc,b._rx,b._ry);
  if(b.chim){const t=performance.now()/1000;for(let k=0;k<4;k++){const f=(t*.5+k*.25)%1;c.fillStyle='rgba(220,220,230,'+(.5*(1-f))+')';c.beginPath();c.arc(x0+w*.72+17+Math.sin(t+k)*6,y0+oy-52-f*70,8+f*12,0,7);c.fill()}}
  c.restore();
}

/* ---------- trampas (decals dinámicos) ---------- */
function trapState(sp,T0){const ph=(T0+sp.ph)%3.6;
  if(sp.type==='spike'){const p=ph%3;return p<1?2:(p>2.4?1:0)}
  if(sp.type==='fire'){return ph<.9?2:(ph>3.0?1:0)}
  return 0}
function drawTrap(c,sp,T0){const X=sp.tx*TS,Y=sp.ty*TS,st=trapState(sp,T0);
  const tsp=(n,al)=>{const im=aimg(n);if(!aok(im))return false;const w=76,h=w*im.naturalHeight/im.naturalWidth;c.save();if(al!==undefined)c.globalAlpha=al;c.imageSmoothingEnabled=false;c.drawImage(im,X+TS/2-w/2,Y+TS-3-h,w,h);c.restore();return true};
  if(sp.type==='spike'){if(false){tsp('trap_spike_off');if(st===1)tsp('trap_spike_on',.5+.2*Math.sin(T0*18));else if(st===2)tsp('trap_spike_on');return}
    /* hundida en el piso: hueco oscuro con borde de la misma piedra, sin marco levantado */
    const px0=X+9,py0=Y+12,pw=TS-18,ph2=TS-22;
    c.fillStyle='rgba(0,0,0,.35)';c.fillRect(px0-2,py0-2,pw+4,ph2+4);
    c.fillStyle='#17151b';c.fillRect(px0,py0,pw,ph2);
    c.fillStyle='rgba(0,0,0,.55)';c.fillRect(px0,py0,pw,4);c.fillRect(px0,py0,4,ph2);
    c.fillStyle='rgba(255,255,255,.10)';c.fillRect(px0,py0+ph2-2,pw,2);c.fillRect(px0+pw-2,py0,2,ph2);
    for(let a=0;a<3;a++)for(let b=0;b<3;b++){const hx=X+19+a*13,hy=Y+22+b*11;c.fillStyle='#0a090c';c.beginPath();c.ellipse(hx,hy,4,2.4,0,0,7);c.fill();
      if(st>0){const hgt=st===2?19:6;c.fillStyle='rgba(0,0,0,.4)';c.beginPath();c.ellipse(hx+2,hy+1,4,2,0,0,7);c.fill();
        const g=c.createLinearGradient(hx-3,0,hx+3,0);g.addColorStop(0,'#8e93a2');g.addColorStop(.5,'#eef1f8');g.addColorStop(1,'#6c7080');c.fillStyle=g;c.beginPath();c.moveTo(hx-3,hy);c.lineTo(hx,hy-hgt);c.lineTo(hx+3,hy);c.fill()}}}
  else if(sp.type==='fire'){const off=aimg('trap_fire_off'),on=aimg('trap_fire_on');
    if(false&&aok(off)&&aok(on)){if(st===2){const w=76,h=w*on.naturalHeight/on.naturalWidth,fl=((T0*10+sp.ph)|0)&1;c.save();c.translate(X+TS/2,Y+TS-3);c.scale(fl?-1:1,1+.03*Math.sin(T0*25));c.imageSmoothingEnabled=false;c.drawImage(on,-w/2,-h,w,h);c.restore()}
      else{tsp('trap_fire_off');if(st===1){c.fillStyle='rgba(255,120,40,'+(.25+.25*Math.sin(T0*30))+')';c.fillRect(X+16,Y+22,TS-32,TS-34)}}return}
    c.fillStyle='rgba(0,0,0,.35)';c.fillRect(X+8,Y+12,TS-16,TS-22);c.fillStyle='#17151b';c.fillRect(X+10,Y+14,TS-20,TS-26);c.fillStyle='rgba(0,0,0,.55)';c.fillRect(X+10,Y+14,TS-20,4);c.fillStyle='#0a090c';for(let a=0;a<4;a++)c.fillRect(X+16+a*9,Y+20,4,TS-38);c.fillStyle='rgba(255,255,255,.10)';c.fillRect(X+10,Y+TS-14,TS-20,2);
    if(st===1){c.fillStyle='rgba(255,120,40,'+(.3+.3*Math.sin(T0*30))+')';c.fillRect(X+14,Y+18,TS-28,TS-32)}
    if(st===2){const f=Math.sin(T0*25)*3;c.fillStyle='rgba(255,140,40,.9)';c.beginPath();c.moveTo(X+10,Y+40);c.quadraticCurveTo(X+32+f,Y-34,X+TS-10,Y+40);c.fill();c.fillStyle='rgba(255,240,150,.95)';c.beginPath();c.moveTo(X+22,Y+40);c.quadraticCurveTo(X+32-f,Y-6,X+TS-22,Y+40);c.fill()}}
  else if(sp.type==='pit'&&!sp.hidden){if(tsp('trap_pit'))return;c.fillStyle='#0a0806';c.beginPath();c.ellipse(X+32,Y+34,24,16,0,0,7);c.fill()}
}

/* ---------- luces / ambiente ---------- */
const ENV={d:0,col:[255,255,255]};
let mood=3;
const LS={};function lightSprite(col){const k=col.join(',');if(LS[k])return LS[k];const c=mk(128,128),x=c.getContext('2d'),g=x.createRadialGradient(64,64,2,64,64,64);
  g.addColorStop(0,rgba(col,1));g.addColorStop(.35,rgba(col,.55));g.addColorStop(1,rgba(col,0));x.fillStyle=g;x.fillRect(0,0,128,128);return LS[k]=c}
function envUpdate(L,T0){
  if(L.amb&&L.amb.under){ENV.d=.82;ENV.col=L.amb.col;return}
  if(L.amb&&L.amb.interior){ENV.d=.55;ENV.col=L.amb.col||[150,120,100];return}
  const day=[255,255,255],dusk=[255,176,120],night=[64,84,150];
  if(mood===0){ENV.d=0;ENV.col=day}else if(mood===1){ENV.d=.35;ENV.col=dusk}else if(mood===2){ENV.d=.75;ENV.col=night}
  else{const p=(T0/420)%1,K=[[0,day,0],[.42,day,0],[.55,dusk,.35],[.68,night,.75],[.88,night,.75],[.96,dusk,.35],[1,day,0]];
    for(let i=0;i<K.length-1;i++){if(p>=K[i][0]&&p<=K[i+1][0]){const k=(p-K[i][0])/(K[i+1][0]-K[i][0]);ENV.col=[0,1,2].map(j=>K[i][1][j]+(K[i+1][1][j]-K[i][1][j])*k);ENV.d=K[i][2]+(K[i+1][2]-K[i][2])*k;break}}}
}
let LM=null,lmc=null;
let LMS=.5;
function renderLighting(ctx,L,cam,W,H,DPR,hero,T0){
  if(ENV.d<.03)return;
  const lw=Math.ceil(W*LMS),lh=Math.ceil(H*LMS);
  if(!LM||LM.width!==lw||LM.height!==lh){LM=mk(lw,lh);lmc=LM.getContext('2d')}
  const z=cam.z*LMS,ox=lw/2-cam.x*z,oy=lh/2-cam.y*z;
  lmc.globalCompositeOperation='source-over';lmc.globalAlpha=1;
  const a=ENV.col,k=1-ENV.d*.0;lmc.fillStyle=rgb([a[0],a[1],a[2]]);lmc.fillRect(0,0,lw,lh);
  lmc.globalCompositeOperation='lighter';
  const hx=hero.x*z+ox,hy=(hero.y-hero.vh*ELEV-30)*z+oy;
  const lights=[];
  const vx0=cam.x-W/2/cam.z-300,vx1=cam.x+W/2/cam.z+300,vy0=cam.y-H/2/cam.z-300,vy1=cam.y+H/2/cam.z+300;
  L.lights.forEach(l=>{if(l.x>vx0&&l.x<vx1&&l.y>vy0&&l.y<vy1)lights.push(l)});
  lights.forEach(l=>{const fl=l.fl?(.88+.12*Math.sin(T0*9+l.x)):1,r=l.r*z*fl,sp=lightSprite(l.c);lmc.globalAlpha=Math.min(1,l.a*1.7*(ENV.d>.5?1:.7));lmc.drawImage(sp,l.x*z+ox-r,l.y*z+oy-r,r*2,r*2)});
  // luz del héroe
  const hc=(L.amb&&L.amb.hero)||[255,220,160],hr=((L.amb&&L.amb.under)?300:(ENV.d>.5?210:140))*z;
  lmc.globalAlpha=(L.amb&&L.amb.under)?.9:.7;lmc.drawImage(lightSprite(hc),hx-hr,hy-hr,hr*2,hr*2);
  const aur=SETS[hero.set].aura;if(aur){lmc.globalAlpha=.4;const rr=140*z;lmc.drawImage(lightSprite(aur.length===7?[parseInt(aur.slice(1,3),16),parseInt(aur.slice(3,5),16),parseInt(aur.slice(5,7),16)]:[200,200,255]),hx-rr,hy-rr,rr*2,rr*2)}
  ctx.save();ctx.setTransform(1,0,0,1,0,0);ctx.globalCompositeOperation='multiply';ctx.imageSmoothingEnabled=true;ctx.drawImage(LM,0,0,W*DPR,H*DPR);
  // brillo aditivo de las luces cálidas
  ctx.globalCompositeOperation='lighter';ctx.setTransform(DPR*cam.z,0,0,DPR*cam.z,DPR*(W/2-cam.x*cam.z),DPR*(H/2-cam.y*cam.z));
  lights.forEach(l=>{if(l.fl||ENV.d>.45){const r=l.r*.5*(l.fl?(.9+.1*Math.sin(T0*8+l.x)):1);ctx.globalAlpha=Math.min(.35,l.a*.4*ENV.d*1.2+.05);ctx.drawImage(lightSprite(l.c),l.x-r,l.y-r,r*2,r*2)}});
  ctx.restore();
}

/* ---------- minimapa ---------- */
const MINIC=[];MINIC[T.SNOW]=[236,244,248];MINIC[T.TUNDRA]=[170,190,166];MINIC[T.GRASS]=[92,150,82];MINIC[T.COBBLE]=[160,148,130];MINIC[T.DIRT]=[150,116,84];MINIC[T.SWAMP]=[70,96,70];MINIC[T.WATER]=[52,110,170];MINIC[T.SAND]=[220,200,150];MINIC[T.CAVE]=[110,98,90];MINIC[T.WALL]=[94,90,102];MINIC[T.LAVA]=[236,90,30];MINIC[T.ASH]=[78,70,70];MINIC[T.WOOD]=[140,98,58];MINIC[T.ROCK]=[56,52,62];MINIC[T.GRAVEL]=[134,130,126];MINIC[T.BRICK]=[120,114,120];MINIC[T.CARPET]=[150,50,60];MINIC[T.STAIRS]=[255,235,80];MINIC[T.VOID]=[0,0,0];MINIC[T.ICE]=[190,225,242];
function miniOf(L){if(L.mini)return L.mini;const c=mk(L.w,L.h),x=c.getContext('2d'),id=x.createImageData(L.w,L.h);
  for(let i=0;i<L.w*L.h;i++){const col=MINIC[L.t[i]]||[0,0,0],h=L.ht[i];id.data[i*4]=Math.min(255,col[0]*(1+h*.06));id.data[i*4+1]=Math.min(255,col[1]*(1+h*.06));id.data[i*4+2]=Math.min(255,col[2]*(1+h*.06));id.data[i*4+3]=255}
  x.putImageData(id,0,0);L.buildings.forEach(b=>{x.fillStyle=rgb(b.roof);x.fillRect(b.tx,b.ty,b.w,b.h)});
  L.spec.forEach(s=>{if(s.k==='stairs'){x.fillStyle='#ffee55';x.fillRect(s.tx-1,s.ty-1,3,3)}if(s.k==='portal'){x.fillStyle='#c070ff';x.fillRect(s.tx-1,s.ty-1,3,3)}});
  return L.mini=c}


/* ---------- fachadas procedurales (estilos A-F) ---------- */
const PXB=(function(){
const OUTL='#201822',BOX=true;let x,seed=1;
const hex=c=>{c=c.replace('#','');if(c.length===3)c=c.split('').map(v=>v+v).join('');return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)]};
const mix=(c,k)=>c.map(v=>Math.max(0,Math.min(255,(v*k)|0)));
const col=c=>typeof c==='string'?c:'rgb('+c[0]+','+c[1]+','+c[2]+')';
const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296};
const ri=(a,b)=>a+((rnd()*(b-a+1))|0);
function R(x0,y0,x1,y1,c){x.fillStyle=col(c);x.fillRect(x0|0,y0|0,(x1-x0)|0,(y1-y0)|0)}
function poly(pts,fn){x.save();x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.clip();fn();x.restore()}
function shingles(x0,y0,x1,y1,base,sw=6,sh=3){R(x0,y0,x1,y1,base);let row=0;for(let y=y0;y<y1;y+=sh,row++){const off=(row%2)*(sw>>1);R(x0,y+sh-1,x1,y+sh,mix(base,.68));R(x0,y,x1,y+1,mix(base,1.14));for(let xx=x0-off;xx<x1;xx+=sw){R(xx,y,xx+1,y+sh-1,mix(base,.8));if(rnd()<.25)R(xx+1,y+1,xx+sw-1,y+sh-1,mix(base,rnd()<.5?.93:1.07))}}}
function bricks(x0,y0,x1,y1,base,mortar,sw=7,sh=4){R(x0,y0,x1,y1,mortar||mix(base,.7));let row=0;for(let y=y0;y<y1;y+=sh,row++){const off=(row%2)*(sw>>1);for(let xx=x0-off;xx<x1;xx+=sw){const c=mix(base,.88+rnd()*.22),a=Math.max(x0,xx+1),b=Math.min(x1,xx+sw);if(b>a){R(a,y+1,b,Math.min(y1,y+sh),c);R(a,y+1,b,y+2,mix(c,1.12))}}}}
function logs(x0,y0,x1,y1,base,sh=5){for(let y=y0;y<y1;y+=sh){const c=mix(base,.92+rnd()*.14);R(x0,y,x1,y+sh,c);R(x0,y,x1,y+1,mix(c,1.2));R(x0,y+sh-1,x1,y+sh,mix(c,.62));for(let xx=x0+ri(2,6);xx<x1;xx+=ri(9,15))R(xx,y+2,xx+2,y+3,mix(c,.8))}}
function win(a,y,w=7,h=8,shut,glow=[255,214,120]){if(shut){R(a-3,y,a,y+h,shut);R(a+w,y,a+w+3,y+h,shut);R(a-3,y,a,y+1,mix(shut,1.2));R(a+w,y,a+w+3,y+1,mix(shut,1.2))}
 R(a-1,y-1,a+w+1,y+h+1,[70,44,30]);R(a,y,a+w,y+h,glow);R(a,y+(h>>1),a+w,y+(h>>1)+1,[70,44,30]);R(a+(w>>1),y,a+(w>>1)+1,y+h,[70,44,30]);R(a,y,a+w,y+2,[255,236,170]);R(a-2,y+h+1,a+w+2,y+h+3,[120,96,80])}
function door(a,base,w=9,h=15,c=[120,76,44]){const y=base-h,dark=[34,22,16],iron=[58,58,68],big=w>=16;
  R(a-2,y-2,a+w+2,base,[132,124,116]);R(a-2,y-2,a+w+2,y-1,[176,168,158]);R(a-1,y-1,a+w+1,base,dark);          // marco de piedra + hueco
  R(a,y,a+w,base,c);for(let i=a+2;i<a+w;i+=3)R(i,y,i+1,base,mix(c,.78));R(a,y,a+w,y+1,mix(c,1.25));         // tablones
  R(a,y,a+1,y+1,dark);R(a+w-1,y,a+w,y+1,dark);R(a,y+1,a+1,y+2,mix(c,.6));R(a+w-1,y+1,a+w,y+2,mix(c,.6));   // esquinas redondeadas
  const b1=y+((h/4)|0),b2=y+((h*.72)|0);R(a,b1,a+w,b1+1,iron);R(a,b2,a+w,b2+1,iron);R(a,b1-1,a+1,b1+2,[170,170,184]);R(a,b2-1,a+1,b2+2,[170,170,184]); // herrajes
  if(big){R(a+((w/2)|0),y+1,a+((w/2)|0)+1,base,dark);R(a+((w/2)|0)-3,base-8,a+((w/2)|0)-1,base-6,[250,210,90]);R(a+((w/2)|0)+2,base-8,a+((w/2)|0)+4,base-6,[250,210,90])}
  else{R(a+w-3,base-7,a+w-1,base-5,[250,210,90]);R(a+w-3,base-6,a+w-2,base-5,dark)}
  R(a-3,base,a+w+3,base+2,[150,142,136]);R(a-3,base,a+w+3,base+1,[196,190,182]);R(a-1,base+2,a+w+1,base+3,[110,104,100])}
let NOSNOW=false;
function snow(x0,x1,y,dr=true){if(NOSNOW)return;R(x0,y,x1,y+2,[246,250,255]);R(x0,y+2,x1,y+3,[200,216,232]);if(dr)for(let xx=x0+2;xx<x1-2;xx+=ri(5,9))R(xx,y+3,xx+2,y+4,[236,244,252])}
function chim(a,y,h=10,c=[120,108,106]){bricks(a,y,a+7,y+h,c);R(a-1,y-2,a+8,y+1,mix(c,.75));R(a-1,y-2,a+8,y-1,mix(c,1.2));[[2,-6,2],[4,-11,3],[7,-17,3]].forEach((p,i)=>{x.fillStyle='rgba(205,205,215,'+(.8-i*.1)+')';x.beginPath();x.arc(a+p[0],y+p[1],p[2],0,7);x.fill()})}
function wins(xa,xb,dc,wy,shut,skip){for(let cx=xa+16;cx<xb-10;cx+=26){if(Math.abs(cx-dc)<15||(skip&&skip(cx)))continue;win(cx-3,wy+5,7,8,shut)}}
function hip(xa,xb,wy,top,fh,base,o={}){const ryf=wy-fh;
 if(!BOX)poly([[xa+6,ryf],[xb-6,ryf],[xb-16,top],[xa+16,top]],()=>shingles(xa,top,xb,ryf+1,mix(base,.82)));
 poly([[xa+12,ryf],[xb-12,ryf],[xb+5,wy+4],[xa-5,wy+4]],()=>shingles(xa-6,ryf,xb+6,wy+5,base));
 R(xa+10,ryf-1,xb-10,ryf+1,mix(base,1.3));snow(xa+12,xb-12,ryf-3,false);R(xa-5,wy+4,xb+5,wy+6,mix(base,.55));return ryf}
// ---- styles ----
const S={
A(xa,xb,dc,B,top,p,b){const wh=28,wy=B-wh,pl=hex(p.wall||'#ecdcbc'),sh=hex(p.shut||'#3a6a8a');R(xa,wy,xb,B,pl);for(let xx=xa;xx<xb;xx+=24)R(xx,wy,xx+3,B,[86,52,34]);R(xb-3,wy,xb,B,[86,52,34]);R(xa,wy+12,xb,wy+15,[86,52,34]);
 for(let xx=xa;xx<xb-24;xx+=48){x.strokeStyle='#563422';x.lineWidth=2;x.beginPath();x.moveTo(xx+3,wy+12);x.lineTo(xx+24,wy+1);x.lineTo(xx+45,wy+12);x.stroke()}
 R(xa,B-5,xb,B,[120,116,112]);door(dc-4,B-5);wins(xa,xb,dc,wy,sh);const ryf=hip(xa,xb,wy,top,24,hex(p.roof||'#b8483c'));
 R(dc-12,ryf+4,dc+12,ryf+20,pl);win(dc-5,ryf+7,10,8,null,[255,200,110]);poly([[dc-14,ryf+5],[dc+14,ryf+5],[dc,ryf-6]],()=>shingles(dc-16,ryf-8,dc+16,ryf+6,mix(hex(p.roof||'#b8483c'),.85)));
 chim(xb-26,ryf-12,12);R(xb-4,wy+6,xb+14,wy+8,[70,44,30]);R(xb-2,wy+8,xb+12,wy+19,[180,130,60]);R(xb-1,wy+9,xb+11,wy+18,[214,164,80]);x.fillStyle='#783c1e';x.beginPath();x.arc(xb+5,wy+14,3,0,7);x.fill()},
B(xa,xb,dc,B,top,p,b){const wh=46,wy=B-wh,wl=hex(p.wall||'#a2a2ae');bricks(xa,wy,xb,B,wl);
 R(xa+18,top,xb-18,wy,mix(wl,.78));for(let yy=top+6;yy<wy;yy+=12)R(xa+18,yy,xb-18,yy+1,mix(wl,.62));for(let xx=xa+30;xx<xb-18;xx+=14)R(xx,top,xx+1,wy,mix(wl,.66));
 for(let k=0;k<7;k++)R(xa+20+ri(0,xb-xa-50),top+ri(2,Math.max(3,wy-top-6)),0|0,0|0,wl);
 [xa-4,xb-14].forEach(tx=>{bricks(tx,wy-14,tx+18,B,mix(wl,.92));for(let m=tx;m<tx+18;m+=6){R(m,wy-20,m+4,wy-14,mix(wl,.92));R(m,wy-20,m+4,wy-19,mix(wl,1.25))}R(tx+7,wy-6,tx+10,wy+4,[34,30,50]);R(tx+8,wy-26,tx+9,wy-20,[70,50,40]);R(tx+9,wy-26,tx+16,wy-21,[220,170,50])});
 for(let m=xa+18;m<xb-14;m+=8){R(m,wy-6,m+5,wy,wl);R(m,wy-6,m+5,wy-5,mix(wl,1.28))}R(xa+18,wy,xb-14,wy+3,mix(wl,.65));snow(xa+18,xb-18,top-1,false);
 R(dc-22,wy+6,dc+22,wy+16,[60,50,40]);R(dc-21,wy+7,dc+21,wy+15,[226,184,64]);R(dc-18,wy+10,dc+18,wy+12,[150,110,30]);door(dc-9,B-3,18,24,[96,62,40]);R(dc-1,B-27,dc+1,B-3,[250,210,90]);R(dc-12,B-30,dc+12,B-27,[226,184,64]);
 wins(xa+6,xb-6,dc,wy+14,null,cx=>false)},
C(xa,xb,dc,B,top,p,b){const wh=26,wy=B-wh,sh=[40,90,70];logs(xa,wy,xb,B,hex(p.wall||'#966838'));[xa-2,xb-2].forEach(tx=>R(tx,wy,tx+4,B,[108,72,42]));door(dc-4,B);wins(xa,xb,dc,wy+1,sh);
 hip(xa,xb,wy,top,20,hex(p.roof||'#46824c'));R(xa+2,B-3,xb-2,B,[120,116,110]);x.fillStyle='#704a2a';x.beginPath();x.ellipse(xb-6,B-6,6,7,0,0,7);x.fill();R(xb-12,B-9,xb,B-8,[70,46,28]);R(xb-12,B-4,xb,B-3,[70,46,28])},
D(xa,xb,dc,B,top,p,b){const wh=26,wy=B-wh,wl=hex(p.wall||'#ce8c8c'),sh=hex(p.shut||'#3c5aa0');bricks(xa,wy,xb,B,wl,mix(wl,.7));door(dc-4,B);wins(xa,xb,dc,wy+3,sh);
 const rc=hex(p.roof||'#963060'),ryf=hip(xa,xb,wy,top,24,rc);[xa+28,xb-34].forEach(dx=>{if(Math.abs(dx-dc)<0||true){R(dx,ryf+8,dx+14,ryf+22,wl);win(dx+3,ryf+10,8,7,null,[255,200,110]);poly([[dx-2,ryf+9],[dx+16,ryf+9],[dx+7,ryf+1]],()=>shingles(dx-4,ryf,dx+18,ryf+10,mix(rc,.8)))}});chim(xa+8,ryf-14,12)},
E(xa,xb,dc,B,top,p,b){const wh=30,wy=B-wh,wl=hex(p.wall||'#8f8f98'),fx=(dc<(xa+xb)/2)?xb-52:xa+10;
 bricks(xa,wy,xb,B,wl);R(fx,wy,fx+44,B,[40,30,30]);R(fx,wy,fx+44,wy+3,[90,60,40]);[fx-4,fx+44].forEach(px=>R(px,wy,px+4,B,[104,68,40]));
 R(fx+14,B-14,fx+42,B-6,[86,86,92]);R(fx+16,B-18,fx+40,B-14,[66,66,72]);R(fx+20,B-26,fx+36,B-14,[255,120,30]);R(fx+23,B-23,fx+33,B-14,[255,200,70]);R(fx+20,B-30,fx+36,B-26,[60,40,34]);R(fx+2,B-10,fx+12,B-6,[70,70,78]);R(fx+4,B-14,fx+10,B-10,[104,104,112]);R(fx+6,B-6,fx+8,B,[70,70,78]);
 door(dc-4,B);wins(xa,xb,dc,wy+4,[120,60,40],cx=>cx>fx-14&&cx<fx+56);const rc=hex(p.roof||'#7a4a38'),ryf=hip(xa,xb,wy,top,18,rc);chim(dc+14>fx-10&&dc+14<fx+50?xa+10:dc+14,ryf-14,16,[110,102,100])},
F(xa,xb,dc,B,top,p,b){const wh=34,wy=B-wh,wl=hex(p.wall||'#a7a0b8'),rc=hex(p.roof||'#7a4fb0'),sh=hex(p.shut||'#5a3a8a'),cx=(xa+xb)>>1;bricks(xa,wy,xb,B,wl);R(xa,wy+16,xb,wy+18,mix(wl,.4));door(dc-5,B,10,17);wins(xa,xb,dc,wy+5,sh);
 const apex=wy-36;
 poly([[xa-6,wy+3],[xb+6,wy+3],[cx,apex]],()=>shingles(xa-8,apex,xb+8,wy+4,rc));x.strokeStyle='#201822';x.lineWidth=1;x.beginPath();x.moveTo(xa-6,wy+3);x.lineTo(cx,apex);x.lineTo(xb+6,wy+3);x.stroke();R(xa-6,wy+3,xb+6,wy+5,mix(rc,.55));
 x.fillStyle='#3c2450';x.beginPath();x.arc(cx,wy-12,8,0,7);x.fill();x.fillStyle='#c896ff';x.beginPath();x.arc(cx,wy-12,6,0,7);x.fill();x.fillStyle='#fff0ff';x.fillRect(cx-3,wy-15,4,4)}
};

/* ---- estilo T (tipo Tibia): zócalo de piedra, muro de yeso con vigas de madera, ventanas con postigos y macetas, puerta con farol ---- */
S.T=function(xa,xb,dc,B,top,p,b){const th=b.th||'',wh=38,wy=B-wh,id=b.id,stoneH=(id==='herreria'||th==='rock')?wh:13,pl=hex(p.wall||'#e8d8b8'),sh=hex(p.shut||'#3a6a8a'),wood=[92,58,38],stone=id==='herreria'?[128,126,132]:th==='swamp'?[92,74,54]:th==='tropic'?[160,128,86]:th==='desert'?[204,180,134]:[150,144,138];
 R(xa,wy,xb,B,pl);for(let k=0;k<60;k++){const sx=xa+ri(0,xb-xa-2),sy=wy+ri(2,Math.max(3,wh-stoneH-2));R(sx,sy,sx+2,sy+1,mix(pl,.9+rnd()*.12))}
 /* paredes propias de cada bioma */
 if(th==='forest'){for(let yy=wy+6;yy<B-stoneH;yy+=6){R(xa,yy,xb,yy+5,mix(pl,.92+rnd()*.14));R(xa,yy,xb,yy+1,mix(pl,1.3));R(xa,yy+5,xb,yy+6,mix(pl,.5))}R(xa,wy+6,xa+4,B-stoneH,mix(pl,1.35));R(xb-4,wy+6,xb,B-stoneH,mix(pl,1.35))}
 else if(th==='swamp'||th==='tropic'){for(let xx=xa;xx<xb;xx+=5){R(xx,wy+6,xx+4,B-stoneH,mix(pl,.9+rnd()*.2));R(xx+4,wy+6,xx+5,B-stoneH,mix(pl,.55))}
  if(th==='swamp')for(let k=0;k<6;k++){const mx=xa+ri(2,xb-xa-8),my=wy+ri(8,wh-stoneH-6);R(mx,my,mx+6,my+3,[84,120,70]);R(mx+1,my,mx+4,my+1,[120,156,96])}
  for(let xx=xa+4;xx<xb-3;xx+=22)R(xx,B-stoneH,xx+3,B,[70,48,32])}
 else if(th==='desert'){R(xa,wy+14,xb,wy+15,mix(pl,.86));for(let xx=xa+6;xx<xb-6;xx+=14){R(xx,wy+6,xx+5,wy+9,[104,70,44]);R(xx,wy+6,xx+5,wy+7,[140,100,66])}R(xa,wy,xb,wy+3,mix(pl,1.12))}
 else if(th==='snow'){for(let xx=xa+2;xx<xb-2;xx+=7){const ih=3+((xx*7)%5);R(xx,wy+6,xx+2,wy+6+ih,[232,242,250]);R(xx,wy+6+ih,xx+1,wy+7+ih,[200,220,236])}}
 if(id!=='herreria'&&(!th||th==='snow')){for(let xx=xa;xx<xb;xx+=24)R(xx,wy,xx+3,B-stoneH,wood);R(xb-3,wy,xb,B-stoneH,wood);R(xa,wy+17,xb,wy+20,wood);
  for(let xx=xa;xx<xb-24;xx+=48){x.strokeStyle='#5a3a26';x.lineWidth=2;x.beginPath();x.moveTo(xx+3,wy+17);x.lineTo(xx+24,wy+3);x.lineTo(xx+45,wy+17);x.stroke()}}
 R(xa,wy,xb,wy+4,wood);R(xa,wy+4,xb,wy+6,mix(wood,.6));
 bricks(xa,B-stoneH,xb,B,stone,mix(stone,.62),9,5);R(xa,B-stoneH,xb,B-stoneH+1,mix(stone,1.3));R(xa,B-1,xb,B,mix(stone,.5));
 door(dc-4,B-3);R(dc+8,B-30,dc+9,B-26,[60,46,40]);R(dc+8,B-26,dc+12,B-20,[255,214,120]);R(dc+9,B-25,dc+11,B-22,[255,244,190]);
 for(let cx=xa+16;cx<xb-10;cx+=26){if(Math.abs(cx-dc)<15)continue;const wy2=id==='herreria'?wy+10:wy+9;win(cx-3,wy2+6,7,9,sh);
  if(id!=='herreria'){R(cx-5,wy2+17,cx+9,wy2+20,[96,64,40]);for(let q=0;q<4;q++)R(cx-4+q*3,wy2+15,cx-3+q*3,wy2+17,q%2?[226,90,90]:[240,206,80])}}
 const hv=((b.tx*13+b.ty*7)>>>0)%4;
 if(id==='casa'||id==='casa_b'||!id){
  if(hv===1){for(let q=0;q<10;q++)R(dc-6+q*2,B-36,dc-4+q*2,B-30,q%2?[236,226,200]:[184,60,52]);R(dc-7,B-30,dc+15,B-29,[96,40,34])}
  else if(hv===2){R(xa+4,wy+15,xb-4,wy+17,[110,74,46]);for(let xx=xa+6;xx<xb-5;xx+=6)R(xx,wy+10,xx+1,wy+15,[110,74,46]);R(xa+4,wy+10,xb-4,wy+11,[130,90,56])}
  else if(hv===3){for(let k=0;k<7;k++){const gx=xa+3+ri(0,6),gy=wy+ri(8,wh-14);R(gx,gy,gx+3,gy+4,[80,128,70]);R(gx+1,gy+1,gx+2,gy+3,[110,160,90])}R(xb-12,B-12,xb-5,B-3,[110,74,46]);R(xb-12,B-12,xb-5,B-10,[140,100,64])}}
 if(id==='taberna'){R(dc+22,B-30,dc+24,B-20,[90,60,40]);R(dc+16,B-34,dc+34,B-24,[196,150,70]);R(dc+18,B-32,dc+32,B-26,[226,184,90]);R(dc+22,B-30,dc+28,B-28,[120,70,30])}
};
const pickS=b=>(b.id==='torre'||b.id==='templo'||b.ws==='B')?(b.ws||'A'):'T';
function render(b){const f=b.fac;let p=f.pal||{};NOSNOW=!!p.sand||!!b.nosn;
 if(p.sand){const h=((b.tx*13+b.ty*7)>>>0)%5,W=['#e6cd92','#dcc088','#e9d3a0','#d8b97c','#e2c58a'],Rf=['#b5683a','#c99a4a','#3a8a8a','#a8532e','#d0a24c'],Sh=['#3a7a8a','#8a4a2a','#5a3a2a','#2f6a7a','#7a4a2a'];p=Object.assign({},p,{wall:W[h],roof:Rf[(h*3+b.tx)%5],shut:Sh[h]})}
 seed=(b.tx*7919+b.ty*104729+(f.s.charCodeAt(0)*31))>>>0;
 const Wd=b.w*16+16,Hd=BOX?90:b.h*16+16,B=Hd-5,top=BOX?B-60:3,xa=8,xb=8+b.w*16,dc=8+(b.door+(b.door2?1:.5))*16;
 const lo=mk(Wd,Hd);x=lo.getContext('2d');(S[pickS(b)]||S.A)(xa,xb,dc,B,top,p,b);
 const id=x.getImageData(0,0,Wd,Hd),d=id.data;for(let i=3;i<d.length;i+=4)d[i]=d[i]>110?255:0;x.putImageData(id,0,0);
 const sil=mk(Wd,Hd),sx=sil.getContext('2d');sx.drawImage(lo,0,0);sx.globalCompositeOperation='source-in';sx.fillStyle=OUTL;sx.fillRect(0,0,Wd,Hd);
 const fin=mk(Wd,Hd),fx=fin.getContext('2d');fx.fillStyle='rgba(30,30,50,.28)';fx.beginPath();fx.ellipse((xa+xb)/2,B+1,(xb-xa)/2+6,4,0,0,7);fx.fill();
 [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]].forEach(o=>fx.drawImage(sil,o[0],o[1]));fx.drawImage(lo,0,0);
 const out=mk(Wd*4,Hd*4),ox=out.getContext('2d');ox.imageSmoothingEnabled=false;ox.drawImage(fin,0,0,Wd*4,Hd*4);
 b._cv=out;b._ds=1;b._dx=dc*4;b._m=5*4;return out}

const RFM=10;
const RF={
A(X0,X1,Y0,Y1,b,c1){const Ym=((Y0+Y1)/2)|0,cr=[236,222,186];
 poly([[X0+4,Y0+2],[X1-4,Y0+2],[X1+2,Ym],[X0-2,Ym]],()=>shingles(X0-4,Y0,X1+4,Ym+1,mix(c1,.8)));
 poly([[X0-2,Ym],[X1+2,Ym],[X1+4,Y1],[X0-4,Y1]],()=>shingles(X0-6,Ym,X1+6,Y1+1,c1));
 R(X0-2,Ym-1,X1+2,Ym+1,mix(c1,1.3));snow(X0+2,X1-2,Ym-3);snow(X0+4,X1-4,Y0+1,false);
 [.25,.7].forEach(f=>{const dx=(X0+(X1-X0)*f)|0;R(dx,Ym+9,dx+16,Ym+24,cr);R(dx,Ym+9,dx+2,Ym+24,[96,60,38]);R(dx+14,Ym+9,dx+16,Ym+24,[96,60,38]);win(dx+4,Ym+12,8,9,null,[255,200,110]);poly([[dx-3,Ym+10],[dx+19,Ym+10],[dx+8,Ym-2]],()=>shingles(dx-5,Ym-4,dx+21,Ym+11,mix(c1,.85)));snow(dx-2,dx+18,Ym+6,false)});
 R(X0-3,Y1-1,X1+3,Y1+3,mix(c1,.5));chim(X1-26,Ym-20,14);b._sm=[X1-23,Ym-22]},
B(X0,X1,Y0,Y1,b,c1){const L=mix(c1,1.2);bricks(X0,Y0,X1,Y1,mix(c1,.9),mix(c1,.62),12,6);
 R(X0,Y0,X1,Y0+4,L);R(X0,Y1-4,X1,Y1,L);R(X0,Y0,X0+4,Y1,L);R(X1-4,Y0,X1,Y1,L);R(X0,Y1-4,X1,Y1-3,[226,184,64]);
 for(let m=X0+16;m<X1-16;m+=8){R(m,Y1,m+5,Y1+4,L);R(m,Y0-4,m+5,Y0,L)}
 [[X0,Y0],[X1-16,Y0],[X0,Y1-16],[X1-16,Y1-16]].forEach(([tx,ty],i)=>{R(tx-2,ty-2,tx+18,ty+18,mix(c1,.8));R(tx,ty,tx+16,ty+16,mix(c1,1.1));R(tx+2,ty+2,tx+14,ty+14,mix(c1,.7));for(let m=tx;m<tx+16;m+=6){R(m,ty-4,m+4,ty,L)}
   if(i<2){R(tx+7,ty-14,tx+8,ty-4,[70,50,40]);R(tx+8,ty-14,tx+15,ty-9,[220,170,50])}});
 const cx=(X0+X1)>>1,cy=(Y0+Y1)>>1;R(cx-12,cy-7,cx+12,cy+7,[60,56,80]);R(cx-10,cy-5,cx+10,cy+5,[120,190,230]);R(cx-10,cy-5,cx+10,cy-2,[200,235,255]);R(cx-1,cy-5,cx+1,cy+5,[60,56,80]);
 snow(X0+20,X1-20,Y0+5,false)},
C(X0,X1,Y0,Y1,b,c1){const Ym=((Y0+Y1)/2)|0;
 R(X0-2,Y0,X1+2,Ym,mix(c1,.78));R(X0-3,Ym,X1+3,Y1,c1);
 for(let y=Y0;y<Y1;y+=3)for(let xx=X0-3;xx<X1+3;xx+=2){if(rnd()<.55){const c=mix(c1,.7+rnd()*.6);R(xx,y,xx+1,y+3,c)}}
 for(let y=Y0+2;y<Y1;y+=9)R(X0-3,y,X1+3,y+1,mix(c1,.6));
 for(let k=0;k<26;k++){const mx=X0+ri(0,X1-X0),my=Ym+ri(2,Y1-Ym-4);R(mx,my,mx+3,my+2,[120,170,90]);R(mx+1,my,mx+2,my+1,[236,246,250])}
 R(X0-4,Ym-2,X1+4,Ym+2,[110,76,46]);R(X0-4,Ym-2,X1+4,Ym-1,[170,122,76]);x.fillStyle='#6e4a2c';x.beginPath();x.arc(X0-4,Ym,4,0,7);x.fill();x.beginPath();x.arc(X1+4,Ym,4,0,7);x.fill();
 snow(X0+4,X1-4,Y0,false);for(let xx=X0-3;xx<X1+3;xx+=3){R(xx,Y1,xx+2,Y1+ri(2,4),mix(c1,.55))}
 R(X0+14,Ym-14,X0+22,Ym-2,[120,108,106]);R(X0+13,Ym-16,X0+23,Ym-13,[90,80,78]);b._sm=[X0+18,Ym-18]},
D(X0,X1,Y0,Y1,b,c1){const Ym=((Y0+Y1)/2)|0,r1=X0+26,r2=X1-26,cr=[206,140,142];
 poly([[r1,Ym],[r2,Ym],[X1-6,Y0],[X0+6,Y0]],()=>shingles(X0,Y0,X1,Ym+1,mix(c1,.78)));
 poly([[X0+6,Y0],[r1,Ym],[X0-4,Y1]],()=>shingles(X0-6,Y0,r1,Y1+1,mix(c1,.9),5,3));
 poly([[X1-6,Y0],[r2,Ym],[X1+4,Y1]],()=>shingles(r2,Y0,X1+6,Y1+1,mix(c1,.9),5,3));
 poly([[r1,Ym],[r2,Ym],[X1+4,Y1],[X0-4,Y1]],()=>shingles(X0-6,Ym,X1+6,Y1+1,c1));
 d_l();function d_l(){x.strokeStyle='#201822';x.lineWidth=1;x.beginPath();x.moveTo(X0+6,Y0);x.lineTo(r1,Ym);x.lineTo(X0-4,Y1);x.moveTo(X1-6,Y0);x.lineTo(r2,Ym);x.lineTo(X1+4,Y1);x.stroke()}
 R(r1,Ym-1,r2,Ym+1,mix(c1,1.3));snow(r1,r2,Ym-3,false);
 [.3,.5,.7].forEach(f=>{const dx=(X0+(X1-X0)*f-7)|0;R(dx,Ym+10,dx+14,Ym+24,cr);win(dx+3,Ym+13,8,8,null,[255,200,110]);poly([[dx-2,Ym+11],[dx+16,Ym+11],[dx+7,Ym+2]],()=>shingles(dx-4,Ym,dx+18,Ym+12,mix(c1,.8)))});
 R(X0-3,Y1-1,X1+3,Y1+3,mix(c1,.5));chim(X0+14,Ym-12,12);b._sm=[X0+17,Ym-14]},
E(X0,X1,Y0,Y1,b,c1){const Ym=((Y0+Y1)/2)|0;
 const slate=(ya,yb,k)=>{R(X0-4,ya,X1+4,yb,mix(c1,k));let rw=0;for(let y=ya;y<yb;y+=4,rw++){for(let xx=X0-4+((rw&1)?2:0);xx<X1+4;xx+=4){const q=mix(c1,k*(.88+rnd()*.24));R(xx,y,xx+3,y+3,q);R(xx,y,xx+3,y+1,mix(q,1.2))}}};
 slate(Y0,Ym,.8);slate(Ym,Y1+2,1);R(X0-4,Ym-1,X1+4,Ym+2,[90,92,104]);R(X0-4,Ym-1,X1+4,Ym,[150,152,166]);snow(X0+4,X1-4,Ym-4,false);snow(X0+4,X1-4,Y0,false);
 R(X0-4,Y1+1,X1+4,Y1+4,mix(c1,.4));
 const cx=X0+22;bricks(cx,Ym-22,cx+16,Ym+6,[130,118,114]);R(cx-2,Ym-25,cx+18,Ym-21,[80,72,70]);R(cx-2,Ym-25,cx+18,Ym-24,[170,160,156]);R(cx+4,Ym-30,cx+12,Ym-25,[40,34,34]);
 R(X1-24,Ym-8,X1-22,Ym+2,[70,70,80]);R(X1-27,Ym-12,X1-19,Ym-8,[110,110,124]);R((X0+X1)/2-1,Ym-14,(X0+X1)/2,Ym,[50,50,56]);R((X0+X1)/2-5,Ym-12,(X0+X1)/2+4,Ym-11,[50,50,56]);b._sm=[cx+8,Ym-32]},
F(X0,X1,Y0,Y1,b,c1){const cx=(X0+X1)>>1,Ym=((Y0+Y1)/2)|0,fc=[[[X0-4,Y1+2],[X1+4,Y1+2],[cx,Ym]],1.08],bc=[[[X0,Y0],[X1,Y0],[cx,Ym]],.82],lc=[[[X0,Y0],[X0-4,Y1+2],[cx,Ym]],.92],rc=[[[X1,Y0],[X1+4,Y1+2],[cx,Ym]],.7];
 [bc,lc,rc,fc].forEach(([p,k])=>poly(p,()=>shingles(X0-6,Y0,X1+6,Y1+4,mix(c1,k),5,3)));
 x.strokeStyle='#201822';x.lineWidth=1;x.beginPath();[[X0,Y0],[X1,Y0],[X0-4,Y1+2],[X1+4,Y1+2]].forEach(p=>{x.moveTo(p[0],p[1]);x.lineTo(cx,Ym)});x.stroke();
 R(X0-4,Y1+1,X1+4,Y1+4,mix(c1,.45));snow(X0+4,X1-4,Y0,false);
 x.fillStyle='rgba(200,150,255,.35)';x.beginPath();x.arc(cx,Ym,9,0,7);x.fill();x.fillStyle='#3c2450';x.beginPath();x.arc(cx,Ym,5,0,7);x.fill();x.fillStyle='#c896ff';x.beginPath();x.arc(cx,Ym,4,0,7);x.fill();x.fillStyle='#fff0ff';x.fillRect(cx-2,Ym-2,2,2);
 [.3,.7].forEach(f=>{const lx=(X0+(X1-X0)*f-4)|0,ly=Y1-18;R(lx,ly,lx+8,ly+8,[236,222,200]);win(lx+1,ly+1,6,6,null,[255,200,110])});
 if(b.id==='torre'){R(cx-1,Ym-20,cx+1,Ym-4,[70,50,40]);R(cx+1,Ym-20,cx+11,Ym-14,[200,60,50])}}
};

const TCP=(b,P)=>P[((b.tx*13+b.ty*7)>>>0)%P.length];
const TH_ROOF={desert:[[214,176,116],[200,160,98],[224,188,130]],swamp:[[96,104,62],[84,96,70],[110,98,58]],tropic:[[178,150,88],[162,138,78],[192,168,102]],forest:[[64,112,68],[96,84,52],[78,108,84]],snow:[[110,88,82],[88,94,112],[122,78,68]],rock:[[104,104,118],[88,92,106],[116,108,100]]};
function TC(b,c1){if(b.sand)return c1;if(b.lc)return b.lc;const id=b.id,T={taberna:[160,72,52],alquimia:[112,84,146],herreria:[88,92,108],ayuntamiento:[168,104,72],puesto:null};
 if(b.th&&TH_ROOF[b.th]&&(id==='casa'||id==='casa_b'||!T[id]&&!b.id))return TCP(b,TH_ROOF[b.th]);
 if(id==='casa'||id==='casa_b'||!T[id]&&!b.id){const P=[[172,80,56],[134,94,64],[92,108,136],[100,126,92],[150,70,64]];return P[((b.tx*13+b.ty*7)>>>0)%P.length]}
 return T[id]||c1}
RF.T=function(X0,X1,Y0,Y1,b,c1){c1=TC(b,c1);const Ym=((Y0+Y1)/2)|0,th=b.th||'';
 if(th==='desert'&&b.id!=='torre'){/* azotea de adobe con parapeto, toldo y tanque */
  R(X0-4,Y0,X1+4,Y1+3,mix(c1,.62));R(X0-1,Y0+3,X1+1,Y1-1,c1);for(let k=0;k<26;k++){const mx=X0+ri(2,X1-X0-6),my=Y0+ri(5,Y1-Y0-6);R(mx,my,mx+4,my+2,mix(c1,.9+rnd()*.2))}
  R(X0-1,Y0+3,X1+1,Y0+5,mix(c1,1.25));R(X0-1,Y1-3,X1+1,Y1-1,mix(c1,.8));
  const aw=((X1-X0)*.45)|0,ax=X0+4+((b.tx*5)%Math.max(1,(X1-X0)-aw-8));for(let q=0;q<aw;q+=4)R(ax+q,Y0+9,ax+q+2,Y0+9+16,(q>>2)&1?[236,226,200]:[46,138,138]);R(ax,Y0+8,ax+aw,Y0+9,[90,60,40]);
  const tx2=X1-18;R(tx2,Y1-16,tx2+10,Y1-4,[168,132,92]);R(tx2,Y1-16,tx2+10,Y1-14,[200,164,120]);R(tx2+3,Y1-19,tx2+7,Y1-16,[120,90,60]);
  b._sm=null;return}
 if((th==='swamp'||th==='tropic')&&!b.lc){c1=th==='swamp'?TCP(b,[[104,106,62],[90,100,70],[114,100,58]]):TCP(b,[[178,150,88],[162,138,78],[192,168,102]])}
 const TW=th==='swamp'||th==='tropic'?4:6,TH=th==='swamp'||th==='tropic'?3:4;
 const tiles=(ya,yb,base,rh,tw)=>{R(X0-4,ya,X1+4,yb,mix(base,.7));let row=0;for(let y=ya;y<yb;y+=rh,row++){const off=(row&1)*(tw>>1);for(let xx=X0-4-off;xx<X1+4;xx+=tw){const q=mix(base,.93+rnd()*.14),a=Math.max(X0-4,xx+1),z=Math.min(X1+4,xx+tw);if(z<=a)continue;
   R(a,y,z,Math.min(yb,y+rh-1),q);R(a,y,z,y+1,mix(q,1.12));R(a,Math.min(yb,y+rh-1),z,Math.min(yb,y+rh),mix(base,.62));R(a,y,a+1,y+rh,mix(base,.72))}}};
 tiles(Y0,Ym,mix(c1,.82),TH,TW);tiles(Ym,Y1+1,c1,TH,TW);
 for(let k=0;k<(b.id==='casa'?10:4);k++){const mx=X0+ri(2,X1-X0-4),my=Y0+ri(3,Y1-Y0-6);if(rnd()<.5){R(mx,my,mx+3,my+2,[96,128,84]);R(mx+1,my,mx+2,my+1,[134,164,112])}}
 R(X0-5,Ym-2,X1+5,Ym+2,mix(c1,1.22));R(X0-5,Ym-2,X1+5,Ym-1,mix(c1,1.5));R(X0-5,Ym+1,X1+5,Ym+2,mix(c1,.55));x.fillStyle=col(mix(c1,1.1));[X0-5,X1+5].forEach(ex=>{x.beginPath();x.arc(ex,Ym,3,0,7);x.fill()});
 snow(X0+2,X1-2,Ym-3);snow(X0+4,X1-4,Y0+1,false);R(X0-4,Y1,X1+4,Y1+3,mix(c1,.42));
 const hv=((b.tx*13+b.ty*7)>>>0)%4,DF=hv===1?[.5]:hv===2?[]:[.28,.72];
 if(b.id!=='herreria'&&b.w>=7){DF.forEach(f=>{const dx=(X0+(X1-X0)*f-8)|0,cr=[236,222,190];R(dx,Ym+9,dx+16,Ym+23,cr);R(dx,Ym+9,dx+2,Ym+23,[96,60,38]);R(dx+14,Ym+9,dx+16,Ym+23,[96,60,38]);win(dx+4,Ym+12,8,9,null,[255,200,110]);
   poly([[dx-3,Ym+10],[dx+19,Ym+10],[dx+8,Ym-2]],()=>tiles(dx-4,Ym-3,mix(c1,.9),4,7))})}
 const cxp=hv===3?X0+14:X1-26;chim(cxp,Ym-20,14,b.id==='herreria'?[96,92,96]:[132,118,112]);b._sm=[cxp+3,Ym-22];if(hv===2){const lx=((X0+X1)/2)|0;R(lx-6,Ym+4,lx+6,Ym+12,[150,196,220]);R(lx-6,Ym+4,lx+6,Ym+5,[240,244,250]);R(lx-6,Ym+11,lx+6,Ym+12,[70,90,110]);R(lx,Ym+4,lx+1,Ym+12,[70,90,110])}};
function roof(b){seed=(b.tx*7919+b.ty*104729+(b.ws.charCodeAt(0)*31))>>>0;NOSNOW=!!b.sand||!!b.nosn;
 const w=b.w*16,h=b.h*16,Wd=w+16,Hd=h+RFM+28,X0=8,X1=8+w,Y0=RFM+14,Y1=Y0+h,c1=b.lc?b.lc:b.sand?b.rc:(({B:[160,162,182],C:[92,146,84],E:[100,108,128]})[b.ws]||b.rc||b.roof);
 const lo=mk(Wd,Hd);x=lo.getContext('2d');b._sm=null;try{(RF[pickS(b)]||RF.A)(X0,X1,Y0,Y1,b,c1)}catch(er){console.error(er)}
 const id=x.getImageData(0,0,Wd,Hd),dd=id.data;for(let i=3;i<dd.length;i+=4)dd[i]=dd[i]>110?255:0;x.putImageData(id,0,0);
 const sil=mk(Wd,Hd),sx=sil.getContext('2d');sx.drawImage(lo,0,0);sx.globalCompositeOperation='source-in';sx.fillStyle=OUTL;sx.fillRect(0,0,Wd,Hd);
 const fin=mk(Wd,Hd),fx=fin.getContext('2d');fx.fillStyle='rgba(20,24,40,.22)';fx.fillRect(X0-2,Y0+8,w+4,h);
 [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1]].forEach(o=>fx.drawImage(sil,o[0],o[1]));fx.drawImage(lo,0,0);
 const out=mk(Wd*4,Hd*4),ox=out.getContext('2d');ox.imageSmoothingEnabled=false;ox.drawImage(fin,0,0,Wd*4,Hd*4);
 b._rc=out;b._rx=b.tx*TS-32;b._ry=b.ty*TS-b.ht*ELEV-72-(Y0)*4;b._smx=b._sm?b._sm[0]*4+b._rx:0;b._smy=b._sm?b._sm[1]*4+b._ry:0;return out}
return{render,roof}})();
function makeFacade(b){try{return PXB.render(b)}catch(e){console.error(e);b._cv=mk(8,8);b._ds=1;b._dx=4;b._m=0;return b._cv}}
function bldRect(b){if(!b.fac)return null;if(b._r)return b._r;const cv=b._cv||makeFacade(b),dcx=(b.tx+b.door+(b.door2?1:.5))*TS,left=dcx-b._dx,bottom=(b.ty+b.h)*TS+b._m-b.ht*ELEV;
  return b._r={x:left,y:bottom-cv.height,w:cv.width,h:cv.height}}
function drawBldImg(c,b){const r=bldRect(b);if(!r||b.ia<.02)return;c.save();c.imageSmoothingEnabled=false;c.globalAlpha=Math.min(1,b.ia);c.drawImage(b._cv,r.x,r.y);c.restore()}
