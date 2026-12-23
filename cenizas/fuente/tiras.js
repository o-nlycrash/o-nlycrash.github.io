// Sube un dibujo a la grafica por franjas, una por cuadro: de un solo golpe atrasaba el cuadro en los celulares.
import {DataTexture,Vector2} from 'three';
const OP={premultiplyAlpha:'none',colorSpaceConversion:'none'};
// arma(textura) pone filtros y formato; entero(): en las pantallas de carga va todo de una vez
export async function sube({R,COLA,n,entero},bm,x,arma){ const w=bm.width,h=bm.height, turno=f=>new Promise((ok,no)=>COLA.push(()=>{try{ok(f())}catch(e){no(e)}}));
  if(n<2||h<200||entero()||!bm.close){ await turno(()=>R.initTexture(x)); bm.close&&bm.close(); return x }
  let d=null; try{ const a=Math.ceil(h/n),P=new Vector2(); d=new DataTexture(null,w,h); arma(d); d.source.dataReady=false; d.needsUpdate=true; await turno(()=>R.initTexture(d)); const mip=d.generateMipmaps; d.generateMipmaps=false;
    for(let y=0;y<h;y+=a){ const b=await createImageBitmap(bm,0,y,w,Math.min(a,h-y),OP); x.image=b; await turno(()=>{d.generateMipmaps=mip&&y+a>=h;R.copyTextureToTexture(x,d,null,P.set(0,y))}); b.close() } d.generateMipmaps=mip; x.image=null; bm.close(); return d }
  catch(e){ d&&d.dispose(); x.image=bm; x.needsUpdate=true; await turno(()=>R.initTexture(x)); return x } }
