import * as THREE from 'three';
import {FBXLoader} from 'three/examples/jsm/loaders/FBXLoader.js';
import fs from 'fs';
global.self=global;
const DIR='/mnt/user-data/uploads/Downloads/';
const CLIPS={ // nombre: [archivo, fps muestreo, loop]
 idle:['Breathing Idle.fbx',15,1], walk:['Standard Walk.fbx',30,1], slash:['Sword And Shield Slash.fbx',30,0],
 cast:['Standing 1H Cast Spell 01.fbx',30,0], bow:['Standing Draw Arrow.fbx',30,0], hit:['Hit Reaction.fbx',30,0], die:['Dying.fbx',20,0]};
if(fs.existsSync(DIR+'Punching.fbx'))CLIPS.punch=['Punching.fbx',30,0];
const MAP=[['Hips','Hip'],['Spine','Waist'],['Spine1','Spine01'],['Spine2','Spine02'],['Neck','NeckTwist01'],['Head','Head'],
 ['LeftShoulder','L_Clavicle'],['LeftArm','L_Upperarm'],['LeftForeArm','L_Forearm'],['LeftHand','L_Hand'],
 ['RightShoulder','R_Clavicle'],['RightArm','R_Upperarm'],['RightForeArm','R_Forearm'],['RightHand','R_Hand'],
 ['LeftUpLeg','L_Thigh'],['LeftLeg','L_Calf'],['LeftFoot','L_Foot'],['LeftToeBase','L_ToeBase'],
 ['RightUpLeg','R_Thigh'],['RightLeg','R_Calf'],['RightFoot','R_Foot'],['RightToeBase','R_ToeBase']];
const C=new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0,1,0),Math.PI/2),Ci=C.clone().invert();
const out={fps:0,bones:MAP.map(m=>m[1]),clips:{}};
for(const [name,[file,fps,loop]] of Object.entries(CLIPS)){
 const buf=fs.readFileSync(DIR+file);const o=new FBXLoader().parse(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
 const B={};o.traverse(n=>{if(n.name.startsWith('mixamorig'))B[n.name.slice(9)]=n});
 o.updateMatrixWorld(true);
 const rest={},wq=new THREE.Quaternion();
 for(const [m] of MAP){B[m].getWorldQuaternion(wq);rest[m]=wq.clone()}
 const hy0=B.Hips.getWorldPosition(new THREE.Vector3()).y, hz0=B.Hips.position.z;
 const clip=o.animations[0],mixer=new THREE.AnimationMixer(o),act=mixer.clipAction(clip);act.play();
 const dur=clip.duration,n=Math.max(2,Math.round(dur*fps)+(loop?0:1));
 const q=new Int16Array(n*MAP.length*4),hy=[],prev=MAP.map(()=>null);
 let z0=0,z1=0;
 for(let f=0;f<n;f++){
  const t=loop?f/n*dur:Math.min(dur,f/(n-1)*dur);
  mixer.setTime(t);o.updateMatrixWorld(true);
  MAP.forEach(([m],i)=>{
   B[m].getWorldQuaternion(wq);
   const d=wq.clone().multiply(rest[m].clone().invert());          // delta mundial (Mixamo)
   const dt=C.clone().multiply(d).multiply(Ci);                   // al marco del personaje
   if(prev[i]&&dt.dot(prev[i])<0){dt.x*=-1;dt.y*=-1;dt.z*=-1;dt.w*=-1}
   prev[i]=dt.clone();
   [dt.x,dt.y,dt.z,dt.w].forEach((v,k)=>q[(f*MAP.length+i)*4+k]=Math.round(v*32767));
  });
  const p=B.Hips.getWorldPosition(new THREE.Vector3());
  hy.push(Math.round(p.y/hy0*1000)/1000); if(f===0)z0=B.Hips.position.z; z1=B.Hips.position.z;
 }
 const travel=Math.abs(z1-z0), per=loop?(n-1)/n:1;
 out.clips[name]={n,dur,loop,fps:n/dur,hy,q:Buffer.from(q.buffer).toString('base64'),
   sf:name==='walk'?+(Math.hypot(B.Hips.position.x,B.Hips.position.z)).toFixed(3):0, trav:+travel.toFixed(2), hy0:+hy0.toFixed(1)};
 console.log(name,'frames',n,'dur',dur.toFixed(2),'hipY0',hy0.toFixed(1),'travelZ',travel.toFixed(1),'hy range',Math.min(...hy),Math.max(...hy));
}
fs.mkdirSync('/home/claude/o-nlycrash.github.io/mundo/models/anim',{recursive:true});
const s=JSON.stringify(out);fs.writeFileSync('/home/claude/o-nlycrash.github.io/mundo/models/anim/hero_anim.json',s);console.log('bytes',s.length);
