(()=>{var h1=Object.defineProperty;var u1=(n,e)=>{for(var t in e)h1(n,t,{get:e[t],enumerable:!0})};var f1=0,Ap=1,d1=2;var Gm=1,p1=2,Wi=3,Si=0,Cn=1,pi=2,ws=0,ta=1,wp=2,Tp=3,Ep=4,_f=5,nr=100,m1=101,g1=102,x1=103,v1=104,y1=200,Mf=201,_1=202,M1=203,Jh=204,xo=205,b1=206,S1=207,A1=208,w1=209,T1=210,E1=211,C1=212,R1=213,I1=214,Kh=0,Qh=1,eu=2,ra=3,tu=4,nu=5,iu=6,su=7,Wm=0,P1=1,L1=2,Ts=0,D1=1,N1=2,U1=3,O1=4,F1=5,z1=6,B1=7,Cp="attached",k1="detached",qm=300,aa=301,oa=302,ru=303,au=304,Sl=306,ji=1e3,Xi=1001,vo=1002,Pt=1003,bf=1004;var Zr=1005;var jt=1006,lo=1007;var $n=1008;var Zi=1009,Xm=1010,Ym=1011,yo=1012,Sf=1013,Ji=1014,gi=1015,Uo=1016,Af=1017,wf=1018,ca=1020,$m=35902,jm=1021,Zm=1022,jn=1023,Jm=1024,Km=1025,na=1026,la=1027,Tf=1028,Ef=1029,Qm=1030,Cf=1031;var Rf=1033,Bc=33776,kc=33777,Vc=33778,Hc=33779,ou=35840,cu=35841,lu=35842,hu=35843,uu=36196,fu=37492,du=37496,pu=37808,mu=37809,gu=37810,xu=37811,vu=37812,yu=37813,_u=37814,Mu=37815,bu=37816,Su=37817,Au=37818,wu=37819,Tu=37820,Eu=37821,Gc=36492,Cu=36494,Ru=36495,e0=36283,Iu=36284,Pu=36285,Lu=36286,V1=2200,H1=2201,G1=2202,ha=2300,ua=2301,gh=2302,Jr=2400,Kr=2401,Wc=2402,If=2500,W1=2501,t0=0,Al=1,Oo=2,q1=3200,X1=3201;var n0=0,Y1=1,gn="",ln="srgb",fn="srgb-linear",wl="linear",Mt="srgb";var Ur=7680;var Rp=519,$1=512,j1=513,Z1=514,i0=515,J1=516,K1=517,Q1=518,ex=519,Du=35044,s0=35048;var rr="300 es",Yi=2e3,qc=2001,Ki=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let i=this._listeners[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},yn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ip=1234567,ho=Math.PI/180,fa=180/Math.PI;function Zn(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(yn[n&255]+yn[n>>8&255]+yn[n>>16&255]+yn[n>>24&255]+"-"+yn[e&255]+yn[e>>8&255]+"-"+yn[e>>16&15|64]+yn[e>>24&255]+"-"+yn[t&63|128]+yn[t>>8&255]+"-"+yn[t>>16&255]+yn[t>>24&255]+yn[i&255]+yn[i>>8&255]+yn[i>>16&255]+yn[i>>24&255]).toLowerCase()}function hn(n,e,t){return Math.max(e,Math.min(t,n))}function Pf(n,e){return(n%e+e)%e}function tx(n,e,t,i,s){return i+(n-e)*(s-i)/(t-e)}function nx(n,e,t){return n!==e?(t-n)/(e-n):0}function uo(n,e,t){return(1-t)*n+t*e}function ix(n,e,t,i){return uo(n,e,1-Math.exp(-t*i))}function sx(n,e=1){return e-Math.abs(Pf(n,e*2)-e)}function rx(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function ax(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ox(n,e){return n+Math.floor(Math.random()*(e-n+1))}function cx(n,e){return n+Math.random()*(e-n)}function lx(n){return n*(.5-Math.random())}function hx(n){n!==void 0&&(Ip=n);let e=Ip+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function ux(n){return n*ho}function fx(n){return n*fa}function dx(n){return(n&n-1)===0&&n!==0}function px(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function mx(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function gx(n,e,t,i,s){let r=Math.cos,a=Math.sin,o=r(t/2),c=a(t/2),l=r((e+i)/2),h=a((e+i)/2),u=r((e-i)/2),f=a((e-i)/2),d=r((i-e)/2),m=a((i-e)/2);switch(s){case"XYX":n.set(o*h,c*u,c*f,o*l);break;case"YZY":n.set(c*f,o*h,c*u,o*l);break;case"ZXZ":n.set(c*u,c*f,o*h,o*l);break;case"XZX":n.set(o*h,c*m,c*d,o*l);break;case"YXY":n.set(c*d,o*h,c*m,o*l);break;case"ZYZ":n.set(c*m,c*d,o*h,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function mi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function _t(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var r0={DEG2RAD:ho,RAD2DEG:fa,generateUUID:Zn,clamp:hn,euclideanModulo:Pf,mapLinear:tx,inverseLerp:nx,lerp:uo,damp:ix,pingpong:sx,smoothstep:rx,smootherstep:ax,randInt:ox,randFloat:cx,randFloatSpread:lx,seededRandom:hx,degToRad:ux,radToDeg:fx,isPowerOfTwo:dx,ceilPowerOfTwo:px,floorPowerOfTwo:mx,setQuaternionFromProperEuler:gx,normalize:_t,denormalize:mi},re=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ke=class n{constructor(e,t,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],f=i[2],d=i[5],m=i[8],x=s[0],g=s[3],p=s[6],w=s[1],S=s[4],y=s[7],U=s[2],I=s[5],L=s[8];return r[0]=a*x+o*w+c*U,r[3]=a*g+o*S+c*I,r[6]=a*p+o*y+c*L,r[1]=l*x+h*w+u*U,r[4]=l*g+h*S+u*I,r[7]=l*p+h*y+u*L,r[2]=f*x+d*w+m*U,r[5]=f*g+d*S+m*I,r[8]=f*p+d*y+m*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=h*a-o*l,f=o*c-h*r,d=l*r-a*c,m=t*u+i*f+s*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/m;return e[0]=u*x,e[1]=(s*l-h*i)*x,e[2]=(o*i-s*a)*x,e[3]=f*x,e[4]=(h*t-s*c)*x,e[5]=(s*r-o*t)*x,e[6]=d*x,e[7]=(i*c-l*t)*x,e[8]=(a*t-i*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(xh.makeScale(e,t)),this}rotate(e){return this.premultiply(xh.makeRotation(-e)),this}translate(e,t){return this.premultiply(xh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xh=new Ke;function a0(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xx(){let n=_o("canvas");return n.style.display="block",n}var Pp={};function oo(n){n in Pp||(Pp[n]=!0,console.warn(n))}function vx(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}function yx(n){let e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function _x(n){let e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var at={enabled:!0,workingColorSpace:fn,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Mt&&(n.r=$i(n.r),n.g=$i(n.g),n.b=$i(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Mt&&(n.r=ia(n.r),n.g=ia(n.g),n.b=ia(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===gn?wl:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function $i(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ia(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Lp=[.64,.33,.3,.6,.15,.06],Dp=[.2126,.7152,.0722],Np=[.3127,.329],Up=new Ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Op=new Ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);at.define({[fn]:{primaries:Lp,whitePoint:Np,transfer:wl,toXYZ:Up,fromXYZ:Op,luminanceCoefficients:Dp,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:Lp,whitePoint:Np,transfer:Mt,toXYZ:Up,fromXYZ:Op,luminanceCoefficients:Dp,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}});var Or,Nu=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Or===void 0&&(Or=_o("canvas")),Or.width=e.width,Or.height=e.height;let i=Or.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Or}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=_o("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=$i(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor($i(t[i]/255)*255):t[i]=$i(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Mx=0,Xc=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Mx++}),this.uuid=Zn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(vh(s[a].image)):r.push(vh(s[a]))}else r=vh(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function vh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nu.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var bx=0,Qt=class n extends Ki{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Xi,s=Xi,r=jt,a=$n,o=jn,c=Zi,l=n.DEFAULT_ANISOTROPY,h=gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:bx++}),this.uuid=Zn(),this.name="",this.source=new Xc(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==qm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ji:e.x=e.x-Math.floor(e.x);break;case Xi:e.x=e.x<0?0:1;break;case vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ji:e.y=e.y-Math.floor(e.y);break;case Xi:e.y=e.y<0?0:1;break;case vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=qm;Qt.DEFAULT_ANISOTROPY=1;var it=class n{constructor(e=0,t=0,i=0,s=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],x=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-x)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+x)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,y=(d+1)/2,U=(p+1)/2,I=(h+f)/4,L=(u+x)/4,M=(m+g)/4;return S>y&&S>U?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=I/i,r=L/i):y>U?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=I/s,r=M/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=L/r,s=M/r),this.set(i,s,r,t),this}let w=Math.sqrt((g-m)*(g-m)+(u-x)*(u-x)+(f-h)*(f-h));return Math.abs(w)<.001&&(w=1),this.x=(g-m)/w,this.y=(u-x)/w,this.z=(f-h)/w,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Uu=class extends Ki{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t);let s={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:jt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Qt(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,s=e.textures.length;i<s;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Xc(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Jn=class extends Uu{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Yc=class extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ou=class extends Qt{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Pt,this.minFilter=Pt,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ut=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],f=r[a+0],d=r[a+1],m=r[a+2],x=r[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(o===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=x;return}if(u!==x||c!==f||l!==d||h!==m){let g=1-o,p=c*f+l*d+h*m+u*x,w=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){let U=Math.sqrt(S),I=Math.atan2(U,p*w);g=Math.sin(g*I)/U,o=Math.sin(o*I)/U}let y=o*w;if(c=c*g+f*y,l=l*g+d*y,h=h*g+m*y,u=u*g+x*y,g===1-o){let U=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=U,l*=U,h*=U,u*=U}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],m=r[a+3];return e[t]=o*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-o*d,e[t+2]=l*m+h*d+o*f-c*u,e[t+3]=h*m-o*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),f=c(i/2),d=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=i+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(r-l)*d,this._z=(a-s)*d}else if(i>o&&i>u){let d=2*Math.sqrt(1+i-o-u);this._w=(h-c)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+l)/d}else if(o>u){let d=2*Math.sqrt(1+o-i-u);this._w=(r-l)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(hn(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*e._w+i*e._x+s*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let d=1-t;return this._w=d*a+t*this._w,this._x=d*i+t*this._x,this._y=d*s+t*this._y,this._z=d*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},N=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),u=2*(r*i-a*t);return this.x=t+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return yh.copy(this).projectOnVector(e),this.sub(yh)}reflect(e){return this.sub(yh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(hn(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new N,Fp=new Ut,Kn=class{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ui.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ui.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=ui.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,ui):ui.fromBufferAttribute(r,a),ui.applyMatrix4(e.matrixWorld),this.expandByPoint(ui);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lc.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lc.copy(i.boundingBox)),lc.applyMatrix4(e.matrixWorld),this.union(lc)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ui),ui.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qa),hc.subVectors(this.max,Qa),Fr.subVectors(e.a,Qa),zr.subVectors(e.b,Qa),Br.subVectors(e.c,Qa),vs.subVectors(zr,Fr),ys.subVectors(Br,zr),js.subVectors(Fr,Br);let t=[0,-vs.z,vs.y,0,-ys.z,ys.y,0,-js.z,js.y,vs.z,0,-vs.x,ys.z,0,-ys.x,js.z,0,-js.x,-vs.y,vs.x,0,-ys.y,ys.x,0,-js.y,js.x,0];return!_h(t,Fr,zr,Br,hc)||(t=[1,0,0,0,1,0,0,0,1],!_h(t,Fr,zr,Br,hc))?!1:(uc.crossVectors(vs,ys),t=[uc.x,uc.y,uc.z],_h(t,Fr,zr,Br,hc))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ui).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ui).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},zi=[new N,new N,new N,new N,new N,new N,new N,new N],ui=new N,lc=new Kn,Fr=new N,zr=new N,Br=new N,vs=new N,ys=new N,js=new N,Qa=new N,hc=new N,uc=new N,Zs=new N;function _h(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Zs.fromArray(n,r);let o=s.x*Math.abs(Zs.x)+s.y*Math.abs(Zs.y)+s.z*Math.abs(Zs.z),c=e.dot(Zs),l=t.dot(Zs),h=i.dot(Zs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Sx=new Kn,eo=new N,Mh=new N,zn=class{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Sx.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;eo.subVectors(e,this.center);let t=eo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(eo,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Mh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(eo.copy(e.center).add(Mh)),this.expandByPoint(eo.copy(e.center).sub(Mh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},Bi=new N,bh=new N,fc=new N,_s=new N,Sh=new N,dc=new N,Ah=new N,da=class{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Bi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Bi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Bi.copy(this.origin).addScaledVector(this.direction,t),Bi.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){bh.copy(e).add(t).multiplyScalar(.5),fc.copy(t).sub(e).normalize(),_s.copy(this.origin).sub(bh);let r=e.distanceTo(t)*.5,a=-this.direction.dot(fc),o=_s.dot(this.direction),c=-_s.dot(fc),l=_s.lengthSq(),h=Math.abs(1-a*a),u,f,d,m;if(h>0)if(u=a*c-o,f=a*o-c,m=r*h,u>=0)if(f>=-m)if(f<=m){let x=1/h;u*=x,f*=x,d=u*(u+a*f+2*o)+f*(a*u+f+2*c)+l}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-r,-c),r),d=f*(f+2*c)+l):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-c),r),d=-u*u+f*(f+2*c)+l);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(bh).addScaledVector(fc,f),d}intersectSphere(e,t){Bi.subVectors(e.center,this.origin);let i=Bi.dot(this.direction),s=Bi.dot(Bi)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(i=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(i=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Bi)!==null}intersectTriangle(e,t,i,s,r){Sh.subVectors(t,e),dc.subVectors(i,e),Ah.crossVectors(Sh,dc);let a=this.direction.dot(Ah),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;_s.subVectors(this.origin,e);let c=o*this.direction.dot(dc.crossVectors(_s,dc));if(c<0)return null;let l=o*this.direction.dot(Sh.cross(_s));if(l<0||c+l>a)return null;let h=-o*_s.dot(Ah);return h<0?null:this.at(h/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ke=class n{constructor(e,t,i,s,r,a,o,c,l,h,u,f,d,m,x,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,u,f,d,m,x,g)}set(e,t,i,s,r,a,o,c,l,h,u,f,d,m,x,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=x,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,s=1/kr.setFromMatrixColumn(e,0).length(),r=1/kr.setFromMatrixColumn(e,1).length(),a=1/kr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-x*l,t[9]=-o*c,t[2]=x-f*l,t[6]=m+d*l,t[10]=a*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f+x*o,t[4]=m*o-d,t[8]=a*l,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=d*o-m,t[6]=x+f*o,t[10]=a*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,x=l*u;t[0]=f-x*o,t[4]=-a*u,t[8]=m+d*o,t[1]=d+m*o,t[5]=a*h,t[9]=x-f*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){let f=a*h,d=a*u,m=o*h,x=o*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+x,t[1]=c*u,t[5]=x*l+f,t[9]=d*l-m,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=x-f*u,t[8]=m*u+d,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-x*u}else if(e.order==="XZY"){let f=a*c,d=a*l,m=o*c,x=o*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+x,t[5]=a*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=o*h,t[10]=x*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ax,e,wx)}lookAt(e,t,i){let s=this.elements;return On.subVectors(e,t),On.lengthSq()===0&&(On.z=1),On.normalize(),Ms.crossVectors(i,On),Ms.lengthSq()===0&&(Math.abs(i.z)===1?On.x+=1e-4:On.z+=1e-4,On.normalize(),Ms.crossVectors(i,On)),Ms.normalize(),pc.crossVectors(On,Ms),s[0]=Ms.x,s[4]=pc.x,s[8]=On.x,s[1]=Ms.y,s[5]=pc.y,s[9]=On.y,s[2]=Ms.z,s[6]=pc.z,s[10]=On.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],f=i[9],d=i[13],m=i[2],x=i[6],g=i[10],p=i[14],w=i[3],S=i[7],y=i[11],U=i[15],I=s[0],L=s[4],M=s[8],_=s[12],v=s[1],T=s[5],b=s[9],C=s[13],P=s[2],F=s[6],O=s[10],q=s[14],V=s[3],ie=s[7],de=s[11],we=s[15];return r[0]=a*I+o*v+c*P+l*V,r[4]=a*L+o*T+c*F+l*ie,r[8]=a*M+o*b+c*O+l*de,r[12]=a*_+o*C+c*q+l*we,r[1]=h*I+u*v+f*P+d*V,r[5]=h*L+u*T+f*F+d*ie,r[9]=h*M+u*b+f*O+d*de,r[13]=h*_+u*C+f*q+d*we,r[2]=m*I+x*v+g*P+p*V,r[6]=m*L+x*T+g*F+p*ie,r[10]=m*M+x*b+g*O+p*de,r[14]=m*_+x*C+g*q+p*we,r[3]=w*I+S*v+y*P+U*V,r[7]=w*L+S*T+y*F+U*ie,r[11]=w*M+S*b+y*O+U*de,r[15]=w*_+S*C+y*q+U*we,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],x=e[7],g=e[11],p=e[15];return m*(+r*c*u-s*l*u-r*o*f+i*l*f+s*o*d-i*c*d)+x*(+t*c*d-t*l*f+r*a*f-s*a*d+s*l*h-r*c*h)+g*(+t*l*u-t*o*d-r*a*u+i*a*d+r*o*h-i*l*h)+p*(-s*o*h-t*c*u+t*o*f+s*a*u-i*a*f+i*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],x=e[13],g=e[14],p=e[15],w=u*g*l-x*f*l+x*c*d-o*g*d-u*c*p+o*f*p,S=m*f*l-h*g*l-m*c*d+a*g*d+h*c*p-a*f*p,y=h*x*l-m*u*l+m*o*d-a*x*d-h*o*p+a*u*p,U=m*u*c-h*x*c-m*o*f+a*x*f+h*o*g-a*u*g,I=t*w+i*S+s*y+r*U;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/I;return e[0]=w*L,e[1]=(x*f*r-u*g*r-x*s*d+i*g*d+u*s*p-i*f*p)*L,e[2]=(o*g*r-x*c*r+x*s*l-i*g*l-o*s*p+i*c*p)*L,e[3]=(u*c*r-o*f*r-u*s*l+i*f*l+o*s*d-i*c*d)*L,e[4]=S*L,e[5]=(h*g*r-m*f*r+m*s*d-t*g*d-h*s*p+t*f*p)*L,e[6]=(m*c*r-a*g*r-m*s*l+t*g*l+a*s*p-t*c*p)*L,e[7]=(a*f*r-h*c*r+h*s*l-t*f*l-a*s*d+t*c*d)*L,e[8]=y*L,e[9]=(m*u*r-h*x*r-m*i*d+t*x*d+h*i*p-t*u*p)*L,e[10]=(a*x*r-m*o*r+m*i*l-t*x*l-a*i*p+t*o*p)*L,e[11]=(h*o*r-a*u*r-h*i*l+t*u*l+a*i*d-t*o*d)*L,e[12]=U*L,e[13]=(h*x*s-m*u*s+m*i*f-t*x*f-h*i*g+t*u*g)*L,e[14]=(m*o*s-a*x*s-m*i*c+t*x*c+a*i*g-t*o*g)*L,e[15]=(a*u*s-h*o*s+h*i*c-t*u*c-a*i*f+t*o*f)*L,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,u=o+o,f=r*l,d=r*h,m=r*u,x=a*h,g=a*u,p=o*u,w=c*l,S=c*h,y=c*u,U=i.x,I=i.y,L=i.z;return s[0]=(1-(x+p))*U,s[1]=(d+y)*U,s[2]=(m-S)*U,s[3]=0,s[4]=(d-y)*I,s[5]=(1-(f+p))*I,s[6]=(g+w)*I,s[7]=0,s[8]=(m+S)*L,s[9]=(g-w)*L,s[10]=(1-(f+x))*L,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements,r=kr.set(s[0],s[1],s[2]).length(),a=kr.set(s[4],s[5],s[6]).length(),o=kr.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],fi.copy(this);let l=1/r,h=1/a,u=1/o;return fi.elements[0]*=l,fi.elements[1]*=l,fi.elements[2]*=l,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,t.setFromRotationMatrix(fi),i.x=r,i.y=a,i.z=o,this}makePerspective(e,t,i,s,r,a,o=Yi){let c=this.elements,l=2*r/(t-e),h=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s),d,m;if(o===Yi)d=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===qc)d=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Yi){let c=this.elements,l=1/(t-e),h=1/(i-s),u=1/(a-r),f=(t+e)*l,d=(i+s)*h,m,x;if(o===Yi)m=(a+r)*u,x=-2*u;else if(o===qc)m=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=x,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},kr=new N,fi=new ke,Ax=new N(0,0,0),wx=new N(1,1,1),Ms=new N,pc=new N,On=new N,zp=new ke,Bp=new Ut,Rn=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(t){case"XYZ":this._y=Math.asin(hn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-hn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(hn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(hn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-hn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return zp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bp.setFromEuler(this),this.setFromQuaternion(Bp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var $c=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Tx=0,kp=new N,Vr=new Ut,ki=new ke,mc=new N,to=new N,Ex=new N,Cx=new Ut,Vp=new N(1,0,0),Hp=new N(0,1,0),Gp=new N(0,0,1),Wp={type:"added"},Rx={type:"removed"},Hr={type:"childadded",child:null},wh={type:"childremoved",child:null},Ht=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Zn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new N,t=new Rn,i=new Ut,s=new N(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Ke}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $c,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.multiply(Vr),this}rotateOnWorldAxis(e,t){return Vr.setFromAxisAngle(e,t),this.quaternion.premultiply(Vr),this}rotateX(e){return this.rotateOnAxis(Vp,e)}rotateY(e){return this.rotateOnAxis(Hp,e)}rotateZ(e){return this.rotateOnAxis(Gp,e)}translateOnAxis(e,t){return kp.copy(e).applyQuaternion(this.quaternion),this.position.add(kp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vp,e)}translateY(e){return this.translateOnAxis(Hp,e)}translateZ(e){return this.translateOnAxis(Gp,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?mc.copy(e):mc.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),to.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(to,mc,this.up):ki.lookAt(mc,to,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Vr.setFromRotationMatrix(ki),this.quaternion.premultiply(Vr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Wp),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rx),wh.child=e,this.dispatchEvent(wh),wh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Wp),Hr.child=e,this.dispatchEvent(Hr),Hr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,e,Ex),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(to,Cx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(e.shapes,u)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){let o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),d=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}};Ht.DEFAULT_UP=new N(0,1,0);Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var di=new N,Vi=new N,Th=new N,Hi=new N,Gr=new N,Wr=new N,qp=new N,Eh=new N,Ch=new N,Rh=new N,Ih=new it,Ph=new it,Lh=new it,ir=class n{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),di.subVectors(e,t),s.cross(di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){di.subVectors(s,t),Vi.subVectors(i,t),Th.subVectors(e,t);let a=di.dot(di),o=di.dot(Vi),c=di.dot(Th),l=Vi.dot(Vi),h=Vi.dot(Th),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(l*c-o*h)*f,m=(a*h-o*c)*f;return r.set(1-d-m,m,d)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Hi.x),c.addScaledVector(a,Hi.y),c.addScaledVector(o,Hi.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return Ih.setScalar(0),Ph.setScalar(0),Lh.setScalar(0),Ih.fromBufferAttribute(e,t),Ph.fromBufferAttribute(e,i),Lh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Ih,r.x),a.addScaledVector(Ph,r.y),a.addScaledVector(Lh,r.z),a}static isFrontFacing(e,t,i,s){return di.subVectors(i,t),Vi.subVectors(e,t),di.cross(Vi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return di.subVectors(this.c,this.b),Vi.subVectors(this.a,this.b),di.cross(Vi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Gr.subVectors(s,i),Wr.subVectors(r,i),Eh.subVectors(e,i);let c=Gr.dot(Eh),l=Wr.dot(Eh);if(c<=0&&l<=0)return t.copy(i);Ch.subVectors(e,s);let h=Gr.dot(Ch),u=Wr.dot(Ch);if(h>=0&&u<=h)return t.copy(s);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return a=c/(c-h),t.copy(i).addScaledVector(Gr,a);Rh.subVectors(e,r);let d=Gr.dot(Rh),m=Wr.dot(Rh);if(m>=0&&d<=m)return t.copy(r);let x=d*l-c*m;if(x<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(Wr,o);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return qp.subVectors(r,s),o=(u-h)/(u-h+(d-m)),t.copy(s).addScaledVector(qp,o);let p=1/(g+x+f);return a=x*p,o=f*p,t.copy(i).addScaledVector(Gr,a).addScaledVector(Wr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},o0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},gc={h:0,s:0,l:0};function Dh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ln){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.toWorkingColorSpace(this,t),this}setRGB(e,t,i,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.toWorkingColorSpace(this,s),this}setHSL(e,t,i,s=at.workingColorSpace){if(e=Pf(e,1),t=hn(t,0,1),i=hn(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Dh(a,r,e+1/3),this.g=Dh(a,r,e),this.b=Dh(a,r,e-1/3)}return at.toWorkingColorSpace(this,s),this}setStyle(e,t=ln){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ln){let i=o0[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}copyLinearToSRGB(e){return this.r=ia(e.r),this.g=ia(e.g),this.b=ia(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ln){return at.fromWorkingColorSpace(_n.copy(this),e),Math.round(hn(_n.r*255,0,255))*65536+Math.round(hn(_n.g*255,0,255))*256+Math.round(hn(_n.b*255,0,255))}getHexString(e=ln){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.fromWorkingColorSpace(_n.copy(this),t);let i=_n.r,s=_n.g,r=_n.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.fromWorkingColorSpace(_n.copy(this),t),e.r=_n.r,e.g=_n.g,e.b=_n.b,e}getStyle(e=ln){at.fromWorkingColorSpace(_n.copy(this),e);let t=_n.r,i=_n.g,s=_n.b;return e!==ln?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(gc);let i=uo(bs.h,gc.h,t),s=uo(bs.s,gc.s,t),r=uo(bs.l,gc.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_n=new He;He.NAMES=o0;var Ix=0,Bn=class extends Ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ix++}),this.uuid=Zn(),this.name="",this.blending=ta,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Jh,this.blendDst=xo,this.blendEquation=nr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=ra,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Rp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ur,this.stencilZFail=Ur,this.stencilZPass=Ur,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ta&&(i.blending=this.blending),this.side!==Si&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Jh&&(i.blendSrc=this.blendSrc),this.blendDst!==xo&&(i.blendDst=this.blendDst),this.blendEquation!==nr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ra&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Rp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ur&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ur&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ur&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ai=class extends Bn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=Wm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new N,xc=new re,At=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Du,this.updateRanges=[],this.gpuType=gi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)xc.fromBufferAttribute(this,t),xc.applyMatrix3(e),this.setXY(t,xc.x,xc.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=mi(t,this.array)),t}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=mi(t,this.array)),t}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=mi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=mi(t,this.array)),t}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Du&&(e.usage=this.usage),e}};var jc=class extends At{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Zc=class extends At{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Bt=class extends At{constructor(e,t,i){super(new Float32Array(e),t,i)}},Px=0,Yn=new ke,Nh=new Ht,qr=new N,Fn=new Kn,no=new Kn,cn=new N,Zt=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Px++}),this.uuid=Zn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(a0(e)?Zc:jc)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ke().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Yn.makeRotationFromQuaternion(e),this.applyMatrix4(Yn),this}rotateX(e){return Yn.makeRotationX(e),this.applyMatrix4(Yn),this}rotateY(e){return Yn.makeRotationY(e),this.applyMatrix4(Yn),this}rotateZ(e){return Yn.makeRotationZ(e),this.applyMatrix4(Yn),this}translate(e,t,i){return Yn.makeTranslation(e,t,i),this.applyMatrix4(Yn),this}scale(e,t,i){return Yn.makeScale(e,t,i),this.applyMatrix4(Yn),this}lookAt(e){return Nh.lookAt(e),Nh.updateMatrix(),this.applyMatrix4(Nh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qr).negate(),this.translate(qr.x,qr.y,qr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(i,3))}else{for(let i=0,s=t.count;i<s;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];no.setFromBufferAttribute(o),this.morphTargetsRelative?(cn.addVectors(Fn.min,no.min),Fn.expandByPoint(cn),cn.addVectors(Fn.max,no.max),Fn.expandByPoint(cn)):(Fn.expandByPoint(no.min),Fn.expandByPoint(no.max))}Fn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)cn.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(cn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)cn.fromBufferAttribute(o,l),c&&(qr.fromBufferAttribute(e,l),cn.add(qr)),s=Math.max(s,i.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new At(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let M=0;M<i.count;M++)o[M]=new N,c[M]=new N;let l=new N,h=new N,u=new N,f=new re,d=new re,m=new re,x=new N,g=new N;function p(M,_,v){l.fromBufferAttribute(i,M),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,v),f.fromBufferAttribute(r,M),d.fromBufferAttribute(r,_),m.fromBufferAttribute(r,v),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let T=1/(d.x*m.y-m.x*d.y);isFinite(T)&&(x.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(T),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(T),o[M].add(x),o[_].add(x),o[v].add(x),c[M].add(g),c[_].add(g),c[v].add(g))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let M=0,_=w.length;M<_;++M){let v=w[M],T=v.start,b=v.count;for(let C=T,P=T+b;C<P;C+=3)p(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let S=new N,y=new N,U=new N,I=new N;function L(M){U.fromBufferAttribute(s,M),I.copy(U);let _=o[M];S.copy(_),S.sub(U.multiplyScalar(U.dot(_))).normalize(),y.crossVectors(I,_);let T=y.dot(c[M])<0?-1:1;a.setXYZW(M,S.x,S.y,S.z,T)}for(let M=0,_=w.length;M<_;++M){let v=w[M],T=v.start,b=v.count;for(let C=T,P=T+b;C<P;C+=3)L(e.getX(C+0)),L(e.getX(C+1)),L(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new At(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);let s=new N,r=new N,a=new N,o=new N,c=new N,l=new N,h=new N,u=new N;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),x=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,x),a.fromBufferAttribute(t,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,x),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(x,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(o,c){let l=o.array,h=o.itemSize,u=o.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let x=0,g=c.length;x<g;x++){o.isInterleavedBufferAttribute?d=c[x]*o.data.stride+o.offset:d=c[x]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new At(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=e(c,i);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,i);c.push(d)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let c in i){let l=i[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone(t));let s=e.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(t))}let r=e.morphAttributes;for(let l in r){let h=[],u=r[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xp=new ke,Js=new da,vc=new zn,Yp=new N,yc=new N,_c=new N,Mc=new N,Uh=new N,bc=new N,$p=new N,Sc=new N,Ct=class extends Ht{constructor(e=new Zt,t=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){bc.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Uh.fromBufferAttribute(u,e),a?bc.addScaledVector(Uh,h):bc.addScaledVector(Uh.sub(t),h))}t.add(bc)}return t}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(r),Js.copy(e.ray).recast(e.near),!(vc.containsPoint(Js.origin)===!1&&(Js.intersectSphere(vc,Yp)===null||Js.origin.distanceToSquared(Yp)>(e.far-e.near)**2))&&(Xp.copy(r).invert(),Js.copy(e.ray).applyMatrix4(Xp),!(i.boundingBox!==null&&Js.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Js)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],w=Math.max(g.start,d.start),S=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,U=S;y<U;y+=3){let I=o.getX(y),L=o.getX(y+1),M=o.getX(y+2);s=Ac(this,p,e,i,l,h,u,I,L,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(o.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let w=o.getX(g),S=o.getX(g+1),y=o.getX(g+2);s=Ac(this,a,e,i,l,h,u,w,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,x=f.length;m<x;m++){let g=f[m],p=a[g.materialIndex],w=Math.max(g.start,d.start),S=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let y=w,U=S;y<U;y+=3){let I=y,L=y+1,M=y+2;s=Ac(this,p,e,i,l,h,u,I,L,M),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{let m=Math.max(0,d.start),x=Math.min(c.count,d.start+d.count);for(let g=m,p=x;g<p;g+=3){let w=g,S=g+1,y=g+2;s=Ac(this,a,e,i,l,h,u,w,S,y),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}};function Lx(n,e,t,i,s,r,a,o){let c;if(e.side===Cn?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Si,o),c===null)return null;Sc.copy(o),Sc.applyMatrix4(n.matrixWorld);let l=t.ray.origin.distanceTo(Sc);return l<t.near||l>t.far?null:{distance:l,point:Sc.clone(),object:n}}function Ac(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,yc),n.getVertexPosition(c,_c),n.getVertexPosition(l,Mc);let h=Lx(n,e,t,i,yc,_c,Mc,$p);if(h){let u=new N;ir.getBarycoord($p,yc,_c,Mc,u),s&&(h.uv=ir.getInterpolatedAttribute(s,o,c,l,u,new re)),r&&(h.uv1=ir.getInterpolatedAttribute(r,o,c,l,u,new re)),a&&(h.normal=ir.getInterpolatedAttribute(a,o,c,l,u,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:c,c:l,normal:new N,materialIndex:0};ir.getNormal(yc,_c,Mc,f.normal),h.face=f,h.barycoord=u}return h}var ar=class n extends Zt{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,i,t,e,a,r,0),m("z","y","x",1,-1,i,t,-e,a,r,1),m("x","z","y",1,1,e,i,t,s,a,2),m("x","z","y",1,-1,e,i,-t,s,a,3),m("x","y","z",1,-1,e,t,i,s,r,4),m("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function m(x,g,p,w,S,y,U,I,L,M,_){let v=y/L,T=U/M,b=y/2,C=U/2,P=I/2,F=L+1,O=M+1,q=0,V=0,ie=new N;for(let de=0;de<O;de++){let we=de*T-C;for(let $e=0;$e<F;$e++){let mt=$e*v-b;ie[x]=mt*w,ie[g]=we*S,ie[p]=P,l.push(ie.x,ie.y,ie.z),ie[x]=0,ie[g]=0,ie[p]=I>0?1:-1,h.push(ie.x,ie.y,ie.z),u.push($e/L),u.push(1-de/M),q+=1}}for(let de=0;de<M;de++)for(let we=0;we<L;we++){let $e=f+we+F*de,mt=f+we+F*(de+1),J=f+(we+1)+F*(de+1),ce=f+(we+1)+F*de;c.push($e,mt,ce),c.push(mt,J,ce),V+=6}o.addGroup(d,V,_),d+=V,f+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function pa(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone():Array.isArray(s)?e[t][i]=s.slice():e[t][i]=s}}return e}function wn(n){let e={};for(let t=0;t<n.length;t++){let i=pa(n[t]);for(let s in i)e[s]=i[s]}return e}function Dx(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function c0(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Nx={clone:pa,merge:wn},Ux=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ox=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,un=class extends Bn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ux,this.fragmentShader=Ox,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=pa(e.uniforms),this.uniformsGroups=Dx(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},Jc=class extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=Yi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ss=new N,jp=new re,Zp=new re,mn=class extends Jc{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fa*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ho*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(ho*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-e/Ss.z)}getViewSize(e,t){return this.getViewBounds(e,jp,Zp),t.subVectors(Zp,jp)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ho*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xr=-90,Yr=1,Fu=class extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Xr,Yr,e,t);s.layers=this.layers,this.add(s);let r=new mn(Xr,Yr,e,t);r.layers=this.layers,this.add(r);let a=new mn(Xr,Yr,e,t);a.layers=this.layers,this.add(a);let o=new mn(Xr,Yr,e,t);o.layers=this.layers,this.add(o);let c=new mn(Xr,Yr,e,t);c.layers=this.layers,this.add(c);let l=new mn(Xr,Yr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(let l of t)this.remove(l);if(e===Yi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===qc)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,s),e.render(t,r),e.setRenderTarget(i,1,s),e.render(t,a),e.setRenderTarget(i,2,s),e.render(t,o),e.setRenderTarget(i,3,s),e.render(t,c),e.setRenderTarget(i,4,s),e.render(t,l),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,s),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},Kc=class extends Qt{constructor(e,t,i,s,r,a,o,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:aa,super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zu=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Kc(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:jt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ar(5,5,5),r=new un({name:"CubemapFromEquirect",uniforms:pa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Cn,blending:ws});r.uniforms.tEquirect.value=t;let a=new Ct(s,r),o=t.minFilter;return t.minFilter===$n&&(t.minFilter=jt),new Fu(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,s){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Oh=new N,Fx=new N,zx=new Ke,qi=class{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Oh.subVectors(i,t).cross(Fx.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Oh),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(i,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||zx.getNormalMatrix(e),s=this.coplanarPoint(Oh).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ks=new zn,wc=new N,Mo=class{constructor(e=new qi,t=new qi,i=new qi,s=new qi,r=new qi,a=new qi){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Yi){let i=this.planes,s=e.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],f=s[7],d=s[8],m=s[9],x=s[10],g=s[11],p=s[12],w=s[13],S=s[14],y=s[15];if(i[0].setComponents(c-r,f-l,g-d,y-p).normalize(),i[1].setComponents(c+r,f+l,g+d,y+p).normalize(),i[2].setComponents(c+a,f+h,g+m,y+w).normalize(),i[3].setComponents(c-a,f-h,g-m,y-w).normalize(),i[4].setComponents(c-o,f-u,g-x,y-S).normalize(),t===Yi)i[5].setComponents(c+o,f+u,g+x,y+S).normalize();else if(t===qc)i[5].setComponents(o,u,x,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ks.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ks.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ks)}intersectsSprite(e){return Ks.center.set(0,0,0),Ks.radius=.7071067811865476,Ks.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ks)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(wc.x=s.normal.x>0?e.max.x:e.min.x,wc.y=s.normal.y>0?e.max.y:e.min.y,wc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(wc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function l0(){let n=null,e=!1,t=null,i=null;function s(r,a){t(r,a),i=n.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Bx(n){let e=new WeakMap;function t(o,c){let l=o.array,h=o.usage,u=l.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,l,h),o.onUploadCallback();let d;if(l instanceof Float32Array)d=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=n.SHORT;else if(l instanceof Uint32Array)d=n.UNSIGNED_INT;else if(l instanceof Int32Array)d=n.INT;else if(l instanceof Int8Array)d=n.BYTE;else if(l instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],x=u[d];x.start<=m.start+m.count+1?m.count=Math.max(m.count,x.start+x.count-m.start):(++f,u[f]=x)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let x=u[d];n.bufferSubData(l,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var Es=class n extends Zt{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=e/o,f=t/c,d=[],m=[],x=[],g=[];for(let p=0;p<h;p++){let w=p*f-a;for(let S=0;S<l;S++){let y=S*u-r;m.push(y,-w,0),x.push(0,0,1),g.push(S/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let w=0;w<o;w++){let S=w+l*p,y=w+l*(p+1),U=w+1+l*(p+1),I=w+1+l*p;d.push(S,y,I),d.push(y,U,I)}this.setIndex(d),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}},kx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vx=`#ifdef USE_ALPHAHASH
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
#endif`,Hx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Gx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xx=`#ifdef USE_AOMAP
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
#endif`,Yx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$x=`#ifdef USE_BATCHING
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
#endif`,jx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Zx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Kx=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qx=`#ifdef USE_IRIDESCENCE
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
#endif`,ev=`#ifdef USE_BUMPMAP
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
#endif`,tv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rv=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,av=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ov=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cv=`#if defined( USE_COLOR_ALPHA )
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
#endif`,lv=`#define PI 3.141592653589793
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
} // validated`,hv=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,uv=`vec3 transformedNormal = objectNormal;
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
#endif`,fv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gv="gl_FragColor = linearToOutputTexel( gl_FragColor );",xv=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vv=`#ifdef USE_ENVMAP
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
#endif`,yv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_v=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Sv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Av=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wv=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tv=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ev=`#ifdef USE_GRADIENTMAP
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
}`,Cv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Iv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pv=`uniform bool receiveShadow;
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
#endif`,Lv=`#ifdef USE_ENVMAP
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
#endif`,Dv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Nv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Uv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ov=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fv=`PhysicalMaterial material;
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
#endif`,zv=`struct PhysicalMaterial {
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
}`,Bv=`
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
#endif`,kv=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vv=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hv=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Gv=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wv=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yv=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$v=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jv=`#if defined( USE_POINTS_UV )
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
#endif`,Zv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Kv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qv=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,ey=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ty=`#ifdef USE_MORPHTARGETS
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
#endif`,ny=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ay=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,oy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cy=`#ifdef USE_NORMALMAP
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
#endif`,ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,uy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,dy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,py=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,my=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,xy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_y=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,My=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,by=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ay=`float getShadowMask() {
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
}`,wy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Ty=`#ifdef USE_SKINNING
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
#endif`,Ey=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cy=`#ifdef USE_SKINNING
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
#endif`,Ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Iy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Py=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ly=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dy=`#ifdef USE_TRANSMISSION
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
#endif`,Ny=`#ifdef USE_TRANSMISSION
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
#endif`,Uy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,By=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ky=`uniform sampler2D t2D;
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hy=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Gy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qy=`#include <common>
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
}`,Xy=`#if DEPTH_PACKING == 3200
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
}`,Yy=`#define DISTANCE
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
}`,$y=`#define DISTANCE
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
}`,jy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jy=`uniform float scale;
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
}`,Ky=`uniform vec3 diffuse;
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
}`,Qy=`#include <common>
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
}`,e_=`uniform vec3 diffuse;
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
}`,t_=`#define LAMBERT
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
}`,n_=`#define LAMBERT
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
}`,i_=`#define MATCAP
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
}`,s_=`#define MATCAP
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
}`,r_=`#define NORMAL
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
}`,a_=`#define NORMAL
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
}`,o_=`#define PHONG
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
}`,c_=`#define PHONG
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
}`,l_=`#define STANDARD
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
}`,h_=`#define STANDARD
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
}`,u_=`#define TOON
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
}`,f_=`#define TOON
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
}`,d_=`uniform float size;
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
}`,p_=`uniform vec3 diffuse;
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
}`,m_=`#include <common>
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
}`,g_=`uniform vec3 color;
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
}`,x_=`uniform float rotation;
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
}`,v_=`uniform vec3 diffuse;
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
}`,et={alphahash_fragment:kx,alphahash_pars_fragment:Vx,alphamap_fragment:Hx,alphamap_pars_fragment:Gx,alphatest_fragment:Wx,alphatest_pars_fragment:qx,aomap_fragment:Xx,aomap_pars_fragment:Yx,batching_pars_vertex:$x,batching_vertex:jx,begin_vertex:Zx,beginnormal_vertex:Jx,bsdfs:Kx,iridescence_fragment:Qx,bumpmap_pars_fragment:ev,clipping_planes_fragment:tv,clipping_planes_pars_fragment:nv,clipping_planes_pars_vertex:iv,clipping_planes_vertex:sv,color_fragment:rv,color_pars_fragment:av,color_pars_vertex:ov,color_vertex:cv,common:lv,cube_uv_reflection_fragment:hv,defaultnormal_vertex:uv,displacementmap_pars_vertex:fv,displacementmap_vertex:dv,emissivemap_fragment:pv,emissivemap_pars_fragment:mv,colorspace_fragment:gv,colorspace_pars_fragment:xv,envmap_fragment:vv,envmap_common_pars_fragment:yv,envmap_pars_fragment:_v,envmap_pars_vertex:Mv,envmap_physical_pars_fragment:Lv,envmap_vertex:bv,fog_vertex:Sv,fog_pars_vertex:Av,fog_fragment:wv,fog_pars_fragment:Tv,gradientmap_pars_fragment:Ev,lightmap_pars_fragment:Cv,lights_lambert_fragment:Rv,lights_lambert_pars_fragment:Iv,lights_pars_begin:Pv,lights_toon_fragment:Dv,lights_toon_pars_fragment:Nv,lights_phong_fragment:Uv,lights_phong_pars_fragment:Ov,lights_physical_fragment:Fv,lights_physical_pars_fragment:zv,lights_fragment_begin:Bv,lights_fragment_maps:kv,lights_fragment_end:Vv,logdepthbuf_fragment:Hv,logdepthbuf_pars_fragment:Gv,logdepthbuf_pars_vertex:Wv,logdepthbuf_vertex:qv,map_fragment:Xv,map_pars_fragment:Yv,map_particle_fragment:$v,map_particle_pars_fragment:jv,metalnessmap_fragment:Zv,metalnessmap_pars_fragment:Jv,morphinstance_vertex:Kv,morphcolor_vertex:Qv,morphnormal_vertex:ey,morphtarget_pars_vertex:ty,morphtarget_vertex:ny,normal_fragment_begin:iy,normal_fragment_maps:sy,normal_pars_fragment:ry,normal_pars_vertex:ay,normal_vertex:oy,normalmap_pars_fragment:cy,clearcoat_normal_fragment_begin:ly,clearcoat_normal_fragment_maps:hy,clearcoat_pars_fragment:uy,iridescence_pars_fragment:fy,opaque_fragment:dy,packing:py,premultiplied_alpha_fragment:my,project_vertex:gy,dithering_fragment:xy,dithering_pars_fragment:vy,roughnessmap_fragment:yy,roughnessmap_pars_fragment:_y,shadowmap_pars_fragment:My,shadowmap_pars_vertex:by,shadowmap_vertex:Sy,shadowmask_pars_fragment:Ay,skinbase_vertex:wy,skinning_pars_vertex:Ty,skinning_vertex:Ey,skinnormal_vertex:Cy,specularmap_fragment:Ry,specularmap_pars_fragment:Iy,tonemapping_fragment:Py,tonemapping_pars_fragment:Ly,transmission_fragment:Dy,transmission_pars_fragment:Ny,uv_pars_fragment:Uy,uv_pars_vertex:Oy,uv_vertex:Fy,worldpos_vertex:zy,background_vert:By,background_frag:ky,backgroundCube_vert:Vy,backgroundCube_frag:Hy,cube_vert:Gy,cube_frag:Wy,depth_vert:qy,depth_frag:Xy,distanceRGBA_vert:Yy,distanceRGBA_frag:$y,equirect_vert:jy,equirect_frag:Zy,linedashed_vert:Jy,linedashed_frag:Ky,meshbasic_vert:Qy,meshbasic_frag:e_,meshlambert_vert:t_,meshlambert_frag:n_,meshmatcap_vert:i_,meshmatcap_frag:s_,meshnormal_vert:r_,meshnormal_frag:a_,meshphong_vert:o_,meshphong_frag:c_,meshphysical_vert:l_,meshphysical_frag:h_,meshtoon_vert:u_,meshtoon_frag:f_,points_vert:d_,points_frag:p_,shadow_vert:m_,shadow_frag:g_,sprite_vert:x_,sprite_frag:v_},pe={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ke}},envmap:{envMap:{value:null},envMapRotation:{value:new Ke},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ke},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0},uvTransform:{value:new Ke}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ke},alphaMap:{value:null},alphaMapTransform:{value:new Ke},alphaTest:{value:0}}},bi={basic:{uniforms:wn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:et.meshbasic_vert,fragmentShader:et.meshbasic_frag},lambert:{uniforms:wn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new He(0)}}]),vertexShader:et.meshlambert_vert,fragmentShader:et.meshlambert_frag},phong:{uniforms:wn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:et.meshphong_vert,fragmentShader:et.meshphong_frag},standard:{uniforms:wn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag},toon:{uniforms:wn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new He(0)}}]),vertexShader:et.meshtoon_vert,fragmentShader:et.meshtoon_frag},matcap:{uniforms:wn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:et.meshmatcap_vert,fragmentShader:et.meshmatcap_frag},points:{uniforms:wn([pe.points,pe.fog]),vertexShader:et.points_vert,fragmentShader:et.points_frag},dashed:{uniforms:wn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:et.linedashed_vert,fragmentShader:et.linedashed_frag},depth:{uniforms:wn([pe.common,pe.displacementmap]),vertexShader:et.depth_vert,fragmentShader:et.depth_frag},normal:{uniforms:wn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:et.meshnormal_vert,fragmentShader:et.meshnormal_frag},sprite:{uniforms:wn([pe.sprite,pe.fog]),vertexShader:et.sprite_vert,fragmentShader:et.sprite_frag},background:{uniforms:{uvTransform:{value:new Ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:et.background_vert,fragmentShader:et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ke}},vertexShader:et.backgroundCube_vert,fragmentShader:et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:et.cube_vert,fragmentShader:et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:et.equirect_vert,fragmentShader:et.equirect_frag},distanceRGBA:{uniforms:wn([pe.common,pe.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:et.distanceRGBA_vert,fragmentShader:et.distanceRGBA_frag},shadow:{uniforms:wn([pe.lights,pe.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:et.shadow_vert,fragmentShader:et.shadow_frag}};bi.physical={uniforms:wn([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ke},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ke},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ke},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ke},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ke},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ke},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ke}}]),vertexShader:et.meshphysical_vert,fragmentShader:et.meshphysical_frag};var Tc={r:0,b:0,g:0},Qs=new Rn,y_=new ke;function __(n,e,t,i,s,r,a){let o=new He(0),c=r===!0?0:1,l,h,u=null,f=0,d=null;function m(w){let S=w.isScene===!0?w.background:null;return S&&S.isTexture&&(S=(w.backgroundBlurriness>0?t:e).get(S)),S}function x(w){let S=!1,y=m(w);y===null?p(o,c):y&&y.isColor&&(p(y,1),S=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(w,S){let y=m(S);y&&(y.isCubeTexture||y.mapping===Sl)?(h===void 0&&(h=new Ct(new ar(1,1,1),new un({name:"BackgroundCubeMaterial",uniforms:pa(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,I,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Qs.copy(S.backgroundRotation),Qs.x*=-1,Qs.y*=-1,Qs.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Qs.y*=-1,Qs.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(y_.makeRotationFromEuler(Qs)),h.material.toneMapped=at.getTransfer(y.colorSpace)!==Mt,(u!==y||f!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ct(new Es(2,2),new un({name:"BackgroundMaterial",uniforms:pa(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=at.getTransfer(y.colorSpace)!==Mt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,f=y.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function p(w,S){w.getRGB(Tc,c0(n)),i.buffers.color.setClear(Tc.r,Tc.g,Tc.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(w,S=1){o.set(w),c=S,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(w){c=w,p(o,c)},render:x,addToRenderList:g}}function M_(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null),r=s,a=!1;function o(v,T,b,C,P){let F=!1,O=u(C,b,T);r!==O&&(r=O,l(r.object)),F=d(v,C,b,P),F&&m(v,C,b,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(v,T,b,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function c(){return n.createVertexArray()}function l(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,T,b){let C=b.wireframe===!0,P=i[v.id];P===void 0&&(P={},i[v.id]=P);let F=P[T.id];F===void 0&&(F={},P[T.id]=F);let O=F[C];return O===void 0&&(O=f(c()),F[C]=O),O}function f(v){let T=[],b=[],C=[];for(let P=0;P<t;P++)T[P]=0,b[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:b,attributeDivisors:C,object:v,attributes:{},index:null}}function d(v,T,b,C){let P=r.attributes,F=T.attributes,O=0,q=b.getAttributes();for(let V in q)if(q[V].location>=0){let de=P[V],we=F[V];if(we===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(we=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(we=v.instanceColor)),de===void 0||de.attribute!==we||we&&de.data!==we.data)return!0;O++}return r.attributesNum!==O||r.index!==C}function m(v,T,b,C){let P={},F=T.attributes,O=0,q=b.getAttributes();for(let V in q)if(q[V].location>=0){let de=F[V];de===void 0&&(V==="instanceMatrix"&&v.instanceMatrix&&(de=v.instanceMatrix),V==="instanceColor"&&v.instanceColor&&(de=v.instanceColor));let we={};we.attribute=de,de&&de.data&&(we.data=de.data),P[V]=we,O++}r.attributes=P,r.attributesNum=O,r.index=C}function x(){let v=r.newAttributes;for(let T=0,b=v.length;T<b;T++)v[T]=0}function g(v){p(v,0)}function p(v,T){let b=r.newAttributes,C=r.enabledAttributes,P=r.attributeDivisors;b[v]=1,C[v]===0&&(n.enableVertexAttribArray(v),C[v]=1),P[v]!==T&&(n.vertexAttribDivisor(v,T),P[v]=T)}function w(){let v=r.newAttributes,T=r.enabledAttributes;for(let b=0,C=T.length;b<C;b++)T[b]!==v[b]&&(n.disableVertexAttribArray(b),T[b]=0)}function S(v,T,b,C,P,F,O){O===!0?n.vertexAttribIPointer(v,T,b,P,F):n.vertexAttribPointer(v,T,b,C,P,F)}function y(v,T,b,C){x();let P=C.attributes,F=b.getAttributes(),O=T.defaultAttributeValues;for(let q in F){let V=F[q];if(V.location>=0){let ie=P[q];if(ie===void 0&&(q==="instanceMatrix"&&v.instanceMatrix&&(ie=v.instanceMatrix),q==="instanceColor"&&v.instanceColor&&(ie=v.instanceColor)),ie!==void 0){let de=ie.normalized,we=ie.itemSize,$e=e.get(ie);if($e===void 0)continue;let mt=$e.buffer,J=$e.type,ce=$e.bytesPerElement,Ee=J===n.INT||J===n.UNSIGNED_INT||ie.gpuType===Sf;if(ie.isInterleavedBufferAttribute){let he=ie.data,Ne=he.stride,qe=ie.offset;if(he.isInstancedInterleavedBuffer){for(let Be=0;Be<V.locationSize;Be++)p(V.location+Be,he.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=he.meshPerAttribute*he.count)}else for(let Be=0;Be<V.locationSize;Be++)g(V.location+Be);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let Be=0;Be<V.locationSize;Be++)S(V.location+Be,we/V.locationSize,J,de,Ne*ce,(qe+we/V.locationSize*Be)*ce,Ee)}else{if(ie.isInstancedBufferAttribute){for(let he=0;he<V.locationSize;he++)p(V.location+he,ie.meshPerAttribute);v.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let he=0;he<V.locationSize;he++)g(V.location+he);n.bindBuffer(n.ARRAY_BUFFER,mt);for(let he=0;he<V.locationSize;he++)S(V.location+he,we/V.locationSize,J,de,we*ce,we/V.locationSize*he*ce,Ee)}}else if(O!==void 0){let de=O[q];if(de!==void 0)switch(de.length){case 2:n.vertexAttrib2fv(V.location,de);break;case 3:n.vertexAttrib3fv(V.location,de);break;case 4:n.vertexAttrib4fv(V.location,de);break;default:n.vertexAttrib1fv(V.location,de)}}}}w()}function U(){M();for(let v in i){let T=i[v];for(let b in T){let C=T[b];for(let P in C)h(C[P].object),delete C[P];delete T[b]}delete i[v]}}function I(v){if(i[v.id]===void 0)return;let T=i[v.id];for(let b in T){let C=T[b];for(let P in C)h(C[P].object),delete C[P];delete T[b]}delete i[v.id]}function L(v){for(let T in i){let b=i[T];if(b[v.id]===void 0)continue;let C=b[v.id];for(let P in C)h(C[P].object),delete C[P];delete b[v.id]}}function M(){_(),a=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:M,resetDefaultState:_,dispose:U,releaseStatesOfGeometry:I,releaseStatesOfProgram:L,initAttributes:x,enableAttribute:g,disableUnusedAttributes:w}}function b_(n,e,t){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,i,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)a(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(i,l,0,h,0,f,0,u);let m=0;for(let x=0;x<u;x++)m+=h[x]*f[x];t.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function S_(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(L){return!(L!==jn&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(L){let M=L===Uo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(L!==Zi&&i.convert(L)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&L!==gi&&!M)}function c(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=m>0,I=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:x,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:U,maxSamples:I}}function A_(n){let e=this,t=null,i=0,s=!1,r=!1,a=new qi,o=new Ke,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,x=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let w=r?0:i,S=w*4,y=p.clippingState||null;c.value=y,y=h(m,f,S,d);for(let U=0;U!==S;++U)y[U]=t[U];p.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=w}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(u,f,d,m){let x=u!==null?u.length:0,g=null;if(x!==0){if(g=c.value,m!==!0||g===null){let p=d+x*4,w=f.matrixWorldInverse;o.getNormalMatrix(w),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,y=d;S!==x;++S,y+=4)a.copy(u[S]).applyMatrix4(w,o),a.normal.toArray(g,y),g[y+3]=a.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,g}}function w_(n){let e=new WeakMap;function t(a,o){return o===ru?a.mapping=aa:o===au&&(a.mapping=oa),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ru||o===au)if(e.has(a)){let c=e.get(a).texture;return t(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new zu(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",s),t(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function r(){e=new WeakMap}return{get:i,dispose:r}}var Qi=class extends Jc{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qr=4,Jp=[.125,.215,.35,.446,.526,.582],sr=20,Fh=new Qi,Kp=new He,zh=null,Bh=0,kh=0,Vh=!1,tr=(1+Math.sqrt(5))/2,$r=1/tr,Qp=[new N(-tr,$r,0),new N(tr,$r,0),new N(-$r,0,tr),new N($r,0,tr),new N(0,tr,-$r),new N(0,tr,$r),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)],Qc=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,s=100){zh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,i,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=nm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zh,Bh,kh),this._renderer.xr.enabled=Vh,e.scissorTest=!1,Ec(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===aa||e.mapping===oa?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),kh=this._renderer.getActiveMipmapLevel(),Vh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:jt,minFilter:jt,generateMipmaps:!1,type:Uo,format:jn,colorSpace:fn,depthBuffer:!1},s=em(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=em(e,t,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=T_(r)),this._blurMaterial=E_(r,e,t)}return s}_compileMaterial(e){let t=new Ct(this._lodPlanes[0],e);this._renderer.compile(t,Fh)}_sceneToCubeUV(e,t,i,s){let o=new mn(90,1,t,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Kp),h.toneMapping=Ts,h.autoClear=!1;let d=new Ai({name:"PMREM.Background",side:Cn,depthWrite:!1,depthTest:!1}),m=new Ct(new ar,d),x=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,x=!0):(d.color.copy(Kp),x=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):w===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let S=this._cubeSize;Ec(s,w*S,p>2?S:0,S,S),h.setRenderTarget(s),x&&h.render(m,o),h.render(e,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let i=this._renderer,s=e.mapping===aa||e.mapping===oa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=nm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tm());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ct(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let c=this._cubeSize;Ec(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,Fh)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Qp[(s-r-1)%Qp.length];this._blur(e,r-1,r,a,o)}t.autoClear=i}_blur(e,t,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,s,"latitudinal",r),this._halfBlur(a,e,i,i,s,"longitudinal",r)}_halfBlur(e,t,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ct(this._lodPlanes[s],l),f=l.uniforms,d=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*sr-1),x=r/m,g=isFinite(r)?1+Math.floor(h*x):sr;g>sr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${sr}`);let p=[],w=0;for(let L=0;L<sr;++L){let M=L/x,_=Math.exp(-M*M/2);p.push(_),L===0?w+=_:L<g&&(w+=2*_)}for(let L=0;L<p.length;L++)p[L]=p[L]/w;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:S}=this;f.dTheta.value=m,f.mipInt.value=S-i;let y=this._sizeLods[s],U=3*y*(s>S-Qr?s-S+Qr:0),I=4*(this._cubeSize-y);Ec(t,U,I,3*y,2*y),c.setRenderTarget(t),c.render(u,Fh)}};function T_(n){let e=[],t=[],i=[],s=n,r=n-Qr+1+Jp.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);t.push(o);let c=1/o;a>n-Qr?c=Jp[a-n+Qr-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,x=3,g=2,p=1,w=new Float32Array(x*m*d),S=new Float32Array(g*m*d),y=new Float32Array(p*m*d);for(let I=0;I<d;I++){let L=I%3*2/3-1,M=I>2?0:-1,_=[L,M,0,L+2/3,M,0,L+2/3,M+1,0,L,M,0,L+2/3,M+1,0,L,M+1,0];w.set(_,x*m*I),S.set(f,g*m*I);let v=[I,I,I,I,I,I];y.set(v,p*m*I)}let U=new Zt;U.setAttribute("position",new At(w,x)),U.setAttribute("uv",new At(S,g)),U.setAttribute("faceIndex",new At(y,p)),e.push(U),s>Qr&&s--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function em(n,e,t){let i=new Jn(n,e,t);return i.texture.mapping=Sl,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ec(n,e,t,i,s){n.viewport.set(e,t,i,s),n.scissor.set(e,t,i,s)}function E_(n,e,t){let i=new Float32Array(sr),s=new N(0,1,0);return new un({name:"SphericalGaussianBlur",defines:{n:sr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lf(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function tm(){return new un({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lf(),fragmentShader:`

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
		`,blending:ws,depthTest:!1,depthWrite:!1})}function nm(){return new un({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ws,depthTest:!1,depthWrite:!1})}function Lf(){return`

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
	`}function C_(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===ru||c===au,h=c===aa||c===oa;if(l||h){let u=e.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return t===null&&(t=new Qc(n)),u=l?t.fromEquirectangular(o,u):t.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return l&&d&&d.height>0||h&&d&&s(d)?(t===null&&(t=new Qc(n)),u=l?t.fromEquirectangular(o):t.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,e.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function R_(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&oo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function I_(n,e,t,i){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let x=f.morphAttributes[m];for(let g=0,p=x.length;g<p;g++)e.remove(x[g])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(e.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)e.update(f[m],n.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let x=d[m];for(let g=0,p=x.length;g<p;g++)e.update(x[g],n.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,x=0;if(d!==null){let w=d.array;x=d.version;for(let S=0,y=w.length;S<y;S+=3){let U=w[S+0],I=w[S+1],L=w[S+2];f.push(U,I,I,L,L,U)}}else if(m!==void 0){let w=m.array;x=m.version;for(let S=0,y=w.length/3-1;S<y;S+=3){let U=S+0,I=S+1,L=S+2;f.push(U,I,I,L,L,U)}}else return;let g=new(a0(f)?Zc:jc)(f,1);g.version=x;let p=r.get(u);p&&e.remove(p),r.set(u,g)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function P_(n,e,t){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function c(f,d){n.drawElements(i,d,r,f*a),t.update(d,i,1)}function l(f,d,m){m!==0&&(n.drawElementsInstanced(i,d,r,f*a,m),t.update(d,i,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,i,1)}function u(f,d,m,x){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/a,d[p],x[p]);else{g.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,x,0,m);let p=0;for(let w=0;w<m;w++)p+=d[w]*x[w];t.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function L_(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function D_(n,e,t){let i=new WeakMap,s=new it;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==u){let _=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",_)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],S=0;d===!0&&(S=1),m===!0&&(S=2),x===!0&&(S=3);let y=o.attributes.position.count*S,U=1;y>e.maxTextureSize&&(U=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let I=new Float32Array(y*U*4*u),L=new Yc(I,y,U,u);L.type=gi,L.needsUpdate=!0;let M=S*4;for(let v=0;v<u;v++){let T=g[v],b=p[v],C=w[v],P=y*U*4*v;for(let F=0;F<T.count;F++){let O=F*M;d===!0&&(s.fromBufferAttribute(T,F),I[P+O+0]=s.x,I[P+O+1]=s.y,I[P+O+2]=s.z,I[P+O+3]=0),m===!0&&(s.fromBufferAttribute(b,F),I[P+O+4]=s.x,I[P+O+5]=s.y,I[P+O+6]=s.z,I[P+O+7]=0),x===!0&&(s.fromBufferAttribute(C,F),I[P+O+8]=s.x,I[P+O+9]=s.y,I[P+O+10]=s.z,I[P+O+11]=C.itemSize===4?s.w:1)}}f={count:u,texture:L,size:new re(y,U)},i.set(o,f),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let d=0;for(let x=0;x<l.length;x++)d+=l[x];let m=o.morphTargetsRelative?1:1-d;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function N_(n,e,t,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=e.get(c,h);if(s.get(u)!==l&&(e.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var ma=class extends Qt{constructor(e,t,i,s,r,a,o,c,l,h=na){if(h!==na&&h!==la)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===na&&(i=Ji),i===void 0&&h===la&&(i=ca),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Pt,this.minFilter=c!==void 0?c:Pt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},h0=new Qt,im=new ma(1,1),u0=new Yc,f0=new Ou,d0=new Kc,sm=[],rm=[],am=new Float32Array(16),om=new Float32Array(9),cm=new Float32Array(4);function Ma(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=sm[s];if(r===void 0&&(r=new Float32Array(s),sm[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function en(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function tn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Tl(n,e){let t=rm[e];t===void 0&&(t=new Int32Array(e),rm[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function U_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function O_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2fv(this.addr,e),tn(t,e)}}function F_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;n.uniform3fv(this.addr,e),tn(t,e)}}function z_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4fv(this.addr,e),tn(t,e)}}function B_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;cm.set(i),n.uniformMatrix2fv(this.addr,!1,cm),tn(t,i)}}function k_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;om.set(i),n.uniformMatrix3fv(this.addr,!1,om),tn(t,i)}}function V_(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(en(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,i))return;am.set(i),n.uniformMatrix4fv(this.addr,!1,am),tn(t,i)}}function H_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function G_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2iv(this.addr,e),tn(t,e)}}function W_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3iv(this.addr,e),tn(t,e)}}function q_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4iv(this.addr,e),tn(t,e)}}function X_(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Y_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;n.uniform2uiv(this.addr,e),tn(t,e)}}function $_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;n.uniform3uiv(this.addr,e),tn(t,e)}}function j_(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;n.uniform4uiv(this.addr,e),tn(t,e)}}function Z_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(im.compareFunction=i0,r=im):r=h0,t.setTexture2D(e||r,s)}function J_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||f0,s)}function K_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTextureCube(e||d0,s)}function Q_(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||u0,s)}function eM(n){switch(n){case 5126:return U_;case 35664:return O_;case 35665:return F_;case 35666:return z_;case 35674:return B_;case 35675:return k_;case 35676:return V_;case 5124:case 35670:return H_;case 35667:case 35671:return G_;case 35668:case 35672:return W_;case 35669:case 35673:return q_;case 5125:return X_;case 36294:return Y_;case 36295:return $_;case 36296:return j_;case 35678:case 36198:case 36298:case 36306:case 35682:return Z_;case 35679:case 36299:case 36307:return J_;case 35680:case 36300:case 36308:case 36293:return K_;case 36289:case 36303:case 36311:case 36292:return Q_}}function tM(n,e){n.uniform1fv(this.addr,e)}function nM(n,e){let t=Ma(e,this.size,2);n.uniform2fv(this.addr,t)}function iM(n,e){let t=Ma(e,this.size,3);n.uniform3fv(this.addr,t)}function sM(n,e){let t=Ma(e,this.size,4);n.uniform4fv(this.addr,t)}function rM(n,e){let t=Ma(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function aM(n,e){let t=Ma(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function oM(n,e){let t=Ma(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function cM(n,e){n.uniform1iv(this.addr,e)}function lM(n,e){n.uniform2iv(this.addr,e)}function hM(n,e){n.uniform3iv(this.addr,e)}function uM(n,e){n.uniform4iv(this.addr,e)}function fM(n,e){n.uniform1uiv(this.addr,e)}function dM(n,e){n.uniform2uiv(this.addr,e)}function pM(n,e){n.uniform3uiv(this.addr,e)}function mM(n,e){n.uniform4uiv(this.addr,e)}function gM(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)t.setTexture2D(e[a]||h0,r[a])}function xM(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||f0,r[a])}function vM(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)t.setTextureCube(e[a]||d0,r[a])}function yM(n,e,t){let i=this.cache,s=e.length,r=Tl(t,s);en(i,r)||(n.uniform1iv(this.addr,r),tn(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||u0,r[a])}function _M(n){switch(n){case 5126:return tM;case 35664:return nM;case 35665:return iM;case 35666:return sM;case 35674:return rM;case 35675:return aM;case 35676:return oM;case 5124:case 35670:return cM;case 35667:case 35671:return lM;case 35668:case 35672:return hM;case 35669:case 35673:return uM;case 5125:return fM;case 36294:return dM;case 36295:return pM;case 36296:return mM;case 35678:case 36198:case 36298:case 36306:case 35682:return gM;case 35679:case 36299:case 36307:return xM;case 35680:case 36300:case 36308:case 36293:return vM;case 36289:case 36303:case 36311:case 36292:return yM}}var Bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=eM(t.type)}},ku=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=_M(t.type)}},Vu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},Hh=/(\w+)(\])?(\[|\.)?/g;function lm(n,e){n.seq.push(e),n.map[e.id]=e}function MM(n,e,t){let i=n.name,s=i.length;for(Hh.lastIndex=0;;){let r=Hh.exec(i),a=Hh.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){lm(t,l===void 0?new Bu(o,n,e):new ku(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Vu(o),lm(t,u)),t=u}}}var sa=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=e.getActiveUniform(t,s),a=e.getUniformLocation(t,r.name);MM(r,a,this)}}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function hm(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var bM=37297,SM=0;function AM(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var um=new Ke;function wM(n){at._getMatrix(um,at.workingColorSpace,n);let e=`mat3( ${um.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case wl:return[e,"LinearTransferOETF"];case Mt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function fm(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=n.getShaderInfoLog(e).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+AM(n.getShaderSource(e),a)}else return s}function TM(n,e){let t=wM(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function EM(n,e){let t;switch(e){case D1:t="Linear";break;case N1:t="Reinhard";break;case U1:t="Cineon";break;case O1:t="ACESFilmic";break;case z1:t="AgX";break;case B1:t="Neutral";break;case F1:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cc=new N;function CM(){at.getLuminanceCoefficients(Cc);let n=Cc.x.toFixed(4),e=Cc.y.toFixed(4),t=Cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function RM(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(co).join(`
`)}function IM(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function PM(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function co(n){return n!==""}function dm(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pm(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var LM=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hu(n){return n.replace(LM,NM)}var DM=new Map;function NM(n,e){let t=et[e];if(t===void 0){let i=DM.get(e);if(i!==void 0)t=et[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Hu(t)}var UM=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mm(n){return n.replace(UM,OM)}function OM(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function gm(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function FM(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Gm?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===p1?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function zM(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case aa:case oa:e="ENVMAP_TYPE_CUBE";break;case Sl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function BM(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===oa&&(e="ENVMAP_MODE_REFRACTION"),e}function kM(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Wm:e="ENVMAP_BLENDING_MULTIPLY";break;case P1:e="ENVMAP_BLENDING_MIX";break;case L1:e="ENVMAP_BLENDING_ADD";break}return e}function VM(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function HM(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,c=FM(t),l=zM(t),h=BM(t),u=kM(t),f=VM(t),d=RM(t),m=IM(r),x=s.createProgram(),g,p,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(co).join(`
`),p.length>0&&(p+=`
`)):(g=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(co).join(`
`),p=[gm(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ts?"#define TONE_MAPPING":"",t.toneMapping!==Ts?et.tonemapping_pars_fragment:"",t.toneMapping!==Ts?EM("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",et.colorspace_pars_fragment,TM("linearToOutputTexel",t.outputColorSpace),CM(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(co).join(`
`)),a=Hu(a),a=dm(a,t),a=pm(a,t),o=Hu(o),o=dm(o,t),o=pm(o,t),a=mm(a),o=mm(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===rr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===rr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let S=w+g+a,y=w+p+o,U=hm(s,s.VERTEX_SHADER,S),I=hm(s,s.FRAGMENT_SHADER,y);s.attachShader(x,U),s.attachShader(x,I),t.index0AttributeName!==void 0?s.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function L(T){if(n.debug.checkShaderErrors){let b=s.getProgramInfoLog(x).trim(),C=s.getShaderInfoLog(U).trim(),P=s.getShaderInfoLog(I).trim(),F=!0,O=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,U,I);else{let q=fm(s,U,"vertex"),V=fm(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+b+`
`+q+`
`+V)}else b!==""?console.warn("THREE.WebGLProgram: Program Info Log:",b):(C===""||P==="")&&(O=!1);O&&(T.diagnostics={runnable:F,programLog:b,vertexShader:{log:C,prefix:g},fragmentShader:{log:P,prefix:p}})}s.deleteShader(U),s.deleteShader(I),M=new sa(s,x),_=PM(s,x)}let M;this.getUniforms=function(){return M===void 0&&L(this),M};let _;this.getAttributes=function(){return _===void 0&&L(this),_};let v=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(x,bM)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=SM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=U,this.fragmentShader=I,this}var GM=0,Gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wu(e),t.set(e,i)),i}},Wu=class{constructor(e){this.id=GM++,this.code=e,this.usedTimes=0}};function WM(n,e,t,i,s,r,a){let o=new $c,c=new Gu,l=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,v,T,b,C){let P=b.fog,F=C.geometry,O=_.isMeshStandardMaterial?b.environment:null,q=(_.isMeshStandardMaterial?t:e).get(_.envMap||O),V=q&&q.mapping===Sl?q.image.height:null,ie=m[_.type];_.precision!==null&&(d=s.getMaxPrecision(_.precision),d!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",d,"instead."));let de=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,we=de!==void 0?de.length:0,$e=0;F.morphAttributes.position!==void 0&&($e=1),F.morphAttributes.normal!==void 0&&($e=2),F.morphAttributes.color!==void 0&&($e=3);let mt,J,ce,Ee;if(ie){let yt=bi[ie];mt=yt.vertexShader,J=yt.fragmentShader}else mt=_.vertexShader,J=_.fragmentShader,c.update(_),ce=c.getVertexShaderID(_),Ee=c.getFragmentShaderID(_);let he=n.getRenderTarget(),Ne=n.state.buffers.depth.getReversed(),qe=C.isInstancedMesh===!0,Be=C.isBatchedMesh===!0,lt=!!_.map,ee=!!_.matcap,oe=!!q,D=!!_.aoMap,Le=!!_.lightMap,se=!!_.bumpMap,be=!!_.normalMap,fe=!!_.displacementMap,Oe=!!_.emissiveMap,_e=!!_.metalnessMap,R=!!_.roughnessMap,A=_.anisotropy>0,H=_.clearcoat>0,j=_.dispersion>0,ne=_.iridescence>0,Z=_.sheen>0,Ce=_.transmission>0,me=A&&!!_.anisotropyMap,Me=H&&!!_.clearcoatMap,rt=H&&!!_.clearcoatNormalMap,ae=H&&!!_.clearcoatRoughnessMap,Se=ne&&!!_.iridescenceMap,Fe=ne&&!!_.iridescenceThicknessMap,We=Z&&!!_.sheenColorMap,Ae=Z&&!!_.sheenRoughnessMap,ct=!!_.specularMap,Qe=!!_.specularColorMap,Tt=!!_.specularIntensityMap,z=Ce&&!!_.transmissionMap,ge=Ce&&!!_.thicknessMap,$=!!_.gradientMap,K=!!_.alphaMap,ye=_.alphaTest>0,xe=!!_.alphaHash,Ze=!!_.extensions,Vt=Ts;_.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Vt=n.toneMapping);let vn={shaderID:ie,shaderType:_.type,shaderName:_.name,vertexShader:mt,fragmentShader:J,defines:_.defines,customVertexShaderID:ce,customFragmentShaderID:Ee,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:d,batching:Be,batchingColor:Be&&C._colorsTexture!==null,instancing:qe,instancingColor:qe&&C.instanceColor!==null,instancingMorph:qe&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:he===null?n.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:fn,alphaToCoverage:!!_.alphaToCoverage,map:lt,matcap:ee,envMap:oe,envMapMode:oe&&q.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:Le,bumpMap:se,normalMap:be,displacementMap:f&&fe,emissiveMap:Oe,normalMapObjectSpace:be&&_.normalMapType===Y1,normalMapTangentSpace:be&&_.normalMapType===n0,metalnessMap:_e,roughnessMap:R,anisotropy:A,anisotropyMap:me,clearcoat:H,clearcoatMap:Me,clearcoatNormalMap:rt,clearcoatRoughnessMap:ae,dispersion:j,iridescence:ne,iridescenceMap:Se,iridescenceThicknessMap:Fe,sheen:Z,sheenColorMap:We,sheenRoughnessMap:Ae,specularMap:ct,specularColorMap:Qe,specularIntensityMap:Tt,transmission:Ce,transmissionMap:z,thicknessMap:ge,gradientMap:$,opaque:_.transparent===!1&&_.blending===ta&&_.alphaToCoverage===!1,alphaMap:K,alphaTest:ye,alphaHash:xe,combine:_.combine,mapUv:lt&&x(_.map.channel),aoMapUv:D&&x(_.aoMap.channel),lightMapUv:Le&&x(_.lightMap.channel),bumpMapUv:se&&x(_.bumpMap.channel),normalMapUv:be&&x(_.normalMap.channel),displacementMapUv:fe&&x(_.displacementMap.channel),emissiveMapUv:Oe&&x(_.emissiveMap.channel),metalnessMapUv:_e&&x(_.metalnessMap.channel),roughnessMapUv:R&&x(_.roughnessMap.channel),anisotropyMapUv:me&&x(_.anisotropyMap.channel),clearcoatMapUv:Me&&x(_.clearcoatMap.channel),clearcoatNormalMapUv:rt&&x(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ae&&x(_.clearcoatRoughnessMap.channel),iridescenceMapUv:Se&&x(_.iridescenceMap.channel),iridescenceThicknessMapUv:Fe&&x(_.iridescenceThicknessMap.channel),sheenColorMapUv:We&&x(_.sheenColorMap.channel),sheenRoughnessMapUv:Ae&&x(_.sheenRoughnessMap.channel),specularMapUv:ct&&x(_.specularMap.channel),specularColorMapUv:Qe&&x(_.specularColorMap.channel),specularIntensityMapUv:Tt&&x(_.specularIntensityMap.channel),transmissionMapUv:z&&x(_.transmissionMap.channel),thicknessMapUv:ge&&x(_.thicknessMap.channel),alphaMapUv:K&&x(_.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(be||A),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!F.attributes.uv&&(lt||K),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ne,skinning:C.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:$e,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:Vt,decodeVideoTexture:lt&&_.map.isVideoTexture===!0&&at.getTransfer(_.map.colorSpace)===Mt,decodeVideoTextureEmissive:Oe&&_.emissiveMap.isVideoTexture===!0&&at.getTransfer(_.emissiveMap.colorSpace)===Mt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===pi,flipSided:_.side===Cn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Ze&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&_.extensions.multiDraw===!0||Be)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return vn.vertexUv1s=l.has(1),vn.vertexUv2s=l.has(2),vn.vertexUv3s=l.has(3),l.clear(),vn}function p(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let T in _.defines)v.push(T),v.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(w(v,_),S(v,_),v.push(n.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function w(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function S(_,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),_.push(o.mask)}function y(_){let v=m[_.type],T;if(v){let b=bi[v];T=Nx.clone(b.uniforms)}else T=_.uniforms;return T}function U(_,v){let T;for(let b=0,C=h.length;b<C;b++){let P=h[b];if(P.cacheKey===v){T=P,++T.usedTimes;break}}return T===void 0&&(T=new HM(n,v,_,r),h.push(T)),T}function I(_){if(--_.usedTimes===0){let v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function L(_){c.remove(_)}function M(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:y,acquireProgram:U,releaseProgram:I,releaseShaderCache:L,programs:h,dispose:M}}function qM(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function XM(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function xm(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function vm(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u,f,d,m,x,g){let p=n[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:x,group:g},n[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=x,p.group=g),e++,p}function o(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):t.push(p)}function c(u,f,d,m,x,g){let p=a(u,f,d,m,x,g);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||XM),i.length>1&&i.sort(f||xm),s.length>1&&s.sort(f||xm)}function h(){for(let u=e,f=n.length;u<f;u++){let d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function YM(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new vm,n.set(i,[a])):s>=r.length?(a=new vm,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function $M(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new He};break;case"SpotLight":t={position:new N,direction:new N,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function jM(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var ZM=0;function JM(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function KM(n){let e=new $M,t=jM(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);let s=new N,r=new ke,a=new ke;function o(l){let h=0,u=0,f=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let d=0,m=0,x=0,g=0,p=0,w=0,S=0,y=0,U=0,I=0,L=0;l.sort(JM);for(let _=0,v=l.length;_<v;_++){let T=l[_],b=T.color,C=T.intensity,P=T.distance,F=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=b.r*C,u+=b.g*C,f+=b.b*C;else if(T.isLightProbe){for(let O=0;O<9;O++)i.probe[O].addScaledVector(T.sh.coefficients[O],C);L++}else if(T.isDirectionalLight){let O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let q=T.shadow,V=t.get(T);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,i.directionalShadow[d]=V,i.directionalShadowMap[d]=F,i.directionalShadowMatrix[d]=T.shadow.matrix,w++}i.directional[d]=O,d++}else if(T.isSpotLight){let O=e.get(T);O.position.setFromMatrixPosition(T.matrixWorld),O.color.copy(b).multiplyScalar(C),O.distance=P,O.coneCos=Math.cos(T.angle),O.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),O.decay=T.decay,i.spot[x]=O;let q=T.shadow;if(T.map&&(i.spotLightMap[U]=T.map,U++,q.updateMatrices(T),T.castShadow&&I++),i.spotLightMatrix[x]=q.matrix,T.castShadow){let V=t.get(T);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,i.spotShadow[x]=V,i.spotShadowMap[x]=F,y++}x++}else if(T.isRectAreaLight){let O=e.get(T);O.color.copy(b).multiplyScalar(C),O.halfWidth.set(T.width*.5,0,0),O.halfHeight.set(0,T.height*.5,0),i.rectArea[g]=O,g++}else if(T.isPointLight){let O=e.get(T);if(O.color.copy(T.color).multiplyScalar(T.intensity),O.distance=T.distance,O.decay=T.decay,T.castShadow){let q=T.shadow,V=t.get(T);V.shadowIntensity=q.intensity,V.shadowBias=q.bias,V.shadowNormalBias=q.normalBias,V.shadowRadius=q.radius,V.shadowMapSize=q.mapSize,V.shadowCameraNear=q.camera.near,V.shadowCameraFar=q.camera.far,i.pointShadow[m]=V,i.pointShadowMap[m]=F,i.pointShadowMatrix[m]=T.shadow.matrix,S++}i.point[m]=O,m++}else if(T.isHemisphereLight){let O=e.get(T);O.skyColor.copy(T.color).multiplyScalar(C),O.groundColor.copy(T.groundColor).multiplyScalar(C),i.hemi[p]=O,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;let M=i.hash;(M.directionalLength!==d||M.pointLength!==m||M.spotLength!==x||M.rectAreaLength!==g||M.hemiLength!==p||M.numDirectionalShadows!==w||M.numPointShadows!==S||M.numSpotShadows!==y||M.numSpotMaps!==U||M.numLightProbes!==L)&&(i.directional.length=d,i.spot.length=x,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=w,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+U-I,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=L,M.directionalLength=d,M.pointLength=m,M.spotLength=x,M.rectAreaLength=g,M.hemiLength=p,M.numDirectionalShadows=w,M.numPointShadows=S,M.numSpotShadows=y,M.numSpotMaps=U,M.numLightProbes=L,i.version=ZM++)}function c(l,h){let u=0,f=0,d=0,m=0,x=0,g=h.matrixWorldInverse;for(let p=0,w=l.length;p<w;p++){let S=l[p];if(S.isDirectionalLight){let y=i.directional[u];y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),u++}else if(S.isSpotLight){let y=i.spot[d];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),d++}else if(S.isRectAreaLight){let y=i.rectArea[m];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),a.identity(),r.copy(S.matrixWorld),r.premultiply(g),a.extractRotation(r),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),m++}else if(S.isPointLight){let y=i.point[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(g),f++}else if(S.isHemisphereLight){let y=i.hemi[x];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(g),x++}}}return{setup:o,setupView:c,state:i}}function ym(n){let e=new KM(n),t=[],i=[];function s(h){l.camera=h,t.length=0,i.length=0}function r(h){t.push(h)}function a(h){i.push(h)}function o(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function QM(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ym(n),e.set(s,[o])):r>=a.length?(o=new ym(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var qu=class extends Bn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=q1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xu=class extends Bn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},e2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,t2=`uniform sampler2D shadow_pass;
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
}`;function n2(n,e,t){let i=new Mo,s=new re,r=new re,a=new it,o=new qu({depthPacking:X1}),c=new Xu,l={},h=t.maxTextureSize,u={[Si]:Cn,[Cn]:Si,[pi]:pi},f=new un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:e2,fragmentShader:t2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new Zt;m.setAttribute("position",new At(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ct(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gm;let p=this.type;this.render=function(I,L,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||I.length===0)return;let _=n.getRenderTarget(),v=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),b=n.state;b.setBlending(ws),b.buffers.color.setClear(1,1,1,1),b.buffers.depth.setTest(!0),b.setScissorTest(!1);let C=p!==Wi&&this.type===Wi,P=p===Wi&&this.type!==Wi;for(let F=0,O=I.length;F<O;F++){let q=I[F],V=q.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let ie=V.getFrameExtents();if(s.multiply(ie),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,V.mapSize.y=r.y)),V.map===null||C===!0||P===!0){let we=this.type!==Wi?{minFilter:Pt,magFilter:Pt}:{};V.map!==null&&V.map.dispose(),V.map=new Jn(s.x,s.y,we),V.map.texture.name=q.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let de=V.getViewportCount();for(let we=0;we<de;we++){let $e=V.getViewport(we);a.set(r.x*$e.x,r.y*$e.y,r.x*$e.z,r.y*$e.w),b.viewport(a),V.updateMatrices(q,we),i=V.getFrustum(),y(L,M,V.camera,q,this.type)}V.isPointLightShadow!==!0&&this.type===Wi&&w(V,M),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(_,v,T)};function w(I,L){let M=e.update(x);f.defines.VSM_SAMPLES!==I.blurSamples&&(f.defines.VSM_SAMPLES=I.blurSamples,d.defines.VSM_SAMPLES=I.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new Jn(s.x,s.y)),f.uniforms.shadow_pass.value=I.map.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(L,null,M,f,x,null),d.uniforms.shadow_pass.value=I.mapPass.texture,d.uniforms.resolution.value=I.mapSize,d.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(L,null,M,d,x,null)}function S(I,L,M,_){let v=null,T=M.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(T!==void 0)v=T;else if(v=M.isPointLight===!0?c:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let b=v.uuid,C=L.uuid,P=l[b];P===void 0&&(P={},l[b]=P);let F=P[C];F===void 0&&(F=v.clone(),P[C]=F,L.addEventListener("dispose",U)),v=F}if(v.visible=L.visible,v.wireframe=L.wireframe,_===Wi?v.side=L.shadowSide!==null?L.shadowSide:L.side:v.side=L.shadowSide!==null?L.shadowSide:u[L.side],v.alphaMap=L.alphaMap,v.alphaTest=L.alphaTest,v.map=L.map,v.clipShadows=L.clipShadows,v.clippingPlanes=L.clippingPlanes,v.clipIntersection=L.clipIntersection,v.displacementMap=L.displacementMap,v.displacementScale=L.displacementScale,v.displacementBias=L.displacementBias,v.wireframeLinewidth=L.wireframeLinewidth,v.linewidth=L.linewidth,M.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let b=n.properties.get(v);b.light=M}return v}function y(I,L,M,_,v){if(I.visible===!1)return;if(I.layers.test(L.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&v===Wi)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,I.matrixWorld);let C=e.update(I),P=I.material;if(Array.isArray(P)){let F=C.groups;for(let O=0,q=F.length;O<q;O++){let V=F[O],ie=P[V.materialIndex];if(ie&&ie.visible){let de=S(I,ie,_,v);I.onBeforeShadow(n,I,L,M,C,de,V),n.renderBufferDirect(M,null,C,de,I,V),I.onAfterShadow(n,I,L,M,C,de,V)}}}else if(P.visible){let F=S(I,P,_,v);I.onBeforeShadow(n,I,L,M,C,F,null),n.renderBufferDirect(M,null,C,F,I,null),I.onAfterShadow(n,I,L,M,C,F,null)}}let b=I.children;for(let C=0,P=b.length;C<P;C++)y(b[C],L,M,_,v)}function U(I){I.target.removeEventListener("dispose",U);for(let M in l){let _=l[M],v=I.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var i2={[Kh]:Qh,[eu]:iu,[tu]:su,[ra]:nu,[Qh]:Kh,[iu]:eu,[su]:tu,[nu]:ra};function s2(n,e){function t(){let z=!1,ge=new it,$=null,K=new it(0,0,0,0);return{setMask:function(ye){$!==ye&&!z&&(n.colorMask(ye,ye,ye,ye),$=ye)},setLocked:function(ye){z=ye},setClear:function(ye,xe,Ze,Vt,vn){vn===!0&&(ye*=Vt,xe*=Vt,Ze*=Vt),ge.set(ye,xe,Ze,Vt),K.equals(ge)===!1&&(n.clearColor(ye,xe,Ze,Vt),K.copy(ge))},reset:function(){z=!1,$=null,K.set(-1,0,0,0)}}}function i(){let z=!1,ge=!1,$=null,K=null,ye=null;return{setReversed:function(xe){if(ge!==xe){let Ze=e.get("EXT_clip_control");ge?Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.ZERO_TO_ONE_EXT):Ze.clipControlEXT(Ze.LOWER_LEFT_EXT,Ze.NEGATIVE_ONE_TO_ONE_EXT);let Vt=ye;ye=null,this.setClear(Vt)}ge=xe},getReversed:function(){return ge},setTest:function(xe){xe?he(n.DEPTH_TEST):Ne(n.DEPTH_TEST)},setMask:function(xe){$!==xe&&!z&&(n.depthMask(xe),$=xe)},setFunc:function(xe){if(ge&&(xe=i2[xe]),K!==xe){switch(xe){case Kh:n.depthFunc(n.NEVER);break;case Qh:n.depthFunc(n.ALWAYS);break;case eu:n.depthFunc(n.LESS);break;case ra:n.depthFunc(n.LEQUAL);break;case tu:n.depthFunc(n.EQUAL);break;case nu:n.depthFunc(n.GEQUAL);break;case iu:n.depthFunc(n.GREATER);break;case su:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}K=xe}},setLocked:function(xe){z=xe},setClear:function(xe){ye!==xe&&(ge&&(xe=1-xe),n.clearDepth(xe),ye=xe)},reset:function(){z=!1,$=null,K=null,ye=null,ge=!1}}}function s(){let z=!1,ge=null,$=null,K=null,ye=null,xe=null,Ze=null,Vt=null,vn=null;return{setTest:function(yt){z||(yt?he(n.STENCIL_TEST):Ne(n.STENCIL_TEST))},setMask:function(yt){ge!==yt&&!z&&(n.stencilMask(yt),ge=yt)},setFunc:function(yt,li,Oi){($!==yt||K!==li||ye!==Oi)&&(n.stencilFunc(yt,li,Oi),$=yt,K=li,ye=Oi)},setOp:function(yt,li,Oi){(xe!==yt||Ze!==li||Vt!==Oi)&&(n.stencilOp(yt,li,Oi),xe=yt,Ze=li,Vt=Oi)},setLocked:function(yt){z=yt},setClear:function(yt){vn!==yt&&(n.clearStencil(yt),vn=yt)},reset:function(){z=!1,ge=null,$=null,K=null,ye=null,xe=null,Ze=null,Vt=null,vn=null}}}let r=new t,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,w=null,S=null,y=null,U=null,I=null,L=new He(0,0,0),M=0,_=!1,v=null,T=null,b=null,C=null,P=null,F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,q=0,V=n.getParameter(n.VERSION);V.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(V)[1]),O=q>=1):V.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),O=q>=2);let ie=null,de={},we=n.getParameter(n.SCISSOR_BOX),$e=n.getParameter(n.VIEWPORT),mt=new it().fromArray(we),J=new it().fromArray($e);function ce(z,ge,$,K){let ye=new Uint8Array(4),xe=n.createTexture();n.bindTexture(z,xe),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ze=0;Ze<$;Ze++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(ge,0,n.RGBA,1,1,K,0,n.RGBA,n.UNSIGNED_BYTE,ye):n.texImage2D(ge+Ze,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ye);return xe}let Ee={};Ee[n.TEXTURE_2D]=ce(n.TEXTURE_2D,n.TEXTURE_2D,1),Ee[n.TEXTURE_CUBE_MAP]=ce(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[n.TEXTURE_2D_ARRAY]=ce(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ee[n.TEXTURE_3D]=ce(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),he(n.DEPTH_TEST),a.setFunc(ra),se(!1),be(Ap),he(n.CULL_FACE),D(ws);function he(z){h[z]!==!0&&(n.enable(z),h[z]=!0)}function Ne(z){h[z]!==!1&&(n.disable(z),h[z]=!1)}function qe(z,ge){return u[z]!==ge?(n.bindFramebuffer(z,ge),u[z]=ge,z===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ge),z===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ge),!0):!1}function Be(z,ge){let $=d,K=!1;if(z){$=f.get(ge),$===void 0&&($=[],f.set(ge,$));let ye=z.textures;if($.length!==ye.length||$[0]!==n.COLOR_ATTACHMENT0){for(let xe=0,Ze=ye.length;xe<Ze;xe++)$[xe]=n.COLOR_ATTACHMENT0+xe;$.length=ye.length,K=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,K=!0);K&&n.drawBuffers($)}function lt(z){return m!==z?(n.useProgram(z),m=z,!0):!1}let ee={[nr]:n.FUNC_ADD,[m1]:n.FUNC_SUBTRACT,[g1]:n.FUNC_REVERSE_SUBTRACT};ee[x1]=n.MIN,ee[v1]=n.MAX;let oe={[y1]:n.ZERO,[Mf]:n.ONE,[_1]:n.SRC_COLOR,[Jh]:n.SRC_ALPHA,[T1]:n.SRC_ALPHA_SATURATE,[A1]:n.DST_COLOR,[b1]:n.DST_ALPHA,[M1]:n.ONE_MINUS_SRC_COLOR,[xo]:n.ONE_MINUS_SRC_ALPHA,[w1]:n.ONE_MINUS_DST_COLOR,[S1]:n.ONE_MINUS_DST_ALPHA,[E1]:n.CONSTANT_COLOR,[C1]:n.ONE_MINUS_CONSTANT_COLOR,[R1]:n.CONSTANT_ALPHA,[I1]:n.ONE_MINUS_CONSTANT_ALPHA};function D(z,ge,$,K,ye,xe,Ze,Vt,vn,yt){if(z===ws){x===!0&&(Ne(n.BLEND),x=!1);return}if(x===!1&&(he(n.BLEND),x=!0),z!==_f){if(z!==g||yt!==_){if((p!==nr||y!==nr)&&(n.blendEquation(n.FUNC_ADD),p=nr,y=nr),yt)switch(z){case ta:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wp:n.blendFunc(n.ONE,n.ONE);break;case Tp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ep:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case ta:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wp:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Tp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ep:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}w=null,S=null,U=null,I=null,L.set(0,0,0),M=0,g=z,_=yt}return}ye=ye||ge,xe=xe||$,Ze=Ze||K,(ge!==p||ye!==y)&&(n.blendEquationSeparate(ee[ge],ee[ye]),p=ge,y=ye),($!==w||K!==S||xe!==U||Ze!==I)&&(n.blendFuncSeparate(oe[$],oe[K],oe[xe],oe[Ze]),w=$,S=K,U=xe,I=Ze),(Vt.equals(L)===!1||vn!==M)&&(n.blendColor(Vt.r,Vt.g,Vt.b,vn),L.copy(Vt),M=vn),g=z,_=!1}function Le(z,ge){z.side===pi?Ne(n.CULL_FACE):he(n.CULL_FACE);let $=z.side===Cn;ge&&($=!$),se($),z.blending===ta&&z.transparent===!1?D(ws):D(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),a.setFunc(z.depthFunc),a.setTest(z.depthTest),a.setMask(z.depthWrite),r.setMask(z.colorWrite);let K=z.stencilWrite;o.setTest(K),K&&(o.setMask(z.stencilWriteMask),o.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),o.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),Oe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?he(n.SAMPLE_ALPHA_TO_COVERAGE):Ne(n.SAMPLE_ALPHA_TO_COVERAGE)}function se(z){v!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),v=z)}function be(z){z!==f1?(he(n.CULL_FACE),z!==T&&(z===Ap?n.cullFace(n.BACK):z===d1?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ne(n.CULL_FACE),T=z}function fe(z){z!==b&&(O&&n.lineWidth(z),b=z)}function Oe(z,ge,$){z?(he(n.POLYGON_OFFSET_FILL),(C!==ge||P!==$)&&(n.polygonOffset(ge,$),C=ge,P=$)):Ne(n.POLYGON_OFFSET_FILL)}function _e(z){z?he(n.SCISSOR_TEST):Ne(n.SCISSOR_TEST)}function R(z){z===void 0&&(z=n.TEXTURE0+F-1),ie!==z&&(n.activeTexture(z),ie=z)}function A(z,ge,$){$===void 0&&(ie===null?$=n.TEXTURE0+F-1:$=ie);let K=de[$];K===void 0&&(K={type:void 0,texture:void 0},de[$]=K),(K.type!==z||K.texture!==ge)&&(ie!==$&&(n.activeTexture($),ie=$),n.bindTexture(z,ge||Ee[z]),K.type=z,K.texture=ge)}function H(){let z=de[ie];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function j(){try{n.compressedTexImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ne(){try{n.compressedTexImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Z(){try{n.texSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ce(){try{n.texSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function rt(){try{n.texStorage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ae(){try{n.texStorage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Se(){try{n.texImage2D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Fe(){try{n.texImage3D.apply(n,arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function We(z){mt.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),mt.copy(z))}function Ae(z){J.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),J.copy(z))}function ct(z,ge){let $=l.get(ge);$===void 0&&($=new WeakMap,l.set(ge,$));let K=$.get(z);K===void 0&&(K=n.getUniformBlockIndex(ge,z.name),$.set(z,K))}function Qe(z,ge){let K=l.get(ge).get(z);c.get(ge)!==K&&(n.uniformBlockBinding(ge,K,z.__bindingPointIndex),c.set(ge,K))}function Tt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ie=null,de={},u={},f=new WeakMap,d=[],m=null,x=!1,g=null,p=null,w=null,S=null,y=null,U=null,I=null,L=new He(0,0,0),M=0,_=!1,v=null,T=null,b=null,C=null,P=null,mt.set(0,0,n.canvas.width,n.canvas.height),J.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:he,disable:Ne,bindFramebuffer:qe,drawBuffers:Be,useProgram:lt,setBlending:D,setMaterial:Le,setFlipSided:se,setCullFace:be,setLineWidth:fe,setPolygonOffset:Oe,setScissorTest:_e,activeTexture:R,bindTexture:A,unbindTexture:H,compressedTexImage2D:j,compressedTexImage3D:ne,texImage2D:Se,texImage3D:Fe,updateUBOMapping:ct,uniformBlockBinding:Qe,texStorage2D:rt,texStorage3D:ae,texSubImage2D:Z,texSubImage3D:Ce,compressedTexSubImage2D:me,compressedTexSubImage3D:Me,scissor:We,viewport:Ae,reset:Tt}}function _m(n,e,t,i){let s=r2(i);switch(t){case jm:return n*e;case Jm:return n*e;case Km:return n*e*2;case Tf:return n*e/s.components*s.byteLength;case Ef:return n*e/s.components*s.byteLength;case Qm:return n*e*2/s.components*s.byteLength;case Cf:return n*e*2/s.components*s.byteLength;case Zm:return n*e*3/s.components*s.byteLength;case jn:return n*e*4/s.components*s.byteLength;case Rf:return n*e*4/s.components*s.byteLength;case Bc:case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Vc:case Hc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case cu:case hu:return Math.max(n,16)*Math.max(e,8)/4;case ou:case lu:return Math.max(n,8)*Math.max(e,8)/2;case uu:case fu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case du:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case pu:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case mu:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case gu:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case xu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case vu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case yu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _u:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Mu:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case bu:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Su:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Au:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case wu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Tu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Eu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Gc:case Cu:case Ru:return Math.ceil(n/4)*Math.ceil(e/4)*16;case e0:case Iu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Pu:case Lu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function r2(n){switch(n){case Zi:case Xm:return{byteLength:1,components:1};case yo:case Ym:case Uo:return{byteLength:2,components:1};case Af:case wf:return{byteLength:2,components:4};case Ji:case Sf:case gi:return{byteLength:4,components:1};case $m:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function a2(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new re,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,A){return d?new OffscreenCanvas(R,A):_o("canvas")}function x(R,A,H){let j=1,ne=_e(R);if((ne.width>H||ne.height>H)&&(j=H/Math.max(ne.width,ne.height)),j<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(j*ne.width),Ce=Math.floor(j*ne.height);u===void 0&&(u=m(Z,Ce));let me=A?m(Z,Ce):u;return me.width=Z,me.height=Ce,me.getContext("2d").drawImage(R,0,0,Z,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+Z+"x"+Ce+")."),me}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){n.generateMipmap(R)}function w(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(R,A,H,j,ne=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=A;if(A===n.RED&&(H===n.FLOAT&&(Z=n.R32F),H===n.HALF_FLOAT&&(Z=n.R16F),H===n.UNSIGNED_BYTE&&(Z=n.R8)),A===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.R8UI),H===n.UNSIGNED_SHORT&&(Z=n.R16UI),H===n.UNSIGNED_INT&&(Z=n.R32UI),H===n.BYTE&&(Z=n.R8I),H===n.SHORT&&(Z=n.R16I),H===n.INT&&(Z=n.R32I)),A===n.RG&&(H===n.FLOAT&&(Z=n.RG32F),H===n.HALF_FLOAT&&(Z=n.RG16F),H===n.UNSIGNED_BYTE&&(Z=n.RG8)),A===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RG8UI),H===n.UNSIGNED_SHORT&&(Z=n.RG16UI),H===n.UNSIGNED_INT&&(Z=n.RG32UI),H===n.BYTE&&(Z=n.RG8I),H===n.SHORT&&(Z=n.RG16I),H===n.INT&&(Z=n.RG32I)),A===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGB8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGB16UI),H===n.UNSIGNED_INT&&(Z=n.RGB32UI),H===n.BYTE&&(Z=n.RGB8I),H===n.SHORT&&(Z=n.RGB16I),H===n.INT&&(Z=n.RGB32I)),A===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(Z=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(Z=n.RGBA16UI),H===n.UNSIGNED_INT&&(Z=n.RGBA32UI),H===n.BYTE&&(Z=n.RGBA8I),H===n.SHORT&&(Z=n.RGBA16I),H===n.INT&&(Z=n.RGBA32I)),A===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(Z=n.RGB9_E5),A===n.RGBA){let Ce=ne?wl:at.getTransfer(j);H===n.FLOAT&&(Z=n.RGBA32F),H===n.HALF_FLOAT&&(Z=n.RGBA16F),H===n.UNSIGNED_BYTE&&(Z=Ce===Mt?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(Z=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(Z=n.RGB5_A1)}return(Z===n.R16F||Z===n.R32F||Z===n.RG16F||Z===n.RG32F||Z===n.RGBA16F||Z===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Z}function y(R,A){let H;return R?A===null||A===Ji||A===ca?H=n.DEPTH24_STENCIL8:A===gi?H=n.DEPTH32F_STENCIL8:A===yo&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ji||A===ca?H=n.DEPTH_COMPONENT24:A===gi?H=n.DEPTH_COMPONENT32F:A===yo&&(H=n.DEPTH_COMPONENT16),H}function U(R,A){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Pt&&R.minFilter!==jt?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function I(R){let A=R.target;A.removeEventListener("dispose",I),M(A),A.isVideoTexture&&h.delete(A)}function L(R){let A=R.target;A.removeEventListener("dispose",L),v(A)}function M(R){let A=i.get(R);if(A.__webglInit===void 0)return;let H=R.source,j=f.get(H);if(j){let ne=j[A.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&_(R),Object.keys(j).length===0&&f.delete(H)}i.remove(R)}function _(R){let A=i.get(R);n.deleteTexture(A.__webglTexture);let H=R.source,j=f.get(H);delete j[A.__cacheKey],a.memory.textures--}function v(R){let A=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let ne=0;ne<A.__webglFramebuffer[j].length;ne++)n.deleteFramebuffer(A.__webglFramebuffer[j][ne]);else n.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)n.deleteFramebuffer(A.__webglFramebuffer[j]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let H=R.textures;for(let j=0,ne=H.length;j<ne;j++){let Z=i.get(H[j]);Z.__webglTexture&&(n.deleteTexture(Z.__webglTexture),a.memory.textures--),i.remove(H[j])}i.remove(R)}let T=0;function b(){T=0}function C(){let R=T;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),T+=1,R}function P(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function F(R,A){let H=i.get(R);if(R.isVideoTexture&&fe(R),R.isRenderTargetTexture===!1&&R.version>0&&H.__version!==R.version){let j=R.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(H,R,A);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+A)}function O(R,A){let H=i.get(R);if(R.version>0&&H.__version!==R.version){J(H,R,A);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+A)}function q(R,A){let H=i.get(R);if(R.version>0&&H.__version!==R.version){J(H,R,A);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+A)}function V(R,A){let H=i.get(R);if(R.version>0&&H.__version!==R.version){ce(H,R,A);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+A)}let ie={[ji]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[vo]:n.MIRRORED_REPEAT},de={[Pt]:n.NEAREST,[bf]:n.NEAREST_MIPMAP_NEAREST,[Zr]:n.NEAREST_MIPMAP_LINEAR,[jt]:n.LINEAR,[lo]:n.LINEAR_MIPMAP_NEAREST,[$n]:n.LINEAR_MIPMAP_LINEAR},we={[$1]:n.NEVER,[ex]:n.ALWAYS,[j1]:n.LESS,[i0]:n.LEQUAL,[Z1]:n.EQUAL,[Q1]:n.GEQUAL,[J1]:n.GREATER,[K1]:n.NOTEQUAL};function $e(R,A){if(A.type===gi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===jt||A.magFilter===lo||A.magFilter===Zr||A.magFilter===$n||A.minFilter===jt||A.minFilter===lo||A.minFilter===Zr||A.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,ie[A.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,ie[A.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,ie[A.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,de[A.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,de[A.minFilter]),A.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,we[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===Pt||A.minFilter!==Zr&&A.minFilter!==$n||A.type===gi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function mt(R,A){let H=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",I));let j=A.source,ne=f.get(j);ne===void 0&&(ne={},f.set(j,ne));let Z=P(A);if(Z!==R.__cacheKey){ne[Z]===void 0&&(ne[Z]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),ne[Z].usedTimes++;let Ce=ne[R.__cacheKey];Ce!==void 0&&(ne[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&_(A)),R.__cacheKey=Z,R.__webglTexture=ne[Z].texture}return H}function J(R,A,H){let j=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=n.TEXTURE_3D);let ne=mt(R,A),Z=A.source;t.bindTexture(j,R.__webglTexture,n.TEXTURE0+H);let Ce=i.get(Z);if(Z.version!==Ce.__version||ne===!0){t.activeTexture(n.TEXTURE0+H);let me=at.getPrimaries(at.workingColorSpace),Me=A.colorSpace===gn?null:at.getPrimaries(A.colorSpace),rt=A.colorSpace===gn||me===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let ae=x(A.image,!1,s.maxTextureSize);ae=Oe(A,ae);let Se=r.convert(A.format,A.colorSpace),Fe=r.convert(A.type),We=S(A.internalFormat,Se,Fe,A.colorSpace,A.isVideoTexture);$e(j,A);let Ae,ct=A.mipmaps,Qe=A.isVideoTexture!==!0,Tt=Ce.__version===void 0||ne===!0,z=Z.dataReady,ge=U(A,ae);if(A.isDepthTexture)We=y(A.format===la,A.type),Tt&&(Qe?t.texStorage2D(n.TEXTURE_2D,1,We,ae.width,ae.height):t.texImage2D(n.TEXTURE_2D,0,We,ae.width,ae.height,0,Se,Fe,null));else if(A.isDataTexture)if(ct.length>0){Qe&&Tt&&t.texStorage2D(n.TEXTURE_2D,ge,We,ct[0].width,ct[0].height);for(let $=0,K=ct.length;$<K;$++)Ae=ct[$],Qe?z&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Ae.width,Ae.height,Se,Fe,Ae.data):t.texImage2D(n.TEXTURE_2D,$,We,Ae.width,Ae.height,0,Se,Fe,Ae.data);A.generateMipmaps=!1}else Qe?(Tt&&t.texStorage2D(n.TEXTURE_2D,ge,We,ae.width,ae.height),z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ae.width,ae.height,Se,Fe,ae.data)):t.texImage2D(n.TEXTURE_2D,0,We,ae.width,ae.height,0,Se,Fe,ae.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Qe&&Tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,We,ct[0].width,ct[0].height,ae.depth);for(let $=0,K=ct.length;$<K;$++)if(Ae=ct[$],A.format!==jn)if(Se!==null)if(Qe){if(z)if(A.layerUpdates.size>0){let ye=_m(Ae.width,Ae.height,A.format,A.type);for(let xe of A.layerUpdates){let Ze=Ae.data.subarray(xe*ye/Ae.data.BYTES_PER_ELEMENT,(xe+1)*ye/Ae.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,xe,Ae.width,Ae.height,1,Se,Ze)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Ae.width,Ae.height,ae.depth,Se,Ae.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,We,Ae.width,Ae.height,ae.depth,0,Ae.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qe?z&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,Ae.width,Ae.height,ae.depth,Se,Fe,Ae.data):t.texImage3D(n.TEXTURE_2D_ARRAY,$,We,Ae.width,Ae.height,ae.depth,0,Se,Fe,Ae.data)}else{Qe&&Tt&&t.texStorage2D(n.TEXTURE_2D,ge,We,ct[0].width,ct[0].height);for(let $=0,K=ct.length;$<K;$++)Ae=ct[$],A.format!==jn?Se!==null?Qe?z&&t.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,Ae.width,Ae.height,Se,Ae.data):t.compressedTexImage2D(n.TEXTURE_2D,$,We,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qe?z&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Ae.width,Ae.height,Se,Fe,Ae.data):t.texImage2D(n.TEXTURE_2D,$,We,Ae.width,Ae.height,0,Se,Fe,Ae.data)}else if(A.isDataArrayTexture)if(Qe){if(Tt&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ge,We,ae.width,ae.height,ae.depth),z)if(A.layerUpdates.size>0){let $=_m(ae.width,ae.height,A.format,A.type);for(let K of A.layerUpdates){let ye=ae.data.subarray(K*$/ae.data.BYTES_PER_ELEMENT,(K+1)*$/ae.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,ae.width,ae.height,1,Se,Fe,ye)}A.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ae.width,ae.height,ae.depth,Se,Fe,ae.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,We,ae.width,ae.height,ae.depth,0,Se,Fe,ae.data);else if(A.isData3DTexture)Qe?(Tt&&t.texStorage3D(n.TEXTURE_3D,ge,We,ae.width,ae.height,ae.depth),z&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ae.width,ae.height,ae.depth,Se,Fe,ae.data)):t.texImage3D(n.TEXTURE_3D,0,We,ae.width,ae.height,ae.depth,0,Se,Fe,ae.data);else if(A.isFramebufferTexture){if(Tt)if(Qe)t.texStorage2D(n.TEXTURE_2D,ge,We,ae.width,ae.height);else{let $=ae.width,K=ae.height;for(let ye=0;ye<ge;ye++)t.texImage2D(n.TEXTURE_2D,ye,We,$,K,0,Se,Fe,null),$>>=1,K>>=1}}else if(ct.length>0){if(Qe&&Tt){let $=_e(ct[0]);t.texStorage2D(n.TEXTURE_2D,ge,We,$.width,$.height)}for(let $=0,K=ct.length;$<K;$++)Ae=ct[$],Qe?z&&t.texSubImage2D(n.TEXTURE_2D,$,0,0,Se,Fe,Ae):t.texImage2D(n.TEXTURE_2D,$,We,Se,Fe,Ae);A.generateMipmaps=!1}else if(Qe){if(Tt){let $=_e(ae);t.texStorage2D(n.TEXTURE_2D,ge,We,$.width,$.height)}z&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Se,Fe,ae)}else t.texImage2D(n.TEXTURE_2D,0,We,Se,Fe,ae);g(A)&&p(j),Ce.__version=Z.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function ce(R,A,H){if(A.image.length!==6)return;let j=mt(R,A),ne=A.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+H);let Z=i.get(ne);if(ne.version!==Z.__version||j===!0){t.activeTexture(n.TEXTURE0+H);let Ce=at.getPrimaries(at.workingColorSpace),me=A.colorSpace===gn?null:at.getPrimaries(A.colorSpace),Me=A.colorSpace===gn||Ce===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let rt=A.isCompressedTexture||A.image[0].isCompressedTexture,ae=A.image[0]&&A.image[0].isDataTexture,Se=[];for(let K=0;K<6;K++)!rt&&!ae?Se[K]=x(A.image[K],!0,s.maxCubemapSize):Se[K]=ae?A.image[K].image:A.image[K],Se[K]=Oe(A,Se[K]);let Fe=Se[0],We=r.convert(A.format,A.colorSpace),Ae=r.convert(A.type),ct=S(A.internalFormat,We,Ae,A.colorSpace),Qe=A.isVideoTexture!==!0,Tt=Z.__version===void 0||j===!0,z=ne.dataReady,ge=U(A,Fe);$e(n.TEXTURE_CUBE_MAP,A);let $;if(rt){Qe&&Tt&&t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,ct,Fe.width,Fe.height);for(let K=0;K<6;K++){$=Se[K].mipmaps;for(let ye=0;ye<$.length;ye++){let xe=$[ye];A.format!==jn?We!==null?Qe?z&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,0,0,xe.width,xe.height,We,xe.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,ct,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,0,0,xe.width,xe.height,We,Ae,xe.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye,ct,xe.width,xe.height,0,We,Ae,xe.data)}}}else{if($=A.mipmaps,Qe&&Tt){$.length>0&&ge++;let K=_e(Se[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,ge,ct,K.width,K.height)}for(let K=0;K<6;K++)if(ae){Qe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Se[K].width,Se[K].height,We,Ae,Se[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ct,Se[K].width,Se[K].height,0,We,Ae,Se[K].data);for(let ye=0;ye<$.length;ye++){let Ze=$[ye].image[K].image;Qe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,0,0,Ze.width,Ze.height,We,Ae,Ze.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,ct,Ze.width,Ze.height,0,We,Ae,Ze.data)}}else{Qe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,We,Ae,Se[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,ct,We,Ae,Se[K]);for(let ye=0;ye<$.length;ye++){let xe=$[ye];Qe?z&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,0,0,We,Ae,xe.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,ye+1,ct,We,Ae,xe.image[K])}}}g(A)&&p(n.TEXTURE_CUBE_MAP),Z.__version=ne.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function Ee(R,A,H,j,ne,Z){let Ce=r.convert(H.format,H.colorSpace),me=r.convert(H.type),Me=S(H.internalFormat,Ce,me,H.colorSpace),rt=i.get(A),ae=i.get(H);if(ae.__renderTarget=A,!rt.__hasExternalTextures){let Se=Math.max(1,A.width>>Z),Fe=Math.max(1,A.height>>Z);ne===n.TEXTURE_3D||ne===n.TEXTURE_2D_ARRAY?t.texImage3D(ne,Z,Me,Se,Fe,A.depth,0,Ce,me,null):t.texImage2D(ne,Z,Me,Se,Fe,0,Ce,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),be(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,ne,ae.__webglTexture,0,se(A)):(ne===n.TEXTURE_2D||ne>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,ne,ae.__webglTexture,Z),t.bindFramebuffer(n.FRAMEBUFFER,null)}function he(R,A,H){if(n.bindRenderbuffer(n.RENDERBUFFER,R),A.depthBuffer){let j=A.depthTexture,ne=j&&j.isDepthTexture?j.type:null,Z=y(A.stencilBuffer,ne),Ce=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=se(A);be(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,Z,A.width,A.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,Z,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Z,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ce,n.RENDERBUFFER,R)}else{let j=A.textures;for(let ne=0;ne<j.length;ne++){let Z=j[ne],Ce=r.convert(Z.format,Z.colorSpace),me=r.convert(Z.type),Me=S(Z.internalFormat,Ce,me,Z.colorSpace),rt=se(A);H&&be(A)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,Me,A.width,A.height):be(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,Me,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,Me,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ne(R,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=i.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),F(A.depthTexture,0);let ne=j.__webglTexture,Z=se(A);if(A.depthTexture.format===na)be(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ne,0);else if(A.depthTexture.format===la)be(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function qe(R){let A=i.get(R),H=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let j=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){let ne=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",ne)};j.addEventListener("dispose",ne),A.__depthDisposeCallback=ne}A.__boundDepthTexture=j}if(R.depthTexture&&!A.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ne(A.__webglFramebuffer,R)}else if(H){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=n.createRenderbuffer(),he(A.__webglDepthbuffer[j],R,!1);else{let ne=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Z=A.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Z),n.framebufferRenderbuffer(n.FRAMEBUFFER,ne,n.RENDERBUFFER,Z)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),he(A.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ne)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(R,A,H){let j=i.get(R);A!==void 0&&Ee(j.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&qe(R)}function lt(R){let A=R.texture,H=i.get(R),j=i.get(A);R.addEventListener("dispose",L);let ne=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Ce=ne.length>1;if(Ce||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=A.version,a.memory.textures++),Z){H.__webglFramebuffer=[];for(let me=0;me<6;me++)if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer[me]=[];for(let Me=0;Me<A.mipmaps.length;Me++)H.__webglFramebuffer[me][Me]=n.createFramebuffer()}else H.__webglFramebuffer[me]=n.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){H.__webglFramebuffer=[];for(let me=0;me<A.mipmaps.length;me++)H.__webglFramebuffer[me]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Ce)for(let me=0,Me=ne.length;me<Me;me++){let rt=i.get(ne[me]);rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&be(R)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let me=0;me<ne.length;me++){let Me=ne[me];H.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[me]);let rt=r.convert(Me.format,Me.colorSpace),ae=r.convert(Me.type),Se=S(Me.internalFormat,rt,ae,Me.colorSpace,R.isXRRenderTarget===!0),Fe=se(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,Fe,Se,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,H.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),he(H.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Z){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),$e(n.TEXTURE_CUBE_MAP,A);for(let me=0;me<6;me++)if(A.mipmaps&&A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)Ee(H.__webglFramebuffer[me][Me],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,Me);else Ee(H.__webglFramebuffer[me],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);g(A)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let me=0,Me=ne.length;me<Me;me++){let rt=ne[me],ae=i.get(rt);t.bindTexture(n.TEXTURE_2D,ae.__webglTexture),$e(n.TEXTURE_2D,rt),Ee(H.__webglFramebuffer,R,rt,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,0),g(rt)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(me=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,j.__webglTexture),$e(me,A),A.mipmaps&&A.mipmaps.length>0)for(let Me=0;Me<A.mipmaps.length;Me++)Ee(H.__webglFramebuffer[Me],R,A,n.COLOR_ATTACHMENT0,me,Me);else Ee(H.__webglFramebuffer,R,A,n.COLOR_ATTACHMENT0,me,0);g(A)&&p(me),t.unbindTexture()}R.depthBuffer&&qe(R)}function ee(R){let A=R.textures;for(let H=0,j=A.length;H<j;H++){let ne=A[H];if(g(ne)){let Z=w(R),Ce=i.get(ne).__webglTexture;t.bindTexture(Z,Ce),p(Z),t.unbindTexture()}}}let oe=[],D=[];function Le(R){if(R.samples>0){if(be(R)===!1){let A=R.textures,H=R.width,j=R.height,ne=n.COLOR_BUFFER_BIT,Z=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ce=i.get(R),me=A.length>1;if(me)for(let Me=0;Me<A.length;Me++)t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Me=0;Me<A.length;Me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let rt=i.get(A[Me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,rt,0)}n.blitFramebuffer(0,0,H,j,0,0,H,j,ne,n.NEAREST),c===!0&&(oe.length=0,D.length=0,oe.push(n.COLOR_ATTACHMENT0+Me),R.depthBuffer&&R.resolveDepthBuffer===!1&&(oe.push(Z),D.push(Z),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,D)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,oe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let Me=0;Me<A.length;Me++){t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let rt=i.get(A[Me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ce.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Me,n.TEXTURE_2D,rt,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let A=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function se(R){return Math.min(s.maxSamples,R.samples)}function be(R){let A=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function fe(R){let A=a.render.frame;h.get(R)!==A&&(h.set(R,A),R.update())}function Oe(R,A){let H=R.colorSpace,j=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||H!==fn&&H!==gn&&(at.getTransfer(H)===Mt?(j!==jn||ne!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),A}function _e(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=C,this.resetTextureUnits=b,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=q,this.setTextureCube=V,this.rebindTextures=Be,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=ee,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=be}function o2(n,e){function t(i,s=gn){let r,a=at.getTransfer(s);if(i===Zi)return n.UNSIGNED_BYTE;if(i===Af)return n.UNSIGNED_SHORT_4_4_4_4;if(i===wf)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$m)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xm)return n.BYTE;if(i===Ym)return n.SHORT;if(i===yo)return n.UNSIGNED_SHORT;if(i===Sf)return n.INT;if(i===Ji)return n.UNSIGNED_INT;if(i===gi)return n.FLOAT;if(i===Uo)return n.HALF_FLOAT;if(i===jm)return n.ALPHA;if(i===Zm)return n.RGB;if(i===jn)return n.RGBA;if(i===Jm)return n.LUMINANCE;if(i===Km)return n.LUMINANCE_ALPHA;if(i===na)return n.DEPTH_COMPONENT;if(i===la)return n.DEPTH_STENCIL;if(i===Tf)return n.RED;if(i===Ef)return n.RED_INTEGER;if(i===Qm)return n.RG;if(i===Cf)return n.RG_INTEGER;if(i===Rf)return n.RGBA_INTEGER;if(i===Bc||i===kc||i===Vc||i===Hc)if(a===Mt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Vc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===kc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Vc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ou||i===cu||i===lu||i===hu)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ou)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===cu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===lu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===uu||i===fu||i===du)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===uu||i===fu)return a===Mt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===du)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===pu||i===mu||i===gu||i===xu||i===vu||i===yu||i===_u||i===Mu||i===bu||i===Su||i===Au||i===wu||i===Tu||i===Eu)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===pu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===mu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===gu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===vu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===yu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_u)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Mu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Su)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Au)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Eu)return a===Mt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Gc||i===Cu||i===Ru)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Gc)return a===Mt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Cu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ru)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===e0||i===Iu||i===Pu||i===Lu)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Iu)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ca?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Yu=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Kt=class extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}},c2={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let x of e.hand.values()){let g=t.getJointPose(x,i),p=this._getHandJoint(l,x);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(c2)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Kt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},l2=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,h2=`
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

}`,$u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){let s=new Qt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new un({vertexShader:l2,fragmentShader:h2,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ct(new Es(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ju=class extends Ki{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,x=new $u,g=t.getContextAttributes(),p=null,w=null,S=[],y=[],U=new re,I=null,L=new mn;L.viewport=new it;let M=new mn;M.viewport=new it;let _=[L,M],v=new Yu,T=null,b=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ce=S[J];return ce===void 0&&(ce=new fo,S[J]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(J){let ce=S[J];return ce===void 0&&(ce=new fo,S[J]=ce),ce.getGripSpace()},this.getHand=function(J){let ce=S[J];return ce===void 0&&(ce=new fo,S[J]=ce),ce.getHandSpace()};function C(J){let ce=y.indexOf(J.inputSource);if(ce===-1)return;let Ee=S[ce];Ee!==void 0&&(Ee.update(J.inputSource,J.frame,l||a),Ee.dispatchEvent({type:J.type,data:J.inputSource}))}function P(){s.removeEventListener("select",C),s.removeEventListener("selectstart",C),s.removeEventListener("selectend",C),s.removeEventListener("squeeze",C),s.removeEventListener("squeezestart",C),s.removeEventListener("squeezeend",C),s.removeEventListener("end",P),s.removeEventListener("inputsourceschange",F);for(let J=0;J<S.length;J++){let ce=y[J];ce!==null&&(y[J]=null,S[J].disconnect(ce))}T=null,b=null,x.reset(),e.setRenderTarget(p),d=null,f=null,u=null,s=null,w=null,mt.stop(),i.isPresenting=!1,e.setPixelRatio(I),e.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(J){l=J},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(p=e.getRenderTarget(),s.addEventListener("select",C),s.addEventListener("selectstart",C),s.addEventListener("selectend",C),s.addEventListener("squeeze",C),s.addEventListener("squeezestart",C),s.addEventListener("squeezeend",C),s.addEventListener("end",P),s.addEventListener("inputsourceschange",F),g.xrCompatible!==!0&&await t.makeXRCompatible(),I=e.getPixelRatio(),e.getSize(U),s.renderState.layers===void 0){let ce={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),w=new Jn(d.framebufferWidth,d.framebufferHeight,{format:jn,type:Zi,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ce=null,Ee=null,he=null;g.depth&&(he=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=g.stencil?la:na,Ee=g.stencil?ca:Ji);let Ne={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:r};u=new XRWebGLBinding(s,t),f=u.createProjectionLayer(Ne),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),w=new Jn(f.textureWidth,f.textureHeight,{format:jn,type:Zi,depthTexture:new ma(f.textureWidth,f.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),mt.setContext(s),mt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function F(J){for(let ce=0;ce<J.removed.length;ce++){let Ee=J.removed[ce],he=y.indexOf(Ee);he>=0&&(y[he]=null,S[he].disconnect(Ee))}for(let ce=0;ce<J.added.length;ce++){let Ee=J.added[ce],he=y.indexOf(Ee);if(he===-1){for(let qe=0;qe<S.length;qe++)if(qe>=y.length){y.push(Ee),he=qe;break}else if(y[qe]===null){y[qe]=Ee,he=qe;break}if(he===-1)break}let Ne=S[he];Ne&&Ne.connect(Ee)}}let O=new N,q=new N;function V(J,ce,Ee){O.setFromMatrixPosition(ce.matrixWorld),q.setFromMatrixPosition(Ee.matrixWorld);let he=O.distanceTo(q),Ne=ce.projectionMatrix.elements,qe=Ee.projectionMatrix.elements,Be=Ne[14]/(Ne[10]-1),lt=Ne[14]/(Ne[10]+1),ee=(Ne[9]+1)/Ne[5],oe=(Ne[9]-1)/Ne[5],D=(Ne[8]-1)/Ne[0],Le=(qe[8]+1)/qe[0],se=Be*D,be=Be*Le,fe=he/(-D+Le),Oe=fe*-D;if(ce.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Oe),J.translateZ(fe),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),Ne[10]===-1)J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{let _e=Be+fe,R=lt+fe,A=se-Oe,H=be+(he-Oe),j=ee*lt/R*_e,ne=oe*lt/R*_e;J.projectionMatrix.makePerspective(A,H,j,ne,_e,R),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ie(J,ce){ce===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ce.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let ce=J.near,Ee=J.far;x.texture!==null&&(x.depthNear>0&&(ce=x.depthNear),x.depthFar>0&&(Ee=x.depthFar)),v.near=M.near=L.near=ce,v.far=M.far=L.far=Ee,(T!==v.near||b!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,b=v.far),L.layers.mask=J.layers.mask|2,M.layers.mask=J.layers.mask|4,v.layers.mask=L.layers.mask|M.layers.mask;let he=J.parent,Ne=v.cameras;ie(v,he);for(let qe=0;qe<Ne.length;qe++)ie(Ne[qe],he);Ne.length===2?V(v,L,M):v.projectionMatrix.copy(L.projectionMatrix),de(J,v,he)};function de(J,ce,Ee){Ee===null?J.matrix.copy(ce.matrixWorld):(J.matrix.copy(Ee.matrixWorld),J.matrix.invert(),J.matrix.multiply(ce.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ce.projectionMatrix),J.projectionMatrixInverse.copy(ce.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=fa*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(J){c=J,f!==null&&(f.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(v)};let we=null;function $e(J,ce){if(h=ce.getViewerPose(l||a),m=ce,h!==null){let Ee=h.views;d!==null&&(e.setRenderTargetFramebuffer(w,d.framebuffer),e.setRenderTarget(w));let he=!1;Ee.length!==v.cameras.length&&(v.cameras.length=0,he=!0);for(let qe=0;qe<Ee.length;qe++){let Be=Ee[qe],lt=null;if(d!==null)lt=d.getViewport(Be);else{let oe=u.getViewSubImage(f,Be);lt=oe.viewport,qe===0&&(e.setRenderTargetTextures(w,oe.colorTexture,f.ignoreDepthValues?void 0:oe.depthStencilTexture),e.setRenderTarget(w))}let ee=_[qe];ee===void 0&&(ee=new mn,ee.layers.enable(qe),ee.viewport=new it,_[qe]=ee),ee.matrix.fromArray(Be.transform.matrix),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.projectionMatrix.fromArray(Be.projectionMatrix),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert(),ee.viewport.set(lt.x,lt.y,lt.width,lt.height),qe===0&&(v.matrix.copy(ee.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),he===!0&&v.cameras.push(ee)}let Ne=s.enabledFeatures;if(Ne&&Ne.includes("depth-sensing")){let qe=u.getDepthInformation(Ee[0]);qe&&qe.isValid&&qe.texture&&x.init(e,qe,s.renderState)}}for(let Ee=0;Ee<S.length;Ee++){let he=y[Ee],Ne=S[Ee];he!==null&&Ne!==void 0&&Ne.update(he,ce,l||a)}we&&we(J,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),m=null}let mt=new l0;mt.setAnimationLoop($e),this.setAnimationLoop=function(J){we=J},this.dispose=function(){}}},er=new Rn,u2=new ke;function f2(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,c0(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,w,S,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,y)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),x(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,w,S):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Cn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Cn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let w=e.get(p),S=w.envMap,y=w.envMapRotation;S&&(g.envMap.value=S,er.copy(y),er.x*=-1,er.y*=-1,er.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(er.y*=-1,er.z*=-1),g.envMapRotation.value.setFromMatrix4(u2.makeRotationFromEuler(er)),g.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,w,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*w,g.scale.value=S*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,w){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Cn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=w.texture,g.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function x(g,p){let w=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(w.matrixWorld),g.nearDistance.value=w.shadow.camera.near,g.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function d2(n,e,t,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(w,S){let y=S.program;i.uniformBlockBinding(w,y)}function l(w,S){let y=s[w.id];y===void 0&&(m(w),y=h(w),s[w.id]=y,w.addEventListener("dispose",g));let U=S.program;i.updateUBOMapping(w,U);let I=e.render.frame;r[w.id]!==I&&(f(w),r[w.id]=I)}function h(w){let S=u();w.__bindingPointIndex=S;let y=n.createBuffer(),U=w.__size,I=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,U,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function u(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let S=s[w.id],y=w.uniforms,U=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let I=0,L=y.length;I<L;I++){let M=Array.isArray(y[I])?y[I]:[y[I]];for(let _=0,v=M.length;_<v;_++){let T=M[_];if(d(T,I,_,U)===!0){let b=T.__offset,C=Array.isArray(T.value)?T.value:[T.value],P=0;for(let F=0;F<C.length;F++){let O=C[F],q=x(O);typeof O=="number"||typeof O=="boolean"?(T.__data[0]=O,n.bufferSubData(n.UNIFORM_BUFFER,b+P,T.__data)):O.isMatrix3?(T.__data[0]=O.elements[0],T.__data[1]=O.elements[1],T.__data[2]=O.elements[2],T.__data[3]=0,T.__data[4]=O.elements[3],T.__data[5]=O.elements[4],T.__data[6]=O.elements[5],T.__data[7]=0,T.__data[8]=O.elements[6],T.__data[9]=O.elements[7],T.__data[10]=O.elements[8],T.__data[11]=0):(O.toArray(T.__data,P),P+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,b,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(w,S,y,U){let I=w.value,L=S+"_"+y;if(U[L]===void 0)return typeof I=="number"||typeof I=="boolean"?U[L]=I:U[L]=I.clone(),!0;{let M=U[L];if(typeof I=="number"||typeof I=="boolean"){if(M!==I)return U[L]=I,!0}else if(M.equals(I)===!1)return M.copy(I),!0}return!1}function m(w){let S=w.uniforms,y=0,U=16;for(let L=0,M=S.length;L<M;L++){let _=Array.isArray(S[L])?S[L]:[S[L]];for(let v=0,T=_.length;v<T;v++){let b=_[v],C=Array.isArray(b.value)?b.value:[b.value];for(let P=0,F=C.length;P<F;P++){let O=C[P],q=x(O),V=y%U,ie=V%q.boundary,de=V+ie;y+=ie,de!==0&&U-de<q.storage&&(y+=U-de),b.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),b.__offset=y,y+=q.storage}}}let I=y%U;return I>0&&(y+=U-I),w.__size=y,w.__cache={},this}function x(w){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=48,S.storage=48):w.isMatrix4?(S.boundary=64,S.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),S}function g(w){let S=w.target;S.removeEventListener("dispose",g);let y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var el=class{constructor(e={}){let{canvas:t=xx(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;let m=new Uint32Array(4),x=new Int32Array(4),g=null,p=null,w=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=Ts,this.toneMappingExposure=1;let y=this,U=!1,I=0,L=0,M=null,_=-1,v=null,T=new it,b=new it,C=null,P=new He(0),F=0,O=t.width,q=t.height,V=1,ie=null,de=null,we=new it(0,0,O,q),$e=new it(0,0,O,q),mt=!1,J=new Mo,ce=!1,Ee=!1,he=new ke,Ne=new ke,qe=new N,Be=new it,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ee=!1;function oe(){return M===null?V:1}let D=i;function Le(E,B){return t.getContext(E,B)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",xe,!1),D===null){let B="webgl2";if(D=Le(B,E),D===null)throw Le(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let se,be,fe,Oe,_e,R,A,H,j,ne,Z,Ce,me,Me,rt,ae,Se,Fe,We,Ae,ct,Qe,Tt,z;function ge(){se=new R_(D),se.init(),Qe=new o2(D,se),be=new S_(D,se,e,Qe),fe=new s2(D,se),be.reverseDepthBuffer&&f&&fe.buffers.depth.setReversed(!0),Oe=new L_(D),_e=new qM,R=new a2(D,se,fe,_e,be,Qe,Oe),A=new w_(y),H=new C_(y),j=new Bx(D),Tt=new M_(D,j),ne=new I_(D,j,Oe,Tt),Z=new N_(D,ne,j,Oe),We=new D_(D,be,R),ae=new A_(_e),Ce=new WM(y,A,H,se,be,Tt,ae),me=new f2(y,_e),Me=new YM,rt=new QM(se),Fe=new __(y,A,H,fe,Z,d,c),Se=new n2(y,Z,be),z=new d2(D,Oe,be,fe),Ae=new b_(D,se,Oe),ct=new P_(D,se,Oe),Oe.programs=Ce.programs,y.capabilities=be,y.extensions=se,y.properties=_e,y.renderLists=Me,y.shadowMap=Se,y.state=fe,y.info=Oe}ge();let $=new ju(y,D);this.xr=$,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let E=se.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=se.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(O,q,!1))},this.getSize=function(E){return E.set(O,q)},this.setSize=function(E,B,X=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=E,q=B,t.width=Math.floor(E*V),t.height=Math.floor(B*V),X===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(O*V,q*V).floor()},this.setDrawingBufferSize=function(E,B,X){O=E,q=B,V=X,t.width=Math.floor(E*X),t.height=Math.floor(B*X),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(T)},this.getViewport=function(E){return E.copy(we)},this.setViewport=function(E,B,X,Y){E.isVector4?we.set(E.x,E.y,E.z,E.w):we.set(E,B,X,Y),fe.viewport(T.copy(we).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy($e)},this.setScissor=function(E,B,X,Y){E.isVector4?$e.set(E.x,E.y,E.z,E.w):$e.set(E,B,X,Y),fe.scissor(b.copy($e).multiplyScalar(V).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(E){fe.setScissorTest(mt=E)},this.setOpaqueSort=function(E){ie=E},this.setTransparentSort=function(E){de=E},this.getClearColor=function(E){return E.copy(Fe.getClearColor())},this.setClearColor=function(){Fe.setClearColor.apply(Fe,arguments)},this.getClearAlpha=function(){return Fe.getClearAlpha()},this.setClearAlpha=function(){Fe.setClearAlpha.apply(Fe,arguments)},this.clear=function(E=!0,B=!0,X=!0){let Y=0;if(E){let k=!1;if(M!==null){let le=M.texture.format;k=le===Rf||le===Cf||le===Ef}if(k){let le=M.texture.type,ve=le===Zi||le===Ji||le===yo||le===ca||le===Af||le===wf,Re=Fe.getClearColor(),Ie=Fe.getClearAlpha(),Xe=Re.r,Je=Re.g,Pe=Re.b;ve?(m[0]=Xe,m[1]=Je,m[2]=Pe,m[3]=Ie,D.clearBufferuiv(D.COLOR,0,m)):(x[0]=Xe,x[1]=Je,x[2]=Pe,x[3]=Ie,D.clearBufferiv(D.COLOR,0,x))}else Y|=D.COLOR_BUFFER_BIT}B&&(Y|=D.DEPTH_BUFFER_BIT),X&&(Y|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(Y)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",xe,!1),Me.dispose(),rt.dispose(),_e.dispose(),A.dispose(),H.dispose(),Z.dispose(),Tt.dispose(),z.dispose(),Ce.dispose(),$.dispose(),$.removeEventListener("sessionstart",gp),$.removeEventListener("sessionend",xp),$s.stop()};function K(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let E=Oe.autoReset,B=Se.enabled,X=Se.autoUpdate,Y=Se.needsUpdate,k=Se.type;ge(),Oe.autoReset=E,Se.enabled=B,Se.autoUpdate=X,Se.needsUpdate=Y,Se.type=k}function xe(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ze(E){let B=E.target;B.removeEventListener("dispose",Ze),Vt(B)}function Vt(E){vn(E),_e.remove(E)}function vn(E){let B=_e.get(E).programs;B!==void 0&&(B.forEach(function(X){Ce.releaseProgram(X)}),E.isShaderMaterial&&Ce.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,X,Y,k,le){B===null&&(B=lt);let ve=k.isMesh&&k.matrixWorld.determinant()<0,Re=o1(E,B,X,Y,k);fe.setMaterial(Y,ve);let Ie=X.index,Xe=1;if(Y.wireframe===!0){if(Ie=ne.getWireframeAttribute(X),Ie===void 0)return;Xe=2}let Je=X.drawRange,Pe=X.attributes.position,ut=Je.start*Xe,Et=(Je.start+Je.count)*Xe;le!==null&&(ut=Math.max(ut,le.start*Xe),Et=Math.min(Et,(le.start+le.count)*Xe)),Ie!==null?(ut=Math.max(ut,0),Et=Math.min(Et,Ie.count)):Pe!=null&&(ut=Math.max(ut,0),Et=Math.min(Et,Pe.count));let Rt=Et-ut;if(Rt<0||Rt===1/0)return;Tt.setup(k,Y,Re,X,Ie);let En,gt=Ae;if(Ie!==null&&(En=j.get(Ie),gt=ct,gt.setIndex(En)),k.isMesh)Y.wireframe===!0?(fe.setLineWidth(Y.wireframeLinewidth*oe()),gt.setMode(D.LINES)):gt.setMode(D.TRIANGLES);else if(k.isLine){let De=Y.linewidth;De===void 0&&(De=1),fe.setLineWidth(De*oe()),k.isLineSegments?gt.setMode(D.LINES):k.isLineLoop?gt.setMode(D.LINE_LOOP):gt.setMode(D.LINE_STRIP)}else k.isPoints?gt.setMode(D.POINTS):k.isSprite&&gt.setMode(D.TRIANGLES);if(k.isBatchedMesh)if(k._multiDrawInstances!==null)gt.renderMultiDrawInstances(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount,k._multiDrawInstances);else if(se.get("WEBGL_multi_draw"))gt.renderMultiDraw(k._multiDrawStarts,k._multiDrawCounts,k._multiDrawCount);else{let De=k._multiDrawStarts,Fi=k._multiDrawCounts,xt=k._multiDrawCount,hi=Ie?j.get(Ie).bytesPerElement:1,Nr=_e.get(Y).currentProgram.getUniforms();for(let Un=0;Un<xt;Un++)Nr.setValue(D,"_gl_DrawID",Un),gt.render(De[Un]/hi,Fi[Un])}else if(k.isInstancedMesh)gt.renderInstances(ut,Rt,k.count);else if(X.isInstancedBufferGeometry){let De=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Fi=Math.min(X.instanceCount,De);gt.renderInstances(ut,Rt,Fi)}else gt.render(ut,Rt)};function yt(E,B,X){E.transparent===!0&&E.side===pi&&E.forceSinglePass===!1?(E.side=Cn,E.needsUpdate=!0,cc(E,B,X),E.side=Si,E.needsUpdate=!0,cc(E,B,X),E.side=pi):cc(E,B,X)}this.compile=function(E,B,X=null){X===null&&(X=E),p=rt.get(X),p.init(B),S.push(p),X.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),E!==X&&E.traverseVisible(function(k){k.isLight&&k.layers.test(B.layers)&&(p.pushLight(k),k.castShadow&&p.pushShadow(k))}),p.setupLights();let Y=new Set;return E.traverse(function(k){if(!(k.isMesh||k.isPoints||k.isLine||k.isSprite))return;let le=k.material;if(le)if(Array.isArray(le))for(let ve=0;ve<le.length;ve++){let Re=le[ve];yt(Re,X,k),Y.add(Re)}else yt(le,X,k),Y.add(le)}),S.pop(),p=null,Y},this.compileAsync=function(E,B,X=null){let Y=this.compile(E,B,X);return new Promise(k=>{function le(){if(Y.forEach(function(ve){_e.get(ve).currentProgram.isReady()&&Y.delete(ve)}),Y.size===0){k(E);return}setTimeout(le,10)}se.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let li=null;function Oi(E){li&&li(E)}function gp(){$s.stop()}function xp(){$s.start()}let $s=new l0;$s.setAnimationLoop(Oi),typeof self<"u"&&$s.setContext(self),this.setAnimationLoop=function(E){li=E,$.setAnimationLoop(E),E===null?$s.stop():$s.start()},$.addEventListener("sessionstart",gp),$.addEventListener("sessionend",xp),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(B),B=$.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,B,M),p=rt.get(E,S.length),p.init(B),S.push(p),Ne.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),J.setFromProjectionMatrix(Ne),Ee=this.localClippingEnabled,ce=ae.init(this.clippingPlanes,Ee),g=Me.get(E,w.length),g.init(),w.push(g),$.enabled===!0&&$.isPresenting===!0){let le=y.xr.getDepthSensingMesh();le!==null&&mh(le,B,-1/0,y.sortObjects)}mh(E,B,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(ie,de),ee=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,ee&&Fe.addToRenderList(g,E),this.info.render.frame++,ce===!0&&ae.beginShadows();let X=p.state.shadowsArray;Se.render(X,E,B),ce===!0&&ae.endShadows(),this.info.autoReset===!0&&this.info.reset();let Y=g.opaque,k=g.transmissive;if(p.setupLights(),B.isArrayCamera){let le=B.cameras;if(k.length>0)for(let ve=0,Re=le.length;ve<Re;ve++){let Ie=le[ve];yp(Y,k,E,Ie)}ee&&Fe.render(E);for(let ve=0,Re=le.length;ve<Re;ve++){let Ie=le[ve];vp(g,E,Ie,Ie.viewport)}}else k.length>0&&yp(Y,k,E,B),ee&&Fe.render(E),vp(g,E,B);M!==null&&(R.updateMultisampleRenderTarget(M),R.updateRenderTargetMipmap(M)),E.isScene===!0&&E.onAfterRender(y,E,B),Tt.resetDefaultState(),_=-1,v=null,S.pop(),S.length>0?(p=S[S.length-1],ce===!0&&ae.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,w.pop(),w.length>0?g=w[w.length-1]:g=null};function mh(E,B,X,Y){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||J.intersectsSprite(E)){Y&&Be.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ne);let ve=Z.update(E),Re=E.material;Re.visible&&g.push(E,ve,Re,X,Be.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||J.intersectsObject(E))){let ve=Z.update(E),Re=E.material;if(Y&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Be.copy(E.boundingSphere.center)):(ve.boundingSphere===null&&ve.computeBoundingSphere(),Be.copy(ve.boundingSphere.center)),Be.applyMatrix4(E.matrixWorld).applyMatrix4(Ne)),Array.isArray(Re)){let Ie=ve.groups;for(let Xe=0,Je=Ie.length;Xe<Je;Xe++){let Pe=Ie[Xe],ut=Re[Pe.materialIndex];ut&&ut.visible&&g.push(E,ve,ut,X,Be.z,Pe)}}else Re.visible&&g.push(E,ve,Re,X,Be.z,null)}}let le=E.children;for(let ve=0,Re=le.length;ve<Re;ve++)mh(le[ve],B,X,Y)}function vp(E,B,X,Y){let k=E.opaque,le=E.transmissive,ve=E.transparent;p.setupLightsView(X),ce===!0&&ae.setGlobalState(y.clippingPlanes,X),Y&&fe.viewport(T.copy(Y)),k.length>0&&oc(k,B,X),le.length>0&&oc(le,B,X),ve.length>0&&oc(ve,B,X),fe.buffers.depth.setTest(!0),fe.buffers.depth.setMask(!0),fe.buffers.color.setMask(!0),fe.setPolygonOffset(!1)}function yp(E,B,X,Y){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[Y.id]===void 0&&(p.state.transmissionRenderTarget[Y.id]=new Jn(1,1,{generateMipmaps:!0,type:se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float")?Uo:Zi,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let le=p.state.transmissionRenderTarget[Y.id],ve=Y.viewport||T;le.setSize(ve.z,ve.w);let Re=y.getRenderTarget();y.setRenderTarget(le),y.getClearColor(P),F=y.getClearAlpha(),F<1&&y.setClearColor(16777215,.5),y.clear(),ee&&Fe.render(X);let Ie=y.toneMapping;y.toneMapping=Ts;let Xe=Y.viewport;if(Y.viewport!==void 0&&(Y.viewport=void 0),p.setupLightsView(Y),ce===!0&&ae.setGlobalState(y.clippingPlanes,Y),oc(E,X,Y),R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le),se.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let Pe=0,ut=B.length;Pe<ut;Pe++){let Et=B[Pe],Rt=Et.object,En=Et.geometry,gt=Et.material,De=Et.group;if(gt.side===pi&&Rt.layers.test(Y.layers)){let Fi=gt.side;gt.side=Cn,gt.needsUpdate=!0,_p(Rt,X,Y,En,gt,De),gt.side=Fi,gt.needsUpdate=!0,Je=!0}}Je===!0&&(R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le))}y.setRenderTarget(Re),y.setClearColor(P,F),Xe!==void 0&&(Y.viewport=Xe),y.toneMapping=Ie}function oc(E,B,X){let Y=B.isScene===!0?B.overrideMaterial:null;for(let k=0,le=E.length;k<le;k++){let ve=E[k],Re=ve.object,Ie=ve.geometry,Xe=Y===null?ve.material:Y,Je=ve.group;Re.layers.test(X.layers)&&_p(Re,B,X,Ie,Xe,Je)}}function _p(E,B,X,Y,k,le){E.onBeforeRender(y,B,X,Y,k,le),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),k.onBeforeRender(y,B,X,Y,E,le),k.transparent===!0&&k.side===pi&&k.forceSinglePass===!1?(k.side=Cn,k.needsUpdate=!0,y.renderBufferDirect(X,B,Y,k,E,le),k.side=Si,k.needsUpdate=!0,y.renderBufferDirect(X,B,Y,k,E,le),k.side=pi):y.renderBufferDirect(X,B,Y,k,E,le),E.onAfterRender(y,B,X,Y,k,le)}function cc(E,B,X){B.isScene!==!0&&(B=lt);let Y=_e.get(E),k=p.state.lights,le=p.state.shadowsArray,ve=k.state.version,Re=Ce.getParameters(E,k.state,le,B,X),Ie=Ce.getProgramCacheKey(Re),Xe=Y.programs;Y.environment=E.isMeshStandardMaterial?B.environment:null,Y.fog=B.fog,Y.envMap=(E.isMeshStandardMaterial?H:A).get(E.envMap||Y.environment),Y.envMapRotation=Y.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Xe===void 0&&(E.addEventListener("dispose",Ze),Xe=new Map,Y.programs=Xe);let Je=Xe.get(Ie);if(Je!==void 0){if(Y.currentProgram===Je&&Y.lightsStateVersion===ve)return bp(E,Re),Je}else Re.uniforms=Ce.getUniforms(E),E.onBeforeCompile(Re,y),Je=Ce.acquireProgram(Re,Ie),Xe.set(Ie,Je),Y.uniforms=Re.uniforms;let Pe=Y.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Pe.clippingPlanes=ae.uniform),bp(E,Re),Y.needsLights=l1(E),Y.lightsStateVersion=ve,Y.needsLights&&(Pe.ambientLightColor.value=k.state.ambient,Pe.lightProbe.value=k.state.probe,Pe.directionalLights.value=k.state.directional,Pe.directionalLightShadows.value=k.state.directionalShadow,Pe.spotLights.value=k.state.spot,Pe.spotLightShadows.value=k.state.spotShadow,Pe.rectAreaLights.value=k.state.rectArea,Pe.ltc_1.value=k.state.rectAreaLTC1,Pe.ltc_2.value=k.state.rectAreaLTC2,Pe.pointLights.value=k.state.point,Pe.pointLightShadows.value=k.state.pointShadow,Pe.hemisphereLights.value=k.state.hemi,Pe.directionalShadowMap.value=k.state.directionalShadowMap,Pe.directionalShadowMatrix.value=k.state.directionalShadowMatrix,Pe.spotShadowMap.value=k.state.spotShadowMap,Pe.spotLightMatrix.value=k.state.spotLightMatrix,Pe.spotLightMap.value=k.state.spotLightMap,Pe.pointShadowMap.value=k.state.pointShadowMap,Pe.pointShadowMatrix.value=k.state.pointShadowMatrix),Y.currentProgram=Je,Y.uniformsList=null,Je}function Mp(E){if(E.uniformsList===null){let B=E.currentProgram.getUniforms();E.uniformsList=sa.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function bp(E,B){let X=_e.get(E);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function o1(E,B,X,Y,k){B.isScene!==!0&&(B=lt),R.resetTextureUnits();let le=B.fog,ve=Y.isMeshStandardMaterial?B.environment:null,Re=M===null?y.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:fn,Ie=(Y.isMeshStandardMaterial?H:A).get(Y.envMap||ve),Xe=Y.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Je=!!X.attributes.tangent&&(!!Y.normalMap||Y.anisotropy>0),Pe=!!X.morphAttributes.position,ut=!!X.morphAttributes.normal,Et=!!X.morphAttributes.color,Rt=Ts;Y.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Rt=y.toneMapping);let En=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,gt=En!==void 0?En.length:0,De=_e.get(Y),Fi=p.state.lights;if(ce===!0&&(Ee===!0||E!==v)){let Xn=E===v&&Y.id===_;ae.setState(Y,E,Xn)}let xt=!1;Y.version===De.__version?(De.needsLights&&De.lightsStateVersion!==Fi.state.version||De.outputColorSpace!==Re||k.isBatchedMesh&&De.batching===!1||!k.isBatchedMesh&&De.batching===!0||k.isBatchedMesh&&De.batchingColor===!0&&k.colorTexture===null||k.isBatchedMesh&&De.batchingColor===!1&&k.colorTexture!==null||k.isInstancedMesh&&De.instancing===!1||!k.isInstancedMesh&&De.instancing===!0||k.isSkinnedMesh&&De.skinning===!1||!k.isSkinnedMesh&&De.skinning===!0||k.isInstancedMesh&&De.instancingColor===!0&&k.instanceColor===null||k.isInstancedMesh&&De.instancingColor===!1&&k.instanceColor!==null||k.isInstancedMesh&&De.instancingMorph===!0&&k.morphTexture===null||k.isInstancedMesh&&De.instancingMorph===!1&&k.morphTexture!==null||De.envMap!==Ie||Y.fog===!0&&De.fog!==le||De.numClippingPlanes!==void 0&&(De.numClippingPlanes!==ae.numPlanes||De.numIntersection!==ae.numIntersection)||De.vertexAlphas!==Xe||De.vertexTangents!==Je||De.morphTargets!==Pe||De.morphNormals!==ut||De.morphColors!==Et||De.toneMapping!==Rt||De.morphTargetsCount!==gt)&&(xt=!0):(xt=!0,De.__version=Y.version);let hi=De.currentProgram;xt===!0&&(hi=cc(Y,B,k));let Nr=!1,Un=!1,Ja=!1,It=hi.getUniforms(),Mi=De.uniforms;if(fe.useProgram(hi.program)&&(Nr=!0,Un=!0,Ja=!0),Y.id!==_&&(_=Y.id,Un=!0),Nr||v!==E){fe.buffers.depth.getReversed()?(he.copy(E.projectionMatrix),yx(he),_x(he),It.setValue(D,"projectionMatrix",he)):It.setValue(D,"projectionMatrix",E.projectionMatrix),It.setValue(D,"viewMatrix",E.matrixWorldInverse);let gs=It.map.cameraPosition;gs!==void 0&&gs.setValue(D,qe.setFromMatrixPosition(E.matrixWorld)),be.logarithmicDepthBuffer&&It.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Y.isMeshPhongMaterial||Y.isMeshToonMaterial||Y.isMeshLambertMaterial||Y.isMeshBasicMaterial||Y.isMeshStandardMaterial||Y.isShaderMaterial)&&It.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),v!==E&&(v=E,Un=!0,Ja=!0)}if(k.isSkinnedMesh){It.setOptional(D,k,"bindMatrix"),It.setOptional(D,k,"bindMatrixInverse");let Xn=k.skeleton;Xn&&(Xn.boneTexture===null&&Xn.computeBoneTexture(),It.setValue(D,"boneTexture",Xn.boneTexture,R))}k.isBatchedMesh&&(It.setOptional(D,k,"batchingTexture"),It.setValue(D,"batchingTexture",k._matricesTexture,R),It.setOptional(D,k,"batchingIdTexture"),It.setValue(D,"batchingIdTexture",k._indirectTexture,R),It.setOptional(D,k,"batchingColorTexture"),k._colorsTexture!==null&&It.setValue(D,"batchingColorTexture",k._colorsTexture,R));let Ka=X.morphAttributes;if((Ka.position!==void 0||Ka.normal!==void 0||Ka.color!==void 0)&&We.update(k,X,hi),(Un||De.receiveShadow!==k.receiveShadow)&&(De.receiveShadow=k.receiveShadow,It.setValue(D,"receiveShadow",k.receiveShadow)),Y.isMeshGouraudMaterial&&Y.envMap!==null&&(Mi.envMap.value=Ie,Mi.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),Y.isMeshStandardMaterial&&Y.envMap===null&&B.environment!==null&&(Mi.envMapIntensity.value=B.environmentIntensity),Un&&(It.setValue(D,"toneMappingExposure",y.toneMappingExposure),De.needsLights&&c1(Mi,Ja),le&&Y.fog===!0&&me.refreshFogUniforms(Mi,le),me.refreshMaterialUniforms(Mi,Y,V,q,p.state.transmissionRenderTarget[E.id]),sa.upload(D,Mp(De),Mi,R)),Y.isShaderMaterial&&Y.uniformsNeedUpdate===!0&&(sa.upload(D,Mp(De),Mi,R),Y.uniformsNeedUpdate=!1),Y.isSpriteMaterial&&It.setValue(D,"center",k.center),It.setValue(D,"modelViewMatrix",k.modelViewMatrix),It.setValue(D,"normalMatrix",k.normalMatrix),It.setValue(D,"modelMatrix",k.matrixWorld),Y.isShaderMaterial||Y.isRawShaderMaterial){let Xn=Y.uniformsGroups;for(let gs=0,xs=Xn.length;gs<xs;gs++){let Sp=Xn[gs];z.update(Sp,hi),z.bind(Sp,hi)}}return hi}function c1(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function l1(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(E,B,X){_e.get(E.texture).__webglTexture=B,_e.get(E.depthTexture).__webglTexture=X;let Y=_e.get(E);Y.__hasExternalTextures=!0,Y.__autoAllocateDepthBuffer=X===void 0,Y.__autoAllocateDepthBuffer||se.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Y.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){let X=_e.get(E);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,X=0){M=E,I=B,L=X;let Y=!0,k=null,le=!1,ve=!1;if(E){let Ie=_e.get(E);if(Ie.__useDefaultFramebuffer!==void 0)fe.bindFramebuffer(D.FRAMEBUFFER,null),Y=!1;else if(Ie.__webglFramebuffer===void 0)R.setupRenderTarget(E);else if(Ie.__hasExternalTextures)R.rebindTextures(E,_e.get(E.texture).__webglTexture,_e.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pe=E.depthTexture;if(Ie.__boundDepthTexture!==Pe){if(Pe!==null&&_e.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(E)}}let Xe=E.texture;(Xe.isData3DTexture||Xe.isDataArrayTexture||Xe.isCompressedArrayTexture)&&(ve=!0);let Je=_e.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Je[B])?k=Je[B][X]:k=Je[B],le=!0):E.samples>0&&R.useMultisampledRTT(E)===!1?k=_e.get(E).__webglMultisampledFramebuffer:Array.isArray(Je)?k=Je[X]:k=Je,T.copy(E.viewport),b.copy(E.scissor),C=E.scissorTest}else T.copy(we).multiplyScalar(V).floor(),b.copy($e).multiplyScalar(V).floor(),C=mt;if(fe.bindFramebuffer(D.FRAMEBUFFER,k)&&Y&&fe.drawBuffers(E,k),fe.viewport(T),fe.scissor(b),fe.setScissorTest(C),le){let Ie=_e.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ie.__webglTexture,X)}else if(ve){let Ie=_e.get(E.texture),Xe=B||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ie.__webglTexture,X||0,Xe)}_=-1},this.readRenderTargetPixels=function(E,B,X,Y,k,le,ve){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Re=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Re=Re[ve]),Re){fe.bindFramebuffer(D.FRAMEBUFFER,Re);try{let Ie=E.texture,Xe=Ie.format,Je=Ie.type;if(!be.textureFormatReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(Je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-Y&&X>=0&&X<=E.height-k&&D.readPixels(B,X,Y,k,Qe.convert(Xe),Qe.convert(Je),le)}finally{let Ie=M!==null?_e.get(M).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(E,B,X,Y,k,le,ve){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=_e.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ve!==void 0&&(Re=Re[ve]),Re){let Ie=E.texture,Xe=Ie.format,Je=Ie.type;if(!be.textureFormatReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(Je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-Y&&X>=0&&X<=E.height-k){fe.bindFramebuffer(D.FRAMEBUFFER,Re);let Pe=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Pe),D.bufferData(D.PIXEL_PACK_BUFFER,le.byteLength,D.STREAM_READ),D.readPixels(B,X,Y,k,Qe.convert(Xe),Qe.convert(Je),0);let ut=M!==null?_e.get(M).__webglFramebuffer:null;fe.bindFramebuffer(D.FRAMEBUFFER,ut);let Et=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await vx(D,Et,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Pe),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,le),D.deleteBuffer(Pe),D.deleteSync(Et),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,X=0){E.isTexture!==!0&&(oo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);let Y=Math.pow(2,-X),k=Math.floor(E.image.width*Y),le=Math.floor(E.image.height*Y),ve=B!==null?B.x:0,Re=B!==null?B.y:0;R.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,ve,Re,k,le),fe.unbindTexture()},this.copyTextureToTexture=function(E,B,X=null,Y=null,k=0){E.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture function signature has changed."),Y=arguments[0]||null,E=arguments[1],B=arguments[2],k=arguments[3]||0,X=null);let le,ve,Re,Ie,Xe,Je,Pe,ut,Et,Rt=E.isCompressedTexture?E.mipmaps[k]:E.image;X!==null?(le=X.max.x-X.min.x,ve=X.max.y-X.min.y,Re=X.isBox3?X.max.z-X.min.z:1,Ie=X.min.x,Xe=X.min.y,Je=X.isBox3?X.min.z:0):(le=Rt.width,ve=Rt.height,Re=Rt.depth||1,Ie=0,Xe=0,Je=0),Y!==null?(Pe=Y.x,ut=Y.y,Et=Y.z):(Pe=0,ut=0,Et=0);let En=Qe.convert(B.format),gt=Qe.convert(B.type),De;B.isData3DTexture?(R.setTexture3D(B,0),De=D.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(R.setTexture2DArray(B,0),De=D.TEXTURE_2D_ARRAY):(R.setTexture2D(B,0),De=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,B.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,B.unpackAlignment);let Fi=D.getParameter(D.UNPACK_ROW_LENGTH),xt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),hi=D.getParameter(D.UNPACK_SKIP_PIXELS),Nr=D.getParameter(D.UNPACK_SKIP_ROWS),Un=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Rt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Rt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Ie),D.pixelStorei(D.UNPACK_SKIP_ROWS,Xe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Je);let Ja=E.isDataArrayTexture||E.isData3DTexture,It=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Mi=_e.get(E),Ka=_e.get(B),Xn=_e.get(Mi.__renderTarget),gs=_e.get(Ka.__renderTarget);fe.bindFramebuffer(D.READ_FRAMEBUFFER,Xn.__webglFramebuffer),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,gs.__webglFramebuffer);for(let xs=0;xs<Re;xs++)Ja&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.get(E).__webglTexture,k,Je+xs),E.isDepthTexture?(It&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.get(B).__webglTexture,k,Et+xs),D.blitFramebuffer(Ie,Xe,le,ve,Pe,ut,le,ve,D.DEPTH_BUFFER_BIT,D.NEAREST)):It?D.copyTexSubImage3D(De,k,Pe,ut,Et+xs,Ie,Xe,le,ve):D.copyTexSubImage2D(De,k,Pe,ut,Et+xs,Ie,Xe,le,ve);fe.bindFramebuffer(D.READ_FRAMEBUFFER,null),fe.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else It?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(De,k,Pe,ut,Et,le,ve,Re,En,gt,Rt.data):B.isCompressedArrayTexture?D.compressedTexSubImage3D(De,k,Pe,ut,Et,le,ve,Re,En,Rt.data):D.texSubImage3D(De,k,Pe,ut,Et,le,ve,Re,En,gt,Rt):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,k,Pe,ut,le,ve,En,gt,Rt.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,k,Pe,ut,Rt.width,Rt.height,En,Rt.data):D.texSubImage2D(D.TEXTURE_2D,k,Pe,ut,le,ve,En,gt,Rt);D.pixelStorei(D.UNPACK_ROW_LENGTH,Fi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,hi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Nr),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Un),k===0&&B.generateMipmaps&&D.generateMipmap(De),fe.unbindTexture()},this.copyTextureToTexture3D=function(E,B,X=null,Y=null,k=0){return E.isTexture!==!0&&(oo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,Y=arguments[1]||null,E=arguments[2],B=arguments[3],k=arguments[4]||0),oo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,X,Y,k)},this.initRenderTarget=function(E){_e.get(E).__webglFramebuffer===void 0&&R.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?R.setTextureCube(E,0):E.isData3DTexture?R.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?R.setTexture2DArray(E,0):R.setTexture2D(E,0),fe.unbindTexture()},this.resetState=function(){I=0,L=0,M=null,fe.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var or=class extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},bo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Du,this.updateRanges=[],this.version=0,this.uuid=Zn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,i){e*=this.stride,i*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[i+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(t,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},An=new N,So=class n{constructor(e,t,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,i=this.data.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyMatrix4(e),this.setXYZ(t,An.x,An.y,An.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.applyNormalMatrix(e),this.setXYZ(t,An.x,An.y,An.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)An.fromBufferAttribute(this,t),An.transformDirection(e),this.setXYZ(t,An.x,An.y,An.z);return this}getComponent(e,t){let i=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(i=mi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=_t(i,this.array)),this.data.array[e*this.data.stride+this.offset+t]=i,this}setX(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=_t(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=mi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=mi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=mi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=mi(t,this.array)),t}setXY(e,t,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this}setXYZ(e,t,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=_t(t,this.array),i=_t(i,this.array),s=_t(s,this.array),r=_t(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new At(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new n(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Mm=new N,bm=new it,Sm=new it,p2=new N,Am=new ke,Rc=new N,Gh=new zn,wm=new ke,Wh=new da,tl=class extends Ct{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cp,this.bindMatrix=new ke,this.bindMatrixInverse=new ke,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Kn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rc),this.boundingBox.expandByPoint(Rc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new zn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let i=0;i<t.count;i++)this.getVertexPosition(i,Rc),this.boundingSphere.expandByPoint(Rc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let i=this.material,s=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Gh.copy(this.boundingSphere),Gh.applyMatrix4(s),e.ray.intersectsSphere(Gh)!==!1&&(wm.copy(s).invert(),Wh.copy(e.ray).applyMatrix4(wm),!(this.boundingBox!==null&&Wh.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Wh)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new it,t=this.geometry.attributes.skinWeight;for(let i=0,s=t.count;i<s;i++){e.fromBufferAttribute(t,i);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(i,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cp?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===k1?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let i=this.skeleton,s=this.geometry;bm.fromBufferAttribute(s.attributes.skinIndex,e),Sm.fromBufferAttribute(s.attributes.skinWeight,e),Mm.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let a=Sm.getComponent(r);if(a!==0){let o=bm.getComponent(r);Am.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),t.addScaledVector(p2.copy(Mm).applyMatrix4(Am),a)}}return t.applyMatrix4(this.bindMatrixInverse)}},Ao=class extends Ht{constructor(){super(),this.isBone=!0,this.type="Bone"}},es=class extends Qt{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Pt,h=Pt,u,f){super(null,a,o,c,l,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Tm=new ke,m2=new ke,nl=class n{constructor(e=[],t=[]){this.uuid=Zn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,s=this.bones.length;i<s;i++)this.boneInverses.push(new ke)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let i=new ke;this.bones[e]&&i.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&i.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let i=this.bones[e];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){let e=this.bones,t=this.boneInverses,i=this.boneMatrices,s=this.boneTexture;for(let r=0,a=e.length;r<a;r++){let o=e[r]?e[r].matrixWorld:m2;Tm.multiplyMatrices(o,t[r]),Tm.toArray(i,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new n(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let i=new es(t,e,e,jn,gi);return i.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=i,this}getBoneByName(e){for(let t=0,i=this.bones.length;t<i;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let i=0,s=e.bones.length;i<s;i++){let r=e.bones[i],a=t[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new Ao),this.bones.push(a),this.boneInverses.push(new ke().fromArray(e.boneInverses[i]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,i=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let a=t[s];e.bones.push(a.uuid);let o=i[s];e.boneInverses.push(o.toArray())}return e}},xi=class extends At{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},jr=new ke,Em=new ke,Ic=[],Cm=new Kn,g2=new ke,io=new Ct,so=new zn,il=class extends Ct{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,g2)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Kn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jr),Cm.copy(e.boundingBox).applyMatrix4(jr),this.boundingBox.union(Cm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,jr),so.copy(e.boundingSphere).applyMatrix4(jr),this.boundingSphere.union(so)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){let i=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(i),e.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,jr),Em.multiplyMatrices(i,jr),io.matrixWorld=Em,io.raycast(e,Ic);for(let a=0,o=Ic.length;a<o;a++){let c=Ic[a];c.instanceId=r,c.object=this,t.push(c)}Ic.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new xi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new es(new Float32Array(s*this.count),s,this.count,Tf,gi));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<i.length;l++)a+=i[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;r[c]=o,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var wo=class extends Bn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},sl=new N,rl=new N,Rm=new ke,ro=new da,Pc=new zn,qh=new N,Im=new N,ga=class extends Ht{constructor(e=new Zt,t=new wo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let s=1,r=t.count;s<r;s++)sl.fromBufferAttribute(t,s-1),rl.fromBufferAttribute(t,s),i[s]=i[s-1],i[s]+=sl.distanceTo(rl);e.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pc.copy(i.boundingSphere),Pc.applyMatrix4(s),Pc.radius+=r,e.ray.intersectsSphere(Pc)===!1)return;Rm.copy(s).invert(),ro.copy(e.ray).applyMatrix4(Rm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){let d=Math.max(0,a.start),m=Math.min(h.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=h.getX(x),w=h.getX(x+1),S=Lc(this,e,ro,c,p,w);S&&t.push(S)}if(this.isLineLoop){let x=h.getX(m-1),g=h.getX(d),p=Lc(this,e,ro,c,x,g);p&&t.push(p)}}else{let d=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let x=d,g=m-1;x<g;x+=l){let p=Lc(this,e,ro,c,x,x+1);p&&t.push(p)}if(this.isLineLoop){let x=Lc(this,e,ro,c,m-1,d);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Lc(n,e,t,i,s,r){let a=n.geometry.attributes.position;if(sl.fromBufferAttribute(a,s),rl.fromBufferAttribute(a,r),t.distanceSqToSegment(sl,rl,qh,Im)>i)return;qh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(qh);if(!(c<e.near||c>e.far))return{distance:c,point:Im.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}var Pm=new N,Lm=new N,al=class extends ga{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let s=0,r=t.count;s<r;s+=2)Pm.fromBufferAttribute(t,s),Lm.fromBufferAttribute(t,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+Pm.distanceTo(Lm);e.setAttribute("lineDistance",new Bt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ol=class extends ga{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},To=class extends Bn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Dm=new ke,Zu=new da,Dc=new zn,Nc=new N,xa=class extends Ht{constructor(e=new Zt,t=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Dc.copy(i.boundingSphere),Dc.applyMatrix4(s),Dc.radius+=r,e.ray.intersectsSphere(Dc)===!1)return;Dm.copy(s).invert(),Zu.copy(e.ray).applyMatrix4(Dm);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,u=i.attributes.position;if(l!==null){let f=Math.max(0,a.start),d=Math.min(l.count,a.start+a.count);for(let m=f,x=d;m<x;m++){let g=l.getX(m);Nc.fromBufferAttribute(u,g),Nm(Nc,g,c,s,e,t,this)}}else{let f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let m=f,x=d;m<x;m++)Nc.fromBufferAttribute(u,m),Nm(Nc,m,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nm(n,e,t,i,s,r,a){let o=Zu.distanceSqToPoint(n);if(o<t){let c=new N;Zu.closestPointToPoint(n,c),c.applyMatrix4(i);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var Qn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){let t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let i=this.getLengths(),s=0,r=i.length,a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new re:new N);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){let i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t){let i=new N,s=[],r=[],a=[],o=new N,c=new ke;for(let d=0;d<=e;d++){let m=d/e;s[d]=this.getTangentAt(m,new N)}r[0]=new N,a[0]=new N;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),f<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=e;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(hn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(c.makeRotationAxis(o,m))}a[d].crossVectors(s[d],r[d])}if(t===!0){let d=Math.acos(hn(r[0].dot(r[e]),-1,1));d/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(d=-d);for(let m=1;m<=e;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],d*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Eo=class extends Qn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new re){let i=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+e*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ju=class extends Eo{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Df(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let f=(a-r)/l-(o-r)/(l+h)+(o-a)/h,d=(o-a)/h-(c-a)/(h+u)+(c-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){let a=r*r,o=a*r;return n+e*r+t*a+i*o}}}var Uc=new N,Xh=new Df,Yh=new Df,$h=new Df,Ku=class extends Qn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new N){let i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Uc.subVectors(s[0],s[1]).add(s[0]),l=Uc);let u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Uc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Uc),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),x=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);x<1e-4&&(x=1),m<1e-4&&(m=x),g<1e-4&&(g=x),Xh.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,x,g),Yh.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,x,g),$h.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,x,g)}else this.curveType==="catmullrom"&&(Xh.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),Yh.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),$h.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return i.set(Xh.calc(c),Yh.calc(c),$h.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new N().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Um(n,e,t,i,s){let r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function x2(n,e){let t=1-n;return t*t*e}function v2(n,e){return 2*(1-n)*n*e}function y2(n,e){return n*n*e}function po(n,e,t,i){return x2(n,e)+v2(n,t)+y2(n,i)}function _2(n,e){let t=1-n;return t*t*t*e}function M2(n,e){let t=1-n;return 3*t*t*n*e}function b2(n,e){return 3*(1-n)*n*n*e}function S2(n,e){return n*n*n*e}function mo(n,e,t,i,s){return _2(n,e)+M2(n,t)+b2(n,i)+S2(n,s)}var cl=class extends Qn{constructor(e=new re,t=new re,i=new re,s=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(mo(e,s.x,r.x,a.x,o.x),mo(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qu=class extends Qn{constructor(e=new N,t=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(mo(e,s.x,r.x,a.x,o.x),mo(e,s.y,r.y,a.y,o.y),mo(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ll=class extends Qn{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ef=class extends Qn{constructor(e=new N,t=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new N){let i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new N){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends Qn{constructor(e=new re,t=new re,i=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new re){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(po(e,s.x,r.x,a.x),po(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},tf=class extends Qn{constructor(e=new N,t=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new N){let i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(po(e,s.x,r.x,a.x),po(e,s.y,r.y,a.y),po(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ul=class extends Qn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Um(o,c.x,l.x,h.x,u.x),Um(o,c.y,l.y,h.y,u.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){let s=e.points[t];this.points.push(new re().fromArray(s))}return this}},nf=Object.freeze({__proto__:null,ArcCurve:Ju,CatmullRomCurve3:Ku,CubicBezierCurve:cl,CubicBezierCurve3:Qu,EllipseCurve:Eo,LineCurve:ll,LineCurve3:ef,QuadraticBezierCurve:hl,QuadraticBezierCurve3:tf,SplineCurve:ul}),sf=class extends Qn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new nf[i](t,e))}return this}getPoint(e,t){let i=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){let s=e.curves[t];this.curves.push(new nf[s.type]().fromJSON(s))}return this}},fl=class extends sf{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let i=new ll(this.currentPoint.clone(),new re(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){let r=new hl(this.currentPoint.clone(),new re(e,t),new re(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){let o=new cl(this.currentPoint.clone(),new re(e,t),new re(i,s),new re(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),i=new ul(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){let l=new Eo(e,t,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var cr=class n extends Zt{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],m=0,x=[],g=i/2,p=0;w(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function w(){let y=new N,U=new N,I=0,L=(t-e)/i;for(let M=0;M<=r;M++){let _=[],v=M/r,T=v*(t-e)+e;for(let b=0;b<=s;b++){let C=b/s,P=C*c+o,F=Math.sin(P),O=Math.cos(P);U.x=T*F,U.y=-v*i+g,U.z=T*O,u.push(U.x,U.y,U.z),y.set(F,L,O).normalize(),f.push(y.x,y.y,y.z),d.push(C,1-v),_.push(m++)}x.push(_)}for(let M=0;M<s;M++)for(let _=0;_<r;_++){let v=x[_][M],T=x[_+1][M],b=x[_+1][M+1],C=x[_][M+1];(e>0||_!==0)&&(h.push(v,T,C),I+=3),(t>0||_!==r-1)&&(h.push(T,b,C),I+=3)}l.addGroup(p,I,0),p+=I}function S(y){let U=m,I=new re,L=new N,M=0,_=y===!0?e:t,v=y===!0?1:-1;for(let b=1;b<=s;b++)u.push(0,g*v,0),f.push(0,v,0),d.push(.5,.5),m++;let T=m;for(let b=0;b<=s;b++){let P=b/s*c+o,F=Math.cos(P),O=Math.sin(P);L.x=_*O,L.y=g*v,L.z=_*F,u.push(L.x,L.y,L.z),f.push(0,v,0),I.x=F*.5+.5,I.y=O*.5*v+.5,d.push(I.x,I.y),m++}for(let b=0;b<s;b++){let C=U+b,P=T+b;y===!0?h.push(P,P+1,C):h.push(P+1,P,C),M+=3}l.addGroup(p,M,y===!0?1:2),p+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var rf=class n extends Zt{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};let r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(w){let S=new N,y=new N,U=new N;for(let I=0;I<t.length;I+=3)d(t[I+0],S),d(t[I+1],y),d(t[I+2],U),c(S,y,U,w)}function c(w,S,y,U){let I=U+1,L=[];for(let M=0;M<=I;M++){L[M]=[];let _=w.clone().lerp(y,M/I),v=S.clone().lerp(y,M/I),T=I-M;for(let b=0;b<=T;b++)b===0&&M===I?L[M][b]=_:L[M][b]=_.clone().lerp(v,b/T)}for(let M=0;M<I;M++)for(let _=0;_<2*(I-M)-1;_++){let v=Math.floor(_/2);_%2===0?(f(L[M][v+1]),f(L[M+1][v]),f(L[M][v])):(f(L[M][v+1]),f(L[M+1][v+1]),f(L[M+1][v]))}}function l(w){let S=new N;for(let y=0;y<r.length;y+=3)S.x=r[y+0],S.y=r[y+1],S.z=r[y+2],S.normalize().multiplyScalar(w),r[y+0]=S.x,r[y+1]=S.y,r[y+2]=S.z}function h(){let w=new N;for(let S=0;S<r.length;S+=3){w.x=r[S+0],w.y=r[S+1],w.z=r[S+2];let y=g(w)/2/Math.PI+.5,U=p(w)/Math.PI+.5;a.push(y,1-U)}m(),u()}function u(){for(let w=0;w<a.length;w+=6){let S=a[w+0],y=a[w+2],U=a[w+4],I=Math.max(S,y,U),L=Math.min(S,y,U);I>.9&&L<.1&&(S<.2&&(a[w+0]+=1),y<.2&&(a[w+2]+=1),U<.2&&(a[w+4]+=1))}}function f(w){r.push(w.x,w.y,w.z)}function d(w,S){let y=w*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function m(){let w=new N,S=new N,y=new N,U=new N,I=new re,L=new re,M=new re;for(let _=0,v=0;_<r.length;_+=9,v+=6){w.set(r[_+0],r[_+1],r[_+2]),S.set(r[_+3],r[_+4],r[_+5]),y.set(r[_+6],r[_+7],r[_+8]),I.set(a[v+0],a[v+1]),L.set(a[v+2],a[v+3]),M.set(a[v+4],a[v+5]),U.copy(w).add(S).add(y).divideScalar(3);let T=g(U);x(I,v+0,w,T),x(L,v+2,S,T),x(M,v+4,y,T)}}function x(w,S,y,U){U<0&&w.x===1&&(a[S]=w.x-1),y.x===0&&y.z===0&&(a[S]=U/2/Math.PI+.5)}function g(w){return Math.atan2(w.z,-w.x)}function p(w){return Math.atan2(-w.y,Math.sqrt(w.x*w.x+w.z*w.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.vertices,e.indices,e.radius,e.details)}};var Co=class extends fl{constructor(e){super(e),this.uuid=Zn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){let s=e.holes[t];this.holes.push(new fl().fromJSON(s))}return this}},A2={triangulate:function(n,e,t=2){let i=e&&e.length,s=i?e[0]*t:n.length,r=p0(n,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,f,d;if(i&&(r=R2(n,e,r,t)),n.length>80*t){o=l=n[0],c=h=n[1];for(let m=t;m<s;m+=t)u=n[m],f=n[m+1],u<o&&(o=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-o,h-c),d=d!==0?32767/d:0}return Ro(r,a,t,o,c,d,0),a}};function p0(n,e,t,i,s){let r,a;if(s===k2(n,e,t,i)>0)for(r=e;r<t;r+=i)a=Om(r,n[r],n[r+1],a);else for(r=t-i;r>=e;r-=i)a=Om(r,n[r],n[r+1],a);return a&&El(a,a.next)&&(Po(a),a=a.next),a}function lr(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(El(t,t.next)||zt(t.prev,t,t.next)===0)){if(Po(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Ro(n,e,t,i,s,r,a){if(!n)return;!a&&r&&N2(n,i,s,r);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?T2(n,i,s,r):w2(n)){e.push(c.i/t|0),e.push(n.i/t|0),e.push(l.i/t|0),Po(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=E2(lr(n),e,t),Ro(n,e,t,i,s,r,2)):a===2&&C2(n,e,t,i,s,r):Ro(lr(n),e,t,i,s,r,1);break}}}function w2(n){let e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;let s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,f=s>r?s>a?s:a:r>a?r:a,d=o>c?o>l?o:l:c>l?c:l,m=i.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&ea(s,o,r,c,a,l,m.x,m.y)&&zt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function T2(n,e,t,i){let s=n.prev,r=n,a=n.next;if(zt(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,f=a.y,d=o<c?o<l?o:l:c<l?c:l,m=h<u?h<f?h:f:u<f?u:f,x=o>c?o>l?o:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,p=af(d,m,e,t,i),w=af(x,g,e,t,i),S=n.prevZ,y=n.nextZ;for(;S&&S.z>=p&&y&&y.z<=w;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&ea(o,h,c,u,l,f,S.x,S.y)&&zt(S.prev,S,S.next)>=0||(S=S.prevZ,y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&ea(o,h,c,u,l,f,y.x,y.y)&&zt(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;S&&S.z>=p;){if(S.x>=d&&S.x<=x&&S.y>=m&&S.y<=g&&S!==s&&S!==a&&ea(o,h,c,u,l,f,S.x,S.y)&&zt(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;y&&y.z<=w;){if(y.x>=d&&y.x<=x&&y.y>=m&&y.y<=g&&y!==s&&y!==a&&ea(o,h,c,u,l,f,y.x,y.y)&&zt(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function E2(n,e,t){let i=n;do{let s=i.prev,r=i.next.next;!El(s,r)&&m0(s,i,i.next,r)&&Io(s,r)&&Io(r,s)&&(e.push(s.i/t|0),e.push(i.i/t|0),e.push(r.i/t|0),Po(i),Po(i.next),i=n=r),i=i.next}while(i!==n);return lr(i)}function C2(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&F2(a,o)){let c=g0(a,o);a=lr(a,a.next),c=lr(c,c.next),Ro(a,e,t,i,s,r,0),Ro(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function R2(n,e,t,i){let s=[],r,a,o,c,l;for(r=0,a=e.length;r<a;r++)o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=p0(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push(O2(l));for(s.sort(I2),r=0;r<s.length;r++)t=P2(s[r],t);return t}function I2(n,e){return n.x-e.x}function P2(n,e){let t=L2(n,e);if(!t)return e;let i=g0(t,n);return lr(i,i.next),lr(t,t.next)}function L2(n,e){let t=e,i=-1/0,s,r=n.x,a=n.y;do{if(a<=t.y&&a>=t.next.y&&t.next.y!==t.y){let f=t.x+(a-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=r&&f>i&&(i=f,s=t.x<t.next.x?t:t.next,f===r))return s}t=t.next}while(t!==e);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;t=s;do r>=t.x&&t.x>=c&&r!==t.x&&ea(a<l?r:i,a,c,l,a<l?i:r,a,t.x,t.y)&&(u=Math.abs(a-t.y)/(r-t.x),Io(t,n)&&(u<h||u===h&&(t.x>s.x||t.x===s.x&&D2(s,t)))&&(s=t,h=u)),t=t.next;while(t!==o);return s}function D2(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function N2(n,e,t,i){let s=n;do s.z===0&&(s.z=af(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,U2(s)}function U2(n){let e,t,i,s,r,a,o,c,l=1;do{for(t=n,n=null,r=null,a=0;t;){for(a++,i=t,o=0,e=0;e<l&&(o++,i=i.nextZ,!!i);e++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||t.z<=i.z)?(s=t,t=t.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;t=i}r.nextZ=null,l*=2}while(a>1);return n}function af(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function O2(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ea(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function F2(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!z2(n,e)&&(Io(n,e)&&Io(e,n)&&B2(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||El(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function El(n,e){return n.x===e.x&&n.y===e.y}function m0(n,e,t,i){let s=Fc(zt(n,e,t)),r=Fc(zt(n,e,i)),a=Fc(zt(t,i,n)),o=Fc(zt(t,i,e));return!!(s!==r&&a!==o||s===0&&Oc(n,t,e)||r===0&&Oc(n,i,e)||a===0&&Oc(t,n,i)||o===0&&Oc(t,e,i))}function Oc(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function Fc(n){return n>0?1:n<0?-1:0}function z2(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&m0(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Io(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function B2(n,e){let t=n,i=!1,s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function g0(n,e){let t=new of(n.i,n.x,n.y),i=new of(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function Om(n,e,t,i){let s=new of(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Po(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function of(n,e,t){this.i=n,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function k2(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var go=class n{static area(e){let t=e.length,i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],s=[],r=[];Fm(e),zm(i,e);let a=e.length;t.forEach(Fm);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,zm(i,t[c]);let o=A2.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Fm(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function zm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var dl=class n extends Zt{constructor(e=new Co([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){let l=e[o];a(l)}this.setAttribute("position",new Bt(s,3)),this.setAttribute("uv",new Bt(r,2)),this.computeVertexNormals();function a(o){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,w=t.UVGenerator!==void 0?t.UVGenerator:V2,S,y=!1,U,I,L,M;p&&(S=p.getSpacedPoints(h),y=!0,f=!1,U=p.computeFrenetFrames(h,!1),I=new N,L=new N,M=new N),f||(g=0,d=0,m=0,x=0);let _=o.extractPoints(l),v=_.shape,T=_.holes;if(!go.isClockWise(v)){v=v.reverse();for(let ee=0,oe=T.length;ee<oe;ee++){let D=T[ee];go.isClockWise(D)&&(T[ee]=D.reverse())}}let C=go.triangulateShape(v,T),P=v;for(let ee=0,oe=T.length;ee<oe;ee++){let D=T[ee];v=v.concat(D)}function F(ee,oe,D){return oe||console.error("THREE.ExtrudeGeometry: vec does not exist"),ee.clone().addScaledVector(oe,D)}let O=v.length,q=C.length;function V(ee,oe,D){let Le,se,be,fe=ee.x-oe.x,Oe=ee.y-oe.y,_e=D.x-ee.x,R=D.y-ee.y,A=fe*fe+Oe*Oe,H=fe*R-Oe*_e;if(Math.abs(H)>Number.EPSILON){let j=Math.sqrt(A),ne=Math.sqrt(_e*_e+R*R),Z=oe.x-Oe/j,Ce=oe.y+fe/j,me=D.x-R/ne,Me=D.y+_e/ne,rt=((me-Z)*R-(Me-Ce)*_e)/(fe*R-Oe*_e);Le=Z+fe*rt-ee.x,se=Ce+Oe*rt-ee.y;let ae=Le*Le+se*se;if(ae<=2)return new re(Le,se);be=Math.sqrt(ae/2)}else{let j=!1;fe>Number.EPSILON?_e>Number.EPSILON&&(j=!0):fe<-Number.EPSILON?_e<-Number.EPSILON&&(j=!0):Math.sign(Oe)===Math.sign(R)&&(j=!0),j?(Le=-Oe,se=fe,be=Math.sqrt(A)):(Le=fe,se=Oe,be=Math.sqrt(A/2))}return new re(Le/be,se/be)}let ie=[];for(let ee=0,oe=P.length,D=oe-1,Le=ee+1;ee<oe;ee++,D++,Le++)D===oe&&(D=0),Le===oe&&(Le=0),ie[ee]=V(P[ee],P[D],P[Le]);let de=[],we,$e=ie.concat();for(let ee=0,oe=T.length;ee<oe;ee++){let D=T[ee];we=[];for(let Le=0,se=D.length,be=se-1,fe=Le+1;Le<se;Le++,be++,fe++)be===se&&(be=0),fe===se&&(fe=0),we[Le]=V(D[Le],D[be],D[fe]);de.push(we),$e=$e.concat(we)}for(let ee=0;ee<g;ee++){let oe=ee/g,D=d*Math.cos(oe*Math.PI/2),Le=m*Math.sin(oe*Math.PI/2)+x;for(let se=0,be=P.length;se<be;se++){let fe=F(P[se],ie[se],Le);he(fe.x,fe.y,-D)}for(let se=0,be=T.length;se<be;se++){let fe=T[se];we=de[se];for(let Oe=0,_e=fe.length;Oe<_e;Oe++){let R=F(fe[Oe],we[Oe],Le);he(R.x,R.y,-D)}}}let mt=m+x;for(let ee=0;ee<O;ee++){let oe=f?F(v[ee],$e[ee],mt):v[ee];y?(L.copy(U.normals[0]).multiplyScalar(oe.x),I.copy(U.binormals[0]).multiplyScalar(oe.y),M.copy(S[0]).add(L).add(I),he(M.x,M.y,M.z)):he(oe.x,oe.y,0)}for(let ee=1;ee<=h;ee++)for(let oe=0;oe<O;oe++){let D=f?F(v[oe],$e[oe],mt):v[oe];y?(L.copy(U.normals[ee]).multiplyScalar(D.x),I.copy(U.binormals[ee]).multiplyScalar(D.y),M.copy(S[ee]).add(L).add(I),he(M.x,M.y,M.z)):he(D.x,D.y,u/h*ee)}for(let ee=g-1;ee>=0;ee--){let oe=ee/g,D=d*Math.cos(oe*Math.PI/2),Le=m*Math.sin(oe*Math.PI/2)+x;for(let se=0,be=P.length;se<be;se++){let fe=F(P[se],ie[se],Le);he(fe.x,fe.y,u+D)}for(let se=0,be=T.length;se<be;se++){let fe=T[se];we=de[se];for(let Oe=0,_e=fe.length;Oe<_e;Oe++){let R=F(fe[Oe],we[Oe],Le);y?he(R.x,R.y+S[h-1].y,S[h-1].x+D):he(R.x,R.y,u+D)}}}J(),ce();function J(){let ee=s.length/3;if(f){let oe=0,D=O*oe;for(let Le=0;Le<q;Le++){let se=C[Le];Ne(se[2]+D,se[1]+D,se[0]+D)}oe=h+g*2,D=O*oe;for(let Le=0;Le<q;Le++){let se=C[Le];Ne(se[0]+D,se[1]+D,se[2]+D)}}else{for(let oe=0;oe<q;oe++){let D=C[oe];Ne(D[2],D[1],D[0])}for(let oe=0;oe<q;oe++){let D=C[oe];Ne(D[0]+O*h,D[1]+O*h,D[2]+O*h)}}i.addGroup(ee,s.length/3-ee,0)}function ce(){let ee=s.length/3,oe=0;Ee(P,oe),oe+=P.length;for(let D=0,Le=T.length;D<Le;D++){let se=T[D];Ee(se,oe),oe+=se.length}i.addGroup(ee,s.length/3-ee,1)}function Ee(ee,oe){let D=ee.length;for(;--D>=0;){let Le=D,se=D-1;se<0&&(se=ee.length-1);for(let be=0,fe=h+g*2;be<fe;be++){let Oe=O*be,_e=O*(be+1),R=oe+Le+Oe,A=oe+se+Oe,H=oe+se+_e,j=oe+Le+_e;qe(R,A,H,j)}}}function he(ee,oe,D){c.push(ee),c.push(oe),c.push(D)}function Ne(ee,oe,D){Be(ee),Be(oe),Be(D);let Le=s.length/3,se=w.generateTopUV(i,s,Le-3,Le-2,Le-1);lt(se[0]),lt(se[1]),lt(se[2])}function qe(ee,oe,D,Le){Be(ee),Be(oe),Be(Le),Be(oe),Be(D),Be(Le);let se=s.length/3,be=w.generateSideWallUV(i,s,se-6,se-3,se-2,se-1);lt(be[0]),lt(be[1]),lt(be[3]),lt(be[1]),lt(be[2]),lt(be[3])}function Be(ee){s.push(c[ee*3+0]),s.push(c[ee*3+1]),s.push(c[ee*3+2])}function lt(ee){r.push(ee.x),r.push(ee.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return H2(t,i,e)}static fromJSON(e,t){let i=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];i.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new nf[s.type]().fromJSON(s)),new n(i,e.options)}},V2={generateTopUV:function(n,e,t,i,s){let r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new re(r,a),new re(o,c),new re(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){let a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],u=e[i*3+2],f=e[s*3],d=e[s*3+1],m=e[s*3+2],x=e[r*3],g=e[r*3+1],p=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new re(a,1-c),new re(l,1-u),new re(f,1-m),new re(x,1-p)]:[new re(o,1-c),new re(h,1-u),new re(d,1-m),new re(g,1-p)]}};function H2(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var pl=class n extends rf{constructor(e=1,t=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new n(e.radius,e.detail)}};var ml=class n extends Zt{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new N,f=new N,d=[],m=[],x=[],g=[];for(let p=0;p<=i;p++){let w=[],S=p/i,y=0;p===0&&a===0?y=.5/t:p===i&&c===Math.PI&&(y=-.5/t);for(let U=0;U<=t;U++){let I=U/t;u.x=-e*Math.cos(s+I*r)*Math.sin(a+S*o),u.y=e*Math.cos(a+S*o),u.z=e*Math.sin(s+I*r)*Math.sin(a+S*o),m.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),g.push(I+y,1-S),w.push(l++)}h.push(w)}for(let p=0;p<i;p++)for(let w=0;w<t;w++){let S=h[p][w+1],y=h[p][w],U=h[p+1][w],I=h[p+1][w+1];(p!==0||a>0)&&d.push(S,y,I),(p!==i-1||c<Math.PI)&&d.push(y,U,I)}this.setIndex(d),this.setAttribute("position",new Bt(m,3)),this.setAttribute("normal",new Bt(x,3)),this.setAttribute("uv",new Bt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var va=class extends Bn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=n0,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},kn=class extends va{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return hn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function zc(n,e,t){return!n||!t&&n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function G2(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function W2(n){function e(s,r){return n[s]-n[r]}let t=n.length,i=new Array(t);for(let s=0;s!==t;++s)i[s]=s;return i.sort(e),i}function Bm(n,e,t){let i=n.length,s=new n.constructor(i);for(let r=0,a=0;a!==i;++r){let o=t[r]*e;for(let c=0;c!==e;++c)s[a++]=n[o+c]}return s}function x0(n,e,t,i){let s=1,r=n[0];for(;r!==void 0&&r[i]===void 0;)r=n[s++];if(r===void 0)return;let a=r[i];if(a!==void 0)if(Array.isArray(a))do a=r[i],a!==void 0&&(e.push(r.time),t.push.apply(t,a)),r=n[s++];while(r!==void 0);else if(a.toArray!==void 0)do a=r[i],a!==void 0&&(e.push(r.time),a.toArray(t,t.length)),r=n[s++];while(r!==void 0);else do a=r[i],a!==void 0&&(e.push(r.time),t.push(a)),r=n[s++];while(r!==void 0)}var Cs=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];e:{t:{let a;n:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break t}a=t.length;break n}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=t[--i-1],e>=r)break t}a=i,i=0;break n}break e}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cf=class extends Cs{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jr,endingEnd:Jr}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Kr:r=e,o=2*t-i;break;case Wc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Kr:a=e,c=2*i-t;break;case Wc:a=1,c=i+s[1]-s[0];break;default:a=e-1,c=t}let l=(i-t)*.5,h=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(i-t)/(s-t),x=m*m,g=x*m,p=-f*g+2*f*x-f*m,w=(1+f)*g+(-1.5-2*f)*x+(-.5+f)*m+1,S=(-1-d)*g+(1.5+d)*x+.5*m,y=d*g-d*x;for(let U=0;U!==o;++U)r[U]=p*a[h+U]+w*a[l+U]+S*a[c+U]+y*a[u+U];return r}},gl=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=e*o,l=c-o,h=(i-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[l+f]*u+a[c+f]*h;return r}},lf=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ei=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=zc(t,this.TimeBufferType),this.values=zc(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:zc(e.times,Array),values:zc(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new lf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cf(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ha:t=this.InterpolantFactoryMethodDiscrete;break;case ua:t=this.InterpolantFactoryMethodLinear;break;case gh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ha;case this.InterpolantFactoryMethodLinear:return ua;case this.InterpolantFactoryMethodSmooth:return gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),e=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),e=!1;break}a=c}if(s!==void 0&&G2(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===gh,r=e.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=e[o],h=e[o+1];if(l!==h&&(o!==1||l!==e[0]))if(s)c=!0;else{let u=o*i,f=u-i,d=u+i;for(let m=0;m!==i;++m){let x=t[u+m];if(x!==t[f+m]||x!==t[d+m]){c=!0;break}}}if(c){if(o!==a){e[a]=e[o];let u=o*i,f=a*i;for(let d=0;d!==i;++d)t[f+d]=t[u+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)t[c+l]=t[o+l];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};ei.prototype.TimeBufferType=Float32Array;ei.prototype.ValueBufferType=Float32Array;ei.prototype.DefaultInterpolation=ua;var Rs=class extends ei{constructor(e,t,i){super(e,t,i)}};Rs.prototype.ValueTypeName="bool";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=ha;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var xl=class extends ei{};xl.prototype.ValueTypeName="color";var ts=class extends ei{};ts.prototype.ValueTypeName="number";var hf=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-t)/(s-t),l=e*o;for(let h=l+o;l!==h;l+=4)Ut.slerpFlat(r,0,a,l-o,a,l,c);return r}},ns=class extends ei{InterpolantFactoryMethodLinear(e){return new hf(this.times,this.values,this.getValueSize(),e)}};ns.prototype.ValueTypeName="quaternion";ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Is=class extends ei{constructor(e,t,i){super(e,t,i)}};Is.prototype.ValueTypeName="string";Is.prototype.ValueBufferType=Array;Is.prototype.DefaultInterpolation=ha;Is.prototype.InterpolantFactoryMethodLinear=void 0;Is.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends ei{};is.prototype.ValueTypeName="vector";var ya=class{constructor(e="",t=-1,i=[],s=If){this.name=e,this.tracks=i,this.duration=t,this.blendMode=s,this.uuid=Zn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],i=e.tracks,s=1/(e.fps||1);for(let a=0,o=i.length;a!==o;++a)t.push(X2(i[a]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],i=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,a=i.length;r!==a;++r)t.push(ei.toJSON(i[r]));return s}static CreateFromMorphTargetSequence(e,t,i,s){let r=t.length,a=[];for(let o=0;o<r;o++){let c=[],l=[];c.push((o+r-1)%r,o,(o+1)%r),l.push(0,1,0);let h=W2(c);c=Bm(c,1,h),l=Bm(l,1,h),!s&&c[0]===0&&(c.push(r),l.push(l[0])),a.push(new ts(".morphTargetInfluences["+t[o].name+"]",c,l).scale(1/i))}return new this(e,-1,a)}static findByName(e,t){let i=e;if(!Array.isArray(e)){let s=e;i=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<i.length;s++)if(i[s].name===t)return i[s];return null}static CreateClipsFromMorphTargetSequences(e,t,i){let s={},r=/^([\w-]*?)([\d]+)$/;for(let o=0,c=e.length;o<c;o++){let l=e[o],h=l.name.match(r);if(h&&h.length>1){let u=h[1],f=s[u];f||(s[u]=f=[]),f.push(l)}}let a=[];for(let o in s)a.push(this.CreateFromMorphTargetSequence(o,s[o],t,i));return a}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let i=function(u,f,d,m,x){if(d.length!==0){let g=[],p=[];x0(d,g,p,m),g.length!==0&&x.push(new u(f,g,p))}},s=[],r=e.name||"default",a=e.fps||30,o=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let x=0;x<f[m].morphTargets.length;x++)d[f[m].morphTargets[x]]=-1;for(let x in d){let g=[],p=[];for(let w=0;w!==f[m].morphTargets.length;++w){let S=f[m];g.push(S.time),p.push(S.morphTarget===x?1:0)}s.push(new ts(".morphTargetInfluence["+x+"]",g,p))}c=d.length*a}else{let d=".bones["+t[u].name+"]";i(is,d+".position",f,"pos",s),i(ns,d+".quaternion",f,"rot",s),i(is,d+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,o)}resetDuration(){let e=this.tracks,t=0;for(let i=0,s=e.length;i!==s;++i){let r=this.tracks[i];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function q2(n){switch(n.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return ts;case"vector":case"vector2":case"vector3":case"vector4":return is;case"color":return xl;case"quaternion":return ns;case"bool":case"boolean":return Rs;case"string":return Is}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+n)}function X2(n){if(n.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=q2(n.type);if(n.times===void 0){let t=[],i=[];x0(n.keys,t,i,"value"),n.times=t,n.values=i}return e.parse!==void 0?e.parse(n):new e(n.name,n.times,n.values,n.interpolation)}var As={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},uf=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Y2=new uf,ss=class{constructor(e){this.manager=e!==void 0?e:Y2,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var Gi={},ff=class extends Error{constructor(e,t){super(e),this.response=t}},Lo=class extends ss{constructor(e){super(e)}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=As.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(Gi[e]!==void 0){Gi[e].push({onLoad:t,onProgress:i,onError:s});return}Gi[e]=[],Gi[e].push({onLoad:t,onProgress:i,onError:s});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Gi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,x=0,g=new ReadableStream({start(p){w();function w(){u.read().then(({done:S,value:y})=>{if(S)p.close();else{x+=y.byteLength;let U=new ProgressEvent("progress",{lengthComputable:m,loaded:x,total:d});for(let I=0,L=h.length;I<L;I++){let M=h[I];M.onProgress&&M.onProgress(U)}p.enqueue(y),w()}},S=>{p.error(S)})}}});return new Response(g)}else throw new ff(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(o),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{As.add(e,l);let h=Gi[e];delete Gi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Gi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Gi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var df=class extends ss{constructor(e){super(e)}load(e,t,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=As.get(e);if(a!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a;let o=_o("img");function c(){h(),As.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(u){h(),s&&s(u),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",c,!1),o.removeEventListener("error",l,!1)}return o.addEventListener("load",c,!1),o.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),r.manager.itemStart(e),o.src=e,o}};var _a=class extends ss{constructor(e){super(e)}load(e,t,i,s){let r=new Qt,a=new df(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,t!==void 0&&t(r)},i,s),r}},Do=class extends Ht{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}};var jh=new ke,km=new N,Vm=new N,No=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Mo,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;km.setFromMatrixPosition(e.matrixWorld),t.position.copy(km),Vm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vm),t.updateMatrixWorld(),jh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jh),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(jh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pf=class extends No{constructor(){super(new mn(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,i=fa*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(i!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=i,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},vl=class extends Do{constructor(e,t,i=0,s=Math.PI/3,r=0,a=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.distance=i,this.angle=s,this.penumbra=r,this.decay=a,this.map=null,this.shadow=new pf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Hm=new ke,ao=new N,Zh=new N,mf=class extends No{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new it(2,1,1,1),new it(0,1,1,1),new it(3,1,1,1),new it(1,1,1,1),new it(3,0,1,1),new it(1,0,1,1)],this._cubeDirections=[new N(1,0,0),new N(-1,0,0),new N(0,0,1),new N(0,0,-1),new N(0,1,0),new N(0,-1,0)],this._cubeUps=[new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,1,0),new N(0,0,1),new N(0,0,-1)]}updateMatrices(e,t=0){let i=this.camera,s=this.matrix,r=e.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),ao.setFromMatrixPosition(e.matrixWorld),i.position.copy(ao),Zh.copy(i.position),Zh.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(Zh),i.updateMatrixWorld(),s.makeTranslation(-ao.x,-ao.y,-ao.z),Hm.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hm)}},yl=class extends Do{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new mf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},gf=class extends No{constructor(){super(new Qi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},_l=class extends Do{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ht.DEFAULT_UP),this.updateMatrix(),this.target=new Ht,this.shadow=new gf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Ps=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let i=0,s=e.length;i<s;i++)t+=String.fromCharCode(e[i]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ml=class extends Zt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var bl=class extends ss{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,a=As.get(e);if(a!==void 0){if(r.manager.itemStart(e),a.then){a.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(a),r.manager.itemEnd(e)},0),a}let o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;let c=fetch(e,o).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return As.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),As.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});As.add(e,c),r.manager.itemStart(e)}};var xf=class{constructor(e,t,i){this.binding=e,this.valueSize=i;let s,r,a;switch(t){case"quaternion":s=this._slerp,r=this._slerpAdditive,a=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":s=this._select,r=this._select,a=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:s=this._lerp,r=this._lerpAdditive,a=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=s,this._mixBufferRegionAdditive=r,this._setIdentity=a,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let i=this.buffer,s=this.valueSize,r=e*s+s,a=this.cumulativeWeight;if(a===0){for(let o=0;o!==s;++o)i[r+o]=i[o];a=t}else{a+=t;let o=t/a;this._mixBufferRegion(i,r,0,o,s)}this.cumulativeWeight=a}accumulateAdditive(e){let t=this.buffer,i=this.valueSize,s=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,s,0,e,i),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,i=this.buffer,s=e*t+t,r=this.cumulativeWeight,a=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,r<1){let c=t*this._origIndex;this._mixBufferRegion(i,s,c,1-r,t)}a>0&&this._mixBufferRegionAdditive(i,s,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(i[c]!==i[c+t]){o.setValue(i,s);break}}saveOriginalState(){let e=this.binding,t=this.buffer,i=this.valueSize,s=i*this._origIndex;e.getValue(t,s);for(let r=i,a=s;r!==a;++r)t[r]=t[s+r%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let i=e;i<t;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[t+i]=this.buffer[e+i]}_select(e,t,i,s,r){if(s>=.5)for(let a=0;a!==r;++a)e[t+a]=e[i+a]}_slerp(e,t,i,s){Ut.slerpFlat(e,t,e,t,e,i,s)}_slerpAdditive(e,t,i,s,r){let a=this._workIndex*r;Ut.multiplyQuaternionsFlat(e,a,e,t,e,i),Ut.slerpFlat(e,t,e,t,e,a,s)}_lerp(e,t,i,s,r){let a=1-s;for(let o=0;o!==r;++o){let c=t+o;e[c]=e[c]*a+e[i+o]*s}}_lerpAdditive(e,t,i,s,r){for(let a=0;a!==r;++a){let o=t+a;e[o]=e[o]+e[i+a]*s}}},Nf="\\[\\]\\.:\\/",$2=new RegExp("["+Nf+"]","g"),Uf="[^"+Nf+"]",j2="[^"+Nf.replace("\\.","")+"]",Z2=/((?:WC+[\/:])*)/.source.replace("WC",Uf),J2=/(WCOD+)?/.source.replace("WCOD",j2),K2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uf),Q2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uf),eb=new RegExp("^"+Z2+J2+K2+Q2+"$"),tb=["material","materials","bones","map"],vf=class{constructor(e,t,i){let s=i||St.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},St=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace($2,"")}static parseTrackName(e){let t=eb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);tb.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let c=i(o.children);if(c)return c}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[s];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};St.Composite=vf;St.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};St.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};St.prototype.GetterByBindingType=[St.prototype._getValue_direct,St.prototype._getValue_array,St.prototype._getValue_arrayElement,St.prototype._getValue_toArray];St.prototype.SetterByBindingTypeAndVersioning=[[St.prototype._setValue_direct,St.prototype._setValue_direct_setNeedsUpdate,St.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[St.prototype._setValue_array,St.prototype._setValue_array_setNeedsUpdate,St.prototype._setValue_array_setMatrixWorldNeedsUpdate],[St.prototype._setValue_arrayElement,St.prototype._setValue_arrayElement_setNeedsUpdate,St.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[St.prototype._setValue_fromArray,St.prototype._setValue_fromArray_setNeedsUpdate,St.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var yf=class{constructor(e,t,i=null,s=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=i,this.blendMode=s;let r=t.tracks,a=r.length,o=new Array(a),c={endingStart:Jr,endingEnd:Jr};for(let l=0;l!==a;++l){let h=r[l].createInterpolant(null);o[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=o,this._propertyBindings=new Array(a),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=H1,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,i){if(e.fadeOut(t),this.fadeIn(t),i){let s=this._clip.duration,r=e._clip.duration,a=r/s,o=s/r;e.warp(1,a,t),this.warp(o,1,t)}return this}crossFadeTo(e,t,i){return e.crossFadeFrom(this,t,i)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,i){let s=this._mixer,r=s.time,a=this.timeScale,o=this._timeScaleInterpolant;o===null&&(o=s._lendControlInterpolant(),this._timeScaleInterpolant=o);let c=o.parameterPositions,l=o.sampleValues;return c[0]=r,c[1]=r+i,l[0]=e/a,l[1]=t/a,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,i,s){if(!this.enabled){this._updateWeight(e);return}let r=this._startTime;if(r!==null){let c=(e-r)*i;c<0||i===0?t=0:(this._startTime=null,t=i*c)}t*=this._updateTimeScale(e);let a=this._updateTime(t),o=this._updateWeight(e);if(o>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case W1:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulateAdditive(o);break;case If:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(a),l[h].accumulate(s,o)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let i=this._weightInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopFading(),s===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let i=this._timeScaleInterpolant;if(i!==null){let s=i.evaluate(e)[0];t*=s,e>i.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,i=this.loop,s=this.time+e,r=this._loopCount,a=i===G1;if(e===0)return r===-1?s:a&&(r&1)===1?t-s:s;if(i===V1){r===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(s>=t)s=t;else if(s<0)s=0;else{this.time=s;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(r===-1&&(e>=0?(r=0,this._setEndings(!0,this.repetitions===0,a)):this._setEndings(this.repetitions===0,!0,a)),s>=t||s<0){let o=Math.floor(s/t);s-=t*o,r+=Math.abs(o);let c=this.repetitions-r;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,s=e>0?t:0,this.time=s,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,a)}else this._setEndings(!1,!1,a);this._loopCount=r,this.time=s,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=s;if(a&&(r&1)===1)return t-s}return s}_setEndings(e,t,i){let s=this._interpolantSettings;i?(s.endingStart=Kr,s.endingEnd=Kr):(e?s.endingStart=this.zeroSlopeAtStart?Kr:Jr:s.endingStart=Wc,t?s.endingEnd=this.zeroSlopeAtEnd?Kr:Jr:s.endingEnd=Wc)}_scheduleFading(e,t,i){let s=this._mixer,r=s.time,a=this._weightInterpolant;a===null&&(a=s._lendControlInterpolant(),this._weightInterpolant=a);let o=a.parameterPositions,c=a.sampleValues;return o[0]=r,c[0]=t,o[1]=r+e,c[1]=i,this}},nb=new Float32Array(1),hr=class extends Ki{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let i=e._localRoot||this._root,s=e._clip.tracks,r=s.length,a=e._propertyBindings,o=e._interpolants,c=i.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==r;++u){let f=s[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,a[u]=m;else{if(m=a[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}let x=t&&t._propertyBindings[u].binding.parsedPath;m=new xf(St.create(i,d,x),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),a[u]=m}o[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let i=(e._localRoot||this._root).uuid,s=e._clip.uuid,r=this._actionsByClip[s];this._bindAction(e,r&&r.knownActions[0]),this._addInactiveAction(e,s,i)}let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];r.useCount++===0&&(this._lendBinding(r),r.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.useCount===0&&(r.restoreOriginalState(),this._takeBackBinding(r))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,i){let s=this._actions,r=this._actionsByClip,a=r[t];if(a===void 0)a={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,r[t]=a;else{let o=a.knownActions;e._byClipCacheIndex=o.length,o.push(e)}e._cacheIndex=s.length,s.push(e),a.actionByRoot[i]=e}_removeInactiveAction(e){let t=this._actions,i=t[t.length-1],s=e._cacheIndex;i._cacheIndex=s,t[s]=i,t.pop(),e._cacheIndex=null;let r=e._clip.uuid,a=this._actionsByClip,o=a[r],c=o.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=o.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete a[r],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let i=0,s=t.length;i!==s;++i){let r=t[i];--r.referenceCount===0&&this._removeInactiveBinding(r)}}_lendAction(e){let t=this._actions,i=e._cacheIndex,s=this._nActiveActions++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackAction(e){let t=this._actions,i=e._cacheIndex,s=--this._nActiveActions,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_addInactiveBinding(e,t,i){let s=this._bindingsByRootAndName,r=this._bindings,a=s[t];a===void 0&&(a={},s[t]=a),a[i]=e,e._cacheIndex=r.length,r.push(e)}_removeInactiveBinding(e){let t=this._bindings,i=e.binding,s=i.rootNode.uuid,r=i.path,a=this._bindingsByRootAndName,o=a[s],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete o[r],Object.keys(o).length===0&&delete a[s]}_lendBinding(e){let t=this._bindings,i=e._cacheIndex,s=this._nActiveBindings++,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_takeBackBinding(e){let t=this._bindings,i=e._cacheIndex,s=--this._nActiveBindings,r=t[s];e._cacheIndex=s,t[s]=e,r._cacheIndex=i,t[i]=r}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,i=e[t];return i===void 0&&(i=new gl(new Float32Array(2),new Float32Array(2),1,nb),i.__cacheIndex=t,e[t]=i),i}_takeBackControlInterpolant(e){let t=this._controlInterpolants,i=e.__cacheIndex,s=--this._nActiveControlInterpolants,r=t[s];e.__cacheIndex=s,t[s]=e,r.__cacheIndex=i,t[i]=r}clipAction(e,t,i){let s=t||this._root,r=s.uuid,a=typeof e=="string"?ya.findByName(s,e):e,o=a!==null?a.uuid:e,c=this._actionsByClip[o],l=null;if(i===void 0&&(a!==null?i=a.blendMode:i=If),c!==void 0){let u=c.actionByRoot[r];if(u!==void 0&&u.blendMode===i)return u;l=c.knownActions[0],a===null&&(a=l._clip)}if(a===null)return null;let h=new yf(this,a,t,i);return this._bindAction(h,l),this._addInactiveAction(h,o,r),h}existingAction(e,t){let i=t||this._root,s=i.uuid,r=typeof e=="string"?ya.findByName(i,e):e,a=r?r.uuid:e,o=this._actionsByClip[a];return o!==void 0&&o.actionByRoot[s]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let i=t-1;i>=0;--i)e[i].stop();return this}update(e){e*=this.timeScale;let t=this._actions,i=this._nActiveActions,s=this.time+=e,r=Math.sign(e),a=this._accuIndex^=1;for(let l=0;l!==i;++l)t[l]._update(s,e,r,a);let o=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)o[l].apply(a);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,i=e.uuid,s=this._actionsByClip,r=s[i];if(r!==void 0){let a=r.knownActions;for(let o=0,c=a.length;o!==c;++o){let l=a[o];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete s[i]}}uncacheRoot(e){let t=e.uuid,i=this._actionsByClip;for(let a in i){let o=i[a].actionByRoot,c=o[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let s=this._bindingsByRootAndName,r=s[t];if(r!==void 0)for(let a in r){let o=r[a];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(e,t){let i=this.existingAction(e,t);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function y0(n,e=!1){let t=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new Zt,l=0;for(let h=0;h<n.length;++h){let u=n[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!i.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;r[d]===void 0&&(r[d]=[]),r[d].push(u.attributes[d]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!s.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[d]===void 0&&(a[d]=[]),a[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<n.length;++f){let d=n[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=n[f].attributes.position.count}c.setIndex(u)}for(let h in r){let u=v0(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let x=0;x<a[h].length;++x)d.push(a[h][x][f]);let m=v0(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function v0(n){let e,t,i,s=-1,r=0;for(let l=0;l<n.length;++l){let h=n[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*t}let a=new e(r),o=new At(a,t,i),c=0;for(let l=0;l<n.length;++l){let h=n[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let x=h.getComponent(f,m);o.setComponent(f+u,m,x)}}else a.set(h.array,c);c+=h.count*t}return s!==void 0&&(o.gpuType=s),o}function Of(n,e){if(e===t0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),n;if(e===Oo||e===Al){let t=n.getIndex();if(t===null){let a=[],o=n.getAttribute("position");if(o!==void 0){for(let c=0;c<o.count;c++)a.push(c);n.setIndex(a),t=n.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),n}let i=t.count-2,s=[];if(e===Oo)for(let a=1;a<=i;a++)s.push(t.getX(0)),s.push(t.getX(a)),s.push(t.getX(a+1));else for(let a=0;a<i;a++)a%2===0?(s.push(t.getX(a)),s.push(t.getX(a+1)),s.push(t.getX(a+2))):(s.push(t.getX(a+2)),s.push(t.getX(a+1)),s.push(t.getX(a)));s.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=n.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),n}var fr=class extends ss{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Gf(t)}),this.register(function(t){return new Wf(t)}),this.register(function(t){return new Qf(t)}),this.register(function(t){return new ed(t)}),this.register(function(t){return new td(t)}),this.register(function(t){return new Xf(t)}),this.register(function(t){return new Yf(t)}),this.register(function(t){return new $f(t)}),this.register(function(t){return new jf(t)}),this.register(function(t){return new Hf(t)}),this.register(function(t){return new Zf(t)}),this.register(function(t){return new qf(t)}),this.register(function(t){return new Kf(t)}),this.register(function(t){return new Jf(t)}),this.register(function(t){return new kf(t)}),this.register(function(t){return new nd(t)}),this.register(function(t){return new id(t)})}load(e,t,i,s){let r=this,a;if(this.resourcePath!=="")a=this.resourcePath;else if(this.path!==""){let l=Ps.extractUrlBase(e);a=Ps.resolveURL(l,this.path)}else a=Ps.extractUrlBase(e);this.manager.itemStart(e);let o=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new Lo(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,a,function(h){t(h),r.manager.itemEnd(e)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,i,s){let r,a={},o={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===A0){try{a[st.KHR_BINARY_GLTF]=new sd(e)}catch(u){s&&s(u);return}r=JSON.parse(a[st.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new ud(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,a[u.name]=!0}if(r.extensionsUsed)for(let h=0;h<r.extensionsUsed.length;++h){let u=r.extensionsUsed[h],f=r.extensionsRequired||[];switch(u){case st.KHR_MATERIALS_UNLIT:a[u]=new Vf;break;case st.KHR_DRACO_MESH_COMPRESSION:a[u]=new rd(r,this.dracoLoader);break;case st.KHR_TEXTURE_TRANSFORM:a[u]=new ad;break;case st.KHR_MESH_QUANTIZATION:a[u]=new od;break;default:f.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(a),l.setPlugins(o),l.parse(i,s)}parseAsync(e,t){let i=this;return new Promise(function(s,r){i.parse(e,t,s,r)})}};function ib(){let n={};return{get:function(e){return n[e]},add:function(e,t){n[e]=t},remove:function(e){delete n[e]},removeAll:function(){n={}}}}var st={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},kf=class{constructor(e){this.parser=e,this.name=st.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let i=0,s=t.length;i<s;i++){let r=t[i];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,i="light:"+e,s=t.cache.get(i);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,h=new He(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],fn);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new _l(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new yl(h),l.distance=u;break;case"spot":l=new vl(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,rs(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(i,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,i=this.parser,r=i.json.nodes[e],o=(r.extensions&&r.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(c){return i._getNodeRef(t.cache,o,c)})}},Vf=class{constructor(){this.name=st.KHR_MATERIALS_UNLIT}getMaterialType(){return Ai}extendParams(e,t,i){let s=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let a=r.baseColorFactor;e.color.setRGB(a[0],a[1],a[2],fn),e.opacity=a[3]}r.baseColorTexture!==void 0&&s.push(i.assignTexture(e,"map",r.baseColorTexture,ln))}return Promise.all(s)}},Hf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Gf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];if(a.clearcoatFactor!==void 0&&(t.clearcoat=a.clearcoatFactor),a.clearcoatTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatMap",a.clearcoatTexture)),a.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=a.clearcoatRoughnessFactor),a.clearcoatRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"clearcoatRoughnessMap",a.clearcoatRoughnessTexture)),a.clearcoatNormalTexture!==void 0&&(r.push(i.assignTexture(t,"clearcoatNormalMap",a.clearcoatNormalTexture)),a.clearcoatNormalTexture.scale!==void 0)){let o=a.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(o,o)}return Promise.all(r)}},Wf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_DISPERSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},qf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.iridescenceFactor!==void 0&&(t.iridescence=a.iridescenceFactor),a.iridescenceTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceMap",a.iridescenceTexture)),a.iridescenceIor!==void 0&&(t.iridescenceIOR=a.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),a.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=a.iridescenceThicknessMinimum),a.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=a.iridescenceThicknessMaximum),a.iridescenceThicknessTexture!==void 0&&r.push(i.assignTexture(t,"iridescenceThicknessMap",a.iridescenceThicknessTexture)),Promise.all(r)}},Xf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SHEEN}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let a=s.extensions[this.name];if(a.sheenColorFactor!==void 0){let o=a.sheenColorFactor;t.sheenColor.setRGB(o[0],o[1],o[2],fn)}return a.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=a.sheenRoughnessFactor),a.sheenColorTexture!==void 0&&r.push(i.assignTexture(t,"sheenColorMap",a.sheenColorTexture,ln)),a.sheenRoughnessTexture!==void 0&&r.push(i.assignTexture(t,"sheenRoughnessMap",a.sheenRoughnessTexture)),Promise.all(r)}},Yf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.transmissionFactor!==void 0&&(t.transmission=a.transmissionFactor),a.transmissionTexture!==void 0&&r.push(i.assignTexture(t,"transmissionMap",a.transmissionTexture)),Promise.all(r)}},$f=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_VOLUME}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.thickness=a.thicknessFactor!==void 0?a.thicknessFactor:0,a.thicknessTexture!==void 0&&r.push(i.assignTexture(t,"thicknessMap",a.thicknessTexture)),t.attenuationDistance=a.attenuationDistance||1/0;let o=a.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(o[0],o[1],o[2],fn),Promise.all(r)}},jf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_IOR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Zf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_SPECULAR}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];t.specularIntensity=a.specularFactor!==void 0?a.specularFactor:1,a.specularTexture!==void 0&&r.push(i.assignTexture(t,"specularIntensityMap",a.specularTexture));let o=a.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(o[0],o[1],o[2],fn),a.specularColorTexture!==void 0&&r.push(i.assignTexture(t,"specularColorMap",a.specularColorTexture,ln)),Promise.all(r)}},Jf=class{constructor(e){this.parser=e,this.name=st.EXT_MATERIALS_BUMP}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return t.bumpScale=a.bumpFactor!==void 0?a.bumpFactor:1,a.bumpTexture!==void 0&&r.push(i.assignTexture(t,"bumpMap",a.bumpTexture)),Promise.all(r)}},Kf=class{constructor(e){this.parser=e,this.name=st.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let i=this.parser.json.materials[e];return!i.extensions||!i.extensions[this.name]?null:kn}extendMaterialParams(e,t){let i=this.parser,s=i.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],a=s.extensions[this.name];return a.anisotropyStrength!==void 0&&(t.anisotropy=a.anisotropyStrength),a.anisotropyRotation!==void 0&&(t.anisotropyRotation=a.anisotropyRotation),a.anisotropyTexture!==void 0&&r.push(i.assignTexture(t,"anisotropyMap",a.anisotropyTexture)),Promise.all(r)}},Qf=class{constructor(e){this.parser=e,this.name=st.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,i=t.json,s=i.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,a)}},ed=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},td=class{constructor(e){this.parser=e,this.name=st.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,i=this.parser,s=i.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let a=r.extensions[t],o=s.images[a.source],c=i.textureLoader;if(o.uri){let l=i.options.manager.getHandler(o.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return i.loadTextureImage(e,a.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},nd=class{constructor(e){this.name=st.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,i=t.bufferViews[e];if(i.extensions&&i.extensions[this.name]){let s=i.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),a=this.parser.options.meshoptDecoder;if(!a||!a.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(o){let c=s.byteOffset||0,l=s.byteLength||0,h=s.count,u=s.byteStride,f=new Uint8Array(o,c,l);return a.decodeGltfBufferAsync?a.decodeGltfBufferAsync(h,u,f,s.mode,s.filter).then(function(d){return d.buffer}):a.ready.then(function(){let d=new ArrayBuffer(h*u);return a.decodeGltfBuffer(new Uint8Array(d),h,u,f,s.mode,s.filter),d})})}else return null}},id=class{constructor(e){this.name=st.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,i=t.nodes[e];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;let s=t.meshes[i.mesh];for(let l of s.primitives)if(l.mode!==ti.TRIANGLES&&l.mode!==ti.TRIANGLE_STRIP&&l.mode!==ti.TRIANGLE_FAN&&l.mode!==void 0)return null;let a=i.extensions[this.name].attributes,o=[],c={};for(let l in a)o.push(this.parser.getDependency("accessor",a[l]).then(h=>(c[l]=h,c[l])));return o.length<1?null:(o.push(this.parser.createNodeMesh(e)),Promise.all(o).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let x=new ke,g=new N,p=new Ut,w=new N(1,1,1),S=new il(m.geometry,m.material,f);for(let y=0;y<f;y++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,y),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,y),c.SCALE&&w.fromBufferAttribute(c.SCALE,y),S.setMatrixAt(y,x.compose(g,p,w));for(let y in c)if(y==="_COLOR_0"){let U=c[y];S.instanceColor=new xi(U.array,U.itemSize,U.normalized)}else y!=="TRANSLATION"&&y!=="ROTATION"&&y!=="SCALE"&&m.geometry.setAttribute(y,c[y]);Ht.prototype.copy.call(S,m),this.parser.assignFinalMaterial(S),d.push(S)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},A0="glTF",Fo=12,_0={JSON:1313821514,BIN:5130562},sd=class{constructor(e){this.name=st.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Fo),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==A0)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-Fo,r=new DataView(e,Fo),a=0;for(;a<s;){let o=r.getUint32(a,!0);a+=4;let c=r.getUint32(a,!0);if(a+=4,c===_0.JSON){let l=new Uint8Array(e,Fo+a,o);this.content=i.decode(l)}else if(c===_0.BIN){let l=Fo+a;this.body=e.slice(l,l+o)}a+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},rd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=st.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let i=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},c={},l={};for(let h in a){let u=ld[h]||h.toLowerCase();o[u]=a[h]}for(let h in e.attributes){let u=ld[h]||h.toLowerCase();if(a[h]!==void 0){let f=i.accessors[e.attributes[h]],d=ba[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(h){return new Promise(function(u,f){s.decodeDracoFile(h,function(d){for(let m in d.attributes){let x=d.attributes[m],g=c[m];g!==void 0&&(x.normalized=g)}u(d)},o,l,fn,f)})})}},ad=class{constructor(){this.name=st.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},od=class{constructor(){this.name=st.KHR_MESH_QUANTIZATION}},Rl=class extends Cs{constructor(e,t,i,s){super(e,t,i,s)}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let a=0;a!==s;a++)t[a]=i[r+a];return t}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=o*2,l=o*3,h=s-t,u=(i-t)/h,f=u*u,d=f*u,m=e*l,x=m-l,g=-2*d+3*f,p=d-f,w=1-g,S=p-f+u;for(let y=0;y!==o;y++){let U=a[x+y+o],I=a[x+y+c]*h,L=a[m+y+o],M=a[m+y]*h;r[y]=w*U+S*I+g*L+p*M}return r}},sb=new Ut,cd=class extends Rl{interpolate_(e,t,i,s){let r=super.interpolate_(e,t,i,s);return sb.fromArray(r).normalize().toArray(r),r}},ti={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ba={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},M0={9728:Pt,9729:jt,9984:bf,9985:lo,9986:Zr,9987:$n},b0={33071:Xi,33648:vo,10497:ji},Ff={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ld={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Ls={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},rb={CUBICSPLINE:void 0,LINEAR:ua,STEP:ha},zf={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function ab(n){return n.DefaultMaterial===void 0&&(n.DefaultMaterial=new va({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Si})),n.DefaultMaterial}function ur(n,e,t){for(let i in t.extensions)n[i]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[i]=t.extensions[i])}function rs(n,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(n.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function ob(n,e,t){let i=!1,s=!1,r=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(s=!0),u.COLOR_0!==void 0&&(r=!0),i&&s&&r)break}if(!i&&!s&&!r)return Promise.resolve(n);let a=[],o=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(i){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):n.attributes.position;a.push(f)}if(s){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):n.attributes.normal;o.push(f)}if(r){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):n.attributes.color;c.push(f)}}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return i&&(n.morphAttributes.position=h),s&&(n.morphAttributes.normal=u),r&&(n.morphAttributes.color=f),n.morphTargetsRelative=!0,n})}function cb(n,e){if(n.updateMorphTargets(),e.weights!==void 0)for(let t=0,i=e.weights.length;t<i;t++)n.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(n.morphTargetInfluences.length===t.length){n.morphTargetDictionary={};for(let i=0,s=t.length;i<s;i++)n.morphTargetDictionary[t[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function lb(n){let e,t=n.extensions&&n.extensions[st.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Bf(t.attributes):e=n.indices+":"+Bf(n.attributes)+":"+n.mode,n.targets!==void 0)for(let i=0,s=n.targets.length;i<s;i++)e+=":"+Bf(n.targets[i]);return e}function Bf(n){let e="",t=Object.keys(n).sort();for(let i=0,s=t.length;i<s;i++)e+=t[i]+":"+n[t[i]]+";";return e}function hd(n){switch(n){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function hb(n){return n.search(/\.jpe?g($|\?)/i)>0||n.search(/^data\:image\/jpeg/)===0?"image/jpeg":n.search(/\.webp($|\?)/i)>0||n.search(/^data\:image\/webp/)===0?"image/webp":n.search(/\.ktx2($|\?)/i)>0||n.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var ub=new ke,ud=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ib,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,s=-1,r=!1,a=-1;if(typeof navigator<"u"){let o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;let c=o.match(/Version\/(\d+)/);s=i&&c?parseInt(c[1],10):-1,r=o.indexOf("Firefox")>-1,a=r?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&s<17||r&&a<98?this.textureLoader=new _a(this.options.manager):this.textureLoader=new bl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Lo(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let i=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(a){return a._markDefs&&a._markDefs()}),Promise.all(this._invokeAll(function(a){return a.beforeRoot&&a.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(a){let o={scene:a[0][s.scene||0],scenes:a[0],animations:a[1],cameras:a[2],asset:s.asset,parser:i,userData:{}};return ur(r,o,s),rs(o,s),Promise.all(i._invokeAll(function(c){return c.afterRoot&&c.afterRoot(o)})).then(function(){for(let c of o.scenes)c.updateMatrixWorld();e(o)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],i=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let a=t[s].joints;for(let o=0,c=a.length;o<c;o++)e[a[o]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let a=e[s];a.mesh!==void 0&&(this._addNodeRef(this.meshCache,a.mesh),a.skin!==void 0&&(i[a.mesh].isSkinnedMesh=!0)),a.camera!==void 0&&this._addNodeRef(this.cameraCache,a.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,i){if(e.refs[t]<=1)return i;let s=i.clone(),r=(a,o)=>{let c=this.associations.get(a);c!=null&&this.associations.set(o,c);for(let[l,h]of a.children.entries())r(h,o.children[l])};return r(i,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let i=0;i<t.length;i++){let s=e(t[i]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let i=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&i.push(r)}return i}getDependency(e,t){let i=e+":"+t,s=this.cache.get(i);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(i,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let i=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,a){return i.getDependency(e,a)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],i=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[st.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,a){i.load(Ps.resolveURL(t.uri,s.path),r,void 0,function(){a(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(i){let s=t.byteLength||0,r=t.byteOffset||0;return i.slice(r,r+s)})}loadAccessor(e){let t=this,i=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let a=Ff[s.type],o=ba[s.componentType],c=s.normalized===!0,l=new o(s.count*a);return Promise.resolve(new At(l,a,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(a){let o=a[0],c=Ff[s.type],l=ba[s.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=s.byteOffset||0,d=s.bufferView!==void 0?i.bufferViews[s.bufferView].byteStride:void 0,m=s.normalized===!0,x,g;if(d&&d!==u){let p=Math.floor(f/d),w="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+p+":"+s.count,S=t.cache.get(w);S||(x=new l(o,p*d,s.count*d/h),S=new bo(x,d/h),t.cache.add(w,S)),g=new So(S,c,f%d/h,m)}else o===null?x=new l(s.count*c):x=new l(o,f,s.count*c),g=new At(x,c,m);if(s.sparse!==void 0){let p=Ff.SCALAR,w=ba[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,y=s.sparse.values.byteOffset||0,U=new w(a[1],S,s.sparse.count*p),I=new l(a[2],y,s.sparse.count*c);o!==null&&(g=new At(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let L=0,M=U.length;L<M;L++){let _=U[L];if(g.setX(_,I[L*c]),c>=2&&g.setY(_,I[L*c+1]),c>=3&&g.setZ(_,I[L*c+2]),c>=4&&g.setW(_,I[L*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,i=this.options,r=t.textures[e].source,a=t.images[r],o=this.textureLoader;if(a.uri){let c=i.manager.getHandler(a.uri);c!==null&&(o=c)}return this.loadTextureImage(e,r,o)}loadTextureImage(e,t,i){let s=this,r=this.json,a=r.textures[e],o=r.images[t],c=(o.uri||o.bufferView)+":"+a.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,i).then(function(h){h.flipY=!1,h.name=a.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);let f=(r.samplers||{})[a.sampler]||{};return h.magFilter=M0[f.magFilter]||jt,h.minFilter=M0[f.minFilter]||$n,h.wrapS=b0[f.wrapS]||ji,h.wrapT=b0[f.wrapT]||ji,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Pt&&h.minFilter!==jt,s.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let i=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let a=s.images[e],o=self.URL||self.webkitURL,c=a.uri||"",l=!1;if(a.bufferView!==void 0)c=i.getDependency("bufferView",a.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:a.mimeType});return c=o.createObjectURL(f),c});else if(a.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(x){let g=new Qt(x);g.needsUpdate=!0,f(g)}),t.load(Ps.resolveURL(u,r.path),m,void 0,d)})}).then(function(u){return l===!0&&o.revokeObjectURL(c),rs(u,a),u.userData.mimeType=a.mimeType||hb(a.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,i,s){let r=this;return this.getDependency("texture",i.index).then(function(a){if(!a)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(a=a.clone(),a.channel=i.texCoord),r.extensions[st.KHR_TEXTURE_TRANSFORM]){let o=i.extensions!==void 0?i.extensions[st.KHR_TEXTURE_TRANSFORM]:void 0;if(o){let c=r.associations.get(a);a=r.extensions[st.KHR_TEXTURE_TRANSFORM].extendTexture(a,o),r.associations.set(a,c)}}return s!==void 0&&(a.colorSpace=s),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,i=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let o="PointsMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new To,Bn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,c.sizeAttenuation=!1,this.cache.add(o,c)),i=c}else if(e.isLine){let o="LineBasicMaterial:"+i.uuid,c=this.cache.get(o);c||(c=new wo,Bn.prototype.copy.call(c,i),c.color.copy(i.color),c.map=i.map,this.cache.add(o,c)),i=c}if(s||r||a){let o="ClonedMaterial:"+i.uuid+":";s&&(o+="derivative-tangents:"),r&&(o+="vertex-colors:"),a&&(o+="flat-shading:");let c=this.cache.get(o);c||(c=i.clone(),r&&(c.vertexColors=!0),a&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(o,c),this.associations.set(c,this.associations.get(i))),i=c}e.material=i}getMaterialType(){return va}loadMaterial(e){let t=this,i=this.json,s=this.extensions,r=i.materials[e],a,o={},c=r.extensions||{},l=[];if(c[st.KHR_MATERIALS_UNLIT]){let u=s[st.KHR_MATERIALS_UNLIT];a=u.getMaterialType(),l.push(u.extendParams(o,r,t))}else{let u=r.pbrMetallicRoughness||{};if(o.color=new He(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;o.color.setRGB(f[0],f[1],f[2],fn),o.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(o,"map",u.baseColorTexture,ln)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),a=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,o)})))}r.doubleSided===!0&&(o.side=pi);let h=r.alphaMode||zf.OPAQUE;if(h===zf.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===zf.MASK&&(o.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&a!==Ai&&(l.push(t.assignTexture(o,"normalMap",r.normalTexture)),o.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){let u=r.normalTexture.scale;o.normalScale.set(u,u)}if(r.occlusionTexture!==void 0&&a!==Ai&&(l.push(t.assignTexture(o,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&a!==Ai){let u=r.emissiveFactor;o.emissive=new He().setRGB(u[0],u[1],u[2],fn)}return r.emissiveTexture!==void 0&&a!==Ai&&l.push(t.assignTexture(o,"emissiveMap",r.emissiveTexture,ln)),Promise.all(l).then(function(){let u=new a(o);return r.name&&(u.name=r.name),rs(u,r),t.associations.set(u,{materials:e}),r.extensions&&ur(s,u,r),u})}createUniqueName(e){let t=St.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,i=this.extensions,s=this.primitiveCache;function r(o){return i[st.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,t).then(function(c){return S0(c,o,t)})}let a=[];for(let o=0,c=e.length;o<c;o++){let l=e[o],h=lb(l),u=s[h];if(u)a.push(u.promise);else{let f;l.extensions&&l.extensions[st.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=S0(new Zt,l,t),s[h]={primitive:l,promise:f},a.push(f)}}return Promise.all(a)}loadMesh(e){let t=this,i=this.json,s=this.extensions,r=i.meshes[e],a=r.primitives,o=[];for(let c=0,l=a.length;c<l;c++){let h=a[c].material===void 0?ab(this.cache):this.getDependency("material",a[c].material);o.push(h)}return o.push(t.loadGeometries(a)),Promise.all(o).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let x=h[d],g=a[d],p,w=l[d];if(g.mode===ti.TRIANGLES||g.mode===ti.TRIANGLE_STRIP||g.mode===ti.TRIANGLE_FAN||g.mode===void 0)p=r.isSkinnedMesh===!0?new tl(x,w):new Ct(x,w),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ti.TRIANGLE_STRIP?p.geometry=Of(p.geometry,Al):g.mode===ti.TRIANGLE_FAN&&(p.geometry=Of(p.geometry,Oo));else if(g.mode===ti.LINES)p=new al(x,w);else if(g.mode===ti.LINE_STRIP)p=new ga(x,w);else if(g.mode===ti.LINE_LOOP)p=new ol(x,w);else if(g.mode===ti.POINTS)p=new xa(x,w);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&cb(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),rs(p,r),g.extensions&&ur(s,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return r.extensions&&ur(s,u[0],r),u[0];let f=new Kt;r.extensions&&ur(s,f,r),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,i=this.json.cameras[e],s=i[i.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?t=new mn(r0.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):i.type==="orthographic"&&(t=new Qi(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),i.name&&(t.name=this.createUniqueName(i.name)),rs(t,i),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],i=[];for(let s=0,r=t.joints.length;s<r;s++)i.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",t.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(s){let r=s.pop(),a=s,o=[],c=[];for(let l=0,h=a.length;l<h;l++){let u=a[l];if(u){o.push(u);let f=new ke;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new nl(o,c)})}loadAnimation(e){let t=this.json,i=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,a=[],o=[],c=[],l=[],h=[];for(let u=0,f=s.channels.length;u<f;u++){let d=s.channels[u],m=s.samplers[d.sampler],x=d.target,g=x.node,p=s.parameters!==void 0?s.parameters[m.input]:m.input,w=s.parameters!==void 0?s.parameters[m.output]:m.output;x.node!==void 0&&(a.push(this.getDependency("node",g)),o.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",w)),l.push(m),h.push(x))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],x=u[3],g=u[4],p=[];for(let w=0,S=f.length;w<S;w++){let y=f[w],U=d[w],I=m[w],L=x[w],M=g[w];if(y===void 0)continue;y.updateMatrix&&y.updateMatrix();let _=i._createAnimationTracks(y,U,I,L,M);if(_)for(let v=0;v<_.length;v++)p.push(_[v])}return new ya(r,void 0,p)})}createNodeMesh(e){let t=this.json,i=this,s=t.nodes[e];return s.mesh===void 0?null:i.getDependency("mesh",s.mesh).then(function(r){let a=i._getNodeRef(i.meshCache,s.mesh,r);return s.weights!==void 0&&a.traverse(function(o){if(o.isMesh)for(let c=0,l=s.weights.length;c<l;c++)o.morphTargetInfluences[c]=s.weights[c]}),a})}loadNode(e){let t=this.json,i=this,s=t.nodes[e],r=i._loadNodeShallow(e),a=[],o=s.children||[];for(let l=0,h=o.length;l<h;l++)a.push(i.getDependency("node",o[l]));let c=s.skin===void 0?Promise.resolve(null):i.getDependency("skin",s.skin);return Promise.all([r,Promise.all(a),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,ub)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,i=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],a=r.name?s.createUniqueName(r.name):"",o=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&o.push(c),r.camera!==void 0&&o.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){o.push(l)}),this.nodeCache[e]=Promise.all(o).then(function(l){let h;if(r.isBone===!0?h=new Ao:l.length>1?h=new Kt:l.length===1?h=l[0]:h=new Ht,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(r.name&&(h.userData.name=r.name,h.name=a),rs(h,r),r.extensions&&ur(i,h,r),r.matrix!==void 0){let u=new ke;u.fromArray(r.matrix),h.applyMatrix4(u)}else r.translation!==void 0&&h.position.fromArray(r.translation),r.rotation!==void 0&&h.quaternion.fromArray(r.rotation),r.scale!==void 0&&h.scale.fromArray(r.scale);return s.associations.has(h)||s.associations.set(h,{}),s.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,i=this.json.scenes[e],s=this,r=new Kt;i.name&&(r.name=s.createUniqueName(i.name)),rs(r,i),i.extensions&&ur(t,r,i);let a=i.nodes||[],o=[];for(let c=0,l=a.length;c<l;c++)o.push(s.getDependency("node",a[c]));return Promise.all(o).then(function(c){for(let h=0,u=c.length;h<u;h++)r.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of s.associations)(f instanceof Bn||f instanceof Qt)&&u.set(f,d);return h.traverse(f=>{let d=s.associations.get(f);d!=null&&u.set(f,d)}),u};return s.associations=l(r),r})}_createAnimationTracks(e,t,i,s,r){let a=[],o=e.name?e.name:e.uuid,c=[];Ls[r.path]===Ls.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(o);let l;switch(Ls[r.path]){case Ls.weights:l=ts;break;case Ls.rotation:l=ns;break;case Ls.position:case Ls.scale:l=is;break;default:i.itemSize===1?l=ts:l=is;break}let h=s.interpolation!==void 0?rb[s.interpolation]:ua,u=this._getArrayFromAccessor(i);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+Ls[r.path],t.array,u,h);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),a.push(m)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let i=hd(t.constructor),s=new Float32Array(t.length);for(let r=0,a=t.length;r<a;r++)s[r]=t[r]*i;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(i){let s=this instanceof ns?cd:Rl;return new s(this.times,this.values,this.getValueSize()/3,i)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function fb(n,e,t){let i=e.attributes,s=new Kn;if(i.POSITION!==void 0){let o=t.json.accessors[i.POSITION],c=o.min,l=o.max;if(c!==void 0&&l!==void 0){if(s.set(new N(c[0],c[1],c[2]),new N(l[0],l[1],l[2])),o.normalized){let h=hd(ba[o.componentType]);s.min.multiplyScalar(h),s.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let o=new N,c=new N;for(let l=0,h=r.length;l<h;l++){let u=r[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let x=hd(ba[f.componentType]);c.multiplyScalar(x)}o.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(o)}n.boundingBox=s;let a=new zn;s.getCenter(a.center),a.radius=s.min.distanceTo(s.max)/2,n.boundingSphere=a}function S0(n,e,t){let i=e.attributes,s=[];function r(a,o){return t.getDependency("accessor",a).then(function(c){n.setAttribute(o,c)})}for(let a in i){let o=ld[a]||a.toLowerCase();o in n.attributes||s.push(r(i[a],o))}if(e.indices!==void 0&&!n.index){let a=t.getDependency("accessor",e.indices).then(function(o){n.setIndex(o)});s.push(a)}return at.workingColorSpace!==fn&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${at.workingColorSpace}" not supported.`),rs(n,e),fb(n,e,t),Promise.all(s).then(function(){return e.targets!==void 0?ob(n,e.targets,t):n})}var Ds={arma:"Arma",escudo:"Escudo",casco:"Cabeza",torso:"Cuerpo",botas:"Pies"},fd=[2,3],Il=[0,1],dr=[0,1,2,3],wt={espada:{s:"arma",v:[0],nv:1,t:0,atk:24,p:60},larga:{s:"arma",v:[0],nv:5,t:1,atk:30,p:420},vigia:{s:"arma",v:[0],nv:10,t:2,atk:37,p:1600},negra:{s:"arma",v:[0],nv:16,t:3,atk:46,p:5200},ballesta:{s:"arma",v:[1],nv:1,t:0,atk:24,p:60},caza:{s:"arma",v:[1],nv:5,t:1,atk:29,poder:1.06,p:420},asedio:{s:"arma",v:[1],nv:10,t:2,atk:36,poder:1.13,p:1600},real:{s:"arma",v:[1],nv:16,t:3,atk:44,poder:1.2,p:5200},brasa:{s:"arma",v:[2],nv:1,t:0,vara:[8,18],p:60},ascua:{s:"arma",v:[2],nv:5,t:1,vara:[13,25],poder:1.07,p:420},igneo:{s:"arma",v:[2],nv:10,t:2,vara:[20,35],poder:1.15,p:1600},volcan:{s:"arma",v:[2],nv:16,t:3,vara:[29,48],poder:1.24,p:5200},rama:{s:"arma",v:[3],nv:1,t:0,vara:[7,16],p:60},escarcha:{s:"arma",v:[3],nv:5,t:1,vara:[12,23],poder:1.07,p:420},glaciar:{s:"arma",v:[3],nv:10,t:2,vara:[18,33],poder:1.15,p:1600},invernal:{s:"arma",v:[3],nv:16,t:3,vara:[27,45],poder:1.24,p:5200},escudo:{s:"escudo",v:[0],nv:1,t:0,arm:1,def:.35,p:50},eshierro:{s:"escudo",v:[0],nv:6,t:1,arm:2,def:.45,p:480},estorre:{s:"escudo",v:[0],nv:12,t:2,arm:4,def:.58,p:2100},gorro:{s:"casco",v:dr,nv:1,arm:1,p:45},casco:{s:"casco",v:Il,nv:3,arm:2,p:160},capucha:{s:"casco",v:fd,nv:6,arm:2,poder:1.03,p:420},yelmo:{s:"casco",v:Il,nv:10,arm:4,p:1100},yelmoG:{s:"casco",v:dr,nv:8,arm:5,p:0,vende:900},coronaC:{s:"casco",v:dr,nv:14,arm:7,poder:1.08,p:0,vende:2600},cuero:{s:"torso",v:dr,nv:1,arm:2,p:90},malla:{s:"torso",v:Il,nv:6,arm:5,p:560},tunica:{s:"torso",v:fd,nv:6,arm:4,poder:1.05,p:560},placas:{s:"torso",v:Il,nv:12,arm:9,p:2600},manto:{s:"torso",v:fd,nv:12,arm:6,poder:1.1,p:2600},botas:{s:"botas",v:dr,nv:1,arm:1,p:60},grebas:{s:"botas",v:dr,nv:7,arm:2,p:460},viento:{s:"botas",v:dr,nv:9,arm:1,vel:1.12,p:2400}},w0=["espada","ballesta","brasa","rama"],ni={vida:{p:50,c:"v",a:[70,110]},mana:{p:56,c:"m",a:[50,80]},vidaG:{p:115,nv:8,c:"v",a:[170,250]},manaG:{p:93,nv:8,c:"m",a:[120,180]}},as={cola:6,hueso:5,oxidada:28,sello:350,ascuaV:17,placaN:42,corona:650,calabaza:2,flecha:1,vida:12,mana:14,vidaG:28,manaG:23},T0=n=>as[n]||(wt[n]?wt[n].vende||Math.max(5,Math.round(wt[n].p*.3)):0),E0=5,C0=(n,e)=>{let t=wt[n],i=Math.max(t.p||900,120);return{oro:Math.round(i*[.25,.4,.65,1,1.5][e]/5)*5,hueso:[2,4,6,9,12][e],sello:e===4?1:0}},Sa=(n,e)=>{let t=wt[n];return{atk:t.atk?t.atk+e*2:0,vara:t.vara?t.vara.map(i=>Math.round(i*(1+e*.07))):null,arm:(t.arm||0)+(t.arm?e:0),def:t.def?t.def+e*.02:0,poder:(t.poder||1)+(t.s==="arma"&&t.v[0]!==0?e*.02:0),vel:t.vel||1}},R0=n=>50+n*25;var Vn=n=>document.getElementById(n),db="#0b0d12",Ot=n=>`<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="${db}" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round">${n}</g></svg>`,I0=(n,e)=>Ot(`<path d="M16 6h8v8l7 10a7 7 0 0 1-6 11H15a7 7 0 0 1-6-11l7-10z" fill="#8fa3ad"/><path d="M12.5 21h15l2.500 4a5.500 5.500 0 0 1-5 7.500H15A5.500 5.500 0 0 1 10 25z" fill="${n}" stroke="none"/><path d="M14 25q2 5 6 5" fill="none" stroke="${e}" stroke-width="2"/><rect x="15" y="4" width="10" height="5" rx="1" fill="#8a5a2c"/>`),dd=(n,e,t,i)=>Ot(`<path d="M31 4h5v5L18 27l-5-5z" fill="${n}"/><path d="M33 7L16 24" stroke="${e}" stroke-width="1.600"/><path d="M9 19l12 12" stroke-width="7"/><path d="M9 19l12 12" stroke="${t}" stroke-width="3.200"/><path d="M13 27l-7 7" stroke-width="7"/><path d="M13 27l-7 7" stroke="${i}" stroke-width="3"/>`),Pl=(n,e,t)=>Ot(`<path d="M6 34L30 10" stroke-width="8"/><path d="M6 34L30 10" stroke="${n}" stroke-width="4.500"/><path d="M14 5c10-1 20 9 21 21" fill="none" stroke-width="7"/><path d="M14 5c10-1 20 9 21 21" fill="none" stroke="${e}" stroke-width="3.600"/><path d="M14 5L35 26" stroke="#d8cba8" stroke-width="1.400"/><path d="M36 4l-3 9-6-6z" fill="${t}"/>`),Ns=(n,e,t,i="")=>Ot(`<path d="M7 35L25 15" stroke-width="7"/><path d="M7 35L25 15" stroke="${n}" stroke-width="3.400"/>${i}<circle cx="28" cy="11" r="7" fill="${e}"/><circle cx="26" cy="9" r="2.400" fill="${t}" stroke="none"/>`),P0=(n,e,t)=>Ot(`<path d="M20 4l13 4v11c0 9-6 14-13 17C13 33 7 28 7 19V8z" fill="${n}"/><path d="M20 5v30M8 18h24" stroke="${e}" stroke-width="2.600"/><circle cx="20" cy="18" r="4.600" fill="${t}"/>`),Ll=(n,e,t="")=>Ot(`<path d="M7 27V18C7 9 13 5 20 5s13 4 13 13v9l-5 6V22H12v11z" fill="${n}"/><path d="M20 5v17M7 21h26" stroke="${e}" stroke-width="2.200"/>${t}`),zo=(n,e,t="")=>Ot(`<path d="M12 5l8 4 8-4 7 7-5 6v17H10V18l-5-6z" fill="${n}"/><path d="M20 9v26M10 24h20" stroke="${e}" stroke-width="2.200"/>${t}`),pd=(n,e)=>Ot(`<path d="M9 6h9v17l7 5c5 1 8 2 8 6H9z" fill="${n}"/><path d="M9 12h9M9 30h23" stroke="${e}" stroke-width="2.400"/>`),L0=(n,e)=>Ot(`<path d="M15 5h10v7l9 11a9 9 0 0 1-7 13H13A9 9 0 0 1 6 23l9-11z" fill="#8fa3ad"/><path d="M10 20h20l3 5a7 7 0 0 1-6 9H13a7 7 0 0 1-6-9z" fill="${n}" stroke="none"/><path d="M12 25q2 6 7 6" fill="none" stroke="${e}" stroke-width="2.200"/><path d="M14 3h12v6H14z" fill="#c8902c"/>`),ft={espada:{n:"Espada corta",i:Ot('<path d="M31 5l4 0 0 4L18 26l-4-4z" fill="#a9b6bf"/><path d="M33 7L17 23" stroke="#e3ebef" stroke-width="1.500"/><path d="M10 20l10 10" stroke-width="7"/><path d="M10 20l10 10" stroke="#b98a35" stroke-width="3"/><path d="M13 27l-7 7" stroke-width="7"/><path d="M13 27l-7 7" stroke="#7a4722" stroke-width="3"/>')},escudo:{n:"Escudo de roble",i:Ot('<path d="M20 4l13 4v11c0 9-6 14-13 17C13 33 7 28 7 19V8z" fill="#8a5427"/><path d="M20 4v32M7.500 19h25" stroke="#4c2c14" stroke-width="2"/><path d="M20 4l13 4v11c0 9-6 14-13 17C13 33 7 28 7 19V8z" fill="none"/><circle cx="20" cy="18" r="5" fill="#9aa7b0"/>')},casco:{n:"Casco de hierro",i:Ot('<path d="M7 27V18C7 9 13 5 20 5s13 4 13 13v9l-5 6V22H12v11z" fill="#7d8a94"/><path d="M20 5v17M7 21h26" stroke="#4d5861" stroke-width="2.200"/>')},vida:{n:"Poci\xF3n de vida",m:1,i:I0("#c3352b","#ff9c86")},mana:{n:"Poci\xF3n de man\xE1",m:1,i:I0("#2f5fc4","#9cc0ff")},oro:{n:"Moneda de oro",m:1,i:Ot('<ellipse cx="14" cy="28" rx="9" ry="5" fill="#c8902c"/><ellipse cx="14" cy="24" rx="9" ry="5" fill="#e8b545"/><ellipse cx="27" cy="25" rx="8" ry="4.500" fill="#c8902c"/><ellipse cx="27" cy="21" rx="8" ry="4.500" fill="#e8b545"/><ellipse cx="19" cy="15" rx="8" ry="4.500" fill="#f4cc66"/>')},flecha:{n:"Flecha",m:1,i:Ot('<path d="M8 32L29 11" stroke-width="6"/><path d="M8 32L29 11" stroke="#9a6733" stroke-width="2.600"/><path d="M34 6l-3 11-8-8z" fill="#a9b6bf"/><path d="M6 28l6-1 1 7-6 1z" fill="#c0463a"/>')},calabaza:{n:"Calabaza",m:1,i:Ot('<ellipse cx="12.500" cy="24" rx="8" ry="9" fill="#c96a1e"/><ellipse cx="27.500" cy="24" rx="8" ry="9" fill="#c96a1e"/><ellipse cx="20" cy="24" rx="7.500" ry="10" fill="#e58a33"/><path d="M20 14c0-4 2-6 5-7" stroke-width="6"/><path d="M20 14c0-4 2-6 5-7" stroke="#5f7a35" stroke-width="2.600"/>')},larga:{n:"Espada larga",i:dd("#b9c8d4","#f2f8fb","#d0a040","#5a3a80")},vigia:{n:"Hoja del vig\xEDa",i:dd("#7fa6d8","#dcecff","#e6c25a","#2c4a7a")},negra:{n:"Hoja negra",i:dd("#3a3d4c","#ff6a4a","#b03a2a","#20222c")},ballesta:{n:"Ballesta ligera",i:Pl("#8a5a2c","#a9b6bf","#cfd8de")},caza:{n:"Ballesta de caza",i:Pl("#6b4522","#c39a4a","#e9eef2")},asedio:{n:"Ballesta de asedio",i:Pl("#3c4a66","#8fb4e0","#e9f4ff")},real:{n:"Ballesta real",i:Pl("#7a2a2a","#f0c850","#fff2c0")},brasa:{n:"Bast\xF3n de brasas",i:Ns("#8a5a2c","#f0741c","#ffe08a")},ascua:{n:"Bast\xF3n de ascuas",i:Ns("#5a3a22","#ff5a2a","#ffd45e",'<path d="M20 12l-4-5M27 20l6 3" stroke="#d0a040" stroke-width="3"/>')},igneo:{n:"Bast\xF3n \xEDgneo",i:Ns("#4a2a4a","#e02a1a","#ffb05a",'<path d="M19 13l-5-7M26 21l8 4" stroke="#e6c25a" stroke-width="3.400"/>')},volcan:{n:"Cetro del volc\xE1n",i:Ns("#25232c","#ffb01c","#fff6cf",'<path d="M18 14l-7-7M26 22l9 6" stroke="#c0301a" stroke-width="4"/>')},rama:{n:"Rama helada",i:Ns("#6b4a2a","#7cc8f2","#f2fcff")},escarcha:{n:"Rama de escarcha",i:Ns("#4a5a3a","#5cb4e8","#eafaff",'<path d="M20 12l-5-3M27 20l4 5" stroke="#7fae5a" stroke-width="3"/>')},glaciar:{n:"B\xE1culo del glaciar",i:Ns("#3a5a6a","#3aa0f0","#ffffff",'<path d="M19 13l-5-7M26 21l8 4" stroke="#bfeaff" stroke-width="3.400"/>')},invernal:{n:"B\xE1culo invernal",i:Ns("#e4eef4","#8a7cf2","#ffffff",'<path d="M18 14l-7-7M26 22l9 6" stroke="#7fd8ff" stroke-width="4"/>')},eshierro:{n:"Escudo de hierro",i:P0("#6f7f8c","#3f4a54","#d0a040")},estorre:{n:"Escudo de la torre",i:P0("#2f4f8c","#d9b04a","#f2e2a0")},gorro:{n:"Gorro de cuero",i:Ll("#8a5a34","#573619")},capucha:{n:"Capucha encantada",i:Ll("#4a3a78","#b48cf0",'<circle cx="20" cy="13" r="3" fill="#7ff0ff"/>')},yelmo:{n:"Yelmo de la guardia",i:Ll("#9fb0bd","#d0a040")},yelmoG:{n:"Yelmo del Guardi\xE1n",i:Ll("#2f3f46","#7fae90",'<path d="M8 14L2 5l9 4M32 14l6-9-9 4" fill="#c9bfa0"/><path d="M13 24h5M22 24h5" stroke="#7ff0ff" stroke-width="3"/>')},cuero:{n:"Coraza de cuero",i:zo("#8a5a34","#573619")},malla:{n:"Cota de malla",i:zo("#8896a2","#55626e",'<path d="M13 15l3 3 3-3 3 3 3-3" stroke="#cfd8de" stroke-width="1.600" fill="none"/>')},tunica:{n:"T\xFAnica encantada",i:zo("#4a3a78","#b48cf0")},placas:{n:"Armadura de placas",i:zo("#b4c2cd","#d0a040")},manto:{n:"Manto arcano",i:zo("#7a2438","#f0c850",'<circle cx="20" cy="15" r="3" fill="#7ff0ff"/>')},botas:{n:"Botas de cuero",i:pd("#8a5a34","#573619")},grebas:{n:"Grebas de hierro",i:pd("#7d8a94","#3f4a54")},viento:{n:"Botas del viento",i:pd("#3f8a6a","#c9f7d8")},vidaG:{n:"Poci\xF3n grande de vida",m:1,i:L0("#d8261c","#ffb0a0")},manaG:{n:"Poci\xF3n grande de man\xE1",m:1,i:L0("#2450c8","#a8c8ff")},cola:{n:"Cola de rata",m:1,i:Ot('<path d="M5 31c8 5 13-2 11-9s2-14 10-13 8 10 2 11" stroke-width="8" fill="none"/><path d="M5 31c8 5 13-2 11-9s2-14 10-13 8 10 2 11" stroke="#d98a86" stroke-width="4" fill="none"/>')},hueso:{n:"Hueso viejo",m:1,i:Ot('<path d="M11 24L24 11a5 5 0 1 1 6-1 5 5 0 1 1-1 6L16 29a5 5 0 1 1-6 1 5 5 0 1 1 1-6z" fill="#e4d9bb"/><path d="M15 25L25 15" stroke="#b5a884" stroke-width="2"/>')},oxidada:{n:"Espada oxidada",i:Ot('<path d="M31 5l4 0 0 4L18 26l-4-4z" fill="#9a6a45"/><path d="M33 7L17 23" stroke="#c79a6c" stroke-width="1.500"/><path d="M10 20l10 10" stroke-width="7"/><path d="M10 20l10 10" stroke="#6b5a45" stroke-width="3"/><path d="M13 27l-7 7" stroke-width="7"/><path d="M13 27l-7 7" stroke="#4d3423" stroke-width="3"/>')},sello:{n:"Sello del Guardi\xE1n",i:Ot('<circle cx="20" cy="20" r="14" fill="#2c5f6b"/><circle cx="20" cy="20" r="9" fill="#123139"/><path d="M20 12v16M14 16l12 8M26 16l-12 8" stroke="#7ff0ff" stroke-width="2.400"/>')},ascuaV:{n:"Ascua viva",m:1,i:Ot('<path d="M20 4c3 7 12 10 12 20a12 11 0 0 1-24 0c0-7 5-9 6-14 3 2 4 4 4 7 3-4 3-8 2-13z" fill="#e8541c"/><path d="M20 18c2 5 6 6 6 11a6 6 0 0 1-12 0c0-5 4-6 6-11z" fill="#ffd45e" stroke="none"/><path d="M9 34h22" stroke="#4a2a22" stroke-width="4"/>')},placaN:{n:"Placa ennegrecida",m:1,i:Ot('<path d="M8 8l12-4 12 4 2 14-14 14L6 22z" fill="#3c3a44"/><path d="M13 12l6 8-3 5 6 6M27 11l-4 7" stroke="#ff7a2a" stroke-width="2.400" fill="none"/>')},corona:{n:"Fragmento de corona",m:1,i:Ot('<path d="M5 30l3-20 7 9 4-15 5 14 8-8 1 20z" fill="#2c2a33"/><path d="M7 27h25" stroke="#d0a040" stroke-width="3.200"/><circle cx="19" cy="22" r="3" fill="#ff5a2a"/>')},coronaC:{n:"Corona de cenizas",i:Ot('<path d="M5 31l1-20 7 8 3-15 4 12 4-12 3 15 7-8 1 20z" fill="#25232c"/><path d="M6 28h28" stroke="#ff7a2a" stroke-width="3.600"/><circle cx="20" cy="22" r="3.400" fill="#ffd45e"/>')},carta:{n:"Carta de bienvenida",txt:"Bienvenido a Cenizas. Este casillero es tuyo: lo que guardes aqu\xED estar\xE1 en todos los dep\xF3sitos del reino. \u2014 El banquero",i:Ot('<path d="M5 10h30v21H5z" fill="#d9c8a0"/><path d="M5 10l15 12 15-12" fill="none"/><circle cx="20" cy="24" r="4.500" fill="#a8302a"/>')}},wi={moch:16,cofre:40,alm:40,band:20},N0="cenizas-deposito-1",U0=()=>({moch:[["gorro",1],["vida",12],["mana",8],["oro",150],["flecha",60],["calabaza",3]],cofre:[],alm:[],band:[["carta",1]]}),pb=n=>n&&Object.keys(wi).every(e=>Array.isArray(n[e])&&n[e].length<=wi[e]&&n[e].every(t=>Array.isArray(t)&&Object.hasOwn(ft,t[0])&&Number.isInteger(t[1])&&t[1]>0)),Ye;try{Ye=JSON.parse(localStorage.getItem(N0))}catch{}pb(Ye)||(Ye=U0());Number.isFinite(Ye.banco)&&Ye.banco>=0||(Ye.banco=0);Ye.banco=Math.floor(Ye.banco);var Ti=()=>{try{localStorage.setItem(N0,JSON.stringify(Ye))}catch{}},md={cofre:["Cofre","Guarda de todo"],alm:["Almac\xE9n","Solo lo que se apila"],band:["Bandeja","Cartas, paquetes y compras"],merc:["Mercado","Comprar y vender"]},ii="cofre",Dl=!1,Aa=n=>{Vn("dmsg").textContent=n};function gd(n,e,t){let i=Ye[n]&&Ye[n][t];if(!i)return!1;let s=ft[i[0]];if(e==="alm"&&!s.m)return Aa(s.n+" no se apila: va en el Cofre."),!1;if(e==="band"||e==="merc")return Aa(e==="band"?"En la Bandeja solo recibes. Guarda en Cofre o Almac\xE9n.":"El mercado abre con el modo online."),!1;let r=s.m&&Ye[e].find(a=>a[0]===i[0]);return!r&&Ye[e].length>=wi[e]?(Aa(e==="moch"?"Tu mochila est\xE1 llena.":"No queda espacio."),!1):(Ye[n].splice(t,1),r?r[1]+=i[1]:Ye[e].push(i),Ti(),Aa(s.txt&&e==="moch"?s.txt:(e==="moch"?"Sacaste: ":"Guardaste: ")+s.n+(i[1]>1?" \xD7"+i[1]:"")),!0)}function D0(n,e,t){n.textContent="";for(let i=0;i<t;i++){let s=Ye[e][i],r=document.createElement(s?"button":"div");r.className="hu",s&&(r.innerHTML=ft[s[0]].i+(s[1]>1?`<b>${s[1]}</b>`:s[2]?`<b>+${s[2]}</b>`:""),r.title=ft[s[0]].n,r.setAttribute("aria-label",(e==="moch"?"Guardar ":"Sacar ")+ft[s[0]].n+(s[1]>1?", "+s[1]:"")),r.onclick=()=>{gd(e,e==="moch"?ii:"moch",i),xd()}),n.append(r)}}function xd(){document.querySelectorAll("#dtabs button").forEach(e=>e.setAttribute("aria-selected",e.dataset.t===ii)),Vn("dsub").textContent=md[ii][1]+(ii==="merc"?"":` \xB7 ${Ye[ii].length}/${wi[ii]}`);let n=ii==="merc";Vn("dg").hidden=n,Vn("dmer").hidden=!n,n||D0(Vn("dg"),ii,Math.max(Ye[ii].length,wi[ii])),Vn("dmo").textContent=`Mochila \xB7 ${Ye.moch.length}/${wi.moch}`,D0(Vn("dm"),"moch",wi.moch)}for(let n in md){let e=document.createElement("button");e.textContent=md[n][0],e.dataset.t=n,e.setAttribute("role","tab"),e.onclick=()=>{ii=n,Aa(""),xd()},Vn("dtabs").append(e)}var nn={get abierta(){return Dl},abre(n){Dl=!0,ii="cofre",Vn("dtit").textContent="Casillero "+n,Aa("Toca un objeto para guardarlo o sacarlo."),xd(),Vn("dep").hidden=!1,Vn("dv").focus({preventScroll:!0})},cierra(){Dl&&(Dl=!1,Vn("dep").hidden=!0)},datos:()=>Ye,reinicia(){Ye=U0(),Ti()}};Vn("dx").onclick=()=>nn.cierra();addEventListener("keydown",n=>{n.key==="Escape"&&nn.cierra()});var dt=n=>Ye.moch.reduce((e,t)=>e+(t[0]===n?t[1]:0),0),Ei=(n,e=1)=>{if(dt(n)<e)return!1;for(let t=Ye.moch.length-1;t>=0&&e>0;t--){let i=Ye.moch[t];if(i[0]!==n)continue;let s=Math.min(e,i[1]);i[1]-=s,e-=s,i[1]<1&&Ye.moch.splice(t,1)}return Ti(),!0},O0=n=>Ei(n,1),vd=n=>{let e=Ye.moch.splice(n,1)[0];return Ti(),e},yd=n=>Ye.moch.length<wi.moch||!!(ft[n].m&&Ye.moch.some(e=>e[0]===n)),Us=(n,e,t)=>{let i=ft[n],s=i.m&&Ye.moch.find(r=>r[0]===n);if(s)s[1]+=e;else{if(Ye.moch.length>=wi.moch)return!1;Ye.moch.push(t?[n,e,t]:[n,e])}return Ti(),!0},wa=()=>Ye.moch,Nl=wi.moch,Bo=()=>Ye.banco,pr=()=>dt("oro")+Ye.banco,ko=n=>{if(pr()<n)return!1;let e=Math.min(n,dt("oro"));return e&&Ei("oro",e),Ye.banco-=n-e,Ti(),!0},Ul=n=>{Us("oro",n)||(Ye.banco+=n,Ti())},F0=n=>(n=Math.min(n,dt("oro")),n<1?0:(Ei("oro",n),Ye.banco+=n,Ti(),n)),z0=n=>(n=Math.min(n,Ye.banco),n<1?0:Us("oro",n)?(Ye.banco-=n,Ti(),n):-1),B0=n=>{Ye[n]||(Ye[n]=1,Ti())},k0=n=>!!Ye[n]||n==="piso2"&&(dt("sello")>0||Ye.cofre.some(e=>e[0]==="sello"));var Qd={};u1(Qd,{ENEM:()=>Sn,anima:()=>xn,arranca:()=>Kd,avanzaCombate:()=>Zd,aviso:()=>an,cambia:()=>jd,cercano:()=>bg,estaMuerto:()=>Rr,lanzaHechizo:()=>zd,lanzaId:()=>Cg,letrerosCombate:()=>ec,libro:()=>us,mmaxDe:()=>aS,objetivo:()=>Nb,pintaHud:()=>bn,pocion:()=>Da,postura:()=>ih,prueba:()=>lS,rearma:()=>Gd,revive:()=>Ig,ritmo:()=>qd,rumbo:()=>$d,sacos:()=>cS,sacude:()=>Xd,sala:()=>Hd,segura:()=>Fa,suelta:()=>Ko,suelto:()=>Yd,toca:()=>Wd,traeMonstruos:()=>sh,viste:()=>Mg,vmaxDe:()=>oS});var Md=(n,e)=>n+Math.random()*(e-n),Ho=(n,e)=>Math.floor(Md(n,e+1)),Lt=[{n:"Caballero",arma:"Espada",vida:170,vn:15,mana:55,mn:5,rv:1.2,rm:1,atk:10,arm:7,esc:1,alc:1.35,b:{arma:1.1,escudo:1.1,magia:3}},{n:"Palad\xEDn",arma:"Ballesta",vida:150,vn:10,mana:60,mn:15,rv:1,rm:1.4,atk:10,arm:6,esc:0,alc:5.6,dist:1,b:{arma:1.1,escudo:1.1,magia:1.4}},{n:"Mago",arma:"Bast\xF3n",vida:125,vn:5,mana:75,mn:30,rv:.6,rm:2,arm:4,esc:0,alc:5.2,vara:[8,18],b:{arma:2,escudo:1.5,magia:1.1}},{n:"Druida",arma:"Bast\xF3n",vida:130,vn:5,mana:75,mn:30,rv:.7,rm:2,arm:4,esc:0,alc:5.2,vara:[7,16],b:{arma:1.8,escudo:1.5,magia:1.1}}],mr=n=>n.n/5,Ci=(n,e)=>(t,i)=>[mr(t)+(t.arma[0]+i.atk)*n,mr(t)+(t.arma[0]+i.atk)*e],Wt=(n,e,t,i)=>(s,r)=>[(mr(s)+s.magia[0]*n+e)*(r.poder||1),(mr(s)+s.magia[0]*t+i)*(r.poder||1)],gr=[[{id:"golpe",n:"Golpe brutal",mana:15,niv:1,cd:4,alc:1.45,t:"uno",f:Ci(.55,1.15)},{id:"cura",n:"Cerrar heridas",mana:20,niv:1,cd:1.5,t:"cura",f:Wt(4,25,7.95,51)},{id:"giro",n:"Giro de acero",mana:25,niv:2,cd:5,rad:2.1,t:"yo",f:Ci(.4,.95)},{id:"espadav",n:"Espada voladora",mana:20,niv:4,cd:5,alc:5,t:"uno",f:Ci(.5,1)},{id:"carga",n:"Carga",mana:25,niv:6,cd:14,t:"bufo",b:"prisa",s:7,x:"corres mucho m\xE1s r\xE1pido"},{id:"desafio",n:"Desaf\xEDo",mana:25,niv:8,cd:16,rad:5.5,t:"bufo",b:"reto",s:8,x:"los enemigos cercanos van contra ti y te hacen 40 % menos da\xF1o"},{id:"tajo",n:"Tajo sangriento",mana:30,niv:10,cd:6,alc:2.3,ang:1.05,t:"cono",f:Ci(.55,1.1),dot:[5,.13,"sangra"]},{id:"furia",n:"Furia de sangre",mana:40,niv:13,cd:26,t:"bufo",b:"fuerza",s:12,x:"35 % m\xE1s da\xF1o"},{id:"rompe",n:"Rompesuelos",mana:50,niv:16,cd:10,rad:3.1,t:"yo",f:Ci(.6,1.2),aturde:1.8},{id:"aniquila",n:"Aniquilaci\xF3n",mana:65,niv:20,cd:18,alc:1.6,t:"uno",f:Ci(1.9,3.2)}],[{id:"santo",n:"Virote sagrado",mana:20,niv:1,cd:2,alc:5.6,t:"uno",f:Wt(1.8,14,3,24)},{id:"cura",n:"Luz sanadora",mana:20,niv:1,cd:1.5,t:"cura",f:Wt(4,22,7,42)},{id:"lluvia",n:"Lluvia de virotes",mana:35,niv:2,cd:5,alc:5.6,rad:1.9,t:"zona",f:Ci(.4,.9)},{id:"etereo",n:"Lanza et\xE9rea",mana:18,niv:4,cd:3,alc:6,t:"uno",f:Ci(.5,1)},{id:"paso",n:"Paso ligero",mana:30,niv:6,cd:14,t:"bufo",b:"prisa",s:8,x:"corres mucho m\xE1s r\xE1pido"},{id:"triple",n:"Disparo triple",mana:40,niv:8,cd:6,alc:5.8,t:"varios",k:3,f:Ci(.4,.8)},{id:"gracia",n:"Gracia divina",mana:65,niv:10,cd:5,t:"cura",f:Wt(7,60,11,100)},{id:"halcon",n:"Ojo de halc\xF3n",mana:50,niv:13,cd:26,t:"bufo",b:"ojo",s:12,x:"35 % m\xE1s da\xF1o y nunca fallas"},{id:"perfora",n:"Virote perforante",mana:55,niv:16,cd:7,alc:7,anc:.75,t:"linea",f:Ci(.9,1.7)},{id:"caldera",n:"C\xEDrculo sagrado",mana:100,niv:20,cd:9,rad:3.3,t:"yo",f:Wt(5,40,8,72)}],[{id:"llama",n:"Llamarada",mana:20,niv:1,cd:2,alc:5.2,t:"uno",f:Wt(1.4,12,2.2,22)},{id:"cura",n:"Aliento c\xE1lido",mana:20,niv:1,cd:1.5,t:"cura",f:Wt(1.8,14,3.2,24)},{id:"estallido",n:"Estallido de fuego",mana:40,niv:2,cd:4,alc:5.2,rad:2.1,t:"zona",f:Wt(1.8,16,3,30)},{id:"cadena",n:"Rel\xE1mpago en cadena",mana:35,niv:4,cd:4,alc:5.4,t:"cadena",k:3,f:Wt(1.6,14,2.5,26)},{id:"manto",n:"Escudo de man\xE1",mana:50,niv:6,cd:24,t:"bufo",b:"manto",s:16,x:"el da\xF1o gasta tu man\xE1 en vez de tu vida"},{id:"ola",n:"Ola de fuego",mana:55,niv:8,cd:6,alc:4.6,ang:.62,t:"cono",f:Wt(2.2,18,3.6,34),dot:[4,.12,"quema"]},{id:"viento",n:"Viento arcano",mana:45,niv:10,cd:14,t:"bufo",b:"prisa",s:9,x:"corres mucho m\xE1s r\xE1pido"},{id:"haz",n:"Gran haz de energ\xEDa",mana:80,niv:13,cd:7,alc:7.2,anc:.85,t:"linea",f:Wt(3,28,4.8,52)},{id:"sombra",n:"Toque de sombra",mana:75,niv:16,cd:9,alc:5,t:"uno",f:Wt(4.4,46,7,80)},{id:"meteoros",n:"Lluvia de meteoros",mana:170,niv:20,cd:22,alc:5.4,rad:4.2,t:"zona",f:Wt(5,55,8,95)}],[{id:"hielo",n:"Lanza de hielo",mana:20,niv:1,cd:2,alc:5.2,t:"uno",f:Wt(1.4,10,2.2,18),frena:2.5},{id:"cura",n:"Savia de la tierra",mana:25,niv:1,cd:1.5,t:"cura",rad:3.2,f:Wt(3.2,26,5.6,44)},{id:"ventisca",n:"Ventisca",mana:40,niv:2,cd:4,rad:2.6,t:"yo",f:Wt(1.6,12,2.7,24),frena:4},{id:"zarza",n:"Zarza venenosa",mana:25,niv:4,cd:4,alc:5.2,t:"uno",f:Wt(1.2,9,1.9,17),dot:[7,.24,"envenena"]},{id:"raices",n:"Ra\xEDces",mana:35,niv:6,cd:10,alc:5.4,rad:1.7,t:"zona",f:Wt(.9,6,1.4,11),raiz:4},{id:"bosque",n:"Abrazo del bosque",mana:75,niv:8,cd:6,t:"cura",rad:4.4,f:Wt(5.5,55,9,92)},{id:"escarcha",n:"Ola de escarcha",mana:50,niv:10,cd:6,alc:4.6,ang:.62,t:"cono",f:Wt(2,16,3.3,30),frena:4},{id:"ciervo",n:"Esp\xEDritu del ciervo",mana:45,niv:13,cd:14,t:"bufo",b:"prisa",s:9,x:"corres mucho m\xE1s r\xE1pido"},{id:"brotes",n:"Brotes de vida",mana:85,niv:16,cd:22,rad:4.4,t:"bufo",b:"brota",s:10,x:"t\xFA y tus aliados cercanos recuperan vida cada segundo"},{id:"invierno",n:"Invierno eterno",mana:180,niv:20,cd:22,rad:4.4,t:"yo",f:Wt(4.6,50,7.4,86),frena:5}]],Os=6,xr=n=>Math.round((((n-6)*n+17)*n-12)/6*100),mb={arma:50,escudo:100},Ol=(n,e,t)=>n==="magia"?400*Math.pow(t.b.magia,e):(t.dist&&n==="arma"?30:mb[n])*Math.pow(t.b[n],e-10),V0="cenizas-heroes-1",gb=n=>({exp:0,n:1,v:Lt[n].vida,m:Lt[n].mana,arma:[10,0],escudo:[10,0],magia:[0,0]}),Vo=n=>typeof n=="number"&&isFinite(n)&&n>=0,xb=n=>n&&Vo(n.exp)&&n.exp<1e12&&["arma","escudo","magia"].every(e=>Array.isArray(n[e])&&Vo(n[e][0])&&n[e][0]<400&&Vo(n[e][1]))&&Vo(n.v)&&Vo(n.m),qt;try{qt=JSON.parse(localStorage.getItem(V0))}catch{}qt=Lt.map((n,e)=>Array.isArray(qt)&&xb(qt[e])?qt[e]:gb(e));var In=(n,e)=>Lt[e].vida+Lt[e].vn*(n.n-1),vi=(n,e)=>Lt[e].mana+Lt[e].mn*(n.n-1),bd=n=>{for(;n.exp>=xr(n.n+1);)n.n++;for(;n.n>1&&n.exp<xr(n.n);)n.n--};qt.forEach((n,e)=>{n.exp=Math.floor(n.exp),n.n=1,bd(n),n.v=Math.min(n.v,In(n,e)),n.m=Math.min(n.m,vi(n,e)),n.v<1&&(n.v=In(n,e),n.m=vi(n,e))});qt.forEach((n,e)=>{let t=gr[e].map(s=>s.id),i=Array.isArray(n.barra)?n.barra.slice(0,Os).map((s,r,a)=>t.includes(s)&&a.indexOf(s)===r?s:null):[];for(;i.length<Os;)i.push(null);Array.isArray(n.barra)||gr[e].filter(s=>s.niv<=n.n).slice(0,Os).forEach((s,r)=>i[r]=s.id),n.barra=i});var Go=(n,e)=>gr[n].find(t=>t.id===qt[n].barra[e]);function H0(n,e,t){let i=qt[n].barra,s=i.indexOf(t);s===e?i[e]=null:(s>=0&&(i[s]=i[e]),i[e]=t),Pn()}qt.forEach((n,e)=>{let t=n.eq&&typeof n.eq=="object"?n.eq:null,i={};for(let s of["arma","escudo","casco","torso","botas"]){let r=t&&t[s];i[s]=Array.isArray(r)&&wt[r[0]]&&wt[r[0]].s===s&&wt[r[0]].v.includes(e)?[r[0],Math.max(0,Math.min(5,r[1]|0))]:null}i.arma||(i.arma=[w0[e],0]),!t&&e===0&&(i.escudo=["escudo",0]),n.eq=i,n.ben=Math.max(0,Math.min(5,n.ben|0))});var _d=[],os=n=>_d[n]||(_d[n]=(()=>{let e=Object.create(Lt[n]);e.poder=1,e.vel=1,e.def=0;let t=Lt[n].arm;for(let i in qt[n].eq){let s=qt[n].eq[i];if(!s)continue;let r=Sa(...s);r.atk&&(e.atk=r.atk),r.vara&&(e.vara=r.vara),t+=r.arm,e.poder*=r.poder,e.vel*=r.vel,r.def&&(e.def=r.def)}return e.arm=t,e})()),Ea=(n,e,t)=>{qt[n].eq[e]=t,_d[n]=null,Pn()},bt=qt,Pn=()=>{try{localStorage.setItem(V0,JSON.stringify(qt))}catch{}},Ta=[];function G0(n,e){let t=qt[n],i=t.n;t.exp+=e,bd(t),t.n>i&&(t.v=In(t,n),t.m=vi(t,n)),Ta.length=0;for(let s of gr[n])if(s.niv>i&&s.niv<=t.n){Ta.push(s);let r=t.barra.indexOf(null);r>=0&&!t.barra.includes(s.id)&&(t.barra[r]=s.id)}return t.n-i}function W0(n,e,t=1){let i=qt[n],s=i[e];s[1]+=t;let r=0;for(;s[1]>=Ol(e,s[0],Lt[n]);)s[1]-=Ol(e,s[0],Lt[n]),s[0]++,r++;return r}function Sd(n){let e=qt[n],t=os(n);if(t.vara)return Ho(...t.vara)+Math.round(mr(e));if(t.dist&&Math.random()<.1)return null;let i=(t.dist?.09:.085)*t.atk*e.arma[0]+mr(e);return Math.round(Md(mr(e),i))}function Ad(n,e,t=1){let[i,s]=e.f(qt[n],os(n));return Math.round(Md(i,s)*t)}function q0(n,e,t,i=1,s=!1){let r=qt[n],a=os(n),o=t?Ho(...t):Ho(0,e);a.def&&(o-=Ho(0,Math.round(r.escudo[0]*a.def)));let c=a.arm>14?14+(a.arm-14)*.4:a.arm;o-=Ho(Math.floor(c/2),Math.floor(c))*.5,o=Math.max(0,Math.round(o*i));let l=o;if(s){let h=Math.min(r.m,l);r.m-=h,l-=h}return r.v=Math.max(0,r.v-l),o}function X0(n){let e=qt[n],t=e.n,i=e.ben,s=.1*(1-.15*i),r=Math.floor(e.exp*s);e.exp-=r;for(let a of["arma","escudo","magia"])e[a][1]*=1-s;return bd(e),e.v=In(e,n),e.m=vi(e,n),e.ben=0,Pn(),{exp:r,niv:t-e.n,ben:i,oro:.2*(1-.15*i)}}var kl=340,W={CHISPA:0,ANILLO:1,TAJO:2,FUEGO:3,VIROTE:4,HIELO:5,DESTELLO:6,COLUMNA:7,MARCO:8,HUMO:9,CRUZ:10,COPO:11,RAYO:12,HAZ:13,ESPINA:14,SOMBRA:15,ESPADA:16,BURBUJA:17,HOJA:18,GRIETA:19,PIEDRA:20,CRUZTAJO:21,LANZA:22,ALAS:23,OJO:24,SELLO:25,CALAVERA:26,ASTAS:27},Wo=[],wd=[],Fs=new Ml;Fs.setAttribute("position",new At(new Float32Array([-1,-1,0,1,-1,0,1,1,0,-1,1,0]),3));Fs.setIndex([0,1,2,0,2,3]);var Fl=new xi(new Float32Array(kl*3),3),zl=new xi(new Float32Array(kl*4),4),Bl=new xi(new Float32Array(kl*4),4);for(let n of[Fl,zl,Bl])n.setUsage(s0);Fs.setAttribute("aP",Fl);Fs.setAttribute("aS",zl);Fs.setAttribute("aC",Bl);Fs.instanceCount=0;var Y0=new un({transparent:!0,depthTest:!1,depthWrite:!1,blending:_f,blendSrc:Mf,blendDst:xo,uniforms:{t:{value:0}},vertexShader:"attribute vec3 aP;attribute vec4 aS,aC;varying vec2 q;varying vec4 c;varying float k;void main(){q=position.xy;c=aC;k=aS.w;float a=aS.z,s=sin(a),o=cos(a);vec2 d=position.xy*aS.xy*.5;d=vec2(d.x*o-d.y*s,d.x*s+d.y*o);vec4 v=viewMatrix*vec4(aP,1.);v.xy+=d;gl_Position=projectionMatrix*v;}",fragmentShader:`precision highp float;varying vec2 q;varying vec4 c;varying float k;uniform float t;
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
 gl_FragColor=vec4(o,a); }`}),qo=new Ct(Fs,Y0);qo.frustumCulled=!1;qo.renderOrder=5;var Hn=(n,e)=>n===void 0?e:n;function Q(n){return n.t=-(n.e||0),Wo.push(n),n}function vr(n){wd.push(n)}function sn(n,e,t,i,s,r,a={}){for(let o=0;o<i;o++){let c=Math.random()*6.283,l=Hn(a.v,2)*(.45+Math.random()*.8),h=Hn(a.w,.14)*(.7+Math.random()*.6);Q({tipo:s,c:Array.isArray(r[0])?r[o%r.length]:r,x:n,y:e,z:t,vx:Math.cos(c)*l,vy:Math.sin(c)*l*.8,vz:Hn(a.vz,1.6)*(.3+Math.random()),g:Hn(a.g,6),w:h,h,w1:h*Hn(a.fin,.5),r:Math.random()*6,vr:Hn(a.vr,0)*(Math.random()-.5),d:Hn(a.d,.45)*(.7+Math.random()*.6)})}}function $0(n,e){Y0.uniforms.t.value=e%1e3;let t=0,i=(s,r)=>{if(t>=kl)return;let a=1-(1-r)*(1-r);Fl.setXYZ(t,s.x,s.y,s.z);let o=s.w+(Hn(s.w1,s.w)-s.w)*a,c=Hn(s.h,s.w)+(Hn(s.h1,Hn(s.w1,s.w)*Hn(s.h,s.w)/s.w)-Hn(s.h,s.w))*a;zl.setXYZW(t,o,c,s.r||0,s.tipo),Bl.setXYZW(t,s.c[0],s.c[1],s.c[2],r),t++};for(let s=Wo.length-1;s>=0;s--){let r=Wo[s];if(r.t+=n,!(r.t<0)){if(r.t>=r.d){Wo.splice(s,1);continue}r.sigue&&(r.x=r.sigue.x+(r.dx||0),r.y=r.sigue.y+(r.dy||0)),r.vx!==void 0&&(r.x+=r.vx*n,r.y+=r.vy*n,r.z+=r.vz*n,r.vz-=(r.g||0)*n,r.z<.04&&r.vz<0&&(r.z=.04,r.vx*=.3,r.vy*=.3,r.vz=0)),r.vr&&(r.r+=r.vr*n)}}for(let s of Wo)s.t>=0&&i(s,s.t/s.d);for(let s of wd)i(s,s.u||0);wd.length=0,Fs.instanceCount=t,qo.visible=t>0,Fl.needsUpdate=zl.needsUpdate=Bl.needsUpdate=!0}var Te=Math.random,Ln=Math.PI,j0=Math.hypot,ue={fue:[1,.45,.1],oro:[1,.8,.35],bla:[1,.95,.85],azul:[.45,.8,1],ray:[.62,.72,1],vio:[.66,.28,1],ver:[.4,1,.45],hoja:[.35,.72,.28],roj:[1,.16,.1],san:[.85,.08,.08],nieve:[.8,.95,1],pie:[.4,.38,.4]};function Z0(n){let{X:e,espera:t,anima:i,POS:s,ALZAS:r,GIRO:a,PISOTON:o,punta:c,lanza:l,impacto:h,dana:u,tajo:f,brasa:d,tiembla:m,en:x,lista:g}=n,p=(M,_,v,T,b,C={})=>Q({tipo:W.ANILLO,c:T,x:M,y:_,z:.06,w:C.de??.5,h:(C.de??.5)*.75,w1:v*2.1,h1:v*1.58,d:b,e:C.e||0,sigue:C.sigue}),w=(M,_,v,T,b=ue.pie,C={})=>{for(let P=0;P<v;P++){let F=P/v*2*Ln+Te(),O=(.3+.7*Te())*T;Q({tipo:W.HUMO,c:b,x:M+Math.cos(F)*O,y:_+Math.sin(F)*O*.85,z:.15,vx:Math.cos(F)*.9,vy:Math.sin(F)*.7,vz:C.vz??.8,w:C.w||.35,w1:C.w1||.9,d:.55+Te()*.35,e:C.e||0})}},S=(M,_,v,T,b=0)=>{for(let C=0;C<v;C++)Q({tipo:W.FUEGO,c:ue.fue,x:M+(Te()-.5)*T*2,y:_+(Te()-.5)*T*1.5,z:.25+Te()*.5,vx:0,vy:0,vz:1.4+Te(),w:.5+Te()*.5,w1:.12,r:-Ln/2,d:.45+Te()*.35,e:b+Te()*.12})},y=(M,_,v,T,b,C,P={})=>{let[F,O]=e.pant(M.x,M.y,M.z),[q,V]=e.pant(_.x,_.y,_.z);return Q({tipo:v,c:T,x:(M.x+_.x)/2,y:(M.y+_.y)/2,z:(M.z+_.z)/2,w:j0(q-F,V-O),h:b,w1:j0(q-F,V-O),h1:P.h1??b,r:Math.atan2(V-O,q-F),d:C,e:P.e||0})},U=(M,_)=>_?Math.atan2(_.y-M.y,_.x-M.x):M.a,I=(M,_,v,T={})=>{for(let b of M)u(b,_(),{gr:1,...T}),n.estado(b,v)},L=(M,_)=>{i(M,a.corta);for(let v=0;v<2;v++)p(M.x,M.y,1.1,_,.45,{sigue:M,e:v*.12});w(M.x,M.y,8,.5,[.45,.44,.42],{w:.25,w1:.6}),sn(M.x,M.y,.5,10,W.DESTELLO,_,{v:1.6,w:.2,vz:2,g:2,d:.6})};return{espadav({p:M,e:_,D:v,H:T}){i(M,s[0]),t(.2,()=>{let b={x:M.x,y:M.y,z:1.15};l(b,_,W.ESPADA,[.8,.88,.95],{w:1.15,h:1.15,v:11,gira:22,cola:ue.bla},()=>{h(_,ue.bla,12),f(_,U(M,_),ue.bla,1.2),I([_],v,T)})})},desafio({p:M,H:_}){i(M,r[0]),t(.25,()=>{m(.12);for(let v=0;v<2;v++)p(M.x,M.y,_.rad*.8,[.8,.12,.08],.6,{e:v*.16});for(let v=0;v<10;v++){let T=v/10*2*Ln;Q({tipo:W.DESTELLO,c:ue.roj,x:M.x+Math.cos(T)*.7,y:M.y+Math.sin(T)*.5,z:1.6,vx:Math.cos(T)*3,vy:Math.sin(T)*2.4,vz:.6,w:.4,w1:.1,d:.5})}for(let v of x(M.x,M.y,_.rad))v.D.fijo||(v.sac=9,Q({tipo:W.MARCO,c:ue.roj,sigue:v,x:v.x,y:v.y,z:v.D.alto+.3,w:.4,h:.4,w1:.75,h1:.75,d:.7}))})},tajo({p:M,e:_,D:v,H:T}){i(M,s[0]);let b=U(M,_);t(.2,()=>{for(let P=0;P<3;P++)f(M,b,P===1?ue.bla:ue.san,1.9+P*.55,P*.05);m(.1);let C=n.cono(M,b,T);I(C,v,T,{col:"#ff4a3c"});for(let P of C)sn(P.x,P.y,1.1,14,W.CHISPA,[ue.san,[.55,.03,.05]],{v:2.6,w:.14,vz:2.4,d:.6})})},furia({p:M}){i(M,r[0]),t(.25,()=>{m(.15),p(M.x,M.y,1.8,ue.san,.5,{sigue:M}),Q({tipo:W.COLUMNA,c:[1,.2,.12],sigue:M,x:M.x,y:M.y,z:2.4,w:1.5,h:3.3,d:.8});for(let _=0;_<16;_++)Q({tipo:W.CHISPA,c:ue.roj,x:M.x+(Te()-.5)*1.1,y:M.y+(Te()-.5)*.7,z:.1+Te()*.4,vx:0,vy:0,vz:2+Te()*2,w:.15,w1:.03,d:.6+Te()*.4})})},rompe({p:M,D:_,H:v}){i(M,o.rapido),t(.42,()=>{m(.32);for(let T=0;T<3;T++)p(M.x,M.y,v.rad*(.55+T*.25),T?[.85,.68,.42]:ue.bla,.45,{e:T*.06});w(M.x,M.y,22,v.rad,[.42,.36,.3],{w1:1.1});for(let T=0;T<9;T++){let b=T/9*2*Ln+.2,C=v.rad;y({x:M.x+Math.cos(b)*.4,y:M.y+Math.sin(b)*.35,z:.05},{x:M.x+Math.cos(b)*C,y:M.y+Math.sin(b)*C*.9,z:.05},W.GRIETA,[1,.55,.18],.42,1.1)}for(let T=0;T<16;T++){let b=Te()*6.28;Q({tipo:W.PIEDRA,c:[.45,.44,.46],x:M.x+Math.cos(b)*Te()*v.rad,y:M.y+Math.sin(b)*Te()*v.rad*.85,z:.1,vx:Math.cos(b),vy:Math.sin(b)*.8,vz:3.5+Te()*2.5,g:11,w:.18+Te()*.16,vr:12,d:.75})}I(x(M.x,M.y,v.rad),_,v,{col:"#ffc66b"})})},aniquila({p:M,e:_,D:v,H:T}){i(M,s[0].lento),Q({tipo:W.ANILLO,c:ue.roj,sigue:_,x:_.x,y:_.y,z:1,w:3.2,w1:.4,d:.42}),t(.42,()=>{let b=U(M,_);m(.4);for(let C=0;C<2;C++)f(M,b+(C?.5:-.5),C?ue.bla:ue.roj,2.9,C*.04);Q({tipo:W.CRUZTAJO,c:[1,.3,.18],x:_.x,y:_.y,z:1.1,w:1.6,w1:3.3,d:.5}),Q({tipo:W.DESTELLO,c:ue.bla,x:_.x,y:_.y,z:1.1,w:1.2,w1:4.4,d:.3}),p(_.x,_.y,2.2,ue.roj,.5),sn(_.x,_.y,1.1,26,W.CHISPA,[ue.roj,ue.oro,ue.bla],{v:4.5,w:.16,vz:3,d:.8}),d(_.x,_.y,1,1.7,.5,.4),I([_],v,T,{col:"#ff3020"})})},etereo({p:M,e:_,D:v,H:T}){i(M,s[0]),t(.2,()=>l({x:M.x,y:M.y,z:1.4},_,W.LANZA,[.7,.92,1],{w:1.7,h:.42,v:14,cola:[.7,.92,1]},()=>{h(_,[.7,.92,1],10);for(let b=0;b<3;b++)Q({tipo:W.ANILLO,c:[.7,.92,1],x:_.x,y:_.y,z:1,w:.2,w1:1+b*.5,d:.3,e:b*.05});I([_],v,T,{col:"#bfeaff"})}))},triple({p:M,l:_,D:v,H:T}){i(M,s[1]);for(let b=0;b<3;b++)t(.19+b*.09,()=>{let C=_[b%_.length];if(!C)return;let P=c(M);Q({tipo:W.DESTELLO,c:ue.oro,x:P.x,y:P.y,z:P.z,w:.3,w1:.8,d:.12}),l(P,C,W.VIROTE,[.95,.62,.22],{w:1,h:.3,v:15+b,cola:ue.oro},()=>{h(C,ue.oro,8),I([C],v,T)})})},gracia({p:M,D:_,cura:v}){i(M,r[1]),t(.28,()=>{v(M,_()),Q({tipo:W.ALAS,c:ue.oro,sigue:M,x:M.x,y:M.y,z:1.35,w:1.6,h:1.2,w1:2.9,h1:2.1,d:1}),Q({tipo:W.COLUMNA,c:ue.oro,sigue:M,x:M.x,y:M.y,z:3.1,w:1.9,h:4.2,d:1.1});for(let T=0;T<3;T++)p(M.x,M.y,1.7,ue.oro,.7,{sigue:M,e:T*.15});sn(M.x,M.y,.4,16,W.DESTELLO,ue.oro,{v:1.1,w:.26,vz:3,g:2,d:1})})},halcon({p:M}){i(M,r[1]),t(.25,()=>{Q({tipo:W.OJO,c:ue.oro,sigue:M,x:M.x,y:M.y,z:2.9,w:.5,h:.35,w1:1.5,h1:1.05,d:1.1});for(let _=0;_<2;_++)p(M.x,M.y,1.4,ue.oro,.5,{sigue:M,e:_*.12});sn(M.x,M.y,1.8,10,W.CHISPA,[ue.oro,ue.bla],{v:1.4,w:.12,vz:1.4,g:1,d:.8})})},perfora({p:M,e:_,D:v,H:T}){i(M,s[1]);let b=U(M,_);t(.19,()=>{let C=c(M),P={x:M.x+Math.cos(b)*T.alc,y:M.y+Math.sin(b)*T.alc,z:1};m(.12),y(C,P,W.HAZ,ue.oro,.62,.42,{h1:.1}),Q({tipo:W.VIROTE,c:[1,.75,.25],x:C.x,y:C.y,z:C.z,vx:Math.cos(b)*24,vy:Math.sin(b)*24,vz:(1-C.z)*3,w:1.6,h:.5,r:n.giro(b),d:T.alc/24});for(let O=0;O<6;O++)Q({tipo:W.ANILLO,c:ue.oro,x:M.x+Math.cos(b)*(O+1),y:M.y+Math.sin(b)*(O+1),z:1,w:.2,h:.35,w1:.6,h1:1.1,d:.3,e:O*.03});let F=n.linea(M,b,T);I(F,v,T,{col:"#ffd873"});for(let O of F)h(O,ue.oro,9)})},caldera({p:M,D:_,H:v}){i(M,r[1]),t(.3,()=>{m(.18),Q({tipo:W.SELLO,c:ue.oro,x:M.x,y:M.y,z:.05,w:v.rad*1.2,h:v.rad*.9,w1:v.rad*2.1,h1:v.rad*1.58,d:1});for(let T=0;T<12;T++){let b=T/12*2*Ln,C=v.rad*(T%2?.55:.9);Q({tipo:W.COLUMNA,c:ue.oro,x:M.x+Math.cos(b)*C,y:M.y+Math.sin(b)*C*.85,z:1.9,w:.7,h:2.5,d:.6,e:T*.025})}p(M.x,M.y,v.rad,ue.bla,.5),I(x(M.x,M.y,v.rad),_,v,{col:"#ffe28a"})})},cadena({p:M,l:_,D:v,H:T}){i(M,s[2]),t(.32,()=>{let b=c(M);_.forEach((C,P)=>t(P*.1,()=>{let F={x:C.x,y:C.y,z:1.1},O=b;b=F;for(let q=0;q<3;q++)y(O,F,W.RAYO,ue.ray,.75,.13,{e:q*.09});h(C,ue.ray,10),p(C.x,C.y,.9,ue.ray,.3),m(.08),I([C],()=>Math.round(v()*(1-.2*P)),T,{col:"#b9c8ff"})}))})},manto({p:M}){i(M,r[2]),t(.25,()=>{for(let _=0;_<2;_++)p(M.x,M.y,1.3,[.35,.5,1],.5,{sigue:M,e:_*.12});Q({tipo:W.BURBUJA,c:[.4,.6,1],sigue:M,x:M.x,y:M.y,z:1.05,w:.6,w1:2.5,d:.5})})},ola({p:M,e:_,D:v,H:T}){i(M,s[2]);let b=U(M,_);t(.32,()=>{m(.15);for(let C=0;C<34;C++){let P=b+(Te()-.5)*T.ang*1.9,F=6+Te()*4;Q({tipo:W.FUEGO,c:ue.fue,x:M.x+Math.cos(P)*.6,y:M.y+Math.sin(P)*.6,z:.5+Te()*.5,vx:Math.cos(P)*F,vy:Math.sin(P)*F,vz:.4,w:.35,w1:1.5,r:n.giro(P),d:.45+Te()*.18,e:C*.007})}for(let C=1;C<4;C++)d(M.x+Math.cos(b)*C*1.2,M.y+Math.sin(b)*C*1.2,.7,1.4,.45,.55);t(.2,()=>{let C=n.cono(M,b,T);I(C,v,T,{col:"#ff9a3c"});for(let P of C)S(P.x,P.y,5,.3)})})},haz({p:M,e:_,D:v,H:T}){i(M,s[2]);let b=U(M,_);t(.18,()=>{let C=c(M);Q({tipo:W.ANILLO,c:ue.ray,x:C.x,y:C.y,z:C.z,w:1.6,w1:.1,d:.18})}),t(.36,()=>{let C=c(M),P={x:M.x+Math.cos(b)*T.alc,y:M.y+Math.sin(b)*T.alc,z:1};m(.25),y(C,P,W.HAZ,[.55,.45,1],1.5,.55,{h1:.2});for(let O=0;O<4;O++)y(C,P,W.RAYO,ue.ray,1.3,.12,{e:O*.1});for(let O=0;O<14;O++){let q=Te()*T.alc;Q({tipo:W.CHISPA,c:ue.ray,x:M.x+Math.cos(b)*q,y:M.y+Math.sin(b)*q,z:1,vx:(Te()-.5)*3,vy:(Te()-.5)*3,vz:Te()*2.4,w:.15,w1:.03,d:.5})}let F=n.linea(M,b,T);I(F,v,T,{col:"#c3b4ff"});for(let O of F)h(O,ue.ray,10)})},sombra({p:M,e:_,D:v,H:T}){i(M,s[2]),t(.32,()=>l(c(M),_,W.SOMBRA,ue.vio,{w:1.1,h:1.1,v:8,cola:ue.vio},()=>{m(.2),Q({tipo:W.CALAVERA,c:[.8,.6,1],x:_.x,y:_.y,z:1.5,vx:0,vy:0,vz:.9,w:.8,w1:2.1,d:.9});for(let b=0;b<10;b++){let C=b/10*2*Ln;Q({tipo:W.SOMBRA,c:ue.vio,x:_.x+Math.cos(C)*1.3,y:_.y+Math.sin(C)*1,z:.4+Te(),vx:-Math.cos(C)*2.6,vy:-Math.sin(C)*2,vz:.5,w:.5,w1:.15,d:.45})}p(_.x,_.y,1.5,ue.vio,.5),I([_],v,T,{col:"#c38bff"})}))},meteoros({p:M,e:_,D:v,H:T}){i(M,r[2]);let b=_.x,C=_.y;Q({tipo:W.SELLO,c:[1,.28,.08],x:b,y:C,z:.05,w:T.rad*2.1,h:T.rad*1.58,d:1.7});let P=[];for(let F=0;F<9;F++){let O=F*2.4,q=F?Math.sqrt(F/9)*T.rad*.88:0;P.push([b+Math.cos(O)*q,C+Math.sin(O)*q*.85,.35+F*.11])}P.forEach(([F,O,q],V)=>{Q({tipo:W.FUEGO,c:ue.fue,x:F+2.4,y:O,z:6.4,vx:-2.4/.45,vy:0,vz:-6/.45,w:1.5+Te()*.5,r:-1.95,d:.45,e:q}),t(q+.45,()=>{m(.18),d(F,O,.5,1.6,.5,.4),p(F,O,1.25,ue.fue,.35),Q({tipo:W.DESTELLO,c:[1,.7,.25],x:F,y:O,z:.5,w:.6,w1:2.1,d:.2}),S(F,O,5,.55),sn(F,O,.4,7,W.CHISPA,[ue.fue,ue.oro],{v:3,w:.13,vz:3,d:.6})})}),t(1,()=>I(x(b,C,T.rad),()=>Math.round(v()*.5),T,{col:"#ff9a3c"})),t(1.6,()=>I(x(b,C,T.rad),()=>Math.round(v()*.5),T,{col:"#ffb85c"}))},zarza({p:M,e:_,D:v,H:T}){i(M,s[3]),t(.32,()=>l(c(M),_,W.HOJA,ue.hoja,{w:.75,h:.5,v:11,gira:14,cola:ue.ver},()=>{for(let b=0;b<5;b++)Q({tipo:W.ESPINA,c:ue.hoja,x:_.x+(b-2)*.22,y:_.y-.12,z:.5+b%2*.12,w:.2,h:.4,w1:1.25-Math.abs(b-2)*.15,h1:.4,r:Ln/2-(b-2)*.26,d:1});sn(_.x,_.y,1,12,W.HOJA,[ue.hoja,[.55,.85,.3]],{v:1.8,w:.22,vz:1.8,g:3,d:.8,vr:8}),I([_],v,T,{col:"#8fe06a"})}))},raices({p:M,e:_,D:v,H:T}){i(M,r[3]);let b=_.x,C=_.y;p(b,C,T.rad,ue.ver,.5),t(.3,()=>{let P=x(b,C,T.rad);I(P,v,T,{col:"#8fe06a"});for(let F of P)for(let O=0;O<6;O++){let q=O/6*2*Ln;Q({tipo:W.ESPINA,c:[.42,.3,.16],x:F.x+Math.cos(q)*.42,y:F.y+Math.sin(q)*.32,z:.32,w:.2,h:.34,w1:.95,h1:.36,r:Ln/2+Math.cos(q)*.75,d:F.D.jefe?1.6:T.raiz})}w(b,C,12,T.rad,[.34,.26,.18])})},bosque({p:M,D:_,H:v,cura:T,cerca:b}){i(M,r[3]),t(.28,()=>{Q({tipo:W.SELLO,c:ue.ver,x:M.x,y:M.y,z:.05,w:1,h:.75,w1:v.rad*2.1,h1:v.rad*1.58,d:1.1});for(let C of b(v.rad)){T(C,_()),Q({tipo:W.COLUMNA,c:ue.ver,sigue:C,x:C.x,y:C.y,z:2.6,w:1.5,h:3.6,d:1});for(let P=0;P<9;P++)Q({tipo:W.CRUZ,c:ue.ver,x:C.x+(Te()-.5)*1.2,y:C.y+(Te()-.5)*.7,z:.2+Te()*.8,vx:0,vy:0,vz:1.1+Te()*.8,w:.26,w1:.14,d:.9+Te()*.4,e:Te()*.3})}for(let C=0;C<26;C++){let P=Te()*6.28,F=Te()*v.rad;Q({tipo:W.HOJA,c:C%2?ue.hoja:[.6,.9,.35],x:M.x+Math.cos(P)*F,y:M.y+Math.sin(P)*F*.85,z:.2,vx:-Math.sin(P)*1.4,vy:Math.cos(P)*1.1,vz:1.3+Te(),w:.22,r:P,vr:6,d:1+Te()*.5,e:Te()*.3})}})},escarcha({p:M,e:_,D:v,H:T}){i(M,s[3]);let b=U(M,_);t(.32,()=>{m(.12);for(let C=0;C<26;C++){let P=b+(Te()-.5)*T.ang*1.9,F=6+Te()*4;Q({tipo:C%3?W.COPO:W.HIELO,c:C%3?ue.nieve:ue.azul,x:M.x+Math.cos(P)*.6,y:M.y+Math.sin(P)*.6,z:.5+Te()*.6,vx:Math.cos(P)*F,vy:Math.sin(P)*F,vz:.2,w:C%3?.3:.7,h:C%3?.3:.26,w1:C%3?.5:.9,r:C%3?0:n.giro(P),d:.45+Te()*.15,e:C*.008})}for(let C=0;C<13;C++){let P=b+(C%5-2)/2*T.ang*.85,F=.9+Math.floor(C/5)*1.4+Te()*.5;Q({tipo:W.HIELO,c:ue.azul,x:M.x+Math.cos(P)*F,y:M.y+Math.sin(P)*F,z:.3,w:.2,h:.12,w1:.85,h1:.3,r:Ln/2+(Te()-.5)*.5,d:.9,e:.05+F*.06})}t(.2,()=>I(n.cono(M,b,T),v,T,{col:"#8fd8ff"}))})},brotes({p:M,H:_,cerca:v}){i(M,r[3]),t(.28,()=>{for(let T=0;T<2;T++)p(M.x,M.y,_.rad,ue.ver,.8,{e:T*.2});for(let T=0;T<14;T++){let b=T/14*2*Ln;Q({tipo:W.HOJA,c:T%2?ue.hoja:[.6,.9,.35],x:M.x,y:M.y,z:.3,vx:Math.cos(b)*3.6,vy:Math.sin(b)*3,vz:1.2,g:1.5,w:.32,r:n.giro(b),d:1})}for(let T of v(_.rad)){n.pon_bufo(T,"brota",_.s);for(let b=0;b<6;b++)Q({tipo:W.ESPINA,c:ue.hoja,x:T.x+Math.cos(b*1.05)*.55,y:T.y+Math.sin(b*1.05)*.4,z:.22,w:.1,h:.2,w1:.55,h1:.3,r:Ln/2+Math.cos(b*1.05)*.4,d:1})}})},invierno({p:M,D:_,H:v}){i(M,r[3]);let T=M.x,b=M.y;Q({tipo:W.SELLO,c:ue.azul,x:T,y:b,z:.05,w:1,h:.75,w1:v.rad*2.1,h1:v.rad*1.58,d:1.7});for(let C=0;C<70;C++){let P=Te()*6.28,F=Math.sqrt(Te())*v.rad;Q({tipo:W.COPO,c:ue.nieve,x:T+Math.cos(P)*F,y:b+Math.sin(P)*F*.85,z:.8+Te()*1.6,vx:-Math.sin(P)*3.4,vy:Math.cos(P)*2.8,vz:-.8,w:.22+Te()*.2,r:P,vr:5,d:.8+Te()*.4,e:.1+Te()*.8})}for(let C=0;C<3;C++)for(let P=0;P<7+C*4;P++){let F=P/(7+C*4)*2*Ln+C,O=v.rad*(.32+C*.29);Q({tipo:W.HIELO,c:ue.azul,x:T+Math.cos(F)*O,y:b+Math.sin(F)*O*.85,z:.5,w:.2,h:.12,w1:1.2+Te()*.5,h1:.42,r:Ln/2+Math.cos(F)*-.35,d:1.1,e:.3+C*.14})}t(.45,()=>{m(.25),p(T,b,v.rad,ue.bla,.5),I(x(T,b,v.rad),()=>Math.round(_()*.5),v,{col:"#8fd8ff"})}),t(1.05,()=>{m(.18),p(T,b,v.rad,ue.azul,.5),I(x(T,b,v.rad),()=>Math.round(_()*.5),v,{col:"#bfeaff"})})},carga({p:M}){L(M,[1,.62,.3])},paso({p:M}){L(M,ue.oro)},viento({p:M}){L(M,[.75,.6,1])},ciervo({p:M}){L(M,ue.ver),Q({tipo:W.ASTAS,c:ue.ver,sigue:M,x:M.x,y:M.y,z:2.4,w:.6,h:.5,w1:1.8,h1:1.5,d:1})}}}function J0(n,e,t,i){let s=i*.05;e.manto>0&&(e.manto>2||i%14<9)&&vr({tipo:W.BURBUJA,c:[.4,.6,1],x:n.x,y:n.y,z:1.05,w:2.15+.06*Math.sin(s*2),u:.12}),e.reto>0&&vr({tipo:W.ANILLO,c:ue.roj,x:n.x,y:n.y,z:.06,w:1.35,h:1,u:.45}),(e.fuerza>0||e.ojo>0)&&i%5===0&&Q({tipo:W.CHISPA,c:e.ojo>0?ue.oro:ue.roj,x:n.x+(Te()-.5)*.9,y:n.y+(Te()-.5)*.5,z:.1+Te()*.8,vx:0,vy:0,vz:1.6,w:.13,w1:.02,d:.6}),e.prisa>0&&n.anda&&i%3===0&&Q({tipo:W.HUMO,c:[.42,.44,.5],x:n.x+(Te()-.5)*.3,y:n.y,z:.08,vx:0,vy:0,vz:.3,w:.2,w1:.5,d:.35}),e.brota>0&&i%9===0&&Q({tipo:W.HOJA,c:ue.hoja,x:n.x+(Te()-.5)*.9,y:n.y+(Te()-.5)*.5,z:.2+Te(),vx:0,vy:0,vz:.9,w:.2,vr:4,r:Te()*6,d:.8})}var K0=n=>{let e=(r,a,o=3.4)=>`<path d="${r}" fill="none" stroke-width="${o+3.6}"/><path d="${r}" fill="none" stroke="${a}" stroke-width="${o}"/>`,t=(r,a)=>`<path d="${r}" fill="${a}"/>`,i=(r,a,o,c,l="")=>`<circle cx="${r}" cy="${a}" r="${o}" fill="${c}" ${l}/>`,s='stroke="none"';return Object.fromEntries(Object.entries({libro:t("M6 8c6-3 11-2 14 1 3-3 8-4 14-1v24c-6-3-11-2-14 1-3-3-8-4-14-1z","#b5482f")+t("M9 9c5-2 8-1 11 1v19c-3-2-6-3-11-1z","#f1e2bd")+t("M31 9c-5-2-8-1-11 1v19c3-2 6-3 11-1z","#e2cf9f")+'<path d="M12 14l5 1M12 19l5 1M28 14l-5 1M28 19l-5 1" stroke="#8a6b45" stroke-width="1.800"/>',espadav:t("M35 5v5L20 25l-5-5L30 5z","#d5e1ea")+e("M12 18l10 10","#d09a3c")+e("M15 25l-6 6","#8a5227")+e("M5 12c2-4 5-6 9-7M28 35c4-2 6-5 7-9","#9fc4e6",2.4),carga:t("M8 30l5-14 9 4 4-10 8 3-5 17H8z","#a9b6bf")+t("M7 30h23v5H7z","#8a5227")+e("M3 10h9M2 17h6M4 24h4","#ffb066",2.6),desafio:t("M6 16l18-9v24L6 23z","#d8493a")+t("M24 7l5-1v26l-5-1z","#f0b35a")+e("M33 12l4-3M34 19h4M33 26l4 3","#ffd98a",2.6),tajo:t("M4 28C8 12 20 5 36 5 25 12 17 20 14 34z","#e23a30")+t("M10 29C14 18 21 12 29 9 22 16 18 22 15 31z","#ffd0c8")+t("M30 22c3 4 5 6 5 9a5 5 0 0 1-10 0c0-3 2-5 5-9z","#c11d1d"),furia:t("M20 34C6 25 5 18 7 13c2-6 10-6 13 0 3-6 11-6 13 0 2 5 1 12-13 21z","#d6271e")+t("M20 30c-3-5-1-8 1-11 1 3 5 5 4 9-1 3-3 3-5 2z","#ffc85a")+e("M11 8L8 3M29 8l3-5","#ff7a4a",2.4),rompe:t("M4 22l8-3 5 4 6-5 5 4 8-2v12H4z","#8d8577")+e("M20 21l-3 5 5 3-3 6M13 26l-3 5M28 24l3 6","#ffb04a",2)+t("M14 4h12v8H14z","#aab4bd")+e("M20 12v6","#8a5227",3),aniquila:e("M7 7l26 26M33 7L7 33","#ff4a36",5)+i(20,20,5,"#fff3d0"),etereo:e("M5 35L27 13","#bfeaff",3.4)+t("M36 4l-4 14-10-10z","#f2fcff")+e("M5 22c2-3 4-5 7-6M18 35c3-2 5-4 6-7","#7fc4ee",2.2),paso:t("M10 5h11v14c4 4 11 4 14 8v5H10z","#d9a24a")+t("M10 29h25v5H10z","#7a4722")+e("M3 14h4M2 20h5M3 26h4","#ffe08a",2.4),triple:[[8,30],[14,34],[4,24]].map(([r,a])=>e(`M${r} ${a}L${r+17} ${a-17}`,"#c98a42",2.4)+t(`M${r+22} ${a-22}l-2 9-7-7z`,"#e8eef2")).join(""),gracia:t("M20 12c-4-8-14-7-17-5 1 9 6 15 14 16zM20 12c4-8 14-7 17-5-1 9-6 15-14 16z","#fff1b8")+t("M17 15h6v6h6v6h-6v8h-6v-8h-6v-6h6z","#ffc94a"),halcon:t("M3 20C9 10 15 8 20 8s11 2 17 12C31 30 25 32 20 32S9 30 3 20z","#fff1cf")+i(20,20,8,"#e69a28")+'<ellipse cx="20" cy="20" rx="2.500" ry="6" fill="#1a1008" stroke="none"/>',perfora:e("M3 20h24","#ffcf5a",4)+t("M37 20l-13-8v16z","#fff1b8")+e("M10 10v20M17 11v18","#ffae3a",2.2),caldera:'<ellipse cx="20" cy="26" rx="16" ry="8" fill="none" stroke-width="6"/><ellipse cx="20" cy="26" rx="16" ry="8" fill="none" stroke="#ffcf5a" stroke-width="2.800"/>'+e("M20 4v20M11 9v13M29 9v13","#fff1b8",3),cadena:t("M18 2L7 20h8l-4 17 17-22h-9l6-13z","#8fb0ff")+e("M30 22l5 3-4 4 5 5","#dfe8ff",2),manto:i(20,20,15,"#2c4fa8")+i(20,20,11,"#5d8df0",s)+t("M20 10l7 3v6c0 5-3 8-7 10-4-2-7-5-7-10v-6z","#dfe9ff"),ola:t("M3 32C5 16 14 6 27 6c-4 3-4 7-1 8 4 1 8-1 11-4 0 12-8 23-20 23z","#ec5a1c")+t("M10 30c2-9 7-14 13-15-1 4 2 6 6 6-3 6-8 9-13 9z","#ffd45e"),viento:e("M3 14h20a5 5 0 1 0-5-5M3 21h28a5 5 0 1 1-5 5M5 28h13a4 4 0 1 1-4 4","#c9b4ff",3),haz:t("M3 26L31 4l6 7L9 34z","#7a62f0")+t("M7 27L32 7l2 3L9 30z","#f1ecff")+e("M5 13l4 3M14 5l2 5M35 21l-5-2M27 35l-2-5","#a993ff",2),sombra:t("M20 4c9 0 14 6 14 13 0 5-2 8-5 10v7H11v-7c-3-2-5-5-5-10C6 10 11 4 20 4z","#b48cf0")+i(14,18,4,"#1c0a30",s)+i(26,18,4,"#1c0a30",s)+'<path d="M16 30v4M20 30v4M24 30v4" stroke-width="2"/>',meteoros:[[12,27,7],[28,31,5],[27,14,6]].map(([r,a,o])=>t(`M${r-o} ${a}L${r+o*.4} ${a-o*2.6}L${r+o} ${a}z`,"#f0601c")+i(r,a,o*.85,"#ffc64a")).join(""),zarza:e("M7 35C6 22 18 26 18 16S28 6 34 5","#5fae3a",4)+t("M12 26l-7-2 5-4zM20 18l8 3-5-7zM22 10l-7-3 7-2z","#9be06a"),raices:t("M16 4h8l1 12h-10z","#7a5230")+e("M17 15C15 24 8 24 5 33M20 15v19M23 15c2 9 9 9 12 18M12 25c-1 4 0 6 1 9M28 25c1 4 0 6-1 9","#a5733f",3),bosque:t("M20 3c10 5 13 13 11 20-1 5-6 8-11 8s-10-3-11-8C7 16 10 8 20 3z","#3f9e48")+e("M20 11v25","#d9f7c0",2.4)+t("M17 14h6v5h5v6h-5v5h-6v-5h-5v-6h5z","#d6ffd0"),escarcha:t("M3 32C5 16 14 6 27 6c-4 3-4 7-1 8 4 1 8-1 11-4 0 12-8 23-20 23z","#4fa9e2")+t("M10 30c2-9 7-14 13-15-1 4 2 6 6 6-3 6-8 9-13 9z","#e6f8ff"),ciervo:e("M14 22C6 18 6 10 7 4M7 12L3 9M10 17l-6 1M26 22c8-4 8-12 7-18M33 12l4-3M30 17l6 1","#c9e8a0",2.8)+t("M14 20h12l-2 11-4 5-4-5z","#9a6a3c"),brotes:e("M20 36V18","#6fbf46",3.4)+t("M20 20C10 21 6 14 6 7c9 0 14 5 14 13zM20 24c9 0 13-5 14-12-8-1-13 4-14 12z","#8fe06a"),invierno:'<path d="M20 2v36M4 11l32 18M36 11L4 29" stroke-width="6.500"/><path d="M20 2v36M4 11l32 18M36 11L4 29M14 5l6 5 6-5M14 35l6-5 6 5M5 18l6-3-1-7M35 22l-6 3 1 7M35 18l-6-3 1-7M5 22l6 3-1 7" stroke="#dff5ff" stroke-width="2.600"/>'+i(20,20,4.5,"#7cc8f2")}).map(([r,a])=>[r,n(a)]))};var Vl={acero:[176,188,200],aceroL:[222,232,240],hierro:[92,98,112],oro:[206,158,70],madera:[128,82,46],maderaO:[86,54,32],cuero:[104,56,36],azul:[70,96,150],brasa:[255,150,50,0],hielo:[140,225,255,0],hoja:[84,124,58],paja:[196,160,86],pajaO:[150,116,58],calabaza:[214,112,34],calabazaO:[170,80,26],tela:[74,48,78],telaO:[52,34,58],luz:[255,190,70,0],cuerda:[92,66,40],oxido:[150,104,74],oxidoO:[104,74,58],negro:[104,110,126],bronce:[120,168,140],frio:[110,235,255,0],azulO:[96,132,186],azulL:[196,222,255],noche:[54,56,72],sangre:[214,62,40],rojo:[150,40,38],oroL:[246,208,104],moral:[104,64,128],blanco:[232,240,246],volcan:[255,190,40,0],rubi:[255,70,40,0],zafiro:[70,150,255,0],violeta:[170,140,255,0],verde:[70,130,96]},Q0=Object.keys(Vl),eg=new Uint8Array(256*4);Q0.forEach((n,e)=>{for(let t=0;t<4;t++)eg.set([...Vl[n].slice(0,3),Vl[n][3]===void 0?255:Vl[n][3]],(t*64+e)*4)});var Xo=new es(eg,64,4);Xo.magFilter=Xo.minFilter=Pt;Xo.colorSpace=gn;Xo.needsUpdate=!0;var Hl=Xo,Ra={},zs=(n,e)=>{n=n.index?n.toNonIndexed():n,n.computeVertexNormals();let t=n.attributes.position.count,i=new Float32Array(t*2),s=(Q0.indexOf(Ra[e]||e)+.5)/64;for(let r=0;r<t;r++)i[r*2]=s,i[r*2+1]=.5;return n.setAttribute("uv",new At(i,2)),n},Bs=(n,e,t,i)=>{let s=new ke().compose(new N(...e||[0,0,0]),new Ut().setFromEuler(new Rn(...t||[0,0,0])),new N(...i||[1,1,1]));return n.applyMatrix4(s)},ot=(n,e,t,i)=>zs(Bs(new ar(...e),t,i),n),Ri=(n,e,t,i,s,r,a)=>zs(Bs(new cr(t,e,i,s),r,[(a?a[0]:0)+Math.PI/2,a?a[1]:0,a?a[2]:0]),n),Ca=(n,e,t,i,s,r)=>zs(Bs(new cr(t,e,i,s),r,[0,0,-Math.PI/2]),n),cs=(n,e,t,i,s=8)=>zs(Bs(new ml(e,s,Math.max(5,s*.7|0)),t,0,i),n),Mn=(n,e,t,i)=>{let s=new Co(e.map(r=>new re(...r)));return zs(Bs(new dl(s,{depth:t,bevelEnabled:!1}),[0,0,-t/2]).translate(...i||[0,0,0]),n)},si=n=>y0(n),Ia={espada:()=>si([Mn("acero",[[.12,-.055],[.86,-.045],[1,0],[.86,.045],[.12,.055]],.03),Mn("aceroL",[[.12,-.016],[.84,-.012],[.84,.012],[.12,.016]],.042),ot("oro",[.055,.3,.07],[.1,0,0]),ot("cuero",[.22,.045,.045],[-.02,0,0]),cs("oro",.045,[-.15,0,0])]),escudo:()=>si([Mn("hierro",[[0,.46],[.3,.36],[.3,-.04],[.18,-.32],[0,-.48],[-.18,-.32],[-.3,-.04],[-.3,.36]],.05),Mn("azul",[[0,.39],[.24,.31],[.24,-.03],[.14,-.27],[0,-.4],[-.14,-.27],[-.24,-.03],[-.24,.31]],.075),ot("aceroL",[.05,.7,.09],[0,-.01,0]),ot("aceroL",[.46,.05,.09],[0,.12,0]),cs("oro",.075,[0,.12,.04])]),ballesta:()=>si([ot("madera",[.74,.075,.09],[.18,0,0]),ot("maderaO",[.2,.09,.15],[-.2,0,-.03]),ot("hierro",[.05,.09,.11],[.54,0,0]),...[1,-1].flatMap(n=>[ot("acero",[.07,.24,.05],[.5,n*.13,0],[0,0,n*.25]),ot("acero",[.06,.2,.045],[.43,n*.32,0],[0,0,n*.55]),ot("cuerda",[.012,.42,.012],[.24,n*.19,.03],[0,0,n*-.42])]),ot("aceroL",[.4,.03,.03],[.4,0,.06])]),baston:()=>si([Ca("madera",.032,.038,1.75,6,[.22,0,0]),...[0,1,2,3].map(n=>{let e=n*Math.PI/2;return ot("oro",[.22,.03,.03],[1.17,Math.cos(e)*.085,Math.sin(e)*.085],[0,-Math.sin(e)*.35,Math.cos(e)*.35])}),Ca("oro",.05,.06,.06,8,[1.05,0,0]),cs("brasa",.085,[1.2,0,0]),ot("cuero",[.22,.07,.07],[0,0,0])]),rama:()=>si([Ca("maderaO",.032,.042,1.75,6,[.22,0,0]),ot("maderaO",[.26,.045,.045],[1.16,.09,0],[0,0,.6]),ot("maderaO",[.24,.045,.045],[1.15,-.09,0],[0,0,-.6]),ot("maderaO",[.16,.035,.035],[1.33,.12,0],[0,0,-.7]),ot("maderaO",[.16,.035,.035],[1.31,-.12,0],[0,0,.7]),zs(Bs(new pl(.09),[1.25,0,0],0,[1.6,1,1]),"hielo"),...[[.95,.06],[1.02,-.07],[1.2,.18],[1.18,-.19]].map(([n,e],t)=>ot("hoja",[.13,.07,.02],[n,e,.03],[.3,.2,t])),ot("cuero",[.22,.07,.07],[0,0,0])]),espadon:()=>si([Mn("oxido",[[.1,-.06],[.45,-.05],[.5,-.035],[.56,-.052],[.84,-.04],[.95,.01],[.8,.052],[.1,.06]],.03),Mn("oxidoO",[[.1,-.018],[.8,-.012],[.8,.012],[.1,.018]],.042),ot("oxidoO",[.05,.28,.06],[.08,0,0]),ot("cuero",[.2,.045,.045],[-.03,0,0])]),hacha:()=>si([Ca("maderaO",.036,.04,1.75,7,[.3,0,0]),Ca("negro",.055,.055,.3,8,[.95,0,0]),...[1,-1].flatMap(n=>[Mn("negro",[[.8,n*.03],[1.1,n*.03],[1.22,n*.3],[1.12,n*.44],[.96,n*.47],[.8,n*.44],[.7,n*.3]].map(e=>e),.05),Mn("bronce",[[1.22,n*.3],[1.12,n*.44],[.96,n*.47],[.8,n*.44],[.7,n*.3],[.8,n*.39],[.96,n*.42],[1.11,n*.39]],.062)]),Mn("negro",[[1.1,-.05],[1.34,0],[1.1,.05]],.05),Ca("bronce",.05,.05,.07,8,[-.55,0,0]),cs("frio",.055,[.96,0,.05])]),cayado:()=>{let n=Ra;Ra=Td.baston[3];let e=Ia.baston();return Ra=n,e},mandoble:()=>si([Mn("noche",[[.12,-.075],[1.02,-.065],[1.2,0],[1.02,.065],[.12,.075]],.035),Mn("sangre",[[.12,-.022],[1,-.016],[1.08,0],[1,.016],[.12,.022]],.05),Mn("volcan",[[.2,-.008],[.95,-.006],[.95,.006],[.2,.008]],.056),ot("negro",[.07,.4,.08],[.09,0,0]),ot("cuero",[.28,.05,.05],[-.06,0,0]),cs("rojo",.055,[-.22,0,0])]),reinado:()=>si([Mn("noche",[[.1,-.13],[.7,-.17],[1.28,-.1],[1.52,.02],[1.24,.13],[.7,.15],[.1,.12]],.045),Mn("volcan",[[.18,-.045],[.75,-.055],[1.32,0],[.75,.05],[.18,.04]],.062),...[.35,.62,.9].flatMap(n=>[1,-1].map(e=>Mn("noche",[[n-.05,e*.13],[n+.11,e*.13],[n+.14,e*.25]],.04))),ot("oro",[.08,.52,.1],[.07,0,0]),ot("cuero",[.36,.06,.06],[-.1,0,0]),cs("rubi",.07,[-.3,0,0])]),saco:()=>si([cs("cuero",.17,[0,0,.13],[1,1,.82],8),Ri("maderaO",.075,.1,.07,8,[0,0,.28]),Ri("cuerda",.085,.085,.03,8,[0,0,.255]),...[0,1,2].map(n=>zs(Bs(new cr(.045,.045,.02,8),[.17+.05*Math.cos(n*2),.1*Math.sin(n*2.4),.02],[Math.PI/2,0,0]),"oro"))]),muneco:()=>si([ot("maderaO",[.11,.11,1.62],[0,0,.91]),ot("madera",[.1,1.2,.1],[0,0,1.28]),Ri("paja",.23,.26,.7,10,[0,0,1.07]),Ri("maderaO",.268,.268,.08,10,[0,0,1.04]),Ri("maderaO",.268,.268,.05,10,[0,0,1.3]),Ri("paja",.16,.13,.28,10,[0,0,1.64]),ot("cuero",[.02,.15,.15],[.25,0,1.17],[Math.PI/4,0,0])]),espantajo:()=>si([ot("maderaO",[.1,.1,.95],[0,0,.47]),Ri("hierro",.02,.085,.14,6,[0,0,.07]),Ri("tela",.36,.2,.62,9,[0,0,.92]),Ri("telaO",.375,.36,.06,9,[0,0,.62]),...[0,1,2,3,4,5].map(n=>ot("pajaO",[.05,.05,.22],[Math.cos(n*1.05)*.25,Math.sin(n*1.05)*.25,.52],[Math.sin(n*1.05)*.3,-Math.cos(n*1.05)*.3,0])),Ri("cuerda",.29,.285,.05,9,[0,0,.97]),ot("maderaO",[.08,1.25,.08],[0,0,1.24]),...[1,-1].flatMap(n=>[ot("tela",[.17,.4,.19],[0,n*.33,1.23],[n*-.12,0,0]),ot("paja",[.12,.15,.12],[0,n*.6,1.24]),Mn("acero",[[0,-.02],[.1,.05],[.25,.06],[.42,-.03],[.27,-.02],[.12,-.03]],.03,[.02,n*.64,1.26])]),cs("calabaza",.27,[0,0,1.62],[1,1.08,.84],10),...[0,1,2,3,4,5,6].map(n=>{let e=n*.898;return cs("calabazaO",.1,[Math.cos(e)*.215,Math.sin(e)*.235,1.62],[.55,.55,1.85],6)}),ot("hoja",[.06,.06,.17],[-.02,0,1.89],[0,-.3,0]),...[1,-1].map(n=>zs(Bs(new cr(.075,.075,.05,3),[.268,n*.105,1.68],[0,0,Math.PI/2+n*.15]),"luz")),...[-2,-1,0,1,2].map(n=>ot("luz",[.05,.055,.05+(n%2?.03:0)],[.27-Math.abs(n)*.018,n*.062,1.515+Math.abs(n)*.016]))])},Td={espada:[{},{oro:"oroL",cuero:"moral",acero:"aceroL",aceroL:"blanco"},{acero:"azulO",aceroL:"azulL",oro:"oroL",cuero:"azul"},{acero:"noche",aceroL:"sangre",oro:"rojo",cuero:"negro"}],ballesta:[{},{madera:"maderaO",acero:"oro",aceroL:"blanco"},{madera:"azul",maderaO:"noche",acero:"azulL",hierro:"azulO"},{madera:"rojo",maderaO:"noche",acero:"oroL",hierro:"oro",aceroL:"volcan"}],baston:[{},{madera:"maderaO",brasa:"rubi"},{madera:"moral",oro:"oroL",brasa:"rubi"},{madera:"noche",oro:"sangre",brasa:"volcan",cuero:"rojo"}],rama:[{},{maderaO:"verde",hielo:"zafiro"},{maderaO:"azulO",hoja:"azulL",hielo:"zafiro"},{maderaO:"blanco",hoja:"azulL",hielo:"violeta",cuero:"azul"}],escudo:[{azul:"madera",hierro:"maderaO",aceroL:"hierro"},{azul:"acero",oro:"oroL"},{azul:"azul",hierro:"oro",aceroL:"oroL"}]},Ed=(n,e)=>{Ra=Td[n]&&Td[n][e]||{};let t=Ia[n]();return Ra={},t};var Ve=n=>document.getElementById(n),Vs=n=>Math.floor(n).toLocaleString("es"),yi=(n,e)=>ft[n].n+(e?" +"+e:""),Gt=null,Tn="",ls="",Pa=1,Gl=!1,Pd=n=>{Ve("tmsg").textContent=n},vb={tienda:"Tienda de Mirna",herrero:"Herrer\xEDa de Borgan",templo:"Templo \xB7 Padre Osric",banco:"Banco \xB7 Aldric"},Rd={tienda:[["compra","Comprar"],["vende","Vender"]],herrero:[["compra","Comprar"],["vende","Vender"],["forja","Forja"]],templo:[],banco:[]},ks=(n,e,t)=>{let i=wt[n],s=Sa(n,e||0),r=t===void 0?null:Lt[t],a=[];return s.atk&&a.push("ataque "+s.atk),s.vara&&a.push("da\xF1o "+s.vara.join("\u2013")),s.arm&&a.push("armadura "+s.arm),s.poder>1.001&&a.push("hechizos +"+Math.round((s.poder-1)*100)+" %"),s.vel>1&&a.push("corres "+Math.round((s.vel-1)*100)+" % m\xE1s"),a.join(" \xB7 ")},Wl=(n,e,t)=>{let i=wt[n],s=bt[t].eq[i.s],r=Sa(n,e||0),a=s?Sa(...s):{atk:0,vara:null,arm:0,poder:1,vel:1},o=l=>(l.atk||0)+(l.vara?(l.vara[0]+l.vara[1])/2:0)+l.arm*2+(l.poder-1)*60+(l.vel-1)*40+(l.def||0)*10,c=o(r)-o(a);return c>.01?1:c<-.01?-1:0},rg=n=>n>0?'<u class="up">\u25B2 mejor</u>':n<0?'<u class="dw">\u25BC peor</u>':"",Id=(n,e)=>wt[n].v.includes(e)?bt[e].n<wt[n].nv?"Necesitas nivel "+wt[n].nv+".":"":"No es para "+Lt[e].n.toLowerCase()+".";function yb(n){let e=Gt.yo.i,t=wa()[n];if(!t||!wt[t[0]])return"";let i=Id(t[0],e);if(i)return i;let s=wt[t[0]].s,r=bt[e].eq[s];return vd(n),Ea(e,s,[t[0],t[2]||0]),r&&Us(r[0],1,r[1]),Gt.rearma(Gt.yo),"Te pusiste: "+yi(t[0],t[2])+"."}function _b(n){let e=Gt.yo.i,t=bt[e].eq[n];return t?n==="arma"?"El arma no se quita: c\xE1mbiala por otra.":yd(t[0])?(Ea(e,n,null),Us(t[0],1,t[1]),Gt.rearma(Gt.yo),"Te quitaste: "+yi(...t)+"."):"Tu mochila est\xE1 llena.":""}var Ii=(n,e,t,i,s,r,a,o="")=>{let c=document.createElement("div");c.className="fi "+o,c.innerHTML=`<i>${n}</i><span><b>${e}</b><small>${t}</small></span>`;let l=document.createElement("button");l.innerHTML=s+(i===0?"<em>gratis</em>":i!==null?`<em>${Vs(i)} <s></s></em>`:""),l.disabled=!r,l.setAttribute("aria-label",s+" "+e+(i!==null?", "+i+" de oro":"")),l.onclick=()=>{a(),La()},c.append(l),Ve("tl").append(c)},Gn=(n,e=1)=>{Pd(n),e&&Gt.hud()};function tg(n,e,t){if(!yd(n))return Gn("Tu mochila est\xE1 llena.",0);if(!ko(t))return Gn("No te alcanza el oro.",0);Us(n,e),Gn("Compraste: "+(e>1?e+"\xD7 ":"")+ft[n].n+".")}function La(){let n=Gt.yo.i,e=bt[n],t=Ve("tl"),i=t.scrollTop;t.innerHTML="",Ve("tt").textContent=vb[Tn],Ve("to").innerHTML=`Llevas <b>${Vs(dt("oro"))}</b> \xB7 En el banco <b>${Vs(Bo())}</b>`,Ve("tq").hidden=Tn!=="tienda",Ve("ttabs").hidden=!Rd[Tn].length,Ve("ttabs").innerHTML="";for(let[s,r]of Rd[Tn]){let a=document.createElement("button");a.textContent=r,a.setAttribute("role","tab"),a.setAttribute("aria-selected",s===ls),a.onclick=()=>{ls=s,Pd(""),La(),t.scrollTop=0},Ve("ttabs").append(a)}Ve("tq").innerHTML="";for(let s of ls==="vende"?[1,5,20,0]:[1,5,20,50]){let r=document.createElement("button");r.textContent=s?"\xD7"+s:"Todo",r.setAttribute("aria-pressed",Pa===s),r.onclick=()=>{Pa=s,La()},Ve("tq").append(r)}if(Tn==="tienda"&&ls==="compra")for(let s in ni){let r=ni[s],a=e.n<(r.nv||0),o=Pa||1;Ii(ft[s].i,ft[s].n,`Recupera ${r.a[0]}\u2013${r.a[1]} de ${r.c==="v"?"vida":"man\xE1"}${r.nv?" \xB7 desde nivel "+r.nv:""} \xB7 tienes ${dt(s)}`,r.p*o,"Comprar",!a&&pr()>=r.p*o,()=>tg(s,o,r.p*o))}if(Tn==="tienda"&&ls==="vende"){let s=["cola","hueso","oxidada","ascuaV","placaN","corona"].filter(o=>dt(o)),r=s.reduce((o,c)=>o+dt(c)*as[c],0);s.length&&Ii(ft.oro.i,"Todo el bot\xEDn de la cripta",s.map(o=>dt(o)+"\xD7 "+ft[o].n).join(", "),r,"Vender",!0,()=>{for(let o of s)Ei(o,dt(o));Ul(r),Gn("Vendiste todo el bot\xEDn por "+Vs(r)+" de oro.")},"si");let a=s.length;for(let o in as){let c=dt(o);if(!c)continue;a=1;let l=Pa?Math.min(Pa,c):c;Ii(ft[o].i,ft[o].n,`Tienes ${c} \xB7 paga ${as[o]} por cada uno${o==="sello"?" \xB7 sirve para la \xFAltima mejora de Borgan":""}`,as[o]*l,"Vender"+(l>1?" "+l:""),!0,()=>{Ei(o,l),Ul(as[o]*l),Gn("Vendiste "+l+"\xD7 "+ft[o].n+".")})}a||Cd("No traes nada que me interese. Vuelve cuando bajes a la cripta.")}if(Tn==="herrero"&&ls==="compra")for(let s in wt){let r=wt[s];if(!r.p||!r.v.includes(n))continue;let a=e.n<r.nv;Ii(ft[s].i,ft[s].n,`${Ds[r.s]} \xB7 ${ks(s)}${a?' \xB7 <u class="dw">nivel '+r.nv+"</u>":""}${e.eq[r.s]&&e.eq[r.s][0]===s?" \xB7 <u>lo llevas puesto</u>":Wl(s,0,n)?" \xB7 "+rg(Wl(s,0,n)):""}`,r.p,"Comprar",!a&&pr()>=r.p,()=>tg(s,1,r.p),a?"no":"")}if(Tn==="herrero"&&ls==="vende"){let s=0;wa().forEach((r,a)=>{if(!wt[r[0]])return;s=1;let o=T0(r[0])+(r[2]?Math.round((wt[r[0]].p||900)*.12*r[2]):0);Ii(ft[r[0]].i,yi(r[0],r[2]),`${Ds[wt[r[0]].s]} \xB7 ${ks(r[0],r[2])}`,o,"Vender",!0,()=>{vd(a),Ul(o),Gn("Vendiste: "+yi(r[0],r[2])+".")})}),s||Cd("No llevas equipo de sobra en la mochila. Lo que tienes puesto no aparece aqu\xED.")}if(Tn==="herrero"&&ls==="forja")for(let s in Ds){let r=e.eq[s];if(!r)continue;let[a,o]=r;if(o>=E0){Ii(ft[a].i,yi(a,o),ks(a,o)+' \xB7 <u class="up">al m\xE1ximo</u>',null,"Lista",!1,()=>0,"si");continue}let c=C0(a,o),l=dt("hueso")<c.hueso,h=c.sello&&!dt("sello");Ii(ft[a].i,yi(a,o)+" \u2192 +"+(o+1),`${ks(a,o)} \u2192 <b>${ks(a,o+1)}</b><br>Pide ${c.hueso} huesos (${l?'<u class="dw">':"<u>"}tienes ${dt("hueso")}</u>)${c.sello?` y 1 Sello del Guardi\xE1n (${h?'<u class="dw">':"<u>"}tienes ${dt("sello")}</u>)`:""}`,c.oro,"Mejorar",!l&&!h&&pr()>=c.oro,()=>{ko(c.oro)&&(Ei("hueso",c.hueso),c.sello&&Ei("sello",1),Ea(n,s,[a,o+1]),Gt.rearma(Gt.yo),Gt.brilla(),Gn("\xA1Qued\xF3 en +"+(o+1)+"!"))})}if(Tn==="templo"){let s=In(e,n),r=vi(e,n),a=e.v<s-.5||e.m<r-.5,o=R0(e.n),c=5-e.ben;Ii(Gt.ICO.cura,"Curar mis heridas",a?`Te deja con ${s} de vida y ${r} de man\xE1`:"Est\xE1s completamente sano",0,"Curar",a,()=>{e.v=s,e.m=r,Pn(),Gt.cura(),Gn("La llama cierra tus heridas.")}),Ii(Gt.ICO.gracia,"Una bendici\xF3n",`Tienes ${e.ben} de 5. Cada una hace que pierdas 15 % menos experiencia, pr\xE1ctica y oro si caes. Se gastan todas al caer.`,o,"Recibir",c>0&&pr()>=o,()=>{ko(o)&&(e.ben++,Pn(),Gt.brilla(),Gn("Recibiste una bendici\xF3n. Llevas "+e.ben+" de 5."))}),c>1&&Ii(Gt.ICO.caldera,"Las "+c+" que me faltan","Quedas con las 5: perder\xEDas solo una cuarta parte de lo normal.",o*c,"Recibir",pr()>=o*c,()=>{ko(o*c)&&(e.ben=5,Pn(),Gt.brilla(),Gn("Llevas las 5 bendiciones."))}),Cd("Las bendiciones son de "+Lt[n].n+". Cada personaje lleva las suyas.")}Ve("tb").hidden=Tn!=="banco",Tn==="banco"&&(Ve("tbs").textContent=Vs(Bo()),Ve("tbn").max=Math.max(dt("oro"),Bo())),t.scrollTop=i,Ve("tm").textContent=`Mochila ${wa().length}/${Nl}`,Ve("tm").hidden=Tn==="templo"||Tn==="banco"}var Cd=n=>{let e=document.createElement("p");e.className="va",e.textContent=n,Ve("tl").append(e)},Dn={get abierta(){return Gl},abre(n){Tn=n,ls=(Rd[n][0]||[""])[0],Pa=1,Gl=!0,Pd(""),Ve("tie").hidden=!1,La(),Ve("tl").scrollTop=0,Ve("tv").focus({preventScroll:!0})},cierra(){Gl&&(Gl=!1,Ve("tie").hidden=!0,document.activeElement&&document.activeElement.blur())}},ng=n=>{let e=Math.floor(+Ve("tbn").value)||0;if(e<1)return Gn("Escribe cu\xE1nto oro.",0);n(e)},ig=n=>{let e=F0(n);Gn(e?"Guardaste "+Vs(e)+" de oro.":"No llevas oro encima.",e),Ve("tbn").value="",La()},sg=n=>{let e=z0(n);Gn(e<0?"Tu mochila est\xE1 llena.":e?"Sacaste "+Vs(e)+" de oro.":"No tienes oro en el banco.",e>0),Ve("tbn").value="",La()};function ql(){let n=Gt.yo.i,e=bt[n],t=os(n);Ve("heq").innerHTML="";for(let s in Ds){if(s==="escudo"&&n!==0)continue;let r=e.eq[s],a=document.createElement("button");a.className="hu"+(r?"":" va"),a.innerHTML=r?ft[r[0]].i+(r[1]?`<b>+${r[1]}</b>`:""):`<small>${Ds[s]}</small>`;let o=r?yi(...r)+": "+ks(...r):Ds[s]+": nada puesto";a.title=o,a.setAttribute("aria-label",o),a.onclick=()=>{let c=Ve("hmsg").dataset.s===s;!r||!c||s==="arma"?(Ve("hmsg").dataset.s=s,Ve("hmsg").textContent=r?yi(...r)+" \xB7 "+ks(...r)+(s==="arma"?"":". Toca otra vez para quit\xE1rtelo."):Ds[s]+": no llevas nada. Borgan vende equipo."):(Ve("hmsg").dataset.s="",Ve("hmsg").textContent=_b(s),Gt.hud(),ql())},Ve("heq").append(a)}Ve("hst").innerHTML=`${t.vara?"Da\xF1o del arma <b>"+t.vara.join("\u2013")+"</b>":"Ataque <b>"+t.atk+"</b>"} \xB7 Armadura <b>${t.arm}</b>${t.poder>1.001?" \xB7 Hechizos <b>+"+Math.round((t.poder-1)*100)+" %</b>":""}<br>Oro <b>${Vs(dt("oro"))}</b> \xB7 Bendiciones <b>${e.ben}/5</b> \xB7 Mochila <b>${wa().length}/${Nl}</b>`;let i=Ve("hmo");i.innerHTML="";for(let s=0;s<Nl;s++){let r=wa()[s],a=document.createElement(r?"button":"div");if(a.className="hu",r){let o=wt[r[0]],c=o&&!Id(r[0],n)?Wl(r[0],r[2],n):0;a.innerHTML=ft[r[0]].i+(r[1]>1?`<b>${r[1]}</b>`:r[2]?`<b>+${r[2]}</b>`:"")+(c>0?'<u class="up">\u25B2</u>':""),a.title=yi(r[0],r[2]),a.setAttribute("aria-label",yi(r[0],r[2])+(r[1]>1?", "+r[1]:"")),a.onclick=()=>{let l=Ve("hmsg").dataset.s==="m"+s+r[0];if(Ve("hmsg").dataset.s="m"+s+r[0],ni[r[0]])l?(Gt.bebe(r[0]),Ve("hmsg").textContent=ft[r[0]].n+"."):Ve("hmsg").textContent=ft[r[0]].n+": recupera "+ni[r[0]].a.join("\u2013")+" de "+(ni[r[0]].c==="v"?"vida":"man\xE1")+". Toca otra vez para beberla.";else if(o)if(l)Ve("hmsg").dataset.s="",Ve("hmsg").textContent=yb(s),Gt.hud();else{let h=Id(r[0],n);Ve("hmsg").innerHTML=yi(r[0],r[2])+" \xB7 "+ks(r[0],r[2])+". "+(h||"Toca otra vez para pon\xE9rtelo. "+rg(Wl(r[0],r[2],n)))}else Ve("hmsg").textContent=ft[r[0]].n+(as[r[0]]?": Mirna paga "+as[r[0]]+" de oro por cada uno.":".");ql()}}i.append(a)}}function ag(n){Gt=n,Ve("tx").onclick=()=>Dn.cierra(),addEventListener("keydown",e=>{e.key==="Escape"&&Dn.cierra()}),Ve("tbd").onclick=()=>ng(ig),Ve("tbr").onclick=()=>ng(sg),Ve("tbda").onclick=()=>ig(dt("oro")),Ve("tbra").onclick=()=>sg(Bo()),Ve("tbn").addEventListener("keydown",e=>e.stopPropagation())}function Xl(n){let e=new Map,t=new Map,i=n.clone();return og(n,i,function(s,r){e.set(r,s),t.set(s,r)}),i.traverse(function(s){if(!s.isSkinnedMesh)return;let r=s,a=e.get(s),o=a.skeleton.bones;r.skeleton=a.skeleton.clone(),r.bindMatrix.copy(a.bindMatrix),r.skeleton.bones=o.map(function(c){return t.get(c)}),r.bind(r.skeleton,r.bindMatrix)}),i}function og(n,e,t){t(n,e);for(let i=0;i<n.children.length;i++)og(n.children[i],e.children[i],t)}var ze=n=>document.getElementById(n),je=Math.hypot,Ld=Math.PI/180,Sn=[],te,Ue=null,jo=!1,Dt=!1,wr=[{},{},{},{}],Ud={},Mr=0,Ba=0,_i=0,cg=0,Pi=[],yr=[],Mb=[1,.16,.1],ai=[.45,.8,1],kt=[1,.8,.35],$l=[.4,1,.45],dn=[1,.45,.1],Tr=[1,.95,.85],gg=[[.85,.68,.32],[.66,.48,.22],[.95,.8,.45]],xg={muneco:{n:"Mu\xF1eco de pr\xE1ctica",fijo:1,vida:1e9,alto:1.9,r:.3,arma:"muneco"},espantajo:{n:"Espantajo",vida:70,exp:24,max:19,vel:1.75,alto:2,r:.32,cad:2,alc:1.25,arma:"espantajo",vuelve:14},rata:{n:"Rata de cripta",glb:"rata",vida:60,exp:28,max:16,vel:1.95,alto:1.35,r:.32,cad:2,alc:1.15,esc:1.45,ojo:5.5,pose:4,anda:1.7,z:.05,vuelve:45,bo:.7,ga:1.7,botin:[["oro",.85,4,14],["cola",.35,1,1],["vida",.06,1,1],["mana",.08,1,1]]},esqueleto:{n:"Esqueleto",glb:"esqueleto",vida:120,exp:75,max:22,vel:1.7,alto:2.1,r:.32,cad:2,alc:1.4,esc:2.1,ojo:6,pose:5,anda:1.56,z:.035,vuelve:60,bo:.6,ga:1.1,arma:"espadon",botin:[["oro",.9,12,34],["hueso",.45,1,2],["vida",.17,1,1],["mana",.17,1,1],["oxidada",.06,1,1],["casco",.02,1,1]]},guardian:{n:"Guardi\xE1n de la cripta",jefe:1,glb:"guardian",vida:950,exp:900,max:52,vel:1.45,alto:2.9,r:.52,cad:2.4,alc:1.95,esc:2.9,ojo:6.5,pose:6,anda:.76,z:.07,vuelve:240,bo:1.15,ga:2.6,arma:"hacha",col:[.35,.85,1],gana:"\xA1Venciste al Guardi\xE1n! La reja de su sala ya se puede cruzar.",llave:"piso2",golpe:{cada:8,rad:2.7,min:28,max:62},botin:[["oro",1,180,320],["vida",1,2,3],["mana",1,1,2],["sello",.6,1,1],["yelmoG",.12,1,1]]},quemado:{n:"Esqueleto de brasa",piso:2,glb:"esqueleto",vida:230,exp:165,max:40,vel:1.85,alto:2.1,r:.32,cad:1.9,alc:1.4,esc:2.1,ojo:6,pose:5,anda:1.7,z:.035,vuelve:70,bo:.6,ga:1.5,br:0,ti:[.95,.5,.34],arma:"espadon",arde:1,col:[1,.45,.12],botin:[["oro",.9,22,58],["hueso",.55,1,3],["ascuaV",.22,1,1],["vida",.12,1,1],["manaG",.07,1,1]]},acolito:{n:"Ac\xF3lito de ceniza",piso:2,glb:"acolito",vida:185,exp:195,max:26,vel:1.6,alto:2.15,r:.32,cad:2.5,alc:5.6,esc:2.15,ojo:7,pose:2,anda:1.18,z:.055,vuelve:75,bo:1,ga:1.75,br:1,ti:[1.2,.76,.76],arma:"cayado",recta:1,col:[1,.45,.12],tiro:[16,42],botin:[["oro",.9,28,70],["ascuaV",.34,1,2],["mana",.25,1,2],["manaG",.14,1,1],["capucha",.025,1,1]]},caido:{n:"Caballero ca\xEDdo",piso:2,glb:"caido",vida:430,exp:370,max:60,vel:1.45,alto:2.25,r:.38,cad:2.2,alc:1.6,esc:2.3,ojo:6,pose:5,anda:.93,z:.09,vuelve:95,bo:1,ga:1.6,br:1,arma:"mandoble",col:[1,.45,.12],botin:[["oro",1,55,130],["placaN",.32,1,1],["vidaG",.25,1,1],["vida",.3,1,2],["vigia",.012,1,1],["placas",.012,1,1]]},senor:{n:"Se\xF1or de las Cenizas",piso:2,jefe:1,glb:"senor",vida:2900,exp:4300,max:84,vel:1.5,alto:3.1,r:.56,cad:2.3,alc:2.1,esc:3.1,ojo:7,pose:6,anda:.71,z:.285,vuelve:300,bo:1.5,ga:2.6,br:1,arma:"reinado",col:[1,.42,.1],gana:"\xA1Venciste al Se\xF1or de las Cenizas!",golpe:{cada:9,rad:2.9,min:42,max:92},lluvia:{cada:6.5,rad:1.15,min:34,max:74},botin:[["oro",1,700,1300],["vidaG",1,2,3],["manaG",1,2,3],["corona",.7,1,1],["sello",.5,1,1],["coronaC",.14,1,1]]}},Vd=[["muneco",-2.2,-39.9,1.57],["muneco",.2,-39.9,1.57],["espantajo",-7.2,-38.9,.4],["espantajo",2,-38.3,2.5]],ka=8.5,th=[0,68.1,122.1],vg=n=>n>110?2:n>60?1:0,Zo=th[1],tt=(n,e,t,i=-1.57)=>[n,th[xg[n].piso||1]+e,ka-t,i];Vd.push(tt("rata",14.2,29.6),tt("rata",3.6,29.6,0),tt("rata",4.7,27.4,-1),tt("rata",22.6,28.4,3.1),tt("rata",24.4,30.3,2.2),tt("rata",22.9,30.4,1.5),tt("esqueleto",13.5,15.4),tt("esqueleto",11.9,18,-.8),tt("esqueleto",4.7,17.2,0),tt("esqueleto",2.6,17.7,0),tt("esqueleto",22.2,17,3.1),tt("rata",24.6,17.4,3.1),tt("esqueleto",2.7,8.3),tt("esqueleto",5.3,8.1),tt("rata",3.6,4.4),tt("esqueleto",22.2,8),tt("esqueleto",23.9,7.2),tt("guardian",13.5,3.5));Vd.push(tt("quemado",12,5.4),tt("caido",18.7,3.2),tt("quemado",15.4,7.2),tt("acolito",22.8,3),tt("acolito",25,6.9,2),tt("quemado",2.5,13.4,0),tt("acolito",6.1,18.6,1.57),tt("quemado",8.6,16.4,2),tt("quemado",8.4,13.3),tt("acolito",14.4,13.2,0),tt("quemado",18.6,15.2),tt("acolito",21,12.9),tt("caido",24.2,16.6,2.5),tt("quemado",24.9,20.6,1.57),tt("caido",23.9,28.4,2),tt("quemado",24,26,2),tt("caido",2.9,27.2,0),tt("acolito",9.3,29,.8),tt("acolito",17.7,29,2.3),tt("quemado",9.4,26.4,0),tt("quemado",17.6,26.4,3.1),tt("senor",13.5,25.9));var bb=(n,e)=>e<9.4?n<8.5?"Fosas \xB7 Descenso":"Fosas \xB7 Galer\xEDa de los ca\xEDdos":e<20.2&&n<10.5?"Fosas \xB7 Pozo de brasas":e<18.4?"Fosas \xB7 Biblioteca quemada":n<5.5?"Fosas \xB7 C\xE1mara sellada":n>20.8?"Fosas \xB7 Osario negro":"Fosas \xB7 Trono de las cenizas",Hd=()=>{let n=vg(te.yo.x),e=te.yo.x-th[n],t=ka-te.yo.y;return n===2?bb(e,t):t<9.2?e<8?"Cripta \xB7 Osario":e>19?"Cripta \xB7 C\xE1mara del tesoro":"Cripta \xB7 Trono del Guardi\xE1n":t<21?e<9?"Cripta \xB7 Sarc\xF3fagos":e>18?"Cripta \xB7 Sala hundida":"Cripta \xB7 Gran sala":e<8?"Cripta \xB7 Nido de ratas":e>19?"Cripta \xB7 Pozo de huesos":"Cripta \xB7 Entrada"},Fa=n=>te.CASAS[3].f>.5||te.CASAS[2].f>.5||je(n.x-20.9,n.y+17.5)<3,Sb=["Spine1","RightArm","RightForeArm","RightHand","LeftArm","LeftForeArm"],pn=[{g:{RightArm:[0,-38,-8],RightForeArm:[0,-30,0],LeftArm:[0,-48,10],LeftForeArm:[0,-40,-35]},d:.55,k:[[0,0],[.3,{Spine1:[0,-6,-32],RightArm:[0,-165,-25],RightForeArm:[0,-35,0],LeftArm:[0,-30,20],LeftForeArm:[0,-35,-30]}],[.5,{Spine1:[0,16,34],RightArm:[0,-48,42],RightForeArm:[0,-6,0],LeftArm:[0,10,25],LeftForeArm:[0,-30,-20]}],[.68,{Spine1:[0,14,30],RightArm:[0,-30,46],LeftForeArm:[0,-30,-20]}],[1,0]]},{g:{RightArm:[0,-50,8],RightForeArm:[0,-38,12],LeftArm:[0,-52,-14],LeftForeArm:[0,-38,-34]},d:.6,k:[[0,0],[.22,{RightArm:[0,-62,10],RightForeArm:[0,-28,8],LeftArm:[0,-62,-16],LeftForeArm:[0,-30,-34]}],[.34,{Spine1:[0,-9,0],RightArm:[0,-78,10],RightForeArm:[0,-34,8],LeftArm:[0,-74,-16],LeftForeArm:[0,-34,-34]}],[.62,{RightArm:[0,-62,10],RightForeArm:[0,-28,8],LeftArm:[0,-62,-16],LeftForeArm:[0,-30,-34]}],[1,0]]},{g:{RightArm:[0,-42,-14],RightForeArm:[0,-42,0],RightHand:[0,78,0]},d:.7,k:[[0,0],[.32,{Spine1:[0,-10,-16],RightArm:[0,-128,-22],RightForeArm:[0,-22,0],RightHand:[0,118,0],LeftArm:[0,-16,10]}],[.52,{Spine1:[0,12,16],RightArm:[0,-78,8],RightForeArm:[0,-8,0],RightHand:[0,112,0],LeftArm:[0,-70,20],LeftForeArm:[0,-20,0]}],[.72,{Spine1:[0,10,14],RightArm:[0,-74,8],RightForeArm:[0,-8,0],RightHand:[0,108,0],LeftArm:[0,-66,20]}],[1,0]]}];pn[3]=pn[2];pn[4]={g:{Spine1:[0,14,0],RightArm:[0,-42,-10],RightForeArm:[0,-40,0],LeftArm:[0,-42,10],LeftForeArm:[0,-40,0]},d:.5,k:[[0,0],[.34,{Spine1:[0,-12,-12],RightArm:[0,-135,-30],RightForeArm:[0,-30,0],LeftArm:[0,-110,30],LeftForeArm:[0,-30,0]}],[.56,{Spine1:[0,30,10],RightArm:[0,-40,38],RightForeArm:[0,-10,0],LeftArm:[0,-34,-38],LeftForeArm:[0,-10,0]}],[1,0]]};pn[5]={g:{RightArm:[0,-40,-10],RightForeArm:[0,-32,0],LeftArm:[0,-26,14],LeftForeArm:[0,-34,0]},d:.6,k:pn[0].k};pn[6]={g:{Spine1:[0,6,0],RightArm:[0,-34,-6],RightForeArm:[0,-26,0],LeftArm:[0,-30,8],LeftForeArm:[0,-40,-20]},d:.85,k:[[0,0],[.4,{Spine1:[0,-14,-34],RightArm:[0,-160,-26],RightForeArm:[0,-30,0],LeftArm:[0,-120,10],LeftForeArm:[0,-40,0]}],[.58,{Spine1:[0,22,34],RightArm:[0,-46,40],RightForeArm:[0,-8,0],LeftArm:[0,-20,20],LeftForeArm:[0,-20,0]}],[.75,{Spine1:[0,20,30],RightArm:[0,-32,42],LeftArm:[0,-14,16]}],[1,0]]};var Jo={d:1.5,k:[[0,0],[.35,{Spine1:[0,-20,0],RightArm:[0,-168,-14],RightForeArm:[0,-18,0],LeftArm:[0,-165,14],LeftForeArm:[0,-18,0]}],[.66,{Spine1:[0,-24,0],RightArm:[0,-172,-14],RightForeArm:[0,-14,0],LeftArm:[0,-168,14],LeftForeArm:[0,-14,0]}],[.74,{Spine1:[0,38,0],RightArm:[0,-52,-6],RightForeArm:[0,-4,0],LeftArm:[0,-52,6],LeftForeArm:[0,-4,0]}],[.86,{Spine1:[0,34,0],RightArm:[0,-46,-6],LeftArm:[0,-46,6]}],[1,0]]},Yl=(n,e)=>({d:.85,k:[[0,0],[.3,{Spine1:[0,-10,0],RightArm:[0,-140,-22],RightForeArm:[0,-22,0],RightHand:e,...n}],[.7,{Spine1:[0,-10,0],RightArm:[0,-148,-22],RightForeArm:[0,-22,0],RightHand:e,...n}],[1,0]]}),jl=[Yl({LeftArm:[0,-30,20],LeftForeArm:[0,-35,-30]},[0,0,0]),Yl({},[0,0,0]),Yl({},[0,135,0]),Yl({},[0,135,0])],Jl={d:.6,k:[[0,0],[.15,{RightArm:[0,-80,-30],LeftArm:[0,-60,40]}],[.8,{RightArm:[0,-80,-30],LeftArm:[0,-60,40]}],[1,0]],vuelta:1},nh={d:.3,k:[[0,0],[.3,{Spine1:[0,-22,0],RightArm:[0,14,-14],LeftArm:[0,14,14]}],[1,0]]};pn[0].lento={...pn[0],d:.95};Jl.corta={...Jl,d:.35,vuelta:0};Jo.rapido={...Jo,d:.57};var Ab=new Ut,wb=new Ut,lg=new Ut,hg=new Ut,Tb=new Rn(0,0,0,"ZYX"),yg=n=>n*n*(3-2*n),Od=(n,e,t=1)=>n?e.setFromEuler(Tb.set(n[0]*Ld*t,n[1]*Ld*t,n[2]*Ld*t,"ZYX")):e.identity();function Eb(n,e,t,i,s){let r=n.k,a=1;for(;a<r.length-1&&e>r[a][0];)a++;let o=r[a-1],c=r[a],l=yg(Math.min(1,Math.max(0,(e-o[0])/(c[0]-o[0])))),h=u=>u[1]===0?i&&i[t]:u[1][t];return Od(h(o),s),Od(h(c),hg),s.slerp(hg,l)}function xn(n,e,t){n.an={A:e,t:0,c:t}}function Ko(n){if(n.hq)for(let e in n.hq)n.hu[e].quaternion.copy(n.hq[e]);n.hq=null}function ih(n,e,t=n===te.yo&&Ue&&!Dt){let i=n.pose??n.i;n.gw=(n.gw||0)+((t?1:0)-(n.gw||0))*Math.min(1,e*8);let s=-1,r;if(n.vu=0,n.an&&(r=n.an.A,n.an.t+=e,s=n.an.t/r.d,s>=1?(n.an=null,s=-1):r.vuelta&&(n.vu=yg(s)*Math.PI*2)),s<0&&n.gw<.01||!n.hu)return;n.g.updateWorldMatrix(!0,!1),n.hq={};let a=wb.setFromAxisAngle(new N(0,0,1),n.g.rotation.z).clone().invert(),o=new Ut,c=new Ut,l=new Ut;for(let h of Sb){let u=n.hu[h];u&&(Od(pn[i].g[h],l),c.copy(Ab).slerp(l,n.gw),s>=0&&(Eb(r,s,h,n.gw>.4?pn[i].g:null,lg),c.copy(lg)),!(Math.abs(c.w)>.99999)&&(n.hq[h]=u.quaternion.clone(),u.parent.updateWorldMatrix(!0,!1),u.parent.getWorldQuaternion(o),o.premultiply(a),c.multiply(o).premultiply(o.invert()),u.quaternion.premultiply(c)))}}function _g(n){n.hu={},n.g.traverse(e=>{(e.isBone||/mixamorig/.test(e.name))&&(n.hu[e.name.replace(/^mixamorig:?/,"")]=e)}),n.mix.update(0),n.g.position.set(0,0,0),n.g.rotation.z=0,n.g.updateMatrixWorld(!0)}var Cb=["espada","ballesta","baston","rama"],Rb=(n,e)=>{let t=bt[n.i].eq[e];return t&&wt[t[0]].t||0};function Gd(n){let e=Rb(n,"arma");if(n.ta!==e&&(n.ta=e,n.arma.geometry.dispose(),n.arma.geometry=Ed(Cb[n.i],e)),n.esc){let t=bt[n.i].eq.escudo;n.esc.visible=!!t,t&&n.te!==wt[t[0]].t&&(n.te=wt[t[0]].t,n.esc.geometry.dispose(),n.esc.geometry=Ed("escudo",n.te))}}function Yo(n,e,t,i,s,r,a,o=[0,0,0]){let c=n.hu[t],l=new Ct(Ia[e](),te.matPJ(Hl,a));l.frustumCulled=!1;let h=new N(...i).normalize(),u=new N(...s),f=u.clone().cross(h).normalize();u.copy(h).cross(f);let d=new N().setFromMatrixPosition(c.matrixWorld),m=new N().setFromMatrixColumn(c.matrixWorld,1).normalize();d.addScaledVector(m,.1*(n.D&&n.D.jefe?1.6:1)).add(new N(...o));let x=new ke().makeBasis(h,f,u).scale(new N(r,r,r)).setPosition(d);return l.matrixAutoUpdate=!1,l.matrix.copy(c.matrixWorld).invert().multiply(x),c.add(l),l}function Mg(n){_g(n);let e=(10+n.i*6+3)/255;n.i===0?(n.arma=Yo(n,"espada","RightHand",[1,-.12,-.22],[0,-1,.2],1.12,e),Yo(n,"escudo","LeftForeArm",[0,0,1],[.55,1,0],1,e,[.1,.1,0]),(n.esc=n.hu.LeftForeArm.children.at(-1)).matrix.multiply(new ke().makeRotationZ(-Math.PI/2))):n.i===1?n.arma=Yo(n,"ballesta","RightHand",[.25,0,-1],[1,0,.25],1.05,e):n.arma=Yo(n,n.i===2?"baston":"rama","RightHand",[.1,0,1],[1,0,-.1],1,e),n.ta=-1,Gd(n),n.punta=[1.05,.62,1.22,1.27][n.i],n.g.position.set(n.x,n.y,.05),n.g.rotation.z=n.a}var Ib=new N,br=n=>(n.arma.updateWorldMatrix(!0,!1),Ib.set(n.punta,0,0).applyMatrix4(n.arma.matrixWorld).clone()),$o=[],Pb=0;function fs(n,e,t,i,s,r){let a=$o.find(o=>!o.on);a||($o.length<16?(a={el:document.createElement("div")},a.el.className="num",ze("ets").append(a.el),$o.push(a)):a=$o.reduce((o,c)=>o.t>c.t?o:c)),a.on=1,a.t=0,a.x=n+[0,.42,-.42,.2][Pb++%4],a.y=e,a.z=t,a.el.textContent=i,a.el.style.color=s,a.el.style.fontSize=(r?22:17)+"px",a.el.hidden=!1}var Fd=0;function an(n,e=2.2){ze("aviso").textContent=n,ze("aviso").hidden=!1,Fd=e}function Lb(){Vd.forEach(([n,e,t,i],s)=>{let r=xg[n],a=null,o=null;r.glb||(a=new Kt,o=new Ct(Ia[r.arma](),te.matPJ(Hl,(82+s%7*6)/255,.35)),o.frustumCulled=!1,o.scale.setScalar(n==="muneco"?1:1.06),a.add(o),te.S.add(a));let c=document.createElement("div");c.className="et en",c.innerHTML="<b></b><s><u></u></s>",c.firstChild.textContent=r.n,c.hidden=!0,ze("ets").append(c),Sn.push({k:n,D:r,x:e,y:t,a:i,x0:e,y0:t,a0:i,g:a,m:o,et:c,v:r.vida,vivo:!0,ti:0,sac:0,go:0,fr:0,pa:0,cd:1,ani:s*1.3,pose:r.pose,id:s%7,lis:!r.glb})})}var ug={},fg={},sh=(n=1)=>fg[n]||(fg[n]=Db(n));async function Db(n){let e=new fr;for(let t of new Set(Sn.filter(i=>i.D.glb&&(i.D.piso||1)===n).map(i=>i.D.glb))){let i=ug[t],s=!i;for(let r=0;r<3&&!i;r++)try{i=ug[t]=await e.loadAsync(t+".glb"+te.V)}catch{await new Promise(o=>setTimeout(o,1500))}if(i){s&&i.animations.forEach(r=>r.tracks.forEach(a=>{if(/Hips\.position$/.test(a.name)){let o=a.values;for(let c=0;c<o.length;c+=3)o[c]=o[0],o[c+2]=o[2]}})),i.scene.traverse(r=>{r.isMesh&&(r.material.map.colorSpace=gn,s&&te.COLA.push(()=>te.R.initTexture(r.material.map)))});for(let r of Sn){if(r.D.glb!==t||(r.D.piso||1)!==n)continue;let a=Xl(i.scene),o=new Kt,c=new Kt;c.rotation.x=Math.PI/2,c.scale.setScalar(r.D.esc),c.add(a),o.add(c),a.traverse(l=>{l.isMesh&&(l.material=te.matPJ(l.material.map,(82+r.id*6)/255,r.D.bo,r.D.ga,r.D.br,r.D.ti),l.frustumCulled=!1)}),r.mix=new hr(a),r.ac={};for(let l of i.animations)r.ac[l.name]=r.mix.clipAction(l),r.ac[l.name].play().setEffectiveWeight(l.name==="idle"?1:0);r.ac.idle.time=r.ani,r.w=0,r.g=o,r.m=c,_g(r),r.D.arma&&(r.arma=Yo(r,r.D.arma,"RightHand",r.D.recta?[.1,0,1]:r.D.jefe?[1,-.1,.05]:[1,-.12,-.22],r.D.recta?[1,0,-.1]:[0,-1,.2],r.D.jefe?1.35:1.1,(82+r.id*6+3)/255)),o.position.set(r.x,r.y,.05),o.rotation.z=r.a,o.visible=!1,te.S.add(o),r.lis=!0}}}}var Li=()=>Sn.filter(n=>n.vivo&&n.lis);function za(n,e=!0){if(n&&Fa(te.yo)){an("Aqu\xED no se puede pelear: es zona protegida.");return}Ue=n,jo=!!n&&e,bn()}var Nb=()=>Ue;function Wd(n,e){let t=null,i=1;for(let s of Li()){let r=s.D.alto/1.9,[a,o]=te.pant(s.x,s.y,.95*r),c=je((n-a)/(.75*r),(e-o)/(1.05*r));c<i&&(i=c,t=s)}return t?(za(t===Ue?null:t),!0):!1}function bg(n=8,e){let t=null,i=n;for(let s of Li()){let r=je(s.x-te.yo.x,s.y-te.yo.y)+(s===e?50:0)+(s.D.fijo?.6:0);r<i&&(i=r,t=s)}return t}var Di=(n,e,t=0)=>{let i=je(e.x-n.x,e.y-n.y),s=Math.ceil(i/.3);for(let r=1;r<s;r++){let a=n.x+(e.x-n.x)*r/s,o=n.y+(e.y-n.y)*r/s;for(let c of te.muros(n.x)){let l=c[1]-c[0],h=c[3]-c[2];if(Math.max(l,h)>1.6&&Math.min(l,h)>.19&&!(c[2]<-39&&h<.6)&&a>c[0]-t&&a<c[1]+t&&o>c[2]-t&&o<c[3]+t)return!1}}return!0},rn=(n,e)=>Pi.push({t:n,f:e});function Er(n,e,t,i,s,r){let[a,o]=te.pant(n,e,t);yr.push({x:a,y:o,r:i,w:s,d:r,t:0})}function Wn(n,e,t={}){if(!n.vivo)return;let i=n.D.alto;if(e===null){fs(n.x,n.y,i,"Falla","#cfd6dc");return}e=Math.max(0,e),t.dot||(n.go=1),n.gx=n.x-te.yo.x,n.gy=n.y-te.yo.y,fs(n.x,n.y,Math.min(i,2.3)+.5,e||"0",t.col||"#ff5a45",t.gr),n.D.glb&&!n.D.jefe&&!n.an&&!t.dot&&xn(n,nh),sn(n.x,n.y,1.05,t.n||7,W.CHISPA,Sg[n.k]||gg,{v:2.1,w:.1,vz:2,d:.5}),t.frena&&(n.fr=t.frena),!n.D.fijo&&(n.sac=9,Ag(n),n.v-=e,n.v<=0&&Fb(n))}var Sg={rata:[[.75,.1,.08],[.5,.05,.05]],esqueleto:[[.9,.86,.72],[.7,.65,.52]],guardian:[[.35,.85,1],[.45,.48,.55]],quemado:[[1,.45,.12],[.3,.22,.2]],acolito:[[1,.45,.12],[.36,.1,.12]],caido:[[1,.5,.15],[.34,.32,.34]],senor:[[1,.42,.1],[.16,.15,.16]]},Ag=n=>{for(let e of Sn)e!==n&&e.D.glb&&e.vivo&&je(e.x-n.x,e.y-n.y)<3.2&&!(e.sac>0)&&Di(e,n)&&(e.sac=7)},Oa=[];function Ub(n){let e=[];for(let[r,a,o,c]of n.D.botin||[])Math.random()<a&&e.push([r,o+Math.floor(Math.random()*(c-o+1))]);if(!e.length)return;let t=Oa.find(r=>!r.L);if(!t)if(Oa.length<10){let r=new Ct(Ia.saco(),te.matPJ(Hl,.48627450980392156,.6));r.frustumCulled=!1,te.S.add(r),t={m:r},Oa.push(t)}else t=Oa[0];let i=n.x,s=n.y;Object.assign(t,{L:e,x:i,y:s,t:-.75}),t.m.visible=!1}function Ob(n){let e=te.yo;for(let t of Oa){if(!t.L){t.m.visible=!1;continue}if(t.t+=n,t.t<0)continue;t.m.visible=je(t.x-e.x,t.y-e.y)<14;let i=Math.min(1,t.t/.35);if(t.m.position.set(t.x,t.y,.05+Math.sin(i*Math.PI)*.5),t.m.scale.setScalar(.5+.75*i),t.t>.3&&Math.floor(t.t*1.4)!==Math.floor((t.t-n)*1.4)&&Q({tipo:W.DESTELLO,c:kt,x:t.x+(Math.random()-.5)*.3,y:t.y,z:.35+Math.random()*.2,w:.12,w1:.34,d:.35}),t.t>.45&&!Dt&&je(t.x-e.x,t.y-e.y)<1.15){let s=[],r=[];for(let a of t.L)(Us(a[0],a[1])?s:r).push(a);s.length?(an("Recogiste: "+s.map(([a,o])=>a==="oro"?o+" de oro":(o>1?o+"\xD7 ":"")+ft[a].n).join(", "),2.8),sn(t.x,t.y,.4,8,W.DESTELLO,kt,{v:1,w:.2,vz:2.2,g:3,d:.6})):t.no>performance.now()||(t.no=performance.now()+4e3,an("Tu mochila est\xE1 llena.")),t.L=r.length?r:null}t.t>120&&(t.L=null)}}function Fb(n){n.dot=null,n.st=n.ra=0,n.vivo=!1,n.ti=0,n.v=0;let e=te.yo.i;if(Ue===n&&(Ue=null),Ub(n),n.an=null,n.D.jefe){oi=.35,an(n.D.gana,5),n.D.llave&&B0(n.D.llave);for(let s=0;s<3;s++)Q({tipo:W.ANILLO,c:n.D.col,x:n.x,y:n.y,z:.1,w:.6,h:.45,w1:7,h1:5.2,d:1,e:s*.2})}sn(n.x,n.y,1,20,W.CHISPA,Sg[n.k]||gg,{v:3,w:.13,vz:3.2,d:.8});for(let s=0;s<7;s++)Q({tipo:W.HUMO,c:[.36,.28,.4],x:n.x+(Math.random()-.5)*.6,y:n.y+(Math.random()-.5)*.4,z:.3+Math.random()*.9,vx:0,vy:0,vz:.7,w:.4,w1:.95,d:.7+Math.random()*.4,e:.25});let t=bt[e],i=G0(e,n.D.exp);fs(te.yo.x,te.yo.y,2.3,"+"+n.D.exp+" exp","#ffffff"),i&&zb(t),Pn(),bn()}function zb(n){an("\xA1Subiste a nivel "+n.n+"!"+(Ta.length?" Aprendiste: "+Ta.map(t=>t.n).join(", ")+".":""),Ta.length?5:3.2),Qo();let e=te.yo;Q({tipo:W.COLUMNA,c:kt,sigue:e,x:e.x,y:e.y,z:3.1,w:1.5,h:4.2,d:1.5});for(let t=0;t<2;t++)Q({tipo:W.ANILLO,c:kt,sigue:e,x:e.x,y:e.y,z:.1,w:.5,h:.38,w1:3.6,h1:2.7,d:.8,e:t*.22});sn(e.x,e.y,.6,16,W.DESTELLO,kt,{v:1.6,w:.3,vz:2.6,g:2,d:1})}var Kl=(n,e)=>{let t=te.yo.i;if(W0(t,n,e)){let s=bt[t];an((n==="magia"?"Nivel de magia":n==="escudo"?"Escudo":Lt[t].arma)+": subiste a "+s[n][0],2.6)}};function Sr(n,e,t,i,s,r){let a=Q({tipo:t,c:i,x:n.x,y:n.y,z:n.z,w:s.w,h:s.h,d:9,r:0}),o=c=>{let h=e.x-a.x,u=e.y-a.y,f=1.1-a.z,d=je(h,u,f),m=(s.v||11)*c,[x,g]=te.pant(h,u,f),[p,w]=te.pant(0,0,0);if(a.r=s.gira?a.r+s.gira*c:Math.atan2(g-w,x-p),s.cola&&Math.random()<.75&&Q({tipo:W.CHISPA,c:s.cola,x:a.x,y:a.y,z:a.z,vx:(Math.random()-.5)*.8,vy:0,vz:(Math.random()-.2)*.9,w:.15,w1:.03,d:.35}),s.luz&&_i%2===0&&Er(a.x,a.y,a.z,.75,.22,.08),d<=m+.15||a.t>3)return a.t=99,r(),!0;a.x+=h/d*m,a.y+=u/d*m,a.z+=f/d*m};Pi.push({t:0,p:o})}var _r=(n,e,t=9)=>{Q({tipo:W.DESTELLO,c:e,x:n.x,y:n.y,z:1.1,w:.5,w1:1.3,d:.22}),sn(n.x,n.y,1.1,t,W.CHISPA,[e,Tr],{v:2.4,w:.12,d:.4})};function Bb(n){let e=te.yo,t=e.i;xn(e,pn[t]);let i=Sd(t);if(i===null&&e.buf&&e.buf.ojo>0)for(;i===null;)i=Sd(t);i!==null&&(i=Math.round(i*wg(e))),t===0?rn(.2,()=>{let s=Math.atan2(n.y-e.y,n.x-e.x);Cr(e,s,Tr,1.5),Wn(n,i),kb()||Kl("arma")}):t===1?rn(.19,()=>{let s=br(e);Q({tipo:W.DESTELLO,c:kt,x:s.x,y:s.y,z:s.z,w:.3,w1:.6,d:.12}),Sr(s,n,W.VIROTE,[.62,.42,.22],{w:.85,h:.26,v:15},()=>{i!==null&&_r(n,Tr,5),Wn(n,i)}),Kl("arma")}):rn(.3,()=>{let s=br(e),r=t===2;Sr(s,n,r?W.FUEGO:W.HIELO,ai,r?{w:.55,h:.55,v:10,cola:dn,luz:1}:{w:.62,h:.24,v:11,cola:ai},()=>{_r(n,r?dn:ai,6),r&&Er(n.x,n.y,1,1.1,.4,.25),Wn(n,i,{col:r?"#ff9a3c":"#8fd8ff"})})})}var Cr=(n,e,t,i,s=0)=>{let[r,a]=te.pant(Math.cos(e),Math.sin(e),0),[o,c]=te.pant(0,0,0);Q({tipo:W.TAJO,c:t,x:n.x+Math.cos(e)*.35,y:n.y+Math.sin(e)*.35,z:1.05,w:i*1.6,h:i*1.35,r:Math.atan2(a-c,r-o),d:.24,e:s})},kb=()=>Dt,Vb=n=>n.buf||(n.buf={}),Hb={prisa:"carga",reto:"desafio",fuerza:"furia",ojo:"halcon",manto:"manto",brota:"brotes"},qd=n=>(n.buf&&n.buf.prisa>0?1.5:1)*os(n.i).vel,wg=n=>n.buf&&(n.buf.fuerza>0||n.buf.ojo>0)?1.35:1,Gb=(n,e)=>{if(!n.vivo||n.D.fijo)return;let t=n.D.jefe?.4:1;if(e.frena&&(n.fr=Math.max(n.fr,e.frena*t)),e.aturde&&(n.st=Math.max(n.st||0,e.aturde*t),n.an&&!n.D.jefe&&(n.an=null)),e.raiz&&(n.ra=Math.max(n.ra||0,e.raiz*t)),e.dot){let[i,s,r]=e.dot,a=e.f(bt[te.yo.i],os(te.yo.i));n.dot={n:i,t:1,d:Math.max(1,Math.round((a[0]+a[1])/2*s)),k:r}}};function Wb(n,e){if(n.st=Math.max(0,(n.st||0)-e),n.ra=Math.max(0,(n.ra||0)-e),n.st>0&&n.g.visible){let i=_i*.13;for(let s=0;s<3;s++){let r=i+s*2.094;vr({tipo:W.DESTELLO,c:kt,x:n.x+Math.cos(r)*.42,y:n.y+Math.sin(r)*.3,z:n.D.alto+.12,w:.3,u:.15})}}let t=n.dot;if(t&&(t.t-=e,t.t<=0)){t.t+=1,t.n--,t.n<=0&&(n.dot=null);let i=t.k==="quema"?dn:t.k==="sangra"?[.85,.06,.06]:[.45,.95,.25];for(let s=0;s<4;s++)Q({tipo:t.k==="quema"?W.FUEGO:W.CHISPA,c:i,x:n.x+(Math.random()-.5)*.5,y:n.y-.05,z:.5+Math.random()*.8,vx:0,vy:0,vz:t.k==="quema"?1.2:.6,w:t.k==="quema"?.42:.15,w1:.06,r:t.k==="quema"?-1.57:0,d:.5});Wn(n,t.d,{dot:1,n:2,col:t.k==="quema"?"#ff9a3c":t.k==="sangra"?"#ff4a3c":"#a6e85a"})}}var qb=n=>{let[e,t]=te.pant(Math.cos(n),Math.sin(n),0),[i,s]=te.pant(0,0,0);return Math.atan2(t-s,e-i)},Tg=(n,e,t)=>Li().filter(i=>je(i.x-n,i.y-e)<=t+i.D.r),Xb=(n,e)=>Math.abs(((n-e+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI),Yb=(n,e,t)=>Li().filter(i=>{let s=je(i.x-n.x,i.y-n.y);return s<=t.alc+i.D.r&&(s<.9||Xb(Math.atan2(i.y-n.y,i.x-n.x),e)<=t.ang)&&Di(n,i)}),$b=(n,e,t)=>Li().filter(i=>{let s=i.x-n.x,r=i.y-n.y,a=s*Math.cos(e)+r*Math.sin(e),o=Math.abs(-s*Math.sin(e)+r*Math.cos(e));return a>-.2&&a<=t.alc+i.D.r&&o<=t.anc/2+i.D.r+.1&&Di(n,i)}),Eg=(n,e)=>{let t=bt[n.i],i=In(t,n.i);e=Math.min(e,Math.max(0,Math.round(i-t.v))),t.v+=e,e&&fs(n.x,n.y,2.3,"+"+e,"#7dff8a")};function zd(n){let e=te.yo,t=e.i,i=Go(t,n);if(!i){us(!0,n);return}Cg(i)}function Cg(n){let e=te.yo,t=e.i,i=bt[t],s=wr[t];if(Dt||nn.abierta||Dn.abierta)return;if(i.n<n.niv)return an(n.n+": necesitas nivel "+n.niv+".");if(s[n.id]>0||Ba>0)return;if(i.m<n.mana)return an("No tienes man\xE1 suficiente.");let r=null,a=null;if(n.t!=="cura"&&!(n.t==="bufo"&&n.b!=="reto")){if(Fa(e))return an("Aqu\xED no se puede pelear: es zona protegida.");if(n.alc){if(r=Ue&&Ue.vivo&&je(Ue.x-e.x,Ue.y-e.y)<=n.alc+(n.t==="cono"||n.t==="linea"?.3:0)?Ue:jb(n.alc),!r)return an("No hay ning\xFAn enemigo a tu alcance.");if(!Di(e,r))return an("Algo tapa el camino.");if(Ue||za(r),Gs(e,r,1),n.t==="varios"||n.t==="cadena"){a=[r];let l=n.t==="cadena"?null:e;for(;a.length<n.k;){let h=l||a[a.length-1],u=Li().filter(f=>!a.includes(f)&&je(f.x-h.x,f.y-h.y)<(l?n.alc:3.4)&&Di(h,f)).sort((f,d)=>je(f.x-h.x,f.y-h.y)-je(d.x-h.x,d.y-h.y))[0];if(!u)break;a.push(u)}}}else if(!Li().some(l=>je(l.x-e.x,l.y-e.y)<=n.rad+l.D.r))return an("No hay ning\xFAn enemigo a tu alcance.")}i.m-=n.mana,s[n.id]=n.cd,Ba=.7,Kl("magia",n.mana);let o=()=>Ad(t,n,wg(e)),c=Tg;if(n.t==="bufo"&&n.b!=="brota"&&Rg(e,n.b,n.s),Ud[n.id])return Ud[n.id]({p:e,e:r,l:a,H:n,D:n.t==="cura"?()=>Ad(t,n):o,cura:Eg,cerca:l=>te.PJ.filter(h=>h===e||je(h.x-e.x,h.y-e.y)<l)}),n.t==="cura"&&rn(.3,()=>{Pn(),bn()}),bn();if(n.t==="cura"){xn(e,jl[t]);let l=[e];if(n.rad)for(let h of te.PJ)h!==e&&je(h.x-e.x,h.y-e.y)<n.rad&&l.push(h);return rn(.28,()=>{for(let h of l){let u=bt[h.i],f=In(u,h.i),d=Math.min(o(),Math.max(0,Math.round(f-u.v)));u.v+=d;let m=[kt,kt,[1,.62,.35],$l][t];fs(h.x,h.y,2.3,"+"+d,"#7dff8a"),Q({tipo:W.COLUMNA,c:m,sigue:h,x:h.x,y:h.y,z:2.2,w:1.15,h:3,d:.8}),Q({tipo:W.ANILLO,c:m,sigue:h,x:h.x,y:h.y,z:.08,w:.4,h:.3,w1:2,h1:1.5,d:.55});for(let x=0;x<7;x++)Q({tipo:W.CRUZ,c:t===3?$l:m,x:h.x+(Math.random()-.5)*1,y:h.y+(Math.random()-.5)*.6,z:.3+Math.random()*.8,vx:0,vy:0,vz:1+Math.random()*.7,w:.22,w1:.13,d:.8+Math.random()*.4,e:Math.random()*.25})}t===3&&Q({tipo:W.ANILLO,c:$l,x:e.x,y:e.y,z:.06,w:.6,h:.45,w1:n.rad*2,h1:n.rad*1.5,d:.7}),Pn(),bn()}),bn()}if(n.id==="golpe")xn(e,pn[0]),rn(.18,()=>{let l=Math.atan2(r.y-e.y,r.x-e.x);Cr(e,l,dn,1.9),Cr(e,l,kt,1.5,.05),_r(r,kt,12),Q({tipo:W.ANILLO,c:dn,x:r.x,y:r.y,z:1,w:.4,w1:1.9,d:.3}),Wn(r,o(),{gr:1}),oi=.12});else if(n.id==="giro"){xn(e,Jl);for(let l=0;l<4;l++)rn(.1+l*.09,()=>{let h=l*1.571+.4;Q({tipo:W.TAJO,c:l%2?ai:Tr,sigue:e,x:e.x,y:e.y,z:1,w:n.rad*1.9,h:n.rad*1.45,r:h,d:.26})});rn(.2,()=>{Q({tipo:W.ANILLO,c:Tr,x:e.x,y:e.y,z:.1,w:.6,h:.45,w1:n.rad*2.1,h1:n.rad*1.6,d:.35});for(let l of c(e.x,e.y,n.rad))Wn(l,o(),{gr:1})})}else if(n.id==="santo")xn(e,pn[1]),rn(.19,()=>Sr(br(e),r,W.VIROTE,kt,{w:1.15,h:.34,v:15,cola:kt,luz:1},()=>{_r(r,kt,12),Q({tipo:W.COLUMNA,c:kt,x:r.x,y:r.y,z:2.55,w:.8,h:3.4,d:.5}),Q({tipo:W.ANILLO,c:kt,x:r.x,y:r.y,z:1,w:.4,w1:1.7,d:.35}),Wn(r,o(),{gr:1,col:"#ffd873"})}));else if(n.id==="lluvia"){xn(e,jl[t]);let l=r.x,h=r.y;Q({tipo:W.ANILLO,c:kt,x:l,y:h,z:.06,w:n.rad*2,h:n.rad*1.5,w1:n.rad*2.1,h1:n.rad*1.6,d:.9});for(let u=0;u<16;u++){let f=Math.random()*6.28,d=Math.sqrt(Math.random())*n.rad,m=l+Math.cos(f)*d,x=h+Math.sin(f)*d*.85,g=.25+u*.03;Q({tipo:W.VIROTE,c:[.62,.42,.22],x:m-.9,y:x,z:5.2,vx:3,vy:0,vz:-17,w:.8,h:.24,r:-1.33,d:.3,e:g}),Q({tipo:W.DESTELLO,c:kt,x:m,y:x,z:.15,w:.25,w1:.6,d:.18,e:g+.29})}rn(.62,()=>{for(let u of c(l,h,n.rad))Wn(u,o(),{gr:1})})}else if(n.id==="llama")xn(e,pn[2]),rn(.32,()=>Sr(br(e),r,W.FUEGO,dn,{w:1.05,h:1.05,v:10,cola:dn,luz:1},()=>{_r(r,dn,14);for(let l=0;l<6;l++)Q({tipo:W.FUEGO,c:dn,x:r.x+(Math.random()-.5)*.5,y:r.y-.05,z:.5+Math.random()*.7,vx:0,vy:0,vz:1.6,w:.55,w1:.15,r:-1.57,d:.45+Math.random()*.25,e:Math.random()*.15});Er(r.x,r.y,1,1.9,.6,.5),Wn(r,o(),{gr:1,col:"#ff9a3c"})}));else if(n.id==="estallido"){xn(e,pn[2]);let l=r.x,h=r.y;Q({tipo:W.ANILLO,c:[.75,.13,.06],x:l,y:h,z:.06,w:n.rad*2,h:n.rad*1.5,w1:n.rad*1.9,h1:n.rad*1.45,d:.6}),Q({tipo:W.FUEGO,c:dn,x:l+2.2,y:h,z:6,vx:-2.2/.45,vy:0,vz:-5.6/.45,w:1.7,r:-1.95,d:.45,e:.12}),rn(.57,()=>{Er(l,h,.6,2.3,.6,.55),oi=.22,Q({tipo:W.ANILLO,c:dn,x:l,y:h,z:.2,w:.6,h:.45,w1:n.rad*2.5,h1:n.rad*1.9,d:.4}),Q({tipo:W.DESTELLO,c:[1,.7,.25],x:l,y:h,z:.6,w:1,w1:3.6,d:.25});for(let u=0;u<20;u++){let f=u/20*6.28,d=(u%2?.45:.95)*n.rad;Q({tipo:W.FUEGO,c:dn,x:l+Math.cos(f)*d*.5,y:h+Math.sin(f)*d*.4,z:.35,vx:Math.cos(f)*d*1.6,vy:Math.sin(f)*d*1.3,vz:1.3+Math.random()*1.6,g:1,w:.55+Math.random()*.75,w1:.2,r:-1.57,d:.5+Math.random()*.35})}sn(l,h,.5,20,W.CHISPA,[dn,kt],{v:4,w:.14,vz:3,d:.8});for(let u of c(l,h,n.rad))Wn(u,o(),{gr:1,col:"#ff9a3c"})})}else if(n.id==="hielo")xn(e,pn[3]),rn(.32,()=>Sr(br(e),r,W.HIELO,ai,{w:1.25,h:.42,v:12,cola:ai},()=>{_r(r,ai,10);for(let l=0;l<5;l++)Q({tipo:W.HIELO,c:ai,x:r.x+(l-2)*.17,y:r.y-.1,z:.35+l%2*.15,w:.75-Math.abs(l-2)*.12,h:.26,r:1.57-(l-2)*.25,d:.8});sn(r.x,r.y,1,6,W.COPO,[.8,.95,1],{v:1.4,w:.28,vz:1.4,g:2,d:.8,vr:4}),Wn(r,o(),{gr:1,col:"#8fd8ff",frena:n.frena})}));else if(n.id==="ventisca"){xn(e,jl[t]);let l=e.x,h=e.y;for(let u=0;u<2;u++)Q({tipo:W.ANILLO,c:ai,x:l,y:h,z:.08,w:.6,h:.45,w1:n.rad*2.2,h1:n.rad*1.65,d:.6,e:.2+u*.18});for(let u=0;u<40;u++){let f=Math.random()*6.28,d=(.25+.75*Math.sqrt(Math.random()))*n.rad;Q({tipo:u%5?W.COPO:W.HIELO,c:u%5?[.8,.95,1]:ai,x:l+Math.cos(f)*d,y:h+Math.sin(f)*d*.85,z:u%5?.7+Math.random()*1.1:.32,vx:u%5?-Math.sin(f)*2.6:0,vy:u%5?Math.cos(f)*2.2:0,vz:u%5?-1.2:0,w:u%5?.26:.75,h:u%5?.26:.27,r:u%5?f:1.57+(Math.random()-.5)*.4,vr:u%5?4:0,d:.75+Math.random()*.3,e:.2+Math.random()*.4})}rn(.42,()=>{for(let u of c(l,h,n.rad))Wn(u,o(),{gr:1,col:"#8fd8ff",frena:n.frena})})}bn()}var Rg=(n,e,t)=>{Vb(n)[e]=t},jb=n=>Li().filter(e=>je(e.x-te.yo.x,e.y-te.yo.y)<=n).sort((e,t)=>(e.D.fijo?1:0)-(t.D.fijo?1:0)||je(e.x-te.yo.x,e.y-te.yo.y)-je(t.x-te.yo.x,t.y-te.yo.y))[0]||null,oi=0,Dd=0,Xd=()=>oi>0?[(Math.random()-.5)*oi*.5,(Math.random()-.5)*oi*.5]:null;function Da(n){let e=te.yo,t=bt[e.i],i=n[0]==="v";if(Dt||Mr>0)return;let s=i?In(t,e.i):vi(t,e.i),r=i?"v":"m",a=s-t[r];if(a<.5)return an(i?"Tu vida est\xE1 completa.":"Tu man\xE1 est\xE1 completo.");if(n==="vida"||n==="mana"){let u=n+"G";dt(u)&&t.n>=ni[u].nv&&(a>ni[n].a[1]*1.3||!dt(n))&&(n=u)}else if(t.n<ni[n].nv)return an("Necesitas nivel "+ni[n].nv+" para beberla.");if(!O0(n))return an(i?"No te quedan pociones de vida. Mirna las vende.":"No te quedan pociones de man\xE1. Mirna las vende.");let[o,c]=ni[n].a,l=Math.min(o+Math.round(Math.random()*(c-o)),Math.round(a));t[r]=Math.min(s,t[r]+l),Mr=1.2,fs(e.x,e.y,2.3,"+"+l,i?"#ff8d8d":"#8db8ff");let h=i?[1,.35,.35]:[.4,.62,1];Q({tipo:W.ANILLO,c:h,sigue:e,x:e.x,y:e.y,z:.1,w:.4,h:.3,w1:1.7,h1:1.3,d:.5}),sn(e.x,e.y,.7,9,W.CHISPA,[h,Tr],{v:.8,w:.12,vz:2,g:1,d:.8}),Pn(),bn()}function Va(n,e){let t=te.yo;if(Dt)return;!Ue&&n.vivo&&(Ue=n,jo=_i-Lg>12);let i=n.D.max,s=t.buf||{},r=q0(t.i,i,e,s.reto>0?.6:1,s.manto>0&&bt[t.i].m>0);Lt[t.i].esc&&Kl("escudo"),r?(fs(t.x,t.y,2.25,r,s.manto>0?"#7fa8ff":"#ff3b2f"),sn(t.x,t.y,1.1,6,W.CHISPA,[[.85,.1,.08],[.6,.05,.05]],{v:1.7,w:.1,vz:1.5,d:.45}),t.an||xn(t,nh),t.rojo=.25):(fs(t.x,t.y,2.25,"Bloqueas","#cfd6dc"),sn(t.x,t.y,1.1,5,W.CHISPA,[Tr,ai],{v:2,w:.09,d:.3})),bt[t.i].v<=0&&Zb(n),bn()}function Zb(n){let e=te.yo;Dt=!0,Ue=null,e.buf={},us(!1),e.cae=.001,e.an=null;for(let r of Sn)r.sac=0;let t=X0(e.i),i=Math.floor(dt("oro")*t.oro);i&&Ei("oro",i),te.quieto(),ze("mq").textContent="Te venci\xF3: "+n.D.n;let s=[];t.exp&&s.push(t.exp+" de experiencia"+(t.niv?" (bajaste "+t.niv+(t.niv>1?" niveles":" nivel")+")":"")),i&&s.push(i+" de oro"),ze("mp").textContent=(s.length?"Perdiste "+s.join(" y ")+".":"No perdiste nada.")+(t.ben?" "+(t.ben>1?"Tus "+t.ben+" bendiciones te protegieron y se gastaron.":"Tu bendici\xF3n te protegi\xF3 y se gast\xF3."):" El oro del banco est\xE1 a salvo.");for(let r=0;r<6;r++)Q({tipo:W.HUMO,c:[.3,.3,.36],x:e.x+(Math.random()-.5),y:e.y+(Math.random()-.5)*.5,z:.2,vx:0,vy:0,vz:.4,w:.4,w1:.9,d:.9,e:.35});setTimeout(()=>{Dt&&(ze("caido").hidden=!1,ze("mb").focus({preventScroll:!0}))},900)}function Ig(){if(!Dt)return;Dt=!1;let n=te.yo;n.cae=0,n.x=20.9,n.y=-17.55;for(let[e,t]of[[0,0],[-.85,0],[.85,0],[0,-.9],[-.85,-.9],[.85,-.9],[0,-1.8]]){let i=20.9+e,s=-17.55+t;if(!te.choca(i,s,{x:i,y:s})&&![...te.PJ,...te.NPCS].some(r=>r!==n&&r.g&&je(r.x-i,r.y-s)<.7)){n.x=i,n.y=s;break}}n.a=-1.57,ze("caido").hidden=!0,wr[n.i]={},Q({tipo:W.COLUMNA,c:kt,sigue:n,x:n.x,y:n.y,z:3.3,w:1.6,h:4.4,d:1.6}),Q({tipo:W.ANILLO,c:kt,x:n.x,y:n.y,z:.1,w:.5,h:.4,w1:4,h1:3,d:1}),Pn(),bn(),te.salta()}var Rr=()=>Dt,Yd=()=>{Ue=null;for(let n of Sn)n.sac=0;Pi.length=0},Xt=54,Ar=68,dg={},Na=null,hs=new Int16Array(Xt*Ar),Nd=-1,pg=0,Ql=(n,e)=>Math.floor((n-Zo)*2)+Xt*Math.floor((ka-e)*2);function Pg(n){let e=vg(n.x)||1;if(e!==pg&&(pg=e,Zo=th[e],Na=dg[e],Nd=Bd=-1),!Na){Na=dg[e]=new Uint8Array(Xt*Ar);for(let s=0;s<Ar;s++)for(let r=0;r<Xt;r++)Na[r+s*Xt]=te.pared(Zo+r/2+.25,ka-s/2-.25)?0:1}let t=Ql(n.x,n.y);if(t===Nd)return;Nd=t,hs.fill(999);let i=[t];hs[t]=0;for(let s=0;s<i.length;s++){let r=i[s],a=r%Xt,o=r/Xt|0;for(let[c,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=a+c,u=o+l,f=h+u*Xt;h>=0&&u>=0&&h<Xt&&u<Ar&&Na[f]&&hs[f]===999&&(hs[f]=hs[r]+1,i.push(f))}}}var Hs=new Int16Array(Xt*Ar),Bd=-1;function Jb(n,e){Pg(n);let t=Ql(e.x,e.y);if(t!==Bd){Bd=t,Hs.fill(999);let c=[t];Hs[t]=0;for(let l=0;l<c.length;l++){let h=c[l],u=h%Xt,f=h/Xt|0;for(let[d,m]of[[1,0],[-1,0],[0,1],[0,-1]]){let x=u+d,g=f+m,p=x+g*Xt;x>=0&&g>=0&&x<Xt&&g<Ar&&Na[p]&&Hs[p]===999&&(Hs[p]=Hs[h]+1,c.push(p))}}}let i=Ql(n.x,n.y),s=i%Xt,r=i/Xt|0,a=Hs[i]||999,o=null;for(let[c,l]of[[1,0],[-1,0],[0,1],[0,-1]]){let h=s+c+(r+l)*Xt;Hs[h]<a&&(a=Hs[h],o={x:Zo+(s+c)/2+.25,y:ka-(r+l)/2-.25})}return o||e}function Kb(n,e){if(Di(n,e,.2)||je(n.x-e.x,n.y-e.y)<1.2)return e;Pg(e);let t=Ql(n.x,n.y),i=t%Xt,s=t/Xt|0,r=hs[t]===0?999:hs[t],a=null;for(let[o,c]of[[1,0],[-1,0],[0,1],[0,-1]]){let l=i+o,h=s+c,u=l+h*Xt;l>=0&&h>=0&&l<Xt&&h<Ar&&hs[u]<r&&(r=hs[u],a={x:Zo+l/2+.25,y:ka-h/2-.25})}return a||e}function Qb(n,e,t){let i=je(n.x-t.x,n.y-t.y);if(i>26&&n.vivo){n.g.visible=!1,(n.sac>0||n.x!==n.x0)&&(n.sac=0,n.x=n.x0,n.y=n.y0,n.a=n.a0,n.v=n.D.vida,n.an=null);return}n.go=Math.max(0,n.go-e*2.6),n.fr=Math.max(0,n.fr-e),n.cd-=e,n.ani+=e;let[s,r]=te.pant(n.x,n.y,1),a=te.cc(),o=Math.abs(s-a.x)<te.cam.right+1.6&&Math.abs(r-a.y)<te.cam.top+2.4,c=n.m;if(!n.vivo){n.ti+=e;let x=Math.min(1,n.ti/.6),g=n.ti>2?Math.max(.001,1-(n.ti-2)*1.4):1;if(n.g.visible=o&&n.ti<2.7,n.g.visible&&(Ko(n),c.rotation.set(Math.PI/2,0,1.5*x*x),c.scale.setScalar(n.D.esc*g),n.g.position.z=.05+.14*x),n.ti>n.D.vuelve&&je(n.x0-t.x,n.y0-t.y)>5&&(n.vivo=!0,n.v=n.D.vida,n.x=n.x0,n.y=n.y0,n.a=n.a0,n.sac=0,n.fr=0,c.scale.setScalar(n.D.esc),c.rotation.set(Math.PI/2,0,0),o))for(let p=0;p<6;p++)Q({tipo:W.HUMO,c:[.3,.34,.42],x:n.x+(Math.random()-.5)*.7,y:n.y,z:.2+Math.random(),vx:0,vy:0,vz:.7,w:.4,w1:.9,d:.7});return}let l=je(n.x0-n.x,n.y0-n.y),h=i<n.D.ojo&&!Dt&&Di(n,t);h&&!(n.sac>0)&&(n.sac=6,Ag(n),fs(n.x,n.y,n.D.alto+.2,"!","#ffd05a",1),n.cd=Math.max(n.cd,.5)),n.sac>0&&(n.sac=h?Math.max(n.sac,6):n.sac-e,(l>17||Dt)&&(n.sac=0));let u=null,f=n.D.vel*(n.fr>0?.45:1)*e,d=n.an&&n.an.A!==nh;if(n.sac>0&&n.st>0)n.cd=Math.max(n.cd,.4);else if(n.sac>0){let x=n.D.golpe;x&&(n.gp=(n.gp??x.cada)-e);let g=n.D.lluvia;if(g&&(n.ll=(n.ll??3.5)-e),!d){if(g&&n.ll<=0&&i<9)tS(n,g);else if(x&&n.gp<=0&&i<x.rad+.6)nS(n,x);else if(i>n.D.alc*.92||!Di(n,t))u=Kb(n,t);else if(Gs(n,t,Math.min(1,e*8)),n.cd<=0){n.cd=n.D.cad*(n.fr>0?1.5:1)*(n.D.lluvia&&n.v<n.D.vida*.35?.72:1);let p=pn[n.pose];if(xn(n,p),n.D.tiro)eS(n,t);else{let w=p.d*(n.D.jefe?.55:.46);rn(w,()=>{if(!n.vivo||Dt)return;let S=je(t.x-n.x,t.y-n.y),y=Math.atan2(t.y-n.y,t.x-n.x);if(n.k==="rata")for(let U of[-.35,.35])Cr(n,y+U,[1,.75,.6],.85);else Cr(n,y,n.D.col||[1,.92,.8],n.D.jefe?2.3:1.35);S<n.D.alc+.4&&Va(n)})}}}}else n.v<n.D.vida&&(n.v=Math.min(n.D.vida,n.v+n.D.vida*.12*e)),l>.2?o?u={x:n.x0,y:n.y0}:(n.x=n.x0,n.y=n.y0,n.a=n.a0):Gs(n,{x:n.x+Math.cos(n.a0+Math.sin(n.ani*.4)*.6),y:n.y+Math.sin(n.a0+Math.sin(n.ani*.4)*.6)},Math.min(1,e*2));(n.st>0||n.ra>0)&&(u=null);let m=0;if(u&&!d){let x=je(u.x-n.x,u.y-n.y)||1,g=(u.x-n.x)/x*Math.min(x,f),p=(u.y-n.y)/x*Math.min(x,f),w=(S,y)=>!te.choca(S,y,n);if(w(n.x+g,n.y+p))n.x+=g,n.y+=p,m=1;else if(Math.abs(g)>f*.25&&w(n.x+Math.sign(g)*f,n.y))n.x+=Math.sign(g)*f,m=1;else if(Math.abs(p)>f*.25&&w(n.x,n.y+Math.sign(p)*f))n.y+=Math.sign(p)*f,m=1;else{let S=n.lado=n.lado||(Math.random()<.5?1:-1);w(n.x-p*S,n.y+g*S)?(n.x-=p*S,n.y+=g*S,m=1):n.lado=-S}Gs(n,u,Math.min(1,e*9))}if(n.g.visible=o,!o){n.an&&(n.an.t+=e,n.an.t>n.an.A.d&&(n.an=null));return}n.w+=((m?1:0)-n.w)*Math.min(1,e*9),n.ac.walk.setEffectiveWeight(n.w<.004?0:n.w),n.ac.idle.setEffectiveWeight(1-n.w),n.ac.walk.timeScale=n.D.anda*(n.fr>0?.45:1),Ko(n),n.mix.update(e*(n.fr>0&&!m?.5:1)),n.g.position.set(n.x,n.y,.05+(n.D.z||0)),n.g.rotation.z=n.a,ih(n,e,n.sac>0),n.fr>0&&_i%9===0&&Q({tipo:W.COPO,c:[.75,.92,1],x:n.x+(Math.random()-.5)*.6,y:n.y,z:.5+Math.random(),vx:0,vy:0,vz:-.3,w:.2,d:.6}),(n.D.jefe||n.D.arde)&&_i%(n.D.jefe?6:14)===n.id%6&&Q({tipo:W.CHISPA,c:n.D.col,x:n.x+(Math.random()-.5)*.9,y:n.y+(Math.random()-.5)*.5,z:.3+Math.random()*1.6,vx:0,vy:0,vz:.7,w:.09,w1:.02,d:.8})}function eS(n,e){rn(.34,()=>{if(!n.vivo||Dt||n.st>0)return;let t={x:n.x+Math.cos(n.a)*.55,y:n.y+Math.sin(n.a)*.55,z:1.55};Q({tipo:W.DESTELLO,c:n.D.col,x:t.x,y:t.y,z:t.z,w:.4,w1:.9,d:.16}),Sr(t,e,W.FUEGO,dn,{w:.62,h:.62,v:7.5,cola:dn,luz:1},()=>{Dt||je(e.x-t.x,e.y-t.y)>13||(Q({tipo:W.DESTELLO,c:n.D.col,x:e.x,y:e.y,z:1.1,w:.5,w1:1.3,d:.22}),Er(e.x,e.y,1,1.1,.4,.25),Va(n,n.D.tiro))})})}function tS(n,e){n.ll=e.cada*(n.v<n.D.vida*.35?.65:1),n.cd=Math.max(n.cd,1.2),xn(n,Jo.rapido);let t=te.yo,i=[[t.x,t.y]];for(let s=0;s<4;s++){let r=Math.random()*6.28,a=1.5+Math.random()*1.7;i.push([t.x+Math.cos(r)*a,t.y+Math.sin(r)*a])}i.forEach(([s,r],a)=>{if(te.pared(s,r))return;let o=.25+a*.16;Q({tipo:W.ANILLO,c:[1,.16,.08],x:s,y:r,z:.06,w:e.rad*2,h:e.rad*1.5,w1:e.rad*2,h1:e.rad*1.5,d:o+1,avi:1}),Q({tipo:W.FUEGO,c:dn,x:s+1.6,y:r,z:6,vx:-1.6/.5,vy:0,vz:-5.7/.5,w:1.15,r:-1.85,d:.5,e:o+.5}),rn(o+1,()=>{a<2&&(oi=.14),Er(s,r,.5,1.5,.5,.4),Q({tipo:W.ANILLO,c:dn,x:s,y:r,z:.15,w:.4,h:.3,w1:e.rad*2.4,h1:e.rad*1.8,d:.35});for(let c=0;c<7;c++){let l=c/7*6.28;Q({tipo:W.FUEGO,c:dn,x:s+Math.cos(l)*e.rad*.5,y:r+Math.sin(l)*e.rad*.4,z:.3,vx:Math.cos(l)*.9,vy:Math.sin(l)*.7,vz:1.4,g:1,w:.6,w1:.2,r:-1.57,d:.45})}n.vivo&&!Dt&&je(t.x-s,t.y-r)<e.rad+.1&&Va(n,[e.min,e.max])})})}function nS(n,e){let t=n.x,i=n.y;n.gp=e.cada,n.cd=2.2,xn(n,Jo),Q({tipo:W.ANILLO,c:[1,.16,.08],x:t,y:i,z:.06,w:e.rad*2,h:e.rad*1.5,w1:e.rad*2,h1:e.rad*1.5,d:1.5,avi:1}),Q({tipo:W.ANILLO,c:[1,.3,.1],x:t,y:i,z:.06,w:.4,h:.3,w1:e.rad*2,h1:e.rad*1.5,d:1.1}),rn(1.1,()=>{if(!n.vivo)return;let s=te.yo;oi=.3;for(let r=0;r<2;r++)Q({tipo:W.ANILLO,c:n.D.col,x:t,y:i,z:.1,w:.8,h:.6,w1:e.rad*2.3,h1:e.rad*1.75,d:.5,e:r*.08});for(let r=0;r<14;r++){let a=r/14*6.28,o=(.35+.6*(r%3)/2)*e.rad;Q({tipo:W.HUMO,c:[.34,.36,.42],x:t+Math.cos(a)*o,y:i+Math.sin(a)*o*.85,z:.15,vx:Math.cos(a)*.8,vy:Math.sin(a)*.6,vz:.8,w:.35,w1:.9,d:.6}),Q({tipo:n.D.piso===2?W.FUEGO:W.HIELO,c:n.D.col,x:t+Math.cos(a+.2)*o,y:i+Math.sin(a+.2)*o*.85,z:.3,w:.7,h:n.D.piso===2?.7:.24,r:n.D.piso===2?-1.57:1.57+(Math.random()-.5)*.5,d:.45})}!Dt&&je(s.x-t,s.y-i)<e.rad&&Va(n,[e.min,e.max])})}var Gs=(n,e,t)=>{let i=Math.atan2(e.y-n.y,e.x-n.x),s=((i-n.a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return n.a+=s*t,Math.abs(s)},Lg=-99;function $d(n){let e=te.yo;if(n)return Lg=_i,jo=!1,null;if(!Ue||!jo||Dt||nn.abierta)return null;let t=je(Ue.x-e.x,Ue.y-e.y),i=Lt[e.i].alc*(Lt[e.i].alc>2?.9:.86),s=Di(e,Ue);if(t<=i&&s)return null;if(!s&&e.x>60){let r=Jb(e,Ue),a=je(r.x-e.x,r.y-e.y)||1;return[(r.x-e.x)/a,(r.y-e.y)/a]}return[(Ue.x-e.x)/t,(Ue.y-e.y)/t]}var Zl=0,mg=0;function jd(){us(!1),ze("hab").hidden=!0,Ue=null,jo=!1,Zl=.4,Ba=0;for(let n of Sn)n.sac=0;Qo(),bn()}function Zd(n){let e=te.yo,t=e.i,i=bt[t];_i++,Zl-=n,Ba-=n,Mr-=n,oi=Math.max(0,oi-n);for(let s of wr)for(let r in s)(s[r]-=n)<=0&&delete s[r];for(let s of te.PJ){let r=s.buf;if(!r)continue;let a=r.brota>0;for(let o in r)(r[o]-=n)<=0&&delete r[o];J0(s,r,n,_i),a&&(s.brT=(s.brT||0)+n)>=1&&(s.brT=0,Eg(s,Math.max(1,Math.round(In(bt[s.i],s.i)*.045))))}for(let s=Pi.length-1;s>=0;s--){let r=Pi[s];r.p?r.p(n)&&Pi.splice(Pi.indexOf(r),1):(r.t-=n)<=0&&(Pi.splice(Pi.indexOf(r),1),r.f())}Dd=Ue&&!Ue.D.fijo||Sn.some(s=>s.vivo&&s.sac>0)?0:Dd+n,te.PJ.forEach((s,r)=>{let a=bt[r],o=r!==t||Fa(e)?5:Dd>4?3.5:1;Dt&&r===t||(a.v=Math.min(In(a,r),a.v+Lt[r].rv*o*n),a.m=Math.min(vi(a,r),a.m+Lt[r].rm*o*n))}),Ue&&(!Ue.vivo||je(Ue.x-e.x,Ue.y-e.y)>11||Fa(e))&&(Ue=null),Ue&&!Dt&&je(Ue.x-e.x,Ue.y-e.y)<=Lt[t].alc+(Ue.D.fijo?.1:0)&&Di(e,Ue)&&(e.anda||Gs(e,Ue,Math.min(1,n*12)),Zl<=0&&(!e.an||e.an.A===nh)&&(Zl=2,Bb(Ue)));for(let s of Sn){if(!s.lis)continue;if(!s.D.fijo&&s.vivo&&s.g&&Wb(s,n),!s.vivo&&s.D.glb,s.D.glb){Qb(s,n,e);continue}s.go=Math.max(0,s.go-n*2.6),s.fr=Math.max(0,s.fr-n),s.cd-=n,s.ani+=n;let[r,a]=te.pant(s.x,s.y,1),o=te.cc(),c=Math.abs(r-o.x)<te.cam.right+1.5&&Math.abs(a-o.y)<te.cam.top+2;if(!s.vivo){s.ti+=n;let f=Math.min(1,s.ti/.55);if(s.m.rotation.set(0,-1.45*f*f,0),s.m.scale.setScalar(1.06*(s.ti>1.2?Math.max(.001,1-(s.ti-1.2)*2.2):1)),s.g.visible=c&&s.ti<1.7,s.ti>s.D.vuelve&&je(s.x0-e.x,s.y0-e.y)>1&&(s.vivo=!0,s.v=s.D.vida,s.x=s.x0,s.y=s.y0,s.a=s.a0,s.sac=0,s.go=0,s.fr=0,s.m.scale.setScalar(1.06),s.m.rotation.set(0,0,0),c))for(let d=0;d<6;d++)Q({tipo:W.HUMO,c:[.42,.3,.5],x:s.x+(Math.random()-.5)*.7,y:s.y,z:.2+Math.random(),vx:0,vy:0,vz:.7,w:.4,w1:.9,d:.7});continue}s.g.visible=c;let l=0,h=Math.sin(s.ani*24)*s.go,u=s.go>0?Math.atan2(s.gy||0,s.gx||1)-s.a:0;if(s.D.fijo){let f=s.go*s.go;s.m.rotation.set(-Math.sin(u)*(.34*f*Math.cos(s.ani*17)),Math.cos(u)*(.34*f*Math.cos(s.ani*17)),0)}else{let f=je(e.x-s.x,e.y-s.y),d=je(s.x0-s.x,s.y0-s.y);s.sac>0&&(s.sac-=n,(d>10||Fa(e)||Dt)&&(s.sac=0));let m=null;if(s.sac>0?(Gs(s,e,Math.min(1,n*8)),f>s.D.alc*.92?m=e:s.cd<=0&&!(s.lu>0)&&(s.cd=s.D.cad*(s.fr>0?1.5:1),s.lu=.5,s.pg=0)):d>.15?(m={x:s.x0,y:s.y0},Gs(s,m,Math.min(1,n*8)),s.v<s.D.vida&&(s.v=Math.min(s.D.vida,s.v+n*12))):(s.v=Math.min(s.D.vida,s.v+n*12),Gs(s,{x:s.x+Math.cos(s.a0+Math.sin(s.ani*.5)*.7),y:s.y+Math.sin(s.a0+Math.sin(s.ani*.5)*.7)},Math.min(1,n*3))),s.st>0&&(m=null,s.lu=0,s.cd=Math.max(s.cd,.4)),s.ra>0&&(m=null),s.lu>0&&(s.lu-=n,!s.pg&&s.lu<.27&&(s.pg=1,f<s.D.alc+.35))){let p=Math.atan2(e.y-s.y,e.x-s.x);Cr(s,p,[1,.55,.25],1.2),Va(s)}if(m&&!(s.lu>0)){let p=je(m.x-s.x,m.y-s.y),w=s.D.vel*(s.fr>0?.45:1)*n,S=(m.x-s.x)/p*Math.min(p,w),y=(m.y-s.y)/p*Math.min(p,w);l=1;let U=(I,L)=>!te.choca(I,L,s);U(s.x+S,s.y+y)?(s.x+=S,s.y+=y):Math.abs(S)>1e-4&&U(s.x+Math.sign(S)*w,s.y)?s.x+=Math.sign(S)*w:U(s.x,s.y+Math.sign(y||1)*w)?s.y+=Math.sign(y||1)*w:s.sac<=0&&(s.x+=S,s.y+=y)}s.pa=(s.pa||0)+((l?1:0)-s.pa)*Math.min(1,n*9);let x=Math.abs(Math.sin(s.ani*6.5))*s.pa*.26,g=s.lu>0?Math.sin((1-s.lu/.5)*Math.PI*2-0)*-.38:0;s.m.position.z=x,s.m.rotation.set(Math.sin(s.ani*1.7)*.05+Math.sin(s.ani*6.5)*.1*s.pa+h*.12,g+.1*s.pa-Math.cos(u)*-.3*s.go*s.go,0),c&&s.fr>0&&_i%9===0&&Q({tipo:W.COPO,c:[.75,.92,1],x:s.x+(Math.random()-.5)*.6,y:s.y,z:.5+Math.random(),vx:0,vy:0,vz:-.3,w:.2,d:.6})}s.g.position.set(s.x,s.y,.05),s.g.rotation.z=s.a}Ob(n),e.cae&&(e.cae=Math.min(1,e.cae+n*1.7));for(let s of te.PJ){let r=s.cae?1-Math.pow(1-s.cae,2)*1:0;s.g.children[0].rotation.set(Math.PI/2,0,0),r&&s.g.children[0].rotation.set(Math.PI/2,0,1.5*r),s.g.position.z=.05+(r?.16*r:0),s.g.rotation.z=s.a+(s.vu||0)}for(let s of te.PJ){if(s.i<2||!s.arma||!s.g.visible||je(s.x-e.x,s.y-e.y)>12||s.cae)continue;let r=br(s),a=.9+.1*Math.sin(_i*.2);vr({tipo:s.i===2?W.FUEGO:W.DESTELLO,c:ai,x:r.x,y:r.y,z:r.z+(s.i===2?.07:0),w:(s.i===2?.44:.34)*a,r:s.i===2?-1.57:0,u:s.i===2?0:.35})}if(Ue){let s=Ue.D.alto*.5,r=1+.04*Math.sin(_i*.15);vr({tipo:W.MARCO,c:Mb,x:Ue.x,y:Ue.y,z:s+.02,w:(1.02+Ue.D.r*1.05)*r,h:(.35+Ue.D.alto*.66)*r})}for(let s=yr.length-1;s>=0;s--)yr[s].t+=n,yr[s].t>yr[s].d&&yr.splice(s,1);te.luces(yr),$0(n,performance.now()/1e3),Fd>0&&(Fd-=n)<=0&&(ze("aviso").hidden=!0),(cg+=n)>5&&(cg=0,Pn()),(mg+=n)>.12&&(mg=0,bn())}var iS="#0b0d12",ri=n=>`<svg viewBox="0 0 40 40" aria-hidden="true"><g stroke="${iS}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round">${n}</g></svg>`,sS='<path d="M31 5h4v4L18 26l-4-4z" fill="#c6d2da"/><path d="M10 20l10 10" stroke-width="7"/><path d="M10 20l10 10" stroke="#d09a3c" stroke-width="3"/><path d="M13 27l-7 7" stroke-width="7"/><path d="M13 27l-7 7" stroke="#8a5227" stroke-width="3"/>',Ws={atacar:ri('<circle cx="20" cy="20" r="13" fill="none" stroke-width="7"/><circle cx="20" cy="20" r="13" fill="none" stroke="#e5432f" stroke-width="3.500"/><path d="M20 3v11M20 26v11M3 20h11M26 20h11" stroke-width="7"/><path d="M20 3v11M20 26v11M3 20h11M26 20h11" stroke="#e5432f" stroke-width="3.500"/>'),golpe:ri('<path d="M4 30C6 14 18 6 34 6 24 12 16 20 12 34z" fill="#ff8a2a"/><path d="M9 30C12 19 20 12 29 9 21 15 16 22 13 31z" fill="#ffe08a" stroke="none"/><path d="M30 20l3 5 6 1-5 4 1 6-5-3-5 3 1-6-5-4 6-1z" fill="#ffd05a"/>'),giro:ri('<path d="M20 4a16 16 0 0 1 15 11l-7 2a9 9 0 0 0-8-6z" fill="#dfeaf2"/><path d="M36 21a16 16 0 0 1-18 15l1-7a9 9 0 0 0 9-8z" fill="#9fc4e6"/><path d="M12 34A16 16 0 0 1 9 9l5 5a9 9 0 0 0 2 14z" fill="#dfeaf2"/><circle cx="20" cy="20" r="4" fill="#d09a3c"/>'),santo:ri('<path d="M6 34L26 14" stroke-width="8"/><path d="M6 34L26 14" stroke="#ffcf5a" stroke-width="4"/><path d="M36 4l-4 15-11-11z" fill="#fff1b8"/><path d="M8 10l4 4M30 32l-4-4M6 20h5M20 34v-5" stroke="#ffcf5a" stroke-width="2.600"/>'),lluvia:ri([[10,4],[20,8],[30,3]].map(([n,e])=>`<path d="M${n} ${e}v16" stroke-width="6"/><path d="M${n} ${e}v16" stroke="#b27a3e" stroke-width="2.600"/><path d="M${n-5} ${e+16}h10l-5 9z" fill="#dfe7ec"/>`).join("")),llama:ri('<path d="M21 3c2 8 12 11 12 22a13 12 0 0 1-26 0c0-7 5-9 6-15 4 2 5 5 5 8 3-4 4-9 3-15z" fill="#f0601c"/><path d="M20 19c1 5 6 6 6 11a6 6 0 0 1-12 0c0-5 5-6 6-11z" fill="#ffd45e" stroke="none"/>'),estallido:ri('<path d="M20 2l4 9 9-5-3 10 8 4-9 4 4 10-10-4-4 9-4-9-9 4 4-10-9-3 8-5-4-9 10 3z" fill="#e8481a"/><circle cx="20" cy="20" r="8" fill="#ffc64a" stroke="none"/><circle cx="20" cy="20" r="4" fill="#fff6cf" stroke="none"/>'),hielo:ri('<path d="M35 4L22 27l-9-7z" fill="#a9e6ff"/><path d="M35 4L17 23" stroke="#f2fcff" stroke-width="2"/><path d="M13 20l9 7-6 8-11-1z" fill="#5cb4e8"/>'),ventisca:ri('<path d="M20 3v34M5 11l30 18M35 11L5 29" stroke-width="7"/><path d="M20 3v34M5 11l30 18M35 11L5 29" stroke="#bfeaff" stroke-width="3.200"/><circle cx="20" cy="20" r="5" fill="#f2fcff"/>'),cura:ri('<path d="M14 4h12v10h10v12H26v10H14V26H4V14h10z" fill="#43c65a"/><path d="M17 8h5v9h10" fill="none" stroke="#b9ffc0" stroke-width="2.200"/>'),espada:ri(sS)};Object.assign(Ws,K0(ri));var Jd=[];function Qo(){let n=te.yo.i;for(let e=0;e<Os;e++){let t=Jd[e],i=Go(n,e);t.querySelector("span").innerHTML=i?Ws[i.id]:"",t.classList.toggle("vacio",!i);let s=i?i.n+" \xB7 "+i.mana+" de man\xE1":"Hueco libre: elige un hechizo";t.setAttribute("aria-label",s),t.title=s}eh=""}var Ua=0,rS=(n,e,t)=>{let i=n.f&&n.f(e,t);return`${n.mana} de man\xE1 \xB7 espera ${String(n.cd).replace(".",",")} s \xB7 `+(n.x?n.x+" ("+n.s+" s)":`${n.t==="cura"?"cura":"da\xF1o"} ${Math.round(i[0])}\u2013${Math.round(i[1])}${n.t==="cura"?n.rad?" a ti y a tus aliados cercanos":"":n.t==="varios"?", 3 disparos":n.t==="cadena"?", salta a 3 enemigos":n.t==="cono"?" al frente":n.t==="linea"?" en l\xEDnea recta":n.rad?" en \xE1rea":""}${n.dot?", "+{sangra:"y sangra",quema:"y quema",envenena:"y envenena"}[n.dot[2]]+" "+n.dot[0]+" s":""}${n.frena?", frena":""}${n.aturde?", aturde":""}${n.raiz?", no los deja moverse "+n.raiz+" s":""}`)};function us(n,e){n&&(Dt||nn.abierta||Dn.abierta)||(n&&e!==void 0&&(Ua=e),ze("lib").hidden=!n,n&&(ze("hab").hidden=!0,kd()))}function kd(){let n=te.yo.i,e=bt[n],t=os(n);ze("libt").textContent="Hechizos del "+t.n,ze("libh").innerHTML="";for(let s=0;s<Os;s++){let r=Go(n,s),a=document.createElement("button");a.innerHTML=(r?Ws[r.id]:"")+`<b>${s+1}</b>`,a.setAttribute("aria-pressed",s===Ua),a.setAttribute("aria-label","Hueco "+(s+1)+(r?": "+r.n:", libre")),a.onclick=()=>{Ua=s,kd()},ze("libh").append(a)}let i=ze("libl").scrollTop;ze("libl").innerHTML="";for(let s of gr[n]){let r=e.n<s.niv,a=e.barra.indexOf(s.id),o=document.createElement("button");o.className=r?"no":a>=0?"si":"",o.innerHTML=`${Ws[s.id]}<span><b>${s.n}</b><small>${rS(s,e,t)}</small></span><em>${r?"Nivel "+s.niv:a>=0?"Hueco "+(a+1):"Poner"}</em>`,o.disabled=r,o.onclick=()=>{H0(n,Ua,s.id);let c=e.barra.indexOf(null);c>=0&&e.barra[Ua]&&(Ua=c),Qo(),kd(),bn()},ze("libl").append(o)}ze("libl").scrollTop=i}var eh="";function bn(){let n=te.yo.i,e=bt[n],t=Lt[n],i=In(e,n),s=vi(e,n),r=xr(e.n),a=xr(e.n+1),o=Dt?0:Math.ceil(e.v),c=Math.floor(e.m),l=[n,e.n,o,c,i,s,e.exp,dt("vida")+dt("vidaG"),dt("mana")+dt("manaG"),dt("oro"),e.ben,...e.barra,...e.barra.map(h=>Math.ceil((wr[n][h]||0)*8)),...Object.values(te.yo.buf||{}).map(Math.ceil),Ba>0,Mr>0,!!Ue].join();if(l!==eh){eh=l,ze("hniv").textContent=e.n,ze("hvb").style.transform=`scaleX(${Math.max(0,o/i)})`,ze("hvt").textContent=o+" / "+i,ze("hmb").style.transform=`scaleX(${c/s})`,ze("hmt").textContent=c+" / "+s,ze("heb").style.transform=`scaleX(${Math.min(1,(e.exp-r)/(a-r))})`,ze("hud").classList.toggle("poca",!Dt&&o/i<.3);for(let h=0;h<Os;h++){let u=Jd[h],f=Go(n,h);if(!f){u.style.setProperty("--c",0),u.classList.remove("sin"),u.lastChild.textContent="";continue}let d=e.n<f.niv,m=wr[n][f.id]||0;u.style.setProperty("--c",m/f.cd),u.classList.toggle("sin",d||c<f.mana),u.lastChild.textContent=d?"Nv "+f.niv:m>.95?Math.ceil(m)+"s":f.mana}{let h=te.yo.buf||{},u=Object.keys(h).filter(f=>h[f]>0);ze("bufos").innerHTML=u.map(f=>`<i title="${f}">${Ws[Hb[f]]}<b>${Math.ceil(h[f])}</b></i>`).join("")}for(let h of["vida","mana"]){let u=ze("p"+h),f=dt(h)+dt(h+"G");u.lastChild.textContent=f,u.classList.toggle("sin",!f),u.style.setProperty("--c",Mr>0?Mr/1.2:0)}ze("patk").setAttribute("aria-pressed",!!Ue),ze("hab").hidden||Dg()}}function Dg(){let n=te.yo.i,e=bt[n],t=Lt[n],i=xr(e.n),s=xr(e.n+1),r=(o,c,l,h)=>`<li><span>${o}</span><b>${c}</b><i><u style="transform:scaleX(${l})"></u></i><em>${h}</em></li>`,a=(o,c)=>{let l=Math.min(1,e[o][1]/Ol(o,e[o][0],t));return r(c,e[o][0],l,Math.floor(l*100)+"%")};ze("habt").textContent=t.n,ze("habl").innerHTML=r("Nivel",e.n,Math.min(1,(e.exp-i)/(s-i)),"faltan "+Math.max(0,s-e.exp)+" exp")+(t.vara?"":a("arma",t.arma))+(t.esc?a("escudo","Escudo"):"")+a("magia","Nivel de magia"),ql()}function ec(){let n=innerWidth,e=innerHeight,t=te.cc(),i=(r,a,o)=>{let[c,l]=te.pant(r,a,o);return[((c-t.x)/te.cam.right*.5+.5)*n,(.5-(l-t.y)/te.cam.top*.5)*e]},s=ec.dt||.016;for(let r of Sn){let a=r.vivo&&r.lis&&r.g.visible&&!nn.abierta&&je(te.yo.x-r.x,te.yo.y-r.y)<9&&(!r.D.fijo||r===Ue||je(te.yo.x-r.x,te.yo.y-r.y)<1.7);if(r.et.hidden===a&&(r.et.hidden=!a),!a)continue;let[o,c]=i(r.x,r.y,r.D.alto+.28);r.et.style.transform=`translate(-50%,-100%) translate(${o}px,${c}px)`;let l=r.D.fijo?1:r.v/r.D.vida;if(l!==r.q){r.q=l;let h=r.et.lastChild.firstChild;h.style.transform=`scaleX(${l})`;let u=l>.6?"#4ec24a":l>.3?"#e6b32e":"#e0402e";h.style.background=u,r.et.lastChild.hidden=!!r.D.fijo}}for(let r of $o){if(!r.on)continue;if(r.t+=s,r.t>1.05){r.on=0,r.el.hidden=!0;continue}let[a,o]=i(r.x,r.y,r.z),c=r.t<.12?.6+r.t/.12*.65:r.t<.22?1.25-(r.t-.12)*2.5:1;r.el.style.transform=`translate(-50%,-100%) translate(${a}px,${o-46*(1-Math.pow(1-Math.min(1,r.t/1.05),2.2))}px) scale(${c})`,r.el.style.opacity=r.t>.75?(1.05-r.t)/.3:1}}function Kd(n){te=n,te.chS.add(qo),Lb(),te.PJ.forEach(Mg);let e=ze("barra"),t=(o,c,l,h)=>{let u=document.createElement("button");return u.id=o,u.innerHTML="<span>"+c+"</span><b></b>",h&&(u.setAttribute("aria-label",h),u.title=h),u.onclick=()=>{l(),u.blur()},e.append(u),u},i=o=>n.OBJ[o].i;t("pvida",i("vida"),()=>Da("vida"),"Beber poci\xF3n de vida"),t("pmana",i("mana"),()=>Da("mana"),"Beber poci\xF3n de man\xE1");let s=t("patk",Ws.atacar,()=>{let o=bg(8,Ue);if(!o)return an("No hay ning\xFAn enemigo cerca.");Ue&&(o===Ue||Li().filter(c=>je(c.x-te.yo.x,c.y-te.yo.y)<8).length<2)?za(null):za(o)},"Atacar al m\xE1s cercano");s.lastChild.remove(),t("plib",Ws.libro,()=>us(ze("lib").hidden),"Libro de hechizos").lastChild.remove();for(let o=0;o<Os;o++)Jd.push(t("ph"+o,"",()=>zd(o)));Qo(),Ud=Z0({X:te,espera:rn,anima:xn,POS:pn,ALZAS:jl,GIRO:Jl,PISOTON:Jo,punta:br,lanza:Sr,impacto:_r,dana:Wn,tajo:Cr,brasa:Er,tiembla:o=>{oi=Math.max(oi,o)},en:Tg,lista:Li,cono:Yb,linea:$b,estado:Gb,giro:qb,pon_bufo:Rg}),ze("libx").onclick=()=>us(!1);let a=()=>{let o=te.yo;Q({tipo:W.COLUMNA,c:kt,sigue:o,x:o.x,y:o.y,z:3.1,w:1.5,h:4.2,d:1.2});for(let c=0;c<2;c++)Q({tipo:W.ANILLO,c:kt,sigue:o,x:o.x,y:o.y,z:.1,w:.5,h:.38,w1:3,h1:2.3,d:.7,e:c*.2})};ag({get yo(){return te.yo},ICO:Ws,rearma:Gd,hud:()=>{eh="",bn()},brilla:a,cura:()=>{a();for(let o=0;o<8;o++)Q({tipo:W.CRUZ,c:$l,x:te.yo.x+(Math.random()-.5),y:te.yo.y+(Math.random()-.5)*.6,z:.3+Math.random(),vx:0,vy:0,vz:1.2,w:.24,w1:.14,d:1})},bebe:Da}),ze("mb").onclick=Ig,ze("hud").onclick=()=>{us(!1),ze("hab").hidden=!ze("hab").hidden,ze("hmsg").textContent="Toca un objeto para ver qu\xE9 hace.",ze("hmsg").dataset.s="",ze("hab").hidden||Dg(),ze("hud").blur()},ze("habx").onclick=()=>{ze("hab").hidden=!0},addEventListener("keydown",o=>{if(o.repeat||o.ctrlKey||o.metaKey||o.altKey)return;let c={KeyZ:0,KeyX:1,KeyC:2,KeyR:3,KeyF:4,KeyG:5}[o.code];o.code==="KeyL"&&us(ze("lib").hidden),c!==void 0?zd(c):o.code==="KeyV"?Da("vida"):o.code==="KeyB"?Da("mana"):o.code==="KeyQ"?s.click():o.code==="Escape"&&(za(null),ze("hab").hidden=!0,us(!1))}),bn()}var aS=n=>vi(bt[n],n),oS=n=>In(bt[n],n),cS=()=>Oa,lS={viste:Ea,get cd(){return wr},limpia(){wr=[{},{},{},{}],Ba=0,Mr=0},HECH:gr,boton:Qo,heroes:bt,apunta:za,ENEM:Sn,PEND:Pi,pega:Va};var Ni=[{f:"banquero",n:"Aldric",o:"Banquero",x:27,y:7.5,a:-1.57,g:"agree",ruta:[[26.3,7.5],[27.7,7.5],[27,7.5]],alc:2.6,casa:2,serv:"banco",bt:"Abrir el banco",d:["Bienvenido al dep\xF3sito. Lo que guardes aqu\xED est\xE1 m\xE1s seguro que en tu mochila.","P\xE1rate en una casilla roja y abre tu casillero. Todos llevan a la misma b\xF3veda, la tuya.","Tambi\xE9n cuido tu oro. El que lleves encima se puede perder si caes; el del banco, nunca."]},{f:"herrero",n:"Borgan",o:"Herrero",x:1.35,y:1.25,a:-1.57,g:"chop",h:"agree",alc:2.6,serv:"herrero",bt:"Ver la herrer\xEDa",d:["\xA1Cuidado con las chispas! Este acero no se dobla solo.","Vendo acero, ballestas, bastones y armaduras. Cada cual lleva lo que su oficio y su nivel aguantan.","Tr\xE1eme oro y huesos viejos y mejorar\xE9 lo que llevas puesto. Para el \xFAltimo golpe de forja necesito el sello de un Guardi\xE1n."]},{f:"tabernero",n:"Tob\xEDas",o:"Tabernero",x:-7.75,y:-16.12,a:-1.57,g:"agree",alc:2.4,casa:1,d:["\xA1Pasa, pasa! Aqu\xED el fuego siempre est\xE1 encendido.","Dicen que de noche se oye cavar bajo el cementerio... y nadie est\xE1 cavando.","Cuando haya trabajo para alguien valiente, lo sabr\xE1s por m\xED."]},{f:"tendera",n:"Mirna",o:"Tendera",x:30.4,y:-16.6,a:-1.57,g:"greet_01",ruta:[[29.5,-16.6],[31.2,-16.6],[30.4,-16.6]],alc:2.6,casa:4,serv:"tienda",bt:"Comerciar",d:["Pociones frescas, de las que de verdad funcionan. No bajes a la cripta sin ellas.","Las rojas cierran heridas y las azules devuelven el man\xE1. No las confundas.","Y compro lo que traigas de la cripta: colas, huesos, hierro viejo... Todo le sirve a alguien."]},{f:"sacerdote",n:"Padre Osric",o:"Sacerdote",x:21.9,y:-15.62,a:-1.57,g:"bow",ruta:[[19.9,-15.62],[21.9,-15.62]],alc:2.1,casa:3,serv:"templo",bt:"Pedir ayuda",d:["Que la llama te guarde, viajero.","Si caes en batalla, despertar\xE1s aqu\xED, sobre el c\xEDrculo.","Puedo curarte, y tambi\xE9n bendecirte: cada bendici\xF3n hace que pierdas menos si caes."]},{f:"guardia",n:"Hakon",o:"Guardia",x:5.55,y:-38.75,a:-1.57,g:"look_around",alc:1.9,d:["Alto. Nadie cruza la puerta sur de noche.","All\xE1 afuera hay cosas que no le temen al fuego. Entrena antes de salir."]},{f:"guardia",n:"Sigrid",o:"Guardia",x:8.4,y:-38.75,a:-1.57,g:"look_around",ruta:[[8.35,-30.5],[8.35,-26.5],[8.4,-38.75]],alc:1.9,d:["Hago la ronda hasta la plaza. Todo tranquilo, por ahora.","\xBFViste la luz azul de la cripta? No estaba ah\xED la semana pasada."]}];Ni.forEach(n=>{n.gs=n.g,delete n.g});var qa=20,nc=18,vt=n=>document.getElementById(n),$a="?v=14",hS=new URLSearchParams(location.search),Yt=new el({canvas:vt("c"),antialias:!1,powerPreference:"high-performance"});Yt.autoClear=!1;Yt.outputColorSpace=fn;var uS=matchMedia("(pointer:coarse)").matches,ms=Math.min(devicePixelRatio||1,uS?1.6:1.5),ja=new or,ht=new Qi(-8,8,5,-5,1,80),dh=49*Math.PI/180,sc=Math.sin(dh),rc=Math.cos(dh),oh=103.2;ht.rotation.x=Math.PI/2-dh;var Ui=null,Ga=null;function hh(){let n=innerWidth,e=innerHeight;Yt.setPixelRatio(ms),Yt.setSize(n,e,!1);let t=Math.round(n*ms),i=Math.round(e*ms);Ui&&Ui.dispose();let s=ms<1.3?2:1.4;Ui=new Jn(Math.round(t*s),Math.round(i*s),{count:2,minFilter:Pt,magFilter:Pt,depthBuffer:!0}),Ui.depthTexture=new ma(Math.round(t*s),Math.round(i*s),Ji),Ui.textures[0].minFilter=Ui.textures[0].magFilter=jt;let r=n/e,a=r>1?Math.max(8,Math.min(10.46,18.6/r)):Math.min(13,7.6/r);ht.top=a/2,ht.bottom=-a/2,ht.right=a*r/2,ht.left=-ht.right,ht.updateProjectionMatrix(),Ga&&Ga.dispose(),Ga=new Jn(t,i,{count:2,minFilter:Pt,magFilter:Pt,depthBuffer:!1}),Ft.uniforms.tB.value=Ga.textures[0],Ft.uniforms.tZ.value=Ga.textures[1],Ft.uniforms.tC.value=Ui.textures[0],Ft.uniforms.tG.value=Ui.textures[1],Ft.uniforms.tD.value=Ui.depthTexture,Ft.uniforms.px.value.set(1/t,1/i),Ft.uniforms.k.value=i/a/oh,Ft.uniforms.vs.value.set(a*r,a),Ft.uniforms.as.value=r}var Bg=`
vec3 tono(vec3 m,vec3 a,vec3 b){
  float g=dot(m,vec3(.299,.587,.114)); vec3 mo=(vec3(g)+(m-g)*.72)*vec3(.86,.97,1.)*.95;
  vec3 L=mo+a*1.7*fl.x+b*2.*fl.y; float Y=dot(L,vec3(.299,.587,.114))+1e-5; float q=sqrt(Y/(1.+Y*.55))*11.; float f=floor(q); float r=clamp((q-f-.5)*2.2+.5,0.,1.);
  float s=.45*q/11.+.55*(f+r)/11.; vec3 o=L*(s*s/Y); float l=dot(o,vec3(.299,.587,.114)); o=max(vec3(0.),l+(o-l)*1.12); return pow(min(o,vec3(1.4)),vec3(1./2.2)); }`,ci={fl:{value:new re(1,1)},t:{value:0},pj:{value:[...Array(6)].map(()=>new it(99,99,0,1))},tN:{value:null}};{let e=new Uint8Array(65536),t=[...Array(5)].map((s,r)=>{let a=4<<r;return{s:a,v:Float32Array.from({length:a*a},Math.random)}});for(let s=0;s<128;s++)for(let r=0;r<128;r++){let a=0,o=0;t.forEach(({s:c,v:l},h)=>{let u=r/128*c,f=s/128*c,d=u|0,m=f|0,x=u-d,g=f-m,p=(S,y)=>l[y%c*c+S%c],w=1/(1+h*.6);a+=w*((p(d,m)*(1-x)+p(d+1,m)*x)*(1-g)+(p(d,m+1)*(1-x)+p(d+1,m+1)*x)*g),o+=w}),e.fill(a/o*255,(s*128+r)*4,(s*128+r)*4+4)}let i=new es(e,128,128);i.wrapS=i.wrapT=ji,i.magFilter=jt,i.minFilter=$n,i.generateMipmaps=!0,i.needsUpdate=!0,ci.tN.value=i}var ch=[],kg=[...Array(qa)].map(()=>new it),Vg=[...Array(qa)].map(()=>new N),hp=(n,e,t=1,i=1,s=0,r=[1,1,1])=>new un({glslVersion:rr,uniforms:{...ci,map:{value:n},id:{value:e},bo:{value:t},ga:{value:i},br:{value:s},ti:{value:new N(...r)},lp:{value:kg},lc:{value:Vg}},vertexShader:`
#include <common>
#include <skinning_pars_vertex>
out vec2 vu;out vec3 vn,vw;
void main(){ vu=uv; vec3 objectNormal=normal; vec3 transformed=position;
#include <skinbase_vertex>
#include <skinnormal_vertex>
#include <skinning_vertex>
 vn=normalize(mat3(modelMatrix)*objectNormal); vec4 w=modelMatrix*vec4(transformed,1.);vw=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;in vec2 vu;in vec3 vn,vw;uniform sampler2D map;uniform float id,bo,ga,br;uniform vec3 ti;uniform vec2 fl;uniform vec4 lp[${qa}];uniform vec3 lc[${qa}];
${Bg}
void main(){ vec3 tx=texture(map,vu,.9).rgb;vec3 a=pow(tx,vec3(2.45))*ti;float qe=br*smoothstep(.34,.62,tx.r-tx.b*1.15)*smoothstep(.10,.24,tx.g);float ag=dot(a,vec3(.33));a=max(vec3(0.),mix(vec3(ag),a,1.12))*.76*ga; vec3 n=normalize(vn+vec3(1e-4)); float up=n.z*.5+.5; vec3 m=a*(vec3(.12,.19,.30)*(.55+.9*up)+vec3(.16,.23,.36)*max(0.,dot(n,normalize(vec3(-.40,-.45,.79)))));
 vec3 fa=vec3(0.),fb=vec3(0.); for(int i=0;i<${qa};i++){if(lp[i].w<.01)break;vec3 d=lp[i].xyz-vw;float r=length(d);float k=max(0.,dot(n,d/r)*.75+.25)/(1.+r*r*1.1)*lp[i].w*.6;fa+=lc[i]*k;}
 vec3 rim=bo*vec3(.05,.08,.13)*pow(1.-max(0.,dot(n,vec3(0.,-.656,.755))),2.5); o0=vec4(mix(tono(m+rim,a*fa,a*fb),vec3(1.,.30+.55*tx.g,.10),qe*(.72+.28*fl.x)),1.);o1=vec4(id,.5,.5,.5);}`}),up=[];function pt(n,e,t=1,i=0,s=0){let r=nt.F[n],a=op("f_"+n+".webp",1),o=r.cw/oh*t,c=r.ch/oh*t,l=new Ct(new Es(o,c).translate(0,c/2-(r.ch-r.up)/oh*t,0),new un({glslVersion:rr,uniforms:{map:{value:a},t:ci.t,g:{value:new re(r.cols,r.rows)},z:{value:i},fr:{value:s}},vertexShader:"out vec2 q;void main(){q=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"precision highp float;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;in vec2 q;uniform sampler2D map;uniform vec2 g;uniform highp float t,z,fr;void main(){float i=floor(mod(t*24.+z,120.));vec2 c=vec2(mod(i,g.x),g.y-1.-floor(i/g.x));vec4 a=texture(map,(c+clamp(q,.01,.99))/g);if(a.a<.45)discard;if(fr>.5)a.rgb=vec3(a.b*.9+.05,a.g*.55+a.r*.40,a.r);o0=vec4(a.rgb,1.);o1=vec4(.985,a.a,.5,.5);}"}));return l.position.set(...e),l.rotation.x=Math.PI/2-dh,ja.add(l),up.push(l),l}var Ys=new or,fS=(n,e)=>new un({glslVersion:rr,depthTest:!1,depthWrite:!1,transparent:!!e,uniforms:{...ci,m:{value:n.m},a:{value:n.a},b:{value:n.b},k:{value:n.k},d:{value:n.d},R:{value:new it},cc:Ft.uniforms.cc,vs:Ft.uniforms.vs,f:{value:1},z0:{value:20},bo:{value:new re}},vertexShader:"uniform vec4 R;uniform vec2 cc,vs,bo;out vec2 q;void main(){q=mix(bo,1.-bo,uv);gl_Position=vec4((mix(R.xy,R.zw,uv)-cc)/vs*2.,0.,1.);}",fragmentShader:`precision highp float;precision highp int;precision highp sampler2D;layout(location=0) out vec4 o0;layout(location=1) out vec4 o1;in vec2 q;uniform sampler2D m,a,b,k,d;uniform vec2 fl;uniform float f,z0;
vec3 prof(vec4 c){float z=z0+30.*(floor(c.r*255.+.5)*256.+floor(c.g*255.+.5))/65535.;float n=floor((z+20.)/80.*16777215.);return vec3(floor(n/65536.),floor(mod(n,65536.)/256.),mod(n,256.))/255.;}
${Bg}
vec3 li(vec3 c){return pow(c,vec3(2.2));}
void main(){vec3 c=tono(li(texture(m,q).rgb),li(texture(a,q).rgb),li(texture(b,q).rgb));vec2 l=texture(k,q).rg;c*=1.+.20*l.g;c=c*(1.-l.r*.9)+vec3(.03,.035,.055)*l.r*.9;o0=vec4(c,${e?"f":"1."});o1=vec4(prof(texture(d,q)),${e?"step(.5,f)":"1."});}`}),Ft=new un({glslVersion:rr,depthTest:!1,depthWrite:!1,uniforms:{...ci,tB:{value:null},tZ:{value:null},tC:{value:null},tG:{value:null},tD:{value:null},px:{value:new re},k:{value:1},as:{value:1},vs:{value:new re},cc:{value:new re},tg:{value:new N},gl:{value:[...Array(nc)].map(()=>new it(0,0,1,0))}},vertexShader:"out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`precision highp float;precision highp sampler2D;in vec2 u;out vec4 o;uniform sampler2D tB,tZ,tC,tG,tD,tN;uniform vec2 px,vs,cc;uniform vec3 tg;uniform vec4 pj[6],gl[${nc}];uniform float k,t,as;
float dp(vec4 c){return -20.+80.*(floor(c.r*255.+.5)*65536.+floor(c.g*255.+.5)*256.+floor(c.b*255.+.5))/16777215.;}
float D(vec2 p){return 1.+79.*texture(tD,p).r;}
void main(){ vec2 sm=cc+(u-.5)*vs; vec3 c=texture(tB,u).rgb; float d=dp(texture(tZ,u));
 vec3 w=vec3(tg.x+sm.x,tg.y+sm.y*${sc.toFixed(6)}+(d-34.)*${rc.toFixed(6)},tg.z+sm.y*${rc.toFixed(6)}-(d-34.)*${sc.toFixed(6)});
 float s=1.; for(int i=0;i<6;i++){vec2 r=(w.xy-pj[i].xy)/vec2(.50,.40);float al=smoothstep(.35,.0,w.z-pj[i].z),lr=length(r);s*=(1.-.62*al*smoothstep(1.,.25,lr))*(1.-.50*al*smoothstep(.62,.12,lr));} c*=pow(s,.5); float ink=0.;
 vec4 g=texture(tG,u); float cd=D(u); bool pjv=g.r>.03&&g.r<.5&&cd<d+.06, fu=g.r>.97; if(pjv)c=texture(tC,u).rgb;
 if(!fu){ float se=0.; const vec2 K[8]=vec2[8](vec2(1,0),vec2(-1,0),vec2(0,1),vec2(0,-1),vec2(.7,.7),vec2(-.7,.7),vec2(.7,-.7),vec2(-.7,-.7));
  for(int i=0;i<8;i++)for(int j=1;j<3;j++){vec2 p=u+K[i]*px*k*(float(j)*.95);vec4 h=texture(tG,p);float hd=D(p);bool hv=h.r>.03&&h.r<.5&&hd<d+.06; if(hv&&!pjv)se=max(se,j==1?1.:.75); if(pjv&&j==1){if(hv&&abs(h.r-g.r)>.002&&hd>cd)se=1.;else if(hv&&hd-cd>.30)se=max(se,.6);} }
  ink=se*.90; }
 c=c*(1.-ink)+vec3(.03,.035,.055)*ink;
 vec2 v=(u-vec2(.5,.48))/vec2(.62,.66); float r=length(v); c*=clamp(1.12-.62*pow(max(r-.35,0.),1.35),.28,1.);
 vec2 f=sm*.0125; float n=texture(tN,f+vec2(t*.0016,0.)).r*.7+texture(tN,f*2.3-vec2(t*.0022,.3)).r*.3; float fg=clamp((n-.28)*1.9-.38,0.,1.)*clamp(r*1.25-.55,0.,1.)*.95; c=mix(c,vec3(.20,.29,.36),clamp(fg,0.,.8));
 if(fu)c=texture(tC,u).rgb;
 vec3 G=vec3(0.); for(int i=0;i<${nc};i++){vec2 y=sm-gl[i].xy;G+=exp(-dot(y,y)/(gl[i].z*gl[i].z))*gl[i].w*(gl[i].z<0.?vec3(.08,.42,.80):vec3(.95,.36,.10));}
 c=1.-(1.-clamp(c,0.,1.))*(1.-clamp(G,0.,.9)); o=vec4(c,1.);}`}),fp=new or,dS=new Qi(-1,1,1,-1,0,1);fp.add(new Ct(new Es(2,2),Ft));fp.children[0].frustumCulled=!1;var Hg=[[-7.75,-1,4.1,20],[-20,-7.35,-.75,20],[-7.75,-5.55,.05,4.4],[-5.75,-5.4,-.05,4.4],[-1.5,-1.15,-.05,4.4],[-5.75,-4.05,-.12,.25],[-2.85,-1.15,-.12,.25],[-1.1,4.35,3.1,20],[3.65,4.4,1.65,3.4],[.2,2.5,1.85,3.4],[-.95,.2,1.9,2.7],[3,3.75,2.15,2.9],[-20,5.4,-7,-6.2],[8.75,60,-7,-6.2],[4.3,5,4.2,20],[-5.4,-4.35,1.95,4.2],[-4.1,-2.8,1.5,2.3],[-2.95,-1.5,3.55,4.2],[-2.35,-1.5,.5,1.1],[-20,-12.05,-60,20],[-13.6,-11.1,-8,-5.75],[-13.6,-11.1,-1.4,.85],[-13.6,-11.1,6.6,20],[-13.6,-11.1,-60,-41.6],[-20,60,7.1,20],[2.9,5.4,6.6,20],[8.6,11.1,6.6,20],[12.3,15.4,6.6,20],[15,60,-13.2,-6.6],[13.6,15.4,-14.2,-6.6],[13.6,15.2,-17.2,-14.2],[9.6,12.6,.9,1.15],[-9.7,-8.1,-1.05,-.85],[9.1,14.9,1.2,20],[6.1,7.9,-11.75,-11.25],[6.1,7.9,-16.7,-16.2],[3.8,4.3,-14.8,-13.2],[9.7,10.2,-14.8,-13.2],[2.3,3.7,-18.6,-18.25],[-10.3,-4.9,-9.4,-9.15],[-9.7,-5.5,-12,-9.95],[-11.4,-6.1,-15.2,-14.2],[-11.45,-11.05,-19.7,-14.4],[-11.4,-6.1,-19.75,-19.35],[-6.35,-6,-20.5,-19.3],[-6.3,-1.3,-14.65,-14.2],[-1.65,-1.2,-20.5,-14.4],[-6.3,-4.55,-20.55,-20.1],[-3.05,-1.2,-20.55,-20.1],[-10.7,-7.2,-17.1,-16.5],[-11,-6.6,-16.5,-15.1],[-4.75,-2.85,-15.3,-14.4],[-5.65,-4.35,-17.75,-16.25],[-3.05,-1.75,-17.75,-16.25],[-10.75,-9.45,-19.4,-18],[-8.45,-7.15,-19.4,-18],[-1.1,.4,-14,-12.9],[-12.6,-11.8,-20.7,-19.9],[-20,4.3,-26,-24.85],[9.8,60,-26,-24.75],[-9,-7.6,-12.1,-11.4],...[[-11.2,-6.4,-9.6],[-3.4,1.6,.45],[9.7,13.4,11]].flatMap(([n,e,t])=>[[n-.2,t-.6,-34.8,-34.35],[t+.6,e+.2,-34.8,-34.35],[n-.25,n+.22,-34.8,-30.2],[e-.22,e+.25,-34.8,-30.2],[n-.25,e+.25,-30.95,-30.2]]),[-10.95,-9.9,-32.8,-30.9],[-9.8,-8.95,-32.5,-30.9],[-8.8,-7.2,-31.45,-30.9],[-7.2,-6.5,-31.3,-30.9],[-8.05,-6.85,-33.3,-32.5],[-10.9,-10.25,-34.2,-33.7],[-3.1,-1.5,-31.45,-30.9],[.3,1.4,-32.75,-30.9],[-3.15,-2.05,-33.1,-32.3],[.95,1.4,-33.85,-33.35],[9.9,12,-31.3,-30.9],[12.1,13.2,-32.65,-30.9],[12.05,13.05,-33.7,-33],[12.4,13.2,-34.3,-33.8],[2,4.4,-31.8,-31.4],[-6.1,-3.8,-31.6,-31.2],[-6,-3.9,-33.8,-31.95],[17.2,60,-27.8,-27],[17.3,17.7,-34.7,-27],[17.3,60,-39.1,-38.7],[17.15,17.85,-38.55,-37.8],[17.15,17.85,-35.35,-34.6],[28.7,34.3,-34.4,-30.2],[23,24.3,-31.8,-30.6],[-20,60,-60,-41],[2.9,5.4,-60,-41.6],[8.6,11.1,-60,-41.6],[-2.45,-1.95,-40.1,-39.7],[-.05,.45,-40.1,-39.7],[-5.65,-4.75,-40.1,-39.6],[11.6,13.2,-40.6,-39.7],[-10,-9.2,-40.4,-39.6],[16.1,19.9,-21,-19.95],[21.9,25.7,-21,-19.95],[16.1,16.65,-20.3,-13.5],[25.15,25.7,-20.3,-13.5],[16.1,25.7,-14,-13.2],[20.2,21.6,-15.3,-13.9],[17.1,18,-15.1,-13.9],[23.8,24.7,-15.1,-13.9],...[-19.25,-18.2,-17.15,-16.1].flatMap(n=>[[n<-19?17.55:16.95,19.45,n-.12,n+.2],[22.35,n<-19?24.25:24.85,n-.12,n+.2]]),[28.1,32.3,-20.6,-19.95],[33.5,35.1,-20.35,-19.95],[28.1,28.65,-20.3,-14.8],[34.55,35.1,-20.3,-14.8],[28.1,35.1,-15.25,-13.2],[28.4,32,-17.85,-17.2],[28.6,31.9,-15.75,-15.1],[28.6,30.25,-19.8,-19.15],[33.9,34.5,-19.9,-18.6],[25.7,28.2,-14.8,-13.2],[35.3,60,-17,-6.6],[35.4,36.05,-19.6,-19],[40.1,60,-60,-6.6],[39.1,60,-8,-5.75],[39.1,60,-.4,1.85],[39.1,60,-60,-41.6],[15.3,25.6,-.05,.25],[28.4,38.7,-.05,.25],[15.3,15.6,-.05,8.4],[38.4,38.7,-.05,8.4],[15.3,38.7,7.95,20],[14,15.4,7.5,20],[38.6,60,7.5,20],[40.1,60,-40,20],[24.75,25.35,-1.55,-.95],[28.65,29.25,-1.55,-.95],[25.75,28.25,6.4,8],[15.6,25.6,7.6,8],[28.4,38.4,7.6,8],[15.6,25.6,4.62,4.92],[28.4,38.4,4.62,4.92],[24.3,24.9,.5,1],[15.6,16.25,.2,2.7],[37.75,38.4,.2,2.7],[18.05,18.95,1,2.05],[35.05,35.95,1,2.05],[36.3,37.75,-1,-.5],...[16.5,18.5,20.5,22.5,24.5,29.5,31.5,33.5,35.5,37.5].flatMap(n=>[[n-.5,n+.5,7.02,7.8],[n-.5,n+.5,3.97,4.8]]),...[17.5,19.5,21.5,23.5,25.5,28.5,30.5,32.5,34.5,36.5].flatMap(n=>[[n-.07,n+.07,6.5,7.7],[n-.07,n+.07,3.45,4.7]])],pS=[[19.28,-28.19],[20.86,-28.36],[22.19,-28.31],[24.94,-28.35],[26.56,-28.28],[35.75,-28.29],[37.13,-28.29],[38.6,-28.38],[20.87,-30.25],[26.54,-30.18],[35.73,-30.27],[37.31,-30.16],[38.8,-30.3],[19.2,-32.18],[20.86,-32.19],[26.45,-32.08],[35.76,-32.13],[38.61,-32.21],[19.27,-33.96],[20.75,-34],[22.2,-33.99],[26.59,-33.9],[35.75,-34.07],[37.12,-33.96]],mS=[[1.35,.55,.42],[2.75,.75,.4],[-.55,-.35,.38],[-.05,-.1,.34],[-6.35,-.45,.38],[3.35,-1,.2],[10.4,-.3,.2],[5.4,-1.05,.45],[8.6,-1.05,.45],[9.75,.25,.42],[12.6,-.4,.5],[4.6,2.9,.4],[4.55,.55,.25],[7,-14,1.2],[11.1,-10.9,.85],[2.3,-10.6,.2],[12.35,-17.2,.2],[1.6,-20.4,.2],[-.42,-20.8,.2],[-.6,-15,.36],[-.55,-15.8,.33],[-.55,-19.6,.35],[-10.4,-11.4,.4],[4.5,5.75,.42],[9.5,5.75,.42],[-9.9,5.2,.5],[-10.9,3.4,.35],[-11.4,-.9,.3],[-11.3,-13.6,.33],[39.3,-13.4,.33],[39.5,5.4,.37],[12,6.3,.32],[-3.2,-11.6,.4],[13.6,-13.4,.6],[-11,-10.6,.36],[1,-12,.32],[12.9,-11.4,.36],[.9,-19.2,.27],[10.6,-20,.42],[2.6,-18.8,.2],[-6.2,-19.2,.12],[-6.2,-17.3,.12],[-6.2,-15.4,.12],[24.05,-1.35,.42],[29.95,-1.35,.42],[20.2,-1.15,.2],[34.2,-1.15,.2],[39.6,-1.15,.2],[16.4,-.55,.35],[17.1,-.6,.33],[39.2,1.2,.5],[39.6,2.6,.35],[14.9,-.9,.32],[18.55,-20.95,.42],[23.25,-20.95,.42],[15.55,-20.7,.2],[26.75,-20.75,.2],[38.6,-20.7,.2],[35.55,-20.55,.2],[19.55,-15.05,.17],[22.25,-15.05,.17],[17.15,-19.35,.17],[24.65,-19.35,.17],[34.1,-16.35,.28],[27.75,-19.6,.35],[27.7,-18.85,.33],[26.4,-18.6,.33],[27.5,-17,.4],[36.6,-19,.36],[39.9,-20.3,.28],[38.4,-17.4,.6],...pS.map(([n,e])=>[n,e-.05,.33]),[-8.25,-32.95,.2],[-6.85,-33.55,.17],[-7.6,-33.6,.2],[-2.6,-33.35,.2],[-1.85,-32.7,.2],[-2.95,-34,.26],[10.45,-32.35,.5],[11.95,-33.3,.2],[4.25,-38.45,.42],[9.75,-38.45,.42],[3.4,-34.6,.2],[-5.3,-34.8,.2],[16.3,-34.6,.2],[29,-38.3,.2],[-12,-34.9,.2],[29.8,-34.65,.3],[33.2,-34.65,.3],[18.65,-30.6,.2],[36,-35.6,.22],[27.6,-34.9,.2],[2.15,-34,.35],[2.75,-33.85,.3],[9.25,-33.6,.38],[14.35,-33.9,.42],[-11.75,-33.9,.35],[3.9,-32.6,.35],[13.8,-40.1,.35],[-8,-39.8,.35],[-8.6,-40.1,.33],[3.4,-30.2,.4],[15.4,-31.3,.6],[16,-40.4,.5],[4.2,-32.9,.28],[15.2,-33.2,.33],[-4.6,-40.3,.33],[10.6,-39.9,.27]],tc=.24,Gg=[],Wg=[],qg=[],Xg=[],Yg=n=>n>110?qg:n>60?Gg:Hg;function sp(n,e){for(let[t,i,s,r]of Yg(n))if(n>t-tc&&n<i+tc&&e>s-tc&&e<r+tc)return!0;for(let[t,i,s]of n>110?Xg:n>60?Wg:mS)if(Math.hypot(n-t,e-i)<s+tc)return!0;return!1}function uh(n,e,t){if(sp(n,e))return!0;for(let i of qn)if(i!==t&&i.g&&Math.hypot(n-i.x,e-i.y)<.55&&Math.hypot(n-i.x,e-i.y)<Math.hypot(t.x-i.x,t.y-i.y))return!0;for(let i of Ni)if(i.g&&Math.hypot(n-i.x,e-i.y)<.5&&Math.hypot(n-i.x,e-i.y)<Math.hypot(t.x-i.x,t.y-i.y))return!0;for(let i of Sn)if(i!==t&&i.vivo&&i.g&&!i.D.fijo){let s=Math.hypot(n-i.x,e-i.y);if(s<.36+i.D.r*.85&&s<Math.hypot(t.x-i.x,t.y-i.y))return!0}return!1}var qn=[["Caballero","Caballero",20.9,-17.5,-1.57],["Paladin","Palad\xEDn",17.4,-21.45,-1.3],["MagoNuevo","Mago",24.4,-21.45,-1.8],["Druida","Druida",25.8,-21.4,-1.9]].map(([n,e,t,i,s],r)=>({f:n,n:e,x:t,y:i,a:s,i:r})),Ge=qn[0],fh=!1,Xa=!1;function ph(n){fh&&(Rr()||Ge===qn[n])||(Ge=qn[n],fh&&jd(),document.querySelectorAll("#pjs button").forEach((e,t)=>e.setAttribute("aria-pressed",t===n)))}qn.forEach((n,e)=>{let t=document.createElement("button");t.textContent=n.n,t.dataset.p=n.f,t.onclick=i=>{ph(e),t.blur()},vt("pjs").append(t)});ph(0);var Nn={},rp={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]};addEventListener("keydown",n=>{if(/INPUT/.test(n.target.tagName))return;rp[n.code]&&(Nn[n.code]=1,n.preventDefault());let e=+n.key;e>=1&&e<=4&&ph(e-1)});addEventListener("keyup",n=>delete Nn[n.code]);addEventListener("blur",()=>{for(let n in Nn)delete Nn[n]});var on=null,Ya=vt("joy"),$g=vt("bola"),ac=vt("c");ac.addEventListener("pointerdown",n=>{on||(on={id:n.pointerId,x:n.clientX,y:n.clientY,dx:0,dy:0,t:performance.now(),q:0},ac.setPointerCapture(n.pointerId),Ya.style.left=n.clientX+"px",Ya.style.top=n.clientY+"px",Ya.hidden=!1,$g.style.transform="")});ac.addEventListener("pointermove",n=>{if(!on||on.id!==n.pointerId)return;let e=n.clientX-on.x,t=n.clientY-on.y,i=Math.hypot(e,t),s=46;i>9&&(on.q=1),on.q||(e=t=0),i>s&&(e*=s/i,t*=s/i),on.dx=e/s,on.dy=-t/s,$g.style.transform=`translate(${e}px,${t}px)`});var jg=n=>{if(on&&on.id===n.pointerId){let e=on;if(on=null,Ya.hidden=!0,fh&&n.type==="pointerup"&&!e.q&&performance.now()-e.t<450&&!nn.abierta){let t=Ft.uniforms.cc.value;Wd(t.x+(n.clientX/innerWidth*2-1)*ht.right,t.y+(1-n.clientY/innerHeight*2)*ht.top)}}};ac.addEventListener("pointerup",jg);ac.addEventListener("pointercancel",jg);var Ha=new re(Ge.x,Ge.y),nt,ap,gS=new _a,Zg=[],Ng=0;function op(n,e){let t;Zg.push(new Promise((r,a)=>{t=r,setTimeout(()=>0,0),op.b=a}));let i=op.b,s=gS.load(n+$a,()=>{Ng++,vt("b").style.width=Math.min(96,8+Ng*5)+"%",t()},void 0,()=>i(new Error(n)));return s.colorSpace=gn,s.generateMipmaps=!1,s.minFilter=s.magFilter=e?Pt:jt,e===1&&(s.minFilter=s.magFilter=jt),s}var qs=(n,e,t)=>[n-nt.tgt[0],(e-nt.tgt[1])*sc+(t-nt.tgt[2])*rc],Nt=[{z:[[-5.6,-1.3,-.12,4.3]],p:[-4.2,-2.7,-.95,.5],l:0,i:1},{z:[[-6.2,-1.3,-20.5,-14.4],[-11.3,-6.1,-19.6,-14.9]],p:[-4.7,-2.9,-21.3,-19.8],l:2,i:3},{z:[[15.4,38.6,0,8.2]],p:[25.6,28.4,-.95,.5]},{z:[[16.4,25.4,-20.2,-13.7]],p:[19.9,21.9,-21.35,-20]},{z:[[28.4,34.8,-20.2,-15]],p:[32.3,33.5,-20.95,-20]},{z:[[-11.2,-6.4,-34.6,-30.6]],p:[-10.2,-9,-35.35,-34.4]},{z:[[-3.4,1.6,-34.6,-30.6]],p:[-.15,1.05,-35.35,-34.4]},{z:[[9.7,13.4,-34.6,-30.6]],p:[10.4,11.6,-35.35,-34.4]}].map(n=>({...n,f:0})),Wa=[],cp=[],Ir=new es(new Uint8Array([0,0,0,255]),1,1);Ir.needsUpdate=!0;var ep={},ps=[],Jg=n=>ep[n]||(ep[n]=fetch(n+$a).then(e=>{if(!e.ok)throw Error(n);return e.arrayBuffer()}).catch(e=>{throw delete ep[n],e}));async function Ug(n){n.est=1;try{let e=await Jg(n.f),t=new Uint32Array(e.slice(0,20)),i=[],s=20;for(let r=0;r<5;r++){let a="mabkd"[r],o=new Blob([new Uint8Array(e,s,t[r])],{type:a==="d"?"image/png":"image/webp"});s+=t[r];let c=await createImageBitmap(o,{imageOrientation:"flipY",premultiplyAlpha:"none",colorSpaceConversion:"none"}),l=new Qt(c);l.flipY=!1,l.colorSpace=gn,l.generateMipmaps=!1,l.minFilter=l.magFilter=a==="d"?Pt:jt,l.needsUpdate=!0,i.push([a,l]),await new Promise(h=>ps.push(()=>{Yt.initTexture(l),c.close&&c.close(),h()}))}for(let[r,a]of i)n.material.uniforms[r].value=a;n.est=2}catch(e){throw n.est=0,n.rep=performance.now()+3e3,e}}function xS(n){for(let e of"mabkd")n.material.uniforms[e].value.dispose(),n.material.uniforms[e].value=Ir;n.est=0}var Za=n=>{let e=Ft.uniforms.cc.value,t=n.r;return Math.max(t[0]-e.x-ht.right,e.x-ht.right-t[2],t[1]-e.y-ht.top,e.y-ht.top-t[3])};function ic(n){let e=[],t=0,i=null,s=1e9,r=null,a=7.5;for(let o of Ys.children){let c=Za(o);if(o.est===1)t++;else if(o.est===0){if(c<4.5&&!(o.rep>performance.now()))if(n)e.push(Ug(o));else{let l=c+(o.int?.5:0);l<s&&(s=l,i=o)}}else c>a&&(a=c,r=o)}return n||(i&&t<(s<1.5?2:1)&&e.push(Ug(i)),r&&xS(r)),e}async function vS(){nt=await(await fetch("mundo.json"+$a)).json(),Ft.uniforms.tg.value.set(...nt.tgt);let{WM:n,HM:e}=nt,t=new Es(2,2),i=(b,C,P)=>nt.T[b].map((F,O)=>{let q=new Ct(t,fS({m:Ir,a:Ir,b:Ir,k:Ir,d:Ir},P)),V=C[2]-C[0],ie=C[3]-C[1];return q.frustumCulled=!1,q.renderOrder=P?1:0,q.r=[C[0]+V*F[0],C[1]+ie*F[1],C[0]+V*F[2],C[1]+ie*F[3]],q.material.uniforms.R.value.set(...q.r),q.material.uniforms.bo.value.set(2/(F[4]+4),2/(F[5]+4)),q.n=b,q.f="t"+b+"_"+O+".bin",q.material.uniforms.z0.value=20-12*Math.round(-(C[1]+C[3])/2/e),q.int=P,q.visible=!1,q.est=0,Ys.add(q),q}),s=(b,C)=>[n*(b-.5),-e/2-e*C,n*(b+.5),e/2-e*C],r=(b,C,P)=>[(b[0]/nt.W-.5+C)*n,(b[1]/nt.H-.5-P)*e,(b[2]/nt.W-.5+C)*n,(b[3]/nt.H-.5-P)*e];i(0,s(0,0)),i(2,s(0,1)),i(4,s(1,0)),i(6,s(1,1)),Nt[0].m=i(1,r(nt.B[0],0,0),1),Nt[1].m=i(3,r(nt.B[1],0,1),1),Nt[2].m=i(5,r(nt.B[2],1,0),1),Nt[3].m=i(7,r(nt.B[3],1,1),1),Nt[4].m=i(8,r(nt.B[4],1,1),1),i(9,s(0,2)),i(10,s(1,2));for(let b=0;b<3;b++)Nt[5+b].m=i(11+b,r(nt.B[5+b],0,2),1);i(14,s(3,0)),i(15,s(3,1)),Gg.push(...nt.cripta.cajas),Wg.push(...nt.cripta.circ),i(16,s(5,0)),i(17,s(5,1)),qg.push(...nt.cripta2.cajas),Xg.push(...nt.cripta2.circ);let a=nt.P,o=(b,C,P,F,O=0)=>ch.push({p:new it(b[0],b[1]+O,b[2]+C,P),c:new N(...F)}),c=[1,.42,.12],l=[1,.55,.2],h=[1,.58,.3];o(a.hogar,.5,9,c,-.5),o(a.ant,.1,3,c,-.2),o(a.farol,0,3.4,l),o(a.vela,.6,3.6,l),o([-3.45,2.2,2.05],0,4.2,h),o(a.b1,.6,9,c),o(a.b2,.6,9,c),o(a.fog,1,13,c);for(let b of["l1","l2","l3"])o(a[b],0,4.5,l);for(let b of["t1","t2"])o(a[b],.1,3,c,-.2);o(a.h2,.6,4,c,-.4),o([-3.8,-17.2,2.4],0,4.6,h),o([-8.8,-17.9,1.95],0,4.4,h),o(a.db1,.6,9,c),o(a.db2,.6,9,c);for(let b of["l4","l5","l6"])o(a[b],0,4.5,l);for(let b=0;b<6;b++)o(a["da"+b],0,3.4,l,-.3);o(a.b5,.6,9,c),o(a.b6,.6,9,c);for(let b of["l7","l8","l9"])o(a[b],0,4.5,l);o(a.t5,.1,3,c,-.2),o(a.llama,.55,7.5,c,-.1),o([18.5,-17.6,3],0,4.6,h),o([23.3,-17.6,3],0,4.6,h),o(a.c5,.14,2.4,l),o([30.6,-17.3,2.3],0,3.6,h),o([33.2,-18.3,2.35],0,4,h);let u=[.25,.62,1];o(a.b7,.6,9,c),o(a.b9,.6,9,c),o(a.b10,.6,9,c),o(a.b8,.6,9,c);for(let b of["l10","l11","l12","l13","l14"])o(a[b],0,4.5,l);for(let b of["eA","eB","eC"])o(a[b],.1,3,c,-.2);o(a.k0,.4,3.4,c),o(a.k1,.4,3.4,c),o([31.5,-34.3,1.4],0,6,u),o([22.6,-33,5.2],0,6,u),o([37.3,-32.6,5.2],0,5,u),o(a.hA,.45,4,c,-.3),o(a.hB,.45,4,c,-.3),o([-9.7,-32.9,2.3],0,3.4,h),o([-7.6,-33.2,2.3],0,3,h),o([.2,-32.9,2.3],0,3.4,h),o([-2,-33.2,2.3],0,3,h),o([12.2,-32.9,2.3],0,3.2,h),o([10.7,-33.2,2.3],0,3,h),o([10.45,-32.35,1.2],0,1.8,[.3,1,.35]);for(let b of[19.5,27,34.5])o([b,2.2,2.5],0,4.4,h),o([b,5.6,2.55],0,4,h);let f=[.16,.62,1],d=[1,.34,.07];for(let b of[nt.cripta,nt.cripta2]){let C=b.P;for(let P in C){let F=C[P],O=P[0];O==="t"?o(F,.1,3.2,c,-.2):O==="b"?o(F,.6,9,c):O==="v"?o(F,.2,2.2,l,-.1):O==="z"?o(F,.6,9,f):O==="m"&&o(F,.4,5,d)}for(let P of b.cri)o(P,.2,3.4,f);o([b.runa[0],b.runa[1],.6],0,3,b===nt.cripta?f:d)}let m=Nt[0],x=Nt[1],g=(b,C,P)=>(b.c=C,b.in_=P,b);pt("hogar",a.hogar),pt("b1",a.b1),pt("b2",a.b2),g(pt("ant",a.ant),m,0),g(pt("ant",a.vela,.4),m,1),pt("hogar",[a.fog[0],a.fog[1]-.2,a.fog[2]],1.12,47),g(pt("ant",a.t1,1,30),x,0),g(pt("ant",a.t2,1,77),x,0),g(pt("b1",a.h2,.8,60),x,1),pt("b1",a.b7,1,60),pt("b1",a.b9,1,41),pt("b2",a.b10,1,99),pt("b2",a.b8,1,9),["A","B","C"].forEach((b,C)=>{let P=Nt[5+C];g(pt("ant",a["e"+b],1,C*33),P,0),g(pt("ant",a["c"+b],.4,C*21),P,1),g(pt("b1",C<2?a["h"+b]:a.cal,C<2?.7:.42,C*44),P,1)});for(let b=0;b<3;b++)pt("ant",a["g"+b],.4,b*37);for(let b=0;b<2;b++)pt("b1",a["k"+b],.5,b*50);let p=Nt[2],w=Nt[3],S=Nt[4];pt("b1",a.b5,1,15),pt("b2",a.b6,1,70),g(pt("ant",a.t5,1,51),S,0),g(pt("hogar",a.llama,.95,23),w,1);for(let b=0;b<4;b++)g(pt("ant",a["v"+b],.45,b*31),w,1);g(pt("ant",a.c5,.4,12),S,1),pt("b1",a.db1,1,33),pt("b2",a.db2,1,88);for(let b=0;b<6;b++)g(pt("ant",a["da"+b],.8,b*37),p,1);["c1","c2","c3","c4"].forEach((b,C)=>g(pt("ant",a[b],.4,C*29),x,1));let y=(b,C,P,F,O,q,V)=>{let ie=qs(...a[b]);Wa.push({x:ie[0],y:ie[1]+C,r:P,w:F,y2:O,c:q,in_:V})};y("hogar",.1,1.44,.42,0),y("b1",.1,1.3,.42,1),y("b2",.1,1.3,.42,1),y("ant",.1,.69,.34,0,m,0),y("farol",0,.72,.36,2),y("vela",.1,.8,.3,0,m,1),y("fog",.35,2,.46,1),y("l1",0,.72,.36,2),y("l2",0,.72,.36,2),y("l3",0,.72,.36,2),y("t1",.1,.69,.34,0,x,0),y("t2",.1,.69,.34,1,x,0),y("h2",.15,1,.34,0,x,1);for(let b of["c1","c2","c3","c4"])y(b,.08,.5,.24,2,x,1);y("db1",.1,1.3,.42,1),y("db2",.1,1.3,.42,1);for(let b of["l4","l5","l6"])y(b,0,.72,.36,2);for(let b=0;b<6;b++)y("da"+b,.1,.62,.28,0,p,1);y("b5",.1,1.3,.42,1),y("b6",.1,1.3,.42,1);for(let b of["l7","l8","l9"])y(b,0,.72,.36,2);y("t5",.1,.69,.34,0,S,0),y("llama",.2,1.6,.44,1,w,1);for(let b=0;b<4;b++)y("v"+b,.08,.5,.24,2,w,1);y("c5",.08,.5,.24,2,S,1),y("b7",.1,1.3,.42,1),y("b9",.1,1.3,.42,1),y("b10",.1,1.3,.42,1),y("b8",.1,1.3,.42,1);for(let b of["l10","l11","l12","l13","l14"])y(b,0,.72,.36,2);["A","B","C"].forEach((b,C)=>{let P=Nt[5+C];y("e"+b,.1,.69,.34,0,P,0),y("c"+b,.08,.5,.24,2,P,1),y(C<2?"h"+b:"cal",.15,.9,.32,0,P,1)});for(let b=0;b<3;b++)y("g"+b,.06,.45,.22,2);for(let b=0;b<2;b++)y("k"+b,.15,.8,.32,0);for(let b of[nt.cripta,nt.cripta2]){let C=b.P,P=0;for(let O in C){let q=C[O],V=O[0],ie=qs(...q),de="bz".includes(V);if(P++,de)pt(P%2?"b1":"b2",q,1,P*17%120,V==="z"?1:0);else if(V==="t")pt("ant",q,1,P*23%120);else if(V==="v")pt("ant",q,.4,P*29%120);else if(V==="m"){Wa.push({x:ie[0],y:ie[1],r:1.5,w:.2,y2:P%2});continue}else continue;Wa.push({x:ie[0],y:ie[1]+.1,r:(de?1.3:V==="t"?.69:.45)*(V==="z"?-1:1),w:de?.42:V==="t"?.34:.2,y2:de?1:V==="t"?0:2})}for(let O of b.cri){let q=qs(...O);Wa.push({x:q[0],y:q[1],r:-.95,w:.26,y2:2})}let F=qs(...b.runa,.1);Wa.push({x:F[0],y:F[1],r:b===nt.cripta?-1.9:1.9,w:.18,y2:2})}let U=Object.entries(nt.cripta2.P).filter(([b])=>b[0]==="m").map(([,b])=>b),I=208+U.length*9,L=new Zt,M=new Float32Array(I*4),_=new Float32Array(I*3);for(let b=0;b<I;b++){let C=[a.hogar,a.b1,a.b2,a.fog,a.fog,a.db1,a.db2,a.b5,a.b6,a.b7,a.b8,a.b9,a.b10][b%13],P=b>=208?U[(b-208)%U.length]:0;_.set(P?[P[0]+(Math.random()-.5)*1.6,P[1]+(Math.random()-.5)*1.1,.1]:[C[0],C[1]-.1,C[2]+.3],b*3),M.set([Math.random(),Math.random(),Math.random(),Math.random()],b*4)}L.setAttribute("position",new At(_,3)),L.setAttribute("r",new At(M,4)),ap=new xa(L,new un({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:ci.t,k:Ft.uniforms.k},vertexShader:"attribute vec4 r;uniform float t,k;varying float a;void main(){float u=fract(t*(.25+r.x*.3)+r.y);vec3 p=position;p.x+=(r.z-.5)*.87+sin(u*7.+r.w*9.)*.21;p.z+=u*2.8;a=1.-u;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=(4.6-3.*u)*k;}",fragmentShader:"varying float a;void main(){if(length(gl_PointCoord-.5)>.5)discard;gl_FragColor=vec4(1.,.3+.3*a,.2*a,1.);}"})),ap.frustumCulled=!1;let v=new fr,T=0;await Promise.all(Zg),await Promise.all(qn.map(async(b,C)=>{let P=await v.loadAsync(b.f+".glb"+$a),F=new Kt,O=new Kt;O.rotation.x=Math.PI/2,O.scale.setScalar(2.2),O.add(P.scene),F.add(O),P.scene.traverse(q=>{if(q.isMesh){let V=q.material.map;V.colorSpace=gn,q.material=hp(V,(10+C*6)/255),q.frustumCulled=!1}}),b.mix=new hr(P.scene),b.ac={},P.animations.forEach(q=>{q.tracks.forEach(V=>{if(/Hips\.position$/.test(V.name)){let ie=V.values;for(let de=0;de<ie.length;de+=3)ie[de]=ie[0],ie[de+2]=ie[2]}}),b.ac[/walk/.test(q.name)?"walk":"idle"]=b.mix.clipAction(q)}),b.ac.idle.play(),b.ac.idle.time=C*2.3,b.ac.walk.play(),b.ac.walk.setEffectiveWeight(0),b.w=0,b.g=F,ja.add(F),vt("b").style.width="100%"}))}var lA=new N,lp=performance.now(),tp=60,rh=0,ah=0,np=0;var yS=[1.31,1.38,1.33,1.3];function Kg(n){let e=0,t=0;if(!nn.abierta&&!Dn.abierta)for(let a in Nn)e+=rp[a][0],t+=rp[a][1];on&&(e=on.dx,t=on.dy),(Rr()||Xa)&&(e=t=0);let i=Math.hypot(e,t);i>1&&(e/=i,t/=i,i=1);let s=Xa?null:$d(i>.12);s&&(e=s[0],t=s[1],i=1);for(let a of qn){if(!a.g)continue;a.anda=0;let o=a.x,c=a.y,l=a===Ge&&i>.12;if(l){let u=2.35*qd(a)*n,f=a.x+e*u,d=a.y+t*u*1.12,m=0;uh(f,a.y,a)||(a.x=f,m=1),uh(a.x,d,a)||(a.y=d,m=1),a.anda=m;let g=((Math.atan2(t,e)-a.a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;a.a+=g*Math.min(1,n*13)}if(a.w+=((l&&Math.hypot(a.x-o,a.y-c)>.25*n?1:0)-a.w)*Math.min(1,n*11),a.ac.walk.setEffectiveWeight(a.w),a.ac.idle.setEffectiveWeight(1-a.w),l&&n>0){let u=Math.hypot(a.x-o,a.y-c)/n/yS[a.i];a.rp=(a.rp||u)+(Math.max(.55,u)-(a.rp||u))*Math.min(1,n*14)}a.ac.walk.timeScale=a.rp||1,Ko(a),a.mix.update(n);let h=(a.x>-5.5&&a.x<-1.4&&a.y>0&&a.y<4.2,.05);a.g.position.set(a.x,a.y,h),a.g.rotation.z=a.a,ih(a,n)}MS(n),Zd(n);let r=[...qn,...Ni,...Sn].filter(a=>a.g&&a.g.visible&&(a.vivo!==!1||a.ti<1.4)).sort((a,o)=>Math.hypot(a.x-Ge.x,a.y-Ge.y)-Math.hypot(o.x-Ge.x,o.y-Ge.y));for(let a=0;a<6;a++)r[a]?ci.pj.value[a].set(r[a].x,r[a].y,.05,1):ci.pj.value[a].set(99,99,0,1);for(let a of Nt){let o=Ge.x,c=Ge.y,l=a.z.some(u=>o>u[0]&&o<u[1]&&c>u[2]&&c<u[3])||o>a.p[0]&&o<a.p[1]&&c>a.p[2]&&c<a.p[3],h=l&&a.m.every(u=>u.est===2||Za(u)>.3);a.f+=((h?1:0)-a.f)*Math.min(1,n*7),!l&&a.f<.004&&(a.f=0);for(let u of a.m)u.visible=a.f>0&&u.est===2&&Za(u)<=0,u.material.uniforms.f.value=a.f}for(let a of up)a.c&&(a.visible=a.in_?a.c.f>.5:a.c.f<.5)}var Pr=null,Jt=null,_S=10+qn.length*6;async function Og(){let n=new fr,e={};for(let t of new Set(Ni.map(i=>i.f))){try{e[t]=await n.loadAsync(t+".glb"+$a)}catch{continue}let i=e[t];i.animations.forEach(s=>s.tracks.forEach(r=>{if(/Hips\.position$/.test(r.name)){let a=r.values;for(let o=0;o<a.length;o+=3)a[o]=a[0],a[o+2]=a[2]}})),i.scene.traverse(s=>{s.isMesh&&(s.material.map.colorSpace=gn)}),Ni.forEach((s,r)=>{if(s.f!==t)return;let a=Xl(i.scene),o=new Kt,c=new Kt;c.rotation.x=Math.PI/2,c.scale.setScalar(2.2),c.add(a),o.add(c),a.traverse(l=>{l.isMesh&&(l.material=hp(l.material.map,(_S+r*6)/255,.3),l.frustumCulled=!1)}),s.mix=new hr(a),s.ac={};for(let l of i.animations)s.ac[l.name]=s.mix.clipAction(l),s.ac[l.name].play().setEffectiveWeight(0);s.act="idle",s.ac.idle.setEffectiveWeight(1),s.ac.idle.time=r*2.1,s.w={idle:1},s.x0=s.x,s.y0=s.y,s.a0=s.a,s.t=3+r*1.7,s.k=0,s.g=o,o.position.set(s.x,s.y,.05),o.rotation.z=s.a,a.traverse(l=>{l.isMesh&&ps.push(()=>Yt.initTexture(l.material.uniforms.map.value))}),s.et=document.createElement("div"),s.et.className="et",s.et.innerHTML="<b></b><i></i>",s.et.firstChild.textContent=s.n,s.et.lastChild.textContent=s.o,s.et.hidden=!0,vt("ets").append(s.et),ja.add(o)})}}var ip=(n,e,t,i=7)=>{let s=((e-n.a+Math.PI)%(2*Math.PI)+2*Math.PI)%(2*Math.PI)-Math.PI;return n.a+=s*Math.min(1,t*i),Math.abs(s)},dp=(n,e)=>{let t=n.ac[e];t&&(n.act=e,t.time=0,n.t=t.getClip().duration-.35)};function MS(n){Pr=null;let e=9,t=Ft.uniforms.cc.value.x,i=Ft.uniforms.cc.value.y;for(let s of Ni){if(!s.g)continue;let[r,a]=qs(s.x,s.y,1),o=Math.abs(r-t)<ht.right+1.6&&Math.abs(a-i)<ht.top+2.2;s.g.visible=o;let c=Math.hypot(Ge.x-s.x,Ge.y-s.y),l=c<s.alc&&(s.casa===void 0||Nt[s.casa].f>.5);l&&c<e&&(e=c,Pr=s),s.t-=n;let h=Jt&&Jt.p===s,u=!1;if((h||l&&s.act!=="chop"&&c<1.9&&!s.ruta)&&h&&ip(s,Math.atan2(Ge.y-s.y,Ge.x-s.x),n),h)s.meta=null,s.act==="walk"&&(s.act="idle"),s.act!=="idle"&&s.t<=0&&(s.act="idle",s.t=99);else if(s.meta){let f=s.meta[0]-s.x,d=s.meta[1]-s.y,m=Math.hypot(f,d);if(m<.06)s.meta=null,s.act="idle",s.t=4+Math.random()*7;else if([...qn].some(x=>x.g&&Math.hypot(x.x-s.x-f/m*.45,x.y-s.y-d/m*.45)<.62)||l&&c<1.6)s.act="idle";else{let x=Math.min(m,1.15*n);s.x+=f/m*x,s.y+=d/m*x,ip(s,Math.atan2(d,f),n),s.act="walk",u=!0}}else s.t>98&&(s.t=2),(s.act==="idle"||s.act==="walk")&&ip(s,s.a0,n,5),s.t<=0&&(s.act!=="idle"?(s.act="idle",s.t=s.g0||5+Math.random()*7):s.ruta&&Math.random()<.6?s.meta=s.ruta[s.k++%s.ruta.length]:dp(s,s.g1||s.gs));if(o){for(let f in s.ac){let d=s.w[f]||0,m=d+((s.act===f?1:0)-d)*Math.min(1,n*7);s.w[f]=m,s.ac[f].setEffectiveWeight(m<.004?0:m)}s.ac.walk.timeScale=.81,s.mix.update(n),s.g.position.set(s.x,s.y,.05),s.g.rotation.z=s.a}}}function Qg(){let n=innerWidth,e=innerHeight,t=Ft.uniforms.cc.value.x,i=Ft.uniforms.cc.value.y;for(let s of Ni){if(!s.et)continue;let[r,a]=qs(s.x,s.y,2.42),o=s.g.visible&&(s.casa===void 0||Nt[s.casa].f>.6)&&Math.hypot(Ge.x-s.x,Ge.y-s.y)<8&&!nn.abierta&&!Dn.abierta;s.et.hidden===o&&(s.et.hidden=!o),o&&(s.et.style.transform=`translate(-50%,-100%) translate(${((r-t)/ht.right*.5+.5)*n}px,${(.5-(a-i)/ht.top*.5)*e}px)`)}}function e1(){let{p:n,i:e}=Jt;vt("hn").textContent=n.n,vt("ho").textContent=n.o,vt("ht").textContent=n.d[e],vt("hs").textContent=e<n.d.length-1?"Siguiente":"Adi\xF3s",vt("hv").hidden=!n.serv,vt("hv").textContent=n.bt||""}function t1(n){if(n){Jt={p:n,i:0};for(let e in Nn)delete Nn[e];e1(),vt("habla").hidden=!1,vt("pjs").hidden=!0,dp(n,n.h||n.gs),mp()}}function Lr(){if(!Jt)return;let n=Jt.p;Jt=null,vt("habla").hidden=!0,vt("pjs").hidden=!1,n.act!=="idle"?n.t=Math.min(n.t,.1):n.t=3,mp()}function pp(){if(Jt)if(++Jt.i>=Jt.p.d.length)Lr();else{e1();let n=Jt.p;(n.h||n.gs)==="agree"&&n.act==="idle"&&dp(n,"agree")}}vt("hv").onclick=()=>{let n=Jt&&Jt.p.serv;n&&(Lr(),Dn.abre(n))};vt("hs").onclick=pp;vt("hx").onclick=Lr;addEventListener("keydown",n=>{n.key==="Escape"&&Lr()});var Dr=-1,Fg="",zg="",Xs=null,bS=()=>{let n=nt.cripta.P,e=nt.cripta2.P;return[{x:31.5,y:-35.25,t:"Bajar a la cripta",a:[n.sal[0],n.sal[1]-.55,-1.57]},{x:n.sal[0],y:n.sal[1]+.1,t:"Subir al pueblo",a:[31.5,-36.1,-1.57]},{x:n.piso2[0],y:n.piso2[1]-.25,...k0("piso2")?{t:"Bajar a las Fosas",a:[e.sal[0],e.sal[1]-.55,-1.57]}:{t:"Reja sellada",no:"La reja no se mueve. Vence al Guardi\xE1n para abrirla."}},{x:e.sal[0],y:e.sal[1]+.1,t:"Subir a la cripta",a:[n.piso2[0],n.piso2[1]-.9,-1.57]}]};async function n1(n){if(Xa)return;Xa=!0,n[0]>60&&sh(2),Yd();for(let i in Nn)delete Nn[i];on=null,Ya.hidden=!0;let e=vt("velo");e.classList.add("ya"),await new Promise(i=>setTimeout(i,320)),Ge.x=n[0],Ge.y=n[1],Ge.a=n[2],ds(0);for(let i=0;i<70;i++)ds(.1);let t=performance.now();for(ic(!0).forEach(i=>i.catch(()=>0));performance.now()-t<9e3&&Ys.children.some(i=>!i.int&&i.est!==2&&Za(i)<0);)await new Promise(i=>setTimeout(i,60));await new Promise(i=>setTimeout(i,120)),e.classList.remove("ya"),Xa=!1}function mp(){let n=Jt||nn.abierta||Dn.abierta?"":Dr>=0?"Abrir casillero "+(Dr+1):Pr?"Hablar con "+Pr.n:Xs&&!Rr()?Xs.t:"";n!==zg&&(zg=n,vt("usa").hidden=!n,n&&(vt("usa").textContent=n))}function i1(){let n=-1;nt.P.lock.forEach(([i,s],r)=>{Math.abs(Ge.x-i)<.62&&Math.abs(Ge.y-s)<.72&&(n=r)}),n!==Dr&&(Dr=n,nn.cierra()),Rr()&&Dn.cierra(),Xs=Xa?null:bS().find(i=>Math.abs(Ge.x-i.x)<1&&Math.abs(Ge.y-i.y)<1.05)||null,Jt&&Math.hypot(Ge.x-Jt.p.x,Ge.y-Jt.p.y)>Jt.p.alc+.7&&Lr(),mp();let e=Ge.x>17.5&&Ge.y<-27&&Ge.y>-39,t=Ge.x>60?Hd():Nt[5].f>.5?"Casa de la familia":Nt[6].f>.5?"Casa del cazador":Nt[7].f>.5?"Casa de la herbolaria":e&&Math.hypot(Ge.x-31.5,Ge.y+35.1)<1.6?"Entrada a la cripta":e?"Cementerio":Math.hypot(Ge.x-7,Ge.y+41)<2?"Puerta sur \xB7 cerrada":Math.hypot(Ge.x-7,Ge.y-6.6)<2?"Puerta norte \xB7 cerrada":Nt[3].f>.5?"Templo \xB7 zona segura":Nt[4].f>.5?"Tienda":Nt[2].f>.5?"Depot \xB7 zona segura":Nt[1].f>.5?"Taberna":Nt[0].f>.5?"Casa del herrero":"Pueblo de las Cenizas";t!==Fg&&(vt("lugar").textContent=Fg=t)}var s1=()=>{if(Dr>=0){if(!nn.abierta){for(let n in Nn)delete Nn[n];nn.abre(Dr+1)}}else Jt?pp():Pr?t1(Pr):Xs&&(Xs.no?an(Xs.no,3.5):n1(Xs.a))};vt("usa").onclick=s1;addEventListener("keydown",n=>{(n.code==="KeyE"||n.code==="Space")&&!Rr()&&(Dr>=0||Pr||Jt||Xs)&&!Dn.abierta&&!/BUTTON|INPUT/.test(document.activeElement.tagName)&&(n.preventDefault(),nn.abierta?nn.cierra():s1())});function ds(n){let e=ht.right,t=ht.top,i=(w,S)=>S<0?0:Math.max(-S,Math.min(S,w)),[s,r]=qs(Ge.x,Ge.y,.9),a=Ge.x>60,o=nt.WM,c=nt.HM,l=Ge.x>110?5:3,h=a?e>o/2?o*l:Math.max(o*(l-.5)+e,Math.min(o*(l+.5)-e,s)):Math.max(Math.min(-o/2+e,o/2),Math.min(o*1.5-e,s)),u=Math.max((a?-c*1.5:-c*2.5)+t,Math.min(c/2-t,r+.3)),f=n?1-Math.exp(-n*6):1;Ha.x+=(h-Ha.x)*f,Ha.y+=(u-Ha.y)*f;let d=innerHeight*ms/(t*2),m=Math.round(Ha.x*d)/d,x=Math.round(Ha.y*d)/d,g=Xd();g&&(m+=g[0],x+=g[1]),Ft.uniforms.cc.value.set(m,x);let p=nt.tgt;ht.position.set(p[0]+m,p[1]+x*sc-rc*34,p[2]+x*rc+sc*34),ht.updateMatrixWorld()}function r1(n){ci.t.value=n/1e3;let e=n/5e3*2*Math.PI;ci.fl.value.set(1+.07*Math.sin(3*e)+.05*Math.sin(7*e+1),1+.08*Math.sin(4*e+2)+.05*Math.sin(9*e));let t=Ft.uniforms,i=ci.fl.value,s=t.cc.value.x,r=t.cc.value.y,a=ht.right,o=ht.top,c=0;for(let l of cp)c<6&&t.gl.value[c++].set(l.x,l.y,l.r,l.w*(1-l.t/l.d));for(let l of Wa){let h=l.w*(l.y2===0?i.x:l.y2===1?i.y:1)*(l.c?l.in_?l.c.f:1-l.c.f:1);h<.01||Math.abs(l.x-s)>a+Math.abs(l.r)*2.2||Math.abs(l.y-r)>o+Math.abs(l.r)*2.2||c>=nc||t.gl.value[c++].set(l.x,l.y,l.r,h)}for(;c<nc;)t.gl.value[c++].set(0,0,1,0);for(let l of Ys.children)l.int||(l.visible=l.est===2&&l.r[0]<s+a&&l.r[2]>s-a&&l.r[1]<r+o&&l.r[3]>r-o);Yt.setRenderTarget(Ga),Yt.render(Ys,ht),ps.length&&ps.shift()(),ch.sort((l,h)=>Math.hypot(l.p.x-Ge.x,l.p.y-Ge.y)-Math.hypot(h.p.x-Ge.x,h.p.y-Ge.y));for(let l=0;l<qa;l++)kg[l].copy(ch[l].p),Vg[l].copy(ch[l].c);Yt.setRenderTarget(Ui),Yt.setClearColor(0,0),Yt.clear(),Yt.render(ja,ht),Yt.setRenderTarget(null),Yt.render(fp,dS),Yt.render(lh,ht)}var lh=new or;function a1(n){requestAnimationFrame(a1);let e=(n-lp)/1e3;lp=n;let t=Math.min(.05,Math.max(0,e));if(Kg(t),i1(),ds(t),!(rh%4))for(let i of ic())i.catch(()=>0);r1(n),Qg(),ec.dt=t,ec(),rh++,ah+=e,ah>.5&&(tp=Math.round(rh/ah),vt("fps").textContent=tp+" FPS",rh=ah=0,tp<42&&!document.hidden?++np>4&&ms>.8&&(ms=Math.max(.8,ms*.82),np=0,hh()):np=0)}addEventListener("resize",hh);vS().then(async()=>{lh.add(ap),Kd({PJ:qn,NPCS:Ni,S:ja,chS:lh,matPJ:hp,cam:ht,cajas:Hg,muros:Yg,CASAS:Nt,OBJ:ft,choca:uh,pared:sp,META:nt,R:Yt,COLA:ps,V:$a,pant:qs,get yo(){return Ge},cc:()=>Ft.uniforms.cc.value,luces:t=>{cp.length=0,cp.push(...t)},quieto(){for(let t in Nn)delete Nn[t];on=null,Ya.hidden=!0,Lr(),nn.cierra(),Dn.cierra()},salta(){ds(0);for(let t=0;t<60;t++)ds(.1)}}),fh=!0,hh(),ds(0);for(let t=0;t<80;t++)ds(.1);let n=ic(!0),e=setInterval(()=>{for(;ps.length;)ps.shift()()},30);try{await Promise.all(n)}finally{clearInterval(e)}for(let t of new Set(up.map(i=>i.material.uniforms.map.value)))Yt.initTexture(t);for(let t of qn)t.g.traverse(i=>{i.isMesh&&Yt.initTexture(i.material.uniforms.map.value)});Yt.compile(ja,ht),Yt.compile(lh,ht),Og().then(()=>sh()),setTimeout(async()=>{for(let t of[...Ys.children].sort((i,s)=>Za(i)-Za(s)))await Jg(t.f).catch(()=>0)},1500),vt("carga").classList.add("ya"),setTimeout(()=>vt("carga").remove(),500),hS.has("dbg")?window.G={tienda:Dn,CO:Qd,viaja:n1,pared:sp,META:nt,vista:()=>{let t=Ft.uniforms.cc.value;return[t.x-ht.right,t.y-ht.top,t.x+ht.right,t.y+ht.top]},NPCS:Ni,habla:t1,calla:Lr,sigue:pp,letreros:Qg,traeVecinos:Og,ventana:nn,mueve:gd,lugares:i1,zonas:ic,FS:Ys,ya:async()=>{G.esp();let t=ic(!0),i=setInterval(()=>{for(;ps.length;)ps.shift()()},10);for(await Promise.all(t);Ys.children.some(s=>s.est===1);)await new Promise(s=>setTimeout(s,50));clearInterval(i)},PJ:qn,elige:ph,paso:Kg,camara:ds,pinta:r1,choca:uh,U:ci,R:Yt,tec:Nn,get yo(){return Ge},set dpr(t){ms=t,hh()},esp:()=>{for(let t=0;t<90;t++)ds(.1)}}:requestAnimationFrame(t=>{lp=t,a1(t)})}).catch(n=>{vt("msg").textContent="No se pudo cargar. Recarga la p\xE1gina. ("+(n&&n.message||n)+")"});{let n=0,e=0,t=0,i=s=>s.preventDefault();for(let s of["gesturestart","gesturechange","gestureend","dblclick"])document.addEventListener(s,i,{passive:!1});document.addEventListener("touchmove",s=>{s.touches.length>1&&s.cancelable&&s.preventDefault()},{passive:!1}),document.addEventListener("touchend",s=>{let r=s.changedTouches[0],a=s.timeStamp,o=a-n<400&&Math.hypot(r.clientX-e,r.clientY-t)<60;if(n=a,e=r.clientX,t=r.clientY,!o||!s.cancelable)return;s.preventDefault();let c=s.target.closest&&s.target.closest("button"),l=document.elementFromPoint(r.clientX,r.clientY);c&&!c.disabled&&l&&c.contains(l)&&c.click()},{passive:!1})}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
