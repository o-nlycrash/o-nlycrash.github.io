// proporcion de la cabeza: la achica desde el cuello sin tocar el dibujo ni gastar nada por cuadro (las copias lo heredan)
import {Matrix4,Vector3} from 'three'; import {OJOS} from './ojos-datos.js';
// solo las cabezas descubiertas de los jugadores (las que tienen ojos anotados)
// dibujos con los ojos sin el rojo pintado: ahi va el iris de color
export const dibujo=f=>/^Ren[HF]\d$/.test(f)?f+'o':f;
export const escCab=f=>OJOS[f]||/K(F)?$/.test(f)?.82:1, bajaCab=f=>/(H|P)\d$|[a-z]K$/.test(f)?.016:0;
export function encoge(raiz,f,s=escCab(f)){ const bj=bajaCab(f); if(s===1)return; const ya=new Set(); raiz.scale.multiplyScalar(1/(1-(1-s)*.16)); // el cuerpo sube lo que baja la cabeza: mide lo mismo que con casco
  raiz.traverse(m=>{ if(!m.isSkinnedMesh||ya.has(m.skeleton.boneInverses))return; const K=m.skeleton,I=K.boneInverses,i=K.bones.findIndex(b=>/Head$/.test(b.name)); ya.add(I); if(i<0||I.cab)return; I.cab=s;
  const h=new Vector3().setFromMatrixPosition(new Matrix4().copy(I[i]).invert()),n=K.bones.indexOf(K.bones[i].parent),U=n<0?new Vector3():h.clone().sub(new Vector3().setFromMatrixPosition(new Matrix4().copy(I[n]).invert())).normalize(),E=new Matrix4().makeTranslation(h.x-U.x*bj,h.y-U.y*bj,h.z-U.z*bj).multiply(new Matrix4().makeScale(s,s,s)).multiply(new Matrix4().makeTranslation(-h.x,-h.y,-h.z)),mios=new Set();K.bones[i].traverse(b=>mios.add(b)); I.ojo=new Matrix4().copy(I[i]).multiply(E).multiply(new Matrix4().copy(I[i]).invert()); K.bones.forEach((b,j)=>{if(mios.has(b))I[j]=I[j].clone().multiply(E)}) }) }
