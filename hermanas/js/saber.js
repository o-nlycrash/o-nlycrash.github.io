/* Todo lo que la hadita sabe sin internet: datos, cuentos y adivinanzas. Cada texto tiene su voz grabada en voz/ */
'use strict';
/* [lo que dice, palabra en espanol, palabra en ingles] */
const LECC=[
['Las plantas beben agua por sus raíces, como tú con un popote.','planta','plant'],
['Llueve porque las nubes se llenan de gotitas y ya no pueden cargarlas.','lluvia','rain'],
['El sol es una estrella enorme. Nos da luz y calorcito.','sol','sun'],
['La luna no tiene luz propia. Brilla porque el sol la ilumina.','luna','moon'],
['El arcoíris sale cuando el sol toca las gotitas de lluvia.','arcoíris','rainbow'],
['La nieve es agua que se congeló allá arriba en las nubes.','nieve','snow'],
['Las abejas visitan las flores y hacen miel. ¡Son muy trabajadoras!','abeja','bee'],
['La mariposa primero fue una oruga. Todos vamos cambiando y creciendo.','mariposa','butterfly'],
['Los árboles limpian el aire que respiramos. Por eso los cuidamos.','árbol','tree'],
['Los peces respiran debajo del agua con sus branquias.','pez','fish'],
['El corazón late todo el día para mover la sangre. ¡Pon tu mano en el pecho!','corazón','heart'],
['Nos lavamos las manos con jabón para quitar bichitos que no se ven.','manos','hands'],
['Los dientes se cepillan en la mañana y en la noche para que estén fuertes.','dientes','teeth'],
['Cuando duermes, tu cuerpo crece y tu cabeza guarda lo que aprendiste.','dormir','sleep'],
['Las frutas y verduras te dan fuerza para correr y saltar.','fruta','fruit'],
['El agua es la mejor bebida para tu cuerpo.','agua','water'],
['Compartir hace que el juego sea más divertido para las dos.','compartir','share'],
['Decir por favor abre muchas puertas.','por favor','please'],
['Cuando alguien te ayuda, le dices gracias.','gracias','thank you'],
['Si te equivocas, no pasa nada. Lo intentas otra vez y así aprendes.','otra vez','try again'],
['Si te enojas, respira hondo tres veces, como si olieras una flor.','respira','breathe'],
['Pedir perdón es de valientes.','perdón','sorry'],
['Escuchar a los demás también es una forma de querer.','escuchar','listen'],
['Antes de cruzar la calle le damos la mano a mamá o papá.','mano','hand'],
['Con luz roja paramos y con luz verde seguimos.','rojo','red'],
['En el carro siempre usamos el cinturón.','carro','car'],
['A los animales se les acaricia despacito y con cariño.','despacio','slowly'],
['La basura va en el bote. Así el mundo se queda bonito.','limpio','clean'],
['Una semana tiene siete días.','siete','seven'],
['Un triángulo tiene tres lados. ¡Cuéntalos!','triángulo','triangle'],
['Un cuadrado tiene cuatro lados iguales, como nuestros cubos.','cuadrado','square'],
['El círculo es redondo, como una pelota.','círculo','circle'],
['Si mezclas azul y amarillo, sale verde.','verde','green'],
['Si mezclas rojo y blanco, sale rosa.','rosa','pink'],
['Si mezclas rojo y azul, sale morado.','morado','purple'],
['El hielo es agua muy fría. Con calor se derrite.','frío','cold'],
['El fuego calienta mucho. Solo lo tocan los grandes, con cuidado.','caliente','hot'],
['El elefante es el animal más grande que camina en la tierra.','elefante','elephant'],
['Los pájaros tienen plumas y huesos ligeros para volar.','pájaro','bird'],
['La tortuga lleva su casita en la espalda.','tortuga','turtle'],
['Los libros guardan cuentos y secretos del mundo.','libro','book'],
['En tu cabeza está tu cerebro. Mientras más juegas a pensar, más fuerte se pone.','cabeza','head'],
['Tienes cinco dedos en cada mano. ¡Cuéntalos conmigo!','dedos','fingers'],
['Cuando algo te da miedo, cuéntaselo a mamá o papá.','mamá','mom'],
['Ordenar los juguetes es como un juego. Cada cosa tiene su casita.','juguetes','toys'],
['La Tierra es redonda y da vueltas. Por eso hay día y noche.','Tierra','Earth'],
['Para construir algo alto, primero hacemos una base fuerte.','fuerte','strong'],
['La sombra aparece cuando algo tapa la luz.','sombra','shadow']];
const DATOS={vaca:'La vaca come pasto y nos da leche.',oveja:'La lana de la oveja sirve para hacer suéteres calientitos.',cerdo:'Al cerdito le gusta el lodo porque lo refresca.',pollito:'El pollito nace de un huevo y lo rompe con su piquito.',conejo:'El conejo tiene orejas largas para oír muy bien.',unicornio:'El unicornio vive en los cuentos. ¡Y en tu imaginación!',gato:'El gato ronronea cuando está contento.',perro:'El perro mueve la cola cuando está feliz.',pinguino:'El pingüino no vuela, pero nada rapidísimo.'};
/* [titulo es, en, dibujo, frases] */
const CUENTOS=[
[['La semilla','The seed','flor'],['Una niña sembró una semilla y le dio agüita cada día.','Pasó un día, y nada. Pasó otro día, y nada.','Ella no se rindió y la siguió cuidando.','Una mañana salió una flor preciosa.','Lo bueno toma tiempo, y cuidarlo vale la pena.'],['paciencia','patience']],
[['El conejo y la zanahoria','The rabbit','conejo'],['Un conejito encontró una zanahoria enorme.','Era tan grande que no la podía sacar.','Pidió ayuda a la oveja y al cerdito. ¡Uno, dos, tres!','La sacaron juntos y la compartieron.','Juntos podemos hacer cosas grandes.'],['juntos','together']],
[['La estrella tímida','The little star','estrella'],['Había una estrella chiquita que no quería brillar.','Pensaba que las demás eran más bonitas.','Una noche, un barquito se perdió en el mar.','La estrellita brilló con todas sus fuerzas y lo guio a casa.','Todas las luces son importantes, también la tuya.'],['brillar','shine']],
[['Los tres cubos','Three blocks','casa'],['Tres amigos hicieron una torre muy alta.','Llegó el viento, sopló, y la torre se cayó.','Uno quería llorar, pero otro dijo: probemos otra vez.','Hicieron una base más grande y la torre quedó firme.','Cuando algo sale mal, aprendemos y lo intentamos de nuevo.'],['otra vez','try again']],
[['La gatita curiosa','The curious cat','gato'],['Una gatita preguntaba por qué, por qué, por qué.','¿Por qué sale el sol? ¿Por qué vuelan los pájaros?','Cada respuesta le regalaba una idea nueva.','Creció siendo muy sabia y ayudaba a todos.','Preguntar es la llave para aprender.'],['pregunta','question']],
[['El pingüino que compartía','The kind penguin','pinguino'],['En la isla de nieve hacía mucho frío.','Un pingüino tenía una bufanda muy, muy larga.','Vio a su amigo temblando y le puso la mitad.','Los dos quedaron calientitos y se rieron mucho.','Compartir calienta el corazón.'],['compartir','share']],
[['Las dos hermanas','Two sisters','corazon'],['Dos hermanas querían la misma muñeca.','Las dos jalaron y las dos se pusieron tristes.','Entonces una dijo: primero tú y luego yo.','Jugaron por turnos y se inventaron un cuento nuevo.','Tomar turnos hace que todas ganen.'],['turnos','take turns']],
[['El unicornio y la lluvia','The unicorn','unicornio'],['Un unicornio lloraba porque llovía y no podía salir.','Su mamá le dijo: espera y mira por la ventana.','La lluvia regó las flores y llenó el río.','Después salió el sol, con un arcoíris enorme.','Después de la lluvia siempre vuelve a salir el sol.'],['lluvia','rain']]];
/* [pregunta, respuesta, otras, explicacion] */
const ADIV=[
['¿Quién nos da leche?','vaca',['gato','pollito','pez'],'¡Sí! La vaca nos da leche.'],
['¿Quién nace de un huevo?','pollito',['vaca','perro','gato'],'¡Muy bien! El pollito nace de un huevo.'],
['¿Quién dice guau?','perro',['gato','vaca','oveja'],'¡Sí! El perro dice guau.'],
['¿Quién dice miau?','gato',['perro','cerdo','pato'],'¡Sí! El gato dice miau.'],
['¿Quién vive en el agua?','pez',['perro','oveja','conejo'],'¡Eso! El pez vive en el agua.'],
['¿Qué animalito hace la miel?','abeja',['vaca','caracol','rana'],'¡Sí! La abeja hace la miel.'],
['¿Quién lleva su casa en la espalda?','caracol',['perro','leon','pato'],'¡Muy bien! El caracol lleva su casita.'],
['¿Quién tiene una trompa muy larga?','elefante',['gato','cerdo','rana'],'¡Sí! Con su trompa bebe y abraza.'],
['¿Qué usamos cuando llueve?','paraguas',['helado','pelota','corona'],'¡Eso! El paraguas nos tapa de la lluvia.'],
['¿Qué sale de día y calienta?','sol',['luna','estrella','nube'],'¡Sí! El sol nos da luz y calor.'],
['¿Qué vemos de noche en el cielo?','luna',['sol','flor','carro'],'¡Sí! La luna sale de noche.'],
['¿Qué abre una puerta?','llave',['zapato','uva','globo'],'¡Muy bien! La llave abre la puerta.'],
['¿Qué usamos en los pies?','zapato',['sombrero','libro','reloj'],'¡Eso! Los zapatos cuidan los pies.'],
['¿Qué nos dice la hora?','reloj',['pelota','fresa','barco'],'¡Sí! El reloj nos dice la hora.'],
['¿Qué vuela muy alto con gente adentro?','avion',['carro','tren','barco'],'¡Sí! El avión vuela muy alto.'],
['¿Cuál de estos va por el mar?','barco',['tren','avion','carro'],'¡Eso! El barco navega en el mar.'],
['¿Qué es frío y dulce?','helado',['sol','zanahoria','pizza'],'¡Mmm! El helado es frío y dulce.'],
['¿Qué le gusta comer al conejo?','zanahoria',['galleta','pizza','helado'],'¡Sí! Y las zanahorias son buenas para ti.'],
['¿Cuál es un círculo?','%circulo',['%cuadrado','%triangulo','%estrella'],'¡Sí! El círculo es redondo.'],
['¿Cuál tiene tres lados?','%triangulo',['%circulo','%cuadrado','%corazon'],'¡Muy bien! El triángulo tiene tres lados.'],
['Azul y amarillo, juntos hacen...','@3',['@0','@4','@6'],'¡Sí! Azul con amarillo hace verde.'],
['¿De qué color es el sol en los dibujos?','@2',['@1','@4','@3'],'¡Sí! Amarillo.'],
['Tengo una manzana y me regalan otra. ¿Cuántas tengo?','#2',['#1','#4','#5'],'¡Sí! Uno más uno son dos.'],
['Tengo dos cubos y pongo uno más. ¿Cuántos hay?','#3',['#2','#5','#1'],'¡Sí! Dos más uno son tres.'],
['Tengo dos flores y me dan otras dos. ¿Cuántas hay?','#4',['#2','#3','#6'],'¡Muy bien! Dos más dos son cuatro.'],
['Tengo tres galletas y me como una. ¿Cuántas quedan?','#2',['#3','#4','#1'],'¡Sí! Tres menos uno son dos.'],
['¿Cuántos dedos tiene una mano?','#5',['#3','#4','#2'],'¡Sí! Cinco dedos.'],
['¿Qué número va después del tres?','#4',['#2','#5','#1'],'¡Muy bien! Después del tres va el cuatro.']];
const JUEGOS=[['amigas','Amigas','corazon','#ffd3de'],['escondidas','Escondidas','arbol','#cdeec0'],['buscame','Me escondo','','#e2f7c8'],['luces','Verde y rojo','','#ffe0d6'],['sigueme','Sígueme','estrella','#fff0b8'],['adivina','Adivinanza','','#d8ebff'],['cuento','Cuento','libro','#ffd9ec'],['saber','¿Sabías que?','sol','#ffe9c4'],['magia','Magia','casa','#e4dbff'],['bailar','Bailar','corazon','#ffd3de']];
/* repasa sin repetir hasta agotar la lista */
const YA={};function sinRep(k,n){let l=YA[k];if(!l||!l.length){l=YA[k]=[...Array(n).keys()].sort(()=>Math.random()-.5)}return l.pop()}
const OI_=['¡Ya te oí!','¡Ajá!','A ver, a ver.','¡Qué bien!'];/* lo primero que dice al oirla */
LECC.push(
['Mamá y papá te cuidan porque te quieren muchísimo.','familia','family'],
['Dale un abrazo a mamá o a papá cuando puedas. ¡Les va a encantar!','abrazo','hug'],
['Para decir te quiero en inglés, se dice así.','te quiero','I love you'],
['Cuando mamá o papá te llaman, vamos rápido y contentas.','ya voy','I\'m coming'],
['Ayudar a poner la mesa hace feliz a tu familia.','ayudar','help'],
['Decir la verdad siempre es lo mejor, aunque cueste un poquito.','verdad','truth'],
['Tu hermana es tu amiga para toda la vida. Cuídala mucho.','hermana','sister'],
['Los abuelitos saben muchos cuentos. Pídeles uno.','abuela','grandma'],
['Al despertar decimos buenos días.','buenos días','good morning'],
['Antes de dormir decimos buenas noches.','buenas noches','good night'],
['Si no sabes algo, puedes pedir ayuda.','ayúdame','help me'],
['Cuando conoces a alguien, dices tu nombre y sonríes.','mucho gusto','nice to meet you'],
['Un bebé llora porque todavía no sabe decir lo que necesita.','bebé','baby'],
['A los bebés les hablamos bajito y los tocamos con mucho cuidado.','suave','gentle']);
/* convivir: compartir, hacer amigos, pedir permiso y hacer las paces */
LECC.push(
['Si tu hermana está jugando con algo, espera tu turno. ¡Ya te va a tocar!','mi turno','my turn'],
['Prestar un juguete no es perderlo. Después regresa contigo.','prestar','lend'],
['Antes de tomar algo de otra persona, pedimos permiso.','permiso','may I'],
['Si alguien te dice que no, está bien. Puedes jugar a otra cosa.','está bien','it\'s okay'],
['Cuando te enojas, respira hondo tres veces. Así se calma el corazón.','respira','breathe'],
['No pegamos ni empujamos. Decimos con palabras lo que sentimos.','palabras','use your words'],
['Si lastimas a alguien sin querer, le preguntas si está bien y lo ayudas.','¿estás bien?','are you okay?'],
['Perdonar es darle otra oportunidad a quien quieres.','te perdono','I forgive you'],
['Para hacer una amiga, sonríe, saluda e invítala a jugar.','amiga','friend'],
['Si ves a un niño solito, invítalo a jugar. ¡Lo vas a hacer muy feliz!','ven a jugar','come and play'],
['Un buen amigo te cuida, te escucha y se alegra contigo.','buen amigo','good friend'],
['Los amigos no se burlan. Se ayudan y se animan.','amable','kind'],
['Escuchar también es un regalo. Primero habla una y luego la otra.','escuchar','listen'],
['Si se rompe algo, decimos la verdad y ayudamos a arreglarlo.','la verdad','the truth'],
['A veces gana tu hermana y a veces ganas tú. Lo bonito es jugar juntas.','jugar juntas','play together'],
['Dar un abrazo después de una pelea nos hace sentir mejor.','un abrazo','a hug'],
['Si te da pena saludar, está bien. Puedes empezar con la mano.','saludar','say hello'],
['Las cosas de las dos se cuidan entre las dos.','nuestro','ours'],
['Cuando terminas de jugar, guardar los juguetes también es ayudar.','guardar','clean up'],
['Todos somos diferentes, y eso hace más divertido el juego.','diferentes','different']);
CUENTOS.push(
[['La pelota de las dos','The ball','pelota'],['Dos hermanas querían la misma pelota.','Mía, dijo una. No, mía, dijo la otra. Y se enojaron.','Respiraron hondo: uno, dos, tres.','¿Me la prestas, por favor?, dijo la chiquita. ¡Sí, juguemos juntas!','Una pelota es más divertida cuando va y viene.'],['jugar juntas','play together']],
[['La ranita nueva','The new frog','rana'],['Una ranita llegó a un estanque y no conocía a nadie.','Le daba pena hablar y se quedó solita.','Un patito se acercó y le dijo: hola, ¿quieres jugar?','Saltaron y nadaron toda la tarde.','Un hola chiquito puede empezar una amistad grande.'],['hola','hello']],
[['El oso que pidió perdón','The sorry bear','oso'],['Un osito corrió muy rápido y tiró la torre de su amigo.','Su amigo se puso triste.','El osito dijo: perdón, fue sin querer. ¿Te ayudo?','La hicieron otra vez, y quedó más bonita.','Pedir perdón y ayudar arregla muchas cosas.'],['perdón','sorry']],
[['El gatito que tomaba todo','The little cat','gato'],['Un gatito tomaba los juguetes sin pedir permiso.','Sus amigos ya no querían jugar con él.','Su mamá le enseñó dos palabras mágicas: por favor.','Las usó, y todos le prestaron con gusto.','Pedir permiso hace que confíen en ti.'],['por favor','please']]);
/* juego de amigas: [lo que pasa, que decimos, palabra, en ingles] */
const AMIG=[
['Tu hermana tiene la muñeca que tú quieres.','¿Me la prestas, por favor?','por favor','please'],
['Tu amiga te regaló una flor.','¡Muchas gracias!','gracias','thank you'],
['Empujaste a tu hermana sin querer.','Perdón, ¿estás bien?','perdón','I\'m sorry'],
['Hay una niña nueva en el parque y está solita.','Hola, ¿quieres jugar conmigo?','¿jugamos?','let\'s play'],
['Quieres comer una galleta de la mesa.','Mamá, ¿puedo tomar una, por favor?','¿puedo?','may I?'],
['Quieres pasar y hay gente en medio.','Con permiso, por favor.','con permiso','excuse me'],
['Tu hermana te pidió perdón.','Te perdono. ¡Vamos a jugar!','te perdono','I forgive you'],
['Las dos quieren subir al columpio.','Primero tú y luego yo.','tu turno','your turn'],
['Tu hermana está llorando.','¿Qué tienes? ¿Te doy un abrazo?','un abrazo','a hug'],
['Tu hermana hizo un dibujo muy bonito.','¡Qué lindo te quedó!','¡qué lindo!','so pretty'],
['No puedes abrir tu juguito.','¿Me ayudas, por favor?','ayúdame','help me'],
['Alguien te quitó un juguete y te enojaste.','No me gusta eso. ¿Me lo regresas, por favor?','no me gusta','I don\'t like that'],
['Tu amigo ya se va a su casa.','Adiós, ¡gracias por jugar conmigo!','adiós','goodbye'],
['Tienes dos galletas y tu hermana no tiene.','Toma, una para ti y una para mí.','compartir','share']];
Object.assign(D,{bebe:['bebé','baby'],osito:['osito','teddy bear'],muneca:['muñeca','doll'],carreola:['carreola','stroller']});
const JUGS=['bebe','pelota','osito','muneca','globo'],esJ=e=>JUGS.includes(e.k);
JUEGOS.splice(4,0,['bebe','Bebé','bebe','#dcefff']);JUEGOS.push(['juguetes','Juguetes','osito','#ffe6cf']);
const MAGIA=[['casita','Casa','casa','house','#ffd9ec'],['castillo','Castillo','castillo','castle','#e4dbff'],['barco','Barco','barco','boat','#d8ebff'],['cohete','Cohete','cohete','rocket','#ffe0d6'],['parque','Parque','parque','playground','#cdeec0'],['piscina','Piscina','piscina','pool','#d5f3ff'],['piscina grande','Piscina grande','piscina grande','big pool','#bfeaff'],['tobogan gigante','Tobogán gigante','tobogán gigante','giant slide','#ffd9d9'],['parque acuatico','Parque de agua','parque acuático','water park','#d0f5ee'],['pastel','Pastel','pastel','cake','#ffe6f1'],['muneco de nieve','Muñeco de nieve','muñeco de nieve','snowman','#eaf4ff'],['corazon','Corazón','corazón','heart','#ffd3de'],['arcoiris','Arcoíris','arcoíris','rainbow','#fff0b8']];
const JUGT=[['pelota','Pelota','pelota','ball','#fff0b8'],['osito','Osito','osito','teddy bear','#ffe6cf'],['muneca','Muñeca','muñeca','doll','#ffd9ec'],['globo','Globo','globo','balloon','#ffe0d6']];
/* cuidar al bebe: [clave, letrero, lo que quiere, en ingles, frase al cuidarlo] */
const CUIDA=[['leche','Leche','leche','milk','#fff6dc','La leche lo ayuda a crecer fuerte.'],['abrazo','Abrazo','un abrazo','a hug','#ffd3de','Los abrazos lo hacen sentir seguro.'],['bano','Baño','un baño','a bath','#d5f3ff','El agua tibia lo deja limpio y fresquito.'],['dormir','Dormir','dormir','to sleep','#e4dbff','Shh, bajito. El bebé tiene sueño.'],['cantar','Cantar','una canción','a song','#fff0b8','Cantarle lo pone muy contento.'],['pasear','Pasear','pasear','a walk','#cdeec0','Lo llevamos en su carreola, despacito.']];
/* dibujos nuevos */
const _cosaH=cosa;cosa=function(k,x,y,r){if(k==='osito')return carita('oso',x,y+r*.08,r*.86);if(k==='muneca')return muneca(x,y+r*.98,r/92,{pelo:1,cpelo:3,piel:1,ropa:4,pat:1,acc:2},{t:1,feliz:true});
 if(k==='bebe'){bola(x,y,r*.8,r*.76,'#ffdcc2');for(const q of[-1,1])bola(x+q*r*.78,y+r*.05,r*.16,r*.18,'#ffdcc2');ojo(x-r*.3,y-r*.05,r*.16);ojo(x+r*.3,y-r*.05,r*.16);el(x-r*.5,y+r*.2,r*.14,r*.09,'rgba(255,90,130,.4)');el(x+r*.5,y+r*.2,r*.14,r*.09,'rgba(255,90,130,.4)');el(x,y+r*.36,r*.22,r*.17,'#ff8fc4');el(x,y+r*.36,r*.1,r*.1,'#fff');linea('#8a5634',r*.09,x-r*.06,y-r*.7,'q',x+r*.22,y-r*.98,x+r*.12,y-r*.62);return}
 if(k==='carreola'){via('#ff8fc4',x-r*.7,y-r*.1,x+r*.62,y-r*.1,'q',x+r*.55,y+r*.5,x,y+r*.5,'q',x-r*.62,y+r*.5,x-r*.7,y-r*.1);via('#8d6bf0',x,y-r*.16,x-r*.7,y-r*.16,'q',x-r*.66,y-r*.82,x,y-r*.84);linea('#6a5a9a',r*.1,x+r*.6,y-r*.1,x+r*.92,y-r*.6);for(const q of[-.4,.4]){el(x+q*r,y+r*.7,r*.2,r*.2,'#5b4a57');el(x+q*r,y+r*.7,r*.09,r*.09,'#fff')}return}
 return _cosaH(k,x,y,r)};
function dibCui(k,x,y,r){if(k==='abrazo')return corazon(x,y,r*.85,'#ff4f7f');if(k==='dormir')return cosa('luna',x,y,r);if(k==='pasear')return cosa('carreola',x,y,r);
 if(k==='bano'){for(const a of[[-.35,.1,.42],[.35,.25,.32],[.1,-.42,.28],[.55,-.3,.15]]){el(x+a[0]*r,y+a[1]*r,a[2]*r,a[2]*r,'#8fdcff');el(x+a[0]*r-a[2]*r*.3,y+a[1]*r-a[2]*r*.35,a[2]*r*.25,a[2]*r*.2,'#fff')}return}
 if(k==='leche'){rr(x-r*.34,y-r*.35,r*.68,r*1.15,r*.2,'#e6f2ff');rr(x-r*.34,y+r*.05,r*.68,r*.75,r*.2,'#fffdf4');rr(x-r*.4,y-r*.5,r*.8,r*.22,r*.08,'#ff8fc4');via('#ffcfae',x-r*.18,y-r*.5,'q',x,y-r*1.15,x+r*.18,y-r*.5);return}
 if(k==='cantar'){el(x-r*.35,y+r*.45,r*.24,r*.18,'#8d6bf0',-.3);el(x+r*.4,y+r*.3,r*.24,r*.18,'#8d6bf0',-.3);linea('#8d6bf0',r*.11,x-r*.13,y+r*.4,x-r*.13,y-r*.5,x+r*.62,y-r*.65,x+r*.62,y+r*.25)}}

/* cada vez que abren la magia salen cosas distintas */
const MAG2=['gato','perro','conejo','unicornio','vaca','oso','leon','elefante','pinguino','rana','tortuga','caracol','abeja','mariposa','pato','pez','tren','avion','carro','helado','corona','flor','estrella','manzana','fresa','pizza','sol','luna'];
const menuMagia=()=>[['recuperar','Lo de ayer','lo de ayer','yesterday','#fff6dc'],...MAGIA.slice(0,9),...dado(MAG2,4).map((k,i)=>[k,D[k][0][0].toUpperCase()+D[k][0].slice(1),D[k][0],D[k][1],['#fff0b8','#d8ebff','#cdeec0','#ffd3de'][i],true])];
