/* ============================================================
   Malla deformable: dibuja un cuadro (132x160) como una cuadrícula de celdas que se mueven por separado.
   Así el cuerpo se dobla (cabeza que se retrasa), los brazos giran y las patas alternan, en vez de girar todo rígido.
   ============================================================ */
const MESH=(function(){
const sm=u=>{u=u<0?0:u>1?1:u;return u*u*(3-2*u)};
let n=0;
/* caja del contenido de un cuadro (cacheada por imagen+cuadro) */
const boxes=new WeakMap();
function boxOf(im,fr,cx0){const key=fr+'|'+(cx0||0);let m=boxes.get(im);if(!m){m={};boxes.set(im,m)}if(m[key])return m[key];
  const c=document.createElement('canvas');c.width=132;c.height=160;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(im,fr*132,0,132,160,0,0,132,160);
  const d=g.getImageData(0,0,132,160).data;let x0=132,x1=0,t=160,b=0;
  for(let y=0;y<160;y++)for(let x=0;x<132;x++)if(d[(y*132+x)*4+3]>50){if(x<x0)x0=x;if(x>x1)x1=x;if(y<t)t=y;if(y>b)b=y}
  if(x1<x0){x0=20;x1=112;t=10;b=150}
  return m[key]={x0,x1,top:t,bot:b}}
/* campo de deformación: devuelve f(sx,sy)->[ox,oy] en píxeles de cuadro. p: lean,pitch,headL,headP,arm,armL,armR,hand,ls,lift,stride,stance,sx,sy,wave,wph */
function field(box,p,flip){
  const bw=box.x1-box.x0,bh=box.bot-box.top,cx=(box.x0+box.x1)/2,top=box.top,F=flip?-1:1;
  const shY=top+bh*(p.shV||.3),shX=bw*(p.shW||.32);
  const lean=(p.lean||0)*F,headL=(p.headL||0)*F,sxs=(p.sx||1)-1,sys=(p.sy||1)-1,ls=p.ls||0,wave=p.wave||0;
  return (sx,sy)=>{
    const u=(sx-cx)/(bw/2),v=(sy-top)/bh;let ox=0,oy=0;
    const w1=Math.pow(Math.max(0,1-v),1.7);
    ox+=lean*bh*w1;oy+=(p.pitch||0)*bh*w1;
    if(headL||p.headP){const h=Math.max(0,1-v/.34);ox+=headL*bh*h*h;oy+=(p.headP||0)*bh*h*h}
    /* brazos: giran alrededor del hombro, solo en los costados del cuerpo a media altura */
    if(p.arm||p.armL||p.armR){
      const band=sm((v-.14)/.14)*(1-sm((v-.66)/.2));
      if(band>0)for(const side of[-1,1]){const out=Math.abs(u)>0&&Math.sign(u)===side?Math.abs(u):0;const aw=sm((out-.3)/.55)*band;if(aw<=0)continue;
        const ang=((side<0?p.armL:p.armR)||0)+(p.arm||0)*(-side);if(!ang)continue;
        const a=ang*aw,c=Math.cos(a),s=Math.sin(a),rx=sx-(cx+side*shX),ry=sy-shY;
        ox+=rx*(c-1)-ry*s;oy+=rx*s+ry*(c-1)}}
    /* mano con arma: sigue al arma */
    if(p.hand){const h=p.hand,dx=sx-h.x,dy=sy-h.y,r2=(dx*dx+dy*dy)/(h.r*h.r);if(r2<4){const aw=Math.exp(-r2*.9),a=h.ang*F*aw,c=Math.cos(a),s=Math.sin(a),rx=sx-h.sx,ry=sy-h.sy;ox+=rx*(c-1)-ry*s;oy+=rx*s+ry*(c-1)}}
    /* patas: se alternan (levantar y adelantar) */
    if(ls||p.stance){const lw=sm((v-.56)/.3);if(lw>0){const wR=sm((u+.12)/.4),wL=1-wR,lr=Math.max(0,ls),ll=Math.max(0,-ls);
      oy-=(p.lift||0)*bh*(wR*lr+wL*ll)*lw;ox+=((p.stride||0)*(wR*ls-wL*ls)+(p.stance||0)*(wR-wL))*bh*lw*F}}
    if(sxs)ox+=(sx-cx)*sxs;if(sys)oy-=(bot_(box)-sy)*sys;
    if(wave)ox+=wave*bh*Math.sin(v*6.5+(p.wph||0))*(.25+.75*(1-v))*F;
    return [ox,oy]}}
const bot_=b=>b.bot;
/* dibuja el cuadro con la malla. im: imagen/canvas, srcX: inicio del cuadro, ax/ay: esquina superior-izquierda del cuadro ya escalado */
function draw(ctx,im,srcX,box,ax,ay,s,f,cols,rows){
  n++;cols=cols||4;rows=rows||8;
  const x0=Math.max(0,box.x0-3),x1=Math.min(131,box.x1+4),y0=Math.max(0,box.top-3),y1=Math.min(159,box.bot+4);
  const cw=(x1-x0)/cols,ch=(y1-y0)/rows,VX=[],VY=[];
  for(let r=0;r<=rows;r++)for(let c=0;c<=cols;c++){const sx=x0+c*cw,sy=y0+r*ch,o=f(sx,sy);VX.push(ax+(sx+o[0])*s);VY.push(ay+(sy+o[1])*s)}
  const m=ctx.getTransform(),a0=m.a,b0=m.b,c0=m.c,d0=m.d,e0=m.e,f0=m.f;
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const i=r*(cols+1)+c,TL=i,TR=i+1,BL=i+cols+1;
    const ex=(VX[TR]-VX[TL])/cw,ey=(VY[TR]-VY[TL])/cw,fx=(VX[BL]-VX[TL])/ch,fy=(VY[BL]-VY[TL])/ch,e=VX[TL],f2=VY[TL];
    ctx.setTransform(a0*ex+c0*ey,b0*ex+d0*ey,a0*fx+c0*fy,b0*fx+d0*fy,a0*e+c0*f2+e0,b0*e+d0*f2+f0);
    const w=cw+.8,h=ch+.8;ctx.drawImage(im,srcX+x0+c*cw,y0+r*ch,w,h,0,0,w,h)}
  ctx.setTransform(m)}
return {boxOf,field,draw,sm,reset:()=>{n=0},get n(){return n}}})();
