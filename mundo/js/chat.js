/* Chat y barra de estado de Mundo de Alba. Local por ahora (sin servidor): guarda historial, no pesa en el juego. */
(function(){
const $=id=>document.getElementById(id),KEY='mundo_chat_v1',MAXLOG=150,MAXDOM=80,MAXLEN=255;
let log=[];try{log=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){}
let tab='all',open=false,unread=0,saveT=0,noted=false;
const css=document.createElement('style');css.textContent=`
#cht{position:fixed;left:8px;bottom:8px;width:min(310px,44vw);z-index:6;font:12px/1.3 system-ui;color:#eee;display:flex;flex-direction:column;pointer-events:none}
#cht .box{background:#0009;border:1px solid #fff3;border-radius:10px;overflow:hidden;pointer-events:auto;display:flex;flex-direction:column}
#cht .tb{display:flex;gap:2px;padding:3px;background:#000a}
#cht .tb button{flex:1;font:700 10px system-ui;padding:3px 2px;border-radius:6px;border:0;background:#fff1;color:#ccc}
#cht .tb button.on{background:#8a6b3a;color:#fff}
#cht .ms{height:120px;overflow-y:auto;padding:4px 6px;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;word-break:break-word}
#cht .ms div{margin:1px 0}#cht .ms .t{color:#8a8a8a;font-size:10px}
#cht .ms .s{color:#9fd8ff}#cht .ms .g{color:#8be58b}#cht .ms .l{color:#fff}#cht .ms .e{color:#ffb35a}
#cht input{width:100%;box-sizing:border-box;border:0;border-top:1px solid #fff2;background:#000c;color:#fff;padding:7px 8px;font:13px system-ui;outline:0}
#chb{position:fixed;left:8px;top:114px;z-index:6;display:none;padding:6px 10px;border-radius:10px;border:1px solid #fff4;background:#000b;color:#fff;font:700 13px system-ui}
#chb i{font-style:normal;background:#d33;border-radius:9px;padding:0 6px;margin-left:4px;font-size:11px}
#sbar{position:fixed;left:50%;top:6px;transform:translateX(-50%);z-index:5;display:flex;gap:6px;pointer-events:none}
#sbar span{background:#000a;border:1px solid #fff3;border-radius:12px;padding:3px 9px;font:700 11px system-ui;color:#ddd;white-space:nowrap}
#sbar .dot{display:inline-block;width:8px;height:8px;border-radius:50%;background:#888;margin-right:5px;vertical-align:0}
@media (max-width:760px),(max-height:520px){#cht{display:none;left:8px;top:150px;bottom:auto;width:min(320px,58vw)}#sbar{left:8px;top:84px;transform:none}#cht.show{display:flex}#cht .ms{height:min(110px,24vh)}#chb{display:block}}

`;document.head.appendChild(css);
const root=document.createElement('div');root.id='cht';root.innerHTML='<div class="box"><div class="tb"><button data-t="all" class="on">Todo</button><button data-t="l">Local</button><button data-t="s">Sistema</button><button data-t="g">Grupo</button></div><div class="ms"></div><input maxlength="'+MAXLEN+'" placeholder="Enter para escribir…" autocomplete="off"></div>';
document.body.appendChild(root);
const btn=document.createElement('button');btn.id='chb';btn.innerHTML='💬 Chat<i style="display:none"></i>';document.body.appendChild(btn);
const sb=document.createElement('div');sb.id='sbar';sb.innerHTML='<span id="sbc"><b class="dot"></b>Modo solo</span><span id="sbg">👥 1</span>';document.body.appendChild(sb);
const ms=root.querySelector('.ms'),inp=root.querySelector('input');
const hh=t=>{const d=new Date(t);return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
const esc=s=>s.replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
function line(m){const e=document.createElement('div');e.className=m.k;e.innerHTML='<span class="t">'+hh(m.t)+'</span> '+(m.k==='l'&&m.n?'<b>'+esc(m.n)+':</b> ':'')+esc(m.x);return e}
function render(){ms.textContent='';const f=log.filter(m=>tab==='all'||m.k===tab).slice(-MAXDOM),fr=document.createDocumentFragment();for(const m of f)fr.appendChild(line(m));ms.appendChild(fr);ms.scrollTop=1e9}
function push(k,x,n){const m={k,x:String(x).slice(0,MAXLEN),n,t:Date.now()};log.push(m);if(log.length>MAXLEN+MAXLOG)log=log.slice(-MAXLOG);
 if(tab==='all'||tab===k){const stick=ms.scrollTop+ms.clientHeight>=ms.scrollHeight-24;ms.appendChild(line(m));while(ms.children.length>MAXDOM)ms.firstChild.remove();if(stick)ms.scrollTop=1e9}
 if(!root.classList.contains('show')&&btn.offsetParent){unread++;const i=btn.querySelector('i');i.style.display='';i.textContent=unread}
 clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(log.slice(-MAXLOG)))}catch(e){}},1500)}
root.querySelector('.tb').onclick=e=>{const t=e.target.dataset.t;if(!t)return;tab=t;for(const b of root.querySelectorAll('.tb button'))b.classList.toggle('on',b.dataset.t===t);render()};
btn.onclick=()=>{root.classList.toggle('show');unread=0;btn.querySelector('i').style.display='none';if(root.classList.contains('show')){render();}};
function send(){const t=inp.value.trim();inp.value='';if(!t){inp.blur();return}
 if(t[0]==='/'){if(/^\/(ayuda|help)/i.test(t))push('s','Comandos: /ayuda. El chat con otros jugadores se activará cuando el juego sea en línea.');else push('s','Comando desconocido. Prueba /ayuda');return}
 if(window.NET&&NET.mode==='online'){if(NET.online)NET.sendChat(t);else push('s','Sin conexión con el servidor. Reintentando…');return}
 push(PARTYON()?'g':'l',t,'Tú');
 if(!noted){noted=true;push('s','Por ahora estás solo en el mundo: tus mensajes sólo los ves tú. Cuando el juego sea en línea los verán los demás.')}}
const PARTYON=()=>tab==='g';
inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){send()}else if(e.key==='Escape'){inp.blur()}});
inp.addEventListener('keyup',e=>e.stopPropagation());
addEventListener('keydown',e=>{if(e.code==='Enter'&&document.activeElement!==inp&&!document.querySelector('#pnl[style*="block"]')){e.preventDefault();if(!root.classList.contains('show')&&btn.offsetParent){btn.click()}inp.focus()}});
// registrar los avisos del juego como mensajes de sistema
(function w(){const tb=$('toast');if(!tb)return setTimeout(w,500);new MutationObserver(ms2=>{for(const r of ms2)for(const n of r.addedNodes)if(n.nodeType===1&&n.textContent)push('s',n.textContent)}).observe(tb,{childList:true})})();
// barra de estado
window.CHAT={push,status(on,n){const c=$('sbc');if(c)c.innerHTML='<b class="dot" style="background:'+(on?'#4cd04c':'#d55')+'"></b>'+(on?'En línea · '+n:'Sin conexión')}};
setInterval(()=>{const R=window.RPG,P=R&&R.X&&R.X.PARTY;const g=$('sbg');if(g&&P)g.textContent='👥 '+P.members.length+(P.shared?' · exp. compartida':'')},1500);
if(!log.length)push('s','Bienvenido a Mundo de Alba. Pulsa Enter para escribir.');else render();
render();
})();
