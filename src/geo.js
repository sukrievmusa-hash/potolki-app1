export const R1=v=>Math.round(v*10)/10;
export const fmt=(v,d=1)=>{const p=10**d;return String(Math.round(v*p)/p).replace('.',',')};
export const fmt2=v=>v.toFixed(2).replace('.',',');
export const money=v=>String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g,' ');
export const num=s=>{const v=parseFloat(String(s).replace(/\s/g,'').replace(',','.'));return isFinite(v)?v:NaN};
export const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
export const sarea=p=>{let s=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length];s+=a[0]*b[1]-b[0]*a[1]}return s/2};
export const area=p=>Math.abs(sarea(p))/1e4;
export const perim=p=>p.reduce((s,a,i)=>s+dist(a,p[(i+1)%p.length]),0)/100;
export const wlen=(p,i)=>dist(p[i],p[(i+1)%p.length]);
export function bbox(p){let a=1e9,b=1e9,c=-1e9,d=-1e9;for(const[x,y]of p){a=Math.min(a,x);b=Math.min(b,y);c=Math.max(c,x);d=Math.max(d,y)}return{x0:a,y0:b,x1:c,y1:d,w:c-a,h:d-b}}
export function normalize(p){p=p.map(q=>[R1(q[0]),R1(q[1])]);return sarea(p)<0?[p[0],...p.slice(1).reverse()]:p}
// внутренний угол в вершине i (контур по часовой на экране, y вниз)
export function angleAt(p,i){const n=p.length,a=p[(i-1+n)%n],b=p[i],c=p[(i+1)%n];
 const u=Math.atan2(a[1]-b[1],a[0]-b[0]),v=Math.atan2(c[1]-b[1],c[0]-b[0]);let d=(u-v)*180/Math.PI;d=((d%360)+360)%360;return d}
export function inside(p,x,y){let r=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[c,d]=p[j];if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)r=!r}return r}
export function segX(a,b,c,d){const o=(p,q,r)=>(q[0]-p[0])*(r[1]-p[1])-(q[1]-p[1])*(r[0]-p[0]);
 return o(a,b,c)*o(a,b,d)<-1e-6&&o(c,d,a)*o(c,d,b)<-1e-6}
export function valid(p){const n=p.length;if(n<3||area(p)<.05)return false;
 for(let i=0;i<n;i++){if(wlen(p,i)<1)return false;for(let j=i+1;j<n;j++)if(segX(p[i],p[(i+1)%n],p[j],p[(j+1)%n]))return false}return true}
export function centroid(p){let x=0,y=0,s=0;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],c=a[0]*b[1]-b[0]*a[1];s+=c;x+=(a[0]+b[0])*c;y+=(a[1]+b[1])*c}
 const c=[x/(3*s),y/(3*s)];if(inside(p,...c))return c;
 const b=bbox(p);let best=c,bd=-1;for(let i=1;i<12;i++)for(let j=1;j<12;j++){const q=[b.x0+b.w*i/12,b.y0+b.h*j/12];if(inside(p,...q)){const d=edgeDist(p,...q);if(d>bd){bd=d;best=q}}}return best}
export function nearSeg(x,y,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy||1;let t=((x-a[0])*dx+(y-a[1])*dy)/l;t=Math.max(0,Math.min(1,t));const q=[a[0]+dx*t,a[1]+dy*t];return{d:Math.hypot(x-q[0],y-q[1]),t,q}}
export function edgeDist(p,x,y){let m=1e9;for(let i=0;i<p.length;i++)m=Math.min(m,nearSeg(x,y,p[i],p[(i+1)%p.length]).d);return m}
export function ray(p,x,y,dx,dy){let m=Infinity;for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],ex=b[0]-a[0],ey=b[1]-a[1],D=dx*ey-dy*ex;if(Math.abs(D)<1e-9)continue;
 const t=((a[0]-x)*ey-(a[1]-y)*ex)/D,u=((a[0]-x)*dy-(a[1]-y)*dx)/D;if(t>=-1e-6&&u>=-1e-6&&u<=1+1e-6)m=Math.min(m,Math.max(0,t))}return m}
// изменить длину стены: угол едет вдоль стены, соседние стены едут вместе, длину «съедает» параллельная стена
export function setWall(p,i,L){const n=p.length,a=p[i],b=p[(i+1)%n],l=dist(a,b),ux=(b[0]-a[0])/l,uy=(b[1]-a[1])/l,dx=ux*(L-l),dy=uy*(L-l);
 const tryN=cnt=>{const q=p.map(v=>[...v]);for(let k=1;k<=cnt;k++){const v=q[(i+k)%n];v[0]+=dx;v[1]+=dy}return q};
 for(let k=1;k<n-1;k++){const c=p[(i+k)%n],d=p[(i+k+1)%n],m=dist(c,d),cr=Math.abs(ux*(d[1]-c[1])-uy*(d[0]-c[0]))/m;
  if(cr<.02){const q=tryN(k);if(valid(q)&&(q[(i+k+1)%n][0]-q[(i+k)%n][0])*(d[0]-c[0])+(q[(i+k+1)%n][1]-q[(i+k)%n][1])*(d[1]-c[1])>0)return q;return null}}
 const q=tryN(1);return valid(q)?q:null}
// подогнать контур под длину диагонали, сохраняя длины стен
export function setDiag(p,diags,k,val){const n=p.length,q=p.map(v=>[...v]),C=p.map((_,i)=>[i,(i+1)%n,wlen(p,i)]);
 diags.forEach((d,j)=>{if(j===k||d.fixed)C.push([d.a,d.b,j===k?val:d.fixed])});
 for(let it=0;it<20000;it++){let e=0;for(const[a,b,L]of C){const A=q[a],B=q[b],l=dist(A,B)||1e-6,f=(l-L)/l/2;e=Math.max(e,Math.abs(l-L));const x=(B[0]-A[0])*f,y=(B[1]-A[1])*f;A[0]+=x;A[1]+=y;B[0]-=x;B[1]-=y}if(e<.02)break;if(it==19999&&e>.3)return null}
 // выровнять: первая стена сохраняет направление, первый угол на месте
 const t=Math.atan2(p[1][1]-p[0][1],p[1][0]-p[0][0])-Math.atan2(q[1][1]-q[0][1],q[1][0]-q[0][0]),c=Math.cos(t),s=Math.sin(t),o=[...q[0]];
 const r=q.map(v=>{const x=v[0]-o[0],y=v[1]-o[1];return[p[0][0]+x*c-y*s,p[0][1]+x*s+y*c]});return valid(r)?r:null}
export const shapes={rect:(w,h)=>[[0,0],[w,0],[w,h],[0,h]],L:(w,h,a,b)=>[[0,0],[w,0],[w,h-b],[w-a,h-b],[w-a,h],[0,h]],cut:(w,h,a,b)=>[[0,0],[w,0],[w,h],[a,h],[0,h-b]]};
