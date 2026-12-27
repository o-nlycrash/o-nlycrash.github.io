// Sube un dibujo a la grafica por franjas, una por cuadro: de un solo golpe atrasaba el cuadro en los celulares.
import {DataTexture,RedFormat,RGFormat} from 'three';
const OP={premultiplyAlpha:'none',colorSpaceConversion:'none'};
// directo a la grafica: la copia de la libreria le pregunta cinco cosas a la tarjeta por cada franja y el juego se queda esperando
const pega=(R,d,b,y)=>{const gl=R.getContext(),t=R.properties.get(d).__webglTexture;if(!t)throw Error('sin textura');R.state.bindTexture(gl.TEXTURE_2D,t);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.pixelStorei(gl.UNPACK_ALIGNMENT,4);gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL,gl.NONE);gl.texSubImage2D(gl.TEXTURE_2D,0,0,y,d.format===RedFormat?gl.RED:d.format===RGFormat?gl.RG:gl.RGBA,gl.UNSIGNED_BYTE,b);if(d.generateMipmaps)gl.generateMipmap(gl.TEXTURE_2D);R.state.unbindTexture()};
// arma(textura) pone filtros y formato; entero(): en las pantallas de carga va todo de una vez
// alto: lo del suelo que pisas pasa delante de la gente y los monstruos. Cada tarea dice cuantos puntos sube, para llenar cada cuadro sin pasarse
export const fila=()=>{const C=[];C.na=0;C.shift=function(){if(this.na>0)this.na--;return Array.prototype.shift.call(this)};return C};
export async function sube({R,COLA,n,entero,alto},bm,x,arma){ const w=bm.width,h=bm.height, turno=(f,px=0)=>new Promise((ok,no)=>{const g=()=>{try{globalThis.CZT&&(CZT.mk.subida=performance.now());ok(f())}catch(e){no(e)}};g.px=px;alto?COLA.splice(COLA.na++,0,g):COLA.push(g)}); if(alto)n=Math.min(n,Math.ceil(w*h/160000));
  if(n<2||h<200||entero()||!bm.close){ await turno(()=>R.initTexture(x),w*h); bm.close&&bm.close(); return x }
  let d=null; try{ const a=Math.ceil(h/n); d=new DataTexture(null,w,h); arma(d); d.source.dataReady=false; d.needsUpdate=true; await turno(()=>R.initTexture(d)); const mip=d.generateMipmaps; d.generateMipmaps=false;
    for(let y=0;y<h;y+=a){ const b=await createImageBitmap(bm,0,y,w,Math.min(a,h-y),OP); await turno(()=>{d.generateMipmaps=mip&&y+a>=h;pega(R,d,b,y)},w*a); b.close() } d.generateMipmaps=mip; x.image=null; bm.close(); return d }
  catch(e){ d&&d.dispose(); x.image=bm; x.needsUpdate=true; await turno(()=>R.initTexture(x)); return x } }
