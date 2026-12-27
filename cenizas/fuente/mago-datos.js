// Las 13 habilidades nuevas del mago: con las de siempre son cuatro por espacio y solo se lleva una puesta
export const MAG2=[
 ['hielosm','Fragmentos de hielo',12,60,5,'cono',{alc:5.8,ang:.42},2.5,'hielo','Cinco astillas que enfrían. Al que ya está frío le entran más hondo.'],
 ['arcoe','Arco eléctrico',24,110,5,'uno',{alc:5.8},2.25,'rayo','Un arco que salta entre cinco enemigos y vuelve a empezar si se le acaban.'],
 ['rayoar','Rayo ardiente',36,170,6,'linea',{alc:6.2,anc:1.1},0.4,'fuego','Un chorro de fuego que sigue al enemigo. Cuanto más tiempo lo toca, más le quema.'],
 ['parpam','Parpadeo',21,90,7,'zona',{alc:5.6,rad:1.9,huye:1},1.15,'rayo','Desapareces y apareces en otro sitio. Donde estabas queda una chispa que revienta.'],
 ['escudol','Escudo de llamas',34,170,14,'yo',{rad:2.6,libre:1},0.36,'fuego','Dos segundos sin que nada te toque, mientras quemas a los que tengas pegados.'],
 ['anilloh','Anillo helado',48,240,10,'yo',{rad:3.6},1.1,'hielo','El hielo sale de tus pies y les clava los suyos al suelo.'],
 ['murof','Muro de fuego',32,170,13,'zona',{alc:6,rad:2.7},0.62,'fuego','Una pared de llamas que corta el paso. Todo el que la cruce sale ardiendo.'],
 ['relojr','Reloj roto',62,320,16,'zona',{alc:5.4,rad:3.6},0.9,'rayo','Ahí dentro todos van lentísimos, y hasta sus disparos. Si tú también estás dentro, tus esperas corren al doble.'],
 ['hidram','Hidra',52,300,20,'zona',{alc:6,rad:1.6},0.42,'fuego','Tres cabezas de fuego brotan donde las pongas y disparan solas durante ocho segundos.'],
 ['orbeh','Orbe helado',90,420,18,'linea',{alc:8.4,anc:2.8},0.45,'hielo','Una esfera que avanza despacio soltando astillas a todos lados y al final revienta.'],
 ['ventiscae','Ventisca eterna',70,520,60,'yo',{rad:5,libre:1},0.29,'hielo','Una tormenta enorme que camina contigo y termina congelándolo todo.'],
 ['mentea','Mente abierta',100,600,70,'yo',{rad:4,libre:1},1.0,'rayo','Ocho segundos en los que cada habilidad tuya, del 1 al 4, sale dos veces.'],
 ['serpl','Serpiente de lava',130,740,60,'zona',{alc:6.4,rad:4.8},0.3,'fuego','Una serpiente nada bajo el suelo, los encierra en su anillo, lo aprieta y muerde.']];
export const DM2={hielosm:['#9fe0ff','M20 36L17 14 20 3 23 14zM12 34L6 17 6 8 12 16zM28 34l6-17 0-9-6 8z'],arcoe:['#b9b0ff','M3 12l9 3-2 7 9-4-1 8 9-5 0 7 10-3M5 30h.1M36 9h.1'],rayoar:['#ff9a3a','M4 27L30 9M8 32L35 14M4 27l4 5M33 5l3 3M37 19l-3-1M27 3l1 3'],
 parpam:['#b7a2ff','M9 36V22M9 22l-4 6M9 22l5 5M6 15a3 3 0 106 0 3 3 0 10-6 0M17 20h2M22 17h2M31 32V16M31 17l-5 6M31 17l5 6M28 9a3 3 0 106 0 3 3 0 10-6 0'],escudol:['#ff8a3a','M20 4l13 5v10c0 9-6 14-13 17C13 33 7 28 7 19V9zM20 28c-5 0-7-6-3-10 1-2 2-3 2-6 5 3 8 8 6 13-1 2-3 3-5 3z'],anilloh:['#a6e6ff','M4 24a16 8 0 1032 0 16 8 0 10-32 0M8 19l3-12 4 9M17 16l3-13 3 13M25 16l4-9 3 12'],
 murof:['#ff7a2a','M3 35h34M6 35c-3-7 3-9 2-16 5 4 7 9 5 16M15 35c-3-9 4-13 3-23 7 6 9 14 5 23M26 35c-2-6 3-9 2-15 6 4 8 9 6 15'],relojr:['#c3b0ff','M20 4a16 16 0 1015 11M20 11v10l7 4M27 4l4 5-6 3 5 4M36 9h.1'],hidram:['#ff9040','M20 36V18M20 18c0-5-3-6-3-10 3-4 8-3 9 1l-4 2M17 36C8 32 12 24 7 20 3 18 3 12 7 11l5 4M23 36c9-4 5-12 10-16 4-2 4-8 0-9l-5 4'],
 orbeh:['#8fdcff','M12 20a8 8 0 1016 0 8 8 0 10-16 0M20 8V2M20 38v-6M8 20H2M38 20h-6M11 11L7 7M29 11l4-4M11 29l-4 4M29 29l4 4'],ventiscae:['#cdefff','M4 10h22a5 5 0 10-5-5M3 18h30a5 5 0 11-5 5M6 26h12a4 4 0 11-4 4M31 30v8M27 32l8 4M35 32l-8 4'],mentea:['#d0b6ff','M20 5C10 5 6 12 8 19c1 4 4 5 4 9h12M20 5c10 0 13 8 11 14l3 5-4 1v5h-6M14 34h9M20 12l1.500 3.500L25 17l-3.500 1.500L20 22l-1.500-3.500L15 17l3.500-1.500z'],serpl:['#ff7038','M30 12c5 4 6 12 0 17-7 6-18 5-22-2-4-8 2-17 11-17 6 0 9 4 9 8s-4 6-7 5M30 12l-5-1 4-7 6 3zM31 7h.1']};
