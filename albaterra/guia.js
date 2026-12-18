// ---------- Guía de primeros pasos: objetivo claro, flecha y marcadores de misión ----------
(function(){
const KEY='pm_gs';let gs=+localStorage.getItem(KEY);if(isNaN(gs)||localStorage.getItem(KEY)===null){gs=(typeof LV!=='undefined'&&LV>=3)?99:0}
const sv=()=>{try{localStorage.setItem(KEY,String(gs))}catch(e){}};
let sx0=null,sy0=null,t0=0,hintT={};
const NP=i=>NPCS[i],pc=()=>matchMedia('(pointer:fine)').matches&&innerWidth>=900;
const q1=()=>QS.sl||{st:0,p:0},q2=()=>QS.col||{st:0};
const nearMon=t=>{let b=null,bd=1e9;for(const m of MON){if(m.dead)continue;if(t!==undefined&&m.t!==t)continue;const d=Math.hypot(m.x-P.x,m.y-P.y);if(d<bd){bd=d;b=m}}return b};
const outT=()=>{let bt=null,bd=1e9;for(const t of META.towns){const d=Math.hypot(t[1]-P.x,t[2]-P.y);if(d<bd){bd=d;bt=t}}if(!bt)return null;let dx=P.x-bt[1],dy=P.y-bt[2];const l=Math.hypot(dx,dy)||1;if(l<1){dx=1;dy=0}const r=bt[3]+9;return {x:bt[1]+dx/(Math.hypot(dx,dy)||1)*r,y:bt[2]+dy/(Math.hypot(dx,dy)||1)*r}};
const STEPS=[
 {t:'Muévete',x:()=>pc()?'Camina con WASD o las flechas. También puedes hacer clic en el suelo.':'Usa el joystick de la esquina (o toca el suelo) y camina unos pasos.',ok:()=>Math.hypot(P.x-sx0,P.y-sy0)>4},
 {t:'Habla con Doran · Herrero',x:()=>'Es el NPC con el ❗ sobre la cabeza. Acércate y tócalo'+(pc()?' (o pulsa E).':'.'),tg:()=>NP(0),ok:()=>gs>=1&&G.talk0},
 {t:'Acepta su misión',x:()=>'En la ventana de Doran abre la pestaña «Misión» y toca Aceptar.',ok:()=>q1().st>=1},
 {t:'Caza tu primer slime 🟢',x:()=>'Sal de la plaza. Toca un slime para atacarlo'+(pc()?' (Espacio también golpea; 1 y 2 lanzan hechizos).':' (el botón ⚔️ golpea; los de abajo lanzan hechizos).'),tg:()=>nearMon(0)||nearMon()||outT(),ok:()=>(q1().p||0)>=1||q1().st>=2},
 {t:()=>'Mata 10 slimes ('+Math.min(10,q1().p||0)+'/10)',x:()=>'Cada monstruo te da experiencia y oro. Si tu vida baja, usa la poción 🧪 ('+(pc()?'H':'botón de la poción')+').',tg:()=>nearMon(0)||nearMon()||outT(),ok:()=>(q1().p||0)>=10||q1().st>=2},
 {t:'Vuelve con Doran',x:()=>'Entrégale la misión para cobrar tu recompensa.',tg:()=>NP(0),ok:()=>q1().st>=2},
 {t:'Habla con Odo · Viajero',x:()=>'Tiene otra misión y vende pociones y comida. Tu oro sirve para comprar mejor equipo en la herrería.',tg:()=>NP(1),ok:()=>q2().st>=1||GOLD<(window.__g0||1e9)-1}
];
function hint(k,txt,cd){const n=Date.now();if((hintT[k]||0)>n)return;hintT[k]=n+cd;say(txt)}
window.G={talk0:0};window.__gd=()=>[gs,STEPS[gs]&&STEPS[gs].tg&&JSON.stringify(STEPS[gs].tg()&&{x:STEPS[gs].tg().x,y:STEPS[gs].tg().y})];
const _og=openShop;openShop=function(n){_og(n);if(n===NPCS[0]){G.talk0=1;if(gs<=2&&q1().st===0){SHT='q';renderShop()}}};
const el=()=>document.getElementById('uTut');
// reemplaza el tutorial viejo
tutNext=function(){};tutR=function(){};tutEv=function(){};
function render(){const e=el();if(!e)return;if(gs>=STEPS.length||SHOP||(window.DGX&&DGX.DG)){e.style.display=gs>=STEPS.length&&t0>0&&Date.now()<t0?'block':'none';return}
 const s=STEPS[gs],tt=typeof s.t==='function'?s.t():s.t;e.style.display='block';e.innerHTML='<small>🎯 Primeros pasos '+(gs+1)+'/'+STEPS.length+'</small><b>'+tt+'</b><span>'+s.x()+'</span><button id="gdX">Saltar guía</button>';document.getElementById('gdX').onclick=()=>{gs=99;sv();e.style.display='none'}}
let rT=0;
function tick(dt){if(!VOC||HP<=0)return;if(sx0===null){sx0=P.x;sy0=P.y}
 if(window.__g0===undefined)window.__g0=GOLD;
 if(gs<STEPS.length){if(STEPS[gs].ok()){gs++;sv();window.__g0=GOLD;if(gs>=STEPS.length){const e=el();e.style.display='block';e.innerHTML='<b>¡Ya sabes lo básico! 🎉</b><span>Sube de nivel para desbloquear hechizos, entra a ❓ Guía y explora más lejos: cada zona es más difícil.</span>';t0=Date.now()+9000;setTimeout(()=>{if(Date.now()>=t0)e.style.display='none'},9100);return}say('✔ Paso completado');render()}}
 rT-=dt;if(rT<=0){rT=.4;render()}
 // consejos según la situación
 if(HP<MAXHP*.4&&HP>0){const has=Object.keys(INV).some(k=>/Poción/.test(k)&&INV[k]>0);hint('hp',has?'💡 Poca vida: usa una poción ('+(pc()?'H':'botón 🧪')+')':'💡 Poca vida: aléjate de los monstruos y entra al pueblo a descansar',20000)}
 if(MP<8&&(VOC==='m'||VOC==='s'))hint('mp','💡 Sin maná: usa el ataque básico (⚔️) mientras se recupera',30000);
}
const _sc=simCombat;simCombat=function(dt){_sc(dt);try{tick(dt)}catch(e){window.__err=(window.__err||'')+e}};
// flecha y marcadores
function arrow(camx,camy){const ZZ=g.getTransform().a||1,W=cv.width/ZZ,H=cv.height/ZZ;
 // ❗ / ❓ sobre NPC de misión
 g.textAlign='center';g.font='bold 18px sans-serif';const tm=performance.now()/300;
 for(const q of QD){const n=NPCS[q.npc];if(!n||!n.x)continue;const s=QS[q.id]||{st:0},rd=s.st===1&&(q.kind==='item'?(INV[q.item]||0)>=q.n:(s.p||0)>=q.n);if(s.st===2)continue;if(s.st===1&&!rd)continue;
  const x=n.x*TS-camx,y=n.y*TS-camy-92+Math.sin(tm+q.npc)*3;if(x<-20||y<-20||x>W+20||y>H+20)continue;g.fillStyle='#000';g.fillText(rd?'❓':'❗',x+1,y+1);g.fillStyle=rd?'#7ff':'#ffd23c';g.fillText(rd?'❓':'❗',x,y)}
 if(gs>=STEPS.length||SHOP||(window.DGX&&DGX.DG))return;const st=STEPS[gs];if(!st.tg)return;const T=st.tg();if(!T)return;
 const wx=T.x*TS-camx,wy=(T.y-.4)*TS-camy,d=Math.hypot(T.x-P.x,T.y-P.y);
 if(wx>24&&wx<W-24&&wy>40&&wy<H*.6){if(d>2.2){const b=Math.sin(tm*1.6)*5;g.fillStyle='#000a';g.beginPath();g.moveTo(wx-9,wy-62+b+2);g.lineTo(wx+9,wy-62+b+2);g.lineTo(wx,wy-46+b+2);g.fill();g.fillStyle='#ffd23c';g.beginPath();g.moveTo(wx-9,wy-64+b);g.lineTo(wx+9,wy-64+b);g.lineTo(wx,wy-48+b);g.fill()}}
 else{const cx=P.x*TS-camx,cy=P.y*TS-camy-20,a=Math.atan2(T.y-P.y,T.x-P.x),r=Math.min(W,H)*.32;const px=Math.max(30,Math.min(W-30,cx+Math.cos(a)*r*1.6)),py=Math.max(60,Math.min(H*.36,cy+Math.sin(a)*r*1.2));
  g.save();g.translate(px,py);g.rotate(a);g.scale(.65,.65);g.fillStyle='#000a';g.beginPath();g.moveTo(17,2);g.lineTo(-9,-11);g.lineTo(-9,15);g.fill();g.fillStyle='#ffd23c';g.beginPath();g.moveTo(15,0);g.lineTo(-10,-12);g.lineTo(-10,12);g.fill();g.restore();
  g.font='bold 11px monospace';g.fillStyle='#000';g.fillText(Math.round(d)+' m',px+1,py+26);g.fillStyle='#fff';g.fillText(Math.round(d)+' m',px,py+25)}}
const _fx=drawFX;drawFX=function(camx,camy,dt){_fx(camx,camy,dt);try{arrow(camx,camy)}catch(e){window.__err=(window.__err||'')+'A:'+e}};
})();
