// Умный свет: сколько светильников нужно по норме освещённости и как их ровно расставить в контуре комнаты.
import {area,bbox,inside,centroid,nearSeg,R1} from './geo.js';
// нормы: СП 52.13330 / СанПиН 1.2.3685-21 (жилые 150, кабинет 300), кухня и детская 200, коридор и санузел с запасом 100 лк
export const ROOMS={living:['Гостиная, зал',150],bed:['Спальня',150],kitchen:['Кухня',200],kids:['Детская',200],study:['Кабинет',300],hall:['Коридор, прихожая',100],bath:['Ванная, туалет',100]};
export const LEVELS={soft:['Уютно',.75],norm:['Норма',1],bright:['Ярко',1.35]};
export const LM=80,USE=.6;   // LED ≈ 80 лм с ватта; до пола с учётом стен и запаса доходит ≈ 60 %
export const target=(type,level)=>Math.round(ROOMS[type][1]*LEVELS[level][1]);
export const lux=(watts,pts)=>Math.round(watts*LM*USE/area(pts));
export const centre=pts=>{const c=centroid(pts),b=bbox(pts);return inside(pts,c[0],c[1])?c:[b.x0+b.w/2,b.y0+b.h/2]};
export const need=(pts,lx,lampW,extraW=0)=>Math.max(extraW?4:pts.length&&area(pts)<3?1:2,Math.ceil((lx*area(pts)/USE-extraW*LM)/(lampW*LM)-1e-6));
const wallDist=(pts,p)=>Math.min(...pts.map((a,i)=>nearSeg(p[0],p[1],a,pts[(i+1)%pts.length]).d));
// сетка с отступом от стены в половину шага; выбираем ту, где число ближе к нужному и ячейки ближе к квадрату
export function layout(pts,n,hole){const b=bbox(pts);let best=null;
 for(let c=1;c<=14;c++)for(let r=1;r<=14;r++){const sx=b.w/c,sy=b.h/r,l=[];
  for(let j=0;j<r;j++)for(let i=0;i<c;i++){const p=[b.x0+sx*(i+.5),b.y0+sy*(j+.5)];if(inside(pts,p[0],p[1])&&wallDist(pts,p)>=25&&!(hole&&Math.hypot(p[0]-hole[0],p[1]-hole[1])<70))l.push([R1(p[0]),R1(p[1])])}
  if(!l.length)continue;const cost=(l.length<n?(n-l.length)*12:(l.length-n)*7)+Math.abs(Math.log(sx/sy))*9+(Math.min(sx,sy)<55?20:0);
  if(!best||cost<best.cost)best={cost,l}}
 return best?best.l:[]}
