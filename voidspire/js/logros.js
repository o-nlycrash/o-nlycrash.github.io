/* =========================================================
   LOGROS y RECOMPENSA DIARIA · se ven dentro del panel 🎟 (pestañas Diario y Logros), sin botones nuevos.
   Datos en hero.pass.lg = {st (racha), last (día ET), got:[ids], b (jefes), cl (veces reclamadas)}
   Solo dan oro y puntos del Pase (nunca cosméticos: esos son de pago).
   ========================================================= */
const LOGROS=(()=>{
const dayET=()=>Math.floor((Date.now()-5*36e5)/864e5);
const L=()=>{hero.pass=hero.pass||{pts:0,done:[],prem:0};hero.pass.done=hero.pass.done||[];const l=hero.pass.lg=hero.pass.lg||{st:0,last:0,got:[],b:0};l.got=l.got||[];return l};
const kills=()=>Object.values(hero.kc||{}).reduce((a,b)=>a+(b|0),0);
const qDone=()=>Object.values(hero.q||{}).filter(q=>q&&q.s==='d').length;
const maxKc=()=>Math.max(0,...Object.values(hero.kc||{}).map(x=>x|0));
const gl=n=>Math.round(n);
/* [id, icono, nombre, cómo, valor actual, meta, oro, puntos de pase] */
const LIST=[
 ['lv10','⭐','Aprendiz','Llega al nivel 10',()=>hero.lv,10,500,5],
 ['lv30','⭐','Aventurero','Llega al nivel 30',()=>hero.lv,30,3000,10],
 ['lv60','🌟','Veterano','Llega al nivel 60',()=>hero.lv,60,8000,15],
 ['lv100','🌟','Héroe','Llega al nivel 100',()=>hero.lv,100,25000,20],
 ['lv200','💫','Leyenda','Llega al nivel 200',()=>hero.lv,200,80000,30],
 ['lv300','👑','Máximo poder','Llega al nivel 300',()=>hero.lv,300,250000,40],
 ['k100','⚔','Cazador','Mata 100 monstruos',kills,100,400,5],
 ['k1000','⚔','Cazador experto','Mata 1.000 monstruos',kills,1000,4000,10],
 ['k10000','⚔','Exterminador','Mata 10.000 monstruos',kills,10000,40000,25],
 ['b10','👑','Cazajefes','Derrota 10 jefes',()=>L().b,10,3000,10],
 ['b100','👑','Terror de jefes','Derrota 100 jefes',()=>L().b,100,30000,25],
 ['be','📖','Estudioso','Mata 250 veces a un mismo monstruo',maxKc,250,5000,10],
 ['q10','📜','Mandadero','Completa 10 misiones',qDone,10,1500,5],
 ['q50','📜','Héroe del reino','Completa 50 misiones',qDone,50,12000,15],
 ['q120','📜','Cronista','Completa 120 misiones',qDone,120,40000,25],
 ['casa','🏠','Con techo propio','Alquila una casa',()=>(hero.house&&hero.house.id)?1:0,1,800,5],
 ['gremio','🏰','Compañero de gremio','Entra o funda un gremio',()=>hero.guild?1:0,1,800,5],
 ['monta','🐺','Jinete','Consigue una montura',()=>(hero.mounts||[]).length,1,2000,10],
 ['comp','🐾','Nunca solo','Consigue un compañero de pelea',()=>(hero.comps||[]).length,1,2000,10],
 ['dias7','📅','Constante','Reclama la recompensa diaria 7 veces',()=>L().cl|0,7,1500,10],
 ['dias30','📅','Fiel','Reclama la recompensa diaria 30 veces',()=>L().cl|0,30,12000,25]
];
const done=a=>a[4]()>=a[5],got=a=>L().got.includes(a[0]);
function claimAch(id){const a=LIST.find(x=>x[0]===id);if(!a||!done(a)||got(a))return;const l=L();l.got.push(id);hero.gold+=a[6];
  try{if(typeof COS!=='undefined'&&COS.pts)COS.pts(a[7])}catch(e){}toast('🏆 '+a[2]+': +'+gp(a[6])+' y '+a[7]+' pts de Pase',3200);try{saveGame()}catch(e){}}
/* diario: 7 días de ciclo; el oro sube con tu nivel */
const dayGold=(d,lv)=>gl((100+Math.min(lv,100)*12)*d*(d===7?1.5:1));
function status(){const l=L(),t=dayET();return{can:l.last!==t,st:l.last===t?l.st:(l.last===t-1?l.st:0),today:t}}
function claimDaily(){const l=L(),t=dayET();if(l.last===t)return;l.st=(l.last===t-1)?(l.st|0)+1:1;l.last=t;l.cl=(l.cl|0)+1;const d=((l.st-1)%7)+1,g=dayGold(d,hero.lv);hero.gold+=g;
  try{if(typeof COS!=='undefined'&&COS.pts)COS.pts(d===7?15:3)}catch(e){}toast('📅 Día '+d+' de racha: +'+gp(g)+(d===7?' y 15 pts de Pase':' y 3 pts de Pase'),3600);try{saveGame()}catch(e){}}
const pending=()=>{try{if(hero.lv<5)return false;return status().can||LIST.some(a=>done(a)&&!got(a))}catch(e){return false}};
function html(tab){let o='';
  if(tab==='dia'){const s=status(),next=s.can?(s.st%7)+1:((s.st-1)%7)+1,cur=s.can?null:((s.st-1)%7)+1;
    o+='<div class="note">📅 Entra cada día (cambia a medianoche, hora del Este de EE.UU.) y reclama. Si faltas un día la racha vuelve a empezar. El día 7 da un 50% más.</div>';
    for(let d=1;d<=7;d++){const isNext=s.can&&d===next,isDone=!s.can&&d<=cur;
      o+='<div class="row" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:5px 0;padding:6px;border-radius:12px;background:rgba(255,255,255,'+(isNext?'.14':'.05')+');opacity:'+(isDone?.55:1)+'"><span><b>Día '+d+(d===7?' 🎁':'')+'</b><br><span style="font-size:12px">🪙 '+gp(dayGold(d,hero.lv))+' · '+(d===7?15:3)+' pts de Pase</span></span>'+(isDone?'<span class="sub">✔</span>':(isNext?'<button class="sb go" data-a="lg:d">Reclamar</button>':''))+'</div>'}
    if(!s.can)o+='<div class="note">Ya reclamaste hoy. Vuelve mañana: llevas <b>'+s.st+'</b> día(s) seguidos.</div>'}
  else{const n=LIST.filter(got).length;o+='<div class="note">🏆 Logros: <b>'+n+' / '+LIST.length+'</b>. Dan oro y puntos del Pase.</div><div style="max-height:52vh;overflow:auto">';
    LIST.slice().sort((a,b)=>(got(a)-got(b))||((done(b)-done(a)))).forEach(a=>{const v=Math.min(a[4](),a[5]),ok=done(a),g=got(a);
      o+='<div class="row" style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin:5px 0;padding:6px;border-radius:12px;background:rgba(255,255,255,.05);opacity:'+(g?.5:1)+'"><span><b>'+a[1]+' '+a[2]+'</b><br><span style="font-size:12px">'+a[3]+' · '+v.toLocaleString('es')+' / '+a[5].toLocaleString('es')+'<br>🪙 '+gp(a[6])+' · '+a[7]+' pts de Pase</span></span>'+(g?'<span class="sub">✔</span>':ok?'<button class="sb go" data-a="lg:a:'+a[0]+'">Reclamar</button>':'')+'</div>'});o+='</div>'}
  return o}
function act(k,id){if(k==='d')claimDaily();else if(k==='a')claimAch(id)}
/* cuenta jefes derrotados */
(function(){const o=window.killMob;if(typeof o==='function')window.killMob=function(b){const r=o.apply(this,arguments);try{if(MOBS[b.mob]&&MOBS[b.mob].boss&&!MOBS[b.mob].pl)L().b++}catch(e){}return r}})();
/* aviso al entrar si hay recompensa */
setTimeout(()=>{try{if(hero.lv>=5&&status().can)toast('📅 Tienes tu recompensa diaria: botón 🎟 → Diario',4200)}catch(e){}},9000);
return{html,act,pending,status,LIST,claimDaily,claimAch,dayGold}
})();
