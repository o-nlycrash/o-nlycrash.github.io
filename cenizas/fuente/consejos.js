// Lo que conviene saber en cada nivel. Sale una vez al alcanzarlo, y todo junto en Ajustes, Ayuda. v: solo para esa vocacion
export const CONS=[
 [5,'Tu maestro ya puede enseñarte más hechizos. Con el libro los pones en la barra.'],
 [14,'Aprende Escudo de maná con tu maestro: mientras dura, los golpes gastan tu maná y no tu vida.',2],
 [14,'Aprende Escudo de maná con tu maestro: mientras dura, los golpes gastan tu maná y no tu vida.',3],
 [6,'No pelees sin tus criaturas: ellas aguantan los golpes por ti. Si caen, llámalas otra vez.',4],
 [8,'Desde ahora, si mueres se te cae la mochila. Guarda el oro en el banco y compra bendiciones en el templo.'],
 [8,'Aprende Desafío: hace que los monstruos dejen a tus compañeros y vayan contra ti.',0],
 [12,'Aprende Savia compartida: cura al compañero que elijas en la lista del grupo.',3],
 [12,'Desde ahora los monstruos cargan golpes fuertes. Al ver la marca roja en el suelo tienes menos de un segundo para salir. También puedes aturdirlos.'],
 [14,'Los que atacan de lejos lanzan olas en línea recta. No te quedes frente a ellos: da un paso al lado.'],
 [20,'Ya pueden atacarte otros jugadores fuera de las ciudades. Entra a un grupo o a un clan para no andar solo.'],
 [25,'Cualquier herrero puede grabar tu equipo con una bonificación.'],
 [30,'Ya puedes encantar tu equipo con materiales de monstruos, en la herrería.'],
 [35,'Tu maestro te enseña el poder de grupo de tu vocación. Pruébalo con amigos.'],
 [50,'Se abrió tu Árbol de poder. Desde ahora ganas un punto por nivel: abre el libro, pestaña Poder, y mejora los hechizos que más usas.'],
 [70,'Ya puedes entrar a la Senda de las Cinco Puertas: habla con Sibila en la plaza de Valdoria, con un grupo de 3 a 5.'],
 [180,'Se abrió para ti la Senda profunda. Sibila te espera en Valdoria.'],
 [320,'Se abrió para ti la Senda sin retorno, la más difícil de todas.']];
export const consejo=(n,v)=>CONS.filter(q=>q[0]===n&&(q[2]===undefined||q[2]===v)).map(q=>q[1]);
