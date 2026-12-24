// premios diarios y canje de marcas (sin dependencias: tambien lo usa el servidor)
const frasco=(t,L)=>t+(L<20?'':L<100?'G':t==='vida'?L<190?'U':L<320?'S':'R':L<170?'U':L<300?'S':'R');
export const PREM=L=>[[['oro',50+L*25]],[[frasco('vida',L),5]],[[frasco('mana',L),6]],[['oro',100+L*45]],[[frasco('vida',L),8],[frasco('mana',L),8]],[['marca',5]],[['oro',200+L*90],['marca',8],['am_alma',1]]];
export const TROC=[['am_alma',8],['an_cazador',30],['am_cazador',45]], cambioDe=n=>Math.round(20+n*12);
