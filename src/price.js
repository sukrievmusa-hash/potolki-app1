// Свои цены мастера и смета. Числа по умолчанию примерные, мастер вписывает свои в «Мои цены».
import {area,perim} from './geo.js';
import {K,CAT,TEX,PROF,V,colorName,itemLen} from './data.js';
export const PRICES=[['Полотно с монтажом, за м²',[['c_mat','Матовое',2500,'м²'],['c_satin','Сатин',2700,'м²'],['c_gloss','Глянец',2800,'м²'],['c_fab','Ткань',9000,'м²'],['c_color','Доплата за цвет',500,'м²'],['c_corner','Угол, начиная с пятого',1000,'шт']]],
 ['Профиль по периметру, за метр',[['p_wall','Стеновой',500,'м'],['p_shadow','Теневой',4000,'м'],['p_float','Парящий с лентой',7000,'м']]],
 ...CAT.map(([g,l])=>[g+', с установкой',l.map(k=>['i_'+k.t,k.n,{gx53:3500,surf:4500,mr16:5000,dbl:7000,chand:5000,pend:4000,panel:12000,trin:12000,tron:9000,trl:9000,l35:12000,l50:14000,niche:9000,corn:3000,vent:3000,fire:2000,pipe:2000}[k.t],k.lin?'м':'шт'])])];
const DEF=Object.fromEntries(PRICES.flatMap(([,l])=>l.map(q=>[q[0],q[2]])));
export const price=(me,k)=>me?.prices?.[k]??DEF[k]??0;
export const isDef=k=>k in DEF;
const R2=x=>Math.round(x*100)/100;
// строки сметы одного варианта
export function rows(r,v,me){const A=R2(area(r.pts)),P=R2(perim(r.pts)),L=[],add=(k,n,q,u)=>{q=R2(q);if(q>0){const p=price(me,k);L.push({k,n,q,u,p,sum:q*p})}},fab=v.mat==='fab';
 add(fab?'c_fab':'c_'+v.tex,fab?'Полотно: ткань':'Полотно: '+TEX[v.tex].toLowerCase(),A,'м²');
 if(v.color!=='#ffffff')add('c_color','Цвет: '+colorName(v.color).toLowerCase(),A,'м²');
 add('p_'+v.prof,'Профиль: '+PROF[v.prof].toLowerCase(),P,'м');add('c_corner','Углы сверх четырёх',Math.max(0,r.pts.length-4),'шт');
 const m=new Map;for(const o of v.items)m.set(o.t,(m.get(o.t)||0)+(K[o.t].lin?itemLen(o)/100:1));
 for(const[,l]of CAT)for(const k of l)if(m.has(k.t))add('i_'+k.t,k.n,m.get(k.t),k.lin?'м':'шт');return L}
export const markup=me=>Math.max(0,+me?.markup||0);
export const base=(r,v,me)=>rows(r,v,me).reduce((s,x)=>s+x.sum,0);
// цена клиенту по смете: с наценкой, до сотен
export const auto=(r,v,me)=>Math.round(base(r,v,me)*(1+markup(me)/100)/100)*100;
export const priceOf=(r,v,me)=>v.price>0?v.price:auto(r,v,me);
export const total=(p,me)=>p.mode==='all'&&p.total>0?p.total:p.rooms.reduce((s,r)=>s+priceOf(r,r.variants.find(v=>v.id===r.choice)||V(r),me),0);
