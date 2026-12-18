// Bloque 4: grupos, gremios, chat, amigos y posicion guardada
(function(){
const SOK='pm_so';let SO={party:[],fr:[],my:null,gm:null,rec:{},log:[]};
try{Object.assign(SO,JSON.parse(localStorage.getItem(SOK)||'{}'))}catch(e){}
const soSave=()=>{try{localStorage.setItem(SOK,JSON.stringify({party:SO.party,fr:SO.fr,my:SO.my,gm:SO.gm,rec:SO.rec,log:SO.log.slice(-30)}))}catch(e){}};
window.SO=SO;{const st=document.createElement('style');st.textContent='@media(max-width:420px){#uMenu{gap:3px}#uMenu button{width:30px;height:30px;font-size:15px}}';document.head.appendChild(st)}
const GN=[['Lobos del Alba','LDA'],['Guardia Roja','GR'],['Hijos del Roble','HR'],['Sombra Errante','SE'],['Llama Dorada','LD']];
const gOf=b=>SO.rec[b.id]!==undefined?SO.rec[b.id]:(b.id%8<5?b.id%8:null);
const gInfo=g=>g==='P'?(SO.my?[SO.my.name,SO.my.tag]:null):(g!==null&&g!==undefined?GN[g]:null);
const inParty=b=>SO.party.includes(b.id);
const byId=id=>BR.find(b=>b.id===id);
const online=b=>BOTA.some(a=>a.id===b.id)||((b.id*13+Math.floor(Date.now()/600000)*7)%5)>1;
const VN={g:'Guerrero',a:'Arquero',m:'Mago',s:'Sanador'};
const esc=s=>String(s).replace(/[<>&"]/g,'');
gtag=function(b){const g=gInfo(gOf(b));return (inParty(b)?'★':'')+(g?'['+g[1]+'] ':'')};
// ---- chat ----
const CC={Local:'#ddd',Gremio:'#7fe08a',Grupo:'#7ab8ff',Privado:'#f9a8ff'};
function clog(ch,from,t){SO.log.push({ch,from,t});if(SO.log.length>60)SO.log.shift();soSave();if(ch!=='Local')logAdd('['+ch+'] '+from+': '+t);refreshLog()}
function refreshLog(){const e=document.getElementById('soLog');if(e){e.innerHTML=logH();e.scrollTop=e.scrollHeight}}
const logH=()=>SO.log.slice(-40).map(l=>`<div style="color:${CC[l.ch]||'#ddd'}"><b>[${l.ch}]</b> ${esc(l.from)}: ${esc(l.t)}</div>`).join('')||'<div style="opacity:.5">Sin mensajes todavía.</div>';
const RP=[[/hola|buenas|hey|ola|saludos/i,['hola!','buenas!','ey, qué tal','hola, ¿cazando?']],[/vend|compr|trade|cambio/i,['yo ando sin nada, perdón','¿qué buscas?','pregunta en el mercado del pueblo']],[/party|grupo|equipo|team|invit/i,['invítame desde Social','dale, avisa','ahora ando ocupado']],[/ayuda|help|como|cómo|donde|dónde/i,['mira la Guía ❓','los pueblos tienen maestro y mago','cuidado con la noche en el campo']],[/gracias|thx/i,['de nada','tranqui','😉']],[/gremio|guild/i,['hay varios gremios, mira en Social','yo estoy en uno, es buena gente']]];
const DEF=['jaja','jeje ok','👍','ajá','sí, claro'];
function reply(b,txt,ch,delay){setTimeout(()=>{if(b.dead&&!b.isBot===false)return;let r=null;for(const [re,ls] of RP)if(re.test(txt)){r=ls[Math.floor(Math.random()*ls.length)];break}if(!r&&Math.random()<.4)r=DEF[Math.floor(Math.random()*DEF.length)];if(!r)return;if(ch==='Local'){if(BOTA.includes(b))bsay(b,r);clog('Local',b.n,r)}else clog(ch,b.n,r)},delay)}
window.soSend=function(){const i=document.getElementById('soIn');if(!i)return;let t=i.value.trim();if(!t)return;i.value='';const ch=window.SOCH||'Local';
 if(t[0]==='@'){const m=t.match(/^@(\S+)\s+(.+)/);if(!m){clog('Privado','Sistema','Usa: @nombre mensaje');return}const b=BR.find(x=>x.n.toLowerCase()===m[1].toLowerCase());if(!b){clog('Privado','Sistema','No existe «'+esc(m[1])+'»');return}clog('Privado','Tú → '+b.n,m[2]);if(online(b))reply(b,m[2],'Privado',1500+Math.random()*2500);else clog('Privado','Sistema',b.n+' no está conectado.');return}
 if(ch==='Local'){clog('Local',window.PNAME||'Tú',t);for(const b of BOTA)if(Math.hypot(b.x-P.x,b.y-P.y)<12&&Math.random()<.5)reply(b,t,'Local',1200+Math.random()*3000)}
 else if(ch==='Gremio'){if(SO.gm===null){clog('Gremio','Sistema','No tienes gremio.');return}clog('Gremio',window.PNAME||'Tú',t);const ms=BR.filter(b=>gOf(b)===SO.gm&&online(b));for(const b of ms.slice(0,2))reply(b,t,'Gremio',1500+Math.random()*3000)}
 else{if(!SO.party.length){clog('Grupo','Sistema','No tienes grupo.');return}clog('Grupo',window.PNAME||'Tú',t);for(const id of SO.party.slice(0,2)){const b=byId(id);b&&reply(b,t,'Grupo',1200+Math.random()*2500)}}};
// ---- grupo ----
const MAXP=6;
function elig(){const L=[LV,...SO.party.map(i=>byId(i)).filter(b=>b&&BOTA.some(a=>a.id===b.id)).map(b=>b.lv)];return Math.max(...L)}
function share(total,srcBot){const act=SO.party.map(byId).filter(b=>b&&BOTA.some(a=>a.id===b.id&&!a.dead&&Math.hypot(a.x-P.x,a.y-P.y)<30));if(!act.length)return{p:total};const mx=Math.max(LV,...act.map(b=>b.lv)),min=Math.ceil(mx*2/3);const mem=[];if(LV>=min)mem.push('p');for(const b of act)if(b.lv>=min)mem.push(b);const n=Math.max(1,mem.length),each=Math.round(total*(1+.15*(n-1))/n);const out={p:0,n};if(mem.includes('p'))out.p=each;for(const b of mem)if(b!=='p'){const a=BR.find(x=>x.id===b.id);a.xp+=each;const ba=BOTA.find(x=>x.id===b.id);if(ba)ba.xp=a.xp}return out}
partyXP=function(x){if(!SO.party.length)return x;const r=share(x);if(r.p===0&&!window._noShM){window._noShM=1;say('Tu nivel es muy bajo para compartir experiencia con este grupo.');setTimeout(()=>window._noShM=0,20000)}return r.p};
window.soInv=function(id){const b=byId(id);if(!b)return;if(SO.party.includes(id)){return}if(SO.party.length>=MAXP-1){say('Tu grupo está lleno.');return}
 if(b.pk&&b.hostile){say(b.n+' no quiere unirse.');return}if(b.lv<LV*2/3||b.lv>LV*1.5){clog('Privado',b.n,b.lv<LV*2/3?'Mi nivel es muy bajo para tu grupo.':'Mi nivel es muy alto, mejor otro día.');return}
 if(!online(b)||Math.random()<.25){clog('Privado',b.n,online(b)?'Ahora no puedo, gracias.':'(no está conectado)');return}
 SO.party.push(id);soSave();clog('Grupo','Sistema',b.n+' se unió al grupo.');winRender()};
window.soKick=function(id){SO.party=SO.party.filter(x=>x!==id);const a=BOTA.find(x=>x.id===id);if(a){a.life=Math.min(a.life,5)}soSave();winRender()};
window.soDis=function(){SO.party=[];soSave();clog('Grupo','Sistema','Grupo disuelto.');winRender()};
const _bAI=botAI;botAI=function(b,dt){if(!inParty(b)){_bAI(b,dt);return}
 b.life=300;const dP=Math.hypot(b.x-P.x,b.y-P.y);if(inTown(P.x,P.y,0)||dP>9||(b.tgt&&Math.hypot(b.tgt.x-P.x,b.tgt.y-P.y)>14)){if(b.tgt){b.tgt.bt=null;b.tgt=null}b.st='hunt';if(dP>3){bmove(b,P.x,P.y,3.4,dt)}else b.mv=false;b.sp&&(b.sp.l-=dt)<=0&&(b.sp=null);return}
 b.st='hunt';const x0=b.xp,k0=b.kills;_bAI(b,dt);if(b.kills>k0){const gain=b.xp-x0;b.xp=x0;const r=share(gain,b);const a=BR.find(z=>z.id===b.id);if(r.p>0){TXP+=r.p}if(Math.random()<.3)bsay(b,'¡listo!')}};
function ensureParty(){for(const id of SO.party){const r=byId(id);if(!r||BOTA.some(a=>a.id===id)||r.cool>Date.now())continue;let x=P.x+(Math.random()*4-2),y=P.y+(Math.random()*4-2);if(!bfree(x,y)){x=P.x;y=P.y+1}
 const mh=bmhp(r);Object.assign(r,{isBot:1,t:0,x,y,dir:2,mv:false,stuck:0,hp:mh,mhp:mh,dead:0,fl:0,st:'hunt',home:[x,y],wt:1,life:300,pots:3+Math.floor(r.lv/8),inv:0,sp:null,foe:null,hostile:0,cast:0,lg:0,lootT:0,lastHit:0,tgt:null});BOTA.push(r)}}
// ---- gremios ----
window.soGNew=function(){const n=(document.getElementById('gnN')||{}).value||'',t=(document.getElementById('gnT')||{}).value||'';if(SO.gm!==null){say('Ya tienes gremio.');return}if(LV<8){say('Necesitas nivel 8.');return}if(n.trim().length<4||t.trim().length<2){say('Nombre (4+ letras) y etiqueta (2 a 4).');return}if(GOLD<1000){say('Cuesta 1.000 🪙.');return}
 GOLD-=1000;SO.my={name:esc(n.trim()).slice(0,22),tag:esc(t.trim().toUpperCase()).slice(0,4)};SO.gm='P';saveInv();soSave();clog('Gremio','Sistema','Fundaste «'+SO.my.name+'».');winRender()};
window.soGJoin=function(i){if(SO.gm!==null){say('Sal de tu gremio primero.');return}if(LV<10){clog('Gremio','Sistema','Los gremios piden nivel 10.');return}SO.gm=i;soSave();clog('Gremio','Sistema','Entraste a «'+GN[i][0]+'».');winRender()};
window.soGInv=function(id){const b=byId(id);if(!b||SO.gm!=='P')return;if(gOf(b)!==null&&gOf(b)!==undefined&&gOf(b)!=='P'){clog('Privado',b.n,'Ya estoy en un gremio.');return}if(!online(b)||Math.random()<.3){clog('Privado',b.n,'Ahora no, gracias.');return}SO.rec[id]='P';soSave();clog('Gremio','Sistema',b.n+' se unió al gremio.');winRender()};
window.soGLeave=function(){if(SO.gm==='P'){for(const k in SO.rec)if(SO.rec[k]==='P')delete SO.rec[k];SO.my=null}SO.gm=null;soSave();clog('Gremio','Sistema','Saliste del gremio.');winRender()};
// ---- amigos ----
window.soFAdd=function(id){if(id===undefined){const n=((document.getElementById('frN')||{}).value||'').trim().toLowerCase();const b=BR.find(x=>x.n.toLowerCase()===n);if(!b){say('No existe ese jugador.');return}id=b.id}if(!SO.fr.includes(id)&&SO.fr.length<50)SO.fr.push(id);soSave();winRender()};
window.soFDel=function(id){SO.fr=SO.fr.filter(x=>x!==id);soSave();winRender()};
let onSt={};function friendTick(){for(const id of SO.fr){const b=byId(id);if(!b)continue;const o=online(b);if(onSt[id]!==undefined&&onSt[id]!==o)say(b.n+(o?' se conectó.':' se desconectó.'));onSt[id]=o}}
// ---- ventana ----
window.SOT=window.SOT||'party';window.SOCH=window.SOCH||'Local';
window.soT=function(k){SOT=k;winRender()};window.soCh=function(c){SOCH=c;winRender()};
const row=(l,r)=>`<div style="display:flex;align-items:center;gap:6px;padding:4px 0;border-bottom:1px solid #fff1"><div style="flex:1;min-width:0">${l}</div>${r}</div>`;
const btn=(t,f)=>`<button class="btn" style="padding:3px 8px;font-size:11px" onclick="${f}">${t}</button>`;
const near=()=>BOTA.filter(b=>!b.dead&&Math.hypot(b.x-P.x,b.y-P.y)<16);
const bl=b=>`<b>${gtag(b)}${esc(b.n)}</b> <span style="opacity:.7">Nv ${b.lv} ${VN[b.voc]||''}</span>`;
function inp(id,ph,w){return `<input id="${id}" placeholder="${ph}" maxlength="22" style="${w};background:#0006;border:1px solid #fff4;color:#fff;border-radius:6px;padding:5px;font-size:12px">`}
rSo=function(){const T=[['party','Grupo'],['guild','Gremio'],['fr','Amigos'],['chat','Chat']];let h='<div style="display:flex;gap:4px;margin-bottom:8px">'+T.map(t=>`<button class="btn" style="flex:1;padding:5px 2px;font-size:12px;${SOT===t[0]?'border-color:#ffe060':''}" onclick="soT('${t[0]}')">${t[1]}</button>`).join('')+'</div>';
 if(SOT==='party'){const ms=SO.party.map(byId).filter(Boolean);h+=`<div style="opacity:.75;font-size:11px">Los miembros te siguen, cazan contigo y comparten experiencia (+15 % por cada extra). Todos deben tener al menos 2/3 del nivel más alto. Máximo ${MAXP}.</div><h5>Tu grupo (${ms.length+1}/${MAXP})</h5>`+row(`<b>Tú</b> <span style="opacity:.7">Nv ${LV}</span>`,'')+ms.map(b=>row(bl(b)+(BOTA.some(a=>a.id===b.id)?'':' <span style="opacity:.5">(llegando)</span>'),btn('Echar',`soKick(${b.id})`))).join('')+(ms.length?`<div style="margin-top:6px">${btn('Disolver grupo','soDis()')}</div>`:'')+'<h5>Cerca de ti</h5>'+(near().filter(b=>!inParty(b)).map(b=>row(bl(b),btn('Invitar',`soInv(${b.id})`))).join('')||'<div style="opacity:.5">Nadie cerca.</div>')}
 else if(SOT==='guild'){const g=gInfo(SO.gm);if(g){const ms=BR.filter(b=>gOf(b)===SO.gm);h+=`<h5>${esc(g[0])} [${esc(g[1])}]</h5><div style="opacity:.75;font-size:11px">${SO.gm==='P'?'Eres el líder.':'Eres miembro.'} ${ms.length+1} miembros, ${ms.filter(online).length} en línea. El chat de gremio está en la pestaña Chat.</div>`+row('<b>Tú</b>'+(SO.gm==='P'?' · Líder':''),'')+ms.slice(0,30).map(b=>row(bl(b)+(online(b)?' <span style="color:#7f7">●</span>':' <span style="opacity:.4">○</span>'),SO.gm==='P'?btn('Echar',`delete SO.rec[${b.id}];SO.rec[${b.id}]=null;soGKick(${b.id})`):'')).join('')+`<div style="margin-top:6px">${btn(SO.gm==='P'?'Disolver gremio':'Salir del gremio','soGLeave()')}</div>`;if(SO.gm==='P')h+='<h5>Reclutar (cerca)</h5>'+(near().filter(b=>gOf(b)===null||gOf(b)===undefined).map(b=>row(bl(b),btn('Invitar',`soGInv(${b.id})`))).join('')||'<div style="opacity:.5">Nadie sin gremio cerca.</div>')}
 else{h+='<div style="opacity:.75;font-size:11px">Entra a un gremio (nivel 10) o funda el tuyo (nivel 8, 1.000 🪙).</div><h5>Gremios del mundo</h5>'+GN.map((g,i)=>row(`<b>${g[0]}</b> [${g[1]}] <span style="opacity:.6">${BR.filter(b=>gOf(b)===i).length} miembros</span>`,btn('Unirme',`soGJoin(${i})`))).join('')+'<h5>Fundar un gremio</h5><div style="display:flex;gap:4px;flex-wrap:wrap">'+inp('gnN','Nombre','flex:1;min-width:110px')+inp('gnT','Tag','width:54px')+btn('Fundar','soGNew()')+'</div>'}}
 else if(SOT==='fr'){h+='<div style="display:flex;gap:4px">'+inp('frN','Nombre exacto','flex:1')+btn('Añadir','soFAdd()')+'</div><h5>Amigos ('+SO.fr.length+')</h5>'+(SO.fr.map(byId).filter(Boolean).map(b=>{const o=online(b);return row(bl(b)+(o?' <span style="color:#7f7">● en línea</span>':' <span style="opacity:.45">○ desconectado</span>'),(o&&!inParty(b)?btn('Grupo',`soInv(${b.id})`):'')+btn('✕',`soFDel(${b.id})`))}).join('')||'<div style="opacity:.5">Aún no tienes amigos.</div>')+'<h5>Cerca de ti</h5>'+(near().filter(b=>!SO.fr.includes(b.id)).map(b=>row(bl(b),btn('Añadir',`soFAdd(${b.id})`))).join('')||'<div style="opacity:.5">Nadie cerca.</div>')}
 else{h+='<div style="display:flex;gap:4px;margin-bottom:6px">'+['Local','Gremio','Grupo'].map(c=>`<button class="btn" style="flex:1;padding:4px;font-size:12px;${SOCH===c?'border-color:'+CC[c]:''}" onclick="soCh('${c}')">${c}</button>`).join('')+`</div><div id="soLog" style="height:180px;overflow:auto;background:#0005;border-radius:8px;padding:6px;font-size:11.5px;line-height:1.4">${logH()}</div><div style="display:flex;gap:4px;margin-top:6px"><input id="soIn" placeholder="Escribe en ${SOCH}… (@nombre = privado)" maxlength="120" style="flex:1;background:#0006;border:1px solid #fff4;color:#fff;border-radius:6px;padding:6px;font-size:12px" onkeydown="event.stopPropagation();if(event.key==='Enter')soSend()" onkeyup="event.stopPropagation()">${btn('Enviar','soSend()')}</div>`}
 return h};
window.soGKick=function(id){soSave();winRender()};
// no re-render periodico que robe el foco: la pestana social solo se redibuja por acciones
// ---- tick ----
let sT=0,gT=40;const _sc3=simCombat;simCombat=function(dt){_sc3(dt);try{sT+=dt;if(sT>=3){sT=0;ensureParty();friendTick();
  try{localStorage.setItem('pm_pos',JSON.stringify({x:Math.round(P.x*10)/10,y:Math.round(P.y*10)/10}))}catch(e){}}
 gT-=dt;if(gT<=0){gT=40+Math.random()*60;if(SO.gm!==null){const ms=BR.filter(b=>gOf(b)===SO.gm&&online(b));if(ms.length&&Math.random()<.7)clog('Gremio',ms[Math.floor(Math.random()*ms.length)].n,['¿alguien caza?','buen día, gremio','encontré un buen sitio de caza','cuidado con los bandidos','ayer subí de nivel'][Math.floor(Math.random()*5)])}}
 }catch(e){window.__lifeErr=(window.__lifeErr||'')+'so:'+e.message+'\n'}};
addEventListener('pagehide',()=>{try{localStorage.setItem('pm_pos',JSON.stringify({x:P.x,y:P.y}))}catch(e){}});
addEventListener('beforeunload',()=>{try{localStorage.setItem('pm_pos',JSON.stringify({x:P.x,y:P.y}))}catch(e){}});
})();
