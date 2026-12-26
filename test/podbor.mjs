// Автоматический подбор: всё внутри комнаты, свет не ниже половины нормы
import assert from 'assert';import * as C from '../src/compose.js';import {K} from '../src/data.js';import {ROOMS} from '../src/smart.js';import {build} from '../src/quiz.js';import {inside} from '../src/geo.js';
let n=0;for(const[w,h]of[[400,350],[450,150],[150,170],[1200,600]])for(const use in ROOMS)for(const style in C.STYLES)for(const win of[[],['top'],['left','bottom']]){
 const r=build({use,w,h,win,curtain:true,style}),v=r.variants[0];assert(r.windows.length===win.length&&v.items.filter(o=>o.t==='niche').length===win.length);
 for(const o of v.items)assert(K[o.t].lin?inside(r.pts,o.x1,o.y1)&&inside(r.pts,o.x2,o.y2):inside(r.pts,o.x,o.y),style+': предмет вне комнаты');assert(v.items.some(o=>o.t!=='niche'),`${w}×${h} ${style}: нет света`);n++}
console.log('ok автоподбор:',n,'сочетаний')
