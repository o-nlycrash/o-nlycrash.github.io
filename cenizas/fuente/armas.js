// Armas de los heroes y cuerpos de paja: geometria por codigo con una paleta pequena.
import * as T from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
const COL={acero:[176,188,200],aceroL:[222,232,240],hierro:[92,98,112],oro:[206,158,70],madera:[128,82,46],maderaO:[86,54,32],cuero:[104,56,36],azul:[70,96,150],brasa:[255,150,50,0],hielo:[140,225,255,0],hoja:[84,124,58],paja:[196,160,86],pajaO:[150,116,58],calabaza:[214,112,34],calabazaO:[170,80,26],tela:[74,48,78],telaO:[52,34,58],luz:[255,190,70,0],cuerda:[92,66,40]};
const K=Object.keys(COL),d=new Uint8Array(32*4*4); K.forEach((k,i)=>{for(let y=0;y<4;y++)d.set([...COL[k].slice(0,3),COL[k][3]===undefined?255:COL[k][3]],(y*32+i)*4)});
const pal=new T.DataTexture(d,32,4);pal.magFilter=pal.minFilter=T.NearestFilter;pal.colorSpace=T.NoColorSpace;pal.needsUpdate=true; export const paleta=pal;
const pinta=(g,k)=>{ g=g.index?g.toNonIndexed():g; g.computeVertexNormals(); const n=g.attributes.position.count,u=new Float32Array(n*2),i=(K.indexOf(k)+.5)/32;for(let j=0;j<n;j++){u[j*2]=i;u[j*2+1]=.5} g.setAttribute('uv',new T.BufferAttribute(u,2)); return g };
const M=(g,p,r,s)=>{const m=new T.Matrix4().compose(new T.Vector3(...(p||[0,0,0])),new T.Quaternion().setFromEuler(new T.Euler(...(r||[0,0,0]))),new T.Vector3(...(s||[1,1,1])));return g.applyMatrix4(m)};
const caja=(k,s,p,r)=>pinta(M(new T.BoxGeometry(...s),p,r),k);
const cil=(k,r0,r1,h,n,p,r)=>pinta(M(new T.CylinderGeometry(r1,r0,h,n),p,[(r?r[0]:0)+Math.PI/2,r?r[1]:0,r?r[2]:0]),k);  // eje z
const cilx=(k,r0,r1,h,n,p)=>pinta(M(new T.CylinderGeometry(r1,r0,h,n),p,[0,0,-Math.PI/2]),k);  // eje x
const bola=(k,r,p,s,n=8)=>pinta(M(new T.SphereGeometry(r,n,Math.max(5,n*.7|0)),p,0,s),k);
const hoja=(k,pts,g,p)=>{const s=new T.Shape(pts.map(q=>new T.Vector2(...q)));return pinta(M(new T.ExtrudeGeometry(s,{depth:g,bevelEnabled:false}),[0,0,-g/2]).translate(...(p||[0,0,0])),k)};
const une=a=>mergeGeometries(a);
// cada arma se modela apuntando a +x (punta) con la mano en el origen
export const ARMAS={
 espada:()=>une([hoja('acero',[[.12,-.055],[.86,-.045],[1.0,0],[.86,.045],[.12,.055]],.03),hoja('aceroL',[[.12,-.016],[.84,-.012],[.84,.012],[.12,.016]],.042),caja('oro',[.055,.30,.07],[.10,0,0]),caja('cuero',[.22,.045,.045],[-.02,0,0]),bola('oro',.045,[-.15,0,0])]),
 escudo:()=>une([hoja('hierro',[[0,.46],[.30,.36],[.30,-.04],[.18,-.32],[0,-.48],[-.18,-.32],[-.30,-.04],[-.30,.36]],.05),hoja('azul',[[0,.39],[.24,.31],[.24,-.03],[.14,-.27],[0,-.40],[-.14,-.27],[-.24,-.03],[-.24,.31]],.075),caja('aceroL',[.05,.70,.09],[0,-.01,0]),caja('aceroL',[.46,.05,.09],[0,.12,0]),bola('oro',.075,[0,.12,.04])]),
 ballesta:()=>une([caja('madera',[.74,.075,.09],[.18,0,0]),caja('maderaO',[.20,.09,.15],[-.20,0,-.03]),caja('hierro',[.05,.09,.11],[.54,0,0]),...[1,-1].flatMap(s=>[caja('acero',[.07,.24,.05],[.50,s*.13,0],[0,0,s*.25]),caja('acero',[.06,.20,.045],[.43,s*.32,0],[0,0,s*.55]),caja('cuerda',[.012,.42,.012],[.24,s*.19,.03],[0,0,s*-.42])]),caja('aceroL',[.40,.03,.03],[.40,0,.06])]),
 baston:()=>une([cilx('madera',.032,.038,1.75,6,[.22,0,0]),...[0,1,2,3].map(i=>{const a=i*Math.PI/2;return caja('oro',[.22,.03,.03],[1.17,Math.cos(a)*.085,Math.sin(a)*.085],[0,-Math.sin(a)*.35,Math.cos(a)*.35])}),cilx('oro',.05,.06,.06,8,[1.05,0,0]),bola('brasa',.085,[1.20,0,0]),caja('cuero',[.22,.07,.07],[0,0,0])]),
 rama:()=>une([cilx('maderaO',.032,.042,1.75,6,[.22,0,0]),caja('maderaO',[.26,.045,.045],[1.16,.09,0],[0,0,.6]),caja('maderaO',[.24,.045,.045],[1.15,-.09,0],[0,0,-.6]),caja('maderaO',[.16,.035,.035],[1.33,.12,0],[0,0,-.7]),caja('maderaO',[.16,.035,.035],[1.31,-.12,0],[0,0,.7]),pinta(M(new T.OctahedronGeometry(.09),[1.25,0,0],0,[1.6,1,1]),'hielo'),...[[.95,.06],[1.02,-.07],[1.2,.18],[1.18,-.19]].map(([x,y],i)=>caja('hoja',[.13,.07,.02],[x,y,.03],[.3,.2,i])),caja('cuero',[.22,.07,.07],[0,0,0])]),
 // z hacia arriba, pie en el suelo, de frente a +x
 muneco:()=>une([caja('maderaO',[.11,.11,1.62],[0,0,.91]),caja('madera',[.10,1.2,.10],[0,0,1.28]),cil('paja',.23,.26,.70,10,[0,0,1.07]),cil('maderaO',.268,.268,.08,10,[0,0,1.04]),cil('maderaO',.268,.268,.05,10,[0,0,1.30]),cil('paja',.16,.13,.28,10,[0,0,1.64]),caja('cuero',[.02,.15,.15],[.25,0,1.17],[Math.PI/4,0,0])]),
 espantajo:()=>une([caja('maderaO',[.10,.10,.95],[0,0,.47]),cil('hierro',.02,.085,.14,6,[0,0,.07]),cil('tela',.36,.20,.62,9,[0,0,.92]),cil('telaO',.375,.36,.06,9,[0,0,.62]),...[0,1,2,3,4,5].map(i=>caja('pajaO',[.05,.05,.22],[Math.cos(i*1.05)*.25,Math.sin(i*1.05)*.25,.52],[Math.sin(i*1.05)*.3,-Math.cos(i*1.05)*.3,0])),cil('cuerda',.29,.285,.05,9,[0,0,.97]),
   caja('maderaO',[.08,1.25,.08],[0,0,1.24]),...[1,-1].flatMap(s=>[caja('tela',[.17,.40,.19],[0,s*.33,1.23],[s*-.12,0,0]),caja('paja',[.12,.15,.12],[0,s*.60,1.24]),hoja('acero',[[0,-.02],[.10,.05],[.25,.06],[.42,-.03],[.27,-.02],[.12,-.03]],.03,[.02,s*.64,1.26])]),
   bola('calabaza',.27,[0,0,1.62],[1,1.08,.84],10),...[0,1,2,3,4,5,6].map(i=>{const a=i*.898;return bola('calabazaO',.10,[Math.cos(a)*.215,Math.sin(a)*.235,1.62],[.55,.55,1.85],6)}),caja('hoja',[.06,.06,.17],[-.02,0,1.89],[0,-.3,0]),
   ...[1,-1].map(s=>pinta(M(new T.CylinderGeometry(.075,.075,.05,3),[.268,s*.105,1.68],[0,0,Math.PI/2+s*.15]),'luz')),...[-2,-1,0,1,2].map(i=>caja('luz',[.05,.055,.05+(i%2?.03:0)],[.27-Math.abs(i)*.018,i*.062,1.515+Math.abs(i)*.016]))])
};
