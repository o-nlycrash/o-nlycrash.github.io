/* prueba de looks del Caballero: personaje propio en este aparato, sin conexion y sin tocar tu cuenta */
const $=i=>document.getElementById(i),V=['Castaño','Rubio con barba','Canoso','El de ahora'],P=['CabP1','CabP2','CabP3','Caballero'],q=/[?&]look=([0-3])/.exec(location.search),look=q?+q[1]:0,pue=!/[?&]pelea/.test(location.search),S=':looks';
/* el juego pide los archivos del Caballero y aqui se le dan los del look elegido */
const R=u=>look>2?u.replace(/(^|\/)Caballero\.glb/,'$1CabV.glb'):u.replace(/(^|\/)(pin_|nor_|col_)?Caballero\.(glb|jpg|webp)/,(m,a,b,c)=>a+(b||'')+P[look]+'.'+c);
{const f=window.fetch.bind(window);window.fetch=(r,o)=>{if(typeof r==='string')return f(R(r),o);const u=r&&r.url;if(u&&R(u)!==u)return f(new Request(R(u),r),o);return f(r,o)};
const d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');Object.defineProperty(HTMLImageElement.prototype,'src',{...d,set(u){d.set.call(this,typeof u==='string'?R(u):u)}})}
const B=['golpese','ascendt','cadenasg','tormesp','avatarh','alientoc','bastion','filoar','bramido','venganza',null,null,'tajop'],K='cenizas-heroes-1'+S,niv=200,X=n=>((n-6)*n+17)*n-12;
try{for(const k of['misiones','mapa','diario','sigue'])localStorage.removeItem('cenizas-'+k+'-1'+S);
localStorage.setItem('cenizas-deposito-1'+S,JSON.stringify({moch:[['vida',50],['mana',50],['oro',100]],cofre:[],alm:[],band:[],arc:[]}));
localStorage.setItem(K,JSON.stringify([{pv:2,exp:Math.round(X(niv)/6*100)+5,n:niv,v:99999,m:99999,arma:[95,0],escudo:[60,0],magia:[10,0],gui:-1,pos:pue?[20.9,-22.4]:[221.9,-20.4],tm:1,sab:['tajop'],barra:B},null,null,null,null,null,null]))}catch(e){}
window.CZ={suf:S,voc:0,n:'Aprendiz',look:{s:0,g:0,c:[-1,-1,-1,-1,-1,-1]},inv:true,red:null,estado:'Prueba de looks: aquí no se guarda nada en tu cuenta.'};window.CZL=1;window.CZP=/[?&]ya/.test(location.search)?0:1;window.CZE=0;
const A=$('pvv'),va=(l,p)=>{location.href=location.pathname+'?look='+l+(p?'':'&pelea')+'&ya'};
$('pvt').textContent='Prueba de looks';$('pvp').textContent='El mismo Caballero con cara, barba, pelo y piel distintos. Camina, gira y pelea con él. Tu cuenta no cambia. ¿Cuál quieres ver?';
V.forEach((n,i)=>{const b=document.createElement('button'),m=document.createElement('img');m.alt='';m.src='look-'+i+'.webp?v=__V__';b.append(m,n);if(i===look)b.className='si';b.onclick=()=>{if(i===look){A.hidden=true;CZP=0;return}va(i,pue)};$('pvb').append(b)});
$('pvoc').textContent=V[look]+' · cambiar';$('pvoc').onclick=()=>{$('pvoc').blur();A.hidden=false;CZP=1};
$('phab').textContent=pue?'Ir a pelear':'Ir al pueblo';$('phab').onclick=()=>va(look,!pue);$('pesp').remove();
window.CZVP=__N__;{const w=document.createElement('script');w.src='avisos-prueba.js?v=__N__';document.body.append(w)}
const j=document.createElement('script');j.src='poderes-juego.js?v=__N__';j.onerror=()=>{$('msg').textContent='No se pudo cargar. Recarga la página.'};document.body.append(j);
const t=setInterval(()=>{if($('carga')&&!$('carga').classList.contains('ya'))return;clearInterval(t);$('pru').hidden=false;if(!/[?&]ya/.test(location.search))A.hidden=false},200);
