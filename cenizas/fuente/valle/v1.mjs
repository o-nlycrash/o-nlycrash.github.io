import {abre} from './t.mjs';const LV={plaza:[-1.5,-6.2,1.5,.3],puerta:[1.5,14,1.7,.02],valle:[2,31,1.5,.12],camp:[7,41,1.3,.12],rio:[3,59,1.6,.2],puente:[1,68,2.6,.1],circulo:[-3,80,2.9,.12],boca:[1,88,1.57,.05],cueva:[0,112,1.5,.08],cam2:[2,128,1.9,.05],trono:[1,154,1.6,.05],lava:[-6,166,2.6,.2],atras:[2,34,-1.7,.12]};
const q=process.argv.slice(2),p=await abre({width:1100,height:620});
await p.evaluate(()=>{G3.empieza();for(const g of G3.GRU)g.on=1});await p.waitForTimeout(600);
for(const k of q.length?q:Object.keys(LV)){const[x,y,a,t]=LV[k];const i=await p.evaluate(([x,y,a,t])=>{const{yo,C}=G3;yo.x=x;yo.y=y;yo.a=a;yo.z=.05;C.x=x;C.y=y;C.z=G3.W3.Hs(x,y)+1.6;C.yaw=a;C.pit=t;yo.v=yo.vm;av(24);const t0=performance.now();G3.G.info.autoReset=false;G3.G.info.reset();G3.paso(.016);return[G3.G.info.render.triangles,G3.G.info.render.calls,G3.libre(x,y),C.dr.toFixed(1)]},[x,y,a,t]);await p.screenshot({path:'/tmp/v_'+k+'.jpg',type:'jpeg',quality:88});console.log(k,...i)}
process.exit()
