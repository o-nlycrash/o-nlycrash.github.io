(()=>{var ux=Object.defineProperty;var fx=(i,e,t)=>()=>{if(t)throw t[0];try{return i&&(e=i(i=0)),e}catch(n){throw t=[n],n}};var fm=(i,e)=>{for(var t in e)ux(i,t,{get:e[t],enumerable:!0})};var Kg={};fm(Kg,{AsyncCompress:()=>mw,AsyncDecompress:()=>yw,AsyncDeflate:()=>Fg,AsyncGunzip:()=>zg,AsyncGzip:()=>mw,AsyncInflate:()=>up,AsyncUnzipInflate:()=>Iw,AsyncUnzlib:()=>kg,AsyncZipDeflate:()=>Tw,AsyncZlib:()=>vw,Compress:()=>Kd,DecodeUTF8:()=>Sw,Decompress:()=>tp,Deflate:()=>oi,EncodeUTF8:()=>bw,FlateErrorCode:()=>dw,Gunzip:()=>lh,Gzip:()=>Kd,Inflate:()=>Ln,Unzip:()=>Pw,UnzipInflate:()=>Cw,UnzipPassThrough:()=>$g,Unzlib:()=>uh,Zip:()=>Aw,ZipDeflate:()=>ww,ZipPassThrough:()=>Ka,Zlib:()=>Qd,compress:()=>gw,compressSync:()=>Jd,decompress:()=>_w,decompressSync:()=>Mw,deflate:()=>Og,deflateSync:()=>ec,gunzip:()=>Bg,gunzipSync:()=>hh,gzip:()=>gw,gzipSync:()=>Jd,inflate:()=>fp,inflateSync:()=>qo,strFromU8:()=>ip,strToU8:()=>jr,unzip:()=>Lw,unzipSync:()=>Dw,unzlib:()=>Vg,unzlibSync:()=>fh,zip:()=>Ew,zipSync:()=>Rw,zlib:()=>xw,zlibSync:()=>ep});function Ts(i,e){return typeof i=="function"&&(e=i,i={}),this.ondata=e,i}function Og(i,e,t){return t||(t=e,e={}),typeof t!="function"&&be(7),Wo(i,e,[Go],function(n){return $r(ec(n.data[0],n.data[1]))},0,t)}function ec(i,e){return ws(i,e||{},0,0)}function fp(i,e,t){return t||(t=e,e={}),typeof t!="function"&&be(7),Wo(i,e,[Ho],function(n){return $r(qo(n.data[0],sp(n.data[1])))},1,t)}function qo(i,e){return Qa(i,{i:2},e&&e.out,e&&e.dictionary)}function gw(i,e,t){return t||(t=e,e={}),typeof t!="function"&&be(7),Wo(i,e,[Go,Pg,function(){return[Jd]}],function(n){return $r(Jd(n.data[0],n.data[1]))},2,t)}function Jd(i,e){e||(e={});var t=ko(),n=i.length;t.p(i);var r=ws(i,e,cp(e),8),s=r.length;return op(r,e),mt(r,s-8,t.d()),mt(r,s-4,n),r}function Bg(i,e,t){return t||(t=e,e={}),typeof t!="function"&&be(7),Wo(i,e,[Ho,Lg,function(){return[hh]}],function(n){return $r(hh(n.data[0],n.data[1]))},3,t)}function hh(i,e){var t=ap(i),n=i.length-t-8,r=Ng(i);return(n<0||r>n*1032)&&be(6,"invalid gzip data"),Qa(i.subarray(t,-8),{i:2},e&&e.out||new Ye(r),e&&e.dictionary)}function xw(i,e,t){return t||(t=e,e={}),typeof t!="function"&&be(7),Wo(i,e,[Go,Dg,function(){return[ep]}],function(n){return $r(ep(n.data[0],n.data[1]))},4,t)}function ep(i,e){e||(e={});var t=ph();t.p(i);var n=ws(i,e,e.dictionary?6:2,4);return lp(n,e),mt(n,n.length-4,t.d()),n}function Vg(i,e,t){return t||(t=e,e={}),typeof t!="function"&&be(7),Wo(i,e,[Ho,Ug,function(){return[fh]}],function(n){return $r(fh(n.data[0],sp(n.data[1])))},5,t)}function fh(i,e){return Qa(i.subarray(hp(i,e&&e.dictionary),-4),{i:2},e&&e.out,e&&e.dictionary)}function _w(i,e,t){return t||(t=e,e={}),typeof t!="function"&&be(7),i[0]==31&&i[1]==139&&i[2]==8?Bg(i,e,t):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?fp(i,e,t):Vg(i,e,t)}function Mw(i,e){return i[0]==31&&i[1]==139&&i[2]==8?hh(i,e):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?qo(i,e):fh(i,e)}function jr(i,e){if(e){for(var t=new Ye(i.length),n=0;n<i.length;++n)t[n]=i.charCodeAt(n);return t}if(vg)return vg.encode(i);for(var r=i.length,s=new Ye(i.length+(i.length>>1)),o=0,a=function(h){s[o++]=h},n=0;n<r;++n){if(o+5>s.length){var c=new Ye(o+8+(r-n<<1));c.set(s),s=c}var l=i.charCodeAt(n);l<128||e?a(l):l<2048?(a(192|l>>6),a(128|l&63)):l>55295&&l<57344?(l=65536+((l&1023)<<10)|i.charCodeAt(++n)&1023,a(240|l>>18),a(128|l>>12&63),a(128|l>>6&63),a(128|l&63)):(a(224|l>>12),a(128|l>>6&63),a(128|l&63))}return ai(s,0,o)}function ip(i,e){if(e){for(var t="",n=0;n<i.length;n+=16384)t+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return t}else{if(np)return np.decode(i);var r=Gg(i),s=r.s,t=r.r;return t.length&&be(8),s}}function Ew(i,e,t){t||(t=e,e={}),typeof t!="function"&&be(7);var n=Object.create(null);dp(i,"",n,e);var r=Object.keys(n),s=r.length,o=0,a=0,c=s,l=new Array(s),h=[],u=function(){for(var p=0;p<h.length;++p)h[p]()},f=function(p,_){bs(function(){t(p,_)})};bs(function(){f=t});var d=function(){for(var p=new Ye(a+pp(c,o)),_=o,y=a-o,x=0;x<c;++x){var P=l[x];try{p.set(P.c,Fo(p,P.o,P,P.f,P.u,P.c.length,-1)),o=Fo(p,o,P,P.f,P.u,P.c.length,P.o,P.m)}catch(E){return f(E,null)}}mp(p,o,0,l.length,y,_),f(null,p)};s||d();for(var m=function(p){var _=r[p],y=n[_],x=y[0],P=y[1],E=ko(),A=x.length;E.p(x);var C=jr(_),S=C.length,M=P.comment,L=M&&jr(M),z=L?L.length:0,k,B=P.level==0?0:8,q=function(V,j){if(V)p=c,u(),f(V,null);else{var H=j.length;l[p]=Vo(P,{size:A,crc:E.d(),c:j,f:C,m:L,u:S!=_.length||L&&M.length!=z,o,compression:B});var te=30+S+k+No(A,H,-1)+H;a+=te+46+S+k+No(A,H,o)+z,o+=te,--s||d()}};try{k=$a(P.extra),S>65535&&be(11),z>65535&&be(15),B?A<16e4?bs(function(){try{q(null,ec(x,P))}catch(V){q(V,null)}}):h.push(Og(x,P,q)):q(null,x)}catch(V){q(V,null)}v=p},v,g=0;g<c;++g)m(g),g=v;return u}function Rw(i,e){e||(e={});var t=Object.create(null),n=[];dp(i,"",t,e);var r=0,s=0;for(var o in t){var a=t[o],c=a[0],l=a[1],h=l.level==0?0:8,u=jr(o),f=u.length,d=l.comment,m=d&&jr(d),v=m?m.length:0,g=$a(l.extra);f>65535&&be(11),v>65535&&be(15);var p=h?ec(c,l):c,_=p.length,y=ko();y.p(c),n.push(Vo(l,{size:c.length,crc:y.d(),c:p,f:u,m,u:f!=o.length||m&&d.length!=v,o:r,compression:h}));var x=30+f+g+No(c.length,_,-1)+_;s+=x+46+f+g+No(c.length,_,r)+v,r+=x}for(var P=new Ye(s+pp(n.length,r)),E=r,A=s-r,C=0;C<n.length;++C){var u=n[C];P.set(u.c,Fo(P,u.o,u,u.f,u.u,u.c.length,-1)),r=Fo(P,r,u,u.f,u.u,u.c.length,u.o,u.m)}return mp(P,r,0,n.length,A,E),P}function Lw(i,e,t){t||(t=e,e={}),typeof t!="function"&&be(7);var n=[],r=function(){for(var _=0;_<n.length;++_)n[_]()},s=Object.create(null),o=function(_,y){bs(function(){t(_,y)})};bs(function(){o=t});for(var a=i.length,c=a-22;kt(i,c)!=101010256;--c)if(c<0||a-c>65558)return o(be(13,0,1),null),r;var l=In(i,c+8),h=kt(i,c+16);if(kt(i,c-20)==117853008){var u=Ss(i,c-12);kt(i,u)==101075792&&(l=kt(i,u+32),h=Ss(i,u+48))}if(l)for(var f=l,d=e&&e.filter,m=e&&e.filenameDecoder,v=function(_){var y,x=function(q,V){q?(_=f,r(),o(q,null)):(V&&(s[y]=V),--l||o(null,s))};try{var P=Zg(i,h,m),E=P[0],A=P[1],C=P[2],S=P[3],M=P[4],L=P[5],z=P[6],k=P[7],B=Xg(i,k);y=M,h=L,(h>a||B+C>a||E==8&&S>C*1032)&&be(13),!d||d({name:y,compression:E,mtime:A,attrs:z,size:C,originalSize:S})?E?E==8?S<524288||C>.8*S?bs(function(){try{x(null,qo(i.subarray(B,B+C),{out:new Ye(S)}))}catch(q){x(q,null)}}):n.push(fp(ai(i,B,B+C),{size:S,consume:!0},x)):be(14,"unknown compression type "+E):x(null,ai(i,B,B+C)):x(null,null)}catch(q){x(q,null)}g=_},g,p=0;p<f;++p)v(p),p=g;else o(null,s);return r}function Dw(i,e){for(var t=Object.create(null),n=i.length,r=n-22;kt(i,r)!=101010256;--r)(r<0||n-r>65558)&&be(13);var s=In(i,r+8),o=kt(i,r+16);if(kt(i,r-20)==117853008){var a=Ss(i,r-12);kt(i,a)==101075792&&(s=kt(i,a+32),o=Ss(i,a+48))}if(!s)return t;for(var c=e&&e.filter,l=e&&e.filenameDecoder,h=0;h<s;++h){var u=Zg(i,o,l),f=u[0],d=u[1],m=u[2],v=u[3],g=u[4],p=u[5],_=u[6],y=u[7],x=Xg(i,y);o=p,(o>n||x+m>n||f==8&&v>m*1032)&&be(13),(!c||c({name:g,compression:f,mtime:d,attrs:_,size:m,originalSize:v}))&&(f?f==8?t[g]=qo(i.subarray(x,x+m),{out:new Ye(v)}):be(14,"unknown compression type "+f):t[g]=ai(i,x,x+m))}return t}var gg,fw,Ye,Pn,Ja,Oo,zo,Za,xg,yg,rp,ah,_g,Mg,Zd,ja,xr,gt,si,_r,gt,gt,gt,gt,Uo,gt,Sg,bg,wg,Tg,rh,ri,sh,Bo,ai,dw,Ag,be,Qa,zi,Lo,oh,ch,jd,Do,dh,$d,Eg,yr,Rg,Cg,ko,ph,ws,Vo,pw,ih,Ig,Ho,Go,Pg,Lg,Dg,Ug,$r,sp,Wo,Xo,In,kt,Ss,mt,Bi,op,ap,Ng,cp,lp,hp,oi,Fg,Ln,up,Kd,mw,lh,zg,Qd,vw,uh,kg,tp,yw,dp,vg,np,Hg,Gg,Sw,bw,Wg,Xg,qg,Yg,Zg,jg,$a,No,Fo,pp,mp,Ka,ww,Tw,Aw,$g,Cw,Iw,Pw,bs,Jg=fx(()=>{gg={},fw=(function(i,e,t,n){var r=new Worker(gg[e]||(gg[e]=URL.createObjectURL(new Blob([i+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return r.onmessage=function(s){var o=s.data,a=o.$e$;if(a){var c=new Error(a[0]);c.code=a[1],c.stack=a[2],n(c,null)}else n(null,o)},r.postMessage(t),r}),Ye=Uint8Array,Pn=Uint16Array,Ja=Int32Array,Oo=new Ye([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),zo=new Ye([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Za=new Ye([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),xg=function(i,e){for(var t=new Pn(31),n=0;n<31;++n)t[n]=e+=1<<i[n-1];for(var r=new Ja(t[30]),n=1;n<30;++n)for(var s=t[n];s<t[n+1];++s)r[s]=s-t[n]<<5|n;return{b:t,r}},yg=xg(Oo,2),rp=yg.b,ah=yg.r;rp[28]=258,ah[258]=28;_g=xg(zo,0),Mg=_g.b,Zd=_g.r,ja=new Pn(32768);for(gt=0;gt<32768;++gt)xr=(gt&43690)>>1|(gt&21845)<<1,xr=(xr&52428)>>2|(xr&13107)<<2,xr=(xr&61680)>>4|(xr&3855)<<4,ja[gt]=((xr&65280)>>8|(xr&255)<<8)>>1;si=(function(i,e,t){for(var n=i.length,r=0,s=new Pn(e);r<n;++r)i[r]&&++s[i[r]-1];var o=new Pn(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new Pn(1<<e);var c=15-e;for(r=0;r<n;++r)if(i[r])for(var l=r<<4|i[r],h=e-i[r],u=o[i[r]-1]++<<h,f=u|(1<<h)-1;u<=f;++u)a[ja[u]>>c]=l}else for(a=new Pn(n),r=0;r<n;++r)i[r]&&(a[r]=ja[o[i[r]-1]++]>>15-i[r]);return a}),_r=new Ye(288);for(gt=0;gt<144;++gt)_r[gt]=8;for(gt=144;gt<256;++gt)_r[gt]=9;for(gt=256;gt<280;++gt)_r[gt]=7;for(gt=280;gt<288;++gt)_r[gt]=8;Uo=new Ye(32);for(gt=0;gt<32;++gt)Uo[gt]=5;Sg=si(_r,9,0),bg=si(_r,9,1),wg=si(Uo,5,0),Tg=si(Uo,5,1),rh=function(i){for(var e=i[0],t=1;t<i.length;++t)i[t]>e&&(e=i[t]);return e},ri=function(i,e,t){var n=e/8|0;return(i[n]|i[n+1]<<8)>>(e&7)&t},sh=function(i,e){var t=e/8|0;return(i[t]|i[t+1]<<8|i[t+2]<<16)>>(e&7)},Bo=function(i){return(i+7)/8|0},ai=function(i,e,t){return(e==null||e<0)&&(e=0),(t==null||t>i.length)&&(t=i.length),new Ye(i.subarray(e,t))},dw={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,InvalidExtraField:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14,CommentTooLong:15},Ag=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],be=function(i,e,t){var n=new Error(e||Ag[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,be),!t)throw n;return n},Qa=function(i,e,t,n){var r=i.length,s=n?n.length:0,o=r*8,a=!t,c=e.i,l=a||c!=2,h=e.f||0,u=e.p||0,f=e.b||0,d=e.l,m=e.d,v=e.m,g=e.n;if(!r||h&&!d)return a?new Ye(0):t.subarray(0,e.b||0);a&&(t=new Ye(r*3));var p=function(st){var Q=t.length;if(st>Q){var se=new Ye(Math.max(Q*2,st));se.set(t),t=se}};do{if(!d){h=ri(i,u,1);var _=ri(i,u+1,3);if(u+=3,_)if(_==1)d=bg,m=Tg,v=9,g=5;else if(_==2){var E=ri(i,u,31)+257,A=ri(i,u+10,15)+4,C=E+ri(i,u+5,31)+1;u+=14;for(var S=new Ye(C),M=new Ye(19),L=0;L<A;++L)M[Za[L]]=ri(i,u+L*3,7);u+=A*3;for(var z=rh(M),k=(1<<z)-1,B=si(M,z,1),L=0;L<C;){var q=B[ri(i,u,k)];u+=q&15;var y=q>>4;if(y<16)S[L++]=y;else{var V=0,j=0;for(y==16?(j=3+ri(i,u,3),u+=2,V=S[L-1]):y==17?(j=3+ri(i,u,7),u+=3):y==18&&(j=11+ri(i,u,127),u+=7);j--;)S[L++]=V}}var H=S.subarray(0,E),te=S.subarray(E);v=rh(H),g=rh(te),d=si(H,v,1),m=si(te,g,1)}else be(1);else{var y=Bo(u)+4,x=i[y-4]|i[y-3]<<8,P=y+x;if(P>r){c&&be(0);break}l&&p(f+x),t.set(i.subarray(y,Math.min(P,y+t.length-f)),f),e.b=f+=x,e.p=u=P*8,e.f=h;continue}if(u>o){c&&be(0);break}}l&&p(f+131072);for(var ue=(1<<v)-1,fe=(1<<g)-1,Oe=u;;Oe=u){var V=d[sh(i,u)&ue],Xe=V>>4;if(u+=V&15,u>o){c&&be(0);break}if(V||be(2),Xe<256)t[f++]=Xe;else if(Xe==256){Oe=u,d=null;break}else{var Y=Xe-254;if(Xe>264){var L=Xe-257,J=Oo[L];Y=ri(i,u,(1<<J)-1)+rp[L],u+=J}var ge=m[sh(i,u)&fe],ae=ge>>4;ge||be(3),u+=ge&15;var te=Mg[ae];if(ae>3){var J=zo[ae];te+=sh(i,u)&(1<<J)-1,u+=J}if(u>o){c&&be(0);break}l&&p(f+131072);var Re=f+Y;if(f<te){var ke=s-te,ze=Math.min(te,Re);for(ke+f<0&&be(3);f<ze;++f)t[f]=n[ke+f]}for(;f<Re;++f)t[f]=t[f-te]}}e.l=d,e.p=Oe,e.b=f,e.f=h,d&&(h=1,e.m=v,e.d=m,e.n=g)}while(!h&&(l||f<t.length));return f!=t.length&&a?ai(t,0,f):t.subarray(0,f)},zi=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8},Lo=function(i,e,t){t<<=e&7;var n=e/8|0;i[n]|=t,i[n+1]|=t>>8,i[n+2]|=t>>16},oh=function(i,e){for(var t=[],n=0;n<i.length;++n)i[n]&&t.push({s:n,f:i[n]});var r=t.length,s=t.slice();if(r<=1){var o=r&&t[0].s,a=new Ye(o+1);return a[o]=1,{t:a,l:1}}t.sort(function(E,A){return E.f-A.f}),t.push({s:-1,f:25001});var c=t[0],l=t[1],h=0,u=1,f=2;for(t[0]={s:-1,f:c.f+l.f,l:c,r:l};u!=r-1;)c=t[t[h].f<t[f].f?h++:f++],l=t[h!=u&&t[h].f<t[f].f?h++:f++],t[u++]={s:-1,f:c.f+l.f,l:c,r:l};for(var d=s[0].s,n=1;n<r;++n)s[n].s>d&&(d=s[n].s);var m=new Pn(d+1),v=ch(t[u-1],m,0);if(v>e){var n=0,g=0,p=v-e,_=1<<p;for(s.sort(function(A,C){return m[C.s]-m[A.s]||A.f-C.f});n<r;++n){var y=s[n].s;if(m[y]>e)g+=_-(1<<v-m[y]),m[y]=e;else break}for(g>>=p;g>0;){var x=s[n].s;m[x]<e?g-=1<<e-m[x]++-1:++n}for(;n>=0&&g;--n){var P=s[n].s;m[P]==e&&(--m[P],++g)}v=e}return{t:new Ye(m),l:v}},ch=function(i,e,t){return i.s==-1?Math.max(ch(i.l,e,t+1),ch(i.r,e,t+1)):e[i.s]=t},jd=function(i){for(var e=i.length;e&&!i[--e];);for(var t=new Pn(++e),n=0,r=i[0],s=1,o=function(c){t[n++]=c},a=1;a<=e;++a)if(i[a]==r&&a!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=i[a]}return{c:t.subarray(0,n),n:e}},Do=function(i,e){for(var t=0,n=0;n<e.length;++n)t+=i[n]*e[n];return t},dh=function(i,e,t){var n=t.length,r=Bo(e+2);i[r]=n,i[r+1]=n>>8,i[r+2]=i[r]^255,i[r+3]=i[r+1]^255;for(var s=0;s<n;++s)i[r+s+4]=t[s];return(r+4+n)*8},$d=function(i,e,t,n,r,s,o,a,c,l,h){zi(e,h++,t),++r[256];for(var u=oh(r,15),f=u.t,d=u.l,m=oh(s,15),v=m.t,g=m.l,p=jd(f),_=p.c,y=p.n,x=jd(v),P=x.c,E=x.n,A=new Pn(19),C=0;C<_.length;++C)++A[_[C]&31];for(var C=0;C<P.length;++C)++A[P[C]&31];for(var S=oh(A,7),M=S.t,L=S.l,z=19;z>4&&!M[Za[z-1]];--z);var k=l+5<<3,B=Do(r,_r)+Do(s,Uo)+o,q=Do(r,f)+Do(s,v)+o+14+3*z+Do(A,M)+2*A[16]+3*A[17]+7*A[18];if(c>=0&&k<=B&&k<=q)return dh(e,h,i.subarray(c,c+l));var V,j,H,te;if(zi(e,h,1+(q<B)),h+=2,q<B){V=si(f,d,0),j=f,H=si(v,g,0),te=v;var ue=si(M,L,0);zi(e,h,y-257),zi(e,h+5,E-1),zi(e,h+10,z-4),h+=14;for(var C=0;C<z;++C)zi(e,h+3*C,M[Za[C]]);h+=3*z;for(var fe=[_,P],Oe=0;Oe<2;++Oe)for(var Xe=fe[Oe],C=0;C<Xe.length;++C){var Y=Xe[C]&31;zi(e,h,ue[Y]),h+=M[Y],Y>15&&(zi(e,h,Xe[C]>>5&127),h+=Xe[C]>>12)}}else V=Sg,j=_r,H=wg,te=Uo;for(var C=0;C<a;++C){var J=n[C];if(J>255){var Y=J>>18&31;Lo(e,h,V[Y+257]),h+=j[Y+257],Y>7&&(zi(e,h,J>>23&31),h+=Oo[Y]);var ge=J&31;Lo(e,h,H[ge]),h+=te[ge],ge>3&&(Lo(e,h,J>>5&8191),h+=zo[ge])}else Lo(e,h,V[J]),h+=j[J]}return Lo(e,h,V[256]),h+j[256]},Eg=new Ja([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),yr=new Ye(0),Rg=function(i,e,t,n,r,s){var o=s.z==null?i.length:s.z,a=new Ye(n+o+5*(1+Math.ceil(o/7e3))+r),c=a.subarray(n,a.length-r),l=s.l,h=(s.r||0)&7,u=s.w||0;if(e){h&&(c[0]=s.r>>3);for(var f=Eg[e-1],d=f>>13,m=f&8191,v=(1<<t)-1,g=s.p||new Pn(32768),p=s.h||new Pn(v+1),_=Math.ceil(t/3),y=2*_,x=function(Ae){return(i[Ae]^i[Ae+1]<<_^i[Ae+2]<<y)&v},P=new Ja(25e3),E=new Pn(288),A=new Pn(32),C=0,S=0,M=s.i||0,L=0,z=u;M+2<o;++M){var k=x(M),B=M&32767,q=p[k];if(g[B]=q,p[k]=B,u<=M){var V=o-M;if((C>7e3||L>24576)&&(V>423||!l)){h=$d(i,c,0,P,E,A,S,L,z,M-z,h),L=C=S=0,z=M;for(var j=0;j<286;++j)E[j]=0;for(var j=0;j<30;++j)A[j]=0}var H=2,te=0,ue=m,fe=B-q&32767;if(V>2&&k==x(M-fe))for(var Oe=Math.min(d,V)-1,Xe=Math.min(32767,M),Y=Math.min(258,V);fe<=Xe&&--ue&&B!=q;){if(i[M+H]==i[M+H-fe]){for(var J=0;J<Y&&i[M+J]==i[M+J-fe];++J);if(J>H){if(H=J,te=fe,J>Oe)break;for(var ge=Math.min(fe,J-2),ae=0,j=0;j<ge;++j){var Re=M-fe+j&32767,ke=g[Re],ze=Re-ke&32767;ze>ae&&(ae=ze,q=Re)}}}B=q,q=g[B],fe+=B-q&32767}if(te){P[L++]=268435456|ah[H]<<18|Zd[te];var st=ah[H]&31,Q=Zd[te]&31;S+=Oo[st]+zo[Q],++E[257+st],++A[Q],u=M+H,++C}else P[L++]=i[M],++E[i[M]]}}for(M=Math.max(M,u);M<o;++M)P[L++]=i[M],++E[i[M]];h=$d(i,c,l,P,E,A,S,L,z,M-z,h),l||(s.r=h&7|c[h/8|0]<<3,h-=7,s.h=p,s.p=g,s.i=M)}else{for(var se=Math.max(o,u+l),M=u;M<se;M+=65535){var D=M+65535;D>=o&&(c[h/8|0]=l,D=o),h=dh(c,h+1,i.subarray(M,D))}s.i=o}return ai(a,0,n+Bo(h)+r)},Cg=(function(){for(var i=new Int32Array(256),e=0;e<256;++e){for(var t=e,n=9;--n;)t=(t&1&&-306674912)^t>>>1;i[e]=t}return i})(),ko=function(){var i=-1;return{p:function(e){for(var t=i,n=0;n<e.length;++n)t=Cg[t&255^e[n]]^t>>>8;i=t},d:function(){return~i}}},ph=function(){var i=1,e=0;return{p:function(t){for(var n=i,r=e,s=t.length|0,o=0;o!=s;){for(var a=Math.min(o+2655,s);o<a;++o)r+=n+=t[o];n=(n&65535)+15*(n>>16),r=(r&65535)+15*(r>>16)}i=n,e=r},d:function(){return i%=65521,e%=65521,(i&255)<<24|(i&65280)<<8|(e&255)<<8|e>>8}}},ws=function(i,e,t,n,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new Ye(s.length+i.length);o.set(s),o.set(i,s.length),i=o,r.w=s.length}return Rg(i,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+e.mem,t,n,r)},Vo=function(i,e){var t={};for(var n in i)t[n]=i[n];for(var n in e)t[n]=e[n];return t},pw=function(i,e,t){for(var n=i(),r=i.toString(),s=r.slice(r.indexOf("[")+1,r.lastIndexOf("]")).replace(/\s+/g,"").split(","),o=0;o<n.length;++o){var a=n[o],c=s[o];if(typeof a=="function"){e+=";"+c+"=";var l=a.toString();if(a.prototype)if(l.indexOf("[native code]")!=-1){var h=l.indexOf(" ",8)+1;e+=l.slice(h,l.indexOf("(",h))}else{e+=l;for(var u in a.prototype)e+=";"+c+".prototype."+u+"="+a.prototype[u].toString()}else e+=l}else t[c]=a}return e},ih=[],Ig=function(i,e,t,n,r){if(!ih[n]){for(var s="",o={},a=0;a<i.length;++a)s=pw(i[a],s,o);ih[n]={c:s,e:o}}var c=Vo({},ih[n].e);return fw(ih[n].c+";$x$="+t.toString()+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];"+e+"}",n,c,r)},Ho=function(){return[Ye,Pn,Ja,Oo,zo,Za,rp,Mg,bg,Tg,ja,Ag,si,rh,ri,sh,Bo,ai,be,Qa,qo,$r,sp]},Go=function(){return[Ye,Pn,Ja,Oo,zo,Za,ah,Zd,Sg,_r,wg,Uo,ja,Eg,yr,si,zi,Lo,oh,ch,jd,Do,dh,$d,Bo,ai,Rg,ws,ec,$r]},Pg=function(){return[op,cp,mt,ko,Cg]},Lg=function(){return[ap,Ng]},Dg=function(){return[lp,mt,ph]},Ug=function(){return[hp]},$r=function(i){return postMessage(i,[i.buffer])},sp=function(i){return i&&{out:i.size&&new Ye(i.size),dictionary:i.dictionary}},Wo=function(i,e,t,n,r,s){var o=Ig(t,"onmessage=$x$",n,r,function(a,c){o.terminate(),s(a,c)});return o.postMessage([i,e],e.consume?[i.buffer]:[]),function(){o.terminate()}},Xo=function(i,e,t,n,r,s,o){var a=0,c=Ig(i,"var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}",n,r,function(l,h){e.ondata||be(5),l?(c.terminate(),e.ondata(l,null,null)):Array.isArray(h)?h.length==1?(e.queuedSize-=h[0],e.ondrain&&e.ondrain(h[0]),a==3&&!e.queuedSize&&c.terminate()):(h[1]&&(a|=2),e.ondata(l,h[0],h[1])):o(h)});c.postMessage(t),e.queuedSize=0,e.push=function(l,h){e.ondata||be(5),a&&e.ondata(be(4,0,1),null,null),e.queuedSize+=l.length,h&&(a|=1),c.postMessage([l,h],Object.prototype.toString.call(l.buffer)=="[object ArrayBuffer]"?[l.buffer]:[])},e.terminate=function(){c.terminate()},s&&(e.flush=function(l){c.postMessage([0,l])})},In=function(i,e){return i[e]|i[e+1]<<8},kt=function(i,e){return(i[e]|i[e+1]<<8|i[e+2]<<16|i[e+3]<<24)>>>0},Ss=function(i,e){return kt(i,e)+kt(i,e+4)*4294967296},mt=function(i,e,t){for(;t;++e)i[e]=t,t>>>=8},Bi=function(i,e,t){for(;t;++e)t-=i[e]=t%256,t/=256},op=function(i,e){var t=e.filename;if(i[0]=31,i[1]=139,i[2]=8,i[8]=e.level<2?4:e.level==9?2:0,i[9]=3,e.mtime!=0&&mt(i,4,Math.floor(new Date(e.mtime||Date.now())/1e3)),t){i[3]=8;for(var n=0;n<=t.length;++n)i[n+10]=t.charCodeAt(n)}},ap=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&be(6,"invalid gzip data");var e=i[3],t=10;e&4&&(t+=(i[10]|i[11]<<8)+2);for(var n=(e>>3&1)+(e>>4&1);n>0;n-=!i[t++]);return t+(e&2)},Ng=function(i){var e=i.length;return(i[e-4]|i[e-3]<<8|i[e-2]<<16|i[e-1]<<24)>>>0},cp=function(i){return 10+(i.filename?i.filename.length+1:0)},lp=function(i,e){var t=e.level,n=t==0?0:t<6?1:t==9?3:2;if(i[0]=120,i[1]=n<<6|(e.dictionary&&32),i[1]|=31-(i[0]<<8|i[1])%31,e.dictionary){var r=ph();r.p(e.dictionary),mt(i,2,r.d())}},hp=function(i,e){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&be(6,"invalid zlib data"),(i[1]>>5&1)==+!e&&be(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};oi=(function(){function i(e,t){if(typeof e=="function"&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,z:0},this.b=new Ye(98304),this.o.dictionary){var n=this.o.dictionary.subarray(-32768);this.b.set(n),this.s.z=this.s.w=n.length}}return i.prototype.p=function(e,t){this.ondata(ws(e,this.o,0,0,this.s),t)},i.prototype.push=function(e,t){this.ondata||be(5),this.s.l&&be(4);var n=e.length+this.s.z;if(n>this.b.length){if(n>2*this.b.length-32768){var r=new Ye(n&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var s=this.b.length-this.s.z;this.b.set(e.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(s),32768),this.s.z=e.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2),t&&(this.s=this.o={l:1},this.b=yr)},i.prototype.flush=function(e){if(this.ondata||be(5),this.s.l&&be(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,e){var t=new Ye(6);t[0]=this.s.r>>3;var n=dh(t,(this.s.r&7)+1,yr);this.s.r=0,this.ondata(t.subarray(0,n>>3),!1)}},i})(),Fg=(function(){function i(e,t){Xo([Go,function(){return[oi]}],this,Ts.call(this,e,t),function(n){return new oi(n)},6,1)}return i})();Ln=(function(){function i(e,t){typeof e=="function"&&(t=e,e={}),this.ondata=t;var n=e&&e.dictionary&&e.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new Ye(32768),this.p=new Ye(0),n&&this.o.set(n)}return i.prototype.e=function(e){if(this.ondata||be(5),this.d&&be(4),!this.p.length)this.p=e;else if(e.length){var t=new Ye(this.p.length+e.length);t.set(this.p),t.set(e,this.p.length),this.p=t}},i.prototype.c=function(e){this.s.i=+(this.d=e||!1);var t=this.s.b,n=Qa(this.p,this.s,this.o);if(this.ondata(ai(n,t,this.s.b),this.d),this.o=new Ye(n.buffer,n.byteOffset),this.s.b>262144){var r=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new Ye(524288)),this.o.set(r),this.s.b=32768}this.p=ai(this.p,this.s.p/8|0),this.s.p&=7},i.prototype.push=function(e,t){this.e(e),this.c(t)},i})(),up=(function(){function i(e,t){Xo([Ho,function(){return[Ln]}],this,Ts.call(this,e,t),function(n){return new Ln(n)},7,0)}return i})();Kd=(function(){function i(e,t){this.c=ko(),this.l=0,this.v=1,oi.call(this,e,t)}return i.prototype.push=function(e,t){this.c.p(e),this.l+=e.length,oi.prototype.push.call(this,e,t)},i.prototype.p=function(e,t){var n=ws(e,this.o,this.v&&cp(this.o),t&&8,this.s);this.v&&(op(n,this.o),this.v=0),t&&(mt(n,n.length-8,this.c.d()),mt(n,n.length-4,this.l)),this.ondata(n,t)},i.prototype.flush=function(e){oi.prototype.flush.call(this,e)},i})(),mw=(function(){function i(e,t){Xo([Go,Pg,function(){return[oi,Kd]}],this,Ts.call(this,e,t),function(n){return new Kd(n)},8,1)}return i})();lh=(function(){function i(e,t){this.v=1,this.r=0,Ln.call(this,e,t)}return i.prototype.push=function(e,t){for(;;){if(Ln.prototype.e.call(this,e),this.r+=e.length,this.v){var n=this.p.subarray(this.v-1),r=n.length>3?ap(n):4;if(r>n.length){if(!t)return}else this.v>1&&this.onmember&&this.onmember(this.r-n.length);this.p=n.subarray(r),this.v=0}if(Ln.prototype.c.call(this,0),!this.s.f||this.s.l)break;this.v=Bo(this.s.p)+9,this.s={i:0},this.o=new Ye(0),e=new Ye(0)}t&&Ln.prototype.c.call(this,t)},i})(),zg=(function(){function i(e,t){var n=this;Xo([Ho,Lg,function(){return[Ln,lh]}],this,Ts.call(this,e,t),function(r){var s=new lh(r);return s.onmember=function(o){return postMessage(o)},s},9,0,function(r){return n.onmember&&n.onmember(r)})}return i})();Qd=(function(){function i(e,t){this.c=ph(),this.v=1,oi.call(this,e,t)}return i.prototype.push=function(e,t){this.c.p(e),oi.prototype.push.call(this,e,t)},i.prototype.p=function(e,t){var n=ws(e,this.o,this.v&&(this.o.dictionary?6:2),t&&4,this.s);this.v&&(lp(n,this.o),this.v=0),t&&mt(n,n.length-4,this.c.d()),this.ondata(n,t)},i.prototype.flush=function(e){oi.prototype.flush.call(this,e)},i})(),vw=(function(){function i(e,t){Xo([Go,Dg,function(){return[oi,Qd]}],this,Ts.call(this,e,t),function(n){return new Qd(n)},10,1)}return i})();uh=(function(){function i(e,t){Ln.call(this,e,t),this.v=e&&e.dictionary?2:1}return i.prototype.push=function(e,t){if(Ln.prototype.e.call(this,e),this.v){if(this.p.length<6&&!t)return;this.p=this.p.subarray(hp(this.p,this.v-1)),this.v=0}t&&(this.p.length<4&&be(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),Ln.prototype.c.call(this,t)},i})(),kg=(function(){function i(e,t){Xo([Ho,Ug,function(){return[Ln,uh]}],this,Ts.call(this,e,t),function(n){return new uh(n)},11,0)}return i})();tp=(function(){function i(e,t){this.o=Ts.call(this,e,t)||{},this.G=lh,this.I=Ln,this.Z=uh}return i.prototype.i=function(){var e=this;this.s.ondata=function(t,n){e.ondata(t,n)}},i.prototype.push=function(e,t){if(this.ondata||be(5),this.s)this.s.push(e,t);else{if(this.p&&this.p.length){var n=new Ye(this.p.length+e.length);n.set(this.p),n.set(e,this.p.length),this.p=n}else this.p=e;(this.p.length>2||t)&&(this.s=this.p[0]==31&&this.p[1]==139&&this.p[2]==8?new this.G(this.o):(this.p[0]&15)!=8||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,t),this.p=null)}},i})(),yw=(function(){function i(e,t){tp.call(this,e,t),this.queuedSize=0,this.G=zg,this.I=up,this.Z=kg}return i.prototype.i=function(){var e=this;this.s.ondata=function(t,n,r){e.ondata(t,n,r)},this.s.ondrain=function(t){e.queuedSize-=t,e.ondrain&&e.ondrain(t)}},i.prototype.push=function(e,t){this.queuedSize+=e.length,tp.prototype.push.call(this,e,t)},i})();dp=function(i,e,t,n){for(var r in i){var s=i[r],o=e+r,a=n;Array.isArray(s)&&(a=Vo(n,s[1]),s=s[0]),ArrayBuffer.isView(s)?t[o]=[s,a]:(t[o+="/"]=[new Ye(0),a],dp(s,o,t,n))}},vg=typeof TextEncoder<"u"&&new TextEncoder,np=typeof TextDecoder<"u"&&new TextDecoder,Hg=0;try{np.decode(yr,{stream:!0}),Hg=1}catch{}Gg=function(i){for(var e="",t=0;;){var n=i[t++],r=(n>127)+(n>223)+(n>239);if(t+r>i.length)return{s:e,r:ai(i,t-1)};r?r==3?(n=((n&15)<<18|(i[t++]&63)<<12|(i[t++]&63)<<6|i[t++]&63)-65536,e+=String.fromCharCode(55296|n>>10,56320|n&1023)):r&1?e+=String.fromCharCode((n&31)<<6|i[t++]&63):e+=String.fromCharCode((n&15)<<12|(i[t++]&63)<<6|i[t++]&63):e+=String.fromCharCode(n)}},Sw=(function(){function i(e){this.ondata=e,Hg?this.t=new TextDecoder:this.p=yr}return i.prototype.push=function(e,t){if(this.ondata||be(5),t=!!t,this.t){this.ondata(this.t.decode(e,{stream:!0}),t),t&&(this.t.decode().length&&be(8),this.t=null);return}this.p||be(4);var n=new Ye(this.p.length+e.length);n.set(this.p),n.set(e,this.p.length);var r=Gg(n),s=r.s,o=r.r;t?(o.length&&be(8),this.p=null):this.p=o,this.ondata(s,t)},i})(),bw=(function(){function i(e){this.ondata=e,this.p=""}return i.prototype.push=function(e,t){if(this.ondata||be(5),this.d&&be(4),e=this.p+e,e&&!t){var n=e.length-((e.charCodeAt(e.length-1)&64512)==55296);this.p=e.slice(n),e=e.slice(0,n)}this.ondata(jr(e),this.d=t||!1)},i})();Wg=function(i){return i==1?3:i<6?2:i==9?1:0},Xg=function(i,e){return e+30+In(i,e+26)+In(i,e+28)},qg=function(i,e,t){return e?ip(i):t?t(i):ip(i,!0)},Yg=function(i){return new Date((i>>25)+1980,(i>>21&15)-1,i>>16&31,i>>11&31,i>>5&63,(i&31)<<1)},Zg=function(i,e,t){var n=In(i,e+28),r=In(i,e+30),s=qg(i.subarray(e+46,e+46+n),In(i,e+8)&2048,t),o=e+46+n,a=jg(i,o,r,kt(i,e+20),kt(i,e+24),kt(i,e+42)),c=a[0],l=a[1],h=a[2];return[In(i,e+10),Yg(kt(i,e+12)),c,l,s,o+r+In(i,e+32),kt(i,e+38),h]},jg=function(i,e,t,n,r,s){var o=n==4294967295,a=r==4294967295,c=s==4294967295,l=e+t,h=o+a+c;if(h){for(;e+4<l;e+=4+In(i,e+2))if(In(i,e)==1)return[o?Ss(i,e+4+8*a):n,a?Ss(i,e+4):r,c?Ss(i,e+4+8*(a+o)):s,1]}return[n,r,s,0]},$a=function(i){var e=0;if(i)for(var t in i){var n=i[t].length;e+=n+4}return e>65535&&be(9),e},No=function(i,e,t){return Math.max(i,e,t)>4294967295?t<0?20:28:0},Fo=function(i,e,t,n,r,s,o,a){var c=n.length,l=a&&a.length,h=t.extra,u=t.size;h&&h[1]&&be(9),mt(i,e,o>=0?33639248:67324752),e+=4,o>=0&&(i[e++]=20,i[e++]=t.os),i[e]=20,e+=2,i[e++]=t.flag<<1|(s<0&&8),i[e++]=r&&8,i[e++]=t.compression,i[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),d=f.getFullYear()-1980;if((d<0||d>119)&&be(10),mt(i,e,d<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,s>=0){var m=No(u,s,o);if(m){var v=new Ye(m-4);h=Vo(h||{},{1:v}),Bi(v,0,u),Bi(v,8,s),o>=0&&(Bi(v,16,o),o=4294967295),u=s=4294967295}mt(i,e,t.crc),mt(i,e+4,s),mt(i,e+8,u)}mt(i,e+12,c),mt(i,e+14,$a(h)),e+=16,o>=0&&(mt(i,e,l),mt(i,e+6,t.attrs),mt(i,e+10,o),e+=14),i.set(n,e),e+=c;for(var g in h){var p=h[g],_=p.length;mt(i,e,+g),mt(i,e+2,_),i.set(p,e+4),e+=4+_}return l&&(i.set(a,e),e+=l),e},pp=function(i,e){return i>65535||e>4294967295?98:22},mp=function(i,e,t,n,r,s){(n>65535||s>4294967295)&&(mt(i,e,101075792),i[e+4]=44,i[e+12]=i[e+14]=45,Bi(i,e+24,n),Bi(i,e+32,n),Bi(i,e+40,r),Bi(i,e+48,s),mt(i,e+56,117853008),Bi(i,e+64,e+t),i[e+72]=1,n=65535,r=s=4294967295,e+=76),mt(i,e,101010256),mt(i,e+8,n),mt(i,e+10,n),mt(i,e+12,r),mt(i,e+16,s)},Ka=(function(){function i(e){this.filename=e,this.c=ko(),this.size=0,this.compression=0}return i.prototype.process=function(e,t){this.ondata(null,e,t)},i.prototype.push=function(e,t){this.ondata||be(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},i})(),ww=(function(){function i(e,t){var n=this;t||(t={}),Ka.call(this,e),this.d=new oi(t,function(r,s){n.ondata(null,r,s)}),this.compression=8,this.flag=Wg(t.level)}return i.prototype.process=function(e,t){try{this.d.push(e,t)}catch(n){this.ondata(n,null,null)}},i.prototype.push=function(e,t){Ka.prototype.push.call(this,e,t)},i})(),Tw=(function(){function i(e,t){var n=this;t||(t={}),Ka.call(this,e),this.d=new Fg(t,function(r,s,o){n.ondata(r,s,o)}),this.compression=8,this.flag=Wg(t.level),this.terminate=this.d.terminate}return i.prototype.process=function(e,t){this.d.push(e,t)},i.prototype.push=function(e,t){Ka.prototype.push.call(this,e,t)},i})(),Aw=(function(){function i(e){this.ondata=e,this.u=[],this.d=1}return i.prototype.add=function(e){var t=this;this.ondata||be(5);try{this.d&2&&be(4+(this.d&1)*8);var n=jr(e.filename),r=n.length,s=e.comment,o=s&&jr(s),a=o?o.length:0,c=r!=e.filename.length||o&&s.length!=a,l=r+$a(e.extra)+30;r>65535&&be(11),a>65535&&be(15);var h=new Ye(l);Fo(h,0,e,n,c,-1,-1);var u=[h],f=function(){for(var p=0,_=u;p<_.length;p++){var y=_[p];t.ondata(null,y,!1)}u=[]},d=this.d;this.d=0;var m=this.u.length,v=Vo(e,{f:n,u:c,o,t:function(){e.terminate&&e.terminate()},r:function(){if(f(),d){var p=t.u[m+1];p?bs(p.r):t.d=1}d=1}}),g=0;e.ondata=function(p,_,y){if(p)t.ondata(p,_,y),t.terminate();else if(g+=_.length,u.push(_),y){var x=Math.max(g,e.size)>4294967295,P=new Ye(x?24:16);mt(P,0,134695760),mt(P,4,e.crc),Bi(P,8,g),Bi(P,x?16:12,e.size),u.push(P),v.c=g,v.b=l+g+P.length,v.crc=e.crc,v.size=e.size,d&&v.r(),d=1}else d&&f()},this.u.push(v)}catch(p){this.ondata(p,null,null)}},i.prototype.end=function(){var e=this;if(this.d&2){this.ondata(be(4+(this.d&1)*8,0,1),null,null);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},i.prototype.e=function(){for(var e=0,t=0,n=0,r=0,s=0,o=this.u;s<o.length;s++){var a=o[s];n+=46+a.f.length+$a(a.extra)+No(a.size,a.c,r)+(a.o?a.o.length:0),r+=a.b}for(var c=new Ye(n+pp(this.u.length,r)),l=0,h=this.u;l<h.length;l++){var a=h[l];e=Fo(c,e,a,a.f,a.u,a.c,t,a.o),t+=a.b}mp(c,e,r,this.u.length,n,t),this.ondata(null,c,!0),this.d=2},i.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++){var n=t[e];n.t()}this.d=2},i})();$g=(function(){function i(){}return i.prototype.push=function(e,t){this.ondata(null,e,t)},i.compression=0,i})(),Cw=(function(){function i(){var e=this;this.i=new Ln(function(t,n){e.ondata(null,t,n)})}return i.prototype.push=function(e,t){try{this.i.push(e,t)}catch(n){this.ondata(n,null,null)}},i.compression=8,i})(),Iw=(function(){function i(e,t){var n=this;t<32e4?this.i=new Ln(function(r,s){n.ondata(null,r,s)}):(this.i=new up(function(r,s,o){n.ondata(r,s,o)}),this.terminate=this.i.terminate)}return i.prototype.push=function(e,t){this.i.terminate&&(e=ai(e,0));try{this.i.push(e,t)}catch(n){this.ondata(n,null,null)}},i.compression=8,i})(),Pw=(function(){function i(e){this.onfile=e,this.k=[[]],this.o={0:$g},this.c=0,this.p=yr}return i.prototype.push=function(e,t){var n=this;for(this.onfile||be(5),this.p||be(4);;)if(this.c>0){var r=Math.min(this.c,e.length),s=e.subarray(0,r);if(this.c-=r,this.d?this.d.push(s,!this.c):this.k[0].push(s),e=e.subarray(r),!e.length)break}else{var o=0,a=0,c=void 0,l=void 0;this.p.length?e.length?(l=new Ye(this.p.length+e.length),l.set(this.p),l.set(e,this.p.length)):l=this.p:l=e;for(var h=l.length,u=this.c,f=u&&this.d,d=function(){var p=kt(l,a);if(p==67324752){o=1,c=a,m.d=null,m.c=0;var _=In(l,a+6),y=In(l,a+8),x=_&2048,P=_&8,E=In(l,a+26),A=In(l,a+28);if(h>a+30+E+A){var C=[];m.k[1]=m.k[0],m.k[0]=C,o=2;var S=Yg(kt(l,a+10)),M=kt(l,a+18),L=kt(l,a+22),z=qg(l.subarray(a+30,a+=30+E),x,m.filenameDecoder),k=jg(l,a,A,M,L,0),B=k[0],q=k[1],V=k[3];P&&(B=-1-V),a+=A,m.c=B;var j,H={name:z,compression:y,mtime:S,start:function(){if(H.ondata||be(5),!B)H.ondata(null,yr,!0);else{var te=n.o[y];te||H.ondata(be(14,"unknown compression type "+y,1),null,null),j=B<0?new te(z):new te(z,B,q),j.ondata=function(Xe,Y,J){H.ondata(Xe,Y,J)};for(var ue=0,fe=C;ue<fe.length;ue++){var Oe=fe[ue];j.push(Oe,!1)}n.k[0]==C&&n.c?n.d=j:j.push(yr,!0)}},terminate:function(){j&&j.terminate&&j.terminate()}};B>=0&&(H.size=B,H.originalSize=q),m.onfile(H)}return"break"}else if(u){if(p==134695760)return c=a+=12+(u==-2&&8),o=3,m.c=0,"break";if(p==33639248)return c=a,o=3,m.c=0,"break"}},m=this;a<h-4;++a){var v=d();if(v==="break")break}if(this.p=yr,u<0){var g=o?l.subarray(0,c-12-(u==-2&&8)-(kt(l,c-16)==134695760&&4)):l.subarray(0,a);f?f.push(g,!!o):this.k[+(o==2)].push(g)}if(e=l.subarray(a),o<2){this.p=e;break}}t&&(this.c&&be(13),this.p=null)},i.prototype.register=function(e){this.o[e.compression]=e},i})(),bs=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(i){i()}});var dx=0,dm=1,px=2;var D0=1,mx=2,er=3,Ui=0,_n=1,Dt=2,Li=0,no=1,Si=2,pm=3,mm=4,Wr=5,ms=100,gx=101,vx=102,xx=103,yx=104,_x=200,Xr=201,Mx=202,Sx=203,Eu=204,Ni=205,bx=206,wx=207,Tx=208,Ax=209,Ex=210,Rx=211,Cx=212,Ix=213,Px=214,Ru=0,Cu=1,Iu=2,oo=3,Pu=4,Lu=5,Du=6,Uu=7,jf=0,Lx=1,Dx=2,Di=0,$f=1,Kf=2,Jf=3,Qf=4,Ux=5,ed=6,td=7,gm="attached",Nx="detached",U0=300,ao=301,co=302,Nu=303,Fu=304,Gl=306,or=1e3,ir=1001,Ea=1002,Zt=1003,nd=1004;var Ks=1005;var Qt=1006,_a=1007;var qn=1008;var ar=1009,N0=1010,F0=1011,Ra=1012,id=1013,cr=1014,Mi=1015,Cn=1016,rd=1017,sd=1018,lo=1020,O0=35902,z0=1021,B0=1022,zn=1023,k0=1024,V0=1025,io=1026,ho=1027,Ro=1028,od=1029,H0=1030,ad=1031;var cd=1033,sl=33776,ol=33777,al=33778,cl=33779,Ou=35840,zu=35841,Bu=35842,ku=35843,Vu=36196,Hu=37492,Gu=37496,Wu=37808,Xu=37809,qu=37810,Yu=37811,Zu=37812,ju=37813,$u=37814,Ku=37815,Ju=37816,Qu=37817,ef=37818,tf=37819,nf=37820,rf=37821,ll=36492,sf=36494,of=36495,G0=36283,af=36284,cf=36285,lf=36286,Fx=2200,Ox=2201,zx=2202,uo=2300,fo=2301,qh=2302,Js=2400,Qs=2401,hl=2402,ld=2500,Bx=2501,W0=0,Wl=1,Wa=2,kx=3200,Vx=3201;var hd=0,Hx=1,On="",cn="srgb",ln="srgb-linear",Xl="linear",yt="srgb";var Fs=7680;var vm=519,Gx=512,Wx=513,Xx=514,X0=515,qx=516,Yx=517,Zx=518,jx=519,hf=35044,ql=35048;var xm="300 es",rr=2e3,ul=2001,lr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let r=this._listeners[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ym=1234567,Ma=Math.PI/180,po=180/Math.PI;function Qn(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]).toLowerCase()}function Kt(i,e,t){return Math.max(e,Math.min(t,i))}function ud(i,e){return(i%e+e)%e}function $x(i,e,t,n,r){return n+(i-e)*(r-n)/(t-e)}function Kx(i,e,t){return i!==e?(t-i)/(e-i):0}function Sa(i,e,t){return(1-t)*i+t*e}function Jx(i,e,t,n){return Sa(i,e,1-Math.exp(-t*n))}function Qx(i,e=1){return e-Math.abs(ud(i,e*2)-e)}function ey(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function ty(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function ny(i,e){return i+Math.floor(Math.random()*(e-i+1))}function iy(i,e){return i+Math.random()*(e-i)}function ry(i){return i*(.5-Math.random())}function sy(i){i!==void 0&&(ym=i);let e=ym+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function oy(i){return i*Ma}function ay(i){return i*po}function cy(i){return(i&i-1)===0&&i!==0}function ly(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function hy(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function uy(i,e,t,n,r){let s=Math.cos,o=Math.sin,a=s(t/2),c=o(t/2),l=s((e+n)/2),h=o((e+n)/2),u=s((e-n)/2),f=o((e-n)/2),d=s((n-e)/2),m=o((n-e)/2);switch(r){case"XYX":i.set(a*h,c*u,c*f,a*l);break;case"YZY":i.set(c*f,a*h,c*u,a*l);break;case"ZXZ":i.set(c*u,c*f,a*h,a*l);break;case"XZX":i.set(a*h,c*m,c*d,a*l);break;case"YXY":i.set(c*d,a*h,c*m,a*l);break;case"ZYZ":i.set(c*m,c*d,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function _i(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function St(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var q0={DEG2RAD:Ma,RAD2DEG:po,generateUUID:Qn,clamp:Kt,euclideanModulo:ud,mapLinear:$x,inverseLerp:Kx,lerp:Sa,damp:Jx,pingpong:Qx,smoothstep:ey,smootherstep:ty,randInt:ny,randFloat:iy,randFloatSpread:ry,seededRandom:sy,degToRad:oy,radToDeg:ay,isPowerOfTwo:cy,ceilPowerOfTwo:ly,floorPowerOfTwo:hy,setQuaternionFromProperEuler:uy,normalize:St,denormalize:_i},ie=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},et=class i{constructor(e,t,n,r,s,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l)}set(e,t,n,r,s,o,a,c,l){let h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=t,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],u=n[7],f=n[2],d=n[5],m=n[8],v=r[0],g=r[3],p=r[6],_=r[1],y=r[4],x=r[7],P=r[2],E=r[5],A=r[8];return s[0]=o*v+a*_+c*P,s[3]=o*g+a*y+c*E,s[6]=o*p+a*x+c*A,s[1]=l*v+h*_+u*P,s[4]=l*g+h*y+u*E,s[7]=l*p+h*x+u*A,s[2]=f*v+d*_+m*P,s[5]=f*g+d*y+m*E,s[8]=f*p+d*x+m*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8];return t*o*h-t*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=h*o-a*l,f=a*c-h*s,d=l*s-o*c,m=t*u+n*f+r*d;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/m;return e[0]=u*v,e[1]=(r*l-h*n)*v,e[2]=(a*n-r*o)*v,e[3]=f*v,e[4]=(h*t-r*c)*v,e[5]=(r*s-a*t)*v,e[6]=d*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-r*l,r*c,-r*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Yh.makeScale(e,t)),this}rotate(e){return this.premultiply(Yh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Yh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Yh=new et;function Y0(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Ca(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function fy(){let i=Ca("canvas");return i.style.display="block",i}var _m={};function xa(i){i in _m||(_m[i]=!0,console.warn(i))}function dy(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}function py(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function my(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var it={enabled:!0,workingColorSpace:ln,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===yt&&(i.r=sr(i.r),i.g=sr(i.g),i.b=sr(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===yt&&(i.r=ro(i.r),i.g=ro(i.g),i.b=ro(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===On?Xl:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ro(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mm=[.64,.33,.3,.6,.15,.06],Sm=[.2126,.7152,.0722],bm=[.3127,.329],wm=new et().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tm=new et().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);it.define({[ln]:{primaries:Mm,whitePoint:bm,transfer:Xl,toXYZ:wm,fromXYZ:Tm,luminanceCoefficients:Sm,workingColorSpaceConfig:{unpackColorSpace:cn},outputColorSpaceConfig:{drawingBufferColorSpace:cn}},[cn]:{primaries:Mm,whitePoint:bm,transfer:yt,toXYZ:wm,fromXYZ:Tm,luminanceCoefficients:Sm,outputColorSpaceConfig:{drawingBufferColorSpace:cn}}});var Os,uf=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Os===void 0&&(Os=Ca("canvas")),Os.width=e.width,Os.height=e.height;let n=Os.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Os}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ca("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=sr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(sr(t[n]/255)*255):t[n]=sr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},gy=0,fl=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:gy++}),this.uuid=Qn(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Zh(r[o].image)):s.push(Zh(r[o]))}else s=Zh(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Zh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uf.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var vy=0,en=class i extends lr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=ir,r=ir,s=Qt,o=qn,a=zn,c=ar,l=i.DEFAULT_ANISOTROPY,h=On){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:vy++}),this.uuid=Qn(),this.name="",this.source=new fl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new et,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==U0)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case or:e.x=e.x-Math.floor(e.x);break;case ir:e.x=e.x<0?0:1;break;case Ea:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case or:e.y=e.y-Math.floor(e.y);break;case ir:e.y=e.y<0?0:1;break;case Ea:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=U0;en.DEFAULT_ANISOTROPY=1;var ft=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,c=e.elements,l=c[0],h=c[4],u=c[8],f=c[1],d=c[5],m=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(m+g)<.1&&Math.abs(l+d+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,x=(d+1)/2,P=(p+1)/2,E=(h+f)/4,A=(u+v)/4,C=(m+g)/4;return y>x&&y>P?y<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(y),r=E/n,s=A/n):x>P?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=E/r,s=C/r):P<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(P),n=A/s,r=C/s),this.set(n,r,s,t),this}let _=Math.sqrt((g-m)*(g-m)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((l+d+p-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ff=class extends lr{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t);let r={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let s=new en(r,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);s.flipY=!1,s.generateMipmaps=n.generateMipmaps,s.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,r=e.textures.length;n<r;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new fl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},tn=class extends ff{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mo=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var df=class extends en{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Zt,this.minFilter=Zt,this.wrapR=ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],u=n[r+3],f=s[o+0],d=s[o+1],m=s[o+2],v=s[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u;return}if(a===1){e[t+0]=f,e[t+1]=d,e[t+2]=m,e[t+3]=v;return}if(u!==v||c!==f||l!==d||h!==m){let g=1-a,p=c*f+l*d+h*m+u*v,_=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){let P=Math.sqrt(y),E=Math.atan2(P,p*_);g=Math.sin(g*E)/P,a=Math.sin(a*E)/P}let x=a*_;if(c=c*g+f*x,l=l*g+d*x,h=h*g+m*x,u=u*g+v*x,g===1-a){let P=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=P,l*=P,h*=P,u*=P}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],u=s[o],f=s[o+1],d=s[o+2],m=s[o+3];return e[t]=a*m+h*u+c*d-l*f,e[t+1]=c*m+h*f+l*u-a*d,e[t+2]=l*m+h*d+a*f-c*u,e[t+3]=h*m-a*u-c*f-l*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),u=a(s/2),f=c(n/2),d=c(r/2),m=c(s/2);switch(o){case"XYZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"YXZ":this._x=f*h*u+l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"ZXY":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u-f*d*m;break;case"ZYX":this._x=f*h*u-l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u+f*d*m;break;case"YZX":this._x=f*h*u+l*d*m,this._y=l*d*u+f*h*m,this._z=l*h*m-f*d*u,this._w=l*h*u-f*d*m;break;case"XZY":this._x=f*h*u-l*d*m,this._y=l*d*u-f*h*m,this._z=l*h*m+f*d*u,this._w=l*h*u+f*d*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],c=t[9],l=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-c)*d,this._y=(s-l)*d,this._z=(o-r)*d}else if(n>a&&n>u){let d=2*Math.sqrt(1+n-a-u);this._w=(h-c)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+l)/d}else if(a>u){let d=2*Math.sqrt(1+a-n-u);this._w=(s-l)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(c+h)/d}else{let d=2*Math.sqrt(1+u-n-a);this._w=(o-r)/d,this._x=(s+l)/d,this._y=(c+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Kt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,c=t._y,l=t._z,h=t._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let c=1-a*a;if(c<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),u=Math.sin((1-t)*h)/l,f=Math.sin(t*h)/l;return this._w=o*u+this._w*f,this._x=n*u+this._x*f,this._y=r*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Am.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Am.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*r-a*n),h=2*(a*t-s*r),u=2*(s*n-o*t);return this.x=t+c*l+o*u-a*h,this.y=n+c*h+a*l-s*u,this.z=r+c*u+s*h-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,c=t.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return jh.copy(this).projectOnVector(e),this.sub(jh)}reflect(e){return this.sub(jh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Kt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},jh=new I,Am=new pt,Bn=class{constructor(e=new I(1/0,1/0,1/0),t=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,vi):vi.fromBufferAttribute(s,o),vi.applyMatrix4(e.matrixWorld),this.expandByPoint(vi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Cc.copy(n.boundingBox)),Cc.applyMatrix4(e.matrixWorld),this.union(Cc)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,vi),vi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),Ic.subVectors(this.max,ha),zs.subVectors(e.a,ha),Bs.subVectors(e.b,ha),ks.subVectors(e.c,ha),Ir.subVectors(Bs,zs),Pr.subVectors(ks,Bs),cs.subVectors(zs,ks);let t=[0,-Ir.z,Ir.y,0,-Pr.z,Pr.y,0,-cs.z,cs.y,Ir.z,0,-Ir.x,Pr.z,0,-Pr.x,cs.z,0,-cs.x,-Ir.y,Ir.x,0,-Pr.y,Pr.x,0,-cs.y,cs.x,0];return!$h(t,zs,Bs,ks,Ic)||(t=[1,0,0,0,1,0,0,0,1],!$h(t,zs,Bs,ks,Ic))?!1:(Pc.crossVectors(Ir,Pr),t=[Pc.x,Pc.y,Pc.z],$h(t,zs,Bs,ks,Ic))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Zi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Zi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Zi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Zi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Zi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Zi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Zi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Zi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Zi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Zi=[new I,new I,new I,new I,new I,new I,new I,new I],vi=new I,Cc=new Bn,zs=new I,Bs=new I,ks=new I,Ir=new I,Pr=new I,cs=new I,ha=new I,Ic=new I,Pc=new I,ls=new I;function $h(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){ls.fromArray(i,s);let a=r.x*Math.abs(ls.x)+r.y*Math.abs(ls.y)+r.z*Math.abs(ls.z),c=e.dot(ls),l=t.dot(ls),h=n.dot(ls);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var xy=new Bn,ua=new I,Kh=new I,En=class{constructor(e=new I,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):xy.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ua.subVectors(e,this.center);let t=ua.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ua,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Kh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ua.copy(e.center).add(Kh)),this.expandByPoint(ua.copy(e.center).sub(Kh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ji=new I,Jh=new I,Lc=new I,Lr=new I,Qh=new I,Dc=new I,eu=new I,go=class{constructor(e=new I,t=new I(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ji)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ji.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ji.copy(this.origin).addScaledVector(this.direction,t),ji.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Jh.copy(e).add(t).multiplyScalar(.5),Lc.copy(t).sub(e).normalize(),Lr.copy(this.origin).sub(Jh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Lc),a=Lr.dot(this.direction),c=-Lr.dot(Lc),l=Lr.lengthSq(),h=Math.abs(1-o*o),u,f,d,m;if(h>0)if(u=o*c-a,f=o*a-c,m=s*h,u>=0)if(f>=-m)if(f<=m){let v=1/h;u*=v,f*=v,d=u*(u+o*f+2*a)+f*(o*u+f+2*c)+l}else f=s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f=-s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;else f<=-m?(u=Math.max(0,-(-o*s+a)),f=u>0?-s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l):f<=m?(u=0,f=Math.min(Math.max(-s,-c),s),d=f*(f+2*c)+l):(u=Math.max(0,-(o*s+a)),f=u>0?s:Math.min(Math.max(-s,-c),s),d=-u*u+f*(f+2*c)+l);else f=o>0?-s:s,u=Math.max(0,-(o*f+a)),d=-u*u+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Jh).addScaledVector(Lc,f),d}intersectSphere(e,t){ji.subVectors(e.center,this.origin);let n=ji.dot(this.direction),r=ji.dot(ji)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,r=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,r=(e.min.x-f.x)*l),h>=0?(s=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(s=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),u>=0?(a=(e.min.z-f.z)*u,c=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,c=(e.min.z-f.z)*u),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ji)!==null}intersectTriangle(e,t,n,r,s){Qh.subVectors(t,e),Dc.subVectors(n,e),eu.crossVectors(Qh,Dc);let o=this.direction.dot(eu),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Lr.subVectors(this.origin,e);let c=a*this.direction.dot(Dc.crossVectors(Lr,Dc));if(c<0)return null;let l=a*this.direction.dot(Qh.cross(Lr));if(l<0||c+l>o)return null;let h=-a*Lr.dot(eu);return h<0?null:this.at(h/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ie=class i{constructor(e,t,n,r,s,o,a,c,l,h,u,f,d,m,v,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,c,l,h,u,f,d,m,v,g)}set(e,t,n,r,s,o,a,c,l,h,u,f,d,m,v,g){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=m,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Vs.setFromMatrixColumn(e,0).length(),s=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),u=Math.sin(s);if(e.order==="XYZ"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=-c*u,t[8]=l,t[1]=d+m*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=m+d*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f+v*a,t[4]=m*a-d,t[8]=o*l,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=d*a-m,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*h,d=c*u,m=l*h,v=l*u;t[0]=f-v*a,t[4]=-o*u,t[8]=m+d*a,t[1]=d+m*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*h,d=o*u,m=a*h,v=a*u;t[0]=c*h,t[4]=m*l-d,t[8]=f*l+v,t[1]=c*u,t[5]=v*l+f,t[9]=d*l-m,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=v-f*u,t[8]=m*u+d,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-l*h,t[6]=d*u+m,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*c,d=o*l,m=a*c,v=a*l;t[0]=c*h,t[4]=-u,t[8]=l*h,t[1]=f*u+v,t[5]=o*h,t[9]=d*u-m,t[2]=m*u-d,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yy,e,_y)}lookAt(e,t,n){let r=this.elements;return Wn.subVectors(e,t),Wn.lengthSq()===0&&(Wn.z=1),Wn.normalize(),Dr.crossVectors(n,Wn),Dr.lengthSq()===0&&(Math.abs(n.z)===1?Wn.x+=1e-4:Wn.z+=1e-4,Wn.normalize(),Dr.crossVectors(n,Wn)),Dr.normalize(),Uc.crossVectors(Wn,Dr),r[0]=Dr.x,r[4]=Uc.x,r[8]=Wn.x,r[1]=Dr.y,r[5]=Uc.y,r[9]=Wn.y,r[2]=Dr.z,r[6]=Uc.z,r[10]=Wn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],u=n[5],f=n[9],d=n[13],m=n[2],v=n[6],g=n[10],p=n[14],_=n[3],y=n[7],x=n[11],P=n[15],E=r[0],A=r[4],C=r[8],S=r[12],M=r[1],L=r[5],z=r[9],k=r[13],B=r[2],q=r[6],V=r[10],j=r[14],H=r[3],te=r[7],ue=r[11],fe=r[15];return s[0]=o*E+a*M+c*B+l*H,s[4]=o*A+a*L+c*q+l*te,s[8]=o*C+a*z+c*V+l*ue,s[12]=o*S+a*k+c*j+l*fe,s[1]=h*E+u*M+f*B+d*H,s[5]=h*A+u*L+f*q+d*te,s[9]=h*C+u*z+f*V+d*ue,s[13]=h*S+u*k+f*j+d*fe,s[2]=m*E+v*M+g*B+p*H,s[6]=m*A+v*L+g*q+p*te,s[10]=m*C+v*z+g*V+p*ue,s[14]=m*S+v*k+g*j+p*fe,s[3]=_*E+y*M+x*B+P*H,s[7]=_*A+y*L+x*q+P*te,s[11]=_*C+y*z+x*V+P*ue,s[15]=_*S+y*k+x*j+P*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],c=e[9],l=e[13],h=e[2],u=e[6],f=e[10],d=e[14],m=e[3],v=e[7],g=e[11],p=e[15];return m*(+s*c*u-r*l*u-s*a*f+n*l*f+r*a*d-n*c*d)+v*(+t*c*d-t*l*f+s*o*f-r*o*d+r*l*h-s*c*h)+g*(+t*l*u-t*a*d-s*o*u+n*o*d+s*a*h-n*l*h)+p*(-r*a*h-t*c*u+t*a*f+r*o*u-n*o*f+n*c*h)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],c=e[6],l=e[7],h=e[8],u=e[9],f=e[10],d=e[11],m=e[12],v=e[13],g=e[14],p=e[15],_=u*g*l-v*f*l+v*c*d-a*g*d-u*c*p+a*f*p,y=m*f*l-h*g*l-m*c*d+o*g*d+h*c*p-o*f*p,x=h*v*l-m*u*l+m*a*d-o*v*d-h*a*p+o*u*p,P=m*u*c-h*v*c-m*a*f+o*v*f+h*a*g-o*u*g,E=t*_+n*y+r*x+s*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return e[0]=_*A,e[1]=(v*f*s-u*g*s-v*r*d+n*g*d+u*r*p-n*f*p)*A,e[2]=(a*g*s-v*c*s+v*r*l-n*g*l-a*r*p+n*c*p)*A,e[3]=(u*c*s-a*f*s-u*r*l+n*f*l+a*r*d-n*c*d)*A,e[4]=y*A,e[5]=(h*g*s-m*f*s+m*r*d-t*g*d-h*r*p+t*f*p)*A,e[6]=(m*c*s-o*g*s-m*r*l+t*g*l+o*r*p-t*c*p)*A,e[7]=(o*f*s-h*c*s+h*r*l-t*f*l-o*r*d+t*c*d)*A,e[8]=x*A,e[9]=(m*u*s-h*v*s-m*n*d+t*v*d+h*n*p-t*u*p)*A,e[10]=(o*v*s-m*a*s+m*n*l-t*v*l-o*n*p+t*a*p)*A,e[11]=(h*a*s-o*u*s-h*n*l+t*u*l+o*n*d-t*a*d)*A,e[12]=P*A,e[13]=(h*v*r-m*u*r+m*n*f-t*v*f-h*n*g+t*u*g)*A,e[14]=(m*a*r-o*v*r-m*n*c+t*v*c+o*n*g-t*a*g)*A,e[15]=(o*u*r-h*a*r+h*n*c-t*u*c-o*n*f+t*a*f)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,c=e.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,c=t._w,l=s+s,h=o+o,u=a+a,f=s*l,d=s*h,m=s*u,v=o*h,g=o*u,p=a*u,_=c*l,y=c*h,x=c*u,P=n.x,E=n.y,A=n.z;return r[0]=(1-(v+p))*P,r[1]=(d+x)*P,r[2]=(m-y)*P,r[3]=0,r[4]=(d-x)*E,r[5]=(1-(f+p))*E,r[6]=(g+_)*E,r[7]=0,r[8]=(m+y)*A,r[9]=(g-_)*A,r[10]=(1-(f+v))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Vs.set(r[0],r[1],r[2]).length(),o=Vs.set(r[4],r[5],r[6]).length(),a=Vs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],xi.copy(this);let l=1/s,h=1/o,u=1/a;return xi.elements[0]*=l,xi.elements[1]*=l,xi.elements[2]*=l,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=u,xi.elements[9]*=u,xi.elements[10]*=u,t.setFromRotationMatrix(xi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=rr){let c=this.elements,l=2*s/(t-e),h=2*s/(n-r),u=(t+e)/(t-e),f=(n+r)/(n-r),d,m;if(a===rr)d=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(a===ul)d=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=rr){let c=this.elements,l=1/(t-e),h=1/(n-r),u=1/(o-s),f=(t+e)*l,d=(n+r)*h,m,v;if(a===rr)m=(o+s)*u,v=-2*u;else if(a===ul)m=s*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-d,c[2]=0,c[6]=0,c[10]=v,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new I,xi=new Ie,yy=new I(0,0,0),_y=new I(1,1,1),Dr=new I,Uc=new I,Wn=new I,Em=new Ie,Rm=new pt,Rn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],u=r[2],f=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(Kt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Kt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(Kt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Kt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Kt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-Kt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Em.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Em,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Rm.setFromEuler(this),this.setFromQuaternion(Rm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var dl=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},My=0,Cm=new I,Hs=new pt,$i=new Ie,Nc=new I,fa=new I,Sy=new I,by=new pt,Im=new I(1,0,0),Pm=new I(0,1,0),Lm=new I(0,0,1),Dm={type:"added"},wy={type:"removed"},Gs={type:"childadded",child:null},tu={type:"childremoved",child:null},Ft=class i extends lr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:My++}),this.uuid=Qn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new I,t=new Rn,n=new pt,r=new I(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ie},normalMatrix:{value:new et}}),this.matrix=new Ie,this.matrixWorld=new Ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(e,t){return Hs.setFromAxisAngle(e,t),this.quaternion.premultiply(Hs),this}rotateX(e){return this.rotateOnAxis(Im,e)}rotateY(e){return this.rotateOnAxis(Pm,e)}rotateZ(e){return this.rotateOnAxis(Lm,e)}translateOnAxis(e,t){return Cm.copy(e).applyQuaternion(this.quaternion),this.position.add(Cm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Im,e)}translateY(e){return this.translateOnAxis(Pm,e)}translateZ(e){return this.translateOnAxis(Lm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nc.copy(e):Nc.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(fa,Nc,this.up):$i.lookAt(Nc,fa,this.up),this.quaternion.setFromRotationMatrix($i),r&&($i.extractRotation(r.matrixWorld),Hs.setFromRotationMatrix($i),this.quaternion.premultiply(Hs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dm),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wy),tu.child=e,this.dispatchEvent(tu),tu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),$i.multiply(e.parent.matrixWorld)),e.applyMatrix4($i),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dm),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,Sy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,by,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];s(e.shapes,u)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(e.materials,this.material[c]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),d=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),m.length>0&&(n.nodes=m)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Ft.DEFAULT_UP=new I(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=new I,Ki=new I,nu=new I,Ji=new I,Ws=new I,Xs=new I,Um=new I,iu=new I,ru=new I,su=new I,ou=new ft,au=new ft,cu=new ft,gs=class i{constructor(e=new I,t=new I,n=new I){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),yi.subVectors(e,t),r.cross(yi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){yi.subVectors(r,t),Ki.subVectors(n,t),nu.subVectors(e,t);let o=yi.dot(yi),a=yi.dot(Ki),c=yi.dot(nu),l=Ki.dot(Ki),h=Ki.dot(nu),u=o*l-a*a;if(u===0)return s.set(0,0,0),null;let f=1/u,d=(l*c-a*h)*f,m=(o*h-a*c)*f;return s.set(1-d-m,m,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Ji)===null?!1:Ji.x>=0&&Ji.y>=0&&Ji.x+Ji.y<=1}static getInterpolation(e,t,n,r,s,o,a,c){return this.getBarycoord(e,t,n,r,Ji)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ji.x),c.addScaledVector(o,Ji.y),c.addScaledVector(a,Ji.z),c)}static getInterpolatedAttribute(e,t,n,r,s,o){return ou.setScalar(0),au.setScalar(0),cu.setScalar(0),ou.fromBufferAttribute(e,t),au.fromBufferAttribute(e,n),cu.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(ou,s.x),o.addScaledVector(au,s.y),o.addScaledVector(cu,s.z),o}static isFrontFacing(e,t,n,r){return yi.subVectors(n,t),Ki.subVectors(e,t),yi.cross(Ki).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),yi.cross(Ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ws.subVectors(r,n),Xs.subVectors(s,n),iu.subVectors(e,n);let c=Ws.dot(iu),l=Xs.dot(iu);if(c<=0&&l<=0)return t.copy(n);ru.subVectors(e,r);let h=Ws.dot(ru),u=Xs.dot(ru);if(h>=0&&u<=h)return t.copy(r);let f=c*u-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),t.copy(n).addScaledVector(Ws,o);su.subVectors(e,s);let d=Ws.dot(su),m=Xs.dot(su);if(m>=0&&d<=m)return t.copy(s);let v=d*l-c*m;if(v<=0&&l>=0&&m<=0)return a=l/(l-m),t.copy(n).addScaledVector(Xs,a);let g=h*m-d*u;if(g<=0&&u-h>=0&&d-m>=0)return Um.subVectors(s,r),a=(u-h)/(u-h+(d-m)),t.copy(r).addScaledVector(Um,a);let p=1/(g+v+f);return o=v*p,a=f*p,t.copy(n).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Z0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},Fc={h:0,s:0,l:0};function lu(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ue=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.toWorkingColorSpace(this,t),this}setRGB(e,t,n,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=n,it.toWorkingColorSpace(this,r),this}setHSL(e,t,n,r=it.workingColorSpace){if(e=ud(e,1),t=Kt(t,0,1),n=Kt(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=lu(o,s,e+1/3),this.g=lu(o,s,e),this.b=lu(o,s,e-1/3)}return it.toWorkingColorSpace(this,r),this}setStyle(e,t=cn){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=cn){let n=Z0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=sr(e.r),this.g=sr(e.g),this.b=sr(e.b),this}copyLinearToSRGB(e){return this.r=ro(e.r),this.g=ro(e.g),this.b=ro(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=cn){return it.fromWorkingColorSpace(xn.copy(this),e),Math.round(Kt(xn.r*255,0,255))*65536+Math.round(Kt(xn.g*255,0,255))*256+Math.round(Kt(xn.b*255,0,255))}getHexString(e=cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.fromWorkingColorSpace(xn.copy(this),t);let n=xn.r,r=xn.g,s=xn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let u=o-a;switch(l=h<=.5?u/(o+a):u/(2-o-a),o){case n:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-n)/u+2;break;case s:c=(n-r)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=it.workingColorSpace){return it.fromWorkingColorSpace(xn.copy(this),t),e.r=xn.r,e.g=xn.g,e.b=xn.b,e}getStyle(e=cn){it.fromWorkingColorSpace(xn.copy(this),e);let t=xn.r,n=xn.g,r=xn.b;return e!==cn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+t,Ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ur),e.getHSL(Fc);let n=Sa(Ur.h,Fc.h,t),r=Sa(Ur.s,Fc.s,t),s=Sa(Ur.l,Fc.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xn=new Ue;Ue.NAMES=Z0;var Ty=0,kn=class extends lr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ty++}),this.uuid=Qn(),this.name="",this.blending=no,this.side=Ui,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Eu,this.blendDst=Ni,this.blendEquation=ms,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ue(0,0,0),this.blendAlpha=0,this.depthFunc=oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==no&&(n.blending=this.blending),this.side!==Ui&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Eu&&(n.blendSrc=this.blendSrc),this.blendDst!==Ni&&(n.blendDst=this.blendDst),this.blendEquation!==ms&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==oo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vm&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},dn=class extends kn{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=jf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},nr=Ay();function Ay(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),r=new Uint32Array(512);for(let c=0;c<256;++c){let l=c-127;l<-27?(n[c]=0,n[c|256]=32768,r[c]=24,r[c|256]=24):l<-14?(n[c]=1024>>-l-14,n[c|256]=1024>>-l-14|32768,r[c]=-l-1,r[c|256]=-l-1):l<=15?(n[c]=l+15<<10,n[c|256]=l+15<<10|32768,r[c]=13,r[c|256]=13):l<128?(n[c]=31744,n[c|256]=64512,r[c]=24,r[c|256]=24):(n[c]=31744,n[c|256]=64512,r[c]=13,r[c|256]=13)}let s=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let c=1;c<1024;++c){let l=c<<13,h=0;for(;(l&8388608)===0;)l<<=1,h-=8388608;l&=-8388609,h+=947912704,s[c]=l|h}for(let c=1024;c<2048;++c)s[c]=939524096+(c-1024<<13);for(let c=1;c<31;++c)o[c]=c<<23;o[31]=1199570944,o[32]=2147483648;for(let c=33;c<63;++c)o[c]=2147483648+(c-32<<23);o[63]=3347054592;for(let c=1;c<64;++c)c!==32&&(a[c]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:r,mantissaTable:s,exponentTable:o,offsetTable:a}}function Ey(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=Kt(i,-65504,65504),nr.floatView[0]=i;let e=nr.uint32View[0],t=e>>23&511;return nr.baseTable[t]+((e&8388607)>>nr.shiftTable[t])}function Ry(i){let e=i>>10;return nr.uint32View[0]=nr.mantissaTable[nr.offsetTable[e]+(i&1023)]+nr.exponentTable[e],nr.floatView[0]}var fd={toHalfFloat:Ey,fromHalfFloat:Ry},Yt=new I,Oc=new ie,ot=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=hf,this.updateRanges=[],this.gpuType=Mi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Oc.fromBufferAttribute(this,t),Oc.applyMatrix3(e),this.setXY(t,Oc.x,Oc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix3(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyMatrix4(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.applyNormalMatrix(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Yt.fromBufferAttribute(this,t),Yt.transformDirection(e),this.setXYZ(t,Yt.x,Yt.y,Yt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=_i(t,this.array)),t}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=_i(t,this.array)),t}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=_i(t,this.array)),t}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=_i(t,this.array)),t}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),r=St(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=St(t,this.array),n=St(n,this.array),r=St(r,this.array),s=St(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==hf&&(e.usage=this.usage),e}};var pl=class extends ot{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ml=class extends ot{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends ot{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cy=0,Jn=new Ie,hu=new Ft,qs=new I,Xn=new Bn,da=new Bn,an=new I,ut=class i extends lr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cy++}),this.uuid=Qn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Y0(e)?ml:pl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new et().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Jn.makeRotationFromQuaternion(e),this.applyMatrix4(Jn),this}rotateX(e){return Jn.makeRotationX(e),this.applyMatrix4(Jn),this}rotateY(e){return Jn.makeRotationY(e),this.applyMatrix4(Jn),this}rotateZ(e){return Jn.makeRotationZ(e),this.applyMatrix4(Jn),this}translate(e,t,n){return Jn.makeTranslation(e,t,n),this.applyMatrix4(Jn),this}scale(e,t,n){return Jn.makeScale(e,t,n),this.applyMatrix4(Jn),this}lookAt(e){return hu.lookAt(e),hu.updateMatrix(),this.applyMatrix4(hu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ke(n,3))}else{for(let n=0,r=t.count;n<r;n++){let s=e[n];t.setXYZ(n,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Xn.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Xn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Xn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Xn.min),this.boundingBox.expandByPoint(Xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(e){let n=this.boundingSphere.center;if(Xn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];da.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(Xn.min,da.min),Xn.expandByPoint(an),an.addVectors(Xn.max,da.max),Xn.expandByPoint(an)):(Xn.expandByPoint(da.min),Xn.expandByPoint(da.max))}Xn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)an.fromBufferAttribute(a,l),c&&(qs.fromBufferAttribute(e,l),an.add(qs)),r=Math.max(r,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let C=0;C<n.count;C++)a[C]=new I,c[C]=new I;let l=new I,h=new I,u=new I,f=new ie,d=new ie,m=new ie,v=new I,g=new I;function p(C,S,M){l.fromBufferAttribute(n,C),h.fromBufferAttribute(n,S),u.fromBufferAttribute(n,M),f.fromBufferAttribute(s,C),d.fromBufferAttribute(s,S),m.fromBufferAttribute(s,M),h.sub(l),u.sub(l),d.sub(f),m.sub(f);let L=1/(d.x*m.y-m.x*d.y);isFinite(L)&&(v.copy(h).multiplyScalar(m.y).addScaledVector(u,-d.y).multiplyScalar(L),g.copy(u).multiplyScalar(d.x).addScaledVector(h,-m.x).multiplyScalar(L),a[C].add(v),a[S].add(v),a[M].add(v),c[C].add(g),c[S].add(g),c[M].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let C=0,S=_.length;C<S;++C){let M=_[C],L=M.start,z=M.count;for(let k=L,B=L+z;k<B;k+=3)p(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let y=new I,x=new I,P=new I,E=new I;function A(C){P.fromBufferAttribute(r,C),E.copy(P);let S=a[C];y.copy(S),y.sub(P.multiplyScalar(P.dot(S))).normalize(),x.crossVectors(E,S);let L=x.dot(c[C])<0?-1:1;o.setXYZW(C,y.x,y.y,y.z,L)}for(let C=0,S=_.length;C<S;++C){let M=_[C],L=M.start,z=M.count;for(let k=L,B=L+z;k<B;k+=3)A(e.getX(k+0)),A(e.getX(k+1)),A(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let r=new I,s=new I,o=new I,a=new I,c=new I,l=new I,h=new I,u=new I;if(e)for(let f=0,d=e.count;f<d;f+=3){let m=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,g),a.add(h),c.add(h),l.add(h),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let f=0,d=t.count;f<d;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,s),u.subVectors(r,s),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,c){let l=a.array,h=a.itemSize,u=a.normalized,f=new l.constructor(c.length*h),d=0,m=0;for(let v=0,g=c.length;v<g;v++){a.isInterleavedBufferAttribute?d=c[v]*a.data.stride+a.offset:d=c[v]*h;for(let p=0;p<h;p++)f[m++]=l[d++]}return new ot(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=e(c,n);t.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,u=l.length;h<u;h++){let f=l[h],d=e(f,n);c.push(d)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,f=l.length;u<f;u++){let d=l[u];h.push(d.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let r=e.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(t))}let s=e.morphAttributes;for(let l in s){let h=[],u=s[l];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,h=o.length;l<h;l++){let u=o[l];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nm=new Ie,hs=new go,zc=new En,Fm=new I,Bc=new I,kc=new I,Vc=new I,uu=new I,Hc=new I,Om=new I,Gc=new I,rt=class extends Ft{constructor(e=new ut,t=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Hc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],u=s[c];h!==0&&(uu.fromBufferAttribute(u,e),o?Hc.addScaledVector(uu,h):Hc.addScaledVector(uu.sub(t),h))}t.add(Hc)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zc.copy(n.boundingSphere),zc.applyMatrix4(s),hs.copy(e.ray).recast(e.near),!(zc.containsPoint(hs.origin)===!1&&(hs.intersectSphere(zc,Fm)===null||hs.origin.distanceToSquared(Fm)>(e.far-e.near)**2))&&(Nm.copy(s).invert(),hs.copy(e.ray).applyMatrix4(Nm),!(n.boundingBox!==null&&hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,u=s.attributes.normal,f=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(a.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,P=y;x<P;x+=3){let E=a.getX(x),A=a.getX(x+1),C=a.getX(x+2);r=Wc(this,p,e,n,l,h,u,E,A,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=a.getX(g),y=a.getX(g+1),x=a.getX(g+2);r=Wc(this,o,e,n,l,h,u,_,y,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,v=f.length;m<v;m++){let g=f[m],p=o[g.materialIndex],_=Math.max(g.start,d.start),y=Math.min(c.count,Math.min(g.start+g.count,d.start+d.count));for(let x=_,P=y;x<P;x+=3){let E=x,A=x+1,C=x+2;r=Wc(this,p,e,n,l,h,u,E,A,C),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let m=Math.max(0,d.start),v=Math.min(c.count,d.start+d.count);for(let g=m,p=v;g<p;g+=3){let _=g,y=g+1,x=g+2;r=Wc(this,o,e,n,l,h,u,_,y,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function Iy(i,e,t,n,r,s,o,a){let c;if(e.side===_n?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,e.side===Ui,a),c===null)return null;Gc.copy(a),Gc.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Gc);return l<t.near||l>t.far?null:{distance:l,point:Gc.clone(),object:i}}function Wc(i,e,t,n,r,s,o,a,c,l){i.getVertexPosition(a,Bc),i.getVertexPosition(c,kc),i.getVertexPosition(l,Vc);let h=Iy(i,e,t,n,Bc,kc,Vc,Om);if(h){let u=new I;gs.getBarycoord(Om,Bc,kc,Vc,u),r&&(h.uv=gs.getInterpolatedAttribute(r,a,c,l,u,new ie)),s&&(h.uv1=gs.getInterpolatedAttribute(s,a,c,l,u,new ie)),o&&(h.normal=gs.getInterpolatedAttribute(o,a,c,l,u,new I),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new I,materialIndex:0};gs.getNormal(Bc,kc,Vc,f.normal),h.face=f,h.barycoord=u}return h}var xs=class i extends ut{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],u=[],f=0,d=0;m("z","y","x",-1,-1,n,t,e,o,s,0),m("z","y","x",1,-1,n,t,-e,o,s,1),m("x","z","y",1,1,e,n,t,r,o,2),m("x","z","y",1,-1,e,n,-t,r,o,3),m("x","y","z",1,-1,e,t,n,r,s,4),m("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ke(l,3)),this.setAttribute("normal",new Ke(h,3)),this.setAttribute("uv",new Ke(u,2));function m(v,g,p,_,y,x,P,E,A,C,S){let M=x/A,L=P/C,z=x/2,k=P/2,B=E/2,q=A+1,V=C+1,j=0,H=0,te=new I;for(let ue=0;ue<V;ue++){let fe=ue*L-k;for(let Oe=0;Oe<q;Oe++){let Xe=Oe*M-z;te[v]=Xe*_,te[g]=fe*y,te[p]=B,l.push(te.x,te.y,te.z),te[v]=0,te[g]=0,te[p]=E>0?1:-1,h.push(te.x,te.y,te.z),u.push(Oe/A),u.push(1-ue/C),j+=1}}for(let ue=0;ue<C;ue++)for(let fe=0;fe<A;fe++){let Oe=f+fe+q*ue,Xe=f+fe+q*(ue+1),Y=f+(fe+1)+q*(ue+1),J=f+(fe+1)+q*ue;c.push(Oe,Xe,J),c.push(Xe,Y,J),H+=6}a.addGroup(d,H,S),d+=H,f+=j}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function vo(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function An(i){let e={};for(let t=0;t<i.length;t++){let n=vo(i[t]);for(let r in n)e[r]=n[r]}return e}function Py(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function j0(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}var qr={clone:vo,merge:An},Ly=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$e=class extends kn{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ly,this.fragmentShader=Dy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=vo(e.uniforms),this.uniformsGroups=Py(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},gl=class extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ie,this.projectionMatrix=new Ie,this.projectionMatrixInverse=new Ie,this.coordinateSystem=rr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nr=new I,zm=new ie,Bm=new ie,Jt=class extends gl{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=po*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ma*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return po*2*Math.atan(Math.tan(Ma*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Nr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z),Nr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Nr.x,Nr.y).multiplyScalar(-e/Nr.z)}getViewSize(e,t){return this.getViewBounds(e,zm,Bm),t.subVectors(Bm,zm)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ma*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,t-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,Zs=1,pf=class extends Ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Jt(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let s=new Jt(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let o=new Jt(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let a=new Jt(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let c=new Jt(Ys,Zs,e,t);c.layers=this.layers,this.add(c);let l=new Jt(Ys,Zs,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,c]=t;for(let l of t)this.remove(l);if(e===rr)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===ul)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,c),e.setRenderTarget(n,4,r),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,r),e.render(t,h),e.setRenderTarget(u,f,d),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},vl=class extends en{constructor(e,t,n,r,s,o,a,c,l,h){e=e!==void 0?e:[],t=t!==void 0?t:ao,super(e,t,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},mf=class extends tn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new vl(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Qt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new xs(5,5,5),s=new $e({name:"CubemapFromEquirect",uniforms:vo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:_n,blending:Li});s.uniforms.tEquirect.value=t;let o=new rt(r,s),a=t.minFilter;return t.minFilter===qn&&(t.minFilter=Qt),new pf(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,r){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},fu=new I,Uy=new I,Ny=new et,tr=class{constructor(e=new I(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fu.subVectors(n,t).cross(Uy.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(fu),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ny.getNormalMatrix(e),r=this.coplanarPoint(fu).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new En,Xc=new I,Ia=class{constructor(e=new tr,t=new tr,n=new tr,r=new tr,s=new tr,o=new tr){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=rr){let n=this.planes,r=e.elements,s=r[0],o=r[1],a=r[2],c=r[3],l=r[4],h=r[5],u=r[6],f=r[7],d=r[8],m=r[9],v=r[10],g=r[11],p=r[12],_=r[13],y=r[14],x=r[15];if(n[0].setComponents(c-s,f-l,g-d,x-p).normalize(),n[1].setComponents(c+s,f+l,g+d,x+p).normalize(),n[2].setComponents(c+o,f+h,g+m,x+_).normalize(),n[3].setComponents(c-o,f-h,g-m,x-_).normalize(),n[4].setComponents(c-a,f-u,g-v,x-y).normalize(),t===rr)n[5].setComponents(c+a,f+u,g+v,x+y).normalize();else if(t===ul)n[5].setComponents(a,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Xc.x=r.normal.x>0?e.max.x:e.min.x,Xc.y=r.normal.y>0?e.max.y:e.min.y,Xc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function $0(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Fy(i){let e=new WeakMap;function t(a,c){let l=a.array,h=a.usage,u=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,h),a.onUploadCallback();let d;if(l instanceof Float32Array)d=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)d=i.SHORT;else if(l instanceof Uint32Array)d=i.UNSIGNED_INT;else if(l instanceof Int32Array)d=i.INT;else if(l instanceof Int8Array)d=i.BYTE;else if(l instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:d,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:u}}function n(a,c,l){let h=c.array,u=c.updateRanges;if(i.bindBuffer(l,a),u.length===0)i.bufferSubData(l,0,h);else{u.sort((d,m)=>d.start-m.start);let f=0;for(let d=1;d<u.length;d++){let m=u[f],v=u[d];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,m=u.length;d<m;d++){let v=u[d];i.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var bi=class i extends ut{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,u=e/a,f=t/c,d=[],m=[],v=[],g=[];for(let p=0;p<h;p++){let _=p*f-o;for(let y=0;y<l;y++){let x=y*u-s;m.push(x,-_,0),v.push(0,0,1),g.push(y/a),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<a;_++){let y=_+l*p,x=_+l*(p+1),P=_+1+l*(p+1),E=_+1+l*p;d.push(y,x,E),d.push(x,P,E)}this.setIndex(d),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Oy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zy=`#ifdef USE_ALPHAHASH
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
#endif`,By=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ky=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gy=`#ifdef USE_AOMAP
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
#endif`,Wy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xy=`#ifdef USE_BATCHING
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
#endif`,qy=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Yy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jy=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,$y=`#ifdef USE_IRIDESCENCE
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
#endif`,Ky=`#ifdef USE_BUMPMAP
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
#endif`,Jy=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qy=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,e_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,t_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,n_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,i_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,s_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,o_=`#define PI 3.141592653589793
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
} // validated`,a_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,c_=`vec3 transformedNormal = objectNormal;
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
#endif`,l_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,u_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,f_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,d_="gl_FragColor = linearToOutputTexel( gl_FragColor );",p_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,m_=`#ifdef USE_ENVMAP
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
#endif`,g_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,v_=`#ifdef USE_ENVMAP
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
#endif`,x_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,y_=`#ifdef USE_ENVMAP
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
#endif`,__=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,M_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,S_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,w_=`#ifdef USE_GRADIENTMAP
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
}`,T_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,A_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,R_=`uniform bool receiveShadow;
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
#endif`,C_=`#ifdef USE_ENVMAP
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
#endif`,I_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,L_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,D_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,U_=`PhysicalMaterial material;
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
#endif`,N_=`struct PhysicalMaterial {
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
}`,F_=`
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
#endif`,O_=`#if defined( RE_IndirectDiffuse )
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
#endif`,z_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,B_=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,k_=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,V_=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H_=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,G_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,X_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,q_=`#if defined( USE_POINTS_UV )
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
#endif`,Y_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,j_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$_=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,K_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J_=`#ifdef USE_MORPHTARGETS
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
#endif`,Q_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,e1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,t1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,r1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,s1=`#ifdef USE_NORMALMAP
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
#endif`,o1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,c1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,h1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,f1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,d1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,p1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,m1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,g1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,v1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,x1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,y1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,M1=`float getShadowMask() {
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
}`,S1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,b1=`#ifdef USE_SKINNING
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
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,T1=`#ifdef USE_SKINNING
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
#endif`,A1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,E1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,R1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I1=`#ifdef USE_TRANSMISSION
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
#endif`,P1=`#ifdef USE_TRANSMISSION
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
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,U1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,F1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,O1=`uniform sampler2D t2D;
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
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`#ifdef ENVMAP_TYPE_CUBE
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
}`,k1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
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
}`,G1=`#if DEPTH_PACKING == 3200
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
}`,W1=`#define DISTANCE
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
}`,X1=`#define DISTANCE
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
}`,q1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Y1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z1=`uniform float scale;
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
}`,j1=`uniform vec3 diffuse;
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
}`,$1=`#include <common>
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
}`,K1=`uniform vec3 diffuse;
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
}`,J1=`#define LAMBERT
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
}`,Q1=`#define LAMBERT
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
}`,eM=`#define MATCAP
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
}`,tM=`#define MATCAP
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
}`,nM=`#define NORMAL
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
}`,iM=`#define NORMAL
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
}`,rM=`#define PHONG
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
}`,sM=`#define PHONG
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
}`,oM=`#define STANDARD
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
}`,aM=`#define STANDARD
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
}`,cM=`#define TOON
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
}`,lM=`#define TOON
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
}`,hM=`uniform float size;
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
}`,uM=`uniform vec3 diffuse;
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
}`,fM=`#include <common>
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
}`,dM=`uniform vec3 color;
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
}`,pM=`uniform float rotation;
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
}`,mM=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:Oy,alphahash_pars_fragment:zy,alphamap_fragment:By,alphamap_pars_fragment:ky,alphatest_fragment:Vy,alphatest_pars_fragment:Hy,aomap_fragment:Gy,aomap_pars_fragment:Wy,batching_pars_vertex:Xy,batching_vertex:qy,begin_vertex:Yy,beginnormal_vertex:Zy,bsdfs:jy,iridescence_fragment:$y,bumpmap_pars_fragment:Ky,clipping_planes_fragment:Jy,clipping_planes_pars_fragment:Qy,clipping_planes_pars_vertex:e_,clipping_planes_vertex:t_,color_fragment:n_,color_pars_fragment:i_,color_pars_vertex:r_,color_vertex:s_,common:o_,cube_uv_reflection_fragment:a_,defaultnormal_vertex:c_,displacementmap_pars_vertex:l_,displacementmap_vertex:h_,emissivemap_fragment:u_,emissivemap_pars_fragment:f_,colorspace_fragment:d_,colorspace_pars_fragment:p_,envmap_fragment:m_,envmap_common_pars_fragment:g_,envmap_pars_fragment:v_,envmap_pars_vertex:x_,envmap_physical_pars_fragment:C_,envmap_vertex:y_,fog_vertex:__,fog_pars_vertex:M_,fog_fragment:S_,fog_pars_fragment:b_,gradientmap_pars_fragment:w_,lightmap_pars_fragment:T_,lights_lambert_fragment:A_,lights_lambert_pars_fragment:E_,lights_pars_begin:R_,lights_toon_fragment:I_,lights_toon_pars_fragment:P_,lights_phong_fragment:L_,lights_phong_pars_fragment:D_,lights_physical_fragment:U_,lights_physical_pars_fragment:N_,lights_fragment_begin:F_,lights_fragment_maps:O_,lights_fragment_end:z_,logdepthbuf_fragment:B_,logdepthbuf_pars_fragment:k_,logdepthbuf_pars_vertex:V_,logdepthbuf_vertex:H_,map_fragment:G_,map_pars_fragment:W_,map_particle_fragment:X_,map_particle_pars_fragment:q_,metalnessmap_fragment:Y_,metalnessmap_pars_fragment:Z_,morphinstance_vertex:j_,morphcolor_vertex:$_,morphnormal_vertex:K_,morphtarget_pars_vertex:J_,morphtarget_vertex:Q_,normal_fragment_begin:e1,normal_fragment_maps:t1,normal_pars_fragment:n1,normal_pars_vertex:i1,normal_vertex:r1,normalmap_pars_fragment:s1,clearcoat_normal_fragment_begin:o1,clearcoat_normal_fragment_maps:a1,clearcoat_pars_fragment:c1,iridescence_pars_fragment:l1,opaque_fragment:h1,packing:u1,premultiplied_alpha_fragment:f1,project_vertex:d1,dithering_fragment:p1,dithering_pars_fragment:m1,roughnessmap_fragment:g1,roughnessmap_pars_fragment:v1,shadowmap_pars_fragment:x1,shadowmap_pars_vertex:y1,shadowmap_vertex:_1,shadowmask_pars_fragment:M1,skinbase_vertex:S1,skinning_pars_vertex:b1,skinning_vertex:w1,skinnormal_vertex:T1,specularmap_fragment:A1,specularmap_pars_fragment:E1,tonemapping_fragment:R1,tonemapping_pars_fragment:C1,transmission_fragment:I1,transmission_pars_fragment:P1,uv_pars_fragment:L1,uv_pars_vertex:D1,uv_vertex:U1,worldpos_vertex:N1,background_vert:F1,background_frag:O1,backgroundCube_vert:z1,backgroundCube_frag:B1,cube_vert:k1,cube_frag:V1,depth_vert:H1,depth_frag:G1,distanceRGBA_vert:W1,distanceRGBA_frag:X1,equirect_vert:q1,equirect_frag:Y1,linedashed_vert:Z1,linedashed_frag:j1,meshbasic_vert:$1,meshbasic_frag:K1,meshlambert_vert:J1,meshlambert_frag:Q1,meshmatcap_vert:eM,meshmatcap_frag:tM,meshnormal_vert:nM,meshnormal_frag:iM,meshphong_vert:rM,meshphong_frag:sM,meshphysical_vert:oM,meshphysical_frag:aM,meshtoon_vert:cM,meshtoon_frag:lM,points_vert:hM,points_frag:uM,shadow_vert:fM,shadow_frag:dM,sprite_vert:pM,sprite_frag:mM},de={common:{diffuse:{value:new Ue(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new et}},envmap:{envMap:{value:null},envMapRotation:{value:new et},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new et}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new et}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new et},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new et},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new et},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new et}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new et}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new et}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ue(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ue(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0},uvTransform:{value:new et}},sprite:{diffuse:{value:new Ue(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new et},alphaMap:{value:null},alphaMapTransform:{value:new et},alphaTest:{value:0}}},Pi={basic:{uniforms:An([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:An([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ue(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:An([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new Ue(0)},specular:{value:new Ue(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:An([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new Ue(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:An([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new Ue(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:An([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:An([de.points,de.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:An([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:An([de.common,de.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:An([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:An([de.sprite,de.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new et},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new et}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:An([de.common,de.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:An([de.lights,de.fog,{color:{value:new Ue(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Pi.physical={uniforms:An([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new et},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new et},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new et},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new et},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new et},sheen:{value:0},sheenColor:{value:new Ue(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new et},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new et},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new et},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new et},attenuationDistance:{value:0},attenuationColor:{value:new Ue(0)},specularColor:{value:new Ue(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new et},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new et},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new et}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var qc={r:0,b:0,g:0},fs=new Rn,gM=new Ie;function vM(i,e,t,n,r,s,o){let a=new Ue(0),c=s===!0?0:1,l,h,u=null,f=0,d=null;function m(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y)),y}function v(_){let y=!1,x=m(_);x===null?p(a,c):x&&x.isColor&&(p(x,1),y=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,y){let x=m(y);x&&(x.isCubeTexture||x.mapping===Gl)?(h===void 0&&(h=new rt(new xs(1,1,1),new $e({name:"BackgroundCubeMaterial",uniforms:vo(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:_n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),fs.copy(y.backgroundRotation),fs.x*=-1,fs.y*=-1,fs.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gM.makeRotationFromEuler(fs)),h.material.toneMapped=it.getTransfer(x.colorSpace)!==yt,(u!==x||f!==x.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new rt(new bi(2,2),new $e({name:"BackgroundMaterial",uniforms:vo(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Ui,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=it.getTransfer(x.colorSpace)!==yt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,u=x,f=x.version,d=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function p(_,y){_.getRGB(qc,j0(i)),n.buffers.color.setClear(qc.r,qc.g,qc.b,y,o)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),c=y,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,p(a,c)},render:v,addToRenderList:g}}function xM(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=f(null),s=r,o=!1;function a(M,L,z,k,B){let q=!1,V=u(k,z,L);s!==V&&(s=V,l(s.object)),q=d(M,k,z,B),q&&m(M,k,z,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),(q||o)&&(o=!1,x(M,L,z,k),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,L,z){let k=z.wireframe===!0,B=n[M.id];B===void 0&&(B={},n[M.id]=B);let q=B[L.id];q===void 0&&(q={},B[L.id]=q);let V=q[k];return V===void 0&&(V=f(c()),q[k]=V),V}function f(M){let L=[],z=[],k=[];for(let B=0;B<t;B++)L[B]=0,z[B]=0,k[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:z,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,L,z,k){let B=s.attributes,q=L.attributes,V=0,j=z.getAttributes();for(let H in j)if(j[H].location>=0){let ue=B[H],fe=q[H];if(fe===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(fe=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(fe=M.instanceColor)),ue===void 0||ue.attribute!==fe||fe&&ue.data!==fe.data)return!0;V++}return s.attributesNum!==V||s.index!==k}function m(M,L,z,k){let B={},q=L.attributes,V=0,j=z.getAttributes();for(let H in j)if(j[H].location>=0){let ue=q[H];ue===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));let fe={};fe.attribute=ue,ue&&ue.data&&(fe.data=ue.data),B[H]=fe,V++}s.attributes=B,s.attributesNum=V,s.index=k}function v(){let M=s.newAttributes;for(let L=0,z=M.length;L<z;L++)M[L]=0}function g(M){p(M,0)}function p(M,L){let z=s.newAttributes,k=s.enabledAttributes,B=s.attributeDivisors;z[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),B[M]!==L&&(i.vertexAttribDivisor(M,L),B[M]=L)}function _(){let M=s.newAttributes,L=s.enabledAttributes;for(let z=0,k=L.length;z<k;z++)L[z]!==M[z]&&(i.disableVertexAttribArray(z),L[z]=0)}function y(M,L,z,k,B,q,V){V===!0?i.vertexAttribIPointer(M,L,z,B,q):i.vertexAttribPointer(M,L,z,k,B,q)}function x(M,L,z,k){v();let B=k.attributes,q=z.getAttributes(),V=L.defaultAttributeValues;for(let j in q){let H=q[j];if(H.location>=0){let te=B[j];if(te===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(te=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(te=M.instanceColor)),te!==void 0){let ue=te.normalized,fe=te.itemSize,Oe=e.get(te);if(Oe===void 0)continue;let Xe=Oe.buffer,Y=Oe.type,J=Oe.bytesPerElement,ge=Y===i.INT||Y===i.UNSIGNED_INT||te.gpuType===id;if(te.isInterleavedBufferAttribute){let ae=te.data,Re=ae.stride,ke=te.offset;if(ae.isInstancedInterleavedBuffer){for(let ze=0;ze<H.locationSize;ze++)p(H.location+ze,ae.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ze=0;ze<H.locationSize;ze++)g(H.location+ze);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let ze=0;ze<H.locationSize;ze++)y(H.location+ze,fe/H.locationSize,Y,ue,Re*J,(ke+fe/H.locationSize*ze)*J,ge)}else{if(te.isInstancedBufferAttribute){for(let ae=0;ae<H.locationSize;ae++)p(H.location+ae,te.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let ae=0;ae<H.locationSize;ae++)g(H.location+ae);i.bindBuffer(i.ARRAY_BUFFER,Xe);for(let ae=0;ae<H.locationSize;ae++)y(H.location+ae,fe/H.locationSize,Y,ue,fe*J,fe/H.locationSize*ae*J,ge)}}else if(V!==void 0){let ue=V[j];if(ue!==void 0)switch(ue.length){case 2:i.vertexAttrib2fv(H.location,ue);break;case 3:i.vertexAttrib3fv(H.location,ue);break;case 4:i.vertexAttrib4fv(H.location,ue);break;default:i.vertexAttrib1fv(H.location,ue)}}}}_()}function P(){C();for(let M in n){let L=n[M];for(let z in L){let k=L[z];for(let B in k)h(k[B].object),delete k[B];delete L[z]}delete n[M]}}function E(M){if(n[M.id]===void 0)return;let L=n[M.id];for(let z in L){let k=L[z];for(let B in k)h(k[B].object),delete k[B];delete L[z]}delete n[M.id]}function A(M){for(let L in n){let z=n[L];if(z[M.id]===void 0)continue;let k=z[M.id];for(let B in k)h(k[B].object),delete k[B];delete z[M.id]}}function C(){S(),o=!0,s!==r&&(s=r,l(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:C,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:g,disableUnusedAttributes:_}}function yM(i,e,t){let n;function r(l){n=l}function s(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,u){u!==0&&(i.drawArraysInstanced(n,l,h,u),t.update(h,n,u))}function a(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let d=0;for(let m=0;m<u;m++)d+=h[m];t.update(d,n,1)}function c(l,h,u,f){if(u===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<l.length;m++)o(l[m],h[m],f[m]);else{d.multiDrawArraysInstancedWEBGL(n,l,0,h,0,f,0,u);let m=0;for(let v=0;v<u;v++)m+=h[v]*f[v];t.update(m,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function _M(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==zn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let C=A===Cn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==ar&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Mi&&!C)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),y=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:P,maxSamples:E}}function MM(i){let e=this,t=null,n=0,r=!1,s=!1,o=new tr,a=new et,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||r;return r=f,n=u.length,d},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=h(u,f,0)},this.setState=function(u,f,d){let m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,p=i.get(u);if(!r||m===null||m.length===0||s&&!g)s?h(null):l();else{let _=s?0:n,y=_*4,x=p.clippingState||null;c.value=x,x=h(m,f,y,d);for(let P=0;P!==y;++P)x[P]=t[P];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(u,f,d,m){let v=u!==null?u.length:0,g=null;if(v!==0){if(g=c.value,m!==!0||g===null){let p=d+v*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let y=0,x=d;y!==v;++y,x+=4)o.copy(u[y]).applyMatrix4(_,a),o.normal.toArray(g,x),g[x+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}function SM(i){let e=new WeakMap;function t(o,a){return a===Nu?o.mapping=ao:a===Fu&&(o.mapping=co),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Nu||a===Fu)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new mf(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",r),t(l.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Fi=class extends gl{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,c=r-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eo=4,km=[.125,.215,.35,.446,.526,.582],vs=20,du=new Fi,Vm=new Ue,pu=null,mu=0,gu=0,vu=!1,ps=(1+Math.sqrt(5))/2,js=1/ps,Hm=[new I(-ps,js,0),new I(ps,js,0),new I(-js,0,ps),new I(js,0,ps),new I(0,ps,-js),new I(0,ps,js),new I(-1,1,-1),new I(1,1,-1),new I(-1,1,1),new I(1,1,1)],xl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100){pu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),gu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wm(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(pu,mu,gu),this._renderer.xr.enabled=vu,e.scissorTest=!1,Yc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ao||e.mapping===co?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pu=this._renderer.getRenderTarget(),mu=this._renderer.getActiveCubeFace(),gu=this._renderer.getActiveMipmapLevel(),vu=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Qt,minFilter:Qt,generateMipmaps:!1,type:Cn,format:zn,colorSpace:ln,depthBuffer:!1},r=Gm(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gm(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bM(s)),this._blurMaterial=wM(s,e,t)}return r}_compileMaterial(e){let t=new rt(this._lodPlanes[0],e);this._renderer.compile(t,du)}_sceneToCubeUV(e,t,n,r){let a=new Jt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Vm),h.toneMapping=Di,h.autoClear=!1;let d=new dn({name:"PMREM.Background",side:_n,depthWrite:!1,depthTest:!1}),m=new rt(new xs,d),v=!1,g=e.background;g?g.isColor&&(d.color.copy(g),e.background=null,v=!0):(d.color.copy(Vm),v=!0);for(let p=0;p<6;p++){let _=p%3;_===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):_===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));let y=this._cubeSize;Yc(r,_*y,p>2?y:0,y,y),h.setRenderTarget(r),v&&h.render(m,a),h.render(e,a)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=u,e.background=g}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ao||e.mapping===co;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wm());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new rt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let c=this._cubeSize;Yc(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,du)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Hm[(r-s-1)%Hm.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new rt(this._lodPlanes[r],l),f=l.uniforms,d=this._sizeLods[n]-1,m=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*vs-1),v=s/m,g=isFinite(s)?1+Math.floor(h*v):vs;g>vs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${vs}`);let p=[],_=0;for(let A=0;A<vs;++A){let C=A/v,S=Math.exp(-C*C/2);p.push(S),A===0?_+=S:A<g&&(_+=2*S)}for(let A=0;A<p.length;A++)p[A]=p[A]/_;f.envMap.value=e.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:y}=this;f.dTheta.value=m,f.mipInt.value=y-n;let x=this._sizeLods[r],P=3*x*(r>y-eo?r-y+eo:0),E=4*(this._cubeSize-x);Yc(t,P,E,3*x,2*x),c.setRenderTarget(t),c.render(u,du)}};function bM(i){let e=[],t=[],n=[],r=i,s=i-eo+1+km.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let c=1/a;o>i-eo?c=km[o-i+eo-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,u=1+l,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,m=6,v=3,g=2,p=1,_=new Float32Array(v*m*d),y=new Float32Array(g*m*d),x=new Float32Array(p*m*d);for(let E=0;E<d;E++){let A=E%3*2/3-1,C=E>2?0:-1,S=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];_.set(S,v*m*E),y.set(f,g*m*E);let M=[E,E,E,E,E,E];x.set(M,p*m*E)}let P=new ut;P.setAttribute("position",new ot(_,v)),P.setAttribute("uv",new ot(y,g)),P.setAttribute("faceIndex",new ot(x,p)),e.push(P),r>eo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Gm(i,e,t){let n=new tn(i,e,t);return n.texture.mapping=Gl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Yc(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function wM(i,e,t){let n=new Float32Array(vs),r=new I(0,1,0);return new $e({name:"SphericalGaussianBlur",defines:{n:vs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:dd(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Wm(){return new $e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dd(),fragmentShader:`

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
		`,blending:Li,depthTest:!1,depthWrite:!1})}function Xm(){return new $e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Li,depthTest:!1,depthWrite:!1})}function dd(){return`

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
	`}function TM(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Nu||c===Fu,h=c===ao||c===co;if(l||h){let u=e.get(a),f=u!==void 0?u.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new xl(i)),u=l?t.fromEquirectangular(a,u):t.fromCubemap(a,u),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),u.texture;if(u!==void 0)return u.texture;{let d=a.image;return l&&d&&d.height>0||h&&d&&r(d)?(t===null&&(t=new xl(i)),u=l?t.fromEquirectangular(a):t.fromCubemap(a),u.texture.pmremVersion=a.pmremVersion,e.set(a,u),a.addEventListener("dispose",s),u.texture):null}}}return a}function r(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function s(a){let c=a.target;c.removeEventListener("dispose",s);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function AM(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&xa("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function EM(i,e,t,n){let r={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&e.remove(f.index);for(let m in f.attributes)e.remove(f.attributes[m]);for(let m in f.morphAttributes){let v=f.morphAttributes[m];for(let g=0,p=v.length;g<p;g++)e.remove(v[g])}f.removeEventListener("dispose",o),delete r[f.id];let d=s.get(f);d&&(e.remove(d),s.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(u,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function c(u){let f=u.attributes;for(let m in f)e.update(f[m],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let m in d){let v=d[m];for(let g=0,p=v.length;g<p;g++)e.update(v[g],i.ARRAY_BUFFER)}}function l(u){let f=[],d=u.index,m=u.attributes.position,v=0;if(d!==null){let _=d.array;v=d.version;for(let y=0,x=_.length;y<x;y+=3){let P=_[y+0],E=_[y+1],A=_[y+2];f.push(P,E,E,A,A,P)}}else if(m!==void 0){let _=m.array;v=m.version;for(let y=0,x=_.length/3-1;y<x;y+=3){let P=y+0,E=y+1,A=y+2;f.push(P,E,E,A,A,P)}}else return;let g=new(Y0(f)?ml:pl)(f,1);g.version=v;let p=s.get(u);p&&e.remove(p),s.set(u,g)}function h(u){let f=s.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&l(u)}else l(u);return s.get(u)}return{get:a,update:c,getWireframeAttribute:h}}function RM(i,e,t){let n;function r(f){n=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function c(f,d){i.drawElements(n,d,s,f*o),t.update(d,n,1)}function l(f,d,m){m!==0&&(i.drawElementsInstanced(n,d,s,f*o,m),t.update(d,n,m))}function h(f,d,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,f,0,m);let g=0;for(let p=0;p<m;p++)g+=d[p];t.update(g,n,1)}function u(f,d,m,v){if(m===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<f.length;p++)l(f[p]/o,d[p],v[p]);else{g.multiDrawElementsInstancedWEBGL(n,d,0,s,f,0,v,0,m);let p=0;for(let _=0;_<m;_++)p+=d[_]*v[_];t.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function CM(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function IM(i,e,t){let n=new WeakMap,r=new ft;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(a);if(f===void 0||f.count!==u){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let d=a.morphAttributes.position!==void 0,m=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],y=0;d===!0&&(y=1),m===!0&&(y=2),v===!0&&(y=3);let x=a.attributes.position.count*y,P=1;x>e.maxTextureSize&&(P=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let E=new Float32Array(x*P*4*u),A=new mo(E,x,P,u);A.type=Mi,A.needsUpdate=!0;let C=y*4;for(let M=0;M<u;M++){let L=g[M],z=p[M],k=_[M],B=x*P*4*M;for(let q=0;q<L.count;q++){let V=q*C;d===!0&&(r.fromBufferAttribute(L,q),E[B+V+0]=r.x,E[B+V+1]=r.y,E[B+V+2]=r.z,E[B+V+3]=0),m===!0&&(r.fromBufferAttribute(z,q),E[B+V+4]=r.x,E[B+V+5]=r.y,E[B+V+6]=r.z,E[B+V+7]=0),v===!0&&(r.fromBufferAttribute(k,q),E[B+V+8]=r.x,E[B+V+9]=r.y,E[B+V+10]=r.z,E[B+V+11]=k.itemSize===4?r.w:1)}}f={count:u,texture:A,size:new ie(x,P)},n.set(a,f),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let v=0;v<l.length;v++)d+=l[v];let m=a.morphTargetsRelative?1:1-d;c.getUniforms().setValue(i,"morphTargetBaseInfluence",m),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:s}}function PM(i,e,t,n){let r=new WeakMap;function s(c){let l=n.render.frame,h=c.geometry,u=e.get(c,h);if(r.get(u)!==l&&(e.update(u),r.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),r.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==l&&(f.update(),r.set(f,l))}return u}function o(){r=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:o}}var xo=class extends en{constructor(e,t,n,r,s,o,a,c,l,h=io){if(h!==io&&h!==ho)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===io&&(n=cr),n===void 0&&h===ho&&(n=lo),super(null,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Zt,this.minFilter=c!==void 0?c:Zt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},K0=new en,qm=new xo(1,1),J0=new mo,Q0=new df,eg=new vl,Ym=[],Zm=[],jm=new Float32Array(16),$m=new Float32Array(9),Km=new Float32Array(4);function Co(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Ym[r];if(s===void 0&&(s=new Float32Array(r),Ym[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function rn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Yl(i,e){let t=Zm[e];t===void 0&&(t=new Int32Array(e),Zm[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function LM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function DM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),rn(t,e)}}function UM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),rn(t,e)}}function NM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),rn(t,e)}}function FM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;Km.set(n),i.uniformMatrix2fv(this.addr,!1,Km),rn(t,n)}}function OM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;$m.set(n),i.uniformMatrix3fv(this.addr,!1,$m),rn(t,n)}}function zM(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),rn(t,e)}else{if(nn(t,n))return;jm.set(n),i.uniformMatrix4fv(this.addr,!1,jm),rn(t,n)}}function BM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function kM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),rn(t,e)}}function VM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),rn(t,e)}}function HM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),rn(t,e)}}function GM(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function WM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),rn(t,e)}}function XM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),rn(t,e)}}function qM(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),rn(t,e)}}function YM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(qm.compareFunction=X0,s=qm):s=K0,t.setTexture2D(e||s,r)}function ZM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||Q0,r)}function jM(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||eg,r)}function $M(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||J0,r)}function KM(i){switch(i){case 5126:return LM;case 35664:return DM;case 35665:return UM;case 35666:return NM;case 35674:return FM;case 35675:return OM;case 35676:return zM;case 5124:case 35670:return BM;case 35667:case 35671:return kM;case 35668:case 35672:return VM;case 35669:case 35673:return HM;case 5125:return GM;case 36294:return WM;case 36295:return XM;case 36296:return qM;case 35678:case 36198:case 36298:case 36306:case 35682:return YM;case 35679:case 36299:case 36307:return ZM;case 35680:case 36300:case 36308:case 36293:return jM;case 36289:case 36303:case 36311:case 36292:return $M}}function JM(i,e){i.uniform1fv(this.addr,e)}function QM(i,e){let t=Co(e,this.size,2);i.uniform2fv(this.addr,t)}function eS(i,e){let t=Co(e,this.size,3);i.uniform3fv(this.addr,t)}function tS(i,e){let t=Co(e,this.size,4);i.uniform4fv(this.addr,t)}function nS(i,e){let t=Co(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function iS(i,e){let t=Co(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function rS(i,e){let t=Co(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function sS(i,e){i.uniform1iv(this.addr,e)}function oS(i,e){i.uniform2iv(this.addr,e)}function aS(i,e){i.uniform3iv(this.addr,e)}function cS(i,e){i.uniform4iv(this.addr,e)}function lS(i,e){i.uniform1uiv(this.addr,e)}function hS(i,e){i.uniform2uiv(this.addr,e)}function uS(i,e){i.uniform3uiv(this.addr,e)}function fS(i,e){i.uniform4uiv(this.addr,e)}function dS(i,e,t){let n=this.cache,r=e.length,s=Yl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||K0,s[o])}function pS(i,e,t){let n=this.cache,r=e.length,s=Yl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Q0,s[o])}function mS(i,e,t){let n=this.cache,r=e.length,s=Yl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||eg,s[o])}function gS(i,e,t){let n=this.cache,r=e.length,s=Yl(t,r);nn(n,s)||(i.uniform1iv(this.addr,s),rn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||J0,s[o])}function vS(i){switch(i){case 5126:return JM;case 35664:return QM;case 35665:return eS;case 35666:return tS;case 35674:return nS;case 35675:return iS;case 35676:return rS;case 5124:case 35670:return sS;case 35667:case 35671:return oS;case 35668:case 35672:return aS;case 35669:case 35673:return cS;case 5125:return lS;case 36294:return hS;case 36295:return uS;case 36296:return fS;case 35678:case 36198:case 36298:case 36306:case 35682:return dS;case 35679:case 36299:case 36307:return pS;case 35680:case 36300:case 36308:case 36293:return mS;case 36289:case 36303:case 36311:case 36292:return gS}}var gf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=KM(t.type)}},vf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vS(t.type)}},xf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},xu=/(\w+)(\])?(\[|\.)?/g;function Jm(i,e){i.seq.push(e),i.map[e.id]=e}function xS(i,e,t){let n=i.name,r=n.length;for(xu.lastIndex=0;;){let s=xu.exec(n),o=xu.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){Jm(t,l===void 0?new gf(a,i,e):new vf(a,i,e));break}else{let u=t.map[a];u===void 0&&(u=new xf(a),Jm(t,u)),t=u}}}var so=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);xS(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function Qm(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var yS=37297,_S=0;function MS(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var e0=new et;function SS(i){it._getMatrix(e0,it.workingColorSpace,i);let e=`mat3( ${e0.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(i)){case Xl:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function t0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=i.getShaderInfoLog(e).trim();if(n&&r==="")return"";let s=/ERROR: 0:(\d+)/.exec(r);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+MS(i.getShaderSource(e),o)}else return r}function bS(i,e){let t=SS(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function wS(i,e){let t;switch(e){case $f:t="Linear";break;case Kf:t="Reinhard";break;case Jf:t="Cineon";break;case Qf:t="ACESFilmic";break;case ed:t="AgX";break;case td:t="Neutral";break;case Ux:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Zc=new I;function TS(){it.getLuminanceCoefficients(Zc);let i=Zc.x.toFixed(4),e=Zc.y.toFixed(4),t=Zc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function AS(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ya).join(`
`)}function ES(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function RS(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ya(i){return i!==""}function n0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function i0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var CS=/^[ \t]*#include +<([\w\d./]+)>/gm;function yf(i){return i.replace(CS,PS)}var IS=new Map;function PS(i,e){let t=nt[e];if(t===void 0){let n=IS.get(e);if(n!==void 0)t=nt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return yf(t)}var LS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function r0(i){return i.replace(LS,DS)}function DS(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function s0(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function US(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===D0?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===mx?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function NS(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ao:case co:e="ENVMAP_TYPE_CUBE";break;case Gl:e="ENVMAP_TYPE_CUBE_UV";break}return e}function FS(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===co&&(e="ENVMAP_MODE_REFRACTION"),e}function OS(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case jf:e="ENVMAP_BLENDING_MULTIPLY";break;case Lx:e="ENVMAP_BLENDING_MIX";break;case Dx:e="ENVMAP_BLENDING_ADD";break}return e}function zS(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function BS(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,c=US(t),l=NS(t),h=FS(t),u=OS(t),f=zS(t),d=AS(t),m=ES(s),v=r.createProgram(),g,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ya).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(ya).join(`
`),p.length>0&&(p+=`
`)):(g=[s0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ya).join(`
`),p=[s0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Di?"#define TONE_MAPPING":"",t.toneMapping!==Di?nt.tonemapping_pars_fragment:"",t.toneMapping!==Di?wS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,bS("linearToOutputTexel",t.outputColorSpace),TS(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ya).join(`
`)),o=yf(o),o=n0(o,t),o=i0(o,t),a=yf(a),a=n0(a,t),a=i0(a,t),o=r0(o),a=r0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===xm?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,x=_+p+a,P=Qm(r,r.VERTEX_SHADER,y),E=Qm(r,r.FRAGMENT_SHADER,x);r.attachShader(v,P),r.attachShader(v,E),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(L){if(i.debug.checkShaderErrors){let z=r.getProgramInfoLog(v).trim(),k=r.getShaderInfoLog(P).trim(),B=r.getShaderInfoLog(E).trim(),q=!0,V=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,P,E);else{let j=t0(r,P,"vertex"),H=t0(r,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+z+`
`+j+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||B==="")&&(V=!1);V&&(L.diagnostics={runnable:q,programLog:z,vertexShader:{log:k,prefix:g},fragmentShader:{log:B,prefix:p}})}r.deleteShader(P),r.deleteShader(E),C=new so(r,v),S=RS(r,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(v,yS)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_S++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=E,this}var kS=0,_f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Mf(e),t.set(e,n)),n}},Mf=class{constructor(e){this.id=kS++,this.code=e,this.usedTimes=0}};function VS(i,e,t,n,r,s,o){let a=new dl,c=new _f,l=new Set,h=[],u=r.logarithmicDepthBuffer,f=r.vertexTextures,d=r.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(S){return l.add(S),S===0?"uv":`uv${S}`}function g(S,M,L,z,k){let B=z.fog,q=k.geometry,V=S.isMeshStandardMaterial?z.environment:null,j=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),H=j&&j.mapping===Gl?j.image.height:null,te=m[S.type];S.precision!==null&&(d=r.getMaxPrecision(S.precision),d!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",d,"instead."));let ue=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,fe=ue!==void 0?ue.length:0,Oe=0;q.morphAttributes.position!==void 0&&(Oe=1),q.morphAttributes.normal!==void 0&&(Oe=2),q.morphAttributes.color!==void 0&&(Oe=3);let Xe,Y,J,ge;if(te){let Mt=Pi[te];Xe=Mt.vertexShader,Y=Mt.fragmentShader}else Xe=S.vertexShader,Y=S.fragmentShader,c.update(S),J=c.getVertexShaderID(S),ge=c.getFragmentShaderID(S);let ae=i.getRenderTarget(),Re=i.state.buffers.depth.getReversed(),ke=k.isInstancedMesh===!0,ze=k.isBatchedMesh===!0,st=!!S.map,Q=!!S.matcap,se=!!j,D=!!S.aoMap,Ae=!!S.lightMap,re=!!S.bumpMap,Se=!!S.normalMap,he=!!S.displacementMap,Ve=!!S.emissiveMap,_e=!!S.metalnessMap,R=!!S.roughnessMap,b=S.anisotropy>0,G=S.clearcoat>0,$=S.dispersion>0,ne=S.iridescence>0,K=S.sheen>0,Ce=S.transmission>0,pe=b&&!!S.anisotropyMap,Me=G&&!!S.clearcoatMap,lt=G&&!!S.clearcoatNormalMap,oe=G&&!!S.clearcoatRoughnessMap,we=ne&&!!S.iridescenceMap,He=ne&&!!S.iridescenceThicknessMap,qe=K&&!!S.sheenColorMap,Te=K&&!!S.sheenRoughnessMap,ht=!!S.specularMap,tt=!!S.specularColorMap,Rt=!!S.specularIntensityMap,U=Ce&&!!S.transmissionMap,me=Ce&&!!S.thicknessMap,Z=!!S.gradientMap,ee=!!S.alphaMap,ye=S.alphaTest>0,ve=!!S.alphaHash,Je=!!S.extensions,Bt=Di;S.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Bt=i.toneMapping);let gn={shaderID:te,shaderType:S.type,shaderName:S.name,vertexShader:Xe,fragmentShader:Y,defines:S.defines,customVertexShaderID:J,customFragmentShaderID:ge,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:d,batching:ze,batchingColor:ze&&k._colorsTexture!==null,instancing:ke,instancingColor:ke&&k.instanceColor!==null,instancingMorph:ke&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ae===null?i.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:ln,alphaToCoverage:!!S.alphaToCoverage,map:st,matcap:Q,envMap:se,envMapMode:se&&j.mapping,envMapCubeUVHeight:H,aoMap:D,lightMap:Ae,bumpMap:re,normalMap:Se,displacementMap:f&&he,emissiveMap:Ve,normalMapObjectSpace:Se&&S.normalMapType===Hx,normalMapTangentSpace:Se&&S.normalMapType===hd,metalnessMap:_e,roughnessMap:R,anisotropy:b,anisotropyMap:pe,clearcoat:G,clearcoatMap:Me,clearcoatNormalMap:lt,clearcoatRoughnessMap:oe,dispersion:$,iridescence:ne,iridescenceMap:we,iridescenceThicknessMap:He,sheen:K,sheenColorMap:qe,sheenRoughnessMap:Te,specularMap:ht,specularColorMap:tt,specularIntensityMap:Rt,transmission:Ce,transmissionMap:U,thicknessMap:me,gradientMap:Z,opaque:S.transparent===!1&&S.blending===no&&S.alphaToCoverage===!1,alphaMap:ee,alphaTest:ye,alphaHash:ve,combine:S.combine,mapUv:st&&v(S.map.channel),aoMapUv:D&&v(S.aoMap.channel),lightMapUv:Ae&&v(S.lightMap.channel),bumpMapUv:re&&v(S.bumpMap.channel),normalMapUv:Se&&v(S.normalMap.channel),displacementMapUv:he&&v(S.displacementMap.channel),emissiveMapUv:Ve&&v(S.emissiveMap.channel),metalnessMapUv:_e&&v(S.metalnessMap.channel),roughnessMapUv:R&&v(S.roughnessMap.channel),anisotropyMapUv:pe&&v(S.anisotropyMap.channel),clearcoatMapUv:Me&&v(S.clearcoatMap.channel),clearcoatNormalMapUv:lt&&v(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:oe&&v(S.clearcoatRoughnessMap.channel),iridescenceMapUv:we&&v(S.iridescenceMap.channel),iridescenceThicknessMapUv:He&&v(S.iridescenceThicknessMap.channel),sheenColorMapUv:qe&&v(S.sheenColorMap.channel),sheenRoughnessMapUv:Te&&v(S.sheenRoughnessMap.channel),specularMapUv:ht&&v(S.specularMap.channel),specularColorMapUv:tt&&v(S.specularColorMap.channel),specularIntensityMapUv:Rt&&v(S.specularIntensityMap.channel),transmissionMapUv:U&&v(S.transmissionMap.channel),thicknessMapUv:me&&v(S.thicknessMap.channel),alphaMapUv:ee&&v(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Se||b),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!q.attributes.uv&&(st||ee),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Re,skinning:k.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Oe,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:Bt,decodeVideoTexture:st&&S.map.isVideoTexture===!0&&it.getTransfer(S.map.colorSpace)===yt,decodeVideoTextureEmissive:Ve&&S.emissiveMap.isVideoTexture===!0&&it.getTransfer(S.emissiveMap.colorSpace)===yt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Dt,flipSided:S.side===_n,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Je&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&S.extensions.multiDraw===!0||ze)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return gn.vertexUv1s=l.has(1),gn.vertexUv2s=l.has(2),gn.vertexUv3s=l.has(3),l.clear(),gn}function p(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let L in S.defines)M.push(L),M.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(_(M,S),y(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function _(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function y(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function x(S){let M=m[S.type],L;if(M){let z=Pi[M];L=qr.clone(z.uniforms)}else L=S.uniforms;return L}function P(S,M){let L;for(let z=0,k=h.length;z<k;z++){let B=h[z];if(B.cacheKey===M){L=B,++L.usedTimes;break}}return L===void 0&&(L=new BS(i,M,S,s),h.push(L)),L}function E(S){if(--S.usedTimes===0){let M=h.indexOf(S);h[M]=h[h.length-1],h.pop(),S.destroy()}}function A(S){c.remove(S)}function C(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:x,acquireProgram:P,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function HS(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function GS(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function o0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function a0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(u,f,d,m,v,g){let p=i[e];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:m,renderOrder:u.renderOrder,z:v,group:g},i[e]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=v,p.group=g),e++,p}function a(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?n.push(p):d.transparent===!0?r.push(p):t.push(p)}function c(u,f,d,m,v,g){let p=o(u,f,d,m,v,g);d.transmission>0?n.unshift(p):d.transparent===!0?r.unshift(p):t.unshift(p)}function l(u,f){t.length>1&&t.sort(u||GS),n.length>1&&n.sort(f||o0),r.length>1&&r.sort(f||o0)}function h(){for(let u=e,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:c,finish:h,sort:l}}function WS(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new a0,i.set(n,[o])):r>=s.length?(o=new a0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function XS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new I,color:new Ue};break;case"SpotLight":t={position:new I,direction:new I,color:new Ue,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new I,color:new Ue,distance:0,decay:0};break;case"HemisphereLight":t={direction:new I,skyColor:new Ue,groundColor:new Ue};break;case"RectAreaLight":t={color:new Ue,position:new I,halfWidth:new I,halfHeight:new I};break}return i[e.id]=t,t}}}function qS(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var YS=0;function ZS(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function jS(i){let e=new XS,t=qS(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new I);let r=new I,s=new Ie,o=new Ie;function a(l){let h=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let d=0,m=0,v=0,g=0,p=0,_=0,y=0,x=0,P=0,E=0,A=0;l.sort(ZS);for(let S=0,M=l.length;S<M;S++){let L=l[S],z=L.color,k=L.intensity,B=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=z.r*k,u+=z.g*k,f+=z.b*k;else if(L.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(L.sh.coefficients[V],k);A++}else if(L.isDirectionalLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let j=L.shadow,H=t.get(L);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=q,n.directionalShadowMatrix[d]=L.shadow.matrix,_++}n.directional[d]=V,d++}else if(L.isSpotLight){let V=e.get(L);V.position.setFromMatrixPosition(L.matrixWorld),V.color.copy(z).multiplyScalar(k),V.distance=B,V.coneCos=Math.cos(L.angle),V.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),V.decay=L.decay,n.spot[v]=V;let j=L.shadow;if(L.map&&(n.spotLightMap[P]=L.map,P++,j.updateMatrices(L),L.castShadow&&E++),n.spotLightMatrix[v]=j.matrix,L.castShadow){let H=t.get(L);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=q,x++}v++}else if(L.isRectAreaLight){let V=e.get(L);V.color.copy(z).multiplyScalar(k),V.halfWidth.set(L.width*.5,0,0),V.halfHeight.set(0,L.height*.5,0),n.rectArea[g]=V,g++}else if(L.isPointLight){let V=e.get(L);if(V.color.copy(L.color).multiplyScalar(L.intensity),V.distance=L.distance,V.decay=L.decay,L.castShadow){let j=L.shadow,H=t.get(L);H.shadowIntensity=j.intensity,H.shadowBias=j.bias,H.shadowNormalBias=j.normalBias,H.shadowRadius=j.radius,H.shadowMapSize=j.mapSize,H.shadowCameraNear=j.camera.near,H.shadowCameraFar=j.camera.far,n.pointShadow[m]=H,n.pointShadowMap[m]=q,n.pointShadowMatrix[m]=L.shadow.matrix,y++}n.point[m]=V,m++}else if(L.isHemisphereLight){let V=e.get(L);V.skyColor.copy(L.color).multiplyScalar(k),V.groundColor.copy(L.groundColor).multiplyScalar(k),n.hemi[p]=V,p++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=de.LTC_FLOAT_1,n.rectAreaLTC2=de.LTC_FLOAT_2):(n.rectAreaLTC1=de.LTC_HALF_1,n.rectAreaLTC2=de.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==d||C.pointLength!==m||C.spotLength!==v||C.rectAreaLength!==g||C.hemiLength!==p||C.numDirectionalShadows!==_||C.numPointShadows!==y||C.numSpotShadows!==x||C.numSpotMaps!==P||C.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=g,n.point.length=m,n.hemi.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=y,n.pointShadowMap.length=y,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=y,n.spotLightMatrix.length=x+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.directionalLength=d,C.pointLength=m,C.spotLength=v,C.rectAreaLength=g,C.hemiLength=p,C.numDirectionalShadows=_,C.numPointShadows=y,C.numSpotShadows=x,C.numSpotMaps=P,C.numLightProbes=A,n.version=YS++)}function c(l,h){let u=0,f=0,d=0,m=0,v=0,g=h.matrixWorldInverse;for(let p=0,_=l.length;p<_;p++){let y=l[p];if(y.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),u++}else if(y.isSpotLight){let x=n.spot[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),d++}else if(y.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(y.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),m++}else if(y.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(g),f++}else if(y.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(g),v++}}}return{setup:a,setupView:c,state:n}}function c0(i){let e=new jS(i),t=[],n=[];function r(h){l.camera=h,t.length=0,n.length=0}function s(h){t.push(h)}function o(h){n.push(h)}function a(){e.setup(t)}function c(h){e.setupView(t,h)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:a,setupLightsView:c,pushLight:s,pushShadow:o}}function $S(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new c0(i),e.set(r,[a])):s>=o.length?(a=new c0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Sf=class extends kn{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},bf=class extends kn{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},KS=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,JS=`uniform sampler2D shadow_pass;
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
}`;function QS(i,e,t){let n=new Ia,r=new ie,s=new ie,o=new ft,a=new Sf({depthPacking:Vx}),c=new bf,l={},h=t.maxTextureSize,u={[Ui]:_n,[_n]:Ui,[Dt]:Dt},f=new $e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:KS,fragmentShader:JS}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let m=new ut;m.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new rt(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=D0;let p=this.type;this.render=function(E,A,C){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Li),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=p!==er&&this.type===er,B=p===er&&this.type!==er;for(let q=0,V=E.length;q<V;q++){let j=E[q],H=j.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;r.copy(H.mapSize);let te=H.getFrameExtents();if(r.multiply(te),s.copy(H.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/te.x),r.x=s.x*te.x,H.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/te.y),r.y=s.y*te.y,H.mapSize.y=s.y)),H.map===null||k===!0||B===!0){let fe=this.type!==er?{minFilter:Zt,magFilter:Zt}:{};H.map!==null&&H.map.dispose(),H.map=new tn(r.x,r.y,fe),H.map.texture.name=j.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let ue=H.getViewportCount();for(let fe=0;fe<ue;fe++){let Oe=H.getViewport(fe);o.set(s.x*Oe.x,s.y*Oe.y,s.x*Oe.z,s.y*Oe.w),z.viewport(o),H.updateMatrices(j,fe),n=H.getFrustum(),x(A,C,H.camera,j,this.type)}H.isPointLightShadow!==!0&&this.type===er&&_(H,C),H.needsUpdate=!1}p=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,L)};function _(E,A){let C=e.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new tn(r.x,r.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,v,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,C,d,v,null)}function y(E,A,C,S){let M=null,L=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(L!==void 0)M=L;else if(M=C.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let z=M.uuid,k=A.uuid,B=l[z];B===void 0&&(B={},l[z]=B);let q=B[k];q===void 0&&(q=M.clone(),B[k]=q,A.addEventListener("dispose",P)),M=q}if(M.visible=A.visible,M.wireframe=A.wireframe,S===er?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,C.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let z=i.properties.get(M);z.light=C}return M}function x(E,A,C,S,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===er)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let k=e.update(E),B=E.material;if(Array.isArray(B)){let q=k.groups;for(let V=0,j=q.length;V<j;V++){let H=q[V],te=B[H.materialIndex];if(te&&te.visible){let ue=y(E,te,S,M);E.onBeforeShadow(i,E,A,C,k,ue,H),i.renderBufferDirect(C,null,k,ue,E,H),E.onAfterShadow(i,E,A,C,k,ue,H)}}}else if(B.visible){let q=y(E,B,S,M);E.onBeforeShadow(i,E,A,C,k,q,null),i.renderBufferDirect(C,null,k,q,E,null),E.onAfterShadow(i,E,A,C,k,q,null)}}let z=E.children;for(let k=0,B=z.length;k<B;k++)x(z[k],A,C,S,M)}function P(E){E.target.removeEventListener("dispose",P);for(let C in l){let S=l[C],M=E.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var eb={[Ru]:Cu,[Iu]:Du,[Pu]:Uu,[oo]:Lu,[Cu]:Ru,[Du]:Iu,[Uu]:Pu,[Lu]:oo};function tb(i,e){function t(){let U=!1,me=new ft,Z=null,ee=new ft(0,0,0,0);return{setMask:function(ye){Z!==ye&&!U&&(i.colorMask(ye,ye,ye,ye),Z=ye)},setLocked:function(ye){U=ye},setClear:function(ye,ve,Je,Bt,gn){gn===!0&&(ye*=Bt,ve*=Bt,Je*=Bt),me.set(ye,ve,Je,Bt),ee.equals(me)===!1&&(i.clearColor(ye,ve,Je,Bt),ee.copy(me))},reset:function(){U=!1,Z=null,ee.set(-1,0,0,0)}}}function n(){let U=!1,me=!1,Z=null,ee=null,ye=null;return{setReversed:function(ve){if(me!==ve){let Je=e.get("EXT_clip_control");me?Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.ZERO_TO_ONE_EXT):Je.clipControlEXT(Je.LOWER_LEFT_EXT,Je.NEGATIVE_ONE_TO_ONE_EXT);let Bt=ye;ye=null,this.setClear(Bt)}me=ve},getReversed:function(){return me},setTest:function(ve){ve?ae(i.DEPTH_TEST):Re(i.DEPTH_TEST)},setMask:function(ve){Z!==ve&&!U&&(i.depthMask(ve),Z=ve)},setFunc:function(ve){if(me&&(ve=eb[ve]),ee!==ve){switch(ve){case Ru:i.depthFunc(i.NEVER);break;case Cu:i.depthFunc(i.ALWAYS);break;case Iu:i.depthFunc(i.LESS);break;case oo:i.depthFunc(i.LEQUAL);break;case Pu:i.depthFunc(i.EQUAL);break;case Lu:i.depthFunc(i.GEQUAL);break;case Du:i.depthFunc(i.GREATER);break;case Uu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=ve}},setLocked:function(ve){U=ve},setClear:function(ve){ye!==ve&&(me&&(ve=1-ve),i.clearDepth(ve),ye=ve)},reset:function(){U=!1,Z=null,ee=null,ye=null,me=!1}}}function r(){let U=!1,me=null,Z=null,ee=null,ye=null,ve=null,Je=null,Bt=null,gn=null;return{setTest:function(Mt){U||(Mt?ae(i.STENCIL_TEST):Re(i.STENCIL_TEST))},setMask:function(Mt){me!==Mt&&!U&&(i.stencilMask(Mt),me=Mt)},setFunc:function(Mt,mi,qi){(Z!==Mt||ee!==mi||ye!==qi)&&(i.stencilFunc(Mt,mi,qi),Z=Mt,ee=mi,ye=qi)},setOp:function(Mt,mi,qi){(ve!==Mt||Je!==mi||Bt!==qi)&&(i.stencilOp(Mt,mi,qi),ve=Mt,Je=mi,Bt=qi)},setLocked:function(Mt){U=Mt},setClear:function(Mt){gn!==Mt&&(i.clearStencil(Mt),gn=Mt)},reset:function(){U=!1,me=null,Z=null,ee=null,ye=null,ve=null,Je=null,Bt=null,gn=null}}}let s=new t,o=new n,a=new r,c=new WeakMap,l=new WeakMap,h={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,y=null,x=null,P=null,E=null,A=new Ue(0,0,0),C=0,S=!1,M=null,L=null,z=null,k=null,B=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,j=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(H)[1]),V=j>=1):H.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),V=j>=2);let te=null,ue={},fe=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),Xe=new ft().fromArray(fe),Y=new ft().fromArray(Oe);function J(U,me,Z,ee){let ye=new Uint8Array(4),ve=i.createTexture();i.bindTexture(U,ve),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Je=0;Je<Z;Je++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(me,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(me+Je,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return ve}let ge={};ge[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ge[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ge[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ge[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),ae(i.DEPTH_TEST),o.setFunc(oo),re(!1),Se(dm),ae(i.CULL_FACE),D(Li);function ae(U){h[U]!==!0&&(i.enable(U),h[U]=!0)}function Re(U){h[U]!==!1&&(i.disable(U),h[U]=!1)}function ke(U,me){return u[U]!==me?(i.bindFramebuffer(U,me),u[U]=me,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=me),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=me),!0):!1}function ze(U,me){let Z=d,ee=!1;if(U){Z=f.get(me),Z===void 0&&(Z=[],f.set(me,Z));let ye=U.textures;if(Z.length!==ye.length||Z[0]!==i.COLOR_ATTACHMENT0){for(let ve=0,Je=ye.length;ve<Je;ve++)Z[ve]=i.COLOR_ATTACHMENT0+ve;Z.length=ye.length,ee=!0}}else Z[0]!==i.BACK&&(Z[0]=i.BACK,ee=!0);ee&&i.drawBuffers(Z)}function st(U){return m!==U?(i.useProgram(U),m=U,!0):!1}let Q={[ms]:i.FUNC_ADD,[gx]:i.FUNC_SUBTRACT,[vx]:i.FUNC_REVERSE_SUBTRACT};Q[xx]=i.MIN,Q[yx]=i.MAX;let se={[_x]:i.ZERO,[Xr]:i.ONE,[Mx]:i.SRC_COLOR,[Eu]:i.SRC_ALPHA,[Ex]:i.SRC_ALPHA_SATURATE,[Tx]:i.DST_COLOR,[bx]:i.DST_ALPHA,[Sx]:i.ONE_MINUS_SRC_COLOR,[Ni]:i.ONE_MINUS_SRC_ALPHA,[Ax]:i.ONE_MINUS_DST_COLOR,[wx]:i.ONE_MINUS_DST_ALPHA,[Rx]:i.CONSTANT_COLOR,[Cx]:i.ONE_MINUS_CONSTANT_COLOR,[Ix]:i.CONSTANT_ALPHA,[Px]:i.ONE_MINUS_CONSTANT_ALPHA};function D(U,me,Z,ee,ye,ve,Je,Bt,gn,Mt){if(U===Li){v===!0&&(Re(i.BLEND),v=!1);return}if(v===!1&&(ae(i.BLEND),v=!0),U!==Wr){if(U!==g||Mt!==S){if((p!==ms||x!==ms)&&(i.blendEquation(i.FUNC_ADD),p=ms,x=ms),Mt)switch(U){case no:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFunc(i.ONE,i.ONE);break;case pm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mm:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case no:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Si:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case pm:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case mm:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,y=null,P=null,E=null,A.set(0,0,0),C=0,g=U,S=Mt}return}ye=ye||me,ve=ve||Z,Je=Je||ee,(me!==p||ye!==x)&&(i.blendEquationSeparate(Q[me],Q[ye]),p=me,x=ye),(Z!==_||ee!==y||ve!==P||Je!==E)&&(i.blendFuncSeparate(se[Z],se[ee],se[ve],se[Je]),_=Z,y=ee,P=ve,E=Je),(Bt.equals(A)===!1||gn!==C)&&(i.blendColor(Bt.r,Bt.g,Bt.b,gn),A.copy(Bt),C=gn),g=U,S=!1}function Ae(U,me){U.side===Dt?Re(i.CULL_FACE):ae(i.CULL_FACE);let Z=U.side===_n;me&&(Z=!Z),re(Z),U.blending===no&&U.transparent===!1?D(Li):D(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let ee=U.stencilWrite;a.setTest(ee),ee&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Ve(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):Re(i.SAMPLE_ALPHA_TO_COVERAGE)}function re(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function Se(U){U!==dx?(ae(i.CULL_FACE),U!==L&&(U===dm?i.cullFace(i.BACK):U===px?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Re(i.CULL_FACE),L=U}function he(U){U!==z&&(V&&i.lineWidth(U),z=U)}function Ve(U,me,Z){U?(ae(i.POLYGON_OFFSET_FILL),(k!==me||B!==Z)&&(i.polygonOffset(me,Z),k=me,B=Z)):Re(i.POLYGON_OFFSET_FILL)}function _e(U){U?ae(i.SCISSOR_TEST):Re(i.SCISSOR_TEST)}function R(U){U===void 0&&(U=i.TEXTURE0+q-1),te!==U&&(i.activeTexture(U),te=U)}function b(U,me,Z){Z===void 0&&(te===null?Z=i.TEXTURE0+q-1:Z=te);let ee=ue[Z];ee===void 0&&(ee={type:void 0,texture:void 0},ue[Z]=ee),(ee.type!==U||ee.texture!==me)&&(te!==Z&&(i.activeTexture(Z),te=Z),i.bindTexture(U,me||ge[U]),ee.type=U,ee.texture=me)}function G(){let U=ue[te];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function $(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ce(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pe(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function lt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function oe(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function we(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function He(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function qe(U){Xe.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Xe.copy(U))}function Te(U){Y.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Y.copy(U))}function ht(U,me){let Z=l.get(me);Z===void 0&&(Z=new WeakMap,l.set(me,Z));let ee=Z.get(U);ee===void 0&&(ee=i.getUniformBlockIndex(me,U.name),Z.set(U,ee))}function tt(U,me){let ee=l.get(me).get(U);c.get(me)!==ee&&(i.uniformBlockBinding(me,ee,U.__bindingPointIndex),c.set(me,ee))}function Rt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},te=null,ue={},u={},f=new WeakMap,d=[],m=null,v=!1,g=null,p=null,_=null,y=null,x=null,P=null,E=null,A=new Ue(0,0,0),C=0,S=!1,M=null,L=null,z=null,k=null,B=null,Xe.set(0,0,i.canvas.width,i.canvas.height),Y.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:ae,disable:Re,bindFramebuffer:ke,drawBuffers:ze,useProgram:st,setBlending:D,setMaterial:Ae,setFlipSided:re,setCullFace:Se,setLineWidth:he,setPolygonOffset:Ve,setScissorTest:_e,activeTexture:R,bindTexture:b,unbindTexture:G,compressedTexImage2D:$,compressedTexImage3D:ne,texImage2D:we,texImage3D:He,updateUBOMapping:ht,uniformBlockBinding:tt,texStorage2D:lt,texStorage3D:oe,texSubImage2D:K,texSubImage3D:Ce,compressedTexSubImage2D:pe,compressedTexSubImage3D:Me,scissor:qe,viewport:Te,reset:Rt}}function l0(i,e,t,n){let r=nb(n);switch(t){case z0:return i*e;case k0:return i*e;case V0:return i*e*2;case Ro:return i*e/r.components*r.byteLength;case od:return i*e/r.components*r.byteLength;case H0:return i*e*2/r.components*r.byteLength;case ad:return i*e*2/r.components*r.byteLength;case B0:return i*e*3/r.components*r.byteLength;case zn:return i*e*4/r.components*r.byteLength;case cd:return i*e*4/r.components*r.byteLength;case sl:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case al:case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case zu:case ku:return Math.max(i,16)*Math.max(e,8)/4;case Ou:case Bu:return Math.max(i,8)*Math.max(e,8)/2;case Vu:case Hu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Gu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Xu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case qu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Zu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case ju:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case $u:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ku:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Ju:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ef:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tf:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nf:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case rf:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ll:case sf:case of:return Math.ceil(i/4)*Math.ceil(e/4)*16;case G0:case af:return Math.ceil(i/4)*Math.ceil(e/4)*8;case cf:case lf:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function nb(i){switch(i){case ar:case N0:return{byteLength:1,components:1};case Ra:case F0:case Cn:return{byteLength:2,components:1};case rd:case sd:return{byteLength:2,components:4};case cr:case id:case Mi:return{byteLength:4,components:1};case O0:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ib(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ie,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return d?new OffscreenCanvas(R,b):Ca("canvas")}function v(R,b,G){let $=1,ne=_e(R);if((ne.width>G||ne.height>G)&&($=G/Math.max(ne.width,ne.height)),$<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let K=Math.floor($*ne.width),Ce=Math.floor($*ne.height);u===void 0&&(u=m(K,Ce));let pe=b?m(K,Ce):u;return pe.width=K,pe.height=Ce,pe.getContext("2d").drawImage(R,0,0,K,Ce),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+K+"x"+Ce+")."),pe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function g(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function _(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function y(R,b,G,$,ne=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let K=b;if(b===i.RED&&(G===i.FLOAT&&(K=i.R32F),G===i.HALF_FLOAT&&(K=i.R16F),G===i.UNSIGNED_BYTE&&(K=i.R8)),b===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.R8UI),G===i.UNSIGNED_SHORT&&(K=i.R16UI),G===i.UNSIGNED_INT&&(K=i.R32UI),G===i.BYTE&&(K=i.R8I),G===i.SHORT&&(K=i.R16I),G===i.INT&&(K=i.R32I)),b===i.RG&&(G===i.FLOAT&&(K=i.RG32F),G===i.HALF_FLOAT&&(K=i.RG16F),G===i.UNSIGNED_BYTE&&(K=i.RG8)),b===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RG8UI),G===i.UNSIGNED_SHORT&&(K=i.RG16UI),G===i.UNSIGNED_INT&&(K=i.RG32UI),G===i.BYTE&&(K=i.RG8I),G===i.SHORT&&(K=i.RG16I),G===i.INT&&(K=i.RG32I)),b===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGB8UI),G===i.UNSIGNED_SHORT&&(K=i.RGB16UI),G===i.UNSIGNED_INT&&(K=i.RGB32UI),G===i.BYTE&&(K=i.RGB8I),G===i.SHORT&&(K=i.RGB16I),G===i.INT&&(K=i.RGB32I)),b===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),G===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),G===i.UNSIGNED_INT&&(K=i.RGBA32UI),G===i.BYTE&&(K=i.RGBA8I),G===i.SHORT&&(K=i.RGBA16I),G===i.INT&&(K=i.RGBA32I)),b===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),b===i.RGBA){let Ce=ne?Xl:it.getTransfer($);G===i.FLOAT&&(K=i.RGBA32F),G===i.HALF_FLOAT&&(K=i.RGBA16F),G===i.UNSIGNED_BYTE&&(K=Ce===yt?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function x(R,b){let G;return R?b===null||b===cr||b===lo?G=i.DEPTH24_STENCIL8:b===Mi?G=i.DEPTH32F_STENCIL8:b===Ra&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===cr||b===lo?G=i.DEPTH_COMPONENT24:b===Mi?G=i.DEPTH_COMPONENT32F:b===Ra&&(G=i.DEPTH_COMPONENT16),G}function P(R,b){return g(R)===!0||R.isFramebufferTexture&&R.minFilter!==Zt&&R.minFilter!==Qt?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function E(R){let b=R.target;b.removeEventListener("dispose",E),C(b),b.isVideoTexture&&h.delete(b)}function A(R){let b=R.target;b.removeEventListener("dispose",A),M(b)}function C(R){let b=n.get(R);if(b.__webglInit===void 0)return;let G=R.source,$=f.get(G);if($){let ne=$[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&S(R),Object.keys($).length===0&&f.delete(G)}n.remove(R)}function S(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let G=R.source,$=f.get(G);delete $[b.__cacheKey],o.memory.textures--}function M(R){let b=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(b.__webglFramebuffer[$]))for(let ne=0;ne<b.__webglFramebuffer[$].length;ne++)i.deleteFramebuffer(b.__webglFramebuffer[$][ne]);else i.deleteFramebuffer(b.__webglFramebuffer[$]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[$])}else{if(Array.isArray(b.__webglFramebuffer))for(let $=0;$<b.__webglFramebuffer.length;$++)i.deleteFramebuffer(b.__webglFramebuffer[$]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let $=0;$<b.__webglColorRenderbuffer.length;$++)b.__webglColorRenderbuffer[$]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[$]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let G=R.textures;for(let $=0,ne=G.length;$<ne;$++){let K=n.get(G[$]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(G[$])}n.remove(R)}let L=0;function z(){L=0}function k(){let R=L;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),L+=1,R}function B(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function q(R,b){let G=n.get(R);if(R.isVideoTexture&&he(R),R.isRenderTargetTexture===!1&&R.version>0&&G.__version!==R.version){let $=R.image;if($===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(G,R,b);return}}t.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+b)}function V(R,b){let G=n.get(R);if(R.version>0&&G.__version!==R.version){Y(G,R,b);return}t.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+b)}function j(R,b){let G=n.get(R);if(R.version>0&&G.__version!==R.version){Y(G,R,b);return}t.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+b)}function H(R,b){let G=n.get(R);if(R.version>0&&G.__version!==R.version){J(G,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+b)}let te={[or]:i.REPEAT,[ir]:i.CLAMP_TO_EDGE,[Ea]:i.MIRRORED_REPEAT},ue={[Zt]:i.NEAREST,[nd]:i.NEAREST_MIPMAP_NEAREST,[Ks]:i.NEAREST_MIPMAP_LINEAR,[Qt]:i.LINEAR,[_a]:i.LINEAR_MIPMAP_NEAREST,[qn]:i.LINEAR_MIPMAP_LINEAR},fe={[Gx]:i.NEVER,[jx]:i.ALWAYS,[Wx]:i.LESS,[X0]:i.LEQUAL,[Xx]:i.EQUAL,[Zx]:i.GEQUAL,[qx]:i.GREATER,[Yx]:i.NOTEQUAL};function Oe(R,b){if(b.type===Mi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Qt||b.magFilter===_a||b.magFilter===Ks||b.magFilter===qn||b.minFilter===Qt||b.minFilter===_a||b.minFilter===Ks||b.minFilter===qn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,te[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,te[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,te[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,ue[b.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,ue[b.minFilter]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,fe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zt||b.minFilter!==Ks&&b.minFilter!==qn||b.type===Mi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let G=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function Xe(R,b){let G=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",E));let $=b.source,ne=f.get($);ne===void 0&&(ne={},f.set($,ne));let K=B(b);if(K!==R.__cacheKey){ne[K]===void 0&&(ne[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),ne[K].usedTimes++;let Ce=ne[R.__cacheKey];Ce!==void 0&&(ne[R.__cacheKey].usedTimes--,Ce.usedTimes===0&&S(b)),R.__cacheKey=K,R.__webglTexture=ne[K].texture}return G}function Y(R,b,G){let $=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&($=i.TEXTURE_3D);let ne=Xe(R,b),K=b.source;t.bindTexture($,R.__webglTexture,i.TEXTURE0+G);let Ce=n.get(K);if(K.version!==Ce.__version||ne===!0){t.activeTexture(i.TEXTURE0+G);let pe=it.getPrimaries(it.workingColorSpace),Me=b.colorSpace===On?null:it.getPrimaries(b.colorSpace),lt=b.colorSpace===On||pe===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let oe=v(b.image,!1,r.maxTextureSize);oe=Ve(b,oe);let we=s.convert(b.format,b.colorSpace),He=s.convert(b.type),qe=y(b.internalFormat,we,He,b.colorSpace,b.isVideoTexture);Oe($,b);let Te,ht=b.mipmaps,tt=b.isVideoTexture!==!0,Rt=Ce.__version===void 0||ne===!0,U=K.dataReady,me=P(b,oe);if(b.isDepthTexture)qe=x(b.format===ho,b.type),Rt&&(tt?t.texStorage2D(i.TEXTURE_2D,1,qe,oe.width,oe.height):t.texImage2D(i.TEXTURE_2D,0,qe,oe.width,oe.height,0,we,He,null));else if(b.isDataTexture)if(ht.length>0){tt&&Rt&&t.texStorage2D(i.TEXTURE_2D,me,qe,ht[0].width,ht[0].height);for(let Z=0,ee=ht.length;Z<ee;Z++)Te=ht[Z],tt?U&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Te.width,Te.height,we,He,Te.data):t.texImage2D(i.TEXTURE_2D,Z,qe,Te.width,Te.height,0,we,He,Te.data);b.generateMipmaps=!1}else tt?(Rt&&t.texStorage2D(i.TEXTURE_2D,me,qe,oe.width,oe.height),U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe.width,oe.height,we,He,oe.data)):t.texImage2D(i.TEXTURE_2D,0,qe,oe.width,oe.height,0,we,He,oe.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){tt&&Rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,qe,ht[0].width,ht[0].height,oe.depth);for(let Z=0,ee=ht.length;Z<ee;Z++)if(Te=ht[Z],b.format!==zn)if(we!==null)if(tt){if(U)if(b.layerUpdates.size>0){let ye=l0(Te.width,Te.height,b.format,b.type);for(let ve of b.layerUpdates){let Je=Te.data.subarray(ve*ye/Te.data.BYTES_PER_ELEMENT,(ve+1)*ye/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,ve,Te.width,Te.height,1,we,Je)}b.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Te.width,Te.height,oe.depth,we,Te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Z,qe,Te.width,Te.height,oe.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else tt?U&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Z,0,0,0,Te.width,Te.height,oe.depth,we,He,Te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Z,qe,Te.width,Te.height,oe.depth,0,we,He,Te.data)}else{tt&&Rt&&t.texStorage2D(i.TEXTURE_2D,me,qe,ht[0].width,ht[0].height);for(let Z=0,ee=ht.length;Z<ee;Z++)Te=ht[Z],b.format!==zn?we!==null?tt?U&&t.compressedTexSubImage2D(i.TEXTURE_2D,Z,0,0,Te.width,Te.height,we,Te.data):t.compressedTexImage2D(i.TEXTURE_2D,Z,qe,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):tt?U&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,Te.width,Te.height,we,He,Te.data):t.texImage2D(i.TEXTURE_2D,Z,qe,Te.width,Te.height,0,we,He,Te.data)}else if(b.isDataArrayTexture)if(tt){if(Rt&&t.texStorage3D(i.TEXTURE_2D_ARRAY,me,qe,oe.width,oe.height,oe.depth),U)if(b.layerUpdates.size>0){let Z=l0(oe.width,oe.height,b.format,b.type);for(let ee of b.layerUpdates){let ye=oe.data.subarray(ee*Z/oe.data.BYTES_PER_ELEMENT,(ee+1)*Z/oe.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ee,oe.width,oe.height,1,we,He,ye)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,oe.width,oe.height,oe.depth,we,He,oe.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,qe,oe.width,oe.height,oe.depth,0,we,He,oe.data);else if(b.isData3DTexture)tt?(Rt&&t.texStorage3D(i.TEXTURE_3D,me,qe,oe.width,oe.height,oe.depth),U&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,oe.width,oe.height,oe.depth,we,He,oe.data)):t.texImage3D(i.TEXTURE_3D,0,qe,oe.width,oe.height,oe.depth,0,we,He,oe.data);else if(b.isFramebufferTexture){if(Rt)if(tt)t.texStorage2D(i.TEXTURE_2D,me,qe,oe.width,oe.height);else{let Z=oe.width,ee=oe.height;for(let ye=0;ye<me;ye++)t.texImage2D(i.TEXTURE_2D,ye,qe,Z,ee,0,we,He,null),Z>>=1,ee>>=1}}else if(ht.length>0){if(tt&&Rt){let Z=_e(ht[0]);t.texStorage2D(i.TEXTURE_2D,me,qe,Z.width,Z.height)}for(let Z=0,ee=ht.length;Z<ee;Z++)Te=ht[Z],tt?U&&t.texSubImage2D(i.TEXTURE_2D,Z,0,0,we,He,Te):t.texImage2D(i.TEXTURE_2D,Z,qe,we,He,Te);b.generateMipmaps=!1}else if(tt){if(Rt){let Z=_e(oe);t.texStorage2D(i.TEXTURE_2D,me,qe,Z.width,Z.height)}U&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,we,He,oe)}else t.texImage2D(i.TEXTURE_2D,0,qe,we,He,oe);g(b)&&p($),Ce.__version=K.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function J(R,b,G){if(b.image.length!==6)return;let $=Xe(R,b),ne=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+G);let K=n.get(ne);if(ne.version!==K.__version||$===!0){t.activeTexture(i.TEXTURE0+G);let Ce=it.getPrimaries(it.workingColorSpace),pe=b.colorSpace===On?null:it.getPrimaries(b.colorSpace),Me=b.colorSpace===On||Ce===pe?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);let lt=b.isCompressedTexture||b.image[0].isCompressedTexture,oe=b.image[0]&&b.image[0].isDataTexture,we=[];for(let ee=0;ee<6;ee++)!lt&&!oe?we[ee]=v(b.image[ee],!0,r.maxCubemapSize):we[ee]=oe?b.image[ee].image:b.image[ee],we[ee]=Ve(b,we[ee]);let He=we[0],qe=s.convert(b.format,b.colorSpace),Te=s.convert(b.type),ht=y(b.internalFormat,qe,Te,b.colorSpace),tt=b.isVideoTexture!==!0,Rt=K.__version===void 0||$===!0,U=ne.dataReady,me=P(b,He);Oe(i.TEXTURE_CUBE_MAP,b);let Z;if(lt){tt&&Rt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,me,ht,He.width,He.height);for(let ee=0;ee<6;ee++){Z=we[ee].mipmaps;for(let ye=0;ye<Z.length;ye++){let ve=Z[ye];b.format!==zn?qe!==null?tt?U&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,ve.width,ve.height,qe,ve.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,ht,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):tt?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,0,0,ve.width,ve.height,qe,Te,ve.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye,ht,ve.width,ve.height,0,qe,Te,ve.data)}}}else{if(Z=b.mipmaps,tt&&Rt){Z.length>0&&me++;let ee=_e(we[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,me,ht,ee.width,ee.height)}for(let ee=0;ee<6;ee++)if(oe){tt?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,we[ee].width,we[ee].height,qe,Te,we[ee].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ht,we[ee].width,we[ee].height,0,qe,Te,we[ee].data);for(let ye=0;ye<Z.length;ye++){let Je=Z[ye].image[ee].image;tt?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,Je.width,Je.height,qe,Te,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,ht,Je.width,Je.height,0,qe,Te,Je.data)}}else{tt?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,0,0,qe,Te,we[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0,ht,qe,Te,we[ee]);for(let ye=0;ye<Z.length;ye++){let ve=Z[ye];tt?U&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,0,0,qe,Te,ve.image[ee]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ye+1,ht,qe,Te,ve.image[ee])}}}g(b)&&p(i.TEXTURE_CUBE_MAP),K.__version=ne.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function ge(R,b,G,$,ne,K){let Ce=s.convert(G.format,G.colorSpace),pe=s.convert(G.type),Me=y(G.internalFormat,Ce,pe,G.colorSpace),lt=n.get(b),oe=n.get(G);if(oe.__renderTarget=b,!lt.__hasExternalTextures){let we=Math.max(1,b.width>>K),He=Math.max(1,b.height>>K);ne===i.TEXTURE_3D||ne===i.TEXTURE_2D_ARRAY?t.texImage3D(ne,K,Me,we,He,b.depth,0,Ce,pe,null):t.texImage2D(ne,K,Me,we,He,0,Ce,pe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),Se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,ne,oe.__webglTexture,0,re(b)):(ne===i.TEXTURE_2D||ne>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,ne,oe.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(R,b,G){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let $=b.depthTexture,ne=$&&$.isDepthTexture?$.type:null,K=x(b.stencilBuffer,ne),Ce=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,pe=re(b);Se(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,pe,K,b.width,b.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,pe,K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ce,i.RENDERBUFFER,R)}else{let $=b.textures;for(let ne=0;ne<$.length;ne++){let K=$[ne],Ce=s.convert(K.format,K.colorSpace),pe=s.convert(K.type),Me=y(K.internalFormat,Ce,pe,K.colorSpace),lt=re(b);G&&Se(b)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,lt,Me,b.width,b.height):Se(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,lt,Me,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Me,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Re(R,b){if(b&&b.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let $=n.get(b.depthTexture);$.__renderTarget=b,(!$.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),q(b.depthTexture,0);let ne=$.__webglTexture,K=re(b);if(b.depthTexture.format===io)Se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,ne,0);else if(b.depthTexture.format===ho)Se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,ne,0);else throw new Error("Unknown depthTexture format")}function ke(R){let b=n.get(R),G=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let $=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),$){let ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,$.removeEventListener("dispose",ne)};$.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=$}if(R.depthTexture&&!b.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");Re(b.__webglFramebuffer,R)}else if(G){b.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[$]),b.__webglDepthbuffer[$]===void 0)b.__webglDepthbuffer[$]=i.createRenderbuffer(),ae(b.__webglDepthbuffer[$],R,!1);else{let ne=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,K)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ae(b.__webglDepthbuffer,R,!1);else{let $=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ne),i.framebufferRenderbuffer(i.FRAMEBUFFER,$,i.RENDERBUFFER,ne)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ze(R,b,G){let $=n.get(R);b!==void 0&&ge($.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&ke(R)}function st(R){let b=R.texture,G=n.get(R),$=n.get(b);R.addEventListener("dispose",A);let ne=R.textures,K=R.isWebGLCubeRenderTarget===!0,Ce=ne.length>1;if(Ce||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=b.version,o.memory.textures++),K){G.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer[pe]=[];for(let Me=0;Me<b.mipmaps.length;Me++)G.__webglFramebuffer[pe][Me]=i.createFramebuffer()}else G.__webglFramebuffer[pe]=i.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){G.__webglFramebuffer=[];for(let pe=0;pe<b.mipmaps.length;pe++)G.__webglFramebuffer[pe]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Ce)for(let pe=0,Me=ne.length;pe<Me;pe++){let lt=n.get(ne[pe]);lt.__webglTexture===void 0&&(lt.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&Se(R)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let pe=0;pe<ne.length;pe++){let Me=ne[pe];G.__webglColorRenderbuffer[pe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[pe]);let lt=s.convert(Me.format,Me.colorSpace),oe=s.convert(Me.type),we=y(Me.internalFormat,lt,oe,Me.colorSpace,R.isXRRenderTarget===!0),He=re(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,He,we,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+pe,i.RENDERBUFFER,G.__webglColorRenderbuffer[pe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(G.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,b);for(let pe=0;pe<6;pe++)if(b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)ge(G.__webglFramebuffer[pe][Me],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Me);else ge(G.__webglFramebuffer[pe],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);g(b)&&p(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ce){for(let pe=0,Me=ne.length;pe<Me;pe++){let lt=ne[pe],oe=n.get(lt);t.bindTexture(i.TEXTURE_2D,oe.__webglTexture),Oe(i.TEXTURE_2D,lt),ge(G.__webglFramebuffer,R,lt,i.COLOR_ATTACHMENT0+pe,i.TEXTURE_2D,0),g(lt)&&p(i.TEXTURE_2D)}t.unbindTexture()}else{let pe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(pe,$.__webglTexture),Oe(pe,b),b.mipmaps&&b.mipmaps.length>0)for(let Me=0;Me<b.mipmaps.length;Me++)ge(G.__webglFramebuffer[Me],R,b,i.COLOR_ATTACHMENT0,pe,Me);else ge(G.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,pe,0);g(b)&&p(pe),t.unbindTexture()}R.depthBuffer&&ke(R)}function Q(R){let b=R.textures;for(let G=0,$=b.length;G<$;G++){let ne=b[G];if(g(ne)){let K=_(R),Ce=n.get(ne).__webglTexture;t.bindTexture(K,Ce),p(K),t.unbindTexture()}}}let se=[],D=[];function Ae(R){if(R.samples>0){if(Se(R)===!1){let b=R.textures,G=R.width,$=R.height,ne=i.COLOR_BUFFER_BIT,K=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ce=n.get(R),pe=b.length>1;if(pe)for(let Me=0;Me<b.length;Me++)t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglFramebuffer);for(let Me=0;Me<b.length;Me++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=i.STENCIL_BUFFER_BIT)),pe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let lt=n.get(b[Me]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,lt,0)}i.blitFramebuffer(0,0,G,$,0,0,G,$,ne,i.NEAREST),c===!0&&(se.length=0,D.length=0,se.push(i.COLOR_ATTACHMENT0+Me),R.depthBuffer&&R.resolveDepthBuffer===!1&&(se.push(K),D.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,se))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),pe)for(let Me=0;Me<b.length;Me++){t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,Ce.__webglColorRenderbuffer[Me]);let lt=n.get(b[Me]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.TEXTURE_2D,lt,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ce.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&c){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function re(R){return Math.min(r.maxSamples,R.samples)}function Se(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function he(R){let b=o.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ve(R,b){let G=R.colorSpace,$=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||G!==ln&&G!==On&&(it.getTransfer(G)===yt?($!==zn||ne!==ar)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),b}function _e(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=k,this.resetTextureUnits=z,this.setTexture2D=q,this.setTexture2DArray=V,this.setTexture3D=j,this.setTextureCube=H,this.rebindTextures=ze,this.setupRenderTarget=st,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=ke,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Se}function rb(i,e){function t(n,r=On){let s,o=it.getTransfer(r);if(n===ar)return i.UNSIGNED_BYTE;if(n===rd)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sd)return i.UNSIGNED_SHORT_5_5_5_1;if(n===O0)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===N0)return i.BYTE;if(n===F0)return i.SHORT;if(n===Ra)return i.UNSIGNED_SHORT;if(n===id)return i.INT;if(n===cr)return i.UNSIGNED_INT;if(n===Mi)return i.FLOAT;if(n===Cn)return i.HALF_FLOAT;if(n===z0)return i.ALPHA;if(n===B0)return i.RGB;if(n===zn)return i.RGBA;if(n===k0)return i.LUMINANCE;if(n===V0)return i.LUMINANCE_ALPHA;if(n===io)return i.DEPTH_COMPONENT;if(n===ho)return i.DEPTH_STENCIL;if(n===Ro)return i.RED;if(n===od)return i.RED_INTEGER;if(n===H0)return i.RG;if(n===ad)return i.RG_INTEGER;if(n===cd)return i.RGBA_INTEGER;if(n===sl||n===ol||n===al||n===cl)if(o===yt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===sl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ol)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===sl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ol)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===al)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===cl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ou||n===zu||n===Bu||n===ku)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Ou)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===zu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Bu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ku)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Vu||n===Hu||n===Gu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Vu||n===Hu)return o===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Gu)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Wu||n===Xu||n===qu||n===Yu||n===Zu||n===ju||n===$u||n===Ku||n===Ju||n===Qu||n===ef||n===tf||n===nf||n===rf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Wu)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Xu)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===qu)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yu)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Zu)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ju)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===$u)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ku)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ju)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qu)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ef)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tf)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nf)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===rf)return o===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ll||n===sf||n===of)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ll)return o===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===sf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===of)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===G0||n===af||n===cf||n===lf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===ll)return s.COMPRESSED_RED_RGTC1_EXT;if(n===af)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===cf)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===lf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===lo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var wf=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},yn=class extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},sb={type:"move"},ba=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),p=this._getHandJoint(l,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,m=.005;l.inputState.pinching&&f>d+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=d-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sb)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ob=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ab=`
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

}`,Tf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let r=new en,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new $e({vertexShader:ob,fragmentShader:ab,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rt(new bi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Af=class extends lr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,u=null,f=null,d=null,m=null,v=new Tf,g=t.getContextAttributes(),p=null,_=null,y=[],x=[],P=new ie,E=null,A=new Jt;A.viewport=new ft;let C=new Jt;C.viewport=new ft;let S=[A,C],M=new wf,L=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let J=y[Y];return J===void 0&&(J=new ba,y[Y]=J),J.getTargetRaySpace()},this.getControllerGrip=function(Y){let J=y[Y];return J===void 0&&(J=new ba,y[Y]=J),J.getGripSpace()},this.getHand=function(Y){let J=y[Y];return J===void 0&&(J=new ba,y[Y]=J),J.getHandSpace()};function k(Y){let J=x.indexOf(Y.inputSource);if(J===-1)return;let ge=y[J];ge!==void 0&&(ge.update(Y.inputSource,Y.frame,l||o),ge.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",q);for(let Y=0;Y<y.length;Y++){let J=x[Y];J!==null&&(x[Y]=null,y[Y].disconnect(J))}L=null,z=null,v.reset(),e.setRenderTarget(p),d=null,f=null,u=null,r=null,_=null,Xe.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){s=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){a=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(Y){if(r=Y,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",B),r.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(P),r.renderState.layers===void 0){let J={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,J),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),_=new tn(d.framebufferWidth,d.framebufferHeight,{format:zn,type:ar,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let J=null,ge=null,ae=null;g.depth&&(ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=g.stencil?ho:io,ge=g.stencil?lo:cr);let Re={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};u=new XRWebGLBinding(r,t),f=u.createProjectionLayer(Re),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),_=new tn(f.textureWidth,f.textureHeight,{format:zn,type:ar,depthTexture:new xo(f.textureWidth,f.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),Xe.setContext(r),Xe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function q(Y){for(let J=0;J<Y.removed.length;J++){let ge=Y.removed[J],ae=x.indexOf(ge);ae>=0&&(x[ae]=null,y[ae].disconnect(ge))}for(let J=0;J<Y.added.length;J++){let ge=Y.added[J],ae=x.indexOf(ge);if(ae===-1){for(let ke=0;ke<y.length;ke++)if(ke>=x.length){x.push(ge),ae=ke;break}else if(x[ke]===null){x[ke]=ge,ae=ke;break}if(ae===-1)break}let Re=y[ae];Re&&Re.connect(ge)}}let V=new I,j=new I;function H(Y,J,ge){V.setFromMatrixPosition(J.matrixWorld),j.setFromMatrixPosition(ge.matrixWorld);let ae=V.distanceTo(j),Re=J.projectionMatrix.elements,ke=ge.projectionMatrix.elements,ze=Re[14]/(Re[10]-1),st=Re[14]/(Re[10]+1),Q=(Re[9]+1)/Re[5],se=(Re[9]-1)/Re[5],D=(Re[8]-1)/Re[0],Ae=(ke[8]+1)/ke[0],re=ze*D,Se=ze*Ae,he=ae/(-D+Ae),Ve=he*-D;if(J.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Ve),Y.translateZ(he),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Re[10]===-1)Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let _e=ze+he,R=st+he,b=re-Ve,G=Se+(ae-Ve),$=Q*st/R*_e,ne=se*st/R*_e;Y.projectionMatrix.makePerspective(b,G,$,ne,_e,R),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function te(Y,J){J===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(J.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(r===null)return;let J=Y.near,ge=Y.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),M.near=C.near=A.near=J,M.far=C.far=A.far=ge,(L!==M.near||z!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),L=M.near,z=M.far),A.layers.mask=Y.layers.mask|2,C.layers.mask=Y.layers.mask|4,M.layers.mask=A.layers.mask|C.layers.mask;let ae=Y.parent,Re=M.cameras;te(M,ae);for(let ke=0;ke<Re.length;ke++)te(Re[ke],ae);Re.length===2?H(M,A,C):M.projectionMatrix.copy(A.projectionMatrix),ue(Y,M,ae)};function ue(Y,J,ge){ge===null?Y.matrix.copy(J.matrixWorld):(Y.matrix.copy(ge.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(J.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(J.projectionMatrix),Y.projectionMatrixInverse.copy(J.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=po*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return c},this.setFoveation=function(Y){c=Y,f!==null&&(f.fixedFoveation=Y),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let fe=null;function Oe(Y,J){if(h=J.getViewerPose(l||o),m=J,h!==null){let ge=h.views;d!==null&&(e.setRenderTargetFramebuffer(_,d.framebuffer),e.setRenderTarget(_));let ae=!1;ge.length!==M.cameras.length&&(M.cameras.length=0,ae=!0);for(let ke=0;ke<ge.length;ke++){let ze=ge[ke],st=null;if(d!==null)st=d.getViewport(ze);else{let se=u.getViewSubImage(f,ze);st=se.viewport,ke===0&&(e.setRenderTargetTextures(_,se.colorTexture,f.ignoreDepthValues?void 0:se.depthStencilTexture),e.setRenderTarget(_))}let Q=S[ke];Q===void 0&&(Q=new Jt,Q.layers.enable(ke),Q.viewport=new ft,S[ke]=Q),Q.matrix.fromArray(ze.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ze.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(st.x,st.y,st.width,st.height),ke===0&&(M.matrix.copy(Q.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ae===!0&&M.cameras.push(Q)}let Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")){let ke=u.getDepthInformation(ge[0]);ke&&ke.isValid&&ke.texture&&v.init(e,ke,r.renderState)}}for(let ge=0;ge<y.length;ge++){let ae=x[ge],Re=y[ge];ae!==null&&Re!==void 0&&Re.update(ae,J,l||o)}fe&&fe(Y,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),m=null}let Xe=new $0;Xe.setAnimationLoop(Oe),this.setAnimationLoop=function(Y){fe=Y},this.dispose=function(){}}},ds=new Rn,cb=new Ie;function lb(i,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function n(g,p){p.color.getRGB(g.fogColor.value,j0(i)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,_,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),u(g,p)):p.isMeshPhongMaterial?(s(g,p),h(g,p)):p.isMeshStandardMaterial?(s(g,p),f(g,p),p.isMeshPhysicalMaterial&&d(g,p,x)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),v(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(o(g,p),p.isLineDashedMaterial&&a(g,p)):p.isPointsMaterial?c(g,p,_,y):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===_n&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===_n&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let _=e.get(p),y=_.envMap,x=_.envMapRotation;y&&(g.envMap.value=y,ds.copy(x),ds.x*=-1,ds.y*=-1,ds.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),g.envMapRotation.value.setFromMatrix4(cb.makeRotationFromEuler(ds)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function o(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function a(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,_,y){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=y*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function d(g,p,_){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===_n&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function hb(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,y){let x=y.program;n.uniformBlockBinding(_,x)}function l(_,y){let x=r[_.id];x===void 0&&(m(_),x=h(_),r[_.id]=x,_.addEventListener("dispose",g));let P=y.program;n.updateUBOMapping(_,P);let E=e.render.frame;s[_.id]!==E&&(f(_),s[_.id]=E)}function h(_){let y=u();_.__bindingPointIndex=y;let x=i.createBuffer(),P=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,y,x),x}function u(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let y=r[_.id],x=_.uniforms,P=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,y);for(let E=0,A=x.length;E<A;E++){let C=Array.isArray(x[E])?x[E]:[x[E]];for(let S=0,M=C.length;S<M;S++){let L=C[S];if(d(L,E,S,P)===!0){let z=L.__offset,k=Array.isArray(L.value)?L.value:[L.value],B=0;for(let q=0;q<k.length;q++){let V=k[q],j=v(V);typeof V=="number"||typeof V=="boolean"?(L.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,z+B,L.__data)):V.isMatrix3?(L.__data[0]=V.elements[0],L.__data[1]=V.elements[1],L.__data[2]=V.elements[2],L.__data[3]=0,L.__data[4]=V.elements[3],L.__data[5]=V.elements[4],L.__data[6]=V.elements[5],L.__data[7]=0,L.__data[8]=V.elements[6],L.__data[9]=V.elements[7],L.__data[10]=V.elements[8],L.__data[11]=0):(V.toArray(L.__data,B),B+=j.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(_,y,x,P){let E=_.value,A=y+"_"+x;if(P[A]===void 0)return typeof E=="number"||typeof E=="boolean"?P[A]=E:P[A]=E.clone(),!0;{let C=P[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return P[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function m(_){let y=_.uniforms,x=0,P=16;for(let A=0,C=y.length;A<C;A++){let S=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,L=S.length;M<L;M++){let z=S[M],k=Array.isArray(z.value)?z.value:[z.value];for(let B=0,q=k.length;B<q;B++){let V=k[B],j=v(V),H=x%P,te=H%j.boundary,ue=H+te;x+=te,ue!==0&&P-ue<j.storage&&(x+=P-ue),z.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=x,x+=j.storage}}}let E=x%P;return E>0&&(x+=P-E),_.__size=x,_.__cache={},this}function v(_){let y={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(y.boundary=4,y.storage=4):_.isVector2?(y.boundary=8,y.storage=8):_.isVector3||_.isColor?(y.boundary=16,y.storage=12):_.isVector4?(y.boundary=16,y.storage=16):_.isMatrix3?(y.boundary=48,y.storage=48):_.isMatrix4?(y.boundary=64,y.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),y}function g(_){let y=_.target;y.removeEventListener("dispose",g);let x=o.indexOf(y.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(let _ in r)i.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:c,update:l,dispose:p}}var yl=class{constructor(e={}){let{canvas:t=fy(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let m=new Uint32Array(4),v=new Int32Array(4),g=null,p=null,_=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=cn,this.toneMapping=Di,this.toneMappingExposure=1;let x=this,P=!1,E=0,A=0,C=null,S=-1,M=null,L=new ft,z=new ft,k=null,B=new Ue(0),q=0,V=t.width,j=t.height,H=1,te=null,ue=null,fe=new ft(0,0,V,j),Oe=new ft(0,0,V,j),Xe=!1,Y=new Ia,J=!1,ge=!1,ae=new Ie,Re=new Ie,ke=new I,ze=new ft,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function se(){return C===null?H:1}let D=n;function Ae(T,F){return t.getContext(T,F)}try{let T={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",ee,!1),t.addEventListener("webglcontextrestored",ye,!1),t.addEventListener("webglcontextcreationerror",ve,!1),D===null){let F="webgl2";if(D=Ae(F,T),D===null)throw Ae(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let re,Se,he,Ve,_e,R,b,G,$,ne,K,Ce,pe,Me,lt,oe,we,He,qe,Te,ht,tt,Rt,U;function me(){re=new AM(D),re.init(),tt=new rb(D,re),Se=new _M(D,re,e,tt),he=new tb(D,re),Se.reverseDepthBuffer&&f&&he.buffers.depth.setReversed(!0),Ve=new CM(D),_e=new HS,R=new ib(D,re,he,_e,Se,tt,Ve),b=new SM(x),G=new TM(x),$=new Fy(D),Rt=new xM(D,$),ne=new EM(D,$,Ve,Rt),K=new PM(D,ne,$,Ve),qe=new IM(D,Se,R),oe=new MM(_e),Ce=new VS(x,b,G,re,Se,Rt,oe),pe=new lb(x,_e),Me=new WS,lt=new $S(re),He=new vM(x,b,G,he,K,d,c),we=new QS(x,K,Se),U=new hb(D,Ve,Se,he),Te=new yM(D,re,Ve),ht=new RM(D,re,Ve),Ve.programs=Ce.programs,x.capabilities=Se,x.extensions=re,x.properties=_e,x.renderLists=Me,x.shadowMap=we,x.state=he,x.info=Ve}me();let Z=new Af(x,D);this.xr=Z,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(V,j,!1))},this.getSize=function(T){return T.set(V,j)},this.setSize=function(T,F,W=!0){if(Z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=T,j=F,t.width=Math.floor(T*H),t.height=Math.floor(F*H),W===!0&&(t.style.width=T+"px",t.style.height=F+"px"),this.setViewport(0,0,T,F)},this.getDrawingBufferSize=function(T){return T.set(V*H,j*H).floor()},this.setDrawingBufferSize=function(T,F,W){V=T,j=F,H=W,t.width=Math.floor(T*W),t.height=Math.floor(F*W),this.setViewport(0,0,T,F)},this.getCurrentViewport=function(T){return T.copy(L)},this.getViewport=function(T){return T.copy(fe)},this.setViewport=function(T,F,W,X){T.isVector4?fe.set(T.x,T.y,T.z,T.w):fe.set(T,F,W,X),he.viewport(L.copy(fe).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Oe)},this.setScissor=function(T,F,W,X){T.isVector4?Oe.set(T.x,T.y,T.z,T.w):Oe.set(T,F,W,X),he.scissor(z.copy(Oe).multiplyScalar(H).round())},this.getScissorTest=function(){return Xe},this.setScissorTest=function(T){he.setScissorTest(Xe=T)},this.setOpaqueSort=function(T){te=T},this.setTransparentSort=function(T){ue=T},this.getClearColor=function(T){return T.copy(He.getClearColor())},this.setClearColor=function(){He.setClearColor.apply(He,arguments)},this.getClearAlpha=function(){return He.getClearAlpha()},this.setClearAlpha=function(){He.setClearAlpha.apply(He,arguments)},this.clear=function(T=!0,F=!0,W=!0){let X=0;if(T){let O=!1;if(C!==null){let le=C.texture.format;O=le===cd||le===ad||le===od}if(O){let le=C.texture.type,xe=le===ar||le===cr||le===Ra||le===lo||le===rd||le===sd,Pe=He.getClearColor(),Le=He.getClearAlpha(),je=Pe.r,Qe=Pe.g,De=Pe.b;xe?(m[0]=je,m[1]=Qe,m[2]=De,m[3]=Le,D.clearBufferuiv(D.COLOR,0,m)):(v[0]=je,v[1]=Qe,v[2]=De,v[3]=Le,D.clearBufferiv(D.COLOR,0,v))}else X|=D.COLOR_BUFFER_BIT}F&&(X|=D.DEPTH_BUFFER_BIT),W&&(X|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ee,!1),t.removeEventListener("webglcontextrestored",ye,!1),t.removeEventListener("webglcontextcreationerror",ve,!1),Me.dispose(),lt.dispose(),_e.dispose(),b.dispose(),G.dispose(),K.dispose(),Rt.dispose(),U.dispose(),Ce.dispose(),Z.dispose(),Z.removeEventListener("sessionstart",rm),Z.removeEventListener("sessionend",sm),as.stop()};function ee(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ye(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=Ve.autoReset,F=we.enabled,W=we.autoUpdate,X=we.needsUpdate,O=we.type;me(),Ve.autoReset=T,we.enabled=F,we.autoUpdate=W,we.needsUpdate=X,we.type=O}function ve(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Je(T){let F=T.target;F.removeEventListener("dispose",Je),Bt(F)}function Bt(T){gn(T),_e.remove(T)}function gn(T){let F=_e.get(T).programs;F!==void 0&&(F.forEach(function(W){Ce.releaseProgram(W)}),T.isShaderMaterial&&Ce.releaseShaderCache(T))}this.renderBufferDirect=function(T,F,W,X,O,le){F===null&&(F=st);let xe=O.isMesh&&O.matrixWorld.determinant()<0,Pe=cx(T,F,W,X,O);he.setMaterial(X,xe);let Le=W.index,je=1;if(X.wireframe===!0){if(Le=ne.getWireframeAttribute(W),Le===void 0)return;je=2}let Qe=W.drawRange,De=W.attributes.position,dt=Qe.start*je,Ct=(Qe.start+Qe.count)*je;le!==null&&(dt=Math.max(dt,le.start*je),Ct=Math.min(Ct,(le.start+le.count)*je)),Le!==null?(dt=Math.max(dt,0),Ct=Math.min(Ct,Le.count)):De!=null&&(dt=Math.max(dt,0),Ct=Math.min(Ct,De.count));let It=Ct-dt;if(It<0||It===1/0)return;Rt.setup(O,X,Pe,W,Le);let Fn,vt=Te;if(Le!==null&&(Fn=$.get(Le),vt=ht,vt.setIndex(Fn)),O.isMesh)X.wireframe===!0?(he.setLineWidth(X.wireframeLinewidth*se()),vt.setMode(D.LINES)):vt.setMode(D.TRIANGLES);else if(O.isLine){let Fe=X.linewidth;Fe===void 0&&(Fe=1),he.setLineWidth(Fe*se()),O.isLineSegments?vt.setMode(D.LINES):O.isLineLoop?vt.setMode(D.LINE_LOOP):vt.setMode(D.LINE_STRIP)}else O.isPoints?vt.setMode(D.POINTS):O.isSprite&&vt.setMode(D.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)vt.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))vt.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Fe=O._multiDrawStarts,Yi=O._multiDrawCounts,xt=O._multiDrawCount,gi=Le?$.get(Le).bytesPerElement:1,Ns=_e.get(X).currentProgram.getUniforms();for(let Gn=0;Gn<xt;Gn++)Ns.setValue(D,"_gl_DrawID",Gn),vt.render(Fe[Gn]/gi,Yi[Gn])}else if(O.isInstancedMesh)vt.renderInstances(dt,It,O.count);else if(W.isInstancedBufferGeometry){let Fe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Yi=Math.min(W.instanceCount,Fe);vt.renderInstances(dt,It,Yi)}else vt.render(dt,It)};function Mt(T,F,W){T.transparent===!0&&T.side===Dt&&T.forceSinglePass===!1?(T.side=_n,T.needsUpdate=!0,Rc(T,F,W),T.side=Ui,T.needsUpdate=!0,Rc(T,F,W),T.side=Dt):Rc(T,F,W)}this.compile=function(T,F,W=null){W===null&&(W=T),p=lt.get(W),p.init(F),y.push(p),W.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),T!==W&&T.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let X=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let le=O.material;if(le)if(Array.isArray(le))for(let xe=0;xe<le.length;xe++){let Pe=le[xe];Mt(Pe,W,O),X.add(Pe)}else Mt(le,W,O),X.add(le)}),y.pop(),p=null,X},this.compileAsync=function(T,F,W=null){let X=this.compile(T,F,W);return new Promise(O=>{function le(){if(X.forEach(function(xe){_e.get(xe).currentProgram.isReady()&&X.delete(xe)}),X.size===0){O(T);return}setTimeout(le,10)}re.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let mi=null;function qi(T){mi&&mi(T)}function rm(){as.stop()}function sm(){as.start()}let as=new $0;as.setAnimationLoop(qi),typeof self<"u"&&as.setContext(self),this.setAnimationLoop=function(T){mi=T,Z.setAnimationLoop(T),T===null?as.stop():as.start()},Z.addEventListener("sessionstart",rm),Z.addEventListener("sessionend",sm),this.render=function(T,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Z.enabled===!0&&Z.isPresenting===!0&&(Z.cameraAutoUpdate===!0&&Z.updateCamera(F),F=Z.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,F,C),p=lt.get(T,y.length),p.init(F),y.push(p),Re.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Y.setFromProjectionMatrix(Re),ge=this.localClippingEnabled,J=oe.init(this.clippingPlanes,ge),g=Me.get(T,_.length),g.init(),_.push(g),Z.enabled===!0&&Z.isPresenting===!0){let le=x.xr.getDepthSensingMesh();le!==null&&Xh(le,F,-1/0,x.sortObjects)}Xh(T,F,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(te,ue),Q=Z.enabled===!1||Z.isPresenting===!1||Z.hasDepthSensing()===!1,Q&&He.addToRenderList(g,T),this.info.render.frame++,J===!0&&oe.beginShadows();let W=p.state.shadowsArray;we.render(W,T,F),J===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=g.opaque,O=g.transmissive;if(p.setupLights(),F.isArrayCamera){let le=F.cameras;if(O.length>0)for(let xe=0,Pe=le.length;xe<Pe;xe++){let Le=le[xe];am(X,O,T,Le)}Q&&He.render(T);for(let xe=0,Pe=le.length;xe<Pe;xe++){let Le=le[xe];om(g,T,Le,Le.viewport)}}else O.length>0&&am(X,O,T,F),Q&&He.render(T),om(g,T,F);C!==null&&(R.updateMultisampleRenderTarget(C),R.updateRenderTargetMipmap(C)),T.isScene===!0&&T.onAfterRender(x,T,F),Rt.resetDefaultState(),S=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],J===!0&&oe.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Xh(T,F,W,X){if(T.visible===!1)return;if(T.layers.test(F.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(F);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){X&&ze.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Re);let xe=K.update(T),Pe=T.material;Pe.visible&&g.push(T,xe,Pe,W,ze.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){let xe=K.update(T),Pe=T.material;if(X&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ze.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),ze.copy(xe.boundingSphere.center)),ze.applyMatrix4(T.matrixWorld).applyMatrix4(Re)),Array.isArray(Pe)){let Le=xe.groups;for(let je=0,Qe=Le.length;je<Qe;je++){let De=Le[je],dt=Pe[De.materialIndex];dt&&dt.visible&&g.push(T,xe,dt,W,ze.z,De)}}else Pe.visible&&g.push(T,xe,Pe,W,ze.z,null)}}let le=T.children;for(let xe=0,Pe=le.length;xe<Pe;xe++)Xh(le[xe],F,W,X)}function om(T,F,W,X){let O=T.opaque,le=T.transmissive,xe=T.transparent;p.setupLightsView(W),J===!0&&oe.setGlobalState(x.clippingPlanes,W),X&&he.viewport(L.copy(X)),O.length>0&&Ec(O,F,W),le.length>0&&Ec(le,F,W),xe.length>0&&Ec(xe,F,W),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function am(T,F,W,X){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new tn(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Cn:ar,minFilter:qn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));let le=p.state.transmissionRenderTarget[X.id],xe=X.viewport||L;le.setSize(xe.z,xe.w);let Pe=x.getRenderTarget();x.setRenderTarget(le),x.getClearColor(B),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),Q&&He.render(W);let Le=x.toneMapping;x.toneMapping=Di;let je=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),J===!0&&oe.setGlobalState(x.clippingPlanes,X),Ec(T,W,X),R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le),re.has("WEBGL_multisampled_render_to_texture")===!1){let Qe=!1;for(let De=0,dt=F.length;De<dt;De++){let Ct=F[De],It=Ct.object,Fn=Ct.geometry,vt=Ct.material,Fe=Ct.group;if(vt.side===Dt&&It.layers.test(X.layers)){let Yi=vt.side;vt.side=_n,vt.needsUpdate=!0,cm(It,W,X,Fn,vt,Fe),vt.side=Yi,vt.needsUpdate=!0,Qe=!0}}Qe===!0&&(R.updateMultisampleRenderTarget(le),R.updateRenderTargetMipmap(le))}x.setRenderTarget(Pe),x.setClearColor(B,q),je!==void 0&&(X.viewport=je),x.toneMapping=Le}function Ec(T,F,W){let X=F.isScene===!0?F.overrideMaterial:null;for(let O=0,le=T.length;O<le;O++){let xe=T[O],Pe=xe.object,Le=xe.geometry,je=X===null?xe.material:X,Qe=xe.group;Pe.layers.test(W.layers)&&cm(Pe,F,W,Le,je,Qe)}}function cm(T,F,W,X,O,le){T.onBeforeRender(x,F,W,X,O,le),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(x,F,W,X,T,le),O.transparent===!0&&O.side===Dt&&O.forceSinglePass===!1?(O.side=_n,O.needsUpdate=!0,x.renderBufferDirect(W,F,X,O,T,le),O.side=Ui,O.needsUpdate=!0,x.renderBufferDirect(W,F,X,O,T,le),O.side=Dt):x.renderBufferDirect(W,F,X,O,T,le),T.onAfterRender(x,F,W,X,O,le)}function Rc(T,F,W){F.isScene!==!0&&(F=st);let X=_e.get(T),O=p.state.lights,le=p.state.shadowsArray,xe=O.state.version,Pe=Ce.getParameters(T,O.state,le,F,W),Le=Ce.getProgramCacheKey(Pe),je=X.programs;X.environment=T.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(T.isMeshStandardMaterial?G:b).get(T.envMap||X.environment),X.envMapRotation=X.environment!==null&&T.envMap===null?F.environmentRotation:T.envMapRotation,je===void 0&&(T.addEventListener("dispose",Je),je=new Map,X.programs=je);let Qe=je.get(Le);if(Qe!==void 0){if(X.currentProgram===Qe&&X.lightsStateVersion===xe)return hm(T,Pe),Qe}else Pe.uniforms=Ce.getUniforms(T),T.onBeforeCompile(Pe,x),Qe=Ce.acquireProgram(Pe,Le),je.set(Le,Qe),X.uniforms=Pe.uniforms;let De=X.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(De.clippingPlanes=oe.uniform),hm(T,Pe),X.needsLights=hx(T),X.lightsStateVersion=xe,X.needsLights&&(De.ambientLightColor.value=O.state.ambient,De.lightProbe.value=O.state.probe,De.directionalLights.value=O.state.directional,De.directionalLightShadows.value=O.state.directionalShadow,De.spotLights.value=O.state.spot,De.spotLightShadows.value=O.state.spotShadow,De.rectAreaLights.value=O.state.rectArea,De.ltc_1.value=O.state.rectAreaLTC1,De.ltc_2.value=O.state.rectAreaLTC2,De.pointLights.value=O.state.point,De.pointLightShadows.value=O.state.pointShadow,De.hemisphereLights.value=O.state.hemi,De.directionalShadowMap.value=O.state.directionalShadowMap,De.directionalShadowMatrix.value=O.state.directionalShadowMatrix,De.spotShadowMap.value=O.state.spotShadowMap,De.spotLightMatrix.value=O.state.spotLightMatrix,De.spotLightMap.value=O.state.spotLightMap,De.pointShadowMap.value=O.state.pointShadowMap,De.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Qe,X.uniformsList=null,Qe}function lm(T){if(T.uniformsList===null){let F=T.currentProgram.getUniforms();T.uniformsList=so.seqWithValue(F.seq,T.uniforms)}return T.uniformsList}function hm(T,F){let W=_e.get(T);W.outputColorSpace=F.outputColorSpace,W.batching=F.batching,W.batchingColor=F.batchingColor,W.instancing=F.instancing,W.instancingColor=F.instancingColor,W.instancingMorph=F.instancingMorph,W.skinning=F.skinning,W.morphTargets=F.morphTargets,W.morphNormals=F.morphNormals,W.morphColors=F.morphColors,W.morphTargetsCount=F.morphTargetsCount,W.numClippingPlanes=F.numClippingPlanes,W.numIntersection=F.numClipIntersection,W.vertexAlphas=F.vertexAlphas,W.vertexTangents=F.vertexTangents,W.toneMapping=F.toneMapping}function cx(T,F,W,X,O){F.isScene!==!0&&(F=st),R.resetTextureUnits();let le=F.fog,xe=X.isMeshStandardMaterial?F.environment:null,Pe=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ln,Le=(X.isMeshStandardMaterial?G:b).get(X.envMap||xe),je=X.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Qe=!!W.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),De=!!W.morphAttributes.position,dt=!!W.morphAttributes.normal,Ct=!!W.morphAttributes.color,It=Di;X.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(It=x.toneMapping);let Fn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,vt=Fn!==void 0?Fn.length:0,Fe=_e.get(X),Yi=p.state.lights;if(J===!0&&(ge===!0||T!==M)){let Kn=T===M&&X.id===S;oe.setState(X,T,Kn)}let xt=!1;X.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Yi.state.version||Fe.outputColorSpace!==Pe||O.isBatchedMesh&&Fe.batching===!1||!O.isBatchedMesh&&Fe.batching===!0||O.isBatchedMesh&&Fe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Fe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Fe.instancing===!1||!O.isInstancedMesh&&Fe.instancing===!0||O.isSkinnedMesh&&Fe.skinning===!1||!O.isSkinnedMesh&&Fe.skinning===!0||O.isInstancedMesh&&Fe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Fe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Fe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Fe.instancingMorph===!1&&O.morphTexture!==null||Fe.envMap!==Le||X.fog===!0&&Fe.fog!==le||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==oe.numPlanes||Fe.numIntersection!==oe.numIntersection)||Fe.vertexAlphas!==je||Fe.vertexTangents!==Qe||Fe.morphTargets!==De||Fe.morphNormals!==dt||Fe.morphColors!==Ct||Fe.toneMapping!==It||Fe.morphTargetsCount!==vt)&&(xt=!0):(xt=!0,Fe.__version=X.version);let gi=Fe.currentProgram;xt===!0&&(gi=Rc(X,F,O));let Ns=!1,Gn=!1,ca=!1,Pt=gi.getUniforms(),Ii=Fe.uniforms;if(he.useProgram(gi.program)&&(Ns=!0,Gn=!0,ca=!0),X.id!==S&&(S=X.id,Gn=!0),Ns||M!==T){he.buffers.depth.getReversed()?(ae.copy(T.projectionMatrix),py(ae),my(ae),Pt.setValue(D,"projectionMatrix",ae)):Pt.setValue(D,"projectionMatrix",T.projectionMatrix),Pt.setValue(D,"viewMatrix",T.matrixWorldInverse);let Rr=Pt.map.cameraPosition;Rr!==void 0&&Rr.setValue(D,ke.setFromMatrixPosition(T.matrixWorld)),Se.logarithmicDepthBuffer&&Pt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&Pt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Gn=!0,ca=!0)}if(O.isSkinnedMesh){Pt.setOptional(D,O,"bindMatrix"),Pt.setOptional(D,O,"bindMatrixInverse");let Kn=O.skeleton;Kn&&(Kn.boneTexture===null&&Kn.computeBoneTexture(),Pt.setValue(D,"boneTexture",Kn.boneTexture,R))}O.isBatchedMesh&&(Pt.setOptional(D,O,"batchingTexture"),Pt.setValue(D,"batchingTexture",O._matricesTexture,R),Pt.setOptional(D,O,"batchingIdTexture"),Pt.setValue(D,"batchingIdTexture",O._indirectTexture,R),Pt.setOptional(D,O,"batchingColorTexture"),O._colorsTexture!==null&&Pt.setValue(D,"batchingColorTexture",O._colorsTexture,R));let la=W.morphAttributes;if((la.position!==void 0||la.normal!==void 0||la.color!==void 0)&&qe.update(O,W,gi),(Gn||Fe.receiveShadow!==O.receiveShadow)&&(Fe.receiveShadow=O.receiveShadow,Pt.setValue(D,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Ii.envMap.value=Le,Ii.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(Ii.envMapIntensity.value=F.environmentIntensity),Gn&&(Pt.setValue(D,"toneMappingExposure",x.toneMappingExposure),Fe.needsLights&&lx(Ii,ca),le&&X.fog===!0&&pe.refreshFogUniforms(Ii,le),pe.refreshMaterialUniforms(Ii,X,H,j,p.state.transmissionRenderTarget[T.id]),so.upload(D,lm(Fe),Ii,R)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(so.upload(D,lm(Fe),Ii,R),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&Pt.setValue(D,"center",O.center),Pt.setValue(D,"modelViewMatrix",O.modelViewMatrix),Pt.setValue(D,"normalMatrix",O.normalMatrix),Pt.setValue(D,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let Kn=X.uniformsGroups;for(let Rr=0,Cr=Kn.length;Rr<Cr;Rr++){let um=Kn[Rr];U.update(um,gi),U.bind(um,gi)}}return gi}function lx(T,F){T.ambientLightColor.needsUpdate=F,T.lightProbe.needsUpdate=F,T.directionalLights.needsUpdate=F,T.directionalLightShadows.needsUpdate=F,T.pointLights.needsUpdate=F,T.pointLightShadows.needsUpdate=F,T.spotLights.needsUpdate=F,T.spotLightShadows.needsUpdate=F,T.rectAreaLights.needsUpdate=F,T.hemisphereLights.needsUpdate=F}function hx(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(T,F,W){_e.get(T.texture).__webglTexture=F,_e.get(T.depthTexture).__webglTexture=W;let X=_e.get(T);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=W===void 0,X.__autoAllocateDepthBuffer||re.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,F){let W=_e.get(T);W.__webglFramebuffer=F,W.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(T,F=0,W=0){C=T,E=F,A=W;let X=!0,O=null,le=!1,xe=!1;if(T){let Le=_e.get(T);if(Le.__useDefaultFramebuffer!==void 0)he.bindFramebuffer(D.FRAMEBUFFER,null),X=!1;else if(Le.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Le.__hasExternalTextures)R.rebindTextures(T,_e.get(T.texture).__webglTexture,_e.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let De=T.depthTexture;if(Le.__boundDepthTexture!==De){if(De!==null&&_e.has(De)&&(T.width!==De.image.width||T.height!==De.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let je=T.texture;(je.isData3DTexture||je.isDataArrayTexture||je.isCompressedArrayTexture)&&(xe=!0);let Qe=_e.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Qe[F])?O=Qe[F][W]:O=Qe[F],le=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?O=_e.get(T).__webglMultisampledFramebuffer:Array.isArray(Qe)?O=Qe[W]:O=Qe,L.copy(T.viewport),z.copy(T.scissor),k=T.scissorTest}else L.copy(fe).multiplyScalar(H).floor(),z.copy(Oe).multiplyScalar(H).floor(),k=Xe;if(he.bindFramebuffer(D.FRAMEBUFFER,O)&&X&&he.drawBuffers(T,O),he.viewport(L),he.scissor(z),he.setScissorTest(k),le){let Le=_e.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+F,Le.__webglTexture,W)}else if(xe){let Le=_e.get(T.texture),je=F||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,Le.__webglTexture,W||0,je)}S=-1},this.readRenderTargetPixels=function(T,F,W,X,O,le,xe){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Pe=Pe[xe]),Pe){he.bindFramebuffer(D.FRAMEBUFFER,Pe);try{let Le=T.texture,je=Le.format,Qe=Le.type;if(!Se.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Se.textureTypeReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=T.width-X&&W>=0&&W<=T.height-O&&D.readPixels(F,W,X,O,tt.convert(je),tt.convert(Qe),le)}finally{let Le=C!==null?_e.get(C).__webglFramebuffer:null;he.bindFramebuffer(D.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(T,F,W,X,O,le,xe){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pe=_e.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Pe=Pe[xe]),Pe){let Le=T.texture,je=Le.format,Qe=Le.type;if(!Se.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Se.textureTypeReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=T.width-X&&W>=0&&W<=T.height-O){he.bindFramebuffer(D.FRAMEBUFFER,Pe);let De=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,De),D.bufferData(D.PIXEL_PACK_BUFFER,le.byteLength,D.STREAM_READ),D.readPixels(F,W,X,O,tt.convert(je),tt.convert(Qe),0);let dt=C!==null?_e.get(C).__webglFramebuffer:null;he.bindFramebuffer(D.FRAMEBUFFER,dt);let Ct=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await dy(D,Ct,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,De),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,le),D.deleteBuffer(De),D.deleteSync(Ct),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,F=null,W=0){T.isTexture!==!0&&(xa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,T=arguments[1]);let X=Math.pow(2,-W),O=Math.floor(T.image.width*X),le=Math.floor(T.image.height*X),xe=F!==null?F.x:0,Pe=F!==null?F.y:0;R.setTexture2D(T,0),D.copyTexSubImage2D(D.TEXTURE_2D,W,0,0,xe,Pe,O,le),he.unbindTexture()},this.copyTextureToTexture=function(T,F,W=null,X=null,O=0){T.isTexture!==!0&&(xa("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,T=arguments[1],F=arguments[2],O=arguments[3]||0,W=null);let le,xe,Pe,Le,je,Qe,De,dt,Ct,It=T.isCompressedTexture?T.mipmaps[O]:T.image;W!==null?(le=W.max.x-W.min.x,xe=W.max.y-W.min.y,Pe=W.isBox3?W.max.z-W.min.z:1,Le=W.min.x,je=W.min.y,Qe=W.isBox3?W.min.z:0):(le=It.width,xe=It.height,Pe=It.depth||1,Le=0,je=0,Qe=0),X!==null?(De=X.x,dt=X.y,Ct=X.z):(De=0,dt=0,Ct=0);let Fn=tt.convert(F.format),vt=tt.convert(F.type),Fe;F.isData3DTexture?(R.setTexture3D(F,0),Fe=D.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(R.setTexture2DArray(F,0),Fe=D.TEXTURE_2D_ARRAY):(R.setTexture2D(F,0),Fe=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment);let Yi=D.getParameter(D.UNPACK_ROW_LENGTH),xt=D.getParameter(D.UNPACK_IMAGE_HEIGHT),gi=D.getParameter(D.UNPACK_SKIP_PIXELS),Ns=D.getParameter(D.UNPACK_SKIP_ROWS),Gn=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,It.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,It.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,Le),D.pixelStorei(D.UNPACK_SKIP_ROWS,je),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Qe);let ca=T.isDataArrayTexture||T.isData3DTexture,Pt=F.isDataArrayTexture||F.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let Ii=_e.get(T),la=_e.get(F),Kn=_e.get(Ii.__renderTarget),Rr=_e.get(la.__renderTarget);he.bindFramebuffer(D.READ_FRAMEBUFFER,Kn.__webglFramebuffer),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,Rr.__webglFramebuffer);for(let Cr=0;Cr<Pe;Cr++)ca&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.get(T).__webglTexture,O,Qe+Cr),T.isDepthTexture?(Pt&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,_e.get(F).__webglTexture,O,Ct+Cr),D.blitFramebuffer(Le,je,le,xe,De,dt,le,xe,D.DEPTH_BUFFER_BIT,D.NEAREST)):Pt?D.copyTexSubImage3D(Fe,O,De,dt,Ct+Cr,Le,je,le,xe):D.copyTexSubImage2D(Fe,O,De,dt,Ct+Cr,Le,je,le,xe);he.bindFramebuffer(D.READ_FRAMEBUFFER,null),he.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Pt?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(Fe,O,De,dt,Ct,le,xe,Pe,Fn,vt,It.data):F.isCompressedArrayTexture?D.compressedTexSubImage3D(Fe,O,De,dt,Ct,le,xe,Pe,Fn,It.data):D.texSubImage3D(Fe,O,De,dt,Ct,le,xe,Pe,Fn,vt,It):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,O,De,dt,le,xe,Fn,vt,It.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,O,De,dt,It.width,It.height,Fn,It.data):D.texSubImage2D(D.TEXTURE_2D,O,De,dt,le,xe,Fn,vt,It);D.pixelStorei(D.UNPACK_ROW_LENGTH,Yi),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,xt),D.pixelStorei(D.UNPACK_SKIP_PIXELS,gi),D.pixelStorei(D.UNPACK_SKIP_ROWS,Ns),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Gn),O===0&&F.generateMipmaps&&D.generateMipmap(Fe),he.unbindTexture()},this.copyTextureToTexture3D=function(T,F,W=null,X=null,O=0){return T.isTexture!==!0&&(xa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,X=arguments[1]||null,T=arguments[2],F=arguments[3],O=arguments[4]||0),xa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,F,W,X,O)},this.initRenderTarget=function(T){_e.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),he.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,he.reset(),Rt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return rr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}};var _l=class extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Or=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=hf,this.updateRanges=[],this.version=0,this.uuid=Qn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Qn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Tn=new I,hr=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=_i(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=St(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=St(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=_i(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=_i(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=_i(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=_i(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),r=St(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=St(t,this.array),n=St(n,this.array),r=St(r,this.array),s=St(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new ot(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var h0=new I,u0=new ft,f0=new ft,ub=new I,d0=new Ie,jc=new I,yu=new En,p0=new Ie,_u=new go,Ml=class extends rt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=gm,this.bindMatrix=new Ie,this.bindMatrixInverse=new Ie,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Bn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jc),this.boundingBox.expandByPoint(jc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,jc),this.boundingSphere.expandByPoint(jc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yu.copy(this.boundingSphere),yu.applyMatrix4(r),e.ray.intersectsSphere(yu)!==!1&&(p0.copy(r).invert(),_u.copy(e.ray).applyMatrix4(p0),!(this.boundingBox!==null&&_u.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,_u)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ft,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let s=1/e.manhattanLength();s!==1/0?e.multiplyScalar(s):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===gm?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Nx?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;u0.fromBufferAttribute(r.attributes.skinIndex,e),f0.fromBufferAttribute(r.attributes.skinWeight,e),h0.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let s=0;s<4;s++){let o=f0.getComponent(s);if(o!==0){let a=u0.getComponent(s);d0.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(ub.copy(h0).applyMatrix4(d0),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},Pa=class extends Ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},ur=class extends en{constructor(e=null,t=1,n=1,r,s,o,a,c,l=Zt,h=Zt,u,f){super(null,o,a,c,l,h,r,s,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},m0=new Ie,fb=new Ie,Sl=class i{constructor(e=[],t=[]){this.uuid=Qn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,r=this.bones.length;n<r;n++)this.boneInverses.push(new Ie)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Ie;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let s=0,o=e.length;s<o;s++){let a=e[s]?e[s].matrixWorld:fb;m0.multiplyMatrices(a,t[s]),m0.toArray(n,s*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ur(t,e,e,zn,Mi);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let r=this.bones[t];if(r.name===e)return r}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let s=e.bones[n],o=t[s];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",s),o=new Pa),this.bones.push(o),this.boneInverses.push(new Ie().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,s=t.length;r<s;r++){let o=t[r];e.bones.push(o.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},ei=class extends ot{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new Ie,g0=new Ie,$c=[],v0=new Bn,db=new Ie,pa=new rt,ma=new En,zr=class extends rt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ei(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,db)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Bn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),v0.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(v0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new En),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),ma.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(pa.geometry=this.geometry,pa.material=this.material,pa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ma.copy(this.boundingSphere),ma.applyMatrix4(n),e.ray.intersectsSphere(ma)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,$s),g0.multiplyMatrices(n,$s),pa.matrixWorld=g0,pa.raycast(e,$c);for(let o=0,a=$c.length;o<a;o++){let c=$c[o];c.instanceId=s,c.object=this,t.push(c)}$c.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ei(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new ur(new Float32Array(r*this.count),r,this.count,Ro,Mi));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*e;s[c]=a,s.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var La=class extends kn{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Ue(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},bl=new I,wl=new I,x0=new Ie,ga=new go,Kc=new En,Mu=new I,y0=new I,yo=class extends Ft{constructor(e=new ut,t=new La){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)bl.fromBufferAttribute(t,r-1),wl.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=bl.distanceTo(wl);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Kc.copy(n.boundingSphere),Kc.applyMatrix4(r),Kc.radius+=s,e.ray.intersectsSphere(Kc)===!1)return;x0.copy(r).invert(),ga.copy(e.ray).applyMatrix4(x0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,f=n.attributes.position;if(h!==null){let d=Math.max(0,o.start),m=Math.min(h.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=h.getX(v),_=h.getX(v+1),y=Jc(this,e,ga,c,p,_);y&&t.push(y)}if(this.isLineLoop){let v=h.getX(m-1),g=h.getX(d),p=Jc(this,e,ga,c,v,g);p&&t.push(p)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,g=m-1;v<g;v+=l){let p=Jc(this,e,ga,c,v,v+1);p&&t.push(p)}if(this.isLineLoop){let v=Jc(this,e,ga,c,m-1,d);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Jc(i,e,t,n,r,s){let o=i.geometry.attributes.position;if(bl.fromBufferAttribute(o,r),wl.fromBufferAttribute(o,s),t.distanceSqToSegment(bl,wl,Mu,y0)>n)return;Mu.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mu);if(!(c<e.near||c>e.far))return{distance:c,point:y0.clone().applyMatrix4(i.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:i}}var _0=new I,M0=new I,Tl=class extends yo{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)_0.fromBufferAttribute(t,r),M0.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+_0.distanceTo(M0);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Al=class extends yo{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Da=class extends kn{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new Ue(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},S0=new Ie,Ef=new go,Qc=new En,el=new I,Br=class extends Ft{constructor(e=new ut,t=new Da){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Qc.copy(n.boundingSphere),Qc.applyMatrix4(r),Qc.radius+=s,e.ray.intersectsSphere(Qc)===!1)return;S0.copy(r).invert(),Ef.copy(e.ray).applyMatrix4(S0);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,u=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),d=Math.min(l.count,o.start+o.count);for(let m=f,v=d;m<v;m++){let g=l.getX(m);el.fromBufferAttribute(u,g),b0(el,g,c,r,e,t,this)}}else{let f=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let m=f,v=d;m<v;m++)el.fromBufferAttribute(u,m),b0(el,m,c,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function b0(i,e,t,n,r,s,o){let a=Ef.distanceSqToPoint(i);if(a<t){let c=new I;Ef.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var ti=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],f=n[r+1]-h,d=(o-h)/f;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=t||(o.isVector2?new ie:new I);return c.copy(a).sub(o).normalize(),c}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new I,r=[],s=[],o=[],a=new I,c=new Ie;for(let d=0;d<=e;d++){let m=d/e;r[d]=this.getTangentAt(m,new I)}s[0]=new I,o[0]=new I;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),u=Math.abs(r[0].y),f=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),u<=l&&(l=u,n.set(0,1,0)),f<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let m=Math.acos(Kt(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(c.makeRotationAxis(a,m))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(Kt(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let m=1;m<=e;m++)s[m].applyMatrix4(c.makeRotationAxis(r[m],d*m)),o[m].crossVectors(r[m],s[m])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ua=class extends ti{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(e,t=new ie){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=c-this.aX,d=l-this.aY;c=f*h-d*u+this.aX,l=f*u+d*h+this.aY}return n.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Rf=class extends Ua{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function pd(){let i=0,e=0,t=0,n=0;function r(s,o,a,c){i=s,e=a,t=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,u){let f=(o-s)/l-(a-s)/(l+h)+(a-o)/h,d=(a-o)/h-(c-o)/(h+u)+(c-a)/u;f*=h,d*=h,r(o,a,f,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var tl=new I,Su=new pd,bu=new pd,wu=new pd,Cf=class extends ti{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new I){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(tl.subVectors(r[0],r[1]).add(r[0]),l=tl);let u=r[a%s],f=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(tl.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=tl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),g=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),m<1e-4&&(m=v),g<1e-4&&(g=v),Su.initNonuniformCatmullRom(l.x,u.x,f.x,h.x,m,v,g),bu.initNonuniformCatmullRom(l.y,u.y,f.y,h.y,m,v,g),wu.initNonuniformCatmullRom(l.z,u.z,f.z,h.z,m,v,g)}else this.curveType==="catmullrom"&&(Su.initCatmullRom(l.x,u.x,f.x,h.x,this.tension),bu.initCatmullRom(l.y,u.y,f.y,h.y,this.tension),wu.initCatmullRom(l.z,u.z,f.z,h.z,this.tension));return n.set(Su.calc(c),bu.calc(c),wu.calc(c)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new I().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function w0(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,c=i*a;return(2*t-2*n+s+o)*c+(-3*t+3*n-2*s-o)*a+s*i+t}function pb(i,e){let t=1-i;return t*t*e}function mb(i,e){return 2*(1-i)*i*e}function gb(i,e){return i*i*e}function wa(i,e,t,n){return pb(i,e)+mb(i,t)+gb(i,n)}function vb(i,e){let t=1-i;return t*t*t*e}function xb(i,e){let t=1-i;return 3*t*t*i*e}function yb(i,e){return 3*(1-i)*i*i*e}function _b(i,e){return i*i*i*e}function Ta(i,e,t,n,r){return vb(i,e)+xb(i,t)+yb(i,n)+_b(i,r)}var El=class extends ti{constructor(e=new ie,t=new ie,n=new ie,r=new ie){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ie){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ta(e,r.x,s.x,o.x,a.x),Ta(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},If=class extends ti{constructor(e=new I,t=new I,n=new I,r=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new I){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ta(e,r.x,s.x,o.x,a.x),Ta(e,r.y,s.y,o.y,a.y),Ta(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Rl=class extends ti{constructor(e=new ie,t=new ie){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ie){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ie){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Pf=class extends ti{constructor(e=new I,t=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new I){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new I){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Cl=class extends ti{constructor(e=new ie,t=new ie,n=new ie){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ie){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(wa(e,r.x,s.x,o.x),wa(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Lf=class extends ti{constructor(e=new I,t=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new I){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(wa(e,r.x,s.x,o.x),wa(e,r.y,s.y,o.y),wa(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Il=class extends ti{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ie){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],u=r[o>r.length-3?r.length-1:o+2];return n.set(w0(a,c.x,l.x,h.x,u.x),w0(a,c.y,l.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ie().fromArray(r))}return this}},Df=Object.freeze({__proto__:null,ArcCurve:Rf,CatmullRomCurve3:Cf,CubicBezierCurve:El,CubicBezierCurve3:If,EllipseCurve:Ua,LineCurve:Rl,LineCurve3:Pf,QuadraticBezierCurve:Cl,QuadraticBezierCurve3:Lf,SplineCurve:Il}),Uf=class extends ti{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Df[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,t)}s++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(r.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let r=this.curves[t];e.curves.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let r=e.curves[t];this.curves.push(new Df[r.type]().fromJSON(r))}return this}},Pl=class extends Uf{constructor(e){super(),this.type="Path",this.currentPoint=new ie,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Rl(this.currentPoint.clone(),new ie(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let s=new Cl(this.currentPoint.clone(),new ie(e,t),new ie(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,s,o){let a=new El(this.currentPoint.clone(),new ie(e,t),new ie(n,r),new ie(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Il(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+a,t+c,n,r,s,o),this}absarc(e,t,n,r,s,o){return this.absellipse(e,t,n,n,r,s,o),this}ellipse(e,t,n,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,n,r,s,o,a,c),this}absellipse(e,t,n,r,s,o,a,c){let l=new Ua(e,t,n,r,s,o,a,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}};var _o=class i extends ut{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let s=[],o=[],a=[],c=[],l=new I,h=new ie;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let d=n+u/t*r;l.x=e*Math.cos(d),l.y=e*Math.sin(d),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,c.push(h.x,h.y)}for(let u=1;u<=t;u++)s.push(u,u+1,0);this.setIndex(s),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Oi=class i extends ut{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],u=[],f=[],d=[],m=0,v=[],g=n/2,p=0;_(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new Ke(u,3)),this.setAttribute("normal",new Ke(f,3)),this.setAttribute("uv",new Ke(d,2));function _(){let x=new I,P=new I,E=0,A=(t-e)/n;for(let C=0;C<=s;C++){let S=[],M=C/s,L=M*(t-e)+e;for(let z=0;z<=r;z++){let k=z/r,B=k*c+a,q=Math.sin(B),V=Math.cos(B);P.x=L*q,P.y=-M*n+g,P.z=L*V,u.push(P.x,P.y,P.z),x.set(q,A,V).normalize(),f.push(x.x,x.y,x.z),d.push(k,1-M),S.push(m++)}v.push(S)}for(let C=0;C<r;C++)for(let S=0;S<s;S++){let M=v[S][C],L=v[S+1][C],z=v[S+1][C+1],k=v[S][C+1];(e>0||S!==0)&&(h.push(M,L,k),E+=3),(t>0||S!==s-1)&&(h.push(L,z,k),E+=3)}l.addGroup(p,E,0),p+=E}function y(x){let P=m,E=new ie,A=new I,C=0,S=x===!0?e:t,M=x===!0?1:-1;for(let z=1;z<=r;z++)u.push(0,g*M,0),f.push(0,M,0),d.push(.5,.5),m++;let L=m;for(let z=0;z<=r;z++){let B=z/r*c+a,q=Math.cos(B),V=Math.sin(B);A.x=S*V,A.y=g*M,A.z=S*q,u.push(A.x,A.y,A.z),f.push(0,M,0),E.x=q*.5+.5,E.y=V*.5*M+.5,d.push(E.x,E.y),m++}for(let z=0;z<r;z++){let k=P+z,B=L+z;x===!0?h.push(B,B+1,k):h.push(B+1,B,k),C+=3}l.addGroup(p,C,x===!0?1:2),p+=C}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yn=class i extends Oi{constructor(e=1,t=1,n=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,n,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ll=class i extends ut{constructor(e=[],t=[],n=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:r};let s=[],o=[];a(r),l(n),h(),this.setAttribute("position",new Ke(s,3)),this.setAttribute("normal",new Ke(s.slice(),3)),this.setAttribute("uv",new Ke(o,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(_){let y=new I,x=new I,P=new I;for(let E=0;E<t.length;E+=3)d(t[E+0],y),d(t[E+1],x),d(t[E+2],P),c(y,x,P,_)}function c(_,y,x,P){let E=P+1,A=[];for(let C=0;C<=E;C++){A[C]=[];let S=_.clone().lerp(x,C/E),M=y.clone().lerp(x,C/E),L=E-C;for(let z=0;z<=L;z++)z===0&&C===E?A[C][z]=S:A[C][z]=S.clone().lerp(M,z/L)}for(let C=0;C<E;C++)for(let S=0;S<2*(E-C)-1;S++){let M=Math.floor(S/2);S%2===0?(f(A[C][M+1]),f(A[C+1][M]),f(A[C][M])):(f(A[C][M+1]),f(A[C+1][M+1]),f(A[C+1][M]))}}function l(_){let y=new I;for(let x=0;x<s.length;x+=3)y.x=s[x+0],y.y=s[x+1],y.z=s[x+2],y.normalize().multiplyScalar(_),s[x+0]=y.x,s[x+1]=y.y,s[x+2]=y.z}function h(){let _=new I;for(let y=0;y<s.length;y+=3){_.x=s[y+0],_.y=s[y+1],_.z=s[y+2];let x=g(_)/2/Math.PI+.5,P=p(_)/Math.PI+.5;o.push(x,1-P)}m(),u()}function u(){for(let _=0;_<o.length;_+=6){let y=o[_+0],x=o[_+2],P=o[_+4],E=Math.max(y,x,P),A=Math.min(y,x,P);E>.9&&A<.1&&(y<.2&&(o[_+0]+=1),x<.2&&(o[_+2]+=1),P<.2&&(o[_+4]+=1))}}function f(_){s.push(_.x,_.y,_.z)}function d(_,y){let x=_*3;y.x=e[x+0],y.y=e[x+1],y.z=e[x+2]}function m(){let _=new I,y=new I,x=new I,P=new I,E=new ie,A=new ie,C=new ie;for(let S=0,M=0;S<s.length;S+=9,M+=6){_.set(s[S+0],s[S+1],s[S+2]),y.set(s[S+3],s[S+4],s[S+5]),x.set(s[S+6],s[S+7],s[S+8]),E.set(o[M+0],o[M+1]),A.set(o[M+2],o[M+3]),C.set(o[M+4],o[M+5]),P.copy(_).add(y).add(x).divideScalar(3);let L=g(P);v(E,M+0,_,L),v(A,M+2,y,L),v(C,M+4,x,L)}}function v(_,y,x,P){P<0&&_.x===1&&(o[y]=_.x-1),x.x===0&&x.z===0&&(o[y]=P/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function p(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.details)}};var Na=class extends Pl{constructor(e){super(e),this.uuid=Qn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let r=this.holes[t];e.holes.push(r.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let r=e.holes[t];this.holes.push(new Pl().fromJSON(r))}return this}},Mb={triangulate:function(i,e,t=2){let n=e&&e.length,r=n?e[0]*t:i.length,s=tg(i,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l,h,u,f,d;if(n&&(s=Ab(i,e,s,t)),i.length>80*t){a=l=i[0],c=h=i[1];for(let m=t;m<r;m+=t)u=i[m],f=i[m+1],u<a&&(a=u),f<c&&(c=f),u>l&&(l=u),f>h&&(h=f);d=Math.max(l-a,h-c),d=d!==0?32767/d:0}return Fa(s,o,t,a,c,d,0),o}};function tg(i,e,t,n,r){let s,o;if(r===Ob(i,e,t,n)>0)for(s=e;s<t;s+=n)o=T0(s,i[s],i[s+1],o);else for(s=t-n;s>=e;s-=n)o=T0(s,i[s],i[s+1],o);return o&&Zl(o,o.next)&&(za(o),o=o.next),o}function ys(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Zl(t,t.next)||Nt(t.prev,t,t.next)===0)){if(za(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Fa(i,e,t,n,r,s,o){if(!i)return;!o&&s&&Pb(i,n,r,s);let a=i,c,l;for(;i.prev!==i.next;){if(c=i.prev,l=i.next,s?bb(i,n,r,s):Sb(i)){e.push(c.i/t|0),e.push(i.i/t|0),e.push(l.i/t|0),za(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=wb(ys(i),e,t),Fa(i,e,t,n,r,s,2)):o===2&&Tb(i,e,t,n,r,s):Fa(ys(i),e,t,n,r,s,1);break}}}function Sb(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let r=e.x,s=t.x,o=n.x,a=e.y,c=t.y,l=n.y,h=r<s?r<o?r:o:s<o?s:o,u=a<c?a<l?a:l:c<l?c:l,f=r>s?r>o?r:o:s>o?s:o,d=a>c?a>l?a:l:c>l?c:l,m=n.next;for(;m!==e;){if(m.x>=h&&m.x<=f&&m.y>=u&&m.y<=d&&to(r,a,s,c,o,l,m.x,m.y)&&Nt(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function bb(i,e,t,n){let r=i.prev,s=i,o=i.next;if(Nt(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,u=s.y,f=o.y,d=a<c?a<l?a:l:c<l?c:l,m=h<u?h<f?h:f:u<f?u:f,v=a>c?a>l?a:l:c>l?c:l,g=h>u?h>f?h:f:u>f?u:f,p=Nf(d,m,e,t,n),_=Nf(v,g,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=p&&x&&x.z<=_;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&to(a,h,c,u,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&to(a,h,c,u,l,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=p;){if(y.x>=d&&y.x<=v&&y.y>=m&&y.y<=g&&y!==r&&y!==o&&to(a,h,c,u,l,f,y.x,y.y)&&Nt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=d&&x.x<=v&&x.y>=m&&x.y<=g&&x!==r&&x!==o&&to(a,h,c,u,l,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function wb(i,e,t){let n=i;do{let r=n.prev,s=n.next.next;!Zl(r,s)&&ng(r,n,n.next,s)&&Oa(r,s)&&Oa(s,r)&&(e.push(r.i/t|0),e.push(n.i/t|0),e.push(s.i/t|0),za(n),za(n.next),n=i=s),n=n.next}while(n!==i);return ys(n)}function Tb(i,e,t,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ub(o,a)){let c=ig(o,a);o=ys(o,o.next),c=ys(c,c.next),Fa(o,e,t,n,r,s,0),Fa(c,e,t,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function Ab(i,e,t,n){let r=[],s,o,a,c,l;for(s=0,o=e.length;s<o;s++)a=e[s]*n,c=s<o-1?e[s+1]*n:i.length,l=tg(i,a,c,n,!1),l===l.next&&(l.steiner=!0),r.push(Db(l));for(r.sort(Eb),s=0;s<r.length;s++)t=Rb(r[s],t);return t}function Eb(i,e){return i.x-e.x}function Rb(i,e){let t=Cb(i,e);if(!t)return e;let n=ig(t,i);return ys(n,n.next),ys(t,t.next)}function Cb(i,e){let t=e,n=-1/0,r,s=i.x,o=i.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let f=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=s&&f>n&&(n=f,r=t.x<t.next.x?t:t.next,f===s))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,c=r.x,l=r.y,h=1/0,u;t=r;do s>=t.x&&t.x>=c&&s!==t.x&&to(o<l?s:n,o,c,l,o<l?n:s,o,t.x,t.y)&&(u=Math.abs(o-t.y)/(s-t.x),Oa(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&Ib(r,t)))&&(r=t,h=u)),t=t.next;while(t!==a);return r}function Ib(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function Pb(i,e,t,n){let r=i;do r.z===0&&(r.z=Nf(r.x,r.y,e,t,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,Lb(r)}function Lb(i){let e,t,n,r,s,o,a,c,l=1;do{for(t=i,i=null,s=null,o=0;t;){for(o++,n=t,a=0,e=0;e<l&&(a++,n=n.nextZ,!!n);e++);for(c=l;a>0||c>0&&n;)a!==0&&(c===0||!n||t.z<=n.z)?(r=t,t=t.nextZ,a--):(r=n,n=n.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;t=n}s.nextZ=null,l*=2}while(o>1);return i}function Nf(i,e,t,n,r){return i=(i-t)*r|0,e=(e-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Db(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function to(i,e,t,n,r,s,o,a){return(r-o)*(e-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(n-a)}function Ub(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Nb(i,e)&&(Oa(i,e)&&Oa(e,i)&&Fb(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||Zl(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Zl(i,e){return i.x===e.x&&i.y===e.y}function ng(i,e,t,n){let r=il(Nt(i,e,t)),s=il(Nt(i,e,n)),o=il(Nt(t,n,i)),a=il(Nt(t,n,e));return!!(r!==s&&o!==a||r===0&&nl(i,t,e)||s===0&&nl(i,n,e)||o===0&&nl(t,i,n)||a===0&&nl(t,e,n))}function nl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function il(i){return i>0?1:i<0?-1:0}function Nb(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&ng(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Oa(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function Fb(i,e){let t=i,n=!1,r=(i.x+e.x)/2,s=(i.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ig(i,e){let t=new Ff(i.i,i.x,i.y),n=new Ff(e.i,e.x,e.y),r=i.next,s=e.prev;return i.next=e,e.prev=i,t.next=r,r.prev=t,n.next=t,t.prev=n,s.next=n,n.prev=s,n}function T0(i,e,t,n){let r=new Ff(i,e,t);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ff(i,e,t){this.i=i,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Ob(i,e,t,n){let r=0;for(let s=e,o=t-n;s<t;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Aa=class i{static area(e){let t=e.length,n=0;for(let r=t-1,s=0;s<t;r=s++)n+=e[r].x*e[s].y-e[s].x*e[r].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],r=[],s=[];A0(e),E0(n,e);let o=e.length;t.forEach(A0);for(let c=0;c<t.length;c++)r.push(o),o+=t[c].length,E0(n,t[c]);let a=Mb.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function A0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function E0(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Dl=class i extends ut{constructor(e=new Na([new ie(.5,.5),new ie(-.5,.5),new ie(-.5,-.5),new ie(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],s=[];for(let a=0,c=e.length;a<c;a++){let l=e[a];o(l)}this.setAttribute("position",new Ke(r,3)),this.setAttribute("uv",new Ke(s,2)),this.computeVertexNormals();function o(a){let c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled!==void 0?t.bevelEnabled:!0,d=t.bevelThickness!==void 0?t.bevelThickness:.2,m=t.bevelSize!==void 0?t.bevelSize:d-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:zb,y,x=!1,P,E,A,C;p&&(y=p.getSpacedPoints(h),x=!0,f=!1,P=p.computeFrenetFrames(h,!1),E=new I,A=new I,C=new I),f||(g=0,d=0,m=0,v=0);let S=a.extractPoints(l),M=S.shape,L=S.holes;if(!Aa.isClockWise(M)){M=M.reverse();for(let Q=0,se=L.length;Q<se;Q++){let D=L[Q];Aa.isClockWise(D)&&(L[Q]=D.reverse())}}let k=Aa.triangulateShape(M,L),B=M;for(let Q=0,se=L.length;Q<se;Q++){let D=L[Q];M=M.concat(D)}function q(Q,se,D){return se||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(se,D)}let V=M.length,j=k.length;function H(Q,se,D){let Ae,re,Se,he=Q.x-se.x,Ve=Q.y-se.y,_e=D.x-Q.x,R=D.y-Q.y,b=he*he+Ve*Ve,G=he*R-Ve*_e;if(Math.abs(G)>Number.EPSILON){let $=Math.sqrt(b),ne=Math.sqrt(_e*_e+R*R),K=se.x-Ve/$,Ce=se.y+he/$,pe=D.x-R/ne,Me=D.y+_e/ne,lt=((pe-K)*R-(Me-Ce)*_e)/(he*R-Ve*_e);Ae=K+he*lt-Q.x,re=Ce+Ve*lt-Q.y;let oe=Ae*Ae+re*re;if(oe<=2)return new ie(Ae,re);Se=Math.sqrt(oe/2)}else{let $=!1;he>Number.EPSILON?_e>Number.EPSILON&&($=!0):he<-Number.EPSILON?_e<-Number.EPSILON&&($=!0):Math.sign(Ve)===Math.sign(R)&&($=!0),$?(Ae=-Ve,re=he,Se=Math.sqrt(b)):(Ae=he,re=Ve,Se=Math.sqrt(b/2))}return new ie(Ae/Se,re/Se)}let te=[];for(let Q=0,se=B.length,D=se-1,Ae=Q+1;Q<se;Q++,D++,Ae++)D===se&&(D=0),Ae===se&&(Ae=0),te[Q]=H(B[Q],B[D],B[Ae]);let ue=[],fe,Oe=te.concat();for(let Q=0,se=L.length;Q<se;Q++){let D=L[Q];fe=[];for(let Ae=0,re=D.length,Se=re-1,he=Ae+1;Ae<re;Ae++,Se++,he++)Se===re&&(Se=0),he===re&&(he=0),fe[Ae]=H(D[Ae],D[Se],D[he]);ue.push(fe),Oe=Oe.concat(fe)}for(let Q=0;Q<g;Q++){let se=Q/g,D=d*Math.cos(se*Math.PI/2),Ae=m*Math.sin(se*Math.PI/2)+v;for(let re=0,Se=B.length;re<Se;re++){let he=q(B[re],te[re],Ae);ae(he.x,he.y,-D)}for(let re=0,Se=L.length;re<Se;re++){let he=L[re];fe=ue[re];for(let Ve=0,_e=he.length;Ve<_e;Ve++){let R=q(he[Ve],fe[Ve],Ae);ae(R.x,R.y,-D)}}}let Xe=m+v;for(let Q=0;Q<V;Q++){let se=f?q(M[Q],Oe[Q],Xe):M[Q];x?(A.copy(P.normals[0]).multiplyScalar(se.x),E.copy(P.binormals[0]).multiplyScalar(se.y),C.copy(y[0]).add(A).add(E),ae(C.x,C.y,C.z)):ae(se.x,se.y,0)}for(let Q=1;Q<=h;Q++)for(let se=0;se<V;se++){let D=f?q(M[se],Oe[se],Xe):M[se];x?(A.copy(P.normals[Q]).multiplyScalar(D.x),E.copy(P.binormals[Q]).multiplyScalar(D.y),C.copy(y[Q]).add(A).add(E),ae(C.x,C.y,C.z)):ae(D.x,D.y,u/h*Q)}for(let Q=g-1;Q>=0;Q--){let se=Q/g,D=d*Math.cos(se*Math.PI/2),Ae=m*Math.sin(se*Math.PI/2)+v;for(let re=0,Se=B.length;re<Se;re++){let he=q(B[re],te[re],Ae);ae(he.x,he.y,u+D)}for(let re=0,Se=L.length;re<Se;re++){let he=L[re];fe=ue[re];for(let Ve=0,_e=he.length;Ve<_e;Ve++){let R=q(he[Ve],fe[Ve],Ae);x?ae(R.x,R.y+y[h-1].y,y[h-1].x+D):ae(R.x,R.y,u+D)}}}Y(),J();function Y(){let Q=r.length/3;if(f){let se=0,D=V*se;for(let Ae=0;Ae<j;Ae++){let re=k[Ae];Re(re[2]+D,re[1]+D,re[0]+D)}se=h+g*2,D=V*se;for(let Ae=0;Ae<j;Ae++){let re=k[Ae];Re(re[0]+D,re[1]+D,re[2]+D)}}else{for(let se=0;se<j;se++){let D=k[se];Re(D[2],D[1],D[0])}for(let se=0;se<j;se++){let D=k[se];Re(D[0]+V*h,D[1]+V*h,D[2]+V*h)}}n.addGroup(Q,r.length/3-Q,0)}function J(){let Q=r.length/3,se=0;ge(B,se),se+=B.length;for(let D=0,Ae=L.length;D<Ae;D++){let re=L[D];ge(re,se),se+=re.length}n.addGroup(Q,r.length/3-Q,1)}function ge(Q,se){let D=Q.length;for(;--D>=0;){let Ae=D,re=D-1;re<0&&(re=Q.length-1);for(let Se=0,he=h+g*2;Se<he;Se++){let Ve=V*Se,_e=V*(Se+1),R=se+Ae+Ve,b=se+re+Ve,G=se+re+_e,$=se+Ae+_e;ke(R,b,G,$)}}}function ae(Q,se,D){c.push(Q),c.push(se),c.push(D)}function Re(Q,se,D){ze(Q),ze(se),ze(D);let Ae=r.length/3,re=_.generateTopUV(n,r,Ae-3,Ae-2,Ae-1);st(re[0]),st(re[1]),st(re[2])}function ke(Q,se,D,Ae){ze(Q),ze(se),ze(Ae),ze(se),ze(D),ze(Ae);let re=r.length/3,Se=_.generateSideWallUV(n,r,re-6,re-3,re-2,re-1);st(Se[0]),st(Se[1]),st(Se[3]),st(Se[1]),st(Se[2]),st(Se[3])}function ze(Q){r.push(c[Q*3+0]),r.push(c[Q*3+1]),r.push(c[Q*3+2])}function st(Q){s.push(Q.x),s.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Bb(t,n,e)}static fromJSON(e,t){let n=[];for(let s=0,o=e.shapes.length;s<o;s++){let a=t[e.shapes[s]];n.push(a)}let r=e.options.extrudePath;return r!==void 0&&(e.options.extrudePath=new Df[r.type]().fromJSON(r)),new i(n,e.options)}},zb={generateTopUV:function(i,e,t,n,r){let s=e[t*3],o=e[t*3+1],a=e[n*3],c=e[n*3+1],l=e[r*3],h=e[r*3+1];return[new ie(s,o),new ie(a,c),new ie(l,h)]},generateSideWallUV:function(i,e,t,n,r,s){let o=e[t*3],a=e[t*3+1],c=e[t*3+2],l=e[n*3],h=e[n*3+1],u=e[n*3+2],f=e[r*3],d=e[r*3+1],m=e[r*3+2],v=e[s*3],g=e[s*3+1],p=e[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ie(o,1-c),new ie(l,1-u),new ie(f,1-m),new ie(v,1-p)]:[new ie(a,1-c),new ie(h,1-u),new ie(d,1-m),new ie(g,1-p)]}};function Bb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ba=class i extends Ll{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Mo=class i extends Ll{constructor(e=1,t=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,r,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},_s=class i extends ut{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],c=[],l=[],h=[],u=e,f=(t-e)/r,d=new I,m=new ie;for(let v=0;v<=r;v++){for(let g=0;g<=n;g++){let p=s+g/n*o;d.x=u*Math.cos(p),d.y=u*Math.sin(p),c.push(d.x,d.y,d.z),l.push(0,0,1),m.x=(d.x/t+1)/2,m.y=(d.y/t+1)/2,h.push(m.x,m.y)}u+=f}for(let v=0;v<r;v++){let g=v*(n+1);for(let p=0;p<n;p++){let _=p+g,y=_,x=_+n+1,P=_+n+2,E=_+1;a.push(y,x,E),a.push(x,P,E)}}this.setIndex(a),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var So=class i extends ut{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],u=new I,f=new I,d=[],m=[],v=[],g=[];for(let p=0;p<=n;p++){let _=[],y=p/n,x=0;p===0&&o===0?x=.5/t:p===n&&c===Math.PI&&(x=-.5/t);for(let P=0;P<=t;P++){let E=P/t;u.x=-e*Math.cos(r+E*s)*Math.sin(o+y*a),u.y=e*Math.cos(o+y*a),u.z=e*Math.sin(r+E*s)*Math.sin(o+y*a),m.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(E+x,1-y),_.push(l++)}h.push(_)}for(let p=0;p<n;p++)for(let _=0;_<t;_++){let y=h[p][_+1],x=h[p][_],P=h[p+1][_],E=h[p+1][_+1];(p!==0||o>0)&&d.push(y,x,E),(p!==n-1||c<Math.PI)&&d.push(x,P,E)}this.setIndex(d),this.setAttribute("position",new Ke(m,3)),this.setAttribute("normal",new Ke(v,3)),this.setAttribute("uv",new Ke(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fr=class i extends ut{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],c=[],l=[],h=new I,u=new I,f=new I;for(let d=0;d<=n;d++)for(let m=0;m<=r;m++){let v=m/r*s,g=d/n*Math.PI*2;u.x=(e+t*Math.cos(g))*Math.cos(v),u.y=(e+t*Math.cos(g))*Math.sin(v),u.z=t*Math.sin(g),a.push(u.x,u.y,u.z),h.x=e*Math.cos(v),h.y=e*Math.sin(v),f.subVectors(u,h).normalize(),c.push(f.x,f.y,f.z),l.push(m/r),l.push(d/n)}for(let d=1;d<=n;d++)for(let m=1;m<=r;m++){let v=(r+1)*d+m-1,g=(r+1)*(d-1)+m-1,p=(r+1)*(d-1)+m,_=(r+1)*d+m;o.push(v,g,_),o.push(g,p,_)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(c,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ul=class extends $e{static get type(){return"RawShaderMaterial"}constructor(e){super(e),this.isRawShaderMaterial=!0}},bo=class extends kn{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ue(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hd,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Zn=class extends bo{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ie(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Kt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ue(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ue(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ue(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var ka=class extends kn{static get type(){return"MeshLambertMaterial"}constructor(e){super(),this.isMeshLambertMaterial=!0,this.color=new Ue(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ue(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hd,this.normalScale=new ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=jf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};function rl(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function kb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Vb(i){function e(r,s){return i[r]-i[s]}let t=i.length,n=new Array(t);for(let r=0;r!==t;++r)n[r]=r;return n.sort(e),n}function R0(i,e,t){let n=i.length,r=new i.constructor(n);for(let s=0,o=0;o!==n;++s){let a=t[s]*e;for(let c=0;c!==e;++c)r[o++]=i[a+c]}return r}function rg(i,e,t,n){let r=1,s=i[0];for(;s!==void 0&&s[n]===void 0;)s=i[r++];if(s===void 0)return;let o=s[n];if(o!==void 0)if(Array.isArray(o))do o=s[n],o!==void 0&&(e.push(s.time),t.push.apply(t,o)),s=i[r++];while(s!==void 0);else if(o.toArray!==void 0)do o=s[n],o!==void 0&&(e.push(s.time),o.toArray(t,t.length)),s=i[r++];while(s!==void 0);else do o=s[n],o!==void 0&&(e.push(s.time),t.push(o)),s=i[r++];while(s!==void 0)}var kr=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];e:{t:{let o;n:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break t}o=t.length;break n}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=t[--n-1],e>=s)break t}o=n,n=0;break n}break e}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Of=class extends kr{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Js,endingEnd:Js}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Qs:s=e,a=2*t-n;break;case hl:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Qs:o=e,c=2*n-t;break;case hl:o=1,c=n+r[1]-r[0];break;default:o=e-1,c=t}let l=(n-t)*.5,h=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,m=(n-t)/(r-t),v=m*m,g=v*m,p=-f*g+2*f*v-f*m,_=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*m+1,y=(-1-d)*g+(1.5+d)*v+.5*m,x=d*g-d*v;for(let P=0;P!==a;++P)s[P]=p*o[h+P]+_*o[l+P]+y*o[c+P]+x*o[u+P];return s}},Nl=class extends kr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,h=(n-t)/(r-t),u=1-h;for(let f=0;f!==a;++f)s[f]=o[l+f]*u+o[c+f]*h;return s}},zf=class extends kr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ni=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rl(t,this.TimeBufferType),this.values=rl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rl(e.times,Array),values:rl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new zf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Nl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Of(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case uo:t=this.InterpolantFactoryMethodDiscrete;break;case fo:t=this.InterpolantFactoryMethodLinear;break;case qh:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return uo;case this.InterpolantFactoryMethodLinear:return fo;case this.InterpolantFactoryMethodSmooth:return qh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(r!==void 0&&kb(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===qh,s=e.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=e[a],h=e[a+1];if(l!==h&&(a!==1||l!==e[0]))if(r)c=!0;else{let u=a*n,f=u-n,d=u+n;for(let m=0;m!==n;++m){let v=t[u+m];if(v!==t[f+m]||v!==t[d+m]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let u=a*n,f=o*n;for(let d=0;d!==n;++d)t[f+d]=t[u+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ni.prototype.TimeBufferType=Float32Array;ni.prototype.ValueBufferType=Float32Array;ni.prototype.DefaultInterpolation=fo;var Vr=class extends ni{constructor(e,t,n){super(e,t,n)}};Vr.prototype.ValueTypeName="bool";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=uo;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends ni{};Fl.prototype.ValueTypeName="color";var dr=class extends ni{};dr.prototype.ValueTypeName="number";var Bf=class extends kr{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(r-t),l=e*a;for(let h=l+a;l!==h;l+=4)pt.slerpFlat(s,0,o,l-a,o,l,c);return s}},pr=class extends ni{InterpolantFactoryMethodLinear(e){return new Bf(this.times,this.values,this.getValueSize(),e)}};pr.prototype.ValueTypeName="quaternion";pr.prototype.InterpolantFactoryMethodSmooth=void 0;var Hr=class extends ni{constructor(e,t,n){super(e,t,n)}};Hr.prototype.ValueTypeName="string";Hr.prototype.ValueBufferType=Array;Hr.prototype.DefaultInterpolation=uo;Hr.prototype.InterpolantFactoryMethodLinear=void 0;Hr.prototype.InterpolantFactoryMethodSmooth=void 0;var mr=class extends ni{};mr.prototype.ValueTypeName="vector";var wo=class{constructor(e="",t=-1,n=[],r=ld){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=Qn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Gb(n[o]).scale(r));let s=new this(e.name,e.duration,t,e.blendMode);return s.uuid=e.uuid,s}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let s=0,o=n.length;s!==o;++s)t.push(ni.toJSON(n[s]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let s=t.length,o=[];for(let a=0;a<s;a++){let c=[],l=[];c.push((a+s-1)%s,a,(a+1)%s),l.push(0,1,0);let h=Vb(c);c=R0(c,1,h),l=R0(l,1,h),!r&&c[0]===0&&(c.push(s),l.push(l[0])),o.push(new dr(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let r=e;n=r.geometry&&r.geometry.animations||r.animations}for(let r=0;r<n.length;r++)if(n[r].name===t)return n[r];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},s=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],h=l.name.match(s);if(h&&h.length>1){let u=h[1],f=r[u];f||(r[u]=f=[]),f.push(l)}}let o=[];for(let a in r)o.push(this.CreateFromMorphTargetSequence(a,r[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(u,f,d,m,v){if(d.length!==0){let g=[],p=[];rg(d,g,p,m),g.length!==0&&v.push(new u(f,g,p))}},r=[],s=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let u=0;u<l.length;u++){let f=l[u].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let d={},m;for(m=0;m<f.length;m++)if(f[m].morphTargets)for(let v=0;v<f[m].morphTargets.length;v++)d[f[m].morphTargets[v]]=-1;for(let v in d){let g=[],p=[];for(let _=0;_!==f[m].morphTargets.length;++_){let y=f[m];g.push(y.time),p.push(y.morphTarget===v?1:0)}r.push(new dr(".morphTargetInfluence["+v+"]",g,p))}c=d.length*o}else{let d=".bones["+t[u].name+"]";n(mr,d+".position",f,"pos",r),n(pr,d+".quaternion",f,"rot",r),n(mr,d+".scale",f,"scl",r)}}return r.length===0?null:new this(s,c,r,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let s=this.tracks[n];t=Math.max(t,s.times[s.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Hb(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return dr;case"vector":case"vector2":case"vector3":case"vector4":return mr;case"color":return Fl;case"quaternion":return pr;case"bool":case"boolean":return Vr;case"string":return Hr}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Gb(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Hb(i.type);if(i.times===void 0){let t=[],n=[];rg(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var Fr={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},kf=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=l.length;u<f;u+=2){let d=l[u],m=l[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return m}return null}}},Wb=new kf,gr=class{constructor(e){this.manager=e!==void 0?e:Wb,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};gr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qi={},Vf=class extends Error{constructor(e,t){super(e),this.response=t}},Va=class extends gr{constructor(e){super(e)}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=Fr.get(e);if(s!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(s),this.manager.itemEnd(e)},0),s;if(Qi[e]!==void 0){Qi[e].push({onLoad:t,onProgress:n,onError:r});return}Qi[e]=[],Qi[e].push({onLoad:t,onProgress:n,onError:r});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let h=Qi[e],u=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),d=f?parseInt(f):0,m=d!==0,v=0,g=new ReadableStream({start(p){_();function _(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{v+=x.byteLength;let P=new ProgressEvent("progress",{lengthComputable:m,loaded:v,total:d});for(let E=0,A=h.length;E<A;E++){let C=h[E];C.onProgress&&C.onProgress(P)}p.enqueue(x),_()}},y=>{p.error(y)})}}});return new Response(g)}else throw new Vf(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,a));case"json":return l.json();default:if(a===void 0)return l.text();{let u=/charset="?([^;"\s]*)"?/i.exec(a),f=u&&u[1]?u[1].toLowerCase():void 0,d=new TextDecoder(f);return l.arrayBuffer().then(m=>d.decode(m))}}}).then(l=>{Fr.add(e,l);let h=Qi[e];delete Qi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onLoad&&d.onLoad(l)}}).catch(l=>{let h=Qi[e];if(h===void 0)throw this.manager.itemError(e),l;delete Qi[e];for(let u=0,f=h.length;u<f;u++){let d=h[u];d.onError&&d.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Hf=class extends gr{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Fr.get(e);if(o!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o;let a=Ca("img");function c(){h(),Fr.add(e,this),t&&t(this),s.manager.itemEnd(e)}function l(u){h(),r&&r(u),s.manager.itemError(e),s.manager.itemEnd(e)}function h(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),s.manager.itemStart(e),a.src=e,a}};var Ol=class extends gr{constructor(e){super(e)}load(e,t,n,r){let s=new en,o=new Hf(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},To=class extends Ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ue(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},zl=class extends To{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ue(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Tu=new Ie,C0=new I,I0=new I,Ha=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ie(512,512),this.map=null,this.mapPass=null,this.matrix=new Ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ia,this._frameExtents=new ie(1,1),this._viewportCount=1,this._viewports=[new ft(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;C0.setFromMatrixPosition(e.matrixWorld),t.position.copy(C0),I0.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(I0),t.updateMatrixWorld(),Tu.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Tu),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Tu)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Gf=class extends Ha{constructor(){super(new Jt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=po*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height,s=e.distance||t.far;(n!==t.fov||r!==t.aspect||s!==t.far)&&(t.fov=n,t.aspect=r,t.far=s,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Bl=class extends To{constructor(e,t,n=0,r=Math.PI/3,s=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.distance=n,this.angle=r,this.penumbra=s,this.decay=o,this.map=null,this.shadow=new Gf}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},P0=new Ie,va=new I,Au=new I,Wf=class extends Ha{constructor(){super(new Jt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ie(4,2),this._viewportCount=6,this._viewports=[new ft(2,1,1,1),new ft(0,1,1,1),new ft(3,1,1,1),new ft(1,1,1,1),new ft(3,0,1,1),new ft(1,0,1,1)],this._cubeDirections=[new I(1,0,0),new I(-1,0,0),new I(0,0,1),new I(0,0,-1),new I(0,1,0),new I(0,-1,0)],this._cubeUps=[new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,1,0),new I(0,0,1),new I(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),va.setFromMatrixPosition(e.matrixWorld),n.position.copy(va),Au.copy(n.position),Au.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Au),n.updateMatrixWorld(),r.makeTranslation(-va.x,-va.y,-va.z),P0.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(P0)}},Ao=class extends To{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Wf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Xf=class extends Ha{constructor(){super(new Fi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Eo=class extends To{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new Xf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Gr=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,r=e.length;n<r;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Ga=class extends ut{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var kl=class extends gr{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Fr.get(e);if(o!==void 0){if(s.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),s.manager.itemEnd(e)}).catch(l=>{r&&r(l)});return}return setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(s.options,{colorSpaceConversion:"none"}))}).then(function(l){return Fr.add(e,l),t&&t(l),s.manager.itemEnd(e),l}).catch(function(l){r&&r(l),Fr.remove(e),s.manager.itemError(e),s.manager.itemEnd(e)});Fr.add(e,c),s.manager.itemStart(e)}};var Vl=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=L0(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=L0();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function L0(){return performance.now()}var qf=class{constructor(e,t,n){this.binding=e,this.valueSize=n;let r,s,o;switch(t){case"quaternion":r=this._slerp,s=this._slerpAdditive,o=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(n*6),this._workIndex=5;break;case"string":case"bool":r=this._select,s=this._select,o=this._setAdditiveIdentityOther,this.buffer=new Array(n*5);break;default:r=this._lerp,s=this._lerpAdditive,o=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(n*5)}this._mixBufferRegion=r,this._mixBufferRegionAdditive=s,this._setIdentity=o,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(e,t){let n=this.buffer,r=this.valueSize,s=e*r+r,o=this.cumulativeWeight;if(o===0){for(let a=0;a!==r;++a)n[s+a]=n[a];o=t}else{o+=t;let a=t/o;this._mixBufferRegion(n,s,0,a,r)}this.cumulativeWeight=o}accumulateAdditive(e){let t=this.buffer,n=this.valueSize,r=n*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(t,r,0,e,n),this.cumulativeWeightAdditive+=e}apply(e){let t=this.valueSize,n=this.buffer,r=e*t+t,s=this.cumulativeWeight,o=this.cumulativeWeightAdditive,a=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,s<1){let c=t*this._origIndex;this._mixBufferRegion(n,r,c,1-s,t)}o>0&&this._mixBufferRegionAdditive(n,r,this._addIndex*t,1,t);for(let c=t,l=t+t;c!==l;++c)if(n[c]!==n[c+t]){a.setValue(n,r);break}}saveOriginalState(){let e=this.binding,t=this.buffer,n=this.valueSize,r=n*this._origIndex;e.getValue(t,r);for(let s=n,o=r;s!==o;++s)t[s]=t[r+s%n];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let e=this.valueSize*3;this.binding.setValue(this.buffer,e)}_setAdditiveIdentityNumeric(){let e=this._addIndex*this.valueSize,t=e+this.valueSize;for(let n=e;n<t;n++)this.buffer[n]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let e=this._origIndex*this.valueSize,t=this._addIndex*this.valueSize;for(let n=0;n<this.valueSize;n++)this.buffer[t+n]=this.buffer[e+n]}_select(e,t,n,r,s){if(r>=.5)for(let o=0;o!==s;++o)e[t+o]=e[n+o]}_slerp(e,t,n,r){pt.slerpFlat(e,t,e,t,e,n,r)}_slerpAdditive(e,t,n,r,s){let o=this._workIndex*s;pt.multiplyQuaternionsFlat(e,o,e,t,e,n),pt.slerpFlat(e,t,e,t,e,o,r)}_lerp(e,t,n,r,s){let o=1-r;for(let a=0;a!==s;++a){let c=t+a;e[c]=e[c]*o+e[n+a]*r}}_lerpAdditive(e,t,n,r,s){for(let o=0;o!==s;++o){let a=t+o;e[a]=e[a]+e[n+o]*r}}},md="\\[\\]\\.:\\/",Xb=new RegExp("["+md+"]","g"),gd="[^"+md+"]",qb="[^"+md.replace("\\.","")+"]",Yb=/((?:WC+[\/:])*)/.source.replace("WC",gd),Zb=/(WCOD+)?/.source.replace("WCOD",qb),jb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gd),$b=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gd),Kb=new RegExp("^"+Yb+Zb+jb+$b+"$"),Jb=["material","materials","bones","map"],Yf=class{constructor(e,t,n){let r=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xb,"")}static parseTrackName(e){let t=Kb.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Jb.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===l){l=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[r];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Yf;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zf=class{constructor(e,t,n=null,r=t.blendMode){this._mixer=e,this._clip=t,this._localRoot=n,this.blendMode=r;let s=t.tracks,o=s.length,a=new Array(o),c={endingStart:Js,endingEnd:Js};for(let l=0;l!==o;++l){let h=s[l].createInterpolant(null);a[l]=h,h.settings=c}this._interpolantSettings=c,this._interpolants=a,this._propertyBindings=new Array(o),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ox,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(e){return this._startTime=e,this}setLoop(e,t){return this.loop=e,this.repetitions=t,this}setEffectiveWeight(e){return this.weight=e,this._effectiveWeight=this.enabled?e:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(e){return this._scheduleFading(e,0,1)}fadeOut(e){return this._scheduleFading(e,1,0)}crossFadeFrom(e,t,n){if(e.fadeOut(t),this.fadeIn(t),n){let r=this._clip.duration,s=e._clip.duration,o=s/r,a=r/s;e.warp(1,o,t),this.warp(a,1,t)}return this}crossFadeTo(e,t,n){return e.crossFadeFrom(this,t,n)}stopFading(){let e=this._weightInterpolant;return e!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}setEffectiveTimeScale(e){return this.timeScale=e,this._effectiveTimeScale=this.paused?0:e,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(e){return this.timeScale=this._clip.duration/e,this.stopWarping()}syncWith(e){return this.time=e.time,this.timeScale=e.timeScale,this.stopWarping()}halt(e){return this.warp(this._effectiveTimeScale,0,e)}warp(e,t,n){let r=this._mixer,s=r.time,o=this.timeScale,a=this._timeScaleInterpolant;a===null&&(a=r._lendControlInterpolant(),this._timeScaleInterpolant=a);let c=a.parameterPositions,l=a.sampleValues;return c[0]=s,c[1]=s+n,l[0]=e/o,l[1]=t/o,this}stopWarping(){let e=this._timeScaleInterpolant;return e!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(e)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(e,t,n,r){if(!this.enabled){this._updateWeight(e);return}let s=this._startTime;if(s!==null){let c=(e-s)*n;c<0||n===0?t=0:(this._startTime=null,t=n*c)}t*=this._updateTimeScale(e);let o=this._updateTime(t),a=this._updateWeight(e);if(a>0){let c=this._interpolants,l=this._propertyBindings;switch(this.blendMode){case Bx:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulateAdditive(a);break;case ld:default:for(let h=0,u=c.length;h!==u;++h)c[h].evaluate(o),l[h].accumulate(r,a)}}}_updateWeight(e){let t=0;if(this.enabled){t=this.weight;let n=this._weightInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopFading(),r===0&&(this.enabled=!1))}}return this._effectiveWeight=t,t}_updateTimeScale(e){let t=0;if(!this.paused){t=this.timeScale;let n=this._timeScaleInterpolant;if(n!==null){let r=n.evaluate(e)[0];t*=r,e>n.parameterPositions[1]&&(this.stopWarping(),t===0?this.paused=!0:this.timeScale=t)}}return this._effectiveTimeScale=t,t}_updateTime(e){let t=this._clip.duration,n=this.loop,r=this.time+e,s=this._loopCount,o=n===zx;if(e===0)return s===-1?r:o&&(s&1)===1?t-r:r;if(n===Fx){s===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));e:{if(r>=t)r=t;else if(r<0)r=0;else{this.time=r;break e}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e<0?-1:1})}}else{if(s===-1&&(e>=0?(s=0,this._setEndings(!0,this.repetitions===0,o)):this._setEndings(this.repetitions===0,!0,o)),r>=t||r<0){let a=Math.floor(r/t);r-=t*a,s+=Math.abs(a);let c=this.repetitions-s;if(c<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,r=e>0?t:0,this.time=r,this._mixer.dispatchEvent({type:"finished",action:this,direction:e>0?1:-1});else{if(c===1){let l=e<0;this._setEndings(l,!l,o)}else this._setEndings(!1,!1,o);this._loopCount=s,this.time=r,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:a})}}else this.time=r;if(o&&(s&1)===1)return t-r}return r}_setEndings(e,t,n){let r=this._interpolantSettings;n?(r.endingStart=Qs,r.endingEnd=Qs):(e?r.endingStart=this.zeroSlopeAtStart?Qs:Js:r.endingStart=hl,t?r.endingEnd=this.zeroSlopeAtEnd?Qs:Js:r.endingEnd=hl)}_scheduleFading(e,t,n){let r=this._mixer,s=r.time,o=this._weightInterpolant;o===null&&(o=r._lendControlInterpolant(),this._weightInterpolant=o);let a=o.parameterPositions,c=o.sampleValues;return a[0]=s,c[0]=t,a[1]=s+e,c[1]=n,this}},Qb=new Float32Array(1),Hl=class extends lr{constructor(e){super(),this._root=e,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(e,t){let n=e._localRoot||this._root,r=e._clip.tracks,s=r.length,o=e._propertyBindings,a=e._interpolants,c=n.uuid,l=this._bindingsByRootAndName,h=l[c];h===void 0&&(h={},l[c]=h);for(let u=0;u!==s;++u){let f=r[u],d=f.name,m=h[d];if(m!==void 0)++m.referenceCount,o[u]=m;else{if(m=o[u],m!==void 0){m._cacheIndex===null&&(++m.referenceCount,this._addInactiveBinding(m,c,d));continue}let v=t&&t._propertyBindings[u].binding.parsedPath;m=new qf(Tt.create(n,d,v),f.ValueTypeName,f.getValueSize()),++m.referenceCount,this._addInactiveBinding(m,c,d),o[u]=m}a[u].resultBuffer=m.buffer}}_activateAction(e){if(!this._isActiveAction(e)){if(e._cacheIndex===null){let n=(e._localRoot||this._root).uuid,r=e._clip.uuid,s=this._actionsByClip[r];this._bindAction(e,s&&s.knownActions[0]),this._addInactiveAction(e,r,n)}let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];s.useCount++===0&&(this._lendBinding(s),s.saveOriginalState())}this._lendAction(e)}}_deactivateAction(e){if(this._isActiveAction(e)){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.useCount===0&&(s.restoreOriginalState(),this._takeBackBinding(s))}this._takeBackAction(e)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let e=this;this.stats={actions:{get total(){return e._actions.length},get inUse(){return e._nActiveActions}},bindings:{get total(){return e._bindings.length},get inUse(){return e._nActiveBindings}},controlInterpolants:{get total(){return e._controlInterpolants.length},get inUse(){return e._nActiveControlInterpolants}}}}_isActiveAction(e){let t=e._cacheIndex;return t!==null&&t<this._nActiveActions}_addInactiveAction(e,t,n){let r=this._actions,s=this._actionsByClip,o=s[t];if(o===void 0)o={knownActions:[e],actionByRoot:{}},e._byClipCacheIndex=0,s[t]=o;else{let a=o.knownActions;e._byClipCacheIndex=a.length,a.push(e)}e._cacheIndex=r.length,r.push(e),o.actionByRoot[n]=e}_removeInactiveAction(e){let t=this._actions,n=t[t.length-1],r=e._cacheIndex;n._cacheIndex=r,t[r]=n,t.pop(),e._cacheIndex=null;let s=e._clip.uuid,o=this._actionsByClip,a=o[s],c=a.knownActions,l=c[c.length-1],h=e._byClipCacheIndex;l._byClipCacheIndex=h,c[h]=l,c.pop(),e._byClipCacheIndex=null;let u=a.actionByRoot,f=(e._localRoot||this._root).uuid;delete u[f],c.length===0&&delete o[s],this._removeInactiveBindingsForAction(e)}_removeInactiveBindingsForAction(e){let t=e._propertyBindings;for(let n=0,r=t.length;n!==r;++n){let s=t[n];--s.referenceCount===0&&this._removeInactiveBinding(s)}}_lendAction(e){let t=this._actions,n=e._cacheIndex,r=this._nActiveActions++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackAction(e){let t=this._actions,n=e._cacheIndex,r=--this._nActiveActions,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_addInactiveBinding(e,t,n){let r=this._bindingsByRootAndName,s=this._bindings,o=r[t];o===void 0&&(o={},r[t]=o),o[n]=e,e._cacheIndex=s.length,s.push(e)}_removeInactiveBinding(e){let t=this._bindings,n=e.binding,r=n.rootNode.uuid,s=n.path,o=this._bindingsByRootAndName,a=o[r],c=t[t.length-1],l=e._cacheIndex;c._cacheIndex=l,t[l]=c,t.pop(),delete a[s],Object.keys(a).length===0&&delete o[r]}_lendBinding(e){let t=this._bindings,n=e._cacheIndex,r=this._nActiveBindings++,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_takeBackBinding(e){let t=this._bindings,n=e._cacheIndex,r=--this._nActiveBindings,s=t[r];e._cacheIndex=r,t[r]=e,s._cacheIndex=n,t[n]=s}_lendControlInterpolant(){let e=this._controlInterpolants,t=this._nActiveControlInterpolants++,n=e[t];return n===void 0&&(n=new Nl(new Float32Array(2),new Float32Array(2),1,Qb),n.__cacheIndex=t,e[t]=n),n}_takeBackControlInterpolant(e){let t=this._controlInterpolants,n=e.__cacheIndex,r=--this._nActiveControlInterpolants,s=t[r];e.__cacheIndex=r,t[r]=e,s.__cacheIndex=n,t[n]=s}clipAction(e,t,n){let r=t||this._root,s=r.uuid,o=typeof e=="string"?wo.findByName(r,e):e,a=o!==null?o.uuid:e,c=this._actionsByClip[a],l=null;if(n===void 0&&(o!==null?n=o.blendMode:n=ld),c!==void 0){let u=c.actionByRoot[s];if(u!==void 0&&u.blendMode===n)return u;l=c.knownActions[0],o===null&&(o=l._clip)}if(o===null)return null;let h=new Zf(this,o,t,n);return this._bindAction(h,l),this._addInactiveAction(h,a,s),h}existingAction(e,t){let n=t||this._root,r=n.uuid,s=typeof e=="string"?wo.findByName(n,e):e,o=s?s.uuid:e,a=this._actionsByClip[o];return a!==void 0&&a.actionByRoot[r]||null}stopAllAction(){let e=this._actions,t=this._nActiveActions;for(let n=t-1;n>=0;--n)e[n].stop();return this}update(e){e*=this.timeScale;let t=this._actions,n=this._nActiveActions,r=this.time+=e,s=Math.sign(e),o=this._accuIndex^=1;for(let l=0;l!==n;++l)t[l]._update(r,e,s,o);let a=this._bindings,c=this._nActiveBindings;for(let l=0;l!==c;++l)a[l].apply(o);return this}setTime(e){this.time=0;for(let t=0;t<this._actions.length;t++)this._actions[t].time=0;return this.update(e)}getRoot(){return this._root}uncacheClip(e){let t=this._actions,n=e.uuid,r=this._actionsByClip,s=r[n];if(s!==void 0){let o=s.knownActions;for(let a=0,c=o.length;a!==c;++a){let l=o[a];this._deactivateAction(l);let h=l._cacheIndex,u=t[t.length-1];l._cacheIndex=null,l._byClipCacheIndex=null,u._cacheIndex=h,t[h]=u,t.pop(),this._removeInactiveBindingsForAction(l)}delete r[n]}}uncacheRoot(e){let t=e.uuid,n=this._actionsByClip;for(let o in n){let a=n[o].actionByRoot,c=a[t];c!==void 0&&(this._deactivateAction(c),this._removeInactiveAction(c))}let r=this._bindingsByRootAndName,s=r[t];if(s!==void 0)for(let o in s){let a=s[o];a.restoreOriginalState(),this._removeInactiveBinding(a)}}uncacheAction(e,t){let n=this.existingAction(e,t);n!==null&&(this._deactivateAction(n),this._removeInactiveAction(n))}};typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function og(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new ut,l=0;for(let h=0;h<i.length;++h){let u=i[h],f=0;if(t!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in u.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(u.attributes[d]),f++}if(f!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in u.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(u.morphAttributes[d])}if(e){let d;if(t)d=u.index.count;else if(u.attributes.position!==void 0)d=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,d,h),l+=d}}if(t){let h=0,u=[];for(let f=0;f<i.length;++f){let d=i[f].index;for(let m=0;m<d.count;++m)u.push(d.getX(m)+h);h+=i[f].attributes.position.count}c.setIndex(u)}for(let h in s){let u=sg(s[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,u)}for(let h in o){let u=o[h][0].length;if(u===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let f=0;f<u;++f){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][f]);let m=sg(d);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(m)}}return c}function sg(i){let e,t,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(e===void 0&&(e=h.array.constructor),e!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=h.itemSize),t!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*t}let o=new e(s),a=new ot(o,t,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let u=c/t;for(let f=0,d=h.count;f<d;f++)for(let m=0;m<t;m++){let v=h.getComponent(f,m);a.setComponent(f+u,m,v)}}else o.set(h.array,c);c+=h.count*t}return r!==void 0&&(a.gpuType=r),a}function vd(i,e){if(e===W0)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Wa||e===Wl){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,r=[];if(e===Wa)for(let o=1;o<=n;o++)r.push(t.getX(0)),r.push(t.getX(o)),r.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(r.push(t.getX(o)),r.push(t.getX(o+1)),r.push(t.getX(o+2))):(r.push(t.getX(o+2)),r.push(t.getX(o+1)),r.push(t.getX(o)));r.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let s=i.clone();return s.setIndex(r),s.clearGroups(),s}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var jl=class extends gr{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new wd(t)}),this.register(function(t){return new Td(t)}),this.register(function(t){return new Ud(t)}),this.register(function(t){return new Nd(t)}),this.register(function(t){return new Fd(t)}),this.register(function(t){return new Ed(t)}),this.register(function(t){return new Rd(t)}),this.register(function(t){return new Cd(t)}),this.register(function(t){return new Id(t)}),this.register(function(t){return new bd(t)}),this.register(function(t){return new Pd(t)}),this.register(function(t){return new Ad(t)}),this.register(function(t){return new Dd(t)}),this.register(function(t){return new Ld(t)}),this.register(function(t){return new Md(t)}),this.register(function(t){return new Od(t)}),this.register(function(t){return new zd(t)})}load(e,t,n,r){let s=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=Gr.extractUrlBase(e);o=Gr.resolveURL(l,this.path)}else o=Gr.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){r?r(l):console.error(l),s.manager.itemError(e),s.manager.itemEnd(e)},c=new Va(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{s.parse(l,o,function(h){t(h),s.manager.itemEnd(e)},a)}catch(h){a(h)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let s,o={},a={},c=new TextDecoder;if(typeof e=="string")s=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===ug){try{o[ct.KHR_BINARY_GLTF]=new Bd(e)}catch(u){r&&r(u);return}s=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else s=JSON.parse(c.decode(e));else s=e;if(s.asset===void 0||s.asset.version[0]<2){r&&r(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new qd(s,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){let u=this.pluginCallbacks[h](l);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[u.name]=u,o[u.name]=!0}if(s.extensionsUsed)for(let h=0;h<s.extensionsUsed.length;++h){let u=s.extensionsUsed[h],f=s.extensionsRequired||[];switch(u){case ct.KHR_MATERIALS_UNLIT:o[u]=new Sd;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[u]=new kd(s,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[u]=new Vd;break;case ct.KHR_MESH_QUANTIZATION:o[u]=new Hd;break;default:f.indexOf(u)>=0&&a[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,s){n.parse(e,t,r,s)})}};function ew(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Md=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let s=t[n];s.extensions&&s.extensions[this.name]&&s.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,s.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,r=t.cache.get(n);if(r)return r;let s=t.json,c=((s.extensions&&s.extensions[this.name]||{}).lights||[])[e],l,h=new Ue(16777215);c.color!==void 0&&h.setRGB(c.color[0],c.color[1],c.color[2],ln);let u=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Eo(h),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Ao(h),l.distance=u;break;case"spot":l=new Bl(h),l.distance=u,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,vr(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),r=Promise.resolve(l),t.cache.add(n,r),r}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,s=n.json.nodes[e],a=(s.extensions&&s.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},Sd=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return dn}extendParams(e,t,n){let r=[];e.color=new Ue(1,1,1),e.opacity=1;let s=t.pbrMetallicRoughness;if(s){if(Array.isArray(s.baseColorFactor)){let o=s.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],ln),e.opacity=o[3]}s.baseColorTexture!==void 0&&r.push(n.assignTexture(e,"map",s.baseColorTexture,cn))}return Promise.all(r)}},bd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name].emissiveStrength;return s!==void 0&&(t.emissiveIntensity=s),Promise.resolve()}},wd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(s.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ie(a,a)}return Promise.all(s)}},Td=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.dispersion=s.dispersion!==void 0?s.dispersion:0,Promise.resolve()}},Ad=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&s.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(s)}},Ed=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[];t.sheenColor=new Ue(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=r.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],ln)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&s.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,cn)),o.sheenRoughnessTexture!==void 0&&s.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(s)}},Rd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&s.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(s)}},Cd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&s.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new Ue().setRGB(a[0],a[1],a[2],ln),Promise.all(s)}},Id=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let r=this.parser.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=r.extensions[this.name];return t.ior=s.ior!==void 0?s.ior:1.5,Promise.resolve()}},Pd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&s.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new Ue().setRGB(a[0],a[1],a[2],ln),o.specularColorTexture!==void 0&&s.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,cn)),Promise.all(s)}},Ld=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&s.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(s)}},Dd=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Zn}extendMaterialParams(e,t){let n=this.parser,r=n.json.materials[e];if(!r.extensions||!r.extensions[this.name])return Promise.resolve();let s=[],o=r.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&s.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(s)}},Ud=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let s=r.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,s.source,o)}},Nd=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Fd=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,r=n.json,s=r.textures[e];if(!s.extensions||!s.extensions[t])return null;let o=s.extensions[t],a=r.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(r.extensionsRequired&&r.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Od=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let r=n.extensions[this.name],s=this.parser.getDependency("buffer",r.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return s.then(function(a){let c=r.byteOffset||0,l=r.byteLength||0,h=r.count,u=r.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(h,u,f,r.mode,r.filter).then(function(d){return d.buffer}):o.ready.then(function(){let d=new ArrayBuffer(h*u);return o.decodeGltfBuffer(new Uint8Array(d),h,u,f,r.mode,r.filter),d})})}else return null}},zd=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let l of r.primitives)if(l.mode!==ii.TRIANGLES&&l.mode!==ii.TRIANGLE_STRIP&&l.mode!==ii.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(h=>(c[l]=h,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let h=l.pop(),u=h.isGroup?h.children:[h],f=l[0].count,d=[];for(let m of u){let v=new Ie,g=new I,p=new pt,_=new I(1,1,1),y=new zr(m.geometry,m.material,f);for(let x=0;x<f;x++)c.TRANSLATION&&g.fromBufferAttribute(c.TRANSLATION,x),c.ROTATION&&p.fromBufferAttribute(c.ROTATION,x),c.SCALE&&_.fromBufferAttribute(c.SCALE,x),y.setMatrixAt(x,v.compose(g,p,_));for(let x in c)if(x==="_COLOR_0"){let P=c[x];y.instanceColor=new ei(P.array,P.itemSize,P.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&m.geometry.setAttribute(x,c[x]);Ft.prototype.copy.call(y,m),this.parser.assignFinalMaterial(y),d.push(y)}return h.isGroup?(h.clear(),h.add(...d),h):d[0]}))}},ug="glTF",qa=12,ag={JSON:1313821514,BIN:5130562},Bd=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,qa),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==ug)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let r=this.header.length-qa,s=new DataView(e,qa),o=0;for(;o<r;){let a=s.getUint32(o,!0);o+=4;let c=s.getUint32(o,!0);if(o+=4,c===ag.JSON){let l=new Uint8Array(e,qa+o,a);this.content=n.decode(l)}else if(c===ag.BIN){let l=qa+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},kd=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,s=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let h in o){let u=Wd[h]||h.toLowerCase();a[u]=o[h]}for(let h in e.attributes){let u=Wd[h]||h.toLowerCase();if(o[h]!==void 0){let f=n.accessors[e.attributes[h]],d=Io[f.componentType];l[u]=d.name,c[u]=f.normalized===!0}}return t.getDependency("bufferView",s).then(function(h){return new Promise(function(u,f){r.decodeDracoFile(h,function(d){for(let m in d.attributes){let v=d.attributes[m],g=c[m];g!==void 0&&(v.normalized=g)}u(d)},a,l,ln,f)})})}},Vd=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},Hd=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},$l=class extends kr{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r*3+r;for(let o=0;o!==r;o++)t[o]=n[s+o];return t}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,h=r-t,u=(n-t)/h,f=u*u,d=f*u,m=e*l,v=m-l,g=-2*d+3*f,p=d-f,_=1-g,y=p-f+u;for(let x=0;x!==a;x++){let P=o[v+x+a],E=o[v+x+c]*h,A=o[m+x+a],C=o[m+x]*h;s[x]=_*P+y*E+g*A+p*C}return s}},tw=new pt,Gd=class extends $l{interpolate_(e,t,n,r){let s=super.interpolate_(e,t,n,r);return tw.fromArray(s).normalize().toArray(s),s}},ii={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Io={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},cg={9728:Zt,9729:Qt,9984:nd,9985:_a,9986:Ks,9987:qn},lg={33071:ir,33648:Ea,10497:or},xd={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Wd={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Yr={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},nw={CUBICSPLINE:void 0,LINEAR:fo,STEP:uo},yd={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function iw(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new bo({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Ui})),i.DefaultMaterial}function Ms(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function vr(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function rw(i,e,t){let n=!1,r=!1,s=!1;for(let l=0,h=e.length;l<h;l++){let u=e[l];if(u.POSITION!==void 0&&(n=!0),u.NORMAL!==void 0&&(r=!0),u.COLOR_0!==void 0&&(s=!0),n&&r&&s)break}if(!n&&!r&&!s)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,h=e.length;l<h;l++){let u=e[l];if(n){let f=u.POSITION!==void 0?t.getDependency("accessor",u.POSITION):i.attributes.position;o.push(f)}if(r){let f=u.NORMAL!==void 0?t.getDependency("accessor",u.NORMAL):i.attributes.normal;a.push(f)}if(s){let f=u.COLOR_0!==void 0?t.getDependency("accessor",u.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let h=l[0],u=l[1],f=l[2];return n&&(i.morphAttributes.position=h),r&&(i.morphAttributes.normal=u),s&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function sw(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,r=t.length;n<r;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function ow(i){let e,t=i.extensions&&i.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+_d(t.attributes):e=i.indices+":"+_d(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,r=i.targets.length;n<r;n++)e+=":"+_d(i.targets[n]);return e}function _d(i){let e="",t=Object.keys(i).sort();for(let n=0,r=t.length;n<r;n++)e+=t[n]+":"+i[t[n]]+";";return e}function Xd(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function aw(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var cw=new Ie,qd=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new ew,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,s=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);r=n&&c?parseInt(c[1],10):-1,s=a.indexOf("Firefox")>-1,o=s?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&r<17||s&&o<98?this.textureLoader=new Ol(this.options.manager):this.textureLoader=new kl(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Va(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,s=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][r.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:r.asset,parser:n,userData:{}};return Ms(s,a,r),vr(a,r),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let r=0,s=t.length;r<s;r++){let o=t[r].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let r=0,s=e.length;r<s;r++){let o=e[r];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),s=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,h]of o.children.entries())s(h,a.children[l])};return s(n,r),r.name+="_instance_"+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let s=e(t[r]);s&&n.push(s)}return n}getDependency(e,t){let n=e+":"+t,r=this.cache.get(n);if(!r){switch(e){case"scene":r=this.loadScene(t);break;case"node":r=this._invokeOne(function(s){return s.loadNode&&s.loadNode(t)});break;case"mesh":r=this._invokeOne(function(s){return s.loadMesh&&s.loadMesh(t)});break;case"accessor":r=this.loadAccessor(t);break;case"bufferView":r=this._invokeOne(function(s){return s.loadBufferView&&s.loadBufferView(t)});break;case"buffer":r=this.loadBuffer(t);break;case"material":r=this._invokeOne(function(s){return s.loadMaterial&&s.loadMaterial(t)});break;case"texture":r=this._invokeOne(function(s){return s.loadTexture&&s.loadTexture(t)});break;case"skin":r=this.loadSkin(t);break;case"animation":r=this._invokeOne(function(s){return s.loadAnimation&&s.loadAnimation(t)});break;case"camera":r=this.loadCamera(t);break;default:if(r=this._invokeOne(function(s){return s!=this&&s.getDependency&&s.getDependency(e,t)}),!r)throw new Error("Unknown type: "+e);break}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(r.map(function(s,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(s,o){n.load(Gr.resolveURL(t.uri,r.path),s,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let r=t.byteLength||0,s=t.byteOffset||0;return n.slice(s,s+r)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let o=xd[r.type],a=Io[r.componentType],c=r.normalized===!0,l=new a(r.count*o);return Promise.resolve(new ot(l,o,c))}let s=[];return r.bufferView!==void 0?s.push(this.getDependency("bufferView",r.bufferView)):s.push(null),r.sparse!==void 0&&(s.push(this.getDependency("bufferView",r.sparse.indices.bufferView)),s.push(this.getDependency("bufferView",r.sparse.values.bufferView))),Promise.all(s).then(function(o){let a=o[0],c=xd[r.type],l=Io[r.componentType],h=l.BYTES_PER_ELEMENT,u=h*c,f=r.byteOffset||0,d=r.bufferView!==void 0?n.bufferViews[r.bufferView].byteStride:void 0,m=r.normalized===!0,v,g;if(d&&d!==u){let p=Math.floor(f/d),_="InterleavedBuffer:"+r.bufferView+":"+r.componentType+":"+p+":"+r.count,y=t.cache.get(_);y||(v=new l(a,p*d,r.count*d/h),y=new Or(v,d/h),t.cache.add(_,y)),g=new hr(y,c,f%d/h,m)}else a===null?v=new l(r.count*c):v=new l(a,f,r.count*c),g=new ot(v,c,m);if(r.sparse!==void 0){let p=xd.SCALAR,_=Io[r.sparse.indices.componentType],y=r.sparse.indices.byteOffset||0,x=r.sparse.values.byteOffset||0,P=new _(o[1],y,r.sparse.count*p),E=new l(o[2],x,r.sparse.count*c);a!==null&&(g=new ot(g.array.slice(),g.itemSize,g.normalized)),g.normalized=!1;for(let A=0,C=P.length;A<C;A++){let S=P[A];if(g.setX(S,E[A*c]),c>=2&&g.setY(S,E[A*c+1]),c>=3&&g.setZ(S,E[A*c+2]),c>=4&&g.setW(S,E[A*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}g.normalized=m}return g})}loadTexture(e){let t=this.json,n=this.options,s=t.textures[e].source,o=t.images[s],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,s,a)}loadTextureImage(e,t,n){let r=this,s=this.json,o=s.textures[e],a=s.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(h){h.flipY=!1,h.name=o.name||a.name||"",h.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(h.name=a.uri);let f=(s.samplers||{})[o.sampler]||{};return h.magFilter=cg[f.magFilter]||Qt,h.minFilter=cg[f.minFilter]||qn,h.wrapS=lg[f.wrapS]||or,h.wrapT=lg[f.wrapT]||or,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Zt&&h.minFilter!==Qt,r.associations.set(h,{textures:e}),h}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,r=this.json,s=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(u=>u.clone());let o=r.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(u){l=!0;let f=new Blob([u],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let h=Promise.resolve(c).then(function(u){return new Promise(function(f,d){let m=f;t.isImageBitmapLoader===!0&&(m=function(v){let g=new en(v);g.needsUpdate=!0,f(g)}),t.load(Gr.resolveURL(u,s.path),m,void 0,d)})}).then(function(u){return l===!0&&a.revokeObjectURL(c),vr(u,o),u.userData.mimeType=o.mimeType||aw(o.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),u});return this.sourceCache[e]=h,h}assignTexture(e,t,n,r){let s=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),s.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=s.associations.get(o);o=s.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),s.associations.set(o,c)}}return r!==void 0&&(o.colorSpace=r),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,s=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new Da,kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new La,kn.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(r||s||o){let a="ClonedMaterial:"+n.uuid+":";r&&(a+="derivative-tangents:"),s&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),s&&(c.vertexColors=!0),o&&(c.flatShading=!0),r&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return bo}loadMaterial(e){let t=this,n=this.json,r=this.extensions,s=n.materials[e],o,a={},c=s.extensions||{},l=[];if(c[ct.KHR_MATERIALS_UNLIT]){let u=r[ct.KHR_MATERIALS_UNLIT];o=u.getMaterialType(),l.push(u.extendParams(a,s,t))}else{let u=s.pbrMetallicRoughness||{};if(a.color=new Ue(1,1,1),a.opacity=1,Array.isArray(u.baseColorFactor)){let f=u.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],ln),a.opacity=f[3]}u.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",u.baseColorTexture,cn)),a.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,a.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",u.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",u.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}s.doubleSided===!0&&(a.side=Dt);let h=s.alphaMode||yd.OPAQUE;if(h===yd.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,h===yd.MASK&&(a.alphaTest=s.alphaCutoff!==void 0?s.alphaCutoff:.5)),s.normalTexture!==void 0&&o!==dn&&(l.push(t.assignTexture(a,"normalMap",s.normalTexture)),a.normalScale=new ie(1,1),s.normalTexture.scale!==void 0)){let u=s.normalTexture.scale;a.normalScale.set(u,u)}if(s.occlusionTexture!==void 0&&o!==dn&&(l.push(t.assignTexture(a,"aoMap",s.occlusionTexture)),s.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=s.occlusionTexture.strength)),s.emissiveFactor!==void 0&&o!==dn){let u=s.emissiveFactor;a.emissive=new Ue().setRGB(u[0],u[1],u[2],ln)}return s.emissiveTexture!==void 0&&o!==dn&&l.push(t.assignTexture(a,"emissiveMap",s.emissiveTexture,cn)),Promise.all(l).then(function(){let u=new o(a);return s.name&&(u.name=s.name),vr(u,s),t.associations.set(u,{materials:e}),s.extensions&&Ms(r,u,s),u})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function s(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return hg(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],h=ow(l),u=r[h];if(u)o.push(u.promise);else{let f;l.extensions&&l.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?f=s(l):f=hg(new ut,l,t),r[h]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,r=this.extensions,s=n.meshes[e],o=s.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let h=o[c].material===void 0?iw(this.cache):this.getDependency("material",o[c].material);a.push(h)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),h=c[c.length-1],u=[];for(let d=0,m=h.length;d<m;d++){let v=h[d],g=o[d],p,_=l[d];if(g.mode===ii.TRIANGLES||g.mode===ii.TRIANGLE_STRIP||g.mode===ii.TRIANGLE_FAN||g.mode===void 0)p=s.isSkinnedMesh===!0?new Ml(v,_):new rt(v,_),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),g.mode===ii.TRIANGLE_STRIP?p.geometry=vd(p.geometry,Wl):g.mode===ii.TRIANGLE_FAN&&(p.geometry=vd(p.geometry,Wa));else if(g.mode===ii.LINES)p=new Tl(v,_);else if(g.mode===ii.LINE_STRIP)p=new yo(v,_);else if(g.mode===ii.LINE_LOOP)p=new Al(v,_);else if(g.mode===ii.POINTS)p=new Br(v,_);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+g.mode);Object.keys(p.geometry.morphAttributes).length>0&&sw(p,s),p.name=t.createUniqueName(s.name||"mesh_"+e),vr(p,s),g.extensions&&Ms(r,p,g),t.assignFinalMaterial(p),u.push(p)}for(let d=0,m=u.length;d<m;d++)t.associations.set(u[d],{meshes:e,primitives:d});if(u.length===1)return s.extensions&&Ms(r,u[0],s),u[0];let f=new yn;s.extensions&&Ms(r,f,s),t.associations.set(f,{meshes:e});for(let d=0,m=u.length;d<m;d++)f.add(u[d]);return f})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Jt(q0.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type==="orthographic"&&(t=new Fi(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),vr(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let r=0,s=t.joints.length;r<s;r++)n.push(this._loadNodeShallow(t.joints[r]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(r){let s=r.pop(),o=r,a=[],c=[];for(let l=0,h=o.length;l<h;l++){let u=o[l];if(u){a.push(u);let f=new Ie;s!==null&&f.fromArray(s.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new Sl(a,c)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],s=r.name?r.name:"animation_"+e,o=[],a=[],c=[],l=[],h=[];for(let u=0,f=r.channels.length;u<f;u++){let d=r.channels[u],m=r.samplers[d.sampler],v=d.target,g=v.node,p=r.parameters!==void 0?r.parameters[m.input]:m.input,_=r.parameters!==void 0?r.parameters[m.output]:m.output;v.node!==void 0&&(o.push(this.getDependency("node",g)),a.push(this.getDependency("accessor",p)),c.push(this.getDependency("accessor",_)),l.push(m),h.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(h)]).then(function(u){let f=u[0],d=u[1],m=u[2],v=u[3],g=u[4],p=[];for(let _=0,y=f.length;_<y;_++){let x=f[_],P=d[_],E=m[_],A=v[_],C=g[_];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();let S=n._createAnimationTracks(x,P,E,A,C);if(S)for(let M=0;M<S.length;M++)p.push(S[M])}return new wo(s,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency("mesh",r.mesh).then(function(s){let o=n._getNodeRef(n.meshCache,r.mesh,s);return r.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=r.weights.length;c<l;c++)a.morphTargetInfluences[c]=r.weights[c]}),o})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],s=n._loadNodeShallow(e),o=[],a=r.children||[];for(let l=0,h=a.length;l<h;l++)o.push(n.getDependency("node",a[l]));let c=r.skin===void 0?Promise.resolve(null):n.getDependency("skin",r.skin);return Promise.all([s,Promise.all(o),c]).then(function(l){let h=l[0],u=l[1],f=l[2];f!==null&&h.traverse(function(d){d.isSkinnedMesh&&d.bind(f,cw)});for(let d=0,m=u.length;d<m;d++)h.add(u[d]);return h})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let s=t.nodes[e],o=s.name?r.createUniqueName(s.name):"",a=[],c=r._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),s.camera!==void 0&&a.push(r.getDependency("camera",s.camera).then(function(l){return r._getNodeRef(r.cameraCache,s.camera,l)})),r._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let h;if(s.isBone===!0?h=new Pa:l.length>1?h=new yn:l.length===1?h=l[0]:h=new Ft,h!==l[0])for(let u=0,f=l.length;u<f;u++)h.add(l[u]);if(s.name&&(h.userData.name=s.name,h.name=o),vr(h,s),s.extensions&&Ms(n,h,s),s.matrix!==void 0){let u=new Ie;u.fromArray(s.matrix),h.applyMatrix4(u)}else s.translation!==void 0&&h.position.fromArray(s.translation),s.rotation!==void 0&&h.quaternion.fromArray(s.rotation),s.scale!==void 0&&h.scale.fromArray(s.scale);return r.associations.has(h)||r.associations.set(h,{}),r.associations.get(h).nodes=e,h}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,s=new yn;n.name&&(s.name=r.createUniqueName(n.name)),vr(s,n),n.extensions&&Ms(t,s,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(r.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let h=0,u=c.length;h<u;h++)s.add(c[h]);let l=h=>{let u=new Map;for(let[f,d]of r.associations)(f instanceof kn||f instanceof en)&&u.set(f,d);return h.traverse(f=>{let d=r.associations.get(f);d!=null&&u.set(f,d)}),u};return r.associations=l(s),s})}_createAnimationTracks(e,t,n,r,s){let o=[],a=e.name?e.name:e.uuid,c=[];Yr[s.path]===Yr.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(Yr[s.path]){case Yr.weights:l=dr;break;case Yr.rotation:l=pr;break;case Yr.position:case Yr.scale:l=mr;break;default:n.itemSize===1?l=dr:l=mr;break}let h=r.interpolation!==void 0?nw[r.interpolation]:fo,u=this._getArrayFromAccessor(n);for(let f=0,d=c.length;f<d;f++){let m=new l(c[f]+"."+Yr[s.path],t.array,u,h);r.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(m),o.push(m)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=Xd(t.constructor),r=new Float32Array(t.length);for(let s=0,o=t.length;s<o;s++)r[s]=t[s]*n;t=r}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let r=this instanceof pr?Gd:$l;return new r(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function lw(i,e,t){let n=e.attributes,r=new Bn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(r.set(new I(c[0],c[1],c[2]),new I(l[0],l[1],l[2])),a.normalized){let h=Xd(Io[a.componentType]);r.min.multiplyScalar(h),r.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let s=e.targets;if(s!==void 0){let a=new I,c=new I;for(let l=0,h=s.length;l<h;l++){let u=s[l];if(u.POSITION!==void 0){let f=t.json.accessors[u.POSITION],d=f.min,m=f.max;if(d!==void 0&&m!==void 0){if(c.setX(Math.max(Math.abs(d[0]),Math.abs(m[0]))),c.setY(Math.max(Math.abs(d[1]),Math.abs(m[1]))),c.setZ(Math.max(Math.abs(d[2]),Math.abs(m[2]))),f.normalized){let v=Xd(Io[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}r.expandByVector(a)}i.boundingBox=r;let o=new En;r.getCenter(o.center),o.radius=r.min.distanceTo(r.max)/2,i.boundingSphere=o}function hg(i,e,t){let n=e.attributes,r=[];function s(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=Wd[o]||o.toLowerCase();a in i.attributes||r.push(s(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});r.push(o)}return it.workingColorSpace!==ln&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${it.workingColorSpace}" not supported.`),vr(i,e),lw(i,e,t),Promise.all(r).then(function(){return e.targets!==void 0?rw(i,e.targets,t):i})}function fg(i){let e=new Map,t=new Map,n=i.clone();return dg(i,n,function(r,s){e.set(s,r),t.set(r,s)}),n.traverse(function(r){if(!r.isSkinnedMesh)return;let s=r,o=e.get(r),a=o.skeleton.bones;s.skeleton=o.skeleton.clone(),s.bindMatrix.copy(o.bindMatrix),s.skeleton.bones=a.map(function(c){return t.get(c)}),s.bind(s.skeleton,s.bindMatrix)}),n}function dg(i,e,t){t(i,e);for(let n=0;n<i.children.length;n++)dg(i.children[n],e.children[n],t)}var Kl={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var jn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},hw=new Fi(-1,1,1,-1,0,1),Yd=class extends ut{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},uw=new Yd,Zr=class{constructor(e){this._mesh=new rt(uw,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,hw)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Jl=class extends jn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof $e?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=qr.clone(e.uniforms),this.material=new $e({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Zr(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ya=class extends jn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),s.buffers.stencil.setFunc(r.ALWAYS,o,4294967295),s.buffers.stencil.setClear(a),s.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(r.EQUAL,1,4294967295),s.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),s.buffers.stencil.setLocked(!0)}},Ql=class extends jn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var eh=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ie);this._width=n.width,this._height=n.height,t=new tn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Cn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Jl(Kl),this.copyPass.material.blending=Li,this.clock=new Vl}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let r=0,s=this.passes.length;r<s;r++){let o=this.passes[r];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(r),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Ya!==void 0&&(o instanceof Ya?n=!0:o instanceof Ql&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ie);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var th=class extends jn{constructor(e,t,n=null,r=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new Ue}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=r}};var pg={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ue(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Po=class i extends jn{constructor(e,t,n,r){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=r,this.resolution=e!==void 0?new ie(e.x,e.y):new ie(256,256),this.clearColor=new Ue(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new tn(s,o,{type:Cn}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let u=0;u<this.nMips;u++){let f=new tn(s,o,{type:Cn});f.texture.name="UnrealBloomPass.h"+u,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let d=new tn(s,o,{type:Cn});d.texture.name="UnrealBloomPass.v"+u,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),s=Math.round(s/2),o=Math.round(o/2)}let a=pg;this.highPassUniforms=qr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new $e({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let u=0;u<this.nMips;u++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[u])),this.separableBlurMaterials[u].uniforms.invSize.value=new ie(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let h=Kl;this.copyUniforms=qr.clone(h.uniforms),this.blendMaterial=new $e({uniforms:this.copyUniforms,vertexShader:h.vertexShader,fragmentShader:h.fragmentShader,blending:Si,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new Ue,this.oldClearAlpha=1,this.basic=new dn,this.fsQuad=new Zr(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(n,r),this.renderTargetsVertical[s].setSize(n,r),this.separableBlurMaterials[s].uniforms.invSize.value=new ie(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(e,t,n,r,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new $e({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new ie(.5,.5)},direction:{value:new ie(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new $e({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Po.BlurDirectionX=new ie(1,0);Po.BlurDirectionY=new ie(0,1);var mg={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var nh=class extends jn{constructor(){super();let e=mg;this.uniforms=qr.clone(e.uniforms),this.material=new Ul({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Zr(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},it.getTransfer(this._outputColorSpace)===yt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===$f?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Kf?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jf?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Qf?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===ed?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===td&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Ep={};fm(Ep,{Hs:()=>Yo,LAV:()=>oc,LU:()=>rc,M:()=>Mn,NIEBLA:()=>iv,TONO:()=>vp,US:()=>xp,alto:()=>Nw,camino:()=>sc,carga:()=>Sp,datos:()=>_h,libre:()=>Uw,nor:()=>_p,piedraViva:()=>Tp,ponU:()=>Ap,proyecta:()=>wp,rej:()=>yp,roca:()=>Mp,sombra:()=>bp});var wi=Math.PI,Qg=Math.hypot,rc=new I(-.62,.5,.6).normalize(),Mn={},vp="vec3 tono(vec3 c){c*=.92;c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(.4545));}",iv="uniform float fog;vec3 nieb(vec3 c,float d,float z){float f=1.-exp(-max(0.,d-5.)*fog*(1.+.8*exp(-max(z+1.,0.)*.30)));return mix(c,nie,min(.95,f));}",Mr=`precision highp sampler2DArray;uniform sampler2DArray tx;uniform sampler2D so;uniform mat4 sm;uniform vec4 lp[4];uniform vec3 lc[4],nie,lu;uniform float t,cue;${vp}${iv}
float somb(vec3 p){vec3 q=(sm*vec4(p,1.)).xyz;if(q.x<.02||q.y<.02||q.x>.98||q.y>.98||q.z>1.)return 1.;float s=0.;float z=q.z-.0022;vec2 e=vec2(1./1024.);
 s+=step(z,texture2D(so,q.xy+e*vec2(-.6,-1.2)).r)+step(z,texture2D(so,q.xy+e*vec2(1.2,-.6)).r)+step(z,texture2D(so,q.xy+e*vec2(.6,1.2)).r)+step(z,texture2D(so,q.xy+e*vec2(-1.2,.6)).r)+step(z,texture2D(so,q.xy).r);
 float b=smoothstep(.5,.40,max(abs(q.x-.5),abs(q.y-.5)));return mix(1.,s*.2,b);}
vec3 bump(vec3 N,vec3 p,float h,float k){vec3 a=dFdx(p),b=dFdy(p);vec3 r1=cross(b,N),r2=cross(N,a);float d=dot(a,r1);vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2);return normalize(abs(d)*N-g*k);}
vec3 vivas(vec3 p,vec3 N){vec3 L=vec3(0.);for(int i=0;i<4;i++){vec3 d=lp[i].xyz-p;float r=length(d);float k=max(0.,1.-r/lp[i].w);L+=lc[i]*k*k*(.25+.75*max(0.,dot(N,d/max(r,.01))));}return L;}
// la luz horneada se modula con el relieve de la textura
vec3 luzde(vec3 L,vec3 N,vec3 B,vec3 p,float h){vec3 D=normalize(mix(lu,vec3(.15,-.45,.8),cue));float m=clamp(1.+1.25*(dot(B,D)-dot(N,D)),.25,2.);float s=mix(1.,somb(p),mix(.62,.5,cue));return L*m*(.62+.55*h)*s*(1.+.04*sin(t*9.+p.x)*sin(t*5.3+p.y))+vivas(p,B);}
vec3 brillo(vec3 L,vec3 B,vec3 p,float g){vec3 V=normalize(cameraPosition-p);vec3 H=normalize(V+normalize(mix(lu,vec3(0.,0.,1.),cue)));float s=pow(max(0.,dot(B,H)),38.);float f=pow(1.-max(0.,dot(B,V)),4.);return (L*s*1.1+(L*.30+nie*.25)*f)*g;}
`,rv=(i,e,t,n)=>new hr(new Or(new Int16Array(i,e,t*4),4),n,0,!0),xp={lu:{value:rc},cue:{value:0},fog:{value:.0085},so:{value:null},sm:{value:new Ie},tx:{value:null},lm:{value:null},hs:{value:null},de:{value:null},yo:{value:new I},ho:{value:null}},Lt,Vn,Ot,bt,gp,nc,sv,ov,av,Ge,ev,yp=()=>Ge,_h=()=>bt,Uw=(i,e)=>{let t=(i-Ge[0])/Ge[2]|0,n=(e-Ge[1])/Ge[2]|0;if(i<Ge[0]||e<Ge[1]||t>=Ge[3]||n>=Ge[4])return!1;let r=n*Ge[3]+t;return!!(sv[r>>3]&128>>(r&7))},Nw=(i,e)=>{let t=(i-Ge[0])/Ge[2]|0,n=(e-Ge[1])/Ge[2]|0;return i<Ge[0]||e<Ge[1]||t>=Ge[3]||n>=Ge[4]?0:ov[n*Ge[3]+t]/20},yh=(i,e,t)=>{let n=(e-Ge[0])/Ge[2]-.5,r=(t-Ge[1])/Ge[2]-.5;n=Math.max(0,Math.min(Ge[3]-1.001,n)),r=Math.max(0,Math.min(Ge[4]-1.001,r));let s=n|0,o=r|0,a=n-s,c=r-o,l=o*Ge[3]+s;return(i[l]*(1-a)+i[l+1]*a)*(1-c)+(i[l+Ge[3]]*(1-a)+i[l+Ge[3]+1]*a)*c},Yo=(i,e)=>yh(gp,i,e),_p=(i,e,t)=>t.set(Yo(i-.45,e)-Yo(i+.45,e),Yo(i,e-.45)-Yo(i,e+.45),.9).normalize();function Mp(i,e,t){let n=bt.sg;if(e<n[1]+.01)return-9;let r=i-n[0],s=e-n[1],o=t-n[2];if(r<0||s<0||o<0||r>=n[3]-1||s>=n[4]-1||o>=n[5]-1)return e>104?9:-9;let a=r|0,c=s|0,l=o|0;r-=a,s-=c,o-=l;let h=(f,d,m)=>av[((a+f)*n[4]+(c+d))*n[5]+l+m],u=(f,d)=>h(f,d,0)*(1-o)+h(f,d,1)*o;return((u(0,0)*(1-s)+u(0,1)*s)*(1-r)+(u(1,0)*(1-s)+u(1,1)*s)*r)/24}var mh=async(i,e)=>createImageBitmap(await(await fetch(i)).blob(),{premultiplyAlpha:"none",colorSpaceConversion:"none",...e});async function Sp(i,e,t,n,r,s){Vn=i,Lt=e;let o=(async()=>{let A=await fetch("valle.bin"+t);if(!A.ok)throw Error("valle");let C=+A.headers.get("content-length")||84e5,S=A.body.getReader(),M=[],L=0;for(;;){let{done:k,value:B}=await S.read();if(k)break;M.push(B),L+=B.length,n(Math.min(1,L/C))}let z=await new Blob(M).arrayBuffer();return new Uint8Array(z)[0]===31&&new Uint8Array(z)[1]===139&&(z=typeof DecompressionStream=="function"?await new Response(new Blob([z]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer():(await Promise.resolve().then(()=>(Jg(),Kg))).gunzipSync(new Uint8Array(z)).slice().buffer),z})(),[a,c,l,h,u]=await Promise.all([o,mh("tex_c.webp"+t),mh("tex_h.webp"+t),mh("luz.webp"+t),mh("hojas.webp"+t)]),f=new Uint32Array(a,0,1)[0];bt=JSON.parse(new TextDecoder().decode(new Uint8Array(a,4,f))),Ot=4+f,Ge=bt.g;let d=Ge[3]*Ge[4],m=new Uint16Array(a,Ot+bt.H,d),v=new Uint16Array(a,Ot+bt.HS,d);gp=new Float32Array(d),nc=new Float32Array(d);for(let A=0;A<d;A++)gp[A]=fd.fromHalfFloat(m[A]),nc[A]=fd.fromHalfFloat(v[A]);sv=new Uint8Array(a,Ot+bt.L,Math.ceil(d/8)),ov=new Uint8Array(a,Ot+bt.A,d),av=new Int8Array(a,Ot+bt.S,bt.sg[3]*bt.sg[4]*bt.sg[5]),ev=new Uint8Array(a,Ot+bt.P,d);let g=A=>{let C=document.createElement("canvas");C.width=A.width,C.height=A.height;let S=C.getContext("2d",{willReadFrequently:!0});return S.drawImage(A,0,0),S.getImageData(0,0,A.width,A.height).data},p=g(c),_=g(l);for(let A=3;A<p.length;A+=4)p[A]=_[A-3];let y=new mo(new Uint8Array(p.buffer),512,512,8);y.format=zn,y.wrapS=y.wrapT=or,y.minFilter=qn,y.magFilter=Qt,y.generateMipmaps=!0,y.anisotropy=s?4:8,y.needsUpdate=!0,Lt.tx.value=y;let x=(A,C)=>{let S=new en(A);return S.flipY=!1,S.premultiplyAlpha=!1,S.colorSpace=On,S.generateMipmaps=!!C,S.minFilter=C?qn:Qt,S.needsUpdate=!0,S};Lt.lm.value=x(h),Lt.ho.value=x(u,1),Lt.ho.value.anisotropy=4;let P=new ur(v,Ge[3],Ge[4],Ro,Cn);P.minFilter=P.magFilter=Qt,P.needsUpdate=!0,Lt.hs.value=P;let E=new ur(ev,Ge[3],Ge[4],Ro);E.minFilter=E.magFilter=Qt,E.unpackAlignment=1,E.needsUpdate=!0,Lt.de.value=E,Fw(a),Ow(a),kw(s),Vw(s),Hw(),Gw(),Ww(),Xw(),qw(a),Zw(r)}var sn="varying vec3 vp;varying float vd;";function Fw(i){let e=new $e({uniforms:Lt,side:Dt,vertexShader:sn+"attribute vec4 lu_,al;attribute vec2 u2;attribute vec4 pw;varying vec3 vl,va;varying vec2 vu;varying float vk;void main(){vl=lu_.rgb*lu_.rgb*6.;va=al.rgb*al.rgb;vk=floor(pw.w*32767.+.5);vu=u2*(32767./500.);vec4 w=modelMatrix*vec4(pw.xyz*(32767./500.),1.);vp=w.xyz;vec4 q=viewMatrix*w;vd=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:sn+`varying vec3 vl,va;varying vec2 vu;varying float vk;${Mr}
void main(){vec3 N=normalize(cross(dFdx(vp),dFdy(vp)));float k=floor(vk+.5);if(k>9.5){float T=t*1.4;vec2 q=vp.xy*5.;float a=sin(q.x+T+1.3*sin(q.y*.7-T*.6))*.5+sin(q.y*1.7-T*1.3+sin(q.x*1.2+T))*.5;vec3 B=normalize(N+vec3(dFdx(a),dFdy(a),0.)*.0+vec3(cos(q.x+T+1.3*sin(q.y*.7-T*.6)),cos(q.y*1.7-T*1.3),0.)*.07*step(.5,abs(N.z)));vec3 V=normalize(cameraPosition-vp);float f=.05+.95*pow(1.-abs(dot(B,V)),4.);vec3 c=vec3(.02,.075,.10)*(.4+vl*1.1)+vec3(.10,.16,.29)*f+vl*pow(max(0.,dot(B,normalize(V+vec3(-.3,.4,.9)))),60.)*1.2+vivas(vp,B)*.12;gl_FragColor=vec4(tono(nieb(c,vd,vp.z)),1.);return;}if(k>8.5){vec3 V=normalize(cameraPosition-vp);float f=1.-abs(dot(N,V));vec4 x=texture(tx,vec3(vu*.9+V.xy*.12,4.));vec3 c=va*(.42+1.5*f*f+1.1*pow(x.a,3.))+vec3(.9)*pow(max(0.,dot(N,normalize(V+vec3(.2,-.3,.8)))),24.)*.6;c*=.93+.07*sin(t*1.6+vp.x);gl_FragColor=vec4(tono(nieb(c,vd,vp.z)),1.);return;}if(k>7.5){vec3 c=va*vec3(2.4,1.25,.48)*(.92+.08*sin(t*7.+vp.x*3.));gl_FragColor=vec4(tono(nieb(c,vd,vp.z)),1.);return;}
 vec2 u=k<5.5?vu*vec2(.62,1.25):k<6.5?vu*.42:vu*.62;vec4 x=texture(tx,vec3(u,k));vec3 B=bump(N,vp,x.a,k<5.5?.022:k<6.5?.020:.018);vec3 a=va*x.rgb*(k<5.5?1.95:1.7);vec3 L=luzde(vl,N,B,vp,x.a);vec3 c=a*L*1.45+brillo(L,B,vp,.10);gl_FragColor=vec4(tono(nieb(c,vd,vp.z)),1.);}`});for(let[t,n,r,s,o,a,c,l]of bt.t){let h=new ut,u=rv(i,Ot+s,t,4);h.setAttribute("pw",u),h.setAttribute("position",new hr(u.data,3,0,!0)),h.setAttribute("u2",new ot(new Int16Array(i,Ot+o,t*2),2,!0)),h.setAttribute("lu_",new ot(new Uint8Array(i,Ot+a,t*4),4,!0)),h.setAttribute("al",new ot(new Uint8Array(i,Ot+c,t*4),4,!0)),h.setIndex(new ot(new Uint16Array(i,Ot+l,n),1)),cv(h,i,Ot+s,t),lv(h,e,r)}}function cv(i,e,t,n){let r=new Int16Array(e,t,n*4),s=new Bn,o=new I;for(let a=0;a<n;a+=1)s.expandByPoint(o.set(r[a*4]/500,r[a*4+1]/500,r[a*4+2]/500));i.boundingBox=s,i.boundingSphere=s.getBoundingSphere(new En)}function lv(i,e,t){let n=new rt(i,e);return n.position.set(...t),n.updateMatrix(),n.matrixAutoUpdate=!1,Vn.add(n),n}function Ow(i){let e=sn+"attribute vec3 nn;attribute vec4 ex;varying vec4 ve;varying vec3 vn;void main(){ve=ex;vn=nn;vec4 w=modelMatrix*vec4(position*(32767./500.),1.);vp=w.xyz;vec4 q=viewMatrix*w;vd=-q.z;gl_Position=projectionMatrix*q;}";Mn.roca=new $e({uniforms:Lt,vertexShader:e,fragmentShader:sn+`varying vec4 ve;varying vec3 vn;${Mr}
void main(){vec3 N=normalize(vn);vec3 L0=ve.rgb*ve.rgb*6.;float ce=smoothstep(.35,.65,ve.a+.2*sin(vp.x*1.7+vp.z)*step(.05,ve.a));float k=ve.a>.30&&ve.a<.45?7.:ce>.5?4.:2.;float e=k<3.?.20:k<5.?.15:.55;vec3 w=pow(abs(N),vec3(5.));w/=w.x+w.y+w.z;vec3 q=vp*e;vec4 x=texture(tx,vec3(q.yz,k))*w.x+texture(tx,vec3(q.xz,k))*w.y+texture(tx,vec3(q.xy,k))*w.z;vec4 y=texture(tx,vec3(q.xz*.27+q.y*.19,k));
 float h=x.a*.8+y.a*.3;vec3 B=bump(N,vp,h,k<3.?.16:k<5.?.24:.03);vec3 a=x.rgb*(.55+.9*y.a);if(k<3.){float mu=smoothstep(.62,.92,N.z+.25*(y.a-.5));a=mix(a,vec3(.075,.105,.040)*(.5+x.a),mu*.75);}else if(k<5.){float su=smoothstep(.72,.95,N.z);a=mix(a,a*vec3(1.05,.95,.85),su);}else a*=.55;
 vec3 L=luzde(L0,N,B,vp,x.a);L=mix(L,vec3(dot(L,vec3(.3,.55,.15))),k>3.&&k<5.?.30:0.);float hu=k>3.&&k<5.?.55*smoothstep(.45,.75,y.a)+.12:.08;vec3 c=a*L*1.55+brillo(L,B,vp,hu);gl_FragColor=vec4(tono(nieb(c,vd,vp.z)),1.);}`}),Mn.suelo=new $e({uniforms:Lt,vertexShader:e,fragmentShader:sn+`varying vec4 ve;varying vec3 vn;uniform sampler2D lm;${Mr}
void main(){vec3 N=normalize(vn);vec3 L0=texture2D(lm,vec2((vp.x+52.)/104.,(vp.y+40.)/147.)).rgb;L0*=L0*6.;vec2 u=vp.xy;
 vec4 g=texture(tx,vec3(u*.42,0.)),g2=texture(tx,vec3(u.yx*.093,0.)),d=texture(tx,vec3(u*.40,1.)),p=texture(tx,vec3(u*.30,3.));vec2 rw=abs(N.xy)+.001;rw=pow(rw,vec2(3.));rw/=rw.x+rw.y;vec4 r=texture(tx,vec3(vp.yz*.2,2.))*rw.x+texture(tx,vec3(vp.xz*.2,2.))*rw.y;
 g.rgb*=(.45+1.1*g2.a)*vec3(1.05,1.,.9);d.rgb*=.55+.8*g2.a;
 float a=smoothstep(.35,.65,ve.g+(d.a-g.a)*.35),b=smoothstep(.35,.65,ve.r+(p.a-.5)*.30),c_=smoothstep(.35,.65,ve.b+(r.a-g.a)*.35);vec4 x=mix(g,d,a);x=mix(x,r,c_);x=mix(x,p,b);x.rgb=mix(x.rgb,x.rgb*vec3(.80,.78,.74),b);x.rgb=mix(x.rgb,x.rgb*vec3(.45,.46,.5),smoothstep(.0,-.9,vp.z-(-.65))*ve.a);
 vec3 B=bump(N,vp,x.a,mix(mix(.05,.045,a),.075,max(b,c_)));vec3 L=luzde(L0,N,B,vp,x.a);vec3 c=x.rgb*L*1.6+brillo(L,B,vp,b*.30*x.a+.03*a+ve.a*.35*smoothstep(-.4,-1.2,vp.z));gl_FragColor=vec4(tono(nieb(c,vd,vp.z)),1.);}`});for(let[t,n]of[[bt.r,Mn.roca],[bt.e,Mn.suelo]])for(let[r,s,o,a,c,l,h,u]of t){let f=new ut;f.setAttribute("position",rv(i,Ot+a,r,3)),f.setAttribute("nn",new hr(new Or(new Int8Array(i,Ot+c,r*4),4),3,0,!0)),f.setAttribute("ex",new ot(new Uint8Array(i,Ot+l,r*4),4,!0)),f.setIndex(new ot(u?new Uint32Array(i,Ot+h,s):new Uint16Array(i,Ot+h,s),1)),cv(f,i,Ot+a,r),lv(f,n,o)}}var tv=11,Be=()=>(tv=tv*16807%2147483647)/2147483647;function Mh(){let i=[],e=[],t=[],n=[],r=[];return{P:i,Nn:e,Uv:t,K:n,I:r,v(s,o,a,c){return i.push(...s),e.push(...o),t.push(...a),n.push(c),i.length/3-1},geo(){let s=new ut;return s.setAttribute("position",new Ke(i,3)),s.setAttribute("nn",new Ke(e,3)),s.setAttribute("uv",new Ke(t,2)),s.setAttribute("kk",new Ke(n,1)),s.setIndex(r),s}}}function xh(i,e,t,n,r,s=7){let o=new I(...e),a=new I(...t),c=a.clone().sub(o).normalize(),l=new I(Math.abs(c.z)>.9?1:0,0,Math.abs(c.z)>.9?0:1).cross(c).normalize(),h=c.clone().cross(l),u=o.distanceTo(a),f=i.P.length/3;for(let d=0;d<2;d++)for(let m=0;m<=s;m++){let v=m/s*2*wi,g=l.clone().multiplyScalar(Math.cos(v)).addScaledVector(h,Math.sin(v)),p=d?r:n,_=d?a:o;i.v([_.x+g.x*p,_.y+g.y*p,_.z+g.z*p],[g.x,g.y,g.z],[.505+.24*m/s,(d?u*.35:0)%1],0)}for(let d=0;d<s;d++)i.I.push(f+d,f+d+1,f+s+1+d,f+d+1,f+s+2+d,f+s+1+d)}function Zo(i,e,t,n,r,s,o,a,c,l,h){let u=Math.cos(t),f=Math.sin(t),d=new I(...e),m=n,v=new I(-f,u,0),g=i.P.length/3;for(let p=0;p<=c;p++){let _=p/c,y=new I(u*Math.cos(m),f*Math.cos(m),Math.sin(m)),x=new I().crossVectors(y,v),P=v.clone().multiplyScalar(Math.cos(l)).addScaledVector(x,Math.sin(l));for(let E of[-1,1]){let A=[d.x+P.x*E*s/2,d.y+P.y*E*s/2,d.z+P.z*E*s/2],C=new I(A[0]-h[0],A[1]-h[1],(A[2]-h[2])*.6+.55).normalize();i.v(A,[C.x,C.y,C.z],[o+(E>0?.248:.002),.995-.99*_],.15+.85*_)}d=d.clone().addScaledVector(y,r/c),m+=a/c}for(let p=0;p<c;p++){let _=g+p*2;i.I.push(_,_+1,_+3,_,_+3,_+2)}}function gh(i,e,t){let n=Mh(),r=6.4;xh(n,[0,0,-.3],[.05,.02,r*.95],.17,.02);for(let s=0;s<i;s++){let o=s/(i-1),a=.85+o*(r-1.35),c=2.05*Math.pow(1-o,.85)+.3,l=Math.max(3,Math.round(e*(1-o*.45)));for(let h=0;h<l;h++){let u=h/l*2*wi+s*2.4+Be()*.35;Zo(n,[0,0,a+Be()*.15],u,.3-.42*(1-o)+Be()*.12,c*(.85+Be()*.3),c*.66+.22,0,-.5+o*.75,t,(Be()-.5)*.9,[0,0,a-.6])}}for(let s=0;s<2;s++)Zo(n,[0,0,r-1.05],s*wi/2,wi/2,1.35,.62,0,0,1,0,[0,0,r-1.6]);return n.geo()}function nv(i){let e=Mh();xh(e,[0,0,-.3],[.12,.05,1.5],.26,.19,8);let t=[0,0,3.6];for(let n=0;n<6;n++){let r=n/6*2*wi+Be()*.5,s=.9+Be()*.5;xh(e,[.12,.05,1.35+n*.05],[Math.cos(r)*s,Math.sin(r)*s,2.7+Be()*.9],.13,.04,5)}xh(e,[.12,.05,1.4],[0,0,3.9],.15,.03,6);for(let n=0;n<i;n++){let r=Be()*2*wi,s=Be()*2-1,o=Math.sqrt(1-s*s),a=.35+.65*Math.cbrt(Be()),c=[Math.cos(r)*o*1.35*a,Math.sin(r)*o*1.35*a,3.45+s*.95*a];Zo(e,c,r+(Be()-.5)*1.2,s*.9+(Be()-.5)*.7,1.35,1.25,.25,-.5,1,(Be()-.5)*2.4,t)}return e.geo()}function zw(i){let e=Mh();if(i===1)for(let t=0;t<8;t++)Zo(e,[0,0,.02],t/8*2*wi+Be()*.4,.95+Be()*.3,.85+Be()*.25,.42,.75,-1.5,3,0,[0,0,-.3]);else if(i===0)for(let t=0;t<11;t++)Zo(e,[(Be()-.5)*.35,(Be()-.5)*.35,0],t/11*2*wi+Be(),.55+Be()*.8,.85+Be()*.3,.85,.25,-.4,1,(Be()-.5)*1.5,[0,0,0]);else for(let t=0;t<9;t++)Zo(e,[(Be()-.5)*.3,(Be()-.5)*.3,0],t/9*2*wi+Be(),.35+Be()*.9,.6+Be()*.25,.42,0,-.3,1,(Be()-.5)*1.5,[0,0,0]);return e.geo()}var Bw=(i,e,t)=>{let n=[0,0,0];for(let r of bt.lam){let s=(r[0]-i)**2+(r[1]-e)**2+(r[2]-t)**2+3;if(s>260)continue;let o=r[3]/(39.5*s)*.55;n[0]+=r[4]*o,n[1]+=r[5]*o,n[2]+=r[6]*o}return n.map(r=>Math.min(r,1.6))};function kw(i){Mn.hoja=new $e({uniforms:Lt,side:Dt,vertexShader:sn+"attribute vec3 nn,ca;attribute float kk;varying vec2 vu;varying vec3 vn,vc;varying float vk,vh;uniform float t;void main(){vu=uv;vk=kk;vc=ca;vec4 w=modelMatrix*instanceMatrix*vec4(position,1.);vh=position.z;float f=kk*(.035+.020*position.z);w.x+=f*sin(t*1.3+w.x*.35+position.z*.6);w.y+=f*.7*cos(t*1.05+w.y*.4+position.x);vn=normalize(mat3(instanceMatrix)*nn);vp=w.xyz;vec4 q=viewMatrix*w;vd=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:sn+`varying vec2 vu;varying vec3 vn,vc;varying float vk,vh;uniform sampler2D ho;${Mr}
void main(){vec4 x=texture2D(ho,vu);if(vk>.01&&x.a<.36)discard;vec3 N=normalize(vn);float w=dot(N,lu);vec3 V=normalize(cameraPosition-vp);float dn=.30+.70*smoothstep(.0,.85,vk);if(vk<.01)dn=.55;float vi=smoothstep(.2,2.6,vh);x.rgb*=vec3(1.06,.92,.66);float mt=.8+.4*fract(sin(dot(floor(vp.xy*.12),vec2(12.9,78.2)))*437.5);vec3 L=vec3(.080,.116,.200)*(.55+.45*N.z)*dn+vec3(.62,.74,.92)*mt*(.62*max(0.,w*.75+.25)*dn*mix(.35,1.,vi)+.45*pow(max(0.,dot(-V,lu)),5.)*vk)+vc*dn*(.6+.4*N.z);L+=vivas(vp,N);vec3 c=x.rgb*L*1.75;gl_FragColor=vec4(tono(nieb(c,vd,vp.z)),1.);}`});let e=(l,h,u)=>{let f=1e9;for(let d=24;d<100;d+=4)f=Math.min(f,Qg(h-sc(d),u-d));return Math.min(f,Qg(h,u)-16)},t=i?[gh(10,5,2),gh(7,4,1),nv(46)]:[gh(12,6,2),gh(9,5,1),nv(58)],n=[[],[],[]];for(let l of bt.arb)n[l[0]===1?2:e(l,l[1],l[2])<15?0:1].push(l);let r=new pt,s=new I(0,0,1),o=new Ie;t.forEach((l,h)=>c(l,n[h],h<2?1:1.35));let a=[[],[],[]];for(let l of bt.pl)a[l[0]].push(l);a.forEach((l,h)=>c(zw(h),l,1));function c(l,h,u){if(!h.length)return;let f={};for(let d of h){let m=(d[1]+60)/26|0,v=(d[2]+60)/26|0;(f[m+"_"+v]||(f[m+"_"+v]=[])).push(d)}for(let d of Object.values(f)){let m=l.clone(),v=new zr(m,Mn.hoja,d.length),g=new Float32Array(d.length*3);d.forEach((p,_)=>{r.setFromAxisAngle(s,p[4]),o.compose(new I(p[1],p[2],p[3]),r,new I(p[5]*u,p[5]*u,p[5]*u)),v.setMatrixAt(_,o),g.set(Bw(p[1],p[2],p[3]+1.5),_*3)}),m.setAttribute("ca",new ei(g,3)),v.computeBoundingSphere(),Vn.add(v)}}}var sc=i=>{let e=(t,n,r)=>(r=Math.max(0,Math.min(1,(r-t)/(n-t))),r*r*(3-2*r));return e(22,40,i)*(1-e(86,99,i))*8*Math.sin((i-22)/12.5)};function Vw(i){let e=i?4e3:13e3,t=i?23:36,n=Mh();for(let c=0;c<6;c++){let l=c/6*2*wi+Be(),h=.05+Be()*.13,u=Math.cos(l)*h,f=Math.sin(l)*h,d=Be()*6.28,m=Math.cos(d),v=Math.sin(d),g=.013+Be()*.008,p=.2+Be()*.22,_=Be()*.16,y=[[u-v*g,f+m*g,0],[u+v*g,f-m*g,0],[u-v*g*.7+m*_*.4,f+m*g*.7+v*_*.4,p*.55],[u+v*g*.7+m*_*.4,f-m*g*.7+v*_*.4,p*.55],[u+m*_,f+v*_,p]].map((x,P)=>n.v(x,[m*.3,v*.3,1],[0,P<2?0:P<4?.55:1],Be()));n.I.push(y[0],y[1],y[3],y[0],y[3],y[2],y[2],y[3],y[4])}let r=n.geo(),s=new Ga;s.index=r.index;for(let c in r.attributes)s.setAttribute(c,r.attributes[c]);let o=new Float32Array(e*4);for(let c=0;c<e;c++)o.set([Be()*t,Be()*t,Be(),Be()],c*4);s.setAttribute("of",new ei(o,4)),s.instanceCount=e;let a=new rt(s,new $e({uniforms:Lt,side:Dt,vertexShader:sn+`attribute vec4 of;attribute float kk;uniform vec3 yo;uniform float t;uniform sampler2D hs,de;varying vec3 vc;varying vec2 vw;
void main(){vec2 c=yo.xy;vec2 b=mod(of.xy-c+${(t/2).toFixed(1)},${t.toFixed(1)})-${(t/2).toFixed(1)}+c;vec2 g=vec2((b.x-(${Ge[0].toFixed(2)}))/${(Ge[2]*Ge[3]).toFixed(2)},(b.y-(${Ge[1].toFixed(2)}))/${(Ge[2]*Ge[4]).toFixed(2)});float d=texture2D(de,g).r;float r=length(b-c);float s=step(of.z,d)*smoothstep(${(t/2).toFixed(1)},${(t/2*.72).toFixed(1)},r)*(.7+.75*of.w)*(.55+.45*d);if(g.x<0.||g.x>1.||g.y<0.||g.y>1.)s=0.;
 float a=of.w*6.28;vec2 q=mat2(cos(a),sin(a),-sin(a),cos(a))*position.xy;float k=uv.y;vec2 v=vec2(sin(t*1.7+b.x*.6+b.y*.3),cos(t*1.3+b.y*.5))*.07*k*k+vec2(.05,.03)*k*k*sin(t*.6+b.x*.12);vec2 h=b-c;float e=length(h);v+=h/max(e,.05)*smoothstep(.75,.15,e)*.22*k;
 vec3 w=vec3(b+(q+v)*s,texture2D(hs,g).r-.02+position.z*s*(1.-.45*smoothstep(.75,.15,e)));vp=w;vw=vec2(k,kk);vc=mix(vec3(.050,.080,.026),mix(vec3(.17,.235,.075),vec3(.25,.235,.10),kk*of.z),k);vec4 p=viewMatrix*vec4(w,1.);vd=-p.z;gl_Position=projectionMatrix*p;if(s<.02)gl_Position=vec4(2.,2.,2.,1.);}`,fragmentShader:sn+`varying vec3 vc;varying vec2 vw;uniform sampler2D lm;${Mr}
void main(){vec3 L=texture2D(lm,vec2((vp.x+52.)/104.,(vp.y+40.)/147.)).rgb;L*=L*6.;L*=mix(1.,somb(vp),.62);L+=vivas(vp,vec3(0.,0.,1.));vec3 V=normalize(cameraPosition-vp);L*=1.+.9*pow(max(0.,dot(-V,lu)),4.)*vw.x;gl_FragColor=vec4(tono(nieb(vc*L*1.85,vd,vp.z)),1.);}`}));a.frustumCulled=!1,Vn.add(a),Mn.pasto=a}var ic="float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+1.),f.x),f.y);}";function Hw(){let i=new bi(104,17,1,1),e=new rt(i,new $e({uniforms:Lt,transparent:!0,depthWrite:!1,vertexShader:sn+"void main(){vec4 w=modelMatrix*vec4(position,1.);vp=w.xyz;vec4 q=viewMatrix*w;vd=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:sn+`uniform sampler2D hs,lm;${Mr}${ic}
void main(){vec2 u=vp.xy;float T=t*.75;vec2 e=vec2(.05,0.);
#define O(q) (n2(vec2((q).x*1.1-T*1.5,(q).y*2.6+n2((q)*.9+T*.4)*1.4))*.6+n2((q)*4.2+vec2(-T*2.6,T*.5))*.3)
 float a=O(u),b=O(u+e.xy),c=O(u+e.yx);float lj=smoothstep(26.,6.,vd);vec3 N=normalize(vec3((a-b)*1.5*mix(.25,1.,lj),(a-c)*1.5*mix(.25,1.,lj),1.));vec3 V=normalize(cameraPosition-vp);float f=.04+.96*pow(1.-max(0.,dot(N,V)),5.);vec3 R=reflect(-V,N);vec3 ci=mix(vec3(.075,.125,.24),vec3(.012,.022,.06),smoothstep(.0,.6,R.z));ci+=vec3(.8,.9,1.)*(pow(max(0.,dot(R,normalize(vec3(-.45,.85,.40)))),240.)*3.+pow(max(0.,dot(R,normalize(vec3(-.45,.85,.40)))),18.)*.16);
 vec3 L=texture2D(lm,vec2((vp.x+52.)/104.,(vp.y+40.)/147.)).rgb;L*=L*6.;float pr=vp.z-texture2D(hs,vec2((vp.x-(${Ge[0].toFixed(2)}))/${(Ge[2]*Ge[3]).toFixed(2)},(vp.y-(${Ge[1].toFixed(2)}))/${(Ge[2]*Ge[4]).toFixed(2)})).r;float es=smoothstep(.34,.02,pr+.14*(n2(u*5.+vec2(-T*3.,0.))-.5))*smoothstep(.35,.7,n2(u*7.+vec2(-T*3.,T)))+.22*lj*smoothstep(.72,.82,a)*smoothstep(.2,.9,pr);vec3 k=vec3(.012,.035,.040)*L*2.+ci*f*1.15+vec3(.55,.62,.68)*L*es*.8+vivas(vp,N)*.10;gl_FragColor=vec4(tono(nieb(k,vd,vp.z)),mix(.55,.95,smoothstep(.0,.9,pr))*smoothstep(-.02,.08,pr));}`}));e.position.set(0,66,bt.agua),e.renderOrder=1,Vn.add(e)}var oc=[];function Gw(){for(let[r,s,o]of bt.lava){let a=yh(nc,r+(r>0?-1:1)*(o+1.6),s-(r>0,0))-.42,c=new _o(o*1.35,40),l=new rt(c,new $e({uniforms:Lt,vertexShader:sn+"void main(){vec4 w=modelMatrix*vec4(position,1.);vp=w.xyz;vec4 q=viewMatrix*w;vd=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:sn+`${Mr}${ic}void main(){vec2 u=vp.xy*.8;float T=t*.16;vec2 q=vec2(n2(u+T),n2(u*1.1-T+7.));float a=n2(u*1.6+q*2.2+T)*.6+n2(u*4.+q*3.-T)*.4;float c=smoothstep(.40,.66,a);vec3 k=mix(vec3(2.3,.42,.04),vec3(.045,.018,.014),c);k+=vec3(1.6,.75,.12)*smoothstep(.40,.26,a);gl_FragColor=vec4(tono(nieb(k,vd,vp.z)),1.);}`}));l.position.set(r,s,a),Vn.add(l),oc.push([r,s,o,a])}let[i,e]=bt.tiro,t=new Oi(1.3,3.1,19,28,1,!0);t.rotateX(wi/2);let n=new rt(t,new $e({uniforms:Lt,transparent:!0,depthWrite:!1,side:Dt,blending:Si,vertexShader:sn+"varying vec3 n;varying float z;void main(){z=position.z;n=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vp=w.xyz;vec4 q=viewMatrix*w;vd=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:sn+`varying vec3 n;varying float z;uniform float t;${ic}void main(){vec3 V=normalize(cameraPosition-vp);float f=pow(abs(dot(normalize(n).xy,V.xy)),2.2);float k=smoothstep(-9.5,-5.5,z)*smoothstep(9.5,3.,z);k*=.75+.35*n2(vec2(atan(n.y,n.x)*3.,z*.12-t*.05));gl_FragColor=vec4(vec3(.16,.23,.38)*f*k*.55,1.);}`}));n.position.set(i+.3,e-.6,4.4),n.lookAt(i+1.6,e+.8,17),n.renderOrder=9,Vn.add(n)}function Ww(){let i=new rt(new So(300,40,24),new $e({side:_n,depthWrite:!1,uniforms:Lt,vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*vec4(mat3(viewMatrix)*position,1.);gl_Position.z=gl_Position.w*.99999;}",fragmentShader:`varying vec3 d;uniform float t,cue;${vp}${ic}float h(vec3 p){return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453);}float fb(vec2 p){return n2(p)*.5+n2(p*2.1+3.)*.26+n2(p*4.3+9.)*.14+n2(p*8.7)*.08;}
void main(){vec3 q=normalize(d);float z=q.z;vec3 L=normalize(vec3(-.45,.85,.40));float r=acos(clamp(dot(q,L),-1.,1.));vec3 c=mix(vec3(.105,.155,.270),vec3(.010,.020,.058),smoothstep(-.02,.62,z));c+=vec3(.16,.23,.36)*exp(-r*2.6)*.75;
 vec3 g=q*95.;vec3 i=floor(g);float s=h(i);if(s>.984&&z>.02){vec3 f=fract(g)-.5;c+=vec3(.7,.8,1.)*smoothstep(.20,.0,length(f))*(.35+.65*sin(t*2.+s*999.)*sin(t*1.1+s*99.))*smoothstep(.04,.3,z)*1.2;}
 float cr=.72+.5*n2(q.xz*70.)*n2(q.xz*31.+4.);c+=vec3(.80,.89,1.)*smoothstep(.060,.0565,r)*cr*1.5;
 vec2 w=q.xy/(z+.16);float nu=smoothstep(.47,.80,fb(w*1.15+vec2(t*.006,0.)));float bo=smoothstep(.47,.60,fb(w*1.15+vec2(t*.006,0.)))-nu*.8;c=mix(c,vec3(.055,.080,.140)+vec3(.35,.45,.60)*exp(-r*3.2)*(1.-nu*.6),nu*.72*smoothstep(.0,.16,z));c+=vec3(.30,.38,.50)*bo*exp(-r*3.)*.6*smoothstep(.0,.2,z);
 float a=atan(q.y,q.x);for(int k=0;k<3;k++){float K=float(k);float am=k==0?.20:k==1?.13:.08;float fr=k==0?2.6:k==1?4.5:8.;float al=am*(.35+1.15*(n2(vec2(a*fr+K*19.,K))*.62+.26*n2(vec2(a*fr*2.7,K+4.))+.12*n2(vec2(a*fr*7.3,K)))+.10*n2(vec2(a*fr*17.,K)));float ni=smoothstep(.55,.95,z/al+.25*n2(vec2(a*60.,z*40.)));vec3 mo=k==0?mix(vec3(.060,.090,.165),vec3(.125,.175,.28),ni*.7):k==1?vec3(.042,.066,.122):vec3(.026,.044,.082);c=mix(c,mo,smoothstep(al+.003,al-.003,z));}
 c=mix(c,vec3(.085,.125,.215),smoothstep(.10,-.05,z)*.6);gl_FragColor=vec4(tono(c),1.);}`}));i.frustumCulled=!1,i.renderOrder=-10,Vn.add(i),Mn.cielo=i}function Xw(){let i=bt.lla,e=new Ga,t=new bi(1,1);e.index=t.index,e.setAttribute("position",t.attributes.position),e.setAttribute("uv",t.attributes.uv);let n=new Float32Array(i.length*4),r=new Float32Array(i.length*2);i.forEach((l,h)=>{n.set([l[0],l[1],l[2],h*3.7],h*4),r.set([l[3],l[4]],h*2)}),e.setAttribute("o",new ei(n,4)),e.setAttribute("s",new ei(r,2));let s=new rt(e,new $e({transparent:!0,depthWrite:!1,side:Dt,blending:Wr,blendSrc:Xr,blendDst:Ni,uniforms:Lt,vertexShader:"attribute vec4 o;attribute vec2 s;varying vec2 u;varying float f;void main(){u=uv;f=o.w;vec3 r=normalize(vec3(viewMatrix[0][0],viewMatrix[1][0],0.));vec3 p=o.xyz+r*position.x*s.x*1.35+vec3(0,0,1)*(position.y+.5)*s.y*1.0;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}",fragmentShader:`varying vec2 u;varying float f;uniform float t;${ic}void main(){vec2 p=vec2(u.x*2.-1.,u.y);float T=t*1.9+f;float w=n2(vec2(p.x*2.2+f,p.y*2.6-T*1.5))*.55+n2(vec2(p.x*5.+f,p.y*6.-T*2.6))*.32+n2(vec2(p.x*11.,p.y*13.-T*4.))*.13;p.x+=(w-.5)*p.y*1.1;float d=1.-abs(p.x)/(.62*pow(max(0.,1.-p.y),.62)+.001)*.92;d+=(w-.5)*1.45*(.3+p.y);d*=smoothstep(0.,.08,p.y)*smoothstep(1.,.55,p.y);float a=smoothstep(.02,.45,d);vec3 c=mix(vec3(1.,.16,.02),vec3(1.,.55,.10),smoothstep(.15,.7,d));c=mix(c,vec3(1.,.88,.5),smoothstep(.7,1.2,d));gl_FragColor=vec4(c*a*.95,a*.5);}`}));s.frustumCulled=!1,s.renderOrder=6,Vn.add(s);let o=[];for(let l of i)o.push([l[0],l[1],l[2]+l[4]*.5,l[4]*3,1,.42,.13,.34]);for(let l of bt.res)o.push([l[0],l[1],l[2],l[3]*1.2,l[4],l[5],l[6],.5]);for(let[l,h,u,f]of oc)o.push([l,h,f+.5,u*3.2,1,.3,.06,.24]);let a=[];for(let l=0;l<30;l++){let h=26+Be()*72,u=sc(h)+(Be()-.5)*26;a.push([u,h,yh(nc,u,h)+.9+Be(),9+Be()*7,.42,.55,.85,.055])}for(let l=0;l<14;l++)a.push([(Be()-.5)*46,66+(Be()-.5)*5,-.7,8+Be()*5,.5,.62,.9,.085]);for(let l=0;l<14;l++){let h=106+Be()*74;a.push([(Be()-.5)*18,h,yh(nc,0,h)+1.4+Be()*1.5,8+Be()*5,h>150?.9:.35,h>150?.45:.5,h>150?.28:.85,.045])}let c=(l,h)=>{let u=new ut,f=new Float32Array(l.length*3),d=new Float32Array(l.length*4),m=new Float32Array(l.length);l.forEach((g,p)=>{f.set(g.slice(0,3),p*3),d.set([g[4],g[5],g[6],g[7]],p*4),m[p]=g[3]}),u.setAttribute("position",new ot(f,3)),u.setAttribute("co",new ot(d,4)),u.setAttribute("w",new ot(m,1));let v=new Br(u,new $e({transparent:!0,depthWrite:!1,blending:Si,uniforms:Lt,vertexShader:`attribute vec4 co;attribute float w;uniform float esc,t;varying vec4 c;void main(){c=co;vec3 q=position;${h?"q.x+=1.6*sin(t*.11+position.y);q.y+=1.2*cos(t*.09+position.x);":""}vec4 p=modelViewMatrix*vec4(q,1.);${h?"c.a*=smoothstep(3.,9.,-p.z)*smoothstep(75.,30.,-p.z);":"c.a*=(.88+.12*sin(t*11.+position.x*3.)*sin(t*7.+position.y))*smoothstep(80.,20.,-p.z);"}p.xyz*=1.-.35/max(1.,-p.z);gl_Position=projectionMatrix*p;gl_PointSize=min(${h?900:700}.,w*esc/max(.4,-p.z));}`,fragmentShader:`varying vec4 c;void main(){float r=length(gl_PointCoord*2.-1.);if(r>1.)discard;gl_FragColor=vec4(c.rgb*c.a*pow(1.-r,${h?"1.6":"2.6"}),1.);}`}));v.frustumCulled=!1,v.renderOrder=7,Vn.add(v)};c(o,0),c(a,1)}function qw(i){let[e,t,n]=bt.cof,r=new ut,s=new Float32Array(i.slice(Ot+t,Ot+t+e*12)),o=new Float32Array(i.slice(Ot+n,Ot+n+e*12)),a=d=>{let m=[],v=[];for(let p=0;p<e;p+=3)if((s[p*3+2]+s[p*3+5]+s[p*3+8])/3>.33===d)for(let y=0;y<9;y++)m.push(s[p*3+y]),v.push(o[p*3+y]);let g=new ut;return g.setAttribute("position",new Ke(m,3)),g.setAttribute("cc",new Ke(v,3)),g},c=new $e({uniforms:Lt,side:Dt,vertexShader:sn+"attribute vec3 cc;varying vec3 vc,vo;void main(){vc=cc;vo=position;vec4 w=modelMatrix*vec4(position,1.);vp=w.xyz;vec4 q=viewMatrix*w;vd=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:sn+`varying vec3 vc,vo;${Mr}void main(){vec3 N=normalize(cross(dFdx(vp),dFdy(vp)));vec4 x=texture(tx,vec3(vo.x*.9,(vo.y+vo.z)*2.2,5.));vec3 B=bump(N,vp,x.a,.02);vec3 L=vec3(.20,.32,.48)*(.6+.4*N.z)+vec3(.4,.55,.8)*max(0.,dot(B,lu))+vivas(vp,B);gl_FragColor=vec4(tono(nieb(vc*x.rgb*2.4*L*1.6+brillo(L,B,vp,.25),vd,vp.z)),1.);}`}),l=new yn,h=new rt(a(!1),c),u=new yn,f=new rt(a(!0),c);u.position.set(0,.28,.33),f.position.set(0,-.28,-.33),u.add(f),l.add(h,u),l.scale.setScalar(1.9),l.position.set(bt.cofre[0],bt.cofre[1],Yo(bt.cofre[0],bt.cofre[1])+.22),l.rotation.z=1.2,Vn.add(l),Mn.cofre=l,Mn.tapa=u}var tc,ki,hv,Yw=new Ie().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);function Zw(){tc=new tn(1024,1024,{depthTexture:new xo(1024,1024,cr)}),tc.depthTexture.minFilter=tc.depthTexture.magFilter=Zt,ki=new Fi(-10,10,10,-10,1,60),ki.up.set(0,1,0),ki.layers.set(1),hv=new dn({colorWrite:!1,side:Dt}),Lt.so.value=tc.depthTexture}var jw=new I,vh=new I;function bp(i,e,t,n){let r=Lt.cue.value;vh.copy(rc).lerp(jw.set(.12,-.32,.94),r).normalize();let s=20/1024;e=Math.round(e/s)*s,t=Math.round(t/s)*s,ki.position.set(e+vh.x*30,t+vh.y*30,n+vh.z*30),ki.lookAt(e,t,n),ki.updateMatrixWorld(),ki.updateProjectionMatrix(),Lt.sm.value.copy(Yw).multiply(ki.projectionMatrix).multiply(ki.matrixWorldInverse);let o=Lt.so.value;Lt.so.value=null,Vn.overrideMaterial=hv,i.setRenderTarget(tc),i.clear(),i.render(Vn,ki),i.setRenderTarget(null),Vn.overrideMaterial=null,Lt.so.value=o}var wp=i=>i.traverse(e=>e.layers.enable(1)),Tp=()=>new $e({uniforms:$w(),vertexShader:sn+"varying vec3 vn,vo;void main(){vo=position;vn=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vp=w.xyz;vec4 q=viewMatrix*w;vd=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:sn+`varying vec3 vn,vo;${Mr}void main(){vec3 N=normalize(vn);vec3 w=pow(abs(N),vec3(4.));w/=w.x+w.y+w.z;vec3 q=vo*.33;vec4 x=texture(tx,vec3(q.yz,2.))*w.x+texture(tx,vec3(q.xz,2.))*w.y+texture(tx,vec3(q.xy,2.))*w.z;vec3 B=bump(N,vp,x.a,.09);vec3 L=vec3(.09,.13,.22)*(.6+.4*B.z)+vec3(.45,.56,.75)*max(0.,dot(B,lu))*(1.-.7*cue)+vivas(vp,B);vec3 a=x.rgb*vec3(1.,.93,.85);float g=smoothstep(.2,.05,x.a)*smoothstep(.6,-.4,vo.z);gl_FragColor=vec4(tono(nieb(a*L*1.45+vec3(1.4,.35,.05)*g*.5,vd,vp.z)),1.);}`}),$w=()=>Object.assign({t:{value:0}},uv),uv={},Ap=i=>{uv=i};var Sh={huesoC:[226,214,184],huesoO:[168,152,120],acero:[176,188,200],aceroL:[222,232,240],hierro:[92,98,112],oro:[206,158,70],madera:[128,82,46],maderaO:[86,54,32],cuero:[104,56,36],azul:[70,96,150],brasa:[255,150,50,0],hielo:[140,225,255,0],hoja:[84,124,58],paja:[196,160,86],pajaO:[150,116,58],calabaza:[214,112,34],calabazaO:[170,80,26],tela:[74,48,78],telaO:[52,34,58],luz:[255,190,70,0],cuerda:[92,66,40],oxido:[150,104,74],oxidoO:[104,74,58],negro:[104,110,126],bronce:[120,168,140],frio:[110,235,255,0],azulO:[96,132,186],azulL:[196,222,255],noche:[54,56,72],sangre:[214,62,40],rojo:[150,40,38],oroL:[246,208,104],moral:[104,64,128],blanco:[232,240,246],volcan:[255,190,40,0],rubi:[255,70,40,0],zafiro:[70,150,255,0],violeta:[170,140,255,0],verde:[70,130,96]},fv=Object.keys(Sh),dv=new Uint8Array(256*4);fv.forEach((i,e)=>{for(let t=0;t<4;t++)dv.set([...Sh[i].slice(0,3),Sh[i][3]===void 0?255:Sh[i][3]],(t*64+e)*4)});var ac=new ur(dv,64,4);ac.magFilter=ac.minFilter=Zt;ac.colorSpace=On;ac.needsUpdate=!0;var Kw=ac,bh={},Ut=(i,e)=>{i=i.index?i.toNonIndexed():i,i.computeVertexNormals();let t=i.attributes.position.count,n=new Float32Array(t*2),r=(fv.indexOf(bh[e]||e)+.5)/64;for(let s=0;s<t;s++)n[s*2]=r,n[s*2+1]=.5;return i.setAttribute("uv",new ot(n,2)),i},zt=(i,e,t,n)=>{let r=new Ie().compose(new I(...e||[0,0,0]),new pt().setFromEuler(new Rn(...t||[0,0,0])),new I(...n||[1,1,1]));return i.applyMatrix4(r)},ce=(i,e,t,n)=>Ut(zt(new xs(...e),t,n),i),At=(i,e,t,n,r,s,o)=>Ut(zt(new Oi(t,e,n,r),s,[(o?o[0]:0)+Math.PI/2,o?o[1]:0,o?o[2]:0]),i),Ti=(i,e,t,n,r,s)=>Ut(zt(new Oi(t,e,n,r),s,[0,0,-Math.PI/2]),i),Ze=(i,e,t,n,r=8)=>Ut(zt(new So(e,r,Math.max(5,r*.7|0)),t,0,n),i),hn=(i,e,t,n)=>{let r=new Na(e.map(s=>new ie(...s)));return Ut(zt(new Dl(r,{depth:t,bevelEnabled:!1}),[0,0,-t/2]).translate(...n||[0,0,0]),i)},_t=i=>og(i),Jw={v:0},Qw=(i,e,t)=>[hn(i,t.map(([n,r])=>[n,Math.min(r,0)]),.03),hn(e,t.map(([n,r])=>[n,Math.max(r,0)]),.03)],Rp={espada:()=>Jw.v?_t([...Qw("acero","blanco",[[.12,-.062],[.84,-.05],[1,0],[.84,.05],[.12,.062]]),ce("oro",[.06,.32,.075],[.1,0,0]),Ze("oro",.042,[.1,.16,0]),Ze("oro",.042,[.1,-.16,0]),ce("cuero",[.22,.05,.05],[-.02,0,0]),Ze("oro",.052,[-.15,0,0])]):_t([hn("acero",[[.12,-.055],[.86,-.045],[1,0],[.86,.045],[.12,.055]],.03),hn("aceroL",[[.12,-.016],[.84,-.012],[.84,.012],[.12,.016]],.042),ce("oro",[.055,.3,.07],[.1,0,0]),ce("cuero",[.22,.045,.045],[-.02,0,0]),Ze("oro",.045,[-.15,0,0])]),escudo:()=>_t([hn("hierro",[[0,.46],[.3,.36],[.3,-.04],[.18,-.32],[0,-.48],[-.18,-.32],[-.3,-.04],[-.3,.36]],.05),hn("azul",[[0,.39],[.24,.31],[.24,-.03],[.14,-.27],[0,-.4],[-.14,-.27],[-.24,-.03],[-.24,.31]],.075),ce("aceroL",[.05,.7,.09],[0,-.01,0]),ce("aceroL",[.46,.05,.09],[0,.12,0]),Ze("oro",.075,[0,.12,.04])]),ballesta:()=>_t([ce("madera",[.74,.075,.09],[.18,0,0]),ce("maderaO",[.2,.09,.15],[-.2,0,-.03]),ce("hierro",[.05,.09,.11],[.54,0,0]),...[1,-1].flatMap(i=>[ce("acero",[.07,.24,.05],[.5,i*.13,0],[0,0,i*.25]),ce("acero",[.06,.2,.045],[.43,i*.32,0],[0,0,i*.55]),ce("cuerda",[.012,.42,.012],[.24,i*.19,.03],[0,0,i*-.42])]),ce("aceroL",[.4,.03,.03],[.4,0,.06])]),baston:()=>_t([Ti("madera",.032,.038,1.75,6,[.22,0,0]),...[0,1,2,3].map(i=>{let e=i*Math.PI/2;return ce("oro",[.22,.03,.03],[1.17,Math.cos(e)*.085,Math.sin(e)*.085],[0,-Math.sin(e)*.35,Math.cos(e)*.35])}),Ti("oro",.05,.06,.06,8,[1.05,0,0]),Ze("brasa",.085,[1.2,0,0]),ce("cuero",[.22,.07,.07],[0,0,0])]),rama:()=>_t([Ti("maderaO",.032,.042,1.75,6,[.22,0,0]),ce("maderaO",[.26,.045,.045],[1.16,.09,0],[0,0,.6]),ce("maderaO",[.24,.045,.045],[1.15,-.09,0],[0,0,-.6]),ce("maderaO",[.16,.035,.035],[1.33,.12,0],[0,0,-.7]),ce("maderaO",[.16,.035,.035],[1.31,-.12,0],[0,0,.7]),Ut(zt(new Mo(.09),[1.25,0,0],0,[1.6,1,1]),"hielo"),...[[.95,.06],[1.02,-.07],[1.2,.18],[1.18,-.19]].map(([i,e],t)=>ce("hoja",[.13,.07,.02],[i,e,.03],[.3,.2,t])),ce("cuero",[.22,.07,.07],[0,0,0])]),farol:()=>_t([Ti("maderaO",.032,.042,1.7,6,[.18,0,0]),ce("huesoC",[.22,.05,.05],[1.1,.05,0],[0,0,.5]),ce("huesoC",[.18,.045,.045],[1.22,.17,0],[0,0,1.35]),Ze("huesoC",.085,[1,0,0],[1.15,1,.95],8),Ze("negro",.024,[1.05,.045,.05],0,5),Ze("negro",.024,[1.05,-.045,.05],0,5),ce("hierro",[.018,.018,.16],[1.21,.26,-.07]),ce("hierro",[.17,.17,.035],[1.21,.26,-.15]),Ze("frio",.085,[1.21,.26,-.255],[1,1,1.15],8),...[1,-1].flatMap(i=>[1,-1].map(e=>ce("hierro",[.02,.02,.2],[1.21+i*.07,.26+e*.07,-.255]))),ce("hierro",[.17,.17,.035],[1.21,.26,-.36]),ce("cuero",[.22,.07,.07],[0,0,0])]),garras:()=>_t([ce("cuero",[.17,.13,.15],[-.01,0,0]),Ti("cuero",.075,.085,.13,8,[-.14,0,0]),Ti("oro",.092,.092,.035,8,[-.2,0,0]),Ti("oro",.084,.084,.03,8,[-.08,0,0]),ce("acero",[.055,.165,.185],[.085,0,0]),ce("acero",[.15,.045,.17],[0,.085,0]),...[-1.5,-.5,.5,1.5].flatMap(i=>[Ze("oro",.026,[.115,.02,i*.044],0,6),Ut(zt(new Yn(.022,.17,5),[.19,.02,i*.044],[0,0,-Math.PI/2]),"aceroL")])]),ad50:()=>_t([At("maderaO",.026,.03,1.55,7,[-.03,0,.25],[.62,0,0]),At("oro",.042,.042,.07,8,[-.03,-.4,.8],[.62,0,0]),At("oro",.042,.042,.07,8,[-.03,.42,-.33],[.62,0,0]),ce("rojo",[.03,.07,.26],[-.06,-.33,.52],[.2,0,0]),Ze("paja",.085,[-.06,.2,.02],[1,1,.8],8),ce("cuero",[.04,.05,.6],[.05,0,.02],[-.62,0,0])]),ad51:()=>_t([Ut(zt(new fr(.25,.026,7,24),[-.03,0,.16],[0,Math.PI/2,0]),"oro"),Ut(zt(new fr(.11,.016,6,16),[-.03,0,.16],[0,Math.PI/2,0]),"oroL"),...[0,1,2,3].map(i=>ce("oro",[.024,.52,.03],[-.03,0,.16],[i*Math.PI/4,0,0])),...[0,1,2,3,4,5,6,7].map(i=>{let e=i*Math.PI/4;return Ze(i%2?"rubi":"luz",.036,[-.03,Math.cos(e)*.25,.16+Math.sin(e)*.25],0,6)}),Ze("luz",.055,[-.045,0,.16],0,8)]),ad40:()=>_t([Ze("huesoC",.15,[0,0,.05],[1.05,.92,.95],9),ce("huesoO",[.11,.15,.07],[.02,0,-.1]),...[1,-1].flatMap(i=>[Ze("frio",.04,[-.135,i*.055,.06],[.6,1,1],6),Ut(zt(new Yn(.035,.2,5),[.02,i*.15,.17],[Math.PI/2+i*-.6,0,0]),"huesoO")]),At("cuerda",.012,.012,.26,5,[0,.07,.26],[.25,0,0]),At("cuerda",.012,.012,.26,5,[0,-.07,.26],[-.25,0,0])]),ad41:()=>_t([0,1,2].flatMap(i=>{let e=i*2.09,t=Math.cos(e)*.17,n=Math.sin(e)*.17,r=.1+i*.11;return[Ze("frio",.05,[t,n,r],[1,1,1.2],7),Ut(zt(new Yn(.045,.17,6),[t,n,r+.1],[Math.PI/2,0,0]),"frio")]})),espadon:()=>_t([hn("oxido",[[.1,-.06],[.45,-.05],[.5,-.035],[.56,-.052],[.84,-.04],[.95,.01],[.8,.052],[.1,.06]],.03),hn("oxidoO",[[.1,-.018],[.8,-.012],[.8,.012],[.1,.018]],.042),ce("oxidoO",[.05,.28,.06],[.08,0,0]),ce("cuero",[.2,.045,.045],[-.03,0,0])]),hacha:()=>_t([Ti("maderaO",.036,.04,1.75,7,[.3,0,0]),Ti("negro",.055,.055,.3,8,[.95,0,0]),...[1,-1].flatMap(i=>[hn("negro",[[.8,i*.03],[1.1,i*.03],[1.22,i*.3],[1.12,i*.44],[.96,i*.47],[.8,i*.44],[.7,i*.3]].map(e=>e),.05),hn("bronce",[[1.22,i*.3],[1.12,i*.44],[.96,i*.47],[.8,i*.44],[.7,i*.3],[.8,i*.39],[.96,i*.42],[1.11,i*.39]],.062)]),hn("negro",[[1.1,-.05],[1.34,0],[1.1,.05]],.05),Ti("bronce",.05,.05,.07,8,[-.55,0,0]),Ze("frio",.055,[.96,0,.05])]),cayado:()=>{let i=bh;bh=Kr.baston[3];let e=Rp.baston();return bh=i,e},mandoble:()=>_t([hn("noche",[[.12,-.075],[1.02,-.065],[1.2,0],[1.02,.065],[.12,.075]],.035),hn("sangre",[[.12,-.022],[1,-.016],[1.08,0],[1,.016],[.12,.022]],.05),hn("volcan",[[.2,-.008],[.95,-.006],[.95,.006],[.2,.008]],.056),ce("negro",[.07,.4,.08],[.09,0,0]),ce("cuero",[.28,.05,.05],[-.06,0,0]),Ze("rojo",.055,[-.22,0,0])]),reinado:()=>_t([hn("noche",[[.1,-.13],[.7,-.17],[1.28,-.1],[1.52,.02],[1.24,.13],[.7,.15],[.1,.12]],.045),hn("volcan",[[.18,-.045],[.75,-.055],[1.32,0],[.75,.05],[.18,.04]],.062),...[.35,.62,.9].flatMap(i=>[1,-1].map(e=>hn("noche",[[i-.05,e*.13],[i+.11,e*.13],[i+.14,e*.25]],.04))),ce("oro",[.08,.52,.1],[.07,0,0]),ce("cuero",[.36,.06,.06],[-.1,0,0]),Ze("rubi",.07,[-.3,0,0])]),compuerta:()=>_t([...[-.84,-.56,-.28,0,.28,.56,.84].map(i=>ce("hierro",[.075,.075,1.75],[i,0,.875])),ce("negro",[1.96,.11,.13],[0,0,.32]),ce("negro",[1.96,.11,.13],[0,0,1.45]),ce("oxido",[1.96,.13,.1],[0,0,1.78]),...[-.84,-.56,-.28,0,.28,.56,.84].map(i=>Ut(zt(new Yn(.06,.18,5),[i,0,1.9],[Math.PI/2,0,0]),"hierro"))]),rueda:()=>_t([Ut(new fr(.3,.045,6,18),"rojo"),...[0,1,2,3].map(i=>ce("rojo",[.56,.05,.04],[0,0,0],[0,0,i*Math.PI/4])),Ze("oro",.075,[0,0,.02])]),huesos:()=>_t([Ze("huesoC",.135,[.3,.05,.12],[1.05,.92,.9],9),ce("huesoO",[.1,.13,.06],[.4,.05,.06]),Ze("negro",.034,[.415,.1,.14],[.6,1,1],6),Ze("negro",.034,[.415,0,.14],[.6,1,1],6),...[0,1,2,3].map(i=>Ut(zt(new fr(.13-.012*i,.02,5,9,Math.PI*1.15),[.08-i*.095,.03,.05],[Math.PI/2,Math.PI/2+.12*i,0]),i%2?"huesoO":"huesoC")),Ti("huesoC",.022,.022,.46,5,[-.06,.03,.06]),...[[-.38,.16,.35],[-.36,-.13,-.3],[.05,-.27,.9],[-.05,.31,-.7]].flatMap(([i,e,t])=>[ce("huesoC",[.3,.042,.042],[i,e,.03],[0,0,t]),Ze("huesoC",.04,[i+Math.cos(t)*.15,e+Math.sin(t)*.15,.035],[1,1,1],6),Ze("huesoC",.04,[i-Math.cos(t)*.15,e-Math.sin(t)*.15,.035],[1,1,1],6)])]),ad00:()=>_t([At("maderaO",.022,.022,1.75,6,[0,.1,.42]),Ut(zt(new Yn(.05,.16,6),[0,.1,1.37],[Math.PI/2,0,0]),"oro"),At("oro",.035,.035,.05,6,[0,.1,1.27]),ce("maderaO",[.035,.52,.035],[0,-.08,1.17]),ce("sangre",[.022,.44,.62],[-.012,-.1,.84]),ce("sangre",[.022,.15,.16],[-.012,.045,.46]),ce("sangre",[.022,.15,.16],[-.012,-.245,.46]),...[.13,-.33].map(i=>ce("oro",[.028,.03,.7],[-.013,i,.8])),ce("oro",[.028,.44,.03],[-.013,-.1,1.13]),ce("oroL",[.032,.17,.17],[-.013,-.1,.86],[Math.PI/4,0,0]),ce("rojo",[.038,.09,.09],[-.013,-.1,.86],[Math.PI/4,0,0]),ce("cuero",[.05,.34,.06],[.05,0,.02])]),ad01:()=>{let i=Rp.mandoble();return i.applyMatrix4(new Ie().makeTranslation(-.5,0,0)),i.applyMatrix4(new Ie().makeRotationX(0)),i.applyMatrix4(new Ie().makeRotationY(Math.PI/2)),i.applyMatrix4(new Ie().makeRotationX(.62)),_t([i,ce("cuero",[.05,.1,.42],[.05,0,.02],[.62,0,0]),At("oro",.05,.05,.02,8,[0,0,.02],[0,Math.PI/2,0])])},ad10:()=>_t([At("cuero",.075,.095,.52,9,[-.02,-.02,.02],[-.42,0,0]),At("oro",.102,.102,.05,9,[-.02,.085,.255],[-.42,0,0]),At("oro",.085,.085,.04,9,[-.02,-.115,-.21],[-.42,0,0]),...[[-.05,0],[.03,.03],[-.01,-.05],[.02,-.01],[-.04,.05]].flatMap(([e,t],n)=>[At("madera",.011,.011,.26,5,[-.02+e,.14+t,.38],[-.42,0,0]),ce(n%2?"blanco":"sangre",[.012,.055,.12],[-.02+e,.185+t,.48],[-.42,0,0]),ce(n%2?"blanco":"sangre",[.055,.012,.12],[-.02+e,.185+t,.48],[-.42,0,0])]),ce("cuero",[.03,.05,.62],[.09,0,.02],[.42,0,0])]),ad11:()=>_t([Ze("madera",.115,[0,0,.12],[.92,.8,1.25],9),Ze("blanco",.085,[.045,0,.1],[.75,.7,1.2],8),Ze("maderaO",.078,[.03,0,.29],[1,.92,.95],9),Ut(zt(new Yn(.028,.075,5),[.115,0,.275],[0,0,-Math.PI/2-.35]),"oro"),...[1,-1].flatMap(i=>[Ze("oroL",.018,[.085,i*.045,.31],[1,1,1],6),Ze("maderaO",.1,[-.045,i*.085,.1],[1.05,.34,1.35],8),ce("oro",[.05,.02,.05],[.03,i*.035,-.01])]),ce("maderaO",[.05,.11,.26],[-.12,0,-.03],[0,.42,0]),ce("madera",[.045,.07,.22],[-.1,0,0],[0,.42,0])]),ad20:()=>_t([ce("moral",[.05,.4,.5],[.045,0,.02]),ce("moral",[.05,.4,.5],[-.085,0,.02]),ce("blanco",[.09,.36,.46],[-.02,.012,.02]),ce("moral",[.18,.045,.5],[-.02,-.2,.02]),...[[.17,.23],[.17,-.19],[-.17,.23],[-.17,-.19]].map(([i,e])=>ce("oro",[.056,.075,.075],[-.085,i,e])),ce("oroL",[.062,.13,.13],[-.085,0,.02],[Math.PI/4,0,0]),Ze("violeta",.045,[-.118,0,.02],[.7,1,1],8),ce("oro",[.19,.03,.05],[-.02,.19,.02]),At("paja",.055,.055,.52,8,[-.02,0,.335],[0,0,0]).applyMatrix4(new Ie().makeTranslation(.02,0,-.335)).applyMatrix4(new Ie().makeRotationX(Math.PI/2)).applyMatrix4(new Ie().makeTranslation(-.02,0,.335)),...[1,-1].map(i=>ce("rojo",[.125,.05,.125],[-.02,i*.1,.335]))]),ad21:()=>_t([Ut(zt(new Mo(.105),[0,0,.12],0,[.8,.8,1.55]),"violeta"),Ut(zt(new fr(.17,.016,6,20),[0,0,.12],[.35,.25,0]),"oro"),Ut(zt(new fr(.135,.012,6,18),[0,0,.12],[1.35,.2,0]),"oroL"),...[0,1,2].map(i=>Ut(zt(new Mo(.032),[Math.cos(i*2.1)*.21,Math.sin(i*2.1)*.21,.12+(i-1)*.09],0,[.8,.8,1.5]),"frio"))]),ad30:()=>_t([At("paja",.15,.2,.4,10,[-.05,0,0]),...[-.14,-.02,.1].map((i,e)=>At("pajaO",.163+e*.017,.167+e*.017,.035,10,[-.05,0,i])),At("maderaO",.215,.215,.045,10,[-.05,0,.205]),Ze("hoja",.17,[-.05,0,.23],[1,1,.55],9),...[0,1,2,3,4,5].map(i=>{let e=i*1.05;return ce(i%2?"hoja":"verde",[.035,.1,.26],[-.05+Math.cos(e)*.11,Math.sin(e)*.12,.36],[-Math.sin(e)*.5,Math.cos(e)*.5,e])}),...[[-.13,.06,.36],[.01,-.09,.34],[-.1,-.1,.39]].flatMap(([i,e,t])=>[At("blanco",.024,.03,.11,6,[i,e,t]),Ze("sangre",.062,[i,e,t+.06],[1,1,.62],8),Ze("blanco",.014,[i-.035,e,t+.088],[1,1,.6],5)]),...[1,-1].map(i=>ce("cuero",[.05,.045,.42],[.14,i*.12,.02]))]),ad31:()=>_t([Ze("hierro",.125,[0,0,.12],[.92,.9,1.2],9),Ze("paja",.095,[.045,0,.1],[.72,.8,1.15],8),Ze("hierro",.105,[.015,0,.3],[.95,1.08,.86],9),...[1,-1].flatMap(i=>[Ze("blanco",.044,[.085,i*.047,.31],[.55,1,1],8),Ze("volcan",.028,[.108,i*.047,.31],[.5,1,1],7),Ze("noche",.013,[.124,i*.047,.31],[.5,1,1],5),Ut(zt(new Yn(.032,.1,5),[.01,i*.085,.41],[Math.PI/2+i*-.35,0,0]),"hierro"),Ze("noche",.1,[-.03,i*.1,.11],[1,.34,1.25],8),ce("oro",[.05,.02,.045],[.035,i*.04,-.02])]),Ut(zt(new Yn(.018,.05,5),[.125,0,.275],[0,0,-Math.PI/2-.7]),"oro"),ce("noche",[.045,.1,.16],[-.11,0,-.01],[0,.35,0])]),saco:()=>_t([Ze("cuero",.17,[0,0,.13],[1,1,.82],8),At("maderaO",.075,.1,.07,8,[0,0,.28]),At("cuerda",.085,.085,.03,8,[0,0,.255]),...[0,1,2].map(i=>Ut(zt(new Oi(.045,.045,.02,8),[.17+.05*Math.cos(i*2),.1*Math.sin(i*2.4),.02],[Math.PI/2,0,0]),"oro"))]),muneco:()=>_t([ce("maderaO",[.11,.11,1.62],[0,0,.91]),ce("madera",[.1,1.2,.1],[0,0,1.28]),At("paja",.23,.26,.7,10,[0,0,1.07]),At("maderaO",.268,.268,.08,10,[0,0,1.04]),At("maderaO",.268,.268,.05,10,[0,0,1.3]),At("paja",.16,.13,.28,10,[0,0,1.64]),ce("cuero",[.02,.15,.15],[.25,0,1.17],[Math.PI/4,0,0])]),espantajo:()=>_t([ce("maderaO",[.1,.1,.95],[0,0,.47]),At("hierro",.02,.085,.14,6,[0,0,.07]),At("tela",.36,.2,.62,9,[0,0,.92]),At("telaO",.375,.36,.06,9,[0,0,.62]),...[0,1,2,3,4,5].map(i=>ce("pajaO",[.05,.05,.22],[Math.cos(i*1.05)*.25,Math.sin(i*1.05)*.25,.52],[Math.sin(i*1.05)*.3,-Math.cos(i*1.05)*.3,0])),At("cuerda",.29,.285,.05,9,[0,0,.97]),ce("maderaO",[.08,1.25,.08],[0,0,1.24]),...[1,-1].flatMap(i=>[ce("tela",[.17,.4,.19],[0,i*.33,1.23],[i*-.12,0,0]),ce("paja",[.12,.15,.12],[0,i*.6,1.24]),hn("acero",[[0,-.02],[.1,.05],[.25,.06],[.42,-.03],[.27,-.02],[.12,-.03]],.03,[.02,i*.64,1.26])]),Ze("calabaza",.27,[0,0,1.62],[1,1.08,.84],10),...[0,1,2,3,4,5,6].map(i=>{let e=i*.898;return Ze("calabazaO",.1,[Math.cos(e)*.215,Math.sin(e)*.235,1.62],[.55,.55,1.85],6)}),ce("hoja",[.06,.06,.17],[-.02,0,1.89],[0,-.3,0]),...[1,-1].map(i=>Ut(zt(new Oi(.075,.075,.05,3),[.268,i*.105,1.68],[0,0,Math.PI/2+i*.15]),"luz")),...[-2,-1,0,1,2].map(i=>ce("luz",[.05,.055,.05+(i%2?.03:0)],[.27-Math.abs(i)*.018,i*.062,1.515+Math.abs(i)*.016]))])},Kr={garras:[{},{acero:"hierro",oro:"cuerda"},{acero:"azulO",aceroL:"azulL",oro:"oroL",cuero:"azul"},{acero:"noche",aceroL:"sangre",oro:"rojo",cuero:"negro"},{acero:"bronce",aceroL:"frio",oro:"hierro",cuero:"negro"},{acero:"noche",aceroL:"volcan",oro:"oroL",cuero:"rojo"}],espada:[{},{oro:"oroL",cuero:"moral",acero:"aceroL",aceroL:"blanco"},{acero:"azulO",aceroL:"azulL",oro:"oroL",cuero:"azul"},{acero:"noche",aceroL:"sangre",oro:"rojo",cuero:"negro"},{acero:"bronce",blanco:"frio",oro:"hierro",cuero:"negro"},{acero:"noche",blanco:"volcan",oro:"oroL",cuero:"rojo"}],ballesta:[{},{madera:"maderaO",acero:"oro",aceroL:"blanco"},{madera:"azul",maderaO:"noche",acero:"azulL",hierro:"azulO"},{madera:"rojo",maderaO:"noche",acero:"oroL",hierro:"oro",aceroL:"volcan"},{madera:"bronce",maderaO:"negro",acero:"blanco",hierro:"hierro",aceroL:"frio"},{madera:"noche",maderaO:"negro",acero:"volcan",hierro:"rojo",aceroL:"brasa"}],baston:[{},{madera:"maderaO",brasa:"rubi"},{madera:"moral",oro:"oroL",brasa:"rubi"},{madera:"noche",oro:"sangre",brasa:"volcan",cuero:"rojo"},{madera:"negro",oro:"bronce",brasa:"frio",cuero:"negro"},{madera:"sangre",oro:"oroL",brasa:"brasa",cuero:"noche"}],rama:[{},{maderaO:"verde",hielo:"zafiro"},{maderaO:"azulO",hoja:"azulL",hielo:"zafiro"},{maderaO:"blanco",hoja:"azulL",hielo:"violeta",cuero:"azul"},{maderaO:"hierro",hoja:"bronce",hielo:"frio",cuero:"negro"},{maderaO:"noche",hoja:"sangre",hielo:"volcan",cuero:"rojo"}],farol:[{},{maderaO:"huesoO",hierro:"huesoC"},{maderaO:"negro",frio:"zafiro",hierro:"azulO"},{maderaO:"noche",hierro:"oroL",cuero:"moral"},{maderaO:"hierro",hierro:"bronce",cuero:"negro"},{maderaO:"sangre",frio:"volcan",hierro:"noche",cuero:"rojo"}],escudo:[{azul:"madera",hierro:"maderaO",aceroL:"hierro"},{azul:"acero",oro:"oroL"},{azul:"azul",hierro:"oro",aceroL:"oroL"},{azul:"verde",hierro:"maderaO",aceroL:"madera",oro:"volcan"}]};[["azulO","azulL","zafiro","azul"],["verde","oroL","hoja","maderaO"],["rojo","volcan","brasa","sangre"],["noche","violeta","violeta","negro"],["noche","oroL","volcan","azulO"],["moral","frio","rubi","negro"],["oroL","blanco","luz","madera"],["azulO","frio","hielo","noche"],["azul","oroL","volcan","noche"],["sangre","oroL","rubi","rojo"],["noche","blanco","frio","azul"],["bronce","oroL","brasa","maderaO"],["negro","brasa","volcan","noche"]].forEach(([i,e,t,n],r)=>{let s=6+r;Kr.espada[s]={acero:i,aceroL:e,blanco:e,oro:t,cuero:n},Kr.ballesta[s]={madera:n,maderaO:"negro",acero:i,hierro:t,aceroL:e},Kr.baston[s]={madera:n,oro:i,brasa:t,cuero:n},Kr.rama[s]={maderaO:n,hoja:i,hielo:t,cuero:n},Kr.garras[s]={acero:i,aceroL:e,oro:t,cuero:n},Kr.farol[s]={maderaO:n,hierro:i,frio:t,huesoC:e,cuero:n},Kr.escudo[s]={azul:i,hierro:n,oro:t,aceroL:e}});function Jr(i,e,t,n,r,s,o,a,c=[0,0,0]){let l=i.hu[n],h=new rt(Rp[t](),e(Kw,a));h.frustumCulled=!1;let u=new I(...r).normalize(),f=new I(...s),d=f.clone().cross(u).normalize();f.copy(u).cross(d);let m=new I().setFromMatrixPosition(l.matrixWorld),v=new I().setFromMatrixColumn(l.matrixWorld,1).normalize();m.addScaledVector(v,.1*(i.D&&i.D.jefe?1.6:1)).add(new I(...c));let g=new Ie().makeBasis(u,d,f).scale(new I(o,o,o)).setPosition(m);return h.matrixAutoUpdate=!1,h.matrix.copy(l.matrixWorld).invert().multiply(g),l.add(h),h}function pv(i,e,t,n){e===5?(i.arma=Jr(i,t,"garras","RightHand",[.12,-.1,-1],[0,-1,.1],1,n,[0,0,.05]),i.gem=Jr(i,t,"garras","LeftHand",[.12,.1,-1],[0,1,.1],1,n,[0,0,.05])):e===0?(i.arma=Jr(i,t,"espada","RightHand",[1,-.12,-.22],[0,-1,.2],1.12,n),Jr(i,t,"escudo","LeftForeArm",[0,0,1],[.55,1,0],1,n,[.1,.1,0]),(i.esc=i.hu.LeftForeArm.children.at(-1)).matrix.multiply(new Ie().makeRotationZ(-Math.PI/2))):e===1?i.arma=Jr(i,t,"ballesta","RightHand",[.25,0,-1],[1,0,.25],1.05,n):i.arma=Jr(i,t,e===2?"baston":e===4?"farol":"rama","RightHand",[.1,0,1],[1,0,-.1],1,n)}var Cp=Math.PI/180,eT=["Spine1","RightArm","RightForeArm","RightHand","LeftArm","LeftForeArm"],Vt=[{g:{RightArm:[0,-38,-8],RightForeArm:[0,-30,0],LeftArm:[0,-48,10],LeftForeArm:[0,-40,-35]},d:.55,k:[[0,0],[.3,{Spine1:[0,-6,-32],RightArm:[0,-165,-25],RightForeArm:[0,-35,0],LeftArm:[0,-30,20],LeftForeArm:[0,-35,-30]}],[.5,{Spine1:[0,16,34],RightArm:[0,-48,42],RightForeArm:[0,-6,0],LeftArm:[0,10,25],LeftForeArm:[0,-30,-20]}],[.68,{Spine1:[0,14,30],RightArm:[0,-30,46],LeftForeArm:[0,-30,-20]}],[1,0]]},{g:{RightArm:[0,-50,8],RightForeArm:[0,-38,12],LeftArm:[0,-52,-14],LeftForeArm:[0,-38,-34]},d:.6,k:[[0,0],[.22,{RightArm:[0,-62,10],RightForeArm:[0,-28,8],LeftArm:[0,-62,-16],LeftForeArm:[0,-30,-34]}],[.34,{Spine1:[0,-9,0],RightArm:[0,-78,10],RightForeArm:[0,-34,8],LeftArm:[0,-74,-16],LeftForeArm:[0,-34,-34]}],[.62,{RightArm:[0,-62,10],RightForeArm:[0,-28,8],LeftArm:[0,-62,-16],LeftForeArm:[0,-30,-34]}],[1,0]]},{g:{RightArm:[0,-42,-14],RightForeArm:[0,-42,0],RightHand:[0,78,0]},d:.7,k:[[0,0],[.32,{Spine1:[0,-10,-16],RightArm:[0,-128,-22],RightForeArm:[0,-22,0],RightHand:[0,118,0],LeftArm:[0,-16,10]}],[.52,{Spine1:[0,12,16],RightArm:[0,-78,8],RightForeArm:[0,-8,0],RightHand:[0,112,0],LeftArm:[0,-70,20],LeftForeArm:[0,-20,0]}],[.72,{Spine1:[0,10,14],RightArm:[0,-74,8],RightForeArm:[0,-8,0],RightHand:[0,108,0],LeftArm:[0,-66,20]}],[1,0]]}];Vt[3]=Vt[2];Vt[4]={g:{Spine1:[0,14,0],RightArm:[0,-42,-10],RightForeArm:[0,-40,0],LeftArm:[0,-42,10],LeftForeArm:[0,-40,0]},d:.5,k:[[0,0],[.34,{Spine1:[0,-12,-12],RightArm:[0,-135,-30],RightForeArm:[0,-30,0],LeftArm:[0,-110,30],LeftForeArm:[0,-30,0]}],[.56,{Spine1:[0,30,10],RightArm:[0,-40,38],RightForeArm:[0,-10,0],LeftArm:[0,-34,-38],LeftForeArm:[0,-10,0]}],[1,0]]};Vt[5]={g:{RightArm:[0,-40,-10],RightForeArm:[0,-32,0],LeftArm:[0,-26,14],LeftForeArm:[0,-34,0]},d:.6,k:Vt[0].k};Vt[6]={g:{Spine1:[0,6,0],RightArm:[0,-34,-6],RightForeArm:[0,-26,0],LeftArm:[0,-30,8],LeftForeArm:[0,-40,-20]},d:.85,k:[[0,0],[.4,{Spine1:[0,-14,-34],RightArm:[0,-160,-26],RightForeArm:[0,-30,0],LeftArm:[0,-120,10],LeftForeArm:[0,-40,0]}],[.58,{Spine1:[0,22,34],RightArm:[0,-46,40],RightForeArm:[0,-8,0],LeftArm:[0,-20,20],LeftForeArm:[0,-20,0]}],[.75,{Spine1:[0,20,30],RightArm:[0,-32,42],LeftArm:[0,-14,16]}],[1,0]]};var br={d:1.5,k:[[0,0],[.35,{Spine1:[0,-20,0],RightArm:[0,-168,-14],RightForeArm:[0,-18,0],LeftArm:[0,-165,14],LeftForeArm:[0,-18,0]}],[.66,{Spine1:[0,-24,0],RightArm:[0,-172,-14],RightForeArm:[0,-14,0],LeftArm:[0,-168,14],LeftForeArm:[0,-14,0]}],[.74,{Spine1:[0,38,0],RightArm:[0,-52,-6],RightForeArm:[0,-4,0],LeftArm:[0,-52,6],LeftForeArm:[0,-4,0]}],[.86,{Spine1:[0,34,0],RightArm:[0,-46,-6],LeftArm:[0,-46,6]}],[1,0]]},jo=(i,e)=>({d:.85,k:[[0,0],[.3,{Spine1:[0,-10,0],RightArm:[0,-140,-22],RightForeArm:[0,-22,0],RightHand:e,...i}],[.7,{Spine1:[0,-10,0],RightArm:[0,-148,-22],RightForeArm:[0,-22,0],RightHand:e,...i}],[1,0]]}),vv=[jo({LeftArm:[0,-30,20],LeftForeArm:[0,-35,-30]},[0,0,0]),jo({},[0,0,0]),jo({},[0,135,0]),jo({},[0,135,0]),jo({},[0,135,0]),jo({LeftArm:[0,-128,24],LeftForeArm:[0,-30,0]},[0,0,0])],Ah={d:.6,k:[[0,0],[.15,{RightArm:[0,-80,-30],LeftArm:[0,-60,40]}],[.8,{RightArm:[0,-80,-30],LeftArm:[0,-60,40]}],[1,0]],vuelta:1},xv={d:.3,k:[[0,0],[.3,{Spine1:[0,-22,0],RightArm:[0,14,-14],LeftArm:[0,14,14]}],[1,0]]};Vt[0].lento={...Vt[0],d:.95};Vt[0].reves={d:.55,k:[[0,0],[.28,{Spine1:[0,6,36],RightArm:[0,-66,66],RightForeArm:[0,-46,0],LeftArm:[0,-14,24],LeftForeArm:[0,-30,-20]}],[.5,{Spine1:[0,8,-34],RightArm:[0,-78,-44],RightForeArm:[0,-4,0],LeftArm:[0,-34,30],LeftForeArm:[0,-30,-20]}],[.68,{Spine1:[0,8,-30],RightArm:[0,-70,-52],LeftForeArm:[0,-30,-20]}],[1,0]]};Vt[0].hacha={d:.95,k:[[0,0],[.26,{Spine1:[0,-22,0],RightArm:[0,-178,-8],RightForeArm:[0,-46,0],LeftArm:[0,-172,10],LeftForeArm:[0,-46,0]}],[.4,{Spine1:[0,-26,0],RightArm:[0,-184,-8],RightForeArm:[0,-52,0],LeftArm:[0,-178,10],LeftForeArm:[0,-52,0]}],[.47,{Spine1:[0,40,0],RightArm:[0,-48,8],RightForeArm:[0,-4,0],LeftArm:[0,-52,-8],LeftForeArm:[0,-8,0]}],[.72,{Spine1:[0,36,0],RightArm:[0,-40,8],LeftArm:[0,-44,-8]}],[1,0]]};Vt[2].fuerte={d:.95,k:[[0,0],[.24,{Spine1:[0,-18,-20],RightArm:[0,-150,-34],RightForeArm:[0,-34,0],RightHand:[0,120,0],LeftArm:[0,-136,38],LeftForeArm:[0,-46,0]}],[.36,{Spine1:[0,22,8],RightArm:[0,-86,10],RightForeArm:[0,-4,0],RightHand:[0,104,0],LeftArm:[0,-84,-6],LeftForeArm:[0,-4,0]}],[.7,{Spine1:[0,20,8],RightArm:[0,-84,8],RightForeArm:[0,-4,0],RightHand:[0,104,0],LeftArm:[0,-82,-4],LeftForeArm:[0,-4,0]}],[1,0]]};Ah.corta={...Ah,d:.35,vuelta:0};br.rapido={...br,d:.57};var tT=new pt,wh=new pt,mv=new pt,yv=new pt,Th=new pt,gv=new pt,$o=new pt,nT=new Rn(0,0,0,"ZYX"),$A=new I(0,0,1),_v=i=>i*i*(3-2*i),Qr=(i,e)=>i?e.setFromEuler(nT.set(i[0]*Cp,i[1]*Cp,i[2]*Cp,"ZYX")):e.identity();function iT(i,e,t,n,r){let s=i.k,o=1;for(;o<s.length-1&&e>s[o][0];)o++;let a=s[o-1],c=s[o],l=_v(Math.min(1,Math.max(0,(e-a[0])/(c[0]-a[0])))),h=u=>u[1]===0?n&&n[t]:u[1][t];return Qr(h(a),r),Qr(h(c),mv),r.slerp(mv,l)}function pn(i,e,t=1){i.an={A:e,t:0,vel:t},i.bl=i.dl?1:0}function Mv(i){if(i.hq)for(let e in i.hq)i.hu[e].quaternion.copy(i.hq[e]);i.hq=null}var cc=(i,e,t)=>{let n=i.hu[e];n&&(i.hq[e]||(i.hq[e]=n.quaternion.clone()),n.parent.updateWorldMatrix(!0,!1),n.parent.getWorldQuaternion(Th),Th.premultiply(yv),gv.copy(t).multiply(Th).premultiply(Th.invert()),n.quaternion.premultiply(gv))},Ip=(i,e)=>{e=(e%1+1)%1;for(let t=0;t<i.length;t++){let n=i[t],r=i[(t+1)%i.length],s=r[0]+(t+1===i.length?1:0),o=e<n[0]&&t===i.length-1?e+1:e;if(o>=n[0]&&o<=s){let a=(o-n[0])/(s-n[0]);return n[1]+(r[1]-n[1])*(1-Math.cos(a*Math.PI))/2}}return i[0][1]},rT=[[0,34],[.36,-34],[.5,-20],[.8,56]],sT=[[0,16],[.13,38],[.36,14],[.6,108],[.85,46]],oT=[[0,-4],[.26,6],[.45,34],[.7,20]];function Sv(i,e,t){let n=i.pose;i.gw=(i.gw||0)+((t?1:0)-(i.gw||0))*Math.min(1,e*9);let r=-1,s;i.vu=0,i.an&&(s=i.an.A,i.an.t+=e*i.an.vel,r=i.an.t/s.d,r>=1?(i.an=null,r=-1):s.vuelta&&(i.vu=_v(r)*Math.PI*2*(i.an.n||1))),i.bl>0&&(i.bl-=e/.11),i.hq={};let o=i.dl||(i.dl={});i.g.updateWorldMatrix(!0,!1),i.cu.getWorldQuaternion(yv).invert();let a=i.co||0;if(a>.01){for(let[h,u]of[["Left",0],["Right",.5]]){let f=i.fase+u,d=Ip(rT,f)*a*(i.am||1),m=Ip(sT,f)*a,v=Ip(oT,f)*a;cc(i,h+"UpLeg",Qr([0,-d,0],$o)),cc(i,h+"Leg",Qr([0,m,0],$o)),cc(i,h+"Foot",Qr([0,v*.5,0],$o))}let l=Math.sin(i.fase*2*Math.PI);cc(i,"Spine",Qr([0,12*a,-8*l*a],$o))}let c=Math.sin(i.fase*2*Math.PI)*a;for(let l of eT){if(Qr(Vt[n].g[l],$o),Sr.copy(tT),a>.01){let h={RightArm:[0,-38*c+8*a,-10*a],LeftArm:[0,38*c+8*a,10*a],RightForeArm:[0,-62*a,0],LeftForeArm:[0,-62*a,0],Spine1:[0,4*a,12*c]}[l];Qr(h,Sr)}Sr.slerp($o,i.gw*(n===0||l[0]==="R"||a<.3?1:.4)),r>=0&&(iT(s,r,l,i.gw>.4?Vt[n].g:null,wh),Sr.copy(wh)),i.bl>0&&o[l]&&(wh.copy(Sr),Sr.copy(o[l]).slerp(wh,1-i.bl)),(o[l]||(o[l]=new pt)).copy(Sr),Math.abs(Sr.w)<.99999&&cc(i,l,Sr)}}var Sr=new pt;var bv=Math.random,Ch=1400,Rh=new Float32Array(Ch*3),lc=new Float32Array(Ch*4),Pp=new Float32Array(Ch*2),Ai=[];var As,Eh,uc=[...Array(4)].map(()=>({p:new ft(0,0,0,1),c:new I})),Ko=[],Lp=()=>0;function wv(i,e,t){Lp=t,As=new ut,As.setAttribute("position",new ot(Rh,3).setUsage(ql)),As.setAttribute("co",new ot(lc,4).setUsage(ql)),As.setAttribute("da",new ot(Pp,2).setUsage(ql));let n=new $e({transparent:!0,depthWrite:!1,blending:Wr,blendSrc:Xr,blendDst:Ni,uniforms:{esc:e.esc},vertexShader:"attribute vec4 co;attribute vec2 da;varying vec4 c;varying float k;uniform float esc;void main(){c=co;k=da.y;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=min(420.,da.x*esc/max(.3,-p.z));}",fragmentShader:"varying vec4 c;varying float k;void main(){vec2 q=gl_PointCoord*2.-1.;float r=length(q);if(r>1.)discard;float a;if(k<.5)a=pow(1.-r,1.6);else if(k<1.5)a=(1.-r*r)*.55;else if(k<2.5)a=pow(1.-r,1.1)*(1.-.4*max(0.,q.y));else a=max(0.,(1.-r)*(.12/(abs(q.x)+.06)+.12/(abs(q.y)+.06))*.8);a=min(1.,a);if(k>.5&&k<1.5)gl_FragColor=vec4(c.rgb*c.a*a,c.a*a);else gl_FragColor=vec4(c.rgb*c.a*a*1.6,0.);}"});Eh=new Br(As,n),Eh.frustumCulled=!1,Eh.renderOrder=20,i.add(Eh)}function Vi(i){return Ai.length>=Ch&&Ai.shift(),i.t=0,i.v0=i.d||.6,Ai.push(i),i}function Ht(i,e){for(let t=0;t<i;t++)Vi(e(t,i))}function ci(i,e,t,n,r,s,o,a={}){let c={x:i,y:e,z:t,c:n,pot:r,rad:s,d:o,t:0,...a};return Ko.push(c),c}var Jo=[],Tv,aT=new bi(1,1);function Es(i,e,t,n,r,s=9,o=0){Tv=i;let a=new rt(aT,new $e({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,blending:Wr,blendSrc:Xr,blendDst:Ni,uniforms:{t:{value:0},c:{value:new I(...r)},s:{value:bv()*99},k:{value:o}},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 u;uniform float t,s,k;uniform vec3 c;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1))+s)*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){float r=length(u),a=atan(u.y,u.x);if(r>1.)discard;
 if(k>1.5){float q=t*1.;float w=smoothstep(.16,.0,abs(r-q))*(1.-q);gl_FragColor=vec4(c*w*1.25,0.);return;}
 float bo=.72+.22*n(vec2(a*2.5+9.,s))+.10*n(vec2(a*7.,s+3.));float ma=smoothstep(bo,bo-.28,r);
 float gr=0.;for(int i=0;i<7;i++){float b=float(i)*.898+s;float d=abs(mod(a-b-.25*sin(r*9.+s*float(i))+3.1416,6.2832)-3.1416)*r;gr=max(gr,smoothstep(.045*(1.1-r),.0,d)*step(.08,r));}
 gr*=smoothstep(.98,.5,r);float vi=1.-smoothstep(.55,1.,t);
 if(k>.5){float hi=ma*(.45+.35*n(u*9.));gl_FragColor=vec4(c*(hi*.55+gr*.8)*vi,hi*.55*vi);return;}
 float br=exp(-t*3.2);vec3 e=c*(gr*1.5+pow(max(0.,1.-r),2.)*.7)*br;gl_FragColor=vec4(e,ma*.82*vi);}`}));if(a.userData.plano=1,a.position.set(e,t,.135),a.scale.setScalar(n*2),a.renderOrder=3,i.add(a),Jo.push({m:a,t:0,d:s,gr:o===2}),Jo.length>26){let c=Jo.shift();i.remove(c.m),c.m.material.dispose()}return a}var hc=[],wr=(i,e,t)=>{let n={t:0,d:i,f:e,fin:t};return hc.push(n),n};function Av(i,e){for(let n=hc.length-1;n>=0;n--){let r=hc[n];r.t+=i;let s=Math.min(1,r.t/r.d);r.f&&r.f(s,i,r.t),s>=1&&(hc.splice(hc.indexOf(r),1),r.fin&&r.fin())}let t=0;for(let n=Ai.length-1;n>=0;n--){let r=Ai[n];r.t+=i,r.t>=r.v0&&(Ai[n]=Ai[Ai.length-1],Ai.pop())}for(let n=0;n<Ai.length;n++){let r=Ai[n],s=r.t/r.v0;if(s<0)continue;if(r.tr)r.tr(r,s,i);else{let a=r.f?Math.exp(-r.f*i):1;r.vx=(r.vx||0)*a,r.vy=(r.vy||0)*a,r.vz=((r.vz||0)-(r.g||0)*i)*a,r.x+=r.vx*i,r.y+=r.vy*i,r.z+=r.vz*i,r.g&&r.z<.12&&(r.z=.12,r.vz*=-.35,r.vx*=.6,r.vy*=.6)}Rh[t*3]=r.x,Rh[t*3+1]=r.y,Rh[t*3+2]=r.z+Lp(r.x,r.y);let o=(r.a??1)*(r.k===1?Math.min(1,s*5)*(1-s):Math.min(1,(1-s)*2.2));lc[t*4]=r.c[0],lc[t*4+1]=r.c[1],lc[t*4+2]=r.c[2],lc[t*4+3]=o,Pp[t*2]=r.w+((r.w1??r.w*.3)-r.w)*s,Pp[t*2+1]=r.k||0,t++}As.setDrawRange(0,t);for(let n of["position","co","da"]){let r=As.attributes[n];r.clearUpdateRanges(),r.addUpdateRange(0,t*r.itemSize),r.needsUpdate=!0}for(let n=Jo.length-1;n>=0;n--){let r=Jo[n];r.t+=i,r.m.material.uniforms.t.value=Math.min(1,r.t/r.d),r.t>=r.d&&(Tv.remove(r.m),r.m.material.dispose(),Jo.splice(n,1))}for(let n=Ko.length-1;n>=0;n--){let r=Ko[n];r.t+=i,r.t>=r.d&&Ko.splice(n,1)}Ko.sort((n,r)=>r.pot/(1+(r.x-e.x)**2+(r.y-e.y)**2)-n.pot/(1+(n.x-e.x)**2+(n.y-e.y)**2));for(let n=0;n<4;n++){let r=Ko[n],s=uc[n];if(!r){s.c.set(0,0,0);continue}let o=r.t/r.d,a=r.pot*(r.fijo?Math.min(1,o*8,(1-o)*6):(1-o)**1.5)*(.9+.2*bv());s.p.set(r.x,r.y,r.z+Lp(r.x,r.y),r.rad),s.c.set(r.c[0]*a,r.c[1]*a,r.c[2]*a)}}var on,Ih,Ph,fc={},Ev={},Up="pueblo",Dp=null,lT=!1,hT=["espada","fuego","hielo","rayo","giro","pega","dano","caer","jefe_fx","vara","tierra","paso","muere","nivel","senor"];function Rv(){if(on){on.resume();return}try{on=new(window.AudioContext||window.webkitAudioContext)}catch{return}Ph=on.createGain(),Ph.gain.value=.8,Ih=on.createGain(),Ih.gain.value=.3;let i=on.createDynamicsCompressor();Ph.connect(i),Ih.connect(i),i.connect(on.destination);for(let e of hT)Cv("s_"+e).then(t=>{t&&(fc[e]=t)});dc(Up)}var Cv=i=>fetch(i+".mp3?v=1").then(e=>e.arrayBuffer()).then(e=>new Promise((t,n)=>on.decodeAudioData(e,t,n))).catch(()=>null);function We(i,e=.5,t=1){if(!on||!fc[i]||lT)return;let n=on.currentTime;if(n-(Ev[i]||0)<.045)return;Ev[i]=n;let r=on.createBufferSource(),s=on.createGain();r.buffer=fc[i],r.playbackRate.value=t,s.gain.value=e,r.connect(s),s.connect(Ph),r.start()}async function dc(i){if(Up=i,!on)return;let e=fc["m_"+i]||(fc["m_"+i]=await Cv("mus_"+i));if(!e||Up!==i)return;if(Dp){let r=Dp;r.g.gain.linearRampToValueAtTime(0,on.currentTime+1),setTimeout(()=>r.s.stop(),1100)}let t=on.createBufferSource(),n=on.createGain();t.buffer=e,t.loop=!0,t.connect(n),n.connect(Ih),t.start(),Dp={s:t,g:n}}document.addEventListener("visibilitychange",()=>{on&&(document.hidden?on.suspend():on.resume())});var es=(i,e)=>`<svg viewBox="0 0 48 48" fill="none" stroke-linecap="round" stroke-linejoin="round">${e}</svg>`,Np={giro:es(0,'<path d="M24 7a17 17 0 1 1-16.200 12" stroke="#ffd27a" stroke-width="4"/><path d="M8 8v11h11" stroke="#ffd27a" stroke-width="4"/><path d="M17 31l14-14m-3-1l4 4" stroke="#e9f0ff" stroke-width="4"/>'),carga:es(0,'<path d="M20 9l17 5v11c0 9-9 13-14 15C17 37 9 33 9 24z" transform="translate(4)" fill="#4d73b8" stroke="#e9f0ff" stroke-width="3"/><path d="M4 16h8M2 24h9M4 32h8" stroke="#ffd27a" stroke-width="3.500"/>'),salto:es(0,'<path d="M10 30C13 12 28 7 36 20" stroke="#ffd27a" stroke-width="4"/><path d="M29 20l8 2 2-9" stroke="#ffd27a" stroke-width="4"/><path d="M6 41h36M16 41l4-7 4 7 5-8 4 8" stroke="#ff8a3a" stroke-width="3.500"/>'),terre:es(0,'<path d="M5 40h38" stroke="#ff8a3a" stroke-width="3.500"/><path d="M9 39l5-13 6 13zM19 39l7-25 8 25zM33 39l4-11 5 11z" fill="#8d7a68" stroke="#ffd2a0" stroke-width="2.500"/><path d="M27 20l-3 8 4 3-2 7" stroke="#ff6a1e" stroke-width="3"/>'),fuego:es(0,'<path d="M25 5c2 9 13 13 13 24a14 14 0 0 1-28 0c0-7 5-9 6-15 4 2 5 5 5 8 3-4 5-9 4-17z" fill="#ff6a1e" stroke="#ffd27a" stroke-width="2.500"/><path d="M24 25c1 5 6 6 6 11a6 6 0 0 1-12 0c0-4 4-6 6-11z" fill="#ffe28a"/>'),rayo:es(0,'<path d="M28 4L11 27h11l-4 17 19-25H25z" fill="#9fc0ff" stroke="#eef4ff" stroke-width="2.500"/>'),hielo:es(0,'<path d="M24 5v38M7.500 14.500l33 19M7.500 33.500l33-19M24 13l-5-5m5 5l5-5M24 35l-5 5m5-5l5 5" stroke="#a8e2ff" stroke-width="3.500"/>'),vort:es(0,'<circle cx="24" cy="24" r="8" fill="#07030f" stroke="#e6dcff" stroke-width="2.500"/><path d="M24 6c12 0 19 8 18 18M42 24c0 11-8 18-18 18M24 42C12 42 6 34 6 24M6 24C6 15 11 9 17 7" stroke="#9a6bff" stroke-width="3.500"/><path d="M33 16c4 5 3 13-2 17M15 32c-4-5-3-13 2-17" stroke="#6fa8ff" stroke-width="3"/>')};var{libre:fi,alto:Hv,Hs:un,TONO:Gv,NIEBLA:uT}=Ep,Ne=i=>document.getElementById(i),N=Math.random,at=Math.PI,wt=Math.hypot,Wv="?v=1",bn=(i,e,t)=>Math.max(e,Math.min(t,i)),Dn=(i,e,t)=>i+(e-i)*t,pi=matchMedia("(pointer:coarse)").matches||/[?&]tactil/.test(location.search);pi&&document.body.classList.add("tac");it.enabled=!1;var di=Ne("c"),fT=()=>!document.createElement("canvas").getContext("webgl2");fT()&&(Ne("bar").parentNode.hidden=!0,[...Ne("carga").children].pop().textContent="Este navegador no puede mostrar gr\xE1ficos 3D. \xC1brelo en Chrome o Safari actualizado.");var Er=new yl({canvas:di,antialias:!0,powerPreference:"high-performance"});Er.outputColorSpace=ln;Er.toneMapping=Di;var $t=new _l,Gt=new Jt(62,1,.14,640);Gt.up.set(0,0,1);var Sn={t:{value:0},esc:{value:500},lp:{value:uc.map(i=>i.p)},lc:{value:uc.map(i=>i.c)},nie:{value:new I(.066,.102,.185)},pul:{value:0},...xp};Ap(Sn);var Rs,$n=(i,e,t=.32)=>fi(i+t,e)&&fi(i-t,e)&&fi(i,e+t)&&fi(i,e-t)&&fi(i,e),Un=new I,Iv=new I,Xv=[],Fh=new Set,jt={add(...i){for(let e of i)$t.add(e),Fh.add(e)},remove(...i){for(let e of i)$t.remove(e),Fh.delete(e)}},Oh=new Eo(11847935,2.5);Oh.position.copy(rc).multiplyScalar(30);var qv=new zl(9414886,4867144,1.5);$t.add(Oh,Oh.target,qv);var dT=[...Array(4)].map(()=>{let i=new Ao(16777215,0,9,1.2);return $t.add(i),i}),Pv=(i,e={})=>(i.onBeforeCompile=t=>{t.uniforms.nie=Sn.nie,t.uniforms.fog=Sn.fog,t.uniforms.dan=e.dan||{value:0},t.uniforms.hie=e.hie||{value:0},t.uniforms.cen=e.cen||{value:0},t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vLo;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vLo=position;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vLo;uniform vec3 nie;uniform float dan,hie,cen;${Gv}${uT}float hh(vec3 p){return fract(sin(dot(floor(p),vec3(12.9898,78.233,37.719)))*43758.5453);}`).replace("#include <map_fragment>",e.pal?"vec4 mt=texture2D(map,vMapUv);diffuseColor.rgb*=pow(mt.rgb,vec3(2.2));float em=step(mt.a,.5);":"vec4 mt=texture2D(map,vMapUv);diffuseColor.rgb*=pow(mt.rgb,vec3(2.0))*1.12;float em=0.;").replace("#include <opaque_fragment>","float q=cen>0.?hh(vLo*42.):1.;if(cen>0.&&q<cen)discard;float fr=pow(1.-clamp(dot(normalize(vNormal),normalize(vViewPosition)),0.,1.),2.6);vec3 cc=outgoingLight+fr*vec3(.10,.17,.36)*(.35+.65*max(0.,vNormal.y));cc=mix(cc,diffuseColor.rgb*vec3(1.7,1.15,1.1),em);cc=mix(cc,vec3(.35,.72,1.)*(.25+.55*dot(cc,vec3(.6))+fr*1.5),hie);cc=mix(cc,cc*1.35+vec3(.15,.035,.02),dan);if(cen>0.)cc+=smoothstep(cen+.10,cen,q)*vec3(1.6,.5,.1);gl_FragColor=vec4(tono(nieb(cc,vViewPosition.z,2.)),1.);").replace("#include <tonemapping_fragment>","").replace("#include <colorspace_fragment>","").replace("#include <fog_fragment>","")},i),pT=new jl,Lv={},ts=i=>Lv[i]||(Lv[i]=pT.loadAsync(i+".glb"+Wv).then(e=>(e.animations.forEach(t=>t.tracks.forEach(n=>{if(/Hips\.position$/.test(n.name)){let r=n.values;for(let s=0;s<r.length;s+=3)r[s]=r[0],r[s+2]=r[2]}})),e.scene.traverse(t=>{t.isMesh&&(t.material.map.colorSpace=On,t.material.map.anisotropy=4)}),e))),na=new zr(new bi(1,1),new $e({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;void main(){float r=length(u);gl_FragColor=vec4(0.,0.,.02,.42*smoothstep(1.,.15,r));}"}),24);na.frustumCulled=!1;na.renderOrder=2;$t.add(na);var Fp={esqueleto:["espadon",1],caido:["hacha",.85],guardian:["hacha",1.05],senor:["reinado",1]};async function Zp(i,e){let t=await ts(i),n={f:i,x:0,y:0,z:.05,a:0,vx:0,vy:0,vz:0,e:1.85,pose:6,fase:N(),co:0,dan:{value:0},hie:{value:0},cen:{value:0},...e};n.g=new yn,n.cu=n.g;let r=new yn;r.rotation.x=at/2,r.scale.setScalar(n.e);let s=fg(t.scene);r.add(s),n.g.add(r),n.h=r,n.hu={},s.traverse(a=>{(a.isBone||/mixamorig/.test(a.name))&&(n.hu[a.name.replace(/^mixamorig:?/,"")]=a),a.isMesh&&(a.material=Pv(new ka({map:a.material.map}),n),a.frustumCulled=!1)}),n.mix=new Hl(s),n.ac={};for(let a of t.animations){let c=/walk|run/.test(a.name)?"walk":"idle";n.ac[c]||(n.ac[c]=n.mix.clipAction(a).play())}n.ac.walk.setEffectiveWeight(0),n.ac.idle.time=N()*9,n.mix.update(0),n.g.updateMatrixWorld(!0);let o=a=>Pv(new ka({map:a}),{...n,pal:1});return n.voc!==void 0?pv(n,n.voc,o,0):Fp[i]&&(n.arma=Jr(n,o,Fp[i][0],"RightHand",[1,-.12,-.22],[0,-1,.2],Fp[i][1],0)),n.g.position.set(n.x,n.y,n.z+un(n.x,n.y)),n.g.rotation.z=n.a,$t.add(n.g),wp(n.g),n}function Hh(i,e,t,n){Mv(i);let r=n?bn((t-1.9)/1.6,0,1):0;i.co=(i.co||0)+(r-(i.co||0))*Math.min(1,e*10);let s=t>.15?1-i.co:0;i.wk=(i.wk||0)+(s-(i.wk||0))*Math.min(1,e*9),i.ac.walk.setEffectiveWeight(Math.max(1e-4,i.wk)),i.ac.idle.setEffectiveWeight(Math.max(1e-4,1-i.wk)),i.ac.walk.timeScale=bn(t/(.55*i.e),.5,2.4),i.fase+=e*t/(i.e*1.62),i.mix.update(e),i.g.position.set(i.x,i.y,i.z-.04+(i.h_=un(i.x,i.y))+(i.co>.05?Math.abs(Math.sin(i.fase*2*at+.6))*.05*i.co:0)),i.g.rotation.set(0,0,i.a+(i.vu||0)),i.giro&&i.g.rotateOnAxis(i.eje||Un.set(1,0,0),i.giro),Sv(i,e,i.guar),i.g.rotation.z=i.giro?i.g.rotation.z:i.a+(i.vu||0),i.dan.value*=Math.exp(-e*9)}var w={},Wt=[],gc=[],wn=0,Hn=!1;var jp=0;var Et=null,Tr=null,ns=0,Wi=1,Yv=!1,Ee={yaw:at/2,pit:.2,d:pi?5.4:4.7,dr:5,x:0,y:0,z:1.6},zh=[[{n:"Torbellino",i:"giro",cd:6,f:bT},{n:"Carga",i:"carga",cd:7,f:wT},{n:"Salto del tit\xE1n",i:"salto",cd:9,f:TT},{n:"Terremoto",i:"terre",cd:20,f:ET,su:1}],[{n:"Bola de fuego",i:"fuego",cd:4,f:RT},{n:"Rayo en cadena",i:"rayo",cd:6,f:PT},{n:"Nova de hielo",i:"hielo",cd:9,f:LT},{n:"V\xF3rtice",i:"vort",cd:20,f:NT,su:1}]],Mc=[[0,0,0,0],[0,0,0,0]],mn=[1,.42,.1],pc=[.45,.8,1],Dv=[.62,.74,1],Qo=[.55,.3,1],oa=[1,.74,.3];var aa=[.42,.38,.34],mT={esqueleto:{v:120,d:11,vel:3.7,e:1.8,n:"Esqueleto",exp:1},caido:{v:210,d:15,vel:4.3,e:1.95,n:"Ca\xEDdo",exp:2},golem:{v:520,d:28,vel:2.6,e:2.7,n:"G\xF3lem",exp:4,peso:2.4,al:2.6},guardian:{v:900,d:32,vel:3.2,e:3.1,n:"Guardi\xE1n de la cripta",exp:8,peso:3,al:3},senor:{v:3600,d:34,vel:2.7,e:3.5,n:"Se\xF1or de las Cenizas",exp:30,peso:6,al:3.4,jefe:1}};async function Zv(i,e,t,n){let r=mT[i],s=await Zp(i,{x:e,y:t,a:N()*6,e:r.e,v:r.v,vm:r.v,T:r,cd:N()*.4,nacio:0,r:r.e*.19,pose:i==="golem"?4:6});return s.cen.value=1,Wt.push(s),n||Ht(14,()=>({x:e+(N()-.5)*.9,y:t+(N()-.5)*.9,z:.2,vz:1.5+N()*2,d:.7,w:.22,c:Qo})),n||ci(e,t,1,Qo,1.6,5,.7),gT(s),s}function gT(i){let e=document.createElement("div");e.className="bv"+(i.T.jefe?" j":""),e.innerHTML="<i></i>",e.style.display="none",Ne("nums").append(e),i.bv=e}var mc=[];function Vp(i,e,t,n,r,s){let o=mc.find(a=>a.t<=0);o||(mc.length>26?o=mc[0]:(o={el:document.createElement("b")},Ne("nums").append(o.el),mc.push(o))),o.x=i+(N()-.5)*.5,o.y=e,o.z=t,o.t=.85,o.el.textContent=n,o.el.style.color=r,o.el.style.fontSize=(s?27:18)+"px"}var Nn=i=>{ns=Math.max(ns,i)};function Ci(i,e,t="#ffe9b8",n={}){if(i.muerto)return;e=Math.round(e*(.88+N()*.24)*ra*(1+.12*(Ps-1))*(w.pot>0?1.8:1)),i.al_||(i.gr?ex(i.gr):i.al_=1);let r=N()<.16;if(r&&(e=Math.round(e*1.7)),i.v-=e,n.mudo){i.v<1&&(i.v=1);return}if(i.dan.value=1,Vp(i.x,i.y,i.z+(i.T.al||2.1),e,r?"#ffd23f":t,r),!i.T.jefe&&!i.an&&i.v>0&&pn(i,xv),n.emp){let s=n.emp/(i.T.peso||1),o=wt(i.x-n.x,i.y-n.y)||1;i.vx+=(i.x-n.x)/o*s,i.vy+=(i.y-n.y)/o*s,n.arr&&!i.T.jefe&&(i.vz=Math.max(i.vz,n.arr/Math.sqrt(i.T.peso||1)),i.gv=(N()<.5?-1:1)*(4+N()*5))}if(i.v<=0){if(i.muerto=.001,jp++,XT(i),i.T.jefe){Wi=.25,setTimeout(()=>Wi=1,1100),Nn(.8),Ri("\xA1Venciste al Se\xF1or de las Cenizas!",5);for(let s of Wt)s!==i&&!s.muerto&&(s.muerto=.001);setTimeout(()=>uA(),4200)}We("muere",.35),Tr===i&&(Tr=null),Ht(12,()=>({x:i.x+(N()-.5)*.6,y:i.y+(N()-.5)*.6,z:i.z+N()*1.7,vx:N()-.5,vy:N()-.5,vz:.6+N(),d:.9+N()*.6,w:.12,c:mn}))}}var os=(i,e,t)=>Wt.filter(n=>!n.muerto&&wt(n.x-i,n.y-e)<t+n.r);function Hp(i,e){if(!(w.muerto||Et)){if(w.inv>0){w.escd>.45&&!(w.pot>0)&&(w.pot=2.6,Vp(w.x,w.y,2.2,"\xA1Esquiva perfecta!","#9fe0ff",1),We("hielo",.35,1.6),Wi=.35,fn(.35,()=>Wi=1,1),Ls(w.x,w.y,2.6,pc,.4));return}i=Math.round(i*(1.25+N()*.4)),w.v-=i,w.dan.value=1,w.sin=0,Nn(.16),We("dano",.5),Vp(w.x,w.y,2,"-"+i,"#ff7b66"),Ne("rojo").style.opacity=.75,setTimeout(()=>Ne("rojo").style.opacity=0,90),w.v<=0&&(w.v=0,w.muerto=1,pn(w,{d:9,k:[[0,0],[.05,{Spine1:[0,50,0]}],[1,{Spine1:[0,50,0]}]]}),Ne("fin").hidden=!1,Ne("fin").querySelector("h1").textContent="Ca\xEDste en batalla",Ne("otra").textContent="Levantarse",Ne("fin").querySelector("p").textContent="Vuelves al \xFAltimo descanso, sin perder tu nivel.",document.exitPointerLock&&document.exitPointerLock())}}var Tc=()=>[Math.cos(Ee.yaw),Math.sin(Ee.yaw)];function Ds(i=16){let e=null,t=-1e9,[n,r]=Tc();for(let s of Wt){if(s.muerto||s.nacio<.4)continue;let o=s.x-w.x,a=s.y-w.y,c=wt(o,a);if(c>i)continue;let l=(o*n+a*r)/(c||1);if(l<.25&&c>3)continue;let h=l*9-c*.55+(s===Tr?1.5:0);h>t&&(t=h,e=s)}return e}var $p=(i=11)=>{let e=Ds(i+2);if(e)return[e.x,e.y,e];let[t,n]=Tc(),r=bn(6+(.2-Ee.pit)*14,3,i),s=w.x,o=w.y;for(let a=0;a<r*4;a++){let c=s+t*.25,l=o+n*.25;if(!fi(c,l))break;s=c,o=l}return[s,o,null]},Xi=(i,e)=>{w.ma=Math.atan2(e-w.y,i-w.x),w.mt=.55},Gh=()=>(w.arma.updateWorldMatrix(!0,!1),Iv.set(wn?1.2:.95,0,0).applyMatrix4(w.arma.matrixWorld).setZ(Iv.z-un(w.x,w.y))),Uv=0,Gp=0;function jv(){if(!Wh()||w.at>0)return;let i=Ds(wn?18:4.2),[e,t]=Tc();if(i?Xi(i.x,i.y):Xi(w.x+e,w.y+t),w.guT=4,wn===0){let n=Gp>0?(Uv+1)%3:0;Uv=n,Gp=1.1;let r=[Vt[0],Vt[0].reves,Vt[0].hacha][n];pn(w,r,1.35),w.at=[.4,.4,.7][n],w.av=[2.6,2.6,4.2][n],We("espada",.5,.94+N()*.12);let s=w;fn([.17,.17,.32][n],()=>{xT(n);let o=w.x+Math.cos(w.ma)*1.2,a=w.y+Math.sin(w.ma)*1.2,c=0;for(let l of os(o,a,1.75))Ci(l,[26,26,46][n],void 0,{emp:[2.4,2.4,6][n],x:w.x,y:w.y,arr:n===2?3.4:0}),Ac(l),c=1;c&&(We("pega",.55),Nn(n===2?.22:.1),Wi=.25,fn(.045,()=>Wi=1,1)),n===2&&Us(o,a,.9,oa,.5)})}else pn(w,Vt[2],1.55),w.at=.42,We("vara",.4,1+N()*.15),fn(.2,()=>{let n=Gh(),r=i&&!i.muerto?i:null;$v({x:n.x,y:n.y,z:n.z,t:r,a:w.ma,v:17,c:mn,w:.5,r:.35,dan:24,emp:1.8})})}var vc=[],fn=(i,e,t)=>vc.push({t:i,f:e,real:t});function Ac(i,e=oa,t=9){Ht(t,()=>({x:i.x,y:i.y,z:i.z+1+N()*.4,vx:(N()-.5)*7,vy:(N()-.5)*7,vz:1+N()*4,g:12,d:.28+N()*.3,w:.13,w1:.03,c:e})),ci(i.x,i.y,1.4,e,1.5,4,.18)}var vT=new _s(.55,1.72,36,1,0,at*1.15);function xT(i){let e=new rt(vT,new $e({transparent:!0,depthWrite:!1,side:Dt,blending:Si,uniforms:{u:{value:0},c:{value:new I(...i===2?[1,.62,.22]:[.7,.84,1])}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float u;uniform vec3 c;void main(){float r=clamp((length(p)-.55)/1.17,0.,1.),a=atan(p.y,p.x);if(a<-1.)a+=6.2832;a/=3.61;float h=u*1.5;float w=smoothstep(h-.75,h,a)*step(a,h);float b=pow(r,2.2)*smoothstep(1.,.9,r);gl_FragColor=vec4(c*w*b*(1.-u)*2.6,1.);}"}));e.position.set(w.x,w.y,1.15),e.rotation.order="ZXY",e.rotation.z=w.ma-at*.58,i===1?(e.rotation.x=at-.25,e.rotation.z=w.ma+at*.58):i===2?(e.rotation.set(at/2,0,w.ma),e.rotation.z=w.ma,e.rotateZ(-.5),e.rotation.order="ZXY"):e.rotation.x=.28,e.renderOrder=12,jt.add(e),wr(.26,t=>e.material.uniforms.u.value=t,()=>{jt.remove(e),e.material.dispose()})}function $v(i){gc.push({t_:0,...i})}function yT(i){for(let e=gc.length-1;e>=0;e--){let t=gc[e];if(t.t_+=i,t.t&&!t.t.muerto){let s=Math.atan2(t.t.y-t.y,t.t.x-t.x),o=(s-t.a+at*3)%(2*at)-at;t.a+=bn(o,-i*5,i*5),t.z+=(t.t.z+1.1-t.z)*Math.min(1,i*5)}t.x+=Math.cos(t.a)*t.v*i,t.y+=Math.sin(t.a)*t.v*i;let n=t.gr?3:1;Vi({x:t.x,y:t.y,z:t.z,d:.07,w:t.w*1.5,w1:t.w,c:[1,.8,.45]});for(let s=0;s<n;s++)Vi({x:t.x+(N()-.5)*.2,y:t.y+(N()-.5)*.2,z:t.z+(N()-.5)*.2,vx:N()-.5,vy:N()-.5,vz:.5+N()*.8,d:.3+N()*.25,w:t.w*.8,w1:.05,c:t.c,k:2});t.l||(t.l=ci(t.x,t.y,t.z,t.c,t.gr?2.6:1.5,t.gr?8:5,3,{fijo:1})),t.l.x=t.x,t.l.y=t.y,t.l.z=t.z;let r=Wt.find(s=>!s.muerto&&wt(s.x-t.x,s.y-t.y)<s.r+t.r&&Math.abs(s.z+1.1-t.z)<1.7);(r||t.t_>1.6||!fi(t.x,t.y)&&Hv(t.x,t.y)>t.z-.2)&&(t.l.t=9,gc.splice(e,1),t.f?t.f(t.x,t.y):r?(Ci(r,t.dan,"#ffc58a",{emp:t.emp,x:t.x-Math.cos(t.a),y:t.y-Math.sin(t.a)}),Ac(r,mn,10),We("fuego",.28,1.3)):Ht(6,()=>({x:t.x,y:t.y,z:t.z,vx:N()*4-2,vy:N()*4-2,vz:N()*3,g:9,d:.35,w:.12,c:mn})))}}var Kp=(()=>{let i=new Ba(1,5),e=i.attributes.position,t=new I,n=[...Array(8)].map(()=>[new I(N()-.5,N()-.5,N()-.5).normalize(),.58+N()*.25]);for(let r=0;r<e.count;r++){t.fromBufferAttribute(e,r);for(let[s,o]of n){let a=t.dot(s)-o;a>0&&t.addScaledVector(s,-a*.9)}t.multiplyScalar(1+.06*Math.sin(t.x*7+t.y*5)*Math.sin(t.z*8+t.x*3)),e.setXYZ(r,t.x,t.y,t.z)}return i.computeVertexNormals(),i})(),Jp=MT([.2,.19,.18]),_T=ST();function MT(){return Tp()}function ST(){return new $e({transparent:!0,uniforms:{...Sn},vertexShader:"varying vec3 w,o;varying float d;void main(){o=position;vec4 q=modelMatrix*vec4(position,1.);w=q.xyz;q=viewMatrix*q;d=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:`varying vec3 w,o;varying float d;${Gv}void main(){vec3 N=normalize(cross(dFdx(w),dFdy(w)));vec3 e=normalize(cameraPosition-w);float f=pow(1.-abs(dot(N,e)),2.);vec3 c=mix(vec3(.05,.20,.42),vec3(.45,.85,1.25),.25+.5*max(0.,N.z)*.6+f);gl_FragColor=vec4(tono(c),.86);}`})}var Qp=new Yn(.5,2,5,1);Qp.rotateX(at/2);Qp.translate(0,0,1);function Sc(i,e,t,n,r,s){let o=new rt(i,e);return o.position.set(t,n,r),o.scale.setScalar(s),jt.add(o),o}function Ls(i,e,t,n,r=.55){let s=Es(jt,i,e,t,n,r,2);s.position.z=.2}function Us(i,e,t,n,r=1,s={}){Es(jt,i,e,t*1.5,n,10),Ls(i,e,t*2.2,n),ci(i,e,1,n,3.4*r,t*4+3,.55),Nn(.35*r),Ht(Math.round(16*r+6),()=>{let o=N()*6.28,a=.3+N()*.7;return{x:i+Math.cos(o)*t*a,y:e+Math.sin(o)*t*a,z:.25,vx:Math.cos(o)*2.4,vy:Math.sin(o)*2.4,vz:.8+N(),f:2.2,d:.9+N()*.7,w:.8*t,w1:1.9*t,c:aa,k:1,a:.55}}),Ht(Math.round(14*r),()=>{let o=N()*6.28,a=2+N()*4;return{x:i,y:e,z:.3,vx:Math.cos(o)*a,vy:Math.sin(o)*a,vz:3+N()*4,g:12,d:.7+N()*.5,w:.14,w1:.04,c:n}}),s.roc!==0&&Kv(i,e,t,Math.round(7*r))}function Kv(i,e,t,n,r=1){for(let s=0;s<n;s++){let o=N()*6.28,a=1.5+N()*3,c=Sc(Kp,Jp,i+Math.cos(o)*t*.5,e+Math.sin(o)*t*.5,.2,.07+N()*.15),l={vx:Math.cos(o)*a,vy:Math.sin(o)*a,vz:(3.5+N()*4)*r,g:N()*9};wr(1.6+N()*.6,(h,u)=>{l.vz-=13*u,c.position.x+=l.vx*u,c.position.y+=l.vy*u,c.position.z+=l.vz*u,c.position.z<.12&&(c.position.z=.12,l.vz*=-.3,l.vx*=.5,l.vy*=.5,l.g*=.5),c.rotation.x+=l.g*u,c.rotation.y+=l.g*u*.7,h>.8&&c.scale.multiplyScalar(1-u*6)},()=>jt.remove(c))}}var Wh=()=>Hn&&!w.muerto&&!Et&&!w.salto&&!w.carga&&!Yv;function Jv(i){let e=zh[wn][i];!Wh()||Mc[wn][i]>0||w.oc>0||(w.guT=5,e.f()!==!1&&(Mc[wn][i]=e.cd))}function bT(){pn(w,{...Ah,d:1.15,n:4}),w.oc=1.15,w.torb=1.15,We("giro",.6);for(let e=0;e<4;e++)fn(.12+e*.27,()=>{for(let t of os(w.x,w.y,2.6))Ci(t,30,void 0,{emp:3.2,x:w.x,y:w.y,arr:2.4}),Ac(t,oa,5);We("pega",.3),Nn(.12)});let i=new rt(new _s(.7,2.5,48,1),new $e({transparent:!0,depthWrite:!1,side:Dt,blending:Si,uniforms:{u:{value:0}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float u;void main(){float r=clamp((length(p)-.7)/1.8,0.,1.),a=atan(p.y,p.x)/6.2832;float s=fract(a-u*4.4);float w=pow(s,3.)+.8*pow(fract(s+.5),5.);gl_FragColor=vec4(mix(vec3(1.,.38,.08),vec3(.55,.62,.8),r*r)*.55*w*pow(r,1.6)*smoothstep(1.,.86,r)*smoothstep(0.,.1,u)*smoothstep(1.,.75,u)*1.7,1.);}"}));i.renderOrder=12,i.userData.plano=1,jt.add(i),wr(1.15,e=>{i.material.uniforms.u.value=e,i.position.set(w.x,w.y,1.05),Ht(2,()=>{let t=N()*6.28;return{x:w.x+Math.cos(t)*1.8,y:w.y+Math.sin(t)*1.8,z:.2,vx:-Math.sin(t)*4,vy:Math.cos(t)*4,vz:1,f:2,d:.5,w:.5,w1:1.1,c:aa,k:1,a:.4}})},()=>jt.remove(i))}function wT(){let i=Ds(13),[e,t]=Tc();i?Xi(i.x,i.y):Xi(w.x+e,w.y+t),w.mt=.7,w.carga={t:0,d:.42,a:w.ma,ya:new Set},w.a=w.ma,w.inv=.5,We("giro",.5,.8),pn(w,{d:.6,k:[[0,0],[.1,{Spine1:[0,24,0],LeftArm:[0,-84,-20],LeftForeArm:[0,-40,-50],RightArm:[0,40,-20]}],[.75,{Spine1:[0,24,0],LeftArm:[0,-84,-20],LeftForeArm:[0,-40,-50],RightArm:[0,40,-20]}],[1,0]]})}function TT(){let[i,e]=$p(9);Xi(i,e);let t=w.x,n=w.y,r=i,s=e;wt(i-t,e-n)>1.2&&(r-=Math.cos(w.ma)*.7,s-=Math.sin(w.ma)*.7),(!$n(r,s)||!BT(r,s))&&(r=t,s=n),w.salto={t:0,d:.82,x0:t,y0:n,x:r,y:s},w.inv=1,We("giro",.5,.7),pn(w,{d:.95,k:[[0,0],[.25,{Spine1:[0,-24,0],RightArm:[0,-176,-10],RightForeArm:[0,-40,0],LeftArm:[0,-60,40]}],[.74,{Spine1:[0,-28,0],RightArm:[0,-184,-8],RightForeArm:[0,-52,0],LeftArm:[0,-60,40]}],[.86,{Spine1:[0,44,0],RightArm:[0,-46,8],LeftArm:[0,20,30]}],[1,0]]})}function AT(){Us(w.x,w.y,2,oa,1.5),We("tierra",.9),We("caer",.6),Nn(.6);for(let i of os(w.x,w.y,3.4))Ci(i,80,void 0,{emp:6,x:w.x,y:w.y,arr:6.5})}function ET(){let i=Ds(14),[e,t]=Tc();i?Xi(i.x,i.y):Xi(w.x+e,w.y+t),w.oc=1.1,w.quie=1.1,w.inv=1.2,pn(w,{...br,d:1}),We("giro",.5,.6);let n=w.ma;fn(.7,()=>{We("tierra",1,.8),We("jefe_fx",.6),Nn(.9),Us(w.x+Math.cos(n)*1.2,w.y+Math.sin(n)*1.2,1.4,mn,1.2);let r=new Set;for(let s=0;s<11;s++)fn(s*.055,()=>{let o=1.8+s*1.05,a=1+s*.13;for(let c of s<2?[0]:[-1,0,1]){let l=w.x+Math.cos(n)*o-Math.sin(n)*c*a,h=w.y+Math.sin(n)*o+Math.cos(n)*c*a;if(!fi(l,h))continue;let u=.55+N()*.75+(c?0:.35),f=Sc(Kp,Jp,l,h,-u,1);f.scale.set(u*.55,u*.55,u*1.15),f.rotation.set((N()-.5)*.6,(N()-.5)*.6,N()*6),wr(2.3,d=>{f.position.z=d<.07?Dn(-u,u*.35,d/.07):d>.72?Dn(u*.35,-u*1.3,(d-.72)/.28):u*.35},()=>jt.remove(f)),Ht(3,()=>({x:l,y:h,z:.3,vx:N()*2-1,vy:N()*2-1,vz:2.5+N()*3,g:4,d:.6+N()*.4,w:.5,w1:.1,c:mn,k:2})),Ht(2,()=>({x:l,y:h,z:.2,vx:N()*2-1,vy:N()*2-1,vz:1+N(),f:1.5,d:1.2,w:.9,w1:2.2,c:aa,k:1,a:.5})),c||(Es(jt,l,h,1.5,mn,10),ci(l,h,.8,mn,2.4,6,.5));for(let d of os(l,h,1))r.has(d)||(r.add(d),Ci(d,170,"#ffb066",{emp:3.5,x:w.x,y:w.y,arr:9.5}))}Nn(.45)})})}function RT(){let[i,e,t]=$p(15);Xi(i,e),w.oc=.5,pn(w,Vt[2].fuerte,1.5),We("vara",.5,.8),fn(.24,()=>{let n=Gh();We("fuego",.6),$v({x:n.x,y:n.y,z:n.z,t,a:w.ma,v:15,c:mn,w:1.05,r:.6,gr:1,f:(r,s)=>CT(r,s,2.6,95,mn)})})}function CT(i,e,t,n,r,s={}){Us(i,e,t*.75,r,1.3),We("fuego",.8,.7),We("caer",.5),Ht(26,()=>{let o=N()*6.28,a=1+N()*4.5;return{x:i,y:e,z:.5+N()*.6,vx:Math.cos(o)*a,vy:Math.sin(o)*a,vz:1+N()*4.5,f:2.4,d:.5+N()*.45,w:1.3,w1:.2,c:r,k:2}});for(let o of os(i,e,t))Ci(o,n,"#ffc58a",{emp:s.emp??5,x:i,y:e,arr:s.arr??5.2})}var IT=()=>{let i=new ut;i.setAttribute("position",new ot(new Float32Array(156),3));let e=[];for(let t=0;t<25;t++)e.push(t*2,t*2+1,t*2+2,t*2+1,t*2+3,t*2+2);return i.setIndex(e),i};function Nv(i,e,t=.1,n=[.75,.85,1],r=.24){let s=IT(),o=new rt(s,new dn({transparent:!0,blending:Si,depthWrite:!1,side:Dt,color:new Ue(...n)}));o.frustumCulled=!1,o.renderOrder=14,$t.add(o);let a=0,c=new I(i[0],i[1],i[2]+un(i[0],i[1])),l=new I(e[0],e[1],e[2]+un(e[0],e[1])),h=new I,u=new I,f=new I,d=()=>{let m=s.attributes.position;h.subVectors(l,c);let v=h.length();for(let g=0;g<26;g++){let p=g/25,_=Math.sin(p*at)*v*.09;u.copy(c).addScaledVector(h,p),g&&g<25&&(u.x+=(N()-.5)*_,u.y+=(N()-.5)*_,u.z+=(N()-.5)*_),f.subVectors(Gt.position,u).cross(h).normalize().multiplyScalar(t*(.5+N())),m.setXYZ(g*2,u.x+f.x,u.y+f.y,u.z+f.z),m.setXYZ(g*2+1,u.x-f.x,u.y-f.y,u.z-f.z)}m.needsUpdate=!0};d(),wr(r,(m,v)=>{a+=v,a>.035&&(a=0,d()),o.material.opacity=1-m*m},()=>{$t.remove(o),s.dispose(),o.material.dispose()})}function PT(){let i=Ds(15);if(!i)return Ri("No hay nadie al frente",1.5),!1;Xi(i.x,i.y),w.oc=.45,pn(w,Vt[2],1.4),fn(.2,()=>{We("rayo",.7);let e=Gh().toArray(),t=i,n=new Set,r=s=>{if(!t||s>6)return;n.add(t);let o=[t.x,t.y,t.z+1.2];Nv(e,o,.07),Nv(e,o,.03,[1,1,1],.18),ci(o[0],o[1],o[2],Dv,3,7,.25),Ci(t,70-s*5,"#cfe0ff",{emp:1.5,x:e[0],y:e[1],arr:1.8}),Ac(t,Dv,8),Nn(.12);let a=t;t=Wt.filter(c=>!c.muerto&&!n.has(c)&&wt(c.x-a.x,c.y-a.y)<6).sort((c,l)=>wt(c.x-a.x,c.y-a.y)-wt(l.x-a.x,l.y-a.y))[0],e=o,fn(.09,()=>r(s+1))};r(0)})}function LT(){w.oc=.6,w.quie=.55,pn(w,{...br,d:.75}),We("hielo",.8);let i=w.x,e=w.y;fn(.5,()=>{Es(jt,i,e,5.2,pc,8,1),Ls(i,e,6,pc,.5),ci(i,e,1.4,pc,4,11,.8),Nn(.4),We("tierra",.4,1.4);for(let t=0;t<3;t++)for(let n=0;n<7+t*4;n++){let r=n/(7+t*4)*6.283+t*.4+N()*.2,s=1.5+t*1.35,o=i+Math.cos(r)*s,a=e+Math.sin(r)*s;if(!fi(o,a))continue;let c=.32+N()*.42+t*.08,l=Sc(Qp,_T,o,a,.05,.01);l.rotation.set(-Math.sin(r)*.42*(N()+.4),Math.cos(r)*.42*(N()+.4),N()*6,"XYZ"),wr(2.6,(h,u,f)=>{let d=f<t*.06?0:Math.min(1,(f-t*.06)/.09);l.scale.set(c*d*.7+.001,c*d*.7+.001,(h>.85?c*(1-h)/.15:c)*d+.001)},()=>jt.remove(l))}Ht(46,()=>{let t=N()*6.28,n=3+N()*5;return{x:i,y:e,z:.4+N(),vx:Math.cos(t)*n,vy:Math.sin(t)*n,vz:N()*2,f:1.8,d:.8+N()*.7,w:.16+N()*.2,w1:.04,c:pc,k:N()<.3?3:0}});for(let t of os(i,e,5.3))Ci(t,55,"#bfe6ff",{emp:1.5,x:i,y:e}),t.hielo=t.T.jefe?1:3.4})}var DT=new Ba(1,5),UT=new _s(.12,1,72,10),rs=null;function NT(){let[i,e]=$p(12);Xi(i,e),w.oc=1,w.quie=.8,pn(w,{...vv[2],d:1.15}),We("hielo",.5,.45),fn(.4,()=>{We("jefe_fx",.7,.6);let t=i,n=e,r=2.5,s=4.1,o=1.05,a=Sc(DT,new $e({uniforms:{t:Sn.t},vertexShader:"varying vec3 n,e;uniform float t;void main(){n=normalize(mat3(modelMatrix)*normal);vec4 q=modelMatrix*vec4(position,1.);e=normalize(cameraPosition-q.xyz);gl_Position=projectionMatrix*viewMatrix*q;}",fragmentShader:"varying vec3 n,e;void main(){float f=1.-abs(dot(normalize(n),e));vec3 c=vec3(.004,.002,.012)+vec3(.45,.35,1.5)*pow(f,5.)*1.4+vec3(1.,1.,1.4)*pow(f,14.)*1.6;gl_FragColor=vec4(c,1.);}"}),t,n,r,.01);a.renderOrder=11;let c=(m,v,g)=>{let p=new rt(UT,new $e({transparent:!0,depthWrite:!1,side:Dt,blending:Wr,blendSrc:Xr,blendDst:Ni,uniforms:{t:Sn.t,k:{value:0},op:{value:g}},vertexShader:"varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec2 p;uniform float t,k,op;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+1.),f.x),f.y);}
void main(){float r=length(p),a=atan(p.y,p.x);float w=a+4.2/(r+.18)+t*3.2;vec2 q=vec2(cos(w),sin(w))*2.6;float s=n(q+r*4.)*.6+n(q*2.3-r*7.+t)*.4;float b=smoothstep(.30,.95,s)*smoothstep(1.,.35,r)*smoothstep(.12,.30,r);b+=.55*smoothstep(.10,.0,abs(fract(w/6.2832*3.)-.5)-.02)*smoothstep(.95,.3,r)*r;vec3 c=mix(vec3(.75,.80,1.6),mix(vec3(.45,.20,1.35),vec3(.10,.30,1.0),r),smoothstep(.15,.7,r));gl_FragColor=vec4(c*b*1.9*k*op,b*.35*k*op);}`}));return p.position.set(t,n,m[1]),p.scale.setScalar(m[0]),p.rotation.set(v,v*.5,0),p.renderOrder=10,jt.add(p),p},l=c([3.3,r],.34,1),h=c([5.6,.24],0,.85),u=ci(t,n,r,Qo,5.5,13,s+.1,{fijo:1});Es(jt,t,n,3.6,Qo,12);let f=[...Array(18)].map(()=>({m:Sc(Kp,Jp,t,n,0,.06+N()*.16),a:N()*6.28,r:3+N()*4,z:.1,v:.8+N(),h:N()*s*.45}));rs={x:t,y:n,Z:r,t:0,d:s};let d=0;wr(s,(m,v,g)=>{let p=m<.1?m/.1:m>.93?Math.max(0,1-(m-.93)/.07):1,_=1+.05*Math.sin(g*21);a.scale.setScalar(o*p*p*(3-2*p)*_*(1+m*.35)+.001);for(let y of[l,h])y.material.uniforms.k.value=Math.min(1,m*7)*(m>.94?Math.max(0,1-(m-.94)/.06):1);l.rotation.z+=v*1.5,u.z=r,Nn(.05+.13*m),(d-=v)<0&&(d=.5,We("giro",.18,.45+m*.3));for(let y of f)g<y.h||(y.a+=v*(2+4/(y.r+.4)),y.r=Math.max(.5,y.r-v*y.v*1.6),y.z+=(r+Math.sin(y.a*2)*.4-y.z)*v*1.3,y.m.position.set(t+Math.cos(y.a)*y.r,n+Math.sin(y.a)*y.r,y.z),y.m.rotation.x+=v*4,y.m.rotation.y+=v*3,y.r<=.95&&y.m.scale.multiplyScalar(1-v*5));Ht(pi?3:6,()=>{let y=N()*6.28,x=4+N()*4.5,P=.2+N()*4.5,E=.7+N()*.5,A=N()<.3?[.9,.9,1.2]:N()<.6?Qo:[.2,.55,1];return{d:E,w:.1+N()*.12,w1:.05,c:A,x:t,y:n,z:P,tr:(C,S)=>{let M=(1-S)*(1-S),L=y+S*S*5.5+S*1.6;C.x=t+Math.cos(L)*(x*M+.5),C.y=n+Math.sin(L)*(x*M+.5),C.z=P+(r-P)*S}}})},()=>{for(let m of[a,l,h])jt.remove(m);for(let m of f)jt.remove(m.m);rs=null,Wi=.12,fn(.1,()=>Wi=1,1),We("tierra",1,.6),We("fuego",.9,.5),We("caer",.9,.7),Nn(1.2),Ne("flash").animate&&Ne("flash").animate([{opacity:.45},{opacity:0}],{duration:480,easing:"ease-out"}),ci(t,n,r,[.8,.7,1.4],9,18,.8),Ls(t,n,9,[.7,.55,1.5],.7),Ls(t,n,5.5,[1,.9,1.4],.45),Es(jt,t,n,3.9,mn,12),Kv(t,n,1.6,18,1.4),Ht(70,()=>{let m=N()*6.28,v=N()*2-.6,g=5+N()*9;return{x:t,y:n,z:r,vx:Math.cos(m)*g,vy:Math.sin(m)*g,vz:v*g*.6,f:1.6,g:4,d:.6+N()*.7,w:.26,w1:.04,c:N()<.5?Qo:[1,.85,.6]}}),Ht(22,()=>{let m=N()*6.28,v=2+N()*4;return{x:t,y:n,z:.4,vx:Math.cos(m)*v,vy:Math.sin(m)*v,vz:1+N()*2,f:1.8,d:1.2+N()*.8,w:1.6,w1:3.6,c:[.3,.26,.36],k:1,a:.6}});for(let m of os(t,n,6.2))m.vor=0,Ci(m,240,"#cdb8ff",{emp:9,x:t+(N()-.5)*.2,y:n+(N()-.5)*.2,arr:7.5})})})}function FT(i){(Fv-=i)<0&&(Fv=.3,Qv(w.x,w.y));for(let e=Wt.length-1;e>=0;e--){let t=Wt[e];if(t.nacio+=i,t.muerto){if(t.muerto+=i,t.cen.value=bn((t.muerto-.25)/.9,.001,1),t.bv&&(t.bv.remove(),t.bv=null),t.muerto>1.25){$t.remove(t.g),t.g.traverse(d=>{d.isMesh&&(d.material.dispose(),d.isSkinnedMesh&&d.skeleton.dispose())}),Wt.splice(e,1);continue}}else t.nacio<.9?t.cen.value=Math.max(0,1-t.nacio/.8):t.cen.value=0;let n=0,r=w.x-t.x,s=w.y-t.y,o=wt(r,s),a=t.z>.08||t.vz>0;t.hielo=Math.max(0,(t.hielo||0)-i),t.hie.value+=((t.hielo>0?1:0)-t.hie.value)*Math.min(1,i*12);let c=!1;if(rs&&!t.T.jefe){let d=rs.x-t.x,m=rs.y-t.y,v=wt(d,m);if(v<8.5){c=!0;let g=bn(1.25-v/9,0,1)*(1/Math.sqrt(t.T.peso||1)),p=bn(v-1.15,0,9),_=-m/(v||1),y=d/(v||1),x=3.4+3.2/(v*.5+.4);if(t.vx+=(d/(v||1)*p*2.6+_*x-t.vx)*Math.min(1,i*4.2*g),t.vy+=(m/(v||1)*p*2.6+y*x-t.vy)*Math.min(1,i*4.2*g),v<5.5){let P=rs.Z-.9+Math.sin(t.nacio*3+e)*.6;t.vz+=((P-t.z)*2.6-t.vz)*Math.min(1,i*4*g),t.gv=(t.gv||0)+(5-(t.gv||0))*i*2}t.dv=(t.dv||0)-i,t.dv<0&&(t.dv=.6,Ci(t,10,"#b79cff",{mudo:1}))}}if(!c&&a&&(t.vz-=15*i),(a||c)&&(t.z+=t.vz*i,t.z<=.05&&(t.z=.05,t.vz<-5&&!c&&(Ht(5,()=>({x:t.x,y:t.y,z:.2,vx:N()*3-1.5,vy:N()*3-1.5,vz:.7,f:2,d:.8,w:.7,w1:1.5,c:aa,k:1,a:.45})),We("caer",.25,1.3)),t.vz=0,t.tum=t.giro?1.1:.2,t.gv=0)),t.eje||(t.eje=new I(N()-.5,1,0).normalize()),a||c)t.giro=(t.giro||0)+(t.gv||0)*i;else if(t.giro)if(t.tum-=i,t.tum>.45){let d=Math.round((t.giro-at/2)/(2*at))*2*at+at/2;t.giro+=(d-t.giro)*Math.min(1,i*14)}else{let d=Math.round(t.giro/(2*at))*2*at;t.giro+=(d-t.giro)*Math.min(1,i*8),Math.abs(t.giro-d)<.04&&(t.giro=0)}let l=a||c||t.giro,h=Math.exp(-i*(a||c?.4:6));t.vx*=h,t.vy*=h;let u=t.x+t.vx*i,f=t.y+t.vy*i;if($n(u,t.y,.2)||a&&fi(u,t.y)?t.x=u:t.vx*=-.4,$n(t.x,f,.2)||a&&fi(t.x,f)?t.y=f:t.vy*=-.4,!l&&!t.muerto&&!(t.hielo>0)&&t.nacio>.8&&!w.muerto&&!Et&&t.al_){t.cd-=i;let d=t.r+1.05+(t.T.jefe?.9:0),m=Math.atan2(s,r);if(t.pre>0)t.pre-=i,t.pre<=0&&OT(t);else if(o<d+.15){if(t.cd<=0){t.cd=(t.T.jefe?1.6:.9)+N()*.7,t.pre=t.T.jefe||t.T.peso>2?.62:.42;let g=t.T.jefe&&N()<.45?{...br,d:.95,t:1}:Vt[t.pose];t.pis=!!g.t,t.pis&&(t.pre=.72,Wp(w.x,w.y,2.7,.72,t)),pn(t,g,g===Vt[6]?.95:1)}}else{n=t.T.vel,(t.vt=(t.vt||0)-i)<0&&(t.vt=.25,t.ve=kT(t.x,t.y,w.x,w.y)),t.ve||(m=VT(t,m)),t.T.jefe&&o>6&&t.cd<=0&&(t.cd=4,t.pis=!0,t.pre=.85,Wp(w.x,w.y,2.6,.85,t),pn(t,{...br,d:1.1}),n=0);for(let p of Wt)if(p!==t&&!p.muerto){let _=wt(t.x-p.x,t.y-p.y);_<t.r+p.r+.35&&_>.01&&(m+=bn((Math.atan2(t.y-p.y,t.x-p.x)-m+at*3)%(2*at)-at,-1,1)*.45)}let g=0;for(let p of[0,.5,-.5,1,-1,1.6,-1.6]){let _=t.x+Math.cos(m+p)*n*i,y=t.y+Math.sin(m+p)*n*i,x=.55;if($n(t.x+Math.cos(m+p)*x,t.y+Math.sin(m+p)*x,.22)){t.x=_,t.y=y,m+=p,g=1;break}}if(!g&&(t.x+=Math.cos(m)*n*i,t.y+=Math.sin(m)*n*i,!$n(t.x,t.y,.1)&&(t.atasco=(t.atasco||0)+i)>2)){let p=_c[60+N()*200|0];p&&ui[p]>0&&(t.x=bc+(p%qt+.5)*Gi,t.y=wc+((p/qt|0)+.5)*Gi),t.atasco=0}}let v=(m-t.a+at*3)%(2*at)-at;t.pre>0&&t.pre<.25||(t.a+=v*Math.min(1,i*7))}t.hielo>0?t.g.position.set(t.x,t.y,t.z):(t.guar=o<9,Hh(t,i,n,t.T.vel>2.4))}}function Wp(i,e,t,n,r){let s=new rt(new _o(t,40),new $e({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5,uniforms:{u:{value:0}},vertexShader:"varying vec2 p;void main(){p=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 p;uniform float u;void main(){float r=length(p);float a=.16+.5*smoothstep(.93,.98,r)+.30*step(r,u);gl_FragColor=vec4(1.,.16,.06,a);}"}));s.position.set(i,e,.15),s.renderOrder=4,s.userData.plano=1,jt.add(s),r.av=[i,e,t],wr(n,o=>s.material.uniforms.u.value=o,()=>{jt.remove(s),s.material.dispose()})}function OT(i){if(i.muerto)return;if(i.pis){let[t,n,r]=i.av;Us(t,n,r*.6,mn,1.1),We("tierra",.7),wt(w.x-t,w.y-n)<r&&!w.salto&&Hp(i.T.d*1.4),i.pis=!1;return}We("espada",.22,.8),wt(w.x-i.x,w.y-i.y)<i.r+1.75+(i.T.jefe?1:0)&&!w.salto&&Hp(i.T.d)}var Gi=.4,qt=0,xc,bc,wc,yc,ui,_c,Bh,Fv=0;function zT(){Rs=yp(),qt=Math.ceil(Rs[3]*Rs[2]/Gi),xc=Math.ceil(Rs[4]*Rs[2]/Gi),bc=Rs[0],wc=Rs[1];let i=qt*xc;yc=new Uint8Array(i),ui=new Int16Array(i),_c=new Int32Array(i);for(let e=0;e<xc;e++)for(let t=0;t<qt;t++)yc[e*qt+t]=$n(bc+(t+.5)*Gi,wc+(e+.5)*Gi,.3)?1:0;Qv(w.x,w.y,1e9),Bh=new Uint8Array(i);for(let e=0;e<i;e++)Bh[e]=ui[e]>=0?1:0}var em=(i,e)=>{let t=(i-bc)/Gi|0,n=(e-wc)/Gi|0;return t<1||n<1||t>=qt-1||n>=xc-1?-1:n*qt+t},kh=()=>[1,-1,qt,-qt,qt+1,qt-1,1-qt,-1-qt];function Qv(i,e,t=95){ui.fill(-1);let n=em(i,e);if(n<0)return;if(!yc[n]){let a=kh().find(c=>yc[n+c]);a&&(n+=a)}let r=0,s=0;ui[n]=0,_c[s++]=n;let o=kh();for(;r<s;){let a=_c[r++],c=a%qt;if(!(c<1||c>=qt-1||a<qt||a>=qt*(xc-1)||ui[a]>t))for(let l=0;l<4;l++){let h=a+o[l];yc[h]&&ui[h]<0&&(ui[h]=ui[a]+1,_c[s++]=h)}}}var BT=(i,e)=>{let t=em(i,e);return t>=0&&(Bh[t]===1||kh().some(n=>Bh[t+n]===1))},kT=(i,e,t,n)=>{let r=wt(t-i,n-e),s=r*3|0;for(let o=1;o<s;o++)if(!$n(i+(t-i)*o/s,e+(n-e)*o/s,.2))return!1;return!0};function VT(i,e){let t=em(i.x,i.y);if(t<0)return e;let n=ui[t]<0?9999:ui[t],r=-1;for(let s of kh()){let o=ui[t+s];o>=0&&o<n&&(n=o,r=t+s)}return r<0?e:Math.atan2(wc+((r/qt|0)+.5)*Gi-i.y,bc+(r%qt+.5)*Gi-i.x)}var tm=sc,ia=[{n:"Los muertos del camino",y:34,l:[["esqueleto",-2,34],["esqueleto",2.4,35.5],["esqueleto",0,38]]},{n:"El campamento",y:47,l:[["esqueleto",2,45],["esqueleto",6.5,48.5],["caido",3.4,49.6],["caido",-3,48],["esqueleto",7,44.6]]},{n:"El paso del puente",y:74,l:[["caido",-2.4,73.5],["caido",2.4,74.5],["esqueleto",0,77]]},{n:"El c\xEDrculo de piedras",y:82,op:1,l:[["golem",-7.4,79.6],["caido",-5.5,84.2]]},{n:"Guardias de la cueva",y:92,l:[["esqueleto",-2.6,91],["esqueleto",2.6,91.4],["caido",0,92.6]]},{n:"La caverna de cristal",y:120,ab:1,l:[["esqueleto",-5,118],["esqueleto",5,119],["caido",-3,123],["caido",4.4,123.6],["guardian",0,127.5]]},{n:"El trono",y:168,ab:1,jefe:1,l:[["senor",-1,172]]}],HT=[()=>Hi(0)?"Sal por la puerta norte y limpia el camino":null,()=>Hi(1)?"Limpia el campamento \xB7 quedan "+Hi(1):null,()=>Hi(2)?"Cruza el puente":null,()=>Hi(4)?"Llega a la boca de la cueva":null,()=>Hi(5)?w.y<104?"Entra a la cueva":"Vence al guardi\xE1n de la caverna":null,()=>Hi(6)?w.y<150?"Baja hasta el fondo":"Vence al Se\xF1or de las Cenizas":null],Hi=i=>ia[i].q===void 0?ia[i].l.length:ia[i].q,ea=null,Cs=0,ra=1,Ps=1,Nh=0,li=null;var Op=0,Ov=0;async function GT(i){i.on=1,i.q=i.l.length;for(let[e,t,n]of i.l){Op++;let r=i.ab||i.op&&!1?t:tm(n)+t,s=r,o=n;for(let c=0;c<60&&!$n(s,o,.5);c++)s=r+(N()-.5)*c*.12,o=n+(N()-.5)*c*.12;let a=await Zv(e,s,o,1);if(!Hn||!i.on){WT(a),Op--;continue}a.gr=i,a.a=Math.atan2(w.y-o,w.x-s),a.x0=s,a.y0=o,i.e.push(a),Op--}}var WT=i=>{$t.remove(i.g),i.bv&&i.bv.remove();let e=Wt.indexOf(i);e>=0&&Wt.splice(e,1)};function ex(i){if(!i.al){i.al=1;for(let e of i.e)e.al_=1;i.jefe||Ri(i.n,2)}}function XT(i){let e=i.gr;Nh+=i.T.exp,e&&(e.q=Math.max(0,e.q-1),!e.q&&!e.jefe&&(Ri("Camino libre",1.8),We("nivel",.3),e.hecho=1));let t=Ps*5+3;Nh>=t&&(Nh-=t,Ps++,w.vm=Math.round(w.vm*1.12),w.v=w.vm,fn(.7,()=>{Ri("\xA1Nivel "+Ps+"!",2),We("nivel",.6);let n=w.x,r=w.y;Ls(n,r,4,[1,.8,.35],.8),ci(n,r,1.5,oa,4,9,1.2),Ht(50,()=>{let s=N()*6.28,o=.5+N()*.5;return{x:w.x+Math.cos(s)*o,y:w.y+Math.sin(s)*o,z:N()*.4,vz:2+N()*3,d:.8+N()*.7,w:.16,w1:.03,c:[1,.82,.4]}})}))}async function qT(i){i.al=1,dc("jefe");let e=i.e[0];if(e){for(let t of i.e)t.al_=1;e.cd=2.5,e.a=Math.atan2(w.y-e.y,w.x-e.x),Et={t:0,d:4.4,e,a:Math.atan2(w.y-e.y,w.x-e.x)},document.body.classList.add("cine"),Ne("njefe").hidden=!1,We("jefe_fx",.9,.8),fn(1.4,()=>{pn(e,{...br,d:1.6}),We("senor",.9)},1),fn(2.35,()=>{Us(e.x+Math.cos(e.a)*1.4,e.y+Math.sin(e.a)*1.4,1.8,mn,1.6),We("tierra",.9,.7),Nn(.8)},1)}}function YT(){Ee.yaw=Math.atan2(Et.e.y-w.y,Et.e.x-w.x),Ee.pit=.16,Et=null,document.body.classList.remove("cine"),Ne("njefe").hidden=!0}function ZT(i,e){let t=i.v/i.vm;if(t<.66&&!i.f1){i.f1=1,Ri("\xA1Levanta a sus muertos!",2),We("jefe_fx",.8),pn(i,{...br,d:1.2}),i.cd=2;for(let n=0;n<3;n++){let r=n*2.09+.4,s=i.x+Math.cos(r)*4,o=i.y+Math.sin(r)*4;for(let a=0;a<30&&!$n(s,o,.5);a++)s=i.x+(N()-.5)*9,o=i.y+(N()-.5)*9;Zv("esqueleto",s,o).then(a=>{a.al_=1,a.gr=null})}}if(t<.33&&!i.f2&&(i.f2=1,Ri("\xA1La furia de las cenizas!",2.2),We("senor",.9),i.T={...i.T,vel:3.5},Nn(.8),Ls(i.x,i.y,8,mn,.7)),i.f2&&(i.ll=(i.ll??1.2)-e)<0&&!w.muerto){i.ll=3.4;for(let n=0;n<5;n++){let r=N()*6.28,s=n?1.5+N()*4.5:0,o=w.x+Math.cos(r)*s,a=w.y+Math.sin(r)*s;if(!fi(o,a))continue;let c=.95+n*.13;Wp(o,a,1.7,c,{}),Ht(10,()=>({d:c,w:.55,w1:.35,c:mn,k:2,x:o,y:a,z:9,tr:(l,h)=>{let u=h*h;l.x=o+(1-u)*1.6,l.y=a,l.z=Dn(11,.3,u)+N()*.2}})),fn(c,()=>{Us(o,a,1.2,mn,.9),We("fuego",.5,.8),wt(w.x-o,w.y-a)<1.75&&Hp(24)})}}}function jT(i,e,t,n){n.d||(n.d=1,ea=[i,e,Ee.yaw],w.v=w.vm,Ri("Descansaste \xB7 "+t,2.2),We("nivel",.4),Ht(26,()=>({x:w.x+(N()-.5),y:w.y+(N()-.5),z:N()*.6,vz:1+N()*2,d:1+N(),w:.13,c:[.5,1,.6]})))}var tx=[[()=>tm(47)+4,47,1,"el campamento",1],[()=>5.2,97.6,1.3,"la boca de la cueva",4],[()=>-1,137,2.6,"antes del trono",5]].map(i=>({x:i[0](),y:i[1],r:i[2]+1.7,n:i[3],g:i[4],d:0}));function $T(i){if(!Hn||Et)return;for(let o of ia){let a=o.ab?o.l[0][1]:tm(o.y),c=wt(w.x-a,w.y-o.y);!o.on&&c<34&&GT(o),o.on&&!o.al&&o.e.length===o.l.length&&(o.jefe?w.y>158&&qT(o):o.e.some(l=>l.v<l.vm||wt(l.x-w.x,l.y-w.y)<(o.op?7.5:11))&&ex(o)),o.jefe&&o.al&&o.e[0]&&!o.e[0].muerto&&ZT(o.e[0],i)}let e=!Wt.some(o=>!o.muerto&&o.al_);for(let o of tx)!o.d&&e&&!Hi(o.g)&&wt(w.x-o.x,w.y-o.y)<o.r&&jT(w.x,w.y,o.n,o);let[t,n]=_h().cofre,r=wt(w.x-t,w.y-n);if(Cs?Cs<1&&(Cs=Math.min(1,Cs+i*1.6),Mn.tapa.rotation.x=1.9*(1-(1-Cs)**3)):(N()<i*7&&Vi({x:t+(N()-.5)*1.2,y:n+(N()-.5)*1.2,z:.5+N()*.4,vz:.5+N()*.5,d:1.3,w:.1,c:[.6,.9,1]}),r<2.4&&!Hi(3)?(Cs=.001,We("caer",.5,1.4),fn(.5,()=>{ra=1.4,Ri(wn?"Bast\xF3n del Alba \xB7 +40% de da\xF1o":"Espada del Alba \xB7 +40% de da\xF1o",3.2),We("nivel",.7),ci(t,n,1.3,[1,.8,.4],5,9,1.6),Ht(60,()=>{let o=N()*6.28,a=1+N()*2.5;return{x:t,y:n,z:.9,vx:Math.cos(o)*a,vy:Math.sin(o)*a,vz:2.5+N()*4,g:5,d:.9+N()*.8,w:.17,w1:.03,c:N()<.5?[1,.82,.4]:[.6,.9,1],k:N()<.3?3:0}})})):r<3&&Hi(3)&&(Ov-=i)<0&&(Ov=4,Ri("Vence a sus guardianes para abrirlo",1.8))),ra>1&&N()<i*16){let o=Gh();Vi({x:o.x+(N()-.5)*.2,y:o.y+(N()-.5)*.2,z:o.z-N()*.5,vz:.4,d:.5+N()*.4,w:.09,c:[1,.85,.45]})}for(let[o,a,c,l]of oc)if(wt(o-w.x,a-w.y)<26&&N()<i*5){let h=N()*6.28,u=N()*c;Vi({x:o+Math.cos(h)*u,y:a+Math.sin(h)*u,z:.2,vx:(N()-.5)*.6,vy:(N()-.5)*.6,vz:1.2+N()*2,d:1.5+N()*1.4,w:.09,w1:.02,c:mn})}Ne("ola").textContent="Nivel "+Ps+(ra>1?" \xB7 Arma del Alba":"");let s=null;for(let o of HT)if(s=o())break;if(s=s||"",Ne("obj").textContent!==s&&(Ne("obj").textContent=s),li){let o=wt(li.x-w.x,li.y-w.y);Hh(li,i,0,!1);let a=(Math.atan2(w.y-li.y,w.x-li.x)-li.a+at*3)%(2*at)-at;o<7&&(li.a+=a*Math.min(1,i*4)),Ne("habla").hidden=!(o<4.2)}}function KT(i){if(N()<i*(pi?5:9)){let e=N()*6.28,t=2+N()*11,n=w.x+Math.cos(e)*t,r=w.y+Math.sin(e)*t,s=w.y>104;s||w.y<22||w.y>94?Vi({x:n,y:r,z:.4+N()*3,vx:(N()-.5)*.4,vy:(N()-.5)*.4,vz:.15+N()*.3,d:3+N()*2,w:.05,w1:.03,c:s&&w.y<145?[.4,.7,1]:[1,.5,.18],a:.8}):Vi({x:n,y:r,z:.4+N()*1.6,vx:0,vy:0,vz:0,d:4,w:.1,w1:.08,c:[.65,1,.35],tr:(o,a,c)=>{o.x+=Math.sin(a*14+e*9)*c*.5,o.y+=Math.cos(a*11+e*5)*c*.5,o.z+=Math.sin(a*17+e)*c*.25}})}}var Xp=0;function Ri(i,e=2){Ne("avi").textContent=i,Ne("avi").style.opacity=i?1:0,Xp=e}var hi={},Xt={id:null,x:0,y:0,ox:0,oy:0},Ei={id:null,x:0,y:0},ss=!1;addEventListener("keydown",i=>{i.repeat||(hi[i.code]=1,Hn&&(/^Digit[1-4]$/.test(i.code)&&Jv(+i.code[5]-1),i.code==="Space"&&(i.preventDefault(),im()),i.code==="KeyE"&&jv()))});addEventListener("keyup",i=>hi[i.code]=0);addEventListener("blur",()=>{for(let i in hi)hi[i]=0;ss=!1});addEventListener("contextmenu",i=>i.preventDefault());di.addEventListener("mousedown",i=>{if(!(!Hn||pi)){if(document.pointerLockElement!==di){try{let e=di.requestPointerLock();e&&e.catch&&e.catch(()=>0)}catch{}di.requestPointerLock||(ss=!0),nm=i.button===2||!nx?1:0;return}i.button===0&&(ss=!0),i.button===2&&im()}});var nm=0,nx=!0;document.addEventListener("pointerlockerror",()=>nx=!1);addEventListener("mouseup",i=>{i.button===0&&(ss=!1),nm=0});addEventListener("mousemove",i=>{!Hn||pi||(document.pointerLockElement===di||nm)&&(Ee.yaw-=bn(i.movementX,-120,120)*.0026,Ee.pit=bn(Ee.pit+bn(i.movementY,-120,120)*.0022,-.35,1.15))});addEventListener("wheel",i=>{Hn&&(Ee.d=bn(Ee.d+Math.sign(i.deltaY)*.5,2.6,9))},{passive:!0});document.addEventListener("pointerlockchange",()=>{let i=document.pointerLockElement===di;Ne("clic").hidden=!(Hn&&!pi&&!i&&!w.muerto),i||(ss=!1)});var Lh=54;di.addEventListener("touchstart",i=>{if(i.preventDefault(),!!Hn)for(let e of i.changedTouches)e.clientX<innerWidth*.45&&Xt.id===null?(Xt.id=e.identifier,Xt.ox=e.clientX,Xt.oy=e.clientY,Xt.x=Xt.y=0,Ne("joy").hidden=!1,Ne("joy").style.transform=`translate(${Xt.ox}px,${Xt.oy}px)`,Ne("pal").style.transform=""):Ei.id===null&&(Ei.id=e.identifier,Ei.x=e.clientX,Ei.y=e.clientY)},{passive:!1});di.addEventListener("touchmove",i=>{i.preventDefault();for(let e of i.changedTouches)if(e.identifier===Xt.id){let t=(e.clientX-Xt.ox)/Lh,n=(e.clientY-Xt.oy)/Lh,r=wt(t,n);r>1&&(t/=r,n/=r),Xt.x=t,Xt.y=n,Ne("pal").style.transform=`translate(${t*Lh}px,${n*Lh}px)`}else e.identifier===Ei.id&&(ix(e.clientX-Ei.x,e.clientY-Ei.y),Ei.x=e.clientX,Ei.y=e.clientY)},{passive:!1});var ix=(i,e)=>{Ee.yaw-=i*.0068,Ee.pit=bn(Ee.pit+e*.0052,-.35,1.15)};for(let i of["touchend","touchcancel"])di.addEventListener(i,e=>{for(let t of e.changedTouches)t.identifier===Xt.id&&(Xt.id=null,Xt.x=Xt.y=0,Ne("joy").hidden=!0),t.identifier===Ei.id&&(Ei.id=null)});var Is=null,sa=Ne("bat");sa.addEventListener("pointerdown",i=>{i.preventDefault(),sa.setPointerCapture(i.pointerId),Is={x:i.clientX,y:i.clientY},ss=!0,sa.classList.add("on")});sa.addEventListener("pointermove",i=>{Is&&(ix(i.clientX-Is.x,i.clientY-Is.y),Is.x=i.clientX,Is.y=i.clientY)});for(let i of["pointerup","pointercancel"])sa.addEventListener(i,()=>{Is=null,ss=!1,sa.classList.remove("on")});Ne("besq").addEventListener("pointerdown",i=>{i.preventDefault(),im()});function im(){if(!Wh()||w.esq>0||w.escd>0)return;let[i,e]=rx(),t=i||e?Math.atan2(e,i):w.a+at;w.esq=.34,w.escd=.9,w.inv=Math.max(w.inv||0,.42),w.ea=t,We("giro",.35,1.3),Ht(8,()=>({x:w.x,y:w.y,z:.2,vx:N()*2-1,vy:N()*2-1,vz:.6,f:2,d:.6,w:.5,w1:1.2,c:aa,k:1,a:.4}))}function rx(){let i=Xt.x,e=-Xt.y;!Xt.id&&Xt.id!==0&&(i=(hi.KeyD||hi.ArrowRight?1:0)-(hi.KeyA||hi.ArrowLeft?1:0),e=(hi.KeyW||hi.ArrowUp?1:0)-(hi.KeyS||hi.ArrowDown?1:0));let t=wt(i,e);if(t<.12)return[0,0,0];let n=Math.min(1,t);i/=t,e/=t;let r=Math.cos(Ee.yaw),s=Math.sin(Ee.yaw);return[r*e+s*i,s*e-r*i,n]}function JT(i){for(let a of["at","oc","quie","inv","mt","guT","escd","torb","pot"])w[a]=Math.max(0,(w[a]||0)-i);Gp-=i,w.sin=(w.sin||0)+i,w.sin>5&&!w.muerto&&(w.v=Math.min(w.vm,w.v+i*9));for(let a of Mc)for(let c=0;c<4;c++)a[c]=Math.max(0,a[c]-i);ss&&jv();let e=0,t=Wh()?rx():[0,0,0],n=0,r=0,s=null;if(w.salto){let a=w.salto;a.t+=i;let c=Math.min(1,a.t/a.d);w.x=Dn(a.x0,a.x,c),w.y=Dn(a.y0,a.y,c),w.z=.05+4*2.5*c*(1-c),s=w.ma,c>=1&&(w.z=.05,w.salto=null,AT())}else if(w.carga){let a=w.carga;a.t+=i,n=Math.cos(a.a)*21,r=Math.sin(a.a)*21,s=a.a,Vi({x:w.x,y:w.y,z:.3,vz:.6,d:.7,w:.7,w1:1.5,c:aa,k:1,a:.5}),Ht(3,()=>({x:w.x+(N()-.5),y:w.y+(N()-.5),z:.4+N()*1.4,vx:-n*.1,vy:-r*.1,d:.3,w:.16,c:oa}));for(let c of os(w.x+Math.cos(a.a)*.7,w.y+Math.sin(a.a)*.7,1.25))a.ya.has(c)||(a.ya.add(c),Ci(c,58,void 0,{emp:9,x:w.x-Math.cos(a.a),y:w.y-Math.sin(a.a),arr:4.6}),Ac(c),We("pega",.6),Nn(.3));a.t>a.d&&(w.carga=null),e=6}else if(w.esq>0){w.esq-=i;let a=13*Math.max(.25,w.esq/.34);n=Math.cos(w.ea)*a,r=Math.sin(w.ea)*a,e=6}else if(!w.muerto){let a=(w.quie>0?0:w.at>0&&!w.torb?2.3:w.torb?4.2:w.oc>0?1.6:5.1)*t[2];if(n=t[0]*a,r=t[1]*a,e=a,t[2]&&(s=Math.atan2(t[1],t[0])),w.at>0&&w.av&&wn===0){let c=Ds(4.2);(!c||wt(c.x-w.x,c.y-w.y)>1.25+c.r)&&(n+=Math.cos(w.ma)*w.av*.7,r+=Math.sin(w.ma)*w.av*.7)}}w.mt>0&&!w.salto&&(s=w.ma);let o=Math.max(1,Math.ceil(wt(n,r)*i/.12));for(let a=0;a<o;a++){let c=w.x+n*i/o,l=w.y+r*i/o;$n(c,w.y)&&(w.x=c),$n(w.x,l)&&(w.y=l)}for(let a of Wt)if(!a.muerto&&a.z<.6&&!w.salto&&!w.carga){let c=w.x-a.x,l=w.y-a.y,h=wt(c,l),u=a.r+.34;if(h<u&&h>.001){let f=(u-h)*.6;$n(w.x+c/h*f,w.y)&&(w.x+=c/h*f),$n(w.x,w.y+l/h*f)&&(w.y+=l/h*f),a.T.peso||(a.x-=c/h*f*.5,a.y-=l/h*f*.5)}}if(s!==null){let a=(s-w.a+at*3)%(2*at)-at;w.a+=a*Math.min(1,i*15)}w.guar=w.guT>0,w.giro=w.muerto?Math.min(at/2,(w.giro||0)+i*3.2):(w.esq>0,0),w.muerto&&(w.eje=Un.set(0,-1,0).clone()),Hh(w,i,w.torb?0:e,!0),e>3&&w.z<.1&&(w.pT=(w.pT||0)-i)<0&&(w.pT=.31,We("paso",.13,.9+N()*.2))}var zv=[[.22,0],[-.22,0],[0,.22],[0,-.22]],zp=(i,e,t)=>{if(t<un(i,e)+.24)return!0;let n=Hv(i,e);return(n>4.4&&n<4.8||n>2.3&&n<2.5)&&n>t-un(i,e)||e>96&&Mp(i,e,t)>-.3};function QT(i){if(Et){Et.t+=i;let d=Et.e,m=Et.t/Et.d,v=Et.a+.75-m*1.2,g=Dn(5.6,4.2,m),p=d.x+Math.cos(v)*g,_=d.y+Math.sin(v)*g;Gt.position.set(p,_,un(p,_)+Dn(.6,1,m)),Un.set(d.x,d.y,un(d.x,d.y)+Dn(1.3,2.7,Math.min(1,m*1.7))),ns>.01&&(Un.x+=(N()-.5)*ns*.25,Un.z+=(N()-.5)*ns*.25),Gt.lookAt(Un),Et.t>Et.d&&YT();return}let e=1-Math.exp(-i*14);Ee.x+=(w.x-Ee.x)*e,Ee.y+=(w.y-Ee.y)*e,Ee.z+=(w.z*.75+1.62+un(w.x,w.y)-Ee.z)*(1-Math.exp(-i*10));let t=Math.cos(Ee.pit),n=Math.cos(Ee.yaw)*t,r=Math.sin(Ee.yaw)*t,s=-Math.sin(Ee.pit),o=Math.sin(Ee.yaw)*.45,a=-Math.cos(Ee.yaw)*.45,c=Ee.x,l=Ee.y;for(let d=1;d<=4;d++){let m=Ee.x+o*d/4,v=Ee.y+a*d/4;if(zp(m+o*.4,v+a*.4,Ee.z))break;c=m,l=v}Ee.hx=(Ee.hx||0)+(c-Ee.x-(Ee.hx||0))*(1-Math.exp(-i*7)),Ee.hy=(Ee.hy||0)+(l-Ee.y-(Ee.hy||0))*(1-Math.exp(-i*7)),c=Ee.x+Ee.hx,l=Ee.y+Ee.hy;let h=Ee.d+(rs?1.6:0)+(Wt.some(d=>d.T.jefe&&d.al_&&!d.muerto)?1.3:0),u=.35;for(;u<h;u+=.1){let d=c-n*u,m=l-r*u,v=Ee.z-s*u,g=zp(d,m,v);for(let p=0;p<4&&!g;p++)g=zp(d+zv[p][0],m+zv[p][1],v);if(g)break}u=Math.max(.45,u-.12),Ee.dr+=(u-Ee.dr)*(u<Ee.dr?1-Math.exp(-i*11):1-Math.exp(-i*2.6));let f=Ee.dr;if(Gt.position.set(c-n*f,l-r*f,Math.max(un(c-n*f,l-r*f)+.2,Ee.z-s*f)),ns>.004){let d=ns*.16;Gt.position.x+=(N()-.5)*d,Gt.position.y+=(N()-.5)*d,Gt.position.z+=(N()-.5)*d}Un.set(Gt.position.x+n*30,Gt.position.y+r*30,Gt.position.z+s*30),Gt.lookAt(Un),w.g&&(w.g.visible=Ee.dr>.95)}var Ar,Bv,Dh=1,qp=!pi;function Vh(){let i=innerWidth,e=innerHeight;Dh=Math.min(devicePixelRatio||1,1.5)*Yp,Er.setPixelRatio(Dh),Er.setSize(i,e,!1),Gt.aspect=i/e,Gt.fov=i<e?70:60,Gt.updateProjectionMatrix(),Sn.esc.value=e*Dh/Math.tan(Gt.fov*at/360)*.5,Ar&&(Ar.setPixelRatio(Dh),Ar.setSize(i,e))}var Yp=1,Uh=0,Bp=0,kp=0;function eA(){let i=new tn(4,4,{samples:4,type:Cn});Ar=new eh(Er,i),Ar.addPass(new th($t,Gt)),Bv=new Po(new ie(256,256),.3,.55,.86),Ar.addPass(Bv),Ar.addPass(new nh)}var tA=new Ie,h2=new pt;function nA(){let i=[];for(let o of uc)o.c.x+o.c.y+o.c.z>.02&&i.push([o.p.x,o.p.y,o.p.z,o.c.x*2.4,o.c.y*2.4,o.c.z*2.4,o.p.w]);let e=Et?Et.e.x:w.x,t=Et?Et.e.y:w.y,n=bn((t-97)/12,0,1);Sn.cue.value=n,Oh.intensity=2.5*(1-n)+.5*n,qv.intensity=1.5-.1*n;let r=bn((w.y-140)/14,0,1);Sn.nie.value.set(Dn(Dn(.066,.02,n),.05,r),Dn(Dn(.102,.032,n),.024,r),Dn(Dn(.185,.06,n),.03,r)),Sn.fog.value=Dn(.0085,.017,n),Mn.cielo.visible=t<112,Mn.pasto.visible=t<104,Sn.yo.value.set(e,t,0);let s=Xv.map(o=>[o,wt(o[0]-e,o[1]-t)]).sort((o,a)=>o[1]-a[1]);for(let o=0;i.length<4&&o<4;o++){let[a]=s[o],c=Math.min(3.2,a[3]*.0075)*(.92+.08*Math.sin(Sn.t.value*11+o*3));i.push([a[0],a[1],a[2],c*a[4],c*a[5],c*a[6],11])}dT.forEach((o,a)=>{let c=i[a];o.position.set(c[0],c[1],c[2]),o.color.setRGB(c[3],c[4],c[5]),o.intensity=1,o.distance=c[6]})}function iA(i){let e=innerWidth,t=innerHeight,n=(r,s,o)=>(Un.set(r,s,o+un(r,s)).project(Gt),Un.z>1||Un.z<-1?null:[(Un.x*.5+.5)*e,(.5-Un.y*.5)*t]);Ne("vida").style.width=w.v/w.vm*100+"%",Ne("vtx").textContent=Math.ceil(w.v)+" / "+w.vm;{let r=Wt.find(s=>s.T.jefe&&s.al_&&!s.muerto);Ne("jb").hidden=!r||!!Et,r&&(Ne("jv").style.width=Math.max(0,r.v/r.vm*100)+"%")}Ne("pot").style.opacity=w.pot>0?1:0,Xp>0&&(Xp-=i)<=0&&(Ne("avi").style.opacity=0);for(let r of mc)if(r.t>0){r.t-=i,r.z+=i*1.5;let s=r.t>0&&n(r.x,r.y,r.z);r.el.style.opacity=s?Math.min(1,r.t*2.6):0,s&&(r.el.style.transform=`translate(${s[0]|0}px,${s[1]|0}px) translate(-50%,-50%) scale(${1+Math.max(0,r.t-.7)*3})`)}Tr=Ds();for(let r of Wt)if(r.bv){let s=wt(r.x-w.x,r.y-w.y),o=!r.T.jefe&&(r.v<r.vm||r===Tr)&&s<22&&!Et&&n(r.x,r.y,r.z+(r.T.al||2.05)+.12);r.bv.style.display=o?"":"none",o&&(r.bv.style.transform=`translate(${o[0]|0}px,${o[1]|0}px) translate(-50%,-50%) scale(${bn(7/s,.55,1.15)})`,r.bv.firstChild.style.width=Math.max(0,r.v/r.vm*100)+"%")}Mc[wn].forEach((r,s)=>{let o=ta[s];o.classList.toggle("no",r>0),o.lastChild.textContent=r>0?Math.ceil(r):"",o.style.setProperty("--k",r/zh[wn][s].cd)}),Tr&&!Et?(is.visible=!0,is.position.set(Tr.x,Tr.y,.16),is.scale.setScalar(Tr.r*1.9+.25),is.rotation.z+=i*1.5):is.visible=!1}var is=new rt(new _s(.86,1,40),new dn({color:16734778,transparent:!0,opacity:.75,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}));is.renderOrder=4;is.userData.plano=1;jt.add(is);var kv=0;function sx(i){requestAnimationFrame(sx);let e=Math.min(.05,(i-kv)/1e3||.016);if(kv=i,rA(e),Uh+=e,Bp++,Uh>1.5){let t=Bp/Uh;if(Uh=Bp=0,document.hidden)return;t<38?++kp>=2&&(kp=0,qp?(qp=!1,Vh()):Yp>.55&&(Yp*=.85,Vh())):kp=0,Ne("fps").textContent=Math.round(t)+" FPS"}}function rA(i){if(!w.g)return;let e=Yv?0:i*Wi;Sn.t.value+=e;for(let n=vc.length-1;n>=0;n--){let r=vc[n];r.t-=r.real?i:e,r.t<=0&&(vc.splice(n,1),r.f())}if(Hn?(JT(e),FT(e),yT(e),$T(e)):Hh(w,e,0,!1),ns*=Math.exp(-i*6.5),Av(e,w),Hn)QT(i);else{let n=Math.sin(Sn.t.value*.12)*.35-1.15,r=un(w.x,w.y);Gt.position.set(w.x+Math.cos(n)*3.4,w.y+Math.sin(n)*3.4,r+1.05),Un.set(w.x,w.y,r+(innerWidth<innerHeight?.55:.42)),Gt.lookAt(Un)}let t=0;for(let n of[w,...Wt]){if(t>=24)break;if(n.muerto>.6&&n!==w)continue;let r=n.e*.5*Math.max(.35,1-n.z*.14);na.setMatrixAt(t++,tA.makeScale(r,r,1).setPosition(n.x,n.y,un(n.x,n.y)+.05))}na.count=t,na.instanceMatrix.needsUpdate=!0,Hn&&KT(e),nA(),bp(Er,Et?Et.e.x:w.x,Et?Et.e.y:w.y,un(w.x,w.y)),aA(),iA(i),lA(),cA()}var sA=new I(0,0,1),oA=new I,Vv=new pt;function aA(){for(let i of Fh){let e=un(i.position.x,i.position.y);i.h_=e,i.position.z+=e,i.userData.plano&&(i.q0=i.quaternion.clone(),Vv.setFromUnitVectors(sA,_p(i.position.x,i.position.y,oA)),i.quaternion.premultiply(Vv))}}function cA(){for(let i of Fh)i.position.z-=i.h_,i.q0&&(i.quaternion.copy(i.q0),i.q0=null)}window.requestAnimationFrame;var lA=()=>qp&&Ar?Ar.render():Er.render($t,Gt),ta=[...document.querySelectorAll("#hab button")];ta.forEach((i,e)=>i.addEventListener("pointerdown",t=>{t.preventDefault(),Jv(e)}));async function ox(i){wn=i,document.querySelectorAll("#voc button").forEach((n,r)=>n.classList.toggle("on",r===i)),Ne("dv").textContent=i?"Pega de lejos. Su poder supremo es el V\xF3rtice: se traga a todos y revienta.":"Pega de cerca y aguanta m\xE1s. Su poder supremo es el Terremoto: los lanza por el aire.",zh[i].forEach((n,r)=>{ta[r].innerHTML=Np[n.i]+"<u>"+(r+1)+"</u><s></s>",ta[r].title=n.n,ta[r].setAttribute("aria-label",n.n),ta[r].classList.toggle("su",!!n.su)}),Ne("lh").innerHTML=zh[i].map((n,r)=>`<li${n.su?" class=su":""}>${Np[n.i]}<span>${n.n}</span></li>`).join("");let e=w.g,t=await Zp(["Caballero","MagoNuevo"][i],{voc:i,pose:i?2:0,x:1.6,y:-7.6,a:-at/2+.5,e:1.85});if(wn!==i){$t.remove(t.g);return}e&&$t.remove(e);for(let n in w)delete w[n];Object.assign(w,t,{v:i?210:320,vm:i?210:320}),w.dan=t.dan}var hA=()=>{for(let i of Wt)$t.remove(i.g),i.bv&&i.bv.remove();Wt.length=0,gc.length=0,vc.length=0,rs=null,Wi=1,Ne("jb").hidden=!0};function ax(){qt||zT(),hA(),Ri("",.1);for(let e of Mc)e.fill(0);let i=w.muerto&&ea;if(Object.assign(w,{z:.05,muerto:0,giro:0,an:null,salto:null,carga:null,pot:0,vm:i?w.vm:wn?230:340}),w.v=w.vm,i){[w.x,w.y]=ea,Ee.yaw=ea[2];for(let e of ia)e.hecho?e.q=0:(e.q=void 0,e.on=0,e.al=0,e.e=[])}else{for(let e of ia)e.q=void 0,e.on=0,e.al=0,e.hecho=0,e.e=[];for(let e of tx)e.d=0;ea=[1.6,-7.6,at/2],w.x=1.6,w.y=-7.6,Ee.yaw=at/2+.12,jp=0,Ps=1,Nh=0,ra=1,Cs=0,Mn.tapa.rotation.x=0}if(w.a=Ee.yaw,Ee.pit=.14,Ee.x=w.x,Ee.y=w.y,Ee.z=un(w.x,w.y)+1.6,Ne("menu").hidden=!0,Ne("fin").hidden=!0,Ne("ui").hidden=!1,Hn=!0,Rv(),dc("pueblo"),!pi)try{let e=di.requestPointerLock();e&&e.catch&&e.catch(()=>0)}catch{}li&&$t.remove(li.g),li=null,Zp(["MagoNuevo","Caballero"][wn],{voc:1-wn,pose:wn?0:2,x:-2.2,y:3.6,a:-at/2,e:1.85}).then(e=>{li=e})}function uA(){w.muerto||(w.gano=1,document.exitPointerLock&&document.exitPointerLock(),Ne("fin").querySelector("h1").textContent="\xA1Venciste!",Ne("fin").querySelector("p").textContent="Limpiaste el valle y la cueva: "+jp+" vencidos, nivel "+Ps+(ra>1?" y con el Arma del Alba.":". Qued\xF3 un cofre sin abrir en el c\xEDrculo de piedras\u2026"),Ne("otra").textContent="Jugar otra vez",Ne("fin").hidden=!1,ea=null,dc("pueblo"))}Ne("jugar").onclick=ax;Ne("otra").onclick=ax;Ne("cambia").onclick=()=>{Hn=!1,Ne("fin").hidden=!0,Ne("ui").hidden=!0,Ne("menu").hidden=!1;for(let i of Wt)$t.remove(i.g),i.bv&&i.bv.remove();Wt.length=0,w.muerto=0,w.giro=0,w.an=null,w.x=1.6,w.y=-7.6,w.z=.05};document.querySelectorAll("#voc button").forEach((i,e)=>i.onclick=()=>ox(e));Ne("clic").onclick=()=>{try{di.requestPointerLock()}catch{}};addEventListener("resize",Vh);(async()=>{try{wv($t,Sn,un),await Promise.all([Sp($t,Sn,Wv,i=>Ne("bar").style.width=i*88+"%",Er,pi),ts("Caballero")]),Xv=_h().lam,await ox(0),Ne("bar").style.width="100%",pi||eA(),Vh(),Er.compile($t,Gt),Ne("carga").hidden=!0,Ne("menu").hidden=!1,requestAnimationFrame(sx),ts("MagoNuevo"),ts("esqueleto").then(()=>ts("caido")).then(()=>ts("golem")).then(()=>ts("guardian")).then(()=>ts("senor"))}catch(i){console.error(i),Ne("cer").textContent="No se pudo cargar. Revisa tu conexi\xF3n y vuelve a abrir la p\xE1gina."}})();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
