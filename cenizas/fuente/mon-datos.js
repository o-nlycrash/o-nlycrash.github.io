// Las 13 habilidades nuevas del monje
export const MON2=[
 ['palmah','Palma helada',12,30,4,'uno',{alc:1.9},.75,'hielo','Tres palmas seguidas. La tercera lo deja congelado.'],
 ['bastonl','Bastón largo',24,45,5,'linea',{alc:4.4,anc:1.3},0.744,'acero','Dos estocadas con el bastón que alcanzan a toda la fila, más lejos que tus puños.'],
 ['presionm','Golpe de presión',36,60,5,'uno',{alc:1.9},1.63,'santo','Tocas un punto y a los dos segundos revienta, con todos los que estén cerca.'],
 ['relampa','Paso relámpago',21,30,7,'zona',{alc:3.4,rad:1.1,huye:1},.7,'rayo','Un salto corto que quema a los que cruces. Puedes repetirlo hasta tres veces seguidas.'],
 ['agarrem','Agarre',34,45,7,'uno',{alc:2.2},1.4,'acero','Lo tomas, giras y lo lanzas contra los demás.'],
 ['paredv','Pared de viento',48,70,14,'yo',{rad:2.6,libre:1},.6,'hielo','Tres segundos y medio en los que el viento borra los disparos que te lancen.'],
 ['campanat','Campana de tormenta',32,70,14,'zona',{alc:5,rad:3.3},.55,'rayo','Pones una campana. Cada golpe básico que des cerca la hace sonar y le pega a todos.'],
 ['molinom','Molino',62,110,12,'yo',{rad:4},.42,'acero','Giras como un molino y los juntas a todos a tu alrededor.'],
 ['sietes','Sello de los siete golpes',52,130,17,'yo',{rad:6},1.15,'santo','Marcas a siete enemigos en un parpadeo y todas las marcas revientan a la vez.'],
 ['punom','Puño de montaña',90,190,18,'cono',{alc:3,ang:.8},4,'tierra','Lento pero enorme. Si hay un jefe delante, le rompe la guardia.'],
 ['milsomb','Mil sombras',70,240,60,'yo',{rad:6,libre:1},.42,'acero','Cuatro copias tuyas pelean a tu lado durante ocho segundos.'],
 ['nirvanam','Nirvana',100,300,65,'yo',{rad:4,libre:1},1.75,'santo','Seis segundos en los que las habilidades 1 y 2 no tienen espera.'],
 ['dragoni','Dragón interior',130,350,60,'yo',{rad:4,libre:1},2.03,'fuego','Durante ocho segundos cada golpe básico suelta un dragón de fuego.']];
export const DN2={palmah:['#a6e6ff','M10 36V22l-4-6M14 22V8M19 21V5M24 22V7M29 24V12M10 24c5-4 14-4 19 0v12M34 4v8M30 8h8'],bastonl:['#d8b070','M4 36L34 6M36 4l-4 1 3 3zM2 38l4-1-3-3zM22 26h10M26 18h10M12 14H4M16 8H8'],presionm:['#ffe28a','M20 14a6 6 0 100 12 6 6 0 000-12M20 3v5M20 32v5M3 20h5M32 20h5M8 8l4 4M28 28l4 4M32 8l-4 4M12 28l-4 4M20 20h.1'],
 relampa:['#a9c8ff','M4 30l8-12-3-1 8-9M16 32l8-12-3-1 8-9M28 34l7-11-3-1 5-8'],agarrem:['#ffb86a','M8 20a12 12 0 0120-9M28 4v8h-8M32 20a12 12 0 01-20 9M12 36v-8h8M17 20a3 3 0 106 0 3 3 0 10-6 0'],paredv:['#bfe8f0','M12 3c-5 8 5 10 0 18s5 10 0 16M20 3c-5 8 5 10 0 18s5 10 0 16M28 3c-5 8 5 10 0 18s5 10 0 16M36 20h-4M4 20h4'],
 campanat:['#a9b8ff','M20 4c8 0 10 7 10 14 0 5 2 8 4 10H6c2-2 4-5 4-10 0-7 2-14 10-14zM16 31a4 4 0 008 0M20 1v3M3 12l4 2M37 12l-4 2'],molinom:['#ffcf8a','M20 20L20 4c6 2 7 8 0 16M20 20h16c-2 6-8 7-16 0M20 20v16c-6-2-7-8 0-16M20 20H4c2-6 8-7 16 0'],sietes:['#ffd45e','M20 3a3 3 0 100 .1M33 10a3 3 0 100 .1M35 25a3 3 0 100 .1M26 36a3 3 0 100 .1M13 36a3 3 0 100 .1M5 25a3 3 0 100 .1M7 10a3 3 0 100 .1M15 20h10M20 15v10'],
 punom:['#c9a070','M8 34V18c0-3 5-3 5 0 0-4 6-4 6 0 0-4 6-4 6 0 0-3 5-3 5 0v8c0 5-4 8-8 8zM8 24h12M4 12l4-6M20 9V2M36 12l-4-6'],milsomb:['#cfc0ff','M20 6a4 4 0 100 .1M14 34V22c0-6 12-6 12 0v12M8 10a3 3 0 100 .1M4 32v-9c0-5 7-6 9-3M32 10a3 3 0 100 .1M36 32v-9c0-5-7-6-9-3'],nirvanam:['#ffe9a8','M20 8a4 4 0 100 .1M20 16c-6 0-7 5-7 10h14c0-5-1-10-7-10M6 32c4-6 24-6 28 0-8 5-20 5-28 0M20 1v2M8 6l2 2M32 6l-2 2M3 17h3M34 17h3'],
 dragoni:['#ff8a3a','M34 6c-8-3-14 0-14 6s8 5 8 11-6 9-13 7c-5-2-7-7-4-11M34 6l-5 4M34 6l2 6M30 7h.1M11 19l-5 1M11 19l1-5M15 34l-3 4']};
