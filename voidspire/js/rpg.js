'use strict';
/* =========================================================
   FASE 5 · PROGRESIÓN, BOTÍN, MUERTE, PVP, MISIONES, TIENDAS Y HERRERÍA
   Datos y reglas. game.js lo conecta con el héroe, el dibujo y los controles.
   (Todo se evalúa tarde: aquí solo hay funciones y tablas que no leen game.js al cargar.)
   ========================================================= */
const DEV=/[?&]dev=1/.test(location.search);
const MAXLV=300;
/* XP por nivel: (muertes necesarias por nivel) x (XP medio de un monstruo de ese nivel). Ritmo: lv20 ~1.5 h, lv50 ~10 h, lv100 ~50 h (a 4 muertes/min). Pensado para crecer hasta el 300. */
const xpKills0=lv=>(5+1.1*lv+.014*lv*lv)*Math.min(1.4,.8+lv/50)*Math.min(1,.35+lv/12);
const xpKills=lv=>lv<=100?xpKills0(lv):xpKills0(100)+(lv-100)*1.0; /* Nv 100-300: crece suave para que llegar al 300 sean ~250 h */
const xpRef=lv=>(10+6*(lv+1))*Math.min(3,1+lv/10)*(1+.45*Math.max(0,Math.min(1,(lv-34)/20))); /* los monstruos de Nv 34+ dan mas XP (x4.2-4.8) */
const xpNeed=lv=>Math.round(xpKills(lv)*xpRef(lv));
const MOB_XP_K=1,MOB_DMG_K=1.35,STAM_MAX=42; /* MOB_XP_K = velocidad de XP del servidor (1 = normal; sube para un servidor más rápido) */
/* Energía (sistema de energía suave): +25% XP si está casi llena, -25% si baja de 14 h. Gasta 1 h por cada 2 h jugadas y se recupera 1 h por cada hora sin jugar. */
/* vida y maná por nivel según la raza (caballero 15/5, paladín 10/15, mago 5/30) */
const RACE_GAIN={human:[5.5,6],elf:[4.5,8],darkelf:[4.8,7.2],dwarf:[6.5,5],beast:[6,5.5],orc:[7,4.5],undead:[4,10],demon:[4.2,9]};
/* habilidades que suben con el uso: Combate (golpes básicos), Nivel mágico (maná gastado), Escudo (golpes recibidos) */
const SK_DEF={arma:{n:'Combate',ic:'⚔',base:10,k:100,g:1.17,d:'sube con cada golpe básico · más daño básico'},mag:{n:'Nivel mágico',ic:'🔮',base:0,k:100,g:1.18,d:'sube con el maná que gastas · más daño de poderes'},esc:{n:'Escudo',ic:'🛡',base:10,k:80,g:1.16,d:'sube al recibir golpes · menos daño recibido'}};
const SK_RATE={human:{arma:1.1,mag:1,esc:1.1},elf:{arma:1.25,mag:1.15,esc:.8},darkelf:{arma:1.3,mag:1.1,esc:.8},dwarf:{arma:1.1,mag:.7,esc:1.5},beast:{arma:1.25,mag:.7,esc:1},orc:{arma:1.4,mag:.6,esc:1.2},undead:{arma:.8,mag:1.5,esc:.9},demon:{arma:.9,mag:1.4,esc:.8}};
const SKS=()=>hero.sk||(hero.sk={arma:[10,0],mag:[0,0],esc:[10,0]});
const skNeed=(id,l)=>Math.round(SK_DEF[id].k*Math.pow(SK_DEF[id].g,l-SK_DEF[id].base));
function skGain(id,pts){const s=SKS()[id],rt=(((VOCS[VOC()]||{}).sr||{})[id])||1;s[1]+=pts*rt;let up=0;while(s[1]>=skNeed(id,s[0])){s[1]-=skNeed(id,s[0]);s[0]++;up++}if(up)toast(SK_DEF[id].ic+' '+SK_DEF[id].n+' sube a '+s[0],1800)}
const skArma=()=>(.085*SKS().arma[0]+.85)/1.7,skMag=()=>1+SKS().mag[0]*.03,skEsc=()=>1-Math.min(.4,(SKS().esc[0]-10)*.0045);
const skHTML=()=>Object.keys(SK_DEF).map(id=>{const d=SK_DEF[id],s=SKS()[id],p=Math.min(100,Math.round(100*s[1]/skNeed(id,s[0])));return '<div class="row"><span style="font-size:16px">'+d.ic+'</span><span class="nm">'+d.n+' '+s[0]+'<span class="sub">'+d.d+' · '+p+'% al siguiente</span></span></div>'}).join('');
const stamMult=()=>hero.stam>36?1.25:hero.stam<=14?.75:1;
function stamTick(dt){hero.stam=Math.max(0,hero.stam-dt/7200)}
const money=n=>Math.round(n).toLocaleString('es');
/* ORO: 1 unidad interna = GM gp. Todo lo guardado/comparado sigue en unidades internas; solo se MUESTRA ×GM. Monedas: oro 1, platino 100, cristal 10.000 */
const GM=10;
const gp=n=>Math.round(n*GM).toLocaleString('es');
const coinsTxt=n=>{const g=Math.round(n*GM),c=Math.floor(g/10000),p=Math.floor(g%10000/100),o=g%100,a=[];if(c)a.push(c+' cristal');if(p)a.push(p+' platino');if(o||!a.length)a.push(o+' oro');return a.join(' · ')};
const manaRegen=()=>(.5+hero.lv*.03)*((hero.food||0)>0?2.5:1);               /* maná por segundo: MUY lento, para eso están las pociones */
const SLOTW={head:2,chest:4,legs:3,boots:2,weapon:4,shield:3,ring:1,amulet:1};
const gStat=id=>{const p=id.split(':'),sl=p[0],ix=+p[1],o=EQO(sl)[ix],t=o?o.t:-1;return typeof eqItemStat==='function'?eqItemStat(sl,t)+relicTxt(o):''};
const gid=(slot,tier)=>slot+':'+((slot==='weapon'||slot==='ring')?tier+1:tier);
const gearOpt=id=>{const p=id.split(':');return {slot:p[0],i:+p[1],o:EQO(p[0])[+p[1]]}};
const gearTier=id=>gearOpt(id).o.t;
/* precio base por pieza segun el nivel que pide el set (un set completo cuesta ~45% de lo que ganas mientras es el set de tu nivel) */
const TIER_BASE=[20,270,1060,3010,9560,20560,31480,62500,96600,141000]; /* ~45% de lo que se gana mientras ese set es el de tu nivel */
const tierBase=t=>t<=0?20:(TIER_BASE[t]||Math.round(141000*Math.pow(SETS[t].req/100,2.2)));
const gearBuy=id=>{const g=gearOpt(id);return Math.round(tierBase(Math.max(0,g.o.t))*SLOTW[g.slot])};
const gearReq=id=>SETS[Math.max(0,gearTier(id))].req;
const gearName=id=>gearOpt(id).o.n;
const STARTER=id=>gearTier(id)<1;                  /* daga y anillo de cobre: nunca se pierden ni se reparan */

/* ---------- materiales y pociones ---------- */
const MATS={
 piel_lobo:{n:'Piel de lobo',ic:'🐺',p:6},diente_rata:{n:'Diente de rata',ic:'🦷',p:3},escama:{n:'Escama de cocodrilo',ic:'🐊',p:9},
 alga:{n:'Alga putrefacta',ic:'🌿',p:5},garra_oso:{n:'Garra de oso',ic:'🐻',p:18},esquirla_hielo:{n:'Esquirla de hielo',ic:'❄️',p:22},
 oreja_trasgo:{n:'Oreja de trasgo',ic:'👂',p:8},seda:{n:'Seda de araña',ic:'🕸️',p:12},hueso:{n:'Hueso antiguo',ic:'🦴',p:10},
 hierba_venenosa:{n:'Hierba venenosa',ic:'☘️',p:14},pinza:{n:'Pinza de cangrejo',ic:'🦀',p:16},mena_hierro:{n:'Mena de hierro',ic:'⛏️',p:15},
 cristal:{n:'Cristal violeta',ic:'🔮',p:30},vendaje:{n:'Vendas antiguas',ic:'🧻',p:20},veneno_escorpion:{n:'Aguijón de escorpión',ic:'🦂',p:26},
 brasa:{n:'Brasa del Abismo',ic:'🔥',p:38},colmillo:{n:'Colmillo de chacal',ic:'🐾',p:24},
 esencia_vacio:{n:'Esencia del Vacío',ic:'🌀',p:70},esquirla_abismo:{n:'Esquirla del Abismo',ic:'💎',p:120},corazon:{n:'Corazón de jefe',ic:'💠',p:150}
};
const FOOD_MAX=1500;
const FOODS=[{id:'pan',n:'Pan',ic:'🍞',p:6,t:90},{id:'queso',n:'Queso',ic:'🧀',p:10,t:150},{id:'pescado',n:'Pescado asado',ic:'🐟',p:14,t:210},{id:'carne',n:'Carne asada',ic:'🍖',p:20,t:300},{id:'pastel',n:'Pastel de la casa',ic:'🥧',p:32,t:480}];
const POTS={
 hp1:{n:'Poción de vida pequeña',k:'hp',v:80,p:25,req:1,ic:'🧪'},hp2:{n:'Poción de vida mediana',k:'hp',v:200,p:70,req:20,ic:'🧪'},hp3:{n:'Poción de vida grande',k:'hp',v:400,p:170,req:45,ic:'🧪'},hp4:{n:'Poción de vida enorme',k:'hp',v:800,p:340,req:70,ic:'🧪',img:'hp3'},hp5:{n:'Poción de vida suprema',k:'hp',v:1400,p:640,req:90,ic:'🧪',img:'hp3'},hp6:{n:'Poción de vida mítica',k:'hp',v:2000,p:1100,req:110,ic:'🧪',img:'hp3'},hp7:{n:'Poción de vida celestial',k:'hp',v:3000,p:2000,req:160,ic:'🧪',img:'hp3'},hp8:{n:'Poción de vida eterna',k:'hp',v:4400,p:3400,req:220,ic:'🧪',img:'hp3'},hp9:{n:'Poción de vida primigenia',k:'hp',v:6000,p:5200,req:270,ic:'🧪',img:'hp3'},
 mp1:{n:'Poción de maná pequeña',k:'mp',v:40,p:35,req:1,ic:'🔷'},mp2:{n:'Poción de maná mediana',k:'mp',v:90,p:90,req:20,ic:'🔷'},mp3:{n:'Poción de maná grande',k:'mp',v:160,p:210,req:45,ic:'🔷'},mp4:{n:'Poción de maná enorme',k:'mp',v:300,p:420,req:70,ic:'🔷',img:'mp3'},mp5:{n:'Poción de maná suprema',k:'mp',v:520,p:760,req:90,ic:'🔷',img:'mp3'},mp6:{n:'Poción de maná mítica',k:'mp',v:750,p:1300,req:110,ic:'🔷',img:'mp3'},mp7:{n:'Poción de maná celestial',k:'mp',v:1100,p:2300,req:160,ic:'🔷',img:'mp3'},mp8:{n:'Poción de maná eterna',k:'mp',v:1600,p:3900,req:220,ic:'🔷',img:'mp3'},mp9:{n:'Poción de maná primigenia',k:'mp',v:2200,p:6000,req:270,ic:'🔷',img:'mp3'}
};
const ITEM=id=>MATS[id]||POTS[id];
/* ---------- iconos de arte (img/...) ---------- */
const IMG_CACHE={};
function IMG(src){let i=IMG_CACHE[src];if(!i){i=IMG_CACHE[src]=new Image();i.src=src}return i}
const SLOT_ES={head:'casco',chest:'armadura',legs:'piernas',boots:'botas',weapon:'arma',shield:'escudo',ring:'anillo',amulet:'amuleto'};
const gearSrc=(slot,t,race)=>{if(t<0)return '';const v=VIS(t);if(slot==='weapon'){const ty=wType(race||hero.race);if(ty!=='sword')return weaponArt(v,ty)}return (v===0&&(slot==='shield'||slot==='amulet'))?'':'img/gear/'+v+'_'+SLOT_ES[slot]+'.png'};
const imgTag=(src,px,alt)=>'<img src="'+src+'" width="'+px+'" height="'+px+'" alt="'+(alt||'')+'" style="vertical-align:middle;object-fit:contain">';
const MOB_ART={lobo_nieve:'lobo',rata_gigante:'rata',trasgo:'goblin',arana_bosque:'arana',esqueleto:'esqueleto',golem_hielo:'golem',golem_cristal:'golem',yeti:'troll',troll:'troll',elemental_lava:'elemental',gargola:'demonio',diablillo:'demonio',carcelero:'orco',titan_cristal:'golem',rey_hielo:'troll',rey_lich:'caballero',cultista:'caballero'};
const NPC_ART={'Mirela · Alquimista':'pociones','Tesorero Aldric':'banquero','Tesorera Wyn':'banquero','Tesorero Amun':'banquero','Tesorero Hakim':'banquero','Tesorera Mara':'banquero','Tesorero Elarion':'banquero','Tesorero Marino':'banquero','Tesorera Nalani':'banquero','Tesorero Jamal':'banquero','Tesorero Durgan':'banquero','Brokk · Herrero':'herrero','Garrus · Guardia':'guardia','Gruk · Guardia':'guardia','Lyra · Guardiana':'pociones','Khet · Mercader':'mercader','Maestro Kael · Entrenador':'guardia','Teo · Pescador':'mercader','Brisa · Inmobiliaria':'banquero'};
const icH=(id,px)=>{const it=ITEM(id);if(!it)return '';return (MATS[id]||POTS[id])?imgTag('img/'+(MATS[id]?'mats':'pots')+'/'+((POTS[id]&&POTS[id].img)||id)+'.png',px||22,it.n):it.ic};
const gIc=(id,px)=>{const g=gearOpt(id),src=gearSrc(g.slot,g.o.t);return src?'<span data-pv="'+id+'" style="cursor:pointer" title="Toca para ver cómo se ve en tu personaje">'+imgTag(src,px||26,g.o.n)+'</span> ':''};
/* vista previa viva: tu personaje con la pieza (hoy solo el arma se dibuja en el cuerpo) */
const GPV=(function(){let box=null,cvs=null,raf=0,cur=null;
  function close(){if(raf)cancelAnimationFrame(raf);raf=0;if(box){box.remove();box=null}cur=null}
  function loop(){if(!box)return;const c=cvs,g=c.getContext('2d');g.clearRect(0,0,c.width,c.height);g.imageSmoothingEnabled=false;
    const R=RACES.find(r=>r.id===hero.race)||RACES[0],key=hero.race+'_'+hero.g,eq={weapon:0,head:0,chest:0,legs:0,boots:0,shield:0,ring:0,amulet:0},gi=gearOpt(cur);
    eq.weapon=gi.slot==='weapon'?+cur.split(':')[1]:hero.eq.weapon;const AR=['head','chest','legs','boots'].includes(gi.slot);if(AR)eq[gi.slot]=+cur.split(':')[1];
    const st=composeStrip(key,eq,hero.look||defLook());if(st){const t=performance.now()/1000,fr=(AR?[0,1]:[4,5])[Math.floor(t*3)%2],sc=1.5;
      g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(c.width/2,c.height-14,34,8,0,0,7);g.fill();
      g.drawImage(st,fr*132,0,132,160,c.width/2-66*sc,c.height-12-160*sc,132*sc,160*sc)}
    raf=requestAnimationFrame(loop)}
  function open(id){close();cur=id;const gi=gearOpt(id);box=document.createElement('div');
    box.style.cssText='position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);z-index:99999;background:#14110d;border:2px solid #c9a24a;border-radius:12px;padding:10px;text-align:center;color:#fff;font:13px system-ui;max-width:240px';
    box.innerHTML='<b>'+gearName(id)+'</b><div class="sub" style="opacity:.8;margin:2px 0 6px">'+gStat(id)+'</div>';
    cvs=document.createElement('canvas');cvs.width=200;cvs.height=220;cvs.style.cssText='background:linear-gradient(#2a3a4a,#1a2430);border-radius:8px;width:200px;height:220px';box.appendChild(cvs);
    const n=document.createElement('div');n.style.cssText='font-size:11px;opacity:.75;margin:6px 0';n.textContent=gi.slot==='weapon'?'Así se ve en tu personaje.':'Esta pieza da estadísticas, pero no se dibuja en el personaje.';box.appendChild(n);
    const b=document.createElement('button');b.textContent='Cerrar';b.style.cssText='padding:6px 14px';b.onclick=close;box.appendChild(b);document.body.appendChild(box);loop()}
  document.addEventListener('click',e=>{const t=e.target.closest&&e.target.closest('[data-pv]');if(t){e.stopPropagation();open(t.getAttribute('data-pv'))}},true);
  return{open,close}})();

const MOB_DROPS={
 lobo_nieve:[['piel_lobo',.5],['colmillo',.06]],rata_gigante:[['diente_rata',.55]],cocodrilo:[['escama',.5]],ahogado:[['alga',.5],['hueso',.2]],
 oso_polar:[['garra_oso',.4],['piel_lobo',.3]],duende_hielo:[['esquirla_hielo',.45]],trasgo:[['oreja_trasgo',.55],['mena_hierro',.2]],
 arana_bosque:[['seda',.5]],ghoul:[['hueso',.5],['alga',.15]],bruja_cienaga:[['hierba_venenosa',.55]],cangrejo:[['pinza',.5]],
 pirata_muerto:[['hueso',.4],['mena_hierro',.15]],yeti:[['esquirla_hielo',.5],['garra_oso',.3]],golem_hielo:[['esquirla_hielo',.6],['mena_hierro',.2]],
 gargola:[['mena_hierro',.5],['cristal',.12]],troll:[['mena_hierro',.45],['garra_oso',.2]],momia:[['vendaje',.5],['hueso',.2]],
 escorpion:[['veneno_escorpion',.5]],chacal:[['colmillo',.5]],diablillo:[['brasa',.45]],elemental_lava:[['brasa',.6],['mena_hierro',.2]],
 esqueleto:[['hueso',.6]],cultista:[['hierba_venenosa',.2],['cristal',.1],['hueso',.2]],golem_cristal:[['cristal',.5],['mena_hierro',.35]],
 acechador_vacio:[['esencia_vacio',.25],['cristal',.3]],centinela_vacio:[['cristal',.4],['esencia_vacio',.2]],vidente_vacio:[['cristal',.35],['esencia_vacio',.25]],
 esqueleto_gigante:[['hueso',.6],['vendaje',.3]],planidera:[['vendaje',.4],['esencia_vacio',.25]],sabueso_osario:[['hueso',.5],['colmillo',.3]],
 guardian_escarcha:[['esquirla_hielo',.55],['mena_hierro',.3]],lobo_ventisca:[['esquirla_hielo',.45],['piel_lobo',.4]],hechicero_glacial:[['esquirla_hielo',.5],['cristal',.3]],
 coloso_magma:[['brasa',.6],['mena_hierro',.4]],salamandra_ardiente:[['brasa',.55],['veneno_escorpion',.3]],invocador_brasas:[['brasa',.6],['esencia_vacio',.25]],
 guardian_titan:[['esencia_vacio',.35],['brasa',.3]],serafin_caido:[['esencia_vacio',.4],['cristal',.3]],bestia_primordial:[['esencia_vacio',.35],['esquirla_hielo',.3]]
};
Object.assign(MOB_DROPS,{pantera_selva:[['colmillo',.5],['piel_lobo',.3]],gorila_esmeralda:[['garra_oso',.4],['piel_lobo',.25]],chaman_selva:[['hierba_venenosa',.45],['cristal',.1]],bucanero_maldito:[['hueso',.45],['mena_hierro',.25]],guardian_ruinas:[['mena_hierro',.5],['cristal',.15]],
 lobo_artico:[['piel_lobo',.5],['colmillo',.2]],oso_escarcha:[['garra_oso',.4],['piel_lobo',.3]],espectro_escarcha:[['esquirla_hielo',.4],['esencia_vacio',.15]],yeti_ventisca:[['esquirla_hielo',.5],['garra_oso',.3]],coloso_cristal:[['esquirla_hielo',.55],['cristal',.3]],
 salamandra_ceniza:[['brasa',.5],['veneno_escorpion',.25]],diablillo_fuego:[['brasa',.5]],golem_obsidiana:[['mena_hierro',.5],['cristal',.2]],elemental_magma:[['brasa',.6],['mena_hierro',.3]],
 cangrejo_gigante:[['pinza',.55]],contrabandista:[['mena_hierro',.2],['alga',.2]],sirena_maldita:[['alga',.5],['cristal',.2]],pirata_esqueleto:[['hueso',.5],['mena_hierro',.2]],capitan_espectral:[['hueso',.4],['esencia_vacio',.25]]});
'FGHIJKLMNOPQRSTUVWXY'.split('').forEach(L=>['t','f','r'].forEach(s=>{MOB_DROPS['ab'+L+s]=[['esquirla_abismo',.4]]}));
const BIOME_PLACE={meadow:'Pradera Nevada',lake:'Lago del Pescador',frost:'Bosque Helado',forest:'Bosque Antiguo',swamp:'Pantano Podrido',coast:'Costa Rota',ice:'Glaciar Eterno',mount:'Montañas del norte y este',desert:'Desierto Dorado',fire:'Tierras Quemadas',sewer:'Cloacas',mine:'Mina de Cristal',frostcave:'Gruta Helada',tomb:'Tumba del Sol',wreck:'Cueva de los Naufragios',crypt:'Cripta Olvidada',forge:'Forja del Abismo',riftA:'Grieta · Umbral del Vacío',riftB:'Grieta · Cementerio de Gigantes',riftC:'Grieta · Fortaleza de Hielo Negro',riftD:'Grieta · Núcleo del Magma',riftE:'Grieta · Trono del Titán',selva:'Isla Esmeralda · Selva',ruinas_isla:'Isla Esmeralda · Ruinas'};
Object.keys(REGIONES).forEach(bi=>{BIOME_PLACE[bi]=REGIONES[bi].place;REGIONES[bi].mobs.forEach(m=>{MOB_DROPS[m[0]]=m[10]})});
'FGHIJKLMNOPQRSTUVWXY'.split('').forEach((L,i)=>{BIOME_PLACE['rift'+L]='Abismo · '+ABISMO[i][0]});
const mobPlaces=id=>[...new Set(MOBS[id].biomes.map(b=>BIOME_PLACE[b]))].slice(0,3).join(', ');
const matSources=mid=>Object.keys(MOB_DROPS).filter(k=>MOB_DROPS[k].some(d=>d[0]===mid)).slice(0,3).map(k=>MOBS[k].n+' ('+mobPlaces(k).split(', ')[0]+')').join(' · ')||'jefes de mazmorra';
const itemSell=id=>Math.max(1,Math.round(MATS[id].p*.8));
/* ---------- Pesca (Teo · Pescador, orilla del Lago) y Casa con baúl (Brisa · Inmobiliaria, plaza) ---------- */
const FISH={sardina:{n:'Sardina',ic:'🐟',p:4,lv:1,w:50},trucha:{n:'Trucha',ic:'🐟',p:8,lv:1,w:30},anguila:{n:'Anguila',ic:'🐍',p:22,lv:5,w:16},salmon:{n:'Salmón',ic:'🍣',p:14,lv:3,w:20},pez_dorado:{n:'Pez dorado',ic:'🐠',p:45,lv:8,w:8},pulpo:{n:'Pulpo',ic:'🐙',p:60,lv:12,w:5},
  trucha_glaciar:{n:'Trucha de glaciar',ic:'🐟',p:90,lv:2,w:34,isl:'hie1'},pez_cristal:{n:'Pez cristal',ic:'🔹',p:230,lv:8,w:8,isl:'hie1'},
  pez_magma:{n:'Pez de magma',ic:'🐡',p:100,lv:2,w:34,isl:'vol1'},anguila_lava:{n:'Anguila de lava',ic:'🐍',p:250,lv:8,w:8,isl:'vol1'},
  atun_pirata:{n:'Atún pirata',ic:'🐟',p:95,lv:2,w:34,isl:'pir1'},langosta_roja:{n:'Langosta roja',ic:'🦞',p:240,lv:8,w:8,isl:'pir1'}};
Object.keys(FISH).forEach(k=>{MATS['pez_'+k.replace('pez_','')]={n:FISH[k].n,ic:FISH[k].ic,p:FISH[k].p}});
const fishKey=k=>k.startsWith('pez_')?k:'pez_'+k;
const fishLv=()=>Math.min(30,1+Math.floor(Math.sqrt(((hero.fish||{}).n|0)/2)));
function fishRoll(){const lv=fishLv(),r=Math.random();
  if(r<.03&&lv>=5)return{gold:Math.round((100+rnd(0,40))*lv/2)};
  if(r<.10)return{junk:1};
  const pool=Object.keys(FISH).filter(k=>FISH[k].lv<=lv&&(!FISH[k].isl||(typeof LV!=='undefined'&&LV&&LV.id===FISH[k].isl))),tot=pool.reduce((a,k)=>a+FISH[k].w,0);let x=Math.random()*tot;for(const k of pool){x-=FISH[k].w;if(x<=0)return{id:fishKey(k)}}return{id:fishKey(pool[0])}}
let fishSt={st:'idle',msg:'',t:0,bite:0,iv:0};
const HOUSE={cap:400,d7:4000,d30:14000};
const HOUSE_GRACE=7*864e5;
const houseOn=()=>!!(hero.house&&hero.house.until>0&&hero.house.until+HOUSE_GRACE>Date.now());
const stashIds=()=>Object.keys(MATS).concat(Object.keys(POTS));
const stashInfo=id=>MATS[id]?{n:MATS[id].n,ic:MATS[id].ic}:POTS[id]?{n:POTS[id].n,ic:POTS[id].ic||'🧪'}:{n:id,ic:'📦'};
function houseHTML(){const hs=hero.house||(hero.house={until:0,stash:{}});hs.stash=hs.stash||{};const on=houseOn(),days=on?Math.max(0,Math.ceil((hs.until-Date.now())/864e5)):0,tot=Object.values(hs.stash).reduce((a,b)=>a+b,0);
  let h='<div class="note">Alquila una casa, decórala con muebles y usa su <b>baúl</b> para guardar materiales y pociones (hasta '+HOUSE.cap+'). Lo guardado <b>no se pierde al morir</b>. Si se vence el alquiler, tus cosas se quedan y las sacas al renovar.</div>';
  h+='<div class="row"><span class="nm">'+(on?'🏠 Casa alquilada<span class="sub">'+(hs.until<Date.now()?'⚠️ Vencida · gracia '+Math.ceil((hs.until+HOUSE_GRACE-Date.now())/864e5)+' día(s)':'Quedan '+days+' día(s)')+' · baúl '+tot+' / '+HOUSE.cap+'</span>':'🏠 Sin casa alquilada'+(tot?'<span class="sub">Tu baúl guarda '+tot+' objetos: renueva para sacarlos</span>':''))+'</span></div>';
  h+='<h4>Casas en alquiler</h4>'+CASA.rentRows();
  if(on){const inv=stashIds().filter(k=>itemCount(k)>0),box=Object.keys(hs.stash).filter(k=>hs.stash[k]>0);
    h+='<h4>Guardar desde tu mochila</h4>'+(inv.length?inv.map(k=>{const i=stashInfo(k);return '<div class="row"><span class="nm">'+i.ic+' '+i.n+' ×'+itemCount(k)+'</span><button class="sb" data-a="hdep:'+k+':1">×1</button><button class="sb" data-a="hdep:'+k+':all">Todo</button></div>'}).join(''):'<div class="note">No llevas nada que guardar.</div>');
    h+='<h4>En el baúl</h4>'+(box.length?box.map(k=>{const i=stashInfo(k);return '<div class="row"><span class="nm">'+i.ic+' '+i.n+' ×'+hs.stash[k]+'</span><button class="sb" data-a="hwd:'+k+':1">×1</button><button class="sb" data-a="hwd:'+k+':all">Todo</button></div>'}).join(''):'<div class="note">El baúl está vacío.</div>')}
  else if(tot){const box=Object.keys(hs.stash).filter(k=>hs.stash[k]>0);h+='<h4>En el baúl (bloqueado)</h4>'+box.map(k=>{const i=stashInfo(k);return '<div class="row"><span class="nm">'+i.ic+' '+i.n+' ×'+hs.stash[k]+'</span></div>'}).join('')}
  return h}
function fishHTML(){const f=hero.fish||{n:0},lv=fishLv(),next=Math.pow(lv,2)*2-(f.n|0);
  let h='<div class="note">Lanza la caña y, cuando <b>pique</b>, recógela a tiempo. Cuanto más pescas, más sube tu nivel de pesca y salen mejores peces (anguilas, peces dorados, pulpos y a veces un cofre). Véndelos aquí o a cualquier mercader.</div><div class="stat"><span>🎣 Nivel de pesca <b>'+lv+'</b></span><span>Capturas <b>'+(f.n|0)+'</b></span></div>';
  const S=fishSt;
  if(S.st==='wait')h+='<div class="row"><span class="nm">🎣 Esperando a que pique…<span class="sub">Paciencia</span></span><button class="sb" data-a="fcancel">Recoger sin pez</button></div>';
  else if(S.st==='bite')h+='<div class="row" style="justify-content:center"><button class="sb go" style="font-size:18px;padding:14px 26px" data-a="reel">❗ ¡PICA! Recoger</button></div>';
  else h+='<div class="row"><span class="nm">'+(S.msg||'Listo para pescar')+'</span><button class="sb go" data-a="cast">🎣 Lanzar caña</button></div>';
  return h}
function fishStop(){clearInterval(fishSt.iv);fishSt.iv=0}
function fishCast(){if(fishSt.st==='wait'||fishSt.st==='bite')return;fishSt={st:'wait',msg:'',t:performance.now(),bite:2500+Math.random()*4500,iv:0};
  fishSt.iv=setInterval(()=>{const S=fishSt,dt=performance.now()-S.t;
    if(typeof npcUI==='undefined'||!npcUI||!NPC_INFO[npcUI.n.n]||NPC_INFO[npcUI.n.n].role!=='fish'){fishStop();fishSt.st='idle';return}
    if(S.st==='wait'&&dt>=S.bite){S.st='bite';S.t=performance.now();renderNpc()}
    else if(S.st==='bite'&&dt>1700){fishStop();S.st='idle';S.msg='🐟 Se escapó… ¡sé más rápido!';renderNpc()}},120);renderNpc()}
function fishReel(){if(fishSt.st!=='bite')return;fishStop();fishSt.st='idle';hero.fish=hero.fish||{n:0};hero.fish.n=(hero.fish.n|0)+1;const L0=fishLv(),c=fishRoll();
  if(c.gold){hero.gold+=c.gold;fishSt.msg='🎁 ¡Un cofre! +'+gp(c.gold)+' <i class="cn"></i>'}
  else if(c.junk)fishSt.msg='🥾 Solo una bota vieja…';
  else{addItem(c.id,1);fishSt.msg='🎣 ¡Pescaste: '+MATS[c.id].ic+' '+MATS[c.id].n+'!'}
  if(fishLv()>L0)toast('🎣 ¡Nivel de pesca '+fishLv()+'!',2500)}


/* ---------- recetas de la herrería ---------- */
function recipe(slot,tier){const w=SLOTW[slot],big=w>2,m=({
 1:{piel_lobo:3*w,diente_rata:2*w},
 2:{mena_hierro:2*w,piel_lobo:2*w,escama:w},
 3:{mena_hierro:4*w,piel_lobo:2*w},
 4:{mena_hierro:5*w,hueso:2*w,cristal:w},
 5:{cristal:3*w,hueso:3*w,esencia_vacio:big?2:1},
 6:{cristal:4*w,veneno_escorpion:w,esencia_vacio:big?3:2},
 7:{brasa:4*w,esquirla_hielo:2*w,esencia_vacio:big?3:2,corazon:big?2:1},
 8:{brasa:6*w,esquirla_hielo:3*w,esencia_vacio:big?4:3,corazon:big?3:2},
 9:{brasa:8*w,esquirla_hielo:4*w,esencia_vacio:big?5:4,corazon:big?4:3}})[tier]||{esquirla_abismo:Math.round((5+tier*.5)*w),esencia_vacio:Math.round((big?5:4)+(tier-9)*.4),corazon:Math.round((big?4:3)+(tier-9)*.3)};
 return {mats:m,gold:Math.round(tierBase(tier)*w*.25)}}

/* ---------- misiones ---------- */
const QUESTS=[
 {id:'lobos',g:'Garrus · Guardia',n:'Lobos en la pradera',lv:1,o:[{t:'kill',id:'lobo_nieve',n:6}],r:{xp:135,gold:40,items:{hp1:3}},say:'Los lobos de nieve se acercan demasiado a la ciudad. Cázame 6 en la Pradera Nevada.'},
 {id:'ratas',g:'Gruk · Guardia',n:'Ratas gigantes',lv:1,o:[{t:'kill',id:'rata_gigante',n:8}],r:{xp:185,gold:60,items:{mp1:3}},say:'Las ratas gigantes están por todas partes. Mata a 8; las hay en la pradera y en las Cloacas.'},
 {id:'pieles',g:'Mirela · Alquimista',n:'Pieles para el ungüento',lv:3,o:[{t:'have',id:'piel_lobo',n:6},{t:'have',id:'diente_rata',n:5}],r:{xp:270,gold:90,items:{hp1:2,mp1:2}},say:'Para mis ungüentos necesito 6 pieles de lobo y 5 dientes de rata. Salen de cazar lobos y ratas.'},
 {id:'escamas',g:'Tesorero Aldric',n:'Cobro en escamas',lv:5,o:[{t:'have',id:'escama',n:8}],r:{xp:510,gold:400},say:'Un cliente paga sus deudas en escamas de cocodrilo. Tráeme 8 (los cocodrilos viven en el Lago del Pescador).'},
 {id:'ahogados',g:'Vigía Dorian',n:'Ojos en el agua',lv:6,o:[{t:'kill',id:'ahogado',n:7}],r:{xp:545,gold:150,items:{mp1:4}},say:'Los ahogados salen del lago y del pantano. Acaba con 7.'},
 {id:'trasgos',g:'Lirael · Taberna',n:'Trasgos en la taberna',lv:6,o:[{t:'kill',id:'trasgo',n:6}],r:{xp:440,gold:120,items:{hp1:4}},say:'Los trasgos asustan a mis clientes. Mata a 6 en el Bosque Antiguo o en las minas.'},
 {id:'mena',g:'Brokk · Herrero',n:'Mena para la forja',lv:8,o:[{t:'have',id:'mena_hierro',n:10}],r:{xp:650,gold:200,gear:[gid('boots',1)]},say:'Sin mena no hay hierro. Tráeme 10 (la sueltan trasgos, gárgolas, trolls y gólems) y te regalo unas botas de cuero.'},
 {id:'carcelero',g:'Garrus · Guardia',n:'El Carcelero',lv:12,pre:'lobos',o:[{t:'kill',id:'carcelero',n:1}],r:{xp:1630,gold:500,gear:[gid('chest',1)]},say:'El Carcelero, lacayo de Morgath, manda en las Cloacas. Derrótalo en el último piso y la coraza de cuero será tuya.'},
 {id:'esquirlas',g:'Mirela · Alquimista',n:'Frío para los elixires',lv:18,pre:'pieles',o:[{t:'have',id:'esquirla_hielo',n:8}],r:{xp:4730,gold:972,items:{hp2:3}},say:'Necesito 8 esquirlas de hielo (duendes, yetis y gólems de hielo).'},
 {id:'yetis',g:'Lyra · Guardiana',n:'Cacería de yetis',lv:20,o:[{t:'kill',id:'yeti',n:5}],r:{xp:6380,gold:1200,gear:[gid('weapon',2)]},say:'Los yetis bajan del Glaciar y asustan al ganado. Derriba 5 y te daré una espada de bronce.'},
 {id:'escorpiones',g:'Khet · Mercader',n:'Aguijones del desierto',lv:24,o:[{t:'kill',id:'escorpion',n:8}],r:{xp:7270,gold:1728,items:{hp2:4,mp2:4}},say:'Los escorpiones gigantes arruinan mis caravanas. Mata a 8 en el Desierto Dorado.'},
 {id:'brasas',g:'Brokk · Herrero',n:'El fuego del Abismo',lv:34,pre:'mena',o:[{t:'have',id:'brasa',n:10}],r:{xp:21650,gold:3468,gear:[gid('shield',4)]},say:'Una forja digna del Vacío pide 10 brasas del Abismo (diablillos y elementales de lava, Tierras Quemadas).'},
 {id:'monta1',g:'Anciano Ventisca',hid:1,n:'El lobo huérfano',lv:14,o:[{t:'have',id:'piel_lobo',n:8},{t:'kill',id:'oso_polar',n:3}],r:{xp:2600,gold:250,items:{hp2:2}},say:'Hace años crié lobos blancos. Un lobo que confía en ti no te abandona. Trae 8 pieles de lobo para abrigar a la camada y aleja a 3 osos polares que acechan a los cachorros.'},
 {id:'monta2',g:'Anciano Ventisca',hid:1,pre:'monta1',n:'El corcel de escarcha',lv:20,o:[{t:'kill',id:'yeti',n:3},{t:'have',id:'esquirla_hielo',n:6}],r:{xp:6380,gold:500,mount:'lobo_blanco'},say:'Ya confía en ti. Para sellar el vínculo necesito 6 esquirlas de hielo y que alejes a 3 yetis de su cueva. Después, el lobo blanco será tu montura.'},
 {id:'grieta1',g:'Garrus · Guardia',n:'Heraldo del Vacío',lv:50,pre:'brasas',o:[{t:'kill',id:'heraldo_vacio',n:1}],r:{xp:68590,gold:30000,gear:[gid('shield',5)]},say:'El Heraldo del Vacío vigila el Umbral de la Grieta (piso 2). Derrótalo y el escudo de sombras será tuyo.'},
 {id:'grieta2',g:'Brokk · Herrero',n:'Rey de los Huesos',lv:60,pre:'grieta1',o:[{t:'kill',id:'rey_huesos',n:1}],r:{xp:111190,gold:43200,gear:[gid('ring',6)]},say:'El Rey de los Huesos reina en el Cementerio de Gigantes. Mátalo y forjaré un anillo de sombra con sus restos.'},
 {id:'grieta3',g:'Garrus · Guardia',n:'Emperatriz de Escarcha',lv:70,pre:'grieta2',o:[{t:'kill',id:'emperatriz_escarcha',n:1}],r:{xp:159950,gold:58800,gear:[gid('shield',7)]},say:'La Emperatriz de Escarcha congela la Fortaleza de Hielo Negro. Acaba con ella y te daré un escudo del dragón.'},
 {id:'grieta4',g:'Brokk · Herrero',n:'Señor del Núcleo',lv:80,pre:'grieta3',o:[{t:'kill',id:'senor_nucleo',n:1}],r:{xp:220630,gold:76800,items:{hp4:5,mp4:5}},say:'El Señor del Núcleo arde en el Corazón del Magma. Derrótalo y recibirás pociones superiores.'},
 {id:'grieta5',g:'Garrus · Guardia',n:'El Titán',lv:90,pre:'grieta4',o:[{t:'kill',id:'titan',n:1}],r:{xp:294450,gold:97200,gear:[gid('ring',8)]},say:'El Titán custodia el último reino de la Grieta. Derrótalo y serás leyenda: anillo del abismo.'},
 {id:'cria1',g:'Lyra · Guardiana',n:'El cachorro herido',lv:10,o:[{t:'kill',id:'lobo_nieve',n:5},{t:'have',id:'piel_lobo',n:3}],r:{xp:2100,gold:300,comp:'lobo_cachorro'},say:'Una camada quedó huérfana por los cazadores. Aleja a 5 lobos de nieve agresivos y trae 3 pieles para abrigar al cachorro más fuerte: te seguirá y peleará a tu lado.'},
 {id:'cria2',g:'Brokk · Herrero',n:'Un diablillo con carácter',lv:36,pre:'brasas',o:[{t:'have',id:'brasa',n:6},{t:'kill',id:'diablillo',n:6}],r:{xp:23000,gold:3500,comp:'diablillo_fiel'},say:'Un diablillo se encariñó con mi forja. Si traes 6 brasas y alejas a 6 diablillos salvajes, se irá contigo y lanzará fuego a tus enemigos.'},
 {id:'cria3',g:'Garrus · Guardia',n:'La sombra del Vacío',lv:70,pre:'grieta2',o:[{t:'kill',id:'acechador_vacio',n:10},{t:'kill',id:'sabueso_osario',n:10}],r:{xp:130000,gold:60000,comp:'sombra_vacio'},say:'Una cría del Vacío vaga sin amo. Caza 10 acechadores y 10 sabuesos del osario y te seguirá como sombra leal.'},
 {id:'google',g:'Garrus · Guardia',n:'Respaldo de aventurero',lv:1,o:[{t:'link',n:1}],r:{xp:60,gold:150,soul:1},say:'Conecta tu cuenta de Google desde ⚙ Ajustes → ☁ Nube para que tu personaje no se borre. Premio: un Amuleto del Alma.'},
];

/* ---- misiones del Abismo Eterno (Nv 100-300): una cacería de jefe por reino, y 3 compañeros ---- */
(function(){const REQS=[1,8,15,24,34,45,58,70,85,100,110,125,140,160,180,200,220,240,255,270,285,300],tierAt=lv=>{let t=0;REQS.forEach((q,i)=>{if(q<=lv)t=i});return t},
 GIV=['Garrus · Guardia','Brokk · Herrero','Lyra · Guardiana','Khet · Mercader'],SL=['shield','ring','amulet','chest','weapon','head','legs','boots'],
 pot=lv=>lv<110?5:lv<160?6:lv<220?7:lv<270?8:9,L='FGHIJKLMNOPQRSTUVWXY';
 ABISMO.forEach((R,i)=>{const base=100+10*i,id='abis'+i,bm='ab'+L[i]+'b',t=tierAt(Math.min(300,base+10)),slot=SL[i%8],g=gid(slot,t);
  QUESTS.push({id,g:GIV[i%4],n:R[4],lv:base,pre:i===0?'grieta5':'abis'+(i-1),o:[{t:'kill',id:bm,n:1},{t:'have',id:'esquirla_abismo',n:6+i}],
   r:{xp:Math.round(.4*xpNeed(base+5)/100)*100,gold:Math.round(base*base*6/100)*100,items:{['hp'+pot(base)]:4,['mp'+pot(base)]:4},gear:[g]},
   say:'En el reino «'+R[0]+'» (Abismo Eterno, Nv '+base+') manda '+R[4]+'. Derrótalo en su guarida y tráeme '+(6+i)+' esquirlas del Abismo; a cambio te daré una pieza de equipo digna de tu nivel.'})});
 [['comp1','Lyra · Guardiana','El grifo huérfano',140,'abis4','grifo_tormenta','abJf','abJt','Un grifo joven quedó solo en las Cumbres de la Tormenta (Nv 140). Aleja a 10 grifos tormentosos y 10 gigantes de rayos y trae 15 esquirlas del Abismo: te seguirá y atacará a tu lado.'],
  ['comp2','Garrus · Guardia','La serpiente de la luna',220,'abis12','serpiente_lunar','abRf','abRt','Una serpiente lunar se escapó del Templo del Eclipse (Nv 220). Caza 10 serpientes lunares y 10 monjes del eclipse y trae 20 esquirlas del Abismo: aceptará seguirte.'],
  ['comp3','Brokk · Herrero','El cometa domesticado',270,'abis15','cometa_vivo','abUf','abUt','En la Ciudadela Cósmica (Nv 270) vive un cometa que pelea por quien lo alimenta. Caza 10 cometas vivos y 10 centinelas cósmicos y trae 25 esquirlas del Abismo para atraerlo.']].forEach(c=>
  QUESTS.push({id:c[0],g:c[1],n:c[2],lv:c[3],pre:c[4],o:[{t:'kill',id:c[6],n:10},{t:'kill',id:c[7],n:10},{t:'have',id:'esquirla_abismo',n:10+(c[3]>200?10:5)+(c[3]>250?5:0)}],
   r:{xp:Math.round(.4*xpNeed(c[3])/100)*100,gold:c[3]*c[3]*6,comp:c[5]},say:c[8]}))})();
/* Cacerías diarias: 1 por día cada una, por tramos de nivel (rellenan Nv 15-300). Se ven solo si tu nivel está en [lv, lv+35]. */
const dayKey=()=>{const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
(function(){const GIV=['Garrus · Guardia','Lyra · Guardiana','Brokk · Herrero','Khet · Mercader'];let k=0;
 [15,25,35,45,55,70,85,100,120,140,160,180,200,225,250,275].forEach(L=>{
  const mid=L+8,cand=Object.keys(MOBS).filter(id=>!MOBS[id].boss&&!MOBS[id].noq&&MOBS[id].lv&&MOBS[id].lv[0]<=mid&&MOBS[id].lv[1]>=mid);
  if(!cand.length)return;const id=cand[(L/5|0)%cand.length],n=30;
  QUESTS.push({id:'dia'+L,daily:1,g:GIV[k++%4],n:'Cacería diaria: '+MOBS[id].n,lv:L,max:L+35,o:[{t:'kill',id,n}],
   r:{xp:Math.round(.15*xpNeed(mid)/100)*100,gold:Math.round(mid*mid*1.5/50)*50},say:'Hay demasiados '+MOBS[id].n+'. Elimina '+n+' hoy y te pago bien. Puedes repetirlo cada día.'})})})();
/* ---------- Historia: la saga de Morgath (5 capítulos + epílogo). Cada capítulo se desbloquea por nivel y por el anterior; usa jefes que ya existen. ---------- */
(()=>{const H=(id,g,n,lv,pre,o,say,x)=>QUESTS.push({id,g,n,lv,pre,story:1,o,r:Object.assign({xp:Math.round(.3*xpNeed(lv)/100)*100,gold:Math.round(lv*lv*3/50)*50},x||{}),say});
 H('hist1','Garrus · Guardia','Cap. 1 · El sello del ojo',14,'carcelero',[{t:'kill',id:'cultista',n:8}],'El Carcelero llevaba un sello con un ojo: la marca de Morgath. Sus cultistas lo imitan en las Cloacas. Elimina a 8 y sabremos cuántos hay.');
 H('hist2','Anciano Ventisca','Cap. 2 · El rey encadenado',22,'hist1',[{t:'kill',id:'rey_hielo',n:1}],'Los cultistas buscaban a los reyes antiguos. Morgath encadenó a uno en la Gruta: el Rey del Hielo, que ya no recuerda quién fue. Libéralo de su tormento.',{items:{hp2:3,mp2:3}});
 H('hist3','Lirael · Taberna','Cap. 3 · Los que no descansan',24,'hist2',[{t:'kill',id:'rey_lich',n:1}],'Dicen que el Rey Lich fue un rey bueno. Morgath le robó el descanso y hoy levanta a los muertos de la Cripta. Dale la paz que merece.',{items:{hp2:4,mp2:4}});
 H('hist4','Brokk · Herrero','Cap. 4 · El corazón de fuego',34,'hist3',[{t:'kill',id:'senor_magma',n:1}],'La forja de Morgath se alimenta del Señor del Magma. Si lo derrotas, sus armas dejarán de templarse. Y yo te haré un buen pago.',{items:{hp3:3,mp3:3}});
 H('hist5','Vigía Dorian','Cap. 4 · La marea obedece',38,'hist4',[{t:'kill',id:'kraken_menor',n:1}],'Desde la torre vi cómo el mar se ponía en contra nuestra. Un Kraken Menor obedece a Morgath y hunde los barcos. Acaba con él.',{items:{hp3:4,mp3:4}});
 H('hist6','Garrus · Guardia','Cap. 5 · La Fortaleza',46,'hist5',[{t:'kill',id:'inquisidor',n:10}],'Morgath espera en su Fortaleza, en la Cordillera del Norte. Antes de llegar a él hay que pasar a sus Inquisidores. Mata a 10 y abre el camino.',{items:{hp4:3,mp4:3}});
 H('hist7','Garrus · Guardia','Cap. 5 · Morgath, el Señor Oscuro',48,'hist6',[{t:'kill',id:'morgath',n:1}],'Es la hora. Derrota a Morgath y cierra la grieta que abrió hace tres inviernos. VoidSpire te recordará como un héroe.',{soul:0,cos:'nm_heroe',xp:Math.round(.6*xpNeed(48)/100)*100,gold:20000});
 H('isla4q','Vigía Dorian','Epílogo II · Los tres sellos',48,['hie3q','vol3q','pir3q'],[{t:'have',id:'esencia_vacio',n:10}],'Ingrid, Cenizo y Bruno me escribieron lo mismo: la Reina de la Ventisca, el Coloso de Lava y Barbaverde llevaban cada uno un sello con el ojo de Morgath, y los tres lo usaban para alimentar algo en el Vacío. Rotos los sellos, queda su esencia: tráeme 10 esencias del Vacío (las sueltan los jefes, los espectros de escarcha y los capitanes espectrales) y la sellamos para siempre.',{gold:15000,items:{hp5:3,mp5:3},gear:[gid('chest',5)]});
 H('hist8','Vigía Dorian','Epílogo · Más allá de la grieta',60,'hist7',[{t:'kill',id:'heraldo_vacio',n:1}],'Morgath solo era un carcelero. Desde el Vacío algo respondió a su llamada: un Heraldo. La historia no ha terminado…',{items:{hp4:5,mp4:5}})})();
/* ---------- Grandes misiones de una sola vez: cadena "Leyendas de VoidSpire" (mucho XP y premios fuertes) ---------- */
(()=>{const E=(id,g,n,lv,pre,o,say,x)=>QUESTS.push({id,g,n:'★ '+n,lv,pre,epic:1,o,r:Object.assign({xp:Math.round(.8*xpNeed(lv)/100)*100,gold:Math.round(lv*lv*5/50)*50},x||{}),say});
 E('epic1','Lirael · Taberna','La cosecha de la cripta',12,null,[{t:'kill',id:'ghoul',n:15},{t:'have',id:'hueso',n:20}],'Las criptas rebosan de ghouls y nadie se atreve a limpiarlas. Mata a 15 y tráeme 20 huesos: los necesito para el caldo de los guardias.',{items:{hp1:6,mp1:6}});
 E('epic2','Brokk · Herrero','Hierro de los gigantes',28,'epic1',[{t:'kill',id:'golem_hielo',n:12},{t:'kill',id:'troll',n:12},{t:'have',id:'mena_hierro',n:25}],'Quiero forjar algo que dure mil años. Hace falta mucho hierro de golems y trolls: 12 de cada uno y 25 menas.',{items:{hp2:5,mp2:5},gear:[gid('weapon',3)]});
 E('epic3','Anciano Ventisca','El susurro del hielo',40,'epic2',[{t:'kill',id:'espectro_escarcha',n:15},{t:'kill',id:'yeti_ventisca',n:10},{t:'have',id:'esquirla_hielo',n:30}],'El hielo habla de noche, y no son buenas palabras. Acalla a 15 espectros y 10 yetis, y trae 30 esquirlas para sellar la grieta.',{items:{hp3:5,mp3:5},gear:[gid('shield',4)]});
 E('epic4','Garrus · Guardia','Ojos del Vacío',52,'epic3',[{t:'kill',id:'vidente_vacio',n:12},{t:'kill',id:'centinela_vacio',n:12},{t:'have',id:'esencia_vacio',n:15}],'El Vacío nos vigila. Ciega a 12 videntes, derriba a 12 centinelas y tráeme 15 esencias: así sabremos qué quiere.',{items:{hp4:4,mp4:4},gear:[gid('ring',5)]});
 E('epic5','Vigía Dorian','Guerra de los guardianes',72,'epic4',[{t:'kill',id:'guardian_escarcha',n:15},{t:'kill',id:'hechicero_glacial',n:15},{t:'have',id:'cristal',n:20}],'Desde la torre veo a los guardianes de hielo marchar. Rompe sus filas: 15 guardianes, 15 hechiceros y 20 cristales para la defensa.',{items:{hp5:4,mp5:4},gear:[gid('amulet',7)]});
 E('epic6','Garrus · Guardia','Leyenda viva',90,'epic5',[{t:'kill',id:'guardian_titan',n:10},{t:'kill',id:'serafin_caido',n:10},{t:'kill',id:'bestia_primordial',n:10}],'Esta es la última gran hazaña. Derrota a titanes, serafines caídos y bestias primordiales. Si lo logras, tu nombre se cantará mil años.',{items:{hp6:4,mp6:4},gear:[gid('weapon',8)]})})();
/* ---------- Camino del novato (Nv 2-6): te lleva de la mano por la ciudad. Objetivo 'visit' = acércate a ese NPC ---------- */
QUESTS.push(
 {id:'nov1',g:'Garrus · Guardia',n:'Conoce la ciudad',lv:2,pre:'lobos',story:1,o:[{t:'visit',n:1,npc:'Mirela · Alquimista',where:'Capital, la tienda de pociones'},{t:'visit',n:1,npc:'Brokk · Herrero',where:'Capital, la herrería'}],r:{xp:90,gold:80,items:{hp1:3,mp1:2}},say:'Ya sabes pelear un poco. Ahora conoce a quienes te mantienen vivo: Mirela (pociones) y Brokk (repara y vende equipo).'},
 {id:'nov2',g:'Brokk · Herrero',n:'Banco y templo',lv:2,pre:'nov1',story:1,o:[{t:'visit',n:1,npc:'Tesorero Aldric',where:'Capital, el banco'},{t:'visit',n:1,npc:'Padre Elián · Templo',where:'Capital, el templo'}],r:{xp:150,gold:120,items:{hp1:3}},say:'Dos lugares que salvan tu botín: el Tesorero Aldric guarda tu oro (si mueres, solo pierdes el que llevas encima) y el Padre Elián te ata al templo para renacer ahí.'},
 {id:'hz_prisa',g:'Brokk · Herrero',n:'Pies ligeros',lv:3,pre:'nov3',story:1,o:[{t:'have',id:'piel_lobo',n:4}],r:{xp:200,gold:120,items:{hp1:3},spell:'Carrera'},say:'La ciudad es grande y a pie se hace larga. Tráeme 4 pieles de lobo para forrar unas botas y te enseño el hechizo de Carrera: corres mucho más rápido unos segundos.'},
 {id:'hz_luz',g:'Mirela · Alquimista',n:'Una chispa en la oscuridad',lv:4,pre:'nov3',story:1,o:[{t:'kill',id:'rata_gigante',n:6}],r:{xp:260,gold:150,items:{mp1:3},spell:'Luz'},say:'Las Cloacas están a oscuras y mis proveedores no se atreven a bajar. Aleja a 6 ratas gigantes y te enseño el hechizo de Luz: un resplandor que ilumina todo a tu alrededor.'},
 {id:'nov3',g:'Mirela · Alquimista',n:'El Gremio y las ratas',lv:3,pre:'nov2',story:1,o:[{t:'visit',n:1,npc:'Maestro del Gremio',where:'Capital, el Gremio (poderes, prey y bestiario)'},{t:'kill',id:'rata_gigante',n:4}],r:{xp:240,gold:160,items:{hp1:4,mp1:3}},say:'Pasa por el Maestro del Gremio (ahí eliges tus poderes) y, de paso, aleja a 4 ratas gigantes. Después el mundo es tuyo: busca los ❗ y sube de nivel.'}
);
setInterval(()=>{try{if(typeof hero==='undefined'||!hero||!hero.q||!LV)return;let ch=false;
  QUESTS.forEach(q=>{const st=hero.q[q.id];if(!st||st.s!=='a')return;q.o.forEach((o,i)=>{if(o.t!=='visit'||(st.k&&st.k[i]))return;const n=nearestNpc(150);if(n&&n.n===o.npc){st.k=st.k||{};st.k[i]=1;ch=true;_qm.t=-9;
    if(qComplete(q))toast('📜 Misión lista: '+q.n+'. Vuelve con '+q.g.split(' · ')[0]+'.',3200);else toast('📍 '+o.npc.split(' · ')[0]+' ✔',1800)}})});
  if(ch)saveGame()}catch(e){}},500);
function qFresh(q){const st=hero.q[q.id];if(q.daily&&st&&st.s==='d'&&st.day!==dayKey())delete hero.q[q.id]}
const MOUNTS={lobo_blanco:{n:'Lobo blanco',spd:1.28,mob:'lobo_nieve',sc:1.5},
  oso_hielo:{n:'Oso de escarcha',spd:1.24,mob:'oso_escarcha',sc:1.4},salamandra_ceniza:{n:'Salamandra de ceniza',spd:1.26,mob:'salamandra_ceniza',sc:1.4},cangrejo_pirata:{n:'Cangrejo pirata',spd:1.22,mob:'cangrejo_gigante',sc:1.3}};
/* premios MUY raros de los jefes mundiales de las islas */
const WBRARE={yeti_alfa:{mount:'oso_hielo',pet:'cria_yeti'},titan_ceniza:{mount:'salamandra_ceniza',pet:'cria_magma'},cangrejo_rey:{mount:'cangrejo_pirata',pet:'cangrejito'}};
const questById=id=>QUESTS.find(q=>q.id===id);
/* misiones de taberna: 3 por ciudad secundaria, con los monstruos de su región */
if(typeof CAP_NPCS!=='undefined')Object.keys(CAP_NPCS).forEach(cid=>{const R=REGIONES['w_'+cid],g=CAP_NPCS[cid][2],cd=CITY_DEFS.find(d=>d.id===cid);if(!R||!g)return;
 const M=R.mobs.map(m=>m[0]),L0=R.lv[0],nm=i=>(MOBS[M[i]]||{}).n,loot=(R.mobs[0][10]||[])[0],rw=(lv,f)=>({xp:Math.round(f*xpNeed(lv)/100)*100,gold:Math.round(lv*lv*2.4/50)*50,items:{hp2:3}});
 const P=(n,lv,pre,o,say,f)=>QUESTS.push({id:'tav_'+cid+n,g,n:say[0],lv,pre,story:1,o,r:rw(lv,f),say:say[1]});
 P(1,L0,null,[{t:'kill',id:M[0],n:10}],['Plaga de '+nm(0),'Los '+nm(0)+' no dejan en paz los caminos de '+cd.name+'. Mata 10 y los viajeros te lo agradecerán.'],.15);
 if(M[1])P(2,L0+3,'tav_'+cid+'1',[{t:'kill',id:M[1],n:8}].concat(M[2]?[{t:'kill',id:M[2],n:6}]:[]),['Los que acechan de noche','Ahora son '+nm(1)+(M[2]?' y '+nm(2):'')+' los que asustan al pueblo. Acaba con ellos: 8 y 6.'],.2);
 if(loot&&M[1])P(3,L0+5,'tav_'+cid+'2',[{t:'have',id:loot[0],n:8},{t:'kill',id:M[M.length-1],n:5}],['Encargo del tabernero','Necesito 8 botines de la región ('+(ITEM(loot[0])||{n:loot[0]}).n+') para el banquete, y que despejes 5 '+nm(M.length-1)+' que rondan por ahí.'],.25)});

/* misiones de zona profunda: 3 más por ciudad (cadena tras las de taberna), con los monstruos de la zona lejana (wd_) */
if(typeof CAP_NPCS!=='undefined'||1)CITY_DEFS.forEach(cd=>{const cid=cd.id,R=REGIONES['wd_'+cid];if(!R)return;
 const g=cd.capital?'Garrus · Guardia':(CAP_NPCS[cid]||[])[2];if(!g)return;
 const M=R.mobs.map(m=>m[0]),L0=R.lv[0],nm=i=>(MOBS[M[i]]||{}).n||M[i],loot=(R.mobs[0][10]||[])[0]||(R.mobs[R.mobs.length-1][10]||[])[0];
 const pre3=cd.capital?null:'tav_'+cid+'3',tg=Math.max(1,Math.min(9,Math.round((L0+6)/9)));
 const rw=(lv,f,x)=>Object.assign({xp:Math.round(f*xpNeed(lv)/100)*100,gold:Math.round(lv*lv*3/50)*50,items:{hp2:4,mp2:3}},x||{});
 const P=(n,lv,pre,o,t,say,f,x)=>QUESTS.push({id:'prof_'+cid+n,g,n:t,lv,pre,story:1,o,r:rw(lv,f,x),say});
 P(1,L0,pre3,[{t:'kill',id:M[0],n:10}].concat(M[1]?[{t:'kill',id:M[1],n:8}]:[]),'Más allá de '+cd.name,'Pasando '+R.place+' las cosas se ponen feas: '+nm(0)+(M[1]?' y '+nm(1):'')+' dominan la zona. Mata 10'+(M[1]?' y 8':'')+' y me dirás qué hay ahí.',.2);
 if(loot)P(2,L0+3,'prof_'+cid+'1',[{t:'have',id:loot[0],n:10}].concat(M[2]?[{t:'kill',id:M[2],n:8}]:[{t:'kill',id:M[0],n:10}]),'Botín de la zona profunda','Necesito 10 botines de '+R.place+' ('+(ITEM(loot[0])||{n:loot[0]}).n+')'+(M[2]?' y que despejes 8 '+nm(2):'')+'. Es peligroso: ve bien curado.',.25);
 P(3,L0+6,loot?'prof_'+cid+'2':'prof_'+cid+'1',[{t:'kill',id:M[M.length-1],n:12}],'Cacería mayor en '+R.place,'El peor de la zona es '+nm(M.length-1)+'. Mata 12 y la ruta quedará abierta. Te pagaré muy bien.',.35,tg?{gear:[gid(['head','chest','legs','boots','weapon','shield','ring','amulet'][(L0*7+cid.length)%8],tg)]}:{})});


/* ---------- HISTORIA DE VOIDSPIRE: relatos por ciudad (pestaña "Historia" de la taberna) y cadena "Crónicas del Vacío" que recorre todas las ciudades ---------- */
const LORE={
 ciudad:['Ciudad de OnlyCrash · el Sello del Corazón','Hace mil años los Primeros Guardianes cerraron el Vacío con diez sellos, uno bajo cada gran ciudad. Esta es la más joven: se levantó sobre el sello del centro, y por eso aquí nadie duerme del todo tranquilo.','Hace tres inviernos Morgath abrió una grieta en el norte y los sellos empezaron a debilitarse. Garrus lleva la cuenta: nueve cartas, nueve ciudades, y un solo sello que todavía aguanta.'],
 bosque:['Villa Fronda · el Sello de la Raíz','Los árboles de Fronda crecieron sobre el sello y lo abrazaron con sus raíces. Los elfos dicen que el bosque lo protege solo, pero desde la grieta las raíces sangran savia negra.','Los trasgos y los lobos no eran así antes: el Vacío les mete hambre en los huesos. Quien limpia el Bosque Antiguo, alimenta al sello.'],
 pantano:['Puerto Cieno · el Sello de la Marea','Cieno fue un puerto limpio hasta que el sello bajo el muelle empezó a gotear. Ahora el pantano se come las calles y los ahogados vuelven a las orillas.','Los pescadores juran que la marea sube sola, de noche, hacia el norte. Nadie sabe si huye de algo o va hacia algo.'],
 palma:['Puerto Palma · el Sello del Sol','En Palma el sello brilla de día y se apaga de noche, como un faro roto. Los piratas lo conocen y pagan para que nadie lo toque.','El capitán de la isla dice que su abuelo vio el sello abrirse un dedo, una sola noche, y que de ahí salió la primera sombra.'],
 montana:['Kar-Dun · el Sello de la Piedra','Los enanos de Kar-Dun cavaron durante siglos sin saber que bajo la forja dormía el sello. Cuando lo hallaron lo cercaron con acero y juraron guardarlo.','Hoy los túneles tiemblan. Golems de roca caminan solos y los mineros ya no bajan del segundo nivel.'],
 brisa:['Isla Brisa · el Sello del Viento','Isla Brisa parece un paraíso, pero el viento que la rodea es el aliento del sello. Cuando el aire se detiene, algo escucha.','Los tortugueros dicen que las tortugas ancianas lo saben todo y callan. Quizás protegen el sello a su manera.'],
 escarcha:['Aldea Escarcha · el Sello del Hielo','El hielo conserva todo, incluso lo que debía olvidarse. Bajo la aldea duerme un rey antiguo encadenado junto al sello: lo que Morgath quiere liberar.','Los ancianos cuentan que el invierno se hizo más largo desde la grieta. Cada año el frío baja un poco más al sur.'],
 ankra:['Ankrahmun · el Sello de las Arenas','Ankrahmun fue la capital de un imperio de faraones que quiso usar el sello para no morir. Falló, y su pueblo se quedó a medio camino entre la vida y la muerte.','Las momias no atacan por maldad: obedecen una orden que nadie recuerda. Quien rompa la orden, libera al sello.'],
 khet:['Oasis de Khet · el Sello del Agua','El oasis existe porque el sello filtra agua pura desde las profundidades. Por eso hasta los enemigos del desierto respetan Khet.','Los genios dicen que si el sello se rompe, el agua se vuelve veneno y el desierto avanza sobre todo el mundo.'],
 darashia:['Darashia · el Sello del Fuego','La última ciudad del desierto cuida el sello más caliente, donde los efrit hacen sus pactos. Los magos de Darashia estudian el Vacío y pagan bien al que les trae pruebas.','Uno de ellos descubrió que los diez sellos son en realidad uno solo, partido en diez. Y que la grieta de Morgath busca juntarlos.']};
const LORE_ORDER=['ciudad','bosque','pantano','palma','montana','brisa','escarcha','ankra','khet','darashia'];
function loreCity(npc){if(npc==='Garrus · Guardia'||npc==='Lirael · Taberna')return 'ciudad';if(typeof CAP_NPCS==='undefined')return null;return Object.keys(CAP_NPCS).find(c=>CAP_NPCS[c][2]===npc)||null}
function loreHTML(npc){const c=loreCity(npc),L=LORE[c];if(!L)return '';const done=QUESTS.filter(q=>q.id.indexOf('crn')===0&&hero.q[q.id]&&hero.q[q.id].s==='d').length,tot=QUESTS.filter(q=>q.id.indexOf('crn')===0).length;
  return '<h4>📖 '+L[0]+'</h4><div class="note">'+L[1]+'</div><div class="note">'+L[2]+'</div><div class="note" style="opacity:.8">📜 Crónicas del Vacío: '+done+' / '+tot+' capítulos. La cadena empieza con el Guardia Garrus en la capital y recorre las demás ciudades.</div>'}
(()=>{const stops=LORE_ORDER.map(cid=>({cid,cd:CITY_DEFS.find(d=>d.id===cid),R:REGIONES['w_'+cid],g:cid==='ciudad'?'Garrus · Guardia':(CAP_NPCS[cid]||[])[2]})).filter(x=>x.cd&&x.R&&x.g);
 const rw=(lv,f,x)=>Object.assign({xp:Math.round(f*xpNeed(lv)/100)*100,gold:Math.round(lv*lv*3/50)*50,items:{hp2:3,mp2:3}},x||{});
 stops.forEach((st,i)=>{const M=st.R.mobs.map(m=>m[0]),nm=k=>(MOBS[M[k]]||{}).n||M[k],nx=stops[i+1],last=!nx,L=LORE[st.cid];
  const o=[{t:'kill',id:M[0],n:8}].concat(M[1]?[{t:'kill',id:M[1],n:6}]:[]);
  const to=nx?'Cuando termines, lleva mi carta a '+nx.g.split(' · ')[0]+', en '+nx.cd.name+'.':'Con esto el último sello queda a salvo. Gracias, héroe.';
  QUESTS.push({id:'crn'+(i+1),g:st.g,n:'Crónicas · '+L[0].split(' · ')[1],lv:Math.max(3,st.R.lv[0]),pre:i?'crn'+i:null,story:1,o,r:rw(Math.max(3,st.R.lv[0]),.16),say:L[1].split('.')[0]+'. Refuerza el sello: mata 8 '+nm(0)+(M[1]?' y 6 '+nm(1):'')+' de '+st.R.place+'. '+to})});
 const lt=stops[stops.length-1];if(lt){const M=lt.R.mobs.map(m=>m[0]),lv=Math.max(30,lt.R.lv[0]+4),tg=Math.max(1,Math.min(9,Math.round((lv+6)/9)));
  QUESTS.push({id:'crn'+(stops.length+1),g:'Garrus · Guardia',n:'Crónicas · El décimo sello',lv,pre:'crn'+stops.length,story:1,o:[{t:'kill',id:M[M.length-1],n:15}],r:rw(lv,.6,{gear:[gid('weapon',tg)]}),say:'Nueve sellos reforzados. Falta el décimo: el que Morgath quiere para sí. Reúne tus fuerzas, aplasta a '+((MOBS[M[M.length-1]]||{}).n||'el jefe de la región')+' 15 veces y todo el reino sabrá que fuiste tú.'})}})();
/* ---------- Cámara de los Sellos: zona sellada que se abre con las Crónicas (crn11); 3 misiones con premios de equipo y cosméticos ---------- */
MOB_DROPS.guardian_sello=[['cristal',.9],['mena_hierro',.6]];
(()=>{const rw=(lv,f,x)=>Object.assign({xp:Math.round(f*xpNeed(lv)/100)*100,gold:Math.round(lv*lv*3/50)*50,items:{hp3:4,mp3:4}},x||{});
 const g=(sl,lv)=>gid(sl,Math.max(1,Math.min(9,Math.round((lv+6)/9))));
 QUESTS.push({id:'sel1',g:'Garrus · Guardia',n:'La Cámara de los Sellos',lv:34,pre:'crn11',story:1,o:[{t:'kill',id:'esqueleto',n:20}],r:rw(34,.3,{cos:'aura_sellos',relic:['sello_ring']}),say:'Los nueve sellos aguantan, pero el décimo está bajo mi ciudad. Terminaste las Crónicas, así que la entrada de la Cámara (al este del templo) ya se abrió para ti. Limpia a 20 esqueletos de sus pasillos.'});
 QUESTS.push({id:'sel2',g:'Garrus · Guardia',n:'Los Guardianes corrompidos',lv:38,pre:'sel1',story:1,o:[{t:'kill',id:'cultista',n:20},{t:'kill',id:'ghoul',n:15}],r:rw(38,.35,{cos:'tr_cronista',gear:[g('chest',38)]}),say:'Los cultistas de Morgath y los ghouls custodian el sello como si fuera suyo. Mata a 20 cultistas y 15 ghouls en la Cámara.'});
 QUESTS.push({id:'sel3',g:'Garrus · Guardia',n:'El Décimo Sello',lv:42,pre:'sel2',story:1,o:[{t:'kill',id:'guardian_sello',n:1}],r:rw(42,.6,{cos:'nm_cronista',soul:1,relic:['sello_w','sello_shield']}),say:'Al fondo espera el Guardián del Décimo Sello, corrompido por la grieta. Derrótalo y el sello quedará a salvo. Serás recordado como Guardián de los Sellos.'})})();
/* reliquias de ciudad y armas únicas de nivel alto, como premio extra de misiones ya existentes */
['ciudad','bosque','pantano','palma','montana','brisa','escarcha','ankra','khet','darashia'].forEach(c=>{const q=QUESTS.find(x=>x.id==='prof_'+c+'3');if(q)(q.r.relic=q.r.relic||[]).push('c_'+c)});
{const a=QUESTS.find(x=>x.id==='grieta5'),b=QUESTS.find(x=>x.id==='abis12');if(a)(a.r.relic=a.r.relic||[]).push('grieta_w');if(b)(b.r.relic=b.r.relic||[]).push('abismo_w')}
{const a=QUESTS.find(x=>x.id==='abis4'),b=QUESTS.find(x=>x.id==='abis19');if(a)(a.r.relic=a.r.relic||[]).push('tormenta_w');if(b)(b.r.relic=b.r.relic||[]).push('primigenio_w')}
/* ---------- misiones de las islas (3 por isla, en cadena; las da el guía del puerto) ---------- */
(()=>{const I=(id,g,n,lv,pre,o,say,x)=>QUESTS.push({id,g,n,lv,pre,isla:1,o,r:Object.assign({xp:Math.round(.22*xpNeed(lv)/100)*100,gold:Math.round(lv*lv*2.4/50)*50},x||{}),say});
 I('hie1q','Cazadora Ingrid','Lobos del hambre',30,null,[{t:'kill',id:'lobo_artico',n:10}],'Los lobos árticos bajaron de la Taiga Helada (la parte de nieve al norte del puerto) y ya no le temen a nadie. Cázame 10; sus pieles se venden bien.',{items:{hp3:3}});
 I('hie2q','Cazadora Ingrid','Susurros en el glaciar',33,'hie1q',[{t:'kill',id:'espectro_escarcha',n:8},{t:'kill',id:'yeti_ventisca',n:4},{t:'have',id:'esquirla_hielo',n:8}],'Algo despertó en el Glaciar Cristalino, al norte: espectros de escarcha y yetis cada vez más bravos. Elimina a 8 espectros y 4 yetis, y tráeme 8 esquirlas de hielo (las sueltan los yetis y los colosos de cristal).',{items:{hp3:3,mp3:3}});
 I('hie3q','Cazadora Ingrid','La Reina de la Ventisca',38,'hie2q',[{t:'kill',id:'reina_ventisca',n:1}],'Bajo el templo helado, en la Cripta de la Ventisca (entrada en el glaciar, cerca del altar), una reina antigua duerme encadenada: Morgath la usó para congelar el mar. Llega al Trono, en el segundo piso, y rompe esas cadenas.',{gold:6000,items:{hp4:3,mp4:3},gear:[gid('chest',4)]});
 I('vol1q','Vigía Cenizo','Fuego en las laderas',36,null,[{t:'kill',id:'salamandra_ceniza',n:10}],'Las salamandras de ceniza salen de las Laderas de Ceniza, al norte del puerto, y queman las barcas. Mata 10 antes de que lleguen al muelle.',{items:{hp3:3}});
 I('vol2q','Vigía Cenizo','El pulso del volcán',40,'vol1q',[{t:'kill',id:'diablillo_fuego',n:8},{t:'kill',id:'elemental_magma',n:4},{t:'have',id:'brasa',n:10}],'En el Cráter del Volcán, junto a la forja, los diablillos avivan el fuego y los elementales de magma lo protegen. Mata a 8 diablillos y 4 elementales, y tráeme 10 brasas (las sueltan salamandras, diablillos y elementales).',{items:{hp3:3,mp3:3}});
 I('vol3q','Vigía Cenizo','El Coloso de Lava',44,'vol2q',[{t:'kill',id:'coloso_lava',n:1}],'La forja se alimenta de un Coloso de Lava que duerme bajo el cráter. Entra a las Cámaras de Obsidiana (la entrada está en el cráter, al oeste de la forja), baja al Corazón del Volcán y apágalo antes de que explote.',{gold:8000,items:{hp4:3,mp4:3},gear:[gid('legs',5)]});
 I('pir1q','Contramaestre Bruno','Cangrejos del tamaño de botes',34,null,[{t:'kill',id:'cangrejo_gigante',n:10},{t:'have',id:'pinza',n:6}],'Los cangrejos gigantes rondan los Islotes Piratas (cruza los puentes de madera hacia el este u oeste). Mata 10 y tráeme 6 pinzas: las suelta cada cangrejo.',{items:{hp3:3}});
 I('pir2q','Contramaestre Bruno','Sirenas y contrabandistas',38,'pir1q',[{t:'kill',id:'sirena_maldita',n:6},{t:'kill',id:'contrabandista',n:6},{t:'kill',id:'pirata_esqueleto',n:6}],'Las sirenas malditas atraen a los barcos y los contrabandistas se quedan con el botín; en la Isla Calavera, al norte, los piratas esqueleto no dejan de levantarse. Elimina a 6 de cada uno.',{items:{hp3:3,mp3:3}});
 I('pir3q','Contramaestre Bruno','Barbaverde el Condenado',42,'pir2q',[{t:'kill',id:'barbaverde',n:1}],'Barbaverde hundió su propio barco con tal de no compartir el tesoro, y ahora no puede morir. La Bodega del Naufragio se abre en la Isla Calavera, al este del altar: baja al segundo piso y termina su maldición.',{gold:7000,items:{hp4:3,mp4:3},gear:[gid('head',4)]});
 /* secundarias: pesca y encargos de los NPC de historia */
 I('hie4q','Anciano Skarn','Pesca para el invierno',30,null,[{t:'have',id:'pez_trucha_glaciar',n:8}],'Mi nieta no quiere comer otra cosa que trucha de glaciar. Ulla, la pescadora del puerto, te enseña: habla con ella, lanza la caña y trae 8 truchas de glaciar (solo pican en esta isla).',{items:{hp3:2}});
 I('hie5q','Anciano Skarn','El relicario de Isolde',34,'hie4q',[{t:'have',id:'esquirla_hielo',n:10},{t:'kill',id:'oso_escarcha',n:5}],'Quiero rehacer el relicario de la reina. Necesito 10 esquirlas de hielo (las sueltan los yetis y los colosos de cristal del glaciar) y que ahuyentes 5 osos de escarcha de la Taiga Helada.',{gold:4000,items:{hp3:3,mp3:3}});
 I('vol4q','Herrera Brasa','Cena para la forja',36,null,[{t:'have',id:'pez_magma',n:6}],'Los herreros comemos pescado de magma antes del turno. Brasco, el pescador del puerto, te presta la caña: trae 6 peces de magma (solo pican en esta isla).',{items:{hp3:2}});
 I('vol5q','Herrera Brasa','Hierro para la tumba del abuelo',40,'vol4q',[{t:'have',id:'mena_hierro',n:8},{t:'have',id:'brasa',n:8}],'Quiero forjar la lápida de mi abuelo. Necesito 8 menas de hierro (las sueltan los gólems de obsidiana) y 8 brasas (salamandras, diablillos y elementales).',{gold:5000,items:{hp3:3,mp3:3}});
 I('pir4q','Marinero Tuerto','Ron y pescado',34,null,[{t:'have',id:'pez_atun_pirata',n:6}],'Un marinero sin atún no sirve. Rufo, el pescador del puerto, te enseña: trae 6 atunes piratas (solo pican en estas aguas).',{items:{hp3:2}});
 I('pir5q','Marinero Tuerto','Huesos para la bodega',38,'pir4q',[{t:'have',id:'hueso',n:12},{t:'have',id:'alga',n:6}],'Quiero enterrar a mis compañeros como se debe. Trae 12 huesos (los sueltan los piratas esqueleto de las islas) y 6 algas (las sueltan las sirenas malditas).',{gold:4500,items:{hp3:3,mp3:3}});
 /* cacerías de grupo: jefes mundiales (3-5 jugadores) */
 I('hie6q','Cazadora Ingrid','Cacería: el Yeti Alfa',40,'hie3q',[{t:'kill',id:'yeti_alfa',n:1}],'El Yeti Alfa, Rey de la Taiga, vaga por el glaciar al norte. Nadie lo mata solo: llama a 3 o 4 aliados (toca 👥 y crea un grupo) y vayan juntos. Reaparece cada 10 minutos.',{gold:12000,items:{hp5:3,mp5:3}});
 I('vol6q','Vigía Cenizo','Cacería: el Titán de Ceniza',46,'vol3q',[{t:'kill',id:'titan_ceniza',n:1}],'Un Titán de Ceniza camina por el cráter cada vez que el volcán se agita. Es de grupo: lleva 3 o 4 aliados (👥 Crear grupo) y no se separen. Reaparece cada 10 minutos.',{gold:14000,items:{hp5:3,mp5:3}});
 I('pir6q','Contramaestre Bruno','Cacería: el Rey Cangrejo',42,'pir3q',[{t:'kill',id:'cangrejo_rey',n:1}],'El Rey Cangrejo Abisal sale a la Isla Calavera de vez en cuando y se lleva puentes enteros. Es de grupo: reúne 3 o 4 aliados (👥 Crear grupo). Reaparece cada 10 minutos.',{gold:13000,items:{hp5:3,mp5:3}})})();
/* Barquero: viaja entre mapas. Cada mapa nuevo se registra aquí y su puerto lleva al mismo Capitán Ragnar (volver = pagar otra vez) */
const FERRY={
  /* cada mapa nuevo = una línea aquí (+ su Level en world.js con arr.ferry y el mismo Capitán Ragnar en su puerto). lv = nivel mínimo para zarpar a él */
  maps:[{id:'pt_pantano',n:'Puerto Cieno',lvl:'sur',lv:1,info:'Pantano · continente',port:'pantano'},
        {id:'pt_escarcha',n:'Aldea Escarcha',lvl:'sur',lv:1,info:'Nieve · norte',port:'escarcha'},
        {id:'pt_ankra',n:'Ankrahmun',lvl:'sur',lv:1,info:'Desierto · Darama',port:'ankra'},
        {id:'pt_darashia',n:'Darashia',lvl:'sur',lv:1,info:'Desierto · sur de Darama',port:'darashia'},
        {id:'pt_palma',n:'Puerto Palma',lvl:'sur',lv:1,info:'Isla suroeste',port:'palma'},
        {id:'pt_brisa',n:'Isla Brisa',lvl:'sur',lv:1,info:'Isla sureste',port:'brisa'},
        {id:'esmeralda',n:'Isla Esmeralda',lvl:'esm1',lv:22,info:'Selva y ruinas · Nv 22-36'},
        {id:'hielo',n:'Isla de Hielo',lvl:'hie1',lv:30,info:'Taiga y glaciar · Nv 30-42'},
        {id:'piratas',n:'Archipiélago Pirata',lvl:'pir1',lv:34,info:'Islotes y puentes · Nv 34-46'},
        {id:'volcan',n:'Isla Volcánica',lvl:'vol1',lv:36,info:'Ceniza y lava · Nv 36-48'}],
  get here(){if(!LV)return null;if(LV.id==='sur'){let b=null,bd=1e18;FERRY.maps.forEach(m=>{const p=m.port&&LV.ports&&LV.ports[m.port];if(p){const d=(p.x-hero.x)**2+(p.y-hero.y)**2;if(d<bd){bd=d;b=m}}});return b?b.id:null}
    const m=FERRY.maps.find(x=>x.lvl===LV.id);return m?m.id:null},
  ok(m){return !m.port||!!(LEVELS.sur&&LEVELS.sur.ports&&LEVELS.sur.ports[m.port])},
  price:lv=>Math.max(50,Math.round((40+lv*16)/10)*10),
  fare(a,b){if(a.port&&b.port){const P=LEVELS.sur.ports,pa=P[a.port],pb=P[b.port];if(pa&&pb)return Math.max(30,Math.round((20+Math.hypot(pa.x-pb.x,pa.y-pb.y)/TS*.5)/10)*10)}
    return FERRY.price(Math.max(a.lv,b.lv))},               /* ida y vuelta cuestan igual: manda el mapa más difícil de los dos */
  go(id){const m=FERRY.maps.find(x=>x.id===id),L=m&&LEVELS[m.lvl],sp=m&&m.port?(L.ports&&L.ports[m.port]):(L&&L.arr.ferry);if(!sp)return false;
    goTo(m.lvl,sp.x,sp.y);setTimeout(saveGame,1400);return true}
};
const NPC_INFO={
 'Capitán Ragnar · Barco':{role:'ferry',say:'El barco lleva a otros mundos. Cada viaje se paga; para volver, otra vez.'},
 'Mirela · Alquimista':{role:'shop',say:'Pociones para el valiente. Tu maná se regenera muy despacio… por eso las vendo.'},
 'Maestro Kael · Entrenador':{role:'trainer',say:'El que entrena hoy sobrevive mañana. Cada nivel te hace un poco más fuerte, y esa fuerza no se pierde al morir.'},
 'Teo · Pescador':{role:'fish',say:'Aquí junto al Lago hay peces para quien tenga paciencia. Lanza la caña y no te distraigas cuando pique.'},
 'Padre Elián · Templo':{role:'temple',say:'Que la luz te guíe, viajero. Aquí puedes hacerte residente: si caes, despertarás en este templo.'},
 'Hermana Selene · Templo':{role:'temple',say:'El frío no perdona a los descuidados. Ata tu alma a Escarcha y volverás aquí si caes.'},
 'Sacerdote Khepri · Templo':{role:'temple',say:'Las arenas guardan a los suyos. Hazte residente de Ankrahmun y despertarás entre sus tumbas.'},
 'Sacerdote Anhur · Templo':{role:'temple',say:'El desierto guarda a los suyos. Ata tu alma al Oasis y despertarás bajo mi techo.'},
 'Brisa · Inmobiliaria':{role:'house',say:'¿Cansado de cargar con todo? Alquila una casa en la ciudad y guarda tus cosas a salvo en su baúl.'},
 'Ruth · Inmobiliaria':{role:'house',say:'Casas con jardín en la Aldea Escarcha: baratas, tranquilas y con baúl propio.'},
 'Zaid · Inmobiliario':{role:'house',say:'Casas frescas en el Oasis de Khet, a buen precio. Con baúl para tus tesoros.'},
 'Tesorero Aldric':{role:'bank',say:'El oro en mi banco está a salvo: si mueres, solo pierdes el que llevas encima. Y en el depot guardo tus materiales.'},
 'Tesorera Wyn':{role:'bank',say:'Banco y depot de la Aldea Escarcha. Tu oro es el mismo en todas las ciudades; el depot, no.'},
 'Tesorero Hakim':{role:'bank',say:'Banco y depot de Ankrahmun. Tu oro está a salvo entre las tumbas.'},
 'Tesorero Durgan':{role:'bank',say:'Entre roca y fuego, tu oro duerme en la montaña.'},
 'Brunhilda · Inmobiliaria':{role:'house',say:'Casas talladas en la roca de Kar-Dun: seguras y con baúl.'},
 'Sacerdote Thrain · Templo':{role:'temple',say:'La piedra no olvida. Ata tu alma a Kar-Dun y volverás bajo esta montaña si caes.'},
 'Tesorero Jamal':{role:'bank',say:'Banco y depot de Darashia, bajo el sol del desierto.'},
 'Samira · Inmobiliaria':{role:'house',say:'Casas frescas de adobe en Darashia, con baúl.'},
 'Sacerdote Rashid · Templo':{role:'temple',say:'Las dunas guardan secretos. Hazte residente de Darashia y despertarás aquí.'},
 'Tesorera Nalani':{role:'bank',say:'Banco y depot de Puerto Palma, junto a las olas.'},
 'Lani · Inmobiliaria':{role:'house',say:'Casas de palma frente al mar en Puerto Palma, con baúl.'},
 'Sacerdotisa Moana · Templo':{role:'temple',say:'El mar da y quita. Ata tu alma a Puerto Palma y volverás a esta orilla si caes.'},
 'Tesorero Marino':{role:'bank',say:'Banco y depot de Isla Brisa, con brisa y calma.'},
 'Brisa Mar · Inmobiliaria':{role:'house',say:'Casas ligeras en Isla Brisa, con baúl.'},
 'Sacerdote Coral · Templo':{role:'temple',say:'La brisa te guía. Hazte residente de Isla Brisa y despertarás en este templo.'},
 'Tesorero Elarion':{role:'bank',say:'Banco y depot de Villa Fronda. Las raíces guardan tu oro mejor que cualquier cerradura.'},
 'Elia · Inmobiliaria':{role:'house',say:'Casas entre los árboles de Villa Fronda: frescas, silenciosas y con baúl.'},
 'Sacerdote Faelan · Templo':{role:'temple',say:'El bosque recuerda a todos sus hijos. Ata tu alma a Villa Fronda y volverás aquí si caes.'},
 'Tesorera Mara':{role:'bank',say:'Banco y depot de Puerto Cieno. Entre la niebla del pantano, tu oro está a salvo.'},
 'Cora · Inmobiliaria':{role:'house',say:'Casas sobre el pantano en Puerto Cieno: húmedas, pero con baúl y buen precio.'},
 'Sacerdotisa Nerea · Templo':{role:'temple',say:'La niebla oculta muchas cosas, viajero. Hazte residente de Puerto Cieno y despertarás aquí si caes.'},
 'Nefer · Inmobiliaria':{role:'house',say:'Casas de arena en Ankrahmun, frescas y con baúl.'},
 'Tesorero Amun':{role:'bank',say:'Banco y depot del Oasis. Guarda aquí lo que no quieras perder en el desierto.'},
 'Brokk · Herrero':{role:'smith',say:'Reparo, forjo y vendo. Tu equipo se desgasta con cada golpe; no lo descuides.'},
 'Lirael · Taberna':{role:'quest',say:'¿Una bebida? Primero el trabajo. Los clientes están nerviosos. Y entre nosotros… dicen que un viejo en lo profundo del Bosque Antiguo, al oeste, cría lobos blancos.'},
 'Reina Aurelia · Palacio':{role:'quest',say:'Bienvenido a mi ciudad, viajero. Aquí tendrás tu hogar; ahí fuera, el mundo es tuyo para conquistarlo.'},
 'Garrus · Guardia':{role:'quest',say:'Dentro de la ciudad nadie puede atacarte, y tú tampoco a nadie. Fuera, cada quien se cuida.'},
 'Ulla · Pescadora':{role:'fish',say:'En el hielo se pesca esperando, y la espera es la mitad del oficio. Las truchas de glaciar y los peces cristal solo pican aquí.'},
 'Brasco · Pescador':{role:'fish',say:'Sí, se pesca en el agua que hierve junto a la costa. Peces de magma y anguilas de lava: solo en esta isla.'},
 'Rufo · Pescador':{role:'fish',say:'Atún pirata y langosta roja, solo en estas aguas. Lanza la caña y no mires atrás: los esqueletos odian que se pesque.'},
 'Anciano Skarn':{role:'quest',say:'Un anciano recuerda lo que el hielo ya olvidó.'},
 'Herrera Brasa':{role:'quest',say:'El volcán no perdona, pero la forja es honesta.'},
 'Marinero Tuerto':{role:'quest',say:'Ya he visto morir a mucha gente, y a Barbaverde dos veces.'},
 'Cazadora Ingrid':{role:'quest',say:'El frío mata más que los lobos… y los lobos matan bastante. Tengo trabajo para quien no se congele.'},
 'Vigía Cenizo':{role:'quest',say:'El volcán lleva despierto tres noches. Si buscas trabajo, aquí sobra.'},
 'Contramaestre Bruno':{role:'quest',say:'Los puentes aguantan, los piratas no. Si te sobra valor, tengo encargos.'},
 'Gruk · Guardia':{role:'quest',say:'Vigilo la entrada oeste. Con calavera roja, los guardias te atacarán.'},
 'Vigía Dorian':{role:'quest',say:'Desde la torre se ve todo… incluso lo que no quisiera ver.'},
 'Lyra · Guardiana':{role:'shop',say:'Aldea Escarcha te da la bienvenida. Pociones y trueque para viajeros.'},
 'Anciano Ventisca':{role:'quest',say:'Shhh… no hables fuerte, los lobos se asustan. Pocos llegan hasta aquí.'},
 'Khet · Mercader':{role:'shop',say:'En el desierto todo tiene precio. Compro lo que traigas.'}
};
NPC_INFO['Maestro del Gremio']={role:'guild',say:'Cada vocación tiene sus poderes. Te muestro los tuyos y cuándo los desbloqueas: sube de nivel y los tendrás.'};NPC_ART['Maestro del Gremio']='guardia';
/* NPC propios por ciudad: mismos servicios, nombre y voz distintos */
if(typeof CAP_NPCS!=='undefined'){const SAY={'Alquimista':['Pociones frescas, hechas con lo que da esta tierra.',"Aquí el maná se paga con pociones. Y con comida."],'Herrero':['Acero local, buen precio. ¿Qué necesitas forjar?'],'Taberna':['Siéntate, viajero. Aquí se oyen las mejores historias de la región.']};
 Object.keys(CAP_NPCS).forEach(id=>{const c=CAP_NPCS[id],nm=(CITY_DEFS.find(d=>d.id===id)||{}).name||id;
  const a=c[0],h=c[1],t=c[2];
  NPC_INFO[a]=Object.assign({},NPC_INFO['Mirela · Alquimista'],{say:'Bienvenido a '+nm+'. '+SAY.Alquimista[id.length%2]});NPC_ART[a]='pociones';
  NPC_INFO[h]=Object.assign({},NPC_INFO['Brokk · Herrero'],{say:'Herrería de '+nm+'. '+SAY.Herrero[0]});NPC_ART[h]='herrero';
  NPC_INFO[t]={role:'quest',say:SAY.Taberna[0]+' (Taberna de '+nm+')'};NPC_ART[t]='mercader'})}

/* ---------- estado del héroe ---------- */
const SAVE_KEY='voidspire2_v1';
function ownsGear(id){return DEV||hero.own.has(id)}
function addItem(id,n){hero.items[id]=(hero.items[id]||0)+n;if(hero.items[id]<=0)delete hero.items[id];invDirty=true}
const itemCount=id=>hero.items[id]||0;
/* capacidad (peso): más con Caballero/Monje, menos con magos; con la mochila llena no recoges más */
const ITEM_W=id=>{const it=ITEM(id);return it&&it.w!=null?it.w:(POTS[id]?1.5:1)};
const CAP_G={knight:30,monk:25,paladin:25,druid:15,sorcerer:15};
const capMax=()=>Math.round(200+(CAP_G[VOC()]||20)*hero.lv);
function bagW(){let w=0;for(const id in hero.items)w+=hero.items[id]*ITEM_W(id);for(const sl in hero.eq){const t=hero.eq[sl];if(typeof t==='number'&&t>=0)w+=4+1.2*t}return Math.round(w)}
const canCarry=(id,n)=>bagW()+ITEM_W(id)*n<=capMax();
let _capT=0;const capWarn=()=>{if(T0-_capT>2){_capT=T0;toast('🎒 Mochila llena ('+bagW()+'/'+capMax()+'): vende o guarda cosas en el depot',2200)}};
let invDirty=false;
function durMult(){const ar=['head','chest','legs','boots','shield'].filter(s=>hero.eq[s]>0&&!STARTER(s+':'+hero.eq[s]));
  const avg=ar.length?ar.reduce((a,s)=>a+hero.dur[s],0)/ar.length:100,w=(hero.eq.weapon>0&&!STARTER('weapon:'+hero.eq.weapon))?hero.dur.weapon:100;
  return {def:1-.4*(1-avg/100),atk:1-.4*(1-w/100)}}
/* Afinado: +2.5% por nivel (máx. +10 = +25%); cuesta oro y no se pierde al morir ni al cambiar de pieza (va con la pieza) */
const REF_MAX=10,REF_PCT=.025;
const refLv=sl=>(hero.eq[sl]>0&&!STARTER(sl+':'+hero.eq[sl]))?((hero.ref||{})[sl+':'+hero.eq[sl]]||0):0;
const refCost=(sl,n)=>Math.round(gearBuy(sl+':'+hero.eq[sl])*.3*Math.pow(n+1,1.5));
function refBonus(){const ar=['head','chest','legs','boots','shield'].filter(sl=>hero.eq[sl]>0&&!STARTER(sl+':'+hero.eq[sl]));
  return {def:1+REF_PCT*(ar.length?ar.reduce((a,sl)=>a+refLv(sl),0)/5:0),atk:1+REF_PCT*refLv('weapon')}}
/* Entrenador: sube vida, maná, ataque o defensa pagando oro. +1.5% por nivel, hasta 15 niveles (+22.5%). Se queda aunque mueras. */
const TRAIN_MAX=15,TRAIN_PCT=.015,TRAIN_STATS={hp:['❤️','Vida'],mp:['🔷','Maná'],atk:['⚔️','Ataque'],def:['🛡️','Defensa']};
const trainLv=k=>((hero.train||{})[k])|0;
const trainCost=n=>Math.round(2500*Math.pow(n+1,1.6)/50)*50;
const trainReq=n=>8+4*n;
function trainB(){const o={};for(const k in TRAIN_STATS)o[k]=1+TRAIN_PCT*trainLv(k);return o}
function recalcStats(full){
  const s=eqStats(hero.eq),dm=durMult(),rb=relicB(hero.eq);
  const rs=raceSt(),rf=refBonus();const tb=trainB();hero.def=Math.round((s.def*dm.def*rf.def+hero.lv*.2)*rs.def*tb.def*(1+rb.def));hero.atk=Math.round((s.atk*dm.atk*rf.atk+hero.lv*.3)*rs.atk*tb.atk*(1+rb.atk));hero.set=s.full;
  const RG=(VOCS[VOC()]||{}).gain||[5,6];hero.mhp=Math.round((110+RG[0]*hero.lv)*rs.hp*tb.hp*(1+rb.hp));hero.mmp=Math.round((40+RG[1]*hero.lv)*rs.mp*tb.mp*(1+rb.mp));
  if(full){hero.hp=hero.mhp;hero.mp=hero.mmp}else{hero.hp=Math.min(hero.hp,hero.mhp);hero.mp=Math.min(hero.mp,hero.mmp)}}
let _durSig='';
function wearGear(kind,n){
  if(kind==='atk'){if(hero.eq.weapon>0&&!STARTER('weapon:'+hero.eq.weapon))hero.dur.weapon=Math.max(0,hero.dur.weapon-n)}
  else{const ar=['head','chest','legs','boots','shield'].filter(s=>hero.eq[s]>0&&!STARTER(s+':'+hero.eq[s]));if(ar.length){const s=ar[(Math.random()*ar.length)|0];hero.dur[s]=Math.max(0,hero.dur[s]-n)}}
  const sig=Object.keys(hero.dur).map(k=>Math.floor(hero.dur[k]/5)).join('.');if(sig!==_durSig){_durSig=sig;recalcStats(false);ui()}}
const xpMult=mlv=>{const d=hero.lv-mlv;return d>6?Math.max(.1,1-(d-6)*.07):(d<-5?Math.min(1.35,1+(-d-5)*.03):1)};
const LV_NOTES={8:'Ya puedes equipar el Set de Cuero (herrería).',15:'Ya puedes equipar el Set de Bronce. Desde ahora puedes combatir con otros jugadores fuera de las zonas seguras (calaveras).',20:'Ya puedes usar pociones medianas.',24:'Ya puedes equipar el Set de Hierro.',34:'Ya puedes equipar el Set de Acero.',45:'Pociones grandes y Set del Vacío.',58:'Ya puedes equipar el Set de Sombra.',70:'Pociones enormes y Set del Dragón.',85:'Ya puedes equipar el Set del Abismo.',90:'Pociones supremas.',100:'Set del Titán.'};
const tierNote=lv=>{const t=SETS.findIndex((s,i)=>i>=10&&s.req===lv);return t>0?'Ya puedes equipar el '+SETS[t].n+' (herrería).':''};
function addXp(n){
  const lv0=hero.lv;hero.xp+=n;let up=0;
  while(hero.lv<MAXLV&&hero.xp>=xpNeed(hero.lv)){hero.xp-=xpNeed(hero.lv);hero.lv++;up++}
  if(hero.lv>=MAXLV)hero.xp=Math.min(hero.xp,xpNeed(MAXLV)-1);
  if(up){recalcStats(true);ui();rings.push({x:hero.x,y:hero.y,r:10,mr:240,t:0,c:'#ffe38a',w:8});
    for(let i=0;i<26;i++)parts.push({x:hero.x+rnd(-20,20),y:hero.y-rnd(0,50),vx:rnd(-60,60),vy:-rnd(60,160),l:rnd(.8,1.5),c:'#ffe38a',s:4,g:-30,add:1});
    const ns=kitOf(hero.race).filter(s=>s.lv>lv0&&s.lv<=hero.lv&&!s.q);if(ns.length&&lv0>=1&&!(lv0===1&&hero.lv===1)){hero.newSk=true;if(typeof paintHot==='function')paintHot()}
    toast('⭐ ¡NIVEL '+hero.lv+'! Vida y maná al máximo.'+((LV_NOTES[hero.lv]||tierNote(hero.lv))?' '+(LV_NOTES[hero.lv]||tierNote(hero.lv)):'')+(ns.length?'<br>🆕 Habilidad: '+ns.map(s=>s.ic+' '+s.n).join(', ')+' — colócala en 🛡️ Equipo → Habilidades':''),ns.length?6000:3600);saveGame()}}

/* ---------- pociones ---------- */
function usePotion(kind){
  if(hero.hp<=0||hero.potCd>0)return false;
  const list=Object.keys(POTS).filter(k=>POTS[k].k===kind&&POTS[k].req<=hero.lv&&itemCount(k)>0).sort((a,b)=>POTS[a].v-POTS[b].v);
  if(!list.length){toast(kind==='hp'?'No tienes pociones de vida. Cómpralas en la Alquimia.':'No tienes pociones de maná. Cómpralas en la Alquimia.',1500);return false}
  const miss=kind==='hp'?hero.mhp-hero.hp:hero.mmp-hero.mp;
  if(miss<1){toast(kind==='hp'?'Tu vida ya está llena':'Tu maná ya está lleno',800);return false}
  const pick=list.find(k=>POTS[k].v>=miss)||list[list.length-1],P=POTS[pick];
  addItem(pick,-1);hero.potCd=1;
  if(kind==='hp'){const a=Math.min(P.v,hero.mhp-hero.hp);hero.hp+=a;floaters.push({x:hero.x,y:hero.y-90,t:0,txt:'+'+Math.round(a),c:'#7dffb0'})}
  else{const a=Math.min(P.v,hero.mmp-hero.mp);hero.mp+=a;floaters.push({x:hero.x,y:hero.y-90,t:0,txt:'+'+Math.round(a)+' maná',c:'#7fb8ff'})}
  for(let i=0;i<10;i++)parts.push({x:hero.x+rnd(-14,14),y:hero.y-rnd(0,40),vx:rnd(-15,15),vy:-rnd(40,90),l:.8,c:kind==='hp'?'#ff8a8a':'#7fb8ff',s:3,g:-20,add:1});
  return true}
const potTotal=kind=>Object.keys(POTS).filter(k=>POTS[k].k===kind).reduce((a,k)=>a+itemCount(k),0);

/* ---------- botín ---------- */
const pickups=[];
function putPickup(L,x,y,kind,id,n){pickups.push({lvl:L.id,x,y,kind,id,n,t:0,ph:Math.random()*6})}
function bossTier(lv){let t=1;for(let i=1;i<SETS.length;i++)if(SETS[i].req<=lv+2)t=i;return t}
function mobGearTier(lv){const c=[];for(let i=1;i<SETS.length;i++)if(SETS[i].req<=lv&&SETS[i].req>=lv-18)c.push(i);return c.length?c[(Math.random()*c.length)|0]:0}
function dropLoot(b,m,S){
  const L=b.homeL,x=b.x,y=b.y,lv=b.lv,boss=!!m.boss,at=()=>({x:x+rnd(-36,36),y:y+rnd(-12,24)});
  const items=[];
  const put=(k,id,n,rare)=>{if(m.pl){const p=at();putPickup(L,p.x,p.y,k,id,n)}else items.push({k,id,n,rare:rare?1:0})};
  if(m.pl){put('gold',null,Math.round((20+lv*8)*rnd(.6,1.4)));return}
  put("gold",null,Math.max(1,Math.round((3+lv*1.6)*2.6*(.6+.4*m.xp)*rnd(.6,1.4)*(boss?12:1))));
  (MOB_DROPS[m.id]||[]).forEach(d=>{if(Math.random()<d[1]*(boss?1.6:1))put('mat',d[0],1+(Math.random()<.25?1:0))});
  if(Math.random()<(boss?.9:.07)){const k=Math.random()<.5?'hp':'mp',t=lv<20?1:lv<45?2:lv<70?3:lv<90?4:lv<110?5:lv<160?6:lv<220?7:lv<270?8:9;put('pot',k+t,boss?2:1)}
  if(boss){put('mat','esencia_vacio',1+(Math.random()<.5?1:0));put('mat','corazon',1);const tb=bossTier(lv);put('gear',gid(ALLSLOTS[(Math.random()*8)|0],tb),1);if(m.wb){put('gear',gid(ALLSLOTS[(Math.random()*8)|0],tb),1);put('gear',gid(ALLSLOTS[(Math.random()*8)|0],tb),1);put('mat','esencia_vacio',2);put('mat','corazon',1)}if(Math.random()<.35)put('gear',gid(ALLSLOTS[(Math.random()*8)|0],tb),1)}
  else if(Math.random()<.02){const tg=mobGearTier(lv);if(tg)put('gear',gid(ALLSLOTS[(Math.random()*8)|0],tg),1)}
  /* drop RARO de jefes y eventos: poca probabilidad, equipo 2 niveles de set por encima */
  {const R=WBRARE[m.id];if(R&&boss){if(!hero.mounts.includes(R.mount)&&Math.random()<.03)put('mount',R.mount,1,1);if(!(hero.comps||[]).includes(R.pet)&&Math.random()<.05)put('pet',R.pet,1,1)}}
  {const RD=boss&&RELIC_DROP[m.id];if(RD&&Math.random()<RD[1])put('gear',relicIdOf(RD[0]),1,1)}
  if(boss&&Math.random()<(m.wb?.08:.04)){const tr=Math.min(SETS.length-1,bossTier(lv)+2);put('gear',gid(ALLSLOTS[(Math.random()*8)|0],tr),1,1)}
  if(items.length)putCorpse(L,x,y,items,boss,m,S)}
/* ---------- cadáveres: hay que lootear (E / botón 💀) ---------- */
const corpses=[];
function putCorpse(L,x,y,items,boss,m,S){let n=0;for(let i=corpses.length-1;i>=0;i--)if(corpses[i].lvl===L.id&&++n>40)corpses.splice(i,1);
  const c={lvl:L.id,x,y,items,t:0,boss:!!boss,ph:Math.random()*6,n:m.n,rare:items.some(i=>i.rare)};if(typeof SHM!=='undefined')SHM.tagCorpse(c,S);corpses.push(c);
  if(items.some(i=>i.k==='mount'||i.k==='pet')){c.fxR=1;if(Math.hypot(x-hero.x,y-hero.y)<1100){rareFx('rare',x,y);toast('🐾 ¡'+m.n+' soltó una RAREZA! Lootea el cadáver',5000)}}}
function nearestCorpse(R){let b=null,bd=R||110;for(const c of corpses){if(c.lvl!==LV.id)continue;const d=Math.hypot(c.x-hero.x,c.y-hero.y);if(d<bd){bd=d;b=c}}return b}
let lootC=null;
/* filtro de loot: materiales ignorados (🚫) no se toman con "Tomar todo" */
const LOOTIGN=(()=>{try{return new Set(JSON.parse(localStorage.getItem('vs_lootign')||'[]'))}catch(e){return new Set()}})();
function saveLootIgn(){try{localStorage.setItem('vs_lootign',JSON.stringify([...LOOTIGN]))}catch(e){}}
const isIgn=it=>it&&it.k==='mat'&&LOOTIGN.has(it.id);
function takeAllLoot(c){if(!c)return;if(c.m){for(let j=0;j<c.items.length;j++)if(!isIgn(c.items[j]))takeLoot(j)}
  else{for(let j=c.items.length-1;j>=0&&lootC===c;j--)if(c.items[j]&&!isIgn(c.items[j]))takeLoot(j)}
  if(lootC===c&&c.items&&c.items.length&&c.items.every(isIgn))renderLoot()}
function itemLine(it){if(it.k==='mount')return{ic:'🐾',t:'MONTURA: '+MOUNTS[it.id].n+' ⭐'};if(it.k==='pet')return{ic:'🐾',t:'MASCOTA: '+COMPANIONS[it.id].n+' ⭐'};if(it.k==='gold')return{ic:'<i class="cn"></i>',t:gp(it.n)+' de oro'};if(it.k==='gear'){let nm='Equipo';try{nm=gearName(it.id)}catch(e){}return{ic:'🛡️',t:nm+(it.rare?' ⭐ RARO':'')}}const I=ITEM(it.id);return{ic:I.ic,t:it.n+'× '+I.n}}
function renderLoot(){const p=$('#pLoot');if(!p||!lootC)return;
  p.innerHTML='<h3 style="margin:0 0 6px">💀 '+lootC.n+(lootC.prot&&Date.now()<lootC.prot&&lootC.own&&lootC.own!==(window.CLOUD&&CLOUD.uid&&CLOUD.uid())?' 🔒':'')+'<span class="x" data-a="x" style="float:right;cursor:pointer">×</span></h3>'+
   '<button class="btn" data-a="all" style="width:100%;margin:0 0 4px;padding:9px;border-color:#8ff0a8">✋ Tomar todo</button>'+
   lootC.items.map((it,i)=>{const l=itemLine(it),ig=isIgn(it);return '<div style="display:flex;gap:4px;align-items:stretch;margin:3px 0"><button class="btn" data-a="t'+i+'" style="'+(it.pend&&Date.now()-it.pend<3000||ig?'opacity:.45;':'')+'display:flex;flex:1;width:auto;min-width:0;gap:8px;align-items:center;justify-content:flex-start;margin:0;padding:8px 10px;text-align:left'+(it.rare?';border-color:#ffd24a;box-shadow:0 0 8px #ffd24a88':'')+'"><span style="font-size:18px">'+l.ic+'</span><span>'+l.t+(ig?' · ignorado':'')+'</span></button>'+(it.k==='mat'?'<button class="btn" data-a="i'+i+'" title="'+(ig?'Volver a tomarlo con Tomar todo':'Ignorar este material en Tomar todo')+'" style="margin:0;padding:0 11px;width:auto;flex:none">'+(ig?'↩':'🚫')+'</button>':'')+'</div>'}).join('')+
   ''}
function takeLoot(i){if(!lootC)return;const it=lootC.items[i];if(!it)return;
  if(lootC.m){if(!it.pend||Date.now()-it.pend>3000)SHM.take(lootC,it);return}
  if(typeof SHM!=='undefined'&&!SHM.canLoot(lootC)){toast('🔒 Ese cadáver todavía es de otro jugador ('+Math.ceil((lootC.prot-Date.now())/1000)+' s)',1600);return}
  if((it.k==='mat'||it.k==='pot')&&!canCarry(it.id,it.n)){capWarn();return}
  collectPickup({kind:it.k,id:it.id,n:it.n});if(lootC.bagRef)bagTake(lootC,it);if(it.rare)toast('⭐ ¡Drop raro! '+itemLine(it).t,4000);lootC.items.splice(i,1);if(!lootC.items.length){corpses.splice(corpses.indexOf(lootC),1);lootC=null;showPanel('#pLoot',false)}else renderLoot()}
function openLoot(c){if(lootC!==c)rareFx('bag',c.x,c.y,!/^Mochila/.test(c.n||''));lootC=c;if(!$('#pLoot')){const p=document.createElement('div');p.id='pLoot';p.className='panel card';p.style.cssText='position:fixed;left:50%;top:6px;right:auto;bottom:auto;transform:translateX(-50%);width:min(280px,86vw);height:auto;min-height:0;max-height:calc(100vh - 12px);overflow:auto;z-index:40;display:none';
    p.addEventListener('click',e=>{const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;if(k==='x'){showPanel('#pLoot',false);lootC=null}else if(k==='all'){takeAllLoot(lootC)}else if(k[0]==='i'){const it=lootC&&lootC.items[+k.slice(1)];if(it&&it.k==='mat'){LOOTIGN.has(it.id)?LOOTIGN.delete(it.id):LOOTIGN.add(it.id);saveLootIgn();renderLoot()}}else takeLoot(+k.slice(1))});document.body.appendChild(p)}
  renderLoot();showPanel('#pLoot',true)}
function lootNearest(){const c=nearestCorpse(120);if(!c)return false;if($('#pLoot')&&$('#pLoot').style.display==='block'&&lootC===c){takeAllLoot(c)}else openLoot(c);return true}
const ALLSLOTS=['head','chest','legs','boots','weapon','shield','ring','amulet'];
function giveGear(id,quiet){
  const g=gearOpt(id);
  if(hero.own.has(id)){const v=Math.round(gearBuy(id)*.1);hero.gold+=v;if(!quiet)toast('Ya tenías '+g.o.n+': vendido por '+gp(v)+' <i class="cn"></i>',1800);return false}
  hero.own.add(id);
  const cur=hero.eq[g.slot],curStarter=cur===0||STARTER(g.slot+':'+cur);
  let auto=false;if(curStarter&&hero.lv>=gearReq(id)&&relicOk(relicOf(g.slot,g.i))){hero.eq[g.slot]=g.i;auto=true;recalcStats(false);ui()}
  if(!quiet)toast('🛡️ ¡Equipo nuevo: '+g.o.n+'! '+(auto?'Se equipó solo.':'Nv '+gearReq(id)+' · míralo en 🛡️ Equipo'),3000);
  invDirty=true;return true}
/* ---------- rarezas y mochilas: sonido + destello ---------- */
function rareFx(kind,x,y,noFlash){
  try{
    if(typeof SND!=='undefined')SND.sfx(kind==='bag'?'bag':'rare');
    const px=x==null?hero.x:x,py=y==null?hero.y:y;
    if(typeof VFX!=='undefined'){
      if(kind==='bag'){VFX.burst(px,py-26,'#cfe8ff',.9);VFX.shock(px,py-8,70,'#bfe0ff',{cr:0})}
      else{VFX.burst(px,py-34,'#ffe066',2.2);VFX.shock(px,py-8,170,'#ffd24a',{cr:0});setTimeout(()=>{VFX.shock(px,py-8,120,'#fff3a8',{cr:0});VFX.burst(px,py-40,'#ffffff',1.4)},180)}}
    if(typeof parts!=='undefined')for(let k=0;k<(kind==='bag'?8:26);k++)parts.push({x:px,y:py-30,vx:rnd(-130,130),vy:rnd(-200,-30),l:kind==='bag'?.6:1.1,c:kind==='bag'?'#dfeaf2':(k%2?'#ffe066':'#ffffff'),s:3,g:260,add:1});
    if(!noFlash)screenFlash(kind==='bag'?'rgba(190,225,255,.22)':'rgba(255,224,102,.42)',kind==='bag'?260:700);
  }catch(e){}}
/* destello de pantalla (div fijo, se desvanece solo; no bloquea toques) */
function screenFlash(col,ms){try{let d=document.getElementById('oc-flash');
  if(!d){d=document.createElement('div');d.id='oc-flash';d.style.cssText='position:fixed;left:0;top:0;right:0;bottom:0;pointer-events:none;z-index:25;opacity:0';document.body.appendChild(d)}
  d.style.transition='none';d.style.background='radial-gradient(ellipse at center,'+col+' 0%,'+col.replace(/[\d.]+\)$/,'0)')+' 75%)';d.style.opacity='1';
  requestAnimationFrame(()=>requestAnimationFrame(()=>{d.style.transition='opacity '+ms+'ms ease-out';d.style.opacity='0'}))}catch(e){}}
function collectPickup(p){
  if(p.kind==='mount'){if(!hero.mounts.includes(p.id)){hero.mounts.push(p.id);syncMountBtn();rareFx('rare');toast('🐾 ¡NUEVA MONTURA: '+MOUNTS[p.id].n+'! Pulsa V para montar (si tienes varias, V las cambia)',6000)}return}
  if(p.kind==='pet'){if(typeof CP!=='undefined'){CP.give(p.id);rareFx('rare')}return}
  if(p.kind==='gold'){hero.gold+=p.n;floaters.push({x:hero.x+rnd(-10,10),y:hero.y-60,t:0,txt:'+'+gp(p.n),coin:1,c:'#ffd98a'})}
  else if(p.kind==='mat'||p.kind==='pot'){addItem(p.id,p.n);floaters.push({x:hero.x+rnd(-10,10),y:hero.y-70,t:0,txt:'+'+p.n+' '+ITEM(p.id).ic+' '+ITEM(p.id).n,c:'#cfe8ff'})}
  else if(p.kind==='gear')giveGear(p.id)}
/* looteo rápido: al pasar junto a un cadáver toma solo el oro, materiales y pociones (el equipo y las rarezas los eliges tú) */
/* modos: 0 apagado · 1 oro+materiales+pociones · 2 oro+materiales · 3 solo oro */
let QLMODE=0;try{const m=localStorage.getItem('vs_qmode');QLMODE=m!==null?(+m||0):(localStorage.getItem('vs_qloot')==='1'?1:0)}catch(e){}
let QLOOT=QLMODE>0;
const QL_NAMES=['NO','oro, materiales y pociones','oro y materiales','solo oro'],QL_KINDS=[[],['gold','mat','pot'],['gold','mat'],['gold']];
function setQlMode(m){QLMODE=((m%4)+4)%4;QLOOT=QLMODE>0;try{localStorage.setItem('vs_qmode',QLMODE);localStorage.setItem('vs_qloot',QLOOT?'1':'0')}catch(e){}}
function setQloot(v){setQlMode(v?1:0)}
let _ql=0;
function qlootTick(dt){if(!QLOOT||hero.hp<=0)return;_ql+=dt;if(_ql<.35)return;_ql=0;
  const c=nearestCorpse(95);if(!c||c.m||c.bagRef||(typeof SHM!=='undefined'&&!SHM.canLoot(c)))return;
  const keep=lootC;lootC=c;try{for(let i=c.items.length-1;i>=0;i--){const it=c.items[i];if(it&&QL_KINDS[QLMODE].includes(it.k)){const n0=c.items.length;takeLoot(i);if(c.items.length===n0)break}}}finally{lootC=(keep&&corpses.includes(keep))?keep:null}
  if(lootC&&lootC!==keep)lootC=keep||null}
function pickupTick(dt){qlootTick(dt);
  for(let i=corpses.length-1;i>=0;i--){const c=corpses[i];c.t+=dt;if(c.t>(c.life||(c.boss?900:600))){if(lootC===c){lootC=null;showPanel('#pLoot',false)}corpses.splice(i,1)}}
  if(lootC&&(lootC.lvl!==LV.id||Math.hypot(lootC.x-hero.x,lootC.y-hero.y)>200)){lootC=null;showPanel('#pLoot',false)}
  for(let i=pickups.length-1;i>=0;i--){const p=pickups[i];if(p.lvl!==LV.id)continue;p.t+=dt;
    if(p.t>150){pickups.splice(i,1);continue}
    const dx=hero.x-p.x,dy=hero.y-p.y,d=Math.hypot(dx,dy);
    if(d<130&&p.t>.5&&!((p.kind==='mat'||p.kind==='pot')&&!canCarry(p.id,p.n))){const s=Math.min(d,420*dt);p.x+=dx/d*s;p.y+=dy/d*s}
    if(d<34&&p.t>.35){if((p.kind==='mat'||p.kind==='pot')&&!canCarry(p.id,p.n)){capWarn();continue}collectPickup(p);pickups.splice(i,1)}}}

/* ---------- muerte, loot bag ---------- */
const BAG_SECS=300;
function bagText(b){const parts=[];if(b.gold)parts.push(gp(b.gold)+' <i class="cn"></i>');const n=Object.values(b.items).reduce((a,c)=>a+c,0);if(n)parts.push(n+' objetos');if(b.gear.length)parts.push(b.gear.length+' piezas de equipo');return parts.join(' · ')}
/* al morir reapareces en el puerto del mapa donde estabas (si es un mapa nuevo) o en la ciudad */
/* ---------- elegir ciudad de residencia al terminar el tutorial (4 ciudades de nivel bajo; luego se puede mudar con cualquier sacerdote) ---------- */
const CITY_PICK=[['ciudad','🏰','Pasto y colinas · empiezas aquí'],['bosque','🌲','Bosque antiguo · elfos y lobos'],['pantano','🐸','Pantano y puerto · ranas y ahogados'],['palma','🌴','Isla tropical · piratas y cangrejos']];
const portalCost=(a,b)=>Math.round((80+Math.hypot(a.x-b.x,a.y-b.y)/TS*2.5)*(1+Math.min(hero.lv,100)/40)/10)*10;
const portalSeen=d=>{try{return !!LV&&LV.id==='sur'&&(DEV||fogSeen(LV,(d.x/TS)|0,(d.y/TS)|0))}catch(e){return false}};
function cityPick(){const el=$('#pNpc');if(!el||typeof TEMPLE_SPAWN==='undefined')return;npcUI={city:1,n:{n:'_',x:0,y:0},tab:''};
  el.innerHTML='<h3>🗺 ¿Dónde quieres vivir? <span class="x" data-a="close">×</span></h3><div class="note">Elige tu <b>ciudad de residencia</b>: ahí despertarás cada vez que mueras. Puedes mudarte cuando quieras hablando con el sacerdote de cualquier ciudad.</div>'+
  CITY_PICK.map(c=>{const d=CITY_DEFS.find(x=>x.id===c[0]),R=REGIONES['w_'+c[0]];return '<div class="row"><span class="nm">'+c[1]+' '+d.name+'<span class="sub">'+c[2]+(R?' · zona Nv '+R.lv[0]+'–'+R.lv[1]:'')+'</span></span><button class="sb go" data-a="cpick:'+c[0]+'">'+(c[0]==='ciudad'?'Quedarme':'Ir allí')+'</button></div>'}).join('');
  showPanel('#pNpc',true)}
function respawnAt(){const m=FERRY.maps.find(x=>LV&&x.lvl===LV.id&&x.lvl!=='sur'),L=m&&LEVELS[m.lvl];if(L&&L.arr.ferry)goTo(m.lvl,L.arr.ferry.x,L.arr.ferry.y);else{const tp=TEMPLE_SPAWN[hero.temple||'ciudad'];if(tp)goTo('sur',tp.x,tp.y);else{const s=LEVELS.sur.start;goTo('sur',s.x,s.y+TS*2)}}}
let preyOpts=[];
/* ---------- Prey, bestiario y jefe del día ---------- */
const PREY_H=2*3600,PREY_TYPES={xp:['+XP','⭐',[.25,.4]],dmg:['+Daño','⚔',[.15,.25]],def:['-Daño recibido','🛡',[.12,.2]]};
const PREY_MOBS=()=>Object.keys(MOBS).filter(id=>{const m=MOBS[id];return m&&!m.boss&&!m.pl&&!m.noq&&m.biomes&&m.biomes.length&&m.lv[0]<=hero.lv+8&&m.lv[1]>=Math.max(1,hero.lv-12)});
const preyPrice=()=>Math.round(300+hero.lv*80);
const preyOf=id=>{const t=(hero.clock||0);return (hero.prey||[]).find(p=>p&&p.mob===id&&p.until>t)};
const preyK=(id,type)=>{const p=preyOf(id);return (p&&p.type===type?p.b:0)+(typeof TAREAS!=='undefined'?TAREAS.kBonus(id,type):0)};
function bestK(id){const k=(hero.kc||{})[id]|0;return k>=250?.15:k>=100?.1:k>=25?.05:0}
const dayIdx=()=>Math.floor(Date.now()/864e5);
function bossDay(){const ids=Object.keys(MOBS).filter(id=>MOBS[id].boss&&!MOBS[id].pl);if(!ids.length)return null;return ids[(dayIdx()*7+3)%ids.length]}
function preyKill(id){hero.kc=hero.kc||{};hero.kc[id]=(hero.kc[id]|0)+1;const k=hero.kc[id];
  if(k===25||k===100||k===250){const g=Math.round((k/25)*(100+hero.lv*20));hero.gold+=g;toast('📖 Bestiario: '+MOBS[id].n+' ×'+k+' · bono de daño +'+(k>=250?15:k>=100?10:5)+'% y '+gp(g)+' de oro',4200)}
  const p=preyOf(id);if(p){p.kills=(p.kills|0)+1;try{const T=PREY_TYPES[p.type];floaters.push({x:hero.x+rnd(-14,14),y:hero.y-96,t:0,txt:'🎯 Prey '+T[1]+' '+T[0],c:'#9fe6ff'})}catch(e){}}}
function rollPrey(slot){const pool=PREY_MOBS();if(pool.length<3)return null;const o=[];while(o.length<3){const id=pool[Math.floor(Math.random()*pool.length)];if(!o.includes(id))o.push(id)}return o}
const soulPrice=()=>Math.round(50+hero.lv*hero.lv*1.2);
function onDeath(){
  hero.deaths=(hero.deaths||0)+1;
  if(hero.soul>0&&hero.skull!=='red'){hero.soul--;hero.hp=hero.mhp;hero.mp=Math.max(hero.mp,hero.mmp*.5);hero.ult=0;hero.target=null;invDirty=true;
    toast('🪬 ¡El Amuleto del Alma te protegió! No perdiste nada (XP, oro, mochila ni equipo). Se consumió'+(hero.soul?' · te quedan '+hero.soul:'')+'.',6000);
    respawnAt();saveGame();return}
  if(hero.lv<NOVICE_LV&&typeof PVPR!=='undefined'&&PVPR.diedByPlayer()){hero.hp=hero.mhp;hero.mp=Math.max(hero.mp,hero.mmp*.5);hero.ult=0;hero.target=null;
    toast('🛡 Te mató otro jugador, pero como eres novato (menos de Nv '+NOVICE_LV+') no perdiste nada: ni mochila, ni oro, ni XP.',6000);respawnAt();saveGame();return}
  const red=hero.skull==='red',bag={lvl:LV.id,x:hero.x,y:hero.y,gold:0,items:{},gear:[],until:hero.clock+BAG_SECS,place:LV.name||LV.id,armed:false};
  bag.gold=Math.floor(hero.gold*(red?1:rnd(.30,.50)));hero.gold-=bag.gold;
  const keepP=0;
  Object.keys(hero.items).forEach(k=>{const n=hero.items[k];if(n>0){let lost=0;for(let q=0;q<n;q++)if(Math.random()>=keepP)lost++;if(lost)bag.items[k]=lost;if(n-lost>0)hero.items[k]=n-lost;else delete hero.items[k]}});
  if(red)ALLSLOTS.forEach(s=>{const o=hero.eq[s],id=s+':'+o;if(o>0&&!STARTER(id)){bag.gear.push(id);hero.own.delete(id);hero.eq[s]=(s==='weapon'||s==='ring')?1:0}});
  const loss=Math.floor(hero.xp*.10);hero.xp-=loss;
  ['head','chest','legs','boots','weapon','shield'].forEach(s=>{hero.dur[s]=Math.max(0,hero.dur[s]-5)});
  const has=bag.gold>0||Object.keys(bag.items).length||bag.gear.length;let shd=false;if(has&&typeof SHM!=='undefined')shd=SHM.deathCorpse(bag,hero.name);if(has&&!shd)hero.bags.push(bag);
  recalcStats(false);ui();
  hero.hp=hero.mhp;hero.mp=Math.max(hero.mp,hero.mmp*.5);hero.ult=0;hero.target=null;
  toast('💀 Moriste. '+(has?(shd?'Tu mochila ('+bagText(bag)+') quedó en '+bag.place+' y OTROS JUGADORES la pueden saquear (el primero que llegue). ':'Tu loot bag ('+bagText(bag)+') quedó en '+bag.place+': tienes 5 min para recuperarla. '):'')+(loss?'Perdiste '+money(loss)+' XP. ':'')+(red?'(Calavera roja: lo soltaste todo.) ':'')+'El equipo se desgastó un poco.',6000);
  respawnAt();saveGame()}
function recoverBag(b){
  hero.gold+=b.gold;Object.keys(b.items).forEach(k=>addItem(k,b.items[k]));b.gear.forEach(id=>giveGear(id,true));
  toast('💼 ¡Recuperaste tu loot bag! '+bagText(b),3000);for(let i=0;i<20;i++)parts.push({x:b.x+rnd(-20,20),y:b.y-rnd(0,40),vx:rnd(-40,40),vy:-rnd(40,120),l:1,c:'#ffd98a',s:3,g:-20,add:1})}
function bagTick(){
  for(let i=hero.bags.length-1;i>=0;i--){const b=hero.bags[i];
    if(hero.clock>=b.until){const ce=BAGCP.get(b);if(ce){const k=corpses.indexOf(ce);if(k>=0)corpses.splice(k,1);if(lootC===ce){lootC=null;showPanel('#pLoot',false)}BAGCP.delete(b)}hero.bags.splice(i,1);toast('💼 Tu loot bag de '+b.place+' se perdió para siempre…',3500);continue}
    if(b.lvl===LV.id&&hero.hp>0){const d=Math.hypot(b.x-hero.x,b.y-hero.y);if(b.armed===false&&d>140)b.armed=true;
      const cp0=BAGCP.get(b);if(b.armed!==false&&d<110&&!cp0){BAGCP.set(b,bagCorpse(b))}
      else if(cp0&&d>320){const k=corpses.indexOf(cp0);if(k>=0)corpses.splice(k,1);if(lootC===cp0){lootC=null;showPanel('#pLoot',false)}BAGCP.delete(b)}}
    const cp1=BAGCP.get(b);if(cp1&&!corpses.includes(cp1))BAGCP.delete(b)}}
const BAGCP=new Map();
/* tu mochila al volver por ella: se abre como un cadáver (💀 Lootear): eliges "Tomar todo" o objeto por objeto */
function bagCorpse(b){const it=[];if(b.gold)it.push({k:'gold',id:null,n:b.gold,rare:0});Object.keys(b.items).forEach(k=>it.push({k:'mat',id:k,n:b.items[k],rare:0}));b.gear.forEach(id=>it.push({k:'gear',id:id,n:1,rare:0}));
  const c={lvl:b.lvl,x:b.x,y:b.y,items:it,t:0,boss:false,ph:Math.random()*6,n:'Tu mochila',rare:false,life:1e9,bagRef:b};corpses.push(c);return c}
function bagTake(c,it){const b=c.bagRef;if(!b)return;if(it.k==='gold')b.gold=0;else if(it.k==='mat')delete b.items[it.id];else if(it.k==='gear'){const j=b.gear.indexOf(it.id);if(j>=0)b.gear.splice(j,1)}
  if(!b.gold&&!Object.keys(b.items).length&&!b.gear.length){const k=hero.bags.indexOf(b);if(k>=0)hero.bags.splice(k,1);toast('💼 ¡Recuperaste tu mochila!',2200)}}

/* ---------- PvP: calaveras ---------- */
const SKULL_WHITE=600,SKULL_RED=86400,PVP_LV=1,NOVICE_LV=15;
const zoneNow=()=>zoneAt(LV,hero.x/TS|0,hero.y/TS|0)||{pvp:'open'};
const safeAt=(x,y)=>{const z=zoneAt(LV,x/TS|0,y/TS|0);return !!z&&z.pvp==='safe'};
let _hintT=0;function hintOnce(t){const n=performance.now();if(n-_hintT>2500){_hintT=n;toast(t,1600)}}
function giveSkull(kind){
  if(kind==='red'){hero.skull='red';hero.skullUntil=hero.clock+SKULL_RED;toast('🔴 ¡CALAVERA ROJA! 24 h: al morir lo sueltas todo y los guardias te atacan.',5000)}
  else if(hero.skull!=='red'){const was=hero.skull;hero.skull='white';hero.skullUntil=hero.clock+SKULL_WHITE;if(!was)toast('⚪ ¡Calavera blanca! Atacaste a un inocente: 10 min sin entrar a ciudades ni al banco.',4500)}}
function pvpGate(b){
  const z=zoneNow();
  if(z.pvp==='safe'){hintOnce('Zona segura: aquí no se puede atacar a otros jugadores');return false}
  if(!b.fh){b.fh=(b.hostile||b.skull)?'bot':'hero';
    if(b.fh==='hero'&&(z.pvp!=='free'||(b.lv||99)<NOVICE_LV)){b.unj=1;giveSkull('white')}}
  else if(b.unj&&hero.skull==='white')hero.skullUntil=hero.clock+SKULL_WHITE;
  return true}
function pvpKill(b){
  if(b.unj){hero.unjust.push(hero.clock);hero.unjust=hero.unjust.filter(t=>hero.clock-t<SKULL_RED);
    if(hero.unjust.length>=3&&hero.skull!=='red')giveSkull('red');
    else toast('☠ Mataste a un inocente ('+hero.unjust.length+'/3 hoy). Con 3 → calavera roja.',3200)}
  else if(b.skull)toast('✔ Derrotaste a un asesino (calavera roja): sin castigo.',2200)
  else toast('Derrotaste a '+b.nm+' (zona libre o en defensa propia): sin castigo.',2200)}
function skullTick(dt){
  if(hero.skull&&hero.clock>=hero.skullUntil){hero.skull=null;toast('La calavera desapareció.',1800)}
  if(hero.skull==='red'&&hero.hp>0&&safeAt(hero.x,hero.y)){hero.guardT=(hero.guardT||0)-dt;
    if(hero.guardT<=0){hero.guardT=1.5;hurt(hero.mhp*.22,'⚔ ¡Los guardias atacan al criminal!',true)}}}
function skullBlock(px,py){
  if(hero.skull==='white'&&(hero.x!==px||hero.y!==py)&&safeAt(hero.x,hero.y)&&!safeAt(px,py)){hero.x=px;hero.y=py;hero.vx=hero.vy=0;clickTo=null;path=[];hintOnce('⚪ Con calavera blanca los guardias no te dejan entrar ('+Math.ceil((hero.skullUntil-hero.clock)/60)+' min)')}}

/* ---------- jugadores simulados (para probar PvP sin multijugador) ---------- */
const PL_BODIES=['human_m','elf_f','dwarf_m','orc_m','darkelf_f','undead_m','demon_f','beast_m'];
PL_BODIES.forEach((b,i)=>{const id='jug'+i;MOBS[id]={id,n:'Jugador',pl:1,biomes:[],lv:[15,40],hp:1.2,spd:1,dmg:.7,ai:'melee',sc:1,xp:0,reach:112,rad:66,cd:1.8,prov:{b,t:[255,255,255],a:0,sc:1}}});
const PL_NAMES=['Kael_88','Nyx','DarkVlad','Tori_xd','ElMaki','Sora','Gonzo7','Lunaria','Mordek','Pixel_Kid'];
function spawnPlayer(L,x,y,o){
  const lv=o.lv,hp0=Math.round((20+lv*9)*1.2),spw={x0:x-200,x1:x+200,y0:y-120,y1:y+120,lv:[lv,lv]};
  wild.push({mob:'jug'+o.body,sp:null,lv,shiny:false,x,y,hp:hp0,max:hp0,vx:0,vy:0,t:0,flash:0,frozen:false,flee:0,bob:Math.random()*6,lvl:L.id,spw,homeL:L,st:'idle',stun:0,tele:null,cdE:rnd(0,1.5),kx:0,ky:0,aggro:0,ph:Math.random()*4,dir:'s',n:0,pl:1,nm:o.nm,hostile:!!o.hostile,skull:o.skull||null,fh:o.hostile?'bot':null,popts:o})}
function spawnPlayers(L){
  if(L.id!=='sur')return;
  const plan=[['Pantano Podrido',2,[16,24]],['Montaña del Vigía',2,[20,30]],['Tierras Quemadas',1,[32,40]],['Bosque Helado',1,[15,18]]];
  let ni=0;
  plan.forEach(pl=>{const z=L.zones.find(q=>q.n===pl[0]);if(!z)return;
    for(let k=0;k<pl[1];k++)for(let t=0;t<40;t++){const x=rnd(z.x0+2,z.x1-2)*TS,y=rnd(z.y0+2,z.y1-2)*TS;if(blocked(L,x,y)||safeAt(x,y))continue;
      spawnPlayer(L,x,y,{body:(ni*3+k)%PL_BODIES.length,nm:PL_NAMES[ni++%PL_NAMES.length],lv:Math.round(rnd(pl[2][0],pl[2][1]))});break}});
  const zt=L.zones.find(q=>q.n==='Tierras Quemadas');
  if(zt)for(let t=0;t<40;t++){const x=rnd(zt.x0+3,zt.x1-3)*TS,y=rnd(zt.y0+3,zt.y1-3)*TS;if(blocked(L,x,y))continue;spawnPlayer(L,x,y,{body:6,nm:'Skull_King',lv:36,hostile:true,skull:'red'});break}
  const zv=L.zones.find(q=>q.n==='Grieta del Vacío');
  if(zv)for(let k=0;k<2;k++)for(let t=0;t<40;t++){const x=rnd(zv.x0+1,zv.x1-1)*TS,y=rnd(zv.y0+1,zv.y1-1)*TS;if(blocked(L,x,y))continue;spawnPlayer(L,x,y,{body:(k*2+5)%PL_BODIES.length,nm:PL_NAMES[(ni++)%PL_NAMES.length],lv:30});break}}

/* ---------- misiones: estado ---------- */
function qState(id){return hero.q[id]}
function qObjCount(q,st,i){const o=q.o[i];if(o.t==='link')return (window.CLOUD&&CLOUD.user)?1:0;if(o.t==='visit')return (st&&st.k&&st.k[i])?1:0;return o.t==='kill'?Math.min(o.n,(st&&st.k&&st.k[i])||0):Math.min(o.n,itemCount(o.id))}
function qComplete(q){const st=hero.q[q.id];return !!st&&q.o.every((o,i)=>qObjCount(q,st,i)>=o.n)}
const preList=q=>q.pre?[].concat(q.pre):[],preDone=q=>preList(q).every(p=>hero.q[p]&&hero.q[p].s==='d');
function qAvailable(q){qFresh(q);return !hero.q[q.id]&&hero.lv>=q.lv&&(!q.max||hero.lv<=q.max)&&preDone(q)}
function questKill(mobId){_qm.t=-9;
  QUESTS.forEach(q=>{const st=hero.q[q.id];if(!st||st.s!=='a')return;
    q.o.forEach((o,i)=>{if(o.t==='kill'&&o.id===mobId){st.k=st.k||{};if((st.k[i]||0)<o.n){st.k[i]=(st.k[i]||0)+1;
      if(qComplete(q))toast('📜 Misión lista: '+q.n+'. Vuelve con '+q.g.split(' · ')[0]+'.',3000);else floaters.push({x:hero.x,y:hero.y-110,t:0,txt:'📜 '+MOBS[mobId].n+' '+st.k[i]+'/'+o.n,c:'#ffe9a8'})}}})})}
function qAccept(id){_qm.t=-9;const q=questById(id);if(!q||!qAvailable(q))return;hero.q[id]={s:'a',k:{}};toast('📜 Misión aceptada: '+q.n,2200);saveGame()}
function qTurn(id){_qm.t=-9;const q=questById(id),st=hero.q[id];if(!q||!st||st.s!=='a'||!qComplete(q))return;
  q.o.forEach(o=>{if(o.t==='have')addItem(o.id,-o.n)});
  st.s='d';if(q.daily)st.day=dayKey();const r=q.r;
  if(r.comp&&typeof CP!=='undefined')CP.give(r.comp);
  if(r.cos&&typeof COS!=='undefined')COS.give(r.cos);if(r.mount&&!hero.mounts.includes(r.mount)){hero.mounts.push(r.mount);toast('🐺 ¡Nueva montura: '+MOUNTS[r.mount].n+'! Pulsa V (PC) o el botón 🐺 para montar',6000);if(typeof syncMountBtn==='function')syncMountBtn()}
  if(r.soul)hero.soul+=r.soul;if(r.gold)hero.gold+=r.gold;if(r.items)Object.keys(r.items).forEach(k=>addItem(k,r.items[k]));{const lp=(QSK[VOC()]||[]).concat(USK).filter(s=>s.q===id);if(lp.length){hero.newSk=true;setTimeout(()=>toast('🆕 ¡Poder aprendido: '+lp.map(s=>s.ic+' '+s.n).join(', ')+'! Colócalo en 🛡️ Equipo → Habilidades'+(hero.lv<lp[0].lv?' (lo podrás usar al Nv '+lp[0].lv+')':''),5200),4300)}}
  const rl=(r.relic||[]).map(k=>relicIdOf(relicKey(k)));if(r.gear)r.gear.forEach(g=>giveGear(g,true));rl.forEach(g=>giveGear(g,true));
  toast('✅ Misión cumplida: '+q.n+' · +'+money(r.xp)+' XP'+(r.gold?' · +'+gp(r.gold)+' <i class="cn"></i>':'')+(r.gear||rl.length?' · 🛡️ '+(r.gear||[]).concat(rl).map(gearName).join(', '):''),4200);
  addXp(r.xp);saveGame()}
function questMark(npcName){let mark='';QUESTS.forEach(q=>{if(q.g!==npcName)return;qFresh(q);const st=hero.q[q.id];
  if(st&&st.s==='a'&&qComplete(q))mark='❓';else if(!mark&&!q.hid&&qAvailable(q))mark='❗'});return mark}

/* ---------- guardar / cargar ---------- */
let _saveT=0;
function saveGame(){try{localStorage.setItem(SAVE_KEY,JSON.stringify({lv:hero.lv,xp:hero.xp,gold:hero.gold,bank:hero.bank,items:hero.items,fd:Math.round(hero.food||0),sk:SKS(),voc:VOC(),own:[...hero.own],eq:hero.eq,dur:hero.dur,rf:hero.ref||{},q:hero.q,deaths:hero.deaths,soul:hero.soul,kc:hero.kc||{},prey:hero.prey||[],guild:hero.guild||'',stam:hero.stam,savedAt:Date.now(),fog:fogSave(),clock:hero.clock,skull:hero.skull,skullUntil:hero.skullUntil,unjust:hero.unjust,bags:hero.bags,race:hero.race,g:hero.g,name:hero.name,look:hero.look,linked:hero.linked||0,at:LV?{l:LV.id,x:Math.round(hero.x),y:Math.round(hero.y)}:null,mounts:hero.mounts,comps:hero.comps||[],comp:hero.comp||null,compZ:hero.compZ||{},gv:2,imp:hero.imp||null,tr:hero.train||{},hs:hero.house||null,dp:hero.depot||null,tm:hero.temple||null,tq:hero.tradeP||null,fs:hero.fish||null,cos:hero.cos||null,pass:hero.pass||null,fnd:hero.fundador?1:0,bnf:hero.benefactor?1:0,vc:hero.valorCompras||0,bar:hero.bar,tut:hero.tut,mnt:hero.mount||null,ghost:(hero.combatT>0&&T0-hero.lastHit<10&&!window.__exited)?{hp:hero.hp/hero.mhp}:null}));if(window.CLOUD&&CLOUD.dirty)CLOUD.dirty()}catch(e){}}
/* migracion v2: el equipo pasa de 4 a 10 sets (viejos: 0 novato, 1 hierro, 2 vacio, 3 dragon -> nuevos 0, 3, 5, 7) */
function migGear(s){const T={0:0,1:3,2:5,3:7},wr=sl=>sl==='weapon'||sl==='ring';
 const mi=(sl,i)=>{i=+i;if(i<=0)return i;const o=wr(sl)?i-1:i,n=T[o];return n===undefined?i:(wr(sl)?n+1:n)};
 const mid=id=>{const p=String(id).split(':');return p.length<2?id:p[0]+':'+mi(p[0],p[1])};
 if(Array.isArray(s.own))s.own=s.own.map(mid);
 if(s.eq)Object.keys(s.eq).forEach(k=>{s.eq[k]=mi(k,s.eq[k])});
 if(Array.isArray(s.bags))s.bags.forEach(b=>{if(Array.isArray(b.gear))b.gear=b.gear.map(mid)});
 s.gv=2}
function loadGame(){
  if(/[?&]reset=1/.test(location.search)){try{localStorage.removeItem(SAVE_KEY)}catch(e){}return false}
  try{const s=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(!s)return false;if(!s.gv)migGear(s);
    hero.lv=Math.max(1,Math.min(MAXLV,s.lv|0||1));hero.xp=+s.xp||0;hero.gold=+s.gold||0;hero.bank=+s.bank||0;hero.items=s.items||{};hero.own=new Set((s.own||[]).concat(['weapon:1','ring:1']));
    Object.assign(hero.eq,s.eq||{});Object.assign(hero.dur,s.dur||{});hero.q=s.q||{};hero.food=s.fd||0;hero.sk=s.sk||null;hero.voc=s.voc||null;hero.fogStr=s.fog||{};hero.stam=Math.min(STAM_MAX,(s.stam==null?STAM_MAX:s.stam)+Math.max(0,(Date.now()-(s.savedAt||Date.now()))/3.6e6));hero.deaths=s.deaths|0;hero.soul=s.soul|0;if((s.bless|0)>0){const rf=(s.bless|0)*Math.round(100+(s.lv||1)*(s.lv||1)*.8);hero.gold+=rf;setTimeout(()=>{try{saveGame();toast('🙏 Las bendiciones ya no existen: te devolvimos '+gp(rf)+' de oro.',6000)}catch(e){}},3500)}hero.kc=s.kc||{};hero.guild=String(s.guild||'').slice(0,16);hero.prey=s.prey||[];hero.clock=+s.clock||0;hero.skull=s.skull||null;hero.skullUntil=+s.skullUntil||0;hero.unjust=s.unjust||[];hero.bags=s.bags||[];
    if(s.race)hero.race=s.race;if(s.g)hero.g=s.g;if(s.name)hero.name=s.name;if(s.look)hero.look=Object.assign(defLook(),s.look);hero.linked=s.linked||0;hero.imp=s.imp||null;hero.ref=(s.rf&&typeof s.rf==='object')?s.rf:{};hero.cos=s.cos||null;hero.train=(s.tr&&typeof s.tr==='object')?s.tr:{};hero.house=(s.hs&&typeof s.hs==='object')?s.hs:null;hero.depot=(s.dp&&typeof s.dp==='object')?s.dp:null;hero.temple=(s.tm&&TEMPLE_SPAWN[s.tm])?s.tm:null;hero.tradeP=(s.tq&&typeof s.tq==='object')?s.tq:null;hero.fish=(s.fs&&typeof s.fs==='object')?s.fs:null;hero.pass=s.pass||null;hero.fundador=s.fnd?1:0;hero.benefactor=s.bnf?1:0;hero.valorCompras=s.vc||0;hero.mounts=Array.isArray(s.mounts)?s.mounts.filter(m=>MOUNTS[m]):[];hero.comps=Array.isArray(s.comps)?s.comps.filter(c=>typeof c==='string'):[];hero.comp=hero.comps.includes(s.comp)?s.comp:null;hero.compZ=(s.compZ&&typeof s.compZ==='object')?s.compZ:{};if(Array.isArray(s.bar))hero.bar=s.bar;else hero._oldSave=1;hero.tut=s.tut!==undefined?s.tut:((s.lv||1)>1||Object.keys(s.q||{}).length?99:0);hero.mount=null;if(s.at&&s.at.l)hero._resume=s.at;if(s.ghost)hero._ghost=s.ghost;recalcStats(true);return true}catch(e){return false}}

/* ---------- dibujo del botín y las bolsas ---------- */
const PK_COL={gold:'255,217,138',mat:'160,210,255',pot:'255,140,160',gear:'200,150,255'};
function drawPickups(c,L,vx0,vx1,vy0,vy1,T){
  c.textAlign='center';c.textBaseline='alphabetic';
  for(const k of corpses){if(k.lvl!==L.id||k.x<vx0-60||k.x>vx1+60||k.y<vy0-80||k.y>vy1+60)continue;
    const e=heightAt(L,k.x,k.y)*ELEV,s=k.boss?1.7:1,fade=k.t>((k.life||(k.boss?900:600))-40)?.5+.5*Math.sin(T*10):1;c.save();c.translate(k.x,k.y-e);c.globalAlpha=fade;shadowE(c,0,3,15*s,6*s,.35);
    if(!ANIM.bodies.some(q=>q.lvl===L.id&&Math.abs(q.x-k.x)<60&&Math.abs(q.y-k.y)<50)){c.fillStyle='#3a2f2a';c.beginPath();c.ellipse(0,-4*s,13*s,6*s,0,0,7);c.fill();c.fillStyle='#e8e2d2';c.fillRect(-5*s,-9*s,10*s,4*s);c.beginPath();c.arc(0,-12*s,5*s,0,7);c.fill();c.fillStyle='#222';c.fillRect(-3*s,-13*s,2*s,2*s);c.fillRect(1*s,-13*s,2*s,2*s);}
    c.globalAlpha=(.3+.25*Math.sin(T*4+k.ph))*fade;c.fillStyle=k.rare?'rgb(255,214,90)':k.boss?'rgb(255,190,110)':'rgb(160,230,255)';c.beginPath();c.arc(0,-8*s,(k.boss?22:15),0,7);c.fill();c.restore()}
  for(const p of pickups){if(p.lvl!==L.id||p.x<vx0-40||p.x>vx1+40||p.y<vy0-60||p.y>vy1+60)continue;
    const e=heightAt(L,p.x,p.y)*ELEV,bb=Math.sin(T*4+p.ph)*3,ic=p.kind==='gold'?'':p.kind==='gear'?'🛡️':ITEM(p.id).ic;
    c.save();c.translate(p.x,p.y-e);shadowE(c,0,2,9,3.5,.3);
    c.globalAlpha=.28+.2*Math.sin(T*5+p.ph);c.fillStyle='rgb('+PK_COL[p.kind]+')';c.beginPath();c.arc(0,-9+bb,p.kind==='gear'?15:12,0,7);c.fill();c.globalAlpha=1;
    if(p.kind==='gear'){const g=c.createLinearGradient(0,-70,0,0);g.addColorStop(0,'rgba(255,230,140,0)');g.addColorStop(1,'rgba(255,230,140,'+(.35+.15*Math.sin(T*6+p.ph))+')');c.fillStyle=g;c.fillRect(-7,-70,14,70);c.fillStyle='#fff6c0';for(let k=0;k<3;k++){const a=T*2+k*2.1+p.ph;c.globalAlpha=.5+.5*Math.sin(T*7+k);c.fillRect(Math.cos(a)*13-1,-10+Math.sin(a)*7-1+bb,2,2)}c.globalAlpha=1}
    c.font=(p.kind==='gear'?20:16)+'px system-ui';let pim=null;if(p.kind==='gear'){const g=gearOpt(p.id);const sr=gearSrc(g.slot,g.o.t);if(sr)pim=IMG(sr)}else if(p.kind==='mat')pim=IMG('img/mats/'+p.id+'.png');else if(p.kind==='pot')pim=IMG('img/pots/'+p.id+'.png');
    if(p.kind==='gold'){c.imageSmoothingEnabled=false;c.drawImage(COIN_CV,-10,-20+bb,20,20)}else if(pim&&pim.complete&&pim.naturalWidth){const z=p.kind==='gear'?28:22;c.drawImage(pim,-z/2,-z+2+bb,z,z)}else c.fillText(ic,0,-3+bb);c.restore()}
  for(const b of hero.bags){if(b.lvl!==L.id||b.x<vx0-60||b.x>vx1+60||b.y<vy0-80||b.y>vy1+60)continue;
    const e=heightAt(L,b.x,b.y)*ELEV,left=Math.max(0,(b.until-hero.clock)/BAG_SECS),bb=Math.sin(T*3)*3;
    c.save();c.translate(b.x,b.y-e);shadowE(c,0,2,16,6,.35);
    c.globalAlpha=.3+.2*Math.sin(T*4);c.fillStyle='rgb(255,200,90)';c.beginPath();c.arc(0,-16+bb,24,0,7);c.fill();c.globalAlpha=1;
    c.strokeStyle=left<.25?'#ff6a5a':'#ffd98a';c.lineWidth=3;c.beginPath();c.arc(0,-16+bb,24,-1.57,-1.57+6.283*left);c.stroke();
    c.font='26px system-ui';c.fillText('💼',0,-7+bb);c.restore()}}
function drawMiniMarks(mx2,L,ox,oy,sc){
  hero.bags.forEach(b=>{if(b.lvl!==L.id)return;mx2.fillStyle='#ffd24a';mx2.fillRect(ox+b.x/TS*sc-3,oy+b.y/TS*sc-3,6,6);mx2.strokeStyle='#000';mx2.lineWidth=1;mx2.strokeRect(ox+b.x/TS*sc-3,oy+b.y/TS*sc-3,6,6)})}

/* Marcas en vivo del minimapa y del mapa grande: 💀 jefe del evento mundial (rojo, pulsa) y 🎒 mochilas de OTROS jugadores que murieron (celeste; las tuyas siguen en dorado) */
function drawLiveMarks(c,L,ox,oy,sc,big){
  const T=performance.now()/1000,pulse=.5+.5*Math.sin(T*5);c.save();c.textAlign='center';c.textBaseline='middle';
  try{
    for(const k of corpses){if(k.lvl!==L.id||!/^Mochila/.test(k.n||'')||!k.items||!k.items.length)continue;
      if(hero.bags.some(b=>b.lvl===L.id&&Math.hypot(b.x-k.x,b.y-k.y)<48))continue;
      const x=ox+k.x/TS*sc,y=oy+k.y/TS*sc,r=big?6:3.5;
      c.globalAlpha=.3+.25*pulse;c.fillStyle='#7fd8ff';c.beginPath();c.arc(x,y,r+(big?4:2.5),0,7);c.fill();c.globalAlpha=1;
      c.fillStyle='#7fd8ff';c.fillRect(x-r,y-r,r*2,r*2);c.strokeStyle='#06121a';c.lineWidth=big?1.8:1;c.strokeRect(x-r,y-r,r*2,r*2);
      if(big){c.fillStyle='#06121a';c.font='800 10px system-ui';c.fillText('🎒',x,y+.5)}}
    const eb=(typeof EVT!=='undefined')?EVT.boss:null;
    if(eb&&eb.hp>0&&(eb.lvl||'sur')===L.id){const x=ox+eb.x/TS*sc,y=oy+eb.y/TS*sc,r=(big?9:5.5)+pulse*(big?3:1.5);
      c.globalAlpha=.4+.3*pulse;c.fillStyle='#ff3b3b';c.beginPath();c.arc(x,y,r+(big?7:4),0,7);c.fill();c.globalAlpha=1;
      c.fillStyle='#2a0508';c.strokeStyle='#ff5a4a';c.lineWidth=big?2.5:1.6;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();
      c.fillStyle='#ffd0c8';c.font='800 '+(big?13:8)+'px system-ui';c.fillText('☠',x,y+.5);
      if(big){c.font='700 11px system-ui';const t='Jefe del evento',w=c.measureText(t).width+10;c.fillStyle='rgba(40,6,8,.85)';c.fillRect(x-w/2,y-r-20,w,15);c.fillStyle='#ffb0a8';c.fillText(t,x,y-r-12)}}
  }catch(e){}
  c.restore()}

/* ---------- ventanas: mochila, misiones, PNJ ---------- */
const itemRow=(id,n)=>{const it=ITEM(id);return '<div class="row"><span style="font-size:16px;width:28px;text-align:center">'+icH(id,26)+'</span><span class="nm">'+it.n+(MATS[id]?'<span class="sub">'+matSources(id)+'</span>':'<span class="sub">Restaura '+it.v+(it.k==='hp'?' de vida':' de maná')+' · Nv '+it.req+'</span>')+'</span><b>×'+n+'</b></div>'};
function renderInv(){
  const el=$('#pInv');if(!el)return;
  const need=xpNeed(hero.lv),pct=Math.round(hero.xp/need*100);
  let h='<h3>Mochila <span class="x" data-a="close">×</span></h3>';
  h+='<div class="stat"><span>⭐ Nv <b>'+hero.lv+'</b></span><span><i class="cn"></i> <b>'+gp(hero.gold)+'</b></span><span>🏦 <b>'+gp(hero.bank)+'</b></span></div><div class="note" style="margin:0 0 4px">'+coinsTxt(hero.gold)+'</div>';
  h+='<div class="note" style="margin:2px 0">⚡ Energía '+hero.stam.toFixed(1)+' / '+STAM_MAX+' h · XP ×'+stamMult()+(hero.stam<=14?' (descansa para recuperarla)':'')+'</div>';
  h+='<div class="bar" style="height:8px"><i style="width:'+pct+'%;background:#e8c04a"></i></div><div class="note" style="margin-top:2px">XP '+money(hero.xp)+' / '+money(need)+' · Muertes: '+hero.deaths+'</div>';
  h+='<div class="row"><span style="width:28px;text-align:center">'+imgTag('img/mats/amuleto_alma.png',26,'')+'</span><span class="nm">Amuleto del Alma<span class="sub">Si mueres no pierdes nada. Se consume. Con calavera roja no sirve.</span></span><b>×'+hero.soul+'</b></div>';
  h+='<div class="note" style="margin:2px 0">🎒 Capacidad '+bagW()+' / '+capMax()+'</div>';h+='<div class="note" style="margin:2px 0">⚔ Combate '+SKS().arma[0]+' · 🔮 Nv mágico '+SKS().mag[0]+' · 🛡 Escudo '+SKS().esc[0]+'</div>';h+='<div class="note" style="margin:2px 0">🍖 Comida: '+((hero.food||0)>0?'regeneras más rápido · '+Math.ceil(hero.food/60)+' min':'sin comer (cómprala en la Alquimia)')+'</div>';
  h+='<h4>Pociones</h4>';const pk=Object.keys(POTS).filter(k=>itemCount(k)>0);
  h+=pk.length?pk.map(k=>itemRow(k,itemCount(k))).join(''):'<div class="note">No tienes pociones. En la Alquimia las venden. Tu maná se regenera muy despacio: las pociones de maná son tu aliada.</div>';
  h+='<div style="display:flex;gap:6px;margin-top:6px"><button class="sb" data-a="pot:hp">🧪 Usar vida (F)</button><button class="sb" data-a="pot:mp">🔷 Usar maná (G)</button></div>';
  h+='<h4>Materiales</h4>';const mk2=Object.keys(MATS).filter(k=>itemCount(k)>0);
  h+=mk2.length?mk2.map(k=>itemRow(k,itemCount(k))).join(''):'<div class="note">Aún no tienes materiales. Se sueltan al derrotar monstruos; sirven para misiones y para forjar equipo en la Herrería.</div>';
  if(hero.bags.length)h+='<h4>Loot bags sin recuperar</h4>'+hero.bags.map(b=>'<div class="row"><span style="font-size:16px">💼</span><span class="nm">'+b.place+'<span class="sub">'+bagText(b)+'</span></span><b>'+Math.max(0,Math.ceil((b.until-hero.clock)/60))+' min</b></div>').join('');
  el.innerHTML=h;invDirty=false}
function renderQuests(){
  const el=$('#pQu');if(!el)return;let h='<h3>Misiones <span class="x" data-a="close">×</span></h3>';
  const act=QUESTS.filter(q=>hero.q[q.id]&&hero.q[q.id].s==='a'),done=QUESTS.filter(q=>hero.q[q.id]&&hero.q[q.id].s==='d');
  h+='<h4>En curso</h4>'+(act.length?act.map(q=>qProgressHTML(q,true)).join(''):'<div class="note">No tienes misiones activas. Los NPC con ❗ sobre la cabeza tienen una para ti.</div>');
  h+='<h4>Cumplidas ('+done.length+'/'+QUESTS.length+')</h4>'+(done.length?done.map(q=>'<div class="row"><span class="nm">✔ '+q.n+'</span></div>').join(''):'<div class="note">Todavía ninguna.</div>');
  el.innerHTML=h}
function qObjText(q,st,i){const o=q.o[i],n=qObjCount(q,st,i);
  if(o.t==='link')return 'Conecta tu cuenta de Google desde ⚙ Ajustes → ☁ Nube<span class="sub">Así tu personaje se guarda en la nube y no lo pierdes</span>';
  if(o.t==='visit')return 'Visita a '+o.npc.split(' · ')[0]+(o.npc.includes(' · ')?' ('+o.npc.split(' · ')[1]+')':'')+'<span class="sub">'+(o.where||'En la ciudad')+' · acércate hasta poder hablarle</span>';
  if(o.t==='kill')return (o.n>1?'Derrota a ':'Derrota a ')+MOBS[o.id].n+' '+n+'/'+o.n+'<span class="sub">Dónde: '+mobPlaces(o.id)+'</span>';
  return 'Reúne '+MATS[o.id].n+' '+n+'/'+o.n+'<span class="sub">Se consigue de: '+matSources(o.id)+'</span>'}
function rewardText(r){const a=[];if(r.spell)a.push('✨ Hechizo: '+r.spell);if(r.xp)a.push(money(r.xp)+' XP');if(r.soul)a.push('🪬 Amuleto del Alma');if(r.comp)a.push('🐾 Compañero: '+COMPANIONS[r.comp].n);if(r.mount)a.push('🐺 Montura: '+MOUNTS[r.mount].n);if(r.cos&&typeof COS!=='undefined'&&COS.CAT[r.cos])a.push('🎨 '+COS.CAT[r.cos].n);if(r.gold)a.push(gp(r.gold)+' <i class="cn"></i>');if(r.items)a.push(Object.keys(r.items).map(k=>r.items[k]+'× '+POTS[k].n).join(', '));if(r.gear)a.push('🛡️ '+r.gear.map(gearName).join(', '));if(r.relic)a.push('✨ Reliquia: '+r.relic.map(k=>/_w$/.test(k)?'arma única de tu vocación':RELICS.find(x=>x.k===k).n).join(', '));return a.join(' · ')}
function qProgressHTML(q,withGiver){const st=hero.q[q.id]||{};
  return '<div class="row" style="align-items:flex-start"><span class="nm"><b>'+q.n+'</b>'+(withGiver?' <span class="sub" style="display:inline">('+q.g+')</span>':'')+q.o.map((o,i)=>'<span style="display:block">'+(qObjCount(q,st,i)>=o.n?'✔ ':'• ')+qObjText(q,st,i)+'</span>').join('')+'<span class="sub">Premio: '+rewardText(q.r)+'</span></span></div>'}
function questsOf(npcName){
  const list=QUESTS.filter(q=>q.g===npcName);if(!list.length)return '<div class="note">No tengo trabajos para ti por ahora.</div>';
  return list.filter(q=>{qFresh(q);return !(q.daily&&(hero.lv>q.max)&&!hero.q[q.id])}).map(q=>{const st=hero.q[q.id];
    if(st&&st.s==='d')return '<div class="row"><span class="nm">✔ '+q.n+'<span class="sub">'+(q.daily?'Hecha hoy · vuelve mañana':'Cumplida')+'</span></span></div>';
    if(st&&st.s==='a')return qProgressHTML(q)+'<div style="text-align:right;margin-bottom:4px">'+(qComplete(q)?'<button class="sb go" data-a="qturn:'+q.id+'">Entregar</button>':'<span class="note">En curso</span>')+'</div>';
    const pre=!preDone(q),preQ=preList(q).find(p=>!(hero.q[p]&&hero.q[p].s==='d'));
    if(hero.lv<q.lv||pre)return '<div class="row"><span class="nm" style="opacity:.55">🔒 '+q.n+'<span class="sub">'+(hero.lv<q.lv?'Requiere Nv '+q.lv:'Antes cumple "'+questById(preQ).n+'"')+'</span></span></div>';
    return '<div class="row" style="align-items:flex-start"><span class="nm"><b>'+q.n+'</b><span class="sub" style="opacity:.85">'+q.say+'</span><span class="sub">Premio: '+rewardText(q.r)+'</span></span><button class="sb go" data-a="qacc:'+q.id+'">Aceptar</button></div>'}).join('')}

let npcUI=null;
const NPC_TABS={shop:['Comprar','Vender','Misiones'],smith:['Reparar','Afinar','Forjar','Comprar','Vender','Misiones'],bank:['Banco','Mercado','Misiones'],quest:['Misiones'],trainer:['Entrenar','Estatuas','Misiones'],fish:['Pescar','Vender pescado'],temple:['Templo','Portales','Amuleto'],house:['Casa','Muebles'],ferry:['Viajes'],guild:['Poderes','Prey','Bestiario']};
function nearestNpc(r){let best=null,bd=r;if(!LV)return null;LV.npcs.forEach(n=>{if(n.amb)return;const d=Math.hypot(n.x-hero.x,n.y-hero.y);if(d<bd){bd=d;best=n}});return best}
function openNpc(n){
  const info=NPC_INFO[n.n];
  if(!info){turnTo(n.x,n.y);toast('💬 '+n.n+': «'+(n.say||'¡Bienvenido a VoidSpire!')+'»',4200);return}
  turnTo(n.x,n.y);npcUI={n,tab:NPC_TABS[info.role][0]};renderNpc();showPanel('#pNpc',true)}
function sellMats(id,all){const c=itemCount(id);if(c<=0)return;const n=all?c:1;addItem(id,-n);hero.gold+=n*itemSell(id)}
function renderNpc(){
  const el=$('#pNpc');if(!el||!npcUI||npcUI.city)return;const n=npcUI.n,info=NPC_INFO[n.n],tabs=NPC_TABS[info.role].concat(info.role==='quest'&&loreCity(n.n)?['Historia']:[]);
  let h='<h3>'+n.n+' <span class="x" data-a="close">×</span></h3><div style="display:flex;gap:10px;align-items:flex-end;margin:0 0 4px">'+(NPC_ART[n.n]?'<img src="img/npc/'+NPC_ART[n.n]+'.png" width="84" height="84" alt="" style="flex:none;object-fit:contain;filter:drop-shadow(0 2px 4px #000a)">':'')+'<div class="note" style="margin:0;opacity:.9">«'+info.say+'»</div></div>';
  h+='<div class="stat"><span><i class="cn"></i> <b>'+gp(hero.gold)+'</b></span>'+(info.role==='bank'||info.role==='smith'?'<span>🏦 <b>'+gp(hero.bank)+'</b></span>':'')+'</div><div class="note" style="margin:0 0 4px;opacity:.8">'+coinsTxt(hero.gold)+(info.role==='bank'?' · banco: '+coinsTxt(hero.bank):'')+'</div>';
  h+='<div class="tabs">'+tabs.map(t=>'<button class="'+(t===npcUI.tab?'on':'')+'" data-a="tab:'+t+'">'+t+'</button>').join('')+'</div>';
  const tb=npcUI.tab;
  if(tb==='Misiones')h+=questsOf(n.n);
  else if(tb==='Historia')h+=loreHTML(n.n);
  else if(tb==='Comprar'&&info.role==='shop'){
    h+=Object.keys(POTS).map(k=>{const P=POTS[k],lock=hero.lv<P.req;return '<div class="row"><span style="font-size:16px">'+P.ic+'</span><span class="nm">'+P.n+'<span class="sub">Restaura '+P.v+(P.k==='hp'?' de vida':' de maná')+(lock?' · 🔒 Nv '+P.req:'')+' · tienes '+itemCount(k)+'</span></span><b>'+gp(P.p)+' <i class="cn"></i></b><button class="sb" data-a="buy:'+k+':1" '+(lock||hero.gold<P.p?'disabled':'')+'>×1</button><button class="sb" data-a="buy:'+k+':5" '+(lock||hero.gold<P.p*5?'disabled':'')+'>×5</button></div>'}).join('')+FOODS.map(f=>'<div class="row"><span style="font-size:16px">'+f.ic+'</span><span class="nm">'+f.n+'<span class="sub">Comer: regeneras vida y maná más rápido durante '+Math.round(f.t/60*10)/10+' min</span></span><b>'+gp(f.p)+' <i class="cn"></i></b><button class="sb" data-a="eat:'+f.id+'" '+(hero.gold<f.p||(hero.food||0)>=FOOD_MAX?'disabled':'')+'>Comer</button></div>').join('')}
  else if(tb==='Portales'){const tw=TEMPLOS.find(x=>x.npc===n.n)||TEMPLOS[0],here=TEMPLE_SPAWN[tw.town];
    h+=(typeof FOSA!=='undefined'?FOSA.html(here,tw.town):'');
    try{if(typeof EVT!=='undefined'&&EVT.active()){const eb=EVT.boss,okb=eb&&LV.id==='sur'&&eb.hp>0,c=portalCost(here,{x:eb?eb.x:here.x,y:eb?eb.y:here.y})>>1;
      h+='<h4>🌍 Portal del jefe mundial</h4>'+(okb?'<div class="row"><span class="nm">'+(eb.evName||'Jefe mundial')+'<span class="sub">Abierto mientras dure el evento · '+gp(c)+' <i class="cn"></i></span></span><button class="sb go" data-a="pboss:'+tw.town+'" '+(hero.gold>=c&&!hero.skull?'':'disabled')+'>Ir al jefe</button></div>':'<div class="note">El jefe de hoy no está en este mapa. Si está en una isla, viaja en barco.</div>')}}catch(e){}
    h+='<div class="note">🌀 Portales del Vacío: cada templo tiene uno. Solo llevan a templos de ciudades que ya descubriste (camina hasta ellas una vez). El precio sube con la distancia y tu nivel. No se usan en combate ni con calavera.</div>';
    h+=TEMPLOS.filter(x=>x.town!==tw.town&&TEMPLE_SPAWN[x.town]).map(x=>{const d=TEMPLE_SPAWN[x.town],c=portalCost(here,d),seen=portalSeen(d),ok=seen&&hero.gold>=c&&!hero.skull&&T0-(hero.lastHit||-99)>=6;
      return '<div class="row"><span class="nm">🌀 '+HOUSE_TOWNS[x.town].n+'<span class="sub">'+(seen?gp(c)+' <i class="cn"></i>':'🌫️ Aún no la has descubierto')+'</span></span><button class="sb'+(ok?' go':'')+'" data-a="ptp:'+x.town+':'+tw.town+'" '+(ok?'':'disabled')+'>Viajar</button></div>'}).join('')}
  else if(tb==='Amuleto'){h+='<div class="note">🪬 El sacerdote vende el Amuleto del Alma: si mueres con él puesto no pierdes nada.</div>'+'<div class="row"><span style="width:28px;text-align:center">'+imgTag('img/mats/amuleto_alma.png',26,'')+'</span><span class="nm">Amuleto del Alma<span class="sub">Al morir no pierdes XP, oro, mochila ni equipo. Se consume. Sin efecto con calavera roja · tienes '+hero.soul+' (máx. 3)</span></span><b>'+gp(soulPrice())+' <i class="cn"></i></b><button class="sb" data-a="buyal" '+(hero.gold<soulPrice()||hero.soul>=3?'disabled':'')+'>Comprar</button></div>'}
  else if(tb==='Vender'){
    const ks=Object.keys(MATS).filter(k=>itemCount(k)>0),tot=ks.reduce((a,k)=>a+itemCount(k)*itemSell(k),0);
    h+=ks.length?'<div style="text-align:right;margin-bottom:4px"><button class="sb go" data-a="sellall">Vender todo (+'+gp(tot)+' <i class="cn"></i>)</button></div>'+ks.map(k=>'<div class="row"><span style="font-size:16px">'+MATS[k].ic+'</span><span class="nm">'+MATS[k].n+' ×'+itemCount(k)+'<span class="sub">'+gp(itemSell(k))+' <i class="cn"></i> c/u</span></span><button class="sb" data-a="sell:'+k+':1">×1</button><button class="sb" data-a="sell:'+k+':all">Todo</button></div>').join(''):'<div class="note">No traes materiales para vender. Se sueltan al derrotar monstruos.</div>'}
  else if(tb==='Viajes'){const cur=FERRY.maps.find(m=>m.id===FERRY.here),dest=FERRY.maps.filter(m=>m!==cur&&FERRY.ok(m));
    h+='<div class="note">⚓ Estás en <b>'+(cur?cur.n:'este puerto')+'</b>. Cada viaje se paga (según el nivel del mapa más difícil) y el mismo Capitán te espera en cada puerto: para volver o ir a otro mapa, pagas otra vez.</div>';
    h+=dest.map(m=>{const p=cur?FERRY.fare(cur,m):FERRY.price(m.lv),ok=hero.lv>=m.lv&&hero.gold>=p;return '<div class="row"><span class="nm">'+m.n+'<span class="sub">'+m.info+' · Nivel mínimo '+m.lv+'</span></span><b>'+gp(p)+' <i class="cn"></i></b><button class="sb go" data-a="ferry:'+m.id+'" '+(ok?'':'disabled')+'>Zarpar</button></div>'}).join('')}
  else if(tb==='Poderes'){const R=RACES.find(x=>x.id===hero.race)||RACES[0],K=kitOf(hero.race),FXN={aoe:'daño en área',shot:'disparo',line:'embestida/línea',heal:'cura',shield:'escudo',buff:'mejora',stun:'aturde',slow:'ralentiza',hot:'cura con el tiempo',dot:'daño con el tiempo',blink:'salto',drain:'roba vida'};
    h+='<div class="note">⚔ Vocación: <b>'+VOCS[VOC()].ic+' '+VOCS[VOC()].n+'</b> ('+R.n+'). '+VOCS[VOC()].d+' Aquí ves los poderes que tendrás y a qué nivel se desbloquean. Los usas en tu barra de habilidades.</div>'+'<h4>Habilidades (suben con el uso)</h4>'+skHTML()+'<h4>Poderes</h4>'+K.map(s=>{const lock=hero.lv<s.lv||!skOk(s),fx=[...new Set(s.fx.map(e=>FXN[e.t]||e.t))].join(' + ');return '<div class="row"><span style="font-size:16px">'+s.ic+'</span><span class="nm">'+s.n+(s.q?' 📜':'')+'<span class="sub">'+fx+' · maná '+s.mp+' · recarga '+s.cd+' s'+(lock?' · 🔒 Nv '+s.lv+(s.q?' + misión «'+((QUESTS.find(x=>x.id===s.q)||{}).n||s.q)+'»':''):' · ✔ disponible')+'</span></span></div>'}).join('')}
  else if(tb==='Prey'){hero.prey=hero.prey||[];const t=hero.clock||0,pr=preyPrice();
    h+='<div class="note">🎯 Elige una criatura: durante 2 h de juego tienes un bono contra ella (+XP, +daño o -daño recibido). Tienes 2 casillas. Cambiar cuesta '+gp(pr)+'.</div>';
    for(let s=0;s<2;s++){const p=hero.prey[s];
      if(p&&p.until>t&&MOBS[p.mob]){const T=PREY_TYPES[p.type];h+='<div class="row"><span class="nm">'+T[1]+' '+MOBS[p.mob].n+'<span class="sub">'+T[0]+' +'+Math.round(p.b*100)+'% · quedan '+Math.ceil((p.until-t)/60)+' min · '+(p.kills|0)+' bajas</span></span><button class="sb" data-a="preyre:'+s+'">Cambiar</button></div>'}
      else{const o=(preyOpts[s]=preyOpts[s]||rollPrey(s));h+='<h4>Casilla '+(s+1)+' · libre</h4>'+(o?o.map(id=>'<div class="row"><span class="nm">'+MOBS[id].n+'<span class="sub">Nv '+MOBS[id].lv[0]+'–'+MOBS[id].lv[1]+'</span></span>'+Object.keys(PREY_TYPES).map(ty=>'<button class="sb" data-a="preypick:'+s+':'+id+':'+ty+'">'+PREY_TYPES[ty][1]+'</button>').join('')+'</div>').join('')+'<div class="note">⭐ +XP · ⚔ +daño · 🛡 -daño recibido</div>':'<div class="note">No hay criaturas para tu nivel.</div>')}}}
  else if(tb==='Bestiario'){const bd=bossDay(),ks=Object.keys(hero.kc||{}).filter(id=>MOBS[id]).sort((a,b)=>hero.kc[b]-hero.kc[a]);
    h+='<div class="note">👑 Jefe del día: <b>'+(bd?MOBS[bd].n:'—')+'</b>. Si lo derrotas hoy ganas +50% de XP. Cambia cada día.</div>';
    h+='<div class="note">📖 Cada criatura que mates cuenta: a 25 / 100 / 250 bajas ganas +5 / +10 / +15% de daño contra ella y oro.</div>';
    h+=ks.length?ks.slice(0,30).map(id=>{const k=hero.kc[id],nx=k<25?25:k<100?100:k<250?250:0;return '<div class="row"><span class="nm">'+MOBS[id].n+'<span class="sub">'+k+' bajas'+(nx?' · próximo bono a '+nx:' · ¡completo! +15% daño')+'</span></span></div>'}).join(''):'<div class="note">Aún no has derrotado ninguna criatura.</div>'}
  else if(tb==='Templo'){const tw=TEMPLOS.find(x=>x.npc===n.n)||TEMPLOS[0],mine=(hero.temple||'ciudad')===tw.town;
    h+='<div class="note">⛪ Eres residente de: <b>'+HOUSE_TOWNS[hero.temple||'ciudad'].n+'</b>. Al morir despiertas en el templo de tu ciudad (con las mismas pérdidas de siempre). Habla con el sacerdote de otra ciudad para mudarte allí.</div>'+(mine?'<div class="note">Ya eres residente de esta ciudad.</div>':'<div class="row"><span class="nm">Hacerme residente de '+HOUSE_TOWNS[tw.town].n+'<span class="sub">Gratis. Mientras no te mudes, siempre reapareces aquí.</span></span><button class="sb go" data-a="tbind:'+tw.town+'">Ser residente</button></div>')}
  else if(tb==='Casa')h+=houseHTML();
  else if(tb==='Muebles')h+=CASA.shopHTML();
  else if(tb==='Estatuas')h+=CASA.hallHTML();
  else if(tb==='Depot')h+=DEPOT.html();
  else if(tb==='Mercado')h+=MKT.html();
  else if(tb==='Pescar')h+=fishHTML();
  else if(tb==='Vender pescado'){const ks=Object.keys(FISH).map(fishKey).filter(k=>itemCount(k)>0),tot=ks.reduce((a,k)=>a+itemCount(k)*itemSell(k),0);
    h+=ks.length?'<div style="text-align:right;margin-bottom:4px"><button class="sb go" data-a="sellfish">Vender todo el pescado (+'+gp(tot)+' <i class="cn"></i>)</button></div>'+ks.map(k=>'<div class="row"><span style="font-size:16px">'+MATS[k].ic+'</span><span class="nm">'+MATS[k].n+' ×'+itemCount(k)+'<span class="sub">'+gp(itemSell(k))+' <i class="cn"></i> c/u</span></span><button class="sb" data-a="sell:'+k+':1">×1</button></div>').join(''):'<div class="note">No llevas pescado. ¡Lanza la caña!</div>'}
  else if(tb==='Entrenar'){
    h+='<div class="note">Cada nivel da <b>+1.5%</b> a esa estadística (hasta '+TRAIN_MAX+' niveles). Se pagan con oro, piden nivel mínimo y se conservan aunque mueras.</div>';
    h+=Object.keys(TRAIN_STATS).map(k=>{const n=trainLv(k),c=trainCost(n),rq=trainReq(n),max=n>=TRAIN_MAX;return '<div class="row"><span class="nm">'+TRAIN_STATS[k][0]+' '+TRAIN_STATS[k][1]+' <b style="color:#ffd36b">+'+(n*TRAIN_PCT*100).toFixed(1).replace('.0','')+'%</b><span class="sub">Nivel '+n+' / '+TRAIN_MAX+(max?' · Máximo':' · pide Nv '+rq)+'</span></span>'+(max?'':'<b>'+gp(c)+' <i class="cn"></i></b><button class="sb" data-a="train:'+k+'" '+(hero.gold<c||hero.lv<rq?'disabled':'')+'>Entrenar</button>')+'</div>'}).join('')}
  else if(tb==='Banco'){
    if(hero.skull){h+='<div class="note">🚫 El banco no atiende a criminales con calavera.</div>'}
    else h+='<div class="row"><span class="nm">Depositar<span class="sub">Lo que guardes aquí NO se pierde si mueres.</span></span><button class="sb" data-a="bank:dep:100">'+gp(100)+'</button><button class="sb" data-a="bank:dep:1000">'+gp(1000)+'</button><button class="sb go" data-a="bank:dep:all">Todo</button></div><div class="row"><span class="nm">Retirar</span><button class="sb" data-a="bank:wd:100">'+gp(100)+'</button><button class="sb" data-a="bank:wd:1000">'+gp(1000)+'</button><button class="sb go" data-a="bank:wd:all">Todo</button></div>'}
  else if(tb==='Reparar'){
    const rows=['head','chest','legs','boots','weapon','shield'].filter(s=>hero.eq[s]>0&&!STARTER(s+':'+hero.eq[s])),costOf=s=>Math.ceil((100-hero.dur[s])/100*gearBuy(s+':'+hero.eq[s])*.2);
    const total=rows.reduce((a,s)=>a+costOf(s),0);
    h+=rows.length?rows.map(s=>'<div class="row"><span class="nm">'+gIc(s+':'+hero.eq[s],26)+gearName(s+':'+hero.eq[s])+'<span class="sub">Desgaste: '+Math.round(hero.dur[s])+'% de durabilidad</span></span><b>'+gp(costOf(s))+' <i class="cn"></i></b><button class="sb" data-a="rep:'+s+'" '+(costOf(s)<=0||hero.gold<costOf(s)?'disabled':'')+'>Reparar</button></div>').join('')+'<div style="text-align:right;margin-top:6px"><button class="sb go" data-a="rep:all" '+(total<=0||hero.gold<total?'disabled':'')+'>Reparar todo ('+gp(total)+' <i class="cn"></i>)</button></div>':'<div class="note">No llevas equipo que se desgaste (la daga y el anillo de cobre no se rompen).</div>'}
  else if(tb==='Afinar'){
    const rows=['weapon','head','chest','legs','boots','shield'].filter(sl=>hero.eq[sl]>0&&!STARTER(sl+':'+hero.eq[sl]));
    h+='<div class="note">Afinar mejora una pieza <b>+2.5% por nivel</b> (hasta +10). El arma sube tu ataque; las 5 piezas de armadura, tu defensa (promedio). Se queda con la pieza aunque mueras o la cambies.</div>';
    h+=rows.length?rows.map(sl=>{const n=refLv(sl),c=n<REF_MAX?refCost(sl,n):0;return '<div class="row"><span class="nm">'+gIc(sl+':'+hero.eq[sl],26)+gearName(sl+':'+hero.eq[sl])+' <b style="color:#ffd36b">+'+n+'</b><span class="sub">'+(n<REF_MAX?'Siguiente: +'+(n+1):'Máximo')+'</span></span>'+(n<REF_MAX?'<b>'+gp(c)+' <i class="cn"></i></b><button class="sb" data-a="ref:'+sl+'" '+(hero.gold<c?'disabled':'')+'>Afinar</button>':'')+'</div>'}).join(''):'<div class="note">Equipa primero una pieza que no sea la básica (la daga y el anillo de cobre no se afinan).</div>'}
  else if(tb==='Forjar'){
    let rows='';for(let t=1;t<SETS.length;t++)if(SETS[t].req<=hero.lv+10&&SETS[t].req>=hero.lv-20)ALLSLOTS.forEach(s=>{const id=gid(s,t);if(hero.own.has(id))return;const rc=recipe(s,t),ok2=Object.keys(rc.mats).every(k=>itemCount(k)>=rc.mats[k])&&hero.gold>=rc.gold;
      rows+='<div class="row" style="align-items:flex-start"><span class="nm">'+gIc(id,30)+'<b>'+gearName(id)+'</b> <span class="sub" style="display:inline">Nv '+gearReq(id)+'</span><span class="sub">'+gStat(id)+'</span><span class="sub">'+Object.keys(rc.mats).map(k=>'<span style="color:'+(itemCount(k)>=rc.mats[k]?'#8ff0a8':'#ff9a9a')+'">'+icH(k,16)+itemCount(k)+'/'+rc.mats[k]+'</span>').join(' ')+' · <span style="color:'+(hero.gold>=rc.gold?'#8ff0a8':'#ff9a9a')+'">'+gp(rc.gold)+' <i class="cn"></i></span></span></span><button class="sb '+(ok2?'go':'')+'" data-a="forge:'+s+':'+t+'" '+(ok2?'':'disabled')+'>Forjar</button></div>'});
    h+=rows||'<div class="note">¡Ya forjaste todo lo que sé hacer!</div>'}
  else if(tb==='Comprar'&&info.role==='smith'){
    let rows='';for(let t=1;t<SETS.length;t++)if(SETS[t].req<=hero.lv+10&&SETS[t].req>=hero.lv-14)ALLSLOTS.forEach(s=>{const id=gid(s,t);if(hero.own.has(id))return;const pr=gearBuy(id);
      rows+='<div class="row"><span class="nm">'+gIc(id,30)+gearName(id)+'<span class="sub">'+gStat(id)+' · Requiere Nv '+gearReq(id)+'</span></span><b>'+gp(pr)+' <i class="cn"></i></b><button class="sb" data-a="buyg:'+id+'" '+(hero.gold<pr?'disabled':'')+'>Comprar</button></div>'});
    h+=(rows||'<div class="note">No tengo nada nuevo para tu nivel. Vuelve al subir.</div>')+'<div class="note">¿Poco oro? En la pestaña <b>Forjar</b> sale mucho más barato si traes los materiales (los jefes los sueltan).</div>'}
  el.innerHTML=h}
function npcAction(a){
  const p=a.split(':'),k=p[0];
  if(k==='close'){showPanel('#pNpc',false);showPanel('#pInv',false);showPanel('#pQu',false);return}
  if(k==='pot'){usePotion(p[1]);renderInv();return}
  if(!npcUI)return;
  if(k==='tab')npcUI.tab=p[1];
  else if(k==='eat'){const f=FOODS.find(x=>x.id===p[1]);if(f&&hero.gold>=f.p&&(hero.food||0)<FOOD_MAX){hero.gold-=f.p;hero.food=Math.min(FOOD_MAX,(hero.food||0)+f.t);toast(f.ic+' Comiste '+f.n.toLowerCase()+' · regeneras más rápido ('+Math.ceil(hero.food/60)+' min)',1500)}}
  else if(k==='buy'){const P=POTS[p[1]],n=+p[2],c=P.p*n;if(hero.gold>=c&&hero.lv>=P.req){if(!canCarry(p[1],n)){toast('🎒 No te cabe: capacidad '+bagW()+'/'+capMax(),1600);return}hero.gold-=c;addItem(p[1],n);toast('Compraste '+n+'× '+P.n,1200)}}
  else if(k==='train'){const st=p[1];if(TRAIN_STATS[st]){const n=trainLv(st),c=trainCost(n);if(n<TRAIN_MAX&&hero.gold>=c&&hero.lv>=trainReq(n)){hero.gold-=c;hero.train=hero.train||{};hero.train[st]=n+1;recalcStats();toast(TRAIN_STATS[st][0]+' ¡'+TRAIN_STATS[st][1]+' entrenada! +'+((n+1)*TRAIN_PCT*100).toFixed(1).replace('.0','')+'%',1800);try{saveGame()}catch(e){}}}}
  else if(k==='cast')fishCast();else if(k==='reel')fishReel();else if(k==='fcancel'){fishStop();fishSt.st='idle';fishSt.msg=''}
  else if(k==='sellfish'){let g=0;Object.keys(FISH).map(fishKey).forEach(m=>{const c=itemCount(m);if(c>0){g+=c*itemSell(m);addItem(m,-c)}});hero.gold+=g;if(g)toast('Vendiste tu pescado por '+gp(g)+' <i class="cn"></i>',1800)}
  else if(k==='hrent')CASA.rent(p[1],+p[2]);
  else if(k==='hauto'){CASA.toggleAuto();if(typeof renderNpc==='function')renderNpc()}
  else if(k==='dbuy')CASA.buy(p[1]);
  else if(k==='hstat')CASA.startTrain(p[1],'s');
  else if(k==='cpick'){const id=p[1],tp=TEMPLE_SPAWN[id];if(!CITY_PICK.some(c=>c[0]===id))return;hero.temple=id;showPanel('#pNpc',false);if(id!=='ciudad'&&tp)goTo('sur',tp.x,tp.y);toast('⛪ Ahora vives en '+HOUSE_TOWNS[id].n+'. Si mueres, despertarás en su templo.',4200);try{saveGame()}catch(e){}}
  else if(k==='pboss'){const src=TEMPLE_SPAWN[p[1]],eb=typeof EVT!=='undefined'&&EVT.active()?EVT.boss:null;if(!src||!eb||eb.hp<=0||LV.id!=='sur')return;const c=portalCost(src,{x:eb.x,y:eb.y})>>1;
    if(hero.skull)toast('☠ No puedes usar portales con calavera',2000);else if(T0-(hero.lastHit||-99)<6)toast('🌀 No en pleno combate',2000);else if(hero.gold<c)toast('🌀 Te faltan monedas ('+gp(c)+')',2200);
    else{hero.gold-=c;const a=Math.random()*6.283;let x=eb.x+Math.cos(a)*300,y=eb.y+Math.sin(a)*300;if(blocked(LV,x,y)){x=eb.x;y=eb.y+260}hero.x=x;hero.y=y;hero.target=null;toast('🌀 El portal te dejó cerca del jefe mundial',3000);showPanel('#pNpc',false);npcUI=null;try{saveGame()}catch(e){}}}
  else if(k==='fosa'){const tw=TEMPLE_SPAWN[p[2]];if(tw&&typeof FOSA!=='undefined'&&FOSA.start(p[1],tw)){showPanel('#pNpc',false);npcUI=null}}
  else if(k==='ptp'){const dst=TEMPLE_SPAWN[p[1]],src=TEMPLE_SPAWN[p[2]];if(!dst||!src||!LV||LV.id!=='sur')return;const c=portalCost(src,dst);
    if(!portalSeen(dst))toast('🌫️ Aún no has descubierto esa ciudad',2000);else if(hero.skull)toast('☠ No puedes usar portales con calavera',2000);else if(T0-(hero.lastHit||-99)<6)toast('🌀 No puedes usar el portal en pleno combate',2200);else if(hero.gold<c)toast('🌀 Te faltan monedas ('+gp(c)+')',2200);
    else{hero.gold-=c;hero.x=dst.x;hero.y=dst.y+TS;hero.target=null;toast('🌀 El portal te llevó a '+HOUSE_TOWNS[p[1]].n,3000);showPanel('#pNpc',false);npcUI=null;try{saveGame()}catch(e){}}}
  else if(k==='tbind'){if(TEMPLE_SPAWN[p[1]]){hero.temple=p[1];toast('⛪ Ahora eres residente de '+HOUSE_TOWNS[p[1]].n,2200);try{saveGame()}catch(e){}}}
  else if(k==='ddep')DEPOT.dep(p[1],p[2]);
  else if(k==='dwd')DEPOT.wd(p[1],p[2]);
  else if(k==='ddepall')DEPOT.depAll();
  else if(k==='mrefresh')MKT.refresh(true);
  else if(k==='mbuy')MKT.buy(p[1]);
  else if(k==='msell')MKT.sell(p[1]);
  else if(k==='mcancel')MKT.cancel(p[1]);
  else if(k==='hclaim')CASA.claim();
  else if(k==='hdep'||k==='hwd'){const hs=hero.house;if(hs&&houseOn()&&stashIds().includes(p[1])){hs.stash=hs.stash||{};const tot=Object.values(hs.stash).reduce((a,b)=>a+b,0);
    if(k==='hdep'){const n=Math.min(p[2]==='all'?itemCount(p[1]):1,itemCount(p[1]),HOUSE.cap-tot);if(n>0){addItem(p[1],-n);hs.stash[p[1]]=(hs.stash[p[1]]||0)+n}else if(tot>=HOUSE.cap)toast('El baúl está lleno',1500)}
    else{const n=Math.min(p[2]==='all'?(hs.stash[p[1]]||0):1,hs.stash[p[1]]||0);if(n>0){addItem(p[1],n);hs.stash[p[1]]-=n;if(hs.stash[p[1]]<=0)delete hs.stash[p[1]]}}}}
  else if(k==='buyal'){const c=soulPrice();if(hero.gold>=c&&hero.soul<3){hero.gold-=c;hero.soul++;toast('🪬 Compraste un Amuleto del Alma',1500)}}
  else if(k==='sell')sellMats(p[1],p[2]==='all');
  else if(k==='ferry'){const m=FERRY.maps.find(x=>x.id===p[1]),cur=FERRY.maps.find(x=>x.id===FERRY.here);
    if(m&&cur&&m!==cur){const p=FERRY.fare(cur,m);
      if(hero.lv<m.lv)toast('⚓ Necesitas nivel '+m.lv+' para ir a '+m.n,2400);else if(hero.gold<p)toast('⚓ Te faltan monedas para el pasaje ('+gp(p)+')',2400);
      else if(T0-(hero.lastHit||-99)<6)toast('⚓ No puedes zarpar en pleno combate',2200);
      else if(FERRY.go(m.id)){hero.gold-=p;toast('⚓ Pagaste '+gp(p)+' monedas · rumbo a '+m.n,3200);showPanel('#pNpc',false);npcUI=null}}}
  else if(k==='preypick'){const s=+p[1],id=p[2],ty=p[3];if(!PREY_TYPES[ty]||!MOBS[id])return;hero.prey=hero.prey||[];const T=PREY_TYPES[ty],b=T[2][0]+Math.random()*(T[2][1]-T[2][0]);hero.prey[s]={mob:id,type:ty,b:Math.round(b*100)/100,until:(hero.clock||0)+PREY_H,kills:0};preyOpts[s]=null;toast('🎯 Prey: '+MOBS[id].n+' '+T[0]+' +'+Math.round(hero.prey[s].b*100)+'% durante 2 h',2600);saveGame()}
  else if(k==='preyre'){const s=+p[1],c=preyPrice();if(hero.gold<c)toast('Necesitas '+gp(c)+' de oro',1600);else{hero.gold-=c;hero.prey[s]=null;preyOpts[s]=null;saveGame()}}
  else if(k==='sellall'){let g=0;Object.keys(MATS).forEach(m=>{const c=itemCount(m);if(c>0){g+=c*itemSell(m);addItem(m,-c)}});hero.gold+=g;toast('Vendiste tus materiales por '+gp(g)+' <i class="cn"></i>',1800)}
  else if(k==='bank'&&!hero.skull){if(p[1]==='dep'){const v=p[2]==='all'?hero.gold:Math.min(hero.gold,+p[2]);hero.gold-=v;hero.bank+=v}else{const v=p[2]==='all'?hero.bank:Math.min(hero.bank,+p[2]);hero.bank-=v;hero.gold+=v}}
  else if(k==='rep'){const rows=p[1]==='all'?['head','chest','legs','boots','weapon','shield']:[p[1]];let tot=0;
    rows.forEach(s=>{if(hero.eq[s]>0&&!STARTER(s+':'+hero.eq[s]))tot+=Math.ceil((100-hero.dur[s])/100*gearBuy(s+':'+hero.eq[s])*.2)});
    if(hero.gold>=tot&&tot>0){hero.gold-=tot;rows.forEach(s=>{hero.dur[s]=100});recalcStats(false);ui();toast('🔧 Equipo reparado (−'+gp(tot)+' <i class="cn"></i>)',1600)}}
  else if(k==='ref'){const sl=p[1];if(['weapon','head','chest','legs','boots','shield'].includes(sl)&&hero.eq[sl]>0&&!STARTER(sl+':'+hero.eq[sl])){const n=refLv(sl),c=refCost(sl,n);
    if(n<REF_MAX&&hero.gold>=c){hero.gold-=c;hero.ref=hero.ref||{};hero.ref[sl+':'+hero.eq[sl]]=n+1;recalcStats(false);ui();toast('⚒ '+gearName(sl+':'+hero.eq[sl])+' ahora es +'+(n+1)+' (−'+gp(c)+' <i class="cn"></i>)',2000)}}}
  else if(k==='forge'){const rc=recipe(p[1],+p[2]),id=gid(p[1],+p[2]);
    if(Object.keys(rc.mats).every(m=>itemCount(m)>=rc.mats[m])&&hero.gold>=rc.gold&&!hero.own.has(id)){Object.keys(rc.mats).forEach(m=>addItem(m,-rc.mats[m]));hero.gold-=rc.gold;giveGear(id);toast('🔨 ¡Forjaste '+gearName(id)+'!',2600)}}
  else if(k==='buyg'){const pr=gearBuy(p[1]+':'+p[2]);const id=p[1]+':'+p[2];if(hero.gold>=pr&&!hero.own.has(id)){hero.gold-=pr;giveGear(id)}}
  else if(k==='qacc')qAccept(p[1]);else if(k==='qturn')qTurn(p[1]);
  renderNpc();invDirty=true;saveGame()}
function initRpgUI(){
  ['#pNpc','#pInv','#pQu'].forEach(id=>{const e=$(id);if(e)e.addEventListener('click',ev=>{const t=ev.target.closest('[data-a]');if(t&&!t.disabled)npcAction(t.dataset.a)})});
  $('#bInv').onclick=()=>{renderInv();showPanel('#pInv')};$('#bQu').onclick=()=>{renderQuests();showPanel('#pQu')};
  $('#bPh').addEventListener('pointerdown',e=>{e.preventDefault();usePotion('hp')});$('#bPm').addEventListener('pointerdown',e=>{e.preventDefault();usePotion('mp')});
  const bm=$('#bigmap');bm.style.cursor='crosshair';bm.addEventListener('click',mapClickWalk);
  $('#talk').addEventListener('pointerdown',e=>{e.preventDefault();if($('#talk').dataset.loot){lootNearest();return}const n=nearestNpc(140);if(n)openNpc(n)})}

/* ---------- HUD: experiencia, oro, pociones, calavera, loot bag, misiones, botón Hablar ---------- */
const ARROWS=['→','↘','↓','↙','←','↖','↑','↗'];
let _hudSig='',_qSig='';
function rpgHud(){
  {const gq=hero.q.google;if(gq&&gq.s==='a'&&qComplete(questById('google')))qTurn('google')}
  const need=xpNeed(hero.lv);
  $('#xpb').style.width=Math.min(100,hero.xp/need*100).toFixed(1)+'%';$('#meGold').innerHTML=gp(hero.gold)+' '+'<i class="cn"></i>';try{$('#meGold').title=coinsTxt(hero.gold)}catch(e){}
  $('#xpb').parentNode.title='XP '+money(hero.xp)+' / '+money(need);
  const ph=potTotal('hp'),pm=potTotal('mp');$('#phn').textContent=ph;$('#pmn').textContent=pm;$('#bPh').classList.toggle('dis',ph<1);$('#bPm').classList.toggle('dis',pm<1);
  /* fichas: calavera y loot bag */
  let chips='';
  if(hero.soul>0)chips+='<span class="chip" style="border-color:#b58cff">🪬 Alma ×'+hero.soul+'</span>';
  if(hero.skull){const left=Math.max(0,hero.skullUntil-hero.clock),mm=Math.floor(left/60),ss=Math.floor(left%60);
    chips+='<span class="chip" style="border-color:'+(hero.skull==='red'?'#ff6a6a':'#fff')+'">'+(hero.skull==='red'?'🔴 Calavera roja ':'⚪ Calavera blanca ')+(left>3600?Math.ceil(left/3600)+' h':mm+':'+String(ss).padStart(2,'0'))+'</span>'}
  hero.bags.forEach(b=>{const left=Math.max(0,b.until-hero.clock),mm=Math.floor(left/60),ss=Math.floor(left%60);let dir='';
    if(b.lvl===LV.id){const a=Math.atan2(b.y-hero.y,b.x-hero.x);dir=' '+ARROWS[(Math.round(a/(Math.PI/4))+8)%8]+' '+Math.round(Math.hypot(b.x-hero.x,b.y-hero.y)/TS)+' m'}
    chips+='<span class="chip" style="border-color:'+(left<60?'#ff6a5a':'#ffd98a')+'">💼 '+mm+':'+String(ss).padStart(2,'0')+' · '+b.place+dir+'</span>'});
  if(chips!==_hudSig){_hudSig=chips;$('#chips').innerHTML=chips}
  /* misiones activas */
  const act=QUESTS.filter(q=>q.id!=='google'&&hero.q[q.id]&&hero.q[q.id].s==='a');
  const qs=act.map(q=>q.n+q.o.map((o,i)=>qObjCount(q,hero.q[q.id],i)+'/'+o.n).join(' ')).join('|');
  if(qs!==_qSig){_qSig=qs;const el=$('#qtrack');el.style.display=act.length?'block':'none';
    el.innerHTML=act.slice(0,3).map(q=>{const st=hero.q[q.id],ok2=qComplete(q);return '<div style="margin:2px 0'+(ok2?';color:#8ff0a8':'')+'">📜 <b>'+q.n+'</b>'+(ok2?' ✔ entrega a '+q.g.split(' · ')[0]:'<br><span style="opacity:.8">'+q.o.map((o,i)=>(o.t==='link'?'Conecta Google (botón ☁)':o.t==='visit'?'Visita a '+o.npc.split(' · ')[0]+' '+qObjCount(q,st,i)+'/1':o.t==='kill'?MOBS[o.id].n+' '+qObjCount(q,st,i)+'/'+o.n:MATS[o.id].n+' '+qObjCount(q,st,i)+'/'+o.n)).join(', ')+'</span>')+'</div>'}).join('')}
  /* botón Hablar */
  const nn=nearestNpc(130),tk=$('#talk');
  const cp=nearestCorpse(110);
  if(cp&&!(nn&&NPC_INFO[nn.n])&&!(lootC===cp&&$('#pLoot')&&$('#pLoot').style.display==='block')){tk.style.display='flex';tk.dataset.loot=1;tk.textContent='💀 Lootear '+cp.n+' ('+cp.items.length+')'+(IS_TOUCH?'':' (E)')}
  else if(nn&&NPC_INFO[nn.n]){tk.dataset.loot='';tk.style.display='flex';tk.textContent='💬 Hablar con '+nn.n.split(' · ')[0]+(IS_TOUCH?'':' (E)')}else{tk.dataset.loot='';tk.style.display='none'}
  if($('#pNpc').style.display==='block'&&(!npcUI||(!npcUI.city&&Math.hypot(npcUI.n.x-hero.x,npcUI.n.y-hero.y)>260)))showPanel('#pNpc',false);
  if($('#pMap').style.display==='block')drawBigMap();
  if(invDirty){if($('#pInv').style.display==='block')renderInv();if($('#pNpc').style.display==='block')renderNpc();if($('#pQu').style.display==='block')renderQuests();invDirty=false}}

/* ---------- MAPA: niebla (se descubre caminando), marcas de misión y clic para caminar ---------- */
const FOG_CELL=3,FOG_R=3.6;
function fogOf(L){
  if(L.fog)return L.fog;
  const cw=Math.ceil(L.w/FOG_CELL),ch=Math.ceil(L.h/FOG_CELL),c=document.createElement('canvas');c.width=cw;c.height=ch;
  const g=c.getContext('2d');g.fillStyle='rgba(5,7,11,1)';g.fillRect(0,0,cw,ch);
  const f={cw,ch,c,g,bits:new Uint8Array(cw*ch),last:-1,n:0};
  const s=hero.fogStr&&hero.fogStr[L.id];
  if(s&&s.length===cw*ch)for(let i=0;i<s.length;i++)if(s.charCodeAt(i)===49){f.bits[i]=1;f.n++;g.clearRect(i%cw,(i/cw)|0,1,1)}
  L.fog=f;return f}
function fogSave(){const o=Object.assign({},hero.fogStr||{});if(!LEVELS)return o;Object.keys(LEVELS).forEach(id=>{const f=LEVELS[id].fog;if(f&&f.n)o[id]=Array.from(f.bits).join('')});return o}
function revealTick(){
  if(!LV||hero.hp<=0)return;const f=fogOf(LV),cx=(hero.x/TS/FOG_CELL)|0,cy=(hero.y/TS/FOG_CELL)|0,key=cy*f.cw+cx;
  if(key===f.last)return;f.last=key;const R=Math.ceil(FOG_R);
  for(let dy=-R;dy<=R;dy++)for(let dx=-R;dx<=R;dx++){const x=cx+dx,y=cy+dy;if(x<0||y<0||x>=f.cw||y>=f.ch||dx*dx+dy*dy>FOG_R*FOG_R)continue;const i=y*f.cw+x;if(!f.bits[i]){f.bits[i]=1;f.n++;f.g.clearRect(x,y,1,1)}}}
function revealRect(L,x0,y0,x1,y1){const f=fogOf(L);for(let cy=Math.max(0,(y0/FOG_CELL)|0);cy<=Math.min(f.ch-1,(y1/FOG_CELL)|0);cy++)for(let cx=Math.max(0,(x0/FOG_CELL)|0);cx<=Math.min(f.cw-1,(x1/FOG_CELL)|0);cx++){const i=cy*f.cw+cx;if(!f.bits[i]){f.bits[i]=1;f.n++;f.g.clearRect(cx,cy,1,1)}}}
const fogSeen=(L,tx,ty)=>{const f=fogOf(L);return !!f.bits[((ty/FOG_CELL)|0)*f.cw+((tx/FOG_CELL)|0)]};
function drawFog(c,L,ox,oy,sc){
  if(DEV&&/[?&]nofog=1/.test(location.search))return;
  const f=fogOf(L);c.save();c.imageSmoothingEnabled=true;c.imageSmoothingQuality='low';c.drawImage(f.c,ox,oy,L.w*sc,L.h*sc);c.restore()}

/* marcas de misión: dónde ir (se ven aunque esa parte del mapa siga oculta) */
let _qm={t:-9,L:null,list:[]};
function sourceMobs(o){return o.t==='kill'?[o.id]:Object.keys(MOB_DROPS).filter(k=>MOB_DROPS[k].some(d=>d[0]===o.id))}
function questMarks(L){
  const now=performance.now();if(_qm.L===L.id&&now-_qm.t<1200)return _qm.list;
  const list=[],seen=new Set();
  QUESTS.forEach(q=>{const st=hero.q[q.id];
    if(st&&st.s==='a'){
      if(qComplete(q)){const n=L.npcs.find(n=>n.n===q.g);if(n)list.push({x:n.x,y:n.y,t:'turn',n:q.n});return}
      q.o.forEach((o,i)=>{if(qObjCount(q,st,i)>=o.n)return;if(o.t==='visit'){const n=L.npcs.find(n=>n.n===o.npc);if(n)list.push({x:n.x,y:n.y,t:'visit',n:q.n});return}const ids=sourceMobs(o),cand=[];
        wild.forEach(b=>{if(b.lvl!==L.id||!b.mob||!ids.includes(b.mob)||!b.spw)return;const k=q.id+':'+((b.x/TS/14)|0)+':'+((b.y/TS/14)|0);if(seen.has(k))return;seen.add(k);cand.push({x:b.x,y:b.y,t:'hunt',n:q.n,d:Math.hypot(b.x-hero.x,b.y-hero.y)})});
        cand.sort((a,b)=>a.d-b.d).slice(0,3).forEach(c=>list.push(c))})}
    else if(!st&&!q.hid&&qAvailable(q)){const n=L.npcs.find(n=>n.n===q.g);if(n&&!list.some(m=>m.t==='give'&&m.x===n.x))list.push({x:n.x,y:n.y,t:'give',n:q.n})}});
  _qm={t:now,L:L.id,list};return list}
function drawMapMarks(c,L,ox,oy,sc,big){
  const T=performance.now()/1000,list=questMarks(L);
  c.save();c.textAlign='center';c.textBaseline='middle';
  list.forEach(m=>{const x=ox+m.x/TS*sc,y=oy+m.y/TS*sc,pulse=.5+.5*Math.sin(T*4),r=(big?7:4.5)+pulse*(big?3:1.5);
    const col=m.t==='hunt'?'#ffd24a':m.t==='turn'?'#7dffb0':'#8ac8ff';
    c.globalAlpha=.35+.25*pulse;c.fillStyle=col;c.beginPath();c.arc(x,y,r+(big?4:2),0,7);c.fill();c.globalAlpha=1;
    c.fillStyle='#10131c';c.strokeStyle=col;c.lineWidth=big?2:1.5;c.beginPath();c.arc(x,y,r,0,7);c.fill();c.stroke();
    c.fillStyle=col;c.font='800 '+(big?13:8)+'px system-ui';c.fillText(m.t==='turn'?'?':'!',x,y+.5)});
  c.restore()}
/* Iconos de lugares con motivo (banco/depot, templo, herrería, alquimia, entrenamiento, inmobiliaria, puerto). Solo aparecen donde ya descubriste el mapa (niebla). Las casas no llevan icono. */
const PLACE_IC={bank:'🏦',temple:'⛪',smith:'⚒',shop:'⚗',trainer:'⚔',house:'🔑',ferry:'⚓',fish:'🎣'};
function placeIcons(L){
  if(L._pic)return L._pic;const out=[];
  (L.npcs||[]).forEach(n=>{if(n.lvl&&n.lvl!==L.id)return;const inf=NPC_INFO[n.n];if(!inf)return;let ic=PLACE_IC[inf.role];if(inf.role==='quest'&&/Palacio/.test(n.n))ic='👑';if(!ic)return;
    const tx=n.x/TS,ty=n.y/TS;if(out.some(o=>o.ic===ic&&Math.hypot(o.tx-tx,o.ty-ty)<7))return;out.push({ic,tx,ty})});
  return L._pic=out}
function drawPlaceIcons(c,L,ox,oy,sc,big){
  if(L.id!=='sur')return;const list=placeIcons(L),s=big?13:9,w=c.canvas.width,h=c.canvas.height;
  c.save();c.textAlign='center';c.textBaseline='middle';c.font=s+'px system-ui, "Apple Color Emoji", "Segoe UI Emoji"';
  list.forEach(p=>{const x=ox+p.tx*sc,y=oy+p.ty*sc;if(x<-10||y<-10||x>w+10||y>h+10)return;if(!DEV&&!fogSeen(L,p.tx|0,p.ty|0))return;
    c.fillStyle='rgba(10,14,22,.78)';c.beginPath();c.arc(x,y,s*.62,0,7);c.fill();c.fillStyle='#fff';c.fillText(p.ic,x,y+.5)});
  c.restore()}
function mapClickWalk(e){
  const c=$('#bigmap'),r=c.getBoundingClientRect(),px=(e.clientX-r.left)*c.width/r.width,py=(e.clientY-r.top)*c.height/r.height,L=LV,
    sc=Math.min(c.width/L.w,c.height/L.h),ox=(c.width-L.w*sc)/2,oy=(c.height-L.h*sc)/2,tx=(px-ox)/sc,ty=(py-oy)/sc;
  if(tx<0||ty<0||tx>=L.w||ty>=L.h)return;
  if(!DEV&&!fogSeen(L,tx|0,ty|0)){toast('🌫️ Aún no has descubierto esa parte del mapa',1800);return}
  const wx=tx*TS,wy=ty*TS;setWalk(wx,wy);hero.target=null;showPanel('#pMap',false);
  toast('🚶 Caminando hacia allá… (muévete tú para cancelar)',1800)}

addEventListener('pagehide',()=>{if(!window.__exited){try{saveGame()}catch(e){}}});
addEventListener('beforeunload',e=>{if(!window.__exited&&hero&&(hero.combatT>0||hero.skull)){e.preventDefault();e.returnValue=''}});
