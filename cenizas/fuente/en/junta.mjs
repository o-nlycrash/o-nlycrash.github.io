// une las traducciones (en/t/*.txt) en un diccionario y dice que falta
import fs from 'fs'; import {molde} from './reglas.mjs'; const B=JSON.parse(fs.readFileSync('en/unid-base.json')),D={}; const rep=[];
for(const f of fs.readdirSync('en/t').sort())for(const q of fs.readFileSync('en/t/'+f,'utf8').split('\n')){ if(!q.trim())continue; let m; if(m=/^(\d+)-(\d+)=$/.exec(q)){for(let i=+m[1];i<=+m[2];i++)D[B[i][0]]??=B[i][0];continue} if(m=/^(\d+)=$/.exec(q)){D[B[+m[1]][0]]=B[+m[1]][0];continue}
 if(m=/^(\d+)\|(.*)$/.exec(q)){const k=B[+m[1]][0];D[k]=m[2]==='='?k:m[2].replace(/⏎/g,'\n');continue} if(m=/^=(.*?)=>(.*)$/.exec(q)){D[m[1]]=m[2];continue} rep.push(f+': '+q.slice(0,60)) }
const falt=[]; JSON.parse(fs.readFileSync('en/unid.json')).forEach(([k,f])=>{if(!(k in D)){const x=molde(k,D);if(x)D[k]=x;else falt.push([f[0],k])}});
fs.writeFileSync('en/dic.json',JSON.stringify(D)); if(rep.length)console.log('lineas raras',rep.slice(0,10)); const c={};falt.forEach(q=>c[q[0]]=(c[q[0]]||0)+1); console.log('dic',Object.keys(D).length,'faltan',falt.length,JSON.stringify(c));
