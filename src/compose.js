// Готовый потолок по ответам: стиль света, норма яркости, окна и шторы. Возвращает предметы, полотно и профиль.
import {area,bbox,inside,valid,wlen,perim,R1} from './geo.js';
import {K,uid,watt,FLOATW} from './data.js';
import * as SM from './smart.js';
export const STYLES={spots:['Только споты','Ровный свет без люстры'],classic:['Люстра и споты','Люстра в центре, споты вокруг'],lines:['Световые линии','Свет полосами, современно'],track:['Магнитный трек','Чёрный трек, свет можно двигать'],float:['Парящий','Светится по краю, споты в центре'],shadow:['Теневой, чёрный свет','Чёрный зазор и чёрные светильники']};
export const LOOK={spots:{tex:'mat',prof:'wall'},classic:{tex:'satin',prof:'wall'},lines:{tex:'mat',prof:'shadow'},track:{tex:'mat',prof:'shadow'},float:{tex:'gloss',prof:'float'},shadow:{tex:'mat',prof:'shadow'}};
// самый длинный отрезок внутри комнаты на высоте c, с отступом от стен
function chord(pts,hor,c,gap){const b=bbox(pts),a0=hor?b.x0:b.y0,len=hor?b.w:b.h;let best=null,s=null;for(let i=1;i<=len;i++){const t=a0+i-.5,ok=i<len&&(hor?inside(pts,t,c):inside(pts,c,t));if(ok)s??=t;else if(s!=null){if(!best||t-s>best[1]-best[0])best=[s,t];s=null}}
 if(!best||best[1]-best[0]-2*gap<60)return null;const[x,y]=[Math.round(best[0]+gap),Math.round(best[1]-gap)];return hor?{x1:x,y1:R1(c),x2:y,y2:R1(c)}:{x1:R1(c),y1:x,x2:R1(c),y2:y}}
const bars=(pts,n,gap)=>{const b=bbox(pts),hor=b.w>=b.h,o=hor?b.y0:b.x0,w=hor?b.h:b.w,l=[];for(let i=0;i<n;i++){const q=chord(pts,hor,o+w*(i+.5)/n,gap);if(q)l.push(q)}return l};
const len=l=>l.reduce((s,q)=>s+Math.hypot(q.x2-q.x1,q.y2-q.y1),0)/100;
// контур комнаты, сдвинутый внутрь
function ring(pts,d){const n=pts.length,p=pts.map((b,i)=>{const a=pts[(i-1+n)%n],c=pts[(i+1)%n],la=Math.hypot(b[0]-a[0],b[1]-a[1]),lb=Math.hypot(c[0]-b[0],c[1]-b[1]),u=[(b[0]-a[0])/la,(b[1]-a[1])/la],v=[(c[0]-b[0])/lb,(c[1]-b[1])/lb],k=1+u[0]*v[0]+u[1]*v[1];return[Math.round(b[0]+(-u[1]-v[1])*d/k),Math.round(b[1]+(u[0]+v[0])*d/k)]});
 return valid(p)&&p.every(q=>inside(pts,...q))&&p.every((q,i)=>wlen(p,i)>40)?p.map((q,i)=>({x1:q[0],y1:q[1],x2:p[(i+1)%n][0],y2:p[(i+1)%n][1]})):null}
// карниз вдоль стен с окнами
export function curtains(r,t){const n=r.pts.length,out=[],w=new Set(r.windows.filter(q=>q.type!=='door').map(q=>q.wall)),d=t==='niche'?8:6;
 for(const i of w){const a=r.pts[i],b=r.pts[(i+1)%n],l=wlen(r.pts,i),u=[(b[0]-a[0])/l,(b[1]-a[1])/l],at=s=>[R1(a[0]+u[0]*s-u[1]*d),R1(a[1]+u[1]*s+u[0]*d)],p=at(4),q=at(l-4);if(l>40)out.push({id:uid(),t,x1:p[0],y1:p[1],x2:q[0],y2:q[1]})}return out}
export function compose(r,{use='living',level='norm',style='spots',curtain=''}={}){const pts=r.pts,lx=SM.target(use,level),W=lx*area(pts)/SM.USE/SM.LM,items=[],pt=(t,x,y,b)=>items.push({id:uid(),t,x,y,r:0,...(b?{b:1}:{})}),line=(t,q)=>items.push({id:uid(),t,...q});let c=null;
 if(style==='classic'){c=SM.centre(pts);pt('chand',Math.round(c[0]),Math.round(c[1]))}
 if(style==='lines'){const w=K.l50.wm,op=(area(pts)>10?[2,3,4]:[1,2]).map(n=>bars(pts,n,50)).filter(l=>l.length);const rg=ring(pts,60);if(rg)op.push(rg);op.sort((a,b)=>Math.abs(len(a)*w-W*1.05)-Math.abs(len(b)*w-W*1.05));for(const q of op[0]||[])line('l50',q)}
 else if(style==='track'){const need=Math.max(3,Math.ceil(W/K.trl.w));let l=[];for(let n=1;n<=4;n++){l=bars(pts,n,40);if(l.length&&len(l)*100/need>=35)break}
  const all=len(l)||1;for(const q of l){line('trin',q);const s=Math.hypot(q.x2-q.x1,q.y2-q.y1)/100,k=Math.max(2,Math.round(need*s/all));for(let i=0;i<k;i++){const t=(i+.5)/k;pt('trl',R1(q.x1+(q.x2-q.x1)*t),R1(q.y1+(q.y2-q.y1)*t))}}}
 if(!items.some(o=>K[o.t].lin)){const t=style==='shadow'?'surf':'gx53',extra=c?K.chand.w:style==='float'?perim(pts)*FLOATW:0;for(const[x,y]of SM.layout(pts,SM.need(pts,lx,K[t].w,extra),c))pt(t,x,y,style==='shadow')}
 if(curtain)items.push(...curtains(r,curtain));
 return{items,...LOOK[style],lx,x:SM.lux(items.reduce((s,o)=>s+watt(o),0)+(style==='float'?perim(pts)*FLOATW:0),pts)}}
// стена, которая смотрит в нужную сторону плана
export function sideWall(pts,s){const N={top:[0,-1],right:[1,0],bottom:[0,1],left:[-1,0]}[s];let b=-1,bl=0;pts.forEach((a,i)=>{const c=pts[(i+1)%pts.length],l=wlen(pts,i);if(((c[1]-a[1])*N[0]-(c[0]-a[0])*N[1])/l>.9&&l>bl){b=i;bl=l}});return b}
export const READY=[['Гостиная',[500,400],'living','classic',['top'],'niche'],['Спальня',[400,350],'bed','float',['left'],'niche'],['Кухня',[400,300],'kitchen','lines',['top'],'corn'],['Кабинет',[350,300],'study','shadow',['top'],'corn'],['Студия',[700,450],'living','track',['left'],'niche'],['Коридор',[450,150],'hall','spots',[],'']];
