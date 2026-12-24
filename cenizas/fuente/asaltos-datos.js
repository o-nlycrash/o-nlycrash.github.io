// Asaltos: cada dos horas una horda ataca las afueras de una ciudad. Cuatro oleadas; se gana entre todos.
// n: quien ataca, c: donde, nv: nivel que se recomienda, o: oleadas [[monstruo, cuantos], ...]
const P=(k,c,x,y,nv,n,o)=>({k,c,x,y,nv,n,o});
export const ASALTOS=[
 P('pueblo','el Pueblo de las Cenizas',1600,915,8,'La manada de ceniza',[[['lobo',7]],[['bandido',4],['ballestero',2]],[['lobo',4],['quemado',4]],[['acolito',4],['quemado',3]]]),
 P('valdoria','Valdoria',1671,899,20,'Los muertos del camposanto',[[['esqueleto',8]],[['quemado',5],['acolito',3]],[['esq2',5]],[['caido',4],['esq2',2]]]),
 P('lirien','Lirien',1639,1173,34,'La horda de los montes',[[['trol',7]],[['elfo',6]],[['trol',4],['minotauro',4]],[['minotauro',4],['orco',1]]]),
 P('khazgar','Khazgar',1876,1001,46,'Los renegados de la montaña',[[['enanomalo',8]],[['orco',6]],[['enanomalo',4],['minotauro',4]],[['orcoch',4]]]),
 P('vadoscuro','Vadoscuro',2089,913,56,'Lo que subió del pantano',[[['lagarto',8]],[['ara2',5]],[['lagarto',4],['lagartom',4]],[['lagartom',5],['caid2',2]]]),
 P('darzahir','Dar-Zahir',2419,951,68,'La marea de arena',[[['bandidoa',8]],[['escorpion',7]],[['escarabajo',6]],[['momia',5],['escarabajo',3]]]),
 P('corsaria','Bahía Corsaria',2488,619,82,'La tripulación hundida',[[['pirata',8]],[['ara2',5],['pirata',3]],[['momia',5]],[['caid2',5]]]),
 P('skarnheim','Skarnheim',1561,1579,105,'El invierno que camina',[[['lobob',8]],[['barbaro',8]],[['yeti',5]],[['golemh',4],['yeti',3]]]),
 P('edrath','Edrath',2379,1273,135,'Fuego sobre la ciudadela',[[['dragoncito',9]],[['demoniete',9]],[['dragon',5]],[['dragon',4],['demonio',2]]]),
 P('skarnheim','Skarnheim',1561,1579,190,'Los que no aceptaron morir',[[['yetip',7]],[['malde',7]],[['liche',6]],[['verdu',5],['venti',3]]]),
 P('edrath','Edrath',2379,1273,260,'Los hornos se vaciaron',[[['magma',8]],[['averno',6]],[['demonio',6]],[['infer',5]]]),
 P('corsaria','Bahía Corsaria',2488,619,370,'La cosecha del rey',[[['dragv',7]],[['segad',6]],[['nada',6]],[['segad',5],['nada',4]]])
];
// lo que gana cada quien al resistir las cuatro oleadas: una parte de su nivel, sin pasarse del nivel del asalto
export const topeAs=(a,n)=>Math.min(n,Math.round(a.nv*1.5+10));
export const CADA=2, DURAA=25*6e4, MINA=30; // horas entre asaltos, cuanto dura, en que minuto empieza
