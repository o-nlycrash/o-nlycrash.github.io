// Vecinos del pueblo: quien es, donde esta, por donde camina y que dice
export const NPCS=[
 {f:'banquero',n:'Aldric',o:'Banquero',x:27,y:7.5,a:-1.57,g:'agree',ruta:[[26.3,7.5],[27.7,7.5],[27,7.5]],alc:2.6,casa:2,serv:'banco',bt:'Abrir el banco',
  d:['Bienvenido al depósito. Lo que guardes aquí está más seguro que en tu mochila.','Párate en una casilla roja y abre tu casillero. Todos llevan a la misma bóveda, la tuya.','También cuido tu oro. El que lleves encima se puede perder si caes; el del banco, nunca.']},
 {f:'herrero',n:'Borgan',o:'Herrero',x:1.35,y:1.25,a:-1.57,g:'chop',h:'agree',alc:2.6,serv:'herrero',bt:'Ver la herrería',
  d:['¡Cuidado con las chispas! Este acero no se dobla solo.','Vendo acero, ballestas, bastones y armaduras. Cada cual lleva lo que su oficio y su nivel aguantan.','Tráeme oro y huesos viejos y mejoraré lo que llevas puesto. Para el último golpe de forja necesito el sello de un Guardián.']},
 {f:'tabernero',n:'Tobías',o:'Tabernero',x:-7.75,y:-16.12,a:-1.57,g:'agree',alc:2.4,casa:1,
  d:['¡Pasa, pasa! Aquí el fuego siempre está encendido.','Dicen que de noche se oye cavar bajo el cementerio... y nadie está cavando.','Cuando haya trabajo para alguien valiente, lo sabrás por mí.']},
 {f:'tendera',n:'Mirna',o:'Tendera',x:30.4,y:-16.6,a:-1.57,g:'greet_01',ruta:[[29.5,-16.6],[31.2,-16.6],[30.4,-16.6]],alc:2.6,casa:4,serv:'tienda',bt:'Comerciar',
  d:['Pociones frescas y runas recién grabadas. No bajes a la cripta sin ellas.','Las rojas cierran heridas y las azules devuelven el maná. No las confundas.','Y compro lo que traigas de la cripta: colas, huesos, hierro viejo... Todo le sirve a alguien.']},
 {f:'sacerdote',n:'Padre Osric',o:'Sacerdote',x:21.9,y:-15.62,a:-1.57,g:'bow',ruta:[[19.9,-15.62],[21.9,-15.62]],alc:2.1,casa:3,serv:'templo',bt:'Pedir ayuda',
  d:['Que la llama te guarde, viajero.','Si caes en batalla, despertarás aquí, sobre el círculo.','Puedo curarte, y también bendecirte: cada bendición hace que pierdas menos si caes.']},
 {f:'guardia',n:'Hakon',o:'Guardia',x:5.55,y:-38.75,a:-1.57,g:'look_around',alc:1.9,
  d:['La puerta sur está abierta, pero el bosque no perdona. Baja primero a la cripta y sal cuando tengas nivel 6 o más.','Los lobos cazan en grupo y las arañas envenenan. No te metas entre los árboles.','Si te ves mal, corre al campamento de Bram, al suroeste. Ahí no entran.']},
 {f:'guardia',n:'Sigrid',o:'Guardia',x:8.4,y:-38.75,a:-1.57,g:'look_around',ruta:[[8.35,-30.5],[8.35,-26.5],[8.4,-38.75]],alc:1.9,
  d:['Hago la ronda hasta la plaza. Todo tranquilo, por ahora.','¿Viste la luz azul de la cripta? No estaba ahí la semana pasada.']},
 {f:'guardia',n:'Bram',o:'Explorador',ga:2.3,ti:[1.05,1.08,.86],x:187.0,y:-9.2,a:3.0,g:'look_around',alc:2.3,
  d:['Siéntate junto al fuego. Mientras arda, nada del bosque se acerca aquí.','Al sur está la guarida de los lobos, y al este, cruzando el río, el claro de las arañas.','En el claro maldito despertó algo viejo, con cuernos y fuego en el pecho. No vayas sin nivel 10 y buenas pociones.','El camino del este lleva a otra ciudad, pero los bandidos lo cortaron.']}
];
