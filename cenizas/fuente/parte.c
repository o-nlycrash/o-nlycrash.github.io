#include <stdlib.h>
#include <math.h>
typedef struct{float w;int a,b;}E; static int cmp(const void*x,const void*y){float d=((E*)x)->w-((E*)y)->w;return d<0?-1:d>0;}
static int fi(int*p,int x){while(p[x]!=x){p[x]=p[p[x]];x=p[x];}return x;}
void parte(int n,int m,const int*a,const int*b,const float*w,float k,int mi,int*out){E*e=malloc(m*sizeof(E));for(int i=0;i<m;i++){e[i].w=w[i];e[i].a=a[i];e[i].b=b[i];}qsort(e,m,sizeof(E),cmp);int*p=malloc(n*4),*s=malloc(n*4);float*t=malloc(n*4);for(int i=0;i<n;i++){p[i]=i;s[i]=1;t[i]=k;}
for(int i=0;i<m;i++){int x=fi(p,e[i].a),y=fi(p,e[i].b);if(x!=y&&e[i].w<=t[x]&&e[i].w<=t[y]){if(s[x]<s[y]){int q=x;x=y;y=q;}p[y]=x;s[x]+=s[y];t[x]=e[i].w+k/s[x];}}
for(int q=mi/8;q<=mi;q*=2)for(int i=0;i<m;i++){int x=fi(p,e[i].a),y=fi(p,e[i].b);if(x!=y&&(s[x]<q||s[y]<q)){if(s[x]<s[y]){int z=x;x=y;y=z;}p[y]=x;s[x]+=s[y];}}
for(int i=0;i<n;i++)out[i]=fi(p,i);free(e);free(p);free(s);free(t);}
