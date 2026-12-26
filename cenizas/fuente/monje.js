// La sexta vocacion: el Monje. Pelea pegado, con los puños. Cargan Ritmo los golpes rapidos y lo gastan las patadas (sin graficos: tambien lo usa el servidor).
export const TOMO6=(fis,mag,{luz,limpia,busca,corre,post,avatar,P40,P75})=>{ const OR=[1,.80,.36],JA=[.35,.95,.70],NA=[1,.52,.16],RS=[1,.62,.74],CI=[.45,.85,1],PL=[.86,.92,1],VE=[.45,1,.35];
 return [
  {id:'palma',n:'Palma veloz',mana:6,niv:1,cd:2,alc:1.5,t:'uno',f:fis(.34,.66),gol:1,fx:'mj_puno',ti:OR},
  {id:'respiro',n:'Respiro',mana:8,niv:1,cd:1,t:'cura',f:mag(2,12,3.8,23),fx:'mj_loto',ti:JA},
  {id:'patada',n:'Patada de media luna',mana:18,niv:2,cd:8,alc:1.9,ang:.95,t:'cono',f:fis(.5,1),fx:'mj_giro',ti:NA},
  {id:'eco1',n:'Eco de la palma',mana:30,niv:6,cd:10,alc:5.2,t:'uno',f:fis(.6,1.15),fx:'mj_palma',ti:CI},
  {id:'cura',n:'Cerrar heridas',mana:40,niv:8,cd:1,t:'cura',f:mag(4.6,42,8,78),fx:'mj_loto',ti:JA},luz(5),limpia(5),busca(5),
  {id:'doblep',n:'Doble palma',mana:30,niv:14,cd:4,alc:1.5,t:'uno',f:fis(.9,1.7),gol:2,fx:'mj_puno',ti:OR,gr:1},
  corre('grulla','Paso de grulla',60,14,'prisa',P40,'viento',JA),
  {id:'patada2',n:'Patada del alba',mana:50,niv:18,cd:8,alc:2.1,ang:1.05,t:'cono',f:fis(1,1.9),aturde:1,fx:'mj_giro',ti:NA,gr:1},
  {id:'reparte',n:'Devolver el aliento',mana:120,niv:18,cd:2,t:'cura',amigo:1,alc:7,f:mag(8,68,12.6,118),fx:'mj_loto',ti:OR,gr:1},
  {id:'curai',n:'Sanación intensa',mana:70,niv:20,cd:1,t:'cura',f:mag(6.4,72,10.6,124),fx:'mj_loto',ti:CI,gr:1},
  post('p_rio','Postura del río',210,20,'rio','después de cada remate te queda 1 carga de Ritmo y tus remates pegan 8 % más','flujo',CI),
  post('p_tigre','Postura del tigre',210,20,'tigre','todos tus golpes pegan 10 % más','furia',NA),
  post('p_loto','Postura del loto',210,20,'loto','tus curas suben 30 %','corteza',RS),
  {id:'eco2',n:'Eco del templo',mana:110,niv:30,cd:8,alc:5.6,t:'uno',f:fis(2.35,4.1),fx:"mj_palma",ti:CI,frena:2,gr:1},
  {id:'compas',n:'Compás del templo',mana:120,niv:32,cd:45,rad:9,t:'bufo',b:'muralla',s:20,gru:1,x:'tú y tu grupo reciben 20 % menos daño',fx:'corteza',ti:OR,gr:1},
  {id:'lluviap',n:'Lluvia de palmas',mana:110,niv:35,cd:4,alc:2.8,ang:1.1,t:'cono',f:fis(1.6,2.8),fx:'mj_lluvia',ti:OR,gr:1},
  {id:'curau',n:'Sanación suprema',mana:160,niv:36,cd:1,t:'cura',f:mag(12,148,19,248),egida:.5,fx:'mj_loto',ti:RS,gr:2},
  corre('grulla2','Vuelo de grulla',100,40,'prisag',P75,'viento',OR,2),
  {id:'barrem',n:'Barrido bajo',mana:195,niv:50,cd:8,rad:2.7,t:'yo',f:fis(2.4,4.2),aturde:1,fx:'mj_giro',ti:JA,gr:2},
  {id:'recupera5',n:'Cuerpo en calma',mana:75,niv:55,cd:60,t:'bufo',b:'sana1',s:50,x:'recuperas vida cada segundo durante casi un minuto',fx:'flujo',ti:JA,gr:1},
  {id:'golpes5',n:'Cadena de golpes',mana:180,niv:70,cd:4,alc:5.4,t:'cadena',k:5,f:fis(2.1,3.6),fx:'mj_cadena',ti:CI,gr:2},
  {id:'triplep',n:'Triple palma',mana:60,niv:76,cd:4,alc:1.5,t:'uno',f:fis(3.9,6.5),gol:3,fx:'mj_puno',ti:OR,gr:2},
  {id:'enterosp',n:'Espíritu entero',mana:210,niv:80,cd:1,t:'cura',f:mag(20,390,30,620),fx:'mj_loto',ti:OR,gr:3},
  {id:'lluviap2',n:'Tormenta de palmas',mana:300,niv:90,cd:8,alc:3.6,ang:1.15,t:'cono',f:fis(3.3,5.6),fx:'mj_lluvia',ti:NA,gr:3},
  {id:'ascenso',n:'Puño ascendente',mana:325,niv:110,cd:30,alc:1.7,t:'uno',f:fis(7.4,11.6),aturde:1.5,fx:'mj_sube',ti:NA,gr:3},
  {id:'milp',n:'Mil puños',mana:145,niv:120,cd:8,alc:3.4,rad:2.4,t:'zona',f:fis(2.9,4.9),fx:'mj_mil',ti:OR,gr:3},
  {id:'talonm',n:'Talón demoledor',mana:210,niv:125,cd:8,alc:1.8,t:'uno',f:fis(4.4,7.2),frena:3,fx:'mj_talon',ti:[.80,.58,.28],gr:3},
  {id:'serena',n:'Serenidad',mana:500,niv:150,cd:600,t:'bufo',b:'serena',s:60,x:'durante un minuto todos tus remates salen como si tuvieras las cinco cargas',fx:'flujo',ti:PL,gr:3},
  {id:'lotoab',n:'Loto abierto',mana:250,niv:150,cd:8,t:'cura',rad:4.4,f:mag(15,240,23,390),fx:'mj_loto',ti:RS,gr:3},
  {id:'aquie',n:'Aquí estoy',mana:80,niv:175,cd:10,rad:4.5,t:'bufo',b:'reto',s:8,x:'los enemigos cercanos van contra ti y te hacen 20 % menos daño',fx:'desafio',ti:OR,gr:1},
  avatar(5,'Avatar del equilibrio',2200,'corteza',OR),
  {id:'contenido',n:'Aliento contenido',mana:500,niv:275,cd:120,t:'bufo',b:'llena',s:1,x:'llenas de golpe las cinco cargas de Ritmo',fx:'furia',ti:CI,gr:3},
  {id:'estallem',n:'Estallido del espíritu',mana:425,niv:300,cd:24,alc:6.4,t:'cadena',k:8,f:fis(6.4,10),fx:'mj_cadena',ti:NA,gr:4}] };
export const REM6='patada patada2 barrem talonm estallem';
export const ROT6=['Carga Ritmo alternando <b>Palma veloz</b> y <b>Eco de la palma</b>, y gástalo en <b>Patada de media luna</b>.','Aturde con <b>Patada del alba</b> o <b>Barrido bajo</b> y sigue con cualquier puño: sale Ejecución.','Elige tu postura: <b>del río</b> para rematar más seguido, <b>del tigre</b> para pegar más, <b>del loto</b> para curar.','Desde el nivel 150, prende <b>Serenidad</b> y encadena una patada tras otra: todas salen con la fuerza completa.'];
export const FR6={palma:'Una palma tan rápida que solo se oye.',respiro:'Sueltas el aire despacio y el dolor se va con él.',patada:'Giras sobre un pie y barres todo lo que tienes delante.',eco1:'Golpeas el aire y el golpe llega igual.',doblep:'La primera abre la guardia, la segunda entra.',grulla:'Caminas como si el suelo quemara.',patada2:'Una patada con todo el peso del amanecer.',reparte:'Le pasas a un compañero el aire que a ti te sobra.',p_rio:'El agua nunca se detiene, solo cambia de forma.',p_tigre:'Pies firmes, dientes apretados.',p_loto:'Nada de afuera te toca.',eco2:'Suena la campana del templo y el enemigo sale volando un poco.',compas:'Marcas el paso y todo el grupo aguanta contigo.',lluviap:'Tantas palmas que parece que tienes diez brazos.',grulla2:'Tus pies casi no tocan el suelo.',barrem:'Una pierna a ras de suelo y nadie queda de pie.',recupera5:'Tu cuerpo se arregla solo mientras peleas.',golpes5:'Golpeas a uno y apareces golpeando al siguiente.',triplep:'Tres golpes en lo que otros piensan uno.',enterosp:'Vuelves a estar entero.',lluviap2:'Ya no se ven las manos, solo el viento que dejan.',ascenso:'De abajo hacia arriba, con toda la tierra empujando.',milp:'Nadie los ha contado. Mil es lo que dicen.',talonm:'El talón baja y el piso se rinde.',serena:'Un minuto de silencio absoluto en medio de la pelea.',lotoab:'El loto se abre y a todos les alcanza su luz.',aquie:'Abres los brazos y los invitas a venir.',avatar5:'Ni bien ni mal: solo equilibrio, y dos puños.',contenido:'Llenas los pulmones y se te llena el cuerpo.',estallem:'Tu espíritu sale a pelear por su cuenta y los alcanza a todos.'};
