// las historias grandes contra el servidor de verdad: losas entre tres, jefe compartido y premio. node grandes-p.mjs
import {execSync} from 'child_process'; execSync("npx esbuild /home/claude/demo/g16/cuentos.js --bundle --platform=node --format=esm --outfile=/tmp/cu.mjs --log-level=error",{cwd:'/home/claude/demo/g16'}); const {CTO}=await import('/tmp/cu.mjs');
import {Miniflare} from 'miniflare'; import WebSocket from 'ws'; import fs from 'fs'; import http from 'http';
// tienda de rubies de mentira
let modo='ok',ped=[]; const F=http.createServer((q,r)=>{let b='';q.on('data',d=>b+=d);q.on('end',async()=>{const d=JSON.parse(b).data;ped.push(d);const out=(c,o)=>{r.writeHead(c,{'content-type':'application/json'});r.end(JSON.stringify(o))};if(d.op==='cobrar')return out(200,{result:{oro:777}});const v=await fetch('http://127.0.0.1:8793/boleto?c='+d.c);d.bol=v.status===200?await v.json():null;if(modo==='no')return out(404,{error:{status:'NOT_FOUND',message:'Alguien se te adelantó.'}});if(modo==='cae'){r.destroy();return}out(200,{result:{l:[]}})})}).listen(8799);
const mf=new Miniflare({modules:true,script:fs.readFileSync('/home/claude/demo/srv/mundo-listo.js','utf8'),durableObjects:{MUNDO:{className:'Mundo',useSQLite:true}},bindings:{PRUEBA:1,FUN:'http://127.0.0.1:8799/'},compatibilityDate:'2025-06-01',port:8793}); const url=(await mf.ready).toString().replace('http','ws')+'mundo'; let mal=0; const ok=(n,v,x='')=>{console.log(v?'ok ':'MAL',n,v?'':JSON.stringify(x));v||mal++},W=ms=>new Promise(r=>setTimeout(r,ms));
const abre=(u,n,v,l,x=100,y=100,ex={})=>new Promise((si,no)=>{const w=new WebSocket(url,{origin:'http://localhost'}),c={L:[],S:{},w,q:0,m:o=>w.send(JSON.stringify(o)),de:t=>c.L.filter(q=>q.t===t),ul:t=>c.de(t).at(-1)};c.a=async(o,a)=>{const q=++c.q;c.m({t:'ac',q,o,a});for(let i=0;i<60;i++){const r=c.L.find(e=>e.t==='ec'&&e.q===q);if(r)return r.m||'';await W(20)}return'SIN RESPUESTA'};c.oro=()=>c.S.moch.reduce((s,o)=>s+(o[0]==='oro'?o[1]:0),0)+c.S.b;c.n=k=>c.S.moch.reduce((s,o)=>s+(o[0]===k?o[1]:0),0);w.on('message',d=>{const o=JSON.parse(d);c.L.push(o);if(o.S)Object.assign(c.S,o.S);if(o.t==='hola')c.id=o.id;if(o.t==='ec'&&o.S&&!c.ya){c.ya=1;si(c)}if(o.t==='vj'||o.t==='no')si(c)});w.on('open',()=>c.m({t:'hola',e:2,mp:2,tok:`prueba:${u}:${n}:${v}:${l}`,x,y,k:'0,0',...ex}));w.on('error',no);w.on('close',k=>c.cer=k)});
const pr=(exp,oro,mas={},h={})=>({pr:{h:{exp,...h},d:{moch:[['oro',oro]],banco:0,...mas},q:{}}}); const exN=n=>Math.round((((n-6)*n+17)*n-12)/6*100);
for(const id of ['ballena','coloso']){ const q=CTO.find(q=>q.id===id),P=[]; const pz=q.pa[2],nv=id==='ballena'?140:330,tele=async(c,x,y)=>{c.m({t:'p',x,y,a:0,h:100,s:0});await W(260)},lug=i=>{const p=q.pa[i];return[p.x0+(p.ab?4000:1000),p.y0-1.2]};
 for(let i=0;i<4;i++)P.push(await abre(id+i,['Ana','Beto','Ciro','Dora'][i]+(id==='coloso'?'z':'q'),i%5,nv,...lug(0),pr(exN(nv),50)));
 const [A,B,C,D]=P,G=[A,B,C],st=c=>(c.S.cue||{})[id];
 for(const c of [B,C]){A.m({t:'gi',id:c.id});await W(90);c.m({t:'ga',id:A.id});await W(90)} ok(id+' grupo',A.ul('gr')?.l.length===3,A.ul('gr'));
 // C no lleva la historia: solo ayuda
 for(const c of [A,B,D]){ await tele(c,...lug(0)); ok(id+' paso 0',await c.a('cue',{i:id,n:0})===''&&st(c)[0]===1,st(c)) }
 if(id==='ballena')for(const c of [A,B,D]){await tele(c,...lug(1));ok(id+' paso 1',await c.a('cue',{i:id,n:1})===''&&st(c)[0]===2,st(c))}
 if(id==='coloso'){ console.log('los tres cargadores se prueban en cuentos-u'); continue }
 const lo=async(c,l)=>{await tele(c,pz.pl[l][0]+4000,pz.pl[l][1]);return c.a('cue',{i:id,n:2,l})};
 ok('antes de las losas no',await (await tele(A,...lug(2)),A.a('cue',{i:id,n:2}))!=='');
 for(const c of [D,B,C])await tele(c,...lug(2)); ok('losa A',await lo(A,0)===''); ok('losa B',await lo(B,1)===''); ok('avisa a los tres',G.every(c=>c.de('pl').length===2),G.map(c=>c.de('pl'))); ok('D no la ve',!D.de('pl').length); ok('losa C (ayudante)',await lo(C,2)===''); await W(200);
 ok('abre para A y B',st(A)[2]===1&&st(B)[2]===1,[st(A),st(B)]); ok('C sigue sin historia',!st(C)); ok('D no',!st(D)[2],st(D)); ok('ya',G.every(c=>c.ul('pl').ya===1));
 for(const c of [A,B]){await tele(c,...lug(2));ok('cumple losas',await c.a('cue',{i:id,n:2})===''&&st(c)[0]===3)}
 for(const c of [A,B]){await tele(c,...lug(3));ok('altar',await c.a('cue',{i:id,n:3})===''&&st(c)[0]===4)}
 const D_=JSON.parse(fs.readFileSync('/home/claude/o-nlycrash.github.io/cenizas/m/mundo4.json')),j=q.pa[4].jf,b=D_.PIS[j].jefe,X=b[0]+4000,Y=b[1]; for(const c of G)await tele(c,X+1,Y-1); A.m({t:'m',id:'j'+j,x:X,y:Y}); await W(150); let n=0; while(!A.de('mm').length&&n++<900){for(const c of [A,B])c.m({t:'d',id:'j'+j,d:4000});if(n%25===0)for(const c of G)c.m({t:'p',x:X+1,y:Y-1,a:0,h:100,s:0});await W(45)}
 await W(300); const m=A.ul('mm'); console.log('golpes',n,JSON.stringify(m).slice(0,160)); ok('jefe cuenta para A y B',st(A)[2]===1&&st(B)[2]===1,[st(A),st(B)]);
 for(const[c,r]of[[A,0],[B,1]]){await tele(c,...lug(4));ok('corazon',await c.a('cue',{i:id,n:4})==='');await tele(c,...lug(1));ok('elige',await c.a('cue',{i:id,n:5,r})===''&&st(c)[1]===r);const x=c.S.x;ok('fin',await c.a('cue',{i:id,n:6})===''&&st(c)[0]===99&&c.S.moch.some(o=>o[0]===q.u)&&c.S.x>x,[st(c),c.S.moch])}
 for(const c of P)c.w.close(); await W(200) }
console.log(mal,'mal');process.exit(0)
