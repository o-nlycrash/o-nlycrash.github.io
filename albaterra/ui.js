// ===== Interfaz de Albaterra (PC y celular) =====
const UI_VER='3.5';
const DISCORD_URL='https://discord.gg/8fVGkW7CR';
const S=Object.assign({music:1,mvol:.5,sfx:1,svol:.7,zoom:1,aim:0,names:1,dmg:1,mm:1,fps:0},(()=>{try{return JSON.parse(localStorage.getItem('pm_set')||'{}')}catch(e){return{}}})());
function saveSet(){try{localStorage.setItem('pm_set',JSON.stringify(S))}catch(e){}}
const isPC=()=>matchMedia('(pointer:fine)').matches&&innerWidth>=900;
const SIDE=280;
function VW(){return innerWidth-(isPC()?SIDE:0)}
function VH(){return innerHeight}
const ZF=[1.34,1,.75];
// ---------- estilos ----------
const css=document.createElement('style');css.textContent=`
#ui{font:12px/1.3 system-ui,sans-serif;color:#fff}
#ui *{box-sizing:border-box}
#ui button{font:inherit;color:#fff;cursor:pointer;touch-action:manipulation}
.up{position:fixed;background:#0b0e14e6;border:2px solid #fff3;border-radius:10px}
#uUnit{left:8px;top:8px;width:190px;padding:5px 7px;pointer-events:none;z-index:5}
#uUnit .t{display:flex;justify-content:space-between;font:bold 11px monospace;margin-bottom:3px;white-space:nowrap}
.bar{position:relative;height:13px;background:#000a;border:1px solid #fff3;border-radius:5px;margin-bottom:3px;overflow:hidden}
.bar i{position:absolute;left:0;top:0;bottom:0;width:100%;background:#c33;transition:width .15s}
.bar.m i{background:#36d}.bar.x{height:6px}.bar.x i{background:#c9a227}.bar.e i{background:#d33}
.bar span{position:absolute;left:0;right:0;text-align:center;font:bold 10px/13px monospace;text-shadow:0 0 2px #000}
#uMenu{left:8px;top:90px;display:flex;gap:4px;z-index:6;background:none;border:0;padding:0}
#uMenu button,.uTabs button{width:34px;height:34px;border-radius:9px;background:#0b0e14e6;border:2px solid #fff3;font-size:17px;padding:0;line-height:1}
#uMenu button.on,.uTabs button.on{border-color:#ffe060;background:#2a2f3d}
#uTgt{left:8px;top:130px;width:190px;padding:4px 7px;display:none;z-index:5;pointer-events:none}
#uTgt b{font:bold 11px monospace}
#uBL{display:none;left:8px;top:78px;width:190px;padding:5px;z-index:5}
#uBL h4{margin:0 0 4px;font:bold 10px monospace;opacity:.7;letter-spacing:.5px}
#uBL .r{display:flex;align-items:center;gap:5px;padding:2px 3px;border-radius:6px;cursor:pointer;font:11px monospace}
#uBL .r:hover,#uBL .r.on{background:#fff2}
#uBL .r .bar{flex:1;height:8px;margin:0}
#uSide{display:contents}
#uMini{right:8px;top:8px;width:104px;height:104px;overflow:hidden;z-index:5;padding:0;border-radius:50%}
#uMc{width:100%;height:100%;display:block;image-rendering:pixelated}
#uMz{position:absolute;right:4px;bottom:4px;display:none}
#uWin{display:none;left:50%;top:50%;transform:translate(-50%,-50%);width:min(390px,95vw);max-height:min(560px,88dvh);flex-direction:column;z-index:9;background:#0f131c;overflow:hidden}
#uWin.open{display:flex}
#uWin .hd{display:flex;align-items:center;justify-content:space-between;padding:6px 8px;border-bottom:1px solid #fff2;font:bold 13px monospace}
#uWin .hd button{background:none;border:0;font-size:18px;padding:2px 8px}
.uTabs{display:flex;gap:4px;padding:6px 8px 0}
.uTabs button{flex:1;height:32px;width:auto}
#uWb{padding:8px;overflow:auto;flex:1;font:12px monospace}
#uWb h5{margin:10px 0 4px;font:bold 11px monospace;opacity:.65;letter-spacing:.5px;text-transform:uppercase}
#uWb h5:first-child{margin-top:0}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
.cell{position:relative;aspect-ratio:1;background:#1a1f2b;border:1px solid #fff3;border-radius:8px;display:flex;align-items:center;justify-content:center;font-size:24px;cursor:pointer}
.cell.on{border-color:#ffe060}.cell small{position:absolute;right:3px;bottom:1px;font:bold 10px monospace}
.cell.eq{border-color:#4a8}
.cell.empty{opacity:.45;cursor:default;font-size:11px;flex-direction:column}
.cell.empty span{font-size:9px;opacity:.8}
.det{margin-top:8px;padding:7px;background:#1a1f2b;border-radius:8px;min-height:38px}
.btn{background:#2a6;border:0;border-radius:7px;padding:6px 10px;margin:4px 4px 0 0}
.btn.g{background:#445}.btn.off{background:#444;opacity:.55}
.kv{display:flex;justify-content:space-between;padding:2px 0}
.sk{margin:4px 0}.sk .bar{height:8px;margin:2px 0}
.qst{padding:6px 0;border-bottom:1px solid #fff1}.qst b{display:block}.qst .ok{color:#7e7}.qst .pr{color:#ffe060}
.set{display:flex;justify-content:space-between;align-items:center;padding:5px 0;gap:8px}
.sw{display:flex;gap:4px}.sw button{background:#222a38;border:1px solid #fff3;border-radius:7px;padding:5px 9px}.sw button.on{background:#38c;border-color:#8cf}
input[type=range]{width:110px}
textarea{width:100%;height:54px;background:#0a0d13;color:#cde;border:1px solid #fff3;border-radius:7px;font:10px monospace;user-select:text;-webkit-user-select:text}
.soon{opacity:.75}
#uAct{right:8px;bottom:12px;display:grid;grid-template-columns:repeat(3,48px);gap:6px;z-index:5;background:none;border:0;padding:0}
.sl{position:relative;width:48px;height:48px;border-radius:11px;background:#0b0e14e6;border:2px solid #fff4;font-size:22px;overflow:hidden;padding:0}
.sl .cd{position:absolute;left:0;right:0;bottom:0;background:#000b;height:0}
.sl small{position:absolute;right:3px;bottom:1px;font:bold 9px monospace;z-index:2;text-shadow:0 0 2px #000}
.sl .lk{position:absolute;left:2px;top:1px;font:bold 8px monospace;color:#fc6;z-index:2}
.sl.no{opacity:.45}
#uLog{left:10px;bottom:150px;width:min(250px,60vw);z-index:4;background:none;border:0;pointer-events:none;font:11px/1.25 monospace;text-shadow:0 0 3px #000,0 0 3px #000}
#uLog div{transition:opacity .6s}
#uFps{right:8px;top:120px;background:#000a;border:0;padding:1px 5px;font:10px monospace;z-index:5;display:none;border-radius:4px}
#st{background:#fff2;border-color:#fff5}
#shop{z-index:10}
body.pc #uUnit{width:230px}
body.pc #uTgt{left:calc(var(--cw)/2 - 110px);top:8px;width:220px}
body.pc #uMenu{display:none}
body.pc #uBL{display:block;left:8px;top:74px;width:230px}
body.pc #uSide{display:flex;flex-direction:column;position:fixed;right:0;top:0;bottom:0;width:${SIDE}px;background:#0b0e14;border-left:2px solid #fff3;z-index:5;padding:8px;gap:8px}
body.pc #uMini{position:relative;right:auto;top:auto;width:184px;height:184px;margin:0 auto;border-radius:10px;flex:none}
body.pc #uMz{display:flex;gap:3px}
body.pc #uMz button{width:24px;height:24px;border-radius:6px;background:#000a;border:1px solid #fff4;padding:0}
body.pc #uWin{display:flex;position:static;transform:none;width:auto;max-height:none;flex:1;min-height:0}
body.pc #uWin .hd button{display:none}
body.pc #uAct{right:auto;left:calc(var(--cw)/2 - 177px);bottom:10px;grid-template-columns:repeat(6,52px);gap:6px}
body.pc .sl{width:52px;height:52px}
body.pc #uLog{left:10px;bottom:10px;width:340px}
body.pc #uFps{right:${SIDE+8}px;top:8px}
body.pc #shop{left:calc(var(--cw)/2)}
body.pc.noact #uLog{bottom:10px}
@media (pointer:coarse) and (orientation:landscape) and (max-height:520px){#uLog{bottom:144px;width:250px}#uWin{left:calc(50% + 56px)}#uUnit{width:176px}#uMenu{top:86px}#uTgt{top:122px;width:176px}#uMini{width:92px;height:92px}#uFps{top:104px}}
@media (max-width:380px){#uUnit{width:160px}#uTgt{width:160px}#uMini{width:92px;height:92px}}
@media (pointer:coarse){.sl{width:52px;height:52px}#uAct{grid-template-columns:repeat(3,52px)}}
`;document.head.appendChild(css);
// ---------- DOM ----------
const ui=document.createElement('div');ui.id='ui';
ui.innerHTML=`<div id="uUnit" class="up"><div class="t"><span id="uNm"></span><span id="uGd"></span></div><div class="bar"><i id="uHp"></i><span id="uHt"></span></div><div class="bar m"><i id="uMp"></i><span id="uMt"></span></div><div class="bar x"><i id="uXp"></i></div></div>
<div id="uMenu" class="up"></div><div id="uTgt" class="up"></div><div id="uBL" class="up"></div><div id="uFps" class="up"></div>
<div id="uSide"><div id="uMini" class="up"><canvas id="uMc"></canvas><div id="uMz"><button onclick="mmZoom(1)">+</button><button onclick="mmZoom(-1)">−</button></div></div>
<div id="uWin" class="up"><div class="hd"><span id="uWt"></span><button onclick="winClose()">✖</button></div><div class="uTabs" id="uTb"></div><div id="uWb"></div></div></div>
<div id="uLog" class="up"></div><div id="uAct" class="up"></div>`;
document.body.appendChild(ui);
const TABS=[['bag','🎒','Mochila'],['pj','🧍','Personaje'],['mg','✨','Magia'],['so','👥','Social'],['qs','📜','Misiones'],['map','🗺️','Mapa'],['help','❓','Guía'],['set','⚙️','Ajustes']];
$('uMenu').innerHTML=TABS.map(t=>`<button data-t="${t[0]}" title="${t[2]}" onclick="winOpen('${t[0]}')">${t[1]}</button>`).join('');
$('uTb').innerHTML=TABS.map(t=>`<button data-t="${t[0]}" title="${t[2]}" onclick="winOpen('${t[0]}')">${t[1]}</button>`).join('');
let WT='bag',WSEL=null,MMR=2;
function layout(){const pc=isPC();document.body.classList.toggle('pc',pc);document.documentElement.style.setProperty('--cw',VW()+'px');cv.style.width=VW()+'px';cv.style.height=VH()+'px';
 const mc=$('uMc'),r=window.devicePixelRatio||1,s=Math.round($('uMini').clientWidth*Math.min(2,r));if(s&&mc.width!==s){mc.width=mc.height=s}
 $('uMini').style.display=S.mm?'':'none';if(pc&&!$('uWin').classList.contains('open'))$('uWin').classList.add('open')}
addEventListener('resize',layout);
function winOpen(t){if(SHOP)closeShop();if(!isPC()&&$('uWin').classList.contains('open')&&WT===t){winClose();return}WT=t;$('uWin').classList.add('open');winRender()}
function winClose(){if(isPC())return;$('uWin').classList.remove('open');for(const b of document.querySelectorAll('#uMenu button'))b.classList.remove('on')}
function winRender(){const el=$('uWb');if(!$('uWin').classList.contains('open'))return;const tab=TABS.find(t=>t[0]===WT);$('uWt').textContent=tab[1]+' '+tab[2];
 for(const b of document.querySelectorAll('#uMenu button,#uTb button'))b.classList.toggle('on',b.dataset.t===WT);
 const f={bag:rBag,pj:rPj,mg:rMg,so:rSo,qs:rQs,map:rMap,help:rHelp,set:rSet}[WT];const st=el.scrollTop;el.innerHTML=f();el.scrollTop=st;if(WT==='map')drawBigMap()}
// ---------- iconos y objetos ----------
const DMAP={};for(const d of DROPS[0])DMAP[d[0]]=d[1];
const emo=k=>NM[k]?ITEMS[NM[k]].e:DMAP[k]||'📦';
function unequip(s){const id=EQ[s];if(!id)return;const it=ITEMS[id];INV[it.n]=(INV[it.n]||0)+1;EQ[s]='';say('Guardaste: '+it.n);saveInv();winRender()}
function useItem(k){if(POTS.includes(k))usePot();else if(k==='Pan'||k==='Carne')eat();else equip(k);if(!INV[k])WSEL=null;winRender()}
function selItem(k){WSEL=WSEL===k?null:k;winRender()}
function rBag(){const ks=Object.keys(INV).sort();const used=capUsed(),mx=capMax();let h=`<div class="kv"><span>🪙 Oro</span><b>${GOLD}</b></div><div class="kv"><span>Peso</span><span>${used}/${mx} oz</span></div><div class="bar" style="height:7px"><i style="width:${Math.min(100,used/mx*100)}%;background:${used>mx*.85?'#d93':'#4a8'}"></i></div><h5>Objetos</h5><div class="grid">`;
 for(const k of ks)h+=`<div class="cell${WSEL===k?' on':''}" onclick="selItem('${k.replace(/'/g,"\\'")}')">${emo(k)}<small>${INV[k]>1?INV[k]:''}</small></div>`;
 const fill=Math.max(0,(isPC()?16:12)-ks.length);for(let i=0;i<fill;i++)h+='<div class="cell empty"></div>';h+='</div>';
 let d='<span style="opacity:.6">Toca un objeto para ver qué puedes hacer con él.</span>';
 if(WSEL&&INV[WSEL]){const id=NM[WSEL],it=id?ITEMS[id]:null;let info=SELLP[WSEL]?`Vale ${SELLP[WSEL]} 🪙 · ${wOf(WSEL)} oz`:'';let b='';
  if(it){info=(it.t==='w'?'Ataque +'+it.v:it.t==='p'?'Cura '+it.v:it.t==='f'?'Sacia '+Math.round(it.fv/60)+' min':it.t==='r'?'Regenera maná ×'+it.mr:'Defensa +'+it.v)+(it.req?' · Nv '+it.req:'')+' · '+it.wt+' oz'+(SELLP[WSEL]?' · vale '+SELLP[WSEL]+' 🪙':'');
   b=it.t==='p'?`<button class="btn" onclick="useItem('${WSEL}')">Usar</button>`:it.t==='f'?`<button class="btn" onclick="useItem('${WSEL}')">Comer</button>`:`<button class="btn" onclick="useItem('${WSEL}')">Equipar</button>`}
  d=`<b>${emo(WSEL)} ${WSEL}</b> ×${INV[WSEL]}<div style="opacity:.8">${info}</div>${b}`}
 return h+`<div class="det">${d}</div>`+(ks.length?'':'<div style="opacity:.6;margin-top:8px">Aún no tienes objetos. Derrota monstruos para conseguirlos.</div>')}
function rPj(){const v=VOCS[VOC];let h=`<div class="kv"><b>${window.PNAME||'Crash'}</b><span>${v?v.n:'—'} · Nv ${LV}</span></div><div class="bar x" style="height:8px"><i style="width:${XP/xpNeed(LV)*100}%"></i></div><div style="opacity:.7;font-size:11px">XP ${Math.floor(XP)}/${xpNeed(LV)}</div>
 <h5>Equipo</h5><div class="grid" style="grid-template-columns:repeat(3,1fr)">`;
 for(const k of ['h','w','s','a','l','b','r']){const id=EQ[k],it=id?ITEMS[id]:null;h+=it?`<div class="cell eq" onclick="unequip('${k}')" title="Toca para guardar">${it.e}<small>${SLOTN[k]}</small></div>`:`<div class="cell empty">${SLOTN[k]}<span>vacío</span></div>`}
 h+=`</div><div class="det"><div class="kv"><span>Ataque</span><b>+${atk()}</b></div><div class="kv"><span>Defensa</span><b>+${def()}</b></div><div class="kv"><span>Vida</span><b>${Math.ceil(HP)}/${MAXHP}</b></div><div class="kv"><span>Maná</span><b>${Math.floor(MP)}/${MAXMP}</b></div><div class="kv"><span>Saciedad</span><b>${FED>0?Math.ceil(FED/60)+' min':'<span style="color:#f88">¡Hambre!</span>'}</b></div></div><h5>Habilidades</h5>`;
 for(const k of Object.keys(SK)){if(SK[k].l<=0&&k!=='mag')continue;if(k==='dist'&&VOC!=='a')continue;if(k==='mel'&&VOC!=='g')continue;const p=Math.min(100,SK[k].t/skNeed(k,SK[k].l)*100);h+=`<div class="sk"><div class="kv"><span>${SKN[k]}</span><b>${SK[k].l}</b></div><div class="bar x" style="height:6px"><i style="width:${p}%;background:#4a8"></i></div></div>`}
 return h}
function rQs(){let h='',n=0;for(const q of QD){const s=QS[q.id]||{st:0},npc=NPCS[q.npc];n++;let st;
  if(s.st===2)st='<span class="ok">✔ Completada</span>';else if(s.st===1){const p=q.kind==='item'?Math.min(q.n,INV[q.item]||0):Math.min(q.n,s.p||0);st=`<span class="pr">${p}/${q.n}${p>=q.n?' · ¡Entrega la misión!':''}</span>`}else st='<span style="opacity:.7">Habla con '+npc.n.split(' ')[0]+'</span>';
  h+=`<div class="qst"><b>${q.txt}</b>${st}<div style="opacity:.6;font-size:11px">${npc.n} · ${q.rg?q.rg+' 🪙 · ':''}${q.rx} XP</div></div>`}
 return n?h:'<div style="opacity:.6">No hay misiones todavía.</div>'}
// ---------- minimapa ----------
let MMC=null;const MMCOL={};
function mmBuild(){if(MMC||!GR)return;const t=document.createElement('canvas');t.width=t.height=1;const x=t.getContext('2d');
 for(let id=0;id<16;id++){const v=TILEV[id]||TILEV[0],e=v[0];x.clearRect(0,0,1,1);x.drawImage(IMG[e[0]],e[2]*32,e[1]*32,32,32,0,0,1,1);const d=x.getImageData(0,0,1,1).data;MMCOL[id]=[d[0],d[1],d[2]]}MMCOL[12]=[84,80,92];
 const c=document.createElement('canvas');c.width=c.height=WS;const cx=c.getContext('2d'),im=cx.createImageData(WS,WS),D=im.data;
 for(let i=0;i<WS*WS;i++){const k=MMCOL[GR[i]]||[0,0,0];D[i*4]=k[0];D[i*4+1]=k[1];D[i*4+2]=k[2];D[i*4+3]=255}
 cx.putImageData(im,0,0);MMC=c}
function mmZoom(d){MMR=Math.max(0,Math.min(3,MMR+d));try{drawMini()}catch(e){}}
const MMRS=[24,40,64,110];
function mmMarks(x,w,ox,oy,sc,full){for(const t of META.towns){const px=(t[1]-ox)*sc,py=(t[2]-oy)*sc;if(px<0||py<0||px>w||py>w)continue;x.fillStyle=t[4]?'#ffd860':'#b9a';x.beginPath();x.arc(px,py,full?4:3,0,7);x.fill();x.strokeStyle='#000';x.lineWidth=1;x.stroke();if(full&&t[4]){x.fillStyle='#fff';x.font='bold 11px monospace';x.textAlign='center';x.strokeStyle='#000';x.lineWidth=3;x.strokeText(t[0],px,py-7);x.fillText(t[0],px,py-7)}}
 for(const n of NPCS)if(n.x&&!full){const px=(n.x-ox)*sc,py=(n.y-oy)*sc;if(px>0&&py>0&&px<w&&py<w){x.fillStyle='#6ff';x.fillRect(px-1.5,py-1.5,3,3)}}
 for(const m of MON)if(!m.dead){const px=(m.x-ox)*sc,py=(m.y-oy)*sc;if(px>0&&py>0&&px<w&&py<w){x.fillStyle=m.boss?'#f0f':'#f44';x.fillRect(px-1.5,py-1.5,3,3)}}}
function drawMini(){if(!S.mm||!MMC)return;const c=$('uMc'),x=c.getContext('2d'),w=c.width;if(!w)return;const R=MMRS[MMR],sc=w/(R*2),ox=P.x-R,oy=P.y-R;x.imageSmoothingEnabled=false;x.fillStyle='#0a1830';x.fillRect(0,0,w,w);
 x.drawImage(MMC,ox,oy,R*2,R*2,0,0,w,w);mmMarks(x,w,ox,oy,sc,false);x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=1.5;x.beginPath();x.arc(w/2,w/2,Math.max(3,w/36),0,7);x.fill();x.stroke();
 const d=[[0,-1],[1,0],[0,1],[-1,0]][P.dir],r=Math.max(3,w/36);x.beginPath();x.moveTo(w/2+d[0]*r*2.2,w/2+d[1]*r*2.2);x.lineTo(w/2+d[0]*r*.6-d[1]*r*.9,w/2+d[1]*r*.6+d[0]*r*.9);x.lineTo(w/2+d[0]*r*.6+d[1]*r*.9,w/2+d[1]*r*.6-d[0]*r*.9);x.fillStyle='#fff';x.fill()}
function rMap(){return '<canvas id="uBig" style="width:min(100%,58dvh);height:auto;aspect-ratio:1/1;flex:none;image-rendering:auto;border-radius:8px;border:1px solid #fff3;display:block;margin:0 auto"></canvas><div style="margin-top:6px;opacity:.75;font-size:11px">🟡 Pueblos · ⚪ Mazmorras · ⛰ Paso de montaña · ⚓ Puerto con barco · el punto blanco eres tú</div>'}
function zRings(x,s){x.save();x.textAlign='center';x.font='bold 11px sans-serif';for(const p of WORLD.pasos){const px=p[1]/WS*s,py=p[2]/WS*s;x.fillStyle='#000a';x.beginPath();x.arc(px,py,8,0,7);x.fill();x.fillStyle='#fff';x.fillText('⛰',px,py+4)}for(const t of Object.keys(WORLD.rutas)){const T=META.towns[townIdx(t)];if(!T)continue;const px=T[1]/WS*s,py=T[2]/WS*s+13;x.fillStyle='#000a';x.beginPath();x.arc(px,py,8,0,7);x.fill();x.fillStyle='#8cf';x.fillText('⚓',px,py+4)}x.restore()}
function drawBigMap(){const c=$('uBig');if(!c||!MMC)return;const s=Math.min(512,Math.round(($('uWb').clientWidth-16)*Math.min(2,window.devicePixelRatio||1)));c.width=c.height=s;const x=c.getContext('2d');x.imageSmoothingEnabled=true;x.drawImage(MMC,0,0,WS,WS,0,0,s,s);mmMarks(x,s,0,0,s/WS,true);zRings(x,s);x.fillStyle='#fff';x.strokeStyle='#000';x.lineWidth=2;x.beginPath();x.arc(P.x/WS*s,P.y/WS*s,5,0,7);x.fill();x.stroke()}
// ---------- guia y ajustes ----------
function rHelp(){const pc=isPC();return `<h5>Cómo moverte</h5><div>${pc?'WASD o flechas para caminar. Para ir más rápido aprende el hechizo Prisa. También puedes hacer clic en el suelo.':'Usa el joystick o toca el suelo para caminar.'} ${pc?'Clic':'Toca'} a un monstruo para atacarlo y a un NPC para hablar${pc?' (o pulsa E)':''}.</div>
<h5>Vocaciones</h5><div>Guerrero: cuerpo a cuerpo y mucha vida. Arquero: ataca desde 5 casillas. Mago: mucho maná y hechizos fuertes. Sanador: cura potente y ataque a distancia.</div>
<h5>Primeros pasos</h5><div>Si eres nuevo, un recuadro dorado te guía paso a paso. Las flechas amarillas señalan hacia dónde ir y a cuántos metros está. ❗ sobre un NPC = tiene una misión para ti; ❓ = ya puedes entregarla. Pulsa «Saltar guía» si prefieres explorar solo.</div><h5>Apuntado manual</h5><div>En Ajustes ⚙️ → Combate puedes cambiar de Auto a Manual. En Manual, arrastra desde ⚔️ (móvil) o usa el ratón (PC) para elegir la dirección: golpeas al primer enemigo en esa línea, o fallas. Los hechizos con botón siguen yendo al objetivo más cercano. Los hechizos y runas de ataque también siguen tu puntería: solo golpean a quien esté en la línea; si no hay nadie, fallas y gastas el maná.</div><h5>Eventos del mundo</h5><div>Cada pocos minutos, en el campo, puede aparecer una Invasión o un Jefe errante. Arriba verás un aviso con cuántos quedan, la distancia y el tiempo, y una flecha roja que te lleva. Elimínalos a todos para ganar oro, pociones y experiencia extra. Si se acaba el tiempo, se dispersan.</div><h5>Quests especiales y sets de jefes</h5><div>Los portales dorados 📜 son quests: dentro hay un recorrido más difícil y un jefe. Al vencerlo, abre el cofre y elige 1 recompensa de equipo especial (solo la primera vez). La lista está en Misiones. Los jefes (de mundo, mazmorra y quest) pueden soltar con poca probabilidad piezas de sets raros que no se venden en tiendas. Hay un espacio nuevo, Piernas, en Personaje.</div><h5>Jefes de quest</h5><div>Desde nivel 40 el jefe se cubre con un escudo al llegar a la mitad de vida: mata a sus súbditos para romperlo. Desde nivel 60 entra en furia al 20 %. Prepara pociones y esquiva los círculos rojos.</div><h5>Puzles de quest</h5><div>Roble: quédate junto a cada uno de los 4 puntos hasta que se llene el aro; cada uno hace daño e invoca monstruos. Palancas: pisa las 4 antes de que se apaguen (11 s). Lava: el suelo rojo quema; camina por las losetas claras hasta la reja.</div><h5>Raids</h5><div>Cada pocos minutos puede empezar un raid con nombre: un jefe del mundo o una invasión a un pueblo. Verás el aviso arriba, con flecha y tiempo. Algunos solo ocurren en temporada.</div><h5>Mazmorras</h5><div>Busca los portales morados cerca de los pueblos y ruinas (el nivel aparece en su etiqueta; hazlas cuando tu nivel se acerque). Dentro avanza por tres salas: elimina a todos los enemigos, resuelve el puzle de runas (pisa las placas en el mismo orden en que brillan) y derrota al guardián esquivando los círculos rojos. Cada vez que entras el puzle cambia. Tu botón «Salir» está siempre arriba. Desde nivel ~25 hay variantes: la segunda sala puede ser un pasillo de pinchos (cruza cuando las franjas se apaguen; tocar un pincho cuesta 6 % de vida) o 3 oleadas de monstruos con la entrada cerrada; y el jefe puede lanzar círculos, una línea de golpes o lluvia de golpes rojos.</div><h5>Ataque básico</h5><div>Toca el botón ⚔️ (o mantén Espacio en PC) para golpear sin parar de moverte: ataca al objetivo o al enemigo más cercano frente a ti. Guerrero pega cuerpo a cuerpo; Arquero (alcance 5), Mago (4) y Sanador (3.5) disparan gratis a distancia. El maná se recupera de a 4 cada pocos segundos (más rápido en Mago y Sanador).</div><h5>Tu héroe y tu cuenta</h5><div>Al empezar eliges nombre, raza y vocación. Tu progreso se guarda solo en este dispositivo; para pasarlo a otro usa Ajustes ⚙️ → Exportar. Muy pronto podrás guardarlo con tu cuenta de Google. ‘Nueva aventura’ en la portada borra tu héroe actual.</div><h5>Hechizos y runas</h5><div>Empiezas con Curar, Rayo, Explosión y el hechizo de tu vocación. Los demás se aprenden pagando a un Mago (cada pueblo seguro tiene uno) y piden nivel y vocación. Las <b>runas</b> se compran por cargas: cada uso gasta una carga (Muro Mágico, Muerte Súbita, Curación Máxima, bolas de fuego…) y piden nivel y nivel de magia.</div><h5>Barra de atajos</h5><div>Tienes 3 páginas de 6 casillas. En la pestaña ✨ Magia eliges un hechizo, runa, poción o comida y tocas la casilla donde quieres ponerlo. ${pc?'Teclas 1 a 6 usan la casilla; Tab cambia de página.':'Toca ⇄ sobre la barra para cambiar de página.'}</div><h5>Botín y muerte</h5><div>Los monstruos dejan un cadáver con su botín durante unos minutos; acércate y pulsa Tomar (o «auto» para recogerlo solo). Si mueres pierdes un 10 % de experiencia y algo de habilidad, y puedes perder objetos: quedan en tu cuerpo donde caíste durante 15 minutos. Los Sacerdotes venden 5 bendiciones que reducen estas pérdidas; se consumen al morir y son gratis hasta el nivel 30.</div><h5>Estamina y entrenamiento</h5><div>Cada monstruo que matas gasta estamina. Con más de 39 h ganas +50 % de experiencia; con menos de 14 h, la mitad; con 0, nada. Se recupera mientras estás fuera del juego (1 min por cada 3 min, tras 10 min fuera). Los Maestros de entrenamiento te dejan elegir una estatua: sal del juego y tu habilidad sube mientras no estás, hasta 12 h al día.</div><h5>Hora y aventureros</h5><div>El día pasa solo: de noche se oscurece y los faroles dan luz cálida (la hora aparece junto al HUD). Otros aventureros recorren pueblos y campos; toca uno para atacarlo (no se puede en pueblos seguros). Si atacas a quien no te atacó quedas Agresor ⚪ 15 min; con 3 muertes injustas en 24 h eres Sanguinario 🔴 y con 6, Maldito ⚫: sin tiendas y sin bendiciones. Los bandidos del campo atacan primero.</div><h5>Social</h5><div>En 👥 Social: <b>Grupo</b> (invita a quien tengas cerca; comparten experiencia con +15 % por miembro, si todos tienen al menos 2/3 del nivel más alto), <b>Gremio</b> (nivel 10 para entrar, nivel 8 y 1.000 🪙 para fundar), <b>Amigos</b> (te avisa si se conectan) y <b>Chat</b> (Local, Gremio, Grupo; escribe @nombre para hablar en privado). Al salir y volver, apareces donde te quedaste.</div><h5>Misiones</h5><div>Los NPC te dan encargos (matar monstruos, traer objetos). En 📜 Misiones, la sección Pistas te dice en qué dirección y a cuántos pasos está la zona más cercana. Los monstruos viven en cierto terreno y son más fuertes cuanto más lejos de Puerto Alba. Empiezas con un set de novato (daga, túnica, casco, escudo, botas).</div><h5>Vida y maná</h5><div>Se recuperan poco a poco, y solo mientras no tengas hambre; cada vocación regenera a su ritmo (el Mago recupera más maná, el Guerrero más vida). Con la Promoción (20.000 🪙, nivel 20, la ofrece un Mago) regeneras más rápido y aprendes hechizos mayores.</div>
<h5>Equipo y tiendas</h5><div>Cada ciudad segura tiene un herrero y un boticario con equipo y pociones acordes a su zona. El equipo nuevo pide un nivel mínimo (Nv). Hay 13 rangos de materiales, de Bronce a Celestial. Las pociones fuertes curan más: se usa la que mejor encaja con tu vida que falta (tecla H).</div>
<h5>Regiones y viajes</h5><div>El mundo se divide en seis regiones. Las separan montañas y ríos anchos: solo se cruzan por pasos concretos (⛰ en el mapa). Algunas regiones no tienen paso por tierra: allí hay que tomar un barco (⚓). Cada capitán ofrece solo algunos destinos, así que a veces toca ir a una ciudad para poder viajar a otra. El pasaje cuesta oro. Cuanto más lejos de Puerto Alba, más fuertes son los monstruos (nivel máximo 500) y cada uno muestra su nivel (Nv). Avanza por etapas: sube de nivel cerca de las ciudades y explora poco a poco.</div>
<h5>Subir de nivel</h5><div>Derrota monstruos: cada uno da experiencia. Tus habilidades (combate, defensa, magia) suben solas con el uso.</div>
<h5>Equipo y peso</h5><div>Compra o encuentra armas, armaduras, cascos, escudos, botas y anillos. Todo pesa: si llevas demasiado no podrás recoger más. Vende lo que te sobre a los comerciantes.</div>
<h5>Hambre</h5><div>Tu saciedad baja con el tiempo. Come pan o carne antes de que llegue a cero.</div>
<h5>Misiones</h5><div>Habla con los habitantes del pueblo. Al terminar una misión, vuelve con quien te la dio para cobrar la recompensa.</div>
<h5>Pueblos seguros</h5><div>Dentro de un pueblo (punto amarillo en el mapa) los monstruos no entran. Fuera, ve preparado.</div>`}
const NOTAS=[['3.5','18 dic','Ayuda para nuevos: en Misiones ahora aparece «🎯 Siguiente objetivo» con la mazmorra o quest más cercana que va con tu nivel (distancia y dirección). Los portales de nivel muy superior al tuyo se marcan en rojo con ⚠.'],['3.4','18 dic','40 quests nuevas: ya son 148 en todo el mapa, de nivel 6 a 490, con sus recompensas de equipo especial. Cada pueblo tiene varias cerca. Revisa Misiones para ver la lista.'],['3.3','18 dic','35 quests nuevas (ya son 106, nivel 6 a 490) y quests más estratégicas y difíciles: desde nivel 40, al bajar el jefe a la mitad de vida se cubre con un ESCUDO y no recibe daño hasta que mates a todos sus súbditos; desde nivel 60 entra en FURIA al 20 % de vida (golpea mucho más fuerte), y sus súbditos y golpes rojos duelen bastante más en niveles altos. Lleva pociones de sobra, aprende el patrón de golpes y prioriza a los súbditos. Probado con aventureros automáticos: ganan, pero gastan varias pociones.'],['3.2','18 dic','Equilibrio de nivel bajo: las mazmorras y quests de nivel 8 a 60 son más llevaderas (jefes con menos vida y golpes más suaves, y sin refuerzo extra en las quests de nivel bajo). Probado con aventureros automáticos con el equipo que se puede comprar a esos niveles (espada rúnica, armadura de placas, escudo rúnico): ganan las mazmorras de nivel 8 a 19 con las 3 vocaciones. Consejo: compra equipo en la tienda antes de entrar.'],['3.1','18 dic','25 quests nuevas (ahora 71, de nivel 20 a 455) con puzles propios dentro: Roble corrupto (golpea los 4 puntos junto al roble, cada golpe te daña e invoca monstruos), Palancas (actívalas las 4 a la vez; se apagan a los 11 s), Suelo de lava (sigue el camino de piedra clara) y, en las Inquisiciones, una oleada con un élite. El Aniquilador, el Roble Demoníaco y los Pozos de Fuego usan ahora su puzle propio. Las quests de nivel bajo son algo más suaves.'],['3.0','18 dic','¡Gran actualización de contenido! 1) 46 quests especiales (portales dorados 📜 cerca de los pueblos, nivel 6 a 490): vence al jefe y elige 1 recompensa única de equipo especial (armaduras, armas, grebas…). Se ven en Misiones. 2) Sets raros de jefes: 16 sets de 6 piezas (incluye el nuevo espacio de Piernas) que solo caen de jefes con poca probabilidad (≈7 %, más en jefes de quest y raids). 3) 28 raids con nombre: jefes del mundo (Orshabal, Ghazbarán, Morgarot, Ferumbrás…) e invasiones a los pueblos, algunas de temporada (goblins en Navidad). 4) Las mazmorras ahora tienen nombre propio (Cueva de Dragones, Cripta de Vampiros…). Ojo: las quests de nivel alto son muy difíciles.'],['2.4','18 dic','Mazmorras con variedad: las de nivel bajo siguen siendo de runas con jefe de círculos; desde nivel ~25 cada mazmorra puede traer otro desafío en la segunda sala (Pasillo de pinchos: cruza las franjas rojas cuando se apagan; Oleadas: la entrada se cierra y debes vencer 3 oleadas) y otro jefe (círculos sobre ti, línea de golpes que sale del jefe o lluvia de golpes rojos). Probado con aventureros automáticos de varios niveles.'],['2.3','18 dic','Hechizos apuntables: en modo Manual, Rayo, Golpe de fuego, Rayo mayor y las runas de ataque ahora salen hacia donde apuntas (línea dorada) y solo golpean al enemigo que esté en esa línea. Si no hay nadie, fallas y gastas el maná. En modo Auto siguen eligiendo al más cercano.'],['2.2','18 dic','Eventos del mundo: cada pocos minutos, estando en el campo, puede aparecer una Invasión (un grupo de monstruos de la zona) o un Jefe errante gigante con su escolta. Un aviso arriba te dice cuántos quedan, la distancia y el tiempo (≈7–8 min), y una flecha roja te guía; al llegar verás un círculo rojo en el suelo. Si los eliminas a todos ganas oro, pociones y experiencia extra; si se acaba el tiempo, se dispersan. No salen dentro de mazmorras ni con la tienda abierta.'],['2.1','18 dic','Mazmorras equilibradas: la dificultad ahora escala con el nivel de la mazmorra (probado con aventureros automáticos de las 4 vocaciones desde Nv 6 hasta 200, ganan usando pocas pociones). El jefe de las primeras mazmorras es un goblin. El altar de runas ahora solo se activa si te quedas encima 1 segundo, así no se reinicia al pasar por él. El cofre del jefe da pociones acordes a tu nivel.'],['2.0','18 dic','¡Mazmorras! Cada pueblo y ruina tiene ahora un portal morado (de nivel creciente según la zona) con la etiqueta «Mazmorra Nv X». Acércate y pulsa el botón (o E) para entrar. Dentro: 1) sala de combate (la reja se abre al eliminar a todos), 2) puzle de runas (mira el orden en que se iluminan y písalas igual; el altar ↻ repite la secuencia; equivocarte cuesta 5 % de vida), 3) jefe guardián con círculos rojos que debes esquivar y refuerzos que invoca al bajar de vida. Al vencerlo: experiencia extra, un cofre con oro y pociones y un portal de salida. Si mueres sales de la mazmorra. El interior es oscuro: solo ves cerca de ti.'],['1.9','18 dic','Apuntado manual (Ajustes ⚙️ → Combate → Apuntado: Manual). En el celular, mantén ⚔️ y arrastra el dedo hacia donde quieres atacar; en PC, apunta con el ratón y pulsa Espacio. Se dibuja una línea de puntería y se marca al enemigo que vas a golpear; si no hay nadie en la línea, fallas. En Manual ya no se ataca solo al tocar a un monstruo. El modo Auto sigue siendo el de siempre.'],['1.8','18 dic','Monstruos y NPC con vida: respiran, los slimes saltan al moverse, se aplastan al recibir un golpe, embisten al atacar, aparecen con un rebote y se desploman al morir; los NPC respiran, caminan con paso y te saludan con un saltito al acercarte. Sonido nuevo: espadazo, arco, sonido de muerte, pasos, clics de interfaz, sonidos distintos para rayos, fuego, curación y escudos, pájaros de día y grillos de noche. La música ahora cambia: melodía cálida en pueblos, aire abierto en el campo, suave y lenta de noche y con tambor cuando peleas.'],['1.7','18 dic','Efectos de combate nuevos: los números de daño aparecen con rebote y salen más grandes y dorados en los críticos (con onda y chispas), el guerrero deja una estela de espada al golpear, los impactos sueltan chispas y los monstruos explotan en partículas al morir (los jefes, aún más).'],['1.6','18 dic','Guía de primeros pasos para jugadores nuevos: 7 pasos (muévete, habla con Doran, acepta su misión, caza tu primer slime, mata 10, vuelve con Doran, visita a Odo) con flechas y distancia que te llevan al objetivo, ❗ sobre los NPC con misión y ❓ cuando toca entregarla. Consejos automáticos si te queda poca vida o maná. Se puede saltar. Si ya tienes nivel 3 o más no aparece.'],['1.5','18 dic','Arreglos: el diálogo «Hablar» de los NPC ahora cuenta varias frases (Siguiente ▸). Los aventureros ya no se quedan atascados caminando contra la pared. Animación de caminar mucho más marcada en todas las razas. Nuevo botón ⚔️ (móvil) y tecla Espacio (PC): puedes golpear mientras corres, incluso sin objetivo. Maná: ahora se recupera en bloques de 4 (magos y sanadores lo más rápido), Curar y Rayo cuestan 20. Guerrero con +35% de daño base y Sanador con alcance 3.5.'],['1.4','18 dic','¡El juego ahora se llama Albaterra! Pantalla de inicio nueva con amanecer animado, barra de carga y botón Continuar. Creador de héroe nuevo: elige nombre, raza y vocación viendo a tu personaje. Tu nombre sale en el juego y en el chat. El juego carga mucho más rápido (menos archivos). Nuevo enlace: o-nlycrash.github.io/albaterra. Muy pronto: guardar con Google.'],['1.3','18 dic','Nueva pestaña Social 👥: forma un grupo con otros aventureros (te siguen, cazan contigo y comparten experiencia), únete a un gremio o funda el tuyo (la etiqueta aparece junto al nombre), añade amigos y mira cuándo se conectan, y chatea en Local, Gremio y Grupo (con @nombre hablas en privado). Efectos nuevos y distintos para cada hechizo, runa y habilidad (rayos, bolas de fuego, meteoros, calaveras, curaciones, escudos, prisa…), con aura mientras duran el escudo y la prisa. Las armas ahora se ven en la mano (espada, hacha, arco, bastón) y el escudo en la otra, con animación de golpe. Se arreglaron los saltos al caminar hacia arriba y los giros raros al caminar en diagonal. Además: al volver al juego apareces donde lo dejaste, cada vocación tiene su animación de ataque (tajo, arco, orbe de energía), los jugadores nuevos reciben un set de novato, la pestaña Misiones da pistas de dónde está lo que buscas y se arregló el congelamiento al tocar a otro aventurero.'],['1.2','18 dic','Ahora el mundo tiene hora: pasa el día, el atardecer y la noche (1 hora de juego = 1 minuto real) con faroles encendidos de luz cálida. Aparecen otros aventureros en los pueblos y los campos: comercian, cazan, saludan y puedes atacarlos. Atacar a quien no te atacó te marca como Agresor ⚪; matar a varios te vuelve Sanguinario 🔴 y luego Maldito ⚫: no puedes usar tiendas ni bendiciones. Hay bandidos en el campo que atacan a los de nivel 15 o más.'],['1.1','18 dic','Los monstruos dejan cadáver con su botín: acércate y toma lo que quieras (o activa «auto»). Al morir pierdes experiencia y habilidades, y puedes perder objetos que quedan en tu cuerpo 15 min. Sacerdotes en los templos de cada pueblo venden 5 bendiciones que reducen la pérdida (se consumen al morir).'],['1.0','18 dic','Estamina: baja al matar monstruos (con la estamina llena ganas +50 % de experiencia; con poca, la mitad; sin ella, nada) y se recupera descansando fuera de línea. Nuevos Maestros de entrenamiento en los pueblos: elige una estatua, sal del juego y tu habilidad sube mientras no estás (hasta 12 h al día). Pantalla de estadísticas en Personaje.'],['0.9','18 dic','Se quita el correr. Nuevo sistema de magia: hechizos que se aprenden con un Mago, Prisa para ir más rápido, Escudo mágico, runas con cargas (incluido el Muro Mágico), barra de atajos con 3 páginas, regeneración lenta y por vocación, y Promoción. El orco ya camina con fluidez hacia arriba.'],['0.8','18 dic','Se quitan los anillos de dificultad. Ahora el mundo son seis regiones separadas por montañas y ríos, con pasos concretos entre algunas y barcos con rutas limitadas entre otras. Interfaz móvil más ordenada y mapa corregido.'],['0.7','18 dic','Cordilleras que cierran el mapa en anillos con pasos de montaña. Equipo nuevo por rangos hasta nivel 470, pociones más fuertes, y herreros y boticarios en las ciudades. Monstruos y combate reequilibrados para niveles 1 a 500.'],['0.6','18 dic','Zonas por dificultad: cuanto más lejos de Puerto Alba, monstruos más fuertes (nivel máximo 500). Los monstruos muestran su nivel y el mapa marca los círculos de nivel.'],['0.5','18 dic','Tutorial corto para jugadores nuevos (se puede saltar) y tienda con diseño nuevo, más cómoda en celular.'],['0.4','18 dic','Nueva interfaz para PC y celular: minimapa, mochila, personaje, misiones, mapa, guía y ajustes. Música y sonidos.'],['0.3','18 dic','Lobo y Orco con caminata real en todas las direcciones. Sin saltitos al caminar hacia arriba.']];
function mkSw(key,opts){return `<div class="sw">${opts.map(o=>`<button class="${S[key]===o[0]?'on':''}" onclick="setS('${key}',${o[0]})">${o[1]}</button>`).join('')}</div>`}
function rSet(){return `<h5>Sonido</h5><div class="set"><span>Música</span>${mkSw('music',[[1,'Sí'],[0,'No']])}</div><div class="set"><span>Volumen</span><input type="range" min="0" max="100" value="${Math.round(S.mvol*100)}" oninput="setVol('mvol',this.value)"></div>
<div class="set"><span>Efectos</span>${mkSw('sfx',[[1,'Sí'],[0,'No']])}</div><div class="set"><span>Volumen</span><input type="range" min="0" max="100" value="${Math.round(S.svol*100)}" oninput="setVol('svol',this.value)"></div>
<h5>Combate</h5><div class="set"><span>Apuntado</span>${mkSw('aim',[[0,'Auto'],[1,'Manual']])}</div><h5>Pantalla</h5><div class="set"><span>Vista</span>${mkSw('zoom',[[0,'Cerca'],[1,'Normal'],[2,'Lejos']])}</div><div class="set"><span>Nombres</span>${mkSw('names',[[1,'Sí'],[0,'No']])}</div><div class="set"><span>Números de daño</span>${mkSw('dmg',[[1,'Sí'],[0,'No']])}</div><div class="set"><span>Minimapa</span>${mkSw('mm',[[1,'Sí'],[0,'No']])}</div><div class="set"><span>Mostrar FPS</span>${mkSw('fps',[[1,'Sí'],[0,'No']])}</div>
<h5>Tu cuenta</h5><div style="opacity:.8;margin-bottom:4px">Hoy tu progreso se guarda en este dispositivo. Para vincular una cuenta y no perderlo, estamos preparando:</div>
<button class="btn g soon" onclick="say('Cuenta de Google: próximamente')">Google · próximamente</button><button class="btn g soon" onclick="say('Cuenta de Facebook: próximamente')">Facebook · próximamente</button><button class="btn g soon" onclick="say('Cuenta de X: próximamente')">X · próximamente</button>
<div style="margin-top:8px;opacity:.8">Mientras tanto, copia tu código de guardado y pégalo en otro dispositivo:</div><button class="btn" onclick="saveExport()">Copiar código</button><button class="btn g" onclick="saveImport()">Cargar código</button><textarea id="uCode" placeholder="Aquí aparece o pegas tu código"></textarea>
<h5>Comunidad</h5>${DISCORD_URL?`<a class="btn" style="display:inline-block;color:#fff;text-decoration:none" href="${DISCORD_URL}" target="_blank" rel="noopener">Unirse al Discord</a>`:'<button class="btn g soon" onclick="say(\'El Discord abre pronto\')">Discord · próximamente</button>'}
<h5>Novedades</h5>${NOTAS.map(n=>`<div class="qst"><b>v${n[0]} · ${n[1]}</b><div style="opacity:.85">${n[2]}</div></div>`).join('')}<div style="margin-top:10px;opacity:.5;font-size:10px">Mundo de Alba · versión ${UI_VER}</div>`}
function setS(k,v){S[k]=v;saveSet();if(k==='music')musicTog();if(k==='mm')layout();winRender()}
function setVol(k,v){S[k]=v/100;saveSet();applyVol()}
function saveExport(){const o={};for(const k of ['pm_inv','pm_char','pm_set','pm_mg','pm_so','pm_pos','pm_name']){const v=localStorage.getItem(k);if(v!=null)o[k]=v}const code=btoa(unescape(encodeURIComponent(JSON.stringify(o))));const t=$('uCode');t.value=code;t.select();let ok=false;try{ok=document.execCommand('copy')}catch(e){}try{navigator.clipboard&&navigator.clipboard.writeText(code)}catch(e){}say(ok?'Código copiado':'Selecciona y copia el código')}
function saveImport(){const t=$('uCode');try{const o=JSON.parse(decodeURIComponent(escape(atob(t.value.trim()))));if(!o.pm_inv)throw 0;for(const k of ['pm_inv','pm_char','pm_set','pm_mg','pm_so','pm_pos','pm_name'])if(o[k]!=null)localStorage.setItem(k,o[k]);location.reload()}catch(e){say('Código no válido')}}
// ---------- barra de acciones ----------
const ACT=[['s0',()=>SPELLS[0],0,'1'],['s1',()=>SPELLS[1],1,'2'],['s2',()=>SPELLS[2],2,'3'],['s3',()=>vsp(),3,'4'],['pot',null,null,'H'],['eat',null,null,'F']];
$('uAct').innerHTML=ACT.map((a,i)=>`<button class="sl" id="a${i}"><span id="ai${i}"></span><div class="cd" id="ac${i}"></div><small>${isPC()?a[3]:''}</small><span class="lk" id="al${i}"></span></button>`).join('');
for(let i=0;i<4;i++)$('a'+i).onclick=()=>castSpell(i);$('a4').onclick=()=>usePot();$('a5').onclick=()=>eat();
// ---------- registro de mensajes ----------
const LOGL=[];function logAdd(t){LOGL.push({t,at:performance.now()});if(LOGL.length>5)LOGL.shift();logRender()}
function logRender(){const now=performance.now();$('uLog').innerHTML=LOGL.map(l=>{const a=now-l.at;return `<div style="opacity:${a>7000?0:a>5000?.4:1};color:#ffe9a0">${l.t}</div>`}).join('')}
function say(t){msgS=t;msgT=3;logAdd(t)}
// ---------- sonido ----------
let AC=null,mg=null,sg=null;
function audioInit(){if(AC){if(AC.state==='suspended')AC.resume();return}try{AC=new (window.AudioContext||window.webkitAudioContext)();mg=AC.createGain();sg=AC.createGain();mg.connect(AC.destination);sg.connect(AC.destination);applyVol();nxt=AC.currentTime+.1;setInterval(sched,200)}catch(e){AC=null}}
function applyVol(){if(!AC)return;mg.gain.value=S.music?S.mvol*.5:0;sg.gain.value=S.sfx?S.svol:0}
function musicTog(){applyVol()}
const CH=[[57,60,64,69],[53,57,60,65],[48,52,55,60],[55,59,62,67]];const mf=m=>440*Math.pow(2,(m-69)/12);
function note(t,f,d,type,v,dest){const o=AC.createOscillator(),gn=AC.createGain();o.type=type;o.frequency.value=f;gn.gain.setValueAtTime(0,t);gn.gain.linearRampToValueAtTime(v,t+.03);gn.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(gn);gn.connect(dest);o.start(t);o.stop(t+d+.05)}
let nxt=0,bar=0,stp=0;
function sched(){if(!AC||AC.state!=='running'||!S.music)return;if(nxt<AC.currentTime)nxt=AC.currentTime+.05;while(nxt<AC.currentTime+.5){const c=CH[bar%4];if(stp===0)for(const m of c.slice(0,3))note(nxt,mf(m-12),3.4,'triangle',.07,mg);
 note(nxt,mf(c[[0,1,2,3,2,1,3,2][stp]]+12),.7,'sine',.06,mg);stp++;nxt+=.46;if(stp>=8){stp=0;bar++}}}
function sfx(k){if(!AC||!S.sfx||AC.state!=='running')return;const t=AC.currentTime;
 if(k==='hit'||k==='crit'){const b=AC.createBuffer(1,AC.sampleRate*.12,AC.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/d.length,2);const s=AC.createBufferSource(),gn=AC.createGain();s.buffer=b;gn.gain.value=k==='crit'?.6:.35;s.connect(gn);gn.connect(sg);s.start(t);if(k==='crit')note(t,220,.15,'square',.12,sg)}
 else if(k==='cast'){const o=AC.createOscillator(),gn=AC.createGain();o.type='sine';o.frequency.setValueAtTime(300,t);o.frequency.exponentialRampToValueAtTime(900,t+.25);gn.gain.setValueAtTime(.15,t);gn.gain.exponentialRampToValueAtTime(.0001,t+.3);o.connect(gn);gn.connect(sg);o.start(t);o.stop(t+.35)}
 else if(k==='coin'){note(t,988,.12,'square',.07,sg);note(t+.07,1319,.18,'square',.07,sg)}
 else if(k==='level'){[523,659,784,1047].forEach((f,i)=>note(t+i*.1,f,.35,'triangle',.18,sg))}
 else if(k==='hurt'){note(t,140,.2,'sawtooth',.14,sg)}
 else if(k==='heal'){note(t,660,.2,'sine',.14,sg);note(t+.1,880,.25,'sine',.14,sg)}}
for(const ev of ['pointerdown','keydown','touchstart'])addEventListener(ev,audioInit,{passive:true});
// enlaces con el juego
const _fx=fxText;fxText=function(x,y,txt,col){if(!S.dmg&&(col==='#fff'||col==='#ffd23c')&&/^¡?\d+!?$/.test(txt))return;
 if(/oro$/.test(txt))sfx('coin');else if(/NIVEL/.test(txt))sfx('level');else if(col==='#5f5')sfx('heal');_fx(x,y,txt,col)};
const _dm=dmgMon;dmgMon=function(m,d,c){sfx(c?'crit':'hit');return _dm(m,d,c)};
const _cs=castSpell;castSpell=function(i){const m0=MP;_cs(i);if(MP<m0)sfx('cast')};
const _os=openShop;openShop=function(n){if(!isPC())winClose();_os(n)};
// ---------- actualizacion cada 120 ms ----------
let lastHP=HP,fpsN=0,fpsT=performance.now(),fpsV=0,lastSig='x',lastWin=0;
function hud(){if(!MMC&&GR){try{mmBuild()}catch(e){}}
 $('uNm').textContent=(window.PNAME||'Crash')+' · '+(VOCS[VOC]?VOCS[VOC].n:'')+' '+LV;$('uGd').textContent='🪙'+GOLD;
 $('uHp').style.width=Math.max(0,HP/MAXHP*100)+'%';$('uHt').textContent=Math.ceil(HP)+'/'+MAXHP;$('uMp').style.width=Math.max(0,MP/MAXMP*100)+'%';$('uMt').textContent=Math.floor(MP)+'/'+MAXMP;$('uXp').style.width=(XP/xpNeed(LV)*100)+'%';
 if(HP<lastHP-.5)sfx('hurt');lastHP=HP;
 for(let i=0;i<4;i++){const sp=ACT[i][1](),b=$('a'+i);if(!sp||!sp.e)continue;$('ai'+i).textContent=sp.e;const lock=LV<sp.lv;$('al'+i).textContent=lock?'Nv'+sp.lv:'';b.classList.toggle('no',lock||MP<sp.mp);$('ac'+i).style.height=(SCD[i]>0?Math.min(100,SCD[i]/sp.cd*100):0)+'%'}
 const np=POTS.reduce((a,n)=>a+(INV[n]||0),0),nf=(INV['Pan']||0)+(INV['Carne']||0);$('ai4').textContent='🧪';$('ai5').textContent='🍖';$('a4').classList.toggle('no',!np);$('a5').classList.toggle('no',!nf);
 for(const [i,n] of [[4,np],[5,nf]]){const sm=$('a'+i).querySelector('small');sm.textContent=(isPC()?ACT[i][3]+' ':'')+(n||'')}
 for(let i=0;i<4;i++){const sm=$('a'+i).querySelector('small');sm.textContent=isPC()?ACT[i][3]:''}
 const T=TARGET&&!TARGET.dead?TARGET:null,tg=$('uTgt');if(T){const M=MT[T.t];tg.style.display='block';tg.innerHTML=`<b>${T.boss?'👑 Jefe · ':''}${M.n} <span style="opacity:.7;font-weight:normal">Nv ${T.lv||1}</span></b><div class="bar e"><i style="width:${Math.max(0,T.hp/T.mhp*100)}%"></i></div>`}else tg.style.display='none';
 if(isPC()){const l=MON.filter(m=>!m.dead).map(m=>[Math.hypot(m.x-P.x,m.y-P.y),m]).filter(a=>a[0]<14).sort((a,b)=>a[0]-b[0]).slice(0,6);const sig=l.map(a=>MON.indexOf(a[1])+':'+Math.round(a[1].hp)+(a[1]===TARGET?'t':'')).join();if(sig!==lastSig){lastSig=sig;
  $('uBL').innerHTML='<h4>COMBATE</h4>'+(l.length?l.map(a=>{const m=a[1];return `<div class="r${m===TARGET?' on':''}" data-i="${MON.indexOf(m)}"><span style="min-width:62px">${m.boss?'👑':''}${MT[m.t].n} <i style="opacity:.6;font-style:normal">${m.lv||1}</i></span><div class="bar e"><i style="width:${Math.max(0,m.hp/m.mhp*100)}%"></i></div></div>`}).join(''):'<div style="opacity:.5;font:11px monospace">Nadie cerca</div>')}}
 {const nw=performance.now(),zl=zoneLv(P.x,P.y);if(!(window.DGX&&DGX.DG)&&!inTown(P.x,P.y,0)&&zl>LV*1.6+8&&nw-lastWarn>25000){lastWarn=nw;say('⚠ Zona peligrosa: monstruos de nivel ~'+zl)}}
 logRender();const now=performance.now();
 if($('uWin').classList.contains('open')&&now-lastWin>700&&(WT==='bag'||WT==='pj'||WT==='qs')){lastWin=now;const k=JSON.stringify([GOLD,INV,EQ,HP|0,MP|0,XP|0,LV,FED|0,QS,WSEL,SK.mel.l,SK.def.l,SK.mag.l,SK.dist.l]);if(k!==lastSig2){lastSig2=k;winRender()}}
 drawMini();const fp=$('uFps');fp.style.display=S.fps?'block':'none';if(S.fps)fp.textContent=fpsV+' FPS';
 // saciedad / nombre de zona se mantienen en el registro
 for(const t of META.towns){}}
let lastSig2='',lastWarn=0;
$('uBL').addEventListener('click',e=>{const r=e.target.closest('.r');if(!r)return;const m=MON[+r.dataset.i];if(m&&!m.dead){TARGET=m;PATH=null}});
(function fp(){fpsN++;const n=performance.now();if(n-fpsT>1000){fpsV=fpsN;fpsN=0;fpsT=n}requestAnimationFrame(fp)})();
function invUp(){if($('uWin').classList.contains('open'))winRender()}
function togInv(){winOpen('bag')}
addEventListener('keydown',e=>{if(e.target&&e.target.tagName==='TEXTAREA')return;const k=e.key.toLowerCase();
 if(k==='c')winOpen('pj');else if(k==='q')winOpen('qs');else if(k==='m')winOpen('map');else if(k==='o')winOpen('set');else if(e.key==='Escape')winClose()});

(function(){const st=document.createElement('style');st.textContent='#shop{background:#0b1220!important;border:2px solid #2c3d5e!important;border-radius:14px!important;box-shadow:0 10px 36px #000b;z-index:9!important;padding:0 10px 10px!important;font-size:13px!important}#shop>div:first-child{position:sticky;top:0;background:#0b1220;padding:6px 0 2px;z-index:2;margin:0 -2px}#shop>div:first-child span{display:inline-block;padding:6px 12px!important;font-size:16px;border:1px solid #fff3;border-radius:8px;background:#1a2438}#shop .row{padding:5px 0;border-bottom:1px solid #fff1}#shop button{min-height:34px;min-width:64px;font-weight:bold}#shop .tabs span{padding:9px 4px!important}@media (orientation:portrait){body:not(.pc) #shop{top:auto;bottom:8px;transform:translateX(-50%);max-height:calc(100dvh - 176px)}}body.pc #shop{left:calc(50% - 140px);width:min(380px,60vw)}';document.head.appendChild(st)})();
// ---------- tutorial para jugadores nuevos ----------
const TUTS=[['Muévete','Usa el joystick (o WASD / flechas, o toca el suelo) y camina unos pasos.','mv'],['Habla con alguien','Toca a un vecino de la plaza para hablar o comerciar.','npc'],['Abre tu mochila','Aquí ves tus objetos. Toca el 🎒 (en PC, la tecla I).','bag'],['Elige un enemigo','Sal de la plaza, toca un monstruo para atacarlo.','tgt'],['Lanza un hechizo','Usa el primer botón de hechizos (en PC, la tecla 1).','cast'],['Mira el mapa','Toca 🗺️ (en PC, la tecla M) para ver ciudades y cuevas.','map']];
let tutI=-1,tutX=0,tutY=0,tutOn=false;
function tutDone(){try{localStorage.setItem('pm_tut','1')}catch(e){}tutOn=false;$('uTut').style.display='none'}
function tutEv(k){if(tutOn&&tutI>=0&&TUTS[tutI][2]===k)tutNext()}
function tutNext(){tutI++;if(tutI>=TUTS.length){$('uTut').innerHTML='<b>¡Listo, ya sabes lo básico!</b><span>Mata monstruos para subir de nivel y desbloquear hechizos. Más ayuda en ❓ Guía.</span>';setTimeout(tutDone,6000);tutI=-2;return}tutR()}
function tutR(){const t=TUTS[tutI];$('uTut').style.display='block';$('uTut').innerHTML=`<small>Tutorial ${tutI+1}/${TUTS.length}</small><b>${t[0]}</b><span>${t[1]}</span><button id="uTutX">Saltar tutorial</button>`;$('uTutX').onclick=tutDone}
(function(){const d=document.createElement('div');d.id='uTut';document.body.appendChild(d);const st=document.createElement('style');st.textContent='#uTut{position:fixed;left:50%;transform:translateX(-50%);bottom:232px;width:min(320px,86vw);background:#0b1220ee;border:2px solid #f5c842;border-radius:12px;color:#fff;font:12px/1.35 monospace;padding:8px 10px;z-index:7;display:none}#uTut b{display:block;font-size:14px;color:#f5c842}#uTut small{opacity:.6;display:block}#uTut span{display:block;margin:3px 0}#uTut button{background:#0000;border:1px solid #fff4;color:#fff9;border-radius:6px;font:inherit;font-size:10px;padding:2px 6px;margin-top:2px}body.pc #uTut{left:calc(50% - 140px);bottom:82px}@media (pointer:coarse) and (orientation:landscape) and (max-height:520px){#uTut{bottom:auto;top:8px;left:50%;width:300px}}';document.head.appendChild(st)})();
const _os2=openShop;openShop=function(n){tutEv('npc');_os2(n)};
const _cs2=castSpell;castSpell=function(i){const m0=MP;_cs2(i);if(MP<m0)tutEv('cast')};
const _wo=winOpen;winOpen=function(t){_wo(t);if(t==='bag'||t==='map'){const a=tutOn&&tutI>=0&&TUTS[tutI][2]===t;tutEv(t);if(a&&!isPC())setTimeout(winClose,1800)}};
setInterval(()=>{if(tutOn){if(tutI===0&&Math.hypot(P.x-tutX,P.y-tutY)>4)tutEv('mv');if(tutI===3&&TARGET&&!TARGET.dead)tutEv('tgt');return}
 if(tutI!==-1)return;let seen='';try{seen=localStorage.getItem('pm_tut')}catch(e){}
 if(seen){tutI=-3;return}if(!VOC||$('voc').style.display!=='none')return;
 if(LV>1||XP>0){tutI=-3;return}tutOn=true;tutX=P.x;tutY=P.y;tutNext()},400);

layout();logAdd('Bienvenido a Alba');
