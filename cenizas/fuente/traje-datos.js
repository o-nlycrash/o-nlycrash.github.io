import {CON7} from './con7.js';
// nombres, zonas y colores de los trajes (sin dependencias: tambien lo usa la pantalla de inicio)
// v: [hombre, mujer]. p: legendario (de paga); su cuarta zona brilla con el color base b
export const SKINS=[
 // v: par = hombre, impar = mujer. Desde el 2 son otras cabezas del mismo traje (h: como se llaman; hd: trae dibujo grande para la vista previa)
 {n:'Acero',z:['Pluma','Capa','Armadura','Cuero'],v:[{f:'CabV',h:'Con casco'},{f:'CaballeroF',z:['Pluma','Capa','Armadura','Cabello']},{f:'CabP1',h:'Sin barba',hd:1,z:['Cabello','Barba','Piel','Tela','Armadura','Cuero y oro'],no:1},,{f:'CabP2',h:'Con barba',hd:1,z:['Cabello','Barba','Piel','Tela','Armadura','Cuero y oro']}]},
 {n:'Alado',z:['Casco','Capa','Armadura','Oro'],v:[{f:'Paladin',z:['Casco','Capa','Armadura','Oro','Cuero']},{f:'PaladinF',z:['Casco','Capa','Armadura','Oro','Cabello','Cuero']}]},
 {n:'Arcano',z:['Sombrero','Túnica','Capucha','Ribete'],v:[{f:'MagoNuevo',z:['Sombrero','Túnica','Capucha','Ribete','Barba','Cuero']},{f:'MagoF',z:['Sombrero','Túnica','Vestido','Ribete','Cabello','Cuero']}]},
 {n:'Astado',z:['Capucha','Túnica','Hojas','Cuero'],v:[{f:'Druida',z:['Capucha','Túnica','Hojas','Cuero','Astas','Barba']},{f:'DruidaF',z:['Capucha','Túnica','Hojas','Cuero','Cabello','Astas']}]},
 {n:'Dragón',p:1,b:'#ff7a22',z:['Alas','Tela','Escamas','Lava'],v:[{f:'DragonM'},{f:'DragonF',z:['Alas','Tela','Escamas','Lava','Cabello']}]},
 {n:'Escarcha',p:1,b:'#5fe6ff',z:['Capa','Pelaje','Armadura','Hielo'],v:[{f:'HieloM',z:['Capa','Pelaje','Armadura','Hielo','Barba']},{f:'HieloF',z:['Capa','Pelaje','Armadura','Hielo','Cabello']}]},
 {n:'Segador',p:1,b:'#5bff4a',z:['Huesos','Túnica','Faja','Fuego'],v:[{f:'SegadorM',z:['Huesos','Túnica','Faja','Fuego','Cadena']},{f:'SegadorF',z:['Huesos','Túnica','Faja','Fuego','Cabello','Cadena']}]},
 {n:'Fénix',p:1,b:'#ff9a2a',z:['Tela','Armadura','Forro','Plumas'],v:[{f:'FenixM'},{f:'FenixF',z:['Tela','Armadura','Cabello','Plumas']}]},
 {n:'Ritual',z:['Túnica','Huesos','Cuero','Pantalón'],v:[{f:'InvocM'},{f:'InvocF',z:['Túnica','Huesos','Cuero','Pantalón','Cabello']}]},
 {n:'Vacío',p:1,b:'#c04aff',z:['Capa','Armadura','Cuernos','Cristal'],v:[{f:'VacioM'},{f:'VacioF',z:['Capa','Armadura','Cuernos','Cristal','Cabello']}]},
 {n:'Templo',z:['Túnica','Faja','Vendas','Pantalón','Cabello','Collar'],v:[{f:'MonjeM'},{f:'MonjeF'}]}];
// traje que lleva de nacimiento cada vocacion, numero de brillo de los legendarios y donde estan los adornos de cada traje gratis
if(CON7)SKINS.push({n:'Renacido',z:['Tela','Armadura','Huesos','Pantalón','Cabello','Piel'],v:[{f:'RenacidoM'},{f:'RenacidoM'}]});
export const TRAJE=[0,1,2,3,8,10,11], brilloN=s=>s===9?5:s>3&&s<8?s-3:0, ador=s=>s<4?s:s===8?4:s===10?5:s===11?6:-1;
export const cual=q=>SKINS[q.s].v[q.g||0], zonasDe=q=>cual(q).z||SKINS[q.s].z;
// diez tonos en claro, medio y oscuro
export const COLORES=['#e8e4da','#e88a7c','#eba764','#ecd57e','#a9cf7c','#7fd0bd','#86b4ea','#b99be6','#e79ac6','#c39a72', '#96948f','#b8362c','#c96a22','#c79a2c','#5f8f3a','#2f8f80','#3a67b8','#7446b0','#b04585','#7d5334', '#34343a','#651a1c','#74380f','#6b5314','#2c4a22','#14494a','#1c3266','#3a2163','#5c2047','#3f281a',
 // del 30 al 39: tonos de piel; del 40 al 49: tonos de pelo
 '#f6d3bb','#ecbd9c','#dda684','#c98d68','#ad724f','#8f5a3c','#704430','#54321f','#8fa08c','#a9a6b8', '#241c1a','#3d281d','#5e3a22','#874f28','#a8481f','#b98a4a','#d9b777','#efe0b4','#a4a7aa','#e6e8ea'], ROPA=30;
// que colores se ofrecen para cada parte, y cabezas que tiene un traje
export const paleta=n=>n==='Piel'?[...Array(8)].map((_,i)=>30+i):[...(n==='Cabello'||n==='Barba'?[...Array(10)].map((_,i)=>40+i):[]),...[...Array(30)].map((_,i)=>i)];
export const cabezas=q=>SKINS[q.s].v.map((x,g)=>x&&x.h&&(g&1)===(q.g&1)?[g,x.h]:0).filter(Boolean);
// adornos de los trajes gratis: se consiguen con el maestro de cada traje a cambio de materiales y oro
export const ADORNOS=[[{n:'Estandarte',pide:[['hueso',40],['placaN',6]],oro:1500},{n:'Mandoble a la espalda',pide:[['oxidada',4],['sello',1]],oro:3000}],[{n:'Carcaj dorado',pide:[['colmillo',30],['piel',20]],oro:1500},{n:'Halcón',pide:[['seda',30],['corazonB',1]],oro:3000}],[{n:'Gran tomo',pide:[['ascuaV',20],['runaB',10]],oro:1500},{n:'Cristal flotante',pide:[['perla',8],['corona',1]],oro:3000}],[{n:'Cesto de hierbas',pide:[['cola',30],['seda',20]],oro:1500},{n:'Búho',pide:[['perla',8],['escama',1]],oro:3000}],[{n:'Cráneo colgante',pide:[['hueso',40],['cola',20]],oro:1500},{n:'Ánimas en vela',pide:[['ascuaV',15],['placaN',6]],oro:3000}],[{n:'Bastón de viaje',pide:[['colmillo',30],['cola',20]],oro:1500},{n:'Rueda del templo',pide:[['perla',8],['sello',1]],oro:3000}]];
export const limpio=(q,voc=0)=>({a:q&&q.a&3||0,s:q&&SKINS[q.s]?q.s:TRAJE[voc]??voc,g:q&&(SKINS[q.s]||SKINS[TRAJE[voc]??voc]).v[q.g]?+q.g:q&&q.g&1||0,c:[0,1,2,3,4,5].map(i=>q&&Array.isArray(q.c)&&COLORES[q.c[i]]?q.c[i]:-1)});
