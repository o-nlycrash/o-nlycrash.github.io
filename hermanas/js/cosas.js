/* Diccionario espanol-ingles con dibujos: animales, frutas, objetos, colores, numeros y figuras */
'use strict';
const ANIM=['gato','perro','conejo','unicornio','dino','pato','pollito','rana','vaca','oso','cerdo','leon','elefante','pinguino','oveja'];
const D={gato:['gato','cat'],perro:['perro','dog'],conejo:['conejo','rabbit'],unicornio:['unicornio','unicorn'],dino:['dinosaurio','dinosaur'],pato:['pato','duck'],pollito:['pollito','chick'],rana:['rana','frog'],vaca:['vaca','cow'],oso:['oso','bear'],cerdo:['cerdito','pig'],leon:['león','lion'],elefante:['elefante','elephant'],pinguino:['pingüino','penguin'],oveja:['oveja','sheep'],
 pez:['pez','fish'],mariposa:['mariposa','butterfly'],abeja:['abeja','bee'],caracol:['caracol','snail'],tortuga:['tortuga','turtle'],
 manzana:['manzana','apple'],platano:['plátano','banana'],uva:['uvas','grapes'],naranja:['naranja','orange'],fresa:['fresa','strawberry'],sandia:['sandía','watermelon'],zanahoria:['zanahoria','carrot'],
 huevo:['huevo','egg'],helado:['helado','ice cream'],pastel:['pastelito','cupcake'],pizza:['pizza','pizza'],galleta:['galleta','cookie'],
 sol:['sol','sun'],luna:['luna','moon'],estrella:['estrella','star'],nube:['nube','cloud'],flor:['flor','flower'],arbol:['árbol','tree'],isla:['isla','island'],
 casa:['casa','house'],carro:['carro','car'],tren:['tren','train'],barco:['barco','boat'],avion:['avión','plane'],globo:['globo','balloon'],pelota:['pelota','ball'],
 llave:['llave','key'],zapato:['zapato','shoe'],sombrero:['sombrero','hat'],paraguas:['paraguas','umbrella'],libro:['libro','book'],reloj:['reloj','clock'],lapiz:['lápiz','pencil'],corona:['corona','crown'],corazon:['corazón','heart']};
const GR={animales:[...ANIM,'pez','mariposa','abeja','caracol','tortuga'],comida:['manzana','platano','uva','naranja','fresa','sandia','zanahoria','huevo','helado','pastel','pizza','galleta'],viajes:['carro','tren','barco','avion'],cielo:['sol','luna','estrella','nube'],cosas:['llave','zapato','sombrero','paraguas','libro','reloj','lapiz','corona','pelota','globo','casa','arbol','flor']};
const NUM=[['cero','zero'],['uno','one'],['dos','two'],['tres','three'],['cuatro','four'],['cinco','five'],['seis','six'],['siete','seven'],['ocho','eight'],['nueve','nine'],['diez','ten']];
const COLS=[['rojo','red','#f0403f'],['azul','blue','#3b82f0'],['amarillo','yellow','#ffd21f'],['verde','green','#3fb950'],['morado','purple','#8f56e8'],['naranja','orange','#ff8c22'],['rosa','pink','#ff7ab5'],['café','brown','#8a5634']];
const FIG={circulo:['círculo','circle','#f0567a'],cuadrado:['cuadrado','square','#4f9bf5'],triangulo:['triángulo','triangle','#ffb02e'],estrella:['estrella','star','#ffd23e'],corazon:['corazón','heart','#ff5fa2'],rombo:['rombo','diamond','#8d6bf0'],ovalo:['óvalo','oval','#3fc1c9'],rectangulo:['rectángulo','rectangle','#5cc46a']};
/* #n numero, @n color, %x figura, o palabra */
const nom=k=>k[0]==='#'?NUM[+k.slice(1)]:k[0]==='@'?COLS[+k.slice(1)]:k[0]==='%'?FIG[k.slice(1)]:D[k];
function dado(l,n,sin_=[]){return l.filter(k=>!sin_.includes(k)).map(k=>[Math.random(),k]).sort((a,b)=>a[0]-b[0]).slice(0,n).map(a=>a[1])}
const FU=z=>`900 ${z}px ui-rounded,"Arial Rounded MT Bold","Baloo 2",system-ui,sans-serif`;
function letrero(t,x,y,z,c,b){g.font=FU(z);g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(b){g.lineWidth=z*.24;g.strokeStyle=b;g.strokeText(t,x,y)}g.fillStyle=c;g.fillText(t,x,y);g.textBaseline='alphabetic'}
const PAR=new Map();
function parrafo(t,x,y,w,h,z,c){const n=t+'|'+(w|0)+'|'+(h|0)+'|'+z;let q=PAR.get(n);if(!q){for(;;z-=2){g.font=FU(z);const L=[];let l='';for(const p of t.split(' ')){const o=l?l+' '+p:p;if(l&&g.measureText(o).width>w){L.push(l);l=p}else l=o}L.push(l);if(L.length*z*1.22<=h&&L.every(o=>g.measureText(o).width<=w)||z<=17){q=[L,z];break}}if(PAR.size>200)PAR.clear();PAR.set(n,q)}q[0].forEach((o,i)=>letrero(o,x,y+(i-(q[0].length-1)/2)*q[1]*1.22,q[1],c))}
function figura(f,x,y,r,c){if(f==='circulo')bola(x,y,r*.86,r*.86,c);if(f==='cuadrado')rr(x-r*.78,y-r*.78,r*1.56,r*1.56,r*.14,c);if(f==='rectangulo')rr(x-r,y-r*.56,r*2,r*1.12,r*.14,c);if(f==='ovalo')bola(x,y,r,r*.62,c);
 if(f==='triangulo'){g.strokeStyle=c;g.lineWidth=r*.2;g.lineJoin='round';g.fillStyle=c;g.beginPath();g.moveTo(x,y-r*.78);g.lineTo(x+r*.86,y+r*.66);g.lineTo(x-r*.86,y+r*.66);g.closePath();g.fill();g.stroke()}
 if(f==='rombo'){g.strokeStyle=c;g.lineWidth=r*.16;g.lineJoin='round';g.fillStyle=c;g.beginPath();g.moveTo(x,y-r*.92);g.lineTo(x+r*.7,y);g.lineTo(x,y+r*.92);g.lineTo(x-r*.7,y);g.closePath();g.fill();g.stroke()}
 if(f==='estrella')estrella(x,y,r,c);if(f==='corazon')corazon(x,y+r*.08,r*.86,c)}
/* animales nuevos para carita() */
const _car=carita;carita=function(k,x,y,r){const C={oso:'#b57a4a',cerdo:'#ffadc4',leon:'#ffc04a',elefante:'#a9bcd8',pinguino:'#3f4a78',oveja:'#fff'};if(!C[k])return _car(k,x,y,r);const c=C[k];
 g.save();g.translate(x,y);g.scale(r/40,r/40);
 if(k==='oso')for(const q of[-1,1]){bola(q*28,-26,13,13,c);el(q*28,-25,7,7,'#e8bd91')}
 if(k==='cerdo')for(const q of[-1,1])via('#ff8fb0',q*12,-28,q*34,-44,q*35,-14);
 if(k==='leon'){for(let i=0;i<14;i++){const a=i*TAU/14;bola(cos(a)*36,sin(a)*34,13,13,'#d9772b')}for(const q of[-1,1])el(q*25,-26,8,8,c)}
 if(k==='elefante')for(const q of[-1,1]){bola(q*38,-4,20,25,c);el(q*39,-3,12,16,'#ffc0d2')}
 if(k==='oveja')for(let i=0;i<12;i++){const a=i*TAU/12;bola(cos(a)*34,sin(a)*31,13,13,'#f6f1ff')}
 if(k==='oveja'){for(const q of[-1,1])el(q*33,-2,11,7,'#e9c6b4',q*.5);bola(0,4,29,27,'#ffe4d3');bola(0,-26,17,12,'#f6f1ff')}else bola(0,0,k==='leon'?32:39,k==='leon'?30:35,c);
 if(k==='pinguino'){el(-11,2,16,20,'#fff');el(11,2,16,20,'#fff');el(0,14,20,15,'#fff')}
 if(k==='oso')el(0,13,17,13,'#f0d0ab');if(k==='leon')el(0,12,14,10,'#fff0cf');if(k==='cerdo')el(0,10,13,9,'#ff8fb0');
 ojo(-13,-4,7.2);ojo(13,-4,7.2);el(-25,9,6,4,'rgba(255,90,130,.4)');el(25,9,6,4,'rgba(255,90,130,.4)');
 if(k==='cerdo'){el(-5,10,2.6,4,'#c8516f');el(5,10,2.6,4,'#c8516f');linea('#a83f5c',2.5,-7,22,'q',0,27,7,22)}
 else if(k==='elefante'){linea(osc(c,.08),14,0,9,'q',0,30,12,35);linea(osc(c,.25),2,-6,17,6,17);linea(osc(c,.25),2,-5,24,7,23)}
 else if(k==='pinguino')via('#ff9d2e',-9,7,'q',0,1,9,7,'q',0,19,-9,7);
 else{el(0,8,5.5,4,k==='oveja'?'#d98a92':'#4a2c3f');linea('#7d3450',2.6,-7,14,'q',-3,19,0,14,'q',3,19,7,14)}g.restore()};
function cosa(k,x,y,r){if(k[0]==='#'){const n=+k.slice(1);letrero(String(n),x,y-(n?r*.22:0),r*1.5,['#8a7ab8','#f0567a','#3b82f0','#e8901f','#3fa65a','#8d6bf0','#f0508f','#1f9fb0','#d9702a','#6a48c8','#d93f5f'][n]);const pf=Math.min(5,n);for(let i=0;i<n;i++)el(x+(i%5-(Math.min(5,n-(i/5|0)*5)-1)/2)*r*.36,y+r*.78+(i/5|0)*r*.3,r*.12,r*.12,'#8a7ab8');return}
 if(k[0]==='@'){const c=COLS[+k.slice(1)][2];bola(x,y,r*.62,r*.58,c);for(let i=0;i<9;i++){const a=i*TAU/9;el(x+cos(a)*r*(.6+i%3*.1),y+sin(a)*r*(.56+i%3*.1),r*(.16+i%2*.08),r*(.16+i%2*.08),c)}el(x-r*.24,y-r*.26,r*.16,r*.1,'#ffffffbb',-.6);return}
 if(k[0]==='%')return figura(k.slice(1),x,y,r*.9,FIG[k.slice(1)][2]);
 if(ANIM.includes(k))return carita(k,x,y+r*.08,r*.86);
 if(k==='estrella')return estrella(x,y,r*.95,'#ffd23e');if(k==='corazon')return corazon(x,y,r*.85,'#ff4f7f');if(k==='flor'){linea('#4fae5b',r*.13,x,y,x,y+r*.95);el(x+r*.25,y+r*.65,r*.25,r*.11,'#4fae5b',-.5);return flor(x,y-r*.2,r*.85,'#ff7eb6')}
 g.save();g.translate(x,y);g.scale(r/40,r/40);
 switch(k){
 case'manzana':bola(-11,5,23,28,'#ee3d44');bola(11,5,23,28,'#ee3d44');el(0,4,16,24,'#ee3d44');linea('#7a4a2c',5,0,-18,'q',1,-30,6,-35);el(16,-28,12,6,'#5cba4f',-.4);el(-17,-6,5,9,'#ffffff99',.4);break;
 case'platano':via(gv(-34,34,'#ffe34d','#ffc51f'),-24,-30,'q',-36,22,16,31,'q',30,32,34,24,'q',-2,16,-12,-32);el(-18,-32,7,5,'#7a5a2c');el(31,27,4,5,'#7a5a2c');linea('#e0a41a',2.5,-20,-20,'q',-18,16,22,27);break;
 case'uva':linea('#7a5a2c',5,0,-24,3,-38);el(14,-30,13,8,'#5cba4f',-.3);[[-20,-14],[0,-16],[20,-14],[-11,3],[11,3],[0,20]].forEach(a=>bola(a[0],a[1],12.5,12.5,'#8d4fd6'));break;
 case'naranja':bola(0,4,33,32,'#ff9626');el(10,-29,13,7,'#5cba4f',-.3);el(0,-26,4,3,'#7a5a2c');for(const a of[[-10,10],[8,16],[14,0],[-4,24]])el(a[0],a[1],1.8,1.8,'#d9730f');break;
 case'fresa':via(gv(-20,38,'#ff5264','#e02845'),-30,-12,'c',-32,18,-8,38,0,38,'c',8,38,32,18,30,-12,'q',0,-30,-30,-12);for(const a of[[-14,-4],[4,-2],[18,-2],[-6,11],[11,12],[1,25]])el(a[0],a[1],2.2,3.4,'#ffe27a');for(let i=-2;i<3;i++)el(i*9,-19,5,11,'#4fae5b',i*.45);linea('#4fae5b',4,0,-24,2,-35);break;
 case'sandia':via('#3da654',-38,-12,'c',-36,46,36,46,38,-12);via('#dff5c5',-33,-12,'c',-30,38,30,38,33,-12);via('#ff5668',-29,-12,'c',-26,32,26,32,29,-12);for(const a of[[-14,-1],[0,5],[14,-1],[-6,14],[8,14]])el(a[0],a[1],2.2,3.6,'#3a2230');break;
 case'zanahoria':for(const q of[-1,0,1])linea('#4fae5b',6,0,-14,q*12,-36);via(gv(-16,38,'#ff9a3c','#f27a1c'),-15,-14,'q',0,-24,15,-14,'q',12,18,0,39,'q',-12,18,-15,-14);linea('#d9640f',2.5,-9,-2,-1,-1);linea('#d9640f',2.5,9,8,2,9);break;
 case'huevo':bola(0,3,26,33,'#fff1dc');for(const a of[[-9,-10,'#ff9cc6'],[10,-3,'#8fd0ff'],[-6,14,'#ffd34d'],[11,18,'#b18cff']])el(a[0],a[1],5,5,a[2]);break;
 case'helado':via('#e0a055',-17,4,17,4,0,39);linea('#c27f35',2,-9,6,5,24);linea('#c27f35',2,9,6,-5,24);bola(-11,-6,15,14,'#ff9cc6');bola(11,-6,15,14,'#8fe0c8');bola(0,-21,15,15,'#fff0b8');el(0,-36,5,5,'#ee3d44');break;
 case'pastel':via('#6fb8f0',-24,6,24,6,17,37,-17,37);for(let i=-1;i<2;i++)linea('#4b97d6',3,i*12,9,i*9,34);bola(0,1,28,13,'#ff9cc6');bola(0,-12,21,12,'#ffb3d3');bola(0,-24,13,10,'#ffcfe3');el(0,-35,5.5,5.5,'#ee3d44');for(const a of[[-14,-2,'#fff'],[9,2,'#ffe066'],[3,-13,'#8d6bf0'],[-7,-16,'#ffe066']])el(a[0],a[1],2.5,2.5,a[2]);break;
 case'pizza':via('#e8a552',-32,-24,'q',0,-40,32,-24,'q',34,-14,28,-14,'q',0,-28,-28,-14,'q',-36,-14,-32,-24);via(gv(-22,38,'#ffd85a','#ffc02e'),-28,-15,'q',0,-28,28,-15,0,38);for(const a of[[-9,-8],[11,-7],[1,10]])el(a[0],a[1],6.5,6.5,'#d9403a');el(1,-17,4,2.5,'#4fae5b');el(-2,24,2.6,2.6,'#4fae5b');break;
 case'galleta':herr('galleta',0,0,1.08);break;
 case'sol':for(let i=0;i<10;i++){const a=i*TAU/10;via('#ffc21f',cos(a-.2)*26,sin(a-.2)*26,cos(a)*40,sin(a)*40,cos(a+.2)*26,sin(a+.2)*26)}bola(0,0,25,25,'#ffd83e');ojo(-8,-2,4);ojo(8,-2,4);linea('#b5492a',2.5,-6,8,'q',0,13,6,8);break;
 case'luna':via(gv(-36,36,'#fff0a8','#ffd24a'),10,-36,'c',-44,-32,-44,34,12,36,'c',-14,20,-16,-18,10,-36);ojo(-15,-4,3.6,{cierra:1});linea('#c98a1f',2.5,-14,10,'q',-9,13,-6,9);break;
 case'nube':g.scale(.58,.58);nube(0,4,1,'#cfe3fa');nube(0,0,.94,'#fff');ojo(-12,2,5);ojo(12,2,5);linea('#8a6a9a',3,-5,11,'q',0,16,5,11);break;
 case'arbol':rr(-6,8,12,31,4,'#9a6a45');bola(-14,-4,18,17,'#5fc26d');bola(14,-4,18,17,'#5fc26d');bola(0,-19,20,19,'#72d07c');for(const a of[[-14,-6],[5,-22],[14,0]])el(a[0],a[1],4,4,'#ff5b5b');break;
 case'isla':el(0,26,38,12,'#5cc0ee');el(0,20,29,10,'#ffe0a0');linea('#a9744a',6,-2,18,'q',-6,0,3,-16);for(const a of[-2.7,-2,-1.1,-.4])el(3+cos(a)*13,-16+sin(a)*8,14,5,'#4fae5b',a);break;
 case'casa':rr(-24,-6,48,42,4,'#ffe3b8');via('#ee5a5a',-34,-4,0,-37,34,-4);rr(-7,12,14,24,3,'#8d6bf0');rr(-19,3,10,10,2,'#8fd8ff');rr(9,3,10,10,2,'#8fd8ff');break;
 case'carro':via('#5a9bf0',-20,-4,'q',-14,-24,-2,-24,8,-24,'q',18,-24,24,-4);rr(-37,-6,74,22,10,gv(-6,16,'#ff6a6a','#e63f4a'));rr(-13,-18,14,13,3,'#d8f1ff');rr(4,-18,12,13,3,'#d8f1ff');for(const q of[-1,1]){el(q*20,17,10,10,'#3a3352');el(q*20,17,4.5,4.5,'#d8d2ee')}el(33,3,3.5,4,'#ffe27a');break;
 case'tren':rr(-34,-28,30,44,4,'#4f9bf5');rr(-28,-21,18,16,3,'#d8f1ff');rr(-6,-8,38,24,8,'#ee4a55');rr(12,-26,11,20,3,'#ffd23e');el(17,-33,8,5,'#ffffffcc');for(const a of[-22,2,22])el(a,19,9,9,'#3a3352'),el(a,19,4,4,'#ffd23e');break;
 case'barco':via(gv(8,32,'#ee5a5a','#c93f55'),-34,8,34,8,'q',26,32,14,32,-14,32,'q',-26,32,-34,8);linea('#8a5634',4,0,8,0,-36);via('#fff6d8',4,-34,30,2,4,2);via('#8fd0ff',-4,-26,-24,2,-4,2);linea('#5cc0ee',4,-37,35,'q',-28,29,-19,35,'q',-9,41,0,35,'q',10,29,19,35,'q',28,41,37,35);break;
 case'avion':via('#3b82f0',-24,0,-38,-22,-27,-22,-8,-2);via('#8fc0ff',-4,-6,2,-30,11,-30,14,-6);bola(0,0,36,12,'#e6effc');via('#3b82f0',-8,4,-14,29,-4,29,16,4);for(let i=0;i<4;i++)el(-10+i*9,-2,3,3,'#4f9bf5');break;
 case'globo':linea('#a08ac8',2,0,20,'q',7,30,0,39);bola(0,-9,24,29,'#ff5a7a');via('#d93f5f',-5,24,5,24,0,18);el(-9,-20,5,8,'#ffffffaa',.4);break;
 case'pelota':bola(0,0,34,34,'#fff');via('#ee4a55',0,-34,'q',-34,-28,-34,0,'q',-14,-6,0,-34);via('#4f9bf5',0,-34,'q',34,-28,34,0,'q',14,-6,0,-34);via('#ffd23e',0,34,'q',-24,32,-32,10,'q',-8,6,0,34);via('#5cc46a',0,34,'q',24,32,32,10,'q',8,6,0,34);el(0,-1,7,7,'#fff');break;
 case'llave':g.rotate(-.7);linea('#f2b01e',8,-6,0,32,0);linea('#f2b01e',7,20,0,20,12);linea('#f2b01e',7,31,0,31,14);g.strokeStyle='#f2b01e';g.lineWidth=9;g.beginPath();g.arc(-20,0,12,0,TAU);g.stroke();break;
 case'zapato':via(gv(-18,20,'#ff7ab5','#e8488a'),-32,-18,'q',-22,-10,-10,-16,'q',0,4,24,4,'q',37,6,36,18,-32,18);rr(-34,16,71,9,4,'#fff');for(let i=0;i<3;i++)linea('#fff',3.5,-8+i*8,-9+i*4,-2+i*8,-14+i*5);break;
 case'sombrero':el(0,20,38,9,'#c98a3f');via(gv(-26,20,'#f0bf6a','#d99a45'),-21,20,'q',-20,-27,0,-27,'q',20,-27,21,20);via('#ee4a55',-21,17,-20,7,'q',0,13,20,7,21,17,'q',0,24,-21,17);break;
 case'paraguas':linea('#8a5634',4,0,-6,0,28,'q',0,37,9,35);const pc=['#ff5a7a','#ffd23e','#4f9bf5','#5cc46a'];for(let i=0;i<4;i++)via(pc[i],0,-32,'q',-40+i*24,-28,-36+i*18,2,'q',-27+i*18,-6,-18+i*18,2,'q',-20+i*20,-26,0,-32);el(0,-33,3,4,'#8a5634');break;
 case'libro':via('#8d6bf0',-36,-22,0,-15,36,-22,36,25,0,32,-36,25);via('#fff',-31,-26,'q',-12,-28,0,-18,0,26,'q',-12,17,-31,19);via('#f3efff',31,-26,'q',12,-28,0,-18,0,26,'q',12,17,31,19);for(let i=0;i<3;i++){linea('#c9bdf0',2.5,-25,-15+i*10,-7,-11+i*10);linea('#c9bdf0',2.5,25,-15+i*10,7,-11+i*10)}break;
 case'reloj':for(const q of[-1,1]){el(q*19,-29,10,8,'#ffb02e',q*.6);linea('#8a5634',5,q*18,28,q*23,35)}bola(0,0,32,32,'#ee5a7a');el(0,0,25,25,'#fff');linea('#3a3352',4,0,0,0,-16);linea('#3a3352',4,0,0,11,6);for(let i=0;i<4;i++)el(cos(i*TAU/4)*20,sin(i*TAU/4)*20,2,2,'#8a7ab8');break;
 case'lapiz':g.rotate(.7);rr(-9,-26,18,46,1,'#ffd23e');rr(-3,-26,6,46,0,'#ffe78a');rr(-9,-36,18,10,4,'#ff8fb5');rr(-9,-28,18,5,0,'#b8c4d8');via('#ffe3b8',-9,20,9,20,0,38);via('#3a3352',-3.5,31,3.5,31,0,38);break;
 case'corona':corona(0,14,.98);break;
 case'mariposa':mariposa(0,0,1.5,'#ff8ac0',1.3);break;
 case'pez':via('#ff7a3d',18,0,38,-19,34,0,38,19);bola(-4,0,28,20,'#ff9d3d');via('#ff7a3d',-8,-17,'q',4,-33,14,-14);el(4,3,5,14,'#fff',.1);el(-9,8,7,4,'#ff7a3d',.4);ojo(-18,-4,5.5);linea('#a8431f',2.5,-28,6,'q',-24,10,-20,7);break;
 case'abeja':el(-3,-22,11,16,'#d8f1ffdd',-.5);el(13,-22,11,16,'#d8f1ffdd',.4);bola(4,4,29,21,'#ffd23e');rr(1,-16,8,40,4,'#4a3a4a');rr(16,-13,7,34,4,'#4a3a4a');ojo(-13,0,5.5);linea('#4a3a4a',2.5,-14,-14,'q',-18,-26,-25,-26);linea('#7d3450',2.5,-19,9,'q',-15,13,-11,10);break;
 case'caracol':via('#f2cf9a',-34,30,'q',-38,-2,-25,-4,'q',-14,-2,-14,20,36,22,'q',38,31,28,31);linea('#f2cf9a',4,-29,-4,-33,-20);linea('#f2cf9a',4,-22,-4,-19,-20);el(-33,-21,4,4,'#4a2c3f');el(-19,-21,4,4,'#4a2c3f');bola(9,1,24,23,'#d9739a');g.strokeStyle='#ffc2da';g.lineWidth=4.5;g.beginPath();for(let i=0;i<34;i++){const a=i*.42;g.lineTo(9+cos(a)*(2+i*.52),1+sin(a)*(2+i*.52))}g.stroke();linea('#a83f5c',2.5,-30,10,'q',-27,14,-23,11);break;
 case'tortuga':for(const q of[-15,17])el(q,24,8,9,'#8fd07a');bola(-31,4,11,11,'#8fd07a');el(33,20,7,4,'#8fd07a',.3);via(gv(-26,22,'#4fae6a','#2f8a55'),-24,21,'c',-24,-36,34,-36,34,21);for(const a of[[5,-9],[-9,7],[19,7]])el(a[0],a[1],7.5,6.5,'#8fe08a');rr(-26,17,62,7,3,'#ffe3a0');ojo(-34,1,4);linea('#3c7d2a',2.2,-39,9,'q',-35,12,-31,10);break;
 }g.restore()}
/* silueta oscura de un dibujo */
const SIL={};function silueta(k,x,y,r){let s=SIL[k];if(!s){s=SIL[k]=document.createElement('canvas');s.width=s.height=300;const v=g;try{g=s.getContext('2d');cosa(k,150,150,115);g.globalCompositeOperation='source-in';g.fillStyle='#4a3a7a';g.fillRect(0,0,300,300)}finally{g=v}}g.drawImage(s,x-r*1.304,y-r*1.304,r*2.608,r*2.608)}
/* cada dibujito se pinta una vez y luego se reusa como imagen */
const GUA=new Map(),_cosa=cosa,_carN=carita;
function guardado(fn,k,x,y,r,pre){const q=r*DP*S*1.15,t=q<34?32:q<68?64:q<136?128:256,n=pre+k+t;let c=GUA.get(n);if(!c){if(GUA.size>420)GUA.clear();c=document.createElement('canvas');c.width=c.height=Math.ceil(t*3.2);const v=g;try{g=c.getContext('2d');fn(k,t*1.6,t*1.6,t)}finally{g=v}GUA.set(n,c)}const z=r*1.6;g.drawImage(c,x-z,y-z,z*2,z*2)}
cosa=function(k,x,y,r){if(r>0)guardado(_cosa,k,x,y,r,'c')};
carita=function(k,x,y,r){if(r>0)guardado(_carN,k,x,y,r,'k')};
