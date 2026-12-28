// trajes y colores: cualquier vocacion puede llevar cualquier traje. Las zonas salen de zon_*.webp
import {Vector4,NoColorSpace,NearestFilter} from 'three';
import {SKINS,COLORES,limpio,cual,brilloN} from './traje-datos.js'; export {SKINS,COLORES,limpio,cual,brilloN};
const V4=h=>{const n=parseInt(h.slice(1),16);return new Vector4((n>>16)/255,(n>>8&255)/255,(n&255)/255,1)};
export const colores=q=>q.c.map(c=>c<0?new Vector4(0,0,0,0):V4(COLORES[c]));
export const brillo=q=>{const n=(cual(q).br??4)-1,v=V4(n<0||q.c[n]<0?SKINS[q.s].b||'#ffffff':COLORES[q.c[n]]),m=Math.max(v.x,v.y,v.z);return[v.x/m,v.y/m,v.z/m]};
export function tinte(q,zon){ zon.flipY=false;zon.colorSpace=NoColorSpace;zon.generateMipmaps=false;zon.minFilter=zon.magFilter=NearestFilter; return{zon,zc:colores(q),zb:SKINS[q.s].p?cual(q).br??4:0}; }
