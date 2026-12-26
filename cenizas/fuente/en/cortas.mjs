import fs from 'fs'; import {FL,recorre,trozos,visible} from './saca.mjs'; const M=new Map();
const src={};
for(const f of FL){const S=src[f]=fs.readFileSync(f,'utf8');recorre(S,(s,x,pa,k)=>{ if(/void main|precision highp|texture\(|uniform |gl_/.test(s))return; for(const[a,b]of trozos(s)){const t=s.slice(a,b);if(visible(t)!==1)continue; const L=(k==='q')||/\s$|^\s/.test(s)||a>0||b<s.length||/[ ·:.,]/.test(t); if(!L||/[=\-_#"\/]|^[A-Z]+\w*[A-Z]|\d[a-z]{2}|^\W*$/.test(t)&&!/ /.test(t))continue; const q=M.get(t)||{n:0,c:[]};q.n++;if(q.c.length<3)q.c.push(f.slice(0,-3)+' «'+S.slice(Math.max(0,x.start-22),x.end+18).replace(/\s+/g,' ').slice(0,90)+'»');M.set(t,q)}})}
for(const[t,q]of[...M])console.log(t+' ×'+q.n+' '+q.c.join(' '))
