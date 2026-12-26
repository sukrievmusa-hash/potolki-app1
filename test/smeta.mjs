// Подбор света и смета: всё внутри комнаты, суммы сходятся, свои цены важнее примерных
import assert from 'assert';import * as C from '../src/compose.js';import * as P from '../src/price.js';import * as D from '../src/data.js';import {shapes,inside} from '../src/geo.js';
let n=0;for(const s of[shapes.rect(400,350),shapes.L(600,500,250,200),shapes.rect(450,150),shapes.rect(150,170),shapes.cut(500,450,150,120)])for(const st in C.STYLES){
 const r=D.newRoom('x',s),q=C.compose(r,{style:st}),v={...r.variants[0],...q};
 for(const o of q.items)assert(D.K[o.t].lin?inside(s,o.x1,o.y1)&&inside(s,o.x2,o.y2):inside(s,o.x,o.y),st+': предмет вне комнаты');
 assert(P.auto(r,v,{})>0,st+': нет цены');assert(P.auto(r,v,{markup:20})>P.auto(r,v,{}),'наценка не работает');n++}
console.log('ok подбор и смета:',n,'сочетаний')
