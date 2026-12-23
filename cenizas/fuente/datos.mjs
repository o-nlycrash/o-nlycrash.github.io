// Plan del mundo: continentes, biomas y ciudades. x = este, y = norte, en metros
export const W=2048;
export const SUELOS=['agua','pasto','prado','selva','otono','tierra','barro','arena','arena_roja','playa','nieve','hielo','estepa','roca','cueva','ceniza','purpura','musgo','adoquin','blanco','arenisca','ladrillo','madera','marmol','negro','trigo','pantano','magma']; // pantano = agua verde; magma solo bajo tierra
// islas: centro, radios
export const ISLAS=[[820,900,430,330],[700,1190,300,190],[1010,1120,230,260],[1240,860,330,200],[900,520,330,190],[1180,560,240,190],[560,1650,270,150],[790,1700,130,90],[1390,1230,190,160],[1500,560,95,85],[1645,470,58,50],[1485,392,58,48],[1640,650,45,40],[1410,735,135,150],[1720,1560,250,210],[1770,1080,150,120],[330,520,200,170],[250,1360,150,150],[1820,300,150,130],[330,960,120,90],[1130,1700,130,95],[200,220,110,90],[1330,1560,70,60]];
// biomas: s suelo, s2 mancha, na: [piezas, cuantas por cada 100 m2], mo riscos, md cuanto risco, cv cuevas
export const BIO={
 pradera:{s:'pasto',s2:'prado',na:[[['roble0','roble1','roble2'],1.8],[['arb0','arb1','mata0','mata1'],2.2],[['roca_gris1'],.35],[['tocon','tronco'],.12]],mo:'gris',md:.06},
 bosque:{s:'pasto',s2:'musgo',na:[[['pino0','pino1','pino2','roble1'],5.6],[['mata0','mata1','helecho1','arb0'],3.6],[['seta0','tocon','tronco'],.4],[['roca_gris1'],.3]],mo:'gris',md:.05},
 elfico:{s:'prado',s2:'pasto',na:[[['elfico0','elfico1','roble2'],3.0],[['helecho0','arb1','mata1'],2.6],[['seta1'],.25]],mo:'gris',md:.02},
 otonal:{s:'otono',s2:'pasto',na:[[['otono0','otono1','otono2'],3.6],[['arbo','mata1','seta0'],1.6],[['tocon','tronco','roca_gris1'],.5]],mo:'gris',md:.05},
 montana:{s:'roca',s2:'pasto',na:[[['pino1','pino2'],1.1],[['roca_gris0','roca_gris1'],1.5],[['mata1','zarza'],.5]],mo:'gris',md:.34},
 pantano:{s:'barro',s2:'pantano',na:[[['seco0','seco1','roble2'],1.5],[['juncos','juncos','mata1','helecho1'],3.0],[['nenufar'],.6],[['tronco','seta0'],.4]],mo:'gris',md:.01},
 selva:{s:'selva',s2:'musgo',na:[[['selva0','selva1','selva2','palma1'],4.2],[['helecho0','helecho1','arb0','mata0'],6.5],[['tronco','seta0','roca_gris1'],.4]],mo:'gris',md:.04},
 playa:{s:'playa',s2:'arena',na:[[['palma0','palma1','palma2'],1.0],[['arbs','roca_arena1'],.4]],mo:'arena',md:.0},
 desierto:{s:'arena',s2:'arena_roja',na:[[['cactus0','cactus1','cactus2'],.7],[['arbs','zarza'],.7],[['roca_arena0','roca_arena1'],.45],[['huesos'],.03]],mo:'arena',md:.10},
 canon:{s:'arena_roja',s2:'estepa',na:[[['cactus0','cactus2','seco2'],.7],[['roca_roja0','roca_roja1'],1.0],[['arbs'],.8]],mo:'roja',md:.26},
 nieve:{s:'nieve',s2:'nieve',na:[[['pinon0','pinon1','pinon2'],3.0],[['arbn','roca_nieve1'],.8],[['tocon'],.1]],mo:'nieve',md:.08},
 glaciar:{s:'hielo',s2:'nieve',na:[[['roca_hielo0','roca_hielo1'],1.3],[['cri_azul'],.18],[['pinon2'],.4]],mo:'hielo',md:.22},
 estepa:{s:'estepa',s2:'tierra',na:[[['seco1','otono1'],.45],[['arbs','zarza'],1.7],[['roca_gris1','roca_roja1'],.5]],mo:'roja',md:.07},
 volcan:{s:'ceniza',s2:'roca',na:[[['roca_negra0','roca_negra1'],1.5],[['seco0','seco2'],.7],[['lava'],.35],[['cri_rojo','huesos'],.10]],mo:'negra',md:.24},
 pesadilla:{s:'purpura',s2:'ceniza',na:[[['purp0','purp1','seco0'],1.9],[['seta2','zarza'],1.0],[['roca_morada0','roca_morada1'],.7],[['cri_morado'],.16],[['huesos'],.1]],mo:'morada',md:.12},
 ruina:{s:'adoquin',s2:'tierra',na:[[['ruina0','colr_gris','col_gris'],.8],[['seco1','zarza','mata1'],1.0],[['roca_gris1'],.6]],mo:'gris',md:.03},
 cementerio:{s:'pasto',s2:'tierra',na:[[['tumba0','tumba1','tumba2'],3.0],[['seco0','seco1','seco2'],1.1],[['zarza','huesos'],.5]],mo:'gris',md:.0},
 granja:{s:'trigo',s2:'prado',na:[[['espanta','pajar'],.16]],mo:'gris',md:0},
};
// regiones: nombre, centro, peso (metros), bioma, nivel, monstruos
export const REG=[
 ['Llanos de Valdoria',760,900,150,'pradera',8,['lobo','bandido','ballestero']],['Granjas del Sur',690,800,55,'granja',6,['rata','lobo']],['Bosque del Rey',600,930,95,'bosque',14,['lobo','arana','bandido']],['Colinas Viejas',860,800,85,'montana',22,['trol','lobo','minotauro']],['Camposanto Olvidado',870,980,45,'cementerio',24,['esqueleto','quemado','acolito']],
 ['Costa de Poniente',505,815,80,'playa',10,['cangrejo','bandido']],['Robledal Rojo',560,1080,95,'otonal',18,['lobo','ballestero','arana']],
 ['Campos de Lirien',640,1240,110,'pradera',14,['lobo','bandido']],['Pinar de Lirien',780,1270,100,'bosque',20,['arana','trol','lobo']],['Montes del Norte',560,1310,85,'montana',30,['trol','minotauro']],['Ruinas de Aldor',860,1180,55,'ruina',34,['esqueleto','caido','acolito']],
 ['Montes de Khazgar',955,1010,110,'montana',32,['enanomalo','minotauro','trol']],['Bosque de Aelunor',1020,1200,120,'elfico',26,['elfo','lobo','arana']],['Hojas Doradas',1130,1290,80,'otonal',30,['elfo','arana']],['Paso Quebrado',1100,1050,70,'montana',40,['orco','minotauro']],
 ['Pantano de Vadoscuro',1100,850,120,'pantano',28,['lagarto','arana','ahogado']],['Ciénaga Honda',1230,790,85,'pantano',42,['lagarto','ahogado','cantor']],['Llanura del Estrago',980,800,60,'volcan',60,['orco','caido','dragoncito']],
 ['Arenas de Dar-Zahir',1420,890,140,'desierto',36,['escorpion','bandidoa','lagarto']],['Cañón Escarlata',1330,980,80,'canon',48,['escorpion','minotauro','orco']],['Playa del Oasis',1530,800,70,'playa',30,['cangrejo','escorpion']],
 ['Desierto de Sekhara',1190,540,150,'desierto',50,['momia','escorpion','escarabajo']],['Valle de los Reyes',1290,630,60,'desierto',70,['momia','caidoa','escarabajo']],['Costa Quemada',1040,430,70,'canon',55,['escorpion','lagarto']],
 ['Selva de Puerto Selva',820,500,150,'selva',38,['lagarto','pantera','arana']],['Selva Profunda',930,610,85,'selva',58,['pantera','lagartom','arana']],['Costa de las Palmas',720,400,75,'playa',28,['cangrejo','lagarto']],
 ['Isla Corsaria',1490,560,90,'playa',30,['pirata','cangrejo']],['Isla del Loro',1645,470,60,'selva',40,['pirata','pantera']],['Cayo Calavera',1485,392,50,'playa',44,['pirata','esqueleto']],['Isla Humeante',1640,650,45,'volcan',75,['demoniete','quemado']],
 ['Tundra de Skarnheim',560,1640,130,'nieve',44,['lobob','yeti','barbaro']],['Glaciar Eterno',400,1690,95,'glaciar',72,['yeti','golemh','lobob']],['Bosque Blanco',690,1690,90,'nieve',56,['lobob','barbaro','yeti']],['Isla de Hielo',790,1720,80,'glaciar',84,['golemh','dragonh']],
 ['Prados de Edrath',1390,1200,120,'pradera',26,['bandido','minotauro','lobo']],['Bosque de Edrath',1290,1300,80,'bosque',36,['orco','trol','arana']],['Montes de Edrath',1490,1310,75,'montana',52,['ciclope','minotauro']],
 ['Estepa de Minaferro',1740,1560,160,'estepa',60,['orco','orcoch','lobor']],['Montes de Dragón',1860,1650,95,'volcan',95,['dragon','dragoncito','demoniete']],['Cañada Roja',1610,1450,80,'canon',72,['orco','ciclope','orcoch']],['Bambudal',1600,1650,70,'selva',66,['lagartom','pantera']],
 ['Páramo de Rathmoor',1760,1080,100,'otonal',70,['gargola','cultista','golem']],['Ruinas de Rathmoor',1850,1140,65,'ruina',88,['golem','gargola','caido']],
 ['Estepa de Issara',330,520,120,'estepa',64,['minotauro','esfingem','escorpion']],['Desierto de Issara',250,430,80,'desierto',82,['esfingem','momia','escarabajo']],['Olivar',410,600,60,'pradera',50,['bandidoa','lobo']],
 ['Barrios de Yelmar',250,1360,110,'ruina',78,['golem','mutante','cultista']],['Ciénaga de Yelmar',330,1440,60,'pantano',86,['mutante','lagartom','ahogado']],
 ['Isla de la Pesadilla',1820,300,150,'pesadilla',130,['demonio','gargolap','cultista']],['Campo de Lava',1890,240,60,'volcan',160,['demonio','dragon','demoniete']],
 ['Isla Verde',330,960,120,'elfico',24,['elfo','lobo']],['Isla del Trueno',1130,1700,120,'montana',76,['ciclope','gargola']],['Isla Perdida',200,220,120,'selva',100,['lagartom','dragon','pantera']],['Roca del Faro',1330,1560,70,'pradera',34,['cangrejo','pirata']],
];
// ciudades: k estilo, casas como en el original, calle, base, muralla
export const CIU=[
 {k:'valdoria',n:'Valdoria',x:760,y:900,c:118,calle:'adoquin',base:'pasto',mu:'piedra',ar:['roble0','roble1','arb0'],li:'La capital. Todos los caminos salen de aquí.'},
 {k:'lirien',n:'Lirien',x:640,y:1240,c:97,calle:'adoquin',base:'prado',mu:'piedra',ar:['roble1','pino2','arb1'],li:'Ciudad libre del norte, gobernada por una reina.'},
 {k:'khazgar',n:'Khazgar',x:955,y:1010,c:52,calle:'adoquin',base:'roca',mu:'piedra',ar:['roca_gris1','pino2'],li:'Los enanos la tallaron dentro de la montaña.'},
 {k:'aelunor',n:'Aelunor',x:1020,y:1200,c:52,calle:'musgo',base:'prado',mu:0,ar:['elfico0','elfico1','helecho0'],li:'La ciudad de los elfos, escondida entre árboles gigantes.'},
 {k:'vadoscuro',n:'Vadoscuro',x:1100,y:850,c:65,calle:'madera',base:'barro',mu:'palo',ar:['juncos','seco2','roble2'],li:'Comerciantes ricos sobre un pantano.'},
 {k:'darzahir',n:'Dar-Zahir',x:1420,y:890,c:74,calle:'arenisca',base:'arena',mu:'arena',ar:['palma0','palma1','cactus0'],li:'La perla del desierto, junto a su oasis.'},
 {k:'sekhara',n:'Sekhara',x:1190,y:540,c:116,calle:'arenisca',base:'arena',mu:'arena',ar:['palma1','cactus1','obelisco'],li:'La ciudad de las pirámides y los reyes dormidos.'},
 {k:'edrath',n:'Edrath',x:1390,y:1200,c:129,calle:'blanco',base:'prado',mu:'blanca',ar:['roble0','roble2','arb1'],li:'La isla de los caballeros y su academia.'},
 {k:'puertoselva',n:'Puerto Selva',x:800,y:480,c:44,calle:'tierra',base:'selva',mu:'palo',ar:['palma0','selva2','helecho0'],li:'El último refugio antes de la selva.'},
 {k:'corsaria',n:'Bahía Corsaria',x:1490,y:560,c:68,calle:'adoquin',base:'playa',mu:0,ar:['palma0','palma2','arb1'],li:'Ron, velas y cuentas pendientes.'},
 {k:'skarnheim',n:'Skarnheim',x:560,y:1640,c:59,calle:'madera',base:'nieve',mu:'palo',ar:['pinon1','pinon2','arbn'],li:'El fuego nunca se apaga en el norte.'},
 {k:'yelmar',n:'Yelmar',x:250,y:1360,c:20,calle:'ladrillo',base:'adoquin',mu:'negra',ar:['seco1','ruina0','colr_gris'],li:'Fue la ciudad más grande del mundo. Quedan sus barrios.'},
 {k:'minaferro',n:'Minaferro',x:1720,y:1560,c:14,calle:'tierra',base:'estepa',mu:'palo',ar:['tienda0','seco2','arbs'],li:'Un campamento minero en tierra de orcos.'},
 {k:'rathmoor',n:'Rathmoor',x:1760,y:1080,c:16,calle:'ladrillo',base:'otono',mu:'ladrillo',ar:['otono0','otono1','arbo'],li:'Hornos, humo y máquinas que nadie apaga.'},
 {k:'issara',n:'Issara',x:330,y:520,c:18,calle:'arenisca',base:'estepa',mu:'arena',ar:['palma1','roble2','arbs'],li:'La ciudad del sol y sus cúpulas azules.'},
];
// quien viaja a donde. Cada puerto tiene sus rutas; los demas se alcanzan con escala.
export const RUTAS={
 puerto:['valdoria','lirien','aelunor','vadoscuro'],
 valdoria:['lirien','aelunor','vadoscuro','edrath','puertoselva','corsaria','skarnheim','rathmoor','yelmar','puerto'], lirien:['valdoria','aelunor','vadoscuro','edrath','skarnheim','yelmar'], aelunor:['valdoria','lirien','vadoscuro','edrath','yelmar'],
 vadoscuro:['valdoria','lirien','aelunor','edrath','darzahir','sekhara','puertoselva','corsaria','skarnheim','issara','rathmoor','yelmar'], darzahir:['vadoscuro','sekhara','puertoselva','corsaria','issara','yelmar'], sekhara:['darzahir','vadoscuro','edrath','puertoselva','corsaria','yelmar'],
 edrath:['valdoria','lirien','aelunor','vadoscuro','puertoselva','sekhara','corsaria','rathmoor'], puertoselva:['valdoria','vadoscuro','darzahir','sekhara','edrath','corsaria','rathmoor','yelmar'], corsaria:['valdoria','vadoscuro','edrath','darzahir','sekhara','puertoselva','yelmar'],
 skarnheim:['valdoria','lirien','vadoscuro'], yelmar:['corsaria','valdoria','lirien','aelunor','vadoscuro','darzahir','sekhara','puertoselva'], rathmoor:['valdoria','edrath','vadoscuro','puertoselva','issara'], issara:['rathmoor','vadoscuro','darzahir'] };
export const BARCAS={'Isla Verde':'lirien','Isla de la Pesadilla':'valdoria','Isla Perdida':'issara','Isla del Trueno':'skarnheim','Roca del Faro':'edrath','Cayo Calavera':'corsaria','Isla del Loro':'corsaria','Isla Humeante':'corsaria'};
export const VAPOR=['khazgar','minaferro'], ALFOMBRA=['darzahir','khazgar','edrath','skarnheim','minaferro','issara'];
export const RECUERDO={valdoria:'Seda de la corte',vadoscuro:'Especias del pantano',aelunor:'Néctar élfico',lirien:'Flores siempre verdes',corsaria:'Frasco de ron añejo',puertoselva:'Colmillo tallado',darzahir:'Miel de avispa de arena',sekhara:'Bálsamo de momia'};
// lugares por los que hay que pasar si o si
export const HITOS=[['Puente de los Enanos',947,1084],['Paso de la Cordillera',1012,522]];
export const MAZ=['tierra','piedra','fuego','hielo','musgo','arena','morada'];
