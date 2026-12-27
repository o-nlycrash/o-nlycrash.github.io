// Estrategia de la pelea: cargas y remates, combos entre estados y elementos, y las defensas de cada vocacion. Sin graficos: combate.js dibuja.
import {REM5,ROT5} from './invocador.js'; import {REM6,ROT6} from './monje.js';
export const MAXC=5, POR=.28, BASE=.60; // un remate sin cargas pega 60 %; con las cinco, el doble
// los poderes que gastan las cargas
const REM='rompe barrido aniquila verdugo calderam rafaga atraviesa granadad ola haz furiac nucleo hazm llamau saetau eco escarcha ira eterno rocau hielou estallah estallar '.concat(REM5+' '+REM6).split(' ');
export const NOMC=['Ímpetu','Puntería','Sobrecarga','Savia','Ánimas','Ritmo','Sangre'];
export const esRem=H=>!V5&&REM.includes(H.id), ataque=H=>!['cura','bufo','muro','quita','cria'].includes(H.t);
const C=[0,0,0,0,0,0],U=['','','','','',''],Q=[0,0,0,0,0,0]; let T=0;
// con los poderes propios no hay cargas ni remates: su lugar lo tiene el supremo
const V5=typeof __VORT__!=='undefined'&&__VORT__;
export const cargas=i=>C[i], suma=(i,n=1)=>{if(V5)return false;const a=C[i];C[i]=Math.min(MAXC,a+n);Q[i]=T+14;return C[i]>a}, vacia=()=>{C.fill(0);U.fill('')};
export function reloj(dt,i){ T+=dt; if(C[i]&&T>Q[i]){C[i]--;Q[i]=T+2.5;return true} return false }
// al lanzar: cuanto se multiplica. Repetir el mismo no carga (las runas del mago si: es su maestria)
export function lanza(i,H,b){ if(!ataque(H))return 1; if(esRem(H)){const c=b&&b.serena>0?MAXC:C[i],r=b&&b.rio>0;C[i]=r?1:0;if(r)Q[i]=T+14;U[i]=H.id;return(BASE+POR*c)*(r?1.08:1)} if(U[i]!==H.id||H.runa&&i===2)suma(i); U[i]=H.id; return 1 }
// marcas que dejan los estados; duran un poco mas que el estado para que de tiempo al combo
export const marca=(e,k,s)=>{(e.mk||(e.mk={}))[k]=T+s}, tiene=(e,k)=>!!(e.mk&&e.mk[k]>T);
export const COM=[
 {k:'quema',el:['rayo'],n:'Detonación',x:1.6,c:'#ffd05a',onda:1.9,d:'El fuego que ya ardía explota y salpica a los de al lado.'},
 {k:'frena',el:['tierra'],n:'Quiebre',x:1.6,c:'#b8f06a',aturde:1,d:'El hielo se parte: pega más y lo deja aturdido.'},
 {k:'frena',el:['fuego'],n:'Vapor',x:1.35,c:'#ffb98a',d:'El hielo hierve de golpe.'},
 {k:'aturde',el:['acero'],n:'Ejecución',x:1.6,c:'#ff6a4a',d:'Un golpe limpio mientras no se puede defender.'},
 {k:'raiz',el:['acero','santo'],n:'Tiro certero',x:1.6,c:'#ffe28a',d:'No se puede mover: imposible fallar.'},
 {k:'marca',el:['santo'],n:'Señal divina',x:1.6,c:'#fff0b0',d:'La lanza dejó una señal: la luz entra por ahí.'},
 {k:'sangra',el:['acero'],area:1,n:'Hemorragia',x:1.45,c:'#ff4a5a',d:'Un ataque en área abre todavía más las heridas.'},
 {k:'envenena',el:['muerte','hielo'],n:'Plaga',x:1.45,c:'#c58bff',d:'El veneno se mezcla con la muerte o el hielo.'}];
export const combo=(e,H,el)=>{ if(!H||!e.mk)return null; for(const c of COM)if(tiene(e,c.k)&&c.el.includes(el)&&(!c.area||H.t!=='uno'))return c; return null };
export const gastaCombo=(e,c)=>{delete e.mk[c.k]};
// que estados deja un poder, y con que combina
export const deja=H=>[H.dot&&H.dot[2],H.frena&&'frena',H.aturde&&'aturde',H.raiz&&'raiz',H.marca&&'marca'].filter(Boolean);
export const aprovecha=(H,el)=>ataque(H)?COM.filter(c=>c.el.includes(el)&&(!c.area||H.t!=='uno')):[];
export const EST={quema:'quemándose',frena:'congelado',aturde:'aturdido',raiz:'atrapado',marca:'marcado',sangra:'sangrando',envenena:'envenenado'};
// consejo de rotacion para el libro
export const ROT=typeof __VORT__!=='undefined'&&__VORT__?[
 ['Llámalos con <b>Bramido</b>, haz que salten con <b>Salto demoledor</b> y remata con <b>Grieta</b> mientras están en el aire.','<b>Torbellino de acero</b> los deja atrapados a tu alrededor: camina hacia donde haya más.','Pon <b>Bastión</b> antes de que te rodeen, no después.'],
 ['Pon <b>Trampa de luz</b> donde vayan a pasar y suelta la <b>Lluvia de estrellas</b> cuando salten.','<b>Señuelo de luz</b> te saca del apuro: ellos se quedan con tu doble.','Marca a un jefe con <b>Marca del cazador</b> antes de usar tus poderes más fuertes.'],
 ['Junta a todos con <b>Vórtice</b> y déjales caer un <b>Meteoro</b>: sale Colapso.','<b>Sin gravedad</b> los deja flotando: ahí la <b>Tormenta encadenada</b> pega mucho más.','Quema con <b>Fuego hambriento</b> y sigue con un rayo: sale Detonación.'],
 ['Atrápalos con <b>Raíces vivas</b> y pásales la <b>Estampida</b> por encima.','Congela con <b>Hielo quebradizo</b> y sigue con tierra: sale Quiebre.','<b>Lluvia viva</b> cura a tu grupo y moja a los enemigos: los rayos de un mago les pegan más.'],
 ['Enciérralos con <b>Jaula de huesos</b> o júntalos con <b>Garras del abismo</b>, y suelta el <b>Dragón espectral</b>.','<b>Desatar</b> hace más fuertes a tus criaturas, pero también más frágiles.','<b>Cosecha de almas</b> cura más mientras más enemigos tengas cerca.'],
 ['Levántalo con <b>Gancho al cielo</b> y dale <b>Cien puños</b> antes de que caiga.','Contra un grupo, cruza con <b>Paso del viento</b> y barre con <b>Palma de trueno</b>.','Usa <b>Contragolpe</b> justo cuando te rodean: cada golpe que te tiren se lo devuelves.']]:[
 ['Aturde con <b>Embate de escudo</b> y remata con <b>Golpe brutal</b> o <b>Aniquilación</b>: sale Ejecución.','Haz sangrar con <b>Espada voladora</b> y sigue con <b>Frenesí</b> o <b>Barrido frontal</b>: sale Hemorragia.','Elige tu postura: <b>Furia de sangre</b> para pegar más o <b>Guardia</b> para aguantar. Solo puedes tener una.'],
 ['Marca con <b>Lanza etérea</b> y sigue con <b>Virote sagrado</b> u otro poder de luz: sale Señal divina.','Alterna lanzas y magia sagrada para llenar la Puntería y gástala en <b>Gran círculo sagrado</b> o <b>Ráfaga de estrellas</b>.','Tu ballesta es tu mejor arma hasta el nivel 23: no dejes de disparar y mantente lejos.'],
 ['Quema con <b>Llamarada</b> u <b>Ola de fuego</b> y lanza un rayo encima: sale Detonación y salpica al grupo.','Tienes ataques de fuego, hielo, rayo, tierra y muerte: mira en la ciclopedia qué le duele a cada monstruo.','Ten siempre puesto el <b>Escudo de maná</b> al pelear. Guarda <b>Furia del cielo</b> y <b>Núcleo infernal</b> para cuando tengas 5 cargas y el grupo junto.'],
 ['Congela con <b>Lanza de hielo</b> u <b>Ola de escarcha</b> y golpea con tierra: sale Quiebre y lo aturde.','Envenena con <b>Ola de tierra</b> o <b>Ponzoña</b> y sigue con hielo: sale Plaga.','Ten siempre puesto el <b>Escudo de maná</b> al pelear, y no olvides curar a tu grupo.'],ROT5,ROT6];
