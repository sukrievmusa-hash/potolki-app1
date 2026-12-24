import assert from 'assert';import {layout,need,lux,centre,target,ROOMS,LEVELS} from '../src/smart.js';import {inside,area} from '../src/geo.js';
const shapes={rect:[[0,0],[500,0],[500,400],[0,400]],L:[[0,0],[600,0],[600,300],[300,300],[300,600],[0,600]],small:[[0,0],[150,0],[150,120],[0,120]],long:[[0,0],[800,0],[800,130],[0,130]],big:[[0,0],[1200,0],[1200,600],[0,600]]};
for(const[n,p]of Object.entries(shapes))for(const t in ROOMS)for(const l in LEVELS)for(const c of[null,centre(p)]){const k=need(p,target(t,l),8,c?60:0),s=layout(p,k,c);
 assert(s.length>0||(c&&area(p)<4),n+t+l);for(const[x,y]of s)assert(inside(p,x,y),n+' вне комнаты');if(!c&&k<=60)assert(s.length>=k*.75&&s.length<=k*1.4+2,`${n} ${t} ${l}: нужно ${k}, поставлено ${s.length}`)}
const s=layout(shapes.rect,need(shapes.rect,150,8),null);console.log('ok умный свет: 20 м², 150 лк →',s.length,'спотов,',lux(s.length*8,shapes.rect),'лк');
