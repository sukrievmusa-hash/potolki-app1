import {area,perim,wlen,bbox,fmt,fmt2,dist,R1} from './geo.js';
export const CAT=[
['Споты',[
 {t:'gx53',n:'Спот GX53 встраиваемый',s:'Ø75 мм · 8 Вт',d:7.5,w:8,g:'spots'},
 {t:'surf',n:'Спот накладной Ø80',s:'Ø80 мм · 7 Вт',d:8,w:7,g:'spots'},
 {t:'mr16',n:'Спот поворотный MR16',s:'Ø90 мм · 7 Вт',d:9,w:7,g:'spots'},
 {t:'dbl',n:'Спот двойной',s:'170×90 мм · 2×7 Вт',d:17,w:14,g:'spots'}]],
['Люстры и панели',[
 {t:'chand',n:'Люстра Ø600',s:'Ø600 мм · 60 Вт',d:60,w:60,g:'chand',size:1},
 {t:'pend',n:'Подвесной светильник',s:'Ø300 мм · 15 Вт',d:30,w:15,g:'chand',size:1},
 {t:'panel',n:'Панель 600×600',s:'600×600 мм · 36 Вт',d:60,w:36,g:'panels',size:1}]],
['Треки',[
 {t:'trin',n:'Магнитный трек встраиваемый',s:'ширина 25 мм',lin:1,d:2.5},
 {t:'tron',n:'Магнитный трек накладной',s:'ширина 30 мм',lin:1,d:3},
 {t:'trl',n:'Трековый светильник',s:'Ø60 мм · 10 Вт · ставится на трек',d:6,w:10,g:'tracks'}]],
['Световые линии',[
 {t:'l35',n:'Световая линия 35 мм',s:'12 Вт/м',lin:1,d:3.5,wm:12,g:'lines'},
 {t:'l50',n:'Световая линия 50 мм',s:'14 Вт/м',lin:1,d:5,wm:14,g:'lines'}]],
['Карнизы',[
 {t:'niche',n:'Скрытый карниз (ниша)',s:'ниша 120 мм',lin:1,d:12,g:'back'},
 {t:'corn',n:'Потолочный карниз',s:'2 ряда',lin:1,d:6}]],
['Прочее',[
 {t:'vent',n:'Вентиляция Ø100',s:'Ø100 мм',d:10},
 {t:'fire',n:'Пожарный датчик',s:'Ø100 мм',d:10},
 {t:'pipe',n:'Обход трубы Ø32',s:'труба через полотно',d:3.2}]]];
export const K={};CAT.forEach(([g,l])=>l.forEach(k=>{K[k.t]=k;k.grp=g}));
export const GROUPS={spots:'Споты',chand:'Люстры и подвесы',panels:'Панели',tracks:'Трековые',lines:'Линии',back:'Подсветка'};
export const COLORS=[['Белый','#ffffff'],['Слоновая кость','#f0eadb'],['Светло-серый','#d5d6dd'],['Серый','#84868f'],['Чёрный','#1b1d20'],['Синий','#2c4386']];
export const TEX={mat:'Матовое',satin:'Сатин',gloss:'Глянец'};
export const PROF={wall:'Стеновой',shadow:'Теневой',float:'Парящий'};
export const ROLLS=[3.2,3.6,4,5];
export const MAT={pvc:'ПВХ плёнка',fab:'Ткань'};
export const SHRINK=8, // ГОСТ Р 59690-2021: стандартная усадка ПВХ 7–8 %; у своего цеха может отличаться по фактурам
 prefs={shrink:()=>null},ALLOW=15; // ПВХ кроят меньше на %, ткань берут с запасом, см на сторону
export const FLOATW=9.6;
export const uid=()=>Math.random().toString(36).slice(2,9);
export const newVariant=n=>({id:uid(),name:n,items:[],tex:'mat',color:'#ffffff',roll:3.2,prof:'wall',price:0,offer:true});
export const newRoom=(n,pts)=>{const v=newVariant('Вариант 1');return{id:uid(),name:n,h:270,pts:pts||[[0,0],[400,0],[400,350],[0,350]],windows:[],diags:[],variants:[v],active:v.id,choice:null}};
export const newProject=n=>({id:uid(),name:n,created:Date.now(),updated:Date.now(),rooms:[newRoom('Комната 1')],mode:'rooms',total:0,client:'',phone:''});
export const V=r=>r.variants.find(v=>v.id===r.active)||r.variants[0];
export const itemLen=o=>dist([o.x1,o.y1],[o.x2,o.y2]);
export const colorName=c=>(COLORS.find(x=>x[1]===c)||['Свой цвет '+c])[0];
export const isLamp=o=>!!(K[o.t].w||K[o.t].wm);
export const watt=o=>K[o.t].wm?K[o.t].wm*itemLen(o)/100:(o.w??K[o.t].w??0);
export function totalW(r,v){return v.items.reduce((s,o)=>s+watt(o),0)+(v.prof==='float'?perim(r.pts)*FLOATW:0)}
export function groupsOf(v){const s=new Set(v.items.map(o=>K[o.t].g).filter(Boolean));if(v.prof==='float')s.add('back');return Object.keys(GROUPS).filter(g=>s.has(g))}
// Расход полотна по габаритам комнаты: раскрой, рулон, погонные метры, швы, обрезки
export function cut(r,v){const b=bbox(r.pts),fab=v.mat==='fab',sh=prefs.shrink()?.[v.tex]??SHRINK,
  side=x=>fab?(x+2*ALLOW)/100:x*(1-sh/100)/100,c=side(Math.min(b.w,b.h)),a=side(Math.max(b.w,b.h)),
  net=fab?area(r.pts)+perim(r.pts)*ALLOW/100:area(r.pts)*(1-sh/100)**2;
 let best;for(const w of v.rw?[v.rw]:ROLLS)for(const[x,y]of[[c,a],[a,c]]){const n=Math.ceil(x/w-1e-6),len=n*y,buy=w*len;
  if(!best||n<best.n||(n===best.n&&buy<best.buy-1e-9))best={w,n,len,buy}}
 return{fab,sh,a,c,net,roll:best.w,strips:best.n,len:best.len,buy:best.buy,waste:Math.max(0,best.buy-net),seam:best.n>1}}
export const lampCount=p=>p.rooms.reduce((s,r)=>s+V(r).items.filter(isLamp).length,0);
export const pArea=p=>p.rooms.reduce((s,r)=>s+area(r.pts),0);
export const BW={gx53:1,surf:1,mr16:1,dbl:1,panel:1};   // у чего можно выбрать чёрный корпус
export const SWAP=[['gx53','surf','mr16','dbl','pend','panel','chand'],['trin','tron'],['l35','l50'],['niche','corn'],['vent','fire']];
export const swaps=t=>SWAP.find(l=>l.includes(t))||[];
export const WALLS=[['Белые','#f4f3f0'],['Тёплые','#eadfce'],['Серые','#c9c9c8'],['Зелёные','#b9c3b1'],['Синие','#a9b7c4'],['Графит','#6f7073']];
export const FLOORS={oak:'Дуб',dark:'Тёмное дерево',grey:'Серое дерево',tile:'Плитка'};
export const isDoor=w=>w.type==='door',winName=w=>isDoor(w)?'Дверь':'Окно';
export const itemName=o=>{const k=K[o.t],s=o.b&&BW[o.t]?', чёрный':'';return name0(o,k)+s};
const name0=(o,k)=>{if(k.size&&o.d&&o.d!==k.d)return k.n.replace(/ Ø?\d+(×\d+)?$/,'')+(o.t==='panel'?` ${o.d*10}×${o.d*10}`:` Ø${Math.round(o.d*10)}`);return k.n};
export function spec(r,v){const L=[['Полотно',`${MAT[v.mat||'pvc']}, ${TEX[v.tex].toLowerCase()}, ${colorName(v.color).toLowerCase()}`],['Профиль по периметру',PROF[v.prof].toLowerCase()]],m=new Map;
 for(const o of v.items){const n=itemName(o),e=m.get(n)||{c:0,l:0,lin:K[o.t].lin};e.c++;if(e.lin)e.l+=itemLen(o)/100;m.set(n,e)}
 for(const[n,e]of m)L.push([n,e.lin?fmt2(e.l)+' м':e.c+' шт']);return L}
export function bom(p){const rows=new Map,order=['Полотно','Профиль','Споты','Люстры и панели','Треки','Световые линии','Карнизы','Прочее','Закладные','Электрика'],warn=[],used=[];
 const add=(g,n,unit,q,room,det,note)=>{const k=g+'|'+n;let e=rows.get(k);if(!e){e={g,n,unit,q:0,rooms:[],note:note||''};rows.set(k,e)}if(typeof q==='number')e.q+=q;else e.qs=(e.qs?e.qs+'; ':'')+q;e.rooms.push([room,det]);return e};
 for(const r of p.rooms){const ch=r.variants.find(v=>v.id===r.choice),v=ch||V(r);if(!ch)warn.push(r.name);used.push([r.name,v.name]);
  const c=cut(r,v),cs=`${fmt2(c.len)} м × рулон ${fmt(c.roll)} м`;
  const note=`${r.name}: потолок ${fmt2(area(r.pts))} м², раскрой ${fmt2(c.a)} × ${fmt2(c.c)} м${c.seam?`, швов: ${c.strips-1}`:', без шва'}`;
  const e=add('Полотно',`${c.fab?'Ткань':'Полотно'} ${TEX[v.tex].toLowerCase()}, ${colorName(v.color).toLowerCase()}, рулон ${fmt(c.roll)} м`,'м',c.len,r.name,cs,note);if(e.rooms.length>1&&!e.note.includes(note))e.note+='; '+note;
  add('Полотно','Углы контура','шт',r.pts.length,r.name,r.pts.length+' шт');
  const pr=perim(r.pts),pl=pr*1.1,pe=add('Профиль',PROF[v.prof]+' профиль','м',pl,r.name,`${fmt2(pl)} м · отрезки: ${r.pts.map((_,i)=>fmt2(wlen(r.pts,i)/100)).join(' + ')} м`);pe.bars=1;
  let led=0;
  if(v.prof==='float'){add('Профиль','LED-лента 24 В для парящего профиля','м',pr*1.05,r.name,fmt2(pr*1.05)+' м');led+=pr*FLOATW}
  const m=new Map;for(const o of v.items){const n=itemName(o);(m.get(n)||m.set(n,[]).get(n)).push(o)}
  for(const[n,l]of m){const k=K[l[0].t];if(k.lin){const s=l.reduce((a,o)=>a+itemLen(o)/100,0);add(k.grp,n,'м',s,r.name,`${fmt2(s)} м · отрезки: ${l.map(o=>fmt2(itemLen(o)/100)).join(' + ')} м`);
    if(k.wm){add(k.grp,`LED-лента 24 В для «${n}»`,'м',s*1.05,r.name,fmt2(s*1.05)+' м');led+=s*k.wm}}
   else{add(k.grp,n,'шт',l.length,r.name,l.length+' шт',k.w?`${fmt(watt(l[0]))} Вт/шт`:'')}
   const z={gx53:'Платформа под точечный светильник',surf:'Платформа под точечный светильник',mr16:'Платформа под точечный светильник',dbl:'Платформа под двойной спот',chand:'Закладная под люстру (крестовина)',pend:'Закладная под подвес',panel:'Закладная под панель',vent:'Термокольцо и платформа Ø100',fire:'Платформа под датчик',pipe:'Обвод трубы Ø32'}[l[0].t];
   if(z)add('Закладные',z,'шт',l.length,r.name,l.length+' шт')}
  if(led>0){const need=led*1.2,S=[36,60,100,150,200,250,320,400],P=S.find(x=>x>=need);const q=P?`1 × ${P} Вт`:`${Math.ceil(need/400)} × 400 Вт`;const e=add('Электрика','Блок питания 24 В для LED','',q,r.name,q);e.note=(e.note?e.note+'; ':'')+`нагрузка ${Math.round(led)} Вт + 20% запаса`}
 }
 const out=[...rows.values()].sort((a,b)=>order.indexOf(a.g)-order.indexOf(b.g));
 for(const e of out){if(e.bars)e.note=`${Math.ceil(e.q/2.5-1e-6)} хлыст. по 2,5 м (периметр + 10%)`;e.num=e.qs||(e.unit==='м'?fmt2(e.q):String(e.q));e.qty=e.num+(e.unit?' '+e.unit:'')}
 return{rows:out,warn,used}}
export function gridItems(pts,t,rows,cols,off,inside){const b=bbox(pts),o=[];for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const x=cols>1?b.x0+off+(b.w-2*off)*i/(cols-1):b.x0+b.w/2,y=rows>1?b.y0+off+(b.h-2*off)*j/(rows-1):b.y0+b.h/2;if(inside(pts,x,y))o.push({id:uid(),t,x:R1(x),y:R1(y),r:0})}return o}
