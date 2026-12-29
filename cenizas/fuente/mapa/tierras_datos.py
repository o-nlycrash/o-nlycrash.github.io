# las tierras nuevas de v177. n nombre, t tierra (las zonas de una misma tierra van pegadas), x,y centro, r radio, b bioma, ni nivel, m monstruos, cv cuevas [tema, cuanto mas fuerte que el campo, pisos]
Z=lambda n,t,x,y,r,b,ni,m,cv,lu=None:dict(n=n,t=t,x=x,y=y,r=r,b=b,ni=ni,m=m.split(),cv=cv,lu=lu)
ZON=[
 Z('Valle de los Cerezos','cerezos',530,1590,70,'cerezal',34,'elfo pantera enanomalo',[('musgo',1.0,1),('tierra',1.2,2)]),
 Z('Bambudal del Viento','cerezos',480,1760,70,'bambual',46,'pantera orco ara2',[('musgo',1.1,2),('piedra',1.3,2)]),
 Z('Jardín del Emperador Ausente','cerezos',560,1925,70,'cerezal',60,'caid2 elfa gargola',[('mz_gris',1.15,3)]),
 Z('Marismas del Estrecho','estrecho',790,1500,60,'pantano',30,'lagarto aho2 arana',[('musgo',1.1,2)]),
 Z('Costa de las Garzas','estrecho',1080,1540,60,'playa',36,'cangrejo pirata lagarto',[('piedra',1.1,1)]),
 Z('Bosque Salado','estrecho',1390,1560,60,'bosque',44,'ara2 orco lobor',[('tierra',1.15,2)]),
 Z('Arrecife Seco','arrecife',1640,1900,80,'arrecife',56,'cangg sirena lagartom',[('piedra',1.1,2)]),
 Z('Mar Caído','arrecife',1900,1900,80,'arrecife',72,'cangg corald sirena',[('piedra',1.15,3),('morada',1.3,1)]),
 Z('Bajos de Nácar','arrecife',1940,1660,60,'arrecife',64,'cangg sirena corald',[('piedra',1.2,2)]),
 Z('Bosque de los Sombreros','hongos',1265,1230,70,'hongos',50,'hongoj ara2 elfo',[('musgo',1.1,2)]),
 Z('Umbral de las Esporas','hongos',1480,1420,70,'hongos',68,'hongog hongoj ara2',[('musgo',1.2,3)]),
 Z('Claro Azul','hongos',1275,1040,50,'hongos',44,'hongoj lagarto arana',[('musgo',1.15,1)]),
 Z('Vado de los Gigantes','gigantes',1650,1130,70,'floral',80,'ciclope golem gargola',[('piedra',1.15,2)]),
 Z('Sabana del Trueno','sabana',200,1470,80,'sabana',58,'leon lobor rino',[('tierra',1.15,2)]),
 Z('Llanura de los Baobabs','baobab',370,1200,70,'sabana',48,'leon escorpion pantera',[('arena',1.1,2)]),
 Z('Costa de los Náufragos','suroeste',440,70,60,'playa',34,'pirata cangrejo aho2',[('piedra',1.1,1)]),
 Z('Palmar Hundido','suroeste',420,500,80,'selva',42,'pantera lagarto ara2',[('musgo',1.1,2)]),
 Z('Selva Negra','suroeste',500,250,80,'selva',64,'lagartom ara2 pantera',[('mz_negra',1.15,3),('musgo',1.2,1)]),
 Z('Taiga Muda','taiga',660,200,80,'nieve',84,'golemh yeti lobog',[('hielo',1.15,3)]),
 Z('Bosque Quemado','taiga',900,140,80,'quemado',104,'lenador dragon quem3',[('fuego',1.15,2),('mz_negra',1.25,2)]),
 Z('Campo de los Géiseres','taiga',1110,240,70,'volcan',122,'malde dragon ciclh',[('fuego',1.2,3)]),
 Z('Desierto de Cristal','cristal',1330,500,90,'cristal',138,'golcri lobcri vampi',[('hielo',1.15,2)]),
 Z('El Espejo Roto','cristal',1290,300,70,'cristal',160,'golcri viden lobcri',[('morada',1.15,3)]),
 Z('Tierra de Huesos','huesos',1500,120,80,'oseo',150,'coleh minoc draghu',[('arena',1.15,3)]),
 Z('El Costillar','huesos',1780,110,80,'oseo',178,'draghu coleh liche',[('mz_negra',1.2,3)]),
 Z('Playa de los Colosos','huesos',1960,240,70,'oseo',165,'minoc coleh lagaf',[('piedra',1.2,2)]),
 Z('Jardines Colgantes','jardines',1760,700,80,'floral',92,'golem hechi gargola',[('mz_gris',1.15,3)]),
 Z('Terrazas del Sol','jardines',1950,690,70,'floral',108,'hechi anubs golem',[('arena',1.15,2)]),
]
B=lambda s,s2,na,mo,md,lu:dict(s=s,s2=s2,na=na,mo=mo,md=md,lu=lu)
BIOS={
 'cerezal':B('prado','pasto',[[['cerezo0','cerezo1','cerezo2'],2.1],[['petalos'],1.5],[['arb1','mata1','florsil2'],1.9],[['roca_gris1'],.25]],'gris',.05,['altar','farolas','campa','circulo']),
 'bambual':B('musgo','selva',[[['bambu0','bambu1','bambu0'],4.6],[['helecho1','mata1'],2.0],[['roca_gris1','tocon'],.4]],'gris',.08,['chozas','altar','ruina']),
 'arrecife':B('playa','arena_roja',[[['coral0','coral1','coral2'],3.2],[['roca_arena1','roca_gris1'],.5],[['huesos'],.05]],'arena',.09,['barcos','ancla','restos']),
 'hongos':B('musgo','barro',[[['setag0','setag1','setag2'],2.0],[['seta0','seta1','seta2'],1.7],[['helecho0','mata1'],1.6],[['cri_verde'],.05]],'gris',.07,['circuloh','chozas','ruina']),
 'sabana':B('estepa','prado',[[['baobab0','baobab1'],.36],[['arbs','zarza'],2.4],[['termita'],.40],[['roca_roja1'],.3]],'roja',.05,['yurtas','huesos','campa','aguada']),
 'quemado':B('ceniza','tierra',[[['seco0','seco1','seco2'],3.6],[['tocon','tronco'],1.0],[['roca_negra1'],.5],[['cri_rojo'],.05]],'negra',.08,['hogueras','ruina','huesos']),
 'cristal':B('hielo','roca',[[['crig0','crig1'],1.0],[['cri_azul','cri_morado'],.8],[['roca_hielo1','roca_gris1'],.9]],'hielo',.12,['circulo','huesos','obeliscos']),
 'oseo':B('arena','roca',[[['huesos'],1.5],[['huesosg'],.20],[['roca_arena0','roca_arena1'],.7],[['zarza','seco2'],.8]],'arena',.13,['huesos','tumbas_a','circulo','obeliscos']),
 'floral':B('prado','musgo',[[['florg0','florg1','florg2'],.85],[['florsil0','florsil1','florsil2'],3.4],[['roble0','arb1','cerezo1'],.8],[['mata0','helecho1'],1.2],[['roca_gris1'],.2]],'gris',.05,['templo','fuente','circulo','farolas']),
 'pantano':B('barro','pantano',0,'gris',.01,['chozas','ruina','restos']),'playa':B('playa','arena',0,'arena',.0,['restos','campa','barcos']),'bosque':B('pasto','musgo',0,'gris',.05,['campa','circulo','tumbas']),
 'selva':B('selva','musgo',0,'gris',.04,['templo','chozas','ruina']),'nieve':B('nieve','nieve',0,'nieve',.08,['campa','circulo','tumbas']),'volcan':B('ceniza','roca',0,'negra',.18,['huesos','hogueras','circulo_n']),
}
def _l(L): return lambda P,A,U:[P(*q) for q in L]
def _an(n,r,f,*c): return lambda P,A,U:([P(*q) for q in c],A(n,r,lambda a,b,k:P(f(k),a,b)))
LUGAR={ # radio, suelo, dibujo
 'campa':(6,'tierra',lambda P,A,U:[P('fogata',0,0),P('tienda1',-3.6,2.2),P('tienda2',3.4,2.6),P('tienda0',0,4.6),P('cajon',-2,.8),P('barril',2.6,-.6),P('cofre',.2,2.6)]),
 'altar':(5.4,'adoquin',_l([['runap',0,.6],['farole',-3.4,-.6],['farole',3.4,-.6],['colr_gris',-3.0,2.6],['col_gris',3.0,2.6],['banco_',-1.6,-2.2],['banco_',1.6,-2.2]])),
 'farolas':(5.4,None,_l([['pozo',0,.8],['farole',-3.6,0],['farole',3.6,0],['farole',0,-3.4],['banco_',-2.6,-2.4],['florsil2',2.6,-2.2],['florsil0',-3,2.6]])),
 'circulo':(6,None,_an(9,4.8,lambda k:'col_gris' if k%3 else 'colr_gris',('cri_verde',0,0))),
 'circuloh':(6,None,_an(10,4.9,lambda k:'seta1' if k%2 else 'seta2',('cri_verde',0,0))),
 'circulo_n':(6,'negro',_an(9,4.8,lambda k:'col_negra' if k%3 else 'colr_negra',('cri_morado',0,0))),
 'obeliscos':(6.4,'arenisca',_an(5,4.8,lambda k:'obelisco',('runap',0,.2))),
 'chozas':(8,'tierra',_an(5,5.6,lambda k:'tienda0',('fogata',0,0),('bandera2',1.8,1.8))),
 'yurtas':(8,'tierra',_an(5,5.6,lambda k:'yurta'+str(k%2),('fogata',0,0),('bandera0',1.8,1.8))),
 'ruina':(6.6,'adoquin',lambda P,A,U:(P('estatua',0,1),A(4,3.6,lambda a,b,k:P('colr_gris' if k%2 else 'col_gris',a,b)),P('ruina0',-4.6,-1.6),P('ruina0',4.4,2.4),P('ruina0',1.8,-4))),
 'templo':(7.6,'musgo',lambda P,A,U:(A(6,5,lambda a,b,k:P('colr_arena' if k%2 else 'col_arena',a,b)),P('esfinge',0,.8))),
 'fuente':(6.4,'blanco',lambda P,A,U:(P('fuente',0,.4),A(6,4.8,lambda a,b,k:P('arb1' if k%2 else 'florsil0',a,b)))),
 'restos':(4.6,None,_l([['bote',0,0],['cajon',2.4,.8],['barril',-2,-1],['cofre',3,-1.6]])),
 'barcos':(7,'arena',_l([['naufragio',0,1.2],['cajon',-4.2,-1],['barril',4.0,-.8],['monton',1.6,-2.4],['cofre',-1.6,-2.6]])),
 'ancla':(5,'arena',_l([['tronco',-2,1.4],['tronco',2.2,1.8],['cofre',0,.4],['coral1',-3.4,-1.2],['coral0',3.4,-1.2]])),
 'huesos':(5,None,_l([['huesosg',0,0],['huesos',-3,-1],['huesos',2.6,2],['nido',3.4,-2]])),
 'tumbas':(6,'tierra',lambda P,A,U:([P('tumba'+str(k%3),-3.6+k%3*3.6,-3+k//3*2.6) for k in range(9)],P('seco0',5.4,3))),
 'tumbas_a':(6,'arenisca',lambda P,A,U:(A(6,4.4,lambda a,b,k:P('col_arena' if k%2 else 'colr_arena',a,b)),P('sarco',-1.4,0),P('sarcoa',1.4,0))),
 'hogueras':(6,'tierra',_an(6,4.4,lambda k:'brasero' if k%2 else 'tocon',('fogata',0,0))),
 'aguada':(6,'tierra',_l([['pozo',0,.6],['huesos',-3,-1.4],['arbs',3.6,1.4],['tronco',2.6,-2.2],['espanta',-3.8,1.8]])),
}
# puentes a pie: (tierra, x, y, cuanto se busca alrededor)
PUE=[('baobab',430,1180,80),('cerezos',420,1500,60),('hongos',1270,1360,70),('gigantes',1640,1240,70),('sabana',200,1390,70),('taiga',760,290,110),('huesos',1700,240,110),('jardines',1700,760,80),('arrecife',1700,1760,90),('cristal',1330,620,110)]
# muelles: (nombre, tierra, x, y, radio)
DOC=[('Valle de los Cerezos','cerezos',620,1530,110),('Costa de las Garzas','estrecho',1080,1540,140),('Palmar Hundido','suroeste',400,440,160),('Campo de los Géiseres','taiga',1110,240,160)]
CVN={('Jardín del Emperador Ausente',0):'Palacio del Emperador Ausente',('Mar Caído',0):'El Vientre de la Ballena',('Umbral de las Esporas',0):'La Raíz que Respira',('Selva Negra',0):'Templo de la Luna Muerta',('Taiga Muda',0):'La Garganta Muda',('Campo de los Géiseres',0):'Las Calderas',('El Espejo Roto',0):'El Otro Lado del Espejo',('El Costillar',0):'La Catedral de Hueso',('Jardines Colgantes',0):'Las Terrazas Hundidas',('Sabana del Trueno',0):'La Guarida de la Leona'}
# hallazgos nuevos: zona, suelo, radio, dibujo, frente
ESC={
 'arbolazo':('Valle de los Cerezos','pasto',6.4,[['cerezo2',0,.8],['banco_',-3.0,-1.4],['banco_',3.0,-1.4],['farole',-4.4,.6],['farole',4.4,.6],['petalos',-1.8,-2.6],['petalos',1.9,-2.7]],(0,-.6)),
 'ballena':('Mar Caído','arena',7,[['huesosg',-2.6,.6],['huesosg',2.6,.6],['coral0',-5.6,-1.6],['coral2',5.4,-1.4],['bote',0,-3.0],['farole',-1.2,3.4]],(0,-1.4)),
 'coro':('Umbral de las Esporas','musgo',7,[['setag1',0,1.6],['setag0',-4.2,.4],['setag2',4.2,.4],['seta1',-2.0,-2.4],['seta2',2.0,-2.4],['banco_',0,-2.9]],(0,.5)),
 'reyleon':('Sabana del Trueno','tierra',7,[['baobab1',0,1.6],['huesos',-3.6,-1.4],['huesos',3.5,-1.6],['antorcha',-2.4,-.4],['antorcha',2.4,-.4],['totem',-5,1.4],['totem',5,1.4]],(0,.2)),
 'cartel':('Bosque Quemado','ceniza',5.4,[['seco0',-3.4,1.6],['seco1',3.4,1.8],['cartel',0,.4],['tocon',-2.4,-1.6],['brasero',2.6,-1.4]],(0,-.5)),
 'espejo':('El Espejo Roto','negro',6.4,[['crig0',-3.4,.8],['crig1',3.4,.8],['h_espejo',0,.8],['cri_azul',-2.2,-2.4],['cri_morado',2.4,-2.4]],(0,-.2)),
 'costilla':('El Costillar','arenisca',7,[['huesosg',-3.8,.6],['huesosg',3.8,.6],['h_trono',0,1.6],['brasero',-1.8,-1.2],['brasero',1.8,-1.2]],(0,.8)),
}
