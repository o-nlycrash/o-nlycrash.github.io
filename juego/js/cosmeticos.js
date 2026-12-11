/* Cosméticos y Pase de temporada. Solo adornos (nada que dé poder): auras, estelas y DISEÑOS DE NOMBRE.
   - Todo lo de la tienda se paga con dinero real (Stripe). El oro ya no compra cosméticos.
   - Algunos se ganan: el pase de temporada y lo que da el juego a Fundadores/Benefactores.
   - Los demás jugadores ven tu aura, tu estela y el diseño de tu nombre; el nivel se ve sobre el nombre.
   - Servidor: cada cosmético vendible es el paquete 'n_<id>' en functions/index.js (PACKS). */
const COS=(function(){
  // usd = precio en dólares (null = no se vende: se gana). real key = 'n_'+id
  const CAT={
    aura_hielo:{k:'aura',n:'Aura de hielo',c:'#8fdcff',usd:'2.99'},
    aura_brasa:{k:'aura',n:'Aura de brasas',c:'#ff7a3a',usd:'2.99'},
    aura_sakura:{k:'aura',n:'Aura de pétalos',c:'#ff8fc8',usd:'3.99'},
    aura_neon:{k:'aura',n:'Aura de neón',c:'#ff4dd8',usd:'3.99'},
    aura_sol:{k:'aura',n:'Aura solar',c:'#ffd24a',usd:'3.99'},
    aura_tormenta:{k:'aura',n:'Aura de tormenta',c:'#6a8bff',usd:'4.99'},
    aura_vacio:{k:'aura',n:'Aura del Vacío',c:'#9a6bff',usd:'4.99'},
    aura_fundador:{k:'aura',n:'Aura de Fundador',c:'#ffd24a',usd:null},
    tr_nieve:{k:'trail',n:'Estela de nieve',c:'#ffffff',usd:'1.99'},
    tr_brasa:{k:'trail',n:'Estela de brasas',c:'#ff9a4a',usd:'2.99'},
    tr_neon:{k:'trail',n:'Estela de neón',c:'#ff4dd8',usd:'2.99'},
    tr_dorado:{k:'trail',n:'Remolino dorado',c:'#ffd24a',usd:'3.99'},
    tr_rayo:{k:'trail',n:'Estela de rayos',c:'#8fd0ff',usd:'3.99'},
    tr_arcoiris:{k:'trail',n:'Estela arcoíris',c:'#ff7aff',usd:'3.99'},
    nm_oro:{k:'name',n:'Nombre dorado',c:'#ffd24a',usd:'2.99'},
    nm_neon:{k:'name',n:'Nombre neón',c:'#ff4dd8',usd:'2.99'},
    nm_hielo:{k:'name',n:'Nombre de hielo',c:'#8fdcff',usd:'3.49'},
    nm_fuego:{k:'name',n:'Nombre de fuego',c:'#ff7a3a',usd:'3.49'},
    nm_arcoiris:{k:'name',n:'Nombre arcoíris',c:'#ff7aff',usd:'4.49'},
    nm_galaxia:{k:'name',n:'Nombre galaxia',c:'#9a6bff',usd:'4.99'},
    nm_corona:{k:'name',n:'Nombre de realeza',c:'#ffd24a',usd:'6.99'},
    nm_fundador:{k:'name',n:'Nombre de Fundador',c:'#ffd24a',usd:null},
    nm_benef:{k:'name',n:'Nombre de Benefactor',c:'#ff8fc8',usd:null},
    nm_invierno:{k:'name',n:'Nombre de Invierno',c:'#cfeeff',usd:null},
    nm_heroe:{k:'name',n:'Nombre de Héroe (historia)',c:'#ffd24a',usd:null}};
  const PACKS={
    pack_invierno:{n:'Pack Invierno',usd:'6.99',items:['aura_hielo','tr_nieve','nm_hielo'],ic:'❄️',d:'Aura de hielo + estela de nieve + nombre de hielo (ahorras 30%)'},
    pack_fuego:{n:'Pack Fuego',usd:'7.99',items:['aura_brasa','tr_brasa','nm_fuego'],ic:'🔥',d:'Aura de brasas + estela de brasas + nombre de fuego (ahorras 30%)'},
    pack_leyenda:{n:'Pack Leyenda',usd:'16.99',items:['aura_vacio','aura_sol','tr_arcoiris','nm_corona'],ic:'👑',d:'Aura del Vacío + aura solar + estela arcoíris + nombre de realeza (ahorras 35%)'}};
  const KIND={aura:'✨ Auras (bajo tus pies)',trail:'🌈 Estelas (al caminar)',name:'🏷️ Diseños de nombre (sobre tu cabeza)'};
  const OLD={t_fundador:'nm_fundador',t_benef:'nm_benef',t_invierno:'nm_invierno',t_neon:'nm_neon'}; // títulos viejos → diseños de nombre
  const PASS_USD='9.99';
  // Pase de temporada 1 (Invierno/Neón): 20 niveles, 40 puntos por nivel. Matar = 1 punto, jefe = 15.
  const PTS=40,SEASON='Temporada 1 · hasta el 28 de febrero de 2027';
  const PASS=[];for(let i=1;i<=20;i++)PASS.push({f:null,p:null});
  const F=(i,r)=>PASS[i-1].f=r,P=(i,r)=>PASS[i-1].p=r;
  [[1,{gold:1500}],[3,{items:{hp3:5}}],[5,{cos:'tr_nieve'}],[7,{gold:3000}],[9,{items:{mp3:5}}],[11,{gold:4000}],[13,{cos:'aura_hielo'}],[15,{items:{hp4:6,mp4:6}}],[17,{gold:6000}],[20,{cos:'nm_invierno'}]].forEach(a=>F(a[0],a[1]));
  [[2,{cos:'tr_neon'}],[6,{cos:'aura_neon'}],[10,{cos:'tr_dorado'}],[14,{cos:'nm_neon'}],[18,{cos:'aura_brasa'}],[20,{cos:'aura_vacio'}]].forEach(a=>P(a[0],a[1]));
  const st=()=>{const c=hero.cos=hero.cos||{own:[],on:{}};c.own=c.own||[];c.on=c.on||{};
    if(!c.mig){c.mig=1;c.own=c.own.map(x=>OLD[x]||x).filter((x,i,a)=>a.indexOf(x)===i);if(c.on.title){c.on.name=OLD[c.on.title]||c.on.name||'';delete c.on.title}}
    return c};
  const ps=()=>{hero.pass=hero.pass||{pts:0,done:[],prem:0};hero.pass.done=hero.pass.done||[];return hero.pass};
  const lvl=()=>Math.min(20,Math.floor(ps().pts/PTS));
  const has=id=>st().own.includes(id);
  function give(id,quiet){if(!CAT[id]||has(id))return false;st().own.push(id);if(!quiet)toast('🎨 Nuevo cosmético: '+CAT[id].n,3000);return true}
  function equip(id){const c=CAT[id];if(!c||!has(id))return;const o=st().on;o[c.k]=o[c.k]===id?'':id}
  // lo que ven los demás: [aura, diseño de nombre, estela]
  const pack=()=>{const o=st().on;return[o.aura||'',o.name||'',o.trail||'']};

  // ---------- dibujo compartido (mundo y vistas previas) ----------
  const TAU=Math.PI*2,RY=.4;
  const rnd=n=>{const s=Math.sin(n*127.1+311.7)*43758.5453;return s-Math.floor(s)};
  function glow(g,x,y,r,c,a){const gr=g.createRadialGradient(x,y,1,x,y,r);gr.addColorStop(0,c+hx(a));gr.addColorStop(.55,c+hx(a*.35));gr.addColorStop(1,c+'00');g.fillStyle=gr;g.beginPath();g.ellipse(x,y,r,r*RY,0,0,TAU);g.fill()}
  const hx=a=>{a=Math.max(0,Math.min(255,Math.round(a*255)));return (a<16?'0':'')+a.toString(16)};
  function star(g,x,y,r){g.beginPath();g.moveTo(x,y-r);g.quadraticCurveTo(x,y,x+r,y);g.quadraticCurveTo(x,y,x,y+r);g.quadraticCurveTo(x,y,x-r,y);g.quadraticCurveTo(x,y,x,y-r);g.fill()}
  function auraFx(g,x,y,id,t,S){const c=CAT[id];if(!c||c.k!=='aura')return;const pulse=1+Math.sin(t*2.4)*.06,R=70*S*pulse;g.save();g.globalCompositeOperation='lighter';
    if(id==='aura_hielo'){glow(g,x,y,R,'#8fdcff',.75);g.strokeStyle='#d8f6ff99';g.lineWidth=1.6*S;g.beginPath();g.ellipse(x,y,R*.78,R*.78*RY,0,0,TAU);g.stroke();
      for(let i=0;i<6;i++){const a=t*.9+i*TAU/6,px=x+Math.cos(a)*R*.78,py=y+Math.sin(a)*R*.78*RY-5*S,h=9*S;g.fillStyle='#eafcff';g.beginPath();g.moveTo(px,py-h);g.lineTo(px+3.2*S,py);g.lineTo(px,py+h*.5);g.lineTo(px-3.2*S,py);g.fill()}
      for(let i=0;i<6;i++){const ph=(t*.35+i/6)%1;g.globalAlpha=Math.sin(ph*Math.PI);g.fillStyle='#fff';star(g,x+Math.sin(i*5.1)*R*.7,y-ph*60*S,2.2*S)}}
    else if(id==='aura_brasa'){glow(g,x,y,R,'#ff6a1a',.8);glow(g,x,y,R*.55,'#ffd060',.55);
      for(let i=0;i<14;i++){const ph=(t*.55+i/14+rnd(i)*.3)%1,px=x+Math.sin(i*6.7+t*2)*R*.55*(.5+ph*.5),py=y-ph*80*S;g.globalAlpha=(1-ph)*(.6+.4*Math.sin(t*20+i));g.fillStyle=ph<.4?'#ffe27a':'#ff5a1e';const s=(1-ph)*3.4*S+.7;g.fillRect(px-s/2,py-s/2,s,s)}}
    else if(id==='aura_sakura'){glow(g,x,y,R,'#ff8fc8',.65);
      for(let i=0;i<10;i++){const ph=(t*.28+i/10)%1,a=t*.9+i*1.9,rr=(16+(i%4)*8)*S,px=x+Math.cos(a)*rr,py=y-70*S*(1-ph)+Math.sin(a)*rr*RY+14*S;g.save();g.globalAlpha=Math.min(1,ph*4)*Math.min(1,(1-ph)*3);g.translate(px,py);g.rotate(a*2);g.fillStyle=i%2?'#ffd0e8':'#ff9ccd';g.beginPath();g.ellipse(0,0,4.2*S,2.2*S,0,0,TAU);g.fill();g.restore()}}
    else if(id==='aura_neon'){glow(g,x,y,R,'#ff2fd0',.6);g.lineWidth=2.4*S;
      for(let k=0;k<2;k++){g.strokeStyle=k?'#38e8ff':'#ff4dd8';g.setLineDash([14*S,9*S]);g.lineDashOffset=(k?1:-1)*t*40*S;const rr=R*(.62+k*.2);g.beginPath();g.ellipse(x,y,rr,rr*RY,0,0,TAU);g.stroke()}g.setLineDash([]);
      for(let i=0;i<4;i++){const ph=(t*.6+i/4)%1;g.globalAlpha=1-ph;g.strokeStyle='#ff9af0';g.lineWidth=1.4*S;g.beginPath();g.ellipse(x,y,R*(.3+ph*.7),R*(.3+ph*.7)*RY,0,0,TAU);g.stroke()}}
    else if(id==='aura_sol'){glow(g,x,y,R*1.05,'#ffcf3a',.8);glow(g,x,y,R*.5,'#ffffff',.5);
      for(let i=0;i<12;i++){const a=t*.6+i*TAU/12,L=(i%2?26:40)*S*(1+.12*Math.sin(t*3+i)),x0=x+Math.cos(a)*10*S,y0=y+Math.sin(a)*10*S*RY,x1=x+Math.cos(a)*(R*.9+L*.3),y1=y+Math.sin(a)*(R*.9+L*.3)*RY-L*.25;g.strokeStyle=i%2?'#ffe9a0aa':'#fff6d0cc';g.lineWidth=(i%2?2:3)*S;g.beginPath();g.moveTo(x0,y0);g.lineTo(x1,y1);g.stroke()}
      for(let i=0;i<6;i++){const ph=(t*.4+i/6)%1;g.globalAlpha=Math.sin(ph*Math.PI);g.fillStyle='#fff3b0';star(g,x+Math.cos(i*2.4)*R*.5,y-ph*70*S,2.6*S)}}
    else if(id==='aura_tormenta'){glow(g,x,y,R,'#3a58ff',.7);glow(g,x,y,R*.6,'#a8b8ff',.3);
      for(let i=0;i<8;i++){const a=-t*1.6+i*TAU/8,rr=R*.7;g.globalAlpha=.45;g.fillStyle='#7f94ff';g.beginPath();g.arc(x+Math.cos(a)*rr,y+Math.sin(a)*rr*RY-8*S,2.4*S,0,TAU);g.fill()}
      const sl=Math.floor(t*4),f=(t*4)%1;if(f<.5){g.globalAlpha=1-f*1.6;g.strokeStyle='#eaf0ff';g.lineWidth=2*S;for(let b=0;b<2;b++){let px=x+(rnd(sl*3+b)-.5)*R*1.3,py=y-62*S;g.beginPath();g.moveTo(px,py);for(let s=1;s<=5;s++){px+=(rnd(sl*9+b*5+s)-.5)*16*S;py+=13*S;g.lineTo(px,py)}g.stroke()}}}
    else if(id==='aura_vacio'){g.globalCompositeOperation='source-over';g.fillStyle='rgba(12,0,30,.55)';g.beginPath();g.ellipse(x,y,R*.85,R*.85*RY,0,0,TAU);g.fill();g.globalCompositeOperation='lighter';glow(g,x,y,R*1.1,'#7a3dff',.7);
      for(let k=0;k<4;k++)for(let j=0;j<12;j++){const rr=(4+j*3.9)*S*1.1,a=t*-2.2+k*TAU/4+j*.34;g.globalAlpha=(1-j/13)*.9;g.fillStyle=j%3?'#b48cff':'#ffffff';const s=(2.6-j*.14)*S+.6;g.beginPath();g.arc(x+Math.cos(a)*rr,y+Math.sin(a)*rr*RY,s,0,TAU);g.fill()}
      for(let i=0;i<5;i++){const ph=(t*.3+i/5)%1;g.globalAlpha=Math.sin(ph*Math.PI)*.8;g.fillStyle='#caa8ff';g.fillRect(x+Math.sin(i*8.1)*R*.4,y-ph*66*S,2*S,5*S)}}
    else if(id==='aura_fundador'){glow(g,x,y,R,'#ffc93a',.7);
      for(let i=0;i<8;i++){const a=t*.7+i*TAU/8;g.fillStyle='#fff0b0aa';g.beginPath();g.moveTo(x+Math.cos(a-.12)*8*S,y+Math.sin(a-.12)*8*S*RY);g.lineTo(x+Math.cos(a)*R*.95,y+Math.sin(a)*R*.95*RY);g.lineTo(x+Math.cos(a+.12)*8*S,y+Math.sin(a+.12)*8*S*RY);g.fill()}
      for(let i=0;i<5;i++){const ph=(t*.4+i/5)%1;g.globalAlpha=Math.sin(ph*Math.PI);g.fillStyle='#fff3b0';star(g,x+Math.cos(i*2.4)*R*.5,y-ph*64*S,2.4*S)}}
    g.restore()}
  // estelas: partículas y cintas. Estado por jugador (clave), se actualiza al dibujar.
  const TR=new Map();
  function trState(key){let s=TR.get(key);if(!s){s={p:[],h:[],lx:null,ly:null,last:0,acc:0,id:''};TR.set(key,s)}return s}
  function trailRun(s,g,x,y,id,t,S,dt){const c=CAT[id];if(!c||c.k!=='trail'){s.p.length=0;s.h.length=0;s.id=id;return}
    if(s.id!==id){s.p.length=0;s.h.length=0;s.id=id}
    const mv=s.lx!==null&&Math.hypot(x-s.lx,y-s.ly)>.4*S;s.lx=x;s.ly=y;
    if(mv){s.h.push({x,y,t});if(s.h.length>40)s.h.shift();s.acc+=dt;const step=id==='tr_rayo'?.09:.035;while(s.acc>step){s.acc-=step;s.p.push({x:x+(Math.random()-.5)*10*S,y:y-2*S+(Math.random()-.5)*4*S,vx:(Math.random()-.5)*16*S,vy:0,t:t,life:.9,r:Math.random()})}if(s.p.length>60)s.p.splice(0,s.p.length-60)}
    else{if(s.h.length&&t-s.h[0].t>.35)s.h.shift();s.acc=0}
    g.save();g.globalCompositeOperation='lighter';
    if(id==='tr_neon'||id==='tr_arcoiris'){const H=s.h;if(H.length>2){for(let i=1;i<H.length;i++){const a=i/H.length;g.strokeStyle=id==='tr_neon'?'rgba('+(255-100*a|0)+','+(60+160*(1-a)|0)+',255,'+(a*.9)+')':'hsla('+((t*120+i*18)%360|0)+',100%,62%,'+(a*.9)+')';g.lineWidth=(1+a*7)*S;g.lineCap='round';g.beginPath();g.moveTo(H[i-1].x,H[i-1].y-4*S);g.lineTo(H[i].x,H[i].y-4*S);g.stroke()}
        for(let i=1;i<H.length;i+=2){const a=i/H.length;g.strokeStyle='rgba(255,255,255,'+a*.6+')';g.lineWidth=a*2.2*S;g.beginPath();g.moveTo(H[i-1].x,H[i-1].y-4*S);g.lineTo(H[i].x,H[i].y-4*S);g.stroke()}}}
    for(let i=s.p.length-1;i>=0;i--){const q=s.p[i],a=(t-q.t)/q.life;if(a>=1){s.p.splice(i,1);continue}const k=1-a,px=q.x+q.vx*(t-q.t),r=q.r;
      if(id==='tr_nieve'){const py=q.y+(t-q.t)*10*S;g.globalAlpha=k;g.fillStyle='#fff';star(g,px+Math.sin(t*5+r*9)*2*S,py,(2.6+r*2)*S)}
      else if(id==='tr_brasa'){const py=q.y-(t-q.t)*42*S;g.globalAlpha=k;g.fillStyle=a<.35?'#ffe27a':'#ff5a1e';const z=(k*3.4+.8)*S;g.fillRect(px-z/2,py-z/2,z,z)}
      else if(id==='tr_dorado'){const an=(t-q.t)*7+r*6,rr=(6+a*16)*S,py=q.y-4*S-a*22*S;g.globalAlpha=k;g.fillStyle=r>.5?'#fff2a0':'#ffc93a';star(g,q.x+Math.cos(an)*rr,py+Math.sin(an)*rr*.4,(3+r*2)*S*k+1)}
      else if(id==='tr_rayo'){g.globalAlpha=k;g.strokeStyle=r>.5?'#e8f4ff':'#7fb8ff';g.lineWidth=2*S;let bx=q.x,by=q.y-14*S;g.beginPath();g.moveTo(bx,by);for(let z=1;z<=3;z++){bx+=(rnd(i*7+z+Math.floor(t*8))-.5)*14*S;by+=7*S;g.lineTo(bx,by)}g.stroke()}
      else if(id==='tr_arcoiris'){const py=q.y-a*18*S;g.globalAlpha=k;g.fillStyle='hsl('+((t*180+r*300)%360|0)+',100%,65%)';star(g,px,py,(2.4+r*1.6)*S)}
      else if(id==='tr_neon'){const py=q.y-a*10*S;g.globalAlpha=k*.8;g.fillStyle=r>.5?'#ff7af0':'#6af0ff';star(g,px,py,(2+r*1.6)*S)}}
    g.restore()}
  function trailDraw(key,x,y,id){const t=performance.now()/1000,s=trState(key),dt=Math.min(.1,t-(s.last||t));s.last=t;try{trailRun(s,ctx,x,y,id,t,1,dt)}catch(e){}
    if(TR.size>12)TR.forEach((v,k)=>{if(t-v.last>4)TR.delete(k)})}
  function aura(x,y,id){if(!id)return;auraFx(ctx,x,y,id,performance.now()/1000,1)}

  // ---------- nombre: nivel arriba + diseño ----------
  function rrp(g,x,y,w,h,r){g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()}
  function nameplate(g,txt,x,y,fs,lv,nm,base){const t=performance.now()/1000,c=CAT[nm],id=c?nm:'';g.save();g.textAlign='center';g.font='800 '+fs+'px system-ui';
    const crown=id==='nm_corona'?'👑 ':id==='nm_heroe'?'⚔ ':id==='nm_fundador'?'✦ ':id==='nm_benef'?'♥ ':id==='nm_invierno'?'❄ ':'';const tail=id==='nm_fundador'?' ✦':id==='nm_benef'?' ♥':id==='nm_invierno'?' ❄':'';
    const T=crown+txt+tail,w=g.measureText(T).width+16,h=fs+8,x0=x-w/2,y0=y-fs;
    // fondo del nombre
    let bg='rgba(12,16,26,.74)',bd=null;
    if(id==='nm_galaxia'){const gr=g.createLinearGradient(x0,y0,x0+w,y0+h);gr.addColorStop(0,'#1a0d46');gr.addColorStop(.5,'#3b1a7a');gr.addColorStop(1,'#10205a');bg=gr;bd='#9a6bff'}
    else if(id==='nm_corona'||id==='nm_oro'||id==='nm_fundador'||id==='nm_heroe'){bg='rgba(34,24,4,.82)';bd='#ffd24a'}
    else if(id==='nm_neon'){bg='rgba(20,4,28,.85)';bd=(Math.sin(t*3)>0?'#ff4dd8':'#38e8ff')}
    else if(id==='nm_hielo'||id==='nm_invierno'){bg='rgba(6,24,40,.82)';bd='#bff0ff'}
    else if(id==='nm_fuego'){bg='rgba(36,8,0,.85)';bd='#ff7a3a'}
    else if(id==='nm_arcoiris'){bg='rgba(10,10,20,.82)';bd='hsl('+((t*90)%360|0)+',100%,62%)'}
    else if(id==='nm_benef'){bg='rgba(34,8,24,.82)';bd='#ff8fc8'}
    g.fillStyle=bg;rrp(g,x0,y0,w,h,7);g.fill();if(bd){g.strokeStyle=bd;g.lineWidth=1.6;rrp(g,x0,y0,w,h,7);g.stroke()}
    // texto
    let fill=base||'#fff',glowC=null,gb=0;
    if(id==='nm_oro'||id==='nm_corona'||id==='nm_fundador'||id==='nm_heroe'){const gr=g.createLinearGradient(0,y0,0,y0+h);gr.addColorStop(0,'#fff6c0');gr.addColorStop(.5,'#ffd24a');gr.addColorStop(1,'#c88a10');fill=gr;glowC='#ffb400';gb=6}
    else if(id==='nm_neon'){fill='#fff';glowC=Math.sin(t*3)>0?'#ff2fd0':'#22d8ff';gb=10+Math.sin(t*6)*3}
    else if(id==='nm_hielo'||id==='nm_invierno'){const gr=g.createLinearGradient(0,y0,0,y0+h);gr.addColorStop(0,'#ffffff');gr.addColorStop(1,'#7fd0ff');fill=gr;glowC='#7fd8ff';gb=6}
    else if(id==='nm_fuego'){const gr=g.createLinearGradient(0,y0,0,y0+h);gr.addColorStop(0,'#fff27a');gr.addColorStop(.5,'#ff9a2a');gr.addColorStop(1,'#ff3a10');fill=gr;glowC='#ff5a1a';gb=7+Math.sin(t*14)*2.5}
    else if(id==='nm_arcoiris'){fill='hsl('+((t*120)%360|0)+',100%,70%)';glowC=fill;gb=5}
    else if(id==='nm_galaxia'){fill='#e6d8ff';glowC='#8a5bff';gb=7}
    else if(id==='nm_benef'){fill='#ffd0e8';glowC='#ff5aaa';gb=5}
    g.shadowColor=glowC||'transparent';g.shadowBlur=gb;g.fillStyle=fill;g.fillText(T,x,y+2);g.shadowBlur=0;
    // destellos
    if(id==='nm_galaxia'||id==='nm_hielo'||id==='nm_invierno'||id==='nm_oro'||id==='nm_corona'||id==='nm_fundador'||id==='nm_heroe'){g.fillStyle='#fff';for(let i=0;i<3;i++){const ph=(t*.7+i/3)%1;g.globalAlpha=Math.sin(ph*Math.PI);star(g,x0+6+ph*(w-12),y0+3+((i*37)%9),1.9+i*.4)}g.globalAlpha=1}
    // nivel sobre el nombre
    if(lv){g.font='800 '+Math.max(9,fs-2)+'px system-ui';const lt='Nv '+lv,lw=g.measureText(lt).width+12,lh=Math.max(9,fs-2)+5;g.fillStyle='rgba(8,12,20,.85)';rrp(g,x-lw/2,y0-lh-2,lw,lh,6);g.fill();g.strokeStyle=c&&bd?bd:'#ffd24a99';g.lineWidth=1;rrp(g,x-lw/2,y0-lh-2,lw,lh,6);g.stroke();g.fillStyle='#ffd98a';g.fillText(lt,x,y0-4)}
    g.restore()}

  // puntos del pase
  function pts(n){const p=ps(),l0=lvl();if(p.pts>=PTS*20)return;p.pts=Math.min(PTS*20,p.pts+n);const l1=lvl();if(l1>l0)toast('🎟 ¡Pase de temporada: nivel '+l1+'! Reclama tu premio en el botón 🎟',3500)}
  function claim(i,track){const p=ps(),key=i+track;if(p.done.includes(key)||lvl()<i)return;if(track==='p'&&!p.prem){toast('🔒 Es del pase Premium',1600);return}
    const r=PASS[i-1][track];if(!r)return;p.done.push(key);
    if(r.gold){hero.gold+=r.gold;toast('🪙 +'+r.gold.toLocaleString('es'),1800)}
    if(r.items)for(const k in r.items)hero.items[k]=(hero.items[k]||0)+r.items[k];
    if(r.cos)give(r.cos);try{saveGame()}catch(e){}}
  // ---- dinero real (Stripe): paquete 'n_<id>' ----
  const realOf=k=>k==='n_pase'?{n:'Pase Premium de temporada 1',usd:PASS_USD}:PACKS[k.slice(2)]?{n:PACKS[k.slice(2)].n,usd:PACKS[k.slice(2)].usd}:CAT[k.slice(2)]&&CAT[k.slice(2)].usd?{n:CAT[k.slice(2)].n,usd:CAT[k.slice(2)].usd}:null;
  function applyShop(list){if(!Array.isArray(list))return;let n=0;list.forEach(k=>{if(k==='n_pase'){if(!ps().prem){ps().prem=1;n++}}else if(/^n_/.test(k)&&give(k.slice(2),1))n++});if(n){toast('💎 Compra entregada. ¡Gracias por apoyar el juego!',4000);try{saveGame()}catch(e){}render()}}
  async function sync(){if(!window.CLOUD||!CLOUD.user||!CLOUD.shopSync)return;applyShop(await CLOUD.shopSync())}
  async function buyReal(k){const r=realOf(k);if(!r)return;if(!window.CLOUD||!CLOUD.user||!CLOUD.buy)return toast('Conecta tu cuenta de Google (☁) para comprar',2600);
    if(!confirm(r.n+' — US$'+r.usd+'\n\nEs un objeto virtual del juego (cosmético, sin ventaja en combate), se paga una sola vez por Stripe y no se reembolsa por cambio de opinión. Si eres menor de edad, pide permiso a un adulto. Se abrirá la página de pago.\n\n¿Continuar?'))return;
    try{const url=await CLOUD.buy(k,hero.name);if(url)location.href=url}catch(e){toast(e&&e.code==='functions/resource-exhausted'?e.message:e&&e.code==='functions/already-exists'?'Ya lo tienes':'No se pudo abrir el pago ('+((e&&e.code)||'error')+')',3500)}}
  window.addEventListener('cloud-ready',()=>setTimeout(sync,2500));setTimeout(sync,6000);if(/[?&]pago=ok/.test(location.search))setTimeout(sync,3500),setTimeout(sync,12000);

  // ---------- panel ----------
  let panel=null,tab='cos';
  const POT={hp:'🧪',mp:'🧴'};
  const rtxt=r=>!r?'':[r.gold?'🪙 '+r.gold.toLocaleString('es'):'',r.items?Object.keys(r.items).map(k=>(r.items[k]+'× '+(/^hp/.test(k)?'poción de vida':/^mp/.test(k)?'poción de maná':k)+' '+(k.match(/\d+/)||[''])[0])).join(', '):'',r.cos?'🎨 '+CAT[r.cos].n:''].filter(Boolean).join(' · ');
  // vistas previas animadas (tu personaje con el aura / la estela / el nombre puesto; oro y pociones del pase)
  const PW=72,PH=62;
  const prevTag=(d,w,h)=>{w=w||PW;h=h||PH;return '<canvas class="cvp" '+d+' width="'+w*2+'" height="'+h*2+'" style="width:'+w+'px;height:'+h+'px;border-radius:9px;background:radial-gradient(circle at 50% 70%,rgba(255,255,255,.12),rgba(255,255,255,.03));flex:none"></canvas>'};
  const prevS={};
  function drawPrev(cv,t){const g=cv.getContext('2d');const W=cv.width/2,H=cv.height/2;g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,W,H);g.imageSmoothingEnabled=false;
    const rw=cv.dataset.rw;
    if(rw){const [kind,v]=rw.split('|'),bob=Math.sin(t*3)*2;
      if(kind==='gold'){g.imageSmoothingEnabled=false;const s=30+Math.sin(t*3)*1.5;for(let i=0;i<3;i++)g.drawImage(COIN_CV,W/2-s/2+(i-1)*13,H/2-s/2+bob+(i===1?-5:2),s*.8,s*.8);g.globalCompositeOperation='lighter';g.fillStyle='#fff6b0';for(let i=0;i<3;i++){const ph=(t*.7+i/3)%1;g.globalAlpha=Math.sin(ph*Math.PI);star(g,14+i*22,12+ph*30,3)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}
      else{const hp=/^hp/.test(v);g.font='34px serif';g.textAlign='center';g.fillText(hp?'🧪':'🧴',W/2,H/2+12+bob);g.globalCompositeOperation='lighter';glow(g,W/2,H-8,26,hp?'#ff4a5a':'#3a8aff',.6);g.globalCompositeOperation='source-over'}
      return}
    const id=cv.dataset.id,pk=PACKS[id];
    if(pk){const au=pk.items.find(x=>CAT[x]&&CAT[x].k==='aura'),tr=pk.items.find(x=>CAT[x]&&CAT[x].k==='trail'),nm=pk.items.find(x=>CAT[x]&&CAT[x].k==='name');
      let st=null;try{st=composeStrip(hero.race+'_'+hero.g,hero.eq,hero.look||defLook())}catch(e){}
      const sw=36,sh=43,cx=W/2+(tr?Math.sin(t*1.3)*(W/2-30):0),cy=H-8,fy=cy-sh+3;
      if(au)auraFx(g,cx,cy,au,t,.8);
      let fr=0,bob=0;if(tr){fr=4+(Math.floor(t*6)%2);bob=Math.abs(Math.sin(t*6))*1.4;const k='pk_'+id,sT=prevS[k]||(prevS[k]=trState(k)),dt=Math.min(.1,t-(sT.last||t));sT.last=t;trailRun(sT,g,cx,cy,tr,t,1.2,dt)}
      if(st){const flip=!!tr&&Math.cos(t*1.3)<0;g.save();if(flip){g.translate(cx,0);g.scale(-1,1);g.translate(-cx,0)}g.drawImage(st,fr*132,0,132,160,cx-sw/2,fy-bob,sw,sh);g.restore()}
      if(nm)nameplate(g,String(hero.name||'Tú').slice(0,9),cx,fy-6,10,hero.lv|0||1,nm,'#fff');
      return}
    const c=CAT[id];if(!c)return;
    if(c.k==='name'){const cx=W/2,s=prevS[id]||(prevS[id]=1);nameplate(g,String(hero.name||'Tú').slice(0,9),cx,H/2+6,11,hero.lv|0||1,id,'#fff');return}
    let st=null;try{st=composeStrip(hero.race+'_'+hero.g,hero.eq,hero.look||defLook())}catch(e){}
    const sw=36,sh=43,cx=W/2+(c.k==='trail'?Math.sin(t*1.3)*(W/2-24):0),cy=H-8,fy=cy-sh+3;
    if(c.k==='aura')auraFx(g,cx,cy,id,t,.75);
    let fr=0,bob=0;if(c.k==='trail'){fr=4+(Math.floor(t*6)%2);bob=Math.abs(Math.sin(t*6))*1.4}
    const sT=prevS[id]||(prevS[id]=trState('pv_'+id));
    if(c.k==='trail'){const dt=Math.min(.1,t-(sT.last||t));sT.last=t;trailRun(sT,g,cx,cy,id,t,1.6,dt)}
    if(st){const flip=c.k==='trail'&&Math.cos(t*1.3)<0;g.save();if(flip){g.translate(cx,0);g.scale(-1,1);g.translate(-cx,0)}g.drawImage(st,fr*132,0,132,160,cx-sw/2,fy-bob,sw,sh);g.restore()}}
  let prevOn=0;
  function startPrev(){if(prevOn)return;prevOn=1;const loop=()=>{if(!panel||panel.style.display==='none'){prevOn=0;return}
    const t=performance.now()/1000;panel.querySelectorAll('canvas.cvp').forEach(cv=>{try{drawPrev(cv,t)}catch(e){}});requestAnimationFrame(loop)};requestAnimationFrame(loop)}
  const btn='border-radius:9px;padding:6px 10px;font-weight:700';
  function row(inner,op){return '<div class="row" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:5px 0;padding:6px;border-radius:12px;background:rgba(255,255,255,.05);opacity:'+(op||1)+'">'+inner+'</div>'}
  function render(){if(!panel||panel.style.display==='none')return;const c=st(),p=ps(),l=lvl();
    let h='<div style="display:flex;justify-content:space-between;align-items:center"><b style="font-size:15px">🎨 Cosméticos y Pase</b><button class="sb" data-a="x">✕</button></div><div style="display:flex;gap:6px;margin:6px 0"><button class="sb'+(tab==='cos'?' go':'')+'" data-a="t:cos">Tienda</button><button class="sb'+(tab==='pass'?' go':'')+'" data-a="t:pass">Pase</button></div>';
    if(tab==='cos'){h+='<div class="note">Solo adornos: <b>no dan poder</b>. Se pagan con dinero real (una sola vez) y los demás jugadores los ven. Toca <b>Ponerme</b> para usar uno y otra vez para quitarlo.</div>';
      h+='<div style="margin-top:8px"><b>🎁 Packs (más baratos)</b></div>';
      for(const id in PACKS){const k=PACKS[id],all=k.items.every(has);h+=row('<span style="display:flex;align-items:center;gap:8px">'+prevTag('data-id="'+id+'"',112,76)+'<span><b>'+k.n+'</b><br><span class="sub" style="font-size:11px">'+k.d+'</span></span></span>'+(all?'<span class="sub">✔ Completo</span>':'<button class="sb go" style="'+btn+'" data-a="r:n_'+id+'">💎 US$'+k.usd+'</button>'))}
      for(const k in KIND){h+='<div style="margin-top:10px;display:flex;justify-content:space-between;align-items:center"><b>'+KIND[k]+'</b>'+(c.on[k]?'<button class="sb" data-a="q:'+k+'">Quitar el que llevo</button>':'')+'</div>';
        for(const id in CAT){const x=CAT[id];if(x.k!==k)continue;const own=has(id),on=c.on[k]===id;
          h+=row('<span style="display:flex;align-items:center;gap:8px">'+prevTag('data-id="'+id+'"',x.k==='trail'?104:0)+'<b>'+x.n+'</b></span>'+(own?'<button class="sb'+(on?' go':'')+'" style="'+btn+'" data-a="e:'+id+'">'+(on?'✔ Puesto':'Ponerme')+'</button>':(x.usd?'<button class="sb go" style="'+btn+'" data-a="r:n_'+id+'">💎 US$'+x.usd+'</button>':'<span class="sub" style="text-align:right">Se gana<br>en el juego</span>')))}}}
    else{const next=l>=20?'Completo':(p.pts%PTS)+' / '+PTS;h+='<div class="note"><b>'+SEASON+'</b><br>Nivel '+l+' / 20 · puntos al siguiente: '+next+'<br>Matar monstruos = 1 punto, jefes = 15.</div>'+(p.prem?'<div class="note">💎 Tienes el pase Premium</div>':'<div class="note">Pista Premium: 6 cosméticos exclusivos (valen más de US$20 por separado). <button class="sb go" style="'+btn+'" data-a="r:n_pase">💎 Comprar · US$'+PASS_USD+'</button><br><span class="sub">Los Fundadores con pase del juego anterior ya la tienen.</span></div>');
      h+='<div style="max-height:52vh;overflow:auto">';for(let i=1;i<=20;i++){const e=PASS[i-1];['f','p'].forEach(t=>{const r=e[t];if(!r)return;const done=p.done.includes(i+t),ok=l>=i&&(t==='f'||p.prem);
        const ic=r.cos?prevTag('data-id="'+r.cos+'"',CAT[r.cos].k==='trail'?104:0):r.gold?prevTag('data-rw="gold|'+r.gold+'"'):prevTag('data-rw="it|'+Object.keys(r.items)[0]+'"');
        h+=row('<span style="display:flex;align-items:center;gap:8px">'+ic+'<span><b>Nv '+i+(t==='p'?' 💎 Premium':' · Gratis')+'</b><br><span style="font-size:12px">'+rtxt(r)+'</span></span></span>'+(done?'<span class="sub">✔</span>':'<button class="sb'+(ok?' go':'')+'" style="'+btn+'" data-a="c:'+i+':'+t+'">'+(ok?'Reclamar':'🔒')+'</button>'),l>=i?1:.6)})}h+='</div>'}
    const sc=panel.scrollTop;panel.innerHTML=h;panel.scrollTop=sc;startPrev()}
  function open(){if(!panel){panel=document.createElement('div');panel.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:60;background:rgba(18,22,32,.97);border:1px solid rgba(255,255,255,.25);border-radius:14px;padding:12px;width:min(420px,92vw);max-height:86vh;overflow:auto;color:#fff;font-size:13px;display:none';document.body.appendChild(panel);
      panel.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const [k,x,y]=a.dataset.a.split(':');if(k==='x')panel.style.display='none';else if(k==='t')tab=x;else if(k==='e')equip(x);else if(k==='q'){st().on[x]=''}else if(k==='c')claim(+x,y);else if(k==='r')buyReal(x);render()})}
    panel.style.display=panel.style.display==='block'?'none':'block';render()}
  // engancha: puntos al matar
  (function(){const o=window.killMob;if(typeof o==='function')window.killMob=function(b){const r=o.apply(this,arguments);try{pts(MOBS[b.mob]&&MOBS[b.mob].boss?15:1)}catch(e){}return r}})();
  // botón 🎟 en el dock (aparece desde Nv 5 o al tener puntos); punto rojo si hay premio por reclamar
  (function(){const dk=document.getElementById('dock'),q=document.getElementById('bQu');if(!dk||!q)return;const b=document.createElement('button');b.className='btn';b.id='bPass';b.title='Pase de temporada';b.style.cssText='display:none;position:relative';b.innerHTML='🎟<i id="bPassDot" style="display:none;position:absolute;top:2px;right:2px;width:9px;height:9px;border-radius:50%;background:#ff4d4d;box-shadow:0 0 0 2px #0008"></i>';q.insertAdjacentElement('afterend',b);b.onclick=()=>open();
    function claimable(){const p=ps(),l=lvl();return PASS.some((r,i)=>(i+1)<=l&&((r.f&&!p.done.includes((i+1)+'f'))||(p.prem&&r.p&&!p.done.includes((i+1)+'p'))))}
    setInterval(()=>{try{const show=(hero.lv>=5||ps().pts>0);b.style.display=show?'':'none';document.getElementById('bPassDot').style.display=show&&claimable()?'block':'none'}catch(e){}},1000)})();
  const nameExtra=()=>'';
  return{sync,applyShop,CAT,PACKS,give,equip,pts,open,claim,aura,trail:trailDraw,nameplate:(t,x,y,col,fs,lv,nm)=>nameplate(ctx,t,x,y,fs,lv,nm,col),pack,nameExtra,has,lvl,PASS_USD,get state(){return{cos:st(),pass:ps()}},grantFounder(benef,pass){give('nm_fundador',1);give('aura_fundador',1);give('tr_dorado',1);if(benef)give('nm_benef',1);if(pass){ps().prem=1}}}
})();
