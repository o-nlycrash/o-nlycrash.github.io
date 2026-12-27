// arma la version en ingles: mismo codigo, con cada frase cambiada al compilar. Avisa lo que falte traducir
import fs from 'fs'; import path from 'path'; import {createRequire} from 'module'; import {FL,trozos,visible,recorre} from './saca.mjs'; import {molde} from './reglas.mjs'; import {CR,VAL,ARR} from './cortas-en.mjs';
const req=createRequire('/home/claude/demo/g16/x.js'),A=createRequire('/tmp/node_modules/x.js')('acorn'),es=req('esbuild'); process.chdir('/home/claude/demo/g16');
export const D=JSON.parse(fs.readFileSync('en/dic.json')); const PRUEBA=process.argv[2]!=='publica', falt=new Map(), usado=new Set();
const VOCM=new Set(['Caballero','Druida','Paladin']), VOCF=new Set(['reglas.js','inicio.js','ajustes.js']), OMITE=new Set(['boca-datos.js','gestos-datos.js']);
export const limpia=s=>s.replace(/[¡¿]/g,'').replace(/«\s?/g,'"').replace(/\s?»/g,'"').replace(/([\d×% }])\s%/g,'$1%').replace(/^\s%/,'%').replace(/(\d)\.(\d{3})(?=\b)/g,'$1,$2');
const TEXTO=/[¡¿«»]|\s%/;
export function tradu(s,f,suelto){ if(/void main|precision highp|texture\(|gl_|uniform |cubic-bezier/.test(s))return s; let r='',p=0,hubo=false; const T=trozos(s);
 for(const[a,b]of T){ const t=s.slice(a,b),v=visible(t); let x=D[f+'::'+t]??D[t]; if(x===undefined&&v)x=molde(t,D)||undefined; if(VOCM.has(t)&&!VOCF.has(f))x=undefined;
  if(x===undefined){ const L=suelto||/^\s|\s$/.test(s)||a>0||b<s.length||/[ ·:.,]/.test(t); if(L&&t in CR)x=CR[t]; else if(!v||v===1){} else if(!VOCM.has(t))falt.set(t,f) }
  if(x!==undefined&&x!==t){hubo=true;r+=s.slice(p,a)+x;p=b;if(x==='')p=Math.min(s.length,p+1)} else r+=s.slice(p,b),p=b; if(x!==undefined)hubo=true; }
 r+=s.slice(p); return (hubo||TEXTO.test(s)&&!/[{};]/.test(s))?limpia(r):r }
const q=JSON.stringify, tq=s=>s.replace(/\\/g,'\\\\').replace(/`/g,'\\`').replace(/\$\{/g,'\\${');
export function pasa(f,src){ for(const[g,a,b]of ARR)if(g===f){if(!src.includes(a))console.log('ARREGLO SIN SITIO',f,a);src=src.split(a).join(b)}
 if(OMITE.has(f))return src; const C=[]; const ast=A.parse(src,{ecmaVersion:'latest',sourceType:'module'});
 (function n(x,pa,k){ if(!x||typeof x.type!=='string')return; if(/^(Import|ExportAll)/.test(x.type)||x.type==='ExportNamedDeclaration'&&x.source)return;
  if(x.type==='Literal'&&typeof x.value==='string'){ const v=x.value; if(v==='es'&&pa.type==='CallExpression'&&/^toLocale|Format$/.test((pa.callee.property||pa.callee).name||'')){C.push([x.start,x.end,"'en'"]);return}
    if(v===','&&pa.type==='CallExpression'&&pa.callee.property?.name==='replace'&&pa.arguments[0]?.value==='.'){C.push([x.start,x.end,"'.'"]);return}
    if(VOCM.has(v)&&f==='main.js'){const i=pa.elements?pa.elements.indexOf(x):-1;if(i===1)C.push([x.start,x.end,q(D[v]===v?'Paladin':D[v])]);return}
    if(v in VAL&&pa.type==='Property'&&pa.value===x){C.push([x.start,x.end,q(VAL[v])]);return}
    const r=tradu(v,f); if(r!==v)C.push([x.start,x.end,(k==='key'&&!pa.computed?q(r):q(r))]); return }
  if(x.type==='Property'&&!x.computed&&!x.shorthand&&x.key.type==='Identifier'&&/^[A-ZÁÉÍÓÚÑ]/.test(x.key.name)&&D[x.key.name]&&D[x.key.name]!==x.key.name&&!VOCM.has(x.key.name))C.push([x.key.start,x.key.end,q(D[x.key.name])]);
  if(x.type==='TemplateLiteral'&&!(pa&&pa.type==='TaggedTemplateExpression'))for(const e of x.quasis){const v=e.value.cooked??'',r=tradu(v,f,true);if(r!==v)C.push([e.start,e.end,tq(r)])}
  for(const z in x){const v=x[z];if(z==='quasis')continue;if(Array.isArray(v))v.forEach(y=>y&&n(y,x,z));else if(v&&typeof v.type==='string')n(v,x,z)} })(ast);
 C.sort((a,b)=>b[0]-a[0]); for(const[a,b,r]of C)src=src.slice(0,a)+r+src.slice(b); return src }
const nomb=(await import('./pagina.mjs')).nombres; const plug={name:'en',setup(b){b.onLoad({filter:/g16\/[^/]+\.js$/},a=>({contents:pasa(path.basename(a.path),fs.readFileSync(a.path,'utf8')),loader:'js'}))}};
export async function todo(){ nomb(D); fs.mkdirSync('out/en',{recursive:true}); const o={bundle:true,minify:true,format:'iife',logLevel:'warning',plugins:[plug]};
 await es.build({...o,stdin:{contents:"import './en/srv.js';import './main.js';",resolveDir:process.cwd()},outfile:'out/en/juego.js',define:{__PRUEBA__:String(PRUEBA),__VORT__:'false'}});
 await es.build({...o,stdin:{contents:"import './en/srv.js';import './inicio.js';",resolveDir:process.cwd()},outfile:'out/en/inicio.js',target:'es2020'}); await es.build({...o,entryPoints:['vista.js'],outfile:'out/en/vista.js'});
 if(fs.existsSync('en/pagina.mjs'))await(await import('./pagina.mjs')).default(D,falt);
 const F=[...falt].filter(([t])=>!OK.has(t)); if(F.length)console.log('SIN TRADUCIR',F.length+'\n'+F.map(([t,f])=>f+' | '+t).join('\n').slice(0,40000)); else console.log('ingles completo'); return F.length }
const OK=new Set((fs.existsSync('en/igual.txt')?fs.readFileSync('en/igual.txt','utf8'):'').split('\n'));
if(process.argv[1].endsWith('hace.mjs')){const n=await todo();if(n&&!PRUEBA)process.exit(1)}
