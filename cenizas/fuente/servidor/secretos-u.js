import {ACC,nueva,TIPO,vence,suma} from '/home/claude/demo/srv/econ.js'; import {SEQ} from '/home/claude/demo/g16/secretos.js';
let mal=0;const ok=(n,v,x)=>{if(!v){mal++;console.log('MAL',n,x)}}; const en=(j,p)=>{j.x=p[0]+4000;j.y=p[1]};
for(const q of SEQ){const E=nueva(0);E.exp=5e6;const j={x:0,y:0};
 if(q.t==='palancas'){const n=q.ord.length;en(j,q.l[1]);ACC.qs(E,{i:q.id,l:1},j);en(j,q.l[0]);ACC.qs(E,{i:q.id,l:0},j);en(j,q.l[n-1]);ACC.qs(E,{i:q.id,l:n-1},j);en(j,[q.x,q.y]);if(n>2)ok(q.id+' desorden',ACC.qs(E,{i:q.id},j));ACC.qs(E,{i:q.id},j);
  for(let i=0;i<n;i++){ok(q.id+' lejos',(()=>{en(j,[0,0]);return ACC.qs(E,{i:q.id,l:i},j)})());en(j,q.l[i]);ACC.qs(E,{i:q.id,l:i},j)} en(j,[q.x,q.y]);const x=E.exp,r=ACC.qs(E,{i:q.id},j);ok(q.id,!r&&E.qs[q.id]===1&&E.exp>x,r)}
 if(q.t==='jefe'){const k='jefe_'+q.jf,D=TIPO[k];ok(q.id+' tipo',D&&D.j,k);en(j,[q.x,q.y]);ok('no',ACC.qs(E,{i:q.id},j));vence(E,D,1,0,0,{});ok(q.id+' cae',E.qs[q.id]===2,E.qs);ok(q.id,!ACC.qs(E,{i:q.id},j)&&E.qs[q.id]===1)}
 if(q.t==='llave'){en(j,q.k);ACC.qs(E,{i:q.id,k:1},j);en(j,[q.x,q.y]);const F=JSON.parse(JSON.stringify(E));while(F.moch.length<20)F.moch.push(['espada',1]);const m=ACC.qs(F,{i:q.id},j);ok(q.id+' llena',m&&F.qs[q.id]===2,m);ok(q.id,!ACC.qs(E,{i:q.id},j))}}
console.log(mal,'mal unidad');
