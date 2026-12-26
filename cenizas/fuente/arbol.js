// Arbol de poder: desde el nivel 50, un punto por nivel. Con ellos se fortalece el cuerpo o se mejora cada hechizo hasta tres veces. Lo usan el juego y el servidor.
export const NVP=50, puntos=n=>Math.max(0,n-NVP+1);
// m: hasta cuantas veces, x: % que suma cada punto
export const CUERPO={f:{n:'Fuerza',m:40,x:.15,d:'de daño en todo lo que haces',i:'furia'},v:{n:'Vitalidad',m:40,x:.25,d:'de vida máxima',i:'cura'},m:{n:'Mente',m:40,x:.25,d:'de maná máximo',i:'flujo'},d:{n:'Temple',m:30,x:.1,d:'menos de daño recibido',i:'pielp'}};
export const COSTO=[8,16,30], FUE=[0,.03,.06,.10], MAN=[1,1,.92,.92], ESP=[1,1,1,.92];
const RAN=(a,k)=>{const r=a&&a[k];return Number.isInteger(r)&&r>0?r:0}; export const rango=RAN;
export const gastados=a=>{let s=0;for(const k in a||{}){const r=RAN(a,k);if(CUERPO[k])s+=r;else for(let i=0;i<Math.min(3,r);i++)s+=COSTO[i]}return s};
export const libres=(a,n)=>puntos(n)-gastados(a);
// cuanto cuesta subir k; 0 si ya no se puede. H: el hechizo, si es de uno
export const cuesta=(a,k,n=1)=>{const r=RAN(a,k);return CUERPO[k]?(r+n<=CUERPO[k].m?n:0):r<3?COSTO[r]:0};
export const olvidar=n=>n*400;
export const limpiaA=(a,ok)=>{const o={};if(a&&typeof a==='object')for(const k in a){const r=RAN(a,k);if(!r)continue;if(CUERPO[k])o[k]=Math.min(r,CUERPO[k].m);else if(ok(k))o[k]=Math.min(3,r)}return o};
