// Los 8 poderes propios de cada vocacion. k: cuanto pega; el: elemento; tx: lo que dice el libro
import {MAG2,DM2} from './mago-datos.js'; import {CAB2,DC2} from './cab-datos.js'; import {PAL2,DP2} from './pal-datos.js'; import {DRU2,DD2} from './dru-datos.js'; import {INV2,DI2} from './inv-datos.js'; import {MON2,DN2} from './mon-datos.js'; import {REN,REN2,DR2} from './ren-datos.js';
// las nuevas de cada vocacion, para comprar al maestro
export const NUEV=[CAB2,PAL2,MAG2,DRU2,INV2,MON2,REN2];
export const PROPIOS=(fis,mag)=>{ const F=[(k)=>fis(k*1.1,k*1.9),(k)=>fis(k*1.0,k*1.75),(k)=>mag(k*3,k*30,k*4.6,k*52),(k)=>mag(k*3,k*30,k*4.6,k*52),(k)=>mag(k*2.9,k*29,k*4.4,k*50),(k)=>fis(k*1.05,k*1.8),(k)=>fis(k*1.05,k*1.8)];
 const V=[[
 ['tajop','Tajo pesado',1,10,2,'cono',{alc:2.3,ang:.95},.55,'acero','Un tajo ancho que alcanza a todos los que tienes enfrente.'],
 ['embestida','Embestida',10,40,6,'uno',{alc:6},.9,'acero','Corres contra el enemigo y te llevas por delante a todo el que se cruce.'],
 ['escudob','Escudo volador',20,45,5,'uno',{alc:6},.95,'acero','Lanzas el escudo: rebota de enemigo en enemigo y vuelve a tu mano.'],
 ['ganchoc','Gancho',30,50,7,'uno',{alc:6.6},1,'acero','Una cadena que atrapa a un enemigo y te lo trae de un tirón.'],
 ['demoledor','Salto demoledor',45,120,9,'zona',{alc:6.2,rad:3.1},1.7,'tierra','Saltas y caes con todo tu peso. El suelo se rompe y todos salen volando.'],
 ['torbellinoa','Torbellino de acero',60,160,9,'yo',{rad:3.2},.42,'acero','Giras sin parar: los de cerca quedan atrapados en el remolino. Puedes caminar mientras giras.'],
 ['grietam','Grieta',80,200,10,'linea',{alc:8,anc:2},2.2,'tierra','Partes el suelo en línea recta y las rocas brotan bajo sus pies.'],
 ['coloso','Espada del coloso',120,350,20,'zona',{alc:6.6,rad:4.4},4.2,'santo','Una espada del tamaño de una torre cae del cielo.']],[
 ['flechar','Flecha rebotona',1,8,2,'uno',{alc:6},.5,'santo','Rápida y limpia. Salta a un segundo enemigo si lo tiene cerca.'],
 ['clavaf','Flecha de impacto',10,35,6,'uno',{alc:6},1,'acero','Pega tan fuerte que lo manda hacia atrás. Contra la pared, duele más.'],
 ['abanicof','Abanico',20,60,5,'cono',{alc:5.6,ang:.7},1.05,'acero','Nueve flechas de golpe hacia el frente.'],
 ['trampal','Trampa de luz',30,70,8,'zona',{alc:5.6,rad:2.4},1.6,'santo','Dejas una trampa en el suelo. Al que la pise lo lanza hacia arriba con todos los que estén cerca.'],
 ['cometaf','Flecha cometa',45,130,9,'linea',{alc:9,anc:1.9},1.9,'santo','Una flecha enorme que arrastra a todos los que encuentra.'],
 ['estrellasl','Lluvia de estrellas',60,170,10,'zona',{alc:6.2,rad:3.8},.42,'santo','Caen estrellas y cada una hace saltar a los que toca.'],
 ['cadenasl','Cadenas de luz',80,200,11,'zona',{alc:6,rad:4.2},2,'santo','Amarras a todos a un mismo punto y los estrellas entre ellos.'],
 ['amanecer','Amanecer',120,360,20,'zona',{alc:6.4,rad:4.8},4.2,'santo','El sol sale donde tú digas: los levanta y revienta en luz.']],[
 ['chispav','Chispa viva',1,14,2,'uno',{alc:5.8},.5,'rayo','Un chispazo rápido que salta a un segundo enemigo.'],
 ['empujonm','Empujón arcano',10,45,6,'yo',{rad:3.7},.85,'rayo','Una onda que avienta a todos hacia atrás. Contra la pared, duele más.'],
 ['fuegoh','Fuego hambriento',20,70,5,'uno',{alc:6},.30,'fuego','Una llama que se pega y se contagia a los que estén cerca.'],
 ['ingravido','Sin gravedad',30,130,10,'zona',{alc:6.2,rad:4},1.2,'rayo','Todos flotan sin poder pelear y luego caen de golpe.'],
 0,
 ['tormentae','Tormenta encadenada',60,190,8,'zona',{alc:6.2,rad:4},.62,'rayo','Rayos que saltan de uno a otro. Al que está en el aire le pegan mucho más.'],
 ['meteorom','Meteoro',80,340,12,'zona',{alc:6.4,rad:4},3,'fuego','Una roca ardiente que deja un cráter y lanza a todos. Si cae sobre un Vórtice, lo hace reventar.'],
 ['eclipse','Eclipse',120,700,20,'zona',{alc:6.4,rad:5.2},5,'muerte','Se apaga la luz y un sol negro baja a aplastarlo todo.']],[
 ['semilla','Semilla brava',1,14,2,'uno',{alc:5.8},.75,'tierra','Una semilla que revienta en raíces donde pega.'],
 ['rafagah','Ráfaga helada',10,45,6,'cono',{alc:5.6,ang:.7},.75,'hielo','Un viento helado que los empuja y los hace resbalar.'],
 ['raicesv','Raíces vivas',20,80,8,'zona',{alc:6,rad:3.4},.45,'tierra','Raíces que atrapan y aprietan a todos los de la zona.'],
 ['congela','Hielo quebradizo',30,120,9,'zona',{alc:6,rad:3.1},1.5,'hielo','Los encierra en hielo y luego el hielo revienta.'],
 ['tornado','Tornado',45,190,11,'linea',{alc:8,anc:3},.42,'tierra','Un tornado que avanza, los levanta y los suelta lejos.'],
 ['estampidao','Estampida',60,220,10,'linea',{alc:9,anc:3.4},2,'tierra','Tres osos del bosque pasan corriendo y atropellan todo.'],
 ['avalancha','Avalancha',80,300,12,'linea',{alc:8.8,anc:3.6},1.3,'tierra','Rocas enormes ruedan y los tumban como bolos.'],
 ['arbolm','Árbol madre',120,650,20,'zona',{alc:6.4,rad:5},4.6,'tierra','Las raíces del primer árbol rompen el suelo desde abajo.']],[
 ['animar','Ánima errante',1,14,2,'uno',{alc:5.8},.5,'muerte','Un alma rápida que alcanza a dos enemigos.'],
 ['manoe','Mano espectral',10,45,6,'uno',{alc:6},1.2,'muerte','Una mano gigante lo agarra, lo levanta y lo azota.'],
 ['craneob','Cráneo explosivo',20,70,5,'uno',{alc:6.2,rad:2.4},1.1,'fuego','Una calavera que persigue al enemigo y explota.'],
 ['jaulah','Jaula de huesos',30,120,9,'zona',{alc:6,rad:2.9},.45,'muerte','Huesos que salen del suelo y los dejan encerrados.'],
 ['garrasa','Garras del abismo',45,180,10,'zona',{alc:6.2,rad:4.2},.42,'muerte','Manos de abajo los arrastran a todos al centro.'],
 ['enjambrea','Enjambre de ánimas',60,210,9,'yo',{rad:6},.62,'muerte','Diez almas giran a tu alrededor y salen disparadas.'],
 ['dragone','Dragón espectral',80,320,12,'linea',{alc:9,anc:3.4},2.6,'muerte','El fantasma de un dragón pasa volando y quema todo.'],
 ['portalm','Puerta del más allá',120,660,20,'zona',{alc:6.4,rad:5},4.4,'muerte','Se abre una puerta que los traga, y lo que hay detrás muerde.']],[
 ['doblep','Doble golpe',1,8,2,'uno',{alc:1.7},.6,'acero','Izquierda y derecha, rápido y seguido.'],
 ['patadag','Patada giratoria',10,35,6,'yo',{rad:2.7},.9,'acero','Una patada en círculo que los manda lejos.'],
 ['ganchom','Gancho al cielo',20,45,6,'uno',{alc:1.8},1,'acero','Lo mandas muy alto. Mientras está en el aire, le pegas más.'],
 ['pasov','Paso del viento',30,60,7,'linea',{alc:6.4,anc:1.8},1.2,'acero','Cruzas entre todos y los golpes llegan cuando ya pasaste.'],
 ['truenop','Palma de trueno',45,100,8,'cono',{alc:5.6,ang:.62},1.7,'rayo','Un golpe de aire que barre todo lo que tienes enfrente.'],
 ['cienp','Cien puños',60,140,10,'uno',{alc:1.9},.24,'acero','Lo golpeas sin dejarlo tocar el suelo, y el último lo manda a volar.'],
 ['caidad','Caída del dragón',80,190,11,'zona',{alc:6.6,rad:3.6},2.6,'santo','Saltas hasta las nubes y caes con un dragón.'],
 ['mandala','Mandala eterno',120,330,20,'zona',{alc:6.2,rad:4.8},4,'santo','El tiempo se detiene para ellos, no para ti.']],REN.map(q=>[...q])];
 NUEV.forEach((L,i)=>{for(const q of L)q[6].nue=1;V[i].push(...L)}); return V.map((L,i)=>L.filter(Boolean).map(([id,n,niv,mana,cd,t,o,k,el,tx])=>({id,n,niv,mana,cd,t,...o,f:F[i](k),el,tx,solo:1,gr:niv>=80?2:0}))) };
// dibujo de cada boton: color y trazos
const D={tajop:['#dfe6ec','M5 30C10 14 22 6 36 6 26 14 18 22 16 35'],embestida:['#ffb04a','M4 14h12M2 21h12M4 28h12M18 9l16 12-16 12z'],escudob:['#9fc4e6','M12 8l16 0 0 12c0 7-4 10-8 13-4-3-8-6-8-13zM4 30c6 6 26 6 32 0'],ganchoc:['#c9d2da','M4 8a4 4 0 108 0 4 4 0 10-8 0M12 12a4 4 0 108 0M19 17l6 6M33 15v10a7 7 0 11-14 2'],demoledor:['#ff8a3a','M20 3v18M12 14l8 9 8-9M3 34l8-6 4 4 5-7 5 7 4-4 8 6'],torbellinoa:['#cfe0ee','M31 9A15 15 0 1035 24M27 14A8 8 0 1028 24M31 3v7h-7'],grietam:['#ffb04a','M4 36l7-9-3-6 9-4-2-8 11-6M18 36l6-10M28 34l6-16'],coloso:['#ffe28a','M20 2l5 6v19H15V8zM9 27h22M20 27v9'],
 flechar:['#ffe28a','M3 34L14 20l8 8L37 7M29 6l8 1-2 8'],clavaf:['#ffcf5a','M3 20h23M20 12l9 8-9 8M34 5v30'],abanicof:['#ffd873','M6 34L8 6M8 34L20 5M10 35L34 10M12 36l24-12M5 9l3-5 4 4M29 9l7-1-1 7'],trampal:['#ffe28a','M4 26a16 7 0 1032 0 16 7 0 10-32 0M20 26V6M13 13l7-8 7 8'],cometaf:['#ffcf5a','M3 14l16 4M2 21l17 0M5 29l14-4M20 13l15 8-15 8z'],estrellasl:['#fff1b8','M12 4l2 6 6 1-5 4 1 6-5-3-5 3 1-6-4-4 6-1zM29 17l2 5 5 1-4 4 1 5-4-3-5 3 1-5-3-4 5-1z'],cadenasl:['#ffe28a','M20 20L6 6M20 20L34 6M20 20L6 34M20 20l14 14M16 20a4 4 0 108 0 4 4 0 10-8 0'],amanecer:['#ffc94a','M8 28a12 12 0 0124 0zM20 4v7M5 12l5 5M35 12l-5 5M2 34h36'],
 chispav:['#a99aff','M14 20a6 6 0 1012 0 6 6 0 10-12 0M20 4l-3 6 5 0-3 5M4 24l6-2-1 5 5-3M36 26l-6-4 0 5-5-3'],empujonm:['#b49aff','M16 20a4 4 0 108 0 4 4 0 10-8 0M9 10a15 15 0 000 20M31 10a15 15 0 010 20M4 5a22 22 0 000 30M36 5a22 22 0 010 30'],fuegoh:['#ff8a2a','M20 3c2 8 11 11 11 21a11 11 0 01-22 0c0-5 3-7 4-11 3 2 3 4 4 6 3-5 4-9 3-16z'],ingravido:['#8fe0ff','M4 34h32M10 26V10M5 15l5-6 5 6M20 28V6M15 11l5-6 5 6M30 26V10M25 15l5-6 5 6'],tormentae:['#bcd0ff','M6 4l8 9-5 1 8 9-4 1 10 13M20 15l12-7-2 6 7-3M22 26l8 2-3 3 8 4'],meteorom:['#ff7a2a','M4 4l12 12M12 3l9 9M3 13l9 9M14 25a9 9 0 1018 0 9 9 0 10-18 0'],eclipse:['#ff9a5a','M10 20a10 10 0 1020 0 10 10 0 10-20 0M20 2v5M20 33v5M2 20h5M33 20h5M7 7l4 4M29 29l4 4M33 7l-4 4M11 29l-4 4'],
 semilla:['#a6e85a','M20 36V20M20 22c-9 0-12-6-12-13 9 0 12 5 12 13zM20 18c0-8 4-12 12-13 0 8-4 13-12 13z'],rafagah:['#8fd8ff','M3 13h20a5 5 0 10-5-5M3 21h28a5 5 0 11-5 5M5 29h11a4 4 0 11-4 4'],raicesv:['#c79a5a','M8 36C8 24 14 22 12 8M20 36c0-14 2-18 0-32M32 36c0-12-6-14-4-28M4 36h32'],congela:['#bfeaff','M20 3l10 12-4 20H14L10 15zM10 15h20M20 3v32'],tornado:['#cfe0c0','M4 6h32M8 13h25M12 20h17M15 27h10M18 34h4'],estampidao:['#c79a5a','M7 25c0-9 6-13 13-13s13 4 13 13-6 10-13 10S7 33 7 25M9 13a4 4 0 118-2M23 11a4 4 0 118 2M17 27h6'],avalancha:['#b9a88a','M5 26a8 8 0 1016 0 8 8 0 10-16 0M20 14a7 7 0 1014 0 7 7 0 10-14 0M24 32a4 4 0 108 0 4 4 0 10-8 0M4 6l8 8'],arbolm:['#7fdc6a','M20 37V20M20 28l-8-6M20 25l8-6M8 20a8 8 0 016-13 8 8 0 0113 0 8 8 0 015 13z'],
 animar:['#7ff0d0','M8 20c0-8 5-13 11-13s12 5 12 13v14l-5-4-4 4-4-4-5 4-5-4zM15 18v3M24 18v3'],manoe:['#8fe6d8','M10 36V20l-4-7M14 20V6M20 20V4M26 20V7M31 24V12M10 22c4-3 18-3 21 0v14'],craneob:['#b8ff8a','M8 18a12 12 0 0124 0c0 6-4 7-4 11H12c0-4-4-5-4-11M14 18v3M26 18v3M16 35h8M33 5l3-3M35 10h4'],jaulah:['#e8e0c8','M5 34h30M8 34C8 16 10 8 20 4 30 8 32 16 32 34M16 34V12M24 34V12'],garrasa:['#7fd0c0','M4 36c2-10 0-14 4-22M14 36c0-12 0-18 2-28M26 36c0-12 0-18-2-28M36 36c-2-10 0-14-4-22M14 26h12'],enjambrea:['#9ff5dc','M16 20a4 4 0 108 0 4 4 0 10-8 0M20 4a3 3 0 110 .1M34 14a3 3 0 110 .1M32 31a3 3 0 110 .1M9 32a3 3 0 110 .1M6 13a3 3 0 110 .1'],dragone:['#7ff0b0','M3 20c8-14 18-14 24-6l10-4-4 9 5 5-10 1c-6 9-16 8-22 3l8-4zM26 17v2'],portalm:['#5af0c0','M8 20a12 16 0 1024 0 12 16 0 10-24 0M14 20a6 9 0 1012 0 6 9 0 10-12 0'],
 doblep:['#ffcf8a','M4 14h14l4 6-4 6H4zM36 8H24M36 20H27M36 32H24'],patadag:['#ffb86a','M16 5a4 4 0 118 0M20 11l-4 10 12 4M16 21l-6 14M34 14a17 17 0 01-9 22'],ganchom:['#ffd98a','M14 36V20h12v16M12 20v-8h16v8M20 9V2M10 6L6 2M30 6l4-4'],pasov:['#cfeaff','M3 12h18M3 20h24M3 28h18M24 8l12 12-12 12'],truenop:['#a9c8ff','M5 12v16l8 4V8zM18 12a12 12 0 010 16M24 8a18 18 0 010 24M30 4a24 24 0 010 32'],cienp:['#ffd98a','M4 6h9v8H4zM16 4h9v8h-9zM28 8h9v8h-9zM8 18h9v8H8zM21 19h9v8h-9zM13 30h9v7h-9z'],caidad:['#ffc94a','M32 4c-14 2-6 12-16 14S6 22 12 28M20 20v14M13 28l7 8 7-8M28 4l7 1-3 6'],mandala:['#ffe28a','M5 20a15 15 0 1030 0 15 15 0 10-30 0M20 5l13 22H7zM20 35L7 13h26z']};
export const ICOP=(m)=>{const o={},D_={...D,...DM2,...DC2,...DP2,...DD2,...DI2,...DN2,...DR2};for(const k in D_){const[c,d]=D_[k];o[k]=m(`<path d="${d}" fill="none" stroke-width="6.4"/><path d="${d}" fill="${c}" fill-opacity=".16" stroke="${c}" stroke-width="2.9"/>`)}return o};
