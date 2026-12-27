import {abre,F} from './v3.mjs';
for(const[n,vp,cel]of [['v',{width:390,height:800},1],['h',{width:800,height:380},1],['pc',{width:1200,height:700},0]]){const p=await abre(vp,cel);
const r=await p.evaluate(async cel=>{const o={};G.traeVecinos();for(let i=0;i<80;i++){while(G.COLA_.length)G.COLA_.shift()();await new Promise(r=>setTimeout(r,50))}await va(7,-30,1.57);
 // caminar hacia donde mira la camara
 const cv=document.getElementById('c'),ev=(t,x,y,id,b=0)=>cv.dispatchEvent(new PointerEvent(t,{pointerId:id,clientX:x,clientY:y,button:b,pointerType:cel?'touch':'mouse',bubbles:true,cancelable:true}));cv.setPointerCapture=()=>0;const w=innerWidth,h=innerHeight;
 for(const a of[1.57,0]){G.V3.C.yaw=a;G.V3.C.man=performance.now();const x=G.yo.x,y=G.yo.y;if(cel){ev('pointerdown',w*.2,h*.7,1);ev('pointermove',w*.2,h*.7-46,1);await cuadros(12);ev('pointerup',w*.2,h*.7-46,1)}else{dispatchEvent(new KeyboardEvent('keydown',{code:'KeyW'}));await cuadros(12);dispatchEvent(new KeyboardEvent('keyup',{code:'KeyW'}))}o['anda'+a]=[(G.yo.x-x).toFixed(2),(G.yo.y-y).toFixed(2)]}
 // girar la camara
 const q=G.V3.C.yaw;ev('pointerdown',w*.7,h*.4,2,2);ev('pointermove',w*.7+30,h*.4,2);ev('pointermove',w*.7+80,h*.4,2);ev('pointerup',w*.7+80,h*.4,2,2);o.gira=(G.V3.C.yaw-q).toFixed(2);
 // tocar a un vecino
 await va(7,-30,1.57);const N=G.NPCS.filter(p=>p.g&&p.x<60&&p.casa===undefined&&!p.gato).sort((a,b)=>Math.hypot(a.x-7,a.y+30)-Math.hypot(b.x-7,b.y+30));const v=N[0];G.yo.x=v.x-1.2;G.yo.y=v.y-3;G.V3.C.yaw=Math.atan2(v.y-G.yo.y,v.x-G.yo.x);G.V3.C.man=performance.now();await cuadros(14);foto();
 const s=G.V3.ndc(v.x,v.y,1);const px=(s[0]*.5+.5)*w,py=(.5-s[1]*.5)*h;o.vecino=[v.n,px|0,py|0];return o},cel);await F(p,'d_'+n+'0');
const e=await p.evaluate(async cel=>{const o={};const cv=document.getElementById('c'),w=innerWidth,h=innerHeight,ev=(t,x,y,id,b=0)=>cv.dispatchEvent(new PointerEvent(t,{pointerId:id,clientX:x,clientY:y,button:b,pointerType:cel?'touch':'mouse',bubbles:true,cancelable:true}));
 // enemigo en la cripta
 G.CO.traeMonstruos&&G.CO.traeMonstruos(2);await va(84,-20,0);for(let i=0;i<120&&!G.CO.ENEM.some(e=>e.lis&&e.vivo&&e.g&&e.x>60&&e.x<110);i++){await new Promise(r=>setTimeout(r,100));await cuadros(2)}
 const E=G.CO.ENEM.filter(e=>e.g&&e.lis&&e.vivo&&e.x>60&&e.x<110);if(!E.length)return{sin:G.CO.ENEM.length};const m=E[0];for(const[a,b]of[[-2,0],[2,0],[0,2],[0,-2],[-1.3,0],[1.3,0]])if(!G.pared(m.x+a,m.y+b)&&!G.pared(m.x+a*2,m.y+b*2)){G.yo.x=m.x+a;G.yo.y=m.y+b;break}G.V3.C.yaw=Math.atan2(m.y-G.yo.y,m.x-G.yo.x);G.V3.C.man=performance.now();await cuadros(8);foto();const s=G.V3.ndc(m.x,m.y,1);if(!s)return{fuera:1};const px=(s[0]*.5+.5)*w,py=(.5-s[1]*.5)*h;o.sitio=[px|0,py|0];const cx=cel?Math.max(px,w*.45):px;ev('pointerdown',cx,py,5);ev('pointerup',cx,py,5);await cuadros(3);o.obj=G.CO.objetivo()?G.CO.objetivo().D.n:null;const v0=m.vida??m.v;await cuadros(70);o.vida=[v0,m.vida??m.v];return o},cel);await F(p,'d_'+n+'1');console.log(n,JSON.stringify(r),JSON.stringify(e));await p.close()}
process.exit(0)
