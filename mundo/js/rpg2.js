/* RPG de Mundo de Alba, parte 2: cadaveres y botin, grupos, deposito, buzon, portales, casas, stamina, entrenamiento, runas y alquimia. */
(function(){
const R=window.RPG,D=window.RPGD,I=D.ITEMS,X={};R.X=X;
const Q=()=>R.I,SS=()=>R.I.S,CC=()=>R.I.C;
const ri=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
const $=id=>document.getElementById(id);
const toast=(t,c)=>R.I.toast(t,c),num=(t,x,z,c,dy)=>R.I.num(t,x,z,c,dy);
const hm=m=>{m=Math.max(0,Math.floor(m));return Math.floor(m/60)+':'+String(m%60).padStart(2,'0')};
let P2=null,xpWin=0,restK='',restT=0,visT=0,houseT=0,placeT=0,runeCd=0,TR=null,clk=0;
const CP=[];                       // cadaveres con botin
const PARTY={on:false,shared:false,members:[],leader:'me'};
const DYN=[];                      // objetos dinamicos (munecos, estatuas)
const DONE=new Set();              // ciudades ya equipadas
const KIND={depot_chest:{k:'depot',label:'Depósito',verb:'Abrir'},mailbox:{k:'mail',label:'Buzón',verb:'Abrir'},holy_portal:{k:'portal',label:'Portal del templo',verb:'Usar'},
 table_flasks:{k:'alq',label:'Mesa de alquimia',verb:'Usar'},cauldron:{k:'alq',label:'Mesa de alquimia',verb:'Usar'},rune_table:{k:'alq',label:'Mesa de alquimia',verb:'Usar'}};
/* ---------- utilidades ---------- */
function townNear(P,maxD){let b=null,bd=maxD||110;for(const t of CC().towns){if(t.cave||t.ruin)continue;const d=Math.hypot(t.x-P.x,t.y-P.z);if(d<bd){bd=d;b=t}}return b}
function place(x){const S=SS(),d=I[x.id],q=x.q||1;Q().fitInv();if(Q().weight()+d.w*q>Q().cap())return false;
 if(d.st){for(const y of S.inv)if(y&&y.id===x.id){y.q+=q;return true}}
 for(let i=0;i<Q().nSlots();i++)if(!S.inv[i]){S.inv[i]=x;return true}return false}
function stash(arr,x){const d=I[x.id];if(d.st){const y=arr.find(z=>z.id===x.id);if(y){y.q+=x.q;return}}arr.push(x)}
const cat=x=>{const d=I[x.id];return d.sl?'eq':(d.t==='pocion'||d.t==='comida'||d.t==='runa'||d.t==='frasco'||d.t==='municion'||d.t==='entren')?'co':'lo'};
/* ---------- inicio ---------- */
X.init=()=>{const S=SS(),C=CC(),now=Date.now(),mins=S.last?(now-S.last)/60000:0;
 const cap=C.towns.find(t=>t.capital);if(cap)S.vis[cap.id]=1;
 let msg=null;
 if(mins>=10){const a=S.stam;S.stam=D.stamOffline(S.stam,mins);if(S.stam-a>=1)msg='Descansaste: stamina '+hm(a)+' → '+hm(S.stam)}
 if(S.off){const o=S.off;S.off=null;const h=Math.min(D.OFF.maxH,(now-o.t)/3600000);
  if(h*60>=D.OFF.minMin){const sk=S.sk[o.k],l0=sk.l,V=Q().VOC,n=Math.floor(h*D.OFF.rate);for(let i=0;i<n;i++){sk.p+=D.trainPts(V,o.k,sk.l);for(let g=0;g<50&&sk.p>=D.skNeed(V,o.k,sk.l);g++){sk.p-=D.skNeed(V,o.k,sk.l);sk.l++}}
   msg=(msg?msg+' · ':'')+'Entrenamiento fuera de línea ('+(Math.round(h*10)/10)+' h): '+D.SKN[o.k]+' '+l0+' → '+sk.l}}
 S.last=now;
 const e=document.createElement('div');e.id='stm';document.body.appendChild(e);
 const css=document.createElement('style');css.textContent=`#stm{position:fixed;left:8px;top:50px;background:#000a;border:1px solid #fff3;border-radius:8px;padding:3px 8px;z-index:3;pointer-events:none;font:700 10px system-ui;color:#cfe;text-shadow:0 1px 2px #000,0 0 4px #000;white-space:nowrap}
#pbody .seg{display:flex;gap:4px;margin:4px 0 8px}#pbody .seg button{flex:1;margin:0}#pbody button.on{background:#8a6b3a;color:#fff}#pbody .aj{background:#0004;border:1px solid #fff2;border-radius:10px;padding:8px;margin:8px 0}#pbody .brow{display:flex;gap:4px;align-items:center;margin:5px 0}#pbody .brow span{width:56px;font-size:11px;color:#b9a98a}#pbody .bs{flex:1;margin:0;padding:4px 2px;font-size:10px;line-height:1.1}#pbody .bs i{display:block;font-style:normal;font-size:16px}
#stm.hi{color:#9dff7a}#stm.lo{color:#ffb35a}#stm i{font-style:normal;color:#ffe27a}
#hot [data-p=rn]{border-color:#c68bff88}
#offov{position:fixed;inset:0;z-index:9;background:#0b0b14ee;color:#eadfc8;display:none;align-items:center;justify-content:center;flex-direction:column;text-align:center;padding:24px;font:600 16px/1.4 system-ui}
#offov button{margin-top:16px;font:700 15px system-ui;padding:10px 20px;border-radius:10px;border:1px solid #8a6b3a;background:#3a2d1c;color:#ffe9b8}
#pbody .chips button.on{background:#8a6b3a;color:#fff}#pbody .cnt{font-size:12px;color:#b9a98a;margin:2px 0 4px}`;document.head.appendChild(css);
 const ov=document.createElement('div');ov.id='offov';ov.innerHTML='<div>Tu personaje entrena en la estatua.<br><br>Puedes cerrar el juego. Al volver ganarás entrenamiento según el tiempo fuera (mínimo 10 minutos, máximo 12 horas).</div><button id="offcancel">Volver al juego</button>';document.body.appendChild(ov);
 $('offcancel').onclick=()=>{SS().off=null;ov.style.display='none';Q().save()};
 if(msg)setTimeout(()=>toast(msg,'#ffe27a'),900);
 // aliados de prueba (solo con ?dev=1)
 PARTY.members=[{id:'me',name:'Tú',lvl:S.lvl,voc:Q().VOC,act:0,d:0}];
 if(new URLSearchParams(location.search).get('dev')==='1')PARTY.dev=true};
/* ---------- cadaveres y botin ---------- */
function partyIds(){return PARTY.members.map(m=>m.id)}
function partyXp(base){PARTY.members[0].lvl=SS().lvl;PARTY.members[0].voc=Q().VOC;PARTY.members[0].act=0;
 if(!PARTY.shared||PARTY.members.length<2)return{xp:base,info:null};
 for(const m of PARTY.members)if(m.sim){m.act=Math.random()*40;m.d=Math.random()*20}
 const r=D.partyShare(PARTY.members,base);return{xp:r.on?r.each:base,info:r}}
X.onKill=o=>{const S=SS(),m=o.md,P=CC().PL;
 let base=Math.round(m.xp*D.XPMUL*(S.lvl>m.tier*8+12?.5:1));const sm=D.stamMul(S.stam);base=Math.round(base*sm);
 const pr=partyXp(base);Q().addXp(pr.xp);xpWin=60;
 if(pr.info&&pr.info.on)toast('Experiencia compartida: +'+Math.round(pr.info.bonus*100)+'% con '+pr.info.n+' miembros','#9fd');
 // botin en el cadaver
 const items=[];for(const l of m.loot){if(Math.random()<l[1]){const id=l[0],d=I[id],n=ri(l[2],l[3]);if(d.st)items.push({id,q:n});else for(let k=0;k<n;k++){const r=d.sl?D.rollRarity():0;items.push(d.ch?{id,r,c:d.ch}:{id,r})}}}
 const gold=Math.round(ri(m.gold[0],m.gold[1])*D.GOLDMUL);
 let owner='me',bv=-1;for(const k in (o.dm||{}))if(o.dm[k]>bv){bv=o.dm[k];owner=k}
 const cp={o,items,gold,owner,t:0,name:m.n,life:D.CORPSE.life,x:o.x,z:o.z};o.cp=cp;CP.push(cp);
 if(!items.length&&!gold){cp.life=6;return}
 const T=window.THREE,mk=new T.Mesh(new T.RingGeometry(.3,.42,28),new T.MeshBasicMaterial({color:0xffd54a,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));
 mk.rotation.x=-Math.PI/2;mk.position.set(o.x,.14,o.z);CC().scene.add(mk);cp.mk=mk};
X.removed=o=>{const cp=o.cp;if(!cp)return;const i=CP.indexOf(cp);if(i>=0)CP.splice(i,1);if(cp.mk){CC().scene.remove(cp.mk);cp.mk.geometry.dispose();cp.mk.material.dispose();cp.mk=null}if(P2&&P2.k==='loot'&&P2.cp===cp)Q().closeP()};
const cpEmpty=cp=>!cp.items.length&&!cp.gold;
function cpDone(cp){if(cp.mk){cp.mk.visible=false}cp.o.cp.life=Math.min(cp.life,cp.o.dt+5);cp.life=cp.o.cp.life}
const canLoot=cp=>cp.owner==='me'||partyIds().includes(cp.owner)||cp.t>=D.CORPSE.own;
function lootTake(cp,idx){const S=SS();R.tutFlag('loot');R.snd('loot');let got=[];
 if(idx==='g'||idx==='all'){if(cp.gold){S.gold+=cp.gold;got.push(cp.gold+' oro');num('+'+cp.gold+' oro',cp.x,cp.z,'#ffd54a',1.8);cp.gold=0}}
 if(idx==='all'){for(const x of cp.items.slice()){if(place(x)){got.push(Q().itemName(x));cp.items.splice(cp.items.indexOf(x),1)}}}
 else if(idx!=='g'){const x=cp.items[idx];if(x&&place(x)){got.push(Q().itemName(x));cp.items.splice(idx,1)}}
 if(got.length)toast('Botín de '+cp.name+': '+got.join(', '),'#e8e0c0');
 if(idx==='all'&&cp.items.length)toast('Sin espacio o peso para '+cp.items.length+' objeto(s)','#f88');
 if(cpEmpty(cp))cpDone(cp);Q().save()}
function lootUI(cp){const S=SS();let h='<h3>Cadáver de '+cp.name+'</h3>';
 if(!canLoot(cp)){h+='<p>Todavía no es tuyo: otro jugador hizo más daño. Podrás saquearlo en '+Math.ceil(D.CORPSE.own-cp.t)+' s.</p>';Q().setPanel(h);return}
 h+='<div class="gold">Oro: <b>'+S.gold+'</b> · Peso: '+Math.round(Q().weight())+'/'+Q().cap()+'</div><div class="lst">';
 if(cp.gold)h+='<div class="row"><span class="it">'+cp.gold+' monedas de oro</span><button data-x="lt:g">Tomar</button></div>';
 cp.items.forEach((x,i)=>{const d=I[x.id],r=x.r?D.RARITY[x.r]:null;h+='<div class="row"><span class="it" style="'+(r?'color:'+r.c:'')+'">'+Q().itemName(x)+'<br><small>'+Q().statTxt(d)+'</small></span><button data-x="lt:'+i+'">Tomar</button></div>'});
 if(cpEmpty(cp))h+='<p>Está vacío.</p>';
 h+='</div><button class="wide" data-x="lt:all">Tomar todo</button><div class="cnt"><label><input type="checkbox" data-x="ql" '+(S.set.ql?'checked':'')+'> Tomar todo al abrir</label></div>';
 Q().setPanel(h)}
function openLoot(cp){P2={k:'loot',cp};const S=SS();
 if(!canLoot(cp)){lootUI(cp);return}
 if(S.set.ql&&(cp.items.length||cp.gold)){lootTake(cp,'all');if(cpEmpty(cp)){P2=null;return}}
 lootUI(cp)}
/* ---------- objetivos cercanos ---------- */
function doorPos(b){const x=b.x0+b.dt+b.dw/2;return b.door==='n'?[x,b.y0-.6]:[x,b.y0+b.d+.6]}
X.near=P=>{const C=CC(),S=SS();let best=null,bd=3.6;
 for(const cp of CP){if(cpEmpty(cp))continue;const d=Math.hypot(cp.x-P.x,cp.z-P.z)-.7;if(d<bd&&d<2.4){bd=d;best={k:'loot',cp,d,label:cp.name,verb:'Saquear',key:'c'+cp.x+cp.z}}}
 if(C.objs)for(const o of C.objs()){const K=KIND[o.id];if(!K)continue;const d=Math.hypot(o.x-P.x,o.z-P.z);if(d<bd){bd=d;best=Object.assign({d,key:o.id+o.x+o.z,o},K)}}
 if(C.homes)for(const [id,b] of C.homes()){const[dx,dz]=doorPos(b),d=Math.hypot(dx-P.x,dz-P.z);if(d<bd&&d<3.4){bd=d;const own=S.houses[id]&&S.houses[id].until>Date.now();best={k:'house',id,b,d,label:own?'Tu casa':'Casa',verb:own?'Entrar a':'Ver',key:'h'+id}}}
 for(const o of DYN){const d=Math.hypot(o.x-P.x,o.z-P.z);if(d<bd){bd=d;best={k:o.k,d,label:o.label,verb:o.verb,key:o.k+o.x+o.z,port:o.port}}}
 return best};
X.open=t=>{const S=SS();if(S.dead)return;
 if(t.k==='loot')openLoot(t.cp);else if(t.k==='depot'){const tn=townNear(CC().PL,90);P2={k:'stor',name:'Depósito de '+(tn?tn.name:'la ciudad'),arr:(S.depot[tn?tn.id:'x']=S.depot[tn?tn.id:'x']||[]),cap:600,mode:'dep',f:'all'};storUI()}
 else if(t.k==='mail'){P2={k:'mail'};mailUI()}
 else if(t.k==='portal'){P2={k:'portal'};portalUI()}
 else if(t.k==='alq')Q().openDialog({id:'alq',label:'Mesa de alquimia'});
 else if(t.k==='house'){P2={k:'house',id:t.id,b:t.b};houseUI()}
 else if(t.k==='dummy'){P2={k:'dummy'};dummyUI()}
 else if(t.k==='statue'){P2={k:'statue'};statueUI()}
 else if(t.k==='boat'){P2={k:'boat',port:t.port};boatUI(t.port)}};
X.close=()=>{P2=null};
X.cancel=()=>{if(TR){TR=null;toast('Entrenamiento interrumpido','#ccc')}};
/* ---------- deposito / cofre de casa ---------- */
function storUI(){const S=SS(),p=P2,arr=p.arr;
 const fl=x=>p.f==='all'||cat(x)===p.f;
 let h='<h3>'+p.name+'</h3><div class="cnt">'+arr.length+' / '+p.cap+' objetos guardados · Oro: '+S.gold+' · Peso '+Math.round(Q().weight())+'/'+Q().cap()+'</div>';
 h+='<div class="tabs"><button data-x="sm:dep" class="'+(p.mode==='dep'?'on':'')+'">Guardar</button><button data-x="sm:ret" class="'+(p.mode==='ret'?'on':'')+'">Retirar</button></div>';
 h+='<div class="chips">'+[['all','Todo'],['eq','Equipo'],['co','Consumibles'],['lo','Botín']].map(c=>'<button data-x="sf:'+c[0]+'" class="'+(p.f===c[0]?'on':'')+'">'+c[1]+'</button>').join('')+'</div><div class="lst">';
 let any=false;
 if(p.mode==='dep'){S.inv.forEach((x,i)=>{if(!x||!fl(x))return;any=true;h+='<div class="row"><span class="it">'+Q().itemName(x)+'</span><span>'+(x.q>1?'<button data-x="sd:'+i+':1">1</button>':'')+'<button data-x="sd:'+i+':a">'+(x.q>1?'Todo':'Guardar')+'</button></span></div>'});if(!any)h+='<p>No tienes nada de esta categoría en la mochila.</p>'}
 else{arr.forEach((x,i)=>{if(!fl(x))return;any=true;h+='<div class="row"><span class="it">'+Q().itemName(x)+'</span><span>'+(x.q>1?'<button data-x="sr:'+i+':1">1</button>':'')+'<button data-x="sr:'+i+':a">'+(x.q>1?'Todo':'Retirar')+'</button></span></div>'});if(!any)h+='<p>Aquí no hay nada de esta categoría.</p>'}
 h+='</div>';Q().setPanel(h)}
function storAct(a){const S=SS(),p=P2,arr=p.arr,[c,i,n]=a.split(':');
 if(c==='sm'){p.mode=i}else if(c==='sf'){p.f=i}
 else if(c==='sd'){const x=S.inv[+i];if(!x)return;if(arr.length>=p.cap&&!(I[x.id].st&&arr.find(z=>z.id===x.id))){toast('Está lleno','#f88');return}
  if(x.q>1&&n==='1'){x.q--;stash(arr,{id:x.id,q:1})}else{S.inv[+i]=null;stash(arr,x)}Q().save()}
 else if(c==='sr'){const x=arr[+i];if(!x)return;if(x.q>1&&n==='1'){if(place({id:x.id,q:1}))x.q--;else toast('Sin espacio o peso','#f88')}else{if(place(x))arr.splice(+i,1);else toast('Sin espacio o peso','#f88')}Q().save()}
 storUI()}
/* ---------- buzon ---------- */
X.mail=(id,q,r)=>{const S=SS(),d=I[id];if(d.st)stash(S.mail,{id,q});else for(let k=0;k<q;k++)S.mail.push({id,r:r||0})};
function mailUI(){const S=SS();let h='<h3>Buzón</h3>';
 if(!S.mail.length)h+='<p>No tienes correo. Aquí llegan las recompensas que no te cupieron en la mochila.</p>';
 else{h+='<div class="lst">';S.mail.forEach((x,i)=>{h+='<div class="row"><span class="it">'+Q().itemName(x)+'</span><button data-x="ml:'+i+'">Tomar</button></div>'});h+='</div><button class="wide" data-x="ml:all">Recoger todo</button>'}
 Q().setPanel(h)}
function mailAct(a){const S=SS(),k=a.split(':')[1];if(k==='all'){for(const x of S.mail.slice())if(place(x))S.mail.splice(S.mail.indexOf(x),1);if(S.mail.length)toast('Algo no cupo en tu mochila','#f88')}else{const x=S.mail[+k];if(x&&place(x))S.mail.splice(+k,1);else toast('Sin espacio o peso','#f88')}Q().save();mailUI()}
/* ---------- portales ---------- */
function portalUI(){const S=SS(),C=CC(),P=C.PL;let h='<h3>Portal del templo</h3><p>Viaja a una ciudad que ya conozcas. El viaje cuesta oro según la distancia y no se puede usar en combate.</p><div class="gold">Oro: <b>'+S.gold+'</b></div><div class="lst">';
 const list=C.towns.filter(t=>!t.cave&&!t.ruin&&S.vis[t.id]).map(t=>({t,d:Math.hypot(t.x-P.x,t.y-P.z)})).sort((a,b)=>a.d-b.d);
 for(const e of list){if(e.d<40)continue;const c=D.travelCost(e.d);h+='<div class="row"><span class="it">'+e.t.name+(e.t.capital?' <small>(capital)</small>':'')+'<br><small>'+Math.round(e.d)+' casillas</small></span><button data-x="tv:'+e.t.id+'"'+(S.gold>=c?'':' disabled')+'>'+c+' oro</button></div>'}
 if(!list.some(e=>e.d>=40))h+='<p>Aún no conoces otras ciudades. Visítalas a pie para desbloquearlas.</p>';
 Q().setPanel(h+'</div>')}
function portalGo(id){const S=SS(),C=CC(),t=C.towns.find(z=>z.id===id);if(!t||S.dead)return;if(S.cmb>0){toast('No puedes viajar en combate ('+Math.ceil(S.cmb)+' s)','#f88');return}
 const c=D.travelCost(Math.hypot(t.x-C.PL.x,t.y-C.PL.z));if(S.gold<c){toast('No te alcanza el oro','#f88');return}S.gold-=c;Q().closeP();C.travel(t.x+1,t.y+6);toast('Viajaste a '+t.name,'#9cf');Q().save()}

/* ---------- barcos ---------- */
const portsOf=()=>(CC().ports||[]);
function boatUI(pt){const S=SS(),C=CC(),P=C.PL;let h='<h3>Barco · '+pt.name+'</h3><p>El capitán te lleva a otro muelle que ya conozcas. Cuesta menos que el portal y no se puede usar en combate.</p><div class="gold">Oro: <b>'+S.gold+'</b></div><div class="lst">';
 const list=portsOf().filter(o=>o.id!==pt.id&&S.vis['p:'+o.id]).map(o=>({o,d:Math.hypot(o.x-pt.x,o.y-pt.y)})).sort((a,b)=>a.d-b.d);
 for(const e of list){const c=D.boatCost(e.d);h+='<div class="row"><span class="it">'+e.o.name+'<br><small>'+Math.round(e.d)+' casillas</small></span><button data-x="bt:'+e.o.id+'"'+(S.gold>=c?'':' disabled')+'>'+c+' oro</button></div>'}
 if(!list.length)h+='<p>Aún no conoces otros muelles. Llega a pie a la orilla de otras ciudades para desbloquearlos.</p>';
 Q().setPanel(h+'</div>')}
function boatGo(id){const S=SS(),C=CC(),o=portsOf().find(z=>z.id===id),pt=P2&&P2.port;if(!o||!pt||S.dead)return;if(S.cmb>0){toast('No puedes zarpar en combate ('+Math.ceil(S.cmb)+' s)','#f88');return}
 const c=D.boatCost(Math.hypot(o.x-pt.x,o.y-pt.y));if(S.gold<c){toast('No te alcanza el oro','#f88');return}S.gold-=c;Q().closeP();Q().save();
 if(C.sail)C.sail(o.x,o.y,o.name);else C.travel(o.x,o.y);toast('Zarpaste hacia '+o.name,'#9cf')}
function ensurePorts(){const C=CC(),P=C.PL;if(!C.makeProp||!C.blockedAt)return;
 for(const o of portsOf()){if(PDONE.has(o.id)||Math.hypot(P.x-o.x,P.z-o.y)>70)continue;if(C.blockedAt(o.x,o.y))continue;PDONE.add(o.id);
  const m=C.makeProp('dock_boat',o.x+.5,o.y+.5,Math.atan2(o.dx,o.dy));DYN.push({k:'boat',label:o.name,verb:'Subir al barco en',x:o.x+.5+o.dx*.9,z:o.y+.5+o.dy*.9,m,port:o})}}
const PDONE=new Set();
/* ---------- casas ---------- */
const WEEK=D.HOUSE_WEEK,dstr=ms=>{const d=Math.max(0,ms-Date.now()),dd=Math.floor(d/864e5),hh=Math.floor(d%864e5/36e5);return dd+' d '+hh+' h'};
function houseUI(){const S=SS(),p=P2,id=p.id,b=p.b,rent=D.houseRent(b),own=S.houses[id]&&S.houses[id].until>Date.now(),other=!own&&Object.keys(S.houses).some(k=>S.houses[k].until>Date.now());
 let h='<h3>'+(own?'Tu casa':'Casa en alquiler')+'</h3><p>Tamaño: '+b.w+'×'+b.d+' · Alquiler: <b>'+rent+' oro</b> por semana (se paga primero del banco).</p><div class="gold">Banco: '+S.bank+' · Oro: '+S.gold+'</div>';
 if(own){h+='<p>Pagada por <b>'+dstr(S.houses[id].until)+'</b> más. Dentro de tu casa recuperas stamina y vida más rápido.</p><div class="btns"><button data-x="hs:chest">Abrir cofre ('+(S.houses[id].items||[]).length+'/60)</button><button data-x="hs:renew">Pagar otra semana ('+rent+')</button><button data-x="hs:leave">Dejar la casa</button></div>'}
 else h+=(other?'<p class="x">Ya alquilas otra casa: déjala antes de alquilar ésta.</p>':'')+'<button data-x="hs:rent"'+(other||S.gold+S.bank<rent?' disabled':'')+'>Alquilar una semana ('+rent+' oro)</button>';
 Q().setPanel(h)}
function pay(c){const S=SS();if(S.gold+S.bank<c)return false;const fromB=Math.min(S.bank,c);S.bank-=fromB;S.gold-=c-fromB;return true}
function houseAct(a){const S=SS(),p=P2,id=p.id,k=a.split(':')[1],rent=D.houseRent(p.b),now=Date.now();
 if(k==='rent'){if(!pay(rent)){toast('No te alcanza el oro','#f88');return}S.houses[id]={until:now+WEEK,items:[]};toast('¡Alquilaste la casa!','#9f9');CC().homeLabel&&CC().homeLabel(id,'Tu casa')}
 else if(k==='renew'){const h=S.houses[id];if(!h)return;if(!pay(rent)){toast('No te alcanza el oro','#f88');return}h.until=Math.max(h.until,now)+WEEK;toast('Alquiler pagado','#9f9')}
 else if(k==='leave'){const h=S.houses[id];if(h){const tn=townNear({x:p.b.x0,z:p.b.y0},200),dep=S.depot[tn?tn.id:'x']=S.depot[tn?tn.id:'x']||[];for(const x of h.items||[])stash(dep,x);delete S.houses[id];toast('Dejaste la casa; tus cosas fueron al depósito','#ccc');CC().homeLabel&&CC().homeLabel(id,'Casa en alquiler')}}
 else if(k==='chest'){const h=S.houses[id];P2={k:'stor',name:'Cofre de tu casa',arr:h.items=h.items||[],cap:60,mode:'dep',f:'all'};storUI();return}
 Q().save();houseUI()}
/* ---------- entrenamiento ---------- */
const SKL=['melee','dist','shield','mag'];
function dummyUI(){const S=SS();let h='<h3>Muñeco de entrenamiento</h3><p>Usa un arma de entrenamiento: golpea el muñeco cada 2 s gastando una carga. Quédate quieto cerca. Se compran en el herrero (melee, distancia, escudo) y en la maga (magia).</p><div class="lst">';let any=false;
 S.inv.forEach((x,i)=>{if(x&&I[x.id].t==='entren'){any=true;const d=I[x.id],k=d.k;h+='<div class="row"><span class="it">'+Q().itemName(x)+'<br><small>'+D.SKN[k]+' '+S.sk[k].l+'</small></span><button data-x="tr:'+i+'">Entrenar</button></div>'}});
 if(!any)h+='<p>No tienes armas de entrenamiento.</p>';h+='</div>';if(TR)h+='<button class="wide" data-x="tr:stop">Detener</button>';Q().setPanel(h)}
function statueUI(){let h='<h3>Estatua de entrenamiento</h3><p>Elige una habilidad y descansa: entrenarás mientras el juego está cerrado (mínimo 10 minutos, máximo 12 horas). Rinde menos que el muñeco, pero no gasta nada.</p><div class="btns">';
 for(const k of SKL)h+='<button data-x="of:'+k+'">'+D.SKN[k]+' ('+SS().sk[k].l+')</button>';Q().setPanel(h+'</div>')}
function trainStart(i){const S=SS(),x=S.inv[i];if(!x||I[x.id].t!=='entren')return;TR={i,t:0,x:x,px:CC().PL.x,pz:CC().PL.z};Q().closeP();toast('Entrenando: '+D.SKN[I[x.id].k],'#cfe')}
function trainStep(dt){const S=SS(),C=CC(),P=C.PL;if(!TR)return;
 if(S.dead||Math.hypot(P.x-TR.px,P.z-TR.pz)>1.6||S.inv[TR.i]!==TR.x){TR=null;toast('Entrenamiento detenido','#ccc');return}
 TR.t+=dt;if(TR.t<2)return;TR.t=0;const x=TR.x,d=I[x.id],k=d.k,V=Q().VOC;x.c--;
 const sk=S.sk[k];sk.p+=D.trainPts(V,k,sk.l);let up=false;while(sk.p>=D.skNeed(V,k,sk.l)){sk.p-=D.skNeed(V,k,sk.l);sk.l++;up=true}
 P.play('atk');num(up?D.SKN[k].split(' ')[0]+' '+sk.l+'!':'+',P.x,P.z,up?'#ffd27a':'#cfe',2.6);if(up)toast(D.SKN[k]+' sube a '+sk.l,'#ffd27a');
 if(x.c<=0){S.inv[TR.i]=null;TR=null;toast('Tu arma de entrenamiento se rompió','#f88')}Q().save()}
/* ---------- magia: runas y conjuros ---------- */
function runeList(){return SS().inv.map((x,i)=>x&&I[x.id].t==='runa'?i:-1).filter(i=>i>=0)}
X.useRune=i=>{const S=SS(),C=CC(),x=S.inv[i];if(!x||S.dead)return;const d=I[x.id],mag=S.sk.mag.l;
 if(runeCd>0)return;if(mag<d.mlv){toast('Necesitas nivel mágico '+d.mlv+' (tienes '+mag+')','#f88');return}
 const P=C.PL;let o=null;if(d.rk!=='heal'){o=Q().nearest(7.5);if(!o){toast('Sin objetivo','#aaa');return}Q().faceTo(o)}
 runeCd=1.2;S.inv[i]=x.q>1?(x.q--,x):null;if(x.q===0)S.inv[i]=null;
 if(d.rk==='heal'){const[lo,hi]=D.calc.healRange({a:d.a,b:d.rb},mag,S.lvl),h=Math.round(Q().rnd?Q().rnd(lo,hi):lo+Math.random()*(hi-lo));S.hp=Math.min(Q().maxHp(),S.hp+h);num('+'+h,P.x,P.z,'#7dff7d');R.ring(P.x,P.z,1.4,0x7dff7d)}
 else if(d.rk==='dmg'){const[lo,hi]=D.calc.spellRange({lo:d.mul*.8,hi:d.mul*1.25,a:d.a},mag,S.lvl);R.fx(P,o,0xe07bff,.28);const ox=o;setTimeout(()=>{if(!ox.dead)Q().dealt(ox,Math.max(1,Q().mitigate(ox,Math.round(Q().rnd(lo,hi)))),'#e07bff')},280)}
 else if(d.rk==='aoe'){const[lo,hi]=D.calc.spellRange({lo:d.mul*.7,hi:d.mul*1.1,a:d.a},mag,S.lvl),cx=o.x,cz=o.z;R.fx(P,o,0xffa24a,.25);setTimeout(()=>{R.ring(cx,cz,d.r,0xffa24a);for(const m of C.Mon.list){if(m.dead)continue;if(Math.hypot(m.x-cx,m.z-cz)<=d.r+.5)Q().dealt(m,Math.max(1,Q().mitigate(m,Math.round(Q().rnd(lo,hi)))),'#ffa24a')}},250)}
 Q().train('mag',3);S.cmb=8;Q().save()};
X.rune=()=>{const S=SS(),L=runeList();if(!L.length){toast('No tienes runas','#f88');return}
 const low=S.hp<Q().maxHp()*.6,has=k=>L.find(i=>I[S.inv[i].id].rk===k);let i=null;
 if(low)i=has('heal');if(i==null&&Q().nearest(7.5))i=has('dmg')!=null?has('dmg'):has('aoe');if(i==null)i=has('heal');if(i==null)i=L[0];X.useRune(i)};
X.vial=()=>{place({id:'frasco_vacio',q:1})};
function conjure(id){const S=SS(),c=D.CONJ.find(z=>z.id===id),V=Q().VOC;if(!c||S.dead)return;
 if(!c.voc.includes(V)){toast('Tu vocación no puede conjurarla','#f88');return}if(S.lvl<c.lv){toast('Necesitas nivel '+c.lv,'#f88');return}
 if(S.mp<c.mp){toast('Sin maná','#8cf');return}if(S.soul<c.soul){toast('Sin puntos de alma','#f88');return}if(Q().count('runa_vacia')<1){toast('Necesitas una runa vacía','#f88');return}
 S.mp-=c.mp;S.soul-=c.soul;Q().takeItem('runa_vacia',1);if(!place({id:c.rune,q:1}))X.mail(c.rune,1,0);Q().train('mag',c.mp);toast('Conjuraste: '+c.n,'#d9b8ff');R.ring(CC().PL.x,CC().PL.z,1.2,0xc68bff);Q().save()}
/* ---------- pestanas ---------- */
/* ---------- ajustes de pantalla (por dispositivo) ---------- */
const GS=window.GS={v:{view:1,tilt:1,ft:1,nm:1,snd:1,mus:1},on:null,
 load(){try{Object.assign(GS.v,JSON.parse(localStorage.getItem('mundo_ui_v1')||'{}'))}catch(e){}GS.apply()},
 set(k,x){GS.v[k]=x;try{localStorage.setItem('mundo_ui_v1',JSON.stringify(GS.v))}catch(e){}GS.apply()},
 apply(){document.body.classList.toggle('noft',!GS.v.ft);document.body.classList.toggle('nonames',!GS.v.nm);if(window.SFX){SFX.on=GS.v.snd;SFX.mus=GS.v.mus;SFX.apply()}if(GS.on)GS.on(GS.v)}};
GS.load();
let AJ={sel:null};
const VIEWS=['Cerca','Normal','Lejos'],TILTS=['Baja','Media','Alta'];
function ajTab(){const S=SS(),V=Q().VOC,sp=D.SPELLS[V],b=Q().bars?Q().bars():R.bars(),v=GS.v;
 const seg=(k,arr)=>'<div class="seg">'+arr.map((t,i)=>'<button data-x="ui:'+k+':'+i+'" class="'+(v[k]===i?'on':'')+'">'+t+'</button>').join('')+'</div>';
 const tog=(k,t)=>'<div class="row"><span>'+t+'</span><button data-x="ui:'+k+':'+(v[k]?0:1)+'" class="'+(v[k]?'on':'')+'">'+(v[k]?'Sí':'No')+'</button></div>';
 let h='<h3>Ajustes</h3><div class="aj"><b>Vista</b><br><small>Distancia de la cámara</small>'+seg('view',VIEWS)+'<small>Inclinación</small>'+seg('tilt',TILTS)+'</div>';
 h+='<div class="aj"><b>Pantalla</b>'+tog('ft','Números de daño')+tog('nm','Nombres sobre monstruos y lugares')+tog('snd','Sonido')+tog('mus','Música ambiente')+'<div class="row"><span>Recoger botín automático</span><button data-x="ql" class="'+(S.set.ql?'on':'')+'">'+(S.set.ql?'Sí':'No')+'</button></div></div>';
 h+='<div class="aj"><b>Barras de habilidades</b><br><small>Toca una casilla y luego la habilidad que quieres ahí. El botón 🔁 (o la tecla Q) cambia de barra.</small>';
 for(let r=0;r<3;r++){h+='<div class="brow"><span>Barra '+(r+1)+(b.cur===r?' ✓':'')+'</span>';for(let k=0;k<4;k++){const i=b.slots[r][k],on=AJ.sel&&AJ.sel[0]===r&&AJ.sel[1]===k;h+='<button data-x="ui:s:'+r+':'+k+'" class="bs'+(on?' on':'')+'">'+(i>=0&&sp[i]?'<i>'+Q().spIcon(sp[i])+'</i>'+sp[i].n.split(' ')[0].slice(0,8):'<i>＋</i>vacía')+'</button>'}h+='</div>'}
 if(AJ.sel){h+='<div class="lst">';sp.forEach((q,i)=>{h+='<div class="row"><span class="it">'+Q().spIcon(q)+' '+q.n+'<br><small>nivel '+q.lv+' · '+q.mp+' maná · '+q.vs+'</small></span><button data-x="ui:p:'+i+'">Poner</button></div>'});h+='<button class="wide" data-x="ui:p:-1">Dejar casilla vacía</button></div>'}
 h+='</div><button class="wide" data-x="ui:reset">Restablecer pantalla y barras</button>';return h}
X.tab=name=>{const S=SS(),V=Q().VOC;let h='';
 if(name==='aj')return ajTab();
 if(name==='magia'){h+='<h3>Magia</h3><div class="gold">Maná: '+Math.floor(S.mp)+'/'+Q().maxMp()+' · Alma: <b>'+Math.floor(S.soul)+'</b>/'+D.SOUL.max+' <small>(recupera 1 por minuto)</small> · Runas vacías: '+Q().count('runa_vacia')+'</div>';
  const mine=D.CONJ.filter(c=>c.voc.includes(V));
  if(!mine.length)h+='<p>Tu vocación no conjura runas, pero puedes comprarlas y usarlas con nivel mágico suficiente en la mesa de alquimia.</p>';
  else{h+='<p>Compra runas vacías en la mesa de alquimia y conjúralas aquí. Usa las runas con la tecla R.</p><div class="lst">';for(const c of mine){const d=I[c.rune];h+='<div class="row"><span class="it">'+c.n+'<br><small>nivel '+c.lv+' · '+c.mp+' maná · '+c.soul+' alma · se usa con nivel mágico '+d.mlv+'</small></span><button data-x="cj:'+c.id+'"'+(S.lvl>=c.lv?'':' disabled')+'>Conjurar</button></div>'}h+='</div>'}
  const rl=runeList();h+='<h3 style="margin-top:10px">Tus runas</h3>'+(rl.length?rl.map(i=>'<div class="row"><span class="it">'+Q().itemName(S.inv[i])+'<br><small>'+Q().statTxt(I[S.inv[i].id])+' · '+I[S.inv[i].id].vs+'</small></span><button data-x="ur:'+i+'">Usar</button></div>').join(''):'<p>No tienes runas.</p>');
 }else if(name==='grupo'){const m=PARTY.members;h+='<h3>Grupo</h3><p>Un grupo comparte experiencia si todos están a menos de 30 casillas, hicieron daño o curaron en los últimos 2 minutos y ningún nivel baja de 2/3 del más alto. Con 2 o más miembros y al menos 20 de experiencia base, el reparto lleva un bono según cuántas vocaciones distintas hay: 1 → 20%, 2 → 30%, 3 → 60%, 4 → 100%.</p>';
  h+='<div class="lst">'+m.map(x=>'<div class="row"><span class="it">'+(x.id==='me'?'Tú':x.name)+(x.id===PARTY.leader?' ★':'')+'<br><small>'+(D.VOC[x.voc]?D.VOC[x.voc].n:x.voc)+' · nivel '+(x.id==='me'?S.lvl:x.lvl)+'</small></span></div>').join('')+'</div>';
  const r=D.partyShare(m.map(x=>Object.assign({},x,{lvl:x.id==='me'?S.lvl:x.lvl,act:x.id==='me'?0:Math.min(x.act,60),d:x.id==='me'?0:Math.min(x.d,20)})),100);
  h+='<div class="cnt">Compartir experiencia: <b>'+(PARTY.shared?'activado':'desactivado')+'</b>'+(PARTY.shared&&m.length>1?' · ahora: '+(r.on?'activo, bono '+Math.round(r.bonus*100)+'%':'inactivo (revisa nivel/distancia)'):'')+'</div>';
  h+='<div class="btns"><button data-x="pt:share">'+(PARTY.shared?'Desactivar':'Activar')+' experiencia compartida</button>'+(PARTY.dev?'<button data-x="pt:sim">Añadir aliado de prueba</button><button data-x="pt:clear">Disolver</button>':'')+'</div>';
  h+='<p><small>Invitar a otros jugadores estará disponible cuando el juego sea en línea: las reglas ya funcionan.</small></p>'}
 return h};
X.chExtra=()=>{const S=SS(),m=D.stamMul(S.stam);return'<div style="margin-top:6px">Stamina: <b>'+hm(S.stam)+'</b> / 42:00 · experiencia ×'+m+(m>1?' (bono)':m<1?' (agotada: descansa)':'')+'</div>'};
X.help=()=>'<h3>Más sistemas</h3><p><b>Cadáveres:</b> al matar a un monstruo queda un cadáver con brillo dorado. Acércate y pulsa E (o el botón) para saquearlo. Si otro jugador hizo más daño, tiene 10 s de ventaja. Se desvanece a los 2 minutos y medio.</p>'+
 '<p><b>Depósito:</b> en el edificio del Depósito, abre un cofre para guardar o retirar objetos de esa ciudad. <b>Buzón:</b> recibe lo que no te cupo en la mochila.</p><p><b>Portales:</b> en el templo, viaja a ciudades que ya visitaste pagando oro (no en combate).</p>'+
 '<p><b>Barcos:</b> cada ciudad tiene un muelle en la orilla de un lago o del mar (a unos minutos a pie). Al llegar lo descubres; desde cualquier muelle descubierto, el capitán te lleva a otro por menos oro que el portal.</p><p><b>Cuevas:</b> las entradas con nombre del mapa llevan a cuevas de 1 o 2 pisos. Dentro hay más monstruos que fuera (un nivel de peligro más) y un jefe en la sala más lejana. Las escaleras te llevan al otro piso, la salida a la superficie está donde apareces. El mapa de la esquina muestra lo que ya exploraste (verde: salida, dorado: bajar, azul: subir). Si mueres, vuelves a la capital.</p><p><b>Casas:</b> en cada casa del pueblo, alquila una por semana. Dentro recuperas stamina y vida más rápido y tienes un cofre propio.</p><p><b>Stamina:</b> baja mientras ganas experiencia en cacerías. Por encima de 39 h ganas +50%; por debajo de 14 h, la mitad. Se recupera descansando en casa, templo, taberna o depósito, o con el juego cerrado (tras 10 min).</p>'+
 '<p><b>Alquimia:</b> en las mesas de alquimia compras pociones, frascos vacíos y runas. Las pociones devuelven un frasco que puedes vender. Los magos conjuran runas con maná, alma y una runa vacía.</p><p><b>Entrenamiento:</b> arma de entrenamiento + muñeco en las ciudades, o la estatua para entrenar con el juego cerrado.</p>';
/* ---------- clics ---------- */
X.click=c=>{const S=SS(),[a,b]=c.split(':');
 if(a==='ui'){const p=c.split(':');
  if(p[1]==='view'||p[1]==='tilt')GS.set(p[1],+p[2]);else if(p[1]==='ft'||p[1]==='nm'||p[1]==='snd'||p[1]==='mus')GS.set(p[1],+p[2]);
  else if(p[1]==='s'){AJ.sel=(AJ.sel&&AJ.sel[0]===+p[2]&&AJ.sel[1]===+p[3])?null:[+p[2],+p[3]]}
  else if(p[1]==='p'&&AJ.sel){const i=+p[2],bs=R.bars();if(i>=0)for(const r of bs.slots)for(let k=0;k<4;k++)if(r[k]===i)r[k]=-1;bs.slots[AJ.sel[0]][AJ.sel[1]]=i;Q().save();AJ.sel=null;R.rebuildHot()}
  else if(p[1]==='reset'){GS.v={view:1,tilt:1,ft:1,nm:1,snd:1,mus:1};GS.set('view',1);S.set.bars=null;AJ.sel=null;Q().save();R.rebuildHot()}
  R.I.renderPanel();return}
 if(a==='lt'){const cp=P2&&P2.cp;if(!cp)return;lootTake(cp,b==='all'||b==='g'?b:+b);if(cpEmpty(cp)){P2=null;Q().closeP()}else lootUI(cp);return}
 if(a==='ql'){S.set.ql=S.set.ql?0:1;Q().save();return}
 if(a==='sm'||a==='sf'||a==='sd'||a==='sr'){if(P2&&P2.k==='stor')storAct(c);return}
 if(a==='ml'){mailAct(c);return}
 if(a==='tv'){portalGo(b);return}
 if(a==='bt'){boatGo(b);return}
 if(a==='hs'){houseAct(c);return}
 if(a==='tr'){if(b==='stop'){TR=null;dummyUI()}else{trainStart(+b)}return}
 if(a==='of'){S.off={k:b,t:Date.now()};Q().save();Q().closeP();$('offov').style.display='flex';return}
 if(a==='cj'){conjure(b);R.I.renderPanel();return}
 if(a==='ur'){X.useRune(+b);R.I.renderPanel();return}
 if(a==='pt'){if(b==='share'){PARTY.shared=!PARTY.shared}else if(b==='sim'&&PARTY.members.length<4){const vs=['caballero','paladin','hechicero','druida','monje'];PARTY.members.push({id:'s'+PARTY.members.length,name:'Aliado '+PARTY.members.length,lvl:Math.max(1,S.lvl-ri(0,3)),voc:vs[ri(0,4)],act:0,d:5,sim:1})}else if(b==='clear')PARTY.members=PARTY.members.slice(0,1);R.I.renderPanel()}};
/* ---------- bucle ---------- */
X.restMul=()=>restK?1.7:1;
function restPlace(){const C=CC(),S=SS(),P=C.PL;if(!C.bAt)return'';const b=C.bAt(P.x,P.z);if(!b)return'';
 if(b.k==='temple'||b.k==='depot'||b.k==='tavern')return b.k;
 if(b.k==='home'){const h=S.houses[b.x0+','+b.y0];if(h&&h.until>Date.now())return'home'}return''}
X.hud=()=>{const S=SS(),e=$('stm');if(!e)return;const m=D.stamMul(S.stam);e.className=m>1?'hi':m<1?'lo':'';
 e.innerHTML='Stamina '+hm(S.stam)+(restK&&S.stam<D.STAM.max?' <i>↑ descansando</i>':'')+' · Alma '+Math.floor(S.soul)+(TR?' · <i>entrenando '+TR.x.c+'</i>':'')};
X.update=dt=>{const S=SS(),C=CC();if(!S||S.dead&&!S.set)return;clk+=dt;if(runeCd>0)runeCd-=dt;
 for(const cp of CP){cp.t+=dt;if(cp.mk){cp.mk.scale.setScalar(1+.14*Math.sin(clk*4));cp.mk.visible=!cpEmpty(cp)}}
 if(xpWin>0){xpWin-=dt;S.stam=Math.max(0,S.stam-dt/60)}
 restT-=dt;if(restT<=0){restT=.6;restK=restPlace()}
 if(restK&&xpWin<=0&&S.stam<D.STAM.max)S.stam=Math.min(D.STAM.max,S.stam+dt/60/(S.stam<D.STAM.full?3:6));
 S.soul=Math.min(D.SOUL.max,S.soul+dt/D.SOUL.regen);
 trainStep(dt);
 visT-=dt;if(visT<=0){visT=1;const P=C.PL;for(const t of C.towns){if(t.cave||t.ruin||S.vis[t.id])continue;if(Math.hypot(P.x-t.x,P.z-t.y)<t.radius*.9){S.vis[t.id]=1;toast('Portal desbloqueado: '+t.name,'#9cf')}}}
 houseT-=dt;if(houseT<=0){houseT=5;const now=Date.now();for(const id in S.houses){if(S.houses[id].until<=now){const b=C.homes&&C.homes().get(id),tn=b?townNear({x:b.x0,z:b.y0},200):null,dep=S.depot[tn?tn.id:'x']=S.depot[tn?tn.id:'x']||[];for(const x of S.houses[id].items||[])stash(dep,x);delete S.houses[id];toast('Se venció el alquiler de tu casa; tus cosas pasaron al depósito','#fa8')}}}
 placeT-=dt;if(placeT<=0){placeT=2;ensureTraining();ensurePorts();const P=C.PL;for(const o of portsOf()){if(!S.vis['p:'+o.id]&&Math.hypot(P.x-o.x,P.z-o.y)<9){S.vis['p:'+o.id]=1;toast('Muelle descubierto: '+o.name,'#9cf')}}}
 // paneles abiertos que dependen del tiempo
 if(P2&&P2.k==='loot'&&!canLoot(P2.cp)&&R.I.isOpen()&&Math.floor(P2.cp.t*2)%2===0)lootUI(P2.cp)};
/* ---------- munecos y estatuas por ciudad ---------- */
function ensureTraining(){const C=CC(),P=C.PL;if(!C.makeProp||!C.blockedAt||!C.bAt)return;
 for(const t of C.towns){if(t.cave||t.ruin||DONE.has(t.id))continue;if(Math.hypot(P.x-t.x,P.z-t.y)>60)continue;
  const free=(x,z)=>{for(let dx=-1;dx<=1;dx++)for(let dz=-1;dz<=1;dz++){if(C.blockedAt(x+dx,z+dz))return false;const b=C.bAt(x+dx+.5,z+dz+.5);if(b)return false}return true};
  // chunks cargados alrededor?
  if(C.blockedAt(Math.floor(t.x),Math.floor(t.y))&&C.blockedAt(Math.floor(t.x)+4,Math.floor(t.y)+4))continue;
  const spots=[];for(let r=7;r<=22&&spots.length<2;r++){for(let a=0;a<36&&spots.length<2;a++){const an=(a*37%36)/36*6.283,x=Math.floor(t.x+Math.cos(an)*r),z=Math.floor(t.y+Math.sin(an)*r);if(free(x,z)&&!spots.some(s=>Math.hypot(s[0]-x,s[1]-z)<4))spots.push([x,z])}}
  if(spots.length<2)continue;DONE.add(t.id);
  const mk=(id,k,label,verb,s,ry)=>{const m=C.makeProp(id,s[0]+.5,s[1]+.5,ry);DYN.push({k,label,verb,x:s[0]+.5,z:s[1]+.5,m,town:t.id});C.block(s[0],s[1],true)};
  mk('train_dummy','dummy','Muñeco de entrenamiento','Entrenar en',spots[0],Math.PI*.15);mk('train_statue','statue','Estatua de entrenamiento','Usar',spots[1],Math.PI*.9)}}
X.dyn=DYN;X.CP=CP;X.PARTY=PARTY;
})();
