// node mesa.mjs SALIDA 'a,b;c,d' '{opciones}'
import {sirve,nav} from './nube.mjs'; import {execSync} from 'child_process'; import fs from 'fs';
execSync(`npx esbuild mesa.js --bundle --format=iife --define:__VORT__=true --outfile=out/mesa.js --log-level=error`);fs.writeFileSync('out/mesa.html','<!DOCTYPE html><script src="mesa.js"></script>');
const pu=8990+(process.pid%60),sv=sirve(pu),b=await nav(),p=await b.newPage();p.on('pageerror',e=>console.log('PE',e.message));p.on('console',m=>m.type()=='error'&&!/404/.test(m.text())&&console.log(m.text().slice(0,900)));await p.goto(`http://localhost:${pu}/cenizas/mesa.html${process.env.Q||''}`);
let i=0;for(const f of process.argv[3].split(';')){const u=await p.evaluate(([L,o])=>(o.armas?armas:mesa)(L,o),[f.split(','),JSON.parse(process.argv[4]||'{}')]);fs.writeFileSync(`/tmp/${process.argv[2]}${i++}.jpg`,Buffer.from(u.split(',')[1],'base64'))}
await b.close();sv.close()
