// Новый потолок: вопросы по одному на экран, дальше свет, полотно и цена собираются сами. Рядом готовые комнаты и свой план.
import * as Q from './geo.js';
import * as D from './data.js';
import * as P from './plan.js';
import * as SM from './smart.js';
import * as CO from './compose.js';
import * as PR from './price.js';
const {fmt,fmt2,num}=Q,SIDES=[['top','Сверху'],['right','Справа'],['bottom','Снизу'],['left','Слева']];
// комната из ответов
export function build(q){const {w,h,a,b}=q,r=D.newRoom(SM.ROOMS[q.use][0].split(',')[0],Q.normalize(Q.shapes[q.shape](w,h,a,b))),v=r.variants[0];r.h=q.H;r.use=q.use;r.lvl=q.level;
 for(const s of q.win){const i=CO.sideWall(r.pts,s);if(i<0||r.windows.some(o=>o.wall===i))continue;const l=Q.wlen(r.pts,i),W=Math.round(Math.min(q.use==='living'?200:150,l*.6));if(l>80)r.windows.push({id:D.uid(),wall:i,type:'norm',w:W,h:Math.min(150,r.h-100),sill:85,off:Q.R1((l-W)/2)})}
 const c=CO.compose(r,{use:q.use,level:q.level,style:q.style,curtain:q.win.length?q.curtain:''});v.items=c.items;v.tex=q.tex||c.tex;v.prof=q.prof||c.prof;v.color=q.color;v.st=q.style;v.name=CO.STYLES[q.style][0];return r}
const base=()=>({shape:'rect',w:450,h:380,a:150,b:120,H:270,use:'living',win:['top'],curtain:'niche',style:'classic',level:'norm',tex:null,prof:null,color:'#ffffff'});
export const ready=([n,[w,h],use,style,win,curtain])=>({...base(),n,w,h,use,style,win,curtain:curtain||'niche'});
const bad=q=>!(q.w>=80&&q.h>=80&&q.w<=3000&&q.h<=3000)?'Проверьте длину и ширину: от 80 см до 30 м':q.shape!=='rect'&&!(q.a>=20&&q.b>=20&&q.a<=q.w-20&&q.b<=q.h-20)?'Вырез должен быть меньше комнаты':!(q.H>=180&&q.H<=800)?'Высота от 180 до 800 см':'';

export function quizModal(E){const {modal,mh,$,I,ic,money}=E,q=base();let step=0,more=false;// step -1: другие способы
 const m=modal('<div class="qz"></div>','low'),box=$('.qz',m),cost=r=>money(PR.auto(r,r.variants[0],E.me))+' ₸';
 const plan=(r,w,h,o={})=>P.planSVG(r,r.variants[0],w,h,{...P.DARK,...o}),mini=(r,w,h)=>P.planSVG(r,r.variants[0],w,h,P.DARK,true);
 const seg=(k,l)=>`<div class="seg w">${l.map(o=>`<button data-k="${k}" data-v="${o[0]}" class="${String(q[k])===o[0]?'on':''}">${o[1]}</button>`).join('')}</div>`;
 const pills=(k,l)=>`<div class="wrap">${l.map(o=>`<button data-k="${k}" data-v="${o[0]}" class="pill ${(Array.isArray(q[k])?q[k].includes(o[0]):q[k]===o[0])?'on':''}">${o[1]}</button>`).join('')}</div>`;
 const f=(l,k)=>`<label class="f"><span>${l}</span><input inputmode="decimal" data-n="${k}" value="${fmt(q[k])}"></label>`;
 const STEP=[
  ['Какая комната?',r=>`${pills('use',Object.entries(SM.ROOMS).map(([k,x])=>[k,x[0]]))}<div class="qpl">${plan({...r,windows:[],variants:[{...r.variants[0],items:[]}]},330,200)}</div><div class="g2">${f('Ширина, см','w')}${f('Длина, см','h')}</div>${more||q.shape!=='rect'?`${seg('shape',[['rect','Прямоуг.'],['L','Г-образная'],['cut','Скос угла']])}${f('Высота, см','H')}`:'<button class="lnk" data-s="more">Другая форма или высота</button>'}${q.shape==='rect'?'':`<div class="g2">${f(q.shape==='L'?'Вырез по ширине':'Скос по ширине','a')}${f(q.shape==='L'?'Вырез по длине':'Скос по длине','b')}</div>`}`],
  ['Где окна и шторы?',r=>`<div class="qpl">${plan({...r,variants:[{...r.variants[0],items:r.variants[0].items.filter(o=>!D.isLamp(o)&&o.t[0]!=='t')}]},330,220)}</div>${pills('win',SIDES)}${q.win.length?`<span class="cap">Карниз для штор</span>${seg('curtain',[['niche','Скрытый'],['corn','Обычный'],['','Не нужен']])}`:'<p class="mu">Окон нет. Коснитесь стороны, чтобы добавить.</p>'}`],
  ['Какой свет нравится?',()=>`<div class="stl big">${Object.entries(CO.STYLES).map(([k,n])=>{const r=build({...q,style:k,tex:null,prof:null});return`<button data-k="style" data-v="${k}" class="${q.style===k?'on':''}">${mini(r,150,104)}<b>${n[0]}</b><small>${n[1]}</small><i>${cost(r)}</i></button>`}).join('')}</div><span class="cap">Яркость</span>${seg('level',Object.entries(SM.LEVELS).map(([k,x])=>[k,x[0]]))}`],
  ['Какое полотно?',r=>{const v=r.variants[0];return`<span class="cap">Фактура</span><div class="seg w">${Object.entries(D.TEX).map(([k,n])=>`<button data-k="tex" data-v="${k}" class="${v.tex===k?'on':''}">${n}</button>`).join('')}</div><span class="cap">Цвет: ${D.colorName(q.color).toLowerCase()}</span><div class="wrap sw">${D.COLORS.map(c=>`<button data-k="color" data-v="${c[1]}" style="--c:${c[1]}" class="${q.color===c[1]?'on':''}" aria-label="${c[0]}"></button>`).join('')}</div><span class="cap">Край у стены</span><div class="seg w">${Object.entries(D.PROF).map(([k,n])=>`<button data-k="prof" data-v="${k}" class="${v.prof===k?'on':''}">${n}</button>`).join('')}</div><p class="note">${{wall:'Обычный край с белой вставкой.',shadow:'Тонкий чёрный зазор у стены, без вставки.',float:'Лента по краю светит на стену, потолок будто парит.'}[v.prof]}</p>`}]];
 const start=()=>{box.innerHTML=mh('Другой способ')+`<div class="mc"><h4>Готовые комнаты</h4><p class="mu">Размеры и всё остальное потом можно поменять.</p><div class="stl big">${CO.READY.map((t,i)=>{const r=build(ready(t));return`<button data-r="${i}">${mini(r,150,104)}<b>${t[0]}</b><small>${fmt2(Q.area(r.pts)).replace(',00','')} м²</small><i>${cost(r)}</i></button>`}).join('')}</div><h4>Точный замер</h4><button class="opt" data-s="camNew">${I(E.CAM)}<span><b>Замерить камерой</b><small>Только Android</small></span></button><button class="opt" data-s="draw">${I(ic.pen)}<span><b>Нарисовать план пальцем</b><small>Потом впишете длину стен</small></span></button><button class="opt" data-s="walk">${I(ic.walk)}<span><b>Идти вдоль стен с рулеткой</b><small>Длина и поворот, стена за стеной</small></span></button></div><div class="mf"><button class="b" data-s="quiz">Назад</button></div>`};
 const draw=()=>{if(step<0)return start();const e=bad(q),r=build(e?{...base(),use:q.use}:q),top=box.querySelector('.mc')?.scrollTop||0,same=box.dataset.s===String(step);box.dataset.s=step;
  box.innerHTML=mh(STEP[step][0],`<small class="mu">${step+1} из ${STEP.length}</small>`)+`<div class="mc">${STEP[step][1](r)}<p class="err" role="alert">${e}</p></div><div class="mf"><button class="b" data-s="back">${step?'Назад':'Другой способ'}</button><button class="b pri gr" data-s="next" ${e?'disabled':''}>${step===STEP.length-1?`Собрать · ${cost(r)}`:'Дальше'}</button></div>`;if(same)box.querySelector('.mc').scrollTop=top};
 const make=(q,n)=>{const r=build(q);m.close();E.make(n||r.name,r)};
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.r)return make(ready(CO.READY[d.r]),CO.READY[d.r][0]);
  if(d.k){if(d.k==='win')q.win=q.win.includes(d.v)?q.win.filter(x=>x!==d.v):[...q.win,d.v];else q[d.k]=d.v;if(d.k==='style')q.tex=q.prof=null;if(d.k==='use'&&d.v==='hall'&&q.w===450&&q.h===380){q.h=160;q.win=[]}return draw()}
  if(d.s==='more'){more=true;draw()}else if(d.s==='quiz'){step=0;draw()}else if(d.s==='back'){step--;delete box.dataset.s;draw()}else if(d.s==='next'){if(step===STEP.length-1)return make(q);step++;draw()}
  else if(d.s==='camNew'){m.close();E.act('camNew')}else if(d.s){m.close();if(E.blank())E.act(d.s)}});
 box.addEventListener('change',e=>{const k=e.target.dataset.n;if(!k)return;const x=num(e.target.value);q[k]=x>0?x:0;setTimeout(draw,60)});draw()}
