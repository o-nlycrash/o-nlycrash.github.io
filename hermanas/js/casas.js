/* Casas que nunca salen iguales: el juego inventa colores, pisos, techo, torre, porche y jardin. Cajas [cubo, x,y,z, ancho,alto,fondo]; el frente es la z mas grande */
'use strict';
const HECH=(()=>{try{return JSON.parse(localStorage.getItem('h_hechas')||'{}')||{}}catch(e){return{}}})(),anotaH=k=>{HECH[k]=(HECH[k]||0)+1;try{localStorage.setItem('h_hechas',JSON.stringify(HECH))}catch(e){}};
function casaNueva(n,gr){
 const R=(()=>{let s=n*7919+(Math.random()*1e6|0)+13;return()=>(s=(s*16807)%2147483647)/2147483647})(),el_=a=>a[R()*a.length|0],si=p=>R()<p;for(let i=0;i<4;i++)R();
 const PA=[['rosa','morado','blanco'],['azul','rojo','blanco'],['amarillo','azul','blanco'],['blanco','teja','madera'],['morado','rosa','amarillo'],['ladrillo','choco','blanco'],['verde','amarillo','madera'],['madera','verde','tronco'],['azucar','choco','rosa'],['castillo','morado','oro'],['rojo','blanco','madera'],['nieve','azul','morado']],[p1,te,ad]=PA[n%PA.length],p2=si(.35)?ad:p1;
 const w=gr?el_([13,15]):el_([7,9,9,11]),d=gr?9:el_([6,7,8]),pi=gr?el_([2,3]):[1,2,1,3,2,2][n%6],L=[],b=(...a)=>L.push(a),tor=gr||n%4===2,x0=tor?4:2,z0=1,z1=z0+d-1,cx=x0+(w>>1),H=pi*4,dos=gr?1:0;
 for(let k=0;k<pi;k++){const y=k*4;b(k%2?p2:p1,x0,y,z0,w,4,d);b(null,x0+1,y+(k?1:0),z0+1,w-2,k?3:4,d-2);if(k)b('madera',x0+1,y,z0+1,w-2,1,d-2);
  /* ventanas del frente y de los lados */
  const vs=w>=11?[1,w-3]:[1,w-2-(w>7?1:0)],vw=w>7?2:1;for(const v of vs)b('vidrio',x0+v,y+1,z1,vw,2,1);if(w>=13)for(const v of[4,w-6])b('vidrio',x0+v,y+1,z1,2,2,1);if(k)b('vidrio',cx-1,y+1,z1,3,2,1);for(const x of[x0,x0+w-1])b('vidrio',x,y+1,z0+2,1,2,Math.max(1,d-4))}
 /* escalera a cada piso, un lado y luego el otro */
 for(let k=0;k<pi-1;k++){const y=k*4;for(let i=0;i<4;i++){const x=k%2?x0+w-2-i:x0+1+i;b(null,x,y+4,z0+1,1,1,1);b('madera',x,y+(k?1:0),z0+1,1,Math.max(1,i+1-(k?1:0)),1);if(i===3)b('madera',x,y+4,z0+1,1,1,1)}}
 /* esquinas y franja */
 if(si(.6))for(const[x,z]of[[x0,z0],[x0+w-1,z0],[x0,z1],[x0+w-1,z1]])b(ad,x,0,z,1,H,1);if(pi>1&&si(.5))b(ad,x0,3,z1,w,1,1);
 /* puerta */
 b(ad,cx-1-dos,0,z1,3+dos*2,3,1);b(null,cx-dos,0,z1,1+dos*2,2,1);if(!dos)b('puerta',cx,0,z1,1,1,1);
 /* techo: a dos aguas de lado, de frente, piramide o terraza */
 const t=(n*3+(n>>2))%4;
 if(t===0)for(let i=0;i*2<d+2;i++)b(te,x0-1,H+i,z0-1+i,w+2,1,d+2-i*2);
 else if(t===1&&w<12){for(let i=0;i*2<w+2;i++){b(te,x0-1+i,H+i,z0-1,w+2-i*2,1,d+2);if(w-i*2>0){b(p1,x0+i,H+i,z1,w-i*2,1,1);b(null,x0-1+i+1,H+i,z1+1,w-i*2,1,1)}}b('vidrio',cx,H+1,z1,1,1,1)}
 else if(t===3){b(ad,x0-1,H,z0-1,w+2,1,d+2);b('pasto',x0,H,z0,w,1,d);for(let i=0;i<w+2;i+=2)for(const z of[z0-1,z1+1])b(te,x0-1+i,H+1,z,1,1,1);for(let i=2;i<d+1;i+=2)for(const x of[x0-1,x0+w])b(te,x,H+1,z0-1+i,1,1,1);b('florr',x0+1,H+1,z1-1,1,1,1);b('flora',x0+w-2,H+1,z1-1,1,1,1);b('tronco',cx,H+1,z0+2,1,1,1);b('hojasr',cx-1,H+2,z0+1,3,2,3)}
 else for(let i=0;i*2<Math.min(w,d)+2;i++)b(te,x0-1+i,H+i,z0-1+i,w+2-i*2,1,d+2-i*2);
 if(t!==3&&si(.55))b('ladrillo',x0+w-3,H,z0+1,1,4,1);
 if(t===2&&si(.6)){const h=H+(Math.min(w,d)+2>>1);b('oro',cx,h+(Math.min(w,d)%2?1:0)-1,z0+(d>>1),1,2,1)}
 /* corazon arriba de la puerta */
 if(pi>1&&si(.4)&&!gr){b(p2,cx-1,5,z1,3,2,1);b(p1==='rosa'?'rojo':'rosa',cx-1,6,z1,1,1,1);b(p1==='rosa'?'rojo':'rosa',cx+1,6,z1,1,1,1);b(p1==='rosa'?'rojo':'rosa',cx,5,z1,1,1,1)}
 /* torre a los lados */
 if(tor){const h=Math.min(H+3,13),T_=x=>{b(p2===p1?ad:p2,x,0,z1-3,4,h,4);b(null,x+1,0,z1-2,2,h-1,2);b('vidrio',x+1,2,z1,2,2,1);if(h>8)b('vidrio',x+1,h-4,z1,2,2,1);b(te,x-0,h,z1-3,4,1,4);b(te,x+1,h+1,z1-2,2,2,2);b('oro',x+1,h+3,z1-2,1,1,1)};T_(0);if(gr)T_(x0+w)}
 /* porche, balcon y jardin */
 const zf=z1+1,xt=x0+w+(tor&&gr?4:0);
 if(n%3===0&&t!==1){b(ad,cx-2-dos,0,zf+1,1,3,1);b(ad,cx+2+dos,0,zf+1,1,3,1);b(te,cx-2-dos,3,zf,5+dos*2,1,2)}else if(pi>1){b(ad,cx-2,3,zf,5,1,1);b('cerca',cx-2,4,zf,5,1,1);b(null,cx,5,z1,1,2,1)}
 const j=zf+3;for(let x=0;x<xt;x++){if(abs(x-cx)<=1+dos){continue}if(n%2===0)b('cerca',x,0,j,1,1,1);if(x%2)b(x%4===1?'florr':'flora',x,0,j-1,1,1,1)}b('lampara',cx-2-dos,0,j,1,1,1);b('lampara',cx+2+dos,0,j,1,1,1);
 if(n%3===1){b('blanco',xt+1,0,z0+1,6,1,d-1);b('agua',xt+2,0,z0+2,4,1,d-3);b('trampolin',xt+3,0,z1+1,1,1,1)}else if(si(.7)){b('tronco',xt+2,0,z0+3,1,3,1);const h=el_(['hojas','hojasr']);b(h,xt+1,3,z0+2,3,2,3);b(h,xt+2,5,z0+3,1,1,1)}
 /* muebles */
 b('cama',x0+w-2,pi>1?5:0,z0+(pi>2?2:1),1,1,1);b('mesa',x0+w-2,0,z1-2,1,1,1);b('silla',x0+w-3,0,z1-2,1,1,1);b('alfombra',cx,0,z0+(d>>1),1,1,1);b('lampara',x0+1,0,z1-1,1,1,1);
 return L}
/* lo que ya se hizo antes sale de otro color */
function otroColor(L,n){const f={};for(const[c,,,,a,h,d]of L){if(c!==null&&c!==14)f[c]=(f[c]||0)+a*h*d}const m=Object.keys(f).sort((a,b)=>f[b]-f[a])[0],num=L.some(q=>typeof q[0]==='number'),V=num?[0,1,2,3,4,5]:['rosa','azul','amarillo','morado','verde','blanco'],q=V.filter(c=>String(c)!==m&&!(c in f)),k=(q.length?q:V.filter(c=>String(c)!==m));const c=k[(n-1)%k.length];return n%(k.length+1)===0?L:L.map(a=>String(a[0])===m?[c,...a.slice(1)]:a)}
