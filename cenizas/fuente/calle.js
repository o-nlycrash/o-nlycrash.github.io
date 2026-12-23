// La gente de la calle: vecinos que van y vienen, ninos, perros y escenas fijas. Nadie es decorado: todos dicen algo.
import {DICHOS,PERSONAS} from './gentes.js';
const T=[[1,1,1],[1.12,.94,.86],[.86,.98,1.12],[1.1,1.04,.84],[.90,1.08,.92],[1.08,.88,.98],[.82,.86,.94]];
const VEC=[['tendera','Lavandera'],['tabernero','Tonelero'],['banquero','Escribano'],['pescadora','Vendedora'],['herrero','Albañil'],['tendera','Costurera'],['tabernero','Panadero'],['capitan','Mercader'],['pescadora','Florista'],['banquero','Notario']];
const NM=['Alda','Beltrán','Clío','Damián','Elvira','Fausto','Greta','Horacio','Inés','Jacinto','Lucrecia','Matías','Noelia','Orlando','Pía','Quintín','Rosario','Saúl','Teodora','Ulises','Violeta','Zacarías'];
const DI={valdoria:[
 ['El río crece cada luna. Mi abuelo decía que el puente viejo se hundía un dedo por año.','Si vas al norte, solo hay un paso: el puente de los enanos. No hay otro.'],
 ['En el barrio del sur las casas se apoyan unas en otras. Si quitas una, se caen todas.','Aquí nadie cierra la puerta. Total, no hay qué robar.'],
 ['El rey ya no sale del castillo desde que se apagó la torre del faro.','Dicen que por las noches se oye caminar en el salón del trono. Y el rey duerme arriba.'],
 ['El reloj de la plaza lleva detenido un año. Y aun así, da la hora una vez cada noche.','Nadie quiere subir a arreglarlo.'],
 ['¿Buscas trabajo? Pregunta en la taberna. Tobías no, el otro: el del Jabalí Tuerto.','Los que cazan en las Colinas Viejas vuelven cojeando. Los que no vuelven, no cojean.'],
 ['Para ir al desierto hay que tomar un barco. Antes había un puente de tierra... se lo tragó el mar.','El capitán te dice qué puertos toca. No todos los barcos van a todos lados.'],
 ['Me mudé cruzando el río, al barrio bueno. Ahora pago el doble y duermo igual de mal.','¡Cuidado con las flores del rey!'],
 ['El molino muele de noche, cuando nadie lo ve. Yo no pregunto.','El pan salió hoy más negro que de costumbre.'],
 ['Mi hermano se fue a Yelmar en busca de oro. Solo volvió su perro.','Para ir a Yelmar hay que salir desde Bahía Corsaria. Ningún otro capitán se atreve.'],
 ['Los enanos tienen un barco que navega bajo la tierra. Te lo juro.','Sale de Khazgar y llega a Minaferro, donde hay más orcos que piedras.'] ]};
Object.assign(DI,DICHOS);
const NIN=['¡Yo voy a ser caballero! Mi mamá dice que primero coma.','¿Es verdad que en la cripta hay un señor que no se muere?','¡No me agarras, no me agarras!','Mi perro muerde solo a los malos. A ti no te mordió.','Le tiré una piedra al reloj y sonó. ¡No le digas a nadie!'];
export const ESC={valdoria:[
 ['rey',{f:'sacerdote',n:'Rey Aldemar',o:'Rey de Valdoria',x:818,y:935.7,g:'bow',dentro:'cas',ti:[1.15,.86,.78],ga:1.15,e:2.35,alc:3,d:['Acércate, viajero. Pocos llegan hasta aquí sin que los llame.','Mi reino termina en el mar. Lo que hay más allá solo lo conocen los capitanes.','Hubo un tiempo en que se podía ir caminando hasta las pirámides. Una noche la tierra se partió... y desde entonces no amanece.','Si de verdad quieres servirme, hazte fuerte y vuelve con vida. Es lo único que nadie ha hecho.']}],
 ['gr1',{f:'guardia',n:'Isembard',o:'Guardia real',x:815.9,y:929.2,g:'look_around',d:['El salón del trono está abierto a todos. Las armas, guardadas.']}],
 ['gr2',{f:'guardia',n:'Maude',o:'Guardia real',x:820.1,y:929.2,g:'look_around',ti:[.95,1,1.1],d:['El rey recibe a cualquiera. Que conteste es otra cosa.']}],
 ['tab',{f:'tabernero',n:'Gaspar',o:'Tabernero del Jabalí Tuerto',x:732.4,y:907.9,g:'agree',dentro:'tab',alc:3,d:['¡Bienvenido al Jabalí Tuerto! El jabalí es el de la pared. Lo de tuerto fue culpa mía.','Si bajas a las cuevas, vuelve a contarlo. La primera jarra es gratis para los que vuelven.','Ese del rincón lleva tres días sin hablar. Cuando lo haga, no te va a gustar.']}],
 ['ta2',{f:'capitan',n:'El Callado',o:'Forastero',x:726.4,y:905.7,g:'look_around',dentro:'tab',ti:[.6,.62,.75],d:['...','No fueron las cuevas las que se abrieron. Fue algo que empujó desde abajo.']}],
 ['ta3',{f:'banquero',n:'Leandro',o:'Bardo',x:728.1,y:907.2,g:'agree',dentro:'tab',ti:[1.05,.92,1.05],d:['Tengo una canción sobre el rey, pero me piden que no la cante antes de la cena.','Cada ciudad tiene su canción. La de Yelmar ya nadie se la sabe.']}],
 ['pu0',{f:'tendera',n:'Remedios',o:'Verdulera',x:740.9,y:888.5,a:-.9,g:'agree',ti:T[3],d:['¡Zanahorias! ¡Coles! ¡Crecen sin sol, no preguntes cómo!']}],
 ['pu1',{f:'pescadora',n:'Marisa',o:'Pescadera',x:749.6,y:889.2,a:-2.2,g:'look_around',d:['Todo del río. Lo que tiene tres ojos va a mitad de precio.']}],
 ['pu2',{f:'tabernero',n:'Anselmo',o:'Quesero',x:767.3,y:888.6,a:-.9,g:'agree',ti:T[2],d:['Prueba el curado. Lleva ahí desde antes de que se apagara el sol.']}],
 ['pu3',{f:'tendera',n:'Dorotea',o:'Panadera',x:776.3,y:889.6,a:-2.2,g:'agree',ti:T[5],d:['Pan del molino, recién hecho. ¿Que por qué cruje así? Mejor no mires.']}],
 ['ch1',{f:'banquero',n:'Evaristo',o:'Vecino',x:764.2,y:893.9,a:0,g:'agree',ti:T[1],d:['Le digo a Olga que el reloj sonó anoche. Olga dice que estoy loco.']}],
 ['ch2',{f:'tendera',n:'Olga',o:'Vecina',x:765.5,y:893.9,a:3.14,g:'agree',ti:T[4],d:['Está loco. Aunque... yo también lo escuché.']}],
 ['men',{f:'tabernero',n:'Ciro',o:'Mendigo',x:708.6,y:871.9,g:'agree',ti:[.55,.52,.50],d:['Una moneda para el viejo Ciro... Yo también fui aventurero. Bajé una vez. Una.','No vayas a las cuevas sin bendición, muchacho. Yo perdí todo menos la vida, y a veces lo lamento.']}],
 ['sep',{f:'sacerdote',n:'Fulgencio',o:'Sepulturero',x:780,y:956.6,g:'bow',ti:[.6,.66,.6],d:['Los entierro de día. Bueno, a la hora en que antes era de día.','Últimamente cavo el mismo hoyo dos veces. No me pidas que te lo explique.']}],
 ['jar',{f:'tendera',n:'Amapola',o:'Jardinera del rey',x:823,y:966.4,g:'agree',ti:[.85,1.15,.85],d:['Este estanque es lo único de Valdoria que no ha cambiado.','Si te sientas en el banco y no hablas, a veces canta una rana.']}],
 ['pes',{f:'pescadora',n:'Ramona',o:'Pescadora',x:757.9,y:859.8,a:-1,g:'look_around',ti:T[2],d:['Desde el puente pican mejor. Lo que pica es otra historia.']}] ]};
Object.assign(ESC,PERSONAS);
const h1=(a,b)=>{let h=Math.imul(a+7,374761393)^Math.imul(b+13,668265263);h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
// donde va cada quien a esta hora: el paseo es el mismo para todos los que miran
const paseo=(L,t,v)=>{let S=0;const A=[0];for(let i=1;i<L.length;i++){S+=Math.hypot(L[i][0]-L[i-1][0],L[i][1]-L[i-1][1]);A.push(S)} let q=(t*v)%(2*S);const s=q>S?-1:1;if(q>S)q=2*S-q;let i=1;while(i<L.length-1&&A[i]<q)i++;const u=(q-A[i-1])/(A[i]-A[i-1]||1);return{x:L[i-1][0]+(L[i][0]-L[i-1][0])*u,y:L[i-1][1]+(L[i][1]-L[i-1][1])*u,k:s>0?i:i-1,s}};
const REC=new Map(); function recorridos(c,ci){ if(REC.has(ci))return REC.get(ci); const C=(c.ca||[]).filter(l=>l.length>4),R=[]; if(C.length){ const N=Math.round(c.casas/4); for(let i=0;i<N;i++){ const L=C[i%C.length],lado=(h1(i,ci)-.5)*1.5,P=L.map(([x,y],k)=>{const a=L[Math.max(0,k-1)],b=L[Math.min(L.length-1,k+1)],l=Math.hypot(b[0]-a[0],b[1]-a[1])||1;return[x-(b[1]-a[1])/l*lado,y+(b[0]-a[0])/l*lado]}).slice(1,-1); if(P.length<3)continue; const g=i%5===2, q=VEC[(i*3+ci)%VEC.length]; const D=DI[c.k]||DI.valdoria;
   if(i%6===4){const e=h1(i,3)*900,ni=NM[(i*5+ci*3)%NM.length];R.push({id:'n'+i,L:P,v:1.75,e,p:{f:i%4?'tendera':'pescadora',n:ni,o:'Niña',e:1.42,vp:1.75,ti:T[(i+2)%7],d:[NIN[i%NIN.length],NIN[(i+2)%NIN.length]]}});R.push({id:'p'+i,L:P,v:1.75,e:e-1.3,p:{f:'lobo',n:['Canelo','Tizón','Mota','Pulga'][i%4],o:'Perro',e:1.02,vp:1.75,ti:[[1.9,1.35,.85],[.62,.58,.56],[1.9,1.8,1.6]][i%3],d:['¡Guau!']}})}
   else if(g)R.push({id:'r'+i,L:P,v:1.1,e:h1(i,5)*900,p:{f:'guardia',n:['Rogelio','Berta','Conrado','Ylva'][i%4],o:'Ronda de '+c.n,ti:T[(i+ci)%7],d:['Circula. Todo en orden, por ahora.',D[i%D.length][0]]}});
   else R.push({id:'v'+i,L:P,v:1.1,e:h1(i,5)*900,p:{f:q[0],n:NM[(i*7+ci*5)%NM.length],o:q[1],ti:T[(i*2+ci)%7],d:D[i%D.length]}}) } } REC.set(ci,R); return R; }
export function callejeros(c,ci,x,y,X0,movil){ const r=[],t=Date.now()/1000%86400; for(const[id,p]of ESC[c.k]||[]){const px=p.x+(p.r?c.x:0),py=p.y+(p.r?c.y:0),d=Math.hypot(px-x,py-y);if(d<26)r.push([d-6,'s'+ci+id,()=>({a:-1.57,alc:2.1,...({Caballero:{voc:0},CaballeroF:{voc:0},PaladinF:{voc:1},DruidaF:{voc:3}}[p.f]||{}),ti:T[id.charCodeAt(1)%7],...p,x:px+X0,y:py,dentro:p.dentro?ci+p.dentro:0})])}
  for(const q of recorridos(c,ci)){const w=paseo(q.L,t+q.e,q.v),d=Math.hypot(w.x-x,w.y-y);if(d<27)r.push([d,'w'+ci+q.id,()=>({a:-1.57,alc:1.9,g:'idle',...q.p,x:w.x+X0,y:w.y,ruta:q.L.map(([a,b])=>[a+X0,b]),anda:1,k0:w.k,s0:w.s})])} return r.sort((a,b)=>a[0]-b[0]).slice(0,movil?9:14); }
