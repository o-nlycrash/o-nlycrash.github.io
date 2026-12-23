// nombres, zonas y colores de los trajes (sin dependencias: tambien lo usa la pantalla de inicio)
export const SKINS=[{f:'Caballero',n:'Acero',z:['Pluma','Capa','Armadura','Cuero'],l:[.283,.346,.344,.208]},{f:'Paladin',n:'Alado',z:['Casco','Capa','Armadura','Oro'],l:[.521,.519,.631,.349]},{f:'MagoNuevo',n:'Arcano',z:['Sombrero','Túnica','Capucha','Ribete'],l:[.372,.244,.207,.193]},{f:'Druida',n:'Astado',z:['Capucha','Túnica','Hojas','Cuero'],l:[.259,.195,.321,.223]}];
// diez tonos en claro, medio y oscuro
export const COLORES=['#e8e4da','#e88a7c','#eba764','#ecd57e','#a9cf7c','#7fd0bd','#86b4ea','#b99be6','#e79ac6','#c39a72', '#96948f','#b8362c','#c96a22','#c79a2c','#5f8f3a','#2f8f80','#3a67b8','#7446b0','#b04585','#7d5334', '#34343a','#651a1c','#74380f','#6b5314','#2c4a22','#14494a','#1c3266','#3a2163','#5c2047','#3f281a'];
export const limpio=(q,voc=0)=>({s:q&&SKINS[q.s]?q.s:voc,c:[0,1,2,3].map(i=>q&&Array.isArray(q.c)&&COLORES[q.c[i]]?q.c[i]:-1)});
