// Compañeros de combate: se consiguen por misión, siguen al héroe y atacan a su objetivo.
let CP_ERR=0;
const COMPANIONS={
 lobito_escarcha:{n:'Lobito de escarcha',mob:'lobo_nieve',sc:.5,atk:.06,cd:1.6,rng:200,col:'#bfe9ff',txt:'te acompaña y muerde suave (exclusivo del Pase)'},
 lobo_cachorro:{n:'Cachorro de lobo',mob:'lobo_nieve',sc:.62,atk:.20,cd:1.5,rng:210,col:'#e8f4ff',txt:'muerde a tu objetivo'},
 diablillo_fiel:{n:'Diablillo fiel',mob:'diablillo',sc:.75,atk:.30,cd:1.3,rng:300,col:'#ff8a2a',txt:'lanza llamas a distancia'},
 grifo_tormenta:{n:'Grifo de tormenta',mob:'abJf',sc:.7,atk:.46,cd:1.1,rng:240,hpF:1.3,col:'#9fd6ff',txt:'ataca con rayos y garras'},
 serpiente_lunar:{n:'Serpiente lunar',mob:'abRf',sc:.8,atk:.56,cd:1.0,rng:320,hpF:1.4,col:'#e8e0ff',txt:'escupe luz lunar a distancia'},
 cometa_vivo:{n:'Cometa vivo',mob:'abUf',sc:.8,atk:.68,cd:.95,rng:340,hpF:1.6,col:'#ffd98a',txt:'lanza estelas de fuego cósmico'},
 cria_yeti:{n:'Cría de yeti',mob:'yeti_ventisca',sc:.55,atk:.5,cd:1.0,rng:260,hpF:1.5,col:'#dff6ff',txt:'lanza bolas de nieve (rara de jefe)'},
 cria_magma:{n:'Cría de magma',mob:'salamandra_ceniza',sc:.6,atk:.52,cd:1.0,rng:280,hpF:1.5,col:'#ff8a2a',txt:'escupe brasas (rara de jefe)'},
 cangrejito:{n:'Cangrejito pirata',mob:'cangrejo_gigante',sc:.5,atk:.5,cd:1.0,rng:240,hpF:1.5,col:'#ff6a4a',txt:'pellizca fuerte (rara de jefe)'},
 sombra_vacio:{n:'Sombra del Vacío',mob:'acechador_vacio',sc:.8,atk:.38,cd:1.1,rng:260,col:'#b06cff',txt:'desgarra con zarpas de sombra'}
};
const CP=(()=>{
  const s={x:0,y:0,dir:'s',ph:0,mv:false,cd:1,lvl:'',hp:0,max:1,hid:''};
  const SLEEP_MS=180000;
  const zz=()=>{hero.compZ=hero.compZ||{};return hero.compZ};
  const asleep=id=>(zz()[id]||0)>Date.now();
  const maxHp=C=>Math.round((40+9*hero.lv)*(C.hpF||1));
  const on=()=>!!(hero.comp&&COMPANIONS[hero.comp]&&!hero.mount&&typeof LV!=='undefined'&&!asleep(hero.comp)&&s.hid===hero.comp);
  function sync(){const b=document.getElementById('bCp');if(!b)return;b.style.display=(hero.comps&&hero.comps.length)?'':'none';const sl=hero.comp&&asleep(hero.comp);b.textContent=sl?'💤':'🐾';b.style.opacity=hero.comp?1:.45;b.title=sl?'Durmiendo: '+Math.ceil((zz()[hero.comp]-Date.now())/1000)+' s':hero.comp?'Compañero: '+COMPANIONS[hero.comp].n+' (toca para cambiarlo o guardarlo)':'Llamar compañero'}
  function place(){s.x=hero.x-30;s.y=hero.y+14;s.lvl=LV.id;if(s.hid!==hero.comp){s.hid=hero.comp;s.max=maxHp(COMPANIONS[hero.comp]);s.hp=s.max}}
  function hurtC(d){if(!on())return;const C=COMPANIONS[hero.comp];if(Math.hypot(s.x-hero.x,s.y-hero.y)>170)return;s.max=maxHp(C);s.hp-=d;s.hurtT=.2;s.rest=6;
    if(s.hp<=0){s.hp=0;zz()[hero.comp]=Date.now()+SLEEP_MS;toast('💤 '+C.n+' cayó herido y dormirá 3 minutos',3500);VFX.burst(s.x,s.y-20,'#9fb8ff',1);const L=hero.comps||[];const nx=L.find(c=>c!==hero.comp&&!asleep(c));if(nx){hero.comp=nx;hero._lastComp=nx;place();toast('🐾 Sale '+COMPANIONS[nx].n+' en su lugar',2200)}sync()}}
  function give(id){if(!COMPANIONS[id])return;hero.comps=hero.comps||[];if(!hero.comps.includes(id))hero.comps.push(id);hero.comp=id;place();sync();toast('🐾 ¡Nuevo compañero: '+COMPANIONS[id].n+'! '+COMPANIONS[id].txt+'. Botón 🐾 para llamarlo o guardarlo',6000)}
  function toggle(){if(!hero.comps||!hero.comps.length)return;if(hero.comp){hero.comp=null}else{const i=Math.max(0,hero.comps.indexOf(hero._lastComp||''));hero.comp=hero.comps[i];hero._lastComp=hero.comp;place()}sync()}
  function cycle(){const L=hero.comps||[];if(!L.length)return;const i=hero.comp?L.indexOf(hero.comp):-1;if(i+1>=L.length){hero.comp=null;toast('🐾 Compañero guardado',1000)}else{hero.comp=L[i+1];hero._lastComp=hero.comp;place();toast('🐾 '+COMPANIONS[hero.comp].n,1200)}sync()}
  function step(dt){
    if(hero.comp&&COMPANIONS[hero.comp]&&zz()[hero.comp]&&!asleep(hero.comp)){delete zz()[hero.comp];s.hid='';place();toast('🐾 '+COMPANIONS[hero.comp].n+' despertó',2000);sync()}
    if(hero.comp&&COMPANIONS[hero.comp]&&!hero.mount&&!asleep(hero.comp)&&s.hid!==hero.comp)place();
    if(!on())return;const C=COMPANIONS[hero.comp];
s.hurtT=Math.max(0,(s.hurtT||0)-dt);s.rest=Math.max(0,(s.rest||0)-dt);if(s.rest<=0&&s.hp<s.max)s.hp=Math.min(s.max,s.hp+s.max*.03*dt);
    if(s.lvl!==LV.id||Math.hypot(s.x-hero.x,s.y-hero.y)>520)place();
    // seguir a una distancia corta, detrás del héroe
    let tx=hero.x-(hero.dir==='e'?-34:hero.dir==='w'?34:0)-24,ty=hero.y+(hero.dir==='n'?30:hero.dir==='s'?-4:16);
    const t=hero.target&&wild.includes(hero.target)&&hero.target.lvl===LV.id&&hero.target.mob?hero.target:null;
    if(t&&Math.hypot(t.x-s.x,t.y-s.y)<C.rng+120){const a=Math.atan2(t.y-s.y,t.x-s.x),d=C.rng>250?C.rng*.7:60;tx=t.x-Math.cos(a)*d;ty=t.y-Math.sin(a)*d}
    const dx=tx-s.x,dy=ty-s.y,d=Math.hypot(dx,dy);s.mv=d>10;
    if(s.mv){const sp=Math.min(260,60+d*3.2)*dt,nx=s.x+dx/d*sp,ny=s.y+dy/d*sp;if(!blocked(LV,nx,s.y,14))s.x=nx;if(!blocked(LV,s.x,ny,14))s.y=ny;s.ph+=dt*(d>90?2.2:1.4);s.dir=Math.abs(dx)>Math.abs(dy)?(dx>0?'e':'w'):(dy>0?'s':'n')}
    s.cd-=dt;
    if(s.cd<=0&&t&&t.hp>0&&Math.hypot(t.x-s.x,t.y-s.y)<C.rng){
      s.cd=C.cd;const dmg=Math.max(1,Math.round(dmgBase()*C.atk));t.hp-=dmg;t.flash=.15;t.aggro=1;
      floaters.push({x:t.x,y:t.y-60,t:0,txt:'-'+dmg,c:C.col,big:0,sx:rnd(-14,14)});VFX.burst(t.x,t.y-30,C.col,.7);
      if(C.rng>250)VFX.slash(s.x,s.y-20,Math.atan2(t.y-s.y,t.x-s.x),C.col,{v:0,r:40});
      if(t.hp<=0)killMob(t)}
  }
  function draw(){const C=COMPANIONS[hero.comp],M=MOBS[C.mob],st=mobStrip(C.mob);if(!st)return;
    const s2=.56*(st.real?M.sc:M.prov.sc)*C.sc,w=132*s2,h=160*s2,so=stepOf(s.dir,s.ph,s.mv),fr=FR[s.dir]+so.f,bob=s.mv?Math.abs(Math.sin(s.ph*Math.PI))*2:Math.sin(T0*2)*.8;
    shadowE(ctx,s.x,s.y+1,26*s2*1.4,8*s2*1.2,.28);ctx.save();ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
    if(s.dir==='w'||so.m){ctx.translate(s.x,0);ctx.scale(-1,1);ctx.drawImage(st.im,fr*132,0,132,160,-w/2,s.y-bob-h,w,h)}else ctx.drawImage(st.im,fr*132,0,132,160,s.x-w/2,s.y-bob-h,w,h);ctx.restore();if(s.hp<s.max||s.hurtT>0){const bw=34,bx=s.x-bw/2,by=s.y-h-4;ctx.fillStyle='rgba(0,0,0,.55)';ctx.fillRect(bx-1,by-1,bw+2,5);ctx.fillStyle=s.hp/s.max>.35?'#6fe08a':'#ff7a5a';ctx.fillRect(bx,by,bw*Math.max(0,s.hp/s.max),3)}}
  // engancha al bucle sin tocar update()
  const _u=update;update=function(dt){_u(dt);try{step(dt*(VFX.scale?VFX.scale():1))}catch(e){if(!CP_ERR){CP_ERR=1;console.error("companion",e)}}};
  const iv=setInterval(()=>{const b=document.getElementById('bCp');if(b&&!b._cp){b._cp=1;b.onclick=cycle;b.oncontextmenu=e=>{e.preventDefault();toggle()}}sync()},700);
  const _hurt=hurt;hurt=function(d,msg,src){if(src&&d>0)hurtC(d*.5);return _hurt.apply(this,arguments)};
  return{s,on,give,toggle,draw,sync,hurtC,asleep};
})();
