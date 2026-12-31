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
 cerezal:{s:'prado',s2:'pasto',na:[[['cerezo0','cerezo1','cerezo2'],2.1],[['petalos'],1.5],[['arb1','mata1','florsil2'],1.9],[['roca_gris1'],0.25]],mo:'gris',md:0.05},
 bambual:{s:'musgo',s2:'selva',na:[[['bambu0','bambu1','bambu0'],4.6],[['helecho1','mata1'],2.0],[['roca_gris1','tocon'],0.4]],mo:'gris',md:0.08},
 arrecife:{s:'playa',s2:'arena_roja',na:[[['coral0','coral1','coral2'],3.2],[['roca_arena1','roca_gris1'],0.5],[['huesos'],0.05]],mo:'arena',md:0.09},
 hongos:{s:'musgo',s2:'barro',na:[[['setag0','setag1','setag2'],2.0],[['seta0','seta1','seta2'],1.7],[['helecho0','mata1'],1.6],[['cri_verde'],0.05]],mo:'gris',md:0.07},
 sabana:{s:'estepa',s2:'prado',na:[[['baobab0','baobab1'],0.36],[['arbs','zarza'],2.4],[['termita'],0.4],[['roca_roja1'],0.3]],mo:'roja',md:0.05},
 quemado:{s:'ceniza',s2:'tierra',na:[[['seco0','seco1','seco2'],3.6],[['tocon','tronco'],1.0],[['roca_negra1'],0.5],[['cri_rojo'],0.05]],mo:'negra',md:0.08},
 cristal:{s:'hielo',s2:'roca',na:[[['crig0','crig1'],1.0],[['cri_azul','cri_morado'],0.8],[['roca_hielo1','roca_gris1'],0.9]],mo:'hielo',md:0.12},
 oseo:{s:'arena',s2:'roca',na:[[['huesos'],1.5],[['huesosg'],0.2],[['roca_arena0','roca_arena1'],0.7],[['zarza','seco2'],0.8]],mo:'arena',md:0.13},
 floral:{s:'prado',s2:'musgo',na:[[['florg0','florg1','florg2'],0.85],[['florsil0','florsil1','florsil2'],3.4],[['roble0','arb1','cerezo1'],0.8],[['mata0','helecho1'],1.2],[['roca_gris1'],0.2]],mo:'gris',md:0.05},
};
// regiones: nombre, centro, peso (metros), bioma, nivel, monstruos
export const REG=[
 ['Llanos de Valdoria',760,900,150,'pradera',8,['lobo','bandido','ballestero']],['Granjas del Sur',690,800,55,'granja',6,['rata','lobo']],['Bosque del Rey',600,930,95,'bosque',14,['lobo','arana','bandido']],['Colinas Viejas',860,800,85,'montana',22,['trol','minotauro','cornudo']],['Camposanto Olvidado',870,980,45,'cementerio',24,['esqueleto','quemado','acolito']],
 ['Costa de Poniente',505,815,80,'playa',10,['cangrejo','grume']],['Robledal Rojo',560,1080,95,'otonal',18,['lobo','ballestero','arana']],
 ['Campos de Lirien',640,1240,110,'pradera',14,['retono','jade','trolj']],['Pinar de Lirien',780,1270,100,'bosque',20,['arana','trol','arbolm']],['Montes del Norte',560,1310,85,'montana',30,['trol','minotauro']],['Ruinas de Aldor',860,1180,55,'ruina',34,['esqueleto','caido','acolito']],
 ['Montes de Khazgar',955,1010,110,'montana',32,['enanomalo','minotauro','trol']],['Bosque de Aelunor',1020,1200,120,'elfico',26,['elfo','arbolm','arana']],['Hojas Doradas',1130,1290,80,'otonal',30,['elfo','arana']],['Paso Quebrado',1100,1050,70,'montana',40,['orco','minotauro']],
 ['Pantano de Vadoscuro',1100,850,120,'pantano',28,['lagarto','arana','ahogado']],['Ciénaga Honda',1230,790,85,'pantano',42,['lagarto','ahogado','cantor']],['Llanura del Estrago',980,800,60,'volcan',60,['orco','caido','dragoncito']],
 ['Arenas de Dar-Zahir',224,910,140,'desierto',36,['escorpion','bandidoa','lagarto']],['Cañón Escarlata',134,1000,80,'canon',48,['escorpion','minotauro','orco']],['Playa del Oasis',334,820,70,'playa',30,['cangrejo','escorpion']],
 ['Desierto de Sekhara',1365,1812,150,'desierto',50,['momia','escorpion','escarabajo']],['Valle de los Reyes',1465,1902,60,'desierto',70,['momia','caidoa','escarabajo']],['Costa Quemada',1215,1702,70,'canon',55,['escorpion','lagarto']],
 ['Selva de Puerto Selva',995,1772,150,'selva',38,['lagarto','pantera','arana']],['Selva Profunda',1105,1882,85,'selva',58,['pantera','lagartom','arana']],['Costa de las Palmas',895,1672,75,'playa',28,['cangrejo','lagarto']],
 ['Isla Corsaria',202,264,90,'playa',30,['pirata','cangrejo']],['Isla del Loro',357,174,60,'selva',40,['pirata','pantera']],['Cayo Calavera',197,96,50,'playa',44,['pirata','esqueleto']],['Isla Humeante',352,354,45,'volcan',75,['demoniete','quemado']],
 ['Tundra de Skarnheim',800,444,130,'nieve',44,['lobob','yeti','barbaro']],['Glaciar Eterno',640,494,95,'glaciar',72,['yeti','golemh','lobob']],['Bosque Blanco',930,494,90,'nieve',56,['lobob','barbaro','yeti']],['Isla de Hielo',1030,524,80,'glaciar',84,['golemh','dragonh']],
 ['Prados de Edrath',1795,1340,120,'pradera',26,['cornudo','deser','minotauro']],['Bosque de Edrath',1695,1440,80,'bosque',36,['orco','trol','arana']],['Montes de Edrath',1895,1450,75,'montana',52,['ciclope','minotauro']],
 ['Estepa de Minaferro',1705,432,160,'estepa',60,['orco','orcoch','lobor']],['Montes de Dragón',1825,522,95,'volcan',95,['dragon','dragoncito','demoniete']],['Cañada Roja',1575,322,80,'canon',72,['orco','ciclope','orcoch']],['Bambudal',1565,522,70,'selva',66,['lagartom','pantera']],
 ['Páramo de Rathmoor',1460,1145,100,'otonal',70,['gargola','cultista','golem']],['Ruinas de Rathmoor',1550,1205,65,'ruina',88,['golem','gargola','caido']],
 ['Estepa de Issara',1520,812,120,'estepa',64,['minotauro','esfingem','escorpion']],['Desierto de Issara',1440,722,80,'desierto',82,['esfingem','momia','escarabajo']],['Olivar',1600,892,60,'pradera',50,['bandidoa','leon']],
 ['Barrios de Yelmar',230,1760,110,'ruina',78,['golem','mutante','cultista']],['Ciénaga de Yelmar',310,1840,60,'pantano',86,['mutante','lagartom','ahogado']],
 ['Isla de la Pesadilla',1858,940,150,'pesadilla',130,['demonio','gargolap','cultista']],['Campo de Lava',1928,880,60,'volcan',160,['demonio','dragon','demoniete']],
 ['Isla Verde',1760,1694,120,'elfico',24,['elfo','arbolm']],['Isla del Trueno',205,1275,120,'montana',76,['ciclope','gargola']],['Isla Perdida',170,520,120,'selva',100,['lagartom','dragon','pantera']],['Roca del Faro',1280,138,70,'pradera',34,['cangrejo','pirata']],
 // tierras nuevas (v177), en el orden de mapa/tierras_datos.py: el numero de region esta guardado en el mapa
 ['Valle de los Cerezos',532,1591,118,'cerezal',34,['elfo','pantera','enanomalo']],
 ['Bambudal del Viento',480,1760,114,'bambual',46,['pantera','orco','ara2']],
 ['Jardín del Emperador Ausente',561,1926,122,'cerezal',60,['caid2','elfa','gargola']],
 ['Marismas del Estrecho',791,1500,137,'pantano',30,['lagarto','aho2','escorpion']],
 ['Costa de las Garzas',1080,1540,106,'playa',36,['pirata','lagarto','aho2']],
 ['Bosque Salado',1390,1560,101,'bosque',44,['ara2','orco','lobor']],
 ['Arrecife Seco',1640,1900,126,'arrecife',56,['cangg','sirena','lagartom']],
 ['Mar Caído',1900,1900,132,'arrecife',72,['cangg','corald','sirena']],
 ['Bajos de Nácar',1946,1653,113,'arrecife',64,['cangg','sirena','corald']],
 ['Bosque de los Sombreros',1265,1230,78,'hongos',50,['hongoj','ara2','elfo']],
 ['Umbral de las Esporas',1480,1420,125,'hongos',68,['hongog','hongoj','ara2']],
 ['Claro Azul',1272,1042,91,'hongos',44,['hongoj','lagarto','elfo']],
 ['Vado de los Gigantes',1651,1133,114,'floral',80,['ciclope','golem','gargola']],
 ['Sabana del Trueno',193,1470,145,'sabana',58,['leon','lobor','rino']],
 ['Llanura de los Baobabs',370,1201,110,'sabana',48,['leon','escorpion','pantera']],
 ['Costa de los Náufragos',441,77,75,'playa',34,['pirata','aho2','lagarto']],
 ['Palmar Hundido',420,500,151,'selva',42,['pantera','lagarto','ara2']],
 ['Selva Negra',500,250,108,'selva',64,['lagartom','ara2','pantera']],
 ['Taiga Muda',660,200,116,'nieve',84,['golemh','yeti','lobog']],
 ['Bosque Quemado',898,130,108,'quemado',104,['lenador','dragon','quem3']],
 ['Campo de los Géiseres',1124,251,116,'volcan',122,['malde','dragon','ciclh']],
 ['Desierto de Cristal',1330,500,125,'cristal',138,['golcri','lobcri','vampi']],
 ['El Espejo Roto',1290,300,113,'cristal',160,['golcri','viden','lobcri']],
 ['Tierra de Huesos',1500,116,132,'oseo',150,['coleh','minoc','draghu']],
 ['El Costillar',1780,110,121,'oseo',178,['draghu','coleh','liche']],
 ['Playa de los Colosos',1964,249,87,'oseo',165,['minoc','coleh','lagaf']],
 ['Jardines Colgantes',1766,703,111,'floral',92,['golem','hechi','gargola']],
 ['Terrazas del Sol',1952,690,98,'floral',108,['hechi','anubs','golem']],
];
// ciudades: k estilo, casas como en el original, calle, base, muralla
export const CIU=[
 {k:'valdoria',n:'Valdoria',x:760,y:900,c:118,calle:'adoquin',base:'pasto',mu:'piedra',ar:['roble0','roble1','arb0'],li:'La capital. Todos los caminos salen de aquí.'},
 {k:'lirien',n:'Lirien',x:640,y:1240,c:97,calle:'adoquin',base:'prado',mu:'piedra',ar:['roble1','pino2','arb1'],li:'Ciudad libre del norte, gobernada por una reina.'},
 {k:'khazgar',n:'Khazgar',x:955,y:1010,c:52,calle:'adoquin',base:'roca',mu:'piedra',ar:['roca_gris1','pino2'],li:'Los enanos la tallaron dentro de la montaña.'},
 {k:'aelunor',n:'Aelunor',x:1020,y:1200,c:52,calle:'musgo',base:'prado',mu:0,ar:['elfico0','elfico1','helecho0'],li:'La ciudad de los elfos, escondida entre árboles gigantes.'},
 {k:'vadoscuro',n:'Vadoscuro',x:1100,y:850,c:65,calle:'madera',base:'barro',mu:'palo',ar:['juncos','seco2','roble2'],li:'Comerciantes ricos sobre un pantano.'},
 {k:'darzahir',n:'Dar-Zahir',x:224,y:910,c:74,calle:'arenisca',base:'arena',mu:'arena',ar:['palma0','palma1','cactus0'],li:'La perla del desierto, junto a su oasis.'},
 {k:'sekhara',n:'Sekhara',x:1365,y:1812,c:116,calle:'arenisca',base:'arena',mu:'arena',ar:['palma1','cactus1','obelisco'],li:'La ciudad de las pirámides y los reyes dormidos.'},
 {k:'edrath',n:'Edrath',x:1795,y:1340,c:129,calle:'blanco',base:'prado',mu:'blanca',ar:['roble0','roble2','arb1'],li:'La isla de los caballeros y su academia.'},
 {k:'puertoselva',n:'Puerto Selva',x:975,y:1752,c:44,calle:'tierra',base:'selva',mu:'palo',ar:['palma0','selva2','helecho0'],li:'El último refugio antes de la selva.'},
 {k:'corsaria',n:'Bahía Corsaria',x:202,y:264,c:68,calle:'adoquin',base:'playa',mu:0,ar:['palma0','palma2','arb1'],li:'Ron, velas y cuentas pendientes.'},
 {k:'skarnheim',n:'Skarnheim',x:800,y:444,c:59,calle:'madera',base:'nieve',mu:'palo',ar:['pinon1','pinon2','arbn'],li:'El fuego nunca se apaga entre tanto hielo.'},
 {k:'yelmar',n:'Yelmar',x:230,y:1760,c:20,calle:'ladrillo',base:'adoquin',mu:'negra',ar:['seco1','ruina0','colr_gris'],li:'Fue la ciudad más grande del mundo. Quedan sus barrios.'},
 {k:'minaferro',n:'Minaferro',x:1685,y:432,c:14,calle:'tierra',base:'estepa',mu:'palo',ar:['tienda0','seco2','arbs'],li:'Un campamento minero en tierra de orcos.'},
 {k:'rathmoor',n:'Rathmoor',x:1460,y:1145,c:16,calle:'ladrillo',base:'otono',mu:'ladrillo',ar:['otono0','otono1','arbo'],li:'Hornos, humo y máquinas que nadie apaga.'},
 {k:'issara',n:'Issara',x:1520,y:812,c:18,calle:'arenisca',base:'estepa',mu:'arena',ar:['palma1','roble2','arbs'],li:'La ciudad del sol y sus cúpulas azules.'},
];
// quien viaja a donde. Cada puerto tiene sus rutas; los demas se alcanzan con escala.
export const RUTAS={
 puerto:['valdoria','lirien','aelunor','vadoscuro'],
 valdoria:['lirien','aelunor','vadoscuro','edrath','puertoselva','corsaria','skarnheim','rathmoor','yelmar','puerto'], lirien:['valdoria','aelunor','vadoscuro','edrath','skarnheim','yelmar'], aelunor:['valdoria','lirien','vadoscuro','edrath','yelmar'],
 vadoscuro:['valdoria','lirien','aelunor','edrath','darzahir','sekhara','puertoselva','corsaria','skarnheim','issara','rathmoor','yelmar'], darzahir:['vadoscuro','sekhara','puertoselva','corsaria','issara','yelmar'], sekhara:['darzahir','vadoscuro','edrath','puertoselva','corsaria','yelmar'],
 edrath:['valdoria','lirien','aelunor','vadoscuro','puertoselva','sekhara','corsaria','rathmoor'], puertoselva:['valdoria','vadoscuro','darzahir','sekhara','edrath','corsaria','rathmoor','yelmar'], corsaria:['valdoria','vadoscuro','edrath','darzahir','sekhara','puertoselva','yelmar'],
 skarnheim:['valdoria','lirien','vadoscuro'], yelmar:['corsaria','valdoria','lirien','aelunor','vadoscuro','darzahir','sekhara','puertoselva'], rathmoor:['valdoria','edrath','vadoscuro','puertoselva','issara'], issara:['rathmoor','vadoscuro','darzahir'] };
export const BARCAS={'Isla Verde':'edrath','Isla de la Pesadilla':'rathmoor','Isla Perdida':'darzahir','Isla del Trueno':'lirien','Roca del Faro':'skarnheim','Cayo Calavera':'corsaria','Isla del Loro':'corsaria','Isla Humeante':'corsaria','Valle de los Cerezos':'lirien','Costa de las Garzas':'puertoselva','Palmar Hundido':'corsaria','Campo de los Géiseres':'skarnheim'};
export const VAPOR=['khazgar','minaferro'], ALFOMBRA=['darzahir','khazgar','edrath','skarnheim','minaferro','issara'];
export const RECUERDO={valdoria:'Seda de la corte',vadoscuro:'Especias del pantano',aelunor:'Néctar élfico',lirien:'Flores siempre verdes',corsaria:'Frasco de ron añejo',puertoselva:'Colmillo tallado',darzahir:'Miel de avispa de arena',sekhara:'Bálsamo de momia'};
// lugares por los que hay que pasar si o si
export const HITOS=[['Puente de los Enanos',947,1084],['Paso de la Cordillera',1187,1794]];
export const MAZ=['tierra','piedra','fuego','hielo','musgo','arena','morada'];
