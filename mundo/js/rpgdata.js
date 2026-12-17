/* Datos y formulas del RPG de Mundo de Alba (contenido original). Se usa en el juego y en el simulador de balance (node). */
(function(root){
const D={};
/* ---------- vocaciones ---------- */
// hp/mp/cap = lo que sube por nivel; sk = costo relativo de entrenar cada habilidad (menor = mas facil)
D.VOC={
 caballero:{n:'Caballero',hp:16,mp:4,cap:25,h0:150,m0:20,sk:{melee:1,dist:2.2,shield:1,mag:3.2},wpn:'espada_corta',shield:'escudo_madera',main:'melee'},
 paladin:{n:'Paladín',hp:11,mp:9,cap:20,h0:125,m0:45,sk:{melee:1.6,dist:1,shield:1.5,mag:2.4},wpn:'arco_corto',shield:null,main:'dist'},
 hechicero:{n:'Hechicero',hp:6,mp:22,cap:10,h0:90,m0:90,sk:{melee:4,dist:4,shield:4,mag:1},wpn:'vara_roble',shield:null,main:'mag'},
 druida:{n:'Druida',hp:6,mp:22,cap:10,h0:90,m0:90,sk:{melee:4,dist:4,shield:4,mag:1},wpn:'vara_roble',shield:null,main:'mag'},
 monje:{n:'Monje',hp:13,mp:7,cap:22,h0:135,m0:35,sk:{melee:1.1,dist:3,shield:1.2,mag:2.3},wpn:'garras_hierro',shield:null,main:'melee'}
};
D.SKN={melee:'Combate cuerpo a cuerpo',dist:'Combate a distancia',shield:'Defensa con escudo',mag:'Nivel mágico'};
/* ---------- experiencia ---------- */
D.xpFor=l=>l<=1?0:Math.round(22*Math.pow(l-1,2.6)+15*(l-1));          // experiencia total necesaria para el nivel l
D.lvlFromXp=xp=>{let l=1;while(D.xpFor(l+1)<=xp)l++;return l};
D.maxHp=(v,l)=>D.VOC[v].h0+(l-1)*D.VOC[v].hp;
D.maxMp=(v,l)=>D.VOC[v].m0+(l-1)*D.VOC[v].mp;
D.capOf=(v,l)=>400+(l-1)*D.VOC[v].cap*10;
// puntos necesarios para subir una habilidad desde el nivel s (melee/dist/shield empiezan en 10; mag en 0 o 1)
D.skNeed=(v,k,s)=>k==='mag'?Math.ceil(45*D.VOC[v].sk.mag*Math.pow(1.45,s)):Math.ceil(18*D.VOC[v].sk[k]*Math.pow(1.11,s-10));
/* ---------- objetos ---------- */
// t: arma | escudo | armadura | anillo | amuleto | mochila | pocion | comida | municion | misc
const I={};D.ITEMS=I;
const W=(id,n,cls,atk,rng,spd,lv,w,b,vs,voc,extra)=>I[id]=Object.assign({n,t:'arma',sl:'arma',cls,atk,rng,spd,lv,w,b,s:Math.floor(b*.4),vs,voc},extra||{});
W('daga_oxidada','Daga oxidada','melee',6,1.8,1.0,1,8,0,'Un cuchillo viejo.');
W('espada_corta','Espada corta','melee',11,1.8,1.1,1,25,45,'Ligera y fiable.',['caballero','paladin','monje']);
W('hacha_lena','Hacha de leñador','melee',14,1.8,1.25,3,45,90,'Pesada pero pega fuerte.',['caballero','paladin','monje']);
W('maza_hierro','Maza de hierro','melee',15,1.8,1.3,4,55,130,'Aplasta armaduras.',['caballero','monje']);
W('espada_larga','Espada larga','melee',17,1.9,1.15,6,40,260,'Buen equilibrio.',['caballero','paladin','monje']);
W('espada_acero','Espada de acero','melee',23,1.9,1.15,12,45,900,'Acero templado.',['caballero','paladin','monje']);
W('hacha_guerra','Hacha de guerra','melee',28,1.9,1.3,18,70,2200,'Para quien no teme al peso.',['caballero','monje']);
W('martillo_runico','Martillo rúnico','melee',36,2.0,1.35,28,90,7500,'Runas antiguas brillan en el mango.',['caballero']);
W('garras_hierro','Garras de hierro','melee',9,1.7,.9,1,12,40,'Puñales para los monjes.',['monje']);
W('garras_acero','Garras de acero','melee',20,1.7,.95,10,18,720,'Afiladas y rápidas.',['monje']);
W('garras_runicas','Garras rúnicas','melee',31,1.7,.95,24,24,5200,'Runas grabadas en cada filo.',['monje']);
W('garras_sombrias','Garras sombrías','melee',40,1.7,.95,38,28,12000,'Cortan antes de que las veas.',['monje']);
W('arco_corto','Arco corto','dist',11,6.5,1.2,1,15,45,'Usa flechas.',['paladin'],{amo:'flecha'});
W('arco_largo','Arco largo','dist',16,7.5,1.25,8,22,420,'Más alcance y fuerza.',['paladin'],{amo:'flecha'});
W('ballesta','Ballesta','dist',22,7.5,1.5,14,40,1300,'Lenta pero potente.',['paladin'],{amo:'flecha'});
W('arco_cazador','Arco de cazador','dist',29,8.5,1.2,24,26,5200,'Hecho para cazadores expertos.',['paladin'],{amo:'flecha'});
W('vara_roble','Vara de roble','vara',8,5.5,1.2,1,12,40,'Dispara chispas.',['hechicero','druida']);
W('vara_fuego','Vara de fuego','vara',13,6,1.2,7,14,380,'Escupe brasas.',['hechicero']);
W('vara_escarcha','Vara de escarcha','vara',13,6,1.2,7,14,380,'Fría al tacto.',['druida']);
W('baculo_ceniza','Báculo de ceniza','vara',19,6.5,1.2,15,22,1500,'Humo y chispas.',['hechicero']);
W('baculo_hielo','Báculo de hielo','vara',19,6.5,1.2,15,22,1500,'Cristales de hielo.',['druida']);
W('baculo_tormenta','Báculo de tormenta','vara',27,7,1.2,26,30,6000,'Truenos lejanos.',['hechicero','druida']);
const S=(id,n,def,lv,w,b,vs,voc)=>I[id]=({n,t:'escudo',sl:'escudo',def,lv,w,b,s:Math.floor(b*.4),vs,voc});
S('escudo_madera','Escudo de madera',8,1,30,40,'Tablas unidas.',['caballero','paladin','monje']);
S('escudo_hierro','Escudo de hierro',14,6,55,220,'Pesado y resistente.',['caballero','paladin','monje']);
S('escudo_acero','Escudo de acero',20,14,70,950,'Reforzado con remaches.',['caballero','paladin','monje']);
S('escudo_runico','Escudo rúnico',27,26,80,6200,'Runas de protección.',['caballero','paladin']);
const A=(id,n,sl,arm,lv,w,b,vs,voc,ex)=>I[id]=Object.assign({n,t:'armadura',sl,arm,lv,w,b,s:Math.floor(b*.4),vs,voc},ex||{});
A('gorro_cuero','Gorro de cuero','casco',1,1,10,25,'');A('casco_hierro','Casco de hierro','casco',3,5,35,130,'');A('yelmo_acero','Yelmo de acero','casco',5,12,45,620,'',['caballero','paladin','monje']);A('yelmo_runico','Yelmo rúnico','casco',7,24,50,3800,'',['caballero','paladin','monje']);
A('capucha_lana','Capucha de lana','casco',1,1,6,25,'',['hechicero','druida'],{mp:10});A('capucha_encantada','Capucha encantada','casco',3,12,8,900,'',['hechicero','druida'],{mp:40});
A('jubon_acolchado','Jubón acolchado','peto',2,1,40,30,'');A('cota_malla','Cota de malla','peto',5,6,110,260,'',['caballero','paladin','monje']);A('peto_acero','Peto de acero','peto',8,14,170,1100,'',['caballero','paladin']);A('peto_reforzado','Peto reforzado','peto',11,26,200,5400,'',['caballero','paladin']);
A('tunica_lana','Túnica de lana','peto',1,1,15,30,'',['hechicero','druida','monje']);A('tunica_encantada','Túnica encantada','peto',3,10,20,950,'',['hechicero','druida'],{mp:60});A('tunica_monje','Túnica de monje','peto',4,8,25,420,'',['monje'],{hp:40});
A('pantalon_cuero','Pantalón de cuero','piernas',1,1,15,25,'');A('grebas_hierro','Grebas de hierro','piernas',3,6,60,160,'',['caballero','paladin','monje']);A('grebas_acero','Grebas de acero','piernas',5,14,80,750,'',['caballero','paladin']);
A('botas_cuero','Botas de cuero','botas',1,1,12,20,'');A('botas_hierro','Botas de hierro','botas',2,8,40,210,'',['caballero','paladin','monje']);
I.anillo_cobre={n:'Anillo de cobre',t:'anillo',sl:'anillo',hp:25,lv:1,w:2,b:150,s:60,vs:'Un poco de vigor.'};
I.anillo_vigor={n:'Anillo de vigor',t:'anillo',sl:'anillo',hp:90,lv:12,w:2,b:1100,s:440,vs:'Vida extra.'};
I.anillo_poder={n:'Anillo de poder',t:'anillo',sl:'anillo',atk:3,lv:20,w:2,b:3200,s:1300,vs:'Aumenta el daño base.'};
I.amuleto_hueso={n:'Amuleto de hueso',t:'amuleto',sl:'amuleto',arm:1,mp:15,lv:1,w:3,b:140,s:55,vs:'Tallado en hueso.'};
I.amuleto_lobo={n:'Colmillo engarzado',t:'amuleto',sl:'amuleto',arm:2,hp:40,lv:10,w:3,b:900,s:360,vs:'Colmillo de lobo alfa.'};
I.mochila_tela={n:'Mochila de tela',t:'mochila',sl:'mochila',slots:12,lv:1,w:15,b:40,s:15,vs:'+12 espacios.'};
I.mochila_cuero={n:'Mochila de cuero',t:'mochila',sl:'mochila',slots:20,lv:5,w:25,b:350,s:140,vs:'+20 espacios.'};
I.mochila_viajero={n:'Mochila de viajero',t:'mochila',sl:'mochila',slots:30,lv:15,w:30,b:2400,s:900,vs:'+30 espacios.'};
// consumibles
I.pocion_vida_p={n:'Poción de vida pequeña',t:'pocion',heal:70,cd:1.5,st:1,w:10,b:25,s:8,vs:'Recupera 70 de vida.'};
I.pocion_vida_m={n:'Poción de vida',t:'pocion',heal:180,cd:1.5,st:1,w:12,b:75,s:25,lv:10,vs:'Recupera 180 de vida.'};
I.pocion_vida_g={n:'Poción de vida grande',t:'pocion',heal:420,cd:1.5,st:1,w:15,b:190,s:60,lv:25,vs:'Recupera 420 de vida.'};
I.pocion_mana_p={n:'Poción de maná pequeña',t:'pocion',mana:60,cd:1.5,st:1,w:10,b:30,s:10,vs:'Recupera 60 de maná.'};
I.pocion_mana_m={n:'Poción de maná',t:'pocion',mana:160,cd:1.5,st:1,w:12,b:85,s:28,lv:10,vs:'Recupera 160 de maná.'};
I.pan={n:'Pan',t:'comida',food:50,st:1,w:5,b:6,s:2,vs:'Regenera poco a poco durante 50 s.'};
I.carne={n:'Carne asada',t:'comida',food:90,st:1,w:8,b:14,s:5,vs:'Regenera durante 90 s.'};
I.manzana={n:'Manzana',t:'comida',food:30,st:1,w:3,b:4,s:1,vs:'Regenera durante 30 s.'};
I.flecha={n:'Flecha',t:'municion',st:1,w:1,b:2,s:1,vs:'Munición de arco y ballesta.'};
// botin sin uso directo (se vende)
const M=(id,n,s,w,vs)=>I[id]=({n,t:'misc',st:1,w,s,vs:vs||'Se vende a un mercader.'});
M('piel_lobo','Piel de lobo',9,6);M('colmillo_lobo','Colmillo de lobo',14,2);M('hueso_viejo','Hueso viejo',6,4);M('craneo_roto','Cráneo roto',18,5);M('colmillo_orco','Colmillo de orco',22,3);M('trapo_sucio','Trapo sucio',3,2);M('hierro_chatarra','Chatarra de hierro',12,8);M('gema_turbia','Gema turbia',60,1);M('gema_clara','Gema clara',220,1);M('corona_rota','Corona rota',900,10,'Una joya de un rey caído.');M('carta_sellada','Carta sellada',0,1,'Una carta para entregar.');M('cuerno_orco','Cuerno de jefe orco',250,5);
/* economía: precios de venta más bajos y pociones algo más caras */
for(const k in I){const d=I[k];if(d.t==='misc')d.s=Math.max(1,Math.round(d.s*.6));else if(d.t==='pocion')d.b=Math.round(d.b*1.4);else if(d.s)d.s=Math.max(1,Math.round(d.s*.65))}
/* ---------- hechizos ---------- */
// k: dmg (rango) | aoe | heal | strike (golpe cuerpo a cuerpo potenciado) | buff. cd en segundos, mp = coste
D.SPELLS={
 caballero:[
  {id:'golpe_brutal',n:'Golpe brutal',lv:8,mp:25,cd:5,k:'strike',mul:1.8,vs:'Un golpe cuerpo a cuerpo con 180% de daño.'},
  {id:'grito_guerra',n:'Grito de guerra',lv:14,mp:40,cd:20,k:'buff',buff:{atk:.3},dur:10,vs:'+30% de daño durante 10 s.'},
  {id:'piel_roca',n:'Piel de roca',lv:20,mp:50,cd:25,k:'buff',buff:{arm:8},dur:12,vs:'+8 de armadura durante 12 s.'},
  {id:'torbellino',n:'Torbellino',lv:28,mp:80,cd:8,k:'aoe',r:2.2,mul:1.1,melee:1,vs:'Golpea a todos a tu alrededor.'},
  {id:'tajo_grave',n:'Tajo grave',lv:34,mp:60,cd:6,k:'strike',mul:2.4,vs:'Un tajo con 240% de daño.'},
  {id:'muro_acero',n:'Muro de acero',lv:38,mp:90,cd:30,k:'buff',buff:{arm:14},dur:12,vs:'+14 de armadura durante 12 s.'},
  {id:'furia',n:'Furia',lv:42,mp:100,cd:28,k:'buff',buff:{atk:.5},dur:10,vs:'+50% de daño durante 10 s.'},
  {id:'terremoto',n:'Terremoto',lv:46,mp:140,cd:10,k:'aoe',r:3,mul:1.7,melee:1,vs:'Sacude el suelo y golpea fuerte a todos cerca.'}],
 paladin:[
  {id:'disparo_certero',n:'Disparo certero',lv:8,mp:25,cd:5,k:'strike',mul:1.7,ranged:1,vs:'Un disparo con 170% de daño.'},
  {id:'cura_menor',n:'Cura menor',lv:10,mp:30,cd:2,k:'heal',a:30,b:2.2,vs:'Recupera vida.'},
  {id:'lluvia_flechas',n:'Lluvia de flechas',lv:20,mp:70,cd:8,k:'aoe',r:3,mul:1,ranged:1,vs:'Flechas sobre un grupo.'},
  {id:'rayo_luz',n:'Rayo de luz',lv:26,mp:60,cd:4,k:'dmg',lo:.8,hi:1.9,a:20,vs:'Daño sagrado a distancia.'},
  {id:'tiro_doble',n:'Tiro doble',lv:32,mp:60,cd:6,k:'strike',mul:2.2,ranged:1,vs:'Dos flechas juntas, 220% de daño.'},
  {id:'curacion_santa',n:'Curación santa',lv:34,mp:80,cd:3,k:'heal',a:120,b:4.5,vs:'Recupera mucha vida.'},
  {id:'granizo_flechas',n:'Granizo de flechas',lv:40,mp:120,cd:8,k:'aoe',r:3.4,mul:1.6,ranged:1,vs:'Una lluvia densa de flechas.'},
  {id:'juicio',n:'Juicio',lv:46,mp:130,cd:5,k:'dmg',lo:1.5,hi:2.8,a:40,vs:'Daño sagrado muy fuerte a distancia.'}],
 hechicero:[
  {id:'dardo_arcano',n:'Dardo arcano',lv:1,mp:10,cd:2,k:'dmg',lo:.9,hi:1.5,a:3,vs:'Un dardo de energía.'},
  {id:'llamarada',n:'Llamarada',lv:8,mp:35,cd:3,k:'dmg',lo:1.3,hi:2.4,a:10,vs:'Fuego a distancia.'},
  {id:'onda_choque',n:'Onda de choque',lv:15,mp:70,cd:6,k:'aoe',r:3.2,mul:1.4,self:1,vs:'Explosión a tu alrededor.'},
  {id:'tormenta_fuego',n:'Tormenta de fuego',lv:26,mp:130,cd:8,k:'aoe',r:4,mul:2.2,self:1,vs:'Un mar de fuego.'},
  {id:'rayo_hielo',n:'Rayo de hielo',lv:32,mp:80,cd:4,k:'dmg',lo:1.9,hi:3.2,a:20,vs:'Un rayo helado a distancia.'},
  {id:'meteoro',n:'Meteoro',lv:36,mp:180,cd:10,k:'aoe',r:4.4,mul:2.8,self:1,vs:'Una lluvia de rocas ardientes.'},
  {id:'escudo_mana',n:'Escudo mágico',lv:40,mp:100,cd:30,k:'buff',buff:{arm:10},dur:12,vs:'+10 de armadura durante 12 s.'},
  {id:'cataclismo',n:'Cataclismo arcano',lv:46,mp:260,cd:12,k:'aoe',r:5,mul:3.4,self:1,vs:'Una explosión enorme a tu alrededor.'}],
 druida:[
  {id:'espina_helada',n:'Espina helada',lv:1,mp:10,cd:2,k:'dmg',lo:.9,hi:1.5,a:3,vs:'Una espina de hielo.'},
  {id:'sanar',n:'Sanar',lv:4,mp:25,cd:2,k:'heal',a:40,b:3,vs:'Recupera vida.'},
  {id:'tormenta_escarcha',n:'Tormenta de escarcha',lv:15,mp:70,cd:6,k:'aoe',r:3.2,mul:1.4,self:1,vs:'Hielo a tu alrededor.'},
  {id:'sanar_mucho',n:'Sanación profunda',lv:22,mp:70,cd:3,k:'heal',a:140,b:5,vs:'Recupera mucha vida.'},
  {id:'enredadera',n:'Enredadera',lv:30,mp:60,cd:4,k:'dmg',lo:1.6,hi:2.8,a:16,vs:'Raíces que golpean a distancia.'},
  {id:'lluvia_curativa',n:'Lluvia curativa',lv:34,mp:90,cd:4,k:'heal',a:170,b:5.5,vs:'Recupera mucha vida.'},
  {id:'ventisca',n:'Ventisca',lv:40,mp:150,cd:8,k:'aoe',r:4.4,mul:2.6,self:1,vs:'Una tormenta de hielo a tu alrededor.'},
  {id:'regeneracion_total',n:'Regeneración total',lv:46,mp:160,cd:5,k:'heal',a:260,b:7,vs:'Recupera una enorme cantidad de vida.'}],
 monje:[
  {id:'punio_ardiente',n:'Puño ardiente',lv:8,mp:25,cd:5,k:'strike',mul:1.7,vs:'Golpe con fuego, 170% de daño.'},
  {id:'sanar_monje',n:'Respiro',lv:6,mp:25,cd:3,k:'heal',a:30,b:2.4,vs:'Recupera vida.'},
  {id:'rafaga',n:'Ráfaga',lv:16,mp:50,cd:7,k:'aoe',r:2.2,mul:1.2,melee:1,vs:'Golpea a todos cerca de ti.'},
  {id:'piel_hierro',n:'Piel de hierro',lv:24,mp:60,cd:25,k:'buff',buff:{arm:7},dur:12,vs:'+7 de armadura durante 12 s.'},
  {id:'palma_trueno',n:'Palma de trueno',lv:30,mp:55,cd:6,k:'strike',mul:2.2,vs:'Golpe con 220% de daño.'},
  {id:'meditar',n:'Meditar',lv:34,mp:70,cd:4,k:'heal',a:100,b:4,vs:'Recupera vida.'},
  {id:'torbellino_monje',n:'Danza del viento',lv:40,mp:100,cd:8,k:'aoe',r:2.8,mul:1.8,melee:1,vs:'Golpea fuerte a todos cerca de ti.'},
  {id:'cuerpo_piedra',n:'Cuerpo de piedra',lv:46,mp:110,cd:30,k:'buff',buff:{arm:14},dur:14,vs:'+14 de armadura durante 14 s.'}]
};
/* ---------- monstruos ---------- */
// base = modelo (orco|esqueleto|lobo), sc = escala extra, tint = color multiplicado, tier = zona de peligro (0..3)
D.MON={
 lobezno:{n:'Lobezno',base:'lobo',sc:.8,hp:28,dmin:2,dmax:6,arm:0,xp:12,tier:0,w:10,tint:0xcfcfcf,gold:[0,4],loot:[['piel_lobo',.5,1,1],['carne',.15,1,1],['colmillo_lobo',.12,1,1]]},
 lobo:{n:'Lobo gris',base:'lobo',sc:1,hp:60,dmin:4,dmax:11,arm:1,xp:30,tier:0,w:8,gold:[0,8],loot:[['piel_lobo',.6,1,2],['colmillo_lobo',.3,1,1],['carne',.25,1,1],['pocion_vida_p',.04,1,1]]},
 lobo_alfa:{n:'Lobo alfa',base:'lobo',sc:1.35,hp:170,dmin:9,dmax:22,arm:3,xp:115,tier:2,w:3,tint:0x55545e,gold:[5,30],loot:[['piel_lobo',1,2,3],['colmillo_lobo',.7,1,2],['amuleto_lobo',.04,1,1],['pocion_vida_m',.12,1,1]]},
 esqueleto:{n:'Esqueleto',base:'esqueleto',sc:1,hp:80,dmin:4,dmax:12,arm:2,xp:42,tier:1,w:8,gold:[2,15],loot:[['hueso_viejo',.7,1,3],['craneo_roto',.2,1,1],['espada_corta',.05,1,1],['flecha',.2,3,9],['gorro_cuero',.06,1,1]]},
 esqueleto_guerrero:{n:'Esqueleto guerrero',base:'esqueleto',sc:1.1,hp:190,dmin:9,dmax:24,arm:5,xp:125,tier:2,w:5,tint:0x8aa3c8,gold:[10,50],loot:[['hueso_viejo',.8,2,4],['craneo_roto',.4,1,1],['casco_hierro',.08,1,1],['escudo_hierro',.05,1,1],['espada_larga',.04,1,1],['gema_turbia',.1,1,1]]},
 rey_esqueleto:{n:'Rey esqueleto',base:'esqueleto',sc:1.35,hp:620,dmin:22,dmax:52,arm:9,xp:480,tier:3,w:1,tint:0xd9c27a,gold:[80,260],boss:1,loot:[['corona_rota',.5,1,1],['gema_clara',.4,1,2],['yelmo_acero',.12,1,1],['peto_acero',.1,1,1],['espada_acero',.1,1,1],['pocion_vida_g',.3,1,2]]},
 orco:{n:'Orco',base:'orco',sc:1,hp:95,dmin:5,dmax:14,arm:2,xp:48,tier:1,w:8,gold:[3,22],loot:[['colmillo_orco',.5,1,2],['trapo_sucio',.4,1,2],['hacha_lena',.06,1,1],['pan',.3,1,2],['jubon_acolchado',.05,1,1],['pocion_vida_p',.08,1,1]]},
 orco_bruto:{n:'Orco bruto',base:'orco',sc:1.12,hp:230,dmin:10,dmax:26,arm:4,xp:140,tier:2,w:5,tint:0xe0a79a,gold:[15,70],loot:[['colmillo_orco',.8,1,3],['hierro_chatarra',.4,1,2],['maza_hierro',.06,1,1],['cota_malla',.06,1,1],['grebas_hierro',.06,1,1],['pocion_vida_m',.12,1,1]]},
 lobo_sombra:{n:'Lobo sombrío',base:'lobo',sc:1.5,hp:480,dmin:18,dmax:40,arm:7,xp:300,tier:3,w:6,tint:0x2a2a3a,gold:[20,90],loot:[['piel_lobo',1,2,4],['colmillo_lobo',.9,1,3],['amuleto_lobo',.06,1,1],['gema_turbia',.15,1,1],['pocion_vida_m',.15,1,1]]},
 esqueleto_noble:{n:'Esqueleto noble',base:'esqueleto',sc:1.25,hp:650,dmin:24,dmax:52,arm:11,xp:430,tier:3,w:6,tint:0xb7a8d8,gold:[40,160],loot:[['hueso_viejo',.9,2,5],['craneo_roto',.5,1,2],['gema_turbia',.3,1,1],['gema_clara',.06,1,1],['yelmo_acero',.07,1,1],['peto_reforzado',.04,1,1],['pocion_mana_g',.1,1,1]]},
 orco_destructor:{n:'Orco destructor',base:'orco',sc:1.3,hp:820,dmin:30,dmax:62,arm:14,xp:560,tier:3,w:6,tint:0x8c3a30,gold:[50,200],loot:[['colmillo_orco',.9,2,4],['hierro_chatarra',.6,1,3],['hacha_guerra',.05,1,1],['escudo_acero',.06,1,1],['grebas_acero',.06,1,1],['pocion_vida_g',.12,1,1],['gema_clara',.05,1,1]]},
 jefe_orco:{n:'Jefe orco',base:'orco',sc:1.3,hp:560,dmin:20,dmax:46,arm:8,xp:420,tier:3,w:1,tint:0xb06a50,gold:[60,220],boss:1,loot:[['cuerno_orco',.8,1,1],['hacha_guerra',.12,1,1],['peto_acero',.1,1,1],['escudo_acero',.1,1,1],['gema_clara',.3,1,1],['pocion_vida_g',.3,1,2]]}
};
// peso por zona: que monstruos aparecen en cada nivel de peligro (tier 0 cerca de ciudades; 3 lejos)
D.tierOf=d=>d<70?0:d<150?1:d<280?2:3;
/* ---------- tiendas ---------- */
D.SHOP={
 npc_merchant:{n:'Mercader',buy:['pan','manzana','carne','pocion_vida_p','pocion_vida_m','pocion_mana_p','pocion_mana_m','pocion_vida_g','flecha','mochila_tela','mochila_cuero','mochila_viajero','amuleto_hueso','anillo_cobre'],sellAll:1},
 npc_smith:{n:'Herrero',buy:['espada_corta','hacha_lena','maza_hierro','espada_larga','espada_acero','hacha_guerra','garras_hierro','garras_acero','garras_runicas','garras_sombrias','escudo_madera','escudo_hierro','escudo_acero','casco_hierro','yelmo_acero','cota_malla','peto_acero','grebas_hierro','grebas_acero','botas_hierro'],sell:['arma','escudo','armadura','misc']},
 npc_mage:{n:'Maga',buy:['vara_roble','vara_fuego','vara_escarcha','baculo_ceniza','baculo_hielo','capucha_lana','capucha_encantada','tunica_lana','tunica_encantada','tunica_monje','pocion_mana_p','pocion_mana_m','anillo_vigor'],sell:['arma','armadura','anillo','amuleto','misc']},
 npc_keeper:{n:'Tabernero',buy:['pan','carne','manzana','gorro_cuero','jubon_acolchado','pantalon_cuero','botas_cuero','arco_corto','arco_largo','ballesta','flecha'],sell:['comida','misc']}
};
/* ---------- misiones ---------- */
// npc: quien la da y la recibe. kind: kill {m:id|[ids],n} | item {i,n} | talk (entregar carta a otro npc)
D.XPMUL=.5;D.GOLDMUL=.4;   // ritmo del juego: experiencia y oro de monstruos (ajustado con el simulador)
D.QUESTS=[
 {id:'q_lobos',npc:'npc_keeper',n:'Lobos en el camino',lv:1,txt:'Los lobos acechan a los viajeros. Elimina 6 lobos grises o lobeznos.',kind:'kill',m:['lobo','lobezno'],cnt:6,xp:120,gold:90,item:['pan',3],done:'Gracias, las rutas estarán más tranquilas.'},
 {id:'q_huesos',npc:'npc_monk',n:'Descanso para los muertos',lv:3,txt:'Trae 8 huesos viejos para darles sepultura.',kind:'item',i:'hueso_viejo',cnt:8,xp:220,gold:140,item:['pocion_vida_p',3],done:'Que descansen en paz.'},
 {id:'q_carta',npc:'npc_postmaster',n:'Carta urgente',lv:2,txt:'Entrega esta carta al Banquero. Te espera.',kind:'talk',to:'npc_banker',give:['carta_sellada',1],xp:90,gold:60,done:'¡Excelente! Tu entrega fue rápida.'},
 {id:'q_orcos',npc:'npc_guard',n:'Campamento orco',lv:6,txt:'Elimina 10 orcos de cualquier tipo antes de que ataquen la ciudad.',kind:'kill',m:['orco','orco_bruto','jefe_orco'],cnt:10,xp:600,gold:450,item:['escudo_hierro',1],done:'Buen trabajo. La guardia te lo agradece.'},
 {id:'q_chatarra',npc:'npc_smith',n:'Hierro para la forja',lv:8,txt:'Necesito 6 chatarras de hierro. Los orcos brutos suelen llevarlas.',kind:'item',i:'hierro_chatarra',cnt:6,xp:700,gold:520,item:['espada_larga',1],done:'Con esto forjo algo bueno.'},
 {id:'q_gemas',npc:'npc_mage',n:'Polvo de gema',lv:10,txt:'Tráeme 3 gemas turbias para mis experimentos.',kind:'item',i:'gema_turbia',cnt:3,xp:900,gold:700,item:['anillo_vigor',1],done:'Perfectas. Toma tu pago.'},
 {id:'q_esqueletos',npc:'npc_librarian',n:'Archivo profanado',lv:12,txt:'Destruye 12 esqueletos de cualquier tipo que merodean por las ruinas.',kind:'kill',m:['esqueleto','esqueleto_guerrero','rey_esqueleto'],cnt:12,xp:1800,gold:1100,item:['pocion_mana_m',5],done:'Los archivos están a salvo.'},
 {id:'q_alfa',npc:'npc_merchant',n:'El alfa de la manada',lv:15,txt:'Un lobo alfa ataca mis caravanas. Acaba con 2 de ellos.',kind:'kill',m:['lobo_alfa'],cnt:2,xp:2600,gold:1800,item:['mochila_viajero',1],done:'Mis caravanas te deben la vida.'},
 {id:'q_rey',npc:'npc_guard',n:'La corona rota',lv:22,txt:'Un Rey esqueleto vaga lejos de la ciudad. Tráeme su corona rota.',kind:'item',i:'corona_rota',cnt:1,xp:9000,gold:6000,item:['yelmo_runico',1],done:'Eres un héroe de Alba.'},
 {id:'q_lobeznos',npc:'npc_merchant',n:'Crías en el camino',lv:1,txt:'Los lobeznos asustan a mis mulas. Elimina 8 lobeznos.',kind:'kill',m:['lobezno'],cnt:8,xp:80,gold:60,item:['pan',2],done:'Mis mulas por fin descansan.'},
 {id:'q_pieles',npc:'npc_smith',n:'Pieles para el curtidor',lv:2,txt:'Necesito 6 pieles de lobo para unos forros.',kind:'item',i:'piel_lobo',cnt:6,xp:140,gold:100,item:['gorro_cuero',1],done:'Buenas pieles. Toma tu paga.'},
 {id:'q_colmillos',npc:'npc_mage',n:'Colmillos para tinturas',lv:4,txt:'Tráeme 5 colmillos de lobo para mis tinturas.',kind:'item',i:'colmillo_lobo',cnt:5,xp:260,gold:180,item:['pocion_mana_p',3],done:'Justo lo que necesitaba.'},
 {id:'q_carta2',npc:'npc_banker',n:'Respuesta del comerciante',lv:3,txt:'Lleva este sobre al Comerciante. Pagará tu esfuerzo.',kind:'talk',to:'npc_merchant',give:['carta_sellada',1],xp:120,gold:90,done:'Gracias por la entrega.'},
 {id:'q_craneos',npc:'npc_monk',n:'Cráneos que reposar',lv:7,txt:'Reúne 4 cráneos rotos para enterrarlos con honra.',kind:'item',i:'craneo_roto',cnt:4,xp:480,gold:330,item:['amuleto_hueso',1],done:'La paz vuelve al cementerio.'},
 {id:'q_colmillos_orco',npc:'npc_merchant',n:'Trofeos de guerra',lv:9,txt:'Los mercenarios pagan bien por 8 colmillos de orco.',kind:'item',i:'colmillo_orco',cnt:8,xp:760,gold:560,item:['pocion_vida_m',3],done:'Negocio cerrado. Aquí tienes.'},
 {id:'q_guerreros',npc:'npc_guard',n:'Guerreros sin descanso',lv:11,txt:'Destruye 6 esqueletos guerreros que patrullan fuera de la ciudad.',kind:'kill',m:['esqueleto_guerrero'],cnt:6,xp:1300,gold:900,item:['casco_hierro',1],done:'La frontera respira.'},
 {id:'q_jefe_orco',npc:'npc_guard',n:'El jefe de la horda',lv:18,txt:'Derrota a un jefe orco y trae su cuerno como prueba.',kind:'item',i:'cuerno_orco',cnt:1,xp:4200,gold:3000,item:['hacha_guerra',1],done:'La horda queda sin líder.'},
 {id:'q_gemas_claras',npc:'npc_mage',n:'Gemas de poder',lv:20,txt:'Consigue 2 gemas claras. Las llevan los jefes más fuertes.',kind:'item',i:'gema_clara',cnt:2,xp:5200,gold:3600,item:['anillo_poder',1],done:'Con esto, mi magia será mayor.'},
 {id:'q_alfas',npc:'npc_keeper',n:'Manadas de las cuevas',lv:24,txt:'Elimina 6 lobos alfa que vigilan las cuevas.',kind:'kill',m:['lobo_alfa'],cnt:6,xp:7600,gold:5000,item:['pocion_vida_g',4],done:'Las cuevas quedan despejadas.'},
 {id:'q_brutos',npc:'npc_guard',n:'Fuerzas de choque',lv:27,txt:'Elimina 15 orcos brutos antes de que reúnan otra horda.',kind:'kill',m:['orco_bruto'],cnt:15,xp:11000,gold:7000,item:['peto_acero',1],done:'Una amenaza menos.'},
 {id:'q_archivo2',npc:'npc_librarian',n:'Guardia eterna',lv:31,txt:'Destruye 20 esqueletos guerreros que custodian criptas olvidadas.',kind:'kill',m:['esqueleto_guerrero'],cnt:20,xp:16000,gold:10000,item:['pocion_mana_g',4],done:'El archivo queda protegido.'},
 {id:'q_dos_jefes',npc:'npc_keeper',n:'Cazador de jefes',lv:36,txt:'Derrota a 2 jefes orcos.',kind:'kill',m:['jefe_orco'],cnt:2,xp:26000,gold:16000,item:['escudo_runico',1],done:'Tu nombre se cantará en Alba.'}
];
/* ---------- invasiones ---------- */
D.RAIDS=[
 {id:'r_orcos',n:'Invasión orca',warn:'Una horda de orcos se acerca a',waves:[['orco',6],['orco_bruto',3],['jefe_orco',1]],xp:0},
 {id:'r_huesos',n:'Alzamiento de huesos',warn:'Los muertos despiertan cerca de',waves:[['esqueleto',7],['esqueleto_guerrero',3],['rey_esqueleto',1]],xp:0},
 {id:'r_manada',n:'Manada hambrienta',warn:'Una manada de lobos ronda',waves:[['lobo',8],['lobo_alfa',3]],xp:0}
];
/* ---------- alquimia, runas, entrenamiento ---------- */
I.frasco_vacio={n:'Frasco vacío',t:'frasco',st:1,w:3,b:5,s:5,vs:'Se vende de vuelta a la mesa de alquimia por 5 de oro.'};
I.pocion_vida_u={n:'Poción de vida suprema',t:'pocion',heal:800,cd:1.5,st:1,w:20,b:380,s:120,lv:40,voc:['caballero','paladin','monje'],vs:'Recupera 800 de vida.'};
I.pocion_mana_g={n:'Poción de maná grande',t:'pocion',mana:340,cd:1.5,st:1,w:15,b:190,s:60,lv:30,voc:['hechicero','druida','paladin','monje'],vs:'Recupera 340 de maná.'};
I.pocion_esp_m={n:'Poción de espíritu',t:'pocion',heal:130,mana:70,cd:1.5,st:1,w:12,b:120,s:40,lv:18,voc:['paladin','monje'],vs:'Recupera 130 de vida y 70 de maná.'};
I.pocion_esp_g={n:'Poción de espíritu grande',t:'pocion',heal:320,mana:170,cd:1.5,st:1,w:15,b:270,s:90,lv:32,voc:['paladin','monje'],vs:'Recupera 320 de vida y 170 de maná.'};
I.runa_vacia={n:'Runa vacía',t:'misc',st:1,w:2,b:10,s:3,vs:'Se convierte en runa con un hechizo de conjuro (pestaña Magia).'};
// rk: heal | aoe | dmg. mlv = nivel mágico mínimo para usarla
I.runa_cura={n:'Runa de curación',t:'runa',st:1,w:2,b:45,s:20,rk:'heal',a:60,rb:4,mlv:6,vs:'Cura vida según tu nivel mágico.'};
I.runa_explosion={n:'Runa de explosión',t:'runa',st:1,w:2,b:70,s:30,rk:'aoe',a:14,r:2.6,mul:1.4,mlv:8,vs:'Explota sobre el objetivo y los cercanos.'};
I.runa_muerte={n:'Runa de muerte súbita',t:'runa',st:1,w:2,b:180,s:70,rk:'dmg',a:50,mul:2.6,mlv:14,vs:'Un golpe devastador a un objetivo.'};
D.CONJ=[
 {id:'c_cura',n:'Runa de curación',rune:'runa_cura',lv:12,mp:70,soul:1,voc:['druida','paladin']},
 {id:'c_expl',n:'Runa de explosión',rune:'runa_explosion',lv:16,mp:110,soul:2,voc:['hechicero','druida','paladin']},
 {id:'c_muerte',n:'Runa de muerte súbita',rune:'runa_muerte',lv:28,mp:250,soul:3,voc:['hechicero','druida']}];
D.SOUL={max:100,regen:60};   // 1 punto de alma cada 60 s
// armas de entrenamiento: 500 cargas, una carga cada 2 s sobre el muñeco
const TW=(id,n,k,b)=>I[id]={n,t:'entren',k,ch:500,w:25,b,s:Math.floor(b*.2),vs:'Úsala en un muñeco de entrenamiento: 500 cargas.'};
TW('ent_melee','Espada de entrenamiento','melee',4500);TW('ent_dist','Arco de entrenamiento','dist',4500);TW('ent_escudo','Escudo de entrenamiento','shield',4500);TW('ent_vara','Vara de entrenamiento','mag',5200);
D.trainPts=(v,k,l)=>D.skNeed(v,k,l)/(40+8*l);          // puntos por carga (a nivel l de la habilidad)
D.OFF={rate:250,maxH:12,minMin:10};                      // entrenamiento fuera de linea: cargas-equivalentes por hora
D.SHOP.npc_merchant.buy=['pan','manzana','carne','pocion_vida_p','pocion_mana_p','flecha','mochila_tela','mochila_cuero','mochila_viajero','amuleto_hueso','anillo_cobre'];
D.SHOP.npc_smith.buy.push('ent_melee','ent_dist','ent_escudo');D.SHOP.npc_mage.buy.push('ent_vara');
D.SHOP.alq={n:'Mesa de alquimia',buy:['frasco_vacio','pocion_vida_p','pocion_vida_m','pocion_vida_g','pocion_vida_u','pocion_mana_p','pocion_mana_m','pocion_mana_g','pocion_esp_m','pocion_esp_g','runa_vacia','runa_cura','runa_explosion','runa_muerte'],sell:['pocion','runa','frasco']};
/* ---------- stamina (minutos; 42 h) ---------- */
D.STAM={max:2520,full:2340,low:840};
D.stamMul=m=>m>=D.STAM.full?1.5:m<=D.STAM.low?.5:1;
D.stamOffline=(m,mins)=>{if(mins<10)return m;let t=mins-10,x=m;while(t>0&&x<D.STAM.max){const lim=x<D.STAM.full?D.STAM.full:D.STAM.max,r=x<D.STAM.full?3:6,need=(lim-x)*r;if(t>=need){t-=need;x=lim}else{x+=t/r;t=0}}return Math.min(D.STAM.max,x)};
/* ---------- grupos: experiencia compartida ---------- */
// miembros: [{id,lvl,voc,act (s desde su ultima accion util),d (distancia al lider)}]
D.partyBonus=n=>[0,.2,.3,.6,1][Math.min(4,n)];
D.partyShare=(mem,base)=>{const top=Math.max(...mem.map(m=>m.lvl)),min=Math.ceil(top*2/3),ok=mem.filter(m=>m.lvl>=min&&m.act<=120&&m.d<=30);
 if(ok.length<2||base<20)return{n:ok.length,bonus:0,each:base,ids:ok.map(m=>m.id),on:false};
 const nv=new Set(ok.map(m=>m.voc)).size,bonus=D.partyBonus(nv);return{n:ok.length,bonus,each:Math.floor(base*(1+bonus)/ok.length),ids:ok.map(m=>m.id),on:true}};
/* ---------- cadaveres, viajes, casas ---------- */
D.CORPSE={own:10,life:150};
D.travelCost=d=>Math.max(10,Math.round((10+d*.05)/5)*5);
/* peligro: del tier 1 en adelante los monstruos pegan 50% más fuerte (el tier 0 queda suave para quien empieza) */
for(const k in D.MON){const m=D.MON[k];if(m.tier>=1&&!m._d){m.dmin=Math.round(m.dmin*1.5);m.dmax=Math.round(m.dmax*1.5);m._d=1}}
D.boatCost=d=>Math.max(15,Math.round((12+d*.045)/5)*5);
D.houseRent=b=>Math.round(b.w*b.d*14);D.HOUSE_WEEK=7*86400e3;
/* ---------- combate: formulas ---------- */
D.calc={
 meleeMax:(atk,skill,lvl,bonus)=>Math.max(1,Math.round((atk+(bonus||0))*(.6+skill/30)+lvl*.25)),
 wandMax:(atk,mag,lvl)=>Math.max(1,Math.round(atk*(.7+mag/18)+lvl*.2)),
 spellRange:(sp,mag,lvl)=>{const lo=(lvl*.2+mag*1.1+(sp.a||0))*sp.lo,hi=(lvl*.4+mag*1.8+(sp.a||0)*1.4)*sp.hi;return[Math.max(1,Math.round(lo)),Math.max(2,Math.round(hi))]},
 healRange:(sp,mag,lvl)=>[Math.round(lvl*.4+mag*1.5+sp.a*.8),Math.round(lvl*.8+mag*sp.b*1.2+sp.a*1.4)],
 hitChance:skill=>Math.min(.95,.55+skill*.008),
 blockChance:(shieldSk,def)=>def?Math.min(.5,shieldSk*def/(shieldSk*def+300)):0,
 rnd:(lo,hi)=>lo+Math.random()*(hi-lo)
};
D.RARITY=[{n:'',m:1,c:'#fff'},{n:'Fino',m:1.12,c:'#6ec6ff'},{n:'Raro',m:1.25,c:'#c68bff'},{n:'Épico',m:1.45,c:'#ffb347'}];
D.rollRarity=()=>{const r=Math.random();return r<.008?3:r<.05?2:r<.18?1:0};
if(typeof module!=='undefined')module.exports=D;else root.RPGD=D;
})(typeof window!=='undefined'?window:globalThis);
