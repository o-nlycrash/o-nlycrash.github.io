// Sorpresas del campo: lo que uno se topa caminando. Al acercarse se descubre una sola vez y deja algo de oro y experiencia. Lo leen el juego y el servidor.
// k: clave del sitio (hallazgos-sitios.js) · n: nombre · d: lo que se siente al mirarlo. NO cambiar el orden: el numero es lo que se guarda
import {SITIO} from './hallazgos-sitios.js';
export const HAL=[
 {k:'gaviota',n:'El Último Viaje de la Gaviota',d:'Encalló hace tanto que solo le quedan las costillas. En la bitácora hay una última línea: «Vimos la costa. No estaba ahí ayer».'},
 {k:'atalaya',n:'La Atalaya Torcida',d:'El vigía avisó tres veces que la torre se estaba cayendo. Le respondieron que siguiera mirando el mar. Arriba todavía hay una luz.'},
 {k:'gigante',n:'El Gigante Dormido',d:'Los elfos plantaron un árbol en su espalda para que nadie lo confundiera con un cerro. Respira una vez al año. Este año ya respiró.'},
 {k:'globo',n:'El Globo Caído',d:'Iba a ser el primero en ver el mundo desde arriba. Dejó el mapa a medio dibujar, y las islas del dibujo no están donde deberían.'},
 {k:'dragon',n:'Los Huesos del Dragón',d:'Lo mató una espada muy corta y alguien muy cansado. En la cuenca del ojo sigue ardiendo algo, y no parece dormido.'},
 {k:'puente_s',n:'El Puente que se Tragó el Mar',d:'Al otro lado estaba Sekhara. Una noche el mar pasó por aquí con prisa y se llevó el puente, el peaje y al que lo cobraba.'},
 {k:'puente_n',n:'La Otra Mitad del Puente',d:'En Dar-Zahir está la primera mitad. Dicen que con marea baja todavía se oye a alguien contando monedas en medio.'},
 {k:'molino',n:'El Molino sin Viento',d:'Dejó de girar la noche en que se apagó el sol. El molinero sigue adentro, esperando. A veces, sin que sople nada, un aspa se mueve.'},
 {k:'cartas',n:'El Árbol de las Cartas',d:'Aquí se cuelgan las cartas para quien no volvió. No las leas. Bueno, una sí: «Dejé la puerta abierta. Ven cuando quieras».'},
 {k:'caravana',n:'La Caravana que no Llegó',d:'La carga está completa. Los caballos, no. Lo que los detuvo no buscaba dinero.'},
 {k:'portal',n:'La Puerta a Ninguna Parte',d:'Los caballeros la vigilan desde hace cien años por si alguien entra. Nadie les ha dicho que deberían vigilar por si alguien sale.'},
 {k:'nieve',n:'El Ejército de Nieve',d:'Los niños de Skarnheim hacen uno por cada guerrero que se va. Cuando el guerrero vuelve, lo deshacen. Aquí hay muchos.'},
 {k:'jaulas',n:'Las Jaulas Vacías',d:'Los candados siguen cerrados y las llaves cuelgan en su lugar. Adentro no queda nadie. Eso es lo que da miedo.'},
 {k:'totems',n:'El Consejo de los Tótems',d:'Se miran entre ellos y discuten desde antes de que hubiera selva. Si te paras en medio, sientes que te están votando.'},
 {k:'mesa',n:'La Mesa de los Cuarenta',d:'La comida está caliente y los cuarenta lugares, vacíos. Alguien la sirve todas las noches. Nadie sabe quién, ni para quién.'},
 {k:'mercado',n:'El Mercado Fantasma',d:'Los puestos amanecen con precios nuevos. No hay vendedores. Quien se lleva algo sin pagar vuelve a la semana a devolverlo, y nunca explica por qué.'},
 {k:'biblioteca',n:'La Biblioteca al Aire Libre',d:'El edificio se fue y los libros se quedaron. El último que alguien abrió habla de ti, pero le falta el final.'},
 {k:'baile',n:'El Baile de Piedra',d:'Eran siete y bailaban tan bien que le pidieron al bosque que la noche no terminara. El bosque les hizo caso.'},
 {k:'trono',n:'El Trono del Náufrago',d:'Reinó once años sobre una playa, dos cangrejos y un barril. Dejó escrito que fue un buen reinado.'},
 {k:'espejos',n:'Los Espejos que Miran',d:'Ponte en medio y cuéntate. Si te sobra uno, no corras: eso es lo que quiere.'},
 {k:'yunque',n:'El Yunque del Trueno',d:'Cada rayo de esta isla cae aquí. Algo se está forjando desde hace mucho, golpe a golpe, y ya casi tiene forma de llave.'},
 {k:'nidos',n:'El Nido Abandonado',d:'La madre lleva años muerta a un lado y los huevos siguen tibios. Alguien los tapa cuando llueve.'},
 {k:'faro',n:'Los que Esperan la Luz',d:'Siete tumbas mirando al faro. Cada una dice lo mismo: «Hoy sí se ve el barco».'},
 {k:'arbolazo',n:'El Primer Cerezo',d:'Dicen que florece todo el año porque nadie le ha avisado que se acabó el sol. Por favor, no le digas.'},
 {k:'ballena',n:'La Ballena que Caminó',d:'Cuando el mar se retiró, ella siguió avanzando tres días por la arena. Las huellas todavía apuntan hacia el agua.'},
 {k:'coro',n:'El Coro de los Sombreros',d:'Si te sientas en la banca y te callas, los hongos empiezan. Cantan la misma canción que tarareabas de niño.'},
 {k:'reyleon',n:'El Árbol de los Pleitos',d:'Aquí se sentaba a escuchar pleitos. Los huesos de la izquierda perdieron. Los de la derecha ganaron, pero tarde.'},
 {k:'cartel',n:'Se Prohíbe Hacer Fogatas',d:'El letrero es lo único que no se quemó en todo el bosque. Lo clavó el mismo que trajo los cerillos.'},
 {k:'espejo',n:'El Otro Tú',d:'El reflejo levanta la mano medio segundo antes que tú. Hoy se le olvidó disimular.'},
 {k:'costilla',n:'El Trono en las Costillas',d:'Alguien puso su trono donde latía el corazón de un gigante. Dice que en las noches de frío todavía se siente un golpe.'}
];
HAL.forEach((h,i)=>{const s=SITIO[h.k]; if(s){h.x=s[0]+1000;h.y=s[1];h.fy=s[2];h.ni=s[3];h.r=s[4]}});
export const LEJOSH=5.5, oroHal=h=>Math.round((60+h.ni*14)/10)*10, expHal=(n,expDe)=>Math.round((expDe(n+1)-expDe(n))*.03), TODOSH=(1<<HAL.length)-1;
