/* Juegos para crear y para jugar en equipo */
'use strict';
/* ================= PINTAR: el dibujo cobra vida ================= */
const LZ=[440,340],VIVOS=[],MOLDE=['pez','tortuga','ballena','pulpo','estrella'],PAL=['#f0403f','#ff8c22','#ffd21f','#3fb950','#3b82f0','#8f56e8','#ff7ab5','arco'];
/* silueta blanca (parte 0) y detalles encima (parte 1), en 440x340 */
function molde(k,det){const b='#ffffff',o='rgba(70,45,110,.30)';
 if(k==='pez'){if(!det){via(b,290,170,'q',350,120,410,70,'q',392,170,410,270,'q',350,220,290,170);via(b,140,90,'q',200,10,270,80);via(b,170,250,'q',210,320,250,245);el(180,170,145,100,b)}else{linea(o,6,250,100,'q',215,170,250,240);for(const a of[[200,130],[200,180],[165,155],[165,205]])linea(o,5,a[0]-12,a[1]-14,'q',a[0]+14,a[1],a[0]-12,a[1]+14);linea(o,6,335,140,378,112);linea(o,6,335,170,384,170);linea(o,6,335,200,378,228);ojo(98,145,24);linea('#7d3450',6,58,205,'q',78,226,102,212);el(120,205,17,11,'rgba(255,90,130,.45)')}}
 if(k==='tortuga'){if(!det){for(const a of[[110,262,.5],[290,262,-.5],[110,96,-.5],[290,96,.5]])el(a[0],a[1],54,30,b,a[2]);el(364,176,56,46,b);via(b,52,190,8,176,52,160);el(200,178,150,112,b)}else{g.strokeStyle=o;g.lineWidth=6;g.beginPath();g.ellipse(200,178,128,90,0,0,TAU);g.stroke();g.beginPath();for(let i=0;i<7;i++){const a=i*TAU/6;g.lineTo(200+cos(a)*56,178+sin(a)*46)}g.stroke();for(let i=0;i<6;i++){const a=i*TAU/6;linea(o,6,200+cos(a)*56,178+sin(a)*46,200+cos(a)*124,178+sin(a)*87)}ojo(376,164,15);linea('#7d3450',5,378,196,'q',394,202,402,188)}}
 if(k==='ballena'){if(!det){via(b,30,190,'c',30,60,250,40,310,170,'q',350,190,366,130,'q',330,110,330,70,'q',370,70,386,104,'q',404,72,434,76,'q',434,120,400,136,'q',396,290,210,292,'q',30,296,30,190);}else{via('rgba(255,255,255,.55)',42,226,'q',160,282,280,268,'q',190,300,110,278,'q',60,262,42,226);for(let i=0;i<4;i++)linea(o,4,90+i*44,254+i*5,98+i*44,276+i*2);ojo(110,170,19);linea('#7d3450',6,52,216,'q',84,236,118,220);el(142,206,16,10,'rgba(255,90,130,.45)');via(o,190,216,'q',240,216,238,262,'q',196,262,190,216);linea('#7cc8ff',9,166,58,'q',160,30,136,28);linea('#7cc8ff',9,170,58,'q',178,28,204,30)}}
 if(k==='pulpo'){if(!det){for(let i=0;i<6;i++){const x=110+i*44;linea(b,42,x,200,'q',x-26+i*10,270,x-20+i*9,300)}el(220,140,140,122,b)}else{for(let i=0;i<6;i++){const x=110+i*44;el(x-16+i*7,286,7,7,o);el(x-12+i*5,262,6,6,o)}ojo(170,140,24);ojo(270,140,24);linea('#7d3450',7,196,186,'q',220,212,244,186);el(134,180,17,11,'rgba(255,90,130,.45)');el(306,180,17,11,'rgba(255,90,130,.45)')}}
 if(k==='estrella'){if(!det)estrella(220,178,168,b,0,.56);else{for(let i=0;i<5;i++){const a=-Math.PI/2+i*TAU/5;for(let j=1;j<4;j++)el(220+cos(a)*(60+j*24),178+sin(a)*(60+j*24),8-j,8-j,o)}ojo(190,168,18);ojo(250,168,18);linea('#7d3450',6,200,204,'q',220,226,240,204);el(166,198,13,9,'rgba(255,90,130,.45)');el(274,198,13,9,'rgba(255,90,130,.45)')}}}
function enLienzo(c,fn){const v=g;try{g=c.getContext('2d');fn()}finally{g=v}}
let nMol=0;
ESC.pintar={init(){E={l:[0,1].map(()=>this.hoja()),c:[6,4],ver:false,mio:0};E.bur=[...Array(12)].map(()=>({x:rnd(W),y:rnd(H),r:rnd(5,14),v:rnd(20,50)}))},
 hoja(){const k=MOLDE[nMol++%5],c=document.createElement('canvas');c.width=LZ[0];c.height=LZ[1];enLienzo(c,()=>{molde(k,0);g.globalCompositeOperation='source-atop'});return{k,c,ap:0,uso:0}},
 geo(l){const w=Math.min(W/2-64,(H-300)*LZ[0]/LZ[1]),h=w*LZ[1]/LZ[0];return{x:W*(l?.75:.25)-w/2,y:H*.17,w,h,s:w/LZ[0]}},
 pal(l,i){const an=Math.min(66,(W/2-30)/8);return[W*(l?.75:.25)+(i-3.5)*an,H-52,an*.44]},
 ok(l){const G=this.geo(l);return[W*(l?.75:.25),Math.min(H-138,G.y+G.h+66),42]},
 ani(v,t,ct){const s=v.s,n=14,w=LZ[0]/n;ct.save();ct.translate(v.x,v.y);ct.scale(v.vx>0===(v.k!=='tortuga')?-s:s,s);if(v.k==='estrella'||v.k==='pulpo'){ct.rotate(sin(t*1.5+v.f)*.18);ct.scale(1,1+sin(t*4+v.f)*.06);ct.drawImage(v.c,-LZ[0]/2,-LZ[1]/2)}else for(let i=0;i<n;i++){const u=v.k==='tortuga'?i/n*.4:i/n,dy=sin(t*7+v.f-i*.35)*13*u;ct.drawImage(v.c,i*w,0,w+1,LZ[1],i*w-LZ[0]/2,dy-LZ[1]/2,w+1,LZ[1])}ct.restore()},
 pinta(dt){fondo('pintar',()=>{g.fillStyle=gv(0,H,'#6fdcf5','#2f9fdc','#2369b8');g.fillRect(0,0,W,H);for(let i=0;i<6;i++)via('rgba(255,255,255,.09)',W*(i*.2-.05),0,W*(i*.2+.05),0,W*(i*.2-.08),H,W*(i*.2-.28),H);el(W*.3,H*1.04,W*.5,H*.14,'#f3dca2');el(W*.8,H*1.05,W*.5,H*.16,'#e9cd8b');for(let i=0;i<12;i++){const x=(i*173)%W,c=['#ff7eb6','#ff9d5c','#8d6bf0'][i%3];for(const a of[-.5,0,.5])linea(c,13,x,H*.99,'q',x+a*20,H*.94,x+a*60,H*(.89+i%3*.02))}});
  for(const b of E.bur){b.y-=b.v*dt;if(b.y<-20){b.y=H+20;b.x=rnd(W)}burbuja(b.x+sin(T+b.x)*6,b.y,b.r,.7)}
  for(const v of VIVOS){v.x+=v.vx*dt;v.y+=sin(T*1.2+v.f)*18*dt;v.su=Math.max(0,(v.su||0)-dt);if(v.su)v.x+=v.vx*dt*4;if(v.x>W+90)v.vx=-abs(v.vx);if(v.x<-90)v.vx=abs(v.vx);v.y=lim(v.y,H*.12,H*.86);v.s+=(v.s0*(E.ver?1.5:1)-v.s)*Math.min(1,dt*2);this.ani(v,T,g)}
  E.mio=lim(E.mio+(E.ver?dt*3:-dt*3),0,1);const baja=E.mio*E.mio*H;
  if(E.mio<1)E.l.forEach((q,l)=>{const G=this.geo(l);q.ap=Math.min(1,q.ap+dt*3);g.save();g.translate(0,baja);rr(G.x-18,G.y-10,G.w+36,G.h+32,30,'rgba(20,50,110,.25)');rr(G.x-18,G.y-18,G.w+36,G.h+32,30,'#e8f7ff');rr(G.x-8,G.y-8,G.w+16,G.h+12,22,'#bfe6f7');g.globalAlpha=q.ap;g.drawImage(q.c,G.x,G.y,G.w,G.h);g.save();g.translate(G.x,G.y);g.scale(G.s,G.s);molde(q.k,1);g.restore();g.globalAlpha=1;
   const cx=W*(l?.75:.25),an=Math.min(66,(W/2-30)/8);rr(cx-an*4-6,H-92,an*8+12,80,38,'#fffdf5');PAL.forEach((c,i)=>{const[x,y,r]=this.pal(l,i),s=E.c[l]===i,R=r*(s?1.22:.9);if(s)el(x,y,R+6,R+6,'#ffe066');if(c==='arco')ARCO.forEach((k,j)=>{g.fillStyle=k;g.beginPath();g.moveTo(x,y);g.arc(x,y,R,j*TAU/6,(j+1)*TAU/6+.03);g.fill()});else bola(x,y,R,R,c)});
   const o=this.ok(l);palomita(o[0],o[1],o[2],q.uso>8?'#3fb96a':'#b9c6d6',q.uso>8?1+sin(T*6)*.06:1);g.restore()});
  if(VIVOS.length||E.ver){boton(W-62,62,42,'#8d6bf0');if(E.ver){g.save();g.translate(W-62,62);g.scale(.6,.6);cosa('lapiz',0,0,40);g.restore()}else cosa('pez',W-62,62,25)}},
 raya(p){const l=p.l,G=this.geo(l),q=E.l[l],x=(p.x-G.x)/G.s,y=(p.y-G.y)/G.s,c=PAL[E.c[l]];p.ar=(p.ar||0)+1;enLienzo(q.c,()=>{linea(c==='arco'?`hsl(${(p.ar*9)%360} 90% 62%)`:c,46,p.lx===undefined?x:p.lx,p.ly===undefined?y:p.ly,x+.1,y)});p.lx=x;p.ly=y;q.uso++},
 pista(){if(E.ver||E.l.some(q=>q.uso))return null;const G=this.geo(0);return[[G.x+G.w*.3,G.y+G.h*.4],[G.x+G.w*.6,G.y+G.h*.45],[G.x+G.w*.35,G.y+G.h*.6],[G.x+G.w*.65,G.y+G.h*.65]]},
 baja(p){if((VIVOS.length||E.ver)&&dent(p.x,p.y,W-62,62,60)){E.ver=!E.ver;A.toca();return}
  if(!E.ver)for(const l of[0,1]){for(let i=0;i<8;i++){const[x,y,r]=this.pal(l,i);if(abs(p.x-x)<r*1.13&&abs(p.y-y)<44){E.c[l]=i;A.pop(i);if(i<7&&CFG.voz)A.nombre('@'+[0,5,2,3,1,4,6][i]);return}}
   const o=this.ok(l);if(dent(p.x,p.y,o[0],o[1],58)){const q=E.l[l];if(q.uso<=8){A.tone(330,.12,{v:.12});return}enLienzo(q.c,()=>{g.globalCompositeOperation='source-over';molde(q.k,1)});const G=this.geo(l);VIVOS.push({k:q.k,c:q.c,x:G.x+G.w/2,y:G.y+G.h/2,s:G.s,s0:rnd(.3,.4),vx:rnd(45,80)*(l?-1:1),f:rnd(9),su:.6});if(VIVOS.length>12)VIVOS.shift();E.l[l]=this.hoja();A.fanfarria();chispas(G.x+G.w/2,G.y+G.h/2,30);E.tot=(E.tot||0)+1;if(E.tot%3===0)premio();else A.di('bien');return}
   const G=this.geo(l);if(p.x>G.x-10&&p.x<G.x+G.w+10&&p.y>G.y-10&&p.y<G.y+G.h+10){p.l=l;this.raya(p);return}}
  for(const v of VIVOS)if(dent(p.x,p.y,v.x,v.y,80)){v.su=.8;v.vx*=-1;A.boing();chispas(v.x,v.y,6,['corazon']);return}for(let i=0;i<5;i++)pt('burbuja',p.x+rnd(-20,20),p.y,{vy:rnd(-140,-60),v:1.2,r:rnd(6,16),va:0})},
 mueve(p){if(p.l!==undefined&&!E.ver)this.raya(p)}};
/* ================= MUSICA ================= */
const NOT=[261.63,293.66,329.63,349.23,392,440,493.88,523.25],CTE=['#f0403f','#ff8c22','#ffd21f','#3fb950','#24b3c9','#3b82f0','#8f56e8','#ff6fb0'],CORO=['gato','perro','pato','rana','vaca','cerdo','oveja','pollito'];
const CANC=[['estrella',[0,0,4,4,5,5,4,3,3,2,2,1,1,0]],['oveja',[2,1,0,1,2,2,2,1,1,1,2,4,4]],['vaca',[3,3,3,0,1,1,0,5,5,4,4,3]],['nube',[2,2,2,2,2,2,2,4,0,1,2]]];
ESC.musica={init(){E={k:NOT.map(()=>0),c:null,i:0,a:0};A.sinMus=true},sale(){A.sinMus=false},
 tec(i){const a=(W-40)/8,h=H*.42-i*13;return{x:20+a*i+5,y:H*.95-h,w:a-10,h}},can(i){return[W/2+(i-1.5)*112,68]},
 pinta(dt){fondo('musica',()=>{g.fillStyle=gv(0,H,'#ffd9ec','#c9b5ff','#8f8df5');g.fillRect(0,0,W,H);for(let i=0;i<7;i++)via('rgba(255,255,255,.12)',W/2,-60,W*(i*.17-.05),H,W*(i*.17+.06),H);for(let i=0;i<9;i++){const x=(i*139+60)%W,y=130+(i*71)%200;linea('#ffffff99',5,x,y,x,y-34,x+18,y-28);el(x-7,y,10,7,'#ffffff99',-.3)}rr(8,H*.5,W-16,24,12,'#a8744c');rr(8,H*.9,W-16,24,12,'#a8744c')});
  E.a=Math.max(0,E.a-dt);const sig=E.c!==null&&!E.a?CANC[E.c][1][E.i]:-1;
  NOT.forEach((n,i)=>{E.k[i]=Math.max(0,E.k[i]-dt*2.4);const q=this.tec(i),b=E.k[i],y=q.y+b*7;rr(q.x,y+8,q.w,q.h,22,osc(CTE[i],.3));rr(q.x,y,q.w,q.h,22,gv(y,y+q.h,luz(CTE[i],.22),CTE[i]));rr(q.x+8,y+8,q.w-16,20,10,'rgba(255,255,255,.4)');el(q.x+q.w/2,y+q.h-34,9,9,osc(CTE[i],.35));
   if(i===sig){const k=.5+.5*sin(T*7);g.strokeStyle=`rgba(255,255,255,${.6+k*.4})`;g.lineWidth=10;g.beginPath();g.roundRect(q.x+4,y+4,q.w-8,q.h-8,20);g.stroke();estrella(q.x+q.w/2,y+q.h*.45,q.w*.3*(1+k*.15),'#fff')}
   carita(CORO[i],q.x+q.w/2,q.y-44-abs(sin(b*6))*26,Math.min(44,q.w*.42));if(b>.25)el(q.x+q.w/2,q.y-26-abs(sin(b*6))*26,7,9,'#a02c4c')});
  CANC.forEach((c,i)=>{const[x,y]=this.can(i),s=E.c===i;boton(x,y,44,s?'#ffb02e':'#8d6bf0',s?1.1+sin(T*5)*.04:1);cosa(c[0],x,y,27)});
  if(E.c!==null){const n=CANC[E.c][1];for(let i=0;i<n.length;i++)el(W/2+(i-(n.length-1)/2)*26,134,i===E.i?11:8,i===E.i?11:8,i<E.i?'#fff':CTE[n[i]])}},
 pista(){if(E.c===null)return[this.can(0)];const q=this.tec(CANC[E.c][1][E.i]);return[[q.x+q.w/2,q.y+q.h*.5]]},
 toca(i){A.tone(NOT[i]*2,.7,{v:.26});A.tone(NOT[i]*4,.25,{v:.07});A.tone(NOT[i],.6,{v:.14,type:'triangle'});E.k[i]=1;const q=this.tec(i);pt('corazon',q.x+q.w/2,q.y-60,{vy:-90,vx:rnd(-30,30),v:1,r:12,c:CTE[i]});if(E.c!==null&&!E.a&&CANC[E.c][1][E.i]===i&&++E.i>=CANC[E.c][1].length){E.c=null;E.i=0;setTimeout(()=>{if(esc==='musica')premio()},700)}},
 cual(x,y){return y<H*.44?-1:NOT.findIndex((n,i)=>{const q=this.tec(i);return x>=q.x-5&&x<q.x+q.w+5&&y>=q.y-6})},
 baja(p){for(let i=0;i<4;i++)if(dent(p.x,p.y,...this.can(i),54)){E.c=E.c===i?null:i;E.i=0;A.toca();return}const i=this.cual(p.x,p.y);p.k=i;if(i>=0){this.toca(i);return}CORO.forEach((k,j)=>{const q=this.tec(j);if(dent(p.x,p.y,q.x+q.w/2,q.y-44,50)){A.animal(k);E.k[j]=.8}})},
 mueve(p){const i=this.cual(p.x,p.y);if(i>=0&&i!==p.k)this.toca(i);p.k=i}};
/* ================= COCINA ================= */
const PLATO=[{k:'pizza',t:['jitomate','queso','hongo','pina','aceituna','albahaca']},{k:'pastel',t:['fresa','vela','dona','corazonc','estrellac','cereza']},{k:'galleta',t:['ojo','chispa','boca','corazonc','estrellac','cereza']}];
function topin(k,x,y,r,t){g.save();g.translate(x,y);g.scale(r/30,r/30);
 if(k==='jitomate'){el(0,0,27,27,'#d9362f');el(0,0,22,22,'#ff6652');for(let i=0;i<5;i++)el(cos(i*TAU/5)*11,sin(i*TAU/5)*11,5,3.4,'#ffd9a0',i*TAU/5)}
 if(k==='queso'){via('#ffc928',-26,16,-26,-4,26,-16,26,16);via('#ffdf70',-26,-4,-4,-18,26,-16);el(-8,7,5,5,'#e8a51a');el(12,1,4,4,'#e8a51a')}
 if(k==='hongo'){rr(-8,-2,16,25,7,'#fff0dc');via('#c98d62',-26,4,'c',-26,-32,26,-32,26,4,'q',0,12,-26,4);el(-9,-11,5,4,'#ffe6cc');el(9,-9,4,3.4,'#ffe6cc')}
 if(k==='pina'){via('#ffcf3a',-22,-15,22,-15,13,18,-13,18);linea('#e8a51a',3,-14,-10,-8,14);linea('#e8a51a',3,0,-12,0,15);linea('#e8a51a',3,14,-10,8,14)}
 if(k==='aceituna'){g.strokeStyle='#4a5a34';g.lineWidth=13;g.beginPath();g.arc(0,0,14,0,TAU);g.stroke()}
 if(k==='albahaca'){via('#3fa65a',-24,10,'q',-10,-26,24,-14,'q',10,24,-24,10);linea('#2c7d42',3,-20,8,20,-11)}
 if(k==='fresa')cosa('fresa',0,0,28);if(k==='corazonc')corazon(0,2,24,'#ff4f7f');if(k==='estrellac')estrella(0,0,26,'#ffd23e');
 if(k==='cereza'){linea('#4fae5b',3.5,2,-6,'q',4,-22,14,-27);bola(0,6,18,18,'#e0263f')}
 if(k==='vela'){rr(-6,-12,12,40,4,'#8fd0ff');for(let i=0;i<3;i++)linea('#fff',4,-5,-2+i*11,5,-7+i*11);via('#ffb02e',-7,-15,'q',-6,-26,sin(T*9)*2,-34,'q',6,-26,7,-15,'q',0,-9,-7,-15);el(0,-18,3,5,'#fff3a0')}
 if(k==='dona'){g.strokeStyle='#e0a562';g.lineWidth=18;g.beginPath();g.arc(0,0,16,0,TAU);g.stroke();g.strokeStyle='#ff8fbd';g.lineWidth=12;g.beginPath();g.arc(0,0,16,0,TAU);g.stroke();for(let i=0;i<6;i++)el(cos(i)*16,sin(i)*16,2.4,2.4,['#fff','#ffe066','#7fe0ff'][i%3])}
 if(k==='ojo')ojo(0,0,22);if(k==='chispa'){el(0,0,20,18,'#6a3c22');el(-6,-6,6,4,'#9a6340')}if(k==='boca'){via('#d93f5f',-24,-8,'q',0,2,24,-8,'q',18,22,0,22,'q',-18,22,-24,-8);el(0,12,9,5,'#ff9cb0')}
 g.restore()}
let nPl=0;
ESC.cocina={init(){E={};this.otro()},otro(){const q=PLATO[nPl++%3];Object.assign(E,{q,puestos:[],fase:0,t:0,mor:[],of:null,ma:[0,0],vuela:[]});E.src=q.t.map((k,i)=>({k,i,x:0,y:0,p:null}));this.talla(1)},
 talla(f){const a=Math.min(128,(W-70)/6);(E.src||[]).forEach(o=>{o.hx=W/2+(o.i-2.5)*a;o.hy=H-72;if(f){o.x=o.hx;o.y=o.hy}});E.of=null},
 C(){return[W/2,H*.45,Math.min(H*.265,W*.2)]},
 base(x,y,r){const k=E.q.k;if(k==='pizza'){bola(x,y,r*1.06,r*1.0,'#e8a552');el(x,y,r*.9,r*.84,'#e5523c');el(x,y,r*.84,r*.78,'#ffdc7a');for(let i=0;i<9;i++)el(x+cos(i*2.4)*r*.58,y+sin(i*2.4)*r*.5,r*.11,r*.07,'#fff0b0')}
  if(k==='galleta'){bola(x,y,r*1.02,r*.98,'#dba066');for(let i=0;i<16;i++)el(x+cos(i*2.4)*r*(.2+i%4*.2),y+sin(i*2.4)*r*(.2+i%4*.19),r*.02,r*.015,'#b97a40');for(let i=0;i<22;i++)bola(x+cos(i*TAU/22)*r*.95,y+sin(i*TAU/22)*r*.91,r*.09,r*.09,'#ffd3e4')}
  if(k==='pastel'){const w=r*1.1,p=(a,b,c1,c2,m)=>{rr(x-w*m,y+a*r,w*2*m,b*r,r*.12,gv(y+a*r,y+(a+b)*r,c1,c2));for(let i=0;i<9;i++)el(x-w*m+w*2*m*(i+.5)/9,y+a*r+r*.05,w*m/8.4,r*(.09+i%2*.05),'#fff6fb')};p(.32,.6,'#ffb3d3','#f58ab8',1);p(-.26,.6,'#cbb6ff','#a98af0',.76);p(-.82,.58,'#9fe3d6','#6cc9bb',.5)}},
 dentro(x,y){const[cx,cy,r]=this.C();return E.q.k==='pastel'?abs(x-cx)<r*(y>cy+r*.3?1.05:y>cy-r*.3?.8:.55)&&y>cy-r*1.2&&y<cy+r*.95:hyp(x-cx,(y-cy)*1.05)<r*.95},
 comida(){const[x,y,r]=this.C();this.base(x,y,r);for(const q of E.puestos)topin(q.k,x+q.x*r,y+q.y*r,r*.17)},
 pinta(dt){const[cx,cy,r]=this.C();fondo('cocina',()=>{g.fillStyle=gv(0,H*.7,'#fff2d0','#ffe1b0');g.fillRect(0,0,W,H);for(let y=0;y<6;y++)for(let x=0;x<W/80+1;x++)if((x+y)%2)rr(x*80,y*80,80,80,0,'rgba(255,255,255,.45)');for(const q of[-1,1]){const X=q<0?222:W-122;rr(X-95,H*.1,190,14,7,'#c98d5e');for(let i=0;i<3;i++){rr(X-80+i*58,H*.1-58,42,58,10,['#ff8fbd','#8fd0ff','#a5e08a'][(i+(q>0?1:0))%3]);rr(X-83+i*58,H*.1-66,48,14,6,'#fff')}}
    rr(-10,H*.66,W+20,H*.4,0,gv(H*.66,H,'#9fdcc9','#69bda5'));rr(-10,H*.655,W+20,16,8,'#fff');rr(20,H-134,W-40,124,40,'#fff');rr(28,H-126,W-56,108,34,'#f4edff')});
  muneca(W*.12,H*.8,1.25,M[0],{t:T,feliz:E.fase===2||E.ma[0]>0});muneca(W*.88,H*.8,1.25,M[1],{t:T+1,feliz:E.fase===2||E.ma[1]>0});E.ma=E.ma.map(a=>Math.max(0,a-dt));
  if(E.q.k==='pastel'){el(cx,cy+r*.95,r*1.35,r*.26,'rgba(60,40,90,.2)');el(cx,cy+r*.9,r*1.35,r*.26,'#fff');el(cx,cy+r*.88,r*1.15,r*.2,'#e8f2fb')}else{el(cx,cy+12,r*1.24,r*1.18,'rgba(60,40,90,.2)');el(cx,cy,r*1.24,r*1.18,'#fff');el(cx,cy,r*1.16,r*1.1,'#e8f2fb')}
  if(E.fase===1){E.t+=dt;const k=Math.min(1,E.t*3)*Math.min(1,(3-E.t)*3);this.comida();g.globalAlpha=lim(k,0,1);rr(cx-r*1.5,cy-r*1.35,r*3,r*2.75,40,'#6a5aa8');rr(cx-r*1.3,cy-r*.95,r*2.6,r*2.1,28,gv(cy-r,cy+r,'#ff9d3d','#ffd86b'));this.comida();rr(cx-r*1.3,cy-r*.95,r*2.6,r*2.1,28,`rgba(255,140,40,${.25+sin(T*8)*.1})`);for(let i=0;i<4;i++)el(cx-r*.9+i*r*.6,cy-r*1.16,r*.1,r*.1,i<E.t*1.4?'#ffe066':'#8f80c8');g.globalAlpha=1;if(E.t>=3){E.fase=2;A.fanfarria();chispas(cx,cy,30);A.habla([['es','¡Listo! ¡A comer!'],...(CFG.ing?[['en','Yummy!']]:[])])}}
  else if(E.fase===2||E.fase===3){if(!E.of){const f=E.of=document.createElement('canvas');f.width=Math.ceil(r*3*DP*S);f.height=Math.ceil(r*3*DP*S);E.ofr=r;enLienzo(f,()=>{g.scale(DP*S,DP*S);g.translate(r*1.5-cx,r*1.5-cy);this.comida()});E.mor.forEach(m=>this.borra(m))}g.drawImage(E.of,cx-r*1.5,cy-r*1.5,r*3,r*3)}
  else this.comida();
  if(E.fase===3){E.t-=dt;if(E.t<=0&&!PEG){premio();this.otro();return}}
  if(E.fase===0){for(const v of E.vuela){v.t+=dt*2.6;const u=Math.min(1,v.t);topin(v.k,lerp(v.x,cx+v.a*r,u),lerp(v.y,cy+v.b*r,u)-sin(u*3.14)*90,r*.17*(1+sin(u*3.14)*.6));if(u>=1&&!v.f){v.f=1;this.pon(v.k,v.a,v.b)}}E.vuela=E.vuela.filter(v=>!v.f);
   for(const o of E.src){topin(o.k,o.hx,o.hy+(o.p?0:sin(T*3+o.i)*3),36);if(o.p){mueveO(o,dt)}else{o.x=o.hx;o.y=o.hy}}if(E.puestos.length>=4)palomita(W*.74,H*.2,50,'#3fb96a',1+sin(T*6)*.07)}
  else E.src.forEach(o=>{g.globalAlpha=.3;topin(o.k,o.hx,o.hy,36);g.globalAlpha=1})},
 encima(){if(E.fase===0)for(const o of E.src)if(o.p)topin(o.k,o.x,o.y,50)},
 pon(k,x,y){E.puestos.push({k,x,y});if(E.puestos.length>40)E.puestos.shift();A.pop(E.puestos.length);const[cx,cy,r]=this.C();chispas(cx+x*r,cy+y*r,5)},
 borra(m){const c=E.of,r=E.ofr;enLienzo(c,()=>{g.save();g.globalCompositeOperation='destination-out';for(let i=0;i<6;i++)el((m[0]+1.5+cos(i)*.15)*r,(m[1]+1.5+sin(i)*.15)*r,r*.27,r*.27,'#000');g.restore()})},
 pista(){const[x,y]=this.C();return E.fase===0?(E.puestos.length<4?[[E.src[1].hx,E.src[1].hy],[x,y]]:[[W*.74,H*.2]]):E.fase===2?[[x,y]]:null},
 baja(p){const[cx,cy,r]=this.C();if(E.fase===0){if(E.puestos.length>=4&&dent(p.x,p.y,W*.74,H*.2,72)){E.fase=1;E.t=0;E.of=null;A.brillo();A.habla([['es','¡Al horno!']]);return}const o=toma(p,E.src,62);if(o)A.toca();return}
  if(E.fase===2&&hyp(p.x-cx,p.y-cy)<r*1.25){const m=[lim((p.x-cx)/r,-1.1,1.1),lim((p.y-cy)/r,-1.1,1.1)];E.mor.push(m);if(E.of)this.borra(m);A.munch();E.ma[p.x>cx?1:0]=1.2;for(let i=0;i<10;i++)pt('miga',p.x,p.y,{vx:rnd(-180,180),vy:rnd(-220,-40),gr:800,v:.8,r:rnd(3,8)});if(E.mor.length>=9){E.fase=3;E.t=1.1}}},
 sube(p){const o=p.h;if(!o||o.p!==p)return;const[cx,cy,r]=this.C();o.p=null;p.h=null;if(E.fase!==0)return;if(toque(p)){let a,b,n=0;do{a=rnd(-.8,.8);b=rnd(-.95,.85)}while(!this.dentro(cx+a*r,cy+b*r)&&++n<60);E.vuela.push({k:o.k,x:o.hx,y:o.hy,a,b,t:0});return}if(this.dentro(p.x,p.y))this.pon(o.k,(p.x-cx)/r,(p.y-cy)/r)}};
/* ================= GRANJA: nube y sol juntas ================= */
const SOR=['zanahoria','fresa','sandia','manzana','flor','platano','uva','naranja','pollito','dino','helado','estrella','globo','unicornio','mariposa','pastel'];
ESC.granja={init(){E={pl:[0,1,2,3,4].map(()=>({e:0,c:0})),o:[{k:'nube',x:W*.25,y:H*.24,p:null,quieto:true},{k:'sol',x:W*.75,y:H*.24,p:null,quieto:true}],can:0,dicho:0}},
 talla(){if(E.o)E.o.forEach(o=>{o.x=lim(o.x,60,W-60);o.y=lim(o.y,80,H*.5)})},
 px(i){return W*(.13+i*.185)},py(){return H*.8},
 pinta(dt){fondo('granja',()=>{cielo(['#8fdcff','#dff6ff','#fff1cf']);lomas();g.save();g.translate(W*.88,H*.55);g.scale(.8,.8);rr(-70,-110,140,112,6,'#e2504f');via('#c93f43',-88,-104,-60,-166,0,-196,60,-166,88,-104);rr(-30,-70,60,72,4,'#fff');rr(-25,-65,50,67,2,'#c93f43');linea('#fff',5,-25,-65,25,2);linea('#fff',5,25,-65,-25,2);el(0,-136,16,16,'#fff');g.restore();rr(-10,H*.7,W+20,H*.32,0,gv(H*.7,H,'#b98058','#8f5a3a'));for(let i=0;i<9;i++)rr(-10,H*.72+i*26,W+20,7,3,'rgba(80,40,20,.13)');for(let i=0;i<16;i++){rr(i*W/15-9,H*.62,18,H*.1,6,'#fff');}rr(-5,H*.64,W+10,10,5,'#fff');rr(-5,H*.68,W+10,10,5,'#fff')});
  const nu=E.o[0],so=E.o[1],y=this.py();E.o.forEach(o=>{if(o.p){o.x+=(o.p.x-o.x)*Math.min(1,dt*18);o.y+=(Math.min(H*.56,o.p.y)-o.y)*Math.min(1,dt*18)}});
  E.pl.forEach((q,i)=>{const x=this.px(i),R=W*.075;el(x,y+16,R,24,'#6f4128');el(x,y+10,R*.93,20,q.e&&q.c>0?'#7d4a2e':'#96603f');const agua=abs(nu.x-x)<W*.09,luzz=abs(so.x-x)<W*.09;q.ba=Math.max(0,(q.ba||0)-dt);
   const ped=q.e===1?'nube':q.e===2?'sol':q.e===3?'dos':null,va=q.e===1&&agua||q.e===2&&luzz||q.e===3&&agua&&luzz;if(va){q.c+=dt*.6;if(Math.random()<dt*7)pt('estrella',x+rnd(-40,40),y-rnd(10,90),{vy:-60,v:.6,r:8,c:'#fff3a0'})}
   if(q.c>=1){q.c=0;q.e++;A.brillo();chispas(x,y-40,10,['estrella']);if(q.e===4){q.k=dado(SOR,1,E.pl.map(z=>z.k))[0];q.ba=1;A.fanfarria();chispas(x,y-100,24);A.nombre(q.k)}}
   const cr=q.e+q.c,bam=sin(T*2+i)*4;if(q.e===0){const k=.5+.5*sin(T*4+i);el(x,y+6,18+k*5,9+k*2,'#5a3320');for(const s of[-9,3,12])el(x+s,y-14-k*9,5,7,'#ffe0a0',.3)}
   if(q.e>=1&&q.e<4){const h=lerp(18,120,lim((cr-1)/3,0,1));linea('#4fae5b',9,x,y+8,'q',x+bam*.4,y-h*.5,x+bam,y-h);const n=1+Math.floor(h/36);for(let j=0;j<n;j++){const yy=y-h*(j+1)/(n+.4),sd=j%2?1:-1;el(x+sd*17+bam*.5,yy,18,8,'#66c873',sd*-.4)}if(q.e===3){bola(x+bam,y-h-14,22+q.c*8,26+q.c*8,'#ff9cc6');el(x+bam,y-h+6,18,8,'#4fae5b')}else{el(x+bam-9,y-h-4,12,7,'#7ddc8a',.6);el(x+bam+9,y-h-4,12,7,'#7ddc8a',-.6)}
    if(ped&&!va){const yy=y-h-86+sin(T*3+i)*5;el(x,yy,36,32,'#ffffffee');via('#ffffffee',x-9,yy+28,x+9,yy+28,x,yy+44);if(ped==='dos'){gota(x-14,yy+2,10);cosa('sol',x+14,yy,17)}else if(ped==='nube')gota(x,yy+4,14);else cosa('sol',x,yy,24)}}
   if(q.e===4){linea('#4fae5b',9,x,y+8,'q',x+bam*.4,y-60,x+bam,y-110);el(x-18,y-50,18,8,'#66c873',.4);el(x+18,y-70,18,8,'#66c873',-.4);cosa(q.k,x+bam,y-138-abs(sin(T*4+i))*9,52*(1+q.ba*.35))}});
  if(abs(nu.x-so.x)<W*.2){g.globalAlpha=.7;ARCO.forEach((c,i)=>{g.strokeStyle=c;g.lineWidth=9;g.beginPath();g.arc((nu.x+so.x)/2,Math.max(nu.y,so.y)+70,130-i*9,Math.PI,TAU);g.stroke()});g.globalAlpha=1}
  if(!cam&&Math.random()<dt*34)pt('gota',nu.x+rnd(-62,62),nu.y+32,{vy:360,gr:300,v:Math.max(.3,(H*.78-nu.y)/520),r:6,va:0});
  const gg=g.createRadialGradient(so.x,so.y,30,so.x,so.y,170);gg.addColorStop(0,'rgba(255,240,140,.6)');gg.addColorStop(1,'rgba(255,240,140,0)');el(so.x,so.y,170,170,gg);via('rgba(255,240,140,.28)',so.x-38,so.y+20,so.x+38,so.y+20,so.x+W*.085,H*.8,so.x-W*.085,H*.8);solCara(so.x,so.y,46*(so.p?1.1:1),so.p?.8+sin(T*4)*.1:0);
  nube(nu.x,nu.y,1.15*(nu.p?1.1:1),'#e4effd');ojo(nu.x-16,nu.y-6,7,{cierra:nu.p?1:0,feliz:true});ojo(nu.x+16,nu.y-6,7,{cierra:nu.p?1:0,feliz:true});linea('#6a7ab0',3,nu.x-6,nu.y+7,'q',nu.x,nu.y+14,nu.x+6,nu.y+7);
  rr(W/2-160,14,320,56,28,'rgba(255,255,255,.85)');for(let i=0;i<5;i++)i<E.can%5||E.lle?cosa('zanahoria',W/2+(i-2)*56,42,20):el(W/2+(i-2)*56,42,13,13,'#e6dcfa')},
 pista(){const i=E.pl.findIndex(q=>q.e===0),x=this.px(Math.max(0,i));if(i>=0&&E.pl.every(q=>q.e===0))return[[x,this.py()]];const j=E.pl.findIndex(q=>q.e===4);if(j>=0)return[[this.px(j),this.py()-130]];const n=E.pl.findIndex(q=>q.e===1||q.e===3),s=E.pl.findIndex(q=>q.e===2);if(n>=0)return[[E.o[0].x,E.o[0].y],[this.px(n),H*.36]];if(s>=0)return[[E.o[1].x,E.o[1].y],[this.px(s),H*.36]];return null},
 baja(p){if(toma(p,E.o,88)){A.toca();return}E.pl.forEach((q,i)=>{const x=this.px(i),y=this.py();if(abs(p.x-x)>W*.09||p.y<y-200)return;if(q.e===0){q.e=1;q.c=0;A.boing();chispas(x,y,8,['bolita'])}else if(q.e===4){A.pop(E.can);A.nombre(q.k);chispas(x,y-130,20);if(ANIM.includes(q.k)){A.animal(q.k);pt('cara',x,y-138,{k:q.k,vx:rnd(-200,200),vy:-700,gr:700,v:3,r:46,va:0})}q.e=0;E.can++;if(E.can%5===0)setTimeout(()=>{if(esc==='granja')premio()},1200)}else if(p.y>y-150){A.cepilla();chispas(x,y-40,4,['flor'])}})},
 sube(p){const o=p.h;if(o&&o.p===p){o.p=null;p.h=null}}};
/* ================= GLOBO COOPERATIVO ================= */
ESC.globo={init(){E={y:H*.6,vy:0,o:[],s:1,n:0,x:0,nu:[...Array(7)].map((_,i)=>({x:i*W/6,y:rnd(H*.08,H*.7),s:rnd(.6,1.2)})),b:[0,0],ult:-1}},
 bot(l){return[l?W-108:108,H-104,78]},
 pinta(dt){fondo('globo',()=>{g.fillStyle=gv(0,H,'#5db8ff','#b8e8ff','#fff1d6');g.fillRect(0,0,W,H);el(W*.8,H*.18,56,56,'#fff3b0');el(W*.8,H*.18,86,86,'rgba(255,243,176,.35)')});
  let on=[0,0];P.forEach(p=>{if(!p.muerto&&p.l!==undefined)on[p.l]=1});const n=on[0]+on[1];if(!PEG)E.x+=dt*150;
  for(const c of E.nu){c.x-=dt*60*c.s;if(c.x<-120){c.x=W+120;c.y=rnd(H*.08,H*.7)}nube(c.x,c.y,c.s,'rgba(255,255,255,.75)')}
  for(const[z,co,al,an]of[[.35,'#a9dcb4',.16,520],[.8,'#7fcf8c',.1,380]]){const o=-(E.x*z)%an;g.fillStyle=co;g.beginPath();g.moveTo(-an,H);for(let x=-an;x<W+an*2;x+=an)g.quadraticCurveTo(o+x+an/2,H*(1-al*2),o+x+an,H*(1-al*.55));g.lineTo(W+an*2,H);g.fill()}
  const obj=[H*.74,H*.54,H*.34][n];E.vy+=(obj-E.y)*dt*4-E.vy*dt*3;E.y+=E.vy*dt;const x=W*.36,y=E.y;
  E.s-=dt;if(E.s<=0&&!PEG){E.s=rnd(1.5,2.1);let l;do l=pick([0,1,1,2,2]);while(l===E.ult&&Math.random()<.75);E.ult=l;const k=Math.random()<.4?'estrella':pick(TODAS);for(let i=0;i<(k==='estrella'?3:1);i++)E.o.push({k,x:W+70+i*78,y:[H*.74,H*.54,H*.34][l]-40+(i===1?-22:0)})}
  for(let i=E.o.length-1;i>=0;i--){const o=E.o[i];o.x-=dt*(PEG?0:165);const yy=o.y+sin(T*3+o.x*.01)*6;if(o.x<-60){E.o.splice(i,1);continue}if(o.k!=='estrella')burbuja(o.x,yy,52);cosa(o.k,o.x,yy,o.k==='estrella'?27:33);if(abs(o.x-x)<105&&yy>y-165&&yy<y+118){E.o.splice(i,1);A.pop(E.n);chispas(o.x,yy,10);if(o.k!=='estrella')A.nombre(o.k);E.n++;if(E.n%15===0)premio()}}
  g.save();g.translate(x,y);g.rotate(lim(E.vy*.0006,-.12,.12)+sin(T*1.4)*.02);const f=n?1+sin(T*30)*.15:0;for(const q of[-1,1])linea('#a87848',4,q*38,58,q*58,-20);
  g.save();g.beginPath();g.ellipse(0,-88,108,106,0,0,TAU);g.clip();for(let i=0;i<7;i++){g.fillStyle=['#ff6fa8','#ffd23e','#5cc46a','#4f9bf5','#8d6bf0','#ff9d3d','#ff6fa8'][i];g.beginPath();const a=-110+i*220/7,b=a+220/7+1;g.moveTo(0,-198);g.quadraticCurveTo(a*1.25,-90,a*.45,30);g.lineTo(b*.45,30);g.quadraticCurveTo(b*1.25,-90,0,-198);g.fill()}el(-44,-130,22,34,'rgba(255,255,255,.35)',.4);g.restore();
  if(f){via('#ff9d3d',-15,48,'q',-13,24,0,16-24*f*n*.6,'q',13,24,15,48);via('#ffe066',-8,48,'q',-6,32,0,26-10*f*n*.5,'q',6,32,8,48)}
  g.save();g.beginPath();g.rect(-90,-60,180,146);g.clip();muneca(-27,120,.56,M[0],{t:T,feliz:n>0});muneca(27,120,.56,M[1],{t:T+1,feliz:n>0});g.restore();rr(-62,76,124,54,[6,6,20,20],gv(76,130,'#d9a06a','#b0733f'));for(let i=0;i<4;i++)linea('rgba(90,50,20,.25)',3,-50+i*33,82,-46+i*31,124);rr(-68,70,136,14,7,'#8a5634');g.restore();
  for(const l of[0,1]){const[bx,by,r]=this.bot(l);mano(bx,by,r,l?'#8d6bf0':'#ff5fa2',on[l]);if(on[l]&&!E.b[l])A.tone(l?520:420,.3,{to:l?780:640,v:.16});E.b[l]=on[l]}
  rr(W/2-150,14,300,58,29,'rgba(255,255,255,.85)');cosa('estrella',W/2-108,43,20);const u=(E.n%15)/15;rr(W/2-74,32,200,22,11,'#e6dcfa');if(u)rr(W/2-74,32,Math.max(22,200*u),22,11,'#ffc82e')},
 pista(){return[[...this.bot((QUIETO*.55|0)%2).slice(0,2)]]},
 baja(p){for(const l of[0,1]){const b=this.bot(l);if(dent(p.x,p.y,b[0],b[1],112)){p.l=l;return}}if(p.y>H*.12)p.l=p.x>W/2?1:0}};
