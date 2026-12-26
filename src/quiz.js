// Автоматический подбор: четыре вопроса, по одному на экран, дальше свет и полотно встают сами.
import * as Q from './geo.js';
import * as D from './data.js';
import * as P from './plan.js';
import * as SM from './smart.js';
import * as CO from './compose.js';
const {fmt,num}=Q,SIDES=[['top','Сверху'],['right','Справа'],['bottom','Снизу'],['left','Слева']];
// комната из ответов
export function build(q){const r=D.newRoom(SM.ROOMS[q.use][0].split(',')[0],Q.shapes.rect(q.w,q.h)),v=r.variants[0];r.use=q.use;
 for(const s of q.win){const i=CO.sideWall(r.pts,s),l=Q.wlen(r.pts,i),W=Math.round(Math.min(q.use==='living'?200:150,l*.6));r.windows.push({id:D.uid(),wall:i,type:'norm',w:W,h:150,sill:85,off:Q.R1((l-W)/2)})}
 const c=CO.compose(r,{use:q.use,style:q.style,curtain:q.win.length&&q.curtain?'niche':''});Object.assign(v,{items:c.items,tex:c.tex,prof:c.prof,name:CO.STYLES[q.style][0]});return r}
export function quizModal(E){const {modal,mh,$}=E,q={use:'living',w:450,h:380,win:['top'],curtain:true,style:'classic'};let step=0;
 const m=modal('<div class="qz"></div>','low'),box=$('.qz',m),bad=()=>!(q.w>=80&&q.h>=80&&q.w<=3000&&q.h<=3000);
 const f=(l,k)=>`<label class="f"><span>${l}</span><input inputmode="decimal" data-n="${k}" value="${q[k]?fmt(q[k]):''}"></label>`;
 const plan=()=>{const r=build(bad()?{...q,w:450,h:380}:q);r.variants[0].items=r.variants[0].items.filter(o=>o.t==='niche');return`<div class="qpl">${P.planSVG(r,r.variants[0],330,210,P.DARK)}</div>`};
 const STEP=[
  ['Какая комната?',()=>`<div class="qg">${Object.entries(SM.ROOMS).map(([k,x])=>`<button class="opt" data-use="${k}"><span><b>${x[0]}</b></span><i>›</i></button>`).join('')}</div>`],
  ['Какие размеры?',()=>`<div class="g2">${f('Ширина, см','w')}${f('Длина, см','h')}</div><p class="err" role="alert">${bad()?'От 80 см до 30 м':''}</p>`],
  ['Где окно?',()=>`${plan()}<div class="wrap">${SIDES.map(([k,n])=>`<button class="pill ${q.win.includes(k)?'on':''}" data-win="${k}">${n}</button>`).join('')}</div>${q.win.length?`<label class="ck"><input type="checkbox" data-cur ${q.curtain?'checked':''}>Нужен карниз для штор</label>`:'<p class="mu">Окон нет</p>'}`],
  ['Какой свет нравится?',()=>`<div class="stl">${Object.entries(CO.STYLES).map(([k,n])=>{const r=build({...q,style:k});return`<button data-style="${k}">${P.planSVG(r,r.variants[0],150,104,P.DARK,true)}<b>${n[0]}</b><small>${n[1]}</small></button>`}).join('')}</div>`]];
 const draw=()=>{box.innerHTML=mh(STEP[step][0],`<small class="mu">${step+1} из 4</small>`)+`<div class="mc">${STEP[step][1]()}</div>${step?`<div class="mf"><button class="b" data-back>Назад</button>${step<3?`<button class="b pri gr" data-next ${bad()?'disabled':''}>Дальше</button>`:''}</div>`:''}`};
 box.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.use){q.use=d.use;step=1}else if(d.win)q.win=q.win.includes(d.win)?q.win.filter(x=>x!==d.win):[...q.win,d.win];
  else if(d.style){q.style=d.style;const r=build(q);m.close();return E.make(r)}else if('back'in d)step--;else if('next'in d){if(bad())return;step++}else return;draw()});
 box.addEventListener('input',e=>{const k=e.target.dataset.n;if(!k)return;const x=num(e.target.value);q[k]=x>0?x:0;$('[data-next]',box).disabled=bad();$('.err',box).textContent=bad()?'От 80 см до 30 м':''});
 box.addEventListener('change',e=>{if('cur'in e.target.dataset){q.curtain=e.target.checked;draw()}});draw()}
