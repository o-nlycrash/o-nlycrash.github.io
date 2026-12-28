/* prueba del creador de personaje (Caballero): personaje propio en este aparato, sin conexion y sin tocar tu cuenta */
const $=i=>document.getElementById(i),el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e},S=':looks',G='cenizas-looks-2';
const V=[['Sin barba','CabP1',['Cabello',,'Piel','Tela','Armadura','Cuero y oro']],['Con barba','CabP2',['Cabello','Barba','Piel','Tela','Armadura','Cuero y oro']],['Con casco','CabV',['Pluma','Capa','Armadura','Cuero']]];
let g=null;try{g=JSON.parse(localStorage.getItem(G))}catch(e){} const L={v:0,c:[[42,42,-1,-1,-1,-1],[45,45,-1,-1,-1,-1],[-1,-1,-1,-1,-1,-1]]}; if(g&&V[g.v]&&Array.isArray(g.c))Object.assign(L,g); let hecho=JSON.stringify(L);
/* el juego pide los archivos del Caballero y aqui se le dan los de la cabeza elegida */
const R=u=>u.replace(/(^|\/)(pin_|nor_|col_|zon_|vis_)?Caballero\.(glb|jpg|webp)/,(m,a,b,c)=>L.v===2?a+(b||'')+(b?'Caballero.':'CabV.')+c:a+(b||'')+V[L.v][1]+'.'+c).replace(/((?:CabP\d|CabV)\.\w+)(\?.*)?$/,'$1?v=__V__');
{const f=window.fetch.bind(window);window.fetch=(r,o)=>{if(typeof r==='string')return f(R(r),o);const u=r&&r.url;if(u&&R(u)!==u)return f(new Request(R(u),r),o);return f(r,o)};
const d=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src');Object.defineProperty(HTMLImageElement.prototype,'src',{...d,set(u){d.set.call(this,typeof u==='string'?R(u):u)}})}
const pel=/[?&]pelea/.test(location.search),B=['golpese','ascendt','cadenasg','tormesp','avatarh','alientoc','bastion','filoar','bramido','venganza',null,null,'tajop'],K='cenizas-heroes-1'+S,niv=200,X=n=>((n-6)*n+17)*n-12,look=()=>({s:0,g:0,a:0,c:[...L.c[L.v]]});
try{for(const k of['misiones','mapa','diario','sigue'])localStorage.removeItem('cenizas-'+k+'-1'+S);
localStorage.setItem('cenizas-deposito-1'+S,JSON.stringify({moch:[['vida',50],['mana',50],['oro',100]],cofre:[],alm:[],band:[],arc:[]}));
localStorage.setItem(K,JSON.stringify([{pv:2,exp:Math.round(X(niv)/6*100)+5,n:niv,v:99999,m:99999,arma:[95,0],escudo:[60,0],magia:[10,0],gui:-1,pos:pel?[221.9,-20.4]:[20.9,-22.4],tm:1,sab:['tajop'],barra:B},null,null,null,null,null,null]))}catch(e){}
window.CZ={suf:S,voc:0,n:'Aprendiz',look:look(),inv:true,red:null,estado:'Prueba de personaje: aquí no se guarda nada en tu cuenta.'};window.CZL=1;window.CZP=/[?&]ya/.test(location.search)?0:1;window.CZE=0;
/* ---------- creador */
const A=$('pvv');A.replaceChildren();const M=el('section');M.setAttribute('role','dialog');M.setAttribute('aria-modal','true');M.setAttribute('aria-label','Tu personaje');const iz=el('div','lv'),de=el('div','ld'),pes=el('div','lp'),pan=el('div','lc'),fin=el('div','lf');iz.append(el('i','','Arrastra para girarlo'));de.append(pes,pan,fin);M.append(iz,de);A.append(M);
window.VAL=2.62;window.VNZ=f=>L.v===2?'':'zv_'+V[L.v][1]+'.webp?v=__V__';window.VNI=f=>L.v===2?'vis_Caballero.webp?v=__V__':'vis_'+V[L.v][1]+'.webp?v=__V__';let z=0,VI=null,tur=0,cab=-1;const guarda=()=>{try{localStorage.setItem(G,JSON.stringify(L))}catch(e){}};
const ve=async()=>{guarda();const n=++tur;if(!VI)VI=new Promise((s,n)=>{const j=el('script');j.src='looks-vista.js?v=__V__';j.onload=()=>s(window.VISTA);j.onerror=()=>{VI=null;j.remove();n(0)};document.body.append(j)});try{const T=await VI;if(n!==tur)return;if(cab!==L.v){cab=L.v;const c=el('canvas');iz.querySelector('canvas')?.remove();iz.prepend(c);iz.classList.add('es');T.monta(c)}await T.pon(look(),0);if(n===tur)iz.classList.remove('es')}catch(e){cab=-1;if(n===tur)iz.classList.remove('es')}};
const NC=['gris','rojo','naranja','amarillo','verde','turquesa','azul','violeta','rosa','marrón'],TO=__C__;
const op=(x,on,f,c)=>{const b=el('button',c,x);b.type='button';b.setAttribute('aria-pressed',!!on);b.onclick=f;return b};
const pinta=()=>{pes.replaceChildren(...V.map((v,i)=>op(v[0],L.v===i,()=>{L.v=i;z=0;pinta();ve()})));
 const Z=V[L.v][2],c=L.c[L.v],zs=el('div','lz'),pa=el('div','la'),n=Z[z],r=n==='Piel'?[30,38]:n==='Cabello'||n==='Barba'?[40,50]:[0,30];
 Z.forEach((q,i)=>{const b=op('',z===i,()=>{z=i;pinta()}),m=el('i');if(c[i]>=0)m.style.background=TO[c[i]];else m.className='or';b.append(m,q);zs.append(b)});
 const mas=n==='Cabello'||n==='Barba'?[...Array(10)].map((_,i)=>40+i).concat([11,12,14,15,16,17,18]):[...Array(r[1]-r[0])].map((_,i)=>r[0]+i);
 mas.forEach(i=>{const b=op('',c[z]===i,()=>{c[z]=i;pinta();ve()});b.style.background=TO[i];b.setAttribute('aria-label',n+': '+(i>=40?'tono de pelo '+(i-39):i>=30?'tono de piel '+(i-29):NC[i%10]+[' claro','',' oscuro'][i/10|0]));pa.append(b)});if(mas.length<30)pa.classList.add('gr');
 pan.replaceChildren(zs,pa)};
fin.append(op('Original',0,()=>{L.c[L.v][z]=-1;pinta();ve()}),op('Al azar',0,()=>{const q=(a,b)=>a+(Math.random()*(b-a)|0),Z=V[L.v][2],p=q(40,50);L.c[L.v]=L.c[L.v].map((_,i)=>{const n=Z[i];return!n?-1:n==='Piel'?q(30,38):n==='Cabello'||n==='Barba'?p:q(0,30)});pinta();ve()}),op('Listo',0,()=>cierra(),'si'));
const cierra=async()=>{A.hidden=true;CZP=0;if(window.VISTA){window.VISTA.quita();cab=-1}const h=JSON.stringify(L);if(h!==hecho){hecho=h;window.CZ.look=look();if(window.CZV){$('pvoc').textContent='Vistiéndote…';if(!await window.CZV(look()))hecho='';$('pvoc').textContent='Cambiar aspecto'}}};
const abre=()=>{A.hidden=false;CZP=1;pinta();ve()};
$('pvoc').textContent='Cambiar aspecto';$('pvoc').onclick=()=>{$('pvoc').blur();abre()};
$('phab').textContent=pel?'Ir al pueblo':'Ir a pelear';$('phab').onclick=()=>{location.href=location.pathname+'?'+(pel?'':'pelea&')+'ya'};$('pesp').remove();
window.CZVP=__N__;{const w=el('script');w.src='avisos-prueba.js?v=__N__';document.body.append(w)}
const j=el('script');j.src='poderes-juego.js?v=__N__';j.onerror=()=>{$('msg').textContent='No se pudo cargar. Recarga la página.'};document.body.append(j);
const t=setInterval(()=>{if($('carga')&&!$('carga').classList.contains('ya'))return;clearInterval(t);$('pru').hidden=false;if(!/[?&]ya/.test(location.search))abre()},200);
