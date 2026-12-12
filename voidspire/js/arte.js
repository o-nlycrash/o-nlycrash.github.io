/* arte.js — sprites del entorno dibujados por código (provisional: se reemplazan cuando haya imágenes de Gemini).
   Pino de nieve, palmera, árbol de pantano, árbol muerto/quemado, rocas y arbustos.
   Estilo: pixel art con contorno oscuro, 4 tonos y luz desde arriba-izquierda. Se generan una vez y se guardan. */
const ARTE=(function(){
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
const rnd=a=>{a|=0;return function(){a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}};
/* quita el suavizado y pone contorno oscuro de 1px para que se vea pixel art */
function finish(c,ol){const w=c.width,h=c.height,x=c.getContext('2d'),id=x.getImageData(0,0,w,h),d=id.data,a=new Uint8Array(w*h),o=hx(ol||'#15110f');
  for(let i=0;i<w*h;i++){if(d[i*4+3]>=110){a[i]=1;d[i*4+3]=255}else d[i*4+3]=0}
  for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++){const i=y*w+xx;if(a[i])continue;
    if((xx>0&&a[i-1])||(xx<w-1&&a[i+1])||(y>0&&a[i-w])||(y<h-1&&a[i+w])){d[i*4]=o[0];d[i*4+1]=o[1];d[i*4+2]=o[2];d[i*4+3]=255}}
  x.putImageData(id,0,0);return c}
/* mata de hojas: elipse oscura con hojitas claras hacia la luz */
function leafy(x,cx,cy,rx,ry,P,r,dens,clip){x.save();if(clip)clip(x);x.fillStyle=P[0];x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);x.fill();
  const n=(rx*ry*(dens||.55))|0;for(let i=0;i<n;i++){const a=r()*6.283,rr=Math.sqrt(r()),px=cx+Math.cos(a)*rx*rr*.97,py=cy+Math.sin(a)*ry*rr*.97;
    const l=(-(px-cx)/rx*.5-(py-cy)/ry*.9)+(r()-.5)*.75;x.fillStyle=l>.6?P[3]:l>.18?P[2]:l>-.3?P[1]:P[0];
    const lw=3+(r()*3|0),lh=2+(r()*2|0);x.fillRect((px-lw/2)|0,(py-lh/2)|0,lw,lh)}x.restore()}
const poly=(x,pts,col)=>{x.fillStyle=col;x.beginPath();x.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)x.lineTo(pts[i][0],pts[i][1]);x.closePath();x.fill()};

/* ---------- pino de nieve ---------- */
function snowPine(seed,vv){const r=rnd(seed),W=112,H=172,c=mkc(W,H),x=c.getContext('2d'),cx=56;
  x.fillStyle='#3d2a1c';x.fillRect(51,140,10,29);x.fillStyle='#5f4430';x.fillRect(51,140,3,29);x.fillStyle='#2a1c12';x.fillRect(58,140,3,29);
  const G=['#16382e','#235a45','#34805f','#4f9f77'],tiers=[[[146,50,44],[118,43,38],[92,36,34],[67,29,30],[44,21,27]],[[148,55,48],[113,47,42],[83,37,38],[55,25,34]],[[148,42,36],[124,38,32],[100,33,30],[78,28,28],[58,23,26],[40,17,24]],[[146,47,50],[116,40,40],[90,33,36],[66,26,32],[44,19,28]]][vv%4];
  tiers.forEach((t,ti)=>{const yb=t[0],hw=t[1],h=t[2],ap=yb-h;
    for(let xx=cx-hw;xx<=cx+hw;xx++){const dx=Math.abs(xx-cx),top=ap+Math.round(h*dx/hw),jag=((xx*7+ti*3)%5<2?2:0)+((xx+ti)%3===0?1:0),bot=yb-jag;if(bot<=top)continue;
      x.fillStyle=G[0];x.fillRect(xx,top,1,bot-top);
      for(let yy=top+1;yy<bot-3;yy+=2){if(r()<.55){const l=(-(xx-cx)/hw*.7)+(r()-.5)*.8-((yy-top)/h)*.15;x.fillStyle=l>.45?G[3]:l>-.05?G[2]:G[1];x.fillRect(xx,yy,r()<.5?2:1,2)}}
      /* nieve en la parte de arriba de cada piso, con borde ondulado */
      const sh=Math.round(h*.4+Math.sin(xx*.6+seed)*2.2+r()*2.2-(dx/hw)*3);for(let yy=top;yy<top+sh&&yy<bot-1;yy++){const right=xx>cx+hw*.28;x.fillStyle=right?(yy>top+sh-3?'#9db6cf':'#c3d6e8'):(yy>top+sh-2?'#cfe0ef':'#f7fbff');x.fillRect(xx,yy,1,1)}}
    /* grumos de nieve colgando en la punta de las ramas */
    for(let k=0;k<5;k++){const xx=cx-hw+4+((r()*(hw*2-8))|0),dx=Math.abs(xx-cx),yy=yb-2-((r()*3)|0);if(r()<.7){x.fillStyle=xx>cx?'#c3d6e8':'#f7fbff';x.fillRect(xx,yy,3,2)}}});
  /* destellos */x.fillStyle='#ffffff';for(let k=0;k<6;k++)x.fillRect(30+((r()*44)|0),50+((r()*90)|0),1,1);
  return finish(c,'#0c1e1a')}

/* ---------- palmera ---------- */
function palm(seed){const r=rnd(seed),W=168,H=176,c=mkc(W,H),x=c.getContext('2d'),lean=(r()<.5?-1:1)*(8+r()*8);
  const P0=[84,170],P1=[84-lean*1.3,112],P2=[84+lean,60];const at=t=>[(1-t)*(1-t)*P0[0]+2*(1-t)*t*P1[0]+t*t*P2[0],(1-t)*(1-t)*P0[1]+2*(1-t)*t*P1[1]+t*t*P2[1]];
  for(let t=0;t<=1.001;t+=.006){const p=at(t),w=Math.round(11-t*4.5),ring=((t*38)|0)%2;x.fillStyle=ring?'#7a5a38':'#8e6c46';x.fillRect(p[0]-w/2|0,p[1]|0,w,3);
    x.fillStyle=ring?'#a27c52':'#b48d5f';x.fillRect(p[0]-w/2|0,p[1]|0,Math.max(2,w*.3|0),3);x.fillStyle='#4e3a24';x.fillRect((p[0]+w/2-2)|0,p[1]|0,2,3)}
  const cr=at(1),G=['#1b5e30','#2b8541','#47a84f','#80d070'];
  const fr=[[-165,.9],[-140,1],[-115,1.05],[-90,.95],[-65,1.05],[-40,1],[-15,.9],[-185,.7],[5,.7]];
  fr.sort((a,b)=>Math.abs(a[0]+90)-Math.abs(b[0]+90)).reverse();
  fr.forEach((f,fi)=>{const a=f[0]*Math.PI/180,len=(60+r()*12)*f[1],ex=cr[0]+Math.cos(a)*len,ey=cr[1]+Math.sin(a)*len*.55+len*.42;
    const cxp=cr[0]+Math.cos(a)*len*.6,cyp=cr[1]+Math.sin(a)*len*.9-8,up=a<-1.2&&a>-1.95;
    x.lineCap='round';x.strokeStyle=G[0];x.lineWidth=3;x.beginPath();x.moveTo(cr[0],cr[1]);x.quadraticCurveTo(cxp,cyp,ex,ey);x.stroke();
    for(let t=.12;t<=1;t+=.065){const px=(1-t)*(1-t)*cr[0]+2*(1-t)*t*cxp+t*t*ex,py=(1-t)*(1-t)*cr[1]+2*(1-t)*t*cyp+t*t*ey,ll=(1-t*.5)*17;
      const l=-Math.cos(a)*.4+(up?.5:0)+(r()-.5)*.5-(fi<3?.25:0);x.strokeStyle=l>.55?G[3]:l>.15?G[2]:l>-.25?G[1]:G[0];x.lineWidth=2;
      for(const s of [-1,1]){x.beginPath();x.moveTo(px,py);x.lineTo(px+s*ll*.8,py+ll*.62);x.stroke()}}});
  x.fillStyle='#5a3c22';[[-5,5],[3,6],[-1,9]].forEach(q=>{x.beginPath();x.arc(cr[0]+q[0],cr[1]+q[1],3.6,0,7);x.fill();x.fillStyle='#7a5532';x.fillRect(cr[0]+q[0]-2,cr[1]+q[1]-2,2,2);x.fillStyle='#5a3c22'});
  return finish(c,'#10200f')}

/* ---------- árbol de pantano ---------- */
function swamp(seed){const r=rnd(seed),W=136,H=172,c=mkc(W,H),x=c.getContext('2d');
  const B=['#2a2219','#3f3326','#5a4a37','#76634a'],bx=t=>66+Math.sin(t*3.2+seed)*7*t;
  /* raíces */
  [[-34,-1],[-20,1],[22,1],[38,-1],[6,1]].forEach((q,i)=>{x.strokeStyle=B[1];x.lineWidth=7-Math.abs(i%2)*2;x.lineCap='round';x.beginPath();x.moveTo(66,150);x.quadraticCurveTo(66+q[0]*.45,152+q[1]*2,66+q[0],165+i%2*2);x.stroke();
    x.strokeStyle=B[2];x.lineWidth=2;x.beginPath();x.moveTo(64,150);x.quadraticCurveTo(66+q[0]*.45-2,150+q[1],66+q[0]-1,163);x.stroke()});
  /* tronco retorcido */
  for(let y=156;y>=64;y-=1){const t=(156-y)/92,w=Math.round(26-t*12+Math.sin(y*.25)*1.6),xc=bx(t);x.fillStyle=B[1];x.fillRect((xc-w/2)|0,y,w,2);x.fillStyle=B[2];x.fillRect((xc-w/2)|0,y,Math.max(3,w*.28|0),2);x.fillStyle=B[3];if((y*3)%7<2)x.fillRect((xc-w/2+2)|0,y,2,1);x.fillStyle=B[0];x.fillRect((xc+w/2-5)|0,y,5,2);if((y*5)%11<3){x.fillStyle=B[0];x.fillRect((xc-2)|0,y,2,2)}}
  x.fillStyle=B[0];x.beginPath();x.ellipse(66,118,4,7,0,0,7);x.fill(); /* hueco */
  /* ramas a las copas */
  x.strokeStyle=B[1];x.lineWidth=6;x.lineCap='round';[[66,76,36,64],[68,74,98,60],[66,70,66,46],[66,100,46,92],[68,100,90,92]].forEach(q=>{x.beginPath();x.moveTo(q[0],q[1]);x.lineTo(q[2],q[3]);x.stroke()});
  const L=['#1b3524','#2a4d32','#41703c','#6a9a50'];
  [[40,70,26,15],[96,68,25,14],[68,44,32,19],[48,94,18,10],[88,96,18,10]].forEach(q=>leafy(x,q[0]+(r()-.5)*4,q[1],q[2],q[3],L,r,.6));
  /* musgo colgante */
  for(let k=0;k<22;k++){const sx=22+r()*92,sy=[70,66,52,96][r()*4|0]+8+r()*10,len=12+r()*30;if(Math.hypot((sx-66)/60,(sy-60)/46)>1.1)continue;
    for(let j=0;j<len;j+=2){x.fillStyle=j>len*.7?'#b4d2a6':'#8fb48a';x.fillRect((sx+Math.sin(j*.35+k)*1.6)|0,(sy+j)|0,2,2)}}
  /* hongos brillantes */
  [[44,160],[92,158],[60,168]].forEach(q=>{x.fillStyle='#d9fff6';x.fillRect(q[0],q[1]-6,2,6);x.fillStyle='#4de0cf';x.beginPath();x.ellipse(q[0]+1,q[1]-7,4,2.6,0,0,7);x.fill();x.fillStyle='#b9fff2';x.fillRect(q[0]-1,q[1]-9,2,1)});
  return finish(c,'#0d1710')}

/* ---------- árbol muerto / quemado ---------- */
function dead(seed,burnt){const r=rnd(seed),W=124,H=172,c=mkc(W,H),x=c.getContext('2d');
  const P=burnt?['#100e0e','#231f1f','#3a3434','#564c4c']:['#3f3329','#5f5040','#85725c','#aa957b'];
  const seg=(px,py,w)=>{x.fillStyle=P[1];x.fillRect(px-w/2|0,py|0,w,3);x.fillStyle=P[2];x.fillRect(px-w/2|0,py|0,Math.max(1,w*.32|0),3);x.fillStyle=P[0];x.fillRect((px+w/2-Math.max(1,w*.3))|0,py|0,Math.max(1,w*.3|0),3);if(r()<.18){x.fillStyle=P[3];x.fillRect((px-w/2+1)|0,py|0,1,2)}};
  function br(px,py,ang,len,wd,dep){const st=len/2|0;for(let i=0;i<st;i++){ang+=(r()-.5)*.22;px+=Math.cos(ang)*2;py+=Math.sin(ang)*2;const w=Math.max(2,wd*(1-i/st*.55));seg(px,py,w);
      if(dep>0&&(i===(st*.45|0)||i===(st*.78|0))&&r()<.9){br(px,py,ang+(r()<.5?-1:1)*(.55+r()*.5),len*.58,wd*.55,dep-1)}}
    if(dep>0&&r()<.8)br(px,py,ang+(r()-.5)*.5,len*.5,wd*.5,dep-1)}
  /* raíces */
  [[-22,0],[18,0],[-10,2],[8,2]].forEach((q,i)=>{x.strokeStyle=P[1];x.lineWidth=6-i%2*2;x.lineCap='round';x.beginPath();x.moveTo(62,150);x.quadraticCurveTo(62+q[0]*.4,155,62+q[0],166);x.stroke()});
  x.fillStyle=P[1];x.fillRect(53,134,18,26);x.fillStyle=P[2];x.fillRect(53,134,5,26);x.fillStyle=P[0];x.fillRect(66,134,5,26);
  br(62,134,-Math.PI/2+(r()-.5)*.2,66,16,3);
  x.fillStyle=P[0];x.beginPath();x.ellipse(60,128,3,6,0,0,7);x.fill();
  if(burnt){x.fillStyle='#ff7a2a';for(let k=0;k<14;k++){const yy=70+r()*85;x.fillRect(56+r()*12|0,yy|0,1+(r()<.4),2)}x.fillStyle='#ffd05a';for(let k=0;k<4;k++)x.fillRect(57+r()*10|0,(80+r()*70)|0,1,1)}
  return finish(c,burnt?'#050404':'#1a130d')}

/* ---------- rocas ---------- */
const RPAL={gray:['#4b4f5c','#6b7080','#8c93a4','#b4bbca'],dark:['#1f1c22','#35303a','#4e4756','#6a6275'],moss:['#4b4f5c','#6b7080','#8c93a4','#b4bbca'],snow:['#4b5568','#6c7a90','#93a2b8','#bccadc']};
function rock(kind,v){const r=rnd(500+v*31+kind.length*7),W=92,H=76,c=mkc(W,H),x=c.getContext('2d'),P=RPAL[kind],cx=46,by=66;
  const shapes=[[[-34,0],[-36,-14],[-24,-30],[-6,-40],[14,-36],[30,-22],[36,-6],[32,0]],[[-30,0],[-33,-18],[-18,-34],[2,-30],[20,-38],[34,-16],[30,0]],[[-36,0],[-34,-10],[-22,-22],[-12,-26],[4,-44],[20,-30],[34,-14],[36,0]]][v%3];
  const pts=shapes.map(p=>[cx+p[0]+(r()-.5)*2,by+p[1]+(r()-.5)*2]);
  x.fillStyle='rgba(0,0,0,0)';poly(x,pts,P[0]);
  const sc=(k,dx,dy)=>pts.map(p=>[cx+(p[0]-cx)*k+dx,by-30+(p[1]-(by-30))*k+dy]);
  x.save();x.beginPath();pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));x.closePath();x.clip();
  poly(x,sc(.9,-3,-3),P[1]);poly(x,sc(.66,-7,-9),P[2]);poly(x,sc(.38,-10,-15),P[3]);
  x.fillStyle=P[0];x.fillRect(cx+10,by-24,40,30); /* cara derecha en sombra */
  x.fillStyle=P[1];for(let k=0;k<26;k++){x.fillRect(cx-34+r()*68|0,by-40+r()*42|0,2,1)}
  x.fillStyle=P[3];for(let k=0;k<8;k++){x.fillRect(cx-28+r()*30|0,by-38+r()*22|0,2,1)}
  x.strokeStyle=P[0];x.lineWidth=1;for(let k=0;k<3;k++){let px=cx-18+r()*34,py=by-34+r()*10;x.beginPath();x.moveTo(px,py);for(let j=0;j<4;j++){px+=(r()-.5)*7;py+=5+r()*4;x.lineTo(px,py)}x.stroke()}
  if(kind==='snow'||kind==='moss'||kind==='dark'){
    if(kind==='snow'){for(let xx=cx-36;xx<=cx+36;xx++){const dx=xx-cx,topY=by-46,sh=Math.round(11+Math.sin(xx*.5)*2+r()*2.5-Math.abs(dx)/36*6);x.fillStyle=dx>12?'#c3d6e8':'#f7fbff';x.fillRect(xx,by-45,1,Math.max(0,sh+(dx<-24?6:0)));x.fillStyle=dx>12?'#9db6cf':'#cfe0ef';x.fillRect(xx,by-45+sh-2,1,1)}}
    else if(kind==='moss'){const M=['#24531f','#38762b','#559a3a','#85c455'];leafy(x,cx-6,by-30,24,9,M,r,.9);leafy(x,cx+14,by-20,10,6,M,r,.8)}
    else{x.fillStyle='#ff7a2a';x.strokeStyle='#ff7a2a';for(let k=0;k<3;k++){let px=cx-14+r()*30,py=by-26+r()*10;x.beginPath();x.moveTo(px,py);for(let j=0;j<3;j++){px+=(r()-.5)*6;py+=4+r()*3;x.lineTo(px,py)}x.stroke()}}}
  x.restore();
  return finish(c,kind==='dark'?'#0a090b':'#1a1c24')}

/* ---------- arbustos ---------- */
const BPAL={green:['#1f5428','#2f7a35','#4a9c45','#7cc65f'],snow:['#1f4a32','#2c6a45','#468a58','#6fb078'],dry:['#4a3a22','#6c5430','#907240','#b8985a'],swamp:['#1b3524','#2a4d32','#41703c','#6a9a50']};
function bush(kind,v){const r=rnd(900+v*53+kind.length*11),W=84,H=56,c=mkc(W,H),x=c.getContext('2d'),P=BPAL[kind];
  const cl=[[[26,40,19,12],[46,38,22,14],[62,42,16,10]],[[22,42,16,10],[40,36,20,15],[58,40,19,12],[68,44,10,7]],[[34,40,24,13],[54,38,20,14]]][v%3];
  cl.forEach(q=>{leafy(x,q[0],q[1],q[2],q[3],P,r,.8)});
  if(kind==='green'){x.fillStyle='#c93a3a';for(let k=0;k<7;k++){const px=18+r()*48|0,py=30+r()*18|0;x.fillRect(px,py,3,3);x.fillStyle='#ff8a7a';x.fillRect(px,py,1,1);x.fillStyle='#c93a3a'}}
  if(kind==='dry'){x.strokeStyle=P[2];x.lineWidth=1;for(let k=0;k<9;k++){const px=16+r()*52,py=34+r()*14;x.beginPath();x.moveTo(px,py);x.lineTo(px+(r()-.5)*20,py-10-r()*14);x.stroke()}}
  if(kind==='snow'){cl.forEach(q=>{for(let xx=q[0]-q[2]*.8|0;xx<=q[0]+q[2]*.8;xx++){const t=Math.abs(xx-q[0])/q[2],h=Math.round((1-t*t)*q[3]*.5+r()*1.5),yy=q[1]-q[3]+Math.round(t*t*q[3]*.5);x.fillStyle=xx>q[0]+4?'#c3d6e8':'#f7fbff';x.fillRect(xx,yy+1,1,Math.max(1,h-1))}})}
  if(kind==='swamp'){x.fillStyle='#4de0cf';for(let k=0;k<3;k++)x.fillRect(22+r()*40|0,36+r()*10|0,2,2)}
  return finish(c,kind==='dry'?'#17110a':'#0d1710')}

/* arte real (hojas de Gemini en a/env/arte/): se pinta encima del dibujo por código en cuanto carga; si falla, queda el de código */
const BV=(typeof window!=='undefined'&&window.BUILD)?'?v='+window.BUILD:'';
function real(c,name){const im=new Image();im.onload=()=>{try{const x=c.getContext('2d'),s=Math.min(c.width/im.naturalWidth,(c.height-3)/im.naturalHeight),w=im.naturalWidth*s,h=im.naturalHeight*s;x.clearRect(0,0,c.width,c.height);x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.drawImage(im,(c.width-w)/2,c.height-3-h,w,h)}catch(e){}};im.src='a/env/arte/'+name+'.webp'+BV;return c}
const cache={};
function get(key,fn,name){return cache[key]||(cache[key]=name?real(fn(),name):fn())}
return{
  snowPine:v=>get('sp'+v,()=>snowPine(100+(v%4)*17,v),'snow'+(v%4)),
  palm:v=>get('pl'+v,()=>palm(335+(v%2)*17),'palm'+(v%3)),
  swamp:v=>get('sw'+v,()=>swamp(41+(v%3)*13),'swamp'+(v%3)),
  dead:(b,v)=>get('de'+(b?1:0)+v,()=>dead(7+(v%3)*19+(b?5:0),b),(b?'burnt':'dead')+(v%3)),
  rock:(k,v)=>get('ro'+k+v,()=>rock(k,v%3),'rock_'+k+(v%3)),
  bush:(k,v)=>get('bu'+k+v,()=>bush(k,v%3),'bush_'+k+(v%3))
}})();
