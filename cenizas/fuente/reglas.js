// Reglas del combate, sin graficos: vocaciones, experiencia, habilidades, formulas y guardado.
const rnd=(a,b)=>a+Math.random()*(b-a), ent=(a,b)=>Math.floor(rnd(a,b+1));
export const VOC=[
 {n:'Caballero',arma:'Espada',vida:170,vn:15,mana:55,mn:5,rv:1.2,rm:.7,atk:20,arm:8,esc:1,alc:1.35,b:{arma:1.1,escudo:1.1,magia:3}},
 {n:'Paladín',arma:'Ballesta',vida:150,vn:10,mana:60,mn:15,rv:1,rm:1.4,atk:24,arm:6,esc:0,alc:5.6,dist:1,b:{arma:1.1,escudo:1.1,magia:1.4}},
 {n:'Mago',arma:'Bastón',vida:125,vn:5,mana:75,mn:30,rv:.6,rm:2,arm:4,esc:0,alc:5.2,vara:[8,18],b:{arma:2,escudo:1.5,magia:1.1}},
 {n:'Druida',arma:'Bastón',vida:130,vn:5,mana:75,mn:30,rv:.7,rm:2,arm:4,esc:0,alc:5.2,vara:[7,16],b:{arma:1.8,escudo:1.5,magia:1.1}}];
// a,b: daño minimo y maximo segun nivel, habilidad del arma + ataque, y magia
const L5=h=>h.n/5, fis=(p,q)=>(h,V)=>[L5(h)+(h.arma[0]+V.atk)*p,L5(h)+(h.arma[0]+V.atk)*q], mag=(x,y,z,w)=>h=>[L5(h)+h.magia[0]*x+y,L5(h)+h.magia[0]*z+w];
export const HECH=[
 [{id:'golpe',n:'Golpe brutal',mana:15,niv:1,cd:4,alc:1.45,t:'uno',f:fis(.55,1.15)},{id:'giro',n:'Giro de acero',mana:25,niv:2,cd:5,rad:2.1,t:'yo',f:fis(.4,.95)},{id:'cura',n:'Cerrar heridas',mana:20,niv:1,cd:1.5,t:'cura',f:mag(4,25,7.95,51)}],
 [{id:'santo',n:'Virote sagrado',mana:20,niv:1,cd:2,alc:5.6,t:'uno',f:mag(1.8,14,3,24)},{id:'lluvia',n:'Lluvia de virotes',mana:35,niv:2,cd:5,alc:5.6,rad:1.9,t:'zona',f:(h,V)=>[L5(h)+(h.arma[0]+V.atk)*.4,L5(h)+(h.arma[0]+V.atk)*.9]},{id:'cura',n:'Luz sanadora',mana:20,niv:1,cd:1.5,t:'cura',f:mag(4,22,7,42)}],
 [{id:'llama',n:'Llamarada',mana:20,niv:1,cd:2,alc:5.2,t:'uno',f:mag(1.4,12,2.2,22)},{id:'estallido',n:'Estallido de fuego',mana:40,niv:2,cd:4,alc:5.2,rad:2.1,t:'zona',f:mag(1.8,16,3,30)},{id:'cura',n:'Aliento cálido',mana:20,niv:1,cd:1.5,t:'cura',f:mag(1.8,14,3.2,24)}],
 [{id:'hielo',n:'Lanza de hielo',mana:20,niv:1,cd:2,alc:5.2,t:'uno',f:mag(1.4,10,2.2,18),frena:2.5},{id:'ventisca',n:'Ventisca',mana:40,niv:2,cd:4,rad:2.6,t:'yo',f:mag(1.6,12,2.7,24),frena:4},{id:'cura',n:'Savia de la tierra',mana:25,niv:1,cd:1.5,t:'cura',rad:3.2,f:mag(3.2,26,5.6,44)}]];
export const expDe=n=>Math.round((((n-6)*n+17)*n-12)/6*100);
const CADA={arma:50,escudo:100}; export const pide=(k,niv,V)=>k==='magia'?400*Math.pow(V.b.magia,niv):(V.dist&&k==='arma'?30:CADA[k])*Math.pow(V.b[k],niv-10);
const LL='cenizas-heroes-1', nuevo=i=>({exp:0,n:1,v:VOC[i].vida,m:VOC[i].mana,arma:[10,0],escudo:[10,0],magia:[0,0]});
const num=x=>typeof x==='number'&&isFinite(x)&&x>=0, bien=h=>h&&num(h.exp)&&h.exp<1e12&&['arma','escudo','magia'].every(k=>Array.isArray(h[k])&&num(h[k][0])&&h[k][0]<400&&num(h[k][1]))&&num(h.v)&&num(h.m);
let D; try{D=JSON.parse(localStorage.getItem(LL))}catch(e){} D=VOC.map((_,i)=>Array.isArray(D)&&bien(D[i])?D[i]:nuevo(i));
export const vmax=(h,i)=>VOC[i].vida+VOC[i].vn*(h.n-1), mmax=(h,i)=>VOC[i].mana+VOC[i].mn*(h.n-1);
const nivel=h=>{while(h.exp>=expDe(h.n+1))h.n++;while(h.n>1&&h.exp<expDe(h.n))h.n--};
D.forEach((h,i)=>{h.exp=Math.floor(h.exp);h.n=1;nivel(h);h.v=Math.min(h.v,vmax(h,i));h.m=Math.min(h.m,mmax(h,i));if(h.v<1){h.v=vmax(h,i);h.m=mmax(h,i)}});
export const heroes=D; export const guarda=()=>{try{localStorage.setItem(LL,JSON.stringify(D))}catch(e){}}; export const reinicia=()=>{D.forEach((h,i)=>Object.assign(h,nuevo(i)));guarda()};
export function gana(i,e){ const h=D[i],a=h.n; h.exp+=e; nivel(h); if(h.n>a){h.v=vmax(h,i);h.m=mmax(h,i)} return h.n-a; }
export function practica(i,k,c=1){ const h=D[i],s=h[k]; s[1]+=c; let u=0; while(s[1]>=pide(k,s[0],VOC[i])){s[1]-=pide(k,s[0],VOC[i]);s[0]++;u++} return u; }
// golpe normal: null = fallo
export function golpe(i){ const h=D[i],V=VOC[i]; if(V.vara)return ent(...V.vara)+Math.round(L5(h)); if(V.dist&&Math.random()<.10)return null; const mx=(V.dist?.09:.085)*V.atk*h.arma[0]+L5(h); return Math.round(rnd(L5(h),mx)); }
export function hechizo(i,H){ const [a,b]=H.f(D[i],VOC[i]); return Math.round(rnd(a,b)); }
// daño que recibe el heroe: el escudo puede parar, la armadura descuenta
export function recibe(i,mx,rg){ const h=D[i],V=VOC[i]; let d=rg?ent(...rg):ent(0,mx); if(V.esc)d-=ent(0,Math.round(h.escudo[0]*.35)); d-=ent(Math.floor(V.arm/2),V.arm)*.5; d=Math.max(0,Math.round(d)); h.v=Math.max(0,h.v-d); return d; }
// caer cuesta 10% de experiencia y de lo entrenado
export function cae(i){ const h=D[i],a=h.n,q=Math.floor(h.exp*.1); h.exp-=q; for(const k of['arma','escudo','magia'])h[k][1]*=.9; nivel(h); h.v=vmax(h,i);h.m=mmax(h,i); guarda(); return{exp:q,niv:a-h.n}; }
