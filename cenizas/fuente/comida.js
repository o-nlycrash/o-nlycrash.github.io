// Comida, cocina y pesca. Datos puros: los usan el juego y el servidor.
// m: minutos de saciedad, p: precio en la taberna o el almacen (sin p no se vende), nv: nivel
export const COMIDA={calabaza:{m:4},pan:{m:3,p:9},queso:{m:6,p:20},carne:{m:2},boga:{m:2},trucha:{m:4},anguila:{m:5},pezluna:{m:10},
 asado:{m:12,de:[['carne',2]],oro:5},sopam:{m:12,de:[['boga',3]],oro:5},
 guisof:{m:18,nv:15,b:'fz',de:[['carne',4],['queso',1],['pan',1]],oro:60},caldos:{m:18,nv:15,b:'mg',de:[['trucha',3],['calabaza',1]],oro:60},
 empanada:{m:18,nv:20,b:'vl',de:[['carne',2],['anguila',1],['pan',1]],oro:80},potaje:{m:18,nv:25,b:'df',de:[['anguila',2],['carne',2],['calabaza',1]],oro:90},
 banquete:{m:20,nv:40,b:'to',de:[['pezluna',1],['carne',4],['queso',2],['pan',2]],oro:300}};
export const PLATO={fz:['Fuerza','haces 4 % más daño'],mg:['Mente clara','recuperas el doble de maná por la comida'],vl:['Piernas ligeras','corres 6 % más rápido'],df:['Aguante','recibes 4 % menos daño'],to:['Banquete','4 % más daño, 4 % menos daño recibido y 4 % más velocidad']};
export const MINP=30, TOPEH=20; // minutos que dura el efecto de un plato, y lo mas que cabe en la panza
export const PESCA={cana:180,lombriz:3}; // precio de la cana y de cada lombriz
// que pica: en el rio y el lago, en el mar
const PEZ={r:[['boga',.52],['trucha',.38],['anguila',.095],['pezluna',.005]],m:[['boga',.44],['trucha',.20],['anguila',.345],['pezluna',.015]]};
export const pica=(a,r)=>{let s=0;for(const[k,p]of PEZ[a==='m'?'m':'r']){s+=p;if(r<s)return k}return'boga'};
// descanso: segundos de experiencia extra. 8 horas fuera dan 1; tope 3
export const DESC={cada:8,tope:10800,mas:1.5};
