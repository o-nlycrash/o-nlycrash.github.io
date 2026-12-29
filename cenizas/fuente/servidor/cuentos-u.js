import {ACC,nueva,TIPO,vence,suma,cuenta} from '/home/claude/demo/srv/econ.js'; import {CTO,FIN} from '/home/claude/demo/g16/cuentos.js';
let mal=0;const ok=(n,v,x)=>{if(!v){mal++;console.log('MAL',n,x)}};
for(const q of CTO)for(const e of[0,1]){const E=nueva(0);E.exp=5e6;const j={},en=i=>{const p=q.pa[i];j.x=p.x0+(p.ab?4000:1000);j.y=p.y0},st=()=>(E.hs&&E.hs[q.id]||[0])[0];
 en(1);ok(q.id+' salta',ACC.cue(E,{i:q.id,n:1},j)); let g=0,x0=E.exp; while(st()!==FIN&&g++<9){const i=st(),p=q.pa[i];j.x=0;ok('lejos',ACC.cue(E,{i:q.id,n:i},j));en(i);j.cw=0;
  if(p.t==='jefe'){ok('jefe vivo',ACC.cue(E,{i:q.id,n:i},j));const D=TIPO['jefe_'+p.jf];ok('tipo',D);vence(E,D,1,0,0,{})} if(p.t==='pide'){ok('sin cosas',ACC.cue(E,{i:q.id,n:i},j));for(const[k,n]of p.P)suma(E,k,n)}
  if(p.t==='preg'||p.t==='clave'){ACC.cue(E,{i:q.id,n:i,r:'x'},j);ok('mala',st()===i);ok('espera',ACC.cue(E,{i:q.id,n:i,r:p.t==='preg'?p.ok:p.ord},j));j.cw=0} if(p.t==='elige')ok('elige basura',ACC.cue(E,{i:q.id,n:i,r:7},j));
  if(p.t!=='jefe')x0=E.exp; const r=ACC.cue(E,{i:q.id,n:i,r:p.t==='preg'?p.ok:p.t==='clave'?p.ord:p.t==='elige'?e:undefined},j);ok(q.id+i,!r&&st()!==i,r);if(p.t==='pide')ok('quita',p.P.every(([k])=>!cuenta(E,k)))}
 ok(q.id+' fin',st()===FIN&&E.exp>x0&&cuenta(E,'sello')===q.pr[q.dos?e:0].da[0][1],[st(),E.moch]); ok('dos veces',ACC.cue(E,{i:q.id,n:q.pa.length-1},j));}
{const E=nueva(0);ok('basura',ACC.cue(E,{i:'__proto__',n:0},{x:0,y:0})&&ACC.cue(E,{},{x:0,y:0})&&ACC.cue(E,{i:'carta',n:99},{x:0,y:0}))}
console.log(mal,'mal cuentos');
