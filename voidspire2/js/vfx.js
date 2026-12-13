/* ============================================================
   Efectos visuales de combate: tajos, impactos, proyectiles, runas,
   pilares de luz, auras, escudo, estados (veneno, aturdir, ralentizar)
   y sacudida de cámara. Todo dibujado con código (sin imágenes).
   ============================================================ */
const VFX=(function(){
const E=[],S=[];let shakeT=0,shakeA=0,stopT=0;const out={sx:0,sy:0};
const rnd=(a,b)=>a+Math.random()*(b-a),clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const cc=new Map();
function rgb(c){let r=cc.get(c);if(r)return r;let h=(c||'#ffffff').replace('#','');if(h.length===3)h=h.split('').map(x=>x+x).join('');r=[parseInt(h.substr(0,2),16)||255,parseInt(h.substr(2,2),16)||255,parseInt(h.substr(4,2),16)||255];cc.set(c,r);return r}
const rg=(c,a)=>{const r=rgb(c);return 'rgba('+r[0]+','+r[1]+','+r[2]+','+Math.max(0,a).toFixed(3)+')'};
const lite=(c,m)=>{const r=rgb(c);return 'rgb('+Math.round(r[0]+(255-r[0])*m)+','+Math.round(r[1]+(255-r[1])*m)+','+Math.round(r[2]+(255-r[2])*m)+')'};
const gy=(x,y)=>{try{return heightAt(LV,x,y)*ELEV}catch(e){return 0}};
const ease=k=>1-Math.pow(1-clamp(k,0,1),3);
function add(o){o.t=0;o.dur=o.dur||.4;if(E.length>70)E.shift();E.push(o);return o}
function spark(o){if(S.length>240)S.shift();o.t=0;S.push(o)}
function shake(a,t){if(a>shakeA||shakeT<=0){shakeA=a}shakeT=Math.max(shakeT,t||.18)}
function hitstop(t){stopT=Math.max(stopT,t)}

/* ---------- creadores ---------- */
let _sl={t:0,x:0,y:0,a:0,v:-1};
function slash(x,y,ang,c,o){o=o||{};const nw=performance.now();/* un mismo golpe no dibuja dos arcos encimados */if(nw-_sl.t<110&&Math.hypot(_sl.x-x,_sl.y-y)<24&&Math.abs(Math.atan2(Math.sin(_sl.a-ang),Math.cos(_sl.a-ang)))<.6&&(o.v||0)===_sl.v)return;_sl={t:nw,x,y,a:ang,v:o.v||0};add({k:'slash',x,y:y-34,ang,c:c||'#ffffff',r:o.r||62,v:o.v||0,dur:o.dur||.26,w:o.w||1})}
function burst(x,y,c,size){size=size||1;c=c||'#fff0d0';add({k:'burst',x,y,c,s:size,dur:.3+.06*size});
  const n=Math.round(7+5*size);for(let i=0;i<n;i++){const a=rnd(0,6.283),v=rnd(120,300)*(.8+size*.4);spark({k:'line',x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v*.7-60,l:rnd(.22,.45),c:i%3?c:'#ffffff',g:420})}
  for(let i=0;i<3;i++)spark({k:'dot',x:x+rnd(-8,8),y:y+rnd(-8,8),vx:rnd(-40,40),vy:rnd(-70,-20),l:.35,c,r:rnd(3,6),g:0,add:1})}
function shock(x,y,r,c,o){o=o||{};add({k:'shock',x,y,r,c,dur:o.dur||.5,cr:o.cr!==0});
  const n=Math.round(clamp(r/12,6,20));for(let i=0;i<n;i++){const a=rnd(0,6.283);spark({k:'puff',x:x+Math.cos(a)*r*.25,y:y+Math.sin(a)*r*.14,vx:Math.cos(a)*r*.7,vy:Math.sin(a)*r*.38,l:.5,c:o.dust||'#cfc2a8',r:rnd(6,12),g:0,a:.35})}}
function rune(x,y,r,c,dur){add({k:'rune',x,y,r,c,dur:dur||.7})}
function pillar(x,y,c,h,w){add({k:'pillar',x,y,c,h:h||190,w:w||34,dur:.5})}
/* arco tensándose y orbe de hechizo juntándose (se ven mientras el personaje apunta; rel = segundos hasta soltar) */
function bowdraw(x,y,ang,rel){add({k:'bowdraw',x,y,ang,rel,fh:1,dur:rel+.16})}
function castorb(x,y,ang,rel,c){add({k:'castorb',x,y,ang,rel,c,fh:1,dur:rel+.1})}
function proj(x1,y1,x2,y2,c,o){o=o||{};const d=Math.hypot(x2-x1,y2-y1)||1;add({k:'proj',x:x1,y:y1,x2,y2,c,arrow:!!o.arrow,dur:clamp(d/1500,.1,.4),tr:[],pw:o.w||1,after:o.after})}
/* ---------- cuadros de ataque propios (hojas de Flow, 4 cuadros en tira) ---------- */
const SPR={};function sprImg(k){let i=SPR[k];if(!i){i=SPR[k]=new Image();i.src='img/fx/'+k+'.webp'+(window.BUILD?'?v='+window.BUILD:'')}return i}
function spr(x,y,key,size,o){o=o||{};sprImg(key);const d=o.delay||0,dur=o.dur||.55;add({k:'spr',x,y,key,size,ang:o.ang||0,delay:d,d0:dur,dur:d+dur,fl:o.fl||0})}
function streak(x1,y1,x2,y2,c,w){add({k:'streak',x:x1,y:y1,x2,y2,c,w:w||26,dur:.3})}
function puff(x,y,c,n,spread){n=n||6;for(let i=0;i<n;i++)spark({k:'puff',x:x+rnd(-8,8),y:y+rnd(-4,4),vx:rnd(-1,1)*(spread||60),vy:rnd(-30,-8),l:rnd(.4,.7),c:c||'#d6d0c4',r:rnd(5,10),g:0,a:.4})}
function crosses(x,y,c,n){for(let i=0;i<(n||10);i++)spark({k:'cross',x:x+rnd(-24,24),y:y-rnd(0,36),vx:rnd(-12,12),vy:-rnd(40,90),l:rnd(.7,1.1),c:c||'#7dffb0',r:rnd(3,5),g:-10})}
function halo(x,y,c){add({k:'halo',x,y,c,dur:.7})}
function dome(x,y,c){add({k:'domepop',x,y,c,dur:.45})}
function motes(x,y,c,n,up){for(let i=0;i<(n||12);i++){const a=rnd(0,6.283),r=rnd(10,34);spark({k:'dot',x:x+Math.cos(a)*r,y:y+Math.sin(a)*r*.5,vx:rnd(-10,10),vy:-rnd(30,90)*(up||1),l:rnd(.5,.9),c,r:rnd(2,4),g:0,add:1})}}
function smoke(x,y,c){puff(x,y,c||'#8a78c8',10,90);burst(x,y-24,c||'#c8b8ff',.6)}
function stars(x,y,c){for(let i=0;i<5;i++)spark({k:'star',x,y,vx:rnd(-50,50),vy:-rnd(60,150),l:.6,c:c||'#ffd24a',r:rnd(4,7),g:300})}

/* ---------- actualización ---------- */
function update(dt){
  for(let i=E.length-1;i>=0;i--){const e=E[i];e.t+=dt;
    if(e.k==='proj'){const k=clamp(e.t/e.dur,0,1);e.hx=e.x+(e.x2-e.x)*k;e.hy=e.y+(e.y2-e.y)*k;e.tr.push([e.hx,e.hy]);if(e.tr.length>9)e.tr.shift();
      if(k>=1&&!e.done){e.done=1;if(e.after)e.after()}}
    if(e.t>=e.dur+(e.k==='proj'?.12:0))E.splice(i,1)}
  for(let i=S.length-1;i>=0;i--){const s=S[i];s.t+=dt;if(s.t>=s.l){S.splice(i,1);continue}
    s.x+=s.vx*dt;s.y+=s.vy*dt;s.vy+=(s.g||0)*dt}
  if(shakeT>0){shakeT-=dt;const m=shakeT>0?shakeA*Math.min(1,shakeT/.12):0;out.sx=rnd(-m,m);out.sy=rnd(-m,m)}else{out.sx=out.sy=0}
  if(stopT>0)stopT-=dt}
const scale=()=>stopT>0?.12:1;

/* ---------- dibujo del suelo (debajo de los personajes) ---------- */
function drawGround(ctx){
  E.forEach(e=>{const k=clamp(e.t/e.dur,0,1),Y=e.y-gy(e.x,e.y);
    if(e.k==='shock'){const rr=e.r*ease(k),a=1-k;ctx.save();
      const g=ctx.createRadialGradient(e.x,Y,rr*.2,e.x,Y,rr);g.addColorStop(0,rg(e.c,0));g.addColorStop(.75,rg(e.c,.16*a));g.addColorStop(1,rg(e.c,.4*a));
      ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(e.x,Y,rr,rr*.55,0,0,7);ctx.fill();
      ctx.strokeStyle=rg('#ffffff',.9*a);ctx.lineWidth=5*(1-k)+1;ctx.beginPath();ctx.ellipse(e.x,Y,rr,rr*.55,0,0,7);ctx.stroke();
      ctx.strokeStyle=rg(e.c,.8*a);ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(e.x,Y,rr*.72,rr*.4,0,0,7);ctx.stroke();
      if(e.cr){ctx.strokeStyle=rg(e.c,.55*a);ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<10;i++){const an=i*.628+.3,r0=rr*.25,r1=rr*(.75+(i%3)*.08);ctx.moveTo(e.x+Math.cos(an)*r0,Y+Math.sin(an)*r0*.55);ctx.lineTo(e.x+Math.cos(an+.04)*r1,Y+Math.sin(an+.04)*r1*.55)}ctx.stroke()}
      ctx.restore()}
    else if(e.k==='rune'){const a=Math.sin(Math.min(1,k)*Math.PI)**.6,r=e.r*(.85+.15*ease(k*2));ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(e.x,Y);ctx.scale(1,.55);
      ctx.lineWidth=3;ctx.strokeStyle=rg(e.c,.85*a);ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.stroke();
      ctx.lineWidth=2;ctx.setLineDash([10,8]);ctx.lineDashOffset=-e.t*60;ctx.strokeStyle=rg(lite(e.c,.4),.7*a);ctx.beginPath();ctx.arc(0,0,r*.82,0,7);ctx.stroke();ctx.setLineDash([]);
      ctx.rotate(e.t*2.4);ctx.strokeStyle=rg('#ffffff',.65*a);ctx.lineWidth=2;ctx.beginPath();for(let i=0;i<=5;i++){const an=i*2.513,px=Math.cos(an)*r*.7,py=Math.sin(an)*r*.7;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke();
      ctx.rotate(-e.t*4.4);ctx.beginPath();for(let i=0;i<=3;i++){const an=i*2.094,px=Math.cos(an)*r*.5,py=Math.sin(an)*r*.5;i?ctx.lineTo(px,py):ctx.moveTo(px,py)}ctx.stroke();
      ctx.fillStyle=rg(e.c,.12*a);ctx.beginPath();ctx.arc(0,0,r,0,7);ctx.fill();ctx.restore();
      if(Math.random()<.5)spark({k:'dot',x:e.x+rnd(-1,1)*e.r*.8,y:e.y+rnd(-1,1)*e.r*.4,vx:0,vy:-rnd(40,110),l:.6,c:e.c,r:rnd(2,4),g:0,add:1})}
    else if(e.k==='domepop'){const a=1-k,rr=40+60*ease(k);ctx.save();ctx.strokeStyle=rg(e.c,.9*a);ctx.lineWidth=4*(1-k)+1;ctx.beginPath();ctx.ellipse(e.x,Y,rr,rr*.55,0,0,7);ctx.stroke();ctx.restore()}
    else if(e.k==='halo'){const a=Math.sin(k*Math.PI),yy=Y-k*70;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=rg(e.c,.8*a);ctx.lineWidth=4;ctx.beginPath();ctx.ellipse(e.x,yy,34-k*10,(34-k*10)*.5,0,0,7);ctx.stroke();ctx.fillStyle=rg(e.c,.12*a);ctx.fill();ctx.restore()}
    else if(e.k==='streak'){const a=1-k;ctx.save();ctx.globalCompositeOperation='lighter';const dx=e.x2-e.x,dy=e.y2-e.y;
      const g=ctx.createLinearGradient(e.x,e.y,e.x2,e.y2);g.addColorStop(0,rg(e.c,0));g.addColorStop(1,rg(e.c,.55*a));ctx.strokeStyle=g;ctx.lineCap='round';
      for(let i=-1;i<=1;i++){ctx.lineWidth=(e.w*.4)*(1-k)*(i?0.45:1);const nx=-dy,ny=dx,m=Math.hypot(nx,ny)||1;ctx.beginPath();ctx.moveTo(e.x+nx/m*i*e.w*.35,e.y-34+ny/m*i*e.w*.35);ctx.lineTo(e.x2+nx/m*i*e.w*.2,e.y2-34+ny/m*i*e.w*.2);ctx.stroke()}ctx.restore()}
  })}

/* ---------- dibujo en el aire (sobre los personajes) ---------- */
function drawAir(ctx,T0){
  E.forEach(e=>{const k=clamp(e.t/e.dur,0,1),Y=e.y-gy(e.x,e.y);
    if(e.k==='spr'){const u=clamp((e.t-e.delay)/e.d0,0,1);if(e.t<e.delay)return;const im=SPR[e.key];if(!im||!im.complete||!im.naturalWidth)return;
      const f=u*3.999,i0=Math.floor(f),fr=f-i0,pop=.72+.28*ease(Math.min(1,u*2.2)),S2=e.size*pop,fade=u>.82?1-(u-.82)/.18:1;
      ctx.save();ctx.translate(e.x,Y);if(e.ang)ctx.rotate(e.ang);if(e.fl)ctx.scale(1,-1);
      ctx.globalAlpha=fade*(1-fr*.6);ctx.drawImage(im,i0*256,0,256,256,-S2/2,-S2/2,S2,S2);
      if(i0<3){ctx.globalAlpha=fade*fr;ctx.drawImage(im,(i0+1)*256,0,256,256,-S2/2,-S2/2,S2,S2)}
      ctx.restore();return}
    if(e.k==='slash'){const p=ease(k/.62),tail=Math.max(0,p-.62),a=1-Math.max(0,(k-.45)/.55);if(a<=0)return;
      const full=e.v===2,span=full?4.4:2.2,base=e.v===1?e.ang+span/2:e.ang-span/2,dir=e.v===1?-1:1,R=e.r*(full?1.05:.9),c=e.c;
      ctx.save();ctx.translate(e.x,Y);ctx.scale(1,.8);ctx.globalCompositeOperation='lighter';
      const a0=base+dir*span*tail,a1=base+dir*span*p;
      ctx.beginPath();ctx.arc(0,0,R,a0,a1,dir<0);ctx.arc(0,0,R*.8,a1,a0,dir>0);ctx.closePath();
      ctx.fillStyle=rg(c,.26*a);ctx.fill();
      ctx.lineCap='round';ctx.strokeStyle=rg('#ffffff',.95*a);ctx.lineWidth=3*e.w;ctx.beginPath();ctx.arc(0,0,R,Math.max(a0,a1-dir*1.1)*1,a1,dir<0);ctx.stroke();
      ctx.strokeStyle=rg(lite(c,.5),.7*a);ctx.lineWidth=2;ctx.beginPath();ctx.arc(0,0,R*.62,a0,a1,dir<0);ctx.stroke();
      const hx=Math.cos(a1)*R,hy=Math.sin(a1)*R;const g=ctx.createRadialGradient(hx,hy,0,hx,hy,16);g.addColorStop(0,rg('#ffffff',.95*a));g.addColorStop(1,rg(c,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(hx,hy,16,0,7);ctx.fill();
      ctx.restore()}
    else if(e.k==='burst'){const a=1-k,r=(18+26*e.s)*ease(k*1.6);ctx.save();ctx.globalCompositeOperation='lighter';
      const g=ctx.createRadialGradient(e.x,Y,0,e.x,Y,r);g.addColorStop(0,rg('#ffffff',.95*a));g.addColorStop(.45,rg(e.c,.55*a));g.addColorStop(1,rg(e.c,0));ctx.fillStyle=g;ctx.beginPath();ctx.arc(e.x,Y,r,0,7);ctx.fill();
      ctx.strokeStyle=rg('#ffffff',.9*a);ctx.lineWidth=2.5*(1-k)+.5;ctx.beginPath();const n=8;for(let i=0;i<n;i++){const an=i*(6.283/n)+e.t*5,r0=r*.35,r1=r*(i%2?1.25:1.9);ctx.moveTo(e.x+Math.cos(an)*r0,Y+Math.sin(an)*r0);ctx.lineTo(e.x+Math.cos(an)*r1,Y+Math.sin(an)*r1)}ctx.stroke();
      ctx.strokeStyle=rg(e.c,.8*a);ctx.lineWidth=3*(1-k)+.5;ctx.beginPath();ctx.ellipse(e.x,Y,r*1.4,r*.9,0,0,7);ctx.stroke();ctx.restore()}
    else if(e.k==='pillar'){const a=Math.sin(Math.min(1,k*1.4)*Math.PI)**.7,w=e.w*(1-k*.45);ctx.save();ctx.globalCompositeOperation='lighter';
      const g=ctx.createLinearGradient(0,Y-e.h,0,Y);g.addColorStop(0,rg(e.c,0));g.addColorStop(.7,rg(e.c,.5*a));g.addColorStop(1,rg('#ffffff',.8*a));ctx.fillStyle=g;
      ctx.beginPath();ctx.moveTo(e.x-w*.5,Y);ctx.lineTo(e.x-w*.3,Y-e.h);ctx.lineTo(e.x+w*.3,Y-e.h);ctx.lineTo(e.x+w*.5,Y);ctx.closePath();ctx.fill();
      ctx.fillStyle=rg('#ffffff',.5*a);ctx.beginPath();ctx.ellipse(e.x,Y,w*.9,w*.4,0,0,7);ctx.fill();ctx.restore()}
    else if(e.k==='bowdraw'){const u=Math.cos(e.ang),w=Math.sin(e.ang),px=-w,py=u,fx0=(typeof hero!=='undefined'&&e.fh)?hero.x:e.x,fy0=(typeof hero!=='undefined'&&e.fh)?hero.y:e.y,cx=fx0+u*20,cy=fy0-36+w*10,rel=e.t>=e.rel,pull=rel?0:Math.min(1,e.t/(e.rel*.9)),fade=e.t>e.dur-.06?Math.max(0,(e.dur-e.t)/.06):1;
      ctx.save();ctx.globalAlpha=fade;ctx.lineCap='round';
      const ax=cx+px*27,ay=cy+py*27,bx=cx-px*27,by=cy-py*27,bu=9+pull*4,qx=cx+u*bu*2,qy=cy+w*bu*2;
      ctx.strokeStyle='#3a2410';ctx.lineWidth=6;ctx.beginPath();ctx.moveTo(ax,ay);ctx.quadraticCurveTo(qx,qy,bx,by);ctx.stroke();
      ctx.strokeStyle='#9a6a3a';ctx.lineWidth=3.2;ctx.beginPath();ctx.moveTo(ax,ay);ctx.quadraticCurveTo(qx,qy,bx,by);ctx.stroke();
      ctx.strokeStyle='#f2ead0';ctx.lineWidth=1.5;ctx.beginPath();
      if(!rel){const nx=cx-u*pull*20,ny=cy-w*pull*20;ctx.moveTo(ax,ay);ctx.lineTo(nx,ny);ctx.lineTo(bx,by);ctx.stroke();
        const tx=nx+u*36,ty=ny+w*36;ctx.strokeStyle='#d9b27a';ctx.lineWidth=2.4;ctx.beginPath();ctx.moveTo(nx,ny);ctx.lineTo(tx,ty);ctx.stroke();
        ctx.fillStyle='#dfe5ee';ctx.beginPath();ctx.moveTo(tx+u*8,ty+w*8);ctx.lineTo(tx+px*3.5,ty+py*3.5);ctx.lineTo(tx-px*3.5,ty-py*3.5);ctx.closePath();ctx.fill();
        ctx.strokeStyle='#d84a4a';ctx.lineWidth=2;for(const s of [-1,1]){ctx.beginPath();ctx.moveTo(nx+u*3,ny+w*3);ctx.lineTo(nx-u*3+px*3.5*s,ny-w*3+py*3.5*s);ctx.stroke()}}
      else{const q=(e.t-e.rel)/.16,off=Math.sin(q*50)*(1-q)*5;ctx.moveTo(ax,ay);ctx.lineTo(cx+u*off,cy+w*off);ctx.lineTo(bx,by);ctx.stroke()}
      ctx.restore()}
    else if(e.k==='castorb'){if(e.t>=e.rel)return;const u=Math.cos(e.ang),w=Math.sin(e.ang),k=e.t/e.rel,fx0=(typeof hero!=='undefined'&&e.fh)?hero.x:e.x,fy0=(typeof hero!=='undefined'&&e.fh)?hero.y:e.y,cx=fx0+u*26,cy=fy0-42+w*12,r=3+k*9;
      ctx.save();ctx.globalCompositeOperation='lighter';
      const gr=ctx.createRadialGradient(cx,cy,0,cx,cy,r*2.2);gr.addColorStop(0,rg(lite(e.c,.7),.95));gr.addColorStop(.4,rg(e.c,.6));gr.addColorStop(1,rg(e.c,0));ctx.fillStyle=gr;ctx.beginPath();ctx.arc(cx,cy,r*2.2,0,7);ctx.fill();
      ctx.strokeStyle=rg(e.c,.7);ctx.lineWidth=1.4;ctx.beginPath();ctx.ellipse(cx,cy,r*1.7,r*.8,e.t*6,0,7);ctx.stroke();
      ctx.fillStyle=rg('#ffffff',.9);for(let i=0;i<4;i++){const aa=e.t*16+i*1.571;ctx.beginPath();ctx.arc(cx+Math.cos(aa)*r*1.5,cy+Math.sin(aa)*r*.9,1.7,0,7);ctx.fill()}
      ctx.restore()}
    else if(e.k==='proj'){if(e.hx===undefined)return;const a=e.t>e.dur?Math.max(0,1-(e.t-e.dur)/.12):1;ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';
      const T=e.tr;for(let i=1;i<T.length;i++){const f=i/T.length;ctx.strokeStyle=rg(e.c,.5*f*a);ctx.lineWidth=(e.arrow?3:9)*f*e.pw;ctx.beginPath();ctx.moveTo(T[i-1][0],T[i-1][1]-34);ctx.lineTo(T[i][0],T[i][1]-34);ctx.stroke()}
      const hy=e.hy-34;
      if(e.arrow){const an=Math.atan2(e.y2-e.y,e.x2-e.x),cs=Math.cos(an),sn=Math.sin(an),pxx=-sn,pyy=cs,tx=e.hx,ty=hy,tl=tx-cs*30,tly=ty-sn*30;ctx.globalCompositeOperation='source-over';ctx.globalAlpha=a;ctx.lineCap='round';
        ctx.strokeStyle='#3a2410';ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(tl,tly);ctx.lineTo(tx,ty);ctx.stroke();
        ctx.strokeStyle='#d9b27a';ctx.lineWidth=2.2;ctx.beginPath();ctx.moveTo(tl,tly);ctx.lineTo(tx,ty);ctx.stroke();
        ctx.fillStyle='#dfe5ee';ctx.strokeStyle='#2a303a';ctx.lineWidth=1;ctx.beginPath();ctx.moveTo(tx+cs*9,ty+sn*9);ctx.lineTo(tx+pxx*4.5,ty+pyy*4.5);ctx.lineTo(tx-pxx*4.5,ty-pyy*4.5);ctx.closePath();ctx.fill();ctx.stroke();
        for(const s of [-1,1]){ctx.fillStyle=s>0?'#d84a4a':'#f1efe6';ctx.beginPath();ctx.moveTo(tl+cs*2,tly+sn*2);ctx.lineTo(tl+cs*10+pxx*5*s,tly+sn*10+pyy*5*s);ctx.lineTo(tl+cs*12,tly+sn*12);ctx.lineTo(tl-cs*3+pxx*1,tly-sn*3);ctx.closePath();ctx.fill()}
        ctx.globalAlpha=1}
      else{const gr=ctx.createRadialGradient(e.hx,hy,0,e.hx,hy,16*e.pw);gr.addColorStop(0,rg(lite(e.c,.75),.95*a));gr.addColorStop(.35,rg(e.c,.7*a));gr.addColorStop(1,rg(e.c,0));ctx.fillStyle=gr;ctx.beginPath();ctx.arc(e.hx,hy,16*e.pw,0,7);ctx.fill();
        ctx.fillStyle=rg('#ffffff',.9*a);for(let i=0;i<4;i++){const aa=e.t*20+i*1.571;ctx.beginPath();ctx.arc(e.hx+Math.cos(aa)*8*e.pw,hy+Math.sin(aa)*8*e.pw,1.8,0,7);ctx.fill()}}
      ctx.restore()}
  });
  /* chispas y partículas */
  S.forEach(s=>{const k=s.t/s.l,a=1-k,Y=s.y-(s.k==='line'||s.k==='cross'||s.k==='dot'||s.k==='star'||s.k==='puff'?0:0);
    ctx.save();
    if(s.k==='line'){const m=Math.hypot(s.vx,s.vy)||1,L2=clamp(m*.05,5,16);ctx.globalCompositeOperation='lighter';ctx.strokeStyle=rg(s.c,a);ctx.lineWidth=2.4*a+.4;ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s.x,Y);ctx.lineTo(s.x-s.vx/m*L2,Y-s.vy/m*L2);ctx.stroke()}
    else if(s.k==='dot'){if(s.add)ctx.globalCompositeOperation='lighter';ctx.fillStyle=rg(s.c,a*.9);ctx.beginPath();ctx.arc(s.x,Y,s.r*(1-k*.4),0,7);ctx.fill()}
    else if(s.k==='puff'){ctx.fillStyle=rg(s.c,(s.a||.4)*a);ctx.beginPath();ctx.arc(s.x,Y,s.r*(1+k*1.6),0,7);ctx.fill()}
    else if(s.k==='cross'){ctx.globalCompositeOperation='lighter';ctx.fillStyle=rg(s.c,a);const r=s.r;ctx.fillRect(s.x-r,Y-r*.35,r*2,r*.7);ctx.fillRect(s.x-r*.35,Y-r,r*.7,r*2)}
    else if(s.k==='star'){ctx.globalCompositeOperation='lighter';ctx.fillStyle=rg(s.c,a);const r=s.r;ctx.beginPath();for(let i=0;i<8;i++){const an=i*.785+k*4,rr=i%2?r*.4:r;ctx.lineTo(s.x+Math.cos(an)*rr,Y+Math.sin(an)*rr)}ctx.fill()}
    ctx.restore()});
  /* estados permanentes del héroe */
  if(typeof hero!=='undefined'){const hx=hero.x,hy=hero.y-gy(hero.x,hero.y);
    if(hero.absT>0){const bl=hero.absT<1.5?(Math.sin(T0*18)>0?1:.4):1,pl=.5+.5*Math.sin(T0*3);ctx.save();ctx.globalCompositeOperation='lighter';
      const g=ctx.createRadialGradient(hx,hy-38,10,hx,hy-38,52);g.addColorStop(0,'rgba(150,200,255,0)');g.addColorStop(.8,'rgba(150,200,255,'+(.12+.1*pl)*bl+')');g.addColorStop(1,'rgba(200,235,255,'+(.55*bl)+')');
      ctx.fillStyle=g;ctx.beginPath();ctx.ellipse(hx,hy-38,38,52,0,0,7);ctx.fill();
      ctx.strokeStyle='rgba(220,240,255,'+(.5*bl)+')';ctx.lineWidth=1.5;ctx.beginPath();for(let i=0;i<4;i++){const yy=hy-38-40+i*27;ctx.moveTo(hx-30,yy);ctx.quadraticCurveTo(hx,yy+8,hx+30,yy)}ctx.stroke();ctx.restore()}
    if(hero.bf&&hero.bf.t>0&&(hero.bf.atk>1||hero.bf.def>1||hero.bf.spd>1)){if(Math.random()<.6)spark({k:'dot',x:hx+rnd(-18,18),y:hy-rnd(0,30),vx:0,vy:-rnd(40,80),l:.7,c:hero.bf.atk>1?'#ffb04a':hero.bf.def>1?'#9ad0ff':'#bff0e8',r:rnd(2,3.5),g:0,add:1})}
    if(hero.hot&&hero.hot.left>0&&Math.random()<.18)crosses(hx,hy-10,'#7dffb0',1)}
  /* estados sobre los enemigos */
  if(typeof foes==='function'){foes().forEach(b=>{const bx=b.x,by=b.y-gy(b.x,b.y);
    if(b.stun>0){ctx.save();ctx.globalCompositeOperation='lighter';for(let i=0;i<3;i++){const an=T0*5+i*2.094,sx=bx+Math.cos(an)*14,sy=by-72+Math.sin(an)*5;ctx.fillStyle='#ffd24a';const r=4;ctx.beginPath();for(let q=0;q<8;q++){const aa=q*.785+T0*3,rr=q%2?r*.4:r;ctx.lineTo(sx+Math.cos(aa)*rr,sy+Math.sin(aa)*rr)}ctx.fill()}ctx.restore()}
    if(b.slow&&b.slow.t>0){ctx.save();ctx.strokeStyle='rgba(160,225,255,.75)';ctx.lineWidth=2;ctx.beginPath();ctx.ellipse(bx,by,24,10,0,0,7);ctx.stroke();ctx.fillStyle='rgba(160,225,255,.2)';ctx.fill();ctx.restore()}
    if(b.dot&&b.dot.t>0&&Math.random()<.16)spark({k:'dot',x:bx+rnd(-14,14),y:by-rnd(10,50),vx:0,vy:-rnd(20,50),l:.6,c:'#8fe06a',r:rnd(2,4),g:0,add:1})})}
}

return{spr,E,S,out,update,drawGround,drawAir,scale,shake,hitstop,slash,burst,shock,rune,pillar,proj,bowdraw,castorb,streak,puff,crosses,halo,dome,motes,smoke,stars,ease}})();
