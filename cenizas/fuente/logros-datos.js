// Logros: lo que se cuenta, cuanto pide y el titulo que da (t). Lo mide el servidor; el juego solo lo muestra.
// v(E,n): cuanto lleva. E.lo: contadores {m: monstruos, j: jefes, a: asaltos, p: peces, c: caidas}
const lo=k=>E=>E.lo&&E.lo[k]||0, bits=n=>{let c=0;for(;n;n&=n-1)c++;return c}, mis=E=>Object.values(E.mis).filter(v=>v===1).length;
const GRA=new Set(['emperador','leona','ballena','reflejo','coloso']), cto=(E,g=false)=>Object.entries(E.hs||{}).filter(([k,v])=>GRA.has(k)===g&&v[0]===99).length; const sec=E=>Object.values(E.qs||{}).filter(v=>v===1).length;
export const LOG=[
 {k:'m1',g:'Combate',n:'Primera sangre',d:'Derrota 100 monstruos',c:100,v:lo('m'),o:500},
 {k:'m2',g:'Combate',n:'Oficio de cazador',d:'Derrota 1.000 monstruos',c:1000,v:lo('m'),o:5000,t:'Cazador'},
 {k:'m3',g:'Combate',n:'Nadie queda en pie',d:'Derrota 10.000 monstruos',c:1e4,v:lo('m'),o:60000,t:'Exterminador'},
 {k:'j1',g:'Combate',n:'El más grande cae más fuerte',d:'Derrota 5 jefes',c:5,v:lo('j'),o:3000,t:'Matagigantes'},
 {k:'j2',g:'Combate',n:'Tronos vacíos',d:'Derrota 60 jefes',c:60,v:lo('j'),o:50000,t:'Verdugo de reyes'},
 {k:'a1',g:'Combate',n:'De este muro no pasan',d:'Resiste 3 asaltos',c:3,v:lo('a'),o:4000,t:'Defensor'},
 {k:'a2',g:'Combate',n:'La muralla eres tú',d:'Resiste 30 asaltos',c:30,v:lo('a'),o:60000,t:'Muralla viviente'},
 {k:'n1',g:'Camino',n:'Ya no eres novato',d:'Llega al nivel 20',c:20,v:(E,n)=>n,o:1000},
 {k:'n2',g:'Camino',n:'Medio centenar',d:'Llega al nivel 50',c:50,v:(E,n)=>n,o:5000,t:'Veterano'},
 {k:'n3',g:'Camino',n:'Tres cifras',d:'Llega al nivel 100',c:100,v:(E,n)=>n,o:20000,t:'Centurión'},
 {k:'n4',g:'Camino',n:'Te conocen en los puertos',d:'Llega al nivel 200',c:200,v:(E,n)=>n,o:80000,t:'Héroe'},
 {k:'n5',g:'Camino',n:'Ya cantan sobre ti',d:'Llega al nivel 350',c:350,v:(E,n)=>n,o:200000,t:'Leyenda'},
 {k:'n6',g:'Camino',n:'No queda más arriba',d:'Llega al nivel 500',c:500,v:(E,n)=>n,o:500000,t:'Inmortal'},
 {k:'c1',g:'Camino',n:'Otra vez de pie',d:'Cae 10 veces y sigue jugando',c:10,v:lo('c'),o:1000,t:'Terco'},
 {k:'q1',g:'Historia',n:'Alguien tenía que hacerlo',d:'Cumple 10 misiones',c:10,v:mis,o:2000},
 {k:'q2',g:'Historia',n:'El reino te debe una',d:'Cumple 50 misiones',c:50,v:mis,o:25000,t:'Mano del reino'},
 {k:'q3',g:'Historia',n:'Quién estaba de guardia',d:'Termina La última guardia',c:1,v:E=>E.mis.u22===1?1:0,o:200000,t:'La última guardia'},
 {k:'p1',g:'Historia',n:'Letra pequeña',d:'Encuentra 6 páginas del Diario de Ilva',c:6,v:E=>bits(E.pag?E.pag[0]:0),o:2000,t:'Lector'},
 {k:'p2',g:'Historia',n:'Nadie lo olvidará',d:'Encuentra las 24 páginas',c:24,v:E=>bits(E.pag?E.pag[0]:0),o:50000,t:'Voz de Ilva'},
 {k:'p3',g:'Historia',n:'Bajo tus pies',d:'Desentierra los 8 tesoros',c:8,v:E=>bits(E.pag?E.pag[1]:0),o:80000,t:'Buscatesoros'},
 {k:'f1',g:'Oficios',n:'Hierro vivo',d:'Lleva puesta una pieza mejorada a +5',c:5,v:E=>Math.max(0,...Object.values(E.eq).map(x=>x&&x[1]||0)),o:5000,t:'Herrero de corazón'},
 {k:'z1',g:'Oficios',n:'Paciencia',d:'Pesca 50 veces',c:50,v:lo('p'),o:4000,t:'Pescador'},
 {k:'g1',g:'Oficios',n:'Techo propio',d:'Alquila una casa',c:1,v:E=>E.casa?1:0,o:2000},
 {k:'r1',g:'Oficios',n:'Cuentas claras',d:'Guarda 1.000.000 de oro en el banco',c:1e6,v:E=>E.banco,o:20000,t:'Magnate'},
 {k:'b1',g:'Oficios',n:'Establo lleno',d:'Consigue 4 monturas con misiones',c:4,v:E=>E.mon.length,o:20000,t:'Jinete'},
 {k:'a3',g:'Combate',n:'El muro aguantó',d:'Resiste un gran asalto',c:1,v:lo('g'),o:15000,t:'Rompeasedios'} ,
 {k:'v1',g:'Combate',n:'La quinta puerta',d:'Termina la Senda de las Cinco Puertas',c:1,v:lo('v'),o:20000,t:'Cierrapuertas'},
 {k:'v2',g:'Combate',n:'Camino de siempre',d:'Termina la Senda 12 veces, una por semana y dificultad',c:12,v:lo('v'),o:150000,t:'Caminante de las Cinco Puertas'},
 {k:'p4',g:'Historia',n:'Sin prisa',d:'Encuentra 8 hallazgos del camino',c:8,v:E=>bits(E.pag?E.pag[2]|0:0),o:4000,t:'Andariego'},
 {k:'p5',g:'Historia',n:'Ojos bien abiertos',d:'Encuentra 23 hallazgos del camino',c:23,v:E=>bits(E.pag?E.pag[2]|0:0),o:60000,t:'El que lo vio todo'},
 {k:'sq1',g:'Historia',n:'Oídos finos',d:'Resuelve 5 secretos de las ciudades',c:5,v:E=>sec(E),o:8000,t:'Oyente'},
 {k:'sq2',g:'Historia',n:'Eso no se cuenta',d:'Resuelve 20 secretos de las ciudades',c:20,v:E=>sec(E),o:60000,t:'Guardasecretos'},
 {k:'sq3',g:'Historia',n:'Ya no queda nada escondido',d:'Resuelve los 45 secretos de las ciudades',c:45,v:E=>sec(E),o:400000,t:'Dueño de los Secretos'},
 {k:'ct1',g:'Historia',n:'¿Y luego qué pasó?',d:'Termina 3 cuentos a medias',c:3,v:E=>cto(E),o:20000,t:'Metiche'},
 {k:'ct2',g:'Historia',n:'Colorín colorado',d:'Termina los 10 cuentos a medias',c:10,v:E=>cto(E),o:150000,t:'Cuentacuentos'},
 {k:'gr1',g:'Historia',n:'Cosa de adultos',d:'Termina una historia grande',c:1,v:E=>cto(E,true),o:40000,t:'De pocas palabras'},
 {k:'gr2',g:'Historia',n:'Las cinco grandes',d:'Termina las 5 historias grandes',c:5,v:E=>cto(E,true),o:600000,t:'Leyenda viva'},
 {k:'p6',g:'Historia',n:'Hasta donde alcanza el mapa',d:'Encuentra los 30 hallazgos del camino',c:30,v:E=>bits(E.pag?E.pag[2]|0:0),o:120000,t:'Trotamundos'}
];
import {TITX} from './oro-datos.js'; export const POL={...Object.fromEntries(LOG.map(q=>[q.k,q])),...Object.fromEntries(Object.entries(TITX).map(([k,t])=>[k,{k,t,c:1e9,v:()=>0,o:0}]))}, pasosL=q=>q.c<=500?q.c:20;
export const tituloL=k=>Object.hasOwn(POL,k)&&POL[k].t||'';
