// Efectos visuales de poderes: cada hechizo, runa y habilidad tiene el suyo
(function(){
const E=[];let CX=0,CY=0;const R=(a,b)=>a+Math.random()*(b-a);
const add=o=>{o.t=0;o.dur=o.dur||.6;E.push(o);return o};
const sc=(x,y)=>[x*TS-CX,y*TS-CY+10];
function glow(x,y,r,c,a){g.save();g.globalCompositeOperation='lighter';const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,'rgba('+c+','+a+')');q.addColorStop(.5,'rgba('+c+','+a*.4+')');q.addColorStop(1,'rgba('+c+',0)');g.fillStyle=q;g.fillRect(x-r,y-r,2*r,2*r);g.restore()}
function zig(x0,y0,x1,y1,j,c,w,a){const n=Math.max(4,Math.round(Math.hypot(x1-x0,y1-y0)/9));g.save();g.globalCompositeOperation='lighter';for(const [lw,col] of [[w*3,c+','+a*.35],[w,'255,255,255,'+a]]){g.strokeStyle='rgba('+col+')';g.lineWidth=lw;g.lineJoin='round';g.beginPath();g.moveTo(x0,y0);for(let i=1;i<n;i++){const f=i/n;g.lineTo(x0+(x1-x0)*f+R(-j,j),y0+(y1-y0)*f+R(-j,j))}g.lineTo(x1,y1);g.stroke()}g.restore()}
function ring(x,y,r,c,a,w){g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba('+c+','+a+')';g.lineWidth=w||2;g.beginPath();g.ellipse(x,y,r,r*.42,0,0,6.283);g.stroke();g.restore()}
function embers(o,p,c,grav){g.save();g.globalCompositeOperation='lighter';for(const e of o.pt){const d=e.v*p*40,x=o.sx+Math.cos(e.a)*d,y=o.sy-8+Math.sin(e.a)*d*.6+(grav?p*p*30:0);g.fillStyle='rgba('+c+','+(1-p)+')';g.fillRect(x-1,y-1,e.s,e.s)}g.restore()}
const pts=(n,v)=>Array.from({length:n},()=>({a:R(0,6.283),v:R(.4,1)*(v||1),s:R(1.5,3.2),ph:R(0,6.283)}));
// ----- constructores -----
const circle=(c,r)=>add({k:'circle',c,r:r||1,dur:.7});
const heal=(c,big,x,y)=>add({k:'heal',c,big,dur:.9+big*.3,pt:pts(14+big*8),x:x??P.x,y:y??P.y});
const ray=(x0,y0,x1,y1,c,w)=>add({k:'ray',x0,y0,x1,y1,c,w,dur:.38});
const sky=(x,y,c,big)=>add({k:'sky',x,y,c,big,dur:.55});
const boom=(x,y,r,c,big)=>add({k:'boom',x,y,r,c,big,dur:.6,pt:pts(18+Math.round(r*6))});
const ball=(x0,y0,x1,y1,c,s,then)=>add({k:'ball',x0,y0,x1,y1,c,s,dur:.34,then});
const meteor=(x,y,c,then)=>add({k:'meteor',x,y,c,dur:.5,then});
const wind=(c,el)=>add({k:'wind',c,el,dur:.7,dir:P.dir,ln:Array.from({length:9},()=>({y:R(-30,4),x:R(-14,14),l:R(14,34)}))});
const shield=()=>add({k:'shield',dur:.9});
const fury=(r,c,big)=>add({k:'fury',r,c,big,dur:.7,pt:pts(16+big*14),x:P.x,y:P.y});
const slash=(x,y)=>add({k:'slash',x,y,dur:.4,pt:pts(10)});
const arrow=(x0,y0,x1,y1)=>add({k:'arrow',x0,y0,x1,y1,dur:.4});
const skull=(x0,y0,x1,y1)=>add({k:'skull',x0,y0,x1,y1,dur:.6,pt:pts(12)});
const wallfx=(x,y)=>add({k:'wall',x,y,dur:.9});
const storm=(L)=>add({k:'storm',L,dur:1.0});
const wave=(r)=>add({k:'wave',r,dur:.7,x:P.x,y:P.y,pt:pts(20)});
const bomb=(x,y,r)=>add({k:'bomb',x,y,r,dur:.7,pt:pts(20)});
// ----- dibujo -----
function draw1(o,p,dt){const [px,py]=sc(P.x,P.y),ease=1-(1-p)*(1-p),f=1-p;
 switch(o.k){
 case 'circle':{const rx=22+14*ease,a0=o.t*3;g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba('+o.c+','+f*.9+')';g.lineWidth=1.5;for(const m of [1,.62]){g.beginPath();g.ellipse(px,py+2,rx*m,rx*m*.42,0,0,6.283);g.stroke()}
  g.fillStyle='rgba('+o.c+','+f+')';for(let i=0;i<8;i++){const a=a0+i*.785;g.fillRect(px+Math.cos(a)*rx*.81-1.5,py+2+Math.sin(a)*rx*.34-1.5,3,3)}for(let i=0;i<3;i++){const a=-a0*1.3+i*2.094;g.fillRect(px+Math.cos(a)*rx*.5-1,py+2+Math.sin(a)*rx*.21-1,2,2)}g.restore();glow(px,py,24,o.c,.25*f);break}
 case 'heal':{const c=o.c,[hx,hy]=sc(o.x,o.y);ring(hx,hy+2,10+26*ease,c,f*.8,2);if(o.big>=1){const h=70*Math.min(1,p*3)*(p>.7?(1-p)/.3:1);g.save();g.globalCompositeOperation='lighter';const q=g.createLinearGradient(0,hy-h,0,hy);q.addColorStop(0,'rgba('+c+',0)');q.addColorStop(1,'rgba('+c+',.45)');g.fillStyle=q;g.fillRect(hx-13-o.big*3,hy-h,26+o.big*6,h);g.restore()}
  g.save();g.globalCompositeOperation='lighter';for(const e of o.pt){const q=(p*1.1+e.ph/6.283)%1,a=e.ph+q*7,x=hx+Math.cos(a)*(12+e.v*8),y=hy-q*58;g.fillStyle='rgba('+c+','+(1-q)*.95+')';if(e.s>2.4&&o.big>=0){g.fillRect(x-1,y-3,2,6);g.fillRect(x-3,y-1,6,2)}else g.fillRect(x-1,y-1,e.s,e.s)}g.restore();glow(hx,hy-20,26+o.big*8,c,.35*f);break}
 case 'ray':{const [a,b]=sc(o.x0,o.y0-.5),[x,y]=sc(o.x1,o.y1-.4);zig(a,b-8,x,y-4,6+o.w*2,o.c,o.w,Math.min(1,f*2));glow(x,y-4,22*o.w*.6+10,o.c,.8*f);if(p<.3){g.save();g.fillStyle='rgba(255,255,255,'+(.25*(1-p/.3))+')';g.fillRect(0,0,9999,9999);g.restore()}break}
 case 'sky':{const [x,y]=sc(o.x,o.y);const top=y-170;if(p<.55)zig(x+R(-8,8),top,x,y-6,10+o.big*6,o.c,2+o.big*2,1);glow(x,y-6,30+o.big*30,o.c,.9*f);ring(x,y,10+40*ease,o.c,f,2);if(p<.25){g.save();g.fillStyle='rgba(255,255,255,'+(.3*(1-p/.25)*(1+o.big))+')';g.fillRect(0,0,9999,9999);g.restore()}break}
 case 'boom':{const [x,y]=sc(o.x,o.y),r=o.r*TS;o.sx=x;o.sy=y;glow(x,y-6,r*(.6+ease),o.c,.9*f);ring(x,y+2,r*ease,o.c,f,3);ring(x,y+2,r*ease*.7,'255,255,255',f*.7,2);g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba('+o.c+','+f+')';g.lineWidth=2;for(let i=0;i<10;i++){const a=i*.628+(o.big?.3:0),d1=r*ease*.3,d2=r*ease*(.7+.4*(i%2));g.beginPath();g.moveTo(x+Math.cos(a)*d1,y-4+Math.sin(a)*d1*.6);g.lineTo(x+Math.cos(a)*d2,y-4+Math.sin(a)*d2*.6);g.stroke()}g.restore();embers(o,p,o.c,1);break}
 case 'ball':{const x0=o.x0,y0=o.y0,x1=o.x1,y1=o.y1,e=Math.min(1,p),[ax,ay]=sc(x0+(x1-x0)*e,y0+(y1-y0)*e-.5);for(let i=0;i<6;i++){const q=Math.max(0,e-i*.06),[tx,ty]=sc(x0+(x1-x0)*q,y0+(y1-y0)*q-.5);glow(tx+R(-2,2),ty+R(-2,2),(10-i)*o.s,o.c,.55-i*.07)}glow(ax,ay,16*o.s,'255,240,200',.9);break}
 case 'meteor':{const [x,y]=sc(o.x,o.y),e=Math.min(1,p*1.1),sx=x-120*(1-e),sy=y-220*(1-e);for(let i=0;i<9;i++){const q=Math.max(0,e-i*.03),qx=x-120*(1-q),qy=y-220*(1-q);glow(qx+R(-3,3),qy+R(-3,3),(26-i*2.2),o.c,.5-i*.04)}glow(sx,sy,24,'255,235,190',1);break}
 case 'bomb':{const [x,y]=sc(o.x,o.y),t=o.t;o.sx=x;o.sy=y;if(p<.35){const k=Math.abs(Math.sin(t*28));glow(x,y-10,10+6*k,'255,230,120',.9);g.fillStyle='rgba(30,30,30,.9)';g.beginPath();g.arc(x,y-10,5,0,6.283);g.fill()}else{const q=(p-.35)/.65,e2=1-(1-q)*(1-q),r=o.r*TS;glow(x,y-8,r*(.7+e2),'255,220,120',.95*(1-q));ring(x,y+2,r*e2,'255,255,220',1-q,3);ring(x,y+2,r*e2*.6,'255,170,60',1-q,2);g.save();g.fillStyle='rgba(255,255,255,'+(.35*(1-q))+')';if(q<.2)g.fillRect(0,0,9999,9999);g.restore();for(const e of o.pt){const d=e.v*q*r*1.2;g.fillStyle='rgba(255,210,100,'+(1-q)+')';g.fillRect(x+Math.cos(e.a)*d,y-8+Math.sin(e.a)*d*.6,e.s,e.s)}}break}
 case 'wind':{const dr={0:[0,-1],1:[1,0],2:[0,1],3:[-1,0]}[o.dir]||[0,1];g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba('+o.c+','+f+')';g.lineWidth=2;for(const l of o.ln){const b=-dr[0]*(10+ease*34)+l.x*Math.abs(dr[1]),b2=-dr[1]*(6+ease*22)*.7+l.y;g.beginPath();g.moveTo(px+b,py+b2);g.lineTo(px+b-dr[0]*l.l,py+b2-dr[1]*l.l*.7);g.stroke()}
  for(let i=0;i<2;i++){g.beginPath();g.ellipse(px,py+2-i*14,16+ease*12,(16+ease*12)*.4,o.t*9+i,0,4.2);g.stroke()}g.restore();if(o.el){g.save();for(let i=0;i<3;i++)zig(px+R(-14,14),py-40,px+R(-14,14),py,5,'255,240,120',1.2,f);g.restore()}glow(px,py-20,22,o.c,.3*f);break}
 case 'shield':{const r=26+6*Math.sin(p*9);g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(120,190,255,'+(1-p*.6)+')';g.lineWidth=2;for(const m of [1,.8]){g.beginPath();for(let i=0;i<7;i++){const a=o.t*(m===1?2:-2)+i*1.047,x=px+Math.cos(a)*r*m*(.8+ease*.3),y=py-24+Math.sin(a)*r*m*1.1*(.8+ease*.3);i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke()}g.restore();glow(px,py-24,30,'120,190,255',.45*f);break}
 case 'fury':{const [x,y]=sc(o.x,o.y),r=o.r*TS;o.sx=x;o.sy=y;ring(x,y+2,r*ease,o.c,f,4);ring(x,y+2,r*ease*.65,'255,200,120',f,2);glow(x,y-14,r*.9,o.c,.55*f);g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba('+o.c+','+f*.9+')';for(let i=0;i<12;i++){const a=i*.5236,d=r*ease*.95,h=(10+14*Math.sin(p*3.14))*(1+o.big*.6),cx2=x+Math.cos(a)*d,cy=y+2+Math.sin(a)*d*.42;g.beginPath();g.moveTo(cx2-4,cy);g.lineTo(cx2,cy-h);g.lineTo(cx2+4,cy);g.fill()}
  if(o.big){g.strokeStyle='rgba(60,20,10,'+f+')';g.lineWidth=2;for(let i=0;i<8;i++){const a=i*.785+.2;g.beginPath();g.moveTo(x,y+2);let cx2=x,cy=y+2;for(let k=1;k<5;k++){cx2+=Math.cos(a+R(-.3,.3))*r*ease*.22;cy+=Math.sin(a+R(-.3,.3))*r*ease*.1;g.lineTo(cx2,cy)}g.stroke()}}g.restore();embers(o,p,o.c,1);break}
 case 'slash':{const [x,y]=sc(o.x,o.y);o.sx=x;o.sy=y;g.save();g.globalCompositeOperation='lighter';const q=Math.min(1,p*2.2);for(const s of [-1,1]){g.strokeStyle='rgba(255,'+(s>0?120:200)+',80,'+f+')';g.lineWidth=4*f+1;g.beginPath();g.moveTo(x-s*22,y-34);g.lineTo(x-s*22+s*44*q,y-34+40*q);g.stroke();g.strokeStyle='rgba(255,255,255,'+f+')';g.lineWidth=1.5;g.stroke()}g.restore();glow(x,y-14,26,'255,110,60',.7*f);embers(o,p,'255,190,90',1);break}
 case 'arrow':{const e=Math.min(1,p*2.4),[ax,ay]=sc(o.x0+(o.x1-o.x0)*e,o.y0+(o.y1-o.y0)*e-.5),[bx,by]=sc(o.x0+(o.x1-o.x0)*Math.max(0,e-.25),o.y0+(o.y1-o.y0)*Math.max(0,e-.25)-.5);g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,215,100,'+f+')';g.lineWidth=3;g.beginPath();g.moveTo(bx,by);g.lineTo(ax,ay);g.stroke();g.strokeStyle='#fff';g.lineWidth=1;g.stroke();g.restore();glow(ax,ay,10,'255,220,120',.9);
  if(e>=1){const [x,y]=sc(o.x1,o.y1-.4),q=(p-.42)/.58;if(q>0){ring(x,y,8+20*q,'255,215,100',1-q,2);g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(255,230,140,'+(1-q)+')';g.lineWidth=1.5;for(let i=0;i<8;i++){const a=i*.785;g.beginPath();g.moveTo(x+Math.cos(a)*6,y+Math.sin(a)*6);g.lineTo(x+Math.cos(a)*(10+16*q),y+Math.sin(a)*(10+16*q));g.stroke()}g.strokeStyle='rgba(255,80,60,'+(1-q)+')';g.beginPath();g.arc(x,y,12*(1-q*.5),0,6.283);g.moveTo(x-16,y);g.lineTo(x+16,y);g.moveTo(x,y-16);g.lineTo(x,y+16);g.stroke();g.restore()}}break}
 case 'skull':{const e=Math.min(1,p*1.8),[x0,y0]=sc(o.x0,o.y0-.5),[x1,y1]=sc(o.x1,o.y1-.4),x=x0+(x1-x0)*e,y=y0+(y1-y0)*e;g.save();g.globalCompositeOperation='lighter';for(let k=0;k<2;k++){g.strokeStyle='rgba('+(k?'200,120,255':'120,40,200')+','+(1-p*.5)+')';g.lineWidth=3-k;g.beginPath();for(let i=0;i<=20;i++){const q=i/20*e,xx=x0+(x1-x0)*q,yy=y0+(y1-y0)*q+Math.sin(q*14+o.t*20+k*3)*7*(1-q*.3);i?g.lineTo(xx,yy):g.moveTo(xx,yy)}g.stroke()}g.restore();
  if(e<1){g.font='16px serif';g.textAlign='center';g.fillText('💀',x,y+5)}else{const q=(p-.55)/.45;if(q>0){glow(x1,y1,36*(1-q*.4),'160,60,255',.9*(1-q));ring(x1,y1+6,10+34*q,'200,120,255',1-q,3);g.save();g.globalCompositeOperation='lighter';for(const w of o.pt){const d=q*34*w.v;g.fillStyle='rgba(190,100,255,'+(1-q)+')';g.fillRect(x1+Math.cos(w.a)*d,y1-q*30+Math.sin(w.a)*d*.5,w.s,w.s*2)}g.restore();g.font='20px serif';g.globalAlpha=1-q;g.textAlign='center';g.fillText('💀',x1,y1-q*26);g.globalAlpha=1}}break}
 case 'wall':{const [x,y]=sc(o.x+.5,o.y+.5);glow(x,y,30,'160,120,255',.5*f);ring(x,y+8,16+14*ease,'190,160,255',f,2);g.save();g.globalCompositeOperation='lighter';g.fillStyle='rgba(190,160,255,'+f+')';for(let i=0;i<10;i++){const a=i*.628+o.t*2,d=14+ease*8,h=(i%3+1)*7*ease;g.fillRect(x+Math.cos(a)*d-1,y+4+Math.sin(a)*d*.42-h,2,h)}g.restore();break}
 case 'storm':{for(const t of o.L){const [x,y]=sc(t.x,t.y),cl=y-110;g.save();g.fillStyle='rgba(50,55,80,'+(.85*Math.min(1,p*4)*(p>.8?(1-p)/.2:1))+')';for(let i=0;i<6;i++){g.beginPath();g.ellipse(x+(i-2.5)*12,cl+Math.sin(i*2+o.t*3)*3,15,9,0,0,6.283);g.fill()}g.restore();const ph=(p*3+t.d)%1;if(ph<.3&&p>.15&&p<.85){zig(x+R(-6,6),cl+6,x,y-6,9,'180,220,255',2.2,1);glow(x,y-6,30,'180,220,255',.9*(1-ph/.3))}}if(p>.2&&p<.3){g.save();g.fillStyle='rgba(200,225,255,.18)';g.fillRect(0,0,9999,9999);g.restore()}break}
 case 'wave':{const [x,y]=sc(o.x,o.y);o.sx=x;o.sy=y;const r=o.r*TS;for(let k=0;k<3;k++){const q=Math.max(0,Math.min(1,p*1.4-k*.18));if(q>0&&q<1)ring(x,y+2,r*q,k?'255,120,40':'255,200,80',(1-q)*.9,3-k*.6)}glow(x,y-10,r*.7,'255,130,40',.4*f);g.save();g.globalCompositeOperation='lighter';for(let i=0;i<18;i++){const a=i*.349,q=Math.min(1,p*1.3),d=r*q,h=(8+10*Math.sin(p*3.14))*(1+(i%3)*.4);g.fillStyle='rgba(255,'+(110+(i%3)*50)+',40,'+f*.9+')';const cx2=x+Math.cos(a)*d,cy=y+2+Math.sin(a)*d*.42;g.beginPath();g.moveTo(cx2-3,cy);g.lineTo(cx2+(i%2?2:-2),cy-h);g.lineTo(cx2+3,cy);g.fill()}g.restore();break}
 }}
const _dfx2=drawFX;drawFX=function(camx,camy,dt){_dfx2(camx,camy,dt);CX=camx;CY=camy;
 // auras persistentes
 try{const t=performance.now();if(typeof WARD!=='undefined'&&NOW()<WARD.t){const [px,py]=sc(P.x,P.y),L=(WARD.t-NOW())/1000,a=L<5?.5+.5*Math.sin(t/80):1;g.save();g.globalCompositeOperation='lighter';g.strokeStyle='rgba(130,190,255,'+.35*a+')';g.lineWidth=1.5;g.beginPath();for(let i=0;i<7;i++){const an=t/900+i*1.047,x=px+Math.cos(an)*24,y=py-24+Math.sin(an)*26;i?g.lineTo(x,y):g.moveTo(x,y)}g.stroke();g.restore();glow(px,py-24,28,'120,180,255',.12*a)}
  if(typeof HASTE!=='undefined'&&NOW()<HASTE.t&&P.moving){const [px,py]=sc(P.x,P.y),dr={0:[0,-1],1:[1,0],2:[0,1],3:[-1,0]}[P.dir]||[0,1];g.save();g.globalCompositeOperation='lighter';g.strokeStyle=HASTE.f>1.5?'rgba(255,240,120,.5)':'rgba(150,220,255,.45)';g.lineWidth=1.5;for(let i=0;i<3;i++){const y=py-8-i*10+R(-2,2),x=px-dr[0]*(14+i*5);g.beginPath();g.moveTo(x,y);g.lineTo(x-dr[0]*18,y-dr[1]*10);g.stroke()}g.restore()}}catch(e){}
 for(let i=E.length-1;i>=0;i--){const o=E[i];o.t+=dt;const p=o.t/o.dur;if(p>=1){if(o.then){const n=o.then();if(n)add(n)}E.splice(i,1);continue}try{draw1(o,p,dt)}catch(e){window.__lifeErr=(window.__lifeErr||'')+'fx:'+e.message+'\n'}}};
// ----- enganches -----
const tg=r=>{let m=TARGET&&!TARGET.dead&&Math.hypot(TARGET.x-P.x,TARGET.y-P.y)<=r?TARGET:null;if(!m){let bd=r;for(const o of MON){if(o.dead)continue;const d=Math.hypot(o.x-P.x,o.y-P.y);if(d<bd){bd=d;m=o}}}return m};
const C={curar:'120,255,150',rayo:'255,235,100',fuego:'255,140,50',azul:'140,200,255',oro:'255,215,110',rosa:'255,140,200',viol:'180,100,255',rojo:'255,80,50'};
const _cs2=castSpell;castSpell=function(i){const m=i===1?tg(6):i===3?tg(6):null,L=(i===3&&VOC==='m')?MON.filter(o=>!o.dead&&Math.hypot(o.x-P.x,o.y-P.y)<=5).map((o,k)=>({x:o.x,y:o.y,d:k*.31})):null;const c0=castT,v=VOC,mm=m&&{x:m.x,y:m.y};_cs2(i);if(castT<=c0+.05)return;
 if(i===0){circle(C.curar);heal(C.curar,0)}
 else if(i===1&&mm){circle(C.rayo);ray(P.x,P.y,mm.x,mm.y,C.rayo,1.6)}
 else if(i===2){circle(C.fuego);boom(P.x,P.y,2.6,C.fuego,1)}
 else if(i===3){if(v==='s'){circle(C.oro);heal(C.oro,2)}else if(v==='m'&&L&&L.length){circle(C.azul);storm(L)}else if(v==='g'){const t=mm||{x:P.x,y:P.y};slash(t.x,t.y)}else if(v==='a'){const t=mm||{x:P.x+2,y:P.y};circle(C.oro);arrow(P.x,P.y,t.x,t.y)}}};
const _mc2=mcast;mcast=function(id){const m=tg(6),mm=m&&{x:m.x,y:m.y},c0=castT;_mc2(id);if(castT<=c0+.05)return;
 switch(id){case 'prisa':circle(C.azul);wind('150,220,255',0);break;case 'prisa2':circle(C.oro);wind('255,235,120',1);break;case 'escudo':circle(C.azul);shield();break;
 case 'cura2':circle(C.rosa);heal('255,160,210',1);break;case 'cura3':circle(C.oro);heal(C.oro,2);break;
 case 'golpef':if(mm){circle(C.fuego);ball(P.x,P.y,mm.x,mm.y,C.fuego,1,()=>boom(mm.x,mm.y,1.1,C.fuego,0))}break;
 case 'ola':circle(C.fuego);wave(3);break;case 'rayog':if(mm){circle(C.azul);sky(mm.x,mm.y,'160,210,255',1)}break;
 case 'furia':circle(C.rojo);fury(1.8,C.rojo,0);break;case 'furia2':circle(C.rojo);fury(2.2,'255,60,40',1);break}};
const _rc2=rcast;rcast=function(name){const m=tg(6),mm=m&&{x:m.x,y:m.y},c0=castT,nw=WALLS.length;_rc2(name);if(castT<=c0+.05)return;
 switch(name){case 'Runa Bola de Fuego':if(mm){circle(C.fuego);ball(P.x,P.y,mm.x,mm.y,C.fuego,1.4,()=>boom(mm.x,mm.y,1.6,C.fuego,0))}break;
 case 'Runa Gran Bola de Fuego':if(mm){circle(C.fuego);meteor(mm.x,mm.y,'255,110,40',()=>boom(mm.x,mm.y,2.6,'255,100,30',1))}break;
 case 'Runa Explosiva':if(mm){circle('255,230,120');bomb(mm.x,mm.y,2)}break;
 case 'Runa Muerte Súbita':if(mm){circle(C.viol);skull(P.x,P.y,mm.x,mm.y)}break;
 case 'Runa Curación Máxima':circle(C.rosa);heal('255,120,190',2);break;
 case 'Runa Muro Mágico':circle(C.viol);for(let k=nw;k<WALLS.length;k++)wallfx(WALLS[k].x,WALLS[k].y);break}};
window.__sfx={circle,heal,ray,sky,boom,ball,meteor,wind,shield,fury,slash,arrow,skull,wallfx,storm,wave,bomb,E};
})();
