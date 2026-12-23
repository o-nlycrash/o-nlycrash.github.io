// nombres, zonas y colores de los trajes (sin dependencias: tambien lo usa la pantalla de inicio)
// v: [hombre, mujer]. l: luz media de cada zona. p: legendario (de paga); su cuarta zona brilla con el color base b
export const SKINS=[
 {n:'Acero',z:['Pluma','Capa','Armadura','Cuero'],v:[{f:'Caballero',l:[.283,.346,.344,.208]},{f:'CaballeroF',l:[.243,.157,.232,.281],z:['Pluma','Capa','Armadura','Cabello']}]},
 {n:'Alado',z:['Casco','Capa','Armadura','Oro'],v:[{f:'Paladin',l:[.521,.519,.631,.349]},{f:'PaladinF',l:[.85,.728,.713,.376]}]},
 {n:'Arcano',z:['Sombrero','Túnica','Capucha','Ribete'],v:[{f:'MagoNuevo',l:[.372,.244,.207,.193]},{f:'MagoF',l:[.483,.407,.357,.38],z:['Sombrero','Túnica','Vestido','Ribete']}]},
 {n:'Astado',z:['Capucha','Túnica','Hojas','Cuero'],v:[{f:'Druida',l:[.259,.195,.321,.223]},{f:'DruidaF',l:[.345,.235,.482,.232]}]},
 {n:'Dragón',p:1,b:'#ff7a22',z:['Alas','Tela','Escamas','Lava'],v:[{f:'DragonM',l:[.345,.193,.129,.499]},{f:'DragonF',l:[.251,.223,.199,.374]}]},
 {n:'Escarcha',p:1,b:'#5fe6ff',z:['Capa','Pelaje','Armadura','Hielo'],v:[{f:'HieloM',l:[.256,.632,.258,.712]},{f:'HieloF',l:[.325,.835,.202,.777]}]},
 {n:'Segador',p:1,b:'#5bff4a',z:['Huesos','Túnica','Faja','Fuego'],v:[{f:'SegadorM',l:[.827,.134,.137,.636]},{f:'SegadorF',l:[.74,.13,.067,.682]}]},
 {n:'Fénix',p:1,b:'#ff9a2a',z:['Tela','Armadura','Forro','Plumas'],v:[{f:'FenixM',l:[.326,.494,.173,.615]},{f:'FenixF',l:[.412,.529,.295,.624]}]}];
export const cual=q=>SKINS[q.s].v[q.g||0], zonasDe=q=>cual(q).z||SKINS[q.s].z;
// diez tonos en claro, medio y oscuro
export const COLORES=['#e8e4da','#e88a7c','#eba764','#ecd57e','#a9cf7c','#7fd0bd','#86b4ea','#b99be6','#e79ac6','#c39a72', '#96948f','#b8362c','#c96a22','#c79a2c','#5f8f3a','#2f8f80','#3a67b8','#7446b0','#b04585','#7d5334', '#34343a','#651a1c','#74380f','#6b5314','#2c4a22','#14494a','#1c3266','#3a2163','#5c2047','#3f281a'];
export const limpio=(q,voc=0)=>({s:q&&SKINS[q.s]?q.s:voc,g:q&&q.g===1?1:0,c:[0,1,2,3].map(i=>q&&Array.isArray(q.c)&&COLORES[q.c[i]]?q.c[i]:-1)});
