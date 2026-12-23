// Que vende y que compra cada ciudad. El numero es el lugar de la ciudad en el mapa; null es el Pueblo de las Cenizas y el puerto.
import {EQ,FAMI,PAGA,venta,POCION} from './objetos.js';
export const CID=['Valdoria','Lirien','Khazgar','Aelunor','Vadoscuro','Dar-Zahir','Sekhara','Edrath','Puerto Selva','Bahía Corsaria','Skarnheim','Yelmar','Minaferro','Rathmoor','Issara'];
// herreros: familias que forjan (0 runica, 1 elfica, 2 draconica) y si tienen el equipo sencillo
const FORJA={0:[0],1:[0,1],2:[0],3:[1],4:[0],5:[1],6:[2],7:[0],8:[1],9:[1],10:[2],11:[2],12:[2],13:[2],14:[2]}, SENC=[null,0,1,2,4,7];
// quien paga completo las piezas de cada familia rara; los demas herreros dan menos de la mitad
const PAGAN={3:[2,13],4:[3,14],5:[11,1],6:[7,14],7:[9,4],8:[10,12],9:[0,6],10:[3,5],11:[2,10],12:[11,13]};
export const sencillo=k=>EQ[k].fam===undefined;
export const vendeAqui=(k,c)=>{const e=EQ[k];return!!e.p&&(sencillo(k)?SENC.includes(c):c!==null&&(FORJA[c]||[]).includes(e.fam))};
export const dondeVenden=k=>sencillo(k)?'Borgan y los herreros de Valdoria, Lirien, Khazgar, Vadoscuro y Edrath':'Herreros de '+CID.filter((_,c)=>FORJA[c].includes(EQ[k].fam)).join(', ').replace(/, ([^,]*)$/,' y $1');
export const pagan=k=>PAGAN[EQ[k]&&EQ[k].fam]||null;
export const dondePagan=k=>{const p=pagan(k);return p?p.map(c=>CID[c]).join(' y '):''};
export const precioDe=(k,m,c)=>{const p=pagan(k),x=venta(k)+(m?Math.round((EQ[k].p||900)*.12*m):0);return p&&!p.includes(c)?Math.round(x*.45):x};
// almacenes: los frascos grandes solo llegan a las ciudades de los biomas dificiles
const LEJ={S:[5,6,8,10,11,12,13,14],R:[6,10,11,13,14]};
export const frascoAqui=(k,c)=>{const z=k.slice(-1);return z==='U'?c!==null:LEJ[z]&&POCION[k].nv>=100?LEJ[z].includes(c):true};
export const dondeFrasco=k=>{const z=k.slice(-1);return z==='U'?'Almacenes de todas las ciudades':LEJ[z]&&POCION[k].nv>=100?'Almacenes de '+LEJ[z].map(c=>CID[c]).join(', '):'Todos los almacenes'};
// cada almacen paga un 40 % mas por lo que falta en su tierra
const FALTA={0:['piel','colmillo'],1:['pelot','seda'],2:['flechae','hueso'],3:['nucleog','cuerno'],4:['pelot','piel'],5:['ron','perla'],6:['escamal','seda'],7:['aguijon','escamad'],8:['nucleog','venda'],9:['colmilloo','cuerno'],10:['cuernod','ron'],11:['flechae','venda'],12:['escamal','aguijon'],13:['perla','escamad'],14:['cuernod','colmilloo']};
export const falta=c=>c===null?[]:FALTA[c]||[], pagaAqui=(k,c)=>Math.round(PAGA[k]*(falta(c).includes(k)?1.4:1));
