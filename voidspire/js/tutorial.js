/* ---------- tutorial gradual: una meta a la vez + botones que aparecen poco a poco ---------- */
(function(){
const card=document.createElement('div');card.id='tut';card.className='card';card.style.display='none';
card.innerHTML='<div id="tutT"></div><div id="tutS">Omitir tutorial</div>';document.body.appendChild(card);
const st=document.createElement('style');st.textContent='body.touch #tut{top:228px!important;max-width:calc(100vw - 36px)!important}#tut{position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:30;max-width:min(340px,calc(100vw - 150px));padding:7px 10px;font-size:12px;text-align:center;border:1px solid #ffd98a;pointer-events:none}#tut b{color:#ffd98a}#tutS{pointer-events:auto;cursor:pointer;opacity:.6;font-size:10px;margin-top:3px;text-decoration:underline}body.touch #tut{top:6px;max-width:calc(100vw - 300px);font-size:11px}';document.head.appendChild(st);
let kills=0,x0=null,eqOpened=false,shown=-1;
const _k=window.killMob;if(typeof _k==='function')window.killMob=function(b){const r=_k.apply(this,arguments);kills++;return r};
const bEq=document.getElementById('bEq');if(bEq)bEq.addEventListener('click',()=>{eqOpened=true});
const T=IS_TOUCH_SAFE();function IS_TOUCH_SAFE(){return /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent)||('ontouchstart' in window)}
const steps=[
 ()=>T?'<b>1/5</b> Mueve a tu personaje con el <b>joystick</b> (izquierda de la pantalla)':'<b>1/5</b> Muévete con <b>W A S D</b> o las flechas',
 ()=>T?'<b>2/5</b> Acércate a un monstruo y toca el botón grande <b>⚔️</b> para atacar':'<b>2/5</b> Acércate a un monstruo y ataca con <b>Espacio</b>',
 ()=>'<b>3/5</b> Habla con <b>Garrus, el guardia</b> (tiene un <b>❗</b> amarillo) para tu primera misión',
 ()=>'<b>4/5</b> Cumple la misión (mira el cuadro de misión) y vuelve con Garrus (<b>❓</b>)',
 ()=>'<b>5/5</b> ¡Subiste de nivel! Abre <b>🛡️ Equipo → ⚡ Habilidades</b> y elige dónde poner tu nueva habilidad'
];
function done(){return typeof hero!=='undefined'&&hero.tut>=99}
function finish(msg){hero.tut=99;card.style.display='none';if(msg&&typeof toast==='function')toast('🎉 ¡Tutorial completo! Sigue explorando; irás desbloqueando más cosas al subir de nivel.',5000);try{saveGame()}catch(e){}gate();if(typeof cityPick==='function')setTimeout(cityPick,1500)}
document.getElementById('tutS').onclick=()=>finish(false);
function gate(){const lv=hero.lv,fin=done();
 const inv=document.getElementById('bInv'),qu=document.getElementById('bQu');
 const hasQ=Object.keys(hero.q||{}).length>0;
 if(inv)inv.style.display=(fin||lv>=2)?'':'none';
 if(qu)qu.style.display=(fin||lv>=3||hasQ)?'':'none'}
setInterval(()=>{if(typeof hero==='undefined'||!hero)return;if(hero.tut===undefined)hero.tut=hero.lv>1?99:0;
 if(x0===null&&hero.x){x0={x:hero.x,y:hero.y}}
 gate();
 if(done()){card.style.display='none';return}
 let s=hero.tut|0;
 if(s===0&&x0&&Math.hypot(hero.x-x0.x,hero.y-x0.y)>220)s=1;
 if(s===1&&kills>=1)s=2;
 if(s===2&&Object.keys(hero.q||{}).length)s=3;
 if(s===3&&(hero.lv>=2||(hero.q.lobos&&hero.q.lobos.s==='d')||(Object.values(hero.q||{}).some(q=>q.s==='d'))))s=4;
 if(s===4&&hero.lv<2)s=4;
 if(s===4&&eqOpened&&hero.lv>=2){finish(true);return}
 if(s!==hero.tut){hero.tut=s;try{saveGame()}catch(e){}}
 if(shown!==s){shown=s;document.getElementById('tutT').innerHTML=steps[s]()}
 card.style.display=(document.getElementById('loading')&&document.getElementById('loading').style.display!=='none')?'none':'block'
},500);
})();
