// rasteriza triangulos en el plano uv: guarda triangulo y baricentricas de cada pixel
#include <math.h>
void ras(int N,int nt,const float*uv,const int*ix,int*T,float*B){ for(int i=0;i<N*N;i++)T[i]=-1; for(int t=0;t<nt;t++){ float X[3],Y[3]; for(int k=0;k<3;k++){X[k]=uv[2*ix[3*t+k]]*N-.5f;Y[k]=uv[2*ix[3*t+k]+1]*N-.5f;}
 float d=(X[1]-X[0])*(Y[2]-Y[0])-(X[2]-X[0])*(Y[1]-Y[0]); if(fabsf(d)<1e-9f)continue; int x0=ceilf(fminf(X[0],fminf(X[1],X[2]))-.5f),x1=floorf(fmaxf(X[0],fmaxf(X[1],X[2]))+.5f),y0=ceilf(fminf(Y[0],fminf(Y[1],Y[2]))-.5f),y1=floorf(fmaxf(Y[0],fmaxf(Y[1],Y[2]))+.5f); if(x0<0)x0=0;if(y0<0)y0=0;if(x1>=N)x1=N-1;if(y1>=N)y1=N-1;
 for(int y=y0;y<=y1;y++)for(int x=x0;x<=x1;x++){ float a=((X[1]-x)*(Y[2]-y)-(X[2]-x)*(Y[1]-y))/d,b=((X[2]-x)*(Y[0]-y)-(X[0]-x)*(Y[2]-y))/d,c=1-a-b; float m=fminf(a,fminf(b,c)); if(m<-.0005f)continue; int p=y*N+x; T[p]=t;B[3*p]=a;B[3*p+1]=b;B[3*p+2]=c; } } }
