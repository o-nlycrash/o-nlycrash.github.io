/* RPG de Mundo de Alba: personaje, combate, inventario, botin, tiendas, banco, misiones, invasiones, guardado e interfaz. */
(function(){
const D=window.RPGD,I=D.ITEMS,$=id=>document.getElementById(id),rnd=D.calc.rnd,ri=(a,b)=>Math.floor(a+Math.random()*(b-a+1));
const SKEYS=['melee','dist','shield','mag'];
let C=null,S=null,VOC='caballero';
const R={};window.RPG=R;
/* ================= estado ================= */
function fresh(v){const V=D.VOC[v];const s={v,xp:0,lvl:1,hp:D.maxHp(v,1),mp:D.maxMp(v,1),gold:60,bank:0,
 sk:{melee:{l:10,p:0},dist:{l:10,p:0},shield:{l:10,p:0},mag:{l:v==='hechicero'||v==='druida'?2:0,p:0}},
 inv:[],eq:{},q:{},kills:0,deaths:0,t:0,raidT:300,seed:Date.now(),stam:2520,soul:40,depot:{},mail:[],houses:{},vis:{},set:{ql:1},off:null,last:Date.now()};
 s.eq.arma={id:V.wpn,r:0};if(V.shield)s.eq.escudo={id:V.shield,r:0};
 s.inv=new Array(12).fill(null);
 const add=(id,q)=>{s.inv[s.inv.findIndex(x=>!x)]=I[id].st?{id,q}:{id,r:0}};
 add('pocion_vida_p',5);add('pan',4);if(v==='hechicero'||v==='druida'||v==='paladin'||v==='monje')add('pocion_mana_p',3);if(v==='paladin')add('flecha',80);
 return s}
function save(){try{const _P=C&&C.PL;if(_P&&_P.V&&_P.V.setWeapon){_P.V.setWeapon(S.eq&&S.eq.arma?S.eq.arma.id:null);const _w=S.eq&&S.eq.arma?D.ITEMS[S.eq.arma.id]:null;_P.V.setShield(S.eq&&S.eq.escudo&&!(_w&&_w.cls==='dist')?S.eq.escudo.id:null)}}catch(e){}try{S.t=S.t||0;S.last=Date.now();localStorage.setItem('mundo_rpg_'+VOC,JSON.stringify(S))}catch(e){}}
function load(v){try{const j=localStorage.getItem('mundo_rpg_'+v);if(j){const s=JSON.parse(j);if(s&&s.v===v&&s.sk&&s.inv)return s}}catch(e){}return fresh(v)}
/* ================= calculos ================= */
const itm=x=>x?I[x.id]:null,rar=x=>x&&x.r?D.RARITY[x.r].m:1;
const eqBonus=k=>{let t=0;for(const sl in S.eq){const x=S.eq[sl];if(!x)continue;const d=I[x.id];if(d[k])t+=d[k]*rar(x)}return t};
const armor=()=>{let a=eqBonus('arm');if(S.buf&&S.buf.arm&&S.buf.arm.t>0)a+=S.buf.arm.v;return a};
const maxHp=()=>Math.round(D.maxHp(VOC,S.lvl)+eqBonus('hp'));
const maxMp=()=>Math.round(D.maxMp(VOC,S.lvl)+eqBonus('mp'));
const bagSlots=()=>12+(S.eq.mochila?I[S.eq.mochila.id].slots:0);
const weight=()=>{let w=0;for(const x of S.inv)if(x)w+=I[x.id].w*(x.q||1);for(const sl in S.eq){const x=S.eq[sl];if(x)w+=I[x.id].w}return w};
const cap=()=>D.capOf(VOC,S.lvl);
const weapon=()=>{const x=S.eq.arma;if(!x)return{cls:'melee',atk:3,rng:1.7,spd:1.0,mul:1};const d=I[x.id];return{cls:d.cls,atk:d.atk*rar(x),rng:d.rng,spd:d.spd,amo:d.amo,n:d.n}};
const shieldDef=()=>{const x=S.eq.escudo;return x?I[x.id].def*rar(x):0};
function buffMul(){return 1+(S.buf&&S.buf.atk&&S.buf.atk.t>0?S.buf.atk.v:0)}
R.state=()=>S;R.maxHp=maxHp;R.maxMp=maxMp;R.armor=armor;R.weight=weight;R.cap=cap;R.weapon=weapon;
/* ================= mensajes ================= */
function toast(t,c){const e=document.createElement('div');e.textContent=t;if(c)e.style.color=c;const b=$('toast');b.appendChild(e);while(b.children.length>5)b.firstChild.remove();setTimeout(()=>e.remove(),4200)}
R.toast=toast;
const num=(t,x,z,c,dy)=>C.ftext(t,x,dy||2.2,z,c);
/* ================= experiencia y habilidades ================= */
function addXp(n){if(n<=0)return;S.xp+=n;let up=false;while(S.lvl<D.MAXLV&&S.xp>=D.xpFor(S.lvl+1)){S.lvl++;up=true;}
 if(up){snd('level');S.hp=maxHp();S.mp=maxMp();C.banner('Nivel '+S.lvl,'¡Subiste de nivel!');toast('Nivel '+S.lvl+': vida y maná al máximo','#ffe27a');
  const sp=D.SPELLS[VOC].filter(s=>s.lv===S.lvl);for(const s of sp)toast('Nuevo hechizo: '+s.n,'#b8e0ff')}
 num('+'+n+' xp',C.PL.x,C.PL.z,'#9cf',2.8)}
function train(k,pts){const s=S.sk[k];s.p+=pts;let up=false;while(s.p>=D.skNeed(VOC,k,s.l)){s.p-=D.skNeed(VOC,k,s.l);s.l++;up=true}
 if(up){toast(D.SKN[k]+' sube a '+s.l,'#ffd27a');num(D.SKN[k].split(' ')[0]+' '+s.l+'!',C.PL.x,C.PL.z,'#ffd27a',3.1)}}
/* ================= inventario ================= */
function nSlots(){return bagSlots()}
function fitInv(){while(S.inv.length<nSlots())S.inv.push(null)}
function addItem(id,q,r){q=q||1;const d=I[id];fitInv();if(weight()+d.w*q>cap()){return q}
 if(d.st){for(const x of S.inv)if(x&&x.id===id){x.q+=q;return 0}}
 let left=q;for(let i=0;i<nSlots()&&left>0;i++){if(!S.inv[i]){S.inv[i]=d.st?{id,q:left}:(d.ch?{id,r:r||0,c:d.ch}:{id,r:r||0});left=d.st?0:left-1}}
 return left}
const count=id=>{let n=0;for(const x of S.inv)if(x&&x.id===id)n+=x.q||1;return n};
function takeItem(id,q){for(let i=0;i<S.inv.length&&q>0;i++){const x=S.inv[i];if(x&&x.id===id){const t=Math.min(q,x.q||1);if(x.q&&x.q>t)x.q-=t;else S.inv[i]=null;q-=t}}return q===0}
R.count=count;R.addItem=addItem;
function canEquip(x){const d=I[x.id];if(!d.sl)return'no se puede equipar';if(d.lv&&S.lvl<d.lv)return'necesitas nivel '+d.lv;if(d.voc&&!d.voc.includes(VOC))return'no es para tu vocación';return null}
function bagOk(newSlots){const keep=12+newSlots;if(S.inv.slice(keep).some(Boolean)){toast('Vacía primero los espacios extra de la mochila','#f88');return false}return true}
function equipFrom(i){const x=S.inv[i];if(!x)return;const err=canEquip(x);if(err){toast('No puedes equiparlo: '+err,'#f88');return}
 const d=I[x.id],old=S.eq[d.sl];
 if(d.t==='mochila'){const ns=d.slots;if(old&&I[old.id].slots>ns){/* mochila mas chica: debe caber todo */const keepN=12+ns;if(S.inv.slice(keepN).some((y,k)=>y&&(12+ns+k)!==i)){toast('Vacía primero los espacios extra de la mochila','#f88');return}}}
 S.eq[d.sl]=x;S.inv[i]=old||null;fitInv();
 if(d.t==='mochila'){const keepN=nSlots();const ex=S.inv.slice(keepN);S.inv.length=keepN;for(const e of ex)if(e)addItem(e.id,e.q||1,e.r)}
 if(S.hp>maxHp())S.hp=maxHp();if(S.mp>maxMp())S.mp=maxMp();save()}
function unequip(sl){const x=S.eq[sl];if(!x)return;fitInv();if(I[x.id].t==='mochila'&&!bagOk(0))return;const k=S.inv.slice(0,12).findIndex(y=>!y);if(I[x.id].t!=='mochila'){const k2=S.inv.findIndex(y=>!y);if(k2<0){toast('Mochila llena','#f88');return}S.inv[k2]=x}else{if(k<0){toast('Mochila llena','#f88');return}S.inv[k]=x;S.inv.length=12}
 delete S.eq[sl];if(S.hp>maxHp())S.hp=maxHp();if(S.mp>maxMp())S.mp=maxMp();fitInv();save()}
let potCd=0;
function useItem(i){const x=S.inv[i];if(!x)return;const d=I[x.id];
 if(d.t==='pocion'){if(potCd>0)return;if(d.lv&&S.lvl<d.lv){toast('Necesitas nivel '+d.lv,'#f88');return}if(d.voc&&!d.voc.includes(VOC)){toast('No es para tu vocación','#f88');return}potCd=d.cd||1.5;if(C.PL&&C.PL.play)C.PL.play('drink');
  if(d.heal){S.hp=Math.min(maxHp(),S.hp+d.heal);num('+'+d.heal,C.PL.x,C.PL.z,'#6f6')}if(d.mana){S.mp=Math.min(maxMp(),S.mp+d.mana);num('+'+d.mana,C.PL.x,C.PL.z,'#6af',2.5)}consume(i);R.X.vial()}
 else if(d.t==='runa'){R.X.useRune(i)}
 else if(d.t==='comida'){S.food=Math.max(S.food||0,0)+d.food;if(S.food>240)S.food=240;toast('Comes '+d.n.toLowerCase(),'#cfa');consume(i)}
 else if(d.sl)equipFrom(i);save()}
function consume(i){const x=S.inv[i];if(x.q>1)x.q--;else S.inv[i]=null}
function usePot(kind){for(let i=0;i<S.inv.length;i++){const x=S.inv[i];if(!x)continue;const d=I[x.id];if(d.t==='pocion'&&((kind==='hp'&&d.heal)||(kind==='mp'&&d.mana))&&(!d.lv||S.lvl>=d.lv)&&(!d.voc||d.voc.includes(VOC))){useItem(i);return}}toast(kind==='hp'?'Sin pociones de vida':'Sin pociones de maná','#f88')}
function dropItem(i){const x=S.inv[i];if(!x)return;S.inv[i]=null;toast('Tiraste '+I[x.id].n);save()}
const ICO={escudo:'🛡️',casco:'⛑️',peto:'🦺',piernas:'👖',botas:'🥾',anillo:'💍',amuleto:'📿',mochila:'🎒',pocion:'🧪',comida:'🍖',municion:'🏹',frasco:'🫙',runa:'🔮',entren:'🎯',misc:'📦'};
const icoOf=(id,d)=>{const n=id+' '+d.n.toLowerCase();if(d.t==='arma'||d.t==='entren'){if(/arco|ballesta|dardo|lanza|jabalina/.test(n))return'🏹';if(/vara|bast|cetro/.test(n))return'🪄';if(/hacha/.test(n))return'🪓';if(/maza|martillo|garrote|bast/.test(n))return'🔨';if(/daga|cuchillo/.test(n))return'🗡️';return d.t==='entren'?'🎯':'⚔️'}if(d.t==='pocion')return/ma(n|ñ)a/.test(n)?'🔷':/esp/.test(n)?'🟣':'❤️';if(d.t==='misc'&&/piel|cuero|colmillo|garra|trapo|hueso|ala|escama|lana/.test(n))return'🦴';return ICO[d.t]||'📦'};
const itemName=x=>{const d=I[x.id],r=D.RARITY[x.r||0];return icoOf(x.id,d)+' '+(x.q>1?x.q+'× ':'')+d.n+(r.n?' ('+r.n+')':'')+(x.c!=null?' ['+x.c+']':'')};
/* ================= botin ================= */
R.onKill=o=>{const m=o.md;if(!m)return;snd('kill');S.kills++;R.tutFlag('kill');R.X.onKill(o);
 for(const k in S.q){const qd=D.QUESTS.find(z=>z.id===k),qs=S.q[k];if(qs.st==='act'&&qd.kind==='kill'&&qd.m.includes(o.id)){qs.p=Math.min(qd.cnt,(qs.p||0)+1);if(qs.p>=qd.cnt)toast('Misión lista: '+qd.n,'#9f9')}}
 if(o.raid)raidCheck();save()};
/* ================= combate ================= */
const timers=[];let cd=0,gcd=0,cds={},tgt=null;
function nearest(range,from){let best=null,bd=1e9;const P=C.PL;for(const o of C.Mon.list){if(o.dead)continue;const d=Math.hypot(o.x-P.x,o.z-P.z);if(d<=range&&d<bd){bd=d;best=o}}return best}
function faceTo(o){if(o)C.face(Math.atan2(o.x-C.PL.x,o.z-C.PL.z))}
function mitigate(m,raw){return Math.max(0,Math.round(raw-rnd(0,m.md.arm)))}
function dealt(o,dmg,col){if(dmg<=0){num('0',o.x,o.z,'#aaa',o.d.h+.2);return}snd('hit');num(String(dmg),o.x,o.z,col||'#fff',o.d.h+.2);S.cmb=8;C.Mon.damage(o,dmg,'me')}
R.attack=()=>{if(S.dead||cd>0)return false;const w=weapon(),P=C.PL;
 if(w.cls==='dist'&&count(w.amo)<1){toast('Sin flechas','#f88');return false}
 const range=w.rng+.4,o=nearest(range);cd=w.spd;if(o)faceTo(o);
 timers.push({t:.28,f:()=>{if(!o||o.dead){return}
  if(w.cls==='dist'){takeItem(w.amo,1);R.fx(P,o,0xe8d9a0,.2)}if(w.cls==='vara')R.fx(P,o,0xffb86b,.22);
  const k=w.cls==='melee'?'melee':w.cls==='dist'?'dist':'mag',sk=S.sk[k].l;train(k,1);
  const hit=Math.random()<D.calc.hitChance(w.cls==='vara'?20+S.sk.mag.l*2:sk);if(!hit){num('Falló',o.x,o.z,'#bbb',o.d.h+.2);return}
  const bonus=eqBonus('atk'),max=(w.cls==='vara'?D.calc.wandMax(w.atk+bonus,S.sk.mag.l,S.lvl):D.calc.meleeMax(w.atk,sk,S.lvl,bonus))*buffMul();
  let dmg=mitigate(o,Math.round(rnd(max*.25,max)));if(S.strike&&w.cls!=='vara'){dmg=Math.round(dmg*S.strike);S.strike=0}
  dealt(o,dmg,'#fff')}});
 return true};
function spellDmg(sp,o){const[lo,hi]=D.calc.spellRange(sp,S.sk.mag.l,S.lvl);return mitigate(o,Math.round(rnd(lo,hi)*(1+eqBonus('atk')*.02)*buffMul()))}
R.spells=()=>D.SPELLS[VOC];
R.cast=i=>{const sp=D.SPELLS[VOC][i];if(!sp||S.dead)return;
 if(S.lvl<sp.lv){toast(sp.n+': nivel '+sp.lv,'#f88');return}if(gcd>0||(cds[sp.id]||0)>0)return;if(S.mp<sp.mp){toast('Sin maná','#8cf');return}
 const P=C.PL,w=weapon();let o=null;
 if(sp.k==='dmg')o=nearest(7.5);else if(sp.k==='strike')o=nearest(sp.ranged?w.rng+.4:2.2);
 if((sp.k==='dmg'||sp.k==='strike')&&!o){toast('Sin objetivo','#aaa');return}
 if(sp.k==='strike'&&sp.ranged&&count(w.amo||'flecha')<1&&w.cls==='dist'){toast('Sin flechas','#f88');return}
 S.mp-=sp.mp;gcd=1.1;cds[sp.id]=sp.cd;R.tutFlag('cast');snd(sp.k==='heal'?'heal':sp.k==='buff'?'buff':sp.k==='aoe'?'aoe':sp.ranged?'shoot':sp.k==='strike'?'swing':/hielo|espina|escarcha|ventisca/.test(sp.id)?'ice':VOC==='paladin'?'magic':'fire');train('mag',sp.mp);
 if(o)faceTo(o);
 if(sp.k==='dmg'){C.PL.play('atk');R.fx(P,o,VOC==='druida'?0x9fe3ff:VOC==='hechicero'?0xff7a3a:0xfff2a8,.26);timers.push({t:.26,f:()=>{if(!o.dead)dealt(o,spellDmg(sp,o),'#ffb36b')}})}
 else if(sp.k==='strike'){C.PL.play('atk');const mul=sp.mul;timers.push({t:.28,f:()=>{if(o.dead)return;if(sp.ranged){takeItem(w.amo,1);R.fx(P,o,0xe8d9a0,.2)}
   const k=w.cls==='dist'?'dist':'melee',sk=S.sk[k].l,max=D.calc.meleeMax(w.atk,sk,S.lvl,eqBonus('atk'))*buffMul()*mul;dealt(o,mitigate(o,Math.round(rnd(max*.45,max))),'#ff9a5a');train(k,2)}})}
 else if(sp.k==='aoe'){C.PL.play('atk');R.ring(P.x,P.z,sp.r,VOC==='druida'?0x9fe3ff:VOC==='hechicero'?0xff7a3a:0xffe6a8);timers.push({t:.25,f:()=>{
   const[lo,hi]=D.calc.spellRange({lo:.8,hi:1.2,a:6},S.sk.mag.l,S.lvl);const w2=weapon();const mm=(sp.melee||sp.ranged)?D.calc.meleeMax(w2.atk,S.sk[w2.cls==='dist'?'dist':'melee'].l,S.lvl,eqBonus('atk')):0;
   for(const m of C.Mon.list){if(m.dead)continue;const d=Math.hypot(m.x-P.x,m.z-P.z);if(d<=sp.r+.6){const raw=(sp.melee||sp.ranged)?rnd(mm*.4,mm)*sp.mul:rnd(lo,hi)*sp.mul*(1+eqBonus('atk')*.02);dealt(m,mitigate(m,Math.round(raw*buffMul())),'#ffcf6b')}}}})}
 else if(sp.k==='heal'){const[lo,hi]=D.calc.healRange(sp,S.sk.mag.l,S.lvl),h=Math.round(rnd(lo,hi));S.hp=Math.min(maxHp(),S.hp+h);num('+'+h,P.x,P.z,'#7dff7d');R.ring(P.x,P.z,1.4,0x7dff7d)}
 else if(sp.k==='buff'){S.buf=S.buf||{};for(const b in sp.buff)S.buf[b]={v:sp.buff[b],t:sp.dur};toast(sp.n+' activo','#ffe27a');R.ring(P.x,P.z,1.4,0xffe27a)}};
R.hurt=o=>{if(S.dead)return;snd('hurt');S.cmb=8;R.X.cancel();const m=o.md;let raw=Math.round(rnd(m.dmin,m.dmax));const P=C.PL;
 const blk=Math.random()<D.calc.blockChance(S.sk.shield.l,shieldDef());if(S.eq.escudo)train('shield',1);
 if(blk){snd('block');num('Bloqueo',P.x,P.z,'#9cf');return}
 const a=armor();raw=Math.max(0,Math.round(raw-rnd(a*.4,a)));if(raw<=0){num('0',P.x,P.z,'#aaa');return}
 S.hp-=raw;num('-'+raw,P.x,P.z,'#ff5a5a');S.hitT=.25;if(S.hp>0&&P.play)P.play('hit');if(S.hp<=0)die(o)};
function die(o){snd('die');S.dead=true;S.deaths++;C.PL.dead=true;const lost=Math.floor(S.xp*.1),floor=D.xpFor(S.lvl);S.xp=Math.max(0,S.xp-lost);
 S.lvl=D.lvlFromXp(S.xp);S.hp=0;C.PL.play('idle');C.PL.play('die');$('death').style.display='flex';$('deathTxt').textContent='Te derrotó '+(o&&o.md?o.md.n:'algo')+'. Perdiste '+lost+' de experiencia.';save()}
R.respawn=()=>{S.dead=false;C.PL.dead=false;C.PL.play('alive');S.hp=maxHp();S.mp=maxMp();S.buf={};$('death').style.display='none';C.teleport(C.spawn[0],C.spawn[1]);for(const o of C.Mon.list.slice())if(!o.raid)C.Mon.remove(o);save()};
/* ================= efectos simples ================= */
let T3=null;const FX=[];
function mkFx(){T3=window.THREE}
R.fx=(from,to,col,dur)=>{const T=T3,m=new T.Mesh(new T.SphereGeometry(.16,10,8),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.95,blending:T.AdditiveBlending,depthWrite:false,fog:false}));C.scene.add(m);FX.push({m,a:[from.x,1.3,from.z],b:[to.x,1,to.z],t:0,d:dur||.25})};
R.ring=(x,z,r,col)=>{const T=T3,m=new T.Mesh(new T.RingGeometry(.3,.4,48),new T.MeshBasicMaterial({color:col,transparent:true,opacity:.8,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.15,z);C.scene.add(m);FX.push({m,ring:r,t:0,d:.45})};
function updFx(dt){for(let i=FX.length-1;i>=0;i--){const f=FX[i];f.t+=dt;const k=Math.min(1,f.t/f.d);
 if(f.ring){const s=.3+k*f.ring*2.4;f.m.scale.setScalar(s);f.m.material.opacity=.8*(1-k)}else{f.m.position.set(f.a[0]+(f.b[0]-f.a[0])*k,f.a[1]+(f.b[1]-f.a[1])*k,f.a[2]+(f.b[2]-f.a[2])*k)}
 if(k>=1){C.scene.remove(f.m);f.m.geometry.dispose();f.m.material.dispose();FX.splice(i,1)}}}
/* ================= NPC, tiendas, banco, misiones ================= */
function nearNpc(){const P=C.PL;let best=null,bd=4.2;for(const n of C.npcs()){const d=Math.hypot(n.x-P.x,n.z-P.z);if(d<bd){bd=d;best=n}}return best}
const qDef=id=>D.QUESTS.find(q=>q.id===id);
function qReady(q){const st=S.q[q.id];if(!st||st.st!=='act')return false;if(q.kind==='kill')return(st.p||0)>=q.cnt;if(q.kind==='item')return count(q.i)>=q.cnt;return false}
function acceptQ(q){if(S.lvl<q.lv){toast('Necesitas nivel '+q.lv,'#f88');return}S.q[q.id]={st:'act',p:0};if(q.give){const left=addItem(q.give[0],q.give[1]);if(left)toast('Sin espacio para la carta','#f88')}toast('Misión aceptada: '+q.n,'#9cf');save()}
function finishQ(q){if(q.kind==='item')takeItem(q.i,q.cnt);if(q.kind==='talk')takeItem(q.give[0],q.give[1]);
 S.q[q.id]={st:'done'};S.gold+=q.gold;addXp(q.xp);let t='Recompensa: '+q.gold+' oro, '+q.xp+' xp';
 if(q.item){const id=q.item[0],n=q.item[1]||1;if(n===0){}else{const left=addItem(id,n,0);t+=', '+I[id].n+(n>1?' ×'+n:'');if(left){R.X.mail(id,left,0);t+=' (enviado al buzón)'}}}
 toast(t,'#ffe27a');save()}
let dlg=null;
function openDialog(n){if(S.dead)return;R.tutFlag('npc');dlg={npc:n,tab:'main'};renderDialog()}
function nearTarget(){const P=C.PL;let best=null,bd=4.2;for(const n of C.npcs()){const d=Math.hypot(n.x-P.x,n.z-P.z);if(d<bd){bd=d;best={k:'npc',n,label:n.label,verb:'Hablar con',key:'n'+n.label+n.x+n.z}}}
 const t=R.X.near(P);if(t&&t.d<bd)best=t;return best}
R.interact=()=>{if($('pnl').style.display==='block'){closeP();return}if(S.dead)return;const t=nearTarget();if(!t)return;if(t.k==='npc')openDialog(t.n);else R.X.open(t)};
R.nearNpc=nearNpc;
const price=(id)=>I[id].b||0;
function buyCost(id,n){const d=I[id];let c=d.b*n;if(d.t==='pocion')c+=Math.max(0,n-count('frasco_vacio'))*5;return c}
function sellVal(x){return Math.floor((I[x.id].s||0)*(x.q||1)*rar(x))}
function canSell(shop,id){const d=I[id];if(!d.s)return false;if(shop.sellAll)return true;return shop.sell&&shop.sell.includes(d.t)}
function renderDialog(){const n=dlg.npc,id=n.id,sh=D.SHOP[id],name=n.label||id,quests=D.QUESTS.filter(q=>q.npc===id).sort((a,b)=>a.lv-b.lv);
 let h='<h3>'+name+'</h3><div class="dtx">';const tabs=[['main','Hablar']];if(sh)tabs.push(['buy','Comprar'],['sell','Vender']);if(id==='npc_banker')tabs.push(['bank','Banco']);if(id==='npc_monk')tabs.push(['heal','Curación']);
 h+='</div><div class="tabs">'+tabs.map(t=>'<button data-t="'+t[0]+'" class="'+(dlg.tab===t[0]?'on':'')+'">'+t[1]+'</button>').join('')+'</div>';
 h+='<div class="gold">Oro: <b>'+S.gold+'</b> · Peso: '+Math.round(weight())+'/'+cap()+'</div>';
 if(dlg.tab==='main'){
  const greet={npc_merchant:'Bienvenido, viajero. ¿Qué necesitas?',npc_smith:'El acero no miente. ¿Qué te forjo?',npc_mage:'Busca la sabiduría quien se atreve a la magia.',npc_keeper:'Pasa, pasa. Hay comida caliente.',npc_banker:'Tu oro está seguro conmigo.',npc_monk:'La paz sea contigo.',npc_postmaster:'Siempre hay cartas por entregar.',npc_guard:'La ciudad necesita gente valiente.',npc_librarian:'Aquí guardamos la memoria de Alba.'}[id]||'Saludos.';
  h+='<p>'+greet+'</p>';
  // misiones de entrega dirigidas a este npc
  for(const q of D.QUESTS){const st=S.q[q.id];if(q.kind==='talk'&&q.to===id&&st&&st.st==='act'){h+='<div class="q"><b>'+q.n+'</b><br>Entregas la carta.<br><button data-fin="'+q.id+'">Entregar</button></div>'}}
  for(const q of quests){const st=S.q[q.id];h+='<div class="q"><b>'+q.n+'</b> <small>(nv '+q.lv+')</small><br>';
   if(!st){h+=q.txt+'<br><button data-acc="'+q.id+'"'+(S.lvl<q.lv?' disabled':'')+'>'+(S.lvl<q.lv?'Requiere nivel '+q.lv:'Aceptar')+'</button>'}
   else if(st.st==='done')h+='<i>Completada.</i>';
   else if(q.kind==='talk')h+='Entrega la carta a otro habitante.';
   else{const p=q.kind==='kill'?(st.p||0):count(q.i);h+=q.txt+'<br>Progreso: '+Math.min(p,q.cnt)+'/'+q.cnt+' '+(qReady(q)?'<button data-fin="'+q.id+'">Completar</button>':'')}
   h+='</div>'}
 }
 else if(dlg.tab==='buy'){h+='<div class="lst">';for(const iid of sh.buy){const d=I[iid],ok=S.gold>=d.b,lv=d.lv&&S.lvl<d.lv,vo=d.voc&&!d.voc.includes(VOC);
  h+='<div class="row"><span class="it">'+d.n+(d.lv?' <small>nv'+d.lv+'</small>':'')+(vo?' <small class="x">otra vocación</small>':'')+'<br><small>'+statTxt(d)+'</small></span><span>'+(d.st?'<button data-buy="'+iid+'" data-n="10"'+(S.gold>=buyCost(iid,10)?'':' disabled')+'>×10</button>':'')+'<button data-buy="'+iid+'"'+(S.gold>=buyCost(iid,1)?'':' disabled')+'>'+buyCost(iid,1)+' oro</button></span></div>'}h+='</div>'}
 else if(dlg.tab==='sell'){h+='<div class="lst">';let any=false;S.inv.forEach((x,i)=>{if(x&&canSell(sh,x.id)){any=true;const v=sellVal(x);h+='<div class="row"><span class="it">'+itemName(x)+'</span><button data-sell="'+i+'">'+v+' oro</button></div>'}});if(!any)h+='<p>No tienes nada que me interese.</p>';
  h+='</div><button data-sellall="1" class="wide">Vender todo lo que me sirve</button>'}
 else if(dlg.tab==='bank'){h+='<p>En el banco: <b>'+S.bank+'</b> oro</p><div class="btns"><button data-dep="100">Depositar 100</button><button data-dep="1000">Depositar 1000</button><button data-dep="-1">Depositar todo</button><button data-wd="100">Retirar 100</button><button data-wd="1000">Retirar 1000</button><button data-wd="-1">Retirar todo</button></div>'}
 else if(dlg.tab==='heal'){const need=S.hp<maxHp()||S.mp<maxMp();h+='<p>Puedo sanar tus heridas'+(S.lvl>10?' por unas monedas':' sin costo')+'.</p><button data-heal="1"'+(need?'':' disabled')+'>Sanar ('+(S.lvl>10?S.lvl*2:0)+' oro)</button>'}
 $('pbody').innerHTML=h;$('ptitle').textContent='';openPanel()}
function statTxt(d){const a=[];if(d.atk)a.push('Ataque '+d.atk);if(d.def)a.push('Defensa '+d.def);if(d.arm)a.push('Armadura '+d.arm);if(d.rng&&d.cls)a.push('Alcance '+d.rng);if(d.hp&&d.t!=='pocion')a.push('+'+d.hp+' vida');if(d.mp)a.push('+'+d.mp+' maná');if(d.slots)a.push('+'+d.slots+' espacios');if(d.heal)a.push('Vida +'+d.heal);if(d.mana)a.push('Maná +'+d.mana);if(d.food)a.push(d.food+' s regenerando');if(d.amo)a.push('Usa '+I[d.amo].n.toLowerCase()+'s');if(d.voc)a.push(d.voc.map(v=>D.VOC[v].n).join('/'));return a.join(' · ')||d.vs||''}
function dlgClick(e){const b=e.target.closest('button');if(!b)return;const dd=b.dataset;
 if(dd.t){dlg.tab=dd.t;renderDialog();return}
 if(dd.buy){const d=I[dd.buy],n=+dd.n||1,c=buyCost(dd.buy,n);if(S.gold<c){toast('No te alcanza el oro','#f88');return}if(d.t==='pocion'){takeItem('frasco_vacio',Math.min(n,count('frasco_vacio')))}const left=addItem(dd.buy,n,0);if(left){if(d.t==='pocion')addItem('frasco_vacio',Math.min(n,3));toast('Sin espacio o peso','#f88');renderDialog();return}S.gold-=c;toast('Compraste '+(n>1?n+'× ':'')+d.n);save();renderDialog();return}
 if(dd.sell){const x=S.inv[+dd.sell];if(!x)return;S.gold+=sellVal(x);S.inv[+dd.sell]=null;save();renderDialog();return}
 if(dd.sellall){const sh=D.SHOP[dlg.npc.id];let t=0;S.inv.forEach((x,i)=>{if(x&&canSell(sh,x.id)){t+=sellVal(x);S.inv[i]=null}});S.gold+=t;toast('Vendiste por '+t+' oro','#ffe27a');save();renderDialog();return}
 if(dd.dep){let n=+dd.dep;if(n<0)n=S.gold;n=Math.min(n,S.gold);S.gold-=n;S.bank+=n;save();renderDialog();return}
 if(dd.wd){let n=+dd.wd;if(n<0)n=S.bank;n=Math.min(n,S.bank);S.bank-=n;S.gold+=n;save();renderDialog();return}
 if(dd.heal){const c=S.lvl>10?S.lvl*2:0;if(S.gold<c)return;S.gold-=c;S.hp=maxHp();S.mp=maxMp();toast('Estás curado','#9f9');renderDialog();return}
 if(dd.acc){acceptQ(qDef(dd.acc));renderDialog();return}
 if(dd.fin){const q=qDef(dd.fin);if(q.kind==='talk'||qReady(q)){finishQ(q);renderDialog()}return}}
/* ================= invasiones ================= */
let raid=null;
function raidCheck(){if(!raid)return;const left=C.Mon.list.filter(o=>o.raid&&!o.dead).length;if(left===0){const g=300+S.lvl*S.lvl*6;S.gold+=g;addXp(150+S.lvl*S.lvl*8);C.banner('Invasión repelida','Recompensa: '+g+' oro');raid=null;save()}}
function startRaid(force){if(raid)return;const P=C.PL;let best=null,bd=1e9;for(const t of C.towns){if(t.cave||t.ruin)continue;const d=Math.hypot(t.x-P.x,t.y-P.z);if(d<bd&&d<260){bd=d;best=t}}
 if(!best){if(force)toast('No hay ciudad cerca para una invasión','#f88');return}
 const lvl=S.lvl,list=D.RAIDS.filter(r=>lvl>=r.lv[0]&&lvl<=r.lv[1]),def=list[ri(0,list.length-1)];
 const f=Math.min(1,.35+lvl/14);let n=0;raid={t:0,def,town:best};
 C.banner(def.n,def.warn+' '+best.name+'!');toast(def.n+': defiende '+best.name,'#ff9a5a');
 for(const w of def.waves){const c=Math.max(1,Math.round(w[1]*f));if(w[1]===1&&lvl<def.lv[0]+4)continue
  for(let k=0;k<c;k++){const a=Math.random()*6.283,r=best.radius+20+Math.random()*10;C.Mon.spawnWhenReady(w[0],best.x+Math.cos(a)*r,best.y+Math.sin(a)*r,{raid:true,hx:best.x,hz:best.y});n++}}
 raid.n=n;raid.t=0}
R.startRaid=startRaid;
/* ================= UI ================= */
const CSS=`
#hud{position:fixed;left:8px;top:8px;width:min(172px,calc(100vw - 192px));z-index:3;display:flex;gap:6px;align-items:center;pointer-events:none;background:#000b;border:1px solid #fff3;border-radius:12px;padding:5px 8px 6px}
#hud .lv{font:800 12px system-ui;color:#ffe27a;text-shadow:0 1px 2px #000;min-width:30px;text-align:center;line-height:1.05}
#hud .bars{flex:1;display:flex;flex-direction:column;gap:3px}
.bar{position:relative;height:14px;background:#000b;border:1px solid #fff4;border-radius:7px;overflow:hidden}
.bar i{position:absolute;left:0;top:0;bottom:0;width:50%;transition:width .12s}
.bar span{position:absolute;inset:0;text-align:center;font:700 10px/13px system-ui;color:#fff;text-shadow:0 1px 2px #000}
#hud .bar{height:12px;border-radius:6px}#hud .bar span{font-size:9px;line-height:11px}#hud .bar.mp{height:10px}#hud .bar.mp span{font-size:8px;line-height:9px}
.hp i{background:linear-gradient(#e0534a,#9c2a24)}.mp i{background:linear-gradient(#4e8df0,#274b9c)}.xp{height:6px}.xp i{background:linear-gradient(#ffd45a,#b8861c)}
#hot{position:fixed;left:50%;bottom:14px;transform:translateX(-50%);display:flex;gap:6px;z-index:3;align-items:center}
#hot button{position:relative;width:48px;height:48px;border-radius:12px;border:2px solid #e8cf8a99;background:radial-gradient(circle at 50% 35%,#3b3226ee,#14100cee);color:#fff;font:700 9px/1 system-ui;padding:0;overflow:hidden;box-shadow:0 2px 6px #000a;touch-action:none}
#hot button small{position:absolute;left:4px;top:2px;font-size:9px;opacity:.75;font-weight:800}
#hot button .ic{position:absolute;left:0;right:0;top:7px;font-style:normal;font-size:20px;line-height:22px;text-align:center}
#hot button em{position:absolute;left:0;right:0;bottom:3px;font-style:normal;font-size:8.5px;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:clip;color:#f3e6c2;text-shadow:0 1px 2px #000}
#hot button.lock{opacity:.4}#hot button.empty{border:2px dashed #fff4;background:#0006;box-shadow:none}#hot button.empty .ic{opacity:.35;font-size:18px}
#hot button .cdv{position:absolute;left:0;right:0;bottom:0;background:#000b;height:0}
#hot .pt{border-radius:50%;width:42px;height:42px;border-color:#fff7}#hot .pt .ic{top:4px;font-size:17px}#hot .pt em{bottom:2px;font-size:10px;font-weight:800;color:#fff}
#hot .pt.hp{background:radial-gradient(circle at 50% 35%,#a8322cee,#3a0c0aee)}#hot .pt.mp{background:radial-gradient(circle at 50% 35%,#3a6ad8ee,#0e1c50ee)}#hot .pt.rn{background:radial-gradient(circle at 50% 35%,#7a46c8ee,#241044ee)}
#hot .sw{width:38px;height:38px;border-radius:50%;border-color:#9fd0ff99;background:radial-gradient(circle at 50% 35%,#2c4a78ee,#0e1828ee)}#hot .sw .ic{top:3px;font-size:16px}#hot .sw em{bottom:1px;font-size:9px;font-weight:800;color:#cfe6ff}
#hot.t{position:fixed;left:0;top:0;right:0;bottom:0;transform:none;display:block;pointer-events:none}
#hot.t button{position:absolute;pointer-events:auto}
#hot.t .sk{width:var(--sk,42px);height:var(--sk,42px);border-radius:50%}#hot.t .sk .ic{top:calc(var(--sk,42px)*.14);font-size:calc(var(--sk,42px)*.42)}#hot.t .sk em{bottom:calc(var(--sk,42px)*.09);font-size:7.5px;letter-spacing:-.2px}#hot.t .sk small{left:50%;top:-1px;transform:translateX(-50%);font-size:8px}
#hot.t .pt{width:var(--pt,38px);height:var(--pt,38px)}
#menu{position:fixed;right:8px;top:186px;display:flex;flex-direction:column;gap:5px;z-index:3}
#menu button{width:46px;height:40px;border-radius:10px;border:1px solid #fff5;background:#000b;color:#fff;font:700 9px/1.05 system-ui;padding:2px 0 0}#menu button i{display:block;font-style:normal;font-size:16px;line-height:18px}
#toast{position:fixed;left:50%;top:120px;transform:translateX(-50%);z-index:5;pointer-events:none;text-align:center;font:700 13px system-ui;color:#fff;text-shadow:0 1px 3px #000,0 0 6px #000;max-width:90vw}
#talk{position:fixed;left:50%;transform:translateX(-50%);bottom:108px;z-index:4;display:none;padding:10px 14px;border-radius:12px;border:1px solid #ffe27a;background:#000c;color:#ffe27a;font:700 14px system-ui}
@media (pointer:coarse){#talk{bottom:300px}}
@media (max-height:520px){#menu{top:auto;bottom:60px;right:8px;flex-direction:row;flex-wrap:wrap;width:150px;justify-content:flex-end}#menu button{width:46px;height:30px;font-size:10px}#toast{top:70px}#talk{bottom:100px}}
@media (max-height:520px) and (pointer:coarse){#menu{bottom:150px}#talk{bottom:150px;left:auto;right:100px;transform:none}}
#pnl{position:fixed;left:50%;top:50%;transform:translate(-50%,-50%);width:min(94vw,540px);max-height:80vh;display:none;z-index:7;background:#1a1612f2;border:2px solid #8a6b3a;border-radius:14px;color:#eadfc8;font:14px system-ui;box-shadow:0 10px 40px #000}
#pnl h3{margin:0 0 6px;font:800 18px Georgia,serif;color:#ffe27a}
#phd{display:flex;justify-content:space-between;align-items:center;padding:8px 12px;border-bottom:1px solid #8a6b3a66;font:800 15px Georgia,serif;color:#ffe27a}
#phd button{width:32px;height:30px;border-radius:8px;border:1px solid #fff5;background:#000;color:#fff;font-size:15px}
#pbody{padding:10px 12px;overflow:auto;max-height:calc(80vh - 50px);-webkit-overflow-scrolling:touch;touch-action:pan-y}
#pbody button{font:700 12px system-ui;padding:6px 10px;border-radius:8px;border:1px solid #8a6b3a;background:#3a2d1c;color:#ffe9b8;margin:2px}
#pbody button:disabled{opacity:.4}
#pbody .tabs{display:flex;flex-wrap:wrap;gap:3px;margin:6px 0}#pbody .tabs button{padding:5px 8px;font-size:11px}#pbody .tabs .on{background:#8a6b3a;color:#fff}
#pbody .gold{font-size:12px;color:#ffd75a;margin:4px 0}
#pbody .row{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:5px 2px;border-bottom:1px solid #fff1}
#pbody .row small,#pbody small{color:#b9a98a}#pbody .x{color:#f88}
#pbody .q{background:#0004;border:1px solid #fff2;border-radius:8px;padding:7px;margin:6px 0}
#pbody .wide{width:100%;margin-top:8px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(54px,1fr));gap:5px;margin:6px 0}
.slot{position:relative;aspect-ratio:1;border:1px solid #8a6b3a88;border-radius:8px;background:#0006;display:flex;align-items:center;justify-content:center;text-align:center;font:600 9px/1.1 system-ui;padding:2px;overflow:hidden;color:#fff}
.slot.sel{outline:2px solid #ffe27a}.slot em{position:absolute;right:3px;bottom:1px;font:700 10px system-ui;color:#ffe27a;font-style:normal}
.eqrow{display:grid;grid-template-columns:repeat(3,1fr);gap:5px}.eqrow .slot{aspect-ratio:auto;height:40px}
.sk{margin:5px 0}.sk .bar{height:9px}.sk .bar i{background:#6fbf5a}
#death{position:fixed;inset:0;background:#300c;z-index:8;display:none;align-items:center;justify-content:center;flex-direction:column;color:#fff;font:700 20px Georgia,serif;text-align:center;padding:20px}
#death button{margin-top:14px;font:700 16px system-ui;padding:10px 22px;border-radius:10px;border:1px solid #fff8;background:#7a1d1d;color:#fff}
.mon{position:absolute;transform:translate(-50%,-100%);text-align:center;font:700 11px system-ui;color:#fff;text-shadow:-1px -1px 0 #000,1px -1px 0 #000,-1px 1px 0 #000,1px 1px 0 #000;white-space:nowrap;pointer-events:none}
.mon .mb{width:46px;height:5px;background:#000a;border:1px solid #000;margin:1px auto 0;border-radius:3px;overflow:hidden}.mon .mb i{display:block;height:100%;background:#4cd04c}
@media (pointer:fine){#hint{left:50%!important;right:auto!important;transform:translateX(-50%);bottom:96px!important;transition:opacity 1s}#dbg{bottom:44px!important}}
@media (pointer:coarse){#stick{bottom:62px!important}#atk{bottom:72px!important;width:88px!important;height:88px!important;right:26px!important;font-size:14px!important;border-radius:50%!important;background:radial-gradient(circle at 50% 35%,#e0504a,#8a1c1a)!important;border:3px solid #ffd9a0aa!important;box-shadow:0 3px 10px #000a}}
#stm{top:60px!important}#sbar{top:88px!important}
@media (max-width:760px),(max-height:520px){#chb{top:118px!important}}
@media (pointer:coarse) and (max-height:520px){#talk{bottom:100px!important;left:50%!important;right:auto!important;transform:translateX(-50%)!important;max-width:44vw}#menu{bottom:auto!important;top:8px;right:186px;width:152px;flex-direction:row;flex-wrap:wrap;justify-content:flex-end}#menu button{width:34px;height:32px;font-size:0;padding:0}#menu button i{font-size:17px;line-height:30px}#stick{bottom:30px!important}#atk{bottom:30px!important;width:80px!important;height:80px!important}}
#tut{box-sizing:border-box;position:fixed;left:8px;top:158px;width:min(210px,max(120px,calc(100vw - 192px)));z-index:3;background:#000c;border:1px solid #ffe27a88;border-radius:12px;padding:7px 28px 8px 10px;color:#f3e6c2;font:600 12px/1.35 system-ui}#tut b{color:#ffe27a;display:block;font-size:11px;margin-bottom:2px}#tut button{position:absolute;right:3px;top:3px;width:24px;height:24px;border-radius:50%;border:1px solid #fff4;background:#0008;color:#fff;font-size:12px;padding:0}#tut i{font-style:normal;color:#9dff7a}
@media (min-width:761px) and (pointer:fine){#tut{top:96px}}
@media (pointer:coarse) and (min-height:521px) and (max-height:720px){#menu{top:182px;gap:3px}#menu button{width:40px;height:32px;font-size:0;padding:0}#menu button i{font-size:17px;line-height:30px}}
@media (max-height:420px){#tut{top:92px;width:170px}}

body.noft .ft{display:none!important}body.nonames .mon{font-size:0!important}body.nonames .nm{display:none!important}
`;
const snd=(n,g)=>{if(window.SFX)SFX.play(n,g)};R.snd=snd;
let panelTab='inv',selSlot=null;
function closeP(){$('pnl').style.display='none';dlg=null;R.X.close()}
function openPanel(){$('pnl').style.display='block'}
function slotHtml(x,attr){if(!x)return'<div class="slot" '+attr+'></div>';const d=I[x.id],r=x.r?D.RARITY[x.r]:null;return'<div class="slot'+(attr.includes('data-i="'+selSlot+'"')&&selSlot!==null?' sel':'')+'" '+attr+' style="'+(r?'border-color:'+r.c:'')+'">'+d.n+(x.q>1?'<em>'+x.q+'</em>':'')+'</div>'}
const EQN={arma:'Arma',escudo:'Escudo',casco:'Casco',peto:'Peto',piernas:'Piernas',botas:'Botas',anillo:'Anillo',amuleto:'Amuleto',mochila:'Mochila'};
function renderPanel(){let h='';const tabs=[['inv','Mochila'],['ch','Personaje'],['q','Misiones'],['magia','Magia'],['grupo','Grupo'],['help','Ayuda'],['aj','Ajustes']];
 $('ptitle').innerHTML='';h+='<div class="tabs">'+tabs.map(t=>'<button data-pt="'+t[0]+'" class="'+(panelTab===t[0]?'on':'')+'">'+t[1]+'</button>').join('')+'</div>';
 if(panelTab==='inv'){fitInv();R.tutFlag('bag');h+='<div class="gold">Oro: <b>'+S.gold+'</b> · Peso '+Math.round(weight())+'/'+cap()+' · Armadura '+Math.round(armor()*10)/10+'</div><div class="eqrow">';
  for(const sl of Object.keys(EQN))h+='<div class="slot" data-e="'+sl+'">'+(S.eq[sl]?I[S.eq[sl].id].n+(S.eq[sl].r?' ('+D.RARITY[S.eq[sl].r].n+')':''):'<span style="opacity:.4">'+EQN[sl]+'</span>')+'</div>';
  h+='</div>';
  if(selSlot!==null&&S.inv[selSlot]){const x=S.inv[selSlot],d=I[x.id];h+='<div class="q"><b>'+itemName(x)+'</b><br><small>'+statTxt(d)+'</small><br><small>Peso '+d.w+(d.s?' · vale '+sellVal(x)+' oro':'')+'</small><br>';
   if(d.sl)h+='<button data-use="1">Equipar</button>';else if(d.t==='pocion'||d.t==='comida'||d.t==='runa')h+='<button data-use="1">Usar</button>';h+='<button data-drop="1">Tirar</button></div>'}
  h+='<div class="grid">';for(let i=0;i<nSlots();i++)h+=slotHtml(S.inv[i],'data-i="'+i+'"');h+='</div>';
 }else if(panelTab==='ch'){const V=D.VOC[VOC],nx=D.xpFor(S.lvl+1),pr=D.xpFor(S.lvl);
  h+='<h3>'+V.n+' · nivel '+S.lvl+'</h3><div>Experiencia: '+S.xp+' / '+nx+'</div><div class="bar xp" style="height:8px"><i style="width:'+Math.min(100,(S.xp-pr)/(nx-pr)*100)+'%"></i></div>';
  h+='<div style="margin-top:6px">Vida '+Math.round(S.hp)+'/'+maxHp()+' · Maná '+Math.round(S.mp)+'/'+maxMp()+' · Armadura '+Math.round(armor()*10)/10+' · Capacidad '+cap()+'</div>';
  for(const k of SKEYS){const s=S.sk[k],nd=D.skNeed(VOC,k,s.l);h+='<div class="sk">'+D.SKN[k]+': <b>'+s.l+'</b><div class="bar"><i style="width:'+Math.min(100,s.p/nd*100)+'%"></i></div></div>'}
  h+='<div style="margin-top:8px"><b>Hechizos</b></div>';for(const sp of D.SPELLS[VOC])h+='<div class="row"><span>'+sp.n+' <small>nv '+sp.lv+' · '+sp.mp+' maná</small><br><small>'+sp.vs+'</small></span><small>'+(S.lvl>=sp.lv?'listo':'bloqueado')+'</small></div>';
  h+='<div style="margin-top:8px"><small>Monstruos derrotados: '+S.kills+' · Muertes: '+S.deaths+'</small></div>'}
 else if(panelTab==='q'){let any=false;for(const q of D.QUESTS){const st=S.q[q.id];if(!st)continue;any=true;h+='<div class="q"><b>'+q.n+'</b> '+(st.st==='done'?'<small>(completada)</small>':'')+'<br>'+(st.st==='done'?q.done:q.txt+(q.kind==='kill'?'<br>Progreso: '+(st.p||0)+'/'+q.cnt:q.kind==='item'?'<br>Tienes '+count(q.i)+'/'+q.cnt:''))+'<br><small>Dada por: '+(C.npcName(q.npc))+(q.kind==='talk'?' · entregar a: '+C.npcName(q.to):'')+'</small></div>'}
  if(!any)h+='<p>No tienes misiones. Habla con los habitantes de las ciudades (acércate y pulsa E o el botón Hablar).</p>'}
 else if(panelTab==='magia'||panelTab==='grupo'||panelTab==='aj')h+=R.X.tab(panelTab);
 else h+=helpHtml()+(R.X.help?R.X.help():'');
 $('pbody').innerHTML=h;openPanel()}
function helpHtml(){return'<h3>Guía rápida</h3><p><b>Tu personaje:</b> al crearlo eliges un aspecto (4 masculinos y 4 femeninos) y, aparte, tu vocación. Cualquier aspecto sirve con cualquier vocación; la vocación define tus armas y habilidades. El arma y el escudo que tienes equipados se ven en las manos de tu personaje; los objetos de nivel alto brillan con un tinte propio. Las armas y escudos de nivel alto (legendarios) tienen su propio modelo y brillo. Tu personaje camina, corre, bebe pociones, ataca, lanza hechizos, dispara, recibe golpes y cae derrotado con animaciones propias.</p><p><b>Moverte:</b> WASD o flechas (en el celular, el joystick). <b>Atacar:</b> Espacio o el botón Atacar: golpea al monstruo más cercano al alcance de tu arma.</p>'+
 '<p><b>Hechizos:</b> teclas 1 a 4 (o toca los botones de abajo). Cuestan maná y se desbloquean por nivel. <b>Pociones:</b> H vida, J maná.</p>'+
 '<p><b>Subir de nivel:</b> derrota monstruos. Cuanto más lejos de Puerto Alba, más peligrosos y más experiencia dan. Tu arma, escudo y magia también suben usándolos.</p>'+
 '<p><b>Niveles hasta 500:</b> cada nivel cuesta más que el anterior. Hasta el nivel 20 avanzas rápido; a partir del 100 hacen falta cientos de horas. Con cada nivel ganas vida, maná y capacidad según tu vocación, y tu daño y curación aumentan.</p>'+
 '<p><b>Zonas de peligro:</b> cerca de las ciudades hay criaturas suaves; las cuevas y las tierras lejanas guardan monstruos fuertes y jefes. El equipo de nivel 40 en adelante solo lo sueltan los monstruos y los jefes. Cuando sube de nivel tu personaje, llegan invasiones a las ciudades que se ajustan a tu nivel.</p>'+
 '<p><b>Botín y oro:</b> los monstruos sueltan oro y objetos que van directo a tu mochila (si hay espacio y peso). Véndelos a los mercaderes, herreros y taberneros.</p>'+
 '<p><b>Equipo:</b> abre la Mochila (tecla I), toca un objeto y elige Equipar. Algunos son raros y más fuertes. Cada objeto pide nivel y vocación.</p>'+
 '<p><b>Misiones:</b> habla con los habitantes (E). <b>Invasiones:</b> de vez en cuando una horda ataca una ciudad: defiéndela para ganar recompensa.</p>'+
 '<p><b>Si mueres:</b> pierdes el 10% de tu experiencia y vuelves a la capital. Las ciudades son zonas seguras.</p>'+
 '<p><b>Habilidades:</b> alrededor del botón de ataque (o abajo en PC) están tus 4 habilidades, el botón 🔁 cambia de barra (tecla Q) y las pociones. Ordénalas en ⚙ Ajustes. Teclas 1–4, H, J, R.</p><p><small>Atajos: I mochila · C personaje · L misiones · M mapa · Q cambiar barra · E hablar · Esc cerrar.</small></p>'}
function panelClick(e){const b=e.target.closest('button,.slot');if(!b)return;snd('click',40);const dd=b.dataset;
 if(dd.x!==undefined){R.X.click(dd.x);return}
 if(dlg){dlgClick(e);return}
 if(dd.pt){panelTab=dd.pt;selSlot=null;renderPanel();return}
 if(dd.i!==undefined){selSlot=+dd.i;renderPanel();return}
 if(dd.e){unequip(dd.e);renderPanel();return}
 if(dd.use&&selSlot!==null){useItem(selSlot);selSlot=null;renderPanel();return}
 if(dd.drop&&selSlot!==null){dropItem(selSlot);selSlot=null;renderPanel()}}
function buildUI(){const st=document.createElement('style');st.textContent=CSS;document.head.appendChild(st);const d=document.createElement('div');
 d.innerHTML='<div id="hud"><div class="lv" id="hlv">Nv 1</div><div class="bars"><div class="bar hp"><i id="hpi"></i><span id="hpt"></span></div><div class="bar mp"><i id="mpi"></i><span id="mpt"></span></div><div class="bar xp" style="height:4px;border-radius:2px"><i id="xpi"></i></div></div></div>'+
 '<div id="hot"></div><div id="menu"><button data-m="inv" title="Mochila"><i>🎒</i>Mochila</button><button data-m="ch" title="Personaje"><i>👤</i>Perso</button><button data-m="q" title="Misiones"><i>📜</i>Misión</button><button data-m="magia" title="Magia"><i>✨</i>Magia</button><button data-m="grupo" title="Grupo"><i>👥</i>Grupo</button><button data-m="help" title="Ayuda"><i>❓</i>Ayuda</button><button data-m="aj" title="Ajustes"><i>⚙️</i>Ajustes</button></div><div id="toast"></div><button id="talk">Hablar (E)</button>'+
 '<div id="pnl"><div id="phd"><span id="ptitle"></span><button id="pclose">✕</button></div><div id="pbody"></div></div>'+
 '<div id="death"><div>Has muerto</div><div id="deathTxt" style="font:600 15px system-ui;margin-top:8px"></div><button id="respawn">Volver a la capital</button></div>';
 while(d.firstChild)document.body.appendChild(d.firstChild);
 $('phd').firstChild.textContent='Mochila y personaje';
 $('pbody').addEventListener('click',panelClick);$('pclose').onclick=closeP;$('respawn').onclick=R.respawn;$('talk').onclick=R.interact;
 $('menu').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if($('pnl').style.display==='block'&&panelTab===b.dataset.m&&!dlg){closeP();return}dlg=null;panelTab=b.dataset.m;selSlot=null;renderPanel()});
 {const t=document.createElement('div');t.id='tut';t.style.display='none';t.innerHTML='<button title="Ocultar guía">✕</button><div id="tutx"></div>';document.body.appendChild(t);t.querySelector('button').onclick=()=>{S.set.tut=S.set.tut||{};S.set.tut.off=1;save();t.style.display='none'}}
 buildHot();addEventListener('resize',()=>setTimeout(layoutHot,60));addEventListener('orientationchange',()=>setTimeout(layoutHot,300));setTimeout(layoutHot,400);setTimeout(layoutHot,1500)}
/* ---------- guía de primeros pasos ---------- */
const TUT=[['mv','Muévete','Usa el joystick (o WASD) para caminar por la ciudad.'],['npc','Habla con alguien','Acércate a un personaje de la ciudad y pulsa E (o el botón de hablar).'],['bag','Abre tu mochila','Toca 🎒 Mochila (o la tecla I) y equipa un arma.'],['kill','Derrota a un monstruo','Sal de la ciudad y pulsa Atacar cerca de un monstruo.'],['cast','Usa una habilidad','Toca una de tus habilidades junto al botón Atacar (teclas 1–4).'],['loot','Saquea el cadáver','Acércate al cadáver brillante y pulsa E para recoger el botín.']];
R.tutFlag=k=>{if(!S)return;const t=S.set.tut=S.set.tut||{};if(!t[k]){t[k]=1;save()}};
let tutT=0,tutP0=null;
function tutUpdate(dt){tutT-=dt;if(tutT>0)return;tutT=.6;const el=$('tut');if(!el)return;const t=S.set.tut=S.set.tut||{};if(t.off||S.lvl>=6){el.style.display='none';return}
 const P=C.PL;if(!tutP0)tutP0=[P.x,P.z];if(!t.mv&&Math.hypot(P.x-tutP0[0],P.z-tutP0[1])>6)R.tutFlag('mv');
 const nx=TUT.find(x=>!t[x[0]]);if(!nx){t.off=1;save();el.style.display='none';toast('¡Listo! Ya conoces lo básico. Explora el mundo.','#9dff7a');return}
 const done=TUT.filter(x=>t[x[0]]).length;el.style.display='block';$('tutx').innerHTML='<b>Primeros pasos '+done+'/'+TUT.length+'</b>'+nx[1]+': '+nx[2]}
/* ---------- barras de habilidades ---------- */
const ICO_S=[[/golpe|punio|palma|tajo/,'⚔️'],[/grito|furia/,'📣'],[/piel|muro|cuerpo_piedra|escudo/,'🛡️'],[/torbellino|rafaga/,'🌀'],[/terremoto/,'💥'],[/disparo|flecha|tiro|granizo/,'🏹'],[/cura|sanar|curativa|regener|meditar/,'💚'],[/rayo_luz|juicio/,'☀️'],[/dardo|arcan|cataclismo/,'🔮'],[/llamarada|fuego|meteoro/,'🔥'],[/espina|escarcha|hielo|ventisca/,'❄️'],[/enredadera/,'🌿'],[/onda/,'💫']];
function spIcon(sp){for(const[re,ic]of ICO_S)if(re.test(sp.id))return ic;return sp.k==='heal'?'💚':sp.k==='buff'?'🛡️':sp.k==='aoe'?'🌀':'✨'}
function ensureBars(){const n=D.SPELLS[VOC].length;let b=S.set.bars;
 if(!b||!b.slots){b=S.set.bars={cur:0,n,slots:[[-1,-1,-1,-1],[-1,-1,-1,-1],[-1,-1,-1,-1]]};for(let i=0;i<12&&i<n;i++)b.slots[Math.floor(i/4)][i%4]=i}
 else if((b.n||0)<n){const used=new Set(b.slots.flat());for(let i=b.n||0;i<n;i++){if(used.has(i))continue;outer:for(const r of b.slots)for(let k=0;k<4;k++)if(r[k]<0){r[k]=i;break outer}}b.n=n}
 b.cur=Math.min(Math.max(b.cur||0,0),2);return b}
const barUsed=b=>b.slots[b.cur].some(x=>x>=0);
R.bars=()=>ensureBars();R.rebuildHot=()=>{buildHot()};R.spIcon=spIcon;
R.setSlot=(bar,k,idx)=>{const b=ensureBars();b.slots[bar][k]=idx;save();buildHot()};
R.castSlot=k=>{const b=ensureBars(),i=b.slots[b.cur][k];if(i>=0)R.cast(i);else{toast('Casilla vacía: elige una habilidad en Ajustes','#ccc')}};
R.swapBar=()=>{const b=ensureBars();let nx=b.cur;for(let t=1;t<=3;t++){const c=(b.cur+t)%3;if(b.slots[c].some(x=>x>=0)){nx=c;break}}if(nx===b.cur){toast('No tienes otra barra con habilidades. Configúralas en Ajustes','#ccc');return}b.cur=nx;save();buildHot();toast('Barra '+(nx+1),'#9fd0ff')};
function buildHot(){let hot=$('hot');if(hot)hot.remove();hot=document.createElement('div');hot.id='hot';document.body.appendChild(hot);
 const b=ensureBars(),sp=D.SPELLS[VOC];
 for(let k=0;k<4;k++){const i=b.slots[b.cur][k],e=document.createElement('button');e.className='sk';e.dataset.k=k;
  if(i<0||!sp[i]){e.classList.add('empty');e.innerHTML='<small>'+(k+1)+'</small><i class="ic">＋</i>'}
  else{const q=sp[i];e.dataset.s=i;e.title=q.n+' · '+q.mp+' maná';e.innerHTML='<small>'+(k+1)+'</small><i class="ic">'+spIcon(q)+'</i><em>'+q.n.split(' ').filter(w=>!/^(de|del|la|el)$/i.test(w))[0].slice(0,9)+'</em><span class="cdv"></span>'}
  hot.appendChild(e)}
 const sw=document.createElement('button');sw.className='sw';sw.dataset.sw=1;sw.title='Cambiar barra de habilidades (Q)';sw.innerHTML='<i class="ic">🔁</i><em>Barra '+(b.cur+1)+'</em>';hot.appendChild(sw);
 for(const[k,ic,l,key]of[['hp','🧪','Vida','H'],['mp','🧪','Maná','J'],['rn','🔷','Runa','R']]){const e=document.createElement('button');e.className='pt '+k;e.dataset.p=k;e.title=l+' ('+key+')';e.innerHTML='<small>'+key+'</small><i class="ic">'+ic+'</i><em class="pc">0</em>';hot.appendChild(e)}
 hot.addEventListener('pointerdown',e=>{const t=e.target.closest('button');if(!t)return;e.preventDefault();
  if(t.dataset.sw)R.swapBar();else if(t.dataset.k!==undefined){if(t.classList.contains('empty')){panelTab='aj';selSlot=null;renderPanel()}else R.cast(+t.dataset.s)}else if(t.dataset.p==='rn')R.X.rune();else usePot(t.dataset.p)});
 layoutHot()}
function layoutHot(){const hot=$('hot'),atk=$('atk');if(!hot)return;const coarse=matchMedia('(pointer:coarse)').matches&&atk&&getComputedStyle(atk).display!=='none';
 hot.classList.toggle('t',coarse);const bs=[...hot.children];
 if(!coarse){bs.forEach(e=>{e.style.left=e.style.top='';});return}
 const r=atk.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,sc=Math.max(.78,Math.min(1,innerHeight/430)),R1=r.width/2+50*sc,R2=R1+44*sc;
 hot.style.setProperty('--sk',Math.round(42*sc)+'px');hot.style.setProperty('--pt',Math.round(38*sc)+'px');
 const put=(e,ang,rad,sz)=>{const a=ang*Math.PI/180;e.style.left=Math.round(cx+Math.cos(a)*rad-sz/2)+'px';e.style.top=Math.round(cy-Math.sin(a)*rad-sz/2)+'px'};
 const sk=bs.filter(e=>e.classList.contains('sk')),pt=bs.filter(e=>e.classList.contains('pt')),sw=bs.find(e=>e.classList.contains('sw'));
 sk.forEach((e,i)=>put(e,[180,150,120,90][i],R1,42*sc));
 if(sw){sw.style.width=sw.style.height=Math.round(36*sc)+'px';put(sw,57,R1+2,36*sc)}
 pt.forEach((e,i)=>put(e,[172,143,114][i],R2+4*sc,38*sc))}
function keys(e){if(e.target&&/input|textarea/i.test(e.target.tagName))return;const c=e.code;
 if(c==='KeyI'||c==='KeyC'||c==='KeyL'){const t=c==='KeyI'?'inv':c==='KeyC'?'ch':'q';if($('pnl').style.display==='block'&&panelTab===t&&!dlg){closeP();return}dlg=null;panelTab=t;selSlot=null;renderPanel()}
 else if(c==='KeyE')R.interact();else if(c==='Escape')closeP();
 else if(c==='Digit1'||c==='Digit2'||c==='Digit3'||c==='Digit4')R.castSlot(+c.slice(5)-1);else if(c==='KeyQ')R.swapBar();
 else if(c==='KeyH')usePot('hp');else if(c==='KeyJ')usePot('mp');else if(c==='KeyR')R.X.rune()}
/* ================= bucle ================= */
let hudT=0,regT=0,saveT=0,lastNpc=null;
const mel=new Map();
function monLabels(){for(const o of C.Mon.list){let m=mel.get(o);if(!m){const e=document.createElement('div');e.className='mon';e.innerHTML=(o.md?o.md.n:'')+'<div class="mb"><i></i></div>';$('lab').appendChild(e);m={e,i:e.querySelector('i'),w:-1};mel.set(o,m)}
  if(o.dead){m.e.style.display='none';continue}
  const p=C.proj(o.x,o.d.h+.5,o.z);m.e.style.display=p[2]?'':'none';m.e.style.left=p[0]+'px';m.e.style.top=p[1]+'px';const w=Math.round(o.hp/o.mx*100);if(w!==m.w){m.w=w;m.i.style.width=w+'%';m.i.style.background=w>50?'#4cd04c':w>25?'#e6c43c':'#e0443c'}}}
R.onRemove=o=>{const m=mel.get(o);if(m){m.e.remove();mel.delete(o)}};
R.update=dt=>{if(!S)return;S.t+=dt;tutUpdate(dt);
 if(S.cmb>0)S.cmb-=dt;if(cd>0)cd-=dt;if(gcd>0)gcd-=dt;if(potCd>0)potCd-=dt;for(const k in cds)if(cds[k]>0)cds[k]-=dt;
 if(S.buf)for(const k in S.buf)if(S.buf[k].t>0)S.buf[k].t-=dt;
 for(let i=timers.length-1;i>=0;i--){timers[i].t-=dt;if(timers[i].t<=0){const f=timers[i].f;timers.splice(i,1);f()}}
 updFx(dt);
 if(!S.dead){regT+=dt;if(regT>=1){regT=0;const hm=maxHp(),mm=maxMp(),f=S.food>0;if(S.food>0)S.food-=1;
   const rk=R.X.restMul();S.hp=Math.min(hm,S.hp+(hm*(f?.012:.003)+.25)*rk);S.mp=Math.min(mm,S.mp+(mm*(f?.012:.004)+.3)*rk)}
  // invasiones
  if(!raid){S.raidT-=dt;if(S.raidT<=0){S.raidT=600+Math.random()*420;if(!C.zone(C.PL.x,C.PL.z).deep)startRaid()}}else{raid.t+=dt;if(raid.t>480){for(const o of C.Mon.list)if(o.raid&&!o.dead)C.Mon.remove(o);raid=null;toast('La invasión se dispersó','#aaa')}}}
 R.X.update(dt);
 saveT+=dt;if(saveT>10){saveT=0;save()}
 monLabels();
 hudT+=dt;if(hudT>.08){hudT=0;const hm=maxHp(),mm=maxMp(),nx=D.xpFor(S.lvl+1),pr=D.xpFor(S.lvl);
  $('hlv').textContent='Nv '+S.lvl;$('hpi').style.width=Math.max(0,S.hp/hm*100)+'%';$('hpt').textContent=Math.ceil(S.hp)+' / '+hm;$('mpi').style.width=S.mp/mm*100+'%';$('mpt').textContent=Math.floor(S.mp)+' / '+mm;$('xpi').style.width=Math.min(100,(S.xp-pr)/(nx-pr)*100)+'%';
  for(const e of $('hot').querySelectorAll('.sk[data-s]')){const sp=D.SPELLS[VOC][+e.dataset.s];e.classList.toggle('lock',S.lvl<sp.lv||S.mp<sp.mp);const c=Math.max(cds[sp.id]||0,gcd);e.querySelector('.cdv').style.height=c>0?Math.min(100,c/Math.max(sp.cd,1.1)*100)+'%':'0'}
  const n=(S.dead||$('pnl').style.display==='block')?null:nearTarget(),nk=n?n.key:'';if(nk!==lastNpc){lastNpc=nk;$('talk').style.display=n?'block':'none';if(n)$('talk').textContent=(n.verb||'Hablar con')+' '+(n.label||'')+' (E)'}
  const nh=S.inv.reduce((a,x)=>a+(x&&I[x.id].heal?x.q:0),0),nm=S.inv.reduce((a,x)=>a+(x&&I[x.id].mana?x.q:0),0),nr=S.inv.reduce((a,x)=>a+(x&&I[x.id].t==='runa'?x.q:0),0);$('hot').querySelector('[data-p=hp] .pc').textContent=nh;$('hot').querySelector('[data-p=mp] .pc').textContent=nm;$('hot').querySelector('[data-p=rn] .pc').textContent=nr;R.X.hud();
  if($('pnl').style.display==='block'&&!dlg&&panelTab==='ch')renderPanel()}};
R.init=o=>{C=o;VOC=o.voc;D.DM=(D.VOC[VOC]&&D.VOC[VOC].dm)||1;mkFx();if(new URLSearchParams(location.search).get('reset')==='1')try{localStorage.removeItem('mundo_rpg_'+VOC)}catch(e){}S=load(VOC);S.buf=S.buf||{};{const df=fresh(VOC);for(const k of ['stam','soul','depot','mail','houses','vis','set','off','last'])if(S[k]===undefined)S[k]=df[k]}cds={};if(S.dead){S.dead=false;S.hp=Math.max(S.hp,1)}fitInv();buildUI();addEventListener('keydown',keys);R.X.init();
 C.Mon.init(Object.assign({},C.monCfg,{onMonHit:R.hurt,onKill:R.onKill,onRemove:R.onRemove}));
 window.addEventListener('beforeunload',save);setTimeout(()=>{const h=$('hint');if(h)h.style.opacity=0},14000)};
R.I={get S(){return S},get C(){return C},get VOC(){return VOC},D,I,$,ri,rnd,toast,num,addItem,takeItem,count,itemName,save,addXp,train,weight,cap,maxHp,maxMp,eqBonus,weapon,rar,mitigate,dealt,faceTo,nearest,openDialog,renderPanel,closeP,statTxt,sellVal,fitInv,nSlots,setPanel:h=>{dlg=null;$('pbody').innerHTML=h;$('ptitle').textContent='';openPanel()},setTab:t=>{panelTab=t},spIcon,bars:()=>ensureBars(),isOpen:()=>$('pnl').style.display==='block'};
R.Dd=D;R.C=()=>C;R.reset=()=>{localStorage.removeItem('mundo_rpg_'+VOC);location.reload()};
})();
