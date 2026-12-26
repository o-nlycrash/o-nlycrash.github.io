// La quinta vocacion: el Invocador. Sus hechizos y las reglas de las almas (sin graficos: tambien lo usa el servidor).
// Matar monstruos junta su alma; con ALMAN de la misma especie queda dominada y se puede invocar.
export const ALMAN=5, LARGO=300, cupo=n=>n<30?1:n<80?2:3; // almas para dominar, cuanto dura una criatura, cuantas a la vez
export const nvDe=D=>D.nivel||(D.exp>400?14:D.exp>120?9:3);
export const sirve=D=>!!(D&&D.glb&&!D.jefe&&!D.fijo&&!D.oculto);
export const alcanza=(D,n)=>nvDe(D)<=n+4;          // no se invoca algo mucho mas fuerte que tu
export const costeC=D=>Math.round(20+nvDe(D)*1.5); // mana por criatura
export const vidaC=(D,mg)=>{const L=nvDe(D);return Math.round((40+24*Math.pow(L,1.12))*(1+mg*.006))};
// reparto del daño: una sola pega mas; tres juntas rinden algo mas que una. Una criatura vieja pega menos
export const parteC=[1,.58,.44], fuerzaC=(D,n)=>Math.pow(Math.max(.2,Math.min(1,nvDe(D)/Math.max(1,n))),.55);

export const TOMO5=(fis,mag)=>{ const AL=[.35,.95,.85],HU=[.92,.86,.68],VI=[.66,.32,1],SA=[1,.16,.22],TI=[.66,.52,.30],NO=[.38,.22,.72],PL=[.80,.90,1],VE=[.45,1,.40],OR=[1,.84,.40];
 return [
  {id:'llamar',n:'Llamar criatura',mana:20,niv:1,cd:3,t:'bufo',b:'invoca',s:LARGO,f:mag(1.02,8,1.66,15),x:'traes a una de las criaturas que elegiste en tu libro de almas'},
  {id:'dardoalma',n:'Dardo de almas',mana:20,niv:1,cd:2,alc:5.2,t:'uno',f:mag(1.0,14,1.6,24),fx:'anima',ti:AL},
  {id:'cura',n:'Aliento prestado',mana:20,niv:1,cd:1,t:'cura',f:mag(1.8,14,3.2,24)},
  {id:'astillas',n:'Lluvia de astillas',mana:38,niv:2,cd:4,alc:5.2,rad:2.1,t:'zona',f:mag(1.8,15,3.0,28),fx:'huesos',ti:HU},
  {id:'vinculo',n:'Vínculo de sangre',mana:35,niv:4,cd:6,t:'cura',f:mag(.8,8,1.4,14),crea:.40,fx:'bosque',rad:.1,ti:SA,x:'cierra las heridas de tus criaturas'},
  {id:'sendero',n:'Sendero de sombras',mana:30,niv:6,cd:2,t:'bufo',b:'prisa',s:22,x:'corres 40 % más rápido',fx:'viento',ti:AL},
  {id:'cambio',n:'Paso entre almas',mana:45,niv:8,cd:14,t:'bufo',b:'esquiva',s:.6,def:1,salta:4.2,x:'apareces más lejos'},
  {id:'luz4',n:'Fuego fatuo',mana:20,niv:8,cd:2,t:'bufo',b:'luz',s:360,x:'alumbras a tu alrededor',fx:'halcon',ti:AL},
  {id:'roealma',n:'Roer el alma',mana:35,niv:9,cd:6,alc:5.4,t:'uno',f:mag(.9,8,1.5,15),dot:[7,.24,'envenena'],fx:'zarza',ti:VI},
  {id:'limpia4',n:'Antídoto',mana:30,niv:10,cd:6,t:'cura',f:mag(1,8,1.6,14),limpia:1,fx:'bosque',rad:.1,ti:VE},
  {id:'cosecha',n:'Cosecha',mana:55,niv:11,cd:8,alc:5.2,t:'uno',f:mag(2.0,20,3.3,36),roba:.40,fx:'siega',ti:AL},
  {id:'orden',n:'Orden de ataque',mana:50,niv:13,cd:20,t:'bufo',b:'orden',s:12,x:'tus criaturas pegan 40 % más y más seguido',fx:'furia',ti:VI},
  {id:'jaula',n:'Jaula de huesos',mana:55,niv:16,cd:12,alc:5.6,rad:1.9,t:'zona',f:mag(1.0,9,1.7,17),raiz:3.5,fx:'prision',ti:HU},
  {id:'estampa',n:'Estampida espectral',mana:160,niv:20,cd:40,g:4,rad:4.2,t:'yo',f:mag(3.6,40,5.8,70),fx:'hueste',ti:AL},
  {id:'curai',n:'Sanación intensa',mana:70,niv:20,cd:1,t:'cura',f:mag(4.4,50,7.6,90),fx:'gracia',ti:AL,gr:1},
  {id:'sacri',n:'Sacrificio',mana:60,niv:24,cd:16,alc:6,rad:2.8,t:'zona',f:mag(4.6,46,7.4,82),sacri:1,fx:'estallido',ti:VI,x:'revienta a una de tus criaturas sobre el enemigo'},
  {id:'recupera4',n:'Latido compartido',mana:75,niv:26,cd:60,t:'bufo',b:'sana1',s:50,x:'recuperas vida cada segundo durante casi un minuto',fx:'flujo',ti:SA,gr:1},
  {id:'costilla',n:'Lanza de costilla',mana:60,niv:28,cd:8,alc:6.6,anc:.85,t:'linea',f:mag(2.4,24,3.9,44),fx:'perfora',ti:HU,gr:1},
  {id:'curau',n:'Sanación suprema',mana:160,niv:30,cd:1,t:'cura',f:mag(9.4,124,15.4,215),egida:.5,fx:'gracia',ti:VI,gr:2},
  {id:'marcam',n:'Marca de presa',mana:30,niv:34,cd:30,alc:5.6,t:'uno',f:mag(1.5,13,2.4,24),dot:[10,.42,'envenena'],fx:'marcaa',ti:VI,gr:1},
  {id:'olag',n:'Ola de espíritus',mana:130,niv:38,cd:6,alc:5.2,ang:.66,t:'cono',f:mag(3.2,30,5.2,55),fx:'hueste',ti:AL,gr:1},
  {id:'sendero2',n:'Galope de los muertos',mana:70,niv:40,cd:2,t:'bufo',b:'prisag',s:22,x:'corres 75 % más rápido',fx:'ciervo',ti:AL,gr:2},
  {id:'vinculo2',n:'Gran vínculo',mana:130,niv:44,cd:8,t:'cura',f:mag(4,46,6.6,82),crea:.70,fx:'bosque',rad:.1,ti:OR,gr:2,x:'cierra casi todas las heridas de tus criaturas'},
  {id:'craneo',n:'Cráneo ardiente',mana:60,niv:50,cd:8,alc:5.8,t:'uno',f:mag(4.6,46,7.3,84),fx:'craneof',ti:AL,gr:2},
  {id:'mortaja',n:'Mortaja',mana:80,niv:56,cd:34,t:'bufo',b:'piedra',s:8,x:'recibes 60 % menos daño',fx:'corteza',ti:HU},
  {id:'fosa',n:'La fosa se abre',mana:900,niv:60,cd:40,g:4,rad:5,t:'yo',f:mag(8.6,102,13,178),fx:'hueste',ti:VI,gr:3},
  {id:'dardog',n:'Dardo de almas mayor',mana:60,niv:70,cd:8,alc:5.8,t:'uno',f:mag(5.4,54,8.5,98),fx:'anima',ti:AL,gr:3},
  {id:'pudre',n:'Podredumbre',mana:40,niv:76,cd:40,alc:5.6,t:'uno',f:mag(3.2,34,5.1,60),dot:[12,.44,'envenena'],fx:'zarza',ti:VE,gr:2},
  {id:'cosechag',n:'Gran cosecha',mana:150,niv:84,cd:16,alc:5.8,t:'uno',f:mag(7.6,80,12,145),roba:.45,fx:'siega',ti:SA,gr:2},
  {id:'osario',n:'Osario',mana:190,niv:92,cd:8,alc:6,rad:3.2,t:'zona',f:mag(4.8,48,7.6,88),fx:'huesos',ti:HU,gr:3},
  {id:'arranca',n:'Arrancar el alma',mana:110,niv:100,cd:30,alc:6,t:'uno',f:mag(11,118,17.2,212),fx:'anima',ti:NO,gr:4},
  {id:'procesion',n:'Procesión',mana:140,niv:115,cd:10,alc:8,anc:1.1,t:'linea',f:mag(6.6,70,10.4,126),fx:'hueste',ti:AL,gr:3},
  {id:'restaura4',n:'Restauración',mana:260,niv:130,cd:6,t:'cura',f:mag(18,320,28,520),crea:.5,sigue:12,fx:'gracia',ti:AL,gr:3},
  {id:'avatar4',n:'Avatar de la legión',mana:2200,niv:150,cd:900,t:'bufo',b:'avatar',s:15,x:'35 % más daño y 60 % menos daño recibido, tú y tus criaturas',fx:'corteza',ti:AL,gr:3},
  {id:'necro',n:'Marea de huesos',mana:420,niv:170,cd:6,alc:6,rad:3,t:'zona',f:mag(6.6,66,10.4,121),fx:'huesos',ti:PL,gr:4,epi:'grieta'},
  {id:'coro',n:'Coro de ánimas',mana:380,niv:210,cd:6,alc:6.2,t:'cadena',k:6,f:mag(8.2,80,13,150),fx:'coroa',ti:AL,gr:3,epi:'rayo'},
  {id:'vinculo4',n:'Un solo corazón',mana:520,niv:250,cd:5,t:'cura',f:mag(24,430,36,710),crea:.9,fx:'gracia',ti:SA,gr:4,epi:'luz'},
  {id:'camino4',n:'El camino de los muertos',mana:520,niv:300,cd:8,alc:8.4,anc:1.4,t:'linea',f:mag(11,110,17.4,200),fx:'hueste',ti:HU,gr:4,epi:'grieta'},
  {id:'juicio4',n:'La última voluntad',mana:560,niv:360,cd:20,alc:6.4,t:'uno',f:mag(22,250,34.5,445),fx:'anima',ti:VI,gr:5,epi:'rayo'},
  {id:'legion4',n:'Llueven los caídos',mana:1250,niv:430,cd:24,alc:6,rad:4.6,t:'zona',f:mag(17.4,196,27.6,350),fx:'legion',ti:AL,gr:4,epi:'cielo'},
  {id:'fin4',n:'Todos los que fueron',mana:3500,niv:500,cd:60,g:4,rad:5.8,t:'yo',f:mag(35,410,54,714),fx:'hueste',ti:AL,gr:5,epi:'cielo'}] };
export const REM5='cosecha estampa sacri olag fosa cosechag arranca procesion coro camino4 juicio4 legion4 fin4';
export const ROT5=['Trae a tus <b>criaturas</b> antes de pelear: ellas aguantan los golpes. Si van mal de vida, <b>Vínculo de sangre</b>.','Encierra al grupo con <b>Jaula de huesos</b> y suelta <b>Orden de ataque</b>: nadie se les escapa.','Envenena con <b>Roer el alma</b> y sigue con <b>Dardo de almas</b> o <b>Cosecha</b>: sale Plaga.','Si una criatura está por caer, no la pierdas: <b>Sacrificio</b> la convierte en tu golpe más fuerte.'];
export const FR5={llamar:'Abres el libro, dices su nombre y la criatura sale del suelo a tu lado.',dardoalma:'Un alma suelta vuela hacia el enemigo y lo atraviesa.',astillas:'Cae una lluvia de huesos rotos sobre todo el grupo.',vinculo:'Tu sangre cierra las heridas de todas tus criaturas, y un poco las tuyas.',sendero:'Las sombras te llevan casi en volandas.',cambio:'Te cambias de sitio con tu propia sombra.',luz4:'Un fuego azul da vueltas a tu alrededor y alumbra la noche.',roealma:'Algo pequeño y hambriento se le queda adentro.',cosecha:'Le arrancas vida y te la quedas.',orden:'Un solo grito y tus criaturas se vuelven locas.',jaula:'Costillas enormes salen del suelo y encierran al que pilles.',estampa:'Todo lo que murió aquí se levanta y corre a tu alrededor.',sacri:'Le pides a una criatura su último favor. Revienta encima del enemigo.',recupera4:'Tu corazón late por dos.',costilla:'Una costilla afilada que atraviesa a toda la fila.',marcam:'Marcas a tu presa y se va apagando poco a poco.',olag:'Una ola de espíritus barre todo lo que tienes enfrente.',sendero2:'Corres con los que ya no se cansan.',vinculo2:'Tus criaturas quedan casi como recién llamadas.',craneo:'Una calavera en llamas que muerde al llegar.',mortaja:'Una mortaja de hueso te envuelve y casi nada te hace daño.',fosa:'Se abre una fosa a tus pies y se traga la fuerza de todos los cercanos.',dardog:'El mismo dardo, pero lleva muchas más almas dentro.',pudre:'Se pudre en pie, despacio y sin remedio.',cosechag:'Una cosecha entera de un solo golpe.',osario:'Un osario completo cae del cielo.',arranca:'Metes la mano y sales con su alma.',procesion:'Una fila de ánimas cruza el campo sin mirar a nadie.',restaura4:'Curas a los vivos y a los que no tanto.',avatar4:'Durante unos segundos, tú eres la legión.',necro:'El suelo se levanta en una ola de huesos.',coro:'Las ánimas cantan y el canto salta de uno en uno.',vinculo4:'Tú y tus criaturas, un mismo latido.',camino4:'Abres el camino por el que todos pasan una vez.',juicio4:'Le cumples a un muerto lo que pidió.',legion4:'Los caídos de mil batallas vuelven de golpe.',fin4:'Llamas a todos. Y vienen todos.'};
