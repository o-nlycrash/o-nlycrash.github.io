#include <math.h>
// proyeccion ortografica con profundidad; out = indice de texel (1024) o -1, z = profundidad, nz = sombra
void ras(int nt,const double*p,const double*uv,const int*ix,int S,double x0,double y1,double e,int*out,float*z){for(int i=0;i<S*S;i++){out[i]=-1;z[i]=-1e9;}
for(int t=0;t<nt;t++){const double*A=p+3*ix[3*t],*B=p+3*ix[3*t+1],*C=p+3*ix[3*t+2];const double*a=uv+2*ix[3*t],*b=uv+2*ix[3*t+1],*c=uv+2*ix[3*t+2];double ax=(A[0]-x0)*e,ay=(y1-A[1])*e,bx=(B[0]-x0)*e,by=(y1-B[1])*e,cx=(C[0]-x0)*e,cy=(y1-C[1])*e;double d=(bx-ax)*(cy-ay)-(cx-ax)*(by-ay);if(d>=0)continue;
int X0=fmax(0,floor(fmin(ax,fmin(bx,cx)))),X1=fmin(S-1,ceil(fmax(ax,fmax(bx,cx)))),Y0=fmax(0,floor(fmin(ay,fmin(by,cy)))),Y1=fmin(S-1,ceil(fmax(ay,fmax(by,cy))));
for(int y=Y0;y<=Y1;y++)for(int x=X0;x<=X1;x++){double u=((x+.5-ax)*(cy-ay)-(cx-ax)*(y+.5-ay))/d,v=((bx-ax)*(y+.5-ay)-(x+.5-ax)*(by-ay))/d,w=1-u-v;if(u<-1e-6||v<-1e-6||w<-1e-6)continue;double q=w*A[2]+u*B[2]+v*C[2];if(q>z[y*S+x]){z[y*S+x]=q;int U=(int)((w*a[0]+u*b[0]+v*c[0])*1024),V=(int)((w*a[1]+u*b[1]+v*c[1])*1024);U=U<0?0:U>1023?1023:U;V=V<0?0:V>1023?1023:V;out[y*S+x]=V*1024+U;}}}}
