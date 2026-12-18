// ---------- Muerte, cadaveres con botin y bendiciones ----------
const CORPSES=[];
// el botin de cada monstruo queda en su cadaver durante un rato
const _dl=dropLoot;dropLoot=function(m){const n0=LOOT.length;_dl(m);const its=LOOT.splice(n0).map(l=>({k:l.k,n:l.n,e:l.e}));
 if(its.length)CORPSES.push({x:m.x,y:m.y,items:its,t:0,ttl:m.boss?300:150,own:'m',sh:0,man:0})};
const _drl=drawLoot;drawLoot=function(camx,camy){g.font='14px sans-serif';g.textAlign='center';for(const c of CORPSES){const x=c.x*TS-camx,y=c.y*TS-camy;if(x<-30||y<-30||x>cv.width+30||y>cv.height+30)continue;
  g.globalAlpha=c.ttl-c.t<10?(Math.floor(c.t*6)%2?.3:1):1;g.fillText(c.own==='p'?'⚰️':'🦴',x,y);if(c.items.length&&c.own!=='p'){g.globalAlpha=.9;g.font='9px sans-serif';g.fillText('✨',x+9,y-6);g.font='14px sans-serif'}}g.globalAlpha=1;_drl(camx,camy)};
// ----- ventana de botin -----
let CORN=null;
(function(){const d=document.createElement('div');d.id='uCor';d.style.cssText='position:fixed;left:50%;transform:translateX(-50%);top:42%;min-width:190px;max-width:80vw;background:#0b0e14f0;border:2px solid #fff4;border-radius:12px;padding:8px 10px;color:#fff;font:12px monospace;z-index:30;display:none';document.body.appendChild(d)})();
const corEl=()=>document.getElementById('uCor');
function takeItem(ci,ii){const c=CORPSES[ci];if(!c)return;const it=c.items[ii];if(!it)return;
 if(it.k!=='g'&&capUsed()+wOf(it.k)*it.n>capMax()){say('Muy pesado: suelta o vende cosas');return}
 if(it.k==='g'){GOLD+=it.n;fxText(P.x,P.y-1.2,'+'+it.n+' oro','#ffd23c')}else{INV[it.k]=(INV[it.k]||0)+it.n;fxText(P.x,P.y-1.2,'+'+it.k,'#9f9')}
 c.items.splice(ii,1);saveInv();invUp();corRender()}
function takeAll(ci){const c=CORPSES[ci];if(!c)return;for(let i=c.items.length-1;i>=0;i--)takeItem(ci,0);if(!c.items.length)corClose()}
function corClose(){const c=CORPSES[CORN];if(c)c.man=1;CORN=null;corEl().style.display='none'}
function corRender(){const el=corEl();const c=CORPSES[CORN];if(!c||!c.items.length){CORN=null;el.style.display='none';return}
 let h='<b>'+(c.own==='p'?'⚰️ Tu cuerpo':'🦴 Botín')+'</b> <span style="float:right;cursor:pointer" onclick="corClose()">✖</span>';
 c.items.forEach((it,i)=>{h+=`<div style="display:flex;justify-content:space-between;gap:10px;margin-top:4px"><span>${it.e} ${it.k==='g'?it.n+' monedas':it.k+(it.n>1?' ×'+it.n:'')}</span><button class="btn" onclick="takeItem(${CORPSES.indexOf(c)},${i})">Tomar</button></div>`});
 h+=`<div style="margin-top:6px;display:flex;justify-content:space-between;align-items:center"><button class="btn" onclick="takeAll(${CORPSES.indexOf(c)})">Tomar todo</button><label style="font-size:10px"><input type="checkbox" ${MG.auto?'checked':''} onchange="MG.auto=this.checked;saveMg()"> auto</label></div>`;el.innerHTML=h;el.style.display='block'}
function corTick(dt){for(let i=CORPSES.length-1;i>=0;i--){const c=CORPSES[i];c.t+=dt;if(c.t>c.ttl||!c.items.length){if(CORN===i)corClose();CORPSES.splice(i,1);CORN=null;corEl().style.display='none'}}
 let best=-1,bd=1.3;CORPSES.forEach((c,i)=>{if(!c.items.length)return;const d=Math.hypot(c.x-P.x,c.y-P.y);if(d<bd){bd=d;best=i}});
 const busy=SHOP||document.getElementById('uWin')&&document.getElementById('uWin').classList.contains('open');
 if(best>=0&&!busy){const c=CORPSES[best];if(MG.auto||c.own==='p'&&0){CORN=best;takeAll(best);CORN=null;corEl().style.display='none';return}if(CORN!==best&&!c.man){CORN=best;corRender()}}
 else if(CORN!==null){const c=CORPSES[CORN];if(!c||Math.hypot(c.x-P.x,c.y-P.y)>2.4||busy){if(c)c.man=0;CORN=null;corEl().style.display='none'}}}
const _sc=simCombat;simCombat=function(dt){_sc(dt);try{corTick(dt)}catch(e){}};
// ----- bendiciones (se pierden al morir) -----
if(typeof MG.bless!=='number')MG.bless=0;
const BLN=['del Sol','de la Luna','del Mar','de la Tierra','del Viento'];
const blPrice=()=>Math.min(2000,Math.max(0,LV-30)*20+(LV>30?200:0));
function buyBless(){if(MG.bless>=5)return;const p=blPrice();const need=5-MG.bless;if(GOLD<p*need){say('Te faltan monedas');return}GOLD-=p*need;MG.bless=5;say('Recibiste las 5 bendiciones');saveMg();saveInv();renderShop();invUp()}
const _rsb=renderShop;renderShop=function(){_rsb();if(!SHOP||SHOP.tipo!=='ben'||SHT!=='t')return;const p=blPrice(),need=5-MG.bless;
 let h=`<div style="margin-top:10px;font-weight:bold">Bendiciones (${MG.bless}/5)</div><div style="opacity:.8;font-size:11px">Cada una reduce un 8 % la pérdida de experiencia y habilidades, y un 20 % la probabilidad de perder objetos. Se pierden al morir. Hasta el nivel 30 son gratis.</div>`;
 h+=BLN.map((n,i)=>`<div style="margin-top:3px">${i<MG.bless?'✅':'⬜'} Bendición ${n}</div>`).join('');
 h+=need?`<div class="row"><span>Pedir las que te faltan<small> ${p} 🪙 cada una</small></span><button ${GOLD<p*need?'disabled':''} onclick="buyBless()">${p*need} 🪙</button></div>`:'<div style="color:#9f9;margin-top:6px">Estás completamente bendecido ✔</div>';
 $('shopb').innerHTML+=h};
let benDone=false;function addPriests(){if(benDone)return;benDone=true;const nm=['Aurelia','Benedicto','Clemente','Dalila','Eusebio','Faustina','Gaspar','Hilaria','Ignacio','Jovita','Lázaro','Marcela','Nicanor','Olalla','Plácido','Rosalía','Sabino','Tecla','Urbano','Valeria'];let k=0;
 for(let i=0;i<META.towns.length;i++){const t=META.towns[i];if(!t[4])continue;NPCS.push({n:'Sacerdote '+nm[k++%nm.length]+' · Templo',tipo:'ben',sp:4,ox:-8,oy:5,town:i,stock:[],txt:'La luz te guarde, viajero. Las bendiciones suavizan el golpe de la muerte. No olvides que se pierden cuando caes.'})}}
const _inb=initNpcs;initNpcs=function(){addPriests();_inb()};
// ----- muerte -----
function onDeath(){const nb=MG.bless||0,pl=.10*(MG.promo?.7:1)*(1-.08*nb),ir=1-.2*nb,lost=[],sk=[];
 const xl=Math.floor(TXP*pl);TXP-=xl;
 for(const k of Object.keys(SK)){const s=SK[k],base=k==='mag'?0:10,need=skNeed(k,s.l),before=s.l;s.t-=pl*need*3;while(s.t<0&&s.l>base){s.l--;s.t+=skNeed(k,s.l)}if(s.t<0)s.t=0;if(s.l<before)sk.push(SKN[k]+' '+before+' → '+s.l)}
 const eqLost=[];for(const sl of Object.keys(EQ)){const id=EQ[sl];if(id&&Math.random()<.10*ir){const it=ITEMS[id];EQ[sl]='';lost.push({k:it.n,n:1,e:it.e})}}
 for(const k of Object.keys(INV)){const n=INV[k];let q=0;for(let i=0;i<n;i++)if(Math.random()<.12*ir)q++;if(q){INV[k]-=q;if(INV[k]<=0)delete INV[k];lost.push({k,n:q,e:emo(k)})}}
 MG.bless=0;setLevel(false);recalc(true);HP=MAXHP;MP=MAXMP;saveMg();saveInv();
 if(lost.length)CORPSES.push({x:P.x,y:P.y,items:lost,t:0,ttl:900,own:'p',sh:0,man:0});
 const dx=P.x,dy=P.y;P.x=1033;P.y=1293;MON.length=0;TARGET=null;PATH=null;invUp();
 const el=document.createElement('div');el.style.cssText='position:fixed;inset:0;background:#000b;z-index:50;display:flex;align-items:center;justify-content:center;padding:16px';
 el.innerHTML=`<div style="background:#120c10;border:2px solid #a33;border-radius:14px;padding:16px;max-width:340px;color:#fff;font:13px monospace;line-height:1.5"><div style="font-size:18px;font-weight:bold;color:#f88">Has muerto</div><div>Experiencia perdida: <b>${xl}</b></div>${sk.length?'<div>Habilidades: '+sk.join(' · ')+'</div>':''}<div>${nb?'Tus '+nb+' bendiciones amortiguaron el golpe, pero se han consumido.':'Sin bendiciones: la pérdida fue completa.'}</div>${lost.length?'<div>Perdiste '+lost.length+' tipo(s) de objeto: están en tu cuerpo, en el lugar donde caíste, durante 15 min.</div>':'<div>No perdiste ningún objeto.</div>'}<div style="margin-top:6px;opacity:.7">Ahora estás en el templo de Puerto Alba.</div><button class="btn" style="margin-top:10px;width:100%" onclick="this.parentNode.parentNode.remove()">Seguir</button></div>`;document.body.appendChild(el)}
