// El Diario de Ilva: 24 paginas perdidas por el mundo y 8 tesoros con acertijo. Lo leen el juego y el servidor.
import {expDe} from './reglas.js';
// l: donde dicen que esta; x,y: lugar en el juego; t: titulo; d: texto
export const CAP=['La noche del fuego','Los siete juramentos','La ceniza camina','El nombre quemado'];
export const PAG=[
 {l:'El pueblo, camino al cementerio',x:7,y:-29,t:'Me llamo Ilva',d:'Era la archivista del rey. Anoto esto porque mañana dirán que el fuego fue un accidente. No lo fue. Yo tenía la llave de la sala, y él me la pidió sonriendo.'},
 {l:'Bosque de las Sombras, cerca del campamento',x:203,y:-3,t:'La cena',d:'Había cuarenta platos en la mesa y ninguno tenía comida. Cuando la corte se sentó, el rey mandó trabar las puertas por fuera. Yo estaba del lado de afuera. Todavía no me lo perdono.'},
 {l:'Los muelles de Puerto Bruma',x:281,y:-20.5,t:'Lo que ganó',d:'No murió. Eso fue lo que compró con cuarenta vidas: no morir. Lo vi levantarse de la silla con la corona pegada a la piel, preguntando por qué nadie aplaudía.'},
 {l:'Valdoria, dentro de las murallas',x:1760,y:900,t:'Huir de noche',d:'Llegué a Valdoria con los zapatos quemados. El rey de aquí me escuchó, cerró la ventana y dijo que no quería problemas con un vecino. Todos dijeron lo mismo, con otras palabras.'},
 {l:'El Puente de los Enanos',x:1947,y:1084,t:'El peaje',d:'Los enanos no cobran oro por cruzar, cobran una verdad. Les conté lo del rey. Guardaron silencio un buen rato y después me devolvieron tres monedas de cambio.'},
 {l:'Lirien, la ciudad blanca',x:1640,y:1240,t:'El mapa de Lirien',d:'La reina de Lirien me enseñó un mapa viejo con siete coronas dibujadas. Siete reyes habían jurado apagar el Primer Fuego si alguien lo despertaba. Seis de ellos ya estaban muertos.'},
 {l:'Vadoscuro, junto al agua',x:2100,y:850,t:'El primer juramento',d:'En Vadoscuro queda la nieta de uno de los siete. Vende velas. Dice que su abuelo juró sobre agua, y que por eso en su casa el fuego nunca prende a la primera.'},
 {l:'Khazgar, en la montaña',x:1955,y:1010,t:'El segundo juramento',d:'El rey enano juró sobre hierro. Forjó siete clavos para cerrar la puerta del Primer Fuego. Seis siguen en su lugar. El séptimo lo compró un forastero que pagó con ceniza templada.'},
 {l:'Aelunor, entre los árboles',x:2018.3,y:1199,t:'El tercer juramento',d:'Los elfos juraron sobre un árbol. Todavía está de pie, negro por un lado y verde por el otro. Me dijeron que la mitad que pierda decidirá cómo termina esto.'},
 {l:'Puerto Selva, al sur',x:1975.9,y:1752.5,t:'El cuarto juramento',d:'Aquí juraron sobre sangre de serpiente y después construyeron un templo para olvidarlo. Se hundió en una noche. Los pescadores dicen que las campanas suenan cuando alguien miente cerca.'},
 {l:'El Paso de la Cordillera',x:2187,y:1794,t:'Alguien me sigue',d:'Llevo cuatro días viendo la misma fogata detrás de mí. Hoy bajé a mirar. No había nadie, solo un círculo de ceniza con marcas de rodillas, como si el fuego se hubiera sentado a esperar.'},
 {l:'Sekhara, la ciudad del desierto',x:2365,y:1812,t:'El quinto juramento',d:'El faraón juró sobre su propio nombre y luego lo mandó borrar de todas las paredes. Sin nombre nadie puede reclamarle la promesa. Tampoco pueden despertarlo, por suerte.'},
 {l:'Dar-Zahir, en el mercado',x:1224,y:910,t:'El precio de la arena',d:'Un mercader me ofreció una botella con fuego que no quema. Le pregunté de dónde la sacó. «Del norte, señora. Un hombre con corona las regala». La tiré al pozo. El agua hirvió tres días.'},
 {l:'Edrath, la ciudadela de la Orden',x:2795,y:1340,t:'El sexto juramento',d:'La Orden juró sobre la espada. Guardan la suya envainada desde entonces, y me dejaron tocarla. Está caliente. No se lo han dicho a nadie, y ahora yo tampoco.'},
 {l:'Bahía Corsaria',x:1202,y:264,t:'Sin puerto',d:'Los corsarios no juraron nada, y por eso son los únicos que duermen tranquilos. Me cruzaron gratis. El capitán dijo que cobrarle a alguien que huye del fuego trae mala mar.'},
 {l:'Cerca de la Gran Forja de los Quemados',x:1985,y:788,t:'La forja',d:'Encontré el séptimo clavo. Está fundido en la corona. Los herreros que lo hicieron siguen trabajando ahí abajo, y cuando les hablé me contestaron sin dejar de martillar. No tenían ojos.'},
 {l:'Yelmar, en la costa oeste',x:1230,y:1760,t:'La academia',d:'Los magos de Yelmar calcularon cuánto vive un hombre que se alimenta de otros. El número no cabía en la pizarra. Hundieron la academia entera para que nadie más leyera la cuenta.'},
 {l:'Skarnheim, en la nieve',x:1800,y:444,t:'El séptimo juramento',d:'El último rey no juró sobre nada. Dijo: «Si alguien despierta ese fuego, seré yo». Todos se rieron. Era joven, era simpático, y le quedaba muy bien la corona.'},
 {l:'Issara, al suroeste',x:2521.7,y:813,t:'Lo que no ardió',d:'En Issara conocí a un niño que recuerda su nombre. Era un paje de la corte y estaba en la cena. Ardió y no murió, pero tampoco creció. Me pidió que no escribiera cómo se llama.'},
 {l:'Minaferro, entre las minas',x:2685.4,y:432.3,t:'El peso de la corona',d:'Pregunté a un minero cuánto aguanta el hierro. «Lo que aguante quien lo lleva», dijo. Entonces entendí: el rey no manda sobre el fuego. Es la puerta. Y las puertas también se cierran.'},
 {l:'Rathmoor, entre la niebla',x:2460,y:1145,t:'Los de rodillas',d:'Aquí le rezan. Los vi, de rodillas alrededor de un brasero, contándole sus penas. El fuego se inclinaba para escuchar. Es lo más triste que he visto, porque a ellos sí les contestaba.'},
 {l:'Cerca del Jardín de los Cristales Vivos',x:2922.4,y:964.3,t:'El jardín',d:'Cada cristal guarda una voz de la cena. Las conté: cuarenta. No gritan. Repiten lo último que estaban diciendo, y casi todas hablaban de cosas pequeñas. Una pedía que le pasaran el pan.'},
 {l:'Cerca del Nido del Dragón Rojo',x:2758,y:555,t:'El dragón no quiso',d:'Hasta el dragón le dijo que no. El rey le ofreció vivir para siempre y el dragón le contestó que ya había visto a quienes viven para siempre, y que ninguno sabía qué hacer un martes por la tarde.'},
 {l:'Cerca de la Catedral de la Ceniza Negra',x:2918,y:857,t:'La última página',d:'Volví al pueblo donde empezó. Le puse el nombre yo: Pueblo de las Cenizas, para que nadie olvidara. Está sentado ahí abajo y ya no recuerda por qué quería tanto tiempo. Si lees esto, no lo odies. Ciérralo.'}
];
// tesoros: el acertijo viene con cada tercera pagina. Hay que ir al sitio y cavar
export const SEC=[
 {x:-7.6,y:-37.4,n:'El tesoro de los que no se cansan',a:'Siete héroes de piedra entrenan bajo techo, de día y de noche, y ninguno suda. Sal por su puerta, baja a la calle y da cuatro pasos hacia donde se pone el sol. Cava ahí.',oro:600,da:[['vidaG',3],['manaG',3]]},
 {x:1858,y:1128,n:'La ofrenda de los siete',a:'Siete duermen con la corona puesta. No bajes a molestarlos: cava frente a su puerta, del lado del sur.',oro:1500,da:[['perla',2],['vidaG',4]]},
 {x:2239,y:817,n:'El cofre del ejército ahogado',a:'Un ejército entero cruzó el lago por el fondo. Lo que pesaba demasiado lo dejaron en la orilla, donde sale el sol.',oro:3000,da:[['r_rayo',8],['manaG',6]]},
 {x:1982,y:1837,n:'La campana muda',a:'Ixmal se hundió con sus campanas, menos una. Está enterrada donde el sol se despide del templo.',oro:5000,da:[['sello',2],['r_vida',4]]},
 {x:1160,y:341,n:'La paga del Albatros',a:'El Albatros se hundió cargado, y su capitán no confiaba en el mar. Cavó al norte de su propio naufragio.',oro:8000,da:[['perla',5],['r_fin',4]]},
 {x:1288,y:1672,n:'La cuenta que no cabía',a:'Los sabios de Yelmar hundieron su academia, pero un aprendiz salvó la pizarra. Salió corriendo hacia el sur.',oro:14000,da:[['sello',4],['r_fin',6]]},
 {x:1689,y:556,n:'El regalo de la reina helada',a:'La reina helada recibe regalos y los entierra sin abrirlos, al norte de su palacio, donde nunca da el sol.',oro:25000,da:[['am_alma',1],['sello',5]]},
 {x:2472,y:1917,n:'El nombre del rey dormido',a:'El faraón mandó borrar su nombre de todas las paredes menos de una losa. La enterró al este de su pirámide.',oro:45000,da:[['am_alma',1],['sello',8],['r_fin',12]]}
];
export const LEJOSP=4.5, BONOH=1.03, TODAS=(1<<PAG.length)-1;
export const expPag=n=>Math.round((expDe(n+1)-expDe(n))*.05);
export const abreSec=i=>i*3+2; // pagina que trae el acertijo
