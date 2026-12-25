// Estrategia de la pelea: cargas y remates, combos entre estados y elementos, y las defensas de cada vocacion. Sin graficos: combate.js dibuja.
import {REM5,ROT5} from './invocador.js';
export const MAXC=5, POR=.28, BASE=.60; // un remate sin cargas pega 60 %; con las cinco, el doble
// los poderes que gastan las cargas
const REM='tajo aniquila titan barrido sentencia verdugo quiebra ejecuta fin0 triple perfora caldera juicio cielo rafaga atraviesa granadad cometa sentencia1 fin1 ola haz sombra meteoros solneg nucleo llamau saetau hazm haz4 juicio2 meteoro4 fin2 escarcha espinas invierno ira eterno rocau hielou estallah zarzal colera diluvio3 fin3 '.concat(REM5).split(' ');
export const NOMC=['Ímpetu','Puntería','Sobrecarga','Savia','Ánimas'];
export const esRem=H=>REM.includes(H.id), ataque=H=>!['cura','bufo','muro'].includes(H.t);
const C=[0,0,0,0,0],U=['','','','',''],Q=[0,0,0,0,0]; let T=0;
export const cargas=i=>C[i], suma=(i,n=1)=>{const a=C[i];C[i]=Math.min(MAXC,a+n);Q[i]=T+14;return C[i]>a}, vacia=()=>{C.fill(0);U.fill('')};
export function reloj(dt,i){ T+=dt; if(C[i]&&T>Q[i]){C[i]--;Q[i]=T+2.5;return true} return false }
// al lanzar: cuanto se multiplica. Repetir el mismo no carga (las runas del mago si: es su maestria)
export function lanza(i,H){ if(!ataque(H))return 1; if(esRem(H)){const c=C[i];C[i]=0;U[i]=H.id;return BASE+POR*c} if(U[i]!==H.id||H.runa&&i===2)suma(i); U[i]=H.id; return 1 }
// marcas que dejan los estados; duran un poco mas que el estado para que de tiempo al combo
export const marca=(e,k,s)=>{(e.mk||(e.mk={}))[k]=T+s}, tiene=(e,k)=>!!(e.mk&&e.mk[k]>T);
export const COM=[
 {k:'quema',el:['rayo'],n:'Detonación',x:1.6,c:'#ffd05a',onda:1.9,d:'El fuego que ya ardía explota y salpica a los de al lado.'},
 {k:'frena',el:['tierra'],n:'Quiebre',x:1.6,c:'#b8f06a',aturde:1,d:'El hielo se parte: pega más y lo deja aturdido.'},
 {k:'frena',el:['fuego'],n:'Vapor',x:1.35,c:'#ffb98a',d:'El hielo hierve de golpe.'},
 {k:'aturde',el:['acero'],n:'Ejecución',x:1.6,c:'#ff6a4a',d:'Un golpe limpio mientras no se puede defender.'},
 {k:'raiz',el:['acero','santo'],n:'Tiro certero',x:1.6,c:'#ffe28a',d:'No se puede mover: imposible fallar.'},
 {k:'sangra',el:['acero'],area:1,n:'Hemorragia',x:1.45,c:'#ff4a5a',d:'Un ataque en área abre todavía más las heridas.'},
 {k:'envenena',el:['muerte','hielo'],n:'Plaga',x:1.45,c:'#c58bff',d:'El veneno se mezcla con la muerte o el hielo.'}];
export const combo=(e,H,el)=>{ if(!H||!e.mk)return null; for(const c of COM)if(tiene(e,c.k)&&c.el.includes(el)&&(!c.area||H.t!=='uno'))return c; return null };
export const gastaCombo=(e,c)=>{delete e.mk[c.k]};
// que estados deja un poder, y con que combina
export const deja=H=>[H.dot&&H.dot[2],H.frena&&'frena',H.aturde&&'aturde',H.raiz&&'raiz'].filter(Boolean);
export const aprovecha=(H,el)=>ataque(H)?COM.filter(c=>c.el.includes(el)&&(!c.area||H.t!=='uno')):[];
export const EST={quema:'quemándose',frena:'congelado',aturde:'aturdido',raiz:'atrapado',sangra:'sangrando',envenena:'envenenado'};
export const DEFE=[
 {id:'guardia',n:'Guardia',mana:20,niv:8,cd:14,t:'bufo',b:'guardia',s:2.5,def:1,x:'bloqueas casi todo'},
 {id:'voltereta',n:'Voltereta',mana:25,niv:8,cd:12,t:'bufo',b:'esquiva',s:.9,def:1,salta:3.4,x:'esquivas y te alejas'},
 {id:'parpadeo',n:'Parpadeo',mana:45,niv:8,cd:14,t:'bufo',b:'esquiva',s:.6,def:1,salta:4.4,x:'apareces más lejos'},
 {id:'enreda',n:'Muro de raíces',mana:45,niv:8,cd:16,t:'yo',rad:2.7,raiz:2.6,frena:4.5,def:1}];
// consejo de rotacion para el libro
export const ROT=[
 ['Aturde con <b>Embate de escudo</b> y remata con <b>Golpe brutal</b> o <b>Aniquilación</b>: sale Ejecución.','Haz sangrar con <b>Tajo sangriento</b> y sigue con <b>Giro de acero</b> o <b>Filo danzante</b>: sale Hemorragia.','Cuando un monstruo cargue su golpe fuerte, córtaselo con Embate o ponte en <b>Guardia</b>: cada golpe que pares te da Ímpetu.'],
 ['Clava al enemigo con <b>Virote clavado</b> y dispárale fuerte: sale Tiro certero.','Alterna virotes y magia sagrada para llenar la Puntería y gástala en <b>Lanza del juicio</b> o <b>Virote perforante</b>.','Si te alcanzan, <b>Voltereta</b>: esquivas el golpe y sales de ahí.'],
 ['Quema con <b>Llamarada</b> u <b>Ola de fuego</b> y lanza un rayo encima: sale Detonación y salpica al grupo.','Las <b>runas</b> siempre te cargan aunque repitas: dos o tres del último aliento y luego un remate a tope.','Ten siempre puesto el <b>Escudo de maná</b> al pelear. Guarda <b>Lluvia de meteoros</b> y <b>Sol negro</b> para cuando tengas 5 cargas y el grupo junto.'],
 ['Congela con <b>Lanza de hielo</b> o <b>Ventisca</b> y golpea con tierra: sale Quiebre y lo aturde.','Envenena con <b>Zarza</b> y sigue con hielo: sale Plaga.','Ten siempre puesto el <b>Escudo de maná</b> al pelear. Si te rodean, <b>Muro de raíces</b> los deja clavados y te da tiempo de curarte.'],ROT5];
