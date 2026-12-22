(()=>{var Kg=Object.defineProperty;var Qg=(n,e)=>{for(var t in e)Kg(n,t,{get:e[t],enumerable:!0})};var ex=0,_p=1,tx=2;var Bm=1,nx=2,Gi=3,Mi=0,Tn=1,ui=2,As=0,Jr=1,Mp=2,bp=3,Sp=4,vf=5,er=100,ix=101,sx=102,rx=103,ax=104,ox=200,yf=201,cx=202,lx=203,jh=204,uo=205,hx=206,ux=207,fx=208,dx=209,px=210,mx=211,gx=212,xx=213,vx=214,Zh=0,Jh=1,Kh=2,ta=3,Qh=4,eu=5,tu=6,nu=7,km=0,yx=1,_x=2,ws=0,Mx=1,bx=2,Sx=3,Ax=4,wx=5,Tx=6,Ex=7,Ap="attached",Cx="detached",Vm=300,na=301,ia=302,iu=303,su=304,_l=306,$i=1e3,qi=1001,fo=1002,It=1003,_f=1004;var Xr=1005;var Yt=1006,so=1007;var Yn=1008;var ji=1009,Hm=1010,Gm=1011,po=1012,Mf=1013,Zi=1014,di=1015,Io=1016,bf=1017,Sf=1018,sa=1020,Wm=35902,qm=1021,Xm=1022,$n=1023,Ym=1024,$m=1025,Kr=1026,ra=1027,Af=1028,wf=1029,jm=1030,Tf=1031;var Ef=1033,Oc=33776,Fc=33777,zc=33778,Bc=33779,ru=35840,au=35841,ou=35842,cu=35843,lu=36196,hu=37492,uu=37496,fu=37808,du=37809,pu=37810,mu=37811,gu=37812,xu=37813,vu=37814,yu=37815,_u=37816,Mu=37817,bu=37818,Su=37819,Au=37820,wu=37821,kc=36492,Tu=36494,Eu=36495,Zm=36283,Cu=36284,Ru=36285,Iu=36286,Rx=2200,Ix=2201,Px=2202,aa=2300,oa=2301,ph=2302,Yr=2400,$r=2401,Vc=2402,Cf=2500,Lx=2501,Jm=0,Ml=1,Po=2,Dx=3200,Nx=3201;var Km=0,Ux=1,dn="",an="srgb",ln="srgb-linear",bl="linear",_t="srgb";var Pr=7680;var wp=519,Ox=512,Fx=513,zx=514,Qm=515,Bx=516,kx=517,Vx=518,Hx=519,Pu=35044,e0=35048;var ir="300 es",Xi=2e3,Hc=2001,Ji=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Tp=1234567,ro=Math.PI/180,ca=180/Math.PI;function jn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(xn[n&255]+xn[n>>8&255]+xn[n>>16&255]+xn[n>>24&255]+"-"+xn[e&255]+xn[e>>8&255]+"-"+xn[e>>16&15|64]+xn[e>>24&255]+"-"+xn[t&63|128]+xn[t>>8&255]+"-"+xn[t>>16&255]+xn[t>>24&255]+xn[i&255]+xn[i>>8&255]+xn[i>>16&255]+xn[i>>24&255]).toLowerCase()}function on(n,e,t){return Math.max(e,Math.min(t,n))}function Rf(n,e){return(n%e+e)%e}function Gx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function Wx(n,e,t){return n!==e?(t-n)/(e-n):0}function ao(n,e,t){return(1-t)*n+t*e}function qx(n,e,t,i){return ao(n,e,1-Math.exp(-t*i))}function Xx(n,e=1){return e-Math.abs(Rf(n,e*2)-e)}function Yx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function $x(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function jx(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Zx(n,e){return n+Math.random()*(e-n)}function Jx(n){return n*(.5-Math.random())}function Kx(n){n!==void 0&&(Tp=n);let e=Tp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Qx(n){return n*ro}function e1(n){return n*ca}function t1(n){return(n&n-1)===0&&n!==0}function n1(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function i1(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function s1(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*u,c*f,o*l);break;case"YZY":n.set(c*f,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*f,o*h,o*l);break;case"XZX":n.set(o*h,c*m,c*d,o*l);break;case"YXY":n.set(c*d,o*h,c*m,o*l);break;case"ZYZ":n.set(c*m,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function fi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function yt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var t0={DEG2RAD:ro,RAD2DEG:ca,generateUUID:jn,clamp:on,euclideanModulo:Rf,mapLinear:Gx,inverseLerp:Wx,lerp:ao,damp:qx,pingpong:Xx,smoothstep:Yx,smootherstep:$x,randInt:jx,randFloat:Zx,randFloatSpread:Jx,seededRandom:Kx,degToRad:Qx,radToDeg:e1,isPowerOfTwo:t1,ceilPowerOfTwo:n1,floorPowerOfTwo:i1,setQuaternionFromProperEuler:s1,normalize:yt,denormalize:fi},se=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(on(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ze=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],v=s[0],g=s[3],p=s[6],w=s[1],S=s[4],_=s[7],U=s[2],I=s[5],L=s[8];return r[0]=a*v+o*w+c*U,r[3]=a*g+o*S+c*I,r[6]=a*p+o*_+c*L,r[1]=l*v+h*w+u*U,r[4]=l*g+h*S+u*I,r[7]=l*p+h*_+u*L,r[2]=f*v+d*w+m*U,r[5]=f*g+d*S+m*I,r[8]=f*p+d*_+m*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(s*l-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=f*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=d*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(mh.makeScale(e,t)),this}rotate(e){return this.premultiply(mh.makeRotation(-e)),this}translate(e,t){return this.premultiply(mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},mh=new Ze;function n0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function r1(){let n=mo("canvas");return n.style.display="block",n}var Ep={};function no(n){n in Ep||(Ep[n]=!0,console.warn(n))}function a1(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function o1(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function c1(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var rt={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===_t&&(n.r=Yi(n.r),n.g=Yi(n.g),n.b=Yi(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===_t&&(n.r=Qr(n.r),n.g=Qr(n.g),n.b=Qr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===dn?bl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function Yi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Qr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cp=[.64,.33,.3,.6,.15,.06],Rp=[.2126,.7152,.0722],Ip=[.3127,.329],Pp=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lp=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);rt.define({[ln]:{primaries:Cp,whitePoint:Ip,transfer:bl,toXYZ:Pp,fromXYZ:Lp,luminanceCoefficients:Rp,workingColorSpaceConfig:{unpackColorSpace:an},outputColorSpaceConfig:{drawingBufferColorSpace:an}},[an]:{primaries:Cp,whitePoint:Ip,transfer:_t,toXYZ:Pp,fromXYZ:Lp,luminanceCoefficients:Rp,outputColorSpaceConfig:{drawingBufferColorSpace:an}}});var Lr,Lu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Lr===void 0&&(Lr=mo("canvas")),Lr.width=e.width,Lr.height=e.height;let i=Lr.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Lr}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mo("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Yi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Yi(t[i]/255)*255):t[i]=Yi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},l1=0,Gc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:l1++}),this.uuid=jn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(gh(s[a].image)):r.push(gh(s[a]))}else r=gh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function gh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Lu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var h1=0,Kt=class n extends Ji{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=qi,s=qi,r=Yt,a=Yn,o=$n,c=ji,l=n.DEFAULT_ANISOTROPY,h=dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:h1++}),this.uuid=jn(),this.name="",this.source=new Gc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Vm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case $i:e.x=e.x-Math.floor(e.x);break;case qi:e.x=e.x<0?0:1;break;case fo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case $i:e.y=e.y-Math.floor(e.y);break;case qi:e.y=e.y<0?0:1;break;case fo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Kt.DEFAULT_IMAGE=null;Kt.DEFAULT_MAPPING=Vm;Kt.DEFAULT_ANISOTROPY=1;var tt=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,_=(d+1)/2,U=(p+1)/2,I=(h+f)/4,L=(u+v)/4,b=(m+g)/4;return S>_&&S>U?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=I/i,r=L/i):_>U?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=I/s,r=b/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=L/r,s=b/r),this.set(i,s,r,t),this}let w=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-v)/w,this.z=(f-h)/w,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Du=class extends Ji{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new tt(0,0,e,t),this.scissorTest=!1,this.viewport=new tt(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Kt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Gc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Zn=class extends Du{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Wc=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Nu=class extends Kt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=It,this.minFilter=It,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Dt=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],m=r[a+2],v=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==m){let g=1-o,p=c*f+l*d+h*m+u*v,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let U=Math.sqrt(S),I=Math.atan2(U,p*w);g=Math.sin(g*I)/U,o=Math.sin(o*I)/U}let _=o*w;if(c=c*g+f*_,l=l*g+d*_,h=h*g+m*_,u=u*g+v*_,g===1-o){let U=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=U,l*=U,h*=U,u*=U}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-o*d,e[t+2]=l*m+h*d+o*f-c*u,e[t+3]=h*m-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(on(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Dp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Dp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return xh.copy(this).projectOnVector(e),this.sub(xh)}reflect(e){return this.sub(xh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(on(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xh=new D,Dp=new Dt,Jn=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(e.matrixWorld),this.expandByPoint(ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ac.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ac.copy(i.boundingBox)),ac.applyMatrix4(e.matrixWorld),this.union(ac)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ci),ci.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($a),oc.subVectors(this.max,$a),Dr.subVectors(e.a,$a),Nr.subVectors(e.b,$a),Ur.subVectors(e.c,$a),xs.subVectors(Nr,Dr),vs.subVectors(Ur,Nr),Ys.subVectors(Dr,Ur);let t=[0,-xs.z,xs.y,0,-vs.z,vs.y,0,-Ys.z,Ys.y,xs.z,0,-xs.x,vs.z,0,-vs.x,Ys.z,0,-Ys.x,-xs.y,xs.x,0,-vs.y,vs.x,0,-Ys.y,Ys.x,0];return!vh(t,Dr,Nr,Ur,oc)||(t=[1,0,0,0,1,0,0,0,1],!vh(t,Dr,Nr,Ur,oc))?!1:(cc.crossVectors(xs,vs),t=[cc.x,cc.y,cc.z],vh(t,Dr,Nr,Ur,oc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Fi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Fi=[new D,new D,new D,new D,new D,new D,new D,new D],ci=new D,ac=new Jn,Dr=new D,Nr=new D,Ur=new D,xs=new D,vs=new D,Ys=new D,$a=new D,oc=new D,cc=new D,$s=new D;function vh(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){$s.fromArray(n,r);let o=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),c=e.dot($s),l=t.dot($s),h=i.dot($s);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var u1=new Jn,ja=new D,yh=new D,On=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):u1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ja.subVectors(e,this.center);let t=ja.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(ja,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(yh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ja.copy(e.center).add(yh)),this.expandByPoint(ja.copy(e.center).sub(yh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},zi=new D,_h=new D,lc=new D,ys=new D,Mh=new D,hc=new D,bh=new D,la=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){_h.copy(e).add(t).multiplyScalar(.5),lc.copy(t).sub(e).normalize(),ys.copy(this.origin).sub(_h);let r=e.distanceTo(t)*.5,a=-this.direction.dot(lc),o=ys.dot(this.direction),c=-ys.dot(lc),l=ys.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_h).addScaledVector(lc,f),d}intersectSphere(e,t){zi.subVectors(e.center,this.origin);let i=zi.dot(this.direction),s=zi.dot(zi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,i,s,r){Mh.subVectors(t,e),hc.subVectors(i,e),bh.crossVectors(Mh,hc);let a=this.direction.dot(bh),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ys.subVectors(this.origin,e);let c=o*this.direction.dot(hc.crossVectors(ys,hc));if(c<0)return null;let l=o*this.direction.dot(Mh.cross(ys));if(l<0||c+l>a)return null;let h=-o*ys.dot(bh);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class n{constructor(e,t,i,s,r,a,o,c,l,h,u,f,d,m,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,f,d,m,v,g)}set(e,t,i,s,r,a,o,c,l,h,u,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/Or.setFromMatrixColumn(e,0).length(),r=1/Or.setFromMatrixColumn(e,1).length(),a=1/Or.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-o*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f+v*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=v+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f-v*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=o*h,v=o*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*c,d=a*l,m=o*c,v=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(f1,e,d1)}lookAt(e,t,i){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),_s.crossVectors(i,Nn),_s.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),_s.crossVectors(i,Nn)),_s.normalize(),uc.crossVectors(Nn,_s),s[0]=_s.x,s[4]=uc.x,s[8]=Nn.x,s[1]=_s.y,s[5]=uc.y,s[9]=Nn.y,s[2]=_s.z,s[6]=uc.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],v=i[6],g=i[10],p=i[14],w=i[3],S=i[7],_=i[11],U=i[15],I=s[0],L=s[4],b=s[8],M=s[12],y=s[1],x=s[5],C=s[9],E=s[13],N=s[2],F=s[6],O=s[10],$=s[14],H=s[3],le=s[7],ye=s[11],we=s[15];return r[0]=a*I+o*y+c*N+l*H,r[4]=a*L+o*x+c*F+l*le,r[8]=a*b+o*C+c*O+l*ye,r[12]=a*M+o*E+c*$+l*we,r[1]=h*I+u*y+f*N+d*H,r[5]=h*L+u*x+f*F+d*le,r[9]=h*b+u*C+f*O+d*ye,r[13]=h*M+u*E+f*$+d*we,r[2]=m*I+v*y+g*N+p*H,r[6]=m*L+v*x+g*F+p*le,r[10]=m*b+v*C+g*O+p*ye,r[14]=m*M+v*E+g*$+p*we,r[3]=w*I+S*y+_*N+U*H,r[7]=w*L+S*x+_*F+U*le,r[11]=w*b+S*C+_*O+U*ye,r[15]=w*M+S*E+_*$+U*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*o*f+i*l*f+s*o*d-i*c*d)+v*(+t*c*d-t*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+g*(+t*l*u-t*o*d-r*a*u+i*a*d+r*o*h-i*l*h)+p*(-s*o*h-t*c*u+t*o*f+s*a*u-i*a*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],w=u*g*l-v*f*l+v*c*d-o*g*d-u*c*p+o*f*p,S=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,_=h*v*l-m*u*l+m*o*d-a*v*d-h*o*p+a*u*p,U=m*u*c-h*v*c-m*o*f+a*v*f+h*o*g-a*u*g,I=t*w+i*S+s*_+r*U;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return e[0]=w*L,e[1]=(v*f*r-u*g*r-v*s*d+i*g*d+u*s*p-i*f*p)*L,e[2]=(o*g*r-v*c*r+v*s*l-i*g*l-o*s*p+i*c*p)*L,e[3]=(u*c*r-o*f*r-u*s*l+i*f*l+o*s*d-i*c*d)*L,e[4]=S*L,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*L,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*L,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*d+t*c*d)*L,e[8]=_*L,e[9]=(m*u*r-h*v*r-m*i*d+t*v*d+h*i*p-t*u*p)*L,e[10]=(a*v*r-m*o*r+m*i*l-t*v*l-a*i*p+t*o*p)*L,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*d-t*o*d)*L,e[12]=U*L,e[13]=(h*v*s-m*u*s+m*i*f-t*v*f-h*i*g+t*u*g)*L,e[14]=(m*o*s-a*v*s-m*i*c+t*v*c+a*i*g-t*o*g)*L,e[15]=(a*u*s-h*o*s+h*i*c-t*u*c-a*i*f+t*o*f)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,v=a*h,g=a*u,p=o*u,w=c*l,S=c*h,_=c*u,U=i.x,I=i.y,L=i.z;return s[0]=(1-(v+p))*U,s[1]=(d+_)*U,s[2]=(m-S)*U,s[3]=0,s[4]=(d-_)*I,s[5]=(1-(f+p))*I,s[6]=(g+w)*I,s[7]=0,s[8]=(m+S)*L,s[9]=(g-w)*L,s[10]=(1-(f+v))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=Or.set(s[0],s[1],s[2]).length(),a=Or.set(s[4],s[5],s[6]).length(),o=Or.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],li.copy(this);let l=1/r,h=1/a,u=1/o;return li.elements[0]*=l,li.elements[1]*=l,li.elements[2]*=l,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,t.setFromRotationMatrix(li),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Xi){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,m;if(o===Xi)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Hc)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Xi){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(a-r),f=(t+e)*l,d=(i+s)*h,m,v;if(o===Xi)m=(a+r)*u,v=-2*u;else if(o===Hc)m=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Or=new D,li=new ke,f1=new D(0,0,0),d1=new D(1,1,1),_s=new D,uc=new D,Nn=new D,Np=new ke,Up=new Dt,En=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(on(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-on(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(on(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-on(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(on(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-on(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Np.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Np,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Up.setFromEuler(this),this.setFromQuaternion(Up,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var qc=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},p1=0,Op=new D,Fr=new Dt,Bi=new ke,fc=new D,Za=new D,m1=new D,g1=new Dt,Fp=new D(1,0,0),zp=new D(0,1,0),Bp=new D(0,0,1),kp={type:"added"},x1={type:"removed"},zr={type:"childadded",child:null},Sh={type:"childremoved",child:null},Bt=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=jn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new En,i=new Dt,s=new D(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Ze}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.multiply(Fr),this}rotateOnWorldAxis(e,t){return Fr.setFromAxisAngle(e,t),this.quaternion.premultiply(Fr),this}rotateX(e){return this.rotateOnAxis(Fp,e)}rotateY(e){return this.rotateOnAxis(zp,e)}rotateZ(e){return this.rotateOnAxis(Bp,e)}translateOnAxis(e,t){return Op.copy(e).applyQuaternion(this.quaternion),this.position.add(Op.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Fp,e)}translateY(e){return this.translateOnAxis(zp,e)}translateZ(e){return this.translateOnAxis(Bp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?fc.copy(e):fc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Za,fc,this.up):Bi.lookAt(fc,Za,this.up),this.quaternion.setFromRotationMatrix(Bi),s&&(Bi.extractRotation(s.matrixWorld),Fr.setFromRotationMatrix(Bi),this.quaternion.premultiply(Fr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kp),zr.child=e,this.dispatchEvent(zr),zr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(x1),Sh.child=e,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kp),zr.child=e,this.dispatchEvent(zr),zr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,e,m1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,g1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Bt.DEFAULT_UP=new D(0,1,0);Bt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Bt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var hi=new D,ki=new D,Ah=new D,Vi=new D,Br=new D,kr=new D,Vp=new D,wh=new D,Th=new D,Eh=new D,Ch=new tt,Rh=new tt,Ih=new tt,tr=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),hi.subVectors(e,t),s.cross(hi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){hi.subVectors(s,t),ki.subVectors(i,t),Ah.subVectors(e,t);let a=hi.dot(hi),o=hi.dot(ki),c=hi.dot(Ah),l=ki.dot(ki),h=ki.dot(Ah),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Vi)===null?!1:Vi.x>=0&&Vi.y>=0&&Vi.x+Vi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Vi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Vi.x),c.addScaledVector(a,Vi.y),c.addScaledVector(o,Vi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ch.setScalar(0),Rh.setScalar(0),Ih.setScalar(0),Ch.fromBufferAttribute(e,t),Rh.fromBufferAttribute(e,i),Ih.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ch,r.x),a.addScaledVector(Rh,r.y),a.addScaledVector(Ih,r.z),a}static isFrontFacing(e,t,i,s){return hi.subVectors(i,t),ki.subVectors(e,t),hi.cross(ki).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),hi.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Br.subVectors(s,i),kr.subVectors(r,i),wh.subVectors(e,i);let c=Br.dot(wh),l=kr.dot(wh);if(c<=0&&l<=0)return t.copy(i);Th.subVectors(e,s);let h=Br.dot(Th),u=kr.dot(Th);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Br,a);Eh.subVectors(e,r);let d=Br.dot(Eh),m=kr.dot(Eh);if(m>=0&&d<=m)return t.copy(r);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(kr,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Vp.subVectors(r,s),o=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(Vp,o);let p=1/(g+v+f);return a=v*p,o=f*p,t.copy(i).addScaledVector(Br,a).addScaledVector(kr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},i0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ms={h:0,s:0,l:0},dc={h:0,s:0,l:0};function Ph(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=an){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,rt.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=i,rt.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=rt.workingColorSpace){if(e=Rf(e,1),t=on(t,0,1),i=on(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ph(a,r,e+1/3),this.g=Ph(a,r,e),this.b=Ph(a,r,e-1/3)}return rt.toWorkingColorSpace(this,s),this}setStyle(e,t=an){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=an){let i=i0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Yi(e.r),this.g=Yi(e.g),this.b=Yi(e.b),this}copyLinearToSRGB(e){return this.r=Qr(e.r),this.g=Qr(e.g),this.b=Qr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=an){return rt.fromWorkingColorSpace(vn.copy(this),e),Math.round(on(vn.r*255,0,255))*65536+Math.round(on(vn.g*255,0,255))*256+Math.round(on(vn.b*255,0,255))}getHexString(e=an){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.fromWorkingColorSpace(vn.copy(this),t);let i=vn.r,s=vn.g,r=vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.fromWorkingColorSpace(vn.copy(this),t),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=an){rt.fromWorkingColorSpace(vn.copy(this),e);let t=vn.r,i=vn.g,s=vn.b;return e!==an?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Ms),this.setHSL(Ms.h+e,Ms.s+t,Ms.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ms),e.getHSL(dc);let i=ao(Ms.h,dc.h,t),s=ao(Ms.s,dc.s,t),r=ao(Ms.l,dc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},vn=new He;He.NAMES=i0;var v1=0,Fn=class extends Ji{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v1++}),this.uuid=jn(),this.name="",this.blending=Jr,this.side=Mi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=jh,this.blendDst=uo,this.blendEquation=er,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Pr,this.stencilZFail=Pr,this.stencilZPass=Pr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Jr&&(i.blending=this.blending),this.side!==Mi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==jh&&(i.blendSrc=this.blendSrc),this.blendDst!==uo&&(i.blendDst=this.blendDst),this.blendEquation!==er&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ta&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==wp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Pr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Pr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Pr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bi=class extends Fn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=km,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Xt=new D,pc=new se,St=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Pu,this.updateRanges=[],this.gpuType=di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)pc.fromBufferAttribute(this,t),pc.applyMatrix3(e),this.setXY(t,pc.x,pc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix3(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyMatrix4(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.applyNormalMatrix(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Xt.fromBufferAttribute(this,t),Xt.transformDirection(e),this.setXYZ(t,Xt.x,Xt.y,Xt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=fi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=fi(t,this.array)),t}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=fi(t,this.array)),t}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=fi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=fi(t,this.array)),t}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Pu&&(e.usage=this.usage),e}};var Xc=class extends St{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Yc=class extends St{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Ot=class extends St{constructor(e,t,i){super(new Float32Array(e),t,i)}},y1=0,Xn=new ke,Lh=new Bt,Vr=new D,Un=new Jn,Ja=new Jn,rn=new D,$t=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:y1++}),this.uuid=jn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(n0(e)?Yc:Xc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ze().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Xn.makeRotationFromQuaternion(e),this.applyMatrix4(Xn),this}rotateX(e){return Xn.makeRotationX(e),this.applyMatrix4(Xn),this}rotateY(e){return Xn.makeRotationY(e),this.applyMatrix4(Xn),this}rotateZ(e){return Xn.makeRotationZ(e),this.applyMatrix4(Xn),this}translate(e,t,i){return Xn.makeTranslation(e,t,i),this.applyMatrix4(Xn),this}scale(e,t,i){return Xn.makeScale(e,t,i),this.applyMatrix4(Xn),this}lookAt(e){return Lh.lookAt(e),Lh.updateMatrix(),this.applyMatrix4(Lh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new On);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ja.setFromBufferAttribute(o),this.morphTargetsRelative?(rn.addVectors(Un.min,Ja.min),Un.expandByPoint(rn),rn.addVectors(Un.max,Ja.max),Un.expandByPoint(rn)):(Un.expandByPoint(Ja.min),Un.expandByPoint(Ja.max))}Un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)rn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(rn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)rn.fromBufferAttribute(o,l),c&&(Vr.fromBufferAttribute(e,l),rn.add(Vr)),s=Math.max(s,i.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new St(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let b=0;b<i.count;b++)o[b]=new D,c[b]=new D;let l=new D,h=new D,u=new D,f=new se,d=new se,m=new se,v=new D,g=new D;function p(b,M,y){l.fromBufferAttribute(i,b),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,y),f.fromBufferAttribute(r,b),d.fromBufferAttribute(r,M),m.fromBufferAttribute(r,y),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let x=1/(d.x*m.y-m.x*d.y);isFinite(x)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(x),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(x),o[b].add(v),o[M].add(v),o[y].add(v),c[b].add(g),c[M].add(g),c[y].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let b=0,M=w.length;b<M;++b){let y=w[b],x=y.start,C=y.count;for(let E=x,N=x+C;E<N;E+=3)p(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let S=new D,_=new D,U=new D,I=new D;function L(b){U.fromBufferAttribute(s,b),I.copy(U);let M=o[b];S.copy(M),S.sub(U.multiplyScalar(U.dot(M))).normalize(),_.crossVectors(I,M);let x=_.dot(c[b])<0?-1:1;a.setXYZW(b,S.x,S.y,S.z,x)}for(let b=0,M=w.length;b<M;++b){let y=w[b],x=y.start,C=y.count;for(let E=x,N=x+C;E<N;E+=3)L(e.getX(E+0)),L(e.getX(E+1)),L(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new St(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?d=c[v]*o.data.stride+o.offset:d=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new St(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hp=new ke,js=new la,mc=new On,Gp=new D,gc=new D,xc=new D,vc=new D,Dh=new D,yc=new D,Wp=new D,_c=new D,Et=class extends Bt{constructor(e=new $t,t=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){yc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Dh.fromBufferAttribute(u,e),a?yc.addScaledVector(Dh,h):yc.addScaledVector(Dh.sub(t),h))}t.add(yc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mc.copy(i.boundingSphere),mc.applyMatrix4(r),js.copy(e.ray).recast(e.near),!(mc.containsPoint(js.origin)===!1&&(js.intersectSphere(mc,Gp)===null||js.origin.distanceToSquared(Gp)>(e.far-e.near)**2))&&(Hp.copy(r).invert(),js.copy(e.ray).applyMatrix4(Hp),!(i.boundingBox!==null&&js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,js)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a[g.materialIndex],w=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let _=w,U=S;_<U;_+=3){let I=o.getX(_),L=o.getX(_+1),b=o.getX(_+2);s=Mc(this,p,e,i,l,h,u,I,L,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let w=o.getX(g),S=o.getX(g+1),_=o.getX(g+2);s=Mc(this,a,e,i,l,h,u,w,S,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=a[g.materialIndex],w=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let _=w,U=S;_<U;_+=3){let I=_,L=_+1,b=_+2;s=Mc(this,p,e,i,l,h,u,I,L,b),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let w=g,S=g+1,_=g+2;s=Mc(this,a,e,i,l,h,u,w,S,_),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function _1(n,e,t,i,s,r,a,o){let c;if(e.side===Tn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Mi,o),c===null)return null;_c.copy(o),_c.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(_c);return l<t.near||l>t.far?null:{distance:l,point:_c.clone(),object:n}}function Mc(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,gc),n.getVertexPosition(c,xc),n.getVertexPosition(l,vc);let h=_1(n,e,t,i,gc,xc,vc,Wp);if(h){let u=new D;tr.getBarycoord(Wp,gc,xc,vc,u),s&&(h.uv=tr.getInterpolatedAttribute(s,o,c,l,u,new se)),r&&(h.uv1=tr.getInterpolatedAttribute(r,o,c,l,u,new se)),a&&(h.normal=tr.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new D,materialIndex:0};tr.getNormal(gc,xc,vc,f.normal),h.face=f,h.barycoord=u}return h}var sr=class n extends $t{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Ot(l,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function m(v,g,p,w,S,_,U,I,L,b,M){let y=_/L,x=U/b,C=_/2,E=U/2,N=I/2,F=L+1,O=b+1,$=0,H=0,le=new D;for(let ye=0;ye<O;ye++){let we=ye*x-E;for(let Ye=0;Ye<F;Ye++){let dt=Ye*y-C;le[v]=dt*w,le[g]=we*S,le[p]=N,l.push(le.x,le.y,le.z),le[v]=0,le[g]=0,le[p]=I>0?1:-1,h.push(le.x,le.y,le.z),u.push(Ye/L),u.push(1-ye/b),$+=1}}for(let ye=0;ye<b;ye++)for(let we=0;we<L;we++){let Ye=f+we+F*ye,dt=f+we+F*(ye+1),J=f+(we+1)+F*(ye+1),oe=f+(we+1)+F*ye;c.push(Ye,dt,oe),c.push(dt,J,oe),H+=6}o.addGroup(d,H,M),d+=H,f+=$}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ha(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=ha(n[t]);for(let s in i)e[s]=i[s]}return e}function M1(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function s0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var b1={clone:ha,merge:bn},S1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,A1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,cn=class extends Fn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=S1,this.fragmentShader=A1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ha(e.uniforms),this.uniformsGroups=M1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},$c=class extends Bt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Xi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},bs=new D,qp=new se,Xp=new se,fn=class extends $c{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ca*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ro*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ca*2*Math.atan(Math.tan(ro*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,qp,Xp),t.subVectors(Xp,qp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ro*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Hr=-90,Gr=1,Uu=class extends Bt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(Hr,Gr,e,t);s.layers=this.layers,this.add(s);let r=new fn(Hr,Gr,e,t);r.layers=this.layers,this.add(r);let a=new fn(Hr,Gr,e,t);a.layers=this.layers,this.add(a);let o=new fn(Hr,Gr,e,t);o.layers=this.layers,this.add(o);let c=new fn(Hr,Gr,e,t);c.layers=this.layers,this.add(c);let l=new fn(Hr,Gr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},jc=class extends Kt{constructor(e,t,i,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:na,super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ou=class extends Zn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new jc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Yt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new sr(5,5,5),r=new cn({name:"CubemapFromEquirect",uniforms:ha(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:As});r.uniforms.tEquirect.value=t;let a=new Et(s,r),o=t.minFilter;return t.minFilter===Yn&&(t.minFilter=Yt),new Uu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Nh=new D,w1=new D,T1=new Ze,Wi=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Nh.subVectors(i,t).cross(w1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Nh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||T1.getNormalMatrix(e),s=this.coplanarPoint(Nh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zs=new On,bc=new D,go=class{constructor(e=new Wi,t=new Wi,i=new Wi,s=new Wi,r=new Wi,a=new Wi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Xi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],v=s[10],g=s[11],p=s[12],w=s[13],S=s[14],_=s[15];if(i[0].setComponents(c-r,f-l,g-d,_-p).normalize(),i[1].setComponents(c+r,f+l,g+d,_+p).normalize(),i[2].setComponents(c+a,f+h,g+m,_+w).normalize(),i[3].setComponents(c-a,f-h,g-m,_-w).normalize(),i[4].setComponents(c-o,f-u,g-v,_-S).normalize(),t===Xi)i[5].setComponents(c+o,f+u,g+v,_+S).normalize();else if(t===Hc)i[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Zs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Zs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Zs)}intersectsSprite(e){return Zs.center.set(0,0,0),Zs.radius=.7071067811865476,Zs.applyMatrix4(e.matrixWorld),this.intersectsSphere(Zs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(bc.x=s.normal.x>0?e.max.x:e.min.x,bc.y=s.normal.y>0?e.max.y:e.min.y,bc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(bc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function r0(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function E1(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Ts=class n extends $t{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let w=p*f-a;for(let S=0;S<l;S++){let _=S*u-r;m.push(_,-w,0),v.push(0,0,1),g.push(S/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<o;w++){let S=w+l*p,_=w+l*(p+1),U=w+1+l*(p+1),I=w+1+l*p;d.push(S,_,I),d.push(_,U,I)}this.setIndex(d),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},C1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,R1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,I1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,P1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,L1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,D1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,U1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,F1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,z1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,B1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,V1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,H1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,G1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,W1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Y1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,j1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Z1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,J1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,K1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Q1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,ev=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,iv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sv="gl_FragColor = linearToOutputTexel( gl_FragColor );",rv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,av=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,ov=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,cv=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hv=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,uv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,pv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mv=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,gv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vv=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yv=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,_v=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,Mv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bv=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Av=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wv=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Tv=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Ev=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Cv=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Iv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Uv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ov=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Fv=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Vv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gv=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Wv=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xv=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Yv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$v=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Zv=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Jv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Kv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ey=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ty=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ny=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,iy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ry=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ay=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,oy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,cy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ly=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,hy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,uy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,fy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,py=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,my=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,_y=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,My=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,by=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Ty=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ey=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ry=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Iy=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Py=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ly=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ny=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Uy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Oy=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,By=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ky=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Vy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Hy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gy=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Wy=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,qy=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xy=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yy=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,$y=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,jy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Zy=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ky=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Qy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,e_=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t_=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,n_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i_=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,s_=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,r_=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,a_=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Ke={alphahash_fragment:C1,alphahash_pars_fragment:R1,alphamap_fragment:I1,alphamap_pars_fragment:P1,alphatest_fragment:L1,alphatest_pars_fragment:D1,aomap_fragment:N1,aomap_pars_fragment:U1,batching_pars_vertex:O1,batching_vertex:F1,begin_vertex:z1,beginnormal_vertex:B1,bsdfs:k1,iridescence_fragment:V1,bumpmap_pars_fragment:H1,clipping_planes_fragment:G1,clipping_planes_pars_fragment:W1,clipping_planes_pars_vertex:q1,clipping_planes_vertex:X1,color_fragment:Y1,color_pars_fragment:$1,color_pars_vertex:j1,color_vertex:Z1,common:J1,cube_uv_reflection_fragment:K1,defaultnormal_vertex:Q1,displacementmap_pars_vertex:ev,displacementmap_vertex:tv,emissivemap_fragment:nv,emissivemap_pars_fragment:iv,colorspace_fragment:sv,colorspace_pars_fragment:rv,envmap_fragment:av,envmap_common_pars_fragment:ov,envmap_pars_fragment:cv,envmap_pars_vertex:lv,envmap_physical_pars_fragment:_v,envmap_vertex:hv,fog_vertex:uv,fog_pars_vertex:fv,fog_fragment:dv,fog_pars_fragment:pv,gradientmap_pars_fragment:mv,lightmap_pars_fragment:gv,lights_lambert_fragment:xv,lights_lambert_pars_fragment:vv,lights_pars_begin:yv,lights_toon_fragment:Mv,lights_toon_pars_fragment:bv,lights_phong_fragment:Sv,lights_phong_pars_fragment:Av,lights_physical_fragment:wv,lights_physical_pars_fragment:Tv,lights_fragment_begin:Ev,lights_fragment_maps:Cv,lights_fragment_end:Rv,logdepthbuf_fragment:Iv,logdepthbuf_pars_fragment:Pv,logdepthbuf_pars_vertex:Lv,logdepthbuf_vertex:Dv,map_fragment:Nv,map_pars_fragment:Uv,map_particle_fragment:Ov,map_particle_pars_fragment:Fv,metalnessmap_fragment:zv,metalnessmap_pars_fragment:Bv,morphinstance_vertex:kv,morphcolor_vertex:Vv,morphnormal_vertex:Hv,morphtarget_pars_vertex:Gv,morphtarget_vertex:Wv,normal_fragment_begin:qv,normal_fragment_maps:Xv,normal_pars_fragment:Yv,normal_pars_vertex:$v,normal_vertex:jv,normalmap_pars_fragment:Zv,clearcoat_normal_fragment_begin:Jv,clearcoat_normal_fragment_maps:Kv,clearcoat_pars_fragment:Qv,iridescence_pars_fragment:ey,opaque_fragment:ty,packing:ny,premultiplied_alpha_fragment:iy,project_vertex:sy,dithering_fragment:ry,dithering_pars_fragment:ay,roughnessmap_fragment:oy,roughnessmap_pars_fragment:cy,shadowmap_pars_fragment:ly,shadowmap_pars_vertex:hy,shadowmap_vertex:uy,shadowmask_pars_fragment:fy,skinbase_vertex:dy,skinning_pars_vertex:py,skinning_vertex:my,skinnormal_vertex:gy,specularmap_fragment:xy,specularmap_pars_fragment:vy,tonemapping_fragment:yy,tonemapping_pars_fragment:_y,transmission_fragment:My,transmission_pars_fragment:by,uv_pars_fragment:Sy,uv_pars_vertex:Ay,uv_vertex:wy,worldpos_vertex:Ty,background_vert:Ey,background_frag:Cy,backgroundCube_vert:Ry,backgroundCube_frag:Iy,cube_vert:Py,cube_frag:Ly,depth_vert:Dy,depth_frag:Ny,distanceRGBA_vert:Uy,distanceRGBA_frag:Oy,equirect_vert:Fy,equirect_frag:zy,linedashed_vert:By,linedashed_frag:ky,meshbasic_vert:Vy,meshbasic_frag:Hy,meshlambert_vert:Gy,meshlambert_frag:Wy,meshmatcap_vert:qy,meshmatcap_frag:Xy,meshnormal_vert:Yy,meshnormal_frag:$y,meshphong_vert:jy,meshphong_frag:Zy,meshphysical_vert:Jy,meshphysical_frag:Ky,meshtoon_vert:Qy,meshtoon_frag:e_,points_vert:t_,points_frag:n_,shadow_vert:i_,shadow_frag:s_,sprite_vert:r_,sprite_frag:a_},de={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},_i={basic:{uniforms:bn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:bn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new He(0)}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:bn([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:bn([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:bn([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new He(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:bn([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:bn([de.points,de.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:bn([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:bn([de.common,de.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:bn([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:bn([de.sprite,de.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distanceRGBA:{uniforms:bn([de.common,de.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distanceRGBA_vert,fragmentShader:Ke.distanceRGBA_frag},shadow:{uniforms:bn([de.lights,de.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};_i.physical={uniforms:bn([_i.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var Sc={r:0,b:0,g:0},Js=new En,o_=new ke;function c_(n,e,t,i,s,r,a){let o=new He(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function v(w){let S=!1,_=m(w);_===null?p(o,c):_&&_.isColor&&(p(_,1),S=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,S){let _=m(S);_&&(_.isCubeTexture||_.mapping===_l)?(h===void 0&&(h=new Et(new sr(1,1,1),new cn({name:"BackgroundCubeMaterial",uniforms:ha(_i.backgroundCube.uniforms),vertexShader:_i.backgroundCube.vertexShader,fragmentShader:_i.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Js.copy(S.backgroundRotation),Js.x*=-1,Js.y*=-1,Js.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Js.y*=-1,Js.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(o_.makeRotationFromEuler(Js)),h.material.toneMapped=rt.getTransfer(_.colorSpace)!==_t,(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Et(new Ts(2,2),new cn({name:"BackgroundMaterial",uniforms:ha(_i.background.uniforms),vertexShader:_i.background.vertexShader,fragmentShader:_i.background.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=rt.getTransfer(_.colorSpace)!==_t,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,S){w.getRGB(Sc,s0(n)),i.buffers.color.setClear(Sc.r,Sc.g,Sc.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),c=S,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(o,c)},render:v,addToRenderList:g}}function l_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(y,x,C,E,N){let F=!1,O=u(E,C,x);r!==O&&(r=O,l(r.object)),F=d(y,E,C,N),F&&m(y,E,C,N),N!==null&&e.update(N,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,_(y,x,C,E),N!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,x,C){let E=C.wireframe===!0,N=i[y.id];N===void 0&&(N={},i[y.id]=N);let F=N[x.id];F===void 0&&(F={},N[x.id]=F);let O=F[E];return O===void 0&&(O=f(c()),F[E]=O),O}function f(y){let x=[],C=[],E=[];for(let N=0;N<t;N++)x[N]=0,C[N]=0,E[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:x,enabledAttributes:C,attributeDivisors:E,object:y,attributes:{},index:null}}function d(y,x,C,E){let N=r.attributes,F=x.attributes,O=0,$=C.getAttributes();for(let H in $)if($[H].location>=0){let ye=N[H],we=F[H];if(we===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(we=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(we=y.instanceColor)),ye===void 0||ye.attribute!==we||we&&ye.data!==we.data)return!0;O++}return r.attributesNum!==O||r.index!==E}function m(y,x,C,E){let N={},F=x.attributes,O=0,$=C.getAttributes();for(let H in $)if($[H].location>=0){let ye=F[H];ye===void 0&&(H==="instanceMatrix"&&y.instanceMatrix&&(ye=y.instanceMatrix),H==="instanceColor"&&y.instanceColor&&(ye=y.instanceColor));let we={};we.attribute=ye,ye&&ye.data&&(we.data=ye.data),N[H]=we,O++}r.attributes=N,r.attributesNum=O,r.index=E}function v(){let y=r.newAttributes;for(let x=0,C=y.length;x<C;x++)y[x]=0}function g(y){p(y,0)}function p(y,x){let C=r.newAttributes,E=r.enabledAttributes,N=r.attributeDivisors;C[y]=1,E[y]===0&&(n.enableVertexAttribArray(y),E[y]=1),N[y]!==x&&(n.vertexAttribDivisor(y,x),N[y]=x)}function w(){let y=r.newAttributes,x=r.enabledAttributes;for(let C=0,E=x.length;C<E;C++)x[C]!==y[C]&&(n.disableVertexAttribArray(C),x[C]=0)}function S(y,x,C,E,N,F,O){O===!0?n.vertexAttribIPointer(y,x,C,N,F):n.vertexAttribPointer(y,x,C,E,N,F)}function _(y,x,C,E){v();let N=E.attributes,F=C.getAttributes(),O=x.defaultAttributeValues;for(let $ in F){let H=F[$];if(H.location>=0){let le=N[$];if(le===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(le=y.instanceColor)),le!==void 0){let ye=le.normalized,we=le.itemSize,Ye=e.get(le);if(Ye===void 0)continue;let dt=Ye.buffer,J=Ye.type,oe=Ye.bytesPerElement,Ee=J===n.INT||J===n.UNSIGNED_INT||le.gpuType===Mf;if(le.isInterleavedBufferAttribute){let he=le.data,Ne=he.stride,qe=le.offset;if(he.isInstancedInterleavedBuffer){for(let Be=0;Be<H.locationSize;Be++)p(H.location+Be,he.meshPerAttribute);y.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Be=0;Be<H.locationSize;Be++)g(H.location+Be);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let Be=0;Be<H.locationSize;Be++)S(H.location+Be,we/H.locationSize,J,ye,Ne*oe,(qe+we/H.locationSize*Be)*oe,Ee)}else{if(le.isInstancedBufferAttribute){for(let he=0;he<H.locationSize;he++)p(H.location+he,le.meshPerAttribute);y.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let he=0;he<H.locationSize;he++)g(H.location+he);n.bindBuffer(n.ARRAY_BUFFER,dt);for(let he=0;he<H.locationSize;he++)S(H.location+he,we/H.locationSize,J,ye,we*oe,we/H.locationSize*he*oe,Ee)}}else if(O!==void 0){let ye=O[$];if(ye!==void 0)switch(ye.length){case 2:n.vertexAttrib2fv(H.location,ye);break;case 3:n.vertexAttrib3fv(H.location,ye);break;case 4:n.vertexAttrib4fv(H.location,ye);break;default:n.vertexAttrib1fv(H.location,ye)}}}}w()}function U(){b();for(let y in i){let x=i[y];for(let C in x){let E=x[C];for(let N in E)h(E[N].object),delete E[N];delete x[C]}delete i[y]}}function I(y){if(i[y.id]===void 0)return;let x=i[y.id];for(let C in x){let E=x[C];for(let N in E)h(E[N].object),delete E[N];delete x[C]}delete i[y.id]}function L(y){for(let x in i){let C=i[x];if(C[y.id]===void 0)continue;let E=C[y.id];for(let N in E)h(E[N].object),delete E[N];delete C[y.id]}}function b(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:b,resetDefaultState:M,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:v,enableAttribute:g,disableUnusedAttributes:w}}function h_(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function u_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==$n&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let b=L===Io&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==ji&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==di&&!b)}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=m>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:U,maxSamples:I}}function f_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Wi,o=new Ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let w=r?0:i,S=w*4,_=p.clippingState||null;c.value=_,_=h(m,f,S,d);for(let U=0;U!==S;++U)_[U]=t[U];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,_=d;S!==v;++S,_+=4)a.copy(u[S]).applyMatrix4(w,o),a.normal.toArray(g,_),g[_+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function d_(n){let e=new WeakMap;function t(a,o){return o===iu?a.mapping=na:o===su&&(a.mapping=ia),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===iu||o===su)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Ou(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Ki=class extends $c{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},jr=4,Yp=[.125,.215,.35,.446,.526,.582],nr=20,Uh=new Ki,$p=new He,Oh=null,Fh=0,zh=0,Bh=!1,Qs=(1+Math.sqrt(5))/2,Wr=1/Qs,jp=[new D(-Qs,Wr,0),new D(Qs,Wr,0),new D(-Wr,0,Qs),new D(Wr,0,Qs),new D(0,Qs,-Wr),new D(0,Qs,Wr),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Zc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){Oh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Oh,Fh,zh),this._renderer.xr.enabled=Bh,e.scissorTest=!1,Ac(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===na||e.mapping===ia?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Oh=this._renderer.getRenderTarget(),Fh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Bh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Io,format:$n,colorSpace:ln,depthBuffer:!1},s=Zp(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zp(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p_(r)),this._blurMaterial=m_(r,e,t)}return s}_compileMaterial(e){let t=new Et(this._lodPlanes[0],e);this._renderer.compile(t,Uh)}_sceneToCubeUV(e,t,i,s){let o=new fn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor($p),h.toneMapping=ws,h.autoClear=!1;let d=new bi({name:"PMREM.Background",side:Tn,depthWrite:!1,depthTest:!1}),m=new Et(new sr,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy($p),v=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):w===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let S=this._cubeSize;Ac(s,w*S,p>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===na||e.mapping===ia;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jp());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Et(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ac(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Uh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=jp[(s-r-1)%jp.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Et(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*nr-1),v=r/m,g=isFinite(r)?1+Math.floor(h*v):nr;g>nr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${nr}`);let p=[],w=0;for(let L=0;L<nr;++L){let b=L/v,M=Math.exp(-b*b/2);p.push(M),L===0?w+=M:L<g&&(w+=2*M)}for(let L=0;L<p.length;L++)p[L]=p[L]/w;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-i;let _=this._sizeLods[s],U=3*_*(s>S-jr?s-S+jr:0),I=4*(this._cubeSize-_);Ac(t,U,I,3*_,2*_),c.setRenderTarget(t),c.render(u,Uh)}};function p_(n){let e=[],t=[],i=[],s=n,r=n-jr+1+Yp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-jr?c=Yp[a-n+jr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,w=new Float32Array(v*m*d),S=new Float32Array(g*m*d),_=new Float32Array(p*m*d);for(let I=0;I<d;I++){let L=I%3*2/3-1,b=I>2?0:-1,M=[L,b,0,L+2/3,b,0,L+2/3,b+1,0,L,b,0,L+2/3,b+1,0,L,b+1,0];w.set(M,v*m*I),S.set(f,g*m*I);let y=[I,I,I,I,I,I];_.set(y,p*m*I)}let U=new $t;U.setAttribute("position",new St(w,v)),U.setAttribute("uv",new St(S,g)),U.setAttribute("faceIndex",new St(_,p)),e.push(U),s>jr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Zp(n,e,t){let i=new Zn(n,e,t);return i.texture.mapping=_l,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ac(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function m_(n,e,t){let i=new Float32Array(nr),s=new D(0,1,0);return new cn({name:"SphericalGaussianBlur",defines:{n:nr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:If(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function Jp(){return new cn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:If(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function Kp(){return new cn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:If(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:As,depthTest:!1,depthWrite:!1})}function If(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function g_(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===iu||c===su,h=c===na||c===ia;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Zc(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Zc(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function x_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&no("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function v_(n,e,t,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],n.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let w=d.array;v=d.version;for(let S=0,_=w.length;S<_;S+=3){let U=w[S+0],I=w[S+1],L=w[S+2];f.push(U,I,I,L,L,U)}}else if(m!==void 0){let w=m.array;v=m.version;for(let S=0,_=w.length/3-1;S<_;S+=3){let U=S+0,I=S+1,L=S+2;f.push(U,I,I,L,L,U)}}else return;let g=new(n0(f)?Yc:Xc)(f,1);g.version=v;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function y_(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function l(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*a,m),t.update(d,i,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function u(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,m);let p=0;for(let w=0;w<m;w++)p+=d[w]*v[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function __(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function M_(n,e,t){let i=new WeakMap,s=new tt;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let M=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),v===!0&&(S=3);let _=o.attributes.position.count*S,U=1;_>e.maxTextureSize&&(U=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let I=new Float32Array(_*U*4*u),L=new Wc(I,_,U,u);L.type=di,L.needsUpdate=!0;let b=S*4;for(let y=0;y<u;y++){let x=g[y],C=p[y],E=w[y],N=_*U*4*y;for(let F=0;F<x.count;F++){let O=F*b;d===!0&&(s.fromBufferAttribute(x,F),I[N+O+0]=s.x,I[N+O+1]=s.y,I[N+O+2]=s.z,I[N+O+3]=0),m===!0&&(s.fromBufferAttribute(C,F),I[N+O+4]=s.x,I[N+O+5]=s.y,I[N+O+6]=s.z,I[N+O+7]=0),v===!0&&(s.fromBufferAttribute(E,F),I[N+O+8]=s.x,I[N+O+9]=s.y,I[N+O+10]=s.z,I[N+O+11]=E.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new se(_,U)},i.set(o,f),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function b_(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var ua=class extends Kt{constructor(e,t,i,s,r,a,o,c,l,h=Kr){if(h!==Kr&&h!==ra)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Kr&&(i=Zi),i===void 0&&h===ra&&(i=sa),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:It,this.minFilter=c!==void 0?c:It,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},a0=new Kt,Qp=new ua(1,1),o0=new Wc,c0=new Nu,l0=new jc,em=[],tm=[],nm=new Float32Array(16),im=new Float32Array(9),sm=new Float32Array(4);function xa(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=em[s];if(r===void 0&&(r=new Float32Array(s),em[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Qt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function en(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Sl(n,e){let t=tm[e];t===void 0&&(t=new Int32Array(e),tm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function S_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function A_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2fv(this.addr,e),en(t,e)}}function w_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Qt(t,e))return;n.uniform3fv(this.addr,e),en(t,e)}}function T_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4fv(this.addr,e),en(t,e)}}function E_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;sm.set(i),n.uniformMatrix2fv(this.addr,!1,sm),en(t,i)}}function C_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;im.set(i),n.uniformMatrix3fv(this.addr,!1,im),en(t,i)}}function R_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Qt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),en(t,e)}else{if(Qt(t,i))return;nm.set(i),n.uniformMatrix4fv(this.addr,!1,nm),en(t,i)}}function I_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function P_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2iv(this.addr,e),en(t,e)}}function L_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3iv(this.addr,e),en(t,e)}}function D_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4iv(this.addr,e),en(t,e)}}function N_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function U_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Qt(t,e))return;n.uniform2uiv(this.addr,e),en(t,e)}}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Qt(t,e))return;n.uniform3uiv(this.addr,e),en(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Qt(t,e))return;n.uniform4uiv(this.addr,e),en(t,e)}}function z_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(Qp.compareFunction=Qm,r=Qp):r=a0,t.setTexture2D(e||r,s)}function B_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||c0,s)}function k_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||l0,s)}function V_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||o0,s)}function H_(n){switch(n){case 5126:return S_;case 35664:return A_;case 35665:return w_;case 35666:return T_;case 35674:return E_;case 35675:return C_;case 35676:return R_;case 5124:case 35670:return I_;case 35667:case 35671:return P_;case 35668:case 35672:return L_;case 35669:case 35673:return D_;case 5125:return N_;case 36294:return U_;case 36295:return O_;case 36296:return F_;case 35678:case 36198:case 36298:case 36306:case 35682:return z_;case 35679:case 36299:case 36307:return B_;case 35680:case 36300:case 36308:case 36293:return k_;case 36289:case 36303:case 36311:case 36292:return V_}}function G_(n,e){n.uniform1fv(this.addr,e)}function W_(n,e){let t=xa(e,this.size,2);n.uniform2fv(this.addr,t)}function q_(n,e){let t=xa(e,this.size,3);n.uniform3fv(this.addr,t)}function X_(n,e){let t=xa(e,this.size,4);n.uniform4fv(this.addr,t)}function Y_(n,e){let t=xa(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function $_(n,e){let t=xa(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function j_(n,e){let t=xa(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Z_(n,e){n.uniform1iv(this.addr,e)}function J_(n,e){n.uniform2iv(this.addr,e)}function K_(n,e){n.uniform3iv(this.addr,e)}function Q_(n,e){n.uniform4iv(this.addr,e)}function eM(n,e){n.uniform1uiv(this.addr,e)}function tM(n,e){n.uniform2uiv(this.addr,e)}function nM(n,e){n.uniform3uiv(this.addr,e)}function iM(n,e){n.uniform4uiv(this.addr,e)}function sM(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||a0,r[a])}function rM(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||c0,r[a])}function aM(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||l0,r[a])}function oM(n,e,t){let i=this.cache,s=e.length,r=Sl(t,s);Qt(i,r)||(n.uniform1iv(this.addr,r),en(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||o0,r[a])}function cM(n){switch(n){case 5126:return G_;case 35664:return W_;case 35665:return q_;case 35666:return X_;case 35674:return Y_;case 35675:return $_;case 35676:return j_;case 5124:case 35670:return Z_;case 35667:case 35671:return J_;case 35668:case 35672:return K_;case 35669:case 35673:return Q_;case 5125:return eM;case 36294:return tM;case 36295:return nM;case 36296:return iM;case 35678:case 36198:case 36298:case 36306:case 35682:return sM;case 35679:case 36299:case 36307:return rM;case 35680:case 36300:case 36308:case 36293:return aM;case 36289:case 36303:case 36311:case 36292:return oM}}var Fu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=H_(t.type)}},zu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=cM(t.type)}},Bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},kh=/(\w+)(\])?(\[|\.)?/g;function rm(n,e){n.seq.push(e),n.map[e.id]=e}function lM(n,e,t){let i=n.name,s=i.length;for(kh.lastIndex=0;;){let r=kh.exec(i),a=kh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){rm(t,l===void 0?new Fu(o,n,e):new zu(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Bu(o),rm(t,u)),t=u}}}var ea=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);lM(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function am(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var hM=37297,uM=0;function fM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var om=new Ze;function dM(n){rt._getMatrix(om,rt.workingColorSpace,n);let e=`mat3( ${om.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(n)){case bl:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function cm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+fM(n.getShaderSource(e),a)}else return s}function pM(n,e){let t=dM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function mM(n,e){let t;switch(e){case Mx:t="Linear";break;case bx:t="Reinhard";break;case Sx:t="Cineon";break;case Ax:t="ACESFilmic";break;case Tx:t="AgX";break;case Ex:t="Neutral";break;case wx:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var wc=new D;function gM(){rt.getLuminanceCoefficients(wc);let n=wc.x.toFixed(4),e=wc.y.toFixed(4),t=wc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function vM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function io(n){return n!==""}function lm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function hm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _M=/^[ \t]*#include +<([\w\d./]+)>/gm;function ku(n){return n.replace(_M,bM)}var MM=new Map;function bM(n,e){let t=Ke[e];if(t===void 0){let i=MM.get(e);if(i!==void 0)t=Ke[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return ku(t)}var SM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function um(n){return n.replace(SM,AM)}function AM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function fm(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function wM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Bm?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===nx?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Gi&&(e="SHADOWMAP_TYPE_VSM"),e}function TM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case na:case ia:e="ENVMAP_TYPE_CUBE";break;case _l:e="ENVMAP_TYPE_CUBE_UV";break}return e}function EM(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===ia&&(e="ENVMAP_MODE_REFRACTION"),e}function CM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case km:e="ENVMAP_BLENDING_MULTIPLY";break;case yx:e="ENVMAP_BLENDING_MIX";break;case _x:e="ENVMAP_BLENDING_ADD";break}return e}function RM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function IM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=wM(t),l=TM(t),h=EM(t),u=CM(t),f=RM(t),d=xM(t),m=vM(r),v=s.createProgram(),g,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(io).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(io).join(`
`),p.length>0&&(p+=`
`)):(g=[fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),p=[fm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ws?"#define TONE_MAPPING":"",t.toneMapping!==ws?Ke.tonemapping_pars_fragment:"",t.toneMapping!==ws?mM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,pM("linearToOutputTexel",t.outputColorSpace),gM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(io).join(`
`)),a=ku(a),a=lm(a,t),a=hm(a,t),o=ku(o),o=lm(o,t),o=hm(o,t),a=um(a),o=um(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===ir?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ir?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=w+g+a,_=w+p+o,U=am(s,s.VERTEX_SHADER,S),I=am(s,s.FRAGMENT_SHADER,_);s.attachShader(v,U),s.attachShader(v,I),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function L(x){if(n.debug.checkShaderErrors){let C=s.getProgramInfoLog(v).trim(),E=s.getShaderInfoLog(U).trim(),N=s.getShaderInfoLog(I).trim(),F=!0,O=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,U,I);else{let $=cm(s,U,"vertex"),H=cm(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+x.name+`
Material Type: `+x.type+`

Program Info Log: `+C+`
`+$+`
`+H)}else C!==""?console.warn("THREE.WebGLProgram: Program Info Log:",C):(E===""||N==="")&&(O=!1);O&&(x.diagnostics={runnable:F,programLog:C,vertexShader:{log:E,prefix:g},fragmentShader:{log:N,prefix:p}})}s.deleteShader(U),s.deleteShader(I),b=new ea(s,v),M=yM(s,v)}let b;this.getUniforms=function(){return b===void 0&&L(this),b};let M;this.getAttributes=function(){return M===void 0&&L(this),M};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(v,hM)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=uM++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=I,this}var PM=0,Vu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hu(e),t.set(e,i)),i}},Hu=class{constructor(e){this.id=PM++,this.code=e,this.usedTimes=0}};function LM(n,e,t,i,s,r,a){let o=new qc,c=new Vu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,y,x,C,E){let N=C.fog,F=E.geometry,O=M.isMeshStandardMaterial?C.environment:null,$=(M.isMeshStandardMaterial?t:e).get(M.envMap||O),H=$&&$.mapping===_l?$.image.height:null,le=m[M.type];M.precision!==null&&(d=s.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let ye=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,we=ye!==void 0?ye.length:0,Ye=0;F.morphAttributes.position!==void 0&&(Ye=1),F.morphAttributes.normal!==void 0&&(Ye=2),F.morphAttributes.color!==void 0&&(Ye=3);let dt,J,oe,Ee;if(le){let vt=_i[le];dt=vt.vertexShader,J=vt.fragmentShader}else dt=M.vertexShader,J=M.fragmentShader,c.update(M),oe=c.getVertexShaderID(M),Ee=c.getFragmentShaderID(M);let he=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),qe=E.isInstancedMesh===!0,Be=E.isBatchedMesh===!0,ot=!!M.map,Q=!!M.matcap,ae=!!$,P=!!M.aoMap,Le=!!M.lightMap,ie=!!M.bumpMap,be=!!M.normalMap,fe=!!M.displacementMap,Oe=!!M.emissiveMap,_e=!!M.metalnessMap,R=!!M.roughnessMap,A=M.anisotropy>0,V=M.clearcoat>0,j=M.dispersion>0,ee=M.iridescence>0,Z=M.sheen>0,Ce=M.transmission>0,pe=A&&!!M.anisotropyMap,Me=V&&!!M.clearcoatMap,st=V&&!!M.clearcoatNormalMap,re=V&&!!M.clearcoatRoughnessMap,Se=ee&&!!M.iridescenceMap,Fe=ee&&!!M.iridescenceThicknessMap,Ge=Z&&!!M.sheenColorMap,Ae=Z&&!!M.sheenRoughnessMap,at=!!M.specularMap,Je=!!M.specularColorMap,wt=!!M.specularIntensityMap,z=Ce&&!!M.transmissionMap,me=Ce&&!!M.thicknessMap,Y=!!M.gradientMap,K=!!M.alphaMap,ve=M.alphaTest>0,ge=!!M.alphaHash,$e=!!M.extensions,zt=ws;M.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(zt=n.toneMapping);let gn={shaderID:le,shaderType:M.type,shaderName:M.name,vertexShader:dt,fragmentShader:J,defines:M.defines,customVertexShaderID:oe,customFragmentShaderID:Ee,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:Be,batchingColor:Be&&E._colorsTexture!==null,instancing:qe,instancingColor:qe&&E.instanceColor!==null,instancingMorph:qe&&E.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:ln,alphaToCoverage:!!M.alphaToCoverage,map:ot,matcap:Q,envMap:ae,envMapMode:ae&&$.mapping,envMapCubeUVHeight:H,aoMap:P,lightMap:Le,bumpMap:ie,normalMap:be,displacementMap:f&&fe,emissiveMap:Oe,normalMapObjectSpace:be&&M.normalMapType===Ux,normalMapTangentSpace:be&&M.normalMapType===Km,metalnessMap:_e,roughnessMap:R,anisotropy:A,anisotropyMap:pe,clearcoat:V,clearcoatMap:Me,clearcoatNormalMap:st,clearcoatRoughnessMap:re,dispersion:j,iridescence:ee,iridescenceMap:Se,iridescenceThicknessMap:Fe,sheen:Z,sheenColorMap:Ge,sheenRoughnessMap:Ae,specularMap:at,specularColorMap:Je,specularIntensityMap:wt,transmission:Ce,transmissionMap:z,thicknessMap:me,gradientMap:Y,opaque:M.transparent===!1&&M.blending===Jr&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:ve,alphaHash:ge,combine:M.combine,mapUv:ot&&v(M.map.channel),aoMapUv:P&&v(M.aoMap.channel),lightMapUv:Le&&v(M.lightMap.channel),bumpMapUv:ie&&v(M.bumpMap.channel),normalMapUv:be&&v(M.normalMap.channel),displacementMapUv:fe&&v(M.displacementMap.channel),emissiveMapUv:Oe&&v(M.emissiveMap.channel),metalnessMapUv:_e&&v(M.metalnessMap.channel),roughnessMapUv:R&&v(M.roughnessMap.channel),anisotropyMapUv:pe&&v(M.anisotropyMap.channel),clearcoatMapUv:Me&&v(M.clearcoatMap.channel),clearcoatNormalMapUv:st&&v(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&v(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&v(M.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&v(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ge&&v(M.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&v(M.sheenRoughnessMap.channel),specularMapUv:at&&v(M.specularMap.channel),specularColorMapUv:Je&&v(M.specularColorMap.channel),specularIntensityMapUv:wt&&v(M.specularIntensityMap.channel),transmissionMapUv:z&&v(M.transmissionMap.channel),thicknessMapUv:me&&v(M.thicknessMap.channel),alphaMapUv:K&&v(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(be||A),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!F.attributes.uv&&(ot||K),fog:!!N,useFog:M.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ne,skinning:E.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Ye,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&x.length>0,shadowMapType:n.shadowMap.type,toneMapping:zt,decodeVideoTexture:ot&&M.map.isVideoTexture===!0&&rt.getTransfer(M.map.colorSpace)===_t,decodeVideoTextureEmissive:Oe&&M.emissiveMap.isVideoTexture===!0&&rt.getTransfer(M.emissiveMap.colorSpace)===_t,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===ui,flipSided:M.side===Tn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:$e&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($e&&M.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return gn.vertexUv1s=l.has(1),gn.vertexUv2s=l.has(2),gn.vertexUv3s=l.has(3),l.clear(),gn}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let x in M.defines)y.push(x),y.push(M.defines[x]);return M.isRawShaderMaterial===!1&&(w(y,M),S(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function w(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function S(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function _(M){let y=m[M.type],x;if(y){let C=_i[y];x=b1.clone(C.uniforms)}else x=M.uniforms;return x}function U(M,y){let x;for(let C=0,E=h.length;C<E;C++){let N=h[C];if(N.cacheKey===y){x=N,++x.usedTimes;break}}return x===void 0&&(x=new IM(n,y,M,r),h.push(x)),x}function I(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function L(M){c.remove(M)}function b(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:_,acquireProgram:U,releaseProgram:I,releaseShaderCache:L,programs:h,dispose:b}}function DM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function NM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function dm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,f,d,m,v,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function o(u,f,d,m,v,g){let p=a(u,f,d,m,v,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,m,v,g){let p=a(u,f,d,m,v,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||NM),i.length>1&&i.sort(f||dm),s.length>1&&s.sort(f||dm)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function UM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new pm,n.set(i,[a])):s>=r.length?(a=new pm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function OM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new He};break;case"SpotLight":t={position:new D,direction:new D,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function FM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var zM=0;function BM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function kM(n){let e=new OM,t=FM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new D);let s=new D,r=new ke,a=new ke;function o(l){let h=0,u=0,f=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,w=0,S=0,_=0,U=0,I=0,L=0;l.sort(BM);for(let M=0,y=l.length;M<y;M++){let x=l[M],C=x.color,E=x.intensity,N=x.distance,F=x.shadow&&x.shadow.map?x.shadow.map.texture:null;if(x.isAmbientLight)h+=C.r*E,u+=C.g*E,f+=C.b*E;else if(x.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(x.sh.coefficients[O],E);L++}else if(x.isDirectionalLight){let O=e.get(x);if(O.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let $=x.shadow,H=t.get(x);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,i.directionalShadow[d]=H,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=x.shadow.matrix,w++}i.directional[d]=O,d++}else if(x.isSpotLight){let O=e.get(x);O.position.setFromMatrixPosition(x.matrixWorld),O.color.copy(C).multiplyScalar(E),O.distance=N,O.coneCos=Math.cos(x.angle),O.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),O.decay=x.decay,i.spot[v]=O;let $=x.shadow;if(x.map&&(i.spotLightMap[U]=x.map,U++,$.updateMatrices(x),x.castShadow&&I++),i.spotLightMatrix[v]=$.matrix,x.castShadow){let H=t.get(x);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,i.spotShadow[v]=H,i.spotShadowMap[v]=F,_++}v++}else if(x.isRectAreaLight){let O=e.get(x);O.color.copy(C).multiplyScalar(E),O.halfWidth.set(x.width*.5,0,0),O.halfHeight.set(0,x.height*.5,0),i.rectArea[g]=O,g++}else if(x.isPointLight){let O=e.get(x);if(O.color.copy(x.color).multiplyScalar(x.intensity),O.distance=x.distance,O.decay=x.decay,x.castShadow){let $=x.shadow,H=t.get(x);H.shadowIntensity=$.intensity,H.shadowBias=$.bias,H.shadowNormalBias=$.normalBias,H.shadowRadius=$.radius,H.shadowMapSize=$.mapSize,H.shadowCameraNear=$.camera.near,H.shadowCameraFar=$.camera.far,i.pointShadow[m]=H,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=x.shadow.matrix,S++}i.point[m]=O,m++}else if(x.isHemisphereLight){let O=e.get(x);O.skyColor.copy(x.color).multiplyScalar(E),O.groundColor.copy(x.groundColor).multiplyScalar(E),i.hemi[p]=O,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let b=i.hash;(b.directionalLength!==d||b.pointLength!==m||b.spotLength!==v||b.rectAreaLength!==g||b.hemiLength!==p||b.numDirectionalShadows!==w||b.numPointShadows!==S||b.numSpotShadows!==_||b.numSpotMaps!==U||b.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+U-I,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=L,b.directionalLength=d,b.pointLength=m,b.spotLength=v,b.rectAreaLength=g,b.hemiLength=p,b.numDirectionalShadows=w,b.numPointShadows=S,b.numSpotShadows=_,b.numSpotMaps=U,b.numLightProbes=L,i.version=zM++)}function c(l,h){let u=0,f=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let S=l[p];if(S.isDirectionalLight){let _=i.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),u++}else if(S.isSpotLight){let _=i.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let _=i.rectArea[m];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){let _=i.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let _=i.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(g),v++}}}return{setup:o,setupView:c,state:i}}function mm(n){let e=new kM(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function VM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new mm(n),e.set(s,[o])):r>=a.length?(o=new mm(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Gu=class extends Fn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Dx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wu=class extends Fn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},HM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GM=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function WM(n,e,t){let i=new go,s=new se,r=new se,a=new tt,o=new Gu({depthPacking:Nx}),c=new Wu,l={},h=t.maxTextureSize,u={[Mi]:Tn,[Tn]:Mi,[ui]:ui},f=new cn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:HM,fragmentShader:GM}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new $t;m.setAttribute("position",new St(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Et(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Bm;let p=this.type;this.render=function(I,L,b){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let M=n.getRenderTarget(),y=n.getActiveCubeFace(),x=n.getActiveMipmapLevel(),C=n.state;C.setBlending(As),C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let E=p!==Gi&&this.type===Gi,N=p===Gi&&this.type!==Gi;for(let F=0,O=I.length;F<O;F++){let $=I[F],H=$.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let le=H.getFrameExtents();if(s.multiply(le),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/le.x),s.x=r.x*le.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/le.y),s.y=r.y*le.y,H.mapSize.y=r.y)),H.map===null||E===!0||N===!0){let we=this.type!==Gi?{minFilter:It,magFilter:It}:{};H.map!==null&&H.map.dispose(),H.map=new Zn(s.x,s.y,we),H.map.texture.name=$.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let ye=H.getViewportCount();for(let we=0;we<ye;we++){let Ye=H.getViewport(we);a.set(r.x*Ye.x,r.y*Ye.y,r.x*Ye.z,r.y*Ye.w),C.viewport(a),H.updateMatrices($,we),i=H.getFrustum(),_(L,b,H.camera,$,this.type)}H.isPointLightShadow!==!0&&this.type===Gi&&w(H,b),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,y,x)};function w(I,L){let b=e.update(v);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Zn(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(L,null,b,f,v,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(L,null,b,d,v,null)}function S(I,L,b,M){let y=null,x=b.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(x!==void 0)y=x;else if(y=b.isPointLight===!0?c:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let C=y.uuid,E=L.uuid,N=l[C];N===void 0&&(N={},l[C]=N);let F=N[E];F===void 0&&(F=y.clone(),N[E]=F,L.addEventListener("dispose",U)),y=F}if(y.visible=L.visible,y.wireframe=L.wireframe,M===Gi?y.side=L.shadowSide!==null?L.shadowSide:L.side:y.side=L.shadowSide!==null?L.shadowSide:u[L.side],y.alphaMap=L.alphaMap,y.alphaTest=L.alphaTest,y.map=L.map,y.clipShadows=L.clipShadows,y.clippingPlanes=L.clippingPlanes,y.clipIntersection=L.clipIntersection,y.displacementMap=L.displacementMap,y.displacementScale=L.displacementScale,y.displacementBias=L.displacementBias,y.wireframeLinewidth=L.wireframeLinewidth,y.linewidth=L.linewidth,b.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let C=n.properties.get(y);C.light=b}return y}function _(I,L,b,M,y){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&y===Gi)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,I.matrixWorld);let E=e.update(I),N=I.material;if(Array.isArray(N)){let F=E.groups;for(let O=0,$=F.length;O<$;O++){let H=F[O],le=N[H.materialIndex];if(le&&le.visible){let ye=S(I,le,M,y);I.onBeforeShadow(n,I,L,b,E,ye,H),n.renderBufferDirect(b,null,E,ye,I,H),I.onAfterShadow(n,I,L,b,E,ye,H)}}}else if(N.visible){let F=S(I,N,M,y);I.onBeforeShadow(n,I,L,b,E,F,null),n.renderBufferDirect(b,null,E,F,I,null),I.onAfterShadow(n,I,L,b,E,F,null)}}let C=I.children;for(let E=0,N=C.length;E<N;E++)_(C[E],L,b,M,y)}function U(I){I.target.removeEventListener("dispose",U);for(let b in l){let M=l[b],y=I.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var qM={[Zh]:Jh,[Kh]:tu,[Qh]:nu,[ta]:eu,[Jh]:Zh,[tu]:Kh,[nu]:Qh,[eu]:ta};function XM(n,e){function t(){let z=!1,me=new tt,Y=null,K=new tt(0,0,0,0);return{setMask:function(ve){Y!==ve&&!z&&(n.colorMask(ve,ve,ve,ve),Y=ve)},setLocked:function(ve){z=ve},setClear:function(ve,ge,$e,zt,gn){gn===!0&&(ve*=zt,ge*=zt,$e*=zt),me.set(ve,ge,$e,zt),K.equals(me)===!1&&(n.clearColor(ve,ge,$e,zt),K.copy(me))},reset:function(){z=!1,Y=null,K.set(-1,0,0,0)}}}function i(){let z=!1,me=!1,Y=null,K=null,ve=null;return{setReversed:function(ge){if(me!==ge){let $e=e.get("EXT_clip_control");me?$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.ZERO_TO_ONE_EXT):$e.clipControlEXT($e.LOWER_LEFT_EXT,$e.NEGATIVE_ONE_TO_ONE_EXT);let zt=ve;ve=null,this.setClear(zt)}me=ge},getReversed:function(){return me},setTest:function(ge){ge?he(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(ge){Y!==ge&&!z&&(n.depthMask(ge),Y=ge)},setFunc:function(ge){if(me&&(ge=qM[ge]),K!==ge){switch(ge){case Zh:n.depthFunc(n.NEVER);break;case Jh:n.depthFunc(n.ALWAYS);break;case Kh:n.depthFunc(n.LESS);break;case ta:n.depthFunc(n.LEQUAL);break;case Qh:n.depthFunc(n.EQUAL);break;case eu:n.depthFunc(n.GEQUAL);break;case tu:n.depthFunc(n.GREATER);break;case nu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=ge}},setLocked:function(ge){z=ge},setClear:function(ge){ve!==ge&&(me&&(ge=1-ge),n.clearDepth(ge),ve=ge)},reset:function(){z=!1,Y=null,K=null,ve=null,me=!1}}}function s(){let z=!1,me=null,Y=null,K=null,ve=null,ge=null,$e=null,zt=null,gn=null;return{setTest:function(vt){z||(vt?he(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(vt){me!==vt&&!z&&(n.stencilMask(vt),me=vt)},setFunc:function(vt,ai,Ui){(Y!==vt||K!==ai||ve!==Ui)&&(n.stencilFunc(vt,ai,Ui),Y=vt,K=ai,ve=Ui)},setOp:function(vt,ai,Ui){(ge!==vt||$e!==ai||zt!==Ui)&&(n.stencilOp(vt,ai,Ui),ge=vt,$e=ai,zt=Ui)},setLocked:function(vt){z=vt},setClear:function(vt){gn!==vt&&(n.clearStencil(vt),gn=vt)},reset:function(){z=!1,me=null,Y=null,K=null,ve=null,ge=null,$e=null,zt=null,gn=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,w=null,S=null,_=null,U=null,I=null,L=new He(0,0,0),b=0,M=!1,y=null,x=null,C=null,E=null,N=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,$=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(H)[1]),O=$>=1):H.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),O=$>=2);let le=null,ye={},we=n.getParameter(n.SCISSOR_BOX),Ye=n.getParameter(n.VIEWPORT),dt=new tt().fromArray(we),J=new tt().fromArray(Ye);function oe(z,me,Y,K){let ve=new Uint8Array(4),ge=n.createTexture();n.bindTexture(z,ge),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $e=0;$e<Y;$e++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(me,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(me+$e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ge}let Ee={};Ee[n.TEXTURE_2D]=oe(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=oe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=oe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=oe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(ta),ie(!1),be(_p),he(n.CULL_FACE),P(As);function he(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function Ne(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function qe(z,me){return u[z]!==me?(n.bindFramebuffer(z,me),u[z]=me,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=me),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=me),!0):!1}function Be(z,me){let Y=d,K=!1;if(z){Y=f.get(me),Y===void 0&&(Y=[],f.set(me,Y));let ve=z.textures;if(Y.length!==ve.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let ge=0,$e=ve.length;ge<$e;ge++)Y[ge]=n.COLOR_ATTACHMENT0+ge;Y.length=ve.length,K=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,K=!0);K&&n.drawBuffers(Y)}function ot(z){return m!==z?(n.useProgram(z),m=z,!0):!1}let Q={[er]:n.FUNC_ADD,[ix]:n.FUNC_SUBTRACT,[sx]:n.FUNC_REVERSE_SUBTRACT};Q[rx]=n.MIN,Q[ax]=n.MAX;let ae={[ox]:n.ZERO,[yf]:n.ONE,[cx]:n.SRC_COLOR,[jh]:n.SRC_ALPHA,[px]:n.SRC_ALPHA_SATURATE,[fx]:n.DST_COLOR,[hx]:n.DST_ALPHA,[lx]:n.ONE_MINUS_SRC_COLOR,[uo]:n.ONE_MINUS_SRC_ALPHA,[dx]:n.ONE_MINUS_DST_COLOR,[ux]:n.ONE_MINUS_DST_ALPHA,[mx]:n.CONSTANT_COLOR,[gx]:n.ONE_MINUS_CONSTANT_COLOR,[xx]:n.CONSTANT_ALPHA,[vx]:n.ONE_MINUS_CONSTANT_ALPHA};function P(z,me,Y,K,ve,ge,$e,zt,gn,vt){if(z===As){v===!0&&(Ne(n.BLEND),v=!1);return}if(v===!1&&(he(n.BLEND),v=!0),z!==vf){if(z!==g||vt!==M){if((p!==er||_!==er)&&(n.blendEquation(n.FUNC_ADD),p=er,_=er),vt)switch(z){case Jr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mp:n.blendFunc(n.ONE,n.ONE);break;case bp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case Jr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Mp:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case bp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Sp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,S=null,U=null,I=null,L.set(0,0,0),b=0,g=z,M=vt}return}ve=ve||me,ge=ge||Y,$e=$e||K,(me!==p||ve!==_)&&(n.blendEquationSeparate(Q[me],Q[ve]),p=me,_=ve),(Y!==w||K!==S||ge!==U||$e!==I)&&(n.blendFuncSeparate(ae[Y],ae[K],ae[ge],ae[$e]),w=Y,S=K,U=ge,I=$e),(zt.equals(L)===!1||gn!==b)&&(n.blendColor(zt.r,zt.g,zt.b,gn),L.copy(zt),b=gn),g=z,M=!1}function Le(z,me){z.side===ui?Ne(n.CULL_FACE):he(n.CULL_FACE);let Y=z.side===Tn;me&&(Y=!Y),ie(Y),z.blending===Jr&&z.transparent===!1?P(As):P(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let K=z.stencilWrite;o.setTest(K),K&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Oe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function ie(z){y!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),y=z)}function be(z){z!==ex?(he(n.CULL_FACE),z!==x&&(z===_p?n.cullFace(n.BACK):z===tx?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),x=z}function fe(z){z!==C&&(O&&n.lineWidth(z),C=z)}function Oe(z,me,Y){z?(he(n.POLYGON_OFFSET_FILL),(E!==me||N!==Y)&&(n.polygonOffset(me,Y),E=me,N=Y)):Ne(n.POLYGON_OFFSET_FILL)}function _e(z){z?he(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function R(z){z===void 0&&(z=n.TEXTURE0+F-1),le!==z&&(n.activeTexture(z),le=z)}function A(z,me,Y){Y===void 0&&(le===null?Y=n.TEXTURE0+F-1:Y=le);let K=ye[Y];K===void 0&&(K={type:void 0,texture:void 0},ye[Y]=K),(K.type!==z||K.texture!==me)&&(le!==Y&&(n.activeTexture(Y),le=Y),n.bindTexture(z,me||Ee[z]),K.type=z,K.texture=me)}function V(){let z=ye[le];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ee(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function pe(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function st(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ge(z){dt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),dt.copy(z))}function Ae(z){J.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),J.copy(z))}function at(z,me){let Y=l.get(me);Y===void 0&&(Y=new WeakMap,l.set(me,Y));let K=Y.get(z);K===void 0&&(K=n.getUniformBlockIndex(me,z.name),Y.set(z,K))}function Je(z,me){let K=l.get(me).get(z);c.get(me)!==K&&(n.uniformBlockBinding(me,K,z.__bindingPointIndex),c.set(me,K))}function wt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},le=null,ye={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,w=null,S=null,_=null,U=null,I=null,L=new He(0,0,0),b=0,M=!1,y=null,x=null,C=null,E=null,N=null,dt.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ne,bindFramebuffer:qe,drawBuffers:Be,useProgram:ot,setBlending:P,setMaterial:Le,setFlipSided:ie,setCullFace:be,setLineWidth:fe,setPolygonOffset:Oe,setScissorTest:_e,activeTexture:R,bindTexture:A,unbindTexture:V,compressedTexImage2D:j,compressedTexImage3D:ee,texImage2D:Se,texImage3D:Fe,updateUBOMapping:at,uniformBlockBinding:Je,texStorage2D:st,texStorage3D:re,texSubImage2D:Z,texSubImage3D:Ce,compressedTexSubImage2D:pe,compressedTexSubImage3D:Me,scissor:Ge,viewport:Ae,reset:wt}}function gm(n,e,t,i){let s=YM(i);switch(t){case qm:return n*e;case Ym:return n*e;case $m:return n*e*2;case Af:return n*e/s.components*s.byteLength;case wf:return n*e/s.components*s.byteLength;case jm:return n*e*2/s.components*s.byteLength;case Tf:return n*e*2/s.components*s.byteLength;case Xm:return n*e*3/s.components*s.byteLength;case $n:return n*e*4/s.components*s.byteLength;case Ef:return n*e*4/s.components*s.byteLength;case Oc:case Fc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case zc:case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case au:case cu:return Math.max(n,16)*Math.max(e,8)/4;case ru:case ou:return Math.max(n,8)*Math.max(e,8)/2;case lu:case hu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case uu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case du:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case pu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case mu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case gu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case vu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case yu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case _u:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Mu:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case bu:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Su:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Au:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case wu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case kc:case Tu:case Eu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Zm:case Cu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ru:case Iu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function YM(n){switch(n){case ji:case Hm:return{byteLength:1,components:1};case po:case Gm:case Io:return{byteLength:2,components:1};case bf:case Sf:return{byteLength:2,components:4};case Zi:case Mf:case di:return{byteLength:4,components:1};case Wm:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function $M(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new se,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,A){return d?new OffscreenCanvas(R,A):mo("canvas")}function v(R,A,V){let j=1,ee=_e(R);if((ee.width>V||ee.height>V)&&(j=V/Math.max(ee.width,ee.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(j*ee.width),Ce=Math.floor(j*ee.height);u===void 0&&(u=m(Z,Ce));let pe=A?m(Z,Ce):u;return pe.width=Z,pe.height=Ce,pe.getContext("2d").drawImage(R,0,0,Z,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ee.width+"x"+ee.height+") to ("+Z+"x"+Ce+")."),pe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ee.width+"x"+ee.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,A,V,j,ee=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=A;if(A===n.RED&&(V===n.FLOAT&&(Z=n.R32F),V===n.HALF_FLOAT&&(Z=n.R16F),V===n.UNSIGNED_BYTE&&(Z=n.R8)),A===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.R8UI),V===n.UNSIGNED_SHORT&&(Z=n.R16UI),V===n.UNSIGNED_INT&&(Z=n.R32UI),V===n.BYTE&&(Z=n.R8I),V===n.SHORT&&(Z=n.R16I),V===n.INT&&(Z=n.R32I)),A===n.RG&&(V===n.FLOAT&&(Z=n.RG32F),V===n.HALF_FLOAT&&(Z=n.RG16F),V===n.UNSIGNED_BYTE&&(Z=n.RG8)),A===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RG8UI),V===n.UNSIGNED_SHORT&&(Z=n.RG16UI),V===n.UNSIGNED_INT&&(Z=n.RG32UI),V===n.BYTE&&(Z=n.RG8I),V===n.SHORT&&(Z=n.RG16I),V===n.INT&&(Z=n.RG32I)),A===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),V===n.UNSIGNED_INT&&(Z=n.RGB32UI),V===n.BYTE&&(Z=n.RGB8I),V===n.SHORT&&(Z=n.RGB16I),V===n.INT&&(Z=n.RGB32I)),A===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),V===n.UNSIGNED_INT&&(Z=n.RGBA32UI),V===n.BYTE&&(Z=n.RGBA8I),V===n.SHORT&&(Z=n.RGBA16I),V===n.INT&&(Z=n.RGBA32I)),A===n.RGB&&V===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),A===n.RGBA){let Ce=ee?bl:rt.getTransfer(j);V===n.FLOAT&&(Z=n.RGBA32F),V===n.HALF_FLOAT&&(Z=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Z=Ce===_t?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function _(R,A){let V;return R?A===null||A===Zi||A===sa?V=n.DEPTH24_STENCIL8:A===di?V=n.DEPTH32F_STENCIL8:A===po&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Zi||A===sa?V=n.DEPTH_COMPONENT24:A===di?V=n.DEPTH_COMPONENT32F:A===po&&(V=n.DEPTH_COMPONENT16),V}function U(R,A){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==It&&R.minFilter!==Yt?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function I(R){let A=R.target;A.removeEventListener("dispose",I),b(A),A.isVideoTexture&&h.delete(A)}function L(R){let A=R.target;A.removeEventListener("dispose",L),y(A)}function b(R){let A=i.get(R);if(A.__webglInit===void 0)return;let V=R.source,j=f.get(V);if(j){let ee=j[A.__cacheKey];ee.usedTimes--,ee.usedTimes===0&&M(R),Object.keys(j).length===0&&f.delete(V)}i.remove(R)}function M(R){let A=i.get(R);n.deleteTexture(A.__webglTexture);let V=R.source,j=f.get(V);delete j[A.__cacheKey],a.memory.textures--}function y(R){let A=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let ee=0;ee<A.__webglFramebuffer[j].length;ee++)n.deleteFramebuffer(A.__webglFramebuffer[j][ee]);else n.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)n.deleteFramebuffer(A.__webglFramebuffer[j]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let V=R.textures;for(let j=0,ee=V.length;j<ee;j++){let Z=i.get(V[j]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(V[j])}i.remove(R)}let x=0;function C(){x=0}function E(){let R=x;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),x+=1,R}function N(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function F(R,A){let V=i.get(R);if(R.isVideoTexture&&fe(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(V,R,A);return}}t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+A)}function O(R,A){let V=i.get(R);if(R.version>0&&V.__version!==R.version){J(V,R,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+A)}function $(R,A){let V=i.get(R);if(R.version>0&&V.__version!==R.version){J(V,R,A);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+A)}function H(R,A){let V=i.get(R);if(R.version>0&&V.__version!==R.version){oe(V,R,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+A)}let le={[$i]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[fo]:n.MIRRORED_REPEAT},ye={[It]:n.NEAREST,[_f]:n.NEAREST_MIPMAP_NEAREST,[Xr]:n.NEAREST_MIPMAP_LINEAR,[Yt]:n.LINEAR,[so]:n.LINEAR_MIPMAP_NEAREST,[Yn]:n.LINEAR_MIPMAP_LINEAR},we={[Ox]:n.NEVER,[Hx]:n.ALWAYS,[Fx]:n.LESS,[Qm]:n.LEQUAL,[zx]:n.EQUAL,[Vx]:n.GEQUAL,[Bx]:n.GREATER,[kx]:n.NOTEQUAL};function Ye(R,A){if(A.type===di&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Yt||A.magFilter===so||A.magFilter===Xr||A.magFilter===Yn||A.minFilter===Yt||A.minFilter===so||A.minFilter===Xr||A.minFilter===Yn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,le[A.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,le[A.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,le[A.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,ye[A.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,ye[A.minFilter]),A.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,we[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===It||A.minFilter!==Xr&&A.minFilter!==Yn||A.type===di&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function dt(R,A){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",I));let j=A.source,ee=f.get(j);ee===void 0&&(ee={},f.set(j,ee));let Z=N(A);if(Z!==R.__cacheKey){ee[Z]===void 0&&(ee[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),ee[Z].usedTimes++;let Ce=ee[R.__cacheKey];Ce!==void 0&&(ee[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&M(A)),R.__cacheKey=Z,R.__webglTexture=ee[Z].texture}return V}function J(R,A,V){let j=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=n.TEXTURE_3D);let ee=dt(R,A),Z=A.source;t.bindTexture(j,R.__webglTexture,n.TEXTURE0+V);let Ce=i.get(Z);if(Z.version!==Ce.__version||ee===!0){t.activeTexture(n.TEXTURE0+V);let pe=rt.getPrimaries(rt.workingColorSpace),Me=A.colorSpace===dn?null:rt.getPrimaries(A.colorSpace),st=A.colorSpace===dn||pe===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let re=v(A.image,!1,s.maxTextureSize);re=Oe(A,re);let Se=r.convert(A.format,A.colorSpace),Fe=r.convert(A.type),Ge=S(A.internalFormat,Se,Fe,A.colorSpace,A.isVideoTexture);Ye(j,A);let Ae,at=A.mipmaps,Je=A.isVideoTexture!==!0,wt=Ce.__version===void 0||ee===!0,z=Z.dataReady,me=U(A,re);if(A.isDepthTexture)Ge=_(A.format===ra,A.type),wt&&(Je?t.texStorage2D(n.TEXTURE_2D,1,Ge,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Ge,re.width,re.height,0,Se,Fe,null));else if(A.isDataTexture)if(at.length>0){Je&&wt&&t.texStorage2D(n.TEXTURE_2D,me,Ge,at[0].width,at[0].height);for(let Y=0,K=at.length;Y<K;Y++)Ae=at[Y],Je?z&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Ae.width,Ae.height,Se,Fe,Ae.data):t.texImage2D(n.TEXTURE_2D,Y,Ge,Ae.width,Ae.height,0,Se,Fe,Ae.data);A.generateMipmaps=!1}else Je?(wt&&t.texStorage2D(n.TEXTURE_2D,me,Ge,re.width,re.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,Se,Fe,re.data)):t.texImage2D(n.TEXTURE_2D,0,Ge,re.width,re.height,0,Se,Fe,re.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Je&&wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Ge,at[0].width,at[0].height,re.depth);for(let Y=0,K=at.length;Y<K;Y++)if(Ae=at[Y],A.format!==$n)if(Se!==null)if(Je){if(z)if(A.layerUpdates.size>0){let ve=gm(Ae.width,Ae.height,A.format,A.type);for(let ge of A.layerUpdates){let $e=Ae.data.subarray(ge*ve/Ae.data.BYTES_PER_ELEMENT,(ge+1)*ve/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,ge,Ae.width,Ae.height,1,Se,$e)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Ae.width,Ae.height,re.depth,Se,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Ge,Ae.width,Ae.height,re.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Je?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,Ae.width,Ae.height,re.depth,Se,Fe,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Y,Ge,Ae.width,Ae.height,re.depth,0,Se,Fe,Ae.data)}else{Je&&wt&&t.texStorage2D(n.TEXTURE_2D,me,Ge,at[0].width,at[0].height);for(let Y=0,K=at.length;Y<K;Y++)Ae=at[Y],A.format!==$n?Se!==null?Je?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,Ae.width,Ae.height,Se,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,Y,Ge,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Je?z&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Ae.width,Ae.height,Se,Fe,Ae.data):t.texImage2D(n.TEXTURE_2D,Y,Ge,Ae.width,Ae.height,0,Se,Fe,Ae.data)}else if(A.isDataArrayTexture)if(Je){if(wt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,me,Ge,re.width,re.height,re.depth),z)if(A.layerUpdates.size>0){let Y=gm(re.width,re.height,A.format,A.type);for(let K of A.layerUpdates){let ve=re.data.subarray(K*Y/re.data.BYTES_PER_ELEMENT,(K+1)*Y/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,re.width,re.height,1,Se,Fe,ve)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,Se,Fe,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ge,re.width,re.height,re.depth,0,Se,Fe,re.data);else if(A.isData3DTexture)Je?(wt&&t.texStorage3D(n.TEXTURE_3D,me,Ge,re.width,re.height,re.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,Se,Fe,re.data)):t.texImage3D(n.TEXTURE_3D,0,Ge,re.width,re.height,re.depth,0,Se,Fe,re.data);else if(A.isFramebufferTexture){if(wt)if(Je)t.texStorage2D(n.TEXTURE_2D,me,Ge,re.width,re.height);else{let Y=re.width,K=re.height;for(let ve=0;ve<me;ve++)t.texImage2D(n.TEXTURE_2D,ve,Ge,Y,K,0,Se,Fe,null),Y>>=1,K>>=1}}else if(at.length>0){if(Je&&wt){let Y=_e(at[0]);t.texStorage2D(n.TEXTURE_2D,me,Ge,Y.width,Y.height)}for(let Y=0,K=at.length;Y<K;Y++)Ae=at[Y],Je?z&&t.texSubImage2D(n.TEXTURE_2D,Y,0,0,Se,Fe,Ae):t.texImage2D(n.TEXTURE_2D,Y,Ge,Se,Fe,Ae);A.generateMipmaps=!1}else if(Je){if(wt){let Y=_e(re);t.texStorage2D(n.TEXTURE_2D,me,Ge,Y.width,Y.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Fe,re)}else t.texImage2D(n.TEXTURE_2D,0,Ge,Se,Fe,re);g(A)&&p(j),Ce.__version=Z.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function oe(R,A,V){if(A.image.length!==6)return;let j=dt(R,A),ee=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let Z=i.get(ee);if(ee.version!==Z.__version||j===!0){t.activeTexture(n.TEXTURE0+V);let Ce=rt.getPrimaries(rt.workingColorSpace),pe=A.colorSpace===dn?null:rt.getPrimaries(A.colorSpace),Me=A.colorSpace===dn||Ce===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let st=A.isCompressedTexture||A.image[0].isCompressedTexture,re=A.image[0]&&A.image[0].isDataTexture,Se=[];for(let K=0;K<6;K++)!st&&!re?Se[K]=v(A.image[K],!0,s.maxCubemapSize):Se[K]=re?A.image[K].image:A.image[K],Se[K]=Oe(A,Se[K]);let Fe=Se[0],Ge=r.convert(A.format,A.colorSpace),Ae=r.convert(A.type),at=S(A.internalFormat,Ge,Ae,A.colorSpace),Je=A.isVideoTexture!==!0,wt=Z.__version===void 0||j===!0,z=ee.dataReady,me=U(A,Fe);Ye(n.TEXTURE_CUBE_MAP,A);let Y;if(st){Je&&wt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,me,at,Fe.width,Fe.height);for(let K=0;K<6;K++){Y=Se[K].mipmaps;for(let ve=0;ve<Y.length;ve++){let ge=Y[ve];A.format!==$n?Ge!==null?Je?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,0,0,ge.width,ge.height,Ge,ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,at,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,0,0,ge.width,ge.height,Ge,Ae,ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve,at,ge.width,ge.height,0,Ge,Ae,ge.data)}}}else{if(Y=A.mipmaps,Je&&wt){Y.length>0&&me++;let K=_e(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,me,at,K.width,K.height)}for(let K=0;K<6;K++)if(re){Je?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Se[K].width,Se[K].height,Ge,Ae,Se[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,at,Se[K].width,Se[K].height,0,Ge,Ae,Se[K].data);for(let ve=0;ve<Y.length;ve++){let $e=Y[ve].image[K].image;Je?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,0,0,$e.width,$e.height,Ge,Ae,$e.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,at,$e.width,$e.height,0,Ge,Ae,$e.data)}}else{Je?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ge,Ae,Se[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,at,Ge,Ae,Se[K]);for(let ve=0;ve<Y.length;ve++){let ge=Y[ve];Je?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,0,0,Ge,Ae,ge.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ve+1,at,Ge,Ae,ge.image[K])}}}g(A)&&p(n.TEXTURE_CUBE_MAP),Z.__version=ee.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Ee(R,A,V,j,ee,Z){let Ce=r.convert(V.format,V.colorSpace),pe=r.convert(V.type),Me=S(V.internalFormat,Ce,pe,V.colorSpace),st=i.get(A),re=i.get(V);if(re.__renderTarget=A,!st.__hasExternalTextures){let Se=Math.max(1,A.width>>Z),Fe=Math.max(1,A.height>>Z);ee===n.TEXTURE_3D||ee===n.TEXTURE_2D_ARRAY?t.texImage3D(ee,Z,Me,Se,Fe,A.depth,0,Ce,pe,null):t.texImage2D(ee,Z,Me,Se,Fe,0,Ce,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),be(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,ee,re.__webglTexture,0,ie(A)):(ee===n.TEXTURE_2D||ee>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ee<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,ee,re.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(R,A,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),A.depthBuffer){let j=A.depthTexture,ee=j&&j.isDepthTexture?j.type:null,Z=_(A.stencilBuffer,ee),Ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=ie(A);be(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,Z,A.width,A.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,Z,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Z,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,R)}else{let j=A.textures;for(let ee=0;ee<j.length;ee++){let Z=j[ee],Ce=r.convert(Z.format,Z.colorSpace),pe=r.convert(Z.type),Me=S(Z.internalFormat,Ce,pe,Z.colorSpace),st=ie(A);V&&be(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,st,Me,A.width,A.height):be(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,Me,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Me,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);let ee=j.__webglTexture,Z=ie(A);if(A.depthTexture.format===Kr)be(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ee,0);else if(A.depthTexture.format===ra)be(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ee,0);else throw new Error("Unknown depthTexture format")}function qe(R){let A=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){let ee=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",ee)};j.addEventListener("dispose",ee),A.__depthDisposeCallback=ee}A.__boundDepthTexture=j}if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");Ne(A.__webglFramebuffer,R)}else if(V){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=n.createRenderbuffer(),he(A.__webglDepthbuffer[j],R,!1);else{let ee=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ee,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),he(A.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ee=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ee),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ee)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(R,A,V){let j=i.get(R);A!==void 0&&Ee(j.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&qe(R)}function ot(R){let A=R.texture,V=i.get(R),j=i.get(A);R.addEventListener("dispose",L);let ee=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Ce=ee.length>1;if(Ce||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=A.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer[pe]=[];for(let Me=0;Me<A.mipmaps.length;Me++)V.__webglFramebuffer[pe][Me]=n.createFramebuffer()}else V.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){V.__webglFramebuffer=[];for(let pe=0;pe<A.mipmaps.length;pe++)V.__webglFramebuffer[pe]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let pe=0,Me=ee.length;pe<Me;pe++){let st=i.get(ee[pe]);st.__webglTexture===void 0&&(st.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&be(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let pe=0;pe<ee.length;pe++){let Me=ee[pe];V.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[pe]);let st=r.convert(Me.format,Me.colorSpace),re=r.convert(Me.type),Se=S(Me.internalFormat,st,re,Me.colorSpace,R.isXRRenderTarget===!0),Fe=ie(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,Se,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,V.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),he(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Ye(n.TEXTURE_CUBE_MAP,A);for(let pe=0;pe<6;pe++)if(A.mipmaps&&A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)Ee(V.__webglFramebuffer[pe][Me],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Me);else Ee(V.__webglFramebuffer[pe],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let pe=0,Me=ee.length;pe<Me;pe++){let st=ee[pe],re=i.get(st);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Ye(n.TEXTURE_2D,st),Ee(V.__webglFramebuffer,R,st,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,0),g(st)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,j.__webglTexture),Ye(pe,A),A.mipmaps&&A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)Ee(V.__webglFramebuffer[Me],R,A,n.COLOR_ATTACHMENT0,pe,Me);else Ee(V.__webglFramebuffer,R,A,n.COLOR_ATTACHMENT0,pe,0);g(A)&&p(pe),t.unbindTexture()}R.depthBuffer&&qe(R)}function Q(R){let A=R.textures;for(let V=0,j=A.length;V<j;V++){let ee=A[V];if(g(ee)){let Z=w(R),Ce=i.get(ee).__webglTexture;t.bindTexture(Z,Ce),p(Z),t.unbindTexture()}}}let ae=[],P=[];function Le(R){if(R.samples>0){if(be(R)===!1){let A=R.textures,V=R.width,j=R.height,ee=n.COLOR_BUFFER_BIT,Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(R),pe=A.length>1;if(pe)for(let Me=0;Me<A.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Me=0;Me<A.length;Me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ee|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ee|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let st=i.get(A[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,st,0)}n.blitFramebuffer(0,0,V,j,0,0,V,j,ee,n.NEAREST),c===!0&&(ae.length=0,P.length=0,ae.push(n.COLOR_ATTACHMENT0+Me),R.depthBuffer&&R.resolveDepthBuffer===!1&&(ae.push(Z),P.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,P)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ae))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Me=0;Me<A.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let st=i.get(A[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,st,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let A=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function ie(R){return Math.min(s.maxSamples,R.samples)}function be(R){let A=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function fe(R){let A=a.render.frame;h.get(R)!==A&&(h.set(R,A),R.update())}function Oe(R,A){let V=R.colorSpace,j=R.format,ee=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==ln&&V!==dn&&(rt.getTransfer(V)===_t?(j!==$n||ee!==ji)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),A}function _e(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=E,this.resetTextureUnits=C,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=$,this.setTextureCube=H,this.rebindTextures=Be,this.setupRenderTarget=ot,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=be}function jM(n,e){function t(i,s=dn){let r,a=rt.getTransfer(s);if(i===ji)return n.UNSIGNED_BYTE;if(i===bf)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Sf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Wm)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Hm)return n.BYTE;if(i===Gm)return n.SHORT;if(i===po)return n.UNSIGNED_SHORT;if(i===Mf)return n.INT;if(i===Zi)return n.UNSIGNED_INT;if(i===di)return n.FLOAT;if(i===Io)return n.HALF_FLOAT;if(i===qm)return n.ALPHA;if(i===Xm)return n.RGB;if(i===$n)return n.RGBA;if(i===Ym)return n.LUMINANCE;if(i===$m)return n.LUMINANCE_ALPHA;if(i===Kr)return n.DEPTH_COMPONENT;if(i===ra)return n.DEPTH_STENCIL;if(i===Af)return n.RED;if(i===wf)return n.RED_INTEGER;if(i===jm)return n.RG;if(i===Tf)return n.RG_INTEGER;if(i===Ef)return n.RGBA_INTEGER;if(i===Oc||i===Fc||i===zc||i===Bc)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Bc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Fc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===zc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Bc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ru||i===au||i===ou||i===cu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ru)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===au)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ou)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===cu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===lu||i===hu||i===uu)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===lu||i===hu)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===uu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===fu||i===du||i===pu||i===mu||i===gu||i===xu||i===vu||i===yu||i===_u||i===Mu||i===bu||i===Su||i===Au||i===wu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===fu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===du)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===pu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===mu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===gu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===vu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===yu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===_u)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===bu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Su)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Au)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===wu)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kc||i===Tu||i===Eu)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===kc)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Tu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Eu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Zm||i===Cu||i===Ru||i===Iu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===kc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Cu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ru)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Iu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===sa?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var qu=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Jt=class extends Bt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ZM={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Jt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Jt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Jt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,i),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ZM)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Jt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},JM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,KM=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Kt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new cn({vertexShader:JM,fragmentShader:KM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new Ts(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yu=class extends Ji{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,v=new Xu,g=t.getContextAttributes(),p=null,w=null,S=[],_=[],U=new se,I=null,L=new fn;L.viewport=new tt;let b=new fn;b.viewport=new tt;let M=[L,b],y=new qu,x=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let oe=S[J];return oe===void 0&&(oe=new oo,S[J]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(J){let oe=S[J];return oe===void 0&&(oe=new oo,S[J]=oe),oe.getGripSpace()},this.getHand=function(J){let oe=S[J];return oe===void 0&&(oe=new oo,S[J]=oe),oe.getHandSpace()};function E(J){let oe=_.indexOf(J.inputSource);if(oe===-1)return;let Ee=S[oe];Ee!==void 0&&(Ee.update(J.inputSource,J.frame,l||a),Ee.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){s.removeEventListener("select",E),s.removeEventListener("selectstart",E),s.removeEventListener("selectend",E),s.removeEventListener("squeeze",E),s.removeEventListener("squeezestart",E),s.removeEventListener("squeezeend",E),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",F);for(let J=0;J<S.length;J++){let oe=_[J];oe!==null&&(_[J]=null,S[J].disconnect(oe))}x=null,C=null,v.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,w=null,dt.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",E),s.addEventListener("selectstart",E),s.addEventListener("selectend",E),s.addEventListener("squeeze",E),s.addEventListener("squeezestart",E),s.addEventListener("squeezeend",E),s.addEventListener("end",N),s.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(U),s.renderState.layers===void 0){let oe={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,oe),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Zn(d.framebufferWidth,d.framebufferHeight,{format:$n,type:ji,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let oe=null,Ee=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=g.stencil?ra:Kr,Ee=g.stencil?sa:Zi);let Ne={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Ne),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Zn(f.textureWidth,f.textureHeight,{format:$n,type:ji,depthTexture:new ua(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),dt.setContext(s),dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function F(J){for(let oe=0;oe<J.removed.length;oe++){let Ee=J.removed[oe],he=_.indexOf(Ee);he>=0&&(_[he]=null,S[he].disconnect(Ee))}for(let oe=0;oe<J.added.length;oe++){let Ee=J.added[oe],he=_.indexOf(Ee);if(he===-1){for(let qe=0;qe<S.length;qe++)if(qe>=_.length){_.push(Ee),he=qe;break}else if(_[qe]===null){_[qe]=Ee,he=qe;break}if(he===-1)break}let Ne=S[he];Ne&&Ne.connect(Ee)}}let O=new D,$=new D;function H(J,oe,Ee){O.setFromMatrixPosition(oe.matrixWorld),$.setFromMatrixPosition(Ee.matrixWorld);let he=O.distanceTo($),Ne=oe.projectionMatrix.elements,qe=Ee.projectionMatrix.elements,Be=Ne[14]/(Ne[10]-1),ot=Ne[14]/(Ne[10]+1),Q=(Ne[9]+1)/Ne[5],ae=(Ne[9]-1)/Ne[5],P=(Ne[8]-1)/Ne[0],Le=(qe[8]+1)/qe[0],ie=Be*P,be=Be*Le,fe=he/(-P+Le),Oe=fe*-P;if(oe.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Oe),J.translateZ(fe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ne[10]===-1)J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse);else{let _e=Be+fe,R=ot+fe,A=ie-Oe,V=be+(he-Oe),j=Q*ot/R*_e,ee=ae*ot/R*_e;J.projectionMatrix.makePerspective(A,V,j,ee,_e,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function le(J,oe){oe===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(oe.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let oe=J.near,Ee=J.far;v.texture!==null&&(v.depthNear>0&&(oe=v.depthNear),v.depthFar>0&&(Ee=v.depthFar)),y.near=b.near=L.near=oe,y.far=b.far=L.far=Ee,(x!==y.near||C!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),x=y.near,C=y.far),L.layers.mask=J.layers.mask|2,b.layers.mask=J.layers.mask|4,y.layers.mask=L.layers.mask|b.layers.mask;let he=J.parent,Ne=y.cameras;le(y,he);for(let qe=0;qe<Ne.length;qe++)le(Ne[qe],he);Ne.length===2?H(y,L,b):y.projectionMatrix.copy(L.projectionMatrix),ye(J,y,he)};function ye(J,oe,Ee){Ee===null?J.matrix.copy(oe.matrixWorld):(J.matrix.copy(Ee.matrixWorld),J.matrix.invert(),J.matrix.multiply(oe.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(oe.projectionMatrix),J.projectionMatrixInverse.copy(oe.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=ca*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(y)};let we=null;function Ye(J,oe){if(h=oe.getViewerPose(l||a),m=oe,h!==null){let Ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let he=!1;Ee.length!==y.cameras.length&&(y.cameras.length=0,he=!0);for(let qe=0;qe<Ee.length;qe++){let Be=Ee[qe],ot=null;if(d!==null)ot=d.getViewport(Be);else{let ae=u.getViewSubImage(f,Be);ot=ae.viewport,qe===0&&(e.setRenderTargetTextures(w,ae.colorTexture,f.ignoreDepthValues?void 0:ae.depthStencilTexture),e.setRenderTarget(w))}let Q=M[qe];Q===void 0&&(Q=new fn,Q.layers.enable(qe),Q.viewport=new tt,M[qe]=Q),Q.matrix.fromArray(Be.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Be.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ot.x,ot.y,ot.width,ot.height),qe===0&&(y.matrix.copy(Q.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),he===!0&&y.cameras.push(Q)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let qe=u.getDepthInformation(Ee[0]);qe&&qe.isValid&&qe.texture&&v.init(e,qe,s.renderState)}}for(let Ee=0;Ee<S.length;Ee++){let he=_[Ee],Ne=S[Ee];he!==null&&Ne!==void 0&&Ne.update(he,oe,l||a)}we&&we(J,oe),oe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:oe}),m=null}let dt=new r0;dt.setAnimationLoop(Ye),this.setAnimationLoop=function(J){we=J},this.dispose=function(){}}},Ks=new En,QM=new ke;function eb(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,s0(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,_)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,w,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Tn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Tn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=e.get(p),S=w.envMap,_=w.envMapRotation;S&&(g.envMap.value=S,Ks.copy(_),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),g.envMapRotation.value.setFromMatrix4(QM.makeRotationFromEuler(Ks)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,w,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let w=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function tb(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){let _=S.program;i.uniformBlockBinding(w,_)}function l(w,S){let _=s[w.id];_===void 0&&(m(w),_=h(w),s[w.id]=_,w.addEventListener("dispose",g));let U=S.program;i.updateUBOMapping(w,U);let I=e.render.frame;r[w.id]!==I&&(f(w),r[w.id]=I)}function h(w){let S=u();w.__bindingPointIndex=S;let _=n.createBuffer(),U=w.__size,I=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,U,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let S=s[w.id],_=w.uniforms,U=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let I=0,L=_.length;I<L;I++){let b=Array.isArray(_[I])?_[I]:[_[I]];for(let M=0,y=b.length;M<y;M++){let x=b[M];if(d(x,I,M,U)===!0){let C=x.__offset,E=Array.isArray(x.value)?x.value:[x.value],N=0;for(let F=0;F<E.length;F++){let O=E[F],$=v(O);typeof O=="number"||typeof O=="boolean"?(x.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,C+N,x.__data)):O.isMatrix3?(x.__data[0]=O.elements[0],x.__data[1]=O.elements[1],x.__data[2]=O.elements[2],x.__data[3]=0,x.__data[4]=O.elements[3],x.__data[5]=O.elements[4],x.__data[6]=O.elements[5],x.__data[7]=0,x.__data[8]=O.elements[6],x.__data[9]=O.elements[7],x.__data[10]=O.elements[8],x.__data[11]=0):(O.toArray(x.__data,N),N+=$.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,x.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,S,_,U){let I=w.value,L=S+"_"+_;if(U[L]===void 0)return typeof I=="number"||typeof I=="boolean"?U[L]=I:U[L]=I.clone(),!0;{let b=U[L];if(typeof I=="number"||typeof I=="boolean"){if(b!==I)return U[L]=I,!0}else if(b.equals(I)===!1)return b.copy(I),!0}return!1}function m(w){let S=w.uniforms,_=0,U=16;for(let L=0,b=S.length;L<b;L++){let M=Array.isArray(S[L])?S[L]:[S[L]];for(let y=0,x=M.length;y<x;y++){let C=M[y],E=Array.isArray(C.value)?C.value:[C.value];for(let N=0,F=E.length;N<F;N++){let O=E[N],$=v(O),H=_%U,le=H%$.boundary,ye=H+le;_+=le,ye!==0&&U-ye<$.storage&&(_+=U-ye),C.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=_,_+=$.storage}}}let I=_%U;return I>0&&(_+=U-I),w.__size=_,w.__cache={},this}function v(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function g(w){let S=w.target;S.removeEventListener("dispose",g);let _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var Jc=class{constructor(e={}){let{canvas:t=r1(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=an,this.toneMapping=ws,this.toneMappingExposure=1;let _=this,U=!1,I=0,L=0,b=null,M=-1,y=null,x=new tt,C=new tt,E=null,N=new He(0),F=0,O=t.width,$=t.height,H=1,le=null,ye=null,we=new tt(0,0,O,$),Ye=new tt(0,0,O,$),dt=!1,J=new go,oe=!1,Ee=!1,he=new ke,Ne=new ke,qe=new D,Be=new tt,ot={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function ae(){return b===null?H:1}let P=i;function Le(T,B){return t.getContext(T,B)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ve,!1),t.addEventListener("webglcontextcreationerror",ge,!1),P===null){let B="webgl2";if(P=Le(B,T),P===null)throw Le(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ie,be,fe,Oe,_e,R,A,V,j,ee,Z,Ce,pe,Me,st,re,Se,Fe,Ge,Ae,at,Je,wt,z;function me(){ie=new x_(P),ie.init(),Je=new jM(P,ie),be=new u_(P,ie,e,Je),fe=new XM(P,ie),be.reverseDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),Oe=new __(P),_e=new DM,R=new $M(P,ie,fe,_e,be,Je,Oe),A=new d_(_),V=new g_(_),j=new E1(P),wt=new l_(P,j),ee=new v_(P,j,Oe,wt),Z=new b_(P,ee,j,Oe),Ge=new M_(P,be,R),re=new f_(_e),Ce=new LM(_,A,V,ie,be,wt,re),pe=new eb(_,_e),Me=new UM,st=new VM(ie),Fe=new c_(_,A,V,fe,Z,d,c),Se=new WM(_,Z,be),z=new tb(P,Oe,be,fe),Ae=new h_(P,ie,Oe),at=new y_(P,ie,Oe),Oe.programs=Ce.programs,_.capabilities=be,_.extensions=ie,_.properties=_e,_.renderLists=Me,_.shadowMap=Se,_.state=fe,_.info=Oe}me();let Y=new Yu(_,P);this.xr=Y,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let T=ie.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ie.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(O,$,!1))},this.getSize=function(T){return T.set(O,$)},this.setSize=function(T,B,W=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=T,$=B,t.width=Math.floor(T*H),t.height=Math.floor(B*H),W===!0&&(t.style.width=T+"px",t.style.height=B+"px"),this.setViewport(0,0,T,B)},this.getDrawingBufferSize=function(T){return T.set(O*H,$*H).floor()},this.setDrawingBufferSize=function(T,B,W){O=T,$=B,H=W,t.width=Math.floor(T*W),t.height=Math.floor(B*W),this.setViewport(0,0,T,B)},this.getCurrentViewport=function(T){return T.copy(x)},this.getViewport=function(T){return T.copy(we)},this.setViewport=function(T,B,W,q){T.isVector4?we.set(T.x,T.y,T.z,T.w):we.set(T,B,W,q),fe.viewport(x.copy(we).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Ye)},this.setScissor=function(T,B,W,q){T.isVector4?Ye.set(T.x,T.y,T.z,T.w):Ye.set(T,B,W,q),fe.scissor(C.copy(Ye).multiplyScalar(H).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(T){fe.setScissorTest(dt=T)},this.setOpaqueSort=function(T){le=T},this.setTransparentSort=function(T){ye=T},this.getClearColor=function(T){return T.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(T=!0,B=!0,W=!0){let q=0;if(T){let k=!1;if(b!==null){let ce=b.texture.format;k=ce===Ef||ce===Tf||ce===wf}if(k){let ce=b.texture.type,xe=ce===ji||ce===Zi||ce===po||ce===sa||ce===bf||ce===Sf,Re=Fe.getClearColor(),Ie=Fe.getClearAlpha(),Xe=Re.r,je=Re.g,Pe=Re.b;xe?(m[0]=Xe,m[1]=je,m[2]=Pe,m[3]=Ie,P.clearBufferuiv(P.COLOR,0,m)):(v[0]=Xe,v[1]=je,v[2]=Pe,v[3]=Ie,P.clearBufferiv(P.COLOR,0,v))}else q|=P.COLOR_BUFFER_BIT}B&&(q|=P.DEPTH_BUFFER_BIT),W&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ve,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Me.dispose(),st.dispose(),_e.dispose(),A.dispose(),V.dispose(),Z.dispose(),wt.dispose(),z.dispose(),Ce.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",fp),Y.removeEventListener("sessionend",dp),Xs.stop()};function K(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function ve(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let T=Oe.autoReset,B=Se.enabled,W=Se.autoUpdate,q=Se.needsUpdate,k=Se.type;me(),Oe.autoReset=T,Se.enabled=B,Se.autoUpdate=W,Se.needsUpdate=q,Se.type=k}function ge(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function $e(T){let B=T.target;B.removeEventListener("dispose",$e),zt(B)}function zt(T){gn(T),_e.remove(T)}function gn(T){let B=_e.get(T).programs;B!==void 0&&(B.forEach(function(W){Ce.releaseProgram(W)}),T.isShaderMaterial&&Ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,B,W,q,k,ce){B===null&&(B=ot);let xe=k.isMesh&&k.matrixWorld.determinant()<0,Re=jg(T,B,W,q,k);fe.setMaterial(q,xe);let Ie=W.index,Xe=1;if(q.wireframe===!0){if(Ie=ee.getWireframeAttribute(W),Ie===void 0)return;Xe=2}let je=W.drawRange,Pe=W.attributes.position,lt=je.start*Xe,Tt=(je.start+je.count)*Xe;ce!==null&&(lt=Math.max(lt,ce.start*Xe),Tt=Math.min(Tt,(ce.start+ce.count)*Xe)),Ie!==null?(lt=Math.max(lt,0),Tt=Math.min(Tt,Ie.count)):Pe!=null&&(lt=Math.max(lt,0),Tt=Math.min(Tt,Pe.count));let Ct=Tt-lt;if(Ct<0||Ct===1/0)return;wt.setup(k,q,Re,W,Ie);let wn,pt=Ae;if(Ie!==null&&(wn=j.get(Ie),pt=at,pt.setIndex(wn)),k.isMesh)q.wireframe===!0?(fe.setLineWidth(q.wireframeLinewidth*ae()),pt.setMode(P.LINES)):pt.setMode(P.TRIANGLES);else if(k.isLine){let De=q.linewidth;De===void 0&&(De=1),fe.setLineWidth(De*ae()),k.isLineSegments?pt.setMode(P.LINES):k.isLineLoop?pt.setMode(P.LINE_LOOP):pt.setMode(P.LINE_STRIP)}else k.isPoints?pt.setMode(P.POINTS):k.isSprite&&pt.setMode(P.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)pt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(ie.get("WEBGL_multi_draw"))pt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let De=k._multiDrawStarts,Oi=k._multiDrawCounts,mt=k._multiDrawCount,oi=Ie?j.get(Ie).bytesPerElement:1,Ir=_e.get(q).currentProgram.getUniforms();for(let Dn=0;Dn<mt;Dn++)Ir.setValue(P,"_gl_DrawID",Dn),pt.render(De[Dn]/oi,Oi[Dn])}else if(k.isInstancedMesh)pt.renderInstances(lt,Ct,k.count);else if(W.isInstancedBufferGeometry){let De=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Oi=Math.min(W.instanceCount,De);pt.renderInstances(lt,Ct,Oi)}else pt.render(lt,Ct)};function vt(T,B,W){T.transparent===!0&&T.side===ui&&T.forceSinglePass===!1?(T.side=Tn,T.needsUpdate=!0,rc(T,B,W),T.side=Mi,T.needsUpdate=!0,rc(T,B,W),T.side=ui):rc(T,B,W)}this.compile=function(T,B,W=null){W===null&&(W=T),p=st.get(W),p.init(B),S.push(p),W.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),T!==W&&T.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let q=new Set;return T.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let ce=k.material;if(ce)if(Array.isArray(ce))for(let xe=0;xe<ce.length;xe++){let Re=ce[xe];vt(Re,W,k),q.add(Re)}else vt(ce,W,k),q.add(ce)}),S.pop(),p=null,q},this.compileAsync=function(T,B,W=null){let q=this.compile(T,B,W);return new Promise(k=>{function ce(){if(q.forEach(function(xe){_e.get(xe).currentProgram.isReady()&&q.delete(xe)}),q.size===0){k(T);return}setTimeout(ce,10)}ie.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let ai=null;function Ui(T){ai&&ai(T)}function fp(){Xs.stop()}function dp(){Xs.start()}let Xs=new r0;Xs.setAnimationLoop(Ui),typeof self<"u"&&Xs.setContext(self),this.setAnimationLoop=function(T){ai=T,Y.setAnimationLoop(T),T===null?Xs.stop():Xs.start()},Y.addEventListener("sessionstart",fp),Y.addEventListener("sessionend",dp),this.render=function(T,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(B),B=Y.getCamera()),T.isScene===!0&&T.onBeforeRender(_,T,B,b),p=st.get(T,S.length),p.init(B),S.push(p),Ne.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),J.setFromProjectionMatrix(Ne),Ee=this.localClippingEnabled,oe=re.init(this.clippingPlanes,Ee),g=Me.get(T,w.length),g.init(),w.push(g),Y.enabled===!0&&Y.isPresenting===!0){let ce=_.xr.getDepthSensingMesh();ce!==null&&dh(ce,B,-1/0,_.sortObjects)}dh(T,B,0,_.sortObjects),g.finish(),_.sortObjects===!0&&g.sort(le,ye),Q=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,Q&&Fe.addToRenderList(g,T),this.info.render.frame++,oe===!0&&re.beginShadows();let W=p.state.shadowsArray;Se.render(W,T,B),oe===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=g.opaque,k=g.transmissive;if(p.setupLights(),B.isArrayCamera){let ce=B.cameras;if(k.length>0)for(let xe=0,Re=ce.length;xe<Re;xe++){let Ie=ce[xe];mp(q,k,T,Ie)}Q&&Fe.render(T);for(let xe=0,Re=ce.length;xe<Re;xe++){let Ie=ce[xe];pp(g,T,Ie,Ie.viewport)}}else k.length>0&&mp(q,k,T,B),Q&&Fe.render(T),pp(g,T,B);b!==null&&(R.updateMultisampleRenderTarget(b),R.updateRenderTargetMipmap(b)),T.isScene===!0&&T.onAfterRender(_,T,B),wt.resetDefaultState(),M=-1,y=null,S.pop(),S.length>0?(p=S[S.length-1],oe===!0&&re.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function dh(T,B,W,q){if(T.visible===!1)return;if(T.layers.test(B.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(B);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||J.intersectsSprite(T)){q&&Be.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ne);let xe=Z.update(T),Re=T.material;Re.visible&&g.push(T,xe,Re,W,Be.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||J.intersectsObject(T))){let xe=Z.update(T),Re=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Be.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Be.copy(xe.boundingSphere.center)),Be.applyMatrix4(T.matrixWorld).applyMatrix4(Ne)),Array.isArray(Re)){let Ie=xe.groups;for(let Xe=0,je=Ie.length;Xe<je;Xe++){let Pe=Ie[Xe],lt=Re[Pe.materialIndex];lt&&lt.visible&&g.push(T,xe,lt,W,Be.z,Pe)}}else Re.visible&&g.push(T,xe,Re,W,Be.z,null)}}let ce=T.children;for(let xe=0,Re=ce.length;xe<Re;xe++)dh(ce[xe],B,W,q)}function pp(T,B,W,q){let k=T.opaque,ce=T.transmissive,xe=T.transparent;p.setupLightsView(W),oe===!0&&re.setGlobalState(_.clippingPlanes,W),q&&fe.viewport(x.copy(q)),k.length>0&&sc(k,B,W),ce.length>0&&sc(ce,B,W),xe.length>0&&sc(xe,B,W),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function mp(T,B,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new Zn(1,1,{generateMipmaps:!0,type:ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float")?Io:ji,minFilter:Yn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:rt.workingColorSpace}));let ce=p.state.transmissionRenderTarget[q.id],xe=q.viewport||x;ce.setSize(xe.z,xe.w);let Re=_.getRenderTarget();_.setRenderTarget(ce),_.getClearColor(N),F=_.getClearAlpha(),F<1&&_.setClearColor(16777215,.5),_.clear(),Q&&Fe.render(W);let Ie=_.toneMapping;_.toneMapping=ws;let Xe=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),oe===!0&&re.setGlobalState(_.clippingPlanes,q),sc(T,W,q),R.updateMultisampleRenderTarget(ce),R.updateRenderTargetMipmap(ce),ie.has("WEBGL_multisampled_render_to_texture")===!1){let je=!1;for(let Pe=0,lt=B.length;Pe<lt;Pe++){let Tt=B[Pe],Ct=Tt.object,wn=Tt.geometry,pt=Tt.material,De=Tt.group;if(pt.side===ui&&Ct.layers.test(q.layers)){let Oi=pt.side;pt.side=Tn,pt.needsUpdate=!0,gp(Ct,W,q,wn,pt,De),pt.side=Oi,pt.needsUpdate=!0,je=!0}}je===!0&&(R.updateMultisampleRenderTarget(ce),R.updateRenderTargetMipmap(ce))}_.setRenderTarget(Re),_.setClearColor(N,F),Xe!==void 0&&(q.viewport=Xe),_.toneMapping=Ie}function sc(T,B,W){let q=B.isScene===!0?B.overrideMaterial:null;for(let k=0,ce=T.length;k<ce;k++){let xe=T[k],Re=xe.object,Ie=xe.geometry,Xe=q===null?xe.material:q,je=xe.group;Re.layers.test(W.layers)&&gp(Re,B,W,Ie,Xe,je)}}function gp(T,B,W,q,k,ce){T.onBeforeRender(_,B,W,q,k,ce),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),k.onBeforeRender(_,B,W,q,T,ce),k.transparent===!0&&k.side===ui&&k.forceSinglePass===!1?(k.side=Tn,k.needsUpdate=!0,_.renderBufferDirect(W,B,q,k,T,ce),k.side=Mi,k.needsUpdate=!0,_.renderBufferDirect(W,B,q,k,T,ce),k.side=ui):_.renderBufferDirect(W,B,q,k,T,ce),T.onAfterRender(_,B,W,q,k,ce)}function rc(T,B,W){B.isScene!==!0&&(B=ot);let q=_e.get(T),k=p.state.lights,ce=p.state.shadowsArray,xe=k.state.version,Re=Ce.getParameters(T,k.state,ce,B,W),Ie=Ce.getProgramCacheKey(Re),Xe=q.programs;q.environment=T.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(T.isMeshStandardMaterial?V:A).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?B.environmentRotation:T.envMapRotation,Xe===void 0&&(T.addEventListener("dispose",$e),Xe=new Map,q.programs=Xe);let je=Xe.get(Ie);if(je!==void 0){if(q.currentProgram===je&&q.lightsStateVersion===xe)return vp(T,Re),je}else Re.uniforms=Ce.getUniforms(T),T.onBeforeCompile(Re,_),je=Ce.acquireProgram(Re,Ie),Xe.set(Ie,je),q.uniforms=Re.uniforms;let Pe=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Pe.clippingPlanes=re.uniform),vp(T,Re),q.needsLights=Jg(T),q.lightsStateVersion=xe,q.needsLights&&(Pe.ambientLightColor.value=k.state.ambient,Pe.lightProbe.value=k.state.probe,Pe.directionalLights.value=k.state.directional,Pe.directionalLightShadows.value=k.state.directionalShadow,Pe.spotLights.value=k.state.spot,Pe.spotLightShadows.value=k.state.spotShadow,Pe.rectAreaLights.value=k.state.rectArea,Pe.ltc_1.value=k.state.rectAreaLTC1,Pe.ltc_2.value=k.state.rectAreaLTC2,Pe.pointLights.value=k.state.point,Pe.pointLightShadows.value=k.state.pointShadow,Pe.hemisphereLights.value=k.state.hemi,Pe.directionalShadowMap.value=k.state.directionalShadowMap,Pe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Pe.spotShadowMap.value=k.state.spotShadowMap,Pe.spotLightMatrix.value=k.state.spotLightMatrix,Pe.spotLightMap.value=k.state.spotLightMap,Pe.pointShadowMap.value=k.state.pointShadowMap,Pe.pointShadowMatrix.value=k.state.pointShadowMatrix),q.currentProgram=je,q.uniformsList=null,je}function xp(T){if(T.uniformsList===null){let B=T.currentProgram.getUniforms();T.uniformsList=ea.seqWithValue(B.seq,T.uniforms)}return T.uniformsList}function vp(T,B){let W=_e.get(T);W.outputColorSpace=B.outputColorSpace,W.batching=B.batching,W.batchingColor=B.batchingColor,W.instancing=B.instancing,W.instancingColor=B.instancingColor,W.instancingMorph=B.instancingMorph,W.skinning=B.skinning,W.morphTargets=B.morphTargets,W.morphNormals=B.morphNormals,W.morphColors=B.morphColors,W.morphTargetsCount=B.morphTargetsCount,W.numClippingPlanes=B.numClippingPlanes,W.numIntersection=B.numClipIntersection,W.vertexAlphas=B.vertexAlphas,W.vertexTangents=B.vertexTangents,W.toneMapping=B.toneMapping}function jg(T,B,W,q,k){B.isScene!==!0&&(B=ot),R.resetTextureUnits();let ce=B.fog,xe=q.isMeshStandardMaterial?B.environment:null,Re=b===null?_.outputColorSpace:b.isXRRenderTarget===!0?b.texture.colorSpace:ln,Ie=(q.isMeshStandardMaterial?V:A).get(q.envMap||xe),Xe=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,je=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Pe=!!W.morphAttributes.position,lt=!!W.morphAttributes.normal,Tt=!!W.morphAttributes.color,Ct=ws;q.toneMapped&&(b===null||b.isXRRenderTarget===!0)&&(Ct=_.toneMapping);let wn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,pt=wn!==void 0?wn.length:0,De=_e.get(q),Oi=p.state.lights;if(oe===!0&&(Ee===!0||T!==y)){let qn=T===y&&q.id===M;re.setState(q,T,qn)}let mt=!1;q.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Oi.state.version||De.outputColorSpace!==Re||k.isBatchedMesh&&De.batching===!1||!k.isBatchedMesh&&De.batching===!0||k.isBatchedMesh&&De.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&De.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&De.instancing===!1||!k.isInstancedMesh&&De.instancing===!0||k.isSkinnedMesh&&De.skinning===!1||!k.isSkinnedMesh&&De.skinning===!0||k.isInstancedMesh&&De.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&De.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&De.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&De.instancingMorph===!1&&k.morphTexture!==null||De.envMap!==Ie||q.fog===!0&&De.fog!==ce||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==re.numPlanes||De.numIntersection!==re.numIntersection)||De.vertexAlphas!==Xe||De.vertexTangents!==je||De.morphTargets!==Pe||De.morphNormals!==lt||De.morphColors!==Tt||De.toneMapping!==Ct||De.morphTargetsCount!==pt)&&(mt=!0):(mt=!0,De.__version=q.version);let oi=De.currentProgram;mt===!0&&(oi=rc(q,B,k));let Ir=!1,Dn=!1,Xa=!1,Rt=oi.getUniforms(),yi=De.uniforms;if(fe.useProgram(oi.program)&&(Ir=!0,Dn=!0,Xa=!0),q.id!==M&&(M=q.id,Dn=!0),Ir||y!==T){fe.buffers.depth.getReversed()?(he.copy(T.projectionMatrix),o1(he),c1(he),Rt.setValue(P,"projectionMatrix",he)):Rt.setValue(P,"projectionMatrix",T.projectionMatrix),Rt.setValue(P,"viewMatrix",T.matrixWorldInverse);let ms=Rt.map.cameraPosition;ms!==void 0&&ms.setValue(P,qe.setFromMatrixPosition(T.matrixWorld)),be.logarithmicDepthBuffer&&Rt.setValue(P,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&Rt.setValue(P,"isOrthographic",T.isOrthographicCamera===!0),y!==T&&(y=T,Dn=!0,Xa=!0)}if(k.isSkinnedMesh){Rt.setOptional(P,k,"bindMatrix"),Rt.setOptional(P,k,"bindMatrixInverse");let qn=k.skeleton;qn&&(qn.boneTexture===null&&qn.computeBoneTexture(),Rt.setValue(P,"boneTexture",qn.boneTexture,R))}k.isBatchedMesh&&(Rt.setOptional(P,k,"batchingTexture"),Rt.setValue(P,"batchingTexture",k._matricesTexture,R),Rt.setOptional(P,k,"batchingIdTexture"),Rt.setValue(P,"batchingIdTexture",k._indirectTexture,R),Rt.setOptional(P,k,"batchingColorTexture"),k._colorsTexture!==null&&Rt.setValue(P,"batchingColorTexture",k._colorsTexture,R));let Ya=W.morphAttributes;if((Ya.position!==void 0||Ya.normal!==void 0||Ya.color!==void 0)&&Ge.update(k,W,oi),(Dn||De.receiveShadow!==k.receiveShadow)&&(De.receiveShadow=k.receiveShadow,Rt.setValue(P,"receiveShadow",k.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(yi.envMap.value=Ie,yi.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(yi.envMapIntensity.value=B.environmentIntensity),Dn&&(Rt.setValue(P,"toneMappingExposure",_.toneMappingExposure),De.needsLights&&Zg(yi,Xa),ce&&q.fog===!0&&pe.refreshFogUniforms(yi,ce),pe.refreshMaterialUniforms(yi,q,H,$,p.state.transmissionRenderTarget[T.id]),ea.upload(P,xp(De),yi,R)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(ea.upload(P,xp(De),yi,R),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&Rt.setValue(P,"center",k.center),Rt.setValue(P,"modelViewMatrix",k.modelViewMatrix),Rt.setValue(P,"normalMatrix",k.normalMatrix),Rt.setValue(P,"modelMatrix",k.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let qn=q.uniformsGroups;for(let ms=0,gs=qn.length;ms<gs;ms++){let yp=qn[ms];z.update(yp,oi),z.bind(yp,oi)}}return oi}function Zg(T,B){T.ambientLightColor.needsUpdate=B,T.lightProbe.needsUpdate=B,T.directionalLights.needsUpdate=B,T.directionalLightShadows.needsUpdate=B,T.pointLights.needsUpdate=B,T.pointLightShadows.needsUpdate=B,T.spotLights.needsUpdate=B,T.spotLightShadows.needsUpdate=B,T.rectAreaLights.needsUpdate=B,T.hemisphereLights.needsUpdate=B}function Jg(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return b},this.setRenderTargetTextures=function(T,B,W){_e.get(T.texture).__webglTexture=B,_e.get(T.depthTexture).__webglTexture=W;let q=_e.get(T);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=W===void 0,q.__autoAllocateDepthBuffer||ie.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,B){let W=_e.get(T);W.__webglFramebuffer=B,W.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(T,B=0,W=0){b=T,I=B,L=W;let q=!0,k=null,ce=!1,xe=!1;if(T){let Ie=_e.get(T);if(Ie.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(Ie.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Ie.__hasExternalTextures)R.rebindTextures(T,_e.get(T.texture).__webglTexture,_e.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Pe=T.depthTexture;if(Ie.__boundDepthTexture!==Pe){if(Pe!==null&&_e.has(Pe)&&(T.width!==Pe.image.width||T.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let Xe=T.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(xe=!0);let je=_e.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(je[B])?k=je[B][W]:k=je[B],ce=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?k=_e.get(T).__webglMultisampledFramebuffer:Array.isArray(je)?k=je[W]:k=je,x.copy(T.viewport),C.copy(T.scissor),E=T.scissorTest}else x.copy(we).multiplyScalar(H).floor(),C.copy(Ye).multiplyScalar(H).floor(),E=dt;if(fe.bindFramebuffer(P.FRAMEBUFFER,k)&&q&&fe.drawBuffers(T,k),fe.viewport(x),fe.scissor(C),fe.setScissorTest(E),ce){let Ie=_e.get(T.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ie.__webglTexture,W)}else if(xe){let Ie=_e.get(T.texture),Xe=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.__webglTexture,W||0,Xe)}M=-1},this.readRenderTargetPixels=function(T,B,W,q,k,ce,xe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe]),Re){fe.bindFramebuffer(P.FRAMEBUFFER,Re);try{let Ie=T.texture,Xe=Ie.format,je=Ie.type;if(!be.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=T.width-q&&W>=0&&W<=T.height-k&&P.readPixels(B,W,q,k,Je.convert(Xe),Je.convert(je),ce)}finally{let Ie=b!==null?_e.get(b).__webglFramebuffer:null;fe.bindFramebuffer(P.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,B,W,q,k,ce,xe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Re=Re[xe]),Re){let Ie=T.texture,Xe=Ie.format,je=Ie.type;if(!be.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=T.width-q&&W>=0&&W<=T.height-k){fe.bindFramebuffer(P.FRAMEBUFFER,Re);let Pe=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Pe),P.bufferData(P.PIXEL_PACK_BUFFER,ce.byteLength,P.STREAM_READ),P.readPixels(B,W,q,k,Je.convert(Xe),Je.convert(je),0);let lt=b!==null?_e.get(b).__webglFramebuffer:null;fe.bindFramebuffer(P.FRAMEBUFFER,lt);let Tt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await a1(P,Tt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Pe),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ce),P.deleteBuffer(Pe),P.deleteSync(Tt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,B=null,W=0){T.isTexture!==!0&&(no("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,T=arguments[1]);let q=Math.pow(2,-W),k=Math.floor(T.image.width*q),ce=Math.floor(T.image.height*q),xe=B!==null?B.x:0,Re=B!==null?B.y:0;R.setTexture2D(T,0),P.copyTexSubImage2D(P.TEXTURE_2D,W,0,0,xe,Re,k,ce),fe.unbindTexture()},this.copyTextureToTexture=function(T,B,W=null,q=null,k=0){T.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,T=arguments[1],B=arguments[2],k=arguments[3]||0,W=null);let ce,xe,Re,Ie,Xe,je,Pe,lt,Tt,Ct=T.isCompressedTexture?T.mipmaps[k]:T.image;W!==null?(ce=W.max.x-W.min.x,xe=W.max.y-W.min.y,Re=W.isBox3?W.max.z-W.min.z:1,Ie=W.min.x,Xe=W.min.y,je=W.isBox3?W.min.z:0):(ce=Ct.width,xe=Ct.height,Re=Ct.depth||1,Ie=0,Xe=0,je=0),q!==null?(Pe=q.x,lt=q.y,Tt=q.z):(Pe=0,lt=0,Tt=0);let wn=Je.convert(B.format),pt=Je.convert(B.type),De;B.isData3DTexture?(R.setTexture3D(B,0),De=P.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),De=P.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),De=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment);let Oi=P.getParameter(P.UNPACK_ROW_LENGTH),mt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),oi=P.getParameter(P.UNPACK_SKIP_PIXELS),Ir=P.getParameter(P.UNPACK_SKIP_ROWS),Dn=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Ct.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ct.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ie),P.pixelStorei(P.UNPACK_SKIP_ROWS,Xe),P.pixelStorei(P.UNPACK_SKIP_IMAGES,je);let Xa=T.isDataArrayTexture||T.isData3DTexture,Rt=B.isDataArrayTexture||B.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let yi=_e.get(T),Ya=_e.get(B),qn=_e.get(yi.__renderTarget),ms=_e.get(Ya.__renderTarget);fe.bindFramebuffer(P.READ_FRAMEBUFFER,qn.__webglFramebuffer),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,ms.__webglFramebuffer);for(let gs=0;gs<Re;gs++)Xa&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.get(T).__webglTexture,k,je+gs),T.isDepthTexture?(Rt&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,_e.get(B).__webglTexture,k,Tt+gs),P.blitFramebuffer(Ie,Xe,ce,xe,Pe,lt,ce,xe,P.DEPTH_BUFFER_BIT,P.NEAREST)):Rt?P.copyTexSubImage3D(De,k,Pe,lt,Tt+gs,Ie,Xe,ce,xe):P.copyTexSubImage2D(De,k,Pe,lt,Tt+gs,Ie,Xe,ce,xe);fe.bindFramebuffer(P.READ_FRAMEBUFFER,null),fe.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Rt?T.isDataTexture||T.isData3DTexture?P.texSubImage3D(De,k,Pe,lt,Tt,ce,xe,Re,wn,pt,Ct.data):B.isCompressedArrayTexture?P.compressedTexSubImage3D(De,k,Pe,lt,Tt,ce,xe,Re,wn,Ct.data):P.texSubImage3D(De,k,Pe,lt,Tt,ce,xe,Re,wn,pt,Ct):T.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,k,Pe,lt,ce,xe,wn,pt,Ct.data):T.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,k,Pe,lt,Ct.width,Ct.height,wn,Ct.data):P.texSubImage2D(P.TEXTURE_2D,k,Pe,lt,ce,xe,wn,pt,Ct);P.pixelStorei(P.UNPACK_ROW_LENGTH,Oi),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,mt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,oi),P.pixelStorei(P.UNPACK_SKIP_ROWS,Ir),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Dn),k===0&&B.generateMipmaps&&P.generateMipmap(De),fe.unbindTexture()},this.copyTextureToTexture3D=function(T,B,W=null,q=null,k=0){return T.isTexture!==!0&&(no("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,q=arguments[1]||null,T=arguments[2],B=arguments[3],k=arguments[4]||0),no('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,B,W,q,k)},this.initRenderTarget=function(T){_e.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),fe.unbindTexture()},this.resetState=function(){I=0,L=0,b=null,fe.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var rr=class extends Bt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},xo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Pu,this.updateRanges=[],this.version=0,this.uuid=jn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=jn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Mn=new D,vo=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyMatrix4(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.applyNormalMatrix(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Mn.fromBufferAttribute(this,t),Mn.transformDirection(e),this.setXYZ(t,Mn.x,Mn.y,Mn.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=fi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=yt(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=yt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=fi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=fi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=fi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=fi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=yt(t,this.array),i=yt(i,this.array),s=yt(s,this.array),r=yt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new St(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var xm=new D,vm=new tt,ym=new tt,nb=new D,_m=new ke,Tc=new D,Vh=new On,Mm=new ke,Hh=new la,Kc=class extends Et{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Ap,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Jn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Tc),this.boundingBox.expandByPoint(Tc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new On),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Tc),this.boundingSphere.expandByPoint(Tc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vh.copy(this.boundingSphere),Vh.applyMatrix4(s),e.ray.intersectsSphere(Vh)!==!1&&(Mm.copy(s).invert(),Hh.copy(e.ray).applyMatrix4(Mm),!(this.boundingBox!==null&&Hh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Hh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new tt,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Ap?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Cx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;vm.fromBufferAttribute(s.attributes.skinIndex,e),ym.fromBufferAttribute(s.attributes.skinWeight,e),xm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=ym.getComponent(r);if(a!==0){let o=vm.getComponent(r);_m.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(nb.copy(xm).applyMatrix4(_m),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},yo=class extends Bt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Qi=class extends Kt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=It,h=It,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bm=new ke,ib=new ke,Qc=class n{constructor(e=[],t=[]){this.uuid=jn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:ib;bm.multiplyMatrices(o,t[r]),bm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new Qi(t,e,e,$n,di);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new yo),this.bones.push(a),this.boneInverses.push(new ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},pi=class extends St{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},qr=new ke,Sm=new ke,Ec=[],Am=new Jn,sb=new ke,Ka=new Et,Qa=new On,el=class extends Et{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new pi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,sb)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Jn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qr),Am.copy(e.boundingBox).applyMatrix4(qr),this.boundingBox.union(Am)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new On),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qr),Qa.copy(e.boundingSphere).applyMatrix4(qr),this.boundingSphere.union(Qa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(Ka.geometry=this.geometry,Ka.material=this.material,Ka.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Qa.copy(this.boundingSphere),Qa.applyMatrix4(i),e.ray.intersectsSphere(Qa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qr),Sm.multiplyMatrices(i,qr),Ka.matrixWorld=Sm,Ka.raycast(e,Ec);for(let a=0,o=Ec.length;a<o;a++){let c=Ec[a];c.instanceId=r,c.object=this,t.push(c)}Ec.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new pi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qi(new Float32Array(s*this.count),s,this.count,Af,di));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var _o=class extends Fn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tl=new D,nl=new D,wm=new ke,eo=new la,Cc=new On,Gh=new D,Tm=new D,fa=class extends Bt{constructor(e=new $t,t=new _o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)tl.fromBufferAttribute(t,s-1),nl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=tl.distanceTo(nl);e.setAttribute("lineDistance",new Ot(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Cc.copy(i.boundingSphere),Cc.applyMatrix4(s),Cc.radius+=r,e.ray.intersectsSphere(Cc)===!1)return;wm.copy(s).invert(),eo.copy(e.ray).applyMatrix4(wm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){let p=h.getX(v),w=h.getX(v+1),S=Rc(this,e,eo,c,p,w);S&&t.push(S)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(d),p=Rc(this,e,eo,c,v,g);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let v=d,g=m-1;v<g;v+=l){let p=Rc(this,e,eo,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=Rc(this,e,eo,c,m-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Rc(n,e,t,i,s,r){let a=n.geometry.attributes.position;if(tl.fromBufferAttribute(a,s),nl.fromBufferAttribute(a,r),t.distanceSqToSegment(tl,nl,Gh,Tm)>i)return;Gh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Gh);if(!(c<e.near||c>e.far))return{distance:c,point:Tm.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Em=new D,Cm=new D,il=class extends fa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Em.fromBufferAttribute(t,s),Cm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Em.distanceTo(Cm);e.setAttribute("lineDistance",new Ot(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},sl=class extends fa{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Mo=class extends Fn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Rm=new ke,$u=new la,Ic=new On,Pc=new D,da=class extends Bt{constructor(e=new $t,t=new Mo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ic.copy(i.boundingSphere),Ic.applyMatrix4(s),Ic.radius+=r,e.ray.intersectsSphere(Ic)===!1)return;Rm.copy(s).invert(),$u.copy(e.ray).applyMatrix4(Rm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);Pc.fromBufferAttribute(u,g),Im(Pc,g,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,v=d;m<v;m++)Pc.fromBufferAttribute(u,m),Im(Pc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Im(n,e,t,i,s,r,a){let o=$u.distanceSqToPoint(n);if(o<t){let c=new D;$u.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Kn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new se:new D);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new D,s=[],r=[],a=[],o=new D,c=new ke;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new D)}r[0]=new D,a[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(on(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(on(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},bo=class extends Kn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new se){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ju=class extends bo{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Pf(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Lc=new D,Wh=new Pf,qh=new Pf,Xh=new Pf,Zu=class extends Kn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new D){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Lc.subVectors(s[0],s[1]).add(s[0]),l=Lc);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Lc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Lc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Wh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,v,g),qh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,v,g),Xh.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),qh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),Xh.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Wh.calc(c),qh.calc(c),Xh.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Pm(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function rb(n,e){let t=1-n;return t*t*e}function ab(n,e){return 2*(1-n)*n*e}function ob(n,e){return n*n*e}function co(n,e,t,i){return rb(n,e)+ab(n,t)+ob(n,i)}function cb(n,e){let t=1-n;return t*t*t*e}function lb(n,e){let t=1-n;return 3*t*t*n*e}function hb(n,e){return 3*(1-n)*n*n*e}function ub(n,e){return n*n*n*e}function lo(n,e,t,i,s){return cb(n,e)+lb(n,t)+hb(n,i)+ub(n,s)}var rl=class extends Kn{constructor(e=new se,t=new se,i=new se,s=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lo(e,s.x,r.x,a.x,o.x),lo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ju=class extends Kn{constructor(e=new D,t=new D,i=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(lo(e,s.x,r.x,a.x,o.x),lo(e,s.y,r.y,a.y,o.y),lo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},al=class extends Kn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ku=class extends Kn{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ol=class extends Kn{constructor(e=new se,t=new se,i=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new se){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(co(e,s.x,r.x,a.x),co(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qu=class extends Kn{constructor(e=new D,t=new D,i=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new D){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(co(e,s.x,r.x,a.x),co(e,s.y,r.y,a.y),co(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cl=class extends Kn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Pm(o,c.x,l.x,h.x,u.x),Pm(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new se().fromArray(s))}return this}},ef=Object.freeze({__proto__:null,ArcCurve:ju,CatmullRomCurve3:Zu,CubicBezierCurve:rl,CubicBezierCurve3:Ju,EllipseCurve:bo,LineCurve:al,LineCurve3:Ku,QuadraticBezierCurve:ol,QuadraticBezierCurve3:Qu,SplineCurve:cl}),tf=class extends Kn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ef[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new ef[s.type]().fromJSON(s))}return this}},ll=class extends tf{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new al(this.currentPoint.clone(),new se(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new ol(this.currentPoint.clone(),new se(e,t),new se(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new rl(this.currentPoint.clone(),new se(e,t),new se(i,s),new se(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new cl(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new bo(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var ar=class n extends $t{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,v=[],g=i/2,p=0;w(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(d,2));function w(){let _=new D,U=new D,I=0,L=(t-e)/i;for(let b=0;b<=r;b++){let M=[],y=b/r,x=y*(t-e)+e;for(let C=0;C<=s;C++){let E=C/s,N=E*c+o,F=Math.sin(N),O=Math.cos(N);U.x=x*F,U.y=-y*i+g,U.z=x*O,u.push(U.x,U.y,U.z),_.set(F,L,O).normalize(),f.push(_.x,_.y,_.z),d.push(E,1-y),M.push(m++)}v.push(M)}for(let b=0;b<s;b++)for(let M=0;M<r;M++){let y=v[M][b],x=v[M+1][b],C=v[M+1][b+1],E=v[M][b+1];(e>0||M!==0)&&(h.push(y,x,E),I+=3),(t>0||M!==r-1)&&(h.push(x,C,E),I+=3)}l.addGroup(p,I,0),p+=I}function S(_){let U=m,I=new se,L=new D,b=0,M=_===!0?e:t,y=_===!0?1:-1;for(let C=1;C<=s;C++)u.push(0,g*y,0),f.push(0,y,0),d.push(.5,.5),m++;let x=m;for(let C=0;C<=s;C++){let N=C/s*c+o,F=Math.cos(N),O=Math.sin(N);L.x=M*O,L.y=g*y,L.z=M*F,u.push(L.x,L.y,L.z),f.push(0,y,0),I.x=F*.5+.5,I.y=O*.5*y+.5,d.push(I.x,I.y),m++}for(let C=0;C<s;C++){let E=U+C,N=x+C;_===!0?h.push(N,N+1,E):h.push(N+1,N,E),b+=3}l.addGroup(p,b,_===!0?1:2),p+=b}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var nf=class n extends $t{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let S=new D,_=new D,U=new D;for(let I=0;I<t.length;I+=3)d(t[I+0],S),d(t[I+1],_),d(t[I+2],U),c(S,_,U,w)}function c(w,S,_,U){let I=U+1,L=[];for(let b=0;b<=I;b++){L[b]=[];let M=w.clone().lerp(_,b/I),y=S.clone().lerp(_,b/I),x=I-b;for(let C=0;C<=x;C++)C===0&&b===I?L[b][C]=M:L[b][C]=M.clone().lerp(y,C/x)}for(let b=0;b<I;b++)for(let M=0;M<2*(I-b)-1;M++){let y=Math.floor(M/2);M%2===0?(f(L[b][y+1]),f(L[b+1][y]),f(L[b][y])):(f(L[b][y+1]),f(L[b+1][y+1]),f(L[b+1][y]))}}function l(w){let S=new D;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(w),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){let w=new D;for(let S=0;S<r.length;S+=3){w.x=r[S+0],w.y=r[S+1],w.z=r[S+2];let _=g(w)/2/Math.PI+.5,U=p(w)/Math.PI+.5;a.push(_,1-U)}m(),u()}function u(){for(let w=0;w<a.length;w+=6){let S=a[w+0],_=a[w+2],U=a[w+4],I=Math.max(S,_,U),L=Math.min(S,_,U);I>.9&&L<.1&&(S<.2&&(a[w+0]+=1),_<.2&&(a[w+2]+=1),U<.2&&(a[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,S){let _=w*3;S.x=e[_+0],S.y=e[_+1],S.z=e[_+2]}function m(){let w=new D,S=new D,_=new D,U=new D,I=new se,L=new se,b=new se;for(let M=0,y=0;M<r.length;M+=9,y+=6){w.set(r[M+0],r[M+1],r[M+2]),S.set(r[M+3],r[M+4],r[M+5]),_.set(r[M+6],r[M+7],r[M+8]),I.set(a[y+0],a[y+1]),L.set(a[y+2],a[y+3]),b.set(a[y+4],a[y+5]),U.copy(w).add(S).add(_).divideScalar(3);let x=g(U);v(I,y+0,w,x),v(L,y+2,S,x),v(b,y+4,_,x)}}function v(w,S,_,U){U<0&&w.x===1&&(a[S]=w.x-1),_.x===0&&_.z===0&&(a[S]=U/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var So=class extends ll{constructor(e){super(e),this.uuid=jn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new ll().fromJSON(s))}return this}},fb={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=h0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,d;if(i&&(r=xb(n,e,r,t)),n.length>80*t){o=l=n[0],c=h=n[1];for(let m=t;m<s;m+=t)u=n[m],f=n[m+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return Ao(r,a,t,o,c,d,0),a}};function h0(n,e,t,i,s){let r,a;if(s===Cb(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Lm(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Lm(r,n[r],n[r+1],a);return a&&Al(a,a.next)&&(To(a),a=a.next),a}function or(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(Al(t,t.next)||Ut(t.prev,t,t.next)===0)){if(To(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ao(n,e,t,i,s,r,a){if(!n)return;!a&&r&&bb(n,i,s,r);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?pb(n,i,s,r):db(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),To(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=mb(or(n),e,t),Ao(n,e,t,i,s,r,2)):a===2&&gb(n,e,t,i,s,r):Ao(or(n),e,t,i,s,r,1);break}}}function db(n){let e=n.prev,t=n,i=n.next;if(Ut(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&Zr(s,o,r,c,a,l,m.x,m.y)&&Ut(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function pb(n,e,t,i){let s=n.prev,r=n,a=n.next;if(Ut(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,m=h<u?h<f?h:f:u<f?u:f,v=o>c?o>l?o:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,p=sf(d,m,e,t,i),w=sf(v,g,e,t,i),S=n.prevZ,_=n.nextZ;for(;S&&S.z>=p&&_&&_.z<=w;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&Zr(o,h,c,u,l,f,S.x,S.y)&&Ut(S.prev,S,S.next)>=0||(S=S.prevZ,_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Zr(o,h,c,u,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=v&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&Zr(o,h,c,u,l,f,S.x,S.y)&&Ut(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;_&&_.z<=w;){if(_.x>=d&&_.x<=v&&_.y>=m&&_.y<=g&&_!==s&&_!==a&&Zr(o,h,c,u,l,f,_.x,_.y)&&Ut(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function mb(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!Al(s,r)&&u0(s,i,i.next,r)&&wo(s,r)&&wo(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),To(i),To(i.next),i=n=r),i=i.next}while(i!==n);return or(i)}function gb(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&wb(a,o)){let c=f0(a,o);a=or(a,a.next),c=or(c,c.next),Ao(a,e,t,i,s,r,0),Ao(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function xb(n,e,t,i){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=h0(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push(Ab(l));for(s.sort(vb),r=0;r<s.length;r++)t=yb(s[r],t);return t}function vb(n,e){return n.x-e.x}function yb(n,e){let t=_b(n,e);if(!t)return e;let i=f0(t,n);return or(i,i.next),or(t,t.next)}function _b(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&Zr(a<l?r:i,a,c,l,a<l?i:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),wo(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&Mb(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function Mb(n,e){return Ut(n.prev,n,e.prev)<0&&Ut(e.next,n,n.next)<0}function bb(n,e,t,i){let s=n;do s.z===0&&(s.z=sf(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Sb(s)}function Sb(n){let e,t,i,s,r,a,o,c,l=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<l&&(o++,i=i.nextZ,!!i);e++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(a>1);return n}function sf(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ab(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Zr(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function wb(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Tb(n,e)&&(wo(n,e)&&wo(e,n)&&Eb(n,e)&&(Ut(n.prev,n,e.prev)||Ut(n,e.prev,e))||Al(n,e)&&Ut(n.prev,n,n.next)>0&&Ut(e.prev,e,e.next)>0)}function Ut(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function Al(n,e){return n.x===e.x&&n.y===e.y}function u0(n,e,t,i){let s=Nc(Ut(n,e,t)),r=Nc(Ut(n,e,i)),a=Nc(Ut(t,i,n)),o=Nc(Ut(t,i,e));return!!(s!==r&&a!==o||s===0&&Dc(n,t,e)||r===0&&Dc(n,i,e)||a===0&&Dc(t,n,i)||o===0&&Dc(t,e,i))}function Dc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Nc(n){return n>0?1:n<0?-1:0}function Tb(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&u0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function wo(n,e){return Ut(n.prev,n,n.next)<0?Ut(n,e,n.next)>=0&&Ut(n,n.prev,e)>=0:Ut(n,e,n.prev)<0||Ut(n,n.next,e)<0}function Eb(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function f0(n,e){let t=new rf(n.i,n.x,n.y),i=new rf(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Lm(n,e,t,i){let s=new rf(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function To(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function rf(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cb(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ho=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Dm(e),Nm(i,e);let a=e.length;t.forEach(Dm);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Nm(i,t[c]);let o=fb.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Dm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Nm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var hl=class n extends $t{constructor(e=new So([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Ot(s,3)),this.setAttribute("uv",new Ot(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:Rb,S,_=!1,U,I,L,b;p&&(S=p.getSpacedPoints(h),_=!0,f=!1,U=p.computeFrenetFrames(h,!1),I=new D,L=new D,b=new D),f||(g=0,d=0,m=0,v=0);let M=o.extractPoints(l),y=M.shape,x=M.holes;if(!ho.isClockWise(y)){y=y.reverse();for(let Q=0,ae=x.length;Q<ae;Q++){let P=x[Q];ho.isClockWise(P)&&(x[Q]=P.reverse())}}let E=ho.triangulateShape(y,x),N=y;for(let Q=0,ae=x.length;Q<ae;Q++){let P=x[Q];y=y.concat(P)}function F(Q,ae,P){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ae,P)}let O=y.length,$=E.length;function H(Q,ae,P){let Le,ie,be,fe=Q.x-ae.x,Oe=Q.y-ae.y,_e=P.x-Q.x,R=P.y-Q.y,A=fe*fe+Oe*Oe,V=fe*R-Oe*_e;if(Math.abs(V)>Number.EPSILON){let j=Math.sqrt(A),ee=Math.sqrt(_e*_e+R*R),Z=ae.x-Oe/j,Ce=ae.y+fe/j,pe=P.x-R/ee,Me=P.y+_e/ee,st=((pe-Z)*R-(Me-Ce)*_e)/(fe*R-Oe*_e);Le=Z+fe*st-Q.x,ie=Ce+Oe*st-Q.y;let re=Le*Le+ie*ie;if(re<=2)return new se(Le,ie);be=Math.sqrt(re/2)}else{let j=!1;fe>Number.EPSILON?_e>Number.EPSILON&&(j=!0):fe<-Number.EPSILON?_e<-Number.EPSILON&&(j=!0):Math.sign(Oe)===Math.sign(R)&&(j=!0),j?(Le=-Oe,ie=fe,be=Math.sqrt(A)):(Le=fe,ie=Oe,be=Math.sqrt(A/2))}return new se(Le/be,ie/be)}let le=[];for(let Q=0,ae=N.length,P=ae-1,Le=Q+1;Q<ae;Q++,P++,Le++)P===ae&&(P=0),Le===ae&&(Le=0),le[Q]=H(N[Q],N[P],N[Le]);let ye=[],we,Ye=le.concat();for(let Q=0,ae=x.length;Q<ae;Q++){let P=x[Q];we=[];for(let Le=0,ie=P.length,be=ie-1,fe=Le+1;Le<ie;Le++,be++,fe++)be===ie&&(be=0),fe===ie&&(fe=0),we[Le]=H(P[Le],P[be],P[fe]);ye.push(we),Ye=Ye.concat(we)}for(let Q=0;Q<g;Q++){let ae=Q/g,P=d*Math.cos(ae*Math.PI/2),Le=m*Math.sin(ae*Math.PI/2)+v;for(let ie=0,be=N.length;ie<be;ie++){let fe=F(N[ie],le[ie],Le);he(fe.x,fe.y,-P)}for(let ie=0,be=x.length;ie<be;ie++){let fe=x[ie];we=ye[ie];for(let Oe=0,_e=fe.length;Oe<_e;Oe++){let R=F(fe[Oe],we[Oe],Le);he(R.x,R.y,-P)}}}let dt=m+v;for(let Q=0;Q<O;Q++){let ae=f?F(y[Q],Ye[Q],dt):y[Q];_?(L.copy(U.normals[0]).multiplyScalar(ae.x),I.copy(U.binormals[0]).multiplyScalar(ae.y),b.copy(S[0]).add(L).add(I),he(b.x,b.y,b.z)):he(ae.x,ae.y,0)}for(let Q=1;Q<=h;Q++)for(let ae=0;ae<O;ae++){let P=f?F(y[ae],Ye[ae],dt):y[ae];_?(L.copy(U.normals[Q]).multiplyScalar(P.x),I.copy(U.binormals[Q]).multiplyScalar(P.y),b.copy(S[Q]).add(L).add(I),he(b.x,b.y,b.z)):he(P.x,P.y,u/h*Q)}for(let Q=g-1;Q>=0;Q--){let ae=Q/g,P=d*Math.cos(ae*Math.PI/2),Le=m*Math.sin(ae*Math.PI/2)+v;for(let ie=0,be=N.length;ie<be;ie++){let fe=F(N[ie],le[ie],Le);he(fe.x,fe.y,u+P)}for(let ie=0,be=x.length;ie<be;ie++){let fe=x[ie];we=ye[ie];for(let Oe=0,_e=fe.length;Oe<_e;Oe++){let R=F(fe[Oe],we[Oe],Le);_?he(R.x,R.y+S[h-1].y,S[h-1].x+P):he(R.x,R.y,u+P)}}}J(),oe();function J(){let Q=s.length/3;if(f){let ae=0,P=O*ae;for(let Le=0;Le<$;Le++){let ie=E[Le];Ne(ie[2]+P,ie[1]+P,ie[0]+P)}ae=h+g*2,P=O*ae;for(let Le=0;Le<$;Le++){let ie=E[Le];Ne(ie[0]+P,ie[1]+P,ie[2]+P)}}else{for(let ae=0;ae<$;ae++){let P=E[ae];Ne(P[2],P[1],P[0])}for(let ae=0;ae<$;ae++){let P=E[ae];Ne(P[0]+O*h,P[1]+O*h,P[2]+O*h)}}i.addGroup(Q,s.length/3-Q,0)}function oe(){let Q=s.length/3,ae=0;Ee(N,ae),ae+=N.length;for(let P=0,Le=x.length;P<Le;P++){let ie=x[P];Ee(ie,ae),ae+=ie.length}i.addGroup(Q,s.length/3-Q,1)}function Ee(Q,ae){let P=Q.length;for(;--P>=0;){let Le=P,ie=P-1;ie<0&&(ie=Q.length-1);for(let be=0,fe=h+g*2;be<fe;be++){let Oe=O*be,_e=O*(be+1),R=ae+Le+Oe,A=ae+ie+Oe,V=ae+ie+_e,j=ae+Le+_e;qe(R,A,V,j)}}}function he(Q,ae,P){c.push(Q),c.push(ae),c.push(P)}function Ne(Q,ae,P){Be(Q),Be(ae),Be(P);let Le=s.length/3,ie=w.generateTopUV(i,s,Le-3,Le-2,Le-1);ot(ie[0]),ot(ie[1]),ot(ie[2])}function qe(Q,ae,P,Le){Be(Q),Be(ae),Be(Le),Be(ae),Be(P),Be(Le);let ie=s.length/3,be=w.generateSideWallUV(i,s,ie-6,ie-3,ie-2,ie-1);ot(be[0]),ot(be[1]),ot(be[3]),ot(be[1]),ot(be[2]),ot(be[3])}function Be(Q){s.push(c[Q*3+0]),s.push(c[Q*3+1]),s.push(c[Q*3+2])}function ot(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return Ib(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new ef[s.type]().fromJSON(s)),new n(i,e.options)}},Rb={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new se(r,a),new se(o,c),new se(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],v=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new se(a,1-c),new se(l,1-u),new se(f,1-m),new se(v,1-p)]:[new se(o,1-c),new se(h,1-u),new se(d,1-m),new se(g,1-p)]}};function Ib(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var ul=class n extends nf{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var fl=class n extends $t{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new D,f=new D,d=[],m=[],v=[],g=[];for(let p=0;p<=i;p++){let w=[],S=p/i,_=0;p===0&&a===0?_=.5/t:p===i&&c===Math.PI&&(_=-.5/t);for(let U=0;U<=t;U++){let I=U/t;u.x=-e*Math.cos(s+I*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(s+I*r)*Math.sin(a+S*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(I+_,1-S),w.push(l++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<t;w++){let S=h[p][w+1],_=h[p][w],U=h[p+1][w],I=h[p+1][w+1];(p!==0||a>0)&&d.push(S,_,I),(p!==i-1||c<Math.PI)&&d.push(_,U,I)}this.setIndex(d),this.setAttribute("position",new Ot(m,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var pa=class extends Fn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Km,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},zn=class extends pa{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return on(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Uc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Pb(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Lb(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Um(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function d0(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var Es=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},af=class extends Es{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yr,endingEnd:Yr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case $r:r=e,o=2*t-i;break;case Vc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case $r:a=e,c=2*i-t;break;case Vc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,w=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*v+.5*m,_=d*g-d*v;for(let U=0;U!==o;++U)r[U]=p*a[h+U]+w*a[l+U]+S*a[c+U]+_*a[u+U];return r}},dl=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},of=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Uc(t,this.TimeBufferType),this.values=Uc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Uc(e.times,Array),values:Uc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new of(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new af(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case aa:t=this.InterpolantFactoryMethodDiscrete;break;case oa:t=this.InterpolantFactoryMethodLinear;break;case ph:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return aa;case this.InterpolantFactoryMethodLinear:return oa;case this.InterpolantFactoryMethodSmooth:return ph}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&Pb(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ph,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=oa;var Cs=class extends Qn{constructor(e,t,i){super(e,t,i)}};Cs.prototype.ValueTypeName="bool";Cs.prototype.ValueBufferType=Array;Cs.prototype.DefaultInterpolation=aa;Cs.prototype.InterpolantFactoryMethodLinear=void 0;Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends Qn{};pl.prototype.ValueTypeName="color";var es=class extends Qn{};es.prototype.ValueTypeName="number";var cf=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Dt.slerpFlat(r,0,a,l-o,a,l,c);return r}},ts=class extends Qn{InterpolantFactoryMethodLinear(e){return new cf(this.times,this.values,this.getValueSize(),e)}};ts.prototype.ValueTypeName="quaternion";ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends Qn{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=aa;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var ns=class extends Qn{};ns.prototype.ValueTypeName="vector";var ma=class{constructor(e="",t=-1,i=[],s=Cf){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=jn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(Nb(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=i.length;r!==a;++r)t.push(Qn.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=Lb(c);c=Um(c,1,h),l=Um(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new es(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,m,v){if(d.length!==0){let g=[],p=[];d0(d,g,p,m),g.length!==0&&v.push(new u(f,g,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let w=0;w!==f[m].morphTargets.length;++w){let S=f[m];g.push(S.time),p.push(S.morphTarget===v?1:0)}s.push(new es(".morphTargetInfluence["+v+"]",g,p))}c=d.length*a}else{let d=".bones["+t[u].name+"]";i(ns,d+".position",f,"pos",s),i(ts,d+".quaternion",f,"rot",s),i(ns,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Db(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return es;case"vector":case"vector2":case"vector3":case"vector4":return ns;case"color":return pl;case"quaternion":return ts;case"bool":case"boolean":return Cs;case"string":return Rs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function Nb(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Db(n.type);if(n.times===void 0){let t=[],i=[];d0(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var Ss={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},lf=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Ub=new lf,is=class{constructor(e){this.manager=e!==void 0?e:Ub,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};is.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi={},hf=class extends Error{constructor(e,t){super(e),this.response=t}},Eo=class extends is{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ss.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Hi[e]!==void 0){Hi[e].push({onLoad:t,onProgress:i,onError:s});return}Hi[e]=[],Hi[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Hi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){w();function w(){u.read().then(({done:S,value:_})=>{if(S)p.close();else{v+=_.byteLength;let U=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let I=0,L=h.length;I<L;I++){let b=h[I];b.onProgress&&b.onProgress(U)}p.enqueue(_),w()}},S=>{p.error(S)})}}});return new Response(g)}else throw new hf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Ss.add(e,l);let h=Hi[e];delete Hi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Hi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Hi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var uf=class extends is{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ss.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=mo("img");function c(){h(),Ss.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var ga=class extends is{constructor(e){super(e)}load(e,t,i,s){let r=new Kt,a=new uf(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Co=class extends Bt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var Yh=new ke,Om=new D,Fm=new D,Ro=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new go,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Om.setFromMatrixPosition(e.matrixWorld),t.position.copy(Om),Fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fm),t.updateMatrixWorld(),Yh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Yh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},ff=class extends Ro{constructor(){super(new fn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=ca*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},ml=class extends Co{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new ff}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},zm=new ke,to=new D,$h=new D,df=class extends Ro{constructor(){super(new fn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new tt(2,1,1,1),new tt(0,1,1,1),new tt(3,1,1,1),new tt(1,1,1,1),new tt(3,0,1,1),new tt(1,0,1,1)],this._cubeDirections=[new D(1,0,0),new D(-1,0,0),new D(0,0,1),new D(0,0,-1),new D(0,1,0),new D(0,-1,0)],this._cubeUps=[new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,1,0),new D(0,0,1),new D(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),to.setFromMatrixPosition(e.matrixWorld),i.position.copy(to),$h.copy(i.position),$h.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt($h),i.updateMatrixWorld(),s.makeTranslation(-to.x,-to.y,-to.z),zm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zm)}},gl=class extends Co{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new df}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},pf=class extends Ro{constructor(){super(new Ki(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},xl=class extends Co{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bt.DEFAULT_UP),this.updateMatrix(),this.target=new Bt,this.shadow=new pf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Is=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},vl=class extends $t{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var yl=class extends is{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=Ss.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return Ss.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),Ss.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ss.add(e,c),r.manager.itemStart(e)}};var mf=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(i,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){Dt.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;Dt.multiplyQuaternionsFlat(e,a,e,t,e,i),Dt.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},Lf="\\[\\]\\.:\\/",Ob=new RegExp("["+Lf+"]","g"),Df="[^"+Lf+"]",Fb="[^"+Lf.replace("\\.","")+"]",zb=/((?:WC+[\/:])*)/.source.replace("WC",Df),Bb=/(WCOD+)?/.source.replace("WCOD",Fb),kb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Df),Vb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Df),Hb=new RegExp("^"+zb+Bb+kb+Vb+"$"),Gb=["material","materials","bones","map"],gf=class{constructor(e,t,i){let s=i||bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},bt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Ob,"")}static parseTrackName(e){let t=Hb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};bt.Composite=gf;bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};bt.prototype.GetterByBindingType=[bt.prototype._getValue_direct,bt.prototype._getValue_array,bt.prototype._getValue_arrayElement,bt.prototype._getValue_toArray];bt.prototype.SetterByBindingTypeAndVersioning=[[bt.prototype._setValue_direct,bt.prototype._setValue_direct_setNeedsUpdate,bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_array,bt.prototype._setValue_array_setNeedsUpdate,bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_arrayElement,bt.prototype._setValue_arrayElement_setNeedsUpdate,bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[bt.prototype._setValue_fromArray,bt.prototype._setValue_fromArray_setNeedsUpdate,bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xf=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Yr,endingEnd:Yr};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ix,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Lx:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case Cf:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===Px;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===Rx){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=$r,s.endingEnd=$r):(e?s.endingStart=this.zeroSlopeAtStart?$r:Yr:s.endingStart=Vc,t?s.endingEnd=this.zeroSlopeAtEnd?$r:Yr:s.endingEnd=Vc)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=i,this}},Wb=new Float32Array(1),cr=class extends Ji{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;m=new mf(bt.create(i,d,v),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new dl(new Float32Array(2),new Float32Array(2),1,Wb),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?ma.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(i===void 0&&(a!==null?i=a.blendMode:i=Cf),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new xf(this,a,t,i);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?ma.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function m0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new $t,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=p0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<a[h].length;++v)d.push(a[h][v][f]);let m=p0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function p0(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new St(a,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let v=h.getComponent(f,m);o.setComponent(f+u,m,v)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Nf(n,e){if(e===Jm)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Po||e===Ml){let t=n.getIndex();if(t===null){let a=[],o=n.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Po)for(let a=1;a<=i;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var hr=class extends is{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Vf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new Gf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new zf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Is.extractUrlBase(e);a=Is.resolveURL(l,this.path)}else a=Is.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Eo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===_0){try{a[nt.KHR_BINARY_GLTF]=new nd(e)}catch(u){s&&s(u);return}r=JSON.parse(a[nt.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ld(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case nt.KHR_MATERIALS_UNLIT:a[u]=new Bf;break;case nt.KHR_DRACO_MESH_COMPRESSION:a[u]=new id(r,this.dracoLoader);break;case nt.KHR_TEXTURE_TRANSFORM:a[u]=new sd;break;case nt.KHR_MESH_QUANTIZATION:a[u]=new rd;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function qb(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var nt={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},zf=class{constructor(e){this.parser=e,this.name=nt.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new He(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ln);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new xl(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new gl(h),l.distance=u;break;case"spot":l=new ml(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,ss(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},Bf=class{constructor(){this.name=nt.KHR_MATERIALS_UNLIT}getMaterialType(){return bi}extendParams(e,t,i){let s=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],ln),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,an))}return Promise.all(s)}},kf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Vf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(o,o)}return Promise.all(r)}},Hf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Gf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Wf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],ln)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,an)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},qf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},Xf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(o[0],o[1],o[2],ln),Promise.all(r)}},Yf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},$f=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(o[0],o[1],o[2],ln),a.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,an)),Promise.all(r)}},jf=class{constructor(e){this.parser=e,this.name=nt.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Zf=class{constructor(e){this.parser=e,this.name=nt.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:zn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Jf=class{constructor(e){this.parser=e,this.name=nt.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},Kf=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Qf=class{constructor(e){this.parser=e,this.name=nt.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ed=class{constructor(e){this.name=nt.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},td=class{constructor(e){this.name=nt.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==ei.TRIANGLES&&l.mode!==ei.TRIANGLE_STRIP&&l.mode!==ei.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let v=new ke,g=new D,p=new Dt,w=new D(1,1,1),S=new el(m.geometry,m.material,f);for(let _=0;_<f;_++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,_),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,_),c.SCALE&&w.fromBufferAttribute(c.SCALE,_),S.setMatrixAt(_,v.compose(g,p,w));for(let _ in c)if(_==="_COLOR_0"){let U=c[_];S.instanceColor=new pi(U.array,U.itemSize,U.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&m.geometry.setAttribute(_,c[_]);Bt.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},_0="glTF",Lo=12,g0={JSON:1313821514,BIN:5130562},nd=class{constructor(e){this.name=nt.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Lo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==_0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Lo,r=new DataView(e,Lo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===g0.JSON){let l=new Uint8Array(e,Lo+a,o);this.content=i.decode(l)}else if(c===g0.BIN){let l=Lo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},id=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=nt.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=od[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=od[h]||h.toLowerCase();if(a[h]!==void 0){let f=i.accessors[e.attributes[h]],d=va[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}u(d)},o,l,ln,f)})})}},sd=class{constructor(){this.name=nt.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},rd=class{constructor(){this.name=nt.KHR_MESH_QUANTIZATION}},Tl=class extends Es{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,m=e*l,v=m-l,g=-2*d+3*f,p=d-f,w=1-g,S=p-f+u;for(let _=0;_!==o;_++){let U=a[v+_+o],I=a[v+_+c]*h,L=a[m+_+o],b=a[m+_]*h;r[_]=w*U+S*I+g*L+p*b}return r}},Xb=new Dt,ad=class extends Tl{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return Xb.fromArray(r).normalize().toArray(r),r}},ei={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},va={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},x0={9728:It,9729:Yt,9984:_f,9985:so,9986:Xr,9987:Yn},v0={33071:qi,33648:fo,10497:$i},Uf={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},od={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ps={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Yb={CUBICSPLINE:void 0,LINEAR:oa,STEP:aa},Of={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function $b(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new pa({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Mi})),n.DefaultMaterial}function lr(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function ss(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function jb(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function Zb(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Jb(n){let e,t=n.extensions&&n.extensions[nt.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ff(t.attributes):e=n.indices+":"+Ff(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Ff(n.targets[i]);return e}function Ff(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function cd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Kb(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Qb=new ke,ld=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qb,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?this.textureLoader=new ga(this.options.manager):this.textureLoader=new yl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Eo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return lr(r,o,s),ss(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[nt.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(Is.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Uf[s.type],o=va[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new St(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Uf[s.type],l=va[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,v,g;if(d&&d!==u){let p=Math.floor(f/d),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(w);S||(v=new l(o,p*d,s.count*d/h),S=new xo(v,d/h),t.cache.add(w,S)),g=new vo(S,c,f%d/h,m)}else o===null?v=new l(s.count*c):v=new l(o,f,s.count*c),g=new St(v,c,m);if(s.sparse!==void 0){let p=Uf.SCALAR,w=va[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,_=s.sparse.values.byteOffset||0,U=new w(a[1],S,s.sparse.count*p),I=new l(a[2],_,s.sparse.count*c);o!==null&&(g=new St(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let L=0,b=U.length;L<b;L++){let M=U[L];if(g.setX(M,I[L*c]),c>=2&&g.setY(M,I[L*c+1]),c>=3&&g.setZ(M,I[L*c+2]),c>=4&&g.setW(M,I[L*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=x0[f.magFilter]||Yt,h.minFilter=x0[f.minFilter]||Yn,h.wrapS=v0[f.wrapS]||$i,h.wrapT=v0[f.wrapT]||$i,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==It&&h.minFilter!==Yt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(v){let g=new Kt(v);g.needsUpdate=!0,f(g)}),t.load(Is.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),ss(u,a),u.userData.mimeType=a.mimeType||Kb(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[nt.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[nt.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[nt.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new Mo,Fn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new _o,Fn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return pa}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[nt.KHR_MATERIALS_UNLIT]){let u=s[nt.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new He(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],ln),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,an)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=ui);let h=r.alphaMode||Of.OPAQUE;if(h===Of.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===Of.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==bi&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==bi&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==bi){let u=r.emissiveFactor;o.emissive=new He().setRGB(u[0],u[1],u[2],ln)}return r.emissiveTexture!==void 0&&a!==bi&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,an)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),ss(u,r),t.associations.set(u,{materials:e}),r.extensions&&lr(s,u,r),u})}createUniqueName(e){let t=bt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[nt.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return y0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=Jb(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[nt.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=y0(new $t,l,t),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?$b(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let v=h[d],g=a[d],p,w=l[d];if(g.mode===ei.TRIANGLES||g.mode===ei.TRIANGLE_STRIP||g.mode===ei.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new Kc(v,w):new Et(v,w),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ei.TRIANGLE_STRIP?p.geometry=Nf(p.geometry,Ml):g.mode===ei.TRIANGLE_FAN&&(p.geometry=Nf(p.geometry,Po));else if(g.mode===ei.LINES)p=new il(v,w);else if(g.mode===ei.LINE_STRIP)p=new fa(v,w);else if(g.mode===ei.LINE_LOOP)p=new sl(v,w);else if(g.mode===ei.POINTS)p=new da(v,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&Zb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ss(p,r),g.extensions&&lr(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&lr(s,u[0],r),u[0];let f=new Jt;r.extensions&&lr(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new fn(t0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Ki(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),ss(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Qc(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],v=d.target,g=v.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,w=s.parameters!==void 0?s.parameters[m.output]:m.output;v.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",w)),l.push(m),h.push(v))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let w=0,S=f.length;w<S;w++){let _=f[w],U=d[w],I=m[w],L=v[w],b=g[w];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let M=i._createAnimationTracks(_,U,I,L,b);if(M)for(let y=0;y<M.length;y++)p.push(M[y])}return new ma(r,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,Qb)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new yo:l.length>1?h=new Jt:l.length===1?h=l[0]:h=new Bt,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),ss(h,r),r.extensions&&lr(i,h,r),r.matrix!==void 0){let u=new ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Jt;i.name&&(r.name=s.createUniqueName(i.name)),ss(r,i),i.extensions&&lr(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Fn||f instanceof Kt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Ps[r.path]===Ps.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(Ps[r.path]){case Ps.weights:l=es;break;case Ps.rotation:l=ts;break;case Ps.position:case Ps.scale:l=ns;break;default:i.itemSize===1?l=es:l=ns;break}let h=s.interpolation!==void 0?Yb[s.interpolation]:oa,u=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+Ps[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=cd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof ts?ad:Tl;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function e2(n,e,t){let i=e.attributes,s=new Jn;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new D(c[0],c[1],c[2]),new D(l[0],l[1],l[2])),o.normalized){let h=cd(va[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new D,c=new D;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=cd(va[f.componentType]);c.multiplyScalar(v)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new On;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function y0(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=od[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return rt.workingColorSpace!==ln&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${rt.workingColorSpace}" not supported.`),ss(n,e),e2(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?jb(n,e.targets,t):n})}var Ls={arma:"Arma",escudo:"Escudo",casco:"Cabeza",torso:"Cuerpo",botas:"Pies"},hd=[2,3],El=[0,1],ya=[0,1,2,3],At={espada:{s:"arma",v:[0],nv:1,t:0,atk:24,p:60},larga:{s:"arma",v:[0],nv:5,t:1,atk:30,p:420},vigia:{s:"arma",v:[0],nv:10,t:2,atk:37,p:1600},negra:{s:"arma",v:[0],nv:16,t:3,atk:46,p:5200},ballesta:{s:"arma",v:[1],nv:1,t:0,atk:24,p:60},caza:{s:"arma",v:[1],nv:5,t:1,atk:29,poder:1.06,p:420},asedio:{s:"arma",v:[1],nv:10,t:2,atk:36,poder:1.13,p:1600},real:{s:"arma",v:[1],nv:16,t:3,atk:44,poder:1.2,p:5200},brasa:{s:"arma",v:[2],nv:1,t:0,vara:[8,18],p:60},ascua:{s:"arma",v:[2],nv:5,t:1,vara:[13,25],poder:1.07,p:420},igneo:{s:"arma",v:[2],nv:10,t:2,vara:[20,35],poder:1.15,p:1600},volcan:{s:"arma",v:[2],nv:16,t:3,vara:[29,48],poder:1.24,p:5200},rama:{s:"arma",v:[3],nv:1,t:0,vara:[7,16],p:60},escarcha:{s:"arma",v:[3],nv:5,t:1,vara:[12,23],poder:1.07,p:420},glaciar:{s:"arma",v:[3],nv:10,t:2,vara:[18,33],poder:1.15,p:1600},invernal:{s:"arma",v:[3],nv:16,t:3,vara:[27,45],poder:1.24,p:5200},escudo:{s:"escudo",v:[0],nv:1,t:0,arm:1,def:.35,p:50},eshierro:{s:"escudo",v:[0],nv:6,t:1,arm:2,def:.45,p:480},estorre:{s:"escudo",v:[0],nv:12,t:2,arm:4,def:.58,p:2100},gorro:{s:"casco",v:ya,nv:1,arm:1,p:45},casco:{s:"casco",v:El,nv:3,arm:2,p:160},capucha:{s:"casco",v:hd,nv:6,arm:2,poder:1.03,p:420},yelmo:{s:"casco",v:El,nv:10,arm:4,p:1100},yelmoG:{s:"casco",v:ya,nv:8,arm:5,p:0,vende:900},cuero:{s:"torso",v:ya,nv:1,arm:2,p:90},malla:{s:"torso",v:El,nv:6,arm:5,p:560},tunica:{s:"torso",v:hd,nv:6,arm:4,poder:1.05,p:560},placas:{s:"torso",v:El,nv:12,arm:9,p:2600},manto:{s:"torso",v:hd,nv:12,arm:6,poder:1.1,p:2600},botas:{s:"botas",v:ya,nv:1,arm:1,p:60},grebas:{s:"botas",v:ya,nv:7,arm:2,p:460},viento:{s:"botas",v:ya,nv:9,arm:1,vel:1.12,p:2400}},M0=["espada","ballesta","brasa","rama"],ti={vida:{p:50,c:"v",a:[70,110]},mana:{p:56,c:"m",a:[50,80]},vidaG:{p:115,nv:8,c:"v",a:[170,250]},manaG:{p:93,nv:8,c:"m",a:[120,180]}},rs={cola:6,hueso:5,oxidada:28,sello:350,calabaza:2,flecha:1,vida:12,mana:14,vidaG:28,manaG:23},b0=n=>rs[n]||(At[n]?At[n].vende||Math.max(5,Math.round(At[n].p*.3)):0),S0=5,A0=(n,e)=>{let t=At[n],i=Math.max(t.p||900,120);return{oro:Math.round(i*[.25,.4,.65,1,1.5][e]/5)*5,hueso:[2,4,6,9,12][e],sello:e===4?1:0}},_a=(n,e)=>{let t=At[n];return{atk:t.atk?t.atk+e*2:0,vara:t.vara?t.vara.map(i=>Math.round(i*(1+e*.07))):null,arm:(t.arm||0)+(t.arm?e:0),def:t.def?t.def+e*.02:0,poder:(t.poder||1)+(t.s==="arma"&&t.v[0]!==0?e*.02:0),vel:t.vel||1}},w0=n=>50+n*25;var Bn=n=>document.getElementById(n),t2="#0b0d12",jt=n=>`<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="${t2}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${n}</g></svg>`,T0=(n,e)=>jt(`<path d="M16 6h8v8l7 10a7 7 0 0 1-6 11H15a7 7 0 0 1-6-11l7-10z" fill="#8fa3ad"/><path d="M12.5 21h15l2.500 4a5.500 5.500 0 0 1-5 7.500H15A5.500 5.500 0 0 1 10 25z" fill="${n}" stroke="none"/><path d="M14 25q2 5 6 5" fill="none" stroke="${e}" stroke-width="2"/><rect x="15" y="4" width="10" height="5" rx="1" fill="#8a5a2c"/>`),ud=(n,e,t,i)=>jt(`<path d="M31 4h5v5L18 27l-5-5z" fill="${n}"/><path d="M33 7L16 24" stroke="${e}" stroke-width="1.600"/><path d="M9 19l12 12" stroke-width="7"/><path d="M9 19l12 12" stroke="${t}" stroke-width="3.200"/><path d="M13 27l-7 7" stroke-width="7"/><path d="M13 27l-7 7" stroke="${i}" stroke-width="3"/>`),Cl=(n,e,t)=>jt(`<path d="M6 34L30 10" stroke-width="8"/><path d="M6 34L30 10" stroke="${n}" stroke-width="4.500"/><path d="M14 5c10-1 20 9 21 21" fill="none" stroke-width="7"/><path d="M14 5c10-1 20 9 21 21" fill="none" stroke="${e}" stroke-width="3.600"/><path d="M14 5L35 26" stroke="#d8cba8" stroke-width="1.400"/><path d="M36 4l-3 9-6-6z" fill="${t}"/>`),Ds=(n,e,t,i="")=>jt(`<path d="M7 35L25 15" stroke-width="7"/><path d="M7 35L25 15" stroke="${n}" stroke-width="3.400"/>${i}<circle cx="28" cy="11" r="7" fill="${e}"/><circle cx="26" cy="9" r="2.400" fill="${t}" stroke="none"/>`),E0=(n,e,t)=>jt(`<path d="M20 4l13 4v11c0 9-6 14-13 17C13 33 7 28 7 19V8z" fill="${n}"/><path d="M20 5v30M8 18h24" stroke="${e}" stroke-width="2.600"/><circle cx="20" cy="18" r="4.600" fill="${t}"/>`),Rl=(n,e,t="")=>jt(`<path d="M7 27V18C7 9 13 5 20 5s13 4 13 13v9l-5 6V22H12v11z" fill="${n}"/><path d="M20 5v17M7 21h26" stroke="${e}" stroke-width="2.200"/>${t}`),Do=(n,e,t="")=>jt(`<path d="M12 5l8 4 8-4 7 7-5 6v17H10V18l-5-6z" fill="${n}"/><path d="M20 9v26M10 24h20" stroke="${e}" stroke-width="2.200"/>${t}`),fd=(n,e)=>jt(`<path d="M9 6h9v17l7 5c5 1 8 2 8 6H9z" fill="${n}"/><path d="M9 12h9M9 30h23" stroke="${e}" stroke-width="2.400"/>`),C0=(n,e)=>jt(`<path d="M15 5h10v7l9 11a9 9 0 0 1-7 13H13A9 9 0 0 1 6 23l9-11z" fill="#8fa3ad"/><path d="M10 20h20l3 5a7 7 0 0 1-6 9H13a7 7 0 0 1-6-9z" fill="${n}" stroke="none"/><path d="M12 25q2 6 7 6" fill="none" stroke="${e}" stroke-width="2.200"/><path d="M14 3h12v6H14z" fill="#c8902c"/>`),ht={espada:{n:"Espada corta",i:jt('<path d="M31 5l4 0 0 4L18 26l-4-4z" fill="#a9b6bf"/><path d="M33 7L17 23" stroke="#e3ebef" stroke-width="1.500"/><path d="M10 20l10 10" stroke-width="7"/><path d="M10 20l10 10" stroke="#b98a35" stroke-width="3"/><path d="M13 27l-7 7" stroke-width="7"/><path d="M13 27l-7 7" stroke="#7a4722" stroke-width="3"/>')},escudo:{n:"Escudo de roble",i:jt('<path d="M20 4l13 4v11c0 9-6 14-13 17C13 33 7 28 7 19V8z" fill="#8a5427"/><path d="M20 4v32M7.500 19h25" stroke="#4c2c14" stroke-width="2"/><path d="M20 4l13 4v11c0 9-6 14-13 17C13 33 7 28 7 19V8z" fill="none"/><circle cx="20" cy="18" r="5" fill="#9aa7b0"/>')},casco:{n:"Casco de hierro",i:jt('<path d="M7 27V18C7 9 13 5 20 5s13 4 13 13v9l-5 6V22H12v11z" fill="#7d8a94"/><path d="M20 5v17M7 21h26" stroke="#4d5861" stroke-width="2.200"/>')},vida:{n:"Poci\xF3n de vida",m:1,i:T0("#c3352b","#ff9c86")},mana:{n:"Poci\xF3n de man\xE1",m:1,i:T0("#2f5fc4","#9cc0ff")},oro:{n:"Moneda de oro",m:1,i:jt('<ellipse cx="14" cy="28" rx="9" ry="5" fill="#c8902c"/><ellipse cx="14" cy="24" rx="9" ry="5" fill="#e8b545"/><ellipse cx="27" cy="25" rx="8" ry="4.500" fill="#c8902c"/><ellipse cx="27" cy="21" rx="8" ry="4.500" fill="#e8b545"/><ellipse cx="19" cy="15" rx="8" ry="4.500" fill="#f4cc66"/>')},flecha:{n:"Flecha",m:1,i:jt('<path d="M8 32L29 11" stroke-width="6"/><path d="M8 32L29 11" stroke="#9a6733" stroke-width="2.600"/><path d="M34 6l-3 11-8-8z" fill="#a9b6bf"/><path d="M6 28l6-1 1 7-6 1z" fill="#c0463a"/>')},calabaza:{n:"Calabaza",m:1,i:jt('<ellipse cx="12.500" cy="24" rx="8" ry="9" fill="#c96a1e"/><ellipse cx="27.500" cy="24" rx="8" ry="9" fill="#c96a1e"/><ellipse cx="20" cy="24" rx="7.500" ry="10" fill="#e58a33"/><path d="M20 14c0-4 2-6 5-7" stroke-width="6"/><path d="M20 14c0-4 2-6 5-7" stroke="#5f7a35" stroke-width="2.600"/>')},larga:{n:"Espada larga",i:ud("#b9c8d4","#f2f8fb","#d0a040","#5a3a80")},vigia:{n:"Hoja del vig\xEDa",i:ud("#7fa6d8","#dcecff","#e6c25a","#2c4a7a")},negra:{n:"Hoja negra",i:ud("#3a3d4c","#ff6a4a","#b03a2a","#20222c")},ballesta:{n:"Ballesta ligera",i:Cl("#8a5a2c","#a9b6bf","#cfd8de")},caza:{n:"Ballesta de caza",i:Cl("#6b4522","#c39a4a","#e9eef2")},asedio:{n:"Ballesta de asedio",i:Cl("#3c4a66","#8fb4e0","#e9f4ff")},real:{n:"Ballesta real",i:Cl("#7a2a2a","#f0c850","#fff2c0")},brasa:{n:"Bast\xF3n de brasas",i:Ds("#8a5a2c","#f0741c","#ffe08a")},ascua:{n:"Bast\xF3n de ascuas",i:Ds("#5a3a22","#ff5a2a","#ffd45e",'<path d="M20 12l-4-5M27 20l6 3" stroke="#d0a040" stroke-width="3"/>')},igneo:{n:"Bast\xF3n \xEDgneo",i:Ds("#4a2a4a","#e02a1a","#ffb05a",'<path d="M19 13l-5-7M26 21l8 4" stroke="#e6c25a" stroke-width="3.400"/>')},volcan:{n:"Cetro del volc\xE1n",i:Ds("#25232c","#ffb01c","#fff6cf",'<path d="M18 14l-7-7M26 22l9 6" stroke="#c0301a" stroke-width="4"/>')},rama:{n:"Rama helada",i:Ds("#6b4a2a","#7cc8f2","#f2fcff")},escarcha:{n:"Rama de escarcha",i:Ds("#4a5a3a","#5cb4e8","#eafaff",'<path d="M20 12l-5-3M27 20l4 5" stroke="#7fae5a" stroke-width="3"/>')},glaciar:{n:"B\xE1culo del glaciar",i:Ds("#3a5a6a","#3aa0f0","#ffffff",'<path d="M19 13l-5-7M26 21l8 4" stroke="#bfeaff" stroke-width="3.400"/>')},invernal:{n:"B\xE1culo invernal",i:Ds("#e4eef4","#8a7cf2","#ffffff",'<path d="M18 14l-7-7M26 22l9 6" stroke="#7fd8ff" stroke-width="4"/>')},eshierro:{n:"Escudo de hierro",i:E0("#6f7f8c","#3f4a54","#d0a040")},estorre:{n:"Escudo de la torre",i:E0("#2f4f8c","#d9b04a","#f2e2a0")},gorro:{n:"Gorro de cuero",i:Rl("#8a5a34","#573619")},capucha:{n:"Capucha encantada",i:Rl("#4a3a78","#b48cf0",'<circle cx="20" cy="13" r="3" fill="#7ff0ff"/>')},yelmo:{n:"Yelmo de la guardia",i:Rl("#9fb0bd","#d0a040")},yelmoG:{n:"Yelmo del Guardi\xE1n",i:Rl("#2f3f46","#7fae90",'<path d="M8 14L2 5l9 4M32 14l6-9-9 4" fill="#c9bfa0"/><path d="M13 24h5M22 24h5" stroke="#7ff0ff" stroke-width="3"/>')},cuero:{n:"Coraza de cuero",i:Do("#8a5a34","#573619")},malla:{n:"Cota de malla",i:Do("#8896a2","#55626e",'<path d="M13 15l3 3 3-3 3 3 3-3" stroke="#cfd8de" stroke-width="1.600" fill="none"/>')},tunica:{n:"T\xFAnica encantada",i:Do("#4a3a78","#b48cf0")},placas:{n:"Armadura de placas",i:Do("#b4c2cd","#d0a040")},manto:{n:"Manto arcano",i:Do("#7a2438","#f0c850",'<circle cx="20" cy="15" r="3" fill="#7ff0ff"/>')},botas:{n:"Botas de cuero",i:fd("#8a5a34","#573619")},grebas:{n:"Grebas de hierro",i:fd("#7d8a94","#3f4a54")},viento:{n:"Botas del viento",i:fd("#3f8a6a","#c9f7d8")},vidaG:{n:"Poci\xF3n grande de vida",m:1,i:C0("#d8261c","#ffb0a0")},manaG:{n:"Poci\xF3n grande de man\xE1",m:1,i:C0("#2450c8","#a8c8ff")},cola:{n:"Cola de rata",m:1,i:jt('<path d="M5 31c8 5 13-2 11-9s2-14 10-13 8 10 2 11" stroke-width="8" fill="none"/><path d="M5 31c8 5 13-2 11-9s2-14 10-13 8 10 2 11" stroke="#d98a86" stroke-width="4" fill="none"/>')},hueso:{n:"Hueso viejo",m:1,i:jt('<path d="M11 24L24 11a5 5 0 1 1 6-1 5 5 0 1 1-1 6L16 29a5 5 0 1 1-6 1 5 5 0 1 1 1-6z" fill="#e4d9bb"/><path d="M15 25L25 15" stroke="#b5a884" stroke-width="2"/>')},oxidada:{n:"Espada oxidada",i:jt('<path d="M31 5l4 0 0 4L18 26l-4-4z" fill="#9a6a45"/><path d="M33 7L17 23" stroke="#c79a6c" stroke-width="1.500"/><path d="M10 20l10 10" stroke-width="7"/><path d="M10 20l10 10" stroke="#6b5a45" stroke-width="3"/><path d="M13 27l-7 7" stroke-width="7"/><path d="M13 27l-7 7" stroke="#4d3423" stroke-width="3"/>')},sello:{n:"Sello del Guardi\xE1n",i:jt('<circle cx="20" cy="20" r="14" fill="#2c5f6b"/><circle cx="20" cy="20" r="9" fill="#123139"/><path d="M20 12v16M14 16l12 8M26 16l-12 8" stroke="#7ff0ff" stroke-width="2.400"/>')},carta:{n:"Carta de bienvenida",txt:"Bienvenido a Cenizas. Este casillero es tuyo: lo que guardes aqu\xED estar\xE1 en todos los dep\xF3sitos del reino. \u2014 El banquero",i:jt('<path d="M5 10h30v21H5z" fill="#d9c8a0"/><path d="M5 10l15 12 15-12" fill="none"/><circle cx="20" cy="24" r="4.500" fill="#a8302a"/>')}},Si={moch:16,cofre:40,alm:40,band:20},I0="cenizas-deposito-1",P0=()=>({moch:[["gorro",1],["vida",12],["mana",8],["oro",150],["flecha",60],["calabaza",3]],cofre:[],alm:[],band:[["carta",1]]}),n2=n=>n&&Object.keys(Si).every(e=>Array.isArray(n[e])&&n[e].length<=Si[e]&&n[e].every(t=>Array.isArray(t)&&Object.hasOwn(ht,t[0])&&Number.isInteger(t[1])&&t[1]>0)),Qe;try{Qe=JSON.parse(localStorage.getItem(I0))}catch{}n2(Qe)||(Qe=P0());Number.isFinite(Qe.banco)&&Qe.banco>=0||(Qe.banco=0);Qe.banco=Math.floor(Qe.banco);var as=()=>{try{localStorage.setItem(I0,JSON.stringify(Qe))}catch{}},dd={cofre:["Cofre","Guarda de todo"],alm:["Almac\xE9n","Solo lo que se apila"],band:["Bandeja","Cartas, paquetes y compras"],merc:["Mercado","Comprar y vender"]},ni="cofre",Il=!1,Ma=n=>{Bn("dmsg").textContent=n};function pd(n,e,t){let i=Qe[n]&&Qe[n][t];if(!i)return!1;let s=ht[i[0]];if(e==="alm"&&!s.m)return Ma(s.n+" no se apila: va en el Cofre."),!1;if(e==="band"||e==="merc")return Ma(e==="band"?"En la Bandeja solo recibes. Guarda en Cofre o Almac\xE9n.":"El mercado abre con el modo online."),!1;let r=s.m&&Qe[e].find(a=>a[0]===i[0]);return!r&&Qe[e].length>=Si[e]?(Ma(e==="moch"?"Tu mochila est\xE1 llena.":"No queda espacio."),!1):(Qe[n].splice(t,1),r?r[1]+=i[1]:Qe[e].push(i),as(),Ma(s.txt&&e==="moch"?s.txt:(e==="moch"?"Sacaste: ":"Guardaste: ")+s.n+(i[1]>1?" \xD7"+i[1]:"")),!0)}function R0(n,e,t){n.textContent="";for(let i=0;i<t;i++){let s=Qe[e][i],r=document.createElement(s?"button":"div");r.className="hu",s&&(r.innerHTML=ht[s[0]].i+(s[1]>1?`<b>${s[1]}</b>`:s[2]?`<b>+${s[2]}</b>`:""),r.title=ht[s[0]].n,r.setAttribute("aria-label",(e==="moch"?"Guardar ":"Sacar ")+ht[s[0]].n+(s[1]>1?", "+s[1]:"")),r.onclick=()=>{pd(e,e==="moch"?ni:"moch",i),md()}),n.append(r)}}function md(){document.querySelectorAll("#dtabs button").forEach(e=>e.setAttribute("aria-selected",e.dataset.t===ni)),Bn("dsub").textContent=dd[ni][1]+(ni==="merc"?"":` \xB7 ${Qe[ni].length}/${Si[ni]}`);let n=ni==="merc";Bn("dg").hidden=n,Bn("dmer").hidden=!n,n||R0(Bn("dg"),ni,Math.max(Qe[ni].length,Si[ni])),Bn("dmo").textContent=`Mochila \xB7 ${Qe.moch.length}/${Si.moch}`,R0(Bn("dm"),"moch",Si.moch)}for(let n in dd){let e=document.createElement("button");e.textContent=dd[n][0],e.dataset.t=n,e.setAttribute("role","tab"),e.onclick=()=>{ni=n,Ma(""),md()},Bn("dtabs").append(e)}var tn={get abierta(){return Il},abre(n){Il=!0,ni="cofre",Bn("dtit").textContent="Casillero "+n,Ma("Toca un objeto para guardarlo o sacarlo."),md(),Bn("dep").hidden=!1,Bn("dv").focus({preventScroll:!0})},cierra(){Il&&(Il=!1,Bn("dep").hidden=!0)},datos:()=>Qe,reinicia(){Qe=P0(),as()}};Bn("dx").onclick=()=>tn.cierra();addEventListener("keydown",n=>{n.key==="Escape"&&tn.cierra()});var gt=n=>Qe.moch.reduce((e,t)=>e+(t[0]===n?t[1]:0),0),Ai=(n,e=1)=>{if(gt(n)<e)return!1;for(let t=Qe.moch.length-1;t>=0&&e>0;t--){let i=Qe.moch[t];if(i[0]!==n)continue;let s=Math.min(e,i[1]);i[1]-=s,e-=s,i[1]<1&&Qe.moch.splice(t,1)}return as(),!0},L0=n=>Ai(n,1),gd=n=>{let e=Qe.moch.splice(n,1)[0];return as(),e},xd=n=>Qe.moch.length<Si.moch||!!(ht[n].m&&Qe.moch.some(e=>e[0]===n)),Ns=(n,e,t)=>{let i=ht[n],s=i.m&&Qe.moch.find(r=>r[0]===n);if(s)s[1]+=e;else{if(Qe.moch.length>=Si.moch)return!1;Qe.moch.push(t?[n,e,t]:[n,e])}return as(),!0},ba=()=>Qe.moch,Pl=Si.moch,No=()=>Qe.banco,ur=()=>gt("oro")+Qe.banco,Uo=n=>{if(ur()<n)return!1;let e=Math.min(n,gt("oro"));return e&&Ai("oro",e),Qe.banco-=n-e,as(),!0},Ll=n=>{Ns("oro",n)||(Qe.banco+=n,as())},D0=n=>(n=Math.min(n,gt("oro")),n<1?0:(Ai("oro",n),Qe.banco+=n,as(),n)),N0=n=>(n=Math.min(n,Qe.banco),n<1?0:Ns("oro",n)?(Qe.banco-=n,as(),n):-1);var $d={};Qg($d,{ENEM:()=>An,anima:()=>yn,arranca:()=>Yd,avanzaCombate:()=>qd,aviso:()=>mn,cambia:()=>Wd,cercano:()=>pg,estaMuerto:()=>wr,lanzaHechizo:()=>Ud,lanzaId:()=>_g,letrerosCombate:()=>Zo,libro:()=>hs,mmaxDe:()=>q2,objetivo:()=>M2,pintaHud:()=>_n,pocion:()=>Ca,postura:()=>eh,prueba:()=>$2,rearma:()=>zd,revive:()=>bg,ritmo:()=>th,rumbo:()=>Gd,sacos:()=>Y2,sacude:()=>Vd,sala:()=>Fd,segura:()=>Pa,suelta:()=>Yo,suelto:()=>Hd,toca:()=>kd,traeMonstruos:()=>Bd,viste:()=>dg,vmaxDe:()=>X2});var yd=(n,e)=>n+Math.random()*(e-n),Fo=(n,e)=>Math.floor(yd(n,e+1)),Pt=[{n:"Caballero",arma:"Espada",vida:170,vn:15,mana:55,mn:5,rv:1.2,rm:1,atk:10,arm:7,esc:1,alc:1.35,b:{arma:1.1,escudo:1.1,magia:3}},{n:"Palad\xEDn",arma:"Ballesta",vida:150,vn:10,mana:60,mn:15,rv:1,rm:1.4,atk:10,arm:6,esc:0,alc:5.6,dist:1,b:{arma:1.1,escudo:1.1,magia:1.4}},{n:"Mago",arma:"Bast\xF3n",vida:125,vn:5,mana:75,mn:30,rv:.6,rm:2,arm:4,esc:0,alc:5.2,vara:[8,18],b:{arma:2,escudo:1.5,magia:1.1}},{n:"Druida",arma:"Bast\xF3n",vida:130,vn:5,mana:75,mn:30,rv:.7,rm:2,arm:4,esc:0,alc:5.2,vara:[7,16],b:{arma:1.8,escudo:1.5,magia:1.1}}],fr=n=>n.n/5,wi=(n,e)=>(t,i)=>[fr(t)+(t.arma[0]+i.atk)*n,fr(t)+(t.arma[0]+i.atk)*e],Ht=(n,e,t,i)=>(s,r)=>[(fr(s)+s.magia[0]*n+e)*(r.poder||1),(fr(s)+s.magia[0]*t+i)*(r.poder||1)],dr=[[{id:"golpe",n:"Golpe brutal",mana:15,niv:1,cd:4,alc:1.45,t:"uno",f:wi(.55,1.15)},{id:"cura",n:"Cerrar heridas",mana:20,niv:1,cd:1.5,t:"cura",f:Ht(4,25,7.95,51)},{id:"giro",n:"Giro de acero",mana:25,niv:2,cd:5,rad:2.1,t:"yo",f:wi(.4,.95)},{id:"espadav",n:"Espada voladora",mana:20,niv:4,cd:5,alc:5,t:"uno",f:wi(.5,1)},{id:"carga",n:"Carga",mana:25,niv:6,cd:14,t:"bufo",b:"prisa",s:7,x:"corres mucho m\xE1s r\xE1pido"},{id:"desafio",n:"Desaf\xEDo",mana:25,niv:8,cd:16,rad:5.5,t:"bufo",b:"reto",s:8,x:"los enemigos cercanos van contra ti y te hacen 40 % menos da\xF1o"},{id:"tajo",n:"Tajo sangriento",mana:30,niv:10,cd:6,alc:2.3,ang:1.05,t:"cono",f:wi(.55,1.1),dot:[5,.13,"sangra"]},{id:"furia",n:"Furia de sangre",mana:40,niv:13,cd:26,t:"bufo",b:"fuerza",s:12,x:"35 % m\xE1s da\xF1o"},{id:"rompe",n:"Rompesuelos",mana:50,niv:16,cd:10,rad:3.1,t:"yo",f:wi(.6,1.2),aturde:1.8},{id:"aniquila",n:"Aniquilaci\xF3n",mana:65,niv:20,cd:18,alc:1.6,t:"uno",f:wi(1.9,3.2)}],[{id:"santo",n:"Virote sagrado",mana:20,niv:1,cd:2,alc:5.6,t:"uno",f:Ht(1.8,14,3,24)},{id:"cura",n:"Luz sanadora",mana:20,niv:1,cd:1.5,t:"cura",f:Ht(4,22,7,42)},{id:"lluvia",n:"Lluvia de virotes",mana:35,niv:2,cd:5,alc:5.6,rad:1.9,t:"zona",f:wi(.4,.9)},{id:"etereo",n:"Lanza et\xE9rea",mana:18,niv:4,cd:3,alc:6,t:"uno",f:wi(.5,1)},{id:"paso",n:"Paso ligero",mana:30,niv:6,cd:14,t:"bufo",b:"prisa",s:8,x:"corres mucho m\xE1s r\xE1pido"},{id:"triple",n:"Disparo triple",mana:40,niv:8,cd:6,alc:5.8,t:"varios",k:3,f:wi(.4,.8)},{id:"gracia",n:"Gracia divina",mana:65,niv:10,cd:5,t:"cura",f:Ht(7,60,11,100)},{id:"halcon",n:"Ojo de halc\xF3n",mana:50,niv:13,cd:26,t:"bufo",b:"ojo",s:12,x:"35 % m\xE1s da\xF1o y nunca fallas"},{id:"perfora",n:"Virote perforante",mana:55,niv:16,cd:7,alc:7,anc:.75,t:"linea",f:wi(.9,1.7)},{id:"caldera",n:"C\xEDrculo sagrado",mana:100,niv:20,cd:9,rad:3.3,t:"yo",f:Ht(5,40,8,72)}],[{id:"llama",n:"Llamarada",mana:20,niv:1,cd:2,alc:5.2,t:"uno",f:Ht(1.4,12,2.2,22)},{id:"cura",n:"Aliento c\xE1lido",mana:20,niv:1,cd:1.5,t:"cura",f:Ht(1.8,14,3.2,24)},{id:"estallido",n:"Estallido de fuego",mana:40,niv:2,cd:4,alc:5.2,rad:2.1,t:"zona",f:Ht(1.8,16,3,30)},{id:"cadena",n:"Rel\xE1mpago en cadena",mana:35,niv:4,cd:4,alc:5.4,t:"cadena",k:3,f:Ht(1.6,14,2.5,26)},{id:"manto",n:"Escudo de man\xE1",mana:50,niv:6,cd:24,t:"bufo",b:"manto",s:16,x:"el da\xF1o gasta tu man\xE1 en vez de tu vida"},{id:"ola",n:"Ola de fuego",mana:55,niv:8,cd:6,alc:4.6,ang:.62,t:"cono",f:Ht(2.2,18,3.6,34),dot:[4,.12,"quema"]},{id:"viento",n:"Viento arcano",mana:45,niv:10,cd:14,t:"bufo",b:"prisa",s:9,x:"corres mucho m\xE1s r\xE1pido"},{id:"haz",n:"Gran haz de energ\xEDa",mana:80,niv:13,cd:7,alc:7.2,anc:.85,t:"linea",f:Ht(3,28,4.8,52)},{id:"sombra",n:"Toque de sombra",mana:75,niv:16,cd:9,alc:5,t:"uno",f:Ht(4.4,46,7,80)},{id:"meteoros",n:"Lluvia de meteoros",mana:170,niv:20,cd:22,alc:5.4,rad:4.2,t:"zona",f:Ht(5,55,8,95)}],[{id:"hielo",n:"Lanza de hielo",mana:20,niv:1,cd:2,alc:5.2,t:"uno",f:Ht(1.4,10,2.2,18),frena:2.5},{id:"cura",n:"Savia de la tierra",mana:25,niv:1,cd:1.5,t:"cura",rad:3.2,f:Ht(3.2,26,5.6,44)},{id:"ventisca",n:"Ventisca",mana:40,niv:2,cd:4,rad:2.6,t:"yo",f:Ht(1.6,12,2.7,24),frena:4},{id:"zarza",n:"Zarza venenosa",mana:25,niv:4,cd:4,alc:5.2,t:"uno",f:Ht(1.2,9,1.9,17),dot:[7,.24,"envenena"]},{id:"raices",n:"Ra\xEDces",mana:35,niv:6,cd:10,alc:5.4,rad:1.7,t:"zona",f:Ht(.9,6,1.4,11),raiz:4},{id:"bosque",n:"Abrazo del bosque",mana:75,niv:8,cd:6,t:"cura",rad:4.4,f:Ht(5.5,55,9,92)},{id:"escarcha",n:"Ola de escarcha",mana:50,niv:10,cd:6,alc:4.6,ang:.62,t:"cono",f:Ht(2,16,3.3,30),frena:4},{id:"ciervo",n:"Esp\xEDritu del ciervo",mana:45,niv:13,cd:14,t:"bufo",b:"prisa",s:9,x:"corres mucho m\xE1s r\xE1pido"},{id:"brotes",n:"Brotes de vida",mana:85,niv:16,cd:22,rad:4.4,t:"bufo",b:"brota",s:10,x:"t\xFA y tus aliados cercanos recuperan vida cada segundo"},{id:"invierno",n:"Invierno eterno",mana:180,niv:20,cd:22,rad:4.4,t:"yo",f:Ht(4.6,50,7.4,86),frena:5}]],Us=6,pr=n=>Math.round((((n-6)*n+17)*n-12)/6*100),i2={arma:50,escudo:100},Dl=(n,e,t)=>n==="magia"?400*Math.pow(t.b.magia,e):(t.dist&&n==="arma"?30:i2[n])*Math.pow(t.b[n],e-10),U0="cenizas-heroes-1",s2=n=>({exp:0,n:1,v:Pt[n].vida,m:Pt[n].mana,arma:[10,0],escudo:[10,0],magia:[0,0]}),Oo=n=>typeof n=="number"&&isFinite(n)&&n>=0,r2=n=>n&&Oo(n.exp)&&n.exp<1e12&&["arma","escudo","magia"].every(e=>Array.isArray(n[e])&&Oo(n[e][0])&&n[e][0]<400&&Oo(n[e][1]))&&Oo(n.v)&&Oo(n.m),Gt;try{Gt=JSON.parse(localStorage.getItem(U0))}catch{}Gt=Pt.map((n,e)=>Array.isArray(Gt)&&r2(Gt[e])?Gt[e]:s2(e));var Cn=(n,e)=>Pt[e].vida+Pt[e].vn*(n.n-1),mi=(n,e)=>Pt[e].mana+Pt[e].mn*(n.n-1),_d=n=>{for(;n.exp>=pr(n.n+1);)n.n++;for(;n.n>1&&n.exp<pr(n.n);)n.n--};Gt.forEach((n,e)=>{n.exp=Math.floor(n.exp),n.n=1,_d(n),n.v=Math.min(n.v,Cn(n,e)),n.m=Math.min(n.m,mi(n,e)),n.v<1&&(n.v=Cn(n,e),n.m=mi(n,e))});Gt.forEach((n,e)=>{let t=dr[e].map(s=>s.id),i=Array.isArray(n.barra)?n.barra.slice(0,Us).map((s,r,a)=>t.includes(s)&&a.indexOf(s)===r?s:null):[];for(;i.length<Us;)i.push(null);Array.isArray(n.barra)||dr[e].filter(s=>s.niv<=n.n).slice(0,Us).forEach((s,r)=>i[r]=s.id),n.barra=i});var zo=(n,e)=>dr[n].find(t=>t.id===Gt[n].barra[e]);function O0(n,e,t){let i=Gt[n].barra,s=i.indexOf(t);s===e?i[e]=null:(s>=0&&(i[s]=i[e]),i[e]=t),Rn()}Gt.forEach((n,e)=>{let t=n.eq&&typeof n.eq=="object"?n.eq:null,i={};for(let s of["arma","escudo","casco","torso","botas"]){let r=t&&t[s];i[s]=Array.isArray(r)&&At[r[0]]&&At[r[0]].s===s&&At[r[0]].v.includes(e)?[r[0],Math.max(0,Math.min(5,r[1]|0))]:null}i.arma||(i.arma=[M0[e],0]),!t&&e===0&&(i.escudo=["escudo",0]),n.eq=i,n.ben=Math.max(0,Math.min(5,n.ben|0))});var vd=[],os=n=>vd[n]||(vd[n]=(()=>{let e=Object.create(Pt[n]);e.poder=1,e.vel=1,e.def=0;let t=Pt[n].arm;for(let i in Gt[n].eq){let s=Gt[n].eq[i];if(!s)continue;let r=_a(...s);r.atk&&(e.atk=r.atk),r.vara&&(e.vara=r.vara),t+=r.arm,e.poder*=r.poder,e.vel*=r.vel,r.def&&(e.def=r.def)}return e.arm=t,e})()),Aa=(n,e,t)=>{Gt[n].eq[e]=t,vd[n]=null,Rn()},Mt=Gt,Rn=()=>{try{localStorage.setItem(U0,JSON.stringify(Gt))}catch{}},Sa=[];function F0(n,e){let t=Gt[n],i=t.n;t.exp+=e,_d(t),t.n>i&&(t.v=Cn(t,n),t.m=mi(t,n)),Sa.length=0;for(let s of dr[n])if(s.niv>i&&s.niv<=t.n){Sa.push(s);let r=t.barra.indexOf(null);r>=0&&!t.barra.includes(s.id)&&(t.barra[r]=s.id)}return t.n-i}function z0(n,e,t=1){let i=Gt[n],s=i[e];s[1]+=t;let r=0;for(;s[1]>=Dl(e,s[0],Pt[n]);)s[1]-=Dl(e,s[0],Pt[n]),s[0]++,r++;return r}function Md(n){let e=Gt[n],t=os(n);if(t.vara)return Fo(...t.vara)+Math.round(fr(e));if(t.dist&&Math.random()<.1)return null;let i=(t.dist?.09:.085)*t.atk*e.arma[0]+fr(e);return Math.round(yd(fr(e),i))}function bd(n,e,t=1){let[i,s]=e.f(Gt[n],os(n));return Math.round(yd(i,s)*t)}function B0(n,e,t,i=1,s=!1){let r=Gt[n],a=os(n),o=t?Fo(...t):Fo(0,e);a.def&&(o-=Fo(0,Math.round(r.escudo[0]*a.def)));let c=a.arm>14?14+(a.arm-14)*.4:a.arm;o-=Fo(Math.floor(c/2),Math.floor(c))*.5,o=Math.max(0,Math.round(o*i));let l=o;if(s){let h=Math.min(r.m,l);r.m-=h,l-=h}return r.v=Math.max(0,r.v-l),o}function k0(n){let e=Gt[n],t=e.n,i=e.ben,s=.1*(1-.15*i),r=Math.floor(e.exp*s);e.exp-=r;for(let a of["arma","escudo","magia"])e[a][1]*=1-s;return _d(e),e.v=Cn(e,n),e.m=mi(e,n),e.ben=0,Rn(),{exp:r,niv:t-e.n,ben:i,oro:.2*(1-.15*i)}}var Fl=340,X={CHISPA:0,ANILLO:1,TAJO:2,FUEGO:3,VIROTE:4,HIELO:5,DESTELLO:6,COLUMNA:7,MARCO:8,HUMO:9,CRUZ:10,COPO:11,RAYO:12,HAZ:13,ESPINA:14,SOMBRA:15,ESPADA:16,BURBUJA:17,HOJA:18,GRIETA:19,PIEDRA:20,CRUZTAJO:21,LANZA:22,ALAS:23,OJO:24,SELLO:25,CALAVERA:26,ASTAS:27},Bo=[],Sd=[],Os=new vl;Os.setAttribute("position",new St(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));Os.setIndex([0,1,2,0,2,3]);var Nl=new pi(new Float32Array(Fl*3),3),Ul=new pi(new Float32Array(Fl*4),4),Ol=new pi(new Float32Array(Fl*4),4);for(let n of[Nl,Ul,Ol])n.setUsage(e0);Os.setAttribute("aP",Nl);Os.setAttribute("aS",Ul);Os.setAttribute("aC",Ol);Os.instanceCount=0;var V0=new cn({transparent:!0,depthTest:!1,depthWrite:!1,blending:vf,blendSrc:yf,blendDst:uo,uniforms:{t:{value:0}},vertexShader:"attribute vec3 aP;attribute vec4 aS,aC;varying vec2 q;varying vec4 c;varying float k;void main(){q=position.xy;c=aC;k=aS.w;float a=aS.z,s=sin(a),o=cos(a);vec2 d=position.xy*aS.xy*.5;d=vec2(d.x*o-d.y*s,d.x*s+d.y*o);vec4 v=viewMatrix*vec4(aP,1.);v.xy+=d;gl_Position=projectionMatrix*v;}",fragmentShader:`precision highp float;varying vec2 q;varying vec4 c;varying float k;uniform float t;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.2)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){ float r=length(q),u=c.a,A=atan(q.y,q.x); vec3 C=c.rgb,o=vec3(0.); float a=0.; int m=int(k+.5);
 if(m==0){ float f=step(r,1.-u*.5); o=mix(C,vec3(1.),step(r,.45)*.75)*f*(1.-u); a=f*(1.-u)*.75; }
 else if(m==1){ float w=.13*(1.-u*.6); float f=smoothstep(1.,.96,r)*smoothstep(1.-w-.06,1.-w,r); o=C*f*(1.-u*u); a=f*.35*(1.-u); }
 else if(m==2){ // barrido en media luna
   float ar=(A+2.2)/4.4, ca=u*1.55; float w=smoothstep(ca,ca-.10,ar)*smoothstep(ca-.75,ca,ar)*step(0.,ar)*step(ar,1.); float R=smoothstep(1.,.95,r)*smoothstep(.98-.48*w,1.-.42*w,r); float f=w*R; o=mix(C,vec3(1.),smoothstep(.80,.92,r)*.85)*f; a=f*.55; }
 else if(m==3){ // llama viva
   float n=ns(q*2.6+vec2(-t*9.,t*2.)); vec2 p=q; p.x=p.x*.72+.18; float d=length(p*vec2(1.,1.25+max(0.,-q.x)*.8))+(n-.5)*.55*smoothstep(.5,-1.,q.x); float e=step(d,.62); o=mix(vec3(.85,.16,.03),vec3(1.,.50,.08),step(d,.48));o=mix(o,vec3(1.,.86,.35),step(d,.33));o=mix(o,vec3(1.,1.,.85),step(d,.17)); o*=e; a=e; float gl=exp(-r*r*4.)*.5; o+=vec3(1.,.35,.08)*gl*(1.-e)*smoothstep(1.,.7,r); }
 else if(m==4){ float y=abs(q.y),x=q.x; float cu=step(y,.16)*step(-.75,x)*step(x,.62); float pt=step(y,.42*(1.-(x-.5)/.5))*step(.5,x); float pl=step(y,.5*(1.-abs(x+.72)/.2))*step(-.92,x)*step(x,-.52); float f=max(max(cu,pt),pl); float b=max(max(step(y,.34)*step(-.8,x)*step(x,.62),step(y,.62*(1.-(x-.44)/.56))*step(.44,x)),step(y,.75*(1.-abs(x+.72)/.27))); o=mix(vec3(.03,.035,.055),mix(C,vec3(.95,.97,1.),pt),f)*max(b,f); a=max(b,f); }
 else if(m==5){ float d=abs(q.y)*1.0+abs(q.x)*.95; float w=abs(q.y)/max(.001,(1.-abs(q.x+.2))); float f=step(d,.80),b=step(d,.98); vec3 z=mix(C,vec3(.92,.99,1.),step(q.y,.02)*.65); z=mix(z,C*.62,step(.0,q.y)*step(.42,abs(q.y)/max(.05,.80-abs(q.x)*.95))); o=mix(vec3(.05,.10,.18),z,f)*b; a=b; }
 else if(m==6){ vec2 p=abs(q); float s=p.x*p.y*22.+r*r*1.1; float f=step(s,(1.-u)*.95); o=mix(C,vec3(1.),step(s,(1.-u)*.4))*f; a=f*.6; float gl=exp(-r*r*5.)*(1.-u)*.6; o+=C*gl*(1.-f); }
 else if(m==7){ float x=abs(q.x),v=q.y*.5+.5; float e=(1.-u)*smoothstep(0.,.08,v)*smoothstep(1.,.35,v); float f=(smoothstep(1.,.2,x)*.35+step(x,.55)*.25+step(x,.22)*.35)*e; float ry=step(.93,ns(vec2(q.x*9.,q.y*3.-t*6.)))*step(x,.8)*e; o=C*f+ry*vec3(1.); a=f*.25; }
 else if(m==8){ vec2 p=abs(q); float w=.085; float e=step(max(p.x,p.y),.93)*step(.93-w,max(p.x,p.y))*step(.52,min(p.x,p.y)); float b=step(max(p.x,p.y),.985)*step(.93-w-.055,max(p.x,p.y))*step(.465,min(p.x,p.y)); o=C*e; a=max(b*.8,e); }
 else if(m==9){ float n=ns(q*2.2+c.rg*9.+u); float d=r+(n-.5)*.5; float f=step(d,.75-u*.25)*(1.-u); o=mix(C*.75,C,step(q.y*.6+n*.4,.35))*f; a=f; }
 else if(m==10){ vec2 p=abs(q); float f=step(min(p.x,p.y),.24)*step(max(p.x,p.y),.80),b=step(min(p.x,p.y),.40)*step(max(p.x,p.y),.97); float v=1.-u*u; o=mix(vec3(.02,.08,.04),mix(C,vec3(1.),step(q.x+(-q.y),-.2)*.5),f)*b*v; a=b*v; }
 else if(m==12){ float x=q.x*4.,sd=floor(t*22.)+k; float y0=(ns(vec2(x*1.3+sd*7.1,sd))-.5)*1.1*(1.-q.x*q.x)+(ns(vec2(x*4.+sd*3.7,sd*2.))-.5)*.5*(1.-q.x*q.x); float d=abs(q.y-y0); float f=step(d,.075),b=smoothstep(.55,.0,d); float y1=y0+(ns(vec2(x*2.+sd*5.,9.))-.5)*1.2; float f2=step(abs(q.y-y1),.03)*step(.35,ns(vec2(x*2.,sd))); o=vec3(1.)*max(f,f2)+C*b*.75; o*=1.-u*.5; a=max(f,b*.25); }
 else if(m==13){ float e=1.-u; float y=abs(q.y); float w=.72+.10*sin(q.x*26.-t*34.); float cp=smoothstep(1.,.93,abs(q.x)); float f=smoothstep(w,w-.12,y),i=smoothstep(.36,.26,y); o=(C*f*.9+vec3(1.)*i*.9+C*exp(-y*y*2.5)*.35)*e*cp; a=max(f*.45,i*.8)*e*cp; }
 else if(m==14){ float x=q.x*.5+.5; float y0=sin(x*9.)*.22*(1.-x*.3); float w=.24*(1.-x)+.03; float d=abs(q.y-y0); float f=step(d,w),b=step(d,w+.13); float tn=fract(x*5.); float th=step(abs(q.y-y0-sign(sin(floor(x*5.)*3.14+1.57))*(w+.16*(1.-tn))),.10*(1.-abs(tn-.3)*1.6))*step(.08,x)*step(x,.9); f=max(f,th);b=max(b,step(.01,th)); float v=1.-smoothstep(.82,1.,u); o=mix(vec3(.03,.05,.04),C*(q.y>y0?1.25:.75),f)*b*v; a=b*v; }
 else if(m==15){ float n=ns(q*3.+vec2(t*3.,-t*5.)); float d=r+(n-.5)*.5; float f=step(d,.72),i=step(d,.42); o=mix(C*.85,vec3(.05,.01,.09),i)*f; o=mix(o,vec3(1.,.9,1.),step(length(q-vec2(-.12,.14)),.10)*f); float gl=exp(-r*r*3.2)*.55*(1.-f); o+=C*gl; float v=1.-u*u; o*=v; a=f*v; }
 else if(m==16){ float x=q.x,y=abs(q.y); float h=step(y,.12*(1.-smoothstep(.72,.95,x)))*step(-.30,x)*step(x,.95); float g=step(abs(x+.34),.06)*step(y,.34); float p=step(y,.07)*step(-.82,x)*step(x,-.34); float b=max(max(step(y,.20*(1.-smoothstep(.78,1.,x))+.02)*step(-.34,x)*step(x,.99),step(abs(x+.34),.13)*step(y,.42)),step(y,.15)*step(-.90,x)*step(x,-.3)); o=vec3(.03,.035,.055)*b; o=mix(o,mix(C,vec3(1.),step(q.y,.0)*.5),h);o=mix(o,vec3(.85,.62,.25),g);o=mix(o,vec3(.45,.25,.15),p); a=b; }
 else if(m==17){ float e=smoothstep(1.,.95,r); float f=smoothstep(.70,.97,r)*e; float gl=step(length(q-vec2(-.42,.48)),.12)+step(length(q-vec2(-.25,.64)),.06); float hx=step(.93,ns(q*7.+vec2(0.,-t*2.)))*e; float v=1.-u*u; o=(C*(f*.85+.13*e)+vec3(1.)*(gl*.7+hx*.35))*v; a=(f*.30+gl*.4)*v; }
 else if(m==18){ vec2 p=q; float w=.42*(1.-p.x*p.x); float f=step(abs(p.y),w)*step(abs(p.x),.92),b=step(abs(p.y),w+.13)*step(abs(p.x),.99); o=mix(vec3(.03,.06,.03),C*(p.y>0.?1.2:.8),f)*b; o=mix(o,vec3(.85,1.,.7),step(abs(p.y),.05)*f*.6); float v=1.-smoothstep(.7,1.,u); o*=v;a=b*v; }
 else if(m==19){ float x=q.x*.5+.5; float y0=(ns(vec2(x*7.+C.r*9.,k+floor(c.g*50.)))-.5)*1.1; float w=.30*(1.-x)*(1.-u*.4)+.03; float d=abs(q.y-y0); float f=step(d,w),i=step(d,w*.45); float v=1.-u*u; o=mix(vec3(.05,.04,.05),C*1.1,i*(1.-u))*f*v; a=f*v*.92; }
 else if(m==20){ float d=max(abs(q.x)*.9+abs(q.y)*.35,abs(q.y)*.95); float f=step(d,.68),b=step(d,.92); o=mix(vec3(.03,.035,.05),C*(q.y+q.x*.4>0.?1.25:.7),f)*b; float v=1.-smoothstep(.8,1.,u); o*=v;a=b*v; }
 else if(m==21){ vec2 p=abs(vec2(q.x+q.y,q.x-q.y))*.7071; float g=min(p.x,p.y),l=max(p.x,p.y); float w=.16*(1.-l)*(1.-u); float f=step(g,w),i=step(g,w*.45); o=(C*f+vec3(1.)*i)*(1.-u*.4); a=f*(1.-u)*.9; o+=C*exp(-g*g*30.)*(1.-l)*(1.-u)*.6; }
 else if(m==22){ float x=q.x,y=abs(q.y); float s=step(y,.09)*step(-.95,x)*step(x,.45); float p=step(y,.42*(1.-(x-.38)/.58))*step(.38,x)*step(x,.96); float f=max(s,p); float gl=exp(-y*y*9.)*smoothstep(-1.,.4,x)*smoothstep(1.,.85,abs(x)); o=mix(C,vec3(1.),.6)*f+C*gl*.55*(1.-f); a=f*.7; }
 else if(m==23){ vec2 p=vec2(abs(q.x),q.y); float v=(1.-u)*smoothstep(0.,.15,u+.1); float f=0.; for(int i=0;i<5;i++){float j=float(i);vec2 a0=vec2(.10+.02*j,.10-.14*j);float an=.95-.33*j;vec2 d=p-a0;vec2 z=vec2(d.x*cos(an)+d.y*sin(an),-d.x*sin(an)+d.y*cos(an));float L=.92-.13*j;float w=.105*sqrt(max(0.,z.x/L))*(1.3-z.x/L);f=max(f,step(abs(z.y),w)*step(0.,z.x)*step(z.x,L)*(1.-.09*j));} o=mix(C,vec3(1.),.45)*f*v; a=f*v*.55; }
 else if(m==24){ float w=1.-q.x*q.x; float f=step(abs(q.y),w*.85),b=step(abs(q.y),w*.85+.16); float i=step(length(q*vec2(1.4,1.)),.55),pu=step(length(q*vec2(3.4,1.)),.50); float v=1.-u*u; o=mix(C,vec3(1.,.97,.85),f); o=mix(o,C*.85,i*f);o=mix(o,vec3(.05,.03,.02),pu*f); o*=b*v; a=b*v; }
 else if(m==25){ float v=smoothstep(0.,.12,u)*(1.-smoothstep(.65,1.,u)); float ro=A+t*.8; float f=step(abs(r-.94),.030)+step(abs(r-.78),.018)+step(abs(r-.40),.018); float g=step(.55,fract(ro*3.8197))*step(abs(r-.86),.045); float st=1e3; for(int i=0;i<3;i++){float an=-t*.6+float(i)*2.0944;vec2 n=vec2(cos(an),sin(an));st=min(st,abs(dot(q,n)-.39));st=min(st,abs(dot(q,n)+.39));} f+=step(st,.014)*step(r,.78)*step(.0,r); f=min(1.,f+g); o=(C*f*.72+C*.07*step(r,.95))*v; a=f*v*.30; }
 else if(m==26){ float v=1.-u*u; vec2 p=vec2(abs(q.x),q.y); float h=step(length((p-vec2(0.,.18))*vec2(1.,1.08)),.66); float j=step(p.x,.36)*step(-.78,p.y)*step(p.y,-.2); float f=max(h,j); float ey=step(length((p-vec2(.27,.10))*vec2(1.,.9)),.19); float no=step(p.x*1.6+abs(p.y+.20),.12)*step(p.y,-.10); float te=step(abs(fract(p.x*5.)-.5),.10)*step(-.78,p.y)*step(p.y,-.48); float b=max(step(length((p-vec2(0.,.18))*vec2(1.,1.08)),.78),step(p.x,.47)*step(-.90,p.y)*step(p.y,-.2)); o=mix(vec3(.05,.01,.09),C,f*(1.-ey)*(1.-no)*(1.-te)); o+=vec3(.9,.3,1.)*step(length(p-vec2(.27,.10)),.07); o*=b*v; a=b*v*.95; }
 else if(m==27){ vec2 p=vec2(abs(q.x),q.y); float v=1.-u*u; float f=0.; float cx=.10+.55*smoothstep(-.9,.9,p.y); f=max(f,step(abs(p.x-cx),.07)*step(-.9,p.y)*step(p.y,.85)); for(int i=0;i<3;i++){float y0=-.35+float(i)*.40;float bx=.10+.55*smoothstep(-.9,.9,y0);vec2 d=p-vec2(bx,y0);float s=i==1?-1.:1.;f=max(f,step(abs(d.x*s*.8-d.y*.6),.055)*step(0.,d.y)*step(d.y,.36));} o=mix(C,vec3(1.),.35)*f*v; a=f*v*.5; }
 else { float s=abs(sin(A*3.)); float f=step(r,.92)*step(s*r,.13)+step(r,.25); float w=step(abs(r-.58),.07)*step(s,.55); f=min(1.,f+w); o=C*f*(1.-u); a=f*(1.-u)*.8; }
 gl_FragColor=vec4(o,a); }`}),ko=new Et(Os,V0);ko.frustumCulled=!1;ko.renderOrder=5;var kn=(n,e)=>n===void 0?e:n;function ne(n){return n.t=-(n.e||0),Bo.push(n),n}function mr(n){Sd.push(n)}function nn(n,e,t,i,s,r,a={}){for(let o=0;o<i;o++){let c=Math.random()*6.283,l=kn(a.v,2)*(.45+Math.random()*.8),h=kn(a.w,.14)*(.7+Math.random()*.6);ne({tipo:s,c:Array.isArray(r[0])?r[o%r.length]:r,x:n,y:e,z:t,vx:Math.cos(c)*l,vy:Math.sin(c)*l*.8,vz:kn(a.vz,1.6)*(.3+Math.random()),g:kn(a.g,6),w:h,h,w1:h*kn(a.fin,.5),r:Math.random()*6,vr:kn(a.vr,0)*(Math.random()-.5),d:kn(a.d,.45)*(.7+Math.random()*.6)})}}function H0(n,e){V0.uniforms.t.value=e%1e3;let t=0,i=(s,r)=>{if(t>=Fl)return;let a=1-(1-r)*(1-r);Nl.setXYZ(t,s.x,s.y,s.z);let o=s.w+(kn(s.w1,s.w)-s.w)*a,c=kn(s.h,s.w)+(kn(s.h1,kn(s.w1,s.w)*kn(s.h,s.w)/s.w)-kn(s.h,s.w))*a;Ul.setXYZW(t,o,c,s.r||0,s.tipo),Ol.setXYZW(t,s.c[0],s.c[1],s.c[2],r),t++};for(let s=Bo.length-1;s>=0;s--){let r=Bo[s];if(r.t+=n,!(r.t<0)){if(r.t>=r.d){Bo.splice(s,1);continue}r.sigue&&(r.x=r.sigue.x+(r.dx||0),r.y=r.sigue.y+(r.dy||0)),r.vx!==void 0&&(r.x+=r.vx*n,r.y+=r.vy*n,r.z+=r.vz*n,r.vz-=(r.g||0)*n,r.z<.04&&r.vz<0&&(r.z=.04,r.vx*=.3,r.vy*=.3,r.vz=0)),r.vr&&(r.r+=r.vr*n)}}for(let s of Bo)s.t>=0&&i(s,s.t/s.d);for(let s of Sd)i(s,s.u||0);Sd.length=0,Os.instanceCount=t,ko.visible=t>0,Nl.needsUpdate=Ul.needsUpdate=Ol.needsUpdate=!0}var Te=Math.random,In=Math.PI,G0=Math.hypot,ue={fue:[1,.45,.1],oro:[1,.8,.35],bla:[1,.95,.85],azul:[.45,.8,1],ray:[.62,.72,1],vio:[.66,.28,1],ver:[.4,1,.45],hoja:[.35,.72,.28],roj:[1,.16,.1],san:[.85,.08,.08],nieve:[.8,.95,1],pie:[.4,.38,.4]};function W0(n){let{X:e,espera:t,anima:i,POS:s,ALZAS:r,GIRO:a,PISOTON:o,punta:c,lanza:l,impacto:h,dana:u,tajo:f,brasa:d,tiembla:m,en:v,lista:g}=n,p=(b,M,y,x,C,E={})=>ne({tipo:X.ANILLO,c:x,x:b,y:M,z:.06,w:E.de??.5,h:(E.de??.5)*.75,w1:y*2.1,h1:y*1.58,d:C,e:E.e||0,sigue:E.sigue}),w=(b,M,y,x,C=ue.pie,E={})=>{for(let N=0;N<y;N++){let F=N/y*2*In+Te(),O=(.3+.7*Te())*x;ne({tipo:X.HUMO,c:C,x:b+Math.cos(F)*O,y:M+Math.sin(F)*O*.85,z:.15,vx:Math.cos(F)*.9,vy:Math.sin(F)*.7,vz:E.vz??.8,w:E.w||.35,w1:E.w1||.9,d:.55+Te()*.35,e:E.e||0})}},S=(b,M,y,x,C=0)=>{for(let E=0;E<y;E++)ne({tipo:X.FUEGO,c:ue.fue,x:b+(Te()-.5)*x*2,y:M+(Te()-.5)*x*1.5,z:.25+Te()*.5,vx:0,vy:0,vz:1.4+Te(),w:.5+Te()*.5,w1:.12,r:-In/2,d:.45+Te()*.35,e:C+Te()*.12})},_=(b,M,y,x,C,E,N={})=>{let[F,O]=e.pant(b.x,b.y,b.z),[$,H]=e.pant(M.x,M.y,M.z);return ne({tipo:y,c:x,x:(b.x+M.x)/2,y:(b.y+M.y)/2,z:(b.z+M.z)/2,w:G0($-F,H-O),h:C,w1:G0($-F,H-O),h1:N.h1??C,r:Math.atan2(H-O,$-F),d:E,e:N.e||0})},U=(b,M)=>M?Math.atan2(M.y-b.y,M.x-b.x):b.a,I=(b,M,y,x={})=>{for(let C of b)u(C,M(),{gr:1,...x}),n.estado(C,y)},L=(b,M)=>{i(b,a.corta);for(let y=0;y<2;y++)p(b.x,b.y,1.1,M,.45,{sigue:b,e:y*.12});w(b.x,b.y,8,.5,[.45,.44,.42],{w:.25,w1:.6}),nn(b.x,b.y,.5,10,X.DESTELLO,M,{v:1.6,w:.2,vz:2,g:2,d:.6})};return{espadav({p:b,e:M,D:y,H:x}){i(b,s[0]),t(.2,()=>{let C={x:b.x,y:b.y,z:1.15};l(C,M,X.ESPADA,[.8,.88,.95],{w:1.15,h:1.15,v:11,gira:22,cola:ue.bla},()=>{h(M,ue.bla,12),f(M,U(b,M),ue.bla,1.2),I([M],y,x)})})},desafio({p:b,H:M}){i(b,r[0]),t(.25,()=>{m(.12);for(let y=0;y<2;y++)p(b.x,b.y,M.rad*.8,[.8,.12,.08],.6,{e:y*.16});for(let y=0;y<10;y++){let x=y/10*2*In;ne({tipo:X.DESTELLO,c:ue.roj,x:b.x+Math.cos(x)*.7,y:b.y+Math.sin(x)*.5,z:1.6,vx:Math.cos(x)*3,vy:Math.sin(x)*2.4,vz:.6,w:.4,w1:.1,d:.5})}for(let y of v(b.x,b.y,M.rad))y.D.fijo||(y.sac=9,ne({tipo:X.MARCO,c:ue.roj,sigue:y,x:y.x,y:y.y,z:y.D.alto+.3,w:.4,h:.4,w1:.75,h1:.75,d:.7}))})},tajo({p:b,e:M,D:y,H:x}){i(b,s[0]);let C=U(b,M);t(.2,()=>{for(let N=0;N<3;N++)f(b,C,N===1?ue.bla:ue.san,1.9+N*.55,N*.05);m(.1);let E=n.cono(b,C,x);I(E,y,x,{col:"#ff4a3c"});for(let N of E)nn(N.x,N.y,1.1,14,X.CHISPA,[ue.san,[.55,.03,.05]],{v:2.6,w:.14,vz:2.4,d:.6})})},furia({p:b}){i(b,r[0]),t(.25,()=>{m(.15),p(b.x,b.y,1.8,ue.san,.5,{sigue:b}),ne({tipo:X.COLUMNA,c:[1,.2,.12],sigue:b,x:b.x,y:b.y,z:2.4,w:1.5,h:3.3,d:.8});for(let M=0;M<16;M++)ne({tipo:X.CHISPA,c:ue.roj,x:b.x+(Te()-.5)*1.1,y:b.y+(Te()-.5)*.7,z:.1+Te()*.4,vx:0,vy:0,vz:2+Te()*2,w:.15,w1:.03,d:.6+Te()*.4})})},rompe({p:b,D:M,H:y}){i(b,o.rapido),t(.42,()=>{m(.32);for(let x=0;x<3;x++)p(b.x,b.y,y.rad*(.55+x*.25),x?[.85,.68,.42]:ue.bla,.45,{e:x*.06});w(b.x,b.y,22,y.rad,[.42,.36,.3],{w1:1.1});for(let x=0;x<9;x++){let C=x/9*2*In+.2,E=y.rad;_({x:b.x+Math.cos(C)*.4,y:b.y+Math.sin(C)*.35,z:.05},{x:b.x+Math.cos(C)*E,y:b.y+Math.sin(C)*E*.9,z:.05},X.GRIETA,[1,.55,.18],.42,1.1)}for(let x=0;x<16;x++){let C=Te()*6.28;ne({tipo:X.PIEDRA,c:[.45,.44,.46],x:b.x+Math.cos(C)*Te()*y.rad,y:b.y+Math.sin(C)*Te()*y.rad*.85,z:.1,vx:Math.cos(C),vy:Math.sin(C)*.8,vz:3.5+Te()*2.5,g:11,w:.18+Te()*.16,vr:12,d:.75})}I(v(b.x,b.y,y.rad),M,y,{col:"#ffc66b"})})},aniquila({p:b,e:M,D:y,H:x}){i(b,s[0].lento),ne({tipo:X.ANILLO,c:ue.roj,sigue:M,x:M.x,y:M.y,z:1,w:3.2,w1:.4,d:.42}),t(.42,()=>{let C=U(b,M);m(.4);for(let E=0;E<2;E++)f(b,C+(E?.5:-.5),E?ue.bla:ue.roj,2.9,E*.04);ne({tipo:X.CRUZTAJO,c:[1,.3,.18],x:M.x,y:M.y,z:1.1,w:1.6,w1:3.3,d:.5}),ne({tipo:X.DESTELLO,c:ue.bla,x:M.x,y:M.y,z:1.1,w:1.2,w1:4.4,d:.3}),p(M.x,M.y,2.2,ue.roj,.5),nn(M.x,M.y,1.1,26,X.CHISPA,[ue.roj,ue.oro,ue.bla],{v:4.5,w:.16,vz:3,d:.8}),d(M.x,M.y,1,1.7,.5,.4),I([M],y,x,{col:"#ff3020"})})},etereo({p:b,e:M,D:y,H:x}){i(b,s[0]),t(.2,()=>l({x:b.x,y:b.y,z:1.4},M,X.LANZA,[.7,.92,1],{w:1.7,h:.42,v:14,cola:[.7,.92,1]},()=>{h(M,[.7,.92,1],10);for(let C=0;C<3;C++)ne({tipo:X.ANILLO,c:[.7,.92,1],x:M.x,y:M.y,z:1,w:.2,w1:1+C*.5,d:.3,e:C*.05});I([M],y,x,{col:"#bfeaff"})}))},triple({p:b,l:M,D:y,H:x}){i(b,s[1]);for(let C=0;C<3;C++)t(.19+C*.09,()=>{let E=M[C%M.length];if(!E)return;let N=c(b);ne({tipo:X.DESTELLO,c:ue.oro,x:N.x,y:N.y,z:N.z,w:.3,w1:.8,d:.12}),l(N,E,X.VIROTE,[.95,.62,.22],{w:1,h:.3,v:15+C,cola:ue.oro},()=>{h(E,ue.oro,8),I([E],y,x)})})},gracia({p:b,D:M,cura:y}){i(b,r[1]),t(.28,()=>{y(b,M()),ne({tipo:X.ALAS,c:ue.oro,sigue:b,x:b.x,y:b.y,z:1.35,w:1.6,h:1.2,w1:2.9,h1:2.1,d:1}),ne({tipo:X.COLUMNA,c:ue.oro,sigue:b,x:b.x,y:b.y,z:3.1,w:1.9,h:4.2,d:1.1});for(let x=0;x<3;x++)p(b.x,b.y,1.7,ue.oro,.7,{sigue:b,e:x*.15});nn(b.x,b.y,.4,16,X.DESTELLO,ue.oro,{v:1.1,w:.26,vz:3,g:2,d:1})})},halcon({p:b}){i(b,r[1]),t(.25,()=>{ne({tipo:X.OJO,c:ue.oro,sigue:b,x:b.x,y:b.y,z:2.9,w:.5,h:.35,w1:1.5,h1:1.05,d:1.1});for(let M=0;M<2;M++)p(b.x,b.y,1.4,ue.oro,.5,{sigue:b,e:M*.12});nn(b.x,b.y,1.8,10,X.CHISPA,[ue.oro,ue.bla],{v:1.4,w:.12,vz:1.4,g:1,d:.8})})},perfora({p:b,e:M,D:y,H:x}){i(b,s[1]);let C=U(b,M);t(.19,()=>{let E=c(b),N={x:b.x+Math.cos(C)*x.alc,y:b.y+Math.sin(C)*x.alc,z:1};m(.12),_(E,N,X.HAZ,ue.oro,.62,.42,{h1:.1}),ne({tipo:X.VIROTE,c:[1,.75,.25],x:E.x,y:E.y,z:E.z,vx:Math.cos(C)*24,vy:Math.sin(C)*24,vz:(1-E.z)*3,w:1.6,h:.5,r:n.giro(C),d:x.alc/24});for(let O=0;O<6;O++)ne({tipo:X.ANILLO,c:ue.oro,x:b.x+Math.cos(C)*(O+1),y:b.y+Math.sin(C)*(O+1),z:1,w:.2,h:.35,w1:.6,h1:1.1,d:.3,e:O*.03});let F=n.linea(b,C,x);I(F,y,x,{col:"#ffd873"});for(let O of F)h(O,ue.oro,9)})},caldera({p:b,D:M,H:y}){i(b,r[1]),t(.3,()=>{m(.18),ne({tipo:X.SELLO,c:ue.oro,x:b.x,y:b.y,z:.05,w:y.rad*1.2,h:y.rad*.9,w1:y.rad*2.1,h1:y.rad*1.58,d:1});for(let x=0;x<12;x++){let C=x/12*2*In,E=y.rad*(x%2?.55:.9);ne({tipo:X.COLUMNA,c:ue.oro,x:b.x+Math.cos(C)*E,y:b.y+Math.sin(C)*E*.85,z:1.9,w:.7,h:2.5,d:.6,e:x*.025})}p(b.x,b.y,y.rad,ue.bla,.5),I(v(b.x,b.y,y.rad),M,y,{col:"#ffe28a"})})},cadena({p:b,l:M,D:y,H:x}){i(b,s[2]),t(.32,()=>{let C=c(b);M.forEach((E,N)=>t(N*.1,()=>{let F={x:E.x,y:E.y,z:1.1},O=C;C=F;for(let $=0;$<3;$++)_(O,F,X.RAYO,ue.ray,.75,.13,{e:$*.09});h(E,ue.ray,10),p(E.x,E.y,.9,ue.ray,.3),m(.08),I([E],()=>Math.round(y()*(1-.2*N)),x,{col:"#b9c8ff"})}))})},manto({p:b}){i(b,r[2]),t(.25,()=>{for(let M=0;M<2;M++)p(b.x,b.y,1.3,[.35,.5,1],.5,{sigue:b,e:M*.12});ne({tipo:X.BURBUJA,c:[.4,.6,1],sigue:b,x:b.x,y:b.y,z:1.05,w:.6,w1:2.5,d:.5})})},ola({p:b,e:M,D:y,H:x}){i(b,s[2]);let C=U(b,M);t(.32,()=>{m(.15);for(let E=0;E<34;E++){let N=C+(Te()-.5)*x.ang*1.9,F=6+Te()*4;ne({tipo:X.FUEGO,c:ue.fue,x:b.x+Math.cos(N)*.6,y:b.y+Math.sin(N)*.6,z:.5+Te()*.5,vx:Math.cos(N)*F,vy:Math.sin(N)*F,vz:.4,w:.35,w1:1.5,r:n.giro(N),d:.45+Te()*.18,e:E*.007})}for(let E=1;E<4;E++)d(b.x+Math.cos(C)*E*1.2,b.y+Math.sin(C)*E*1.2,.7,1.4,.45,.55);t(.2,()=>{let E=n.cono(b,C,x);I(E,y,x,{col:"#ff9a3c"});for(let N of E)S(N.x,N.y,5,.3)})})},haz({p:b,e:M,D:y,H:x}){i(b,s[2]);let C=U(b,M);t(.18,()=>{let E=c(b);ne({tipo:X.ANILLO,c:ue.ray,x:E.x,y:E.y,z:E.z,w:1.6,w1:.1,d:.18})}),t(.36,()=>{let E=c(b),N={x:b.x+Math.cos(C)*x.alc,y:b.y+Math.sin(C)*x.alc,z:1};m(.25),_(E,N,X.HAZ,[.55,.45,1],1.5,.55,{h1:.2});for(let O=0;O<4;O++)_(E,N,X.RAYO,ue.ray,1.3,.12,{e:O*.1});for(let O=0;O<14;O++){let $=Te()*x.alc;ne({tipo:X.CHISPA,c:ue.ray,x:b.x+Math.cos(C)*$,y:b.y+Math.sin(C)*$,z:1,vx:(Te()-.5)*3,vy:(Te()-.5)*3,vz:Te()*2.4,w:.15,w1:.03,d:.5})}let F=n.linea(b,C,x);I(F,y,x,{col:"#c3b4ff"});for(let O of F)h(O,ue.ray,10)})},sombra({p:b,e:M,D:y,H:x}){i(b,s[2]),t(.32,()=>l(c(b),M,X.SOMBRA,ue.vio,{w:1.1,h:1.1,v:8,cola:ue.vio},()=>{m(.2),ne({tipo:X.CALAVERA,c:[.8,.6,1],x:M.x,y:M.y,z:1.5,vx:0,vy:0,vz:.9,w:.8,w1:2.1,d:.9});for(let C=0;C<10;C++){let E=C/10*2*In;ne({tipo:X.SOMBRA,c:ue.vio,x:M.x+Math.cos(E)*1.3,y:M.y+Math.sin(E)*1,z:.4+Te(),vx:-Math.cos(E)*2.6,vy:-Math.sin(E)*2,vz:.5,w:.5,w1:.15,d:.45})}p(M.x,M.y,1.5,ue.vio,.5),I([M],y,x,{col:"#c38bff"})}))},meteoros({p:b,e:M,D:y,H:x}){i(b,r[2]);let C=M.x,E=M.y;ne({tipo:X.SELLO,c:[1,.28,.08],x:C,y:E,z:.05,w:x.rad*2.1,h:x.rad*1.58,d:1.7});let N=[];for(let F=0;F<9;F++){let O=F*2.4,$=F?Math.sqrt(F/9)*x.rad*.88:0;N.push([C+Math.cos(O)*$,E+Math.sin(O)*$*.85,.35+F*.11])}N.forEach(([F,O,$],H)=>{ne({tipo:X.FUEGO,c:ue.fue,x:F+2.4,y:O,z:6.4,vx:-2.4/.45,vy:0,vz:-6/.45,w:1.5+Te()*.5,r:-1.95,d:.45,e:$}),t($+.45,()=>{m(.18),d(F,O,.5,1.6,.5,.4),p(F,O,1.25,ue.fue,.35),ne({tipo:X.DESTELLO,c:[1,.7,.25],x:F,y:O,z:.5,w:.6,w1:2.1,d:.2}),S(F,O,5,.55),nn(F,O,.4,7,X.CHISPA,[ue.fue,ue.oro],{v:3,w:.13,vz:3,d:.6})})}),t(1,()=>I(v(C,E,x.rad),()=>Math.round(y()*.5),x,{col:"#ff9a3c"})),t(1.6,()=>I(v(C,E,x.rad),()=>Math.round(y()*.5),x,{col:"#ffb85c"}))},zarza({p:b,e:M,D:y,H:x}){i(b,s[3]),t(.32,()=>l(c(b),M,X.HOJA,ue.hoja,{w:.75,h:.5,v:11,gira:14,cola:ue.ver},()=>{for(let C=0;C<5;C++)ne({tipo:X.ESPINA,c:ue.hoja,x:M.x+(C-2)*.22,y:M.y-.12,z:.5+C%2*.12,w:.2,h:.4,w1:1.25-Math.abs(C-2)*.15,h1:.4,r:In/2-(C-2)*.26,d:1});nn(M.x,M.y,1,12,X.HOJA,[ue.hoja,[.55,.85,.3]],{v:1.8,w:.22,vz:1.8,g:3,d:.8,vr:8}),I([M],y,x,{col:"#8fe06a"})}))},raices({p:b,e:M,D:y,H:x}){i(b,r[3]);let C=M.x,E=M.y;p(C,E,x.rad,ue.ver,.5),t(.3,()=>{let N=v(C,E,x.rad);I(N,y,x,{col:"#8fe06a"});for(let F of N)for(let O=0;O<6;O++){let $=O/6*2*In;ne({tipo:X.ESPINA,c:[.42,.3,.16],x:F.x+Math.cos($)*.42,y:F.y+Math.sin($)*.32,z:.32,w:.2,h:.34,w1:.95,h1:.36,r:In/2+Math.cos($)*.75,d:F.D.jefe?1.6:x.raiz})}w(C,E,12,x.rad,[.34,.26,.18])})},bosque({p:b,D:M,H:y,cura:x,cerca:C}){i(b,r[3]),t(.28,()=>{ne({tipo:X.SELLO,c:ue.ver,x:b.x,y:b.y,z:.05,w:1,h:.75,w1:y.rad*2.1,h1:y.rad*1.58,d:1.1});for(let E of C(y.rad)){x(E,M()),ne({tipo:X.COLUMNA,c:ue.ver,sigue:E,x:E.x,y:E.y,z:2.6,w:1.5,h:3.6,d:1});for(let N=0;N<9;N++)ne({tipo:X.CRUZ,c:ue.ver,x:E.x+(Te()-.5)*1.2,y:E.y+(Te()-.5)*.7,z:.2+Te()*.8,vx:0,vy:0,vz:1.1+Te()*.8,w:.26,w1:.14,d:.9+Te()*.4,e:Te()*.3})}for(let E=0;E<26;E++){let N=Te()*6.28,F=Te()*y.rad;ne({tipo:X.HOJA,c:E%2?ue.hoja:[.6,.9,.35],x:b.x+Math.cos(N)*F,y:b.y+Math.sin(N)*F*.85,z:.2,vx:-Math.sin(N)*1.4,vy:Math.cos(N)*1.1,vz:1.3+Te(),w:.22,r:N,vr:6,d:1+Te()*.5,e:Te()*.3})}})},escarcha({p:b,e:M,D:y,H:x}){i(b,s[3]);let C=U(b,M);t(.32,()=>{m(.12);for(let E=0;E<26;E++){let N=C+(Te()-.5)*x.ang*1.9,F=6+Te()*4;ne({tipo:E%3?X.COPO:X.HIELO,c:E%3?ue.nieve:ue.azul,x:b.x+Math.cos(N)*.6,y:b.y+Math.sin(N)*.6,z:.5+Te()*.6,vx:Math.cos(N)*F,vy:Math.sin(N)*F,vz:.2,w:E%3?.3:.7,h:E%3?.3:.26,w1:E%3?.5:.9,r:E%3?0:n.giro(N),d:.45+Te()*.15,e:E*.008})}for(let E=0;E<13;E++){let N=C+(E%5-2)/2*x.ang*.85,F=.9+Math.floor(E/5)*1.4+Te()*.5;ne({tipo:X.HIELO,c:ue.azul,x:b.x+Math.cos(N)*F,y:b.y+Math.sin(N)*F,z:.3,w:.2,h:.12,w1:.85,h1:.3,r:In/2+(Te()-.5)*.5,d:.9,e:.05+F*.06})}t(.2,()=>I(n.cono(b,C,x),y,x,{col:"#8fd8ff"}))})},brotes({p:b,H:M,cerca:y}){i(b,r[3]),t(.28,()=>{for(let x=0;x<2;x++)p(b.x,b.y,M.rad,ue.ver,.8,{e:x*.2});for(let x=0;x<14;x++){let C=x/14*2*In;ne({tipo:X.HOJA,c:x%2?ue.hoja:[.6,.9,.35],x:b.x,y:b.y,z:.3,vx:Math.cos(C)*3.6,vy:Math.sin(C)*3,vz:1.2,g:1.5,w:.32,r:n.giro(C),d:1})}for(let x of y(M.rad)){n.pon_bufo(x,"brota",M.s);for(let C=0;C<6;C++)ne({tipo:X.ESPINA,c:ue.hoja,x:x.x+Math.cos(C*1.05)*.55,y:x.y+Math.sin(C*1.05)*.4,z:.22,w:.1,h:.2,w1:.55,h1:.3,r:In/2+Math.cos(C*1.05)*.4,d:1})}})},invierno({p:b,D:M,H:y}){i(b,r[3]);let x=b.x,C=b.y;ne({tipo:X.SELLO,c:ue.azul,x,y:C,z:.05,w:1,h:.75,w1:y.rad*2.1,h1:y.rad*1.58,d:1.7});for(let E=0;E<70;E++){let N=Te()*6.28,F=Math.sqrt(Te())*y.rad;ne({tipo:X.COPO,c:ue.nieve,x:x+Math.cos(N)*F,y:C+Math.sin(N)*F*.85,z:.8+Te()*1.6,vx:-Math.sin(N)*3.4,vy:Math.cos(N)*2.8,vz:-.8,w:.22+Te()*.2,r:N,vr:5,d:.8+Te()*.4,e:.1+Te()*.8})}for(let E=0;E<3;E++)for(let N=0;N<7+E*4;N++){let F=N/(7+E*4)*2*In+E,O=y.rad*(.32+E*.29);ne({tipo:X.HIELO,c:ue.azul,x:x+Math.cos(F)*O,y:C+Math.sin(F)*O*.85,z:.5,w:.2,h:.12,w1:1.2+Te()*.5,h1:.42,r:In/2+Math.cos(F)*-.35,d:1.1,e:.3+E*.14})}t(.45,()=>{m(.25),p(x,C,y.rad,ue.bla,.5),I(v(x,C,y.rad),()=>Math.round(M()*.5),y,{col:"#8fd8ff"})}),t(1.05,()=>{m(.18),p(x,C,y.rad,ue.azul,.5),I(v(x,C,y.rad),()=>Math.round(M()*.5),y,{col:"#bfeaff"})})},carga({p:b}){L(b,[1,.62,.3])},paso({p:b}){L(b,ue.oro)},viento({p:b}){L(b,[.75,.6,1])},ciervo({p:b}){L(b,ue.ver),ne({tipo:X.ASTAS,c:ue.ver,sigue:b,x:b.x,y:b.y,z:2.4,w:.6,h:.5,w1:1.8,h1:1.5,d:1})}}}function q0(n,e,t,i){let s=i*.05;e.manto>0&&(e.manto>2||i%14<9)&&mr({tipo:X.BURBUJA,c:[.4,.6,1],x:n.x,y:n.y,z:1.05,w:2.15+.06*Math.sin(s*2),u:.12}),e.reto>0&&mr({tipo:X.ANILLO,c:ue.roj,x:n.x,y:n.y,z:.06,w:1.35,h:1,u:.45}),(e.fuerza>0||e.ojo>0)&&i%5===0&&ne({tipo:X.CHISPA,c:e.ojo>0?ue.oro:ue.roj,x:n.x+(Te()-.5)*.9,y:n.y+(Te()-.5)*.5,z:.1+Te()*.8,vx:0,vy:0,vz:1.6,w:.13,w1:.02,d:.6}),e.prisa>0&&n.anda&&i%3===0&&ne({tipo:X.HUMO,c:[.42,.44,.5],x:n.x+(Te()-.5)*.3,y:n.y,z:.08,vx:0,vy:0,vz:.3,w:.2,w1:.5,d:.35}),e.brota>0&&i%9===0&&ne({tipo:X.HOJA,c:ue.hoja,x:n.x+(Te()-.5)*.9,y:n.y+(Te()-.5)*.5,z:.2+Te(),vx:0,vy:0,vz:.9,w:.2,vr:4,r:Te()*6,d:.8})}var X0=n=>{let e=(r,a,o=3.4)=>`<path d="${r}" fill="none" stroke-width="${o+3.6}"/><path d="${r}" fill="none" stroke="${a}" stroke-width="${o}"/>`,t=(r,a)=>`<path d="${r}" fill="${a}"/>`,i=(r,a,o,c,l="")=>`<circle cx="${r}" cy="${a}" r="${o}" fill="${c}" ${l}/>`,s='stroke="none"';return Object.fromEntries(Object.entries({libro:t("M6 8c6-3 11-2 14 1 3-3 8-4 14-1v24c-6-3-11-2-14 1-3-3-8-4-14-1z","#b5482f")+t("M9 9c5-2 8-1 11 1v19c-3-2-6-3-11-1z","#f1e2bd")+t("M31 9c-5-2-8-1-11 1v19c3-2 6-3 11-1z","#e2cf9f")+'<path d="M12 14l5 1M12 19l5 1M28 14l-5 1M28 19l-5 1" stroke="#8a6b45" stroke-width="1.800"/>',espadav:t("M35 5v5L20 25l-5-5L30 5z","#d5e1ea")+e("M12 18l10 10","#d09a3c")+e("M15 25l-6 6","#8a5227")+e("M5 12c2-4 5-6 9-7M28 35c4-2 6-5 7-9","#9fc4e6",2.4),carga:t("M8 30l5-14 9 4 4-10 8 3-5 17H8z","#a9b6bf")+t("M7 30h23v5H7z","#8a5227")+e("M3 10h9M2 17h6M4 24h4","#ffb066",2.6),desafio:t("M6 16l18-9v24L6 23z","#d8493a")+t("M24 7l5-1v26l-5-1z","#f0b35a")+e("M33 12l4-3M34 19h4M33 26l4 3","#ffd98a",2.6),tajo:t("M4 28C8 12 20 5 36 5 25 12 17 20 14 34z","#e23a30")+t("M10 29C14 18 21 12 29 9 22 16 18 22 15 31z","#ffd0c8")+t("M30 22c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z","#c11d1d"),furia:t("M20 34C6 25 5 18 7 13c2-6 10-6 13 0 3-6 11-6 13 0 2 5 1 12-13 21z","#d6271e")+t("M20 30c-3-5-1-8 1-11 1 3 5 5 4 9-1 3-3 3-5 2z","#ffc85a")+e("M11 8L8 3M29 8l3-5","#ff7a4a",2.4),rompe:t("M4 22l8-3 5 4 6-5 5 4 8-2v12H4z","#8d8577")+e("M20 21l-3 5 5 3-3 6M13 26l-3 5M28 24l3 6","#ffb04a",2)+t("M14 4h12v8H14z","#aab4bd")+e("M20 12v6","#8a5227",3),aniquila:e("M7 7l26 26M33 7L7 33","#ff4a36",5)+i(20,20,5,"#fff3d0"),etereo:e("M5 35L27 13","#bfeaff",3.4)+t("M36 4l-4 14-10-10z","#f2fcff")+e("M5 22c2-3 4-5 7-6M18 35c3-2 5-4 6-7","#7fc4ee",2.2),paso:t("M10 5h11v14c4 4 11 4 14 8v5H10z","#d9a24a")+t("M10 29h25v5H10z","#7a4722")+e("M3 14h4M2 20h5M3 26h4","#ffe08a",2.4),triple:[[8,30],[14,34],[4,24]].map(([r,a])=>e(`M${r} ${a}L${r+17} ${a-17}`,"#c98a42",2.4)+t(`M${r+22} ${a-22}l-2 9-7-7z`,"#e8eef2")).join(""),gracia:t("M20 12c-4-8-14-7-17-5 1 9 6 15 14 16zM20 12c4-8 14-7 17-5-1 9-6 15-14 16z","#fff1b8")+t("M17 15h6v6h6v6h-6v8h-6v-8h-6v-6h6z","#ffc94a"),halcon:t("M3 20C9 10 15 8 20 8s11 2 17 12C31 30 25 32 20 32S9 30 3 20z","#fff1cf")+i(20,20,8,"#e69a28")+'<ellipse cx="20" cy="20" rx="2.500" ry="6" fill="#1a1008" stroke="none"/>',perfora:e("M3 20h24","#ffcf5a",4)+t("M37 20l-13-8v16z","#fff1b8")+e("M10 10v20M17 11v18","#ffae3a",2.2),caldera:'<ellipse cx="20" cy="26" rx="16" ry="8" fill="none" stroke-width="6"/><ellipse cx="20" cy="26" rx="16" ry="8" fill="none" stroke="#ffcf5a" stroke-width="2.800"/>'+e("M20 4v20M11 9v13M29 9v13","#fff1b8",3),cadena:t("M18 2L7 20h8l-4 17 17-22h-9l6-13z","#8fb0ff")+e("M30 22l5 3-4 4 5 5","#dfe8ff",2),manto:i(20,20,15,"#2c4fa8")+i(20,20,11,"#5d8df0",s)+t("M20 10l7 3v6c0 5-3 8-7 10-4-2-7-5-7-10v-6z","#dfe9ff"),ola:t("M3 32C5 16 14 6 27 6c-4 3-4 7-1 8 4 1 8-1 11-4 0 12-8 23-20 23z","#ec5a1c")+t("M10 30c2-9 7-14 13-15-1 4 2 6 6 6-3 6-8 9-13 9z","#ffd45e"),viento:e("M3 14h20a5 5 0 1 0-5-5M3 21h28a5 5 0 1 1-5 5M5 28h13a4 4 0 1 1-4 4","#c9b4ff",3),haz:t("M3 26L31 4l6 7L9 34z","#7a62f0")+t("M7 27L32 7l2 3L9 30z","#f1ecff")+e("M5 13l4 3M14 5l2 5M35 21l-5-2M27 35l-2-5","#a993ff",2),sombra:t("M20 4c9 0 14 6 14 13 0 5-2 8-5 10v7H11v-7c-3-2-5-5-5-10C6 10 11 4 20 4z","#b48cf0")+i(14,18,4,"#1c0a30",s)+i(26,18,4,"#1c0a30",s)+'<path d="M16 30v4M20 30v4M24 30v4" stroke-width="2"/>',meteoros:[[12,27,7],[28,31,5],[27,14,6]].map(([r,a,o])=>t(`M${r-o} ${a}L${r+o*.4} ${a-o*2.6}L${r+o} ${a}z`,"#f0601c")+i(r,a,o*.85,"#ffc64a")).join(""),zarza:e("M7 35C6 22 18 26 18 16S28 6 34 5","#5fae3a",4)+t("M12 26l-7-2 5-4zM20 18l8 3-5-7zM22 10l-7-3 7-2z","#9be06a"),raices:t("M16 4h8l1 12h-10z","#7a5230")+e("M17 15C15 24 8 24 5 33M20 15v19M23 15c2 9 9 9 12 18M12 25c-1 4 0 6 1 9M28 25c1 4 0 6-1 9","#a5733f",3),bosque:t("M20 3c10 5 13 13 11 20-1 5-6 8-11 8s-10-3-11-8C7 16 10 8 20 3z","#3f9e48")+e("M20 11v25","#d9f7c0",2.4)+t("M17 14h6v5h5v6h-5v5h-6v-5h-5v-6h5z","#d6ffd0"),escarcha:t("M3 32C5 16 14 6 27 6c-4 3-4 7-1 8 4 1 8-1 11-4 0 12-8 23-20 23z","#4fa9e2")+t("M10 30c2-9 7-14 13-15-1 4 2 6 6 6-3 6-8 9-13 9z","#e6f8ff"),ciervo:e("M14 22C6 18 6 10 7 4M7 12L3 9M10 17l-6 1M26 22c8-4 8-12 7-18M33 12l4-3M30 17l6 1","#c9e8a0",2.8)+t("M14 20h12l-2 11-4 5-4-5z","#9a6a3c"),brotes:e("M20 36V18","#6fbf46",3.4)+t("M20 20C10 21 6 14 6 7c9 0 14 5 14 13zM20 24c9 0 13-5 14-12-8-1-13 4-14 12z","#8fe06a"),invierno:'<path d="M20 2v36M4 11l32 18M36 11L4 29" stroke-width="6.500"/><path d="M20 2v36M4 11l32 18M36 11L4 29M14 5l6 5 6-5M14 35l6-5 6 5M5 18l6-3-1-7M35 22l-6 3 1 7M35 18l-6-3 1-7M5 22l6 3-1 7" stroke="#dff5ff" stroke-width="2.600"/>'+i(20,20,4.5,"#7cc8f2")}).map(([r,a])=>[r,n(a)]))};var zl={acero:[176,188,200],aceroL:[222,232,240],hierro:[92,98,112],oro:[206,158,70],madera:[128,82,46],maderaO:[86,54,32],cuero:[104,56,36],azul:[70,96,150],brasa:[255,150,50,0],hielo:[140,225,255,0],hoja:[84,124,58],paja:[196,160,86],pajaO:[150,116,58],calabaza:[214,112,34],calabazaO:[170,80,26],tela:[74,48,78],telaO:[52,34,58],luz:[255,190,70,0],cuerda:[92,66,40],oxido:[150,104,74],oxidoO:[104,74,58],negro:[104,110,126],bronce:[120,168,140],frio:[110,235,255,0],azulO:[96,132,186],azulL:[196,222,255],noche:[54,56,72],sangre:[214,62,40],rojo:[150,40,38],oroL:[246,208,104],moral:[104,64,128],blanco:[232,240,246],volcan:[255,190,40,0],rubi:[255,70,40,0],zafiro:[70,150,255,0],violeta:[170,140,255,0],verde:[70,130,96]},$0=Object.keys(zl),j0=new Uint8Array(256*4);$0.forEach((n,e)=>{for(let t=0;t<4;t++)j0.set([...zl[n].slice(0,3),zl[n][3]===void 0?255:zl[n][3]],(t*64+e)*4)});var Vo=new Qi(j0,64,4);Vo.magFilter=Vo.minFilter=It;Vo.colorSpace=dn;Vo.needsUpdate=!0;var Bl=Vo,Ad={},Fs=(n,e)=>{n=n.index?n.toNonIndexed():n,n.computeVertexNormals();let t=n.attributes.position.count,i=new Float32Array(t*2),s=($0.indexOf(Ad[e]||e)+.5)/64;for(let r=0;r<t;r++)i[r*2]=s,i[r*2+1]=.5;return n.setAttribute("uv",new St(i,2)),n},zs=(n,e,t,i)=>{let s=new ke().compose(new D(...e||[0,0,0]),new Dt().setFromEuler(new En(...t||[0,0,0])),new D(...i||[1,1,1]));return n.applyMatrix4(s)},ut=(n,e,t,i)=>Fs(zs(new sr(...e),t,i),n),Ti=(n,e,t,i,s,r,a)=>Fs(zs(new ar(t,e,i,s),r,[(a?a[0]:0)+Math.PI/2,a?a[1]:0,a?a[2]:0]),n),wa=(n,e,t,i,s,r)=>Fs(zs(new ar(t,e,i,s),r,[0,0,-Math.PI/2]),n),gr=(n,e,t,i,s=8)=>Fs(zs(new fl(e,s,Math.max(5,s*.7|0)),t,0,i),n),Ei=(n,e,t,i)=>{let s=new So(e.map(r=>new se(...r)));return Fs(zs(new hl(s,{depth:t,bevelEnabled:!1}),[0,0,-t/2]).translate(...i||[0,0,0]),n)},Ci=n=>m0(n),Ho={espada:()=>Ci([Ei("acero",[[.12,-.055],[.86,-.045],[1,0],[.86,.045],[.12,.055]],.03),Ei("aceroL",[[.12,-.016],[.84,-.012],[.84,.012],[.12,.016]],.042),ut("oro",[.055,.3,.07],[.1,0,0]),ut("cuero",[.22,.045,.045],[-.02,0,0]),gr("oro",.045,[-.15,0,0])]),escudo:()=>Ci([Ei("hierro",[[0,.46],[.3,.36],[.3,-.04],[.18,-.32],[0,-.48],[-.18,-.32],[-.3,-.04],[-.3,.36]],.05),Ei("azul",[[0,.39],[.24,.31],[.24,-.03],[.14,-.27],[0,-.4],[-.14,-.27],[-.24,-.03],[-.24,.31]],.075),ut("aceroL",[.05,.7,.09],[0,-.01,0]),ut("aceroL",[.46,.05,.09],[0,.12,0]),gr("oro",.075,[0,.12,.04])]),ballesta:()=>Ci([ut("madera",[.74,.075,.09],[.18,0,0]),ut("maderaO",[.2,.09,.15],[-.2,0,-.03]),ut("hierro",[.05,.09,.11],[.54,0,0]),...[1,-1].flatMap(n=>[ut("acero",[.07,.24,.05],[.5,n*.13,0],[0,0,n*.25]),ut("acero",[.06,.2,.045],[.43,n*.32,0],[0,0,n*.55]),ut("cuerda",[.012,.42,.012],[.24,n*.19,.03],[0,0,n*-.42])]),ut("aceroL",[.4,.03,.03],[.4,0,.06])]),baston:()=>Ci([wa("madera",.032,.038,1.75,6,[.22,0,0]),...[0,1,2,3].map(n=>{let e=n*Math.PI/2;return ut("oro",[.22,.03,.03],[1.17,Math.cos(e)*.085,Math.sin(e)*.085],[0,-Math.sin(e)*.35,Math.cos(e)*.35])}),wa("oro",.05,.06,.06,8,[1.05,0,0]),gr("brasa",.085,[1.2,0,0]),ut("cuero",[.22,.07,.07],[0,0,0])]),rama:()=>Ci([wa("maderaO",.032,.042,1.75,6,[.22,0,0]),ut("maderaO",[.26,.045,.045],[1.16,.09,0],[0,0,.6]),ut("maderaO",[.24,.045,.045],[1.15,-.09,0],[0,0,-.6]),ut("maderaO",[.16,.035,.035],[1.33,.12,0],[0,0,-.7]),ut("maderaO",[.16,.035,.035],[1.31,-.12,0],[0,0,.7]),Fs(zs(new ul(.09),[1.25,0,0],0,[1.6,1,1]),"hielo"),...[[.95,.06],[1.02,-.07],[1.2,.18],[1.18,-.19]].map(([n,e],t)=>ut("hoja",[.13,.07,.02],[n,e,.03],[.3,.2,t])),ut("cuero",[.22,.07,.07],[0,0,0])]),espadon:()=>Ci([Ei("oxido",[[.1,-.06],[.45,-.05],[.5,-.035],[.56,-.052],[.84,-.04],[.95,.01],[.8,.052],[.1,.06]],.03),Ei("oxidoO",[[.1,-.018],[.8,-.012],[.8,.012],[.1,.018]],.042),ut("oxidoO",[.05,.28,.06],[.08,0,0]),ut("cuero",[.2,.045,.045],[-.03,0,0])]),hacha:()=>Ci([wa("maderaO",.036,.04,1.75,7,[.3,0,0]),wa("negro",.055,.055,.3,8,[.95,0,0]),...[1,-1].flatMap(n=>[Ei("negro",[[.8,n*.03],[1.1,n*.03],[1.22,n*.3],[1.12,n*.44],[.96,n*.47],[.8,n*.44],[.7,n*.3]].map(e=>e),.05),Ei("bronce",[[1.22,n*.3],[1.12,n*.44],[.96,n*.47],[.8,n*.44],[.7,n*.3],[.8,n*.39],[.96,n*.42],[1.11,n*.39]],.062)]),Ei("negro",[[1.1,-.05],[1.34,0],[1.1,.05]],.05),wa("bronce",.05,.05,.07,8,[-.55,0,0]),gr("frio",.055,[.96,0,.05])]),saco:()=>Ci([gr("cuero",.17,[0,0,.13],[1,1,.82],8),Ti("maderaO",.075,.1,.07,8,[0,0,.28]),Ti("cuerda",.085,.085,.03,8,[0,0,.255]),...[0,1,2].map(n=>Fs(zs(new ar(.045,.045,.02,8),[.17+.05*Math.cos(n*2),.1*Math.sin(n*2.4),.02],[Math.PI/2,0,0]),"oro"))]),muneco:()=>Ci([ut("maderaO",[.11,.11,1.62],[0,0,.91]),ut("madera",[.1,1.2,.1],[0,0,1.28]),Ti("paja",.23,.26,.7,10,[0,0,1.07]),Ti("maderaO",.268,.268,.08,10,[0,0,1.04]),Ti("maderaO",.268,.268,.05,10,[0,0,1.3]),Ti("paja",.16,.13,.28,10,[0,0,1.64]),ut("cuero",[.02,.15,.15],[.25,0,1.17],[Math.PI/4,0,0])]),espantajo:()=>Ci([ut("maderaO",[.1,.1,.95],[0,0,.47]),Ti("hierro",.02,.085,.14,6,[0,0,.07]),Ti("tela",.36,.2,.62,9,[0,0,.92]),Ti("telaO",.375,.36,.06,9,[0,0,.62]),...[0,1,2,3,4,5].map(n=>ut("pajaO",[.05,.05,.22],[Math.cos(n*1.05)*.25,Math.sin(n*1.05)*.25,.52],[Math.sin(n*1.05)*.3,-Math.cos(n*1.05)*.3,0])),Ti("cuerda",.29,.285,.05,9,[0,0,.97]),ut("maderaO",[.08,1.25,.08],[0,0,1.24]),...[1,-1].flatMap(n=>[ut("tela",[.17,.4,.19],[0,n*.33,1.23],[n*-.12,0,0]),ut("paja",[.12,.15,.12],[0,n*.6,1.24]),Ei("acero",[[0,-.02],[.1,.05],[.25,.06],[.42,-.03],[.27,-.02],[.12,-.03]],.03,[.02,n*.64,1.26])]),gr("calabaza",.27,[0,0,1.62],[1,1.08,.84],10),...[0,1,2,3,4,5,6].map(n=>{let e=n*.898;return gr("calabazaO",.1,[Math.cos(e)*.215,Math.sin(e)*.235,1.62],[.55,.55,1.85],6)}),ut("hoja",[.06,.06,.17],[-.02,0,1.89],[0,-.3,0]),...[1,-1].map(n=>Fs(zs(new ar(.075,.075,.05,3),[.268,n*.105,1.68],[0,0,Math.PI/2+n*.15]),"luz")),...[-2,-1,0,1,2].map(n=>ut("luz",[.05,.055,.05+(n%2?.03:0)],[.27-Math.abs(n)*.018,n*.062,1.515+Math.abs(n)*.016]))])},Y0={espada:[{},{oro:"oroL",cuero:"moral",acero:"aceroL",aceroL:"blanco"},{acero:"azulO",aceroL:"azulL",oro:"oroL",cuero:"azul"},{acero:"noche",aceroL:"sangre",oro:"rojo",cuero:"negro"}],ballesta:[{},{madera:"maderaO",acero:"oro",aceroL:"blanco"},{madera:"azul",maderaO:"noche",acero:"azulL",hierro:"azulO"},{madera:"rojo",maderaO:"noche",acero:"oroL",hierro:"oro",aceroL:"volcan"}],baston:[{},{madera:"maderaO",brasa:"rubi"},{madera:"moral",oro:"oroL",brasa:"rubi"},{madera:"noche",oro:"sangre",brasa:"volcan",cuero:"rojo"}],rama:[{},{maderaO:"verde",hielo:"zafiro"},{maderaO:"azulO",hoja:"azulL",hielo:"zafiro"},{maderaO:"blanco",hoja:"azulL",hielo:"violeta",cuero:"azul"}],escudo:[{azul:"madera",hierro:"maderaO",aceroL:"hierro"},{azul:"acero",oro:"oroL"},{azul:"azul",hierro:"oro",aceroL:"oroL"}]},wd=(n,e)=>{Ad=Y0[n]&&Y0[n][e]||{};let t=Ho[n]();return Ad={},t};var Ve=n=>document.getElementById(n),ks=n=>Math.floor(n).toLocaleString("es"),gi=(n,e)=>ht[n].n+(e?" +"+e:""),kt=null,Sn="",cs="",Ta=1,kl=!1,Rd=n=>{Ve("tmsg").textContent=n},a2={tienda:"Tienda de Mirna",herrero:"Herrer\xEDa de Borgan",templo:"Templo \xB7 Padre Osric",banco:"Banco \xB7 Aldric"},Ed={tienda:[["compra","Comprar"],["vende","Vender"]],herrero:[["compra","Comprar"],["vende","Vender"],["forja","Forja"]],templo:[],banco:[]},Bs=(n,e,t)=>{let i=At[n],s=_a(n,e||0),r=t===void 0?null:Pt[t],a=[];return s.atk&&a.push("ataque "+s.atk),s.vara&&a.push("da\xF1o "+s.vara.join("\u2013")),s.arm&&a.push("armadura "+s.arm),s.poder>1.001&&a.push("hechizos +"+Math.round((s.poder-1)*100)+" %"),s.vel>1&&a.push("corres "+Math.round((s.vel-1)*100)+" % m\xE1s"),a.join(" \xB7 ")},Vl=(n,e,t)=>{let i=At[n],s=Mt[t].eq[i.s],r=_a(n,e||0),a=s?_a(...s):{atk:0,vara:null,arm:0,poder:1,vel:1},o=l=>(l.atk||0)+(l.vara?(l.vara[0]+l.vara[1])/2:0)+l.arm*2+(l.poder-1)*60+(l.vel-1)*40+(l.def||0)*10,c=o(r)-o(a);return c>.01?1:c<-.01?-1:0},eg=n=>n>0?'<u class="up">\u25B2 mejor</u>':n<0?'<u class="dw">\u25BC peor</u>':"",Cd=(n,e)=>At[n].v.includes(e)?Mt[e].n<At[n].nv?"Necesitas nivel "+At[n].nv+".":"":"No es para "+Pt[e].n.toLowerCase()+".";function o2(n){let e=kt.yo.i,t=ba()[n];if(!t||!At[t[0]])return"";let i=Cd(t[0],e);if(i)return i;let s=At[t[0]].s,r=Mt[e].eq[s];return gd(n),Aa(e,s,[t[0],t[2]||0]),r&&Ns(r[0],1,r[1]),kt.rearma(kt.yo),"Te pusiste: "+gi(t[0],t[2])+"."}function c2(n){let e=kt.yo.i,t=Mt[e].eq[n];return t?n==="arma"?"El arma no se quita: c\xE1mbiala por otra.":xd(t[0])?(Aa(e,n,null),Ns(t[0],1,t[1]),kt.rearma(kt.yo),"Te quitaste: "+gi(...t)+"."):"Tu mochila est\xE1 llena.":""}var Ri=(n,e,t,i,s,r,a,o="")=>{let c=document.createElement("div");c.className="fi "+o,c.innerHTML=`<i>${n}</i><span><b>${e}</b><small>${t}</small></span>`;let l=document.createElement("button");l.innerHTML=s+(i===0?"<em>gratis</em>":i!==null?`<em>${ks(i)} <s></s></em>`:""),l.disabled=!r,l.setAttribute("aria-label",s+" "+e+(i!==null?", "+i+" de oro":"")),l.onclick=()=>{a(),Ea()},c.append(l),Ve("tl").append(c)},Vn=(n,e=1)=>{Rd(n),e&&kt.hud()};function Z0(n,e,t){if(!xd(n))return Vn("Tu mochila est\xE1 llena.",0);if(!Uo(t))return Vn("No te alcanza el oro.",0);Ns(n,e),Vn("Compraste: "+(e>1?e+"\xD7 ":"")+ht[n].n+".")}function Ea(){let n=kt.yo.i,e=Mt[n],t=Ve("tl"),i=t.scrollTop;t.innerHTML="",Ve("tt").textContent=a2[Sn],Ve("to").innerHTML=`Llevas <b>${ks(gt("oro"))}</b> \xB7 En el banco <b>${ks(No())}</b>`,Ve("tq").hidden=Sn!=="tienda",Ve("ttabs").hidden=!Ed[Sn].length,Ve("ttabs").innerHTML="";for(let[s,r]of Ed[Sn]){let a=document.createElement("button");a.textContent=r,a.setAttribute("role","tab"),a.setAttribute("aria-selected",s===cs),a.onclick=()=>{cs=s,Rd(""),Ea(),t.scrollTop=0},Ve("ttabs").append(a)}Ve("tq").innerHTML="";for(let s of cs==="vende"?[1,5,20,0]:[1,5,20,50]){let r=document.createElement("button");r.textContent=s?"\xD7"+s:"Todo",r.setAttribute("aria-pressed",Ta===s),r.onclick=()=>{Ta=s,Ea()},Ve("tq").append(r)}if(Sn==="tienda"&&cs==="compra")for(let s in ti){let r=ti[s],a=e.n<(r.nv||0),o=Ta||1;Ri(ht[s].i,ht[s].n,`Recupera ${r.a[0]}\u2013${r.a[1]} de ${r.c==="v"?"vida":"man\xE1"}${r.nv?" \xB7 desde nivel "+r.nv:""} \xB7 tienes ${gt(s)}`,r.p*o,"Comprar",!a&&ur()>=r.p*o,()=>Z0(s,o,r.p*o))}if(Sn==="tienda"&&cs==="vende"){let s=["cola","hueso","oxidada"].filter(o=>gt(o)),r=s.reduce((o,c)=>o+gt(c)*rs[c],0);s.length&&Ri(ht.oro.i,"Todo el bot\xEDn de la cripta",s.map(o=>gt(o)+"\xD7 "+ht[o].n).join(", "),r,"Vender",!0,()=>{for(let o of s)Ai(o,gt(o));Ll(r),Vn("Vendiste todo el bot\xEDn por "+ks(r)+" de oro.")},"si");let a=s.length;for(let o in rs){let c=gt(o);if(!c)continue;a=1;let l=Ta?Math.min(Ta,c):c;Ri(ht[o].i,ht[o].n,`Tienes ${c} \xB7 paga ${rs[o]} por cada uno${o==="sello"?" \xB7 sirve para la \xFAltima mejora de Borgan":""}`,rs[o]*l,"Vender"+(l>1?" "+l:""),!0,()=>{Ai(o,l),Ll(rs[o]*l),Vn("Vendiste "+l+"\xD7 "+ht[o].n+".")})}a||Td("No traes nada que me interese. Vuelve cuando bajes a la cripta.")}if(Sn==="herrero"&&cs==="compra")for(let s in At){let r=At[s];if(!r.p||!r.v.includes(n))continue;let a=e.n<r.nv;Ri(ht[s].i,ht[s].n,`${Ls[r.s]} \xB7 ${Bs(s)}${a?' \xB7 <u class="dw">nivel '+r.nv+"</u>":""}${e.eq[r.s]&&e.eq[r.s][0]===s?" \xB7 <u>lo llevas puesto</u>":Vl(s,0,n)?" \xB7 "+eg(Vl(s,0,n)):""}`,r.p,"Comprar",!a&&ur()>=r.p,()=>Z0(s,1,r.p),a?"no":"")}if(Sn==="herrero"&&cs==="vende"){let s=0;ba().forEach((r,a)=>{if(!At[r[0]])return;s=1;let o=b0(r[0])+(r[2]?Math.round((At[r[0]].p||900)*.12*r[2]):0);Ri(ht[r[0]].i,gi(r[0],r[2]),`${Ls[At[r[0]].s]} \xB7 ${Bs(r[0],r[2])}`,o,"Vender",!0,()=>{gd(a),Ll(o),Vn("Vendiste: "+gi(r[0],r[2])+".")})}),s||Td("No llevas equipo de sobra en la mochila. Lo que tienes puesto no aparece aqu\xED.")}if(Sn==="herrero"&&cs==="forja")for(let s in Ls){let r=e.eq[s];if(!r)continue;let[a,o]=r;if(o>=S0){Ri(ht[a].i,gi(a,o),Bs(a,o)+' \xB7 <u class="up">al m\xE1ximo</u>',null,"Lista",!1,()=>0,"si");continue}let c=A0(a,o),l=gt("hueso")<c.hueso,h=c.sello&&!gt("sello");Ri(ht[a].i,gi(a,o)+" \u2192 +"+(o+1),`${Bs(a,o)} \u2192 <b>${Bs(a,o+1)}</b><br>Pide ${c.hueso} huesos (${l?'<u class="dw">':"<u>"}tienes ${gt("hueso")}</u>)${c.sello?` y 1 Sello del Guardi\xE1n (${h?'<u class="dw">':"<u>"}tienes ${gt("sello")}</u>)`:""}`,c.oro,"Mejorar",!l&&!h&&ur()>=c.oro,()=>{Uo(c.oro)&&(Ai("hueso",c.hueso),c.sello&&Ai("sello",1),Aa(n,s,[a,o+1]),kt.rearma(kt.yo),kt.brilla(),Vn("\xA1Qued\xF3 en +"+(o+1)+"!"))})}if(Sn==="templo"){let s=Cn(e,n),r=mi(e,n),a=e.v<s-.5||e.m<r-.5,o=w0(e.n),c=5-e.ben;Ri(kt.ICO.cura,"Curar mis heridas",a?`Te deja con ${s} de vida y ${r} de man\xE1`:"Est\xE1s completamente sano",0,"Curar",a,()=>{e.v=s,e.m=r,Rn(),kt.cura(),Vn("La llama cierra tus heridas.")}),Ri(kt.ICO.gracia,"Una bendici\xF3n",`Tienes ${e.ben} de 5. Cada una hace que pierdas 15 % menos experiencia, pr\xE1ctica y oro si caes. Se gastan todas al caer.`,o,"Recibir",c>0&&ur()>=o,()=>{Uo(o)&&(e.ben++,Rn(),kt.brilla(),Vn("Recibiste una bendici\xF3n. Llevas "+e.ben+" de 5."))}),c>1&&Ri(kt.ICO.caldera,"Las "+c+" que me faltan","Quedas con las 5: perder\xEDas solo una cuarta parte de lo normal.",o*c,"Recibir",ur()>=o*c,()=>{Uo(o*c)&&(e.ben=5,Rn(),kt.brilla(),Vn("Llevas las 5 bendiciones."))}),Td("Las bendiciones son de "+Pt[n].n+". Cada personaje lleva las suyas.")}Ve("tb").hidden=Sn!=="banco",Sn==="banco"&&(Ve("tbs").textContent=ks(No()),Ve("tbn").max=Math.max(gt("oro"),No())),t.scrollTop=i,Ve("tm").textContent=`Mochila ${ba().length}/${Pl}`,Ve("tm").hidden=Sn==="templo"||Sn==="banco"}var Td=n=>{let e=document.createElement("p");e.className="va",e.textContent=n,Ve("tl").append(e)},Pn={get abierta(){return kl},abre(n){Sn=n,cs=(Ed[n][0]||[""])[0],Ta=1,kl=!0,Rd(""),Ve("tie").hidden=!1,Ea(),Ve("tl").scrollTop=0,Ve("tv").focus({preventScroll:!0})},cierra(){kl&&(kl=!1,Ve("tie").hidden=!0,document.activeElement&&document.activeElement.blur())}},J0=n=>{let e=Math.floor(+Ve("tbn").value)||0;if(e<1)return Vn("Escribe cu\xE1nto oro.",0);n(e)},K0=n=>{let e=D0(n);Vn(e?"Guardaste "+ks(e)+" de oro.":"No llevas oro encima.",e),Ve("tbn").value="",Ea()},Q0=n=>{let e=N0(n);Vn(e<0?"Tu mochila est\xE1 llena.":e?"Sacaste "+ks(e)+" de oro.":"No tienes oro en el banco.",e>0),Ve("tbn").value="",Ea()};function Hl(){let n=kt.yo.i,e=Mt[n],t=os(n);Ve("heq").innerHTML="";for(let s in Ls){if(s==="escudo"&&n!==0)continue;let r=e.eq[s],a=document.createElement("button");a.className="hu"+(r?"":" va"),a.innerHTML=r?ht[r[0]].i+(r[1]?`<b>+${r[1]}</b>`:""):`<small>${Ls[s]}</small>`;let o=r?gi(...r)+": "+Bs(...r):Ls[s]+": nada puesto";a.title=o,a.setAttribute("aria-label",o),a.onclick=()=>{let c=Ve("hmsg").dataset.s===s;!r||!c||s==="arma"?(Ve("hmsg").dataset.s=s,Ve("hmsg").textContent=r?gi(...r)+" \xB7 "+Bs(...r)+(s==="arma"?"":". Toca otra vez para quit\xE1rtelo."):Ls[s]+": no llevas nada. Borgan vende equipo."):(Ve("hmsg").dataset.s="",Ve("hmsg").textContent=c2(s),kt.hud(),Hl())},Ve("heq").append(a)}Ve("hst").innerHTML=`${t.vara?"Da\xF1o del arma <b>"+t.vara.join("\u2013")+"</b>":"Ataque <b>"+t.atk+"</b>"} \xB7 Armadura <b>${t.arm}</b>${t.poder>1.001?" \xB7 Hechizos <b>+"+Math.round((t.poder-1)*100)+" %</b>":""}<br>Oro <b>${ks(gt("oro"))}</b> \xB7 Bendiciones <b>${e.ben}/5</b> \xB7 Mochila <b>${ba().length}/${Pl}</b>`;let i=Ve("hmo");i.innerHTML="";for(let s=0;s<Pl;s++){let r=ba()[s],a=document.createElement(r?"button":"div");if(a.className="hu",r){let o=At[r[0]],c=o&&!Cd(r[0],n)?Vl(r[0],r[2],n):0;a.innerHTML=ht[r[0]].i+(r[1]>1?`<b>${r[1]}</b>`:r[2]?`<b>+${r[2]}</b>`:"")+(c>0?'<u class="up">\u25B2</u>':""),a.title=gi(r[0],r[2]),a.setAttribute("aria-label",gi(r[0],r[2])+(r[1]>1?", "+r[1]:"")),a.onclick=()=>{let l=Ve("hmsg").dataset.s==="m"+s+r[0];if(Ve("hmsg").dataset.s="m"+s+r[0],ti[r[0]])l?(kt.bebe(r[0]),Ve("hmsg").textContent=ht[r[0]].n+"."):Ve("hmsg").textContent=ht[r[0]].n+": recupera "+ti[r[0]].a.join("\u2013")+" de "+(ti[r[0]].c==="v"?"vida":"man\xE1")+". Toca otra vez para beberla.";else if(o)if(l)Ve("hmsg").dataset.s="",Ve("hmsg").textContent=o2(s),kt.hud();else{let h=Cd(r[0],n);Ve("hmsg").innerHTML=gi(r[0],r[2])+" \xB7 "+Bs(r[0],r[2])+". "+(h||"Toca otra vez para pon\xE9rtelo. "+eg(Vl(r[0],r[2],n)))}else Ve("hmsg").textContent=ht[r[0]].n+(rs[r[0]]?": Mirna paga "+rs[r[0]]+" de oro por cada uno.":".");Hl()}}i.append(a)}}function tg(n){kt=n,Ve("tx").onclick=()=>Pn.cierra(),addEventListener("keydown",e=>{e.key==="Escape"&&Pn.cierra()}),Ve("tbd").onclick=()=>J0(K0),Ve("tbr").onclick=()=>J0(Q0),Ve("tbda").onclick=()=>K0(gt("oro")),Ve("tbra").onclick=()=>Q0(No()),Ve("tbn").addEventListener("keydown",e=>e.stopPropagation())}function Gl(n){let e=new Map,t=new Map,i=n.clone();return ng(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function ng(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)ng(n.children[i],e.children[i],t)}var ze=n=>document.getElementById(n),et=Math.hypot,Id=Math.PI/180,An=[],te,Ue=null,Xo=!1,Vt=!1,br=[{},{},{},{}],Ld={},yr=0,Na=0,xi=0,ig=0,Ii=[],xr=[],l2=[1,.16,.1],si=[.45,.8,1],Ft=[1,.8,.35],ql=[.4,1,.45],Hn=[1,.45,.1],Sr=[1,.95,.85],lg=[[.85,.68,.32],[.66,.48,.22],[.95,.8,.45]],h2={muneco:{n:"Mu\xF1eco de pr\xE1ctica",fijo:1,vida:1e9,alto:1.9,r:.3,arma:"muneco"},espantajo:{n:"Espantajo",vida:70,exp:24,max:19,vel:1.75,alto:2,r:.32,cad:2,alc:1.25,arma:"espantajo",vuelve:14},rata:{n:"Rata de cripta",glb:"rata",vida:60,exp:28,max:16,vel:1.95,alto:1.35,r:.32,cad:2,alc:1.15,esc:1.45,ojo:5.5,pose:4,anda:1.7,vuelve:45,bo:.7,ga:1.7,botin:[["oro",.85,4,14],["cola",.35,1,1],["vida",.06,1,1],["mana",.08,1,1]]},esqueleto:{n:"Esqueleto",glb:"esqueleto",vida:120,exp:75,max:22,vel:1.7,alto:2.1,r:.32,cad:2,alc:1.4,esc:2.1,ojo:6,pose:5,anda:1.35,vuelve:60,bo:.6,ga:1.1,arma:"espadon",botin:[["oro",.9,12,34],["hueso",.45,1,2],["vida",.17,1,1],["mana",.17,1,1],["oxidada",.06,1,1],["casco",.02,1,1]]},guardian:{n:"Guardi\xE1n de la cripta",jefe:1,glb:"guardian",vida:950,exp:900,max:52,vel:1.45,alto:2.9,r:.52,cad:2.4,alc:1.95,esc:2.9,ojo:6.5,pose:6,anda:1,vuelve:240,bo:1.15,ga:2.6,arma:"hacha",golpe:{cada:8,rad:2.7,min:28,max:62},botin:[["oro",1,180,320],["vida",1,2,3],["mana",1,1,2],["sello",.6,1,1],["yelmoG",.12,1,1]]}},hg=[["muneco",-2.2,-39.9,1.57],["muneco",.2,-39.9,1.57],["espantajo",-7.2,-38.9,.4],["espantajo",2,-38.3,2.5]],Ua=68.1,Oa=8.5,hn=(n,e,t,i=-1.57)=>[n,Ua+e,Oa-t,i];hg.push(hn("rata",14.2,29.6),hn("rata",3.6,29.6,0),hn("rata",4.7,27.4,-1),hn("rata",22.6,28.4,3.1),hn("rata",24.4,30.3,2.2),hn("rata",22.9,30.4,1.5),hn("esqueleto",13.5,15.4),hn("esqueleto",11.9,18,-.8),hn("esqueleto",4.7,17.2,0),hn("esqueleto",2.6,17.7,0),hn("esqueleto",22.2,17,3.1),hn("rata",24.6,17.4,3.1),hn("esqueleto",2.7,8.3),hn("esqueleto",5.3,8.1),hn("rata",3.6,4.4),hn("esqueleto",22.2,8),hn("esqueleto",23.9,7.2),hn("guardian",13.5,3.5));var Fd=()=>{let n=te.yo.x-Ua,e=Oa-te.yo.y;return e<9.2?n<8?"Cripta \xB7 Osario":n>19?"Cripta \xB7 C\xE1mara del tesoro":"Cripta \xB7 Trono del Guardi\xE1n":e<21?n<9?"Cripta \xB7 Sarc\xF3fagos":n>18?"Cripta \xB7 Sala hundida":"Cripta \xB7 Gran sala":n<8?"Cripta \xB7 Nido de ratas":n>19?"Cripta \xB7 Pozo de huesos":"Cripta \xB7 Entrada"},Pa=n=>te.CASAS[3].f>.5||te.CASAS[2].f>.5||et(n.x-20.9,n.y+17.5)<3,u2=["Spine1","RightArm","RightForeArm","RightHand","LeftArm","LeftForeArm"],un=[{g:{RightArm:[0,-38,-8],RightForeArm:[0,-30,0],LeftArm:[0,-48,10],LeftForeArm:[0,-40,-35]},d:.55,k:[[0,0],[.3,{Spine1:[0,-6,-32],RightArm:[0,-165,-25],RightForeArm:[0,-35,0],LeftArm:[0,-30,20],LeftForeArm:[0,-35,-30]}],[.5,{Spine1:[0,16,34],RightArm:[0,-48,42],RightForeArm:[0,-6,0],LeftArm:[0,10,25],LeftForeArm:[0,-30,-20]}],[.68,{Spine1:[0,14,30],RightArm:[0,-30,46],LeftForeArm:[0,-30,-20]}],[1,0]]},{g:{RightArm:[0,-50,8],RightForeArm:[0,-38,12],LeftArm:[0,-52,-14],LeftForeArm:[0,-38,-34]},d:.6,k:[[0,0],[.22,{RightArm:[0,-62,10],RightForeArm:[0,-28,8],LeftArm:[0,-62,-16],LeftForeArm:[0,-30,-34]}],[.34,{Spine1:[0,-9,0],RightArm:[0,-78,10],RightForeArm:[0,-34,8],LeftArm:[0,-74,-16],LeftForeArm:[0,-34,-34]}],[.62,{RightArm:[0,-62,10],RightForeArm:[0,-28,8],LeftArm:[0,-62,-16],LeftForeArm:[0,-30,-34]}],[1,0]]},{g:{RightArm:[0,-42,-14],RightForeArm:[0,-42,0],RightHand:[0,78,0]},d:.7,k:[[0,0],[.32,{Spine1:[0,-10,-16],RightArm:[0,-128,-22],RightForeArm:[0,-22,0],RightHand:[0,118,0],LeftArm:[0,-16,10]}],[.52,{Spine1:[0,12,16],RightArm:[0,-78,8],RightForeArm:[0,-8,0],RightHand:[0,112,0],LeftArm:[0,-70,20],LeftForeArm:[0,-20,0]}],[.72,{Spine1:[0,10,14],RightArm:[0,-74,8],RightForeArm:[0,-8,0],RightHand:[0,108,0],LeftArm:[0,-66,20]}],[1,0]]}];un[3]=un[2];un[4]={g:{Spine1:[0,14,0],RightArm:[0,-42,-10],RightForeArm:[0,-40,0],LeftArm:[0,-42,10],LeftForeArm:[0,-40,0]},d:.5,k:[[0,0],[.34,{Spine1:[0,-12,-12],RightArm:[0,-135,-30],RightForeArm:[0,-30,0],LeftArm:[0,-110,30],LeftForeArm:[0,-30,0]}],[.56,{Spine1:[0,30,10],RightArm:[0,-40,38],RightForeArm:[0,-10,0],LeftArm:[0,-34,-38],LeftForeArm:[0,-10,0]}],[1,0]]};un[5]={g:{RightArm:[0,-40,-10],RightForeArm:[0,-32,0],LeftArm:[0,-26,14],LeftForeArm:[0,-34,0]},d:.6,k:un[0].k};un[6]={g:{Spine1:[0,6,0],RightArm:[0,-34,-6],RightForeArm:[0,-26,0],LeftArm:[0,-30,8],LeftForeArm:[0,-40,-20]},d:.85,k:[[0,0],[.4,{Spine1:[0,-14,-34],RightArm:[0,-160,-26],RightForeArm:[0,-30,0],LeftArm:[0,-120,10],LeftForeArm:[0,-40,0]}],[.58,{Spine1:[0,22,34],RightArm:[0,-46,40],RightForeArm:[0,-8,0],LeftArm:[0,-20,20],LeftForeArm:[0,-20,0]}],[.75,{Spine1:[0,20,30],RightArm:[0,-32,42],LeftArm:[0,-14,16]}],[1,0]]};var $l={d:1.5,k:[[0,0],[.35,{Spine1:[0,-20,0],RightArm:[0,-168,-14],RightForeArm:[0,-18,0],LeftArm:[0,-165,14],LeftForeArm:[0,-18,0]}],[.66,{Spine1:[0,-24,0],RightArm:[0,-172,-14],RightForeArm:[0,-14,0],LeftArm:[0,-168,14],LeftForeArm:[0,-14,0]}],[.74,{Spine1:[0,38,0],RightArm:[0,-52,-6],RightForeArm:[0,-4,0],LeftArm:[0,-52,6],LeftForeArm:[0,-4,0]}],[.86,{Spine1:[0,34,0],RightArm:[0,-46,-6],LeftArm:[0,-46,6]}],[1,0]]},Wl=(n,e)=>({d:.85,k:[[0,0],[.3,{Spine1:[0,-10,0],RightArm:[0,-140,-22],RightForeArm:[0,-22,0],RightHand:e,...n}],[.7,{Spine1:[0,-10,0],RightArm:[0,-148,-22],RightForeArm:[0,-22,0],RightHand:e,...n}],[1,0]]}),Xl=[Wl({LeftArm:[0,-30,20],LeftForeArm:[0,-35,-30]},[0,0,0]),Wl({},[0,0,0]),Wl({},[0,135,0]),Wl({},[0,135,0])],jl={d:.6,k:[[0,0],[.15,{RightArm:[0,-80,-30],LeftArm:[0,-60,40]}],[.8,{RightArm:[0,-80,-30],LeftArm:[0,-60,40]}],[1,0]],vuelta:1},Ql={d:.3,k:[[0,0],[.3,{Spine1:[0,-22,0],RightArm:[0,14,-14],LeftArm:[0,14,14]}],[1,0]]};un[0].lento={...un[0],d:.95};jl.corta={...jl,d:.35,vuelta:0};$l.rapido={...$l,d:.57};var f2=new Dt,d2=new Dt,sg=new Dt,rg=new Dt,p2=new En(0,0,0,"ZYX"),ug=n=>n*n*(3-2*n),Dd=(n,e,t=1)=>n?e.setFromEuler(p2.set(n[0]*Id*t,n[1]*Id*t,n[2]*Id*t,"ZYX")):e.identity();function m2(n,e,t,i,s){let r=n.k,a=1;for(;a<r.length-1&&e>r[a][0];)a++;let o=r[a-1],c=r[a],l=ug(Math.min(1,Math.max(0,(e-o[0])/(c[0]-o[0])))),h=u=>u[1]===0?i&&i[t]:u[1][t];return Dd(h(o),s),Dd(h(c),rg),s.slerp(rg,l)}function yn(n,e,t){n.an={A:e,t:0,c:t}}function Yo(n){if(n.hq)for(let e in n.hq)n.hu[e].quaternion.copy(n.hq[e]);n.hq=null}function eh(n,e,t=n===te.yo&&Ue&&!Vt){let i=n.pose??n.i;n.gw=(n.gw||0)+((t?1:0)-(n.gw||0))*Math.min(1,e*8);let s=-1,r;if(n.vu=0,n.an&&(r=n.an.A,n.an.t+=e,s=n.an.t/r.d,s>=1?(n.an=null,s=-1):r.vuelta&&(n.vu=ug(s)*Math.PI*2)),s<0&&n.gw<.01||!n.hu)return;n.g.updateWorldMatrix(!0,!1),n.hq={};let a=d2.setFromAxisAngle(new D(0,0,1),n.g.rotation.z).clone().invert(),o=new Dt,c=new Dt,l=new Dt;for(let h of u2){let u=n.hu[h];u&&(Dd(un[i].g[h],l),c.copy(f2).slerp(l,n.gw),s>=0&&(m2(r,s,h,n.gw>.4?un[i].g:null,sg),c.copy(sg)),!(Math.abs(c.w)>.99999)&&(n.hq[h]=u.quaternion.clone(),u.parent.updateWorldMatrix(!0,!1),u.parent.getWorldQuaternion(o),o.premultiply(a),c.multiply(o).premultiply(o.invert()),u.quaternion.premultiply(c)))}}function fg(n){n.hu={},n.g.traverse(e=>{(e.isBone||/mixamorig/.test(e.name))&&(n.hu[e.name.replace(/^mixamorig:?/,"")]=e)}),n.mix.update(0),n.g.position.set(0,0,0),n.g.rotation.z=0,n.g.updateMatrixWorld(!0)}var g2=["espada","ballesta","baston","rama"],x2=(n,e)=>{let t=Mt[n.i].eq[e];return t&&At[t[0]].t||0};function zd(n){let e=x2(n,"arma");if(n.ta!==e&&(n.ta=e,n.arma.geometry.dispose(),n.arma.geometry=wd(g2[n.i],e)),n.esc){let t=Mt[n.i].eq.escudo;n.esc.visible=!!t,t&&n.te!==At[t[0]].t&&(n.te=At[t[0]].t,n.esc.geometry.dispose(),n.esc.geometry=wd("escudo",n.te))}}function Go(n,e,t,i,s,r,a,o=[0,0,0]){let c=n.hu[t],l=new Et(Ho[e](),te.matPJ(Bl,a));l.frustumCulled=!1;let h=new D(...i).normalize(),u=new D(...s),f=u.clone().cross(h).normalize();u.copy(h).cross(f);let d=new D().setFromMatrixPosition(c.matrixWorld),m=new D().setFromMatrixColumn(c.matrixWorld,1).normalize();d.addScaledVector(m,.1*(n.D&&n.D.jefe?1.6:1)).add(new D(...o));let v=new ke().makeBasis(h,f,u).scale(new D(r,r,r)).setPosition(d);return l.matrixAutoUpdate=!1,l.matrix.copy(c.matrixWorld).invert().multiply(v),c.add(l),l}function dg(n){fg(n);let e=(10+n.i*6+3)/255;n.i===0?(n.arma=Go(n,"espada","RightHand",[1,-.12,-.22],[0,-1,.2],1.12,e),Go(n,"escudo","LeftForeArm",[0,0,1],[.55,1,0],1,e,[.1,.1,0]),(n.esc=n.hu.LeftForeArm.children.at(-1)).matrix.multiply(new ke().makeRotationZ(-Math.PI/2))):n.i===1?n.arma=Go(n,"ballesta","RightHand",[.25,0,-1],[1,0,.25],1.05,e):n.arma=Go(n,n.i===2?"baston":"rama","RightHand",[.1,0,1],[1,0,-.1],1,e),n.ta=-1,zd(n),n.punta=[1.05,.62,1.22,1.27][n.i],n.g.position.set(n.x,n.y,.05),n.g.rotation.z=n.a}var v2=new D,_r=n=>(n.arma.updateWorldMatrix(!0,!1),v2.set(n.punta,0,0).applyMatrix4(n.arma.matrixWorld).clone()),Wo=[],y2=0;function us(n,e,t,i,s,r){let a=Wo.find(o=>!o.on);a||(Wo.length<16?(a={el:document.createElement("div")},a.el.className="num",ze("ets").append(a.el),Wo.push(a)):a=Wo.reduce((o,c)=>o.t>c.t?o:c)),a.on=1,a.t=0,a.x=n+[0,.42,-.42,.2][y2++%4],a.y=e,a.z=t,a.el.textContent=i,a.el.style.color=s,a.el.style.fontSize=(r?22:17)+"px",a.el.hidden=!1}var Nd=0;function mn(n,e=2.2){ze("aviso").textContent=n,ze("aviso").hidden=!1,Nd=e}function _2(){hg.forEach(([n,e,t,i],s)=>{let r=h2[n],a=null,o=null;r.glb||(a=new Jt,o=new Et(Ho[r.arma](),te.matPJ(Bl,(82+s%7*6)/255,.35)),o.frustumCulled=!1,o.scale.setScalar(n==="muneco"?1:1.06),a.add(o),te.S.add(a));let c=document.createElement("div");c.className="et en",c.innerHTML="<b></b><s><u></u></s>",c.firstChild.textContent=r.n,c.hidden=!0,ze("ets").append(c),An.push({k:n,D:r,x:e,y:t,a:i,x0:e,y0:t,a0:i,g:a,m:o,et:c,v:r.vida,vivo:!0,ti:0,sac:0,go:0,fr:0,pa:0,cd:1,ani:s*1.3,pose:r.pose,id:s%7,lis:!r.glb})})}async function Bd(){let n=new hr;for(let e of["rata","esqueleto","guardian"]){let t;try{t=await n.loadAsync(e+".glb"+te.V)}catch{continue}t.animations.forEach(i=>i.tracks.forEach(s=>{if(/Hips\.position$/.test(s.name)){let r=s.values;for(let a=0;a<r.length;a+=3)r[a]=r[0],r[a+2]=r[2]}})),t.scene.traverse(i=>{i.isMesh&&(i.material.map.colorSpace=dn,te.COLA.push(()=>te.R.initTexture(i.material.map)))});for(let i of An){if(i.D.glb!==e)continue;let s=Gl(t.scene),r=new Jt,a=new Jt;a.rotation.x=Math.PI/2,a.scale.setScalar(i.D.esc),a.add(s),r.add(a),s.traverse(o=>{o.isMesh&&(o.material=te.matPJ(o.material.map,(82+i.id*6)/255,i.D.bo,i.D.ga),o.frustumCulled=!1)}),i.mix=new cr(s),i.ac={};for(let o of t.animations)i.ac[o.name]=i.mix.clipAction(o),i.ac[o.name].play().setEffectiveWeight(o.name==="idle"?1:0);i.ac.idle.time=i.ani,i.w=0,i.g=r,i.m=a,fg(i),i.D.arma&&(i.arma=Go(i,i.D.arma,"RightHand",i.D.jefe?[1,-.1,.05]:[1,-.12,-.22],[0,-1,.2],i.D.jefe?1.35:1.1,(82+i.id*6+3)/255)),r.position.set(i.x,i.y,.05),r.rotation.z=i.a,r.visible=!1,te.S.add(r),i.lis=!0}}}var Pi=()=>An.filter(n=>n.vivo&&n.lis);function La(n,e=!0){if(n&&Pa(te.yo)){mn("Aqu\xED no se puede pelear: es zona protegida.");return}Ue=n,Xo=!!n&&e,_n()}var M2=()=>Ue;function kd(n,e){let t=null,i=1;for(let s of Pi()){let r=s.D.alto/1.9,[a,o]=te.pant(s.x,s.y,.95*r),c=et((n-a)/(.75*r),(e-o)/(1.05*r));c<i&&(i=c,t=s)}return t?(La(t===Ue?null:t),!0):!1}function pg(n=8,e){let t=null,i=n;for(let s of Pi()){let r=et(s.x-te.yo.x,s.y-te.yo.y)+(s===e?50:0)+(s.D.fijo?.6:0);r<i&&(i=r,t=s)}return t}var Li=(n,e)=>{let t=et(e.x-n.x,e.y-n.y),i=Math.ceil(t/.3);for(let s=1;s<i;s++){let r=n.x+(e.x-n.x)*s/i,a=n.y+(e.y-n.y)*s/i;for(let o of n.x>60?te.cajasC:te.cajas){let c=o[1]-o[0],l=o[3]-o[2];if(Math.max(c,l)>1.6&&Math.min(c,l)>.19&&!(o[2]<-39&&l<.6)&&r>o[0]&&r<o[1]&&a>o[2]&&a<o[3])return!1}}return!0},pn=(n,e)=>Ii.push({t:n,f:e});function $o(n,e,t,i,s,r){let[a,o]=te.pant(n,e,t);xr.push({x:a,y:o,r:i,w:s,d:r,t:0})}function Gn(n,e,t={}){if(!n.vivo)return;let i=n.D.alto;if(e===null){us(n.x,n.y,i,"Falla","#cfd6dc");return}e=Math.max(0,e),t.dot||(n.go=1),n.gx=n.x-te.yo.x,n.gy=n.y-te.yo.y,us(n.x,n.y,Math.min(i,2.3)+.5,e||"0",t.col||"#ff5a45",t.gr),n.D.glb&&!n.D.jefe&&!n.an&&!t.dot&&yn(n,Ql),nn(n.x,n.y,1.05,t.n||7,X.CHISPA,mg[n.k]||lg,{v:2.1,w:.1,vz:2,d:.5}),t.frena&&(n.fr=t.frena),!n.D.fijo&&(n.sac=9,gg(n),n.v-=e,n.v<=0&&A2(n))}var mg={rata:[[.75,.1,.08],[.5,.05,.05]],esqueleto:[[.9,.86,.72],[.7,.65,.52]],guardian:[[.35,.85,1],[.45,.48,.55]]},gg=n=>{for(let e of An)e!==n&&e.D.glb&&e.vivo&&et(e.x-n.x,e.y-n.y)<3.2&&!(e.sac>0)&&Li(e,n)&&(e.sac=7)},Ia=[];function b2(n){let e=[];for(let[r,a,o,c]of n.D.botin||[])Math.random()<a&&e.push([r,o+Math.floor(Math.random()*(c-o+1))]);if(!e.length)return;let t=Ia.find(r=>!r.L);if(!t)if(Ia.length<10){let r=new Et(Ho.saco(),te.matPJ(Bl,.48627450980392156,.6));r.frustumCulled=!1,te.S.add(r),t={m:r},Ia.push(t)}else t=Ia[0];let i=n.x,s=n.y;Object.assign(t,{L:e,x:i,y:s,t:-.75}),t.m.visible=!1}function S2(n){let e=te.yo;for(let t of Ia){if(!t.L){t.m.visible=!1;continue}if(t.t+=n,t.t<0)continue;t.m.visible=et(t.x-e.x,t.y-e.y)<14;let i=Math.min(1,t.t/.35);if(t.m.position.set(t.x,t.y,.05+Math.sin(i*Math.PI)*.5),t.m.scale.setScalar(.5+.75*i),t.t>.3&&Math.floor(t.t*1.4)!==Math.floor((t.t-n)*1.4)&&ne({tipo:X.DESTELLO,c:Ft,x:t.x+(Math.random()-.5)*.3,y:t.y,z:.35+Math.random()*.2,w:.12,w1:.34,d:.35}),t.t>.45&&!Vt&&et(t.x-e.x,t.y-e.y)<1.15){let s=[],r=[];for(let a of t.L)(Ns(a[0],a[1])?s:r).push(a);s.length?(mn("Recogiste: "+s.map(([a,o])=>a==="oro"?o+" de oro":(o>1?o+"\xD7 ":"")+ht[a].n).join(", "),2.8),nn(t.x,t.y,.4,8,X.DESTELLO,Ft,{v:1,w:.2,vz:2.2,g:3,d:.6})):t.no>performance.now()||(t.no=performance.now()+4e3,mn("Tu mochila est\xE1 llena.")),t.L=r.length?r:null}t.t>120&&(t.L=null)}}function A2(n){n.dot=null,n.st=n.ra=0,n.vivo=!1,n.ti=0,n.v=0;let e=te.yo.i;if(Ue===n&&(Ue=null),b2(n),n.an=null,n.D.jefe){vi=.35,mn("\xA1Venciste al Guardi\xE1n de la cripta!",4);for(let s=0;s<3;s++)ne({tipo:X.ANILLO,c:[.35,.85,1],x:n.x,y:n.y,z:.1,w:.6,h:.45,w1:7,h1:5.2,d:1,e:s*.2})}nn(n.x,n.y,1,20,X.CHISPA,mg[n.k]||lg,{v:3,w:.13,vz:3.2,d:.8});for(let s=0;s<7;s++)ne({tipo:X.HUMO,c:[.36,.28,.4],x:n.x+(Math.random()-.5)*.6,y:n.y+(Math.random()-.5)*.4,z:.3+Math.random()*.9,vx:0,vy:0,vz:.7,w:.4,w1:.95,d:.7+Math.random()*.4,e:.25});let t=Mt[e],i=F0(e,n.D.exp);us(te.yo.x,te.yo.y,2.3,"+"+n.D.exp+" exp","#ffffff"),i&&w2(t),Rn(),_n()}function w2(n){mn("\xA1Subiste a nivel "+n.n+"!"+(Sa.length?" Aprendiste: "+Sa.map(t=>t.n).join(", ")+".":""),Sa.length?5:3.2),jo();let e=te.yo;ne({tipo:X.COLUMNA,c:Ft,sigue:e,x:e.x,y:e.y,z:3.1,w:1.5,h:4.2,d:1.5});for(let t=0;t<2;t++)ne({tipo:X.ANILLO,c:Ft,sigue:e,x:e.x,y:e.y,z:.1,w:.5,h:.38,w1:3.6,h1:2.7,d:.8,e:t*.22});nn(e.x,e.y,.6,16,X.DESTELLO,Ft,{v:1.6,w:.3,vz:2.6,g:2,d:1})}var Zl=(n,e)=>{let t=te.yo.i;if(z0(t,n,e)){let s=Mt[t];mn((n==="magia"?"Nivel de magia":n==="escudo"?"Escudo":Pt[t].arma)+": subiste a "+s[n][0],2.6)}};function Da(n,e,t,i,s,r){let a=ne({tipo:t,c:i,x:n.x,y:n.y,z:n.z,w:s.w,h:s.h,d:9,r:0}),o=c=>{let h=e.x-a.x,u=e.y-a.y,f=1.1-a.z,d=et(h,u,f),m=(s.v||11)*c,[v,g]=te.pant(h,u,f),[p,w]=te.pant(0,0,0);if(a.r=s.gira?a.r+s.gira*c:Math.atan2(g-w,v-p),s.cola&&Math.random()<.75&&ne({tipo:X.CHISPA,c:s.cola,x:a.x,y:a.y,z:a.z,vx:(Math.random()-.5)*.8,vy:0,vz:(Math.random()-.2)*.9,w:.15,w1:.03,d:.35}),s.luz&&xi%2===0&&$o(a.x,a.y,a.z,.75,.22,.08),d<=m+.15||a.t>3)return a.t=99,r(),!0;a.x+=h/d*m,a.y+=u/d*m,a.z+=f/d*m};Ii.push({t:0,p:o})}var vr=(n,e,t=9)=>{ne({tipo:X.DESTELLO,c:e,x:n.x,y:n.y,z:1.1,w:.5,w1:1.3,d:.22}),nn(n.x,n.y,1.1,t,X.CHISPA,[e,Sr],{v:2.4,w:.12,d:.4})};function T2(n){let e=te.yo,t=e.i;yn(e,un[t]);let i=Md(t);if(i===null&&e.buf&&e.buf.ojo>0)for(;i===null;)i=Md(t);i!==null&&(i=Math.round(i*xg(e))),t===0?pn(.2,()=>{let s=Math.atan2(n.y-e.y,n.x-e.x);Ar(e,s,Sr,1.5),Gn(n,i),E2()||Zl("arma")}):t===1?pn(.19,()=>{let s=_r(e);ne({tipo:X.DESTELLO,c:Ft,x:s.x,y:s.y,z:s.z,w:.3,w1:.6,d:.12}),Da(s,n,X.VIROTE,[.62,.42,.22],{w:.85,h:.26,v:15},()=>{i!==null&&vr(n,Sr,5),Gn(n,i)}),Zl("arma")}):pn(.3,()=>{let s=_r(e),r=t===2;Da(s,n,r?X.FUEGO:X.HIELO,si,r?{w:.55,h:.55,v:10,cola:Hn,luz:1}:{w:.62,h:.24,v:11,cola:si},()=>{vr(n,r?Hn:si,6),r&&$o(n.x,n.y,1,1.1,.4,.25),Gn(n,i,{col:r?"#ff9a3c":"#8fd8ff"})})})}var Ar=(n,e,t,i,s=0)=>{let[r,a]=te.pant(Math.cos(e),Math.sin(e),0),[o,c]=te.pant(0,0,0);ne({tipo:X.TAJO,c:t,x:n.x+Math.cos(e)*.35,y:n.y+Math.sin(e)*.35,z:1.05,w:i*1.6,h:i*1.35,r:Math.atan2(a-c,r-o),d:.24,e:s})},E2=()=>Vt,C2=n=>n.buf||(n.buf={}),R2={prisa:"carga",reto:"desafio",fuerza:"furia",ojo:"halcon",manto:"manto",brota:"brotes"},th=n=>(n.buf&&n.buf.prisa>0?1.5:1)*os(n.i).vel,xg=n=>n.buf&&(n.buf.fuerza>0||n.buf.ojo>0)?1.35:1,I2=(n,e)=>{if(!n.vivo||n.D.fijo)return;let t=n.D.jefe?.4:1;if(e.frena&&(n.fr=Math.max(n.fr,e.frena*t)),e.aturde&&(n.st=Math.max(n.st||0,e.aturde*t),n.an&&!n.D.jefe&&(n.an=null)),e.raiz&&(n.ra=Math.max(n.ra||0,e.raiz*t)),e.dot){let[i,s,r]=e.dot,a=e.f(Mt[te.yo.i],os(te.yo.i));n.dot={n:i,t:1,d:Math.max(1,Math.round((a[0]+a[1])/2*s)),k:r}}};function P2(n,e){if(n.st=Math.max(0,(n.st||0)-e),n.ra=Math.max(0,(n.ra||0)-e),n.st>0&&n.g.visible){let i=xi*.13;for(let s=0;s<3;s++){let r=i+s*2.094;mr({tipo:X.DESTELLO,c:Ft,x:n.x+Math.cos(r)*.42,y:n.y+Math.sin(r)*.3,z:n.D.alto+.12,w:.3,u:.15})}}let t=n.dot;if(t&&(t.t-=e,t.t<=0)){t.t+=1,t.n--,t.n<=0&&(n.dot=null);let i=t.k==="quema"?Hn:t.k==="sangra"?[.85,.06,.06]:[.45,.95,.25];for(let s=0;s<4;s++)ne({tipo:t.k==="quema"?X.FUEGO:X.CHISPA,c:i,x:n.x+(Math.random()-.5)*.5,y:n.y-.05,z:.5+Math.random()*.8,vx:0,vy:0,vz:t.k==="quema"?1.2:.6,w:t.k==="quema"?.42:.15,w1:.06,r:t.k==="quema"?-1.57:0,d:.5});Gn(n,t.d,{dot:1,n:2,col:t.k==="quema"?"#ff9a3c":t.k==="sangra"?"#ff4a3c":"#a6e85a"})}}var L2=n=>{let[e,t]=te.pant(Math.cos(n),Math.sin(n),0),[i,s]=te.pant(0,0,0);return Math.atan2(t-s,e-i)},vg=(n,e,t)=>Pi().filter(i=>et(i.x-n,i.y-e)<=t+i.D.r),D2=(n,e)=>Math.abs(((n-e+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI),N2=(n,e,t)=>Pi().filter(i=>{let s=et(i.x-n.x,i.y-n.y);return s<=t.alc+i.D.r&&(s<.9||D2(Math.atan2(i.y-n.y,i.x-n.x),e)<=t.ang)&&Li(n,i)}),U2=(n,e,t)=>Pi().filter(i=>{let s=i.x-n.x,r=i.y-n.y,a=s*Math.cos(e)+r*Math.sin(e),o=Math.abs(-s*Math.sin(e)+r*Math.cos(e));return a>-.2&&a<=t.alc+i.D.r&&o<=t.anc/2+i.D.r+.1&&Li(n,i)}),yg=(n,e)=>{let t=Mt[n.i],i=Cn(t,n.i);e=Math.min(e,Math.max(0,Math.round(i-t.v))),t.v+=e,e&&us(n.x,n.y,2.3,"+"+e,"#7dff8a")};function Ud(n){let e=te.yo,t=e.i,i=zo(t,n);if(!i){hs(!0,n);return}_g(i)}function _g(n){let e=te.yo,t=e.i,i=Mt[t],s=br[t];if(Vt||tn.abierta||Pn.abierta)return;if(i.n<n.niv)return mn(n.n+": necesitas nivel "+n.niv+".");if(s[n.id]>0||Na>0)return;if(i.m<n.mana)return mn("No tienes man\xE1 suficiente.");let r=null,a=null;if(n.t!=="cura"&&!(n.t==="bufo"&&n.b!=="reto")){if(Pa(e))return mn("Aqu\xED no se puede pelear: es zona protegida.");if(n.alc){if(r=Ue&&Ue.vivo&&et(Ue.x-e.x,Ue.y-e.y)<=n.alc+(n.t==="cono"||n.t==="linea"?.3:0)?Ue:O2(n.alc),!r)return mn("No hay ning\xFAn enemigo a tu alcance.");if(!Li(e,r))return mn("Algo tapa el camino.");if(Ue||La(r),Hs(e,r,1),n.t==="varios"||n.t==="cadena"){a=[r];let l=n.t==="cadena"?null:e;for(;a.length<n.k;){let h=l||a[a.length-1],u=Pi().filter(f=>!a.includes(f)&&et(f.x-h.x,f.y-h.y)<(l?n.alc:3.4)&&Li(h,f)).sort((f,d)=>et(f.x-h.x,f.y-h.y)-et(d.x-h.x,d.y-h.y))[0];if(!u)break;a.push(u)}}}else if(!Pi().some(l=>et(l.x-e.x,l.y-e.y)<=n.rad+l.D.r))return mn("No hay ning\xFAn enemigo a tu alcance.")}i.m-=n.mana,s[n.id]=n.cd,Na=.7,Zl("magia",n.mana);let o=()=>bd(t,n,xg(e)),c=vg;if(n.t==="bufo"&&n.b!=="brota"&&Mg(e,n.b,n.s),Ld[n.id])return Ld[n.id]({p:e,e:r,l:a,H:n,D:n.t==="cura"?()=>bd(t,n):o,cura:yg,cerca:l=>te.PJ.filter(h=>h===e||et(h.x-e.x,h.y-e.y)<l)}),n.t==="cura"&&pn(.3,()=>{Rn(),_n()}),_n();if(n.t==="cura"){yn(e,Xl[t]);let l=[e];if(n.rad)for(let h of te.PJ)h!==e&&et(h.x-e.x,h.y-e.y)<n.rad&&l.push(h);return pn(.28,()=>{for(let h of l){let u=Mt[h.i],f=Cn(u,h.i),d=Math.min(o(),Math.max(0,Math.round(f-u.v)));u.v+=d;let m=[Ft,Ft,[1,.62,.35],ql][t];us(h.x,h.y,2.3,"+"+d,"#7dff8a"),ne({tipo:X.COLUMNA,c:m,sigue:h,x:h.x,y:h.y,z:2.2,w:1.15,h:3,d:.8}),ne({tipo:X.ANILLO,c:m,sigue:h,x:h.x,y:h.y,z:.08,w:.4,h:.3,w1:2,h1:1.5,d:.55});for(let v=0;v<7;v++)ne({tipo:X.CRUZ,c:t===3?ql:m,x:h.x+(Math.random()-.5)*1,y:h.y+(Math.random()-.5)*.6,z:.3+Math.random()*.8,vx:0,vy:0,vz:1+Math.random()*.7,w:.22,w1:.13,d:.8+Math.random()*.4,e:Math.random()*.25})}t===3&&ne({tipo:X.ANILLO,c:ql,x:e.x,y:e.y,z:.06,w:.6,h:.45,w1:n.rad*2,h1:n.rad*1.5,d:.7}),Rn(),_n()}),_n()}if(n.id==="golpe")yn(e,un[0]),pn(.18,()=>{let l=Math.atan2(r.y-e.y,r.x-e.x);Ar(e,l,Hn,1.9),Ar(e,l,Ft,1.5,.05),vr(r,Ft,12),ne({tipo:X.ANILLO,c:Hn,x:r.x,y:r.y,z:1,w:.4,w1:1.9,d:.3}),Gn(r,o(),{gr:1}),vi=.12});else if(n.id==="giro"){yn(e,jl);for(let l=0;l<4;l++)pn(.1+l*.09,()=>{let h=l*1.571+.4;ne({tipo:X.TAJO,c:l%2?si:Sr,sigue:e,x:e.x,y:e.y,z:1,w:n.rad*1.9,h:n.rad*1.45,r:h,d:.26})});pn(.2,()=>{ne({tipo:X.ANILLO,c:Sr,x:e.x,y:e.y,z:.1,w:.6,h:.45,w1:n.rad*2.1,h1:n.rad*1.6,d:.35});for(let l of c(e.x,e.y,n.rad))Gn(l,o(),{gr:1})})}else if(n.id==="santo")yn(e,un[1]),pn(.19,()=>Da(_r(e),r,X.VIROTE,Ft,{w:1.15,h:.34,v:15,cola:Ft,luz:1},()=>{vr(r,Ft,12),ne({tipo:X.COLUMNA,c:Ft,x:r.x,y:r.y,z:2.55,w:.8,h:3.4,d:.5}),ne({tipo:X.ANILLO,c:Ft,x:r.x,y:r.y,z:1,w:.4,w1:1.7,d:.35}),Gn(r,o(),{gr:1,col:"#ffd873"})}));else if(n.id==="lluvia"){yn(e,Xl[t]);let l=r.x,h=r.y;ne({tipo:X.ANILLO,c:Ft,x:l,y:h,z:.06,w:n.rad*2,h:n.rad*1.5,w1:n.rad*2.1,h1:n.rad*1.6,d:.9});for(let u=0;u<16;u++){let f=Math.random()*6.28,d=Math.sqrt(Math.random())*n.rad,m=l+Math.cos(f)*d,v=h+Math.sin(f)*d*.85,g=.25+u*.03;ne({tipo:X.VIROTE,c:[.62,.42,.22],x:m-.9,y:v,z:5.2,vx:3,vy:0,vz:-17,w:.8,h:.24,r:-1.33,d:.3,e:g}),ne({tipo:X.DESTELLO,c:Ft,x:m,y:v,z:.15,w:.25,w1:.6,d:.18,e:g+.29})}pn(.62,()=>{for(let u of c(l,h,n.rad))Gn(u,o(),{gr:1})})}else if(n.id==="llama")yn(e,un[2]),pn(.32,()=>Da(_r(e),r,X.FUEGO,Hn,{w:1.05,h:1.05,v:10,cola:Hn,luz:1},()=>{vr(r,Hn,14);for(let l=0;l<6;l++)ne({tipo:X.FUEGO,c:Hn,x:r.x+(Math.random()-.5)*.5,y:r.y-.05,z:.5+Math.random()*.7,vx:0,vy:0,vz:1.6,w:.55,w1:.15,r:-1.57,d:.45+Math.random()*.25,e:Math.random()*.15});$o(r.x,r.y,1,1.9,.6,.5),Gn(r,o(),{gr:1,col:"#ff9a3c"})}));else if(n.id==="estallido"){yn(e,un[2]);let l=r.x,h=r.y;ne({tipo:X.ANILLO,c:[.75,.13,.06],x:l,y:h,z:.06,w:n.rad*2,h:n.rad*1.5,w1:n.rad*1.9,h1:n.rad*1.45,d:.6}),ne({tipo:X.FUEGO,c:Hn,x:l+2.2,y:h,z:6,vx:-2.2/.45,vy:0,vz:-5.6/.45,w:1.7,r:-1.95,d:.45,e:.12}),pn(.57,()=>{$o(l,h,.6,2.3,.6,.55),vi=.22,ne({tipo:X.ANILLO,c:Hn,x:l,y:h,z:.2,w:.6,h:.45,w1:n.rad*2.5,h1:n.rad*1.9,d:.4}),ne({tipo:X.DESTELLO,c:[1,.7,.25],x:l,y:h,z:.6,w:1,w1:3.6,d:.25});for(let u=0;u<20;u++){let f=u/20*6.28,d=(u%2?.45:.95)*n.rad;ne({tipo:X.FUEGO,c:Hn,x:l+Math.cos(f)*d*.5,y:h+Math.sin(f)*d*.4,z:.35,vx:Math.cos(f)*d*1.6,vy:Math.sin(f)*d*1.3,vz:1.3+Math.random()*1.6,g:1,w:.55+Math.random()*.75,w1:.2,r:-1.57,d:.5+Math.random()*.35})}nn(l,h,.5,20,X.CHISPA,[Hn,Ft],{v:4,w:.14,vz:3,d:.8});for(let u of c(l,h,n.rad))Gn(u,o(),{gr:1,col:"#ff9a3c"})})}else if(n.id==="hielo")yn(e,un[3]),pn(.32,()=>Da(_r(e),r,X.HIELO,si,{w:1.25,h:.42,v:12,cola:si},()=>{vr(r,si,10);for(let l=0;l<5;l++)ne({tipo:X.HIELO,c:si,x:r.x+(l-2)*.17,y:r.y-.1,z:.35+l%2*.15,w:.75-Math.abs(l-2)*.12,h:.26,r:1.57-(l-2)*.25,d:.8});nn(r.x,r.y,1,6,X.COPO,[.8,.95,1],{v:1.4,w:.28,vz:1.4,g:2,d:.8,vr:4}),Gn(r,o(),{gr:1,col:"#8fd8ff",frena:n.frena})}));else if(n.id==="ventisca"){yn(e,Xl[t]);let l=e.x,h=e.y;for(let u=0;u<2;u++)ne({tipo:X.ANILLO,c:si,x:l,y:h,z:.08,w:.6,h:.45,w1:n.rad*2.2,h1:n.rad*1.65,d:.6,e:.2+u*.18});for(let u=0;u<40;u++){let f=Math.random()*6.28,d=(.25+.75*Math.sqrt(Math.random()))*n.rad;ne({tipo:u%5?X.COPO:X.HIELO,c:u%5?[.8,.95,1]:si,x:l+Math.cos(f)*d,y:h+Math.sin(f)*d*.85,z:u%5?.7+Math.random()*1.1:.32,vx:u%5?-Math.sin(f)*2.6:0,vy:u%5?Math.cos(f)*2.2:0,vz:u%5?-1.2:0,w:u%5?.26:.75,h:u%5?.26:.27,r:u%5?f:1.57+(Math.random()-.5)*.4,vr:u%5?4:0,d:.75+Math.random()*.3,e:.2+Math.random()*.4})}pn(.42,()=>{for(let u of c(l,h,n.rad))Gn(u,o(),{gr:1,col:"#8fd8ff",frena:n.frena})})}_n()}var Mg=(n,e,t)=>{C2(n)[e]=t},O2=n=>Pi().filter(e=>et(e.x-te.yo.x,e.y-te.yo.y)<=n).sort((e,t)=>(e.D.fijo?1:0)-(t.D.fijo?1:0)||et(e.x-te.yo.x,e.y-te.yo.y)-et(t.x-te.yo.x,t.y-te.yo.y))[0]||null,vi=0,Pd=0,Vd=()=>vi>0?[(Math.random()-.5)*vi*.5,(Math.random()-.5)*vi*.5]:null;function Ca(n){let e=te.yo,t=Mt[e.i],i=n[0]==="v";if(Vt||yr>0)return;let s=i?Cn(t,e.i):mi(t,e.i),r=i?"v":"m",a=s-t[r];if(a<.5)return mn(i?"Tu vida est\xE1 completa.":"Tu man\xE1 est\xE1 completo.");if(n==="vida"||n==="mana"){let u=n+"G";gt(u)&&t.n>=ti[u].nv&&(a>ti[n].a[1]*1.3||!gt(n))&&(n=u)}else if(t.n<ti[n].nv)return mn("Necesitas nivel "+ti[n].nv+" para beberla.");if(!L0(n))return mn(i?"No te quedan pociones de vida. Mirna las vende.":"No te quedan pociones de man\xE1. Mirna las vende.");let[o,c]=ti[n].a,l=Math.min(o+Math.round(Math.random()*(c-o)),Math.round(a));t[r]=Math.min(s,t[r]+l),yr=1.2,us(e.x,e.y,2.3,"+"+l,i?"#ff8d8d":"#8db8ff");let h=i?[1,.35,.35]:[.4,.62,1];ne({tipo:X.ANILLO,c:h,sigue:e,x:e.x,y:e.y,z:.1,w:.4,h:.3,w1:1.7,h1:1.3,d:.5}),nn(e.x,e.y,.7,9,X.CHISPA,[h,Sr],{v:.8,w:.12,vz:2,g:1,d:.8}),Rn(),_n()}function nh(n,e){let t=te.yo;if(Vt)return;!Ue&&n.vivo&&(Ue=n,Xo=xi-Ag>12);let i=n.D.max,s=t.buf||{},r=B0(t.i,i,e,s.reto>0?.6:1,s.manto>0&&Mt[t.i].m>0);Pt[t.i].esc&&Zl("escudo"),r?(us(t.x,t.y,2.25,r,s.manto>0?"#7fa8ff":"#ff3b2f"),nn(t.x,t.y,1.1,6,X.CHISPA,[[.85,.1,.08],[.6,.05,.05]],{v:1.7,w:.1,vz:1.5,d:.45}),t.an||yn(t,Ql),t.rojo=.25):(us(t.x,t.y,2.25,"Bloqueas","#cfd6dc"),nn(t.x,t.y,1.1,5,X.CHISPA,[Sr,si],{v:2,w:.09,d:.3})),Mt[t.i].v<=0&&F2(n),_n()}function F2(n){let e=te.yo;Vt=!0,Ue=null,e.buf={},hs(!1),e.cae=.001,e.an=null;for(let r of An)r.sac=0;let t=k0(e.i),i=Math.floor(gt("oro")*t.oro);i&&Ai("oro",i),te.quieto(),ze("mq").textContent="Te venci\xF3: "+n.D.n;let s=[];t.exp&&s.push(t.exp+" de experiencia"+(t.niv?" (bajaste "+t.niv+(t.niv>1?" niveles":" nivel")+")":"")),i&&s.push(i+" de oro"),ze("mp").textContent=(s.length?"Perdiste "+s.join(" y ")+".":"No perdiste nada.")+(t.ben?" "+(t.ben>1?"Tus "+t.ben+" bendiciones te protegieron y se gastaron.":"Tu bendici\xF3n te protegi\xF3 y se gast\xF3."):" El oro del banco est\xE1 a salvo.");for(let r=0;r<6;r++)ne({tipo:X.HUMO,c:[.3,.3,.36],x:e.x+(Math.random()-.5),y:e.y+(Math.random()-.5)*.5,z:.2,vx:0,vy:0,vz:.4,w:.4,w1:.9,d:.9,e:.35});setTimeout(()=>{Vt&&(ze("caido").hidden=!1,ze("mb").focus({preventScroll:!0}))},900)}function bg(){if(!Vt)return;Vt=!1;let n=te.yo;n.cae=0,n.x=20.9,n.y=-17.55;for(let[e,t]of[[0,0],[-.85,0],[.85,0],[0,-.9],[-.85,-.9],[.85,-.9],[0,-1.8]]){let i=20.9+e,s=-17.55+t;if(!te.choca(i,s,{x:i,y:s})&&![...te.PJ,...te.NPCS].some(r=>r!==n&&r.g&&et(r.x-i,r.y-s)<.7)){n.x=i,n.y=s;break}}n.a=-1.57,ze("caido").hidden=!0,br[n.i]={},ne({tipo:X.COLUMNA,c:Ft,sigue:n,x:n.x,y:n.y,z:3.3,w:1.6,h:4.4,d:1.6}),ne({tipo:X.ANILLO,c:Ft,x:n.x,y:n.y,z:.1,w:.5,h:.4,w1:4,h1:3,d:1}),Rn(),_n(),te.salta()}var wr=()=>Vt,Hd=()=>{Ue=null;for(let n of An)n.sac=0;Ii.length=0},Wt=54,Mr=68,qo=null,ls=new Int16Array(Wt*Mr),ag=-1,Jl=(n,e)=>Math.floor((n-Ua)*2)+Wt*Math.floor((Oa-e)*2);function Sg(n){if(!qo){qo=new Uint8Array(Wt*Mr);for(let i=0;i<Mr;i++)for(let s=0;s<Wt;s++)qo[s+i*Wt]=te.pared(Ua+s/2+.25,Oa-i/2-.25)?0:1}let e=Jl(n.x,n.y);if(e===ag)return;ag=e,ls.fill(999);let t=[e];ls[e]=0;for(let i=0;i<t.length;i++){let s=t[i],r=s%Wt,a=s/Wt|0;for(let[o,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let l=r+o,h=a+c,u=l+h*Wt;l>=0&&h>=0&&l<Wt&&h<Mr&&qo[u]&&ls[u]===999&&(ls[u]=ls[s]+1,t.push(u))}}}var Vs=new Int16Array(Wt*Mr),og=-1;function z2(n,e){Sg(n);let t=Jl(e.x,e.y);if(t!==og){og=t,Vs.fill(999);let c=[t];Vs[t]=0;for(let l=0;l<c.length;l++){let h=c[l],u=h%Wt,f=h/Wt|0;for(let[d,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let v=u+d,g=f+m,p=v+g*Wt;v>=0&&g>=0&&v<Wt&&g<Mr&&qo[p]&&Vs[p]===999&&(Vs[p]=Vs[h]+1,c.push(p))}}}let i=Jl(n.x,n.y),s=i%Wt,r=i/Wt|0,a=Vs[i]||999,o=null;for(let[c,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=s+c+(r+l)*Wt;Vs[h]<a&&(a=Vs[h],o={x:Ua+(s+c)/2+.25,y:Oa-(r+l)/2-.25})}return o||e}function B2(n,e){if(Li(n,e))return e;Sg(e);let t=Jl(n.x,n.y),i=t%Wt,s=t/Wt|0,r=ls[t]===0?999:ls[t],a=null;for(let[o,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let l=i+o,h=s+c,u=l+h*Wt;l>=0&&h>=0&&l<Wt&&h<Mr&&ls[u]<r&&(r=ls[u],a={x:Ua+l/2+.25,y:Oa-h/2-.25})}return a||e}function k2(n,e,t){let i=et(n.x-t.x,n.y-t.y);if(i>26&&n.vivo){n.g.visible=!1,(n.sac>0||n.x!==n.x0)&&(n.sac=0,n.x=n.x0,n.y=n.y0,n.a=n.a0,n.v=n.D.vida,n.an=null);return}n.go=Math.max(0,n.go-e*2.6),n.fr=Math.max(0,n.fr-e),n.cd-=e,n.ani+=e;let[s,r]=te.pant(n.x,n.y,1),a=te.cc(),o=Math.abs(s-a.x)<te.cam.right+1.6&&Math.abs(r-a.y)<te.cam.top+2.4,c=n.m;if(!n.vivo){n.ti+=e;let v=Math.min(1,n.ti/.6),g=n.ti>2?Math.max(.001,1-(n.ti-2)*1.4):1;if(n.g.visible=o&&n.ti<2.7,n.g.visible&&(Yo(n),c.rotation.set(Math.PI/2,0,1.5*v*v),c.scale.setScalar(n.D.esc*g),n.g.position.z=.05+.14*v),n.ti>n.D.vuelve&&et(n.x0-t.x,n.y0-t.y)>5&&(n.vivo=!0,n.v=n.D.vida,n.x=n.x0,n.y=n.y0,n.a=n.a0,n.sac=0,n.fr=0,c.scale.setScalar(n.D.esc),c.rotation.set(Math.PI/2,0,0),o))for(let p=0;p<6;p++)ne({tipo:X.HUMO,c:[.3,.34,.42],x:n.x+(Math.random()-.5)*.7,y:n.y,z:.2+Math.random(),vx:0,vy:0,vz:.7,w:.4,w1:.9,d:.7});return}let l=et(n.x0-n.x,n.y0-n.y),h=i<n.D.ojo&&!Vt&&Li(n,t);h&&!(n.sac>0)&&(n.sac=6,gg(n),us(n.x,n.y,n.D.alto+.2,"!","#ffd05a",1),n.cd=Math.max(n.cd,.5)),n.sac>0&&(n.sac=h?Math.max(n.sac,6):n.sac-e,(l>17||Vt)&&(n.sac=0));let u=null,f=n.D.vel*(n.fr>0?.45:1)*e,d=n.an&&n.an.A!==Ql;if(n.sac>0&&n.st>0)n.cd=Math.max(n.cd,.4);else if(n.sac>0){let v=n.D.golpe;if(v&&(n.gp=(n.gp??v.cada)-e),!d){if(v&&n.gp<=0&&i<v.rad+.6)V2(n,v);else if(i>n.D.alc*.92||!Li(n,t))u=B2(n,t);else if(Hs(n,t,Math.min(1,e*8)),n.cd<=0){n.cd=n.D.cad*(n.fr>0?1.5:1);let g=un[n.pose];yn(n,g);let p=g.d*(n.D.jefe?.55:.46);pn(p,()=>{if(!n.vivo||Vt)return;let w=et(t.x-n.x,t.y-n.y),S=Math.atan2(t.y-n.y,t.x-n.x);if(n.k==="rata")for(let _ of[-.35,.35])Ar(n,S+_,[1,.75,.6],.85);else Ar(n,S,n.D.jefe?[.45,.9,1]:[1,.92,.8],n.D.jefe?2.3:1.35);w<n.D.alc+.4&&nh(n)})}}}else n.v<n.D.vida&&(n.v=Math.min(n.D.vida,n.v+n.D.vida*.12*e)),l>.2?o?u={x:n.x0,y:n.y0}:(n.x=n.x0,n.y=n.y0,n.a=n.a0):Hs(n,{x:n.x+Math.cos(n.a0+Math.sin(n.ani*.4)*.6),y:n.y+Math.sin(n.a0+Math.sin(n.ani*.4)*.6)},Math.min(1,e*2));(n.st>0||n.ra>0)&&(u=null);let m=0;if(u&&!d){let v=et(u.x-n.x,u.y-n.y)||1,g=(u.x-n.x)/v*Math.min(v,f),p=(u.y-n.y)/v*Math.min(v,f),w=(S,_)=>!te.choca(S,_,n);if(w(n.x+g,n.y+p))n.x+=g,n.y+=p,m=1;else if(Math.abs(g)>f*.25&&w(n.x+Math.sign(g)*f,n.y))n.x+=Math.sign(g)*f,m=1;else if(Math.abs(p)>f*.25&&w(n.x,n.y+Math.sign(p)*f))n.y+=Math.sign(p)*f,m=1;else{let S=n.lado=n.lado||(Math.random()<.5?1:-1);w(n.x-p*S,n.y+g*S)?(n.x-=p*S,n.y+=g*S,m=1):n.lado=-S}Hs(n,u,Math.min(1,e*9))}if(n.g.visible=o,!o){n.an&&(n.an.t+=e,n.an.t>n.an.A.d&&(n.an=null));return}n.w+=((m?1:0)-n.w)*Math.min(1,e*9),n.ac.walk.setEffectiveWeight(n.w<.004?0:n.w),n.ac.idle.setEffectiveWeight(1-n.w),n.ac.walk.timeScale=n.D.anda*(n.fr>0?.5:1),Yo(n),n.mix.update(e*(n.fr>0&&!m?.5:1)),n.g.position.set(n.x,n.y,.05),n.g.rotation.z=n.a,eh(n,e,n.sac>0),n.fr>0&&xi%9===0&&ne({tipo:X.COPO,c:[.75,.92,1],x:n.x+(Math.random()-.5)*.6,y:n.y,z:.5+Math.random(),vx:0,vy:0,vz:-.3,w:.2,d:.6}),n.D.jefe&&xi%6===0&&ne({tipo:X.CHISPA,c:[.35,.85,1],x:n.x+(Math.random()-.5)*.9,y:n.y+(Math.random()-.5)*.5,z:.3+Math.random()*1.6,vx:0,vy:0,vz:.7,w:.09,w1:.02,d:.8})}function V2(n,e){let t=n.x,i=n.y;n.gp=e.cada,n.cd=2.2,yn(n,$l),ne({tipo:X.ANILLO,c:[1,.16,.08],x:t,y:i,z:.06,w:e.rad*2,h:e.rad*1.5,w1:e.rad*2,h1:e.rad*1.5,d:1.5,avi:1}),ne({tipo:X.ANILLO,c:[1,.3,.1],x:t,y:i,z:.06,w:.4,h:.3,w1:e.rad*2,h1:e.rad*1.5,d:1.1}),pn(1.1,()=>{if(!n.vivo)return;let s=te.yo;vi=.3;for(let r=0;r<2;r++)ne({tipo:X.ANILLO,c:[.4,.88,1],x:t,y:i,z:.1,w:.8,h:.6,w1:e.rad*2.3,h1:e.rad*1.75,d:.5,e:r*.08});for(let r=0;r<14;r++){let a=r/14*6.28,o=(.35+.6*(r%3)/2)*e.rad;ne({tipo:X.HUMO,c:[.34,.36,.42],x:t+Math.cos(a)*o,y:i+Math.sin(a)*o*.85,z:.15,vx:Math.cos(a)*.8,vy:Math.sin(a)*.6,vz:.8,w:.35,w1:.9,d:.6}),ne({tipo:X.HIELO,c:[.35,.85,1],x:t+Math.cos(a+.2)*o,y:i+Math.sin(a+.2)*o*.85,z:.3,w:.7,h:.24,r:1.57+(Math.random()-.5)*.5,d:.45})}!Vt&&et(s.x-t,s.y-i)<e.rad&&nh(n,[e.min,e.max])})}var Hs=(n,e,t)=>{let i=Math.atan2(e.y-n.y,e.x-n.x),s=((i-n.a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return n.a+=s*t,Math.abs(s)},Ag=-99;function Gd(n){let e=te.yo;if(n)return Ag=xi,Xo=!1,null;if(!Ue||!Xo||Vt||tn.abierta)return null;let t=et(Ue.x-e.x,Ue.y-e.y),i=Pt[e.i].alc*(Pt[e.i].alc>2?.9:.86),s=Li(e,Ue);if(t<=i&&s)return null;if(!s&&e.x>60){let r=z2(e,Ue),a=et(r.x-e.x,r.y-e.y)||1;return[(r.x-e.x)/a,(r.y-e.y)/a]}return[(Ue.x-e.x)/t,(Ue.y-e.y)/t]}var Yl=0,cg=0;function Wd(){hs(!1),ze("hab").hidden=!0,Ue=null,Xo=!1,Yl=.4,Na=0;for(let n of An)n.sac=0;jo(),_n()}function qd(n){let e=te.yo,t=e.i,i=Mt[t];xi++,Yl-=n,Na-=n,yr-=n,vi=Math.max(0,vi-n);for(let s of br)for(let r in s)(s[r]-=n)<=0&&delete s[r];for(let s of te.PJ){let r=s.buf;if(!r)continue;let a=r.brota>0;for(let o in r)(r[o]-=n)<=0&&delete r[o];q0(s,r,n,xi),a&&(s.brT=(s.brT||0)+n)>=1&&(s.brT=0,yg(s,Math.max(1,Math.round(Cn(Mt[s.i],s.i)*.045))))}for(let s=Ii.length-1;s>=0;s--){let r=Ii[s];r.p?r.p(n)&&Ii.splice(Ii.indexOf(r),1):(r.t-=n)<=0&&(Ii.splice(Ii.indexOf(r),1),r.f())}Pd=Ue&&!Ue.D.fijo||An.some(s=>s.vivo&&s.sac>0)?0:Pd+n,te.PJ.forEach((s,r)=>{let a=Mt[r],o=r!==t||Pa(e)?5:Pd>4?3.5:1;Vt&&r===t||(a.v=Math.min(Cn(a,r),a.v+Pt[r].rv*o*n),a.m=Math.min(mi(a,r),a.m+Pt[r].rm*o*n))}),Ue&&(!Ue.vivo||et(Ue.x-e.x,Ue.y-e.y)>11||Pa(e))&&(Ue=null),Ue&&!Vt&&et(Ue.x-e.x,Ue.y-e.y)<=Pt[t].alc+(Ue.D.fijo?.1:0)&&Li(e,Ue)&&(e.anda||Hs(e,Ue,Math.min(1,n*12)),Yl<=0&&(!e.an||e.an.A===Ql)&&(Yl=2,T2(Ue)));for(let s of An){if(!s.lis)continue;if(!s.D.fijo&&s.vivo&&s.g&&P2(s,n),!s.vivo&&s.D.glb,s.D.glb){k2(s,n,e);continue}s.go=Math.max(0,s.go-n*2.6),s.fr=Math.max(0,s.fr-n),s.cd-=n,s.ani+=n;let[r,a]=te.pant(s.x,s.y,1),o=te.cc(),c=Math.abs(r-o.x)<te.cam.right+1.5&&Math.abs(a-o.y)<te.cam.top+2;if(!s.vivo){s.ti+=n;let f=Math.min(1,s.ti/.55);if(s.m.rotation.set(0,-1.45*f*f,0),s.m.scale.setScalar(1.06*(s.ti>1.2?Math.max(.001,1-(s.ti-1.2)*2.2):1)),s.g.visible=c&&s.ti<1.7,s.ti>s.D.vuelve&&et(s.x0-e.x,s.y0-e.y)>1&&(s.vivo=!0,s.v=s.D.vida,s.x=s.x0,s.y=s.y0,s.a=s.a0,s.sac=0,s.go=0,s.fr=0,s.m.scale.setScalar(1.06),s.m.rotation.set(0,0,0),c))for(let d=0;d<6;d++)ne({tipo:X.HUMO,c:[.42,.3,.5],x:s.x+(Math.random()-.5)*.7,y:s.y,z:.2+Math.random(),vx:0,vy:0,vz:.7,w:.4,w1:.9,d:.7});continue}s.g.visible=c;let l=0,h=Math.sin(s.ani*24)*s.go,u=s.go>0?Math.atan2(s.gy||0,s.gx||1)-s.a:0;if(s.D.fijo){let f=s.go*s.go;s.m.rotation.set(-Math.sin(u)*(.34*f*Math.cos(s.ani*17)),Math.cos(u)*(.34*f*Math.cos(s.ani*17)),0)}else{let f=et(e.x-s.x,e.y-s.y),d=et(s.x0-s.x,s.y0-s.y);s.sac>0&&(s.sac-=n,(d>10||Pa(e)||Vt)&&(s.sac=0));let m=null;if(s.sac>0?(Hs(s,e,Math.min(1,n*8)),f>s.D.alc*.92?m=e:s.cd<=0&&!(s.lu>0)&&(s.cd=s.D.cad*(s.fr>0?1.5:1),s.lu=.5,s.pg=0)):d>.15?(m={x:s.x0,y:s.y0},Hs(s,m,Math.min(1,n*8)),s.v<s.D.vida&&(s.v=Math.min(s.D.vida,s.v+n*12))):(s.v=Math.min(s.D.vida,s.v+n*12),Hs(s,{x:s.x+Math.cos(s.a0+Math.sin(s.ani*.5)*.7),y:s.y+Math.sin(s.a0+Math.sin(s.ani*.5)*.7)},Math.min(1,n*3))),s.st>0&&(m=null,s.lu=0,s.cd=Math.max(s.cd,.4)),s.ra>0&&(m=null),s.lu>0&&(s.lu-=n,!s.pg&&s.lu<.27&&(s.pg=1,f<s.D.alc+.35))){let p=Math.atan2(e.y-s.y,e.x-s.x);Ar(s,p,[1,.55,.25],1.2),nh(s)}if(m&&!(s.lu>0)){let p=et(m.x-s.x,m.y-s.y),w=s.D.vel*(s.fr>0?.45:1)*n,S=(m.x-s.x)/p*Math.min(p,w),_=(m.y-s.y)/p*Math.min(p,w);l=1;let U=(I,L)=>!te.choca(I,L,s);U(s.x+S,s.y+_)?(s.x+=S,s.y+=_):Math.abs(S)>1e-4&&U(s.x+Math.sign(S)*w,s.y)?s.x+=Math.sign(S)*w:U(s.x,s.y+Math.sign(_||1)*w)?s.y+=Math.sign(_||1)*w:s.sac<=0&&(s.x+=S,s.y+=_)}s.pa=(s.pa||0)+((l?1:0)-s.pa)*Math.min(1,n*9);let v=Math.abs(Math.sin(s.ani*6.5))*s.pa*.26,g=s.lu>0?Math.sin((1-s.lu/.5)*Math.PI*2-0)*-.38:0;s.m.position.z=v,s.m.rotation.set(Math.sin(s.ani*1.7)*.05+Math.sin(s.ani*6.5)*.1*s.pa+h*.12,g+.1*s.pa-Math.cos(u)*-.3*s.go*s.go,0),c&&s.fr>0&&xi%9===0&&ne({tipo:X.COPO,c:[.75,.92,1],x:s.x+(Math.random()-.5)*.6,y:s.y,z:.5+Math.random(),vx:0,vy:0,vz:-.3,w:.2,d:.6})}s.g.position.set(s.x,s.y,.05),s.g.rotation.z=s.a}S2(n),e.cae&&(e.cae=Math.min(1,e.cae+n*1.7));for(let s of te.PJ){let r=s.cae?1-Math.pow(1-s.cae,2)*1:0;s.g.children[0].rotation.set(Math.PI/2,0,0),r&&s.g.children[0].rotation.set(Math.PI/2,0,1.5*r),s.g.position.z=.05+(r?.16*r:0),s.g.rotation.z=s.a+(s.vu||0)}for(let s of te.PJ){if(s.i<2||!s.arma||!s.g.visible||et(s.x-e.x,s.y-e.y)>12||s.cae)continue;let r=_r(s),a=.9+.1*Math.sin(xi*.2);mr({tipo:s.i===2?X.FUEGO:X.DESTELLO,c:si,x:r.x,y:r.y,z:r.z+(s.i===2?.07:0),w:(s.i===2?.44:.34)*a,r:s.i===2?-1.57:0,u:s.i===2?0:.35})}if(Ue){let s=Ue.D.alto*.5,r=1+.04*Math.sin(xi*.15);mr({tipo:X.MARCO,c:l2,x:Ue.x,y:Ue.y,z:s+.02,w:(1.02+Ue.D.r*1.05)*r,h:(.35+Ue.D.alto*.66)*r})}for(let s=xr.length-1;s>=0;s--)xr[s].t+=n,xr[s].t>xr[s].d&&xr.splice(s,1);te.luces(xr),H0(n,performance.now()/1e3),Nd>0&&(Nd-=n)<=0&&(ze("aviso").hidden=!0),(ig+=n)>5&&(ig=0,Rn()),(cg+=n)>.12&&(cg=0,_n())}var H2="#0b0d12",ii=n=>`<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="${H2}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${n}</g></svg>`,G2='<path d="M31 5h4v4L18 26l-4-4z" fill="#c6d2da"/><path d="M10 20l10 10" stroke-width="7"/><path d="M10 20l10 10" stroke="#d09a3c" stroke-width="3"/><path d="M13 27l-7 7" stroke-width="7"/><path d="M13 27l-7 7" stroke="#8a5227" stroke-width="3"/>',Gs={atacar:ii('<circle cx="20" cy="20" r="13" fill="none" stroke-width="7"/><circle cx="20" cy="20" r="13" fill="none" stroke="#e5432f" stroke-width="3.500"/><path d="M20 3v11M20 26v11M3 20h11M26 20h11" stroke-width="7"/><path d="M20 3v11M20 26v11M3 20h11M26 20h11" stroke="#e5432f" stroke-width="3.500"/>'),golpe:ii('<path d="M4 30C6 14 18 6 34 6 24 12 16 20 12 34z" fill="#ff8a2a"/><path d="M9 30C12 19 20 12 29 9 21 15 16 22 13 31z" fill="#ffe08a" stroke="none"/><path d="M30 20l3 5 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#ffd05a"/>'),giro:ii('<path d="M20 4a16 16 0 0 1 15 11l-7 2a9 9 0 0 0-8-6z" fill="#dfeaf2"/><path d="M36 21a16 16 0 0 1-18 15l1-7a9 9 0 0 0 9-8z" fill="#9fc4e6"/><path d="M12 34A16 16 0 0 1 9 9l5 5a9 9 0 0 0 2 14z" fill="#dfeaf2"/><circle cx="20" cy="20" r="4" fill="#d09a3c"/>'),santo:ii('<path d="M6 34L26 14" stroke-width="8"/><path d="M6 34L26 14" stroke="#ffcf5a" stroke-width="4"/><path d="M36 4l-4 15-11-11z" fill="#fff1b8"/><path d="M8 10l4 4M30 32l-4-4M6 20h5M20 34v-5" stroke="#ffcf5a" stroke-width="2.600"/>'),lluvia:ii([[10,4],[20,8],[30,3]].map(([n,e])=>`<path d="M${n} ${e}v16" stroke-width="6"/><path d="M${n} ${e}v16" stroke="#b27a3e" stroke-width="2.600"/><path d="M${n-5} ${e+16}h10l-5 9z" fill="#dfe7ec"/>`).join("")),llama:ii('<path d="M21 3c2 8 12 11 12 22a13 12 0 0 1-26 0c0-7 5-9 6-15 4 2 5 5 5 8 3-4 4-9 3-15z" fill="#f0601c"/><path d="M20 19c1 5 6 6 6 11a6 6 0 0 1-12 0c0-5 5-6 6-11z" fill="#ffd45e" stroke="none"/>'),estallido:ii('<path d="M20 2l4 9 9-5-3 10 8 4-9 4 4 10-10-4-4 9-4-9-9 4 4-10-9-3 8-5-4-9 10 3z" fill="#e8481a"/><circle cx="20" cy="20" r="8" fill="#ffc64a" stroke="none"/><circle cx="20" cy="20" r="4" fill="#fff6cf" stroke="none"/>'),hielo:ii('<path d="M35 4L22 27l-9-7z" fill="#a9e6ff"/><path d="M35 4L17 23" stroke="#f2fcff" stroke-width="2"/><path d="M13 20l9 7-6 8-11-1z" fill="#5cb4e8"/>'),ventisca:ii('<path d="M20 3v34M5 11l30 18M35 11L5 29" stroke-width="7"/><path d="M20 3v34M5 11l30 18M35 11L5 29" stroke="#bfeaff" stroke-width="3.200"/><circle cx="20" cy="20" r="5" fill="#f2fcff"/>'),cura:ii('<path d="M14 4h12v10h10v12H26v10H14V26H4V14h10z" fill="#43c65a"/><path d="M17 8h5v9h10" fill="none" stroke="#b9ffc0" stroke-width="2.200"/>'),espada:ii(G2)};Object.assign(Gs,X0(ii));var Xd=[];function jo(){let n=te.yo.i;for(let e=0;e<Us;e++){let t=Xd[e],i=zo(n,e);t.querySelector("span").innerHTML=i?Gs[i.id]:"",t.classList.toggle("vacio",!i);let s=i?i.n+" \xB7 "+i.mana+" de man\xE1":"Hueco libre: elige un hechizo";t.setAttribute("aria-label",s),t.title=s}Kl=""}var Ra=0,W2=(n,e,t)=>{let i=n.f&&n.f(e,t);return`${n.mana} de man\xE1 \xB7 espera ${String(n.cd).replace(".",",")} s \xB7 `+(n.x?n.x+" ("+n.s+" s)":`${n.t==="cura"?"cura":"da\xF1o"} ${Math.round(i[0])}\u2013${Math.round(i[1])}${n.t==="cura"?n.rad?" a ti y a tus aliados cercanos":"":n.t==="varios"?", 3 disparos":n.t==="cadena"?", salta a 3 enemigos":n.t==="cono"?" al frente":n.t==="linea"?" en l\xEDnea recta":n.rad?" en \xE1rea":""}${n.dot?", "+{sangra:"y sangra",quema:"y quema",envenena:"y envenena"}[n.dot[2]]+" "+n.dot[0]+" s":""}${n.frena?", frena":""}${n.aturde?", aturde":""}${n.raiz?", no los deja moverse "+n.raiz+" s":""}`)};function hs(n,e){n&&(Vt||tn.abierta||Pn.abierta)||(n&&e!==void 0&&(Ra=e),ze("lib").hidden=!n,n&&(ze("hab").hidden=!0,Od()))}function Od(){let n=te.yo.i,e=Mt[n],t=os(n);ze("libt").textContent="Hechizos del "+t.n,ze("libh").innerHTML="";for(let s=0;s<Us;s++){let r=zo(n,s),a=document.createElement("button");a.innerHTML=(r?Gs[r.id]:"")+`<b>${s+1}</b>`,a.setAttribute("aria-pressed",s===Ra),a.setAttribute("aria-label","Hueco "+(s+1)+(r?": "+r.n:", libre")),a.onclick=()=>{Ra=s,Od()},ze("libh").append(a)}let i=ze("libl").scrollTop;ze("libl").innerHTML="";for(let s of dr[n]){let r=e.n<s.niv,a=e.barra.indexOf(s.id),o=document.createElement("button");o.className=r?"no":a>=0?"si":"",o.innerHTML=`${Gs[s.id]}<span><b>${s.n}</b><small>${W2(s,e,t)}</small></span><em>${r?"Nivel "+s.niv:a>=0?"Hueco "+(a+1):"Poner"}</em>`,o.disabled=r,o.onclick=()=>{O0(n,Ra,s.id);let c=e.barra.indexOf(null);c>=0&&e.barra[Ra]&&(Ra=c),jo(),Od(),_n()},ze("libl").append(o)}ze("libl").scrollTop=i}var Kl="";function _n(){let n=te.yo.i,e=Mt[n],t=Pt[n],i=Cn(e,n),s=mi(e,n),r=pr(e.n),a=pr(e.n+1),o=Vt?0:Math.ceil(e.v),c=Math.floor(e.m),l=[n,e.n,o,c,i,s,e.exp,gt("vida")+gt("vidaG"),gt("mana")+gt("manaG"),gt("oro"),e.ben,...e.barra,...e.barra.map(h=>Math.ceil((br[n][h]||0)*8)),...Object.values(te.yo.buf||{}).map(Math.ceil),Na>0,yr>0,!!Ue].join();if(l!==Kl){Kl=l,ze("hniv").textContent=e.n,ze("hvb").style.transform=`scaleX(${Math.max(0,o/i)})`,ze("hvt").textContent=o+" / "+i,ze("hmb").style.transform=`scaleX(${c/s})`,ze("hmt").textContent=c+" / "+s,ze("heb").style.transform=`scaleX(${Math.min(1,(e.exp-r)/(a-r))})`,ze("hud").classList.toggle("poca",!Vt&&o/i<.3);for(let h=0;h<Us;h++){let u=Xd[h],f=zo(n,h);if(!f){u.style.setProperty("--c",0),u.classList.remove("sin"),u.lastChild.textContent="";continue}let d=e.n<f.niv,m=br[n][f.id]||0;u.style.setProperty("--c",m/f.cd),u.classList.toggle("sin",d||c<f.mana),u.lastChild.textContent=d?"Nv "+f.niv:m>.95?Math.ceil(m)+"s":f.mana}{let h=te.yo.buf||{},u=Object.keys(h).filter(f=>h[f]>0);ze("bufos").innerHTML=u.map(f=>`<i title="${f}">${Gs[R2[f]]}<b>${Math.ceil(h[f])}</b></i>`).join("")}for(let h of["vida","mana"]){let u=ze("p"+h),f=gt(h)+gt(h+"G");u.lastChild.textContent=f,u.classList.toggle("sin",!f),u.style.setProperty("--c",yr>0?yr/1.2:0)}ze("patk").setAttribute("aria-pressed",!!Ue),ze("hab").hidden||wg()}}function wg(){let n=te.yo.i,e=Mt[n],t=Pt[n],i=pr(e.n),s=pr(e.n+1),r=(o,c,l,h)=>`<li><span>${o}</span><b>${c}</b><i><u style="transform:scaleX(${l})"></u></i><em>${h}</em></li>`,a=(o,c)=>{let l=Math.min(1,e[o][1]/Dl(o,e[o][0],t));return r(c,e[o][0],l,Math.floor(l*100)+"%")};ze("habt").textContent=t.n,ze("habl").innerHTML=r("Nivel",e.n,Math.min(1,(e.exp-i)/(s-i)),"faltan "+Math.max(0,s-e.exp)+" exp")+(t.vara?"":a("arma",t.arma))+(t.esc?a("escudo","Escudo"):"")+a("magia","Nivel de magia"),Hl()}function Zo(){let n=innerWidth,e=innerHeight,t=te.cc(),i=(r,a,o)=>{let[c,l]=te.pant(r,a,o);return[((c-t.x)/te.cam.right*.5+.5)*n,(.5-(l-t.y)/te.cam.top*.5)*e]},s=Zo.dt||.016;for(let r of An){let a=r.vivo&&r.lis&&r.g.visible&&!tn.abierta&&et(te.yo.x-r.x,te.yo.y-r.y)<9&&(!r.D.fijo||r===Ue||et(te.yo.x-r.x,te.yo.y-r.y)<1.7);if(r.et.hidden===a&&(r.et.hidden=!a),!a)continue;let[o,c]=i(r.x,r.y,r.D.alto+.28);r.et.style.transform=`translate(-50%,-100%) translate(${o}px,${c}px)`;let l=r.D.fijo?1:r.v/r.D.vida;if(l!==r.q){r.q=l;let h=r.et.lastChild.firstChild;h.style.transform=`scaleX(${l})`;let u=l>.6?"#4ec24a":l>.3?"#e6b32e":"#e0402e";h.style.background=u,r.et.lastChild.hidden=!!r.D.fijo}}for(let r of Wo){if(!r.on)continue;if(r.t+=s,r.t>1.05){r.on=0,r.el.hidden=!0;continue}let[a,o]=i(r.x,r.y,r.z),c=r.t<.12?.6+r.t/.12*.65:r.t<.22?1.25-(r.t-.12)*2.5:1;r.el.style.transform=`translate(-50%,-100%) translate(${a}px,${o-46*(1-Math.pow(1-Math.min(1,r.t/1.05),2.2))}px) scale(${c})`,r.el.style.opacity=r.t>.75?(1.05-r.t)/.3:1}}function Yd(n){te=n,te.chS.add(ko),_2(),te.PJ.forEach(dg);let e=ze("barra"),t=(o,c,l,h)=>{let u=document.createElement("button");return u.id=o,u.innerHTML="<span>"+c+"</span><b></b>",h&&(u.setAttribute("aria-label",h),u.title=h),u.onclick=()=>{l(),u.blur()},e.append(u),u},i=o=>n.OBJ[o].i;t("pvida",i("vida"),()=>Ca("vida"),"Beber poci\xF3n de vida"),t("pmana",i("mana"),()=>Ca("mana"),"Beber poci\xF3n de man\xE1");let s=t("patk",Gs.atacar,()=>{let o=pg(8,Ue);if(!o)return mn("No hay ning\xFAn enemigo cerca.");Ue&&(o===Ue||Pi().filter(c=>et(c.x-te.yo.x,c.y-te.yo.y)<8).length<2)?La(null):La(o)},"Atacar al m\xE1s cercano");s.lastChild.remove(),t("plib",Gs.libro,()=>hs(ze("lib").hidden),"Libro de hechizos").lastChild.remove();for(let o=0;o<Us;o++)Xd.push(t("ph"+o,"",()=>Ud(o)));jo(),Ld=W0({X:te,espera:pn,anima:yn,POS:un,ALZAS:Xl,GIRO:jl,PISOTON:$l,punta:_r,lanza:Da,impacto:vr,dana:Gn,tajo:Ar,brasa:$o,tiembla:o=>{vi=Math.max(vi,o)},en:vg,lista:Pi,cono:N2,linea:U2,estado:I2,giro:L2,pon_bufo:Mg}),ze("libx").onclick=()=>hs(!1);let a=()=>{let o=te.yo;ne({tipo:X.COLUMNA,c:Ft,sigue:o,x:o.x,y:o.y,z:3.1,w:1.5,h:4.2,d:1.2});for(let c=0;c<2;c++)ne({tipo:X.ANILLO,c:Ft,sigue:o,x:o.x,y:o.y,z:.1,w:.5,h:.38,w1:3,h1:2.3,d:.7,e:c*.2})};tg({get yo(){return te.yo},ICO:Gs,rearma:zd,hud:()=>{Kl="",_n()},brilla:a,cura:()=>{a();for(let o=0;o<8;o++)ne({tipo:X.CRUZ,c:ql,x:te.yo.x+(Math.random()-.5),y:te.yo.y+(Math.random()-.5)*.6,z:.3+Math.random(),vx:0,vy:0,vz:1.2,w:.24,w1:.14,d:1})},bebe:Ca}),ze("mb").onclick=bg,ze("hud").onclick=()=>{hs(!1),ze("hab").hidden=!ze("hab").hidden,ze("hmsg").textContent="Toca un objeto para ver qu\xE9 hace.",ze("hmsg").dataset.s="",ze("hab").hidden||wg(),ze("hud").blur()},ze("habx").onclick=()=>{ze("hab").hidden=!0},addEventListener("keydown",o=>{if(o.repeat||o.ctrlKey||o.metaKey||o.altKey)return;let c={KeyZ:0,KeyX:1,KeyC:2,KeyR:3,KeyF:4,KeyG:5}[o.code];o.code==="KeyL"&&hs(ze("lib").hidden),c!==void 0?Ud(c):o.code==="KeyV"?Ca("vida"):o.code==="KeyB"?Ca("mana"):o.code==="KeyQ"?s.click():o.code==="Escape"&&(La(null),ze("hab").hidden=!0,hs(!1))}),_n()}var q2=n=>mi(Mt[n],n),X2=n=>Cn(Mt[n],n),Y2=()=>Ia,$2={viste:Aa,get cd(){return br},limpia(){br=[{},{},{},{}],Na=0,yr=0},HECH:dr,boton:jo,heroes:Mt,apunta:La,ENEM:An,PEND:Ii,pega:nh};var Di=[{f:"banquero",n:"Aldric",o:"Banquero",x:27,y:7.5,a:-1.57,g:"agree",ruta:[[26.3,7.5],[27.7,7.5],[27,7.5]],alc:2.6,casa:2,serv:"banco",bt:"Abrir el banco",d:["Bienvenido al dep\xF3sito. Lo que guardes aqu\xED est\xE1 m\xE1s seguro que en tu mochila.","P\xE1rate en una casilla roja y abre tu casillero. Todos llevan a la misma b\xF3veda, la tuya.","Tambi\xE9n cuido tu oro. El que lleves encima se puede perder si caes; el del banco, nunca."]},{f:"herrero",n:"Borgan",o:"Herrero",x:1.35,y:1.25,a:-1.57,g:"chop",h:"agree",alc:2.6,serv:"herrero",bt:"Ver la herrer\xEDa",d:["\xA1Cuidado con las chispas! Este acero no se dobla solo.","Vendo acero, ballestas, bastones y armaduras. Cada cual lleva lo que su oficio y su nivel aguantan.","Tr\xE1eme oro y huesos viejos y mejorar\xE9 lo que llevas puesto. Para el \xFAltimo golpe de forja necesito el sello de un Guardi\xE1n."]},{f:"tabernero",n:"Tob\xEDas",o:"Tabernero",x:-7.75,y:-16.12,a:-1.57,g:"agree",alc:2.4,casa:1,d:["\xA1Pasa, pasa! Aqu\xED el fuego siempre est\xE1 encendido.","Dicen que de noche se oye cavar bajo el cementerio... y nadie est\xE1 cavando.","Cuando haya trabajo para alguien valiente, lo sabr\xE1s por m\xED."]},{f:"tendera",n:"Mirna",o:"Tendera",x:30.4,y:-16.6,a:-1.57,g:"greet_01",ruta:[[29.5,-16.6],[31.2,-16.6],[30.4,-16.6]],alc:2.6,casa:4,serv:"tienda",bt:"Comerciar",d:["Pociones frescas, de las que de verdad funcionan. No bajes a la cripta sin ellas.","Las rojas cierran heridas y las azules devuelven el man\xE1. No las confundas.","Y compro lo que traigas de la cripta: colas, huesos, hierro viejo... Todo le sirve a alguien."]},{f:"sacerdote",n:"Padre Osric",o:"Sacerdote",x:21.9,y:-15.62,a:-1.57,g:"bow",ruta:[[19.9,-15.62],[21.9,-15.62]],alc:2.1,casa:3,serv:"templo",bt:"Pedir ayuda",d:["Que la llama te guarde, viajero.","Si caes en batalla, despertar\xE1s aqu\xED, sobre el c\xEDrculo.","Puedo curarte, y tambi\xE9n bendecirte: cada bendici\xF3n hace que pierdas menos si caes."]},{f:"guardia",n:"Hakon",o:"Guardia",x:5.55,y:-38.75,a:-1.57,g:"look_around",alc:1.9,d:["Alto. Nadie cruza la puerta sur de noche.","All\xE1 afuera hay cosas que no le temen al fuego. Entrena antes de salir."]},{f:"guardia",n:"Sigrid",o:"Guardia",x:8.4,y:-38.75,a:-1.57,g:"look_around",ruta:[[8.35,-30.5],[8.35,-26.5],[8.4,-38.75]],alc:1.9,d:["Hago la ronda hasta la plaza. Todo tranquilo, por ahora.","\xBFViste la luz azul de la cripta? No estaba ah\xED la semana pasada."]}];Di.forEach(n=>{n.gs=n.g,delete n.g});var Ba=20,Qo=18,xt=n=>document.getElementById(n),Ha="?v=13",j2=new URLSearchParams(location.search),qt=new Jc({canvas:xt("c"),antialias:!1,powerPreference:"high-performance"});qt.autoClear=!1;qt.outputColorSpace=ln;var Z2=matchMedia("(pointer:coarse)").matches,ps=Math.min(devicePixelRatio||1,Z2?1.6:1.5),Ga=new rr,ct=new Ki(-8,8,5,-5,1,80),uh=49*Math.PI/180,tc=Math.sin(uh),nc=Math.cos(uh),rh=103.2;ct.rotation.x=Math.PI/2-uh;var Ni=null,za=null;function ch(){let n=innerWidth,e=innerHeight;qt.setPixelRatio(ps),qt.setSize(n,e,!1);let t=Math.round(n*ps),i=Math.round(e*ps);Ni&&Ni.dispose();let s=ps<1.3?2:1.4;Ni=new Zn(Math.round(t*s),Math.round(i*s),{count:2,minFilter:It,magFilter:It,depthBuffer:!0}),Ni.depthTexture=new ua(Math.round(t*s),Math.round(i*s),Zi),Ni.textures[0].minFilter=Ni.textures[0].magFilter=Yt;let r=n/e,a=r>1?Math.max(8,Math.min(10.46,18.6/r)):Math.min(13,7.6/r);ct.top=a/2,ct.bottom=-a/2,ct.right=a*r/2,ct.left=-ct.right,ct.updateProjectionMatrix(),za&&za.dispose(),za=new Zn(t,i,{count:2,minFilter:It,magFilter:It,depthBuffer:!1}),Nt.uniforms.tB.value=za.textures[0],Nt.uniforms.tZ.value=za.textures[1],Nt.uniforms.tC.value=Ni.textures[0],Nt.uniforms.tG.value=Ni.textures[1],Nt.uniforms.tD.value=Ni.depthTexture,Nt.uniforms.px.value.set(1/t,1/i),Nt.uniforms.k.value=i/a/rh,Nt.uniforms.vs.value.set(a*r,a),Nt.uniforms.as.value=r}var Pg=`
vec3 tono(vec3 m,vec3 a,vec3 b){
  float g=dot(m,vec3(.299,.587,.114)); vec3 mo=(vec3(g)+(m-g)*.72)*vec3(.86,.97,1.)*.95;
  vec3 L=mo+a*1.7*fl.x+b*2.*fl.y; float Y=dot(L,vec3(.299,.587,.114))+1e-5; float q=sqrt(Y/(1.+Y*.55))*11.; float f=floor(q); float r=clamp((q-f-.5)*2.2+.5,0.,1.);
  float s=.45*q/11.+.55*(f+r)/11.; vec3 o=L*(s*s/Y); float l=dot(o,vec3(.299,.587,.114)); o=max(vec3(0.),l+(o-l)*1.12); return pow(min(o,vec3(1.4)),vec3(1./2.2)); }`,ri={fl:{value:new se(1,1)},t:{value:0},pj:{value:[...Array(6)].map(()=>new tt(99,99,0,1))},tN:{value:null}};{let e=new Uint8Array(65536),t=[...Array(5)].map((s,r)=>{let a=4<<r;return{s:a,v:Float32Array.from({length:a*a},Math.random)}});for(let s=0;s<128;s++)for(let r=0;r<128;r++){let a=0,o=0;t.forEach(({s:c,v:l},h)=>{let u=r/128*c,f=s/128*c,d=u|0,m=f|0,v=u-d,g=f-m,p=(S,_)=>l[_%c*c+S%c],w=1/(1+h*.6);a+=w*((p(d,m)*(1-v)+p(d+1,m)*v)*(1-g)+(p(d,m+1)*(1-v)+p(d+1,m+1)*v)*g),o+=w}),e.fill(a/o*255,(s*128+r)*4,(s*128+r)*4+4)}let i=new Qi(e,128,128);i.wrapS=i.wrapT=$i,i.magFilter=Yt,i.minFilter=Yn,i.generateMipmaps=!0,i.needsUpdate=!0,ri.tN.value=i}var ah=[],Lg=[...Array(Ba)].map(()=>new tt),Dg=[...Array(Ba)].map(()=>new D),rp=(n,e,t=1,i=1)=>new cn({glslVersion:ir,uniforms:{...ri,map:{value:n},id:{value:e},bo:{value:t},ga:{value:i},lp:{value:Lg},lc:{value:Dg}},vertexShader:`
#include <common>
#include <skinning_pars_vertex>
out vec2 vu;out vec3 vn,vw;
void main(){ vu=uv; vec3 objectNormal=normal; vec3 transformed=position;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
 vn=normalize(mat3(modelMatrix)*objectNormal); vec4 w=modelMatrix*vec4(transformed,1.);vw=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;in vec2 vu;in vec3 vn,vw;uniform sampler2D map;uniform float id,bo,ga;uniform vec2 fl;uniform vec4 lp[${Ba}];uniform vec3 lc[${Ba}];
${Pg}
void main(){ vec3 a=pow(texture(map,vu,.9).rgb,vec3(2.45));float ag=dot(a,vec3(.33));a=max(vec3(0.),mix(vec3(ag),a,1.12))*.76*ga; vec3 n=normalize(vn+vec3(1e-4)); float up=n.z*.5+.5; vec3 m=a*(vec3(.12,.19,.30)*(.55+.9*up)+vec3(.16,.23,.36)*max(0.,dot(n,normalize(vec3(-.40,-.45,.79)))));
 vec3 fa=vec3(0.),fb=vec3(0.); for(int i=0;i<${Ba};i++){if(lp[i].w<.01)break;vec3 d=lp[i].xyz-vw;float r=length(d);float k=max(0.,dot(n,d/r)*.75+.25)/(1.+r*r*1.1)*lp[i].w*.6;fa+=lc[i]*k;}
 vec3 rim=bo*vec3(.05,.08,.13)*pow(1.-max(0.,dot(n,vec3(0.,-.656,.755))),2.5); o0=vec4(tono(m+rim,a*fa,a*fb),1.);o1=vec4(id,.5,.5,.5);}`}),ap=[];function ft(n,e,t=1,i=0,s=0){let r=it.F[n],a=np("f_"+n+".webp",1),o=r.cw/rh*t,c=r.ch/rh*t,l=new Et(new Ts(o,c).translate(0,c/2-(r.ch-r.up)/rh*t,0),new cn({glslVersion:ir,uniforms:{map:{value:a},t:ri.t,g:{value:new se(r.cols,r.rows)},z:{value:i},fr:{value:s}},vertexShader:"out vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;in vec2 q;uniform sampler2D map;uniform vec2 g;uniform highp float t,z,fr;void main(){float i=floor(mod(t*24.+z,120.));vec2 c=vec2(mod(i,g.x),g.y-1.-floor(i/g.x));vec4 a=texture(map,(c+clamp(q,.01,.99))/g);if(a.a<.45)discard;if(fr>.5)a.rgb=vec3(a.b*.9+.05,a.g*.55+a.r*.40,a.r);o0=vec4(a.rgb,1.);o1=vec4(.985,a.a,.5,.5);}"}));return l.position.set(...e),l.rotation.x=Math.PI/2-uh,Ga.add(l),ap.push(l),l}var qs=new rr,J2=(n,e)=>new cn({glslVersion:ir,depthTest:!1,depthWrite:!1,transparent:!!e,uniforms:{...ri,m:{value:n.m},a:{value:n.a},b:{value:n.b},k:{value:n.k},d:{value:n.d},R:{value:new tt},cc:Nt.uniforms.cc,vs:Nt.uniforms.vs,f:{value:1},z0:{value:20},bo:{value:new se}},vertexShader:"uniform vec4 R;uniform vec2 cc,vs,bo;out vec2 q;void main(){q=mix(bo,1.-bo,uv);gl_Position=vec4((mix(R.xy,R.zw,uv)-cc)/vs*2.,0.,1.);}",fragmentShader:`precision highp float;precision highp int;precision highp sampler2D;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;in vec2 q;uniform sampler2D m,a,b,k,d;uniform vec2 fl;uniform float f,z0;
vec3 prof(vec4 c){float z=z0+30.*(floor(c.r*255.+.5)*256.+floor(c.g*255.+.5))/65535.;float n=floor((z+20.)/80.*16777215.);return vec3(floor(n/65536.),floor(mod(n,65536.)/256.),mod(n,256.))/255.;}
${Pg}
vec3 li(vec3 c){return pow(c,vec3(2.2));}
void main(){vec3 c=tono(li(texture(m,q).rgb),li(texture(a,q).rgb),li(texture(b,q).rgb));vec2 l=texture(k,q).rg;c*=1.+.20*l.g;c=c*(1.-l.r*.9)+vec3(.03,.035,.055)*l.r*.9;o0=vec4(c,${e?"f":"1."});o1=vec4(prof(texture(d,q)),${e?"step(.5,f)":"1."});}`}),Nt=new cn({glslVersion:ir,depthTest:!1,depthWrite:!1,uniforms:{...ri,tB:{value:null},tZ:{value:null},tC:{value:null},tG:{value:null},tD:{value:null},px:{value:new se},k:{value:1},as:{value:1},vs:{value:new se},cc:{value:new se},tg:{value:new D},gl:{value:[...Array(Qo)].map(()=>new tt(0,0,1,0))}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;precision highp sampler2D;in vec2 u;out vec4 o;uniform sampler2D tB,tZ,tC,tG,tD,tN;uniform vec2 px,vs,cc;uniform vec3 tg;uniform vec4 pj[6],gl[${Qo}];uniform float k,t,as;
float dp(vec4 c){return -20.+80.*(floor(c.r*255.+.5)*65536.+floor(c.g*255.+.5)*256.+floor(c.b*255.+.5))/16777215.;}
float D(vec2 p){return 1.+79.*texture(tD,p).r;}
void main(){ vec2 sm=cc+(u-.5)*vs; vec3 c=texture(tB,u).rgb; float d=dp(texture(tZ,u));
 vec3 w=vec3(tg.x+sm.x,tg.y+sm.y*${tc.toFixed(6)}+(d-34.)*${nc.toFixed(6)},tg.z+sm.y*${nc.toFixed(6)}-(d-34.)*${tc.toFixed(6)});
 float s=1.; for(int i=0;i<6;i++){vec2 r=(w.xy-pj[i].xy)/vec2(.50,.40);s*=1.-.60*smoothstep(.35,.0,w.z-pj[i].z)*smoothstep(1.,.25,length(r));} c*=pow(s,.5); float ink=0.;
 vec4 g=texture(tG,u); float cd=D(u); bool pjv=g.r>.03&&g.r<.5&&cd<d+.06, fu=g.r>.97; if(pjv)c=texture(tC,u).rgb;
 if(!fu){ float se=0.; const vec2 K[8]=vec2[8](vec2(1,0),vec2(-1,0),vec2(0,1),vec2(0,-1),vec2(.7,.7),vec2(-.7,.7),vec2(.7,-.7),vec2(-.7,-.7));
  for(int i=0;i<8;i++)for(int j=1;j<3;j++){vec2 p=u+K[i]*px*k*(float(j)*.95);vec4 h=texture(tG,p);float hd=D(p);bool hv=h.r>.03&&h.r<.5&&hd<d+.06; if(hv&&!pjv)se=max(se,j==1?1.:.75); if(pjv&&j==1){if(hv&&abs(h.r-g.r)>.002&&hd>cd)se=1.;else if(hv&&hd-cd>.30)se=max(se,.6);} }
  ink=se*.90; }
 c=c*(1.-ink)+vec3(.03,.035,.055)*ink;
 vec2 v=(u-vec2(.5,.48))/vec2(.62,.66); float r=length(v); c*=clamp(1.12-.62*pow(max(r-.35,0.),1.35),.28,1.);
 vec2 f=sm*.0125; float n=texture(tN,f+vec2(t*.0016,0.)).r*.7+texture(tN,f*2.3-vec2(t*.0022,.3)).r*.3; float fg=clamp((n-.28)*1.9-.38,0.,1.)*clamp(r*1.25-.55,0.,1.)*.95; c=mix(c,vec3(.20,.29,.36),clamp(fg,0.,.8));
 if(fu)c=texture(tC,u).rgb;
 vec3 G=vec3(0.); for(int i=0;i<${Qo};i++){vec2 y=sm-gl[i].xy;G+=exp(-dot(y,y)/(gl[i].z*gl[i].z))*gl[i].w*(gl[i].z<0.?vec3(.08,.42,.80):vec3(.95,.36,.10));}
 c=1.-(1.-clamp(c,0.,1.))*(1.-clamp(G,0.,.9)); o=vec4(c,1.);}`}),op=new rr,K2=new Ki(-1,1,1,-1,0,1);op.add(new Et(new Ts(2,2),Nt));op.children[0].frustumCulled=!1;var Ng=[[-7.75,-1,4.1,20],[-20,-7.35,-.75,20],[-7.75,-5.55,.05,4.4],[-5.75,-5.4,-.05,4.4],[-1.5,-1.15,-.05,4.4],[-5.75,-4.05,-.12,.25],[-2.85,-1.15,-.12,.25],[-1.1,4.35,3.1,20],[3.65,4.4,1.65,3.4],[.2,2.5,1.85,3.4],[-.95,.2,1.9,2.7],[3,3.75,2.15,2.9],[-20,5.4,-7,-6.2],[8.75,60,-7,-6.2],[4.3,5,4.2,20],[-5.4,-4.35,1.95,4.2],[-4.1,-2.8,1.5,2.3],[-2.95,-1.5,3.55,4.2],[-2.35,-1.5,.5,1.1],[-20,-12.05,-60,20],[-13.6,-11.1,-8,-5.75],[-13.6,-11.1,-1.4,.85],[-13.6,-11.1,6.6,20],[-13.6,-11.1,-60,-41.6],[-20,60,7.1,20],[2.9,5.4,6.6,20],[8.6,11.1,6.6,20],[12.3,15.4,6.6,20],[15,60,-13.2,-6.6],[13.6,15.4,-14.2,-6.6],[13.6,15.2,-17.2,-14.2],[9.6,12.6,.9,1.15],[-9.7,-8.1,-1.05,-.85],[9.1,14.9,1.2,20],[6.1,7.9,-11.75,-11.25],[6.1,7.9,-16.7,-16.2],[3.8,4.3,-14.8,-13.2],[9.7,10.2,-14.8,-13.2],[2.3,3.7,-18.6,-18.25],[-10.3,-4.9,-9.4,-9.15],[-9.7,-5.5,-12,-9.95],[-11.4,-6.1,-15.2,-14.2],[-11.45,-11.05,-19.7,-14.4],[-11.4,-6.1,-19.75,-19.35],[-6.35,-6,-20.5,-19.3],[-6.3,-1.3,-14.65,-14.2],[-1.65,-1.2,-20.5,-14.4],[-6.3,-4.55,-20.55,-20.1],[-3.05,-1.2,-20.55,-20.1],[-10.7,-7.2,-17.1,-16.5],[-11,-6.6,-16.5,-15.1],[-4.75,-2.85,-15.3,-14.4],[-5.65,-4.35,-17.75,-16.25],[-3.05,-1.75,-17.75,-16.25],[-10.75,-9.45,-19.4,-18],[-8.45,-7.15,-19.4,-18],[-1.1,.4,-14,-12.9],[-12.6,-11.8,-20.7,-19.9],[-20,4.3,-26,-24.85],[9.8,60,-26,-24.75],[-9,-7.6,-12.1,-11.4],...[[-11.2,-6.4,-9.6],[-3.4,1.6,.45],[9.7,13.4,11]].flatMap(([n,e,t])=>[[n-.2,t-.6,-34.8,-34.35],[t+.6,e+.2,-34.8,-34.35],[n-.25,n+.22,-34.8,-30.2],[e-.22,e+.25,-34.8,-30.2],[n-.25,e+.25,-30.95,-30.2]]),[-10.95,-9.9,-32.8,-30.9],[-9.8,-8.95,-32.5,-30.9],[-8.8,-7.2,-31.45,-30.9],[-7.2,-6.5,-31.3,-30.9],[-8.05,-6.85,-33.3,-32.5],[-10.9,-10.25,-34.2,-33.7],[-3.1,-1.5,-31.45,-30.9],[.3,1.4,-32.75,-30.9],[-3.15,-2.05,-33.1,-32.3],[.95,1.4,-33.85,-33.35],[9.9,12,-31.3,-30.9],[12.1,13.2,-32.65,-30.9],[12.05,13.05,-33.7,-33],[12.4,13.2,-34.3,-33.8],[2,4.4,-31.8,-31.4],[-6.1,-3.8,-31.6,-31.2],[-6,-3.9,-33.8,-31.95],[17.2,60,-27.8,-27],[17.3,17.7,-34.7,-27],[17.3,60,-39.1,-38.7],[17.15,17.85,-38.55,-37.8],[17.15,17.85,-35.35,-34.6],[28.7,34.3,-34.4,-30.2],[23,24.3,-31.8,-30.6],[-20,60,-60,-41],[2.9,5.4,-60,-41.6],[8.6,11.1,-60,-41.6],[-2.45,-1.95,-40.1,-39.7],[-.05,.45,-40.1,-39.7],[-5.65,-4.75,-40.1,-39.6],[11.6,13.2,-40.6,-39.7],[-10,-9.2,-40.4,-39.6],[16.1,19.9,-21,-19.95],[21.9,25.7,-21,-19.95],[16.1,16.65,-20.3,-13.5],[25.15,25.7,-20.3,-13.5],[16.1,25.7,-14,-13.2],[20.2,21.6,-15.3,-13.9],[17.1,18,-15.1,-13.9],[23.8,24.7,-15.1,-13.9],...[-19.25,-18.2,-17.15,-16.1].flatMap(n=>[[n<-19?17.55:16.95,19.45,n-.12,n+.2],[22.35,n<-19?24.25:24.85,n-.12,n+.2]]),[28.1,32.3,-20.6,-19.95],[33.5,35.1,-20.35,-19.95],[28.1,28.65,-20.3,-14.8],[34.55,35.1,-20.3,-14.8],[28.1,35.1,-15.25,-13.2],[28.4,32,-17.85,-17.2],[28.6,31.9,-15.75,-15.1],[28.6,30.25,-19.8,-19.15],[33.9,34.5,-19.9,-18.6],[25.7,28.2,-14.8,-13.2],[35.3,60,-17,-6.6],[35.4,36.05,-19.6,-19],[40.1,60,-60,-6.6],[39.1,60,-8,-5.75],[39.1,60,-.4,1.85],[39.1,60,-60,-41.6],[15.3,25.6,-.05,.25],[28.4,38.7,-.05,.25],[15.3,15.6,-.05,8.4],[38.4,38.7,-.05,8.4],[15.3,38.7,7.95,20],[14,15.4,7.5,20],[38.6,60,7.5,20],[40.1,60,-40,20],[24.75,25.35,-1.55,-.95],[28.65,29.25,-1.55,-.95],[25.75,28.25,6.4,8],[15.6,25.6,7.6,8],[28.4,38.4,7.6,8],[15.6,25.6,4.62,4.92],[28.4,38.4,4.62,4.92],[24.3,24.9,.5,1],[15.6,16.25,.2,2.7],[37.75,38.4,.2,2.7],[18.05,18.95,1,2.05],[35.05,35.95,1,2.05],[36.3,37.75,-1,-.5],...[16.5,18.5,20.5,22.5,24.5,29.5,31.5,33.5,35.5,37.5].flatMap(n=>[[n-.5,n+.5,7.02,7.8],[n-.5,n+.5,3.97,4.8]]),...[17.5,19.5,21.5,23.5,25.5,28.5,30.5,32.5,34.5,36.5].flatMap(n=>[[n-.07,n+.07,6.5,7.7],[n-.07,n+.07,3.45,4.7]])],Q2=[[19.28,-28.19],[20.86,-28.36],[22.19,-28.31],[24.94,-28.35],[26.56,-28.28],[35.75,-28.29],[37.13,-28.29],[38.6,-28.38],[20.87,-30.25],[26.54,-30.18],[35.73,-30.27],[37.31,-30.16],[38.8,-30.3],[19.2,-32.18],[20.86,-32.19],[26.45,-32.08],[35.76,-32.13],[38.61,-32.21],[19.27,-33.96],[20.75,-34],[22.2,-33.99],[26.59,-33.9],[35.75,-34.07],[37.12,-33.96]],eS=[[1.35,.55,.42],[2.75,.75,.4],[-.55,-.35,.38],[-.05,-.1,.34],[-6.35,-.45,.38],[3.35,-1,.2],[10.4,-.3,.2],[5.4,-1.05,.45],[8.6,-1.05,.45],[9.75,.25,.42],[12.6,-.4,.5],[4.6,2.9,.4],[4.55,.55,.25],[7,-14,1.2],[11.1,-10.9,.85],[2.3,-10.6,.2],[12.35,-17.2,.2],[1.6,-20.4,.2],[-.42,-20.8,.2],[-.6,-15,.36],[-.55,-15.8,.33],[-.55,-19.6,.35],[-10.4,-11.4,.4],[4.5,5.75,.42],[9.5,5.75,.42],[-9.9,5.2,.5],[-10.9,3.4,.35],[-11.4,-.9,.3],[-11.3,-13.6,.33],[39.3,-13.4,.33],[39.5,5.4,.37],[12,6.3,.32],[-3.2,-11.6,.4],[13.6,-13.4,.6],[-11,-10.6,.36],[1,-12,.32],[12.9,-11.4,.36],[.9,-19.2,.27],[10.6,-20,.42],[2.6,-18.8,.2],[-6.2,-19.2,.12],[-6.2,-17.3,.12],[-6.2,-15.4,.12],[24.05,-1.35,.42],[29.95,-1.35,.42],[20.2,-1.15,.2],[34.2,-1.15,.2],[39.6,-1.15,.2],[16.4,-.55,.35],[17.1,-.6,.33],[39.2,1.2,.5],[39.6,2.6,.35],[14.9,-.9,.32],[18.55,-20.95,.42],[23.25,-20.95,.42],[15.55,-20.7,.2],[26.75,-20.75,.2],[38.6,-20.7,.2],[35.55,-20.55,.2],[19.55,-15.05,.17],[22.25,-15.05,.17],[17.15,-19.35,.17],[24.65,-19.35,.17],[34.1,-16.35,.28],[27.75,-19.6,.35],[27.7,-18.85,.33],[26.4,-18.6,.33],[27.5,-17,.4],[36.6,-19,.36],[39.9,-20.3,.28],[38.4,-17.4,.6],...Q2.map(([n,e])=>[n,e-.05,.33]),[-8.25,-32.95,.2],[-6.85,-33.55,.17],[-7.6,-33.6,.2],[-2.6,-33.35,.2],[-1.85,-32.7,.2],[-2.95,-34,.26],[10.45,-32.35,.5],[11.95,-33.3,.2],[4.25,-38.45,.42],[9.75,-38.45,.42],[3.4,-34.6,.2],[-5.3,-34.8,.2],[16.3,-34.6,.2],[29,-38.3,.2],[-12,-34.9,.2],[29.8,-34.65,.3],[33.2,-34.65,.3],[18.65,-30.6,.2],[36,-35.6,.22],[27.6,-34.9,.2],[2.15,-34,.35],[2.75,-33.85,.3],[9.25,-33.6,.38],[14.35,-33.9,.42],[-11.75,-33.9,.35],[3.9,-32.6,.35],[13.8,-40.1,.35],[-8,-39.8,.35],[-8.6,-40.1,.33],[3.4,-30.2,.4],[15.4,-31.3,.6],[16,-40.4,.5],[4.2,-32.9,.28],[15.2,-33.2,.33],[-4.6,-40.3,.33],[10.6,-39.9,.27]],Jo=.24,cp=[],Ug=[];function Qd(n,e){let t=n>60;for(let[i,s,r,a]of t?cp:Ng)if(n>i-Jo&&n<s+Jo&&e>r-Jo&&e<a+Jo)return!0;for(let[i,s,r]of t?Ug:eS)if(Math.hypot(n-i,e-s)<r+Jo)return!0;return!1}function lh(n,e,t){if(Qd(n,e))return!0;for(let i of Wn)if(i!==t&&i.g&&Math.hypot(n-i.x,e-i.y)<.55&&Math.hypot(n-i.x,e-i.y)<Math.hypot(t.x-i.x,t.y-i.y))return!0;for(let i of Di)if(i.g&&Math.hypot(n-i.x,e-i.y)<.5&&Math.hypot(n-i.x,e-i.y)<Math.hypot(t.x-i.x,t.y-i.y))return!0;for(let i of An)if(i!==t&&i.vivo&&i.g&&!i.D.fijo){let s=Math.hypot(n-i.x,e-i.y);if(s<.36+i.D.r*.85&&s<Math.hypot(t.x-i.x,t.y-i.y))return!0}return!1}var Wn=[["Caballero","Caballero",20.9,-17.5,-1.57],["Paladin","Palad\xEDn",17.4,-21.45,-1.3],["MagoNuevo","Mago",24.4,-21.45,-1.8],["Druida","Druida",25.8,-21.4,-1.9]].map(([n,e,t,i,s],r)=>({f:n,n:e,x:t,y:i,a:s,i:r})),We=Wn[0],hh=!1,ka=!1;function fh(n){hh&&(wr()||We===Wn[n])||(We=Wn[n],hh&&Wd(),document.querySelectorAll("#pjs button").forEach((e,t)=>e.setAttribute("aria-pressed",t===n)))}Wn.forEach((n,e)=>{let t=document.createElement("button");t.textContent=n.n,t.dataset.p=n.f,t.onclick=i=>{fh(e),t.blur()},xt("pjs").append(t)});fh(0);var Ln={},ep={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};addEventListener("keydown",n=>{if(/INPUT/.test(n.target.tagName))return;ep[n.code]&&(Ln[n.code]=1,n.preventDefault());let e=+n.key;e>=1&&e<=4&&fh(e-1)});addEventListener("keyup",n=>delete Ln[n.code]);addEventListener("blur",()=>{for(let n in Ln)delete Ln[n]});var sn=null,Va=xt("joy"),Og=xt("bola"),ic=xt("c");ic.addEventListener("pointerdown",n=>{sn||(sn={id:n.pointerId,x:n.clientX,y:n.clientY,dx:0,dy:0,t:performance.now(),q:0},ic.setPointerCapture(n.pointerId),Va.style.left=n.clientX+"px",Va.style.top=n.clientY+"px",Va.hidden=!1,Og.style.transform="")});ic.addEventListener("pointermove",n=>{if(!sn||sn.id!==n.pointerId)return;let e=n.clientX-sn.x,t=n.clientY-sn.y,i=Math.hypot(e,t),s=46;i>9&&(sn.q=1),sn.q||(e=t=0),i>s&&(e*=s/i,t*=s/i),sn.dx=e/s,sn.dy=-t/s,Og.style.transform=`translate(${e}px,${t}px)`});var Fg=n=>{if(sn&&sn.id===n.pointerId){let e=sn;if(sn=null,Va.hidden=!0,hh&&n.type==="pointerup"&&!e.q&&performance.now()-e.t<450&&!tn.abierta){let t=Nt.uniforms.cc.value;kd(t.x+(n.clientX/innerWidth*2-1)*ct.right,t.y+(1-n.clientY/innerHeight*2)*ct.top)}}};ic.addEventListener("pointerup",Fg);ic.addEventListener("pointercancel",Fg);var Fa=new se(We.x,We.y),it,tp,tS=new ga,zg=[],Tg=0;function np(n,e){let t;zg.push(new Promise((r,a)=>{t=r,setTimeout(()=>0,0),np.b=a}));let i=np.b,s=tS.load(n+Ha,()=>{Tg++,xt("b").style.width=Math.min(96,8+Tg*5)+"%",t()},void 0,()=>i(new Error(n)));return s.colorSpace=dn,s.generateMipmaps=!1,s.minFilter=s.magFilter=e?It:Yt,e===1&&(s.minFilter=s.magFilter=Yt),s}var Ws=(n,e,t)=>[n-it.tgt[0],(e-it.tgt[1])*tc+(t-it.tgt[2])*nc],Lt=[{z:[[-5.6,-1.3,-.12,4.3]],p:[-4.2,-2.7,-.95,.5],l:0,i:1},{z:[[-6.2,-1.3,-20.5,-14.4],[-11.3,-6.1,-19.6,-14.9]],p:[-4.7,-2.9,-21.3,-19.8],l:2,i:3},{z:[[15.4,38.6,0,8.2]],p:[25.6,28.4,-.95,.5]},{z:[[16.4,25.4,-20.2,-13.7]],p:[19.9,21.9,-21.35,-20]},{z:[[28.4,34.8,-20.2,-15]],p:[32.3,33.5,-20.95,-20]},{z:[[-11.2,-6.4,-34.6,-30.6]],p:[-10.2,-9,-35.35,-34.4]},{z:[[-3.4,1.6,-34.6,-30.6]],p:[-.15,1.05,-35.35,-34.4]},{z:[[9.7,13.4,-34.6,-30.6]],p:[10.4,11.6,-35.35,-34.4]}].map(n=>({...n,f:0})),Ko=[],ip=[],Tr=new Qi(new Uint8Array([0,0,0,255]),1,1);Tr.needsUpdate=!0;var jd={},ds=[],Bg=n=>jd[n]||(jd[n]=fetch(n+Ha).then(e=>{if(!e.ok)throw Error(n);return e.arrayBuffer()}).catch(e=>{throw delete jd[n],e}));async function Eg(n){n.est=1;try{let e=await Bg(n.f),t=new Uint32Array(e.slice(0,20)),i=[],s=20;for(let r=0;r<5;r++){let a="mabkd"[r],o=new Blob([new Uint8Array(e,s,t[r])],{type:a==="d"?"image/png":"image/webp"});s+=t[r];let c=await createImageBitmap(o,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),l=new Kt(c);l.flipY=!1,l.colorSpace=dn,l.generateMipmaps=!1,l.minFilter=l.magFilter=a==="d"?It:Yt,l.needsUpdate=!0,i.push([a,l]),await new Promise(h=>ds.push(()=>{qt.initTexture(l),c.close&&c.close(),h()}))}for(let[r,a]of i)n.material.uniforms[r].value=a;n.est=2}catch(e){throw n.est=0,n.rep=performance.now()+3e3,e}}function nS(n){for(let e of"mabkd")n.material.uniforms[e].value.dispose(),n.material.uniforms[e].value=Tr;n.est=0}var Wa=n=>{let e=Nt.uniforms.cc.value,t=n.r;return Math.max(t[0]-e.x-ct.right,e.x-ct.right-t[2],t[1]-e.y-ct.top,e.y-ct.top-t[3])};function ec(n){let e=[],t=0,i=null,s=1e9,r=null,a=7.5;for(let o of qs.children){let c=Wa(o);if(o.est===1)t++;else if(o.est===0){if(c<4.5&&!(o.rep>performance.now()))if(n)e.push(Eg(o));else{let l=c+(o.int?.5:0);l<s&&(s=l,i=o)}}else c>a&&(a=c,r=o)}return n||(i&&t<(s<1.5?2:1)&&e.push(Eg(i)),r&&nS(r)),e}async function iS(){it=await(await fetch("mundo.json"+Ha)).json(),Nt.uniforms.tg.value.set(...it.tgt);let{WM:n,HM:e}=it,t=new Ts(2,2),i=(x,C,E)=>it.T[x].map((N,F)=>{let O=new Et(t,J2({m:Tr,a:Tr,b:Tr,k:Tr,d:Tr},E)),$=C[2]-C[0],H=C[3]-C[1];return O.frustumCulled=!1,O.renderOrder=E?1:0,O.r=[C[0]+$*N[0],C[1]+H*N[1],C[0]+$*N[2],C[1]+H*N[3]],O.material.uniforms.R.value.set(...O.r),O.material.uniforms.bo.value.set(2/(N[4]+4),2/(N[5]+4)),O.n=x,O.f="t"+x+"_"+F+".bin",O.material.uniforms.z0.value=20-12*Math.round(-(C[1]+C[3])/2/e),O.int=E,O.visible=!1,O.est=0,qs.add(O),O}),s=(x,C)=>[n*(x-.5),-e/2-e*C,n*(x+.5),e/2-e*C],r=(x,C,E)=>[(x[0]/it.W-.5+C)*n,(x[1]/it.H-.5-E)*e,(x[2]/it.W-.5+C)*n,(x[3]/it.H-.5-E)*e];i(0,s(0,0)),i(2,s(0,1)),i(4,s(1,0)),i(6,s(1,1)),Lt[0].m=i(1,r(it.B[0],0,0),1),Lt[1].m=i(3,r(it.B[1],0,1),1),Lt[2].m=i(5,r(it.B[2],1,0),1),Lt[3].m=i(7,r(it.B[3],1,1),1),Lt[4].m=i(8,r(it.B[4],1,1),1),i(9,s(0,2)),i(10,s(1,2));for(let x=0;x<3;x++)Lt[5+x].m=i(11+x,r(it.B[5+x],0,2),1);i(14,s(3,0)),i(15,s(3,1)),cp.push(...it.cripta.cajas),Ug.push(...it.cripta.circ);let a=it.P,o=(x,C,E,N,F=0)=>ah.push({p:new tt(x[0],x[1]+F,x[2]+C,E),c:new D(...N)}),c=[1,.42,.12],l=[1,.55,.2],h=[1,.58,.3];o(a.hogar,.5,9,c,-.5),o(a.ant,.1,3,c,-.2),o(a.farol,0,3.4,l),o(a.vela,.6,3.6,l),o([-3.45,2.2,2.05],0,4.2,h),o(a.b1,.6,9,c),o(a.b2,.6,9,c),o(a.fog,1,13,c);for(let x of["l1","l2","l3"])o(a[x],0,4.5,l);for(let x of["t1","t2"])o(a[x],.1,3,c,-.2);o(a.h2,.6,4,c,-.4),o([-3.8,-17.2,2.4],0,4.6,h),o([-8.8,-17.9,1.95],0,4.4,h),o(a.db1,.6,9,c),o(a.db2,.6,9,c);for(let x of["l4","l5","l6"])o(a[x],0,4.5,l);for(let x=0;x<6;x++)o(a["da"+x],0,3.4,l,-.3);o(a.b5,.6,9,c),o(a.b6,.6,9,c);for(let x of["l7","l8","l9"])o(a[x],0,4.5,l);o(a.t5,.1,3,c,-.2),o(a.llama,.55,7.5,c,-.1),o([18.5,-17.6,3],0,4.6,h),o([23.3,-17.6,3],0,4.6,h),o(a.c5,.14,2.4,l),o([30.6,-17.3,2.3],0,3.6,h),o([33.2,-18.3,2.35],0,4,h);let u=[.25,.62,1];o(a.b7,.6,9,c),o(a.b9,.6,9,c),o(a.b10,.6,9,c),o(a.b8,.6,9,c);for(let x of["l10","l11","l12","l13","l14"])o(a[x],0,4.5,l);for(let x of["eA","eB","eC"])o(a[x],.1,3,c,-.2);o(a.k0,.4,3.4,c),o(a.k1,.4,3.4,c),o([31.5,-34.3,1.4],0,6,u),o([22.6,-33,5.2],0,6,u),o([37.3,-32.6,5.2],0,5,u),o(a.hA,.45,4,c,-.3),o(a.hB,.45,4,c,-.3),o([-9.7,-32.9,2.3],0,3.4,h),o([-7.6,-33.2,2.3],0,3,h),o([.2,-32.9,2.3],0,3.4,h),o([-2,-33.2,2.3],0,3,h),o([12.2,-32.9,2.3],0,3.2,h),o([10.7,-33.2,2.3],0,3,h),o([10.45,-32.35,1.2],0,1.8,[.3,1,.35]);for(let x of[19.5,27,34.5])o([x,2.2,2.5],0,4.4,h),o([x,5.6,2.55],0,4,h);let f=it.cripta.P,d=[.16,.62,1];for(let x in f){let C=f[x],E=x[0];E==="t"?o(C,.1,3.2,c,-.2):E==="b"?o(C,.6,9,c):E==="v"?o(C,.2,2.2,l,-.1):E==="z"&&o(C,.6,9,d)}for(let x of it.cripta.cri)o(x,.2,3.4,d);o([it.cripta.runa[0],it.cripta.runa[1],.6],0,3,d);let m=Lt[0],v=Lt[1],g=(x,C,E)=>(x.c=C,x.in_=E,x);ft("hogar",a.hogar),ft("b1",a.b1),ft("b2",a.b2),g(ft("ant",a.ant),m,0),g(ft("ant",a.vela,.4),m,1),ft("hogar",[a.fog[0],a.fog[1]-.2,a.fog[2]],1.12,47),g(ft("ant",a.t1,1,30),v,0),g(ft("ant",a.t2,1,77),v,0),g(ft("b1",a.h2,.8,60),v,1),ft("b1",a.b7,1,60),ft("b1",a.b9,1,41),ft("b2",a.b10,1,99),ft("b2",a.b8,1,9),["A","B","C"].forEach((x,C)=>{let E=Lt[5+C];g(ft("ant",a["e"+x],1,C*33),E,0),g(ft("ant",a["c"+x],.4,C*21),E,1),g(ft("b1",C<2?a["h"+x]:a.cal,C<2?.7:.42,C*44),E,1)});for(let x=0;x<3;x++)ft("ant",a["g"+x],.4,x*37);for(let x=0;x<2;x++)ft("b1",a["k"+x],.5,x*50);let p=Lt[2],w=Lt[3],S=Lt[4];ft("b1",a.b5,1,15),ft("b2",a.b6,1,70),g(ft("ant",a.t5,1,51),S,0),g(ft("hogar",a.llama,.95,23),w,1);for(let x=0;x<4;x++)g(ft("ant",a["v"+x],.45,x*31),w,1);g(ft("ant",a.c5,.4,12),S,1),ft("b1",a.db1,1,33),ft("b2",a.db2,1,88);for(let x=0;x<6;x++)g(ft("ant",a["da"+x],.8,x*37),p,1);["c1","c2","c3","c4"].forEach((x,C)=>g(ft("ant",a[x],.4,C*29),v,1));let _=(x,C,E,N,F,O,$)=>{let H=Ws(...a[x]);Ko.push({x:H[0],y:H[1]+C,r:E,w:N,y2:F,c:O,in_:$})};_("hogar",.1,1.44,.42,0),_("b1",.1,1.3,.42,1),_("b2",.1,1.3,.42,1),_("ant",.1,.69,.34,0,m,0),_("farol",0,.72,.36,2),_("vela",.1,.8,.3,0,m,1),_("fog",.35,2,.46,1),_("l1",0,.72,.36,2),_("l2",0,.72,.36,2),_("l3",0,.72,.36,2),_("t1",.1,.69,.34,0,v,0),_("t2",.1,.69,.34,1,v,0),_("h2",.15,1,.34,0,v,1);for(let x of["c1","c2","c3","c4"])_(x,.08,.5,.24,2,v,1);_("db1",.1,1.3,.42,1),_("db2",.1,1.3,.42,1);for(let x of["l4","l5","l6"])_(x,0,.72,.36,2);for(let x=0;x<6;x++)_("da"+x,.1,.62,.28,0,p,1);_("b5",.1,1.3,.42,1),_("b6",.1,1.3,.42,1);for(let x of["l7","l8","l9"])_(x,0,.72,.36,2);_("t5",.1,.69,.34,0,S,0),_("llama",.2,1.6,.44,1,w,1);for(let x=0;x<4;x++)_("v"+x,.08,.5,.24,2,w,1);_("c5",.08,.5,.24,2,S,1),_("b7",.1,1.3,.42,1),_("b9",.1,1.3,.42,1),_("b10",.1,1.3,.42,1),_("b8",.1,1.3,.42,1);for(let x of["l10","l11","l12","l13","l14"])_(x,0,.72,.36,2);["A","B","C"].forEach((x,C)=>{let E=Lt[5+C];_("e"+x,.1,.69,.34,0,E,0),_("c"+x,.08,.5,.24,2,E,1),_(C<2?"h"+x:"cal",.15,.9,.32,0,E,1)});for(let x=0;x<3;x++)_("g"+x,.06,.45,.22,2);for(let x=0;x<2;x++)_("k"+x,.15,.8,.32,0);{let x=0;for(let E in f){let N=f[E],F=E[0],O=Ws(...N),$="bz".includes(F);if(x++,$)ft(x%2?"b1":"b2",N,1,x*17%120,F==="z"?1:0);else if(F==="t")ft("ant",N,1,x*23%120);else if(F==="v")ft("ant",N,.4,x*29%120);else continue;Ko.push({x:O[0],y:O[1]+.1,r:($?1.3:F==="t"?.69:.45)*(F==="z"?-1:1),w:$?.42:F==="t"?.34:.2,y2:$?1:F==="t"?0:2})}for(let E of it.cripta.cri){let N=Ws(...E);Ko.push({x:N[0],y:N[1],r:-.95,w:.26,y2:2})}let C=Ws(...it.cripta.runa,.1);Ko.push({x:C[0],y:C[1],r:-1.9,w:.18,y2:2})}let U=208,I=new $t,L=new Float32Array(U*4),b=new Float32Array(U*3);for(let x=0;x<U;x++){let C=[a.hogar,a.b1,a.b2,a.fog,a.fog,a.db1,a.db2,a.b5,a.b6,a.b7,a.b8,a.b9,a.b10][x%13];b.set([C[0],C[1]-.1,C[2]+.3],x*3),L.set([Math.random(),Math.random(),Math.random(),Math.random()],x*4)}I.setAttribute("position",new St(b,3)),I.setAttribute("r",new St(L,4)),tp=new da(I,new cn({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:ri.t,k:Nt.uniforms.k},vertexShader:"attribute vec4 r;uniform float t,k;varying float a;void main(){float u=fract(t*(.25+r.x*.3)+r.y);vec3 p=position;p.x+=(r.z-.5)*.87+sin(u*7.+r.w*9.)*.21;p.z+=u*2.8;a=1.-u;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=(4.6-3.*u)*k;}",fragmentShader:"varying float a;void main(){if(length(gl_PointCoord-.5)>.5)discard;gl_FragColor=vec4(1.,.3+.3*a,.2*a,1.);}"})),tp.frustumCulled=!1;let M=new hr,y=0;await Promise.all(zg),await Promise.all(Wn.map(async(x,C)=>{let E=await M.loadAsync(x.f+".glb"+Ha),N=new Jt,F=new Jt;F.rotation.x=Math.PI/2,F.scale.setScalar(2.2),F.add(E.scene),N.add(F),E.scene.traverse(O=>{if(O.isMesh){let $=O.material.map;$.colorSpace=dn,O.material=rp($,(10+C*6)/255),O.frustumCulled=!1}}),x.mix=new cr(E.scene),x.ac={},E.animations.forEach(O=>{O.tracks.forEach($=>{if(/Hips\.position$/.test($.name)){let H=$.values;for(let le=0;le<H.length;le+=3)H[le]=H[0],H[le+2]=H[2]}}),x.ac[/walk/.test(O.name)?"walk":"idle"]=x.mix.clipAction(O)}),x.ac.idle.play(),x.ac.idle.time=C*2.3,x.ac.walk.play(),x.ac.walk.setEffectiveWeight(0),x.w=0,x.g=N,Ga.add(N),xt("b").style.width="100%"}))}var YS=new D,sp=performance.now(),Zd=60,ih=0,sh=0,Jd=0;function kg(n){let e=0,t=0;if(!tn.abierta&&!Pn.abierta)for(let a in Ln)e+=ep[a][0],t+=ep[a][1];sn&&(e=sn.dx,t=sn.dy),(wr()||ka)&&(e=t=0);let i=Math.hypot(e,t);i>1&&(e/=i,t/=i,i=1);let s=ka?null:Gd(i>.12);s&&(e=s[0],t=s[1],i=1);for(let a of Wn){if(!a.g)continue;a.anda=0;let o=a===We&&i>.12;if(o){let l=2.35*th(a)*n,h=a.x+e*l,u=a.y+t*l*1.12,f=0;lh(h,a.y,a)||(a.x=h,f=1),lh(a.x,u,a)||(a.y=u,f=1),a.anda=f;let m=((Math.atan2(t,e)-a.a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;a.a+=m*Math.min(1,n*13)}a.w+=((o?1:0)-a.w)*Math.min(1,n*11),a.ac.walk.setEffectiveWeight(a.w),a.ac.idle.setEffectiveWeight(1-a.w),a.ac.walk.timeScale=1.25*th(a)*(o?Math.max(.5,i):1),Yo(a),a.mix.update(n);let c=(a.x>-5.5&&a.x<-1.4&&a.y>0&&a.y<4.2,.05);a.g.position.set(a.x,a.y,c),a.g.rotation.z=a.a,eh(a,n)}rS(n),qd(n);let r=[...Wn,...Di,...An].filter(a=>a.g&&a.g.visible&&(a.vivo!==!1||a.ti<1.4)).sort((a,o)=>Math.hypot(a.x-We.x,a.y-We.y)-Math.hypot(o.x-We.x,o.y-We.y));for(let a=0;a<6;a++)r[a]?ri.pj.value[a].set(r[a].x,r[a].y,.05,1):ri.pj.value[a].set(99,99,0,1);for(let a of Lt){let o=We.x,c=We.y,l=a.z.some(u=>o>u[0]&&o<u[1]&&c>u[2]&&c<u[3])||o>a.p[0]&&o<a.p[1]&&c>a.p[2]&&c<a.p[3],h=l&&a.m.every(u=>u.est===2||Wa(u)>.3);a.f+=((h?1:0)-a.f)*Math.min(1,n*7),!l&&a.f<.004&&(a.f=0);for(let u of a.m)u.visible=a.f>0&&u.est===2&&Wa(u)<=0,u.material.uniforms.f.value=a.f}for(let a of ap)a.c&&(a.visible=a.in_?a.c.f>.5:a.c.f<.5)}var Er=null,Zt=null,sS=10+Wn.length*6;async function Cg(){let n=new hr,e={};for(let t of new Set(Di.map(i=>i.f))){try{e[t]=await n.loadAsync(t+".glb"+Ha)}catch{continue}let i=e[t];i.animations.forEach(s=>s.tracks.forEach(r=>{if(/Hips\.position$/.test(r.name)){let a=r.values;for(let o=0;o<a.length;o+=3)a[o]=a[0],a[o+2]=a[2]}})),i.scene.traverse(s=>{s.isMesh&&(s.material.map.colorSpace=dn)}),Di.forEach((s,r)=>{if(s.f!==t)return;let a=Gl(i.scene),o=new Jt,c=new Jt;c.rotation.x=Math.PI/2,c.scale.setScalar(2.2),c.add(a),o.add(c),a.traverse(l=>{l.isMesh&&(l.material=rp(l.material.map,(sS+r*6)/255,.3),l.frustumCulled=!1)}),s.mix=new cr(a),s.ac={};for(let l of i.animations)s.ac[l.name]=s.mix.clipAction(l),s.ac[l.name].play().setEffectiveWeight(0);s.act="idle",s.ac.idle.setEffectiveWeight(1),s.ac.idle.time=r*2.1,s.w={idle:1},s.x0=s.x,s.y0=s.y,s.a0=s.a,s.t=3+r*1.7,s.k=0,s.g=o,o.position.set(s.x,s.y,.05),o.rotation.z=s.a,a.traverse(l=>{l.isMesh&&ds.push(()=>qt.initTexture(l.material.uniforms.map.value))}),s.et=document.createElement("div"),s.et.className="et",s.et.innerHTML="<b></b><i></i>",s.et.firstChild.textContent=s.n,s.et.lastChild.textContent=s.o,s.et.hidden=!0,xt("ets").append(s.et),Ga.add(o)})}}var Kd=(n,e,t,i=7)=>{let s=((e-n.a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return n.a+=s*Math.min(1,t*i),Math.abs(s)},lp=(n,e)=>{let t=n.ac[e];t&&(n.act=e,t.time=0,n.t=t.getClip().duration-.35)};function rS(n){Er=null;let e=9,t=Nt.uniforms.cc.value.x,i=Nt.uniforms.cc.value.y;for(let s of Di){if(!s.g)continue;let[r,a]=Ws(s.x,s.y,1),o=Math.abs(r-t)<ct.right+1.6&&Math.abs(a-i)<ct.top+2.2;s.g.visible=o;let c=Math.hypot(We.x-s.x,We.y-s.y),l=c<s.alc&&(s.casa===void 0||Lt[s.casa].f>.5);l&&c<e&&(e=c,Er=s),s.t-=n;let h=Zt&&Zt.p===s,u=!1;if((h||l&&s.act!=="chop"&&c<1.9&&!s.ruta)&&h&&Kd(s,Math.atan2(We.y-s.y,We.x-s.x),n),h)s.meta=null,s.act==="walk"&&(s.act="idle"),s.act!=="idle"&&s.t<=0&&(s.act="idle",s.t=99);else if(s.meta){let f=s.meta[0]-s.x,d=s.meta[1]-s.y,m=Math.hypot(f,d);if(m<.06)s.meta=null,s.act="idle",s.t=4+Math.random()*7;else if([...Wn].some(v=>v.g&&Math.hypot(v.x-s.x-f/m*.45,v.y-s.y-d/m*.45)<.62)||l&&c<1.6)s.act="idle";else{let v=Math.min(m,1.15*n);s.x+=f/m*v,s.y+=d/m*v,Kd(s,Math.atan2(d,f),n),s.act="walk",u=!0}}else s.t>98&&(s.t=2),(s.act==="idle"||s.act==="walk")&&Kd(s,s.a0,n,5),s.t<=0&&(s.act!=="idle"?(s.act="idle",s.t=s.g0||5+Math.random()*7):s.ruta&&Math.random()<.6?s.meta=s.ruta[s.k++%s.ruta.length]:lp(s,s.g1||s.gs));if(o){for(let f in s.ac){let d=s.w[f]||0,m=d+((s.act===f?1:0)-d)*Math.min(1,n*7);s.w[f]=m,s.ac[f].setEffectiveWeight(m<.004?0:m)}s.ac.walk.timeScale=.72,s.mix.update(n),s.g.position.set(s.x,s.y,.05),s.g.rotation.z=s.a}}}function Vg(){let n=innerWidth,e=innerHeight,t=Nt.uniforms.cc.value.x,i=Nt.uniforms.cc.value.y;for(let s of Di){if(!s.et)continue;let[r,a]=Ws(s.x,s.y,2.42),o=s.g.visible&&(s.casa===void 0||Lt[s.casa].f>.6)&&Math.hypot(We.x-s.x,We.y-s.y)<8&&!tn.abierta&&!Pn.abierta;s.et.hidden===o&&(s.et.hidden=!o),o&&(s.et.style.transform=`translate(-50%,-100%) translate(${((r-t)/ct.right*.5+.5)*n}px,${(.5-(a-i)/ct.top*.5)*e}px)`)}}function Hg(){let{p:n,i:e}=Zt;xt("hn").textContent=n.n,xt("ho").textContent=n.o,xt("ht").textContent=n.d[e],xt("hs").textContent=e<n.d.length-1?"Siguiente":"Adi\xF3s",xt("hv").hidden=!n.serv,xt("hv").textContent=n.bt||""}function Gg(n){if(n){Zt={p:n,i:0};for(let e in Ln)delete Ln[e];Hg(),xt("habla").hidden=!1,xt("pjs").hidden=!0,lp(n,n.h||n.gs),up()}}function Cr(){if(!Zt)return;let n=Zt.p;Zt=null,xt("habla").hidden=!0,xt("pjs").hidden=!1,n.act!=="idle"?n.t=Math.min(n.t,.1):n.t=3,up()}function hp(){if(Zt)if(++Zt.i>=Zt.p.d.length)Cr();else{Hg();let n=Zt.p;(n.h||n.gs)==="agree"&&n.act==="idle"&&lp(n,"agree")}}xt("hv").onclick=()=>{let n=Zt&&Zt.p.serv;n&&(Cr(),Pn.abre(n))};xt("hs").onclick=hp;xt("hx").onclick=Cr;addEventListener("keydown",n=>{n.key==="Escape"&&Cr()});var Rr=-1,Rg="",Ig="",qa=null,aS=()=>[{x:31.5,y:-35.25,t:"Bajar a la cripta",a:[it.cripta.P.sal[0],it.cripta.P.sal[1]-.55,-1.57]},{x:it.cripta.P.sal[0],y:it.cripta.P.sal[1]+.1,t:"Subir al pueblo",a:[31.5,-36.1,-1.57]}];async function Wg(n){if(ka)return;ka=!0,Hd();for(let i in Ln)delete Ln[i];sn=null,Va.hidden=!0;let e=xt("velo");e.classList.add("ya"),await new Promise(i=>setTimeout(i,320)),We.x=n[0],We.y=n[1],We.a=n[2],fs(0);for(let i=0;i<70;i++)fs(.1);let t=performance.now();for(ec(!0).forEach(i=>i.catch(()=>0));performance.now()-t<9e3&&qs.children.some(i=>!i.int&&i.est!==2&&Wa(i)<0);)await new Promise(i=>setTimeout(i,60));await new Promise(i=>setTimeout(i,120)),e.classList.remove("ya"),ka=!1}function up(){let n=Zt||tn.abierta||Pn.abierta?"":Rr>=0?"Abrir casillero "+(Rr+1):Er?"Hablar con "+Er.n:qa&&!wr()?qa.t:"";n!==Ig&&(Ig=n,xt("usa").hidden=!n,n&&(xt("usa").textContent=n))}function qg(){let n=-1;it.P.lock.forEach(([i,s],r)=>{Math.abs(We.x-i)<.62&&Math.abs(We.y-s)<.72&&(n=r)}),n!==Rr&&(Rr=n,tn.cierra()),wr()&&Pn.cierra(),qa=ka?null:aS().find(i=>Math.abs(We.x-i.x)<1&&Math.abs(We.y-i.y)<1.05)||null,Zt&&Math.hypot(We.x-Zt.p.x,We.y-Zt.p.y)>Zt.p.alc+.7&&Cr(),up();let e=We.x>17.5&&We.y<-27&&We.y>-39,t=We.x>60?Fd():Lt[5].f>.5?"Casa de la familia":Lt[6].f>.5?"Casa del cazador":Lt[7].f>.5?"Casa de la herbolaria":e&&Math.hypot(We.x-31.5,We.y+35.1)<1.6?"Entrada a la cripta":e?"Cementerio":Math.hypot(We.x-7,We.y+41)<2?"Puerta sur \xB7 cerrada":Math.hypot(We.x-7,We.y-6.6)<2?"Puerta norte \xB7 cerrada":Lt[3].f>.5?"Templo \xB7 zona segura":Lt[4].f>.5?"Tienda":Lt[2].f>.5?"Depot \xB7 zona segura":Lt[1].f>.5?"Taberna":Lt[0].f>.5?"Casa del herrero":"Pueblo de las Cenizas";t!==Rg&&(xt("lugar").textContent=Rg=t)}var Xg=()=>{if(Rr>=0){if(!tn.abierta){for(let n in Ln)delete Ln[n];tn.abre(Rr+1)}}else Zt?hp():Er?Gg(Er):qa&&Wg(qa.a)};xt("usa").onclick=Xg;addEventListener("keydown",n=>{(n.code==="KeyE"||n.code==="Space")&&!wr()&&(Rr>=0||Er||Zt||qa)&&!Pn.abierta&&!/BUTTON|INPUT/.test(document.activeElement.tagName)&&(n.preventDefault(),tn.abierta?tn.cierra():Xg())});function fs(n){let e=ct.right,t=ct.top,i=(p,w)=>w<0?0:Math.max(-w,Math.min(w,p)),[s,r]=Ws(We.x,We.y,.9),a=We.x>60,o=it.WM,c=it.HM,l=a?e>o/2?o*3:Math.max(o*2.5+e,Math.min(o*3.5-e,s)):Math.max(Math.min(-o/2+e,o/2),Math.min(o*1.5-e,s)),h=Math.max((a?-c*1.5:-c*2.5)+t,Math.min(c/2-t,r+.3)),u=n?1-Math.exp(-n*6):1;Fa.x+=(l-Fa.x)*u,Fa.y+=(h-Fa.y)*u;let f=innerHeight*ps/(t*2),d=Math.round(Fa.x*f)/f,m=Math.round(Fa.y*f)/f,v=Vd();v&&(d+=v[0],m+=v[1]),Nt.uniforms.cc.value.set(d,m);let g=it.tgt;ct.position.set(g[0]+d,g[1]+m*tc-nc*34,g[2]+m*nc+tc*34),ct.updateMatrixWorld()}function Yg(n){ri.t.value=n/1e3;let e=n/5e3*2*Math.PI;ri.fl.value.set(1+.07*Math.sin(3*e)+.05*Math.sin(7*e+1),1+.08*Math.sin(4*e+2)+.05*Math.sin(9*e));let t=Nt.uniforms,i=ri.fl.value,s=t.cc.value.x,r=t.cc.value.y,a=ct.right,o=ct.top,c=0;for(let l of ip)c<6&&t.gl.value[c++].set(l.x,l.y,l.r,l.w*(1-l.t/l.d));for(let l of Ko){let h=l.w*(l.y2===0?i.x:l.y2===1?i.y:1)*(l.c?l.in_?l.c.f:1-l.c.f:1);h<.01||Math.abs(l.x-s)>a+Math.abs(l.r)*2.2||Math.abs(l.y-r)>o+Math.abs(l.r)*2.2||c>=Qo||t.gl.value[c++].set(l.x,l.y,l.r,h)}for(;c<Qo;)t.gl.value[c++].set(0,0,1,0);for(let l of qs.children)l.int||(l.visible=l.est===2&&l.r[0]<s+a&&l.r[2]>s-a&&l.r[1]<r+o&&l.r[3]>r-o);qt.setRenderTarget(za),qt.render(qs,ct),ds.length&&ds.shift()(),ah.sort((l,h)=>Math.hypot(l.p.x-We.x,l.p.y-We.y)-Math.hypot(h.p.x-We.x,h.p.y-We.y));for(let l=0;l<Ba;l++)Lg[l].copy(ah[l].p),Dg[l].copy(ah[l].c);qt.setRenderTarget(Ni),qt.setClearColor(0,0),qt.clear(),qt.render(Ga,ct),qt.setRenderTarget(null),qt.render(op,K2),qt.render(oh,ct)}var oh=new rr;function $g(n){requestAnimationFrame($g);let e=(n-sp)/1e3;sp=n;let t=Math.min(.05,Math.max(0,e));if(kg(t),qg(),fs(t),!(ih%4))for(let i of ec())i.catch(()=>0);Yg(n),Vg(),Zo.dt=t,Zo(),ih++,sh+=e,sh>.5&&(Zd=Math.round(ih/sh),xt("fps").textContent=Zd+" FPS",ih=sh=0,Zd<42&&!document.hidden?++Jd>4&&ps>.8&&(ps=Math.max(.8,ps*.82),Jd=0,ch()):Jd=0)}addEventListener("resize",ch);iS().then(async()=>{oh.add(tp),Yd({PJ:Wn,NPCS:Di,S:Ga,chS:oh,matPJ:rp,cam:ct,cajas:Ng,cajasC:cp,CASAS:Lt,OBJ:ht,choca:lh,pared:Qd,META:it,R:qt,COLA:ds,V:Ha,pant:Ws,get yo(){return We},cc:()=>Nt.uniforms.cc.value,luces:t=>{ip.length=0,ip.push(...t)},quieto(){for(let t in Ln)delete Ln[t];sn=null,Va.hidden=!0,Cr(),tn.cierra(),Pn.cierra()},salta(){fs(0);for(let t=0;t<60;t++)fs(.1)}}),hh=!0,ch(),fs(0);for(let t=0;t<80;t++)fs(.1);let n=ec(!0),e=setInterval(()=>{for(;ds.length;)ds.shift()()},30);try{await Promise.all(n)}finally{clearInterval(e)}for(let t of new Set(ap.map(i=>i.material.uniforms.map.value)))qt.initTexture(t);for(let t of Wn)t.g.traverse(i=>{i.isMesh&&qt.initTexture(i.material.uniforms.map.value)});qt.compile(Ga,ct),qt.compile(oh,ct),Cg().then(()=>Bd()),setTimeout(async()=>{for(let t of[...qs.children].sort((i,s)=>Wa(i)-Wa(s)))await Bg(t.f).catch(()=>0)},1500),xt("carga").classList.add("ya"),setTimeout(()=>xt("carga").remove(),500),j2.has("dbg")?window.G={tienda:Pn,CO:$d,viaja:Wg,pared:Qd,META:it,vista:()=>{let t=Nt.uniforms.cc.value;return[t.x-ct.right,t.y-ct.top,t.x+ct.right,t.y+ct.top]},NPCS:Di,habla:Gg,calla:Cr,sigue:hp,letreros:Vg,traeVecinos:Cg,ventana:tn,mueve:pd,lugares:qg,zonas:ec,FS:qs,ya:async()=>{G.esp();let t=ec(!0),i=setInterval(()=>{for(;ds.length;)ds.shift()()},10);for(await Promise.all(t);qs.children.some(s=>s.est===1);)await new Promise(s=>setTimeout(s,50));clearInterval(i)},PJ:Wn,elige:fh,paso:kg,camara:fs,pinta:Yg,choca:lh,U:ri,R:qt,tec:Ln,get yo(){return We},set dpr(t){ps=t,ch()},esp:()=>{for(let t=0;t<90;t++)fs(.1)}}:requestAnimationFrame(t=>{sp=t,$g(t)})}).catch(n=>{xt("msg").textContent="No se pudo cargar. Recarga la p\xE1gina. ("+(n&&n.message||n)+")"});{let n=0,e=0,t=0,i=s=>s.preventDefault();for(let s of["gesturestart","gesturechange","gestureend","dblclick"])document.addEventListener(s,i,{passive:!1});document.addEventListener("touchmove",s=>{s.touches.length>1&&s.cancelable&&s.preventDefault()},{passive:!1}),document.addEventListener("touchend",s=>{let r=s.changedTouches[0],a=s.timeStamp,o=a-n<400&&Math.hypot(r.clientX-e,r.clientY-t)<60;if(n=a,e=r.clientX,t=r.clientY,!o||!s.cancelable)return;s.preventDefault();let c=s.target.closest&&s.target.closest("button"),l=document.elementFromPoint(r.clientX,r.clientY);c&&!c.disabled&&l&&c.contains(l)&&c.click()},{passive:!1})}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
