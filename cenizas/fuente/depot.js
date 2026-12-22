// Ventana de los casilleros: cofre, almacen, bandeja y mercado. Todos los casilleros abren la misma boveda del personaje.
const $=i=>document.getElementById(i), T='#0b0d12';
const s=(b)=>`<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="${T}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${b}</g></svg>`;
const frasco=(c,l)=>s(`<path d="M16 6h8v8l7 10a7 7 0 0 1-6 11H15a7 7 0 0 1-6-11l7-10z" fill="#8fa3ad"/><path d="M12.5 21h15l2.500 4a5.500 5.500 0 0 1-5 7.500H15A5.500 5.500 0 0 1 10 25z" fill="${c}" stroke="none"/><path d="M14 25q2 5 6 5" fill="none" stroke="${l}" stroke-width="2"/><rect x="15" y="4" width="10" height="5" rx="1" fill="#8a5a2c"/>`);
export const OBJ={
 espada:{n:'Espada corta',i:s('<path d="M31 5l4 0 0 4L18 26l-4-4z" fill="#a9b6bf"/><path d="M33 7L17 23" stroke="#e3ebef" stroke-width="1.500"/><path d="M10 20l10 10" stroke-width="7"/><path d="M10 20l10 10" stroke="#b98a35" stroke-width="3"/><path d="M13 27l-7 7" stroke-width="7"/><path d="M13 27l-7 7" stroke="#7a4722" stroke-width="3"/>')},
 escudo:{n:'Escudo de roble',i:s('<path d="M20 4l13 4v11c0 9-6 14-13 17C13 33 7 28 7 19V8z" fill="#8a5427"/><path d="M20 4v32M7.500 19h25" stroke="#4c2c14" stroke-width="2"/><path d="M20 4l13 4v11c0 9-6 14-13 17C13 33 7 28 7 19V8z" fill="none"/><circle cx="20" cy="18" r="5" fill="#9aa7b0"/>')},
 casco:{n:'Casco de hierro',i:s('<path d="M7 27V18C7 9 13 5 20 5s13 4 13 13v9l-5 6V22H12v11z" fill="#7d8a94"/><path d="M20 5v17M7 21h26" stroke="#4d5861" stroke-width="2.200"/>')},
 vida:{n:'Poción de vida',m:1,i:frasco('#c3352b','#ff9c86')},
 mana:{n:'Poción de maná',m:1,i:frasco('#2f5fc4','#9cc0ff')},
 oro:{n:'Moneda de oro',m:1,i:s('<ellipse cx="14" cy="28" rx="9" ry="5" fill="#c8902c"/><ellipse cx="14" cy="24" rx="9" ry="5" fill="#e8b545"/><ellipse cx="27" cy="25" rx="8" ry="4.500" fill="#c8902c"/><ellipse cx="27" cy="21" rx="8" ry="4.500" fill="#e8b545"/><ellipse cx="19" cy="15" rx="8" ry="4.500" fill="#f4cc66"/>')},
 flecha:{n:'Flecha',m:1,i:s('<path d="M8 32L29 11" stroke-width="6"/><path d="M8 32L29 11" stroke="#9a6733" stroke-width="2.600"/><path d="M34 6l-3 11-8-8z" fill="#a9b6bf"/><path d="M6 28l6-1 1 7-6 1z" fill="#c0463a"/>')},
 calabaza:{n:'Calabaza',m:1,i:s('<ellipse cx="12.500" cy="24" rx="8" ry="9" fill="#c96a1e"/><ellipse cx="27.500" cy="24" rx="8" ry="9" fill="#c96a1e"/><ellipse cx="20" cy="24" rx="7.500" ry="10" fill="#e58a33"/><path d="M20 14c0-4 2-6 5-7" stroke-width="6"/><path d="M20 14c0-4 2-6 5-7" stroke="#5f7a35" stroke-width="2.600"/>')},
 cola:{n:'Cola de rata',m:1,i:s('<path d="M5 31c8 5 13-2 11-9s2-14 10-13 8 10 2 11" stroke-width="8" fill="none"/><path d="M5 31c8 5 13-2 11-9s2-14 10-13 8 10 2 11" stroke="#d98a86" stroke-width="4" fill="none"/>')},
 hueso:{n:'Hueso viejo',m:1,i:s('<path d="M11 24L24 11a5 5 0 1 1 6-1 5 5 0 1 1-1 6L16 29a5 5 0 1 1-6 1 5 5 0 1 1 1-6z" fill="#e4d9bb"/><path d="M15 25L25 15" stroke="#b5a884" stroke-width="2"/>')},
 oxidada:{n:'Espada oxidada',i:s('<path d="M31 5l4 0 0 4L18 26l-4-4z" fill="#9a6a45"/><path d="M33 7L17 23" stroke="#c79a6c" stroke-width="1.500"/><path d="M10 20l10 10" stroke-width="7"/><path d="M10 20l10 10" stroke="#6b5a45" stroke-width="3"/><path d="M13 27l-7 7" stroke-width="7"/><path d="M13 27l-7 7" stroke="#4d3423" stroke-width="3"/>')},
 sello:{n:'Sello del Guardián',i:s('<circle cx="20" cy="20" r="14" fill="#2c5f6b"/><circle cx="20" cy="20" r="9" fill="#123139"/><path d="M20 12v16M14 16l12 8M26 16l-12 8" stroke="#7ff0ff" stroke-width="2.400"/>')},
 carta:{n:'Carta de bienvenida',txt:'Bienvenido a Cenizas. Este casillero es tuyo: lo que guardes aquí estará en todos los depósitos del reino. — El banquero',i:s('<path d="M5 10h30v21H5z" fill="#d9c8a0"/><path d="M5 10l15 12 15-12" fill="none"/><circle cx="20" cy="24" r="4.500" fill="#a8302a"/>')}
};
const LIM={moch:16,cofre:40,alm:40,band:20}, LL='cenizas-deposito-1';
const nuevo=()=>({moch:[['espada',1],['escudo',1],['casco',1],['vida',12],['mana',8],['oro',150],['flecha',60],['calabaza',3]],cofre:[],alm:[],band:[['carta',1]]});
const valido=d=>d&&Object.keys(LIM).every(k=>Array.isArray(d[k])&&d[k].length<=LIM[k]&&d[k].every(o=>Array.isArray(o)&&Object.hasOwn(OBJ,o[0])&&Number.isInteger(o[1])&&o[1]>0));
let D; try{D=JSON.parse(localStorage.getItem(LL))}catch(e){} if(!valido(D))D=nuevo();
const guarda=()=>{try{localStorage.setItem(LL,JSON.stringify(D))}catch(e){}};
const TAB={cofre:['Cofre','Guarda de todo'],alm:['Almacén','Solo lo que se apila'],band:['Bandeja','Cartas, paquetes y compras'],merc:['Mercado','Comprar y vender']};
let tab='cofre',abierta=false;
const di=t=>{$('dmsg').textContent=t};
export function mueve(de,a,ix){
  const o=D[de]&&D[de][ix]; if(!o)return false; const O=OBJ[o[0]];
  if(a==='alm'&&!O.m){di(O.n+' no se apila: va en el Cofre.');return false}
  if(a==='band'||a==='merc'){di(a==='band'?'En la Bandeja solo recibes. Guarda en Cofre o Almacén.':'El mercado abre con el modo online.');return false}
  const ya=O.m&&D[a].find(q=>q[0]===o[0]); if(!ya&&D[a].length>=LIM[a]){di(a==='moch'?'Tu mochila está llena.':'No queda espacio.');return false}
  D[de].splice(ix,1); if(ya)ya[1]+=o[1];else D[a].push(o); guarda(); di(O.txt&&a==='moch'?O.txt:(a==='moch'?'Sacaste: ':'Guardaste: ')+O.n+(o[1]>1?' ×'+o[1]:'')); return true;
}
function rejilla(el,k,n){ el.textContent=''; for(let i=0;i<n;i++){const o=D[k][i],b=document.createElement(o?'button':'div');b.className='hu';if(o){b.innerHTML=OBJ[o[0]].i+(o[1]>1?`<b>${o[1]}</b>`:'');b.title=OBJ[o[0]].n;b.setAttribute('aria-label',(k==='moch'?'Guardar ':'Sacar ')+OBJ[o[0]].n+(o[1]>1?', '+o[1]:''));b.onclick=()=>{mueve(k,k==='moch'?tab:'moch',i);dibuja()}}el.append(b)} }
function dibuja(){
  document.querySelectorAll('#dtabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===tab)); $('dsub').textContent=TAB[tab][1]+(tab==='merc'?'':` · ${D[tab].length}/${LIM[tab]}`);
  const m=tab==='merc'; $('dg').hidden=m;$('dmer').hidden=!m; if(!m)rejilla($('dg'),tab,Math.max(D[tab].length,LIM[tab])); $('dmo').textContent=`Mochila · ${D.moch.length}/${LIM.moch}`; rejilla($('dm'),'moch',LIM.moch);
}
for(const k in TAB){const b=document.createElement('button');b.textContent=TAB[k][0];b.dataset.t=k;b.setAttribute('role','tab');b.onclick=()=>{tab=k;di('');dibuja()};$('dtabs').append(b)}
export const ventana={get abierta(){return abierta},abre(n){abierta=true;tab='cofre';$('dtit').textContent='Casillero '+n;di('Toca un objeto para guardarlo o sacarlo.');dibuja();$('dep').hidden=false;$('dv').focus({preventScroll:true})},cierra(){if(!abierta)return;abierta=false;$('dep').hidden=true},datos:()=>D,reinicia(){D=nuevo();guarda()}};
$('dx').onclick=()=>ventana.cierra(); addEventListener('keydown',e=>{if(e.key==='Escape')ventana.cierra()});

// pociones que lleva encima
export const cuenta=k=>D.moch.reduce((a,o)=>a+(o[0]===k?o[1]:0),0);
export const gasta=k=>{const i=D.moch.findIndex(o=>o[0]===k);if(i<0)return false;if(--D.moch[i][1]<1)D.moch.splice(i,1);guarda();return true};
// recoger botin: devuelve false si no cabe
export const suma=(k,n)=>{const O=OBJ[k],y=O.m&&D.moch.find(q=>q[0]===k);if(y)y[1]+=n;else{if(D.moch.length>=LIM.moch)return false;D.moch.push([k,n])}guarda();return true};
