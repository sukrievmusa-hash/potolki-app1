import {dist,fmt,wlen,angleAt,bbox,ray,area} from './geo.js';
import {K,V,itemLen} from './data.js';
export const DARK={bg:'none',fill:'var(--fl)',wall:'var(--tx)',dot:'var(--bl)',txt:'var(--tx)',lab:'var(--pn)',ang:'var(--mu)',it:'var(--tx)',acc:'var(--bl)',ltx:'var(--on)',line:'var(--bl)',win:'var(--win)',winl:'var(--tx)'};
export const LIGHT={bg:'#fff',fill:'#fff',wall:'#241d17',dot:'none',txt:'#241d17',lab:'#fff',ang:'#8b8074',it:'#3a3028',acc:'#a9521c',ltx:'#fff',line:'#d08a4e',win:'#f3dcc6',winl:'#a9521c'};
const f=v=>v.toFixed(1);
export function label(x,y,s,o={}){const w=s.length*(o.fs||11)*.6+12,h=(o.fs||11)+8;
 return `<g ${o.at||''} ${o.at?'style="cursor:pointer"':''}>${o.at?`<rect x="${f(x-w/2-8)}" y="${f(y-h/2-9)}" width="${f(w+16)}" height="${h+18}" fill="transparent"/>`:''}<rect x="${f(x-w/2)}" y="${f(y-h/2)}" width="${f(w)}" height="${h}" rx="${h/2}" fill="${o.bg||'none'}"/><text x="${f(x)}" y="${f(y+(o.fs||11)*.36)}" text-anchor="middle" font-size="${o.fs||11}" font-weight="600" fill="${o.c||'var(--on)'}">${s}</text></g>`}
export function sym(t,R,c,ac='var(--bl)'){const C=(r,x='')=>`<circle r="${f(r)}" fill="none" stroke="${c}" stroke-width="1.4" ${x}/>`;R=Math.max(R,4);
 switch(t){
 case'gx53':return C(R)+`<circle r="${f(R*.42)}" fill="${ac}"/>`;
 case'surf':return`<circle r="${f(R)}" fill="${ac}" fill-opacity=".2" stroke="${c}" stroke-width="2.4"/>`;
 case'mr16':return C(R)+`<circle cx="${f(R*.12)}" r="${f(R*.5)}" fill="${ac}" fill-opacity=".35" stroke="${c}"/><path d="M${f(R*.62)} 0H${f(R)}" stroke="${c}"/>`;
 case'dbl':return`<rect x="${f(-R)}" y="${f(-R*.53)}" width="${f(2*R)}" height="${f(R*1.06)}" rx="${f(R*.3)}" fill="none" stroke="${c}" stroke-width="1.4"/><circle cx="${f(-R*.47)}" r="${f(R*.3)}" fill="${ac}" fill-opacity=".35" stroke="${c}"/><circle cx="${f(R*.47)}" r="${f(R*.3)}" fill="${ac}" fill-opacity=".35" stroke="${c}"/>`;
 case'chand':{let s=C(R*.74);for(let i=0;i<6;i++){const a=i*Math.PI/3+Math.PI/6;s+=`<circle cx="${f(Math.cos(a)*R*.74)}" cy="${f(Math.sin(a)*R*.74)}" r="${f(Math.max(2,R*.2))}" fill="${ac}" stroke="${c}" stroke-width="1.2"/>`}return s+`<path d="M${f(-R*.24)} 0H${f(R*.24)}M0 ${f(-R*.24)}V${f(R*.24)}" stroke="${c}" stroke-width="1.4"/>`}
 case'pend':return C(R)+C(R*.62)+C(R*.25);
 case'panel':return`<rect x="${f(-R)}" y="${f(-R)}" width="${f(2*R)}" height="${f(2*R)}" fill="${ac}" fill-opacity=".2" stroke="${c}" stroke-width="1.6"/><rect x="${f(-R*.8)}" y="${f(-R*.8)}" width="${f(1.6*R)}" height="${f(1.6*R)}" fill="none" stroke="${c}" stroke-width=".8"/>`;
 case'trl':return`<circle r="${f(R)}" fill="${c}"/><circle r="${f(R*.45)}" fill="${ac}"/>`;
 case'vent':return C(R)+[-.4,0,.4].map(k=>`<path d="M${f(-R*.7)} ${f(R*k)}H${f(R*.7)}" stroke="${c}"/>`).join('');
 case'fire':return C(R)+`<circle r="${f(R*.55)}" fill="none" stroke="#ef4444" stroke-dasharray="2 2"/><circle r="${f(R*.18)}" fill="#ef4444"/>`;
 case'pipe':return`<circle r="${f(R)}" fill="#9aa0ad" stroke="${c}"/>`}
 return''}
export function icon(t){const k=K[t];if(k.lin){const h={trin:3,tron:4,l35:4,l50:6,niche:7,corn:7}[t];return`<svg width="30" height="30" viewBox="-15 -15 30 30"><rect x="-12" y="${-h/2}" width="24" height="${h}" rx="1.5" fill="${t[0]==='t'?'var(--tx)':t[0]==='l'?'var(--bl)':'none'}" stroke="var(--tx)"/>${t==='niche'?'<path d="M-12 0H12" stroke="var(--tx)" stroke-dasharray="3 2"/>':t==='corn'?'<path d="M-12 0H12" stroke="var(--tx)"/>':''}</svg>`}
 return`<svg width="30" height="30" viewBox="-15 -15 30 30">${sym(t,t==='pipe'?9:11,'var(--tx)')}</svg>`}
export function fitView(pts,w,h,pad=[46,46,46,46]){const b=bbox(pts),k=Math.min((w-pad[1]-pad[3])/b.w,(h-pad[0]-pad[2])/b.h);return{k,ox:pad[3]+(w-pad[1]-pad[3]-b.w*k)/2-b.x0*k,oy:pad[0]+(h-pad[0]-pad[2]-b.h*k)/2-b.y0*k}}
export const winPts=(pts,w)=>{const a=pts[w.wall],b=pts[(w.wall+1)%pts.length],l=dist(a,b),u=[(b[0]-a[0])/l,(b[1]-a[1])/l];return{a:[a[0]+u[0]*w.off,a[1]+u[1]*w.off],b:[a[0]+u[0]*(w.off+w.w),a[1]+u[1]*(w.off+w.w)],u,n:[u[1],-u[0]],l}};
// размеры выбранного предмета до стен: [{p,q,val,sx,sy}] sx/sy – куда ехать при увеличении
export function dims(pts,o){const out=[],add=(x,y,dx,dy)=>{const d=ray(pts,x,y,dx,dy);if(isFinite(d)&&d>.5)out.push({p:[x,y],q:[x+dx*d,y+dy*d],val:d,sx:-dx,sy:-dy})};
 if(K[o.t].lin){const h=Math.abs(o.y1-o.y2)<.6,v=Math.abs(o.x1-o.x2)<.6;if(!h&&!v)return out;const mx=(o.x1+o.x2)/2,my=(o.y1+o.y2)/2;
  if(h){add(Math.min(o.x1,o.x2),my,-1,0);add(Math.max(o.x1,o.x2),my,1,0);add(mx,my,0,-1);add(mx,my,0,1)}else{add(mx,Math.min(o.y1,o.y2),0,-1);add(mx,Math.max(o.y1,o.y2),0,1);add(mx,my,-1,0);add(mx,my,1,0)}}
 else{add(o.x,o.y,0,-1);add(o.x,o.y,1,0);add(o.x,o.y,0,1);add(o.x,o.y,-1,0)}return out}
export function drawItem(o,S,k,T,sel){const c=sel?T.acc:T.it,g=K[o.t];
 if(!g.lin){const[x,y]=S(o.x,o.y);return`<g transform="translate(${f(x)} ${f(y)}) rotate(${o.r||0})">${sym(o.t,(o.d||g.d)*k/2,c,T.acc)}</g>`}
 const a=S(o.x1,o.y1),b=S(o.x2,o.y2),L=dist(a,b),an=Math.atan2(b[1]-a[1],b[0]-a[0])*180/Math.PI,h=Math.max(g.d*k,4),fill=o.t[0]==='t'?c:o.t[0]==='l'?T.line+'" fill-opacity=".4':T.acc+'" fill-opacity=".2';
 return`<g transform="translate(${f(a[0])} ${f(a[1])}) rotate(${an.toFixed(2)})"><rect x="0" y="${f(-h/2)}" width="${f(L)}" height="${f(h)}" rx="1.5" fill="${fill}" stroke="${c}" stroke-width="1.2"/>${o.t[0]!=='t'?`<path d="M2 0H${f(L-2)}" stroke="${c}" stroke-width="1" ${o.t==='corn'?'':'stroke-dasharray="4 3"'}/>`:''}</g>`}
export function drawWin(pts,w,S,k,T,sel){const p=winPts(pts,w),t=Math.max(9/k,14),A=S(p.a[0]+p.n[0]*t*.75,p.a[1]+p.n[1]*t*.75),B=S(p.b[0],p.b[1]),ang=Math.atan2(p.u[1],p.u[0])*180/Math.PI,L=w.w*k,h=t*k;
 return`<g transform="translate(${f(A[0])} ${f(A[1])}) rotate(${ang.toFixed(2)})"><rect width="${f(L)}" height="${f(h)}" fill="${T.win}" stroke="${sel?T.acc:T.winl}" stroke-width="${sel?2:1.2}"/><path d="M0 ${f(h/2)}H${f(L)}" stroke="${sel?T.acc:T.winl}"/></g>`}
export function drawRoom(r,v,S,k,T,o={}){const p=r.pts,n=p.length;let s='';
 const P=p.map(q=>S(...q)),path='M'+P.map(q=>f(q[0])+' '+f(q[1])).join('L')+'Z';
 s+=`<path d="${path}" fill="${o.fill||T.fill}" stroke="${T.wall}" stroke-width="${o.sw||2}" stroke-linejoin="round"/>`;
 if(o.selWall!=null){const a=P[o.selWall],b=P[(o.selWall+1)%n];s+=`<path d="M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}" stroke="${T.acc}" stroke-width="3.5"/>`}
 for(const w of r.windows)s+=drawWin(p,w,S,k,T,o.selWin===w.id);
 s+=`<g opacity="${o.fade?.4:1}">`+v.items.map(i=>drawItem(i,S,k,T,o.selItem===i.id||!!o.sels?.includes(i.id))).join('');
 if(!o.mini)for(const i of v.items)if(K[i.t].lin&&i.id!==o.selItem&&itemLen(i)*k>34){const a=S(i.x1,i.y1),b=S(i.x2,i.y2),L=dist(a,b),nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L,sg=(ny<-.01||(Math.abs(ny)<.01&&nx<0))?-1:1;s+=label((a[0]+b[0])/2+nx*15*sg,(a[1]+b[1])/2+ny*14*sg,fmt(itemLen(i)),{c:T.txt,bg:T.lab,fs:o.fs,at:o.edit?`data-lab="len:${i.id}"`:''})}
 s+='</g>';if(o.mini)return s;
 for(let i=0;i<n;i++){const a=angleAt(p,i);if(Math.abs(a-90)>.6&&Math.abs(a-270)>.6){const b=P[i],q=P[(i-1+n)%n],c=P[(i+1)%n];let ux=(q[0]-b[0])/dist(q,b)+(c[0]-b[0])/dist(c,b),uy=(q[1]-b[1])/dist(q,b)+(c[1]-b[1])/dist(c,b),l=Math.hypot(ux,uy);if(l<.05)continue;if(a>180){ux=-ux;uy=-uy}s+=`<text x="${f(b[0]+ux/l*20)}" y="${f(b[1]+uy/l*20+4)}" font-size="10" text-anchor="middle" fill="${T.ang}">${Math.round(a)}°</text>`}}
 for(const w of r.windows){const q=winPts(p,w),m=S((q.a[0]+q.b[0])/2-q.n[0]*1,(q.a[1]+q.b[1])/2-q.n[1]*1),t=`${fmt(w.w)}${w.type==='floor'?' в пол':w.type==='door'?' дверь':' окно'}`,off=Math.abs(q.n[0])*(t.length*3.4+12)+Math.abs(q.n[1])*17;s+=label(m[0]-q.n[0]*off,m[1]-q.n[1]*off,t,{bg:T.acc,c:T.ltx,fs:10})}
 for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],L=dist(a,b);if(L<16)continue;const nx=(b[1]-a[1])/L,ny=-(b[0]-a[0])/L,hw=r.windows.some(w=>w.wall===i&&Math.abs(w.off+w.w/2-wlen(p,i)/2)<w.w/2+20),of=(hw?14*k*.75+6:0)+Math.abs(nx)*21+Math.abs(ny)*15;s+=label((a[0]+b[0])/2+nx*of,(a[1]+b[1])/2+ny*of,fmt(wlen(p,i)),{c:T.txt,bg:T.lab,fs:o.fs,at:o.edit?`data-lab="wall:${i}"`:''})}
 if(o.nums)for(let i=0;i<n;i++){const a=P[i],b=P[(i+1)%n],L=dist(a,b);if(L<46)continue;const t=r.windows.some(w=>w.wall===i)?.12+10/L:.5,nx=(b[1]-a[1])/L,ny=-(b[0]-a[0])/L,x=a[0]+(b[0]-a[0])*t-nx*17,y=a[1]+(b[1]-a[1])*t-ny*17;s+=`<circle cx="${f(x)}" cy="${f(y)}" r="9" fill="${T.lab}" stroke="${T.ang}"/><text x="${f(x)}" y="${f(y+3.6)}" text-anchor="middle" font-size="10.5" font-weight="700" fill="${T.ang}">${i+1}</text>`}
 if(T.dot!=='none')for(const q of P)s+=`<rect x="${f(q[0]-(o.big?5.5:3.5))}" y="${f(q[1]-(o.big?5.5:3.5))}" width="${o.big?11:7}" height="${o.big?11:7}" rx="${o.big?3:2}" fill="${T.dot}"/>`;
 return s}
export function planSVG(r,v,w,h,T=LIGHT,mini){const z=fitView(r.pts,w,h,mini?[12,12,12,12]:[42,48,42,48]),S=(x,y)=>[x*z.k+z.ox,y*z.k+z.oy];
 return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" font-family="Manrope,Arial,sans-serif">${T.bg!=='none'?`<rect width="${w}" height="${h}" fill="${T.bg}"/>`:''}${drawRoom(r,v,S,z.k,T,{mini,nums:T.nums,fs:12.5,sw:mini?1.4:1.6})}</svg>`}
